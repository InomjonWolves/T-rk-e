/* Türkçe Yoʻl — Premium (2026-12-08): the Deneme sınavı is paid, the course stays free. One of the app's scripts (js/,
   loaded in order by index.html).

   Price 29 000 soʻm for 30 days (PREM_PRICE, PREM_DAYS). Until payments are automatic (Payme/Click, Play Billing), the
   learner pays by card through the Telegram bot: «Telegram orqali toʻlash» writes premreq/{uid} = {c: payment code,
   n: name, e: e-mail} and opens t.me/TurkceYolBot?start=prem_<code>; the bot gives the card and forwards the receipt to
   the admin; the admin grants it on #admin («Premium soʻrovlari») → prem/{uid} = {until, plan, by, at}. Only an admin
   can write prem/ (firestore.rules). The app reads prem/{uid} after sign-in (premLoad) and keeps a copy for offline use.
   Free: once, the listening section of one ticket (S.mkTry — the ticket id, set when it begins). Admins are always
   premium. Without a Firebase config (local tests) everything is open, as before.
   The Android app shows no outside payment (Google Play's payments policy: digital goods sold in an app go through Play
   Billing — that is the next step); premium bought on the site opens there too. */
const PREM_PRICE = "29 000 soʻm", PREM_DAYS = 30, PREM_BOT = "https://t.me/TurkceYolBot";
let PREM = null, PREM_REQ = null, ADMIN_PREM = null;
const mkPremOn = () => !!(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey) && window.PREMIUM !== false;
const premKey = () => "ty-prem:" + (typeof USER !== "undefined" && USER ? USER.uid : "");
function premUntil() {
  if (PREM) return PREM.until;
  try { return +localStorage.getItem(premKey()) || 0; } catch (e) { return 0; }
}
const isPrem = () => !mkPremOn() || !!(typeof ADMIN !== "undefined" && ADMIN) || premUntil() > Date.now();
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
    const u = p.exists && p.data().until;
    PREM = { until: u ? (u.toMillis ? u.toMillis() : +u) : 0 };
    PREM_REQ = r.exists ? r.data() : null;
    try { localStorage.setItem(premKey(), String(PREM.until)); } catch (e) {}
  } catch (e) {}
}
// Every way into the exam goes through here: premium, or the one free listening section; otherwise the offer
function mkGate(id, which) {
  if (isPrem()) return true;
  if (which === "l" && premTrial()) return true;
  premSheet(id);
  return false;
}
const PREM_PLUS = ["4 ta bilet (va yangilari) — toʻliq sinov haqiqiy vaqt bilan", "AI imtihonchi: yozish va gapirishni CEFR mezonlari boʻyicha baholaydi", "0–75 ball, daraja va QR kodli sinov sertifikati", "Xatolar ustida ishlash va natijalar tarixi"];
function premBody(id) {
  const code = premCode(USER && USER.uid), until = premUntil();
  return `<span class="prem-ico">${ICON.crown}</span>
    <h2>Deneme sınavı · Premium</h2>
    <p class="prem-price"><b>${PREM_PRICE}</b> / ${PREM_DAYS} kun</p>
    <ul class="prem-list">${PREM_PLUS.map(x => `<li>${ICON.check}<span>${x}</span></li>`).join("")}</ul>
    ${until && until < Date.now() ? `<p class="notice">Premium ${premDate(until)} da tugagan. Yangilash uchun yana toʻlang.</p>` : ""}
    ${premTrial() ? `<button class="btn btn-soft btn-block" data-act="mk-start" data-id="${esc(id || "auto")}" data-s="l">${ICON.ear}Tinglash boʻlimini bepul sinab koʻrish</button>` : ""}
    ${IS_NATIVE ? `<p class="notice">Ilova ichida premium Google Play orqali tez orada sotiladi. Premium hisobingizda faol boʻlsa, u shu yerda ham ochiladi.</p>` : `<a class="btn btn-grad btn-block" data-act="prem-pay" href="${PREM_BOT}?start=prem_${code}" target="_blank" rel="noopener">${ICON.chat}Telegram orqali toʻlash</a>
    <p class="prem-code">Toʻlov kodingiz: <b>${code}</b><small>Toʻlovdan keyin chekni botga yuboring — admin tasdiqlagach premium shu hisobda ochiladi.</small></p>
    ${PREM_REQ ? `<p class="prem-wait">${ICON.clock}Soʻrovingiz yuborilgan — tasdiqlanishini kuting.</p>` : ""}`}
    <button class="btn btn-ghost btn-block" data-act="prem-check">${IS_NATIVE ? "Premiumni tekshirish" : "Toʻladim — tekshirish"}</button>
    <p class="muted prem-free">Kurs, lugʻat, mashqlar va «Imtihon yoʻli» darslari bepul.</p>`;
}
function premSheet(id) { openSheet(`<div class="prem-sheet">${premBody(id)}</div>`); }
// The same offer on a page (#mock-fix), and the premium line on the exam list
const premCard = () => `<div class="glass pad prem-sheet prem-card">${premBody()}</div>`;
function premLine() {
  if (!mkPremOn()) return "";
  if (isPrem()) return ADMIN && !(premUntil() > Date.now()) ? "" : `<p class="prem-on">${ICON.crown}Premium faol · ${premDate(premUntil())} gacha</p>`;
  return `<button class="prem-get glass" data-act="prem-open">${ICON.crown}<span><b>Premium — ${PREM_PRICE} / ${PREM_DAYS} kun</b><small>${premTrial() ? "Tinglash boʻlimini bepul sinab koʻring" : "Barcha biletlar, AI imtihonchi, sertifikat"}</small></span>${ICON.chev}</button>`;
}
async function premPay() {
  if (!USER || !db) return;
  const code = premCode(USER.uid);
  try {
    await db.collection("premreq").doc(USER.uid).set({ c: code, n: String(USERNAME || "").slice(0, 60), e: String(USER.email || "").slice(0, 120), at: firebase.firestore.FieldValue.serverTimestamp() });
    PREM_REQ = { c: code };
  } catch (e) {}
  // Inside Telegram the link opens the bot in Telegram itself
  if (IN_TG && window.Telegram && Telegram.WebApp && Telegram.WebApp.openTelegramLink) { try { Telegram.WebApp.openTelegramLink(`${PREM_BOT}?start=prem_${code}`); } catch (e) {} }
}
async function premCheck() {
  await premLoad();
  if (isPrem()) { closeSheet(); toast(`Premium faol · ${premDate(premUntil())} gacha`); route(); }
  else toast(PREM_REQ ? "Toʻlov hali tasdiqlanmadi. Admin chekni koʻrgach ochiladi" : "Premium hali faol emas");
}
function premAct(act, b, e) {
  if (act === "prem-open") { premSheet(); return true; }
  if (act === "prem-pay") { if (IN_TG && e) e.preventDefault(); premPay(); return true; }
  if (act === "prem-check") { premCheck(); return true; }
  if (act === "prem-grant") { premGrant(b.dataset.u, b); return true; }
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
  const head = n => `<div class="section-head"><h2>Premium soʻrovlari</h2><span class="tag ${n ? "orange-t" : "green-t"}">${n || "yoʻq"}</span></div>`;
  if (ADMIN_PREM.err) return `<section class="section">${head(0)}<div class="notice"><div>${esc(ADMIN_PREM.err)}</div></div></section>`;
  const l = ADMIN_PREM.list;
  return `<section class="section">${head(l.length)}
    ${l.length ? `<div class="list">${l.map(r => `<div class="glass pad prem-req"><div><b>${esc(r.c || "")}</b> · ${esc(r.n || "—")}<small class="muted">${esc(r.e || r.id)}</small></div>
      <button class="btn btn-grad" data-act="prem-grant" data-u="${esc(r.id)}">+${PREM_DAYS} kun</button></div>`).join("")}</div>` : `<p class="muted">Botga chek kelganda, shu yerda kod boʻyicha tasdiqlaysiz.</p>`}
  </section>`;
}
async function premGrant(uid, btn) {
  if (!db || !uid) return;
  if (btn) btn.disabled = true;
  try {
    const ref = db.collection("prem").doc(uid), cur = await ref.get(), was = cur.exists && cur.data().until ? cur.data().until.toMillis() : 0;
    const until = Math.max(Date.now(), was) + PREM_DAYS * 864e5;
    await ref.set({ until: firebase.firestore.Timestamp.fromMillis(until), plan: "m1", by: USER.uid, at: firebase.firestore.FieldValue.serverTimestamp() });
    await db.collection("premreq").doc(uid).delete().catch(() => {});
    toast(`Premium berildi · ${premDate(until)} gacha`);
    premAdminLoad();
  } catch (e) { toast("Saqlab boʻlmadi: " + (e && e.code || "xato")); if (btn) btn.disabled = false; }
}
