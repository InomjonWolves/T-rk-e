// Multiple-choice questions everywhere on the site (2026-12-08): the right answer must not give itself away by being the
// one long option — learners had found out that "the longest is right". Wrong options are of about the same length.
const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");

function load() {
  const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
  for (const f of ["grammar-ex.js", "placement.js", "hikoya.js", "oqish.js", "tayyorlov.js", "course.js", "mock.js"])
    vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8").replace(/^(const|let) /gm, "var "), ctx, { filename: f });
  return { "grammar-ex": ctx.BX, placement: ctx.PLB, hikoya: ctx.HK, oqish: ctx.OQ, tayyorlov: ctx.PREP, course: ctx.COURSE, mock: ctx.MOCK };
}
function questions(src) {
  const out = [];
  const walk = (x, file, p) => {
    if (!x || typeof x !== "object") return;
    if (Array.isArray(x.o) && x.o.length >= 2 && x.o.every(s => typeof s === "string") && Number.isInteger(x.a) && x.a >= 0 && x.a < x.o.length) out.push({ file, p, o: x.o, a: x.a });
    for (const k in x) if (k !== "o") walk(x[k], file, p + "." + k);
  };
  for (const f in src) walk(src[f], f, f);
  return out;
}

test("options: the right answer is never the one conspicuously long option", () => {
  const qs = questions(load()), giveaway = [];
  for (const q of qs) {
    const L = q.o.map(s => s.length), c = L[q.a], other = L.filter((_, i) => i !== q.a), max = Math.max(...other), mean = other.reduce((a, b) => a + b, 0) / other.length;
    if (Math.max(...L) >= 12 && c > max && (c / mean >= 1.4 || c - max >= 12)) giveaway.push(`${q.p}: ${q.o[q.a]}`);
  }
  assert.ok(qs.length > 900, "all the question banks were read");
  assert.deepEqual(giveaway, []);
});

test("options: across each bank the longest option is right no more often than half the time", () => {
  const by = {};
  for (const q of questions(load())) {
    const L = q.o.map(s => s.length);
    if (Math.max(...L) < 12) continue;
    const b = by[q.file] = by[q.file] || [0, 0]; b[1]++;
    if (L[q.a] > Math.max(...L.filter((_, i) => i !== q.a))) b[0]++;
  }
  for (const f in by) if (by[f][1] >= 20) assert.ok(by[f][0] / by[f][1] <= 0.5, `${f}: ${by[f][0]}/${by[f][1]}`);
});
