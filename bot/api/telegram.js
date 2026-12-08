// Vercel serverless function: Telegram webhook for @TurkceYolBot.
// Telegram POSTs every new message here; the answer is returned in the response body ({ method: "sendMessage", ... }),
// so the bot replies instantly and this function never needs the bot token.
// TG_SECRET (set at deploy) must match the X-Telegram-Bot-Api-Secret-Token header — other requests are refused.
// The deploy workflow (.github/workflows/telegram-bot-deploy.yml) copies tools/ and the content files next to this folder.
const { handle } = require("../tools/telegram-bot.js");

module.exports = async (req, res) => {
  if (req.method !== "POST") { res.status(200).send("Türkçe Yoʻl bot ishlayapti"); return; }
  if (!process.env.TG_SECRET || req.headers["x-telegram-bot-api-secret-token"] !== process.env.TG_SECRET) { res.status(401).send("no"); return; }
  let u = req.body;
  if (typeof u === "string") { try { u = JSON.parse(u); } catch (e) { u = null; } }
  let call = null;
  try { call = handle(u); } catch (e) { console.error(e); }
  if (!call) { res.status(200).json({}); return; }
  // A second call (the admin's copy of a receipt or a premium request) goes with the bot token, before the answer
  const { also, ...main } = call;
  // `also` may be one call or a list (a receipt: forwarded, then its summary line), made in order
  if (also && process.env.TG_BOT_TOKEN) for (const x of [].concat(also)) {
    const { method, ...body } = x;
    try { await fetch(`https://api.telegram.org/bot${process.env.TG_BOT_TOKEN}/${method}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }); } catch (e) { console.error(e); }
  }
  res.status(200).json(main);
};
