// Referrals (2026-12-08): 5 friends who joined by my link and started learning = 1 month of Pro.
// When B accepts A's friend link (#do-<A>), the app writes refs/{B} = { by: A, at } once — B's own document, nobody can
// change it later (firestore.rules). This job (GitHub Actions, every 6 hours) counts, for every A, the friends that
// qualify: a new account (B's first learning day is not older than the link, give or take REF_SLACK days) that did
// at least REF_XP XP of practice. Every REF_N of them give A REF_DAYS days of Pro (prem/{A}; a running Max plan is
// lengthened by the same money's worth). refstat/{A} = { r — registered, n — qualified, paid — rewards given, at }
// is what the app shows; only this job writes either. Secret: PUSH_SERVICE_ACCOUNT. DRY=1 — print, write nothing.
const { accessToken, PROJECT } = require("./push.js");
const REF_N = 5, REF_DAYS = 30, REF_XP = 30, REF_SLACK = 2, DAY = 864e5;
const PRICE = { pro: 49000, max: 99000 }; // the same as js/premium.js

// Firestore REST values → plain JS (maps nested, timestamps as ms)
function val(v) {
  if (!v) return null;
  if ("integerValue" in v) return +v.integerValue;
  if ("doubleValue" in v) return +v.doubleValue;
  if ("stringValue" in v) return v.stringValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("timestampValue" in v) return Date.parse(v.timestampValue);
  if ("mapValue" in v) return obj(v.mapValue.fields);
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(val);
  return null;
}
const obj = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, val(v)]));
const dayMs = k => (typeof k === "string" && /^\d{4}-\d{2}-\d{2}$/.test(k) ? Date.parse(k + "T00:00:00Z") : NaN);

// Is friend B's account a new learner brought by the link?
function qualifies(ref, u) {
  if (!u || !(u.xp >= REF_XP)) return false;
  const first = dayMs(u.first);
  return !(first < (ref.at || 0) - REF_SLACK * DAY);
}
// refs: [{ id: B, by: A, at: ms }], users: { uid: { xp, first } }, stat: { A: { paid } }, prem: { A: { until: ms, plan } }
function settle(refs, users, stat, prem, now = Date.now()) {
  const per = {};
  for (const r of refs) {
    if (!r.by || r.by === r.id || !users[r.by]) continue;
    const s = per[r.by] = per[r.by] || { r: 0, n: 0 };
    s.r++;
    if (qualifies(r, users[r.id])) s.n++;
  }
  const stats = {}, grants = {};
  for (const [a, s] of Object.entries(per)) {
    const paid = (stat[a] && stat[a].paid) || 0, k = Math.floor(s.n / REF_N) - paid;
    stats[a] = { r: s.r, n: s.n, paid: paid + Math.max(0, k) };
    if (k <= 0) continue;
    const p = prem[a] || {}, live = p.until > now, max = live && p.plan === "max";
    const days = REF_DAYS * k * (max ? PRICE.pro / PRICE.max : 1);
    grants[a] = { plan: max ? "max" : "pro", until: Math.round(Math.max(now, p.until || 0) + days * DAY), days: Math.round(days * 10) / 10 };
  }
  return { stats, grants };
}

async function run(now = Date.now()) {
  const sa = JSON.parse(process.env.SA || "null");
  if (!sa) { console.log("SA yoʻq — takliflar hisoblanmadi"); return; }
  const tok = await accessToken(sa), auth = { Authorization: "Bearer " + tok, "Content-Type": "application/json" };
  const root = `projects/${PROJECT}/databases/(default)/documents`, base = `https://firestore.googleapis.com/v1/${root}`;
  const list = async (coll, mask) => {
    const out = []; let page = "";
    do {
      const r = await fetch(`${base}/${coll}?pageSize=300${(mask || []).map(m => "&mask.fieldPaths=" + m).join("")}${page ? "&pageToken=" + encodeURIComponent(page) : ""}`, { headers: auth });
      const j = await r.json();
      if (!r.ok) throw new Error(`list ${coll}: ` + JSON.stringify(j).slice(0, 300));
      (j.documents || []).forEach(d => out.push(Object.assign({ id: d.name.split("/").pop() }, obj(d.fields))));
      page = j.nextPageToken || "";
    } while (page);
    return out;
  };
  const get = async (coll, ids, mask) => {
    const out = {};
    for (let i = 0; i < ids.length; i += 100) {
      const r = await fetch(`${base}:batchGet`, { method: "POST", headers: auth, body: JSON.stringify(Object.assign({ documents: ids.slice(i, i + 100).map(id => `${root}/${coll}/${id}`) }, mask ? { mask: { fieldPaths: mask } } : {})) });
      const j = await r.json();
      if (!Array.isArray(j)) throw new Error(`batchGet ${coll}: ` + JSON.stringify(j).slice(0, 300));
      j.filter(x => x.found).forEach(x => { out[x.found.name.split("/").pop()] = obj(x.found.fields); });
    }
    return out;
  };
  const refs = await list("refs");
  if (!refs.length) { console.log("Takliflar yoʻq"); return; }
  const ids = [...new Set(refs.flatMap(r => [r.id, r.by]).filter(Boolean))];
  const u = await get("users", ids, ["progress.xp", "progress.first"]);
  const users = Object.fromEntries(Object.entries(u).map(([id, d]) => [id, (d && d.progress) || {}]));
  const A = [...new Set(refs.map(r => r.by).filter(Boolean))];
  const { stats, grants } = settle(refs, users, await get("refstat", A), await get("prem", A), now);
  const g = Object.keys(grants);
  console.log(`${refs.length} ta taklif, ${Object.keys(stats).length} ta taklif qiluvchi, ${g.length} ta Pro berildi${g.length ? ": " + g.map(a => `${a.slice(0, 6)}… +${grants[a].days} kun`).join(", ") : ""}`);
  if (process.env.DRY) return { stats, grants };
  const at = new Date(now).toISOString(), ts = ms => ({ timestampValue: new Date(ms).toISOString() });
  const writes = [
    ...Object.entries(stats).map(([a, s]) => ({ update: { name: `${root}/refstat/${a}`, fields: { r: { integerValue: String(s.r) }, n: { integerValue: String(s.n) }, paid: { integerValue: String(s.paid) }, at: { timestampValue: at } } } })),
    ...g.map(a => ({ update: { name: `${root}/prem/${a}`, fields: { until: ts(grants[a].until), plan: { stringValue: grants[a].plan }, by: { stringValue: "ref" }, at: { timestampValue: at } } } }))
  ];
  for (let i = 0; i < writes.length; i += 400) {
    const r = await fetch(`${base}:commit`, { method: "POST", headers: auth, body: JSON.stringify({ writes: writes.slice(i, i + 400) }) });
    if (!r.ok) throw new Error("commit: " + (await r.text()).slice(0, 300));
  }
  return { stats, grants };
}
module.exports = { settle, qualifies, val, REF_N, REF_DAYS, REF_XP, REF_SLACK };
if (require.main === module) run().catch(e => { console.error(e.message); process.exit(1); });
