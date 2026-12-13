// The AI assistant «Pamuk» (js/assist.js, assist-kb.js, bot/api/ai.js op "chat", 2026-12-09): the round button and when
// it shows; quick answers from the knowledge base (offline), the learner's own numbers, the dictionary; the AI answer
// with route buttons and Turkish chips; the server's prompt, the routes it may give back, its limit
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const { launch, openApp } = require("./helpers");

let browser;
before(async () => { browser = await launch(); });
after(async () => { await browser.close(); });

test("assistant data: every topic answers, every route exists in the app", () => {
  const A = require("../assist-kb.js");
  const app = fs.readdirSync("js").map(f => fs.readFileSync("js/" + f, "utf8")).join("\n");
  assert.ok(A.topics.length >= 40);
  assert.equal(new Set(A.topics.map(t => t.id)).size, A.topics.length);
  for (const t of A.topics) {
    assert.ok(t.k && t.a && t.a.length > 40, t.id);
    assert.ok(!/`/.test(t.a), "backticks are for Turkish chips only: " + t.id);
    assert.ok(!/['’](?=[a-z])/i.test(t.a.replace(/[A-Za-zÇĞİÖŞÜçğıöşü]+'[a-zçğıöşü]+/g, "")), "Uzbek ʻ ʼ, not ': " + t.id);
    (t.go || []).forEach(([r]) => assert.ok(A.routes[r], t.id + " → " + r));
  }
  for (const r of Object.keys(A.routes)) {
    const h = r.slice(1);
    assert.ok(new RegExp(`h === "${h}"|"${h}"|${h.replace("-", "\\-")}`).test(app) || ["home", "learn"].includes(h), "route in the app: " + r);
  }
  // Prices in the base are the plans' own
  const plans = A.topics.find(t => t.id === "plans").a, prem = fs.readFileSync("js/premium.js", "utf8");
  for (const p of plans.match(/\d{2} 000 soʻm/g)) assert.ok(prem.includes(p), p);
  assert.ok(!/\bTYS\b/.test(JSON.stringify(A)));
});

test("assistant server: the prompt holds the facts, routes are filtered, the last message must be the learner's, a daily limit", async () => {
  const ai = require("../bot/api/ai.js");
  ai._reset();
  const sys = ai.chatSys();
  assert.match(sys, /39 000 soʻm/); assert.match(sys, /#mock \(Deneme sınavı\)/); assert.match(sys, /backticks/);
  assert.deepEqual(ai.chatTidy({ a: "Salom", go: ["#mock", "course", "#evil", "#mock", "#lenta", "#prep"], kind: "site" }), { a: "Salom", go: ["#mock", "#course", "#lenta"], kind: "site" });
  assert.match(ai.chatParts({ msgs: [{ r: "u", t: "salom" }, { r: "a", t: "Salom!" }, { r: "u", t: "Pro nima?" }], ctx: { lv: 3, plan: "pro", name: "Ali" } })[0].text, /lv: 3; plan: pro[\s\S]*Learner: salom\nPamuk: Salom!\nLearner: Pro nima\?$/);
  assert.doesNotMatch(ai.chatParts({ msgs: [{ r: "u", t: "x" }], ctx: { name: "Ali" } })[0].text, /Ali/, "no name goes to the model");
  const env = { GEMINI_API_KEY: "k", GEMINI_MODEL: "gemini-x-flash" };
  let seen = null;
  const f = async (url, o) => {
    if (/models\?/.test(url) || /\/models$/.test(url)) return { ok: true, json: async () => ({ models: [{ name: "models/gemini-x-flash", supportedGenerationMethods: ["generateContent"] }] }) };
    seen = JSON.parse(o.body);
    return { ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: JSON.stringify({ a: "**Max** — 89 000 soʻm.", go: ["#mock", "#nope"], kind: "site" }) }] } }] }) };
  };
  let r = await ai.handle({ op: "chat", msgs: [{ r: "u", t: "Max qancha?" }], ctx: {} }, "u1", env, f);
  assert.equal(r.code, 200);
  assert.deepEqual(r.body.r, { a: "**Max** — 89 000 soʻm.", go: ["#mock"], kind: "site" });
  assert.match(seen.systemInstruction.parts[0].text, /You are Pamuk/);
  r = await ai.handle({ op: "chat", msgs: [{ r: "a", t: "Salom" }] }, "u1", env, f);
  assert.equal(r.code, 400);
  for (let i = 1; i < ai.LIMIT.chat; i++) await ai.handle({ op: "chat", msgs: [{ r: "u", t: "savol " + i }] }, "u2", env, f);
  r = await ai.handle({ op: "chat", msgs: [{ r: "u", t: "yana" }] }, "u2", env, f);
  assert.equal(r.code, 200, "the 40th is allowed");
  r = await ai.handle({ op: "chat", msgs: [{ r: "u", t: "yana" }] }, "u2", env, f);
  assert.deepEqual([r.code, r.body.error], [429, "limit"]);
});

test("assistant in the app: the button, quick answers, my numbers, the dictionary, going to a page; hidden in practice and the Lenta", async () => {
  const { page, errors } = await openApp(browser, "#home", { state: { xp: 1200, streak: 4, lastDay: null } });
  await page.waitForSelector("#as-fab:not([hidden])");
  assert.equal(await page.getAttribute("#as-fab", "data-s"), "off", "no AI server here: quick answers");
  const box = await page.locator("#as-fab").boundingBox();
  assert.ok(box.x > 390 / 2 && box.y > 844 - 220 && Math.abs(box.width - box.height) < 1, JSON.stringify(box));
  await page.click("#as-fab");
  await page.waitForSelector("#as-panel .as-chips .chip");
  assert.match(await page.textContent("#as-log"), /Pamuk/);
  assert.equal(await page.isHidden("#as-fab"), true, "the button hides under its window");
  // A question the base knows well: instant, with the route buttons
  await page.fill("#as-in", "Pro va Max tariflari farqi nima, narxi qancha?");
  await page.press("#as-in", "Enter");
  await page.waitForFunction(() => document.querySelectorAll("#as-log .as-msg.a").length >= 2);
  const last = page.locator("#as-log .as-msg.a").last();
  assert.match(await last.textContent(), /39 000 soʻm[\s\S]*89 000 soʻm/);
  assert.equal(await last.locator('[data-act="as-go"][data-r="#mock"]').count(), 1);
  assert.match(await last.textContent(), /Tez javob/);
  // My own numbers
  await page.evaluate(() => asAsk("Mening darajam va XPim qancha?"));
  await page.waitForFunction(() => /1200 XP/.test(document.querySelector("#as-log").textContent));
  // The dictionary when nothing else fits; Turkish shown as a chip
  await page.evaluate(() => asAsk("kitap"));
  await page.waitForFunction(() => document.querySelector('#as-log .as-tr[data-t="kitap"]'));
  // Going to a page closes the window
  await page.click('#as-log [data-act="as-go"][data-r="#mock"]');
  await page.waitForFunction(() => location.hash === "#mock" && document.getElementById("as-panel").hidden);
  // The chat stays for this tab
  await page.click("#as-fab");
  await page.waitForFunction(() => document.querySelectorAll("#as-log .as-msg.u").length === 3);
  await page.click('#as-panel [data-act="as-new"]');
  assert.equal(await page.locator("#as-log .as-msg.u").count(), 0);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.getElementById("as-panel").hidden);
  // Not over the Lenta, a practice or the exam
  await page.evaluate(() => { location.hash = "#lenta"; });
  await page.waitForFunction(() => document.getElementById("as-fab").hidden);
  await page.evaluate(() => { location.hash = "#home"; });
  await page.waitForFunction(() => !document.getElementById("as-fab").hidden);
  await page.evaluate(() => startSession("review"));
  await page.waitForFunction(() => document.getElementById("as-fab").hidden);
  assert.deepEqual(errors, []);
  await page.close();
});

test("assistant with the AI: the history and the learner's context go to the server; the answer's chips and buttons", async () => {
  const { page, errors } = await openApp(browser, "#home");
  const seen = [];
  await page.route("https://ai.test/**", r => {
    const b = JSON.parse(r.request().postData()); seen.push(b);
    return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, r: { a: "**-dı** — koʻrgan oʻtgan zamon: `Geldi.` — keldi.\n- **-mış** — eshitgan: `Gelmiş.` — kelgan ekan.", go: ["#guide"], kind: "turkish" } }) });
  });
  await page.evaluate(() => { window.AI_URL = "https://ai.test/api/ai"; USER = { uid: "u1" }; auth = { currentUser: { uid: "u1", emailVerified: true, providerData: [{ providerId: "google.com" }], getIdToken: async () => "tok" } }; asSync(); });
  await page.waitForFunction(() => document.getElementById("as-fab").dataset.s === "on");
  await page.click("#as-fab");
  await page.waitForSelector("#as-in");
  await page.fill("#as-in", "-dı va -mış farqi nima?");
  await page.click(".as-send");
  await page.waitForSelector('#as-log .as-tr[data-t="Geldi."]');
  assert.equal(seen.length, 1);
  assert.equal(seen[0].op, "chat");
  assert.deepEqual(seen[0].msgs, [{ r: "u", t: "-dı va -mış farqi nima?" }]);
  assert.ok(seen[0].ctx.route === "#home" && seen[0].ctx.lv >= 1 && !("name" in seen[0].ctx));
  assert.equal(await page.locator('#as-log [data-act="as-go"][data-r="#guide"]').count(), 1);
  assert.equal(await page.locator("#as-log li").count(), 1);
  // A known question is answered at once, and can still be asked of the AI
  await page.fill("#as-in", "Pro va Max tariflari farqi nima, narxi qancha?");
  await page.click(".as-send");
  await page.waitForSelector('#as-log [data-act="as-more"]');
  assert.equal(seen.length, 1, "no request for a quick answer");
  await page.click('#as-log [data-act="as-more"]');
  await page.waitForFunction(n => window.__n = document.querySelectorAll("#as-log .as-msg.a").length, 0);
  await page.waitForFunction(() => !document.querySelector('#as-log [data-act="as-more"]'));
  assert.equal(seen.length, 2);
  assert.deepEqual(seen[1].msgs.map(m => m.r), ["u", "a", "u"], "the history: the AI's earlier answer, not the quick one");
  assert.deepEqual(errors, []);
  await page.close();
});

// Pamuk as a teacher (2026-12-13): the answer as it is written (stream), the learner's level and the guide's topic,
// questions about Turkish go to the AI, the guide's topic offline
test("teacher on the server: the answer is passed on as it comes, the routes line is held back, a failed model gives way", async () => {
  const ai = require("../bot/api/ai.js");
  ai._reset();
  const env = { GEMINI_API_KEY: "k", GEMINI_MODEL: "gemini-x-flash" };
  const enc = new TextEncoder();
  const sse = chunks => new ReadableStream({ start(c) { chunks.forEach(t => c.enqueue(enc.encode("data: " + JSON.stringify({ candidates: [{ content: { parts: [{ text: t }] } }] }) + "\r\n\r\n"))); c.close(); } });
  let seen = null, fail = 1;
  const f = async (url, o) => {
    if (/models\?/.test(url)) return { ok: true, json: async () => ({ models: [{ name: "models/gemini-x-flash", supportedGenerationMethods: ["generateContent"] }, { name: "models/gemini-y-flash", supportedGenerationMethods: ["generateContent"] }] }) };
    if (fail-- > 0) return { ok: false, status: 503, json: async () => ({ error: { message: "overloaded" } }) };
    seen = { url, b: JSON.parse(o.body) };
    return { ok: true, body: sse(["**-dı** — koʻrgan oʻtgan zamon: `Geldi.`\n", "**Sinab koʻring:** `Dün okula ...`\nG", "O: #guide #gx #evil"]) };
  };
  const outs = [];
  const r = await ai.handle({ op: "chat", stream: true, msgs: [{ r: "u", t: "-dı nima?" }], ctx: { cefr: "A2", ref: "A2.06 -di va -mish farqi", name: "Ali" } }, "u1", env, f, Date.now(), { start() { outs.push("start"); }, write(o) { outs.push(o); } });
  assert.deepEqual(r, { streamed: true });
  assert.match(seen.url, /:streamGenerateContent\?alt=sse$/);
  const p = seen.b.contents[0].parts[0].text, sys = seen.b.systemInstruction.parts[0].text;
  assert.match(p, /cefr: A2/); assert.match(p, /GUIDE[\s\S]*A2\.06/); assert.doesNotMatch(p, /Ali/);
  assert.match(sys, /Sinab koʻring/); assert.match(sys, /GO: #guide/); assert.match(sys, /39 000 soʻm/);
  assert.equal(outs[0], "start");
  const text = outs.filter(o => o.d).map(o => o.d).join("");
  assert.doesNotMatch(text, /GO:|#evil/, "the routes line never reaches the learner");
  const end = outs[outs.length - 1];
  assert.deepEqual(end.go, ["#guide", "#gx"]);
  assert.equal(end.a, "**-dı** — koʻrgan oʻtgan zamon: `Geldi.`\n**Sinab koʻring:** `Dün okula ...`");
  assert.ok(end.a.startsWith(text.trim()));
  // Every model fails before a word: a normal error, nothing streamed
  ai._reset();
  const bad = async url => /models\?/.test(url) ? { ok: true, json: async () => ({ models: [] }) } : { ok: false, status: 429, json: async () => ({ error: { message: "quota" } }) };
  const r2 = await ai.handle({ op: "chat", stream: true, msgs: [{ r: "u", t: "x" }] }, "u1", env, bad, Date.now(), { start() { throw new Error("started"); }, write() { throw new Error("written"); } });
  assert.deepEqual([r2.code, r2.body.error], [429, "quota"]);
  // Without stream (the app's older versions): the JSON answer as before
  assert.equal((await ai.handle({ op: "chat", msgs: [{ r: "u", t: "x" }] }, "u3", env, async url => /models\?/.test(url) ? { ok: true, json: async () => ({ models: [] }) } : { ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: JSON.stringify({ a: "Salom", go: [], kind: "other" }) }] } }] }) }, Date.now(), { start() {}, write() {} })).body.r.a, "Salom");
});

test("teacher in the app: the answer shows as it comes; Turkish questions go to the AI with the level and the guide's topic", async () => {
  const { page, errors } = await openApp(browser, "#home");
  const seen = [];
  await page.route("https://ai.test/**", r => {
    const b = JSON.parse(r.request().postData()); seen.push(b);
    const lines = [{ d: "**Buyruq mayli** — " }, { d: "`Gel!` — kel!\n**Sinab koʻring:** `otur` → ?" }, { end: 1, a: "**Buyruq mayli** — `Gel!` — kel!\n**Sinab koʻring:** `otur` → ?", go: ["#gx"] }];
    return r.fulfill({ status: 200, contentType: "application/x-ndjson", body: lines.map(o => JSON.stringify(o)).join("\n") + "\n" });
  });
  await page.evaluate(() => { window.AI_URL = "https://ai.test/api/ai"; USER = { uid: "u1" }; auth = { currentUser: { uid: "u1", emailVerified: true, providerData: [{ providerId: "google.com" }], getIdToken: async () => "tok" } }; asSync(); });
  await page.click("#as-fab");
  await page.waitForSelector("#as-in");
  await page.evaluate(() => loadGram());
  await page.evaluate(() => asAsk("Emir kipi qanday?"));
  await page.waitForSelector('#as-log .as-tr[data-t="Gel!"]');
  assert.equal(seen.length, 1);
  assert.equal(seen[0].stream, true);
  assert.match(seen[0].ctx.cefr, /^[ABC][12]$/);
  assert.match(seen[0].ctx.ref, /Buyruq mayli/, "the guide's own topic goes with the question");
  const last = page.locator("#as-log .as-msg.a").last();
  assert.equal(await last.locator('[data-act="as-go"][data-r="#gx"]').count(), 1);
  assert.equal(await last.locator('[data-act="as-go"][data-r^="#g-"]').count(), 1, "a button to the guide's topic");
  assert.equal(await page.locator("#as-live").count(), 0, "written to the end");
  // «tarjima qilib ber» is a lesson, not the Tarjimon's page from the base
  await page.evaluate(() => asAsk("Shu gapni turkchaga tarjima qilib ber: men uyga ketyapman"));
  await page.waitForFunction(() => document.querySelectorAll("#as-log .as-msg.a").length >= 3 && !AS_BUSY);
  assert.equal(seen.length, 2);
  assert.deepEqual(seen[1].msgs.map(m => m.r), ["u", "a", "u"]);
  // Offline: the guide's topic is the quick answer
  await page.evaluate(() => { window.AI_URL = ""; asSync(); });
  await page.evaluate(() => asAsk("Emir kipi nima?"));
  await page.waitForFunction(() => /Buyruq mayli/.test([...document.querySelectorAll("#as-log .as-msg.a")].pop().textContent));
  assert.equal(await page.locator("#as-log .as-msg.a").last().locator('[data-r^="#g-"]').count(), 1);
  assert.equal(seen.length, 2);
  assert.deepEqual(errors, []);
  await page.close();
});
