// Telegram Mini App 2.0 and Telegram Stars payments (2026-12-16)
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { launch, openApp } = require("./helpers");

const ROOT = path.resolve(__dirname, "..");
const stars = require("../tools/stars.js");
const DAY = 864e5;

test("stars: invoice, checkout before the charge, the change of plan like the app's", () => {
  const b = stars.invoiceBody("max", "tg12345");
  assert.equal(b.currency, "XTR");
  assert.equal(b.payload, "ty1|max|tg12345");
  assert.deepEqual(b.prices, [{ label: "Max · 30 kun", amount: 550 }]);
  assert.ok(b.title.length <= 32 && b.description.length <= 255, "Telegram's limits");
  assert.equal(stars.invoiceBody("gold", "u1"), null);
  assert.equal(stars.invoiceBody("pro", "bad uid/x"), null);
  assert.deepEqual(stars.parsePayload("ty1|pro|abc"), { plan: "pro", uid: "abc" });
  assert.equal(stars.parsePayload("ty1|pro|a/b"), null);

  const q = { id: "q1", currency: "XTR", total_amount: 550, invoice_payload: "ty1|max|u1" };
  assert.deepEqual(stars.checkout(q), { method: "answerPreCheckoutQuery", pre_checkout_query_id: "q1", ok: true });
  assert.equal(stars.checkout(Object.assign({}, q, { total_amount: 250 })).ok, false, "an old price is refused");
  assert.equal(stars.checkout(Object.assign({}, q, { currency: "USD" })).ok, false);
  const bad = stars.checkout(Object.assign({}, q, { invoice_payload: "x" }));
  assert.equal(bad.ok, false); assert.ok(bad.error_message);

  // Prices: the same as the app's plans
  const prem = fs.readFileSync(path.join(ROOT, "js/premium.js"), "utf8");
  for (const k of ["pro", "max"]) {
    const m = new RegExp(`${k}:\\s*\\{[^}]*?sum:\\s*(\\d+)[^}]*?stars:\\s*(\\d+)`).exec(prem);
    assert.ok(m, "PLANS." + k);
    assert.equal(+m[2], stars.STARS[k], k + " stars");
    assert.equal(+m[1], stars.PRICE[k], k + " soʻm");
  }
  // untilNew = premUntilNew (js/premium.js)
  const fn = /function premUntilNew[\s\S]*?\n\}/.exec(prem)[0];
  const premUntilNew = new Function("PREM_DAYS", "PLANS", fn + "; return premUntilNew;")(30, { pro: { sum: stars.PRICE.pro }, max: { sum: stars.PRICE.max } });
  const now = Date.UTC(2026, 11, 16);
  for (const [was, wp, p] of [[0, "pro", "max"], [now + 20 * DAY, "pro", "max"], [now + 5 * DAY, "max", "max"], [now + 9 * DAY, "max", "pro"], [now - DAY, "max", "pro"]])
    assert.equal(stars.untilNew(was, wp, p, now), premUntilNew(was, wp, p, now));
  assert.equal(stars.untilNew(now + 5 * DAY, "max", "max", now), now + 35 * DAY);
});

// A fake Firestore REST for grant(): prem/{uid} and pays/{charge}
function fakeFs(prem) {
  const docs = {}, calls = [];
  if (prem) docs["prem/u1"] = prem;
  const f = async (url, o = {}) => {
    calls.push({ url, o });
    const m = /documents\/(prem|pays)\/([^:]+)$/.exec(url);
    if (m && !o.method) {
      const d = docs[m[1] + "/" + decodeURIComponent(m[2])];
      return d ? { ok: true, status: 200, json: async () => ({ fields: d }) } : { ok: false, status: 404, json: async () => ({}) };
    }
    if (/:commit$/.test(url)) {
      const w = JSON.parse(o.body).writes, name = x => x.update.name.replace(/^.*documents\//, "");
      if (w.some(x => x.currentDocument && x.currentDocument.exists === false && docs[name(x)])) return { ok: false, status: 409, text: async () => "ALREADY_EXISTS" };
      w.forEach(x => { docs[name(x)] = x.update.fields; });
      return { ok: true, status: 200, json: async () => ({}) };
    }
    throw new Error("unexpected " + url);
  };
  return { f, docs, calls };
}

test("stars: the payment opens the plan once, a repeated update does not add days", async () => {
  const now = Date.UTC(2026, 11, 16, 9);
  const fs1 = fakeFs({ until: { timestampValue: new Date(now + 20 * DAY).toISOString() }, plan: { stringValue: "pro" } });
  const g = await stars.grant({ token: "t", uid: "u1", plan: "max", charge: "ch1", stars: 550, from: 7, f: fs1.f, now });
  assert.equal(g.until, stars.untilNew(now + 20 * DAY, "pro", "max", now));
  assert.equal(fs1.docs["prem/u1"].plan.stringValue, "max");
  assert.equal(fs1.docs["prem/u1"].by.stringValue, "stars");
  assert.equal(fs1.docs["pays/ch1"].uid.stringValue, "u1");
  assert.equal(fs1.docs["pays/ch1"].stars.integerValue, "550");
  const again = await stars.grant({ token: "t", uid: "u1", plan: "max", charge: "ch1", stars: 550, f: fs1.f, now: now + 1000 });
  assert.equal(again.dup, true);
  assert.equal(Date.parse(fs1.docs["prem/u1"].until.timestampValue), g.until, "no second 30 days");

  // successful_payment → the webhook's calls: the learner and the admin
  const pay = (payload, cur = "XTR") => ({ update_id: 9, message: { message_id: 3, date: now / 1000, chat: { id: 77, type: "private" }, from: { id: 77, first_name: "Ali" },
    successful_payment: { currency: cur, total_amount: 250, invoice_payload: payload, telegram_payment_charge_id: "ch2" } } });
  const env = { TG_ADMIN: "5", PAY_SA_B64: "x" };
  const fs2 = fakeFs(null);
  // grant() makes its own token from the key; give it one through a wrapped fetch
  const f2 = async (url, o) => /oauth2/.test(url) ? { json: async () => ({ access_token: "t" }) } : fs2.f(url, o);
  // A real-looking key so the JWT can be signed
  const { generateKeyPairSync } = require("crypto");
  const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 1024 });
  env.PAY_SA_B64 = Buffer.from(JSON.stringify({ client_email: "a@b", private_key: privateKey.export({ type: "pkcs8", format: "pem" }), project_id: "t-rk-e" })).toString("base64");
  const out = await stars.update(pay("ty1|pro|u1"), env, f2, now);
  assert.equal(out[0].chat_id, 77); assert.match(out[0].text, /Toʻlov qabul qilindi/); assert.match(out[0].text, /Pro tarifi faol/);
  assert.equal(out[0].reply_markup.inline_keyboard[0][0].web_app.url, "https://turkceyol.web.app/");
  assert.equal(out[1].chat_id, 5); assert.match(out[1].text, /tarif ochildi/); assert.match(out[1].text, /u1/);
  assert.equal(fs2.docs["prem/u1"].plan.stringValue, "pro");
  // Without the key: the learner waits, the admin opens it by hand
  const man = await stars.update(pay("ty1|max|u9"), { TG_ADMIN: "5" }, async () => { throw new Error("no fetch"); }, now);
  assert.match(man[0].text, /bir necha daqiqada/); assert.match(man[1].text, /QOʻLDA OCHING/); assert.match(man[1].text, /u9/);
  // An unknown payload is not granted
  const odd = await stars.update(pay("other"), env, f2, now);
  assert.match(odd[1].text, /Notanish/);
  // Before the charge
  const pre = await stars.update({ update_id: 1, pre_checkout_query: { id: "p", currency: "XTR", total_amount: 250, invoice_payload: "ty1|pro|u1" } }, env);
  assert.deepEqual(pre, [{ method: "answerPreCheckoutQuery", pre_checkout_query_id: "p", ok: true }]);
  // The admin's refund; anyone else's /refund is an ordinary message
  const rf = await stars.update({ message: { chat: { id: 5 }, text: "/refund 77 ch2" } }, env);
  assert.deepEqual(rf[1], { method: "refundStarPayment", user_id: 77, telegram_payment_charge_id: "ch2" });
  assert.equal(await stars.update({ message: { chat: { id: 6 }, text: "/refund 77 ch2" } }, env), null);
  assert.equal(await stars.update({ message: { chat: { id: 6 }, text: "salom" } }, env), null);
});

test("stars: the AI server makes the invoice link for the signed-in account", async () => {
  const ai = require("../bot/api/ai.js");
  ai._reset();
  const seen = [];
  const f = async (url, o) => { seen.push({ url, body: JSON.parse(o.body) }); return { status: 200, json: async () => ({ ok: true, result: "https://t.me/$inv123" }) }; };
  const r = await ai.handle({ op: "invoice", plan: "pro" }, "tg42", { TG_BOT_TOKEN: "1:abc" }, f, Date.now());
  assert.equal(r.code, 200);
  assert.deepEqual(r.body.r, { link: "https://t.me/$inv123", stars: 250, plan: "pro" });
  assert.match(seen[0].url, /bot1:abc\/createInvoiceLink$/);
  assert.equal(seen[0].body.payload, "ty1|pro|tg42");
  assert.equal(seen[0].body.currency, "XTR");
  assert.equal((await ai.handle({ op: "invoice", plan: "pro" }, "tg42", {}, f)).code, 503, "no bot token");
  assert.equal((await ai.handle({ op: "invoice", plan: "gold" }, "tg42", { TG_BOT_TOKEN: "1:abc" }, f)).code, 400);
  const bad = async () => ({ status: 400, json: async () => ({ ok: false, description: "x" }) });
  assert.equal((await ai.handle({ op: "invoice", plan: "max" }, "tg42", { TG_BOT_TOKEN: "1:abc" }, bad)).code, 502);
  ai._reset();
  // The deployed function finds stars.js next to it (2026-12-17: Vercel had not packed ../tools/stars.js for ai.js,
  // every invoice failed): the assembled folder, without the tools/ copy, still makes the link
  const os = require("os"), tmp = fs.mkdtempSync(path.join(os.tmpdir(), "inv-"));
  const dir = require("../tools/bot-deploy.js").assemble(tmp);
  assert.ok(fs.existsSync(path.join(dir, "api/stars.js")), "api/stars.js");
  fs.rmSync(path.join(dir, "tools/stars.js"));
  const aiLive = require(path.join(dir, "api/ai.js"));
  const live = await aiLive.handle({ op: "invoice", plan: "max" }, "tg7", { TG_BOT_TOKEN: "1:abc" }, f, Date.now());
  assert.equal(live.code, 200); assert.equal(live.body.r.stars, 550);
  fs.rmSync(tmp, { recursive: true, force: true });
  const vj = JSON.parse(fs.readFileSync(path.join(ROOT, "bot/vercel.json"), "utf8"));
  assert.match(vj.functions["api/ai.js"].includeFiles, /api\/stars\.js/);
  // The deploy carries stars.js and the bot token; the webhook listens to payments; a real invoice is made at deploy
  const dep = fs.readFileSync(path.join(ROOT, "tools/bot-deploy.js"), "utf8");
  assert.ok(dep.includes('"stars.js"')); assert.match(dep, /pre_checkout_query/); assert.match(dep, /PAY_SA_B64/);
  assert.match(dep, /invoiceCheck\(aiUrl/);
  assert.match(fs.readFileSync(path.join(ROOT, "tools/telegram.js"), "utf8"), /paysupport/);
  // The Main Mini App is set in BotFather: shared links and the channel's button open the app inside Telegram
  assert.match(fs.readFileSync(path.join(ROOT, "firebase-config.js"), "utf8"), /window\.TG_MAIN_APP = true;/);
  assert.match(fs.readFileSync(path.join(ROOT, "tools/telegram.js"), "utf8"), /url: BOT \+ "\?startapp"/);
  const { reply } = require("../tools/telegram-bot.js");
  assert.match(reply("/paysupport", Date.now() / 1000, 1).text, /\/savol/);
});

// A fake Telegram.WebApp that records every call
const FAKE_TG = () => {
  const calls = window.__tg = [];
  const rec = n => (...a) => { calls.push([n, ...a]); };
  let back = null;
  window.Telegram = { WebApp: {
    platform: "android", version: "8.0", initData: "", initDataUnsafe: {}, isFullscreen: true,
    isVersionAtLeast: v => parseFloat(v) <= 8.0,
    safeAreaInset: { top: 24, bottom: 10 }, contentSafeAreaInset: { top: 16, bottom: 0 },
    ready: rec("ready"), expand: rec("expand"), disableVerticalSwipes: rec("swipes"), requestFullscreen: rec("fullscreen"), exitFullscreen() { calls.push(["exitFull"]); this.isFullscreen = false; },
    onEvent: rec("onEvent"), setHeaderColor: rec("header"), setBackgroundColor: rec("bg"), setBottomBarColor: rec("bottom"),
    enableClosingConfirmation: rec("closeOn"), disableClosingConfirmation: rec("closeOff"),
    BackButton: { isVisible: false, show() { this.isVisible = true; }, hide() { this.isVisible = false; }, onClick(f) { back = f; } },
    HapticFeedback: { impactOccurred: rec("impact"), notificationOccurred: rec("notify") },
    openTelegramLink: rec("link"), openLink: rec("open"),
    openInvoice: (url, cb) => { calls.push(["invoice", url]); window.__invCb = cb; }
  } };
  window.__back = () => back && back();
};

test("mini app: full screen, safe area, colours, Back button, start parameter, haptics, sharing, Stars", async () => {
  const browser = await launch();
  try {
    const { page, errors } = await openApp(browser, "#tgWebAppData=user%3D1&tgWebAppVersion=8.0&tgWebAppPlatform=android&tgWebAppStartParam=mock", { init: FAKE_TG });
    await page.waitForFunction(() => window.__tg.some(c => c[0] === "exitFull"));
    const st = await page.evaluate(() => ({
      calls: window.__tg.map(c => c[0]), top: document.documentElement.style.getPropertyValue("--safe-area-inset-top"),
      bottom: document.documentElement.style.getPropertyValue("--safe-area-inset-bottom"), header: (window.__tg.find(c => c[0] === "header") || [])[1],
      bg: getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()
    }));
    // No full screen (2026-12-17): Telegram's own buttons covered the exam's top bar — a full-screen launch is left
    for (const c of ["ready", "expand", "swipes", "exitFull", "header", "bg", "bottom"]) assert.ok(st.calls.includes(c), c);
    assert.ok(!st.calls.includes("fullscreen"), "full screen is not asked for");
    assert.equal(st.top, "max(40px, env(safe-area-inset-top))"); assert.equal(st.bottom, "max(10px, env(safe-area-inset-bottom))");
    // Still in full screen without Telegram's content inset: room for its buttons all the same
    assert.equal(await page.evaluate(() => { Telegram.WebApp.isFullscreen = true; Telegram.WebApp.contentSafeAreaInset = {}; tgInset(); return document.documentElement.style.getPropertyValue("--safe-area-inset-top"); }), "max(80px, env(safe-area-inset-top))");
    // The exam's bar sits below that line
    assert.equal(await page.evaluate(() => { const d = document.createElement("div"); d.className = "mk-bar"; d.style.position = "fixed"; document.body.append(d); const t = d.getBoundingClientRect().top; d.remove(); return t; }), 86);
    await page.evaluate(() => { Telegram.WebApp.isFullscreen = false; Telegram.WebApp.contentSafeAreaInset = { top: 16, bottom: 0 }; tgInset(); });
    assert.equal(st.header, st.bg);
    // The start parameter of a direct link: the exam page, Telegram's Back button to go home
    await page.waitForFunction(() => location.hash === "#mock");
    await page.waitForFunction(() => Telegram.WebApp.BackButton.isVisible);
    await page.evaluate(() => window.__back());
    await page.waitForFunction(() => ["#home", ""].includes(location.hash));
    await page.waitForFunction(() => !Telegram.WebApp.BackButton.isVisible);
    // Not a second time in this session
    assert.equal(await page.evaluate(() => { tgGo(); return location.hash; }), "#home");
    // A window open on the home page shows Back; Back closes it
    await page.evaluate(() => openSheet("<p>x</p>"));
    await page.waitForFunction(() => Telegram.WebApp.BackButton.isVisible);
    await page.evaluate(() => window.__back());
    await page.waitForFunction(() => document.getElementById("sheet").hidden && !Telegram.WebApp.BackButton.isVisible);
    // An exam asks before Telegram closes
    await page.evaluate(() => document.documentElement.classList.add("mk-run"));
    await page.waitForFunction(() => window.__tg.some(c => c[0] === "closeOn"));
    await page.evaluate(() => document.documentElement.classList.remove("mk-run"));
    await page.waitForFunction(() => window.__tg.filter(c => c[0] === "closeOff").length > 0 && window.__tg.map(c => c[0]).lastIndexOf("closeOff") > window.__tg.map(c => c[0]).lastIndexOf("closeOn"));
    // Haptics through Telegram
    await page.evaluate(() => { haptic(true); haptic(false); hapticDone(); });
    const hp = await page.evaluate(() => window.__tg.filter(c => c[0] === "impact" || c[0] === "notify"));
    assert.deepEqual(hp, [["impact", "light"], ["notify", "error"], ["notify", "success"]]);
    // Sharing: Telegram's own window; with the Main Mini App a page link opens the Mini App
    await page.evaluate(() => shareLink("https://turkceyol.web.app/#do-abc123", "Salom"));
    let link = await page.evaluate(() => window.__tg.filter(c => c[0] === "link").pop()[1]);
    assert.ok(link.startsWith("https://t.me/share/url?url="));
    assert.equal(decodeURIComponent(/url=([^&]+)/.exec(link)[1]), "https://turkceyol.web.app/#do-abc123");
    assert.deepEqual(await page.evaluate(() => { window.TG_MAIN_APP = true; return [tgAppLink("https://turkceyol.web.app/#do-abc123"), tgAppLink("https://turkceyol.web.app/"), tgAppLink("https://example.com/")]; }),
      ["https://t.me/TurkceYolBot?startapp=do-abc123", "https://t.me/TurkceYolBot?startapp", "https://example.com/"]);
    // The plans inside Telegram: Stars only, no card
    const asked = [];
    await page.route("https://ai.test/**", r => { asked.push(JSON.parse(r.request().postData())); return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, r: { link: "https://t.me/$inv1", stars: 550, plan: "max" } }) }); });
    await page.evaluate(() => { window.AI_URL = "https://ai.test/api/ai"; USER = { uid: "tg1" }; auth = { currentUser: { uid: "tg1", emailVerified: true, providerData: [], getIdToken: async () => "tok" } }; premSheet(null, { plan: "max" }); });
    const btn = page.locator('#sheet [data-act="prem-stars"]');
    assert.match(await btn.textContent(), /550 Stars — Max/);
    assert.equal(await page.locator('#sheet [data-act="prem-pay"]').count(), 0, "no card payment inside Telegram");
    assert.match(await page.locator("#sheet").textContent(), /250 ⭐ Stars/);
    await btn.click();
    await page.waitForFunction(() => window.__tg.some(c => c[0] === "invoice"));
    assert.deepEqual(asked, [{ op: "invoice", plan: "max" }]);
    assert.equal(await page.evaluate(() => window.__tg.find(c => c[0] === "invoice")[1]), "https://t.me/$inv1");
    await page.evaluate(() => window.__invCb("cancelled"));
    assert.equal(await btn.isDisabled(), false);
    // A server fault is said as one, not as «check the internet»
    await page.unroute("https://ai.test/**");
    await page.route("https://ai.test/**", r => r.fulfill({ status: 500, contentType: "application/json", body: '{"error":"server"}' }));
    await btn.click();
    await page.waitForFunction(() => /vaqtincha ishlamayapti/.test((document.querySelector(".toast") || {}).textContent || ""), null, { timeout: 10000 });
    assert.equal(await page.evaluate(() => window.__tg.filter(c => c[0] === "invoice").length), 1);
    assert.deepEqual(errors, []);
    await page.close();

    // On the site (not inside Telegram) nothing of this: the card flow as before
    const site = await openApp(browser, "#home");
    assert.equal(await site.page.evaluate(() => { window.AI_URL = "https://ai.test/api/ai"; premSheet(null, {}); return document.querySelectorAll('#sheet [data-act="prem-stars"]').length; }), 0);
    assert.equal(await site.page.evaluate(() => typeof tgShare === "function" && tgShare("https://turkceyol.web.app/", "x")), false);
    await site.page.close();
  } finally { await browser.close(); }
});
