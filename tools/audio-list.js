// The recordings Gemini made (audio/gemini.txt) with the text each one must say, for tools/audio-check.py:
//   node tools/audio-list.js out.json            every Gemini recording
//   node tools/audio-list.js out.json --changed  only the ones this run added or changed (git status of audio/)
// Each row: { key, file, text, v: "p:<speaker>" | "a" | "b", g: story / dialog / exam group }
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const { audioKey, fileOf } = require("./audio-gen.js");
const ROOT = path.resolve(__dirname, "..");

(async () => {
  const out = process.argv[2], changed = process.argv.includes("--changed");
  if (!out) { console.error("node tools/audio-list.js <out.json> [--changed]"); process.exit(2); }
  const gem = new Set(fs.readFileSync(path.join(ROOT, "audio", "gemini.txt"), "utf8").split("\n").map(l => l.split(" ")[0]).filter(Boolean));
  let only = null;
  if (changed) {
    const st = spawnSync("git", ["status", "--porcelain", "--", "audio"], { cwd: ROOT, encoding: "utf8" }).stdout || "";
    only = new Set(st.split("\n").map(l => (l.match(/([0-9a-z]{11})\.mp3$/) || [])[1]).filter(Boolean));
  }
  const list = await require("./audio-texts.js").collect();
  const grp = new Map();
  for (const g of list.groups || []) for (const [who, text] of g.lines) grp.set(audioKey(text, "p:" + who), g.id);
  const rows = [];
  for (const [v, text] of list) {
    const key = audioKey(text, v);
    if (!gem.has(key) || (only && !only.has(key)) || !fs.existsSync(fileOf(key))) continue;
    rows.push({ key, file: path.relative(ROOT, fileOf(key)), text, v, g: grp.get(key) || "" });
  }
  fs.writeFileSync(out, JSON.stringify(rows));
  console.log(`${rows.length} ta Gemini yozuvi${changed ? " (shu ishga tushirishda yozilgan)" : ""}`);
})().catch(e => { console.error(e.message); process.exit(1); });
