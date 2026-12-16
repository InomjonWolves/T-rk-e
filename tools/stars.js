/* Telegram Stars payments for the plans (2026-12-16). Inside the Mini App digital goods are paid in Telegram Stars (XTR):
   1. the app asks bot/api/ai.js (op "invoice", the learner's Firebase ID token) → invoiceBody → createInvoiceLink;
      the payload carries the plan and the account id (ty1|<plan>|<uid>), so the plan opens on the account that paid;
   2. Telegram asks the webhook (bot/api/telegram.js) before charging: pre_checkout_query → checkout (plan and amount
      must match STARS) → answerPreCheckoutQuery;
   3. after the charge Telegram sends a message with successful_payment → paid → grant: prem/{uid} gets 30 days (a change
      of plan keeps what is left, by price — the same rule as js/premium.js premUntilNew), and pays/{charge id} is
      created in the same commit with «must not exist», so a repeated update never grants twice. Firestore is written
      with a service account (env PAY_SA_B64 = the PUSH_SERVICE_ACCOUNT key, role «Cloud Datastore User»; security
      rules do not apply to it). Without that key the learner is told the plan opens shortly and the admin gets the
      uid and plan to grant by hand on #admin.
   Refunds: the admin writes /refund <telegram user id> <charge id> to the bot (refundStarPayment); the plan is not
   taken back automatically. Learners reach payment support with /paysupport (Telegram requires it of payment bots).
   Prices: STARS must equal PLANS[…].stars in js/premium.js (a test checks); PRICE — the soʻm prices, for the change of plan. */
const STARS = { pro: 250, max: 550 };
const PRICE = { pro: 39000, max: 89000 };
const NAMES = { pro: "Pro", max: "Max" };
const WHAT = {
  pro: "1–10-Mocklar, 0–75 ball va daraja; AI imtihonchi 24 soatda 1 ta Mock uchun",
  max: "1–20-Mocklar, AI imtihonchi cheklovsiz, har savolga izoh, «Xatolar ustida ishlash», sinov sertifikati"
};
const DAYS = 30, DAY = 864e5;
const SITE = "https://turkceyol.web.app/";
const UID_RE = /^[A-Za-z0-9:_-]{1,100}$/;

const parsePayload = s => { const m = /^ty1\|(pro|max)\|([A-Za-z0-9:_-]{1,100})$/.exec(String(s || "")); return m ? { plan: m[1], uid: m[2] } : null; };
function invoiceBody(plan, uid) {
  if (!STARS[plan] || !UID_RE.test(String(uid || ""))) return null;
  return {
    title: `Deneme sınavı — ${NAMES[plan]} · 30 kun`,
    description: `${WHAT[plan]}. Toʻlovdan keyin tarif shu hisobda darhol ochiladi.`,
    payload: `ty1|${plan}|${uid}`, currency: "XTR",
    prices: [{ label: `${NAMES[plan]} · 30 kun`, amount: STARS[plan] }]
  };
}
// Before the charge: only our own payload, in Stars, at today's price
function checkout(q) {
  const p = parsePayload(q && q.invoice_payload);
  const ok = !!p && q.currency === "XTR" && q.total_amount === STARS[p.plan];
  return ok ? { method: "answerPreCheckoutQuery", pre_checkout_query_id: q.id, ok: true }
    : { method: "answerPreCheckoutQuery", pre_checkout_query_id: q && q.id, ok: false, error_message: "Narx yangilangan. Ilovada tarif oynasini qayta oching va yana urinib koʻring." };
}
// The same plan again — 30 days from where it ends; another plan — 30 days from now plus what is left, turned by price
function untilNew(was, wasPlan, plan, now) {
  const left = Math.max(0, was - now), days = DAYS * DAY;
  if (!left) return now + days;
  if (wasPlan === plan) return was + days;
  return now + days + Math.round(left * (PRICE[wasPlan] || PRICE.pro) / PRICE[plan]);
}
const dateUz = ms => { const d = new Date(ms + 5 * 36e5); return `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`; };

async function saToken(env, f) {
  const sa = JSON.parse(Buffer.from(env.PAY_SA_B64, "base64").toString("utf8"));
  const crypto = require("crypto"), b64 = x => Buffer.from(x).toString("base64url"), now = Math.floor(Date.now() / 1000);
  const head = b64(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const body = b64(JSON.stringify({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/datastore", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const sig = crypto.createSign("RSA-SHA256").update(`${head}.${body}`).sign(sa.private_key).toString("base64url");
  const r = await f("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${head}.${body}.${sig}` });
  const j = await r.json();
  if (!j.access_token) throw new Error("token");
  return { token: j.access_token, project: sa.project_id || "t-rk-e" };
}
/* The plan on the account: read prem/{uid}, write it with pays/{charge} in one commit. → {until, plan, dup} */
async function grant(o) {
  const f = o.f || fetch, now = o.now || Date.now();
  const { token, project } = o.token ? { token: o.token, project: "t-rk-e" } : await saToken(o.env, f);
  const root = `projects/${project}/databases/(default)/documents`, base = `https://firestore.googleapis.com/v1/${root}`;
  const auth = { Authorization: "Bearer " + token, "Content-Type": "application/json" };
  const cur = await f(`${base}/prem/${encodeURIComponent(o.uid)}`, { headers: auth });
  let was = 0, wasPlan = "pro";
  if (cur.ok) { const d = (await cur.json()).fields || {}; was = d.until && d.until.timestampValue ? Date.parse(d.until.timestampValue) : 0; wasPlan = d.plan && d.plan.stringValue === "max" ? "max" : "pro"; }
  else if (cur.status !== 404) throw new Error("read " + cur.status);
  const until = untilNew(was, wasPlan, o.plan, now), ts = t => ({ timestampValue: new Date(t).toISOString() });
  const writes = [
    { update: { name: `${root}/pays/${o.charge}`, fields: { uid: { stringValue: o.uid }, plan: { stringValue: o.plan }, stars: { integerValue: String(o.stars || 0) }, tg: { stringValue: String(o.from || "") }, at: ts(now) } }, currentDocument: { exists: false } },
    { update: { name: `${root}/prem/${o.uid}`, fields: { until: ts(until), plan: { stringValue: o.plan }, by: { stringValue: "stars" }, at: ts(now) } } }
  ];
  const r = await f(`${base}:commit`, { method: "POST", headers: auth, body: JSON.stringify({ writes }) });
  if (r.ok) return { until, plan: o.plan };
  const t = await r.text().catch(() => "");
  if (r.status === 409 || /ALREADY_EXISTS|FAILED_PRECONDITION/.test(t)) return { until: was, plan: wasPlan, dup: true };
  throw new Error("commit " + r.status + " " + t.slice(0, 200));
}
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const msg = (chat, text, extra) => Object.assign({ method: "sendMessage", chat_id: chat, parse_mode: "HTML", disable_web_page_preview: true, text }, extra || {});
const openApp = { inline_keyboard: [[{ text: "📱 Ilovani ochish", web_app: { url: SITE } }]] };
// After the charge: the plan opens, the learner and the admin hear of it
async function paid(m, env, f, now = Date.now()) {
  const sp = m.successful_payment, p = parsePayload(sp.invoice_payload), admin = +env.TG_ADMIN || 0, chat = m.chat.id;
  const who = [m.from && m.from.first_name, m.from && m.from.username && "@" + m.from.username].filter(Boolean).join(" ");
  const note = t => admin ? [msg(admin, t)] : [];
  const line = `${p ? NAMES[p.plan] : "?"} · ${sp.total_amount} ⭐ · ${esc(who)} · #chat${chat}\nuid: <code>${esc(p ? p.uid : sp.invoice_payload)}</code>\ncharge: <code>${esc(sp.telegram_payment_charge_id)}</code>`;
  if (!p || sp.currency !== "XTR") return [msg(chat, "Toʻlov qabul qilindi. Admin tekshirib, tarifni ochadi — shu chatga xabar keladi."), ...note("⚠️ Notanish Stars toʻlovi\n" + line)];
  if (env.PAY_SA_B64) {
    try {
      const g = await grant({ env, uid: p.uid, plan: p.plan, charge: sp.telegram_payment_charge_id, stars: sp.total_amount, from: m.from && m.from.id, f, now });
      return [msg(chat, `🎉 <b>Toʻlov qabul qilindi!</b>\n${NAMES[g.plan]} tarifi faol — <b>${dateUz(g.until)}</b> gacha.\nIlovaga qayting: tarif oʻzi ochiladi.`, { reply_markup: openApp }),
        ...note(`⭐ ${g.dup ? "Takroriy xabar (tarif avval ochilgan)" : "Stars toʻlovi — tarif ochildi"}\n${line}\n${dateUz(g.until)} gacha`)];
    } catch (e) { console.error("stars grant", e.message); }
  }
  return [msg(chat, "🎉 <b>Toʻlov qabul qilindi!</b> Tarif bir necha daqiqada ochiladi — shu chatga xabar keladi. Savol boʻlsa: /paysupport"),
    ...note(`⭐ Stars toʻlovi — <b>QOʻLDA OCHING</b>: #admin → ${p ? NAMES[p.plan] : ""} +30\n${line}`)];
}
/* The webhook's Stars part: null when the update is not about a payment; otherwise the calls to make, the first one is
   the webhook's answer */
async function update(u, env = process.env, f = fetch, now = Date.now()) {
  if (u && u.pre_checkout_query) return [checkout(u.pre_checkout_query)];
  const m = u && u.message;
  if (m && m.successful_payment) return paid(m, env, f, now);
  const admin = +env.TG_ADMIN || 0, t = m && typeof m.text === "string" ? m.text.trim() : "";
  const rf = admin && m.chat && m.chat.id === admin && /^\/refund\s+(\d+)\s+(\S+)/.exec(t);
  if (rf) return [msg(admin, `↩️ Qaytarish soʻrovi yuborildi: foydalanuvchi ${rf[1]}, charge <code>${esc(rf[2])}</code>.\nTarif oʻz holicha qoladi — kerak boʻlsa #admin da oʻzgartiring.`),
    { method: "refundStarPayment", user_id: +rf[1], telegram_payment_charge_id: rf[2] }];
  return null;
}
module.exports = { STARS, PRICE, invoiceBody, parsePayload, checkout, untilNew, grant, paid, update };
