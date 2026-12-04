/* CEFR multilevel 0–75 scoring — the method of the national assessment agency (BMBA) as written down with CEFR
   examiners in tools/cefr/cefr_75_scoring_engine.py (the reference; tests/cefr.test.js checks this port against it).
   Pure functions, no page needed: the app (js/exam.js), the calibration tool (tools/mock-calib.js) and the tests use it.

   Listening and reading: the Rasch (1PL IRT) ability θ of the answers (0/1) given each question's difficulty β (logit),
   found by Newton–Raphson; Z = (θ − μ) / σ of the test's cohort; T = 50 + 10·Z, kept within 0–75.
   Writing: three tasks, five criteria 0–6 each; a task scores their average, capped by its length (0–6), the three add up
   to 0–18 → 0–75 through the agency's sample points. Speaking: the raters' 0–36 → 0–75. The final score is the average
   of the four skills; the level and the certificate come from that score rounded. */
var CEFR = (function () {
  const BANDS = [["C1", 65], ["B2", 51], ["B1", 38]];
  const BELOW = "B1 dan quyi (A1–A2)";
  // Rounding to n places the way Python's round() does it: on the exact value of the number, a tie to the even digit
  function pyr(x, n) {
    const s = Math.abs(x).toFixed(n + 25);
    if (!new RegExp(`\\.\\d{${n}}50*$`).test(s)) return +x.toFixed(n);
    const t = s.slice(0, s.indexOf(".") + n + 1), odd = +t.slice(-1) % 2;
    return Math.sign(x) * +(odd ? +t + Math.pow(10, -n) : +t).toFixed(n);
  }
  const r2 = x => pyr(x, 2), r4 = x => pyr(x, 4);
  // A sum the way Python's sum() adds floats (compensated, Neumaier): 27.15 + 63.47 + 33.24 + 46.16 is 170.02, not 170.02000000000001
  function fsum(a) {
    let s = 0, c = 0;
    for (const x of a) { const t = s + x; c += Math.abs(s) >= Math.abs(x) ? s - t + x : x - t + s; s = t; }
    return s + c;
  }
  // Python rounds halves to even (round(64.5) = 64): the level follows the reference exactly
  function pyRound(x) { const f = Math.floor(x), d = x - f; return d > 0.5 ? f + 1 : d < 0.5 ? f : f % 2 === 0 ? f : f + 1; }
  // 0–75 → [level, certificate]
  function level(score) {
    const v = pyRound(score);
    for (const [lv, min] of BANDS) if (v >= min) return [lv, true];
    return [BELOW, false];
  }
  // The report's level: below B1 the agency's tables name A2 (25–37) and A1 (0–24); no certificate there
  const FINE = BANDS.concat([["A2", 25], ["A1", 0]]);
  function fine(score) { const v = pyRound(score); for (const [lv, min] of FINE) if (v >= min) return lv; return "A1"; }
  // A line through the given points (x ascending)
  function through(pts, x) {
    for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; if (x0 <= x && x <= x1) return y0 + (x - x0) * (y1 - y0) / (x1 - x0); }
    return pts[pts.length - 1][1];
  }

  /* ---- Listening and reading ---- */
  function raschTheta(resp, betas, maxIter = 40, tol = 1e-4) {
    if (resp.length !== betas.length) throw new Error("Javoblar va savol qiyinliklari soni teng boʻlishi kerak.");
    if (!resp.length) throw new Error("Javoblar roʻyxati boʻsh boʻlmasligi kerak.");
    const raw = fsum(resp), n = resp.length;
    if (raw === 0) return -4;
    if (raw === n) return 4;
    const p = raw / n;
    let th = Math.log(p / (1 - p));
    for (let it = 0; it < maxIter; it++) {
      let d1 = 0, d2 = 0;
      for (let i = 0; i < n; i++) { const pr = 1 / (1 + Math.exp(-(th - betas[i]))); d1 += resp[i] - pr; d2 -= pr * (1 - pr); }
      if (Math.abs(d2) < 1e-9) break;
      const step = d1 / d2;
      th = Math.max(-4, Math.min(4, th - step));
      if (Math.abs(step) < tol) break;
    }
    return r4(th);
  }
  function raschTo75(th, mu = 0, sigma = 1) {
    if (!(sigma > 0)) throw new Error("Standart tafovut (sigma) musbat boʻlishi kerak.");
    return r2(Math.max(0, Math.min(75, 50 + 10 * (th - mu) / sigma)));
  }
  function receptive(resp, betas, mu = 0, sigma = 1) {
    const th = raschTheta(resp, betas), v = raschTo75(th, mu, sigma);
    return { right: resp.reduce((a, x) => a + x, 0), n: resp.length, th, z: r4((th - mu) / sigma), v, lv: level(v)[0], mu, sigma };
  }
  /* A question's first difficulty by its part's level, spread evenly over the level's range in the order the questions
     come (the agency's starting values: B1 −1.2…−0.3, B2 −0.2…+1.0, C1 +1.1…+2.5; A2 continues below B1) */
  const BETA = { A2: [-2.2, -1.3], B1: [-1.2, -0.3], B2: [-0.2, 1.0], C1: [1.1, 2.5] };
  function spread(lv, i, n) { const [a, b] = BETA[lv] || BETA.B1; return r4(n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2); }

  /* ---- Writing (the 2025 format: 1.1 ~50 words, 1.2 120–150, 2 180–200) ---- */
  const WLIM = { "1.1": { target: 50, min: 35, max: 70, lv: "B1" }, "1.2": { target: 135, min: 110, max: 165, lv: "B2" }, "2": { target: 190, min: 165, max: 220, lv: "C1" } };
  // Turkish words (the reference's letters, and â î û, which Turkish writes too)
  const words = text => (String(text || "").trim().match(/[A-Za-zÇçĞğİıÖöŞşÜüÂâÎîÛû0-9'-]+/g) || []).length;
  // lim — a task of another shape: its own {min, max} (the window where the length is right)
  function wordCheck(text, id, lim) {
    const s = WLIM[id] || lim;
    if (!s) throw new Error("Nomaʼlum topshiriq turi: " + id);
    const wc = words(text), inRange = s.min <= wc && wc <= s.max;
    let cap = 6, status = "mos";
    // Far from the length: task achievement is capped
    if (wc < s.min * 0.6 || wc > s.max * 1.6) { cap = 3; status = "keskin_buzilgan"; }
    else if (!inRange) { cap = 4.5; status = "biroz_chetlashgan"; }
    return { wc, range: `${s.min}–${s.max}`, status, cap };
  }
  // The five criteria of a written task, 0–6 each: task and register, grammar, vocabulary, cohesion, spelling
  const WCRIT = ["ta", "gr", "lx", "co", "sp"];
  function taskScore(b, cap = 6) {
    const vals = WCRIT.map(k => +b[k] || 0);
    return r2(Math.min(cap, Math.max(0, fsum(vals) / vals.length)));
  }
  // 0–18 → 0–75 through the agency's samples (8/18 → 47, 12/18 → 61) and the level borders
  const W18 = [[0, 0], [2, 18], [5.5, 38], [8, 47], [9.2, 51], [12, 61], [13.5, 65], [18, 75]];
  const writing18to75 = raw => r2(through(W18, Math.max(0, Math.min(18, raw))));
  function writing(tasks) {
    let raw = 0;
    const out = {};
    for (const id of Object.keys(tasks)) {
      const t = tasks[id], wc = wordCheck(t.text, id), sc = taskScore(t.b, wc.cap);
      raw += sc; out[id] = Object.assign({}, wc, { score: sc });
    }
    const v = writing18to75(raw);
    return { tasks: out, raw: r2(raw), v, lv: level(v)[0] };
  }

  /* ---- Speaking: the raters' 0–36 (their average) → 0–75 ---- */
  const S36 = [[0.1, 10], [14.3, 38], [20.8, 51], [28.5, 65], [35.5, 75], [36, 75]];
  function speaking36to75(raw) {
    const x = Math.max(0, Math.min(36, raw));
    if (x === 0) return 0;
    // Between 0 and 0.1 the reference's points do not reach: it gives 75 there, which cannot be meant — the first point
    return r2(Math.min(75, x < 0.1 ? 10 : through(S36, x)));
  }
  function speaking(raters) {
    if (!raters.length) throw new Error("Kamida bitta baholovchi natijasi kerak.");
    const raw = fsum(raters) / raters.length, v = speaking36to75(raw);
    return { raw: r2(raw), v, lv: level(v)[0] };
  }

  /* ---- The final result ---- */
  const SKILLS = { l: "Tinglash", r: "Oʻqish", w: "Yozish", s: "Gapirish" };
  function final(sc) {
    const ks = Object.keys(sc), avg = r2(fsum(ks.map(k => sc[k])) / ks.length), [lv, cert] = level(avg);
    // The first of the highest and of the lowest, as the reference's max()/min() pick
    let hi = ks[0], lo = ks[0];
    ks.forEach(k => { if (sc[k] > sc[hi]) hi = k; if (sc[k] < sc[lo]) lo = k; });
    return { avg, lv, cert, strongest: hi, weakest: lo };
  }

  return { pyr, fsum, BANDS, FINE, fine, BELOW, BETA, WLIM, WCRIT, SKILLS, level, pyRound, raschTheta, raschTo75, receptive, spread, words, wordCheck, taskScore, writing18to75, writing, speaking36to75, speaking, final };
})();
if (typeof module !== "undefined") module.exports = CEFR;
