// Firebase sozlamalari. Firebase konsolida: Project settings → General → Your apps → Web app → "Config".
// Bu qiymatlar maxfiy emas: ular har bir saytda ochiq turadi, xavfsizlikni Firestore qoidalari taʼminlaydi.
// Sozlama boʻsh boʻlsa, sayt roʻyxatdan oʻtishsiz (mehmon rejimida) ishlaydi.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyD418EsdA1wnm0eTrM-PUAj8G_Frz-ICn0",
  authDomain: "t-rk-e.firebaseapp.com",
  projectId: "t-rk-e",
  storageBucket: "t-rk-e.firebasestorage.app",
  messagingSenderId: "614558378510",
  appId: "1:614558378510:web:59588bcf1bb2d9a7846a5f"
};
// Google kirish oynasi sayt bilan bir domenda ochiladigan saytlar (Firebase Hosting'dagi saytlar).
// Shart: Google Cloud → Credentials → Web client → "Authorized redirect URIs" da https://<domen>/__/auth/handler bor boʻlishi.
// Boʻsh boʻlsa, oyna t-rk-e.firebaseapp.com da ochiladi.
window.AUTH_SAME_DOMAIN = [];
// Kunlik eslatmalar (push): Firebase konsoli → Project settings → Cloud Messaging → Web Push certificates → "Key pair".
// Boʻsh boʻlsa, server eslatmalari oʻchiq (oʻrnatilgan ilovada brauzerning oʻz eslatmasi baribir ishlaydi).
window.FCM_VAPID = "";
// Telegram orqali kirish (Mini App ichida): bot serverining funksiyasi (bot/api/tgauth.js, Vercel).
// Boʻsh boʻlsa, Telegram tugmasi koʻrinmaydi.
window.TG_AUTH_URL = "https://turkceyol-bot.vercel.app/api/tgauth";
// Imtihon sinovining AI imtihonchisi (bot/api/ai.js, Vercel + Gemini, kalit GEMINI_API_KEY): yozish va gapirishni
// imtihon mezonlari boʻyicha tekshiradi. Boʻsh boʻlsa, ular saytning oʻz qoidalari bilan baholanadi.
window.AI_URL = "https://turkceyol-bot.vercel.app/api/ai";
// Liga natijalarini server hisoblaydi (tools/league.js, har dushanba; kalit PUSH_SERVICE_ACCOUNT): ilova yangi haftaning
// 36 soatigacha lgres/{uid} ni kutadi, kelmasa oʻzi hisoblaydi. false boʻlsa — darhol oʻzi hisoblaydi.
window.LEAGUE_SERVER = true;
// Telegram: true once the Mini App is set as the bot's Main Mini App in @BotFather — links shared inside Telegram then
// open the app directly (https://t.me/TurkceYolBot?startapp=…); until then they lead to turkceyol.web.app
window.TG_MAIN_APP = false;
/* Namuna:
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "turkce-yol.firebaseapp.com",
  projectId: "turkce-yol",
  storageBucket: "turkce-yol.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef"
};
*/
