#!/usr/bin/env python3
"""Finds where a listening recording names another learning centre (its credits) so tools/media.js can cut it.

Only the start and the end are listened to (credits live there): faster-whisper transcribes the first --head and the last
--tail seconds, once in Turkish and once with the language detected (a closing line may be said in Uzbek). A sentence
that names the centre (BRAND) is cut: at the start — from 0 to the end of that sentence, at the end — from the start of
that sentence to the end of the file (whatever follows it is credits too).

  python3 tools/media-clean.py <file> --dur <seconds> [--head 150] [--tail 240] [--json out.json] [--full]
  → {"cuts": [[from, to, "what was said"]], "heard": {"head": "...", "tail": "..."}}
--full: the whole recording is transcribed (Turkish) — "segments": [[from, to, text]] for placing the exam's parts on
its timeline, "mid": sentences in the middle that name the centre (not cut: reported for a look by ear).
find_cuts() is pure (tests/media.test.js calls it with made-up segments).
"""
import argparse
import json
import re
import subprocess
import sys
import tempfile
import unicodedata

# The centre's name as speech recognition writes it (Turkish or Uzbek, with or without "edu"): "Hilol edu",
# "Hilal Edu", "Xilol", "Hilol o'quv markazi", "Hilal eğitim merkezi". "hilal" alone is a Turkish word (crescent):
# it counts only together with edu / eğitim / merkez / o'quv / markaz.
BRAND = re.compile(r"\b(?:[hx]i[lr]ol\w*|hilal\s*(?:-\s*)?(?:ed[iy]?u\w*|ed[uü]\w*|egitim\w*|merkez\w*|oquv\w*|markaz\w*|akademi\w*)|hilaledu\w*)")
PAD = 0.15  # seconds of room around a cut sentence


def fold(s):
    s = s.lower().replace("ı", "i").replace("ʻ", "").replace("ʼ", "").replace("'", "").replace("’", "").replace("`", "")
    s = unicodedata.normalize("NFKD", s)
    return "".join(c for c in s if not unicodedata.combining(c))


def names_brand(text):
    return bool(BRAND.search(fold(text)))


def find_cuts(segments, dur, head, tail):
    """segments: [(start, end, text)] in file time. → merged [[from, to, text]] to cut."""
    cuts = []
    for a, b, text in sorted(segments):
        if not names_brand(text):
            continue
        if a < head:
            cuts.append([0.0, min(dur, b + PAD), text.strip()])
        elif b > dur - tail:
            cuts.append([max(0.0, a - PAD), dur, text.strip()])
    cuts.sort()
    out = []
    for c in cuts:
        if out and c[0] <= out[-1][1] + 0.5:
            out[-1][1] = max(out[-1][1], c[1])
            out[-1][2] = (out[-1][2] + " " + c[2]).strip()
        else:
            out.append(c)
    return [[round(a, 2), round(b, 2), t] for a, b, t in out]


def clip(src, start, length, dst):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(start), "-t", str(length), "-i", src, "-vn", "-ac", "1", "-ar", "16000", dst], check=True)


def load(path):
    """16 kHz mono float samples read with ffmpeg (faster-whisper's own reader depends on the PyAV version)."""
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768


def transcribe(model, path, offset, lang):
    segs, _ = model.transcribe(load(path), language=lang, vad_filter=True, beam_size=5, condition_on_previous_text=False)
    return [(s.start + offset, s.end + offset, s.text) for s in segs]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("file")
    ap.add_argument("--dur", type=float, required=True)
    ap.add_argument("--head", type=float, default=150)
    ap.add_argument("--tail", type=float, default=240)
    ap.add_argument("--json")
    ap.add_argument("--model", default="medium")
    ap.add_argument("--full", action="store_true")
    a = ap.parse_args()
    from faster_whisper import WhisperModel
    model = WhisperModel(a.model, device="cpu", compute_type="int8")
    head = min(a.head, a.dur / 2)
    tail_from = max(head, a.dur - a.tail)
    segs, heard = [], {}
    if a.full:
        with tempfile.TemporaryDirectory() as d:
            wav = f"{d}/all.wav"
            clip(a.file, 0, a.dur, wav)
            segs = transcribe(model, wav, 0.0, "tr")
            # The edges once more with the language detected: a closing line may be in Uzbek
            for name, start, length in [("head", 0.0, head), ("tail", tail_from, a.dur - tail_from)]:
                if length <= 1 or any(names_brand(t) for s0, s1, t in segs if start <= s0 < start + length):
                    continue
                part = f"{d}/{name}.wav"
                clip(a.file, start, length, part)
                segs += [x for x in transcribe(model, part, start, None) if names_brand(x[2])]
        heard = {"head": " ".join(t.strip() for s0, _, t in segs if s0 < head)[:4000], "tail": " ".join(t.strip() for s0, _, t in segs if s0 >= tail_from)[:4000]}
        out = {"cuts": find_cuts(segs, a.dur, head, a.dur - tail_from), "heard": heard,
               "segments": [[round(s0, 2), round(s1, 2), t.strip()] for s0, s1, t in sorted(segs)],
               "mid": [[round(s0, 2), round(s1, 2), t.strip()] for s0, s1, t in sorted(segs) if head <= s0 and s1 <= tail_from and names_brand(t)]}
        if a.json:
            with open(a.json, "w", encoding="utf-8") as f:
                json.dump(out, f, ensure_ascii=False)
        else:
            json.dump(out, sys.stdout, ensure_ascii=False)
        return
    with tempfile.TemporaryDirectory() as d:
        parts = [("head", 0.0, head)]
        if a.dur - tail_from > 1:
            parts.append(("tail", tail_from, a.dur - tail_from))
        for name, start, length in parts:
            wav = f"{d}/{name}.wav"
            clip(a.file, start, length, wav)
            got = transcribe(model, wav, start, "tr")
            # A closing line may be in Uzbek: listen again with the language detected if Turkish found nothing
            if not any(names_brand(t) for _, _, t in got):
                got += transcribe(model, wav, start, None)
            segs += got
            heard[name] = " ".join(t.strip() for _, _, t in got if t.strip())[:4000]
    out = {"cuts": find_cuts(segs, a.dur, head, a.dur - tail_from), "heard": heard}
    if a.json:
        with open(a.json, "w", encoding="utf-8") as f:
            json.dump(out, f, ensure_ascii=False)
    else:
        json.dump(out, sys.stdout, ensure_ascii=False)


if __name__ == "__main__":
    main()
