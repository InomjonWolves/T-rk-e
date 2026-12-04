// Mock exam calibration (the 75-point method, tools/cefr/REJA.md 1-bosqich): every finished listening or reading section
// leaves an anonymous row in Firestore mkr/ — the test, the section, θ and the answers (0/1). Once a test's section has
// 200+ rows, its cohort μ (mean θ) and σ (standard deviation of θ) replace 0 and 1 in Z = (θ − μ) / σ: mock-calib.json,
// read by the app with mock.js. Runs weekly (.github/workflows/mock-calib.yml); SA — the PUSH_SERVICE_ACCOUNT key.
//   node tools/mock-calib.js          → writes mock-calib.json when something changed
//   DRY=1 node tools/mock-calib.js    → only prints
const fs = require("fs");
const path = require("path");
const { accessToken, PROJECT } = require("./push.js");

const MIN_N = 200;
const OUT = path.join(__dirname, "..", "mock-calib.json");
const num = v => v == null ? null : "doubleValue" in v ? +v.doubleValue : "integerValue" in v ? +v.integerValue : null;
const str = v => v && "stringValue" in v ? v.stringValue : "";

// rows [{t, s, th, r}] → {tests: {id: {l: {n, mu?, sigma?}, r: …}}}; μ and σ only with MIN_N rows or more
function calib(rows, minN = MIN_N) {
  const by = {};
  rows.forEach(x => {
    if (!x.t || (x.s !== "l" && x.s !== "r") || typeof x.th !== "number" || !isFinite(x.th)) return;
    ((by[x.t] = by[x.t] || {})[x.s] = by[x.t][x.s] || []).push(x.th);
  });
  const tests = {};
  Object.keys(by).sort().forEach(id => {
    tests[id] = {};
    Object.keys(by[id]).sort().forEach(s => {
      const a = by[id][s], n = a.length, c = { n };
      if (n >= minN) {
        const mu = a.reduce((p, x) => p + x, 0) / n, sd = Math.sqrt(a.reduce((p, x) => p + (x - mu) * (x - mu), 0) / (n - 1));
        // A cohort that all answered alike would give σ ≈ 0: then there is nothing to scale by yet
        if (sd >= 0.2) Object.assign(c, { mu: Math.round(mu * 1e4) / 1e4, sigma: Math.round(sd * 1e4) / 1e4 });
      }
      tests[id][s] = c;
    });
  });
  return { tests };
}

async function rowsOf(token, f = fetch) {
  const rows = [];
  let page = "";
  for (let i = 0; i < 400; i++) {
    const u = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/mkr?pageSize=300${page ? "&pageToken=" + encodeURIComponent(page) : ""}`;
    const r = await f(u, { headers: { Authorization: "Bearer " + token } }), j = await r.json();
    if (!r.ok) throw new Error("mkr " + r.status + " " + JSON.stringify(j).slice(0, 200));
    (j.documents || []).forEach(d => { const x = d.fields || {}; rows.push({ t: str(x.t), s: str(x.s), th: num(x.th), r: str(x.r) }); });
    if (!j.nextPageToken) break;
    page = j.nextPageToken;
  }
  return rows;
}

async function run() {
  const sa = JSON.parse(process.env.SA || "null");
  if (!sa) { console.log("SA (PUSH_SERVICE_ACCOUNT) yoʻq — kalibrlash oʻtkazib yuborildi"); return; }
  const rows = await rowsOf(await accessToken(sa, "https://www.googleapis.com/auth/datastore"));
  const c = calib(rows), old = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : null;
  Object.entries(c.tests).forEach(([id, t]) => Object.entries(t).forEach(([s, x]) => console.log(`${id}/${s}: ${x.n} ta javob${x.mu != null ? ` · μ ${x.mu} · σ ${x.sigma}` : ` (μ, σ — ${MIN_N} tadan keyin)`}`)));
  if (old && JSON.stringify(old.tests) === JSON.stringify(c.tests)) { console.log("Oʻzgarmadi"); return; }
  if (process.env.DRY) return;
  fs.writeFileSync(OUT, JSON.stringify(Object.assign({ at: new Date().toISOString().slice(0, 10), min: MIN_N }, c), null, 1) + "\n");
  console.log("mock-calib.json yozildi");
}

if (require.main === module) run().catch(e => { console.error(e.message); process.exit(1); });
module.exports = { calib, rowsOf, MIN_N };
