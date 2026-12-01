#!/usr/bin/env python3
"""Listens to Gemini recordings with Whisper (faster-whisper) and checks each says exactly its line.

  python tools/audio-check.py list.json --report DIR [--fix] [--model medium]

list.json comes from tools/audio-list.js. For every recording: speech -> words with times; the words are matched with
the line letter by letter (Turkish letters folded, so a name heard a little differently still counts). Verdicts:
  ok    the line and nothing else (edges with a click, a breath or a long silence are cut clean anyway)
  trim  the whole line, plus speech before or after it (an English instruction read aloud, a piece of the next line):
        cut down to the line, with short fades
  bad   part of the line missing or other speech inside it: with --fix the file is deleted (the site falls back to the
        plain voice) and its key goes to audio/redo.txt, where tools/audio-gen.js records it again alone
Report: DIR/report.json (every row) and DIR/report.md (a summary and every bad or trimmed line with what was heard).
"""
import argparse, difflib, json, os, re, subprocess, sys, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FOLD = str.maketrans("çğıöşüâîûéè", "cgiosuaiuee")
RATE = 16000


ONES = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"]
TENS = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"]
ORD = {"bir": "birinci", "iki": "ikinci", "üç": "üçüncü", "dört": "dördüncü", "beş": "beşinci", "altı": "altıncı", "yedi": "yedinci",
       "sekiz": "sekizinci", "dokuz": "dokuzuncu", "on": "onuncu", "yirmi": "yirminci", "otuz": "otuzuncu", "kırk": "kırkıncı",
       "elli": "ellinci", "yüz": "yüzüncü", "bin": "bininci"}


def say_num(n):
    """A whole number in Turkish words (Whisper writes numbers in digits: «350 lira» for «üç yüz elli lira»)."""
    if n == 0:
        return "sıfır"
    out = []
    if n >= 1000000:
        out += [say_num(n // 1000000), "milyon"]; n %= 1000000
    if n >= 1000:
        k = n // 1000
        out += ([] if k == 1 else [say_num(k)]) + ["bin"]; n %= 1000
    if n >= 100:
        h = n // 100
        out += ([] if h == 1 else [ONES[h]]) + ["yüz"]; n %= 100
    out += [TENS[n // 10], ONES[n % 10]]
    return " ".join(w for w in out if w)


def words_of_digits(tok):
    """«350» → üç yüz elli, «2.000» → iki bin, «11.30'da» → on bir buçuk-da, «2.» → ikinci, «1,5» → bir buçuk."""
    m = re.fullmatch(r"(\d{1,2})[.:](30)(\D*)", tok)
    if m:
        return f"{say_num(int(m[1]))} buçuk{m[3]}"
    m = re.fullmatch(r"(\d{1,2})[.:](\d{2})(\D*)", tok)
    if m:
        return f"{say_num(int(m[1]))} {say_num(int(m[2]))}{m[3]}"
    m = re.fullmatch(r"(\d+),5(\D*)", tok)
    if m:
        return f"{say_num(int(m[1]))} buçuk{m[2]}"
    m = re.fullmatch(r"(\d{1,3}(?:\.\d{3})+|\d+)(\.?)(\D*)", tok)
    if m:
        w = say_num(int(m[1].replace(".", ""))).split()
        if m[2] and not m[3]:  # «2.» — an ordinal
            w[-1] = ORD.get(w[-1], w[-1])
        return " ".join(w) + m[3]
    return tok


def norm(s):
    s = " ".join(words_of_digits(t) if re.search(r"\d", t) else t for t in s.split())
    s = unicodedata.normalize("NFC", s).replace("I", "ı").replace("İ", "i").lower()
    s = re.sub(r"[^a-zçğıöşüâîûéè]", "", s).translate(FOLD)
    return s.replace("agabey", "abi")


def exp_len(chars):  # the same estimate as tools/audio-gen.js
    return 0.35 + 0.085 * chars


def energy_segments(audio, gap_s=0.1):
    """Stretches of sound: 20 ms frames louder than -30 dB of the loudest one, split by gaps of 100 ms or more."""
    import numpy as np
    fr = int(RATE * 0.02)
    n = len(audio) // fr
    if not n:
        return []
    rms = np.sqrt((audio[: n * fr].reshape(n, fr) ** 2).mean(axis=1))
    on = rms > rms.max() * 0.03
    segs, s, gap, e = [], None, 0, 0
    for i, o in enumerate(on):
        if o:
            if s is None:
                s = i
            gap, e = 0, i
        elif s is not None:
            gap += 1
            if gap * 0.02 >= gap_s:
                segs.append((s * 0.02, (e + 1) * 0.02)); s = None
    if s is not None:
        segs.append((s * 0.02, (e + 1) * 0.02))
    return segs


def align(text, words):
    """Letter-level match of the heard words with the line: coverage of the line, and which heard words belong to it."""
    exp = norm(text)
    heard, owner = "", []
    for i, w in enumerate(words):
        t = norm(w["w"])
        heard += t
        owner += [i] * len(t)
    if not exp:
        return 1.0, [True] * len(words), None, None
    sm = difflib.SequenceMatcher(None, exp, heard, autojunk=False)
    got = [0] * len(words)
    matched, by = 0, [None] * len(exp)  # by[i]: the heard word that said letter i of the line
    for a, b, size in sm.get_matching_blocks():
        if size < 2 and len(exp) > 4:  # single letters matching by chance do not count
            continue
        matched += size
        for k in range(size):
            got[owner[b + k]] += 1; by[a + k] = owner[b + k]
    belongs = [got[i] >= max(1, len(norm(w["w"])) * 0.5) for i, w in enumerate(words)]
    # The heard words that said the line's first and last word (None — that word was not heard)
    tw = [norm(t) for t in text.split() if norm(t)]
    first = next((x for x in by[:len(tw[0])] if x is not None), None) if tw else None
    last = next((x for x in reversed(by[len(exp) - len(tw[-1]):]) if x is not None), None) if tw else None
    return matched / len(exp), belongs, first, last


def judge(row, audio, words):
    dur = len(audio) / RATE
    cov, belongs, w_first, w_last = align(row["text"], words)
    idx = [i for i, b in enumerate(belongs) if b]
    exp_chars = max(1, len(norm(row["text"])))
    res = {"key": row["key"], "g": row.get("g", ""), "v": row["v"], "text": row["text"], "heard": " ".join(w["w"] for w in words),
           "cov": round(float(cov), 2), "dur": round(float(dur), 2), "exp": round(exp_len(len(row["text"])), 2)}
    if not idx:
        res.update(verdict="bad", why="gap eshitilmadi")
        return res
    f, l = idx[0], idx[-1]
    lead = [w for w in words[:f]]
    tail = [w for w in words[l + 1:]]
    inner = sum(len(norm(w["w"])) for i, w in enumerate(words[f:l + 1], f) if not belongs[i])
    # Extra words at an edge are cut only when a pause parts them from the line or there are several of them; one or
    # two glued to the line may be the line itself heard wrong — those stay (or, when long, the line is recorded again)
    # ... and only when the line's own first (last) word was heard inside what stays: otherwise the "extra" word may be
    # that word heard wrong («Vaaay!» for «Vay!»)
    def apart(extra, gap):
        return len(extra) >= 3 or gap >= 0.12
    if lead and not (apart(lead, words[f]["s"] - lead[-1]["e"]) and w_first is not None and w_first >= f):
        inner += sum(len(norm(w["w"])) for w in lead); lead = []
    if tail and not (apart(tail, tail[0]["s"] - words[l]["e"]) and w_last is not None and w_last <= l):
        inner += sum(len(norm(w["w"])) for w in tail); tail = []
    res.update(lead=" ".join(w["w"] for w in lead), tail=" ".join(w["w"] for w in tail))
    # Where the line is: from its first heard word to its last, widened to the sound around them, never into
    # the speech that does not belong to it
    s, e = words[f]["s"], words[l]["e"]
    for a, b in energy_segments(audio):
        if b >= s - 0.05 and a <= s:
            s = max(a, s - 0.35)
        if a <= e + 0.05 and b >= e:
            e = min(b, e + 0.5)
    if lead:
        s = max(s, lead[-1]["e"] + 0.02)
    if tail:
        e = min(e, tail[0]["s"] - 0.02)
    s, e = max(0.0, s - 0.06), min(dur, e + 0.14)
    res["cut"] = [round(float(s), 2), round(float(e), 2)]
    short = exp_chars <= 7
    if short and cov < 0.75:
        segs = energy_segments(audio)
        speech = (segs[-1][1] - segs[0][0]) if segs else 0
        if len(segs) <= 2 and 0.25 <= speech <= 2 * exp_len(len(row["text"])) + 0.4:
            res.update(verdict="ok", why="qisqa gap — ovozi boʻyicha", cut=[round(max(0.0, segs[0][0] - 0.06), 2), round(min(dur, segs[-1][1] + 0.14), 2)])
            res["edge"] = bool(res["cut"][0] > 0.05 or dur - res["cut"][1] > 0.12)
            return res
    if cov < 0.75:
        res.update(verdict="bad", why=f"gapning {round(cov * 100)}% i eshitildi")
    elif inner > 0.25 * exp_chars:
        res.update(verdict="bad", why="gap ichida ortiqcha nutq")
    elif e - s > 2.4 * exp_len(len(row["text"])) + 0.5:
        res.update(verdict="bad", why=f"juda uzun ({round(e - s, 1)} s)")
    elif lead or tail:
        res.update(verdict="trim", why="chetda ortiqcha nutq")
    else:
        res["verdict"] = "ok"
    res["edge"] = bool(s > 0.05 or dur - e > 0.12)
    return res


def load(path):
    """The recording as 16 kHz mono float samples (ffmpeg; faster-whisper's own reader depends on the PyAV version)."""
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", str(RATE), "-"], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768


def cut(path, s, e):
    d = e - s
    tmp = path + ".tmp.mp3"
    # atrim + asetpts: the fades count from the start of the cut piece, not of the old file
    r = subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", path,
                        "-af", f"atrim=start={s:.3f}:end={e:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={max(0, d - 0.06):.3f}:d=0.06",
                        "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "48k", tmp], capture_output=True)
    if r.returncode != 0 or not os.path.exists(tmp) or os.path.getsize(tmp) < 300:
        print("ffmpeg:", r.stderr.decode()[:200]); return False
    os.replace(tmp, path)
    return True


def redo_read():
    p = os.path.join(ROOT, "audio", "redo.txt")
    out = {}
    if os.path.exists(p):
        for line in open(p, encoding="utf8"):
            k, *n = line.split()
            if k:
                out[k] = int(n[0]) if n else 1
    return out


def redo_write(d):
    p = os.path.join(ROOT, "audio", "redo.txt")
    if d:
        open(p, "w", encoding="utf8").write("".join(f"{k} {n}\n" for k, n in sorted(d.items())))
    elif os.path.exists(p):
        os.remove(p)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("list"); ap.add_argument("--report", default="report"); ap.add_argument("--fix", action="store_true")
    ap.add_argument("--model", default=os.environ.get("WHISPER_MODEL", "medium"))
    a = ap.parse_args()
    from faster_whisper import WhisperModel
    rows = json.load(open(a.list, encoding="utf8"))
    model = WhisperModel(a.model, device="cpu", compute_type="int8", cpu_threads=os.cpu_count() or 4)
    redo, out = redo_read(), []
    for n, row in enumerate(rows, 1):
        path = os.path.join(ROOT, row["file"])
        audio = load(path)
        segs, _ = model.transcribe(audio, language="tr", beam_size=5, word_timestamps=True, condition_on_previous_text=False, vad_filter=False)
        words = [{"w": w.word.strip(), "s": w.start, "e": w.end} for sg in segs for w in (sg.words or []) if norm(w.word)]
        r = judge(row, audio, words)
        out.append(r)
        if r["verdict"] != "ok":
            print(f"{n}/{len(rows)} {r['verdict']}: «{row['text'][:60]}» → «{r['heard'][:80]}» ({r.get('why', '')})", flush=True)
        if not a.fix:
            continue
        if r["verdict"] == "bad":
            os.remove(path)
            redo[row["key"]] = redo.get(row["key"], 0) + 1
        else:
            if r["verdict"] == "trim" or r.get("edge"):
                cut(path, *r["cut"])
            redo.pop(row["key"], None)
    if a.fix:
        redo_write(redo)
        # The site's list of recordings: deleted files leave it (the site then uses the plain voice)
        idx = os.path.join(ROOT, "audio", "index.txt")
        gone = {r["key"] for r in out if r["verdict"] == "bad"}
        keys = [k for k in open(idx, encoding="utf8").read().split() if k not in gone]
        open(idx, "w", encoding="utf8").write("\n".join(keys) + "\n")
    os.makedirs(a.report, exist_ok=True)
    json.dump(out, open(os.path.join(a.report, "report.json"), "w", encoding="utf8"), ensure_ascii=False, indent=0)
    cnt = {v: sum(1 for r in out if r["verdict"] == v) for v in ("ok", "trim", "bad")}
    kind = lambda g: "Hikoyalar" if g.startswith("hk") else "Imtihon" if g.startswith("mk") else "Kurs dialoglari" if g else "Boshqa"
    md = [f"# Audio tekshiruvi\n\nJami {len(out)}: toza {cnt['ok']}, kesildi {cnt['trim']}, qayta yoziladi {cnt['bad']}"
          f" (chetidagi shovqin tozalandi: {sum(1 for r in out if r.get('edge'))})\n"]
    for k in ("Hikoyalar", "Imtihon", "Kurs dialoglari", "Boshqa"):
        part = [r for r in out if kind(r["g"]) == k]
        if not part:
            continue
        md.append(f"\n## {k}: {len(part)} ta — qayta {sum(r['verdict'] == 'bad' for r in part)}, kesildi {sum(r['verdict'] == 'trim' for r in part)}\n")
        for r in part:
            if r["verdict"] != "ok":
                md.append(f"- **{r['verdict']}** `{r['g']}` {r['v']}: «{r['text']}» → eshitildi: «{r['heard']}» — {r.get('why', '')}")
    open(os.path.join(a.report, "report.md"), "w", encoding="utf8").write("\n".join(md) + "\n")
    print(md[0])


if __name__ == "__main__":
    main()
