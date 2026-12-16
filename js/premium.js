/* Türkçe Yoʻl — Premium (2026-12-08): the Deneme sınavı is paid, the course stays free. One of the app's scripts (js/,
   loaded in order by index.html).

   Two plans for 30 days (PLANS, 2026-12-09): Pro 39 000 soʻm — Mocks 1–10 and the examiner for one Mock a day; Max 89 000 soʻm
   — all 20 Mocks, the examiner without a limit and every extra (certificate, explanations, «Xatolar ustida ishlash»).
   Without a plan there is no AI examiner (premAi below). Until payments are automatic (Payme/Click, Play Billing), the learner pays by card
   through the Telegram bot: the pay button writes premreq/{uid} = {c: payment code, p: plan, n: name, e: e-mail} and opens
   t.me/TurkceYolBot?start=prem_<code>_<plan>; the bot gives the card and the steps, forwards the receipt to the admin with
   the code, and passes the admin's /ok or /no reply back; the admin grants on #admin («Tarif soʻrovlari») → prem/{uid} =
   {until, plan, by, at}. Only an admin can write prem/ (firestore.rules). The app reads prem/{uid} after sign-in
   (premLoad), again when the learner comes back with a request waiting, and keeps a copy for offline use.
   Free: once, ticket 1's listening section — it runs as the start of the full test, and when it ends the offer opens
   instead of the reading section (S.mkTry — set when it begins; MK.trial, MK.wall in js/exam.js). Admins have every
   ticket. Without a Firebase config (local tests) everything is open, as before.
   The Android app shows no outside payment (Google Play's payments policy: digital goods sold in an app go through Play
   Billing — that is the next step); a plan bought on the site opens there too. */
const PREM_DAYS = 30, PREM_BOT = "https://t.me/TurkceYolBot", PREM_FREE = "b1", MK_TOTAL = 20;
/* Two plans (2026-12-09): Pro — Mocks 1–10, the score, and the AI examiner for one Mock in 24 hours; Max — all 20 Mocks, the
   examiner without a limit and every extra. `n` — the highest Mock number the plan opens (ids are b1, b2…); `minus` — what the
   plan leaves out (shown crossed out, so the difference is plain). */
const PLANS = {
  pro: { name: "Pro", price: "39 000 soʻm", sum: 39000, stars: 250, n: 10, tag: "Boshlash uchun", plus: [
    "1–10-Mocklar: toʻliq sinov haqiqiy vaqt va tartib bilan",
    "0–75 ball va taxminiy CEFR darajasi",
    "AI imtihonchi — 24 soatda faqat 1 ta Mock uchun"], minus: [
    "11–20-Mocklar",
    "Har savolga izoh va «Xatolar ustida ishlash»",
    "Sinov sertifikati (PDF)"] },
  max: { name: "Max", price: "89 000 soʻm", sum: 89000, stars: 550, n: 20, tag: "Tavsiya etiladi", plus: [
    "1–20-Mocklar — hammasi ochiq",
    "AI imtihonchi cheklovsiz — har bir Mock, har kuni",
    "Qoʻlda yozganingizni rasmga olib tekshirtirish",
    "Har savolga izoh va «Xatolar ustida ishlash»",
    "QR kodli sinov sertifikati (PDF)",
    "Toʻlov va savollar boʻyicha Telegramda birinchi navbatda yordam"] }
};
/* What the AI examiner gives, next to the site's own check — told wherever the learner chooses or is stopped */
const AI_GIVES = [
  ["Har mezon boʻyicha CEFR darajasi", "topshiriq, grammatika, lugʻat, bogʻlanish, imlo (gapirishda — talaffuz va ravonlik)"],
  ["Har bir xato: notoʻgʻri → toʻgʻri", "va nima uchun xato ekani oʻzbekcha"],
  ["Tuzatilgan matn", "faqat xatolari tuzatilgan oʻz matningiz — farqi belgilangan"],
  ["C1 darajadagi javob", "aynan sizning fikrlaringiz asosida yozilgan namuna"],
  ["Mavzudan chetlashish va aralash til", "yodlangan qolip, oʻzbekcha yoki ruscha soʻzlar topiladi"]];
function aiGivesHTML(cls) {
  return `<div class="ai-gives${cls ? " " + cls : ""}"><b class="ai-gives-h">${ICON.spark}AI imtihonchi nima beradi?</b>
    <ul>${AI_GIVES.map(([a, b]) => `<li>${ICON.check}<span><b>${a}</b><small>${b}</small></span></li>`).join("")}</ul>
    <p class="ai-gives-vs"><b>Oddiy tekshiruv</b> esa faqat soʻz soni, kalit soʻzlar va bogʻlovchilarni sanaydi: ball taxminiy, xatolaringiz koʻrsatilmaydi.</p></div>`;
}
/* The examiner by plan: Max — always; Pro — one Mock in 24 hours (S.aiDay = {t: when it was first used, r: that run};
   the same run may use it in both writing and speaking); no plan — never. Kept on the device and synced (sync.js
   LATEST) — bot/api/ai.js does not check plans yet. */
const AI_GAP = 864e5;
const premMax = () => !mkPremOn() || premAdm() || premPlan() === "max";
const aiNext = () => { const d = S.aiDay; return d && d.t ? d.t + AI_GAP : 0; };
function premAi(run) {
  if (premMax()) return true;
  if (premPlan() !== "pro") return false;
  const d = S.aiDay;
  return !d || !d.t || Date.now() >= d.t + AI_GAP || (!!run && d.r === run);
}
function premAiTake(run) {
  if (premMax() || premPlan() !== "pro") return;
  const d = S.aiDay;
  if (d && d.r === run && Date.now() < d.t + AI_GAP) return;
  S.aiDay = { t: Date.now(), r: run }; save();
}
// «10.12 soat 14:30 (5 soat 12 daqiqadan keyin)»
function aiNextTxt() {
  const t = aiNext(), d = new Date(t), left = Math.max(0, t - Date.now()), h = Math.floor(left / 36e5), m = Math.ceil(left % 36e5 / 6e4);
  return `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, "0")} soat ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} (${h ? h + " soat " : ""}${m} daqiqadan keyin)`;
}
// Where the examiner is closed: why, when it opens again, and Max
function aiLockHTML() {
  const pro = premPlan() === "pro";
  return `<div class="mk-ai-card ai-lock"><span class="mk-ai-ico">${ICON.lock}</span><div>
    <b>${pro ? "AI imtihonchi bugun ishlatildi" : "AI imtihonchi — Max tarifida"}</b>
    <p class="muted">${pro ? `Pro tarifida AI 24 soatda faqat bitta Mockni tekshiradi. Keyingi AI tekshiruv: <b>${aiNextTxt()}</b>. Hozir javoblaringiz oddiy tekshiruv bilan baholanadi.` : "Bu tarifda javoblaringiz oddiy tekshiruv bilan baholanadi."}</p></div></div>
    ${aiGivesHTML("ai-gives-lock")}
    ${premAdm() ? "" : `<button class="btn btn-grad btn-block ai-max-go" data-act="prem-open" data-p="max">${ICON.crown}Max — AI imtihonchi cheklovsiz · ${PLANS.max.price}</button>`}`;
}
const PREM_PRICE = PLANS.pro.price;
/* Referrals: refstat/{uid} = { r — friends who came by my link, n — of them started learning, paid } (tools/referral.js
   writes it every 6 hours and gives the Pro month itself). The card asks at the end of a task (refCard) */
const REF_N = 5;
let REFS = null;
const refLeft = () => { const n = (REFS && REFS.n) || 0; return [n % REF_N, n]; };
function refProgress() {
  const [k, n] = refLeft(), r = (REFS && REFS.r) || 0;
  return `<div class="ref-prog"><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${REF_N}" aria-valuenow="${k}" aria-label="Taklif qilingan doʻstlar"><i style="width:${k / REF_N * 100}%"></i></div><small>${k}/${REF_N} doʻst${r > n ? ` · yana ${r - n} tasi mashq boshlashi kutilmoqda` : ""}${REFS && REFS.paid ? ` · ${REFS.paid} oy Pro olingan` : ""}</small></div>`;
}
function refCard() {
  if (typeof USER === "undefined" || !USER || !db) return "";
  return `<div class="glass pad ref-card"><span class="ref-ico">${ICON.users}</span><div class="ref-txt"><b>${REF_N} doʻst = 1 oy Pro</b><small>Havolangiz orqali kelgan doʻstlar mashq boshlasa, Pro tarifi sizga bepul.</small>${refProgress()}</div><button class="btn btn-grad ref-go" data-act="fr-share">${ICON.heart}Taklif qilish</button></div>`;
}
let PREM = null, PREM_REQ = null, ADMIN_PREM = null, PREM_O = {}, PREM_SEL = "max";
const mkPremOn = () => !!(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey) && window.PREMIUM !== false;
const premKey = () => "ty-prem:" + (typeof USER !== "undefined" && USER ? USER.uid : "");
const premAdm = () => !!(typeof ADMIN !== "undefined" && ADMIN);
// The offline copy: "<until ms>|<plan>" (an older copy holds the time only — that was Pro)
function premCache() {
  try { const [u, p] = String(localStorage.getItem(premKey()) || "").split("|"); return { until: +u || 0, plan: p || "pro" }; } catch (e) { return { until: 0, plan: "pro" }; }
}
const premUntil = () => PREM ? PREM.until : premCache().until;
// The active plan or null; "m1" (the first premium, before the plans) is Pro
function premPlan() {
  if (!(premUntil() > Date.now())) return null;
  return (PREM ? PREM.plan : premCache().plan) === "max" ? "max" : "pro";
}
const isPrem = () => !mkPremOn() || premAdm() || !!premPlan();
const mkNum = id => { const m = /^b(\d+)$/.exec(String(id || "")); return m ? +m[1] : 0; };
// May this learner take this Mock? Pro — up to Mock 10, Max — all
function mkCan(id) {
  if (id === "mini" || !mkPremOn() || premAdm()) return true;
  const p = premPlan();
  return !!p && mkNum(id) <= PLANS[p].n;
}
const premTrial = () => !S.mkTry;
// The payment code: six letters from the account id, the same every time (the admin matches it with the receipt)
function premCode(uid) {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let h = 2166136261;
  for (const ch of String(uid || "")) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  let out = "";
  for (let i = 0; i < 6; i++) { out += A[h % 32]; h = ((h >>> 5) ^ Math.imul(h, 2654435761)) >>> 0; }
  return out;
}
const premDate = ms => { const d = new Date(ms); return `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`; };
async function premLoad() {
  if (typeof USER === "undefined" || !USER || !db) return;
  try {
    const [p, r] = await Promise.all([db.collection("prem").doc(USER.uid).get(), db.collection("premreq").doc(USER.uid).get()]);
    const d = p.exists ? p.data() : {}, u = d.until;
    PREM = { until: u ? (u.toMillis ? u.toMillis() : +u) : 0, plan: d.plan === "max" ? "max" : "pro" };
    PREM_REQ = r.exists ? r.data() : null;
    try { localStorage.setItem(premKey(), PREM.until + "|" + PREM.plan); } catch (e) {}
  } catch (e) {}
  try { const s = await db.collection("refstat").doc(USER.uid).get(); REFS = s.exists ? s.data() : null; } catch (e) {}
}
/* Every way into the exam goes through here. Without a plan the one free try is ticket 1's listening section — it runs as
   the start of the full test, and the offer opens when the reading section would begin (mkEnd) */
function mkGate(id, which) {
  const one = id && id !== "auto";
  if (one ? mkCan(id) : isPrem()) return true;
  if (premTrial() && (!one || id === PREM_FREE) && (which === "l" || which === "all")) return true;
  premSheet(one ? id : null, { plan: "max" });
  return false;
}
function premPlanCard(k, cur) {
  const p = PLANS[k], on = PREM_SEL === k, sum = p.price.replace(/ soʻm$/, ""), cur2 = "soʻm";
  return `<button class="prem-plan prem-${k}${on ? " on" : ""}" role="radio" aria-checked="${on}" data-act="prem-plan" data-p="${k}">
    <span class="prem-plan-top"><b>${p.name}</b><em>${cur === k ? "Joriy tarif" : p.tag}</em></span>
    <span class="prem-plan-price">${premStarsOk() ? `<b>${p.stars}</b> ⭐ Stars / ${PREM_DAYS} kun` : `<b>${sum}</b> ${cur2} / ${PREM_DAYS} kun`}</span>
    ${p.plus.map(x => `<span class="prem-li">${ICON.check}<span>${x}</span></span>`).join("")}
    ${(p.minus || []).map(x => `<span class="prem-li prem-no">${ICON.x}<span><s>${x}</s></span></span>`).join("")}
  </button>`;
}
/* The offer: both plans side by side, the chosen one's payment button. o.after = {v} — opened when the free listening
   section ended: its score first; o.plan — the plan to pick at first; o.soon — a ticket number not added yet */
function premBody(id, o) {
  o = o || {};
  const code = premCode(USER && USER.uid), until = premUntil(), cur = premPlan(), sel = PLANS[PREM_SEL], a = o.after;
  const m = o.mini;
  const head = m ? `<span class="prem-ico prem-ok">${ICON.check}</span>
      <h2>Mini Mock yakunlandi!</h2>
      <p class="prem-score">Taxminiy natija: <b>${mkN(m.v)}</b> / 75 · ${mkLevel(m.v)}</p>
      <p class="prem-lead">Toʻliq imtihonni topshirib, aniq ball, AI imtihonchi bahosi va sinov sertifikatini olish uchun tarif tanlang.</p>`
    : a ? `<span class="prem-ico prem-ok">${ICON.check}</span>
      <h2>Tinglash boʻlimi yakunlandi!</h2>
      <p class="prem-score">Natijangiz: <b>${mkN(a.v)}</b> / 75 · ${mkLevel(a.v)}</p>
      <p class="prem-lead">Oʻqish, yozish va gapirish boʻlimlarini topshirib, umumiy ball va sinov sertifikatini olish uchun tarif tanlang.</p>`
    : `<span class="prem-ico">${ICON.crown}</span>
      <h2>${o.soon ? `${o.soon}-Mock tez orada` : `Deneme sınavı · Premium`}</h2>
      <p class="prem-lead">${o.soon ? "Yangi Mocklar navbat bilan qoʻshiladi va Max tarifida har biri chiqishi bilan ochiladi." : "Kurs, lugʻat va mashqlar doim bepul. Toʻliq imtihon — tarif bilan; AI imtihonchi cheklovsiz — faqat Max tarifida."}</p>`;
  const req = PREM_REQ && PREM_REQ.c ? `<p class="prem-wait">${ICON.clock}Soʻrovingiz yuborilgan${PREM_REQ.p ? ` (${(PLANS[PREM_REQ.p] || PLANS.pro).name})` : ""} — chekni botga yuboring va tasdiqlanishini kuting.</p>` : "";
  return `${head}
    <div class="prem-plans" role="radiogroup" aria-label="Tarif">${premPlanCard("max", cur)}${premPlanCard("pro", cur)}</div>
    ${aiGivesHTML()}
    ${refCard()}
    ${until && until < Date.now() ? `<p class="notice">Tarifingiz ${premDate(until)} da tugagan. Davom etish uchun yana toʻlang.</p>` : ""}
    ${!cur && !a && !m && !id ? `<button class="btn btn-soft btn-block" data-act="mk-start" data-id="mini" data-s="all">${ICON.clock}Mini Mockni bepul topshirish · ~25 daqiqa</button>` : ""}
    ${premTrial() && !a ? `<button class="btn btn-soft btn-block" data-act="mk-start" data-id="${PREM_FREE}" data-s="all">${ICON.ear}1-Mockning tinglash boʻlimini bepul sinab koʻrish</button>` : ""}
    ${premStarsOk() ? `<button class="btn btn-grad btn-block prem-stars" data-act="prem-stars">⭐ ${sel.stars} Stars — ${sel.name} · ${PREM_DAYS} kun</button>
    <small class="prem-via">Telegram Stars bilan toʻlanadi — tarif toʻlovdan keyin shu hisobda darhol ochiladi</small>` : IS_NATIVE ? `<p class="notice">Ilova ichida tariflar Google Play orqali tez orada sotiladi. Tarif hisobingizda faol boʻlsa, u shu yerda ham ochiladi.</p>` : `<a class="btn btn-grad btn-block" data-act="prem-pay" href="${PREM_BOT}?start=prem_${code}_${PREM_SEL}" target="_blank" rel="noopener">${ICON.chat}${sel.name} · ${sel.price} — toʻlash</a>
    <small class="prem-via">Telegram bot orqali, karta bilan (Click, Payme, bank ilovasi)</small>
    <ol class="prem-how"><li>Tugmani bosing — bot karta raqamini va toʻlov kodini beradi</li><li>Ilovangizdan aynan <b>${sel.price}</b> oʻtkazing</li><li>Chek rasmini botga yuboring, izohiga kodni yozing</li><li>Admin tasdiqlagach, «Tekshirish»ni bosing — tarif shu hisobda ochiladi</li></ol>
    <p class="prem-code">Toʻlov kodingiz: <b>${code}</b></p>
    ${req}`}
    <button class="btn btn-ghost btn-block" data-act="prem-check">${IS_NATIVE || premStarsOk() ? "Tarifni tekshirish" : "Toʻladim — tekshirish"}</button>`;
}
/* Telegram Stars (2026-12-16): inside the Mini App a plan is paid in Stars — Telegram's rule for digital goods there.
   The server (bot/api/ai.js op "invoice", tools/stars.js) makes the invoice for this account; Telegram's own window
   takes the payment; the bot's webhook opens the plan, and the app waits for it (premAfterPay). The card flow stays
   on the site. */
const premStarsOk = () => typeof IN_TG !== "undefined" && IN_TG && !!(window.Telegram && Telegram.WebApp && Telegram.WebApp.openInvoice) && !!window.AI_URL;
let PREM_STARS_BUSY = false;
async function premStars(btn) {
  if (PREM_STARS_BUSY) return;
  const plan = PREM_SEL, was = premSig(), done = () => { PREM_STARS_BUSY = false; if (btn) btn.disabled = false; };
  PREM_STARS_BUSY = true; if (btn) btn.disabled = true;
  let r;
  try { r = await mkAi("invoice", { plan }, 2); }
  catch (e) {
    done();
    const c = e && e.code || 0;
    try { if (typeof errNote === "function") errNote("stars invoice: " + c + " " + (e && e.kind || "")); } catch (x) {}
    toast(premStarsWhy(c));
    return;
  }
  try {
    Telegram.WebApp.openInvoice(r.link, st => {
      done();
      if (st === "paid") { toast("Toʻlov qabul qilindi — tarif ochilmoqda…"); haptic(true); premAfterPay(was); }
      else if (st === "failed") toast("Toʻlov amalga oshmadi. Birozdan keyin yana urinib koʻring");
    });
  } catch (e) {
    done();
    // An old Telegram without invoices in Mini Apps: the same invoice link opens in the chat
    try { Telegram.WebApp.openTelegramLink(r.link); } catch (x) { toast("Telegram ilovasini yangilang va qayta urinib koʻring"); }
  }
}
// What went wrong, in words the learner can act on (2026-12-17: one «check the internet» message hid a server fault)
function premStarsWhy(c) {
  if (c === 401) return "Avval hisobga kiring";
  if (c === 429) return "Bugun juda koʻp urinildi. Ertaga qayta urinib koʻring yoki botga /paysupport yozing";
  if (c >= 500 || c === 400) return "Toʻlov xizmati vaqtincha ishlamayapti. Birozdan keyin urinib koʻring yoki botga /paysupport yozing";
  return navigator.onLine === false ? "Internet aloqasi yoʻq. Ulanib, qayta urinib koʻring" : "Toʻlov oynasini ochib boʻlmadi. Birozdan keyin qayta urinib koʻring";
}
// The webhook opens the plan a moment after the charge: look again every 2.5 s for half a minute
async function premAfterPay(was, n = 0) {
  await premLoad();
  if (premPlan() && premSig() !== was) { closeSheet(true); toast(`${PLANS[premPlan()].name} faol · ${premDate(premUntil())} gacha`); route(); return; }
  if (n < 12) setTimeout(() => premAfterPay(was, n + 1), 2500);
  else toast("Toʻlov qabul qilindi. Tarif bir necha daqiqada ochiladi — botdagi xabarni kuting");
}
function premSheet(id, o) {
  PREM_O = Object.assign({ id }, o || {});
  PREM_SEL = PREM_O.plan === "pro" ? "pro" : "max";
  openSheet(`<div class="prem-sheet">${premBody(id, PREM_O)}</div>`);
}
// The same offer on a page (#mock-fix, the result after the free section)
function premCard(o) {
  PREM_O = Object.assign({}, o || {});
  PREM_SEL = PREM_O.plan === "pro" ? "pro" : "max";
  return `<div class="glass pad prem-sheet prem-card">${premBody(o && o.id, o)}</div>`;
}
// The plan line on the exam list: the offer, or the active plan (with a reminder in its last 3 days, an upgrade from Pro)
function premLine() {
  if (!mkPremOn()) return "";
  const p = premPlan();
  if (p) {
    const left = Math.ceil((premUntil() - Date.now()) / 864e5);
    return `<div class="prem-on">${ICON.crown}<span>${PLANS[p].name} faol · ${premDate(premUntil())} gacha${left <= 3 ? ` · ${left} kun qoldi` : ""}</span>${left <= 3 ? `<button class="btn btn-soft" data-act="prem-open" data-p="${p}">Uzaytirish</button>` : p === "pro" ? `<button class="btn btn-soft" data-act="prem-open" data-p="max">Max — cheklovsiz AI</button>` : ""}</div>`;
  }
  if (premAdm()) return "";
  return `<button class="prem-get glass" data-act="prem-open">${ICON.crown}<span><b>Pro va Max tariflari</b><small>${PLANS.pro.price} va ${PLANS.max.price} / 30 kun${premTrial() ? " · 1-Mockning tinglash boʻlimi bepul" : " · 10 yoki 20 ta Mock, AI imtihonchi"}</small></span>${ICON.chev}</button>`;
}
async function premPay() {
  if (!USER || !db) return;
  const code = premCode(USER.uid), p = PREM_SEL;
  try {
    await db.collection("premreq").doc(USER.uid).set({ c: code, p, n: String(USERNAME || "").slice(0, 60), e: String(USER.email || "").slice(0, 120), at: firebase.firestore.FieldValue.serverTimestamp() });
    PREM_REQ = { c: code, p };
  } catch (e) {}
  // Inside Telegram the link opens the bot in Telegram itself
  if (IN_TG && window.Telegram && Telegram.WebApp && Telegram.WebApp.openTelegramLink) { try { Telegram.WebApp.openTelegramLink(`${PREM_BOT}?start=prem_${code}_${p}`); } catch (e) {} }
}
const premSig = () => premPlan() + "|" + premUntil();
async function premCheck(quietly) {
  const was = premSig();
  await premLoad();
  if (premPlan() && premSig() !== was || premPlan() && !quietly) { closeSheet(); toast(`${PLANS[premPlan()].name} faol · ${premDate(premUntil())} gacha`); route(); }
  else if (!quietly) toast(PREM_REQ ? "Toʻlov hali tasdiqlanmadi. Admin chekni koʻrgach ochiladi" : "Tarif hali faol emas");
}
// Back in the app with a request waiting (the learner went to pay in Telegram) — check quietly
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && PREM_REQ && typeof USER !== "undefined" && USER) premCheck(true);
});
function premAct(act, b, e) {
  if (act === "prem-open") { premSheet(null, { plan: b.dataset.p }); return true; }
  if (act === "prem-plan") {
    PREM_SEL = b.dataset.p === "max" ? "max" : "pro";
    const box = b.closest(".prem-sheet");
    if (box) box.innerHTML = premBody(PREM_O.id, PREM_O);
    return true;
  }
  if (act === "prem-stars") { premStars(b); return true; }
  if (act === "prem-pay") { if (IN_TG && e) e.preventDefault(); premPay(); return true; }
  if (act === "prem-check") { premCheck(); return true; }
  if (act === "prem-grant") { premGrant(b.dataset.u, b.dataset.p, b); return true; }
  return false;
}

/* ---------- The admin's side: requests and granting ---------- */
function premAdminLoad() {
  if (!db) return;
  ADMIN_PREM = { busy: 1 };
  db.collection("premreq").get().then(s => { ADMIN_PREM = { list: s.docs.map(d => Object.assign({ id: d.id }, d.data())).sort((a, b) => ((b.at && b.at.toMillis && b.at.toMillis()) || 0) - ((a.at && a.at.toMillis && a.at.toMillis()) || 0)) }; })
    .catch(e => { ADMIN_PREM = { err: e && e.code === "permission-denied" ? "Ruxsat yoʻq: Firestore qoidalarida prem va premreq boʻlimlari hali joylanmagan (Publish)." : "Soʻrovlarni yuklab boʻlmadi." }; })
    .finally(() => { if (location.hash === "#admin") route(); });
}
function premAdminHtml() {
  if (!ADMIN_PREM) { premAdminLoad(); return ""; }
  if (ADMIN_PREM.busy) return "";
  const head = n => `<div class="section-head"><h2>Tarif soʻrovlari</h2><span class="tag ${n ? "orange-t" : "green-t"}">${n || "yoʻq"}</span></div>`;
  if (ADMIN_PREM.err) return `<section class="section">${head(0)}<div class="notice"><div>${esc(ADMIN_PREM.err)}</div></div></section>`;
  const l = ADMIN_PREM.list, btn = (r, k) => `<button class="btn ${(r.p || "pro") === k ? "btn-grad" : "btn-soft"}" data-act="prem-grant" data-u="${esc(r.id)}" data-p="${k}">${PLANS[k].name} +${PREM_DAYS}</button>`;
  return `<section class="section">${head(l.length)}
    ${l.length ? `<div class="list">${l.map(r => { const p = PLANS[r.p] || PLANS.pro; return `<div class="glass pad prem-req"><div><b>${esc(r.c || "")}</b><span class="tag ${r.p === "max" ? "violet-t" : "sky-t"}">${p.name} · ${p.price}</span><span>${esc(r.n || "—")}</span><small class="muted">${esc(r.e || r.id)}</small></div>
      <span class="prem-req-go">${btn(r, "pro")}${btn(r, "max")}</span></div>`; }).join("")}</div>` : `<p class="muted">Botga chek kelganda, shu yerda kod boʻyicha tasdiqlaysiz.</p>`}
    <p class="muted prem-note">Tartib: botdagi chek va kodni koʻring → bank ilovasida pul kelganini tekshiring → shu yerda kod boʻyicha tarifni bering → botda chek xabariga <b>/ok</b> deb javob yozing (oʻquvchiga xabar boradi).</p>
  </section>`;
}
/* Granting: the same plan again — 30 days from where it ends; another plan — 30 days from now plus what is left of the old
   one, turned by price (20 days of Pro left → 20 × 39/89 ≈ 9 days of Max) */
function premUntilNew(was, wasPlan, plan, now) {
  const left = Math.max(0, was - now), days = PREM_DAYS * 864e5;
  if (!left) return now + days;
  if (wasPlan === plan) return was + days;
  return now + days + Math.round(left * PLANS[wasPlan].sum / PLANS[plan].sum);
}
async function premGrant(uid, plan, btn) {
  if (!db || !uid) return;
  plan = plan === "max" ? "max" : "pro";
  if (btn) btn.disabled = true;
  try {
    const ref = db.collection("prem").doc(uid), cur = await ref.get(), d = cur.exists ? cur.data() : {};
    const was = d.until ? d.until.toMillis() : 0, until = premUntilNew(was, d.plan === "max" ? "max" : "pro", plan, Date.now());
    await ref.set({ until: firebase.firestore.Timestamp.fromMillis(until), plan, by: USER.uid, at: firebase.firestore.FieldValue.serverTimestamp() });
    await db.collection("premreq").doc(uid).delete().catch(() => {});
    toast(`${PLANS[plan].name} berildi · ${premDate(until)} gacha`);
    premAdminLoad();
  } catch (e) { toast("Saqlab boʻlmadi: " + (e && e.code || "xato")); if (btn) btn.disabled = false; }
}
