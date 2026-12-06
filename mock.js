/* Türkçe Yoʻl — imtihon sinovlari (mock). Oʻynatgich, vaqt va baholash — js/exam.js; kerak boʻlganda yuklanadi (loadMock).
   Biletlar (2026-12-05 dan) — loyiha muallifining oʻz sinov kitobidan (matn, audio, rasm — muallifniki); izohlar va namunaviy
   javoblar oʻzimiz yozgan. Eski namunaviy sinov faqat testlarda qoldi: tests/fixtures/mock-sample.json (id "1").
   Tuzilma — CEFR multilevel imtihoni qolipida: tinglash 6 qism / 35 savol, oʻqish 5 qism / 35 savol (60 daq), yozish 1.1 + 1.2
   (bitta vaziyat) + 2 (60 daq), gapirish 1.1, 1.2 (ikki rasm), 2 (rasm), 3 (munozara).
   Test: {id, tr, uz, free, draft?, l, r, w, s} — toʻrt boʻlim; boʻlimlar bittalab qoʻshilishi mumkin (bor boʻlimlari mashq
     qilinadi, toʻliq sinov va sertifikat — toʻrttasi boʻlganda). draft — tayyorlanmoqda: roʻyxatda yoʻq, faqat #mock-<id> havolasi.
     l (tinglash), r (oʻqish): {min — daqiqa, extra? — qoʻshimcha daqiqa, parts: [qism]}
       qism: {t — nomi, d — koʻrsatma, k: "mc" | "gap", lv, audio?: {cast: {ism: "f"|"m"}, lines: [[ism, gap]]}, title?, text?,
              sum? — xulosa matni «(n) ___» boʻsh joylari bilan, map? — xarita {w, h, paths, boxes: [{l, x, y, w, h}], marks, gate},
              o? — hamma savolga umumiy variantlar (uzun boʻlsa harf bilan: A, B…), qs: [savol]}
       audio — {media: "<media/index.json id>", from?, to? — soniya, once?} ham boʻladi: katta yozuv (yoki uning boʻlagi) oqim
              bilan; once — butun boʻlim yozuvi (har matn unda ikki marta, pauzalar bilan): imtihonda 1 marta, mashqda 2 marta.
       savol: {q, k? — shu savolning turi (qismnikidan farq qilsa), h? — sarlavha («1-parcha»), audio?, e — izoh}
       mc: {o?, a — toʻgʻri variant raqami}; gap: {q — «___» joyi bilan, a — «a / b» variantlar}
     w (yozish): {min, ctx? — 1.1 va 1.2 uchun umumiy vaziyat, tasks: [{id, t, d, tr — topshiriq matni, ctx? — vaziyatni koʻrsatish,
       min, max — soʻz, lv, need: [[talab, qolip]], m — namunaviy javob}]}
       qolip — soʻz boshlari: "merhaba|selam" (js/exam.js soʻz chegarasini oʻzi qoʻshadi)
     s (gapirish): {parts: [{t, d, prep, talk — soniya, pics? — rasmlar (MK_PICS kalitlari),
       qs: [{q, prep?, talk? — shu savolniki, cues?, pro?, con?, kw — mavzu soʻzlari qolipi, m — namunaviy javob}]}]}
   lv — qismning darajasi (A2…C1): tinglash va oʻqishda savolning boshlangʻich qiyinligi shundan (cefr.js CEFR.spread: A2 −2,2…−1,3,
     B1 −1,2…−0,3, B2 −0,2…+1,0, C1 +1,1…+2,5 — qism ichida tartib bilan); savolda d — oʻz qiyinligi (logit), boʻlsa shu olinadi;
     gapirishda imtihonchiga aytiladi.
   l.extra — tinglashdan keyin javoblarni koʻrib chiqish uchun qoʻshimcha daqiqalar (imtihondagidek 45 + 10).
   Ball (2026-12-04, Bilim va malakalarni baholash agentligining 75 ballik usuli — cefr.js, tools/cefr/): har boʻlim 0–75,
   umumiy — toʻrt boʻlim oʻrtachasi; daraja va sertifikat — ball yaxlitlanganda scale.bands boʻyicha (38+). Tinglash/oʻqish — Rasch
   modeli (θ → 50 + 10·Z), yozish — 3 topshiriq × 5 mezon (0–6, hajm cheklovi bilan) → 0–18 → 0–75, gapirish — 0–36 → 0–75.
   Topshiriqlar min/max — koʻrsatiladigan talab; hajm meʼyori (cheklov uchun) — CEFR.WLIM (1.1: 35–70, 1.2: 110–165, 2: 165–220). */
var MOCK = {
 "scale": {
  "max": 75,
  "bands": [
   [
    "C1",
    65
   ],
   [
    "B2",
    51
   ],
   [
    "B1",
    38
   ]
  ]
 },
 "tests": [
  {
   "id": "b1",
   "tr": "1. Bilet",
   "uz": "1-bilet",
   "free": true,
   "l": {
    "min": 45,
    "extra": 10,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "audio": {
       "media": "mock-10-dinleme",
       "from": 0,
       "to": 155,
       "once": true
      },
      "d": "Savollarni tinglang (har biri ikki marta). Har bir savolga mos javobni tanlang (A, B yoki C). Namuna: «Niye ona karşı özverili davranmıyorsun?» → B «Fedakâr olmayı artık bıraktım.»",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Her şey yolundaydı, zamanında teslim ettik.",
         "İşler arapsaçına döndü.",
         "Projeyi zamanında bitirdik ama eksikler vardı."
        ],
        "a": 1,
        "e": "Savol: «Projeyi neden tamamlayamadınız?». «İşler arapsaçına döndü» — ishlar chigallashib ketdi: loyiha shu sababli tugamagan. A va C da loyiha tugagani aytiladi — savolga zid."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "İşler çığırından çıktı çünkü.",
         "Her şey yolundaydı.",
         "Çünkü güzel gelişmeler kaydettim."
        ],
        "a": 0,
        "e": "Savol: «Bu işi neden yarıda bıraktın?». «İşler çığırından çıktı» — ishlar izdan chiqdi, boshqarib boʻlmay qoldi: ishni yarim yoʻlda tashlashga sabab shu."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "İşler tıkırında.",
         "Her şey yolunda.",
         "İşler ters gidiyor, canım sıkkın."
        ],
        "a": 2,
        "e": "Savol: «Neden bu kadar gerginsin?». Asabiylikning sababi: «İşler ters gidiyor, canım sıkkın» — ishlar teskari ketyapti. «İşler tıkırında» esa ishlar joyida degani."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Bu proje benim için ekmek kapısı.",
         "Proje pek önemli değil.",
         "Zaten farklı işlerle meşgulüm."
        ],
        "a": 0,
        "e": "Savol: «Bu projeye neden bu kadar önem veriyorsun?». «Ekmek kapısı» — non topadigan joy, tirikchilik manbai: loyiha shuning uchun muhim."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Fırsatı kaçırmak istemedim.",
         "Her zamanki gibi, tereddütlü olduğumdan dolayı.",
         "Karar vermek için daha fazla zamanım vardı."
        ],
        "a": 0,
        "e": "Savol: «Neden bu kadar alelacele karar verdin?». Shoshilib qaror qilishning sababi: «Fırsatı kaçırmak istemedim» — imkoniyatni boy bermaslik uchun."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Zaten net bir fikrim var.",
         "Bu iş kafamı patlattı.",
         "Her kafadan bir ses çıkıyor, kafam karıştı."
        ],
        "a": 2,
        "e": "Savol: «Bu konuda neden bu kadar kararsızsın?». «Her kafadan bir ses çıkıyor» — har kim har xil gapiryapti, shuning uchun qaror qila olmayapman."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Zaten her şey yolundaydı.",
         "Pes etmeyi hiç düşünmedim.",
         "İşler çok zorlaştı, baş edemedim."
        ],
        "a": 2,
        "e": "Savol: «Neden bu kadar çabuk pes ettin?». Tez taslim boʻlishning sababi: «İşler çok zorlaştı, baş edemedim» — ishlar qiyinlashdi, eplay olmadim."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "İşler çoğalınca yetişmekte zorlandım.",
         "Zaten her şeyi ben hallettim.",
         "Başkasına güvenemedim."
        ],
        "a": 0,
        "e": "Savol: «Bu işi neden başkasına devrettin?». Ishni boshqaga topshirish sababi: «İşler çoğalınca yetişmekte zorlandım» — ishlar koʻpayib, ulgurmay qoldim."
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B1",
      "audio": {
       "media": "mock-10-dinleme",
       "from": 155,
       "to": 323,
       "once": true
      },
      "d": "Ona bolasiga ertak aytib beradi. Har bir gap eshitganingizga koʻra toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "qs": [
       {
        "q": "Çocuk, annesinden bir şiir okumasını ister.",
        "a": 1,
        "e": "Yanlış: bola onasidan sheʼr emas, ertak (masal) aytib berishni soʻraydi."
       },
       {
        "q": "Çocuk bu masalı ilk defa dinlemektedir.",
        "a": 1,
        "e": "Yanlış: bola bu ertakni avval ham eshitgan — u unga tanish."
       },
       {
        "q": "Küçük Kara Balık ve annesi denizde yaşamaktadır.",
        "a": 1,
        "e": "Yanlış: ular dengizda emas, soyda yashaydi: «annesiyle derede yaşayan küçük bir kara balık»."
       },
       {
        "q": "Küçük Kara Balık'ın bir sıkıntısı var.",
        "a": 0,
        "e": "Doğru: baliqchaning dardi bor — «küçük kara balığın derdi ırmağın sonuna ulaşıp denize varmakmış»."
       },
       {
        "q": "Küçük Kara Balık'ın annesi hastadır.",
        "a": 1,
        "e": "Yanlış: onasi kasal emas; aksincha, ona baliqchani kasal deb oʻylab xavotirlanadi: «hasta zannedip telaşlanmış»."
       },
       {
        "q": "Küçük Kara Balık'ın hayali denize ulaşmaktır.",
        "a": 0,
        "e": "Doğru: baliqchaning orzusi — daryo oxiriga yetib, dengizga borish: «denize varmakmış»."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "audio": {
       "media": "mock-10-dinleme",
       "from": 323,
       "to": 655.1,
       "once": true
      },
      "d": "Toʻrt kishining turli vaziyatlardagi nutqini tinglang. Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkita sarlavha ortiqcha.",
      "o": [
       "En üst aşamaya giden yol, şimdi yeni bir alanda",
       "Uçuşta elektronik cihaz kullanımının serbest olması",
       "Sorun yaşamamanız için küçük hatırlatmalar",
       "Değerlerle beslenen bir asırlık işletme",
       "Gayrimenkul sektörünün sorunları",
       "Kılavuzluk edici üretim kuruluşu"
      ],
      "qs": [
       {
        "q": "1. konuşmacı",
        "a": 3,
        "e": "1-notiq (Ahmet İpek) yuz yillik, oʻz qadriyatlariga tayangan oilaviy korxona haqida gapiradi — D."
       },
       {
        "q": "2. konuşmacı",
        "a": 5,
        "e": "2-notiq (Corteva Agriscience) kompaniyasini sohada yoʻl koʻrsatuvchi ishlab chiqaruvchi sifatida tanishtiradi — F."
       },
       {
        "q": "3. konuşmacı",
        "a": 0,
        "e": "3-notiq koʻchmas mulk haqida gapirsa ham, sektor muammolarini emas, yangi sohadagi eng yuqori bosqichga olib boruvchi yoʻlni taqdim etadi — A. E chalgʻituvchi."
       },
       {
        "q": "4. konuşmacı",
        "a": 2,
        "e": "4-notiq — samolyotdagi eʼlon: yoʻlda muammo boʻlmasligi uchun kichik eslatmalar beriladi — C. B (elektron qurilmalar) chalgʻituvchi."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
      "audio": {
       "media": "mock-10-dinleme",
       "from": 655.1,
       "to": 952.1,
       "once": true
      },
      "d": "Yoʻl tushuntirishini tinglang. Krokida har bir joy qaysi harf bilan belgilanganini tanlang (A–H). Uchta harf ortiqcha.",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E",
       "F",
       "G",
       "H"
      ],
      "qs": [
       {
        "q": "Özlem Eczanesi",
        "a": 7,
        "e": "Özlem Eczanesi — H: Hürriyet Caddesi boʻyida, muzeydan ichkariroqda, Millet Caddesi'da emas («ana cadde üzerinde değildir»). Ortiqcha uchta harf: D, E, G."
       },
       {
        "q": "Can Kitabevi",
        "a": 5,
        "e": "Can Kitabevi — F: Millet Caddesi'ning janubi-gʻarbiy burchagida, Birinci Sokak'ka eng yaqin; yonida yegulik joyi bor (Köşe Büfe). Ortiqcha uchta harf: D, E, G."
       },
       {
        "q": "Arkeoloji Müzesi",
        "a": 0,
        "e": "Arkeoloji Müzesi — A: shaharga qarab yurganda oʻngda, Hürriyet Caddesi'ga yetmasdan («Hürriyet Caddesi'ne ulaşmadan önce»). Ortiqcha uchta harf: D, E, G."
       },
       {
        "q": "Otopark",
        "a": 2,
        "e": "Otopark — C: Hürriyet va Millet koʻchalari kesishgan joyga yaqin; sharqqa yurganda Hürriyet Caddesi'dan oʻtgach chap tomonda («geçtikten sonra sol tarafınızda»). Ortiqcha uchta harf: D, E, G."
       },
       {
        "q": "Demlik Kafe",
        "a": 1,
        "e": "Demlik Kafe — B: Alpaslan Caddesi'ga yaqin, sharqida «tatlıseverlerin uğrak noktası» — qandolatxona (Pastane). Ortiqcha uchta harf: D, E, G."
       }
      ],
      "map": {
       "w": 370,
       "h": 218,
       "roads": [
        {
         "t": "Millet Caddesi",
         "x": 0,
         "y": 93,
         "w": 370,
         "h": 48,
         "tx": 205
        },
        {
         "t": "Birinci Sokak",
         "x": 58,
         "y": 0,
         "w": 21,
         "h": 93,
         "v": 1
        },
        {
         "t": "Hürriyet Caddesi",
         "x": 183,
         "y": 0,
         "w": 58,
         "h": 93,
         "v": 1
        },
        {
         "t": "Alpaslan Caddesi",
         "x": 188,
         "y": 141,
         "w": 59,
         "h": 77,
         "v": 1,
         "fs": 8
        }
       ],
       "arrow": {
        "x": 10,
        "y": 113,
        "t": "Şehre doğru"
       },
       "boxes": [
        {
         "l": "A",
         "x": 301,
         "y": 66,
         "w": 33,
         "h": 25
        },
        {
         "l": "B",
         "x": 248,
         "y": 143,
         "w": 30,
         "h": 26
        },
        {
         "l": "C",
         "x": 243,
         "y": 66,
         "w": 30,
         "h": 25
        },
        {
         "l": "D",
         "x": 150,
         "y": 143,
         "w": 36,
         "h": 41
        },
        {
         "l": "E",
         "x": 96,
         "y": 143,
         "w": 31,
         "h": 35
        },
        {
         "l": "F",
         "x": 3,
         "y": 143,
         "w": 36,
         "h": 36
        },
        {
         "l": "G",
         "x": 19,
         "y": 66,
         "w": 37,
         "h": 25
        },
        {
         "l": "H",
         "x": 243,
         "y": 17,
         "w": 22,
         "h": 35
        }
       ],
       "named": [
        {
         "t": "Et Lokantası",
         "x": 149,
         "y": 2,
         "w": 32,
         "h": 49,
         "v": 1,
         "fs": 7
        },
        {
         "t": "Köşe Büfe",
         "x": 48,
         "y": 143,
         "w": 41,
         "h": 35
        },
        {
         "t": "Pastane",
         "x": 289,
         "y": 143,
         "w": 78,
         "h": 26
        }
       ],
       "img": {
        "src": "img/mock/10-kroki.jpg",
        "w": 1000,
        "h": 622,
        "alt": "Kroki: Millet Caddesi (chapga — «Şehre doğru»); shimolida Birinci Sokak, Et Lokantası, Hürriyet Caddesi; janubida Köşe Büfe, Alpaslan Caddesi, Pastane; A–H harfli binolar"
       }
      }
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "audio": {
       "media": "mock-10-dinleme",
       "from": 952.1,
       "to": 1407.6,
       "once": true
      },
      "d": "Uchta suhbatni tinglang (har biri ikki marta). Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "h": "1-suhbat · Kemal Sunal",
        "q": "Kemal Sunal'ın eğitim hayatındaki öncelikleri hakkında ne söylenebilir?",
        "o": [
         "Kemal Sunal, eğitimine büyük bir özen göstererek, okulda başarıyı hedeflemiştir.",
         "Arkadaşlık ilişkilerini okuldan daha önemli bir faktör olarak görmüştür.",
         "Eğitim süreci boyunca sadece okulun içeriğiyle ilgilenmiş, sosyal hayatını göz ardı etmiştir."
        ],
        "a": 1,
        "e": "Kemal Sunal uchun maktabdagi doʻstlik munosabatlari darslardan muhimroq boʻlgan — B."
       },
       {
        "q": "Kemal Sunal'ın eğitim hayatındaki tutumu hakkında aşağıdaki ifadelerden hangisi yanlıştır?",
        "o": [
         "Eğitim sürecinde tamamen kendi kimliğini silerek, sadece öğrenci olmaya odaklanmıştır.",
         "Kemal Sunal, okulda geçirdiği süreyi arkadaş çevresiyle güçlü bağlar kurarak anlamlı hâle getirmiştir.",
         "Eğitim hayatında yalnızca kendi bireysel başarısına odaklanmıştır."
        ],
        "a": 2,
        "e": "Savol notoʻgʻri fikrni soʻraydi: Kemal Sunal faqat oʻz shaxsiy muvaffaqiyatiga intilmagan — doʻstlari bilan yaqin aloqani muhim bilgan. Javob — C."
       },
       {
        "h": "2-suhbat · NASA astrofizigi",
        "q": "Bilim kadınının küçük yaşlardan beri ilgi duyduğu alanın, çalışma hayatındaki başarısına etkisi nasıl tanımlanabilir?",
        "o": [
         "Çocukluk ilgisi, sadece eğlence amacı taşıyan bir merak olarak kalmıştır.",
         "Küçük yaşlarda başlayan ilgisi, kariyerine yön veren en önemli etken olmuştur.",
         "İlgisinin fazla etkisi olmamış, sadece tesadüfen bu alanda kariyer yapmıştır."
        ],
        "a": 1,
        "e": "Bolalikdagi qiziqishi uning kasbini belgilagan eng muhim omil boʻlgan — B."
       },
       {
        "q": "Bilim kadını, NASA'nın ona projeyi yürütmesi için teklif ettiği tarihten önce hangi pozisyonda yer alıyordu?",
        "o": [
         "Sadece akademik dersler vermekle sınırlıydı.",
         "Uzay araştırmaları ve teleskop teknolojileri üzerine akademik projelerde yer alıyordu.",
         "Sadece teorik astrofizik üzerinde çalışıyordu, pratikte bir projede yer almıyordu."
        ],
        "a": 1,
        "e": "NASA taklifidan oldin u kosmik tadqiqotlar va teleskop texnologiyalari boʻyicha akademik loyihalarda ishlagan — B."
       },
       {
        "h": "3-suhbat · Uğur Nabi Yalçın",
        "q": "Uğur Nabi Yalçın, sosyal medya şirketlerinin Türkiye'de temsilci açmasının hukuki sürece olan etkisini nasıl değerlendirmektedir?",
        "o": [
         "Temsilci açılması, sürecin hukuki yönünün zayıflamasına yol açmıştır.",
         "Temsilci açılmasının ardından, sürecin hızlanarak olumlu yönde ilerlediğini belirtmektedir.",
         "Temsilci açılması, yalnızca ekonomik açıdan olumlu etkiler yaratmıştır."
        ],
        "a": 1,
        "e": "Uning fikricha, kompaniyalar Turkiyada vakil ochgach, huquqiy jarayon tezlashib, ijobiy tomonga oʻzgargan — B."
       },
       {
        "q": "Uğur Nabi Yalçın'ın söylemlerinden çıkarılabilecek en önemli mesaj nedir?",
        "o": [
         "Hukukçuların dijitalleşmeye uyum sağlaması, yalnızca kişisel veri güvenliği açısından önemlidir.",
         "Teknolojiyle uyum sağlamak, hukukçular için zorunlu hale gelmiş ve gelecekte yargılama sürecinin verimliliğini artıracaktır.",
         "Dijitalleşme sadece mahkemelerle sınırlıdır ve hukukun diğer alanlarında geçerli değildir."
        ],
        "a": 1,
        "e": "Asosiy fikr: texnologiyaga moslashish huquqshunoslar uchun majburiy boʻlib qoldi va kelajakda sud jarayonini samaraliroq qiladi — B."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "audio": {
       "media": "mock-10-dinleme",
       "from": 1407.6,
       "once": true,
       "to": 1852.9
      },
      "d": "Endüstri mühendisliği (sanoat muhandisligi) haqidagi matnni tinglang. Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Aşağıdakilerden hangisi endüstri mühendisliği mesleği gerektiren özelliklerden biri değildir?",
        "o": [
         "çok yönlü olarak karar verebilmek",
         "insan ihtiyaçlarını karşılayabilmek üzere becerikli olmak",
         "ikna etme yeteneği yüksek olmak"
        ],
        "a": 1,
        "e": "Matnda sanab oʻtilgan xususiyatlar ichida «insonlar ehtiyojini qondirishga mohir boʻlish» yoʻq — B."
       },
       {
        "q": "Endüstri mühendisliği mesleği gerektiren özelliği işaretleyiniz.",
        "o": [
         "çözümlemeli düşünme yeteneğine sahip olmak",
         "yaratıcı düşünme yeteneğine sahip olmak",
         "sosyal düşünme yeteneğine sahip olmak"
        ],
        "a": 0,
        "e": "Kasb tahliliy (çözümlemeli) fikrlashni talab qiladi — A."
       },
       {
        "q": "Dinlediğiniz parçaya göre hangi bilgi yanlıştır?",
        "o": [
         "Sanayi mühendisliği ülkemizde en çok tercih edilen mühendislik bölümleri arasında yer alır.",
         "Endüstri mühendisleri üretim prosedürlerinin planlamasını yapmaktadır.",
         "Enerji kaynaklarını daha verimli kullanmaya yönelik de çalışmalar yapılmaktadır."
        ],
        "a": 0,
        "e": "Notoʻgʻri maʼlumot: matnda bu yoʻnalish mamlakatda eng koʻp tanlanadigan muhandislik boʻlimlaridan biri deyilmagan — A."
       },
       {
        "q": "Dinlediğiniz metinde aşağıdaki kavramlardan hangisi yer almaz?",
        "o": [
         "proses",
         "çözümleme",
         "işlem"
        ],
        "a": 2,
        "e": "Matnda «proses» va «çözümleme» soʻzlari bor, «işlem» soʻzi esa yoʻq — C."
       },
       {
        "q": "Endüstri mühendisliği dalı …",
        "o": [
         "diğer dallara benzer yapıda kurulmaktadır",
         "farklı çalışma sistemi oluşturmayı hedeflemektedir",
         "sosyal bilimler ile iç içe çalışmamaktadır"
        ],
        "a": 1,
        "e": "Endüstri mühendisliği boshqa yoʻnalishlardan farqli ish tizimini yaratishni maqsad qiladi — B."
       },
       {
        "q": "Endüstri mühendisi olmak isteyenlerde bulunması ya da kazanması gereken son yeterlilik hangisidir?",
        "o": [
         "herhangi bir konuda yaratma yeteneğini kendinde bulundurmak",
         "ilişki ve sosyal etkileşimlerde başarılı olmak",
         "sorumluluk sahibi olmak"
        ],
        "a": 0,
        "e": "Sanab oʻtilgan malakalarning oxirgisi — har qanday sohada yaratuvchanlik qobiliyatiga ega boʻlish — A."
       }
      ]
     }
    ]
   },
   "r": {
    "min": 60,
    "parts": [
     {
      "t": "1-qism · Boʻsh joylar",
      "k": "mc",
      "lv": "B1",
      "d": "Matnni oʻqing va boʻsh joylarni (1–6) pastdagi soʻzlar (A–H) bilan toʻldiring. Har bir soʻz bir marta ishlatiladi, ikkita soʻz ortiqcha.",
      "title": "Gelenekler ve Modern Yaşam",
      "text": "Gelenekler, toplumların kültürel kimliklerinin önemli bir parçasıdır. Geçmişten günümüze aktarılan bu uygulamalar, insanların günlük yaşamlarında hâlâ önemli bir yer tutar. Özellikle düğünler, bayramlar ve özel kutlamalar gibi (1) ___ etkinliklerde geleneklerin izlerini görmek mümkündür. Bu tür etkinlikler, toplumun birlik ve beraberliğini güçlendirirken, aynı zamanda nesiller arasında bir köprü görevi görür.\n\nGeleneklerin modern yaşamla uyumu bazen zor olabilir. Özellikle teknolojinin hızla gelişmesi, bazı geleneklerin (2) ___ olmasına neden olmuştur. Ancak, birçok insan bu gelenekleri yaşatmaya çalışarak, kültürel miraslarını korumaktadır. Örneğin, Türk kültüründe misafirperverlik, hâlâ çok önemli bir değerdir ve misafirlere ikramda bulunmak, toplumun (3) ___ bir parçasıdır.\n\nGeleneklerin yaşatılması, sadece aile içinde değil, toplumun genelinde de önemlidir. Özellikle gençlerin bu geleneklere ilgi göstermesi, kültürel devamlılık açısından (4) ___ bir rol oynar. Ancak, bazı gelenekler zamanla değişebilir veya yerini yeni uygulamalara bırakabilir. Bu durum, toplumların dinamik yapısının bir sonucudur.\n\nGünümüzde, geleneklerin korunması ve yaşatılması için çeşitli çalışmalar yapılmaktadır. Özellikle eğitim kurumları, gençlere bu değerleri aktarmak için (5) ___ programlar düzenlemektedir. Bu tür çalışmalar, geleneklerin gelecek nesillere aktarılmasında önemli bir adımdır.\n\nGelenekler, toplumların kimliklerini korumak ve geleceğe taşımak için (6) ___ bir araçtır. Bu nedenle, geleneklerin yaşatılması, sadece geçmişe saygı değil, aynı zamanda geleceğe yapılan bir yatırımdır.",
      "o": [
       "önemli",
       "unutulmuş",
       "özel",
       "çaba",
       "yanı sıra",
       "etkili",
       "temel",
       "farklı"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 2,
        "e": "«Özel kutlamalar gibi özel etkinlikler» — maxsus tadbirlar: toʻy, bayram kabi."
       },
       {
        "q": "2. boşluk",
        "a": 1,
        "e": "Texnologiya rivojlangani uchun baʼzi anʼanalar «unutulmuş» — unutilib ketgan."
       },
       {
        "q": "3. boşluk",
        "a": 6,
        "e": "Mehmonga siylov — jamiyatning «temel» (asosiy) qismi."
       },
       {
        "q": "4. boşluk",
        "a": 0,
        "e": "Yoshlarning qiziqishi madaniy davomiylikda «önemli bir rol» — muhim rol oʻynaydi."
       },
       {
        "q": "5. boşluk",
        "a": 7,
        "e": "Taʼlim muassasalari qadriyatlarni yetkazish uchun «farklı programlar» — turli dasturlar tuzadi."
       },
       {
        "q": "6. boşluk",
        "a": 5,
        "e": "Anʼanalar oʻzlikni saqlashning «etkili bir araç» — samarali vositasi."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Restoran va kafelarning eʼlonlarini (7–14) va maʼlumotlarni (A–J) oʻqing. Har bir eʼlonga mos maʼlumotni tanlang. Har biri bir marta ishlatiladi, ikkitasi ortiqcha.",
      "o": [
       "Bu restoran, müşterilerine günün her saati hizmet verebilir.",
       "Bu restoranda hafta sonları öğle yemeği yiyemezsiniz.",
       "Akşam saatlerinde teslimat hizmeti kullanırsanız ek bir ücret ödemeniz gerekebilir.",
       "Bu restoran, yemeklerin eve veya başka bir yere gönderilmesi hizmetini sağlamamaktadır.",
       "Burada fast food yiyebilirsiniz ve nakit olmadan da ödeme yapabilirsiniz.",
       "Bu restoranda akşamları canlı müziğin keyfini çıkarabilirsiniz.",
       "Restoran, belirli müşterilerine tatlı ikramında bulunmaktadır.",
       "Ücretsiz teslimat için asgari bir ödeme şartı vardır.",
       "Bu restoranda hafta içi kahvaltı yapmak mümkün değildir.",
       "Bu restoranda müşteriler için bir kıyafet kuralı vardır."
      ],
      "qs": [
       {
        "q": "Dragon Restoranı: Cevdet Paşa Cd. No:34, Beşiktaş/İstanbul. Çalışma saatleri: 11:00 - 22:00, haftada 7 gün açıktır. Muhteşem Çin mutfağı. Harika yemek servisi! Üzgünüz, teslimat hizmetimiz YOKTUR.",
        "a": 3,
        "e": "«Teslimat hizmetimiz yoktur» — yetkazib berish xizmati yoʻq."
       },
       {
        "q": "Güzelevler Kafesi: Lezzetli kahve ve espresso. Bira, şarap ve alkolsüz içecekler. Her gece canlı müzik! 500 TL giriş ücreti. İzmir Meslek Lisesi'nin karşısında. Salı-Cumartesi 19:00 - 02:00. Üzgünüz, kredi kartı kabul edilmez.",
        "a": 5,
        "e": "«Her gece canlı müzik» — har kecha jonli musiqa."
       },
       {
        "q": "Roma: Orijinal İtalyan restoranı. Bolca otopark mevcuttur. Öğle yemeği: 12:00 - 15:00. Akşam yemeği: 18:00 - 22:00, Salı - Pazar. Ana yemekler: 250 TL. Çocuklar için ücretsiz dondurma. Özel etkinlikler 120 kişiye kadar.",
        "a": 6,
        "e": "«Çocuklar için ücretsiz dondurma» — maʼlum mijozlarga (bolalarga) bepul shirinlik."
       },
       {
        "q": "Bist Bahçe İstanbul: Su kenarında kahvaltı. Cumartesi ve Pazar 08:00 - 11:00. Serpme kahvaltı ve kahvaltı tabağı şeklinde menü seçimi. Sahil Yolu Caddesi / Maltepe.",
        "a": 8,
        "e": "Nonushta faqat shanba va yakshanba — hafta ichida nonushta yoʻq."
       },
       {
        "q": "Ocakbaşı Restoranı: Kahvaltı, öğle yemeği, akşam yemeği 24 saat açıktır. Aile restoranı. Yemekler 100 TL'den başlayan fiyatlarla! VISA ve MasterCard kabul edilir.",
        "a": 0,
        "e": "«24 saat açıktır» — kun boʻyi istalgan soatda xizmat koʻrsatadi."
       },
       {
        "q": "Kardeşler Kafesi: Milliyet Caddesi, Bursa. Öğle ve akşam yemeği hizmeti. Pazartesi-Cumartesi 11:30 - 23:30. Lazanya, spagetti, pizza. Şehirdeki en iyisi! Kredi kartı kabul edilir. Tüm yemekler sipariş üzerine pişirilir.",
        "a": 4,
        "e": "Pitsa, spagetti — tez tayyor ovqat; «kredi kartı kabul edilir» — naqd pulsiz toʻlash mumkin."
       },
       {
        "q": "Mangal Restoranı: Haftanın yedi günü 07:00 - 23:00 arası açıktır. 400 TL üzeri siparişlerde ücretsiz eve teslimat! Perşembe günleri 7 yaş altındaki çocuklar ücretsiz yemek yiyebilir. Eve teslimat için bizi telefonla arayın. 2004'ten beri.",
        "a": 7,
        "e": "«400 TL üzeri siparişlerde ücretsiz teslimat» — bepul yetkazish uchun eng kam buyurtma sharti."
       },
       {
        "q": "Lacivert Restoranı: Deniz ürünleri mutfağı. Öğle yemeği: Salı-Cuma 12:00 - 14:30. Akşam yemeği: haftada 7 gün 18:00 - 23:30.",
        "a": 1,
        "e": "Tushlik faqat seshanba–juma: dam olish kunlari tushlik yoʻq."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Oltita xatboshini (I–VI) oʻqing va har biriga mos sarlavhani tanlang (A–H). Har bir sarlavha bir marta ishlatiladi, ikkitasi ortiqcha.",
      "title": "Bilinçaltının Gücü",
      "o": [
       "Zihnin İkiliği",
       "Bilinçaltı Bilinç Gibi Akıl Yürütemez",
       "Bilinçaltının Muhteşem Gücü",
       "Bilinç ve Bilinçaltı Arasındaki Farklar",
       "Zihnin Hayatımızdaki Önemi",
       "Bilinçaltınız, Hayat Kitabınızdır",
       "Bilinçaltı Stratejileri",
       "Bilinçaltı Cildi İyileştirir"
      ],
      "qs": [
       {
        "h": "I. paragraf",
        "q": "Sadece bir zihniniz var; ancak bu tek zihin birbirinden farklı ve karakteristik iki işlevsel bölüme sahiptir. İkisini birbirinden ayıran sınır, zihin bilimi öğrencileri tarafından iyi bilinir. Zihnin iki işlevi birbirinden tamamen farklıdır. İkisinin de ayrı katkı ve güçleri vardır. Zihnin iki işlevini birbirinden ayırt etmek için pek çok isim kullanılır. Bunlar arasında nesnel (objektif) ve öznel (sübjektif) zihin, bilinç ve bilinçaltı, uyanık ve uyuyan zihin, yüzeysel ve derin benlik, istemli ve istemsiz zihin, erkek ve dişi zihin sayılabilir. Bütün bunlar, içlerinde barındıkları anlam ne olursa olsun, bu ikiliğin kanıtıdır. Kitap boyunca ben zihnin ikili doğasını anlatmak için bilinç ve bilinçaltı sözcüklerini kullanıyorum. Eğer size başka terimler daha kolay geliyorsa, bunları kullanabilirsiniz. Önemli başlangıç noktası, zihnin ikili doğasını fark etmek ve tanımaktır.",
        "a": 0,
        "e": "Bitta ongning ikki xil vazifasi (ong va ongosti) — «Zihnin İkiliği» (ongning ikkiligi)."
       },
       {
        "h": "II. paragraf",
        "q": "Bilinçaltınızın gizli gücüyle bağlantıya geçmeyi ve bu gücü ortaya çıkarmayı öğrendiğinizde, hayatınıza daha fazla güç, zenginlik, sağlık, mutluluk ve keyif katabilirsiniz. Bu gücü kazanmaya çalışmanıza gerek yok. Ona zaten sahipsiniz. Ancak kullanmayı öğrenmeniz gerekecek. Bu gücü hayatınızın bütün alanlarında kullanmak için de onu çok iyi anlamalısınız. Bu kitapta açıklanan basit teknik ve süreçleri takip ederseniz, gerekli bilgi ve anlayışa sahip olabilirsiniz. Yeni bir ışık size ilham verebilir; umutlarınıza kavuşmanızı ve hayallerinizi gerçekleştirmenizi sağlayacak yeni bir güç kazanabilirsiniz. Hayatınızı hiç olmadığı kadar güzel, zengin ve değerli kılmaya karar verin, yeter. Bilinçaltınızın derinliklerinde sınırsız bilgelik, sınırsız güç ve ihtiyaçlarınıza karşılık verecek malzeme saklıdır. Bunlar kendilerini geliştirmenizi ve ifade etmenizi beklemektedir. Eğer zihninizin derinliklerinin bu potansiyellerini keşfetmeye başlarsanız, bunlar dış dünyada kendini göstermeye başlayacaktır.",
        "a": 2,
        "e": "Ongostining yashirin kuchi hayotga boylik, sogʻliq va baxt qoʻshadi — «Bilinçaltının Muhteşem Gücü»."
       },
       {
        "h": "III. paragraf",
        "q": "Bilinçaltınıza hangi düşünceleri, inançları, fikirleri, teorileri, dogmaları yazar, kazır ya da iletirseniz, bunları koşulların, durumların ve olayların nesnel göstergeleri olarak yaşarsınız. İçeriye ne yazarsanız, dışarıda onu yaşarsınız. Hayatın iki yönü vardır: nesnel ve öznel; görülen ve görülmeyen, düşünce ve gösterge. Düşünce, bilincin, yani akıl yürüten zihnin organı olan serebral kortekste sinirsel atış örneği olarak algılanır. Bilinç ya da nesnel zihin bir düşünceyi tamamen kabul ettiğinde, bu düşünce beynin diğer bölümlerine aktarılır ve deneyime dönüşür. Daha önce belirttiğimiz gibi, bilinçaltınız tartışamaz. Üzerine ne yazarsanız, ona göre davranır. Hükümlerinizi ya da bilincinizin vardığı sonuçları son kabul eder. Bu yüzden sürekli hayat kitabınıza bir şeyler yazmaktasınızdır; düşünceleriniz deneyimleriniz hâline gelir. Amerikalı düşünür Ralph Waldo Emerson şöyle demiştir: “İnsan bütün gün ne düşünüyorsa odur.”",
        "a": 5,
        "e": "Ongostiga nima yozsangiz, shuni yashaysiz: «hayat kitabınıza bir şeyler yazmaktasınız» — «Hayat Kitabınızdır»."
       },
       {
        "h": "IV. paragraf",
        "q": "Bilinçaltının iyileştirici gücüne dair en ikna edici kanıt, kişisel iyileşmedir. Kırk yıldan fazla bir süre önce, bir cilt hastalığına yakalanmıştım. En iyi doktorlara gittim; tıbbın elverdiği bütün olanakları kullandılar, en ileri tedavileri uyguladılar. Hiçbiri işe yaramadı. Hastalık giderek kötüleşti. Sonra bir gün, derin bir psikolojik bilgiye sahip olan bir dostumla karşılaştım. Bana bütün organlarımı tek bir hücreden oluşturup şekillendiren bilinçaltımın bir “kitap” gibi işlev gördüğünü açıkladı. Bilinçaltım bedenimi yaptığına göre, onu yeniden şekillendirip iyileştirebilirdi de. Sonra saatini işaret etti. “Bunu biri yaptı.” dedi. “Ancak saat nesnel bir gerçeklik hâline gelmeden önce, saatçinin zihninde buna dair net bir fikir olmalıydı. Saat bir nedenle gerektiği gibi çalışmazsa, saatçinin buna dair fikri, ona saati tamir etmek için ihtiyaç duyacağı bilgiyi de verecekti.” Bu benzetmeyle bana ne anlatmaya çalıştığını anlamıştım. Bedenimi yaratan bilinçaltı zekâ saatçi gibiydi. Bedenimin bütün hayati fonksiyon ve süreçlerini nasıl iyileştireceğini, yeniden yapılandıracağını ve yöneteceğini biliyordu. Ancak bunu gerektiği gibi yapabilmesi için ona sağlık konusunda mükemmel bir fikir vermeliydim. Bu neden, iyileşme de sonuç olacaktı.",
        "a": 7,
        "e": "Muallif teri kasalligidan ongosti yordamida tuzalgani haqida — «Bilinçaltı Cildi İyileştirir»."
       },
       {
        "h": "V. paragraf",
        "q": "Bilinç ve bilinçaltının iki zihin olmadığını unutmayın. Onlar bir zihindeki iki faaliyet alanıdır. Bilinciniz, akıl yürüten zihindir. Zihnin seçim yapan safhasıdır. Örneğin kitaplarınızı, evinizi, hayattaki eşinizi seçersiniz. Bütün kararlarınızı bilincinizle verirsiniz. Öte yandan, hiçbir bilinçli seçim yapmasanız da, kalbiniz otomatik olarak çalışmaya devam eder; sindirim, dolaşım ve solunum gibi hayati fonksiyonlarınız sürer. Bunları bilinçaltınız, bilinçli kontrolünüzden bağımsız süreçler aracılığıyla gerçekleştirir.",
        "a": 3,
        "e": "Ong tanlaydi va qaror qiladi, ongosti esa yurak urishi, hazm kabi jarayonlarni boshqaradi — «Bilinç ve Bilinçaltı Arasındaki Farklar»."
       },
       {
        "h": "VI. paragraf",
        "q": "Bilinçaltı, kendisine söyleneni muhakeme etme ya da tartışma yeteneğine sahip değildir; ona yanlış bilgi verirseniz, bunu doğru kabul eder. Sonra bu bilgiyi gerçek kılmaya çalışır. Telkinlerinizi, bunlar yanlış olsa bile, koşullara, deneyimlere ve olaylara dönüştürür. Yaşadığınız her şeyi, inançlarınız aracılığıyla bilinçaltınıza ilettiğiniz düşünceler nedeniyle yaşarsınız. Bilinçaltınıza yanlış ya da çarpıtılmış kavramlar iletmişseniz, bunları acilen düzeltmeniz çok önemlidir. Bunu yapmanın en kesin yolu, bilinçaltınıza sürekli yapıcı, uyumlu düşünceler aktarmaktır. Bu düşünceler sık sık tekrarlandıkça, bilinçaltınız onları kabul eder. Böylece, bilinçaltınız alışkanlıkların bulunduğu yer olduğu için, yeni ve sağlıklı düşünce ve yaşam alışkanlıkları geliştirebilirsiniz.",
        "a": 1,
        "e": "Ongosti eshitganini muhokama qila olmaydi, notoʻgʻrisini ham toʻgʻri deb qabul qiladi — «Bilinç Gibi Akıl Yürütemez»."
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "B2",
      "d": "Matnni oʻqing. 21–24 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 25–29: gap matnga mos kelsa — «Doğru», zid boʻlsa — «Yanlış», matnda bu haqda maʼlumot boʻlmasa — «Verilmemiş».",
      "title": "Müzik ve Yaratıcılık",
      "text": "“Yaratıcılık nedir?” sorusu sorulduğunda aklımıza pek çok şey gelse de tanım olarak tanımını yapmak çoğu zaman zordur. Cevap ne olursa olsun aslında bütün ifadeler ortak bir paydada toplanır. Önemli olan yapılan tanımlar değil, yaratımlardır, ortaya konan üründür. Bu ürünler herkesin baktığı bakış açılarıyla değil, farklı bakış açılarıyla oluşmaktadır. Eleştirel bakabilmek, yeni önermelerde bulunabilmek, alışılagelen fikirleri kabullenememek, problemleri farklı yollardan çözmeye çalışmak yaratıcılık için oldukça önemlidir. Aslında ortada her zaman bir problem olması gerekmez, yaratıcılık her zaman bir ihtiyaca yönelik olarak ortaya çıkmaz. Bir anda bazen bir duygu sürükler sizi, bazen bir beyin fırtınası. Yaratıcılığın kimlere mahsus olduğu, kimlere yaratıcı denildiği, yaratılan ürünlerin ne kadar işe yaradığı, yaratılan ürünün hangi amaçla ortaya çıktığı, yaratıcılığın aklımıza gelen ilk örneklerle sınırlı olup olmadığı değildir aslında problemimiz. Varmak istediğimiz nokta yaratıcılığın ortak paydasının ne olduğudur.\n\nTüm dünyanın yaratıcılığıyla tanıyıp kabul ettiği, yaratıcı insanlar denildiğinde akla ilk gelen isimler vardır elbette. Örneğin Mozart, Beethoven, Edison, da Vinci, Picasso, Escher, Newton, Einstein... İster sanatçı olsun ister bilim insanı, bütün bu isimlerin kesiştiği tek bir ortak payda vardır: hâlâ yaşıyor olmaları. Çok fazla tanımı yapılsa da, farklı kavramlarla karıştırılsa da benim için yaratıcılığın tek bir tanımı vardır: ölümden sonra yaşamak. Diğer bir ifadeyle, yüzyıllar geçse de hâlâ konuşulmak, arkada bir iz bırakmak. Zaten insanlığın varoluşsal amacı da bu değil midir, iz bırakmak?\n\nTarih boyunca müziğin diğer bilim dallarıyla olan ilişkisine baktığımızda ünlü bilim insanlarının müzikle olan ilişkisini ve düşüncelerini ya da ünlü sanatçıların diğer bilim dallarıyla olan ilişkisini inceleyebiliyoruz.\n\nPisagor (MÖ 586), matematik, gökbilim ve müzik konularında çalışmıştır, sayı ve armoni bağıntısından söz etmektedir. Evrendeki cisimlerin hareket ederken belirli aralıklarla ses çıkardığını söyler. Ona göre, ruhun temizlenmesinde müzik bir araçtır. Pisagor okulunun (Quadrivium) programına göre müzik; geometri, aritmetik ve astronomi ile aynı düzeyde kabul görmüştür. Değişik uzunluklara sahip bir tel ile değişik sesler elde edildiğini ortaya çıkartan Pisagor, bugün kullanılmakta olan müzikal dizinin temelini oluşturması açısından oldukça önemli adımlar atmıştır.\n\nKonfüçyüs (MÖ 551-478), duyguların dışa vurumunun seslerle mümkün olduğunu savunarak, belirli modların insanlar üzerine etkisini incelemiş, insanların tedavi edilmesinde müziğin önemli bir yeri olduğunu vurgulamıştır. Büyük filozof “Bütün sesler dimağdan çıkar. Müzik de onların farkları ve uygunlukları arasında bir geçittir. Müzik içten gelmekle sükûneti sağlar.” demiştir.\n\nPlaton (MÖ 428-348) ise, müziği etiğin bir parçası olarak kabul etmektedir. Platon, karışıklıktan kaçınır ve basitliği savunur. Karışıklığın düzensizlik ve depresyona yol açacağını ifade eder. Platon müziğin eğlenceden ibaret olmadığını, ruhani bir boyutunun olduğunu söylemiştir. Platon'a göre müzik, insan ruhunu sakinleştiren, dinginleştiren bir sanattır. Ona göre melodi; söz, makam ve ritim karışımıdır. Sözleri müziğin efendisi olarak tanımlar. Müzik eğitiminin insanı yücelttiğini ve düzeni sağladığını savunur.\n\nKant (1724-1804), ilk kez estetik yargı sorununu ortaya atan kişilerdendir. Ona göre müzik, ton duyumlarının zaman içindeki oyunudur. Kant, sanatı duyumların güzel oyunu olarak görür. “Hoşa giden şey duyuları doğrudan etkileyendir.” demiştir.\n\nJohann Wolfgang von Goethe'nin (1749-1832) bilinen en ünlü eseri, operaya da konu olan “Faust”tur. Müziği dinî (kutsal) ve din dışı (dünyevi) olmak üzere ikiye ayırır. Dünyevi müzik kutsal olanla karıştırılmamalı ve tamamen güler yüzlü olmalıdır. Goethe'ye göre müzik, insanları her zaman kilise müziği olarak ritüele, halk müziği olarak dansa yönlendirir.\n\nA. Schopenhauer'a (1788-1860) göre en genel anlamıyla müzik özden söz eder. Schopenhauer müziği sanat kategorisinde en üste koyar ve duygu sanatı olarak ele alır.\n\nBu tarihsel süreç incelendiğinde müziğin hem sanat hem de bir bilim dalı olduğu yadsınamaz bir gerçek olarak karşımıza çıkmaktadır. Müziğin diğer disiplinlerle olan bu yakın ilişkisi müziği sadece bir eğlence aracı olarak görenlere de güzel bir yanıt olsa gerek. Bu açıklamalardan sonra, kendimize, hem bir sanat dalı hem de bilim dalı olan müziğin, hayatımızın ne kadar içinde olduğunu sormamız gerekiyor. Tabii ki bir müzisyenin salt bir yeteneğe ihtiyacı vardır, fakat sizce yukarıda bahsetmiş olduğum bilim insanlarının müzikle ilgilenmeleri ve varoluşsal anlamda müziği çözümlemeleri için üstün yeteneklere ihtiyaçları var mıydı? Hepsi için üstün yetenekli müzisyenler mi demeliyiz? Tabii ki hayır. Onlar sadece fark ettiler. Müzikle ilgilenmek, müziği hayatlarına almak için yeteneğin zorunlu olmadığını fark ettiler. Bu sebeple müziği ya felsefelerine dâhil ettiler ya da matematiklerine. İhtiyacımız olan tek şey farkındalık. İşte bu farkındalıktan sonra eleştirel bir düşünme içerisine girmemiz gerektiğini düşünüyorum. Bu aşamada “sanat – yaratıcılık – yetenek” kalıbının yerini “sanat – yaratıcılık – bilim” kalıbı alabilir. Uğraştığımız bilim dalı ne olursa olsun yaratıcı düşünmelerle sanata ulaşabilir, en azından sanatın içine bir nebze dahi olsa adım atabiliriz. İster bilim insanı olsun, ister sanat insanı, onları yaşadığımız yüzyılda tanıyor olmamızın tek sebebi adım atmış olmalarıdır. Onların eserleri, besteleri, buluşları hâlâ güncel ve değerlidir.",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "qs": [
       {
        "q": "Aşağıdakilerden hangisi yaratıcılık için önemli olan şeylerden biri değildir?",
        "o": [
         "eleştirel bakabilmek",
         "yeni önermelerde bulunabilmek",
         "sıradan fikirleri kabullenmek",
         "problemleri farklı yollardan çözmeye çalışmak"
        ],
        "a": 2,
        "e": "1-xatbosh: yaratuvchanlik uchun odatiy fikrlarni «kabullenememek» — qabul qilmaslik muhim; ularni qabul qilish emas."
       },
       {
        "q": "Yaratıcılık ile ilgili olarak akla gelen isimler arasında aşağıdakilerden hangisi yoktur?",
        "o": [
         "Mozart",
         "Beethoven",
         "Picasso",
         "Sokrates"
        ],
        "a": 3,
        "e": "2-xatboshdagi roʻyxat: Mozart, Beethoven, Edison, da Vinci, Picasso, Escher, Newton, Einstein — Sokrates yoʻq."
       },
       {
        "q": "Aşağıdakilerden hangisi Pisagor'un yaptıklarından biri değildir?",
        "o": [
         "matematik ve gökbilim üzerine çalışmak",
         "müzikal dizinin temelini oluşturmak",
         "psikoloji ile ilgilenmek",
         "sayı ve armoni bağıntısından söz etmek"
        ],
        "a": 2,
        "e": "Pisagor matematika, astronomiya va musiqa bilan shugʻullangan; psixologiya haqida matnda gap yoʻq."
       },
       {
        "q": "Aşağıdakilerden hangisi metinden çıkarılabilir?",
        "o": [
         "İnsanlar, yaratıcılıklarını ne kadar beslerlerse o kadar sanata yaklaşırlar.",
         "Sanat yeteneği doğuştan gelir.",
         "Sonradan yetenek kazanılmaz.",
         "Sanatçı olmak için önce yetişkin olmak gerekir."
        ],
        "a": 0,
        "e": "Oxirgi xatbosh: ijodiy fikrlash bilan har kim sanʼatga yaqinlashadi, buning uchun alohida isteʼdod shart emas."
       },
       {
        "q": "Yaratıcılık, yalnızca sanatçılar ve bilim insanları için değil, herkes için önemli bir beceridir.",
        "a": 2,
        "e": "Matnda yaratuvchanlik «hamma uchun muhim koʻnikma» deb aytilmagan — Verilmemiş."
       },
       {
        "q": "Konfüçyüs, duyguların dışavurumunun seslerle mümkün olduğunu savunmuştur.",
        "a": 0,
        "e": "«Konfüçyüs, duyguların dışa vurumunun seslerle mümkün olduğunu savunarak…» — Doğru."
       },
       {
        "q": "Estetik yargı sorununu ortaya atan ilk kişi Aristo'dur.",
        "a": 1,
        "e": "Matnda estetik hukm masalasini birinchilardan boʻlib Kant koʻtargani aytiladi — Yanlış."
       },
       {
        "q": "Sözleri, müziğin efendisi olarak tanımlayan Platon'dur.",
        "a": 0,
        "e": "Platon haqida: «Sözleri müziğin efendisi olarak tanımlar» — Doğru."
       },
       {
        "q": "Goethe'ye göre dünyevi müzik kutsal olanla karıştırılmamalı ve tamamen güler yüzlü olmalıdır.",
        "a": 0,
        "e": "Goethe haqida: «Dünyevi müzik kutsal olanla karıştırılmamalı ve tamamen güler yüzlü olmalıdır» — Doğru."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "d": "Matnni oʻqing. 30–32 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 33–35: har bir gap qaysi xatboshida (A–E) aytilganini toping.",
      "title": "Bitcoin Hakkında Her Şey",
      "text": "A) İnternet dünyasında son yıllarda popüler bir hâle gelen ve yeni para birimi olarak görülen Bitcoin, birçok tartışmayı ve hukuki olayı beraberinde getiriyor olsa da son zamanlarda oldukça büyük firmalar tarafından destekleniyor. Peki, Bitcoin nedir? Biz de değeri son dönemde inanılmaz bir şekilde artarak yatırımcıların odak noktası hâline gelen bu para birimi hakkında, merak edilenleri sizler için bir araya getirdik. 2008 yılında ortaya çıkan Bitcoin, ilk etapta deneysel bir proje olarak görülüyordu. Dünyanın bir ucundan diğer ucuna internet üzerinden kolayca ödeme yapmayı sağlayan Bitcoin, yıllar içerisinde gelişti ve internet kullanıcılarının vazgeçilmez ödeme birimi hâline gelmeye başladı. Buna karşın, Bitcoin'in bağlı olduğu bir ödeme sistemi veya herhangi bir merkezi bulunmamaktadır. Bitcoin'in kurucusu hakkında bugüne kadar bilinen tek şey takma isminin “Satoshi Nakamoto” olduğuydu. Yakın zamanda Bitcoin kurucusu BBC, Economist ve GQ'ya açıklama yaparak kendini deşifre etti. Açıklamaya göre Bitcoin'i Avustralyalı Craig Wright kurmuş. 1970 doğumlu Craig Wright'ın bilgisayar mühendisi olduğu da açıklamalardaki yerini aldı. Dünya üzerinde 15 milyondan fazla Bitcoin'in döndüğünü belirten Craig Wright, kimliğini bu zamana kadar ünlü olmamak için gizlediğini dile getiriyor.\n\nB) Bu sanal para biriminin bağlı olduğu bir güç veya merkez bulunmadığı için fiyatını tamamen arz ve talep koşulları belirliyor. Normal ekonomi şartlarında olduğu gibi talep artınca fiyat yükselirken, talep azalınca fiyat düşüyor. Ancak, bu sanal para biriminin değeri son yıllarda ciddi bir düşüş yaşamış olsa da Bitcoin'in değerinin tekrar yükselişe geçtiğini rahatlıkla söyleyebiliriz. Bundan yaklaşık 1 yıl önce, 1 BTC yaklaşık 1.361,68 TL seviyesindeydi. 12 Ekim itibarıyla yeni bir rekora imza atan Bitcoin, 18.300 TL seviyesini gördü. Üstelik uzmanlar, Bitcoin'in hâlen hak ettiği seviyede olmadığını ve yükselmeye devam edeceğini savunuyorlar. Yine günümüz ekonomisinden bir örnek vermek gerekirse, dolar veya avro düşünce yüksek oranlarda alım yaparak, yükseldiğinde satan kişiler, sanal para için de aynı yatırımı gerçekleştiriyorlar. Gün içerisinde değerinde ciddi değişimler olabildiği için düşük kurdan alım yapmış olan kişiler 1 günde ciddi kâr elde edebiliyorlar. Bitcoin satın almak veya göndermek için sanal cüzdanlar oluşturmak gerekiyor. BTCTurk tarzı siteler üzerinden oluşturabileceğiniz bu sanal cüzdanlar için herhangi bir sınır bulunmuyor. Yani bir kişi istediği kadar sanal cüzdan oluşturabiliyor. Transfer işlemleri doğrudan sanal cüzdanınızın numarasına yapılıyor. Bunu banka para transferlerinde kullanılan IBAN numarasına benzetebiliriz. Satın aldığınız veya madencilik ile elde ettiğiniz Bitcoin'i, internet üzerinden harcayabilir veya başkalarına gönderebilirsiniz. Ülkemizde yaygın olmasa da Steam gibi popüler internet mağazaları Bitcoin'e geçiş için çalışmalarına devam ediyor.\n\nC) Bu para birimi ile birlikte birçok insanın aklına, mining yani madencilik gelmektedir. Geçtiğimiz yıllarda bu sanal para birimini üretmek isteyen kullanıcılar, bilgisayar donanımlarına yüksek yatırımlar yaparak özellikle ekran kartları sayesinde üretim yapıyordu. Ancak günümüzde bu iş için özel üretilen cihazların satışa sunulması ve bazı ülkelerde çiftlik diye tabir edilen devasa üretim alanlarının kurulması, kişisel olarak madencilik yapmanın artık daha zor bir hâle gelmesine neden oldu. Bilgisayarların harcayacağı elektrik ile oluşacak olan ek maliyet göz önüne alındığında madencilik avantajlı bir yatırım olmaktan da çıktı.\n\nD) Bir diğer alternatif olan Cloud Mining ise belirli firmalarla yapacağınız dönemsel anlaşmalar sonucunda üretim için kullanılan özel donanımlara bir nevi ortak olarak, hiçbir işleme gerek kalmadan kazanç sağlamanızdır. Cloud Mining firmalarına ödeyeceğiniz tutarlar, genellikle 3 veya 6 ay arasında kâr etmenizi sağlıyor. Ancak, son yıllarda çok güvenilir olduğu belirtilen bazı firmaların kapanması insanların bu yatırımları yaparken tereddüt etmesine sebep olmaktadır. Bitcoin'in tamamen sanal bir para birimi olması, herhangi bir banka tarafından basılmaması, Bitcoin hesaplarınıza el konulamaması ve özellikle bir güç tarafından kontrol edilememesi, Bitcoin'in ekonomi uzmanlarınca övgüyle bahsedilen yönleridir. Ancak dijital ve internet kavramları ile bağlantılı olan en büyük tehlike, siber saldırılar, dijital para birimleri için de büyük bir risk oluşturuyor.\n\nE) 6,5 milyar doları geçen pazar değeriyle finansal çevrelerin geleceğinden umutlu olduğu para birimi, maalesef dijital yapıda olması nedeniyle büyük hırsızlıklara konu olabiliyor. Örneğin, geçtiğimiz yıl ocak ayında Slovenya merkezli Bitstamp saldırıya uğramış ve yaklaşık olarak 5 milyon dolar değerinde BTC çalınmıştı. Yine şubat ayında yapılan bir diğer saldırıda, Çin merkezli Bter ele geçirildi ve 1,75 milyon dolar değerinde BTC çalındı. Peki, insanlar Bitcoin alım satım işlemlerine nasıl güveniyorlar? Aslında bu sorunun cevabı hem çok basit hem çok zor. İnternet ortamında her zaman yapılan uyarı sanal para birimi için de geçerli. Virüslere ve bilinmeyen e-postalara karşı dikkatli olmanız gerekiyor. Zira bilgisayarınıza bulaşan bir virüs ile cüzdanınıza ulaşan kötü niyetli bir kişi, tüm paranızı boşaltarak ortadan kaybolabilir. Bu konuda sizlere önerimiz, kullandığınız cüzdanı mutlaka şifrelemeniz, bilgisayarınızı sürekli güvenli tutmanız ve yapacağınız transfer işlemlerinin geri alınamaz olduğunu hiçbir zaman unutmayarak bilinen ve güvenilir platformları tercih etmeniz olacaktır.",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "qs": [
       {
        "q": "Metinde asıl anlatılmak istenen fikir aşağıdakilerden hangisidir?",
        "o": [
         "Bitcoin üretimi oldukça zahmetli ve masraflı bir iştir.",
         "Tartışmalara rağmen Bitcoin talep gören sanal bir paradır.",
         "Bitcoin, deneysel bir projenin ürünü olarak ortaya çıkmıştır.",
         "Bitcoin'in değeri seneden seneye ciddi değişiklik göstermektedir."
        ],
        "a": 1,
        "e": "Butun matn: bahslarga qaramay Bitcoin talab qilinadigan virtual pul — qolgan variantlar faqat bitta xatboshining fikri."
       },
       {
        "q": "Metinden aşağıdakilerden hangisine ulaşılamaz?",
        "o": [
         "Çeşitli firmalar tarafından Bitcoin üretimi yapılmaktadır.",
         "Bazı ekonomistler Bitcoin'e olan talebin artacağını savunmaktadır.",
         "Bitcoin sadece para karşılığında satın alınabilen sanal bir para birimidir.",
         "Bitcoin işlemlerini güvenilir şekilde yapmak için sanal cüzdan oluşturulmalıdır."
        ],
        "a": 2,
        "e": "Bitcoin faqat pulga sotib olinmaydi — uni «madencilik» (mayning) bilan ham olish mumkin (B va C xatboshilar)."
       },
       {
        "q": "Aşağıdakilerden hangisi metinden çıkarılabilir?",
        "o": [
         "Çin merkezli Bitcoin hesaplarında güvenlik açıkları vardır.",
         "Virüsler ve casus yazılımlar Bitcoin hesaplarını etkileyemez.",
         "Devletler hukuki bir sorunda Bitcoin hesaplarına el koyabilir.",
         "Bitcoin hesapları için %100 güvenilir demek mümkün değildir."
        ],
        "a": 3,
        "e": "E xatboshi: oʻgʻirliklar va viruslar xavfi bor — Bitcoin hisoblarini toʻliq xavfsiz deb boʻlmaydi."
       },
       {
        "q": "Bitcoin ile ilgili yatırımlar ve güvenlik önlemleri hakkında yapılan uyarılar hangi paragrafta bulunmaktadır?",
        "a": 4,
        "e": "E xatboshi: viruslar va notanish xatlardan ehtiyot boʻlish, hamyonni shifrlash, ishonchli platformalar — ogohlantirishlar."
       },
       {
        "q": "Bitcoin'in küresel ölçekte internet üzerinden hızlı ve kolay ödeme imkânı sunması hangi paragrafta öne çıkarılmaktadır?",
        "a": 0,
        "e": "A xatboshi: «Dünyanın bir ucundan diğer ucuna internet üzerinden kolayca ödeme yapmayı sağlayan Bitcoin»."
       },
       {
        "q": "Okunabilir durumdaki bir verinin içerdiği bilginin istenmeyen taraflarca anlaşılamayacak bir hâle dönüştürülmesinde kullanılan yöntem hakkında hangi paragrafta kısaca bilgi vardır?",
        "a": 4,
        "e": "Bu usul — shifrlash: E xatboshida «kullandığınız cüzdanı mutlaka şifrelemeniz» deyilgan."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Mahalle muhtarından bir e-posta aldınız:\n\n«Sevgili Mahalle Sakinleri,\n\nMahallemizdeki parkın yenilenmesiyle ilgili bir proje başlatıyoruz. Amacımız, herkesin keyifle vakit geçirebileceği, daha yeşil, temiz ve güvenli bir alan oluşturmak. Sizce parkta neler bulunmalı? Hangi alanlara öncelik verilmeli? Fikirlerinizi bizimle paylaşırsanız çok seviniriz.\n\nSaygılarımla,\nMuhtar Deniz Işık»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Qoʻshniga doʻstona xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "E-pochtani oʻqing. Qoʻshningiz Aren Aydınga park yangilanishi haqidagi hislaringizni va qanday park koʻrishni xohlashingizni yozing (taxminan 50 soʻz).",
      "tr": "Komşunuz Aren Aydın’a parkın yenilenmesiyle ilgili duygularınızı ve nasıl bir park görmek istediğinizi anlatınız.",
      "m": "Merhaba Aren! Muhtarın e-postasını okudun mu? Parkımız yenilenecekmiş, buna çok sevindim. Bence parkta daha çok ağaç ve çiçek olmalı. Çocuklar için güvenli bir oyun alanı, yaşlılar için de gölgeli banklar gerekli. Akşamları yürüyüş yapabileceğimiz aydınlık yollar olsa harika olur. Belki proje için birlikte bir öneri hazırlarız. Sen ne düşünüyorsun? Görüşürüz!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|aren"
       ],
       [
        "His-tuygʻu",
        "sevin|mutlu|heyecan|harika|güzel|üzül|hoşuma"
       ],
       [
        "Qanday park",
        "ağaç|çiçek|oyun|bank|yeşil|temiz|güvenli|alan|yol"
       ],
       [
        "Xayrlashish",
        "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"
       ]
      ]
     },
     {
      "id": "1.2",
      "t": "1.2-topshiriq · Rasmiy xat",
      "min": 120,
      "max": 150,
      "lv": "B1",
      "ctx": 1,
      "d": "Mahalla raisi (muxtor) ga rasmiy xat yozing: park loyihasi haqidagi hislaringiz va qanday park koʻrishni xohlashingizni batafsil tushuntiring (120–150 soʻz).",
      "tr": "Mahalle muhtarına bir mektup yazınız. Park projesiyle ilgili duygularınızı ve nasıl bir park görmek istediğinizi ayrıntılı biçimde açıklayınız.",
      "m": "Sayın Muhtar Deniz Işık,\n\nMahallemizdeki parkın yenilenmesiyle ilgili e-postanızı büyük bir memnuniyetle okudum. Uzun zamandır bu parkı kullanan bir mahalle sakini olarak böyle bir projenin başlatılmasından çok mutluyum ve fikirlerimi paylaşmak istiyorum.\n\nÖncelikle parkın daha yeşil olması için yeni ağaçlar dikilmesini ve çim alanların genişletilmesini öneriyorum. Şu anda parkta gölge çok az olduğu için yaz aylarında oturmak neredeyse imkânsız. Ayrıca çocuk oyun alanının yumuşak bir zeminle yenilenmesi gerektiğini düşünüyorum, çünkü mevcut oyuncaklar oldukça eski ve güvenli değil. Akşam saatlerinde parkın daha iyi aydınlatılması da güvenlik açısından önemli. Yaşlılar için banklar ve küçük bir spor alanı olursa her yaştan insan burada keyifle vakit geçirebilir. Bunların yanı sıra çöp kutularının sayısının artırılması ve köpek sahipleri için ayrı bir alan oluşturulması parkı daha temiz hâle getirebilir.\n\nÖnerilerimi dikkate alacağınızı umuyor, projede emeği geçen herkese teşekkür ediyorum.\n\nSaygılarımla,\nBir mahalle sakini",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|muhtar"
       ],
       [
        "Loyihaga munosabat",
        "memnun|mutlu|sevin|heyecan|destekl|teşekkür"
       ],
       [
        "Batafsil takliflar",
        "öner|olmalı|yapılmasını|olmasını|gerek"
       ],
       [
        "Sabab va misol",
        "çünkü|için|nedeniyle|örneğin|bu yüzden"
       ],
       [
        "Rasmiy ohang",
        "rica|umuyor|bekliyorum|dikkate|teşekkür ederim|teşekkür ediyorum"
       ],
       [
        "Rasmiy yakun",
        "saygılarımla|saygılarımızla|iyi çalışmalar"
       ]
      ]
     },
     {
      "id": "2",
      "t": "2-topshiriq · Forumga post (blog)",
      "min": 180,
      "max": 200,
      "lv": "B2",
      "d": "Sayohatchilar forumidagi muhokamaga post yozing: «Atrof-muhitni asrash shaxslarning vazifasimi yoki davlatlarningmi?» Fikringizni dalillar va misollar bilan asoslang (180–200 soʻz).",
      "tr": "Gezginler için düzenlenen bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Çevreyi korumak bireylerin mi yoksa devletlerin mi sorumluluğundadır?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Gezgin arkadaşlar, merhaba! Bu soruyu okuyunca son yolculuğum aklıma geldi. Geçen yaz gittiğim bir sahil kasabasında plajlar plastik şişelerle doluydu. O gün kendime şunu sordum: Bu durumdan kim sorumlu?\n\nBence çevreyi korumak hem bireylerin hem de devletlerin görevidir; ancak en büyük sorumluluk devletlere düşer. Çünkü fabrikaların atıklarını denetlemek, toplu taşımayı geliştirmek ve geri dönüşüm sistemleri kurmak ancak devletin gücüyle mümkündür. Ormanları yangınlardan korumak ve temiz enerjiye yatırım yapmak da büyük bütçeler gerektirir; hiçbir birey tek başına bir nehri temizleyemez. Örneğin bazı ülkelerde plastik poşetler yasaklandıktan sonra denizlerdeki çöp miktarı kısa sürede azaldı.\n\nÖte yandan bireylerin rolünü küçümsememek gerekir. Biz gezginler her gün küçük kararlar veriyoruz: Tek kullanımlık şişe yerine matara taşıyabilir, kısa mesafeleri yürüyerek gidebilir, gittiğimiz yerlerde çöplerimizi geride bırakmayabiliriz. Milyonlarca insanın bu küçük alışkanlıkları bir araya gelince büyük bir fark yaratır. Geçen ay bir dağ köyünde gönüllülerle birlikte patikalardaki çöpleri topladık ve bir günde onlarca torba doldurduk. Üstelik devletler de genellikle halkın istediği değişiklikleri yapar.\n\nSonuç olarak devletler kuralları koymalı, bireyler ise bu kurallara uymakla kalmayıp başkalarına örnek olmalıdır. Siz ne düşünüyorsunuz? Yolculuklarınızda çevre için neler yapıyorsunuz? Yorumlarda paylaşırsanız sevinirim.",
      "need": [
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|katılıyorum|katılmıyorum"
       ],
       [
        "Dalil va misol",
        "örneğin|mesela|çünkü|nedeniyle|sebebiyle|bu yüzden"
       ],
       [
        "Ikkinchi tomon",
        "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz ne düşünüyorsunuz|yorum|paylaş|arkadaşlar|sizce"
       ],
       [
        "Xulosa",
        "sonuç olarak|kısacası|özetle|sonuçta"
       ]
      ]
     }
    ]
   },
   "s": {
    "parts": [
     {
      "t": "1.1-qism · Oʻzingiz haqingizda",
      "prep": 5,
      "talk": 30,
      "lv": "B1",
      "d": "Uchta savolga javob bering. Har biriga 30 soniya vaqt bor. Toʻliq gaplar bilan, misol keltirib gapiring.",
      "qs": [
       {
        "q": "Mahallenizden bahsedebilir misiniz?",
        "kw": "mahalle|komşu|park|sakin|market|fırın|ev|sokak|otur|yaşa",
        "m": "Şehrin merkezine yakın, sakin bir mahallede oturuyorum. Mahallemizde küçük bir park, bir fırın ve birkaç market var. Komşularımız çok cana yakın; bayramlarda birbirimizi ziyaret ediyoruz. Tek sorun, akşamları park yeri bulmanın zor olması."
       },
       {
        "q": "En sevdiğiniz yemek nedir?",
        "kw": "yemek|sev|pilav|et|tat|lezzet|anne|aile|yap|pişir",
        "m": "En sevdiğim yemek, annemin yaptığı Özbek pilavı. İçinde pirinç, havuç, et ve nohut var. Cuma günleri bütün aile bir araya gelip pilav yiyoruz. Bu yemeğin tadı çok güzel, ayrıca bana çocukluğumu hatırlatıyor."
       },
       {
        "q": "En son kimden hediye aldınız?",
        "kw": "hediye|al|doğum günü|arkadaş|aile|ver|mutlu|sürpriz|kitap",
        "m": "En son geçen ay doğum günümde en yakın arkadaşımdan hediye aldım. Bana güzel bir kitap ve el yapımı bir ayraç verdi. Çok mutlu oldum, çünkü o kitabı uzun zamandır okumak istiyordum. Ben de onun doğum gününde ona bir sürpriz hazırlayacağım."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "lokanta",
       "evyemek"
      ],
      "lv": "B1",
      "d": "Ikki rasmga qarang va savollarga javob bering. Birinchi savolga 45 soniya, qolganlariga 30 soniyadan vaqt bor.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|lokanta|restoran|aşçı|tepsi|ev|sofra|tabak|pilav|et|patates|salata|ekmek|çay|karşılaştır|farklı",
        "m": "Birinci resimde bir lokanta görüyorum. Tezgâhta tepsilerde birçok hazır yemek var ve aşçı bir tabağa yemek koyuyor. İkinci resimde ise evde kurulmuş bir sofra var: patatesli et yemeği, pilav, salata, yoğurt, ekmek ve çay. Lokantada çeşit fazla ve yemek hızlıca alınabiliyor; evdeki sofra ise daha sade ama daha sıcak ve samimi görünüyor."
       },
       {
        "q": "Sizce ev yemekleri daha faydalı mı?",
        "kw": "ev|faydalı|sağlık|sağlıklı|yağ|tuz|taze|malzeme|lokanta|bence|çünkü",
        "m": "Bence evet, ev yemekleri genellikle daha faydalı. Çünkü evde hangi malzemeyi kullandığımızı biliyoruz ve daha az yağ, daha az tuz koyabiliyoruz. Lokantalarda ise yemekler lezzetli olsun diye çok yağ kullanılabiliyor. Elbette iyi lokantalar da var, ama her gün dışarıda yemek sağlık için iyi değil."
       },
       {
        "q": "Restoranda yemek yemek mi yoksa ev yemekleri mi daha pahalı geliyor?",
        "kw": "pahalı|ucuz|ekonomik|para|fiyat|restoran|lokanta|ev|bütçe|zaman",
        "m": "Bana göre restoranda yemek yemek çok daha pahalı. Bir kişinin lokantada ödediği parayla evde bütün aileye yemek yapılabilir. Ancak evde yemek yapmak zaman ve emek istiyor. Yine de bütçeyi düşünürsek ev yemekleri daha ekonomik."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "mutlu"
      ],
      "lv": "B2",
      "d": "Rasmga qarang. Bir daqiqa tayyorlaning, keyin ikki daqiqa davomida uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Sizce mutluluk nedir?",
         "Mutlu olmak için neler yapabiliriz?",
         "İnsanlar hep mutlu olabilir mi?"
        ],
        "kw": "mutlu|mutluluk|huzur|sevgi|aile|arkadaş|doğa|sağlık|hayat|üzüntü|an|özgür",
        "m": "Resimde gün batımında, çiçekli bir çayırda duran genç bir kadın görüyorum. Başında hasır bir şapka var, kollarını iki yana açmış ve güneşe bakıyor; çok özgür ve huzurlu görünüyor.\n\nBence mutluluk, sahip olduklarımızın değerini bilmek ve içimizde huzur hissetmektir. Mutluluk her zaman büyük başarılar ya da pahalı şeyler değildir. Sevdiklerimizle içilen bir çay ya da güzel bir manzara da bizi mutlu edebilir.\n\nMutlu olmak için önce sağlığımıza dikkat etmeliyiz: düzenli uyumak, spor yapmak ve doğada vakit geçirmek ruhumuza iyi gelir. Ayrıca ailemize ve arkadaşlarımıza zaman ayırmalı, başkalarına yardım etmeliyiz, çünkü başkasını mutlu eden insan genellikle kendisi de mutlu olur. Kendimizi sürekli başkalarıyla karşılaştırmamalıyız.\n\nPeki insanlar hep mutlu olabilir mi? Bence hayır. Hayatta üzüntü, kayıp ve stres de var ve bunlar çok doğal. Hatta üzüntüyü yaşamadan mutluluğun değerini anlamak zor. Önemli olan, zor zamanlarda umudumuzu kaybetmemek ve küçük güzel anları fark edebilmektir."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Fikrni ikki tomondan muhokama qiling va oʻz qarashingizni ayting. Jadvaldagi dalillardan foydalanishingiz mumkin.",
      "qs": [
       {
        "q": "«Televizyon izlemek bilgi ve kültür kazandırır mı?»",
        "pro": [
         "Eğitici yayınlar sayesinde bilgi edinilir.",
         "Ailece keyifli vakit geçirilir.",
         "Reklamlar sayesinde alışveriş kolaylaşır."
        ],
        "con": [
         "Aşırı izlemek sağlığa zararlıdır.",
         "Programların çoğu niteliksizdir.",
         "İnsanı tembelleştirebilir."
        ],
        "kw": "televizyon|program|bilgi|kültür|belgesel|eğitici|aile|reklam|sağlık|tembel|zararlı|niteliksiz|izle",
        "m": "Televizyonun bilgi ve kültür kazandırıp kazandırmadığı uzun zamandır tartışılan bir konudur ve bu konuda iki farklı görüş var.\n\nBir yandan televizyonun önemli faydaları olduğunu kabul etmek gerekir. Belgeseller, haber programları ve eğitici yayınlar sayesinde evden çıkmadan dünyanın farklı yerlerini, tarihini ve kültürlerini öğrenebiliyoruz. Örneğin bir doğa belgeseli, çocuklara hayvanları ders kitabından çok daha etkili bir şekilde tanıtabilir. Ayrıca akşamları ailece film izlemek, aileyi bir araya getiren keyifli bir etkinliktir. Bazı insanlar reklamlar sayesinde yeni ürünlerden haberdar olduklarını ve alışverişin kolaylaştığını da söylüyor.\n\nÖte yandan madalyonun bir de öbür yüzü var. Programların büyük bir kısmı niteliksiz; pek çok dizi ve yarışma izleyiciye bir şey katmıyor. Üstelik saatlerce ekran karşısında oturmak sağlığa zarar veriyor ve insanı tembelleştiriyor; kitap okumaya ya da spora ayrılacak zaman azalıyor. Reklamlar da çoğu zaman gereksiz tüketimi teşvik ediyor.\n\nBence televizyon kendi başına ne iyi ne de kötüdür; önemli olan onu nasıl kullandığımızdır. Sınırlı sürede ve doğru programlar seçilerek izlenirse bilgi ve kültür kazandırabilir. Ancak gelişigüzel ve saatlerce izlenirse faydadan çok zarar getirir. Kısacası seçici bir izleyici olmak gerekir."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b2",
   "tr": "2. Bilet",
   "uz": "2-bilet",
   "free": true,
   "r": {
    "min": 60,
    "parts": [
     {
      "t": "1-qism · Boʻsh joylar",
      "k": "mc",
      "lv": "B1",
      "d": "Matnni oʻqing va boʻsh joylarni (1–6) pastdagi soʻzlar (A–H) bilan toʻldiring. Har bir soʻz bir marta ishlatiladi, ikkita soʻz ortiqcha.",
      "title": "Münir Özkul",
      "text": "Münir Özkul, Türk sinemasının en büyük oyuncularından birisidir. Bizler onu daha çok “Kel Mahmut” (1) ___ tanırız. Çünkü Münir Özkul, Hababam Sınıfı filminde müdür yardımcısı rolündedir ve kafası biraz keldir. Öğrenciler de (2) ___ ona “Kel Mahmut” lakabını vermişlerdir. Münir Özkul 15 Ağustos 1925 tarihinde İstanbul’un Bakırköy semtinde dünyaya gelmiştir. Babası paşa, annesi de paşa kızıdır. İkisi de Münir Özkul’un paşa olmasını istemiş ama o hep oyuncu olmak istediğini dile getirmiştir. Bir gün katıldığı bir televizyon programında “15 yaşıma kadar paşa olarak büyüdüm ama paşa olamayacağımı anladım.” demiştir.\n\nMünir Özkul her zaman okuldan kaçan, üç yıllık lise dönemini sekiz farklı lisede ve sekiz yılda bitiren bir öğrenciydi. Okulda çok (3) ___ olan Özkul, bu zamanlarda tiyatroya merak salmıştı. Kariyer hayatına 1940 yılında Bakırköy Halkevinde başladı. Mahcuplar isimli oyun onun oynadığı ilk oyundu. Bu oyunda hizmetçi rolündeydi. Münir Özkul tiyatrodaki rolünü utanmadan oynamış ve herkesi kendine hayran bırakmıştı.\n\nTiyatroda onlarca oyunda rol alan Münir Özkul, sinemada 200’den fazla filmde oynamıştır. Bu filmlerden en bilineni ise Hababam Sınıfı’dır. Hababam Sınıfı, Özel Çamlıca Lisesinin en (4) ___ sınıfıydı. Münir Özkul da bu lisede müdür yardımcısıydı. Öğrenciler ona “Kel Mahmut” derlerdi. Kel Mahmut, o çalışma gücü varken çalışmayan sınıfa doğruyu öğretebilmek için çok zorlandı. (5) ___ bazen hasta oldu bazen de işinden istifa etti. Öğrencileri onu, o da öğrencilerini her zaman çok sevdi.\n\nMünir Özkul 2003 yılında demans hastası oldu. Bu tarihten sonra evinden çıkmak ve kimseyle görüşmek istemedi. (6) ___ geçmişini unuttu. 5 Ocak 2018’de Beyoğlu’nun Cihangir semtindeki evinde 92 yaşında hayatını kaybetti. O her şeyi unuttu ama biz onu çok iyi hatırlıyoruz ve Kel Mahmut’u çok seviyoruz.",
      "o": [
       "utangaç",
       "göreviyle",
       "bu uğurda",
       "olarak",
       "onun sayesinde",
       "bu bakımdan",
       "haylaz",
       "giderek"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 3,
        "e": "«“Kel Mahmut” olarak tanırız» — uni «Kel Mahmut» sifatida (nomi bilan) bilamiz: «olarak» — sifatida."
       },
       {
        "q": "2. boşluk",
        "a": 5,
        "e": "Boshi biroz kal boʻlgani uchun oʻquvchilar «bu bakımdan» — shu jihatdan unga «Kel Mahmut» laqabini qoʻyishgan."
       },
       {
        "q": "3. boşluk",
        "a": 0,
        "e": "«Okulda çok utangaç olan Özkul» — maktabda juda uyatchan boʻlgan Özkul; keyingi gap bunga qarshi qoʻyilgan: teatrda rolini «utanmadan» — uyalmasdan oʻynagan."
       },
       {
        "q": "4. boşluk",
        "a": 6,
        "e": "Hababam Sınıfı — litseyning eng «haylaz» (shoʻx, intizomsiz) sinfi: keyin sinf oʻqimasligi aytiladi («çalışmayan sınıf»)."
       },
       {
        "q": "5. boşluk",
        "a": 2,
        "e": "«Bu uğurda» — shu yoʻlda (sinfga toʻgʻrisini oʻrgataman deb) baʼzan kasal boʻldi, baʼzan ishdan ketdi."
       },
       {
        "q": "6. boşluk",
        "a": 7,
        "e": "Demans kasalligi bilan u «giderek» — asta-sekin, borgan sari oʻtmishini unutdi. Ortiqcha soʻzlar: «göreviyle», «onun sayesinde»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Eʼlonlarni (7–14) va vaziyatlarni (A–J) oʻqing. Har bir eʼlonga mos vaziyatni tanlang. Har biri bir marta ishlatiladi, ikkitasi ortiqcha.",
      "o": [
       "İş ortağınız sadece internet üzerinden bilet almak isteyenlere daha ucuz uçuşlar sunan bir hava yolu servisi arıyor.",
       "Bir iş arkadaşınız, kendisi ve partneri için mart ayında fiyat indirimleri olan bir otel arıyor.",
       "Patronunuz oldukça uzun boylu ve genellikle uçakta oturmayı rahatsız buluyor.",
       "Telefonla araç kiralama bilgisi almak için beklemekten nefret ediyorsunuz ve arama yapmadan bu işlemi yapabileceğiniz bir şirket tercih ediyorsunuz.",
       "Çevrim içi rezervasyonlarda fiyat indirimi sunan bir otel şirketi arıyorsunuz.",
       "İlkbaharın başlarında hafta sonu için Avrupa’ya seyahat etmeyi planlıyorsunuz.",
       "Asistanınız hafta sonu için düşük fiyatlar sunan bir otel arıyor.",
       "İş arkadaşınız ilkbaharda 100 dolardan düşük ücretli biletle Florida’ya seyahat etmek istiyor.",
       "Bir iş arkadaşınız, yolcuların rahatlamasına yardımcı olan hizmetler sunan bazı hava yolu şirketleri olduğunu duymuş.",
       "Yöneticiniz önemli bir iş toplantısına katılmak için tek yön uçuş bileti arıyor."
      ],
      "qs": [
       {
        "q": "Türk Hava Yolları: Türkiye’deki müşterilerine seçili destinasyonlarda %5’e varan indirim sunuyor. Biletler yalnızca şirketin internet sitesinden satın alınabilir. 30 Eylül’e kadar olan seyahatler için hemen çevrim içi rezervasyon yapın.",
        "a": 0,
        "e": "Chegirma faqat internet orqali sotilgan chiptalarga — A: faqat onlayn chipta oluvchilarga arzon parvoz."
       },
       {
        "q": "Yakamoz: Hafta sonları hariç olmak üzere 1 Nisan’a kadar oda fiyatlarında %20 ile %40 arasında indirim yaptı. Bu indirim, 37 şehirdeki otellerinde geçerlidir.",
        "a": 1,
        "e": "Mehmonxona, 1-aprelgacha (yaʼni mart oyida) xonalarga chegirma — B. Dam olish kunlari chegirma yoʻq, shuning uchun G emas."
       },
       {
        "q": "JetEast Airways: Mayıs ayında New York ile hem Denver hem de Seattle arasında günlük direkt uçuşlara başlayacak. Gidiş-dönüş ücretleri 198 dolardan başlayan fiyatlarla 30 Mart’a kadar satışta olup 14 Haziran’a kadar geçerlidir. Tek yön normal bilet fiyatları ise bazı kısıtlamalarla birlikte 129 ila 249 dolar arasındadır.",
        "a": 9,
        "e": "Bir tomonlama (tek yön) chiptalar narxi aytilgan — J: rahbar muhim uchrashuvga bir tomonlama chipta izlayapti."
       },
       {
        "q": "Zulano Airlines: ABD filosundaki 450 uçakta “Economy Plus” koltuk düzenine geçiş yaptı. Bu kapsamda bir koltuk sırası kaldırılarak bazı sıralarda daha fazla diz mesafesi sağlanacak. Haziran başına kadar 609 uçaklık ABD filosunun yarısının bu şekilde güncellenmesi planlanıyor.",
        "a": 2,
        "e": "Oʻrindiqlar orasida tizza uchun koʻproq joy — C: boʻyi baland, samolyotda oʻtirish noqulay boʻlgan boshliq."
       },
       {
        "q": "Güneşli Bahçe: Yaz dönemi için oda fiyatlarında %10 indirim sunuyor. Bu indirim, 30 Nisan’dan önce internet üzerinden yapılan işlemler için geçerlidir. Daha fazla bilgi için otelin internet sitesini ziyaret edebilirsiniz.",
        "a": 4,
        "e": "Internet orqali bron qilinganda chegirma beradigan mehmonxona — E."
       },
       {
        "q": "Sabiha Gökçen Havalimanı: Terminal A’daki müşterilere, hafta içi günlerde 15 Mart’a kadar ücretsiz omuz masajı yapılacaktır. Hizmet saatleri: 07.00–10.30 ve 15.30–18.00.",
        "a": 8,
        "e": "Yoʻlovchilarga bepul yelka massaji — dam oldiruvchi xizmat: I."
       },
       {
        "q": "Bravo American: Florida çıkışlı uluslararası uçuşlarını şirketin internet sitesi üzerinden ya da büyük şehirlerdeki birçok acentesi aracılığıyla satışa sunmuştur. Bu kampanya yalnızca 12 Mart’a kadar devam edecektir. Uçuşlar cuma, cumartesi ve pazar günleri için geçerlidir.",
        "a": 5,
        "e": "Xalqaro reyslar, kampaniya 12-martgacha (bahor boshi), parvozlar juma–yakshanba (dam olish kunlari) — F: bahor boshida dam olish kunlari Yevropaga safar."
       },
       {
        "q": "Victor Airlines: Phoenix, Arizona gidiş ve dönüş uçuşlarda ABD’deki tüm büyük havalimanlarına tek yön 99 dolardan başlayan kampanyalı fiyatlar sunuyor. Biletlerin, 23 Mayıs’a kadar yapılacak seyahatler için en az 7 gün önceden ve 15 Mart’a kadar satın alınması gerekmektedir. Biletleri çevrim içi satın alabilir veya şirketin müşteri hattını arayabilirsiniz.",
        "a": 7,
        "e": "AQShning barcha yirik aeroportlariga (Florida ham) 99 dollardan, safarlar 23-maygacha (bahor) — H. Ortiqcha vaziyatlar: D va G."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Oltita xatboshini (I–VI) oʻqing va har biriga mos sarlavhani tanlang (A–H). Har bir sarlavha bir marta ishlatiladi, ikkitasi ortiqcha.",
      "title": "Nükleer Santraller Yararlı mı, Zararlı mı?",
      "o": [
       "Enerji Gereksinimi Karşısında Nükleer Çözüm",
       "Araştırmalardaki Saptanan Yeni Kuram",
       "Nükleer Teknolojinin Tarihsel Gelişimi",
       "Nükleer Reaktörlerde Enerji Üretim Sürecinin İşleyişi",
       "Nükleer Enerjinin Yıkıcı Etkileri",
       "Nükleer Enerjinin Verimliliği",
       "Enerji Kaynakları Üzerindeki Küresel Rekabet",
       "Nükleer Enerjinin İstikbaline Yönelik Tartışmalar"
      ],
      "qs": [
       {
        "h": "I. paragraf",
        "q": "İnsanoğlunun, gelişen teknoloji ile enerji ihtiyacı artmıştır. Bu ihtiyaç ülkeleri; madenlere, petrol paylaşımına dayalı çatışmalara, doğal kaynakları yok etmeye yönlendirmiştir. Ülkelerin nüfuslarının artması, tüm cihazların elektrik ile çalışması, elektrik enerjisine olan ihtiyaç, gelişmiş teknolojiye sahip ülkeleri nükleer enerjiye sevk etmiştir. Nükleer enerji, günümüz dünya elektrik ihtiyacının yaklaşık %17’sini karşılamaktadır. Bazı ülkeler enerjilerinin büyük bir kısmını nükleer santrallerden üretmektedir. Uluslararası Atom Enerjisi Ajansı verilerine göre Fransa, elektrik enerjisinin %75’ini nükleer enerjiden sağlamaktadır. Dünya çapında 400’den fazla nükleer santral bulunurken bunların 100’den fazlası sadece Amerika’dadır.",
        "a": 0,
        "e": "Energiyaga ehtiyoj ortgani va davlatlar yadro energiyasiga oʻtgani — A."
       },
       {
        "h": "II. paragraf",
        "q": "Nükleer enerji ile ilgili ilk çalışmalar, 1934’te İtalyan bilim insanı Enrico Fermi tarafından yapılmıştır. Fermi, Roma’da yaptığı deneyler sonucunda nötronların, çoğu atom türünü bölebileceğini bulmuştur. İtalya’dan sonra 1938’de Almanya’da Otto Hahn ve Fritz Strassmann, radyum ve berilyum içeren Baryum-56 elementini keşfetmiştir. Bu çalışmalarını, Nazi Almanyası’ndan kaçmak zorunda kalan Avusturyalı bilim insanı Lise Meitner’e göstermişler; Meitner de Einstein’ın E = mc² formülünü kullanıp enerji çıkışını bularak hem fisyonu hem de kütlenin enerjiye dönüşümü teorisini ispatlamıştır. Hahn, Strassmann ve Meitner, kontrollü bir ortamda kendini uzun bir süre canlı tutabilecek zincirleme reaksiyon olasılığını araştırmış ve bu reaksiyon sonucu atomun büyük bir enerji ortaya çıkararak bölündüğünü ispat etmiştir.",
        "a": 1,
        "e": "Fermi, Hahn, Strassmann va Meitnerning tajribalari, boʻlinish (fisyon) nazariyasi isbotlangani — B: tadqiqotlarda aniqlangan yangi nazariya."
       },
       {
        "h": "III. paragraf",
        "q": "Enrico Fermi ve Leo Szilard 1941’de zincirleme uranyum reaksiyonuna uygun bir reaktör tasarlamış; 1942’de Fermi ve ekibi Chicago Üniversitesinde bir araya gelerek dünyanın ilk reaktörünü, Chicago-1’i açmışlardır. 20 Aralık 1942’de Chicago’da tanıtımı yapılan ilk nükleer reaktör kendini besleyebilir duruma gelmiş ve dünya nükleer çağa girmiştir. Amerika Birleşik Devletleri’nde ilk büyük nükleer çalışmalar Manhattan Projesi adı altında yürütülmüştür. 1946’da ise sivil amaçlı nükleer araştırmalar için ABD’de AEC (Atomik Enerji Komisyonu) kurulmuştur. 1951’de Arco’da ilk elektrik üreten reaktör açılmıştır. 1957’de ise ticari olarak elektrik üreten ilk santral Shippingport, Pensilvanya’da tam üretime geçmiştir. Nükleer çalışmalar sadece Amerika’da yapılmamış; Rusya da 1954’te Obninsk’te küçük bir nükleer santral çalıştırmaya başlamıştır.",
        "a": 2,
        "e": "1941–1957 yillar: birinchi reaktor, AEC, birinchi stansiyalar — C: tarixiy rivojlanish."
       },
       {
        "h": "IV. paragraf",
        "q": "Nükleer santralde enerji, istasyonun merkezindeki reaktörün içinde üretilen ısıyla sağlanır. Bu ısı, uranyum atomunun zincirleme reaksiyonu sonucu elde edilir. Bu reaksiyon kontrollü bir şekilde yapılır. Nötronların sürati önce moderatörden geçirilerek yavaşlatılır ve böylece diğer çekirdekleri parçalamaları kolaylaştırılmış olur. Reaktörde, açığa çıkan nötronları emme yeteneği olan kontrol çubukları vardır; bu çubuklar nötronları bırakarak veya çekerek reaksiyonu denetler. Isı, reaktörün çevresini saran gaz tabakası tarafından emilir. Isınan gaz, ısı değiştiricisi de denilen eşanjöre alınır. Bunlara ısı değiştirici denmesinin nedeni, gazda bulunan ısıyı ufak boruların içindeki suya vermeleridir. Eşanjördeki su, aşırı ısınma sonucu buharlaşır. Bu şekilde oluşan buhar sadece yüksek bir ısıya değil, aynı zamanda yüksek bir basınca da sahiptir. Bu yüksek basınçlı ve sıcak buhar kalın borular aracılığıyla türbinlere yollanır. Türbinin içinde bulunan pervane basınçlı buharla döner; türbin jeneratöre bağlıdır ve süratle dönünce enerji üretir. Kullanılan buhar yeniden soğutularak su hâline gelir ve döngü yeniden başlar.",
        "a": 3,
        "e": "Reaktorda issiqlik, bugʻ, turbina va generator qanday ishlashi — D: energiya ishlab chiqarish jarayoni."
       },
       {
        "h": "V. paragraf",
        "q": "Nükleer santrallerden çıkan radyoaktif atıklar, rüzgârın ve yağmurun yardımıyla atmosfere, denizlere, göllere ve toprağa karışır. Böylece doğa olaylarıyla bitki örtüsüne ve sulara karışan radyoaktif maddeler insan vücuduna kolayca ulaşır. Nükleer reaktörlerin çalışması sırasında atık olarak ortaya çıkan plütonyum çok zehirli ve kanser yapıcıdır; doğada on binlerce yıl yok olmadan kalabilir. Açığa çıkan bir diğer radyoaktif madde olan stronsiyum, yağış yoluyla bitkilere, oradan da hayvanların sütüne geçerek insanlara bulaşır ve kan kanserine (lösemi) yol açar. Stronsiyumun 280 yıl ömrü vardır. Radyoaktif madde olan sezyum da besin yoluyla insan vücuduna girer ve tiroit bezi kanserine, çocuklarda büyüme aksaklıklarına ve genetik bozukluklara neden olur. 1986 yılında Çernobil’de meydana gelen nükleer kazada, radyasyonun zararlarına uzun yıllar rastlanmıştır. Nükleer santraller kurulumu uzun süren ve yüksek maliyetli olan tesislerdir. Ömrünü tamamlayan tesislerin sökülmesi işlemi de uzun süreli ve oldukça risklidir. Ayrıca dünyada şu ana kadar radyoaktif atıkların güvenle saklanabilmesine yönelik bir formül bulunabilmiş değildir. Doğa olaylarının (deprem, tsunami vb.) çokça yaşandığı dünyamızda nükleer santraller sürekli kaza tehlikesi taşımaktadırlar.",
        "a": 4,
        "e": "Radioaktiv chiqindilar, saraton, Chernobil — E: vayron qiluvchi taʼsirlar."
       },
       {
        "h": "VI. paragraf",
        "q": "Nükleer enerji santralleri insanlığın enerji ihtiyacını karşılamaktadır. 1 kg uranyumun vereceği enerji, 25 ton kömürün yanmasıyla elde edilir. Uranyum çok daha fazla enerji üretebilir ve işlem sırasında uranyumun sadece %1’i kullanılır. Günümüzde birçok ülkede nükleer santral yapımı ve kullanımı, çevre örgütlerince engellenmeye çalışılmaktadır. Bunun nedeni, Çernobil Nükleer Santralinde meydana gelen kazanın doğayı ve insan hayatını olumsuz etkilemesidir. Oysa son derece gelişmiş teknolojiyle yapılan bir nükleer santralin birçok yararı vardır. Fransa, Almanya, İtalya, İngiltere, ABD, bazı İskandinav ülkeleri, Bulgaristan, Rusya, Ermenistan ve daha birçok ülkenin vazgeçilmez enerji kaynağı nükleer enerjidir. Nükleer reaktörler 3 türe ayrılırlar: araştırma reaktörleri, elektrik üreten güç reaktörleri ve plütonyum üreten reaktörler. Araştırma reaktörlerinden tıpta ve kimya sanayisinde, izotop, gama ışınları ve nötron üretiminde yararlanılır. Bu reaktörlerin güçleri düşürülmüştür ve zararları yok denecek kadar azdır. Güç reaktörlerinin en önemli özelliklerinden biri verimliliktir. Nükleer santraller diğer termik santraller kadar çevreye zarar vermezler. Örnek vermek gerekirse İsveç’teki nükleer santrallerin karbondioksit salınımı saatte 29 kg iken bu rakam termik santrallerde 890 kg’ı bulmaktadır. Ayrıca 3 termik santralin ürettiği enerjiyi 1 nükleer santral tek başına üretmektedir.",
        "a": 5,
        "e": "1 kg uran = 25 tonna koʻmir, bitta yadro stansiyasi 3 ta issiqlik stansiyasi oʻrnini bosadi — F: samaradorlik. Ortiqcha: G va H."
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "B2",
      "d": "Matnni oʻqing. 21–24 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 25–29: gap matnga mos kelsa — «Doğru», zid boʻlsa — «Yanlış», matnda bu haqda maʼlumot boʻlmasa — «Verilmemiş».",
      "title": "Şamanizm",
      "text": "Şamanizm, özellikle Asya toplumlarında sıklıkla görülen, ruhlarla insanlar arasında aracılık yaptığı ve hastaları iyileştirme gücüne sahip olduğu kabul edilen Şamanlar çevresinde yoğunlaşan bir inanç sistemidir. Şamanizm ata ruhlarına ve doğa varlıklarına tapınmaya dayanan eski bir Asya dinidir. On üçüncü yüzyılda Avrupalı gezginlerin Mançu-Tunguz halklarından duydukları Şaman kelimesi, daha sonra Sibirya sihirbazlarına verilen bir isim olarak yaygınlaşmıştır. Şamanizm ise genellikle Sibirya kavimlerinin dinî inançlarını ve bu inançlara bağlı olarak dinî merasimlerini ifade eden bir terim olmuştur. Çok geniş bir alana yayılan Şamanizm, Türk-Moğol kültür tarihinde önemli bir yer tutmaktadır.\n\nÇin kaynaklarından anlaşıldığına göre eski Orta Asya Şamanizminin temelleri, Gök Tanrı, güneş, yer, su, atalar ve ocak, yani ateş kültlerine dayanmaktaydı. Bu anlamda, Asya halklarının inandığı Şamanlığın temelinde, insanın ve doğanın birlik-beraberlik içerisinde olması ve bunların birbirleriyle uyumlu olması düşüncelerinin yattığını söylemek yanlış olmayacaktır. Şamanizm’de, evren, dünya; insanlar, hayvanlar ve bitkiler âlemi bir bütün olarak düşünülürdü. Dünya ve Gök, yaratma eylemini birlikte ve iş birliği hâlinde gerçekleştirmekteydi. Bunlar bütün varlıkların yaratıcısı olmalarından dolayı kutsaldı. İşte, bu yüzden, Asya’nın göçebe halklarında Gök ile Yer’i, Su’yu kutsal sayma ve bunlara saygı gösterme, inanışın özünü oluşturuyordu. Bu sebeple de dağın eteğinde ya da zirvesinde; nehrin ya da gölün kıyısında; yolun ya da atın bağlandığı direğin yanında bir göçebenin dinî eylemleri, tüm yaşamın ortak bir bilinci paylaştığı doğaya dönüktü.\n\nŞamanizm’deki bir diğer inanış da insan neslinin sonsuz bir şekilde devamlılığı düşüncesiydi. Şamanist olan birisi kendini, babasına, dedelerine veya atalarına ait bir hayatın devamını yaşayan bir kişi olarak görürdü. Atalara saygı her şeyden kutsaldı. Yani, Şamanizm’de atalar kültü de hâkimdi. Bununla birlikte, söz konusu insan, aynı zamanda kendi geleceğini de sonraki nesillerde görmekteydi ki bu durum, var oluşun ana anlamı olarak açıklanmaktaydı. Yani, bir insanın görevi, çocuklarına ve torunlarına toplumun en iyi yanlarını aşılayarak onları en iyi şekilde yetiştirmek ve onları hayata hazırlamaktı.\n\nŞamanizm en eski inanç sistemidir. Türklerin, Moğolların ve Asya göçebelerinin eski dinidir. Şamanlar, bir yanda gökyüzünü mesken tutmuş iyilik tanrılarına, bir yanda yer altının karanlığına gömülmüş kötülük tanrılarına ve ağaçta, taşta, dağda, suda, ateşte, ayda, güneşte uyuyan ruhların varlığına inanmışlardır. Şamanlar, bu tanrılarla ve ruhlarla insanlar arasında aracılık yapan kişilerdir. Eski Türklerde iyi ruh “Ülgen”, kötü ruh “Erlik” diye adlandırılmıştır. “Ülgen” aynı zamanda iyi ruhların başında bulunan, onlara emir veren bir tanrıdır. “Ülgen”, en büyük semavi ruh olarak kabul edilmiş ve semanın en üst tabakasında bulunan insan şeklindeki bir varlık olarak tasavvur edilmiştir. Gökte yaşadığına inanılan bu en büyük ruhun, insanları, ovaları, ateşi, yeri, güneşi, ayı, yıldızları yarattığına ve kâinatın düzenini sağladığına inanılmıştır. Yine Şamanist kavimlere göre gökte ve yerde meydana gelen çeşitli tabiat olayları, birtakım ruhların ve tanrıların eseriydi. Onlara göre tıpkı hastalık gibi ölüm de kötü ruhların bir eseri sayılıyordu.\n\nAğaçlara, taşlara, su kaynaklarının etrafına bez bağlamak Şamanizm’de önemli bir ritüeldir. Gökteki tanrılara ulaşmak için beyaz, yer-su ruhlarına ulaşmak için kırmızı, yeraltı tanrılarına ve ruhlarına ulaşmak için ise siyah bez parçaları kullanılıyordu. İnsanlar bu yolla tanrılara dileklerini ve isteklerini ilettiklerine inanıyorlardı. Günümüzde hâlen Moğolistan’ın dört bir yanında, yol kenarlarında bulunan taş yığınları kutsal sayılır. Bu taş yığınlarına “Ovo” denir. Bu yığına, taş, para ve kumaş gibi şeyler bırakmanın şans getireceğine inanılır. Ovo’nun etrafında dönüp dua etmek aynı zamanda güvenli bir yolculuğun da garantisi olarak kabul edilir.\n\nUygarlaşmış dünyada yaşayan bizlerin “büyücü doktor” olarak adlandırdığımız Şamanlar, kendilerinin ve topluluklarının esenliği için geliştirdikleri ve kuşaktan kuşağa devamını sağladıkları son derece olağanüstü kadim tekniklerin koruyucularıydı. Bazı Şamanist törenler hem hasta hem de Şamanlar için zorlu bir yolculuk anlamı taşırdı. Şamanlar, destansı yolculukları ve çabaları aracılığıyla hastalarının iyileşmesine yardımcı olurlardı. Şamanlar, hastalarına, hastalıklara ya da ölüme karşı giriştikleri mücadelede duygusal ve ruhsal olarak yalnız olmadıklarını gösterirlerdi. Onlar, derin bir düzeyde kendi özel güçlerini hastalarıyla paylaşırlar ve onları, başka bir insanın onlara yardımcı olmak için kendisini feda etmeye hazır olduğuna ikna ederlerdi. Şamanlar, yaptıkları törenlerde insanlarla ruhlar arasında aracılık yaparlardı. Şamanlar bu törenlerle iyi ruhların yararlı etkilerini sürdürmeye çalışırken kötü ruhların zararlı etkilerini de önlemeye çalışırlardı. Şamanlar, kötü ruhlarla mücadele içerisine girerlerdi. Bu şekilde Şamanlar, hastalarını kötülüklerden, kötü ruhların tesirinden kurtarmaya çalışırlardı.\n\nArkeolojik ve etnolojik kanıtlar Şamanik yöntemlerin en azından yirmi ya da otuz bin yaşında olduğunu bildirmektedir. Şamanik varsayımlar ve yöntemlerle ilgili dikkate değer şeylerden birisi de bunların dünyanın pek çok bölgesinde farklı isimlerle, adlandırmalarla görülmüş olmasıdır. Öyle ki Avustralya’dan Kuzey ve Güney Amerika’ya, Sibirya ve Orta Asya’dan Doğu ve Kuzey Avrupa’ya ve hatta Güney Afrika’ya kadar çok geniş coğrafyalarda Şamanizm’e ait izlere rastlanmıştır.",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "qs": [
       {
        "q": "Aşağıdaki cümle seçeneklerinden hangisi ile “Şamanizm’de …” cümlesi tamamlanamaz?",
        "o": [
         "atalara saygı göstermek esastır.",
         "bir insan atalarının devamı niteliğindedir.",
         "iyilik ve kötülük tanrılarının varlığına inanılır.",
         "hastaları tedavi etmek için ovo isimli taşlar kullanılır."
        ],
        "a": 3,
        "e": "«Ovo» — yoʻl boʻyidagi muqaddas tosh uyumlari: ular omad va xavfsiz safar uchun, davolash uchun emas. A, B, C matnda bor."
       },
       {
        "q": "Metnin konusu aşağıdakilerden hangisidir?",
        "o": [
         "Şamanların görevleri",
         "Şamanizm ve Şamanlar",
         "Şamanizm’in öğretileri",
         "Şamanizm’in özellikleri"
        ],
        "a": 1,
        "e": "Matnda ham eʼtiqodning oʻzi (Şamanizm), ham shomonlarning vazifalari bayon qilingan — B. Qolganlari faqat bir qismi."
       },
       {
        "q": "Metinde aşağıdakilerden hangisine değinilmemiştir?",
        "o": [
         "Şamanizm’deki yasaklara",
         "Şamanizm’in öğretilerine",
         "Şamanların toplumdaki görevlerine",
         "Şamanizm’de kutsal sayılan unsurlara"
        ],
        "a": 0,
        "e": "Matnda taqiqlar (yasaklar) haqida hech narsa aytilmagan — A. Taʼlimot, shomonlarning vazifalari va muqaddas narsalar (osmon, yer, suv, ovo) bor."
       },
       {
        "q": "Metinden aşağıdakilerden hangisine ulaşılamaz?",
        "o": [
         "Şamanlar, ruhlarla insanlar arasında iletişim kurarlar.",
         "Şamanlar iyi ruhları kullanarak hastaları tedavi ederlerdi.",
         "Çin kaynaklarında Şamanizm hakkında bilgiler mevcuttur.",
         "Günümüzde Şamanizm etkilerini görmek mümkün değildir."
        ],
        "a": 3,
        "e": "Matnga koʻra bugun ham Moʻgʻulistonda ovo toshlari muqaddas sanaladi — demak taʼsiri hozir ham bor: D notoʻgʻri xulosa."
       },
       {
        "q": "Şamanizm sadece Asya toplumlarında görülen bir inanç sistemidir.",
        "a": 1,
        "e": "Yanlış: izlari Avstraliya, Amerika, Yevropa va hatto Janubiy Afrikada ham topilgan."
       },
       {
        "q": "Doğaya saygı göstermek Şamanizm gereklerindendir.",
        "a": 0,
        "e": "Doğru: «Gök ile Yer’i, Su’yu kutsal sayma ve bunlara saygı gösterme, inanışın özünü oluşturuyordu»."
       },
       {
        "q": "Şamanizm’e göre insanın görevi doğadaki canlılara hizmet etmektir.",
        "a": 1,
        "e": "Yanlış: matnga koʻra insonning vazifasi — farzand va nevaralariga jamiyatning eng yaxshi tomonlarini singdirib, ularni hayotga tayyorlash."
       },
       {
        "q": "Şamanizm’in izlerine sadece Moğol toplumunda rastlamak mümkündür.",
        "a": 1,
        "e": "Yanlış: turkiy, moʻgʻul va Osiyo koʻchmanchilaridan tortib dunyoning koʻp mintaqalarida uchraydi."
       },
       {
        "q": "Şamanizm inancı oldukça dar bir alanda etkili olmuştur.",
        "a": 1,
        "e": "Yanlış: «Çok geniş bir alana yayılan Şamanizm…» — juda keng hududga tarqalgan."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "d": "Matnni oʻqing. 30–32 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 33–35: har bir gap qaysi xatboshiga (A–E) tegishli ekanini toping. Ikkita xatbosh ortiqcha.",
      "title": "Yunus Emre",
      "text": "A) Yunus Emre, tasavvuf şiirinin en önemli temsilcisidir. Hayatı hakkında çok az şey bilinen Yunus Emre’nin, on üçüncü yüzyılın ikinci çeyreği ile on dördüncü yüzyılın ilk çeyreğinde yaşadığı düşünülmektedir. Bazı araştırmacılar Sarıköy’de yaşadığını, bazılarıysa Karamanlı olduğunu düşünür. Hacı Bektaş-ı Veli’nin bir eserine dayanarak Sarıköy’de yaşadığı ihtimali daha güçlü görünmektedir. Ölümü 1320 olarak kabul edilen Yunus Emre’nin seksen iki yaşında öldüğü söylenir. Buna göre, doğum tarihi de 1238 yılına denk gelmektedir. Yunus Emre’nin eserleri yaşamı hakkında bazı bilgiler içermektedir. Bütün bir Anadolu’yu dolaştığı, Mevlana’yı gördüğü eserlerinde geçen cümlelerden anlaşılmaktadır.\n\nB) Yunus Emre’nin yaşamı halk arasında şöyle anlatılmaktadır: “Yunus Emre küçükken okula gitmiş ama alfabeyi bir türlü öğrenememiştir. Bunun üzerine okulu bırakıp köyünde çiftçilik yapmaya başlamıştır. İlerleyen yıllarda kıtlık olur. Yunus da kıtlıktan etkilenir. Kırşehir’e yakın Sulucakarahöyük’te Hacı Bektaş-ı Veli’nin yanına gitmeye karar verir. Yolda giderken eli boş gitmemek için alıç toplar. Hacı Bektaş-ı Veli’nin dergâhına varır. Hacı Bektaş-ı Veli, Yunus’un samimi ve saygılı davranışlarından çok memnun kalır. Yunus’un buğday için geldiğini öğrenince “Sorun bakalım buğday mı ister, himmet mi?” der. Bu sözleri duyan Yunus “Ben himmeti ne yapayım, karın doyurmaz ki, bana buğday gerek.” der. Buğdayını alan Yunus yola çıkar. Yolda giderken buğdayı aldığına pişman olan Yunus, geri döner. Hacı Bektaş-ı Veli’nin huzuruna çıkar ve buğdayı istemediğini, himmet istediğini söyler. Hacı Bektaş-ı Veli “O söylediğin artık geçti, biz o anahtarı Tapduk Emre’ye verdik.” der. Yunus, bunun üzerine Tapduk Emre’yi bulmak için yola çıkar. Tapduk Emre’yi bulur ve ona durumu anlatır. Tapduk Emre’nin dervişi olur ve dergâha odun taşımakla görevlendirilir. Kırk yıl odun taşıdığı dergâha bir tek eğri odun getirmez. Sebebini soranlara ise “Bu kapıdan içeriye odunun eğrisi bile giremez.” der. Tapduk Emre kızını Yunus ile evlendirir ama Yunus, şeyhinin kızına kendisini layık görmediği için kıza elini sürmez. Onun tek amacı erenler mertebesine ulaşmaktır. Yunus bir türlü erenler mertebesine ulaşamadığını düşünüp üzülür ve Tapduk Emre’nin yanından ayrılır.\n\nC) Tapduk Emre’den ayrı geçirdiği zaman içinde başından geçen bazı olaylar sonucunda Yunus istediği mertebeye ulaştığını anlar. Tekrar Tapduk Emre’nin yanına döner ama Tapduk Emre’ye mahcup olduğu için önce karısı ile görüşür. Şeyhinin kendini affetmesini ister. Kadın “Bilirsin gözleri görmez, sen kapının eşiğine yat. O, sabah namazına kalktığında ayağı sana dokunur. “Bu kim?” diye bana sorar. Ben de “Yunus” derim. Eğer “Hangi Yunus?” derse ses çıkarmadan çek git. Yok, eğer “Bizim Yunus mu?” derse, kalk şeyhinin eline sarıl.” der. Kadının dediğini yapan Yunus, “Bizim Yunus mu?” sorusu üzerine kalkar şeyhinin ellerine sarılır. Bu olaydan sonra da Yunus’un hayatını kaybettiği söylenir.\n\nD) Yunus Emre sanat yaşamında halka, halkın dili ile hitap etmiştir. Yani Türkçeyi çok güzel kullanmıştır. Öz Türkçe ile eserler vermiştir. Bu da Yunus’un her zaman okunup anlaşılmasında önemli bir rol oynamıştır. Yunus’un şiirleri tasavvuf ağırlıklıdır. Tasavvuf, ruhunu temiz tutmak, Allah sevgisini kalbinde yaşamak, Allah’ı öylesine sevmektir ki cennet için değil, onun sevgisine erişebilmek için uğraş vermek, ömrünü bu yola adamak demektir. İşte Yunus, bu bağlamda şiirler yazmıştır. Onun hoşgörüsü de çok önemlidir. “Yaratılmışı hoş gördük, yaratandan ötürü.” diyebilecek olgunluktadır. Yunus Emre bir halk şairi değil, halkın şairidir. Öylesine çok sevilmiştir ki Anadolu’nun çeşitli yerlerinde adına anıt mezarlar yaptırılmıştır. Aruz ölçüsü ile de şiirler yazmıştır ama onun en güzel şiirleri hece ölçüsü ile yazdıklarıdır. Yunus Emre’nin “Risaletü’n-Nushiyye” ve “Divan” olmak üzere iki eseri vardır. Başlangıçta eserlerine başka âşıkların eserleri karıştırıldıysa da sonradan bunlar ayıklanmıştır.\n\nE) Yunus Emre’nin şiir dünyası, yalnızca yaşadığı dönemin değil, sonraki yüzyılların da düşünce iklimini derinden etkilemiş; dil, inanç ve insan anlayışı bakımından evrensel bir değer kazanmıştır. Onun şiirlerinde görülen yalınlık, aslında derin bir tasavvufi birikimin dışa vurumudur; bu yönüyle Yunus, karmaşık metafizik meseleleri dahi herkesin anlayabileceği bir sadelikle ifade etmeyi başarmıştır. Şiirlerinde sıkça rastlanan “aşk” kavramı, dünyevi bir duygunun ötesinde, ilahi hakikate ulaşmanın en temel yolu olarak ele alınır. Bu nedenle Yunus’un dizeleri, yalnızca edebî bir zevk sunmakla kalmaz, aynı zamanda okuyucusunu içsel bir yolculuğa davet eder. Onun insanı merkeze alan yaklaşımı, dil, din ve ırk ayrımı gözetmeksizin bütün insanlığa hitap eden kapsayıcı bir anlayışı yansıtır. Böylece Yunus Emre, hem Türk edebiyatının hem de tasavvuf düşüncesinin en özgün ve kalıcı isimlerinden biri olarak varlığını günümüze kadar sürdürmüştür.",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "qs": [
       {
        "q": "Yunus Emre ile ilgili aşağıda verilen bilgilerden hangisi yanlıştır?",
        "o": [
         "Tasavvuf şiiri ile ilgilenmiştir.",
         "Tapduk Emre’nin yanında yaşamıştır.",
         "Yabancı dilde eserler vermiştir.",
         "Erenlik mertebesine ulaşmayı istemiştir."
        ],
        "a": 2,
        "e": "U xalq tilida, «Öz Türkçe» bilan yozgan — chet tilida asar yozmagan (D xatbosh)."
       },
       {
        "q": "Yunus Emre, Tapduk Emre’nin yanında ne amaçla yaşamıştır?",
        "o": [
         "karnını doyurmak",
         "işsiz kalmamak",
         "ermiş olmak",
         "kızıyla evlenmek"
        ],
        "a": 2,
        "e": "«Onun tek amacı erenler mertebesine ulaşmaktır» — yagona maqsadi ermiş (avliyo) darajasiga yetish."
       },
       {
        "q": "Metinden aşağıdakilerden hangisi çıkarılamaz?",
        "o": [
         "Yunus Emre, erenlik mertebesine ulaşmak için ilk Hacı Bektaş-ı Veli’nin yanına gitmiştir.",
         "Yunus Emre, Tapduk Emre’nin yanına kendini affettirmek için geri dönmüştür.",
         "Yunus Emre, cennete gitmek değil, Allah’ın sevgisine erişebilmek için uğraşmıştır.",
         "Yunus Emre’nin eserlerine başlangıçta başka âşıkların eserleri karışmıştır."
        ],
        "a": 0,
        "e": "Yunus Hacı Bektaş-ı Veli huzuriga erenlik uchun emas, ocharchilik sabab bugʻdoy olish uchun borgan (B xatbosh)."
       },
       {
        "q": "Yunus Emre’nin tasavvufi olgunluğa ulaşması hakkındaki menkıbeler hangi paragrafta vardır?",
        "a": 1,
        "e": "B: «halk arasında şöyle anlatılmaktadır» — bugʻdoy va himmat, qirq yil oʻtin tashish rivoyatlari."
       },
       {
        "q": "Yunus Emre’nin dil ve üslup tercihleri aracılığıyla geniş halk kitlelerine ulaşabilmesini sağlayan edebî özellikleri hangi paragrafta vurgulanmaktadır?",
        "a": 3,
        "e": "D: xalqqa xalq tilida murojaat qilgan, Öz Türkçe, «halkın şairi»."
       },
       {
        "q": "Biyografik verilerin sınırlılığına rağmen, dolaylı kanıtlar ve akademik yorumlar aracılığıyla Yunus Emre’nin yaşam kronolojisinin inşa edilmeye çalışıldığı bölüm hangisidir?",
        "a": 0,
        "e": "A: hayoti haqida kam maʼlumot, tadqiqotchilar fikri, 1238–1320 yillar asarlardagi gaplardan chiqarilgan. Ortiqcha: C va E."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "En son konakladığınız Sahid Zarafshon otelinin müşteri ilişkileri ekibinden bir e-posta aldınız:\n\n«Değerli Misafirimiz Bilge Günay,\n\nOtelimizde gerçekleştirdiğiniz konaklamadan memnun kalmış olmanızı içtenlikle dileriz. Ziyaretiniz sırasında bazı hizmetlerimizin kullanılamamış olmasından dolayı üzüntü duyduğumuzu belirtmek isteriz. Yaşadığınız deneyimde sizi en çok hayal kırıklığına uğratan şeyleri bizimle paylaşabilir misiniz? Ayrıca gelecekteki misafirlerimize daha iyi bir deneyim sunabilmemiz için önerilerinizi duymaktan memnuniyet duyarız. Geri bildiriminiz hizmet kalitemizi geliştirmemize yardımcı olacaktır.\n\nSaygılarımızla,\nSahid Zarafshon Müşteri İlişkileri Ekibi»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Qarindoshga doʻstona xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "E-pochtani oʻqing. Amakivachchangiz (kuzeningiz) Aren Aydınga mehmonxonada qolganingiz haqida xat yozing: nimalar yoqmadi va mehmonxona nimani yaxshilashi kerak (taxminan 50 soʻz).",
      "tr": "Kuzeniniz Aren Aydın’a oteldeki konaklamanız hakkında bir mektup yazınız. Beğenmediğiniz şeyleri ve otelin neyi geliştirmesi gerektiğini belirtiniz.",
      "m": "Merhaba Aren! Geçen hafta Sahid Zarafshon otelinde kaldım ama pek memnun kalmadım. Havuz kapalıydı, Wi-Fi sürekli kesiliyordu ve kahvaltı çok sadeydi. Odadaki klima da gürültülüydü. Personel kibar ama işlerini çok yavaş yapıyordu. Bence otel önce internetini düzeltmeli, kahvaltıyı da zenginleştirmeli. Sen oraya gidersen bu sorunları önceden sor. Görüşmek üzere, sevgiler!\nBilge",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|aren"
       ],
       [
        "Yoqmagan narsalar",
        "memnun kalmadım|beğenmedim|kötü|kapalı|kesil|kirli|gürültü|yavaş|hayal kırıklığı|sorun"
       ],
       [
        "Taklif",
        "bence|olmalı|gerek|düzelt|geliştir|iyileştir|yenile"
       ],
       [
        "Xayrlashish",
        "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"
       ]
      ]
     },
     {
      "id": "1.2",
      "t": "1.2-topshiriq · Rasmiy xat",
      "min": 120,
      "max": 150,
      "lv": "B1",
      "ctx": 1,
      "d": "Mehmonxonaning mijozlar bilan ishlash jamoasiga rasmiy xat yozing: hafsalangiz pir boʻlganini bildiring va mehmonxonani qanday yaxshilash mumkinligi haqida takliflar bering (120–150 soʻz).",
      "tr": "Müşteri ilişkileri ekibine bir mektup yazınız. Hayal kırıklığınızı ifade ediniz ve otelin kendini nasıl geliştirebileceğine dair önerilerde bulununuz.",
      "m": "Sayın Sahid Zarafshon Müşteri İlişkileri Ekibi,\n\nE-postanız ve görüşlerime değer verdiğiniz için teşekkür ederim. Otelinizde geçirdiğim üç gün maalesef beklentilerimi karşılamadı. Rezervasyon yaparken havuz ve spa hizmetlerinin açık olacağı belirtilmişti, ancak ikisi de kapalıydı ve bu konuda önceden bilgilendirilmedim. Ayrıca odadaki internet bağlantısı sık sık kesildiği için işimi yapmakta zorlandım. Kahvaltının çeşidi az, resepsiyondaki bekleme süresi ise oldukça uzundu. Odamın penceresinden gelen trafik gürültüsü yüzünden geceleri de iyi uyuyamadım.\n\nGelecekteki misafirlerinizin daha iyi bir deneyim yaşaması için birkaç önerim var. Öncelikle kullanılamayan hizmetler hakkında misafirlere rezervasyon sırasında bilgi verilmesini rica ediyorum. İnternet altyapısının yenilenmesi ve kahvaltıya yerel lezzetlerin eklenmesi de memnuniyeti artıracaktır. Odalara ses yalıtımı yapılması da iyi olur. Son olarak yoğun saatlerde resepsiyonda daha fazla personel çalışabilir.\n\nÖnerilerimi dikkate alacağınızı umuyorum.\n\nSaygılarımla,\nBilge Günay",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|müşteri ilişkileri"
       ],
       [
        "Hafsala pir boʻlgani",
        "hayal kırıklığı|beklenti|memnun kalmadım|maalesef|ne yazık ki|üzüldüm"
       ],
       [
        "Muammolar",
        "kapalı|kesil|bekle|kirli|gürültü|eksik|sorun|yavaş"
       ],
       [
        "Takliflar",
        "öner|rica|olmalı|gerek|yenilen|eklen|artır"
       ],
       [
        "Rasmiy ohang",
        "rica|umuyor|dikkate|teşekkür ederim|teşekkür ediyorum"
       ],
       [
        "Rasmiy yakun",
        "saygılarımla|iyi çalışmalar"
       ]
      ]
     },
     {
      "id": "2",
      "t": "2-topshiriq · Forumga post (blog)",
      "min": 180,
      "max": 200,
      "lv": "B2",
      "d": "Sayohatchilar uchun onlayn muhokamada qatnashyapsiz: «Sayohatda mehmonxonada qolishni afzal koʻrasizmi yoki uy ijaraga olishnimi?» Fikringizni dalillar va misollar bilan post (blog) koʻrinishida yozing (180–200 soʻz).",
      "tr": "Gezginler için düzenlenen bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Seyahat ederken otellerde kalmayı mı yoksa ev kiralamayı mı tercih edersiniz?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Otel mi, kiralık ev mi?\n\nMerhaba gezgin arkadaşlar! Bu soruyu ben de uzun süre düşündüm. Bence doğru cevap, yolculuğun amacına ve kiminle seyahat ettiğimize bağlı. Yine de çoğu zaman ev kiralamayı tercih ediyorum.\n\nHer şeyden önce kiralık ev daha ekonomik olabiliyor. Örneğin geçen yaz ailemle İstanbul’da bir hafta kaldık. Mutfağı olan bir daire kiraladığımız için yemeğimizi kendimiz pişirdik ve otele göre neredeyse yarı yarıya tasarruf ettik. Çocuklarımız için ayrı bir oda olması da tatili çok daha rahat geçirmemizi sağladı. Ayrıca evde kalınca mahallenin pazarına, fırınına gidiyor, şehri bir turist gibi değil, oralı biri gibi yaşıyorsunuz.\n\nÖte yandan otellerin de önemli avantajları var. İş için kısa bir yolculuk yapıyorsanız resepsiyonun her saat açık olması, odanızın her gün temizlenmesi ve hazır kahvaltı büyük kolaylık sağlıyor. Ayrıca otellerde güvenlik daha sıkı olduğu için yalnız seyahat edenler kendini daha güvende hissediyor. Bir sorun çıktığında muhatap bulmak da otelde çok daha kolay. Kiralık evlerde ise ilandaki fotoğraflarla gerçek durum bazen birbirini tutmuyor.\n\nSonuç olarak uzun ve kalabalık tatillerde ev, kısa ve yoğun iş gezilerinde ise otel daha mantıklı. Bu yüzden karar vermeden önce yolculuğunuzun amacını mutlaka düşünün. Siz hangisini tercih ediyorsunuz? Deneyimlerinizi yorumlarda paylaşırsanız çok sevinirim!",
      "need": [
       [
        "Mavzu",
        "otel|ev kirala|kiralık|daire|konakla"
       ],
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|tercih ediyorum|tercih ederim"
       ],
       [
        "Dalil va misol",
        "örneğin|mesela|çünkü|nedeniyle|sebebiyle|bu yüzden|için"
       ],
       [
        "Ikkinchi tomon",
        "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz ne düşünüyorsunuz|siz hangisini|yorum|paylaş|arkadaşlar|sizce"
       ],
       [
        "Xulosa",
        "sonuç olarak|kısacası|özetle|sonuçta"
       ]
      ]
     }
    ]
   },
   "s": {
    "parts": [
     {
      "t": "1.1-qism · Oʻzingiz haqingizda",
      "prep": 5,
      "talk": 30,
      "lv": "B1",
      "d": "Uchta savolga javob bering. Har biriga 30 soniya vaqt bor. Toʻliq gaplar bilan, misol keltirib gapiring.",
      "qs": [
       {
        "q": "Nerede oturuyorsunuz?",
        "kw": "otur|yaşa|şehir|mahalle|ev|daire|merkez|semt|köy|sakin",
        "m": "Taşkent’te, şehir merkezine yakın bir mahallede oturuyorum. Ailemle birlikte beşinci kattaki bir dairede yaşıyoruz. Evimizin yakınında metro durağı, bir park ve büyük bir pazar var. Mahallemiz biraz kalabalık ama ulaşımı çok kolay olduğu için burada yaşamayı seviyorum."
       },
       {
        "q": "Hangi müzik aletini seviyorsunuz?",
        "kw": "müzik|alet|çal|piyano|gitar|dutar|keman|ses|dinle|sev|öğren",
        "m": "En çok dutarı seviyorum. Dutar, iki telli geleneksel bir Özbek müzik aleti. Sesi hem sakin hem de biraz hüzünlü. Dedem çok güzel dutar çalardı; onu dinleyerek büyüdüm. Bir gün ben de bu aleti çalmayı öğrenmek istiyorum."
       },
       {
        "q": "Hangi mevsimi seviyorsunuz?",
        "kw": "mevsim|ilkbahar|bahar|yaz|sonbahar|kış|hava|sıcak|soğuk|sev|çiçek|kar",
        "m": "En sevdiğim mevsim ilkbahar. Bu mevsimde hava ne çok sıcak ne de çok soğuk oluyor. Ağaçlar çiçek açıyor, her yer yemyeşil görünüyor. Ayrıca Nevruz Bayramı da ilkbaharda kutlanıyor; ailece sümelek pişiriyor, akrabalarımızı ziyaret ediyoruz."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "takim",
       "okcu"
      ],
      "lv": "B1",
      "d": "Ikki rasmga qarang va savollarga javob bering. Birinchi savolga 45 soniya, qolganlariga 30 soniyadan vaqt bor.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|takım|futbol|forma|sarı|kız|sarıl|okçu|ok|yay|hedef|nişan|bireysel|karşılaştır|farklı",
        "m": "Birinci resimde sarı formalı genç kızlardan oluşan bir futbol takımı görüyorum. Sahada birbirlerine sarılmışlar; aralarında güçlü bir takım ruhu olduğu belli. İkinci resimde ise beyaz şapkalı bir kadın okçu, yayını gerip uzaktaki renkli hedefe nişan alıyor. Birinci resimdeki spor bir takım sporu, başarı birlikte kazanılıyor. İkincisinde ise sporcu yalnız; başarı tamamen kendi dikkatine ve sabrına bağlı."
       },
       {
        "q": "Siz hangi sporu tercih edersiniz: bireysel mi, takım sporu mu?",
        "kw": "tercih|bireysel|takım|spor|futbol|voleybol|yüzme|koşu|çünkü|bence|arkadaş|yalnız",
        "m": "Ben takım sporlarını tercih ederim. Haftada iki kez arkadaşlarımla voleybol oynuyorum. Takımda oynamak beni daha sosyal yapıyor, çünkü birlikte plan yapıyor, birbirimizi destekliyoruz. Yine de bazen kafamı dinlemek için yalnız koşuya çıkıyorum; bireysel sporlar da insana disiplin kazandırıyor."
       },
       {
        "q": "Takım sporlarının dezavantajları nelerdir?",
        "kw": "dezavantaj|takım|sorun|anlaşmazlık|tartış|bağlı|oyuncu|sorumluluk|zaman|antrenman|hata|kıskan",
        "m": "Takım sporlarının bazı dezavantajları var. Her şeyden önce başarı sadece size bağlı değil; bir oyuncunun hatası bütün takımı kaybettirebiliyor. Ayrıca oyuncular arasında tartışmalar ve kıskançlık çıkabiliyor. Antrenman saatlerini herkese uygun ayarlamak da zor. Bu yüzden takım sporu sabır ve iyi bir iletişim gerektiriyor."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "umutsuz"
      ],
      "lv": "B2",
      "d": "Rasmga qarang. Bir daqiqa tayyorlaning, keyin ikki daqiqa davomida uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Daha önce kendinizi umutsuz hissettiğiniz bir olayı anlatabilir misiniz?",
         "Umutsuzluk, insanın hayatını nasıl etkileyebilir?",
         "Umutsuzluk yaşadığınızda bu duyguyla nasıl başa çıkarsınız?"
        ],
        "kw": "umut|umutsuz|üzgün|çaresiz|yalnız|sorun|başa çık|destek|aile|arkadaş|zaman|güç|duygu|motivasyon",
        "m": "Resimde gün batımında taş merdivenlerde tek başına oturan bir genç görüyorum. Başını kollarının arasına almış; çok üzgün ve çaresiz görünüyor. Ben de geçen yıl üniversite sınavında beklediğim puanı alamadığımda kendimi böyle umutsuz hissetmiştim. Aylarca çalışmıştım ve sonuç beni çok sarsmıştı. Birkaç gün kimseyle konuşmak istemedim.\n\nUmutsuzluk insanın hayatını derinden etkileyebilir. Umudunu kaybeden kişi yeni bir şey denemekten korkar, motivasyonunu kaybeder ve kendini yalnız hisseder. Bu durum uzun sürerse sağlığı, işi ve ilişkileri de zarar görebilir.\n\nBöyle bir duygu yaşadığımda önce kendime biraz zaman tanırım. Sonra güvendiğim biriyle, genellikle annemle ya da en yakın arkadaşımla konuşurum. Yürüyüş yapmak ve küçük hedefler koymak da bana iyi geliyor. O yıl ben de yeniden hazırlandım ve ertesi yıl sınavı kazandım. Bu yüzden her umutsuzluğun geçici olduğuna inanıyorum."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Fikrni ikki tomondan muhokama qiling va oʻz qarashingizni ayting. Jadvaldagi dalillardan foydalanishingiz mumkin.",
      "qs": [
       {
        "q": "«Sigara ve tütün ürünleri yasaklanmalı mı?»",
        "pro": [
         "Erken ölümleri önlemeye yardımcı olur.",
         "Sağlık sistemi üzerindeki yükü azaltır.",
         "Sağlıklı bir nesil yetişmesini destekler."
        ],
        "con": [
         "Kişisel özgürlüğü kısıtlayabilir.",
         "Yasa dışı ticareti artırabilir.",
         "Devletin vergi gelirini azaltabilir."
        ],
        "kw": "sigara|tütün|yasak|sağlık|ölüm|özgürlük|vergi|kaçak|ticaret|nesil|bağımlı|zarar|hastalık|politika",
        "m": "Sigara ve tütün ürünlerinin tamamen yasaklanıp yasaklanmaması, sağlık ile özgürlük arasındaki dengeyi ilgilendiren önemli bir konudur.\n\nYasağı savunanlar haklı olarak sağlık gerekçelerini öne sürüyor. Sigara her yıl milyonlarca insanın erken ölümüne yol açıyor. Akciğer ve kalp hastalıklarının tedavisi sağlık sistemine çok büyük bir yük getiriyor. Ayrıca yasak, gençlerin bu alışkanlığa hiç başlamamasını sağlayarak daha sağlıklı bir neslin yetişmesine katkıda bulunabilir.\n\nÖte yandan yasağa karşı çıkanların da dikkate alınması gereken argümanları var. Yetişkin bir insanın kendi sağlığıyla ilgili karar verme hakkı kısıtlanmış olur. Üstelik tarih bize yasakların talebi ortadan kaldırmadığını gösteriyor; kaçak ve denetimsiz ürünlerin ticareti artabilir. Devletin tütün ürünlerinden elde ettiği vergi geliri de azalır.\n\nBana göre tam bir yasak yerine kararlı ve aşamalı bir politika daha etkili olur. Kapalı alanlarda sigara içilmesinin yasaklanması, vergilerin artırılması, reklamların tamamen kaldırılması ve bırakmak isteyenlere ücretsiz destek verilmesi gerekir. Kısacası amaç insanları cezalandırmak değil, sigaraya ihtiyaç duymayacakları bir toplum oluşturmak olmalıdır."
       }
      ]
     }
    ]
   }
  }
 ]
};
