/* Helpers for writing a ticket's source (tools/mock-src/bN.js); tools/mock-build.js puts the tickets into mock.js.
   Tickets b5–b10 (2026-12-08) are our own: the frame of the four book tickets (b1–b4) — parts, question types, levels,
   timing — with new texts, dialogues, maps and tasks on education, artificial intelligence, modern professions and nearby
   topics. Everything here is original. */
// One line of a dialogue or a talk
const L = (who, text) => [who, text];
// An audio: the speakers (their genders) and the lines
const A = (cast, lines) => ({ cast, lines });
// A question with its own options (a — the index of the right one)
const Q = (q, o, a, e, extra) => Object.assign({ q, o, a, e }, extra || {});
// A question that uses the part's shared options
const S = (q, a, e, extra) => Object.assign({ q, a, e }, extra || {});
const DY = ["Doğru", "Yanlış"], DYV = ["Doğru", "Yanlış", "Verilmemiş"], AE = ["A", "B", "C", "D", "E"], AH = "ABCDEFGH".split("");
module.exports = { L, A, Q, S, DY, DYV, AE, AH };
