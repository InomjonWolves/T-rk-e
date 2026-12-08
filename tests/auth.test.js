// E-mail accounts enter the app only after the address is confirmed; Google accounts enter at once (popup first).
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { launch } = require("./helpers");
const { openFb } = require("./fakefb");

let browser;
before(async () => { browser = await launch(); });
after(async () => { await browser.close(); });

const gate = page => page.evaluate(() => ({
  verify: !document.getElementById("auth-verify").hidden, overlay: !document.getElementById("auth").hidden,
  user: typeof USER !== "undefined" && USER ? USER.uid : null, email: document.getElementById("v-email").textContent
}));

test("sign-up with e-mail: the verification screen holds the app until the address is confirmed", async () => {
  const { page, errors } = await openFb(browser, "#home");
  await page.waitForFunction(() => !document.getElementById("auth-body").hidden);
  // The e-mail form is folded away; sign-up asks only for a name, an address and one password
  await page.evaluate(() => { document.getElementById("auth-email").open = true; });
  await page.evaluate(() => setAuthTab("signup"));
  assert.equal(await page.evaluate(() => !!document.getElementById("f-gender") || !!document.getElementById("a-pass2")), false);
  await page.fill("#a-name", "Yasmina");
  await page.fill("#a-email", "yasmina@example.com");
  await page.fill("#a-pass", "parol-123456");
  await page.click("#auth-submit");
  await page.waitForFunction(() => !document.getElementById("auth-verify").hidden);
  assert.deepEqual(await gate(page), { verify: true, overlay: true, user: null, email: "yasmina@example.com" });
  assert.equal(await page.evaluate(() => window.__mails), 1);
  assert.equal(await page.evaluate(() => !!__db["users/new1"]), false, "nothing is written before verification");
  // Resending is paused for a minute (Firebase refuses quick repeats)
  assert.match(await page.textContent("#v-again"), /Qayta yuborish \(\d+ s\)/);
  assert.equal(await page.evaluate(() => document.getElementById("v-again").disabled), true);
  // "I confirmed" before confirming
  await page.click("[data-act=verify-check]");
  await page.waitForFunction(() => /hali tasdiqlanmagan/.test(document.getElementById("v-msg").textContent));
  // After the link in the mail is opened
  await page.evaluate(() => __fbVerify());
  await page.click("[data-act=verify-check]");
  await page.waitForFunction(() => USER && USER.uid === "new1" && document.getElementById("auth").hidden);
  const doc = await page.evaluate(() => __db["users/new1"]);
  assert.equal(doc.name, "Yasmina");
  assert.equal(await page.evaluate(() => document.getElementById("auth-verify").hidden), true);
  assert.deepEqual(errors, []);
  await page.close();
});

test("an unconfirmed account cannot stay in, even from an earlier local copy; it can switch accounts", async () => {
  const { page, errors } = await openFb(browser, "#home");
  await page.evaluate(() => { localStorage["ty-last-user"] = JSON.stringify({ uid: "u9", name: "X" }); });
  await page.evaluate(() => __fbUser({ uid: "u9", email: "x@example.com", providerData: [{ providerId: "password" }], emailVerified: false }));
  await page.waitForFunction(() => !document.getElementById("auth-verify").hidden);
  assert.equal((await gate(page)).user, null);
  assert.equal(await page.evaluate(() => localStorage["ty-last-user"] || null), null);
  // The resend button works once the pause is over
  await page.evaluate(() => { localStorage.removeItem("ty-verify-at"); verifyTick(); });
  await page.click("#v-again");
  await page.waitForFunction(() => /qayta yuborildi/.test(document.getElementById("v-msg").textContent));
  // "Boshqa pochta bilan kirish" signs out to the login form
  await page.click("[data-act=verify-out]");
  await page.waitForFunction(() => !document.getElementById("auth-body").hidden && document.getElementById("auth-verify").hidden);
  assert.equal(await page.evaluate(() => document.getElementById("auth-submit").disabled), false);
  // Google accounts are confirmed by Google and go straight in
  await page.evaluate(() => { __db["users/g1"] = { name: "G", gender: "m", birth: "2000-01-01", progress: { onb: 1 } }; __fbUser({ uid: "g1", email: "g@example.com", providerData: [{ providerId: "google.com" }], emailVerified: true }); });
  await page.waitForFunction(() => USER && USER.uid === "g1" && document.getElementById("auth").hidden);
  assert.deepEqual(errors, []);
  await page.close();
});

test("Google: a popup even in the installed app; redirect only when the popup is blocked; a lost redirect is explained", async () => {
  let { page, errors } = await openFb(browser, "#home");
  // Installed app (standalone display mode)
  await page.evaluate(() => { const mm = window.matchMedia; window.matchMedia = q => /standalone/.test(q) ? { matches: true, addListener() {}, addEventListener() {} } : mm(q); });
  await page.waitForFunction(() => !document.getElementById("auth-body").hidden);
  await page.click("[data-act=auth-google]");
  assert.deepEqual(await page.evaluate(() => window.__popups), ["google.com:"]);
  // A blocked popup falls back to the redirect and remembers it
  await page.evaluate(() => { window.__popupFail = "auth/popup-blocked"; });
  await page.click("[data-act=auth-google]");
  await page.waitForFunction(() => window.__popups.length === 3);
  assert.deepEqual(await page.evaluate(() => window.__popups.slice(1)), ["failed:google.com", "redirect:google.com"]);
  assert.ok(await page.evaluate(() => +sessionStorage.getItem("ty-redirect") > 0));
  await page.close();
  // Back from Google with no signed-in user (the browser dropped it): a clear message, not a silent login form
  ({ page, errors } = await openFb(browser, "#home", { session: { "ty-redirect": String(Date.now() - 5000) } }));
  await page.waitForFunction(() => /Google bilan kirish yakunlanmadi/.test(document.getElementById("auth-err").textContent));
  assert.equal(await page.evaluate(() => sessionStorage.getItem("ty-redirect")), null);
  // The message stays when the form is redrawn, and a new attempt clears it
  await page.evaluate(() => { document.getElementById("auth-email").open = true; });
  await page.evaluate(() => { setAuthTab("signup"); setAuthTab("login"); });
  assert.match(await page.textContent("#auth-err"), /yakunlanmadi/);
  await page.click("[data-act=auth-google]");
  assert.equal(await page.textContent("#auth-err"), "");
  // Default config keeps the Firebase sign-in domain
  assert.equal(await page.evaluate(() => window.__fbConfig.authDomain), undefined);
  assert.deepEqual(errors, []);
  await page.close();
});

test("inside Telegram (Mini App): the Telegram data leaves the address, Google sign-in explains to use e-mail or a browser", async () => {
  const { openFb } = require("./fakefb");
  const { page, errors } = await openFb(browser, "#tgWebAppData=query_id%3DAA%26user%3D1&tgWebAppVersion=7.0&tgWebAppPlatform=android");
  assert.equal(await page.evaluate(() => location.hash), "#home");
  assert.equal(await page.evaluate(() => [IN_TG, sessionStorage["ty-tg"], document.documentElement.classList.contains("in-tg")].join()), "true,1,true");
  assert.equal(await page.locator("#auth-guest").count(), 0, "no start without an account inside Telegram either");
  await page.click("[data-act=auth-google]");
  assert.match(await page.textContent("#auth-err"), /Google bilan kirib boʻlmaydi/);
  assert.deepEqual(await page.evaluate(() => window.__popups || []), [], "no Google popup inside Telegram");
  assert.deepEqual(errors, []);
});


// No guest mode (2026-12-08): the app opens only with an account; the old guest progress joins it at the sign-in
test("no guest mode: only sign-in buttons; old guest progress moves into the account; an unconfirmed e-mail waits", async () => {
  const { openFb } = require("./fakefb");
  let { page, errors } = await openFb(browser, "#home", { local: { "turkce-yol-v1": { xp: 50 }, "ty-guest": "1" } });
  await page.waitForFunction(() => !document.getElementById("auth-body").hidden);
  assert.equal(await page.locator("#auth-guest, [data-act=auth-guest]").count(), 0);
  assert.equal(await page.evaluate(() => document.getElementById("auth").hidden), false, "an old guest sees the sign-in screen too");
  assert.equal(await page.isVisible("[data-act=auth-google]"), true);
  assert.equal(await page.isVisible("#tab-signup"), false, "no new e-mail accounts");
  assert.match(await page.textContent("#auth-note"), /natijangiz hisobingizga oʻtadi/);
  // Signing in (Google here) carries the guest progress into the account
  await page.evaluate(() => __fbUser({ uid: "g1", displayName: "Ali", email: "ali@example.com" }));
  await page.waitForFunction(() => USER && USER.uid === "g1" && document.getElementById("auth").hidden);
  assert.equal(await page.evaluate(() => S.xp), 50);
  assert.equal(await page.evaluate(() => __db["users/g1"].progress.xp), 50);
  assert.equal(await page.evaluate(() => localStorage.getItem("ty-guest")), null);
  assert.deepEqual(errors, []);
  await page.close();
  // An e-mail account not confirmed yet: the confirm screen, no way past it
  ({ page, errors } = await openFb(browser, "#home"));
  await page.waitForFunction(() => !document.getElementById("auth-body").hidden);
  await page.evaluate(() => { document.getElementById("auth-email").open = true; setAuthTab("signup"); });
  await page.fill("#a-name", "Dilnoza"); await page.fill("#a-email", "d@example.com"); await page.fill("#a-pass", "parol-123456");
  await page.click("#auth-submit");
  await page.waitForFunction(() => !document.getElementById("auth-verify").hidden);
  assert.equal(await page.locator("#auth-verify [data-act=auth-guest]").count(), 0);
  assert.equal(await page.evaluate(() => !!__db["users/new1"]), false);
  await page.evaluate(() => __fbVerify());
  await page.click("#auth-verify [data-act=verify-check]");
  await page.waitForFunction(() => USER && USER.uid === "new1" && document.getElementById("auth").hidden);
  assert.deepEqual(errors, []);
  await page.close();
});
