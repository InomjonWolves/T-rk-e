// The 0–75 scoring (cefr.js) against the examiners' reference (tools/cefr/cefr_75_scoring_engine.py): the same inputs
// through both, the same results
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("child_process");
const path = require("path");
const C = require("../cefr.js");

// Deterministic cases: answers of different lengths and difficulties, writing raws, speaking raws, final scores
function cases() {
  let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const rec = [];
  for (let k = 0; k < 40; k++) {
    const n = 20 + Math.floor(rnd() * 20), b = Array.from({ length: n }, () => Math.round((rnd() * 5 - 2.5) * 100) / 100);
    const p = k / 39, resp = b.map(() => (rnd() < p ? 1 : 0));
    rec.push({ resp, b, mu: k % 3 ? 0 : 0.4, sigma: k % 4 ? 1 : 1.3 });
  }
  rec.push({ resp: Array(35).fill(0), b: Array(35).fill(0), mu: 0, sigma: 1 }, { resp: Array(35).fill(1), b: Array(35).fill(0), mu: 0, sigma: 1 });
  const w18 = Array.from({ length: 37 }, (_, i) => i / 2), s36 = [0, 0.1, 5, 14.3, 17, 20.8, 21.5, 25, 28.5, 33, 35.5, 36];
  const fin = Array.from({ length: 30 }, () => [0, 1, 2, 3].map(() => Math.round(rnd() * 7500) / 100)).concat([[60, 55, 47, 52], [64.5, 64.5, 64.5, 64.5], [37.5, 37.5, 37.5, 37.5]]);
  const texts = [["1.1", 50], ["1.1", 20], ["1.1", 80], ["1.1", 120], ["1.2", 130], ["1.2", 100], ["1.2", 60], ["2", 190], ["2", 160], ["2", 360]].map(([id, n]) => [id, "Merhaba " + Array(n - 1).fill("kelime").join(" ")]);
  return { rec, w18, s36, fin, texts };
}

test("cefr.js gives the reference's results: Rasch θ, Z and 0–75, writing 0–18, speaking 0–36, final level, word limits", () => {
  const c = cases();
  const py = `
import json, sys
sys.path.insert(0, ${JSON.stringify(path.join(__dirname, "..", "tools", "cefr"))})
import cefr_75_scoring_engine as E
c = json.loads(sys.stdin.read())
out = {
  "rec": [E.score_receptive_skill(x["resp"], x["b"], x["mu"], x["sigma"]) for x in c["rec"]],
  "w18": [E.writing_raw_18_to_75(x) for x in c["w18"]],
  "s36": [E.score_speaking_section([x])["score_75"] for x in c["s36"]],
  "fin": [E.calculate_final_cefr(*x) for x in c["fin"]],
  "wc": [E.check_writing_word_count(t, {"1.1": "task_1_1", "1.2": "task_1_2", "2": "task_2"}[i]) for i, t in c["texts"]],
}
print(json.dumps(out))`;
  const ref = JSON.parse(execFileSync("python3", ["-c", py], { input: JSON.stringify(c) }).toString());
  c.rec.forEach((x, i) => {
    const j = C.receptive(x.resp, x.b, x.mu, x.sigma), r = ref.rec[i];
    assert.equal(j.right, r.raw_correct);
    assert.ok(Math.abs(j.th - r.theta_logit) < 2e-4, `θ ${j.th} ≠ ${r.theta_logit}`);
    assert.ok(Math.abs(j.v - r.score_75) < 0.011, `75: ${j.v} ≠ ${r.score_75}`);
    assert.equal(j.lv, r.approx_level);
  });
  c.w18.forEach((x, i) => assert.ok(Math.abs(C.writing18to75(x) - ref.w18[i]) < 0.011, `18 → 75 at ${x}`));
  c.s36.forEach((x, i) => assert.ok(Math.abs(C.speaking36to75(x) - ref.s36[i]) < 0.011, `36 → 75 at ${x}`));
  const name = { l: "Tinglash", r: "O'qish", w: "Yozish", s: "Gapirish" };
  c.fin.forEach((x, i) => {
    const j = C.final({ l: x[0], r: x[1], w: x[2], s: x[3] }), r = ref.fin[i];
    assert.equal(j.avg, r.final_average_75);
    assert.equal(j.lv, r.cefr_level);
    assert.equal(j.cert, r.certificate_eligible);
    assert.equal(name[j.weakest], r.weakest_skill);
    assert.equal(name[j.strongest], r.strongest_skill);
  });
  c.texts.forEach(([id, t], i) => {
    const j = C.wordCheck(t, id), r = ref.wc[i];
    assert.deepEqual([j.wc, j.status, j.cap], [r.word_count, r.status, r.max_allowed_task_score]);
  });
});

test("cefr.js: the reference's own examples and the edges", () => {
  // The self-test of the reference: 24 of 35 right on difficulties −1.5…+1.5 → θ 0.9214, 59.21 (B2)
  const b = Array.from({ length: 35 }, (_, i) => -1.5 + 3 * (i / 34)), r = C.receptive(Array(24).fill(1).concat(Array(11).fill(0)), b);
  assert.deepEqual([r.th, r.v, r.lv], [0.9214, 59.21, "B2"]);
  assert.deepEqual(C.speaking([21, 22]), { raw: 21.5, v: 52.27, lv: "B2" });
  assert.equal(C.writing18to75(12), 61);
  assert.deepEqual(C.final({ l: 60, r: 55, w: 47, s: 52 }), { avg: 53.5, lv: "B2", cert: true, strongest: "l", weakest: "w" });
  // A task's score is capped by its length; five criteria, each counted
  const w = C.writing({ "1.1": { text: "Merhaba " + Array(47).fill("kelime").join(" "), b: { ta: 5, gr: 5, lx: 5, co: 5, sp: 5 } }, "1.2": { text: "Sayın " + Array(129).fill("kelime").join(" "), b: { ta: 3, gr: 3, lx: 3, co: 3, sp: 3 } }, "2": { text: "Büyük " + Array(30).fill("kelime").join(" "), b: { ta: 6, gr: 6, lx: 6, co: 6, sp: 6 } } });
  assert.deepEqual([w.tasks["1.1"].score, w.tasks["1.2"].score, w.tasks["2"].score, w.tasks["2"].status], [5, 3, 3, "keskin_buzilgan"]);
  assert.equal(w.raw, 11);
  // Levels by the rounded score, the way the reference rounds (half to even)
  assert.deepEqual([C.level(64.4)[0], C.level(64.6)[0], C.level(50.5)[0], C.level(37.6)], ["B2", "C1", "B1", ["B1", true]]);
  assert.deepEqual(C.level(37.4), [C.BELOW, false]);
  // The first difficulties by level stay in the agency's ranges and rise through a part
  assert.deepEqual([C.spread("B1", 0, 4), C.spread("B1", 3, 4), C.spread("C1", 0, 1)], [-1.2, -0.3, 1.8]);
  assert.equal(C.words("Hâlâ İzmir'de yaşıyorum, değil mi?"), 5);
});

test("cefr.js: the report's levels below B1 — A2 from 25, A1 below; the certificate still from 38", () => {
  assert.deepEqual([0, 24.4, 24.5, 25, 37.4, 37.5, 50.6, 64.5, 65].map(C.fine), ["A1", "A1", "A1", "A2", "A2", "B1", "B2", "B2", "C1"]);
  assert.deepEqual(C.FINE.map(x => x[0]), ["C1", "B2", "B1", "A2", "A1"]);
  assert.equal(C.level(30)[1], false);
});
