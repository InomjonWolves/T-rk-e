// Before a deploy: the listening recordings (audio only — videos are too big for the hosting quota) come from the
// mock-media release into media/, so the site serves them itself (2026-12-05: a phone could not reach GitHub's file
// server; the release stays the fallback). Not committed to git (.gitignore); a file that cannot be fetched is skipped.
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), IDX = path.join(ROOT, "media", "index.json");
async function pull(fetchFn = fetch) {
  const idx = JSON.parse(fs.readFileSync(IDX, "utf8")), done = [];
  for (const [id, m] of Object.entries(idx.items || {})) {
    if (m.type !== "audio" || !/^[a-z0-9-]+\.m4a$/.test(m.file || "")) continue;
    const out = path.join(ROOT, "media", m.file);
    if (fs.existsSync(out) && fs.statSync(out).size === m.size) { done.push(id); continue; }
    try {
      const r = await fetchFn(m.url, { redirect: "follow" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const buf = Buffer.from(await r.arrayBuffer());
      if (m.size && buf.length !== m.size) throw new Error(`hajm ${buf.length} ≠ ${m.size}`);
      fs.writeFileSync(out, buf); done.push(id);
      console.log(`${m.file}: ${(buf.length / 1048576).toFixed(1)} MB`);
    } catch (e) { console.log(`${m.file}: olinmadi (${e.message}) — saytda faqat GitHub manzili ishlaydi`); }
  }
  return done;
}
module.exports = { pull };
if (require.main === module) pull().catch(e => { console.error(e); process.exit(1); });
