// A trial of Gemini voices for single words (2026-11-30): 30 words recorded in the words' voice (tools/audio-voice.json →
// "a"), each put after its current recording in one file to compare — old, then new. Nothing on the site changes:
// the files go to sample/ (pushed to the audio-sample branch by .github/workflows/audio-sample.yml).
//   GEMINI_API_KEY=… node tools/audio-sample.js
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const { audioKey, fileOf, gBody, splitClean, gen, listModels, mp3, P_LIST, P_ONE } = require("./audio-gen.js");
const OUT = path.join(__dirname, "..", "sample");
const WORDS = ["Merhaba", "Teşekkür ederim", "teşekkürler", "kitap", "öğretmen", "çocuk", "şehir", "ağaç", "ılık", "güzel", "köprü", "üzüm",
  "deniz", "ekmek", "su", "kahve", "arkadaş", "okul", "pencere", "yağmur", "çiçek", "sabah", "akşam", "hastane", "havalimanı", "bilgisayar",
  "kırmızı", "yeşil", "büyük", "küçük"];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const slug = w => w.toLowerCase().replace(/[^a-zçğıöşü]+/g, "-");

async function main() {
  const key = (process.env.GEMINI_API_KEY || "").trim();
  if (!key) { console.log("GEMINI_API_KEY yoʻq"); return; }
  const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, "audio-voice.json"), "utf8"));
  const voice = process.env.SAMPLE_VOICE || cfg.a;
  const models = await listModels(key, cfg.models || []);
  console.log(`Model: ${models[0]}, ovoz: ${voice}`);
  fs.mkdirSync(path.join(OUT, "yangi"), { recursive: true });
  const jobs = [];
  for (let i = 0; i < WORDS.length; i += 4) jobs.push(WORDS.slice(i, i + 4));
  const made = new Map();
  while (jobs.length) {
    const job = jobs.shift(), n = job.length;
    const text = n === 1 ? `${P_ONE}\n${job[0]}` : `${P_LIST}\n\n${job.join("\n")}`;
    let r;
    try { r = await gen(key, models, gBody(text, voice)); }
    catch (e) {
      console.log(`Xato: ${e.message}`);
      if (/limit/i.test(e.message) || (job.tries = (job.tries || 0) + 1) > 2) { if (n > 1 && !/limit/i.test(e.message)) { const h = Math.ceil(n / 2); jobs.unshift(job.slice(0, h), job.slice(h)); continue; } break; }
      jobs.unshift(job); await sleep(8000); continue;
    }
    const why = [], parts = splitClean(r.pcm, r.rate, n, job.map(w => w.length), why);
    if (!parts) {
      console.log(`Boʻlinmadi (${n}): ${why.join("; ")}`);
      if (n > 1) { const h = Math.ceil(n / 2); jobs.unshift(job.slice(0, h), job.slice(h)); } else console.log(`Oʻtkazildi: ${job[0]}`);
    } else parts.forEach((p, i) => { const f = path.join(OUT, "yangi", slug(job[i]) + ".mp3"); fs.writeFileSync(f, mp3(p, r.rate)); made.set(job[i], f); });
    await sleep(7000);
  }
  // One file to listen to: for each word the current recording, a short pause, the new one, a longer pause
  const silence = s => { const f = path.join(OUT, `sil${s}.mp3`); spawnSync("ffmpeg", ["-loglevel", "error", "-y", "-f", "lavfi", "-i", `anullsrc=r=24000:cl=mono`, "-t", String(s), "-c:a", "libmp3lame", "-b:a", "48k", f]); return f; };
  if (!made.size) throw new Error("hech narsa yozilmadi");
  const s1 = silence(0.6), s2 = silence(1.3), list = [];
  for (const w of WORDS) {
    if (!made.has(w)) continue;
    const old = fileOf(audioKey(w, "a"));
    if (fs.existsSync(old)) list.push(old, s1);
    list.push(made.get(w), s2);
  }
  fs.writeFileSync(path.join(OUT, "list.txt"), list.map(f => `file '${path.resolve(f)}'`).join("\n") + "\n");
  const c = spawnSync("ffmpeg", ["-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", path.join(OUT, "list.txt"), "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "64k", path.join(OUT, "eski-va-yangi.mp3")]);
  if (c.status !== 0) throw new Error("ffmpeg: " + String(c.stderr).slice(0, 300));
  // The new recordings alone, one after another
  const only = WORDS.filter(w => made.has(w)).flatMap(w => [made.get(w), s2]);
  fs.writeFileSync(path.join(OUT, "list2.txt"), only.map(f => `file '${path.resolve(f)}'`).join("\n") + "\n");
  spawnSync("ffmpeg", ["-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", path.join(OUT, "list2.txt"), "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "64k", path.join(OUT, "faqat-yangi.mp3")]);
  fs.writeFileSync(path.join(OUT, "sozlar.txt"), WORDS.map((w, i) => `${i + 1}. ${w}${made.has(w) ? "" : " — yozilmadi"}`).join("\n") + "\n");
  for (const f of ["list.txt", "list2.txt", "sil0.6.mp3", "sil1.3.mp3"]) fs.rmSync(path.join(OUT, f), { force: true });
  console.log(`Yozildi: ${made.size}/${WORDS.length}`);
}
main().catch(e => { console.error(e.message); process.exit(1); });
