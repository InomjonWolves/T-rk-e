/* Türkçe Yoʻl — Premium (2026-12-08): the Deneme sınavı is paid, the course stays free. One of the app's scripts (js/,
   loaded in order by index.html).

   Two plans for 30 days (PLANS): Pro 49 000 soʻm — tickets 1–5; Max 99 000 soʻm — all 20 (the ones not out yet are listed locked, «tez
   orada», and added one by one). Until payments are automatic (Payme/Click, Play Billing), the learner pays by card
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
/* Two plans (2026-12-08): Pro — tickets 1–5 and everything around them; Max — all 20 tickets and every feature (11–20 come one by one, each
   opens for Max the day it is added). `n` — the highest ticket number the plan opens (ticket ids are b1, b2…). */
const PLANS = {
  pro: { name: "Pro", price: "49 000 soʻm", sum: 49000, n: 5, tag: "Boshlash uchun", plus: [
    "1–5-biletlar: toʻliq sinov haqiqiy vaqt va tartib bilan",
    "AI imtihonchi: yozish va gapirishga CEFR boʻyicha baho, xatolar roʻyxati va tuzatilgan matn",
    "Qoʻlda yozganingizni rasmga olib tekshirtirish",
    "0–75 ball, daraja va QR kodli sinov sertifikati (PDF)",
    "Har bir savolga izoh va «Xatolar ustida ishlash»",
    "Natijalar tarixi va oʻsish grafigi, boʻlimlarni alohida mashq qilish"] },
  max: { name: "Max", price: "99 000 soʻm", sum: 99000, n: 20, tag: "20 ta bilet", plus: [
    "Barcha imkoniyatlar: Pro dagi hammasi va keyin qoʻshiladiganlari",
    "20 ta bilet: 1–10 hozir, 11–20 navbat bilan qoʻshiladi",
    "Har yangi bilet chiqishi bilan darhol ochiladi",
    "Har biletni qayta-qayta topshirib, oʻsishingizni kuzatish",
    "Toʻlov va savollar boʻyicha Telegramda birinchi navbatda yordam"] }
};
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
let PREM = null, PREM_REQ = null, ADMIN_PREM = null, PREM_O = {}, PREM_SEL = "pro";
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
// May this learner take this ticket? Pro — up to ticket 4, Max — all
function mkCan(id) {
  if (!mkPremOn() || premAdm()) return true;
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
  premSheet(one ? id : null, { plan: mkNum(id) > PLANS.pro.n ? "max" : undefined });
  return false;
}
function premPlanCard(k, cur) {
  const p = PLANS[k], on = PREM_SEL === k, sum = p.price.replace(/ soʻm$/, ""), cur2 = "soʻm";
  return `<button class="prem-plan prem-${k}${on ? " on" : ""}" role="radio" aria-checked="${on}" data-act="prem-plan" data-p="${k}">
    <span class="prem-plan-top"><b>${p.name}</b><em>${cur === k ? "Joriy tarif" : p.tag}</em></span>
    <span class="prem-plan-price"><b>${sum}</b> ${cur2} / ${PREM_DAYS} kun</span>
    ${p.plus.map(x => `<span class="prem-li">${ICON.check}<span>${x}</span></span>`).join("")}
  </button>`;
}
/* The offer: both plans side by side, the chosen one's payment button. o.after = {v} — opened when the free listening
   section ended: its score first; o.plan — the plan to pick at first; o.soon — a ticket number not added yet */
function premBody(id, o) {
  o = o || {};
  const code = premCode(USER && USER.uid), until = premUntil(), cur = premPlan(), sel = PLANS[PREM_SEL], a = o.after;
  const head = a ? `<span class="prem-ico prem-ok">${ICON.check}</span>
      <h2>Tinglash boʻlimi yakunlandi!</h2>
      <p class="prem-score">Natijangiz: <b>${mkN(a.v)}</b> / 75 · ${mkLevel(a.v)}</p>
      <p class="prem-lead">Oʻqish, yozish va gapirish boʻlimlarini topshirib, umumiy ball va sinov sertifikatini olish uchun tarif tanlang.</p>`
    : `<span class="prem-ico">${ICON.crown}</span>
      <h2>${o.soon ? `${o.soon}-bilet tez orada` : `Deneme sınavı · Premium`}</h2>
      <p class="prem-lead">${o.soon ? "Yangi biletlar navbat bilan qoʻshiladi va Max tarifida har biri chiqishi bilan ochiladi." : "Kurs, lugʻat va mashqlar doim bepul. Toʻliq imtihon, AI imtihonchi va sertifikat — tarif bilan."}</p>`;
  const req = PREM_REQ && PREM_REQ.c ? `<p class="prem-wait">${ICON.clock}Soʻrovingiz yuborilgan${PREM_REQ.p ? ` (${(PLANS[PREM_REQ.p] || PLANS.pro).name})` : ""} — chekni botga yuboring va tasdiqlanishini kuting.</p>` : "";
  return `${head}
    <div class="prem-plans" role="radiogroup" aria-label="Tarif">${premPlanCard("pro", cur)}${premPlanCard("max", cur)}</div>
    ${refCard()}
    ${until && until < Date.now() ? `<p class="notice">Tarifingiz ${premDate(until)} da tugagan. Davom etish uchun yana toʻlang.</p>` : ""}
    ${premTrial() && !a ? `<button class="btn btn-soft btn-block" data-act="mk-start" data-id="${PREM_FREE}" data-s="all">${ICON.ear}1-biletning tinglash boʻlimini bepul sinab koʻrish</button>` : ""}
    ${IS_NATIVE ? `<p class="notice">Ilova ichida tariflar Google Play orqali tez orada sotiladi. Tarif hisobingizda faol boʻlsa, u shu yerda ham ochiladi.</p>` : `<a class="btn btn-grad btn-block" data-act="prem-pay" href="${PREM_BOT}?start=prem_${code}_${PREM_SEL}" target="_blank" rel="noopener">${ICON.chat}${sel.name} · ${sel.price} — toʻlash</a>
    <small class="prem-via">Telegram bot orqali, karta bilan (Click, Payme, bank ilovasi)</small>
    <ol class="prem-how"><li>Tugmani bosing — bot karta raqamini va toʻlov kodini beradi</li><li>Ilovangizdan aynan <b>${sel.price}</b> oʻtkazing</li><li>Chek rasmini botga yuboring, izohiga kodni yozing</li><li>Admin tasdiqlagach, «Tekshirish»ni bosing — tarif shu hisobda ochiladi</li></ol>
    <p class="prem-code">Toʻlov kodingiz: <b>${code}</b></p>
    ${req}`}
    <button class="btn btn-ghost btn-block" data-act="prem-check">${IS_NATIVE ? "Tarifni tekshirish" : "Toʻladim — tekshirish"}</button>`;
}
function premSheet(id, o) {
  PREM_O = Object.assign({ id }, o || {});
  PREM_SEL = PREM_O.plan || (premPlan() === "pro" && !PREM_O.after ? "max" : "pro");
  openSheet(`<div class="prem-sheet">${premBody(id, PREM_O)}</div>`);
}
// The same offer on a page (#mock-fix, the result after the free section)
function premCard(o) {
  PREM_O = Object.assign({}, o || {});
  if (PREM_O.plan) PREM_SEL = PREM_O.plan;
  return `<div class="glass pad prem-sheet prem-card">${premBody(o && o.id, o)}</div>`;
}
// The plan line on the exam list: the offer, or the active plan (with a reminder in its last 3 days, an upgrade from Pro)
function premLine() {
  if (!mkPremOn()) return "";
  const p = premPlan();
  if (p) {
    const left = Math.ceil((premUntil() - Date.now()) / 864e5);
    return `<div class="prem-on">${ICON.crown}<span>${PLANS[p].name} faol · ${premDate(premUntil())} gacha${left <= 3 ? ` · ${left} kun qoldi` : ""}</span>${left <= 3 ? `<button class="btn btn-soft" data-act="prem-open" data-p="${p}">Uzaytirish</button>` : p === "pro" ? `<button class="btn btn-soft" data-act="prem-open" data-p="max">Max — 20 bilet</button>` : ""}</div>`;
  }
  if (premAdm()) return "";
  return `<button class="prem-get glass" data-act="prem-open">${ICON.crown}<span><b>Pro va Max tariflari</b><small>${PLANS.pro.price} va ${PLANS.max.price} / 30 kun${premTrial() ? " · 1-biletning tinglash boʻlimi bepul" : " · 4 yoki 20 ta bilet, AI imtihonchi"}</small></span>${ICON.chev}</button>`;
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
   one, turned by price (20 days of Pro left → 20 × 29/99 ≈ 6 days of Max) */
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
