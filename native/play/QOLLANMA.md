# Google Play'ga chiqarish — qadamma-qadam qoʻllanma

Ilova: **Türkçe Yoʻl** · paket `uz.turkceyol.app` · 7-bosqich: yopiq sinov (12 sinovchi, 14 kun) → keyin ommaga chiqarish.

## Hozir nima qilish kerak (0-bosqich, 2026-12)

Maqsad: ilovani Play'da ommaga chiqarish va pullik imtihon qismiga tayyorlanish. Qarorlar: **imtihon (AI tekshiruvi, toʻliq sinovlar) — pullik, kurs — bepul**; yuridik shaxs ochiladi; Hilol edu bilan yozma kelishuv imzolanadi; xizmatlar byudjeti oyiga 20–50 $.

- [ ] **Play Console hisobi** — bugun oching (1-band): 25 $, shaxsni tasdiqlash bir necha kun oladi. Shaxsiy hisobda ommaga chiqishdan oldin 12+ sinovchi 14 kun yopiq sinovda boʻlishi shart.
- [ ] **Ichki sinov** (Testing → Internal testing): AAB ni yuklang, oʻzingizni sinovchi qiling va ilovani Play orqali oʻrnatib, Google bilan kirishni tekshiring (3-band). Ichki sinov Google tekshiruvisiz, darhol ishlaydi.
- [ ] **Sinovchilar** — 12 shart, **20 tasini** yigʻing (baʼzilari chiqib ketadi): oila, doʻstlar, oʻquvchilar, Telegram kanal. Gmail manzillarini toʻplang (6-band, pastdagi xabarlar).
- [ ] **Yopiq sinov** (6-band) → opt-in havolani yuboring. Talab: kamida 12 kishi **14 kun uzluksiz** roʻyxatda boʻlsin. Chiqib ketgan oʻrniga qoʻshilgan yangi sinovchining 14 kuni noldan boshlanadi — shuning uchun boshidanoq 20 ta yigʻing va sinovchilar sonini Console'da kuzating.
- [ ] **Bir vaqtda — YaTT yoki MChJ** oching: Payme/Click (sayt) va Google Play toʻlov hisobi (ilova ichidagi xaridlar) faqat shu bilan ulanadi. Play'da «Payments profile» ni shu nomga oʻtkazasiz.
- [ ] **Bir vaqtda — Hilol edu bilan yozma kelishuv** (huquqshunos bilan) — biletlar va yozuvlardan foydalanish huquqi uchun.
- [ ] **Premium (2026-12-08):** Firebase konsolida `firestore.rules` ni **Publish** qiling (`prem`, `premreq` boʻlimlari); GitHub secret'lar **`PAY_CARD`** (karta raqami), **`PAY_NAME`** (karta egasi), **`TELEGRAM_ADMIN_ID`**; keyin Actions → «Telegram bot (Vercel)» → Run workflow. Saytda oʻzingiz sinab koʻring: toʻlov kodi → bot → chek → #admin → «+30 kun».
- [ ] **Play Billing (9-band)** — YaTT va Play «Payments profile» tayyor boʻlgach: ilova ichida premiumni Google Play orqali sotish (Claude ulaydi). Ungacha ilovada tashqi toʻlov havolasi koʻrsatilmaydi (Play siyosati).
- [ ] **14 kundan keyin** — ommaga chiqarish arizasi (7-band).

## 0. Nima tayyor

| Nima | Qayerda |
|---|---|
| AAB (Play'ga yuklanadigan fayl) | https://github.com/InomjonWolves/T-rk-e/releases/download/ilova-latest/turkce-yol-ilova.aab |
| APK (telefonda sinash uchun) | https://github.com/InomjonWolves/T-rk-e/releases/download/ilova-latest/turkce-yol-ilova.apk |
| 8 ta skrinshot (1080×1920) | repo: `native/play/screenshots/` |
| Banner 1024×500 | `native/play/feature-1024x500.jpg` |
| Belgi 512×512 | `native/play/icon-512.png` |
| Doʻkon matnlari | `native/play/listing.json` (pastda ham bor) |
| Maxfiylik siyosati | https://turkceyol.web.app/privacy.html |
| Hisobni oʻchirish sahifasi | https://turkceyol.web.app/hisob-ochirish.html |

Rasmlarni yuklab olish: GitHub'da faylni oching → «Download raw file». Har yangi AAB GitHub Actions'da avtomatik yigʻiladi, versiya raqami oʻzi oshadi.

## 1. Play Console hisobi

1. https://play.google.com/console → Google hisobingiz bilan kiring → **Shaxsiy (Personal)** hisob → bir martalik **25 $** toʻlov.
2. Shaxsingizni tasdiqlang (pasport yoki ID karta) va telefon raqamingizni tasdiqlang. Bu bir necha kun olishi mumkin.
3. Shaxsiy hisoblar uchun qoida: ilovani ommaga chiqarishdan oldin **kamida 12 sinovchi 14 kun uzluksiz** yopiq sinovda boʻlishi shart.

## 2. Ilova yaratish

**Create app** →
- App name: `Türkçe Yoʻl — turk tili, CEFR`
- Default language: **Uzbek – oʻzbek (uz)**
- App or game: **App** · Free or paid: **Free**
- Ikkala bayonotga belgi qoʻying → **Create app**.

## 3. Muhim: Google bilan kirish Play nusxasida ham ishlashi uchun

Play ilovani oʻzining **ilova imzolash kaliti** bilan qayta imzolaydi. Shuning uchun birinchi AAB yuklangandan keyin:

1. Play Console → **Test and release → Setup → App integrity → App signing** → «App signing key certificate» dagi **SHA-1** va **SHA-256** ni nusxalang.
2. Firebase Console → loyiha `t-rk-e` → ⚙ Project settings → Your apps → Android `uz.turkceyol.app` → **Add fingerprint** → ikkalasini qoʻshing.
3. Shu sahifadan yangi **google-services.json** ni yuklab oling → GitHub → Settings → Secrets → Actions → **`GOOGLE_SERVICES_JSON`** ni yangi fayl matni bilan almashtiring.
4. GitHub → Actions → «Ilova (Capacitor)» → **Run workflow** → yangi AAB ni Play'ga yuklang.

Busiz Play'dan oʻrnatilgan ilovada «Google bilan kirish» xato beradi (APK dan oʻrnatilganda esa ishlaydi).

## 4. App content (Policy → App content)

**Privacy policy:** `https://turkceyol.web.app/privacy.html`

**App access:** «All or some functionality is restricted» → **Add instructions**: ilova faqat hisob bilan ochiladi (2026-12-08 dan hisobsiz rejim yoʻq). Tekshiruvchi uchun sinov hisobi: Firebase konsolida (Authentication → Users → Add user) pochta va parol bilan hisob yarating, pochtasini tasdiqlang, va shu yerga yozing — ilovada kirish ekranidagi «Pochta bilan kirish» orqali kiriladi. Izoh: «Sign in: tap "Pochta bilan kirish" (e-mail sign-in) and use the credentials above».

**Ads:** **No, my app does not contain ads**.

**Content rating** (anketa) → Category: **Reference, News, or Educational**:
- Zoʻravonlik, qoʻrqinchli mazmun, jinsiy mazmun, soʻkinish, giyohvand moddalar, qimor — **No**.
- Users can interact or exchange content: **Yes** (reytingda ism va profil rasmi koʻrinadi; chat yoʻq).
- Shares user location: **No** · Digital purchases: **No** (Play Billing ulanguncha; ulangach — **Yes**).

**Target audience:** **13–15, 16–17, 18 va undan katta** (13 yoshdan kichiklarni belgilamang — aks holda «Families» qoʻshimcha talablari qoʻshiladi).

**News app:** No · **Government app:** No · **Financial features:** None · **Health:** None.

**Advertising ID:** «Does your app use advertising ID?» → **No**.

### Data safety

- Does your app collect or share any of the required user data types? → **Yes**
- Is all of the user data collected by your app encrypted in transit? → **Yes**
- Do you provide a way for users to request that their data is deleted? → **Yes** · URL: `https://turkceyol.web.app/hisob-ochirish.html`

| Maʼlumot turi | Collected | Shared | Ixtiyoriymi | Maqsad |
|---|---|---|---|---|
| Personal info → **Name** | Ha | Yoʻq | Yoʻq (kirish uchun kerak) | App functionality, Account management |
| Personal info → **Email address** | Ha | Yoʻq | Ha | App functionality, Account management |
| Personal info → **User IDs** | Ha | Yoʻq | Ha | App functionality, Account management |
| Photos and videos → **Photos** (profil rasmi; imtihonda qoʻlyozma sahifa rasmi — AI tekshiruviga, saqlanmaydi) | Ha | **Ha** — Google Gemini API (faqat AI tekshiruvini tanlaganda) | Ha | App functionality |
| Audio → **Voice or sound recordings** (imtihondagi gapirish javobi — faqat AI tekshiruvini tanlaganda; saqlanmaydi, «processed ephemerally») | Ha | **Ha** — Google Gemini API | Ha | App functionality |
| App activity → **App interactions** (natijalar, XP, mashqlar) | Ha | Yoʻq | Ha | App functionality, Analytics |
| App activity → **Other user-generated content** (tarjimonga yozilgan matn; imtihonda yozilgan matn — AI tekshiruviga) | Ha | **Ha** — tarjima xizmati MyMemory va Google Gemini API, vaqtincha | Ha | App functionality |
| Financial info → **Purchase history** (premium qachongacha faol; toʻlov soʻrovi — kod, ism, pochta; karta maʼlumoti yigʻilmaydi) | Ha | Yoʻq | Ha (faqat premium olganda) | App functionality, Account management |
| App info and performance → **Crash logs** (anonim xato hisoboti: xato matni, fayl, versiya — hisob identifikatorisiz) | Ha | Yoʻq | Ha (anonim statistika bilan oʻchadi) | App functionality, Analytics |

Audio: mashqlarda nutqni telefonning oʻz xizmati matnga aylantiradi; ovoz faqat imtihon sinovida AI imtihonchi tanlanganda yuboriladi (yuqoridagi «Voice or sound recordings» qatori). Joylashuv, kontaktlar, qurilma identifikatori — yigʻilmaydi. (Xato hisobotlari — yuqoridagi «Crash logs» qatori.)

## 5. Doʻkon sahifasi (Grow → Store presence → Main store listing)

- **App name:** `Türkçe Yoʻl — turk tili, CEFR`
- **Short description:** `Turk tili CEFR imtihoniga tayyorlov: AI imtihonchi, deneme sinov va bepul kurs`
- **Full description:** `native/play/listing.json` dagi `full` matni (pastda ham).
- **App icon:** `icon-512.png` · **Feature graphic:** `feature-1024x500.jpg` · **Phone screenshots:** 8 ta rasm, tartib bilan (01 … 08).
- **Category:** Education · **Tags:** Language learning, Education.
- **Contact details:** email (Play Console hisobingizniki yoki alohida), Website: `https://turkceyol.web.app`.

<details><summary>Full description (nusxalash uchun)</summary>

```
Türkçe Yoʻl — oʻzbek tilida soʻzlashuvchilar uchun turk tili CEFR imtihoniga tayyorlov va A1 dan C1 gacha toʻliq kurs. Har bir qoida oʻzbekcha tushuntirilgan, har bir soʻz va gap ovozli.

IMTIHON FORMATIDAGI DENEME SINAVI
• 4 boʻlim: Dinleme, Okuma, Yazma va Konuşma — imtihondagidek vaqt va qatʼiy tartib bilan
• 0–75 ballik natija va taxminiy daraja: B1, B2 yoki C1
• har bir savolga izoh, xato javoblar ustida alohida mashq
• natijalar tarixi: har urinishda qancha oʻsganingiz koʻrinadi

AI IMTIHONCHI
• yozgan xat va inshoingizni imtihon mezonlari boʻyicha baholaydi: topshiriqni bajarish, bogʻlanish, lugʻat boyligi, grammatika
• har bir xatoni tuzatib, sababini oʻzbekcha tushuntiradi
• qogʻozga qoʻlda yozdingizmi? Rasmga olib yuklang — matnni oʻzi oʻqiydi
• gapirish javobingizni tinglab, ravonlik, talaffuz va grammatikani baholaydi
AI tekshiruvi uchun hisobga kirish va internet kerak. Ball taxminiy: haqiqiy imtihonda imtihonchilar baholaydi.

BEPUL KURS: A1 → C1
• 40 boʻlim va 5 ta daraja testi — oʻrganish yoʻli boʻylab qadamma-qadam
• har boʻlimda lugʻat, grammatika, dialog, oʻqish matni va mashqlar
• darajani aniqlash testi: turkchani biroz bilsangiz, mos joydan boshlaysiz

GRAMMATIKA VA LUGʻAT
• 134 grammatika mavzusi oʻzbekcha tushuntirish va misollar bilan, 795 ta qoida mashqi
• 3000 dan ortiq soʻz, 75 ta mavzuli toʻplam (uy, ish, sayohat, sogʻliq…)
• aqlli takrorlash: soʻzlar unutilay deganda yana qaytadi
• soʻz tahlili: matndagi istalgan soʻzni bosing — oʻzagi, tarjimasi va har bir qoʻshimchasi oʻzbekcha muqobili bilan chiqadi

TOʻRT KOʻNIKMA
• Oʻqish — 15 ta oʻqish matni va 12 ta interaktiv hikoya
• Tinglash — barcha matnlar tabiiy turkcha ovozda, dialog va hikoyalarda qahramonlar turli ovozda
• Yozish — yozganingizni ilova tekshiradi: notoʻgʻri qoʻshimchani qoida nomi bilan koʻrsatadi
• Gapirish — talaffuz mashqi: gapiring, telefon tanib, xatoli harflarni koʻrsatadi

KUNIGA 10 DAQIQA
Pamuk mushugi har kuni qisqa reja tuzib beradi. Lenta — ijtimoiy tarmoqdagidek varaqlab, soʻz va qoidalarni oʻrganing. Seriya, XP, 7 ta liga, doʻstlar bilan reyting va 85 ta yutuq oʻrganishni oʻyindek qiziqarli qiladi. Kunlik eslatma va bosh ekran vidjeti ham bor.

OʻQITUVCHILAR UCHUN
Guruh yarating, oʻquvchilarni havola bilan taklif qiling, topshiriq bering va natijalarni Excel faylida yuklab oling.

BIR BOSISHDA KIRISH
Google hisobingiz bilan bir bosishda kirasiz — natijangiz hisobingizda saqlanadi va istalgan qurilmada (telefon, kompyuter, Telegram) davom etadi.

Kurs, lugʻat va mashqlar bepul, reklama yoʻq. Saytimiz: turkceyol.web.app, Telegram kanalimiz: @turkceyoluz.
```

</details>

## 6. Yopiq sinov (Test and release → Testing → Closed testing)

1. **Create track** (yoki tayyor «Closed testing – Alpha») → **Countries/regions**: Uzbekistan (+ Turkiya, Qozogʻiston va h.k. — xohishingizga koʻra).
2. **Testers** → **Create email list** → nomi `Sinovchilar` → kamida **12–15 ta Gmail** manzil (ishonchli odamlar: oʻzingiz, oila, doʻstlar, oʻquvchilar). Zaxira uchun 15–20 ta yaxshi.
3. **Create new release** → AAB ni yuklang → Release name avtomatik → Release notes:
   ```
   <uz>
   Yangi: «Imtihon yoʻli» — Deneme sınavining har bir qismi uchun 17 ta bepul dars va imtihon lugʻati. Deneme sınavı — 4 boʻlimli imtihon sinovi (tinglash 40 daqiqa, keyingi boʻlimlar oʻzi boshlanadi), 0–75 ballik natija, AI imtihonchi. Google yoki Telegram bilan bir bosishda kirish. Xato yoki taklif boʻlsa, sinovchilar guruhiga yozing.
   </uz>
   ```
4. **Review release** → **Start rollout to Closed testing**. Google tekshiruvi odatda 1–3 kun.
5. Testers sahifasidagi **opt-in havolani** (Join on the web) sinovchilarga yuboring. Har biri: havolani ochadi → «Become a tester» → Play Market'dan ilovani oʻrnatadi.
6. **14 kun** davomida sinovchilar ilovani oʻchirmasin (har kuni ochib, ozgina mashq qilishsa, yanada yaxshi).

### Sinovchilarga xabar (shaxsiy, Telegram uchun)

```
Assalomu alaykum! Türkçe Yoʻl ilovasi Google Play'ga chiqyapti 🎉
Sinovchi boʻlib yordam bera olasizmi? 14 kun davomida ilovani telefoningizda saqlab tursangiz kifoya.

1) Shu havolani oching va «Become a tester» ni bosing: <OPT-IN HAVOLA>
2) Keyin Play Market'dan «Türkçe Yoʻl» ni oʻrnating
3) Kuniga 5 daqiqa mashq qilsangiz — ajoyib! Xato koʻrsangiz, menga yozing.

Rahmat! 🐱
```

### Kanal uchun post (@turkceyoluz)

```
🧪 Türkçe Yoʻl ilovasiga sinovchilar kerak!

Ilova Google Play'ga chiqyapti. Unda yangi imkoniyat bor: Deneme sınavı — 4 boʻlimli imtihon sinovi va AI imtihonchi, u yozgan xatingizni imtihon mezonlari boʻyicha baholab, xatolaringizni oʻzbekcha tushuntiradi.

Sinovchi boʻlish uchun:
1) Gmail manzilingizni @<SIZNING TELEGRAMINGIZ> ga yozing
2) Biz yuborgan havola orqali «Become a tester» ni bosing
3) Play Market'dan ilovani oʻrnating va 14 kun oʻchirmang

Sinovchilar birinchi boʻlib yangi imkoniyatlarni koʻradi. Rahmat! 🐱
```

Sinovchi Gmail manzili yopiq sinov roʻyxatida boʻlishi shart — opt-in havola roʻyxatda yoʻq hisobga ishlamaydi. Manzillarni yigʻib, Testers → roʻyxatga qoʻshing, keyin havolani yuboring.

## 7. 14 kundan keyin — ommaga chiqarish

Dashboard → **Apply for production** → anketa. Javob namunalari:
- *How did you recruit testers?* — Oila, doʻstlar, oʻquvchilar va Telegram kanalimiz (@turkceyoluz) obunachilari.
- *How easy was it to recruit?* — Oson.
- *Describe the engagement* — Sinovchilar har kuni darslar, talaffuz va tinglash mashqlarini bajarishdi.
- *Feedback and changes* — Sinov davomida tuzatilgan narsalarni yozing (masalan, audio, eslatma, ekranlar). Claude'ga sinovchilar fikrini yuborsangiz, tuzatib, roʻyxatini tayyorlab beradi.
- *Is your app ready for production?* — Yes.

Tasdiqlangach: **Production → Create new release** → oxirgi AAB → bosqichma-bosqich chiqarish (masalan, 20% → 100%).

## 9. Premium ilova ichida — Google Play Billing (keyingi texnik qadam)

Play qoidasi: ilova ichida raqamli xizmat (premium) faqat **Google Play Billing** orqali sotiladi; tashqi toʻlovga (karta, Telegram) yoʻnaltirish taqiqlanadi. Shuning uchun ilovada hozir toʻlov havolasi yoʻq — saytda olingan premium ilovada ham ishlaydi.

1. **Siz:** YaTT/MChJ → Play Console → **Settings → Payments profile** (bank hisobi) → **Monetize → Products → Subscriptions** → `premium_month`, narx 39 000 UZS (Pro) va 89 000 UZS (Max), muddat 1 oy.
2. **Claude:** Capacitor xarid plagini + «Google Play orqali sotib olish» tugmasi; server (Vercel) xaridni Google Play Developer API orqali tekshirib `prem/{uid}` ga yozadi (xizmat hisobiga Play Console'da ruxsat kerak).
3. Data safety → «Purchase history» qatori allaqachon bor; Content rating → Digital purchases: **Yes**.

## 8. Keyingi yangilanishlar

`main` ga har oʻzgarishda yangi AAB avtomatik yigʻiladi (versiya raqami oʻzi oshadi): Releases → `ilova-latest` → `turkce-yol-ilova.aab` → Play Console'da yangi release.
