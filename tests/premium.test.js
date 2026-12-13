// Plans (js/premium.js, 2026-12-09): the Deneme sınavı is paid — Pro 39 000 (Mocks 1–10, the AI examiner for one Mock a day)
// and Max 89 000 (all 20, the examiner without a limit, every extra); the one free try is ticket 1's listening, and the offer opens in place of the reading section; the admin grants
// a plan; the bot's payment steps, receipts with the code, and the admin's /ok passed back
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { launch } = require("./helpers");
const { openFb } = require("./fakefb");

let browser;
before(async () => { browser = await launch(); });
after(async () => { await browser.close(); });
const U = { uid: "u1", displayName: "Ali", email: "ali@example.com" };
// The first-visit tour and the welcome card may cover the page
const quiet = page => page.evaluate(() => { S.onb = 1; for (const id of ["onboard", "welcome", "celebrate"]) { const e = document.getElementById(id); if (e) e.hidden = true; } });

test("plans: the offer with Pro and Max; the free listening of ticket 1, then the plans instead of reading", async () => {
  const { page, errors } = await openFb(browser, "#mock", { user: U });
  await page.waitForSelector(".mk-cards");
  assert.equal(await page.evaluate(() => isPrem()), false);
  await page.waitForSelector(".prem-get");
  assert.ok(await page.locator(".mk-card.locked").count() >= 4, "every ticket locked");
  assert.equal(await page.locator(".mk-soon-n").count(), 0, "all 20 tickets are in: no «tez orada» cells left");
  // A ticket not added yet (the offer the «tez orada» cells open) → the offer with Max picked
  await quiet(page);
  await page.evaluate(() => premSheet(null, { plan: "max", soon: "21" }));
  await page.waitForSelector("#sheet .prem-plan.prem-max.on");
  assert.match(await page.textContent("#sheet .prem-sheet h2"), /21-Mock tez orada/);
  await page.evaluate(() => closeSheet());
  // The plans: both prices, the code; picking a plan changes the pay link
  await quiet(page);
  await page.click('[data-act="prem-open"]');
  await page.waitForSelector("#sheet .prem-plans");
  const code = await page.evaluate(() => premCode("u1"));
  assert.match(code, /^[A-Z2-9]{6}$/);
  const txt = await page.textContent("#sheet .prem-sheet");
  assert.match(txt, /39 000/); assert.match(txt, /89 000/); assert.match(txt, /1–20-Mocklar/); assert.match(txt, /AI imtihonchi nima beradi/);
  assert.match(await page.textContent("#sheet .prem-code"), new RegExp(code));
  assert.equal(await page.getAttribute('#sheet [data-act="prem-pay"]', "href"), `https://t.me/TurkceYolBot?start=prem_${code}_max`, "Max is picked first");
  await page.click('#sheet [data-act="prem-plan"][data-p="pro"]');
  assert.equal(await page.getAttribute('#sheet [data-act="prem-pay"]', "href"), `https://t.me/TurkceYolBot?start=prem_${code}_pro`);
  await page.click('#sheet [data-act="prem-plan"][data-p="max"]');
  assert.equal(await page.getAttribute('#sheet [data-act="prem-pay"]', "href"), `https://t.me/TurkceYolBot?start=prem_${code}_max`);
  assert.equal(await page.getAttribute('#sheet .prem-plan.prem-max', "aria-checked"), "true");
  // Paying: the request for the admin, with the plan (the link itself is not followed in the test)
  await page.evaluate(() => { document.querySelector('#sheet [data-act="prem-pay"]').addEventListener("click", e => e.preventDefault()); });
  await page.click('#sheet [data-act="prem-pay"]');
  await page.waitForFunction(() => window.__db["premreq/u1"]);
  assert.deepEqual(await page.evaluate(() => { const r = __db["premreq/u1"]; return [r.c, r.p, r.n, r.e]; }), [code, "max", "Ali", "ali@example.com"]);
  await page.evaluate(() => closeSheet());
  // «Start» with no plan → ticket 1 as a full test, the free try
  await quiet(page);
  await page.click('.mk-start [data-act="mk-start"][data-s="all"]');
  await page.waitForSelector(".mk-intro");
  assert.deepEqual(await page.evaluate(() => [MK.id, MK.secs.length, MK.trial]), ["b1", 4, 1]);
  await quiet(page);
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector(".mk-bar");
  assert.equal(await page.evaluate(() => S.mkTry), "b1", "the trial is used once it begins");
  // Listening ends → the listening result and the plans, not the reading section
  await page.evaluate(() => mkEnd());
  await page.waitForSelector("#sheet .prem-plans");
  assert.match(await page.textContent("#sheet .prem-sheet h2"), /Tinglash boʻlimi yakunlandi/);
  assert.match(await page.textContent("#sheet .prem-score"), /\/ 75/);
  assert.deepEqual(await page.evaluate(() => [MK.phase, MK.secs, MK.wall.length, MK.full, S.mk.b1.s.l != null]), ["done", ["l"], 4, false, true]);
  await page.evaluate(() => closeSheet());
  assert.equal(await page.locator(".mk-road .mk-rs.lock").count(), 3, "the other three sections closed");
  assert.equal(await page.locator(".mk-card.prem-card .prem-plans, .prem-card .prem-plans").count(), 1, "the plans stay on the result page");
  // Now ticket 1 needs a plan too; no second free try; the mistakes drill is paid
  await page.evaluate(() => { location.hash = "#mock"; });
  await page.waitForSelector(".mk-cards");
  await page.evaluate(() => document.querySelector('.mk-card [data-act="mk-lock"]').click());
  await page.waitForSelector("#sheet .prem-sheet");
  assert.equal(await page.locator('#sheet [data-act="mk-start"]').count(), 0, "no second free section");
  await page.evaluate(() => { closeSheet(); location.hash = "#mock-fix"; });
  await page.waitForSelector(".prem-card");
  assert.deepEqual(errors, []);
  await page.close();
});

test("home (2026-12-13): with no plan «Sinovni boshlash» starts the free Mini Mock", async () => {
  const { page, errors } = await openFb(browser, "#home", { user: U });
  await page.waitForSelector(".mk-dn-go");
  assert.equal(await page.evaluate(() => isPrem()), false);
  assert.equal(await page.getAttribute(".mk-dn-go", "data-id"), "mini");
  await quiet(page);
  await page.click(".mk-dn-go");
  await page.waitForSelector(".mk-intro");
  assert.deepEqual(await page.evaluate(() => [MK.id, MK.secs.length, MK.trial]), ["mini", 4, 0]);
  assert.equal(await page.evaluate(() => S.mkTry || null), null, "the free listening of ticket 1 is not used up");
  assert.deepEqual(errors, []);
  await page.close();
});

test("Mini Mock (2026-12-13): free with no plan, one part of each section, an estimate with no certificate; the free listening stays", async () => {
  const { page, errors } = await openFb(browser, "#mock", { user: U });
  await page.waitForSelector(".mk-minigo");
  assert.match(await page.textContent(".mk-minigo"), /Mini Mock · bepul/);
  assert.equal(await page.locator('.mk-card-top[href="#mock-mini"]').count(), 0, "not one of the 20 tickets");
  assert.deepEqual(await page.evaluate(() => { const t = mkTest("mini"), b = mkTest("b1"); return [t.base, mkSecsOf(t), mkQs(t, "l").length, mkQs(t, "r").length, t.w.tasks.length, mkTurns(t).length, mkSecsOf(t).reduce((a, s) => a + mkSecMin(t, s), 0), mkQs(t, "l")[0].q === mkQs(b, "l")[0].q]; }),
    ["b1", ["l", "r", "w", "s"], 8, 6, 1, 3, 25, true]);
  await quiet(page);
  await page.click(".mk-minigo");
  await page.waitForSelector(".mk-mini");
  assert.equal(await page.locator(".mk-mini .mk-steps li").count(), 4);
  assert.equal(await page.locator(".mk-mini .mk-grid").count(), 0, "no single-section practice");
  await quiet(page);
  await page.click('.mk-mini [data-act="mk-start"][data-s="all"]');
  await page.waitForSelector(".mk-intro");
  assert.deepEqual(await page.evaluate(() => [MK.id, MK.secs.length, MK.trial, MK.full, MK.strict]), ["mini", 4, 0, false, true]);
  await quiet(page);
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector(".mk-bar");
  assert.equal(await page.evaluate(() => S.mkTry || null), null, "the free listening of ticket 1 is not used up");
  // Every listening and reading answer right, the model text as writing, the model answers as speaking
  await page.evaluate(() => {
    const t = mkTest("mini");
    ["l", "r"].forEach(s => mkQs(t, s).forEach(x => { MK.ans[s][x.k] = mkKind(x) === "gap" ? x.q.a.split(" / ")[0] : x.q.a; }));
    t.w.tasks.forEach(tk => { MK.ans.w[tk.id] = tk.m; });
    ["l", "r", "w"].forEach(s => { MK.si = MK.secs.indexOf(s); MK.phase = "run"; mkEnd(); });
  });
  await page.waitForFunction(() => MK.si === 3 && MK.score.w);
  await page.evaluate(() => { MK_SP_N++; const t = mkTurns(mkTest("mini")); t.forEach((x, i) => { MK.ans.s[i] = { text: x.q.m }; }); MK.sp = { i: t.length - 1, st: "fin" }; MK.phase = "run"; mkEnd(); });
  await page.waitForSelector(".mk-res");
  const r = await page.evaluate(() => { const t = mkTest("mini"); return { ai: !!MK.ai, cert: MK.res.cert, right: [MK.score.l.right, MK.score.r.right], w: [MK.score.w.raw, Math.round(mkWriteTask(t, t.w.tasks[0]).score * 3 * 100) / 100], b: S.mk.mini.b, best: mkBest(), hist: Object.values(S.mkh).filter(h => h.t === "mini").length }; });
  assert.deepEqual(r, { ai: false, cert: false, right: [8, 6], w: [r.w[1], r.w[1]], b: undefined, best: null, hist: 1 });
  assert.equal(await page.locator(".mk-cert").count(), 0);
  assert.match(await page.textContent(".mk-mini-note"), /taxminiy/);
  assert.match(await page.textContent(".prem-card h2"), /Mini Mock yakunlandi/);
  assert.match(await page.textContent(".prem-card .prem-score"), /\/ 75/);
  // Back on the list: the last estimate; ticket 1's free listening is still offered
  await page.evaluate(() => { location.hash = "#mock"; });
  await page.waitForSelector(".mk-minigo");
  assert.match(await page.textContent(".mk-minigo"), /Oxirgi natija/);
  assert.equal(await page.evaluate(() => premTrial()), true);
  // The offer with no ticket picked also offers the Mini Mock; a locked ticket's offer does not
  await quiet(page);
  await page.click('[data-act="prem-open"]');
  await page.waitForSelector('#sheet [data-act="mk-start"][data-id="mini"]');
  await page.evaluate(() => { closeSheet(); premSheet("b3"); });
  await page.waitForSelector("#sheet .prem-plans");
  assert.equal(await page.locator('#sheet [data-act="mk-start"][data-id="mini"]').count(), 0);
  // No real results yet: the results block is not shown
  assert.equal(await page.locator(".mk-wins").count(), 0);
  assert.deepEqual(errors, []);
  await page.close();
});

test("plans: the admin grants Pro or Max; a change of plan keeps what is left, by price; Pro opens tickets 1–5", async () => {
  let { page, errors } = await openFb(browser, "#admin", { user: { uid: "adm", displayName: "Admin", email: "a@x.uz" }, seed: { "admins/adm": { on: true }, "premreq/u2": { c: "ABC234", p: "max", n: "Vali", e: "v@x.uz", at: "TS" } } });
  await page.waitForSelector(".prem-req");
  assert.match(await page.textContent(".prem-req"), /ABC234.*Max.*Vali/);
  assert.equal(await page.getAttribute('[data-act="prem-grant"][data-u="u2"][data-p="max"]', "class"), "btn btn-grad", "the plan asked for comes first");
  await quiet(page);
  await page.click('[data-act="prem-grant"][data-u="u2"][data-p="max"]');
  await page.waitForFunction(() => window.__db["prem/u2"] && !window.__db["premreq/u2"]);
  const [plan, left] = await page.evaluate(() => [__db["prem/u2"].plan, (__db["prem/u2"].until.__ts - Date.now()) / 864e5]);
  assert.equal(plan, "max");
  assert.ok(left > 29.9 && left <= 30, `${left} days`);
  // Pro with 20 days left → Max: 30 days + 20 × 39/89; Max again: 30 more from its end
  const d = await page.evaluate(() => { const n = 1e12, D = 864e5; return [(premUntilNew(n + 20 * D, "pro", "max", n) - n) / D, (premUntilNew(n + 5 * D, "max", "max", n) - n) / D, (premUntilNew(n - D, "pro", "max", n) - n) / D]; });
  assert.ok(Math.abs(d[0] - (30 + 20 * 39 / 89)) < 0.01, String(d[0]));
  assert.deepEqual(d.slice(1), [35, 30]);
  assert.deepEqual(errors, []);
  await page.close();
  // The learner with the first premium ("m1" = Pro): Mocks 1–10 open, 11–20 not; the full test starts
  ({ page, errors } = await openFb(browser, "#mock", { user: U, seed: { "prem/u1": { until: { __ts: Date.now() + 5 * 864e5 }, plan: "m1" } } }));
  await page.waitForSelector(".prem-on");
  assert.match(await page.textContent(".prem-on"), /Pro faol/);
  assert.equal(await page.locator(".mk-card.locked").count(), 10, "Pro: Mocks 11–20 stay locked (Max)");
  assert.deepEqual(await page.evaluate(() => [mkCan("b10"), mkCan("b11")]), [true, false]);
  // Pro: the AI examiner for one Mock in 24 hours (the same run may use it again), the extras are Max's
  assert.deepEqual(await page.evaluate(() => { S.aiDay = null; const a = [premAi("b2|x"), premMax()]; premAiTake("b2|x"); a.push(premAi("b2|x"), premAi("b3|y")); return a; }), [true, false, true, false]);
  assert.match(await page.evaluate(() => aiLockHTML()), /bugun ishlatildi[\s\S]*Keyingi AI tekshiruv[\s\S]*Max/);
  assert.equal(await page.evaluate(() => { S.aiDay.t -= 864e5 + 1000; return premAi("b3|y"); }), true, "24 hours later — open again");
  await page.evaluate(() => { location.hash = "#mock-fix"; });
  await page.waitForSelector(".prem-card .prem-plan.prem-max.on");
  await page.evaluate(() => { location.hash = "#mock"; });
  await page.waitForSelector(".mk-cards");
  await quiet(page);
  await page.click('.mk-start [data-act="mk-start"][data-s="all"]');
  await page.waitForSelector(".mk-intro");
  assert.deepEqual(await page.evaluate(() => [MK.full, MK.secs.length, MK.trial, !!S.mkTry]), [true, 4, 0, false]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("bot: the plan's payment steps; a receipt with its code to the admin; the admin's /ok and /no back to the learner", () => {
  const bot = require("../tools/telegram-bot.js");
  process.env.TG_ADMIN = "777"; process.env.PAY_CARD = "8600 0000 0000 0000"; process.env.PAY_NAME = "Test";
  const now = Date.now(), msg = (o) => ({ message: Object.assign({ message_id: 5, date: now / 1000, chat: { id: 42, type: "private" }, from: { first_name: "Ali", username: "ali" } }, o) });
  let r = bot.handle(msg({ text: "/start prem_ABC234" }), now);
  assert.equal(r.method, "sendMessage");
  assert.match(r.text, /Pro/); assert.match(r.text, /39 000 soʻm/); assert.match(r.text, /8600 0000 0000 0000/); assert.match(r.text, /ABC234/);
  assert.equal(r.also.chat_id, 777);
  assert.match(r.also.text, /ABC234 · Pro.*Ali @ali\n#chat42/);
  r = bot.handle(msg({ text: "/start prem_ABC234_max" }), now);
  assert.match(r.text, /Max/); assert.match(r.text, /89 000 soʻm/);
  // A receipt: its code from the caption; forwarded, then a summary line with the chat
  const p = bot.handle(msg({ photo: [{ file_id: "x" }], caption: "toʻladim ABC234" }), now);
  assert.match(p.text, /Chek qabul qilindi \(kod/);
  assert.deepEqual(p.also[0], { method: "forwardMessage", chat_id: 777, from_chat_id: 42, message_id: 5 });
  assert.match(p.also[1].text, /kod ABC234.*\n#chat42/);
  assert.match(bot.handle(msg({ photo: [{ file_id: "x" }] }), now).text, /kodingizni alohida xabar qilib yozing/);
  // The code on its own; a question
  assert.match(bot.handle(msg({ text: "ABC234" }), now).also.text, /Kod ABC234/);
  assert.match(bot.handle(msg({ text: "/savol tarif ochilmadi" }), now).also.text, /tarif ochilmadi/);
  // The admin answers the summary: /ok, /no, text — to chat 42
  const adm = t => bot.handle(msg({ chat: { id: 777, type: "private" }, text: t, reply_to_message: { text: p.also[1].text } }), now);
  let a = adm("/ok");
  assert.deepEqual([a.chat_id, /tasdiqlandi/.test(a.text), /tasdiq/.test(a.also.text)], [42, true, true]);
  a = adm("/no summa 20 000 keldi");
  assert.match(a.text, /Toʻlov topilmadi: summa 20 000 keldi/);
  assert.match(adm("Ertaga ochiladi").text, /Admin:<\/b> Ertaga ochiladi/);
  // A plain /start stays the greeting; a word is still looked up
  assert.match(bot.handle(msg({ text: "/start" }), now).text, /Pamuk/);
  delete process.env.TG_ADMIN; delete process.env.PAY_CARD; delete process.env.PAY_NAME;
  assert.match(bot.handle(msg({ text: "/start prem_ABC234" }), now).text, /admin shu chatga yuboradi/);
  assert.equal(bot.handle(msg({ text: "/start prem_ABC234" }), now).also, undefined);
});
