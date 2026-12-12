# Türkçe Yoʻl

Sayt: **https://turkceyol.web.app** (yagona manzil).

Oʻzbeklar uchun turk tilini oʻrganish sayti va Android ilovasi: A1–C1 kurs (40 boʻlim, 5 daraja testi), 3000+ soʻz, 134 grammatika mavzusi va 795 qoida mashqi, takrorlash tizimi (SRS), tinglash, gapirish va yozish mashqlari, milliy CEFR (Multilevel) imtihoni formatidagi 20 ta Deneme sınavı va AI imtihonchi. Kurs, lugʻat va mashqlar bepul; Deneme sınavı — Pro va Max tariflarida.

Fayllar: `index.html` (sahifa), `styles.css` (dizayn), `app.js` (dastur), `content.js` (darslar), `grammar.js` (alifbo va grammatika), `grammar-ex.js` (A1–B2 qoidalar mashqlari, qoʻllanma mavzulari boʻyicha), `course.js` (A1–B2 kurs: 32 boʻlim, lugʻat, mashqlar, testlar), `cat.js` (brend mushukcha Pamuk va animatsiyalari), `guide.js` (A1–B2 grammatika qoʻllanmasi, sayt dizaynida), `firestore.rules` (Firestore qoidalari).

Bitta statik sahifa (`index.html`), hech qanday server talab qilmaydi. Telefonga ilova sifatida oʻrnatiladi va internetsiz ham ishlaydi.

## Testlar
`npm test` — sayt sahifalari, mashqlar, 4 qismli daraja testi va maʼlumotlar tekshiruvi (Node + Playwright). Har push'da GitHub Actions'da ham ishlaydi.
