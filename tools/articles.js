// SEO articles for maqola/ (tools/seo.js builds the pages). Written with the plain apostrophe (o'rganish),
// the way people type their searches. Blocks: { h: heading, p: [paragraphs], list: [items], pairs: [[tr, uz]], cta: [text, app hash] }.
// Two articles are built from the content itself: the alphabet (LETTERS) and the 100 words (UNITS) — see seo.js.
module.exports = [
  {
    id: "turk-tilini-organish",
    title: "Turk tilini noldan o'rganish: 10 ta amaliy maslahat",
    desc: "Turk tilini noldan qanday o'rganish kerak? O'zbek tilida so'zlashuvchilar uchun 10 ta amaliy maslahat: alifbo, so'z yodlash, grammatika, tinglash va gapirish.",
    lead: "O'zbek va turk tillari qarindosh — bu sizga katta ustunlik beradi. Quyidagi 10 ta maslahat bilan har kuni 10–15 daqiqa shug'ullanib, bir necha oyda oddiy suhbat qura olasiz.",
    blocks: [
      { h: "1. Alifbo va talaffuzdan boshlang", p: ["Turk alifbosi lotin yozuvida, 29 ta harfdan iborat. Ko'p harflar o'zbekchadagidek o'qiladi, lekin C (j), Ç (ch), Ş (sh), Ğ (yumshoq g'), I (y) va Ö, Ü harflariga e'tibor bering. Turkchada so'zlar qanday yozilsa, shunday o'qiladi."], cta: ["Turk alifbosi va talaffuz", "maqola/turk-alifbosi.html"] },
      { h: "2. Har kuni oz-ozdan, lekin to'xtamasdan", p: ["Haftada bir marta 2 soat o'qishdan ko'ra har kuni 10 daqiqa o'qish samaraliroq. Miya takrorlanib turgan narsani eslab qoladi. Ketma-ket kunlar (streak) sonini kuzatish odat hosil qilishga yordam beradi."] },
      { h: "3. So'zlarni oraliqli takrorlash bilan yodlang", p: ["Yangi so'zni bir kunda o'n marta takrorlash o'rniga, uni 1, 3, 7 kundan keyin qayta ko'ring. Bu usul (spaced repetition) so'zlarni uzoq muddatli xotiraga o'tkazadi. Avval eng ko'p ishlatiladigan 500–1000 so'zni o'rganing."], cta: ["Eng ko'p ishlatiladigan 100 so'z", "maqola/100-soz.html"] },
      { h: "4. O'xshash so'zlardan foydalaning", p: ["Kitap — kitob, kalem — qalam, su — suv, göz — ko'z, baş — bosh. Turkchada yuzlab so'z o'zbekchaga o'xshaydi va ularni darhol eslab qolasiz. Lekin \"soxta do'stlar\"ga ehtiyot bo'ling: masalan, turkcha pul — pochta markasi (pul esa para), hayır — yo'q."], cta: ["Turk va o'zbek tillari: o'xshashliklar va farqlar", "maqola/turk-va-ozbek.html"] },
      { h: "5. Grammatikani qo'shimchalar orqali tushuning", p: ["Turk tili ham o'zbek tili kabi agglyutinativ til: so'zga qo'shimchalar ketma-ket qo'shiladi. Ev-ler-imiz-de — uylarimizda. Unli uyg'unligi (ünlü uyumu) qoidasini erta o'rganing: qo'shimchalar so'zdagi oxirgi unliga qarab o'zgaradi."], cta: ["Turk tili grammatikasi", "qoida/"] },
      { h: "6. Har kuni tinglang", p: ["Qisqa dialoglar, qo'shiqlar va seriallar quloqni turkcha nutqqa o'rgatadi. Avval matn bilan, keyin matnsiz tinglang. Sekin tezlikdan boshlab, asta-sekin odatiy tezlikka o'ting."] },
      { h: "7. Ovoz chiqarib gapiring", p: ["Faqat o'qish bilan gapirishni o'rganib bo'lmaydi. Har bir yangi gapni ovoz chiqarib takrorlang, o'zingizni yozib eshiting. Talaffuz mashqlari xatolaringizni darhol ko'rsatadi."] },
      { h: "8. Kichik matnlar yozing", p: ["Har kuni 3–5 gap yozing: kuningiz, oilangiz, rejalaringiz haqida. Yozish grammatikani mustahkamlaydi va yangi so'zlarni faol lug'atga o'tkazadi."] },
      { h: "9. Darajangizni biling", p: ["A1 (boshlang'ich) dan C1 (ilg'or) gacha bo'lgan darajalar o'qish, tinglash, yozish va gapirish bo'yicha aniq maqsad beradi. Darajangizni aniqlab, aynan o'sha joydan boshlang."], cta: ["Turk tili darajalari A1–B2", "maqola/darajalar.html"] },
      { h: "10. Birga o'rganing", p: ["Do'stlar yoki guruh bilan o'rganish motivatsiyani oshiradi. Haftalik reyting, kunlik vazifalar va kichik musobaqalar odatni saqlashga yordam beradi."] }
    ]
  },
  {
    id: "salomlashish",
    title: "Turkcha salomlashish va kundalik iboralar (tarjimasi bilan)",
    desc: "Turkcha salomlashish, xayrlashish, minnatdorchilik va kundalik iboralar o'zbekcha tarjimasi bilan: Merhaba, Günaydın, Teşekkürler, Kolay gelsin va boshqalar.",
    lead: "Turkiyaga safar yoki turk do'stlar bilan suhbat uchun eng kerakli iboralar. Har birini ovoz chiqarib takrorlang — ilovada talaffuzini eshitishingiz mumkin.",
    blocks: [
      { h: "Salomlashish", pairs: [["Merhaba", "Salom"], ["Selam", "Salom (do'stlar orasida)"], ["Günaydın", "Xayrli tong"], ["İyi günler", "Xayrli kun"], ["İyi akşamlar", "Xayrli kech"], ["Hoş geldiniz", "Xush kelibsiz"], ["Hoş bulduk", "Xush ko'rdik (javob)"]] },
      { h: "Hol-ahvol so'rash", pairs: [["Nasılsınız?", "Qalaysiz?"], ["Nasılsın?", "Qalaysan?"], ["İyiyim, teşekkür ederim.", "Yaxshiman, rahmat."], ["Siz nasılsınız?", "O'zingiz qalaysiz?"], ["Ne var ne yok?", "Nima gaplar?"], ["Fena değil.", "Yomon emas."]] },
      { h: "Tanishish", pairs: [["Adınız ne?", "Ismingiz nima?"], ["Benim adım Aziz.", "Mening ismim Aziz."], ["Nerelisiniz?", "Qayerliksiz?"], ["Özbekistanlıyım.", "O'zbekistonlikman."], ["Memnun oldum.", "Tanishganimdan xursandman."]] },
      { h: "Minnatdorchilik va uzr", pairs: [["Teşekkürler / Teşekkür ederim", "Rahmat"], ["Çok sağ olun", "Katta rahmat"], ["Rica ederim", "Arzimaydi"], ["Özür dilerim", "Kechirasiz (uzr so'rash)"], ["Affedersiniz", "Kechirasiz (murojaat)"], ["Önemli değil", "Hech qisi yo'q"]] },
      { h: "Xayrlashish", pairs: [["Hoşça kalın", "Xayr, sog' bo'ling (ketayotgan kishi aytadi)"], ["Güle güle", "Yaxshi boring (qolayotgan kishi aytadi)"], ["Görüşürüz", "Ko'rishguncha"], ["İyi geceler", "Xayrli tun"], ["Kendine iyi bak", "O'zingni ehtiyot qil"]] },
      { h: "Turkchaga xos iboralar", p: ["Bu iboralar so'zma-so'z tarjima qilinmaydi, lekin kundalik hayotda juda ko'p ishlatiladi."], pairs: [["Kolay gelsin", "Ishingizga omad (ishlayotgan odamga)"], ["Afiyet olsun", "Yoqimli ishtaha"], ["Geçmiş olsun", "Tezroq sog'ayib keting"], ["Elinize sağlık", "Qo'lingiz dard ko'rmasin (taom uchun)"], ["İyi şanslar", "Omad tilayman"], ["Hayırlı olsun", "Muborak bo'lsin"]], cta: ["Salomlashish darsini ilovada o'tish", "#lesson-1"] }
    ]
  },
  {
    id: "turk-va-ozbek",
    title: "Turk va o'zbek tillari: o'xshashliklar va farqlar",
    desc: "Turk va o'zbek tillari qanchalik o'xshash? Umumiy so'zlar, grammatika, unli uyg'unligi va o'zbeklar turk tilini o'rganishda e'tibor beradigan farqlar.",
    lead: "Ikkala til ham turkiy tillar oilasiga kiradi. Shuning uchun o'zbek tilida so'zlashuvchi uchun turk tili boshqa ko'plab tillardan ancha oson. Lekin o'xshashlik ba'zan chalg'itadi ham.",
    blocks: [
      { h: "Umumiy so'zlar", p: ["Yuzlab asosiy so'zlar bir xil yoki juda yaqin:"], pairs: [["su", "suv"], ["göz", "ko'z"], ["baş", "bosh"], ["taş", "tosh"], ["kitap", "kitob"], ["kalem", "qalam"], ["yol", "yo'l"], ["gün", "kun"], ["at", "ot"], ["bal", "bol, asal"]] },
      { h: "Grammatikadagi o'xshashlik", p: ["Ikkala tilda ham qo'shimchalar so'z oxiriga qo'shiladi, egalik qo'shimchalari (kitabım — kitobim), kelishiklar (eve — uyga, evde — uyda, evden — uydan) va fe'l zamonlari mantiqan o'xshash. Gap tartibi ham bir xil: ega — to'ldiruvchi — kesim. Ben kitap okuyorum — Men kitob o'qiyapman."] },
      { h: "Asosiy farq: unli uyg'unligi", p: ["Turkchada qo'shimcha unlisi so'zning oxirgi unlisiga moslashadi: ev-ler (uylar), lekin kitap-lar (kitoblar); ev-de, lekin okul-da. O'zbek tilida bu qoida deyarli saqlanmagan, shuning uchun o'zbeklar uchun eng muhim mashq — shu."] },
      { h: "Talaffuz va yozuv", p: ["Turk yozuvida Ç (ch), Ş (sh), Ğ (yumshoq g'), Ö, Ü, I (y) kabi harflar bor. C harfi \"j\" deb o'qiladi: cami — jome', cep — cho'ntak. Turkchada \"x\" va \"q\" tovushlari yo'q: xalq — halk, qalam — kalem."] },
      { h: "Soxta do'stlar", p: ["Ba'zi so'zlar bir xil ko'rinadi, lekin ma'nosi boshqa. Ularni alohida o'rganing:"], pairs: [["pul", "pochta markasi (pul — para)"], ["hayır", "yo'q (xayr emas)"], ["bekâr", "bo'ydoq, turmush qurmagan (bekor emas)"], ["çalmak", "o'g'irlamoq; cholg'u chalmoq"], ["kızmak", "jahli chiqmoq (kız — qiz)"], ["yemek", "ovqat; yemoq"]] },
      { h: "Xulosa", p: ["O'xshashliklardan foydalaning, lekin farqlarni tizimli o'rganing: unli uyg'unligi, turkcha harflar va soxta do'stlar. Shunda turk tilini juda tez o'zlashtirasiz."], cta: ["Turk tili kursini boshlash", "#course"] }
    ]
  },
  {
    id: "darajalar",
    title: "Turk tili darajalari A1, A2, B1, B2, C1: qaysi darajadasiz?",
    desc: "Turk tili darajalari A1, A2, B1, B2 va C1 nimani anglatadi? Har darajada nimani bila olishingiz kerak va darajangizni 5 daqiqada qanday aniqlash mumkin.",
    lead: "Til darajalari Yevropa umumiy tizimi (CEFR) asosida belgilanadi. Ular o'qish, tinglash, yozish va gapirish ko'nikmalarini o'lchaydi.",
    blocks: [
      { h: "A1 — boshlang'ich", list: ["O'zingizni tanishtirasiz, oddiy savollar berasiz va javob berasiz", "Raqamlar, vaqt, oila, ovqat, xarid haqida oddiy gaplar", "Taxminan 500–700 so'z", "Hozirgi zamon (-yor), egalik, asosiy kelishiklar"] },
      { h: "A2 — elementar", list: ["Kundalik vaziyatlar: do'konda, shifokorda, transportda", "O'tgan va kelasi zamon haqida gapirish", "Qisqa xat va xabarlar yozish", "Taxminan 1200–1500 so'z"] },
      { h: "B1 — o'rta", list: ["Ish, o'qish, sayohat haqida erkin suhbat", "Fikringizni sabablari bilan tushuntirish", "Gazeta maqolalarining asosiy mazmunini tushunish", "Taxminan 2500–3000 so'z, murakkab gaplar"] },
      { h: "B2 — o'rta-yuqori", list: ["Ijtimoiy mavzularda munozara", "Film va yangiliklarni ko'p qismini tushunish", "Rasmiy xat va insho yozish", "Ish va o'qish uchun yetarli daraja"] },
      { h: "C1 — ilg'or", list: ["Uzun va murakkab matnlarni, yashirin ma'nolarni tushunish", "Akademik va rasmiy uslubda dalilli insho yozish", "Tayyorgarliksiz ravon va aniq gapirish", "Universitet va kasbiy imtihonlarga tayyor daraja"] },
      { h: "Darajangizni qanday aniqlash mumkin?", p: ["Qisqa test o'qish, tinglash, yozish va gapirish bo'yicha savollar beradi va qaysi darajadan boshlash kerakligini ko'rsatadi. Har daraja oxirida 4 qismli test bilan natijangizni tasdiqlashingiz mumkin."], cta: ["Darajani aniqlash testi (5 daqiqa)", "#placement"] }
    ]
  },
  {
    id: "turk-tili-sertifikat",
    title: "Turk tili milliy sertifikati (CEFR Multilevel): tuzilishi, ballar va imtiyozlar",
    desc: "Turk tili bo'yicha milliy CEFR (Multilevel) sertifikati: 4 bo'lim, vaqt, 0–75 ball, B1, B2, C1 chegaralari, oliygohga kirish va ish uchun imtiyozlar, ro'yxatdan o'tish va tayyorlanish.",
    lead: "O'zbekistonda turk tilini bilish darajasi milliy CEFR (Multilevel) imtihoni bilan tasdiqlanadi. Sertifikat oliygohga kirishda, magistraturada va ishda imtiyoz beradi. Quyida imtihon tuzilishi, baholash va tayyorlanish tartibi qisqa yozilgan.",
    blocks: [
      { h: "Imtihon nima?", p: ["Milliy sertifikat imtihonini Bilim va malakalarni baholash agentligi o'tkazadi. Imtihon CEFR (Yevropa umumiy tizimi) asosida bo'lib, bitta imtihon B1, B2 yoki C1 darajasini beradi: alohida \"B2 imtihoni\" yo'q, darajani to'plagan balingiz belgilaydi."] },
      { h: "Imtihon tuzilishi", list: ["Tinglab tushunish — 35 savol, 45 daqiqa", "O'qib tushunish — 35 savol, 60 daqiqa", "Yozish — 60 daqiqa: qisqa va uzunroq xat hamda insho", "Gapirish — 3 qism, taxminan 13–15 daqiqa"] },
      { h: "Baholash: 0–75 ball", p: ["Har bir bo'lim 0 dan 75 gacha baholanadi, umumiy daraja to'rt bo'lim balining o'rtachasi bilan aniqlanadi."], list: ["C1 — 65–75 ball", "B2 — 51–64 ball", "B1 — 38–50 ball", "38 balldan past — sertifikat berilmaydi"] },
      { h: "Sertifikat nima beradi?", p: ["2026 yil holatiga ko'ra rasmiy manbalarda quyidagi imtiyozlar ko'rsatilgan. Qoidalar o'zgarib turadi, shuning uchun hujjat topshirishdan oldin rasmiy saytlardan tekshiring."], list: ["Oliygohga kirish: chet tili fan bo'lgan yo'nalishlarda B2 va undan yuqori sertifikat chet tilidan eng yuqori ballga, B1 esa 75 foiziga teng", "Magistratura: ko'p yo'nalishlarda B1, B2 yoki C1 sertifikati talab qilinadi, turk tili ham qabul qilinadi", "Maktab: B1 va undan yuqori sertifikat yakuniy attestatsiyada \"5\" baho sifatida hisoblanadi", "O'qituvchilar: B2 yoki C1 sertifikati uchun oylik ustama to'lanadi (milliy sertifikat uchun 2025 yildan 20 foiz)", "Ish: Turkiya kapitali ishtirokidagi korxonalar va xalqaro tashkilotlarda turk tilini bilish ustunlik beradi"] },
      { h: "Ro'yxatdan o'tish", p: ["Imtihon deyarli har oy o'tkaziladi. Ro'yxatdan o'tish Yagona interaktiv davlat xizmatlari portali orqali, imtihondan kamida 12 kun oldin yopiladi, bir oyda faqat bitta til topshirish mumkin. Imtihon to'lovi pullik, joriy narx va sanalarni ro'yxatdan o'tishda tekshiring."] },
      { h: "Qanday tayyorlanish kerak?", list: ["Avval darajangizni aniqlang: qaysi bo'limdan boshlashni bilasiz", "Kursni darajangizdan boshlab o'ting va har kuni 4 ko'nikmani mashq qiling", "Imtihondan 4–6 hafta oldin haqiqiy vaqt bilan to'liq sinov topshiring", "Yozish va gapirishda xatolaringiz ustida ishlang: ular ko'pincha balni eng ko'p tushiradi", "Imtihon kunigacha har hafta kamida bitta to'liq sinov topshiring va ballingizni kuzating"], cta: ["Darajani aniqlash testi (5 daqiqa)", "#placement"] },
      { h: "Deneme sınavı — imtihon formatidagi sinov", p: ["Türkçe Yoʻl ilovasida imtihon tartibidagi 20 ta sinov (Deneme sınavı) bor: haqiqiy vaqt, 4 bo'lim, 0–75 ball va daraja. Yozish va gapirish javoblaringizni AI imtihonchi CEFR mezonlari bo'yicha baholaydi. Kurs, lug'at va mashqlar bepul."], cta: ["Deneme sınavını ochish", "#mock"] }
    ],
    faq: [
      ["Turk tili sertifikati qancha muddat amal qiladi?", "Milliy sertifikat odatda berilgan kundan boshlab uch yil amal qiladi. Imtiyozdan foydalanishdan oldin muddatini tekshiring."],
      ["B2 olish uchun nechta ball kerak?", "To'rt bo'lim balining o'rtachasi 51 dan 64 gacha bo'lsa B2, 65 va undan yuqori bo'lsa C1 beriladi."],
      ["Qaysi bo'lim eng qiyin?", "Ko'pchilik uchun yozish va gapirish: ularda grammatika, so'z boyligi, mantiqiy tuzilish va ravonlik birga baholanadi. Shuning uchun ularni oldindan baholatib mashq qilish foydali."],
      ["Sertifikatga necha oyda tayyorlanish mumkin?", "Bu boshlang'ich darajangizga bog'liq. A2 dan B2 gacha har kuni 1–2 soat shug'ullangan o'quvchi taxminan 4–6 oyda tayyor bo'ladi."]
    ]
  },
  {
    id: "nega-turk-tili",
    title: "Nega turk tilini o'rganish kerak? O'zbekistonda turk tili nima beradi",
    desc: "O'zbekistonda turk tilini nima uchun o'rganishadi: milliy sertifikat imtiyozlari, Turkiya kompaniyalarida ish, Turkiyada o'qish, savdo va sayohat. O'zbeklar uchun turk tili nega oson.",
    lead: "Turk tili O'zbekistonda eng ko'p o'rganilayotgan tillardan biriga aylandi. Sababi oddiy: u ish, o'qish va sertifikat orqali aniq foyda beradi, o'zbek tilida so'zlashuvchi uchun esa boshqa tillardan ancha tez o'zlashtiriladi.",
    blocks: [
      { h: "1. Sertifikat va imtiyozlar", p: ["Turk tili bo'yicha milliy CEFR sertifikati oliygohga kirishda chet tilidan yuqori ball, magistraturaga kirish, maktabda yakuniy baho va o'qituvchilar uchun oylik ustama beradi."], cta: ["Turk tili milliy sertifikati haqida batafsil", "maqola/turk-tili-sertifikat.html"] },
      { h: "2. Ish va biznes", p: ["2026 yil 1 yanvar holatiga O'zbekistonda Turkiya kapitali ishtirokidagi 2 137 ta korxona faoliyat yuritgan, ikki davlat o'rtasidagi savdo 2025 yilda 3 mlrd dollarga yetgan. Qurilish, to'qimachilik, savdo, mehmonxona va xizmat ko'rsatish sohalarida turk tilini biladigan xodimlarga talab yuqori."] },
      { h: "3. Turkiyada o'qish va yashash", p: ["Turkiya universitetlari va davlat grantlari (Türkiye Bursları) o'zbek yoshlari orasida mashhur. Turkiyada yashash ruxsatnomasiga ega O'zbekiston fuqarolari soni 2025 yil aprel holatiga 58 400 tani tashkil etgan. O'qish, ish va kundalik hayot uchun turk tili birinchi qadam."] },
      { h: "4. Madaniyat va sayohat", p: ["Turk seriallari, kitoblari va musiqasi O'zbekistonda keng tarqalgan. Turkiya — o'zbeklar eng ko'p boradigan yo'nalishlardan biri. Tilni bilsangiz, sayohat, xarid va muloqot ancha oson bo'ladi."] },
      { h: "5. O'zbeklar uchun turk tili nega oson?", p: ["Ikkala til ham turkiy tillar oilasiga kiradi: gap tartibi, qo'shimchalar va yuzlab so'zlar o'xshash. Shuning uchun o'zbek tilida so'zlashuvchi turk tilini boshqa ko'plab tillardan ancha tez o'rganadi."], cta: ["Turk va o'zbek tillari: o'xshashliklar va farqlar", "maqola/turk-va-ozbek.html"] },
      { h: "Türkçe Yoʻl nima beradi?", list: ["Hamma narsa o'zbek tilida tushuntirilgan: grammatika, lug'at va mashqlar", "A1 dan C1 gacha kurs, lug'at va mashqlar — bepul va reklamasiz", "Milliy imtihon formatidagi 20 ta sinov (Deneme sınavı) va 0–75 ball", "Yozish va gapirishni CEFR mezonlari bo'yicha baholaydigan AI imtihonchi", "Telefonga ilova sifatida o'rnatiladi va internetsiz ham ishlaydi"], cta: ["Darajani aniqlash testidan boshlash", "#placement"] }
    ]
  }
];
