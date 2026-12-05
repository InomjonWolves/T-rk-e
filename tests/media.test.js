// Big listening recordings outside the site and the app: tools/media.js (names, cuts, compression with the owner's tags,
// «faststart»), tools/media-clean.py (which sentences name another centre), the workflow and the hosting rules, and the
// exam's player: streamed only (no Cache Storage, no service worker, nothing left in the element), no download or
// seeking controls, the play count, a lost connection gives the play back, a video keeps playing across redraws
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync, execFileSync } = require("child_process");
const { ROOT, launch, openApp } = require("./helpers");
const media = require("../tools/media.js");

let browser;
before(async () => { browser = await launch(); });
after(async () => { await browser.close(); });

// A WAV of the given length (a quiet tone) — what the fake release serves
function wav(sec, rate = 8000) {
  const n = Math.round(sec * rate), b = Buffer.alloc(44 + n * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.sin(i / rate * 2 * Math.PI * 330) * 3000), 44 + i * 2);
  return b;
}

test("media: names, cuts and compression — the owner's tags, faststart, the other centre's sentences cut out", () => {
  assert.equal(media.slug("Mock 01 — Dinleme (1).MP3"), "mock-01-dinleme-1");
  assert.equal(media.slug("Sınav İki ışık ğüşöç.wav"), "sinav-iki-isik-gusoc");
  assert.deepEqual(["a.mp3", "b.WAV", "c.mov", "d.mkv", "e.pdf"].map(media.kindOf), ["audio", "audio", "video", "video", null]);
  assert.equal(media.outName("x", "video"), "x.mp4");
  assert.equal(media.outName("x", "audio"), "x.m4a");
  assert.match(media.urlOf("mock-01.m4a"), /^https:\/\/github\.com\/[^/]+\/[^/]+\/releases\/download\/mock-media\/mock-01\.m4a$/);
  assert.deepEqual(media.keeps([[0, 4.15], [599.85, 650]], 650), [[4.15, 599.85]]);
  assert.deepEqual(media.keeps([[10, 12]], 30), [[0, 10], [12, 30]]);
  // The kept pieces cut with (a)trim and joined with concat (aselect left everything in on ffmpeg 8)
  const f = media.filters([[0, 4.15, "a"], [599.85, 650, "b"]], 650, "video");
  assert.match(f.graph, /\[0:a\]atrim=start=4\.15:end=599\.85,asetpts=PTS-STARTPTS\[ak0\]/);
  assert.match(f.graph, /\[0:v\]trim=start=4\.15:end=599\.85,setpts=PTS-STARTPTS\[vk0\]/);
  assert.match(f.graph, /concat=n=1:v=1:a=1\[vc\]\[ac\]/);
  assert.match(f.graph, /\[ac\]loudnorm=I=-16[^;]*afade=t=out[^;]*\[ao\]/, "a fade where the end was cut");
  assert.match(f.graph, /\[vc\]scale=-2:'min\(720,ih\)'/);
  assert.ok(Math.abs(f.left - (599.85 - 4.15)) < 0.01);
  const two = media.filters([[10, 12, "x"]], 30, "audio");
  assert.match(two.graph, /asplit=2\[as0\]\[as1\]/);
  assert.match(two.graph, /\[ak0\]\[ak1\]concat=n=2:v=0:a=1\[ac\]/);
  assert.doesNotMatch(two.graph, /afade/, "no fade when only the middle was cut");
  assert.equal(media.filters([], 100, "audio").graph, "[0:a]loudnorm=I=-16:TP=-1.5:LRA=11[ao]");
  const a = media.ffmpegArgs("in.wav", "out.m4a", "audio", [], 10, "t").join(" ");
  assert.match(a, /-c:a aac -b:a 64k/);
  assert.match(a, /-movflags \+faststart/);
  assert.match(a, /-map_metadata -1/, "the original's tags (another owner's) are dropped");
  assert.match(a, /copyright=© Türkçe Yoʻl/);
  assert.match(media.ffmpegArgs("in.mov", "out.mp4", "video", [], 10, "t").join(" "), /-c:v libx264 .*-crf 28/);
  // The real thing where ffmpeg is installed: 12 s, the first 1.5 and the last 4 cut → 6.5 s, AAC, mono, the owner's tags
  if (spawnSync("ffmpeg", ["-version"]).status !== 0) return;
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "media-")), src = path.join(d, "in.wav"), out = path.join(d, "out.m4a");
  fs.writeFileSync(src, wav(12, 22050));
  execFileSync("ffmpeg", media.ffmpegArgs(src, out, "audio", [[0, 1.5, "x"], [8, 12, "y"]], 12, "t"));
  const info = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration:format_tags=copyright:stream=codec_name,channels", "-of", "json", out], { encoding: "utf8" });
  const j = JSON.parse(info);
  assert.equal(j.streams[0].codec_name, "aac");
  assert.equal(j.streams[0].channels, 1);
  assert.ok(Math.abs(+j.format.duration - 6.5) < 0.2, j.format.duration);
  assert.match(j.format.tags.copyright, /Türkçe Yoʻl/);
  fs.rmSync(d, { recursive: true, force: true });
});

test("media: which sentences name another centre — Turkish, Uzbek, Whisper's spellings; «hilal» alone is a Turkish word", () => {
  const py = `
import importlib.util as u, json, sys
s = u.spec_from_file_location("mc", sys.argv[1]); m = u.module_from_spec(s); s.loader.exec_module(m)
names = [m.names_brand(t) for t in ["Hilol Edu oʻquv markazi", "Hilal eğitim merkezi tarafından", "XILOL EDU", "hilaledu.uz", "Gökyüzünde hilal vardı", "Kızılay hilal", "Hilol akademiyasi"]]
segs = [(0.5, 4.0, "Hilol Edu oʻquv markazi taqdim etadi."), (4.2, 9, "Birinci bölüm."), (300, 302, "Gökyüzünde hilal vardı."), (600, 640, "Bu sınav Hilal Edu eğitim merkezi tarafından hazırlandı."), (641, 650, "İyi çalışmalar.")]
print(json.dumps({"names": names, "cuts": m.find_cuts(segs, 650, 150, 240), "mid": m.find_cuts([(300, 305, "Hilol edu")], 650, 150, 240)}))`;
  const r = spawnSync("python3", ["-c", py, path.join(ROOT, "tools", "media-clean.py")], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  const o = JSON.parse(r.stdout);
  assert.deepEqual(o.names, [true, true, true, true, false, false, true]);
  assert.deepEqual(o.cuts, [[0, 4.15, "Hilol Edu oʻquv markazi taqdim etadi."], [599.85, 650, "Bu sınav Hilal Edu eğitim merkezi tarafından hazırlandı."]]);
  assert.deepEqual(o.mid, [], "the middle of a recording is not listened to");
});

test("media: the workflow, the index and the hosting rules — recordings never on the site or in the app", () => {
  const wf = fs.readFileSync(path.join(ROOT, ".github", "workflows", "media.yml"), "utf8");
  assert.match(wf, /workflow_dispatch/);
  assert.match(wf, /contents: write/);
  assert.match(wf, /node tools\/media\.js/);
  assert.match(wf, /git add media\/index\.json/);
  assert.match(wf, /firebase-hosting\.yml/);
  const idx = JSON.parse(fs.readFileSync(path.join(ROOT, "media", "index.json"), "utf8"));
  assert.ok(idx.items && typeof idx.items === "object");
  for (const [id, m] of Object.entries(idx.items)) {
    assert.match(id, /^[a-z0-9-]+$/);
    assert.ok(["audio", "video"].includes(m.type));
    assert.match(m.url, /^https:\/\/github\.com\/.+\/releases\/download\/mock-media\//);
    assert.ok(m.dur > 0 && m.size > 0);
  }
  const fb = JSON.parse(fs.readFileSync(path.join(ROOT, "firebase.json"), "utf8")).hosting;
  for (const ext of ["mp3", "mp4", "wav"]) assert.ok(fb.ignore.includes(`media/**/*.${ext}`), ext);
  // 2026-12-05: the processed audio (.m4a) is served by the site too — fetched from the release at deploy time, never
  // committed, never cached (no-store; the service worker leaves it alone)
  assert.ok(!fb.ignore.includes("media/**/*.m4a"));
  const hm = fb.headers.find(x => x.source === "media/**/*.m4a");
  assert.ok(hm && hm.headers.some(x => x.key === "Cache-Control" && x.value === "no-store"));
  assert.match(fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8"), /^media\/\*\.m4a$/m);
  assert.match(fs.readFileSync(path.join(ROOT, ".github", "workflows", "firebase-hosting.yml"), "utf8"), /node tools\/media-pull\.js/);
  assert.match(fs.readFileSync(path.join(ROOT, "sw.js"), "utf8"), /\\\/media\\\/\[\^\/\]\+\\\.\(m4a\|mp4\)\$/);
  const h = fb.headers.find(x => x.source === "media/index.json");
  assert.ok(h && h.headers.some(x => x.key === "Access-Control-Allow-Origin"), "the app reads the index from the site");
  const native = fs.readFileSync(path.join(ROOT, "tools", "native-www.js"), "utf8");
  assert.doesNotMatch(native, /media\//, "nothing of media/ goes into the app");
  // The service worker leaves other sites (the release) alone
  const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  assert.match(sw, /if \(!\(font \|\| url\.pathname\.startsWith\("\/firebasejs\/"\)\)\) return;/);
});

test("media: the exam streams a recording — own controls, the play count, nothing kept; a lost one gives the play back; a video across redraws", async () => {
  const { page, errors } = await openApp(browser, "#mock-1");
  let served = 0, fail = false;
  await page.route("https://media.test/**", r => { served++; return fail ? r.fulfill({ status: 404, body: "" }) : r.fulfill({ status: 200, contentType: "audio/wav", body: wav(1.2) }); });
  await page.waitForSelector(".mk-test");
  // The page is opened from the disk: the index (media/index.json) cannot be fetched — the part offers to try again
  await page.evaluate(() => { const t = mkTest("1"); t.l.parts[0].qs[0].audio = { media: "t-l1" }; t.l.parts[0].qs[1].audio = { media: "t-v1" }; S.mkStrict = false; });
  await page.click('[data-act="mk-start"][data-s="l"]');
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector('[data-act="mk-media-retry"]');
  await page.evaluate(() => { MEDIA_IDX = {
    "t-l1": { type: "audio", file: "t-l1.m4a", url: "https://media.test/t-l1.m4a", dur: 1.2, size: 20000 },
    "t-v1": { type: "video", file: "t-v1.mp4", url: "https://media.test/t-v1.mp4", dur: 1.2, size: 20000 } }; mkRender(); });
  await page.waitForSelector(".mk-media");
  assert.match(await page.textContent(".mk-media"), /0:02 · 2 marta tinglash mumkin/);
  // The site's own copy first, the release after it; a video only from the release
  assert.deepEqual(await page.evaluate(() => [mkMediaSrcs(MEDIA_IDX["t-l1"]), mkMediaSrcs(MEDIA_IDX["t-v1"])]), [["media/t-l1.m4a", "https://media.test/t-l1.m4a"], ["https://media.test/t-v1.mp4"]]);
  // Audio: plays to its end, the element is emptied, nothing in Cache Storage
  await page.click('.mk-media [data-act="mk-play"]');
  await page.waitForFunction(() => MK_PLAYING === null && MK.plays["l0.0"] === 1, null, { timeout: 15000 });
  assert.ok(served >= 1);
  const left = await page.evaluate(async () => {
    const urls = [];
    for (const k of await caches.keys()) for (const r of await (await caches.open(k)).keys()) urls.push(r.url);
    return { src: MK_MEL.getAttribute("src"), cached: urls.filter(u => u.includes("media.test")), controls: MK_MEL.controls, inDoc: document.contains(MK_MEL), nodl: MK_MEL.getAttribute("controlslist") };
  });
  assert.deepEqual(left, { src: null, cached: [], controls: false, inDoc: false, nodl: "nodownload noplaybackrate noremoteplayback" });
  assert.match(await page.textContent(".mk-media"), /1 marta tinglash mumkin/);
  // No connection: the play is given back
  fail = true;
  await page.click('.mk-media [data-act="mk-play"]');
  await page.waitForFunction(() => MK_PLAYING === null, null, { timeout: 15000 });
  assert.equal(await page.evaluate(() => MK.plays["l0.0"]), 1, "the failed play does not count");
  assert.match(await page.textContent("#toast"), /Yozuv yuklanmadi/);
  fail = false;
  // Video: its own slot, the same element stays playing while an answer redraws the page
  const vbtn = page.locator('.mk-media.vid [data-act="mk-play"]');
  await vbtn.click();
  await page.waitForSelector(".mk-vslot video.mk-video");
  const same = await page.evaluate(() => { const v = document.querySelector(".mk-vslot video"); document.querySelector('[data-act="mk-o"]').click(); return document.querySelector(".mk-vslot video") === v && !v.paused; });
  assert.ok(same, "the video survives the redraw");
  await page.waitForFunction(() => MK_PLAYING === null && MK.plays["l0.1"] === 1, null, { timeout: 15000 });
  assert.equal(await page.locator(".mk-vslot video").count(), 0, "the player is removed when it ends");
  // Leaving the page stops a recording at once
  await page.click('.mk-media [data-act="mk-play"]');
  await page.evaluate(() => { location.hash = "#mock"; });
  await page.waitForFunction(() => !MK_MEDIA && MK_PLAYING === null);
  assert.deepEqual(errors, []);
  await page.close();
});

test("media: an original pushed on the branch media-in (from a session that cannot write releases), the full transcript on the processed file's timeline", () => {
  // The transcript's times follow the file as it is served: the cut start is taken out, a sentence inside a cut is gone
  assert.deepEqual(media.onTimeline([[0, 4, "Hilol edu sunar."], [5, 9, "Birinci bölüm."], [20, 26, "İkinci bölüm."]], [[0, 4.2, "Hilol edu sunar."]]),
    [[0.8, 4.8, "Birinci bölüm."], [15.8, 21.8, "İkinci bölüm."]]);
  const js = fs.readFileSync(path.join(ROOT, "tools", "media.js"), "utf8"), wf = fs.readFileSync(path.join(ROOT, ".github", "workflows", "media.yml"), "utf8");
  assert.match(js, /importBranch[^]*git\/blobs[^]*upload\(src/);
  assert.match(js, /git\/refs\/heads\/\$\{IN\}`, \{ method: "DELETE" \}/, "the branch with the big file is deleted once processed");
  assert.match(wf, /full:[^]*FULL: \$\{\{ inputs\.full/);
  assert.match(fs.readFileSync(path.join(ROOT, ".github", "workflows", "test.yml"), "utf8"), /branches-ignore: \[media-in\]/);
  assert.match(fs.readFileSync(path.join(ROOT, "tools", "media-clean.py"), "utf8"), /--full[^]*"segments"[^]*"mid"/);
});

test("media: the deploy pulls the audio recordings from the release — not videos, the size checked, a failure skipped", async () => {
  const { pull } = require("../tools/media-pull.js");
  const idx = path.join(ROOT, "media", "index.json"), keep = fs.readFileSync(idx, "utf8");
  const made = [];
  try {
    fs.writeFileSync(idx, JSON.stringify({ items: {
      "zz-a": { type: "audio", file: "zz-a.m4a", url: "https://x.test/zz-a.m4a", size: 5 },
      "zz-b": { type: "audio", file: "zz-b.m4a", url: "https://x.test/zz-b.m4a", size: 9 },
      "zz-v": { type: "video", file: "zz-v.mp4", url: "https://x.test/zz-v.mp4", size: 5 } } }));
    const asked = [];
    const done = await pull(async u => { asked.push(u); return { ok: true, status: 200, arrayBuffer: async () => new Uint8Array(5).buffer }; });
    made.push("zz-a.m4a", "zz-b.m4a");
    assert.deepEqual(done, ["zz-a"], "the wrong size is skipped");
    assert.deepEqual(asked, ["https://x.test/zz-a.m4a", "https://x.test/zz-b.m4a"], "no video");
    assert.equal(fs.statSync(path.join(ROOT, "media", "zz-a.m4a")).size, 5);
    assert.ok(!fs.existsSync(path.join(ROOT, "media", "zz-b.m4a")));
  } finally {
    fs.writeFileSync(idx, keep);
    made.forEach(f => { try { fs.unlinkSync(path.join(ROOT, "media", f)); } catch (e) {} });
  }
});

test("media: the exam's stream loads the list of recordings itself — it played nothing before (2026-12-05)", async () => {
  const { page, errors } = await openApp(browser, "#mock-b1");
  await page.route("https://media.test/**", r => r.fulfill({ status: 200, contentType: "audio/wav", body: wav(1.2) }));
  await page.waitForSelector(".mk-test");
  // The list is fetched only when asked (here a fake one): the strict stream must ask for it, not fail at once
  await page.evaluate(() => {
    MEDIA_IDX = null; MK_GAP = 20; let asked = 0;
    loadMedia = () => { asked++; window.__asked = asked; return new Promise(r => setTimeout(() => { MEDIA_IDX = { "mock-10-dinleme": { type: "video", file: "x.mp4", url: "https://media.test/x.wav", dur: 1.2 } }; r(MEDIA_IDX); }, 150)); };
    S.mkStrict = true;
  });
  await page.click('[data-act="mk-start"][data-s="l"]');
  await page.click('[data-act="mk-go"]');
  await page.waitForFunction(() => MK_MEDIA && MK_MEDIA.started, null, { timeout: 10000 });
  assert.ok(await page.evaluate(() => window.__asked >= 1));
  assert.equal(await page.evaluate(() => MK.plays.lall), 1, "the whole section is one play");
  assert.deepEqual(errors, []);
  await page.close();
});
