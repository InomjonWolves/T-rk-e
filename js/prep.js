/* Türkçe Yoʻl — «Imtihon yoʻli» (2026-12-08): a course for the Deneme sınavı, one lesson for every part of the exam
   (tayyorlov.js, loaded on demand). One of the app's scripts (js/, loaded in order by index.html).

   #prep — the four sections (Tinglash, Oʻqish, Yozish, Gapirish) and their lessons; #prep-<id> — a lesson: the strategy
   for that part of the exam, useful phrases (each can be heard), the word pack of its topic (lugat.js «ex»), then the
   practice in the exam's own format. Sets are checked at once (options, or typed answers for the lecture); a writing
   task goes through the exam's writing check (mkWriteCheck), a spoken answer through the microphone and the exam's
   speaking measure (mkSpeakScore). The lesson's score: S.prep[id] = the best % (sync: the larger number wins).
   XP like the skill's other practice (key "pr|<id>"); every answer counts for its skill. The lessons are free; at the
   end of a section the paid Deneme is offered. */
let PR_P = null, PR = null;
function loadPrep() {
  if (typeof PREP !== "undefined") return Promise.resolve();
  return PR_P || (PR_P = loadScript("tayyorlov.js").catch(e => { PR_P = null; throw e; }));
}
const prReady = () => typeof PREP !== "undefined";
const PR_SEC = { l: ["Tinglash", "Dinleme", "ear", "violet", "listening"], r: ["Oʻqish", "Okuma", "book", "sky", "reading"], w: ["Yozish", "Yazma", "type", "pink", "writing"], s: ["Gapirish", "Konuşma", "mic", "green", "speaking"] };
const prBest = id => (S.prep && S.prep[id] != null ? S.prep[id] : null);
const prUnit = id => PREP.units.find(u => u.id === id);
function prRun(id) {
  if (!PR || PR.id !== id) PR = { id, a: {}, w: {}, sp: {}, done: false, res: null };
  return PR;
}

/* ---------- The list ---------- */
// The ten Deneme sınavı tickets and the exam word pack for each one's topic (lugat.js, ex-…)
const PR_TICKETS = [[1, "Mahalla va park", "ex-cevre"], [2, "Mehmonxona", "ex-seyahat"], [3, "Kasalxona", "ex-saglik"], [4, "Avtobusda safar", "ex-seyahat"], [5, "Taʼlim", "ex-egitim"],
  [6, "Sunʼiy intellekt", "ex-dijital"], [7, "Zamonaviy kasblar", "ex-meslek"], [8, "Raqamli dunyo", "ex-dijital"], [9, "Fan va innovatsiya", "ex-bilim"], [10, "Aqlli shahar", "ex-sehir"],
  [11, "Sogʻliq va tibbiyot", "ex-saglik"], [12, "Inson va jamiyat", "ex-tartisma"], [13, "Madaniyat va anʼanalar", "ex-kultur"], [14, "Kashfiyot va adolat", "ex-bilim"],
  [15, "Meros va kundalik hayot", "ex-kultur"], [16, "Bilim, tana va sanʼat", "ex-saglik"], [17, "Muloqot va kelajak", "ex-tartisma"], [18, "Sanʼat, fan va jamiyat", "ex-kultur"],
  [19, "Shahar, tabiat va madaniyat", "ex-cevre"], [20, "Fan, sayohat va media", "ex-seyahat"]];
function viewPrepList() {
  if (!prReady()) return `${topbar()}${catLoader()}`;
  const us = PREP.units, done = us.filter(u => prBest(u.id) != null).length;
  return `${topbar()}
  <div><a class="back" href="#course">${ICON.back}Kurs</a></div>
  <div class="lesson-head"><div class="tags"><span class="tag teal-t">${ICON.trophy}Deneme sınavına tayyorlov</span><span class="tag green-t">${done}/${us.length} dars</span></div>
    <h1>Imtihon yoʻli</h1>
    <p class="sub">Multilevel imtihonining har bir qismi uchun alohida dars: qanday ishlash kerak, kerakli iboralar, soʻzlar va imtihon formatidagi mashq. Darslar bepul — tayyor boʻlgach, Deneme sınavida oʻzingizni sinang.</p></div>
  <button class="lrow glass" data-act="pr-lug"><span class="lrow-ico teal-t">${ICON.cards}</span><span class="lrow-txt"><b>Imtihon lugʻati</b><small>${LPACKS.filter(p => p.ex).length} mavzu: yoʻl tushuntirish, xat iboralari, sogʻliq, taʼlim, munozara…</small></span>${ICON.chev}</button>
  <section class="section pr-tk-sec"><div class="section-head"><h2>Mock mavzulari</h2></div>
    <p class="muted pr-tk-note">Har bir Mock bitta mavzu atrofida. Mavzu soʻzlarini oldindan oʻrganing — imtihonda matn va suhbatlar tanish boʻladi.</p>
    <div class="pr-tk">${PR_TICKETS.map(([n, uz, id]) => `<a class="pr-tk-i glass" href="#lugat-${id}"><b>${n}</b><span>${esc(uz)}</span></a>`).join("")}</div></section>
  ${Object.keys(PR_SEC).map(s => {
    const k = PR_SEC[s], list = us.filter(u => u.s === s), d = list.filter(u => (prBest(u.id) || 0) >= 60).length;
    return `<section class="section pr-sec">
      <div class="section-head"><h2><span class="pr-sec-ico ${k[3]}-t">${ICON[k[2]]}</span>${k[0]} <span class="muted" lang="tr">· ${k[1]}</span></h2><span class="tag ${k[3]}-t">${d}/${list.length}</span></div>
      <div class="list">${list.map(prRow).join("")}</div>
      ${d === list.length ? `<a class="pr-mock glass" href="#mock">${ICON.trophy}<span><b>${k[0]} boʻlimi tayyor!</b><small>Endi Deneme sınavida haqiqiy vaqt bilan sinab koʻring</small></span>${ICON.chev}</a>` : ""}
    </section>`;
  }).join("")}`;
}
function prRow(u) {
  const b = prBest(u.id), k = PR_SEC[u.s];
  return `<a class="unit glass" href="#prep-${u.id}">
    <span class="art ${k[3]}"><span style="font-size:12px">${esc(u.part.replace(/-(qism|topshiriq)/, "").replace(" va ", "+"))}</span></span>
    <span class="unit-body"><span class="unit-title">${esc(u.uz)}</span><span class="unit-sub"><span lang="tr">${esc(u.tr)}</span> · ${u.lv}${b != null ? ` · ${b}%` : ""}</span></span>
    ${b != null && b >= 60 ? `<span class="state done">${ICON.check}</span>` : ICON.chev}</a>`;
}
// The course page's door to it
function prepCard() {
  const n = prReady() ? PREP.units.length : 17, done = Object.keys(S.prep || {}).length;
  return `<a class="pr-card glass" href="#prep">
    <span class="pr-card-ico">${ICON.trophy}</span>
    <span class="pr-card-txt"><b>Imtihon yoʻli</b><small>Deneme sınavining har bir qismi uchun dars va mashq · ${done ? `${done}/${n} dars` : `${n} dars`}</small></span>${ICON.chev}</a>`;
}

/* ---------- A lesson ---------- */
const prAudio = (au, key) => `<button class="btn btn-soft pr-play" data-act="pr-play" data-k="${key}">${ICON.speak}Tinglash</button>`;
function viewPrep(id) {
  if (!prReady()) return `${topbar()}${catLoader()}`;
  const u = prUnit(id);
  if (!u) return viewPrepList();
  const r = prRun(id), k = PR_SEC[u.s], i = PREP.units.indexOf(u), next = PREP.units[i + 1], best = prBest(id);
  const pack = typeof LBY !== "undefined" && LBY[u.pack];
  return `${topbar()}
  <div><a class="back" href="#prep">${ICON.back}Imtihon yoʻli</a></div>
  <div class="lesson-head"><div class="tags"><span class="tag ${k[3]}-t">${ICON[k[2]]}${k[0]} · ${esc(u.part)}</span><span class="tag sky-t">${u.lv}</span>${best != null ? `<span class="tag green-t">eng yaxshi: ${best}%</span>` : ""}</div>
    <h1>${esc(u.uz)}</h1><p class="sub" lang="tr">${esc(u.tr)}</p></div>
  <details class="glass pad pr-how"${best == null ? " open" : ""}><summary><b>${ICON.target}Qanday ishlash kerak</b></summary>
    <ol class="pr-tips">${u.how.map(t => `<li>${esc(t)}</li>`).join("")}</ol></details>
  <section class="section"><div class="section-head"><h2>Foydali iboralar</h2></div>
    <div class="words glass">${u.ph.map(([tr, uz]) => `<div class="word pr-ph"><div><b lang="tr">${esc(tr)}</b><div class="muted">${esc(uz)}</div></div><button class="icon-btn" data-act="say" data-t="${esc(tr)}" aria-label="Tinglash">${ICON.speak}</button></div>`).join("")}</div>
    ${pack ? `<a class="lrow glass" href="#lugat-${pack.id}"><span class="lrow-ico teal-t">${ICON.cards}</span><span class="lrow-txt"><b>Mavzu lugʻati: ${esc(pack.uz)}</b><small>${LWORDS[pack.id].length} ta soʻz · yodlash va mashq</small></span>${ICON.chev}</a>` : ""}
  </section>
  <section class="section pr-practice" id="pr-practice"><div class="section-head"><h2>Mashq</h2>${r.done ? `<span class="tag ${r.res.p >= 60 ? "green" : "orange"}-t">${r.res.p}%</span>` : ""}</div>
    ${u.steps.map((st, si) => prStepHTML(u, st, si)).join("")}
    ${r.done ? prResultHTML(u, next) : `<button class="btn btn-grad btn-block" data-act="pr-check">${ICON.check}Tekshirish</button>`}
  </section>`;
}
function prStepHTML(u, st, si) {
  const r = PR, done = r.done;
  if (st.k === "write") {
    const v = r.w[si] || "", wc = (v.match(/[^\s]+/g) || []).length, res = done && r.res.w[si];
    return `<div class="glass pad pr-step">
      <p class="pr-d">${esc(st.d)}</p><p class="pr-tr" lang="tr">${esc(st.tr)}</p>
      <textarea class="pr-write" data-prw="${si}" lang="tr" rows="8" spellcheck="false" placeholder="Shu yerga turkcha yozing…"${done ? " readonly" : ""}>${esc(v)}</textarea>
      <small class="muted" id="pr-wc-${si}">${wc} soʻz · kerak: ${st.min}–${st.max}</small>
      ${res ? `<div class="pr-wres"><b>Natija: ${res.s}/100</b>${wrResultHtml(res.r, "Topshiriq talablari")}</div>${mkModel(st.m, true)}` : ""}
    </div>`;
  }
  if (st.k === "speak") {
    return `<div class="glass pad pr-step"><p class="pr-d">${esc(st.d)}</p>
      ${st.qs.map((q, qi) => { const a = (r.sp[si] || {})[qi], res = done && r.res.sp[si + "." + qi];
        return `<div class="pr-sq">
          <div class="pr-sq-q"><b lang="tr">${esc(q.q)}</b><button class="icon-btn" data-act="say" data-w="Sınav" data-t="${esc(q.q)}" aria-label="Savolni tinglash">${ICON.speak}</button></div>
          ${q.pro ? `<div class="pr-pc"><div><b>Lehte</b><ul lang="tr">${q.pro.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div><div><b>Aleyhte</b><ul lang="tr">${q.con.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div>` : ""}
          <small class="muted">Tayyorlanish ${q.prep} s · gapirish ${q.talk} s</small>
          ${done ? "" : canListen() ? `<button class="btn btn-soft pr-mic" data-act="pr-mic" data-s="${si}" data-q="${qi}">${ICON.mic}${a ? "Qayta gapirish" : "Gapirish"}</button>` : `<textarea class="pr-write" data-prs="${si}.${qi}" lang="tr" rows="3" placeholder="Bu brauzerda mikrofon ishlamaydi — javobingizni yozing">${esc(a ? a.text : "")}</textarea>`}
          ${a && a.text ? `<p class="pr-heard"><small class="muted">Eshitildi:</small> <span lang="tr">${esc(a.text)}</span></p>` : ""}
          ${res ? `<p class="pr-sres"><b>${res.s}/100</b> · ${res.wc} soʻz${res.conns ? ` · ${res.conns} bogʻlovchi` : ""}${res.hits ? ` · ${res.hits} mavzu soʻzi` : ""}</p>${mkModel(q.m, true)}` : ""}
        </div>`; }).join("")}
    </div>`;
  }
  // A set: shared audio or text, then its questions
  const typed = !!st.typed;
  return `<div class="glass pad pr-step">
    <p class="pr-d">${esc(st.d)}</p>
    ${st.au ? prAudio(st.au, si + "") : ""}
    ${st.map ? mkMap(st.map) : ""}
    ${st.tx ? `<div class="pr-tx" lang="tr">${st.tx.split("\n\n").map(p => `<p>${esc(p).replace(/\[(\d+)\]/g, "<b class=\"pr-gap\">($1) ___</b>")}</p>`).join("")}</div>` : ""}
    ${st.o && !st.qs.some(q => q.o) && st.o[0].length > 12 ? `<ol class="pr-opts" lang="tr" type="A">${st.o.map(o => `<li>${esc(o.replace(/^[A-J]\)\s*/, ""))}</li>`).join("")}</ol>` : ""}
    ${st.qs.map((q, qi) => prQHTML(st, q, si, qi, typed)).join("")}
  </div>`;
}
function prQHTML(st, q, si, qi, typed) {
  const r = PR, key = si + "." + qi, v = r.a[key], done = r.done;
  const ok = done && (typed ? ansMatch(v || "", q.a) === 2 : v === q.a);
  const opts = q.o || st.o, long = !q.o && st.o && st.o[0].length > 12, short = long || (opts || []).every(o => o.length <= 2);
  return `<div class="pr-q${done ? (ok ? " ok" : " no") : ""}">
    ${q.au ? prAudio(q.au, key) : ""}
    <p class="pr-qt"${st.quz ? "" : ' lang="tr"'}>${esc(q.q)}</p>
    ${typed ? `<input class="pr-in" data-prq="${key}" lang="tr" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(v || "")}"${done ? " readonly" : ""}>`
      : `<div class="pr-ops${short ? " letters" : ""}">${opts.map((o, oi) => `<button class="opt${v === oi ? " picked" : ""}${done && oi === q.a ? " right" : ""}" data-act="pr-pick" data-k="${key}" data-i="${oi}"${done ? " disabled" : ""} lang="tr">${esc(long ? String.fromCharCode(65 + oi) : o)}</button>`).join("")}</div>`}
    ${done ? `<p class="pr-e">${ok ? ICON.check : "✕"} ${typed && !ok ? `Toʻgʻri javob: <b lang="tr">${esc(q.a.split(" / ")[0])}</b>. ` : ""}${esc(q.e)}</p>` : ""}
  </div>`;
}
function prResultHTML(u, next) {
  const r = PR.res, k = PR_SEC[u.s];
  return `<div class="glass pad pr-res">
    ${mascot(r.p >= 60 ? "happy" : "sad")}
    <h3>${r.p >= 85 ? "Ajoyib!" : r.p >= 60 ? "Yaxshi natija!" : "Yana bir bor urinib koʻring"}</h3>
    <p class="muted">${r.n ? `${r.right}/${r.n} toʻgʻri javob. ` : ""}${r.xp ? `+${r.xp} XP` : esc(xpWhy(r.xr) || "")}</p>
    <div class="pr-res-btns"><button class="btn btn-ghost" data-act="pr-again">Qayta urinish</button>${next ? `<a class="btn btn-grad" href="#prep-${next.id}">Keyingi dars</a>` : `<a class="btn btn-grad" href="#prep">Imtihon yoʻli</a>`}</div>
    ${!next || next.s !== u.s ? `<a class="pr-mock" href="#mock">${ICON.trophy}<span><b>${k[0]} boʻlimini Deneme sınavida sinang</b><small>Haqiqiy vaqt, 0–75 ball va daraja</small></span>${ICON.chev}</a>` : ""}
  </div>`;
}

/* ---------- Answers and the check ---------- */
let PR_REC = null;
function prPlay(btn) {
  const u = prUnit(PR.id), [si, qi] = btn.dataset.k.split(".").map(Number), st = u.steps[si];
  const au = qi === undefined || isNaN(qi) ? st.au : st.qs[qi].au;
  if (btn.classList.contains("playing")) { ttsCancel(); btn.classList.remove("playing"); return; }
  document.querySelectorAll(".pr-play.playing").forEach(b => b.classList.remove("playing"));
  btn.classList.add("playing");
  speakSeq(au.map(l => [l[0], l[1]]), () => btn.classList.remove("playing"), { rate: 1 });
}
function prMic(btn) {
  const u = prUnit(PR.id), si = +btn.dataset.s, qi = +btn.dataset.q, q = u.steps[si].qs[qi];
  micCapture({ kind: "oral", tr: q.m }, btn, best => {
    if (!best || !best.text) return;
    (PR.sp[si] = PR.sp[si] || {})[qi] = { text: best.text };
    prRedraw();
  });
}
function prCheck() {
  const u = prUnit(PR.id), r = PR, sec = u.s;
  let right = 0, n = 0;
  const parts = [], res = { w: {}, sp: {} };
  // Nothing answered yet: say so instead of a 0%
  const any = Object.keys(r.a).length || Object.values(r.w).some(x => x.trim()) || Object.keys(r.sp).length;
  if (!any) { toast("Avval savollarga javob bering"); return; }
  u.steps.forEach((st, si) => {
    if (st.k === "write") {
      const x = mkWriteCheck(r.w[si] || "", st);
      res.w[si] = x; parts.push(x.s / 100); skillLog("w", x.s >= 50);
    } else if (st.k === "speak") {
      st.qs.forEach((q, qi) => {
        const a = (r.sp[si] || {})[qi], x = mkSpeakScore(a ? a.text : "", { talk: q.talk, q });
        res.sp[si + "." + qi] = x; parts.push(x.s / 100); skillLog("s", x.s >= 50);
      });
    } else {
      let ok = 0;
      st.qs.forEach((q, qi) => {
        const v = r.a[si + "." + qi], good = st.typed ? ansMatch(v || "", q.a) === 2 : v === q.a;
        if (good) ok++;
        skillLog(sec === "l" ? "l" : sec === "s" ? "s" : sec === "w" ? "w" : "r", good);
      });
      right += ok; n += st.qs.length; parts.push(ok / st.qs.length);
    }
  });
  const p = Math.round(100 * parts.reduce((a, b) => a + b, 0) / parts.length);
  const xr = xpAward(PR_SEC[sec][4], { acc: p / 100, key: "pr|" + u.id, sk: sec });
  S.prep = S.prep || {};
  if (S.prep[u.id] == null || p > S.prep[u.id]) S.prep[u.id] = p;
  save();
  Object.assign(res, { p, right, n, xp: xr.xp, xr });
  r.res = res; r.done = true;
  beep(p >= 60 ? "done" : "no");
  prRedraw();
  const el = document.querySelector(".pr-res");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
}
// Redraw the lesson where it is (no page jump)
function prRedraw() {
  const v = document.querySelector('.view[data-v="prep"]');
  if (!v) return;
  const y = window.scrollY;
  v.innerHTML = viewPrep(PR.id);
  window.scrollTo(0, y);
  CatLife.scan();
}
document.addEventListener("input", e => {
  const t = e.target;
  if (!PR || PR.done || !t.dataset) return;
  if (t.dataset.prq) PR.a[t.dataset.prq] = t.value;
  else if (t.dataset.prw) { PR.w[t.dataset.prw] = t.value; const el = $("pr-wc-" + t.dataset.prw), wc = (t.value.match(/[^\s]+/g) || []).length; if (el) el.textContent = el.textContent.replace(/^\d+/, wc); }
  else if (t.dataset.prs) { const [si, qi] = t.dataset.prs.split("."); (PR.sp[si] = PR.sp[si] || {})[qi] = { text: t.value }; }
});
function prAct(act, b) {
  if (act === "pr-lug") { LUG_LV = "EX"; go("lugat"); return true; }
  if (!PR) return false;
  if (act === "pr-pick") { if (PR.done) return true; PR.a[b.dataset.k] = +b.dataset.i; b.parentNode.querySelectorAll(".opt").forEach(o => o.classList.toggle("picked", o === b)); return true; }
  if (act === "pr-play") { prPlay(b); return true; }
  if (act === "pr-mic") { prMic(b); return true; }
  if (act === "pr-check") { prCheck(); return true; }
  if (act === "pr-again") { ttsCancel(); PR = null; prRun(location.hash.slice(6)); prRedraw(); const el = $("pr-practice"); if (el) el.scrollIntoView({ block: "start" }); return true; }
  return false;
}
