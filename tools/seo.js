// Builds the static, search-engine friendly pages from the course and the grammar guide:
//   kurs/, qoida/ (grammar topics), lugat/ (vocabulary packs), oqish/ (reading texts), maqola/ (articles, tools/articles.js), sitemap.xml
// The app itself lives in index.html (hash routes are not indexed by search engines).
// Run after changing course.js or guide.js:  node tools/seo.js   (tests fail if the pages are stale)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://turkceyol.web.app/";

function loadContent() {
  const code = ["content.js", "lugat.js", "grammar.js", "grammar-ex.js", "course.js", "guide.js", "oqish.js"].map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n;\n");
  return vm.runInNewContext(code + "\n;({ UNITS, BX, COURSE, GUIDE, LUGAT, LETTERS, OQ })", {});
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sfx = t => esc(t).replace(/\[([^\]]+)\]/g, '<span class="sfx">$1</span>');
const nb = s => esc(s).replace(/(^|\s)-(\S)/g, "$1‑$2");
const plainSfx = t => String(t).replace(/[\[\]]/g, "");
const slug = code => code.toLowerCase().replace(/\./g, "-");
const cut = (s, n) => { s = String(s).replace(/\s+/g, " ").trim(); return s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,;:—–-]+$/, "") + "…"; };

const table = t => `<div class="tw" tabindex="0" role="region" aria-label="${esc((t.h && t.h.join(" · ")) || "Jadval")}"><table><thead><tr>${t.h.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>
<tbody>${t.r.map(r => `<tr>${r.map(c => `<td lang="tr">${sfx(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const pairs = (rows, cls = "") => `<dl class="pairs ${cls}">${rows.map(([a, b]) => `<div><dt lang="tr">${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>`;

/* Cyrillic copies (kirill/maqola/): the app's own converter (js/kirill.js with kirill-lex.js) turns the Uzbek text into
   Cyrillic; Turkish (lang="tr") keeps its Latin, data-lat is left as it is, links to the app open it in Cyrillic (#kirill). */
let KR = null;
function kr() {
  if (KR) return KR;
  const ctx = { localStorage: { getItem: () => null }, document: { readyState: "complete" }, location: { hash: "" } };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "kirill-lex.js"), "utf8"), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "js/kirill.js"), "utf8") + ";this.krText = krText; krLex();", ctx);
  return (KR = ctx);
}
// The pages are typed with a plain apostrophe (o'rganish, ma'no); the converter reads oʻ gʻ and ʼ
const uzApo = s => s.replace(/([oOgG])'(?=[a-zA-Z])/g, "$1ʻ").replace(/([a-zA-Z])'(?=[a-zA-Z])/g, "$1ʼ");
const krT = s => kr().krText(uzApo(String(s)), false);
function krHtml(html) {
  const parts = html.split(/(<[^>]+>)/), stack = [], VOID = /^(br|img|input|meta|link|hr|source|wbr)$/i;
  let raw = 0;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (!p) continue;
    if (p[0] === "<") {
      const m = p.match(/^<(\/?)([a-zA-Z0-9]+)/); if (!m) continue;
      const name = m[2].toLowerCase();
      if (name === "script" || name === "style") { raw += m[1] ? -1 : 1; continue; }
      if (m[1]) stack.pop();
      else if (!VOID.test(name) && !p.endsWith("/>")) stack.push(/\sdata-lat/.test(p) ? "skip" : /\slang="tr/.test(p) ? "mix" : /\slang="/.test(p) ? "lat" : stack[stack.length - 1] || "lat");
      continue;
    }
    const mode = stack[stack.length - 1] || "lat";
    if (raw || mode === "skip" || !/[A-Za-z]/.test(p)) continue;
    const ent = [];
    const t = (mode === "mix" ? p : uzApo(p)).replace(/&[a-z#0-9]+;/gi, e => "\u0003" + (ent.push(e) - 1) + "\u0004");
    parts[i] = kr().krText(t, mode === "mix" ? "mix" : false).replace(/\u0003(\d+)\u0004/g, (x, n) => ent[+n]);
  }
  return parts.join("");
}

function page({ file, title, desc, crumbs, body, ld, lang, alt }) {
  const depth = file.split("/").length - 1, up = "../".repeat(depth);
  const url = SITE + file.replace(/(^|\/)index\.html$/, "$1");
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c[0], item: SITE + c[1] })) };
  return `<!DOCTYPE html>
<html lang="${lang || "uz"}">
<head>
<meta charset="utf-8">
<script>/* Yagona manzil: turkceyol.web.app — eski GitHub Pages manzilidan oʻsha sahifaga oʻtkaziladi */if(location.hostname==="inomjonwolves.github.io")location.replace("https://turkceyol.web.app/"+location.pathname.replace(/^\\/T-rk-e\\/?/,"").replace(/^index\\.html$/,"")+location.hash)</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">${alt ? `\n<link rel="alternate" hreflang="uz-Latn" href="${SITE}${alt[0]}">\n<link rel="alternate" hreflang="uz-Cyrl" href="${SITE}${alt[1]}">` : ""}
<meta name="theme-color" content="#eef0f8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0b0d1f" media="(prefers-color-scheme: dark)">
<link rel="icon" href="${up}icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}icon-192.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Türkçe Yoʻl">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}img/og.jpg">
<meta property="og:locale" content="uz_UZ">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${up}pages.css">
<script type="application/ld+json">${JSON.stringify(ld ? [bc].concat(ld) : bc)}</script>
</head>
<body>
<header class="top"><a class="brand" href="${up}"><img src="${up}icon.svg" alt="" width="28" height="28">Türkçe Yoʻl</a><a class="open" href="${up}">Ilovani ochish</a></header>
<main>
<nav class="crumbs" aria-label="Yoʻl">${crumbs.slice(0, -1).map(c => `<a href="${up}${c[1]}">${esc(c[0])}</a>`).join(" › ")}</nav>
${body}
</main>
<footer><p>Türkçe Yoʻl — oʻzbek tilida turk tilini oʻrganish. Kurs, lugʻat va mashqlar bepul, reklamasiz.</p>
<p><a href="${up}kurs/">Kurs A1–C1</a> · <a href="${up}qoida/">Grammatika qoʻllanmasi</a> · <a href="${up}lugat/">Lugʻat A1–C1</a> · <a href="${up}oqish/">Oʻqish matnlari</a> · <a href="${up}maqola/">Maqolalar</a> · <a href="https://t.me/turkceyoluz">Telegram kanal</a> · <a href="${up}biz-haqimizda.html">Biz haqimizda</a> · <a href="${up}shartlar.html">Foydalanish shartlari</a> · <a href="${up}privacy.html">Maxfiylik siyosati</a> · <a href="${up}kirill/maqola/" lang="uz-Cyrl" data-lat="">Кирилл ёзувида</a></p></footer>
</body>
</html>
`;
}

function build() {
  const { COURSE, GUIDE, BX, LUGAT, LETTERS, UNITS, OQ } = loadContent();
  const out = {};
  const KU = Object.fromEntries(COURSE.units.map(u => [u.id, u]));
  const words = u => u.vocab.reduce((a, v) => a + v.words.length, 0);
  const home = ["Türkçe Yoʻl", ""], kursC = ["Kurs A1–C1", "kurs/"], qoidaC = ["Grammatika", "qoida/"];

  // ---- Course units
  const order = COURSE.levels.flatMap(l => l.units);
  order.forEach((id, k) => {
    const u = KU[id], prev = KU[order[k - 1]], next = KU[order[k + 1]];
    const grammar = u.sections.filter(s => s.kind === "grammar" || s.kind === "other");
    const body = `<h1><span class="code">${esc(u.level)}.${u.n}</span> ${esc(u.title)}</h1>
<p class="lead">${nb(u.sub)}</p>
<section class="card"><h2>Bu boʻlimda nimani oʻrganasiz</h2><ul>${u.goals.map(g => `<li>${esc(g)}</li>`).join("")}</ul></section>
${u.vocab.map(v => `<section class="card"><h2>${esc(v.title)}</h2>${pairs(v.words)}</section>`).join("\n")}
${grammar.map(s => `<section class="card"><h2>${esc(s.title)}</h2>${(s.blocks || []).map(b =>
      b.p ? `<p>${esc(b.p)}</p>` : b.sub ? `<h3>${esc(b.sub)}</h3>` : b.note ? `<p class="note">${esc(b.note)}</p>` : b.table ? table(b.table) : b.gloss ? pairs(b.gloss) : "").join("\n")}</section>`).join("\n")}
<a class="cta" href="../#k-${esc(u.id)}">Dialog, matn va mashqlar — ilovada</a>
<p class="muted center">Boʻlimda yana: dialog va tinglash, oʻqish matni, ${u.exercises.length} ta topshiriq, gapirish mashqi. Hammasi bepul.</p>
<nav class="pager">${prev ? `<a href="${prev.id}.html">← ${esc(prev.level)}.${prev.n} ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a href="${next.id}.html">${esc(next.level)}.${next.n} ${esc(next.title)} →</a>` : "<span></span>"}</nav>`;
    out[`kurs/${id}.html`] = page({
      file: `kurs/${id}.html`,
      title: `${u.level}.${u.n} ${u.title} — turk tili ${u.level} darsi | Türkçe Yoʻl`,
      desc: cut(`Turk tili ${u.level}, ${u.n}-boʻlim: ${u.sub}. ${words(u)} ta soʻz tarjimasi bilan, grammatika oʻzbek tilida tushuntirilgan.`, 158),
      crumbs: [home, kursC, [`${u.level}.${u.n} ${u.title}`, `kurs/${id}.html`]],
      body,
      ld: { "@context": "https://schema.org", "@type": "LearningResource", name: `${u.level}.${u.n} ${u.title}`, inLanguage: "uz", educationalLevel: u.level, about: "Turk tili", isAccessibleForFree: true, teaches: u.goals.join("; ") }
    });
  });
  out["kurs/index.html"] = page({
    file: "kurs/index.html",
    title: "Turk tili kursi A1–C1 — oʻzbek tilida, bepul | Türkçe Yoʻl",
    desc: `Turk tilini noldan C1 gacha: ${order.length} ta boʻlim, lugʻat, grammatika, dialog, matn va daraja testlari. Oʻzbek tilida tushuntirilgan, bepul.`,
    crumbs: [home, kursC],
    body: `<h1>Turk tili kursi A1–C1</h1>
<p class="lead">Oʻzbek tilida tushuntirilgan toʻliq kurs: har boʻlimda lugʻat, grammatika, dialog, oʻqish matni va mashqlar. Har daraja oxirida 4 qismli test (oʻqish, tinglash, yozish, gapirish).</p>
<a class="cta" href="../#placement">Darajangizni aniqlang (5 daqiqa)</a>
${COURSE.levels.map(l => `<section class="card"><h2>${esc(l.title)}</h2><p class="muted">${esc(l.intro)}</p>
<ol class="toc">${l.units.map(id => { const u = KU[id]; return `<li><a href="${id}.html"><span class="code">${esc(u.level)}.${u.n}</span><span><b>${esc(u.title)}</b><small>${esc(u.sub)}</small></span></a></li>`; }).join("")}</ol></section>`).join("\n")}`,
    ld: { "@context": "https://schema.org", "@type": "Course", name: "Turk tili kursi A1–C1", description: "Oʻzbek tilida soʻzlashuvchilar uchun turk tili kursi", inLanguage: "uz", isAccessibleForFree: true, provider: { "@type": "Organization", name: "Türkçe Yoʻl", url: SITE }, hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: "PT10M" }, offers: { "@type": "Offer", price: 0, priceCurrency: "UZS", category: "Free" } }
  });

  // ---- Grammar guide topics
  const all = GUIDE.flatMap(l => l.groups.flatMap(g => g.items.map(i => Object.assign({ lv: l, group: g.name }, i))));
  all.forEach((i, k) => {
    const prev = all[k - 1], next = all[k + 1], s = slug(i.code), n = BX[i.code] ? BX[i.code].length : 0;
    const line = (label, p) => p ? `<p><b>${label}:</b> <span lang="tr">${sfx(p[0])}</span> — ${esc(p[1])}</p>` : "";
    const body = `<h1><span class="code">${esc(i.code)}</span> ${nb(i.uz)}</h1>
<p class="lead" lang="tr">${esc(i.tr)}</p>
${i.f ? `<div class="formula"><b lang="tr">${esc(i.f[0])}</b><span>${esc(i.f[1])}</span></div>` : ""}
${i.forms ? `<section class="card"><h2>Shakllar</h2>${typeof i.forms === "string" ? `<p lang="tr" class="big">${sfx(i.forms)}</p>` : table(i.forms)}</section>` : ""}
<section class="card"><h2>Qoida</h2><p>${esc(i.rule)}</p>${i.note ? `<p class="note">${esc(i.note)}</p>` : ""}</section>
<section class="card"><h2>Misol</h2><p lang="tr" class="big">${sfx(i.ex[0])}</p><p class="muted">${esc(i.ex[1])}</p>${line("Boʻlishsiz", i.neg)}${line("Soʻroq", i.q)}</section>
<a class="cta" href="../#g-${s}">${n ? `${n} ta mashq — ilovada` : "Ilovada ochish"}</a>
<nav class="pager">${prev ? `<a href="${slug(prev.code)}.html">← ${esc(prev.code)} ${esc(prev.uz)}</a>` : "<span></span>"}${next ? `<a href="${slug(next.code)}.html">${esc(next.code)} ${esc(next.uz)} →</a>` : "<span></span>"}</nav>`;
    out[`qoida/${s}.html`] = page({
      file: `qoida/${s}.html`,
      title: `${i.uz} (${plainSfx(i.tr)}) — turk tili grammatikasi ${i.lv.name} | Türkçe Yoʻl`,
      desc: cut(`${i.uz} — ${i.rule}`, 158),
      crumbs: [home, qoidaC, [`${i.code} ${i.uz}`, `qoida/${s}.html`]],
      body,
      ld: { "@context": "https://schema.org", "@type": "LearningResource", name: `${i.uz} (${i.tr})`, inLanguage: "uz", educationalLevel: i.lv.name, about: "Turk tili grammatikasi", isAccessibleForFree: true }
    });
  });
  out["qoida/index.html"] = page({
    file: "qoida/index.html",
    title: "Turk tili grammatikasi oʻzbek tilida — A1–C1 qoʻllanma | Türkçe Yoʻl",
    desc: `Turk tili grammatikasi: ${all.length} ta mavzu, formula, qoʻshimchalar jadvali, qoida va misollar. Har mavzu boʻyicha mashqlar. Bepul.`,
    crumbs: [home, qoidaC],
    body: `<h1>Turk tili grammatikasi</h1>
<p class="lead">${all.length} ta mavzu: har birida formula, shakllar jadvali, qoida va misol. Qoʻshimchalar rangli ajratilgan.</p>
${GUIDE.map(l => `<section class="card"><h2>${esc(l.name)} — ${esc(l.uz)}</h2>${l.groups.map(g => `<h3>${esc(g.name)}</h3><ol class="toc">${g.items.map(i => `<li><a href="${slug(i.code)}.html"><span class="code">${esc(i.code)}</span><span><b>${esc(i.uz)}</b><small lang="tr">${esc(plainSfx(i.tr))}</small></span></a></li>`).join("")}</ol>`).join("")}</section>`).join("\n")}`
  });

  // ---- Vocabulary packs
  const lugC = ["Lugʻat A1–C1", "lugat/"];
  const pairsOf = p => { const seen = new Set(); return p.w.trim().split("\n").map(l => { const i = l.indexOf("="); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }).filter(([a]) => a && !seen.has(a) && seen.add(a)); };
  LUGAT.forEach((p, k) => {
    const prev = LUGAT[k - 1], next = LUGAT[k + 1], ws = pairsOf(p);
    out[`lugat/${p.id}.html`] = page({
      file: `lugat/${p.id}.html`,
      title: `${p.uz} — turkcha ${p.lv} soʻzlar (${ws.length} ta) | Türkçe Yoʻl`,
      desc: cut(`Turk tili ${p.lv}: “${p.uz}” mavzusidagi ${ws.length} ta eng faol soʻz oʻzbekcha tarjimasi bilan — ${ws.slice(0, 4).map(w => w[0]).join(", ")}…`, 158),
      crumbs: [home, lugC, [`${p.lv} · ${p.uz}`, `lugat/${p.id}.html`]],
      body: `<h1><span class="code">${esc(p.lv)}</span> ${esc(p.uz)}</h1>
<p class="lead" lang="tr">${esc(p.tr)} · ${ws.length} ta soʻz</p>
<section class="card">${pairs(ws)}</section>
<a class="cta" href="../#lugat-${esc(p.id)}">Kartochka, test va talaffuz bilan mashq qilish — ilovada</a>
<nav class="pager">${prev ? `<a href="${prev.id}.html">← ${esc(prev.lv)} · ${esc(prev.uz)}</a>` : "<span></span>"}${next ? `<a href="${next.id}.html">${esc(next.lv)} · ${esc(next.uz)} →</a>` : "<span></span>"}</nav>`,
      ld: { "@context": "https://schema.org", "@type": "LearningResource", name: `${p.uz} — turkcha soʻzlar`, inLanguage: "uz", educationalLevel: p.lv, about: "Turk tili lugʻati", isAccessibleForFree: true }
    });
  });
  const lugTotal = new Set(LUGAT.flatMap(p => pairsOf(p).map(w => w[0]))).size;
  out["lugat/index.html"] = page({
    file: "lugat/index.html",
    title: "Turk tili soʻzlari A1–C1 — oʻzbekcha tarjimasi bilan | Türkçe Yoʻl",
    desc: `Turk tilidagi eng faol ${lugTotal} ta soʻz: A1 dan C1 gacha, ${LUGAT.length} ta mavzu boʻyicha, oʻzbekcha tarjimasi bilan. Kartochka va testlar bilan bepul mashq.`,
    crumbs: [home, lugC],
    body: `<h1>Turk tili soʻzlari A1–C1</h1>
<p class="lead">Eng koʻp ishlatiladigan ${lugTotal} ta soʻz, darajalar va mavzular boʻyicha. Har mavzuni ilovada kartochka, test, yozish, tinglash va talaffuz bilan mashq qilish mumkin.</p>
${["A1", "A2", "B1", "B2", "C1"].map(lv => `<section class="card"><h2>${lv}</h2><ol class="toc">${LUGAT.filter(p => p.lv === lv).map(p => `<li><a href="${p.id}.html"><span class="code">${lv}</span><span><b>${esc(p.uz)}</b><small lang="tr">${esc(p.tr)} · ${pairsOf(p).length} ta soʻz</small></span></a></li>`).join("")}</ol></section>`).join("\n")}`
  });

  // ---- Reading texts
  const oqC = ["Oʻqish matnlari", "oqish/"];
  OQ.forEach((t, k) => {
    const prev = OQ[k - 1], next = OQ[k + 1];
    out[`oqish/${t.id}.html`] = page({
      file: `oqish/${t.id}.html`,
      title: `${t.tr} — turkcha ${t.lv} oʻqish matni | Türkçe Yoʻl`,
      desc: cut(`Turk tili ${t.lv} oʻqish matni “${t.tr}” (${t.uz}): matn, lugʻat va 4 ta savol. Javoblarni ilovada tekshiring, matnni tinglang.`, 158),
      crumbs: [home, oqC, [`${t.lv} · ${t.tr}`, `oqish/${t.id}.html`]],
      body: `<h1><span class="code">${esc(t.lv)}</span> <span lang="tr">${esc(t.tr)}</span></h1>
<p class="lead">${esc(t.uz)}</p>
<section class="card" lang="tr">${t.text.split("\n\n").map(p => `<p class="big">${esc(p).replace(/\n/g, "<br>")}</p>`).join("\n")}</section>
<section class="card"><h2>Lugʻat</h2>${pairs(t.gloss)}</section>
<section class="card"><h2>Savollar</h2><ol>${t.q.map(q => `<li><b lang="tr">${esc(q.q)}</b><ul>${q.o.map(o => `<li lang="tr">${esc(o)}</li>`).join("")}</ul></li>`).join("")}</ol></section>
<a class="cta" href="../#oqish-${esc(t.id)}">Javoblarni tekshirish va matnni tinglash — ilovada</a>
<nav class="pager">${prev ? `<a href="${prev.id}.html">← ${esc(prev.lv)} · ${esc(prev.tr)}</a>` : "<span></span>"}${next ? `<a href="${next.id}.html">${esc(next.lv)} · ${esc(next.tr)} →</a>` : "<span></span>"}</nav>`,
      ld: { "@context": "https://schema.org", "@type": "LearningResource", name: `${t.tr} — ${t.uz}`, inLanguage: ["tr", "uz"], educationalLevel: t.lv, about: "Turk tilida oʻqish", isAccessibleForFree: true }
    });
  });
  out["oqish/index.html"] = page({
    file: "oqish/index.html",
    title: "Turkcha oʻqish matnlari A1–C1 — savollar va lugʻat bilan | Türkçe Yoʻl",
    desc: `Turk tilida ${OQ.length} ta oʻqish matni A1 dan C1 gacha: lugʻat, tushunish savollari va tinglash. Oʻzbek tilida soʻzlashuvchilar uchun, bepul.`,
    crumbs: [home, oqC],
    body: `<h1>Turkcha oʻqish matnlari</h1>
<p class="lead">Darajangizga mos qisqa matnlar: notanish soʻzlar lugʻati va 4 ta savol bilan. Ilovada matnni tinglash va javoblarni tekshirish mumkin.</p>
${["A1", "A2", "B1", "B2", "C1"].map(lv => `<section class="card"><h2>${lv}</h2><ol class="toc">${OQ.filter(t => t.lv === lv).map(t => `<li><a href="${t.id}.html"><span class="code">${lv}</span><span><b lang="tr">${esc(t.tr)}</b><small>${esc(t.uz)}</small></span></a></li>`).join("")}</ol></section>`).join("\n")}`
  });

  // ---- Articles: hand-written ones (tools/articles.js) and two built from the content
  const maqC = ["Maqolalar", "maqola/"];
  const seen = new Set(), top = [];
  UNITS.forEach(u => u.words.forEach(w => { const k = w[0].toLocaleLowerCase("tr"); if (top.length < 100 && !seen.has(k) && !/[…?!]/.test(w[0]) && w[0].split(" ").length === 1) { seen.add(k); top.push([w[0], w[1]]); } }));
  const arts = require("./articles.js").concat([
    {
      id: "turk-alifbosi",
      title: "Turk alifbosi va talaffuz: 29 harf o'zbekcha izoh bilan",
      desc: "Turk alifbosi 29 harf: har bir harfning o'qilishi, misol so'z va o'zbekcha tarjimasi. C, Ç, Ş, Ğ, I, Ö, Ü harflari o'zbek tilidan qanday farq qiladi.",
      lead: "Turk alifbosi lotin yozuvida, 29 ta harfdan iborat. Turkchada so'z qanday yozilsa, shunday o'qiladi. Quyida o'zbek tilidan farq qiladigan harflar ajratib ko'rsatilgan.",
      blocks: [
        { h: "O'zbekchadan farq qiladigan harflar", pairs: LETTERS.filter(l => l[4]).map(l => [`${l[0]} — ${l[1]}`, `${l[2]} · ${l[3]}`]) },
        { h: "Barcha harflar", pairs: LETTERS.map(l => [`${l[0]} — ${l[1]}`, `${l[2]}${l[4] ? ` · ${l[3]}` : ""}`]) },
        { h: "Talaffuz bo'yicha maslahat", p: ["Har bir harfni misol so'z bilan ovoz chiqarib ayting. Ilovadagi alifbo bo'limida har bir harf va so'zning talaffuzini eshitishingiz, keyin o'zingiz aytib tekshirishingiz mumkin."], cta: ["Alifboni ilovada tinglash", "#alphabet"] }
      ]
    },
    {
      id: "100-soz",
      title: "Turk tilida eng ko'p ishlatiladigan 100 so'z (tarjimasi bilan)",
      desc: "Turk tilini boshlash uchun eng kerakli 100 so'z o'zbekcha tarjimasi bilan: salomlashish, oila, raqamlar, kunlar, ovqat va kundalik fe'llar.",
      lead: "Boshlang'ich darajadagi eng kerakli so'zlar. Ularni har kuni 10 tadan takrorlasangiz, 10 kunda oddiy gaplarni tushuna boshlaysiz.",
      blocks: [
        { h: "100 ta asosiy so'z", pairs: top },
        { h: "Qanday yodlash kerak?", p: ["So'zlarni oraliqli takrorlash bilan yodlang: bugun o'rgangan so'zni ertaga, 3 kundan va bir haftadan keyin qayta ko'ring. Ilova buni o'zi rejalashtiradi va har bir so'zni kartochka, test, yozish va talaffuz bilan mashq qildiradi."], cta: ["So'zlarni ilovada mashq qilish", "#lessons"] }
      ]
    }
  ]);
  const block = (b, up) => `<section class="card">${b.h ? `<h2>${esc(b.h)}</h2>` : ""}${(b.p || []).map(p => `<p>${esc(p)}</p>`).join("")}${b.list ? `<ul>${b.list.map(i => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}${b.pairs ? pairs(b.pairs) : ""}${b.cta ? `<p><a href="${up}${b.cta[1]}">${esc(b.cta[0])} →</a></p>` : ""}</section>`;
  // Every article and the list in Latin (maqola/) and in Cyrillic (kirill/maqola/), linked to each other
  const artLd = (a, cyr) => { const T = cyr ? krT : x => x; return { "@context": "https://schema.org", "@type": "Article", headline: T(a.title), description: T(a.desc), inLanguage: cyr ? "uz-Cyrl" : "uz", publisher: { "@type": "Organization", name: "Türkçe Yoʻl", url: SITE }, mainEntityOfPage: SITE + (cyr ? `kirill/maqola/${a.id}.html` : `maqola/${a.id}.html`) }; };
  const artPage = (a, cyr) => {
    const dir = cyr ? "kirill/maqola/" : "maqola/", up = cyr ? "../../" : "../", T = cyr ? krT : x => x;
    const lat = `maqola/${a.id}.html`, cy = `kirill/maqola/${a.id}.html`;
    const html = page({
      file: dir + a.id + ".html",
      title: `${T(a.title)} | Türkçe Yoʻl`,
      desc: T(a.desc),
      crumbs: cyr ? [[home[0], "kirill/maqola/"], [T(a.title), cy]] : [home, maqC, [a.title, lat]],
      lang: cyr ? "uz-Cyrl" : "uz", alt: [lat, cy],
      body: `<h1>${esc(a.title)}</h1>
<p class="lead">${esc(a.lead)}</p>
${a.blocks.map(b => block(b, up)).join("\n")}
${a.faq ? `<section class="card"><h2>Ko'p beriladigan savollar</h2>${a.faq.map(f => `<h3>${esc(f[0])}</h3><p>${esc(f[1])}</p>`).join("")}</section>` : ""}
<a class="cta" href="${up}">Turk tilini bepul o'rganishni boshlash</a>
<p class="muted center">Boshqa maqolalar: ${arts.filter(x => x !== a).map(x => `<a href="${x.id}.html">${esc(x.title)}</a>`).join(" · ")}</p>
<p class="muted center">${cyr ? `<a href="../../${lat}" lang="uz-Latn" data-lat="">Lotin yozuvida o'qish</a>` : `<a href="../${cy}" lang="uz-Cyrl" data-lat="">Кирилл ёзувида ўқиш</a>`}</p>`,
      // Questions and answers also go out as FAQPage, so search results can show them
      ld: a.faq ? [artLd(a, cyr), { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.faq.map(f => ({ "@type": "Question", name: T(f[0]), acceptedAnswer: { "@type": "Answer", text: T(f[1]) } })) }] : artLd(a, cyr)
    });
    return cyr ? krApp(krHtml(html)) : html;
  };
  // A Cyrillic page opens the app in Cyrillic: #kirill, #kirill-<route> (js/kirill.js)
  const krApp = html => html.replace(/href="((?:\.\.\/)+)(#?)([^"]*)"/g, (m, up, hash, rest) => hash ? `href="${up}#kirill-${rest}"` : rest ? m : `href="${up}#kirill"`);
  arts.forEach(a => { out[`maqola/${a.id}.html`] = artPage(a, false); out[`kirill/maqola/${a.id}.html`] = artPage(a, true); });
  const listPage = cyr => {
    const T = cyr ? krT : x => x;
    const html = page({
      file: cyr ? "kirill/maqola/index.html" : "maqola/index.html",
      title: T("Turk tilini o'rganish bo'yicha maqolalar") + " | Türkçe Yoʻl",
      desc: T("Turk tilini o'zbek tilida o'rganish bo'yicha maqolalar: milliy sertifikat (Multilevel), alifbo, eng kerakli so'zlar, salomlashish, darajalar va turk-o'zbek tillari farqlari."),
      crumbs: cyr ? [[home[0], "kirill/maqola/"]] : [home, maqC],
      lang: cyr ? "uz-Cyrl" : "uz", alt: ["maqola/", "kirill/maqola/"],
      body: `<h1>Maqolalar</h1>
<p class="lead">Turk tilini o'rganishni boshlayotganlar uchun foydali qo'llanmalar.</p>
<section class="card"><ol class="toc">${arts.map(a => `<li><a href="${a.id}.html"><span><b>${esc(a.title)}</b><small>${esc(cut(a.desc, 110))}</small></span></a></li>`).join("")}</ol></section>
<p class="muted center">${cyr ? `<a href="../../maqola/" lang="uz-Latn" data-lat="">Lotin yozuvida</a>` : `<a href="../kirill/maqola/" lang="uz-Cyrl" data-lat="">Кирилл ёзувида</a>`}</p>`
    });
    return cyr ? krApp(krHtml(html)) : html;
  };
  out["maqola/index.html"] = listPage(false);
  out["kirill/maqola/index.html"] = listPage(true);

  // ---- Sitemap
  const urls = ["", "kurs/", "qoida/", "lugat/", "oqish/", "maqola/", ...arts.map(a => `maqola/${a.id}.html`), "kirill/maqola/", ...arts.map(a => `kirill/maqola/${a.id}.html`), ...order.map(id => `kurs/${id}.html`), ...all.map(i => `qoida/${slug(i.code)}.html`), ...LUGAT.map(p => `lugat/${p.id}.html`), ...OQ.map(t => `oqish/${t.id}.html`), "biz-haqimizda.html", "shartlar.html", "privacy.html", "hisob-ochirish.html"];
  out["sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`;
  return out;
}

module.exports = { build, SITE };

if (require.main === module) {
  const out = build();
  for (const dir of ["kurs", "qoida", "lugat", "oqish", "maqola", "kirill/maqola"]) {
    fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
    // Remove pages that no longer exist in the content
    for (const f of fs.readdirSync(path.join(ROOT, dir))) if (!out[`${dir}/${f}`]) fs.unlinkSync(path.join(ROOT, dir, f));
  }
  for (const [f, html] of Object.entries(out)) fs.writeFileSync(path.join(ROOT, f), html);
  console.log(`${Object.keys(out).length} ta fayl yozildi`);
}
