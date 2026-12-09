/* Türkçe Yoʻl — AI yordamchi «Pamuk» (2026-12-09). One of the app's scripts (js/, loaded in order by index.html).

   A round button in the bottom-right corner (#as-fab, above the menu) opens a chat (#as-panel). Its dot shows the state:
   green — the AI answers (AI_URL, a confirmed account, online), grey — offline: quick answers only, pulsing — thinking.
   Hidden over a practice, the exam, the Lenta, the sign-in screen and the first-visit tour (asSync).

   How a question is answered (asAsk), cheapest first:
   1. the learner's own numbers (asMine): my plan / my level, XP, streak / what should I do next (recs()) — instant, from S;
   2. a strong match in the knowledge base (assist-kb.js, asMatch: keyword stems, phrases count double) — instant, offline,
      with route buttons and «AI dan batafsil soʻrash» to ask the AI anyway;
   3. the AI (bot/api/ai.js op "chat", Gemini): the last 8 messages + the learner's context (no name, no e-mail) — the
      answer with route buttons (only ASSIST.routes) and Turkish in backticks shown as tappable chips that speak;
   4. no AI (offline, no account, the daily limit 40, an error): the best weaker match, the dictionary (ALL_BY_TR —
      «kitap nima degani?»), or a short «I can help with…» and the Telegram bot.
   The chat is kept for this tab only (sessionStorage "ty-as"); nothing is written to the server. */
let ASSIST_P = null, AS_BUSY = false, AS_MSGS = null, AS_N = 0;
const AS_KEY = "ty-as", AS_MAX = 30, AS_DAY = 40, AS_STRONG = 3;
function loadAssist() {
  if (typeof ASSIST !== "undefined") return Promise.resolve();
  return ASSIST_P || (ASSIST_P = loadScript("assist-kb.js").catch(e => { ASSIST_P = null; throw e; }));
}
const asMsgs = () => {
  if (!AS_MSGS) { try { AS_MSGS = JSON.parse(sessionStorage.getItem(AS_KEY) || "[]"); } catch (e) { AS_MSGS = []; } }
  return AS_MSGS;
};
function asSave() { try { sessionStorage.setItem(AS_KEY, JSON.stringify(asMsgs().slice(-AS_MAX))); } catch (e) {} }
// Today's questions to the AI on this device (the server keeps its own count)
function asUsed() { try { const o = JSON.parse(localStorage.getItem("ty-as-n") || "{}"); return o.d === todayKey() ? o.n || 0 : 0; } catch (e) { return 0; } }
function asUse() { try { localStorage.setItem("ty-as-n", JSON.stringify({ d: todayKey(), n: asUsed() + 1 })); } catch (e) {} }
const asAiOn = () => !!(window.AI_URL && typeof mkAiUser === "function" && mkAiUser() && navigator.onLine !== false);
const asState = () => AS_BUSY ? "busy" : asAiOn() && asUsed() < AS_DAY ? "on" : "off";
const asStateTxt = () => ({ busy: "Javob yozilmoqda…", on: "AI onlayn", off: !window.AI_URL || navigator.onLine === false ? "Oflayn — tayyor javoblar" : typeof USER === "undefined" || !USER ? "Hisobga kiring — AI javob beradi" : asUsed() >= AS_DAY ? "Bugungi AI savollar tugadi — tayyor javoblar" : "Tayyor javoblar" })[asState()];

/* ---------- The button and when it shows ---------- */
function asSync() {
  const f = $("as-fab"); if (!f) return;
  const h = document.documentElement.classList;
  const hide = !$("auth").hidden || !$("session").hidden || !$("onboard").hidden || h.contains("mk-run") || h.contains("ln-open") || !$("as-panel").hidden || /^#cert-/.test(location.hash);
  f.hidden = hide;
  f.dataset.s = asState();
  const t = asStateTxt();
  f.setAttribute("aria-label", "AI yordamchi — " + t); f.title = "AI yordamchi · " + t;
}
function asWatch() {
  const mo = new MutationObserver(asSync), o = { attributes: true, attributeFilter: ["hidden", "class"] };
  [document.documentElement, $("auth"), $("session"), $("onboard"), $("as-panel")].forEach(el => el && mo.observe(el, o));
  window.addEventListener("hashchange", asSync);
  window.addEventListener("online", asSync); window.addEventListener("offline", asSync);
  asSync();
}

/* ---------- The window ---------- */
// Which suggestions fit the page the learner is on
function asChipSet() {
  const h = location.hash.replace(/^#/, "").split("-")[0];
  const g = /^(mock|prep|cert)$/.test(h) ? "mock" : /^(course|k|ktest|learn|practice|library|guide|g|gx|lugat|oqish|hikoya|alphabet|placement|skills|write|lessons|grammar)$/.test(h) ? "learn"
    : /^(rank|do)$/.test(h) ? "rank" : /^(profile|settings|achievements|heroes|groups|help)$/.test(h) ? "profile" : "home";
  return ((ASSIST.chips || {})[g] || []).concat((ASSIST.chips || {}).any || []).slice(0, 5);
}
function asOpen() {
  const p = $("as-panel");
  p.hidden = false; document.documentElement.classList.add("as-open");
  p.innerHTML = `<div class="as-box" role="dialog" aria-modal="true" aria-labelledby="as-h">
    <div class="as-head"><span class="as-ava">${typeof catSVG === "function" ? catSVG({ pose: "head", look: catLook() }) : ""}</span>
      <span class="as-ttl"><b id="as-h">Pamuk · AI yordamchi</b><small id="as-st"><i class="as-sdot"></i>${esc(asStateTxt())}</small></span>
      <button class="icon-btn" data-act="as-new" aria-label="Yangi suhbat" title="Yangi suhbat">${ICON.plus}</button>
      <button class="icon-btn" data-act="as-close" aria-label="Yopish">${ICON.x}</button></div>
    <div class="as-log" id="as-log" aria-live="polite">${catLoader()}</div>
    <form class="as-form" id="as-form" autocomplete="off"><textarea id="as-in" rows="1" maxlength="1200" placeholder="Savolingizni yozing…" aria-label="Savolingiz" enterkeyhint="send"></textarea>
      <button class="as-send" type="submit" aria-label="Yuborish">${ICON.arrow}</button></form>
  </div>`;
  CatLife.scan();
  loadAssist().then(asDraw, () => { $("as-log").innerHTML = `<p class="muted as-err">Yordamchini yuklab boʻlmadi. Internetni tekshiring.</p>`; });
  setTimeout(() => { const i = $("as-in"); if (i && !matchMedia("(pointer: coarse)").matches) i.focus(); }, 60);
}
function asClose() {
  const p = $("as-panel"); if (!p || p.hidden) return;
  p.hidden = true; p.innerHTML = ""; document.documentElement.classList.remove("as-open");
}
const asHello = () => `Salom${USERNAME ? ", " + USERNAME.split(" ")[0] : ""}! Men **Pamuk** — AI yordamchingiz. Sayt, Deneme sınavı, tariflar yoki turk tili boʻyicha istalgan savolingizni yozing.`;
function asDraw() {
  const log = $("as-log"); if (!log) return;
  const m = asMsgs();
  log.innerHTML = asBubble({ r: "a", t: asHello() }) + m.map(asBubble).join("") + (AS_BUSY ? `<div class="as-msg a as-typing" aria-label="Javob yozilmoqda"><i></i><i></i><i></i></div>` : "")
    + (!AS_BUSY && (!m.length || m[m.length - 1].r === "a") ? `<div class="as-chips">${asChipSet().slice(0, m.length ? 3 : 5).map(c => `<button class="chip" data-act="as-chip" data-q="${esc(c)}">${esc(c)}</button>`).join("")}</div>` : "");
  const st = $("as-st"); if (st) st.innerHTML = `<i class="as-sdot" data-s="${asState()}"></i>${esc(asStateTxt())}`;
  log.scrollTop = log.scrollHeight;
  asSync();
}
/* Safe light formatting: the text is escaped first; **bold**, lines that start with «- », and Turkish in `backticks`
   (a chip that speaks it) */
function asFmt(t) {
  const lines = esc(String(t || "")).split("\n");
  let out = "", ul = false;
  for (const raw of lines) {
    const line = raw.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/`([^`]{1,160})`/g, (_, x) => `<button class="as-tr" data-act="as-say" data-t="${x}" lang="tr">${x}${ICON.speak}</button>`);
    const li = /^\s*[-•]\s+/.test(raw);
    if (li && !ul) { out += "<ul>"; ul = true; }
    if (!li && ul) { out += "</ul>"; ul = false; }
    if (li) out += `<li>${line.replace(/^\s*[-•]\s+/, "")}</li>`;
    else if (line.trim()) out += `<p>${line}</p>`;
  }
  return out + (ul ? "</ul>" : "");
}
function asBubble(m, i) {
  if (m.r === "u") return `<div class="as-msg u">${esc(m.t)}</div>`;
  const go = (m.go || []).filter(r => ASSIST.routes[r]).map(r => `<button class="btn btn-soft as-go" data-act="as-go" data-r="${r}">${esc(ASSIST.routes[r])}${ICON.chev}</button>`);
  const rec = (m.rec || []).map(x => `<button class="btn btn-soft as-go" data-act="as-rec" data-id="${esc(x.id)}">${esc(x.t)}${ICON.chev}</button>`);
  const more = m.src === "kb" && i === asMsgs().length - 1 && asAiOn() ? `<button class="as-more" data-act="as-more">${ICON.spark}AI dan batafsil soʻrash</button>` : "";
  return `<div class="as-msg a${m.err ? " err" : ""}">${asFmt(m.t)}${go.length || rec.length ? `<div class="as-acts">${rec.join("")}${go.join("")}</div>` : ""}${more}${m.src === "kb" ? `<small class="as-src">Tez javob</small>` : ""}</div>`;
}

/* ---------- Understanding the question ---------- */
const asNorm = s => cyrLat(String(s || "")).toLocaleLowerCase("tr").replace(/[ʻʼ'’`‘]/g, "ʻ").replace(/[^a-zçğıöşüâîûʻ0-9\s-]/gi, " ").replace(/\s+/g, " ").trim();
// Uzbek ʻ and the plain apostrophe are the same letter here; «o'» and «oʻ» match
const asKey = s => asNorm(s).replace(/ʻ/g, "");
function asMatch(q) {
  const t = " " + asKey(q) + " ", words = t.trim().split(" ");
  let best = null, second = 0;
  for (const tp of ASSIST.topics) {
    let sc = 0;
    tp.k.split("|").forEach(k => {
      k = asKey(k); if (!k) return;
      if (k.includes(" ")) { if (t.includes(" " + k)) sc += 2 + k.split(" ").length - 1; }
      else if (words.some(w => w.startsWith(k) && (k.length >= 3 || w === k))) sc += 1;
    });
    if (!best || sc > best.sc) { if (best) second = Math.max(second, best.sc); best = { tp, sc }; } else second = Math.max(second, sc);
  }
  return best && best.sc ? { tp: best.tp, sc: best.sc, clear: best.sc - second >= 1 } : null;
}
// Questions about the learner's own numbers, answered from the state
function asMine(q) {
  const t = asKey(q);
  if (/(tarif|obuna|premium)(im|imni|im qachon)|tarifim|obunam|qachon tugaydi|ai qachon|keyingi ai/.test(t)) {
    if (typeof premPlan !== "function" || !mkPremOn()) return { t: "Bu qurilmada barcha imkoniyatlar ochiq.", go: ["#mock"] };
    const p = premPlan();
    if (!p) return { t: `Hozir faol tarifingiz yoʻq. **Pro** — ${PLANS.pro.price}, **Max** — ${PLANS.max.price} (30 kun). Tafsilotlari Deneme sınavı sahifasida.`, go: ["#mock"] };
    const ai = p === "max" ? "AI imtihonchi cheklovsiz." : premAi("") ? "AI imtihonchi bugun bitta Mock uchun tayyor." : `Keyingi AI tekshiruv: **${aiNextTxt()}**.`;
    return { t: `Faol tarif: **${PLANS[p].name}** — **${premDate(premUntil())}** gacha. ${ai}`, go: ["#mock"] };
  }
  if (/(darajam|xpim|xp im|seriyam|nechta xp|qancha xp|nechta soʻz|nechta soz|natijalarim|statistikam|ligam)/.test(t)) {
    const lv = lvlOf(S.xp || 0), best = typeof mkBest === "function" ? mkBest() : null;
    return { t: `- Daraja: **${lv}** (${S.xp || 0} XP)\n- Seriya: **${streakNow()}** kun (eng uzuni ${S.best || 0})\n- Oʻrganilgan soʻzlar: **${learnedCount()}**${best != null ? `\n- Deneme sınavı: eng yaxshi natija **${mkN(best)}/75**` : ""}`, go: ["#profile", "#rank"] };
  }
  if (/(nima qilay|nimadan boshlay|nima qilsam|tavsiya|maslahat ber|keyingi qadam|zaif|qaysi koʻnikma|qaysi konikma|nimani takrorla)/.test(t)) {
    const r = typeof recs === "function" ? recs() : [];
    if (typeof REC_LAST !== "undefined") REC_LAST = r;
    let u = null; try { u = kNext(); } catch (e) {}
    const lines = r.map(x => `- **${x.t}** — ${x.why}`);
    if (u) lines.push(`- **Kurs:** keyingi boʻlim — ${u.level}.${u.n} «${u.title}»`);
    if (!lines.length) return null;
    return { t: `Natijalaringizga qarab:\n${lines.join("\n")}`, rec: r.map(x => ({ id: x.id, t: x.t })), go: ["#course"] };
  }
  return null;
}
// Words from the dictionary: «kitap nima degani?», «'uy' turkchada?»
function asDict(q) {
  const raw = String(q).replace(/[«»"“”'`]/g, " "), out = [];
  for (const w of raw.split(/[\s,?!.:;]+/)) {
    const k = fold(w); if (k.length < 2) continue;
    const e = ALL_BY_TR[k]; if (e && !out.includes(e)) out.push(e);
  }
  if (!out.length && /turkcha|turkchada|turkchasi/.test(asKey(q))) {
    const m = asKey(q).replace(/turkcha(da|si)?.*$/, "").replace(/(soʻzi|sozi|degan|nima)\b/g, "").trim().split(" ").pop();
    if (m && m.length > 1) ALL.filter(w => fold(w.uz).split(/[,;/ ]+/).includes(m)).slice(0, 3).forEach(w => out.push(w));
  }
  return out.slice(0, 3);
}

/* ---------- Asking ---------- */
function asPush(m) { asMsgs().push(m); if (AS_MSGS.length > AS_MAX) AS_MSGS.splice(0, AS_MSGS.length - AS_MAX); asSave(); }
function asCtx() {
  const c = { route: location.hash || "#home", lv: lvlOf(S.xp || 0), xp: S.xp || 0, streak: streakNow(), words: learnedCount() };
  try { c.plan = typeof premPlan === "function" && mkPremOn() ? premPlan() || "none" : "all"; c.ai = typeof premAi === "function" ? (premAi("") ? "available" : "used today") : ""; } catch (e) {}
  try { const u = kNext(); c.course = u && `${u.level}.${u.n} ${u.title}`; } catch (e) {}
  try { const st = skStats(14), sk = SKILLS.map(s => [s.uz, st[s.id].n >= 8 ? Math.round(st[s.id].o / st[s.id].n * 100) : null]).filter(x => x[1] != null).sort((a, b) => a[1] - b[1]); if (sk.length) c.weak = sk[0][0] + " " + sk[0][1] + "%"; } catch (e) {}
  try { const b = mkBest(); if (b != null) c.mock = "best " + Math.round(b) + "/75"; } catch (e) {}
  return c;
}
async function asAsk(text, force) {
  text = String(text || "").trim().slice(0, 1200);
  if (!text || AS_BUSY) return;
  await loadAssist();
  if (!force) asPush({ r: "u", t: text });
  const mine = !force && asMine(text), hit = asMatch(text);
  if (mine) { asPush(Object.assign({ r: "a", src: "me" }, mine)); asDraw(); return; }
  if (!force && hit && hit.sc >= AS_STRONG && hit.clear) { asPush({ r: "a", t: hit.tp.a, go: (hit.tp.go || []).map(g => g[0]), src: "kb" }); asDraw(); return; }
  if (asState() === "on") {
    AS_BUSY = true; asDraw();
    try {
      const msgs = asMsgs().filter(m => m.r === "u" || m.src === "ai").slice(-8).map(m => ({ r: m.r, t: m.t }));
      const r = await mkAi("chat", { msgs, ctx: asCtx() }, 1);
      asUse();
      AS_BUSY = false; asPush({ r: "a", t: r.a, go: r.go || [], src: "ai" }); asDraw(); return;
    } catch (e) { AS_BUSY = false; if (e && e.code === 429 && e.kind === "limit") try { localStorage.setItem("ty-as-n", JSON.stringify({ d: todayKey(), n: AS_DAY })); } catch (x) {} }
  }
  asPush(asFallback(text, hit)); asDraw();
}
// No AI: the best match from the base, the dictionary, or what the assistant can do
function asFallback(text, hit) {
  if (hit && hit.sc >= 1) return { r: "a", t: hit.tp.a, go: (hit.tp.go || []).map(g => g[0]), src: "kb" };
  const d = asDict(text);
  if (d.length) return { r: "a", t: d.map(w => `\`${w.tr}\` — ${w.uz}`).join("\n") + "\n\nBatafsil — Lugʻat yoki Tarjimonda.", go: ["#translate", "#lugat"], src: "kb" };
  const why = asStateTxt();
  return { r: "a", err: 1, t: `Bu savolga hozir tayyor javobim yoʻq (${why.toLowerCase()}). Men sayt, Deneme sınavı, tariflar, kurs va mashqlar haqida tez javob bera olaman. Turk tili boʻyicha savollarga AI onlayn boʻlganda javob beraman. Admin bilan: Telegram'da @TurkceYolBot → «/savol».`, go: ["#help"] };
}
function asAct(act, b, e) {
  if (act === "as-open") { asOpen(); return true; }
  if (act === "as-close") { if (b.id !== "as-panel" || e.target === b) asClose(); return true; }
  if (act === "as-new") { AS_MSGS = []; asSave(); asDraw(); return true; }
  if (act === "as-chip") { asAsk(b.dataset.q); return true; }
  if (act === "as-say") { speak(b.dataset.t, b); return true; }
  if (act === "as-more") { const u = [...asMsgs()].reverse().find(m => m.r === "u"); if (u) { AS_MSGS.pop(); asSave(); asAsk(u.t, true); } return true; }
  if (act === "as-go") { asClose(); if (location.hash === b.dataset.r) route(); else location.hash = b.dataset.r; return true; }
  if (act === "as-rec") { asClose(); recRun(b.dataset.id); return true; }
  return false;
}
document.addEventListener("submit", e => { if (e.target && e.target.id === "as-form") { e.preventDefault(); const i = $("as-in"), v = i.value; i.value = ""; i.style.height = ""; asAsk(v); } });
document.addEventListener("keydown", e => {
  if (e.target && e.target.id === "as-in" && e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("as-form").requestSubmit ? $("as-form").requestSubmit() : $("as-form").dispatchEvent(new Event("submit", { cancelable: true })); }
});
document.addEventListener("input", e => { if (e.target && e.target.id === "as-in") { const i = e.target; i.style.height = "auto"; i.style.height = Math.min(i.scrollHeight, 120) + "px"; } });
// Started once the page and every script are in (the button is in index.html)
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", asWatch); else setTimeout(asWatch, 0);
