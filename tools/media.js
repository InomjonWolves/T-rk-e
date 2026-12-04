// Big listening audio and video of the mock exams — outside the site and the app (.github/workflows/media.yml):
//   originals → the draft release "media-src" (only the owner and the workflows see it; the run creates it if missing)
//   every new or changed original: the sentences at its start and end that name another learning centre are cut
//   (tools/media-clean.py, Whisper), the sound evened out, compressed — audio: AAC 64 kbit/s mono .m4a; video:
//   H.264 ≤ 720p CRF 28 + AAC, «faststart» so it plays while it downloads — tagged © Türkçe Yoʻl, and uploaded to
//   the public prerelease "mock-media"; media/index.json lists what the site may play (url, type, length, size, cuts).
// The site streams from there (js/exam.js mkMedia*): never cached by the service worker, never part of the app.
//   node tools/media.js            process what is new (env GITHUB_TOKEN, GITHUB_REPOSITORY)
//   ONLY=<part of a name> FORCE=1 NO_CUT=1 SAMPLE=<file>  — one file, again, without cutting, a local file instead
//   FULL=1 — the whole recording transcribed with times, printed to the run's log (to place the exam's parts on it)
// Originals may also come on the branch "media-in" (pushed from a session that cannot write releases): its media files
// are copied into "media-src" first and the branch is deleted once they are processed.
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync, spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const REPO = process.env.GITHUB_REPOSITORY || "InomjonWolves/T-rk-e", TOKEN = process.env.GITHUB_TOKEN || "";
const SRC = process.env.MEDIA_SRC || "media-src", OUT = "mock-media";
const INDEX = path.join(ROOT, "media", "index.json");
const AUDIO = /\.(mp3|wav|m4a|aac|ogg|oga|opus|flac|wma)$/i, VIDEO = /\.(mp4|m4v|mov|mkv|webm|avi)$/i;
const OWNER = "Türkçe Yoʻl", COPY = "© Türkçe Yoʻl — turkceyol.web.app";

// A file name → the id the exam data uses: "Mock 01 — Dinleme (1).MP3" → "mock-01-dinleme-1"
const slug = name => name.replace(/\.[^.]+$/, "").replace(/[ıİ]/g, "i").replace(/[ʻʼ'’`]/g, "").normalize("NFKD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "media";
const kindOf = name => VIDEO.test(name) ? "video" : AUDIO.test(name) ? "audio" : null;
const outName = (id, kind) => id + (kind === "video" ? ".mp4" : ".m4a");
const urlOf = file => `https://github.com/${REPO}/releases/download/${OUT}/${encodeURIComponent(file)}`;

// The pieces kept between the cuts
function keeps(cuts, dur) {
  const out = [];
  let at = 0;
  for (const [a, b] of cuts.slice().sort((x, y) => x[0] - y[0])) { if (a > at + 0.05) out.push([at, Math.min(a, dur)]); at = Math.max(at, b); }
  if (dur - at > 0.05) out.push([at, dur]);
  return out;
}
const n3 = x => +x.toFixed(3);
// ffmpeg's filter graph: the kept pieces cut out with (a)trim and joined with concat (works the same in every ffmpeg
// version — «aselect» left everything in on ffmpeg 8), the sound evened out (speech at -16 LUFS), a short fade where
// the end was cut, a video at most 720 px high
function filters(cuts, dur, kind, audio = true) {
  const ks = cuts.length ? keeps(cuts, dur) : [[0, dur]], n = ks.length, vid = kind === "video";
  const left = ks.reduce((a, [x, y]) => a + y - x, 0), endCut = cuts.some(([, b]) => b >= dur - 0.05);
  const post = ["loudnorm=I=-16:TP=-1.5:LRA=11", endCut && left > 2 && `afade=t=out:st=${(left - 0.8).toFixed(2)}:d=0.8`].filter(Boolean).join(",");
  const g = [];
  if (!cuts.length) {
    if (audio) g.push(`[0:a]${post}[ao]`);
    if (vid) g.push(`[0:v]scale=-2:'min(720,ih)',format=yuv420p[vo]`);
    return { graph: g.join(";"), left };
  }
  const tr = (f, i, [x, y]) => `${f}=start=${n3(x)}:end=${n3(y)},${f === "trim" ? "setpts" : "asetpts"}=PTS-STARTPTS`;
  if (audio) g.push(n > 1 ? `[0:a]asplit=${n}${ks.map((_, i) => `[as${i}]`).join("")}` : "");
  if (vid) g.push(n > 1 ? `[0:v]split=${n}${ks.map((_, i) => `[vs${i}]`).join("")}` : "");
  ks.forEach((k, i) => {
    if (audio) g.push(`${n > 1 ? `[as${i}]` : "[0:a]"}${tr("atrim", i, k)}[ak${i}]`);
    if (vid) g.push(`${n > 1 ? `[vs${i}]` : "[0:v]"}${tr("trim", i, k)}[vk${i}]`);
  });
  const ins = ks.map((_, i) => (vid ? `[vk${i}]` : "") + (audio ? `[ak${i}]` : "")).join("");
  g.push(`${ins}concat=n=${n}:v=${vid ? 1 : 0}:a=${audio ? 1 : 0}${vid ? "[vc]" : ""}${audio ? "[ac]" : ""}`);
  if (audio) g.push(`[ac]${post}[ao]`);
  if (vid) g.push(`[vc]scale=-2:'min(720,ih)',format=yuv420p[vo]`);
  return { graph: g.filter(Boolean).join(";"), left };
}
function ffmpegArgs(src, dst, kind, cuts, dur, title, audio = true) {
  const { graph } = filters(cuts, dur, kind, audio);
  const meta = ["-metadata", `title=${title}`, "-metadata", `artist=${OWNER}`, "-metadata", `album=${OWNER} — imtihon sinovlari`, "-metadata", `copyright=${COPY}`, "-metadata", `comment=${COPY}`];
  const a = audio ? ["-map", "[ao]", "-ac", "1", "-ar", "44100", "-c:a", "aac", "-b:a", "64k"] : ["-an"];
  const v = kind === "video" ? ["-map", "[vo]", "-c:v", "libx264", "-preset", "medium", "-crf", "28", "-profile:v", "main"] : ["-vn"];
  return ["-v", "error", "-y", "-i", src, "-filter_complex", graph, ...v, ...a, "-movflags", "+faststart", "-map_metadata", "-1", ...meta, dst];
}
const probe = f => +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" }).trim() || 0;

/* ---------- GitHub ---------- */
async function gh(p, opt = {}) {
  const r = await fetch(p.startsWith("http") ? p : `https://api.github.com/repos/${REPO}${p}`, Object.assign({}, opt, {
    headers: Object.assign({ Authorization: "Bearer " + TOKEN, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }, opt.headers || {})
  }));
  if (!r.ok && r.status !== 404) throw new Error(`GitHub ${opt.method || "GET"} ${p}: ${r.status} ${(await r.text()).slice(0, 300)}`);
  return r.status === 204 || r.status === 404 ? null : r.json();
}
// Drafts have no tag yet: they are found in the list
async function release(tag, create) {
  const list = (await gh("/releases?per_page=100")) || [];
  return list.find(r => r.tag_name === tag) || (create ? gh("/releases", { method: "POST", body: JSON.stringify(Object.assign({ tag_name: tag, target_commitish: "main" }, create)) }) : null);
}
const curl = args => execFileSync("curl", ["-sSfL", "--retry", "3", "-H", "Authorization: Bearer " + TOKEN, ...args], { stdio: ["ignore", "pipe", "inherit"], maxBuffer: 64 << 20 });
const download = (asset, dst) => curl(["-H", "Accept: application/octet-stream", "-o", dst, `https://api.github.com/repos/${REPO}/releases/assets/${asset.id}`]);
async function upload(rel, file, name, type) {
  const old = (rel.assets || []).find(a => a.name === name);
  if (old) await gh(`/releases/assets/${old.id}`, { method: "DELETE" });
  const out = curl(["-X", "POST", "-H", "Content-Type: " + type, "-T", file, `https://uploads.github.com/repos/${REPO}/releases/${rel.id}/assets?name=${encodeURIComponent(name)}`]);
  return JSON.parse(out.toString("utf8"));
}

/* ---------- One file ---------- */
function cutsOf(file, dur, id) {
  if (process.env.NO_CUT) return { cuts: [], heard: {} };
  const out = path.join(os.tmpdir(), id + ".cuts.json");
  const r = spawnSync("python3", [path.join(__dirname, "media-clean.py"), file, "--dur", String(dur), "--json", out].concat(process.env.FULL ? ["--full"] : []), { stdio: ["ignore", "inherit", "inherit"] });
  if (r.status !== 0) throw new Error("media-clean.py yiqildi: " + id);
  return JSON.parse(fs.readFileSync(out, "utf8"));
}
const hasAudio = f => !!execFileSync("ffprobe", ["-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", f], { encoding: "utf8" }).trim();
function encode(file, id, kind, title) {
  const dur = probe(file), c = cutsOf(file, dur, id), dst = path.join(os.tmpdir(), outName(id, kind)), au = hasAudio(file);
  if (!au && kind === "audio") throw new Error(id + ": ovoz yoʻlagi yoʻq");
  execFileSync("ffmpeg", ffmpegArgs(file, dst, kind, c.cuts, dur, title, au), { stdio: "inherit" });
  // The result must be as long as the pieces kept: a cut that did not happen stops the run
  const got = probe(dst), want = filters(c.cuts, dur, kind, au).left;
  if (Math.abs(got - want) > Math.max(1.5, want * 0.01)) throw new Error(`${id}: natija ${got.toFixed(1)} s, kutilgani ${want.toFixed(1)} s — kesish bajarilmadi`);
  return { dst, dur: Math.round(got * 10) / 10, size: fs.statSync(dst).size, src: dur, cuts: c.cuts, heard: c.heard, segments: c.segments, mid: c.mid };
}
// The transcript on the processed file's own timeline (the cut pieces taken out): [from, to, text] → log lines
function onTimeline(segs, cuts) {
  const shift = t => t - cuts.filter(([, b]) => b <= t).reduce((a, [x, y]) => a + (y - x), 0);
  return segs.filter(([a, b]) => !cuts.some(([x, y]) => a >= x - 0.01 && b <= y + 0.01)).map(([a, b, t]) => [Math.round(Math.max(0, shift(a)) * 100) / 100, Math.round(shift(b) * 100) / 100, t]);
}

/* ---------- Originals on the branch "media-in" → the draft release ---------- */
const IN = process.env.MEDIA_IN || "media-in";
async function importBranch(src) {
  const ref = await gh(`/git/ref/heads/${IN}`);
  if (!ref) return null;
  const tree = await gh(`/git/trees/${ref.object.sha}?recursive=1`), got = [];
  for (const f of (tree && tree.tree) || []) {
    const name = path.basename(f.path);
    if (f.type !== "blob" || !kindOf(name)) continue;
    if ((src.assets || []).some(a => a.name === name && a.size === f.size)) { got.push(name); continue; }
    const tmp = path.join(os.tmpdir(), "in-" + f.sha);
    curl(["-H", "Accept: application/vnd.github.raw", "-o", tmp, `https://api.github.com/repos/${REPO}/git/blobs/${f.sha}`]);
    if (fs.statSync(tmp).size !== f.size) throw new Error(`${name}: ${IN} dan toʻliq olinmadi`);
    console.log(`${IN} → ${SRC}: ${name} (${mb(f.size)})`);
    const up = await upload(src, tmp, name, kindOf(name) === "video" ? "video/mp4" : "audio/mpeg");
    src.assets = (src.assets || []).filter(a => a.name !== name).concat([up]);
    fs.rmSync(tmp, { force: true });
    got.push(name);
  }
  return got;
}
const mb = n => (n / 1048576).toFixed(1) + " MB";
const clock = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

async function main() {
  const idx = fs.existsSync(INDEX) ? JSON.parse(fs.readFileSync(INDEX, "utf8")) : { items: {} };
  idx.items = idx.items || {};
  const report = [], only = process.env.ONLY ? slug(process.env.ONLY) : "";
  // A local file: a check of the whole chain without GitHub (SAMPLE=<file>)
  if (process.env.SAMPLE) {
    const f = process.env.SAMPLE, kind = kindOf(f), id = slug(path.basename(f)), r = encode(f, id, kind, id);
    console.log(JSON.stringify({ id, kind, dur: r.dur, src: r.src, size: r.size, cuts: r.cuts, heard: r.heard, out: r.dst }, null, 1));
    return;
  }
  if (!TOKEN) throw new Error("GITHUB_TOKEN yoʻq");
  const src = await release(SRC, { name: "Media manbalari (yopiq)", draft: true, prerelease: true, body: "Yopiq: asl audio/video va kitob shu yerga yuklanadi (Edit → Attach binaries → Save draft). Keyin Actions → «Media» → Run workflow." });
  const out = await release(OUT, { name: "Imtihon audio va videolari", prerelease: true, body: `Türkçe Yoʻl imtihon sinovlarining tinglash qismi uchun audio va videolar. ${COPY}. Sayt va ilova ularni shu yerdan oqim bilan ijro etadi.` });
  const fromBranch = await importBranch(src);
  if (fromBranch) report.push(`- ${IN} branch'idan: ${fromBranch.join(", ") || "media fayl yoʻq"}`);
  const used = new Set();
  for (const a of src.assets || []) {
    const kind = kindOf(a.name);
    if (!kind) { report.push(`- ${a.name}: media emas — oʻtkazildi`); continue; }
    let id = slug(a.name);
    while (used.has(id)) id += "-2";
    used.add(id);
    if (only && !id.includes(only)) continue;
    const had = idx.items[id], file = outName(id, kind);
    if (had && had.src && had.src.id === a.id && had.src.size === a.size && !process.env.FORCE && (out.assets || []).some(x => x.name === file)) continue;
    console.log(`→ ${a.name} (${mb(a.size)})`);
    const tmp = path.join(os.tmpdir(), "src-" + a.id + path.extname(a.name));
    download(a, tmp);
    const r = encode(tmp, id, kind, id);
    const up = await upload(out, r.dst, file, kind === "video" ? "video/mp4" : "audio/mp4");
    out.assets = (out.assets || []).filter(x => x.name !== file).concat([up]);
    idx.items[id] = { type: kind, file, url: urlOf(file), dur: r.dur, size: r.size, src: { name: a.name, id: a.id, size: a.size }, cut: r.cuts, at: new Date().toISOString().slice(0, 10) };
    fs.rmSync(tmp, { force: true }); fs.rmSync(r.dst, { force: true });
    report.push(`- **${id}** (${kind}): ${mb(a.size)} → ${mb(r.size)}, ${clock(r.src)} → ${clock(r.dur)}` + (r.cuts.length ? `; kesildi: ${r.cuts.map(([x, y, t]) => `${clock(x)}–${clock(y)} «${t}»`).join("; ")}` : "; kesilgan joy yoʻq") + (r.heard.tail ? `\n  - oxiri: «…${r.heard.tail.slice(-220)}»` : "")
      + (r.mid && r.mid.length ? `\n  - ⚠ oʻrtada markaz nomi (kesilmadi, tinglab koʻring): ${r.mid.map(([x, , t]) => `${clock(x)} «${t}»`).join("; ")}` : ""));
    // The transcript on the processed file's timeline (log only: the exam's parts are placed on it by their times)
    if (r.segments) { console.log(`::group::${id} — toʻliq matn (natija faylining vaqti bilan)`); onTimeline(r.segments, r.cuts).forEach(([x, y, t]) => console.log(`[${x.toFixed(1)}–${y.toFixed(1)}] ${t}`)); console.log("::endgroup::"); }
  }
  // Files gone from the sources leave the index too (their copy in mock-media stays until deleted by hand)
  const names = new Set((src.assets || []).map(a => a.name));
  Object.keys(idx.items).forEach(id => { if (idx.items[id].src && !names.has(idx.items[id].src.name)) { report.push(`- ${id}: manbada yoʻq — roʻyxatdan chiqarildi`); delete idx.items[id]; } });
  // Everything from the branch is in the release now and processed: the branch (with its big file) goes
  if (fromBranch) { await gh(`/git/refs/heads/${IN}`, { method: "DELETE" }); report.push(`- ${IN} branch'i oʻchirildi`); }
  idx.base = `https://github.com/${REPO}/releases/download/${OUT}/`;
  fs.mkdirSync(path.dirname(INDEX), { recursive: true });
  fs.writeFileSync(INDEX, JSON.stringify(idx, null, 1) + "\n");
  const md = `### Media\n${report.length ? report.join("\n") : "Yangi fayl yoʻq."}\n`;
  console.log(md);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
}
module.exports = { slug, kindOf, outName, keeps, filters, ffmpegArgs, urlOf, onTimeline };
if (require.main === module) main().catch(e => { console.error(e.message); process.exit(1); });
