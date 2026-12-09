// Referrals (2026-12-08): the first friend link a new learner accepts → refs/{B} = { by: A }; tools/referral.js counts the
// friends who started learning and gives A a month of Pro for every 5; refstat/{A} is what the app shows (refCard).
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { launch } = require("./helpers");
const { openFb } = require("./fakefb");
const R = require("../tools/referral.js");

let browser;
before(async () => { browser = await launch(); });
after(async () => { await browser.close(); });

const DAY = 864e5, NOW = Date.parse("2026-12-08T10:00:00Z"), day = ms => new Date(ms).toISOString().slice(0, 10);

test("server: 5 new learners = 30 days of Pro, old accounts and idle friends do not count, never paid twice, Max lengthened", () => {
  const refs = [], users = { A: { xp: 500, first: "2026-01-01" }, M: { xp: 10, first: "2026-01-01" } };
  for (let i = 0; i < 7; i++) { refs.push({ id: "b" + i, by: "A", at: NOW - 3 * DAY }); users["b" + i] = { xp: i < 5 ? 60 : 0, first: day(NOW - 3 * DAY) }; }
  refs.push({ id: "old", by: "A", at: NOW - DAY }); users.old = { xp: 900, first: "2025-05-01" }; // an old account
  refs.push({ id: "A", by: "A", at: NOW }); // self
  let r = R.settle(refs, users, {}, {}, NOW);
  assert.deepEqual(r.stats.A, { r: 8, n: 5, paid: 1 });
  assert.equal(r.grants.A.plan, "pro"); assert.equal(r.grants.A.until, NOW + 30 * DAY);
  // Next run: already paid — nothing new; a running Pro gets the days on top
  r = R.settle(refs, users, { A: { paid: 1 } }, { A: { until: NOW + 30 * DAY, plan: "pro" } }, NOW);
  assert.equal(r.grants.A, undefined); assert.equal(r.stats.A.paid, 1);
  for (let i = 5; i < 7; i++) users["b" + i].xp = 40;
  for (let i = 7; i < 10; i++) { refs.push({ id: "b" + i, by: "A", at: NOW - DAY }); users["b" + i] = { xp: 31 }; }
  r = R.settle(refs, users, { A: { paid: 1 } }, { A: { until: NOW + 10 * DAY, plan: "pro" } }, NOW);
  assert.equal(r.stats.A.n, 10); assert.equal(r.grants.A.until, NOW + 40 * DAY);
  // A running Max: the same money's worth of days
  r = R.settle(refs.slice(0, 5), users, {}, { A: { until: NOW + DAY, plan: "max" } }, NOW);
  assert.equal(r.grants.A.plan, "max"); assert.ok(Math.abs((r.grants.A.until - NOW) / DAY - (1 + 30 * 39 / 89)) < 0.01);
  // Firestore REST values
  assert.deepEqual(R.val({ mapValue: { fields: { xp: { integerValue: "35" }, first: { stringValue: "2026-12-01" } } } }), { xp: 35, first: "2026-12-01" });
});

test("app: accepting a friend link writes the referral once; the card at the end of a task shows the friends counted", async () => {
  const A = { uid: "a1aaaa", displayName: "Aziz Rahimov", email: "a@x.uz" }, B = { uid: "b2bbbb", displayName: "Dilnoza Karimova", email: "d@x.uz" };
  const prof = name => ({ name, gender: "f", birth: "2000-01-01", progress: { onb: 1 } });
  const { page, errors } = await openFb(browser, "#home", { user: B, seed: { "users/a1aaaa": prof("Aziz"), "users/b2bbbb": prof("Dilnoza"), "league/a1aaaa": { name: "Aziz", xp: 100 }, "refstat/b2bbbb": { r: 4, n: 3, paid: 1 } } });
  await page.evaluate(() => { location.hash = "#do-a1aaaa"; });
  await page.waitForSelector("[data-act=fr-add]");
  await page.click("[data-act=fr-add]");
  await page.waitForFunction(() => __db["refs/b2bbbb"] && S.ref === "a1aaaa");
  assert.equal(await page.evaluate(() => __db["refs/b2bbbb"].by), "a1aaaa");
  // A second link does not move the referral
  await page.evaluate(() => { frAdd("c3cccc", true); });
  await page.waitForTimeout(300);
  assert.equal(await page.evaluate(() => __db["refs/b2bbbb"].by), "a1aaaa");
  // The card: from refstat (3 of 5, one more friend registered but not learning yet, a month already earned)
  await page.evaluate(() => premLoad());
  await page.waitForFunction(() => REFS && REFS.n === 3);
  const html = await page.evaluate(() => refCard());
  assert.match(html, /5 doʻst = 1 oy Pro/); assert.match(html, /3\/5 doʻst/); assert.match(html, /yana 1 tasi mashq boshlashi kutilmoqda/); assert.match(html, /1 oy Pro olingan/);
  assert.match(await page.evaluate(() => premBody({})), /ref-card/);
  assert.deepEqual(errors, []);
  await page.close();
});
