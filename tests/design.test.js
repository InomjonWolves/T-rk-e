// The "Koshin" design (2026-11): the site's own font, colours readable in both themes, a tab bar with names,
// the home page as one column on a phone and two on a wide screen, the verdict colours of a practice session.
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { ROOT, launch, openApp, answerAllRight } = require("./helpers");

let browser;
before(async () => { browser = await launch(); });
after(async () => { await browser.close(); });
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");

test("fonts: served by the site itself, no third-party font requests", () => {
  for (const f of ["index.html", "privacy.html", "styles.css", "pages.css", "kurs/a1-1.html", "qoida/a1-01.html", "maqola/index.html", "tools/seo.js", "sw.js"]) {
    assert.doesNotMatch(read(f), /fonts\.(googleapis|gstatic)\.com|url\.host\.startsWith\("fonts\."\)/, f);
  }
  const files = [...read("styles.css").matchAll(/url\("(fonts\/[^"]+\.woff2)"\)/g)].map(m => m[1]);
  assert.ok(files.length >= 2, "Latin and Cyrillic files");
  for (const f of files) assert.ok(fs.existsSync(path.join(ROOT, f)), f);
  const main = files[0];
  assert.ok(fs.statSync(path.join(ROOT, main)).size < 40000, "the Latin file stays small");
  assert.ok(read("pages.css").includes(`url("${main}")`), "static pages use the same file");
  assert.ok(read("index.html").includes(`<link rel="preload" href="${main}" as="font" type="font/woff2" crossorigin>`), "preloaded");
  assert.ok(JSON.parse(read("sw.js").match(/const ASSETS = (\[[^\]]*\])/)[1]).includes("./" + main), "cached for offline use");
  const fb = JSON.parse(read("firebase.json"));
  assert.ok(fb.hosting.headers.some(h => h.source === "fonts/*.woff2" && /immutable/.test(h.headers[0].value)));
  assert.ok(fs.existsSync(path.join(ROOT, "fonts/OFL.txt")), "the font's licence comes with it");
});

test("fonts: Uzbek ʻ and ʼ and the Turkish letters are drawn by the site's font, not a fallback", async () => {
  const { page, errors } = await openApp(browser, "#home");
  const r = await page.evaluate(async () => {
    await document.fonts.load("700 40px Onest", "oʻgʻ maʼno ğışİ");
    const c = document.createElement("canvas").getContext("2d");
    const w = (font, t) => { c.font = font; return c.measureText(t).width; };
    return ["ʻ", "ʼ", "ğ", "ş", "ı", "İ", "ö", "ç"].map(ch => [ch, w("700 40px Onest, monospace", ch), w("700 40px monospace", ch)]);
  });
  for (const [ch, own, fallback] of r) assert.notEqual(own, fallback, `“${ch}” comes from the fallback font`);
  assert.equal(await page.evaluate(() => getComputedStyle(document.body).fontFamily.split(",")[0].replace(/"/g, "")), "Onest");
  assert.deepEqual(errors, []);
  await page.close();
});

// Colours: every text colour of the palette against the backgrounds it is used on (WCAG AA, 4.5:1)
test("palette: text colours are readable on their backgrounds in the light and the dark theme", () => {
  const css = read("styles.css");
  const vars = block => { const o = {}; for (const m of block.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) o[m[1]] = m[2].trim(); return o; };
  const light = vars(css.slice(css.indexOf(":root {"), css.indexOf("@media (prefers-color-scheme: dark)")));
  const darkAt = css.indexOf(':root[data-theme="dark"] {');
  const dark = Object.assign({}, light, vars(css.slice(darkAt, css.indexOf("/* ---------- Base"))));
  // The system-dark block repeats the forced-dark one
  const sys = vars(css.slice(css.indexOf(":root:not([data-theme=\"light\"]) {"), darkAt));
  for (const k of Object.keys(sys)) assert.equal(sys[k], dark[k], `--${k} differs between the system-dark and the forced-dark theme`);
  const hex = h => { h = h.slice(1); if (h.length === 3) h = [...h].map(c => c + c).join(""); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const color = (v, t, under) => {
    let m;
    if ((m = /^var\(--([a-z0-9-]+)\)$/.exec(v))) return color(t[m[1]], t, under);
    if (v[0] === "#") return hex(v);
    if ((m = /^rgba?\(([^)]+)\)$/.exec(v))) { const [r, g, b, a = 1] = m[1].split(",").map(Number); return [r, g, b].map((c, i) => c * a + under[i] * (1 - a)); }
    throw new Error("not a colour: " + v);
  };
  const lum = c => { const [r, g, b] = c.map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  for (const [name, t] of [["light", light], ["dark", dark]]) {
    // Liquid Glass: the page background is solid; glass surfaces are see-through and lie over it (or over the aurora)
    const page = color(t.bg, t, [0, 0, 0]);
    assert.ok(!/rgba/.test(t.bg), "the page background is solid");
    const solid = (k, base = page) => k === "bg" ? page : color(t[k], t, base);
    const check = (fg, bg, under = "surface", base = page) => {
      const u = solid(under, base), r = ratio(color(fg[0] === "#" ? fg : t[fg], t, u), color(t[bg], t, u));
      assert.ok(r >= 4.5, `${name}: ${fg} on ${bg} (over ${under}) is ${r.toFixed(2)}:1`);
    };
    // Text on glass stays readable where each aurora light shines through
    for (const a of ["aur-1", "aur-2", "aur-3", "aur-4"]) {
      const lit = color(t[a], t, page);
      for (const fg of ["ink", "ink-2", "muted", "accent-ink"]) for (const bg of ["surface", "surface-2"]) {
        const r = ratio(color(t[fg], t, color(t[bg], t, lit)), color(t[bg], t, lit));
        assert.ok(r >= 4.5, `${name}: ${fg} on ${bg} over ${a} is ${r.toFixed(2)}:1`);
      }
    }
    for (const bg of ["bg", "surface", "surface-2"]) for (const fg of ["ink", "ink-2", "muted", "accent-ink"]) check(fg, bg);
    check("muted", "bg-2");
    for (const c of ["sky", "violet", "teal", "green", "orange", "pink"]) for (const under of ["surface", "surface-2", "bg"]) check(c + "-ink", c + "-soft", under);
    for (const under of ["surface", "bg"]) check("accent-ink", "accent-soft", under);
    for (const bg of ["primary", "danger", "tile-sky", "tile-violet", "tile-teal", "tile-green", "tile-pink"]) check("#ffffff", bg);
    check("gold-ink", "gold"); check("tile-orange-ink", "tile-orange"); check("on-primary", "primary");
  }
});

test("tab bar: five tabs with visible names; a side rail with the brand on a wide screen", async () => {
  const { page, errors } = await openApp(browser, "#practice");
  const tabs = () => page.evaluate(() => [...document.querySelectorAll("nav.nav a")].map(a => {
    const s = a.querySelector("span"), b = s.getBoundingClientRect(), r = a.getBoundingClientRect();
    return { t: s.textContent, shown: b.width > 10 && b.height > 8 && b.right <= innerWidth && getComputedStyle(s).display !== "none", cur: a.getAttribute("aria-current"), h: Math.round(r.height), w: Math.round(r.width) };
  }));
  for (const w of [390, 320]) {
    await page.setViewportSize({ width: w, height: 700 });
    const t = await tabs();
    assert.deepEqual(t.map(x => x.t), ["Asosiy", "Lenta", "Oʻrganish", "Reyting", "Profil"]);
    assert.ok(t.every(x => x.shown), `every name is visible at ${w}px`);
    assert.ok(t.every(x => x.h >= 44 && x.w >= 44), `tabs are at least 44px at ${w}px: ${JSON.stringify(t.map(x => [x.w, x.h]))}`);
    assert.deepEqual(t.map(x => x.cur), [null, null, "page", null, null]);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll at ${w}px`);
  }
  await page.setViewportSize({ width: 1280, height: 800 });
  const rail = await page.evaluate(() => { const r = document.querySelector("nav.nav").getBoundingClientRect(), b = document.querySelector("#nav-brand"); return [r.left, r.top, r.height >= innerHeight - 32, r.width < 300, !!b.querySelector(".logo .cat"), b.textContent.trim()]; });
  assert.deepEqual(rail.slice(2), [true, true, true, "Türkçe Yoʻl"]);
  assert.ok(rail[0] <= 16 && rail[1] <= 16, "a glass rail floating at the left edge: " + rail);
  assert.ok((await tabs()).every(x => x.shown));
  assert.deepEqual(errors, []);
  await page.close();
});

test("home: one column in reading order on a phone, two columns on a wide screen", async () => {
  const { page, errors } = await openApp(browser, "#home", { state: { xp: 230 } });
  const boxes = () => page.evaluate(() => {
    const b = q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return { y: Math.round(r.top + scrollY), x: Math.round(r.left), w: Math.round(r.width) }; };
    return { exam: b(".mk-hub"), status: b(".status-card"), hero: b(".hero"), tasks: b(".dq-today"), side: b(".home-side"), sw: document.documentElement.scrollWidth, W: innerWidth };
  });
  let t = await boxes();
  assert.equal(t.status, null, "the status card lives on the profile");
  assert.ok(t.exam.y < t.hero.y && t.hero.y < t.tasks.y, "exam → plan → tasks: " + JSON.stringify(t));
  assert.ok(t.hero.w > 300 && t.sw <= t.W);
  // The plan's button is the saffron one and Pamuk sits in the card
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector(".hero .btn")).getPropertyValue("--b").trim()), "#ffb422");
  assert.equal(await page.locator(".hero .hero-cat .cat").count(), 1);
  await page.setViewportSize({ width: 1280, height: 800 });
  t = await boxes();
  assert.equal(t.tasks.x, t.hero.x, "today's tasks and the plan are the main column");
  assert.ok(t.exam.y < t.tasks.y && t.exam.w >= t.hero.w, "the exam spans the width above");
  if (t.side) assert.ok(t.side.x >= t.hero.x + t.hero.w && Math.abs(t.side.y - t.hero.y) < 4, "the occasional cards stand beside the plan");
  else assert.ok(t.hero.w >= t.exam.w - 2, "with nothing beside it the plan takes the width");
  assert.ok(t.sw <= t.W);
  // Without the occasional cards the main column takes the whole width
  await page.evaluate(() => { document.querySelector(".home-side") && document.querySelector(".home-side").remove(); document.querySelector(".home-main").classList.add("solo"); });
  t = await boxes();
  assert.ok(t.hero.w >= t.exam.w - 2, "a lone main column is as wide as the exam card");
  assert.deepEqual(errors, []);
  await page.close();
});

test("home 2026-12-04: no eight-point stars or rhombi, a compact exam card, the plan on the first screen, tasks as tiles", async () => {
  const css = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8") + fs.readFileSync(path.join(ROOT, "pages.css"), "utf8") + fs.readFileSync(path.join(ROOT, "tools", "og.js"), "utf8");
  assert.doesNotMatch(css, /M28 11 45 28/, "the eight-point star tile is gone everywhere");
  assert.doesNotMatch(css, /\.rules li::before \{[^}]*rotate\(45deg\)/, "rule bullets are round, not rhombi");
  const { page, errors } = await openApp(browser, "#home", { state: { xp: 230 } });
  await page.waitForSelector(".mk-deneme");
  const m = await page.evaluate(() => {
    const r = q => document.querySelector(q).getBoundingClientRect();
    const tiles = [...document.querySelectorAll(".dq-tiles .dq-row")].map(e => Math.round(e.getBoundingClientRect().top));
    return { exam: r(".mk-deneme").height, plan: r(".hero").bottom + scrollY, tiles, pat: getComputedStyle(document.documentElement).getPropertyValue("--pattern"),
      bar: !!document.querySelector(".dq-today .bar"), steps: document.querySelectorAll(".mk-dn-steps").length, secs: document.querySelector(".mk-dn-secs").textContent };
  });
  assert.ok(m.exam < 260, "the exam card is compact: " + m.exam);
  assert.ok(m.plan <= 844, "the plan ends on the first screen: " + m.plan);
  assert.equal(m.tiles.length, 3);
  assert.ok(m.tiles.every(y => y === m.tiles[0]), "three tiles in one row");
  assert.match(m.pat, /circle/);
  assert.deepEqual([m.bar, m.steps, m.secs], [true, 0, "Dinleme · Okuma · Yazma · Konuşma"]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("practice session: the prompt sits on a card, the answer colours the Next button, the result shows three numbers", async () => {
  const { page, errors } = await openApp(browser, "#practice");
  await page.evaluate(() => { XP_FAST_MS = 0; startSession("quiz", "all"); });
  const colour = () => page.evaluate(() => getComputedStyle(document.querySelector("[data-act=next]")).getPropertyValue("--b").trim());
  assert.equal(await page.locator(".q-card .q-word").count(), 1);
  assert.equal(await page.getAttribute("#session", "data-r"), null);
  await page.evaluate(() => document.querySelector('[data-act=answer][data-ok="0"]').click());
  assert.equal(await page.getAttribute("#session", "data-r"), "no");
  assert.equal(await page.locator(".feedback.no").count(), 1);
  assert.equal(await page.locator(".opt.wrong").count(), 1);
  assert.equal(await page.locator(".opt.right").count(), 1);
  assert.equal(await colour(), "#d53b41", "a wrong answer: the red button");
  await page.evaluate(() => document.querySelector("[data-act=next]").click());
  assert.equal(await page.getAttribute("#session", "data-r"), null, "a new step starts neutral");
  await page.evaluate(() => document.querySelector('[data-act=answer][data-ok="1"]').click());
  assert.equal(await page.getAttribute("#session", "data-r"), "ok");
  assert.equal(await colour(), "#0c8352", "a right answer: the green button");
  await page.evaluate(() => document.querySelector("[data-act=next]").click());
  await answerAllRight(page);
  assert.equal(await page.getAttribute("#session", "data-r"), null);
  assert.equal(await page.locator(".result .res-grid > div").count(), 3);
  assert.match(await page.textContent(".result .res-grid"), /\+\d+ XP[\s\S]*bugungi XP[\s\S]*kun ketma-ket/);
  // Other kinds of exercises use the same card
  for (const [mode, u] of [["type", "all"], ["listen", "all"], ["dict", "all"], ["gx", "A1.01"]]) {
    await page.evaluate(([m, u]) => { closeSession(); startSession(m, u); }, [mode, u]);
    assert.equal(await page.locator("#stage .q-card").count(), 1, mode);
  }
  assert.deepEqual(errors, []);
  await page.close();
});

test("lists: a finished ring is a tick; the next course unit is marked", async () => {
  const { page, errors } = await openApp(browser, "#course", { state: { k: { "a1-1": { e: {}, v: {}, done: 1 } } } });
  assert.equal(await page.evaluate(() => pctRing(1).includes("full") && !pctRing(0.99).includes("full")), true);
  // The learning path (default): gold done step, the current step with its bubble and Pamuk, the level test at the end
  assert.equal(await page.locator(".pnode.s-done").count(), 1);
  assert.equal(await page.getAttribute(".pnode.s-now", "href"), "#k-a1-2");
  assert.equal(await page.textContent(".pnode.s-now .pn-bubble"), "Boshlash");
  assert.equal(await page.locator(".pn-row.now .pn-cat .cat").count(), 1);
  assert.equal(await page.locator(".pnode").count(), 9);
  assert.equal(await page.getAttribute(".pnode.s-test", "href"), "#ktest-a1");
  for (const w of [320, 390]) { await page.setViewportSize({ width: w, height: 800 }); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `path fits ${w}px`); }
  // The list view is one tap away and is remembered
  await page.evaluate(() => document.querySelector('[data-act="k-view"]').click());
  await page.waitForSelector(".unit.now");
  assert.equal(await page.evaluate(() => [S.kView, document.querySelectorAll(".pnode").length]).then(r => r.join()), "list,0");
  assert.equal(await page.locator(".unit.now").count(), 1);
  assert.equal(await page.getAttribute(".unit.now", "href"), "#k-a1-2");
  assert.match(await page.textContent(".unit.now"), /Shu yerdan davom eting/);
  assert.deepEqual(errors, []);
  await page.close();
});

test("theme: the chosen theme also colours the browser bar, at once and after a reload", async () => {
  const { page, errors } = await openApp(browser, "#settings");
  const metas = () => page.evaluate(() => [...document.querySelectorAll('meta[name="theme-color"]')].map(m => m.media + "|" + m.content));
  assert.deepEqual(await metas(), ["(prefers-color-scheme: light)|#eef0f8", "(prefers-color-scheme: dark)|#0b0d1f"]);
  await page.click("[data-act=theme][data-v=dark]");
  assert.deepEqual(await metas(), ["|#0b0d1f", "|#0b0d1f"]);
  assert.equal(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), "rgb(11, 13, 31)");
  assert.equal(await page.evaluate(() => localStorage.getItem("ty-theme")), "dark", "the choice is kept");
  // A new visit with the saved choice: the head script applies it before the first paint. (Not page.reload(): Chromium
  // hands a fresh localStorage write to the reloaded page a moment later, and on a slow CI machine the test lost that race.)
  const second = await openApp(browser, "#settings", { init: () => localStorage.setItem("ty-theme", "dark") });
  const metas2 = () => second.page.evaluate(() => [...document.querySelectorAll('meta[name="theme-color"]')].map(m => m.media + "|" + m.content));
  assert.deepEqual(await metas2(), ["|#0b0d1f", "|#0b0d1f"], "applied before the first paint");
  assert.equal(await second.page.evaluate(() => document.documentElement.dataset.theme), "dark");
  assert.deepEqual(second.errors, []);
  await second.page.close();
  await page.click("[data-act=theme][data-v=light]");
  assert.deepEqual(await metas(), ["|#eef0f8", "|#eef0f8"]);
  assert.equal(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), "rgb(238, 240, 248)");
  await page.click("[data-act=theme][data-v=auto]");
  assert.deepEqual(await metas(), ["(prefers-color-scheme: light)|#eef0f8", "(prefers-color-scheme: dark)|#0b0d1f"]);
  // The manifest and the static pages carry the same two colours
  const mf = JSON.parse(read("manifest.webmanifest"));
  assert.equal(mf.background_color, "#eef0f8");
  for (const f of ["privacy.html", "kurs/a1-1.html"]) { assert.match(read(f), /theme-color" content="#eef0f8"/, f); assert.match(read(f), /theme-color" content="#0b0d1f"/, f); }
  assert.deepEqual(errors, []);
  await page.close();
});

test("touch targets: buttons a finger lands on are at least 44px, chips and tabs at least 40px", async () => {
  const { page, errors } = await openApp(browser, "#home");
  const small = async (sel, min) => page.evaluate(([sel, min]) => [...document.querySelectorAll(sel)].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.height < min - 0.5 || r.width < min - 0.5); }).map(e => `${e.className} ${Math.round(e.getBoundingClientRect().width)}×${Math.round(e.getBoundingClientRect().height)}`), [sel, min]);
  for (const h of ["#home", "#course", "#lugat", "#lesson-1", "#grammar", "#practice", "#settings", "#k-a1-1"]) {
    await page.evaluate(h => { location.hash = h; }, h);
    await page.waitForTimeout(120);
    assert.deepEqual(await small("#app .btn, #app .icon-btn, #app .say:not(.mini), #app .back, nav.nav a", 44), [], h);
    assert.deepEqual(await small("#app .chip, #app .seg a, #app .seg button", 40), [], h);
  }
  assert.deepEqual(errors, []);
  await page.close();
});

test("home plan and course cards (2026-11): chip, accented title, pill button; Pamuk with pointed ears cheers or reads, dressed for the level", async () => {
  const { page, errors } = await openApp(browser, "#home");
  await page.evaluate(() => { for (const id of ["welcome", "onboard", "celebrate"]) { const e = document.getElementById(id); if (e) e.hidden = true; } S.newDay = { d: dayNum(), n: 99 }; S.xp = 4600; S.lvl = lvlOf(4600); ACH_QUEUE.length = 0; save(); route(); });
  await page.waitForTimeout(200);
  const h = await page.evaluate(() => { const c = document.querySelector(".hero.warm"); const cat = c.querySelector(".hero-cat .cat"); return [!!c.querySelector(".hero-chip i svg"), c.querySelector("h2 .hl").textContent, !!c.querySelector(".hero-pill .hero-pill-go"), cat.dataset.pose, cat.dataset.ears, cat.classList.contains("joy"), !!cat.querySelector(".cat-glasses"), !!cat.querySelector(".cat-cheer rect")]; });
  assert.deepEqual(h, [true, "bajarildi!", true, "cheer", "up", true, true, true]);
  for (const [xp, hat] of [[600, ".cat-acc"], [4600, ".cat-glasses"], [80000, ".cat-crown"]]) {
    await page.evaluate(xp => { S.xp = xp; S.lvl = lvlOf(xp); ACH_QUEUE.length = 0; save(); location.hash = "#course"; route(); }, xp);
    await page.waitForTimeout(150);
    const k = await page.evaluate(sel => { const c = document.querySelector(".k-hero"), cat = c.querySelector(".k-hero-cat .cat"); return [cat.dataset.pose, !!cat.querySelector(".cat-read"), !!cat.querySelector(sel), !!c.querySelector(".hero-prog [role=progressbar]"), /^#k-/.test(c.querySelector(".hero-go").getAttribute("href")), c.querySelector("h2 .hl").textContent]; }, hat);
    assert.deepEqual(k, ["read", true, true, true, true, "A1 → C1"], `${xp} XP`);
  }
  for (const w of [320, 390]) { await page.setViewportSize({ width: w, height: 800 }); assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${w}px`); }
  assert.deepEqual(errors, []);
});

// Liquid Glass (2026-11-30): see-through glass over a fixed aurora, a blurred floating tab bar, glossy pill buttons,
// and solid surfaces when the phone asks for less transparency
test("liquid glass: glass cards over the aurora, a blurred tab bar, pill buttons, a solid fallback", async () => {
  const css = read("styles.css");
  assert.match(css, /prefers-reduced-transparency: reduce[\s\S]*--surface: var\(--surface-solid\)/);
  assert.match(css, /@supports not \(\(-webkit-backdrop-filter: blur\(1px\)\) or \(backdrop-filter: blur\(1px\)\)\)/);
  const { page, errors } = await openApp(browser, "#practice");
  const r = await page.evaluate(() => {
    const cs = q => getComputedStyle(document.querySelector(q));
    const alpha = c => { const m = /rgba?\(([^)]+)\)/.exec(c); return m ? +(m[1].split(",")[3] || 1) : 1; };
    const glass = cs(".glass"), nav = cs("nav.nav"), aur = getComputedStyle(document.body, "::before");
    return {
      glassSeeThrough: alpha(glass.backgroundColor) < 0.8 || /rgba/.test(glass.backgroundImage + glass.backgroundColor),
      rim: /inset/.test(glass.boxShadow),
      navBlur: /blur/.test(nav.backdropFilter || nav.webkitBackdropFilter),
      aurora: aur.position === "fixed" && (aur.backgroundImage.match(/radial-gradient/g) || []).length >= 4,
      pill: parseFloat(cs(".btn").borderTopLeftRadius) >= 26,
      lens: cs('nav.nav a[aria-current="page"]').boxShadow.includes("inset")
    };
  });
  assert.deepEqual(r, { glassSeeThrough: true, rim: true, navBlur: true, aurora: true, pill: true, lens: true });
  assert.deepEqual(errors, []);
  await page.close();
});
