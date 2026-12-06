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
       "to": 156.7,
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
       "from": 156.7,
       "to": 328,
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
       "from": 328,
       "to": 657.6,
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
       "from": 657.6,
       "to": 954.7,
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
       "from": 954.7,
       "to": 1408.7,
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
       "from": 1408.7,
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
      "text": "“Yaratıcılık nedir?” sorusu sorulduğunda aklımıza pek çok şey gelse de tanım olarak tanımını yapmak çoğu zaman zordur. Cevap ne olursa olsun aslında bütün ifadeler ortak bir paydada toplanır. Önemli olan yapılan tanımlar değil, yaratımlardır, ortaya konan üründür. Bu ürünler herkesin baktığı bakış açılarıyla değil, farklı bakış açılarıyla oluşmaktadır. Eleştirel bakabilmek, yeni önermelerde bulunabilmek, alışılagelen fikirleri kabullenememek, problemleri farklı yollardan çözmeye çalışmak yaratıcılık için oldukça önemlidir. Aslında ortada her zaman bir problem olması gerekmez, yaratıcılık her zaman bir ihtiyaca yönelik olarak ortaya çıkmaz. Bir anda bazen bir duygu sürükler sizi, bazen bir beyin fırtınası. Yaratıcılığın kimlere mahsus olduğu, kimlere yaratıcı denildiği, yaratılan ürünlerin ne kadar işe yaradığı, yaratılan ürünün hangi amaçla ortaya çıktığı, yaratıcılığın aklımıza gelen ilk örneklerle sınırlı olup olmadığı değildir aslında problemimiz. Varmak istediğimiz nokta yaratıcılığın ortak paydasının ne olduğudur.\n\nTüm dünyanın yaratıcılığıyla tanıyıp kabul ettiği, yaratıcı insanlar denildiğinde akla ilk gelen isimler vardır elbette. Örneğin Mozart, Beethoven, Edison, da Vinci, Picasso, Escher, Newton, Einstein... İster sanatçı olsun ister bilim insanı, bütün bu isimlerin kesiştiği tek bir ortak payda vardır: hâlâ yaşıyor olmaları. Çok fazla tanımı yapılsa da, farklı kavramlarla karıştırılsa da benim için yaratıcılığın tek bir tanımı vardır: ölümden sonra yaşamak. Diğer bir ifadeyle, yüzyıllar geçse de hâlâ konuşulmak, arkada bir iz bırakmak. Zaten insanlığın varoluşsal amacı da bu değil midir, iz bırakmak?\n\nTarih boyunca müziğin diğer bilim dallarıyla olan ilişkisine baktığımızda ünlü bilim insanlarının müzikle olan ilişkisini ve düşüncelerini ya da ünlü sanatçıların diğer bilim dallarıyla olan ilişkisini inceleyebiliyoruz.\n\nPisagor (MÖ 586), matematik, gök bilimi ve müzik konularında çalışmıştır, sayı ve armoni bağıntısından söz etmektedir. Evrendeki cisimlerin hareket ederken belirli aralıklarla ses çıkardığını söyler. Ona göre, ruhun temizlenmesinde müzik bir araçtır. Pisagor okulunun (Quadrivium) programına göre müzik; geometri, aritmetik ve astronomi ile aynı düzeyde kabul görmüştür. Değişik uzunluklara sahip bir tel ile değişik sesler elde edildiğini ortaya çıkartan Pisagor, bugün kullanılmakta olan müzikal dizinin temelini oluşturması açısından oldukça önemli adımlar atmıştır.\n\nKonfüçyüs (MÖ 551-478), duyguların dışa vurumunun seslerle mümkün olduğunu savunarak, belirli modların insanlar üzerine etkisini incelemiş, insanların tedavi edilmesinde müziğin önemli bir yeri olduğunu vurgulamıştır. Büyük filozof “Bütün sesler dimağdan çıkar. Müzik de onların farkları ve uygunlukları arasında bir geçittir. Müzik içten gelmekle sükûneti sağlar.” demiştir.\n\nPlaton (MÖ 428-348) ise, müziği etiğin bir parçası olarak kabul etmektedir. Platon, karışıklıktan kaçınır ve basitliği savunur. Karışıklığın düzensizlik ve depresyona yol açacağını ifade eder. Platon müziğin eğlenceden ibaret olmadığını, ruhani bir boyutunun olduğunu söylemiştir. Platon'a göre müzik, insan ruhunu sakinleştiren, dinginleştiren bir sanattır. Ona göre melodi; söz, makam ve ritim karışımıdır. Sözleri müziğin efendisi olarak tanımlar. Müzik eğitiminin insanı yücelttiğini ve düzeni sağladığını savunur.\n\nKant (1724-1804), ilk kez estetik yargı sorununu ortaya atan kişilerdendir. Ona göre müzik, ton duyumlarının zaman içindeki oyunudur. Kant, sanatı duyumların güzel oyunu olarak görür. “Hoşa giden şey duyuları doğrudan etkileyendir.” demiştir.\n\nJohann Wolfgang von Goethe'nin (1749-1832) bilinen en ünlü eseri, operaya da konu olan “Faust”tur. Müziği dinî (kutsal) ve din dışı (dünyevi) olmak üzere ikiye ayırır. Dünyevi müzik kutsal olanla karıştırılmamalı ve tamamen güler yüzlü olmalıdır. Goethe'ye göre müzik, insanları her zaman kilise müziği olarak ritüele, halk müziği olarak dansa yönlendirir.\n\nA. Schopenhauer'a (1788-1860) göre en genel anlamıyla müzik özden söz eder. Schopenhauer müziği sanat kategorisinde en üste koyar ve duygu sanatı olarak ele alır.\n\nBu tarihsel süreç incelendiğinde müziğin hem sanat hem de bir bilim dalı olduğu yadsınamaz bir gerçek olarak karşımıza çıkmaktadır. Müziğin diğer disiplinlerle olan bu yakın ilişkisi müziği sadece bir eğlence aracı olarak görenlere de güzel bir yanıt olsa gerek. Bu açıklamalardan sonra, kendimize, hem bir sanat dalı hem de bilim dalı olan müziğin, hayatımızın ne kadar içinde olduğunu sormamız gerekiyor. Tabii ki bir müzisyenin salt bir yeteneğe ihtiyacı vardır, fakat sizce yukarıda bahsetmiş olduğum bilim insanlarının müzikle ilgilenmeleri ve varoluşsal anlamda müziği çözümlemeleri için üstün yeteneklere ihtiyaçları var mıydı? Hepsi için üstün yetenekli müzisyenler mi demeliyiz? Tabii ki hayır. Onlar sadece fark ettiler. Müzikle ilgilenmek, müziği hayatlarına almak için yeteneğin zorunlu olmadığını fark ettiler. Bu sebeple müziği ya felsefelerine dâhil ettiler ya da matematiklerine. İhtiyacımız olan tek şey farkındalık. İşte bu farkındalıktan sonra eleştirel bir düşünme içerisine girmemiz gerektiğini düşünüyorum. Bu aşamada “sanat – yaratıcılık – yetenek” kalıbının yerini “sanat – yaratıcılık – bilim” kalıbı alabilir. Uğraştığımız bilim dalı ne olursa olsun yaratıcı düşünmelerle sanata ulaşabilir, en azından sanatın içine bir nebze dahi olsa adım atabiliriz. İster bilim insanı olsun, ister sanat insanı, onları yaşadığımız yüzyılda tanıyor olmamızın tek sebebi adım atmış olmalarıdır. Onların eserleri, besteleri, buluşları hâlâ güncel ve değerlidir.",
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
        "q": "Konfüçyüs, duyguların dışa vurumunun seslerle mümkün olduğunu savunmuştur.",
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
   "l": {
    "min": 45,
    "extra": 10,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savollarni tinglang (har biri ikki marta). Har bir savolga mos javobni tanlang (A, B yoki C). Namuna: «Niye ona karşı özverili davranmıyorsun?» → B «Fedakâr olmayı artık bıraktım.»",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Evet, salıya ne dersin?",
         "Ne zaman gelelim?",
         "Bekle, anneme danışayım."
        ],
        "a": 2,
        "e": "Savol: «Hafta sonu yemeğe çıkmak ister misin?» — «Bekle, anneme danışayım» — kutib turing, onamdan soʻrab koʻray. A dagi «salı» (seshanba) dam olish kuni emas."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Yarın erken kalkmam gerekiyordu.",
         "Sonraki toplantıda orada olacağım.",
         "Toplantı oldukça verimli geçti."
        ],
        "a": 0,
        "e": "Savol: «Akşamki toplantıya neden katılamadınız?» — sababini aytadi: ertaga erta turishim kerak edi."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Evet, zor bir sınav.",
         "Sanırım ertelendi.",
         "Evet, kaç zamandır ağzını bıçak açmıyor."
        ],
        "a": 1,
        "e": "Savol: «Bugün deneme sınavı olacaktı. Gelişmeler ne durumda?» — «Sanırım ertelendi» — menimcha, keyinga qoldirildi."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Evet, tüm takı ürünlerini bulabilirsiniz.",
         "Tabii ki, her çeşit porselen ürünleri burada.",
         "Buzdolabı mı yoksa çamaşır makinesi mi arıyorsunuz?"
        ],
        "a": 2,
        "e": "Savol: «Burası beyaz eşya mağazası mı?» — sotuvchi muzlatgich yoki kir yuvish mashinasi kerakligini soʻraydi."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Söyleyecek çok şeyim olduğu için.",
         "Çoğu zaman sessizliği tercih ederim.",
         "Belki de konuşkan olduğumdan böyle."
        ],
        "a": 1,
        "e": "Savol: «Niye bu kadar içine kapandın ki?» (nega bunchalik oʻzingga yopilib olding?) — «Çoğu zaman sessizliği tercih ederim»."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Zannettiğin kadar hoşgörülü olduğumu sanmıyorum.",
         "Yolda trafik kilitlendi, çaresiz kaldım.",
         "Erken gitmeyi tercih ettim."
        ],
        "a": 0,
        "e": "Gap: «Ona karşı çok müsamahakâr davranıyorsun» (unga juda bagʻrikenglik qilyapsan) — «oʻylaganingdek bagʻrikeng emasman»."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Sağ ol!",
         "Sen de gör!",
         "Hepimiz çok yaşayalım!"
        ],
        "a": 1,
        "e": "«Çok yaşa!» (aksirganda aytiladi) ga odatiy javob — «Sen de gör!»."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Pişmanlık duyduğum bir durum yok.",
         "Evet, sebebini bilmem ama gördüğün gibi kaygılanıyorum.",
         "Şüphelendiğim falan yok."
        ],
        "a": 2,
        "e": "Savol: «Sen sabah sabah niye bu kadar kuşkulanıyorsun?» (ertalabdan nega bunchalik shubhalanyapsan?) — «Şüphelendiğim falan yok» (hech narsadan shubhalanayotganim yoʻq). B dagi «Evet» «niye» savoliga javob boʻlmaydi."
       }
      ],
      "audio": {
       "media": "2-mock",
       "from": 0,
       "to": 137.95,
       "once": true
      }
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B1",
      "d": "Kelajakdagi kasblar haqidagi matnni tinglang. Har bir gap eshitganingizga koʻra toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "qs": [
       {
        "q": "Gelecekte kişisel becerilerin ön plana çıkacağı işler gözde olacak.",
        "a": 0,
        "e": "Doğru: «gelecekte kişisel becerilerin ön plana çıkacağı işler gözde olacak»."
       },
       {
        "q": "Ortalama küresel yıllık büyüme hızı %2,9 olarak hesaplandı.",
        "a": 1,
        "e": "Yanlış: yozuvda yillik oʻsish surʼati %2,7 deyiladi, %2,9 emas."
       },
       {
        "q": "Yaşlanan nüfus nedeniyle her iş kolunda çalışan ihtiyacı devam edecek.",
        "a": 0,
        "e": "Doğru: «yaşlanan nüfus nedeniyle her iş kolunda çalışan ihtiyacı devam edecek»."
       },
       {
        "q": "Bilgisayarla ilgili tüm iş alanlarında gelecek 6 yılda gerileme olacak.",
        "a": 0,
        "e": "Doğru: «bilgisayarla ilgili tüm iş alanlarında gelecek 6 yılda gerileme olacak»."
       },
       {
        "q": "En fazla düşüş sağlık alanında yaşanacak.",
        "a": 1,
        "e": "Yanlış: eng katta pasayish sogʻliqni saqlashda emas, toʻqimachilikda (tekstil) boʻladi; hamshiralarga talab esa oshadi."
       },
       {
        "q": "Dinleme metnine göre otomasyon, gelişen teknoloji ürünlerinden biri değildir.",
        "a": 1,
        "e": "Yanlış: matn aynan «Otomasyon, algoritmalar, yapay zekâlar, gelişen teknoloji…» deb boshlanadi — avtomatlashtirish ham shu qatorda."
       }
      ],
      "audio": {
       "media": "2-mock",
       "from": 137.95,
       "to": 332.8,
       "once": true
      }
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Toʻrt kishining turli vaziyatlardagi nutqini tinglang. Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkita sarlavha ortiqcha.",
      "o": [
       "Görsellikteki sınırları aşan teknoloji",
       "Deterjanlarla beyazlık kaybı",
       "Niteliği ve yaşam emniyetini ön planda tutan bir ürün",
       "Güvenlikte sınırlı başarılar",
       "Az miktarla yüksek sonuç, kirli eşyalarınız parlasın",
       "Tek bir teknolojiyle yıl boyu rahatlık"
      ],
      "qs": [
       {
        "q": "1. konuşmacı",
        "a": 4,
        "e": "1-notiq — kir yuvish kukuni reklamasi: kam kukun bilan ohakni eritadi, oq kiyim birinchi kundagidek qoladi — E. «Beyazlık kaybı» (B) — muammo, reklamaning gʻoyasi emas."
       },
       {
        "q": "2. konuşmacı",
        "a": 0,
        "e": "2-notiq — televizor reklamasi: «milyonlarca renk», haqiqiy tasvir sifati — A."
       },
       {
        "q": "3. konuşmacı",
        "a": 2,
        "e": "3-notiq — lift kompaniyasi: insonlar xavfsizligi, sifat va estetika — C."
       },
       {
        "q": "4. konuşmacı",
        "a": 5,
        "e": "4-notiq — konditsioner: «her mevsimi tek mevsim gibi», yuqori energiya samaradorligi — F. Ortiqcha: B va D."
       }
      ],
      "audio": {
       "media": "2-mock",
       "from": 332.8,
       "to": 609.3,
       "once": true
      }
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "map": {
       "w": 370,
       "h": 190,
       "roads": [
        {
         "t": "Kazasker Caddesi",
         "x": 0,
         "y": 53,
         "w": 370,
         "h": 14,
         "tx": 185
        }
       ],
       "boxes": [
        {
         "l": "A",
         "x": 85,
         "y": 31,
         "w": 22,
         "h": 22
        },
        {
         "l": "B",
         "x": 167,
         "y": 31,
         "w": 22,
         "h": 22
        },
        {
         "l": "C",
         "x": 248,
         "y": 31,
         "w": 22,
         "h": 22
        },
        {
         "l": "D",
         "x": 13,
         "y": 93,
         "w": 22,
         "h": 22
        },
        {
         "l": "E",
         "x": 136,
         "y": 96,
         "w": 22,
         "h": 22
        },
        {
         "l": "F",
         "x": 275,
         "y": 73,
         "w": 22,
         "h": 22
        },
        {
         "l": "G",
         "x": 305,
         "y": 73,
         "w": 22,
         "h": 22
        },
        {
         "l": "H",
         "x": 72,
         "y": 125,
         "w": 22,
         "h": 22
        }
       ],
       "named": [
        {
         "t": "Dik yolu",
         "x": 112,
         "y": 4,
         "w": 30,
         "h": 24,
         "fs": 6
        },
        {
         "t": "Belediye Binası",
         "x": 103,
         "y": 70,
         "w": 58,
         "h": 24,
         "fs": 6
        },
        {
         "t": "Candır Göleti",
         "x": 196,
         "y": 70,
         "w": 59,
         "h": 50,
         "fs": 6
        },
        {
         "t": "Eski tren istasyonu",
         "x": 290,
         "y": 28,
         "w": 76,
         "h": 20,
         "fs": 5.5
        },
        {
         "t": "Gişe",
         "x": 8,
         "y": 122,
         "w": 38,
         "h": 22,
         "fs": 7
        },
        {
         "t": "Eski demir yolu hattı",
         "x": 26,
         "y": 160,
         "w": 96,
         "h": 24,
         "fs": 6
        },
        {
         "t": "Turizm Danışma Bürosu",
         "x": 186,
         "y": 150,
         "w": 82,
         "h": 34,
         "fs": 5.5
        }
       ],
       "img": {
        "src": "img/mock/b2-kroki.jpg",
        "w": 1000,
        "h": 513,
        "alt": "Kroki: Kazasker Caddesi; Dik yolu, Belediye Binası, Candır Göleti, Turizm Danışma Bürosu, Eski tren istasyonu, Gişe, Eski demir yolu hattı; A–H harfli yerler"
       }
      },
      "qs": [
       {
        "q": "Kütüphane",
        "a": 3,
        "e": "Kutubxona — Gişe'ning biroz yuqorisida va chap tomonida, katta yoʻldan ichkarida, eski temir yoʻlga yaqin: D."
       },
       {
        "q": "Büfe",
        "a": 4,
        "e": "Bufet — Belediye Binası'ning dar ostida, unga deyarli yopishgan: E."
       },
       {
        "q": "Eski Otel",
        "a": 7,
        "e": "Eski mehmonxona — xaritaning pastida, eski temir yoʻl va Gişe'ga yaqin, katta yoʻlga ulanadigan kichik yoʻl boʻyida: H."
       },
       {
        "q": "Alışveriş Merkezi",
        "a": 1,
        "e": "Savdo markazi (AVM) — sport zalidan (A) sharqqa, Kazasker Caddesi'da, chorrahalardan uzoq, markaziy joyda: B."
       },
       {
        "q": "Giyim Mağazası",
        "a": 6,
        "e": "Kiyim doʻkoni — muzeydan (F) sharqda, unga juda yaqin, caddega parallel yoʻlning biroz ostida: G. Ortiqcha harflar: A (sport zali), C (benzin quyish shoxobchasi), F (muzey)."
       }
      ],
      "audio": {
       "media": "2-mock",
       "from": 609.3,
       "to": 1028.5,
       "once": true
      }
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Uchta suhbatni tinglang (har biri ikki marta). Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "h": "1-suhbat · Kemal Sunal",
        "q": "Dinleme metninde aşağıdakilerin hangisine değinilmiştir?",
        "o": [
         "Kemal Sunal’ın halkın sevgisini neye borçlu olduğu",
         "Kemal Sunal’ın ünlü olmanın ayrıcalıklarını açıklaması",
         "Sunucu tarafından Kemal Sunal’ın sanat hayatına nasıl başladığının sorulması"
        ],
        "a": 0,
        "e": "Boshlovchi «Bu sevginin ortidagi sir nima?» deb soʻraydi — xalq sevgisini nimaga qarzdor ekani: A."
       },
       {
        "q": "Konuşmaya göre Kemal Sunal’ın yaşam tarzı hakkında hangi çıkarım yapılabilir?",
        "o": [
         "Halktan biri gibi yaşamak onun bilinçli bir tercihi ve yaşam felsefesidir.",
         "Özel hayatında sanatçı kimliğini sürdürmeye özen göstermektedir.",
         "Tanınmamak için çoğu zaman sosyal hayattan uzak kalmayı tercih etmektedir."
        ],
        "a": 0,
        "e": "«Vatandaş gibi davranmak istiyorum» — mashhurlik imtiyozlaridan voz kechadi: xalq orasida yashash — ongli tanlovi: A."
       },
       {
        "h": "2-suhbat · Bilim kadını",
        "q": "Bilim kadınının ebeveynlik yaklaşımıyla ilgili aşağıdakilerden hangisi söylenebilir?",
        "o": [
         "Çocuklarıyla yalnızca akademik başarı üzerine odaklı bir ilişki kurmaktadır.",
         "Fiziksel olarak her zaman yanında olamasa da duygusal bağı korumaya çalışmaktadır.",
         "Eşine ebeveynlik konusunda tüm sorumluluğu devretmiştir."
        ],
        "a": 1,
        "e": "U koʻp safarda boʻlsa ham, kechki ovqatda bolalar bilan maktab va doʻstlari haqida gaplashib, bogʻlanishni saqlaydi: B."
       },
       {
        "q": "Bilim kadınının eşinin mesleğinin benzer olması, metne göre aşağıdakilerden hangisine olanak sağlamaktadır?",
        "o": [
         "Bilimsel rekabetten uzak durmalarına",
         "Karşılıklı anlayış ve destekle iş bölümü yapmalarına",
         "Ortak projelerde çalışarak daha fazla zaman geçirmelerine"
        ],
        "a": 1,
        "e": "Eri ham astrofizik — «birbirimizin derdinden anlıyoruz»: biri anjumanda boʻlsa, ikkinchisi ota-onalik qiladi: B."
       },
       {
        "h": "3-suhbat · Siber güvenlik",
        "q": "Bilim adamının siber güvenlik stratejileriyle ilgili temel önerisi nedir?",
        "o": [
         "Şirketlerin, güvenlik mevzuatlarını göz ardı etmeden tamamen yeni sistemlere geçmesi gerekir.",
         "Kullanılabilirliği yüksek teknolojiler yardımıyla güvenlik önlemlerinin daha etkin uygulanabileceği düşünülmektedir.",
         "Tüm kurumsal sistemlerde yalnızca hazır yazılım çözümlerine yönelmesi gerektiği vurgulanmaktadır."
        ],
        "a": 1,
        "e": "«Orta yolu teknoloji ile bulabiliriz… kullanılabilir teknolojilerle daha aktif hâle getirilebilir»: B."
       },
       {
        "q": "Aydınlatma metinleriyle ilgili hangi çıkarım yapılabilir?",
        "o": [
         "Aydınlatma metinleri sadece güvenlik uzmanları tarafından yazılmalıdır.",
         "Web geliştirme araçları, mevzuata uygun içeriklerin hazırlanmasını kolaylaştırabilir.",
         "Bu metinler sadece büyük şirketlerin uyması gereken kurallardır."
        ],
        "a": 1,
        "e": "WordPress kabi platformalarda aydınlatma metni oson tayyorlanadigan qoʻshimchalar yozilishi mumkin: B."
       }
      ],
      "audio": {
       "media": "2-mock",
       "from": 1028.5,
       "to": 1508,
       "once": true
      }
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Nobel adabiyot mukofoti haqidagi matnni tinglang. Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Dinlediğiniz metne göre edebiyat uzmanları arasından seçilen üyelerden ölenlerin yerine yenisini kim seçiyor?",
        "o": [
         "Nobel Kurumu Başkanlığı",
         "Nobel Kurumu üyeleri",
         "Yarışmayla seçiliyor"
        ],
        "a": 1,
        "e": "«Ölenlerin yerine yenisini diğer üyeler seçiyor» — akademiya aʼzolarining oʻzi: B."
       },
       {
        "q": "Nobel ödülüne kim aday önerebiliyor?",
        "o": [
         "Sadece Nobel Kurumu yetkilileri",
         "Yazar birlikleri, üniversiteler, Akademi üyeleri",
         "Yazarın yaşadığı ülkenin Yazarlar Birliği"
        ],
        "a": 1,
        "e": "Yozuvchilar tashkilotlari, universitetlar, akademiya aʼzolari nomzod koʻrsata oladi: B."
       },
       {
        "q": "Eserler seçilirken genelde hangi kriterler belirleniyor?",
        "o": [
         "Edebiyatta yenilik ve dili zenginleştirme",
         "Eserin evrensel ve çevrilebilir olması, kronolojik bir karakter taşıması",
         "Eserin yalnızca başka bir dile kolay çevrilebilmesi"
        ],
        "a": 0,
        "e": "«Genel olarak edebiyatta yenilik, çıtayı yükseltme, dili zenginleştirme gibi kriterlerden söz edilir» — umumiy mezonlar: A. B dagilar — kotibning oʻz mezonlari."
       },
       {
        "q": "Eserin evrensel bir karakter taşıması için hangi özelliğe sahip olması gerekiyor?",
        "o": [
         "Başka ülkelerdeki okurlarca önceden tanınmış olması",
         "Yaratıldığı kültürün dışında da anlaşılabilmesi",
         "Yaratıldığı zamandan sonra da okunabilmesi"
        ],
        "a": 1,
        "e": "Birinchi toʻsiq — geografik: asar yaratilgan madaniyatdan tashqarida ham tushunilishi kerak: B."
       },
       {
        "q": "Eserin kronolojik bir mesafeyi aşabilmesi neye dayanır?",
        "o": [
         "Yaratıldığı zamandan sonra da okunabilmesine",
         "Eser yaratılmadan önce ün kazanmasına",
         "Eser yaratılırken başka ülkelerin kültürünün de göz önüne alınmasına"
        ],
        "a": 0,
        "e": "«Yaratıldığı zamandan başka bir zaman içinde de yaşayacak» — 100 yildan keyin ham oʻqiladimi: A."
       },
       {
        "q": "Orhan Pamuk, Batı romanının anlatım geleneklerini neyle geliştirmiştir?",
        "o": [
         "Fars, Arap ve Türk gelenekleriyle",
         "Avrupa gelenekleriyle",
         "Dünya gelenekleriyle"
        ],
        "a": 0,
        "e": "Orhan Pamuk Gʻarb romanini fors, arab va turk hikoya anʼanalari bilan rivojlantirgan: A."
       }
      ],
      "audio": {
       "media": "2-mock",
       "from": 1508,
       "to": 2142.5,
       "once": true
      }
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
         "Yunus Emre, kıtlık yüzünden Hacı Bektaş-ı Veli’nin yanına gitmiştir.",
         "Yunus Emre, Tapduk Emre’nin yanına kendini affettirmek için geri dönmüştür.",
         "Yunus Emre, cennete gitmek değil, Allah’ın sevgisine erişebilmek için uğraşmıştır.",
         "Yunus Emre’nin eserlerine hiçbir zaman başka âşıkların eserleri karışmamıştır."
        ],
        "a": 3,
        "e": "D xatboshida: «Başlangıçta eserlerine başka âşıkların eserleri karıştırıldıysa da sonradan bunlar ayıklanmıştır» — demak aralashgan, keyin ajratilgan. A, B, C matndan chiqadi."
       },
       {
        "q": "Yunus Emre’nin tasavvufi olgunluğa ulaşması hakkındaki menkıbeler hangi paragrafta vardır?",
        "a": 2,
        "e": "C: Tapduk Emreʼdan ayrilgan paytdagi voqealardan keyin Yunus istagan darajaga yetganini anglaydi, qaytib keladi — ostona rivoyati. Ortiqcha: B va E."
       },
       {
        "q": "Yunus Emre’nin dil ve üslup tercihleri aracılığıyla geniş halk kitlelerine ulaşabilmesini sağlayan edebî özellikleri hangi paragrafta vurgulanmaktadır?",
        "a": 3,
        "e": "D: xalqqa xalq tilida murojaat qilgan, Öz Türkçe, «halkın şairi»."
       },
       {
        "q": "Biyografik verilerin sınırlılığına rağmen, dolaylı kanıtlar ve akademik yorumlar aracılığıyla Yunus Emre’nin yaşam kronolojisinin inşa edilmeye çalışıldığı bölüm hangisidir?",
        "a": 0,
        "e": "A: hayoti haqida kam maʼlumot, tadqiqotchilar fikri, 1238–1320 yillar asarlardagi gaplardan chiqarilgan."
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
  },
  {
   "id": "b3",
   "tr": "3. Bilet",
   "uz": "3-bilet",
   "free": true,
   "l": {
    "min": 45,
    "extra": 10,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savollarni tinglang (har biri ikki marta). Har bir savolga mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Sözleşme koşulları çok karmaşık, anlamak zor oldu.",
         "Henüz imzalamadım, önce avukatıma göstermek istiyorum.",
         "Evet, imzaladım; iki nüsha olduğu için bende bir kopya kaldı."
        ],
        "a": 1,
        "e": "Savol: «Sözleşmeyi imzaladın mı?» (shartnomani imzaladingmi?) — «Hali imzolamadim, avval advokatimga koʻrsatmoqchiman». A savolga javob emas."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Bu şehir son yıllarda çok hızlı gelişti.",
         "Ailemiz burada, köklü bir hayatımız var, ayrılmak kolay değil.",
         "Büyük şehirlerde yaşamanın hem avantajı hem dezavantajı var."
        ],
        "a": 1,
        "e": "Savol: «Bu şehirde neden yaşamaya devam ediyorsunuz?» — sababini aytadi: oilamiz shu yerda, ildizimiz bor."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "İşten sonra zihnimi boşaltıyor, benim için çok değerli.",
         "Bu hobi çok popüler, pek çok insan ilgileniyor.",
         "Bu hobiye başlamak için çok para ve zaman harcadım."
        ],
        "a": 0,
        "e": "Savol: «Bu hobiye neden bu kadar zaman ayırıyorsun?» — «Ishdan keyin fikrimni boʻshatadi, men uchun juda qadrli»."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Başta zor göründü ama şimdi çok daha iyi hissediyoruz.",
         "Değişiklikler hep tartışmalı olur, bu normal bir şey.",
         "Değişiklik kararı çok hızlı alındı, daha iyi düşünülmeliydi."
        ],
        "a": 0,
        "e": "Savol: «Bu değişiklik doğru bir karar mıydı sence?» — fikrini aytadi: boshida qiyin tuyuldi, endi ancha yaxshi."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Stres bazen kendiliğinden geçiyor, çok endişelenme.",
         "İşte çok önemli bir sunum vardı, yoğun bir şekilde hazırlandım.",
         "Stresli olmak sağlık için zararlı, daha dikkatli olmalısın."
        ],
        "a": 1,
        "e": "Savol: «Geçen hafta neden bu kadar stresliydin?» — sababi: ishda muhim taqdimot bor edi."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Eve geç gelmek bazen kaçınılmaz oluyor.",
         "Akşam yemeklerini dışarıda yemek çok pahalıya çıkıyor.",
         "Yolda eski bir arkadaşıma rastladım, kısa bir sohbet ettik."
        ],
        "a": 2,
        "e": "Savol: «Bu akşam neden eve geç geldin?» — sababi: yoʻlda eski doʻstimni uchratib, biroz suhbatlashdik."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Evet, aldım; eskisi çok yavaşlamıştı, artık çok memnunum.",
         "Yeni telefon modelleri her yıl çıkıyor, takip etmek zor.",
         "Telefon almadan önce fiyatları iyice karşılaştırmak lazım."
        ],
        "a": 0,
        "e": "Savol: «Yeni telefon aldın mı sonunda?» — «Ha, oldim; eskisi juda sekinlashgan edi»."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Konserler genellikle çok geç bitiyor, yorucu oluyor.",
         "Bilet almayı unuttum, fark ettiğimde hepsi dolmuştu.",
         "O sanatçının konseri geçen yıl da çok güzeldi, kaçırmıştım."
        ],
        "a": 1,
        "e": "Savol: «Neden o konsere gitmedin, çok güzelmiş» — sababi: chipta olishni unutibman, hammasi sotilib ketgan."
       }
      ],
      "audio": {
       "media": "3-mock",
       "from": 0,
       "to": 99,
       "once": true
      }
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B1",
      "d": "Göç (migratsiya) haqidagi matnni tinglang. Har bir gap eshitganingizga koʻra toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "qs": [
       {
        "q": "Göç kavramı yalnızca uluslararası sınırları aşan nüfus hareketlerini kapsamaktadır.",
        "a": 1,
        "e": "Yanlış: koʻchish «bir ülke içinde olabileceği gibi uluslararası bir sınırı geçerek de» boʻladi — faqat xalqaro emas."
       },
       {
        "q": "İnsani hareketliliği tanımlamada temel ölçüt gönüllülük ya da zorunluluk olmaktadır.",
        "a": 0,
        "e": "Doğru: «en temel unsur, bu hareketlerin gönüllü mü yoksa zorunlu şekilde mi gerçekleştiğidir»."
       },
       {
        "q": "Göç kavramı hem toplumsal bir neden hem de sonuç olarak değerlendirilebilmektedir.",
        "a": 0,
        "e": "Doğru: ijtimoiy va iqtisodiy oʻzgarishlar natijasida paydo boʻlsa — natija, ularga hissa qoʻshsa — sabab deb qaraladi."
       },
       {
        "q": "Yurt dışında öğrenim gören öğrenciler göç tanımının kapsamı dışında tutulmaktadır.",
        "a": 1,
        "e": "Yanlış: 4–5 yilini boshqa joyda oʻqishga sarflaydigan talabalar ham koʻchish tushunchasiga kiradi."
       },
       {
        "q": "Göçün farklı disiplinleri kapsaması, kavrama ortak bir tanım getirilmesini güçleştirmektedir.",
        "a": 0,
        "e": "Doğru: koʻp fan va sohalarni qamrab olgani uchun taʼriflash qiyinlashadi, har soha oʻz taʼrifini ishlatadi."
       },
       {
        "q": "Toplum bilimciler göç olgusunu hukuki sınırlar temelinde ele almaktadır.",
        "a": 1,
        "e": "Yanlış: jamiyatshunoslar koʻchishni ijtimoiy tartibga taʼsiri orqali oʻrganadi; huquqiy maqomlar — huquqshunoslarning mavzusi."
       }
      ],
      "audio": {
       "media": "3-mock",
       "from": 99,
       "to": 425.1,
       "once": true
      }
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Toʻrt kishining turli vaziyatlardagi nutqini tinglang. Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkita sarlavha ortiqcha.",
      "o": [
       "Farkındalığın Değişim İçin Yetmediği Durumlar",
       "Tehlike Olmasa da Devreye Giren Korku",
       "Kırılmaların Kimliği Derinleştirmesi",
       "Zihnin Kendi Kendini Haklı Çıkarma Eğilimi",
       "Öz Farkındalığın Yanlış Uygulanmasının Sonuçları",
       "Kriz Anlarında Verilen Kararların Önemi"
      ],
      "qs": [
       {
        "q": "1. konuşmacı",
        "a": 3,
        "e": "1-notiq — inson ongi oʻzini aslidagidan izchil va mantiqiy koʻradi, oʻtgan qarorlar keyin oqlanadi: D."
       },
       {
        "q": "2. konuşmacı",
        "a": 1,
        "e": "2-notiq — haqiqiy xavf boʻlmasa ham qoʻrquv ishga tushadi (rad etilish, muvaffaqiyatsizlik qoʻrquvi): B."
       },
       {
        "q": "3. konuşmacı",
        "a": 2,
        "e": "3-notiq — inqiroz va yoʻqotishlar kimlikni yetuklashtiradi, «sarsılmadan geçirilen bir hayat, sınanmamış bir kimlik»: C."
       },
       {
        "q": "4. konuşmacı",
        "a": 0,
        "e": "4-notiq — «Anlamak değişmek için yeterli değildir», farkındalık — boshlanish, oxirgi nuqta emas: A. Ortiqcha: E va F."
       }
      ],
      "audio": {
       "media": "3-mock",
       "from": 425.1,
       "to": 665,
       "once": true
      }
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "map": {
       "w": 370,
       "h": 196,
       "gate": {
        "t": "Giriş Kapısı",
        "x": 66,
        "y": 178,
        "w": 64,
        "h": 16
       },
       "boxes": [
        {
         "l": "A",
         "x": 326,
         "y": 142,
         "w": 22,
         "h": 22
        },
        {
         "l": "B",
         "x": 326,
         "y": 56,
         "w": 22,
         "h": 22
        },
        {
         "l": "C",
         "x": 202,
         "y": 142,
         "w": 22,
         "h": 22
        },
        {
         "l": "D",
         "x": 115,
         "y": 142,
         "w": 22,
         "h": 22
        },
        {
         "l": "E",
         "x": 99,
         "y": 65,
         "w": 22,
         "h": 22
        },
        {
         "l": "F",
         "x": 65,
         "y": 10,
         "w": 22,
         "h": 22
        },
        {
         "l": "G",
         "x": 13,
         "y": 96,
         "w": 22,
         "h": 22
        },
        {
         "l": "H",
         "x": 323,
         "y": 10,
         "w": 22,
         "h": 22
        }
       ],
       "named": [
        {
         "t": "Hemşire Masası",
         "x": 139,
         "y": 4,
         "w": 120,
         "h": 34,
         "fs": 7
        },
        {
         "t": "Laboratuvar",
         "x": 176,
         "y": 58,
         "w": 110,
         "h": 36,
         "fs": 7
        },
        {
         "t": "Terapi Odası",
         "x": 309,
         "y": 80,
         "w": 56,
         "h": 40,
         "fs": 6
        },
        {
         "t": "Vestiyer",
         "x": 5,
         "y": 134,
         "w": 80,
         "h": 38,
         "fs": 7
        },
        {
         "t": "Giysi Dolabı",
         "x": 140,
         "y": 136,
         "w": 58,
         "h": 34,
         "fs": 5.5
        },
        {
         "t": "Giysi Dolabı",
         "x": 227,
         "y": 136,
         "w": 52,
         "h": 34,
         "fs": 5.5
        }
       ],
       "img": {
        "src": "img/mock/b3-kroki.jpg",
        "w": 1000,
        "h": 715,
        "alt": "Kroki: Giriş Kapısı, Vestiyer, Giysi Dolabı, Laboratuvar, Hemşire Masası, Terapi Odası; A–H harfli xonalar"
       }
      },
      "qs": [
       {
        "q": "Hasta Odası",
        "a": 0,
        "e": "Hasta odası — kirish koridorining sharqiy uchi, janubi-sharqiy burchak: A."
       },
       {
        "q": "Dinlenme Odası",
        "a": 4,
        "e": "Dinlenme odası — gʻarbiy qanotning oʻrta qismi, xodimlar dam oladigan koʻp vazifali xona: E."
       },
       {
        "q": "Acil Müdahale Odası",
        "a": 6,
        "e": "Acil müdahale — binaning janubi-gʻarbiy chiqiq qismi, ataylab alohida joylashgan: G."
       },
       {
        "q": "Muayene Odası",
        "a": 1,
        "e": "Muayene odası — sharqiy devor boʻylab shimolga, oʻrta-sharqda; uning janubiy qoʻshnisi — Terapi Odası: B."
       },
       {
        "q": "İdari Ofis",
        "a": 7,
        "e": "İdari ofis — shimoli-sharqiy burchak: H. Ortiqcha harflar: C, D (tibbiy chiqindi xonasi — kiyim shkaflarining gʻarbida) va F (shimoli-gʻarbiy burchak — shifokor xonasi)."
       }
      ],
      "audio": {
       "media": "3-mock",
       "from": 665,
       "to": 1045.9,
       "once": true
      }
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Uchta suhbatni tinglang (har biri ikki marta). Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "h": "1-suhbat · Diksiyon",
        "q": "Aşağıdaki ifadelerden hangisi yanlıştır?",
        "o": [
         "L’den sonra gelen A harfi Türkçede her zaman ince okunmalıdır.",
         "Lamba ve laf kelimeleri doğru telaffuzda kalın A ile söylenmelidir.",
         "Bu hata özellikle genç nesil arasında yaygın bir diksiyon sorunu olarak öne çıkmaktadır."
        ],
        "a": 1,
        "e": "Notiq: L dan keyingi A ingichka aytiladi, «asla kalın söylenmez»; «laf, lazım, lamba» ni yoʻgʻon aytish — eng koʻp uchraydigan xato. Demak B notoʻgʻri."
       },
       {
        "q": "Aşağıdaki ifadelerden hangisi doğrudur?",
        "o": [
         "Konuşmacı diksiyon hatalarının yalnızca eğitimsiz kişilerde görüldüğünü düşünmektedir.",
         "L’den sonra gelen A kuralı Türkçede yalnızca bazı kelimelere uygulanmaktadır.",
         "Konuşmacıya göre bu hata gençler arasında giderek yaygınlaşan bir telaffuz sorunudur."
        ],
        "a": 2,
        "e": "«En yaygın hatalardan biri şu anda gençler arasında» — C toʻgʻri; A va B notiq aytganiga zid."
       },
       {
        "h": "2-suhbat · Titan",
        "q": "Titan’da hidrojenin yüzeye yakın azalması neden yaşam kanıtı olarak değerlendirilmektedir?",
        "o": [
         "Hidrojenin Titan’ın atmosferinde normalde hiç bulunmaması gerektiği için",
         "McKay’in hipotezine göre oradaki canlıların hidrojen tükettiği ve bu tüketimin ölçülebilir bir azalmaya yol açacağı öngörüldüğü için",
         "Hidrojenin sıvı metanla birleşerek organik bileşikler oluşturduğunun bilinmesi nedeniyle"
        ],
        "a": 1,
        "e": "Olim taxmini: u yerdagi tirik mavjudotlar vodorod isteʼmol qiladi, shuning uchun yuzaga yaqin vodorod kamayishi kerak: B."
       },
       {
        "q": "Aşağıdaki ifadelerden hangisi yanlıştır?",
        "o": [
         "Titan’daki göller, dünyadakilerin aksine metan içermektedir.",
         "McKay, sonda verilerini beklemeden önce hipotezini yayımlamıştır.",
         "Sonda verileri McKay’in öngörülerini yalnızca kısmen doğrulamıştır."
        ],
        "a": 2,
        "e": "Zond maʼlumoti olimning aytganini toʻliq tasdiqladi («tam adamın dediği çıkıyor») — «qisman» degan C notoʻgʻri."
       },
       {
        "h": "3-suhbat · Mimar Sinan",
        "q": "Konuşmacı, Mimar Sinan’ın iyi bir matematikçi olması gerektiğini nasıl gerekçelendirmektedir?",
        "o": [
         "Dönemin kaynaklarında Sinan’ın matematik eğitimi aldığına dair bilgiler bulunduğunu söyleyerek",
         "O çağda yapılar inşa edebilmenin ancak güçlü bir matematiksel altyapıyla mümkün olabileceğini ima ederek",
         "Sinan’ın eserlerinin geometrik oranları incelendiğinde matematiksel mükemmelliğini ortaya koyduğunu belirterek"
        ],
        "a": 1,
        "e": "«Onu bilmiyorum ama olması lazım… yoksa o binaları yapamaz» — xulosa orqali asoslaydi: B."
       },
       {
        "q": "Aşağıdaki ifadelerden hangisi doğrudur?",
        "o": [
         "Konuşmacı, Mimar Sinan’ın matematik dehası olduğunu kesin bir bilgi olarak sunmaktadır.",
         "Konuşmacı, Sinan’ın matematiksel yetkinliğini çıkarımsal bir mantıkla savunmakta ancak bunu kesin bir bilgi olarak sunmaktan kaçınmaktadır.",
         "Konuşmacı, Sinan’ın eserlerinin niteliğinden çok sayısına odaklanarak büyüklüğünü ön plana çıkarmaktadır."
        ],
        "a": 1,
        "e": "Notiq «bilmiyorum ama olması lazım» deydi — aniq maʼlumot sifatida emas, mantiqiy xulosa sifatida: B."
       }
      ],
      "audio": {
       "media": "3-mock",
       "from": 1045.9,
       "to": 1337.7,
       "once": true
      }
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Postmodern taʼlim haqidagi maʼruzani tinglang. Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Postmodern eğitim anlayışına göre bilginin temel işlevi aşağıdakilerden hangisiyle en iyi açıklanabilir?",
        "o": [
         "Bilginin kalıcı ve evrensel doğrulara dayanan bir birikim olarak kuşaktan kuşağa aktarılması",
         "Bilginin öğrenilmesinden çok tüketilmesi ve ona erişim yollarının kazandırılması",
         "Bilginin standart müfredat çerçevesinde sistematik biçimde öğrenciye aktarılması"
        ],
        "a": 1,
        "e": "«Bilginin öğrenilmesinden çok tüketilmesi önem kazanmaktadır… eğitimin görevi bilgiyi elde etmenin yollarını öğretmek»: B."
       },
       {
        "q": "Postmodern eğitimde öğretmen-öğrenci ilişkisine dair aşağıdaki çıkarımlardan hangisi metinle en tutarlıdır?",
        "o": [
         "Öğretmen, bilginin tek ve otoriter kaynağı olmaya devam etmeli, ancak daha demokratik bir dil benimsemelidir.",
         "Öğretmenin otoritesi tamamen ortadan kaldırılmalı, onun yerine öğrenci kendi kendini yönetmelidir.",
         "Öğretmen ile öğrenci arasındaki hiyerarşik mesafe, güven temelli bir ilişkiyle ikame edilmelidir."
        ],
        "a": 2,
        "e": "Postmodern taʼlim oʻqituvchi va oʻquvchi orasidagi jarlikni olib tashlab, ishonchga asoslangan munosabatni oldinga chiqaradi: C."
       },
       {
        "q": "Aşağıdaki ifadelerden hangisi postmodern eğitim anlayışıyla doğrudan çelişir?",
        "o": [
         "Her mekân ve ortam, eğitimin gerçekleşebileceği bir alan olarak kabul edilmelidir.",
         "Evrensel ve nesnel doğrulara dayanan tek bir ulusal müfredat tüm öğrencilere uygulanmalıdır.",
         "Öğretim programları çok kültürlü ve çok yönlü bir içerik anlayışına sahip olmalıdır."
        ],
        "a": 1,
        "e": "Postmodern yondashuv «kati bir program anlayışına karşı çıkar», universal haqiqatlar oʻrnini yoʻqotgan — yagona qatʼiy dastur unga zid: B."
       },
       {
        "q": "Metne göre sanayi sonrası toplumda bireyden beklenen temel niteliklerin ortak paydası nedir?",
        "o": [
         "Uzmanlaşmış teknik beceri ve iş verimliliğine odaklanma",
         "Esneklik, özerklik, iletişim ve iş birliği gibi dinamik yetkinlikler",
         "Standart sınav başarısı ve akademik bilgi birikimi"
        ],
        "a": 1,
        "e": "Ijodkorlik, tanqidiy fikrlash, moslashuvchanlik, mustaqillik, muloqot, hamkorlik: B."
       },
       {
        "q": "Postmodernizmin eğitim felsefesi olarak eleştirilmesinin temel gerekçesi nedir?",
        "o": [
         "Öğrenci merkezli yaklaşımı ön plana çıkararak öğretmenin rolünü sınırlaması",
         "Eğitimsel çıkarımlarının yetersiz kalması, ağırlıklı olarak siyasal, sosyal ve ekonomik alanlara yönelmesi",
         "Evrensel bilgi anlayışını tamamen reddederek kültürel göreceliği mutlaklaştırması"
        ],
        "a": 1,
        "e": "«Eğitim felsefesi olmaktan çok siyasal, sosyal ve ekonomik alanlara yönelmesi nedeniyle çok eleştirilmiştir»: B."
       },
       {
        "q": "Postmodern eğitim anlayışında “görecelik” kavramının program tasarımına yansıması nasıl yorumlanabilir?",
        "o": [
         "Programın sabit ve herkese eşit biçimde uygulanan bir çerçeve içinde tutulması gerektiği",
         "Farklı kültürel değerlerin ve bireysel gerçekliklerin programa yansıtılmasını zorunlu kılan esnek bir yaklaşım",
         "Bilimsel bilginin programdaki ağırlığının artırılarak göreceliğin sınırlandırılması"
        ],
        "a": 1,
        "e": "Dasturlarda koʻp qirralilik va koʻp madaniyatlilik, nisbiylik va individuallik — moslashuvchan yondashuv: B."
       }
      ],
      "audio": {
       "media": "3-mock",
       "from": 1337.7,
       "to": 1732.7,
       "once": true
      }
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
      "title": "İnsan ve Doğa",
      "text": "Doğa ile uyumlu yaşam, çevre duyarlılığı özellikle genç kuşakları etkisi altına alıyor. Doğayla uyumlu yaşama isteğine ilginin artmasındaki en büyük etken, endüstrinin ve aşırı (1) ___ beraberinde getirdiği olumsuzluklardır. İnsanların eleştirileri öncelikle artan (2) ___ karşı olmuştur. Çünkü doğal kaynakların azalması; toprak, hava ve su kirliliğinin artmasıyla kuraklığa ve çölleşmeye neden olmaktadır.\n\nHâlbuki günümüzde modern yapıların inşasında kullanılan teknoloji, özellikle sanayileşmenin neden olduğu doğaya (3) ___ mimariden insanlığı kurtarabilir. Gelecek nesillere bunun olabilirliğini göstermek amacıyla Eskişehir’de yeni açılan teknoloji parkının içerisinde “Eskişehir Enerji Evi”nin yapımına başlandı. Bu evin işlevini en yalın hâliyle “toprağın yükselerek (4) ___ içine alması” olarak tanımlayabiliriz.\n\nYapısı ve konumuyla ısı ve ışıktan enerji (5) ___ sağlayan, ayrıca geleneksel Anadolu mimarisini örnek alan bu ev, insanların gelecekte doğayla uyumlu bir şekilde yaşayabileceğinin en somut örneğidir. Doğayı yıpratmayan, (6) ___ ve dönüştürülebilir enerji kaynaklarını kullanan binaların çoğalması, yaşam alanlarımızın genişlemesine ve çevreyle olan ilişkilerimizin normalleşmesine büyük ölçüde katkı sağlayacaktır.",
      "o": [
       "çevre kirliliğine",
       "yabancılaşmış",
       "nüfus yoğunluğunun",
       "tükenmiş",
       "sürdürülebilir",
       "tasarrufu",
       "sanayileşmenin",
       "ışığı"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 2,
        "e": "«Aşırı nüfus yoğunluğunun beraberinde getirdiği olumsuzluklar» — aholining haddan tashqari zichligi olib kelgan salbiy holatlar. «-nın» qaratqich qoʻshimchasi «getirdiği» bilan bogʻlanadi."
       },
       {
        "q": "2. boşluk",
        "a": 0,
        "e": "«Artan çevre kirliliğine karşı» — «karşı» koʻmakchisi joʻnalish kelishigini (-e) talab qiladi; keyingi gap ham ifloslanish haqida."
       },
       {
        "q": "3. boşluk",
        "a": 1,
        "e": "«Doğaya yabancılaşmış mimari» — tabiatdan begonalashgan meʼmorchilik: sanoatlashuv sabab boʻlgan."
       },
       {
        "q": "4. boşluk",
        "a": 7,
        "e": "«Toprağın yükselerek ışığı içine alması» — tuproq koʻtarilib yorugʻlikni ichiga oladi: keyingi xatboshidagi «ısı ve ışıktan enerji» ga mos."
       },
       {
        "q": "5. boşluk",
        "a": 5,
        "e": "«Enerji tasarrufu sağlayan» — energiya tejaydigan."
       },
       {
        "q": "6. boşluk",
        "a": 4,
        "e": "«Sürdürülebilir ve dönüştürülebilir enerji kaynakları» — barqaror va qayta ishlanadigan energiya manbalari. Ortiqcha soʻzlar: «tükenmiş», «sanayileşmenin»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Vaziyatlarni (A–J) va eʼlonlarni (7–14) oʻqing. Har bir eʼlonga mos vaziyatni tanlang. Har biri bir marta ishlatiladi, ikkitasi ortiqcha.",
      "o": [
       "Antrenman bitmişti ama telefona baktım — vücudum hâlâ çalışıyor, sayılar durmadan değişiyordu.",
       "Düzenli spor yapan insanların daha mutlu olduğunu okuyunca harekete geçmeye karar verdim.",
       "Babam ‘eve spor salonu kuruyoruz’ dedi, ben de ‘barı kim tutacak?’ dedim; şimdi korkmadan çalışıyorum.",
       "İki yıldır köşede duruyordu, sonunda açtım — içinden çıkan şeyi görünce pişman olmadım.",
       "Spor yaparken müzik dinlemek konsantrasyonumu artırıyor, kulaklıksız antrenman yapamıyorum.",
       "Şehirden uzaklaştıkça pedal daha hafif basılıyor gibi geliyor, belki de sadece öyle hissediyorum.",
       "Sabahın sessizliğinde yere uzanıp sadece nefes almak — bu kadar basit şeyin bu kadar iyi geleceğini bilmiyordum.",
       "Günün en zor kısmını bitirince garajıma geçiyorum, on beş dakika sonra her şey daha hafif görünüyor.",
       "Kollarım, sırtım, bacaklarım — hangisi daha çok yanıyor diye sayamıyorum ama durmak istemiyorum.",
       "Bir yanlış adım, bir kaymak — o an ellerimin neye tutunduğunu hissedebilmek her şeyden önemli."
      ],
      "qs": [
       {
        "q": "SATILIK — Kürek Makinesi (Rowing): Evde kullanıldı, az kullanılmış. Marka: Concept2 Model D. Tüm dirençler çalışıyor, monitör sağlam. Taşıma için sökülebilir. Fiyat: 18.000 TL (orijinal fiyatının yarısı).",
        "a": 8,
        "e": "Eshkak eshish trenajyorida qoʻl, bel va oyoqlar birga ishlaydi — I."
       },
       {
        "q": "SATILIK — Takip Saati ve Akıllı Bant Seti: Garmin Forerunner 955 + Whoop 4.0 bant birlikte satılmaktadır. GPS, kalp ritmi, uyku ve stres takibi mevcut. Koşucu ve triatletler için ideal. Kutularıyla birlikte. Fiyat: 12.500 TL.",
        "a": 0,
        "e": "Yurak urishini kuzatuvchi soat — mashgʻulotdan keyin telefonda raqamlar oʻzgarib turadi: A."
       },
       {
        "q": "SATILIK — Dağcılık Ekipmanı Seti: Kask, ip, karabina seti, tırmanma ayakkabısı (42 numara) ve sırt çantası dâhil. Güvenli koşullarda kullanıldı. Dağcılığı bırakmak zorunda kaldım, ekipmanlar bakımlı. Fiyat: 9.500 TL.",
        "a": 9,
        "e": "Togʻga chiqishda bir notoʻgʻri qadam — qoʻl nimani ushlab turgani muhim: J."
       },
       {
        "q": "SATILIK — Profesyonel Boks Torba Seti: Duvara monte boks torbası, eldiven (L beden), kafa bandı ve atlama ipi seti. Garajda kurulu, taşınma nedeniyle satılıyor. Taşıma alıcıya ait. Fiyat: 4.200 TL.",
        "a": 7,
        "e": "Boks qopi garajda oʻrnatilgan — kun oxirida garajga oʻtib, 15 daqiqada yengil tortish: H."
       },
       {
        "q": "SATILIK — Yeni Nesil Akıllı Koşu Bandı: NordicTrack Commercial 1750, ekranlı, eğimli, Bluetooth bağlantılı. Hiç kullanılmamış, hâlâ ambalajında. Hediye geldi, evde yeri yok. Fiyat: 32.000 TL (piyasa: 48.000 TL).",
        "a": 3,
        "e": "Hech ishlatilmagan, hali qadogʻida turgan, sovgʻa qilingan yugurish yoʻlakchasi — «İki yıldır köşede duruyordu, sonunda açtım»: D."
       },
       {
        "q": "SATILIK — Yoga ve Pilates Seti: Manduka PRO yoga matı, 3’lü blok seti, 2 adet direnç bandı, denge topu ve askı (TRX tipi) dâhil. Hepsi birlikte satılmaktadır, ayrı ayrı satılmaz. Fiyat: 2.800 TL.",
        "a": 6,
        "e": "Yoga gilamchasi — tong sukunatida yerga choʻzilib nafas olish: G."
       },
       {
        "q": "SATILIK — Karbon Yolculuk Bisikleti: Trek Domane AL5, 2022 model, 54 cm kadro, 105 grupset. 3.200 km’de, bakımı yapıldı. Şehir içi ve uzun yol turizmi için ideal. Kask ve aksesuar pakete dâhil. Fiyat: 45.000 TL.",
        "a": 5,
        "e": "Uzoq yoʻl velosipedi — shahardan uzoqlashgan sari pedal yengillashadi: F."
       },
       {
        "q": "SATILIK — Halter ve Ağırlık Seti: 100 kg döküm ağırlık seti, olimpik bar, squat rack ve bench press sehpası dâhil. Ev spor salonu kurmak isteyenler için eksiksiz set. Kurulum alıcıya ait. Fiyat: 15.000 TL.",
        "a": 2,
        "e": "Uyda sport zali va shtanga (bar) — C. Ortiqcha vaziyatlar: B va D."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Oltita xatboshini (I–VI) oʻqing va har biriga mos sarlavhani tanlang (A–H). Har bir sarlavha bir marta ishlatiladi, ikkitasi ortiqcha.",
      "title": "Okyanuslar: Gezegenimizin Bilinmeyeni",
      "o": [
       "Atlantik Okyanusu’nun Keşif Tarihi",
       "Deniz Koruma Alanları ve Restorasyon",
       "Derin Deniz Balıkçılığının Ekonomisi",
       "Derin Deniz Ekosistemleri ve Yaşamın Sınırları",
       "Mercan Resiflerinin Yıkımı",
       "Okyanus Kaynaklı Bilimsel ve Tıbbi Yenilikler",
       "Okyanusların Hayati Önemi ve Keşfedilmemişliği",
       "Plastik Kirliliğinin Boyutu ve Kalıcılığı"
      ],
      "qs": [
       {
        "h": "I. paragraf",
        "q": "Okyanuslar Dünya yüzeyinin yüzde yetmişinden fazlasını kaplamakta, gezegenimizin ürettiği oksijenin yaklaşık yarısını sağlamakta ve sanayi devrimi sonrasında atmosfere salınan fazla ısının büyük bölümünü emmektedir. İklim sisteminin bu temel düzenleyicisi olmaksızın gezegenimiz çok daha hızlı ve şiddetli biçimde ısınıyor olacaktı. Tüm bu hayati işlevlere karşın okyanus tabanının yalnızca yüzde yirmisi ayrıntılı biçimde haritalandırılabilmiştir; bu oran, Ay yüzeyinin haritalanma düzeyinin oldukça gerisinde kalmaktadır. En derinlerdeki hendekler, geniş orta okyanus sırtları ve abisal ovalar büyük ölçüde keşfedilmemiş olarak kalmakta; insan medeniyetinin varlığına zemin hazırlayan bu dev mavi alanı anlamak giderek daha acil bir gereklilik hâline gelmektedir.",
        "a": 6,
        "e": "Okeanlar kislorod beradi, iqlimni boshqaradi, lekin tubining atigi 20% i xaritaga tushirilgan — G: hayotiy ahamiyati va oʻrganilmaganligi."
       },
       {
        "h": "II. paragraf",
        "q": "Okyanus derinlikleri, olağanüstü direnç ve uyum yetenekleri sayesinde hayatta kalmayı başaran benzersiz ekosistemler barındırmaktadır. Güneş ışığının hiçbir zaman ulaşamadığı hidrotermal bacalar, volkanik ısı ve kükürt bileşiklerinden enerji üreten kemosentez sürecine dayalı, tamamen kendine özgü besin zincirlerine ev sahipliği yapmaktadır. Titiz ve kapsamlı her araştırma seferi, bilim insanlarına ahtapot, balık, solucan ve mikroorganizma gibi kategorilerde yüzlerce yeni tür kaydettirmektedir. Bu keşifler, yaşamın yalnızca güneş enerjisine bağımlı olmadığını ve gerekli kimyasal koşulların bulunduğu her yerde var olabileceğini açıkça ortaya koymakta; bu bulgu aynı zamanda Jüpiter’in uydusu Europa gibi buzla kaplı gök cisimlerinde yaşam arayışını da anlamlı kılmaktadır.",
        "a": 3,
        "e": "Gidrotermal manbalar, xemosintez, yangi turlar, hayot faqat Quyoshga bogʻliq emas — D."
       },
       {
        "h": "III. paragraf",
        "q": "Plastik kirliliği, okyanuslar için bugün var olan en görünür, en yaygın ve en kalıcı tehditlerden biri konumuna gelmiştir. Her yıl sekiz ila on iki milyon ton arasında plastik atık çeşitli yollarla denizlere karışmakta; bu malzeme ekosistem içinde yüzyıllar, hatta binlerce yıl boyunca çözünmeksizin varlığını sürdürmektedir. Balina midelerinde bulunan plastik torbalar, Büyük Pasifik Çöp Adası gibi dev yüzen atık birikintileri, balıkçı ağlarına dolanan kaplumbağalar ve balıklar ile tüm besin zincirine sızan mikroplastikler bu sorunun boyutlarını gözler önüne sermektedir. Özellikle mikroplastikler artık en derin okyanus hendeklerinden kutup buzullarına, şehirlerin içme suyundan insan kanına kadar ulaşmaktadır; bu gerçek, insanlığın okyanuslarla kurduğu ilişkiyi yeniden sorgulamayı zorunlu kılmaktadır.",
        "a": 7,
        "e": "Har yili 8–12 mln tonna plastik, mikroplastik inson qonigacha — H."
       },
       {
        "h": "IV. paragraf",
        "q": "Okyanus ısınması ve giderek artan asitlenme, mercan resiflerinin uzun vadeli varlığını tehdit eden varoluşsal bir tehlike oluşturmaktadır. Deniz suyu ısındığında mercanlar, yaşamsal fotosentezi gerçekleştiren simbiyotik alglerini dışarı atmakta; bu süreç mercanların ikonik renklerini yitirerek beyazlaşmasına, yani ağartma olgusuna yol açmaktadır. Bu durumun haftalar ya da aylar boyunca kesintisiz devam etmesi, mercanların ölümü anlamına gelmektedir. Büyük Bariyer Resifi ve Hint Okyanusu’ndaki resifler dâhil olmak üzere dünya genelindeki mercan ekosistemlerinin önemli bir bölümü, son on yılda tarihin kaydettiği en geniş çaplı ağartma olaylarına sahne olmuştur. Mercan resiflerini kaybetmek, biyolojik çeşitlilik açısından olduğu kadar milyarlarca insanın geçimini sağlayan balıkçılık ve turizm ekonomileri bakımından da felaket anlamına gelmektedir.",
        "a": 4,
        "e": "Marjonlarning oqarishi va nobud boʻlishi — E."
       },
       {
        "h": "V. paragraf",
        "q": "Deniz koruma alanları, ciddi baskı altındaki okyanus ekosistemlerini restore etmek ve onların direncini artırmak için bilimsel olarak en güçlü desteklenen araçlardan biri olarak öne çıkmaktadır. Uzun süreli izleme çalışmaları, iyi yönetilen ve gerçek anlamda koruma altına alınan bölgelerdeki balık popülasyonlarının, biyolojik çeşitliliğin ve habitat sağlığının belirgin biçimde iyileştiğini tutarlı biçimde ortaya koymaktadır. Bugün itibarıyla okyanusların yalnızca yüzde yedi ila sekizi resmî koruma statüsüne sahipken bunun çok daha küçük bir kısmı güçlü bir uygulama mekanizmasına kavuşturulabilmektedir. Bilim insanları okyanus yüzeyinin en az yüzde otuzunun yüksek koruma statüsüne kavuşturulmasını önermekte; bu hedefe ancak kapsamlı uluslararası iş birliği ve siyasi irade ile ulaşılabileceği vurgulanmaktadır.",
        "a": 1,
        "e": "Dengiz qoʻriqxonalari ekotizimni tiklaydi, 30% maqsad — B."
       },
       {
        "h": "VI. paragraf",
        "q": "Okyanus araştırmaları, tıp bilimleri ve mühendislik başta olmak üzere pek çok farklı alana yayılan beklenmedik ve değerli keşiflerin kapısını aralamıştır. Derin deniz süngerleri, bakterileri ve diğer deniz organizmaları; antikoagülan ilaçlar, antikanser bileşikler, güçlü antibiyotikler ve ağrı kesiciler dâhil pek çok tedavi edici bileşiğin kaynağı olmuştur. Mühendislik açısından bakıldığında köpek balığı derisinin mikro ölçekli yapısından esinlenen yüzeyler, hava taşımacılığı ve deniz araçlarında sürtünmeyi azaltmak amacıyla uygulanmaktadır. Derin deniz organizmalarının aşırı basınç ve soğuğa uyum sağlayan enzimleri ise biyoteknoloji alanında devrim niteliğinde uygulamalara zemin hazırlamaktadır. Tüm bu gelişmeler, okyanusların yalnızca korunması gereken bir doğal miras değil, aynı zamanda insanlığın geleceği için son derece değerli bir kaynak deposu olduğunu açıkça ortaya koymaktadır.",
        "a": 5,
        "e": "Dengiz organizmlaridan dorilar, akula terisidan ilhomlangan sirtlar, fermentlar — F. Ortiqcha: A va C."
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "B2",
      "d": "Matnni oʻqing. 21–24 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 25–29: gap matnga mos kelsa — «Doğru», zid boʻlsa — «Yanlış», matnda bu haqda maʼlumot boʻlmasa — «Verilmemiş».",
      "title": "Karar Vermenin Nörobilimine Dair",
      "text": "Yüzyıllar boyunca filozoflar ve ekonomistler, insanların temelde rasyonel varlıklar olduğunu varsaydı. Bu görüşe göre insanlar seçeneklerini soğukkanlılıkla değerlendirir, olası sonuçları dikkatle hesaplar ve kendileri için en iyi kararı alır. Homo economicus olarak bilinen bu model, yirminci yüzyılın büyük bölümüne kadar sosyal bilimlere egemen oldu. Ancak modern nörobilim ve davranışsal ekonomi alanlarındaki araştırmalar, bu anlayışın gerçeklikten ne kadar uzak olduğunu açıkça ortaya koydu. İnsan beynindeki karar alma süreci, bilim insanlarının uzun süre öngördüğünden çok daha karmaşık, duygusal ve evrimsel kısıtlamalarla şekillenmiş bir yapıya sahiptir. Bu durum, bireylerin kendi düşünce süreçleri hakkındaki köklü varsayımlarını yeniden ve derinlemesine sorgulamalarını zorunlu kılmaktadır.\n\nNörolojik açıdan bakıldığında kararlar, birbiriyle sürekli etkileşen iki farklı sistem aracılığıyla şekillenir. Birinci sistem prefrontal korteksle bağlantılıdır ve bilinçli, analitik düşünceyi yönetir. Bu sistem yavaş çalışır; seçenekleri karşılaştırmamıza ve uzun vadeli sonuçları ayrıntılı biçimde değerlendirmemize olanak tanır. İkinci sistem ise amigdala gibi daha eski beyin bölgelerinde yer alır ve çok daha hızlı işlev görür; bilinçli düşünme devreye girmeden önce güçlü duygusal tepkiler üretir. Nobel ödüllü psikolog Daniel Kahneman bu ayrımı ‘Sistem 1’ ve ‘Sistem 2’ olarak tanımlamış ve karar almada her iki sistemin de belirleyici rol oynadığını savunmuştur. Ancak günümüz nörobilimcileri, bu ayrımın pratikte çok daha girift bir gerçekliği yansıttığını ve iki sistemin çoğu zaman iç içe geçerek işlev gördüğünü hatırlatmaktadır.\n\nNörobilimdeki en ilgi çekici bulgulardan biri, duyguların karar alma sürecinde sandığımızdan çok daha önemli bir işlev üstlendiğini göstermektedir. Nörolog Antonio Damasio, beynin ventromedyal prefrontal korteks adı verilen bölgesinde hasar oluşan hastalar üzerinde kapsamlı araştırmalar yürüttü. Bu hastalar zekâ testlerinde normal puanlar alıyor ve mantıksal akıl yürütme becerilerini koruyordu. Buna karşın günlük hayattaki en basit kararları bile vermekte ciddi güçlük çektiler; önemsiz konularda saatlerce düşünüp taşınarak bir sonuca ulaşamadılar. Damasio’nun ‘somatik işaretleyici hipotezi’ne göre duygusal sinyaller, rasyonel analiz başlamadan önce belirli seçenekleri kabul edilebilir ya da olumsuz olarak işaretler; böylece hem karar sürecini hızlandırır hem de değerlendirme gerektiren seçenek sayısını yönetilebilir bir düzeye indirger. Bu çarpıcı bulgular, duyguların iyi karar almanın önünde bir engel değil, vazgeçilmez ve işlevsel bir bileşeni olduğunu açıkça kanıtlamaktadır.\n\nKarar almayı etkileyen bir diğer önemli etken ise zamansal indirim olarak adlandırılan eğilimdir. İnsanlar, ilerideki kazanımlar nesnel olarak daha değerli olsa bile anlık ödülleri genellikle çok daha cazip bulur. Beyin görüntüleme çalışmaları, anlık ödüllerin beyindeki ödül merkezlerini ertelenmiş ödüllere kıyasla çok daha güçlü biçimde harekete geçirdiğini ortaya koymaktadır. Atalarımız için hayatta kalmak adına mevcut kaynakları hemen ele geçirmek son derece işlevseldi; ancak aynı mekanizma, uzun vadeli tasarrufu, sağlıklı beslenmek için anlık isteklere direnmeyi ya da düzenli ders çalışmayı ciddi ölçüde zorlaştırmaktadır. Evrimsel açıdan avantajlı olan bu eğilim, modern yaşamın gerektirdiği uzun vadeli planlama anlayışıyla açıkça ve kaçınılmaz biçimde çelişmektedir.\n\nAraştırmacıları en çok şaşırtan bulgulardan biri ise sonradan gerekçe uydurma olgusudur. Çalışmalar, insanların bilinç dışı süreçler tarafından zaten alınmış olan kararlar için sonradan tutarlı ve inandırıcı açıklamalar ürettiğini ortaya koymaktadır. Yani kasıtlı bir tercih yaptığımızı zannettiğimizde, aslında yalnızca önceden verilmiş bir kararı sonradan anlamlandırıyor ve meşrulaştırıyor olabiliriz. Bu çarpıcı bulgu, irademizin ve özgür seçim yapma kapasitemizin gerçek sınırlarına ilişkin derin sorular doğurmakta; hem felsefe hem de psikoloji alanında canlı tartışmalara zemin hazırlamaktadır.\n\nTüm bu bulgular, insan iradesinin tamamen bir yanılsama olduğu anlamına gelmez. Aksine, beynin nasıl çalıştığını anlamak, daha bilinçli ve özgür seçimler yapabilmemize güçlü bir zemin hazırlar. Bilişsel davranışçı teknikler, farkındalık egzersizleri ve seçim ortamlarının akıllıca düzenlenmesi — uzmanların ‘dürtükleme’ adını verdiği yöntem — bu nörobiyolojik ön yargıların üstesinden gelmek için bilim insanları tarafından geliştirilmiş etkili ve pratik araçlardır. Kendi beynimizin kısıtlarını, eğilimlerini ve ön yargılarını tanımak; daha düşünceli, daha sorumlu ve nihayetinde daha özgür bireyler olabilmenin ilk ve en önemli adımını oluşturmaktadır.",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "qs": [
       {
        "q": "Damasio’nun araştırması, aşağıdakilerden hangisini en doğrudan sorgulamaktadır?",
        "o": [
         "Duyguların karar almayı her zaman olumsuz etkilediği düşüncesini",
         "Entelektüel kapasitenin tek başına iyi karar almak için yeterli olduğu varsayımını",
         "Amigdalanın uzun vadeli planlamada belirleyici rol oynadığı görüşünü",
         "Farkındalık egzersizlerinin beyin hasarını telafi edebildiği iddiasını"
        ],
        "a": 1,
        "e": "Bemorlarning zakovati joyida (testlarda normal ball), lekin oddiy qaror ham qabul qila olmagan — demak, aql oʻzi yetarli emas: B. A ham yaqin, lekin «en doğrudan» — B."
       },
       {
        "q": "Metne göre ‘zamansal indirim’ eğilimi modern insanda neden sorun yaratmaktadır?",
        "o": [
         "Bu eğilim, beynin ödül merkezlerinin tamamen işlevsiz kalmasına yol açar.",
         "Atalarımızdan miras kalan bu mekanizma, uzun vadeli hedefler gerektiren günümüz yaşamıyla çelişir.",
         "Anlık ödüller prefrontal korteksi kalıcı olarak hasar görmeye zorlar.",
         "Bu eğilim yalnızca finansal kararlarda etkili olup diğer alanlarda gözlemlenmez."
        ],
        "a": 1,
        "e": "«Evrimsel açıdan avantajlı olan bu eğilim, modern yaşamın … uzun vadeli planlama anlayışıyla … çelişmektedir» — B."
       },
       {
        "q": "Kahneman’ın Sistem 1 ve Sistem 2 ayrımı hakkında metinden çıkarılabilecek en doğru yargı hangisidir?",
        "o": [
         "Her iki sistem de tamamen bağımsız çalışır ve birbirini hiç etkilemez.",
         "Sistem 2, insanı her zaman Sistem 1’den daha iyi kararlara ulaştırır.",
         "Bu çerçeve karar almayı anlamada yararlı olmakla birlikte gerçekliği tam olarak yansıtmaz.",
         "Kahneman’ın modeli nörobilimciler tarafından tamamen geçersiz kabul edilmektedir."
        ],
        "a": 2,
        "e": "Bugungi neyrobiologlar bu ajratish amalda ancha murakkab ekanini va ikki tizim koʻpincha birga ishlashini eslatadi — C."
       },
       {
        "q": "Metnin son paragrafında yazar ne vurgulamak istemektedir?",
        "o": [
         "Beynin biyolojik yapısı gereği insanlar kötü kararlar almaktan kaçınamaz.",
         "Bilinçdışı süreçlerin farkına varılması, daha iyi kararlar almanın önünü açar.",
         "Nörobilimsel bulgular yalnızca akademik alanda değer taşır, günlük hayata uygulanamaz.",
         "İrade tamamen bir yanılsamadır ve özgür seçim mümkün değildir."
        ],
        "a": 1,
        "e": "Oʻz miyamizning cheklovlarini bilish — yaxshiroq, erkinroq qarorlarning birinchi qadami — B."
       },
       {
        "q": "Damasio’nun araştırmasındaki hastalar, beyin hasarından sonra zekâ testlerinde belirgin düşüş yaşadı.",
        "a": 1,
        "e": "Yanlış: «Bu hastalar zekâ testlerinde normal puanlar alıyor…»"
       },
       {
        "q": "Somatik işaretleyici hipotezine göre duygusal sinyaller, kişinin değerlendirmesi gereken seçenek sayısını azaltmaya yardımcı olur.",
        "a": 0,
        "e": "Doğru: «seçenek sayısını yönetilebilir bir düzeye indirger»."
       },
       {
        "q": "Kahneman, Nobel ödülünü prefrontal korteks üzerine yaptığı deneysel çalışmalar sayesinde kazanmıştır.",
        "a": 2,
        "e": "Verilmemiş: matnda Kahneman Nobel mukofoti sohibi ekani aytilgan, lekin mukofotni nima uchun olgani aytilmagan."
       },
       {
        "q": "Metne göre insanlar, aslında bilinç dışı süreçlerle alınmış kararlar için sonradan açıklamalar üretebilir.",
        "a": 0,
        "e": "Doğru: «sonradan gerekçe uydurma olgusu»."
       },
       {
        "q": "Yazar, nörobiyolojik ön yargıların farkında olmanın insanın daha iyi kararlar almasına katkı sağlayabileceğini savunmaktadır.",
        "a": 0,
        "e": "Doğru: oxirgi xatbosh — oʻz moyilliklarimizni bilish yaxshiroq tanlovlarga zamin yaratadi."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "d": "Matnni oʻqing. 30–32 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 33–35: har bir gap qaysi xatboshiga (A–E) tegishli ekanini toping. Ikkita xatbosh ortiqcha.",
      "title": "Eğitimde Dijital Dönüşüm",
      "text": "A) Dijital teknolojinin eğitime entegrasyonu, 21. yüzyılın en tartışmalı pedagojik gündemlerinden birini oluşturmaktadır. Teknoloji yanlıları, dijital araçların kişiselleştirilmiş öğrenme yollarını mümkün kıldığını ve geleneksel eğitimin üretemediği katılım düzeylerini yakaladığını öne sürmektedir. Eleştirmenler ise hem pedagojik etkinliğin gerçek kanıtlarını hem de ticari bağımlılıklar ve veri güvenliği risklerini gündemin merkezine taşımaktadır. Eğitimde teknolojiyi tartışmak; öğrenmenin ne anlama geldiğini ve toplumun eğitimden ne beklediğini sorgulayan daha derin sorularla kaçınılmaz biçimde yüzleşmeyi gerektirmektedir. Eğitim teknolojisinin iyi tasarlanmış çalışmaları çoğunlukla oldukça sınırlı, bağlama özgü sonuçlar sunmaktadır: Belirli bir ortamda işe yarayan bir şey, farklı bir demografik, kurumsal ya da altyapısal bağlamda aynı etkiyi göstermeyebilir. Dolayısıyla sektörden bağımsız, küçük gruplar yerine geniş popülasyonlara odaklanan ve uzun vadeli öğrenme sonuçlarını izleyen kanıt temelli eğitim politikası için zorunludur.\n\nB) Kovid-19 salgını, uzaktan öğrenme altyapısına küresel ölçekte büyük baskı uyguladı ve mevcut dijital uçurumu çarpıcı biçimde görünür kıldı. Yeterli kaynaklara sahip öğrenciler için uzaktan öğrenme belirli ölçüde işlev gördü; ancak bu koşullardan yoksun milyonlarca çocuk için etkin öğrenme neredeyse imkânsız hâle geldi. Araştırmalar, okul kapanmalarının mevcut başarı uçurumlarını daha da derinleştirdiğini ortaya koymaktadır. Bu bulgu, eğitimdeki eşitlik sorununun çözüme kavuşturulmamış, süregelen bir zorluk olduğunu göstermektedir. Salgın süreci; ev ortamındaki güven, uyarıcı zenginliği, ebeveyn kapasitesi ve teknoloji erişiminin öğrencinin başarısını ne kadar belirleyici biçimde etkilediğini açıkça ortaya koymuştur. Bu durum, okul kurumunun yalnızca bilgi aktarımında değil, eşitsiz ev koşullarını telafi eden eşitleştirici bir mekanizma olarak da işlev gördüğünü kanıtlamakta; dijital alternatifin bu işlevi ne ölçüde üstlenebileceğini sorgulatmaktadır.\n\nC) Yapay zekâ destekli öğrenme platformları hem gerçek pedagojik potansiyel hem de ciddi riskler barındırmaktadır. Uyarlanabilir öğrenme sistemleri, bireysel güçlükleri tespit ederek öğrenim boşluklarını kapatabilir. Bununla birlikte bu sistemler, öğretmenleri bilgi aktarımına indirgeme ya da ezberlemeyi derinlemesine anlayışın önüne geçirme gibi riskler barındırmaktadır. Daha da kaygı verici olan ise öğrenci performansı üzerinden toplanan verilerin, gelecekteki fırsatları etkileyebilecek kalıcı dijital izler bırakmasıdır. Bu veri birikimi sorusu, uyarlanabilir sistemlerin geçmiş hatalar hakkında “profilden kaçış olmayan” bir kayıt oluşturma riskini barındırdığı bakımından özellikle rahatsız edicidir. Bu veriye kimin erişebildiği, ne kadar süre saklandığı ve kimin denetimine tabi olduğu soruları teknik sorular değil, siyasi tercihler ve hukuki çerçeveler aracılığıyla yanıtlanması gereken normatif sorulardır. Eğitimde teknoloji tartışması bu nedenle pedagoji ile veri yönetişiminin kesiştiği bir noktada sürdürülmelidir.\n\nD) Öğretmenlik mesleği, dijital dönüşümün getirdiği en tartışmalı güç dinamikleriyle yüzleşmek durumundadır. Teknoloji, rutin görevleri otomatikleştirerek öğretmenleri anlamlı pedagojik etkinliklere yönlendirebilir. Öte yandan standartlaştırılmış verilerle ölçülen öğretmen etkinliği, pedagojik özerkliği tehdit etmektedir. Eğitim teknolojisi endüstrisinin sınırlı bağımsız kanıta dayanan araştırmaları belirli platformların benimsenmesini yönlendirmekte; bu durum öğretmenleri mesleki yargıları ile kurumsal baskılar arasında sıkıştırmaktadır. Edtech çözümlerini test eden bağımsız meta-analitik çalışmalar, etkinin çoğu iddianın çok altında kaldığını ve orta büyüklük ile geniş bağlam heterojenliği içeren bir tabloyu ön plana çıkarmaktadır. Bu sonuçlar, öğretmenlerin hem araştırmayı eleştirel okumak için gerekli kapasiteye sahip olmalarını hem de mesleki karar alırken ticari çıkarlardan korunmalarını gerektirmektedir. Bu çift talep, öğretmenleri uygulayıcı olarak değil, öğretim profesyoneli olarak konumlandıran bir sistem tasarımını zorunlu kılmaktadır.\n\nE) Eğitimde dijital dönüşümün etkin yönetimi; pedagojik yetkinliğe, kanıta dayalı politikaya ve eşitliği merkeze alan bir vizyona ihtiyaç duymaktadır. Dijital araçlar amaç hâline geldiğinde en büyük zararı verme kapasitesini kazanmaktadır. Yapay zekânın tam potansiyelini gerçekleştirebilmesi için bu araçların eşitsizlikleri azaltan bir işlev üstlenmesi zorunludur. Eğitimde dijital geleceği belirleyecek olan araçlar ya da teknolojik kapasite değil; hangi değerlerin eğitim sisteminin kalbine yerleştirileceğini belirleyen toplumsal tercihlerdir. Bu tercihler; öğretmen özerkliğinin ne anlam taşıdığını, öğrenme başarısının nasıl tanımlanacağını, verinin kime ait olduğunu ve toplumun eğitim için ne kadar kaynak ayırmak istediğini belirleyecektir. Teknoloji, tüm bu değer tercihlerini uygulamaya koyan bir araç olarak görülmelidir: İyi kullanıldığında eşitliği ve öğrenmeyi güçlendiren, kötü kullanıldığında mevcut eşitsizlikleri pekiştiren bir çoğaltıcı. Bu analitik netlik olmaksızın eğitim teknolojisi tartışmaları, teknik iyimserlik ile teknoloji karamsarlığı arasında kısır bir döngüde sıkışıp kalmaya devam edecektir.",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "qs": [
       {
        "q": "Bu metnin ana fikrini en doğru ifade eden seçenek hangisidir?",
        "o": [
         "Dijital teknoloji eğitimdeki fırsat eşitsizliğini ortadan kaldırabilir; asıl mesele araçların yaygınlaştırılmasıdır.",
         "Eğitimde dijital dönüşüm; pedagojik kanıt, veri yönetişimi, öğretmen özerkliği ve eşitlik boyutlarını kapsayan çok katmanlı bir zorluktur.",
         "Kovid-19 salgını, teknolojinin eğitime entegrasyonunun başarılı olamayacağını kanıtlamıştır.",
         "Yapay zekâ destekli platformlar öğretmenin rolünü gereksiz kılacak düzeyde etkilidir."
        ],
        "a": 1,
        "e": "Matn kanit (A), tenglik (B), maʼlumotlar (C), oʻqituvchi avtonomiyasi (D) va qadriyatlar (E) haqida — koʻp qatlamli muammo: B."
       },
       {
        "q": "Yazar metnin tamamında aşağıdakilerden hangisini savunmaktadır?",
        "o": [
         "Edtech şirketlerinin araştırmaları bağımsız çalışmalarla örtüştüğünden politika yapımında esas alınabilir.",
         "Dijital araçlar pedagojik amaç değil araç olarak konumlandırıldığında ve eşitlik vizyonuyla birleştirildiğinde eğitime değer katabilir.",
         "Uzaktan öğrenme altyapısı güçlendirildiğinde dijital uçurum kendiliğinden kapanacaktır.",
         "Öğrenci verilerinin toplanması pedagojik açıdan yararlı olduğundan normatif sorular ikincil planda kalmalıdır."
        ],
        "a": 1,
        "e": "«Dijital araçlar amaç hâline geldiğinde en büyük zararı…», texnologiya — qadriyatlarni amalga oshiruvchi vosita (E) — B."
       },
       {
        "q": "Metnin tamamından hareketle hangi çıkarım en güçlü biçimde desteklenmektedir?",
        "o": [
         "Dijital dönüşümün başarısı teknolojinin niteliğine bağlıdır; değer tercihlerinin belirleyiciliği sınırlıdır.",
         "Pedagojik etkinlik, veri yönetişimi, öğretmen özerkliği ve eşitlik boyutları birbirine bağlıdır; dönüşümün yönünü teknik kapasite değil, toplumsal değer tercihleri belirler.",
         "Meta-analitik çalışmaların edtech etkisini sınırlı bulması, dijital araçların hiçbir koşulda etkili olamayacağı anlamına gelir.",
         "Öğretmenlerin ticari araştırmalara eleştirel yaklaşması mesleki gelişimlerini olumsuz etkiler."
        ],
        "a": 1,
        "e": "«Dijital geleceği belirleyecek olan araçlar ya da teknolojik kapasite değil … toplumsal tercihlerdir» — B."
       },
       {
        "q": "Kovid-19 salgını; okul kapanmalarının başarı uçurumlarını derinleştirdiğini ve okulun yalnızca bilgi aktarmakla kalmayıp eşitsiz ev koşullarını telafi eden bir mekanizma olarak da işlev gördüğünü ortaya koymuştur.",
        "a": 1,
        "e": "B xatbosh — pandemiya, maktablarning yopilishi va tenglashtiruvchi vazifa."
       },
       {
        "q": "Öğrenci verilerinin kalıcı dijital izler bırakması ve bu veriye erişim ile saklama sürelerine ilişkin soruların normatif nitelik taşıması, eğitim teknolojisi tartışmasının pedagoji ile veri yönetişiminin kesişiminde yürütülmesini zorunlu kılmaktadır.",
        "a": 2,
        "e": "C xatbosh — sunʼiy intellekt platformalari va maʼlumotlar."
       },
       {
        "q": "Bağımsız meta-analitik bulguların edtech etkisini ticari iddiaların çok altında göstermesi, öğretmenlerin hem araştırmayı eleştirel okuma kapasitesine hem de mesleki kararlarında ticari çıkarlardan korunmaya ihtiyaç duyduğunu ortaya koymaktadır.",
        "a": 3,
        "e": "D xatbosh — oʻqituvchilik kasbi va meta-tahlillar. Ortiqcha: A va E."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Geçen ay ziyaret ettiğiniz Umut Hastanesinin hasta ilişkileri ekibinden bir e-posta aldınız:\n\n«Değerli Hastamız Bilge Günay,\n\nHastanemizi tercih ettiğiniz için teşekkür ederiz. Ziyaretinizden memnun kalmış olmanızı içtenlikle dileriz.\n\nZiyaretiniz sırasında bekleme sürelerinin uzun olduğunu ve bazı randevu aksaklıkları yaşandığını biliyoruz. Bu konudaki düşüncelerinizi bizimle paylaşır mısınız?\n\nAyrıca hastalarımıza daha iyi hizmet sunmak için önerilerinizi memnuniyetle karşılarız. Geri bildiriminiz hizmet kalitemizi artırmamıza yardımcı olacaktır.\n\nSaygılarımızla,\nUmut Hastanesi Hasta İlişkileri Ekibi»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Qarindoshga doʻstona xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "E-pochtani oʻqing. Amakivachchangiz (kuzeningiz) Aren Aydınga kasalxonadagi tajribangiz haqida xat yozing: nimalar yoqmadi va kasalxona nimani yaxshilashi kerak (taxminan 50 soʻz).",
      "tr": "Kuzeniniz Aren Aydın’a hastane deneyiminiz hakkında bir mektup yazınız. Beğenmediğiniz şeyleri ve hastanenin neyi geliştirmesi gerektiğini belirtiniz.",
      "m": "Selam Aren! Geçen ay Umut Hastanesine gittim ama hiç memnun kalmadım. Randevum saat onda olmasına rağmen bir buçuk saat bekledim. Bekleme salonu da çok kalabalık ve sıcaktı. Doktor iyiydi ama benimle sadece beş dakika ilgilendi. Bence hastane randevu sistemini düzeltmeli ve daha çok doktor çalıştırmalı. Sen nasılsın? Görüşmek üzere, sevgiler!\nBilge",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|aren"
       ],
       [
        "Yoqmagan narsalar",
        "memnun kalmadım|beğenmedim|bekle|kalabalık|uzun|geç|kötü|sorun|aksak"
       ],
       [
        "Taklif",
        "bence|olmalı|gerek|düzelt|geliştir|artır|çalıştır"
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
      "d": "Kasalxonaning bemorlar bilan ishlash jamoasiga rasmiy xat yozing: hafsalangiz pir boʻlganini bildiring va kasalxonani qanday yaxshilash mumkinligi haqida takliflar bering (120–150 soʻz).",
      "tr": "Hasta ilişkileri ekibine bir mektup yazınız. Hayal kırıklığınızı ifade ediniz ve hastanenin nasıl iyileştirilebileceğine dair önerilerde bulununuz.",
      "m": "Sayın Umut Hastanesi Hasta İlişkileri Ekibi,\n\nE-postanız ve görüşlerimi sorduğunuz için teşekkür ederim. Geçen ayki ziyaretim maalesef beklentilerimi karşılamadı. Önceden randevu almama rağmen muayene için yaklaşık bir buçuk saat beklemek zorunda kaldım ve bu gecikme hakkında hiçbir bilgi verilmedi. Ayrıca kan tahlili sonucum sisteme geç girildiği için aynı gün tekrar doktora görünemedim. Bekleme salonunun kalabalık ve havasız olması da özellikle yaşlı hastalar için ciddi bir sorundu.\n\nHastanenizin hizmet kalitesini artırmak için birkaç önerim var. Öncelikle randevu saatlerine daha dikkatli uyulmasını ve gecikmelerde hastalara kısa mesajla bilgi verilmesini rica ediyorum. Yoğun saatlerde doktor ve hemşire sayısının artırılması da bekleme sürelerini kısaltacaktır. Bekleme salonuna daha fazla oturma yeri konulabilir. Son olarak tahlil sonuçlarının daha hızlı paylaşılması büyük kolaylık sağlar.\n\nÖnerilerimi dikkate alacağınızı umuyorum.\n\nSaygılarımla,\nBilge Günay",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|hasta ilişkileri"
       ],
       [
        "Hafsala pir boʻlgani",
        "hayal kırıklığı|beklenti|memnun kalmadım|maalesef|ne yazık ki|üzüldüm"
       ],
       [
        "Muammolar",
        "bekle|gecik|randevu|kalabalık|geç|sorun|uzun"
       ],
       [
        "Takliflar",
        "öner|rica|olmalı|gerek|artır|kısalt|bilgi veril"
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
      "d": "Sogʻliqni saqlash xizmatlari haqidagi onlayn muhokamada qatnashyapsiz: «Sogʻligʻingiz bilan bogʻliq muammolarda davlat kasalxonasini afzal koʻrasizmi yoki xususiy klinikanimi?» Fikringizni dalillar va misollar bilan post (blog) koʻrinishida yozing (180–200 soʻz).",
      "tr": "Sağlık hizmetlerini ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Sağlık sorunlarınız için devlet hastanelerini mi yoksa özel klinikleri mi tercih edersiniz?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Devlet hastanesi mi, özel klinik mi?\n\nMerhaba arkadaşlar! Bu soru hepimizin hayatında önemli bir yer tutuyor. Bence doğru cevap, sağlık sorununun türüne göre değişiyor. Yine de ciddi hastalıklarda devlet hastanelerini tercih ediyorum.\n\nHer şeyden önce devlet hastaneleri çok daha ekonomik. Örneğin geçen yıl babam kalp ameliyatı oldu. Devlet hastanesinde tedavi masraflarının büyük kısmını sigorta karşıladı; aynı ameliyat özel bir klinikte ailemizin bütçesini çok zorlayacaktı. Ayrıca büyük devlet hastanelerinde her bölümün uzmanı ve modern cihazlar bir arada bulunuyor. Acil bir durumda bu çok önemli, çünkü hastayı başka bir yere göndermeye gerek kalmıyor.\n\nÖte yandan özel kliniklerin de ciddi avantajları var. Randevu almak çok kolay ve neredeyse hiç beklemiyorsunuz. Doktorlar hastaya daha fazla zaman ayırıyor, ortam da daha sakin ve temiz oluyor. Bu yüzden basit kontroller ya da diş tedavisi için özel klinikleri daha pratik buluyorum. Ancak her şeyin bir bedeli var ve fiyatlar herkesin karşılayabileceği düzeyde değil. Ayrıca bazı küçük kliniklerde gerekli cihazlar bulunmadığı için hastalar yine devlet hastanesine yönlendiriliyor.\n\nSonuç olarak ciddi ve pahalı tedavilerde devlet hastanesi, hızlı ve rutin işlemlerde ise özel klinik daha mantıklı. Siz hangisini tercih ediyorsunuz? Deneyimlerinizi yorumlarda paylaşırsanız çok sevinirim!",
      "need": [
       [
        "Mavzu",
        "devlet hastane|özel klinik|hastane|klinik"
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
        "q": "En sevdiğiniz film hangisi?",
        "kw": "film|izle|sev|karakter|konu|oyuncu|sinema|aile|komedi|dram|hikâye|hikaye",
        "m": "En sevdiğim film «Babam ve Oğlum». Bir baba ile oğlunun hikâyesini anlatan duygusal bir aile dramı. Filmi ailemle birlikte birkaç kez izledim ve her seferinde çok duygulandım. Oyuncular çok doğal oynuyor. Bu film bana ailenin ne kadar değerli olduğunu hatırlatıyor."
       },
       {
        "q": "En son okuduğunuz kitap nedir?",
        "kw": "kitap|oku|yazar|roman|konu|sev|öğren|sayfa|hikâye|hikaye",
        "m": "En son Sabahattin Ali’nin «Kürk Mantolu Madonna» romanını okudum. Kitap, yalnız ve sessiz bir adamın büyük aşkını anlatıyor. Türkçesi biraz zordu, bu yüzden bilmediğim kelimeleri bir deftere yazdım. Hem dilimi geliştirdim hem de hikâyeden çok etkilendim."
       },
       {
        "q": "Daha önce hayvanat bahçesine gittiniz mi?",
        "kw": "hayvanat bahçesi|hayvan|git|gör|aslan|fil|zürafa|maymun|çocuk|aile|eğlen",
        "m": "Evet, birkaç yıl önce kardeşlerimle Taşkent’teki hayvanat bahçesine gittim. Orada aslanları, filleri ve zürafaları ilk kez yakından gördüm. En çok maymunlar hoşuma gitti, çünkü çok eğlenceliydiler. Ama bazı hayvanların kafeslerinin küçük olması beni biraz üzdü."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "sinif",
       "online"
      ],
      "lv": "B1",
      "d": "Ikki rasmga qarang va savollarga javob bering. Birinchi savolga 45 soniya, qolganlariga 30 soniyadan vaqt bor.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|sınıf|öğretmen|öğrenci|ekran|tahta|ders|çevrim içi|online|bilgisayar|ev|yüz yüze|karşılaştır|farklı",
        "m": "Birinci resimde geleneksel bir sınıf görüyorum. Öğretmen büyük bir akıllı tahtanın önünde ders anlatıyor, öğrenciler sıralarda oturup onu dinliyor. İkinci resimde ise bir öğrenci evde, bilgisayar ekranının karşısında çevrim içi derse katılıyor; ekranda diğer öğrencilerin yüzleri var. Birinci resimde öğretmen ve öğrenciler aynı yerde, yüz yüze iletişim kuruyor. İkincisinde ise herkes farklı bir yerde ve ders internet üzerinden yapılıyor."
       },
       {
        "q": "Çevrim içi derslerin dezavantajları nelerdir?",
        "kw": "dezavantaj|çevrim içi|online|internet|bağlantı|dikkat|iletişim|yalnız|göz|ekran|sorun|motivasyon",
        "m": "Çevrim içi derslerin bence birkaç önemli dezavantajı var. İnternet bağlantısı koptuğunda dersin önemli bir kısmını kaçırabiliyoruz. Evde dikkatimiz daha kolay dağılıyor. Ayrıca arkadaşlarımızla ve öğretmenle gerçek bir iletişim kuramıyoruz. Uzun süre ekrana bakmak da gözlerimizi yoruyor."
       },
       {
        "q": "Siz hangi eğitim türünü seçersiniz? Neden?",
        "kw": "seç|tercih|yüz yüze|çevrim içi|online|sınıf|çünkü|bence|iletişim|öğretmen|arkadaş|zaman",
        "m": "Ben yüz yüze eğitimi seçerim. Çünkü sınıfta öğretmene soru sormak ve hemen cevap almak çok daha kolay. Arkadaşlarımla birlikte çalışmak da beni motive ediyor. Ama çalışan biri olsaydım, zaman kazandırdığı için çevrim içi dersleri tercih edebilirdim."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "diller"
      ],
      "lv": "B2",
      "d": "Rasmga qarang. Bir daqiqa tayyorlaning, keyin ikki daqiqa davomida uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Yabancı dil öğrenmek neden önemlidir?",
         "Sizce dil eğitiminde başarılı olmak için neler yapılmalıdır?",
         "Sosyal medyanın dile etkisi var mıdır?"
        ],
        "kw": "dil|yabancı|öğren|konuş|kültür|iş|seyahat|pratik|kelime|sosyal medya|etki|kısaltma|başarı",
        "m": "Resimde farklı dillerde selamlaşmaların yazıldığı renkli konuşma balonları görüyorum: «Hello», «Hola», «Bonjour», «Ciao» ve hatta Japonca ve Korece selamlar var. Bu resim bana dünyada ne kadar çok dil konuşulduğunu hatırlatıyor.\n\nBence yabancı dil öğrenmek çok önemli, çünkü yeni bir dil yeni bir dünyanın kapısını açıyor. Başka ülkelerde eğitim alabiliyor, daha iyi iş bulabiliyor ve farklı kültürlerden insanlarla doğrudan iletişim kurabiliyoruz. Örneğin ben Türkçe öğrendikten sonra Türk dizilerini altyazısız izlemeye başladım.\n\nDil eğitiminde başarılı olmak için her gün düzenli çalışmak gerekiyor. Sadece dil bilgisi kuralları ezberlemek yeterli değil; dinlemek, konuşmak ve yazmak da lazım. Hata yapmaktan korkmadan o dili konuşan insanlarla pratik yapmak en etkili yöntem bence.\n\nSosyal medyanın dile etkisi kesinlikle var. Bir yandan farklı dillerdeki içeriklere kolayca ulaşıyoruz ve bu öğrenmeyi kolaylaştırıyor. Öte yandan sosyal medyada kısaltmalar, yanlış yazımlar ve yabancı kelimeler çok fazla kullanılıyor. Bu da özellikle gençlerin kendi ana dillerini doğru kullanmasını zorlaştırıyor."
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
        "q": "«Lisansüstü eğitim için yabancı dil şartı doğru mu?»",
        "pro": [
         "Akademik kaynaklara erişimi kolaylaştırır.",
         "Uluslararası kariyer fırsatları sunar.",
         "Bilimsel çalışmaların yayılmasını sağlar."
        ],
        "con": [
         "Herkes kaliteli dil eğitimine erişemez.",
         "Uzmanlık alanına ayrılan zamanı azaltabilir.",
         "Yetenekli öğrencilerin yurt dışına gitmesine yol açabilir."
        ],
        "kw": "lisansüstü|yüksek lisans|doktora|yabancı dil|şart|akademik|kaynak|kariyer|bilim|eşitlik|yetenek|yurt dışı|uzmanlık",
        "m": "Lisansüstü eğitimde yabancı dil şartı, akademik kalite ile fırsat eşitliği arasındaki dengeyi ilgilendiren önemli bir konudur.\n\nŞartı savunanların güçlü gerekçeleri var. Bugün bilimsel makalelerin ve kaynakların büyük bölümü yabancı dillerde, özellikle İngilizce yayımlanıyor. Yabancı dil bilmeyen bir araştırmacı, alanındaki en güncel çalışmaları takip etmekte zorlanır. Ayrıca yabancı dil, uluslararası konferanslara katılmayı, ortak projeler yürütmeyi ve araştırma sonuçlarını dünyaya duyurmayı mümkün kılar.\n\nÖte yandan şarta karşı çıkanların argümanları da göz ardı edilemez. Herkes kaliteli dil eğitimine aynı ölçüde erişemiyor; özellikle küçük şehirlerde ya da maddi imkânı sınırlı ailelerde büyüyen yetenekli öğrenciler bu şart yüzünden elenebiliyor. Dil sınavına hazırlanmak, öğrencinin asıl uzmanlık alanına ayırması gereken zamanı da azaltıyor. Üstelik iyi yabancı dil bilen başarılı öğrencilerin yurt dışına gidip geri dönmemesi riski de var.\n\nBana göre yabancı dil şartı kaldırılmamalı, ancak daha adil bir hâle getirilmelidir. Üniversiteler lisansüstü öğrencilere ücretsiz dil kursları sunmalı, şart girişte değil eğitim süresince aşamalı olarak aranmalıdır. Kısacası amaç öğrenciyi elemek değil, onu uluslararası bilim dünyasına hazırlamak olmalıdır."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b4",
   "tr": "4. Bilet",
   "uz": "4-bilet",
   "free": true,
   "l": {
    "min": 45,
    "extra": 10,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savollarni tinglang (har biri ikki marta). Har bir savolga mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Bu haberi duymak beni çok şaşırttı, inanamadım.",
         "Bir iş arkadaşım bugün sabah söyledi.",
         "Bu haber çok önemli, herkes konuşuyor."
        ],
        "a": 1,
        "e": "Savol: «Bu haberi nereden öğrendin?» (bu xabarni qayerdan bilding?) — «Bugun ertalab bir hamkasbim aytdi»."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Teklif ilk başta çok cazip görünüyordu doğrusu.",
         "Koşullar bize uymuyordu, daha fazla görüşmek istedik.",
         "Teklifi değerlendiriyoruz, birkaç gün içinde cevap vereceğiz."
        ],
        "a": 1,
        "e": "Savol: «Neden o teklifi reddettiniz?» — sababi: shartlar bizga toʻgʻri kelmadi."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Bu konu çok önemli, herkesin bilmesi lazım.",
         "Bu konuşmayı yarın da yapabiliriz, acele etme.",
         "Çok uzun süredir içimde tutuyordum, artık söylemeliyim."
        ],
        "a": 2,
        "e": "Savol: «Bu konuşmayı neden şimdi yapıyorsun?» — «Juda uzoq vaqt ichimda saqlab yurdim, endi aytishim kerak»."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Ücretsiz ve kullanımı çok kolay, bu yüzden herkes tercih ediyor.",
         "Uygulama mağazasında binlerce uygulama var, seçmek zor.",
         "Yeni uygulamalar her gün çıkıyor, takip etmek güçleşti."
        ],
        "a": 0,
        "e": "Savol: «Neden bu kadar çok insan o uygulamayı kullanıyor sence?» — sababi: bepul va ishlatish oson."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Proje çok büyük ve kapsamlı, tamamlanması uzun sürecek.",
         "Bütçe onaylandıktan sonra, muhtemelen önümüzdeki hafta.",
         "Projeyi bitirmek için çok çalışmamız ve hazırlanmamız gerekecek."
        ],
        "a": 1,
        "e": "Savol: «Yeni projeye ne zaman başlayacaksınız?» — vaqtini aytadi: byudjet tasdiqlangach, ehtimol keyingi hafta."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Mesajlaşmak zaman zaman dikkatimi çok dağıtabiliyor.",
         "Mesajını biraz geç gördüm ama hemen cevap yazdım.",
         "Telefonumun şarjı bitmişti, açamadım, özür dilerim."
        ],
        "a": 2,
        "e": "Savol: «Neden bu kadar geç cevap verdin mesajıma?» — «Telefonim quvvati tugagan edi, kechirasan»."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Bu şarkı çok hızlı, dans etmeye çok uygun.",
         "Çok zor bir dönemde çok dinledim, güzel hatıralarım var.",
         "Bu şarkıyı söyleyen sanatçı çok ünlü, herkes seviyor."
        ],
        "a": 1,
        "e": "Savol: «Bu şarkıyı neden bu kadar çok seviyorsun?» — «Juda qiyin davrda koʻp tinglaganman, yaxshi xotiralarim bor»."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Size sürpriz yapmak istedim ama sonradan düşüncesizce davrandığımı anladım.",
         "Ziyaretleri önceden planlamak her zaman daha iyi olur.",
         "O gün sizi görmek çok güzel oldu, hep böyle gelelim."
        ],
        "a": 0,
        "e": "Savol: «Neden haber vermeden geldin o gün?» — «Sizni xursand qilmoqchi edim, keyin oʻylamay ish qilganimni tushundim»."
       }
      ],
      "audio": {
       "media": "4-mock",
       "from": 0,
       "to": 98.9,
       "once": true
      }
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B1",
      "d": "Din va jamiyat haqidagi matnni tinglang. Har bir gap eshitganingizga koʻra toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "qs": [
       {
        "q": "Tarihin hiçbir döneminde tamamen dinden uzak, dini olmayan bir topluma rastlanmamıştır.",
        "a": 0,
        "e": "Doğru: «Tarih boyunca … dini olmayan bir toplum hiç görülmemiştir»."
       },
       {
        "q": "M. Eliade’ye göre ilk insanın dindar bir yapıya sahip olduğu ve anlamlı bir dünyanın ancak kutsalın keşfiyle var olabileceği ileri sürülmektedir.",
        "a": 0,
        "e": "Doğru: Eliade «ilk insanın dindar adam olduğunu ve anlamlı bir dünyanın ancak kutsalın keşfiyle mümkün olabileceğini» aytgan."
       },
       {
        "q": "Din ile toplum arasındaki ilişki tek yönlüdür; din toplumu etkiler ancak toplum dini etkilemez.",
        "a": 1,
        "e": "Yanlış: umumiy qoida — din va jamiyat «birbirlerini karşılıklı olarak etkiler»."
       },
       {
        "q": "Dinin toplum üzerindeki etkisi, örgütsel yapıdan çok zihniyetler üzerinde daha belirgin biçimde hissedilmektedir.",
        "a": 0,
        "e": "Doğru: «Ama özellikle bu etki, zihniyetler üzerinde kendini daha çok gösterir»."
       },
       {
        "q": "Metne göre ilkel toplumlarda dinî inanç ve ayinler, içinde bulundukları toplumun özelliklerinden bağımsız olarak şekillenmiştir.",
        "a": 1,
        "e": "Yanlış: ibtidoiy jamiyatlarda eʼtiqod va marosimlarga «toplumun etkisi çoktur»."
       },
       {
        "q": "Kur’an-ı Kerim’in Arapça indirilmesi, dinin içinde doğduğu toplumun koşullarından etkilendiğine somut bir örnek olarak gösterilmektedir.",
        "a": 0,
        "e": "Doğru: Qurʼonning arab tilida nozil boʻlishi — din oʻzi tugʻilgan jamiyat sharoitidan taʼsirlanganiga misol."
       }
      ],
      "audio": {
       "media": "4-mock",
       "from": 98.9,
       "to": 562.7,
       "once": true
      }
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Toʻrt kishining turli vaziyatlardagi nutqini tinglang. Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkita sarlavha ortiqcha.",
      "o": [
       "Sahip Olmanın Doyumsuzluğu",
       "Fiyatın Gizli Bedelleri",
       "Seçim Özgürlüğünün Görünmez Sınırları",
       "Büyümenin Sürdürülemezliği",
       "Tüketim Alışkanlıklarının Çevreye Etkisi",
       "Küresel Ekonomide Gelir Eşitsizliği"
      ],
      "qs": [
       {
        "q": "1. konuşmacı",
        "a": 0,
        "e": "1-notiq — biror narsaga ega boʻlish quvonchi tez oʻtadi, oʻrniga yangi xarid istagi keladi: A."
       },
       {
        "q": "2. konuşmacı",
        "a": 1,
        "e": "2-notiq — arzonlik tabiatga zarar va ishchilar mehnati evaziga, «gerçek bedel … başkasının hesabına geçer»: B."
       },
       {
        "q": "3. konuşmacı",
        "a": 2,
        "e": "3-notiq — isteʼmolchi tanlayapman deb oʻylaydi, aslida reklama, doʻkon tartibi, algoritmlar yoʻnaltiradi: C."
       },
       {
        "q": "4. konuşmacı",
        "a": 3,
        "e": "4-notiq — cheklangan resurslarda cheksiz oʻsish davom etolmaydi: D. Ortiqcha: E va F."
       }
      ],
      "audio": {
       "media": "4-mock",
       "from": 562.7,
       "to": 819.3,
       "once": true
      }
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
      "d": "Sport majmuasidagi yoʻl tushuntirishini tinglang. Krokida har bir joy qaysi harf bilan belgilanganini tanlang (A–H). Uchta harf ortiqcha.",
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
      "map": {
       "w": 370,
       "h": 200,
       "gate": {
        "t": "Giriş Bölümü",
        "x": 150,
        "y": 182,
        "w": 76,
        "h": 16
       },
       "boxes": [
        {
         "l": "A",
         "x": 8,
         "y": 46,
         "w": 90,
         "h": 62
        },
        {
         "l": "B",
         "x": 240,
         "y": 128,
         "w": 122,
         "h": 40
        },
        {
         "l": "C",
         "x": 228,
         "y": 62,
         "w": 30,
         "h": 22
        },
        {
         "l": "D",
         "x": 274,
         "y": 92,
         "w": 88,
         "h": 16
        },
        {
         "l": "E",
         "x": 140,
         "y": 42,
         "w": 88,
         "h": 36
        },
        {
         "l": "F",
         "x": 228,
         "y": 92,
         "w": 40,
         "h": 30
        },
        {
         "l": "G",
         "x": 8,
         "y": 6,
         "w": 90,
         "h": 38
        },
        {
         "l": "H",
         "x": 8,
         "y": 112,
         "w": 90,
         "h": 52
        }
       ],
       "named": [
        {
         "t": "Ağırlık Kaldırma Odası",
         "x": 140,
         "y": 6,
         "w": 88,
         "h": 32,
         "fs": 6
        },
        {
         "t": "Resepsiyon",
         "x": 146,
         "y": 82,
         "w": 76,
         "h": 28,
         "fs": 7
        },
        {
         "t": "Yüzme Havuzu",
         "x": 262,
         "y": 6,
         "w": 66,
         "h": 78,
         "fs": 7
        },
        {
         "t": "İzleme Alanı",
         "x": 116,
         "y": 132,
         "w": 50,
         "h": 34,
         "fs": 6
        }
       ],
       "img": {
        "src": "img/mock/b4-kroki.jpg",
        "w": 1000,
        "h": 528,
        "alt": "Kroki: sport majmuasi — Giriş Bölümü, İzleme Alanı, Resepsiyon, Ağırlık Kaldırma Odası, Yüzme Havuzu; A–H harfli xonalar"
       }
      },
      "qs": [
       {
        "q": "Masaj & Rehabilitasyon",
        "a": 7,
        "e": "Masaj va reabilitatsiya — janubi-gʻarbiy burchak: H."
       },
       {
        "q": "Aerobik Stüdyosu",
        "a": 4,
        "e": "Aerobika studiyasi — resepsiyondan shimolga, binoning qoq oʻrtasida (zumba, pilates darslari): E."
       },
       {
        "q": "Dinlenme Odası",
        "a": 3,
        "e": "Dam olish xonasi — sharqiy devor boʻylab, hovuzning janubida, uzun va ingichka xona: D."
       },
       {
        "q": "Kondisyon Salonu",
        "a": 0,
        "e": "Kondisyon (kardio) zali — gʻarbiy qanotning oʻrta qismi, yugurish yoʻlakchalari va eshkak mashinalari: A."
       },
       {
        "q": "Soyunma Odaları",
        "a": 1,
        "e": "Kiyinish xonalari — janubi-sharqiy burchak: B. Ortiqcha harflar: C (hovuz oldidagi dush), F (resepsiyonning sharqi — yozuvda tilga olinmaydi), G (gʻarbiy qanot shimolidagi jihozlar ombori)."
       }
      ],
      "audio": {
       "media": "4-mock",
       "from": 819.3,
       "to": 1174.4,
       "once": true
      }
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Uchta suhbatni tinglang (har biri ikki marta). Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "h": "1-suhbat · Işık hızı",
        "q": "Konuşmacı ışık hızını aşmanın fiziksel olarak neden imkânsız olduğunu açıklarken hangi argümanı kullanmaktadır?",
        "o": [
         "Işık hızına ulaşıldığında zamanın tamamen durduğunu ve ilerlemenin olanaksız hâle geldiğini",
         "Hız arttıkça kütlenin de artmasının ve ışık hızında kütlenin sonsuza ulaşmasının böyle bir hareketi imkânsız kıldığını",
         "Işık hızında hareket eden bir cismin enerjisinin tükeneceğini ve durma noktasına geleceğini"
        ],
        "a": 1,
        "e": "«Kütlemiz sonsuza çıkardı… ağırlık sonsuza gider, dolayısıyla o mümkün değil»: B."
       },
       {
        "q": "Aşağıdaki ifadelerden hangisi yanlıştır?",
        "o": [
         "Konuşmacıya göre ışık hızı sabiti yalnızca bu evren için geçerli bir sınır olabilir.",
         "Big Bang’den sonraki genişleme sürecinde uzay henüz var olmadığı için ışık hızı sınırı da geçerliydi.",
         "Konuşmacı, ışık hızını aşmanın kütlesel açıdan yarattığı sorunu mizahi bir şekilde kendi bedeniyle örneklendirmektedir."
        ],
        "a": 1,
        "e": "Notiq aksincha aytadi: Big Bang dan keyingi kengayishda yorugʻlik tezligidan oshgan, chunki «o zaman uzay yok» — chegara kuchda emas edi. B notoʻgʻri."
       },
       {
        "h": "2-suhbat · Yıldız Abla",
        "q": "Yıldız Abla ile tanışma biçimi bu dostluk hakkında ne söylemektedir?",
        "o": [
         "İki isim arasındaki ilişkinin başından itibaren profesyonel bir temele oturduğunu",
         "Yıldız Abla’nın samimiyetini alışılmışın dışında ve doğrudan bir şekilde kurduğunu",
         "Yıldız Abla’nın sektördeki herkese aynı şekilde yaklaştığını"
        ],
        "a": 1,
        "e": "Yıldız opa u bilan tanishmasdan turib orqasiga sakrab, boshini tishlab hazillashgan — samimiyatni gʻayrioddiy va toʻgʻridan-toʻgʻri koʻrsatgan: B."
       },
       {
        "q": "Şarkının başkasına verilmesi bu hikâyede nasıl bir işlev üstlenmektedir?",
        "o": [
         "Yıldız Abla’nın İrem’e gerçekten önem vermediğini gösteren bir kanıt olarak öne çıkmaktadır.",
         "İki isim arasındaki ilişkinin profesyonel sınırlarını belirleyen bir dönüm noktasıdır.",
         "Dostluğun samimiyetini zedelemeden mizahi bir boyut katarak ilişkinin doğallığını pekiştirmektedir."
        ],
        "a": 2,
        "e": "Qoʻshiqning boshqaga berilishi doʻstlikka zarar bermaydi, hazil qoʻshib, munosabatning tabiiyligini kuchaytiradi: C."
       },
       {
        "h": "3-suhbat · Hesap",
        "q": "Konuşmacı hesabı arkadaşlarına söylemek yerine garsondan yardım istemeyi tercih etmiştir. Bu tercih onun hakkında ne söylemektedir?",
        "o": [
         "Arkadaşlarına güvenmediği için sorunu kendi başına çözmeye çalıştığını",
         "Geleneği bozmamak ve misafirperver görünümünü korumak adına kişisel zorluğunu gizlemeyi seçtiğini",
         "Garsonun daha önce de benzer durumlarda yardım ettiğini bildiği için ona başvurduğunu"
        ],
        "a": 1,
        "e": "Doʻstlariga aytsa «kıyamet kopar» edi, lekin «adeti bozmak istemiyoruz» — anʼanani buzmaslik uchun qiyinchiligini yashiradi: B."
       },
       {
        "q": "Garsonun adisyonun altına para koymasının asıl amacı nedir?",
        "o": [
         "Konuşmacının hesabı görmeden rahat etmesini sağlamak",
         "Konuşmacının eve dönebilmesi için elinde nakit kalmasını sağlamak",
         "Masadaki misafirlerin hesabın miktarını görmemesini sağlamak"
        ],
        "a": 1,
        "e": "Ofitsiant hisob ostiga pul qoʻygan — «ben eve gidebileyim diye», taksiga pulim boʻlmasa ham uyga yetib olishim uchun: B."
       }
      ],
      "audio": {
       "media": "4-mock",
       "from": 1174.4,
       "to": 1664.6,
       "once": true
      }
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Viruslardan biologik kurashda foydalanish haqidagi matnni tinglang. Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Avustralya’da tavşan popülasyonunu kontrol etmek amacıyla kullanılan iki virüs uygulamasından çıkarılabilecek en isabetli yargı hangisidir?",
        "o": [
         "Biyolojik mücadelede tek bir virüsün kalıcı çözüm sağlaması güçtür.",
         "Myxoma virüsünün başarısızlığı biyolojik mücadele yöntemini geçersiz kılmıştır.",
         "İkinci virüsün seçimi yalnızca ekonomik kaygılarla belirlenmiştir."
        ],
        "a": 0,
        "e": "Miksoma virusi boshida muvaffaqiyatli boʻlgan, lekin davom ettirilmagan, oʻrniga boshqa virus ishlatilgan — bitta virus doimiy yechim emas: A."
       },
       {
        "q": "Sivrisinek popülasyonunun virüslerle kontrol altına alınmasının hedeflenmesi, metne göre hangi temel soruna yanıt aramaktadır?",
        "o": [
         "Kimyasal ilaçların üretim maliyetinin giderek artmasına",
         "Geniş çaplı ilaçlamanın hem çevreye hem de doğal hayata verdiği zarara",
         "Subtropik bölgelerde virüslerin doğal ortamda zaten var olmasına"
        ],
        "a": 1,
        "e": "«Geniş çaplı ilaçlamalar hem çevreyi tehdit etmekte hem de doğal hayatı olumsuz yönde etkilemektedir»: B."
       },
       {
        "q": "“Sineklerin tamamen ortadan kaldırılması mümkün olmasa bile hastalıkların yayılım hızı azaltılabilir.” ifadesinden hareketle aşağıdakilerden hangisi çıkarılabilir?",
        "o": [
         "Biyolojik mücadelenin başarı ölçütü tam yok etme değil, kontrol altına almadır.",
         "Virüsler sivrisinekleri yok edemediğinden bu yöntem yetersiz kalmaktadır.",
         "Hastalık kontrolü için sinek popülasyonunun sıfıra indirilmesi zorunludur."
        ],
        "a": 0,
        "e": "Pashshalarni butunlay yoʻq qilish shart emas — kasallik tarqalishini kamaytirish yetarli: maqsad nazorat: A."
       },
       {
        "q": "Böceklerle mücadelede virüslerin pestisit olarak kullanılması fikrinin henüz uygulama aşamasına geçememiş olması, metne göre bu yaklaşım hakkında ne söylememize imkân tanır?",
        "o": [
         "Fikrin bilimsel temeli yetersiz olduğundan kısa vadede uygulanması mümkün değildir.",
         "Potansiyeli kabul gören ancak pratiğe geçiş süreci tamamlanmamış bir yöntemdir.",
         "Kimyasal ilaçlara olan bağımlılık bu fikrin gelişimini kalıcı olarak engellemiştir."
        ],
        "a": 1,
        "e": "«Bu fikir henüz pratikte kullanım aşamasına gelmemiştir» — imkoniyati tan olingan, lekin amaliyotga hali oʻtmagan: B."
       },
       {
        "q": "Metnin genelinde virüslerin biyolojik mücadele aracı olarak öne çıkarılmasının ardındaki ortak gerekçe aşağıdakilerden hangisidir?",
        "o": [
         "Virüslerin kimyasal yöntemlere kıyasla daha hızlı ve kesin sonuç vermesi",
         "Kimyasal müdahalelerin çevre ve ekosistem üzerindeki olumsuz etkilerinden kaçınma isteği",
         "Virüslerin hedef türler dışındaki canlılara hiçbir zarar vermemesi"
        ],
        "a": 1,
        "e": "Hamma misollarda maqsad — kimyoviy dorilarning atrof-muhit va tabiatga zararidan qochish: B."
       },
       {
        "q": "Metnin bütünü değerlendirildiğinde virüslerin insan hayatındaki rolüne ilişkin en kapsamlı yargı hangisidir?",
        "o": [
         "Virüsler yalnızca hastalık etkeni olduklarından kontrolsüz kullanımları ciddi riskler doğurur.",
         "Virüsler doğru koşullarda yönetildiğinde ekolojik sorunlara çözüm üretebilecek biyolojik araçlara dönüşebilir.",
         "Virüslerin yararlı amaçlarla kullanımı kimyasal yöntemlerin önüne geçecek düzeye ulaşmıştır."
        ],
        "a": 1,
        "e": "Viruslar toʻgʻri boshqarilsa, ekologik muammolarga yechim boʻladigan biologik vositaga aylanadi: B."
       }
      ],
      "audio": {
       "media": "4-mock",
       "from": 1664.6,
       "to": 2017.2,
       "once": true
      }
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
      "title": "Dünyanın Dört Bir Yanından Danslar",
      "text": "Vals, 16. yüzyılın ortalarında Fransa’nın Provence bölgesinde ortaya çıkmış olsa da asıl ününü Johann Strauss’un müziğinin etkisiyle (1) ___ kazanmıştır. Aristokratların gözdesi olan bu dans türü, baloların vazgeçilmez eğlencelerinden biridir. 3/4’lük adımlarla yapılan bu dans türü romantik ve duygusaldır; erkekle kadını zarif bir şekilde bir araya getirir.\n\nCumbia’nın kökeni (2) ___ dayanıyor olsa da Arjantin bu dansı kendilerine mal etmeyi başarmıştır. Klasik cumbia dansı salsaya oldukça benzer hareketlerden oluşsa bile temelde oldukça farklıdır. Arjantin’de cumbia villera ve cumbia santafesina gibi farklı türleri de bulunmaktadır.\n\nZeybek, Türkiye’nin daha çok batı bölgelerinde yapılan bir danstır. Dansın içindeki diz vurma, sekme ve yürüyüşler; zeybek dansı yapan kişinin kendine güvenini ve (3) ___ gösterir. En ağır ve gösterişli zeybek oyunlarına Muğla ve Aydın’da rastlanır.\n\nAdumu dansı, Kenya ve Tanzanya’da Maasai kabilesinin erkeklerinin yaptığı ilginç bir dans türüdür. “Zıplama dansı” olarak bilinen bu dans, kabilenin erkeklerinin (4) ___ geçişini simgeler. Erkekler geleneksel törenlerde yarım çember oluşturur ve ellerinden geldiğince yükseğe (5) ___ çalışır.\n\nKathakali; oyunculuk, dans ve makyajın muhteşem bir birleşimidir. El, kol, ayak hareketleri ve özellikle mimik hareketleri ön plandadır. Toplam 9 çeşit yüz ifadesi kullanılmaktadır. Yeşile boyanmış sanatçı iyi karakteri temsil ederken (6) ___ boyanmış sanatçı kötü karakteri temsil eder.",
      "o": [
       "Viyana’da",
       "kırmızıya",
       "Kolombiya’ya",
       "zıplamaya",
       "meydan okuyuşunu",
       "yetişkinliğe",
       "sarıya",
       "ormana"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 0,
        "e": "Vals mashhurlikni Strauss musiqasi taʼsirida «Viyana’da» — Venada qozongan. Joy kelishigi (-da) «kazanmıştır» bilan mos."
       },
       {
        "q": "2. boşluk",
        "a": 2,
        "e": "«Kökeni Kolombiya’ya dayanıyor» — ildizi Kolumbiyaga borib taqaladi. «Dayanmak» joʻnalish kelishigini (-ya) talab qiladi."
       },
       {
        "q": "3. boşluk",
        "a": 4,
        "e": "«Kendine güvenini ve meydan okuyuşunu gösterir» — oʻziga ishonchini va dadil chaqiriqini koʻrsatadi: ikkalasi tushum kelishigida."
       },
       {
        "q": "4. boşluk",
        "a": 5,
        "e": "«Yetişkinliğe geçişini simgeler» — yigitlikdan katta yoshga oʻtishini ramziy ifodalaydi."
       },
       {
        "q": "5. boşluk",
        "a": 3,
        "e": "«Yükseğe zıplamaya çalışır» — iloji boricha baland sakrashga harakat qiladi («Zıplama dansı»)."
       },
       {
        "q": "6. boşluk",
        "a": 1,
        "e": "Yashilga boʻyalgan — yaxshi qahramon, «kırmızıya boyanmış» — yomon qahramon. Ortiqcha soʻzlar: «sarıya», «ormana»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Vaziyatlarni (A–J) va eʼlonlarni (7–14) oʻqing. Har bir eʼlonga mos vaziyatni tanlang. Har biri bir marta ishlatiladi, ikkitasi ortiqcha.",
      "o": [
       "Geçen yıl boyunca hiç hastaneye gitmek zorunda kalmadım, sağlıklı olmak gerçekten güzel.",
       "Haftalarca ilaç kullandım ama asıl farkı ellerin dokunuşu yarattı.",
       "Deftere not almaktan sıkılmıştım, artık her şey kayıt altında, bir sonraki randevuyu da hatırlatıyorlar.",
       "Uzman biri yapıyor diye ikna oldum, yoksa böyle şeyleri kendim denesem hiç aklım rahat etmezdi.",
       "Ne ilaç ne tahlil — sadece karşımda oturan biri ve kelimeler, ama bazen bu ikisi yeter.",
       "Biraz yorgunluk diye geçiştiriyordum, meğer kalp sessiz sedasız bir şeyler yapıyormuş.",
       "Artık fotoğraflarda ağzımı kapatmıyorum, hatta bazen özellikle gülümsüyorum.",
       "Tabağıma bakarken ‘bu yemek mi?’ diye sorduğum zamanlar geride kaldı, hem lezzetli hem işe yarıyor.",
       "Artık gözlüğümü arayarak güne başlamıyorum, bu kadar basit bir şeyin hayatımı bu kadar değiştireceğini tahmin etmezdim.",
       "İlaçlarımı düzenli almak için telefona hatırlatıcı kurdum, artık hiç atlamıyorum."
      ],
      "qs": [
       {
        "q": "DİŞ KLİNİĞİ — BEYAZ GÜLÜŞ: İmplant, zirkonyum kaplama, diş beyazlatma ve ortodonti hizmetleri. Dijital röntgen, steril ekipman, deneyimli uzman kadro. İlk muayene ücretsizdir!",
        "a": 6,
        "e": "Tish klinikasi — endi suratlarda ogʻzini yopmaydi, tabassum qiladi: G."
       },
       {
        "q": "FİZYOTERAPİ VE REHABİLİTASYON MERKEZİ: Bel fıtığı, boyun düzleşmesi, spor yaralanmaları ve felç sonrası rehabilitasyon. Uzman fizyoterapist eşliğinde kişiye özel tedavi programı. Evde tedavi hizmeti de mevcuttur.",
        "a": 1,
        "e": "Fizioterapiya — dori emas, qoʻl bilan davolash («ellerin dokunuşu»): B."
       },
       {
        "q": "PSİKOLOJİ KLİNİĞİ — ONLINE VE YÜZ YÜZE: Kaygı bozukluğu, depresyon, ilişki sorunları ve kişisel gelişim için uzman psikolog desteği. Gizlilik esastır. Online seans seçeneği mevcuttur. İlk görüşme tanışma amaçlıdır.",
        "a": 4,
        "e": "Psixolog — na dori, na tahlil, faqat qarshida oʻtirgan odam va soʻzlar: E."
       },
       {
        "q": "GÖZ KLİNİĞİ — LAZER VE MUAYENE: Miyopi, hipermetropi ve astigmat tedavisi için lazer göz ameliyatı. Gözlük ve lens kullanmaktan kurtulun. Ücretsiz ön muayene ile uygunluk testi yapılmaktadır. Taksit imkânı mevcuttur.",
        "a": 8,
        "e": "Lazer operatsiya — endi koʻzoynakni qidirib kun boshlamaydi: I."
       },
       {
        "q": "CİLT VE GÜZELLİK KLİNİĞİ: Botoks, dolgu, lazer epilasyon, leke tedavisi ve cilt bakımı. Uzman dermatolog gözetiminde tüm işlemler gerçekleştirilmektedir. Sonbahar kampanyası: Lazer epilasyonda %30 indirim!",
        "a": 3,
        "e": "Hamma muolajalar mutaxassis dermatolog nazoratida — «uzman biri yapıyor diye ikna oldum»: D."
       },
       {
        "q": "ÇOCUK SAĞLIĞI VE HASTALIKLARI POLİKLİNİĞİ: 0–16 yaş arası çocukların sağlık takibi, aşı programı, büyüme-gelişme kontrolü ve hastalık tedavisi. Deneyimli pediatrist, oyun odası, çocuk dostu ortam. Ebeveynlere danışmanlık hizmeti.",
        "a": 2,
        "e": "Bolaning sogʻligʻi va emlash jadvali kuzatib boriladi — daftar kerak emas, keyingi qabul ham eslatiladi: C."
       },
       {
        "q": "KARDİYOLOJİ POLİKLİNİĞİ — KALP SAĞLIĞI: Tansiyon, kalp ritim bozukluğu, damar tıkanıklığı ve koroner hastalıklar için uzman kardiyolog. EKG, efor testi, ekokardiyografi hizmetleri mevcuttur. Erken teşhis hayat kurtarır!",
        "a": 5,
        "e": "Kardiologiya — «charchoq» deb oʻylagan, aslida yurak muammosi ekan: F."
       },
       {
        "q": "BESLENME VE DİYET POLİKLİNİĞİ: Kilo yönetimi, sporcu beslenmesi, çocuk beslenmesi ve kronik hastalık diyetleri için uzman diyetisyen. Online randevu imkânı. Kişiye özel beslenme programı ve haftalık takip dâhildir.",
        "a": 7,
        "e": "Parhez — ovqat ham mazali, ham foydali: H. Ortiqcha vaziyatlar: A va J."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Oltita xatboshini (I–VI) oʻqing va har biriga mos sarlavhani tanlang (A–H). Har bir sarlavha bir marta ishlatiladi, ikkitasi ortiqcha.",
      "title": "Sanatın Toplumsal İşlevi",
      "o": [
       "Antika Mobilya Restorasyonu",
       "Dijital Çağda Sanat: Demokratikleşme ve Yeni Sorular",
       "Kamusal Sanat ve Kentsel Kimlik",
       "Müzayedelerde Sanat Eserlerinin Fiyatlandırılması",
       "Sanat Eğitiminin Önemi ve Tehdit Altındaki Yeri",
       "Sanatın Köklü ve Çok Katmanlı Toplumsal Rolü",
       "Sanatın Siyasi ve Aktivist Boyutu",
       "Sanatın Terapötik ve İyileştirici Gücü"
      ],
      "qs": [
       {
        "h": "I. paragraf",
        "q": "Sanat, insanlık tarihi boyunca salt estetik bir etkinlik olmanın çok ötesinde köklü ve çok katmanlı bir anlam taşımıştır. Mağara duvarlarına kazınan ilk görsel işaretlerden günümüz kent müdahalelerine kadar uzanan bu köklü yolculuk, sanatın toplumsal iletişim, ortak kimlik inşası ve kolektif bellek için vazgeçilmez bir işlev gördüğünü açıkça ortaya koymaktadır. Her çağın sanatsal ifade biçimleri, o dönemin kaygılarını, değerlerini ve çelişkilerini yansıtan canlı bir ayna işlevi üstlenmiştir. Sanat, iktidar ilişkilerini görünür kılar, dışlananların sesini duyurur ve yüzyıllar ötesine taşınan kolektif deneyimleri anlam katmanlarıyla örülü biçimde kalıcılaştırır. Bu açıdan değerlendirildiğinde sanat, insan medeniyetinin hem belgesi hem de şekillendiricisi olarak okunmaktadır.",
        "a": 5,
        "e": "Gʻor rasmlaridan bugungi kungacha sanʼatning jamiyatdagi koʻp qatlamli roli — F."
       },
       {
        "h": "II. paragraf",
        "q": "Siyasi sanat, adaletsizliği ifşa etme, toplumsal bilinci uyandırma ve dönüşüm süreçlerine zemin hazırlama konusundaki derin ve kalıcı gücünü tarih boyunca defalarca kanıtlamıştır. Yıkıcı siyasi hicivden sivil haklar hareketinin müziğine, sokak sanatından kavramsal enstalasyonlara kadar sanatçılar, sesi kısılan grupların sözcüsü ve aynası olmuştur. Bu eserler, salt bir siyasi mesaj taşıyan broşürlerden çok daha fazlasıdır; çünkü duygusal derinlikleri ve biçimsel özgünlükleri sayesinde soyut argümanların bir türlü ulaşamadığı yüreklere ve zihinlere dokunabilmektedir. Picasso’nun Guernica’sı, toplumsal acıyı soyut istatistiklerden çok daha güçlü biçimde aktaran zamansız bir örnek olarak bu ilişkiyi simgelemektedir.",
        "a": 6,
        "e": "Adolatsizlikni fosh qilish, fuqarolik huquqlari, Guernica — siyosiy sanʼat: G."
       },
       {
        "h": "III. paragraf",
        "q": "Kamusal sanat, şehirlerin görsel kimliğini şekillendirirken aynı zamanda gündelik yaşama anlam katmakta ve topluluk bağlarını pekiştirmektedir. Sıradan bir duvarı, köprü kemerini ya da terk edilmiş bir meydanı dönüştüren heykeller, mozaikler, anıtsal duvar resimleri ve ışık enstalasyonları, o mekânla kurulan ilişkiyi ve deneyimi köklü biçimde değiştirmektedir. En başarılı ve kalıcı örnekler, yerel sakinlerin yaratım sürecine dâhil edilerek tasarlandığı, dolayısıyla kolektif bellek ile ortak değerleri gerçekten somutlaştıran eserler olmaktadır. Kamusal sanat aynı zamanda dışlayıcı ve erişimi kısıtlı müze mekânlarının ötesinde sanatla karşılaşmayı demokratikleştirmekte; sanatı yalnızca belirli bir kitleye değil, tüm kentlilere açık bir deneyim hâline getirmektedir.",
        "a": 2,
        "e": "Haykallar, mozaikalar, devoriy rasmlar shahar qiyofasini shakllantiradi — C."
       },
       {
        "h": "IV. paragraf",
        "q": "Sanat eğitiminin değeri ve gerekliliği, giderek artan bütçe baskıları altında kurumlarda ciddi tehditlerle karşı karşıyadır. Geniş örneklemlerle yürütülen araştırmalar, sanat derslerinin yalnızca yaratıcılığı değil eleştirel düşünme, duygusal zekâ, kültürler arası empati ve ekip çalışması gibi temel yetkinlikleri de anlamlı biçimde geliştirdiğini tutarlı biçimde ortaya koymaktadır. Buna karşın pek çok okul sistemi, bu dersleri ölçülebilir akademik performansla doğrudan ilişkilendirmenin güçlüğü gerekçesiyle müfredatın çeperlerine iterek tercihli etkinlikler düzeyine indirgemektedir. Bu yaklaşım son derece kısa görüşlüdür; zira yaratıcı ve sanatsal düşünme becerilerinden yoksun bireyler, teknoloji ve sosyal dönüşümün birlikte hızlandığı çağımızda giderek daha büyük bir dezavantajla karşılaşmaktadır.",
        "a": 4,
        "e": "Byudjet bosimi ostida sanʼat darslari — E."
       },
       {
        "h": "V. paragraf",
        "q": "Dijital teknoloji, sanatsal üretim, dağıtım ve tüketim biçimlerini kökten ve geri dönülmez biçimde dönüştürmektedir. Dijital çizim araçları, yapay zekâ destekli yaratım yazılımları ve erişilebilir video prodüksiyon platformları, daha önce pahalı ekipmana bağımlı olan sanatsal üretimi pek çok bireye açmıştır. Çevrim içi platformlar ve sosyal medya kanalları, sanatçıların galeri ve ajans gibi geleneksel kapı bekçilerini devre dışı bırakarak kitlelerle doğrudan ilişki kurmasını mümkün kılmaktadır. Ancak bu demokratikleşme süreci aynı zamanda ciddi soruları da gündeme taşımaktadır. Algoritmaların hangi içerikleri görünür kıldığı, dijital platformlarda sanatçı emeğinin nasıl karşılık bulacağı ve yapay zekâ tarafından üretilen içeriklerin telif hukuku bakımından nasıl konumlandırılacağı bunların en acil olanlarıdır.",
        "a": 1,
        "e": "Raqamli vositalar, algoritmlar, mualliflik huquqi savollari — B."
       },
       {
        "h": "VI. paragraf",
        "q": "Sanatın iyileştirici ve terapötik gücü üzerine yürütülen araştırmalar, son yıllarda hem nitelik hem de nicelik açısından kayda değer bir ivme kazanmıştır. Müzik terapisi, dans-hareket terapisi ve görsel sanatlar temelli müdahaleler, çeşitli klinik ortamlara giderek artan bir hızla entegre edilmektedir. Travma tedavisinde müzik ve hikâye anlatıcılığının, depresyonda görsel sanat atölyelerinin ve demans hastalarında sanat etkinliklerinin bilişsel gerilemeyi yavaşlattığına dair bulgular giderek güçlenmektedir. Bu veriler, sanatı yalnızca keyfî bir lüks ya da entelektüel bir zevk olarak değil, insanın temel refahı için derin ve işlevsel bir gereksinim olarak yeniden konumlandırmaktadır. Söz konusu bulgular sağlık politikası tartışmalarında giderek daha fazla yer bulmaktadır.",
        "a": 7,
        "e": "Musiqa terapiyasi, travma, demans — davolovchi kuch: H. Ortiqcha: A va D."
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "B2",
      "d": "Matnni oʻqing. 21–24 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 25–29: gap matnga mos kelsa — «Doğru», zid boʻlsa — «Yanlış», matnda bu haqda maʼlumot boʻlmasa — «Verilmemiş».",
      "title": "Bağırsak Mikrobiyomu",
      "text": "İnsan vücudu, yaklaşık otuz yedi trilyon insan hücresinden oluşmaktadır. Ancak son araştırmalar, vücudumuzda insan hücrelerine eşit ya da daha fazla sayıda mikroorganizmanın yaşadığını ortaya koymaktadır. Bu mikroorganizmaların büyük çoğunluğu bağırsaklarda yerleşik olup birlikte bağırsak mikrobiyomu adıyla anılan devasa ve son derece karmaşık bir ekosistemi oluştururlar. Son on beş yılda bu alandaki araştırmalar inanılmaz bir ivme kazanmış; bağırsak mikrobiyomunun yalnızca sindirimle değil, bağışıklık sistemi, ruh hâli, beyin işlevi ve hatta kronik hastalıkların gelişimi ile de yakından ilişkili olduğu anlaşılmıştır. Bu çarpıcı bulgular, mikrobiyomu günümüz tıbbının en heyecan verici ve umut vadeden yeni sınır alanlarından biri hâline getirmiştir. Mikrobiyomun yaşlanma süreciyle olan ilişkisi de sağlıklı yaşamın biyolojik sırlarını çözmeye yönelik araştırmalarda giderek daha merkezî bir yer edinmektedir.\n\nBağırsak mikrobiyomunun en kritik işlevlerinden biri, bağışıklık sisteminin sürekli ve hassas biçimde düzenlenmesidir. Bağırsak, vücudun dış çevreyle temas ettiği en büyük ve en önemli yüzeylerden birini oluşturmaktadır; bağışıklık hücrelerinin önemli bir kısmı bu kritik bölgede yoğunlaşmıştır. Mikrobiyomdaki bakteriler, bağışıklık hücrelerini sürekli uyararak hem yabancı patojenlere karşı duyarlı hem de gereksiz inflamatuvar tepkilere karşı dengeli kalmalarını sağlar. Bu hassas dengenin bozulması — disbiyozis olarak adlandırılan durum — alerjik hastalıklar, otoimmün bozukluklar ve kronik inflamasyon gibi ciddi patolojilerin gelişimiyle yakından ilişkilendirilmektedir. Probiyotik ve prebiyotik takviyelerin mikrobiyom üzerindeki etkisi ise piyasadaki tüm iddiaların bilimsel kanıtlarla desteklenmediği hatırlanarak dikkatli biçimde değerlendirilmelidir.\n\nBağırsak-beyin ekseni adı verilen çift yönlü iletişim ağı, araştırmacıların son yıllarda en yoğun ve heyecan verici biçimde ilgi gösterdiği konulardan biridir. Bağırsak, yaklaşık beş yüz milyon nöron içermekte ve bu etkileyici durum ona zaman zaman ‘ikinci beyin’ unvanını kazandırmaktadır. Vagus siniri, bağırsak ile beyin arasındaki ana iletişim hattını oluşturmakta ve her iki yönde de kesintisiz sinyal iletimini sağlamaktadır. Mikrobiyom bu ağ üzerinden serotonin, dopamin ve gama-aminobütirik asit gibi önemli nörotransmitterlerin üretimini etkileyebilmektedir. İlginç biçimde, vücuttaki serotoninin yaklaşık yüzde doksanı bağırsakta üretilmektedir. Mikrobiyomun kanser riski ve tedavisiyle ilişkisi de araştırmacıların gündemine hızla girmekte ve kişiselleştirilmiş onkoloji uygulamaları için yeni ufuklar açmaktadır.\n\nBu bulguların ruh sağlığı açısından sonuçları son derece dikkat çekici ve umut vericidir. Hayvan deneyleri, mikrop içermeyen steril ortamda yetiştirilmiş farelerin anksiyete benzeri davranışlar sergilediğini ve bu hayvanlara bağırsak bakterileri nakledildiğinde belirgin ve ölçülebilir davranışsal değişiklikler yaşandığını ortaya koymuştur. İnsanlar üzerinde yürütülen gözlemsel çalışmalar, depresyon ve anksiyete tanısı almış bireylerde mikrobiyom çeşitliliğinin daha düşük olduğunu tutarlı biçimde göstermektedir. Nedensellik ilişkisi henüz tam olarak kurulmamış olsa da bu bulgular, psikiyatrik bozukluklara yönelik yeni tedavi yaklaşımlarına kapı aralayan önemli araştırma sorularını gündeme taşımaktadır. Dünya genelinde farklı kültürlerin geleneksel fermente gıdalarına olan yeniden ilgi, mikrobiyom sağlığını destekleme konusundaki bilimsel bulguları toplumsal bir farkındalığa dönüştürmektedir.\n\nMikrobiyomun şekillenmesinde beslenme alışkanlıkları, doğum biçimi, antibiyotik kullanımı ve çevresel faktörler belirleyici rol oynamaktadır. Lif açısından zengin, işlenmemiş ve çeşitli gıdalardan oluşan bir diyet, mikrobiyom çeşitliliğini olumlu ve kalıcı biçimde etkilemektedir. Buna karşılık aşırı işlenmiş gıdalar ve tekrarlayan antibiyotik kullanımı mikrobiyom dengesini ciddi ve uzun süreli biçimde bozabilmektedir. Sezaryen doğumla dünyaya gelen bebeklerin, vajinal doğumla dünyaya gelen bebeklere kıyasla farklı bir ilk mikrobiyom yapısı oluşturduğu gözlemlenmektedir. Otizm spektrum bozukluğu ile bağırsak mikrobiyomu arasındaki olası ilişkiye dair araştırmalar da nörogelişimsel hastalıklar alanında umut vadeden kapılar aralamaktadır.\n\nBağırsak mikrobiyomu araştırmaları, sağlık ve hastalık anlayışımızı kökten ve kalıcı biçimde değiştirme potansiyeline sahiptir. Her bireyin kendine özgü mikrobiyom profilinin, kişiselleştirilmiş tıp uygulamalarında temel bir kılavuz olarak kullanılabileceği öngörülmektedir. Mikrobiyota nakli gibi yenilikçi tedavi yaklaşımları, bu alanın yalnızca teorik değil klinik açıdan da son derece umut verici olduğunu somut biçimde kanıtlamaktadır. Bağırsak sağlığını korumak, artık tüm beden ve zihin sağlığı için vazgeçilmez bir öncelik hâline gelmektedir. Bağırsak mikrobiyomunu anlama yolculuğu, insanın doğayla ne ölçüde iç içe olduğunu ve sağlığın bireysel sınırları aştığını bize güçlü biçimde hatırlatmaktadır.",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "qs": [
       {
        "q": "Metne göre disbiyozis kavramı ne anlama gelmektedir?",
        "o": [
         "Bağırsak mikrobiyomunun aşırı çeşitlenmesi ve bağışıklık sistemini aşırı uyarması",
         "Mikrobiyom dengesinin bozulması ve bunun çeşitli patolojilerle ilişkilendirilmesi",
         "Bağırsak bakterilerinin beyin ile iletişim kuramaması durumu",
         "Antibiyotik kullanımından sonra bağırsakta oluşan kalıcı steril ortam"
        ],
        "a": 1,
        "e": "«Bu hassas dengenin bozulması — disbiyozis…» — allergiya, autoimmun kasalliklar bilan bogʻlanadi: B."
       },
       {
        "q": "Bağırsağın ‘ikinci beyin’ olarak adlandırılmasının temel nedeni metinde nasıl açıklanmaktadır?",
        "o": [
         "Bağırsak, beyin gibi bilinçli düşünce ve karar alma süreçlerini yönetmektedir.",
         "Bağırsak-beyin ekseninde sinyaller yalnızca bağırsaktan beyne doğru iletilmektedir.",
         "Bağırsak yaklaşık beş yüz milyon nöron içermekte ve çift yönlü sinyal iletimini sağlamaktadır.",
         "Bağırsak, beyinden daha fazla nörotransmitter üretmektedir."
        ],
        "a": 2,
        "e": "«Yaklaşık beş yüz milyon nöron içermekte… ‘ikinci beyin’ unvanını kazandırmaktadır», signal ikki tomonga: C."
       },
       {
        "q": "Germ-free (mikropsuz) fareler üzerinde gerçekleştirilen deneyin ruh sağlığı araştırmaları açısından önemi nedir?",
        "o": [
         "Mikrobiyomun tamamen yok edilmesinin farelerde kalıcı beyin hasarına yol açtığını kanıtlamıştır.",
         "Bağırsak bakterilerinin davranışsal süreçleri etkileyebileceğine işaret eden deneysel kanıt sunmaktadır.",
         "Depresyonun yalnızca mikrobiyom kökenli bir hastalık olduğunu ortaya koymuştur.",
         "İnsan mikrobiyomunun fareler aracılığıyla tam olarak modellenebileceğini göstermiştir."
        ],
        "a": 1,
        "e": "Bakteriyalar koʻchirilganda sichqonlar xulqi oʻlchanadigan darajada oʻzgargan — xulqqa taʼsir haqida tajriba dalili: B."
       },
       {
        "q": "Yazara göre aşağıdakilerden hangisi mikrobiyom çeşitliliğini olumsuz etkileyen etkenler arasındadır?",
        "o": [
         "Lif açısından zengin ve işlenmemiş bir diyet",
         "Vajinal doğum yoluyla gerçekleşen ilk mikrobiyom oluşumu",
         "Aşırı işlenmiş gıda tüketimi ve tekrarlayan antibiyotik kullanımı",
         "Kişiselleştirilmiş tıp uygulamalarında mikrobiyom profilinin kullanılması"
        ],
        "a": 2,
        "e": "«Aşırı işlenmiş gıdalar ve tekrarlayan antibiyotik kullanımı mikrobiyom dengesini … bozabilmektedir»: C."
       },
       {
        "q": "Vücuttaki serotoninin yaklaşık yüzde doksanı bağırsakta üretilmektedir.",
        "a": 0,
        "e": "Doğru: matnda aynan shunday aytilgan."
       },
       {
        "q": "Araştırmacılar, bağırsak mikrobiyomu ile depresyon arasındaki nedensellik ilişkisini insanlar üzerinde yürütülen çalışmalarla kesin olarak kanıtlamıştır.",
        "a": 1,
        "e": "Yanlış: «Nedensellik ilişkisi henüz tam olarak kurulmamış…»"
       },
       {
        "q": "Sezaryen doğumla dünyaya gelen bebekler, vajinal doğumla dünyaya gelen bebeklerden farklı bir ilk mikrobiyom yapısı oluşturabilir.",
        "a": 0,
        "e": "Doğru: 5-xatboshida shunday kuzatilgani aytilgan."
       },
       {
        "q": "Vagus siniri, beyin ile bağırsak arasındaki iletişimi yalnızca beyinden bağırsağa doğru tek yönlü olarak sağlamaktadır.",
        "a": 1,
        "e": "Yanlış: «her iki yönde de kesintisiz sinyal iletimini sağlamaktadır»."
       },
       {
        "q": "Yazar, mikrobiyota naklini umut verici bir tedavi yaklaşımı olarak değerlendirmektedir.",
        "a": 0,
        "e": "Doğru: «Mikrobiyota nakli gibi yenilikçi tedavi yaklaşımları … son derece umut verici…»"
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "d": "Matnni oʻqing. 30–32 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 33–35: har bir gap qaysi xatboshiga (A–E) tegishli ekanini toping. Ikkita xatbosh ortiqcha.",
      "title": "Ekonomik Eşitsizlik",
      "text": "A) Küresel ekonomik eşitsizlik, 21. yüzyılın belirleyici siyasi gerilimlerinden biri olmayı sürdürmektedir. Oxfam’ın 2024 raporuna göre dünyanın en varlıklı yüzde biri, küresel servetin yüzde kırk üçüne sahiptir. Neoliberal iktisatçılar bu yoğunlaşmanın bir bölümünü üretkenlik farklılıklarıyla açıklasa da bu yaklaşım, eşitsizliğin kalıtsal ayrıcalık, vergi arbitrajı ve küresel güç yapıları tarafından biçimlendirildiğini gösteren kapsamlı bir açıklamadan uzak kalmaktadır. Servet yoğunlaşması yalnızca etik açıdan değil, toplumsal güvenin erimesine ve siyasi kutuplaşmaya katkısı nedeniyle demokratik yönetim kapasitesi açısından da ciddi bir sorun teşkil etmektedir. Siyasi etkinin servetle birlikte yoğunlaşma eğilimi gösterdiği toplumlarda çoğunluğun tercihlerini yansıtan politikaların hayata geçirilmesi giderek güçleşmektedir; bu durum karar alma süreçlerini meritokratik olmaktan çok servet tarafından belirlenen yapılara dönüştürmektedir. Ekonomik eşitsizliği yalnızca bir dağıtım sorunu olarak görmek, onun demokratik yönetişim ve toplumsal uyum üzerindeki derin etkilerini göz ardı etmek anlamına gelir.\n\nB) Ekonomik eşitsizlik yalnızca servet dağılımıyla sınırlı olmayıp fırsatlara erişimde de ciddi farklılıklara yol açmaktadır. Araştırmalar, sosyoekonomik altyapının bireylerin eğitim başarısı, sağlık çıktıları ve mesleki hareketliliği üzerindeki belirleyici etkisini ortaya koymaktadır. Zengin ülkelerde bile kuşaklar arası gelir hareketliliğinin son derece sınırlı olduğu görülmektedir. Bu bulgular, mevcut sistemin liyakat temelli olmaktan çok yapısal ayrıcalıkları yeniden ürettiğini güçlü biçimde ileri sürmektedir. Kuşaklar arası hareketlilik eğilimlerinin kıyaslanması, İskandinav modellerinin hem yeniden dağıtım politikası hem de evrensel kamu hizmeti sunumu aracılığıyla çok daha yüksek hareketlilik düzeyleri sağladığını göstermektedir. Bu kıyaslama, ekonomik hareketliliğin kader değil, politika tercihleriyle biçimlenen bir sonuç olduğuna dair önemli ampirik kanıt sunmaktadır. Fırsat eşitsizliği, yoksul hanelerde doğmanın birey için ortalama sonucu nasıl belirlediğini göstermesi bakımından, liyakat retoriğinin en dolaysız biçimde çürütülmesi olarak değerlendirilmelidir.\n\nC) Vergi politikası, ekonomik eşitsizliğin güncel tartışmalarında merkezî bir yer tutmaktadır. Çok uluslu şirketler ve varlıklı bireyler tarafından gerçekleştirilen vergi kaçakçılığının küresel boyutunun yıllık birkaç trilyon dolar olduğu tahmin edilmektedir. Bu durum gelir eşitsizliğini derinleştirirken kamu hizmetlerini finanse etmesi beklenen devlet gelirlerini ciddi ölçüde aşındırmaktadır. Küresel asgari kurumlar vergisi fikri önem kazanmakta; ancak egemenlik hakları ve rekabetçilik kaygıları yoğun müzakereyi zorunlu kılmaktadır. Bu müzakereler çoğu kez teknik bakımdan küçümsenemez görünmektedir; ancak siyasi aktörlerin, vergi yapılarında yakınsama sağlanamaması için teknik karmaşıklığı bir kılıf olarak kullandığı da görülmektedir. Servetin vergilendirilmesiyle ilgili üretilen akademik literatür, mali düzenlemenin teknik çözümleri bulunmadığı için değil, bu çözümlerin hayata geçirilmesi için gereken siyasi irade mevcut olmadığı için yetersiz kaldığına işaret etmektedir. Vergi politikası, bu nedenle teknik bir kalibrasyonun ötesinde temelden bir güç müzakeresidir.\n\nD) Teknoloji, ekonomik eşitsizliği hem azaltma hem de derinleştirme kapasitesine sahiptir. Dijital araçlar, küresel pazarlara erişimi kolaylaştırarak fırsatları demokratikleştirmiştir. Öte yandan otomasyon orta gelir segmentini aşındırmakta, yapay zekânın artan ekonomik değeri ise büyük ölçüde bu teknolojilere sahip olan şirketlerde ve bireysel sermaye sahiplerinde yoğunlaşmaktadır. Dijitalleşmenin fırsatları demokratikleştirdiği anlatısı, varlıklı ülkelerde bile dijital erişim, dijital okuryazarlık ve dijital altyapıda derin yapısal eşitsizlikler bulunduğunu görmezden gelme riski taşımaktadır. Dijital ekonomiden elde edilen kazancın kime akacağı sorusu, teknolojik yapılara değil, ona eşlik eden mülkiyet yapılarına, fikrî mülkiyet rejimine ve vergi düzenleme ortamına göre belirlenmektedir. Dolayısıyla ‘teknoloji eşitsizliği çözer’ anlatısı, yapısal dönüşümün önündeki engelleri görmezden gelen bir iyimserliği yansıtmaktadır.\n\nE) Ekonomik eşitsizliği gidermek, yeniden dağıtım politikalarını aşan daha kapsamlı yapısal değişiklikleri gerektirmektedir. Evrensel temel gelir, servet vergisi ve toprak değer vergisi gibi öneriler farklı siyasi çevrelerden artan ilgiyle karşılanmaktadır. Ancak bu önerilerin her biri kendine özgü uygulama güçlükleri barındırmaktadır. Ekonomik eşitsizliği salt teknik bir mesele olarak ele almak hatalıdır; bu sorun özünde refahın nasıl paylaşılacağına ilişkin derin bir güç sorusuyla yüzleşmeyi gerektirmektedir. Eşitsizlik azaltımına ilişkin ampirik kanıtlar tutarsız bir tablo ortaya koymaktadır: Bazı toplumlarda ekonomik büyüme kuşaklar arası hareketliliği artırırken bazılarında aynı büyüme servet yoğunlaşmasını derinleştirmiştir. Bu farklılığı açıklayan değişken, ekonomik büyümenin miktarı değil, büyümenin gerçekleştiği kurumsal çerçeve ve yapısal güç dengesidir. Ekonomik eşitsizliği azaltmak isteyenlerin, piyasa çıktıları üzerinde mücadele etmek yerine sistemin bünyesindeki güç asimetrilerini doğrudan ele alması gerekmektedir.",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "qs": [
       {
        "q": "Bu metnin genel ana fikrini en doğru biçimde ifade eden seçenek hangisidir?",
        "o": [
         "Küresel ekonomik eşitsizlik yalnızca bir dağıtım sorunudur; yeniden dağıtım politikaları hayata geçirildiğinde diğer tüm sorunlar kendiliğinden çözülecektir.",
         "Ekonomik eşitsizlik; servet yoğunlaşması, fırsat uçurumu, vergi arbitrajı ve teknolojinin çifte etkisiyle demokratik yönetişimi de tehdit eden çok katmanlı bir yapısal sorundur ve güç dengelerinin doğrudan ele alınmasını gerektirmektedir.",
         "İskandinav modelleri evrensel olarak uygulanabilir olduğundan tüm ülkeler bu modeli benimsediğinde eşitsizlik sorunu çözüme kavuşacaktır.",
         "Teknolojik ilerleme ekonomik fırsatları demokratikleştirdiğinden eşitsizlik sorunu uzun vadede kendiliğinden azalacaktır."
        ],
        "a": 1,
        "e": "Matn har xatboshida boshqa jihatni koʻrsatadi va xulosa — kuch muvozanatini bevosita hal qilish: B."
       },
       {
        "q": "Yazar, ekonomik eşitsizlikle mücadele konusunda metnin tamamında aşağıdakilerden hangisini savunmaktadır?",
        "o": [
         "Ekonomik büyüme sağlandığında eşitsizlik kendiliğinden azalacağından yapısal müdahalelere gerek yoktur.",
         "Vergi politikası teknik bir kalibrasyon meselesi olduğundan siyasi müzakere olmadan uzmanlar tarafından belirlenmelidir.",
         "Eşitsizliği azaltmak için piyasa çıktıları üzerinde değil, sistemin bünyesindeki güç asimetrileri, kurumsal çerçeve ve yapısal engeller üzerinde doğrudan çalışılması gerekmektedir.",
         "Dijital araçların fırsatları demokratikleştirmesi eşitsizlik sorununu büyük ölçüde çözdüğünden yapısal dönüşüm öncelikleri yeniden değerlendirilmelidir."
        ],
        "a": 2,
        "e": "E xatboshining oxirgi gapi: bozor natijalari emas, tizimdagi kuch nosimmetrikligi bilan ishlash kerak — C."
       },
       {
        "q": "Metnin tamamından hareketle aşağıdaki çıkarımların hangisi en güçlü biçimde desteklenmektedir?",
        "o": [
         "Ekonomik eşitsizlik; servetin yapısal birikimi, fırsat engellerinin kuşaklar boyu aktarımı, vergi arbitrajı ve teknolojinin çifte etkisiyle birbirine bağlı bir sorun ağı oluşturmakta ve tek bir politika aracının kapasitesini aşmaktadır.",
         "Liyakat sistemi gerçek anlamda işlediğinden kuşaklar arası hareketlilikteki sınırlılıklar bireysel çabadaki farklılıklarla açıklanabilir.",
         "Küresel asgari kurumlar vergisi hayata geçirildiğinde ekonomik eşitsizliğin temel dinamikleri büyük ölçüde giderilecektir.",
         "Teknolojinin hem eşitsizliği azaltma hem de derinleştirme kapasitesine sahip olması, dijitalleşmenin eşitsizlik üzerindeki etkisinin öngörülemez olduğu anlamına gelmektedir."
        ],
        "a": 0,
        "e": "Barcha xatboshilar bir-biriga bogʻliq muammolar tarmogʻini koʻrsatadi, bitta vosita yetmaydi — A. D: matn taʼsirni «oldindan aytib boʻlmaydi» demaydi, u mulkchilik tuzilmalariga bogʻliq deydi."
       },
       {
        "q": "Yoksul hanelerde doğmanın bireyin ortalama eğitim, sağlık ve mesleki sonuçlarını bu denli güçlü biçimde belirlemesi, sistemin liyakat temelli değil, yapısal ayrıcalıkları yeniden üreten bir işleyişe sahip olduğunu göstermektedir.",
        "a": 1,
        "e": "B xatbosh — imkoniyatlar tengsizligi, avlodlararo harakatchanlik."
       },
       {
        "q": "Vergi kaçakçılığının küresel boyutunun yıllık birkaç trilyon dolar olduğuna dair tahminler, mali düzenlemenin teknik çözümleri bulunmadığı için değil, gerekli siyasi irade mevcut olmadığı için yetersiz kaldığını ve vergi politikasının özünde bir güç müzakeresi olduğunu ortaya koymaktadır.",
        "a": 2,
        "e": "C xatbosh — soliq siyosati."
       },
       {
        "q": "Dijital ekonomiden elde edilen kazancın kime akacağını teknolojinin kendisi değil, onu çevreleyen mülkiyet yapıları, fikrî mülkiyet rejimi ve vergi düzenleme ortamı belirlemektedir.",
        "a": 3,
        "e": "D xatbosh — texnologiya. Ortiqcha: A va E."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Geçen ay kullandığınız HızlıYol şehirler arası otobüs firmasının müşteri ilişkileri ekibinden bir e-posta aldınız:\n\n«Değerli Yolcumuz Bilge Günay,\n\nFirmamızı tercih ettiğiniz için teşekkür ederiz. Yolculuğunuzdan memnun kalmış olmanızı içtenlikle dileriz.\n\nYolculuğunuz sırasında bazı hizmetlerimizin yetersiz kaldığının farkındayız. Sizi en çok rahatsız eden durumları bizimle paylaşır mısınız?\n\nAyrıca yolcularımıza daha iyi hizmet sunmak için önerilerinizi bekliyoruz. Geri bildiriminiz hizmet kalitemizi artırmamıza yardımcı olacaktır.\n\nSaygılarımızla,\nHızlıYol Taşımacılık Müşteri İlişkileri Ekibi»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Qarindoshga doʻstona xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "E-pochtani oʻqing. Amakivachchangiz (kuzeningiz) Aren Aydınga avtobusdagi safaringiz haqida xat yozing: nimalar yoqmadi va firma nimani yaxshilashi kerak (taxminan 50 soʻz).",
      "tr": "Kuzeniniz Aren Aydın’a otobüs yolculuğunuz hakkında bir mektup yazınız. Beğenmediğiniz şeyleri ve firmanın neyi geliştirmesi gerektiğini belirtiniz.",
      "m": "Selam Aren! Geçen ay HızlıYol otobüsüyle Ankara’ya gittim ama yolculuk çok yorucuydu. Otobüs bir saat geç kalktı, klima çalışmıyordu ve koltuklar çok dardı. Mola yerinde de yemekler pahalıydı. Bence firma saatlere uymalı ve otobüslerin bakımını düzenli yapmalı. Sen yolculuk yapacaksan başka bir firma seç. Görüşmek üzere!\nBilge",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|aren"
       ],
       [
        "Yoqmagan narsalar",
        "memnun kalmadım|beğenmedim|geç|bozuk|çalışmıyor|dar|kirli|gürültü|yorucu|pahalı|sorun"
       ],
       [
        "Taklif",
        "bence|olmalı|gerek|düzelt|geliştir|uymalı|yenile"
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
      "d": "Firmaning mijozlar bilan ishlash jamoasiga rasmiy xat yozing: hafsalangiz pir boʻlganini bildiring va xizmatni qanday yaxshilash mumkinligi haqida takliflar bering (120–150 soʻz).",
      "tr": "Müşteri ilişkileri ekibine bir mektup yazınız. Hayal kırıklığınızı ifade ediniz ve hizmetin nasıl iyileştirilebileceğine dair önerilerde bulununuz.",
      "m": "Sayın HızlıYol Taşımacılık Müşteri İlişkileri Ekibi,\n\nE-postanız ve görüşlerimi sorduğunuz için teşekkür ederim. Geçen ay İstanbul’dan Ankara’ya yaptığım yolculuk maalesef beklentilerimi karşılamadı. Otobüs terminalden bir saat geç hareket etti ve bu gecikme hakkında yolculara hiçbir açıklama yapılmadı. Yolculuk boyunca klima çalışmadığı için araç çok sıcaktı. Ayrıca koltuk ekranlarının çoğu bozuktu ve internet bağlantısı yoktu. Mola yerindeki yemeklerin fiyatı da oldukça yüksekti. Bu kadar uzun bir yolculukta yolcuların böyle sorunlar yaşaması beni gerçekten hayal kırıklığına uğrattı.\n\nHizmet kalitenizi artırmak için birkaç önerim var. Öncelikle sefer saatlerine daha dikkatli uyulmasını, gecikme olduğunda yolculara mesajla bilgi verilmesini rica ediyorum. Araçların bakımlarının yolculuktan önce düzenli olarak kontrol edilmesi de bu tür sorunları önleyecektir. Koltuk ekranlarının onarılması ve araçlara ücretsiz internet bağlantısı eklenmesi de yolculuğu çok daha keyifli hâle getirir. Son olarak daha uygun fiyatlı mola yerleri seçilebilir.\n\nÖnerilerimi dikkate alacağınızı umuyorum.\n\nSaygılarımla,\nBilge Günay",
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
        "geç|gecik|bozuk|çalışmadı|sıcak|kirli|dar|pahalı|sorun"
       ],
       [
        "Takliflar",
        "öner|rica|olmalı|gerek|kontrol|bilgi veril|uyul"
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
      "d": "Transport tanlovi haqidagi onlayn muhokamada qatnashyapsiz: «Shaharlararo safarda avtobusni afzal koʻrasizmi yoki poyezdni?» Fikringizni dalillar va misollar bilan post (blog) koʻrinishida yozing (180–200 soʻz).",
      "tr": "Ulaşım tercihlerini ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Şehirlerarası seyahat ederken otobüsü mü yoksa treni mi tercih edersiniz?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Otobüs mü, tren mi?\n\nMerhaba arkadaşlar! Ben de sık sık şehirler arası yolculuk yapıyorum ve bu soruyu çok düşündüm. Bence mümkün olan her durumda tren daha iyi bir tercih.\n\nHer şeyden önce tren çok daha konforlu. Koltuklar geniş, vagonun içinde rahatça yürüyebiliyorsunuz ve yolda kitap okumak ya da çalışmak mümkün. Örneğin geçen ay Taşkent’ten Semerkant’a hızlı trenle gittim; iki saatlik yolculuk boyunca bilgisayarımda rahatça çalıştım. Ayrıca trenler trafiğe takılmadığı için genellikle tam zamanında varıyor. Çevreye verdiği zarar da otobüse göre daha az. Üstelik trende kendinizi daha güvende hissediyorsunuz, çünkü karayolundaki kaza riski çok daha yüksek.\n\nÖte yandan otobüsün de bazı avantajları olduğunu kabul etmeliyim. Otobüsler neredeyse her şehre ve küçük kasabalara gidiyor, sefer sayısı da çok daha fazla. Bileti de genellikle daha ucuz oluyor. Tren hattı olmayan bir yere gidiyorsanız otobüs zaten tek seçenek. Ancak uzun yolculuklarda dar koltuklar, virajlı yollar ve mola yerlerinde kaybedilen zaman insanı çok yoruyor. Ben otobüste kitap okumaya çalıştığımda başım ağrıyor.\n\nSonuç olarak bütçem kısıtlı değilse ve gideceğim yerde istasyon varsa her zaman treni seçiyorum. Siz hangisini tercih ediyorsunuz, neden? Yorumlarda kendi deneyimlerinizi paylaşırsanız çok sevinirim!",
      "need": [
       [
        "Mavzu",
        "otobüs|tren"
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
        "q": "Boş zamanlarınızda neler yaparsınız?",
        "kw": "boş zaman|oku|kitap|yürü|spor|arkadaş|aile|film|müzik|park|hafta sonu|sev",
        "m": "Boş zamanlarımda genellikle kitap okurum ya da parkta yürüyüş yaparım. Hafta sonları arkadaşlarımla buluşup çay içiyor, sohbet ediyoruz. Bazen de ailemle birlikte film izliyoruz. Son zamanlarda yemek yapmayı da öğrenmeye başladım; yeni tarifler denemek bana çok iyi geliyor."
       },
       {
        "q": "Spor yapmayı sever misiniz?",
        "kw": "spor|sev|koş|yüz|futbol|voleybol|salon|sağlık|hafta|düzenli|enerji",
        "m": "Evet, spor yapmayı çok severim. Haftada üç kez sabahları parkta koşuyorum. Spor yaptıktan sonra kendimi daha enerjik ve mutlu hissediyorum. Yazın ayrıca yüzmeye gidiyorum. Bence düzenli spor yapmak hem bedenimiz hem de ruh sağlığımız için çok önemli."
       },
       {
        "q": "Hiç müzik aleti çaldınız mı?",
        "kw": "müzik|alet|çal|gitar|piyano|dutar|kurs|öğren|ders|nota",
        "m": "Evet, çocukken iki yıl piyano kursuna gittim. Basit şarkıları çalabiliyordum ama sonra derslerim yoğunlaşınca bıraktım. Şimdi buna biraz pişmanım, çünkü müzik insanı rahatlatıyor. Bir gün tekrar başlamak, hatta gitar çalmayı da öğrenmek istiyorum."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "kitap",
       "tablet"
      ],
      "lv": "B1",
      "d": "Ikki rasmga qarang va savollarga javob bering. Birinchi savolga 45 soniya, qolganlariga 30 soniyadan vaqt bor.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|kitap|tablet|dijital|basılı|kütüphane|raf|oku|genç|erkek|kadın|ekran|karşılaştır|farklı",
        "m": "Birinci resimde kütüphanede, kitap raflarının önünde duran genç bir adam görüyorum. Elinde kalın, basılı bir kitap var ve dikkatle okuyor. İkinci resimde ise yine bir kütüphanede genç bir kadın tabletten okuyor. İki kişi de okumaya odaklanmış, ikisi de sakin bir ortamda. Aralarındaki fark, birinin geleneksel kâğıt kitap, diğerinin ise dijital ekran kullanması."
       },
       {
        "q": "Sizce basılı kitap mı, dijital kitap mı daha kullanışlıdır?",
        "kw": "basılı|dijital|kitap|tablet|kullanışlı|taşı|göz|sayfa|koku|ucuz|bence|çünkü",
        "m": "Bence dijital kitap daha kullanışlı, çünkü tek bir tabletin içine yüzlerce kitap sığıyor ve onu her yere kolayca taşıyabiliyorum. Ayrıca bilmediğim kelimeleri hemen sözlükte bakabiliyorum. Ama yine de basılı kitabın sayfalarını çevirmeyi ve kokusunu daha çok seviyorum; ekran gözlerimi de yoruyor."
       },
       {
        "q": "Kitap okuma alışkanlığı insanlar üzerinde nasıl bir etki yapar?",
        "kw": "kitap|oku|alışkanlık|etki|kelime|bilgi|hayal|düşün|empati|dil|kültür|insan",
        "m": "Kitap okuma alışkanlığı insanı birçok yönden geliştirir. Kelime hazinemiz zenginleşir ve kendimizi daha iyi ifade ederiz. Kitaplar sayesinde farklı hayatları ve kültürleri tanırız, bu da empati kurmamızı kolaylaştırır. Ayrıca okumak hayal gücümüzü geliştirir ve stresi azaltır."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "zirve"
      ],
      "lv": "B2",
      "d": "Rasmga qarang. Bir daqiqa tayyorlaning, keyin ikki daqiqa davomida uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Hayatınızda başardığınız en büyük şey neydi?",
         "Bu başarı sizin için neden bu kadar anlamlıydı?",
         "Bu başarıdan sonra kendinizde nasıl bir değişim fark ettiniz?"
        ],
        "kw": "başar|başarı|zirve|hedef|çalış|emek|gurur|zor|sınav|üniversite|değiş|öz güven|aile|anlam",
        "m": "Resimde bir dağın zirvesine çıkmış, sırt çantalı dört genç görüyorum. Gün batımını ve uzaktaki vadileri izliyorlar. Uzun ve zor bir yürüyüşten sonra hedeflerine ulaşmışlar; bu resim bana başarı duygusunu hatırlatıyor.\n\nHayatımda başardığım en büyük şey, üniversite sınavını kazanıp istediğim bölüme girmekti. Bir yıl boyunca her gün sabahtan akşama kadar çalıştım. Bazen çok yoruldum, vazgeçmek istediğim anlar da oldu.\n\nBu başarı benim için çok anlamlıydı, çünkü ailemde üniversiteye giden ilk kişi bendim. Annemle babam benim için büyük fedakârlıklar yapmıştı. Sonucu öğrendiğim gün annemin mutluluk gözyaşlarını hiç unutmayacağım.\n\nBu başarıdan sonra kendimde büyük bir değişim fark ettim. Öz güvenim arttı; düzenli ve sabırlı çalışırsam zor hedeflere de ulaşabileceğimi anladım. Artık yeni bir işe başlarken korkmuyorum, adım adım ilerlemeyi biliyorum. Tıpkı resimdeki gençler gibi, zirveye tek adımda değil, küçük adımlarla çıkılıyor."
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
        "q": "«Yapay zekâ, sanatın doğasını değiştirir mi?»",
        "pro": [
         "Sanatı daha erişilebilir kılar.",
         "Yeni ifade biçimleri geliştirir.",
         "Engellilerin sanata katılımını artırır."
        ],
        "con": [
         "İnsan yaratıcılığını değersizleştirebilir.",
         "Orijinallik ve duygu eksik kalabilir.",
         "Sanatçının emeği görünmez olabilir."
        ],
        "kw": "yapay zekâ|yapay zeka|sanat|sanatçı|yaratıcılık|erişilebilir|orijinal|duygu|emek|engelli|ifade|teknoloji|telif",
        "m": "Yapay zekânın sanatın doğasını değiştirip değiştirmeyeceği, günümüzün en çok tartışılan konularından biridir.\n\nBir yandan yapay zekâ sanatı çok daha erişilebilir kılıyor. Eskiden resim yapmak ya da müzik bestelemek yıllarca eğitim ve pahalı araçlar gerektiriyordu; bugün herkes basit komutlarla fikirlerini görsele dönüştürebiliyor. Ayrıca yapay zekâ tamamen yeni ifade biçimlerinin doğmasına imkân tanıyor. Özellikle engelli bireyler için büyük bir fırsat; örneğin elini kullanamayan biri sesli komutlarla resim üretebiliyor.\n\nÖte yandan bu gelişmenin ciddi riskleri de var. Yapay zekâ milyonlarca eseri taklit ederek üretim yapıyor; bu da orijinallik sorusunu gündeme getiriyor. Bir eserin değeri yalnızca görüntüsünde değil, arkasındaki insan deneyiminde ve duygusunda yatıyor. Üstelik sanatçıların yıllarca verdiği emek görünmez hâle gelebilir ve eserleri izinsiz kullanılabilir.\n\nBana göre yapay zekâ sanatın doğasını tamamen değiştirmeyecek ama sanatçının rolünü dönüştürecek. Fotoğraf makinesi icat edildiğinde de resmin öleceği söylenmişti, ama ressamlar yeni yollar buldu. Kısacası yapay zekâ bir araç olarak kullanıldığında sanatı zenginleştirebilir; yeter ki telif hakları ve sanatçı emeği yasal olarak korunsun."
       }
      ]
     }
    ]
   }
  }
 ]
};
