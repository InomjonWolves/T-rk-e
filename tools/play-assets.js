// Google Play store pictures (Android 7-bosqich): 8 phone screenshots 1080×1920 with a caption, the feature graphic
// 1024×500 and the 512×512 icon → native/play/. The screens are the app itself (index.html in app mode, a demo
// progress), drawn by Playwright; captions are ours. Run: node tools/play-assets.js
const path = require("path");
const fs = require("fs");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "native", "play");
const URL = "file://" + path.join(ROOT, "index.html");

// A finished full exam: listening and reading mostly right, writing and speaking graded by the AI examiner (made-up
// grades, no server), an earlier attempt for the progress line. Runs in the page.
async function mockDemo() {
  await loadMock(); await loadMorph();
  window.AI_URL = "https://ai.invalid/api/ai"; USER = { uid: "demo" };
  auth = { currentUser: { uid: "demo", emailVerified: true, providerData: [{ providerId: "google.com" }], getIdToken: async () => "t" } };
  S.aiOk = true; S.mkh = { [(Date.now() - 9 * 864e5).toString(36)]: { t: "b5", v: 41, s: { l: 47, r: 43, w: 36, s: 38 }, f: 1, x: 1 } };
  mkStart("b5", "all");
  const t = mkTest("b5");
  ["l", "r"].forEach(sec => mkQs(t, sec).forEach((x, i) => {
    const ok = i % 5 !== 3, o = x.q.o || x.p.o;
    MK.ans[sec][x.k] = mkKind(x) === "gap" ? (ok ? x.q.a.split(" / ")[0] : "bilmiyorum") : ok ? x.q.a : (x.q.a + 1) % o.length;
  }));
  const ERR = { "1.1": [["okudun mu", "okudunmu", "spelling", "«mi» soʻroq yuklamasi alohida yoziladi"], ["Yarın akşam", "Yarın akşamda", "grammar", "«yarın akşam» — payt: -da qoʻshimchasi kerak emas"], ["daha ucuz", "daha arzon", "word", "«arzon» — oʻzbekcha; turkchasi «ucuz»"]],
    "1.2": [["rica ediyorum", "rica ederim", "style", "Rasmiy xatda «rica ediyorum» koʻproq ishlatiladi"]], "2": [] };
  const BANDS = { "1.1": { ta: 5, co: 4, lx: 4, gr: 3 }, "1.2": { ta: 4, co: 4, lx: 4, gr: 4 }, "2": { ta: 4, co: 4, lx: 3, gr: 4 } };
  MK.ai = true; MK.aw = {};
  t.w.tasks.forEach(tk => {
    let txt = tk.m; ERR[tk.id].forEach(([r, w]) => { txt = txt.replace(r, w); });
    MK.ans.w[tk.id] = txt;
    MK.aw[tk.id] = { b: BANDS[tk.id], level: "B2", points: tk.need.map(() => true), errors: ERR[tk.id].map(([r, w, type, why]) => ({ wrong: w, right: r, type, why })), fixed: tk.m,
      good: ["Xat tabiiy va samimiy: doʻstga yozilgandek", "Fikrlar «çünkü», «belki» bilan bogʻlangan"], tips: ["Turkcha va oʻzbekcha oʻxshash soʻzlarni (ucuz / arzon) adashtirmang"],
      summary: "Barcha talablar bajarilgan, uslub mos. Bir nechta imlo va soʻz xatosi bor.", txt };
  });
  MK.as = {};
  mkTurns(t).forEach((x, i) => { MK.as[i] = { said: x.q.m, b: { ta: 4, fl: 4, lx: 3, gr: 3, pr: 4 }, level: "B2", points: [], errors: [], good: [], tips: [], summary: "" }; MK.ans.s[i] = { text: x.q.m }; });
  MK.secs.forEach(s => { MK.score[s] = mkScoreSec(t, s); });
  MK.xp = { l: 40, r: 40, w: 60, s: 60 }; MK.si = 3; MK.started = Date.now() - 3 * 3600e3;
  mkDone(t); mkSave(); mkRender(true);
  ACH_QUEUE.length = 0; document.getElementById("celebrate").hidden = true;
}

// [file, caption, route, setup in the page (async; a list runs in turn), wait ms]
const SHOTS = [
  ["01-imtihon", "Imtihonga tayyorlov: haqiqiy formatdagi sinov", "#home", null],
  ["02-natija", "75 ballik natija va taxminiy CEFR darajasi", "#mock", mockDemo, 2200],
  ["03-ai", "AI imtihonchi xatolaringizni tuzatib beradi", "#mock", [mockDemo, () => {
    const box = [...document.querySelectorAll(".mk-rvbox")].find(b => b.querySelector(".mk-wrv")); box.open = true;
    window.scrollTo(0, box.querySelector(".mk-wrv .mk-rub").getBoundingClientRect().top + scrollY - 70);
  }], 500],
  ["04-yol", "A1 dan C1 gacha: 40 boʻlimli bepul kurs", "#course", () => { const p = document.querySelectorAll(".pn-row")[1]; window.scrollTo(0, p.getBoundingClientRect().top + scrollY - 40); }],
  ["05-mashq", "Oʻyindek mashqlar: seriya, XP va ovozlar", "#practice", async () => {
    startSession("quiz", "all");
    const pick = () => document.querySelector('[data-act=answer][data-ok="1"]').click();
    for (let i = 0; i < 2; i++) { pick(); document.querySelector("[data-act=next]").click(); }
    pick();
  }, 380],
  ["06-gapirish", "Gapiring — ilova talaffuzingizni tekshiradi", "#practice", async () => {
    startSession("say", "pron");
    await new Promise(r => setTimeout(r, 700));
    document.getElementById("mic-btn").click();
    await new Promise(r => setTimeout(r, 400));
  }, 300],
  ["07-soz", "Soʻzni bosing — tarjima va har bir qoʻshimcha", "#oqish", async () => {
    await loadOq(); await loadMorph(); location.hash = "#oqish-" + OQ[3].id;
    for (let i = 0; i < 40 && !document.querySelector(".oq-text .mw"); i++) await new Promise(r => setTimeout(r, 100));
    const ws = [...document.querySelectorAll(".oq-text .mw")], deep = n => ws.find(x => { const r = Morph.parse(x.textContent)[0]; return r && r.parts.length >= n; });
    const w = deep(3) || deep(2) || ws[4];
    window.scrollTo(0, w.getBoundingClientRect().top + scrollY - 160); mwOpen(w);
  }, 700],
  ["08-seriya", "Seriya kalendari va muzlatgich", "#profile", () => {
    document.querySelector('[data-act="streak"]').click();
    // Early in a month its calendar is nearly empty: the previous month shows the streak
    if (new Date().getDate() < 12) document.querySelector('[data-act="stk-m"][data-d="-1"]').click();
  }, 500]
];

// Demo progress: a 12-day streak with a frozen day, A1 half done, today's XP on the way to the goal
function demoState() {
  const DAY = 864e5, dn = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / DAY), key = n => new Date(n * DAY).toISOString().slice(0, 10);
  const days = {};
  for (let k = 0; k < 26; k++) if (k !== 4 && k !== 13 && k !== 14) days[key(dn - k)] = { xp: 40 + (k * 17) % 60, sec: 600, rev: 12 };
  const done = { e: {}, v: {}, done: 1 };
  return { xp: 3480, lvl: 9, streak: 12, best: 15, lastDay: key(dn), day: key(dn), dayXp: 40, goal: 50, frz: 1, frzD: [key(dn - 4)], days, onb: 1,
    k: { "a1-1": done, "a1-2": done, "a1-3": done, "a1-4": { e: {}, v: {} } }, place: { skipped: 1 }, achv: {}, sfx: false, first: key(dn - 40) };
}

async function appShot(browser, [name, , hash, setup, wait = 250]) {
  const page = await browser.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
  await page.route("**/firebase-config.js", r => r.fulfill({ body: "window.FIREBASE_CONFIG=null", contentType: "text/javascript" }));
  await page.route(/^https?:\/\//, r => r.abort());
  await page.addInitScript(st => {
    window.TY_NATIVE = 1;
    sessionStorage["ty-welcomed"] = "1";
    localStorage["turkce-yol-v1"] = JSON.stringify(st);
    // The phone "hears" the word exactly (speaking screen)
    window.SpeechRecognition = class { start() { setTimeout(() => { const res = [{ transcript: SES.items[SES.i].tr }]; res.isFinal = true; this.onresult({ results: [res] }); this.onend(); }, 60); } stop() {} };
  }, demoState());
  await page.goto(URL + hash);
  await page.addStyleTag({ content: "#pamuk-say,#celebrate,.toast{display:none!important} *{caret-color:transparent!important}" });
  await page.waitForTimeout(600);
  // About 400 words already learned (the demo progress), then the page is drawn again
  await page.evaluate(() => { ALL.slice(0, 412).forEach(w => { S.srs[w.tr] = { i: 8, e: 2.5, d: dayNum() + 5, r: 3, m: 0, w: 0 }; }); save(); route(); ACH_QUEUE.length = 0; document.getElementById("celebrate").hidden = true; });
  await page.waitForTimeout(200);
  for (const f of [].concat(setup || [])) await page.evaluate(f);
  await page.waitForTimeout(wait);
  const buf = await page.screenshot({ type: "png" });
  await page.close();
  return buf;
}

const font = () => fs.readFileSync(path.join(ROOT, "fonts", "onest-v1.woff2")).toString("base64");
// Liquid Glass (2026-11-30): an indigo sky with an aurora — pink, mint, violet and blue lights — behind glass
const BG = `radial-gradient(60% 38% at 6% 6%, rgba(255, 150, 210, 0.78), transparent 70%), radial-gradient(56% 36% at 98% 18%, rgba(100, 225, 205, 0.72), transparent 70%), radial-gradient(70% 44% at 88% 98%, rgba(176, 150, 255, 0.95), transparent 70%), radial-gradient(60% 40% at 0% 82%, rgba(120, 170, 255, 0.85), transparent 70%), linear-gradient(160deg, #5b5cf0 0%, #4a3fd0 55%, #3428a0 100%)`;
// Glass pieces shared with tools/promo.js: a frosted plate, a glass phone, a glossy saffron pill, glass chips
const GLASS = `
  .plate{background:linear-gradient(160deg,rgba(255,255,255,.32),rgba(255,255,255,.1) 55%);border:2px solid rgba(255,255,255,.5);-webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);box-shadow:inset 0 2px 0 rgba(255,255,255,.65),0 30px 60px -24px rgba(24,12,90,.5)}
  .glassphone{padding:14px;background:linear-gradient(150deg,rgba(255,255,255,.55),rgba(255,255,255,.16) 40%,rgba(255,255,255,.3));border:2px solid rgba(255,255,255,.7);-webkit-backdrop-filter:blur(20px) saturate(1.8);backdrop-filter:blur(20px) saturate(1.8);box-shadow:inset 0 3px 0 rgba(255,255,255,.8),inset 0 -6px 14px -6px rgba(40,20,120,.35),0 44px 80px -20px rgba(20,8,80,.55)}
  .orb{position:absolute;border-radius:50%;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.75),rgba(255,255,255,.12) 42%,rgba(255,255,255,.04) 70%);border:1.5px solid rgba(255,255,255,.5);box-shadow:inset 0 -10px 24px rgba(255,255,255,.18),0 20px 40px -16px rgba(20,8,80,.4)}
  .gpill{background:linear-gradient(180deg,#ffd76a,#ffb422 55%,#f19a00);color:#2e1c00;border:1.5px solid rgba(255,255,255,.55);box-shadow:inset 0 2px 1px rgba(255,255,255,.75),inset 0 -5px 10px -4px rgba(150,80,0,.55),0 18px 32px -10px rgba(255,160,20,.6)}
  .gchip{background:linear-gradient(180deg,rgba(255,255,255,.34),rgba(255,255,255,.14));border:1.5px solid rgba(255,255,255,.5);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.6);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
`;

async function frame(browser, caption, png) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    @font-face{font-family:Onest;src:url(data:font/woff2;base64,${font()}) format("woff2");font-weight:400 900}
    body{margin:0;width:1080px;height:1920px;overflow:hidden;background:${BG};font-family:Onest,sans-serif;display:flex;flex-direction:column;align-items:center;position:relative}
    ${GLASS}
    h1{position:relative;margin:78px 60px 0;min-height:212px;padding:24px 44px;box-sizing:border-box;border-radius:56px;display:flex;align-items:center;justify-content:center;text-align:center;color:#fff;font-size:66px;line-height:1.12;font-weight:800;letter-spacing:-.03em;text-shadow:0 2px 14px rgba(30,16,100,.35)}
    .ph{position:relative;margin-top:40px;border-radius:66px}
    .ph img{display:block;width:800px;height:1422px;border-radius:52px}
  </style></head><body><span class="orb" style="width:240px;height:240px;left:-70px;top:520px"></span><span class="orb" style="width:170px;height:170px;right:-40px;top:1180px"></span><span class="orb" style="width:96px;height:96px;right:70px;top:330px"></span>
  <h1 class="plate">${caption}</h1><div class="ph glassphone"><img src="data:image/png;base64,${png.toString("base64")}"></div></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  const out = await page.screenshot({ type: "jpeg", quality: 90 });
  await page.close();
  return out;
}

async function feature(browser) {
  const cat = fs.readFileSync(path.join(ROOT, "cat.js"), "utf8");
  const page = await browser.newPage({ viewport: { width: 1024, height: 500 } });
  await page.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    @font-face{font-family:Onest;src:url(data:font/woff2;base64,${font()}) format("woff2");font-weight:400 900}
    body{margin:0;width:1024px;height:500px;display:flex;align-items:center;justify-content:space-between;padding:0 50px 0 70px;box-sizing:border-box;overflow:hidden;background:${BG};font-family:Onest,sans-serif;color:#fff}
    .sun{position:relative;width:360px;height:360px;flex:none;display:grid;place-items:center}
    ${GLASS}
    .sun::before{content:"";position:absolute;inset:8px;border-radius:50%;background:radial-gradient(circle at 36% 28%,#fff3c4 0%,#ffd257 30%,#ffb422 62%,#f19a00 100%);border:3px solid rgba(255,255,255,.55);box-shadow:inset 0 4px 2px rgba(255,255,255,.7),inset 0 -14px 28px rgba(170,90,0,.35),0 0 0 22px rgba(255,255,255,.12),0 0 0 48px rgba(255,255,255,.06)}
    .cat{position:relative;width:330px;height:330px;filter:drop-shadow(0 18px 22px rgba(8,16,70,.4))} .cat svg{width:100%;height:100%} .cat-cover,.cat-joy,.cat-open,.cat-spark,.cat-well,.cat-wowpaws{opacity:0}
    h1{font-size:80px;line-height:1;margin:0 0 18px;letter-spacing:-.04em;font-weight:800}
    p{font-size:31px;line-height:1.3;margin:0 0 26px;color:rgba(255,255,255,.93);font-weight:500;max-width:520px}
    h1{text-shadow:0 3px 16px rgba(30,16,100,.35)} p{text-shadow:0 2px 10px rgba(30,16,100,.3)}
    .chips{display:flex;gap:10px} .chips span{padding:10px 20px 11px;border-radius:999px;font-size:22px;font-weight:700;white-space:nowrap}
  </style></head><body><span class="orb" style="width:150px;height:150px;left:-50px;bottom:-60px"></span><span class="orb" style="width:80px;height:80px;left:560px;top:30px"></span>
  <div><h1>Türkçe Yoʻl</h1><p>Turk tili CEFR imtihoniga tayyorlov va A1–C1 kurs — oʻzbek tilida</p>
  <div class="chips"><span class="gpill">AI imtihonchi</span><span class="gchip">Deneme sınavı</span><span class="gchip">Bepul kurs</span></div></div>
  <div class="sun"><div class="cat" id="c"></div></div>
  <script>${cat}; document.getElementById("c").innerHTML = catSVG({ pose: "wave" });</script></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const out = await page.screenshot({ type: "jpeg", quality: 92 });
  await page.close();
  return out;
}

if (require.main === module) (async () => {
  fs.mkdirSync(path.join(OUT, "screenshots"), { recursive: true });
  const browser = await chromium.launch();
  for (const s of SHOTS) {
    const png = await appShot(browser, s);
    fs.writeFileSync(path.join(OUT, "screenshots", s[0] + ".jpg"), await frame(browser, s[1], png));
    console.log("screenshots/" + s[0] + ".jpg");
  }
  fs.writeFileSync(path.join(OUT, "feature-1024x500.jpg"), await feature(browser));
  fs.copyFileSync(path.join(ROOT, "icon-maskable-512.png"), path.join(OUT, "icon-512.png"));
  await browser.close();
  console.log("feature-1024x500.jpg, icon-512.png");
})();
module.exports = { SHOTS, appShot, demoState, feature, BG, GLASS, font };
