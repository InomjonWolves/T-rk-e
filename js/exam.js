/* Türkçe Yoʻl — imtihon sinovi (mock): toʻliq imtihon yoki bitta boʻlim, vaqt bilan, avtomatik baholash va tahlil.
   One of the app's scripts (js/, loaded in order by index.html); the tests live in mock.js (loaded on demand).

   #mock — the tests; #mock-<id> — one test: its start page, the exam itself (MK) or the result of the last run.
   A run (MK) goes section by section (Tinglash → Oʻqish → Yozish → Gapirish, or one of them): an intro page, then the
   section with its own clock. The clock runs only while the exam page is open and visible (hidden — it waits); a section
   ends by hand or when the time is up. Listening audio plays at most MK_PLAYS times (the characters' own voices,
   speakSeq). Writing is scored by the writing check (wrCheck: length, the task's points, connectors, spelling,
   punctuation); speaking by the browser's speech recognition (length, variety, connectors, the topic's words) — both are
   estimates and say so. Every section is scored 0–75; the whole test is their average, the level comes from MOCK.scale.
   A run left half-way is not kept (2026-12-05): leaving the exam page asks first (mkLeaveGuard), a reload or a closed
   app drops it — coming back starts the test anew. Only a finished run stays in localStorage (MK_KEY, its result page);
   the scores in S.mk[id]
   ({b — best full test, l — last, n — full runs, s: {l, r, w, s} — best per section, d — day}). XP per section
   (key "mk|<id>|<section>"), every answer counts for its skill (skillLog).
   Strict mode (S.mkStrict, chosen before a run): the clock keeps running away from the page (deadline MK.dl), every
   audio plays once, listening and reading go forward only, a spoken answer cannot be redone. History S.mkh
   ({<time36>: {t, v, s, f — full, x — strict}}, 40 newest): the chart and the list under each test, the change since the
   last run on the result. Mistakes S.mkm ({"<test>|<section>|<question>": time·4 + rights still needed}; 0 — fixed; the
   latest event wins when two devices merge): wrong listening/reading answers, drilled on #mock-fix together with the same
   part of other tests; two right answers clear one. Writing gets four criteria (mkWriteCheck → c) and a model answer
   (task.m); speaking a model answer (q.m) and, where the browser can, the learner's own recording (MediaRecorder, kept
   for the session only; off by default on Android, where it can take the microphone from speech recognition). */
let MK = null, MK_P = null, MK_PLAYING = null, MK_FOCUS = null, MK_MIC = null, MK_TK = 0, MK_SAVE_T = 0;
const MK_KEY = "ty-mock-run", MK_PLAYS = 2, MK_SECS = ["l", "r", "w", "s"], MK_HIST = 40;
let MK_RECS = {}, MK_REC = null, MK_RECOFF = false, MKF = null;
// The real exam plays every recording twice — in the strict mode too. A whole-section recording (once: its parts are
// pieces of one file that already says every text twice, with the pauses to read the questions) plays once in the
// exam's order and may be heard twice in practice.
const mkPlays = au => au && au.once && (au.all || !MK || MK.strict) ? 1 : MK_PLAYS;
// The sections a test has (a test may come section by section: the rest is added later) and whether it is whole
const mkSecsOf = t => MK_SECS.filter(s => t && t[s]);
const mkWhole = t => mkSecsOf(t).length === MK_SECS.length;
// What the learner sees: a test still being prepared (draft: its recording or a picture is missing) opens only by link
const mkListed = () => MOCK.tests.filter(t => !t.draft && !t.mini);
/* Mini Mock (2026-12-13): the free short exam — the first part of each of ticket 1's four sections, ~25 minutes, on the
   same scale. Built here from ticket 1 once mock.js is in (nothing new to record); it is not one of the 20 tickets, needs
   no plan, has no AI examiner and no certificate, and its score is an estimate. t.base — the ticket its calibration is from */
const MK_MINI = "mini";
function mkMiniAdd() {
  const b = MOCK.tests.find(t => t.id === PREM_FREE);
  if (!b || MOCK.tests.some(t => t.id === MK_MINI) || !mkWhole(b)) return;
  MOCK.tests.push({ id: MK_MINI, mini: 1, base: b.id, tr: "Mini Mock", uz: "Bepul qisqa sinov",
    l: { min: 6, parts: b.l.parts.slice(0, 1) }, r: { min: 6, parts: b.r.parts.slice(0, 1) },
    w: Object.assign({}, b.w, { min: 10, tasks: b.w.tasks.slice(0, 1) }), s: { parts: b.s.parts.slice(0, 1) } });
}
// The sound and the text size of the exam (this device): the volume of every recording, a bigger text for long passages
const mkVol = () => (S.mkVol == null ? 1 : S.mkVol);
function mkVolApply() { const v = mkVol(); [typeof AEL !== "undefined" && AEL, MK_MEL].forEach(a => { if (a) try { a.volume = v; } catch (e) {} }); }
const mkFsApply = () => { document.documentElement.dataset.mkfs = String(S.mkFs || 0); };
const MK_KIND = { l: "listening", r: "reading", w: "writing", s: "speaking" };
const mkReady = () => typeof MOCK !== "undefined";
function loadMock() {
  if (mkReady()) return Promise.resolve();
  // The cohort's μ and σ (mock-calib.json, measured weekly) come with the tests; without them the scores use 0 and 1
  const cal = fetch(AUDIO_BASE + "mock-calib.json", { cache: "no-cache" }).then(r => r.ok ? r.json() : null).then(j => { MOCK_CAL = j; }, () => {});
  return MK_P || (MK_P = Promise.all([loadScript("mock.js"), Promise.race([cal, new Promise(r => setTimeout(r, 2500))])]).then(() => { mkMiniAdd(); mkPrune(); }).catch(e => { MK_P = null; throw e; }));
}
/* Tests taken off the site (2026-12-05: the old sample "1" and "10", which became ticket "b1") leave no scores, history or
   mistakes behind: before mock.js is here the known ones are left out (MK_GONE), once it is — anything it does not have */
const MK_GONE = ["1", "10"];
const mkGone = id => mkReady() ? !MOCK.tests.some(t => t.id === id) : MK_GONE.includes(id);
function mkPrune() {
  let n = 0;
  Object.keys(S.mk || {}).forEach(id => { if (mkGone(id)) { delete S.mk[id]; n++; } });
  Object.keys(S.mkh || {}).forEach(k => { if (!S.mkh[k] || mkGone(S.mkh[k].t)) { delete S.mkh[k]; n++; } });
  Object.keys(S.mkm || {}).forEach(k => { if (mkGone(k.split("|")[0])) { delete S.mkm[k]; n++; } });
  if (n) save();
}
let MOCK_CAL = null;
const mkTest = id => mkReady() ? MOCK.tests.find(t => t.id === id) : null;
const mkSk = sec => SKILLS.find(x => x.id === sec);
const mkClock = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const mkRe = src => new RegExp(`(^|[^a-zçğıöşü])(${src})`);
const mkKind = x => x.q.k || x.p.k;
// The audio a listening question is about: its own, the part's, or the extract heard just before it (two questions an extract)
const mkAuOf = x => { if (x.q.audio || x.p.audio) return x.q.audio || x.p.audio; for (let i = x.qi - 1; i >= 0; i--) if (x.p.qs[i].audio) return x.p.qs[i].audio; return null; };
const mkWords = t => CEFR.words(t);  // the agency's word count (cefr.js)
/* Scoring — the agency's 0–75 method (cefr.js, CEFR): the level by the score rounded; listening and reading by the
   Rasch ability of the answers and the questions' difficulties; writing 0–18 and speaking 0–36 turned into 0–75 */
const mkLevel = v => CEFR.fine(v);
const mkLevelOf = mkLevel;
// A score as people read it: one decimal at most, with a comma (53,5 · 47)
const mkN = v => v == null ? "—" : String(Math.round(v * 10) / 10).replace(".", ",");
const mkN2 = v => v == null ? "—" : String(Math.round(v * 100) / 100).replace(".", ",").replace("-", "−");
// The length of a written answer against its window
const MK_WCST = { mos: ["ok", "Hajm meʼyorda"], biroz_chetlashgan: ["warn", "Hajm meʼyordan biroz chetlashgan — topshiriq bali 4,5 dan oshmaydi"], keskin_buzilgan: ["bad", "Hajm meʼyordan keskin chetlashgan — topshiriq bali 3 dan oshmaydi"] };
const mkWcNote = w => `<p class="mk-wcnote ${MK_WCST[w.status][0]}">${w.wc} soʻz (meʼyor ${w.range}) · ${MK_WCST[w.status][1]}</p>`;
// Each question's difficulty β (logit): its own q.d, or the first value by its part's level, spread through the level
function mkBetas(t, sec) {
  const qs = mkQs(t, sec), by = {};
  qs.forEach(x => { if (x.q.d == null) (by[x.p.lv || "B1"] = by[x.p.lv || "B1"] || []).push(x); });
  const b = new Map();
  Object.entries(by).forEach(([lv, xs]) => xs.forEach((x, i) => b.set(x, CEFR.spread(lv, i, xs.length))));
  return qs.map(x => x.q.d != null ? x.q.d : b.get(x));
}
// The cohort's μ and σ of a test's section: measured from 200+ learners (mock-calib.json, tools/mock-calib.js), else 0 and 1
function mkCal(t, sec) {
  const c = (((typeof MOCK_CAL !== "undefined" && MOCK_CAL) || {}).tests || {})[t.base || t.id], x = c && c[sec];
  return x && x.sigma > 0 && x.n >= 200 ? { mu: x.mu, sigma: x.sigma } : { mu: 0, sigma: 1 };
}
// The questions of a listening or reading section, numbered through the section
function mkQs(t, sec) {
  const out = [];
  (t[sec] ? t[sec].parts : []).forEach((p, pi) => p.qs.forEach((q, qi) => out.push({ p, pi, q, qi, k: `${pi}.${qi}`, n: out.length + 1 })));
  return out;
}
// Speaking: every question of every part is one turn
function mkTurns(t) {
  const out = [];
  t.s.parts.forEach((p, pi) => p.qs.forEach((q, qi) => out.push({ p, pi, q, qi, prep: q.prep != null ? q.prep : p.prep, talk: q.talk || p.talk })));
  return out;
}
const mkSecMin = (t, sec) => sec === "s" ? Math.ceil(mkTurns(t).reduce((a, x) => a + x.prep + x.talk + 20, 0) / 60) : t[sec].min + (t[sec].extra || 0);
const mkSecCount = (t, sec) => sec === "w" ? t.w.tasks.length : sec === "s" ? mkTurns(t).length : mkQs(t, sec).length;
const mkSecUnit = sec => sec === "w" ? "topshiriq" : sec === "s" ? "savol" : "savol";

/* ---------- The run ---------- */
function mkSave() { try { if (MK && MK.phase === "done") localStorage.setItem(MK_KEY, JSON.stringify(MK)); else localStorage.removeItem(MK_KEY); } catch (e) {} }
function mkSaveSoon() { clearTimeout(MK_SAVE_T); MK_SAVE_T = setTimeout(mkSave, 700); }
function mkLoad() {
  if (MK) return MK;
  try { MK = JSON.parse(localStorage.getItem(MK_KEY) || "null"); } catch (e) { MK = null; }
  // A run not finished does not come back (kept by an older version): the test starts anew
  if (MK && MK.phase !== "done") { MK = null; try { localStorage.removeItem(MK_KEY); } catch (e) {} }
  if (MK && mkReady() && !mkTest(MK.id)) MK = null;
  // A reload in the middle of speaking starts that turn again (its question is read again)
  if (MK && MK.sp && MK.sp.st !== "fin") MK.sp.st = "ready";
  if (MK && MK.phase === "wait") { MK.phase = "run"; MK.wait = null; }
  // The recordings do not survive a reload: an answer still on its way is graded by the site's rules
  if (MK && MK.as) Object.keys(MK.as).forEach(i => { if (MK.as[i].busy && !MK_AIP[i]) MK.as[i] = { err: "Sahifa yangilandi — javob AI bilan tekshirilmadi" }; });
  return MK;
}
const mkBusy = () => MK && MK.phase !== "done";
function mkStart(id, which) {
  const t = mkTest(id);
  if (!t || !mkGate(id, which)) return;
  if (mkLoad() && mkBusy() && MK.started) { toast("Boshlangan sinovni davom ettiring yoki bekor qiling"); go("mock-" + MK.id); return; }
  // A test with some sections only: its "all" is those sections, not a full test (no final level, no certificate)
  const secs = which === "all" ? mkSecsOf(t) : [which];
  Object.values(MK_RECS).forEach(u => { try { URL.revokeObjectURL(u); } catch (e) {} }); MK_RECS = {}; MK_BLOBS = {}; MK_AIP = {};
  // The full test is always strict, like the real exam; a single section follows the learner's switch
  // MK.trial — the free try (ticket 1's listening; the offer opens instead of the reading section)
  MK = { id, rid: Date.now().toString(36), secs, trial: mkCan(id) ? 0 : 1, full: which === "all" && mkWhole(t) && !t.mini, strict: which === "all" || !!S.mkStrict, si: 0, pi: 0, phase: "intro", left: 0, t: 0, started: 0, ans: { l: {}, r: {}, w: {}, s: {} }, ord: {}, plays: {}, used: {}, score: {}, xp: {}, sp: { i: 0, st: "ready" }, res: null };
  // Options of a question with its own choices come in a new order every run (shared A–F options keep theirs)
  ["l", "r"].forEach(sec => mkQs(t, sec).forEach(x => { if (x.q.o) MK.ord[sec + x.k] = shuffle(x.q.o.map((_, i) => i)); }));
  mkSave();
  go("mock-" + id);
}
function mkBegin() {
  const t = mkTest(MK.id), sec = MK.secs[MK.si];
  MK.phase = "run"; MK.pi = 0; MK.t = 0; MK.started = MK.started || Date.now();
  // The one free listening section is used once it begins
  if (sec === "l" && MK.trial && !S.mkTry) { S.mkTry = MK.id; save(); }
  if (sec === "w" || sec === "s") MK.ai = !t.mini && mkAiCan() && S.aiOk === true && (sec === "w" || mkRecAble());
  // Pro: this run takes the day's one AI-checked Mock
  if (MK.ai) premAiTake(mkRunKey());
  if (sec === "s") MK.sp = { i: 0, st: "ready" };
  else { MK.left = mkSecMin(t, sec) * 60; MK.dl = Date.now() + MK.left * 1000; }
  MK.cond = null; MK_MTEST = null;
  // A section with recorded listening asks for their list at once (the stream starts a few seconds later)
  if (sec === "l" && mkQs(t, "l").some(x => (mkAuOf(x) || {}).media)) loadMedia().then(() => mkRender());
  mkSave(); mkRender(true);
  // The exam's own order: the first question is read at once; the recordings start after a moment to look at part 1
  if (sec === "s") mkSpGo();
  else if (mkCondOn()) setTimeout(mkCondGo, MK_GAP);
}
function mkAway() {
  if (!MK) return;
  if (MK_PLAYING) { MK_PLAYING = null; MK_LIVE = null; ttsCancel(); mkMediaStop(); }
  MK_COND_N++;
  if (typeof AEL !== "undefined" && AEL) try { AEL.volume = 1; } catch (e) {}
  // Strict: a spoken answer left half-way counts as it is; otherwise the turn starts again on return
  if (MK.sp && MK.sp.st === "talk" && MK.strict && MK.phase === "run") mkSpStop();
  else if (MK.sp && (MK.sp.st === "read" || MK.sp.st === "prep" || MK.sp.st === "talk")) { MK_SP_N++; ttsCancel(); mkMicStop(); mkRecStop(); MK.sp.st = "ready"; }
  MK.t = 0; mkSave();
}
/* Leaving a run half-way (2026-12-05): the router asks first (mkLeaveGuard, before the page changes) — staying keeps
   everything as it was, leaving drops the run; coming back starts the test anew. A run not begun yet goes quietly */
const mkInRun = () => !!(MK && MK.phase !== "done" && MK.started);
let MK_LEAVE = null;
function mkQuit() {
  mkAway(); MK = null; MK_LEAVE = null; MK_AIP = {};
  try { localStorage.removeItem(MK_KEY); } catch (e) {}
  Object.values(MK_RECS).forEach(u => { try { URL.revokeObjectURL(u); } catch (e) {} }); MK_RECS = {};
  document.documentElement.classList.remove("mk-run");
  mkLater();
}
function mkLeaveGuard(h) {
  if (!mkInRun() || h === "mock-" + MK.id) return false;
  MK_LEAVE = h;
  history.replaceState(null, "", "#mock-" + MK.id);
  openSheet(`<div class="mk-leave">
    <span class="mk-intro-ico orange-t">${ICON.clock}</span>
    <h2>Sinovdan chiqasizmi?</h2>
    <p class="muted">Javoblaringiz saqlanmaydi. Keyingi safar sinov boshidan boshlanadi.</p>
    <div class="fr-actions"><button class="btn btn-ghost" data-act="mk-leave-go">Chiqish</button><button class="btn btn-grad" data-act="mk-leave-stay">Sinovda qolish</button></div>
  </div>`);
  return true;
}
// A reload or a closed tab ends the run too: the browser asks once (the app has no such dialog)
window.addEventListener("beforeunload", e => { if (mkInRun() && !IS_NATIVE) { e.preventDefault(); e.returnValue = ""; } });
window.addEventListener("hashchange", () => {
  if (MK && location.hash !== "#mock-" + MK.id) { if (MK.phase === "done") mkAway(); else mkQuit(); }
  // A finished drill starts afresh next time; an unfinished one waits where it stopped
  if (MKF && location.hash !== "#mock-fix") { ttsCancel(); if (MKF.done) MKF = null; }
});
// The clock: one tick a second; counts only while the exam page is open and visible
function mkTick() {
  if (!MK || MK.phase !== "run") return;
  const now = Date.now(), on = location.hash === "#mock-" + MK.id && !document.hidden, sec = MK.secs[MK.si];
  const dt = on && MK.t ? Math.min(5, (now - MK.t) / 1000) : 0;
  MK.t = on ? now : 0;
  // Strict: the deadline counts, wherever the learner is; the section ends once the exam page is open again
  if (MK.strict && sec !== "s" && MK.dl) MK.left = Math.max(0, (MK.dl - now) / 1000);
  if (!on) return;
  MK.used[sec] = (MK.used[sec] || 0) + dt;
  if (sec === "s") { mkSpTick(now); return; }
  if (!MK.strict) MK.left = Math.max(0, MK.left - dt);
  const el = $("mk-time");
  if (el) { el.textContent = mkClock(MK.left); el.classList.toggle("low", MK.left <= 300); }
  if (MK.left <= 0) { toast("Vaqt tugadi — boʻlim yakunlandi"); mkEnd(); return; }
  if (++MK_TK % 10 === 0) mkSave();
}
setInterval(mkTick, 1000);

/* ---------- Pages ---------- */
// The four sections are also the buttons for practising one section (2026-12-04: no second row of buttons)
function mkSecGrid(t, r = {}) {
  return `<div class="mk-grid">${mkSecsOf(t).map(sec => { const k = mkSk(sec), v = r.s && r.s[sec];
    return `<button class="mk-cell" data-act="mk-start" data-id="${t.id}" data-s="${sec}"><span class="ico ${k.c}-t">${ICON[k.ico]}</span><b>${k.uz}${v != null ? ` <em>${mkN(v)}</em>` : ""}</b><small>${mkSecCount(t, sec)} ${mkSecUnit(sec)} · ${mkSecMin(t, sec)} daq</small></button>`; }).join("")}</div>`;
}
// The Mini Mock's own start page: one button, the four short parts, no single-section practice
function mkMiniCard(t) {
  const total = mkSecsOf(t).reduce((a, s) => a + mkSecMin(t, s), 0);
  return `<div class="glass pad mk-test mk-mini">
    <div class="mk-test-head"><div><b lang="tr">${esc(t.tr)}</b><small>${esc(t.uz)} · ~${total} daqiqa</small></div><span class="tag green-t">Bepul</span></div>
    <ol class="mk-steps">${mkSecsOf(t).map(s => `<li><span class="mk-rs-ico ${mkSk(s).c}-t">${ICON[mkSk(s).ico]}</span><b lang="tr">${mkSk(s).tr}</b><small>${mkSecCount(t, s)} ${mkSecUnit(s)} · ${mkSecMin(t, s)} daq</small></li>`).join("")}</ol>
    <p class="muted">Toʻliq imtihonning toʻrt boʻlimidan bittadan qism. Natija 0–${MOCK.scale.max} ball va taxminiy daraja; sertifikat berilmaydi.</p>
    <button class="btn btn-grad btn-block" data-act="mk-start" data-id="${t.id}" data-s="all">${ICON.play}Mini Mockni boshlash</button>
  </div>`;
}
function mkTestCard(t) {
  if (t.mini) return mkMiniCard(t);
  const r = (S.mk || {})[t.id] || {};
  const total = mkSecsOf(t).reduce((a, s) => a + mkSecMin(t, s), 0), whole = mkWhole(t);
  return `<div class="glass pad mk-test">
    <div class="mk-test-head"><div><b lang="tr">${esc(t.tr)}</b><small>${esc(t.uz)} · ~${Math.round(total / 6) / 10} soat</small></div>
      ${r.b != null ? `<span class="mk-best" title="Eng yaxshi natija"><b>${mkN(r.b)}</b><small>/ ${MOCK.scale.max}</small></span>` : ""}</div>
    ${whole ? `<button class="btn btn-grad btn-block" data-act="mk-start" data-id="${t.id}" data-s="all">${ICON.trophy}Toʻliq sinov · qatʼiy rejimda</button>` : `<p class="notice mk-part-only">Bu sinovning ${mkSecsOf(t).map(x => mkSk(x).uz.toLowerCase()).join(", ")} boʻlimi tayyor — qolgan boʻlimlari tez orada qoʻshiladi.</p>`}
    <p class="muted mk-or">Yoki bitta boʻlimni mashq qiling:</p>
    ${mkSecGrid(t, r)}
    <button class="set-row mk-strict" data-act="mk-strict" role="switch" aria-checked="${!!S.mkStrict}"><span><b>Boʻlim mashqida ham qatʼiy rejim</b><small>Vaqt toʻxtamaydi, audio oʻzi ketma-ket eshittiriladi, gapirish vaqti oʻzi oʻtadi</small></span><span class="switch"></span></button>
  </div>
  ${mkHistHTML(t)}`;
}
/* ---------- History ---------- */
const mkHistList = id => Object.entries(S.mkh || {}).filter(([, h]) => h && h.t === id).map(([k, h]) => Object.assign({ at: parseInt(k, 36) }, h)).sort((a, b) => a.at - b.at);
const mkDay = at => { const d = new Date(at); return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}`; };
function mkHistAdd(t, v) {
  S.mkh = S.mkh || {};
  const s = {}; MK.secs.forEach(x => { s[x] = MK.score[x].v; });
  S.mkh[Date.now().toString(36)] = { t: t.id, v, s, f: MK.full ? 1 : 0, x: MK.strict ? 1 : 0 };
  const keys = Object.keys(S.mkh).sort((a, b) => parseInt(a, 36) - parseInt(b, 36));
  keys.slice(0, Math.max(0, keys.length - MK_HIST)).forEach(k => delete S.mkh[k]);
}
// The total of every full run as one line on the 0–75 scale, the level bands as quiet reference lines
function mkChart(runs) {
  const max = MOCK.scale.max, W = 320, H = 150, L = 30, R = 26, T = 12, B = 22, pts = runs.slice(-12);
  const x = i => pts.length < 2 ? L + (W - L - R) / 2 : L + i * (W - L - R) / (pts.length - 1), y = v => T + (1 - v / max) * (H - T - B);
  const bands = MOCK.scale.bands.map(([lv, min]) => `<line class="mk-ch-band" x1="${L}" x2="${W - R}" y1="${y(min)}" y2="${y(min)}"/><text class="mk-ch-lab" x="${W - R + 4}" y="${y(min) + 4}">${lv}</text>`).join("");
  const line = pts.length > 1 ? `<polyline class="mk-ch-line" points="${pts.map((p, i) => `${x(i)},${y(p.v)}`).join(" ")}"/>` : "";
  const dots = pts.map((p, i) => `<g class="mk-ch-pt"><circle class="mk-ch-hit" cx="${x(i)}" cy="${y(p.v)}" r="13"/><circle class="mk-ch-dot" cx="${x(i)}" cy="${y(p.v)}" r="4.5"/><title>${mkDay(p.at)} · ${mkN(p.v)}/${max} (${mkLevel(p.v)})${p.x ? " · qatʼiy" : ""}</title></g>`).join("");
  const last = pts[pts.length - 1];
  const axis = `<text class="mk-ch-ax" x="${L - 6}" y="${y(0) + 4}" text-anchor="end">0</text><text class="mk-ch-ax" x="${L - 6}" y="${y(max) + 4}" text-anchor="end">${max}</text><line class="mk-ch-base" x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}"/>`;
  const days = pts.map((p, i) => i === 0 || i === pts.length - 1 ? `<text class="mk-ch-ax" x="${x(i)}" y="${H - 6}" text-anchor="middle">${mkDay(p.at)}</text>` : "").join("");
  return `<svg class="mk-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Toʻliq sinov natijalari: ${pts.map(p => mkN(p.v)).join("; ")} (0–${max})">${axis}${bands}${line}${dots}${days}
    <text class="mk-ch-val" x="${Math.min(x(pts.length - 1), W - R - 8)}" y="${y(last.v) - 10}" text-anchor="middle">${mkN(last.v)}</text></svg>`;
}
function mkHistHTML(t) {
  const all = mkHistList(t.id);
  if (!all.length) return "";
  const full = all.filter(h => h.f), max = MOCK.scale.max;
  const row = h => `<div class="mk-hrow"><span class="mk-hday">${mkDay(h.at)}</span>
    <span class="mk-hsecs">${MK_SECS.filter(s => h.s[s] != null).map(s => `<span class="mk-hs ${mkSk(s).c}-t" title="${mkSk(s).uz}">${ICON[mkSk(s).ico]}${mkN(h.s[s])}</span>`).join("")}${h.x ? `<span class="tag pink-t">qatʼiy</span>` : ""}</span>
    <b>${h.f ? `${mkN(h.v)}<small>/${max}</small>` : `<small>${mkSk(Object.keys(h.s)[0]).uz}</small>`}</b></div>`;
  return `<section class="section"><div class="section-head"><h2>Natijalar tarixi</h2><span class="muted">${all.length} ta urinish</span></div>
    <div class="glass pad mk-hist">
      ${full.length ? `<p class="mk-ch-title"><b>Toʻliq sinov · umumiy ball</b>${full.length > 1 ? ` <span class="mk-delta ${full[full.length - 1].v >= full[full.length - 2].v ? "up" : "down"}">${mkDelta(full[full.length - 1].v - full[full.length - 2].v)}</span>` : ""}</p>${mkChart(full)}` : `<p class="muted">Toʻliq sinov topshirsangiz, umumiy ball oʻsishi shu yerda grafikda koʻrinadi.</p>`}
      <div class="mk-hrows">${all.slice(-8).reverse().map(row).join("")}</div>
    </div></section>`;
}
const mkDelta = d => { d = Math.round(d * 10) / 10; return d > 0 ? `+${mkN(d)}` : d < 0 ? `−${mkN(-d)}` : "±0"; };
// The run before this one of the same kind (the full test, or the same single section)
function mkPrev() {
  const runs = mkHistList(MK.id).filter(h => MK.full ? h.f : !h.f && h.s[MK.secs[0]] != null);
  return runs.length > 1 ? runs[runs.length - 2] : null;
}
// The test a button on the home page starts: the one tried least (for the full test — fewest full runs)
function mkPick(which) {
  const r = id => (S.mk || {})[id] || {}, n = t => which === "all" ? r(t.id).n || 0 : mkHistList(t.id).filter(h => !h.f && h.s[which] != null).length;
  // The full test — only whole tests; one section — the tests that have it; never a draft
  const can = mkListed().filter(t => (which === "all" ? mkWhole(t) : t[which]) && mkCan(t.id));
  return (can.length ? can : mkListed()).slice().sort((a, b) => n(a) - n(b))[0].id;
}
/* The home page's first block: the full mock exam (always strict); one section on its own starts from #mock (2026-12-01:
   the four skill tiles left the home page — the Deneme card lists the same sections). Works before mock.js is loaded:
   counts and times come from MOCK_INFO, the scores from S.mk */
const MOCK_INFO = { l: [35, 45, "Dinleme"], r: [35, 60, "Okuma"], w: [3, 60, "Yazma"], s: [8, 13, "Konuşma"] };
function mkBest(sec) { let b = null; Object.entries(S.mk || {}).filter(([id]) => !mkGone(id) && id !== MK_MINI).map(e => e[1]).forEach(r => { const v = sec ? r.s && r.s[sec] : r.b; if (v != null && (b == null || v > b)) b = v; }); return b; }
function mkHomeHub() {
  // Compact (2026-12-04): the sections on one line, the button and the results link in one row — the plan fits the first screen too
  const best = mkBest(), max = 75, nfix = Object.entries(S.mkm || {}).filter(([k, v]) => mkmSt(v) && !mkGone(k.split("|")[0])).length;
  const secs = MK_SECS.map(sec => MOCK_INFO[sec][2]).join(" · "), hours = Math.round(MK_SECS.reduce((a, sec) => a + MOCK_INFO[sec][1], 0) / 60);
  // Without a plan (2026-12-13) the button starts the free Mini Mock (~25 minutes), not ticket 1's listening
  const go = isPrem() ? "auto" : MK_MINI;
  return `<section class="mk-hub" aria-labelledby="mk-hub-h">
    <div class="mk-deneme">
      <div class="mk-dn-top"><span class="hero-chip"><i>${ICON.trophy}</i><span data-lat="">CEFR · Multilevel</span></span>
        ${best != null ? `<span class="mk-dn-best"><small>Eng yaxshi</small><b>${mkN(best)}<small>/${max}</small></b><small>${mkLevel(best)}</small></span>` : `<span class="mk-dn-time">~${hours} soat</span>`}</div>
      <h2 id="mk-hub-h" lang="tr">Deneme <span class="hl">sınavı</span></h2>
      <p class="mk-dn-secs" lang="tr">${secs}</p>
      <p>Rasmiy vaqt, qatʼiy tartib, 0–${max} ball va daraja.</p>
      <div class="mk-dn-row">
        <button class="btn btn-white mk-dn-go go" data-act="mk-start" data-id="${go}" data-s="all">Sinovni boshlash<span class="mk-dn-arrow">${ICON.chev}</span></button>
        <a class="link" href="#mock">Natijalar</a>
      </div>
    </div>
    <div class="mk-hub-links"><a class="link" href="#prep">${ICON.book}Imtihonga tayyorlov — 17 bepul dars</a>${nfix ? `<a class="link" href="#mock-fix">${ICON.target}Xatolar ustida ishlash · ${nfix}</a>` : ""}</div>
  </section>`;
}
// Premium (js/premium.js): without it every ticket shows a lock — tapping opens the offer (with the free listening)
const mkLocked = t => !mkCan(t.id);
const MK_STEPS = () => MK_SECS.map((s, i) => `<li><span class="mk-rs-ico ${mkSk(s).c}-t">${ICON[mkSk(s).ico]}</span><b lang="tr">${mkSk(s).tr}</b><small>${MOCK_INFO[s][0]} ${s === "w" ? "topshiriq" : "savol"} · ${MOCK_INFO[s][1]} daq</small></li>`).join("");
function mkMockCard(t, i) {
  const r = (S.mk || {})[t.id] || {}, lock = mkLocked(t), whole = mkWhole(t), one = mkSecsOf(t)[0];
  return `<div class="glass mk-card${lock ? " locked" : ""}">
    <a class="mk-card-top" href="#mock-${t.id}"><span class="mk-card-n">${/^\d+$/.test(t.id) ? t.id : i + 1}</span><span><b lang="tr">${esc(t.tr)}</b><small>${r.b != null ? `Eng yaxshi: ${mkN(r.b)} · ${mkLevel(r.b)}` : !whole ? `Hozircha: ${mkSecsOf(t).map(x => mkSk(x).uz).join(", ")}` : r.s ? "Boʻlimlar boshlangan" : lock ? (t.id === PREM_FREE && premTrial() ? "Tinglash — bepul" : mkNum(t.id) > PLANS.pro.n ? "Max tarifida" : "Pro tarifida") : "Yangi"}</small></span>${ICON.chev}</a>
    ${lock && t.id === PREM_FREE && premTrial() ? `<button class="btn btn-grad" data-act="mk-start" data-id="${t.id}" data-s="all">${ICON.play}Bepul boshlash</button>` : lock ? `<button class="btn btn-soft" data-act="mk-lock" data-id="${t.id}">${ICON.lock}Ochish</button>` : `<button class="btn btn-grad" data-act="mk-start" data-id="${t.id}" data-s="${whole ? "all" : one}">${ICON.play}${whole ? "Boshlash" : mkSk(one).uz}</button>`}
  </div>`;
}
/* Tickets not added yet (up to MK_TOTAL): listed locked, «tez orada» — Max opens each the day it comes */
const mkSoonFrom = () => Math.max(0, ...mkListed().map(t => mkNum(t.id))) + 1;
function mkSoonCards() {
  const from = mkSoonFrom();
  if (from > MK_TOTAL) return "";
  let h = "";
  for (let n = from; n <= MK_TOTAL; n++) h += `<button class="mk-soon-n" data-act="mk-soon" data-n="${n}" aria-label="${n}-Mock, tez orada">${ICON.lock}<b>${n}</b></button>`;
  return `<div class="glass pad mk-soon"><div class="mk-soon-head"><b>${from}–${MK_TOTAL}-Mocklar</b><span class="tag violet-t">Max · tez orada</span></div><div class="mk-soon-grid">${h}</div></div>`;
}
// The Mini Mock on the exam list: free for everyone, the last estimate on it
function mkMiniLine() {
  const r = (S.mk || {})[MK_MINI], h = mkHistList(MK_MINI), last = h.length ? h[h.length - 1] : null;
  if (!mkTest(MK_MINI)) return "";
  return `<a class="glass pad mk-minigo" href="#mock-${MK_MINI}"><span class="mk-entry-ico">${ICON.clock}</span><span><b>Mini Mock · bepul</b><small>${last ? `Oxirgi natija: ${mkN(last.v)} · taxminan ${mkLevel(last.v)}` : "~25 daqiqa: toʻrt boʻlimdan bittadan qism, taxminiy daraja"}</small></span>${ICON.chev}</a>`;
}
/* Learners' real results (2026-12-13): filled only with results the learners agreed to show — name and initial, city,
   Multilevel level and score, the month, before → after, their own words. Empty — the block is not shown at all.
   { n: "Ism F.", c: "Shahar", lv: "B2", v: 57, d: "2026-11", from: "A2", q: "…", m: 4 } (m — months with the app) */
const MK_WINS = [];
function mkWinsHTML() {
  if (!MK_WINS.length) return "";
  const card = w => `<figure class="glass pad mk-win"><div class="mk-win-top"><b>${esc(w.n)}</b><small>${esc(w.c || "")}${w.d ? ` · ${esc(w.d)}` : ""}</small></div>
    <p class="mk-win-sc"><span class="tag ${LV_COLOR[w.lv] || "pink"}-t">Multilevel ${esc(w.lv)}</span>${w.v != null ? ` <b>${mkN(w.v)}</b><small>/${MOCK.scale.max}</small>` : ""}</p>
    ${w.from ? `<p class="mk-win-rise">${esc(w.from)} → ${esc(w.lv)}${w.m ? ` · Türkçe Yoʻl bilan ${w.m} oy` : ""}</p>` : ""}
    ${w.q ? `<blockquote lang="uz">${esc(w.q)}</blockquote>` : ""}</figure>`;
  return `<section class="section mk-wins"><div class="section-head"><h2>Oʻquvchilarimiz natijalari</h2></div><div class="mk-win-list">${MK_WINS.map(card).join("")}</div></section>`;
}
function viewMockList() {
  if (!mkReady()) return `${topbar()}${catLoader()}`;
  const sc = MOCK.scale, hours = Math.round(MK_SECS.reduce((a, s) => a + MOCK_INFO[s][1], 0) / 6) / 10;
  return `${topbar()}
  <div><a class="back" href="#home">${ICON.back}Asosiy</a></div>
  <div class="lesson-head"><h1 lang="tr">Deneme sınavı</h1><p class="sub">CEFR multilevel formatidagi toʻliq sinov: toʻrt bosqich ketma-ket, har biri tugamaguncha keyingisi ochilmaydi.</p></div>
  <div class="glass pad mk-start">
    <ol class="mk-steps">${MK_STEPS()}</ol>
    <p class="muted">Jami ~${String(hours).replace(".", ",")} soat · audio har biri 2 marta · natija 0–${sc.max} ball, daraja va sertifikat</p>
    <button class="btn btn-grad btn-block" data-act="mk-start" data-id="auto" data-s="all">${ICON.spark}Tasodifiy imtihonni boshlash</button>
  </div>
  ${mkMiniLine()}
  ${premLine()}
  ${mkWinsHTML()}
  ${mkFixCard()}
  <section class="section"><div class="section-head"><h2>Mocklar</h2><span class="muted">${Math.max(MK_TOTAL, mkListed().length)} ta</span></div>
    <div class="mk-cards">${mkListed().map(mkMockCard).join("")}</div>
    ${mkSoonCards()}
    <p class="muted mk-more-soon">${mkSoonFrom() <= MK_TOTAL ? `${mkSoonFrom()}–${MK_TOTAL}-Mocklar navbat bilan qoʻshiladi — Max tarifida har biri chiqishi bilan ochiladi.` : "Yangi Mocklar qoʻshib borilmoqda."}</p></section>
  <details class="glass mk-how"><summary><b>Qanday baholanadi?</b></summary>
    <div class="mk-how-body">
      <p>Har bir boʻlim <b>0–${sc.max}</b> ball bilan baholanadi, umumiy ball — toʻrt boʻlimning oʻrtachasi.</p>
      <div class="mk-bands">${sc.bands.map(([lv, min], i) => `<span class="tag ${LV_COLOR[lv] || "sky"}-t">${lv}: ${min}${i ? `–${sc.bands[i - 1][1] - 1}` : `–${sc.max}`}</span>`).join("")}<span class="tag">A2: 25–37</span><span class="tag">A1: 0–24</span></div>
      <p>Baholash Bilim va malakalarni baholash agentligining 75 ballik usuli boʻyicha: daraja — ball yaxlitlanganda; <b>38 va undan yuqori</b> (B1, B2, C1) natijaga sinov sertifikati beriladi.</p>
      <p><b>Tinglash va oʻqish</b> — Rasch modeli: har bir savolning qiyinligi hisobga olinadi, javoblaringizdan qobiliyat (θ, logit) topiladi va 0–75 ga oʻtkaziladi: 50 + 10 × Z. Qiyin savolga toʻgʻri javob koʻproq taʼsir qiladi.</p>
      <p><b>Yozish</b> — 3 topshiriq, har biri 5 mezon boʻyicha 0–6: topshiriq va uslub, grammatika, lugʻat, matn yaxlitligi, imlo. Hajm meʼyordan chetlashsa, topshiriq bali 4,5 yoki 3 dan oshmaydi. Uch topshiriq yigʻindisi (0–18) 0–75 ga oʻtkaziladi.</p>
      <p><b>Gapirish</b> — talaffuz, ravonlik, grammatika, lugʻat va mantiqiy bogʻliqlik; umumiy baho (0–36) 0–75 ga oʻtkaziladi. Rasm va mavzuga aloqasiz yoki boshqa tildagi soʻzlar aralashgan javob pastroq baholanadi.</p>
      <p>Yozish va gapirishni AI imtihonchi baholaydi (hisobga kirgan boʻlsangiz), aks holda sayt qoidalari bilan — bu <b>taxminiy</b> baho. Rasmiy imtihonda ularni imtihonchilar baholaydi.</p>
      <p><b>Toʻliq sinov</b> imtihondagidek: vaqt toʻxtamaydi, tinglash audiosi oʻzi ketma-ket ikki martadan eshittiriladi (toʻxtatib boʻlmaydi), gapirishda tayyorlanish va javob vaqti oʻzi oʻtadi. <b>Bitta boʻlim mashqida</b> esa vaqt sinov oynasi ochiq turganda yuradi va audioni oʻzingiz qoʻyasiz.</p>
    </div></details>`;
}
function viewMock(id) {
  mkFsApply();
  if (!mkReady()) return `${topbar()}${catLoader()}`;
  if (id === "fix") return viewMockFix();
  const t = mkTest(id);
  if (!t) return `${topbar()}<div class="glass empty"><b>Sinov topilmadi</b><a class="link" href="#mock">Barcha sinovlar</a></div>`;
  mkLoad();
  if (MK && MK.id === id) {
    if (MK.phase === "done") return mkResultHTML(t);
    return mkRunHTML(t);
  }
  return `${topbar()}<div><a class="back" href="#mock">${ICON.back}Deneme sınavı</a></div>${mkTestCard(t)}`;
}
// Redraw in place (the page does not slide in again); top — scroll to the top of the page
function mkRender(top) {
  const v = document.querySelector('.view[data-v="mock"]');
  if (!v || !MK || location.hash !== "#mock-" + MK.id) return;
  const y = window.scrollY, box = document.createElement("div");
  box.innerHTML = viewMock(MK.id);
  v.replaceChildren(...box.childNodes);
  mkMediaMount();
  document.documentElement.classList.toggle("mk-run", MK.phase === "run");
  CatLife.scan();
  window.scrollTo(0, top ? 0 : y);
}

/* ---------- The exam ---------- */
// The four steps of a full test: done (its score), now, still closed
function mkRoad() {
  const secs = MK && (MK.wall || MK.secs);
  if (!secs || secs.length < 2) return "";
  return `<ol class="mk-road" aria-label="Imtihon bosqichlari">${secs.map((s, i) => {
    const k = mkSk(s), sc = MK.score[s], st = sc ? "done" : i === MK.si && !MK.wall ? "now" : "lock";
    return `<li class="mk-rs ${st}"${st === "now" ? ' aria-current="step"' : ""}><span class="mk-rs-ico">${st === "done" ? ICON.check : st === "lock" ? ICON.lock : i + 1}</span><b lang="tr">${k.tr}</b><small>${st === "done" ? `${mkN(sc.v)}/75` : st === "now" ? "Hozir" : MK.wall ? "Tarif bilan" : "Yopiq"}</small></li>`;
  }).join("")}</ol>`;
}
function mkSecDone() {
  const s = MK.secs[MK.si - 1], sc = s && MK.score[s];
  if (!sc) return "";
  return `<div class="mk-secdone">${ICON.check}<span><b>${mkSk(s).uz} yakunlandi: ${mkN(sc.v)}/75 · ${mkLevel(sc.v)}</b><small>${sc.n ? `${sc.right}/${sc.n} toʻgʻri javob. ` : ""}Batafsil tahlil — imtihon oxirida.</small></span></div>`;
}
// Before listening: a test sentence and the volume
const MK_CHECK_TR = "Sınav birazdan başlıyor. Sesimi net duyuyorsanız devam edin.";
// The examiner's recorded voice (tools/audio-voice.json → cast; tools/audio-texts.js records these first)
const MK_VOICE = "Sınav";
const mkVolHTML = () => `<label class="mk-vol">${ICON.speak}<span class="sr">Ovoz balandligi</span><input type="range" min="10" max="100" step="5" value="${Math.round(mkVol() * 100)}" data-mkvol></label>`;
const mkSoundCheck = () => `<div class="mk-check"><b>${ICON.ear}Ovozni tekshiring</b><p class="muted">Sinov gapini tinglang va ovoz balandligini sozlang. Imtihon boshlangach audioni toʻxtatib boʻlmaydi.</p>
  <div class="mk-check-row"><button class="btn btn-soft" data-act="mk-test-sound">${ICON.speak}Sinov ovozi</button>${mkVolHTML()}</div></div>`;
// Before speaking: the microphone for a few seconds, its level on a meter
let MK_MTEST = null;
const mkMicCheck = () => `<div class="mk-check"><b>${ICON.mic}Mikrofonni tekshiring</b><p class="muted">Tugmani bosib, bir-ikki gap ayting. Gapirish boshlangach vaqt oʻzi oʻtadi — toʻxtatib yoki oʻtkazib boʻlmaydi.</p>
  <div class="mk-check-row"><button class="btn btn-soft" data-act="mk-test-mic">${ICON.mic}Mikrofonni sinash</button><span class="mk-meter" id="mk-mtest" aria-hidden="true"></span></div>
  <p class="mk-check-res" id="mk-mres" aria-live="polite">${MK_MTEST && MK_MTEST.res ? MK_MTEST.res : ""}</p></div>`;
async function mkMicTest() {
  const out = t => { MK_MTEST = { res: t }; const el = $("mk-mres"); if (el) el.textContent = t; };
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { out("Bu brauzerda mikrofon yoʻq — gapirishni Chrome yoki ilovamiz orqali topshiring."); return; }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { out("Mikrofonga ruxsat berilmadi. Brauzer sozlamalarida ruxsat bering."); return; }
  out("Gapiring…");
  let peak = 0;
  try {
    const AC = window.AudioContext || window.webkitAudioContext, ctx = new AC(), an = ctx.createAnalyser(), buf = new Uint8Array(256);
    ctx.createMediaStreamSource(stream).connect(an);
    const t0 = Date.now();
    await new Promise(res => { const f = () => { an.getByteTimeDomainData(buf); let m = 0; buf.forEach(v => { m = Math.max(m, Math.abs(v - 128)); }); peak = Math.max(peak, m); const el = $("mk-mtest"); if (el) el.style.setProperty("--v", Math.min(1, m / 50).toFixed(2)); if (Date.now() - t0 < 3500) requestAnimationFrame(f); else res(); }; f(); });
    ctx.close();
  } catch (e) { peak = 99; }
  stream.getTracks().forEach(x => x.stop());
  out(peak > 6 ? "✓ Mikrofon ishlayapti — ovozingiz eshitildi." : "Ovoz sezilmadi. Mikrofonni tekshirib, qayta sinang.");
}
function mkBar(t, sec) {
  const k = mkSk(sec), n = MK.secs.length;
  return `<div class="mk-bar"><a class="mk-exit" href="#mock" aria-label="Toʻxtatish va chiqish">${ICON.back}</a>
    <span class="mk-where"><b>${k.uz}</b><small>${n > 1 ? `${MK.si + 1}/${n}-boʻlim · ` : ""}${sec === "l" || sec === "r" ? `<span id="mk-cnt">${mkSecCount(t, sec) - mkUnanswered(t, sec)}</span>/${mkSecCount(t, sec)} javob` : `<span lang="tr">${esc(t.tr)}</span>`}</small>${sec === "l" ? `<i class="mk-live-l mk-bar-live">${MK_LIVE ? mkLiveLabel(true) : ""}</i>` : ""}</span>
    <button class="mk-fs" data-act="mk-fs" aria-label="Matn oʻlchami">A<small>A</small></button>
    <span class="mk-time${sec !== "s" && MK.left <= 300 ? " low" : ""}" id="mk-time" role="timer" aria-label="Qolgan vaqt">${sec === "s" ? mkSpClock() : mkClock(MK.left)}</span></div>`;
}
function mkRunHTML(t) {
  const sec = MK.secs[MK.si], k = mkSk(sec);
  if (MK.phase === "intro") {
    const parts = sec === "w" ? t.w.tasks : t[sec].parts, n = mkSecCount(t, sec);
    const rec = sec === "l" && t.l.parts.every(p => p.audio && p.audio.once);
    // The examiner is chosen here for the whole run: the writing and speaking that come later start by themselves
    const aiSec = MK.secs.slice(MK.si).find(s => s === "w" || s === "s"), aiQ = !!aiSec && S.aiOk === undefined && mkAiCan();
    const st = MK.strict, rules = { l: rec ? `Bitta yozuv: har matn ikki marta aytiladi, oldidan savollarni oʻqishga vaqt beriladi. ${st ? "Yozuv toʻxtamaydi va qaytarilmaydi." : "Mashqda qismni ikki marta tinglash mumkin."}` : st ? `Audio oʻzi ketma-ket ijro etiladi (har biri ${MK_PLAYS} marta), toʻxtatib boʻlmaydi.` : `Har bir audioni ${MK_PLAYS} marta tinglash mumkin. Savollarni oldindan oʻqib oling.`, r: "Qismlar orasida bemalol oʻting, javobni oxirigacha oʻzgartirsa boʻladi." + (st ? " Chiqib ketsangiz ham vaqt yuradi." : ""), w: "Klaviaturada yozing" + (mkAiCan() ? " yoki qoʻlda yozib, rasmini yuklang" : "") + "." + (st ? " Chiqib ketsangiz ham vaqt yuradi." : ""), s: "Savol oʻqiladi, keyin tayyorlanish va gapirish vaqti oʻzi boshlanadi." + (st ? " Toʻxtatib boʻlmaydi." : " Mashqda «Tayyorman» va «Tugatdim» tugmalari bor.") }[sec];
    return `${topbar()}<div><a class="back" href="#mock">${ICON.back}Deneme sınavı</a></div>
    ${mkRoad()}
    ${mkSecDone()}
    <div class="glass pad mk-intro">
      <span class="mk-intro-ico ${k.c}-t">${ICON[k.ico]}</span>
      ${MK.secs.length > 1 ? `<small class="muted">${MK.si + 1}/${MK.secs.length}-boʻlim</small>` : ""}
      <h1>${k.uz} <span class="muted" lang="tr">· ${k.tr}</span></h1>
      <p><b>${parts.length} qism · ${n} ${mkSecUnit(sec)} · ${mkSecMin(t, sec)} daqiqa</b></p>
      <ul class="mk-parts-list">${parts.map(p => `<li>${esc(p.t)}</li>`).join("")}</ul>
      <p class="muted">${rules}</p>
      ${MK.si + 1 < MK.secs.length ? `<p class="muted mk-next">Vaqt tugagach keyingi boʻlim oʻzi boshlanadi.</p>` : ""}
      ${MK.si === 0 ? `<p class="muted mk-once">Yarmida chiqsangiz, javoblar saqlanmaydi.</p>` : ""}
      ${MK.strict ? `<span class="tag pink-t">Qatʼiy rejim</span>` : ""}
      ${sec === "l" ? mkSoundCheck() : ""}
      ${MK.secs.slice(MK.si).includes("s") && (canListen() || mkRecAble()) ? mkMicCheck() : ""}
      ${aiQ ? "" : mkAiIntro(aiSec)}
      ${sec === "s" && canListen() && mkRecAble() && !(mkAiCan() && S.aiOk === true) ? `<button class="set-row mk-recsw" data-act="mk-rec" role="switch" aria-checked="${mkRecWanted()}"><span><b>Ovozimni yozib olish</b><small>Javobingizni keyin qayta eshitasiz${mkRecRisk() ? ". Baʼzi telefonlarda yozish paytida nutqni tanish ishlamasligi mumkin" : ""}</small></span><span class="switch"></span></button>` : ""}
      ${sec === "s" && !canListen() && !(mkAiCan() && S.aiOk !== false && mkRecAble()) ? `<div class="notice"><b>Bu brauzerda mikrofon ishlamaydi.</b> Gapirish boʻlimini Chrome (yoki ilovamiz) orqali topshiring. Hozir uni oʻtkazib yuborishingiz mumkin.</div>
        <button class="btn btn-ghost btn-block" data-act="mk-skip">Gapirish boʻlimini oʻtkazib yuborish</button>` :
        aiQ ? mkAiAsk(aiSec) :
        `<button class="btn btn-grad btn-block" data-act="mk-go">${ICON.clock}Boshlash</button>`}
    </div>`;
  }
  if (MK.phase === "wait" && MK.wait) return `${topbar()}<div class="mk-wait">${catLoader(MK.wait.txt)}<p class="muted">${MK.wait.of > 1 ? `${MK.wait.n}/${MK.wait.of} tekshirildi · ` : ""}bu odatda 10–40 soniya oladi</p></div>`;
  if (sec === "s") return mkBar(t, sec) + mkSpeakHTML(t);
  const parts = sec === "w" ? t.w.tasks : t[sec].parts, p = parts[MK.pi], last = MK.pi === parts.length - 1;
  const tabs = parts.map((x, i) => { const [a, n] = mkPartCount(t, sec, i); return `<button class="mk-ptab${i === MK.pi ? " on" : ""}${a === n ? " full" : ""}" data-act="mk-part" data-p="${i}"${i === MK.pi ? ' aria-current="step"' : ""}>${i + 1}<span class="sr">-qism, javoblar:</span><small>${a}/${n}</small></button>`; }).join("");
  const left = mkUnanswered(t, sec);
  return `${mkBar(t, sec)}
  ${sec === "l" && mkCondOn() ? mkCondPanel(t) : ""}
  ${sec !== "w" ? mkQmap(t, sec) : ""}
  <nav class="mk-ptabs" aria-label="Qismlar">${tabs}</nav>
  ${sec === "w" ? mkTaskHTML(p, t) : mkPartHTML(t, sec, p, MK.pi)}
  <div class="mk-nav">
    <button class="btn btn-ghost" data-act="mk-part" data-p="${MK.pi - 1}" ${MK.pi ? "" : "disabled"}>${ICON.back}Oldingi</button>
    ${last ? `<button class="btn btn-grad" data-act="mk-end" data-n="${left}">${ICON.check}Boʻlimni yakunlash</button>` : `<button class="btn btn-grad" data-act="mk-part" data-p="${MK.pi + 1}">Keyingi qism</button>`}
  </div>`;
}
function mkPartCount(t, sec, pi) {
  if (sec === "w") { const tk = t.w.tasks[pi]; return [mkWords(MK.ans.w[tk.id]) >= tk.min * 0.5 ? 1 : 0, 1]; }
  const qs = t[sec].parts[pi].qs, a = qs.filter((_, qi) => { const v = MK.ans[sec][`${pi}.${qi}`]; return v !== undefined && v !== ""; }).length;
  return [a, qs.length];
}
function mkUnanswered(t, sec) {
  const parts = sec === "w" ? t.w.tasks : t[sec].parts;
  return parts.reduce((a, _, i) => { const [x, n] = mkPartCount(t, sec, i); return a + n - x; }, 0);
}
// Every question of the section by number: answered in green, the open part marked; a tap opens its part
let MK_QOPEN = null;
function mkQmap(t, sec) {
  const qs = mkQs(t, sec), a = qs.filter(x => { const v = MK.ans[sec][x.k]; return v !== undefined && v !== ""; }).length;
  const open = MK_QOPEN == null ? window.innerWidth >= 900 : MK_QOPEN;
  return `<details class="mk-qmap"${open ? " open" : ""}><summary>Savollar xaritasi <b>${a}/${qs.length}</b></summary><div class="mk-qgrid">${qs.map(x => { const v = MK.ans[sec][x.k], on = v !== undefined && v !== "";
    return `<button class="mk-qp${on ? " ok" : ""}${x.pi === MK.pi ? " cur" : ""}" data-act="mk-qgo" data-p="${x.pi}" data-n="${x.n}" aria-label="${x.n}-savol${on ? ", javob berilgan" : ""}">${x.n}</button>`; }).join("")}</div></details>`;
}
document.addEventListener("toggle", e => { if (e.target.classList && e.target.classList.contains("mk-qmap")) MK_QOPEN = e.target.open; }, true);

/* ---------- The listening stream (a full / strict run): every recording in turn, twice, without pause or return ----------
   As in the exam: once started, the section's recordings play one after another (each MK_PLAYS times, MK_GAP ms apart),
   the part on screen follows the recording; the learner answers meanwhile and may look at any question. Leaving the page
   stops it; back on the page one tap goes on from the recording it stopped at (MK.cond.i — whole plays counted). */
let MK_COND_N = 0, MK_GAP = 4000;
const mkCondOn = () => !!(MK && MK.phase === "run" && MK.secs[MK.si] === "l" && (MK.strict || mkOneRec(mkTest(MK.id))));
/* 2026-12-05: a section that is one recording (every part a piece of the same file, «once») plays as ONE stream from its
   first second to its last — no stop between parts, nothing heard again; the learner moves between the parts freely.
   (Played piece by piece, a site that did not seek made every part start from the file's beginning.) */
function mkOneRec(t) {
  if (!t || !t.l) return null;
  const aus = []; t.l.parts.forEach(p => { if (p.audio) aus.push(p.audio); else p.qs.forEach(q => { if (q.audio) aus.push(q.audio); }); });
  return aus.length && aus.every(a => a.media && a.once && a.media === aus[0].media) ? aus : null;
}
function mkCondItems(t) {
  const one = mkOneRec(t);
  if (one) return [{ key: "lall", pi: 0, au: { media: one[0].media, once: true, all: true, from: Math.min(...one.map(a => +a.from || 0)), to: Math.max(...one.map(a => +a.to || 0)) || undefined } }];
  const out = [];
  t.l.parts.forEach((p, pi) => { if (p.audio) out.push({ key: "l" + pi, au: p.audio, pi }); else p.qs.forEach((q, qi) => { if (q.audio) out.push({ key: `l${pi}.${qi}`, au: q.audio, pi }); }); });
  return out;
}
function mkCondGo() {
  if (!mkCondOn() || MK_PLAYING) return;
  const t = mkTest(MK.id), items = mkCondItems(t), run = ++MK_COND_N;
  MK.cond = MK.cond || { i: 0 };
  MK.cond.stop = 0;
  const step = () => {
    if (run !== MK_COND_N || !mkCondOn() || location.hash !== "#mock-" + MK.id) return;
    const it = items[MK.cond.i];
    if (!it) { MK.cond.done = 1; mkSave(); mkRender(); return; }
    if ((MK.plays[it.key] || 0) >= mkPlays(it.au)) { MK.cond.i++; mkSave(); step(); return; }
    if (!it.au.all && MK.pi !== it.pi) { MK.pi = it.pi; mkRender(true); }
    // The whole-section recording, if it was cut off (lost connection, blocked sound), goes on from where it stopped
    const au = it.au.all && MK.cond.at ? Object.assign({}, it.au, { from: MK.cond.at }) : it.au;
    mkPlayKey(it.key, au, (ok, last) => {
      if (run !== MK_COND_N) return;
      if (!ok) { if (it.au.all && last > (MK.cond.at || 0)) MK.cond.at = last; MK.cond.stop = 1; mkSave(); mkRender(); return; }
      // A whole-section recording goes on at once (its pauses are in the recording)
      setTimeout(step, it.au.once ? Math.min(MK_GAP, 400) : MK_GAP);
    });
  };
  step();
}
function mkCondPanel(t) {
  const items = mkCondItems(t), c = MK.cond || { i: 0 }, it = items[c.i], n = it ? (MK.plays[it.key] || 0) : 0;
  if (c.done) return `<div class="mk-cond done">${ICON.check}<span><b>Audio tugadi</b><small>Javoblaringizni tekshirib chiqing — vaqt tugaguncha oʻzgartirish mumkin.</small></span>${mkVolHTML()}</div>`;
  const on = !!MK_PLAYING, all = it && it.au.all, where = all ? `<span id="mk-cond-now">${mkPartAt(MK_MEDIA ? MK_MEDIA.last : MK.cond && MK.cond.at || 0) + 1}-qism</span>` : it ? `<span class="mk-live-l">${MK_LIVE && MK_LIVE.key === it.key ? mkLiveLabel() : `${it.pi + 1}-qism`}</span>` : "";
  const pl = it ? mkPlays(it.au) : MK_PLAYS;
  return `<div class="mk-cond${on ? " on" : ""}"><span class="mk-cond-ico">${ICON.ear}</span><span><b>${on ? `Eshittirilmoqda: ${where}` : c.i || n ? "Audio toʻxtab qoldi" : "Audio tayyor"}</b><small>${on ? all ? "Butun boʻlim bitta yozuvda — oxirigacha uzluksiz. Qismlarga oʻzingiz oʻting" : `${pl > 1 ? `${n}/${pl}-marta · ` : ""}toʻxtatib boʻlmaydi` : "Bosing — audio toʻxtagan joyidan davom etadi"}</small></span>
    ${on ? "" : `<button class="btn btn-grad" data-act="mk-cond-go">${ICON.play}${c.i || n ? "Davom ettirish" : "Boshlash"}</button>`}${mkVolHTML()}</div>`;
}
// One play of a recording (a streamed file or the lines in their speakers' voices); done(ok) when it ends
function mkPlayKey(key, au, done) {
  if (MK_PLAYING || (MK.plays[key] || 0) >= mkPlays(au)) return false;
  MK.plays[key] = (MK.plays[key] || 0) + 1; MK_PLAYING = key; mkSave(); mkRender(); mkVolApply();
  const n = MK.plays[key];
  if (au.media) {
    mkMediaPlay(key, au, (ok, last) => {
      if (MK_PLAYING !== key || !MK) return;
      MK_PLAYING = null;
      if (!ok) { MK.plays[key] = Math.max(0, (MK.plays[key] || 1) - 1); mkSave(); toast("Yozuv yuklanmadi — internetni tekshirib, qayta bosing"); }
      if (location.hash === "#mock-" + MK.id) mkRender();
      if (done) done(ok, last);
    });
    return true;
  }
  const stop = () => { if (MK_PLAYING !== key || (MK && MK.plays[key] !== n)) return; MK_PLAYING = null; MK_LIVE = null; if (typeof AEL !== "undefined" && AEL) try { AEL.volume = 1; } catch (e) {} if (MK && location.hash === "#mock-" + MK.id) mkRender(); if (done) done(true); };
  // The examiner first says which question (or which speaker) comes; the screen marks it as it is heard
  const cue = mkCueOf(mkTest(MK.id), key, au), seq = cue ? cue.seq : au.lines.map(l => [l[0], l[1]]);
  speakSeq(seq, stop, { rate: 1, line: i => { if (MK_PLAYING !== key || !cue) return; MK_LIVE = Object.assign({ key }, cue.at[i]); mkLiveApply(); } });
  setTimeout(mkVolApply, 60);
  // A voice that never reports its end (some browsers) does not lock the stream for good
  setTimeout(stop, 4000 + seq.reduce((a, l) => a + l[1].length * 110 + 600, 0));
  return true;
}
/* ---------- Cues in the voiced tickets (2026-12-08, b5–b10) ----------
   Before each listening text the examiner (MK_VOICE) says which question comes — «Birinci soru.», «Dokuzuncu sorudan on
   dördüncü soruya kadar.» — and in a part of speakers each speaker is announced: «Birinci konuşmacı.». Meanwhile the
   question being heard is marked on the screen (.mk-q.live) and named in the panel (.mk-live-l). Recordings (b1–b4)
   carry their own narration and are left alone. */
let MK_LIVE = null;
const TR_ORD = { bir: "birinci", iki: "ikinci", "üç": "üçüncü", "dört": "dördüncü", "beş": "beşinci", "altı": "altıncı", yedi: "yedinci", sekiz: "sekizinci", dokuz: "dokuzuncu", on: "onuncu", yirmi: "yirminci", otuz: "otuzuncu", "kırk": "kırkıncı", elli: "ellinci" };
function trOrd(n, cap) {
  const w = trNum(n).split(" "); w[w.length - 1] = TR_ORD[w[w.length - 1]] || w[w.length - 1];
  const s = w.join(" ");
  return cap ? s[0].toLocaleUpperCase("tr") + s.slice(1) : s;
}
const mkCueText = (a, b) => a === b ? `${trOrd(a, 1)} soru.` : b === a + 1 ? `${trOrd(a, 1)} ve ${trOrd(b)} sorular.` : `${trOrd(a, 1)} sorudan ${trOrd(b)} soruya kadar.`;
// The cue lines and, for every line of the sequence, the questions it belongs to (s — the speaker's number)
function mkCueOf(t, key, au) {
  const m = /^l(\d+)(?:\.(\d+))?$/.exec(key || "");
  if (!t || !t.l || !m || !au || !au.lines || au.media) return null;
  const pi = +m[1], pq = mkQs(t, "l").filter(x => x.pi === pi);
  let mine = [];
  if (m[2] == null) mine = pq.filter(x => !x.q.audio);
  else { const qi = +m[2]; for (const x of pq) { if (x.qi < qi) continue; if (x.qi > qi && x.q.audio) break; mine.push(x); } }
  if (!mine.length) return null;
  const who = [...new Set(au.lines.map(l => l[0]))], ns = mine.map(x => x.n), seq = [], at = [];
  if (m[2] == null && mine.length > 1 && who.length === mine.length && mine.every(x => /konuşmacı/i.test(x.q.q))) {
    let last = null;
    au.lines.forEach(l => {
      const i = who.indexOf(l[0]), cur = { pi, ns: [mine[i].n], s: i + 1 };
      if (l[0] !== last) { seq.push([MK_VOICE, `${trOrd(i + 1, 1)} konuşmacı.`]); at.push(cur); last = l[0]; }
      seq.push([l[0], l[1]]); at.push(cur);
    });
  } else {
    const cur = { pi, ns };
    seq.push([MK_VOICE, mkCueText(ns[0], ns[ns.length - 1])]); at.push(cur);
    au.lines.forEach(l => { seq.push([l[0], l[1]]); at.push(cur); });
  }
  return { seq, at };
}
// Every cue a ticket can say (tools/audio-texts.js records them in the examiner's voice)
function mkCueTexts(t) {
  const out = new Set();
  (t.l ? t.l.parts : []).forEach((p, pi) => [["l" + pi, p.audio]].concat(p.qs.map((q, qi) => [`l${pi}.${qi}`, q.audio])).forEach(([k, au]) => {
    const c = au && mkCueOf(t, k, au); if (c) c.seq.forEach(l => { if (l[0] === MK_VOICE) out.add(l[1]); });
  }));
  return [...out];
}
// short — for the exam's top bar (the question itself is ringed on the page)
const mkLiveLabel = short => { const L = MK_LIVE; if (!L) return "";
  const n = L.ns.length > 1 ? `${L.ns[0]}–${L.ns[L.ns.length - 1]}-savol${short ? "" : "lar"}` : `${L.ns[0]}-savol`;
  return short ? (L.s ? `${L.s}-konuşmacı` : n) : `${L.pi + 1}-qism · ${L.s ? `${L.s}-konuşmacı · ${n}` : n}`; };
function mkLiveApply() {
  document.querySelectorAll(".mk-q.live").forEach(el => el.classList.remove("live"));
  document.querySelectorAll(".mk-live-l").forEach(el => { el.textContent = mkLiveLabel(el.classList.contains("mk-bar-live")) || el.dataset.d || ""; });
  if (!MK_LIVE) return;
  let first = null;
  MK_LIVE.ns.forEach(n => { const el = $("mkq-" + n); if (el) { el.classList.add("live"); first = first || el; } });
  // A question off the screen is brought into view (not while the learner is typing an answer)
  if (first && MK_LIVE.ns[0] !== MK_LIVE.seen) {
    MK_LIVE.seen = MK_LIVE.ns[0];
    const r = first.getBoundingClientRect(), a = document.activeElement;
    if ((r.bottom < 70 || r.top > innerHeight - 40) && !(a && /INPUT|TEXTAREA/.test(a.tagName))) first.scrollIntoView({ block: "center", behavior: "smooth" });
  }
}
const mkParas = s => String(s).split(/\n\n+/).map(x => `<p>${esc(x).replace(/\n/g, "<br>").replace(/\((\d+)\) ___/g, '<b class="mk-gapno">($1) ___</b>')}</p>`).join("");
/* ---------- Recorded listening: big audio and video streamed from the release "mock-media" ----------
   A part's (or question's) audio can be a recording instead of voiced lines: audio: {media: "<id>", from?, to?}
   (seconds within the file). media/index.json (tools/media.js) gives its address, type and length. It is streamed
   straight from there — the service worker leaves other sites alone, nothing goes into Cache Storage, nothing into the
   app — by one media element, emptied as soon as it stops, so the downloaded bytes are let go. No download button, no
   seeking, no speed: own controls (play, progress, time) and the same play count as the voiced dialogues. A broken
   connection resumes where it stopped (twice); a recording that never started gives the play back. */
let MEDIA_IDX = null, MEDIA_P = null, MEDIA_ERR = false, MK_MEL = null, MK_MEDIA = null;
function loadMedia() {
  if (MEDIA_IDX) return Promise.resolve(MEDIA_IDX);
  return MEDIA_P || (MEDIA_P = fetch(AUDIO_BASE + "media/index.json", { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(j => { MEDIA_ERR = false; return (MEDIA_IDX = j.items || {}); })
    // Offline: the part says so and offers to try again (no endless retrying)
    .catch(() => { MEDIA_P = null; MEDIA_ERR = true; return null; }));
}
const mkMediaSrcs = m => (m.type === "audio" && /^[a-z0-9-]+\.m4a$/.test(m.file || "") ? [AUDIO_BASE + "media/" + m.file] : []).concat(m.url ? [m.url] : []);
const mkMediaOf = au => au && au.media && MEDIA_IDX ? MEDIA_IDX[au.media] || null : null;
const mkMediaLen = (au, m) => Math.max(0, (+au.to || (m && m.dur) || 0) - (+au.from || 0));
function mkMediaHTML(key, au, n, on, left) {
  if (!MEDIA_IDX) {
    if (MEDIA_ERR) return `<div class="mk-audio"><p class="mk-nosound">Yozuvlar roʻyxati yuklanmadi — internetni tekshiring.</p><button class="btn btn-soft" data-act="mk-media-retry">Qayta urinish</button></div>`;
    loadMedia().then(() => mkRender());
    return `<div class="mk-audio"><small>Yozuv tayyorlanmoqda…</small></div>`;
  }
  const m = mkMediaOf(au), vid = m && m.type === "video", len = mkMediaLen(au, m);
  if (!m) return `<div class="mk-audio"><p class="mk-nosound">Bu qismning yozuvi hali joylanmagan.</p></div>`;
  const st = on && MK_MEDIA && MK_MEDIA.key === key ? MK_MEDIA : null, cur = st ? Math.max(0, st.last - st.from) : 0;
  return `<div class="mk-audio mk-media${on ? " on" : ""}${vid ? " vid" : ""}">
    ${vid ? `<div class="mk-vslot" data-mkv="${key}">${on ? "" : `<span>${ICON.play || ICON.speak}<small>Video «Koʻrish» tugmasi bosilganda boshlanadi</small></span>`}</div>` : ""}
    <button class="btn ${on ? "btn-soft" : "btn-grad"}" data-act="mk-play" data-k="${key}" ${on || left <= 0 || MK_PLAYING ? "disabled" : ""}>${vid ? ICON.play || ICON.speak : ICON.speak}${on ? (st && !st.started ? "Yuklanmoqda…" : vid ? "Koʻrsatilmoqda…" : "Eshitilmoqda…") : n ? (vid ? "Yana koʻrish" : "Yana tinglash") : vid ? "Koʻrish" : "Tinglash"}</button>
    <span class="mk-mprog" role="progressbar" aria-label="Yozuv" aria-valuemin="0" aria-valuemax="${Math.round(len)}" aria-valuenow="${Math.round(cur)}"><i id="mk-mp-${key}" style="width:${len ? Math.min(100, cur / len * 100).toFixed(1) : 0}%"></i></span>
    <small id="mk-mt-${key}">${on ? `${mkClock(cur)} / ${mkClock(len)}` : left > 0 ? `${mkClock(len)} · ${left} marta ${vid ? "koʻrish" : "tinglash"} mumkin` : `${vid ? "Koʻrish" : "Tinglash"} imkoniyati tugadi`}</small></div>`;
}
// The playing video stays the same element across redraws: it moves into the new page's slot (within the same task,
// so it does not pause)
function mkMediaMount() {
  const st = MK_MEDIA;
  if (!st || st.el.tagName !== "VIDEO") return;
  const slot = document.querySelector(`.mk-vslot[data-mkv="${st.key}"]`);
  if (slot && st.el.parentNode !== slot) slot.replaceChildren(st.el);
}
const mkPartAt = sec => { const one = MK && mkOneRec(mkTest(MK.id)); if (!one) return -1; let k = 0; one.forEach((a, i) => { if (sec >= (+a.from || 0)) k = i; }); return k; };
function mkMediaProg(st) {
  if (st.key === "lall") { const el = $("mk-cond-now"), k = mkPartAt(st.last); if (el && k >= 0) el.textContent = `${k + 1}-qism`; }
  const len = st.to - st.from, cur = Math.max(0, st.last - st.from), bar = $("mk-mp-" + st.key), t = $("mk-mt-" + st.key);
  if (bar) { bar.style.width = (len ? Math.min(100, cur / len * 100) : 0).toFixed(1) + "%"; bar.parentNode.setAttribute("aria-valuenow", Math.round(cur)); }
  if (t) t.textContent = `${mkClock(cur)} / ${mkClock(len)}`;
}
// done(ok): ok — the recording played (to its end or until stopped); false — it never started
function mkMediaPlay(key, au, done) {
  mkMediaStop();
  // The list of recordings first (2026-12-05: the exam's stream never asked for it — only the practice button did — and
  // every recording "failed" at once)
  if (!MEDIA_IDX && au && au.media) { loadMedia().then(() => { if (MK_PLAYING === key) { if (MEDIA_IDX) mkMediaPlay(key, au, done); else done(false); } }); return; }
  const m = mkMediaOf(au);
  if (!m) { done(false); return; }
  const vid = m.type === "video";
  if (!MK_MEL || (MK_MEL.tagName === "VIDEO") !== vid) {
    MK_MEL = document.createElement(vid ? "video" : "audio");
    MK_MEL.setAttribute("controlslist", "nodownload noplaybackrate noremoteplayback");
    MK_MEL.disableRemotePlayback = true;
    if (vid) { MK_MEL.className = "mk-video"; MK_MEL.playsInline = true; MK_MEL.setAttribute("playsinline", ""); MK_MEL.disablePictureInPicture = true; MK_MEL.setAttribute("disablepictureinpicture", ""); }
    MK_MEL.addEventListener("contextmenu", e => e.preventDefault());
  }
  const el = MK_MEL, from = +au.from || 0, st = MK_MEDIA = { key, el, done, from, to: from + mkMediaLen(au, m), last: from, tries: 0, started: false };
  if (st.to <= from) st.to = Infinity;
  const on = f => (...a) => { if (MK_MEDIA === st) f(...a); };
  el.onloadedmetadata = on(() => { if (!isFinite(st.to) && isFinite(el.duration)) st.to = el.duration; if (st.last > 0.2) try { el.currentTime = st.last; } catch (e) {} });
  el.ontimeupdate = on(() => {
    if (el.currentTime + 0.3 < st.last && st.started) return; // a resumed stream before its seek
    if (!st.started && el.currentTime > 0) { st.started = true; mkRender(); }
    st.last = el.currentTime; mkMediaProg(st);
    if (el.currentTime >= st.to - 0.05) mkMediaEnd(st, true);
  });
  el.onended = on(() => mkMediaEnd(st, true));
  // Sources (2026-12-05): an audio file from the site itself first (a phone could not reach GitHub's file server), then the
  // release; a lost connection tries each again from where it stopped. What failed is noted (the admin's error list)
  const srcs = mkMediaSrcs(m);
  el.onerror = on(() => {
    const e = el.error, why = `media ${m.file}: ${e ? e.code + " " + (e.message || "") : "?"} · ${srcs[st.tries % srcs.length].replace(/^https?:\/\/([^/]+).*$/, "$1") || "sayt"}`;
    if (st.tries++ < srcs.length * 2 - 1) setTimeout(on(() => { el.src = srcs[st.tries % srcs.length]; el.load(); el.play().catch(() => {}); }), st.tries < srcs.length ? 300 : 1500);
    else { errNote(why, "js/exam.js", ""); mkMediaEnd(st, false); }
  });
  el.src = srcs[0] + (from ? `#t=${from}` : "");
  el.preload = "auto";
  try { el.volume = mkVol(); } catch (e) {}
  mkMediaMount();
  const p = el.play();
  if (p && p.catch) p.catch(on(e => { if (e && e.name === "NotAllowedError") mkMediaEnd(st, false); }));
}
function mkMediaEnd(st, ok) {
  if (MK_MEDIA !== st) return;
  MK_MEDIA = null;
  const el = st.el;
  try { el.pause(); } catch (e) {}
  el.removeAttribute("src");
  try { el.load(); } catch (e) {}
  if (el.parentNode) el.remove();
  st.done(!!(ok && st.started), st.last);
}
function mkMediaStop() { if (MK_MEDIA) mkMediaEnd(MK_MEDIA, true); }

function mkAudioHTML(key, au) {
  const n = MK.plays[key] || 0, on = MK_PLAYING === key, pl = mkPlays(au), left = pl - n;
  if (mkCondOn() && au.once && au.media && mkOneRec(mkTest(MK.id))) { const c = MK.cond || {}, live = MK_PLAYING === "lall";
    return `<div class="mk-audio mk-aust${live ? " on" : ""}">${ICON.ear}<small>${c.done ? "Eshittirildi ✓" : live ? "Umumiy yozuv eshittirilmoqda" : "Navbatda"}</small></div>`; }
  if (mkCondOn()) return au.media && mkMediaOf(au) && mkMediaOf(au).type === "video" ? mkMediaHTML(key, au, n, on, 0) : `<div class="mk-audio mk-aust${on ? " on" : ""}">${ICON.ear}<small>${on ? `Eshittirilmoqda${pl > 1 ? ` · ${n}/${pl}-marta` : ""} <b class="mk-live-l">${MK_LIVE && MK_LIVE.key === key ? mkLiveLabel() : ""}</b>` : n >= pl ? "Eshittirildi ✓" : n ? `${n}/${pl}-marta eshittirildi` : "Navbatda"}</small></div>`;
  if (au.media) return mkMediaHTML(key, au, n, on, left);
  return `<div class="mk-audio${on ? " on" : ""}"><button class="btn ${on ? "btn-soft" : "btn-grad"}" data-act="mk-play" data-k="${key}" ${on || left <= 0 || MK_PLAYING ? "disabled" : ""}>${ICON.speak}${on ? "Eshitilmoqda…" : n ? "Yana tinglash" : "Tinglash"}</button>
    <small>${on ? `<b class="mk-live-l" data-d="Diqqat bilan tinglang">${MK_LIVE && MK_LIVE.key === key ? mkLiveLabel() : "Diqqat bilan tinglang"}</b>` : left > 0 ? `${left} marta tinglash mumkin` : "Tinglash imkoniyati tugadi"}</small>
    ${!on && !n && !canSpeak() ? `<p class="mk-nosound">Bu qurilmada turkcha ovoz topilmadi. Internetga ulaning (yozuvlar saytdan keladi) yoki Chrome brauzerida oching.</p>` : ""}</div>`;
}
function mkPartHTML(t, sec, p, pi) {
  const qs = mkQs(t, sec).filter(x => x.pi === pi), shared = p.o, letters = shared && shared.some(o => o.length > 14), tiny = shared && shared.every(o => o.length <= 2);
  // Matching (each option fits one question): a letter given to another question is marked with that question's number
  const dupOn = shared && !qs.some(x => x.q.o) && shared.length >= qs.length, used = {};
  if (dupOn) qs.forEach(x => { const v = MK.ans[sec][x.k]; if (typeof v === "number") (used[v] = used[v] || []).push(x.n); });
  const opt = (x, j, label) => { const v = MK.ans[sec][x.k], other = dupOn ? (used[j] || []).filter(n => n !== x.n) : [];
    return `<button class="opt${v === j ? " picked" : ""}${other.length ? " used" : ""}" data-act="mk-o" data-k="${x.k}" data-o="${j}" aria-pressed="${v === j}"${other.length ? ` data-u="${other[0]}"` : ""}${letters || other.length ? ` aria-label="${String.fromCharCode(65 + j)}${letters ? ": " + esc(shared[j]) : ""}${other.length ? ` (${other.join(", ")}-savolda belgilangan)` : ""}"` : ""}>${label}</button>`; };
  const live = x => sec === "l" && MK_LIVE && MK_LIVE.ns.includes(x.n) ? " live" : "";
  const q = x => {
    const num = `<span class="mk-n">${x.n}</span>`;
    if (mkKind(x) === "gap") {
      const [a, b] = x.q.q.split("___"), v = MK.ans[sec][x.k] || "";
      return `<div class="mk-q mk-gap${live(x)}" id="mkq-${x.n}">${num}<p lang="tr">${esc(a)}<input class="mk-in" data-mkk="${sec}|${x.k}" value="${esc(v)}" autocomplete="off" autocapitalize="off" spellcheck="false" lang="tr" aria-label="${x.n}-savol javobi">${esc(b || "")}</p></div>`;
    }
    const own = x.q.o, ord = own ? MK.ord[sec + x.k] || own.map((_, i) => i) : shared.map((_, i) => i);
    const v = MK.ans[sec][x.k], dup = dupOn && typeof v === "number" ? (used[v] || []).filter(n => n !== x.n) : [];
    return `<div class="mk-q${x.q.h ? " mk-ex" : ""}${live(x)}" id="mkq-${x.n}">${x.q.h ? `<p class="mk-exh">${esc(x.q.h)}</p>` : ""}${x.q.audio ? mkAudioHTML(sec + x.k, x.q.audio) : ""}<p class="mk-qt">${num}<span lang="tr">${esc(x.q.q)}</span></p>
      <div class="mk-opts${!own && (letters || tiny) ? " letters" : !own && shared ? " row" : ""}" lang="tr">${ord.map(j => opt(x, j, !own && letters ? String.fromCharCode(65 + j) : own ? esc(own[j]) : esc(shared[j]))).join("")}</div>
      ${dup.length ? `<p class="mk-dup">${String.fromCharCode(65 + v)} javobi ${dup.join(", ")}-savolda ham belgilangan</p>` : ""}</div>`;
  };
  const text = p.text || p.title ? `<article class="mk-text" lang="tr">${p.title ? `<h3>${esc(p.title)}</h3>` : ""}${p.text ? mkParas(p.text) : ""}</article>` : "";
  const right = `${p.sum ? `<article class="mk-text mk-sum"><h3>Xulosa</h3><div lang="tr">${mkParas(p.sum)}</div></article>` : ""}
    ${letters ? `<ol class="mk-legend" lang="tr">${shared.map((o, j) => `<li><b>${String.fromCharCode(65 + j)}</b>${esc(o)}</li>`).join("")}</ol>` : ""}
    <div class="mk-qs${qs.some(x => x.q.q.length > 60 && !x.q.o) ? " long" : ""}">${qs.map(q).join("")}</div>
    ${qs.some(x => mkKind(x) === "gap") ? mkChars() : ""}`;
  const split = sec === "r" && p.text && p.text.length > 500;
  return `<section class="glass pad mk-part${split ? " mk-split" : ""}">
    <h2>${esc(p.t)}</h2><p class="mk-d">${esc(p.d)}</p>
    ${p.audio ? mkAudioHTML(sec + pi, p.audio) : ""}
    ${p.map ? mkMap(p.map) : ""}
    ${split ? `<div class="mk-panes"><div class="mk-pane" tabindex="0" role="region" aria-label="Matn">${text}</div><div class="mk-qpane">${right}</div></div>` : text + right}
  </section>`;
}
// A plan for the map task: lettered buildings, paths, named landmarks (our own drawing from the test's data)
/* A map: paths (lines) or roads (bands with their names, v — written upwards), lettered buildings, named buildings
   (named — a place the text mentions that is not an answer; v — the name upwards), marks, a gate, an arrow ({x, y, t}) */
function mkMap(m) {
  const g = m.gate, marks = m.marks || [], txt = (x, y, cls, t, v, fs) => `<text class="${cls}" x="${x}" y="${y}" text-anchor="middle"${fs ? ` style="font-size:${fs}px"` : ""}${v ? ` transform="rotate(-90 ${x} ${y})" dominant-baseline="middle"` : ""}>${esc(t)}</text>`;
  const ar = m.arrow;
  // The author's own drawing of the map (m.img, 2026-12-05) when there is one; the SVG is kept as its fallback (offline)
  const svg = `<svg viewBox="0 0 ${m.w} ${m.h}" role="img" lang="tr" aria-label="Xarita: ${m.boxes.map(b => b.l).join(", ")} harfli binolar${(m.roads || []).map(r => ", " + r.t).join("")}${(m.named || []).map(r => ", " + r.t).join("")}${marks.map(k => ", " + k.t).join("")}${g ? ", " + g.t : ""}">
    <rect class="mk-mbg" width="${m.w}" height="${m.h}" rx="12"/>
    ${(m.paths || []).map(([a, b, c, d]) => `<line class="mk-mp" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`).join("")}
    ${(m.roads || []).map(r => `<rect class="mk-mroad" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/>`).join("")}
    ${(m.roads || []).map(r => txt(r.tx != null ? r.tx : r.x + r.w / 2, r.ty != null ? r.ty : r.y + r.h / 2 + (r.v ? 0 : 3), "mk-mrt", r.t, r.v, r.fs)).join("")}
    ${ar ? `<path class="mk-mar" d="M${ar.x} ${ar.y}l10-7v4h14v6h-14v4z"/>${txt(ar.x + 62, ar.y + 3.5, "mk-mrt", ar.t)}` : ""}
    ${(m.named || []).map(b => `<rect class="mk-mn" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="5"/>${txt(b.x + b.w / 2, b.y + b.h / 2 + (b.v ? 0 : 3), "mk-mnt", b.t, b.v, b.fs)}`).join("")}
    ${m.boxes.map(b => `<rect class="mk-mb" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="7"/>${txt(b.x + b.w / 2, b.y + b.h / 2 + 7, "mk-ml", b.l)}`).join("")}
    ${marks.map(k => `<circle class="mk-mk" cx="${k.x}" cy="${k.y}" r="${k.r}"/>${txt(k.x, k.y + 4, "mk-mt", k.t)}`).join("")}
    ${g ? `<rect class="mk-mg" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="7"/>${txt(g.x + g.w / 2, g.y + g.h / 2 + 4, "mk-mgt", g.t)}` : ""}
  </svg>`;
  return `<figure class="mk-map">${m.img ? `<img src="${m.img.src}" width="${m.img.w}" height="${m.img.h}" alt="${esc(m.img.alt)}" lang="tr" decoding="async" data-map="1"><template>${svg}</template>` : svg}</figure>`;
}
/* The speaking tasks' pictures: simple scenes of our own, drawn with the design's colours (they follow the dark theme) */
const pcCar = (x, y, c) => `<rect class="pc-${c}" x="${x}" y="${y - 8}" width="28" height="9" rx="3"/><rect class="pc-${c}" x="${x + 6}" y="${y - 14}" width="15" height="7" rx="2"/><circle class="pc-wheel" cx="${x + 7}" cy="${y + 1}" r="3"/><circle class="pc-wheel" cx="${x + 21}" cy="${y + 1}" r="3"/>`;
const pcTree = (x, y, r) => `<rect class="pc-trunk" x="${x - 2}" y="${y}" width="4" height="${r + 6}"/><circle class="pc-leaf" cx="${x}" cy="${y}" r="${r}"/>`;
/* A person: head with hair and a body (the new tickets' fallback scenes, 2026-12-08) */
const pcP = (x, y, sh = "shirt", r = 7) => `<rect class="pc-${sh}" x="${x - r * 1.15}" y="${y + r * 0.9}" width="${r * 2.3}" height="${r * 3}" rx="${r * 0.7}"/><circle class="pc-skin" cx="${x}" cy="${y}" r="${r}"/><path class="pc-hair" d="M${x - r} ${y} q0 -${r * 1.4} ${r} -${r * 1.4} q${r} 0 ${r} ${r * 1.4} q-${r * 0.4} -${r * 0.7} -${r} -${r * 0.8} q-${r * 0.6} ${r * 0.1} -${r} ${r * 0.8}z"/>`;
const MK_PICS = {
  sehir: ["Şehir: yüksek binalar, yol ve arabalar", () => {
    let b = "";
    [[10, 30, 34, 80, "b1"], [50, 12, 30, 98, "b2"], [86, 44, 38, 66, "b3"], [130, 22, 28, 88, "b1"], [164, 50, 28, 60, "b2"]].forEach(([x, y, w, h, c]) => {
      b += `<rect class="pc-${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`;
      for (let yy = y + 7; yy < y + h - 9; yy += 11) for (let xx = x + 5; xx <= x + w - 10; xx += 9) b += `<rect class="pc-win" x="${xx}" y="${yy}" width="5" height="6" rx="1"/>`;
    });
    return `<rect class="pc-sky" width="200" height="130"/><circle class="pc-sun" cx="178" cy="20" r="10"/>${b}<rect class="pc-road" y="110" width="200" height="20"/>${[8, 48, 88, 128, 168].map(x => `<rect class="pc-line" x="${x}" y="119" width="22" height="2" rx="1"/>`).join("")}${pcCar(26, 116, "c1")}${pcCar(122, 126, "c2")}`;
  }],
  koy: ["Köy: tepeler, küçük bir ev, ağaçlar ve çit", () => `<rect class="pc-sky" width="200" height="130"/><circle class="pc-sun" cx="30" cy="24" r="11"/>
    <ellipse class="pc-hill2" cx="150" cy="104" rx="110" ry="42"/><ellipse class="pc-hill" cx="40" cy="112" rx="112" ry="36"/><rect class="pc-grass" y="104" width="200" height="26"/>
    <polygon class="pc-path" points="94,104 106,104 122,130 78,130"/>
    <rect class="pc-wall" x="74" y="66" width="52" height="38"/><polygon class="pc-roof" points="66,68 100,42 134,68"/><rect class="pc-door" x="94" y="82" width="12" height="22" rx="1"/><rect class="pc-win2" x="80" y="74" width="10" height="9"/><rect class="pc-win2" x="110" y="74" width="10" height="9"/>
    ${pcTree(28, 82, 13)}${pcTree(52, 90, 9)}${pcTree(160, 78, 14)}
    ${[140, 148, 156, 164, 172, 180, 188].map(x => `<rect class="pc-fence" x="${x}" y="96" width="3" height="12"/>`).join("")}<rect class="pc-fence" x="138" y="99" width="54" height="2"/>`],
  calisma: ["Kütüphanede bilgisayarla ders çalışan bir genç kız", () => `<rect class="pc-room" width="200" height="130"/>
    <rect class="pc-frame" x="128" y="12" width="58" height="46" rx="2"/><rect class="pc-sky" x="132" y="16" width="50" height="38"/><circle class="pc-sun" cx="170" cy="27" r="6"/>
    <rect class="pc-shelf" x="12" y="10" width="72" height="94" rx="2"/>${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5, 6].map(i => `<rect class="pc-bk${(i + r) % 3}" x="${17 + i * 9}" y="${16 + r * 30 + (i % 2) * 3}" width="7" height="${22 - (i % 2) * 3}" rx="1"/>`).join("") + `<rect class="pc-board" x="12" y="${39 + r * 30}" width="72" height="3"/>`).join("")}
    <rect class="pc-floor" y="104" width="200" height="26"/>
    <rect class="pc-chair" x="92" y="78" width="20" height="30" rx="4"/>
    <circle class="pc-skin" cx="102" cy="55" r="9"/><path class="pc-hair" d="M93 55 q0 -12 9 -12 q10 0 10 12 q-3 -6 -10 -7 q-6 1 -9 7z"/><rect class="pc-shirt" x="90" y="65" width="24" height="24" rx="8"/>
    <rect class="pc-table" x="66" y="86" width="118" height="6" rx="2"/><rect class="pc-table" x="72" y="92" width="5" height="16"/><rect class="pc-table" x="172" y="92" width="5" height="16"/>
    <rect class="pc-lap" x="122" y="67" width="30" height="19" rx="2"/><rect class="pc-lapb" x="118" y="85" width="38" height="3" rx="1"/>
    <rect class="pc-bk0" x="160" y="80" width="18" height="5" rx="1"/><rect class="pc-bk1" x="161" y="75" width="16" height="5" rx="1"/>`],
  // Test 10 (2026-12-05): a canteen counter and a home table; a woman greeting the sunset
  lokanta: ["Lokanta: tezgâhta tepsilerde et, pilav ve salata; aşçı tabağa yemek koyup servis yapıyor", () => MK_PICS.lokanta[5](), "img/mock/10-lokanta.jpg", 580, 577, () => {
    const food = ["f1", "f2", "f3", "f4"], tray = (x, y, w, h, i) => `<rect class="pc-tray" x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5"/><rect class="pc-${food[i % 4]}" x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="2"/>`
      + [0, 1, 2].map(k => `<circle class="pc-${food[(i + 2) % 4]}" cx="${x + 8 + k * (w - 16) / 2}" cy="${y + h / 2 + (k % 2 ? 1 : -1)}" r="1.6"/>`).join("");
    return `<rect class="pc-room" width="200" height="130"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect class="pc-tile" x="${i * 20 + 1}" y="0" width="18" height="18"/><rect class="pc-tile" x="${i * 20 + 1}" y="20" width="18" height="18"/><rect class="pc-tile" x="${i * 20 + 1}" y="40" width="18" height="18"/>`).join("")}
    <circle class="pc-white" cx="92" cy="13" r="7"/><circle class="pc-white" cx="100" cy="9" r="8"/><circle class="pc-white" cx="108" cy="13" r="7"/><rect class="pc-white" x="90" y="14" width="20" height="9" rx="1"/>
    <circle class="pc-skin" cx="100" cy="31" r="9"/><rect class="pc-white" x="83" y="41" width="34" height="36" rx="10"/><rect class="pc-steel" x="98.5" y="46" width="3" height="3" rx="1.5"/><rect class="pc-steel" x="98.5" y="54" width="3" height="3" rx="1.5"/>
    <path class="pc-white" d="M114 49 l20 10 l-3 6 l-20 -10z"/><circle class="pc-skin" cx="134" cy="63" r="3.5"/><rect class="pc-steel" x="133" y="56" width="2.4" height="20" rx="1" transform="rotate(14 134 66)"/><ellipse class="pc-steel" cx="131" cy="77" rx="5" ry="2.6"/>
    <polygon class="pc-steel2" points="10,66 190,66 200,92 0,92"/>
    ${[14, 58, 102, 146].map((x, i) => tray(x, 68, 40, 10, i)).join("")}${[6, 54, 102, 150].map((x, i) => tray(x, 80, 44, 11, i + 1)).join("")}
    <rect class="pc-steel" y="92" width="200" height="38"/><rect class="pc-steel2" y="96" width="200" height="2"/><rect class="pc-steel2" y="124" width="200" height="2"/>`;
  }],
  evyemek: ["Ev sofrası: patatesli et yemeği, pilav, salata, yoğurt, ekmek ve çay", () => MK_PICS.evyemek[5](), "img/mock/10-evyemek.jpg", 580, 583, () => `<rect class="pc-cloth" width="200" height="130"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect class="pc-cloth2" x="${i * 20 + 6}" y="0" width="8" height="130"/>`).join("")}
    <circle class="pc-plate" cx="46" cy="40" r="25"/><circle class="pc-white" cx="46" cy="40" r="19"/><ellipse class="pc-f3" cx="40" cy="35" rx="9" ry="6"/><ellipse class="pc-f3" cx="52" cy="46" rx="8" ry="5"/>
    <circle class="pc-tom" cx="52" cy="32" r="4.5"/><circle class="pc-tom" cx="38" cy="47" r="4"/><circle class="pc-cuc" cx="46" cy="41" r="3.6"/><circle class="pc-cuc" cx="58" cy="40" r="3"/>
    <circle class="pc-plate" cx="152" cy="38" r="23"/><circle class="pc-white" cx="152" cy="38" r="17"/><circle class="pc-rice" cx="152" cy="38" r="12"/>${[[147, 34], [156, 33], [150, 42], [158, 40], [145, 40], [153, 37]].map(([x, y]) => `<ellipse class="pc-rice2" cx="${x}" cy="${y}" rx="1.6" ry="0.8"/>`).join("")}
    <circle class="pc-plate" cx="94" cy="88" r="32"/><circle class="pc-white" cx="94" cy="88" r="25"/><circle class="pc-stew" cx="94" cy="88" r="19"/>${[[86, 82], [95, 79], [102, 86], [90, 92], [98, 95], [84, 89], [104, 93], [93, 87]].map(([x, y]) => `<ellipse class="pc-bean" cx="${x}" cy="${y}" rx="2.6" ry="1.7"/>`).join("")}<circle class="pc-cuc" cx="99" cy="83" r="1.4"/>
    <circle class="pc-plate" cx="160" cy="98" r="19"/><circle class="pc-yog" cx="160" cy="98" r="13"/>${[[156, 95], [163, 94], [159, 101], [165, 100], [154, 100]].map(([x, y]) => `<circle class="pc-cuc" cx="${x}" cy="${y}" r="1.1"/>`).join("")}
    <rect class="pc-steel" x="134" y="66" width="2.6" height="24" rx="1.2"/><ellipse class="pc-steel" cx="135.3" cy="64" rx="3.4" ry="5"/><rect class="pc-steel" x="16" y="78" width="2.6" height="30" rx="1.2"/><rect class="pc-steel" x="14.6" y="72" width="5.4" height="8" rx="1.4"/>`],
  mutlu: ["Gün batımında çiçekli bir çayırda kollarını iki yana açmış, hasır şapkalı bir kadın; uzakta tepeler", () => MK_PICS.mutlu[5](), "img/mock/10-mutlu.jpg", 900, 440, () => `<rect class="pc-dusk1" width="200" height="130"/><rect class="pc-dusk2" y="40" width="200" height="90"/><rect class="pc-dusk3" y="68" width="200" height="62"/>
    <circle class="pc-glow" cx="124" cy="86" r="38"/><circle class="pc-sun" cx="124" cy="86" r="22"/>
    <polygon class="pc-mtn" points="0,98 30,80 62,92 96,74 132,90 168,76 200,88 200,130 0,130"/><ellipse class="pc-mtn2" cx="70" cy="132" rx="150" ry="22"/>
    <path class="pc-arm" d="M57 82 L43 60 M67 82 L81 60"/><circle class="pc-skin" cx="43" cy="59" r="2"/><circle class="pc-skin" cx="81" cy="59" r="2"/>
    <polygon class="pc-white" points="56,92 68,92 78,118 46,118"/><rect class="pc-shirt2" x="55.5" y="78" width="13" height="16" rx="4"/>
    <circle class="pc-hair" cx="62" cy="72" r="5.5"/><path class="pc-hair" d="M58 74 q4 8 8 0z"/>
    <ellipse class="pc-straw" cx="62" cy="67.5" rx="12" ry="2.8"/><ellipse class="pc-straw" cx="62" cy="65" rx="5.5" ry="4.2"/><rect class="pc-band" x="56.6" y="65.4" width="10.8" height="1.6"/>`],
  // Ticket b2 (2026-12-06): a team hugging, an archer, someone alone on the steps at sunset — the author's own photos
  takim: ["Sarı formalı genç kız futbolcular sahada birbirine sarılmış; takım ruhu", () => MK_PICS.takim[5](), "img/mock/b2-takim.jpg", 580, 374, () => `<rect class="pc-leaf" width="200" height="130"/><rect class="pc-grass" y="70" width="200" height="60"/>
    ${[22, 62, 102, 142].map((x, i) => `<rect class="pc-f2" x="${x}" y="60" width="38" height="58" rx="10"/><circle class="pc-hair" cx="${x + 19}" cy="46" r="13"/><path class="pc-hair" d="M${x + 15} 50 q4 22 8 0z"/><rect class="pc-hair" x="${x + 15}" y="84" width="8" height="14" rx="2"/>`).join("")}
    <path class="pc-arm" d="M44 72 L120 70 M84 76 L160 74"/>`],
  okcu: ["Beyaz şapkalı bir kadın okçu yayını germiş, renkli hedef tahtasına nişan alıyor", () => MK_PICS.okcu[5](), "img/mock/b2-okcu.jpg", 580, 374, () => `<rect class="pc-leaf" width="200" height="130"/><rect class="pc-grass" y="74" width="200" height="56"/>
    <rect class="pc-white" x="138" y="22" width="52" height="66" rx="2"/><circle class="pc-b1" cx="164" cy="55" r="22"/><circle class="pc-tom" cx="164" cy="55" r="14"/><circle class="pc-sun" cx="164" cy="55" r="7"/>
    <rect class="pc-trunk" x="146" y="88" width="3" height="20"/><rect class="pc-trunk" x="179" y="88" width="3" height="20"/>
    <rect class="pc-shirt2" x="36" y="56" width="24" height="44" rx="8"/><circle class="pc-skin" cx="48" cy="44" r="10"/><ellipse class="pc-white" cx="50" cy="35" rx="12" ry="4"/><path class="pc-hair" d="M40 46 q-6 22 2 34 q2 -16 0 -34z"/>
    <path class="pc-arm" d="M56 64 L96 60 M54 70 L78 64"/><path class="pc-tom" d="M96 30 q14 30 0 60 l-2 -1 q12 -29 0 -58z"/><rect class="pc-steel" x="70" y="59.4" width="62" height="1.6"/>`],
  umutsuz: ["Gün batımında taş merdivenlerde tek başına oturan, başını kollarına gömmüş üzgün bir genç", () => MK_PICS.umutsuz[5](), "img/mock/b2-umutsuz.jpg", 900, 279, () => `<rect class="pc-dusk1" width="200" height="130"/><rect class="pc-dusk2" y="44" width="200" height="86"/><rect class="pc-dusk3" y="70" width="200" height="60"/>
    <circle class="pc-glow" cx="52" cy="84" r="30"/><circle class="pc-sun" cx="52" cy="84" r="12"/><rect class="pc-mtn" y="88" width="200" height="42"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect class="pc-mtn2" x="${96 + i * 10}" y="${76 - i * 8}" width="${104 - i * 10}" height="${54 + i * 8}"/>`).join("")}
    <circle class="pc-hair" cx="112" cy="60" r="8"/><path class="pc-hair" d="M104 64 q14 -4 18 10 l4 22 l-20 0 q-6 -16 -2 -32z"/><path class="pc-hair" d="M106 96 l-12 6 l2 4 l20 -4z"/>`],
  // Ticket b3 (2026-12-06): a classroom, an online lesson, greetings in many languages — the author's own pictures
  sinif: ["Sınıfta öğretmen akıllı tahtanın önünde ders anlatıyor, öğrenciler sıralarda oturup dinliyor", () => MK_PICS.sinif[5](), "img/mock/b3-sinif.jpg", 580, 376, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-floor" y="96" width="200" height="34"/>
    <rect class="pc-frame" x="60" y="12" width="80" height="48" rx="2"/><rect class="pc-win" x="64" y="16" width="72" height="40"/>
    <circle class="pc-skin" cx="150" cy="40" r="7"/><rect class="pc-shirt2" x="143" y="48" width="14" height="30" rx="4"/>
    ${[[30, 92], [70, 96], [110, 92], [50, 112], [95, 114], [140, 110]].map(([x, y]) => `<rect class="pc-table" x="${x - 14}" y="${y}" width="28" height="5"/><circle class="pc-hair" cx="${x}" cy="${y - 10}" r="7"/><rect class="pc-shirt" x="${x - 8}" y="${y - 4}" width="16" height="10" rx="3"/>`).join("")}`],
  online: ["Evde bir öğrenci bilgisayar ekranından çevrim içi derse katılıyor; ekranda diğer öğrencilerin yüzleri var", () => MK_PICS.online[5](), "img/mock/b3-online.jpg", 580, 376, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-table" y="96" width="200" height="34"/>
    <rect class="pc-frame" x="20" y="8" width="120" height="80" rx="3"/><rect class="pc-white" x="24" y="12" width="112" height="72"/>
    ${[0, 1, 2].flatMap(r => [0, 1, 2].map(c => `<rect class="pc-win2" x="${28 + c * 36}" y="${16 + r * 22}" width="32" height="19"/><circle class="pc-skin" cx="${44 + c * 36}" cy="${24 + r * 22}" r="5"/>`)).join("")}
    <circle class="pc-hair" cx="164" cy="62" r="16"/><rect class="pc-tom" x="146" y="76" width="40" height="40" rx="10"/><rect class="pc-b1" x="40" y="92" width="40" height="8" rx="1"/>`],
  diller: ["Farklı dillerde selamlaşmaların yazılı olduğu renkli konuşma balonları: Hello, Hola, Bonjour, Ciao, Hallo…", () => MK_PICS.diller[5](), "img/mock/b3-diller.jpg", 900, 403, () => `<rect class="pc-sky" width="200" height="130"/>
    ${[[100, 60, 30, "pc-c1"], [52, 40, 20, "pc-tom"], [150, 40, 20, "pc-leaf"], [60, 90, 18, "pc-b1"], [140, 90, 18, "pc-sun"], [100, 104, 16, "pc-c2"], [24, 70, 14, "pc-b2"], [178, 72, 14, "pc-f2"]].map(([x, y, r, c]) => `<ellipse class="${c}" cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r}"/><path class="${c}" d="M${x - 4} ${y + r - 2} l-6 10 l12 -8z"/><rect class="pc-white" x="${x - r * 0.7}" y="${y - 2}" width="${r * 1.4}" height="4" rx="2"/>`).join("")}`],
  // Ticket b4 (2026-12-06): a printed book, a tablet, friends on a summit at sunset — the author's own pictures
  kitap: ["Kütüphanede kitap raflarının önünde basılı bir kitap okuyan genç bir adam", () => MK_PICS.kitap[5](), "img/mock/b4-kitap.jpg", 580, 380, () => `<rect class="pc-room" width="200" height="130"/>
    ${[0, 1, 2, 3].map(r => `<rect class="pc-shelf" x="0" y="${8 + r * 28}" width="200" height="3"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(c => `<rect class="pc-bk${(r + c) % 3}" x="${6 + c * 16}" y="${-12 + r * 28}" width="10" height="20"/>`).join("")}`).join("")}
    <circle class="pc-hair" cx="96" cy="42" r="16"/><circle class="pc-skin" cx="96" cy="50" r="13"/><rect class="pc-shirt2" x="66" y="66" width="60" height="64" rx="16"/>
    <polygon class="pc-white" points="74,92 98,86 122,92 122,108 98,102 74,108"/><rect class="pc-b1" x="96.5" y="86" width="3" height="18"/>`],
  tablet: ["Kütüphanede elindeki tabletten dijital kitap okuyan genç bir kadın", () => MK_PICS.tablet[5](), "img/mock/b4-tablet.jpg", 580, 380, () => `<rect class="pc-wall" width="200" height="130"/>
    ${[0, 1, 2].map(r => `<rect class="pc-shelf" x="140" y="${20 + r * 30}" width="60" height="3"/>${[0, 1, 2, 3].map(c => `<rect class="pc-bk${(r + c) % 3}" x="${144 + c * 14}" y="${2 + r * 30}" width="9" height="18"/>`).join("")}`).join("")}
    <path class="pc-hair" d="M78 30 q20 -20 40 0 l6 50 l-52 0z"/><circle class="pc-skin" cx="98" cy="44" r="13"/><rect class="pc-shirt" x="66" y="70" width="64" height="60" rx="18"/>
    <rect class="pc-frame" x="62" y="84" width="34" height="26" rx="3" transform="rotate(-14 79 97)"/><rect class="pc-win" x="65" y="87" width="28" height="20" transform="rotate(-14 79 97)"/>`],
  zirve: ["Gün batımında dağın zirvesinde vadiyi izleyen sırt çantalı dört genç", () => MK_PICS.zirve[5](), "img/mock/b4-zirve.jpg", 900, 289, () => `<rect class="pc-dusk1" width="200" height="130"/><rect class="pc-dusk2" y="38" width="200" height="92"/>
    <circle class="pc-glow" cx="120" cy="58" r="26"/><circle class="pc-sun" cx="120" cy="58" r="10"/>
    <polygon class="pc-mtn" points="0,74 30,62 64,72 100,58 140,70 176,60 200,66 200,130 0,130"/><polygon class="pc-mtn2" points="0,100 60,92 120,98 200,90 200,130 0,130"/>
    ${[56, 84, 112, 140].map((x, i) => `<circle class="pc-hair" cx="${x}" cy="${66 + (i % 2)}" r="6"/><rect class="pc-shirt${i % 2 ? "2" : ""}" x="${x - 9}" y="${72 + (i % 2)}" width="18" height="30" rx="5"/><rect class="pc-b${i % 3 + 1}" x="${x - 7}" y="${76 + (i % 2)}" width="14" height="16" rx="3"/>`).join("")}`],
  // Tickets b5–b10 (2026-12-08): the author's AI pictures; our own scenes stay as their fallback
  muzegezi: ["Müzede bir rehber, eski bir vazoyu ve heykeli öğrenci grubuna anlatıyor; öğrenciler not alıyor", () => MK_PICS.muzegezi[5](), "img/mock/b5-muzegezi.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-floor" y="100" width="200" height="30"/>
    <rect class="pc-frame" x="14" y="16" width="44" height="34" rx="2"/><rect class="pc-sky" x="18" y="20" width="36" height="26"/><polygon class="pc-mtn" points="18,46 30,32 40,40 48,30 54,46"/>
    <rect class="pc-white" x="70" y="76" width="26" height="26"/><path class="pc-roof" d="M76 76 q-6 -14 7 -22 q13 8 7 22z"/><rect class="pc-white" x="150" y="80" width="26" height="22"/><circle class="pc-steel" cx="163" cy="56" r="8"/><rect class="pc-steel" x="156" y="62" width="14" height="18" rx="4"/>
    ${pcP(118, 50, "shirt2", 8)}${[[24, 86], [44, 90], [104, 92], [132, 94]].map(([x, y]) => pcP(x, y, "shirt", 6)).join("")}`],
  sinifders: ["Sınıfta öğrenciler sıralarında oturmuş, sessizce kitaplarından ders çalışıyor; önde yeşil tahta", () => MK_PICS.sinifders[5](), "img/mock/b5-sinifders.jpg", 900, 600, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-floor" y="100" width="200" height="30"/>
    <rect class="pc-frame" x="50" y="10" width="100" height="40" rx="2"/><rect class="pc-leaf" x="54" y="14" width="92" height="32"/><rect class="pc-white" x="62" y="22" width="40" height="2"/><rect class="pc-white" x="62" y="30" width="56" height="2"/>
    ${[[34, 76], [100, 76], [166, 76], [64, 100], [136, 100]].map(([x, y], i) => `${pcP(x, y - 14, "shirt", 6)}<rect class="pc-table" x="${x - 18}" y="${y + 4}" width="36" height="5"/><rect class="pc-bk${i % 3}" x="${x - 8}" y="${y}" width="16" height="4"/>`).join("")}`],
  mezuniyet: ["Mezuniyet töreninde cüppeli öğrenciler keplerini havaya atıyor; arkada aileleri alkışlıyor", () => MK_PICS.mezuniyet[5](), "img/mock/b5-mezuniyet.jpg", 900, 506, () => `<rect class="pc-sky" width="200" height="130"/><rect class="pc-grass" y="96" width="200" height="34"/>
    ${[24, 176].map(x => pcP(x, 84, "shirt2", 6)).join("")}
    ${[54, 84, 114, 144].map((x, i) => `<rect class="pc-hair" x="${x - 10}" y="72" width="20" height="40" rx="6"/><circle class="pc-skin" cx="${x}" cy="62" r="8"/><path class="pc-arm" d="M${x - 6} 76 L${x - 12} 52 M${x + 6} 76 L${x + 12} 52"/><polygon class="pc-hair" points="${x - 14},${24 + i * 4} ${x},${18 + i * 4} ${x + 14},${24 + i * 4} ${x},${30 + i * 4}"/><rect class="pc-sun" x="${x + 9}" y="${24 + i * 4}" width="2" height="10"/>`).join("")}`],
  robotgarson: ["Bir kafede tepsilerle masaya ilerleyen servis robotu; masada oturan müşteriler", () => MK_PICS.robotgarson[5](), "img/mock/b6-robotgarson.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-floor" y="98" width="200" height="32"/>
    <rect class="pc-steel" x="54" y="30" width="30" height="24" rx="8"/><rect class="pc-win" x="59" y="36" width="20" height="10" rx="4"/><circle class="pc-sun" cx="65" cy="41" r="2"/><circle class="pc-sun" cx="73" cy="41" r="2"/>
    <rect class="pc-steel2" x="58" y="54" width="22" height="46" rx="4"/>${[60, 76].map(y => `<rect class="pc-white" x="52" y="${y}" width="34" height="3" rx="1"/><circle class="pc-white" cx="62" cy="${y - 3}" r="3"/><circle class="pc-tom" cx="76" cy="${y - 3}" r="3"/>`).join("")}<rect class="pc-wheel" x="56" y="100" width="26" height="6" rx="3"/>
    <rect class="pc-table" x="118" y="80" width="64" height="5"/><rect class="pc-table" x="148" y="85" width="4" height="20"/>${pcP(126, 58, "shirt", 7)}${pcP(174, 58, "shirt2", 7)}`],
  insangarson: ["Gülümseyen bir garson masadaki müşterilere kahvelerini getirip onlarla sohbet ediyor", () => MK_PICS.insangarson[5](), "img/mock/b6-insangarson.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-floor" y="98" width="200" height="32"/>
    <rect class="pc-frame" x="14" y="12" width="40" height="30" rx="2"/><rect class="pc-sky" x="18" y="16" width="32" height="22"/>
    ${pcP(70, 38, "white", 9)}<rect class="pc-hair" x="61" y="52" width="18" height="6"/><path class="pc-arm" d="M78 54 L98 60"/><rect class="pc-tray" x="92" y="58" width="22" height="3"/><rect class="pc-white" x="96" y="51" width="6" height="7"/><rect class="pc-white" x="104" y="51" width="6" height="7"/>
    <rect class="pc-table" x="104" y="80" width="80" height="5"/><rect class="pc-table" x="142" y="85" width="4" height="20"/>${pcP(118, 58, "shirt2", 7)}${pcP(170, 58, "shirt", 7)}`],
  yzdoktor: ["Bir doktor bilgisayar ekranında yapay zekânın işaretlediği bir röntgen görüntüsünü inceliyor", () => MK_PICS.yzdoktor[5](), "img/mock/b6-yzdoktor.jpg", 900, 506, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-table" y="96" width="200" height="34"/>
    <rect class="pc-frame" x="84" y="14" width="104" height="72" rx="3"/><rect class="pc-wheel" x="88" y="18" width="96" height="64"/>
    <ellipse class="pc-white" cx="136" cy="50" rx="26" ry="28"/>${[0, 1, 2, 3].map(i => `<path class="pc-arm" d="M118 ${36 + i * 8} q18 6 36 0"/>`).join("")}<circle class="pc-tom" cx="146" cy="44" r="7"/><rect class="pc-frame" x="130" y="86" width="12" height="10"/>
    ${pcP(44, 40, "white", 12)}`],
  evofis: ["Evinde rahat kıyafetlerle dizüstü bilgisayarda çalışan bir kadın; kucağında bir kedi", () => MK_PICS.evofis[5](), "img/mock/b7-evofis.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-floor" y="104" width="200" height="26"/>
    <rect class="pc-frame" x="128" y="12" width="56" height="44" rx="2"/><rect class="pc-sky" x="132" y="16" width="48" height="36"/>
    <rect class="pc-b2" x="20" y="68" width="110" height="40" rx="10"/><rect class="pc-b2" x="16" y="56" width="20" height="52" rx="8"/>
    ${pcP(74, 42, "shirt2", 10)}<rect class="pc-lap" x="88" y="62" width="30" height="20" rx="2"/><rect class="pc-lapb" x="84" y="82" width="38" height="3" rx="1"/>
    <ellipse class="pc-steel" cx="66" cy="84" rx="12" ry="7"/><circle class="pc-steel" cx="56" cy="78" r="6"/><path class="pc-steel" d="M52 74 l1 -6 l3 4z M58 73 l3 -5 l1 6z"/>`],
  acikofis: ["Kalabalık bir açık ofiste çalışanlar bir masanın etrafında toplantı yapıyor", () => MK_PICS.acikofis[5](), "img/mock/b7-acikofis.jpg", 900, 600, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-floor" y="100" width="200" height="30"/>
    <rect class="pc-frame" x="66" y="8" width="68" height="34" rx="2"/><rect class="pc-white" x="70" y="12" width="60" height="26"/><rect class="pc-b1" x="76" y="26" width="8" height="8"/><rect class="pc-b2" x="88" y="20" width="8" height="14"/><rect class="pc-tom" x="100" y="16" width="8" height="18"/>
    ${[[34, 58], [66, 52], [100, 50], [134, 52], [166, 58]].map(([x, y], i) => pcP(x, y, i % 2 ? "shirt2" : "shirt", 7)).join("")}<rect class="pc-table" x="18" y="84" width="164" height="7" rx="2"/>${[44, 92, 140].map(x => `<rect class="pc-lap" x="${x}" y="76" width="16" height="9" rx="1"/>`).join("")}`],
  akillisera: ["Serada elindeki tabletle sensörlerden gelen sıcaklık ve nem bilgilerini kontrol eden genç bir teknisyen", () => MK_PICS.akillisera[5](), "img/mock/b7-akillisera.jpg", 900, 506, () => `<rect class="pc-sky" width="200" height="130"/>${[0, 1, 2, 3, 4].map(i => `<rect class="pc-white" x="${i * 44}" y="0" width="2" height="130"/>`).join("")}<rect class="pc-path" y="104" width="200" height="26"/>
    ${[18, 46, 150, 178].map(x => `${pcTree(x, 84, 9)}<rect class="pc-steel" x="${x + 6}" y="86" width="3" height="16"/><circle class="pc-tom" cx="${x + 7.5}" cy="85" r="2"/>`).join("")}
    ${pcP(98, 44, "leaf", 10)}<rect class="pc-frame" x="104" y="62" width="24" height="18" rx="2"/><rect class="pc-win" x="107" y="65" width="18" height="12"/><rect class="pc-sun" x="109" y="68" width="6" height="2"/><rect class="pc-tom" x="109" y="72" width="10" height="2"/>`],
  ailetelefon: ["Akşam yemeği masasında her aile üyesi kendi telefonuna bakıyor; kimse konuşmuyor", () => MK_PICS.ailetelefon[5](), "img/mock/b8-ailetelefon.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-cloth" y="78" width="200" height="52"/>
    <circle class="pc-glow" cx="100" cy="14" r="10"/>${[30, 80, 130, 176].map((x, i) => `${pcP(x, 44 + (i % 2) * 4, i % 2 ? "shirt" : "shirt2", 8)}<rect class="pc-wheel" x="${x - 5}" y="${66 + (i % 2) * 4}" width="10" height="14" rx="2"/><rect class="pc-win" x="${x - 4}" y="${67 + (i % 2) * 4}" width="8" height="10"/>`).join("")}
    ${[54, 104, 154].map(x => `<ellipse class="pc-plate" cx="${x}" cy="104" rx="16" ry="6"/><ellipse class="pc-stew" cx="${x}" cy="103" rx="9" ry="3"/>`).join("")}`],
  ailesohbet: ["Aynı aile, telefonsuz bir sofrada gülerek sohbet ediyor ve birbirine bakıyor", () => MK_PICS.ailesohbet[5](), "img/mock/b8-ailesohbet.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-cloth" y="78" width="200" height="52"/>
    <circle class="pc-glow" cx="100" cy="14" r="10"/>${[30, 80, 130, 176].map((x, i) => pcP(x, 44 + (i % 2) * 4, i % 2 ? "shirt" : "shirt2", 8)).join("")}<path class="pc-arm" d="M38 66 L56 74 M172 66 L154 74"/>
    ${[54, 104, 154].map(x => `<ellipse class="pc-plate" cx="${x}" cy="104" rx="16" ry="6"/><ellipse class="pc-rice" cx="${x}" cy="103" rx="9" ry="3"/>`).join("")}<ellipse class="pc-tom" cx="80" cy="120" rx="10" ry="4"/><ellipse class="pc-cuc" cx="128" cy="120" rx="10" ry="4"/>`],
  geceekran: ["Gece karanlık odada yatakta uzanmış, yorgun yüzü telefon ışığıyla aydınlanan bir genç", () => MK_PICS.geceekran[5](), "img/mock/b8-geceekran.jpg", 900, 506, () => `<rect class="pc-road" width="200" height="130"/><rect class="pc-frame" x="140" y="12" width="44" height="36" rx="2"/><rect class="pc-wheel" x="144" y="16" width="36" height="28"/><circle class="pc-white" cx="170" cy="26" r="5"/>
    <rect class="pc-table" x="10" y="78" width="180" height="34" rx="6"/><rect class="pc-b2" x="10" y="72" width="180" height="16" rx="6"/><rect class="pc-white" x="18" y="62" width="40" height="16" rx="6"/>
    <circle class="pc-glow" cx="80" cy="62" r="30"/><circle class="pc-skin" cx="62" cy="62" r="10"/><path class="pc-hair" d="M52 60 q2 -14 14 -12 q-8 4 -6 12z"/><rect class="pc-shirt" x="70" y="62" width="70" height="14" rx="7"/>
    <rect class="pc-wheel" x="84" y="48" width="12" height="18" rx="2" transform="rotate(-18 90 57)"/><rect class="pc-win" x="85.5" y="49.5" width="9" height="13" transform="rotate(-18 90 57)"/>`],
  labdeney: ["Laboratuvarda beyaz önlüklü, gözlüklü öğrenciler renkli sıvılarla dolu deney tüpleriyle çalışıyor", () => MK_PICS.labdeney[5](), "img/mock/b9-labdeney.jpg", 900, 600, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-steel" y="88" width="200" height="42"/>
    <rect class="pc-shelf" x="120" y="16" width="70" height="3"/>${["tom", "leaf", "b1", "sun", "c2"].map((c, i) => `<rect class="pc-white" x="${126 + i * 12}" y="2" width="7" height="14" rx="2"/><rect class="pc-${c}" x="${126 + i * 12}" y="9" width="7" height="7" rx="2"/>`).join("")}
    ${[[52, 50], [104, 52]].map(([x, y]) => `${pcP(x, y, "white", 9)}<rect class="pc-steel2" x="${x - 7}" y="${y - 2}" width="14" height="3" rx="1.5"/>`).join("")}
    ${[[70, "tom"], [80, "leaf"], [90, "b1"], [140, "sun"], [152, "c2"]].map(([x, c]) => `<rect class="pc-white" x="${x}" y="66" width="7" height="22" rx="3"/><rect class="pc-${c}" x="${x}" y="76" width="7" height="12" rx="3"/>`).join("")}`],
  dogagozlem: ["Bahçede bir çocuk elindeki büyüteçle yaprağın üzerindeki bir böceği inceliyor", () => MK_PICS.dogagozlem[5](), "img/mock/b9-dogagozlem.jpg", 900, 600, () => `<rect class="pc-sky" width="200" height="130"/><circle class="pc-sun" cx="176" cy="20" r="11"/><rect class="pc-grass" y="88" width="200" height="42"/>
    ${pcTree(28, 52, 18)}${pcTree(178, 62, 14)}
    <ellipse class="pc-leaf" cx="128" cy="96" rx="22" ry="9"/><ellipse class="pc-tom" cx="130" cy="94" rx="4" ry="3"/><circle class="pc-wheel" cx="130" cy="92" r="1.2"/>
    ${pcP(86, 58, "shirt2", 9)}<path class="pc-arm" d="M94 74 L112 86"/><circle class="pc-win" cx="120" cy="90" r="9"/><circle class="pc-steel2" cx="120" cy="90" r="6"/><rect class="pc-trunk" x="104" y="83" width="9" height="3" transform="rotate(35 108 85)"/>`],
  mucit: ["Garajı atölyeye dönüştürmüş genç bir kız; masasında kablolar, aletler ve yarım kalmış bir robot", () => MK_PICS.mucit[5](), "img/mock/b9-mucit.jpg", 900, 506, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-floor" y="104" width="200" height="26"/>
    <rect class="pc-board" x="10" y="12" width="70" height="44" rx="2"/>${[[18, 20], [34, 22], [50, 18], [64, 24]].map(([x, y]) => `<rect class="pc-steel" x="${x}" y="${y}" width="4" height="22" rx="1"/>`).join("")}
    ${pcP(56, 58, "shirt", 10)}<rect class="pc-table" x="20" y="88" width="170" height="6" rx="2"/>
    <rect class="pc-steel" x="122" y="54" width="28" height="22" rx="6"/><circle class="pc-sun" cx="131" cy="64" r="3"/><circle class="pc-sun" cx="141" cy="64" r="3"/><rect class="pc-steel2" x="126" y="76" width="20" height="12" rx="3"/><rect class="pc-tom" x="150" y="83" width="12" height="2" rx="1"/><rect class="pc-b1" x="162" y="80" width="18" height="8" rx="2"/>`],
  trafiksikisik: ["Gri, dumanlı bir havada trafikte sıkışıp kalmış onlarca araba", () => MK_PICS.trafiksikisik[5](), "img/mock/b10-trafiksikisik.jpg", 900, 600, () => `<rect class="pc-steel2" width="200" height="130"/>${[[6, 20, 30, 70], [40, 6, 26, 84], [150, 14, 30, 76], [182, 30, 18, 60]].map(([x, y, w, h]) => `<rect class="pc-steel" x="${x}" y="${y}" width="${w}" height="${h}"/>`).join("")}
    <rect class="pc-road" y="80" width="200" height="50"/>${[[4, 96, "c1"], [38, 96, "c2"], [72, 96, "c1"], [106, 96, "c2"], [140, 96, "c1"], [174, 96, "c2"], [20, 120, "c2"], [56, 120, "c1"], [92, 120, "c2"], [128, 120, "c1"], [164, 120, "c2"]].map(([x, y, c]) => pcCar(x, y, c)).join("")}
    ${[30, 90, 150].map(x => `<circle class="pc-white" cx="${x}" cy="72" r="12" fill-opacity=".55"/>`).join("")}`],
  bisikletyolu: ["Ağaçlarla çevrili geniş bir bisiklet yolunda bisikletle ilerleyen ve yürüyen insanlar", () => MK_PICS.bisikletyolu[5](), "img/mock/b10-bisikletyolu.jpg", 900, 600, () => `<rect class="pc-sky" width="200" height="130"/><circle class="pc-sun" cx="30" cy="20" r="10"/><rect class="pc-grass" y="70" width="200" height="60"/>
    <polygon class="pc-path" points="80,70 120,70 170,130 30,130"/>${pcTree(20, 60, 14)}${pcTree(54, 66, 10)}${pcTree(150, 64, 11)}${pcTree(184, 58, 14)}
    ${[[92, 86, 6], [118, 106, 8]].map(([x, y, r]) => `<circle class="pc-wheel" cx="${x - r * 1.4}" cy="${y + r * 2.6}" r="${r}"/><circle class="pc-path" cx="${x - r * 1.4}" cy="${y + r * 2.6}" r="${r - 2}"/><circle class="pc-wheel" cx="${x + r * 1.4}" cy="${y + r * 2.6}" r="${r}"/><circle class="pc-path" cx="${x + r * 1.4}" cy="${y + r * 2.6}" r="${r - 2}"/>${pcP(x, y - r, r > 7 ? "shirt2" : "shirt", r * 0.8)}`).join("")}${pcP(66, 96, "shirt", 5)}`],
  plastiksahil: ["Plastik şişeler ve poşetlerle dolu bir sahil; eldivenli gönüllüler çöpleri topluyor, bir martı çöplerin arasında", () => MK_PICS.plastiksahil[5](), "img/mock/b10-plastiksahil.jpg", 900, 506, () => `<rect class="pc-sky" width="200" height="130"/><rect class="pc-b1" y="50" width="200" height="30"/><rect class="pc-path" y="78" width="200" height="52"/>
    ${[[20, 104, "c2"], [44, 118, "white"], [70, 100, "tom"], [112, 120, "c1"], [140, 102, "white"], [172, 116, "sun"], [92, 110, "b2"]].map(([x, y, c], i) => `<rect class="pc-${c}" x="${x}" y="${y}" width="${i % 2 ? 12 : 6}" height="${i % 2 ? 7 : 14}" rx="2" transform="rotate(${i * 28} ${x} ${y})"/>`).join("")}
    ${pcP(56, 64, "shirt", 7)}${pcP(150, 62, "shirt2", 7)}<rect class="pc-wheel" x="160" y="82" width="12" height="16" rx="3"/>
    <ellipse class="pc-white" cx="118" cy="94" rx="7" ry="4"/><circle class="pc-white" cx="124" cy="90" r="3"/><polygon class="pc-sun" points="127,90 131,91 127,92"/>`],
  // Ticket 11 (2026-12-09): the author's photos
  eczane: ["Modern bir eczane: beyaz önlüklü eczacı, raflardaki ilaç kutularının önünde bir müşteriye bilgi veriyor", () => MK_PICS.eczane[5](), "img/mock/b11-eczane.jpg", 900, 600, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-floor" y="104" width="200" height="26"/>
    ${[18, 44, 70].map(y => `<rect class="pc-shelf" x="10" y="${y}" width="180" height="4"/>${[16, 38, 60, 82, 104, 126, 148, 170].map((x, i) => `<rect class="pc-${["white", "b1", "tom", "cuc", "white", "sun", "b2", "white"][(i + y) % 8]}" x="${x}" y="${y - 14}" width="14" height="14" rx="2"/>`).join("")}`).join("")}
    <rect class="pc-white" x="40" y="84" width="120" height="22" rx="3"/>${pcP(70, 60, "shirt2", 8)}${pcP(134, 64, "shirt", 8)}`],
  aktar: ["Geleneksel bir aktar: çuvallarda kurutulmuş bitkiler, baharatlar ve bitki çayları; yaşlı aktar bir müşteri için terazide bitki tartıyor", () => MK_PICS.aktar[5](), "img/mock/b11-aktar.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-floor" y="100" width="200" height="30"/>
    <rect class="pc-shelf" x="10" y="20" width="180" height="4"/>${[14, 40, 66, 92, 118, 144, 170].map((x, i) => `<rect class="pc-${["straw", "f1", "cuc", "f2", "stew", "leaf", "straw"][i]}" x="${x}" y="6" width="18" height="14" rx="3"/>`).join("")}
    ${[16, 56, 96, 136].map((x, i) => `<path class="pc-straw" d="M${x} 112 q-4 -26 6 -34 h28 q10 8 6 34 z"/><ellipse class="pc-${["f1", "cuc", "f4", "f2"][i]}" cx="${x + 20}" cy="80" rx="15" ry="5"/>`).join("")}
    ${pcP(178, 56, "shirt", 8)}`],
  akillisaat: ["Parkta koşu yapan genç bir kadın durmuş, bileğindeki akıllı saatte nabzına ve adım sayısına bakıyor", () => MK_PICS.akillisaat[5](), "img/mock/b11-akillisaat.jpg", 900, 506, () => `<rect class="pc-sky" width="200" height="130"/><circle class="pc-sun" cx="168" cy="20" r="11"/><rect class="pc-grass" y="74" width="200" height="56"/>
    <polygon class="pc-path" points="70,74 120,74 190,130 0,130"/>${pcTree(18, 60, 14)}${pcTree(50, 66, 9)}${pcTree(160, 62, 12)}${pcTree(190, 58, 10)}
    ${pcP(96, 64, "shirt2", 9)}<rect class="pc-band" x="108" y="78" width="9" height="7" rx="2"/><rect class="pc-white" x="122" y="44" width="44" height="26" rx="5"/><circle class="pc-tom" cx="132" cy="57" r="5"/>${[[142, 52, 10], [148, 48, 14], [154, 54, 6], [160, 50, 10]].map(([x, y, h]) => `<rect class="pc-tom" x="${x}" y="${y}" width="3" height="${h}" rx="1"/>`).join("")}`],
  // Ticket 12 (2026-12-09): the author's photos
  evantrenman: ["Evinin salonunda yere serdiği bir matın üzerinde, dizüstü bilgisayardaki egzersiz videosunu izleyerek spor yapan genç bir adam", () => MK_PICS.evantrenman[5](), "img/mock/b12-evantrenman.jpg", 900, 600, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-floor" y="96" width="200" height="34"/><rect class="pc-win" x="14" y="14" width="44" height="40" rx="3"/>
    <rect class="pc-table" x="130" y="70" width="56" height="6"/><rect class="pc-lap" x="140" y="48" width="36" height="22" rx="2"/><rect class="pc-lapb" x="144" y="52" width="28" height="14"/>
    <rect class="pc-cuc" x="40" y="104" width="80" height="8" rx="3"/>${pcP(80, 56, "shirt", 9)}`],
  sporsalonu: ["Kalabalık bir spor salonunda bir antrenör, ağırlık kaldıran bir kadına hareketi doğru yapması için yardım ediyor", () => MK_PICS.sporsalonu[5](), "img/mock/b12-sporsalonu.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-floor" y="96" width="200" height="34"/>
    ${[20, 160].map(x => `<rect class="pc-steel" x="${x}" y="40" width="6" height="56"/><rect class="pc-steel2" x="${x - 6}" y="60" width="18" height="6"/>`).join("")}
    <rect class="pc-steel" x="62" y="52" width="60" height="4"/><circle class="pc-wheel" cx="60" cy="54" r="8"/><circle class="pc-wheel" cx="124" cy="54" r="8"/>${pcP(92, 52, "shirt2", 8)}${pcP(140, 50, "shirt", 8)}`],
  kalabalikyalniz: ["Kalabalık bir kafede arkadaş grupları gülerek sohbet ederken köşedeki bir masada tek başına oturup telefonuna bakan genç bir kadın", () => MK_PICS.kalabalikyalniz[5](), "img/mock/b12-kalabalikyalniz.jpg", 900, 506, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-floor" y="92" width="200" height="38"/>
    ${[[30, 80], [90, 84]].map(([x, y]) => `<rect class="pc-table" x="${x - 18}" y="${y}" width="36" height="6"/>${pcP(x - 12, y - 26, "shirt", 6)}${pcP(x + 12, y - 26, "shirt2", 6)}`).join("")}
    <rect class="pc-table" x="150" y="88" width="30" height="6"/>${pcP(164, 62, "shirt2", 7)}<rect class="pc-lapb" x="170" y="76" width="5" height="8" rx="1"/>`],
  // Ticket 13 (2026-12-09): the author's photos; drawings stay as the fallback
  kahvehane: ["Geleneksel bir kahvehanede ince belli bardaklarda çay içip tavla oynayan ve sohbet eden yaşlı adamlar", () => MK_PICS.kahvehane[5](), "img/mock/b13-kahvehane.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-floor" y="96" width="200" height="34"/><rect class="pc-win" x="140" y="12" width="46" height="40" rx="3"/>
    <rect class="pc-table" x="50" y="78" width="100" height="6"/><rect class="pc-board" x="78" y="70" width="44" height="8" rx="1"/>${pcP(40, 52, "shirt", 8)}${pcP(160, 52, "shirt2", 8)}
    ${[66, 134].map(x => `<rect class="pc-white" x="${x}" y="66" width="5" height="12" rx="1"/>`).join("")}`],
  modernkafe: ["Modern bir kafede dizüstü bilgisayarlarıyla çalışan ve telefonlarına bakan gençler", () => MK_PICS.modernkafe[5](), "img/mock/b13-modernkafe.jpg", 900, 600, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-floor" y="96" width="200" height="34"/>
    ${[[50, 80], [140, 80]].map(([x, y]) => `<rect class="pc-table" x="${x - 26}" y="${y}" width="52" height="6"/><rect class="pc-lap" x="${x - 12}" y="${y - 16}" width="24" height="16" rx="2"/><rect class="pc-lapb" x="${x - 9}" y="${y - 13}" width="18" height="10"/>${pcP(x + 30, y - 28, "shirt2", 7)}`).join("")}`],
  ebru: ["Yaşlı bir ebru ustası suyun üzerindeki renkli boyalarla desen yaparken genç bir kadın onu dikkatle izliyor", () => MK_PICS.ebru[5](), "img/mock/b13-ebru.jpg", 900, 506, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-table" x="40" y="80" width="120" height="8"/>
    <rect class="pc-steel2" x="60" y="68" width="80" height="12" rx="2"/>${[[72, "f1"], [88, "sky"], [104, "tom"], [120, "f2"]].map(([x, c]) => `<circle class="pc-${c}" cx="${x}" cy="74" r="4"/>`).join("")}
    ${pcP(46, 44, "shirt", 8)}${pcP(156, 46, "shirt2", 8)}`],
  // Ticket 14 (2026-12-09): the author's photos; drawings stay as the fallback
  trenyolu: ["Bir tren vagonunda kitap okuyan bir genç kız, bardaktan çay içen yaşlı bir adam ve pencereden yeşil tepelere bakıp gülümseyen bir genç", () => MK_PICS.trenyolu[5](), "img/mock/b14-trenyolu.jpg", 900, 600, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-frame" x="30" y="14" width="140" height="56" rx="6"/><rect class="pc-sky" x="34" y="18" width="132" height="48"/>
    <ellipse class="pc-hill2" cx="80" cy="70" rx="70" ry="22"/><ellipse class="pc-hill" cx="150" cy="72" rx="60" ry="18"/><rect class="pc-floor" y="100" width="200" height="30"/>${pcP(60, 74, "shirt", 8)}${pcP(140, 74, "shirt2", 8)}`],
  havalimani: ["Kalabalık bir havalimanında bavullarıyla uzun bir kuyrukta bekleyen yorgun yolcular", () => MK_PICS.havalimani[5](), "img/mock/b14-havalimani.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-win" x="10" y="10" width="180" height="40" rx="3"/><rect class="pc-floor" y="96" width="200" height="34"/>
    ${[30, 62, 94, 126, 158].map((x, i) => pcP(x, 62, i % 2 ? "shirt2" : "shirt", 7) + `<rect class="pc-steel2" x="${x + 8}" y="86" width="10" height="14" rx="2"/>`).join("")}`],
  teleskop: ["Gece açık havada teleskopla gökyüzüne bakan çocuklar ve onlara yıldızları gösteren bir öğretmen", () => MK_PICS.teleskop[5](), "img/mock/b14-teleskop.jpg", 900, 506, () => `<rect class="pc-board" width="200" height="130"/>${[[20, 14], [60, 30], [100, 10], [150, 24], [180, 40], [40, 48]].map(([x, y]) => `<circle class="pc-white" cx="${x}" cy="${y}" r="1.6"/>`).join("")}
    <rect class="pc-grass" y="100" width="200" height="30"/><rect class="pc-steel2" x="88" y="56" width="34" height="8" rx="3" transform="rotate(-25 105 60)"/><rect class="pc-steel2" x="102" y="62" width="3" height="38"/>${pcP(80, 70, "shirt", 7)}${pcP(140, 62, "shirt2", 9)}${pcP(166, 74, "shirt", 6)}`],
  // Ticket 15 (2026-12-09): the author's photos; drawings stay as the fallback
  semtpazari: ["Kalabalık bir semt pazarında renkli meyve ve sebze tezgâhları, satıcılar ve alışveriş yapan insanlar", () => MK_PICS.semtpazari[5](), "img/mock/b15-semtpazari.jpg", 900, 600, () => `<rect class="pc-sky" width="200" height="130"/><rect class="pc-floor" y="96" width="200" height="34"/>
    ${[20, 110].map(x => `<polygon class="pc-roof" points="${x},40 ${x + 70},40 ${x + 62},28 ${x + 8},28"/><rect class="pc-table" x="${x}" y="70" width="70" height="8"/>${[0, 1, 2, 3, 4].map(i => `<circle class="pc-${["tom", "f1", "f2", "tom", "f1"][i]}" cx="${x + 10 + i * 12}" cy="65" r="5"/>`).join("")}`).join("")}${pcP(55, 46, "shirt", 7)}${pcP(145, 46, "shirt2", 7)}${pcP(100, 78, "shirt", 8)}`],
  kargo: ["Evinin kapısında kargo görevlisinden kutularını teslim alırken telefonundan siparişini kontrol eden bir kadın", () => MK_PICS.kargo[5](), "img/mock/b15-kargo.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-door" x="40" y="20" width="44" height="90" rx="2"/><rect class="pc-floor" y="110" width="200" height="20"/>
    ${[[110, 92, 30], [140, 96, 26], [124, 74, 22]].map(([x, y, w]) => `<rect class="pc-board" x="${x}" y="${y}" width="${w}" height="${w * 0.6}" rx="2"/>`).join("")}${pcP(92, 52, "shirt2", 8)}`],
  israf: ["Büyük bir davetten sonra masalarda kalan yarı dolu tabaklar ve yemekleri çöp torbasına döken bir görevli", () => MK_PICS.israf[5](), "img/mock/b15-israf.jpg", 900, 506, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-floor" y="100" width="200" height="30"/><rect class="pc-table" x="20" y="76" width="120" height="8"/>
    ${[34, 58, 82, 106, 128].map((x, i) => `<ellipse class="pc-white" cx="${x}" cy="72" rx="9" ry="4"/><circle class="pc-${i % 2 ? "tom" : "f2"}" cx="${x}" cy="70" r="3"/>`).join("")}<rect class="pc-steel2" x="160" y="80" width="22" height="30" rx="4"/>${pcP(170, 46, "shirt", 8)}`],
  // Ticket 16 (2026-12-09): the author's photos; drawings stay as the fallback
  yurtodasi: ["Ranzalar ve küçük çalışma masaları olan düzenli bir yurt odasında biri masada bilgisayarla ders çalışan, diğeri üst ranzada kitap okuyan iki öğrenci", () => MK_PICS.yurtodasi[5](), "img/mock/b16-yurtodasi.jpg", 900, 600, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-floor" y="104" width="200" height="26"/>
    <rect class="pc-shelf" x="14" y="20" width="60" height="84" rx="2"/><rect class="pc-board" x="14" y="58" width="60" height="4"/><rect class="pc-table" x="110" y="74" width="74" height="6"/><rect class="pc-lap" x="134" y="58" width="24" height="16" rx="2"/>${pcP(44, 30, "shirt", 6)}${pcP(148, 48, "shirt2", 7)}`],
  ogrencievi: ["Birlikte kiraladıkları evin mutfağında yemek pişirip gülüşen genç arkadaşlar", () => MK_PICS.ogrencievi[5](), "img/mock/b16-ogrencievi.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-floor" y="100" width="200" height="30"/><rect class="pc-table" x="40" y="76" width="120" height="8"/>
    <rect class="pc-steel2" x="86" y="64" width="28" height="12" rx="3"/>${pcP(50, 46, "shirt", 8)}${pcP(100, 40, "shirt2", 8)}${pcP(150, 46, "shirt", 8)}`],
  uykusuz: ["Gece yarısından sonra karanlık odasında yatağında telefonuna bakan bir genç", () => MK_PICS.uykusuz[5](), "img/mock/b16-uykusuz.jpg", 900, 506, () => `<rect class="pc-board" width="200" height="130"/><rect class="pc-wall" x="30" y="70" width="140" height="30" rx="6"/><rect class="pc-white" x="40" y="62" width="40" height="14" rx="6"/>
    ${pcP(64, 56, "shirt2", 8)}<rect class="pc-sky" x="84" y="54" width="10" height="16" rx="2"/><rect class="pc-frame" x="160" y="20" width="26" height="14" rx="3"/>`],
  // Ticket 17 (2026-12-09): the author's photos; drawings stay as the fallback
  yuzyuze: ["Parkta bir bankta oturup gülerek yüz yüze sohbet eden arkadaşlar", () => MK_PICS.yuzyuze[5](), "img/mock/b17-yuzyuze.jpg", 900, 600, () => `<rect class="pc-sky" width="200" height="130"/><rect class="pc-grass" y="96" width="200" height="34"/>${pcTree(26, 60, 16)}${pcTree(176, 56, 18)}
    <rect class="pc-table" x="50" y="84" width="100" height="6"/>${pcP(70, 56, "shirt", 8)}${pcP(100, 54, "shirt2", 8)}${pcP(130, 56, "shirt", 8)}`],
  goruntulu: ["Evde tabletten büyükanne ve büyükbabasıyla görüntülü konuşan bir aile", () => MK_PICS.goruntulu[5](), "img/mock/b17-goruntulu.jpg", 900, 600, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-floor" y="104" width="200" height="26"/>
    <rect class="pc-frame" x="80" y="40" width="48" height="36" rx="4"/><rect class="pc-sky" x="84" y="44" width="40" height="28" rx="2"/>${pcP(96, 54, "shirt2", 4)}${pcP(112, 54, "shirt", 4)}${pcP(48, 58, "shirt", 8)}${pcP(160, 60, "shirt2", 7)}`],
  mutfakusta: ["Bir restoran mutfağında taze sebzelerle çırağına yemek yapmayı gösteren bir aşçı", () => MK_PICS.mutfakusta[5](), "img/mock/b17-mutfakusta.jpg", 900, 506, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-table" x="20" y="80" width="160" height="8"/>
    ${[40, 56, 72, 88].map((x, i) => `<circle class="pc-${["tom", "f2", "f1", "tom"][i]}" cx="${x}" cy="75" r="5"/>`).join("")}<rect class="pc-steel2" x="120" y="66" width="30" height="14" rx="3"/>${pcP(70, 44, "white", 9)}${pcP(150, 48, "shirt", 8)}`],
  // Ticket 18 (2026-12-09): the author's photos; drawings stay as the fallback
  fidandikim: ["Bir tepede kürek ve eldivenlerle fidan diken genç gönüllüler", () => MK_PICS.fidandikim[5](), "img/mock/b18-fidandikim.jpg", 900, 600, () => `<rect class="pc-sky" width="200" height="130"/><rect class="pc-grass" y="88" width="200" height="42"/>${pcTree(40, 80, 6)}${pcTree(150, 82, 5)}
    ${pcP(70, 58, "shirt", 8)}${pcP(110, 56, "shirt2", 8)}<rect class="pc-trunk" x="128" y="62" width="3" height="34"/>${pcP(170, 60, "shirt", 7)}`],
  avm: ["Bir alışveriş merkezinde elleri torbalarla dolu gezen gençler", () => MK_PICS.avm[5](), "img/mock/b18-avm.jpg", 900, 600, () => `<rect class="pc-wall" width="200" height="130"/><rect class="pc-floor" y="104" width="200" height="26"/>
    <rect class="pc-frame" x="14" y="20" width="60" height="50" rx="3"/><rect class="pc-frame" x="126" y="20" width="60" height="50" rx="3"/>${pcP(80, 60, "shirt2", 8)}${pcP(118, 58, "shirt", 8)}
    <rect class="pc-tom" x="62" y="86" width="12" height="14" rx="2"/><rect class="pc-f1" x="132" y="84" width="12" height="14" rx="2"/>`],
  depremcanta: ["Evin salonunda su, el feneri ve ilk yardım malzemeleriyle deprem çantası hazırlayan bir aile", () => MK_PICS.depremcanta[5](), "img/mock/b18-depremcanta.jpg", 900, 506, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-floor" y="104" width="200" height="26"/><rect class="pc-table" x="50" y="84" width="100" height="6"/>
    ${[66, 80, 94].map(x => `<rect class="pc-sky" x="${x}" y="68" width="8" height="16" rx="2"/>`).join("")}<rect class="pc-tom" x="112" y="70" width="22" height="14" rx="3"/><rect class="pc-white" x="120" y="74" width="6" height="6"/>${pcP(36, 52, "shirt", 9)}${pcP(166, 54, "shirt2", 9)}${pcP(100, 40, "shirt", 6)}`],
  // Ticket 19 (2026-12-09): the author's photos; drawings stay as the fallback
  agaclisokak: ["İki yanı ağaçlarla dolu, gölgeli bir sokakta yürüyen ve bankta oturan insanlar", () => MK_PICS.agaclisokak[5](), "img/mock/b19-agaclisokak.jpg", 900, 600, () => `<rect class="pc-sky" width="200" height="130"/><rect class="pc-floor" y="96" width="200" height="34"/>${pcTree(20, 50, 18)}${pcTree(64, 46, 18)}${pcTree(140, 46, 18)}${pcTree(184, 50, 18)}
    <rect class="pc-table" x="80" y="92" width="40" height="5"/>${pcP(90, 72, "shirt", 7)}${pcP(112, 72, "shirt2", 7)}${pcP(160, 74, "shirt", 7)}`],
  betonsokak: ["Ağacı olmayan, güneşin yakıcı olduğu beton bir caddede sıcaktan kaçan insanlar", () => MK_PICS.betonsokak[5](), "img/mock/b19-betonsokak.jpg", 900, 600, () => `<rect class="pc-sky" width="200" height="130"/><circle class="pc-f2" cx="170" cy="22" r="14"/><rect class="pc-steel2" x="10" y="30" width="44" height="70"/><rect class="pc-steel" x="146" y="44" width="44" height="56"/>
    <rect class="pc-tray" y="100" width="200" height="30"/>${pcP(84, 74, "shirt2", 7)}${pcP(116, 76, "shirt", 7)}`],
  barinak: ["Bir hayvan barınağında küçük bir köpeği sahiplenen mutlu bir aile", () => MK_PICS.barinak[5](), "img/mock/b19-barinak.jpg", 900, 506, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-floor" y="104" width="200" height="26"/>
    ${[14, 34, 54].map(x => `<rect class="pc-steel2" x="${x}" y="40" width="3" height="64"/>`).join("")}<rect class="pc-steel" x="10" y="40" width="50" height="3"/>${pcP(96, 50, "shirt", 9)}${pcP(140, 52, "shirt2", 9)}${pcP(118, 70, "shirt", 6)}
    <ellipse class="pc-f1" cx="118" cy="98" rx="10" ry="6"/><circle class="pc-f1" cx="128" cy="92" r="5"/>`],
  // Ticket 20 (2026-12-09): the author's photos; drawings stay as the fallback
  cadirkamp: ["Ormanda bir göl kenarında çadır kurup ateş başında sohbet eden gençler", () => MK_PICS.cadirkamp[5](), "img/mock/b20-cadirkamp.jpg", 900, 600, () => `<rect class="pc-sky" width="200" height="130"/><rect class="pc-grass" y="86" width="200" height="44"/>${pcTree(18, 50, 16)}${pcTree(180, 48, 18)}
    <path class="pc-f3" d="M40 100 L66 64 L92 100 Z"/><circle class="pc-f1" cx="120" cy="104" r="6"/>${pcP(108, 78, "shirt", 7)}${pcP(140, 80, "shirt2", 7)}`],
  otel: ["Lüks bir otelin havuz başında şezlonglarda dinlenen bir aile", () => MK_PICS.otel[5](), "img/mock/b20-otel.jpg", 900, 600, () => `<rect class="pc-sky" width="200" height="130"/><rect class="pc-wall" x="120" y="16" width="70" height="70"/><rect class="pc-tile" y="86" width="200" height="44"/>
    <rect class="pc-sky" x="20" y="96" width="90" height="22" rx="6"/>${pcP(140, 76, "shirt", 7)}${pcP(168, 78, "shirt2", 7)}<rect class="pc-white" x="128" y="104" width="54" height="6" rx="3"/>`],
  robotkodlama: ["Bir sınıfta öğretmen eşliğinde küçük robotlara kartlarla komut veren çocuklar", () => MK_PICS.robotkodlama[5](), "img/mock/b20-robotkodlama.jpg", 900, 506, () => `<rect class="pc-room" width="200" height="130"/><rect class="pc-board" x="30" y="10" width="140" height="34" rx="3"/><rect class="pc-table" x="30" y="88" width="140" height="8"/>
    <rect class="pc-steel" x="70" y="74" width="14" height="12" rx="3"/><rect class="pc-steel2" x="110" y="74" width="14" height="12" rx="3"/>${pcP(56, 60, "shirt", 7)}${pcP(100, 58, "shirt2", 7)}${pcP(146, 60, "shirt", 7)}${pcP(176, 48, "white", 9)}`]
};
// [label, drawing, photo?, width, height]: a photo (the author's own, 2026-12-05) is shown when there is one; if it cannot be
// loaded (offline, not cached yet) the drawing takes its place
const mkPicSvg = k => { const p = MK_PICS[k]; return `<svg viewBox="0 0 200 130" role="img" lang="tr" aria-label="${esc(p[0])}">${p[1]()}</svg>`; };
const mkPic = (k, i, n) => { const p = MK_PICS[k]; return p ? `<figure class="mk-pic">${p[2] ? `<img src="${p[2]}" width="${p[3]}" height="${p[4]}" alt="${esc(p[0])}" lang="tr" decoding="async" data-pic="${k}">` : mkPicSvg(k)}${n > 1 ? `<figcaption>${i + 1}-rasm</figcaption>` : ""}</figure>` : ""; };
document.addEventListener("error", e => {
  const im = e.target; if (!im || im.tagName !== "IMG" || !im.dataset) return;
  if (im.dataset.pic && MK_PICS[im.dataset.pic]) im.outerHTML = mkPicSvg(im.dataset.pic);
  else if (im.dataset.map && im.nextElementSibling && im.nextElementSibling.tagName === "TEMPLATE") { const t = im.nextElementSibling; im.replaceWith(t.content.cloneNode(true)); t.remove(); }
}, true);
// Turkish letters a phone keyboard may not have at hand: they go into the field typed in last
const mkChars = () => `<div class="mk-chars" lang="tr" aria-label="Turkcha harflar">${["ç", "ğ", "ı", "İ", "ö", "ş", "ü"].map(c => `<button data-act="mk-ch" data-c="${c}">${c}</button>`).join("")}</div>`;
function mkTaskHTML(tk, t) {
  const v = MK.ans.w[tk.id] || "", wc = mkWords(v);
  return `<section class="glass pad mk-part">
    <h2>${esc(tk.t)}</h2><p class="mk-d">${esc(tk.d)}</p>
    ${tk.ctx && t.w.ctx ? `<article class="mk-text mk-situ" lang="tr">${mkParas(t.w.ctx)}</article>` : ""}
    <article class="mk-text mk-task" lang="tr">${mkParas(tk.tr)}</article>
    <textarea class="mk-write" data-mkw="${tk.id}" lang="tr" spellcheck="false" autocapitalize="sentences" rows="10" aria-label="${esc(tk.t)} — matningiz" placeholder="Shu yerga turkcha yozing…">${esc(v)}</textarea>
    <div class="mk-wc"><span id="mk-wc-${tk.id.replace(".", "-")}" class="${wc ? MK_WCST[mkWc(tk, v).status][0] : ""}">${wc} soʻz</span><small><span id="mk-cc-${tk.id.replace(".", "-")}">${v.length}</span> belgi · talab: ${tk.min}–${tk.max} soʻz · meʼyor ${mkWc(tk, "").range}</small></div>
    ${MK.pi === 0 ? `<p class="mk-privacy">${ICON.lock}<span>Oʻz ismingiz, telefon raqami va manzilingizni yozmang — faqat topshiriqdagi maʼlumotlar.</span></p>` : ""}
    ${mkChars()}
    ${MK.ai ? mkOcrHTML(tk) : ""}
  </section>`;
}

/* ---------- Speaking ---------- */
function mkSpClock() {
  const sp = MK.sp; if (!sp.until) return "—";
  return mkClock((sp.until - Date.now()) / 1000);
}
function mkSpeakHTML(t) {
  const turns = mkTurns(t), sp = MK.sp;
  if (sp.st === "fin") return mkSpFinHTML(turns);
  const x = turns[sp.i], q = x.q, st = MK.strict;
  const cues = q.cues ? `<ul class="mk-cues" lang="tr">${q.cues.map(c => `<li>${esc(c)}</li>`).join("")}</ul>` : "";
  const pc = q.pro ? `<div class="mk-pc" lang="tr"><div><b>Lehte</b><ul>${q.pro.map(c => `<li>${esc(c)}</li>`).join("")}</ul></div><div><b>Aleyhte</b><ul>${q.con.map(c => `<li>${esc(c)}</li>`).join("")}</ul></div></div>` : "";
  const clock = (cls, ico, label) => `<div class="mk-stage ${cls}">${ico ? `<span class="mk-rec" aria-hidden="true">${ico}</span>` : ""}<small>${label}</small><b class="mk-big" id="mk-sp-time">${mkSpClock()}</b></div>`;
  let act;
  if (sp.st === "ready") act = `<p class="muted">Savol oʻqib eshittiriladi, keyin tayyorlanish (${x.prep} s) va gapirish (${x.talk} s) vaqti oʻzi boshlanadi.</p><button class="btn btn-grad btn-block" data-act="mk-sp-go">${ICON.play}${sp.i || MK.ans.s[0] ? "Davom etish" : "Boshlash"}</button>`;
  else if (sp.st === "read") act = `<div class="mk-stage read"><span class="mk-rec" aria-hidden="true">${ICON.ear}</span><small>Savol oʻqilmoqda…</small><b class="mk-big">${x.prep} + ${x.talk} s</b></div>`;
  else if (sp.st === "prep") act = clock("", "", "Tayyorlaning") + (st ? `<p class="muted mk-auto">Gapirish vaqti oʻzi boshlanadi</p>` : `<button class="btn btn-soft btn-block" data-act="mk-sp-talk">${ICON.mic}Tayyorman — gapirishni boshlash</button>`);
  else if (sp.st === "talk") act = `${clock("talk", ICON.mic, "Gapiring")}
    ${MK.ai ? `<div class="mk-lvl" id="mk-lvl" aria-hidden="true">${"<i></i>".repeat(9)}</div><p class="muted mk-lvl-note">Javobingiz yozilmoqda — uni AI imtihonchi tinglaydi.</p><p class="mk-nosound" id="mk-mic-warn" hidden>Ovozingiz eshitilmayapti. Mikrofon yopilmaganini va ilovaga ruxsat berilganini tekshiring — jim javob 0 ball oladi.</p>` : ""}
    <p class="mk-heard${MK.ai && !MK_MIC ? " sr" : ""}" id="mk-heard" lang="tr" aria-live="polite">${esc((MK_MIC && (MK_MIC.text + " " + MK_MIC.part).trim()) || "") || '<span class="muted">Eshitilgan soʻzlar shu yerda chiqadi…</span>'}</p>
    ${st ? `<p class="muted mk-auto">Vaqt tugagach mikrofon oʻzi oʻchadi</p>` : `<button class="btn btn-grad btn-block" data-act="mk-sp-stop">${ICON.check}Tugatdim</button>`}`;
  else act = `<div class="mk-stage"><small>Javob saqlanmoqda…</small></div>`;
  return `<section class="glass pad mk-part mk-speak">
    <h2>${esc(x.p.t)}</h2><p class="mk-d">${esc(x.p.d)}</p>
    <ol class="mk-spdots" aria-label="${sp.i + 1}/${turns.length}-savol">${turns.map((_, i) => `<li class="${i < sp.i ? "done" : i === sp.i ? "now" : ""}"></li>`).join("")}</ol>
    ${x.p.pics ? `<div class="mk-pics${x.p.pics.length > 1 ? " two" : ""}">${x.p.pics.map((k, i, a) => mkPic(k, i, a.length)).join("")}</div>` : ""}
    <div class="mk-prompt"><p class="mk-qt" lang="tr"><b class="mk-qn">${sp.i + 1}.</b> ${esc(q.q)}</p>${cues}${pc}</div>
    ${act}
  </section>`;
}
// All turns answered: what was heard, the learner's own recordings; the answers are graded once confirmed
function mkSpFinHTML(turns) {
  const row = (x, i) => {
    const a = MK.ans.s[i], r = MK.ai ? (MK.as || {})[i] : null, said = r && r.said != null ? r.said : a && a.text;
    return `<li><span><b>${i + 1}-savol</b><small>${r && r.busy ? "AI imtihonchi tinglayapti…" : said ? `${mkWords(said)} soʻz eshitildi` : a ? "Javob yozildi" : "Javob yoʻq"}</small></span>${mkRecAudio(i)}</li>`;
  };
  return `<section class="glass pad mk-part mk-speak mk-spfin">
    <span class="mk-intro-ico ${mkSk("s").c}-t">${ICON.check}</span>
    <h2>Gapirish yakunlandi</h2>
    <p class="muted">${turns.length} ta savolga javob yozildi. Tasdiqlaganingizdan soʻng javoblar baholanadi${MK.ai ? " — AI imtihonchi odatda 15–30 soniyada tekshiradi" : ""}.</p>
    <ol class="mk-splist">${turns.map(row).join("")}</ol>
    <button class="btn btn-grad btn-block" data-act="mk-end" data-n="0">${ICON.check}Tasdiqlayman — natijani olish</button>
  </section>`;
}
function mkSpTick(now) {
  const sp = MK.sp;
  if (sp.st === "read") { if (now >= sp.rd) mkSpPrep(); return; }
  if (sp.st !== "prep" && sp.st !== "talk") return;
  const el = $("mk-sp-time"), bar = $("mk-time"), c = mkSpClock();
  if (el) el.textContent = c;
  if (bar) bar.textContent = c;
  if (now >= sp.until) { if (sp.st === "prep") mkSpTalk(); else mkSpStop(); }
}
// What the examiner reads: the question, and a picture task's three questions with it
const mkReadOf = x => [x.q.q].concat(x.q.cues || []);
// The question is read aloud (MK_READ_MS a character — a voice that never reports its end does not hold the turn)
let MK_SP_N = 0, MK_READ_MS = 90;
function mkSpGo() {
  const i = MK.sp.i, x = mkTurns(mkTest(MK.id))[i], run = ++MK_SP_N;
  ttsCancel();
  const lines = mkReadOf(x);
  MK.sp.st = "read"; MK.sp.until = 0; MK.sp.rd = Date.now() + (MK_READ_MS ? 2500 + lines.join(" ").length * MK_READ_MS + (lines.length - 1) * 900 : 0);
  mkSave(); mkRender();
  if (!MK_READ_MS) return;
  speakSeq(lines.map(tr => [MK_VOICE, tr]), () => { if (run === MK_SP_N && MK && MK.sp.i === i && MK.sp.st === "read") setTimeout(() => { if (run === MK_SP_N && MK.sp.st === "read") mkSpPrep(); }, 400); }, { rate: 1 });
}
function mkSpPrep() {
  const x = mkTurns(mkTest(MK.id))[MK.sp.i];
  MK_SP_N++; ttsCancel();
  if (x.prep > 0) { MK.sp.st = "prep"; MK.sp.until = Date.now() + x.prep * 1000; mkSave(); mkRender(); }
  else mkSpTalk();
}
/* As in the real exam a bell tells the learner the recording starts (always heard — the «sound effects» setting does
   not silence it); the microphone opens once it has rung, so the bell is not in the answer */
let MK_BELL_MS = 750;
function mkSpTalk() {
  const x = mkTurns(mkTest(MK.id))[MK.sp.i], i = MK.sp.i, run = ++MK_SP_N;
  ttsCancel();
  MK.sp.st = "talk"; MK.sp.until = Date.now() + MK_BELL_MS + x.talk * 1000;
  beep("bell", true);
  mkRender();
  setTimeout(() => {
    if (run !== MK_SP_N || !MK || MK.sp.i !== i || MK.sp.st !== "talk") return;
    // With the examiner the recording is the answer: speech recognition only where it cannot take the microphone away
    if (MK.ai) { mkRecStart(i, true); if (!mkRecRisk()) mkMicStart(); }
    else { mkMicStart(); if (mkRecWanted() && !MK_RECOFF) mkRecStart(i); }
  }, MK_BELL_MS);
}
function mkSpStop() {
  const i = MK.sp.i;
  if (MK.sp.st !== "talk") return;
  MK.sp.st = "wait"; MK.sp.until = 0;
  mkRecStop();
  mkRender();
  mkMicStop(text => { MK.ans.s[i] = { text }; mkSpNext(i); });
}
// The next turn starts by itself while the exam page is open; after the last one — the confirmation
function mkSpNext(i) {
  if (!MK || MK.sp.i !== i || MK.phase !== "run") return;
  const last = i + 1 >= mkTurns(mkTest(MK.id)).length;
  MK.sp = last ? { i, st: "fin" } : { i: i + 1, st: "ready" };
  mkSave();
  if (!last && location.hash === "#mock-" + MK.id && !document.hidden) mkSpGo(); else mkRender();
}
/* A long answer: the recognizer is started again whenever it stops (browsers end it after a pause; the app's phone
   recognizer gives one sentence at a time) until the speaking time is over; what is heard adds up */
function mkMicStart() {
  mkMicStop();
  if (!SR) return;
  const rec = { on: true, text: "", part: "", done: null };
  MK_MIC = rec;
  const run = () => {
    if (!rec.on || !SR) return;
    let r; try { r = new SR(); } catch (e) { rec.on = false; return; }
    rec.r = r;
    r.lang = "tr-TR"; r.interimResults = true; r.continuous = true; r.maxAlternatives = 1;
    r.onresult = ev => {
      let fin = "", part = "";
      for (let k = ev.resultIndex || 0; k < ev.results.length; k++) { const res = ev.results[k], s = res[0] && res[0].transcript; if (!s) continue; if (res.isFinal) fin += " " + s; else part += " " + s; }
      if (fin) rec.text = (rec.text + fin).trim();
      rec.part = part.trim();
      const el = $("mk-heard"); if (el) el.textContent = (rec.text + " " + rec.part).trim();
    };
    r.onerror = ev => {
      if (ev.error === "not-allowed" || ev.error === "service-not-allowed") { rec.on = false; toast("Mikrofonga ruxsat berilmagan"); }
      else if (ev.error === "network") toast("Nutqni tanish uchun internet kerak");
      // The recording holds the microphone: speech recognition comes first, the recording is given up
      else if (ev.error === "audio-capture" && MK_REC) { mkRecStop(true); MK_RECOFF = true; toast("Ovoz yozish nutqni tanishga xalal berdi — u oʻchirildi"); }
    };
    r.onend = () => {
      if (rec.part) { rec.text = (rec.text + " " + rec.part).trim(); rec.part = ""; }
      if (rec.on) setTimeout(run, 200); else if (rec.done) { const d = rec.done; rec.done = null; d(rec.text); }
    };
    try { r.start(); } catch (e) { rec.on = false; }
  };
  // Right after the question was read aloud: a moment for the audio to let go (srStart's SR_QUIET)
  const gap = SR_QUIET - (Date.now() - SND_T);
  if (gap > 0) setTimeout(run, gap); else run();
}
// Stops listening; done(text) gets everything heard once the recognizer has handed over its last words
function mkMicStop(done) {
  const rec = MK_MIC;
  if (!rec) { if (done) done(""); return; }
  MK_MIC = null; rec.on = false;
  if (done) { rec.done = done; setTimeout(() => { if (rec.done) { rec.done = null; done((rec.text + " " + rec.part).trim()); } }, 1500); }
  try { if (rec.r) rec.r.stop(); } catch (e) {}
}

/* The learner's own voice, to listen to after answering: MediaRecorder next to speech recognition (kept for the session
   only — a reload forgets it). Where the two may fight over the microphone (Android, the app) it is off unless chosen. */
const mkRecAble = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
const mkRecRisk = () => IS_NATIVE || /Android/i.test(navigator.userAgent || "");
const mkRecWanted = () => mkRecAble() && (S.mkRec !== undefined ? !!S.mkRec : !mkRecRisk());
function mkRecStart(i, ai) {
  mkRecStop(true);
  const rec = { i, stop: false, ai: !!ai };
  MK_REC = rec;
  navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
    rec.stream = stream;
    if (rec.stop) { stream.getTracks().forEach(t => t.stop()); return; }
    if (rec.ai) mkMeter(rec);
    const mr = new MediaRecorder(stream), parts = [];
    rec.mr = mr;
    mr.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); };
    mr.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      if (rec.ac) try { rec.ac.close(); } catch (e) {}
      if (rec.drop || !parts.length) return;
      if (MK_RECS[i]) try { URL.revokeObjectURL(MK_RECS[i]); } catch (e) {}
      const blob = new Blob(parts, { type: parts[0].type || mr.mimeType || "audio/webm" });
      MK_RECS[i] = URL.createObjectURL(blob);
      // Silence the whole answer long: nothing to grade — it is not sent, and it scores 0 (not «A2 at most»)
      if (rec.ai && rec.loud != null && rec.loud < MK_LOUD_MS && MK) { MK.as = MK.as || {}; MK.as[i] = { silent: 1, err: "Ovoz eshitilmadi — mikrofon ovozingizni yozib olmadi" }; mkSave(); }
      else if (rec.ai) { MK_BLOBS[i] = blob; mkAiSpeak(i); }
      if (MK && MK.sp && MK.sp.st === "fin") mkRender();
    };
    mr.start();
  }).catch(() => {
    if (MK_REC === rec) MK_REC = null;
    // No microphone for the recording: this answer goes to the site's own check (speech recognition) instead
    if (rec.ai && MK && MK.sp && MK.sp.i === i) { if (!MK_MIC) mkMicStart(); toast("Mikrofonni yozib boʻlmadi — oddiy tekshiruv"); }
  });
}
// drop — the recording is thrown away (a new attempt, or it got in the way of speech recognition)
function mkRecStop(drop) {
  const rec = MK_REC;
  if (!rec) return;
  MK_REC = null; rec.stop = true; rec.drop = !!drop;
  try { if (rec.mr && rec.mr.state !== "inactive") rec.mr.stop(); else if (rec.stream) rec.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
}
const mkRecAudio = i => MK_RECS[i] ? `<div class="mk-myrec"><small>${ICON.ear}Javobingizni tinglang</small><audio controls preload="metadata" src="${MK_RECS[i]}"></audio></div>` : "";

/* ---------- The AI examiner (bot/api/ai.js, Google Gemini) ----------
   Writing and speaking are graded the way the exam's examiners do it: a band 0–6 per criterion (0 — nothing, 1 A1 …
   5 C1, 6 C2) — writing in five criteria (CEFR.WCRIT), speaking in five (MK_CRIT_AI.s); the section's 0–18 / 0–36 →
   0–75 by the agency's tables (cefr.js). Only for signed-in learners who agreed (S.aiOk); otherwise, offline, or when the
   free daily quota is spent, the site's own rules grade (their bands at most C1). MK.ai — this run uses it. */
const MK_BANDLV = ["—", "A1", "A2", "B1", "B2", "C1", "C2"];
const mkAiURL = () => window.AI_URL || "";
const mkAiUser = () => !!(USER && auth && auth.currentUser && !needsVerify(auth.currentUser));
// This run, for Pro's one AI-checked Mock a day
const mkRunKey = () => MK ? MK.id + "|" + (MK.rid || MK.started || "") : "";
const mkAiCan = () => !!mkAiURL() && mkAiUser() && navigator.onLine !== false && premAi(mkRunKey());
const mkAiFor = sec => (sec === "w" || sec === "s") && MK && MK.ai;
// The level a band (0–6, fractions too) stands for
const mkBandLv = b => MK_BANDLV[Math.max(0, Math.min(6, Math.round(b)))];
async function mkAi(op, body, tries = 2) {
  const u = auth && auth.currentUser;
  if (!u || !mkAiURL()) throw Object.assign(new Error("off"), { code: 0 });
  for (let i = 0; ; i++) {
    let code = 0, j = {};
    try {
      const tok = await u.getIdToken(), ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 65000);
      const r = await fetch(mkAiURL(), { method: "POST", signal: ctl.signal, headers: { "Content-Type": "application/json", Authorization: "Bearer " + tok }, body: JSON.stringify(Object.assign({ op }, body)) }).finally(() => clearTimeout(tm));
      code = r.status; j = await r.json().catch(() => ({}));
      if (r.ok && j.r) return j.r;
    } catch (e) {}
    // A bad request, a refused account or a spent quota does not get better by asking again
    if (i + 1 >= tries || code === 400 || code === 401 || code === 429 || code === 504) throw Object.assign(new Error("ai " + code), { code, kind: j.error || "" });
    await new Promise(res => setTimeout(res, 2500 * (i + 1)));
  }
}
const mkAiWhy = e => e && e.code === 429 ? (e.kind === "limit" ? "Bugungi AI tekshiruvlar soni tugadi" : "AI tekshiruvi bugun band (bepul limit tugadi)") : e && e.code === 401 ? "Hisobingizni tasdiqlab boʻlmadi" : "AI tekshiruvi ishlamadi";
// The choice before writing or speaking: the AI examiner (with what it means for the learner's data) or the site's own check
function mkAiIntro(sec) {
  if (sec !== "w" && sec !== "s" || !mkAiURL()) return "";
  const what = sec === "w" ? "matningizni (yoki qoʻlyozma rasmini)" : "ovozli javobingizni";
  if (mkAiUser() && !premAi(mkRunKey())) return aiLockHTML();
  if (!mkAiUser()) return `<div class="mk-ai-card"><span class="mk-ai-ico">${ICON.spark}</span><div><b>AI imtihonchi</b><p class="muted">Hisobga kirsangiz, ${sec === "w" ? "yozganingizni" : "gapirganingizni"} sunʼiy intellekt imtihon mezonlari boʻyicha tekshiradi: daraja, xatolar va tuzatishlar${sec === "w" ? ", qoʻlda yozganni rasmga olib yuborish" : ", mavzu qanchalik ochilgani, talaffuz"}. Hozir — oddiy tekshiruv.</p><button class="btn btn-soft" data-act="guest-signup">Hisobga kirish</button></div></div>`;
  const on = S.aiOk === true;
  return `<button class="set-row mk-aisw" data-act="mk-ai" role="switch" aria-checked="${on}"><span><b>${ICON.spark}AI imtihonchi</b><small>${what} sunʼiy intellekt (Google Gemini) imtihon mezonlari boʻyicha tekshiradi: daraja, xatolar, tuzatishlar va maslahat. Javob ismingizsiz yuboriladi va saqlanmaydi; javobingizda shaxsiy maʼlumot yozmang.</small></span><span class="switch"></span></button>`;
}
// The first time: the examiner explained, and the learner chooses
function mkAiAsk(sec) {
  const pro = mkPremOn() && !premMax();
  return `<div class="mk-ai-card"><span class="mk-ai-ico">${ICON.spark}</span><div><b>AI imtihonchi bilan tekshirilsinmi?</b>
    <p class="muted">${sec === "w" ? "Matningizni (yoki qoʻlda yozganingiz rasmini)" : "Ovozli javoblaringizni"} sunʼiy intellekt (Google Gemini) imtihon mezonlari boʻyicha baholaydi. Javob ismingizsiz yuboriladi va saqlanmaydi; unda shaxsiy maʼlumot yozmang. Tanlovni keyin bu sahifada oʻzgartirishingiz mumkin.</p>
    ${pro ? `<p class="notice ai-pro-note">Pro tarifida AI 24 soatda bitta Mockni tekshiradi — «AI bilan» tanlasangiz, bugungi tekshiruv shu Mock uchun ishlatiladi. Max tarifida — cheklovsiz.</p>` : ""}</div></div>
    ${aiGivesHTML("ai-gives-ask")}
    <button class="btn btn-grad btn-block" data-act="mk-ai-yes">${ICON.spark}AI bilan tekshirish va boshlash</button>
    <button class="btn btn-ghost btn-block" data-act="mk-ai-no">Oddiy tekshiruv bilan boshlash</button>`;
}
// Photos of a page written by hand → the text, into the task's field (added after what is already there)
function mkImg(file) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => {
      const k = Math.min(1, 2000 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
      const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      const d = c.toDataURL("image/jpeg", 0.82);
      res({ mime: "image/jpeg", data: d.slice(d.indexOf(",") + 1) });
    };
    im.onerror = () => { URL.revokeObjectURL(url); rej(new Error("img")); };
    im.src = url;
  });
}
async function mkOcr(id, files) {
  if (!MK || !files.length) return;
  MK.ocr = MK.ocr || {};
  if (files.length > 3) toast("Koʻpi bilan 3 ta rasm — birinchi uchtasi olindi");
  MK.ocr[id] = { busy: 1 }; mkRender();
  try {
    const images = await Promise.all([...files].slice(0, 3).map(mkImg));
    const r = await mkAi("ocr", { images });
    if (!MK) return;
    if (!r.turkish || !r.text.trim()) { MK.ocr[id] = { err: "Rasmda turkcha matn topilmadi. Yorugʻ joyda, sahifani toʻliq va tik holda rasmga oling." }; }
    else {
      const old = (MK.ans.w[id] || "").trim();
      MK.ans.w[id] = old ? old + "\n\n" + r.text.trim() : r.text.trim();
      MK.ocr[id] = { ok: 1, unclear: r.unclear };
      MK.hw = MK.hw || {}; MK.hw[id] = 1;
    }
  } catch (e) { if (MK) MK.ocr[id] = { err: e.message === "img" ? "Bu faylni rasm sifatida ochib boʻlmadi" : mkAiWhy(e) + ". Matnni klaviaturada yozing yoki keyinroq urinib koʻring." }; }
  if (MK) { mkSave(); mkRender(); }
}
function mkOcrHTML(tk) {
  const o = (MK.ocr || {})[tk.id];
  return `<div class="mk-photo-row"><label class="btn btn-soft mk-photo${o && o.busy ? " busy" : ""}"><input type="file" accept="image/*" multiple data-mkp="${tk.id}" hidden${o && o.busy ? " disabled" : ""}>${ICON.camera}${o && o.busy ? "Rasm oʻqilmoqda…" : "Qoʻlda yozganimni yuklash"}</label>
    <small class="muted">Oq qogʻozga yozing va rasmga oling (3 tagacha sahifa) — matn shu yerga oʻqiladi.</small></div>
    ${o && o.ok ? `<p class="mk-ocr-note">${ICON.check}<span>Matn rasmdan oʻqildi. Notoʻgʻri oʻqilgan soʻzlarni tuzating${o.unclear ? ` (<b lang="tr">[?]</b> — oʻqib boʻlmagan ${o.unclear} ta soʻz)` : ""}. Oʻz xatolaringizni tuzatmang — ularni imtihonchi koʻrsatadi.</span></p>` : ""}
    ${o && o.err ? `<p class="mk-ocr-note err">${esc(o.err)}</p>` : ""}`;
}
document.addEventListener("change", e => { const d = e.target.dataset; if (d && d.mkp && e.target.files) { mkOcr(d.mkp, e.target.files); e.target.value = ""; } });
// What the examiner needs to know about a writing task
function mkTaskBrief(t, tk) {
  return { id: tk.id, lv: tk.lv, min: tk.min, max: tk.max, formal: /Rasmiy|rasmiy/.test(tk.t) ? true : /Doʻst|doʻst|xabar/.test(tk.t) ? false : undefined, ctx: tk.ctx ? t.w.ctx || "" : "", tr: tk.tr, need: tk.need.map(n => n[0]) };
}
// Writing section: every written task graded at once (one request each), while the learner waits
async function mkAiWrite(t) {
  MK.aw = MK.aw || {};
  const todo = t.w.tasks.filter(tk => mkWords(MK.ans.w[tk.id]) >= 3 && !(MK.aw[tk.id] && MK.aw[tk.id].b && MK.aw[tk.id].txt === MK.ans.w[tk.id]));
  if (!todo.length) return;
  MK.wait = { txt: "Imtihonchi yozganlaringizni tekshiryapti…", n: 0, of: todo.length }; mkRender();
  await Promise.all(todo.map(async tk => {
    const txt = MK.ans.w[tk.id];
    try { MK.aw[tk.id] = Object.assign(await mkAi("write", { task: mkTaskBrief(t, tk), text: txt }), { txt }); }
    catch (e) { MK.aw[tk.id] = { err: mkAiWhy(e) }; }
    if (MK && MK.wait) { MK.wait.n++; mkRender(); }
  }));
  if (MK) MK.wait = null;
}
// The average of the criteria a grade has (an older grade may miss one)
const mkAvgOf = (b, ks) => { const v = ks.map(k => b[k]).filter(x => typeof x === "number"); return v.length ? CEFR.fsum(v) / v.length : 0; };
// A task's length window: the agency's for the three tasks of the format, its own range otherwise
const mkWc = (tk, txt) => CEFR.wordCheck(txt, tk.id, CEFR.WLIM[tk.id] ? null : { min: Math.round(tk.min * 0.8), max: Math.round(tk.max * 1.15) });
/* Far too short (under 60% of the window's lower bound): the experts' cap of 3 shrinks with the square of the length —
   60% → 3, 40% → 1,3, 20% → 0,3 — so a few sentences cannot reach B1 (2026-12-06: a text a fifth of the length scored 40+) */
const mkShortCap = (wc, lo, cap) => wc < lo * 0.6 ? Math.min(cap, Math.round(3 * Math.pow(wc / (lo * 0.6), 2) * 100) / 100) : cap;
const mkWcLo = tk => (CEFR.WLIM[tk.id] || { min: Math.round(tk.min * 0.8) }).min;
/* One writing task → { score (0–6), s (0–100), ai, b, wc } — the examiner's five criteria averaged (or the site's rules'),
   capped by the length: a bit off the window → at most 4,5, far off → at most 3 */
function mkWriteTask(t, tk) {
  const txt = MK.ans.w[tk.id] || "", wc = mkWc(tk, txt), r = (MK.aw || {})[tk.id];
  if (!wc.wc) return { score: 0, s: 0, ai: false, wc };
  let b, ai = false, h = null;
  if (r && r.b && r.txt === txt) { b = Object.assign({}, r.b); ai = true; }
  else { h = mkWriteCheck(txt, tk); b = Object.assign({}, h.b); }
  // The honesty checks cap any grade; copied and repeated words do not count for the length
  const hon = mkHonest(txt, mkTaskSrc(t, tk), tk.need.map(n => mkRe(n[1]))), notes = mkHonestCap(b, hon, "w");
  // The examiner's own list of required points: fewer than half covered — the task band at most A2, none — A1
  if (ai && r.points && r.points.length) { const k = r.points.filter(Boolean).length / r.points.length; if (k === 0) b.ta = Math.min(b.ta, 1); else if (k < 0.5) b.ta = Math.min(b.ta, 2); }
  const own = Math.min(wc.wc, hon.own || 0), wo = own < wc.wc ? mkWc(tk, " x".repeat(own)) : wc;
  const score = CEFR.taskScore(Object.assign({}, b, Object.fromEntries(CEFR.WCRIT.filter(k => typeof b[k] !== "number").map(k => [k, mkAvgOf(b, CEFR.WCRIT)]))), mkShortCap(own, mkWcLo(tk), Math.min(wc.cap, wo.cap)));
  return { score, s: Math.round(score / 6 * 100), ai, b, wc, h, hon, notes };
}
// The examiner's report on one answer: bands, points, mistakes, the corrected text, strengths and advice
const MK_ERRT = { grammar: "grammatika", spelling: "imlo", word: "soʻz", punct: "tinish belgisi", style: "uslub", pron: "talaffuz" };
const MK_CRIT_AI = { w: [["ta", "Topshiriq va uslub", "Talablar, rasmiy yoki norasmiy uslub"], ["gr", "Grammatika", "Qoʻshimchalar, zamonlar, gap tuzilishi"], ["lx", "Lugʻat boyligi", "Soʻzlarning xilma-xilligi va aniqligi"], ["co", "Matn yaxlitligi", "Tartib, xatboshilar, bogʻlovchilar"], ["sp", "Imlo va tinish belgilari", "Harflar, bosh harf, tinish belgilari"]],
  s: [["pr", "Talaffuz", "Tovushlar, urgʻu, ohang"], ["fl", "Ravonlik", "Toʻxtalishlar, pauzalar, tezlik"], ["gr", "Grammatika", "Toʻgʻriligi va xilma-xilligi"], ["lx", "Lugʻat boyligi", "Soʻzlarning xilma-xilligi va aniqligi"], ["co", "Mantiqiy bogʻliqlik", "Savolga javob, fikrlar tartibi, misollar"]] };
const mkBandsHTML = (b, sec) => `<div class="mk-rub">${MK_CRIT_AI[sec].filter(([k]) => typeof b[k] === "number").map(([k, name, sub]) => `<div class="mk-rrow"><span><b>${name}</b><small>${sub}</small></span>
  <span class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="6" aria-valuenow="${b[k]}" aria-label="${name}"><i style="width:${Math.round(b[k] / 6 * 100)}%"></i></span><b class="mk-rv5">${mkBandLv(b[k])}</b></div>`).join("")}</div>`;
// The corrected text with what changed marked (a word diff)
function mkDiff(a, b) {
  const x = String(a).split(/(\s+)/), y = String(b).split(/(\s+)/);
  if (x.length * y.length > 400000) return esc(b);
  const n = x.length, m = y.length, L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0, out = "";
  while (j < m) {
    if (i < n && x[i] === y[j]) { out += esc(y[j]); i++; j++; }
    else if (i < n && L[i + 1][j] >= L[i][j + 1]) i++;
    else { out += /^\s+$/.test(y[j]) ? esc(y[j]) : `<mark>${esc(y[j])}</mark>`; j++; }
  }
  return out;
}
function mkAiReport(r, sec, b, needs, mine) {
  const pts = needs && needs.length ? `<ul class="mk-pts">${needs.map((p, i) => `<li class="${r.points[i] ? "ok" : "no"}">${r.points[i] ? ICON.check : "✕"}<span>${esc(p)}</span></li>`).join("")}</ul>` : "";
  const errs = r.errors.length ? `<div class="mk-errs"><b>Xatolar va tuzatishlar · ${r.errors.length}</b>${r.errors.map(e => `<div class="mk-err"><span class="mk-err-fix"><s lang="tr">${esc(e.wrong)}</s> → <b lang="tr">${esc(e.right)}</b></span><span class="tag">${MK_ERRT[e.type] || "xato"}</span>${e.why ? `<small>${esc(e.why)}</small>` : ""}</div>`).join("")}</div>` : `<p class="mk-ok-note">${ICON.check}Jiddiy xato topilmadi.</p>`;
  const li = (title, a, cls) => a.length ? `<div class="mk-adv ${cls}"><b>${title}</b><ul>${a.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>` : "";
  const flags = `${r.off ? `<p class="mk-flag bad">${ICON.target}<span><b>Javob topshiriqqa mos emas</b><small>Mavzudan chetlashgan yoki yodlangan qolip: ${sec === "w" ? "topshiriq" : "mantiqiy bogʻliqlik"} bali 1 dan oshmaydi.</small></span></p>` : ""}${r.mix && r.mix.length ? `<p class="mk-flag warn">${ICON.translate}<span><b>Boshqa tildagi soʻzlar: <span lang="uz">${r.mix.map(esc).join(", ")}</span></b><small>Imtihonda oʻzbekcha, ruscha yoki inglizcha soʻz xato hisoblanadi — turkchasini ishlating.</small></span></p>` : ""}`;
  return `${r.summary ? `<p class="mk-aisum">${esc(r.summary)}</p>` : ""}${flags}${mkBandsHTML(b, sec)}${pts}${errs}
    ${sec === "w" && r.fixed && r.fixed.trim() !== (mine || "").trim() ? `<details class="mk-more"><summary>Tuzatilgan matn</summary><div class="mk-fixed" lang="tr">${mkDiff(mine || "", r.fixed).replace(/\n/g, "<br>")}</div></details>` : ""}
    ${li("Yaxshi tomonlari", r.good, "good")}${li("Keyingi qadam", r.tips, "tips")}
    ${r.model ? `<details class="mk-model mk-c1"><summary>${ICON.spark}C1 darajadagi javob — sizning fikrlaringiz asosida</summary><div class="mk-model-body"><p lang="tr">${esc(r.model).replace(/\n/g, "<br>")}</p>${sec === "s" ? `<button class="btn btn-soft" data-act="say" data-t="${esc(r.model)}">${ICON.speak}Tinglash</button>` : ""}<small class="muted">Imtihonchi javobingizdagi fikrlarni saqlab, ularni C1 darajasidagi tilda qayta yozdi.</small></div></details>` : ""}`;
}

/* Speaking with the AI examiner: every answer is recorded (MediaRecorder) and, as soon as it ends, sent in the
   background while the learner goes on; the section waits for the last grades. MK.as[i] — the grade of answer i
   (busy / err / the report); MK_BLOBS — the recordings of this session; MK_AIP — the requests on their way. */
let MK_BLOBS = {}, MK_AIP = {};
// The recording as WAV (mono, 16 / 12 / 8 kHz so even a two-minute answer stays small), base64
async function mkWav(blob) {
  const AC = window.AudioContext || window.webkitAudioContext, buf = await blob.arrayBuffer();
  const ac = new AC();
  let au;
  try { au = await new Promise((res, rej) => { const p = ac.decodeAudioData(buf, res, rej); if (p && p.then) p.then(res, rej); }); }
  finally { try { ac.close(); } catch (e) {} }
  const dur = Math.min(au.duration, 180), rate = dur <= 80 ? 16000 : dur <= 120 ? 12000 : 8000, sr = au.sampleRate, k = sr / rate;
  const n = Math.floor(dur * rate), ch = [...Array(au.numberOfChannels).keys()].map(c => au.getChannelData(c));
  const out = new DataView(new ArrayBuffer(44 + n * 2)), str = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
  str(0, "RIFF"); out.setUint32(4, 36 + n * 2, true); str(8, "WAVE"); str(12, "fmt "); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
  out.setUint32(24, rate, true); out.setUint32(28, rate * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true); str(36, "data"); out.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) {
    // The average of the samples this one stands for (a simple low-pass), all channels mixed
    const a = Math.floor(i * k), b = Math.max(a + 1, Math.floor((i + 1) * k));
    let s = 0, c = 0;
    for (const d of ch) for (let j = a; j < b && j < d.length; j++) { s += d[j]; c++; }
    out.setInt16(44 + i * 2, Math.max(-1, Math.min(1, c ? s / c : 0)) * 32767, true);
  }
  return { mime: "audio/wav", data: await mkB64(new Blob([out.buffer], { type: "audio/wav" })), sec: dur };
}
const mkB64 = blob => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).slice(String(r.result).indexOf(",") + 1)); r.onerror = rej; r.readAsDataURL(blob); });
const MK_PART_LV = ["B1", "B1", "B2", "C1"];
// What the examiner needs to know about a speaking question
function mkTurnBrief(t, x) {
  const q = x.q, pi = t.s.parts.indexOf(x.p);
  const points = q.cues ? q.cues : q.pro ? [...q.pro.map(p => "Lehte: " + p), ...q.con.map(c => "Aleyhte: " + c)] : [];
  return { part: x.p.t, q: q.q, talk: x.talk, lv: x.p.lv || MK_PART_LV[pi] || "B1", pics: (x.p.pics || []).map(k => MK_PICS[k] && MK_PICS[k][0]).filter(Boolean).join("; "), points };
}
function mkAiSpeak(i) {
  const blob = MK_BLOBS[i], t = MK && mkTest(MK.id);
  if (!blob || !t) return;
  const x = mkTurns(t)[i], at = Date.now();
  MK.as = MK.as || {}; MK.as[i] = { busy: 1, at };
  if (MK.sp && MK.sp.st === "fin") mkRender();
  const job = (async () => {
    let r;
    try {
      let audio;
      try { audio = await mkWav(blob); }
      catch (e) { audio = { mime: String(blob.type || "audio/webm").split(";")[0], data: await mkB64(blob) }; }
      r = await mkAi("speak", { q: mkTurnBrief(t, x), audio: { mime: audio.mime, data: audio.data } });
    } catch (e) { r = { err: mkAiWhy(e) }; }
    // A newer attempt at this question has replaced this one
    if (!MK || !MK.as || !MK.as[i] || MK.as[i].at !== at) return;
    MK.as[i] = r; mkSave();
    if (MK.wait) { MK.wait.n++; mkRender(); }
    else if (MK.sp && MK.sp.st === "fin") mkRender();
  })();
  MK_AIP[i] = job;
  job.finally(() => { if (MK_AIP[i] === job) delete MK_AIP[i]; });
}
// Before the speaking score: the answers still being graded
async function mkAiSpeakWait() {
  const left = Object.values(MK_AIP);
  if (!left.length) return;
  MK.wait = { txt: "Imtihonchi javoblaringizni tinglayapti…", n: 0, of: left.length }; mkRender();
  await Promise.race([Promise.all(left), new Promise(res => setTimeout(res, 90000))]);
  if (MK) { MK.wait = null; Object.keys(MK.as || {}).forEach(i => { if (MK.as[i].busy) MK.as[i] = { err: "Javob vaqtida tekshirilmadi" }; }); }
}
// The microphone's level while recording, so the learner sees it hears them
function mkMeter(rec) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext, ac = new AC(), an = ac.createAnalyser();
    ac.createMediaStreamSource(rec.stream).connect(an); an.fftSize = 512; rec.ac = ac;
    if (ac.state === "suspended") ac.resume().catch(() => {});
    const d = new Uint8Array(an.fftSize), t0 = Date.now();
    let last = t0;
    rec.loud = 0;
    const tick = () => {
      if (rec.stop || ac.state === "closed") return;
      an.getByteTimeDomainData(d);
      let m = 0; for (let j = 0; j < d.length; j++) m = Math.max(m, Math.abs(d[j] - 128));
      const now = Date.now(); if (m > MK_LOUD) rec.loud += Math.min(250, now - last); last = now;
      const el = $("mk-lvl"); if (el) el.style.setProperty("--v", Math.min(1, m / 50).toFixed(2));
      // Six seconds into the answer and not a sound: the microphone is not reaching us — say so while there is time
      if (!rec.warned && now - t0 > 6000 && rec.loud < 300) { rec.warned = true; const n = $("mk-mic-warn"); if (n) n.hidden = false; toast("Ovozingiz eshitilmayapti — mikrofonni tekshiring"); }
      if (rec.loud >= 300) { const n = $("mk-mic-warn"); if (n) n.hidden = true; }
      setTimeout(tick, 50);
    };
    tick();
  } catch (e) {}
}
// One spoken answer → { v (0–75), s (0–100), ai, b } — by the examiner, or by the site's rules from the words heard
// One spoken answer → { band (0–6), s (0–100), ai, b } — the examiner's five criteria averaged, or the site's rules'
const MK_SCRIT = MK_CRIT_AI.s.map(c => c[0]);
// The level (0–128 from silence) a speaking voice passes; under ~0,8 s of it in a whole answer — nothing was said
let MK_LOUD = 8, MK_LOUD_MS = 800;
/* How much was said limits what it can show (2026-12-05: a silent answer got ~32/75 — «at most A2» instead of nothing):
   under 3 words — 0; under 0,2 words a second of speaking time — A1 at most; under 0,45 — A2; under 0,7 — B1 for the task
   and coherence. The examiner's bands and the site's own estimate go through the same rule */
const MK_SAID_MIN = 3;
function mkSaidCap(band, wc, talk) {
  if (wc < MK_SAID_MIN) return 0;
  // A few words for a long turn: the A1 band shrinks with them (2026-12-06: six words a turn gave A2)
  if (wc < talk * 0.2) return Math.min(band, Math.round(wc / (talk * 0.2) * 100) / 100);
  if (wc < talk * 0.45) return Math.min(band, 2);
  return band;
}
function mkSpeakTurn(x, i) {
  const r = (MK.as || {})[i], a = MK.ans.s[i] || {}, heard = a.text || "";
  // The microphone heard nothing (its level stayed at silence): no answer, whatever a model or a recognizer made of it
  if (a.silent || (r && r.silent)) return { band: 0, s: 0, ai: false, silent: true, wc: 0, h: { wc: 0 } };
  const kw = (x.q.kw || "").split("|").filter(Boolean).map(k => mkRe(k));
  if (r && r.b) {
    const hon = mkHonest(r.said, mkTurnSrc(x), kw), wc = Math.min(mkWords(r.said), hon.own || 0), b = Object.assign({}, r.b);
    Object.keys(b).forEach(k => { if (typeof b[k] === "number") b[k] = mkSaidCap(b[k], wc, x.talk); });
    if (wc >= x.talk * 0.45 && wc < x.talk * 0.7) ["co", "ta"].forEach(k => { if (typeof b[k] === "number") b[k] = Math.min(b[k], 3); });
    const notes = mkHonestCap(b, hon, "s");
    if (r.points && r.points.length > 1 && !r.points.some(Boolean)) b.co = Math.min(b.co, 1);
    const band = wc < MK_SAID_MIN ? 0 : mkAvgOf(b, MK_SCRIT.concat(MK_SCRIT.some(k => typeof b[k] === "number") ? [] : ["ta"]));
    return { band, s: Math.round(band / 6 * 100), ai: true, b, wc, silent: wc < MK_SAID_MIN, hon, notes };
  }
  const said = r && r.said ? r.said : heard, hon = mkHonest(said, mkTurnSrc(x), kw), h = mkSpeakScore(said, x);
  // The site's estimate as bands, so the same caps apply: one band for all five criteria
  const b = Object.fromEntries(MK_SCRIT.map(k => [k, mkSaidCap(h.s / 100 * 5, Math.min(h.wc || 0, hon.own || 0), x.talk)])), notes = mkHonestCap(b, hon, "s");
  const band = mkAvgOf(b, MK_SCRIT);
  return { band, s: Math.round(band / 6 * 100), ai: false, h, silent: (h.wc || 0) < MK_SAID_MIN, hon, notes };
}

/* ---------- Honesty checks (2026-12-08) ----------
   Whatever graded an answer (the AI examiner or the site's own rules), some things cap it for sure, so that only a real,
   relevant answer in Turkish scores — never length alone:
   - copy: the share of the answer's word triples taken from the task or the question itself (copied sentences are not
     the candidate's language; their words do not count for the length either);
   - rep: the same sentence said again and again, or very few different words (padding);
   - foreign: Cyrillic, or many words that cannot be Turkish (q, x, w, Uzbek ʻ ʼ …);
   - topic: none of the task's own words and none of its required points — an answer about something else.
   mkHonest(text, src, kw) → { wc, own (words that count), copy, rep, foreign, topic } */
const MK_TRW = s => String(s || "").toLocaleLowerCase("tr").replace(/[’ʼʻ`]/g, "'").match(/[a-zçğıöşüâîû']+|[Ѐ-ӿ]+/g) || [];
const MK_STOP = new Set("ve ile ama bu şu o bir de da mi mı mu mü ne için gibi çok daha en her ben sen biz siz onlar var yok olan olarak ya veya ki ise değil kadar sonra önce şey".split(" "));
function mkHonest(text, src, kw) {
  const ws = MK_TRW(text), wc = ws.length;
  if (!wc) return { wc: 0, own: 0, copy: 0, rep: 0, foreign: 0, topic: 0 };
  // Copy: word triples of the answer found in the task (with 18+ words of task text to compare against)
  const sw = MK_TRW(src), tri = new Set();
  for (let i = 0; i + 2 < sw.length; i++) tri.add(sw[i] + " " + sw[i + 1] + " " + sw[i + 2]);
  const hit = new Array(wc).fill(false);
  if (sw.length >= 18) for (let i = 0; i + 2 < wc; i++) if (tri.has(ws[i] + " " + ws[i + 1] + " " + ws[i + 2])) hit[i] = hit[i + 1] = hit[i + 2] = true;
  // Repeats: a sentence (4+ words) that came before
  const seen = new Set();
  String(text).split(/[.!?…\n]+/).forEach(sn => { const w = MK_TRW(sn); if (w.length < 4) return; const k = w.join(" ");
    if (seen.has(k)) { let at = -1; for (let i = 0; i + w.length <= wc; i++) if (!hit[i] && ws.slice(i, i + w.length).join(" ") === k) { at = i; } if (at >= 0) for (let j = at; j < at + w.length; j++) hit[j] = "r"; }
    seen.add(k); });
  const copied = hit.filter(h => h === true).length, repeated = hit.filter(h => h === "r").length, own = wc - copied - repeated;
  const uniq = new Set(ws.filter(w => w.length > 2)).size, long = ws.filter(w => w.length > 2).length;
  const rep = Math.max(repeated / wc, long >= 40 ? Math.max(0, 0.42 - uniq / long) / 0.42 : 0);
  const bad = ws.filter(w => /[Ѐ-ӿ]/.test(w) || /[qxw]/.test(w) || /'[a-zçğıöşü]*'/.test(w) || /^(men|sen|lekin|kerak|yaxshi|yahşi|ham|endi|hozir|chunki|okay|konechno)$/.test(w)).length;
  // Topic: the answer's content words (5-letter stems) shared with the task's own words, or a required point found
  const stem = w => w.replace(/'/g, "").slice(0, 5), mine = new Set(ws.filter(w => w.length >= 5 && !MK_STOP.has(w)).map(stem));
  const task = new Set(sw.filter(w => w.length >= 5 && !MK_STOP.has(w)).map(stem));
  let shared = 0; mine.forEach(x => { if (task.has(x)) shared++; });
  const kwHit = (kw || []).filter(k => k && k.test(" " + ws.join(" ") + " ")).length;
  return { wc, own, copy: copied / wc, rep, foreign: bad / wc, topic: shared + kwHit, kwHit };
}
// The caps those checks put on a grade's bands (b — criteria 0–6, changed in place); notes — what the learner is told
function mkHonestCap(b, h, sec) {
  const notes = [], cap = (ks, v) => ks.forEach(k => { if (typeof b[k] === "number") b[k] = Math.min(b[k], v); });
  const ta = sec === "w" ? "ta" : "co", all = Object.keys(b);
  if (!h.wc) return notes;
  if (h.foreign >= 0.3) { cap(all, 1); notes.push("Javob turkcha emas yoki koʻp soʻz boshqa tilda."); }
  else if (h.foreign >= 0.08) { cap(["lx"], 2); cap(["gr"], 3); }
  if (h.copy >= 0.5) { cap(all, 1); notes.push("Javobning yarmidan koʻpi topshiriq matnidan koʻchirilgan."); }
  else if (h.copy >= 0.25) { cap([ta, "lx"], 2); notes.push("Javobning bir qismi topshiriq matnidan koʻchirilgan — oʻz soʻzlaringiz bilan yozing."); }
  if (h.rep >= 0.5) { cap(all, 1); notes.push("Bir xil gap yoki soʻzlar koʻp takrorlangan."); }
  else if (h.rep >= 0.2) { cap(["lx", "co"], 2); notes.push("Gaplar takrorlangan — fikrni yangi soʻzlar bilan rivojlantiring."); }
  if (h.topic === 0 && h.wc >= 12) { cap([ta], 1); notes.push("Javob topshiriq mavzusiga oid emas."); }
  return notes;
}
const mkHonestNotes = n => n && n.length ? `<div class="mk-flag bad mk-honest">${ICON.target}<span><b>Bahoga cheklov qoʻyildi</b>${n.map(x => `<small>${esc(x)}</small>`).join("")}</span></div>` : "";
const mkTaskSrc = (t, tk) => [tk.tr, tk.ctx ? t.w.ctx : "", (tk.need || []).map(n => n[0]).join(". ")].join("\n");
const mkTurnSrc = x => [x.q.q, (x.q.cues || []).join(". "), x.p.pro ? x.p.pro.join(". ") : "", x.p.con ? x.p.con.join(". ") : ""].join("\n");

/* ---------- Scoring ---------- */
/* The site's own writing check when the examiner is not there: five criteria, each 0–1 (bands 0–5) */
function mkWriteCheck(text, tk) {
  const r = wrCheck(text || "", { u: { id: "", level: tk.lv || "B1" }, tgt: { min: tk.min, max: tk.max, unit: "soʻz" }, goals: tk.need.map(([l, src]) => [l, mkRe(src)]) });
  if (!r.wc) return { s: 0, r, c: { ta: 0, gr: 0, lx: 0, co: 0, sp: 0 }, b: { ta: 0, gr: 0, lx: 0, co: 0, sp: 0 } };
  const vol = Math.min(1, r.wc / tk.min), goals = r.goals.length ? r.goals.filter(g => g.ok).length / r.goals.length : 1;
  // Task: the required points it covers (length has its own rule — CEFR.wordCheck); a point-less text cannot pass B1
  const ta = Math.max(0, 0.85 * goals + 0.15 * vol - (r.wc > tk.max * 1.6 ? 0.15 : 0));
  const sp = 1 - Math.min(1, r.spell.length / Math.max(3, r.wc / 15)), pu = r.sc ? 1 - Math.min(1, (r.lowerStart + r.noEnd) / r.sc) : 0;
  const gr = 0.6 * goals + 0.4 * sp, spl = 0.6 * sp + 0.4 * pu;
  const ws = String(text).toLocaleLowerCase("tr").match(/[a-zçğıöşüâîû]{3,}/g) || [], ttr = ws.length ? new Set(ws).size / ws.length : 0;
  const lx = Math.max(0, Math.min(1, ttr / 0.7) - 0.1 * r.reps.length) * vol;
  const avg = r.sc ? r.wc / r.sc : r.wc, sent = avg >= 5 && avg <= 26 ? 1 : avg < 5 ? avg / 5 : Math.max(0, 1 - (avg - 26) / 20);
  const co = (0.7 * Math.min(1, r.conns.length / r.needC) + 0.3 * sent) * Math.min(1, vol * 1.25);
  const c = { ta, gr, lx, co, sp: spl };
  let s = Math.round(100 * (ta + gr + lx + co + spl) / 5);
  // Far too short is not a text yet
  if (r.wc < tk.min * 0.5) s = Math.round(s * r.wc / tk.min);
  // The site's rules cannot tell a C2 text: their bands reach C1 (5) at most
  const b = Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Math.round(Math.max(0, Math.min(1, v)) * 50) / 10]));
  return { s, r, c, b };
}
const mkModel = (m, say) => m ? `<details class="mk-model"><summary>${ICON.spark}Namunaviy javob</summary><div class="mk-model-body"><p lang="tr">${esc(m).replace(/\n/g, "<br>")}</p>${say ? `<button class="btn btn-soft" data-act="say" data-w="Aday" data-t="${esc(m)}">${ICON.speak}Tinglash</button>` : ""}<small class="muted">Bu — yaxshi javobning bir namunasi. Uni yodlash shart emas: tuzilishi, bogʻlovchilari va soʻzlariga eʼtibor bering.</small></div></details>` : "";
function mkSpeakScore(text, x) {
  const ws = String(text || "").toLocaleLowerCase("tr").split(/\s+/).filter(w => /[a-zçğıöşü]/.test(w)), wc = ws.length;
  if (wc < 3) return { s: 0, wc };
  const low = " " + ws.join(" ") + " ", need = Math.round(x.talk * 0.9);
  const vol = Math.min(1, wc / need), uniq = new Set(ws).size / wc, variety = Math.min(1, uniq / 0.6);
  const conns = WR_CONN.filter(c => new RegExp(`(^|[^a-zçğıöşü])${c}([^a-zçğıöşü]|$)`).test(low)).length, conn = Math.min(1, conns / (x.talk >= 90 ? 4 : 1));
  const kw = x.q.kw.split("|"), hits = kw.filter(k => mkRe(k).test(low)).length, topic = Math.min(1, hits / Math.min(3, kw.length));
  return { s: Math.round(100 * (0.45 * vol + 0.2 * variety + 0.15 * conn + 0.2 * topic)), wc, conns, hits };
}
function mkScoreSec(t, sec) {
  const max = MOCK.scale.max;
  // Writing: the three tasks' 0–6 add up to 0–18 → 0–75
  if (sec === "w") {
    // (the Mini Mock has one task: its 0–6 counts as three, so the scale stays the same)
    const items = t.w.tasks.map(tk => mkWriteTask(t, tk)), raw = Math.round(CEFR.fsum(items.map(x => x.score)) * (t.mini ? 3 / items.length : 1) * 100) / 100, v = CEFR.writing18to75(raw);
    return { v, raw, p: v / max, items: items.map(x => x.s), ai: items.filter(x => x.ai).length };
  }
  // Speaking: the answers' bands, weighted by their speaking time, as one rater's 0–36 (band × 6) → 0–75
  if (sec === "s") {
    const turns = mkTurns(t), items = turns.map((x, i) => mkSpeakTurn(x, i)), wsum = CEFR.fsum(turns.map(x => x.talk));
    const raw = Math.round(6 * CEFR.fsum(turns.map((x, i) => items[i].band * x.talk)) / wsum * 100) / 100, sp = CEFR.speaking([raw]);
    return { v: sp.v, raw, p: sp.v / max, items: items.map(x => x.s), ai: items.filter(x => x.ai).length };
  }
  // Listening and reading: the Rasch ability of the answers (0/1) on the questions' difficulties, Z on the cohort → 0–75
  const qs = mkQs(t, sec), ok = qs.map(x => mkRight(sec, x)), cal = mkCal(t, sec);
  const rc = CEFR.receptive(ok.map(o => (o ? 1 : 0)), mkBetas(t, sec), cal.mu, cal.sigma);
  // Right answers by the level of their part — what the learner already masters and where it stops
  const lvs = {};
  qs.forEach((x, i) => { const l = x.p.lv || "—", c = lvs[l] = lvs[l] || [0, 0]; c[1]++; if (ok[i]) c[0]++; });
  return { v: rc.v, p: rc.right / qs.length, right: rc.right, n: qs.length, ok, lvs, th: rc.th, z: rc.z, mu: cal.mu, sigma: cal.sigma };
}
/* Calibration: a finished listening or reading section's answers (0/1 in question order) and θ go to mkr/ — no name, no
   account id — for tools/mock-calib.js, which measures each test's μ and σ once 200+ learners took it (mock-calib.json).
   Only signed-in learners with the anonymous statistics on (S.anon), like the other statistics. */
function mkrPush(t, sec, sc) {
  if (typeof USER === "undefined" || !USER || !db || S.anon === false || !sc.ok || sc.th == null) return;
  try {
    db.collection("mkr").add({ t: t.id, s: sec, th: sc.th, r: sc.ok.map(o => (o ? 1 : 0)).join(""), n: sc.ok.length, at: firebase.firestore.FieldValue.serverTimestamp() }).catch(() => {});
  } catch (e) {}
}
function mkRight(sec, x) {
  const v = MK.ans[sec][x.k];
  if (mkKind(x) === "gap") return ansMatch(v || "", x.q.a) === 2;
  return v === x.q.a;
}
function mkEnd() {
  const sec = MK.secs[MK.si];
  if (sec === "s") { mkMicStop(); mkRecStop(); }
  if (MK_PLAYING) { MK_PLAYING = null; MK_LIVE = null; ttsCancel(); mkMediaStop(); }
  MK.phase = "wait";
  const fin = () => {
    const t = mkTest(MK.id), sc = mkScoreSec(t, sec);
    MK.score[sec] = sc;
    // Every answer counts for its skill; the section's XP like any practice of that skill
    if (sec === "l" || sec === "r") { sc.ok.forEach(ok => skillLog(sec, ok)); mkQs(t, sec).forEach((x, i) => mkmMark(`${t.id}|${sec}|${x.k}`, sc.ok[i])); if (!t.mini) mkrPush(t, sec, sc); }
    else sc.items.forEach(s => skillLog(sec, s >= 50));
    skillTime(sec, MK.used[sec] || 0);
    const a = xpAward(MK_KIND[sec], { acc: sc.p, key: `mk|${MK.id}|${sec}`, sk: sec });
    MK.xp[sec] = a.xp;
    // The free try ends here: the listening result, and the plans in place of the reading section (MK.wall — the
    // sections the full test would have had, for the steps on the result page)
    if (MK.trial && !mkCan(MK.id) && MK.si + 1 < MK.secs.length) {
      MK.wall = MK.secs.slice(); MK.secs = MK.secs.slice(0, MK.si + 1); MK.full = false;
      mkDone(t); mkSave(); mkRender(true);
      setTimeout(() => { if (MK && MK.wall && location.hash === "#mock-" + MK.id) premSheet(MK.id, { after: { v: sc.v } }); }, 500);
      return;
    }
    // The next section starts at once, its clock with it (2026-12-08: no intro page, no start button between sections);
    // only speaking with no way to hear the learner stops at its intro (it offers to skip)
    if (MK.si + 1 < MK.secs.length) {
      MK.si++; MK.pi = 0;
      const nx = MK.secs[MK.si];
      if (nx !== "s" || canListen() || (mkAiCan() && S.aiOk === true && mkRecAble())) { toast(`${mkSk(sec).uz} yakunlandi · ${mkSk(nx).uz} boshlandi`); mkBegin(); return; }
      MK.phase = "intro";
    }
    else mkDone(t);
    mkSave(); mkRender(true);
  };
  // The writing check sees wrong suffixes with the word analyser (without it, offline, it checks the rest); the AI
  // examiner grades the written tasks before the score is counted
  if (sec === "w") (MORPH_OK ? Promise.resolve() : loadMorph().catch(() => {})).then(() => MK.ai ? mkAiWrite(mkTest(MK.id)) : null).then(fin, fin);
  else if (sec === "s" && MK.ai) mkAiSpeakWait().then(fin, fin);
  else fin();
}
function mkDone(t) {
  // The final score: the average of the sections (the four skills in a full test), the level and the certificate by it rounded
  const f = CEFR.final(Object.fromEntries(MK.secs.map(s => [s, MK.score[s].v]))), v = f.avg;
  MK.phase = "done"; MK.res = { v, lv: f.lv, cert: MK.full && f.cert, weak: f.weakest, strong: f.strongest, at: Date.now() };
  S.mk = S.mk || {};
  const r = S.mk[t.id] = S.mk[t.id] || {};
  r.s = r.s || {};
  MK.secs.forEach(s => { r.s[s] = Math.max(r.s[s] || 0, MK.score[s].v); });
  if (MK.full) { r.b = Math.max(r.b || 0, v); r.l = v; r.n = (r.n || 0) + 1; }
  r.d = todayKey();
  mkHistAdd(t, v);
  save();
  beep(v >= MOCK.scale.bands[1][1] ? "fanfare" : "done");
  if (v >= MOCK.scale.bands[1][1]) hapticDone();
  mkLater();
}
// What waited for the exam's end (a new friend, an achievement, Pamuk's word) comes now
function mkLater() {
  setTimeout(celebrateQueued, 1200);
  if (PAMUK_LATER) { const [m, x] = PAMUK_LATER; PAMUK_LATER = null; setTimeout(() => pamukSay(m, x), 1600); }
}

/* ---------- The result ---------- */
function mkResultHTML(t) {
  const res = MK.res, max = MOCK.scale.max, k = s => mkSk(s), many = MK.secs.length > 1, prev = t.mini ? null : mkPrev(), nfix = mkmActive().length;
  const dl = (a, b) => b == null ? "" : `<span class="mk-delta ${a >= b ? "up" : "down"}" title="Oldingi urinishga nisbatan">${mkDelta(a - b)}</span>`;
  const weak = many ? res.weak || MK.secs.slice().sort((a, b) => MK.score[a].v - MK.score[b].v)[0] : null;
  const xp = MK.secs.reduce((a, s) => a + (MK.xp[s] || 0), 0);
  const tips = { l: ['data-act="sk-go" data-s="l"', "Tinglash mashqi", "Suhbat va gaplarni matnsiz tinglab tushunish"], r: ['href="#oqish"', "Oʻqish matnlari", "Matn va savollar — har kuni bittadan"], w: ['href="#gx"', "Qoidalar mashqi", "Qoʻshimchalar, zamonlar va bogʻlovchilar"], s: ['data-act="sk-go" data-s="s"', "Gapirish mashqi", "Gaplarni ovoz chiqarib takrorlash va talaffuz"] };
  const row = s => { const v = MK.score[s].v, sc = MK.score[s]; return `<div class="mk-srow"><span class="ico ${k(s).c}-t">${ICON[k(s).ico]}</span><span class="mk-sname"><b>${k(s).uz}</b><small>${mkLevel(v)}${sc.n ? ` · ${sc.right}/${sc.n} toʻgʻri` : sc.ai ? " · AI imtihonchi" : ""}</small></span>
    <span class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${Math.round(v)}" aria-label="${k(s).uz}"><i style="width:${Math.round(v / max * 100)}%"></i></span><b class="mk-sv">${mkN(v)}${prev ? dl(v, prev.s[s]) : ""}</b></div>`; };
  return `${topbar()}<div><a class="back" href="#mock">${ICON.back}Deneme sınavı</a></div>
  ${mkRoad()}
  ${MK.wall && !mkCan(MK.id) ? premCard({ id: MK.id, after: { v: res.v } }) : ""}
  ${t.mini ? `<p class="notice mk-mini-note">Mini Mock — toʻliq imtihonning qisqa varianti, savollar kam boʻlgani uchun ball taxminiy. Aniq ball, daraja va sinov sertifikati — toʻliq Mockda.</p>` : ""}
  <div class="glass pad mk-res">
    ${catSVG({ pose: res.v >= MOCK.scale.bands[1][1] ? "cheer" : "sit", cls: "mascot" })}
    <small class="muted">${many ? "Umumiy natija" : `${k(MK.secs[0]).uz} boʻlimi`} · <span lang="tr">${esc(t.tr)}</span></small>
    <div class="mk-score"><b>${mkN(res.v)}</b><small>/ ${max}</small>${prev ? dl(res.v, prev.f ? prev.v : prev.s[MK.secs[0]]) : ""}</div>
    ${prev ? `<small class="muted">Oldingi urinish (${mkDay(prev.at)}): ${mkN(prev.f ? prev.v : prev.s[MK.secs[0]])}</small>` : ""}
    <span class="tag ${LV_COLOR[mkLevel(res.v)] || "pink"}-t mk-lv">Taxminiy daraja: ${mkLevel(res.v)}</span>
    ${mkLadder(res.v)}
    ${many && res.strong && res.weak && res.strong !== res.weak ? `<p class="mk-sw"><span>${ICON.trophy}Eng kuchli: <b>${k(res.strong).uz}</b> · ${mkN(MK.score[res.strong].v)}</span><span>${ICON.target}Eng zaif: <b>${k(res.weak).uz}</b> · ${mkN(MK.score[res.weak].v)}</span></p>` : ""}
    ${MK.full ? mkCertBlock(res) : ""}
    <span class="mk-tags">${xp ? `<span class="tag orange-t">+${xp} XP</span>` : ""}${MK.strict ? `<span class="tag pink-t">Qatʼiy rejim</span>` : ""}</span>
    <p class="muted">${res.v >= MOCK.scale.bands[0][1] ? "Ajoyib natija! Imtihonga tayyorgarligingiz yuqori." : res.v >= MOCK.scale.bands[1][1] ? "Yaxshi natija! Zaif boʻlimni kuchaytirsangiz, yanada yuqori ball olasiz." : res.v >= MOCK.scale.bands[2][1] ? "Yomon emas! Pastdagi xatolar tahlilini koʻrib chiqing." : "Boshlanishi yaxshi. Kursni davom ettirib, sinovni keyinroq qayta topshiring."}</p>
  </div>
  ${many ? `<section class="section"><div class="section-head"><h2>Boʻlimlar</h2></div><div class="glass pad mk-srows">${MK.secs.map(row).join("")}</div></section>` : ""}
  ${weak ? `<section class="section"><div class="section-head"><h2>Keyingi qadam</h2></div><div class="lrows glass">${lrow(tips[weak][0], k(weak).ico, k(weak).c, `${k(weak).uz}ni kuchaytiring: ${tips[weak][1]}`, tips[weak][2])}</div></section>` : ""}
  ${nfix ? `<a class="glass pad mk-fixgo" href="#mock-fix"><span class="mk-entry-ico">${ICON.target}</span><span><b>Xatolar ustida ishlash</b><small>${nfix} ta savol: izohi bilan qayta yechib chiqing</small></span>${ICON.chev}</a>` : ""}
  ${t.mini && mkPremOn() && !isPrem() && !premAdm() ? premCard({ mini: { v: res.v } }) : refCard()}
  <section class="section"><div class="section-head"><h2>Javoblar tahlili</h2></div>${MK.secs.map(s => mkReviewHTML(t, s)).join("")}</section>
  <div class="fr-actions mk-again"><a class="btn btn-ghost" href="#mock">Barcha sinovlar</a><button class="btn btn-grad" data-act="mk-again">Qayta topshirish</button></div>
  <p class="muted mk-note">${MK.secs.some(s => (MK.score[s] || {}).ai) ? "Yozish va gapirishni AI imtihonchi (Google Gemini) imtihon mezonlari boʻyicha baholadi. Ball — taxminiy: haqiqiy imtihonda ikki imtihonchi baholaydi." : "Yozish va gapirish balli avtomatik va taxminiy: u hajm, topshiriq talablari, bogʻlovchilar va imloni koʻradi, fikrning mazmunini emas."}</p>`;
}
// Where the score stands on the 0–75 scale: A1, A2 and the certificate levels B1 / B2 / C1
function mkLadder(v) {
  const sc = MOCK.scale, max = sc.max, pc = x => (x / max * 100).toFixed(1);
  const segs = CEFR.FINE.slice().reverse().map(([lv, min], i, a) => `<span class="mk-lseg${mkLevel(v) === lv ? " on" : ""}${min >= 38 ? " cert" : ""}" style="left:${pc(min)}%;width:${pc((i + 1 < a.length ? a[i + 1][1] : max) - min)}%"><small>${lv}</small><em>${min}</em></span>`).join("");
  return `<div class="mk-ladder" role="img" aria-label="${mkN(v)} ball: ${mkLevel(v)}">${segs}<i class="mk-lpin" style="left:${pc(Math.min(v, max))}%"></i></div>`;
}
function mkReviewHTML(t, sec) {
  const k = mkSk(sec), sc = MK.score[sec];
  let body = "";
  if (sec === "l" || sec === "r") {
    const qs = mkQs(t, sec), lvs = sc.lvs || {};
    const parts = t[sec].parts.map((p, pi) => { const n = qs.filter(x => x.pi === pi), r = n.filter(x => sc.ok[x.n - 1]).length; return `<li><span>${esc(p.t)}${p.lv ? ` <small class="muted">${p.lv}</small>` : ""}</span><b>${r}/${n.length}</b></li>`; }).join("");
    body = `<div class="mk-lvacc">${Object.keys(lvs).map(l => { const [r, n] = lvs[l], pc = Math.round(r / n * 100); return `<span class="mk-lva ${pc >= 60 ? "ok" : "no"}"><b>${l}</b><small>${r}/${n} · ${pc}%</small></span>`; }).join("")}</div>
      <p class="mk-rasch">${sc.th != null ? `Toʻgʻri javoblar: <b>${sc.right}/${sc.n}</b> · qobiliyat θ = <b>${mkN2(sc.th)}</b> logit · Z = <b>${mkN2(sc.z)}</b> → <b>${mkN(sc.v)}/${MOCK.scale.max}</b>` : ""}</p>
      <p class="muted mk-lvnote">Rasch modeli: har bir savolning qiyinligi hisobga olinadi — qiyin savolga toʻgʻri javob koʻproq taʼsir qiladi. Ball = 50 + 10 × Z${sc.sigma && (sc.mu || sc.sigma !== 1) ? ` (Z — shu sinovni topshirganlarga nisbatan: μ = ${mkN2(sc.mu)}, σ = ${mkN2(sc.sigma)})` : ""}, 0–75 oraligʻida.</p>
      <ul class="mk-plist">${parts}</ul>` + qs.map((x, i) => {
      const ok = sc.ok[i], v = MK.ans[sec][x.k], o = x.q.o || x.p.o, letters = x.p.o && x.p.o.some(s => s.length > 14);
      const gap = mkKind(x) === "gap", lt = letters && !x.q.o;
      const show = j => j === undefined || j === "" ? "—" : gap ? j : (lt ? String.fromCharCode(65 + j) + ") " : "") + o[j];
      const right = gap ? x.q.a.split(" / ")[0] : show(x.q.a);
      return `<div class="mk-rv${ok ? " ok" : " no"}"><span class="mk-n">${x.n}</span><div>
        ${gap && x.q.q === "___" ? `<p class="muted">(${x.n}) boʻsh joy</p>` : `<p lang="tr">${esc(gap ? x.q.q.replace("___", "…") : x.q.q.length > 140 ? x.q.q.slice(0, 140) + "…" : x.q.q)}</p>`}
        <p class="mk-rv-a">${ok ? `${ICON.check}<span lang="tr">${esc(show(v))}</span>` : `Sizning javobingiz: <span lang="tr">${esc(show(v))}</span><br>Toʻgʻri javob: <b lang="tr">${esc(right)}</b>`}</p>
        ${ok || !premMax() ? "" : `<p class="mk-why">${esc(x.q.e)}</p>`}</div></div>`;
    }).join("");
    if (!premMax()) body = `<button class="mk-maxnote glass" data-act="prem-open" data-p="max">${ICON.lock}<span><b>Har savolga izoh — Max tarifida</b><small>Nega xato qilganingiz va toʻgʻri javob qayerdan kelishi oʻzbekcha tushuntiriladi</small></span>${ICON.chev}</button>` + body;
  } else if (sec === "w") {
    body = t.w.tasks.map(tk => {
      const mine = MK.ans.w[tk.id] || "", x = mkWriteTask(t, tk), r = (MK.aw || {})[tk.id], lv = mkBandLv(x.score);
      const head = `<b>${esc(tk.t)}</b><span class="mk-wrv-sc"><span class="tag ${LV_COLOR[lv] || "pink"}-t">${lv}</span>${mkN2(x.score)}/6${(MK.hw || {})[tk.id] ? ` · <span class="muted">qoʻlyozma</span>` : ""}</span>${mine.trim() ? mkWcNote(x.wc) : ""}`;
      if (!mine.trim()) return `<div class="mk-wrv">${head}<p class="muted">Bu topshiriq yozilmagan.</p>${mkModel(tk.m, true)}</div>`;
      const body2 = x.ai ? mkAiReport(r, "w", x.b, tk.need.map(n => n[0]), mine)
        : `${r && r.err ? `<p class="mk-ocr-note err">${esc(r.err)} — oddiy tekshiruv bilan baholandi.</p>` : ""}${mkBandsHTML(x.b, "w")}<details class="mk-more"><summary>Batafsil tekshiruv</summary>${wrResultHtml(x.h.r, "Topshiriq talablari")}</details>`;
      return `<div class="mk-wrv">${head}${mkHonestNotes(x.notes)}${body2}<details class="mk-more"><summary>Sizning matningiz · ${mkWords(mine)} soʻz</summary><div class="mk-mine" lang="tr">${esc(mine)}</div></details>${mkModel(tk.m, true)}</div>`;
    }).join("");
  } else {
    const turns = mkTurns(t);
    body = turns.map((x, i) => {
      const a = MK.ans.s[i], y = mkSpeakTurn(x, i), r = (MK.as || {})[i], said = y.ai ? r.said : a && a.text, br = mkTurnBrief(t, x);
      const lv = mkBandLv(y.band), head = `<b lang="tr">${esc(x.q.q)}</b><span class="mk-wrv-sc"><span class="tag ${LV_COLOR[lv] || "pink"}-t">${lv}</span>${mkN2(y.band)}/6</span>`;
      const rep2 = (y.silent ? `<p class="mk-ocr-note err">Ovoz eshitilmadi yoki juda kam gapirildi — bu javobga ball berilmadi. Mikrofonni tekshirib, qayta urinib koʻring.</p>` : "") + (y.ai ? mkAiReport(r, "s", y.b, br.points)
        : `${r && r.err && !r.silent ? `<p class="mk-ocr-note err">${esc(r.err)} — oddiy tekshiruv bilan baholandi.</p>` : ""}<small class="muted">${y.h.wc || 0} soʻz${y.h.wc ? ` · bogʻlovchilar: ${y.h.conns} · mavzu soʻzlari: ${y.h.hits}` : ""}</small>`);
      return `<div class="mk-wrv">${head}${mkHonestNotes(y.notes)}<div class="mk-mine" lang="tr">${said ? esc(said) : '<span class="muted">Javob yozib olinmagan</span>'}</div>${mkRecAudio(i)}${rep2}${mkModel(x.q.m, true)}</div>`;
    }).join("") + `<p class="muted mk-note">${sc.ai ? "Nutqingizni AI imtihonchi tingladi va matnga aylantirdi." : "Nutqingizni brauzer matnga aylantirdi — baʼzi soʻzlar notoʻgʻri eshitilgan boʻlishi mumkin."}</p>`;
  }
  const sum = sec === "l" || sec === "r" ? `${sc.right}/${sc.n} toʻgʻri` : sc.raw != null ? `${mkN2(sc.raw)}/${sec === "w" ? 18 : 36}` : mkLevel(sc.v);
  const conv = sc.raw != null ? `<p class="mk-rasch">${sec === "w" ? `Uch topshiriq yigʻindisi: <b>${mkN2(sc.raw)}/18</b>` : `Umumiy baho: <b>${mkN2(sc.raw)}/36</b>`} → <b>${mkN(sc.v)}/${MOCK.scale.max}</b> · ${mkLevel(sc.v)}</p>` : "";
  return `<details class="glass mk-rvbox"><summary><span class="ico ${k.c}-t">${ICON[k.ico]}</span><b>${k.uz}</b><small>${sum} · ${mkN(sc.v)}/${MOCK.scale.max}</small></summary><div class="mk-rvbody">${conv}${body}</div></details>`;
}

/* ---------- The practice certificate ----------
   A full test with 38 or more (B1, B2, C1 — the score rounded) earns a practice certificate: the AI server signs the result
   (op "cert", bot/api/ai.js; nothing is stored), the page draws it with a QR code that opens #cert-<token>, where anyone can
   check the signature (op "verify"). Below 38 — the weakest section's advice instead (the result's "Keyingi qadam"). */
function mkCertBlock(res) {
  if (res.cert && !premMax()) return `<div class="mk-cert no"><span class="mk-cert-ico">${ICON.lock}</span><span><b>Sinov sertifikati — Max tarifida</b><small>${res.lv} darajasi · QR kodli PDF sertifikat</small></span><button class="btn btn-grad" data-act="prem-open" data-p="max">Max</button></div>`;
  if (!res.cert) return `<div class="mk-cert no"><span class="mk-cert-ico">${ICON.target}</span><span><b>Sertifikat uchun kamida 38 ball kerak</b><small>Eng zaif boʻlim — ${mkSk(res.weak || MK.secs[0]).uz}. Pastdagi tavsiyadan boshlang.</small></span></div>`;
  return `<div class="mk-cert"><span class="mk-cert-ico">${ICON.trophy}</span><span><b>Sinov sertifikati</b><small>${res.lv} darajasi · QR kod bilan tekshiriladi</small></span>
    <button class="btn btn-grad" data-act="mk-cert">${res.tok ? "Koʻrish" : "Olish"}</button></div>`;
}
function mkCertData(t) {
  const s = {}; MK_SECS.forEach(k => { s[k] = MK.score[k].v; });
  return { n: USERNAME || "", t: t.id, tt: t.tr, v: MK.res.v, lv: MK.res.lv, s, x: MK.strict ? 1 : 0 };
}
async function mkCert() {
  if (!premMax()) { premSheet(null, { plan: "max" }); return; }
  const t = mkTest(MK.id);
  if (!MK.res || !MK.res.cert) return;
  if (!MK.res.tok) {
    if (!mkAiUser()) { openSheet(`<div class="sheet-center"><h3>Sertifikat hisob bilan beriladi</h3><p class="muted">Sertifikat imzolanadi va QR kod orqali tekshiriladi — buning uchun hisobingizga kiring. Natijangiz saqlanib qoladi.</p><button class="btn btn-grad btn-block" data-act="guest-signup">Hisobga kirish</button></div>`); return; }
    if (!USERNAME) { toast("Sertifikatdagi ism uchun Sozlamalar → Shaxsiy maʼlumotlarda ismingizni yozing"); return; }
    toast("Sertifikat tayyorlanmoqda…");
    try { const r = await mkAiRaw({ op: "cert", cert: mkCertData(t) }, true); MK.res.tok = r.token; MK.res.cid = r.id; mkSave(); mkRender(); }
    catch (e) { toast("Sertifikatni hozir olib boʻlmadi. Keyinroq urinib koʻring"); return; }
  }
  const png = await mkCertPng(Object.assign(mkCertData(t), { d: todayKey() }), MK.res.tok, MK.res.cid).catch(() => null);
  const url = mkCertUrl(MK.res.tok), pdf = png ? mkCertPdf() : "";
  openSheet(`<h3>Sinov sertifikati</h3>${png ? `<img class="mk-cert-img" src="${png}" alt="Sinov sertifikati: ${esc(USERNAME)}, ${MK.res.lv}, ${mkN(MK.res.v)} ball">` : ""}
    <p class="muted mk-cert-note">Bu rasmiy sertifikat emas: Türkçe Yoʻl platformasidagi sinov natijasi. QR kod sertifikatni tekshirish sahifasini ochadi.</p>
    <div class="fr-actions">${pdf ? `<a class="btn btn-grad" href="${pdf}" download="turkce-yol-sertifikat-${MK.res.cid}.pdf">${ICON.download}PDF</a>` : ""}${png ? `<a class="btn btn-soft" href="${png}" download="turkce-yol-sertifikat-${MK.res.cid}.png">Rasm</a>` : ""}
    <button class="btn btn-soft" data-act="mk-cert-share">Havolani ulashish</button></div>`);
  MK_CERT_URL = url;
}
let MK_CERT_URL = "";
const mkCertUrl = tok => `https://turkceyol.web.app/#cert-${tok}`;
// A request to the AI server without the examiner's retries (the certificate, its check); auth — with the ID token
async function mkAiRaw(body, auth2) {
  const h = { "Content-Type": "application/json" };
  if (auth2) { const u = auth && auth.currentUser; if (!u) throw new Error("auth"); h.Authorization = "Bearer " + await u.getIdToken(); }
  const r = await fetch(mkAiURL(), { method: "POST", headers: h, body: JSON.stringify(body) }), j = await r.json().catch(() => ({}));
  if (!r.ok || !j.ok && body.op !== "verify") throw Object.assign(new Error("ai " + r.status), { code: r.status });
  return j;
}
let QR_P = null;
const loadQr = () => typeof qrcode === "function" ? Promise.resolve() : QR_P || (QR_P = loadScript("qrcode.js").catch(e => { QR_P = null; throw e; }));
// The certificate as a picture (1600 × 1130): the colours are the certificate's own (--cert-*), the same in a dark theme
async function mkCertPng(c, tok, id) {
  await loadQr();
  try { await document.fonts.load("800 40px Onest"); } catch (e) {}
  const W = 1600, H = 1130, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const g = cv.getContext("2d"), css = getComputedStyle(document.documentElement), col = k => css.getPropertyValue("--cert-" + k).trim();
  const F = (w, px) => `${w} ${px}px Onest, system-ui, sans-serif`, text = (t, x, y, f, c2, al = "center") => { g.font = f; g.fillStyle = c2; g.textAlign = al; g.fillText(t, x, y); };
  g.fillStyle = col("paper"); g.fillRect(0, 0, W, H);
  g.strokeStyle = col("ink"); g.lineWidth = 10; g.strokeRect(36, 36, W - 72, H - 72);
  g.strokeStyle = col("gold"); g.lineWidth = 3; g.strokeRect(60, 60, W - 120, H - 120);
  text("Türkçe Yoʻl", W / 2, 150, F(800, 46), col("ink"));
  text("turkceyol.web.app", W / 2, 192, F(500, 24), col("muted"));
  text("SINOV SERTIFIKATI", W / 2, 290, F(800, 64), col("ink"));
  text("Turk tili · CEFR multilevel formatidagi deneme imtihoni", W / 2, 338, F(500, 28), col("muted"));
  text(c.n, W / 2, 450, F(800, 62), col("accent"));
  g.fillStyle = col("gold"); g.fillRect(W / 2 - 220, 478, 440, 4);
  text(c.lv, W / 2 - 150, 610, F(800, 120), col("ink"));
  text(`${mkN(c.v)} / 75`, W / 2 + 130, 590, F(800, 64), col("ink"));
  text("umumiy ball", W / 2 + 130, 630, F(500, 26), col("muted"));
  const secs = [["Tinglash", c.s.l], ["Oʻqish", c.s.r], ["Yozish", c.s.w], ["Gapirish", c.s.s]], bw = 250;
  secs.forEach(([nm, v], i) => { const x = W / 2 + (i - 1.5) * (bw + 30); g.fillStyle = col("soft"); g.fillRect(x - bw / 2, 690, bw, 120); text(mkN(v), x, 760, F(800, 48), col("ink")); text(nm, x, 795, F(600, 24), col("muted")); });
  text(`Sana: ${c.d.split("-").reverse().join(".")}`, 120, 905, F(600, 26), col("ink"), "left");
  text(`Raqam: ${id}`, 120, 945, F(600, 26), col("ink"), "left");
  text(`Sinov: ${c.tt}`, 120, 985, F(500, 24), col("muted"), "left");
  text("Bu rasmiy sertifikat emas: Türkçe Yoʻl platformasidagi sinov natijasi (75 ballik baholash usuli).", 120, 1040, F(500, 22), col("muted"), "left");
  const q = qrcode(0, "M"); q.addData(mkCertUrl(tok)); q.make();
  const n = q.getModuleCount(), sz = 220, cell = sz / (n + 8), qx = W - 120 - sz, qy = 790;
  g.fillStyle = "#fff"; g.fillRect(qx, qy, sz, sz); g.fillStyle = col("qr");
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect(qx + (k + 4) * cell, qy + (r + 4) * cell, Math.ceil(cell), Math.ceil(cell));
  text("Tekshirish", qx + sz / 2, qy + sz + 34, F(600, 22), col("muted"));
  MK_CERT_CV = cv;
  return cv.toDataURL("image/png");
}
/* The certificate as a one-page PDF (A4 landscape): the picture as a JPEG — no library, a PDF of five objects */
let MK_CERT_CV = null;
function mkPdf(jpg, w, h) {
  const img = atob(jpg.slice(jpg.indexOf(",") + 1)), PW = 842, PH = +(PW * h / w).toFixed(2), cont = `q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
  const obj = ["<< /Type /Catalog /Pages 2 0 R >>", "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`,
    `<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n${img}\nendstream`,
    `<< /Length ${cont.length} >>\nstream\n${cont}\nendstream`];
  let out = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
  const off = obj.map((o, i) => { const at = out.length; out += `${i + 1} 0 obj\n${o}\nendobj\n`; return at; }), x = out.length;
  out += `xref\n0 ${obj.length + 1}\n0000000000 65535 f \n${off.map(o => String(o).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<< /Size ${obj.length + 1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`;
  const u8 = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) u8[i] = out.charCodeAt(i) & 255;
  return URL.createObjectURL(new Blob([u8], { type: "application/pdf" }));
}
const mkCertPdf = () => MK_CERT_CV ? mkPdf(MK_CERT_CV.toDataURL("image/jpeg", 0.92), MK_CERT_CV.width, MK_CERT_CV.height) : "";
// #cert-<token>: anyone opening the QR code sees whether this site signed the certificate, and what it says
const CERT_V = {};
function viewCert(tok) {
  let p = null;
  try { p = JSON.parse(decodeURIComponent(escape(atob(tok.split(".")[0].replace(/-/g, "+").replace(/_/g, "/"))))); } catch (e) {}
  const v = CERT_V[tok];
  if (v === undefined && mkAiURL()) {
    CERT_V[tok] = null;
    mkAiRaw({ op: "verify", token: tok }).then(j => { CERT_V[tok] = j; }, () => { CERT_V[tok] = { off: 1 }; }).then(() => { if (location.hash === "#cert-" + tok) route(); });
  }
  const st = !p ? ["no", "Sertifikat oʻqilmadi"] : v && v.ok ? ["ok", `Haqiqiy: Türkçe Yoʻl tomonidan berilgan · ${esc(v.id)}`] : v && v.off ? ["wait", "Tekshirib boʻlmadi — internetni tekshiring"] : v && !v.ok ? ["no", "Tasdiqlanmadi: bu sertifikat soxta yoki oʻzgartirilgan"] : ["wait", "Tekshirilmoqda…"];
  const q = v && v.ok ? v.p : p;
  return `${topbar()}<div><a class="back" href="#home">${ICON.back}Asosiy</a></div>
  <div class="lesson-head"><h1>Sinov sertifikati</h1></div>
  <div class="glass pad mk-certv"><p class="mk-certv-st ${st[0]}">${st[0] === "ok" ? ICON.check : ""}${st[1]}</p>
    ${q ? `<b class="mk-certv-name">${esc(q.n)}</b><div class="mk-score"><b>${mkN(q.v)}</b><small>/ 75</small></div><span class="tag ${LV_COLOR[q.lv] || "pink"}-t">${esc(q.lv)}</span>
    <div class="mk-certv-secs">${MK_SECS.map(k => `<span><b>${mkN(q.s && q.s[k])}</b><small>${mkSk(k).uz}</small></span>`).join("")}</div>
    <p class="muted">${esc(q.tt || "")}${q.d ? ` · ${esc(String(q.d).split("-").reverse().join("."))}` : ""}</p>` : ""}
    <p class="muted mk-cert-note">Bu rasmiy sertifikat emas: Türkçe Yoʻl platformasidagi sinov (deneme) natijasi. Ball 75 ballik baholash usuli boʻyicha hisoblangan.</p>
    <a class="btn btn-grad btn-block" href="#mock">Siz ham sinab koʻring</a></div>`;
}

/* ---------- Mistakes (#mock-fix) ----------
   S.mkm[key] = minute·4 + rights still needed (2 → 1 → 0 = fixed): the latest event wins a merge of two devices. A wrong
   answer in a run or in the drill needs two right ones again; a right one in a later run counts as one. */
const mkmNow = st => Math.floor(Date.now() / 60000) * 4 + st;
const mkmSt = v => v % 4;
function mkmMark(key, ok) {
  S.mkm = S.mkm || {};
  const v = S.mkm[key];
  if (!ok) S.mkm[key] = mkmNow(2);
  else if (v && mkmSt(v)) S.mkm[key] = mkmNow(mkmSt(v) - 1);
}
// The open mistakes, newest first, with their questions (a test or a question that is gone is skipped)
function mkmActive() {
  if (!mkReady()) return [];
  return Object.entries(S.mkm || {}).filter(([, v]) => mkmSt(v)).sort((a, b) => b[1] - a[1]).map(([key]) => {
    const [id, sec, k] = key.split("|"), t = mkTest(id), x = t && (sec === "l" || sec === "r") && mkQs(t, sec).find(q => q.k === k);
    return x ? { key, t, sec, x } : null;
  }).filter(Boolean);
}
function mkFixCard() {
  const n = mkmActive().length;
  if (!n) return "";
  return `<a class="glass pad mk-fixgo" href="#mock-fix"><span class="mk-entry-ico">${ICON.target}</span><span><b>Sinov xatolari · ${n} ta savol</b><small>Xato javob bergan savollaringiz va ularga oʻxshash savollar — izoh bilan</small></span>${ICON.chev}</a>`;
}
// A drill: every open mistake (up to 12), each followed by the same part's question from another test when there is one
function mkFixStart() {
  const list = mkmActive().slice(0, 12), keys = new Set(list.map(m => m.key)), items = [];
  list.forEach(m => {
    items.push(m);
    const sim = mkListed().filter(t => t.id !== m.t.id).flatMap(t => mkQs(t, m.sec).filter(x => x.pi === m.x.pi).map(x => ({ key: `${t.id}|${m.sec}|${x.k}`, t, sec: m.sec, x, sim: 1 })))
      .filter(c => mkKind(c.x) === mkKind(m.x) && !keys.has(c.key) && !items.some(i => i.key === c.key));
    if (sim.length) items.push(sim[Math.floor(Math.random() * sim.length)]);
  });
  MKF = { items, i: 0, a: null, v: "", right: 0, done: null, ord: items.map(m => m.x.q.o ? shuffle(m.x.q.o.map((_, j) => j)) : null) };
}
function viewMockFix() {
  if (!premMax()) return `${topbar()}<div><a class="back" href="#mock">${ICON.back}Imtihon sinovi</a></div><div class="notice"><b>«Xatolar ustida ishlash» — Max tarifida.</b> Har bir xato savol izohi bilan va unga oʻxshash savollar bilan qayta yechiladi.</div>${premCard({ plan: "max" })}`;
  if (!MKF || (!MKF.items.length && !MKF.done)) mkFixStart();
  const head = `${topbar()}<div><a class="back" href="#mock">${ICON.back}Imtihon sinovi</a></div>`;
  if (!MKF.items.length) return `${head}<div class="glass empty">${mascot("trophy")}<b>Xatolar yoʻq!</b><span class="muted">Sinovda xato qilgan savollaringiz shu yerga tushadi.</span><a class="btn btn-grad" href="#mock">Sinovlar</a></div>`;
  if (MKF.done) {
    const d = MKF.done, n = MKF.items.length, left = mkmActive().length;
    return `${head}<div class="glass pad mk-res">${catSVG({ pose: d.right === n ? "cheer" : "sit", cls: "mascot" })}
      <b class="mk-fix-sum">${d.right}/${n} toʻgʻri${d.xp ? ` · +${d.xp} XP` : ""}</b>
      <p class="muted">${left ? `Yana ${left} ta savol daftarda qoldi — har biriga ikki marta toʻgʻri javob bersangiz, u daftardan chiqadi.` : "Barcha xatolar tuzatildi. Ajoyib!"}</p>
      <div class="fr-actions"><a class="btn btn-ghost" href="#mock">Sinovlar</a>${left ? `<button class="btn btn-grad" data-act="mk-fagain">Yana mashq qilish</button>` : `<a class="btn btn-grad" href="#mock">Yangi sinov</a>`}</div></div>`;
  }
  const m = MKF.items[MKF.i], x = m.x, p = x.p, k = mkSk(m.sec), q = x.q, answered = MKF.a !== null, n = MKF.items.length;
  const ctxAudio = m.sec === "l" ? mkAuOf(m.x) : null;
  let body;
  if (mkKind(x) === "gap") {
    const [a, b] = q.q.split("___"), ok = answered && MKF.a === 1;
    body = `<p class="mk-gapline" lang="tr">${q.q === "___" ? `(${x.n}) ` : ""}${esc(a)}<input class="mk-in" id="mk-fin" value="${esc(MKF.v)}" autocomplete="off" autocapitalize="off" spellcheck="false" lang="tr" aria-label="Javob" ${answered ? "disabled" : ""}>${esc(b || "")}</p>
      ${answered ? `<div class="feedback ${ok ? "ok" : "no"}">${ok ? "Toʻgʻri!" : `Toʻgʻri javob: <b lang="tr">${esc(q.a.split(" / ")[0])}</b>`}</div>` : `${mkChars()}<button class="btn btn-grad btn-block" data-act="mk-fcheck">${ICON.check}Tekshirish</button>`}`;
  } else {
    const shared = q.o ? null : p.o, letters = shared && shared.some(o => o.length > 14), tiny = shared && shared.every(o => o.length <= 2), opts = q.o || p.o, ord = MKF.ord[MKF.i] || opts.map((_, j) => j);
    body = `${letters ? `<ol class="mk-legend" lang="tr">${shared.map((o, j) => `<li><b>${String.fromCharCode(65 + j)}</b>${esc(o)}</li>`).join("")}</ol>` : ""}
      <div class="mk-opts${letters || tiny ? " letters" : shared ? " row" : ""}" lang="tr">${ord.map(j => { const cls = answered ? (j === q.a ? " right" : MKF.a === j ? " wrong" : "") : "";
        return `<button class="opt${cls}" data-act="mk-fo" data-o="${j}" ${answered ? "disabled" : ""}${letters ? ` aria-label="${String.fromCharCode(65 + j)}: ${esc(shared[j])}"` : ""}>${letters ? String.fromCharCode(65 + j) : esc(opts[j])}</button>`; }).join("")}</div>
      ${answered ? `<div class="feedback ${MKF.a === q.a ? "ok" : "no"}">${MKF.a === q.a ? "Toʻgʻri!" : "Afsus — toʻgʻri javob yashil bilan belgilangan."}</div>` : ""}`;
  }
  return `${head}
  <div class="lesson-head"><div class="tags"><span class="tag ${k.c}-t">${ICON[k.ico]}${k.uz}</span><span class="tag ${m.sim ? "teal" : "pink"}-t">${m.sim ? "Oʻxshash savol" : "Xato qilingan savol"}</span></div>
    <h1>Xatolar ustida ishlash</h1></div>
  <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${MKF.i}" aria-label="Mashq"><i style="width:${Math.round(MKF.i / n * 100)}%"></i></div>
  <section class="glass pad mk-part mk-fix">
    <small class="muted">${MKF.i + 1}/${n} · ${esc(p.t)} · <span lang="tr">${esc(m.t.tr)}</span></small>
    ${ctxAudio ? `<div class="mk-audio"><button class="btn btn-grad" data-act="mk-fplay">${ICON.speak}Tinglash</button><small>Istalgancha tinglash mumkin</small></div>` : ""}
    ${m.sec === "r" && (p.text || p.title) ? `<details class="mk-ctx"${p.k === "gap" || p.text && p.text.length < 900 ? " open" : ""}><summary>Matn${p.title ? `: <span lang="tr">${esc(p.title)}</span>` : ""}</summary><article class="mk-text" lang="tr">${p.text ? mkParas(p.text) : ""}</article></details>` : ""}
    ${p.sum && mkKind(x) === "gap" ? `<article class="mk-text mk-sum"><h3>Xulosa</h3><div lang="tr">${mkParas(p.sum)}</div></article>` : ""}
    ${p.map ? mkMap(p.map) : ""}
    ${mkKind(x) === "gap" ? "" : `<p class="mk-qt" lang="tr">${esc(q.q)}</p>`}
    ${body}
    ${answered ? `<p class="mk-why">${esc(q.e)}</p><button class="btn btn-grad btn-block" data-act="mk-fnext">${MKF.i + 1 < n ? "Keyingi savol" : "Yakunlash"}</button>` : ""}
  </section>`;
}
function mkfRender() {
  const v = document.querySelector('.view[data-v="mock"]');
  if (!v || location.hash !== "#mock-fix") return;
  const box = document.createElement("div");
  box.innerHTML = viewMockFix();
  v.replaceChildren(...box.childNodes);
  CatLife.scan();
}
function mkfAnswer(ok, a) {
  const m = MKF.items[MKF.i];
  if (MKF.a !== null) return;
  MKF.a = a; if (ok) MKF.right++;
  skillLog(m.sec, ok); beep(ok ? "ok" : "no"); haptic(ok);
  // A wrong «similar» question becomes a mistake of its own
  if (!m.sim || !ok) mkmMark(m.key, ok);
  save(); mkfRender();
}
function mkfAct(act, b) {
  if (act === "mk-fagain") { MKF = null; mkfRender(); window.scrollTo(0, 0); return; }
  if (!MKF || MKF.done) return;
  const m = MKF.items[MKF.i];
  if (act === "mk-fo") mkfAnswer(+b.dataset.o === m.x.q.a, +b.dataset.o);
  else if (act === "mk-fcheck") { const v = ($("mk-fin") || {}).value || ""; if (!v.trim()) { toast("Avval javob yozing"); return; } MKF.v = v; const ok = ansMatch(v, m.x.q.a) === 2; mkfAnswer(ok, ok ? 1 : 0); }
  else if (act === "mk-fplay") { const au = mkAuOf(m.x); if (au.media) loadMedia().then(() => mkMediaPlay("fix", au, () => {})); else speakSeq(au.lines.map(l => [l[0], l[1]]), null, { rate: 1 }); }
  else if (act === "mk-fnext") {
    ttsCancel();
    if (MKF.i + 1 < MKF.items.length) { MKF.i++; MKF.a = null; MKF.v = ""; mkfRender(); window.scrollTo(0, 0); return; }
    const n = MKF.items.length, secs = [...new Set(MKF.items.map(i => i.sec))];
    const r = xpAward(secs.length === 1 && secs[0] === "l" ? "listening" : "reading", { right: MKF.right, n, key: "mkfix", sk: secs });
    MKF.done = { right: MKF.right, xp: r.xp };
    mkfRender(); window.scrollTo(0, 0);
  }
}

/* ---------- Taps and typing ---------- */
function mkChar(c) {
  const el = MK_FOCUS && document.body.contains(MK_FOCUS) ? MK_FOCUS : document.querySelector("[data-mkk],[data-mkw],#mk-fin");
  if (!el) return;
  const s = el.selectionStart ?? el.value.length, e = el.selectionEnd ?? s;
  el.setRangeText(c, s, e, "end"); el.focus();
  el.dispatchEvent(new Event("input", { bubbles: true }));
}
function mkAct(act, b) {
  if (act === "mk-start") {
    const s = b.dataset.s, id = b.dataset.id;
    if (!mkGate(id, s)) return;
    closeSheet();
    // Without a plan the free try is always ticket 1, from its listening section on as a full test
    const free = !(id && id !== "auto" ? mkCan(id) : isPrem()), run = () => free ? mkStart(PREM_FREE, "all") : mkStart(id === "auto" ? mkPick(s) : id, s);
    if (mkReady()) run();
    else { toast("Yuklanmoqda…"); loadMock().then(run, () => toast("Sinov yuklanmadi. Internetni tekshiring")); }
    return;
  }
  if (act === "mk-fs") { S.mkFs = ((S.mkFs || 0) + 1) % 3; save(); mkFsApply(); toast(["Odatiy matn", "Kattaroq matn", "Eng katta matn"][S.mkFs]); return; }
  if (act.startsWith("mk-f")) { mkfAct(act, b); return; }
  if (act === "mk-lock") { premSheet(b.dataset.id, { plan: mkNum(b.dataset.id) > PLANS.pro.n ? "max" : undefined }); return; }
  if (act === "mk-soon") { if (!mkPremOn() || premPlan() === "max" || premAdm()) toast(`${b.dataset.n}-Mock tez orada qoʻshiladi`); else premSheet(null, { plan: "max", soon: b.dataset.n }); return; }
  if (act === "mk-test-sound") { ttsCancel(); speakSeq([[MK_VOICE, MK_CHECK_TR]], () => { if (typeof AEL !== "undefined" && AEL) try { AEL.volume = 1; } catch (e) {} }, { rate: 1 }); setTimeout(mkVolApply, 60); return; }
  if (act === "mk-test-mic") { mkMicTest(); return; }
  if (act === "mk-ch") { mkChar(b.dataset.c); return; }
  if (act === "mk-strict") { S.mkStrict = !S.mkStrict; save(); b.setAttribute("aria-checked", String(S.mkStrict)); return; }
  if (act === "mk-rec") { S.mkRec = !mkRecWanted(); save(); b.setAttribute("aria-checked", String(S.mkRec)); return; }
  if (act === "mk-ai") { S.aiOk = S.aiOk !== true; save(); mkRender(); return; }
  if (act === "mk-ai-yes" || act === "mk-ai-no") {
    S.aiOk = act === "mk-ai-yes"; save();
    // Speaking without the examiner needs the browser's speech recognition: without it the intro offers to skip
    if (MK && (MK.secs[MK.si] !== "s" || S.aiOk || canListen())) mkBegin(); else mkRender();
    return;
  }
  if (act === "mk-leave-stay") { MK_LEAVE = null; closeSheet(); return; }
  if (act === "mk-leave-go") { const to = MK_LEAVE || "mock"; mkQuit(); closeSheet(); go(to); return; }

  if (!MK) return;
  const t = mkTest(MK.id), sec = MK.secs[MK.si];
  if (act === "mk-go") mkBegin();
  else if (act === "mk-again") { const which = MK.full || MK.wall || t.mini ? "all" : MK.secs[0]; MK = null; try { localStorage.removeItem(MK_KEY); } catch (e) {} mkStart(t.id, which); }
  else if (act === "mk-skip") { MK.score.s = { v: 0, p: 0, items: mkTurns(t).map(() => 0), skipped: true }; MK.secs = MK.secs.filter(s => s !== "s"); if (!MK.secs.length) { MK = null; try { localStorage.removeItem(MK_KEY); } catch (e) {} go("mock"); return; } mkDone(t); mkSave(); mkRender(true); }
  else if (act === "mk-media-retry") { MEDIA_ERR = false; loadMedia().then(() => mkRender()); mkRender(); }
  else if (act === "mk-part") { MK.pi = +b.dataset.p; mkSave(); mkRender(true); }
  else if (act === "mk-qgo") {
    const p = +b.dataset.p, n = b.dataset.n;
    if (p !== MK.pi) { MK.pi = p; mkSave(); mkRender(); }
    const q = $("mkq-" + n);
    if (q) { q.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); q.classList.remove("flash"); void q.offsetWidth; q.classList.add("flash"); }
  }
  else if (act === "mk-cond-go") mkCondGo();
  else if (act === "mk-o") { MK.ans[sec][b.dataset.k] = +b.dataset.o; mkSave(); mkRender(); }
  else if (act === "mk-end") {
    const n = +b.dataset.n;
    if (n && !b.dataset.sure) { b.dataset.sure = "1"; b.textContent = `${n} ta ${sec === "w" ? "topshiriq" : "savol"} javobsiz. Baribir yakunlansinmi?`; return; }
    mkEnd();
  }
  else if (act === "mk-play") {
    // In the strict listening stream the recordings play by themselves only
    if (mkCondOn()) return;
    const key = b.dataset.k, au = key.length > 1 && key.includes(".") ? mkQs(t, sec).find(x => sec + x.k === key).q.audio : t[sec].parts[+key.slice(1)].audio;
    mkPlayKey(key, au);
  }
  else if (act === "mk-cert") mkCert();
  else if (act === "mk-cert-share") shareLink(MK_CERT_URL, `Turk tili sinov imtihonidan ${MK && MK.res ? `${MK.res.lv} darajasi, ${mkN(MK.res.v)}/75 ball` : "natijam"} — Türkçe Yoʻl`);
  else if (act === "mk-sp-go") { if (MK.sp.st === "ready") mkSpGo(); }
  else if (act === "mk-sp-talk") { if (!MK.strict && MK.sp.st === "prep") mkSpTalk(); }
  else if (act === "mk-sp-stop") { if (!MK.strict) mkSpStop(); }
}
document.addEventListener("input", e => {
  const d = e.target.dataset;
  if (d && d.mkvol !== undefined) { S.mkVol = Math.max(0.1, Math.min(1, +e.target.value / 100)); mkVolApply(); document.querySelectorAll("[data-mkvol]").forEach(x => { if (x !== e.target) x.value = e.target.value; }); clearTimeout(MK_SAVE_T); MK_SAVE_T = setTimeout(() => { save(); mkSave(); }, 600); return; }
  if (!MK || !d || !(d.mkk || d.mkw)) return;
  if (d.mkk) {
    const [sec, k] = d.mkk.split("|"), t = mkTest(MK.id); MK.ans[sec][k] = e.target.value;
    const c = $("mk-cnt"), tab = document.querySelector(".mk-ptab.on small"), [a, n] = mkPartCount(t, sec, MK.pi);
    if (c) c.textContent = mkSecCount(t, sec) - mkUnanswered(t, sec);
    if (tab) tab.textContent = `${a}/${n}`;
    const qp = document.querySelector(`.mk-qp[data-p="${MK.pi}"][data-n="${(mkQs(t, sec).find(x => x.k === k) || {}).n}"]`);
    if (qp) qp.classList.toggle("ok", !!e.target.value);
    const qm = document.querySelector(".mk-qmap summary b"); if (qm) qm.textContent = `${mkSecCount(t, sec) - mkUnanswered(t, sec)}/${mkSecCount(t, sec)}`;
  }
  else {
    MK.ans.w[d.mkw] = e.target.value;
    const tk = mkTest(MK.id).w.tasks.find(x => x.id === d.mkw), wc = mkWords(e.target.value), el = $("mk-wc-" + d.mkw.replace(".", "-"));
    if (el) { el.textContent = wc + " soʻz"; el.className = wc ? MK_WCST[mkWc(tk, e.target.value).status][0] : ""; }
    const cc = $("mk-cc-" + d.mkw.replace(".", "-")); if (cc) cc.textContent = e.target.value.length;
    const tab = document.querySelector(".mk-ptab.on small"); if (tab) tab.textContent = (wc >= tk.min * 0.5 ? 1 : 0) + "/1";
  }
  mkSaveSoon();
});
document.addEventListener("focusin", e => { if (e.target.matches && e.target.matches("[data-mkk],[data-mkw],#mk-fin")) MK_FOCUS = e.target; });
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "mk-fin") { const b = document.querySelector('[data-act="mk-fcheck"]'); if (b) b.click(); } });
// The letter buttons keep the focus (and the phone keyboard) in the field
document.addEventListener("mousedown", e => { if (e.target.closest && e.target.closest(".mk-chars")) e.preventDefault(); });
