// Imtihon sinovi (mock.js + js/exam.js): the tests' data, the whole run section by section (clock, listening limit,
// a run left half-way starts anew), scoring 0–75 with a level, the review, XP and S.mk, single-section runs
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { ROOT, launch, openApp } = require("./helpers");

let browser;
before(async () => { browser = await launch(); });
after(async () => { await browser.close(); });

const MOCK = vm.runInNewContext(fs.readFileSync(path.join(ROOT, "mock.js"), "utf8") + ";MOCK", {});
// The old sample test lives on for the tests only (tests/helpers.js adds it to the page); it is checked like the site's
const SAMPLE = JSON.parse(fs.readFileSync(path.join(__dirname, "fixtures", "mock-sample.json"), "utf8"));
MOCK.tests.unshift(SAMPLE);
const VOICES = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "audio-voice.json"), "utf8"));

test("mock: four sections, valid answers, explanations, speakers with voices, task patterns", () => {
  const sc = MOCK.scale;
  assert.equal(sc.max, 75);
  sc.bands.forEach(([lv, min], i) => { assert.ok(min > 0 && min < sc.max, lv); if (i) assert.ok(min < sc.bands[i - 1][1], "bands go down"); });
  assert.equal(new Set(MOCK.tests.map(t => t.id)).size, MOCK.tests.length);
  for (const t of MOCK.tests) {
    assert.match(t.id, /^[a-z0-9]+$/);
    assert.ok(t.tr && t.uz);
    // The multilevel exam's frame: listening 45 minutes, reading 60, writing 60 (three tasks), 35 questions each.
    // A test may come section by section (the rest later): only a draft or a test with some sections lacks one
    assert.ok(t.l || t.r || t.w || t.s, t.id);
    if (!t.draft && t.id === "1") assert.ok(t.l && t.r && t.w && t.s, "the sample test is whole");
    if (t.l) assert.equal(t.l.min, 45, t.id);
    if (t.r) assert.equal(t.r.min, 60, t.id);
    if (t.w) assert.deepEqual([t.w.min, t.w.tasks.length], [60, 3], t.id);
    for (const sec of ["l", "r"]) {
      if (!t[sec]) continue;
      assert.ok(t[sec].min > 0 && t[sec].parts.length >= 3, `${t.id} ${sec}`);
      let n = 0;
      for (const p of t[sec].parts) {
        assert.ok(p.t && p.d && ["mc", "gap"].includes(p.k), `${t.id} ${sec} ${p.t}`);
        let heard = !!p.audio;
        if (p.sum) assert.ok(p.qs.some(q => q.k === "gap"), `${p.t}: a summary has gaps`);
        if (p.map) { assert.equal(p.o.length, p.map.boxes.length, `${p.t}: a letter for every building`); p.map.boxes.forEach(b => assert.ok(b.x >= 0 && b.y >= 0 && b.x + b.w <= p.map.w && b.y + b.h <= p.map.h, b.l)); }
        for (const q of p.qs) {
          const at = `${t.id} ${sec} ${p.t}: ${q.q.slice(0, 30)}`, k = q.k || p.k;
          n++;
          assert.ok(q.e && q.e.length > 10, `${at}: explanation`);
          assert.ok(["mc", "gap"].includes(k), at);
          if (k === "gap") { assert.equal(q.q.split("___").length, 2, `${at}: one gap`); assert.ok(typeof q.a === "string" && q.a.trim(), at); }
          else { const o = q.o || p.o; assert.ok(o && o.length >= (o === p.o && /Doğru/.test(o[0]) ? 2 : 3), `${at}: options`); assert.ok(Number.isInteger(q.a) && q.a >= 0 && q.a < o.length, `${at}: answer`); }
          // Listening: the part's audio, the question's own, or the extract heard just before (two questions per extract)
          heard = heard || !!q.audio;
          if (sec === "l") assert.ok(heard, `${at}: listening needs audio`);
        }
        for (const au of [p.audio].concat(p.qs.map(q => q.audio)).filter(Boolean)) {
          // A recording: its id in media/index.json, an optional piece of it; a whole-section recording in every part
          if (au.media) { assert.match(au.media, /^[a-z0-9-]+$/, `${t.id}: media id`); assert.ok(!au.to || au.to > (au.from || 0), `${t.id}: media piece`); if (au.once) assert.ok(t[sec].parts.every(x => x.audio && x.audio.once && x.audio.media === au.media), `${t.id}: once in every part`); continue; }
          for (const [who, line] of au.lines) {
            assert.ok(au.cast[who], `${t.id}: ${who} has no gender in cast`);
            assert.ok(VOICES.cast[who], `${t.id}: ${who} has no voice in tools/audio-voice.json`);
            assert.ok(line.length > 5 && line.length < 600);
          }
        }
      }
      assert.equal(n, 35, `${t.id} ${sec}: ${n} questions`);
    }
    if (t.w) assert.ok(t.w.min > 0 && t.w.tasks.length >= 2);
    for (const tk of t.w ? t.w.tasks : []) {
      assert.ok(tk.id && tk.t && tk.d && tk.tr && tk.min < tk.max && require("../cefr.js").WLIM[tk.id], tk.id);
      assert.ok(tk.need.length >= 3, tk.id);
      tk.need.forEach(([l, src]) => { assert.ok(l); new RegExp(src); });
    }
    const wc = x => x.trim().split(/\s+/).filter(w => /[a-zçğıöşüA-ZÇĞİÖŞÜ]/.test(w)).length;
    for (const tk of t.w ? t.w.tasks : []) assert.ok(tk.m && wc(tk.m) >= tk.min && wc(tk.m) <= tk.max, `${t.id} ${tk.id}: model answer ${tk.m ? wc(tk.m) : 0} words`);
    for (const p of t.s ? t.s.parts : []) {
      assert.ok(p.t && p.d && p.talk >= 20 && p.prep >= 0, p.t);
      (p.pics || []).forEach(k => assert.match(k, /^[a-z]+$/));
      p.qs.forEach(q => { assert.ok(q.q); new RegExp(q.kw); if (q.pro) assert.equal(q.pro.length, q.con.length); assert.ok(q.m && wc(q.m) >= (q.talk || p.talk) * 0.7, `${q.q}: model answer`); });
    }
    assert.notEqual(t.id, "fix", "#mock-fix is the mistakes drill");
  }
});

// Answers that are all right, written into the run as the page would
const allRight = sec => `(() => { const t = mkTest(MK.id); mkQs(t, "${sec}").forEach(x => { MK.ans["${sec}"][x.k] = mkKind(x) === "gap" ? x.q.a.split(" / ")[0] : x.q.a; }); mkSave(); mkRender(); })()`;
const GOOD = {
  "1.1": "Merhaba Selin! Gelecek ay gelmene çok sevindim. Bence bizim evde kalabilirsin, çünkü evimiz büyük ve sessiz. Ayrıca şehrimizde güzel bir müze ve büyük bir park var, onları mutlaka görmelisin. Cumartesi akşam saat yedide buluşalım mı? Sonra birlikte eski çarşıda yemek yeriz. Başka bir planın olursa bana yaz, ona göre değiştiririz. Görüşürüz, sevgiler!",
  "1.2": "Sayın Yetkili, on mart tarihinde sitenizden bir çamaşır makinesi sipariş ettim. Sipariş numaram 48213. Ancak makine iki hafta geç geldi ve kutuyu açtığımda kapağının çatlak olduğunu gördüm. Bu durum beni çok üzdü, çünkü makineyi hemen kullanmam gerekiyordu. Ayrıca kargo şirketini birkaç kez aradım ama kimse yardımcı olmadı. Müşteri hizmetlerinize de iki e-posta gönderdim, fakat henüz bir cevap alamadım. Ürünün fotoğraflarını bu e-postanın ekinde bulabilirsiniz. Makineyi kutusuyla birlikte sakladım, bu yüzden geri göndermek kolay olacaktır. Makineyi hâlâ kullanamıyorum ve evde çamaşırlar birikiyor. Bu nedenle makinenin en kısa sürede yenisiyle değiştirilmesini rica ediyorum. Eğer bu mümkün değilse, ödediğim paranın iade edilmesini talep ediyorum. Ayrıca bu gecikme için bir açıklama bekliyorum. Sorunun bir hafta içinde çözülmesini umuyorum. Cevabınızı sabırla bekliyorum. Saygılarımla, Dilnoza Karimova",
  "2": "Bence çocukların yabancı dili erken yaşta öğrenmesi çok faydalıdır. Çünkü küçük çocuklar yeni sesleri ve kelimeleri daha kolay taklit eder. Örneğin ilkokulun ilk yılında İngilizce şarkılar öğrenen bir çocuk, ileride bu dili daha rahat konuşur. Ayrıca erken başlayan öğrenciler farklı kültürleri merak eder ve dünyaya daha açık bakar. Bu yüzden yabancı dil derslerinin oyunlarla ve hikâyelerle başlaması gerekir. Öte yandan bazı uzmanlar, önce ana dilin iyice öğrenilmesi gerektiğini savunuyor. Onlara göre iki dili aynı anda öğrenen çocuklar bazen kelimeleri karıştırıyor. Ancak araştırmalar, bu karışıklığın kısa sürdüğünü ve çocukların zamanla iki dili de başarıyla kullandığını gösteriyor. Bununla birlikte ana dil derslerinin de ihmal edilmemesi gerekir. Okullar her iki dile de yeterli zaman ayırmalıdır. Örneğin haftada birkaç saat yabancı dil, geri kalan derslerde ise ana dil kullanılabilir. Öğretmenlerin de bu konuda iyi yetiştirilmesi çok önemlidir, çünkü küçük yaştaki çocuklara ders vermek özel bir beceri ister. Aileler de evde kitap okuyarak ana dili desteklemelidir. Sonuç olarak yabancı dili erken yaşta öğrenmek çocuklara büyük avantaj sağlar. Kısacası, ana dil ve yabancı dil birbirinin rakibi değil, birbirini tamamlayan iki beceridir. Bu nedenle ikisini birlikte ve dengeli bir şekilde öğretmek en doğru yoldur."
};
// An achievement may be celebrated at the end of a section: its window would cover the next button
const calm = page => page.evaluate(() => { for (let i = 0; i < 6 && !document.getElementById("celebrate").hidden; i++) nextCelebrate(); });
const SPOKEN = "Boş zamanlarımda kitap okumayı ve arkadaşlarımla yürüyüş yapmayı çok seviyorum çünkü bu beni rahatlatıyor ayrıca hafta sonları müzik dinliyorum ve bazen film izliyorum";

test("mock: the full test from the home page — always strict, sections in order, the listening stream (each recording twice), a reload, automatic speaking turns, scores, review, XP, certificate", async () => {
  const { page, errors } = await openApp(browser, "#home", { sr: true });
  await page.waitForSelector(".mk-deneme");
  await page.click(".mk-dn-go");
  await page.waitForSelector(".mk-intro");
  assert.match(await page.textContent(".mk-intro"), /Tinglash/);
  assert.match(await page.textContent(".mk-intro"), /har biri 2 marta\), toʻxtatib boʻlmaydi\./);
  assert.match(await page.textContent(".mk-next"), /keyingi boʻlim oʻzi boshlanadi/);
  assert.equal(await page.locator('.mk-intro [data-act="mk-test-mic"]').count(), 1, "the microphone check for the speaking to come");
  assert.equal(await page.locator(".mk-road .mk-rs").count(), 4);
  assert.equal(await page.locator(".mk-road .mk-rs.now").count(), 1);
  assert.equal(await page.locator('.mk-intro [data-act="mk-test-sound"]').count(), 1, "the sound check before listening");
  assert.deepEqual(await page.evaluate(() => [MK.full, MK.strict, MK.id]), [true, true, "1"]);
  // The home page's numbers are the test's own
  assert.equal(await page.evaluate(() => { const t = mkTest("1"); return MK_SECS.every(s => MOCK_INFO[s][0] === mkSecCount(t, s) && MOCK_INFO[s][1] === mkSecMin(t, s)); }), true);
  // Before a section starts, nothing runs and the menu stays
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains("mk-run")), false);
  // Listening: the recordings play by themselves one after another, each twice, with no button to stop or replay them
  await page.evaluate(() => { MK_GAP = 20; speakSeq = (lines, done) => setTimeout(done, 30); });
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector(".mk-bar #mk-time");
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains("mk-run")), true);
  assert.equal(await page.isVisible(".nav"), false);
  assert.match(await page.textContent("#mk-time"), /^(45:00|44:5\d)$/);
  await page.waitForSelector(".mk-cond");
  assert.equal(await page.locator('[data-act="mk-play"]').count(), 0, "no play buttons in the stream");
  await page.waitForFunction(() => MK.cond && MK.cond.done, null, { timeout: 20000 });
  assert.equal(await page.evaluate(() => mkCondItems(mkTest("1")).every(it => MK.plays[it.key] === 2)), true, "every recording twice");
  assert.match(await page.textContent(".mk-cond.done"), /Audio tugadi/);
  // The question map: question 1 is in part 1, whatever part the stream ended on
  await page.click(".mk-qmap summary");
  await page.click('.mk-qp[data-n="1"]');
  assert.equal(await page.evaluate(() => MK.pi), 0);
  // One answer by tap (a reload would start the test anew — the next test)
  const first = await page.evaluate(() => { const x = mkQs(mkTest(MK.id), "l")[0]; return MK.ord["l" + x.k].indexOf(x.q.a); });
  await page.click(`.mk-q >> nth=0 >> .opt >> nth=${first}`);
  assert.equal(await page.locator(".mk-q >> nth=0 >> .opt.picked").count(), 1);
  assert.equal(await page.locator('.mk-qp.ok[data-n="1"]').count(), 1);
  assert.equal(await page.evaluate(() => MK.plays["l0.0"]), 2);
  assert.match(await page.textContent(".mk-where small"), /^1\/4-boʻlim · 1\/35 javob$/);
  assert.equal(await page.locator(".mk-cond.done").count(), 1, "a finished stream stays finished");
  // A gap answer typed with the Turkish letter buttons
  await page.click('.mk-nav [data-act="mk-part"][data-p="1"]');
  await page.fill(".mk-in >> nth=4", "per");
  await page.click('.mk-chars [data-c="ş"]');
  await page.type(".mk-in >> nth=4", "embe");
  assert.equal(await page.evaluate(() => MK.ans.l["1.4"]), "perşembe");
  assert.equal(await page.textContent("#mk-cnt"), "2", "the bar counts typed answers too");
  // Everything right; the clock running out ends the section
  await page.evaluate(allRight("l"));
  // …and reading starts by itself, its clock running: no intro, no start button
  await page.evaluate(() => { MK.dl = Date.now() + 1200; });
  await page.waitForFunction(() => MK.si === 1 && MK.phase === "run", null, { timeout: 5000 });
  await calm(page);
  assert.equal(await page.evaluate(() => MK.score.l.v), 75);
  assert.equal(await page.locator(".mk-intro, [data-act=mk-go]").count(), 0);
  await page.waitForSelector(".mk-bar #mk-time");
  assert.match(await page.textContent("#mk-time"), /^(60:00|59:5\d)$/);
  assert.match(await page.textContent("#toast"), /Tinglash yakunlandi · Oʻqish boshlandi/);
  // Reading: some wrong — the end asks once when answers are missing
  await page.evaluate(allRight("r"));
  await page.evaluate(() => { const x = mkQs(mkTest("1"), "r").find(q => q.k === "3.0"); delete MK.ans.r["0.0"]; delete MK.ans.r["0.1"]; MK.ans.r["3.0"] = (x.q.a + 1) % x.q.o.length; MK.pi = 4; mkRender(); });
  await page.click('[data-act="mk-end"]');
  assert.match(await page.textContent('[data-act="mk-end"]'), /2 ta savol javobsiz/);
  await page.click('[data-act="mk-end"]');
  await page.waitForSelector(".mk-write");
  await calm(page);
  const r = await page.evaluate(() => Object.assign({ want: CEFR.receptive(MK.score.r.ok.map(o => +o), mkBetas(mkTest("1"), "r")) }, MK.score.r));
  assert.equal(r.n - r.right, 3);
  assert.deepEqual([r.v, r.th, r.z], [r.want.v, r.want.th, r.want.th], "Rasch: θ on the questions' difficulties, Z with μ 0 and σ 1");
  // Writing: started by itself; the live word count, then the check
  assert.match(await page.textContent(".mk-privacy"), /telefon raqami/);
  await page.fill(".mk-write", GOOD["1.1"]);
  assert.match(await page.textContent("#mk-wc-1-1"), /^\d+ soʻz$/);
  assert.equal(await page.textContent("#mk-cc-1-1"), String(GOOD["1.1"].length), "characters counted too");
  assert.equal(await page.evaluate(() => document.querySelector("#mk-wc-1-1").classList.contains("ok")), true);
  await page.evaluate(g => { MK.ans.w["1.2"] = g["1.2"]; MK.ans.w["2"] = g["2"]; MK.pi = 2; mkRender(); }, GOOD);
  await page.evaluate(s => { MK_READ_MS = 0; let n = 0; window.__say = () => (n++ ? "" : s); window.__bells = 0; const b0 = beep; beep = (k, f) => { if (k === "bell" && f) __bells++; return b0(k, f); }; }, SPOKEN);
  await page.click('[data-act="mk-end"]');
  await page.waitForSelector(".mk-speak");
  await calm(page);
  const w = await page.evaluate(() => MK.score.w);
  assert.ok(w.items.every(s => s >= 50), `writing ${w.items}`);
  assert.equal(w.v, await page.evaluate(raw => CEFR.writing18to75(raw), w.raw), "three tasks' 0–18 → 0–75");
  // Speaking: started by itself; every turn by itself — the question read, preparation, the microphone on and off; no buttons
  await page.waitForFunction(() => MK.sp.st === "prep", null, { timeout: 5000 });
  assert.equal(await page.locator('[data-act="mk-sp-talk"], [data-act="mk-sp-stop"], [data-act="mk-sp-again"]').count(), 0);
  await page.evaluate(() => { MK.sp.until = Date.now(); });
  await page.waitForFunction(() => MK.sp.st === "talk" && MK_MIC && MK_MIC.text.length > 20, null, { timeout: 5000 });
  assert.equal(await page.evaluate(() => __bells), 1, "a bell rings as the recording starts (even with sound effects off)");
  assert.equal(await page.locator('[data-act="mk-sp-stop"]').count(), 0);
  await page.evaluate(() => { MK.sp.until = Date.now(); });
  await page.waitForFunction(() => MK.sp.i === 1 && MK.sp.st !== "wait", null, { timeout: 6000 });
  assert.match(await page.evaluate(() => MK.ans.s[0].text), /kitap okumayı/);
  assert.equal(await page.locator(".mk-spdots li.done").count(), 1);
  await page.evaluate(() => { MK_SP_N++; const t = mkTurns(mkTest("1")); t.forEach((x, i) => { if (i) MK.ans.s[i] = { text: x.q.m }; }); MK.sp = { i: t.length - 1, st: "fin" }; mkRender(); });
  assert.match(await page.textContent(".mk-spfin"), /Gapirish yakunlandi[^]*1-savol[^]*soʻz eshitildi/);
  await page.click('.mk-spfin [data-act="mk-end"]');
  // The result: the score, the level, sections, the review, XP and the saved best
  await page.waitForSelector(".mk-res");
  await calm(page);
  const res = await page.evaluate(() => ({ res: MK.res, v: MK.secs.map(s => MK.score[s].v), mk: S.mk["1"], xp: MK.secs.map(s => MK.xp[s]), sk: S.sk.l[1], n: mkN(MK.res.v), sraw: MK.score.s.raw, sv: MK.score.s.v, s36: CEFR.speaking36to75(MK.score.s.raw) }));
  assert.equal(res.res.v, Math.round(res.v.reduce((a, x) => a + x, 0) / 4 * 100) / 100, "the final score: the four sections' average");
  assert.equal(res.sv, res.s36, "speaking 0–36 → 0–75");
  assert.ok(res.res.v >= 38, `score ${res.res.v}`);
  assert.equal(res.res.cert, true);
  assert.ok(["B1", "B2", "C1"].includes(res.res.lv));
  assert.deepEqual([res.mk.b, res.mk.l, res.mk.n], [res.res.v, res.res.v, 1]);
  assert.equal(res.mk.s.l, 75);
  assert.ok(res.xp.every(x => x > 0), `xp ${res.xp}`);
  assert.ok(res.sk >= 21, "listening answers counted for the skill");
  assert.match(await page.textContent(".mk-score"), new RegExp(`^${res.n}\\s*/\\s*75$`));
  assert.match(await page.textContent(".mk-cert"), /Sinov sertifikati/);
  assert.match(await page.textContent(".mk-rvbox >> nth=0"), /θ = .* logit · Z = /);
  assert.equal(await page.locator(".mk-srow").count(), 4);
  assert.equal(await page.locator(".mk-rvbox").count(), 4);
  assert.equal(await page.locator(".mk-rv.no").count(), 3);
  assert.equal(await page.isVisible(".nav"), true);
  // The list shows the best result on the test's card
  await page.click('a.btn[href="#mock"]');
  await page.waitForSelector(".mk-card");
  assert.match(await page.textContent(".mk-card-top small"), new RegExp(`Eng yaxshi: ${res.n}`));
  // …and so does the home page
  await page.evaluate(() => { location.hash = "#home"; });
  await page.waitForSelector(".mk-dn-best");
  assert.match(await page.textContent(".mk-dn-best"), new RegExp(`${res.n}/75`));
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: one section only; leaving half-way asks first, then drops the run — a reload too: the test starts anew", async () => {
  const { page, errors } = await openApp(browser, "#mock-1");
  await page.waitForSelector(".mk-test");
  await page.click('[data-act="mk-start"][data-s="r"]');
  assert.match(await page.textContent(".mk-intro"), /Yarmida chiqsangiz, javoblar saqlanmaydi/);
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector(".mk-bar");
  assert.equal(await page.evaluate(() => localStorage.getItem("ty-mock-run")), null, "a run under way is not kept");
  await page.evaluate(() => { MK.ans.r["0.0"] = 1; });
  // The exit asks; staying keeps the run and its answers on the same page
  await page.click(".mk-exit");
  await page.waitForSelector("#sheet:not([hidden]) .mk-leave");
  assert.equal(await page.evaluate(() => location.hash), "#mock-1");
  await page.click('[data-act="mk-leave-stay"]');
  assert.equal(await page.evaluate(() => [document.getElementById("sheet").hidden, MK.ans.r["0.0"], !!document.querySelector(".mk-bar")].join()), "true,1,true");
  // Leaving: the run is gone; back on the test its start page, not the run
  await page.click(".mk-exit");
  await page.click('[data-act="mk-leave-go"]');
  await page.waitForSelector(".mk-cards");
  assert.equal(await page.evaluate(() => [MK, localStorage.getItem("ty-mock-run"), document.documentElement.classList.contains("mk-run")].join()), ",,false");
  await page.evaluate(() => { location.hash = "#mock-1"; });
  await page.waitForSelector(".mk-test");
  // The browser's back button asks too
  await page.click('[data-act="mk-start"][data-s="r"]');
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector(".mk-bar");
  await page.evaluate(() => history.back());
  await page.waitForSelector("#sheet:not([hidden]) .mk-leave");
  assert.ok(await page.evaluate(() => location.hash === "#mock-1" && MK && MK.phase === "run"));
  await page.click('[data-act="mk-leave-stay"]');
  // A reload (or the app closed) drops it: the test starts anew
  await page.reload();
  await page.waitForSelector(".mk-test");
  assert.equal(await page.evaluate(() => MK), null);
  await page.click('[data-act="mk-start"][data-s="r"]');
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector(".mk-bar");
  assert.deepEqual(await page.evaluate(() => [MK.secs.join(), Object.keys(MK.ans.r).length]), ["r", 0]);
  await page.evaluate(allRight("r"));
  await page.click('[data-act="mk-part"][data-p="4"]');
  await page.click('[data-act="mk-end"]');
  await page.waitForSelector(".mk-res");
  await calm(page);
  assert.match(await page.textContent(".mk-res"), /Oʻqish boʻlimi/);
  assert.equal(await page.locator(".mk-srow").count(), 0);
  const mk = await page.evaluate(() => S.mk["1"]);
  assert.equal(mk.s.r, 75);
  assert.equal(mk.b, undefined, "one section is not a full test");
  // A finished run stays: its result is there after a reload, and leaving it asks nothing
  assert.ok(await page.evaluate(() => JSON.parse(localStorage.getItem("ty-mock-run")).phase === "done"));
  await page.reload();
  await page.waitForSelector(".mk-res");
  await page.click('a.btn[href="#mock"]');
  await page.waitForSelector(".mk-cards");
  assert.equal(await page.evaluate(() => document.getElementById("sheet").hidden), true);
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: strict listening — the stream stops when leaving and goes on from there, any part open, the map, letters given twice, volume, text size, the clock runs away from the page", async () => {
  const { page, errors } = await openApp(browser, "#mock-1");
  await page.waitForSelector('[data-act="mk-strict"]');
  await page.click('[data-act="mk-strict"]');
  assert.equal(await page.getAttribute('[data-act="mk-strict"]', "aria-checked"), "true");
  await page.click('[data-act="mk-start"][data-s="l"]');
  await page.waitForSelector(".mk-intro");
  assert.match(await page.textContent(".mk-intro"), /har biri 2 marta/);
  assert.equal(await page.locator(".mk-road").count(), 0, "one section: no steps");
  // Each recording lasts long enough for the exit dialog below (a slow server: between two recordings nothing plays)
  await page.evaluate(() => { MK_GAP = 20; speakSeq = (lines, done) => setTimeout(done, 3000); });
  await page.click('[data-act="mk-go"]');
  await page.waitForFunction(() => MK_PLAYING);
  assert.match(await page.textContent(".mk-cond"), /Eshittirilmoqda: 1-qism[^]*1\/2-marta/);
  // The exit asks; staying does not stop the stream
  await page.click(".mk-exit");
  await page.waitForSelector("#sheet:not([hidden]) .mk-leave");
  await page.click('[data-act="mk-leave-stay"]');
  assert.ok(await page.evaluate(() => !!MK_PLAYING));
  await page.evaluate(() => { speakSeq = (lines, done) => setTimeout(done, 20); });
  await page.waitForFunction(() => MK.cond && MK.cond.done, null, { timeout: 20000 });
  assert.equal(await page.evaluate(() => MK.plays["l0.0"]), 2);
  // Any part, back and forth; the map opens the question's part
  assert.equal(await page.locator(".mk-ptab:disabled").count(), 0);
  await page.click('.mk-ptab[data-p="0"]');
  assert.equal(await page.locator('.mk-nav [data-act="mk-part"][data-p="1"]').count(), 1);
  await page.click(".mk-qmap summary");
  const q20 = await page.evaluate(() => mkQs(mkTest("1"), "l").find(x => x.n === 20).pi);
  await page.click('.mk-qp[data-n="20"]');
  assert.equal(await page.evaluate(() => MK.pi), q20);
  assert.equal(await page.locator("#mkq-20.flash").count(), 1);
  // Matching: a letter already given to another question is marked with that question's number
  const dup = await page.evaluate(() => {
    const t = mkTest("1"), pi = t.l.parts.findIndex(p => p.o && !p.qs.some(q => q.o) && p.o.length >= p.qs.length), qs = mkQs(t, "l").filter(x => x.pi === pi);
    MK.pi = pi; MK.ans.l[qs[0].k] = 1; MK.ans.l[qs[1].k] = 1; mkRender(); return qs.map(x => x.n);
  });
  assert.equal(await page.locator(".mk-dup").count(), 2);
  assert.match(await page.textContent(".mk-dup >> nth=0"), new RegExp(`B javobi ${dup[1]}-savolda ham belgilangan`));
  assert.equal(await page.getAttribute(`#mkq-${dup[0]} .opt.used`, "data-u"), String(dup[1]));
  // The volume (kept on this device) and the text size
  await page.evaluate(() => { const r = document.querySelector("[data-mkvol]"); r.value = "40"; r.dispatchEvent(new Event("input", { bubbles: true })); });
  assert.equal(await page.evaluate(() => S.mkVol), 0.4);
  await page.click(".mk-fs");
  assert.equal(await page.evaluate(() => document.documentElement.dataset.mkfs), "1");
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector(".mk-qt")).fontSize), "18px");
  // The deadline counts: when it passes, the section ends
  await page.evaluate(() => { MK.dl = Date.now() + 1500; });
  await page.waitForSelector(".mk-res", { timeout: 6000 });
  assert.match(await page.textContent(".mk-res"), /Qatʼiy rejim/);
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: the list — a random test, numbered cards, how it is scored; reading beside the questions; practice speaking with its own buttons", async () => {
  const { page, errors } = await openApp(browser, "#mock");
  await page.waitForSelector(".mk-cards");
  assert.equal(await page.locator(".mk-steps li").count(), 4);
  assert.equal(await page.locator(".mk-card").count(), await page.evaluate(() => MOCK.tests.filter(t => !t.draft && !t.mini).length));
  assert.match(await page.textContent(".mk-card-n"), /^1$/);
  assert.match(await page.textContent(".mk-how"), /Rasch[^]*0–18[^]*0–36/);
  await page.click('.mk-start [data-act="mk-start"][data-id="auto"]');
  await page.waitForSelector(".mk-intro");
  assert.deepEqual(await page.evaluate(() => [MK.full, MK.strict]), [true, true]);
  // Reading: a long passage beside its questions, in its own scroll
  await page.evaluate(() => { MK = null; localStorage.removeItem(MK_KEY); mkStart("1", "r"); mkBegin(); MK.pi = mkTest("1").r.parts.findIndex(p => p.text && p.text.length > 500); mkRender(true); });
  await page.waitForSelector(".mk-split .mk-pane .mk-text");
  assert.equal(await page.getAttribute(".mk-pane", "tabindex"), "0");
  await page.setViewportSize({ width: 1280, height: 800 });
  const box = await page.evaluate(() => { const a = document.querySelector(".mk-pane").getBoundingClientRect(), b = document.querySelector(".mk-qpane").getBoundingClientRect(); return [a.right <= b.left, Math.abs(a.top - b.top) < 4, document.documentElement.scrollWidth <= innerWidth]; });
  assert.deepEqual(box, [true, true, true], "the passage left, the questions right");
  await page.setViewportSize({ width: 390, height: 844 });
  // Speaking in practice: «Tayyorman» skips the preparation, «Tugatdim» ends the answer
  await page.evaluate(() => { MK_READ_MS = 0; MK = null; localStorage.removeItem(MK_KEY); mkStart("1", "s"); });
  await page.waitForSelector('[data-act="mk-go"]');
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector('[data-act="mk-sp-talk"]', { timeout: 5000 });
  await page.click('[data-act="mk-sp-talk"]');
  await page.waitForSelector('[data-act="mk-sp-stop"]');
  await page.click('[data-act="mk-sp-stop"]');
  await page.waitForFunction(() => MK.sp.i === 1, null, { timeout: 5000 });
  assert.ok(await page.evaluate(() => "0" in MK.ans.s));
  assert.deepEqual(errors, []);
  await page.close();
});

// A microphone stand-in: getUserMedia and MediaRecorder that hand over a short recording
const REC = `if (!navigator.mediaDevices) Object.defineProperty(navigator, "mediaDevices", { value: {} });
navigator.mediaDevices.getUserMedia = async () => ({ getTracks: () => [{ stop() {} }] });
window.MediaRecorder = class { constructor() { this.state = "inactive"; } start() { this.state = "recording"; }
  stop() { this.state = "inactive"; setTimeout(() => { this.ondataavailable && this.ondataavailable({ data: new Blob(["x"], { type: "audio/webm" }) }); this.onstop && this.onstop(); }, 10); } };`;

test("mock: history and its chart, the change since last time, the mistakes drill, writing criteria, models, own recording", async () => {
  const now = Date.now(), mkh = {};
  mkh[(now - 5 * 864e5).toString(36)] = { t: "1", v: 30, s: { l: 30, r: 32, w: 28, s: 30 }, f: 1, x: 0 };
  mkh[(now - 2 * 864e5).toString(36)] = { t: "1", v: 41, s: { l: 44, r: 40, w: 38, s: 42 }, f: 1, x: 0 };
  const { page, errors } = await openApp(browser, "#mock-1", { sr: true, init: REC, state: { mkh } });
  await page.waitForSelector(".mk-hist");
  assert.equal(await page.locator(".mk-chart .mk-ch-dot").count(), 2);
  assert.equal(await page.locator(".mk-hrow").count(), 2);
  assert.match(await page.textContent(".mk-ch-title"), /\+11/);
  // A full run with four wrong answers in listening and reading, the model texts as writing, a recorded first answer
  await page.click('[data-act="mk-start"][data-s="all"]');
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector(".mk-bar");
  await page.evaluate(s => { MK_READ_MS = 0; let n = 0; window.__say = () => (n++ ? "" : s); }, SPOKEN);
  const wrong = await page.evaluate(() => {
    const t = mkTest("1"), bad = [];
    ["l", "r"].forEach(s => mkQs(t, s).forEach((x, i) => { const miss = i === 2 || (s === "r" && i < 2); if (miss) bad.push(`1|${s}|${x.k}`);
      MK.ans[s][x.k] = miss ? (mkKind(x) === "gap" ? "yok" : (x.q.a + 1) % (x.q.o || x.p.o).length) : mkKind(x) === "gap" ? x.q.a.split(" / ")[0] : x.q.a; }));
    t.w.tasks.forEach(tk => { MK.ans.w[tk.id] = tk.m; });
    ["l", "r", "w"].forEach(s => { MK.si = MK.secs.indexOf(s); MK.phase = "run"; mkEnd(); });
    return bad;
  });
  await page.waitForFunction(() => MK.si === 3 && MK.phase === "run");
  await calm(page);
  await page.waitForSelector(".mk-speak");
  await page.waitForFunction(() => MK.sp.st === "prep", null, { timeout: 5000 });
  await page.evaluate(() => { MK.sp.until = Date.now(); });
  await page.waitForFunction(() => MK.sp.st === "talk" && MK_MIC && MK_MIC.text.length > 20, null, { timeout: 5000 });
  await page.evaluate(() => { MK.sp.until = Date.now(); });
  await page.waitForFunction(() => MK.sp.i === 1 && MK_RECS[0], null, { timeout: 6000 });
  await page.evaluate(() => { MK_SP_N++; const t = mkTurns(mkTest("1")); t.forEach((x, i) => { if (i) MK.ans.s[i] = { text: x.q.m }; }); MK.sp = { i: t.length - 1, st: "fin" }; mkRender(); });
  assert.equal(await page.locator(".mk-spfin .mk-myrec audio").count(), 1, "the recording before confirming");
  await page.click('[data-act="mk-end"]');
  await page.waitForSelector(".mk-res");
  await calm(page);
  // The change since the last full run, the history grows
  assert.ok(await page.locator(".mk-score .mk-delta").count());
  assert.match(await page.textContent(".mk-res"), /Oldingi urinish/);
  assert.equal(await page.evaluate(() => Object.keys(S.mkh).length), 3);
  // Writing: the agency's five criteria per task, the length note, the detailed check folded, the model answers score high
  assert.equal(await page.locator(".mk-rub .mk-rrow").count(), 15);
  assert.equal(await page.locator(".mk-wcnote").count(), 3);
  assert.equal(await page.locator(".mk-model").count(), 3 + 8);
  const models = await page.evaluate(() => mkTest("1").w.tasks.map(tk => mkWriteCheck(tk.m, tk).s));
  assert.ok(models.every(s => s >= 80), `model answers ${models}`);
  assert.equal(await page.locator(".mk-rvbox >> nth=3 >> .mk-myrec audio").count(), 1, "the recording is in the review");
  // Mistakes: the four wrong questions; two right answers clear each
  assert.deepEqual((await page.evaluate(() => mkmActive().map(m => m.key))).sort(), wrong.sort());
  assert.equal(wrong.length, 4);
  assert.match(await page.textContent(".mk-fixgo"), /4 ta savol/);
  const fixAll = async () => {
    for (let g = 0; g < 30; g++) {
      const done = await page.evaluate(() => {
        if (!MKF || MKF.done) return true;
        const m = MKF.items[MKF.i];
        if (MKF.a === null) {
          if (mkKind(m.x) === "gap") { document.getElementById("mk-fin").value = m.x.q.a.split(" / ")[0]; document.querySelector('[data-act="mk-fcheck"]').click(); }
          else document.querySelector(`[data-act="mk-fo"][data-o="${m.x.q.a}"]`).click();
        }
        document.querySelector('[data-act="mk-fnext"]').click();
        return false;
      });
      if (done) break;
    }
  };
  await page.click(".mk-fixgo");
  await page.waitForSelector(".mk-fix");
  assert.match(await page.textContent(".mk-fix"), /Afsus|Tinglash|Matn|\?/);
  await fixAll();
  await page.waitForSelector(".mk-fix-sum");
  // Every mistake, plus a similar question from another test where its part has one (test 10 is listed too)
  const nf = await page.evaluate(() => MKF.items.length);
  assert.ok(nf >= 4 && nf <= 8, String(nf));
  assert.match(await page.textContent(".mk-fix-sum"), new RegExp(`${nf}/${nf}`));
  assert.match(await page.textContent(".mk-res"), /Yana 4 ta savol/);
  await page.click('[data-act="mk-fagain"]');
  await fixAll();
  await page.waitForSelector(".mk-fix-sum");
  assert.match(await page.textContent(".mk-res"), /Barcha xatolar tuzatildi/);
  assert.equal(await page.evaluate(() => mkmActive().length), 0);
  // A wrong answer in the drill sends the question back: two right answers needed again
  await page.evaluate(() => { mkmMark("1|r|0.0", false); MKF = null; location.hash = "#mock"; });
  await page.waitForSelector(".mk-fixgo");
  assert.match(await page.textContent(".mk-fixgo"), /1 ta savol/);
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: the home page shows the exam first — the Deneme card only; one section starts from #mock; no extra card in Mashq", async () => {
  const { page, errors } = await openApp(browser, "#home");
  await page.waitForSelector(".mk-hub");
  // Right after the greeting, before everything else
  assert.equal(await page.evaluate(() => { const v = document.querySelector('.view[data-v="home"]'), a = [...v.children]; return a.indexOf(v.querySelector(".mk-hub")) === a.indexOf(v.querySelector(".greet")) + 1; }), true);
  // No separate skill tiles on the home page (2026-12-01): the Deneme card lists the sections
  assert.equal(await page.locator(".mk-sk, .mk-sks").count(), 0);
  assert.doesNotMatch(await page.textContent(".mk-hub"), /Yoki bitta koʻnikmani sinang/);
  assert.equal(await page.locator('.mk-hub a[href="#mock"]').count(), 1);
  assert.equal(await page.evaluate(() => typeof MOCK), "undefined", "the tests load only when needed");
  // One skill from the list of tests: the writing section, not strict unless chosen
  await page.click('.mk-hub a[href="#mock"]');
  await page.waitForSelector(".mk-cards");
  await page.click('.mk-card-top[href="#mock-1"]');
  await page.waitForSelector(".mk-test");
  await page.click('[data-act="mk-start"][data-s="w"]');
  await page.waitForSelector(".mk-intro");
  assert.match(await page.textContent(".mk-intro"), /Yozish/);
  assert.deepEqual(await page.evaluate(() => [MK.secs.join(), MK.full, MK.strict]), ["w", false, false]);
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector(".mk-situ");
  // Home asks first; leaving drops the run and the card offers a new test
  await page.evaluate(() => { location.hash = "#home"; });
  await page.waitForSelector("#sheet:not([hidden]) .mk-leave");
  await page.click('[data-act="mk-leave-go"]');
  await page.waitForSelector('.mk-dn-go[data-act="mk-start"]');
  assert.equal(await page.evaluate(() => MK), null);
  // The speaking section draws its pictures, the listening map its letters
  await page.evaluate(() => { mkStart("1", "s"); });
  await page.waitForSelector('[data-act="mk-go"]');
  await page.click('[data-act="mk-go"]');
  await page.evaluate(() => { MK.sp = { i: 3, st: "ready" }; mkRender(true); });
  assert.equal(await page.locator(".mk-pics.two .mk-pic svg").count(), 2);
  assert.equal(await page.evaluate(() => mkTurns(mkTest("1"))[3].talk), 45, "a question's own time");
  await page.evaluate(() => { MK = null; localStorage.removeItem(MK_KEY); mkStart("1", "l"); });
  await page.click('[data-act="mk-go"]');
  await page.evaluate(() => { MK.pi = mkTest("1").l.parts.findIndex(p => p.map); mkRender(true); });
  assert.equal(await page.locator(".mk-map .mk-mb").count(), 7);
  assert.equal(await page.locator(".mk-q >> nth=0 >> .mk-opts.letters .opt").count(), 7);
  await page.evaluate(() => { mkQuit(); location.hash = "#practice"; });
  await page.waitForSelector(".sk-tile");
  assert.equal(await page.locator(".mk-entry").count(), 0);
  assert.deepEqual(errors, []);
  await page.close();
});

// A recorder that hands over a real WAV (0.6 s, 22 kHz) — the page turns it into 16 kHz WAV for the examiner
const WAVREC = `if (!navigator.mediaDevices) Object.defineProperty(navigator, "mediaDevices", { value: {} });
navigator.mediaDevices.getUserMedia = async () => ({ getTracks: () => [{ stop() {} }] });
window.__wav = () => { const r = 22050, n = Math.round(r * 0.6), b = new DataView(new ArrayBuffer(44 + n * 2)), w = (o, s) => { for (let i = 0; i < s.length; i++) b.setUint8(o + i, s.charCodeAt(i)); };
  w(0, "RIFF"); b.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, r, true); b.setUint32(28, r * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, "data"); b.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) b.setInt16(44 + i * 2, Math.round(Math.sin(i / r * 2 * Math.PI * 440) * 12000), true); return b.buffer; };
window.MediaRecorder = class { constructor() { this.state = "inactive"; this.mimeType = "audio/wav"; } start() { this.state = "recording"; }
  stop() { this.state = "inactive"; setTimeout(() => { this.ondataavailable && this.ondataavailable({ data: new Blob([__wav()], { type: "audio/wav" }) }); this.onstop && this.onstop(); }, 10); } };`;
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64");
const SAID = "Ben İzmir'de yaşıyorum ve Türkçe öğreniyorum çünkü işim için lazım. Hafta sonu kitap okuyorum, spor yapıyorum.";

test("mock: the AI examiner — the choice, a handwritten page read from a photo, writing and speaking on the exam's criteria", async () => {
  const { page, errors } = await openApp(browser, "#mock-1", { noSR: true, init: WAVREC });
  await page.waitForSelector(".mk-test");
  const seen = [];
  await page.route("https://ai.test/**", r => {
    const b = JSON.parse(r.request().postData());
    seen.push({ op: b.op, auth: r.request().headers().authorization, b });
    let out = null;
    if (b.op === "ocr") out = { text: "Sayın Müdür,\n\nsalonun yeni saatleri bana uygun degil. [?] Saygılarımla", unclear: 1, turkish: true };
    else if (b.op === "write" && b.task.id !== "2") out = { b: b.task.id === "1.1" ? { ta: 4, gr: 3, lx: 3, co: 4, sp: 3 } : { ta: 3, gr: 3, lx: 3, co: 3, sp: 3 }, level: "B1", points: b.task.need.map((_, i) => i !== 1), errors: [{ wrong: "degil", right: "değil", type: "spelling", why: "ğ harfi tushib qolgan" }], fixed: b.text.replace("degil", "değil"), good: ["Uslub toʻgʻri"], tips: ["Koʻproq bogʻlovchi ishlating"], summary: "Topshiriq asosan bajarilgan." };
    else if (b.op === "speak") out = { said: SAID, b: { pr: 4, fl: 3, gr: 3, lx: 3, co: 4 }, level: "B1", points: b.q.points.map(() => true), errors: [{ wrong: "lazım", right: "gerekli", type: "word", why: "Rasmiyroq soʻz" }], good: [], tips: ["Misol keltiring"], summary: "Yaxshi javob.", mix: ["kerak"], off: false, model: "Ben İzmir'de yaşıyorum ve Türkçe öğreniyorum, çünkü işimde buna ihtiyaç duyuyorum." };
    if (!out) return r.fulfill({ status: 429, contentType: "application/json", body: JSON.stringify({ error: "quota" }) });
    return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, model: "m", r: out }) });
  });
  // A guest is told the examiner needs an account; a signed-in learner chooses once
  await page.evaluate(() => { window.AI_URL = "https://ai.test/api/ai"; });
  await page.click('[data-act="mk-start"][data-s="w"]');
  await page.waitForSelector(".mk-intro .mk-ai-card [data-act=guest-signup]");
  await page.evaluate(() => { USER = { uid: "u1" }; auth = { currentUser: { uid: "u1", emailVerified: true, providerData: [{ providerId: "google.com" }], getIdToken: async () => "tok" } }; mkRender(); });
  await page.waitForSelector('[data-act="mk-ai-yes"]');
  assert.equal(await page.locator('[data-act="mk-go"]').count(), 0);
  await page.click('[data-act="mk-ai-yes"]');
  await page.waitForSelector(".mk-bar");
  assert.equal(await page.evaluate(() => [MK.ai, S.aiOk].join()), "true,true");
  const letter = "Merhaba Ayşe! Nasılsın? Spor salonundaki değişiklikleri duydun mu? Artık salon sabah dokuzda açılıyor ve akşam altıda kapanıyor. Bu benim için çok kötü çünkü işten çıktıktan sonra gidemiyorum. Sen ne düşünüyorsun? Belki başka bir salona birlikte gideriz. Hafta sonu kahve içelim, konuşuruz. Görüşürüz!";
  await page.fill('[data-mkw="1.1"]', letter);
  // 1.2: a photo of a page written by hand — read into the field, the learner's mistakes kept
  await page.click('[data-act="mk-part"][data-p="1"]');
  await page.setInputFiles('input[data-mkp="1.2"]', { name: "sahifa.png", mimeType: "image/png", buffer: PNG });
  await page.waitForSelector(".mk-ocr-note");
  assert.match(await page.inputValue('[data-mkw="1.2"]'), /^Sayın Müdür,\n\nsalonun yeni saatleri bana uygun degil/);
  assert.match(await page.textContent(".mk-ocr-note"), /1 ta soʻz/);
  assert.equal(seen[0].op, "ocr");
  assert.equal(seen[0].auth, "Bearer tok");
  assert.equal(seen[0].b.images[0].mime, "image/jpeg");
  await page.evaluate(() => { MK.ans.w["2"] = mkTest("1").w.tasks[2].m; mkSave(); });
  await page.click('[data-act="mk-part"][data-p="2"]');
  await page.click('[data-act="mk-end"]');
  if (!(await page.locator(".mk-res").count())) await page.click('[data-act="mk-end"]');
  await page.waitForSelector(".mk-res", { timeout: 15000 });
  await calm(page);
  const w = await page.evaluate(() => { const t = mkTest("1"), tk = t.w.tasks[2]; return { v: MK.score.w.v, raw: MK.score.w.raw, ai: MK.score.w.ai, items: t.w.tasks.map(x => mkWriteTask(t, x).score), wc: t.w.tasks.map(x => mkWriteTask(t, x).wc.status), h: CEFR.taskScore(mkWriteCheck(tk.m, tk).b, mkWc(tk, tk.m).cap), short: (() => { const k = t.w.tasks[1], c = mkWc(k, MK.ans.w[k.id]); return [c.wc, mkShortCap(c.wc, mkWcLo(k), c.cap)]; })() }; });
  // 1.1: five bands 4 3 3 4 3 → 3,4 (the length fits); 1.2: far too short — the cap of 3 shrinks with the square of the
  // length (2026-12-06); 2: the quota was spent → the site's rules
  assert.ok(w.short[0] < 20 && w.short[1] < 0.2, JSON.stringify(w.short));
  assert.deepEqual(w.items, [3.4, w.short[1], w.h]);
  assert.deepEqual(w.wc, ["mos", "keskin_buzilgan", "mos"]);
  assert.equal(w.ai, 2);
  assert.equal(w.raw, Math.round((3.4 + w.short[1] + w.h) * 100) / 100);
  assert.equal(w.v, await page.evaluate(raw => CEFR.writing18to75(raw), w.raw));
  assert.equal(seen.filter(s => s.op === "write").length, 3);
  assert.match(seen.find(s => s.op === "write" && s.b.task.id === "1.2").b.task.tr, /müdür/i);
  assert.equal(seen.find(s => s.op === "write" && s.b.task.id === "1.2").b.task.formal, true);
  await page.click(".mk-rvbox summary");
  assert.equal(await page.locator(".mk-errs").count(), 2);
  assert.equal(await page.locator(".mk-rub .mk-rrow").count(), 15, "five criteria a task — the examiner's for two, the site's for the third");
  assert.match(await page.locator(".mk-fixed mark").first().textContent(), /değil/);
  assert.ok(await page.locator(".mk-pts li.no").count() >= 2);
  assert.match(await page.textContent(".mk-rvbox"), /qoʻlyozma/);
  assert.match(await page.textContent(".mk-rvbox .mk-ocr-note.err"), /bepul limit tugadi/);
  assert.match(await page.textContent(".mk-note"), /AI imtihonchi/);

  // Speaking: every answer recorded and graded in the background, no speech recognition in this browser
  await page.evaluate(() => { MK = null; localStorage.removeItem("ty-mock-run"); mkStart("1", "s"); });
  await page.waitForSelector(".mk-intro .mk-aisw");
  assert.equal(await page.locator(".mk-intro .notice").count(), 0, "the examiner needs no speech recognition");
  await page.evaluate(() => { MK_READ_MS = 0; MK_BELL_MS = 0; });
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector(".mk-speak");
  const n = await page.evaluate(() => mkTurns(mkTest("1")).length);
  for (let i = 0; i < n; i++) {
    await page.waitForFunction(i => MK.sp.i === i && MK.sp.st !== "wait", i);
    await page.evaluate(() => { if (MK.sp.st === "ready") mkSpGo(); mkSpPrep(); if (MK.sp.st === "prep") mkSpTalk(); });
    await page.waitForSelector("#mk-lvl");
    await page.evaluate(() => mkSpStop());
    await page.waitForFunction(i => MK.as && MK.as[i] && !MK.as[i].busy, i);
    if (!i) assert.equal(await page.evaluate(() => MK.as[0].said), SAID);
  }
  await page.waitForSelector(".mk-spfin");
  await page.click('[data-act="mk-end"]');
  await page.waitForSelector(".mk-res", { timeout: 15000 });
  await calm(page);
  const s = await page.evaluate(SAID => ({ v: MK.score.s.v, raw: MK.score.s.raw, ai: MK.score.s.ai, talks: mkTurns(mkTest("1")).map(x => x.talk),
    off: mkTurns(mkTest("1")).map(x => mkHonest(SAID, mkTurnSrc(x), (x.q.kw || "").split("|").filter(Boolean).map(k => mkRe(k))).topic === 0) }), SAID);
  // Bands pr 4 fl 3 gr 3 lx 3 co 4 → 3,4; how much was said limits it (2026-12-05): under 0,2 words a second — A1 (1),
  // under 0,45 — A2 (2), under 0,7 — task and coherence B1 (co 4 → 3: 3,2); band × 6 = 0–36. The same answer to a
  // question it is not about (2026-12-08): coherence at most 1
  const words = SAID.split(/\s+/).length, r2 = x => Math.round(x * 100) / 100;
  const per = s.talks.map((tk, i) => { const lo = words < tk * 0.2 ? r2(words / (tk * 0.2)) : null, b = lo != null ? [lo, lo, lo, lo, lo] : words < tk * 0.45 ? [2, 2, 2, 2, 2] : [4, 3, 3, 3, words < tk * 0.7 ? 3 : 4];
    if (s.off[i]) b[4] = Math.min(b[4], 1); return b.reduce((a, x) => a + x, 0) / 5; });
  assert.equal(s.ai, n);
  assert.equal(s.raw, Math.round(6 * per.reduce((a, x, i) => a + x * s.talks[i], 0) / s.talks.reduce((a, x) => a + x, 0) * 100) / 100);
  assert.equal(s.v, await page.evaluate(raw => CEFR.speaking36to75(raw), s.raw));
  const sp = seen.filter(x => x.op === "speak");
  assert.equal(sp.length, n);
  const wav = Buffer.from(sp[0].b.audio.data, "base64");
  assert.equal(wav.toString("latin1", 0, 4), "RIFF");
  assert.equal(wav.readUInt32LE(24), 16000, "resampled to 16 kHz");
  assert.ok(sp[n - 1].b.q.points.some(p => /^Lehte:/.test(p)) && sp[n - 1].b.q.points.some(p => /^Aleyhte:/.test(p)));
  assert.equal(sp[n - 1].b.q.lv, "C1");
  // a celebration may still come after the result (an achievement) — it would cover the summary
  await calm(page);
  await page.evaluate(() => document.querySelector(".mk-rvbox summary").click());
  assert.equal(await page.locator(".mk-rvbox .mk-rub .mk-rrow").count(), 5 * n);
  assert.match(await page.textContent(".mk-rvbox"), /Talaffuz[^]*Ravonlik[^]*Mantiqiy bogʻliqlik/);
  assert.match(await page.textContent(".mk-rvbox"), /Umumiy baho: \d+(,\d+)?\/36 →/);
  assert.match(await page.textContent(".mk-rvbox .mk-flag.warn"), /Boshqa tildagi soʻzlar: kerak/);
  assert.equal(await page.locator(".mk-rvbox .mk-c1").count(), n, "a C1 answer built on the learner's own ideas");
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: listening and reading by the Rasch model — the questions' difficulties by level, θ and Z shown, right answers by level", async () => {
  const { page, errors } = await openApp(browser, "#mock-1");
  await page.waitForSelector(".mk-test");
  await page.click('[data-act="mk-start"][data-s="l"]');
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector(".mk-bar");
  // Every A2 and B1 question right, every B2 and C1 one wrong
  const lv = await page.evaluate(() => {
    const t = mkTest("1");
    mkQs(t, "l").forEach(x => { const ok = x.p.lv === "A2" || x.p.lv === "B1"; MK.ans.l[x.k] = mkKind(x) === "gap" ? (ok ? x.q.a.split(" / ")[0] : "yok") : ok ? x.q.a : (x.q.a + 1) % (x.q.o || x.p.o).length; });
    mkEnd();
    return t.l.parts.map(p => p.lv);
  });
  assert.deepEqual(lv, ["A2", "B1", "B1", "B1", "B2", "C1"]);
  await page.waitForSelector(".mk-res");
  await calm(page);
  const sc = await page.evaluate(() => Object.assign({ b: mkBetas(mkTest("1"), "l"), lv: mkLevel(MK.score.l.v) }, MK.score.l));
  assert.equal(sc.right, 23);
  // The first difficulties: within each level's range, rising through it (A2 −2,2…−1,3, B1 −1,2…−0,3, B2 −0,2…+1, C1 +1,1…+2,5)
  assert.deepEqual([sc.b[0], sc.b[7], sc.b[8], sc.b[22], sc.b[23], sc.b[28], sc.b[29], sc.b[34]], [-2.2, -1.3, -1.2, -0.3, -0.2, 1, 1.1, 2.5]);
  const want = require("../cefr.js").receptive(sc.ok.map(o => +o), sc.b);
  assert.deepEqual([sc.th, sc.v], [want.th, want.v]);
  assert.deepEqual(sc.lvs, { A2: [8, 8], B1: [15, 15], B2: [0, 6], C1: [0, 6] });
  assert.match(await page.textContent(".mk-ladder .mk-lseg.on"), new RegExp(sc.lv));
  await page.click(".mk-rvbox summary");
  assert.equal(await page.locator(".mk-lva").count(), 4);
  assert.equal(await page.locator(".mk-lva.ok").count(), 2);
  assert.equal(await page.locator(".mk-plist li").count(), 6);
  assert.match(await page.textContent(".mk-rasch"), new RegExp(`θ = ${String(Math.round(sc.th * 100) / 100).replace(".", ",").replace("-", "−")} logit`));
  // The cohort's μ and σ (mock-calib.json) count only from 200 learners
  assert.deepEqual(await page.evaluate(() => { const t = mkTest("1"); MOCK_CAL = { tests: { 1: { l: { n: 199, mu: 0.5, sigma: 1.2 }, r: { n: 240, mu: 0.5, sigma: 1.2 } } } }; const a = [mkCal(t, "l"), mkCal(t, "r")]; MOCK_CAL = null; return a; }), [{ mu: 0, sigma: 1 }, { mu: 0.5, sigma: 1.2 }]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: the practice certificate — 38+ signed by the server, drawn with a QR code, checked at #cert-; an edit is caught; below 38 the advice", async () => {
  const ai = require("../bot/api/ai.js"), env = { TG_BOT_TOKEN: "123:test" };
  const { page, errors } = await openApp(browser, "#mock-1");
  await page.waitForSelector(".mk-test");
  const calls = [];
  await page.route("https://ai.test/**", async r => {
    const b = JSON.parse(r.request().postData());
    calls.push(b.op);
    const out = await ai.handle(b, r.request().headers().authorization ? "u1" : "-", env);
    return r.fulfill({ status: out.code, contentType: "application/json", body: JSON.stringify(out.body) });
  });
  // A finished full test (scores set directly): 60 · 55 · 47 · 52 → 53,5, B2
  const fin = sc => page.evaluate(sc => {
    window.AI_URL = "https://ai.test/api/ai"; USER = { uid: "u1" }; USERNAME = "Dilnoza Karimova";
    auth = { currentUser: { uid: "u1", emailVerified: true, providerData: [{ providerId: "google.com" }], getIdToken: async () => "tok" } };
    MK = null; localStorage.removeItem("ty-mock-run"); mkStart("1", "all");
    MK_SECS.forEach((s, i) => { MK.score[s] = { v: sc[i], p: sc[i] / 75, items: [], ok: [] }; });
    MK.si = 3; mkDone(mkTest("1")); mkSave(); mkRender(true);
  }, sc);
  await fin([60, 55, 47, 52]);
  await page.waitForSelector(".mk-res .mk-cert");
  await calm(page);
  assert.deepEqual(await page.evaluate(() => [MK.res.v, MK.res.lv, MK.res.cert, MK.res.weak]), [53.5, "B2", true, "w"]);
  assert.match(await page.textContent(".mk-score"), /^53,5\s*\/\s*75$/);
  await page.click('[data-act="mk-cert"]');
  await page.waitForSelector(".mk-cert-img");
  assert.match(await page.getAttribute(".mk-cert-img", "src"), /^data:image\/png;base64,/);
  assert.equal(await page.evaluate(() => typeof qrcode), "function", "the QR library came only now");
  assert.deepEqual(calls, ["cert"]);
  // …and as a one-page PDF: the picture inside, the cross-reference table where it says
  const pdf = await page.evaluate(async () => { const a = document.querySelector('.sheet a[download$=".pdf"]'), b = new Uint8Array(await (await fetch(a.href)).arrayBuffer()), s = Array.from(b, c => String.fromCharCode(c)).join("");
    return { head: s.slice(0, 8), tail: s.slice(-6), xref: s.indexOf("xref\n") === +s.match(/startxref\n(\d+)/)[1], obj4: s.indexOf("4 0 obj") === +s.match(/xref\n0 6\n(?:\d{10} \d{5} [nf] \n){4}(\d{10})/)[1], jpg: s.includes("/DCTDecode") && s.includes("\xFF\xD8\xFF") }; });
  assert.deepEqual(pdf, { head: "%PDF-1.4", tail: "%%EOF\n", xref: true, obj4: true, jpg: true });
  const tok = await page.evaluate(() => MK.res.tok);
  assert.match(await page.evaluate(() => MK.res.cid), /^TY-[0-9A-F]{4}-[0-9A-F]{4}$/);
  // The QR code's page: signed by this site
  await page.evaluate(t => { location.hash = "#cert-" + t; }, tok);
  await page.waitForSelector(".mk-certv-st.ok");
  assert.match(await page.textContent(".mk-certv"), /Dilnoza Karimova[^]*53,5[^]*B2[^]*47/);
  // An edited certificate is not
  const fake = await page.evaluate(t => { const [b, s] = t.split("."), p = JSON.parse(atob(b.replace(/-/g, "+").replace(/_/g, "/"))); p.v = 70; p.lv = "C1"; return btoa(JSON.stringify(p)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") + "." + s; }, tok);
  await page.evaluate(t => { location.hash = "#cert-" + t; }, fake);
  await page.waitForSelector(".mk-certv-st.no");
  assert.match(await page.textContent(".mk-certv-st"), /Tasdiqlanmadi/);
  // Below 38: no certificate, the weakest section instead
  await page.evaluate(() => { location.hash = "#mock"; });
  await page.waitForSelector(".mk-cards");
  await fin([40, 35, 30, 36]);
  await page.waitForSelector(".mk-res .mk-cert.no");
  assert.match(await page.textContent(".mk-res .mk-lv"), /A2/, "below B1 the report names A2 or A1");
  assert.equal(await page.locator(".mk-ladder .mk-lseg").count(), 5);
  assert.match(await page.textContent(".mk-cert.no"), /kamida 38 ball[^]*Yozish/);
  assert.equal(await page.locator('[data-act="mk-cert"]').count(), 0);
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: a test that comes section by section — test 10's listening (one recording for the whole section, played once start to end), drafts", async () => {
  const { page, errors } = await openApp(browser, "#mock");
  await page.waitForSelector(".mk-cards");
  // Every speaking picture named in the data is drawn
  assert.deepEqual(await page.evaluate(() => MOCK.tests.flatMap(t => t.s ? t.s.parts.flatMap(p => p.pics || []) : []).filter(k => !MK_PICS[k])), []);
  assert.deepEqual(await page.evaluate(() => [mkWhole(mkTest("b1")), mkTest("b1").s.parts.map(p => p.qs.length)]), [true, [3, 3, 1, 1]]);
  // The author's photos are in the repository (the drawing stays as their fallback)
  const photos = await page.evaluate(() => Object.values(MK_PICS).filter(p => p[2]).map(p => [p[2], typeof p[5]]));
  assert.ok(photos.length >= 3);
  // Test 10's map is the author's drawing; offline its SVG takes its place
  const mi = await page.evaluate(() => mkTest("b1").l.parts[3].map.img.src);
  assert.ok(fs.statSync(path.join(__dirname, "..", mi)).size < 150000);
  await page.evaluate(() => { const f = document.createElement("div"); f.id = "maptest"; f.innerHTML = mkMap(Object.assign({}, mkTest("b1").l.parts[3].map, { img: { src: "img/mock/yoq.png", w: 10, h: 10, alt: "x" } })); document.body.append(f); });
  await page.waitForSelector("#maptest svg");
  assert.equal(await page.locator("#maptest img, #maptest template").count(), 0);
  photos.forEach(([f, svg]) => { assert.ok(require("fs").statSync(path.join(__dirname, "..", f)).size < 150000, f); assert.equal(svg, "function", f); });
  // Test 10 is whole since 2026-12-05: its speaking part is taken away here to see a test that is not
  await page.evaluate(() => { delete mkTest("b1").s; route(); });
  await page.waitForSelector(".mk-cards");
  // Listed; the full test is only picked among whole tests. A draft is not listed and never picked
  assert.equal(await page.locator('.mk-card-top[href="#mock-b1"]').count(), 1);
  assert.equal(await page.evaluate(() => mkPick("all")), "1");
  await page.evaluate(() => { mkTest("b1").draft = true; S.mk = { 1: { n: 3 } }; MOCK.tests.forEach(t => { if (t.id !== "1" && t.id !== "b1") S.mk[t.id] = { n: 5 }; }); route(); });
  await page.waitForSelector(".mk-cards");
  assert.equal(await page.locator('.mk-card-top[href="#mock-b1"]').count(), 0);
  assert.deepEqual(await page.evaluate(() => [mkPick("all"), mkPick("r")]), ["1", "1"]);
  await page.evaluate(() => { delete mkTest("b1").draft; S.mk = {}; });
  const t = await page.evaluate(() => { const t = mkTest("b1"); return { secs: mkSecsOf(t), whole: mkWhole(t), n: mkQs(t, "l").length, lv: t.l.parts.map(p => p.lv), once: t.l.parts.every(p => p.audio.media === "mock-10-dinleme" && p.audio.once) }; });
  assert.deepEqual(t, { secs: ["l", "r", "w"], whole: false, n: 35, lv: ["B1", "B1", "B2", "B1", "B2", "C1"], once: true });
  await page.evaluate(() => { location.hash = "#mock-b1"; });
  await page.waitForSelector(".mk-test");
  assert.equal(await page.locator('.mk-test [data-s="all"]').count(), 0, "no full test until all four sections are here");
  assert.match(await page.textContent(".mk-part-only"), /tinglash, oʻqish, yozish boʻlimi tayyor/);
  assert.equal(await page.locator(".mk-grid .mk-cell").count(), 3);
  // The exam's order: every part's piece of the one recording once, one after another
  await page.evaluate(() => { MK_GAP = 20; MEDIA_IDX = { "mock-10-dinleme": { type: "audio", url: "https://media.test/m.m4a", dur: 1850 } }; mkMediaPlay = (key, au, done) => setTimeout(() => done(true), 20); });
  await page.click('[data-act="mk-strict"]');
  await page.click('[data-act="mk-start"][data-s="l"]');
  await page.waitForSelector(".mk-intro");
  assert.match(await page.textContent(".mk-intro"), /Bitta yozuv: har matn ikki marta/);
  assert.equal(await page.evaluate(() => MK.full), false);
  await page.click('[data-act="mk-go"]');
  await page.waitForFunction(() => MK.cond && MK.cond.done, null, { timeout: 15000 });
  // One recording for the whole section: ONE play from its first second to its last, nothing heard twice (2026-12-05)
  assert.deepEqual(await page.evaluate(() => mkCondItems(mkTest("b1")).map(it => [it.key, it.au.from, it.au.to, MK.plays[it.key]])), [["lall", 0, 1843.4, 1]]);
  // True / false: two options in a row; matching: the letter given twice is marked
  await page.evaluate(() => { MK.pi = 1; mkRender(); });
  assert.equal(await page.locator(".mk-q >> nth=0 >> .mk-opts.row .opt").count(), 2);
  // In practice too: the same single stream, once, no play buttons
  assert.deepEqual(await page.evaluate(() => { MK.strict = false; const r = [mkCondOn(), mkPlays(mkCondItems(mkTest("b1"))[0].au)]; MK.strict = true; return r; }), [true, 1]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: tests taken off the site leave nothing behind — the old sample and test 10 (now ticket b1)", async () => {
  const state = { mk: { 1: { b: 60, s: { l: 60 } }, 10: { s: { r: 50 } }, b1: { s: { w: 40 } } }, mkh: { a1: { t: "1", v: 60, s: { l: 60 }, f: 1 }, a2: { t: "b1", v: 40, s: { w: 40 }, f: 0 } }, mkm: { "10|l|0.0": 2, "b1|r|0.0": 2 } };
  const { page, errors } = await openApp(browser, "#home", { noSample: true, state });
  await page.waitForSelector(".mk-hub");
  // Before mock.js: the known ones are left out of the home card
  assert.equal(await page.locator(".mk-dn-best").count(), 0, "no best score from the old tests");
  await page.evaluate(() => { location.hash = "#mock"; });
  await page.waitForSelector(".mk-cards");
  assert.deepEqual(await page.evaluate(() => [MOCK.tests.map(t => t.id), Object.keys(S.mk), Object.values(S.mkh).map(h => h.t), Object.keys(S.mkm)]), [["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "b10", "b11", "b12", "b13", "b14", "b15", "b16", "b17", "b18", "b19", "b20", "mini"], ["b1"], ["b1"], ["b1|r|0.0"]]);
  assert.match(await page.textContent(".mk-card"), /Mock 1/);
  assert.deepEqual(await page.$$eval(".mk-card-n", e => e.map(x => x.textContent)), ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: speaking is scored honestly — silence, a few words or a silent microphone give 0 (2026-12-05)", async () => {
  const { page, errors } = await openApp(browser, "#mock-1");
  await page.waitForSelector(".mk-test");
  const r = await page.evaluate(() => {
    mkStart("1", "s"); const t = mkTest("1"), x = mkTurns(t)[0], ai = { pr: 4, fl: 4, gr: 4, lx: 4, co: 4 };
    const turn = (as, text) => { MK.as = as ? { 0: as } : {}; MK.ans.s = { 0: { text } }; return mkSpeakTurn(x, 0); };
    const many = Array(40).fill("güzel").join(" ");
    return {
      nothing: turn(null, "").band, two: turn(null, "evet hayır").band,
      aiEmpty: turn({ said: "", b: ai }, "").band, aiTwo: turn({ said: "evet tamam", b: ai }, "").band,
      micSilent: turn({ silent: 1, err: "x" }, many).band,
      aiFew: turn({ said: "Ben bir öğrenciyim", b: ai }, "").band, aiMany: turn({ said: many, b: ai }, "").band, aiGood: turn({ said: x.q.m, b: ai }, "").band,
      zeroSection: (() => { MK.as = {}; MK.ans.s = {}; return mkScoreSec(t, "s").v; })(), talk: x.talk
    };
  });
  assert.deepEqual([r.nothing, r.two, r.aiEmpty, r.aiTwo, r.micSilent], [0, 0, 0, 0, 0]);
  assert.equal(r.zeroSection, 0, "no answers — 0/75, not 30+");
  // One word forty times is padding (2026-12-08), a real answer of that length keeps its grade
  assert.ok(r.aiFew <= 2 && r.aiMany <= 1 && r.aiGood === 4, JSON.stringify(r));
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: the examiner's recorded voice reads the questions (a picture task's too) and the sound check; a new friend or achievement waits for the exam's end (2026-12-06)", async () => {
  const { page, errors } = await openApp(browser, "#mock-1", { sr: true });
  await page.waitForSelector(".mk-test");
  const r = await page.evaluate(async () => {
    const said = []; speakSeq = (lines, done) => { said.push(lines); setTimeout(() => done && done(), 10); };
    MK_READ_MS = 1; mkStart("1", "s"); mkBegin();
    await new Promise(r => setTimeout(r, 300));
    const cues = mkTurns(mkTest("1")).find(x => x.q.cues);
    // An achievement while the exam runs does not cover it
    const run = mkInRun(); celebrate({ eyebrow: "Yangi yutuq!", title: "Sinov", text: "x", c: "gold" });
    await new Promise(r => setTimeout(r, 200));
    const hidden = document.getElementById("celebrate").hidden;
    mkQuit(); await new Promise(r => setTimeout(r, 1500));
    return { first: said[0], cues: cues ? mkReadOf(cues) : null, q: cues && cues.q, run, hidden, after: !document.getElementById("celebrate").hidden };
  });
  assert.equal(r.first[0][0], "Sınav", "the examiner's voice (tools/audio-voice.json → cast)");
  assert.ok(r.cues && r.cues.length === 1 + r.q.cues.length && r.cues[0] === r.q.q, "the picture task's questions read with it");
  assert.deepEqual([r.run, r.hidden, r.after], [true, true, true]);
  await page.evaluate(() => { ACH_QUEUE.length = 0; document.getElementById("celebrate").hidden = true; go("mock-1"); });
  await page.waitForSelector(".mk-test");
  await page.evaluate(() => { const said = window.__said = []; speakSeq = l => said.push(l); mkStart("1", "l"); });
  await page.waitForSelector('[data-act="mk-test-sound"]');
  await page.click('[data-act="mk-test-sound"]');
  assert.equal(await page.evaluate(() => window.__said[0][0][0]), "Sınav");
  assert.match(await page.evaluate(() => mkModel("Merhaba.", true)), /data-w="Aday"/);
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: ticket b2 — reading, writing and speaking come first, its photos exist, a ticket without listening opens; the full test stays on whole tickets (2026-12-06)", async () => {
  const { page, errors } = await openApp(browser, "#mock", { noSample: true });
  await page.evaluate(() => loadMock());
  for (const id of ["b2", "b3", "b4"]) {
  const r = await page.evaluate(id => {
    const t = mkTest(id), pics = t.s.parts.flatMap(p => p.pics || []);
    return { secs: mkSecsOf(t), whole: mkWhole(t), pick: mkPick("all"), pics, src: pics.map(k => MK_PICS[k] && MK_PICS[k][2]), svg: pics.every(k => /<rect/.test(mkPicSvg(k))),
      turns: mkTurns(t).length, models: mkTurns(t).every(x => x.q.m), tasks: t.w.tasks.map(k => [k.min, k.max, k.m.split(/\s+/).filter(w => /[a-zçğıöşü]/i.test(w)).length]), rq: mkQs(t, "r").length };
  }, id);
  // all three are whole since their recordings came (2026-12-06)
  const whole = true;
  assert.deepEqual(r.secs, whole ? ["l", "r", "w", "s"] : ["r", "w", "s"]);
  assert.equal(r.whole, whole);
  assert.ok(/^b\d+$/.test(r.pick), "the full test picks only a whole ticket");
  if (whole) assert.ok(await page.evaluate(id => { const t = mkTest(id); return mkOneRec(t) && mkQs(t, "l").length === 35 && mkQs(t, "l").every(x => Number.isInteger(x.q.a) && x.q.e); }, id), "one recording, every key and explanation");
  assert.equal(r.turns, 8);
  assert.ok(r.models && r.svg);
  r.src.forEach(f => assert.ok(f && fs.existsSync(path.join(ROOT, f)), f));
  r.tasks.forEach(([a, b, n]) => assert.ok(n >= a && n <= b, `model ${n} words, ${a}–${b}`));
  assert.equal(r.rq, 35);
  for (const s of ["r", "s", "w"]) {
    await page.evaluate(([id, s]) => { MK = null; localStorage.removeItem(MK_KEY); mkStart(id, s); }, [id, s]);
    await page.waitForSelector(".mk-intro");
  }
  }
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: the voiced tickets say and show which question (or speaker) is heard; their maps are the author's drawings (2026-12-08)", async () => {
  const { page, errors } = await openApp(browser, "#mock", { noSample: true });
  await page.evaluate(() => loadMock());
  // Maps: every ticket from b5 on has its drawing (1000 px wide, the file exists)
  const maps = await page.evaluate(() => MOCK.tests.filter(t => /^b\d+$/.test(t.id) && +t.id.slice(1) >= 5).map(t => [t.id, t.l.parts[3].map.img || null]));
  assert.ok(maps.length >= 9, "b5…b13 at least");
  const WAIT = []; // tickets whose drawings the author is still making (their SVG map is shown meanwhile)
  for (const [id, img] of maps) if (!WAIT.includes(id) || img) assert.ok(img && img.w === 1000 && img.h >= 560 && img.h <= 565 && fs.existsSync(path.join(ROOT, img.src)), id);
  // Cues: ordinals, a part of speakers, ranges; the book tickets (one recording) get none
  const c = await page.evaluate(() => ({ ord: [1, 2, 3, 4, 9, 14, 19, 23, 30, 35].map(n => trOrd(n, 1)), b1: mkCueTexts(mkTest("b1")).length, b6: mkCueTexts(mkTest("b6")) }));
  assert.deepEqual(c.ord, ["Birinci", "İkinci", "Üçüncü", "Dördüncü", "Dokuzuncu", "On dördüncü", "On dokuzuncu", "Yirmi üçüncü", "Otuzuncu", "Otuz beşinci"]);
  assert.equal(c.b1, 0);
  for (const s of ["Birinci soru.", "Birinci konuşmacı.", "Dördüncü konuşmacı.", "Dokuzuncu sorudan on dördüncü soruya kadar.", "Yirmi dördüncü ve yirmi beşinci sorular."]) assert.ok(c.b6.includes(s), s);
  // Playing part 3: the examiner names each speaker first; the question heard is marked and named in the panel
  await page.evaluate(() => {
    window.__seq = null; speakSeq = (lines, done, o) => { window.__seq = { lines, done, o }; };
    MK = null; localStorage.removeItem(MK_KEY); go("mock-b6"); mkStart("b6", "l"); mkBegin(); MK.pi = 2; mkRender(true);
    mkPlayKey("l2", mkTest("b6").l.parts[2].audio);
  });
  await page.waitForFunction(() => window.__seq);
  const seq = await page.evaluate(() => window.__seq.lines.map(l => l[0]));
  assert.equal(seq[0], "Sınav");
  assert.equal(seq.filter(w => w === "Sınav").length, 4, "one cue per speaker");
  const second = seq.indexOf("Sınav", 1);
  await page.evaluate(() => window.__seq.o.line(0));
  assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll(".mk-q.live")].map(e => e.id)), ["mkq-15"]);
  assert.match(await page.evaluate(() => document.querySelector(".mk-audio .mk-live-l").textContent), /3-qism · 1-konuşmacı · 15-savol/);
  await page.evaluate(i => window.__seq.o.line(i + 1), second);
  assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll(".mk-q.live")].map(e => e.id)), ["mkq-16"]);
  await page.evaluate(() => window.__seq.done());
  assert.equal(await page.evaluate(() => document.querySelectorAll(".mk-q.live").length), 0);
  assert.deepEqual(errors, []);
  await page.close();
});

test("mock: honest grading — copied, repeated, off-topic or non-Turkish answers are capped whatever graded them; every model answer passes (2026-12-08)", async () => {
  const { page, errors } = await openApp(browser, "#mock", { noSample: true });
  const r = await page.evaluate(async () => {
    await loadMock(); const caught = [];
    MOCK.tests.forEach(t => {
      (t.w ? t.w.tasks : []).forEach(tk => { if (tk.m && mkHonestCap({ ta: 5, gr: 5, lx: 5, co: 5, sp: 5 }, mkHonest(tk.m, mkTaskSrc(t, tk), tk.need.map(n => mkRe(n[1]))), "w").length) caught.push(t.id + " " + tk.id); });
      mkTurns(t).forEach((x, i) => { if (x.q.m && mkHonestCap({ pr: 5, fl: 5, gr: 5, lx: 5, co: 5 }, mkHonest(x.q.m, mkTurnSrc(x), (x.q.kw || "").split("|").filter(Boolean).map(k => mkRe(k))), "s").length) caught.push(t.id + " s" + i); });
    });
    const t = mkTest("b5"), tk = t.w.tasks[2], src = mkTaskSrc(t, tk), need = tk.need.map(n => mkRe(n[1]));
    const cap = txt => { const b = { ta: 5, gr: 5, lx: 5, co: 5, sp: 5 }; mkHonestCap(b, mkHonest(txt, src, need), "w"); return b; };
    // The writing score itself: an AI grade of C1 for a copied task text still scores low
    MK = { id: "b5", ans: { w: { [tk.id]: tk.tr + "\n" + tk.tr } }, aw: { [tk.id]: { txt: tk.tr + "\n" + tk.tr, b: { ta: 5, gr: 5, lx: 5, co: 5, sp: 5 }, points: [] } } };
    const copied = mkWriteTask(t, tk).score;
    MK.ans.w[tk.id] = tk.m; MK.aw[tk.id] = { txt: tk.m, b: { ta: 5, gr: 5, lx: 5, co: 5, sp: 5 }, points: tk.need.map(() => true) };
    const model = mkWriteTask(t, tk).score; MK = null;
    return { caught, copy: cap(tk.tr + " " + tk.tr), rep: cap("Ben okulu çok seviyorum. ".repeat(14)),
      off: cap("Dün akşam annemle pazara gittik ve domates, biber, patlıcan aldık. Sonra eve dönüp yemek pişirdik. Çok lezzetliydi."),
      uz: cap("Men maktabga boraman lekin kerak yaxshi ham endi hozir chunki bugun"), copied, model };
  });
  assert.deepEqual(r.caught, [], "the site's own model answers are never capped");
  assert.ok(Math.max(...Object.values(r.copy)) <= 1, "copied task text");
  assert.ok(r.rep.lx <= 1 && r.rep.co <= 1, "one sentence over and over");
  assert.ok(r.off.ta <= 1, "another topic");
  assert.ok(Math.max(...Object.values(r.uz)) <= 1, "Uzbek words");
  assert.ok(r.copied <= 1.5 && r.model >= 4.5, `copied ${r.copied}, model ${r.model}`);
  assert.deepEqual(errors, []);
  await page.close();
});
