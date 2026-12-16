// @TurkceYolBot replies. Main path: a Telegram webhook → Vercel function bot/api/telegram.js → handle() — the answer goes
// back in the webhook response, instantly (deployed by .github/workflows/telegram-bot-deploy.yml).
// Fallback without a webhook: `node tools/telegram-bot.js` reads new messages with getUpdates and answers them.
//   /start  — welcome + "Ilovani ochish" (the site as a Telegram Mini App) + the channel
//   /soz    — the word of the day (same as the channel post)
//   /test   — one quiz question (a Telegram quiz poll, from tools/quiz.js)
//   /kurs   — course and grammar links
//   /yordam — what the bot can do
//   /id     — the chat's Telegram ID (for the TELEGRAM_ADMIN_ID secret: new app builds are sent to that chat)
//   any word (Turkish or Uzbek) — its translation from the site's dictionary
// Needs TELEGRAM_BOT_TOKEN. Try a reply locally: node tools/telegram-bot.js "kitap"
const { word, content, api, esc, SITE, CHANNEL } = require("./telegram.js");

const fold = s => String(s).toLocaleLowerCase("tr").replace(/[ʻʼ‘’`']/g, "'").replace(/[?!.,;:…"«»()]/g, "").replace(/\s+/g, " ").trim();
let DICT = null;
function dict() {
  if (DICT) return DICT;
  const { UNITS, LUGAT } = content(), rows = [];
  UNITS.forEach(u => u.words.forEach(w => rows.push({ tr: w[0], uz: w[1], note: w[2] || "", lv: "A1" })));
  LUGAT.forEach(p => p.w.trim().split("\n").forEach(l => { const i = l.indexOf("="); if (i > 0) rows.push({ tr: l.slice(0, i).trim(), uz: l.slice(i + 1).trim(), lv: p.lv, pack: p.id }); }));
  return (DICT = rows.filter(r => r.tr && r.uz));
}
// Exact Turkish match first, then Uzbek, then words starting with the query; at most 5
function lookup(q) {
  const f = fold(q);
  if (!f || f.length < 2) return [];
  const all = dict(), seen = new Set(), out = [];
  const add = r => { const k = r.tr + "=" + r.uz; if (!seen.has(k) && out.length < 5) { seen.add(k); out.push(r); } };
  all.filter(r => fold(r.tr) === f).forEach(add);
  all.filter(r => fold(r.uz).split(/[,;] */).includes(f)).forEach(add);
  if (out.length < 5 && f.length >= 3) all.filter(r => fold(r.tr).startsWith(f)).forEach(add);
  return out;
}
const openApp = { text: "📱 Ilovani ochish", web_app: { url: SITE } };
const channel = { text: "📢 Kanal", url: CHANNEL };
// The reply to one message: { text, reply_markup }
/* Plans (2026-12-08): the app opens t.me/TurkceYolBot?start=prem_<CODE>_<pro|max>; the bot gives the steps and the card
   (env PAY_CARD, PAY_NAME — GitHub secrets) and tells the admin (env TG_ADMIN). A receipt (photo or file) goes to the
   admin with a summary line carrying the payment code (from its caption) and «#chat<id>»; the admin grants the plan on the
   app's #admin page and answers that summary in the bot: /ok → the learner hears the plan is open, /no <why> → that the
   payment was not found, any other text → passed on. A learner's reply to the payment message (or /savol <text>) reaches
   the admin the same way. */
const PLANS = { pro: { name: "Pro", price: "39 000 soʻm", what: "1–10-Mocklar, 0–75 ball; AI imtihonchi 24 soatda 1 ta Mock uchun" },
  max: { name: "Max", price: "89 000 soʻm", what: "1–20-Mocklar, AI imtihonchi cheklovsiz, izohlar va sinov sertifikati" } };
const CODE_RE = /(?:^|[^A-Za-z0-9])([A-HJ-NP-Z2-9]{6})(?![A-Za-z0-9])/;
function premInfo(code, plan) {
  const card = process.env.PAY_CARD, name = process.env.PAY_NAME, p = PLANS[plan] || PLANS.pro;
  return `💎 <b>Deneme sınavı — ${p.name}</b> · 30 kun\n${p.what}.\n\nNarx: <b>${p.price}</b>\nToʻlov kodingiz: <code>${esc(code)}</code>\n\n<b>Toʻlash tartibi</b>\n`
    + (card ? `1) Click, Payme yoki bank ilovasida shu kartaga aynan <b>${p.price}</b> oʻtkazing:\n<code>${esc(card)}</code>${name ? ` — ${esc(name)}` : ""}\n(Raqam ustiga bossangiz, nusxa olinadi.)\n` : "1) Karta raqamini admin shu chatga yuboradi.\n")
    + `2) Chek rasmini (skrinshot) shu chatga yuboring, rasm izohiga kodni yozing: <code>${esc(code)}</code>\n`
    + `3) Admin pul kelganini tekshirib, tarifni ochadi — shu chatga xabar keladi (odatda 09:00–22:00 da, 1–3 soat ichida).\n`
    + `4) Saytda «Toʻladim — tekshirish» tugmasini bosing.\n\nSavol yoki muammo boʻlsa — shu xabarga javob (reply) qilib yozing yoki /savol deb yozing, admin javob beradi.`;
}
function reply(text, date = new Date(), chat = 0) {
  const t = String(text || "").trim(), cmd = (/^\/([a-z_]+)/i.exec(t) || [])[1];
  const c = cmd && cmd.toLowerCase();
  const prem = c === "start" && /^\/start\s+prem_([A-Z0-9]{6})(?:_(pro|max))?\b/i.exec(t);
  if (prem) { const code = prem[1].toUpperCase(), plan = (prem[2] || "pro").toLowerCase(); return { text: premInfo(code, plan), prem: { code, plan } }; }
  // Telegram asks every bot that takes payments to answer /paysupport (tools/stars.js — Stars)
  if (c === "paysupport") return { text: "💳 <b>Toʻlov boʻyicha yordam</b>\nTarif ochilmagan, ikki marta toʻlangan yoki boshqa muammo boʻlsa, bitta xabarda yozing:\n<code>/savol muammo tavsifi</code>\nAdmin odatda bir necha soat ichida javob beradi. Telegram Stars bilan toʻlangan va tarif ochilmagan boʻlsa, Stars qaytariladi.\n\nShartlar: turkceyol.web.app/shartlar.html" };
  if (c === "savol") return { text: "Savolingizni bitta xabarda shunday yozing:\n<code>/savol matn</code>\nMasalan: <i>/savol toʻladim, tarif ochilmadi</i>" };
  if (c === "start") return {
    text: "Assalomu alaykum! Men Pamuk 🐱 — <b>Türkçe Yoʻl</b> boti.\n\nTurk tilini oʻzbek tilida bepul oʻrganing: A1–C1 kurs, grammatika, lugʻat, tinglash va gapirish mashqlari, reyting va kunlik vazifalar.\n\n👇 Pastdagi tugmani bosing — sayt Telegram ichida ochiladi.\nMenga turkcha yoki oʻzbekcha soʻz yozsangiz, tarjimasini aytaman.",
    reply_markup: { inline_keyboard: [[openApp], [channel]] }
  };
  if (c === "soz") {
    const { w, tip } = word(date);
    return { text: `🇹🇷 <b>Kunning soʻzi</b> · ${w.lv}\n\n<b>${esc(w.tr)}</b> — ${esc(w.uz)}${w.note ? `\n<i>${esc(w.note)}</i>` : ""}\n\n💡 ${esc(tip)}`, reply_markup: { inline_keyboard: [[openApp]] } };
  }
  if (c === "test" || c === "viktorina") {
    const p = require("./quiz.js").one(date.getTime());
    return { poll: p, text: "Yana savol: /test" };
  }
  if (c === "kurs") return {
    text: "📚 <b>Turk tili kursi A1–C1</b> — 40 boʻlim, lugʻat, grammatika, dialog va mashqlar.\n\nKurs: " + SITE + "kurs/\nGrammatika: " + SITE + "qoida/\nOʻqish matnlari: " + SITE + "oqish/",
    reply_markup: { inline_keyboard: [[openApp]] }
  };
  if (c === "id") return {
    text: chat ? `Sizning Telegram ID raqamingiz: <code>${+chat}</code>\n\nIlovaning yangi versiyasini shu chatga olish uchun uni GitHubʼda <b>TELEGRAM_ADMIN_ID</b> secretʼiga yozing.` : "ID faqat shaxsiy chatda koʻrinadi."
  };
  if (c === "yordam" || c === "help") return {
    text: "Men nima qila olaman:\n\n/start — ilovani ochish\n/soz — kunning soʻzi\n/test — viktorina savoli\n/kurs — kurs va grammatika\n/savol — toʻlov yoki tarif boʻyicha savol\n\nYoki shunchaki soʻz yozing: <i>kitap</i>, <i>salom</i>, <i>çalışmak</i> — tarjimasini topaman.",
    reply_markup: { inline_keyboard: [[openApp], [channel]] }
  };
  if (c) return reply("/yordam");
  const hits = lookup(t);
  if (hits.length) return {
    text: hits.map(r => `<b>${esc(r.tr)}</b> — ${esc(r.uz)}${r.note ? ` <i>(${esc(r.note)})</i>` : ""} · ${r.lv}`).join("\n") + "\n\nMashq qilish — ilovada 👇",
    reply_markup: { inline_keyboard: [[openApp]] }
  };
  return { text: `"${esc(t.slice(0, 40))}" lugʻatimda topilmadi 🙈\nBoshqa soʻz yozib koʻring yoki /yordam`, reply_markup: { inline_keyboard: [[openApp]] } };
}
// A webhook update → the Bot API call to make in the webhook response ({ method, ... }), or null to ignore it.
// Private chats only; messages older than a day are skipped (the bot may have been off).
// `also`: one more Bot API call made with the token (the webhook answer itself can carry only one) — the admin's copy.
const who = f => f ? [f.first_name, f.last_name].filter(Boolean).join(" ") + (f.username ? " @" + f.username : "") : "";
const toAdmin = (admin, text) => ({ method: "sendMessage", chat_id: admin, text, disable_web_page_preview: true });
function handle(u, now = Date.now()) {
  const m = u && u.message, admin = +process.env.TG_ADMIN || 0;
  if (!m || !m.chat || m.chat.type !== "private" || now / 1000 - m.date > 86400) return null;
  const me = who(m.from), tag = `#chat${m.chat.id}`, text = String(m.text || m.caption || "");
  const say = (chat, t, extra) => Object.assign({ method: "sendMessage", chat_id: chat, parse_mode: "HTML", disable_web_page_preview: true, text: t }, extra || {});
  // The admin answers a summary line (or a passed-on question): /ok, /no <why>, or plain text — to that learner
  if (admin && m.chat.id === admin && m.reply_to_message) {
    const to = (/#chat(\d+)/.exec(m.reply_to_message.text || m.reply_to_message.caption || "") || [])[1];
    if (!to) return say(admin, "Kimga ekanini bilmadim: chek ostidagi «🧾 Chek …» xabariga javob yozing (unda #chat raqami bor).");
    const t = text.trim(), ok = /^\/ok\b/i.test(t), no = /^\/no\b/i.exec(t);
    const out = ok ? say(+to, "🎉 <b>Toʻlovingiz tasdiqlandi!</b> Tarifingiz faol.\nSaytda «Toʻladim — tekshirish» tugmasini bosing yoki sahifani yangilang. Omad!", { reply_markup: { inline_keyboard: [[openApp]] } })
      : no ? say(+to, `❗ Toʻlov topilmadi${t.slice(3).trim() ? ": " + esc(t.slice(3).trim()) : ""}.\nChekni qayta yuboring yoki shu xabarga javob yozing.`)
      : say(+to, "✉️ <b>Admin:</b> " + esc(t));
    out.also = toAdmin(admin, `✅ Yuborildi (${ok ? "tasdiq" : no ? "rad" : "xabar"}) → chat ${to}`);
    return out;
  }
  // A receipt (photo or file) from a learner → forwarded to the admin with the code and the chat in a summary line
  if ((m.photo || m.document) && m.chat.id !== admin) {
    if (!admin) return say(m.chat.id, "Rahmat! Chekni admin hozircha qabul qila olmaydi — birozdan keyin qayta yuboring.");
    const code = (CODE_RE.exec(text) || [])[1];
    return Object.assign(say(m.chat.id, code ? `✅ Chek qabul qilindi (kod <code>${code}</code>). Admin tekshirgach, shu chatga xabar keladi.` : "✅ Chek qabul qilindi. Endi saytdagi 6 belgili toʻlov kodingizni alohida xabar qilib yozing (masalan: <code>AB3CDE</code>)."), {
      also: [{ method: "forwardMessage", chat_id: admin, from_chat_id: m.chat.id, message_id: m.message_id },
        toAdmin(admin, `🧾 Chek · kod ${code || "yozilmagan"}${me ? " · " + me : ""}\n${tag}\nTekshiring → #admin «Tarif soʻrovlari» → shu xabarga /ok (yoki /no sabab) deb javob yozing.`)] });
  }
  if (!m.text) return null;
  const t = m.text.trim();
  // A learner sends the payment code on its own
  if (admin && m.chat.id !== admin && /^[A-HJ-NP-Z2-9]{6}$/.test(t))
    return Object.assign(say(m.chat.id, `Kod <code>${t}</code> qabul qilindi. Chek rasmini ham yuborganingizga ishonch hosil qiling.`), { also: toAdmin(admin, `🔑 Kod ${t}${me ? " · " + me : ""}\n${tag}`) });
  // A question: /savol <text>, or a reply to the bot's payment message
  const rep = m.reply_to_message, onPay = rep && rep.from && rep.from.is_bot && /Deneme sınavı|Chek qabul qilindi|Admin:|Toʻlov topilmadi/.test(rep.text || "");
  const q = /^\/savol\s+([\s\S]+)/i.exec(t);
  if (admin && m.chat.id !== admin && (q || onPay && !t.startsWith("/")))
    return Object.assign(say(m.chat.id, "📨 Savolingiz adminga yuborildi. Javob shu chatga keladi."), { also: toAdmin(admin, `💬 Savol${me ? " · " + me : ""}\n${tag}\n\n${(q ? q[1] : t).slice(0, 1500)}\n\n(Javob berish uchun shu xabarga reply qiling.)`) });
  if (admin && m.chat.id === admin && /^\/admin\b/i.test(t))
    return say(admin, "<b>Toʻlovlarni qabul qilish</b>\n1) «🧾 Chek» xabari keladi — bank ilovasida pul kelganini tekshiring.\n2) turkceyol.web.app/#admin → «Tarif soʻrovlari» → kod boʻyicha Pro yoki Max +30.\n3) «🧾 Chek» xabariga reply: <code>/ok</code> — oʻquvchiga tasdiq; <code>/no sabab</code> — rad; oddiy matn — javob.");
  const r = reply(m.text, new Date(now), m.chat.id);
  if (r.poll) return Object.assign({ method: "sendPoll" }, require("./quiz.js").pollBody(m.chat.id, r.poll));
  const { prem, ...body } = r, out = Object.assign({ method: "sendMessage", chat_id: m.chat.id, parse_mode: "HTML", disable_web_page_preview: true }, body);
  if (prem && admin) { const p = PLANS[prem.plan] || PLANS.pro; out.also = toAdmin(admin, `💎 Yangi soʻrov: kod ${prem.code} · ${p.name} · ${p.price}${me ? " · " + me : ""}\n${tag}\nChek kelishini kuting.`); }
  return out;
}
// Secret for X-Telegram-Bot-Api-Secret-Token, derived from the bot token (no extra secret to keep)
const hookSecret = token => require("crypto").createHash("sha256").update("turkceyol-hook:" + token).digest("hex").slice(0, 48);
// Polling fallback (when no webhook is set): read new messages, answer, confirm with offset
async function run() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) { console.log("TELEGRAM_BOT_TOKEN yoʻq — oʻtkazib yuborildi"); return; }
  const ups = await api(token, "getUpdates", { timeout: 0, limit: 100, allowed_updates: ["message"] });
  let last = 0, answered = 0;
  for (const u of ups) {
    last = Math.max(last, u.update_id);
    try {
      const call = handle(u);
      if (!call) continue;
      const { method, also, ...body } = call;
      await api(token, method, body); answered++;
      for (const x of [].concat(also || [])) { const { method: m2, ...b2 } = x; await api(token, m2, b2).catch(e => console.log(e.message)); }
    } catch (e) { console.log(e.message); }
  }
  // Confirm everything read so far
  if (last) await api(token, "getUpdates", { offset: last + 1, limit: 1, timeout: 0 });
  console.log(`${ups.length} ta yangilanish, ${answered} ta javob`);
}
module.exports = { reply, lookup, handle, hookSecret };
if (require.main === module) {
  if (process.argv[2]) console.log(JSON.stringify(reply(process.argv.slice(2).join(" ")), null, 1));
  else run().catch(e => { console.error(e.message); process.exit(1); });
}
