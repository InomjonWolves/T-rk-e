// Premium (js/premium.js, 2026-12-08): the Deneme sınavı is paid — the offer with the price and the payment code, the one
// free listening section, a payment request for the admin, the admin granting 30 days, a premium learner's full test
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

test("premium: without it the exam shows the offer; the free listening once; a payment request with the code", async () => {
  const { page, errors } = await openFb(browser, "#mock", { user: U });
  await page.waitForSelector(".mk-cards");
  assert.equal(await page.evaluate(() => isPrem()), false);
  await page.waitForSelector(".prem-get");
  assert.ok(await page.locator(".mk-card.locked").count() >= 4, "every ticket locked");
  // The full test → the offer, with the trial and the code
  await quiet(page);
  await page.click('.mk-start [data-act="mk-start"][data-s="all"]');
  await page.waitForSelector("#sheet .prem-sheet");
  const code = await page.evaluate(() => premCode("u1"));
  assert.match(code, /^[A-Z2-9]{6}$/);
  assert.match(await page.textContent("#sheet .prem-sheet"), /29 000 soʻm/);
  assert.match(await page.textContent("#sheet .prem-code"), new RegExp(code));
  assert.equal(await page.getAttribute('#sheet [data-act="prem-pay"]', "href"), "https://t.me/TurkceYolBot?start=prem_" + code);
  // Paying: the request for the admin (the link itself is not followed in the test)
  await page.evaluate(() => { document.querySelector('#sheet [data-act="prem-pay"]').addEventListener("click", e => e.preventDefault()); });
  await quiet(page);
  await page.click('#sheet [data-act="prem-pay"]');
  await page.waitForFunction(() => window.__db["premreq/u1"]);
  assert.deepEqual(await page.evaluate(() => { const r = __db["premreq/u1"]; return [r.c, r.n, r.e]; }), [code, "Ali", "ali@example.com"]);
  // The free listening section
  await quiet(page);
  await page.click('#sheet [data-act="mk-start"][data-s="l"]');
  await page.waitForSelector(".mk-intro");
  assert.deepEqual(await page.evaluate(() => MK.secs), ["l"]);
  await quiet(page);
  await page.click('[data-act="mk-go"]');
  await page.waitForSelector(".mk-bar");
  assert.equal(await page.evaluate(() => !!S.mkTry), true, "the trial is used once it begins");
  await page.evaluate(() => mkQuit());
  // Now even listening needs premium; the mistakes drill too
  await page.evaluate(() => { location.hash = "#mock"; });
  await page.waitForSelector(".mk-cards");
  await page.evaluate(() => { const b = document.querySelector('.mk-card [data-act="mk-lock"]'); b.click(); });
  await page.waitForSelector("#sheet .prem-sheet");
  assert.equal(await page.locator('#sheet [data-act="mk-start"]').count(), 0, "no second free section");
  await page.evaluate(() => { closeSheet(); location.hash = "#mock-fix"; });
  await page.waitForSelector(".prem-card");
  assert.deepEqual(errors, []);
  await page.close();
});

test("premium: the admin grants 30 days from the request; a premium learner starts the full test", async () => {
  let { page, errors } = await openFb(browser, "#admin", { user: { uid: "adm", displayName: "Admin", email: "a@x.uz" }, seed: { "admins/adm": { on: true }, "premreq/u2": { c: "ABC234", n: "Vali", e: "v@x.uz", at: "TS" } } });
  await page.waitForSelector(".prem-req");
  assert.match(await page.textContent(".prem-req"), /ABC234.*Vali/);
  await quiet(page);
  await page.click('[data-act="prem-grant"][data-u="u2"]');
  await page.waitForFunction(() => window.__db["prem/u2"] && !window.__db["premreq/u2"]);
  const left = await page.evaluate(() => (__db["prem/u2"].until.__ts - Date.now()) / 864e5);
  assert.ok(left > 29.9 && left <= 30, `${left} days`);
  assert.deepEqual(errors, []);
  await page.close();
  // The learner with premium: the full test opens, the list says until when
  ({ page, errors } = await openFb(browser, "#mock", { user: U, seed: { "prem/u1": { until: { __ts: Date.now() + 5 * 864e5 }, plan: "m1" } } }));
  await page.waitForSelector(".prem-on");
  assert.equal(await page.locator(".mk-card.locked").count(), 0);
  await quiet(page);
  await page.click('.mk-start [data-act="mk-start"][data-s="all"]');
  await page.waitForSelector(".mk-intro");
  assert.deepEqual(await page.evaluate(() => [MK.full, MK.secs.length, !!S.mkTry]), [true, 4, false]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("bot: /start prem_<code> gives the payment details and tells the admin; a receipt photo goes to the admin", () => {
  const bot = require("../tools/telegram-bot.js");
  process.env.TG_ADMIN = "777"; process.env.PAY_CARD = "8600 0000 0000 0000"; process.env.PAY_NAME = "Test";
  const now = Date.now(), msg = (o) => ({ message: Object.assign({ message_id: 5, date: now / 1000, chat: { id: 42, type: "private" }, from: { first_name: "Ali", username: "ali" } }, o) });
  const r = bot.handle(msg({ text: "/start prem_ABC234" }), now);
  assert.equal(r.method, "sendMessage");
  assert.match(r.text, /29 000 soʻm/);
  assert.match(r.text, /8600 0000 0000 0000/);
  assert.match(r.text, /ABC234/);
  assert.equal(r.also.chat_id, 777);
  assert.match(r.also.text, /ABC234.*Ali @ali/);
  const p = bot.handle(msg({ photo: [{ file_id: "x" }] }), now);
  assert.match(p.text, /Chek qabul qilindi/);
  assert.deepEqual(p.also, { method: "forwardMessage", chat_id: 777, from_chat_id: 42, message_id: 5 });
  // A plain /start stays the greeting
  assert.match(bot.handle(msg({ text: "/start" }), now).text, /Pamuk/);
  delete process.env.TG_ADMIN; delete process.env.PAY_CARD; delete process.env.PAY_NAME;
  assert.match(bot.handle(msg({ text: "/start prem_ABC234" }), now).text, /admin shu chatga yuboradi/);
  assert.equal(bot.handle(msg({ text: "/start prem_ABC234" }), now).also, undefined);
});
