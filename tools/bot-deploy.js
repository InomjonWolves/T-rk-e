// Deploys @TurkceYolBot to Vercel and points the Telegram webhook at it (.github/workflows/telegram-bot-deploy.yml).
//   1. assembles a folder: bot/ (function + vercel.json) + tools/telegram*.js, quiz.js + content.js, lugat.js, grammar-ex.js
//   2. `vercel deploy --prod` (project "turkceyol-bot"), TG_SECRET as the function's env
//   3. turns off Vercel login protection (Telegram must reach the URL), finds the production *.vercel.app domain
//   4. checks the function: with the secret → a reply, without → 401
//   5. setWebhook (secret_token = TG_SECRET)
//   6. Telegram sign-in (api/tgauth.js): with TG_LOGIN_SA (a role-less service account key) the function gets
//      TG_BOT_TOKEN and FB_SA_B64; self-check: a signed initData → a custom token that Firebase really accepts
// Needs VERCEL_TOKEN and TELEGRAM_BOT_TOKEN; TG_LOGIN_SA is optional (without it Telegram sign-in stays off).
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { hookSecret } = require("./telegram-bot.js");
const { api } = require("./telegram.js");

const ROOT = path.resolve(__dirname, "..");
const NAME = "turkceyol-bot";
const VT = process.env.VERCEL_TOKEN, TT = process.env.TELEGRAM_BOT_TOKEN;

function assemble(base = process.env.RUNNER_TEMP || os.tmpdir()) {
  const dir = path.join(base, NAME);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(path.join(dir, "api"), { recursive: true });
  fs.mkdirSync(path.join(dir, "tools"), { recursive: true });
  const cp = (from, to) => fs.copyFileSync(path.join(ROOT, from), path.join(dir, to || from));
  cp("bot/api/telegram.js", "api/telegram.js"); cp("bot/api/tgauth.js", "api/tgauth.js"); cp("bot/api/ai.js", "api/ai.js"); cp("assist-kb.js", "api/assist-kb.js"); cp("tools/stars.js", "api/stars.js"); cp("bot/vercel.json", "vercel.json"); cp("bot/package.json", "package.json");
  ["telegram.js", "telegram-bot.js", "quiz.js", "stars.js"].forEach(f => cp("tools/" + f));
  ["content.js", "lugat.js", "grammar-ex.js"].forEach(f => cp(f));
  return dir;
}
async function vapi(p, opt = {}, team) {
  const url = "https://api.vercel.com" + p + (team ? (p.includes("?") ? "&" : "?") + "teamId=" + team : "");
  const r = await fetch(url, Object.assign({}, opt, { headers: { Authorization: "Bearer " + VT, "Content-Type": "application/json" } }));
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Vercel ${p}: ${r.status} ${JSON.stringify(j.error || j).slice(0, 300)}`);
  return j;
}
async function main() {
  if (!VT || !TT) { console.log("VERCEL_TOKEN yoki TELEGRAM_BOT_TOKEN yoʻq"); return; }
  const secret = hookSecret(TT);
  console.log("::add-mask::" + secret);
  const dir = assemble();
  console.log("Vercel'ga joylanmoqda…");
  // The bot token: Telegram sign-in, copies to the admin, Stars invoices (api/ai.js op "invoice")
  const envs = ["-e", "TG_SECRET=" + secret, "-e", "TG_BOT_TOKEN=" + TT];
  const SA = process.env.TG_LOGIN_SA;
  if (SA) {
    const b64 = Buffer.from(SA.trim()).toString("base64");
    console.log("::add-mask::" + b64);
    envs.push("-e", "FB_SA_B64=" + b64);
  } else console.log("TG_LOGIN_SA yoʻq — Telegram orqali kirish oʻchiq qoladi");
  // The mock exam's examiner (api/ai.js) calls Gemini with this key
  // Premium payments (2026-12-08): the admin's chat for receipts, the card shown to learners (optional)
  for (const [k, v] of [["TG_ADMIN", process.env.TELEGRAM_ADMIN_ID], ["PAY_CARD", process.env.PAY_CARD], ["PAY_NAME", process.env.PAY_NAME]]) if (v && v.trim()) envs.push("-e", k + "=" + v.trim());
  // Telegram Stars (tools/stars.js): the plan is written to Firestore with the reminders' service account
  const PSA = process.env.PUSH_SERVICE_ACCOUNT;
  if (PSA && PSA.trim()) { const b = Buffer.from(PSA.trim()).toString("base64"); console.log("::add-mask::" + b); envs.push("-e", "PAY_SA_B64=" + b); }
  else console.log("PUSH_SERVICE_ACCOUNT yoʻq — Stars toʻlovidan keyin tarifni admin qoʻlda ochadi");
  const GK = process.env.GEMINI_API_KEY;
  if (GK) { console.log("::add-mask::" + GK); envs.push("-e", "GEMINI_API_KEY=" + GK.trim()); }
  else console.log("GEMINI_API_KEY yoʻq — imtihonni AI bilan tekshirish oʻchiq qoladi");
  const out = execFileSync("npx", ["--yes", "vercel@latest", "deploy", "--prod", "--yes", "--token", VT, ...envs], { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
  const depUrl = (out.match(/https:\/\/\S+\.vercel\.app/g) || []).pop();
  const link = JSON.parse(fs.readFileSync(path.join(dir, ".vercel/project.json"), "utf8"));
  const team = /^team_/.test(link.orgId) ? link.orgId : null;
  console.log("Joylandi:", depUrl, "loyiha", link.projectId);
  // Telegram cannot log in to Vercel: the bot URL must be public (the function itself checks TG_SECRET)
  await vapi(`/v9/projects/${link.projectId}`, { method: "PATCH", body: JSON.stringify({ ssoProtection: null, passwordProtection: null }) }, team)
    .catch(e => console.log("Himoyani oʻchirib boʻlmadi:", e.message));
  const doms = await vapi(`/v9/projects/${link.projectId}/domains`, {}, team);
  const names = (doms.domains || []).map(d => d.name).filter(n => n.endsWith(".vercel.app"));
  const host = names.sort((a, b) => a.length - b.length)[0];
  if (!host) throw new Error("Production domeni topilmadi: " + JSON.stringify(doms).slice(0, 300));
  const hook = `https://${host}/api/telegram`;
  console.log("Bot manzili:", hook);
  // Self-check (a fresh deployment may need a few seconds)
  const upd = { update_id: 1, message: { message_id: 1, date: Math.floor(Date.now() / 1000), chat: { id: 1, type: "private" }, text: "kitap" } };
  let ok = false, last = "";
  for (let i = 0; i < 6 && !ok; i++) {
    if (i) await new Promise(r => setTimeout(r, 5000));
    try {
      const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json", "X-Telegram-Bot-Api-Secret-Token": secret }, body: JSON.stringify(upd) });
      const body = await r.text();
      last = r.status + " " + body.slice(0, 200);
      const j = JSON.parse(body);
      ok = r.status === 200 && j.method === "sendMessage" && /kitob/.test(j.text);
    } catch (e) { last = last || e.message; }
  }
  if (!ok) throw new Error("Funksiya javob bermadi: " + last);
  const bad = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(upd) });
  if (bad.status !== 401) throw new Error("Kalitsiz soʻrov rad etilmadi: " + bad.status);
  console.log("Funksiya ishlayapti ✔");
  const noAuth = await fetch(`https://${host}/api/ai`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }).catch(() => ({ status: 0 }));
  if (noAuth.status !== 401) throw new Error("AI funksiyasi kirmagan soʻrovni rad etmadi: " + noAuth.status);
  if (SA) await authCheck(`https://${host}/api/tgauth`, GK && `https://${host}/api/ai`);
  await api(TT, "setWebhook", { url: hook, secret_token: secret, allowed_updates: ["message", "pre_checkout_query"], max_connections: 20 });
  const info = await api(TT, "getWebhookInfo");
  console.log("Webhook:", info.url, "| kutayotgan xabarlar:", info.pending_update_count, info.last_error_message ? "| oxirgi xato: " + info.last_error_message : "");
}
// Telegram sign-in end to end: initData signed the way Telegram does → our function → a custom token → Firebase accepts it.
// The test account (uid tg1) is removed again right away.
async function authCheck(url, aiUrl) {
  const crypto = require("crypto");
  const p = new URLSearchParams({ auth_date: String(Math.floor(Date.now() / 1000)), query_id: "check", user: JSON.stringify({ id: 1, first_name: "Tekshiruv" }) });
  const dcs = [...p].map(([k, v]) => k + "=" + v).sort().join("\n");
  const key = crypto.createHmac("sha256", "WebAppData").update(TT).digest();
  p.set("hash", crypto.createHmac("sha256", key).update(dcs).digest("hex"));
  const post = (u, body) => fetch(u, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
    .then(async r => ({ status: r.status, j: await r.json().catch(() => ({})) }));
  let a = { status: 0, j: {} };
  for (let i = 0; i < 6 && !a.j.token; i++) { if (i) await new Promise(r => setTimeout(r, 5000)); a = await post(url, { initData: p.toString() }).catch(e => ({ status: 0, j: { error: e.message } })); }
  if (a.status !== 200 || !a.j.token) throw new Error("Telegram kirish funksiyasi: " + a.status + " " + JSON.stringify(a.j).slice(0, 200));
  const bad = await post(url, { initData: p.toString().replace(/hash=[0-9a-f]{4}/, "hash=0000") });
  if (bad.status !== 401) throw new Error("Telegram kirish: notoʻgʻri imzo rad etilmadi (" + bad.status + ")");
  const apiKey = (fs.readFileSync(path.join(ROOT, "firebase-config.js"), "utf8").match(/apiKey:\s*"([^"]+)"/) || [])[1];
  const fb = await post("https://identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=" + apiKey, { token: a.j.token, returnSecureToken: true });
  if (fb.status !== 200 || !fb.j.idToken) throw new Error("Firebase custom tokenni qabul qilmadi: " + fb.status + " " + JSON.stringify(fb.j.error || fb.j).slice(0, 300));
  if (aiUrl) await aiCheck(aiUrl, fb.j.idToken).catch(e => console.log("::warning::AI tekshiruvi: " + e.message));
  if (aiUrl) await certCheck(aiUrl, fb.j.idToken);
  if (aiUrl) await invoiceCheck(aiUrl, fb.j.idToken);
  await post("https://identitytoolkit.googleapis.com/v1/accounts:delete?key=" + apiKey, { idToken: fb.j.idToken }).catch(() => {});
  console.log("Telegram orqali kirish ishlayapti ✔", url);
}
// The examiner end to end with the test account's ID token: a short letter is graded. Only a warning if it fails
// (the free daily quota may be spent) — the site then checks with its own rules.
async function aiCheck(url, idToken) {
  const body = { op: "write", task: { id: "1.1", lv: "A2", min: 30, max: 50, formal: false, tr: "Arkadaşınıza yeni evinizi anlatan kısa bir mesaj yazın.", need: ["Salomlashish", "Uy haqida", "Xayrlashish"] },
    text: "Merhaba Ayşe! Geçen hafta yeni eve taşındık. Ev çok güzel ama biraz küçük. İki oda ve büyük bir balkon var. Hafta sonu bize gel, birlikte çay içeriz. Görüşürüz!" };
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + idToken, Origin: "https://turkceyol.web.app" }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (r.status !== 200 || !j.r || !j.r.b) throw new Error(r.status + " " + JSON.stringify(j).slice(0, 400));
  console.log("Urinishlar:", JSON.stringify(j.d));
  console.log("AI tekshiruvi ishlayapti ✔", j.model, JSON.stringify(j.r.b), j.r.level, "xatolar:", j.r.errors.length);
}
// The practice certificate (no Gemini): signed with the test account, checked without one, an edited token refused — a failure stops the deploy
async function certCheck(url, idToken) {
  const post = b => fetch(url, { method: "POST", headers: Object.assign({ "Content-Type": "application/json", Origin: "https://turkceyol.web.app" }, b.op === "cert" ? { Authorization: "Bearer " + idToken } : {}), body: JSON.stringify(b) }).then(async x => ({ s: x.status, j: await x.json().catch(() => ({})) }));
  const c = await post({ op: "cert", cert: { n: "Sinov", t: "1", tt: "Deneme", v: 53.5, lv: "B2", s: { l: 60, r: 55, w: 47, s: 52 } } });
  if (c.s !== 200 || !c.j.token) throw new Error("Sertifikat: " + c.s + " " + JSON.stringify(c.j).slice(0, 200));
  const v = await post({ op: "verify", token: c.j.token }), no = await post({ op: "verify", token: c.j.token.slice(0, -2) + (c.j.token.endsWith("AA") ? "BB" : "AA") });
  if (!v.j.ok || no.j.ok) throw new Error("Sertifikat tekshiruvi: " + JSON.stringify([v.j.ok, no.j.ok]));
  console.log("Sertifikat imzosi ishlayapti ✔", c.j.id);
}
// Telegram Stars: the examiner's server makes a real invoice link for the test account (nothing is charged) — a failure
// stops the deploy, so a broken payment shows up at once (2026-12-17: the function could not load stars.js)
async function invoiceCheck(url, idToken) {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + idToken, Origin: "https://turkceyol.web.app" }, body: JSON.stringify({ op: "invoice", plan: "pro" }) });
  const j = await r.json().catch(() => ({}));
  if (r.status !== 200 || !j.r || !/^https:\/\/t\.me\/\$/.test(j.r.link || "")) throw new Error("Stars toʻlov havolasi: " + r.status + " " + JSON.stringify(j).slice(0, 300));
  console.log("Stars toʻlov havolasi ishlayapti ✔", j.r.stars, "⭐");
}
module.exports = { assemble };
if (require.main === module) main().catch(e => { console.error(e.message); process.exit(1); });
