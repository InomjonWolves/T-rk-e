// «Imtihon yoʻli» (tayyorlov.js + js/prep.js, 2026-12-08): a lesson for every part of the Deneme sınavı — the data,
// the exam word packs (lugat.js «ex»), the lesson page (strategy, phrases, practice, check, XP, best %), the doors to it
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { ROOT, launch, openApp } = require("./helpers");

let browser;
before(async () => { browser = await launch(); });
after(async () => { await browser.close(); });

const PREP = vm.runInNewContext(fs.readFileSync(path.join(ROOT, "tayyorlov.js"), "utf8") + ";PREP", {});
const LUGAT = vm.runInNewContext(fs.readFileSync(path.join(ROOT, "lugat.js"), "utf8") + ";LUGAT", {});
// A celebration (goal, achievement) may cover the page after a check
const calm = page => page.evaluate(() => { for (let i = 0; i < 6 && !document.getElementById("celebrate").hidden; i++) nextCelebrate(); });
const words = t => t.split(/\s+/).filter(w => /[a-zçğıöşü]/i.test(w)).length;

test("prep data: every part of the exam has its lesson; answers, models and packs are valid", () => {
  const us = PREP.units, ex = new Set(LUGAT.filter(p => p.ex).map(p => p.id));
  assert.equal(new Set(us.map(u => u.id)).size, us.length);
  assert.deepEqual(["l", "r", "w", "s"].map(s => us.filter(u => u.s === s).length), [6, 5, 3, 3], "the exam's parts");
  assert.equal(ex.size, 13, "thirteen exam word packs");
  for (const u of us) {
    assert.ok(u.how.length >= 3 && u.ph.length >= 5, `${u.id}: strategy and phrases`);
    assert.ok(ex.has(u.pack), `${u.id}: its word pack ${u.pack}`);
    assert.ok(u.steps.length, u.id);
    for (const st of u.steps) {
      if (st.k === "write") {
        const n = words(st.m);
        assert.ok(n >= st.min && n <= st.max, `${u.id}: the model has ${n} words, the task asks ${st.min}–${st.max}`);
        assert.ok(st.need.length >= 3 && st.tr && st.d, u.id);
      } else if (st.k === "speak") {
        st.qs.forEach(q => assert.ok(q.q && q.m && q.kw && q.prep && q.talk, `${u.id}: ${q.q}`));
      } else {
        assert.equal(st.k, "set");
        for (const q of st.qs) {
          if (st.typed) assert.equal(typeof q.a, "string", `${u.id}: ${q.q}`);
          else { const o = q.o || st.o; assert.ok(o && Number.isInteger(q.a) && q.a >= 0 && q.a < o.length, `${u.id}: ${q.q}`); }
          assert.ok(q.e, `${u.id}: every answer is explained`);
        }
        if (u.s === "l") assert.ok(st.au || st.qs.every(q => q.au), `${u.id}: listening has audio`);
        // Matching sets: no letter is the answer twice
        if (st.o && !st.qs.some(q => q.o) && !["Doğru", "Yanlış"].includes(st.o[0]) && st.o[0] !== "A") assert.equal(new Set(st.qs.map(q => q.a)).size, st.qs.length, `${u.id}: one option once`);
      }
    }
  }
});

test("prep: the list, a lesson answered and checked (best %, XP, skills), writing and speaking checks, the doors", async () => {
  const { page, errors } = await openApp(browser, "#course", { sr: true });
  await page.waitForSelector(".pr-card");
  await page.click(".pr-card");
  await page.waitForSelector(".pr-sec");
  assert.equal(await page.locator(".pr-sec").count(), 4);
  assert.equal(await page.locator('.pr-sec a.unit[href^="#prep-"]').count(), 17);
  // Doğru / Yanlış: everything right
  await page.click('a[href="#prep-l2"]');
  await page.waitForSelector(".pr-how");
  assert.equal(await page.locator(".pr-ph").count(), 6);
  await page.click('[data-act="pr-check"]');
  assert.match(await page.textContent("#toast"), /Avval savollarga javob bering/);
  const sk = await page.evaluate(() => S.sk.l[1]);
  const n = await page.evaluate(() => prUnit("l2").steps[0].qs.length);
  for (let i = 0; i < n; i++) {
    const a = await page.evaluate(i => prUnit("l2").steps[0].qs[i].a, i);
    await page.click(`.pr-q >> nth=${i} >> .opt >> nth=${a}`);
  }
  await page.click('[data-act="pr-check"]');
  await page.waitForSelector(".pr-res");
  await calm(page);
  assert.deepEqual(await page.evaluate(() => [PR.res.p, S.prep.l2, PR.res.right, PR.res.n]), [100, 100, n, n]);
  assert.ok(await page.evaluate(() => PR.res.xp) > 0, "listening XP");
  assert.equal(await page.evaluate(() => S.sk.l[1]), sk + n, "every answer counts for listening");
  assert.equal(await page.locator(".pr-q.ok").count(), n);
  // Again: a lower score keeps the best
  await page.click('[data-act="pr-again"]');
  await page.click(".pr-q >> nth=0 >> .opt >> nth=1");
  await page.click('[data-act="pr-check"]');
  await page.waitForSelector(".pr-res");
  await calm(page);
  assert.equal(await page.evaluate(() => S.prep.l2), 100);
  // The lecture: typed answers, an alternative accepted
  await page.evaluate(() => { location.hash = "#prep-l6"; });
  await page.waitForSelector(".pr-in");
  const qs = await page.evaluate(() => prUnit("l6").steps[0].qs.map(q => q.a.split(" / ").pop()));
  for (let i = 0; i < qs.length; i++) await page.fill(`.pr-in >> nth=${i}`, qs[i]);
  await page.click('[data-act="pr-check"]');
  await page.waitForSelector(".pr-res");
  await calm(page);
  assert.equal(await page.evaluate(() => S.prep.l6), 100);
  // Writing: the model answer passes the exam's writing check
  await page.evaluate(() => { location.hash = "#prep-w2"; });
  await page.waitForSelector(".pr-write");
  await page.fill(".pr-write", await page.evaluate(() => prUnit("w2").steps[1].m));
  assert.match(await page.textContent("#pr-wc-1"), /^1[23]\d soʻz/);
  await page.evaluate(() => { const st = prUnit("w2").steps[0]; st.qs.forEach((q, i) => { PR.a["0." + i] = q.a; }); });
  await page.click('[data-act="pr-check"]');
  await page.waitForSelector(".pr-wres");
  await calm(page);
  assert.ok(await page.evaluate(() => PR.res.w[1].s) >= 60, "the model is a good letter");
  assert.equal(await page.locator(".pr-step .mk-model").count(), 1, "the model answer is shown after the check");
  // Speaking: the microphone (a stand-in) hears the model answer
  await page.evaluate(() => { location.hash = "#prep-s1"; });
  await page.waitForSelector('[data-act="pr-mic"]');
  for (let i = 0; i < 3; i++) {
    await page.evaluate(t => { window.__say = () => t; }, await page.evaluate(i => prUnit("s1").steps[0].qs[i].m, i));
    await page.click(`[data-act="pr-mic"] >> nth=${i}`);
    await page.waitForFunction(i => PR.sp[0] && PR.sp[0][i], i, { timeout: 5000 });
  }
  await page.click('[data-act="pr-check"]');
  await page.waitForSelector(".pr-res");
  await calm(page);
  assert.ok(await page.evaluate(() => S.prep.s1) >= 60);
  // The other doors: the practice page and the home page's exam card
  await page.evaluate(() => { location.hash = "#practice"; });
  await page.waitForSelector('a.lrow[href="#prep"]');
  await page.evaluate(() => { location.hash = "#home"; });
  await page.waitForSelector('.mk-hub-links a[href="#prep"]');
  assert.deepEqual(errors, []);
  await page.close();
});

test("exam words: the «Imtihon» chip lists the thirteen packs and practises them all at once", async () => {
  const { page, errors } = await openApp(browser, "#prep", {});
  await page.waitForSelector('[data-act="pr-lug"]');
  // The ten tickets' topics, each to an exam pack that exists
  assert.equal(await page.locator(".pr-tk-i").count(), 10);
  assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll(".pr-tk-i")].map(a => a.getAttribute("href").slice(7)).filter(id => !LWORDS[id])), []);
  await page.click('[data-act="pr-lug"]');
  await page.waitForSelector('[data-act="lug-lv"][data-l="EX"][aria-pressed="true"]');
  assert.equal(await page.locator('#app a.unit[href^="#lugat-ex-"]').count(), 13);
  assert.ok(await page.evaluate(() => pickPool("ex").length) >= 370);
  await page.click('[data-act="modes"][data-u="ex"]');
  await page.waitForSelector("#sheet:not([hidden])");
  assert.deepEqual(errors, []);
  await page.close();
});
