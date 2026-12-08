// Every Turkish text the site can read aloud, taken from the running app itself (so the list matches exactly what
// speak()/speakSeq() get). Output: [[voice, text], …] — voice "a" for everything, "b" for the second speaker of a dialog,
// and "p:<speaker>" for every line of a course dialog or a story in that character's own voice ("p:_" — the story's
// narrator); list.groups — the dialogs and stories in order ({id, lines: [[speaker, text], …]}) so a whole
// conversation can be recorded in one request (tools/audio-gen.js).
// Usage: node tools/audio-texts.js [out.json]   (prints counts; used by tools/audio-gen.js)
const fs = require("fs");
const path = require("path");
const { launch, openApp } = require("../tests/helpers");

async function collect() {
  const browser = await launch();
  try {
    const { page } = await openApp(browser, "#home", { noSample: true }); // the tests' old sample mock is not the site's
    await page.evaluate(() => Promise.all([loadCourse(), loadOq(), loadPlb(), loadHk(), loadMock(), loadPrep()]));
    const r = await page.evaluate(() => {
      const out = [], seen = new Set(), groups = [];
      const add = (t, v = "a", max = 600) => {
        if (typeof t !== "string") return;
        const n = audioNorm(t);
        if (!n || n.length > max || !/[a-zçğıöşü]/i.test(n)) return;
        const k = v + "|" + n;
        if (!seen.has(k)) { seen.add(k); out.push([v, n]); }
      };
      ALL.forEach(w => add(w.tr));
      LETTERS.forEach(l => add(l[1]));
      GRAMMAR.forEach(g => g.examples.forEach(e => add(e[0])));
      GUIDE_ALL.forEach(i => { [i.ex, i.neg, i.q].forEach(p => p && add(plainSfx(p[0]))); });
      Object.values(BX).forEach(list => list.forEach(x => { if (x.t === "t" && x.ans) add(x.ans[0]); if (x.t === "o" && x.s) add(x.s); }));
      COURSE.units.forEach(u => {
        u.sections.forEach(s => s.blocks.forEach(b => {
          if (b.dlg) {
            const who = [], g = { id: u.id + ":" + groups.length, lines: [] };
            b.dlg.forEach(([spk, t]) => { if (!who.includes(spk)) who.push(spk); add(t); if (who.indexOf(spk) % 2 === 1) add(t, "b"); add(t, "p:" + spk); g.lines.push([spk, audioNorm(t)]); });
            groups.push(g);
          }
          (b.gloss || []).forEach(g => add(g[0]));
          (b.ex || []).forEach(e => Array.isArray(e) && add(e[0]));
        }));
        if (u.reading && u.reading.text) add(u.reading.text);
      });
      OQ.forEach(t => { t.text.split("\n\n").forEach(p => add(p)); (t.gloss || []).forEach(g => add(g[0])); });
      // Stories: every line in its speaker's voice (men "b", women and the narrator "a"), the lines questions leave too
      HK.forEach(h => {
        const g = { id: "hk:" + h.id, lines: [], cast: h.cast };
        h.s.forEach(x => { const ln = Array.isArray(x) ? x : hkLineOf(x); if (ln) { add(ln[1], hkVoice(h, ln[0])); add(ln[1], "p:" + (ln[0] || "_")); g.lines.push([ln[0] || "_", audioNorm(ln[1])]); } });
        groups.unshift(g);
      });
      // Mock exams: every listening line in its speaker's own voice only (the exam plays "p:<speaker>"); each
      // conversation is one group, so two speakers are recorded together
      MOCK.tests.forEach(t => (t.l ? t.l.parts : []).forEach((p, pi) => [p.audio].concat(p.qs.map(q => q.audio)).forEach((au, j) => {
        if (!au || au.media) return; // a recording (media/index.json) needs no voice
        const g = { id: `mk:${t.id}:${pi}:${j}`, lines: [], cast: au.cast };
        au.lines.forEach(([who, tr]) => { add(tr, "p:" + who); g.lines.push([who, audioNorm(tr)]); });
        groups.push(g);
      })));
      // …the speaking section: the examiner ("Sınav", MK_VOICE) reads every question (and a picture task's three
      // questions, mkReadOf) and the sound check; the model answers in the candidate's voice ("Aday") — long answers too
      const say = (g, who, tr, max) => { add(tr, "p:" + who, max); g.lines.push([who, audioNorm(tr)]); };
      const chk = { id: "mk:check", lines: [] };
      say(chk, MK_VOICE, MK_CHECK_TR); groups.push(chk);
      // …and the cues of the voiced tickets: «Birinci soru.», «Birinci konuşmacı.» (mkCueOf, 2026-12-08)
      const cue = { id: "mk:cue", lines: [] }, cueSeen = new Set();
      MOCK.tests.forEach(t => mkCueTexts(t).forEach(tr => { if (!cueSeen.has(tr)) { cueSeen.add(tr); say(cue, MK_VOICE, tr); } }));
      if (cue.lines.length) groups.push(cue);
      // Every ticket's questions first (the exam reads them aloud), then the model answers (heard only on request)
      const sm = [];
      MOCK.tests.forEach(t => {
        if (!t.s) return;
        const q = { id: `mk:${t.id}:sq`, lines: [] }, m = { id: `mk:${t.id}:sm`, lines: [] };
        mkTurns(t).forEach(x => { mkReadOf(x).forEach(tr => say(q, MK_VOICE, tr)); if (x.q.m) say(m, "Aday", x.q.m, 1500); });
        (t.w ? t.w.tasks : []).forEach(tk => { if (tk.m) say(m, "Aday", tk.m, 1800); }); // the writing models (2026-12-07)
        groups.push(q); sm.push(m);
      });
      groups.push(...sm);
      // «Imtihon yoʻli» (tayyorlov.js): its listening in the speakers' own voices, the phrases, the speaking questions
      // read by the examiner and the model answers in the candidate's voice
      PREP.units.forEach(u => {
        u.ph.forEach(p => add(p[0]));
        u.steps.forEach((st, si) => {
          [[st.au, `pr:${u.id}:${si}`]].concat((st.qs || []).map((q, qi) => [q.au, `pr:${u.id}:${si}:${qi}`])).forEach(([au, id]) => {
            if (!au) return;
            const g = { id, lines: [] };
            au.forEach(([who, tr]) => say(g, who, tr, 1500)); // the lecture is long
            groups.push(g);
          });
          if (st.k === "speak") { const g = { id: `pr:${u.id}:${si}:s`, lines: [] }; st.qs.forEach(q => { say(g, MK_VOICE, q.q); if (q.m) say(g, "Aday", q.m, 1800); }); groups.push(g); }
          if (st.k === "write" && st.m) { const g = { id: `pr:${u.id}:${si}:w`, lines: [] }; say(g, "Aday", st.m, 1800); groups.push(g); }
        });
      });
      // Placement test: listening comprehension sentences from its own bank
      Object.values(PLB).forEach(b => (b.l || []).forEach(x => add(x.t)));
      // Listening/speaking items built at run time from the course (dialog lines, oral answers)
      try { lsItems("auto").forEach(it => add(it.t)); } catch (e) {}
      add("Merhaba! Türkçe öğreniyorum.");
      return { out, groups };
    });
    // The mock exams' listening first (the app's strongest part, played once in the real exam), then the stories
    // (unshift above keeps them in reverse: the story order of the file), then the rest
    const mk = r.groups.filter(g => g.id.startsWith("mk:")), pr = r.groups.filter(g => g.id.startsWith("pr:")), hk = r.groups.filter(g => g.id.startsWith("hk:")).reverse(), rest = r.groups.filter(g => !/^(mk|pr|hk):/.test(g.id));
    r.out.groups = mk.concat(pr, hk, rest);
    return r.out;
  } finally { await browser.close(); }
}
module.exports = { collect };
if (require.main === module) collect().then(list => {
  const chars = list.reduce((a, x) => a + x[1].length, 0);
  console.log(`${list.length} ta matn (a: ${list.filter(x => x[0] === "a").length}, b: ${list.filter(x => x[0] === "b").length}, qahramonlar: ${list.filter(x => x[0].startsWith("p:")).length}), ${chars} belgi; dialog va hikoyalar: ${list.groups.length}`);
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(list));
}).catch(e => { console.error(e); process.exit(1); });
