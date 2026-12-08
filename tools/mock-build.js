#!/usr/bin/env node
/* Puts our own tickets (tools/mock-src/bN.js) into mock.js: each replaces the test with its id, or joins the end in
   number order. The header comment of mock.js stays; the data is written as JSON (one-space indent, like before).
   Run after editing a source: node tools/mock-build.js, then npm test. */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), FILE = path.join(ROOT, "mock.js"), SRC = path.join(__dirname, "mock-src");
const text = fs.readFileSync(FILE, "utf8"), cut = text.indexOf("var MOCK = ");
const head = text.slice(0, cut), MOCK = require("vm").runInNewContext(text.slice(cut).replace("var MOCK = ", "MOCK = "), {});
const num = id => +String(id).replace(/\D/g, "") || 0;
const srcs = fs.readdirSync(SRC).filter(f => /^b\d+\.js$/.test(f)).sort((a, b) => num(a) - num(b));
for (const f of srcs) {
  delete require.cache[require.resolve(path.join(SRC, f))];
  const t = require(path.join(SRC, f)), i = MOCK.tests.findIndex(x => x.id === t.id);
  if (i >= 0) MOCK.tests[i] = t; else MOCK.tests.push(t);
}
MOCK.tests.sort((a, b) => num(a.id) - num(b.id));
fs.writeFileSync(FILE, head + "var MOCK = " + JSON.stringify(MOCK, null, 1) + ";\n");
console.log(`mock.js: ${MOCK.tests.length} ta bilet (${srcs.join(", ") || "manba yoʻq"})`);
