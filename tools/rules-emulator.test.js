// Firestore rules in the official emulator, with every kind of account the site has.
// Not part of `npm test` (needs Java and the emulator). Run:
//   cd <scratch> && npm i firebase-tools@15 @firebase/rules-unit-testing@6 firebase@13
//   npx firebase emulators:exec --only firestore --project demo-turkce "node --test <repo>/tools/rules-emulator.test.js"
// (set NODE_PATH=<scratch>/node_modules so the packages resolve)
const { test, before, after } = require("node:test");
const fs = require("fs");
const path = require("path");
const { initializeTestEnvironment, assertSucceeds, assertFails } = require("@firebase/rules-unit-testing");
const { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, query, where, serverTimestamp, Timestamp } = require("firebase/firestore");
const assert = require("node:assert/strict");

let env;
before(async () => {
  env = await initializeTestEnvironment({ projectId: "demo-turkce", firestore: { rules: fs.readFileSync(path.join(__dirname, "..", "firestore.rules"), "utf8"), host: "127.0.0.1", port: 8080 } });
});
after(async () => { await env.cleanup(); });

// Token claims of each sign-in kind
const KINDS = {
  emailOk: { email: "a@x.uz", email_verified: true, firebase: { sign_in_provider: "password" } },
  emailNo: { email: "b@x.uz", email_verified: false, firebase: { sign_in_provider: "password" } },
  google: { email: "g@gmail.com", email_verified: true, firebase: { sign_in_provider: "google.com" } },
  googleNo: { email: "x@example.com", email_verified: false, firebase: { sign_in_provider: "google.com" } },
  custom: { name: "Aziz", firebase: { sign_in_provider: "custom" } },
  // Telegram Mini App: our bot server's custom token (uid "tg<id>", claim tg: true)
  telegram: { tg: true, firebase: { sign_in_provider: "custom" } }
};
const as = (uid, kind) => env.authenticatedContext(uid, KINDS[kind]).firestore();
const card = () => ({ name: "A", week: "2026-11-02", wxp: 1, xp: 1, streak: 0, last: "", sk: {}, units: 0, lv: "A1", act: 0, at: serverTimestamp() });

test("own progress: every confirmed kind may write, an unconfirmed e-mail may not", async () => {
  for (const k of ["emailOk", "google"]) await assertSucceeds(setDoc(doc(as("u-" + k, k), "users/u-" + k), { progress: { xp: 1 } }));
  for (const k of ["googleNo", "custom"]) await assertFails(setDoc(doc(as("u-" + k, k), "users/u-" + k), { progress: { xp: 1 } }));
  await assertFails(setDoc(doc(as("u-no", "emailNo"), "users/u-no"), { progress: { xp: 1 } }));
  await assertFails(getDoc(doc(as("u-no", "emailNo"), "users/u-no")));
  await assertFails(getDoc(doc(env.unauthenticatedContext().firestore(), "users/u-google")));
  await assertFails(getDoc(doc(as("u-emailOk", "emailOk"), "users/u-google")), "someone else's progress");
});

test("league, avatars, stats need a confirmed account", async () => {
  const row = { name: "A", week: "2026-11-02", wxp: 1, xp: 1, streak: 0 };
  await assertSucceeds(setDoc(doc(as("t1", "google"), "league/t1"), row));
  await assertFails(setDoc(doc(as("n1", "emailNo"), "league/n1"), row));
  await assertSucceeds(getDocs(collection(as("t1", "google"), "league")));
  await assertFails(getDocs(collection(as("n1", "emailNo"), "league")));
  await assertSucceeds(setDoc(doc(as("p1", "emailOk"), "avatars/p1"), { photo: "data:image/jpeg;base64,AAAA" }));
  await assertFails(setDoc(doc(as("n1", "emailNo"), "avatars/n1"), { photo: "data:image/jpeg;base64,AAAA" }));
  await assertSucceeds(getDoc(doc(as("q1", "google"), "avatars/p1")), "one photo by id");
  await assertFails(getDocs(collection(as("q1", "google"), "avatars")), "every photo at once");
  const st = { v: 1, d: "2026-11-02", lv: "A1", units: 0, t: {}, w: {}, bal: 0, lvl: {}, kt: {}, act: 0 };
  await assertSucceeds(setDoc(doc(as("g1", "google"), "stats/g1"), st));
  await assertFails(setDoc(doc(as("n1", "emailNo"), "stats/n1"), st));
  await assertFails(getDocs(collection(as("g1", "google"), "stats")), "stats are admin-only");
});

test("admins: only a confirmed admin reads the stats", async () => {
  await env.withSecurityRulesDisabled(async c => { await setDoc(doc(c.firestore(), "admins/adm"), { on: true }); });
  await assertSucceeds(getDocs(collection(as("adm", "google"), "stats")));
  await assertSucceeds(getDoc(doc(as("adm", "google"), "admins/adm")));
  await assertFails(getDoc(doc(as("adm", "google"), "admins/other")));
});

test("groups: Google teacher, Google and e-mail learners; unconfirmed accounts stay out", async () => {
  const T = as("tt", "google"), A = as("aa", "google"), E = as("ee", "emailOk"), N = as("nn", "emailNo");
  await assertFails(setDoc(doc(N, "groups/NOPE22"), { name: "G", owner: "nn", oname: "N", at: serverTimestamp() }));
  await assertSucceeds(setDoc(doc(T, "groups/ABC234"), { name: "Guruh", owner: "tt", oname: "Ustoz", at: serverTimestamp() }));
  await assertSucceeds(getDoc(doc(A, "groups/ABC234")));
  await assertFails(getDoc(doc(N, "groups/ABC234")));
  await assertSucceeds(setDoc(doc(A, "groups/ABC234/members/aa"), card()));
  await assertSucceeds(setDoc(doc(E, "groups/ABC234/members/ee"), card()));
  await assertFails(setDoc(doc(N, "groups/ABC234/members/nn"), card()));
  await assertSucceeds(updateDoc(doc(A, "groups/ABC234/members/aa"), { wxp: 5, at: serverTimestamp() }));
  await assertFails(setDoc(doc(A, "groups/ABC234/members/ee"), card()), "a card for someone else");
  await assertSucceeds(getDocs(collection(T, "groups/ABC234/members")));
  await assertSucceeds(getDocs(collection(E, "groups/ABC234/members")));
  await assertFails(getDocs(collection(as("zz", "google"), "groups/ABC234/members")), "outsider");
  await assertFails(updateDoc(doc(A, "groups/ABC234"), { name: "Buzildi" }));
  await assertSucceeds(deleteDoc(doc(T, "groups/ABC234/members/ee")));
  await assertSucceeds(deleteDoc(doc(A, "groups/ABC234/members/aa")));
  // Nobody can list every group (that would hand out all codes); a teacher lists only their own
  await assertFails(getDocs(collection(A, "groups")), "list of all groups");
  await assertFails(getDocs(query(collection(A, "groups"), where("owner", "==", "tt"))), "someone else's groups");
  await assertSucceeds(getDocs(query(collection(T, "groups"), where("owner", "==", "tt"))));
  await assertSucceeds(deleteDoc(doc(T, "groups/ABC234")));
});

test("league rows: today/week/league fields, limits, a league step once a week, XP growth rate", async () => {
  const U = as("lg1", "google");
  const ref = doc(U, "league/lg1");
  const row = { name: "A", week: "2026-11-02", wxp: 100, xp: 2000, streak: 3, day: "2026-11-02", dxp: 100, lg: 2, lgw: "2026-11-02", pw: "2026-10-26", pwxp: 900, plg: 1, at: serverTimestamp() };
  await assertSucceeds(setDoc(ref, row));
  await assertFails(setDoc(doc(as("lg2", "google"), "league/lg2"), Object.assign({}, row, { hack: 1 })), "unknown field");
  // The chosen hero (heroes.js) is shown to others: a short name, nothing else
  await assertSucceeds(setDoc(doc(as("lg5", "google"), "league/lg5"), Object.assign({}, row, { hr: "kirpi" })));
  await assertFails(setDoc(doc(as("lg4", "google"), "league/lg4"), Object.assign({}, row, { hr: "x".repeat(40) })), "hero name too long");
  await assertFails(setDoc(doc(as("lg4", "google"), "league/lg4"), Object.assign({}, row, { hr: 5 })), "hero must be a name");
  await assertFails(setDoc(doc(as("lg2", "google"), "league/lg2"), Object.assign({}, row, { dxp: 9000 })), "daily ceiling");
  await assertFails(setDoc(doc(as("lg2", "google"), "league/lg2"), Object.assign({}, row, { wxp: 3000 })), "week above all time");
  await assertFails(setDoc(doc(as("lg2", "google"), "league/lg2"), Object.assign({}, row, { lg: 7, xp: 1500 })), "Legend with 1500 XP");
  await assertFails(setDoc(doc(as("lg2", "google"), "league/lg2"), Object.assign({}, row, { at: 5 })), "at must be the server time");
  // Ordinary progress
  await assertSucceeds(setDoc(ref, Object.assign({}, row, { wxp: 160, xp: 2060, dxp: 160 })));
  // League: no change within the same settling week, one step when a new week is settled
  await assertFails(setDoc(ref, Object.assign({}, row, { wxp: 160, xp: 2060, lg: 3 })));
  await assertFails(setDoc(ref, Object.assign({}, row, { week: "2026-11-09", lgw: "2026-11-09", wxp: 0, xp: 2060, lg: 4 })), "two steps");
  await assertSucceeds(setDoc(ref, Object.assign({}, row, { week: "2026-11-09", lgw: "2026-11-09", wxp: 0, xp: 2060, lg: 3 })));
  // XP cannot jump by thousands at once
  await assertFails(setDoc(ref, Object.assign({}, row, { week: "2026-11-09", lgw: "2026-11-09", wxp: 0, xp: 9000, lg: 3 })));
  // Old rows without the new fields still update
  const O = as("lg3", "emailOk");
  await assertSucceeds(setDoc(doc(O, "league/lg3"), { name: "B", week: "2026-11-02", wxp: 1, xp: 1, streak: 0 }));
  await assertSucceeds(setDoc(doc(O, "league/lg3"), { name: "B", week: "2026-11-02", wxp: 40, xp: 41, streak: 1, day: "2026-11-02", dxp: 40, lg: 1, lgw: "", pw: "", pwxp: 0, plg: 1, at: serverTimestamp() }));
});

test("push rows: only the owner writes, reads and deletes; shape is checked", async () => {
  const U = as("pu1", "google"), O = as("pu2", "google");
  const row = { t: "tok", h: 14, z: -300, d: "2026-11-03", s: 3, at: serverTimestamp() };
  await assertSucceeds(setDoc(doc(U, "push/pu1"), row));
  await assertSucceeds(getDoc(doc(U, "push/pu1")));
  await assertFails(getDoc(doc(O, "push/pu1")), "someone else's token");
  await assertFails(setDoc(doc(O, "push/pu1"), row));
  await assertFails(setDoc(doc(U, "push/pu1"), Object.assign({}, row, { h: 24 })));
  await assertFails(setDoc(doc(U, "push/pu1"), Object.assign({}, row, { x: 1 })));
  await assertFails(setDoc(doc(as("pn", "emailNo"), "push/pn"), row));
  await assertFails(getDocs(collection(U, "push")), "no listing");
  await assertSucceeds(deleteDoc(doc(U, "push/pu1")));
});

test("league results: only the owner reads lgres; nobody but the server writes it", async () => {
  await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), "lgres/lr1"), { w: "2026-11-09", from: 2, to: 3, rank: 1, n: 5, xp: 900 }));
  const U = as("lr1", "google"), O = as("lr2", "google");
  await assertSucceeds(getDoc(doc(U, "lgres/lr1")));
  await assertFails(getDoc(doc(O, "lgres/lr1")), "someone else's result");
  await assertFails(setDoc(doc(U, "lgres/lr1"), { w: "2026-11-09", from: 2, to: 7 }), "a user can not promote himself");
  await assertFails(getDoc(doc(as("lr1", "emailNo"), "lgres/lr1")));
});

test("invites: one writes only one's own note to someone else; the owner reads and clears", async () => {
  const A = as("ia", "google"), B = as("ib", "google"), C = as("ic", "emailOk");
  const note = { name: "Bek", at: serverTimestamp() };
  await assertSucceeds(setDoc(doc(B, "invites/ia/from/ib"), note));
  await assertFails(setDoc(doc(B, "invites/ia/from/ic"), note), "in someone else's name");
  await assertFails(setDoc(doc(A, "invites/ia/from/ia"), note), "to oneself");
  await assertFails(setDoc(doc(B, "invites/ia/from/ib"), { name: "Bek", at: serverTimestamp(), xp: 1 }));
  await assertFails(getDocs(collection(C, "invites/ia/from")), "a stranger reads");
  await assertSucceeds(getDocs(collection(A, "invites/ia/from")));
  await assertSucceeds(deleteDoc(doc(A, "invites/ia/from/ib")));
  await assertFails(setDoc(doc(as("in", "emailNo"), "invites/ia/from/in"), note));
});

test("group tasks: only the teacher writes; the teacher and members read; member cards carry tk", async () => {
  const T = as("gt-t", "google"), A = as("gt-a", "google"), X = as("gt-x", "emailOk");
  await assertSucceeds(setDoc(doc(T, "groups/TSK234"), { name: "Guruh", owner: "gt-t", oname: "T" }));
  await assertSucceeds(setDoc(doc(A, "groups/TSK234/members/gt-a"), Object.assign(card(), { tk: { t1: 1 } })));
  const task = { title: "A1 · Benim Ailem", kind: "oq", ref: "aile", due: "2030-01-15", at: serverTimestamp() };
  await assertSucceeds(setDoc(doc(T, "groups/TSK234/tasks/t1"), task));
  await assertFails(setDoc(doc(A, "groups/TSK234/tasks/t2"), task), "a learner cannot set tasks");
  await assertFails(setDoc(doc(T, "groups/TSK234/tasks/t3"), Object.assign({}, task, { kind: "video" })));
  await assertSucceeds(getDocs(collection(A, "groups/TSK234/tasks")));
  await assertFails(getDocs(collection(X, "groups/TSK234/tasks")), "an outsider");
  await assertFails(deleteDoc(doc(A, "groups/TSK234/tasks/t1")));
  await assertSucceeds(deleteDoc(doc(T, "groups/TSK234/tasks/t1")));
});

test("stats with return metrics (f, a, ses) are accepted; wrong shapes are not", async () => {
  const U = as("st1", "google");
  const st = { v: 1, d: "2026-11-04", lv: "A1", units: 0, t: {}, w: {}, bal: 0, lvl: {}, kt: {}, act: 0, f: "2026-10-30", a: "0".repeat(29) + "1", ses: 3 };
  await assertSucceeds(setDoc(doc(U, "stats/st1"), st));
  await assertFails(setDoc(doc(U, "stats/st1"), Object.assign({}, st, { a: "0".repeat(40) })));
  await assertFails(setDoc(doc(U, "stats/st1"), Object.assign({}, st, { ses: "3" })));
});

test("Telegram sign-in: a tg<id> account with the tg claim is confirmed; a forged uid or a missing claim is not", async () => {
  await assertSucceeds(setDoc(doc(as("tg12345", "telegram"), "users/tg12345"), { progress: { xp: 1 } }));
  await assertSucceeds(getDoc(doc(as("tg12345", "telegram"), "users/tg12345")));
  await assertFails(getDoc(doc(as("tg12345", "telegram"), "users/u-google")), "someone else's progress");
  await assertFails(setDoc(doc(as("tgx", "telegram"), "users/tgx"), { progress: { xp: 1 } }), "uid must be tg + digits");
  await assertFails(setDoc(doc(as("tg999", "custom"), "users/tg999"), { progress: { xp: 1 } }), "no tg claim");
  await assertFails(setDoc(doc(as("tg555", "googleNo"), "users/tg555"), { progress: { xp: 1 } }));
  await assertSucceeds(setDoc(doc(as("tg12345", "telegram"), "league/tg12345"), { name: "A", week: "2026-11-02", wxp: 1, xp: 1, streak: 0 }));
});

test("error log: a confirmed account adds a kind of error or raises its count; only an admin reads and clears", async () => {
  const { increment, orderBy, limit } = require("firebase/firestore");
  const e = (n, x = {}) => Object.assign({ m: "TypeError: x is undefined", f: "js/units.js:1:2", s: "at kPath (js/units.js:1:2)", r: "#course", v: "abc12345", p: "web", ua: "Android 14 · Chrome 131", n, at: serverTimestamp() }, x);
  const me = as("u1", "google");
  await assertSucceeds(setDoc(doc(me, "errs/eabc1"), e(1)));
  await assertSucceeds(setDoc(doc(as("u2", "emailOk"), "errs/eabc1"), e(increment(3)), { merge: true }));
  await assertSucceeds(setDoc(doc(as("tg42", "telegram"), "errs/eabc1"), e(increment(1)), { merge: true }));
  // The message stays, the count only grows (1–50 at a time), the shape is fixed, the id is ours
  await assertFails(setDoc(doc(me, "errs/eabc1"), e(increment(1), { m: "something else" }), { merge: true }));
  await assertFails(setDoc(doc(me, "errs/eabc1"), e(increment(51)), { merge: true }));
  await assertFails(setDoc(doc(me, "errs/eabc1"), e(increment(-2)), { merge: true }));
  await assertFails(setDoc(doc(me, "errs/eabc2"), e(1, { uid: "u1" })));
  await assertFails(setDoc(doc(me, "errs/eabc3"), e(1, { m: "x".repeat(301) })));
  await assertFails(setDoc(doc(me, "errs/eabc4"), e(0)));
  await assertFails(setDoc(doc(me, "errs/notours"), e(1)));
  // An unconfirmed account and a visitor without an account write nothing; learners do not read others' errors
  await assertFails(setDoc(doc(as("u3", "emailNo"), "errs/eabc5"), e(1)));
  await assertFails(setDoc(doc(env.unauthenticatedContext().firestore(), "errs/eabc6"), e(1)));
  await assertFails(getDoc(doc(me, "errs/eabc1")));
  await assertFails(deleteDoc(doc(me, "errs/eabc1")));
  // The admin reads the newest first and clears one
  await env.withSecurityRulesDisabled(async c => { await setDoc(doc(c.firestore(), "admins/adm"), { on: true }); });
  const adm = as("adm", "google");
  const snap = await assertSucceeds(getDocs(query(collection(adm, "errs"), orderBy("at", "desc"), limit(40))));
  assert.equal(snap.docs.find(d => d.id === "eabc1").data().n, 5);
  await assertSucceeds(deleteDoc(doc(adm, "errs/eabc1")));
});

test("mock calibration answers: a confirmed account adds an anonymous row of 0/1; wrong shapes are refused; only an admin reads", async () => {
  const me = as("u1", "emailOk"), row = (o = {}) => Object.assign({ t: "1", s: "l", th: 0.84, r: "0110101", n: 7, at: serverTimestamp() }, o);
  await assertSucceeds(setDoc(doc(me, "mkr/a1"), row()));
  await assertSucceeds(setDoc(doc(as("tg42", "telegram"), "mkr/a2"), row({ s: "r", th: -4 })));
  await assertFails(setDoc(doc(as("u3", "emailNo"), "mkr/a3"), row()));
  await assertFails(setDoc(doc(me, "mkr/a4"), row({ s: "w" })));
  await assertFails(setDoc(doc(me, "mkr/a5"), row({ th: 5 })));
  await assertFails(setDoc(doc(me, "mkr/a6"), row({ r: "0120", n: 4 })));
  await assertFails(setDoc(doc(me, "mkr/a7"), row({ n: 6 })));
  await assertFails(setDoc(doc(me, "mkr/a8"), row({ uid: "u1" })));
  await assertFails(getDoc(doc(me, "mkr/a1")));
  await assertFails(updateDoc(doc(me, "mkr/a1"), { th: 1 }));
});

test("premium: only an admin grants it, the owner reads it; a learner sends one payment request with a 6-letter code", async () => {
  await env.withSecurityRulesDisabled(async c => { await setDoc(doc(c.firestore(), "admins/adm"), { on: true }); });
  const me = as("u1", "emailOk"), adm = as("adm", "google"), until = Timestamp.fromMillis(Date.now() + 30 * 864e5);
  const p = (o = {}) => Object.assign({ until, plan: "pro", by: "adm", at: serverTimestamp() }, o);
  await assertFails(setDoc(doc(me, "prem/u1"), p({ by: "u1" })), "nobody makes himself premium");
  await assertSucceeds(setDoc(doc(adm, "prem/u1"), p()));
  await assertSucceeds(setDoc(doc(adm, "prem/u4"), p({ plan: "max" })));
  await assertFails(setDoc(doc(adm, "prem/u5"), p({ plan: "gold" })), "only pro or max");
  await assertFails(setDoc(doc(adm, "prem/u2"), p({ by: "u1" })));
  await assertFails(setDoc(doc(adm, "prem/u3"), p({ extra: 1 })));
  await assertSucceeds(getDoc(doc(me, "prem/u1")));
  await assertFails(getDoc(doc(as("u2", "emailOk"), "prem/u1")));
  const r = (o = {}) => Object.assign({ c: "AB12CD", n: "Ali", e: "a@b.uz", at: serverTimestamp() }, o);
  await assertSucceeds(setDoc(doc(me, "premreq/u1"), r()));
  await assertSucceeds(setDoc(doc(me, "premreq/u1"), r({ p: "max" })));
  await assertFails(setDoc(doc(me, "premreq/u1"), r({ p: "vip" })));
  await assertSucceeds(setDoc(doc(as("tg42", "telegram"), "premreq/tg42"), r({ e: "" })));
  await assertFails(setDoc(doc(me, "premreq/u2"), r()));
  await assertFails(setDoc(doc(me, "premreq/u1"), r({ c: "ab" })));
  await assertFails(setDoc(doc(as("u3", "emailNo"), "premreq/u3"), r()));
  await assertSucceeds(getDocs(collection(adm, "premreq")));
  await assertFails(getDocs(collection(me, "premreq")));
  await assertSucceeds(deleteDoc(doc(adm, "premreq/u1")));
});

test("referrals: a learner writes once who brought him, nobody changes it; the inviter reads his friends' notes and his count", async () => {
  const me = as("u1", "emailOk"), a = as("ua", "emailOk");
  const ref = (o = {}) => Object.assign({ by: "ua", at: serverTimestamp() }, o);
  await assertFails(setDoc(doc(me, "refs/u1"), ref({ by: "u1" })), "not oneself");
  await assertFails(setDoc(doc(me, "refs/u2"), ref()), "only one's own note");
  await assertFails(setDoc(doc(me, "refs/u1"), ref({ x: 1 })));
  await assertFails(setDoc(doc(as("u3", "emailNo"), "refs/u3"), ref()));
  await assertSucceeds(setDoc(doc(me, "refs/u1"), ref()));
  await assertFails(setDoc(doc(me, "refs/u1"), ref({ by: "ub" })), "once written, it stays");
  await assertSucceeds(getDoc(doc(a, "refs/u1")));
  await assertFails(getDoc(doc(as("ub", "emailOk"), "refs/u1")));
  await env.withSecurityRulesDisabled(async c => { await setDoc(doc(c.firestore(), "refstat/ua"), { r: 1, n: 1, paid: 0 }); });
  await assertSucceeds(getDoc(doc(a, "refstat/ua")));
  await assertFails(getDoc(doc(me, "refstat/ua")));
  await assertFails(setDoc(doc(a, "refstat/ua"), { r: 9, n: 9, paid: 0 }), "only the server counts");
  await assertSucceeds(deleteDoc(doc(me, "refs/u1")), "the account deletion removes it");
});
