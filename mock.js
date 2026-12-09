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
    "min": 40,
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
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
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
         "İşler tıkırında, keyfim yerinde.",
         "Her şey yolunda, merak etme sakın.",
         "İşler ters gidiyor, canım sıkkın."
        ],
        "a": 2,
        "e": "Savol: «Neden bu kadar gerginsin?». Asabiylikning sababi: «İşler ters gidiyor, canım sıkkın» — ishlar teskari ketyapti. «İşler tıkırında» esa ishlar joyida degani."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Bu proje benim için ekmek kapısı.",
         "Proje benim için pek önemli değil.",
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
         "Zaten net bir fikrim var, hiç düşünmedim.",
         "Bu iş kafamı patlattı ama karar verdim.",
         "Her kafadan bir ses çıkıyor, kafam karıştı."
        ],
        "a": 2,
        "e": "Savol: «Bu konuda neden bu kadar kararsızsın?». «Her kafadan bir ses çıkıyor» — har kim har xil gapiryapti, shuning uchun qaror qila olmayapman."
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Zaten her şey yolundaydı, merak etme.",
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
         "Zaten her şeyi kendi başıma hallettim.",
         "Başkasına güvenemediğim için devretmedim."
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
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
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
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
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
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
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
         "Sadece teorik astrofizik üzerinde çalışıyordu, pratikte hiçbir projede yer almıyordu."
        ],
        "a": 1,
        "e": "NASA taklifidan oldin u kosmik tadqiqotlar va teleskop texnologiyalari boʻyicha akademik loyihalarda ishlagan — B."
       },
       {
        "h": "3-suhbat · Uğur Nabi Yalçın",
        "q": "Uğur Nabi Yalçın, sosyal medya şirketlerinin Türkiye'de temsilci açmasının hukuki sürece olan etkisini nasıl değerlendirmektedir?",
        "o": [
         "Sürecin yavaşladığını ve hukuki yönünün zayıfladığını belirtmektedir.",
         "Sürecin hızlandığını ve olumlu yönde ilerlediğini belirtmektedir.",
         "Yalnızca ekonomik açıdan olumlu etkiler yarattığını belirtmektedir."
        ],
        "a": 1,
        "e": "Uning fikricha, kompaniyalar Turkiyada vakil ochgach, huquqiy jarayon tezlashib, ijobiy tomonga oʻzgargan — B."
       },
       {
        "q": "Uğur Nabi Yalçın'ın söylemlerinden çıkarılabilecek en önemli mesaj nedir?",
        "o": [
         "Dijitalleşme yalnızca kişisel veri güvenliği açısından hukukçular için önemlidir.",
         "Teknolojiye uyum hukukçular için zorunludur ve yargılamayı daha verimli kılacaktır.",
         "Dijitalleşme sadece mahkemeleri ilgilendirir, hukukun diğer alanlarını etkilemez."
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
       "to": 1843.4
      },
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Aşağıdakilerden hangisi endüstri mühendisliği mesleği gerektiren özelliklerden biri değildir?",
        "o": [
         "olaylara çok yönlü bakarak karar verebilmek",
         "insan ihtiyaçlarını karşılamada becerikli olmak",
         "karşısındakini ikna etme yeteneği yüksek olmak"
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
         "herhangi bir konuda yaratıcı olabilmek",
         "ilişkilerde ve sosyal etkileşimde başarılı olmak",
         "işinde sorumluluk sahibi ve dikkatli olmak"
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
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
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
      "d": "Har bir eʼlonga (7–14) mos maʼlumotni tanlang (A–J). Ikkitasi ortiqcha.",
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
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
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
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "Müzik ve Yaratıcılık",
      "text": "“Yaratıcılık nedir?” sorusu sorulduğunda aklımıza pek çok şey gelse de tanım olarak tanımını yapmak çoğu zaman zordur. Cevap ne olursa olsun aslında bütün ifadeler ortak bir paydada toplanır. Önemli olan yapılan tanımlar değil, yaratımlardır, ortaya konan üründür. Bu ürünler herkesin baktığı bakış açılarıyla değil, farklı bakış açılarıyla oluşmaktadır. Eleştirel bakabilmek, yeni önermelerde bulunabilmek, alışılagelen fikirleri kabullenememek, problemleri farklı yollardan çözmeye çalışmak yaratıcılık için oldukça önemlidir. Aslında ortada her zaman bir problem olması gerekmez, yaratıcılık her zaman bir ihtiyaca yönelik olarak ortaya çıkmaz. Bir anda bazen bir duygu sürükler sizi, bazen bir beyin fırtınası. Yaratıcılığın kimlere mahsus olduğu, kimlere yaratıcı denildiği, yaratılan ürünlerin ne kadar işe yaradığı, yaratılan ürünün hangi amaçla ortaya çıktığı, yaratıcılığın aklımıza gelen ilk örneklerle sınırlı olup olmadığı değildir aslında problemimiz. Varmak istediğimiz nokta yaratıcılığın ortak paydasının ne olduğudur.\n\nTüm dünyanın yaratıcılığıyla tanıyıp kabul ettiği, yaratıcı insanlar denildiğinde akla ilk gelen isimler vardır elbette. Örneğin Mozart, Beethoven, Edison, da Vinci, Picasso, Escher, Newton, Einstein… İster sanatçı olsun ister bilim insanı, bütün bu isimlerin kesiştiği tek bir ortak payda vardır: hâlâ yaşıyor olmaları. Çok fazla tanımı yapılsa da, farklı kavramlarla karıştırılsa da benim için yaratıcılığın tek bir tanımı vardır: ölümden sonra yaşamak. Diğer bir ifadeyle, yüzyıllar geçse de hâlâ konuşulmak, arkada bir iz bırakmak. Zaten insanlığın varoluşsal amacı da bu değil midir, iz bırakmak?\n\nTarih boyunca müziğin diğer bilim dallarıyla olan ilişkisine baktığımızda ünlü bilim insanlarının müzikle olan ilişkisini ve düşüncelerini ya da ünlü sanatçıların diğer bilim dallarıyla olan ilişkisini inceleyebiliyoruz.\n\nPisagor (MÖ 586), matematik, gök bilimi ve müzik konularında çalışmıştır, sayı ve armoni bağıntısından söz etmektedir. Evrendeki cisimlerin hareket ederken belirli aralıklarla ses çıkardığını söyler. Ona göre, ruhun temizlenmesinde müzik bir araçtır. Pisagor okulunun (Quadrivium) programına göre müzik; geometri, aritmetik ve astronomi ile aynı düzeyde kabul görmüştür. Değişik uzunluklara sahip bir tel ile değişik sesler elde edildiğini ortaya çıkartan Pisagor, bugün kullanılmakta olan müzikal dizinin temelini oluşturması açısından oldukça önemli adımlar atmıştır.\n\nKonfüçyüs (MÖ 551-478), duyguların dışa vurumunun seslerle mümkün olduğunu savunarak, belirli modların insanlar üzerine etkisini incelemiş, insanların tedavi edilmesinde müziğin önemli bir yeri olduğunu vurgulamıştır. Büyük filozof “Bütün sesler dimağdan çıkar. Müzik de onların farkları ve uygunlukları arasında bir geçittir. Müzik içten gelmekle sükûneti sağlar.” demiştir.\n\nPlaton (MÖ 428-348) ise, müziği etiğin bir parçası olarak kabul etmektedir. Platon, karışıklıktan kaçınır ve basitliği savunur. Karışıklığın düzensizlik ve depresyona yol açacağını ifade eder. Platon müziğin eğlenceden ibaret olmadığını, ruhani bir boyutunun olduğunu söylemiştir. Platon'a göre müzik, insan ruhunu sakinleştiren, dinginleştiren bir sanattır. Ona göre melodi; söz, makam ve ritim karışımıdır. Sözleri müziğin efendisi olarak tanımlar. Müzik eğitiminin insanı yücelttiğini ve düzeni sağladığını savunur.\n\nKant (1724-1804), ilk kez estetik yargı sorununu ortaya atan kişilerdendir. Ona göre müzik, ton duyumlarının zaman içindeki oyunudur. Kant, sanatı duyumların güzel oyunu olarak görür. “Hoşa giden şey duyuları doğrudan etkileyendir.” demiştir.\n\nJohann Wolfgang von Goethe'nin (1749-1832) bilinen en ünlü eseri, operaya da konu olan “Faust”tur. Müziği dinî (kutsal) ve din dışı (dünyevi) olmak üzere ikiye ayırır. Dünyevi müzik kutsal olanla karıştırılmamalı ve tamamen güler yüzlü olmalıdır. Goethe'ye göre müzik, insanları her zaman kilise müziği olarak ritüele, halk müziği olarak dansa yönlendirir.\n\nA. Schopenhauer'a (1788-1860) göre en genel anlamıyla müzik özden söz eder. Schopenhauer müziği sanat kategorisinde en üste koyar ve duygu sanatı olarak ele alır.\n\nBu tarihsel süreç incelendiğinde müziğin hem sanat hem de bir bilim dalı olduğu yadsınamaz bir gerçek olarak karşımıza çıkmaktadır. Müziğin diğer disiplinlerle olan bu yakın ilişkisi müziği sadece bir eğlence aracı olarak görenlere de güzel bir yanıt olsa gerek. Bu açıklamalardan sonra, kendimize, hem bir sanat dalı hem de bilim dalı olan müziğin, hayatımızın ne kadar içinde olduğunu sormamız gerekiyor. Tabii ki bir müzisyenin salt bir yeteneğe ihtiyacı vardır, fakat sizce yukarıda bahsetmiş olduğum bilim insanlarının müzikle ilgilenmeleri ve varoluşsal anlamda müziği çözümlemeleri için üstün yeteneklere ihtiyaçları var mıydı? Hepsi için üstün yetenekli müzisyenler mi demeliyiz? Tabii ki hayır. Onlar sadece fark ettiler. Müzikle ilgilenmek, müziği hayatlarına almak için yeteneğin zorunlu olmadığını fark ettiler. Bu sebeple müziği ya felsefelerine dâhil ettiler ya da matematiklerine. İhtiyacımız olan tek şey farkındalık. İşte bu farkındalıktan sonra eleştirel bir düşünme içerisine girmemiz gerektiğini düşünüyorum. Bu aşamada “sanat – yaratıcılık – yetenek” kalıbının yerini “sanat – yaratıcılık – bilim” kalıbı alabilir. Uğraştığımız bilim dalı ne olursa olsun yaratıcı düşünmelerle sanata ulaşabilir, en azından sanatın içine bir nebze dahi olsa adım atabiliriz. İster bilim insanı olsun, ister sanat insanı, onları yaşadığımız yüzyılda tanıyor olmamızın tek sebebi adım atmış olmalarıdır. Onların eserleri, besteleri, buluşları hâlâ güncel ve değerlidir.",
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
         "Yaratıcılığını besleyen herkes sanata yaklaşabilir.",
         "Sanat yeteneği doğuştan gelir, sonradan kazanılamaz.",
         "Sanatçı olmak için önce yetişkin olmak gerekir.",
         "Yalnızca özel yeteneği olanlar sanatla uğraşabilir."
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
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)?",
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
      "d": "Qoʻshningiz Aren Aydınga xat yozing: park yangilanishi haqidagi hislaringiz va qanday park istashingiz.",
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
      "d": "Mahalla raisiga (muxtor) rasmiy xat yozing: park loyihasi haqidagi fikringiz va qanday park istashingizni batafsil tushuntiring.",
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
      "d": "Forumga post yozing: «Atrof-muhitni asrash shaxslarning vazifasimi yoki davlatlarningmi?» Fikringizni dalil va misollar bilan asoslang.",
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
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
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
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
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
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
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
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
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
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
         "Müsaade ederseniz bugün biraz erken çıkacağım.",
         "Trafik yüzünden toplantıya geç kalmışım."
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
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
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
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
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
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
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
         "Eşine ebeveynlik konusunda tüm sorumluluğu devretmiş ve çocuklarıyla ilgilenmemektedir."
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
         "Şirketler mevzuatı beklemeden tamamen yeni sistemlere geçmelidir.",
         "Kullanılabilir teknolojilerle güvenlik önlemleri daha etkin uygulanabilir.",
         "Kurumlar yalnızca hazır yazılım çözümlerine yönelmek zorundadır."
        ],
        "a": 1,
        "e": "«Orta yolu teknoloji ile bulabiliriz… kullanılabilir teknolojilerle daha aktif hâle getirilebilir»: B."
       },
       {
        "q": "Aydınlatma metinleriyle ilgili hangi çıkarım yapılabilir?",
        "o": [
         "Bu metinleri yalnızca siber güvenlik uzmanları hazırlayabilir.",
         "Web araçları, mevzuata uygun metin hazırlamayı kolaylaştırabilir.",
         "Bu kurallara yalnızca büyük şirketlerin uyması zorunludur."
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
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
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
         "Yazarın yaşadığı ülkenin Yazarlar Birliği başkanı"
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
         "Fransız ve Rus roman gelenekleriyle",
         "Yunan, Latin ve İtalyan gelenekleriyle"
        ],
        "a": 0,
        "e": "Orhan Pamuk Gʻarb romanini fors, arab va turk hikoya anʼanalari bilan rivojlantirgan: A."
       }
      ],
      "audio": {
       "media": "2-mock",
       "from": 1508,
       "to": 2137.2,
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
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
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
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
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
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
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
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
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
         "iyilik ve kötülük tanrılarının varlığına ve gücüne inanılır.",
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
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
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
      "d": "Amakivachchangiz (kuzeningiz) Aren Aydınga mehmonxonada qolganingiz haqida xat yozing: nimalar yoqmadi va mehmonxona nimani yaxshilashi kerak.",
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
      "d": "Mehmonxonaning mijozlar bilan ishlash jamoasiga rasmiy xat yozing: noroziligingizni bildirib, takliflar bering.",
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
      "d": "Forumga post yozing: «Sayohatda mehmonxonada qolishni afzal koʻrasizmi yoki uy ijaraga olishnimi?» Fikringizni dalil va misollar bilan asoslang.",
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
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
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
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
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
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
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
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
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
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
         "Büyük şehirlerde yaşamanın hem avantajı hem de dezavantajı var tabii."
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
         "Akşam yemeklerini dışarıda yemek bazen çok pahalıya çıkıyor.",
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
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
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
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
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
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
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
         "Hidrojenin Titan’ın atmosferinde normalde hiç bulunmaması gerektiği bilindiği için",
         "Varsayılan canlıların hidrojen tüketip ölçülebilir bir azalmaya yol açacağı düşünüldüğü için",
         "Hidrojenin sıvı metanla birleşerek organik bileşikler oluşturduğu kanıtlandığı için"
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
         "Konuşmacı, Mimar Sinan’ın matematik dehası olduğunu kesin ve belgelenmiş bir bilgi olarak sunuyor.",
         "Konuşmacı, Sinan’ın matematik yetkinliğini çıkarımla savunuyor ama kesin bilgi olarak sunmuyor.",
         "Konuşmacı, Sinan’ın büyüklüğünü eserlerinin niteliğinden çok sayısıyla açıklamaya çalışıyor."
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
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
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
         "Uzmanlaşmış teknik beceri, disiplin ve iş verimliliğine odaklanma",
         "Esneklik, özerklik, iletişim ve iş birliği gibi dinamik yetkinlikler",
         "Standart sınav başarısı, ezber gücü ve akademik bilgi birikimi"
        ],
        "a": 1,
        "e": "Ijodkorlik, tanqidiy fikrlash, moslashuvchanlik, mustaqillik, muloqot, hamkorlik: B."
       },
       {
        "q": "Postmodernizmin eğitim felsefesi olarak eleştirilmesinin temel gerekçesi nedir?",
        "o": [
         "Öğrenci merkezli yaklaşımı öne çıkararak öğretmenin rolünü fazlasıyla sınırlaması",
         "Eğitimsel çıkarımlarının zayıf kalıp siyasal, sosyal ve ekonomik alanlara yönelmesi",
         "Evrensel bilgi anlayışını tamamen reddederek kültürel göreceliği mutlaklaştırması"
        ],
        "a": 1,
        "e": "«Eğitim felsefesi olmaktan çok siyasal, sosyal ve ekonomik alanlara yönelmesi nedeniyle çok eleştirilmiştir»: B."
       },
       {
        "q": "Postmodern eğitim anlayışında “görecelik” kavramının program tasarımına yansıması nasıl yorumlanabilir?",
        "o": [
         "Programın sabit ve herkese eşit biçimde uygulanan bir çerçeve içinde tutulması gerektiği",
         "Farklı kültürel değerleri ve bireysel gerçeklikleri programa yansıtan esnek bir yaklaşım",
         "Bilimsel bilginin programdaki ağırlığı artırılarak göreceliğin olabildiğince sınırlandırılması"
        ],
        "a": 1,
        "e": "Dasturlarda koʻp qirralilik va koʻp madaniyatlilik, nisbiylik va individuallik — moslashuvchan yondashuv: B."
       }
      ],
      "audio": {
       "media": "3-mock",
       "from": 1337.7,
       "to": 1726.8,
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
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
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
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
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
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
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
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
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
         "Duyguların karar alma sürecini her zaman olumsuz yönde etkilediği düşüncesini",
         "Entelektüel kapasitenin tek başına iyi karar için yeterli olduğu varsayımını",
         "Amigdalanın uzun vadeli planlamada tek başına belirleyici rol oynadığı görüşünü",
         "Farkındalık egzersizlerinin beyin hasarını tamamen telafi edebildiği iddiasını"
        ],
        "a": 1,
        "e": "Bemorlarning zakovati joyida (testlarda normal ball), lekin oddiy qaror ham qabul qila olmagan — demak, aql oʻzi yetarli emas: B. A ham yaqin, lekin «en doğrudan» — B."
       },
       {
        "q": "Metne göre ‘zamansal indirim’ eğilimi modern insanda neden sorun yaratmaktadır?",
        "o": [
         "Bu eğilim, zamanla beynin ödül merkezlerinin tamamen işlevsiz kalmasına yol açar.",
         "Atalardan kalan bu mekanizma, uzun vadeli hedefler isteyen günümüz yaşamıyla çelişir.",
         "Anlık ödüller prefrontal korteksin kalıcı olarak hasar görmesine neden olmaktadır.",
         "Bu eğilim yalnızca finansal kararlarda etkili olup diğer alanlarda gözlemlenmez."
        ],
        "a": 1,
        "e": "«Evrimsel açıdan avantajlı olan bu eğilim, modern yaşamın … uzun vadeli planlama anlayışıyla … çelişmektedir» — B."
       },
       {
        "q": "Kahneman’ın Sistem 1 ve Sistem 2 ayrımı hakkında metinden çıkarılabilecek en doğru yargı hangisidir?",
        "o": [
         "Her iki sistem de tamamen bağımsız çalışır ve birbirini hiçbir koşulda etkilemez.",
         "Sistem 2, insanı her zaman Sistem 1’den daha iyi kararlara ulaştırır.",
         "Bu çerçeve karar almayı anlamada yararlı olmakla birlikte gerçekliği tam olarak yansıtmaz.",
         "Kahneman’ın modeli nörobilimciler tarafından tamamen ve kesin olarak geçersiz kabul edilmektedir."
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
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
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
         "Eğitimde dijital dönüşüm; kanıt, veri, öğretmen özerkliği ve eşitlik boyutları olan çok katmanlı bir zorluktur.",
         "Kovid-19 salgını, teknolojinin eğitime entegrasyonunun hiçbir koşulda başarılı olamayacağını kanıtlamıştır.",
         "Yapay zekâ destekli platformlar, öğretmenin sınıftaki rolünü tamamen gereksiz kılacak kadar etkilidir."
        ],
        "a": 1,
        "e": "Matn kanit (A), tenglik (B), maʼlumotlar (C), oʻqituvchi avtonomiyasi (D) va qadriyatlar (E) haqida — koʻp qatlamli muammo: B."
       },
       {
        "q": "Yazar metnin tamamında aşağıdakilerden hangisini savunmaktadır?",
        "o": [
         "Edtech şirketlerinin araştırmaları bağımsız çalışmalarla örtüştüğünden politika yapımında esas alınabilir.",
         "Dijital araçlar amaç değil araç olarak görülüp eşitlik vizyonuyla birleşirse eğitime değer katabilir.",
         "Uzaktan öğrenme altyapısı güçlendirildiğinde dijital uçurum herhangi bir müdahaleye gerek kalmadan kapanacaktır.",
         "Öğrenci verilerinin toplanması pedagojik açıdan yararlı olduğundan normatif sorular ikincil planda kalmalıdır."
        ],
        "a": 1,
        "e": "«Dijital araçlar amaç hâline geldiğinde en büyük zararı…», texnologiya — qadriyatlarni amalga oshiruvchi vosita (E) — B."
       },
       {
        "q": "Metnin tamamından hareketle hangi çıkarım en güçlü biçimde desteklenmektedir?",
        "o": [
         "Dijital dönüşümün başarısı teknolojinin niteliğine bağlıdır; değer tercihlerinin belirleyiciliği ise oldukça sınırlı kalmaktadır.",
         "Etkinlik, veri, öğretmen özerkliği ve eşitlik birbirine bağlıdır; dönüşümün yönünü teknik kapasite değil, değer tercihleri belirler.",
         "Meta-analitik çalışmaların edtech etkisini sınırlı bulması, dijital araçların hiçbir koşulda etkili olamayacağı anlamına gelir.",
         "Öğretmenlerin edtech şirketlerinin ticari araştırmalarına eleştirel yaklaşması, mesleki gelişimlerini olumsuz etkilemektedir."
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
      "d": "Amakivachchangiz (kuzeningiz) Aren Aydınga kasalxonadagi tajribangiz haqida xat yozing: nimalar yoqmadi va kasalxona nimani yaxshilashi kerak.",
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
      "d": "Kasalxonaning bemorlar bilan ishlash jamoasiga rasmiy xat yozing: noroziligingizni bildirib, takliflar bering.",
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
      "d": "Forumga post yozing: «Sogʻligʻingiz bilan bogʻliq muammolarda davlat kasalxonasini afzal koʻrasizmi yoki xususiy klinikanimi?» Fikringizni dalil va misollar bilan asoslang.",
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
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
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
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
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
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
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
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
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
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
         "Bu konuşmayı yarın da yapabiliriz, hiç acele etmene gerek yok.",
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
         "Sürpriz yapmak istedim ama düşüncesizce davrandığımı sonra anladım.",
         "Ziyaretleri önceden planlamak bence her zaman daha iyi bir fikirdir.",
         "O gün sizi görmek çok güzeldi, bundan sonra hep birlikte gelelim."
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
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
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
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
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
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "h": "1-suhbat · Işık hızı",
        "q": "Konuşmacı ışık hızını aşmanın fiziksel olarak neden imkânsız olduğunu açıklarken hangi argümanı kullanmaktadır?",
        "o": [
         "Işık hızına ulaşıldığında zamanın tamamen durduğunu ve ilerlemenin olanaksız hâle geldiğini",
         "Hız arttıkça kütlenin büyüdüğünü ve ışık hızında sonsuza ulaşan kütlenin hareketi imkânsız kıldığını",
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
         "Arkadaşlarına güvenmediği için sorunu tek başına, kimseye söylemeden çözmeye çalıştığını",
         "Geleneği bozmamak ve misafirperverliğini korumak için zorluğunu gizlemeyi seçtiğini",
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
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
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
         "Kimyasal müdahalelerin çevreye ve ekosisteme verdiği zarardan kaçınma isteği",
         "Virüslerin hedef türler dışındaki hiçbir canlıya ve bitkiye zarar vermemesi"
        ],
        "a": 1,
        "e": "Hamma misollarda maqsad — kimyoviy dorilarning atrof-muhit va tabiatga zararidan qochish: B."
       },
       {
        "q": "Metnin bütünü değerlendirildiğinde virüslerin insan hayatındaki rolüne ilişkin en kapsamlı yargı hangisidir?",
        "o": [
         "Virüsler yalnızca hastalık etkeni olduklarından kontrolsüz kullanımları ciddi riskler doğurur.",
         "Doğru koşullarda yönetilen virüsler ekolojik sorunlara çözüm üreten biyolojik araçlara dönüşebilir.",
         "Virüslerin yararlı amaçlarla kullanımı, kimyasal yöntemlerin önüne geçecek bir düzeye çoktan ulaşmıştır."
        ],
        "a": 1,
        "e": "Viruslar toʻgʻri boshqarilsa, ekologik muammolarga yechim boʻladigan biologik vositaga aylanadi: B."
       }
      ],
      "audio": {
       "media": "4-mock",
       "from": 1664.6,
       "to": 2011.5,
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
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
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
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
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
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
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
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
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
         "Bağırsak, beyin gibi bilinçli düşünce ve karar alma süreçlerini tek başına yönetmektedir.",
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
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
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
         "Eşitsizlik; servet yoğunlaşması, fırsat uçurumu, vergi arbitrajı ve teknolojinin etkisiyle demokrasiyi tehdit eden yapısal bir sorundur ve güç dengeleri ele alınmalıdır.",
         "İskandinav modelleri evrensel olarak uygulanabilir olduğundan, tüm ülkeler bu modeli benimsediğinde eşitsizlik sorunu kısa sürede çözüme kavuşacaktır.",
         "Teknolojik ilerleme ekonomik fırsatları giderek demokratikleştirdiğinden, eşitsizlik sorunu uzun vadede herhangi bir müdahale olmadan kendiliğinden azalacaktır."
        ],
        "a": 1,
        "e": "Matn har xatboshida boshqa jihatni koʻrsatadi va xulosa — kuch muvozanatini bevosita hal qilish: B."
       },
       {
        "q": "Yazar, ekonomik eşitsizlikle mücadele konusunda metnin tamamında aşağıdakilerden hangisini savunmaktadır?",
        "o": [
         "Ekonomik büyüme sağlandığında eşitsizlik zamanla kendiliğinden azalacağından, yapısal ve kurumsal müdahalelere hiç gerek kalmayacaktır.",
         "Vergi politikası yalnızca teknik bir kalibrasyon meselesi olduğundan, siyasi müzakereye gerek duyulmadan uzmanlarca belirlenmelidir.",
         "Eşitsizliği azaltmak için piyasa çıktıları değil, sistemdeki güç asimetrileri, kurumsal çerçeve ve yapısal engeller doğrudan ele alınmalıdır.",
         "Dijital araçların fırsatları demokratikleştirmesi eşitsizlik sorununu büyük ölçüde çözdüğünden yapısal dönüşüm öncelikleri yeniden değerlendirilmelidir."
        ],
        "a": 2,
        "e": "E xatboshining oxirgi gapi: bozor natijalari emas, tizimdagi kuch nosimmetrikligi bilan ishlash kerak — C."
       },
       {
        "q": "Metnin tamamından hareketle aşağıdaki çıkarımların hangisi en güçlü biçimde desteklenmektedir?",
        "o": [
         "Eşitsizlik; servet birikimi, fırsat engellerinin kuşaktan kuşağa aktarımı, vergi arbitrajı ve teknolojinin çifte etkisiyle bağlı bir sorun ağıdır ve tek bir politika aracını aşar.",
         "Liyakat sistemi gerçek anlamda işlediğinden, kuşaklar arası hareketlilikteki sınırlılıklar büyük ölçüde bireysel çabadaki farklılıklarla açıklanabilir.",
         "Küresel asgari kurumlar vergisi hayata geçirildiğinde, ekonomik eşitsizliğin temel dinamikleri büyük ölçüde ve kısa sürede giderilecektir.",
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
      "d": "Amakivachchangiz (kuzeningiz) Aren Aydınga avtobusdagi safaringiz haqida xat yozing: nimalar yoqmadi va firma nimani yaxshilashi kerak.",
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
      "d": "Firmaning mijozlar bilan ishlash jamoasiga rasmiy xat yozing: noroziligingizni bildirib, takliflar bering.",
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
      "d": "Forumga post yozing: «Shaharlararo safarda avtobusni afzal koʻrasizmi yoki poyezdni?» Fikringizni dalil va misollar bilan asoslang.",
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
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
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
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
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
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
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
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
  },
  {
   "id": "b5",
   "tr": "5. Bilet",
   "uz": "5-bilet · Taʼlim",
   "l": {
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Dersler bu dönem çok zor geçti.",
         "Hocamız çok anlayışlı ve sabırlıdır.",
         "Pazartesi ve çarşamba sabahları."
        ],
        "a": 2,
        "e": "Savol: «Dersler bu dönem hangi günler yapılıyor?» (bu semestr darslar qaysi kunlari?) — kunlar aytilgan javob: C.",
        "audio": {
         "cast": {
          "Ayşe": "f"
         },
         "lines": [
          [
           "Ayşe",
           "Dersler bu dönem hangi günler yapılıyor?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Kurs ücreti bütçemi aşıyordu.",
         "Kursa yarın yazılacağım.",
         "Kurs merkezi şehrin tam ortasında."
        ],
        "a": 0,
        "e": "Savol: «Neden kursa yazılmaktan vazgeçtin?» (nega kursga yozilishdan voz kechding?) — sabab: kurs narxi byudjetdan oshib ketgan: A.",
        "audio": {
         "cast": {
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Neden kursa yazılmaktan vazgeçtin?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Danışmanım çok yardımcı oldu.",
         "Ayın sonuna kadar vaktim var.",
         "Tezimin konusu yapay zekâ."
        ],
        "a": 1,
        "e": "Savol: «Tezini ne zaman teslim etmen gerekiyor?» (dissertatsiyani qachon topshirishing kerak?) — muddat: oy oxirigacha: B.",
        "audio": {
         "cast": {
          "Oya": "f"
         },
         "lines": [
          [
           "Oya",
           "Tezini ne zaman teslim etmen gerekiyor?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Kitapları okulun kütüphanesinden ödünç aldım.",
         "Kitaplar biraz pahalıydı ama hepsini aldım.",
         "Her gece yatmadan önce iki saat okudum."
        ],
        "a": 2,
        "e": "Savol: «Bu kadar kitabı bir haftada nasıl bitirdin?» (shuncha kitobni bir haftada qanday tugatding?) — usul: har kecha ikki soat oʻqiganman: C. A kitob qayerdan olinganini aytadi.",
        "audio": {
         "cast": {
          "Cem": "m"
         },
         "lines": [
          [
           "Cem",
           "Bu kadar kitabı bir haftada nasıl bitirdin?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Sınıfın en yüksek notunu ben aldım.",
         "Öğretmenim yarın izinli, ders yapılmayacak.",
         "Teşekkür ederim, ben de seni tebrik ederim."
        ],
        "a": 0,
        "e": "Savol: «Öğretmenin seni neden tebrik etti?» (oʻqituvching seni nega tabrikladi?) — sabab: sinfda eng yuqori bahoni olganman: A.",
        "audio": {
         "cast": {
          "Ece": "f"
         },
         "lines": [
          [
           "Ece",
           "Öğretmenin seni neden tebrik etti?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Derslere her gün internetten bağlanıp katılıyorum.",
         "Başta zorlandım ama artık evden çalışmak hoşuma gidiyor.",
         "Bilgisayarım yeni değil ama hızlı çalışıyor."
        ],
        "a": 1,
        "e": "Savol: «Çevrim içi derslere alışabildin mi?» (onlayn darslarga koʻnika oldingmi?) — B: avval qiynaldim, endi yoqyapti. A savolni takrorlaydi, javob emas.",
        "audio": {
         "cast": {
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Çevrim içi derslere alışabildin mi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Yeni dil kursu yarın başlıyor.",
         "O dili on yaşında, okulda öğrenmeye başladım.",
         "Başta zorlandım ama zamanla dilim çözüldü."
        ],
        "a": 2,
        "e": "Savol: «Yeni bir dil öğrenmek senin için zor oldu mu?» (yangi til oʻrganish senga qiyin boʻldimi?) — «dilim çözüldü» — tilim chiqdi, gapira boshladim: C.",
        "audio": {
         "cast": {
          "Gül": "f"
         },
         "lines": [
          [
           "Gül",
           "Yeni bir dil öğrenmek senin için zor oldu mu?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Burs başvuruları dün akşam saat beşte sona erdi.",
         "Bir yıl boyunca gece gündüz demeden çalıştım.",
         "Bu bursla gelecek yıl yurt dışına gideceğim."
        ],
        "a": 1,
        "e": "Savol: «Bu bursu kazanmak için ne kadar çalıştın?» (bu grantni yutish uchun qancha ishlading?) — «gece gündüz demeden» — kechayu kunduz: B.",
        "audio": {
         "cast": {
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "Bu bursu kazanmak için ne kadar çalıştın?"
          ]
         ]
        }
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B1",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "audio": {
       "cast": {
        "Sunucu": "f"
       },
       "lines": [
        [
         "Sunucu",
         "Değerli dinleyiciler, bugünkü programımızda ömür boyu öğrenme kavramını konuşacağız."
        ],
        [
         "Sunucu",
         "Eskiden insanlar okulda öğrendikleriyle bütün meslek hayatlarını geçirebiliyordu; bugün ise bilgi çok hızlı eskiyor."
        ],
        [
         "Sunucu",
         "Yapılan bir araştırmaya göre çalışanların yarısından fazlası, son beş yılda işinde yeni bir beceri öğrenmek zorunda kalmış."
        ],
        [
         "Sunucu",
         "Ömür boyu öğrenme yalnızca diploma almak demek değildir; bir müzik aleti çalmayı ya da yeni bir yemek tarifini öğrenmek de bu sürecin bir parçasıdır."
        ],
        [
         "Sunucu",
         "Uzmanlar, yetişkinlerin en iyi kısa ve düzenli çalışmalarla öğrendiğini söylüyor. Günde yirmi dakikalık çalışma, haftada bir kez yapılan üç saatlik çalışmadan daha verimli olabiliyor."
        ],
        [
         "Sunucu",
         "Belediyemizin halk eğitim merkezinde bu yıl kırktan fazla ücretsiz kurs açıldı."
        ],
        [
         "Sunucu",
         "Kurslara on sekiz yaşını doldurmuş herkes katılabiliyor; üst yaş sınırı yok. Geçen yılın en yaşlı katılımcısı, bilgisayar kursunu başarıyla tamamlayan yetmiş sekiz yaşında emekli bir öğretmendi."
        ],
        [
         "Sunucu",
         "Kayıtlar merkezin internet sitesinden yapılıyor; internet kullanamayanlar ise merkeze gelerek de kayıt olabilir."
        ],
        [
         "Sunucu",
         "Unutmayın, öğrenmenin yaşı yoktur. Bir sonraki programda görüşmek üzere!"
        ]
       ]
      },
      "qs": [
       {
        "q": "Konuşmacıya göre günümüzde okulda öğrenilen bilgiler bütün meslek hayatı için yeterlidir.",
        "a": 1,
        "e": "Yanlış: «eskiden» shunday edi, «bugün ise bilgi çok hızlı eskiyor» — bilim tez eskiradi."
       },
       {
        "q": "Araştırmaya göre çalışanların yarısından fazlası son beş yılda yeni bir beceri öğrenmiştir.",
        "a": 0,
        "e": "Doğru: «çalışanların yarısından fazlası, son beş yılda … yeni bir beceri öğrenmek zorunda kalmış»."
       },
       {
        "q": "Konuşmacı, müzik aleti çalmak gibi hobileri ömür boyu öğrenmenin dışında tutmaktadır.",
        "a": 1,
        "e": "Yanlış: musiqa asbobi chalish ham «bu sürecin bir parçasıdır» — shu jarayonning bir qismi."
       },
       {
        "q": "Uzmanlara göre kısa ve düzenli çalışmalar, uzun ve seyrek çalışmalardan daha verimli olabilir.",
        "a": 0,
        "e": "Doğru: kuniga 20 daqiqa haftada bir marta 3 soatdan samaraliroq boʻlishi mumkin."
       },
       {
        "q": "Halk eğitim merkezinde bu yıl açılan ücretsiz kursların sayısı kırkı geçmiştir.",
        "a": 0,
        "e": "Doğru: «kırktan fazla ücretsiz kurs açıldı»."
       },
       {
        "q": "Kurslara kayıtlar yalnızca internet üzerinden yapılmaktadır.",
        "a": 1,
        "e": "Yanlış: internetdan foydalana olmaydiganlar markazga kelib ham yozilishi mumkin."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
      "o": [
       "Hatalardan öğrenmenin değeri",
       "Teknolojinin öğrenmeye getirdiği dikkat sorunu",
       "Akranlarla birlikte öğrenmenin gücü",
       "Öğretmenin rol model olması",
       "Ezberci eğitimin sınırları",
       "Uzaktan eğitimin maliyet avantajı"
      ],
      "audio": {
       "cast": {
        "Selma": "f",
        "Burak": "m",
        "Leyla": "f",
        "Emre": "m"
       },
       "lines": [
        [
         "Selma",
         "Üniversitede en zor dersim istatistikti. Hocanın anlattıklarını derste anlamıyordum, ama sınavdan önce dört arkadaşla bir çalışma grubu kurduk. Her birimiz bir konuyu üstlenip diğerlerine anlattı. Bir konuyu başkasına anlatmaya çalışırken kendi eksiklerimi de fark ettim. Dönem sonunda hepimiz dersi geçtik; tek başıma çalışsaydım bunu başarabileceğimi sanmıyorum."
        ],
        [
         "Burak",
         "Lisede tarih derslerinde yüzlerce tarihi ve ismi ezberlerdik. Sınavda iyi not alıyordum, ama birkaç hafta sonra hiçbirini hatırlamıyordum. Olayların nedenlerini, birbiriyle bağlantısını hiç tartışmadık. Bugün tarihi seviyorsam, bunu okul dışında okuduğum kitaplara borçluyum. Bence yalnızca hatırlamaya dayalı bir sistem, öğrenciyi düşünmekten alıkoyuyor."
        ],
        [
         "Leyla",
         "Bir yazılım şirketinde stajyer olarak çalışırken yazdığım bir kod yüzünden sistem birkaç saat çöktü. Utancımdan yerin dibine girdim. Ama yöneticim beni azarlamak yerine hatanın nedenini birlikte bulmamızı istedi. O gün öğrendiğim şeyi hiçbir kitaptan öğrenemezdim. Artık bir hata yaptığımda onu saklamıyorum; ondan ne çıkarabileceğime bakıyorum."
        ],
        [
         "Emre",
         "Ders çalışırken telefonumu hep yanımda tutardım. Bir bildirim geldiğinde bir saniye bakayım diyordum, sonra yarım saat geçiyordu. Bir gün çalışma süremi ölçtüm: üç saatlik çalışmanın ancak bir saati gerçekten verimliydi. Şimdi telefonu başka bir odada bırakıyorum. Teknoloji harika bir araç, ama dikkatimizi çalmasına izin vermemeliyiz."
        ]
       ]
      },
      "qs": [
       {
        "q": "1. konuşmacı (Selma)",
        "a": 2,
        "e": "Selma toʻrt doʻsti bilan guruh boʻlib oʻqigan, mavzuni boshqalarga tushuntirib oʻz kamchiligini topgan: C — tengdoshlar bilan oʻrganish."
       },
       {
        "q": "2. konuşmacı (Burak)",
        "a": 4,
        "e": "Burak sanalar va ismlarni yodlagan, lekin tez unutgan; sabablar muhokama qilinmagan: E — yodlashga asoslangan taʼlimning chegarasi."
       },
       {
        "q": "3. konuşmacı (Leyla)",
        "a": 0,
        "e": "Leyla xato kod yozgan, rahbari esa xatoning sababini birga topishni soʻragan: A — xatolardan oʻrganish."
       },
       {
        "q": "4. konuşmacı (Emre)",
        "a": 1,
        "e": "Emre telefon bildirishnomalari diqqatini bolgani, uch soatning faqat bir soati samarali boʻlganini aytadi: B. Ortiqcha: D va F."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
      "map": {
       "w": 370,
       "h": 200,
       "gate": {
        "t": "Ana Giriş",
        "x": 147,
        "y": 182,
        "w": 76,
        "h": 16
       },
       "paths": [
        [
         185,
         182,
         185,
         40
        ],
        [
         40,
         110,
         330,
         110
        ]
       ],
       "named": [
        {
         "t": "Rektörlük",
         "x": 140,
         "y": 6,
         "w": 90,
         "h": 30,
         "fs": 8
        }
       ],
       "marks": [
        {
         "t": "Fıskiye",
         "x": 185,
         "y": 110,
         "r": 13
        }
       ],
       "boxes": [
        {
         "l": "A",
         "x": 20,
         "y": 24,
         "w": 90,
         "h": 52
        },
        {
         "l": "B",
         "x": 20,
         "y": 124,
         "w": 90,
         "h": 48
        },
        {
         "l": "C",
         "x": 260,
         "y": 24,
         "w": 90,
         "h": 52
        },
        {
         "l": "D",
         "x": 260,
         "y": 124,
         "w": 90,
         "h": 48
        },
        {
         "l": "E",
         "x": 118,
         "y": 52,
         "w": 50,
         "h": 40
        },
        {
         "l": "F",
         "x": 202,
         "y": 52,
         "w": 50,
         "h": 40
        },
        {
         "l": "G",
         "x": 118,
         "y": 128,
         "w": 50,
         "h": 40
        },
        {
         "l": "H",
         "x": 202,
         "y": 128,
         "w": 50,
         "h": 40
        }
       ],
       "img": {
        "src": "img/mock/b5-kroki.jpg",
        "w": 1000,
        "h": 562,
        "alt": "Kroki: Ana Giriş, Ana Yol, Kampüs Yolu, Fıskiye, Rektörlük; A–H harfli binalar"
       }
      },
      "audio": {
       "cast": {
        "Rehber": "f"
       },
       "lines": [
        [
         "Rehber",
         "Kampüsümüze hoş geldiniz! Şu anda ana girişteyiz. Karşınızda, yolun sonunda gördüğünüz bina rektörlük; kampüsün tam ortasında da bir fıskiye var."
        ],
        [
         "Rehber",
         "Ana girişten girer girmez sağınızdaki küçük bina kafeterya. Derse yetişmeye çalışırken kahvenizi buradan alabilirsiniz."
        ],
        [
         "Rehber",
         "Fıskiyeye doğru yürürken solunuzda, fıskiyeye varmadan önceki küçük bina ise kütüphanemiz. Sınav dönemlerinde gece yarısına kadar açık."
        ],
        [
         "Rehber",
         "Fıskiyeye geldiğinizde sola dönüp yolun sonuna kadar yürürseniz, yolun sağ tarafında spor salonunu görürsünüz."
        ],
        [
         "Rehber",
         "Fıskiyeden sağa dönüp yolun sonuna kadar giderseniz, yolun sağında kalan büyük bina yemekhanemiz. Öğle yemeği on ikiden ikiye kadar veriliyor."
        ],
        [
         "Rehber",
         "Son olarak, fıskiyeyi geçip rektörlüğe doğru ilerlerken hemen sağınızdaki küçük bina bilgisayar laboratuvarı. Öğrenci kartınızla girebilirsiniz."
        ]
       ]
      },
      "qs": [
       {
        "q": "Kütüphane",
        "a": 6,
        "e": "«Fıskiyeye doğru yürürken solunuzda, fıskiyeye varmadan önceki küçük bina» — kirishdan shimolga yurganda chapda, favvoradan oldin: G."
       },
       {
        "q": "Spor salonu",
        "a": 0,
        "e": "Favvoradan chapga (gʻarbga) burilib yoʻl oxirigacha — yoʻlning oʻng tomoni (shimol): A."
       },
       {
        "q": "Yemekhane",
        "a": 3,
        "e": "Favvoradan oʻngga (sharqqa) burilib yoʻl oxirigacha — yoʻlning oʻng tomonidagi katta bino (janub): D."
       },
       {
        "q": "Bilgisayar laboratuvarı",
        "a": 5,
        "e": "Favvorani oʻtib rektoratga qarab yurganda darhol oʻngdagi kichik bino: F."
       },
       {
        "q": "Kafeterya",
        "a": 7,
        "e": "«Ana girişten girer girmez sağınızdaki küçük bina» — kirgan zahoti oʻngda: H. Ortiqcha: B, C, E."
       }
      ]
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Oya Hanım’ın yüksek lisans için kendi ülkesindeki bir üniversiteyi seçmesinin temel nedeni nedir?",
        "o": [
         "Yurt dışındaki üniversitelerin ücretleri çok yüksek olduğu için",
         "Araştırmasının verilerini yerinde toplaması gerektiği için",
         "Ailesinden uzakta yaşamak istemediği için"
        ],
        "a": 1,
        "e": "Oya tadqiqot maʼlumotlarini qishloq maktablaridan oʻzi yigʻishi kerak: «yurt dışında olsaydım sahaya düzenli gidemezdim»: B.",
        "h": "1-suhbat · Grant suhbati",
        "audio": {
         "cast": {
          "Mehmet Bey": "m",
          "Oya": "f"
         },
         "lines": [
          [
           "Mehmet Bey",
           "Oya Hanım, başvurunuzda yüksek lisans için yurt dışını değil, kendi ülkenizdeki bir üniversiteyi seçtiğinizi yazmışsınız. Biraz açar mısınız?"
          ],
          [
           "Oya",
           "Tabii. Araştırma konum, bölgemizdeki küçük köy okullarında dijital eğitim. Verileri bizzat bu okullardan toplamam gerekiyor; yurt dışında olsaydım sahaya düzenli gidemezdim."
          ],
          [
           "Mehmet Bey",
           "Peki, burs kazanırsanız mezuniyetten sonra ne yapmayı planlıyorsunuz?"
          ],
          [
           "Oya",
           "Açıkçası akademide kalmaktan çok uygulamaya dönük çalışmak istiyorum. Okullarla birlikte öğretmenlere yönelik bir eğitim programı hazırlamayı hedefliyorum."
          ],
          [
           "Mehmet Bey",
           "Komitemiz, bursiyerlerden iki yıl boyunca her dönem bir ilerleme raporu bekliyor. Bu sizin için sorun olur mu?"
          ],
          [
           "Oya",
           "Hiç olmaz, hatta düzenli geri bildirim almak işime yarar."
          ]
         ]
        }
       },
       {
        "q": "Oya Hanım’ın mezuniyet sonrası planı hakkında hangisi doğrudur?",
        "o": [
         "Akademide kalıp üniversitede öğretim üyesi olmak istiyor.",
         "Kendi özel okulunu açıp orada müdür olmayı düşünüyor.",
         "Öğretmenler için uygulamaya dönük bir program hazırlamak istiyor."
        ],
        "a": 2,
        "e": "«Akademide kalmaktan çok uygulamaya dönük… öğretmenlere yönelik bir eğitim programı hazırlamayı hedefliyorum»: C."
       },
       {
        "q": "Öğretmen veliyi asıl hangi konu için çağırmıştır?",
        "o": [
         "Öğrencinin matematik notlarının düşmesi",
         "Öğrencinin davranışlarındaki değişiklik",
         "Öğrencinin okula sık sık geç kalması"
        ],
        "a": 1,
        "e": "Oʻqituvchi baholar pasayganini aytadi, lekin «sizi asıl bunun için çağırmadım» — Deniz jim boʻlib qolgan, doʻstlaridan uzoqlashgan: B.",
        "h": "2-suhbat · Ota-ona yigʻilishi",
        "audio": {
         "cast": {
          "Cem": "m",
          "Ayşe": "f"
         },
         "lines": [
          [
           "Cem",
           "Ayşe Hanım, Deniz’in matematik notları son dönemde biraz düştü, ama sizi asıl bunun için çağırmadım."
          ],
          [
           "Ayşe",
           "Öyle mi? Ben de notlar yüzünden diye endişelenmiştim."
          ],
          [
           "Cem",
           "Hayır. Deniz derste çok sessizleşti; eskiden en çok soru soran öğrencilerimden biriydi. Teneffüslerde de arkadaşlarıyla pek vakit geçirmiyor."
          ],
          [
           "Ayşe",
           "Haklısınız, evde de daha içine kapanık. Geçen ay taşındık; belki eski mahallesini ve arkadaşlarını özlüyordur."
          ],
          [
           "Cem",
           "Bu çok olası. Okulumuzun rehberlik öğretmeniyle bir görüşme ayarlayalım. Ayrıca Deniz’i bilim kulübüne davet edebilirim; orada ilgi alanı ortak öğrencilerle tanışır."
          ],
          [
           "Ayşe",
           "Çok iyi olur. Ben de evde onunla daha çok konuşmaya çalışacağım."
          ]
         ]
        }
       },
       {
        "q": "Öğretmenin önerilerinden biri hangisidir?",
        "o": [
         "Öğrenciyi okuldaki bir kulübe katılmaya teşvik etmek",
         "Öğrenciyi başka bir şubeye ve öğretmene aldırmak",
         "Öğrenciye her hafta özel matematik dersi aldırmak"
        ],
        "a": 0,
        "e": "Oʻqituvchi psixolog bilan uchrashuv va «bilim kulübü»ga taklif qilishni taklif qiladi: A."
       },
       {
        "q": "Tolga Bey’e göre platformda kurs tamamlama oranının yüksek olmasının nedeni nedir?",
        "o": [
         "Kursların tamamen ücretsiz ve sertifikalı olması",
         "Öğrencilerin küçük gruplarda mentorlarca takip edilmesi",
         "Videoların uzun, ayrıntılı ve eğlenceli olması"
        ],
        "a": 1,
        "e": "«Öğrencileri küçük gruplara ayırıp her gruba bir mentor atayarak başardık»: B. Videolar esa qisqa (10 daqiqagacha).",
        "h": "3-suhbat · Onlayn taʼlim platformasi",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Tolga": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Tolga Bey, kurduğunuz çevrim içi eğitim platformu kısa sürede yüz bin kullanıcıya ulaştı. Sizce başarının sırrı ne?"
          ],
          [
           "Tolga",
           "Videolarımızı kısa tutuyoruz; hiçbir ders on dakikayı geçmiyor. Ama asıl fark, her videonun sonunda öğrencinin hemen uygulayabileceği küçük bir görev olması."
          ],
          [
           "Sunucu",
           "Eleştirmenler, çevrim içi kurslarda tamamlama oranının çok düşük olduğunu söylüyor. Sizin platformunuzda durum nasıl?"
          ],
          [
           "Tolga",
           "Sektör ortalaması yüzde on civarında; bizde bu oran yüzde otuz beşe çıktı. Bunu, öğrencileri küçük gruplara ayırıp her gruba bir mentor atayarak başardık. İnsan, birinin onu takip ettiğini bilince yarı yolda bırakmıyor."
          ],
          [
           "Sunucu",
           "Önümüzdeki dönem için planlarınız neler?"
          ],
          [
           "Tolga",
           "Kırsal bölgelerde internet bağlantısı hâlâ zayıf. Bu yüzden derslerin indirilip çevrim dışı izlenebileceği bir sürüm hazırlıyoruz."
          ]
         ]
        }
       },
       {
        "q": "Platformun yeni sürümü hangi soruna çözüm getirmeyi amaçlamaktadır?",
        "o": [
         "Videoların çok kısa ve yüzeysel kalması",
         "Mentor sayısının öğrenci sayısına yetmemesi",
         "Kırsal bölgelerdeki zayıf internet bağlantısı"
        ],
        "a": 2,
        "e": "«Kırsal bölgelerde internet bağlantısı hâlâ zayıf… çevrim dışı izlenebileceği bir sürüm»: C."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "audio": {
       "cast": {
        "Elif Hoca": "f"
       },
       "lines": [
        [
         "Elif Hoca",
         "Bugünkü dersimizde belleğin işleyişine dair en eski ve en çok tekrarlanan deneylerden birini ele alacağız."
        ],
        [
         "Elif Hoca",
         "On dokuzuncu yüzyılın sonunda Alman psikolog Hermann Ebbinghaus, anlamsız hecelerden oluşan listeleri ezberleyerek kendi belleğini sınadı. Anlamsız heceler seçmesinin nedeni, önceki bilgilerin ve çağrışımların sonuçları etkilemesini önlemekti."
        ],
        [
         "Elif Hoca",
         "Ebbinghaus, öğrendiklerinin önemli bir kısmını ilk saatler içinde unuttuğunu, sonrasında ise unutmanın giderek yavaşladığını gördü. Bu bulgu bugün unutma eğrisi olarak bilinir: eğri başta keskin biçimde düşer, ardından yataylaşır."
        ],
        [
         "Elif Hoca",
         "Ancak asıl önemli bulgu, bilginin her tekrar edilişinde eğrinin daha yavaş düşmesiydi. Başka bir deyişle, doğru zamanda yapılan her tekrar bir sonraki unutmayı geciktirir."
        ],
        [
         "Elif Hoca",
         "Aralıklı tekrar adı verilen yöntem bu ilkeye dayanır: bilgi pekiştikçe tekrarlar arasındaki süre uzatılır; örneğin bir gün, üç gün, bir hafta, bir ay."
        ],
        [
         "Elif Hoca",
         "Araştırmalar, aynı toplam süre harcandığında, sınavdan önceki geceye yığılan çalışmanın aralıklı çalışmaya göre çok daha hızlı unutulduğunu göstermektedir."
        ],
        [
         "Elif Hoca",
         "Öğrencilerin yığarak çalışmayı yine de tercih etmesinin bir nedeni, bu yöntemin kısa vadede yarattığı akıcılık yanılsamasıdır: bilgi o an tanıdık geldiği için öğrenilmiş sanılır."
        ],
        [
         "Elif Hoca",
         "Bir diğer etkili teknik ise kendini sınamadır. Notları yeniden okumak yerine bilgiyi hafızadan çağırmaya çalışmak, bellekteki izi güçlendirir."
        ],
        [
         "Elif Hoca",
         "Elbette deneyin sınırlılıkları da vardır: tek bir denek, yani Ebbinghaus’un kendisi üzerinde yürütülmüştür ve anlamsız heceler gerçek hayattaki anlamlı bilgiden farklıdır. Yine de sonraki yüzyılda yapılan pek çok çalışma, genel eğilimin anlamlı malzemeler için de geçerli olduğunu doğrulamıştır."
        ],
        [
         "Elif Hoca",
         "Bugün dil öğrenme uygulamalarının çoğu, kelimeleri tam da unutulmak üzereyken karşımıza çıkaran algoritmalarla bu ilkeyi kullanmaktadır."
        ]
       ]
      },
      "qs": [
       {
        "q": "Ebbinghaus’un deneyinde anlamsız heceler kullanmasının amacı nedir?",
        "o": [
         "Deneyi daha kısa sürede ve daha az emekle tamamlamak",
         "Önceki bilgi ve çağrışımların sonucu etkilemesini önlemek",
         "Belleğin yabancı dil öğrenmedeki rolünü ölçebilmek"
        ],
        "a": 1,
        "e": "«Anlamsız heceler seçmesinin nedeni, önceki bilgilerin ve çağrışımların sonuçları etkilemesini önlemekti»: B."
       },
       {
        "q": "Unutma eğrisine göre aşağıdakilerden hangisi doğrudur?",
        "o": [
         "Unutma, öğrenmeden sonraki ilk saatlerde en hızlıdır.",
         "Unutma, zaman geçtikçe giderek hızlanır.",
         "Bilgi ilk günlerde hiç unutulmaz, sonra birden kaybolur."
        ],
        "a": 0,
        "e": "Egri chiziq «başta keskin biçimde düşer, ardından yataylaşır» — unutish dastlabki soatlarda eng tez: A."
       },
       {
        "q": "Konuşmacıya göre tekrarın unutma üzerindeki etkisi nedir?",
        "o": [
         "Tekrar sayısı arttıkça bilgi beklenenden daha hızlı unutulur.",
         "Tekrar yalnızca öğrenilen ilk gün yapıldığında etkili olur.",
         "Doğru zamanda yapılan her tekrar bir sonraki unutmayı geciktirir."
        ],
        "a": 2,
        "e": "«Doğru zamanda yapılan her tekrar bir sonraki unutmayı geciktirir»: C."
       },
       {
        "q": "Öğrencilerin yığarak çalışmayı tercih etmesinin nedeni olarak ne gösterilmektedir?",
        "o": [
         "Aralıklı çalışmanın toplamda daha fazla zaman gerektirmesi",
         "Bilginin o an tanıdık gelmesi yüzünden öğrenilmiş sanılması",
         "Sınav sorularının genellikle ezbere dayanması"
        ],
        "a": 1,
        "e": "«Akıcılık yanılsaması: bilgi o an tanıdık geldiği için öğrenilmiş sanılır»: B. A notoʻgʻri — taqqoslash bir xil umumiy vaqt bilan qilingan."
       },
       {
        "q": "Konuşmacı «kendini sınama» tekniğini nasıl tanımlamaktadır?",
        "o": [
         "Notları defalarca yeniden okumak",
         "Öğrenilenleri bir arkadaşa yazılı olarak anlatmak",
         "Bilgiyi hafızadan çağırmaya çalışmak"
        ],
        "a": 2,
        "e": "«Notları yeniden okumak yerine bilgiyi hafızadan çağırmaya çalışmak»: C."
       },
       {
        "q": "Ebbinghaus’un deneyinin sınırlılığı olarak hangisi belirtilmiştir?",
        "o": [
         "Deneyin yalnızca araştırmacının kendisi üzerinde yapılması",
         "Deneyin çok kısa bir sürede ve az heceyle yapılması",
         "Sonuçların sonraki çalışmalarla çürütülmüş olması"
        ],
        "a": 0,
        "e": "«Tek bir denek, yani Ebbinghaus’un kendisi üzerinde yürütülmüştür»: A. C notoʻgʻri — keyingi tadqiqotlar natijani tasdiqlagan."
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
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
      "title": "Okuma Alışkanlığı Nasıl Kazanılır?",
      "text": "Okuma alışkanlığı, çocuklukta kazanıldığında hayat boyu (1) ___ bir hazinedir. Araştırmalar, evde kitap okunan ailelerde büyüyen çocukların kelime dağarcığının daha geniş olduğunu gösteriyor. Ancak bu alışkanlığı kazandırmak için çocuğa kitabı bir (2) ___ gibi sunmamak gerekir. «Bu kitabı bitirmeden tablet yok» gibi cümleler, okumayı bir cezaya dönüştürür.\n\nUzmanlara göre en etkili yöntem, çocuğun ilgi alanına uygun kitaplar seçmektir. Dinozorları seven bir çocuk, önce dinozor ansiklopedilerine, sonra da bilim kurgu (3) ___ yönelebilir. Kütüphaneye birlikte gitmek ve kitabı çocuğun kendisinin seçmesine izin vermek de merakı artırır.\n\nEbeveynlerin örnek olması da en az bu kadar önemlidir. Elinden telefonu düşürmeyen bir annenin ya da babanın çocuğuna «kitap oku» demesi pek (4) ___ değildir. Akşamları ailece yarım saatlik bir okuma zamanı belirlemek, zamanla herkes için keyifli bir (5) ___ hâline gelebilir.\n\nSon olarak, okumanın yalnızca kâğıt kitaplarla sınırlı olmadığını unutmamak gerekir. Sesli kitaplar ve çocuk dergileri de okuma sevgisini (6) ___ araçlardır. Önemli olan, çocuğun okumayı bir zorunluluk değil, bir keyif olarak görmesidir.",
      "o": [
       "ödev",
       "besleyen",
       "kitaplığa",
       "sürecek",
       "alışkanlık",
       "zorunlu",
       "romanlarına",
       "inandırıcı"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 3,
        "e": "«Hayat boyu sürecek bir hazine» — umr boʻyi davom etadigan xazina: «sürecek» (sifatdosh, otdan oldin)."
       },
       {
        "q": "2. boşluk",
        "a": 0,
        "e": "«Kitabı bir ödev gibi sunmamak» — kitobni uy vazifasidek bermaslik: keyingi gap ham majburlash haqida."
       },
       {
        "q": "3. boşluk",
        "a": 6,
        "e": "«Bilim kurgu romanlarına yönelebilir» — qoʻshma ot egalik qoʻshimchasi va yoʻnalish kelishigi bilan: «romanlarına»."
       },
       {
        "q": "4. boşluk",
        "a": 7,
        "e": "Telefondan boshini koʻtarmaydigan ota-onaning «kitob oʻqi» deyishi ishonarli emas: «pek inandırıcı değildir»."
       },
       {
        "q": "5. boşluk",
        "a": 4,
        "e": "«Keyifli bir alışkanlık hâline gelebilir» — yoqimli odatga aylanishi mumkin."
       },
       {
        "q": "6. boşluk",
        "a": 1,
        "e": "«Okuma sevgisini besleyen araçlar» — oʻqishga muhabbatni oziqlantiradigan vositalar. Ortiqcha: «kitaplığa», «zorunlu»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
      "o": [
       "Gün boyu bilgisayar başında çalışıyorum; akşamları ellerimle bir şey üretip kafamı dağıtmak istiyorum.",
       "Oğlum on yaşında; oyun oynamak yerine bilgisayarda kendi oyununu yazmayı hayal ediyor.",
       "Gelecek yıl hangi üniversiteyi seçeceğime karar veremedim; kampüsleri görmeden tercih yapmak istemiyorum.",
       "Annem çocukken okula gönderilmemiş; altmış yaşında da olsa gazete okuyabilmek istiyor.",
       "Eylülde yurt dışında işe başlayacağım; kısa sürede yoğun bir şekilde dil öğrenip bunu belgelemem gerek.",
       "En sevdiğim romancının bütün kitaplarını okudum; onu bir kez yüz yüze görmek benim için hayal.",
       "Kızım türev ve integral konularında zorlanıyor; önce öğretmenin anlatımını görüp sonra karar vermek istiyoruz.",
       "Kursa gidecek zamanım yok; otobüste bile çalışabileceğim ve eksiklerimi gösterecek bir şey arıyorum.",
       "Emekli olduktan sonra resim yapmaya başladım; tablolarımı sergileyebileceğim bir salon arıyorum.",
       "Yüksek lisans için burs veren kurumları araştırıyorum; başvuru şartlarını öğrenmek istiyorum."
      ],
      "qs": [
       {
        "q": "YABANCI DİL MERKEZİ — Yaz döneminde yoğun İngilizce kursu: haftada beş gün, günde dört saat. Kur sonunda uluslararası geçerliliği olan sertifika. Erken kayıtta %15 indirim!",
        "a": 4,
        "e": "Qisqa muddatda jadal til va xalqaro sertifikat — sentyabrda chet elda ishlaydigan odamga: E."
       },
       {
        "q": "KÜÇÜK MUCİTLER ATÖLYESİ — 8–12 yaş arası çocuklar için robotik ve kodlama. Bilgisayar bizden, hayal gücü sizden! Cumartesi sabahları, on kişilik gruplar.",
        "a": 1,
        "e": "8–12 yoshli bolalar uchun dasturlash — oʻz oʻyinini yozishni orzu qiladigan 10 yoshli bola: B."
       },
       {
        "q": "ŞEHİR KÜTÜPHANESİ — Bu ay her perşembe akşamı yazar buluşmaları: sevdiğiniz yazarla tanışın, kitabınızı imzalatın. Giriş ücretsizdir, yer sınırlıdır.",
        "a": 5,
        "e": "Yozuvchi bilan uchrashuv — sevimli romannavisni yuzma-yuz koʻrishni orzu qilgan odam: F."
       },
       {
        "q": "BİRE BİR MATEMATİK DERSİ — Deneyimli öğretmenden lise öğrencilerine evde ya da çevrim içi özel ders. Üniversite sınavına hazırlık. İlk ders deneme amaçlı ve ücretsizdir.",
        "a": 6,
        "e": "Matematika xususiy darsi, birinchi dars sinov uchun bepul — avval oʻqituvchining tushuntirishini koʻrmoqchi boʻlgan oila: G."
       },
       {
        "q": "AÇIK KAMPÜS GÜNÜ — Üniversitemizi tanımak isteyen lise son sınıf öğrencileri ve aileleri, 12 Mayıs’ta laboratuvarlarımızı, kütüphanemizi ve yurtlarımızı gezebilir. Bölüm başkanlarıyla soru-cevap.",
        "a": 2,
        "e": "Ochiq eshiklar kuni — kampuslarni koʻrmasdan tanlov qilmoqchi boʻlmagan bitiruvchi: C."
       },
       {
        "q": "OKUMA-YAZMA SEFERBERLİĞİ — Hiç okula gidememiş ya da okumayı unutmuş yetişkinler için halk eğitim merkezinde akşam kursları. Utanmayın, öğrenmenin yaşı yok!",
        "a": 3,
        "e": "Kattalar uchun savod kursi — bolaligida maktabga borolmagan 60 yoshli ona: D."
       },
       {
        "q": "SERAMİK ATÖLYESİ — İş stresinden uzaklaşmak isteyenlere hafta içi akşamları çömlek yapımı. Önceden deneyim gerekmez; malzemeler atölyemizden.",
        "a": 0,
        "e": "Kechqurun qoʻl bilan kulolchilik — kun boʻyi kompyuterda ishlab, kechqurun chalgʻimoqchi boʻlgan odam: A."
       },
       {
        "q": "SINAV KOÇU UYGULAMASI — Telefonunuza indirin: her gün size özel deneme testleri, yanlışlarınızın analizi ve haftalık ilerleme raporu. Aylık abonelik.",
        "a": 7,
        "e": "Telefondagi ilova, xatolar tahlili — kursga vaqti yoʻq, avtobusda ham oʻqimoqchi boʻlgan odam: H. Ortiqcha: I, J."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
      "title": "Geleceğin Okulu",
      "o": [
       "Sınıfın Fiziksel Yapısı Değişiyor",
       "Notların Ötesinde Değerlendirme",
       "Öğretmenin Yeni Rolü: Rehberlik",
       "Okul Yemeklerinin Besin Değeri",
       "Kişiye Özel Öğrenme Yolları",
       "Duygusal Becerilerin Önemi",
       "Okul ile Aile Arasındaki Köprü",
       "Okul Üniformalarının Tarihi"
      ],
      "qs": [
       {
        "q": "Sıra sıra dizilmiş masalar ve öğretmenin tahtanın önünde durduğu klasik sınıf düzeni yavaş yavaş tarihe karışıyor. Yeni okullarda hareketli masalar, birkaç dakika içinde küçük grup çalışmasına ya da tüm sınıfın katıldığı bir tartışma çemberine dönüştürülebiliyor. Duvarlar yazı yazılabilen yüzeylerle kaplanıyor, köşelerde sessiz okuma alanları oluşturuluyor. Mimarlar, mekânın öğrenme biçimini doğrudan etkilediğini ve öğrencilerin gün boyu aynı sandalyeye bağlı kalmasının dikkati olumsuz etkilediğini vurguluyor.",
        "a": 0,
        "e": "Harakatlanuvchi partalar, devorlar, burchaklar, meʼmorlar — sinfning jismoniy tuzilishi: A.",
        "h": "I. paragraf"
       },
       {
        "q": "Bilgiye birkaç saniyede ulaşılabilen bir dünyada öğretmen artık bilginin tek kaynağı değil. Bu durum öğretmenliği değersizleştirmiyor; tam tersine, ona yeni bir anlam kazandırıyor. Geleceğin öğretmeni, öğrencinin doğru soruyu sormasına, güvenilir kaynağı yanlış bilgiden ayırmasına ve öğrendiklerini birbirine bağlamasına yardım eden bir yol göstericidir. Kısacası, ders anlatan kişiden çok, öğrenme sürecini tasarlayan ve yöneten bir uzman hâline gelmektedir.",
        "a": 2,
        "e": "Oʻqituvchi endi bilimning yagona manbai emas, yoʻl koʻrsatuvchi: C.",
        "h": "II. paragraf"
       },
       {
        "q": "Aynı sınıftaki otuz öğrencinin aynı konuyu aynı hızda öğrenmesini beklemek gerçekçi değildir. Dijital platformlar, her öğrencinin cevaplarını analiz ederek ona uygun zorlukta alıştırmalar sunabiliyor. Bir konuyu hızla kavrayan öğrenci bir sonraki aşamaya geçerken, zorlanan arkadaşı ek açıklamalar ve örneklerle desteklenebiliyor. Böylece hem sıkılan hem de geride kalan öğrenci sayısı azalıyor.",
        "a": 4,
        "e": "Har bir oʻquvchiga mos qiyinlikdagi mashqlar, oʻz tezligi: E — shaxsiy oʻrganish yoʻllari.",
        "h": "III. paragraf"
       },
       {
        "q": "Yıl sonunda verilen tek bir not, öğrencinin gerçekte neler öğrendiğini anlatmakta yetersiz kalıyor. Bu nedenle pek çok okul, proje dosyaları, sunumlar ve öğrencinin kendi gelişimini değerlendirdiği günlükler gibi yöntemleri kullanmaya başladı. Amaç, öğrenciyi bir sayıyla etiketlemek değil, güçlü ve gelişmeye açık yönlerini görünür kılmaktır. Bu yaklaşımda hata yapmak cezalandırılan bir durum değil, öğrenmenin doğal bir parçası olarak görülür.",
        "a": 1,
        "e": "Bitta baho yetarli emas: loyihalar, taqdimotlar, kundaliklar — baholashning boshqa usullari: B.",
        "h": "IV. paragraf"
       },
       {
        "q": "İş dünyasından gelen raporlar, işverenlerin teknik bilgiden çok empati, iş birliği ve stresle başa çıkma gibi becerileri aradığını gösteriyor. Bu beceriler kendiliğinden gelişmiyor; okulda bilinçli olarak öğretilmesi gerekiyor. Bazı okullarda haftalık programa eklenen derslerde öğrenciler duygularını tanımayı, anlaşmazlıkları konuşarak çözmeyi ve farklı görüşlere saygı duymayı öğreniyor. Araştırmalar, bu programlara katılan öğrencilerin akademik başarısının da arttığını ortaya koyuyor.",
        "a": 5,
        "e": "Empatiya, hamkorlik, stressni yengish, his-tuygularni tanish: F — hissiy koʻnikmalar.",
        "h": "V. paragraf"
       },
       {
        "q": "Çocuğun eğitimi okulun kapısında bitmiyor. Ebeveynlerin okulda olup bitenden haberdar olması ve öğretmenle düzenli iletişim kurması çocuğun motivasyonunu doğrudan etkiliyor. Mobil uygulamalar sayesinde veliler artık yalnızca karne gününde değil, her hafta çocuklarının gelişimini takip edebiliyor. Bazı okullar ise ailelerin de katıldığı atölyeler düzenleyerek okulu tüm mahalleyi kapsayan bir öğrenme merkezine dönüştürüyor.",
        "a": 6,
        "e": "Ota-onaning maktab bilan aloqasi: G. Ortiqcha: D (maktab ovqati) va H (forma tarixi).",
        "h": "VI. paragraf"
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "B2",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "İki Dilli Büyümek",
      "text": "Dünya nüfusunun yarısından fazlasının günlük hayatında birden fazla dil kullandığı tahmin ediliyor. Buna rağmen uzun yıllar boyunca iki dilli büyümenin çocukların gelişimini olumsuz etkilediği düşünüldü. Yirminci yüzyılın başlarında yapılan bazı araştırmalar, iki dilli çocukların zekâ testlerinde daha düşük puanlar aldığını ileri sürüyordu. Ancak sonraki yıllarda bu çalışmaların ciddi yöntem hataları içerdiği anlaşıldı: testler çocukların iyi bilmediği dilde yapılmış, ailelerin ekonomik durumu ise hiç hesaba katılmamıştı.\n\n1960’lardan itibaren yürütülen daha dikkatli araştırmalar, tablonun tam tersini çizdi. İki dilli çocukların özellikle dikkati yönetme ve görevler arasında geçiş yapma konusunda tek dilli akranlarından daha başarılı olduğu gözlemlendi. Bilim insanları bunu, iki dilli beynin sürekli olarak bir dili etkinleştirip diğerini bastırmak zorunda kalmasıyla açıklıyor. Bu durum, beyin için bir tür günlük egzersiz işlevi görüyor.\n\nBununla birlikte iki dilliliğin bazı zorlukları da yok değil. İki dilli çocukların her bir dildeki kelime dağarcığı, ilk yıllarda tek dilli akranlarınınkinden biraz daha dar olabiliyor. Ne var ki iki dildeki kelimeler birlikte sayıldığında aradaki fark ortadan kalkıyor. Çocukların bir cümlede iki dili karıştırması da ailelerin sık sık endişelendiği bir konu. Uzmanlar, bunun bir karışıklık belirtisi değil, iki dili esnek biçimde kullanabilmenin doğal bir göstergesi olduğunu belirtiyor.\n\nPeki aileler ne yapmalı? Araştırmacılar en önemli etkenin, çocuğun her iki dille de yeterince ve anlamlı biçimde karşılaşması olduğunu vurguluyor. Bazı aileler «bir ebeveyn, bir dil» yöntemini uyguluyor: anne bir dilde, baba diğer dilde konuşuyor. Bu yöntem işe yarayabilir, ancak tek doğru yol değildir. Asıl belirleyici olan, dilin oyunlarda, masallarda ve günlük sohbetlerde canlı tutulmasıdır. Çocuğun ikinci dili yalnızca ödev yaparken duyması, o dili sevmesini zorlaştırır.",
      "qs": [
       {
        "q": "Metne göre yirminci yüzyılın başındaki araştırmaların yanıltıcı olmasının nedeni nedir?",
        "o": [
         "Araştırmaların yalnızca yetişkinlerle ve tek dilli kişilerle yapılması",
         "Testlerin çocukların bilmediği dilde yapılması, ekonomik durumun yok sayılması",
         "İki dilli çocukların testlere katılmayı reddetmesi ve yarıda bırakması",
         "Araştırmacıların tek bir ülkeden ve tek bir okuldan veri toplaması"
        ],
        "a": 1,
        "e": "«Testler çocukların iyi bilmediği dilde yapılmış, ailelerin ekonomik durumu ise hiç hesaba katılmamıştı»: B."
       },
       {
        "q": "Bilim insanları iki dilli çocukların dikkat konusundaki başarısını neyle açıklıyor?",
        "o": [
         "Bu çocukların okula daha erken yaşta başlayıp daha çok ders görmesiyle",
         "Ailelerin bu çocuklarla her gün daha fazla vakit geçirip ilgilenmesiyle",
         "Beynin bir dili açıp diğerini bastırma çabasının egzersiz işlevi görmesiyle",
         "İki dilli çocukların doğuştan daha zeki ve dikkatli olmalarıyla"
        ],
        "a": 2,
        "e": "Miya doim bir tilni faollashtirib, ikkinchisini bostiradi — bu «günlük egzersiz»: C."
       },
       {
        "q": "Metinde iki dilli çocukların kelime dağarcığı hakkında ne söylenmektedir?",
        "o": [
         "İki dildeki kelimeler birlikte sayıldığında tek dilli akranlarından geri kalmazlar.",
         "Her iki dilde de akranlarından çok daha geniş bir kelime dağarcığına sahiptirler.",
         "Kelime dağarcıkları ancak ergenlik döneminde gelişmeye başlar.",
         "İkinci dildeki kelime dağarcıkları birinci dildekini her zaman geçer."
        ],
        "a": 0,
        "e": "Har bir tilda biroz torroq boʻlishi mumkin, lekin «birlikte sayıldığında aradaki fark ortadan kalkıyor»: A."
       },
       {
        "q": "Yazara göre ailelerin dikkat etmesi gereken en önemli nokta hangisidir?",
        "o": [
         "Mutlaka ve her koşulda «bir ebeveyn, bir dil» yöntemini uygulamak",
         "İkinci dili yalnızca okul ödevleri aracılığıyla öğretmeye çalışmak",
         "Çocuğun iki dili karıştırdığı her durumda onu hemen düzeltmek",
         "Çocuğun iki dille de yeterli ve anlamlı biçimde karşılaşmasını sağlamak"
        ],
        "a": 3,
        "e": "«En önemli etken, çocuğun her iki dille de yeterince ve anlamlı biçimde karşılaşması»: D. «Bir ebeveyn, bir dil» — «tek doğru yol değildir»."
       },
       {
        "q": "Dünya nüfusunun yarısından fazlasının günlük hayatta birden çok dil kullandığı tahmin edilmektedir.",
        "a": 0,
        "e": "Doğru: matnning birinchi gapi."
       },
       {
        "q": "1960’lardan sonraki araştırmalar, iki dilliliğin çocukların gelişimini olumsuz etkilediği görüşünü doğrulamıştır.",
        "a": 1,
        "e": "Yanlış: ular «tablonun tam tersini çizdi» — aksincha natija bergan."
       },
       {
        "q": "İki dilli çocuklar matematik derslerinde tek dilli akranlarından daha yüksek not alır.",
        "a": 2,
        "e": "Verilmemiş: matnda diqqat va vazifalar orasida oʻtish haqida gap bor, matematika baholari haqida emas."
       },
       {
        "q": "Uzmanlara göre çocuğun bir cümlede iki dili karıştırması bir dil bozukluğunun işaretidir.",
        "a": 1,
        "e": "Yanlış: mutaxassislar buni «karışıklık belirtisi değil», tabiiy belgi deydi."
       },
       {
        "q": "«Bir ebeveyn, bir dil» yöntemi en çok Avrupa ülkelerinde uygulanmaktadır.",
        "a": 2,
        "e": "Verilmemiş: usul qaysi mamlakatlarda koʻproq qoʻllanilishi aytilmagan."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
      "title": "Üniversitenin Geleceği: Diploma mı, Beceri mi?",
      "text": "A) Yüzyıllar boyunca üniversite diploması, bireyin belirli bir bilgi birikimine sahip olduğunu kanıtlayan en güvenilir belge olarak kabul edildi. Ne var ki son yıllarda bazı büyük teknoloji şirketlerinin işe alımda diploma şartını kaldırması, bu kabulün sarsıldığını gösteriyor. Söz konusu şirketler, adayın hangi okuldan mezun olduğundan çok, gerçek bir problemi nasıl çözdüğüne bakmayı tercih ettiklerini açıklıyor.\n\nB) Bu eğilimin arkasında, bilginin yarı ömrünün giderek kısalması yatıyor. Dört yıllık bir lisans programının ilk yılında öğretilen bazı teknik bilgilerin, öğrenci mezun olduğunda çoktan güncelliğini yitirmiş olması artık şaşırtıcı değil. Bu durum, belirli bir alanda kısa sürede yetkinlik kazandıran sertifika programlarının ve mikro yeterlilik belgelerinin hızla yaygınlaşmasına yol açtı.\n\nC) Ancak üniversitenin işlevini yalnızca mesleki beceri kazandırmaya indirgemek, kurumun tarihsel misyonunu gözden kaçırmak anlamına gelir. Üniversite; eleştirel düşünmenin, farklı disiplinlerin bir araya geldiği tartışmaların ve kısa vadeli ekonomik getirisi olmayan temel araştırmaların yapıldığı ender mekânlardan biridir. Bugün kullandığımız pek çok teknolojinin kökeninde, ilk yapıldığında hiçbir pratik amacı olmayan akademik çalışmalar bulunmaktadır.\n\nD) Öte yandan üniversitelerin değişime direnmesi de kendi meşruiyetini tehdit ediyor. Eleştirmenler, pek çok programın müfredatının on yıllardır neredeyse hiç değişmediğini, öğrencilerin ise yüksek harçlar ödeyerek iş piyasasında karşılığı belirsiz bir diploma aldığını vurguluyor. Özellikle öğrenim kredisi borcunun genç kuşakların omzunda ağır bir yük hâline geldiği ülkelerde, üniversitenin bir yatırım olarak mantıklı olup olmadığı yüksek sesle sorgulanıyor.\n\nE) Muhtemel gelecek, bu iki ucun bir sentezi olacak gibi görünüyor. Bazı üniversiteler, lisans eğitimini sabit bir dört yıllık süreç olmaktan çıkarıp hayat boyu dönülebilen modüler bir yapıya dönüştürmeye başladı. Bu modelde mezunlar, meslek hayatları boyunca belirli aralıklarla kampüse dönerek kısa programlarla bilgilerini güncelliyor. Böylece üniversite, gençliğin birkaç yılını geçirdiği bir durak olmaktan çıkıp ömür boyu süren bir öğrenme ortaklığına dönüşüyor.",
      "qs": [
       {
        "q": "Metnin ana fikri aşağıdakilerden hangisidir?",
        "o": [
         "Diplomalar değerini tamamen yitirmiştir ve üniversiteler yakında kapanmak zorunda kalacaktır.",
         "Üniversiteler, mesleki beceri ile temel araştırmayı dengeleyen esnek bir yapıya dönüşmelidir.",
         "Kısa sertifika programları gelecekte üniversitelerin yerini tamamen almalıdır.",
         "Teknoloji şirketleri üniversitelerin müfredatını doğrudan kendileri belirlemelidir."
        ],
        "a": 1,
        "e": "Matn ikki tomonni koʻrsatadi (B, D — oʻzgarish zarur; C — fundamental tadqiqot muhim) va E da sintez: B."
       },
       {
        "q": "B paragrafına göre sertifika programlarının yaygınlaşmasının nedeni nedir?",
        "o": [
         "Üniversite harçlarının düşmesi",
         "Teknoloji şirketlerinin üniversite kurması",
         "Bazı teknik bilgilerin hızla eskimesi",
         "Öğrencilerin eleştirel düşünmeye ilgisizliği"
        ],
        "a": 2,
        "e": "«Bilginin yarı ömrünün giderek kısalması… güncelliğini yitirmiş olması»: C."
       },
       {
        "q": "Yazar, C paragrafında temel araştırmaların önemini hangi gerekçeyle savunmaktadır?",
        "o": [
         "Temel araştırmaların üniversitelere patentler aracılığıyla doğrudan gelir sağlaması",
         "Temel araştırmaların üniversitelere gelen öğrenci sayısını önemli ölçüde artırması",
         "Özel şirketlerin temel araştırmalara yatırım yapmayı açıkça reddetmesi",
         "Bugünkü pek çok teknolojinin pratik amacı olmayan akademik çalışmalara dayanması"
        ],
        "a": 3,
        "e": "«Pek çok teknolojinin kökeninde… hiçbir pratik amacı olmayan akademik çalışmalar bulunmaktadır»: D."
       },
       {
        "q": "Yüksek eğitim maliyetleri, gençlerin üniversiteye gitmenin akıllıca bir tercih olup olmadığını sorgulamasına neden olmaktadır.",
        "a": 3,
        "e": "D xatbosh — yuqori kontrakt va taʼlim krediti qarzi."
       },
       {
        "q": "Bazı işverenler, adayların okul geçmişinden çok somut sorun çözme becerilerini değerlendirmektedir.",
        "a": 0,
        "e": "A xatbosh — kompaniyalar diplom shartini olib tashlagan."
       },
       {
        "q": "Mezunların çalışma hayatları boyunca dönemsel olarak üniversiteye dönmesi, kurumun işlevini kökten değiştirmektedir.",
        "a": 4,
        "e": "E xatbosh — modulli tizim, umrbod oʻrganish hamkorligi. Ortiqcha: B va C."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Geçen ay tamamladığınız çevrim içi İspanyolca kursunun düzenleyicisinden bir e-posta aldınız:\n\n«Değerli Öğrencimiz Deniz Kaya,\n\n‘Temel İspanyolca’ kursumuzu tamamladığınız için teşekkür ederiz. Kursumuzdan memnun kalmış olmanızı umuyoruz.\n\nBazı öğrencilerimiz, canlı derslerde teknik sorunlar yaşadığını ve ödevlerine geç geri bildirim aldığını bildirdi. Sizin deneyiminiz nasıldı? Kursun hangi yönlerini beğendiğinizi, hangilerinin geliştirilmesi gerektiğini bizimle paylaşır mısınız?\n\nGörüşleriniz, gelecek dönemin programını hazırlarken bize yol gösterecek.\n\nSaygılarımızla,\nBilgiYolu Çevrim İçi Eğitim, Öğrenci Hizmetleri Ekibi»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Doʻstga xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Shu kursga yozilmoqchi boʻlgan doʻstingiz Selin’ga xat yozing: nima yoqdi, nima yoqmadi, qanday maslahat berasiz.",
      "tr": "Arkadaşınız Selin de bu kursa yazılmayı düşünüyor. Ona bir mektup yazarak kursla ilgili deneyiminizi anlatınız. Beğendiğiniz ve beğenmediğiniz noktaları belirtiniz ve ona bir tavsiyede bulununuz.",
      "m": "Selam Selin! Nasılsın? BilgiYolu’ndaki İspanyolca kursunu sonunda bitirdim. Öğretmenimiz çok sabırlıydı ve dersler gerçekten eğlenceliydi. Ama canlı derslerde bağlantı sık sık kesildi, ödevlerime de bazen iki hafta sonra cevap geldi. Yine de temel konuşmayı öğrendim ve çok eğlendim. Bence kursa yazıl, ama kayıttan önce teknik desteği sor. Görüşürüz, sevgiler!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|selin"
       ],
       [
        "Yoqqan tomonlar",
        "beğendim|sevdim|sabırlı|eğlenceli|faydalı|güzel|iyi|öğrendim"
       ],
       [
        "Yoqmagan tomonlar",
        "ama|ancak|kesil|geç|sorun|beğenmedim|maalesef"
       ],
       [
        "Maslahat",
        "bence|tavsiye|yazıl|öner|sor|dikkat"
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
      "d": "Oʻquvchilar xizmati jamoasiga rasmiy xat yozing: kursning qaysi tomonlari yoqqanini, qanday muammolar boʻlganini aytib, takliflar bering.",
      "tr": "Öğrenci hizmetleri ekibine bir mektup yazınız. Kursun beğendiğiniz yönlerini ve karşılaştığınız sorunları anlatınız; kursun nasıl geliştirilebileceğine dair önerilerde bulununuz.",
      "m": "Sayın BilgiYolu Öğrenci Hizmetleri Ekibi,\n\nE-postanız için teşekkür ederim. ‘Temel İspanyolca’ kursuyla ilgili görüşlerimi memnuniyetle paylaşmak isterim.\n\nÖncelikle öğretmenimizin anlatımı çok açıktı ve ders materyalleri oldukça faydalıydı. Haftalık konuşma pratikleri sayesinde kısa sürede temel diyalogları kurabilir hâle geldim. Ders notlarının her dersten sonra sisteme yüklenmesi de tekrar yapmamı kolaylaştırdı.\n\nNe yazık ki canlı derslerde sık sık bağlantı sorunu yaşadık. Bazı derslerde görüntü donduğu için konuyu takip edemedim. Ayrıca ödevlerime ancak iki hafta sonra geri bildirim aldım; bu da hatalarımı zamanında düzeltmemi zorlaştırdı.\n\nBu nedenle canlı dersler için daha güçlü bir platform kullanılmasını ve derslerin kaydının öğrencilerle paylaşılmasını öneriyorum. Ödevlere en geç üç gün içinde dönüş yapılması da öğrencilerin motivasyonunu artıracaktır. Ayrıca teknik bir sorun yaşandığında öğrencilerin hızlıca ulaşabileceği bir destek hattı oluşturulabilir.\n\nÖnerilerimin dikkate alınacağını umuyorum.\n\nSaygılarımla,\nDeniz Kaya",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|öğrenci hizmetleri"
       ],
       [
        "Yoqqan tomonlar",
        "faydalı|açık|memnun|beğendim|sayesinde|başarılı"
       ],
       [
        "Muammolar",
        "sorun|kesil|don|geç|ne yazık ki|maalesef|zorlaş"
       ],
       [
        "Takliflar",
        "öner|rica|olmalı|gerek|kullanılmasını|paylaşılmasını|yapılması"
       ],
       [
        "Rasmiy ohang",
        "rica|umuyor|dikkate|teşekkür ederim|memnuniyetle"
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
      "d": "Forumga post yozing: «Onlayn taʼlim yuzma-yuz taʼlim oʻrnini bosa oladimi?» Fikringizni dalil va misollar bilan asoslang.",
      "tr": "Eğitimin geleceğini ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Çevrim içi eğitim, yüz yüze eğitimin yerini alabilir mi?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Ekran mı, sınıf mı?\n\nMerhaba arkadaşlar! Geçen yıl hem çevrim içi hem de yüz yüze kurslara katıldım, bu yüzden bu tartışmaya ben de katılmak istiyorum.\n\nBence çevrim içi eğitim çok değerli, ancak yüz yüze eğitimin yerini tamamen alamaz. Elbette çevrim içi derslerin önemli avantajları var. Örneğin küçük bir kasabada yaşayan biri, büyük şehirdeki en iyi öğretmenlerin derslerine evinden katılabiliyor. Ayrıca kayıtlı dersleri istediğimiz zaman tekrar izleyebiliyoruz; bu da çalışan insanlar için büyük bir kolaylık. Üstelik yol masrafı ve zaman kaybı da ortadan kalkıyor.\n\nÖte yandan öğrenme yalnızca bilgi almak değildir. Sınıfta arkadaşlarımızla tartışıyor, birlikte proje hazırlıyor ve öğretmenin yüz ifadesinden bile bir şeyler öğreniyoruz. Ekran başında ise dikkat çok kolay dağılıyor. Benim çevrim içi kursumda katılımcıların yarısı kameralarını hiç açmadı ve derse ilgileri giderek azaldı. Özellikle küçük çocukların sosyal becerilerini geliştirmesi için okul ortamı vazgeçilmezdir. Laboratuvar deneyleri, spor ve sanat dersleri de ekran başında aynı verimle yapılamaz.\n\nSonuç olarak en doğru yol, iki yöntemi akıllıca birleştirmektir. Teorik konular çevrim içi öğrenilebilir, uygulama ve tartışmalar ise sınıfta yapılabilir. Böylece hem esneklikten hem de birlikte öğrenmenin sıcaklığından vazgeçmemiş oluruz.\n\nSiz ne düşünüyorsunuz? Deneyimlerinizi yorumlarda paylaşır mısınız?",
      "need": [
       [
        "Mavzu",
        "çevrim içi|online|uzaktan|yüz yüze|sınıf"
       ],
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"
       ],
       [
        "Dalil va misol",
        "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"
       ],
       [
        "Ikkinchi tomon",
        "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz ne düşünüyorsunuz|sizce|yorum|paylaş|arkadaşlar"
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
      "qs": [
       {
        "q": "Okulda en sevdiğiniz ders hangisiydi? Neden?",
        "kw": "ders|sev|matematik|edebiyat|tarih|fizik|kimya|biyoloji|resim|müzik|öğretmen|çünkü|ilgi",
        "m": "Okulda en sevdiğim ders biyolojiydi. Çünkü canlıların nasıl çalıştığını öğrenmek bana hep çok ilginç geliyordu. Ayrıca öğretmenimiz dersleri deneylerle anlatırdı; laboratuvarda mikroskopla hücreleri incelediğimiz günü hâlâ hatırlıyorum."
       },
       {
        "q": "Hiç bir kursa katıldınız mı? Anlatır mısınız?",
        "kw": "kurs|katıl|dil|bilgisayar|müzik|sürücü|öğren|ders|hafta|sertifika|faydalı",
        "m": "Evet, geçen yıl üç ay boyunca bir bilgisayar kursuna katıldım. Haftada iki akşam derse gidiyordum. Kursta tablo hazırlamayı ve sunum yapmayı öğrendim. Bu beceriler şimdi işimde çok işime yarıyor, bu yüzden kursa katıldığıma çok memnunum."
       },
       {
        "q": "Ders çalışırken nerede çalışmayı tercih edersiniz?",
        "kw": "çalış|ev|oda|kütüphane|kafe|sessiz|masa|müzik|dikkat|tercih|rahat",
        "m": "Ders çalışırken genellikle kütüphaneyi tercih ederim. Evde telefonum ve televizyon dikkatimi kolayca dağıtıyor. Kütüphane ise sessiz ve herkes çalıştığı için ben de daha çok motive oluyorum. Sınav dönemlerinde sabahtan akşama kadar orada kalıyorum."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "muzegezi",
       "sinifders"
      ],
      "lv": "B1",
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|müze|gezi|sınıf|ders|öğrenci|öğretmen|rehber|tahta|kitap|karşılaştır|farklı|ikinci|birinci",
        "m": "Birinci resimde bir grup öğrenci bir müzeyi geziyor. Rehber onlara eski eserleri anlatıyor, öğrenciler de dikkatle dinleyip not alıyor. İkinci resimde ise öğrenciler sınıfta, sıralarında oturmuş kitaplarından ders çalışıyor. Birinci resimde öğrenme daha hareketli ve eğlenceli görünüyor, ikincisinde ise daha sessiz ve düzenli."
       },
       {
        "q": "Sizce okul gezileri öğrenmeye katkı sağlar mı?",
        "kw": "gezi|müze|öğren|katkı|görmek|deneyim|akılda|eğlenceli|bence|çünkü|hatırla",
        "m": "Bence okul gezileri öğrenmeye çok katkı sağlar. Çünkü öğrenciler kitapta okudukları şeyleri kendi gözleriyle görünce daha iyi anlıyor ve daha uzun süre hatırlıyor. Örneğin ben tarih müzesine gittikten sonra o dönemi hiç unutmadım."
       },
       {
        "q": "Okulda öğrendiklerimiz günlük hayatta ne kadar işimize yarar?",
        "kw": "okul|öğren|günlük|hayat|işe yar|matematik|dil|okuma|düşün|beceri|bence|bazı",
        "m": "Okulda öğrendiklerimizin bir kısmı günlük hayatta çok işimize yarar. Örneğin okuma, yazma ve temel matematik her gün kullandığımız beceriler. Ama bazı ayrıntılı bilgileri hiç kullanmıyoruz. Bence okul daha çok düşünmeyi ve problem çözmeyi öğretmeli."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "mezuniyet"
      ],
      "lv": "B2",
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Mezuniyet sizin için ne anlama gelir?",
         "Eğitim hayatınızda sizi en çok etkileyen kişi kimdi?",
         "Gelecekte eğitiminizi nasıl sürdürmek istiyorsunuz?"
        ],
        "kw": "mezuniyet|mezun|diploma|tören|öğretmen|etkile|eğitim|üniversite|yüksek lisans|kurs|gelecek|hedef|emek|gurur|aile",
        "m": "Resimde mezuniyet töreninde keplerini havaya atan, çok mutlu görünen öğrenciler var. Arkada aileleri onları alkışlıyor. Bence mezuniyet, yıllarca verilen emeğin karşılığıdır. Benim için mezuniyet, bir dönemin sona ermesi ama aynı zamanda yeni bir hayatın başlaması anlamına gelir. Lise mezuniyetimde hem çok gururluydum hem de biraz hüzünlüydüm, çünkü arkadaşlarımdan ayrılıyordum. Eğitim hayatımda beni en çok etkileyen kişi, lisedeki edebiyat öğretmenimdi. O bana sadece şiirleri değil, bir metni eleştirel bir gözle okumayı öğretti. Bana güvendiği için kendime de güvenmeye başladım. Gelecekte eğitimimi yurt dışında yüksek lisansla sürdürmek istiyorum. Ama öğrenmenin sadece okulla sınırlı olmadığını biliyorum; bu yüzden çalışırken de kurslara katılmayı ve yeni diller öğrenmeyi planlıyorum."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
      "qs": [
       {
        "q": "«Ev ödevleri kaldırılmalı mı?»",
        "pro": [
         "Öğrencilere dinlenme ve hobiler için zaman kalır.",
         "Aileyle geçirilen zaman artar.",
         "Okuldaki öğrenme daha verimli hâle gelebilir."
        ],
        "con": [
         "Konular tekrar edilmezse kolay unutulur.",
         "Öğrenci düzenli çalışma alışkanlığı kazanamaz.",
         "Öğretmen öğrencinin eksiklerini göremez."
        ],
        "kw": "ödev|kaldır|öğrenci|dinlen|hobi|aile|tekrar|unut|alışkanlık|sorumluluk|öğretmen|eksik|denge|bence|öte yandan",
        "m": "Ev ödevlerinin kaldırılıp kaldırılmaması, eğitim dünyasında uzun süredir tartışılan bir konu. Ödevlerin kaldırılmasını savunanlar, öğrencilerin okuldan sonra dinlenmeye, spor yapmaya ve hobilerine zaman ayırmaya ihtiyacı olduğunu söylüyor. Gerçekten de saatlerce ödev yapan bir çocuk hem yoruluyor hem de aileyle vakit geçiremiyor. Üstelik bazı uzmanlar, okulda daha verimli dersler yapılırsa ödeve gerek kalmayacağını düşünüyor. Öte yandan ödevlerin önemli faydaları olduğunu da göz ardı edemeyiz. Derste öğrenilen bir konu tekrar edilmezse kısa sürede unutuluyor. Ödev aynı zamanda öğrenciye sorumluluk ve düzenli çalışma alışkanlığı kazandırıyor. Ayrıca öğretmen, ödevler sayesinde hangi öğrencinin hangi konuda zorlandığını görebiliyor. Bana göre ödevler tamamen kaldırılmamalı, ama miktarı ve niteliği değişmeli. Ezbere dayalı uzun ödevler yerine kısa, düşündüren ve günlük hayatla bağlantılı görevler verilmeli. Kısacası sorun ödevin kendisi değil, dengesiz ve anlamsız ödevlerdir."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b6",
   "tr": "6. Bilet",
   "uz": "6-bilet · Sunʼiy intellekt",
   "l": {
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Geçen hafta telefonuma indirdim, çok beğendim.",
         "Genellikle yabancı makaleleri özetletmek için.",
         "Uygulama tamamen ücretsiz, sen de indirebilirsin."
        ],
        "a": 1,
        "e": "Savol: «Bu yapay zekâ uygulamasını en çok ne için kullanıyorsun?» (bu ilovadan koʻproq nima uchun foydalanasan?) — maqsad: maqolalarni qisqartirish: B.",
        "audio": {
         "cast": {
          "Ayşe": "f"
         },
         "lines": [
          [
           "Ayşe",
           "Bu yapay zekâ uygulamasını en çok ne için kullanıyorsun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Her zaman başka kaynaklardan kontrol ederim.",
         "Robot bana çok hızlı cevap verdi.",
         "Evet, dün onunla uzun uzun konuştum, çok eğlendim."
        ],
        "a": 0,
        "e": "Savol: «Sohbet robotunun verdiği bilgilere güveniyor musun?» (chat-botning maʼlumotlariga ishonasanmi?) — A: har doim boshqa manbalardan tekshiraman.",
        "audio": {
         "cast": {
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Sohbet robotunun verdiği bilgilere güveniyor musun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Işıkları sesimle açıp kapatabiliyorum.",
         "Elektrik faturamız epey düştü.",
         "Geçen ay taşınır taşınmaz kurduk."
        ],
        "a": 2,
        "e": "Savol: «Akıllı ev sisteminiz ne zaman kuruldu?» (aqlli uy tizimi qachon oʻrnatildi?) — vaqt: koʻchib kelishimiz bilan oʻtgan oy: C.",
        "audio": {
         "cast": {
          "Oya": "f"
         },
         "lines": [
          [
           "Oya",
           "Akıllı ev sisteminiz ne zaman kuruldu?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "İşime her sabah otobüsle gidiyorum, yarım saat sürüyor.",
         "Sanmıyorum; o rutin işleri yapar, ben yaratıcı işlere odaklanırım.",
         "Yeni bir iş arıyorum ama henüz uygun bir şey bulamadım."
        ],
        "a": 1,
        "e": "Savol: «Sence yapay zekâ senin işini elinden alır mı?» (sunʼiy intellekt ishingni tortib oladimi?) — B: yoʻq, u bir xil ishlarni qiladi, men ijodiy ishga eʼtibor beraman.",
        "audio": {
         "cast": {
          "Cem": "m"
         },
         "lines": [
          [
           "Cem",
           "Sence yapay zekâ senin işini elinden alır mı?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Harita güncel değilmiş; yeni açılan köprüyü göstermiyordu.",
         "Yolculuk tam üç saat sürdü, çok yorulduk.",
         "Bir dahaki sefere navigasyon yerine trenle gitmeyi düşünüyorum."
        ],
        "a": 0,
        "e": "Savol: «Navigasyon uygulaması seni neden yanlış yola soktu?» (navigator nega adashtirdi?) — sabab: xarita yangilanmagan: A.",
        "audio": {
         "cast": {
          "Ece": "f"
         },
         "lines": [
          [
           "Ece",
           "Navigasyon uygulaması seni neden yanlış yola soktu?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Programı kardeşim önerdi, o da işinde kullanıyor.",
         "Denedim; çeviriler o kadar iyi ki ağzım açık kaldı.",
         "Çeviri yaparken hâlâ kâğıt sözlük kullanıyorum."
        ],
        "a": 1,
        "e": "Savol: «Yeni çeviri programını denedin mi, nasıl buldun?» (yangi tarjima dasturini sinab koʻrdingmi?) — «ağzım açık kaldı» — hayratdan ogʻzim ochilib qoldi: B.",
        "audio": {
         "cast": {
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Yeni çeviri programını denedin mi, nasıl buldun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Fotoğraf makinem çok eski, yenisini alacağım.",
         "Bu fotoğrafları geçen yaz tatilde birlikte çektik.",
         "Hiç kimse; bir uygulama otomatik olarak düzenledi."
        ],
        "a": 2,
        "e": "Savol: «Fotoğrafları kim düzenledi? Çok profesyonel görünüyor.» (suratlarni kim tahrir qildi?) — hech kim, ilova avtomatik: C. B suratga olinganini aytadi, tahrirni emas.",
        "audio": {
         "cast": {
          "Gül": "f"
         },
         "lines": [
          [
           "Gül",
           "Fotoğrafları kim düzenledi? Çok profesyonel görünüyor."
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Çocuklarım bu yıl ikisi de ilkokula başladı.",
         "Ekranımızı geçen yıl daha büyüğüyle değiştirdik.",
         "Endişeleniyorum, bu yüzden günde bir saatle sınırladık."
        ],
        "a": 2,
        "e": "Savol: «Çocuklarının ekran başında bu kadar vakit geçirmesinden endişelenmiyor musun?» (bolalaring ekran qarshisida koʻp vaqt oʻtkazishidan xavotir olmaysanmi?) — C: xavotirdaman, kuniga bir soat bilan cheklaganmiz.",
        "audio": {
         "cast": {
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "Çocuklarının ekran başında bu kadar vakit geçirmesinden endişelenmiyor musun?"
          ]
         ]
        }
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B1",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "audio": {
       "cast": {
        "Spiker": "f"
       },
       "lines": [
        [
         "Spiker",
         "Şimdi sağlık haberlerine geçiyoruz."
        ],
        [
         "Spiker",
         "Şehrimizdeki devlet hastanesi, göğüs röntgenlerini inceleyen yapay zekâ destekli bir sistemi altı aydır deneme amaçlı kullanıyor."
        ],
        [
         "Spiker",
         "Sistem her röntgeni birkaç saniye içinde değerlendiriyor ve şüpheli bulguları doktorlar için işaretliyor."
        ],
        [
         "Spiker",
         "Hastane yöneticilerine göre bu sayede raporların hazırlanma süresi iki günden yarım güne indi."
        ],
        [
         "Spiker",
         "Ancak yetkililer, kesin kararı her zaman bir uzman doktorun verdiğinin altını çiziyor; sistem yalnızca yardımcı bir araç olarak kullanılıyor."
        ],
        [
         "Spiker",
         "Deneme süresince sistemin, doktorların ilk incelemede gözden kaçırdığı on iki erken evre vakayı fark ettiği bildirildi."
        ],
        [
         "Spiker",
         "Öte yandan sistem bazı sağlıklı hastalarda da yanlış alarm verdi; bu nedenle doktorlar her işareti tek tek kontrol ediyor."
        ],
        [
         "Spiker",
         "Hasta verilerinin gizliliği konusunda ise görüntülerin isimsiz hâle getirildiği ve hastane dışına çıkarılmadığı açıklandı."
        ],
        [
         "Spiker",
         "Sistemin önümüzdeki yıl ildeki üç hastanede daha kullanılması planlanıyor."
        ]
       ]
      },
      "qs": [
       {
        "q": "Sistem hastanede bir yıldan uzun süredir kullanılmaktadır.",
        "a": 1,
        "e": "Yanlış: tizim «altı aydır» — olti oydan beri sinovda."
       },
       {
        "q": "Sistem sayesinde raporların hazırlanma süresi kısalmıştır.",
        "a": 0,
        "e": "Doğru: hisobot muddati ikki kundan yarim kunga tushgan."
       },
       {
        "q": "Hastaya kesin tanıyı yapay zekâ sistemi koymaktadır.",
        "a": 1,
        "e": "Yanlış: «kesin kararı her zaman bir uzman doktor» beradi, tizim faqat yordamchi."
       },
       {
        "q": "Sistem, doktorların ilk incelemede fark etmediği bazı vakaları tespit etmiştir.",
        "a": 0,
        "e": "Doğru: shifokorlar eʼtibordan qochirgan 12 ta erta bosqich holatini topgan."
       },
       {
        "q": "Doktorlar, sistemin işaretlediği vakaları ayrıca kontrol etmektedir.",
        "a": 0,
        "e": "Doğru: yolgʻon signallar sababli shifokorlar har bir belgini birma-bir tekshiradi."
       },
       {
        "q": "Sistemin gelecek yıl ülkedeki bütün hastanelerde kullanılması planlanmaktadır.",
        "a": 1,
        "e": "Yanlış: faqat viloyatdagi yana uchta kasalxonada."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
      "o": [
       "Yapay zekâ sayesinde kazanılan zaman",
       "Makineye fazla güvenmenin bedeli",
       "Yaratıcılıkta yeni bir ortak",
       "Kişisel verilerin korunması kaygısı",
       "Yapay zekânın dil öğrenmeye katkısı",
       "Robotların fabrikalarda işçilerin yerini alması"
      ],
      "audio": {
       "cast": {
        "Leyla": "f",
        "Burak": "m",
        "Selma": "f",
        "Emre": "m"
       },
       "lines": [
        [
         "Leyla",
         "Geçen ay bir sunum hazırlarken istatistikleri bir sohbet robotundan aldım. Rakamlar o kadar ikna edici görünüyordu ki kontrol etmeye gerek duymadım. Toplantıda müdürümüz bir rakamın kaynağını sorunca cevap veremedim; sonradan o istatistiğin hiç var olmadığını öğrendim. O gün çok mahcup oldum. Artık yapay zekâdan aldığım her bilgiyi mutlaka güvenilir bir kaynaktan doğruluyorum."
        ],
        [
         "Burak",
         "Ben bir müzisyenim ve uzun süre yapay zekâya mesafeli durdum. Ama bir gün bir melodide tıkanıp kaldım. Uygulamadan bu melodiye farklı devamlar önermesini istedim. Önerilerin hiçbirini olduğu gibi kullanmadım, ama biri aklıma bambaşka bir fikir getirdi. Şimdi onu bir rakip değil, fikir alışverişi yaptığım bir çalışma arkadaşı gibi görüyorum."
        ],
        [
         "Selma",
         "Bir muhasebe bürosunda çalışıyorum. Eskiden faturaları tek tek bilgisayara girmek günde üç saatimi alırdı. Şirketimiz faturaları okuyup sisteme otomatik olarak işleyen bir program kullanmaya başladı. Ben de artık o saatleri müşterilerle görüşmeye ve onlara danışmanlık yapmaya ayırıyorum. İşim hem daha keyifli hem de daha verimli hâle geldi."
        ],
        [
         "Emre",
         "Akıllı saatim uykumu, nabzımı, hatta kaç adım attığımı kaydediyor. Bir gün bir sigorta şirketinden bana özel bir teklif geldi ve teklifte spor alışkanlıklarımdan söz ediliyordu. Bu bilgileri nereden öğrendiklerini düşününce tüylerim diken diken oldu. Uygulamanın gizlilik ayarlarını açtığımda verilerimin başka şirketlerle paylaşıldığını gördüm. Hemen paylaşımların hepsini kapattım."
        ]
       ]
      },
      "qs": [
       {
        "q": "1. konuşmacı (Leyla)",
        "a": 1,
        "e": "Leyla chat-bot bergan statistikani tekshirmagan, u esa mavjud boʻlmagan ekan: B — mashinaga haddan tashqari ishonishning narxi."
       },
       {
        "q": "2. konuşmacı (Burak)",
        "a": 2,
        "e": "Burak musiqachi: ilova takliflaridan yangi gʻoya olgan, uni ish hamkoridek koʻradi: C — ijodda yangi hamkor."
       },
       {
        "q": "3. konuşmacı (Selma)",
        "a": 0,
        "e": "Selma kuniga uch soat schyotlarni kiritardi, endi dastur qiladi, u esa mijozlar bilan ishlaydi: A — tejalgan vaqt."
       },
       {
        "q": "4. konuşmacı (Emre)",
        "a": 3,
        "e": "Emre aqlli soati maʼlumotlari boshqa kompaniyalarga uzatilganini koʻrgan: D — shaxsiy maʼlumotlar xavotiri. Ortiqcha: E va F."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
      "map": {
       "w": 370,
       "h": 200,
       "gate": {
        "t": "Giriş Kapısı",
        "x": 147,
        "y": 182,
        "w": 76,
        "h": 16
       },
       "paths": [
        [
         185,
         182,
         185,
         40
        ],
        [
         30,
         100,
         340,
         100
        ]
       ],
       "named": [
        {
         "t": "Konferans Salonu",
         "x": 130,
         "y": 6,
         "w": 110,
         "h": 30,
         "fs": 8
        }
       ],
       "marks": [
        {
         "t": "Danışma",
         "x": 185,
         "y": 150,
         "r": 15
        }
       ],
       "boxes": [
        {
         "l": "A",
         "x": 16,
         "y": 10,
         "w": 100,
         "h": 40
        },
        {
         "l": "B",
         "x": 16,
         "y": 56,
         "w": 100,
         "h": 36
        },
        {
         "l": "C",
         "x": 16,
         "y": 112,
         "w": 100,
         "h": 64
        },
        {
         "l": "D",
         "x": 254,
         "y": 10,
         "w": 100,
         "h": 40
        },
        {
         "l": "E",
         "x": 254,
         "y": 56,
         "w": 100,
         "h": 36
        },
        {
         "l": "F",
         "x": 254,
         "y": 112,
         "w": 100,
         "h": 64
        },
        {
         "l": "G",
         "x": 130,
         "y": 50,
         "w": 40,
         "h": 40
        },
        {
         "l": "H",
         "x": 206,
         "y": 112,
         "w": 40,
         "h": 40
        }
       ],
       "img": {
        "src": "img/mock/b6-kroki.jpg",
        "w": 1000,
        "h": 562,
        "alt": "Kroki: Giriş Kapısı, Danışma, Ana Koridor, Yan Koridor, Konferans Salonu; A–H harfli salonlar"
       }
      },
      "audio": {
       "cast": {
        "Görevli": "m"
       },
       "lines": [
        [
         "Görevli",
         "Teknoloji fuarına hoş geldiniz! Şu anda giriş kapısının hemen önündeki danışma masasındasınız. Ana koridorun sonunda gördüğünüz yer konferans salonu."
        ],
        [
         "Görevli",
         "Danışmanın hemen sağındaki küçük stant robotik alanı; orada öğrencilerin yaptığı robotları deneyebilirsiniz."
        ],
        [
         "Görevli",
         "Ana koridorda ilerleyip ilk kavşakta sola dönün; koridorun sonunda, sol tarafınızda kalan büyük salon akıllı ev teknolojilerine ayrıldı."
        ],
        [
         "Görevli",
         "Kavşaktan sağa dönüp koridorun sonuna kadar giderseniz, sağ tarafınızdaki büyük salonda oyun ve sanal gerçeklik alanını bulursunuz."
        ],
        [
         "Görevli",
         "Kavşaktan dümdüz devam edip konferans salonuna doğru yürürken hemen solunuzdaki küçük stant ise yapay zekâ girişimlerine ait."
        ],
        [
         "Görevli",
         "Son olarak sağlık teknolojileri, konferans salonunun sağında, fuarın sağ üst köşesindeki stantta. Saat on dörtte konferans salonunda yapay zekâ ve etik konulu bir panel var; kaçırmayın!"
        ]
       ]
      },
      "qs": [
       {
        "q": "Robotik alanı",
        "a": 7,
        "e": "«Danışmanın hemen sağındaki küçük stant» — maʼlumot stolining darhol oʻng tomonida: H."
       },
       {
        "q": "Akıllı ev teknolojileri",
        "a": 2,
        "e": "Chorrahada chapga (gʻarbga) burilib yoʻlak oxirigacha — chap tomondagi katta zal (janub): C."
       },
       {
        "q": "Oyun ve sanal gerçeklik",
        "a": 5,
        "e": "Chorrahadan oʻngga (sharqqa) — yoʻlak oxirida oʻng tomondagi katta zal (janub): F."
       },
       {
        "q": "Yapay zekâ girişimleri",
        "a": 6,
        "e": "Chorrahadan toʻgʻri konferensiya zaliga qarab yurganda darhol chapdagi kichik stend: G."
       },
       {
        "q": "Sağlık teknolojileri",
        "a": 3,
        "e": "Konferensiya zalining oʻng tomonida, yarmarkaning oʻng yuqori burchagida: D. Ortiqcha: A, B, E."
       }
      ]
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Öğretmen ödevden neden şüphelenmiştir?",
        "o": [
         "Ödev teslim tarihinden sonra gönderildiği için",
         "Bazı paragraflar öğrencinin üslubuna benzemediği için",
         "Ödevde çok fazla dil bilgisi hatası olduğu için"
        ],
        "a": 1,
        "e": "«Dil çok akıcı, ama bazı paragraflar senin üslubuna hiç benzemiyor»: B.",
        "h": "1-suhbat · Uy vazifasida sunʼiy intellekt",
        "audio": {
         "cast": {
          "Elif Hoca": "f",
          "Kerem": "m"
         },
         "lines": [
          [
           "Elif Hoca",
           "Kerem, ödevini okudum. Dil çok akıcı, ama bazı paragraflar senin üslubuna hiç benzemiyor. Yapay zekâ kullandın mı?"
          ],
          [
           "Kerem",
           "Açıkçası evet hocam. Ama metni ona yazdırmadım; önce kendim yazdım, sonra dil bilgisi hatalarımı düzeltmesini istedim. Galiba bazı cümleleri de baştan yazmış."
          ],
          [
           "Elif Hoca",
           "Yapay zekâ kullanmak yasak değil, ama bunu ödevin sonunda belirtmen gerekiyordu. Okulumuzun kuralı bu."
          ],
          [
           "Kerem",
           "Bilmiyordum, özür dilerim. Ne yapmamı istersiniz?"
          ],
          [
           "Elif Hoca",
           "Ödevi bu hafta sonuna kadar kendi cümlelerinle yeniden teslim et. Hangi aracı nasıl kullandığını da kısa bir notla açıkla. Sonra derste bana sözlü olarak da anlatırsın."
          ],
          [
           "Kerem",
           "Tamam hocam, teşekkür ederim."
          ]
         ]
        }
       },
       {
        "q": "Öğretmen öğrenciden ne istemektedir?",
        "o": [
         "Ödevi yeniden yazıp kullandığı aracı açıklamasını",
         "Yapay zekâyı bir daha hiç kullanmamasını",
         "Ödevi bir arkadaşıyla birlikte hazırlamasını"
        ],
        "a": 0,
        "e": "«Kendi cümlelerinle yeniden teslim et… hangi aracı nasıl kullandığını açıkla»: A. Sunʼiy intellekt taqiqlanmagan."
       },
       {
        "q": "Kadın, sanal asistandan neden şikâyetçidir?",
        "o": [
         "Asistanın şifresini kendisine sormadan değiştirmiş olması",
         "Asistanın ona hesabıyla ilgili yanlış bakiye bilgisi vermesi",
         "Asistanın aynı soruları sorup onu bir insana yönlendirmemesi"
        ],
        "a": 2,
        "e": "«Sürekli aynı soruları soruyor, bir türlü bir insanla görüşemedim»: C.",
        "h": "2-suhbat · Bank mijozlar xizmati",
        "audio": {
         "cast": {
          "Görevli": "m",
          "Ece": "f"
         },
         "lines": [
          [
           "Görevli",
           "Akıllı Banka müşteri hizmetleri, buyurun."
          ],
          [
           "Ece",
           "Merhaba. Kartımdan bilmediğim bir ödeme çekilmiş. Yarım saattir sanal asistanınızla yazışıyorum, ama sürekli aynı soruları soruyor; bir türlü bir insanla görüşemedim."
          ],
          [
           "Görevli",
           "Yaşadığınız sorun için özür dileriz. Sanal asistanımız şifre ve bakiye gibi basit işlemler için tasarlandı; şüpheli işlemlerde sizi bize yönlendirmesi gerekiyordu. Durumu teknik ekibimize ileteceğim."
          ],
          [
           "Ece",
           "Teşekkür ederim. Peki o ödeme ne olacak?"
          ],
          [
           "Görevli",
           "Kartınızı güvenlik amacıyla şimdi geçici olarak kullanıma kapatıyorum. İtiraz kaydınızı da oluşturdum; inceleme on iş günü içinde sonuçlanacak. Yeni kartınız üç gün içinde adresinize gelecek."
          ],
          [
           "Ece",
           "Anladım. Umarım bir daha böyle bir şey yaşamam."
          ]
         ]
        }
       },
       {
        "q": "Görevli hangi işlemi hemen yapmıştır?",
        "o": [
         "Ödenen parayı müşteriye iade etmiştir.",
         "Kartı geçici olarak kullanıma kapatmıştır.",
         "Müşteriyi bankanın şubesine davet etmiştir."
        ],
        "a": 1,
        "e": "«Kartınızı… şimdi geçici olarak kullanıma kapatıyorum»: B. Pul qaytarilmagan — eʼtiroz 10 ish kunida koʻriladi."
       },
       {
        "q": "Murat Bey’e göre sürücüsüz araçların önündeki asıl engel nedir?",
        "o": [
         "Yazılımın beklenmedik durumları yorumlamakta zorlanması",
         "Araçların çok pahalı olması ve az sayıda üretilmesi",
         "İnsanların bu araçlara binmekten korkması ve çekinmesi"
        ],
        "a": 0,
        "e": "«Asıl sorun teknoloji değil, belirsiz durumlar» — bolaning yoʻlga chiqishi, politsiyaning qoʻl ishorasi: A.",
        "h": "3-suhbat · Haydovchisiz avtomobillar",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Murat Bey": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Murat Bey, sürücüsüz otomobillerin şehir trafiğinde yaygınlaşması ne kadar zaman alacak?"
          ],
          [
           "Murat Bey",
           "Teknik olarak bu araçların büyük kısmı bugün de kendi kendine gidebiliyor. Ama asıl sorun teknoloji değil, belirsiz durumlar: bir çocuğun aniden yola fırlaması ya da bir trafik polisinin el işaretiyle yön göstermesi gibi."
          ],
          [
           "Sunucu",
           "Yani yazılım bu tür durumları henüz tam olarak yorumlayamıyor."
          ],
          [
           "Murat Bey",
           "Aynen öyle. Bir de hukuki boyut var: bir kaza olduğunda sorumlu kim olacak? Araç sahibi mi, üretici mi, yazılımı yapan şirket mi? Yasalar bu soruya henüz net bir cevap vermiyor."
          ],
          [
           "Sunucu",
           "Peki bu araçları ilk nerede göreceğiz?"
          ],
          [
           "Murat Bey",
           "Bence önce limanlar, havalimanları ve büyük depolar gibi kapalı alanlarda. Bu alanlarda yayalar az ve rotalar belli olduğu için risk çok daha düşük."
          ]
         ]
        }
       },
       {
        "q": "Murat Bey, sürücüsüz araçların ilk olarak nerelerde kullanılacağını düşünmektedir?",
        "o": [
         "Şehir merkezlerindeki kalabalık caddelerde",
         "Okul servislerinde ve toplu taşıma otobüslerinde",
         "Yayaların az, rotaların belli olduğu kapalı alanlarda"
        ],
        "a": 2,
        "e": "Portlar, aeroportlar, omborlar — piyodalar kam, yoʻnalishlar maʼlum: C."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "audio": {
       "cast": {
        "Mehmet Bey": "m"
       },
       "lines": [
        [
         "Mehmet Bey",
         "Bugün yapay zekâ sistemlerinin belki de en az konuşulan ama en önemli sorunlarından birini ele alacağız: algoritmik ön yargı."
        ],
        [
         "Mehmet Bey",
         "Yaygın bir yanılgıya göre makineler tarafsızdır; çünkü duyguları yoktur ve yalnızca verilere dayanarak karar verirler."
        ],
        [
         "Mehmet Bey",
         "Oysa sorun tam da buradadır: makine öğrenmesi sistemleri geçmişte üretilmiş verilerden öğrenir ve bu veriler toplumdaki eşitsizlikleri de içinde taşır."
        ],
        [
         "Mehmet Bey",
         "Bir örnek vereyim. Bir şirket, iş başvurularını değerlendirmek için geçmiş on yılın işe alım kayıtlarıyla bir sistem eğitti. O dönemde teknik pozisyonlara çoğunlukla erkekler alındığı için sistem, kadın adayların özgeçmişlerini sistematik olarak daha düşük puanladı."
        ],
        [
         "Mehmet Bey",
         "Dikkat edin: kimse sisteme kadınları elemesini söylememişti; sistem bu örüntüyü verilerden kendiliğinden çıkardı."
        ],
        [
         "Mehmet Bey",
         "Şirket sorunu fark edince cinsiyet bilgisini verilerden sildi, ama bu da yetmedi; çünkü sistem bazı okulların ve kulüplerin isimlerinden cinsiyeti dolaylı olarak tahmin edebiliyordu."
        ],
        [
         "Mehmet Bey",
         "Bu durum bize önemli bir ders veriyor: ön yargıyı yalnızca bir değişkeni silerek ortadan kaldıramayız."
        ],
        [
         "Mehmet Bey",
         "Peki çözüm ne? Birincisi, eğitim verilerinin farklı toplumsal grupları dengeli biçimde temsil etmesi gerekir. İkincisi, sistemler kullanıma sunulmadan önce farklı gruplar için ayrı ayrı test edilmelidir."
        ],
        [
         "Mehmet Bey",
         "Üçüncüsü ve belki de en önemlisi, insan hayatını doğrudan etkileyen kararlarda son sözün bir insanda olması ve kararın gerekçesinin açıklanabilir olmasıdır."
        ],
        [
         "Mehmet Bey",
         "Unutmayalım ki algoritmalar bir aynadır; bize çoğu zaman kendi ön yargılarımızı daha büyük bir ölçekte gösterirler."
        ]
       ]
      },
      "qs": [
       {
        "q": "Konuşmacıya göre «makineler tarafsızdır» düşüncesi neden yanıltıcıdır?",
        "o": [
         "Makinelerin de insanlar gibi duygulara ve fikirlere sahip olması",
         "Sistemler, toplumsal eşitsizlikleri içeren geçmiş verilerden öğrendiği için",
         "Makinelerin çok az ve güncelliğini yitirmiş veriyle çalışması"
        ],
        "a": 1,
        "e": "«Geçmişte üretilmiş verilerden öğrenir ve bu veriler toplumdaki eşitsizlikleri de içinde taşır»: B."
       },
       {
        "q": "Örnekteki işe alım sistemi kadın adayları neden düşük puanlamıştır?",
        "o": [
         "Şirket yöneticileri sisteme açıkça böyle bir talimat verdiği için",
         "Kadın adayların başvuru formlarını eksik ve hatalı doldurması",
         "Geçmişte teknik pozisyonlara çoğunlukla erkekler alındığı için"
        ],
        "a": 2,
        "e": "Oʻtgan oʻn yilda texnik lavozimlarga asosan erkaklar olingan, tizim shu qolipni oʻrgangan: C. «Kimse sisteme… söylememişti» — A notoʻgʻri."
       },
       {
        "q": "Cinsiyet bilgisinin verilerden silinmesi sorunu neden çözmemiştir?",
        "o": [
         "Sistem cinsiyeti başka bilgilerden dolaylı olarak çıkarabildiği için",
         "Silme işlemi teknik olarak imkânsız ve çok pahalı olduğu için",
         "Adaylar cinsiyetlerini özgeçmişlerine yeniden ve açıkça yazdığı için"
        ],
        "a": 0,
        "e": "Tizim maktab va klub nomlaridan jinsni bilvosita taxmin qilgan: A."
       },
       {
        "q": "Konuşmacının örnekten çıkardığı ders hangisidir?",
        "o": [
         "Yapay zekâ işe alımda hiçbir zaman kullanılmamalıdır.",
         "Ön yargı, tek bir değişkeni silmekle ortadan kalkmaz.",
         "Teknik işlerde erkek adaylar daha başarılıdır."
        ],
        "a": 1,
        "e": "«Ön yargıyı yalnızca bir değişkeni silerek ortadan kaldıramayız»: B."
       },
       {
        "q": "Aşağıdakilerden hangisi konuşmacının önerdiği çözümlerden biri değildir?",
        "o": [
         "Sistemlerin farklı gruplar için ayrı ayrı test edilmesi",
         "Önemli kararlarda son sözün bir insanda olması",
         "Yapay zekâ sistemlerinin tamamen yasaklanması"
        ],
        "a": 2,
        "e": "Notiq muvozanatli maʼlumot, alohida sinov va soʻnggi soʻz insonda boʻlishini taklif qiladi; taqiqlashni emas: C."
       },
       {
        "q": "Konuşmacı algoritmaları neden bir aynaya benzetmektedir?",
        "o": [
         "Toplumun ön yargılarını daha büyük bir ölçekte yansıttıkları için",
         "Her kullanıcıya ve her ülkeye farklı sonuçlar gösterdikleri için",
         "Zamanla kendi hatalarını görüp kendileri düzelttikleri için"
        ],
        "a": 0,
        "e": "«Bize çoğu zaman kendi ön yargılarımızı daha büyük bir ölçekte gösterirler»: A."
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
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
      "title": "Akıllı Asistanlar Hayatımızda",
      "text": "Birkaç yıl öncesine kadar bilim kurgu filmlerinde gördüğümüz sesli asistanlar, bugün pek çok evin (1) ___ bir parçası oldu. Mutfakta yemek yaparken tarif sormak, sabah alarmı kurmak ya da en sevdiğimiz şarkıyı çaldırmak için artık bir düğmeye (2) ___ bile gerek yok.\n\nBu asistanlar, söylediklerimizi anlamak için büyük miktarda veriyle (3) ___ yapay zekâ modellerini kullanıyor. Ne kadar çok kullanırsak alışkanlıklarımızı o kadar iyi öğreniyorlar. Örneğin her sabah aynı saatte haberleri dinleyen birine, bir süre sonra haber bültenini kendiliğinden önerebiliyorlar.\n\nAncak bu kolaylığın bir (4) ___ de var. Asistanların bizi duyabilmesi için sürekli dinleme modunda olması, pek çok kişide gizlilik kaygısı yaratıyor. Uzmanlar, ses kayıtlarının saklanıp saklanmadığını cihazın ayarlarından düzenli olarak (5) ___ öneriyor.\n\nYaşlılar ve görme engelliler için ise sesli asistanlar gerçek bir (6) ___ niteliği taşıyor. İlaç saatlerini hatırlatan, telefonla arama yapan ve gazete haberlerini okuyan bir asistan, onların hayatını önemli ölçüde kolaylaştırıyor.",
      "o": [
       "eğitilmiş",
       "yardımcı",
       "dokunmak",
       "vazgeçilmez",
       "kontrol etmeyi",
       "eskimiş",
       "bedeli",
       "basmaya"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 3,
        "e": "«Pek çok evin vazgeçilmez bir parçası» — koʻp uylarning ajralmas qismi."
       },
       {
        "q": "2. boşluk",
        "a": 7,
        "e": "«Bir düğmeye basmaya bile gerek yok» — «gerek yok» oldidan -maya shakli kerak: «basmaya». «Dokunmak» shakli mos emas."
       },
       {
        "q": "3. boşluk",
        "a": 0,
        "e": "«Büyük miktarda veriyle eğitilmiş yapay zekâ modelleri» — katta maʼlumot bilan oʻrgatilgan modellar."
       },
       {
        "q": "4. boşluk",
        "a": 6,
        "e": "«Bu kolaylığın bir bedeli de var» — bu qulaylikning narxi ham bor: keyin maxfiylik xavotiri."
       },
       {
        "q": "5. boşluk",
        "a": 4,
        "e": "«Düzenli olarak kontrol etmeyi öneriyor» — muntazam tekshirishni tavsiya qiladi."
       },
       {
        "q": "6. boşluk",
        "a": 1,
        "e": "«Gerçek bir yardımcı niteliği taşıyor» — haqiqiy yordamchi. Ortiqcha: «dokunmak», «eskimiş»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
      "o": [
       "Bilgisayarım çöktü ve içinde tezimin tek kopyası vardı; ne yapacağımı bilmiyorum.",
       "Gün boyu ekrana bakmaktan gözlerim ve zihnim yoruldu; birkaç gün her şeyden uzaklaşmak istiyorum.",
       "Babam yetmiş yaşında; telefonla gelen sahte kampanya mesajlarına kanmasından korkuyoruz.",
       "Yeni bir dizüstü bilgisayar almak istiyorum, ama hangi modelin bana uygun olduğunu bilmiyorum.",
       "Muhasebeciyim, ama mesleğimi değiştirip yazılımcı olmak istiyorum; sıfırdan başlamam gerek.",
       "Oğlum ve arkadaşları okulda bir robot yaptı; onu başka okulların robotlarıyla karşılaştırmak istiyorlar.",
       "Akşamları evde değilken ısıtmayı ve ışıkları telefonumdan kontrol etmek istiyorum.",
       "Kızım için çocuklara uygun, eğitici bir tablet oyunu arıyorum.",
       "İki dil biliyorum; çevirmenliğin yapay zekâyla nasıl değiştiğini öğrenip bu alanda çalışmak istiyorum.",
       "Yapay zekâyla verilen kararların adil olup olmadığını uzmanlardan dinlemek istiyorum."
      ],
      "qs": [
       {
        "q": "KODLAMA KAMPI — Hiç programlama bilmeyenler için on iki haftalık yoğun yazılım eğitimi. Hafta içi akşamları ve cumartesi günleri. Mezunlarımıza iş bulma desteği!",
        "a": 4,
        "e": "Dasturlashni bilmaydiganlar uchun 12 haftalik kurs — kasbini oʻzgartirmoqchi boʻlgan buxgalter: E."
       },
       {
        "q": "YAŞLILAR İÇİN DİJİTAL OKURYAZARLIK — Akıllı telefon kullanmayı, görüntülü arama yapmayı ve dolandırıcılara karşı korunmayı öğrenin. 60 yaş üstüne ücretsiz.",
        "a": 2,
        "e": "Firibgarlardan himoyalanish, 60 yoshdan oshganlar — yolgʻon xabarlarga aldanishidan qoʻrqilgan 70 yoshli ota: C."
       },
       {
        "q": "VERİ KURTARMA MERKEZİ — Bozulan diskler, silinen fotoğraflar, çalışmayan telefonlar. Verilerinizi kurtaramazsak ücret almıyoruz!",
        "a": 0,
        "e": "Maʼlumotni tiklash — kompyuteri buzilib, dissertatsiyasining yagona nusxasi qolib ketgan odam: A."
       },
       {
        "q": "YAPAY ZEKÂ VE ETİK SÖYLEŞİSİ — Algoritmalar adil mi? Hukukçu ve mühendis konuklarımızla tartışıyoruz. Cuma 19.00, Kültür Merkezi. Katılım ücretsiz.",
        "a": 9,
        "e": "Algoritmlar adolatlimi — sunʼiy intellekt qarorlari haqida mutaxassislarni tinglamoqchi boʻlgan odam: J."
       },
       {
        "q": "AKILLI EV KURULUMU — Işıklarınızı, ısıtmanızı ve güvenlik kameralarınızı tek uygulamadan yönetin. Ücretsiz keşif, aynı gün kurulum.",
        "a": 6,
        "e": "Chiroq va isitishni bitta ilovadan boshqarish — uyda boʻlmaganda telefondan boshqarmoqchi boʻlgan odam: G."
       },
       {
        "q": "ÇEVİRİ ATÖLYESİ — Makine çevirisi editörlüğüne giriş: yapay zekânın yaptığı çevirileri nasıl kontrol eder ve düzeltiriz? Dil bilen herkese açık, sertifikalı.",
        "a": 8,
        "e": "Mashina tarjimasini tahrirlash — ikki til biladigan va tarjimonlikda ishlamoqchi boʻlgan odam: I."
       },
       {
        "q": "ROBOTİK YARIŞMASI — Lise öğrencileri, kendi robotlarınızla şehir finaline katılın! Kayıtlar okul öğretmenleri aracılığıyla yapılır. Birincilere yurt dışı gezisi.",
        "a": 5,
        "e": "Robotlar musobaqasi — oʻz robotini boshqa maktablarnikiga solishtirmoqchi boʻlgan oʻquvchilar: F."
       },
       {
        "q": "DİJİTAL DETOKS KAMPI — Telefonsuz, internetsiz üç gün: doğa yürüyüşleri, meditasyon ve el sanatları. Ekran yorgunluğuna son!",
        "a": 1,
        "e": "Telefon va internetsiz uch kun — ekrandan charchagan odam: B. Ortiqcha: D va H."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
      "title": "Yapay Zekâ Gündelik Hayatı Nasıl Değiştiriyor?",
      "o": [
       "Sağlıkta Erken Teşhis",
       "Tarımda Akıllı Çözümler",
       "Kişiselleştirilmiş Eğitim Deneyimi",
       "Uzay Turizminin Geleceği",
       "Ulaşımda Trafik Yönetimi",
       "Sanatta İnsan ve Makine İş Birliği",
       "Enerji Tüketiminin Akıllıca Yönetimi",
       "Antik Çağda Otomatik Makineler"
      ],
      "qs": [
       {
        "q": "Radyoloji, yapay zekânın en hızlı geliştiği alanlardan biri. Binlerce röntgen ve tomografi görüntüsüyle eğitilen sistemler, bazı kanser türlerinin belirtilerini insan gözünün fark edemeyeceği kadar erken bir aşamada yakalayabiliyor. Bu sistemler doktorun yerini almıyor; ancak yoğun çalışan uzmanların dikkatini öncelikli vakalara yöneltmelerine yardım ediyor. Erken teşhisin tedavi başarısını doğrudan etkilediği düşünüldüğünde, bu katkı hayati önem taşıyor.",
        "a": 0,
        "e": "Rentgen, kasallik belgilarini erta aniqlash: A.",
        "h": "I. paragraf"
       },
       {
        "q": "Geniş arazilerde çalışan çiftçiler, artık tarlalarının her köşesini tek tek dolaşmak zorunda değil. Dronlarla çekilen görüntüleri analiz eden yazılımlar, hangi bölgede su eksikliği olduğunu ya da hastalık başladığını gösterebiliyor. Böylece gübre ve ilaç yalnızca ihtiyaç duyulan yere uygulanıyor. Bu yöntem hem maliyetleri düşürüyor hem de toprağın ve yeraltı sularının gereksiz kimyasallarla kirlenmesini önlüyor.",
        "a": 1,
        "e": "Fermerlar, dalalar, dronlar, oʻgʻit: B.",
        "h": "II. paragraf"
       },
       {
        "q": "Büyük şehirlerde trafik ışıkları çoğu zaman sabit bir programla çalışır; yol boş olsa bile sürücüler kırmızı ışıkta beklemek zorunda kalır. Yeni nesil sistemler ise kavşaklardaki kameralardan gelen verileri anlık olarak değerlendirerek ışık sürelerini araç yoğunluğuna göre ayarlıyor. Bazı şehirlerde yapılan denemelerde ortalama bekleme süresinin dörtte bir oranında azaldığı ve buna bağlı olarak egzoz emisyonlarının da düştüğü bildiriliyor.",
        "a": 4,
        "e": "Svetoforlar, chorrahalar, kutish vaqti: E.",
        "h": "III. paragraf"
       },
       {
        "q": "Her öğrencinin öğrenme hızı ve zorlandığı konular farklıdır. Yapay zekâ destekli eğitim platformları, öğrencinin cevaplarını analiz ederek ona uygun alıştırmalar ve açıklamalar sunuyor. Bir konuyu kavrayan öğrenci beklemeden ilerleyebilirken, zorlanan öğrenci farklı örneklerle desteklenebiliyor. Öğretmenler ise platformun hazırladığı raporlar sayesinde hangi öğrencinin bireysel ilgiye ihtiyaç duyduğunu kolayca görebiliyor.",
        "a": 2,
        "e": "Har bir oʻquvchiga mos mashqlar: C.",
        "h": "IV. paragraf"
       },
       {
        "q": "Bazı ressamlar ve besteciler yapay zekâyı bir tehdit olarak görse de, giderek artan sayıda sanatçı onu yaratıcı sürecin bir parçası hâline getiriyor. Bir besteci, yazılımın ürettiği yüzlerce melodi taslağı arasından seçim yapıp onları kendi üslubuyla işleyebiliyor. Burada makine sınırsız seçenek sunan bir yardımcı, insan ise anlam ve duygu katan asıl yaratıcı konumunda. Eleştirmenler ise bu eserlerde emeğin kime ait olduğu sorusunun hâlâ cevapsız olduğunu hatırlatıyor.",
        "a": 5,
        "e": "Rassomlar, bastakorlar, mashina — yordamchi, inson — asl ijodkor: F.",
        "h": "V. paragraf"
       },
       {
        "q": "Elektrik şebekelerinde en büyük sorunlardan biri, tüketimin gün içinde ani dalgalanmalar göstermesidir. Yapay zekâ sistemleri hava durumunu, tatil günlerini ve geçmiş tüketim verilerini birlikte değerlendirerek ertesi günün elektrik ihtiyacını büyük bir doğrulukla tahmin edebiliyor. Bu sayede santraller gereksiz yere çalıştırılmıyor; güneş ve rüzgâr enerjisinden elde edilen elektrik de daha verimli biçimde dağıtılıyor.",
        "a": 6,
        "e": "Elektr isteʼmolini oldindan bilish: G. Ortiqcha: D va H.",
        "h": "VI. paragraf"
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "B2",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "Gerçek ile Sahtenin Sınırında",
      "text": "Birkaç yıl öncesine kadar bir videoyu kanıt olarak gösterdiğimizde tartışma genellikle sona ererdi. Bugün ise durum değişti. «Derin sahte» olarak adlandırılan teknoloji sayesinde, bir kişinin yüzünü ve sesini taklit eden videolar birkaç saat içinde, üstelik çoğu zaman ücretsiz uygulamalarla üretilebiliyor.\n\nBu teknolojinin her kullanımı kötü niyetli değil. Sinema endüstrisi, yaşlı oyuncuları gençleştirmek ya da farklı dillerdeki dublajlarda dudak hareketlerini sese uydurmak için benzer yöntemlerden yararlanıyor. Bazı müzeler de tarihî kişilikleri «konuşturarak» ziyaretçilerin ilgisini çekmeye çalışıyor.\n\nNe var ki asıl tehlike, bu araçların aldatmak için kullanılması. Ünlü kişileri hiç söylemedikleri sözleri söylüyormuş gibi gösteren videolar sosyal medyada hızla yayılıyor. Araştırmalar, yanlış haberlerin doğru haberlere göre çok daha hızlı paylaşıldığını, yalanlamaların ise aynı kitleye çoğu zaman hiç ulaşmadığını ortaya koyuyor. Dolandırıcılar da bir şirket yöneticisinin sesini taklit ederek çalışanlardan para transferi yapmalarını isteyebiliyor.\n\nPeki sahte bir videoyu nasıl anlayabiliriz? Uzmanlar, göz kırpma sıklığındaki doğal olmayan değişiklikleri, yüz ile boyun arasındaki renk farklarını ve ses ile dudak hareketleri arasındaki küçük uyumsuzlukları dikkate almayı öneriyor. Ancak teknoloji geliştikçe bu ipuçları da giderek azalıyor. Bu nedenle en güvenilir yöntem, şaşırtıcı bir içerikle karşılaştığımızda önce kaynağını sorgulamak ve haberi güvenilir yayın kuruluşlarından doğrulamaktır. Bazı ülkeler, yapay zekâyla üretilen içeriklerin açıkça etiketlenmesini zorunlu kılan yasalar hazırlıyor.",
      "qs": [
       {
        "q": "Metnin ilk paragrafında vurgulanan değişiklik nedir?",
        "o": [
         "Videoların kolayca taklit edilebildiği için artık kesin kanıt sayılmaması",
         "Video çekmenin eskisinden çok daha pahalı ve zahmetli hâle gelmesi",
         "İnsanların artık video yerine yazılı haberleri tercih etmesi",
         "Sosyal medyada video paylaşmanın birçok ülkede yasaklanması"
        ],
        "a": 0,
        "e": "Avval video dalil boʻlardi, endi yuz va ovozni bir necha soatda taqlid qilish mumkin: A."
       },
       {
        "q": "Yazar, derin sahte teknolojisinin olumlu kullanımına örnek olarak neyi göstermektedir?",
        "o": [
         "Şirket yöneticilerinin seslerini taklit etmeyi",
         "Filmlerde dublajı dudak hareketlerine uydurmayı",
         "Ünlülerin sözlerini değiştirmeyi",
         "Yanlış haberleri yalanlamayı"
        ],
        "a": 1,
        "e": "Kino sanoati dublyajda lab harakatini ovozga moslaydi: B. A — firibgarlik misoli."
       },
       {
        "q": "Metne göre yanlış haberlerle ilgili hangisi doğrudur?",
        "o": [
         "Yanlış haberler, doğru haberlere göre daha yavaş ve daha dar bir alanda yayılır.",
         "Yalanlamalar, yanlış haberi gören herkese kısa sürede ve eksiksiz olarak ulaşır.",
         "Yanlış haberler daha hızlı yayılır; yalanlamalar çoğu zaman aynı kitleye ulaşmaz.",
         "Yanlış haberler çoğunlukla yalnızca ünlü kişileri ve siyasetçileri etkiler."
        ],
        "a": 2,
        "e": "«Yanlış haberler… çok daha hızlı paylaşıldığını, yalanlamaların ise aynı kitleye çoğu zaman hiç ulaşmadığını»: C."
       },
       {
        "q": "Yazara göre sahte içeriklere karşı en güvenilir yöntem hangisidir?",
        "o": [
         "Videodaki kişinin göz kırpma sıklığını dikkatle saymak",
         "Yüz ile boyun arasındaki renk ve ışık farkına bakmak",
         "Videoyu yavaşlatarak birkaç kez dikkatle izlemek",
         "İçeriğin kaynağını sorgulayıp güvenilir yerlerden doğrulamak"
        ],
        "a": 3,
        "e": "Belgilar kamayib bormoqda, shuning uchun «en güvenilir yöntem… kaynağını sorgulamak ve… doğrulamaktır»: D."
       },
       {
        "q": "Derin sahte videolar üretmek için her zaman pahalı programlar gerekir.",
        "a": 1,
        "e": "Yanlış: «çoğu zaman ücretsiz uygulamalarla» yaratiladi."
       },
       {
        "q": "Bazı müzeler, tarihî kişileri konuşturmak için bu teknolojiden yararlanmaktadır.",
        "a": 0,
        "e": "Doğru: muzeylar tarixiy shaxslarni «gapirtiradi»."
       },
       {
        "q": "Sahte videoların büyük bölümü siyasi amaçlarla üretilmektedir.",
        "a": 2,
        "e": "Verilmemiş: soxta videolarning qanday maqsadda koʻproq yaratilishi haqida foiz yoki maʼlumot yoʻq."
       },
       {
        "q": "Teknoloji geliştikçe sahte videoları ayırt etmeyi sağlayan ipuçları azalmaktadır.",
        "a": 0,
        "e": "Doğru: «teknoloji geliştikçe bu ipuçları da giderek azalıyor»."
       },
       {
        "q": "Bütün ülkeler, yapay zekâyla üretilen içeriklerin etiketlenmesini zorunlu hâle getirmiştir.",
        "a": 1,
        "e": "Yanlış: faqat «bazı ülkeler» qonun tayyorlayapti."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
      "title": "Yapay Zekâyı Yönetmek",
      "text": "A) Yapay zekâ teknolojilerinin baş döndürücü bir hızla gelişmesi, hükümetleri zor bir ikilemle karşı karşıya bırakıyor. Erken ve katı bir düzenleme yeniliği boğabilir; geç kalınmış bir düzenleme ise toplumu, etkileri henüz tam anlaşılmamış sistemlerin insafına terk edebilir. Teknoloji tarihinde bu gerilimin pek çok örneği vardır, ancak hiçbirinde değişimin hızı bu denli yüksek olmamıştır.\n\nB) Bazı ülkelerin benimsediği risk temelli yaklaşım, yapay zekâ uygulamalarını yol açabilecekleri zararın büyüklüğüne göre sınıflandırmayı öneriyor. Buna göre bir film öneri sistemi ile kredi başvurularını değerlendiren ya da hastalara teşhis koyan bir sistem aynı kurallara tabi tutulmuyor. Yüksek riskli kabul edilen uygulamalar için şeffaflık, insan denetimi ve düzenli bağımsız denetimler zorunlu hâle getiriliyor.\n\nC) Eleştirmenler ise bu yaklaşımın uygulamada sanıldığı kadar kolay olmadığını vurguluyor. Aynı yazılım farklı bağlamlarda bambaşka riskler taşıyabiliyor: bir metin üretme aracı ödev hazırlamak için zararsız görünürken, sahte haber üretmek için kullanıldığında ciddi bir tehdit hâline geliyor. Ayrıca düzenlemelerin getirdiği yüksek uyum maliyetlerinin büyük şirketlere avantaj sağlayıp küçük girişimleri piyasadan silebileceği kaygısı dile getiriliyor.\n\nD) Sorunun bir başka boyutu, teknolojinin sınır tanımamasıdır. Bir ülkede yasaklanan bir uygulama, başka bir ülkedeki sunucular üzerinden kolayca erişilebilir durumda kalabiliyor. Bu nedenle pek çok uzman, iklim değişikliğiyle mücadelede olduğu gibi, yapay zekâ alanında da uluslararası iş birliği olmadan kalıcı bir çözüm bulunamayacağını savunuyor. Ancak ülkelerin ekonomik çıkarlarının farklılığı, ortak kurallar üzerinde uzlaşmayı güçleştiriyor.\n\nE) Belki de en önemli soru, düzenlemenin kimin sesini yansıtacağıdır. Teknik konuların karmaşıklığı, karar süreçlerinin büyük ölçüde mühendislerin ve şirket temsilcilerinin elinde kalmasına yol açabiliyor. Oysa yapay zekânın etkilerini en çok hissedecek olan öğretmenler, sağlık çalışanları, sanatçılar ve sıradan yurttaşlar da bu tartışmanın tarafıdır. Demokratik bir denetim, ancak toplumun farklı kesimlerinin sürece anlamlı biçimde katılmasıyla mümkün olabilir.",
      "qs": [
       {
        "q": "Metnin ana fikri hangisidir?",
        "o": [
         "Yapay zekâ teknolojileri, riskleri nedeniyle tüm ülkelerde tamamen yasaklanmalıdır.",
         "Düzenleme, riskleri, uluslararası boyutu ve toplumsal katılımı birlikte gözetmelidir.",
         "Yapay zekâ düzenlemeleri yalnızca büyük teknoloji şirketlerini ilgilendiren bir konudur.",
         "Risk temelli yaklaşım, yapay zekânın yarattığı bütün sorunları tek başına çözmüştür."
        ],
        "a": 1,
        "e": "Matn tartibga solishning qiyinligi, xavf yondashuvi, uning tanqidi, xalqaro va demokratik jihatlarini koʻrsatadi: B."
       },
       {
        "q": "A paragrafına göre hükümetlerin karşı karşıya kaldığı ikilem nedir?",
        "o": [
         "Erken düzenlemenin yeniliği boğabilmesi, geç düzenlemenin toplumu korumasız bırakması",
         "Yapay zekâya mı yoksa eğitime mi yatırım yapılacağına karar vermek zorunda kalmak",
         "Yerli ve yabancı teknoloji şirketleri arasında hangisini destekleyeceğini seçmek",
         "Teknolojiyi geliştirecek yeterli sayıda mühendis ve uzman bulamamak"
        ],
        "a": 0,
        "e": "«Erken ve katı bir düzenleme yeniliği boğabilir; geç kalınmış bir düzenleme ise toplumu… terk edebilir»: A."
       },
       {
        "q": "C paragrafına göre eleştirmenlerin kaygılarından biri hangisidir?",
        "o": [
         "Film öneri sistemlerinin yüksek riskli sayılması",
         "Bağımsız denetimlerin gereksiz bulunması",
         "Uyum maliyetlerinin küçük girişimleri piyasadan çıkarabilmesi",
         "Metin üretme araçlarının her bağlamda ve her koşulda zararsız olması"
        ],
        "a": 2,
        "e": "«Yüksek uyum maliyetlerinin… küçük girişimleri piyasadan silebileceği kaygısı»: C."
       },
       {
        "q": "Ulusal düzeyde konulan yasaklar, teknolojinin sınır ötesi doğası nedeniyle etkisiz kalabilmektedir.",
        "a": 3,
        "e": "D xatbosh — bir mamlakatda taqiqlangan ilova boshqa davlat serverlari orqali ochiladi."
       },
       {
        "q": "Bir uygulamanın tabi olacağı kurallar, toplum için taşıdığı olası zararın derecesine göre belirlenmelidir.",
        "a": 1,
        "e": "B xatbosh — xavf darajasiga asoslangan yondashuv."
       },
       {
        "q": "Karar süreçlerine yalnızca teknik uzmanların değil, teknolojiden etkilenen geniş kesimlerin de katılması gerekir.",
        "a": 4,
        "e": "E xatbosh — oʻqituvchilar, shifokorlar, sanʼatkorlar, oddiy fuqarolar. Ortiqcha: A va C."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Belediyenizden bir e-posta aldınız:\n\n«Değerli Hemşehrimiz Ali Demir,\n\nBelediyemizin geçen ay hizmete açtığı ‘Akıllı Belediye’ sanal asistanını kullandığınız için teşekkür ederiz. Asistanımız; su arızası bildirimi, vergi ödemesi ve etkinlik bilgisi gibi konularda yirmi dört saat hizmet veriyor.\n\nBazı vatandaşlarımız, asistanın sorularını anlamadığını ve kendilerini bir çalışana yönlendirmediğini belirtti. Sizin deneyiminiz nasıldı? Asistanın hangi yönlerini yararlı bulduğunuzu ve nelerin geliştirilmesi gerektiğini bizimle paylaşır mısınız?\n\nSaygılarımızla,\nBilgi İşlem Müdürlüğü»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Doʻstga xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Doʻstingiz Kerem’ga xat yozing: virtual yordamchi haqida — nimasi foydali boʻldi, nimasi yoqmadi.",
      "tr": "Arkadaşınız Kerem’e bu sanal asistanı kullanma deneyiminizi anlatan bir mektup yazınız. Neleri yararlı bulduğunuzu ve neleri beğenmediğinizi belirtiniz.",
      "m": "Merhaba Kerem! Belediyenin yeni sanal asistanını denedim. Gece yarısı su arızasını bildirmek çok kolaydı, vergimi de birkaç dakikada ödedim. Ama otoparkla ilgili bir soru sorduğumda beni hiç anlamadı ve bir çalışana da bağlamadı. Yine de basit işler için harika. Sen de bir dene, bence işine yarar. Görüşürüz!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|kerem"
       ],
       [
        "Foydali tomonlar",
        "kolay|hızlı|yararlı|faydalı|harika|güzel|ödedim|bildirdim"
       ],
       [
        "Yoqmagan tomonlar",
        "ama|ancak|anlamadı|bağlamadı|sorun|beğenmedim|maalesef"
       ],
       [
        "Maslahat yoki fikr",
        "bence|dene|tavsiye|öner"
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
      "d": "Axborot texnologiyalari boshqarmasiga rasmiy xat yozing: yordamchining foydali tomonlari, muammolar va takliflaringiz.",
      "tr": "Bilgi İşlem Müdürlüğüne bir mektup yazınız. Asistanın yararlı bulduğunuz yönlerini ve karşılaştığınız sorunları anlatınız; asistanın nasıl geliştirilebileceğine dair önerilerde bulununuz.",
      "m": "Sayın Bilgi İşlem Müdürlüğü,\n\nE-postanız için teşekkür ederim. ‘Akıllı Belediye’ sanal asistanıyla ilgili deneyimlerimi paylaşmak isterim.\n\nÖncelikle asistanın yirmi dört saat hizmet vermesi çok yararlı. Geçen hafta gece yarısı sokağımızdaki su arızasını birkaç dakika içinde bildirebildim. Vergi ödeme işlemi de oldukça hızlı ve anlaşılırdı. Ayrıca ödeme sonrasında makbuzun e-posta adresime hemen gönderilmesi çok pratikti.\n\nNe yazık ki daha ayrıntılı sorularda ciddi sorunlar yaşadım. Mahallemizdeki otopark düzenlemesiyle ilgili sorumu asistan üç kez yanlış anladı ve her seferinde aynı genel cevabı verdi. Üstelik beni bir çalışana yönlendirme seçeneği de sunmadı.\n\nBu nedenle asistanın anlayamadığı sorularda vatandaşları otomatik olarak bir belediye çalışanına bağlamasını öneriyorum. Ayrıca sık sorulan sorular listesinin güncellenmesi ve asistanın yaşlılar için sesli kullanım seçeneği sunması da faydalı olacaktır.\n\nÖnerilerimin dikkate alınacağını umuyorum.\n\nSaygılarımla,\nAli Demir",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|müdürlüğü"
       ],
       [
        "Foydali tomonlar",
        "yararlı|faydalı|hızlı|anlaşılır|kolay|bildirebildim"
       ],
       [
        "Muammolar",
        "sorun|yanlış anladı|ne yazık ki|maalesef|sunmadı|anlamadı"
       ],
       [
        "Takliflar",
        "öner|rica|olmalı|gerek|bağlamasını|güncellenmesi|sunması"
       ],
       [
        "Rasmiy ohang",
        "rica|umuyor|dikkate|teşekkür ederim"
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
      "d": "Forumga post yozing: «Sunʼiy intellekt hayotimizni osonlashtiryaptimi yoki yangi muammolar keltirib chiqaryaptimi?» Fikringizni dalil va misollar bilan asoslang.",
      "tr": "Teknolojiyi ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Yapay zekâ hayatımızı kolaylaştırıyor mu, yoksa yeni sorunlar mı yaratıyor?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Yardımcı mı, yeni bir dert mi?\n\nMerhaba arkadaşlar! Yapay zekâyı her gün işimde kullanan biri olarak bu konudaki düşüncelerimi paylaşmak istiyorum.\n\nBence yapay zekâ hayatımızı büyük ölçüde kolaylaştırıyor. Örneğin ben bir pazarlama şirketinde çalışıyorum ve eskiden saatlerimi alan rapor özetlerini artık birkaç dakikada hazırlayabiliyorum. Annem de telefonundaki çeviri uygulaması sayesinde yurt dışındaki torunuyla rahatça konuşabiliyor. Üstelik doktorlar bazı hastalıkları yapay zekâ desteğiyle çok daha erken teşhis edebiliyor. Navigasyon uygulamaları da trafikte kaybettiğimiz zamanı her gün azaltıyor.\n\nÖte yandan bu teknolojinin yarattığı sorunları da görmezden gelemeyiz. Sohbet robotları bazen tamamen uydurma bilgileri büyük bir özgüvenle sunabiliyor. Geçen ay bir arkadaşım ödevinde böyle bir bilgi kullandığı için düşük not aldı. Ayrıca kişisel verilerimizin nasıl toplandığı ve kimlerle paylaşıldığı da belirsiz. Bazı meslek gruplarının işini kaybetme korkusu da oldukça haklı bir kaygı. Özellikle çeviri ve müşteri hizmetleri gibi alanlarda bu değişim şimdiden hissediliyor.\n\nSonuç olarak yapay zekâ kendi başına ne iyi ne de kötü; her şey onu nasıl kullandığımıza bağlı. Bilgiyi kontrol etmeyi bilen bilinçli kullanıcılar ve adil yasalar olursa, faydaları zararlarından çok daha fazla olacaktır. Bu yüzden okullarda da yapay zekâ okuryazarlığı öğretilmeli.\n\nSiz ne düşünüyorsunuz? Yorumlarda deneyimlerinizi paylaşır mısınız?",
      "need": [
       [
        "Mavzu",
        "yapay zekâ|yapay zeka|teknoloji|robot"
       ],
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"
       ],
       [
        "Dalil va misol",
        "örneğin|mesela|çünkü|nedeniyle|sayesinde|bu yüzden|için"
       ],
       [
        "Ikkinchi tomon",
        "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz ne düşünüyorsunuz|sizce|yorum|paylaş|arkadaşlar"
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
      "qs": [
       {
        "q": "Günlük hayatınızda hangi teknolojik cihazları kullanıyorsunuz?",
        "kw": "telefon|bilgisayar|tablet|saat|televizyon|kulaklık|kullan|her gün|iş|ders|cihaz",
        "m": "Günlük hayatımda en çok akıllı telefonumu kullanıyorum. Sabah alarmım, mesajlarım ve haritalarım hep telefonda. İşte ise bütün gün dizüstü bilgisayarla çalışıyorum. Akşamları da kulaklığımla müzik dinleyip bazen tablette film izliyorum."
       },
       {
        "q": "Hiç bir yapay zekâ uygulaması kullandınız mı? Ne için?",
        "kw": "yapay zekâ|yapay zeka|uygulama|kullan|çeviri|soru|özet|ödev|yardım|bilgi|sohbet",
        "m": "Evet, bir sohbet uygulamasını sık sık kullanıyorum. Özellikle Türkçe yazdığım e-postalardaki hataları kontrol etmesi için ona başvuruyorum. Bazen de uzun makaleleri özetletiyorum. Ama verdiği bilgileri her zaman başka kaynaklardan kontrol ediyorum."
       },
       {
        "q": "Telefonunuz olmadan bir gün geçirebilir misiniz?",
        "kw": "telefon|gün|geçir|zor|bağımlı|internet|rahat|kitap|doğa|haber|aile",
        "m": "Açıkçası bu benim için biraz zor olurdu, çünkü işim için sürekli mesajlaşmam gerekiyor. Ama geçen yaz köyde telefonsuz bir hafta sonu geçirdim. İlk saatler huzursuz oldum, sonra kitap okudum ve ailemle daha çok konuştum. Aslında çok iyi geldi."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "robotgarson",
       "insangarson"
      ],
      "lv": "B1",
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|robot|garson|kafe|restoran|müşteri|servis|insan|gülümse|tepsi|karşılaştır|farklı|birinci|ikinci",
        "m": "Birinci resimde bir kafede müşterilere servis yapan bir robot görüyorum. Robotun üzerinde tepsiler var ve masaya doğru ilerliyor. İkinci resimde ise gülümseyen bir garson müşterilerle sohbet ederek kahvelerini getiriyor. Birinci resim daha modern ve ilginç görünüyor, ama ikinci resimdeki ortam bence daha sıcak ve samimi."
       },
       {
        "q": "Sizce restoranlarda robot garsonlar insanların yerini almalı mı?",
        "kw": "robot|garson|restoran|insan|yer|iş|sıcak|samimi|hızlı|maliyet|bence|çünkü",
        "m": "Bence robot garsonlar insanların yerini tamamen almamalı. Robotlar yemeği hızlı taşıyabilir, ama bir garsonun gülümsemesi ve müşteriyle sohbeti restorana sıcaklık katıyor. Ayrıca pek çok insan bu işte çalışarak geçimini sağlıyor."
       },
       {
        "q": "Teknoloji, insanların birbiriyle iletişimini nasıl etkiliyor?",
        "kw": "teknoloji|iletişim|insan|mesaj|görüntülü|uzak|aile|yüz yüze|yalnız|sosyal medya|kolay",
        "m": "Teknoloji iletişimi hem kolaylaştırıyor hem de zayıflatıyor. Uzaktaki ailemizle görüntülü konuşabiliyoruz, bu harika bir şey. Ama aynı masada oturan insanlar bile birbirleri yerine telefonlarına bakıyor. Bence yüz yüze iletişimin değerini unutmamalıyız."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "yzdoktor"
      ],
      "lv": "B2",
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Yapay zekâ en çok hangi alanlarda insanlara yardımcı olabilir?",
         "Sağlığınızla ilgili bir konuda bir doktora mı, yoksa bir yapay zekâ uygulamasına mı danışmayı tercih edersiniz? Neden?",
         "Gelecekte yapay zekânın hayatımızı nasıl değiştireceğini düşünüyorsunuz?"
        ],
        "kw": "yapay zekâ|yapay zeka|doktor|röntgen|hastalık|teşhis|sağlık|eğitim|ulaşım|güven|gelecek|iş|danış|tercih",
        "m": "Resimde bir doktor bilgisayar ekranında bir röntgen görüntüsünü inceliyor. Ekranda yapay zekânın işaretlediği bir bölge var; doktor da bu bölgeye dikkatle bakıyor. Bence yapay zekâ en çok sağlık, eğitim ve ulaşım alanlarında insanlara yardımcı olabilir. Örneğin hastalıkları erken teşhis edebilir ya da her öğrenciye kendi hızında öğrenme imkânı sunabilir. Sağlığımla ilgili bir konuda ise ben yine de bir doktora danışmayı tercih ederim. Yapay zekâ uygulamaları bilgi verebilir, ama beni muayene edemez ve sorumluluk alamaz. Ayrıca bir doktorun bana güven vermesi ve durumumu anlayışla açıklaması benim için çok önemli. Gelecekte yapay zekânın hayatımızın her alanına gireceğini düşünüyorum. Rutin işlerin çoğunu makineler yapacak, insanlar da daha yaratıcı işlere yönelecek. Ama bu değişimin adil olması için hepimizin bu teknolojiyi bilinçli kullanmayı öğrenmesi gerekiyor."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
      "qs": [
       {
        "q": "«Okullarda yapay zekâ kullanımı serbest bırakılmalı mı?»",
        "pro": [
         "Öğrencilerin araştırma yapmasını hızlandırır.",
         "Her öğrenciye kişisel destek sağlar.",
         "Öğrencileri geleceğin iş dünyasına hazırlar."
        ],
        "con": [
         "Öğrenciler düşünmeden hazır cevaplara yönelebilir.",
         "Kopya ve intihal kolaylaşır.",
         "Yanlış bilgiler sorgulanmadan kabul edilebilir."
        ],
        "kw": "yapay zekâ|yapay zeka|okul|öğrenci|öğretmen|serbest|yasak|kopya|intihal|düşün|araştırma|destek|gelecek|kural|bence|öte yandan",
        "m": "Okullarda yapay zekâ kullanımının serbest bırakılıp bırakılmaması, bugün eğitimin en güncel tartışmalarından biri. Serbest bırakılmasını savunanlar, bu araçların öğrencilerin araştırma yapmasını büyük ölçüde hızlandırdığını söylüyor. Ayrıca yapay zekâ, kalabalık sınıflarda öğretmenin her öğrenciyle tek tek ilgilenemediği durumlarda kişisel bir öğretmen gibi destek olabiliyor. Gelecekte hemen her meslekte bu araçlar kullanılacağı için öğrencilerin onları okulda tanıması da önemli. Öte yandan ciddi riskler de var. Öğrenciler düşünmek yerine hazır cevaplara yönelebilir ve ödevlerini tamamen makineye yazdırabilir. Bu da kopya ve intihal sorununu büyütüyor. Üstelik yapay zekâ bazen yanlış bilgiler veriyor ve eleştirel düşünmeyi öğrenmemiş bir öğrenci bunları sorgulamadan kabul edebilir. Bana göre çözüm, yasaklamak ya da tamamen serbest bırakmak değil, açık kurallar koymaktır. Öğrenciler yapay zekâyı hangi amaçla kullandıklarını belirtmeli, öğretmenler de ezber yerine düşünmeyi ölçen ödevler vermeli. Kısacası yapay zekâyı bir kopya aracı değil, bir öğrenme ortağı hâline getirmek okulların elinde."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b7",
   "tr": "7. Bilet",
   "uz": "7-bilet · Zamonaviy kasblar",
   "l": {
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Ofisimiz şehrin merkezinde, metroya çok yakın.",
         "Her gün yeni bir şey öğrenmek beni çok mutlu ediyor.",
         "Geçen ay işe başladım, hâlâ alışmaya çalışıyorum."
        ],
        "a": 1,
        "e": "Savol: «Yeni işinde en çok neyi seviyorsun?» (yangi ishingda nimani koʻproq yoqtirasan?) — har kuni yangi narsa oʻrganish: B.",
        "audio": {
         "cast": {
          "Ayşe": "f"
         },
         "lines": [
          [
           "Ayşe",
           "Yeni işinde en çok neyi seviyorsun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Trafikte kaybettiğim iki saati kendime ayırabiliyorum.",
         "Evimiz iki katlı ve bahçesi oldukça geniş.",
         "Haftada iki gün ofise, üç gün evden çalışıyorum."
        ],
        "a": 0,
        "e": "Savol: «Neden evden çalışmayı tercih ediyorsun?» (nega uydan ishlashni afzal koʻrasan?) — sabab: tirbandlikda yoʻqotadigan ikki soat oʻzimga qoladi: A.",
        "audio": {
         "cast": {
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Neden evden çalışmayı tercih ediyorsun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Mülakat yarın sabah onda, biraz heyecanlıyım.",
         "Mülakata yeni aldığım takım elbisemle gittim.",
         "Sorular zordu ama kendimi iyi ifade ettim."
        ],
        "a": 2,
        "e": "Savol: «Mülakat nasıl geçti?» (ish suhbati qanday oʻtdi?) — oʻtgan zamondagi baho: C. A kelajak haqida.",
        "audio": {
         "cast": {
          "Oya": "f"
         },
         "lines": [
          [
           "Oya",
           "Mülakat nasıl geçti?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Daha önce bir bankada çalışıyordum, orayı özlemiyorum.",
         "İşlerim tıkırında; artık düzenli müşterilerim var.",
         "Serbest çalışanlar vergi ödemek zorunda."
        ],
        "a": 1,
        "e": "Savol: «Serbest çalışmaya başladığından beri işlerin nasıl gidiyor?» — «işlerim tıkırında» — ishlarim joyida, yaxshi ketyapti: B.",
        "audio": {
         "cast": {
          "Cem": "m"
         },
         "lines": [
          [
           "Cem",
           "Serbest çalışmaya başladığından beri işlerin nasıl gidiyor?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Veri analizi alanında iş bulmamı sağladı.",
         "Program altı ay sürdü, hafta sonları ders vardı.",
         "Programın ücreti biraz yüksekti ama taksit yaptılar."
        ],
        "a": 0,
        "e": "Savol: «Bu sertifika programı sana ne kazandırdı?» (bu dastur senga nima berdi?) — natija: maʼlumotlar tahlili sohasida ish topdim: A.",
        "audio": {
         "cast": {
          "Ece": "f"
         },
         "lines": [
          [
           "Ece",
           "Bu sertifika programı sana ne kazandırdı?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Kararımı verdikten sonra kendimi çok rahat hissettim.",
         "Üniversitede iki yıl işletme okudum, sonra bıraktım.",
         "Birkaç farklı alanda staj yaptıktan sonra karar verdim."
        ],
        "a": 2,
        "e": "Savol: «Hangi mesleği seçeceğine nasıl karar verdin?» (qaysi kasbni tanlashga qanday qaror qilding?) — usul: bir necha sohada amaliyot oʻtib: C.",
        "audio": {
         "cast": {
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Hangi mesleği seçeceğine nasıl karar verdin?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Zamlar şirketimizde yılda yalnızca bir kez yapılıyor.",
         "Yıl sonundaki performans değerlendirmesini beklememi söyledi.",
         "Yöneticim bu hafta yeni ve büyük bir proje başlattı."
        ],
        "a": 1,
        "e": "Savol: «Yöneticin zam talebine ne cevap verdi?» (rahbaring maosh oshirish soʻroviga nima dedi?) — yil oxiridagi baholashni kutishimni aytdi: B.",
        "audio": {
         "cast": {
          "Gül": "f"
         },
         "lines": [
          [
           "Gül",
           "Yöneticin zam talebine ne cevap verdi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "İş yerim evime çok yakın, yürüyerek gidiyorum.",
         "İşimi her zaman çok sevdim, orayı özleyeceğim.",
         "Bana daha iyi bir teklif geldi; kaçırmak istemedim."
        ],
        "a": 2,
        "e": "Savol: «İşten ayrılmak için neden bu kadar acele ettin?» (ishdan ketishga nega shoshilding?) — yaxshiroq taklif kelgan, uni boy bermoqchi emasman: C.",
        "audio": {
         "cast": {
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "İşten ayrılmak için neden bu kadar acele ettin?"
          ]
         ]
        }
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B1",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "audio": {
       "cast": {
        "Spiker": "f"
       },
       "lines": [
        [
         "Spiker",
         "Bir insan kaynakları şirketinin yaptığı yeni bir araştırma, uzaktan çalışmanın çalışanlar üzerindeki etkilerini ortaya koydu."
        ],
        [
         "Spiker",
         "Araştırmaya farklı sektörlerden üç bin çalışan katıldı."
        ],
        [
         "Spiker",
         "Katılımcıların yüzde altmışı, haftanın bir bölümünü evde, bir bölümünü ofiste geçirdiği karma modeli en ideal çalışma biçimi olarak gördü. Tamamen evden çalışmak isteyenlerin oranı ise yüzde yirmi beşte kaldı."
        ],
        [
         "Spiker",
         "Uzaktan çalışanlar en büyük avantaj olarak yola harcanan zamanın ortadan kalkmasını gösterdi."
        ],
        [
         "Spiker",
         "Ancak her iki çalışandan biri, evden çalışırken iş ile özel hayat arasındaki sınırın bulanıklaştığını ve akşam saatlerinde de iş e-postalarına cevap verdiğini söyledi."
        ],
        [
         "Spiker",
         "Araştırmaya göre genç çalışanlar, mesleki gelişim açısından ofis ortamını daha faydalı buluyor; çünkü deneyimli meslektaşlarını izleyerek öğrenebiliyorlar."
        ],
        [
         "Spiker",
         "Yöneticilerin büyük çoğunluğu ise uzaktan çalışmanın verimliliği düşürmediğini, hatta bazı ekiplerde artırdığını belirtti."
        ],
        [
         "Spiker",
         "Araştırmacılar şirketlere, çalışanların mesai sonrasında iş iletişiminden uzak kalma hakkını güvence altına almalarını öneriyor."
        ]
       ]
      },
      "qs": [
       {
        "q": "Araştırmaya farklı sektörlerden binlerce çalışan katılmıştır.",
        "a": 0,
        "e": "Doğru: «farklı sektörlerden üç bin çalışan katıldı»."
       },
       {
        "q": "Katılımcıların çoğunluğu karma çalışma modelini en ideal model olarak görmektedir.",
        "a": 0,
        "e": "Doğru: 60 foiz aralash modelni afzal koʻradi."
       },
       {
        "q": "Tamamen evden çalışmak isteyenler katılımcıların yarısından fazladır.",
        "a": 1,
        "e": "Yanlış: ularning ulushi atigi 25 foiz."
       },
       {
        "q": "Uzaktan çalışanların yarısı akşamları da iş e-postalarına cevap verdiğini söylemiştir.",
        "a": 0,
        "e": "Doğru: «her iki çalışandan biri… akşam saatlerinde de iş e-postalarına cevap verdiğini söyledi»."
       },
       {
        "q": "Genç çalışanlar ofis ortamını mesleki gelişimleri için daha yararlı bulmaktadır.",
        "a": 0,
        "e": "Doğru: tajribali hamkasblarini kuzatib oʻrganishadi."
       },
       {
        "q": "Yöneticilerin çoğuna göre uzaktan çalışma verimliliği belirgin biçimde azaltmıştır.",
        "a": 1,
        "e": "Yanlış: rahbarlar samaradorlik pasaymaganini, hatto oshganini aytgan."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
      "o": [
       "Hobiyi mesleğe dönüştürmek",
       "Yaşın yeni bir başlangıca engel olmaması",
       "Teknolojinin bir mesleği ortadan kaldırması",
       "Yüksek maaştan çok anlamlı bir iş",
       "Yurt dışında çalışmanın zorlukları",
       "Mesleki hayatta mentorluğun rolü"
      ],
      "audio": {
       "cast": {
        "Selma": "f",
        "Burak": "m",
        "Leyla": "f",
        "Emre": "m"
       },
       "lines": [
        [
         "Selma",
         "Kırk beş yaşında, yirmi yıllık muhasebecilik kariyerimi bırakıp yazılım öğrenmeye karar verdim. Çevremdeki herkes bu yaşta sıfırdan başlamanın çılgınlık olduğunu söyledi. Kursta sınıfın en yaşlısıydım, ama aynı zamanda en disiplinlisiydim. Bir yıl sonra bir finans şirketinde yazılımcı olarak işe başladım. Eski muhasebe bilgim de şimdi büyük bir avantaj oldu."
        ],
        [
         "Burak",
         "Çocukluğumdan beri fotoğraf çekmeyi severdim, ama bunu hep bir uğraş olarak gördüm. Bankadaki işimden arta kalan zamanlarda düğün ve doğum günü fotoğrafları çekmeye başladım. Talep o kadar arttı ki hafta sonları yetmez oldu. Sonunda bankadan istifa edip kendi stüdyomu açtım. Kazancım ilk yıl azaldı, ama artık sevdiğim şeyi yaparak para kazanıyorum."
        ],
        [
         "Leyla",
         "Büyük bir reklam ajansında çok iyi bir maaşla çalışıyordum. Ama her sabah işe giderken içimde bir boşluk vardı; ürettiğim şeylerin kimsenin hayatına dokunmadığını düşünüyordum. Şimdi bir dernekte engelli çocuklara yönelik projelerin iletişimini yönetiyorum. Maaşım neredeyse yarı yarıya düştü, ama akşamları eve döndüğümde kendimi çok daha huzurlu hissediyorum."
        ],
        [
         "Emre",
         "On beş yıl boyunca bir matbaada dizgici olarak çalıştım. Dijital baskı makineleri ve tasarım programları yaygınlaşınca işimizin büyük kısmı ortadan kalktı. Matbaamız önce küçüldü, sonra kapandı. Bir süre ne yapacağımı bilemedim. Sonunda belediyenin açtığı grafik tasarım kursuna katıldım ve şimdi bir tasarım bürosunda çalışıyorum."
        ]
       ]
      },
      "qs": [
       {
        "q": "1. konuşmacı (Selma)",
        "a": 1,
        "e": "Selma 45 yoshida noldan dasturlashni oʻrgangan, hamma «aqldan ozganlik» degan: B — yosh yangi boshlanishga toʻsiq emas."
       },
       {
        "q": "2. konuşmacı (Burak)",
        "a": 0,
        "e": "Burak bolalikdan yoqtirgan fotosuratini oʻz studiyasiga aylantirgan: A — sevimli mashgʻulotni kasbga aylantirish."
       },
       {
        "q": "3. konuşmacı (Leyla)",
        "a": 3,
        "e": "Leyla yuqori maoshli ishni tashlab, nogiron bolalar loyihalarida ishlaydi, maoshi yarmiga tushgan, lekin xotirjam: D."
       },
       {
        "q": "4. konuşmacı (Emre)",
        "a": 2,
        "e": "Emre bosmaxonada ishlagan, raqamli bosma va dasturlar uning ishini yoʻq qilgan: C. Ortiqcha: E va F."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
      "map": {
       "w": 370,
       "h": 200,
       "gate": {
        "t": "Giriş",
        "x": 20,
        "y": 182,
        "w": 60,
        "h": 16
       },
       "paths": [
        [
         50,
         182,
         50,
         110
        ],
        [
         50,
         110,
         345,
         110
        ],
        [
         250,
         110,
         250,
         18
        ]
       ],
       "named": [
        {
         "t": "Resepsiyon",
         "x": 70,
         "y": 124,
         "w": 70,
         "h": 26,
         "fs": 8
        }
       ],
       "boxes": [
        {
         "l": "A",
         "x": 10,
         "y": 20,
         "w": 84,
         "h": 74
        },
        {
         "l": "B",
         "x": 104,
         "y": 20,
         "w": 88,
         "h": 74
        },
        {
         "l": "C",
         "x": 270,
         "y": 20,
         "w": 90,
         "h": 38
        },
        {
         "l": "D",
         "x": 270,
         "y": 64,
         "w": 90,
         "h": 34
        },
        {
         "l": "E",
         "x": 200,
         "y": 20,
         "w": 40,
         "h": 74
        },
        {
         "l": "F",
         "x": 160,
         "y": 124,
         "w": 80,
         "h": 56
        },
        {
         "l": "G",
         "x": 256,
         "y": 124,
         "w": 46,
         "h": 56
        },
        {
         "l": "H",
         "x": 310,
         "y": 124,
         "w": 52,
         "h": 56
        }
       ],
       "img": {
        "src": "img/mock/b7-kroki.jpg",
        "w": 1000,
        "h": 562,
        "alt": "Kroki: Giriş, Kısa Koridor, Ana Koridor, Yan Koridor, Resepsiyon; A–H harfli odalar"
       }
      },
      "audio": {
       "cast": {
        "Selin Hanım": "f"
       },
       "lines": [
        [
         "Selin Hanım",
         "Ortak çalışma alanımıza hoş geldiniz! Şimdi girişteyiz; önümüzdeki kısa koridordan yürüyerek ana koridora çıkacağız."
        ],
        [
         "Selin Hanım",
         "Ana koridora çıktığınızda tam karşınızdaki oda mutfak. Çay ve kahve herkese ücretsiz."
        ],
        [
         "Selin Hanım",
         "Ana koridorda sağa dönüp ilerlediğinizde sağınızda önce resepsiyonu göreceksiniz. Resepsiyonu geçtikten sonra sağ tarafınızdaki ilk oda sessiz çalışma odası; orada telefonla konuşmak yasak."
        ],
        [
         "Selin Hanım",
         "Yine sağa dönüp ilerlerken, mutfaktan sonra solunuza düşen büyük oda toplantı odamız. Rezervasyonu uygulamadan yapabilirsiniz."
        ],
        [
         "Selin Hanım",
         "Ana koridordaki kavşakta sola, yani yukarı doğru giden koridora girerseniz, sağınızdaki ikinci oda podcast stüdyosu."
        ],
        [
         "Selin Hanım",
         "Son olarak telefon kabinleri, ana koridorun en sonunda, sağ tarafta. Özel bir görüşme yapmanız gerekirse orayı kullanabilirsiniz."
        ]
       ]
      },
      "qs": [
       {
        "q": "Mutfak",
        "a": 0,
        "e": "Kirish yoʻlagidan asosiy yoʻlakka chiqqanda «tam karşınızdaki oda» — roppa-rosa qarshingizda: A."
       },
       {
        "q": "Sessiz çalışma odası",
        "a": 5,
        "e": "Asosiy yoʻlakda oʻngga, resepsiyondan keyin oʻng tomondagi birinchi xona: F."
       },
       {
        "q": "Toplantı odası",
        "a": 1,
        "e": "Oʻngga yurganda oshxonadan keyin chap tomondagi katta xona: B."
       },
       {
        "q": "Podcast stüdyosu",
        "a": 2,
        "e": "Chorrahada chapga (yuqoriga) — oʻng tomondagi ikkinchi xona (birinchisi D): C."
       },
       {
        "q": "Telefon kabinleri",
        "a": 7,
        "e": "Asosiy yoʻlakning eng oxirida, oʻng tomonda: H. Ortiqcha: D, E, G."
       }
      ]
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Jasur Bey bir şirkette çalışmak istemesinin nedeni olarak ne söylüyor?",
        "o": [
         "Serbest çalışırken yeterli ve düzenli para kazanamaması",
         "Bir ekipte çalışıp deneyimli meslektaşlardan öğrenmek istemesi",
         "Serbest çalışırken yeni müşteri bulmakta çok zorlanması"
        ],
        "a": 1,
        "e": "«Büyük projelerde bir ekibin parçası olmayı ve deneyimli meslektaşlardan öğrenmeyi özledim»: B.",
        "h": "1-suhbat · Ish suhbati",
        "audio": {
         "cast": {
          "Zehra Hanım": "f",
          "Jasur": "m"
         },
         "lines": [
          [
           "Zehra Hanım",
           "Jasur Bey, özgeçmişinizde iki yıl boyunca serbest çalıştığınızı görüyorum. Neden şimdi bir şirkette çalışmak istiyorsunuz?"
          ],
          [
           "Jasur",
           "Serbest çalışırken çok şey öğrendim, ama hep tek başımaydım. Büyük projelerde bir ekibin parçası olmayı ve deneyimli meslektaşlardan öğrenmeyi özledim."
          ],
          [
           "Zehra Hanım",
           "Anlıyorum. Bu pozisyonda zaman zaman yoğun teslim tarihleriyle çalışmak gerekiyor. Baskı altında nasıl çalışırsınız?"
          ],
          [
           "Jasur",
           "Açıkçası teslim tarihleri beni strese sokmuyor; serbest çalışırken aynı anda üç müşterinin işini yetiştirdiğim oldu. Önemli olan, işi küçük parçalara bölüp her gün takip etmek."
          ],
          [
           "Zehra Hanım",
           "Son olarak, maaş beklentiniz nedir?"
          ],
          [
           "Jasur",
           "Rakamdan önce şirketin eğitim imkânlarını öğrenmek isterim; benim için gelişim fırsatları en az maaş kadar önemli."
          ]
         ]
        }
       },
       {
        "q": "Maaş sorusuna verdiği cevaptan Jasur Bey hakkında ne anlaşılmaktadır?",
        "o": [
         "Yalnızca yüksek maaşla ilgilendiği",
         "Maaş ve çalışma saatleri konusunda hiçbir beklentisi olmadığı",
         "Gelişim fırsatlarına en az maaş kadar önem verdiği"
        ],
        "a": 2,
        "e": "«Gelişim fırsatları en az maaş kadar önemli»: C. B notoʻgʻri — maoshni rad etmaydi, avval taʼlim imkoniyatlarini soʻraydi."
       },
       {
        "q": "Defne’nin kafasının karışık olmasının nedeni nedir?",
        "o": [
         "Ailesinin beklentisiyle kendi ilgisinin farklı olması",
         "Sınav sonuçlarının beklediğinden çok daha düşük gelmesi",
         "Hangi şehirde okuyacağına karar verememesi"
        ],
        "a": 0,
        "e": "Oilasi muhandis boʻlishini istaydi, Defne esa rasm chizishni yaxshi koʻradi: A.",
        "h": "2-suhbat · Kasb tanlash",
        "audio": {
         "cast": {
          "Zeynep": "f",
          "Defne": "f"
         },
         "lines": [
          [
           "Zeynep",
           "Defne, testinin sonuçlarına baktım. Sayısal derslerin çok iyi, ama ilgi anketinde en yüksek puanı sanata vermişsin."
          ],
          [
           "Defne",
           "Evet, kafam bu yüzden karışık. Ailem mühendis olmamı istiyor, ben ise çizim yapmayı çok seviyorum."
          ],
          [
           "Zeynep",
           "Bunlar birbirinin alternatifi olmak zorunda değil. Kullanıcı deneyimi tasarımı diye bir alan var; hem teknolojiyi hem de görsel tasarımı bir araya getiriyor. Bu alanda çalışanlar, uygulamaların ve internet sitelerinin kolay kullanılmasını sağlıyor."
          ],
          [
           "Defne",
           "Hiç duymamıştım. Bu alanda iş bulmak zor mu?"
          ],
          [
           "Zeynep",
           "Şu an en çok aranan mesleklerden biri. Ama sana önerim şu: karar vermeden önce yaz tatilinde bir yazılım şirketinde iki haftalık bir gözlem stajı yap. İşi yakından görmek, testlerden çok daha fazlasını anlatır."
          ],
          [
           "Defne",
           "Harika bir fikir, hemen araştırmaya başlayacağım."
          ]
         ]
        }
       },
       {
        "q": "Danışmanın Defne’ye somut önerisi nedir?",
        "o": [
         "Hiç beklemeden hemen mühendislik bölümüne kaydolmak",
         "Yaz tatilinde bir resim ve tasarım kursuna yazılmak",
         "Karar vermeden önce kısa bir gözlem stajı yapmak"
        ],
        "a": 2,
        "e": "«Yaz tatilinde bir yazılım şirketinde iki haftalık bir gözlem stajı yap»: C."
       },
       {
        "q": "Rustam Bey’in market zinciri örneği neyi açıklamaktadır?",
        "o": [
         "Veri biliminin şirketlere nasıl karar desteği sağladığını",
         "Büyük marketlerde kasiyer olarak çalışmanın zorluklarını",
         "Mevsimlik ürünlerin fiyatlarının neden arttığını"
        ],
        "a": 0,
        "e": "Qaysi mahsulotlar birga sotilishini tahlil qilish → peshtaxta va zaxiralar rejalashtiriladi: A.",
        "h": "3-suhbat · Yangi kasblar",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Rustam": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Rustam Bey, veri bilimci olarak çalışıyorsunuz. Bu meslek on yıl önce neredeyse hiç bilinmiyordu. Tam olarak ne yapıyorsunuz?"
          ],
          [
           "Rustam",
           "Kısaca, şirketlerin topladığı büyük veri yığınlarından anlamlı sonuçlar çıkarıyorum. Örneğin bir market zinciri için hangi ürünlerin hangi mevsimde birlikte satıldığını analiz ediyorum; böylece raf düzeni ve stoklar buna göre planlanıyor."
          ],
          [
           "Sunucu",
           "Bu alanda çalışmak için mutlaka bilgisayar mühendisi olmak mı gerekiyor?"
          ],
          [
           "Rustam",
           "Hayır. Ben aslında istatistik okudum. Ekibimizde ekonomistler, hatta bir psikolog bile var. Programlama elbette şart, ama en önemli beceri doğru soruyu sorabilmek."
          ],
          [
           "Sunucu",
           "Gençlere ne tavsiye edersiniz?"
          ],
          [
           "Rustam",
           "Teknik araçlar çok hızlı değişiyor; bugün öğrendiğiniz program beş yıl sonra kullanılmayabilir. Bu yüzden belirli bir araca değil, öğrenmeyi öğrenmeye yatırım yapsınlar."
          ]
         ]
        }
       },
       {
        "q": "Rustam Bey gençlere ne tavsiye etmektedir?",
        "o": [
         "Belirli bir programlama aracında uzmanlaşmalarını",
         "Öğrenmeyi öğrenmeye yatırım yapmalarını",
         "Önce mutlaka istatistik okumalarını"
        ],
        "a": 1,
        "e": "«Belirli bir araca değil, öğrenmeyi öğrenmeye yatırım yapsınlar»: B."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "audio": {
       "cast": {
        "Murat Bey": "m"
       },
       "lines": [
        [
         "Murat Bey",
         "Bugünkü dersimizin konusu, teknolojik değişimin istihdam üzerindeki etkisi."
        ],
        [
         "Murat Bey",
         "On dokuzuncu yüzyılın başında İngiltere’de bazı dokuma işçileri, işlerini ellerinden aldığını düşündükleri makineleri kırarak protesto etmişti. Benzer kaygılar bugün yapay zekâ için dile getiriliyor. Peki tarih bize ne söylüyor?"
        ],
        [
         "Murat Bey",
         "İktisatçıların yaratıcı yıkım olarak adlandırdığı süreçte, yeni teknolojiler bazı meslekleri ortadan kaldırırken daha önce hiç var olmayan meslekleri de doğurur."
        ],
        [
         "Murat Bey",
         "Örneğin otomobilin yaygınlaşmasıyla arabacılık mesleği neredeyse yok oldu; ama otomobil fabrikalarında, tamirhanelerde, yol yapımında ve turizmde milyonlarca yeni iş ortaya çıktı."
        ],
        [
         "Murat Bey",
         "Ancak bu geçiş hiçbir zaman sancısız olmamıştır. İşini kaybeden kişi ile yeni yaratılan işi alan kişi çoğu zaman aynı insan değildir. Kırk yaşındaki bir dizgicinin bir gecede yazılımcıya dönüşmesini beklemek gerçekçi değildir; bu yüzden geçiş dönemlerinde gelir eşitsizliği genellikle artar."
        ],
        [
         "Murat Bey",
         "Bugünkü dönüşümün öncekilerden önemli bir farkı var: önceki makineler ağırlıklı olarak kas gücünün yerini alırken, yapay zekâ ilk kez bilişsel görevleri de üstlenebiliyor."
        ],
        [
         "Murat Bey",
         "Araştırmalar, tümüyle otomasyona açık mesleklerin sanıldığından az olduğunu, ancak hemen her meslekte bazı görevlerin otomasyona açık olduğunu gösteriyor."
        ],
        [
         "Murat Bey",
         "Dolayısıyla meslekler tamamen yok olmaktan çok, içerik olarak dönüşecek. Bir radyoloğun işi ortadan kalkmayacak, ama görüntü taramaya ayırdığı zaman azalıp hastayla iletişime ayırdığı zaman artabilir."
        ],
        [
         "Murat Bey",
         "Bu tablo, eğitim politikaları için açık bir mesaj içeriyor: tek seferlik bir mesleki eğitim yerine, yetişkinlerin hayatları boyunca yeniden beceri kazanabileceği esnek sistemler kurulmalı."
        ]
       ]
      },
      "qs": [
       {
        "q": "Konuşmacı dokuma işçilerinin makineleri kırması örneğini neden vermektedir?",
        "o": [
         "Teknolojiye duyulan kaygının yeni olmadığını göstermek için",
         "Makinelerin kalitesinin düşük olduğunu kanıtlamak için",
         "İngiltere ekonomisinin çöktüğünü anlatmak için"
        ],
        "a": 0,
        "e": "«Benzer kaygılar bugün yapay zekâ için dile getiriliyor» — xavotir yangi emas: A."
       },
       {
        "q": "«Yaratıcı yıkım» kavramı neyi ifade etmektedir?",
        "o": [
         "Yeni teknolojilerin her dönemde yalnızca iş kaybına yol açmasını",
         "Teknolojinin bazı meslekleri yok ederken yenilerini doğurmasını",
         "Fabrikaların işçiler tarafından tahrip edilmesini"
        ],
        "a": 1,
        "e": "«Bazı meslekleri ortadan kaldırırken daha önce hiç var olmayan meslekleri de doğurur»: B."
       },
       {
        "q": "Konuşmacıya göre geçiş dönemlerinde gelir eşitsizliğinin artmasının nedeni nedir?",
        "o": [
         "Yeni ortaya çıkan işlerin maaşlarının çok düşük olması",
         "Devletlerin geçiş döneminde vergileri sürekli artırması",
         "İşini kaybedenlerin yeni işlere hemen uyum sağlayamaması"
        ],
        "a": 2,
        "e": "Ishini yoʻqotgan va yangi ishni olgan odam koʻpincha bir kishi emas, 40 yoshli dizgichi bir kechada dasturchi boʻlmaydi: C."
       },
       {
        "q": "Bugünkü dönüşümü öncekilerden ayıran özellik nedir?",
        "o": [
         "Makinelerin ilk kez fabrikalarda kullanılması",
         "Yapay zekânın bilişsel görevleri de üstlenebilmesi",
         "Teknolojinin yalnızca hizmet sektörünü etkilemesi"
        ],
        "a": 1,
        "e": "Oldingi mashinalar jismoniy kuch oʻrnini olgan, sunʼiy intellekt «ilk kez bilişsel görevleri de» bajara oladi: B."
       },
       {
        "q": "Araştırmalara göre aşağıdakilerden hangisi doğrudur?",
        "o": [
         "Tamamen otomatikleşen meslek azdır; ama çoğu meslekte bazı görevler otomatikleşir.",
         "Mesleklerin büyük çoğunluğu önümüzdeki on yılda tamamen ortadan kalkacaktır.",
         "Hiçbir meslekteki görevler otomasyondan ve yapay zekâdan etkilenmeyecektir."
        ],
        "a": 0,
        "e": "«Tümüyle otomasyona açık mesleklerin sanıldığından az… hemen her meslekte bazı görevlerin otomasyona açık»: A."
       },
       {
        "q": "Konuşmacı eğitim politikalarına ilişkin ne önermektedir?",
        "o": [
         "Mesleki eğitimin tamamen lise yıllarında bitirilip sonra hiç sürdürülmemesini",
         "Yapay zekâ derslerinin ilkokuldan itibaren bütün okullarda zorunlu olmasını",
         "Yetişkinlerin hayat boyu yeni beceri kazanabileceği esnek sistemler kurulmasını"
        ],
        "a": 2,
        "e": "«Yetişkinlerin hayatları boyunca yeniden beceri kazanabileceği esnek sistemler kurulmalı»: C."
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
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
      "title": "Evden Çalışmanın Altın Kuralları",
      "text": "Son yıllarda milyonlarca insan, mutfak masasını bir anda bir (1) ___ dönüştürmek zorunda kaldı. Bugün uzaktan çalışma pek çok sektörde kalıcı hâle geldi; ancak evden verimli çalışmak sanıldığı kadar kolay değil.\n\nUzmanların ilk önerisi, evde yalnızca çalışmaya (2) ___ bir köşe oluşturmak. Yatakta dizüstü bilgisayarla çalışmak hem duruşumuzu bozuyor hem de beynimizin dinlenme ile çalışma alanlarını birbirinden ayırmasını zorlaştırıyor.\n\nİkinci kural, ofisteymiş gibi düzenli bir (3) ___ uymak. Sabah belirli bir saatte işe başlamak ve akşam bilgisayarı kapatmak, işin bütün güne yayılmasını önlüyor. Bazı çalışanlar, mesaiye başlamadan önce kısa bir yürüyüş yaparak «işe gitme» hissini (4) ___ çalışıyor.\n\nÜçüncü kural iletişimle ilgili. Ofiste bir arkadaşımızın masasına gidip sorabileceğimiz küçük bir soru, uzaktan çalışırken saatlerce (5) ___ bir yazışmaya dönüşebiliyor. Bu nedenle ekiplerin hangi konuda hangi kanalı kullanacağını önceden belirlemesi gerekiyor.\n\nSon olarak yalnızlık meselesini (6) ___ gerek. Haftada en az bir kez meslektaşlarla yüz yüze buluşmak ya da ortak çalışma alanlarında çalışmak, motivasyonu canlı tutmanın en etkili yollarından biri.",
      "o": [
       "süren",
       "ofise",
       "kapalı",
       "unutmamak",
       "programa",
       "toplantıya",
       "yaratmaya",
       "ayrılmış"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 1,
        "e": "«Mutfak masasını bir ofise dönüştürmek» — oshxona stolini ofisga aylantirish (-e kelishigi)."
       },
       {
        "q": "2. boşluk",
        "a": 7,
        "e": "«Yalnızca çalışmaya ayrılmış bir köşe» — faqat ishga ajratilgan burchak."
       },
       {
        "q": "3. boşluk",
        "a": 4,
        "e": "«Düzenli bir programa uymak» — muntazam jadvalga rioya qilish: «uymak» -e kelishigini talab qiladi."
       },
       {
        "q": "4. boşluk",
        "a": 6,
        "e": "«İşe gitme hissini yaratmaya çalışıyor» — ishga borish hissini yaratishga harakat qiladi."
       },
       {
        "q": "5. boşluk",
        "a": 0,
        "e": "«Saatlerce süren bir yazışma» — soatlab davom etadigan yozishma."
       },
       {
        "q": "6. boşluk",
        "a": 3,
        "e": "«Yalnızlık meselesini unutmamak gerek» — yolgʻizlik masalasini unutmaslik kerak. Ortiqcha: «kapalı», «toplantıya»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
      "o": [
       "Otuz yıl bankacılık yaptım, şimdi emekliyim; birikimimi gençlere aktarmak istiyorum.",
       "Kendi kafemi açmak istiyorum; işletme ruhsatı için neler yapmam gerektiğini öğrenmek istiyorum.",
       "Yarın hayatımın ilk iş görüşmesi var; ne giyeceğimi bile bilmiyorum, sorulara hazırlanmam lazım.",
       "Sosyal medya hesabımı çok iyi yönetiyorum; bu yeteneğimi evden yapabileceğim bir işe dönüştürmek istiyorum.",
       "Evden çalışan bir çevirmenim; kendimi yalnız hissediyorum ve meslektaşlarımla tanışmak istiyorum.",
       "Yurt dışında yüksek lisans yapmak için dil sınavına hazırlanıyorum.",
       "On yıldır benzinli araç tamir ediyorum, ama müşterilerim artık elektrikli otomobillerle geliyor.",
       "Üniversitede okurken hem para kazanmak hem de derslerime zaman ayırmak istiyorum.",
       "Lisede son sınıftayım; ilgi alanlarıma uygun bir meslek seçmekte zorlanıyorum.",
       "Makine mühendisliği ikinci sınıftayım; yazın gerçek bir projede deneyim kazanmak istiyorum."
      ],
      "qs": [
       {
        "q": "SOSYAL MEDYA UZMANI ARANIYOR — Genç ve dinamik ajansımız için içerik üretebilen, fotoğraf ve video düzenlemeyi bilen bir ekip arkadaşı arıyoruz. Tamamen uzaktan çalışma imkânı.",
        "a": 3,
        "e": "Ijtimoiy tarmoqlar, toʻliq masofadan — iqtidorini uydan qilinadigan ishga aylantirmoqchi boʻlgan odam: D."
       },
       {
        "q": "YAZ STAJI PROGRAMI — Üniversite öğrencileri için mühendislik firmamızda sekiz haftalık ücretli staj. Başvurular nisan sonuna kadar.",
        "a": 9,
        "e": "Muhandislik firmasida yozgi amaliyot — mashinasozlik talabasi: J."
       },
       {
        "q": "KARİYER DANIŞMANLIĞI — Hangi meslek size uygun? Kişilik ve ilgi testleriyle birlikte uzman danışmanlarla bire bir görüşme.",
        "a": 8,
        "e": "Qaysi kasb mos — kasb tanlashda qiynalayotgan bitiruvchi: I."
       },
       {
        "q": "ELEKTRİKLİ ARAÇ TEKNİSYENLİĞİ KURSU — Otomotivin geleceğine hazır olun! Deneyimli oto tamircilerine özel altı aylık sertifika programı.",
        "a": 6,
        "e": "Tajribali avtomexaniklar uchun elektromobil kursi — benzinli mashina taʼmirlovchi usta: G."
       },
       {
        "q": "ÖZGEÇMİŞ ATÖLYESİ — İş görüşmesinde kendinizi nasıl anlatırsınız? Özgeçmiş yazımı ve mülakat provası. Cumartesi, belediye gençlik merkezi.",
        "a": 2,
        "e": "Ish suhbatiga tayyorlov — ertaga birinchi suhbati boʻladigan odam: C."
       },
       {
        "q": "SERBEST ÇALIŞANLAR BULUŞMASI — Tasarımcı, çevirmen, yazılımcı… Aylık buluşmamızda deneyimlerinizi paylaşın, yeni iş bağlantıları kurun.",
        "a": 4,
        "e": "Mustaqil ishlovchilar uchrashuvi — oʻzini yolgʻiz his qilayotgan tarjimon: E."
       },
       {
        "q": "DANIŞMANLIK GÖNÜLLÜLERİ ARANIYOR — Mesleki deneyiminizi genç girişimcilerle paylaşın; haftada birkaç saatinizi ayırmanız yeterli.",
        "a": 0,
        "e": "Tajribani yosh tadbirkorlarga ulashish — tajribasini yoshlarga oʻtkazmoqchi boʻlgan nafaqadagi bankir: A."
       },
       {
        "q": "YARI ZAMANLI KAFE ÇALIŞANI — Esnek çalışma saatleri, öğrencilere öncelik. Deneyim şartı yoktur.",
        "a": 7,
        "e": "Yarim stavka, moslashuvchan soatlar, talabalarga ustunlik — oʻqib turib pul topmoqchi boʻlgan talaba: H. Ortiqcha: B (kafe ochish — ruxsatnoma haqida) va F."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
      "title": "Geleceğin İş Dünyası",
      "o": [
       "Dört Günlük Çalışma Haftası Deneyleri",
       "Yeşil Ekonominin Yeni Meslekleri",
       "Ömür Boyu Tek Kariyer Döneminin Sonu",
       "Antik Roma’da Lonca Sistemi",
       "Platform Ekonomisi ve Güvencesiz Çalışma",
       "Yaşlanan Nüfus ve Bakım Meslekleri",
       "Dijital Göçebeler",
       "Ofis Mobilyasında Moda Akımları"
      ],
      "qs": [
       {
        "q": "Dedelerimizin kuşağında bir insanın hayatı boyunca aynı kurumda, hatta aynı masada çalışması olağan bir durumdu. Bugünün gençleri ise meslek hayatları boyunca ortalama beş ila yedi kez iş, birkaç kez de meslek değiştirmeyi bekliyor. Bu değişim bir yandan özgürlük ve yeni deneyimler sunarken, öte yandan sürekli öğrenmeyi ve kendini yenilemeyi zorunlu kılıyor.",
        "a": 2,
        "e": "Bobolarimiz bir joyda ishlagan, bugungi yoshlar ish va kasbni bir necha bor oʻzgartiradi: C.",
        "h": "I. paragraf"
       },
       {
        "q": "Akıllı telefon uygulamaları aracılığıyla yemek taşıyan kuryeler ya da kısa süreli işler alan serbest çalışanlar, «platform ekonomisi» adı verilen yeni bir çalışma biçiminin parçası. Bu model esnek çalışma saatleri sunuyor; ancak çalışanların büyük kısmı sağlık sigortası, ücretli izin ve emeklilik gibi haklardan yoksun. Pek çok ülkede bu çalışanların işçi mi, yoksa bağımsız girişimci mi sayılacağı mahkemelerde tartışılıyor.",
        "a": 4,
        "e": "Kuryerlar, ilovalar orqali qisqa ishlar, sugʻurta va taʼtilsiz: E.",
        "h": "II. paragraf"
       },
       {
        "q": "İklim değişikliğiyle mücadele, ekonominin yapısını kökten değiştiriyor. Güneş paneli kurulumu, rüzgâr türbini bakımı, binaların enerji verimliliğini ölçen denetçilik ve atık yönetimi gibi alanlarda iş ilanları her yıl hızla artıyor. Uzmanlar, önümüzdeki on yılda çevre dostu teknolojilerle ilgili mesleklerin istihdamın en hızlı büyüyen kalemlerinden biri olacağını öngörüyor.",
        "a": 1,
        "e": "Quyosh panellari, shamol turbinalari, chiqindilarni boshqarish: B.",
        "h": "III. paragraf"
       },
       {
        "q": "Pek çok ülkede doğum oranları düşerken ortalama yaşam süresi uzuyor. Bu durum, yaşlı bakımı, fizyoterapi ve evde sağlık hizmeti gibi alanlarda büyük bir insan gücü ihtiyacı doğuruyor. Robotlar ve akıllı cihazlar bazı görevlerde yardımcı olsa da, bir yaşlının elini tutmak, onunla sohbet etmek ve duygusal destek sunmak gibi görevlerin uzun süre insanlara ait kalacağı düşünülüyor.",
        "a": 5,
        "e": "Tugʻilish kamayib, umr uzaymoqda — keksalarga parvarish kasblari: F.",
        "h": "IV. paragraf"
       },
       {
        "q": "Dizüstü bilgisayarı ve iyi bir internet bağlantısı olan bazı çalışanlar, artık belirli bir şehre bağlı kalmadan dünyayı dolaşarak çalışıyor. Birkaç ay deniz kenarındaki bir kasabada, birkaç ay başka bir ülkenin başkentinde yaşayan bu kişiler için bazı ülkeler özel vizeler çıkarmaya başladı. Ancak farklı saat dilimlerinde toplantılara katılmak ve sürekli yer değiştirmek, bu yaşam tarzının göründüğü kadar romantik olmadığını gösteriyor.",
        "a": 6,
        "e": "Dunyani kezib ishlaydigan xodimlar, maxsus vizalar: G.",
        "h": "V. paragraf"
       },
       {
        "q": "Bazı şirketler, maaşları düşürmeden haftalık çalışma süresini beş günden dört güne indirmeyi deniyor. Altı ay süren bir pilot uygulamada çalışanların stres düzeyinin belirgin biçimde azaldığı, verimliliğin ise korunduğu, hatta bazı ekiplerde arttığı gözlemlendi. Eleştirmenler ise bu modelin hastaneler ya da fabrikalar gibi kesintisiz hizmet gerektiren sektörlerde uygulanmasının kolay olmadığını hatırlatıyor.",
        "a": 0,
        "e": "Besh kunlikdan toʻrt kunlik ish haftasiga oʻtish tajribasi: A. Ortiqcha: D va H.",
        "h": "VI. paragraf"
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "B2",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "Yumuşak Beceriler",
      "text": "İş ilanlarına göz attığınızda, teknik bilgilerin yanında giderek daha sık rastlanan bazı ifadeler dikkat çekiyor: iletişim becerisi, ekip çalışmasına yatkınlık, problem çözme yeteneği… «Yumuşak beceriler» olarak adlandırılan bu özellikler, uzun yıllar boyunca diploma ve sertifikaların gölgesinde kalmıştı. Bugün ise pek çok işveren, işe alımda bunları teknik bilgi kadar, hatta ondan daha fazla önemsiyor.\n\nBunun başlıca nedeni, teknik bilgilerin hızla eskimesi. Bir yazılım dilini ya da bir muhasebe programını öğrenmek birkaç ay sürebilir; ancak öfkeli bir müşteriyi yatıştırmak, farklı görüşteki meslektaşlarla uzlaşmak ya da belirsiz bir durumda karar verebilmek yıllar içinde gelişen becerilerdir. İşverenler, teknik eksiklikleri eğitimle kapatabileceklerini, ancak kişilik özelliklerini değiştirmenin çok daha zor olduğunu düşünüyor.\n\nNe var ki yumuşak becerileri ölçmek kolay değil. Bir adayın özgeçmişine «iletişimi güçlüdür» diye yazması hiçbir şey kanıtlamıyor. Bu nedenle şirketler, adayları gerçek iş durumlarını canlandıran grup görevlerine katmaya, onlara geçmişte karşılaştıkları zorlukları ve bunları nasıl aştıklarını sormaya başladı. Bazı işverenler ise adayların gönüllü çalışmalarını ve takım sporlarındaki deneyimlerini de değerlendirmeye alıyor.\n\nİyi haber şu ki yumuşak beceriler doğuştan gelen yetenekler değildir; geliştirilebilirler. Uzmanlar bunun için kitaplardan çok deneyimin önemli olduğunu vurguluyor. Bir öğrenci kulübünde görev almak, yarı zamanlı bir işte müşterilerle çalışmak ya da bir topluluk önünde konuşma yapmak, insanı bu becerilere hazırlayan en etkili yollar arasında sayılıyor.",
      "qs": [
       {
        "q": "Metne göre işverenlerin yumuşak becerilere daha çok önem vermesinin başlıca nedeni nedir?",
        "o": [
         "Üniversite diplomalarının artık iş piyasasında tamamen değersiz hâle gelmesi",
         "Teknik bilginin hızla eskimesi, kişilik özelliklerinin ise zor değiştirilmesi",
         "Adayların çoğunun teknik sınavlarda ve mülakatlarda başarısız olması",
         "Yumuşak becerilerin teknik bilgilere göre çok daha kolay ölçülebilmesi"
        ],
        "a": 1,
        "e": "«Başlıca nedeni, teknik bilgilerin hızla eskimesi… kişilik özelliklerini değiştirmenin çok daha zor»: B."
       },
       {
        "q": "Yazar, «iletişimi güçlüdür» ifadesini neden örnek olarak vermektedir?",
        "o": [
         "Özgeçmişe yazılan bir ifadenin tek başına kanıt olmadığını göstermek için",
         "Adayların özgeçmişlerini olabildiğince kısa ve sade tutması gerektiğini anlatmak için",
         "İletişim becerisinin en önemli beceri olduğunu vurgulamak için",
         "İşverenlerin özgeçmişleri okumadığını eleştirmek için"
        ],
        "a": 0,
        "e": "«…diye yazması hiçbir şey kanıtlamıyor» — yumshoq koʻnikmalarni oʻlchash qiyinligi: A."
       },
       {
        "q": "Şirketlerin yumuşak becerileri ölçmek için kullandığı yöntemlerden biri hangisidir?",
        "o": [
         "Adaylara yazılı bir dil bilgisi ve yazım sınavı yapmak",
         "Adayların okul ve üniversite notlarını ayrıntılı incelemek",
         "Adaylara geçmişteki zorlukları nasıl aştıklarını sormak",
         "Adaylardan eski işverenlerinden referans mektubu istemek"
        ],
        "a": 2,
        "e": "Kompaniyalar guruh vazifalari beradi va «geçmişte karşılaştıkları zorlukları ve bunları nasıl aştıklarını» soʻraydi: C."
       },
       {
        "q": "Son paragrafa göre yumuşak beceriler nasıl geliştirilebilir?",
        "o": [
         "Yalnızca bu konuda yazılmış kişisel gelişim kitaplarını okuyarak",
         "Bu beceriler doğuştan geldiği için sonradan geliştirilemezler",
         "Teknik sertifika programlarına ve çevrim içi kurslara katılarak",
         "Kulüp, iş ve topluluk önünde konuşma gibi gerçek deneyimlerle"
        ],
        "a": 3,
        "e": "«Kitaplardan çok deneyimin önemli» — klub, yarim stavka ish, ommaviy nutq: D."
       },
       {
        "q": "Yumuşak beceriler uzun yıllar boyunca diploma ve sertifikalar kadar önemsenmemiştir.",
        "a": 0,
        "e": "Doğru: ular «diploma ve sertifikaların gölgesinde kalmıştı»."
       },
       {
        "q": "Bir yazılım dilini öğrenmek, öfkeli bir müşteriyi yatıştırmayı öğrenmekten daha uzun sürer.",
        "a": 1,
        "e": "Yanlış: dasturlash tilini oʻrganish bir necha oy, mijozni tinchlantirish esa yillar davomida rivojlanadi."
       },
       {
        "q": "Yumuşak becerilere önem veren şirketlerin çalışanları aynı işte daha uzun süre kalmaktadır.",
        "a": 2,
        "e": "Verilmemiş: xodimlarning ishda qancha qolishi haqida maʼlumot yoʻq."
       },
       {
        "q": "Uzmanlara göre yumuşak beceriler doğuştan gelir ve sonradan değiştirilemez.",
        "a": 1,
        "e": "Yanlış: «doğuştan gelen yetenekler değildir; geliştirilebilirler»."
       },
       {
        "q": "Gönüllü çalışmalar, bazı işverenler tarafından işe alım sürecinde dikkate alınmaktadır.",
        "a": 0,
        "e": "Doğru: «bazı işverenler… gönüllü çalışmalarını… değerlendirmeye alıyor»."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
      "title": "Girişimcilik Efsanesi ve Gerçekler",
      "text": "A) Garajda doğan teknoloji devlerinin hikâyeleri, girişimciliği popüler kültürde neredeyse romantik bir maceraya dönüştürdü. Okulu bırakıp birkaç arkadaşıyla dünyayı değiştiren genç dâhi imgesi, sayısız filme, kitaba ve konferans konuşmasına ilham verdi. Ne var ki bu anlatı, istatistiklerin ortaya koyduğu çok daha sıradan bir gerçeği gölgede bırakıyor.\n\nB) Araştırmalar, yeni kurulan şirketlerin önemli bir bölümünün ilk beş yıl içinde kapandığını gösteriyor. Üstelik başarılı girişimcilerin ortalama yaşı, sanılanın aksine yirmili yaşlar değil, kırklı yaşların ortasıdır. Sektör deneyimi, geniş bir mesleki ilişki ağı ve belirli bir birikim, genç yaşın getirdiği enerjiden çok daha belirleyici görünüyor.\n\nC) Başarısızlığın kültürel algısı da ülkeden ülkeye büyük farklılık gösteriyor. Bazı toplumlarda batan bir şirket, kurucusu için silinmesi güç bir leke olarak görülürken, başka toplumlarda değerli bir öğrenme deneyimi olarak kabul ediliyor. Hatta bazı yatırımcılar, daha önce bir girişimi başarısızlıkla sonuçlanmış kurucuları, hatalarından ders çıkarmış oldukları gerekçesiyle tercih ediyor.\n\nD) Girişimcilik anlatısının bir başka eksik yanı, başarının bireysel dehaya indirgenmesidir. Oysa pek çok başarılı girişimin arkasında, kamu kaynaklarıyla desteklenen üniversite araştırmaları, devletin kurduğu altyapı ve uzun yıllar boyunca biriken kolektif bilgi bulunuyor. İnterneti ya da konum belirleme sistemlerini kullanan sayısız şirket, aslında kamu yatırımlarının meyvelerini topluyor.\n\nE) Bütün bunlar girişimciliğin değersiz olduğu anlamına gelmiyor. Aksine, yeni fikirlerin hayata geçirilmesi ekonomik dinamizmin vazgeçilmez bir koşulu. Ancak sağlıklı bir girişimcilik ekosistemi efsanelere değil; risk almayı makul kılan sosyal güvenlik ağlarına, erişilebilir finansmana ve başarısızlığı damgalamayan bir kültüre dayanmalıdır.",
      "qs": [
       {
        "q": "Metnin ana fikri hangisidir?",
        "o": [
         "Girişimcilik, her gencin başarılı olmak için mutlaka seçmesi gereken tek kariyer yoludur.",
         "Girişimciliğin romantik efsanesi, başarıyı belirleyen deneyimi, kamu desteğini ve kültürü gölgeler.",
         "Yeni kurulan şirketlerin neredeyse hepsi, kuruldukları ilk yıl içinde kapanmak zorunda kalır.",
         "Girişimcilik ekonomik açıdan hiçbir değer taşımaz ve devlet tarafından desteklenmemelidir."
        ],
        "a": 1,
        "e": "Matn afsonani (A) faktlar bilan solishtiradi (B, C, D) va xulosa qiladi (E): B. D notoʻgʻri — E xatboshida tadbirkorlik qadrli deyiladi."
       },
       {
        "q": "B paragrafına göre başarılı girişimciler hakkında hangisi doğrudur?",
        "o": [
         "Çoğunlukla yirmili yaşlardadır.",
         "Genellikle sektörde hiç deneyimleri yoktur.",
         "Ortalama yaşları kırklı yaşların ortasıdır.",
         "Hepsi okulunu yarıda bırakmıştır."
        ],
        "a": 2,
        "e": "«Ortalama yaşı… yirmili yaşlar değil, kırklı yaşların ortasıdır»: C."
       },
       {
        "q": "D paragrafında yazar internet ve konum belirleme sistemlerini neden örnek vermektedir?",
        "o": [
         "Bu teknolojilerin artık eskidiğini göstermek için",
         "Bu sistemlerin kullanımının pahalı olduğunu belirtmek için",
         "Yatırımcıların teknoloji şirketlerini tercih ettiğini anlatmak için",
         "Girişimlerin başarısında kamu yatırımlarının payını vurgulamak için"
        ],
        "a": 3,
        "e": "«Kamu yatırımlarının meyvelerini topluyor» — muvaffaqiyat faqat shaxsiy daho emas: D."
       },
       {
        "q": "Bazı yatırımcılar, daha önce başarısız olmuş kurucuları deneyim kazandıkları için daha güvenilir bulmaktadır.",
        "a": 2,
        "e": "C xatbosh — muvaffaqiyatsizlikdan saboq olgan asoschilarni afzal koʻrishadi."
       },
       {
        "q": "Popüler kültürdeki girişimci imgesi, gerçeklerden çok bir efsaneye dayanmaktadır.",
        "a": 0,
        "e": "A xatbosh — garajdan chiqqan yosh daho obrazi."
       },
       {
        "q": "Girişimciliği teşvik etmenin yolu, risk almayı kolaylaştıran sosyal ve ekonomik güvencelerden geçer.",
        "a": 4,
        "e": "E xatbosh — ijtimoiy himoya tarmoqlari, moliyaga kirish. Ortiqcha: B va D."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Çalıştığınız şirketin insan kaynakları biriminden bir e-posta aldınız:\n\n«Değerli Çalışanımız Selin Arslan,\n\nŞirketimizde üç aydır uygulanan karma çalışma modelinin (haftada iki gün evden, üç gün ofisten çalışma) deneme süresi sona erdi.\n\nBazı çalışanlarımız evde verimli çalışamadığını, bazıları ise ofise gelmenin gereksiz olduğunu belirtti. Sizin deneyiminiz nasıldı? Modelin hangi yönlerini olumlu bulduğunuzu ve nelerin değiştirilmesi gerektiğini bizimle paylaşır mısınız?\n\nGörüşleriniz, yeni çalışma düzenimizi belirlerken dikkate alınacaktır.\n\nSaygılarımızla,\nİnsan Kaynakları Müdürlüğü»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Doʻstga xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Doʻstingiz Emre’ga xat yozing: aralash ish modeli haqida — nimadan mamnunsiz va nima qiyin boʻldi.",
      "tr": "Arkadaşınız Emre’ye karma çalışma modeliyle ilgili deneyiminizi anlatan bir mektup yazınız. Nelerden memnun kaldığınızı ve nelerin sizi zorladığını belirtiniz.",
      "m": "Merhaba Emre! Nasılsın? Bizim şirkette üç aydır haftada iki gün evden çalışıyoruz. Trafiğe girmediğim için sabahları çok rahatım ve daha çok uyuyabiliyorum. Ama evde çocuklar varken dikkatimi toplamak zor oluyor, akşamları da e-postalara bakıyorum. Yine de bu düzenden memnunum. Sen nasıl çalışıyorsun? Bir gün buluşup konuşalım. Görüşürüz!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|emre"
       ],
       [
        "Mamnun boʻlgan tomonlar",
        "memnun|rahat|güzel|seviyorum|kolay|iyi"
       ],
       [
        "Qiyinchiliklar",
        "ama|ancak|zor|sorun|yorucu|maalesef"
       ],
       [
        "Doʻstga savol",
        "sen nasıl|sen ne|senin|sence"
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
      "d": "Kadrlar boʻlimiga rasmiy xat yozing: aralash modelning yaxshi tomonlari, qiyinchiliklar va takliflaringiz.",
      "tr": "İnsan Kaynakları Müdürlüğüne bir mektup yazınız. Karma modelin olumlu yönlerini ve karşılaştığınız zorlukları anlatınız; çalışma düzeninin nasıl iyileştirilebileceğine dair önerilerde bulununuz.",
      "m": "Sayın İnsan Kaynakları Müdürlüğü,\n\nKarma çalışma modeliyle ilgili görüşlerimi sorduğunuz için teşekkür ederim.\n\nÖncelikle evden çalıştığım günlerde yola harcadığım iki saati kazanıyorum ve bu sayede raporlarımı çok daha dikkatli hazırlayabiliyorum. Ofiste geçirdiğim günler ise ekip arkadaşlarımla fikir alışverişi yapmak için oldukça verimli geçiyor. Ayrıca bu düzen sayesinde iş ve aile hayatımı daha dengeli bir şekilde planlayabiliyorum.\n\nBununla birlikte bazı zorluklar yaşadım. Ekibimizin her üyesi farklı günlerde ofise geldiği için bazen bütün haftayı kimseyle yüz yüze görüşmeden geçiriyorum. Ayrıca evden çalıştığım günlerde akşam saatlerinde de sık sık iş e-postaları alıyorum. Bu durum zaman zaman dinlenmemi zorlaştırıyor.\n\nBu nedenle her ekibin aynı günlerde ofise gelmesini öneriyorum. Böylece toplantılar ofis günlerinde toplanabilir. Bunun yanı sıra mesai saatleri dışında e-posta gönderilmemesi konusunda açık bir kural konulması çalışanların motivasyonunu artıracaktır.\n\nÖnerilerimin dikkate alınacağını umuyorum.\n\nSaygılarımla,\nSelin Arslan",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|müdürlüğü"
       ],
       [
        "Ijobiy tomonlar",
        "kazan|verimli|sayesinde|olumlu|memnun|dikkatli"
       ],
       [
        "Qiyinchiliklar",
        "zorluk|sorun|ne yazık ki|maalesef|bununla birlikte|ancak"
       ],
       [
        "Takliflar",
        "öner|rica|olmalı|gerek|gelmesini|konulması|gönderilmemesi"
       ],
       [
        "Rasmiy ohang",
        "rica|umuyor|dikkate|teşekkür ederim"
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
      "d": "Forumga post yozing: «Yoshlar oʻz biznesini ochishi kerakmi yoki kompaniyada ishlashi kerakmi?» Fikringizni dalil va misollar bilan asoslang.",
      "tr": "Kariyer konusunu ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Gençler kendi işini mi kurmalı, yoksa bir şirkette mi çalışmalı?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Patron mu olmalı, çalışan mı?\n\nMerhaba arkadaşlar! İki yıl önce üniversiteden mezun olan biri olarak bu konuda kendi deneyimimi paylaşmak istiyorum.\n\nBence gençler kendi işini kurmadan önce birkaç yıl bir şirkette çalışmalı. Çünkü okulda öğrendiklerimiz iş hayatının ancak küçük bir kısmını oluşturuyor. Örneğin ben bir yazılım şirketinde çalışmaya başladığımda müşteriyle nasıl konuşulacağını, bütçenin nasıl yönetileceğini ve bir ekibin nasıl yönlendirileceğini deneyimli meslektaşlarımı izleyerek öğrendim. Ayrıca düzenli bir maaş, insanın birikim yapmasını ve geleceğini planlamasını kolaylaştırıyor. Bir hata yaptığınızda da bedelini tek başınıza ödemiyorsunuz.\n\nÖte yandan kendi işini kurmanın da büyük avantajları var. İnsan kendi fikrini hayata geçirdiğinde çok daha motive oluyor ve zamanını özgürce planlayabiliyor. Üniversiteden arkadaşım Deniz, mezun olur olmaz küçük bir tasarım stüdyosu açtı. İlk yıl çok zorlandı, ama şimdi beş kişiye iş veriyor. Üstelik genç yaşta risk almak daha kolay, çünkü bakmamız gereken bir aile ya da ödememiz gereken büyük borçlar genellikle henüz yok.\n\nSonuç olarak tek bir doğru cevap yok. Her şey kişinin karakterine, fikrine ve hazırlığına bağlı. Ama deneyim kazanmadan atılan adımın çok daha riskli olduğunu düşünüyorum. Önemli olan, hangi yolu seçersek seçelim öğrenmeyi bırakmamak.\n\nSiz ne düşünüyorsunuz? Kendi işini kuranlar deneyimlerini yorumlarda paylaşabilir mi?",
      "need": [
       [
        "Mavzu",
        "kendi işini|girişim|şirket|patron|çalışan"
       ],
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"
       ],
       [
        "Dalil va misol",
        "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"
       ],
       [
        "Ikkinchi tomon",
        "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz ne düşünüyorsunuz|sizce|yorum|paylaş|arkadaşlar"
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
      "qs": [
       {
        "q": "Şu anda ne iş yapıyorsunuz ya da hangi mesleği yapmak istiyorsunuz?",
        "kw": "iş|meslek|çalış|öğrenci|mühendis|öğretmen|doktor|yazılım|istiyorum|çünkü|şirket",
        "m": "Şu anda üniversitenin son sınıfındayım ve bilgisayar mühendisliği okuyorum. Mezun olunca bir yazılım şirketinde mobil uygulama geliştirmek istiyorum. Çünkü insanların günlük hayatını kolaylaştıran bir şey üretmek bana çok anlamlı geliyor."
       },
       {
        "q": "Çocukken ne olmak istiyordunuz?",
        "kw": "çocuk|olmak|istiyordum|hayal|doktor|pilot|öğretmen|futbolcu|astronot|değişti|neden",
        "m": "Çocukken astronot olmak istiyordum. Geceleri balkonda yıldızlara bakar, uzaya gittiğimi hayal ederdim. Büyüdükçe bu hayal değişti, ama bilime olan merakım hiç azalmadı. Belki de mühendisliği bu yüzden seçtim."
       },
       {
        "q": "Hiç yarı zamanlı bir işte çalıştınız mı?",
        "kw": "yarı zamanlı|çalış|kafe|mağaza|öğrenci|yaz|para|deneyim|öğren|müşteri",
        "m": "Evet, lisedeyken yaz tatillerinde bir kafede garson olarak çalıştım. Hem kendi harçlığımı kazandım hem de müşterilerle iletişim kurmayı öğrendim. Zor günler de oldu, ama bu iş bana sorumluluk duygusu kazandırdı."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "evofis",
       "acikofis"
      ],
      "lv": "B1",
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|ev|ofis|bilgisayar|kedi|toplantı|çalış|kalabalık|yalnız|rahat|karşılaştır|farklı|birinci|ikinci",
        "m": "Birinci resimde evinde dizüstü bilgisayarla çalışan bir kadın var. Rahat kıyafetleri giymiş, kucağında da bir kedi oturuyor. İkinci resimde ise kalabalık bir ofiste çalışanlar bir masanın etrafında toplantı yapıyor. Birinci resimdeki ortam daha sakin ve rahat görünüyor, ikincisi ise daha hareketli ve resmî."
       },
       {
        "q": "Sizce evden çalışmanın en büyük avantajı ve dezavantajı nedir?",
        "kw": "ev|çalış|avantaj|dezavantaj|yol|trafik|zaman|yalnız|dikkat|aile|sınır|bence",
        "m": "Bence evden çalışmanın en büyük avantajı, yola zaman harcamamak. O zamanı ailemize ya da sporumuza ayırabiliyoruz. En büyük dezavantajı ise yalnızlık. Ayrıca evde iş ile özel hayat arasındaki sınırı korumak zor oluyor."
       },
       {
        "q": "İnsanlar iş seçerken en çok neye dikkat etmeli?",
        "kw": "iş|seç|maaş|mutlu|sev|gelişim|ortam|ekip|yöneticisi|yakın|dikkat|bence|önemli",
        "m": "Bence insanlar iş seçerken önce o işi sevip sevmeyeceklerine dikkat etmeli. Maaş elbette önemli, ama sevmediğimiz bir işte uzun süre mutlu olamayız. Ayrıca kendimizi geliştirebileceğimiz bir ortam ve iyi bir ekip de çok önemli."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "akillisera"
      ],
      "lv": "B2",
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Sizce gelecekte hangi meslekler daha önemli hâle gelecek?",
         "Teknoloji sizin mesleğinizi ya da hayalinizdeki mesleği nasıl değiştirebilir?",
         "Yeni bir meslek öğrenmeniz gerekseydi neler yapardınız?"
        ],
        "kw": "meslek|gelecek|teknoloji|sera|tarım|tablet|sensör|veri|yazılım|sağlık|bakım|çevre|değiş|öğren|kurs|staj",
        "m": "Resimde bir serada elindeki tabletle bitkileri kontrol eden genç bir tarım teknisyeni görüyorum. Bitkilerin arasında sensörler var ve tablette sıcaklık ve nem bilgileri görünüyor. Bu resim bana tarımın bile ne kadar değiştiğini gösteriyor. Bence gelecekte veri analizi, yazılım ve yapay zekâyla ilgili mesleklerin yanında sağlık, yaşlı bakımı ve çevre dostu enerji alanları da çok önemli hâle gelecek. Benim hayalimdeki meslek öğretmenlik. Teknoloji bu mesleği de değiştiriyor; artık öğretmenler sadece ders anlatmıyor, dijital araçlarla her öğrenciye uygun materyaller hazırlıyor. Yine de bir öğretmenin öğrenciye verdiği güveni hiçbir makinenin veremeyeceğini düşünüyorum. Yeni bir meslek öğrenmem gerekseydi önce o alanda çalışan insanlarla konuşurdum. Sonra çevrim içi kurslara katılır, mümkünse kısa bir staj yapardım. Bence en önemli şey, merakımızı kaybetmeden öğrenmeye devam etmek."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
      "qs": [
       {
        "q": "«Üniversite diploması iş bulmak için hâlâ gerekli mi?»",
        "pro": [
         "Düzenli ve derinlemesine bir bilgi birikimi sağlar.",
         "Doktorluk, avukatlık gibi pek çok meslek için yasal bir zorunluluktur.",
         "Geniş bir sosyal ve mesleki çevre kazandırır."
        ],
        "con": [
         "Pek çok beceri kısa kurslarla da kazanılabilir.",
         "Birçok şirket artık diplomaya değil, yeteneğe bakıyor.",
         "Üniversite eğitimi uzun ve masraflıdır."
        ],
        "kw": "üniversite|diploma|iş|meslek|beceri|kurs|şirket|yetenek|doktor|avukat|deneyim|masraf|gerekli|bence|öte yandan",
        "m": "Üniversite diplomasının iş bulmak için hâlâ gerekli olup olmadığı, özellikle gençler arasında sık tartışılan bir konu. Diplomayı savunanlar, üniversitenin düzenli ve derinlemesine bir bilgi birikimi sağladığını vurguluyor. Gerçekten de doktorluk, avukatlık ya da mühendislik gibi mesleklerde diploma yalnızca bir belge değil, yasal bir zorunluluk. Ayrıca üniversite yılları insana geniş bir sosyal ve mesleki çevre kazandırıyor; ilk iş fırsatları çoğu zaman bu çevreden geliyor. Öte yandan iş dünyası hızla değişiyor. Yazılım, tasarım ya da dijital pazarlama gibi alanlarda pek çok beceri birkaç aylık yoğun kurslarla da kazanılabiliyor. Bazı büyük şirketler artık adayların diplomasına değil, ortaya koyduğu projelere ve yeteneğe bakıyor. Üstelik dört yıllık bir eğitimin hem zaman hem de para açısından ciddi bir yük olduğunu unutmamak gerekiyor. Bana göre diplomanın değeri mesleğe göre değişiyor. Bazı alanlarda vazgeçilmez, bazılarında ise beceri ve deneyim çok daha belirleyici. Kısacası diploma tek başına yeterli değil; onu sürekli öğrenme ve gerçek deneyimle desteklemek gerekiyor."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b8",
   "tr": "8. Bilet",
   "uz": "8-bilet · Raqamli dunyo",
   "l": {
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Şifrem çok uzun ve karmaşık, unutmam imkânsız.",
         "Hatırlamıyorum, sanırım iki yıl önce.",
         "Şifremi kimseyle paylaşmam."
        ],
        "a": 1,
        "e": "Savol: «Şifreni en son ne zaman değiştirdin?» (parolingni oxirgi marta qachon oʻzgartirding?) — vaqt haqidagi javob: B.",
        "audio": {
         "cast": {
          "Ayşe": "f"
         },
         "lines": [
          [
           "Ayşe",
           "Şifreni en son ne zaman değiştirdin?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Evet, iki farklı haber sitesinden teyit ettim.",
         "Haberi bu sabah kahvaltıda telefonumdan okudum.",
         "Bu haber en çok gençlerin ilgisini çekiyor."
        ],
        "a": 0,
        "e": "Savol: «Bu haberi paylaşmadan önce doğruluğunu kontrol ettin mi?» (ulashishdan oldin tekshirdingmi?) — A: ha, ikki saytdan tasdiqladim.",
        "audio": {
         "cast": {
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Bu haberi paylaşmadan önce doğruluğunu kontrol ettin mi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Hesaplarımı kapatmak sandığımdan çok daha kolaydı.",
         "Hesaplarımı geçen ay bir hafta içinde kapattım.",
         "Kendimi sürekli başkalarıyla kıyaslamaktan yorulmuştum."
        ],
        "a": 2,
        "e": "Savol: «Neden sosyal medya hesaplarını kapattın?» (nega ijtimoiy tarmoqdagi hisoblaringni yopding?) — sabab: oʻzimni doim boshqalar bilan solishtirishdan charchadim: C.",
        "audio": {
         "cast": {
          "Oya": "f"
         },
         "lines": [
          [
           "Oya",
           "Neden sosyal medya hesaplarını kapattın?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Ayakkabıları geçen hafta sipariş ettim.",
         "Fotoğraftakiyle aynı, numarası da tam oldu.",
         "İnternetten alışveriş yapmayı severim."
        ],
        "a": 1,
        "e": "Savol: «İnternetten aldığın ayakkabılar nasıl çıktı?» (internetdan olgan poyabzaling qanday chiqdi?) — natija: rasmdagidek, oʻlchami ham mos: B.",
        "audio": {
         "cast": {
          "Cem": "m"
         },
         "lines": [
          [
           "Cem",
           "İnternetten aldığın ayakkabılar nasıl çıktı?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Telefonum yeni bir model, çok hızlı.",
         "Mesaj sabah saat sekizde gelmişti galiba.",
         "Hayır, hemen sildim ve bankamı aradım."
        ],
        "a": 2,
        "e": "Savol: «Telefonuna gelen o şüpheli bağlantıya tıkladın mı?» (shubhali havolani bosdingmi?) — C: yoʻq, darhol oʻchirdim.",
        "audio": {
         "cast": {
          "Ece": "f"
         },
         "lines": [
          [
           "Ece",
           "Telefonuna gelen o şüpheli bağlantıya tıkladın mı?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Evet, ekranın başından kalkmıyor; gözü başka şey görmüyor.",
         "Kardeşim on iki yaşında, bu yıl ortaokula gidiyor.",
         "Bilgisayarımız biraz yavaş, yenisini almalıyız."
        ],
        "a": 0,
        "e": "Savol: «Kardeşin bütün gün bilgisayar oyunu mu oynuyor?» — «gözü başka bir şey görmüyor» — boshqa hech narsani koʻrmayapti: A.",
        "audio": {
         "cast": {
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Kardeşin bütün gün bilgisayar oyunu mu oynuyor?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Dersler her gün saat dokuzda başlayıp öğlen bitiyor.",
         "Okulun kendi geliştirdiği bir uygulamayı kullanıyoruz.",
         "Öğretmenimiz derste çok anlayışlı ve sabırlı."
        ],
        "a": 1,
        "e": "Savol: «Çevrim içi derslere katılmak için hangi programı kullanıyorsunuz?» (onlayn darslar uchun qaysi dastur?) — maktabning oʻz ilovasi: B.",
        "audio": {
         "cast": {
          "Gül": "f"
         },
         "lines": [
          [
           "Gül",
           "Çevrim içi derslere katılmak için hangi programı kullanıyorsunuz?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Fotoğraf çekmeyi çok severim, her gün çekerim.",
         "Telefonumun kamerası çok iyi, renkleri canlı.",
         "Özel hayatımı yabancıların görmesini istemiyorum."
        ],
        "a": 2,
        "e": "Savol: «Fotoğraflarını neden herkese açık paylaşmıyorsun?» (suratlaringni nega hammaga ochiq joylamaysan?) — sabab: shaxsiy hayotimni begonalar koʻrishini istamayman: C.",
        "audio": {
         "cast": {
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "Fotoğraflarını neden herkese açık paylaşmıyorsun?"
          ]
         ]
        }
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B1",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "audio": {
       "cast": {
        "Sunucu": "f"
       },
       "lines": [
        [
         "Sunucu",
         "Şehrimizdeki ortaokullarda bu dönemden itibaren haftada bir saatlik dijital okuryazarlık dersi verilecek."
        ],
        [
         "Sunucu",
         "Dersin amacı, öğrencilerin internette karşılaştıkları bilgilerin doğruluğunu sorgulamayı öğrenmesi."
        ],
        [
         "Sunucu",
         "Programı hazırlayan uzmanlar, gençlerin büyük bölümünün bir içeriğin reklam mı, yoksa gerçek bir haber mi olduğunu ayırt edemediğini belirtiyor."
        ],
        [
         "Sunucu",
         "Derslerde öğrenciler, bir fotoğrafın gerçek olup olmadığını anlamak için görsel arama yapmayı ve bir haberi farklı kaynaklarla karşılaştırmayı öğrenecek."
        ],
        [
         "Sunucu",
         "Güçlü şifre oluşturmak ve kişisel bilgileri korumak da programın konuları arasında yer alıyor."
        ],
        [
         "Sunucu",
         "Dersi bilişim öğretmenleri değil, bu konuda özel bir eğitim alan sosyal bilgiler öğretmenleri verecek."
        ],
        [
         "Sunucu",
         "Program ilk yıl yirmi okulda deneme olarak uygulanacak; başarılı olursa bütün okullara yayılacak."
        ],
        [
         "Sunucu",
         "Velilere yönelik akşam seminerleri de planlanıyor; çünkü uzmanlara göre çocuklar internet alışkanlıklarını büyük ölçüde ailelerinden öğreniyor."
        ]
       ]
      },
      "qs": [
       {
        "q": "Dijital okuryazarlık dersi haftada iki saat olarak verilecektir.",
        "a": 1,
        "e": "Yanlış: «haftada bir saatlik» dars."
       },
       {
        "q": "Uzmanlara göre gençlerin çoğu reklamı gerçek haberden ayırt etmekte zorlanmaktadır.",
        "a": 0,
        "e": "Doğru: yoshlarning katta qismi reklamani haqiqiy xabardan ajrata olmaydi."
       },
       {
        "q": "Derslerde fotoğrafların gerçekliğini kontrol etme yöntemleri de öğretilecektir.",
        "a": 0,
        "e": "Doğru: rasmning haqiqiyligini bilish uchun tasvir boʻyicha qidiruv oʻrgatiladi."
       },
       {
        "q": "Dersi bilişim öğretmenleri verecektir.",
        "a": 1,
        "e": "Yanlış: maxsus tayyorlangan ijtimoiy fanlar oʻqituvchilari beradi."
       },
       {
        "q": "Program ilk yıl yalnızca yirmi okulda uygulanacaktır.",
        "a": 0,
        "e": "Doğru: birinchi yil 20 ta maktabda sinov tariqasida."
       },
       {
        "q": "Velilere yönelik herhangi bir etkinlik planlanmamıştır.",
        "a": 1,
        "e": "Yanlış: ota-onalar uchun kechki seminarlar rejalashtirilgan."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
      "o": [
       "Sosyal medyanın küçük işletmelere kazandırdıkları",
       "Uzaktaki aileyle bağ kurmanın yolu",
       "Beğeni sayısına bağımlı hâle gelmek",
       "Yanlış bilginin hızla yayılması",
       "Çevrim içi zorbalığın etkileri",
       "Sosyal medyada yeni bir dil öğrenmek"
      ],
      "audio": {
       "cast": {
        "Leyla": "f",
        "Burak": "m",
        "Selma": "f",
        "Emre": "m"
       },
       "lines": [
        [
         "Leyla",
         "Bir dönem paylaştığım her fotoğrafın kaç beğeni aldığını dakikada bir kontrol ediyordum. Beklediğim kadar beğeni gelmeyince bütün günüm kötü geçiyordu. Bir gün fark ettim ki fotoğraf çekmeyi sevdiğim için değil, başkalarının onayı için paylaşıyordum. Uygulamanın beğeni sayılarını gizleme ayarını açtım. Şimdi yalnızca gerçekten paylaşmak istediğim anları paylaşıyorum."
        ],
        [
         "Burak",
         "Annemle birlikte küçük bir zeytinyağı işletmesi yürütüyoruz. Eskiden ürünlerimizi yalnızca köyümüzün pazarında satabiliyorduk. Üç yıl önce bir sosyal medya hesabı açtık ve zeytin hasadından kısa videolar paylaşmaya başladık. Şimdi ülkenin dört bir yanından sipariş alıyoruz. Hiçbir reklam ajansıyla çalışmadan müşterilerimizle doğrudan bağ kurabiliyoruz."
        ],
        [
         "Selma",
         "Geçen kış mahalle grubumuzda, şehir suyunun zehirli olduğuna dair bir mesaj dolaştı. Komşularımın çoğu panikle marketlerdeki şişe suları tüketti. Ertesi gün belediye mesajın tamamen asılsız olduğunu açıkladı, ama açıklama ilk mesaj kadar ilgi görmedi. O günden beri bir mesajı iletmeden önce mutlaka resmî kaynaklardan kontrol ediyorum."
        ],
        [
         "Emre",
         "Ağabeyim on yıldır yurt dışında yaşıyor. Eskiden yalnızca bayramlarda telefonla kısa kısa konuşabiliyorduk. Şimdi aile grubumuzda her gün fotoğraflar ve sesli mesajlar paylaşıyoruz. Yeğenim yürümeye başladığında videosunu aynı gün izledik. Sosyal medyanın birçok kusuru var, ama benim için uzaktaki ailemle aramızdaki bir köprü."
        ]
       ]
      },
      "qs": [
       {
        "q": "1. konuşmacı (Leyla)",
        "a": 2,
        "e": "Leyla har daqiqada «yoqtirishlar» sonini tekshirgan, kayfiyati ularga bogʻliq boʻlgan: C."
       },
       {
        "q": "2. konuşmacı (Burak)",
        "a": 0,
        "e": "Burak zaytun moyi biznesi uchun sahifa ochib, butun mamlakatdan buyurtma oladi: A."
       },
       {
        "q": "3. konuşmacı (Selma)",
        "a": 3,
        "e": "Mahalla guruhida «suv zaharli» degan yolgʻon xabar tarqalgan, rad etish kam eʼtibor olgan: D."
       },
       {
        "q": "4. konuşmacı (Emre)",
        "a": 1,
        "e": "Akasi chet elda, endi oila guruhida har kuni bogʻlanishadi: B. Ortiqcha: E va F."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
      "map": {
       "w": 370,
       "h": 200,
       "gate": {
        "t": "Giriş",
        "x": 282,
        "y": 182,
        "w": 76,
        "h": 16
       },
       "paths": [
        [
         320,
         182,
         320,
         64
        ],
        [
         320,
         70,
         16,
         70
        ],
        [
         320,
         140,
         16,
         140
        ]
       ],
       "marks": [
        {
         "t": "Bilet",
         "x": 296,
         "y": 162,
         "r": 13
        }
       ],
       "boxes": [
        {
         "l": "A",
         "x": 20,
         "y": 6,
         "w": 180,
         "h": 52
        },
        {
         "l": "B",
         "x": 210,
         "y": 6,
         "w": 80,
         "h": 52
        },
        {
         "l": "C",
         "x": 20,
         "y": 82,
         "w": 80,
         "h": 46
        },
        {
         "l": "D",
         "x": 110,
         "y": 82,
         "w": 80,
         "h": 46
        },
        {
         "l": "E",
         "x": 200,
         "y": 82,
         "w": 90,
         "h": 46
        },
        {
         "l": "F",
         "x": 20,
         "y": 152,
         "w": 120,
         "h": 40
        },
        {
         "l": "G",
         "x": 150,
         "y": 152,
         "w": 110,
         "h": 40
        },
        {
         "l": "H",
         "x": 334,
         "y": 82,
         "w": 30,
         "h": 46
        }
       ],
       "img": {
        "src": "img/mock/b8-kroki.jpg",
        "w": 1000,
        "h": 562,
        "alt": "Kroki: Giriş, Bilet, Ana Koridor, 1. Koridor, 2. Koridor; A–H harfli salonlar"
       }
      },
      "audio": {
       "cast": {
        "Rehber": "f"
       },
       "lines": [
        [
         "Rehber",
         "Bilim ve Teknoloji Müzemize hoş geldiniz! Şu anda girişteyiz; biletlerinizi aldıysanız turumuza başlayabiliriz."
        ],
        [
         "Rehber",
         "Girişten düz ilerlerken sağ tarafınızda gördüğünüz küçük oda robotik atölyesi. Hafta sonları çocuklar burada kendi robotlarını yapıyor."
        ],
        [
         "Rehber",
         "Önünüze çıkan ilk koridordan sola döner dönmez solunuzdaki salon enerji salonu. Burada rüzgârın ve güneşin nasıl elektriğe dönüştüğünü görebilirsiniz."
        ],
        [
         "Rehber",
         "Aynı koridorda ilerlemeye devam ederseniz sağınızdaki ikinci oda insan vücuduna ayrılmış. Dev bir kalp modelinin içinden geçebilirsiniz."
        ],
        [
         "Rehber",
         "Ana koridora geri dönüp ikinci koridordan sola dönerseniz, döner dönmez sağınızdaki salonda optik illüzyonlar sergisi var."
        ],
        [
         "Rehber",
         "Son olarak ikinci koridorun sonuna kadar yürüyün; sağınızdaki en büyük salon uzay ve gezegenler salonu. Planetaryum gösterileri her saat başı başlıyor."
        ]
       ]
      },
      "qs": [
       {
        "q": "Robotik atölyesi",
        "a": 7,
        "e": "Kirishdan toʻgʻri yurganda oʻng tomondagi kichik xona: H."
       },
       {
        "q": "Enerji salonu",
        "a": 6,
        "e": "Birinchi yoʻlakdan chapga (gʻarbga) burilganda darhol chapdagi zal (janubda): G."
       },
       {
        "q": "İnsan vücudu",
        "a": 3,
        "e": "Birinchi yoʻlakda davom etsangiz oʻngdagi (shimoldagi) ikkinchi xona — birinchisi E: D."
       },
       {
        "q": "Optik illüzyonlar",
        "a": 1,
        "e": "Ikkinchi yoʻlakdan chapga burilganda darhol oʻngdagi zal: B."
       },
       {
        "q": "Uzay ve gezegenler",
        "a": 0,
        "e": "Ikkinchi yoʻlakning oxirida oʻngdagi eng katta zal: A. Ortiqcha: C, E, F."
       }
      ]
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Kadını arayan kişi ondan ne istemiştir?",
        "o": [
         "Bankaya gelip yeni bir kart almasını",
         "Kartının arkasındaki üç haneli kodu söylemesini",
         "Hesabındaki parayı başka bir hesaba aktarmasını"
        ],
        "a": 1,
        "e": "«Kartımın arkasındaki üç haneli kodu söylememi istediler»: B.",
        "h": "1-suhbat · Firibgar qoʻngʻirogʻi",
        "audio": {
         "cast": {
          "Kerem": "m",
          "Anne": "f"
         },
         "lines": [
          [
           "Kerem",
           "Anne, sesin çok telaşlı geliyor. Ne oldu?"
          ],
          [
           "Anne",
           "Az önce bankadan aradılar. Hesabımda şüpheli bir işlem varmış; kartımın arkasındaki üç haneli kodu söylememi istediler."
          ],
          [
           "Kerem",
           "Söylemedin, değil mi? Bankalar telefonda asla böyle bir bilgi istemez."
          ],
          [
           "Anne",
           "Söylemedim, ama adam o kadar kibar ve bilgiliydi ki az kalsın inanıyordum. Adımı, soyadımı, hatta oturduğum mahalleyi bile biliyordu."
          ],
          [
           "Kerem",
           "Dolandırıcılar bu bilgileri sosyal medyadan kolayca toplayabiliyor. Şimdi telefonu kapat, kartının arkasındaki numaradan bankayı kendin ara ve durumu anlat."
          ],
          [
           "Anne",
           "Tamam oğlum, hemen arıyorum. İyi ki seni aramışım."
          ]
         ]
        }
       },
       {
        "q": "Kerem annesine ne yapmasını tavsiye etmektedir?",
        "o": [
         "Arayan kişiye geri dönüp bilgilerini doğrulamasını",
         "Sosyal medya hesaplarını ve e-postasını hemen kapatmasını",
         "Bankayı kartın arkasındaki numaradan kendisinin aramasını"
        ],
        "a": 2,
        "e": "«Kartının arkasındaki numaradan bankayı kendin ara»: C."
       },
       {
        "q": "Doktora göre tableti bir anda tamamen yasaklamak neden doğru değildir?",
        "o": [
         "Genellikle istenen sonucun tersini doğurduğu için",
         "Çocuğun derslerinde geri kalmasına neden olacağı için",
         "Çocuğun arkadaşlarından uzaklaşmasına yol açacağı için"
        ],
        "a": 0,
        "e": "«Bir anda tamamen yasaklamak genellikle ters tepiyor» — teskari natija beradi: A.",
        "h": "2-suhbat · Bolaning ekran vaqti",
        "audio": {
         "cast": {
          "Ayşe": "f",
          "Doktor": "m"
         },
         "lines": [
          [
           "Ayşe",
           "Doktor Bey, oğlum yedi yaşında ve tablet elinden düşmüyor. Elinden aldığımızda ağlama krizine giriyor."
          ],
          [
           "Doktor",
           "Bu yaşta günde bir saatten fazla ekran süresi önermiyoruz. Ama tableti bir anda tamamen yasaklamak genellikle ters tepiyor."
          ],
          [
           "Ayşe",
           "Peki ne yapmamızı önerirsiniz?"
          ],
          [
           "Doktor",
           "Önce birlikte kurallar koyun; örneğin yemekte ve yatmadan bir saat önce ekran yok. Ekran süresini ödül ya da ceza olarak kullanmayın. En önemlisi de onun yerine geçecek keyifli etkinlikler bulun: parkta top oynamak, birlikte resim yapmak gibi."
          ],
          [
           "Ayşe",
           "Açıkçası biz de akşamları hep telefonla meşgulüz."
          ],
          [
           "Doktor",
           "İşte asıl nokta bu. Çocuklar söylediklerimizden çok yaptıklarımızı taklit eder. Siz de akşamları telefonunuzu bir kenara bırakırsanız, onu ikna etmeniz çok daha kolay olur."
          ]
         ]
        }
       },
       {
        "q": "Doktorun vurguladığı «asıl nokta» nedir?",
        "o": [
         "Ekran süresinin çocuğa ödül olarak kullanılması",
         "Çocuğa ekran yerine pahalı oyuncaklar alınması",
         "Ebeveynlerin kendi telefon kullanımıyla örnek olması"
        ],
        "a": 2,
        "e": "«Çocuklar söylediklerimizden çok yaptıklarımızı taklit eder» — ota-ona oʻrnak boʻlishi: C. A notoʻgʻri — shifokor buning aksini aytadi."
       },
       {
        "q": "Kaan Bey’e göre siber saldırıların çoğu nasıl başlamaktadır?",
        "o": [
         "Çok karmaşık yazılımlarla",
         "İnsan hatalarıyla",
         "Bilgisayarların çalınmasıyla"
        ],
        "a": 1,
        "e": "«Saldırıların büyük bölümü karmaşık yazılımlarla değil, insan hatalarıyla başlıyor»: B.",
        "h": "3-suhbat · Kiberxavfsizlik",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Kaan": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Kaan Bey, siber saldırıların çoğu nasıl gerçekleşiyor? Hepsi dâhi bilgisayar korsanlarının işi mi?"
          ],
          [
           "Kaan",
           "Aslında hayır. Saldırıların büyük bölümü karmaşık yazılımlarla değil, insan hatalarıyla başlıyor. Sahte bir e-postadaki bağlantıya tıklayan tek bir çalışan, bütün şirket ağının kapısını açabiliyor."
          ],
          [
           "Sunucu",
           "Bireyler kendilerini korumak için ne yapmalı?"
          ],
          [
           "Kaan",
           "Üç basit kural var. Birincisi, her hesap için farklı bir şifre kullanın. İkincisi, mümkün olan her yerde iki aşamalı doğrulamayı açın; yani şifrenin yanında telefonunuza gelen bir kodu da isteyin. Üçüncüsü, programlarınızı ve telefonunuzu güncel tutun; güncellemeler çoğu zaman güvenlik açıklarını kapatır."
          ],
          [
           "Sunucu",
           "Ücretsiz kablosuz ağlar hakkında ne düşünüyorsunuz?"
          ],
          [
           "Kaan",
           "Kafelerde ya da havalimanlarında haber okumak sorun değil; ama bu ağlarda banka işlemi yapmamanızı öneririm."
          ]
         ]
        }
       },
       {
        "q": "Kaan Bey ücretsiz kablosuz ağlarla ilgili ne önermektedir?",
        "o": [
         "Bu ağlara hiç bağlanılmamasını",
         "Bu ağlarda yalnızca haber okunmasını ve hiçbir şey indirilmemesini",
         "Bu ağlarda banka işlemi yapılmamasını"
        ],
        "a": 2,
        "e": "«Haber okumak sorun değil; ama bu ağlarda banka işlemi yapmamanızı öneririm»: C."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "audio": {
       "cast": {
        "Elif Hoca": "f"
       },
       "lines": [
        [
         "Elif Hoca",
         "Bugün dijital çağın görünmez pazarını konuşacağız: dikkat ekonomisi."
        ],
        [
         "Elif Hoca",
         "Ücretsiz kullandığımız pek çok uygulamanın asıl ürünü aslında bizim dikkatimizdir; şirketler bu dikkati reklam verenlere satarak gelir elde eder. Bu nedenle uygulamaların temel hedefi, bizi ekranın başında olabildiğince uzun süre tutmaktır."
        ],
        [
         "Elif Hoca",
         "Tasarımcılar bunun için psikolojiden yararlanır. Örneğin sayfayı aşağı çekerek yenileme hareketi, kumar makinelerindeki kolu çekme hissine benzetilir: her yenilemede ne çıkacağını bilmemek, beynin ödül sistemini harekete geçirir."
        ],
        [
         "Elif Hoca",
         "Sonsuz kaydırma özelliği ise doğal durma noktalarını ortadan kaldırır. Bir gazetenin son sayfası ya da bir bölümün sonu eskiden bize burada durabilirsin diyordu; bugün ise içerik hiç bitmiyor."
        ],
        [
         "Elif Hoca",
         "Bildirimler de dikkatimizi parçalara böler. Araştırmalar, bir bildirimle bölünen bir işe yeniden tam olarak odaklanmanın ortalama yirmi dakika sürebildiğini gösteriyor."
        ],
        [
         "Elif Hoca",
         "Burada önemli bir ayrım yapmak gerekir: sorun teknolojinin kendisi değil, bizim yerimize karar veren tasarım tercihleridir. Nitekim bazı ülkelerde, çocuklara yönelik uygulamalarda sonsuz kaydırma ve otomatik oynatma gibi özelliklerin sınırlandırılması tartışılıyor."
        ],
        [
         "Elif Hoca",
         "Bireysel düzeyde ise bildirimleri kapatmak, telefonu yatak odasının dışında şarj etmek ve ekranı gri tonlara çevirmek gibi küçük adımların bile etkili olduğu görülüyor."
        ],
        [
         "Elif Hoca",
         "Son olarak şunu hatırlatmak isterim: dikkatimiz sınırlı bir kaynaktır ve onu neye verdiğimiz, aslında hayatımızı neye harcadığımızı belirler."
        ]
       ]
      },
      "qs": [
       {
        "q": "Konuşmacıya göre ücretsiz uygulamaların asıl ürünü nedir?",
        "o": [
         "Uygulamaların içinde satılan ürünler",
         "Kullanıcıların dikkati",
         "Kullanıcıların ödediği abonelik ücretleri"
        ],
        "a": 1,
        "e": "«Asıl ürünü aslında bizim dikkatimizdir» — kompaniyalar uni reklamachilarga sotadi: B."
       },
       {
        "q": "Sayfayı aşağı çekerek yenileme hareketi neden kumar makinesine benzetilmektedir?",
        "o": [
         "Belirsiz sonuç beynin ödül sistemini harekete geçirdiği için",
         "Her yenilemede kullanıcılardan küçük bir ücret istediği için",
         "Yalnızca yetişkinler tarafından ve geceleri kullanıldığı için"
        ],
        "a": 0,
        "e": "«Her yenilemede ne çıkacağını bilmemek, beynin ödül sistemini harekete geçirir»: A."
       },
       {
        "q": "Sonsuz kaydırma özelliğinin etkisi nedir?",
        "o": [
         "Sayfaların daha hızlı yüklenmesini sağlar.",
         "Kullanıcıların içerik bulmasını zorlaştırır.",
         "Doğal durma noktalarını ortadan kaldırır."
        ],
        "a": 2,
        "e": "«Doğal durma noktalarını ortadan kaldırır» — kontent hech tugamaydi: C."
       },
       {
        "q": "Araştırmalara göre bildirimle bölünen bir işe yeniden odaklanmak ne kadar sürebilir?",
        "o": [
         "Yalnızca birkaç saniye",
         "Ortalama yirmi dakika",
         "Yaklaşık iki saat kadar"
        ],
        "a": 1,
        "e": "«Ortalama yirmi dakika sürebildiğini»: B."
       },
       {
        "q": "Konuşmacının yaptığı «önemli ayrım» hangisidir?",
        "o": [
         "Sorunun teknolojinin kendisinde değil, tasarım tercihlerinde olduğu",
         "Çocukların bu tasarımlardan yetişkinlerden daha az etkilendiği",
         "Uygulamalardaki reklamların tamamen yasaklanması gerektiği"
        ],
        "a": 0,
        "e": "«Sorun teknolojinin kendisi değil, bizim yerimize karar veren tasarım tercihleridir»: A."
       },
       {
        "q": "Konuşmacının bireysel düzeyde önerdiği adımlardan biri hangisidir?",
        "o": [
         "Telefonu ve sosyal medyayı tamamen bırakmak",
         "Bildirimleri hızlı görmek için yeni telefon almak",
         "Telefonu yatak odasının dışında şarj etmek"
        ],
        "a": 2,
        "e": "Bildirishnomalarni oʻchirish, telefonni yotoqxonadan tashqarida quvvatlash, ekranni kulrang qilish: C."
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
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
      "title": "Güçlü Bir Şifre Nasıl Oluşturulur?",
      "text": "Hesaplarımızı korumanın ilk adımı güçlü bir şifre kullanmaktır. Ne var ki pek çok kişi hâlâ doğum tarihi ya da «123456» gibi kolayca (1) ___ şifreler seçiyor. Bilgisayar programları bu tür şifreleri saniyeler içinde çözebiliyor.\n\nUzmanlar, rastgele harf dizileri yerine birbiriyle ilgisiz birkaç kelimeden oluşan uzun bir ifade kullanmayı öneriyor. Örneğin «mavi bisiklet sabah çay içer» gibi bir ifadeyi (2) ___ kolaydır, ama kırmak çok zordur. Şifrenin uzunluğu, içerdiği özel karakterlerden daha (3) ___ bir rol oynar.\n\nBir diğer önemli kural, aynı şifreyi birden fazla hesapta kullanmamaktır. Bir sitede yaşanan veri sızıntısı, aynı şifreyle korunan bütün hesaplarınızı (4) ___ bırakabilir. Onlarca farklı şifreyi akılda tutmak elbette zor; bu yüzden şifre yöneticisi adı verilen uygulamalar giderek (5) ___ kazanıyor.\n\nSon olarak, şifre ne kadar güçlü olursa olsun, onu kimseyle paylaşmamak gerekir. Bankanızdan geldiğini (6) ___ bir mesajda şifreniz soruluyorsa, bunun bir dolandırıcılık girişimi olduğundan emin olabilirsiniz.",
      "o": [
       "savunmasız",
       "iddia eden",
       "unutulmuş",
       "hatırlamak",
       "tahmin edilebilen",
       "korumalı",
       "belirleyici",
       "popülerlik"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 4,
        "e": "«Kolayca tahmin edilebilen şifreler» — oson taxmin qilinadigan parollar (tugʻilgan sana, 123456)."
       },
       {
        "q": "2. boşluk",
        "a": 3,
        "e": "«Bir ifadeyi hatırlamak kolaydır, ama kırmak çok zordur» — eslab qolish oson, buzish qiyin."
       },
       {
        "q": "3. boşluk",
        "a": 6,
        "e": "«Daha belirleyici bir rol oynar» — uzunlik maxsus belgilardan koʻra hal qiluvchiroq."
       },
       {
        "q": "4. boşluk",
        "a": 0,
        "e": "«Bütün hesaplarınızı savunmasız bırakabilir» — barcha hisoblaringizni himoyasiz qoldirishi mumkin."
       },
       {
        "q": "5. boşluk",
        "a": 7,
        "e": "«Giderek popülerlik kazanıyor» — tobora ommalashmoqda."
       },
       {
        "q": "6. boşluk",
        "a": 1,
        "e": "«Bankanızdan geldiğini iddia eden bir mesaj» — bankdan kelganini daʼvo qiladigan xabar. Ortiqcha: «unutulmuş», «korumalı»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
      "o": [
       "Muhasebe büromuzda geçen ay bir çalışanımız sahte bir faturaya tıkladı; bunun bir daha olmasını istemiyoruz.",
       "Telefonumun ekranı kırıldı, ama garantisi hâlâ devam ediyor; yetkili servisi arıyorum.",
       "Dedemin gençlik yıllarından kalma fotoğrafları solmaya başladı; onları kalıcı olarak saklamak istiyorum.",
       "Hafta boyu ekran başındayım; hafta sonu doğada, telefonsuz birkaç saat geçirmek istiyorum.",
       "Kızım ilk telefonunu aldı; hangi uygulamaları kullandığını nasıl takip edeceğimi bilmiyorum.",
       "Yeni bir internet paketi almak istiyorum; en hızlı bağlantıyı sunan firmayı arıyorum.",
       "Bilgisayarım son günlerde çok yavaşladı ve sürekli garip reklamlar açılıyor.",
       "Evde ördüğüm atkı ve bereleri daha fazla kişiye ulaştırmak istiyorum.",
       "Bütçem kısıtlı, ama üniversite için iyi bir dizüstü bilgisayara ihtiyacım var.",
       "Arkadaşlarımla bir sohbet programı kaydetmek istiyoruz, ama evde çok fazla gürültü var."
      ],
      "qs": [
       {
        "q": "FOTOĞRAF ARŞİVİ DİJİTALLEŞTİRME — Eski aile fotoğraflarınızı ve videokasetlerinizi dijital ortama aktarıyoruz. Bulut depolama hediyeli!",
        "a": 2,
        "e": "Eski oilaviy suratlarni raqamlashtirish — bobosining rangi oʻchayotgan suratlari: C."
       },
       {
        "q": "ÇOCUKLAR İÇİN GÜVENLİ İNTERNET SEMİNERİ — Ebeveynlere yönelik: çocuğunuzu çevrim içi tehlikelerden nasıl korursunuz? Ebeveyn denetimi ayarları uygulamalı olarak gösterilecek.",
        "a": 4,
        "e": "Ota-ona nazorati sozlamalari — qiziga birinchi telefon olgan ota-ona: E."
       },
       {
        "q": "İKİNCİ EL ELEKTRONİK — Garantili yenilenmiş telefon ve bilgisayarlar, sıfırının yarı fiyatına. Eski cihazınızı getirin, indirim kazanın.",
        "a": 8,
        "e": "Yangisining yarim narxidagi kafolatli kompyuterlar — byudjeti cheklangan talaba: I."
       },
       {
        "q": "E-TİCARET ATÖLYESİ — El yapımı ürünlerinizi internette nasıl satarsınız? Fotoğraf çekiminden kargo süreçlerine kadar her şey. Kadın girişimcilere ücretsiz.",
        "a": 7,
        "e": "Qoʻlda yasalgan mahsulotlarni internetda sotish — toʻqigan sharf va shapkalarini sotmoqchi boʻlgan ayol: H."
       },
       {
        "q": "SİBER GÜVENLİK DANIŞMANLIĞI — Küçük işletmeler için: müşteri verilerinizi koruyun, çalışanlarınıza sahte e-postaları tanımayı öğretin.",
        "a": 0,
        "e": "Xodimlarga soxta xatlarni tanishni oʻrgatish — xodimi soxta schyotni bosgan buxgalteriya byurosi: A."
       },
       {
        "q": "PODCAST STÜDYOSU KİRALIK — Ses yalıtımlı stüdyo, profesyonel mikrofonlar ve kurgu desteği. Saatlik kiralama, öğrencilere indirim.",
        "a": 9,
        "e": "Ovoz izolyatsiyali studiya — uyda shovqin koʻp, suhbat dasturi yozmoqchi boʻlgan doʻstlar: J."
       },
       {
        "q": "DİJİTAL DETOKS YÜRÜYÜŞLERİ — Her pazar sabahı telefonlarımızı kasada bırakıp ormanda üç saat yürüyoruz. Katılım ücretsiz, kayıt gerekli.",
        "a": 3,
        "e": "Telefonsiz oʻrmonda sayr — hafta boʻyi ekranda oʻtirgan odam: D."
       },
       {
        "q": "BİLGİSAYAR TAMİR SERVİSİ — Virüs temizliği, yavaşlayan bilgisayarlara bakım, ekran değişimi. Aynı gün teslim, eve servis imkânı.",
        "a": 6,
        "e": "Viruslarni tozalash, sekinlashgan kompyuter — reklamalar ochilayotgan sekin kompyuter: G. Ortiqcha: B (telefon, rasmiy servis) va F."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
      "title": "Dijital Dünyada Yaşamak",
      "o": [
       "Ekran Işığı ve Uyku Düzeni",
       "Çevrim İçi Alışverişin Gizli Maliyetleri",
       "Veri Merkezlerinin Çevresel Ayak İzi",
       "Daktilonun İcadı",
       "Kayıt Altındaki Hayatlar: Dijital Ayak İzi",
       "Yaşlıların Dijital Dünyaya Katılımı",
       "Video Oyunlarının Bilişsel Etkileri",
       "Radyo Tiyatrosunun Altın Çağı"
      ],
      "qs": [
       {
        "q": "İnternette yaptığımız her arama, beğendiğimiz her paylaşım ve ziyaret ettiğimiz her site, arkamızda görünmez bir iz bırakır. Bu izler bir araya geldiğinde, ilgi alanlarımızdan alışveriş alışkanlıklarımıza kadar ayrıntılı bir profil oluşturur. Pek çok işveren, bir adayı işe almadan önce onun sosyal medya geçmişine göz atıyor. Yıllar önce düşünmeden yapılmış bir paylaşım, bugün bir iş fırsatını kaybetmeye yol açabiliyor.",
        "a": 4,
        "e": "Har bir qidiruv va ulashish iz qoldiradi, ish beruvchilar koʻrib chiqadi: E.",
        "h": "I. paragraf"
       },
       {
        "q": "Akşamları yatakta telefona bakmak pek çok kişinin alışkanlığı. Oysa ekranların yaydığı mavi ışık, beynimize hâlâ gündüz olduğu mesajını vererek uyku hormonunun salgılanmasını geciktiriyor. Üstelik okuduğumuz haberler ve gelen mesajlar zihnimizi uyarılmış hâlde tutuyor. Uzmanlar, yatmadan en az bir saat önce ekranları bırakmayı ve telefonu yatak odasının dışında tutmayı öneriyor.",
        "a": 0,
        "e": "Koʻk nur uyqu gormonini kechiktiradi: A.",
        "h": "II. paragraf"
       },
       {
        "q": "«Bulut» kelimesi, verilerimizin havada süzülen hafif bir şey olduğu izlenimini veriyor. Gerçekte ise fotoğraflarımız ve e-postalarımız, dev binalardaki binlerce sunucuda saklanıyor. Bu veri merkezleri hem çalışmak hem de soğutulmak için muazzam miktarda elektrik ve su tüketiyor. Bazı şirketler, merkezlerini soğuk iklimli bölgelere taşıyarak ya da yenilenebilir enerji kullanarak bu yükü azaltmaya çalışıyor.",
        "a": 2,
        "e": "Serverlar koʻp elektr va suv sarflaydi: C.",
        "h": "III. paragraf"
       },
       {
        "q": "Video oyunları uzun süre yalnızca zaman kaybı olarak görüldü. Ancak bazı araştırmalar, belirli oyun türlerinin görsel dikkat, uzamsal düşünme ve hızlı karar verme gibi becerileri geliştirebildiğini ortaya koyuyor. Cerrahlık eğitiminde bile simülasyon oyunlarından yararlanılıyor. Elbette bu olumlu etkiler, oyunların ölçülü oynanması ve uyku ile sosyal hayatın ihmal edilmemesi koşuluna bağlı.",
        "a": 6,
        "e": "Oʻyinlar diqqat, fazoviy fikrlash va tez qaror qabul qilishni rivojlantiradi: G.",
        "h": "IV. paragraf"
       },
       {
        "q": "Banka işlemlerinden hastane randevularına kadar pek çok hizmetin dijitalleşmesi, teknolojiyle büyümemiş yaşlıları zor durumda bırakabiliyor. Bu kuşağın bir kısmı, sırf uygulama kullanamadığı için hizmetlere erişmekte zorlanıyor. Bazı belediyeler, gençlerin gönüllü olarak yaşlılara akıllı telefon kullanmayı öğrettiği programlar başlattı. Bu programlar hem dijital uçurumu daraltıyor hem de kuşaklar arasında yeni bir bağ kuruyor.",
        "a": 5,
        "e": "Keksalar ilovalardan foydalana olmaydi, yoshlar ularga oʻrgatadi: F.",
        "h": "V. paragraf"
       },
       {
        "q": "İnternetten alışveriş zaman kazandırıyor ve çoğu zaman daha uygun fiyatlar sunuyor. Ama bu kolaylığın bir bedeli var. Tek tıkla verilen siparişler, ihtiyacımız olmayan ürünleri almamıza yol açabiliyor. Ücretsiz iade imkânı ise iade edilen milyonlarca ürünün taşınması nedeniyle ciddi bir karbon ayak izi yaratıyor; bazı ürünler iade edildikten sonra yeniden satılmak yerine imha ediliyor.",
        "a": 1,
        "e": "Keraksiz xaridlar, qaytarishning uglerod izi: B. Ortiqcha: D va H.",
        "h": "VI. paragraf"
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "B2",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "Sosyal Medya ve Gençlerin Ruh Sağlığı",
      "text": "Son on yılda gençlerin sosyal medyada geçirdiği süre hızla artarken, aynı dönemde kaygı ve depresyon belirtileri gösteren gençlerin oranında da bir yükseliş gözlemlendi. Bu eş zamanlılık, pek çok kişiyi sosyal medyanın gençlerin ruh sağlığına zarar verdiği sonucuna götürdü. Ancak bilim insanları, iki olgunun aynı anda yaşanmasının birinin diğerine neden olduğu anlamına gelmediğini hatırlatıyor.\n\nAraştırmaların sonuçları, sanıldığından daha karmaşık bir tablo çiziyor. Sosyal medyayı ölçülü kullanan gençlerin, hiç kullanmayanlara göre kendilerini daha az yalnız hissettiğini gösteren çalışmalar da var. Asıl belirleyici olan, ne kadar süre değil, nasıl kullanıldığı gibi görünüyor. Arkadaşlarıyla aktif olarak yazışan ve içerik üreten gençler genellikle olumlu etkiler bildirirken, başkalarının paylaşımlarını saatlerce pasif biçimde izleyenlerde kıskançlık ve yetersizlik duyguları daha sık görülüyor.\n\nÖzellikle görüntüye dayalı platformlar, filtrelerle kusursuzlaştırılmış bedenler ve hayatlar sunarak gençlerin kendilerini sürekli başkalarıyla kıyaslamasına yol açıyor. Ergenlik döneminde kimlik ve öz güven henüz gelişmekteyken bu kıyaslar daha derin izler bırakabiliyor.\n\nUzmanlar yasaklardan çok bilinçlendirmeyi öneriyor. Gençlerin, gördükleri görüntülerin çoğunun düzenlenmiş olduğunu fark etmesi, kendi kullanım alışkanlıklarını gözlemlemesi ve rahatsız edici hesapları takipten çıkarabilmesi önemli. Ailelere ise çocuklarıyla ekran süresinden çok, ekranda neler yaşadıklarını konuşmaları tavsiye ediliyor.",
      "qs": [
       {
        "q": "Bilim insanlarına göre ilk paragrafta sözü edilen eş zamanlılık neyi kanıtlamaz?",
        "o": [
         "Gençlerin sosyal medyada eskisinden daha çok vakit geçirdiğini",
         "Sosyal medyanın gençlerdeki kaygı ve depresyonun nedeni olduğunu",
         "Gençlerde kaygı ve depresyon belirtilerinin arttığını",
         "Bu araştırmaların son on yıl içinde yapılmış olduğunu"
        ],
        "a": 1,
        "e": "Ikki hodisaning bir vaqtda boʻlishi biri ikkinchisining sababi ekanini anglatmaydi: B."
       },
       {
        "q": "Metne göre sosyal medyanın etkisini belirleyen asıl etken nedir?",
        "o": [
         "Kullanılan telefonun markası ve modeli",
         "Gençlerin yaşadığı şehir",
         "Sosyal medyanın nasıl kullanıldığı",
         "Günde kaç saat uyunduğu"
        ],
        "a": 2,
        "e": "«Asıl belirleyici olan, ne kadar süre değil, nasıl kullanıldığı»: C."
       },
       {
        "q": "Görüntüye dayalı platformların ergenler üzerindeki olumsuz etkisi neden daha derin olabilir?",
        "o": [
         "Ergenlikte kimlik ve öz güvenin henüz gelişmekte olması",
         "Ergenlerin bu platformları yetişkinlerden daha az kullanması",
         "Bu platformların ergenler için ücretli ve pahalı olması",
         "Ergenlerin fotoğraflarda filtre kullanmayı hiç bilmemesi"
        ],
        "a": 0,
        "e": "«Kimlik ve öz güven henüz gelişmekteyken bu kıyaslar daha derin izler bırakabiliyor»: A."
       },
       {
        "q": "Uzmanların ailelere tavsiyesi nedir?",
        "o": [
         "Çocuklarının telefonlarını tamamen yasaklamaları",
         "Ekran süresini kesin saatlerle sınırlamaları",
         "Çocuklarının sosyal medya hesaplarını kendilerinin yönetmesi",
         "Çocuklarıyla ekranda neler yaşadıklarını konuşmaları"
        ],
        "a": 3,
        "e": "«Ekran süresinden çok, ekranda neler yaşadıklarını konuşmaları»: D."
       },
       {
        "q": "Bazı araştırmalara göre sosyal medyayı ölçülü kullanan gençler, hiç kullanmayanlara göre kendilerini daha az yalnız hissetmektedir.",
        "a": 0,
        "e": "Doğru: shunday tadqiqotlar ham bor."
       },
       {
        "q": "Başkalarının paylaşımlarını pasif biçimde izlemek genellikle olumlu duygulara yol açar.",
        "a": 1,
        "e": "Yanlış: passiv kuzatuvchilarda hasad va yetishmovchilik hissi koʻproq."
       },
       {
        "q": "Kızlar, sosyal medyanın olumsuz etkilerinden erkeklere göre daha çok etkilenmektedir.",
        "a": 2,
        "e": "Verilmemiş: matnda qiz va oʻgʻil bolalar solishtirilmagan."
       },
       {
        "q": "Uzmanlar, gençlerin sosyal medya kullanımının yasalarla yasaklanmasını önermektedir.",
        "a": 1,
        "e": "Yanlış: «yasaklardan çok bilinçlendirmeyi öneriyor»."
       },
       {
        "q": "Gençlerin, gördükleri görüntülerin çoğunun düzenlenmiş olduğunu fark etmesi önemli görülmektedir.",
        "a": 0,
        "e": "Doğru: oxirgi xatboshida aytilgan."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
      "title": "Gözetim Çağında Mahremiyet",
      "text": "A) «Saklayacak bir şeyim yoksa korkacak bir şeyim de yok» cümlesi, mahremiyet tartışmalarında en sık duyulan savunmalardan biridir. Bu bakış açısına göre yalnızca yasa dışı işler yapanların gözetimden çekinmesi gerekir. Ne var ki bu argüman, mahremiyeti suç saklamakla eşitleyerek onun insan onuru ve özgürlükle olan derin bağını göz ardı eder.\n\nB) Mahremiyet, bireyin kendini kime, ne ölçüde ve hangi bağlamda açacağına kendisinin karar verebilmesidir. Bir doktorla paylaştığımız bilginin işverenimizin eline geçmesi, ortada hiçbir suç olmasa bile ciddi bir hak ihlalidir. Sorun bilginin kendisi değil, bağlamından koparılarak başka amaçlarla kullanılmasıdır.\n\nC) Dijital çağda gözetim, devletlerin tekelinde olmaktan çıktı. Ücretsiz hizmet sunan pek çok şirket, kullanıcıların davranışlarını kaydederek ayrıntılı profiller oluşturuyor ve bu profilleri reklamcılara satıyor. Kullanıcıların büyük bölümü, kimsenin okumadığı uzun kullanım koşullarını onaylayarak bu sürece farkında olmadan rıza gösteriyor.\n\nD) Gözetimin belki de en sinsi etkisi, davranışlarımızı farkında olmadan değiştirmesidir. İzlendiğini bilen insanlar, yasal olsa bile tartışmalı görüşlerini dile getirmekten kaçınmaya, merak ettikleri konuları araştırmaktan çekinmeye başlar. Bu «caydırıcı etki», demokratik toplumların can damarı olan özgür düşünce ortamını sessizce aşındırır.\n\nE) Bu nedenle mahremiyetin korunması yalnızca bireysel önlemlerle sağlanamaz. Verilerin toplanmasında açık ve anlaşılır rızayı zorunlu kılan, gereğinden fazla veri toplanmasını yasaklayan ve bağımsız kurumlarca denetlenen yasal düzenlemeler gerekir. Mahremiyeti bir lüks değil, temel bir hak olarak görmek, dijital çağın en önemli sınavlarından biridir.",
      "qs": [
       {
        "q": "Yazar, A paragrafında «saklayacak bir şeyim yok» argümanını neden yetersiz bulmaktadır?",
        "o": [
         "Bu argümanın çoğunlukla yalnızca suç işlemiş kişilerce kullanıldığı için",
         "Mahremiyeti suç saklamakla eşitleyip onun onur ve özgürlükle bağını görmediği için",
         "Devletin yaptığı her türlü gözetimin tamamen yasal olduğunu kabul ettiği için",
         "Devletlerin gerektiğinde gözetim yapmasını tamamen engellediği için"
        ],
        "a": 1,
        "e": "«Mahremiyeti suç saklamakla eşitleyerek onun insan onuru ve özgürlükle olan derin bağını göz ardı eder»: B."
       },
       {
        "q": "B paragrafına göre mahremiyet ihlalinde asıl sorun nedir?",
        "o": [
         "Bilginin tamamen gizli kalması",
         "Doktorların hastalarına yeterli bilgi vermemesi",
         "Bilginin bağlamından koparılıp başka amaçlarla kullanılması",
         "İşverenlerin çalışanlarının sağlığıyla hiç ama hiç ilgilenmemesi"
        ],
        "a": 2,
        "e": "«Sorun bilginin kendisi değil, bağlamından koparılarak başka amaçlarla kullanılmasıdır»: C."
       },
       {
        "q": "D paragrafında sözü edilen «caydırıcı etki» nedir?",
        "o": [
         "İzlendiğini bilen insanların fikrini söylemekten ve araştırmaktan kaçınması",
         "Ağır cezaların insanları korkutarak suç oranını önemli ölçüde azaltması",
         "Kullanıcılar azaldıkça şirketlerin reklam gelirlerinin hızla düşmesi",
         "Gözetimden korkan kullanıcıların uygulamaları telefonlarından silmesi"
        ],
        "a": 0,
        "e": "Kuzatilayotganini bilgan odamlar fikr bildirish va izlanishdan qochadi: A."
       },
       {
        "q": "Kullanıcılar, okumadıkları uzun metinleri onaylayarak verilerinin toplanmasına bilmeden izin vermektedir.",
        "a": 2,
        "e": "C xatbosh — hech kim oʻqimaydigan foydalanish shartlari."
       },
       {
        "q": "Mahremiyet, kişinin kendisiyle ilgili bilgiyi kiminle ve hangi koşulda paylaşacağına karar verme hakkıdır.",
        "a": 1,
        "e": "B xatbosh — maxfiylik taʼrifi."
       },
       {
        "q": "Bireysel önlemler yetersiz kaldığından, veri toplamayı sınırlayan ve denetleyen yasalar gereklidir.",
        "a": 4,
        "e": "E xatbosh — qonuniy tartibga solish. Ortiqcha: A va D."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Alışveriş yaptığınız bir uygulamadan e-posta aldınız:\n\n«Değerli Müşterimiz Can Yıldız,\n\n‘ModaNet’ uygulamamız üzerinden verdiğiniz sipariş için teşekkür ederiz.\n\nSon güncellememizden sonra bazı müşterilerimiz uygulamanın yavaşladığını, ödeme sırasında hata aldığını ve izinleri olmadan reklam e-postaları gönderildiğini bildirdi. Siz uygulamayı kullanırken neler yaşadınız? Uygulamamızın beğendiğiniz yönlerini ve geliştirilmesini istediğiniz noktaları bizimle paylaşır mısınız?\n\nSaygılarımızla,\nModaNet Müşteri Deneyimi Ekibi»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Qarindoshga xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Xolangizning qizi (kuzeningiz) Aylin’ga xat yozing: bu ilova haqida — nimasi yoqdi va qanday muammolar boʻldi.",
      "tr": "Kuzeniniz Aylin’e bu uygulamayla ilgili deneyiminizi anlatan bir mektup yazınız. Neleri beğendiğinizi ve hangi sorunları yaşadığınızı belirtiniz.",
      "m": "Selam Aylin! Geçen hafta ModaNet’ten bir mont aldım. Uygulamada çok fazla seçenek var ve fiyatlar gerçekten uygun. Ama ödeme yaparken iki kez hata aldım, sonra da bana sürekli reklam e-postaları gelmeye başladı. Yine de mont çok güzel çıktı. Sen de oradan alışveriş yaparsan ödeme sırasında dikkatli ol. Sevgiler!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|aylin"
       ],
       [
        "Yoqqan tomonlar",
        "beğendim|uygun|güzel|seçenek|kolay|sevdim"
       ],
       [
        "Muammolar",
        "ama|ancak|hata|sorun|reklam|yavaş|maalesef"
       ],
       [
        "Maslahat",
        "dikkatli|bence|tavsiye|öner"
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
      "d": "Mijozlar tajribasi jamoasiga rasmiy xat yozing: ilovaning yoqqan tomonlari, muammolar (shaxsiy maʼlumotlar ham) va takliflaringiz.",
      "tr": "ModaNet Müşteri Deneyimi Ekibine bir mektup yazınız. Uygulamanın beğendiğiniz yönlerini ve yaşadığınız sorunları anlatınız; uygulamanın nasıl geliştirilebileceğine dair önerilerde bulununuz.",
      "m": "Sayın ModaNet Müşteri Deneyimi Ekibi,\n\nE-postanız için teşekkür ederim. Uygulamanızla ilgili deneyimlerimi aşağıda paylaşıyorum.\n\nÖncelikle ürün çeşitliliği ve fiyatlarınız oldukça başarılı. Kargo takibinin anlık olarak yapılabilmesi de büyük bir kolaylık. Siparişim söz verilen tarihte ve özenle paketlenmiş olarak elime ulaştı.\n\nNe yazık ki son güncellemeden sonra uygulama belirgin biçimde yavaşladı. Ödeme sırasında iki kez hata aldım ve kartımdan para çekilip çekilmediğini anlamak için bankamı aramak zorunda kaldım. Daha da önemlisi, hiçbir onay vermememe rağmen her gün reklam e-postaları almaya başladım. Bu durum kişisel verilerimin nasıl kullanıldığı konusunda ciddi bir endişe yarattı.\n\nBu nedenle ödeme sisteminin acilen kontrol edilmesini ve reklam e-postaları için müşterilerden açık onay alınmasını öneriyorum. Ayrıca e-posta listesinden tek tıkla çıkılabilmesi ve güncellemelerin yayımlanmadan önce daha dikkatli test edilmesi de faydalı olacaktır. Böylece müşterilerinizin güveni de artacaktır.\n\nÖnerilerimin dikkate alınacağını umuyorum.\n\nSaygılarımla,\nCan Yıldız",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|ekibi"
       ],
       [
        "Yoqqan tomonlar",
        "başarılı|kolaylık|memnun|uygun|zamanında|beğendim"
       ],
       [
        "Muammolar",
        "ne yazık ki|maalesef|yavaş|hata|sorun|endişe"
       ],
       [
        "Shaxsiy maʼlumotlar",
        "kişisel veri|onay|izin|gizlilik|reklam e-posta"
       ],
       [
        "Takliflar",
        "öner|rica|olmalı|gerek|edilmesini|alınmasını"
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
      "d": "Forumga post yozing: «Bolalarning ijtimoiy tarmoqlardan foydalanishi uchun yosh chegarasi qoʻyilishi kerakmi?» Fikringizni dalil va misollar bilan asoslang.",
      "tr": "Sosyal medyayı ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Çocukların sosyal medya kullanımı için yaş sınırı getirilmeli mi?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Kaç yaşında sosyal medya?\n\nMerhaba arkadaşlar! İki çocuk annesi bir öğretmen olarak bu tartışmaya ben de katılmak istiyorum.\n\nBence çocukların sosyal medya kullanımı için mutlaka bir yaş sınırı olmalı ve bu sınır gerçekten uygulanmalı. Çünkü küçük yaştaki çocuklar, karşılaştıkları içeriklerin gerçek mi yoksa düzenlenmiş mi olduğunu ayırt edemiyor. Örneğin sınıfımdaki on yaşındaki bir öğrencim, filtreli fotoğraflardaki kusursuz yüzleri gerçek sanıp kendi görünüşünden utanmaya başlamıştı. Ayrıca çocuklar tanımadıkları kişilerle kolayca iletişim kurabiliyor; bu da onları dolandırıcılara ve zorbalığa karşı savunmasız bırakıyor. Üstelik saatlerce ekran başında kalmak, çocukların uykusunu, derslerini ve arkadaşlarıyla yüz yüze oyun oynama zamanını da azaltıyor.\n\nÖte yandan yasakların tek başına çözüm olmadığını da biliyorum. Çocuklar bir şekilde bu yasakları aşmanın yolunu buluyor; yaşlarını farklı yazarak hesap açabiliyorlar. Üstelik sosyal medya, doğru kullanıldığında çocukların ilgi alanlarını keşfetmesine ve uzaktaki akrabalarıyla iletişim kurmasına da yardımcı oluyor.\n\nSonuç olarak yaş sınırı gerekli, ama yeterli değil. Okullarda dijital okuryazarlık dersleri verilmeli, aileler de çocuklarıyla ekranda neler yaşadıklarını düzenli olarak konuşmalı. Teknoloji şirketleri de yaş doğrulama sistemlerini ciddiye almalı ve çocuklara yönelik hesaplarda sonsuz kaydırma gibi özellikleri kapatmalı.\n\nSiz ne düşünüyorsunuz? Çocuklarınız kaç yaşında sosyal medyaya başladı? Yorumlarda paylaşır mısınız?",
      "need": [
       [
        "Mavzu",
        "sosyal medya|yaş sınırı|çocuk"
       ],
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"
       ],
       [
        "Dalil va misol",
        "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"
       ],
       [
        "Ikkinchi tomon",
        "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz ne düşünüyorsunuz|sizce|yorum|paylaş|arkadaşlar"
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
      "qs": [
       {
        "q": "Günde ortalama kaç saatinizi internette geçiriyorsunuz?",
        "kw": "saat|internet|gün|telefon|iş|ders|sosyal medya|video|haber|fazla|azalt",
        "m": "Günde ortalama dört saatimi internette geçiriyorum. Bunun iki saati işimle ilgili; e-postalara bakıyor ve araştırma yapıyorum. Akşamları da haber okuyup video izliyorum. Açıkçası bu süreyi biraz azaltmam gerektiğini düşünüyorum."
       },
       {
        "q": "En çok hangi sosyal medya uygulamasını kullanıyorsunuz? Neden?",
        "kw": "sosyal medya|uygulama|kullan|arkadaş|aile|fotoğraf|video|haber|mesaj|çünkü|takip",
        "m": "En çok bir mesajlaşma uygulamasını kullanıyorum, çünkü ailem ve arkadaşlarımla orada iletişim kuruyorum. Fotoğraf paylaşılan uygulamalara ise daha az giriyorum. Bazen gereksiz yere vakit kaybettiğimi fark ettiğim için onlardan uzak durmaya çalışıyorum."
       },
       {
        "q": "Hiç internetten alışveriş yaptınız mı? Deneyiminiz nasıldı?",
        "kw": "internet|alışveriş|sipariş|kargo|ürün|ucuz|beden|iade|memnun|kolay|sorun",
        "m": "Evet, sık sık internetten alışveriş yapıyorum. Genellikle kitap ve elektronik ürünler alıyorum, çünkü fiyatlar daha uygun. Bir kez aldığım ayakkabı küçük geldi ve iade etmek biraz uğraştırdı. Ama genel olarak memnunum."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "ailetelefon",
       "ailesohbet"
      ],
      "lv": "B1",
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|aile|yemek|masa|telefon|sohbet|gül|konuş|ekran|karşılaştır|farklı|birinci|ikinci",
        "m": "İki resimde de akşam yemeği yiyen bir aile görüyorum. Birinci resimde aile üyelerinin hepsi telefonuna bakıyor; kimse birbiriyle konuşmuyor ve yemekler soğuyor. İkinci resimde ise masada telefon yok. Aile üyeleri gülerek sohbet ediyor ve birbirlerine bakıyor. Bence ikinci resimdeki aile çok daha mutlu görünüyor."
       },
       {
        "q": "Sizce yemek masasında telefon kullanmak neden bir sorun olabilir?",
        "kw": "telefon|masa|yemek|sohbet|aile|saygı|dikkat|iletişim|çocuk|örnek|bence|çünkü",
        "m": "Bence yemek masası, ailenin bir araya gelip konuştuğu ender zamanlardan biri. Herkes telefonuna bakınca bu fırsat kayboluyor. Ayrıca karşımızdaki kişiyi dinlemediğimiz için ona saygısızlık yapmış oluyoruz. Çocuklar da bu davranışı bizden öğreniyor."
       },
       {
        "q": "Teknolojinin aile ilişkilerine olumlu bir etkisi var mı?",
        "kw": "teknoloji|aile|olumlu|uzak|görüntülü|fotoğraf|grup|iletişim|birlikte|film|evet|bence",
        "m": "Evet, bence olumlu etkileri de var. Örneğin başka şehirdeki büyükannemle her hafta görüntülü konuşabiliyoruz. Aile grubumuzda fotoğraflar paylaşıyoruz. Bazen de ailece birlikte film izliyoruz. Önemli olan teknolojiyi ölçülü kullanmak."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "geceekran"
      ],
      "lv": "B2",
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Sizce teknoloji bağımlılığının belirtileri nelerdir?",
         "Hiç telefonunuzdan uzak kalmayı denediniz mi? Nasıl hissettiniz?",
         "İnsanlar teknolojiyi daha sağlıklı kullanmak için neler yapabilir?"
        ],
        "kw": "telefon|gece|ekran|uyku|bağımlı|bildirim|yorgun|denedim|uzak|huzur|kapat|sınır|spor|kitap|sağlıklı",
        "m": "Resimde gece karanlık bir odada yatağında uzanmış, telefonuna bakan bir genç görüyorum. Yüzü ekranın ışığıyla aydınlanmış ve oldukça yorgun görünüyor. Bence teknoloji bağımlılığının en belirgin belirtisi, telefon elimizde değilken huzursuz olmak. Uyandığımızda ilk iş olarak telefona bakmak, bildirim gelmediği hâlde ekranı sürekli kontrol etmek ve gece geç saatlere kadar uyuyamamak da önemli işaretler. Ben geçen yaz bir hafta sonunu tamamen telefonsuz geçirmeyi denedim. İlk birkaç saat çok zorlandım; sanki önemli bir şeyi kaçırıyormuşum gibi hissettim. Ama ikinci gün kendimi çok daha sakin hissettim, uzun zamandır okumadığım bir kitabı bitirdim. Bence insanlar teknolojiyi daha sağlıklı kullanmak için küçük adımlarla başlayabilir. Örneğin gereksiz bildirimleri kapatabilir, telefonu yatak odasının dışında şarj edebilir ve günün belirli saatlerini ekransız geçirebilirler. Bunun yerine spor yapmak ya da arkadaşlarla yüz yüze buluşmak çok daha iyi gelir."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
      "qs": [
       {
        "q": "«Sosyal medya hesapları için kimlik doğrulaması zorunlu olmalı mı?»",
        "pro": [
         "Sahte hesapların ve dolandırıcılığın önüne geçer.",
         "Çevrim içi zorbalık yapanlar daha kolay bulunur.",
         "İnsanlar yazdıklarının sorumluluğunu daha çok üstlenir."
        ],
        "con": [
         "Kişisel verilerin ele geçirilme riski artar.",
         "İfade özgürlüğü kısıtlanabilir.",
         "Anonim kalmaya ihtiyaç duyan kişilerin güvenliği tehlikeye girer."
        ],
        "kw": "kimlik|doğrulama|sosyal medya|sahte hesap|dolandırıcı|zorbalık|sorumluluk|veri|gizlilik|özgürlük|anonim|güvenlik|bence|öte yandan",
        "m": "Sosyal medya hesapları için kimlik doğrulamasının zorunlu olup olmaması, güvenlik ile özgürlük arasındaki dengeyi sorgulayan önemli bir tartışma. Zorunlu doğrulamayı savunanlar, bunun sahte hesapların ve dolandırıcılığın önüne geçeceğini söylüyor. Gerçekten de bugün pek çok dolandırıcılık, gerçek kişileri taklit eden sahte profillerle yapılıyor. Ayrıca çevrim içi zorbalık yapan kişiler, kimliklerinin bilinmesi durumunda daha kolay bulunabilir ve insanlar yazdıklarının sorumluluğunu daha çok üstlenir. Öte yandan bu uygulamanın ciddi riskleri var. Milyonlarca kişinin kimlik bilgilerinin şirketlerin elinde toplanması, büyük veri sızıntılarına kapı açabilir. Üstelik kimliğini açıklamak zorunda kalan insanlar, eleştirel görüşlerini dile getirmekten çekinebilir; bu da ifade özgürlüğünü zayıflatır. Şiddet mağdurları gibi anonim kalmaya ihtiyaç duyan kişilerin güvenliği de tehlikeye girebilir. Bana göre tüm kullanıcılara zorunlu kimlik doğrulaması getirmek yerine daha dengeli çözümler aranmalı. Örneğin kimlik doğrulaması isteğe bağlı olabilir ve doğrulanmış hesaplar bir işaretle gösterilebilir. Kısacası amaç, güvenliği artırırken özgürlüğü feda etmemek olmalı."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b9",
   "tr": "9. Bilet",
   "uz": "9-bilet · Fan va innovatsiya",
   "l": {
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Müze hafta içi saat beşte, hafta sonu altıda kapanıyor.",
         "Bilet fiyatları öğrenciler için oldukça uygundu.",
         "Dinozor iskeletlerinin olduğu salon beni büyüledi."
        ],
        "a": 2,
        "e": "Savol: «Bu müzede en çok hangi bölümü beğendin?» (muzeyning qaysi qismi koʻproq yoqdi?) — dinozavr skeletlari zali: C.",
        "audio": {
         "cast": {
          "Ayşe": "f"
         },
         "lines": [
          [
           "Ayşe",
           "Bu müzede en çok hangi bölümü beğendin?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Teleskobu geçen hafta bir arkadaşımdan ödünç aldım.",
         "Hava açık olursa bu gece balkonda kuracağım.",
         "Yıldızları izlemeyi çok severim."
        ],
        "a": 1,
        "e": "Savol: «Teleskobu ne zaman kurmayı planlıyorsun?» (teleskopni qachon oʻrnatmoqchisan?) — vaqt: havo ochiq boʻlsa, bu kecha: B.",
        "audio": {
         "cast": {
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Teleskobu ne zaman kurmayı planlıyorsun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Çünkü hem temiz hem de köyümüzde bol bulunan bir kaynak.",
         "Projemi geçen hafta öğretmenime teslim ettim.",
         "Güneş panelleri pahalı ama uzun yıllar dayanıyor."
        ],
        "a": 0,
        "e": "Savol: «Projen için neden güneş enerjisini seçtin?» (nega quyosh energiyasini tanlading?) — sabab: toza va qishlogʻimizda koʻp: A.",
        "audio": {
         "cast": {
          "Oya": "f"
         },
         "lines": [
          [
           "Oya",
           "Projen için neden güneş enerjisini seçtin?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Deneye sabah erkenden başladık, öğlen bitti.",
         "Sonuçları yarın hocamıza sunacağız.",
         "Galiba karışımın sıcaklığını yanlış ölçtük."
        ],
        "a": 2,
        "e": "Savol: «Deney neden beklediğiniz gibi sonuçlanmadı?» (tajriba nega kutilgandek chiqmadi?) — sabab: aralashmaning haroratini notoʻgʻri oʻlchagan boʻlsak kerak: C.",
        "audio": {
         "cast": {
          "Cem": "m"
         },
         "lines": [
          [
           "Cem",
           "Deney neden beklediğiniz gibi sonuçlanmadı?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Üniversitede okuyan üç genç kız.",
         "Uygulama tamamen ücretsiz, herkes indirebilir.",
         "Geçen yıl piyasaya çıktı."
        ],
        "a": 0,
        "e": "Savol: «Bu uygulamayı kim geliştirdi?» (bu ilovani kim yaratdi?) — «kim» savoliga javob: universitetda oʻqiydigan uch qiz: A.",
        "audio": {
         "cast": {
          "Ece": "f"
         },
         "lines": [
          [
           "Ece",
           "Bu uygulamayı kim geliştirdi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Dün akşam arkadaşlarımla sinemaya gittim, çok kalabalıktı.",
         "Bayılırım, özellikle uzay yolculuğunu anlatanlara.",
         "Film tam iki saat sürdü, hiç sıkılmadım."
        ],
        "a": 1,
        "e": "Savol: «Bilim kurgu filmlerinden hoşlanır mısın?» (ilmiy fantastika filmlarini yoqtirasanmi?) — «bayılırım» — juda yoqtiraman: B.",
        "audio": {
         "cast": {
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Bilim kurgu filmlerinden hoşlanır mısın?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Mühendislik zor bir bölüm, dört yıl sürüyor.",
         "Sınav haziranda yapılacak.",
         "Evet, hem de ilk tercihini kazandı."
        ],
        "a": 2,
        "e": "Savol: «Kardeşin mühendislik bölümünü kazandı mı?» (ukang muhandislikka kirdimi?) — C: ha, birinchi tanloviga kirdi.",
        "audio": {
         "cast": {
          "Gül": "f"
         },
         "lines": [
          [
           "Gül",
           "Kardeşin mühendislik bölümünü kazandı mı?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Tam üç ayımızı aldı.",
         "Robotu okulun bilim fuarında sergileyeceğiz.",
         "Parçaları internetten sipariş ettik."
        ],
        "a": 0,
        "e": "Savol: «Bu robotu yapmak ne kadar sürdü?» (robotni yasash qancha vaqt oldi?) — «tam üç ayımızı aldı» — roppa-rosa uch oy: A.",
        "audio": {
         "cast": {
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "Bu robotu yapmak ne kadar sürdü?"
          ]
         ]
        }
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B1",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "audio": {
       "cast": {
        "Spiker": "m"
       },
       "lines": [
        [
         "Spiker",
         "Bu yıl dördüncüsü düzenlenen Genç Mucitler Yarışması’nın sonuçları dün akşam açıklandı."
        ],
        [
         "Spiker",
         "Yarışmaya on dört ile on sekiz yaş arasındaki öğrencilerden tam iki bin üç yüz proje başvurdu."
        ],
        [
         "Spiker",
         "Birinciliği, Kars’ta yaşayan iki lise öğrencisinin geliştirdiği akıllı bir sulama sistemi kazandı."
        ],
        [
         "Spiker",
         "Toprağın nemini ölçen bu sistem, bitkilere yalnızca ihtiyaç duydukları kadar su vererek suyun neredeyse yarısından tasarruf sağlıyor."
        ],
        [
         "Spiker",
         "Öğrenciler sistemi, dedelerinin tarlasında her yaz yaşanan kuraklık sorununu çözmek için tasarladıklarını söylüyor."
        ],
        [
         "Spiker",
         "İkinciliği ise görme engelli bireyleri yoldaki engellere karşı titreşimle uyaran bir baston aldı."
        ],
        [
         "Spiker",
         "Jüri başkanı, projelerin büyük bölümünün yerel sorunlardan yola çıkmasının çok sevindirici olduğunu belirtti."
        ],
        [
         "Spiker",
         "Dereceye giren öğrencilere burs verilecek; ayrıca projelerini geliştirmek için bir yıl boyunca üniversite laboratuvarlarından ücretsiz yararlanabilecekler."
        ]
       ]
      },
      "qs": [
       {
        "q": "Yarışma bu yıl dördüncü kez düzenlenmiştir.",
        "a": 0,
        "e": "Doğru: «bu yıl dördüncüsü düzenlenen»."
       },
       {
        "q": "Yarışmaya üniversite öğrencileri de katılabilmektedir.",
        "a": 1,
        "e": "Yanlış: faqat 14–18 yoshli oʻquvchilar."
       },
       {
        "q": "Birinci olan sistem, bitkilere her gün aynı miktarda su vermektedir.",
        "a": 1,
        "e": "Yanlış: tuproq namligini oʻlchab, faqat kerakli miqdorda suv beradi."
       },
       {
        "q": "Birinci olan öğrenciler, fikirlerini kendi ailelerinin yaşadığı bir sorundan almıştır.",
        "a": 0,
        "e": "Doğru: bobolarining dalasidagi qurgʻoqchilik."
       },
       {
        "q": "İkinci olan proje, işitme engelli bireyler için tasarlanmıştır.",
        "a": 1,
        "e": "Yanlış: koʻrishida nuqsoni bor (görme engelli) odamlar uchun hassa."
       },
       {
        "q": "Dereceye giren öğrenciler üniversite laboratuvarlarını bir yıl ücretsiz kullanabilecektir.",
        "a": 0,
        "e": "Doğru: bir yil davomida bepul."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
      "o": [
       "Hasta takibini kolaylaştıran bir buluş",
       "Bir icadın beklenmedik zararları",
       "Bilimin çocukluk merakıyla başlaması",
       "Laboratuvardaki bir başarısızlıktan çıkan ders",
       "Bilim insanlarının düşük maaşları",
       "Bir uygulamanın tarım işini dönüştürmesi"
      ],
      "audio": {
       "cast": {
        "Zeynep": "f",
        "Murat Bey": "m",
        "Defne": "f",
        "Tolga": "m"
       },
       "lines": [
        [
         "Zeynep",
         "Doktora tezim için tam sekiz ay boyunca aynı deneyi tekrarladım ve her seferinde beklediğimin tersi bir sonuç aldım. Neredeyse pes edecektim. Sonunda kullandığım cihazın yanlış ayarlandığını fark ettim; ama asıl önemli olan, bu süreçte varsayımlarımı sorgulamayı öğrenmemdi. Artık bir sonuç beni şaşırttığında hemen kendimi değil, önce yöntemimi kontrol ediyorum."
        ],
        [
         "Murat Bey",
         "Kırk yıldır domates yetiştiriyorum. Eskiden bir hastalığı ancak yapraklar sararınca fark ederdim, o zaman da iş işten geçmiş olurdu. Oğlum telefonuma bir uygulama yükledi; yaprağın fotoğrafını çekiyorum, uygulama hastalığı daha başlamadan tanıyor ve ne yapmam gerektiğini söylüyor. Bu yıl hem ilaç kullanımını azalttım hem de rekor bir hasat elde ettim."
        ],
        [
         "Defne",
         "Kalp hastalarının bulunduğu bir serviste hemşireyim. Eskiden geceleri her iki saatte bir odaları dolaşıp hastaların nabzını tek tek ölçerdik ve onları uykularından uyandırırdık. Şimdi hastaların bileğindeki küçük bir cihaz, verileri sürekli olarak bizim ekranlarımıza gönderiyor. Bir sorun olduğunda alarm çalıyor; hem hastalar rahat uyuyor hem de biz çok daha hızlı müdahale edebiliyoruz."
        ],
        [
         "Tolga",
         "Sekiz yaşındayken dedemin eski radyosunu, içinden sesin nereden geldiğini bulmak için tornavidayla açmıştım. Radyo bir daha hiç çalmadı, ama dedem bana kızmak yerine her parçanın ne işe yaradığını anlattı. Bugün bir fizik öğretmeniyim ve öğrencilerim bir şeyi kurcaladığında aynı şeyi yapıyorum; çünkü bilimin bir sorudan doğduğuna inanıyorum."
        ]
       ]
      },
      "qs": [
       {
        "q": "1. konuşmacı (Zeynep)",
        "a": 3,
        "e": "Sakkiz oy tajriba muvaffaqiyatsiz chiqqan, lekin oʻz taxminlarini tekshirishni oʻrgangan: D."
       },
       {
        "q": "2. konuşmacı (Murat Bey)",
        "a": 5,
        "e": "Pomidor kasalligini barg suratidan aniqlaydigan ilova — dehqonchilik oʻzgargan: F."
       },
       {
        "q": "3. konuşmacı (Defne)",
        "a": 0,
        "e": "Bilakdagi qurilma bemorlar maʼlumotini doim ekranga yuboradi: A."
       },
       {
        "q": "4. konuşmacı (Tolga)",
        "a": 2,
        "e": "Bolaligida radioni ochib koʻrgan, bugun oʻquvchilarining qiziqishini qoʻllab-quvvatlaydi: C. Ortiqcha: B va E."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
      "map": {
       "w": 370,
       "h": 200,
       "gate": {
        "t": "Giriş",
        "x": 147,
        "y": 2,
        "w": 76,
        "h": 16
       },
       "paths": [
        [
         185,
         18,
         185,
         194
        ],
        [
         185,
         60,
         358,
         60
        ],
        [
         185,
         150,
         12,
         150
        ]
       ],
       "marks": [
        {
         "t": "Bilgi",
         "x": 207,
         "y": 34,
         "r": 12
        }
       ],
       "boxes": [
        {
         "l": "A",
         "x": 20,
         "y": 22,
         "w": 150,
         "h": 48
        },
        {
         "l": "B",
         "x": 20,
         "y": 82,
         "w": 70,
         "h": 54
        },
        {
         "l": "C",
         "x": 100,
         "y": 82,
         "w": 70,
         "h": 54
        },
        {
         "l": "D",
         "x": 234,
         "y": 6,
         "w": 122,
         "h": 44
        },
        {
         "l": "E",
         "x": 200,
         "y": 72,
         "w": 70,
         "h": 50
        },
        {
         "l": "F",
         "x": 282,
         "y": 72,
         "w": 74,
         "h": 50
        },
        {
         "l": "G",
         "x": 20,
         "y": 162,
         "w": 150,
         "h": 30
        },
        {
         "l": "H",
         "x": 200,
         "y": 136,
         "w": 70,
         "h": 56
        }
       ],
       "img": {
        "src": "img/mock/b9-kroki.jpg",
        "w": 1000,
        "h": 563,
        "alt": "Kroki: Giriş, Bilgi, Ana Yol, Doğu Yolu, Batı Yolu; A–H harfli binalar"
       }
      },
      "audio": {
       "cast": {
        "Murat Bey": "m"
       },
       "lines": [
        [
         "Murat Bey",
         "Teknoparkımıza hoş geldiniz! Şu anda kuzeydeki ana girişteyiz. Ana yol buradan güneye doğru uzanıyor; sorularınız olursa hemen yanımızdaki bilgi noktasına uğrayabilirsiniz."
        ],
        [
         "Murat Bey",
         "Ana yoldan güneye yürümeye başlar başlamaz sağınızda gördüğünüz uzun bina yapay zekâ laboratuvarı. Burada konuşmayı anlayan programlar geliştiriliyor."
        ],
        [
         "Murat Bey",
         "Şimdi ilk soldan doğuya dönüyoruz. Döner dönmez sağınızdaki bina girişimcilik merkezi; genç şirketler ilk ofislerini burada kuruyor."
        ],
        [
         "Murat Bey",
         "Bu yolun sonuna kadar yürüyün. Yolun bittiği yerde sağınızda kalan bina biyoteknoloji laboratuvarı."
        ],
        [
         "Murat Bey",
         "Ana yola dönüp güneye devam edelim ve ilk sağdan batıya dönelim. Döner dönmez sağınızdaki bina 3D baskı atölyesi."
        ],
        [
         "Murat Bey",
         "Son olarak ana yola geri dönün ve sonuna kadar yürüyün. Yolun bittiği yerde solunuzdaki bina uzay simülasyon merkezi; orada kendinizi bir astronot gibi hissedeceksiniz."
        ]
       ]
      },
      "qs": [
       {
        "q": "Yapay zekâ laboratuvarı",
        "a": 0,
        "e": "Kirishdan janubga yura boshlaganda oʻngdagi (gʻarbdagi) uzun bino: A."
       },
       {
        "q": "Girişimcilik merkezi",
        "a": 4,
        "e": "Birinchi chapdan (sharqqa) burilganda darhol oʻngdagi (janubdagi) bino: E."
       },
       {
        "q": "Biyoteknoloji laboratuvarı",
        "a": 5,
        "e": "Shu yoʻlning oxirida oʻngdagi bino: F. D — chapda (shimolda)."
       },
       {
        "q": "3D baskı atölyesi",
        "a": 2,
        "e": "Birinchi oʻngdan (gʻarbga) burilganda darhol oʻngdagi (shimoldagi) bino: C."
       },
       {
        "q": "Uzay simülasyon merkezi",
        "a": 7,
        "e": "Asosiy yoʻlning oxirida chapdagi (sharqdagi) bino: H. Ortiqcha: B, D, G."
       }
      ]
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Burak Bey’in uygulaması ne işe yaramaktadır?",
        "o": [
         "Hastanelerdeki eski işitme cihazlarını onarır.",
         "İşitme cihazlarını internetten daha ucuza satar.",
         "Sıradan bir telefonla işitme testi yapılmasını sağlar."
        ],
        "a": 2,
        "e": "«Sıradan bir telefon ve kulaklıkla on dakikada işitme testi yapılmasını sağlıyor»: C.",
        "h": "1-suhbat · Investorga taqdimot",
        "audio": {
         "cast": {
          "Selma": "f",
          "Burak": "m"
         },
         "lines": [
          [
           "Selma",
           "Burak Bey, beş dakikanız var. Uygulamanızı kısaca anlatır mısınız?"
          ],
          [
           "Burak",
           "Tabii. Pek çok insan işitme kaybı yaşadığı hâlde bunu yıllarca fark etmiyor. Bizim uygulamamız, sıradan bir telefon ve kulaklıkla on dakikada işitme testi yapılmasını sağlıyor."
          ],
          [
           "Selma",
           "Fikir ilginç. Ama beni asıl düşündüren şu: bir telefon testi, hastanedeki cihazlar kadar güvenilir olabilir mi?"
          ],
          [
           "Burak",
           "Haklı bir soru. Üç hastanede beş yüz kişiyle karşılaştırmalı bir çalışma yaptık; sonuçlarımız yüzde doksan oranında hastane ölçümleriyle örtüştü. Elbette uygulama teşhis koymuyor; yalnızca risk taşıyan kişileri doktora yönlendiriyor."
          ],
          [
           "Selma",
           "Peki nasıl para kazanacaksınız?"
          ],
          [
           "Burak",
           "Uygulama bireyler için ücretsiz olacak. Geliri, çalışanlarına düzenli test yaptırmak isteyen fabrikalardan elde edeceğiz."
          ]
         ]
        }
       },
       {
        "q": "Selma Hanım’ı asıl düşündüren nedir?",
        "o": [
         "Telefon testinin hastane cihazları kadar güvenilir olup olmadığı",
         "Uygulamanın kaç farklı dilde ve ülkede kullanılabileceği",
         "Burak Bey’in daha önce başka bir şirket kurup kurmadığı"
        ],
        "a": 0,
        "e": "«Bir telefon testi, hastanedeki cihazlar kadar güvenilir olabilir mi?»: A."
       },
       {
        "q": "Kerem neden balkondan izlemeyi önermemektedir?",
        "o": [
         "Balkonda yeterince yer olmadığı için",
         "Şehir ışıkları yüzünden meteorların çoğu görünmeyeceği için",
         "Gece yarısından sonra balkonun çok soğuk ve rüzgârlı olacağı için"
        ],
        "a": 1,
        "e": "«Şehir ışıkları gökyüzünü çok aydınlatıyor; balkondan ancak en parlak birkaçını görürüz»: B.",
        "h": "2-suhbat · Meteor yomgʻiri",
        "audio": {
         "cast": {
          "Defne": "f",
          "Kerem": "m"
         },
         "lines": [
          [
           "Defne",
           "Kerem, bu gece meteor yağmuru varmış. Saat kaçta izlemeliyiz?"
          ],
          [
           "Kerem",
           "Gece yarısından sonra, özellikle sabaha karşı ikiyle dört arası en iyi zaman. O saatlerde neredeyse dakikada bir meteor görebiliriz."
          ],
          [
           "Defne",
           "Balkondan izlesek olmaz mı? Şehrin dışına çıkmak zor."
          ],
          [
           "Kerem",
           "Şehir ışıkları gökyüzünü çok aydınlatıyor; balkondan ancak en parlak birkaçını görürüz. Babamın arabasıyla yarım saatlik mesafedeki tepeye gidelim."
          ],
          [
           "Defne",
           "Teleskobumu da getireyim mi?"
          ],
          [
           "Kerem",
           "Gerek yok; aslında teleskop işimizi zorlaştırır, çünkü gökyüzünün çok dar bir bölümünü gösterir. Meteorlar her yerde belirebildiği için en iyisi çıplak gözle izlemek. Sen battaniye ve sıcak bir şeyler getir yeter; tepede gece çok soğuk oluyor."
          ]
         ]
        }
       },
       {
        "q": "Kerem’e göre teleskop neden gereksizdir?",
        "o": [
         "Teleskop çok ağır ve taşıması zor olduğu için oraya götürülemez",
         "Meteorlar her yerde belirebildiği için dar görüş alanı işe yaramaz",
         "Teleskobun gece karanlığında doğru kullanılamaması ve ayar istemesi"
        ],
        "a": 1,
        "e": "«Gökyüzünün çok dar bir bölümünü gösterir. Meteorlar her yerde belirebildiği için en iyisi çıplak gözle»: B."
       },
       {
        "q": "Mehmet Bey’e göre vatandaş bilimi nedir?",
        "o": [
         "Gönüllülerin veri toplayarak bilimsel araştırmalara katkıda bulunması",
         "Bilim insanlarının halka hafta sonları ücretsiz ders vermesi",
         "Devletin bütün bilimsel araştırmaları denetlemesi ve onaylaması"
        ],
        "a": 0,
        "e": "«Bilim insanı olmayan gönüllülerin bilimsel araştırmalara veri toplayarak katkıda bulunmasıdır»: A.",
        "h": "3-suhbat · Fuqarolar ilmi",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Mehmet Bey": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Mehmet Bey, son zamanlarda sık duyduğumuz «vatandaş bilimi» kavramı ne anlama geliyor?"
          ],
          [
           "Mehmet Bey",
           "Bilim insanı olmayan gönüllülerin bilimsel araştırmalara veri toplayarak katkıda bulunmasıdır. Örneğin bizim kuş sayımı projemizde binlerce gönüllü, gördükleri kuşların fotoğraflarını bir uygulamaya yüklüyor."
          ],
          [
           "Sunucu",
           "Peki uzman olmayan insanların topladığı verilere güvenebilir misiniz?"
          ],
          [
           "Mehmet Bey",
           "Tek tek bakarsanız elbette hatalar oluyor. Ama aynı kuş türü yüzlerce farklı kişi tarafından kaydedildiğinde hatalar birbirini dengeliyor. Ayrıca şüpheli kayıtları uzmanlarımız tek tek kontrol ediyor."
          ],
          [
           "Sunucu",
           "Bu veriler ne işe yarıyor?"
          ],
          [
           "Mehmet Bey",
           "Hiçbir araştırma ekibinin tek başına inceleyemeyeceği kadar geniş bir alanı kapsıyor. Böylece göç yollarının iklim değişikliğiyle nasıl kaydığını izleyebiliyoruz. Güzel bir yan etkisi de var: katılımcılar doğayı çok daha dikkatli gözlemlemeye başlıyor."
          ]
         ]
        }
       },
       {
        "q": "Gönüllülerin hataları nasıl telafi edilmektedir?",
        "o": [
         "Gönüllülere uygulamaya başlamadan önce ücretli bir eğitim verildiği için",
         "Uygulama hatalı ve bulanık fotoğrafları otomatik olarak sildiği için",
         "Çok sayıda kayıt karşılaştırılıp şüpheliler uzmanlarca kontrol edildiği için"
        ],
        "a": 2,
        "e": "Koʻp kishi bir turni qayd etganda xatolar bir-birini muvozanatlaydi, shubhali yozuvlarni mutaxassislar tekshiradi: C."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "audio": {
       "cast": {
        "Zehra Hanım": "f"
       },
       "lines": [
        [
         "Zehra Hanım",
         "Bugün bilim tarihinin belki de en çok sevilen hikâyelerini konuşacağız: tesadüfen yapılan keşifleri."
        ],
        [
         "Zehra Hanım",
         "1928 yılında Alexander Fleming, tatilden döndüğünde laboratuvarındaki bakteri kaplarından birinde küf ürediğini fark etti. Küfün çevresindeki bakteriler ölmüştü. Bu basit gözlem, ilk antibiyotik olan penisilinin keşfine yol açtı."
        ],
        [
         "Zehra Hanım",
         "Benzer bir hikâye yapışkan not kâğıtlarına aittir. Güçlü bir yapıştırıcı geliştirmeye çalışan bir kimyager, tam tersine çok zayıf bir yapıştırıcı elde etti. Bu başarısız ürün, yıllar sonra bir meslektaşının aklına gelen fikirle dünyanın en çok kullanılan ofis malzemelerinden biri oldu."
        ],
        [
         "Zehra Hanım",
         "Ancak bu hikâyeleri yalnızca şans olarak görmek büyük bir yanılgı olur. Fleming’den önce de pek çok araştırmacının kaplarında küf ürediği biliniyor; onlar ise bu kapları kirlenmiş sayıp çöpe attı."
        ],
        [
         "Zehra Hanım",
         "Louis Pasteur’ün ünlü sözünü hatırlayalım: şans yalnızca hazırlıklı zihinlerden yanadır. Bir tesadüfü keşfe dönüştüren, beklenmedik olanı fark edecek bilgi birikimi ve onu ciddiye alacak meraktır."
        ],
        [
         "Zehra Hanım",
         "Bu durum, bugünkü bilim politikaları için de önemli bir ders içeriyor. Yalnızca kısa sürede somut sonuç vaat eden projelere destek vermek, keşfedilmeyi bekleyen tesadüflere yer bırakmıyor."
        ],
        [
         "Zehra Hanım",
         "Bu yüzden pek çok bilim insanı, sonucu önceden bilinmeyen temel araştırmaların da desteklenmesi gerektiğini savunuyor; çünkü bilimin en büyük sıçramaları çoğu zaman kimsenin aramadığı yerlerden geliyor."
        ]
       ]
      },
      "qs": [
       {
        "q": "Fleming’in penisilini keşfetmesine yol açan gözlem nedir?",
        "o": [
         "Küfün çevresindeki bakterilerin ölmüş olması",
         "Bakterilerin soğukta daha hızlı ve yoğun üremesi",
         "Tatilde okuduğu bir makale"
        ],
        "a": 0,
        "e": "«Küfün çevresindeki bakteriler ölmüştü»: A."
       },
       {
        "q": "Yapışkan not kâğıdı hikâyesindeki kimyager aslında ne yapmaya çalışıyordu?",
        "o": [
         "Yeni ve dayanıklı bir kâğıt türü üretmeye",
         "Ofis malzemeleri satmaya",
         "Güçlü bir yapıştırıcı geliştirmeye"
        ],
        "a": 2,
        "e": "«Güçlü bir yapıştırıcı geliştirmeye çalışan bir kimyager»: C."
       },
       {
        "q": "Konuşmacıya göre Fleming’i kendisinden önceki araştırmacılardan ayıran nedir?",
        "o": [
         "Daha pahalı bir laboratuvarda çalışması",
         "Beklenmedik olanı ciddiye alıp incelemesi",
         "Daha çok bakteri kabı kullanması"
        ],
        "a": 1,
        "e": "Boshqalar idishlarni «ifloslangan» deb tashlab yuborgan, Fleming esa kutilmagan narsani jiddiy qabul qilgan: B."
       },
       {
        "q": "Pasteur’ün sözüyle anlatılmak istenen nedir?",
        "o": [
         "Bilimde başarının tamamen şansa ve tesadüfe bağlı olduğu",
         "Bilim insanlarının tatile çıkmaması ve hep çalışması gerektiği",
         "Tesadüfleri fark etmek için bilgi birikimi ve merak gerektiği"
        ],
        "a": 2,
        "e": "«Şans yalnızca hazırlıklı zihinlerden yanadır»: C."
       },
       {
        "q": "Konuşmacı günümüz bilim politikalarını neden eleştirmektedir?",
        "o": [
         "Yalnızca kısa sürede somut sonuç vaat eden projeleri desteklediği için",
         "Bilim insanlarına gereğinden fazla özgürlük ve zaman tanıdığı için",
         "Temel araştırmalara gereğinden fazla bütçe ayırdığı için"
        ],
        "a": 0,
        "e": "«Yalnızca kısa sürede somut sonuç vaat eden projelere destek vermek…»: A."
       },
       {
        "q": "Konuşmacının vardığı sonuç hangisidir?",
        "o": [
         "Tesadüfi keşiflerin günümüz biliminde artık mümkün olmadığı",
         "Sonucu önceden bilinmeyen temel araştırmaların da desteklenmesi",
         "Bütün araştırmaların devlet yerine özel şirketlerce yapılması gerektiği"
        ],
        "a": 1,
        "e": "«Sonucu önceden bilinmeyen temel araştırmaların da desteklenmesi gerektiğini savunuyor»: B."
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
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
      "title": "3D Yazıcılar: Evdeki Küçük Fabrika",
      "text": "Bir zamanlar yalnızca bilim kurgu filmlerinde gördüğümüz 3D yazıcılar, bugün okullarda, hastanelerde hatta evlerde (1) ___ bir hâle geldi. Bu cihazlar, bilgisayarda tasarlanan bir nesneyi plastik ya da metal gibi malzemeleri katman katman üst üste koyarak üretiyor.\n\nTeknolojinin en heyecan verici kullanım alanlarından biri tıp. Hastanın vücut ölçülerine tam olarak (2) ___ protezler artık birkaç gün içinde ve çok daha düşük bir maliyetle üretilebiliyor. Bazı cerrahlar ise zor bir ameliyattan önce hastanın organının bir modelini basarak ameliyatı (3) ___ planlayabiliyor.\n\n3D yazıcılar, üretimin (4) ___ yollarını da değiştiriyor. Bir yedek parçayı fabrikadan sipariş edip haftalarca beklemek yerine, onu ihtiyaç duyulan yerde basmak mümkün. Bu, özellikle ulaşımın zor olduğu bölgeler için büyük bir avantaj.\n\nYine de bu teknolojinin bazı (5) ___ var. Evde kullanılan yazıcıların çoğu plastikle çalışıyor ve hatalı baskılar ciddi miktarda atık oluşturuyor. Ayrıca telif hakkıyla korunan tasarımların izinsiz kopyalanması da yeni hukuki (6) ___ yol açıyor.",
      "o": [
       "önceden",
       "sınırlılıkları",
       "yaygın",
       "pahalı",
       "tartışmalara",
       "uyan",
       "kalıcı",
       "geleneksel"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 2,
        "e": "«Evlerde yaygın bir hâle geldi» — uylarda keng tarqaldi."
       },
       {
        "q": "2. boşluk",
        "a": 5,
        "e": "«Vücut ölçülerine tam olarak uyan protezler» — oʻlchamiga aniq mos keladigan protezlar."
       },
       {
        "q": "3. boşluk",
        "a": 0,
        "e": "«Ameliyatı önceden planlayabiliyor» — operatsiyani oldindan rejalashtira oladi."
       },
       {
        "q": "4. boşluk",
        "a": 7,
        "e": "«Üretimin geleneksel yollarını da değiştiriyor» — anʼanaviy ishlab chiqarish yoʻllarini oʻzgartirmoqda."
       },
       {
        "q": "5. boşluk",
        "a": 1,
        "e": "«Bazı sınırlılıkları var» — ayrim cheklovlari bor."
       },
       {
        "q": "6. boşluk",
        "a": 4,
        "e": "«Yeni hukuki tartışmalara yol açıyor» — yangi huquqiy bahslarga sabab boʻlmoqda. Ortiqcha: «pahalı», «kalıcı»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
      "o": [
       "Kızım uzaya çok meraklı; ona yıldızları gösterebileceğimiz bir etkinlik arıyorum.",
       "Kurduğum küçük teknoloji şirketi için yatırımcılarla tanışmak istiyorum.",
       "Emekli bir öğretmenim; boş zamanımda bilimsel bir projeye evden gönüllü olarak katkıda bulunmak istiyorum.",
       "Oğlum on yaşında ve robotlara bayılıyor; ona kodlama öğretecek bir kurs arıyorum.",
       "Üniversitede biyoloji okuyorum ve yaz tatilinde bir laboratuvarda staj yapmak istiyorum.",
       "Bir buluş yaptım ve patent başvurusunda bulunmak istiyorum, ama süreci hiç bilmiyorum.",
       "Elektrik faturamı düşürmek için evimin çatısına güneş paneli taktırmak istiyorum.",
       "Bilimsel konuları anlamakta zorlanıyorum; onları sade bir dille anlatan bir yayın arıyorum.",
       "Kardeşimin okulundaki bilim fuarı için deney malzemeleri almam gerekiyor.",
       "Arkadaşlarımla hafta sonu bulmaca çözüp akıl oyunları oynayabileceğimiz bir yer arıyoruz."
      ],
      "qs": [
       {
        "q": "KÜÇÜK MÜHENDİSLER ATÖLYESİ — 8–12 yaş arası çocuklara robot yapımı ve temel kodlama eğitimi. Hafta sonu grupları, malzemeler bizden.",
        "a": 3,
        "e": "8–12 yoshli bolalarga robot va kodlash — robotlarni yaxshi koʻradigan oʻn yoshli oʻgʻil: D."
       },
       {
        "q": "MERAK DERGİSİ — Bilimin en yeni gelişmeleri, karmaşık terimler olmadan, herkesin anlayabileceği bir dille. Yıllık abonelikte üç sayı hediye.",
        "a": 7,
        "e": "Murakkab atamalarsiz, sodda tildagi jurnal: H."
       },
       {
        "q": "GÖKYÜZÜ GECELERİ — Her ayın ilk cumartesisi şehir dışındaki gözlemevimizde teleskopla gezegen ve yıldız gözlemi. Aileler ve çocuklar için uygundur.",
        "a": 0,
        "e": "Teleskop bilan yulduz kuzatish, oilalar uchun — koinotga qiziquvchi qiz: A."
       },
       {
        "q": "AKIL KAFE — Yüzlerce kutu oyunu, zekâ bulmacaları ve kaçış odası. Hafta sonları gece yarısına kadar açığız.",
        "a": 9,
        "e": "Stol oʻyinlari va boshqotirmalar: J."
       },
       {
        "q": "FİKİR KORUMA DANIŞMANLIĞI — Buluşunuzu nasıl korursunuz? Patent ve marka başvurularında yanınızdayız; ilk görüşme ücretsiz.",
        "a": 5,
        "e": "Patent arizasi boʻyicha maslahat: F."
       },
       {
        "q": "GİRİŞİMCİ BULUŞMALARI — Ayda bir akşam genç şirketler projelerini yatırımcılara sunuyor. Başvurular internet sitemizden.",
        "a": 1,
        "e": "Yosh kompaniyalar investorlarga taqdimot qiladi: B."
       },
       {
        "q": "BİLİM MALZEMELERİ DÜKKÂNI — Mikroskoptan deney tüplerine, okul projeleri için ihtiyacınız olan her şey. Öğrencilere yüzde yirmi indirim.",
        "a": 8,
        "e": "Maktab loyihalari uchun tajriba jihozlari: I."
       },
       {
        "q": "GÖNÜLLÜ ARŞİV PROJESİ — Yüz yıllık hava durumu kayıtlarını dijital ortama aktarıyoruz; iklim araştırmalarına evinizden katkıda bulunun. Yaş ve deneyim şartı yok.",
        "a": 2,
        "e": "Uydan turib iqlim tadqiqotiga koʻngilli yordam — nafaqadagi oʻqituvchi: C. Ortiqcha: E (laboratoriyada amaliyot) va G (quyosh paneli)."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
      "title": "Bilim Gündelik Hayatımızda",
      "o": [
       "Mutfaktaki Bilim: Pişirmenin Kimyası",
       "Gökyüzündeki Görünmez Yardımcılar",
       "Uykunun Beyin İçin Önemi",
       "Aşıların Kısa Tarihi",
       "Doğadan İlham Alan Tasarımlar",
       "Bir Mucize Malzemenin Bugünkü Sorunları",
       "Antik Çağda Astronomi",
       "Dünyanın En Uzun Köprüleri"
      ],
      "qs": [
       {
        "q": "Yüzyıllar önce çiçek hastalığı her yıl yüz binlerce insanın ölümüne yol açıyordu. 18. yüzyılın sonunda bir İngiliz doktor, inek çiçeği geçiren sağmalcıların bu hastalığa yakalanmadığını fark etti ve ilk aşıyı geliştirdi. Sonraki yıllarda kuduz, çocuk felci ve kızamık gibi pek çok hastalığa karşı aşılar üretildi. Bugün çiçek hastalığı yeryüzünden tamamen silinmiş durumda.",
        "a": 3,
        "e": "Chechakka qarshi birinchi emlashdan bugungacha: D.",
        "h": "I. paragraf"
       },
       {
        "q": "Telefonumuzdaki harita uygulaması yolumuzu bulurken ya da hava durumu sunucusu yarının yağmurunu haber verirken, arka planda dünyanın çevresinde dönen yüzlerce uydu çalışıyor. Bu uydular konum bilgisinden televizyon yayınlarına, orman yangınlarının izlenmesinden tarımsal planlamaya kadar pek çok alanda hayatımızı kolaylaştırıyor; ancak çoğu zaman varlıklarını fark etmiyoruz bile.",
        "a": 1,
        "e": "Sunʼiy yoʻldoshlar hayotni yengillashtiradi, lekin koʻzga koʻrinmaydi: B.",
        "h": "II. paragraf"
       },
       {
        "q": "20. yüzyılın başında ucuz, hafif ve dayanıklı olduğu için büyük bir heyecanla karşılanan plastik, kısa sürede hayatımızın her alanına girdi. Ne var ki onu bu kadar kullanışlı yapan dayanıklılığı, bugün en büyük sorunu hâline geldi: doğada yüzlerce yıl yok olmayan plastik atıklar okyanuslarda birikiyor ve küçük parçacıklar hâlinde besin zincirine karışıyor.",
        "a": 5,
        "e": "Bir paytlar moʻjiza boʻlgan plastik bugun muammo: F.",
        "h": "III. paragraf"
       },
       {
        "q": "Bir dilim ekmeği kızarttığımızda ya da bir et parçasını pişirdiğimizde ortaya çıkan o güzel kahverengi renk ve iştah açıcı koku, şekerlerle proteinler arasındaki kimyasal bir tepkimenin sonucudur. Yumurtanın pişince katılaşması, mayanın hamuru kabartması ya da limonun sütü kesmesi de birer kimya deneyidir. Kısacası her aşçı, farkında olmasa da küçük bir laboratuvarda çalışır.",
        "a": 0,
        "e": "Pishirish — kimyoviy reaksiyalar: A.",
        "h": "IV. paragraf"
       },
       {
        "q": "Japonya’daki hızlı trenler tünellerden çıkarken yüksek bir gürültü yapıyordu. Mühendisler sorunu, suya neredeyse hiç sıçratmadan dalan yalıçapkını kuşunun gagasını taklit ederek çözdü. Benzer şekilde, bazı bitki tohumlarının giysilere yapışmasından esinlenerek cırt cırt bant icat edildi. Doğanın milyonlarca yılda geliştirdiği çözümler, mühendisler için tükenmez bir ilham kaynağı.",
        "a": 4,
        "e": "Qushning tumshugʻi va urugʻlardan ilhomlangan ixtirolar: E.",
        "h": "V. paragraf"
       },
       {
        "q": "Uyurken beynimiz dinlenmiyor; aksine gün boyunca öğrendiklerimizi düzenleyip kalıcı hâle getiriyor. Araştırmalar, sınavdan önceki gece uykusuz kalan öğrencilerin öğrendiklerinin önemli bir bölümünü hatırlayamadığını gösteriyor. Üstelik uyku sırasında beyin, gün içinde biriken zararlı maddelerden de temizleniyor.",
        "a": 2,
        "e": "Uyqu paytida miya oʻrganilganini mustahkamlaydi: C. Ortiqcha: G va H.",
        "h": "VI. paragraf"
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "B2",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "Bilimde Tekrarlanabilirlik Sorunu",
      "text": "Bilimin en temel ilkelerinden biri, bir araştırmanın sonuçlarının başka araştırmacılar tarafından aynı yöntemlerle tekrarlandığında da elde edilebilmesidir. Bir bulgu ancak bu şekilde doğrulandığında bilimsel bilgi olarak kabul edilir. Ne var ki son yıllarda yapılan büyük çaplı çalışmalar, özellikle psikoloji ve tıp alanında yayımlanmış pek çok araştırmanın sonuçlarının tekrarlanamadığını ortaya koydu. Bu durum bilim dünyasında «tekrarlanabilirlik krizi» olarak adlandırılıyor.\n\nSorunun birkaç nedeni var. Bilimsel dergiler, şaşırtıcı ve olumlu sonuçlar içeren makaleleri yayımlamaya daha isteklidir; bir yöntemin işe yaramadığını gösteren çalışmalar ise çoğu zaman çekmecelerde kalır. Akademik kariyeri büyük ölçüde yayın sayısına bağlı olan araştırmacılar da bu nedenle dikkat çekici sonuçlar elde etme baskısı hisseder. Az sayıda katılımcıyla yapılan çalışmalar ise tesadüfi sonuçları gerçek bir etki gibi gösterebilir.\n\nÖnemle belirtmek gerekir ki bu kriz, bilimin güvenilmez olduğu anlamına gelmez. Aksine, hataların başka bilim insanları tarafından fark edilmesi, bilimin kendini düzelten bir sistem olduğunu gösterir. Nitekim bilim dünyası bu soruna karşı önlemler almaya başladı. Bazı dergiler, araştırmacıların çalışmaya başlamadan önce yöntemlerini ve hipotezlerini kaydettirmesini istiyor; böylece sonuç ne olursa olsun makale yayımlanabiliyor. Araştırma verilerinin herkese açık paylaşılması da giderek yaygınlaşıyor.\n\nUzmanlar, medyanın da bu konuda sorumluluk taşıdığını hatırlatıyor. Tek bir araştırmaya dayanan «Kahve ömrü uzatıyor» ya da «Çikolata zayıflatıyor» gibi haber başlıkları, sonraki çalışmalarla çürütüldüğünde bilime duyulan güveni zedeleyebiliyor.",
      "qs": [
       {
        "q": "Metne göre bir bulgu ne zaman bilimsel bilgi olarak kabul edilir?",
        "o": [
         "Başka araştırmacılar aynı yöntemle tekrarlayıp aynı sonucu bulursa",
         "Tanınmış ve saygın bir bilimsel dergide yayımlandığında",
         "Çok sayıda bilim insanı tarafından okunup alıntılandığında",
         "Televizyonda ve sosyal medyada geniş yer bulduğunda"
        ],
        "a": 0,
        "e": "«Bir bulgu ancak bu şekilde doğrulandığında bilimsel bilgi olarak kabul edilir»: A."
       },
       {
        "q": "Aşağıdakilerden hangisi metinde krizin nedenleri arasında sayılmamıştır?",
        "o": [
         "Dergilerin şaşırtıcı sonuçları tercih etmesi",
         "Araştırmacıların hissettiği yayın baskısı",
         "Az katılımcıyla yapılan çalışmalar",
         "Laboratuvar cihazlarının eski olması"
        ],
        "a": 3,
        "e": "Eski jihozlar haqida matnda gap yoʻq: D."
       },
       {
        "q": "Yazara göre tekrarlanabilirlik krizi neyi göstermektedir?",
        "o": [
         "Bilimin hiçbir alanda güvenilir olmadığını",
         "Psikolojinin aslında bir bilim dalı olmadığını",
         "Bilimin kendi hatalarını düzeltebilen bir sistem olduğunu",
         "Dergilerin artık hiçbir alanda makale yayımlamaması gerektiğini"
        ],
        "a": 2,
        "e": "«Bilimin kendini düzelten bir sistem olduğunu gösterir»: C."
       },
       {
        "q": "Bazı dergilerin aldığı önlem nedir?",
        "o": [
         "Yalnızca olumlu sonuç veren çalışmaları hızla yayımlamak",
         "Yöntem ve hipotezlerin çalışmadan önce kaydedilmesini istemek",
         "Az katılımcıyla yapılan çalışmaları ödüllendirmek",
         "Araştırma verilerini başka araştırmacılardan tamamen gizli tutmak"
        ],
        "a": 1,
        "e": "«Çalışmaya başlamadan önce yöntemlerini ve hipotezlerini kaydettirmesini istiyor»: B."
       },
       {
        "q": "Tekrarlanamayan araştırmalara özellikle psikoloji ve tıp alanında rastlanmıştır.",
        "a": 0,
        "e": "Doğru: birinchi xatboshida aytilgan."
       },
       {
        "q": "Bir yöntemin işe yaramadığını gösteren çalışmalar genellikle daha az yayımlanır.",
        "a": 0,
        "e": "Doğru: «çoğu zaman çekmecelerde kalır»."
       },
       {
        "q": "Az katılımcıyla yapılan çalışmalar daha güvenilir sonuçlar verir.",
        "a": 1,
        "e": "Yanlış: tasodifiy natijani haqiqiy taʼsir kabi koʻrsatishi mumkin."
       },
       {
        "q": "Tekrarlanabilirlik krizini ilk kez bir gazeteci fark etmiştir.",
        "a": 2,
        "e": "Verilmemiş: krizni kim birinchi payqagani aytilmagan."
       },
       {
        "q": "Uzmanlara göre medyanın, bilime duyulan güven üzerinde hiçbir etkisi yoktur.",
        "a": 1,
        "e": "Yanlış: tekshirilmagan sarlavhalar ishonchga putur yetkazadi."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
      "title": "Açık Bilim: Bilginin Duvarlarını Yıkmak",
      "text": "A) Kamu kaynaklarıyla finanse edilen araştırmaların sonuçları, çoğu zaman yalnızca yüksek abonelik ücretleri ödeyen kurumların erişebildiği dergilerde yayımlanır. Böylece vergileriyle bu araştırmaları destekleyen yurttaşlar, ortaya çıkan bilgiye ulaşmak için bir kez daha ödeme yapmak zorunda kalır. Açık bilim hareketi, bu çelişkiye bir tepki olarak doğdu.\n\nB) Açık bilim yalnızca makalelere ücretsiz erişimden ibaret değildir. Araştırmada kullanılan ham verilerin, analiz yöntemlerinin ve hatta başarısız deneylerin de paylaşılmasını savunur. Bu sayede başka araştırmacılar sonuçları denetleyebilir, aynı veriyi farklı sorular için kullanabilir ve aynı deneyi gereksiz yere tekrarlamaktan kurtulur.\n\nC) Açıklığın somut yararları, özellikle salgın dönemlerinde belirgin biçimde görüldü. Bir virüsün genetik dizilimi birkaç gün içinde dünyanın dört bir yanındaki laboratuvarlarla paylaşıldığında, teşhis testleri ve tedavi çalışmaları eşi görülmemiş bir hızla başladı. Bilginin serbestçe dolaşması, bilim insanları arasında rekabet yerine iş birliğini öne çıkardı.\n\nD) Yine de açık bilimin önünde ciddi engeller bulunuyor. Makaleleri ücretsiz erişime açmanın maliyeti çoğu zaman yazarlara yükleniyor; bu da kaynakları kısıtlı ülkelerdeki araştırmacıları dezavantajlı duruma düşürüyor. Ayrıca hasta bilgileri gibi hassas verilerin paylaşılması, kişisel mahremiyetin korunması açısından dikkatli düzenlemeler gerektiriyor.\n\nE) Belki de en büyük engel, akademik dünyanın ödül sisteminde yatıyor. Araştırmacılar hâlâ büyük ölçüde saygın dergilerde yayımladıkları makalelerle değerlendiriliyor; veri paylaşmak ya da başkalarının çalışmalarını tekrarlamak ise kariyerlerine pek katkı sağlamıyor. Açık bilimin gerçek anlamda yaygınlaşması, bilim insanlarının nasıl değerlendirildiğine dair köklü bir değişimi gerektiriyor.",
      "qs": [
       {
        "q": "A paragrafında sözü edilen «çelişki» nedir?",
        "o": [
         "Bilim insanlarının makalelerini dergilerde yayımlamak istememesi",
         "Dergilerin her yıl çok az sayıda makaleyi yayına kabul etmesi",
         "Araştırmayı vergisiyle destekleyen yurttaşın sonuç için yine ödemesi",
         "Kamu kaynaklarının araştırmada yalnızca özel şirketlere ayrılması"
        ],
        "a": 2,
        "e": "Soliq toʻlab tadqiqotni moliyalagan fuqaro natijani oʻqish uchun yana pul toʻlaydi: C."
       },
       {
        "q": "B paragrafına göre ham verilerin paylaşılmasının yararlarından biri hangisidir?",
        "o": [
         "Başka araştırmacıların sonuçları denetleyebilmesi",
         "Makalelerin daha kısa ve anlaşılır yazılması",
         "Deneylerin daha pahalıya mal olması",
         "Dergilerin abonelik ücretlerini her yıl artırması"
        ],
        "a": 0,
        "e": "«Başka araştırmacılar sonuçları denetleyebilir»: A."
       },
       {
        "q": "Yazara göre açık bilimin yaygınlaşması için en çok neye ihtiyaç vardır?",
        "o": [
         "Her alanda daha fazla bilimsel dergi kurulmasına",
         "Hassas verilerin her durumda tamamen gizli tutulmasına",
         "Üniversitelerdeki laboratuvar sayısının artırılmasına",
         "Bilim insanlarının değerlendirilme biçiminin köklü değişmesine"
        ],
        "a": 3,
        "e": "«Bilim insanlarının nasıl değerlendirildiğine dair köklü bir değişimi gerektiriyor»: D."
       },
       {
        "q": "Ücretsiz yayın masraflarının yazarlara yüklenmesi, kaynakları kısıtlı ülkelerdeki bilim insanlarını zor durumda bırakmaktadır.",
        "a": 3,
        "e": "D xatbosh — toʻsiqlar."
       },
       {
        "q": "Başarısız deneylerin de paylaşılması, aynı deneylerin boşuna tekrarlanmasını önler.",
        "a": 1,
        "e": "B xatbosh — ochiq ilmning mazmuni."
       },
       {
        "q": "Veri paylaşmanın akademik kariyere katkısı sınırlı kalmaktadır.",
        "a": 4,
        "e": "E xatbosh — mukofot tizimi. Ortiqcha: A va C."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Katıldığınız bir etkinliğin düzenleyicilerinden e-posta aldınız:\n\n«Değerli Ziyaretçimiz,\n\nGeçen hafta sonu düzenlediğimiz ‘Bilim Şenliği’ne katıldığınız için teşekkür ederiz.\n\nBu yıl şenliğimizi ilk kez açık havada, şehir parkında düzenledik. Bazı ziyaretçilerimiz atölyelerin çok kalabalık olduğunu, bazı deney gösterilerinin ise iyi duyulmadığını bildirdi. Siz şenlikte neler yaşadınız? Hangi etkinlikleri beğendiniz, gelecek yıl neleri değiştirmemizi istersiniz?\n\nSaygılarımızla,\nŞehir Bilim Merkezi Etkinlik Ekibi»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Doʻstga xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Doʻstingiz Deniz’ga xat yozing: «Bilim Şenliği»da nimalar boʻlganini, nima yoqqanini aytib bering va keyingi yili birga borishni taklif qiling.",
      "tr": "Arkadaşınız Deniz’e bir mektup yazınız. Bilim Şenliği’nde neler yaşadığınızı ve neleri beğendiğinizi anlatınız; gelecek yıl birlikte gitmeyi öneriniz.",
      "m": "Merhaba Deniz! Geçen hafta sonu şehir parkındaki Bilim Şenliği’ne gittim. Robot atölyesine katıldım ve kendi elimle küçük bir robot yaptım. En çok gökyüzü gösterisini beğendim. Ama atölyeler çok kalabalıktı, bu yüzden biraz sırada bekledim. Gelecek yıl birlikte gidelim mi? Eminim sen de benim gibi çok eğlenirsin. Biletler de ucuzdu. Görüşmek üzere!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|deniz"
       ],
       [
        "Nima boʻldi",
        "gittim|katıldım|yaptım|izledim|gördüm"
       ],
       [
        "Yoqqan narsa",
        "beğendim|sevdim|güzel|eğlenceli|harika"
       ],
       [
        "Taklif",
        "birlikte|gidelim|gelir misin|ister misin|beraber"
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
      "d": "Bilim markazining tadbirlar jamoasiga rasmiy xat yozing: qaysi tadbirlar yoqqanini, qanday muammolar boʻlganini aytib, keyingi yil uchun takliflar bering.",
      "tr": "Şehir Bilim Merkezi Etkinlik Ekibine bir mektup yazınız. Beğendiğiniz etkinlikleri ve yaşadığınız sorunları anlatınız; gelecek yıl için önerilerde bulununuz.",
      "m": "Sayın Şehir Bilim Merkezi Etkinlik Ekibi,\n\nE-postanız için teşekkür ederim. Bilim Şenliği’ne on yaşındaki oğlumla birlikte katıldık ve genel olarak çok memnun kaldık.\n\nÖzellikle robot atölyesi ve akşamki gökyüzü gözlemi harikaydı. Gönüllü üniversite öğrencilerinin her soruyu sabırla cevaplaması da oğlumun bilime olan ilgisini artırdı. Oğlum eve döndüğünde kendi deneylerini yapmak istediğini söyledi.\n\nBununla birlikte bazı sorunlar yaşadık. Robot atölyesine girebilmek için bir saatten fazla sırada bekledik. Ayrıca kimya gösterisinde ses sistemi yetersizdi; arka sıralarda oturanlar hiçbir şey duyamadı. Parkta dinlenmek için oturacak gölge bir yer de yoktu.\n\nGelecek yıl atölyeler için internetten saatli kayıt sistemi kurulmasını öneriyorum. Gösteriler için daha güçlü hoparlörler kullanılabilir ve dinlenme alanlarına tente kurulabilir. Böylece hem bekleme süreleri kısalacak hem de ziyaretçiler etkinliklerden çok daha fazla yararlanacaktır.\n\nŞenliğin her yıl düzenlenmesini dilerim.\n\nSaygılarımla,\nCan Yıldız",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|ekibi"
       ],
       [
        "Yoqqan tadbirlar",
        "harika|memnun|beğendim|başarılı|ilgi"
       ],
       [
        "Muammolar",
        "ne yazık ki|maalesef|bununla birlikte|sorun|bekledik|yetersiz|kalabalık"
       ],
       [
        "Takliflar",
        "öner|rica|olmalı|gerek|kurulabilir|kullanılabilir"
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
      "d": "Forumga post yozing: «Davlatlar koinot tadqiqotlariga katta pul ajratishi kerakmi yoki bu mablagʻ Yerdagi muammolarga sarflanishi kerakmi?» Fikringizni dalil va misollar bilan asoslang.",
      "tr": "Bilimi ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Devletler uzay araştırmalarına büyük bütçeler ayırmalı mı, yoksa bu kaynaklar dünyadaki sorunlara mı harcanmalı?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Uzaya harcanan para boşa mı gidiyor?\n\nMerhaba arkadaşlar! Bir fizik öğretmeni olarak bu konuda ben de fikrimi paylaşmak istiyorum.\n\nİlk bakışta, dünyada hâlâ açlık ve yoksulluk varken uzaya milyarlarca harcamak yanlış görünebilir. Bu parayla okullar, hastaneler ve temiz su kaynakları yapılabileceğini düşünenleri anlıyorum. Ayrıca uzay projeleri çoğu zaman yıllarca sürüyor, çok pahalıya mal oluyor ve sonuçları belirsiz olabiliyor.\n\nAncak bence uzay araştırmaları dünyadaki sorunlardan ayrı değil, aksine onların çözümüne katkı sağlıyor. Örneğin hava durumu tahminleri, orman yangınlarının erken tespiti ve tarımda ürün takibi, uydular sayesinde mümkün oluyor. Kuraklık yaşayan bir bölgedeki çiftçi, uydudan gelen verilerle ne zaman ekim yapacağına karar verebiliyor. Üstelik su arıtma sistemlerinden hafif protezlere kadar pek çok buluş, ilk olarak uzay çalışmaları için geliştirildi.\n\nBunun yanında uzay araştırmaları gençlere ilham veriyor. Pek çok öğrencim, bir roket fırlatışını izledikten sonra fiziğe ilgi duymaya başladı ve mühendis olmaya karar verdi. Bu merak, bir ülkenin geleceği için en değerli yatırımlardan biri.\n\nSonuç olarak, uzay bütçesini tamamen kesmek yerine onu akıllıca kullanmak gerektiğini düşünüyorum. Öncelik, insanların günlük hayatına doğrudan katkı sağlayan projelere verilmeli.\n\nSiz ne düşünüyorsunuz? Uzaya yatırım yapmak sizce bir lüks mü, yoksa bir ihtiyaç mı? Yorumlarda buluşalım!",
      "need": [
       [
        "Mavzu",
        "uzay|bütçe|araştırma"
       ],
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"
       ],
       [
        "Dalil va misol",
        "örneğin|mesela|çünkü|sayesinde|bu yüzden|nedeniyle"
       ],
       [
        "Ikkinchi tomon",
        "ilk bakışta|öte yandan|buna karşın|ancak|bununla birlikte|oysa"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz ne düşünüyorsunuz|sizce|yorum|arkadaşlar"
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
      "qs": [
       {
        "q": "Okulda en sevdiğiniz fen dersi hangisiydi? Neden?",
        "kw": "fizik|kimya|biyoloji|ders|deney|öğretmen|sevdim|çünkü|laboratuvar|ilginç",
        "m": "Okulda en sevdiğim ders biyolojiydi. Çünkü canlıların nasıl yaşadığını öğrenmek bana çok ilginç geliyordu. Öğretmenimiz bizi sık sık laboratuvara götürür, mikroskopla yaprakları incelerdik. O günlerden beri doğaya daha dikkatli bakıyorum."
       },
       {
        "q": "Sizce hayatınızı en çok kolaylaştıran icat hangisi?",
        "kw": "icat|telefon|internet|buzdolabı|çamaşır makinesi|araba|kolaylaştır|zaman|bence|çünkü",
        "m": "Bence hayatımı en çok kolaylaştıran icat çamaşır makinesi. Annemin anlattığına göre eskiden çamaşırları elle yıkamak bütün bir günü alıyormuş. Şimdi ben bu zamanı kitap okumaya ya da ailemle vakit geçirmeye ayırabiliyorum."
       },
       {
        "q": "Hiç bir bilim müzesini ya da bilim fuarını ziyaret ettiniz mi? Anlatır mısınız?",
        "kw": "müze|fuar|ziyaret|gittim|gördüm|deney|robot|uzay|çocuk|ilginç|beğendim",
        "m": "Evet, geçen yıl yeğenimle birlikte bir bilim müzesine gittik. Orada kendi elimizle deneyler yaptık ve kocaman bir dinozor iskeleti gördük. En çok planetaryum gösterisini beğendim; sanki gerçekten uzaydaymışım gibi hissettim."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "labdeney",
       "dogagozlem"
      ],
      "lv": "B1",
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|laboratuvar|deney|doğa|çocuk|büyüteç|böcek|tüp|önlük|karşılaştır|farklı|birinci|ikinci",
        "m": "İki resimde de bilimle ilgilenen çocuklar görüyorum. Birinci resimde beyaz önlüklü ve gözlüklü öğrenciler bir laboratuvarda deney yapıyor; ellerinde renkli sıvılarla dolu tüpler var. İkinci resimde ise bir çocuk bahçede elindeki büyüteçle bir yaprağın üzerindeki böceği inceliyor. Birinci resimdeki ortam daha düzenli ve resmî, ikincisi ise daha özgür ve doğal görünüyor."
       },
       {
        "q": "Sizce çocuklar bilimi en iyi nerede öğrenir?",
        "kw": "çocuk|bilim|öğren|doğa|laboratuvar|deney|merak|gözlem|dokun|bence|çünkü",
        "m": "Bence çocuklar bilimi en iyi doğada öğrenir. Çünkü orada her şeye dokunabilir, gözlem yapabilir ve kendi sorularını sorabilirler. Merak, bilimin başlangıcıdır. Ama laboratuvar da önemli; çünkü orada bir deneyin nasıl yapılacağını öğrenirler."
       },
       {
        "q": "Okullarda fen dersleri nasıl daha ilgi çekici hâle getirilebilir?",
        "kw": "okul|fen|ders|deney|gezi|proje|video|soru|uygulama|öğrenci|bence|daha",
        "m": "Bence fen derslerinde daha çok deney yapılmalı. Öğrenciler yalnızca kitaptan okumak yerine bir şeyi kendi elleriyle denemeli. Ayrıca müzelere ve fabrikalara geziler düzenlenebilir. Öğrencilerin kendi projelerini hazırlaması da derse ilgiyi artırır."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "mucit"
      ],
      "lv": "B2",
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Sizce iyi bir mucidin hangi özellikleri olmalı?",
         "Çocukken bir şey icat etmeyi ya da yapmayı denediniz mi?",
         "Gençleri bilim ve teknolojiye yönlendirmek için neler yapılabilir?"
        ],
        "kw": "mucit|icat|robot|merak|sabır|hata|dene|çocukken|yaptım|atölye|okul|destek|proje|genç|ilham",
        "m": "Resimde evinin garajını küçük bir atölyeye dönüştürmüş genç bir kız görüyorum. Masasında kablolar, aletler ve yarım kalmış bir robot var; gözlerinde büyük bir heyecan ve merak okunuyor. Bence iyi bir mucidin en önemli özelliği meraktır. Etrafındaki sorunları fark etmeli ve onlara çözüm aramalı. Bunun yanında sabırlı olmalı, çünkü bir buluş ilk denemede nadiren başarılı olur. Hatalardan korkmamak ve onlardan bir şeyler öğrenmek de çok önemli. Ben çocukken karton kutulardan ve eski oyuncak parçalarından bir araba yapmayı denemiştim. Arabam hiç çalışmadı, ama onu yaparken çok şey öğrendim ve babam bana her parçanın ne işe yaradığını anlattı. Bence gençleri bilime yönlendirmek için okullarda daha çok uygulamalı atölye olmalı. Bilim fuarları ve yarışmalar da onlara kendilerini gösterme fırsatı verir. Ayrıca başarılı bilim insanlarının hikâyeleri gençlere ilham verebilir. En önemlisi de ailelerin, çocuklarının sorularını sabırla cevaplaması ve meraklarını desteklemesi."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
      "qs": [
       {
        "q": "«Genetiği değiştirilmiş gıdaların üretimi ve satışı serbest bırakılmalı mı?»",
        "pro": [
         "Kuraklığa ve hastalıklara dayanıklı ürünler açlıkla mücadeleye katkı sağlar.",
         "Daha az ilaç kullanımı gerektirerek doğayı korur.",
         "Besin değeri artırılmış ürünler sağlığa yararlı olabilir."
        ],
        "con": [
         "Uzun vadeli sağlık etkileri henüz tam olarak bilinmiyor.",
         "Biyolojik çeşitliliği azaltabilir.",
         "Tohum üretimi birkaç büyük şirketin tekeline girebilir."
        ],
        "kw": "genetik|gıda|ürün|kuraklık|açlık|ilaç|sağlık|risk|çeşitlilik|şirket|tohum|denetim|etiket|bence|öte yandan",
        "m": "Genetiği değiştirilmiş gıdalar, bilimin sunduğu fırsatlarla taşıdığı riskler arasındaki dengeyi sorgulatan tartışmalı bir konu. Bu ürünlerin serbest bırakılmasını savunanlar, kuraklığa ve hastalıklara dayanıklı bitkilerin açlıkla mücadelede büyük bir rol oynayabileceğini söylüyor. Gerçekten de iklim değişikliği nedeniyle pek çok bölgede hasat azalırken, daha az suyla yetişebilen ürünler hayati önem taşıyabilir. Ayrıca zararlılara dayanıklı bitkiler daha az tarım ilacı gerektirdiği için doğanın korunmasına da katkı sağlayabilir. Öte yandan karşı çıkanların kaygıları da göz ardı edilemez. Bu ürünlerin insan sağlığı üzerindeki uzun vadeli etkileri henüz tam olarak bilinmiyor. Tek tip ürünlerin yaygınlaşması biyolojik çeşitliliği azaltabilir. Belki de en önemlisi, patentli tohumların birkaç büyük şirketin elinde toplanması, küçük çiftçileri bu şirketlere bağımlı hâle getirebilir. Bana göre bu ürünleri tamamen yasaklamak da tamamen serbest bırakmak da doğru değil. Her ürün bağımsız bilim insanlarınca ayrı ayrı test edilmeli, tüketicilerin bilinçli seçim yapabilmesi için ürünler açıkça etiketlenmeli. Kısacası bilimden korkmak yerine, onu sıkı bir denetimle kullanmak gerekiyor."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b10",
   "tr": "10. Bilet",
   "uz": "10-bilet · Aqlli shahar",
   "l": {
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Çünkü metro hem daha hızlı hem de daha ucuz.",
         "Arabamı geçen yıl ikinci el olarak aldım.",
         "İş yerim şehir merkezindeki büyük binada."
        ],
        "a": 0,
        "e": "Savol: «Neden artık işe arabayla gitmiyorsun?» (nega endi ishga mashinada bormaysan?) — sabab: metro tezroq va arzonroq: A.",
        "audio": {
         "cast": {
          "Ayşe": "f"
         },
         "lines": [
          [
           "Ayşe",
           "Neden artık işe arabayla gitmiyorsun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Dolabı geçen ay bir antikacıdan aldık.",
         "Odamın duvarlarını geçen hafta boyadım.",
         "Hayır, boyayıp balkonda kullanacağım."
        ],
        "a": 2,
        "e": "Savol: «Bu eski dolabı atacak mısın?» (bu eski shkafni tashlab yuborasanmi?) — C: yoʻq, boʻyab, balkonda ishlataman.",
        "audio": {
         "cast": {
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Bu eski dolabı atacak mısın?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Plastikleri ve camları ayrı ayrı topluyoruz.",
         "Apartmanın girişinde, asansörün yanında.",
         "Kutular her salı sabahı boşaltılıyor."
        ],
        "a": 1,
        "e": "Savol: «Geri dönüşüm kutuları nerede?» (qayta ishlash qutilari qayerda?) — joy: kirish yoʻlagida, lift yonida: B.",
        "audio": {
         "cast": {
          "Oya": "f"
         },
         "lines": [
          [
           "Oya",
           "Geri dönüşüm kutuları nerede?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Evet, ama önce mahalleye şarj istasyonu kurulsun.",
         "Elektrikli arabalar çok sessiz ve hızlı gidiyor.",
         "Ehliyetimi on yıl önce, üniversitedeyken aldım."
        ],
        "a": 0,
        "e": "Savol: «Elektrikli araba almayı düşünüyor musun?» — A: ha, lekin avval mahallamizga quvvatlash shoxobchasi qurilishini kutyapman.",
        "audio": {
         "cast": {
          "Cem": "m"
         },
         "lines": [
          [
           "Cem",
           "Elektrikli araba almayı düşünüyor musun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Domates salatasını ve domates çorbasını çok severim.",
         "Oldu, hem de marketten aldıklarımızdan daha lezzetli.",
         "Tohumları ilkbaharda balkondaki saksılara ektim."
        ],
        "a": 1,
        "e": "Savol: «Bahçede yetiştirdiğin domatesler oldu mu?» (bogʻda oʻstirgan pomidoring pishdimi?) — B: pishdi, doʻkondagidan ancha mazali.",
        "audio": {
         "cast": {
          "Ece": "f"
         },
         "lines": [
          [
           "Ece",
           "Bahçede yetiştirdiğin domatesler oldu mu?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Faturayı bu sabah bankanın uygulamasından ödedim.",
         "Fatura her ayın beşinde e-posta ile geliyor.",
         "Bütün lambaları tasarruflu ampullerle değiştirdik."
        ],
        "a": 2,
        "e": "Savol: «Bu ay elektrik faturası neden bu kadar düşük geldi?» (bu oy elektr hisobi nega bunchalik kam?) — sabab: barcha lampalarni tejamkor lampochkalarga almashtirdik: C.",
        "audio": {
         "cast": {
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Bu ay elektrik faturası neden bu kadar düşük geldi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Pazar her cumartesi sabah erkenden kuruluyor.",
         "Bu çantayı annem eski bir kumaştan dikti.",
         "Artık plastik poşet kullanmak istemiyorum."
        ],
        "a": 2,
        "e": "Savol: «Pazara giderken neden yanına bez çanta alıyorsun?» (bozorga nega mato sumka olib ketasan?) — sabab: plastik paket ishlatmoqchi emasman: C.",
        "audio": {
         "cast": {
          "Gül": "f"
         },
         "lines": [
          [
           "Gül",
           "Pazara giderken neden yanına bez çanta alıyorsun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Harika, her yere yürüyerek gidebiliyorum.",
         "Geçen ay taşındık, eşyalar hâlâ kolilerde.",
         "Mahallenin adını bir türlü hatırlayamıyorum."
        ],
        "a": 0,
        "e": "Savol: «Yeni mahallen yaşamak için nasıl?» (yangi mahallang yashash uchun qanday?) — A: ajoyib, hamma joyga piyoda bora olaman.",
        "audio": {
         "cast": {
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "Yeni mahallen yaşamak için nasıl?"
          ]
         ]
        }
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B1",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "audio": {
       "cast": {
        "Sunucu": "f"
       },
       "lines": [
        [
         "Sunucu",
         "Belediyemizin geçen bahar başlattığı bisiklet paylaşım sistemi, ilk yılını geride bıraktı."
        ],
        [
         "Sunucu",
         "Şehrin farklı noktalarındaki altmış istasyonda toplam bin iki yüz bisiklet bulunuyor; bunların üçte biri elektrikli."
        ],
        [
         "Sunucu",
         "Kullanıcılar, telefonlarındaki uygulamayla istedikleri istasyondan bir bisiklet alıp başka bir istasyona bırakabiliyor."
        ],
        [
         "Sunucu",
         "İlk yarım saat ücretsiz; sonraki her yarım saat için küçük bir ücret alınıyor. Öğrenciler ve altmış beş yaş üstündekiler ise yüzde elli indirimden yararlanıyor."
        ],
        [
         "Sunucu",
         "Belediyenin açıkladığı verilere göre sistem bir yılda yaklaşık dokuz yüz bin kez kullanıldı. Kullanıcıların çoğu bisikleti işe ya da okula gitmek için tercih ediyor."
        ],
        [
         "Sunucu",
         "Yetkililer, en büyük sorunun bazı mahallelerde bisiklet yolu bulunmaması olduğunu belirtiyor; bu yüzden gelecek yıl kırk kilometrelik yeni bisiklet yolu yapılacak."
        ],
        [
         "Sunucu",
         "Kış aylarında ise kullanımın yarı yarıya düştüğü görüldü."
        ],
        [
         "Sunucu",
         "Belediye, yeni istasyonlar kurmadan önce mevcut istasyonların kullanımını ayrıntılı olarak inceleyeceğini açıkladı."
        ]
       ]
      },
      "qs": [
       {
        "q": "Bisiklet paylaşım sistemi yaklaşık bir yıl önce başlatılmıştır.",
        "a": 0,
        "e": "Doğru: «ilk yılını geride bıraktı»."
       },
       {
        "q": "Sistemdeki bisikletlerin hepsi elektriklidir.",
        "a": 1,
        "e": "Yanlış: faqat uchdan biri elektrli."
       },
       {
        "q": "Bisiklet, alındığı istasyondan farklı bir istasyona bırakılabilir.",
        "a": 0,
        "e": "Doğru: istalgan boshqa stansiyaga."
       },
       {
        "q": "Öğrenciler bisikletleri indirimli kullanabilmektedir.",
        "a": 0,
        "e": "Doğru: talabalar va 65 yoshdan kattalarga 50% chegirma."
       },
       {
        "q": "Kullanıcıların çoğu bisikleti yalnızca hafta sonları gezmek için kullanmaktadır.",
        "a": 1,
        "e": "Yanlış: koʻpchilik ishga yoki oʻqishga borish uchun."
       },
       {
        "q": "Belediye gelecek ay hemen yeni istasyonlar kuracaktır.",
        "a": 1,
        "e": "Yanlış: avval mavjud stansiyalardan foydalanishni oʻrganadi."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
      "o": [
       "Toplu taşımanın eksiklikleri",
       "Onarmanın keyfini yeniden keşfetmek",
       "Mahallede başlayan bir paylaşım",
       "Organik gıdaların yüksek fiyatı",
       "Az eşyayla yaşamanın getirdiği özgürlük",
       "Evde enerji tasarrufu için teknoloji"
      ],
      "audio": {
       "cast": {
        "Selma": "f",
        "Emre": "m",
        "Ece": "f",
        "Can": "m"
       },
       "lines": [
        [
         "Selma",
         "Eskiden bir şey bozulduğunda hiç düşünmeden yenisini alırdım. Geçen yıl tost makinem bozulunca bir arkadaşım beni mahalledeki tamir kafeye götürdü. Gönüllü bir usta, makineyi benimle birlikte açtı ve yalnızca bir kablonun koptuğunu gösterdi. On dakikada tamir ettik. Şimdi her ay oraya gidiyorum; bir şeyi kendi ellerimle onarmanın verdiği mutluluğu hiçbir alışveriş vermiyor."
        ],
        [
         "Emre",
         "Üç yıl önce iş için küçük bir daireye taşınmak zorunda kaldım ve eşyalarımın yarısından fazlasını bağışladım. Başta çok zorlandım, ama zamanla fark ettim ki o eşyaların çoğunu yıllardır kullanmıyormuşum. Şimdi evi temizlemek on dakika sürüyor, para biriktirebiliyorum ve hafta sonlarımı alışveriş merkezlerinde değil, doğada geçiriyorum. Kendimi hiç bu kadar hafif hissetmemiştim."
        ],
        [
         "Ece",
         "Apartmanımızda herkesin evinde bir matkap vardı, ama hepsi yılda belki bir kez kullanılıyordu. Ben de komşulara bir mesaj grubu kurmayı önerdim. Artık matkaptan merdivene, çadırdan dikiş makinesine kadar her şeyi birbirimizden ödünç alıyoruz. En güzeli de yıllardır selamlaşmadığımız komşularla dost olmamız oldu."
        ],
        [
         "Can",
         "Kışın ısınma faturalarımız çok yüksek geliyordu. Geçen sonbahar evimize akıllı bir termostat taktırdık. Telefonla kontrol edebiliyorum; evde kimse yokken ısıyı otomatik olarak düşürüyor, biz eve dönmeden yarım saat önce de odaları ısıtıyor. Ayrıca prizlere taktığımız küçük cihazlar, hangi aletin ne kadar elektrik harcadığını gösteriyor. Bu kış faturamız neredeyse üçte bir azaldı."
        ]
       ]
      },
      "qs": [
       {
        "q": "1. konuşmacı (Selma)",
        "a": 1,
        "e": "Buzilgan tost pechini taʼmirlash kafesida tuzatib, taʼmirlash zavqini topgan: B."
       },
       {
        "q": "2. konuşmacı (Emre)",
        "a": 4,
        "e": "Buyumlarining yarmidan koʻpini tarqatib, oʻzini yengil his qiladi: E."
       },
       {
        "q": "3. konuşmacı (Ece)",
        "a": 2,
        "e": "Qoʻshnilar guruhi — parma, narvon, chodirni bir-biridan qarzga olishadi: C."
       },
       {
        "q": "4. konuşmacı (Can)",
        "a": 5,
        "e": "Aqlli termostat va rozetka qurilmalari hisobni kamaytirgan: F. Ortiqcha: A va D."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
      "map": {
       "w": 370,
       "h": 200,
       "gate": {
        "t": "Giriş",
        "x": 282,
        "y": 2,
        "w": 76,
        "h": 16
       },
       "paths": [
        [
         320,
         18,
         320,
         120
        ],
        [
         320,
         120,
         12,
         120
        ],
        [
         160,
         120,
         160,
         12
        ],
        [
         160,
         120,
         160,
         194
        ]
       ],
       "marks": [
        {
         "t": "Durak",
         "x": 346,
         "y": 118,
         "r": 13
        }
       ],
       "boxes": [
        {
         "l": "A",
         "x": 334,
         "y": 24,
         "w": 30,
         "h": 80
        },
        {
         "l": "B",
         "x": 236,
         "y": 24,
         "w": 70,
         "h": 82
        },
        {
         "l": "C",
         "x": 20,
         "y": 14,
         "w": 126,
         "h": 44
        },
        {
         "l": "D",
         "x": 20,
         "y": 66,
         "w": 126,
         "h": 40
        },
        {
         "l": "E",
         "x": 176,
         "y": 134,
         "w": 130,
         "h": 58
        },
        {
         "l": "F",
         "x": 20,
         "y": 134,
         "w": 126,
         "h": 58
        },
        {
         "l": "G",
         "x": 334,
         "y": 140,
         "w": 30,
         "h": 52
        },
        {
         "l": "H",
         "x": 176,
         "y": 24,
         "w": 48,
         "h": 82
        }
       ],
       "img": {
        "src": "img/mock/b10-kroki.jpg",
        "w": 1000,
        "h": 562,
        "alt": "Kroki: Giriş, Giriş Yolu, Durak, Ana Yol, Kuzey Sokağı, Güney Sokağı; A–H harfli binalar"
       }
      },
      "audio": {
       "cast": {
        "Selin Hanım": "f"
       },
       "lines": [
        [
         "Selin Hanım",
         "Yeşil Mahalle’ye hoş geldiniz! Şu anda kuzeydoğudaki girişteyiz. Buradan güneye doğru yürüyerek turumuza başlayacağız."
        ],
        [
         "Selin Hanım",
         "Güneye yürürken sağınızda gördüğünüz bina geri dönüşüm merkezi. Mahallede toplanan bütün atıklar burada ayrıştırılıyor."
        ],
        [
         "Selin Hanım",
         "Yol batıya döndüğünde, köşede solunuzda kalan geniş alan topluluk bahçesi. Mahalle sakinleri burada birlikte sebze yetiştiriyor."
        ],
        [
         "Selin Hanım",
         "Batıya devam edip kavşağa geldiğimizde kuzeye, yani sağa dönüyoruz. Döner dönmez sağınızdaki dar bina elektrikli araç şarj istasyonu."
        ],
        [
         "Selin Hanım",
         "Bu yolun sonuna kadar yürüyün; yolun bittiği yerde solunuzdaki bina enerji müzesi."
        ],
        [
         "Selin Hanım",
         "Son olarak kavşağa geri dönüp güneye devam edin. Döner dönmez sağınızdaki bina paylaşım kütüphanesi; burada kitapların yanında matkap ve merdiven gibi aletler de ödünç alınabiliyor."
        ]
       ]
      },
      "qs": [
       {
        "q": "Geri dönüşüm merkezi",
        "a": 1,
        "e": "Kirishdan janubga yurganda oʻngdagi (gʻarbdagi) bino: B. A — chapda."
       },
       {
        "q": "Topluluk bahçesi",
        "a": 4,
        "e": "Yoʻl gʻarbga burilganda burchakda chapdagi (janubdagi) maydon: E."
       },
       {
        "q": "Şarj istasyonu",
        "a": 7,
        "e": "Chorrahadan shimolga (oʻngga) burilganda darhol oʻngdagi tor bino: H."
       },
       {
        "q": "Enerji müzesi",
        "a": 2,
        "e": "Shu yoʻlning oxirida chapdagi (gʻarbdagi) bino: C. D — undan oldin."
       },
       {
        "q": "Paylaşım kütüphanesi",
        "a": 5,
        "e": "Chorrahadan janubga burilganda darhol oʻngdagi (gʻarbdagi) bino: F. Ortiqcha: A, D, G."
       }
      ]
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Güneş panellerinin maliyeti nasıl karşılanacaktır?",
        "o": [
         "Tamamı apartman sakinleri tarafından tek seferde",
         "Yarısı belediye tarafından, kalanı taksitle",
         "Tamamı bir enerji şirketi tarafından"
        ],
        "a": 1,
        "e": "«Belediye yarısını karşılıyor, kalanını da on iki ay taksitle ödeyeceğiz»: B.",
        "h": "1-suhbat · Uy-joy yigʻilishi",
        "audio": {
         "cast": {
          "Leyla": "f",
          "Burak": "m"
         },
         "lines": [
          [
           "Leyla",
           "Burak Bey, dünkü toplantıya gelemediniz; size alınan kararları anlatayım. Çatıya güneş panelleri kurulmasına oy çokluğuyla karar verdik."
          ],
          [
           "Burak",
           "Maliyeti ne kadar olacak? Açıkçası bu aralar bütçem biraz sıkışık."
          ],
          [
           "Leyla",
           "Merak etmeyin. Belediye yarısını karşılıyor, kalanını da on iki ay taksitle ödeyeceğiz. Hesaplarımıza göre ortak alanların elektrik faturası neredeyse sıfırlanacak; yani paneller kendini dört yılda amorti edecek."
          ],
          [
           "Burak",
           "Güzel haber. Peki bodrumdaki o eski kazan ne olacak?"
          ],
          [
           "Leyla",
           "Onu da konuştuk. Kazanı değiştirmek yerine önce binanın dış cephesine yalıtım yapılmasına karar verdik; çünkü ısının büyük kısmı duvarlardan kaçıyor."
          ],
          [
           "Burak",
           "Mantıklı. Bir önerim var: bahçeye bisiklet park yeri de yapılabilir mi? Artık işe bisikletle gidiyorum."
          ],
          [
           "Leyla",
           "Çok iyi fikir. Bir sonraki toplantıda gündeme alalım."
          ]
         ]
        }
       },
       {
        "q": "Yönetim, kazanı değiştirmek yerine neye karar vermiştir?",
        "o": [
         "Yeni bir doğal gaz hattı çekilmesine",
         "Bisiklet park yeri yapılmasına",
         "Dış cepheye yalıtım yapılmasına"
        ],
        "a": 2,
        "e": "«Önce binanın dış cephesine yalıtım yapılmasına karar verdik»: C. B — Burakning taklifi, hali qaror emas."
       },
       {
        "q": "Oya’nın sözünü ettiği uygulama ne işe yaramaktadır?",
        "o": [
         "Satılamayan yiyeceklerin gün sonunda ucuza satılmasını sağlar.",
         "Evdeki yiyeceklerin son kullanma tarihini her sabah hatırlatır.",
         "Evdeki malzemelere göre yemek tarifleri önerir."
        ],
        "a": 0,
        "e": "«Gün sonunda satamadıkları yiyecekleri yarı fiyatına bu uygulamadan satıyormuş»: A.",
        "h": "2-suhbat · Oziq-ovqat isrofi",
        "audio": {
         "cast": {
          "Oya": "f",
          "Cem": "m"
         },
         "lines": [
          [
           "Oya",
           "Cem, bu ekmekleri yine mi atıyorsun? Geçen hafta da yarım tencere yemek çöpe gitti."
          ],
          [
           "Cem",
           "Ne yapayım, bozulmuşlar. Ama haklısın, hep ihtiyacımızdan fazlasını alıyoruz."
          ],
          [
           "Oya",
           "Bir arkadaşım bir uygulamadan bahsetti. Fırınlar ve restoranlar gün sonunda satamadıkları yiyecekleri yarı fiyatına bu uygulamadan satıyormuş."
          ],
          [
           "Cem",
           "Güzel fikir, ama asıl sorun bizim alışkanlıklarımız. Markete aç karnına gidip ne görürsek alıyoruz; plan diye bir şey yok."
          ],
          [
           "Oya",
           "O zaman şöyle yapalım: haftalık bir yemek planı hazırlayıp markete listeyle gidelim. Artan yemekleri de dondurucuya koyarız."
          ],
          [
           "Cem",
           "Anlaştık. Ekmekleri de dilimleyip dondururuz, her sabah ihtiyacımız kadarını çıkarırız."
          ]
         ]
        }
       },
       {
        "q": "Cem’e göre asıl sorun nedir?",
        "o": [
         "Fırınlardaki ekmeklerin her geçen gün pahalanması",
         "Dondurucularının çok küçük olması",
         "Plansız ve gereğinden fazla alışveriş yapmaları"
        ],
        "a": 2,
        "e": "«Asıl sorun bizim alışkanlıklarımız… plan diye bir şey yok»: C."
       },
       {
        "q": "Kaan Bey’e göre akıllı şehir nedir?",
        "o": [
         "Her sokağında ve meydanında kamera bulunan şehir",
         "Verileri kullanarak halkın hayatını kolaylaştıran şehir",
         "En yeni teknolojilere en çok parayı harcayan şehir"
        ],
        "a": 1,
        "e": "«Verileri kullanarak yaşayanların hayatını kolaylaştıran şehirdir»: B.",
        "h": "3-suhbat · Aqlli shahar nima?",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Kaan": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Kaan Bey, «akıllı şehir» deyince çoğumuzun aklına sensörler ve kameralar geliyor. Sizce akıllı şehir tam olarak nedir?"
          ],
          [
           "Kaan",
           "Bence teknoloji yalnızca bir araç. Akıllı şehir, verileri kullanarak yaşayanların hayatını kolaylaştıran şehirdir. Örneğin trafik ışıkları kavşaktaki araç yoğunluğuna göre kendini ayarladığında hem bekleme süresi hem de hava kirliliği azalıyor."
          ],
          [
           "Sunucu",
           "Peki bu kadar veri toplanması mahremiyet açısından endişe verici değil mi?"
          ],
          [
           "Kaan",
           "Kesinlikle haklı bir endişe. Bu yüzden verilerin kişiyi tanımlamayacak şekilde, yani anonim olarak toplanması ve vatandaşların neyin, neden toplandığını bilmesi gerekiyor."
          ],
          [
           "Sunucu",
           "Sizce şehirler en çok neye yatırım yapmalı?"
          ],
          [
           "Kaan",
           "Pahalı teknolojilerden önce iyi bir toplu taşımaya, güvenli bisiklet yollarına ve yürünebilir mahallelere. Bana göre gerçekten akıllı bir şehir, insanların arabaya ihtiyaç duymadığı şehirdir."
          ]
         ]
        }
       },
       {
        "q": "Kaan Bey’e göre şehirler öncelikle neye yatırım yapmalıdır?",
        "o": [
         "Toplu taşıma, bisiklet yolu ve yürünebilir mahallelere",
         "Daha geniş otoyollara ve büyük katlı otoparklara",
         "Yeni sensörlere, kameralara ve akıllı trafik ekranlarına"
        ],
        "a": 0,
        "e": "«Pahalı teknolojilerden önce iyi bir toplu taşımaya, güvenli bisiklet yollarına ve yürünebilir mahallelere»: A."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "audio": {
       "cast": {
        "Selin Hanım": "f"
       },
       "lines": [
        [
         "Selin Hanım",
         "Bugün ekonomimizin dayandığı temel modeli sorgulayacağız: al, üret, kullan ve at."
        ],
        [
         "Selin Hanım",
         "Sanayi devriminden bu yana ekonomi doğrusal bir çizgide işliyor. Doğadan hammadde alıyor, ürünler üretiyor, onları kısa bir süre kullanıyor ve sonra atıyoruz. Bu model, kaynakların sınırsız olduğu varsayımına dayanıyordu."
        ],
        [
         "Selin Hanım",
         "Oysa dünya nüfusu sekiz milyarı aşmışken bu varsayımın geçersiz olduğu açık. Döngüsel ekonomi tam da bu noktada farklı bir yol öneriyor: atık kavramını daha tasarım aşamasında ortadan kaldırmak."
        ],
        [
         "Selin Hanım",
         "Bu yaklaşımda ürünler en baştan onarılabilir, parçalarına ayrılabilir ve yeniden kullanılabilir biçimde tasarlanır. Örneğin bazı telefon üreticileri, bataryası ve ekranı kullanıcı tarafından kolayca değiştirilebilen modeller geliştiriyor."
        ],
        [
         "Selin Hanım",
         "Burada sık yapılan bir yanılgıya dikkat çekmek isterim: döngüsel ekonomi, geri dönüşümle aynı şey değildir. Geri dönüşüm, zincirin en sonunda yer alan ve çoğu zaman enerji kaybına yol açan son çaredir. Asıl hedef, ürünlerin ömrünü uzatmak ve onları olabildiğince uzun süre kullanımda tutmaktır."
        ],
        [
         "Selin Hanım",
         "Yeni iş modelleri de bu dönüşümü destekliyor. Bazı şirketler artık ürünü satmak yerine hizmet olarak kiralıyor; örneğin bir binaya lamba değil, ışık satıyorlar. Böylece ürünü dayanıklı yapmak şirketin kendi çıkarına oluyor."
        ],
        [
         "Selin Hanım",
         "Elbette bu geçiş kolay değil. Onarım hakkını güvence altına alan yasalar, ikinci el ürünlere duyulan güvenin artması ve tüketici alışkanlıklarının değişmesi gerekiyor."
        ],
        [
         "Selin Hanım",
         "Son olarak şunu vurgulamak isterim: döngüsel ekonomi bir fedakârlık değil, kaynakları daha akıllıca kullanmanın bir yoludur."
        ]
       ]
      },
      "qs": [
       {
        "q": "Konuşmacıya göre doğrusal ekonomi modeli hangi varsayıma dayanıyordu?",
        "o": [
         "Nüfusun azalacağı",
         "Ürünlerin her zaman onarılabileceği",
         "Kaynakların sınırsız olduğu"
        ],
        "a": 2,
        "e": "«Kaynakların sınırsız olduğu varsayımına dayanıyordu»: C."
       },
       {
        "q": "Döngüsel ekonominin temel önerisi nedir?",
        "o": [
         "Daha fazla fabrika ve geri dönüşüm tesisi kurmak",
         "Atık kavramını tasarım aşamasında ortadan kaldırmak",
         "Kullanılan bütün ürünleri geri dönüştürmek"
        ],
        "a": 1,
        "e": "«Atık kavramını daha tasarım aşamasında ortadan kaldırmak»: B. C — maʼruzachi buni asosiy maqsad emas deydi."
       },
       {
        "q": "Telefon üreticileri örneği neyi göstermektedir?",
        "o": [
         "Ürünlerin onarılabilir biçimde tasarlanabileceğini",
         "Telefonların her yıl giderek daha da ucuzladığını",
         "Bataryaların çevreye hiçbir zarar vermediğini"
        ],
        "a": 0,
        "e": "Batareya va ekranni foydalanuvchi oʻzi almashtira oladi: A."
       },
       {
        "q": "Konuşmacı geri dönüşümü nasıl tanımlamaktadır?",
        "o": [
         "Döngüsel ekonominin asıl hedefi",
         "Enerji tasarrufu sağlayan en iyi yöntem",
         "Zincirin sonunda yer alan son çare"
        ],
        "a": 2,
        "e": "«Zincirin en sonunda yer alan… son çaredir»: C."
       },
       {
        "q": "«Lamba değil, ışık satmak» örneğinde şirket için ne değişmektedir?",
        "o": [
         "Ürünü daha sık yenilemek kârlı hâle gelir.",
         "Ürünü dayanıklı yapmak şirketin kendi çıkarına olur.",
         "Şirket lamba yerine elektrik üretmeye başlar."
        ],
        "a": 1,
        "e": "«Ürünü dayanıklı yapmak şirketin kendi çıkarına oluyor»: B."
       },
       {
        "q": "Konuşmacıya göre bu geçişin önündeki zorluklardan biri hangisidir?",
        "o": [
         "Onarım hakkını güvence altına alan yasalara ihtiyaç duyulması",
         "Gereken teknolojinin henüz hiçbir ülkede yeterince gelişmemiş olması",
         "Şirketlerin bu yeni modelle hiç ilgilenmemesi"
        ],
        "a": 0,
        "e": "«Onarım hakkını güvence altına alan yasalar… gerekiyor»: A."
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
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
      "title": "Kent Bostanları",
      "text": "Büyük şehirlerde yaşayanların çoğu, yediği sebzenin nerede ve nasıl yetiştiğini bilmiyor. Son yıllarda (1) ___ kent bostanları, bu kopukluğu gidermeyi amaçlıyor. Boş arsalar, okul bahçeleri hatta apartman çatıları, mahalle sakinlerinin birlikte sebze yetiştirdiği yeşil alanlara dönüşüyor.\n\nKent bostanlarının yararları yalnızca taze sebzeyle (2) ___. Uzmanlara göre toprakla uğraşmak stresi azaltıyor ve ruh sağlığını olumlu yönde etkiliyor. Çocuklar ise bir tohumun nasıl filizlendiğini kendi gözleriyle görerek doğayı daha iyi (3) ___.\n\nBostanlar, mahalle sakinlerini bir araya getiren birer buluşma noktası da oluyor. Yıllardır aynı apartmanda oturup birbirini tanımayan komşular, burada tecrübelerini (4) ___ ve ürünlerini paylaşıyor.\n\nBununla birlikte bostan kurmak her zaman kolay değil. Şehir toprağı bazen ağır metallerle (5) ___ olabiliyor; bu yüzden ekim yapmadan önce toprağın test edilmesi gerekiyor. Ayrıca bostanların uzun ömürlü olması, gönüllülerin düzenli olarak (6) ___ bağlı.",
      "o": [
       "yaygınlaşan",
       "aktarıyor",
       "çalışmasına",
       "tanıyor",
       "pahalı",
       "kuraklık",
       "sınırlı değil",
       "kirlenmiş"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 0,
        "e": "«Son yıllarda yaygınlaşan kent bostanları» — soʻnggi yillarda keng tarqalgan shahar polizlari."
       },
       {
        "q": "2. boşluk",
        "a": 6,
        "e": "«Yalnızca taze sebzeyle sınırlı değil» — faqat yangi sabzavot bilan cheklanmaydi."
       },
       {
        "q": "3. boşluk",
        "a": 3,
        "e": "«Doğayı daha iyi tanıyor» — tabiatni yaxshiroq taniydi."
       },
       {
        "q": "4. boşluk",
        "a": 1,
        "e": "«Tecrübelerini aktarıyor» — tajribasini oʻrtoqlashadi."
       },
       {
        "q": "5. boşluk",
        "a": 7,
        "e": "«Ağır metallerle kirlenmiş olabiliyor» — ogʻir metallar bilan ifloslangan boʻlishi mumkin."
       },
       {
        "q": "6. boşluk",
        "a": 2,
        "e": "«Gönüllülerin düzenli olarak çalışmasına bağlı» — koʻngillilarning muntazam ishlashiga bogʻliq. Ortiqcha: «pahalı», «kuraklık»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
      "o": [
       "Eski kıyafetlerimi atmak istemiyorum; onları başka kıyafetlerle değiştirebileceğim bir yer arıyorum.",
       "Bozulan elektrikli süpürgemi yenisini almadan önce tamir ettirmek istiyorum.",
       "Evime ısı yalıtımı yaptırıp kış aylarındaki doğal gaz faturamı düşürmek istiyorum.",
       "Şehir dışında, doğanın içinde bir ev satın almak istiyorum.",
       "Balkonumda kendi sebzelerimi yetiştirmek istiyorum, ama nereden başlayacağımı bilmiyorum.",
       "Mutfak atıklarımı çöpe atmak yerine gübreye dönüştürmek istiyorum.",
       "İşe her gün arabayla gidiyorum; aynı güzergâhı kullanan biriyle yolculuğu paylaşmak istiyorum.",
       "Çocuğumun okulunda çevre bilinci üzerine bir etkinlik düzenlemek için konuşmacı arıyorum.",
       "Kullanmadığım eski telefonumu satmak istiyorum.",
       "Hafta sonu ailemle birlikte sahildeki çöpleri toplamak gibi gönüllü bir işe katılmak istiyoruz."
      ],
      "qs": [
       {
        "q": "YOL ARKADAŞI — Aynı yöne giden sürücü ve yolcuları buluşturuyoruz. Yakıt masrafını paylaşın, trafiği azaltın. Uygulamamızı hemen indirin.",
        "a": 6,
        "e": "Bir yoʻnalishdagi haydovchi va yoʻlovchilarni topishtiradi — har kuni mashinada ishga boradigan odam: G."
       },
       {
        "q": "TAKAS PAZARI — Her ayın son pazarı belediye meydanında. Giymediğiniz kıyafetleri getirin, beğendiklerinizle değiştirin. Para geçmez!",
        "a": 0,
        "e": "Kiyimlarni almashish bozori: A."
       },
       {
        "q": "MAVİ KIYI GÖNÜLLÜLERİ — Bu cumartesi sabah dokuzda sahil temizliğindeyiz. Eldiven ve torbalar bizden; her yaştan gönüllüye kapımız açık.",
        "a": 9,
        "e": "Sohilni tozalash, har yoshdagi koʻngillilar — oila bilan: J."
       },
       {
        "q": "SAKSIDA SEBZE KURSU — Küçük alanlarda domates, biber ve yeşillik yetiştirmenin püf noktaları. Tohum ve toprak hediyeli, iki haftalık akşam kursu.",
        "a": 4,
        "e": "Kichik joyda sabzavot oʻstirish — balkonda: E."
       },
       {
        "q": "ENERJİ DOSTU EVLER — Dış cephe ve çatı yalıtımında uzman ekip. Ücretsiz keşif; ısınma giderlerinizi yüzde kırka kadar azaltın.",
        "a": 2,
        "e": "Tashqi devor va tom izolyatsiyasi: C."
       },
       {
        "q": "YEŞİL ELÇİLER — Okullara ve derneklere ücretsiz çevre semineri veriyoruz. Geri dönüşüm, su tasarrufu ve iklim değişikliği konularında eğlenceli sunumlar.",
        "a": 7,
        "e": "Maktablarga bepul ekologik seminar: H."
       },
       {
        "q": "TAMİR KAFE — Her perşembe akşamı gönüllü ustalarımızla bozuk ev aletlerinizi birlikte onarıyoruz. Çayımız da bizden!",
        "a": 1,
        "e": "Buzilgan uy jihozlarini taʼmirlash — changyutgich: B."
       },
       {
        "q": "KOMPOST ATÖLYESİ — Sebze ve meyve kabuklarından evde kompost yapmayı öğrenin. Katılımcılara küçük bir kompost kutusu hediye.",
        "a": 5,
        "e": "Oshxona chiqindisidan oʻgʻit: F. Ortiqcha: D (shahar tashqarisidagi uy) va I (eski telefon)."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
      "title": "Geleceğin Şehirleri",
      "o": [
       "Yağmur Suyunu Toplayan Binalar",
       "Şehirlerin Isı Adaları",
       "Arabasız Sokakların Dönüşümü",
       "Gece Işıklarının Görünmez Zararı",
       "Atık Isıyla Isınan Mahalleler",
       "Akıllı Sayaçlarla Bilinçli Tüketim",
       "Gökdelenlerin Mimari Tarihi",
       "Kırsaldan Kente Göçün Nedenleri"
      ],
      "qs": [
       {
        "q": "Bazı Avrupa şehirleri merkezdeki sokakları araç trafiğine kapatma kararı aldığında esnaf büyük bir tepki gösterdi; müşterilerinin azalacağından korkuyorlardı. Oysa birkaç yıl içinde tam tersi oldu. Yayaların rahatça dolaşabildiği bu sokaklarda kafeler ve dükkânlar daha çok ziyaretçi ağırlamaya başladı, gürültü ve hava kirliliği azaldı. Bugün bu sokaklar şehrin en canlı yerleri arasında.",
        "a": 2,
        "e": "Mashinalar uchun yopilgan koʻchalar jonlandi: C.",
        "h": "I. paragraf"
       },
       {
        "q": "Kurak bölgelerdeki bazı yeni binalar, çatılarına düşen yağmur suyunu depolarda biriktiriyor. Bu su, bahçe sulamasında ve tuvaletlerde kullanılarak şebeke suyuna olan ihtiyacı önemli ölçüde azaltıyor. Ani sağanaklarda ise sokakları su basmasının önüne geçiyor.",
        "a": 0,
        "e": "Tomga tushgan yomgʻir suvi yigʻiladi: A.",
        "h": "II. paragraf"
       },
       {
        "q": "Fabrikalar ve veri merkezleri çalışırken büyük miktarda ısı üretir ve bu ısı genellikle havaya verilerek boşa harcanır. İskandinav ülkelerindeki bazı şehirler ise bu atık ısıyı borularla evlere taşıyarak binlerce haneyi ısıtıyor. Böylece hem enerji tasarrufu sağlanıyor hem de karbon salımı azalıyor.",
        "a": 4,
        "e": "Zavod va serverlarning ortiqcha issiqligi uylarni isitadi: E.",
        "h": "III. paragraf"
       },
       {
        "q": "Yaz aylarında şehir merkezleri, çevredeki kırsal alanlardan birkaç derece daha sıcak olabiliyor. Bunun başlıca nedeni, güneş ışığını emip geceleri yeniden yayan beton ve asfalt yüzeyler. Uzmanlar, daha fazla ağaç dikilmesini, çatıların açık renge boyanmasını ve yeşil çatıların yaygınlaştırılmasını öneriyor.",
        "a": 1,
        "e": "Shahar markazi qishloqdan bir necha daraja issiqroq: B.",
        "h": "IV. paragraf"
       },
       {
        "q": "Eskiden elektrik ve su tüketimimizi ancak ay sonunda gelen faturayla öğrenebiliyorduk. Akıllı sayaçlar ise tüketimi anlık olarak telefonumuza gönderiyor. Hangi cihazın ne kadar enerji harcadığını gören aileler, araştırmalara göre tüketimlerini kendiliğinden yüzde on civarında azaltıyor.",
        "a": 5,
        "e": "Aqlli hisoblagichlar isteʼmolni darhol koʻrsatadi: F.",
        "h": "V. paragraf"
       },
       {
        "q": "Geceleri ışıl ışıl aydınlatılan şehirler göz alıcı görünse de aşırı ışık, doğadaki pek çok canlının yaşamını olumsuz etkiliyor. Göçmen kuşlar yönlerini şaşırıyor, deniz kaplumbağası yavruları denize değil, şehrin ışıklarına doğru yürüyor. İnsanlarda ise uyku düzeni bozuluyor. Bu nedenle bazı şehirler sokak lambalarını aşağıya doğru yönlendiriyor ve gece yarısından sonra ışıkları kısıyor.",
        "a": 3,
        "e": "Tungi yorugʻlik qushlar, toshbaqalar va odamlarga zarar: D. Ortiqcha: G va H.",
        "h": "VI. paragraf"
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "B2",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "Hızlı Modanın Gerçek Bedeli",
      "text": "Bir zamanlar giyim mağazaları yılda iki koleksiyon çıkarırdı: biri yaz, biri kış için. Bugün ise bazı büyük markalar her hafta yeni ürünler sunuyor. «Hızlı moda» adı verilen bu model, son moda kıyafetleri çok düşük fiyatlarla satarak tüketicileri sık sık alışveriş yapmaya teşvik ediyor. Araştırmalara göre bugün bir kişi, yirmi yıl öncesine göre yaklaşık iki kat fazla giysi satın alıyor; ama her birini neredeyse yarı yarıya daha kısa süre giyiyor.\n\nBu modelin çevresel bedeli oldukça ağır. Tek bir pamuklu tişörtün üretimi için binlerce litre su gerekiyor. Kumaşların boyanması sırasında kullanılan kimyasallar ise pek çok ülkede doğrudan nehirlere karışıyor. Sentetik kumaşlar yıkandıkça suya minik plastik lifler bırakıyor ve bu lifler sonunda okyanuslara ulaşıyor. Üstelik satılan giysilerin önemli bir bölümü birkaç yıl içinde çöp sahalarına gidiyor.\n\nHızlı modanın insani boyutu da göz ardı edilmemeli. Düşük fiyatların arkasında, çoğu zaman uzun saatler boyunca düşük ücretlerle ve güvencesiz koşullarda çalışan işçiler bulunuyor.\n\nSon yıllarda bu duruma tepki olarak «yavaş moda» anlayışı yaygınlaşıyor. Bu anlayışı benimseyenler daha az ama daha kaliteli giysi almayı, eskiyen kıyafetlerini onarmayı ve ikinci el ürünleri tercih etmeyi öneriyor. Uzmanlara göre en sürdürülebilir giysi, zaten dolabımızda bulunan giysidir.",
      "qs": [
       {
        "q": "Metne göre hızlı moda modelinin temel özelliği nedir?",
        "o": [
         "Yılda yalnızca iki koleksiyon çıkarması",
         "Yalnızca kaliteli kumaşlar kullanması",
         "Ürünlerini yalnızca internetten satması",
         "Sık sık yeni ürünleri düşük fiyatlarla sunması"
        ],
        "a": 3,
        "e": "Har hafta yangi mahsulot, juda past narx: D."
       },
       {
        "q": "Araştırmalara göre bugün insanlar giysilerini nasıl kullanmaktadır?",
        "o": [
         "Daha az giysi alıp daha uzun süre giyiyorlar.",
         "Giysilerini atmak yerine genellikle onarıp giyiyorlar.",
         "Daha çok giysi alıp her birini daha kısa süre giyiyorlar.",
         "Çoğunlukla yalnızca ikinci el giysi satın alıyorlar."
        ],
        "a": 2,
        "e": "«İki kat fazla giysi satın alıyor; ama her birini neredeyse yarı yarıya daha kısa süre giyiyor»: C."
       },
       {
        "q": "Aşağıdakilerden hangisi metinde hızlı modanın çevresel zararları arasında sayılmamıştır?",
        "o": [
         "Mağazaların çok fazla elektrik tüketmesi",
         "Pamuk üretiminde çok su harcanması",
         "Boya kimyasallarının nehirlere karışması",
         "Sentetik liflerin okyanuslara ulaşması"
        ],
        "a": 0,
        "e": "Doʻkonlarning elektr sarfi haqida gap yoʻq: A."
       },
       {
        "q": "Uzmanlara göre en sürdürülebilir giysi hangisidir?",
        "o": [
         "Organik pamuktan yapılmış yeni bir giysi",
         "İkinci el mağazasından alınan bir giysi",
         "Geri dönüştürülmüş kumaştan üretilen bir giysi",
         "Hâlihazırda dolabımızda bulunan bir giysi"
        ],
        "a": 3,
        "e": "«En sürdürülebilir giysi, zaten dolabımızda bulunan giysidir»: D."
       },
       {
        "q": "Giyim mağazaları eskiden de her hafta yeni ürünler sunardı.",
        "a": 1,
        "e": "Yanlış: avval yiliga ikki kolleksiya."
       },
       {
        "q": "Tek bir pamuklu tişörtün üretimi için büyük miktarda su kullanılmaktadır.",
        "a": 0,
        "e": "Doğru: minglab litr suv."
       },
       {
        "q": "Hızlı moda ürünlerinin çoğu Asya ülkelerinde üretilmektedir.",
        "a": 2,
        "e": "Verilmemiş: qayerda ishlab chiqarilishi aytilmagan."
       },
       {
        "q": "Düşük fiyatlı giysilerin üretiminde çalışanların koşulları çoğu zaman ağırdır.",
        "a": 0,
        "e": "Doğru: uzoq soatlar, past maosh, kafolatsiz sharoit."
       },
       {
        "q": "Yavaş moda anlayışı, daha çok sayıda ama daha ucuz giysi almayı önerir.",
        "a": 1,
        "e": "Yanlış: kamroq, lekin sifatliroq kiyim."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
      "title": "Yeşil Şehir, Adil Şehir",
      "text": "A) Dünya nüfusunun yarısından fazlası bugün şehirlerde yaşıyor ve bu oranın yüzyılın ortasına kadar üçte ikiye ulaşması bekleniyor. Küresel enerji tüketiminin ve karbon salımının büyük bölümünden sorumlu olan şehirler, iklim krizinin hem başlıca nedeni hem de çözümün anahtarı konumunda.\n\nB) Bu nedenle pek çok şehir yönetimi iddialı yeşil dönüşüm planları açıklıyor: geniş parklar, bisiklet yolları, enerji verimli binalar. Ne var ki bu projeler beklenmedik bir yan etkiye yol açabiliyor. Yeşillendirilen mahallelerde konut fiyatları ve kiralar hızla yükseliyor; o mahallenin eski, çoğu zaman dar gelirli sakinleri başka semtlere taşınmak zorunda kalıyor. Araştırmacılar bu olguya «yeşil soylulaştırma» adını veriyor.\n\nC) Ortaya çıkan tablo ironik: çevre kirliliğinden ve sıcak hava dalgalarından en çok etkilenen kesimler, iyileştirme yapıldığında o iyileştirmeden en az yararlanabilenler oluyor. Sürdürülebilirlik, yalnızca çevreyi değil adaleti de gözeten bir anlayışla ele alınmadığında, var olan eşitsizlikleri derinleştirebilir.\n\nD) Bazı şehirler bu sorunu aşmak için farklı yollar deniyor. Yeşil alanları tek bir gösterişli park yerine, şehrin dört bir yanına dağılmış küçük cep parkları biçiminde planlıyorlar. Kira artışlarını sınırlayan düzenlemelerle ve belediyeye ait uygun fiyatlı konutlarla eski sakinlerin mahallelerinde kalmasını sağlamaya çalışıyorlar.\n\nE) Uzmanlar, en kalıcı çözümün planlamaya mahalle sakinlerinin baştan katılması olduğunu vurguluyor. Yukarıdan dayatılan projeler yerine, ihtiyaçları en iyi bilen insanların söz sahibi olduğu süreçler hem daha adil hem de daha uzun ömürlü sonuçlar doğuruyor. Kısacası geleceğin şehri yalnızca yeşil değil, herkes için yaşanabilir olmalı.",
      "qs": [
       {
        "q": "A paragrafına göre şehirler neden iklim krizinde kilit bir konumdadır?",
        "o": [
         "Nüfusun hızla azalmakta olduğu ve göç veren yerler oldukları için",
         "Salımın büyük kısmından sorumlu olup çözümün de anahtarı oldukları için",
         "Kırsal alanlara göre daha serin ve daha az kirli oldukları için",
         "Ülkedeki yeşil alanların en çok bulunduğu yerler oldukları için"
        ],
        "a": 1,
        "e": "«İklim krizinin hem başlıca nedeni hem de çözümün anahtarı»: B."
       },
       {
        "q": "«Yeşil soylulaştırma» nedir?",
        "o": [
         "Şehirlerdeki parkların ve yeşil alanların özel şirketlere satılması",
         "Yalnızca zengin mahallelerin daha çok ve daha sık ağaçlandırılması",
         "Bisiklet yollarının yalnızca şehir merkezinde ve turistik yerlerde yapılması",
         "Yeşillenen mahallede kiralar artınca eski sakinlerin taşınmak zorunda kalması"
        ],
        "a": 3,
        "e": "Yashillashtirilgan mahallada ijara oshib, eski aholi koʻchib ketishga majbur boʻladi: D."
       },
       {
        "q": "Yazara göre geleceğin şehri nasıl olmalıdır?",
        "o": [
         "Yalnızca yeşil değil, herkes için yaşanabilir",
         "Mümkün olduğunca büyük parklara ve ormanlara sahip",
         "Tamamen arabasız ve yalnızca yaya yollu",
         "Yalnızca yeni ve yüksek binalardan oluşan"
        ],
        "a": 0,
        "e": "«Yalnızca yeşil değil, herkes için yaşanabilir olmalı»: A."
       },
       {
        "q": "Kirlilikten en çok zarar görenler, iyileştirmelerden en az yararlananlar olabilmektedir.",
        "a": 2,
        "e": "C xatbosh — kinoyali manzara."
       },
       {
        "q": "Şehirler, dünyadaki karbon salımının büyük kısmından sorumludur.",
        "a": 0,
        "e": "A xatbosh — shaharlar va karbon chiqindisi."
       },
       {
        "q": "Kararların mahalle sakinleriyle birlikte alınması daha adil ve kalıcı sonuçlar doğurur.",
        "a": 4,
        "e": "E xatbosh. Ortiqcha: B va D."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Belediyeden bir e-posta aldınız:\n\n«Sayın Mahalle Sakinimiz,\n\nGeçen ay mahallenizde ‘Akıllı Atık’ uygulamasını başlattık. Sokaklara doluluk oranını ölçen akıllı konteynerler yerleştirildi; atıklar artık yalnızca konteynerler dolduğunda toplanıyor. Ayrıca geri dönüşüm için ayrı kutular kondu.\n\nBazı sakinlerimiz konteynerlerin evlerine uzak olduğunu, bazıları da geri dönüşüm kutularının nasıl kullanılacağını bilmediğini bildirdi. Siz bu değişikliği nasıl buldunuz? Hangi yönlerini beğendiniz, neleri geliştirmemizi istersiniz?\n\nSaygılarımızla,\nBelediye Temizlik İşleri Müdürlüğü»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Doʻstga xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Boshqa shahardagi doʻstingiz Ezgi’ga xat yozing: mahalladagi yangilik haqida — nima oʻzgardi, sizga yoqdimi.",
      "tr": "Başka bir şehirde yaşayan arkadaşınız Ezgi’ye bir mektup yazınız. Mahallenizdeki bu yeniliği anlatınız: neler değişti, beğendiniz mi, beğenmediniz mi?",
      "m": "Selam Ezgi! Mahallemizde yeni bir uygulama başladı. Sokaklara akıllı çöp konteynerleri kondu; çöpler artık yalnızca konteynerler dolunca toplanıyor. Geri dönüşüm kutuları da var. Bu çok hoşuma gitti, sokaklar daha temiz. Ama en yakın konteyner evimize biraz uzak. Senin şehrinde de böyle bir şey var mı? Görüşmek üzere!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|ezgi"
       ],
       [
        "Nima oʻzgardi",
        "konteyner|geri dönüşüm|çöp|uygulama|kutu"
       ],
       [
        "Fikringiz",
        "beğendim|hoşuma gitti|güzel|temiz|memnun|ama|maalesef|uzak"
       ],
       [
        "Savol",
        "var mı|sen|senin"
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
      "d": "Hokimiyatning tozalik boʻlimiga rasmiy xat yozing: yangi tizimning yoqqan tomonlarini, duch kelgan muammolarni aytib, takliflar bering.",
      "tr": "Belediye Temizlik İşleri Müdürlüğüne bir mektup yazınız. Yeni uygulamanın beğendiğiniz yönlerini ve yaşadığınız sorunları anlatınız; uygulamanın nasıl geliştirilebileceğine dair önerilerde bulununuz.",
      "m": "Sayın Belediye Temizlik İşleri Müdürlüğü,\n\nE-postanız için teşekkür ederim. Mahallemizde başlatılan ‘Akıllı Atık’ uygulamasıyla ilgili görüşlerimi paylaşmak istiyorum.\n\nÖncelikle uygulamanın genel olarak başarılı olduğunu düşünüyorum. Konteynerler artık taşmadığı için sokaklarımız çok daha temiz ve kötü koku sorunu büyük ölçüde ortadan kalktı. Çöp kamyonlarının daha az gelmesi de gürültüyü azalttı.\n\nNe yazık ki bazı sorunlar da var. Bizim sokağımızdaki konteyner kaldırıldı ve en yakını şimdi yaklaşık üç yüz metre uzakta. Bu durum özellikle yaşlı komşularımız için büyük bir zorluk. Ayrıca geri dönüşüm kutularının üzerinde hangi atığın nereye atılacağını gösteren bir açıklama bulunmuyor; bu yüzden pek çok kişi atıkları yanlış kutuya atıyor.\n\nBu nedenle konteyner sayısının artırılmasını ve kutuların üzerine resimli açıklamalar konmasını öneriyorum. Mahallede kısa bir bilgilendirme toplantısı da düzenlenebilir.\n\nİlginiz için şimdiden teşekkür ederim.\n\nSaygılarımla,\nCan Yıldız",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|müdürlüğü"
       ],
       [
        "Yoqqan tomonlar",
        "başarılı|temiz|memnun|azalttı|olumlu|beğendim"
       ],
       [
        "Muammolar",
        "ne yazık ki|maalesef|sorun|uzak|zorluk|yanlış"
       ],
       [
        "Takliflar",
        "öner|rica|olmalı|gerek|artırılmasını|düzenlenebilir"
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
      "d": "Forumga post yozing: «Shahar markazlarida shaxsiy avtomobildan foydalanish taqiqlanishi kerakmi?» Fikringizni dalil va misollar bilan asoslang.",
      "tr": "Şehir hayatını ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Şehir merkezlerinde özel araç kullanımı yasaklanmalı mı?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Şehir merkezi kimin için?\n\nMerhaba arkadaşlar! Her gün şehir merkezinde çalışan biri olarak bu konudaki düşüncelerimi paylaşmak istiyorum.\n\nBence şehir merkezlerinde özel araç kullanımı büyük ölçüde sınırlandırılmalı. Çünkü merkezdeki trafik hem zamanımızı hem de sağlığımızı tüketiyor. Örneğin benim işe gitmem arabayla kırk dakika sürüyordu, metroyla ise yalnızca on beş dakika sürüyor. Ayrıca egzoz gazları hava kirliliğinin en önemli nedenlerinden biri; bu kirlilik özellikle çocukların ve yaşlıların sağlığını tehdit ediyor. Arabasız sokaklar, yayalar ve bisikletliler için çok daha güvenli. Avrupa’daki bazı şehirlerde arabaya kapatılan sokaklarda dükkânların daha çok müşteri kazandığı da biliniyor.\n\nÖte yandan tam bir yasağın bazı insanları zor durumda bırakacağını da kabul etmeliyiz. Engelli bireyler, yaşlılar ve küçük çocuklu aileler için araba bazen bir lüks değil, bir ihtiyaç. Merkezde dükkânı olan esnafın da mallarını taşıyabilmesi gerekiyor. Üstelik toplu taşıması yetersiz olan bir şehirde yasak, insanları işe gitmekte zorlanır hâle getirebilir.\n\nSonuç olarak, yasaktan önce güçlü bir toplu taşıma sistemi kurulmalı. Engelliler, acil durum araçları ve belirli saatlerde mal taşıyan araçlar için istisnalar tanınmalı. Böylece şehir merkezleri gerçekten herkesin keyifle yaşadığı yerler hâline gelebilir.\n\nSiz ne düşünüyorsunuz? Kendi şehrinizde arabasız bir merkez hayal edebiliyor musunuz? Yorumlarda paylaşın!",
      "need": [
       [
        "Mavzu",
        "araç|araba|şehir merkezi|trafik"
       ],
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"
       ],
       [
        "Dalil va misol",
        "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"
       ],
       [
        "Ikkinchi tomon",
        "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz ne düşünüyorsunuz|sizce|yorum|arkadaşlar"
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
      "qs": [
       {
        "q": "Yaşadığınız şehirde en çok neyi seviyorsunuz?",
        "kw": "şehir|sev|park|tarih|insan|deniz|yemek|sokak|çünkü|hareketli|sakin",
        "m": "Yaşadığım şehirde en çok tarihî sokaklarını seviyorum. Hafta sonları eski mahallelerde yürüyüş yapıyor, küçük kafelerde çay içiyorum. İnsanlar da çok misafirperver. Ama trafik bazen beni gerçekten yoruyor."
       },
       {
        "q": "Evinizde çevreyi korumak için neler yapıyorsunuz?",
        "kw": "çevre|geri dönüşüm|ayır|su|elektrik|tasarruf|plastik|poşet|kapat|lamba",
        "m": "Evde atıkları ayrı ayrı topluyoruz; plastikleri, kâğıtları ve camları farklı kutulara atıyoruz. Odadan çıkarken lambaları kapatıyor, dişlerimi fırçalarken suyu açık bırakmıyorum. Markete de her zaman bez çantayla gidiyorum."
       },
       {
        "q": "İşe ya da okula genellikle nasıl gidiyorsunuz?",
        "kw": "otobüs|metro|araba|bisiklet|yürü|dakika|trafik|ucuz|hızlı|genellikle",
        "m": "Genellikle metroyla gidiyorum, çünkü hem hızlı hem de ucuz. Yolculuk yaklaşık yirmi dakika sürüyor ve bu sürede kitap okuyorum. Hava güzel olduğunda ise bisikletle gitmeyi tercih ediyorum."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "trafiksikisik",
       "bisikletyolu"
      ],
      "lv": "B1",
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|trafik|araba|kalabalık|bisiklet|yol|ağaç|gürültü|duman|karşılaştır|farklı|birinci|ikinci",
        "m": "Birinci resimde trafikte sıkışıp kalmış onlarca araba görüyorum. Hava gri ve dumanlı, sürücüler sinirli görünüyor. İkinci resimde ise ağaçlarla çevrili geniş bir bisiklet yolu var. İnsanlar bisikletle rahatça ilerliyor, bazıları da yürüyor. Birinci resim stresli ve gürültülü bir şehri, ikincisi ise sakin ve sağlıklı bir şehri gösteriyor."
       },
       {
        "q": "Sizce şehirlerde trafik sorunu nasıl çözülebilir?",
        "kw": "trafik|toplu taşıma|metro|otobüs|bisiklet|yol|ucuz|paylaş|çözüm|bence|daha",
        "m": "Bence en önemli çözüm toplu taşımayı geliştirmek. Metro ve otobüsler daha sık, daha ucuz ve daha temiz olursa insanlar arabalarını evde bırakır. Ayrıca güvenli bisiklet yolları yapılmalı. Aynı yöne giden insanlar arabalarını paylaşabilir."
       },
       {
        "q": "Büyük bir şehirde mi, yoksa küçük bir kasabada mı yaşamayı tercih edersiniz? Neden?",
        "kw": "şehir|kasaba|tercih|sakin|iş|imkân|sessiz|doğa|kalabalık|çünkü|bence",
        "m": "Ben şimdilik büyük bir şehirde yaşamayı tercih ediyorum, çünkü iş ve eğitim imkânları daha fazla. Tiyatroya, sinemaya gitmek de kolay. Ama emekli olduğumda doğanın içinde, sakin bir kasabada yaşamak isterim."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "plastiksahil"
      ],
      "lv": "B2",
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Sizce plastik kirliliğinin en önemli nedenleri neler?",
         "Siz günlük hayatınızda plastik kullanımını azaltmak için neler yapıyorsunuz?",
         "Bu sorunun çözümünde devletlerin ve bireylerin sorumluluğu nedir?"
        ],
        "kw": "plastik|sahil|deniz|şişe|poşet|çöp|tek kullanımlık|bez çanta|matara|geri dönüşüm|devlet|yasa|birey|sorumluluk|gönüllü",
        "m": "Resimde plastik şişelerle, poşetlerle ve ambalajlarla dolu bir sahil görüyorum. Birkaç gönüllü eldivenlerle çöpleri topluyor; bir martı da çöplerin arasında yiyecek arıyor. Bu manzara gerçekten çok üzücü. Bence plastik kirliliğinin en önemli nedeni tek kullanımlık ürünler. Bir şişe suyu birkaç dakikada içiyoruz, ama o şişe doğada yüzlerce yıl kalıyor. Ayrıca geri dönüşüm sistemlerinin yetersiz olması ve insanların çöplerini doğaya bırakması da sorunu büyütüyor. Ben günlük hayatımda plastik kullanımını azaltmak için birkaç şey yapıyorum. Her zaman yanımda bir matara taşıyorum ve markete bez çantayla gidiyorum. Kahve aldığımda kendi bardağımı kullanıyorum. Bence bu sorunun çözümünde hem devletlere hem de bireylere görev düşüyor. Devletler tek kullanımlık plastikleri yasalarla sınırlandırmalı ve geri dönüşümü kolaylaştırmalı. Üreticiler de daha az ambalaj kullanmaya teşvik edilmeli. Bireyler ise alışkanlıklarını değiştirmeli ve çocuklarına doğayı korumayı öğretmeli. Sonuçta deniz hepimizin."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
      "qs": [
       {
        "q": "«Çevreyi kirleten ürünlere ek vergi getirilmeli mi?»",
        "pro": [
         "İnsanları çevre dostu ürünlere yönlendirir.",
         "Toplanan vergi çevre projelerine harcanabilir.",
         "Kirletenin bedel ödemesi adil bir ilkedir."
        ],
        "con": [
         "Fiyatların artması en çok dar gelirli aileleri etkiler.",
         "Şirketler ek maliyeti doğrudan tüketiciye yansıtır.",
         "Vergi tek başına alışkanlıkları değiştirmeye yetmeyebilir."
        ],
        "kw": "vergi|çevre|kirlet|fiyat|ürün|tüketici|dar gelirli|adil|teşvik|alternatif|şirket|alışkanlık|bence|öte yandan",
        "m": "Çevreyi kirleten ürünlere ek vergi getirilmesi, ekonomi ile çevre arasındaki dengeyi sorgulayan önemli bir tartışma. Bu fikri savunanlar, verginin insanları çevre dostu ürünlere yönlendireceğini söylüyor. Gerçekten de bazı ülkelerde plastik poşetlere küçük bir ücret konduğunda poşet kullanımının kısa sürede büyük ölçüde azaldığı görüldü. Ayrıca toplanan vergiler, geri dönüşüm tesisleri ya da toplu taşıma gibi çevre projelerine harcanabilir. Kirletenin bedel ödemesi de bana göre son derece adil bir ilke. Öte yandan bu uygulamanın sosyal bir maliyeti olduğunu da göz ardı edemeyiz. Fiyatların artması en çok dar gelirli aileleri etkiler; çünkü onlar daha pahalı alternatifleri satın alamayabilir. Şirketler de ek maliyeti çoğu zaman doğrudan tüketiciye yansıtır. Üstelik çevre dostu bir alternatif yoksa, vergi yalnızca hayatı pahalılaştırır ama alışkanlıkları değiştirmez. Bence ek vergi doğru bir araç, ama tek başına yeterli değil. Vergiden elde edilen gelirin bir bölümü dar gelirli ailelere destek olarak geri verilmeli ve aynı zamanda uygun fiyatlı alternatifler teşvik edilmeli. Kısacası amaç insanları cezalandırmak değil, onlara daha iyi seçenekler sunmak olmalı."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b11",
   "tr": "11. Bilet",
   "uz": "11-bilet · Sogʻliq va tibbiyot",
   "l": {
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Elbette, ama aç karnına içince midem ağrıyor.",
         "Eczane köşedeki fırının tam karşısında.",
         "Doktorum genç ama çok deneyimli biri."
        ],
        "a": 0,
        "e": "Savol: «Doktorun verdiği ilaçları düzenli içiyor musun?» (shifokor bergan dorilarni muntazam ichyapsanmi?) — A: albatta, lekin och qoringa ichsam oshqozonim ogʻriydi.",
        "audio": {
         "cast": {
          "Ayşe": "f"
         },
         "lines": [
          [
           "Ayşe",
           "Doktorun verdiği ilaçları düzenli içiyor musun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Geçen hafta yağmurda epey ıslanmıştım galiba.",
         "Hâlâ biraz var, ama eskisi kadar rahatsız etmiyor.",
         "Öksürüğe en iyi ıhlamur çayı gelir derler."
        ],
        "a": 1,
        "e": "Savol: «Geçen hafta başlayan öksürüğün geçti mi?» (yoʻtaling oʻtdimi?) — B: hali biroz bor, lekin avvalgidek bezovta qilmayapti. A — sababi, savolga javob emas.",
        "audio": {
         "cast": {
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Geçen hafta başlayan öksürüğün geçti mi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Sabah aç karnına gidip kan verdim.",
         "Hemşire çok nazik ve dikkatli biriydi.",
         "Laboratuvar yarın öğleden sonra mesaj atacakmış."
        ],
        "a": 2,
        "e": "Savol: «Kan tahlili sonuçların ne zaman çıkacak?» (qon tahlili natijasi qachon chiqadi?) — vaqt: ertaga tushdan keyin xabar yuborisharkan: C.",
        "audio": {
         "cast": {
          "Oya": "f"
         },
         "lines": [
          [
           "Oya",
           "Kan tahlili sonuçların ne zaman çıkacak?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Koşu ayakkabılarımı geçen ay indirimde aldım.",
         "Parktaki koşu yolu tam üç kilometre uzunluğunda.",
         "Çok isterdim, ama dizim hâlâ tam iyileşmedi."
        ],
        "a": 2,
        "e": "Savol: «Bu akşam koşuya benimle gelir misin?» (bugun kechqurun men bilan yugurishga borasanmi?) — C: juda istardim, lekin tizzam hali toʻliq tuzalmadi (muloyim rad).",
        "audio": {
         "cast": {
          "Cem": "m"
         },
         "lines": [
          [
           "Cem",
           "Bu akşam koşuya benimle gelir misin?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Saatimi her gece şarja takıp öyle yatıyorum.",
         "Bu modeli doğum günümde ablam hediye etti.",
         "Kesin değil, ama genel bir fikir verdiği söyleniyor."
        ],
        "a": 2,
        "e": "Savol: «Akıllı saatin uyku düzenini gerçekten ölçebiliyor mu?» (aqlli soating uyquni rostdan oʻlchay oladimi?) — C: aniq emas, lekin umumiy tasavvur beradi deyishadi.",
        "audio": {
         "cast": {
          "Ece": "f"
         },
         "lines": [
          [
           "Ece",
           "Akıllı saatin uyku düzenini gerçekten ölçebiliyor mu?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Dişçim şehrin öbür ucunda, ama çok iyi biri.",
         "Ağrı geçince gitmeye gerek kalmadı sandım.",
         "Diş fırçamı her üç ayda bir değiştiriyorum."
        ],
        "a": 1,
        "e": "Savol: «Diş randevunu neden yine erteledin?» (tish shifokoriga qabulni nega yana kechiktirding?) — sabab: ogʻriq oʻtgach, borish shart emas deb oʻyladim: B.",
        "audio": {
         "cast": {
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Diş randevunu neden yine erteledin?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Kahveyi genellikle şekersiz ve sütlü içerim.",
         "Köşedeki kafenin kahvesi gerçekten çok güzel.",
         "Öğleden sonra hiç içmediğim için pek sanmıyorum."
        ],
        "a": 2,
        "e": "Savol: «Bu kadar kahve içmen uykunu etkilemiyor mu?» (shuncha qahva ichishing uyqungga taʼsir qilmaydimi?) — C: tushdan keyin umuman ichmaganim uchun unchalik emas deb oʻylayman.",
        "audio": {
         "cast": {
          "Gül": "f"
         },
         "lines": [
          [
           "Gül",
           "Bu kadar kahve içmen uykunu etkilemiyor mu?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Girişteki tabelaya göre yalnızca bekleme salonunda.",
         "Hastanenin ana girişi otoparkın tam karşısında.",
         "Maskeleri eczaneden kutu kutu satın alıyoruz."
        ],
        "a": 0,
        "e": "Savol: «Hastaneye girmeden önce maske takmamız gerekiyor mu?» (kasalxonaga kirishdan oldin niqob taqishimiz kerakmi?) — A: kirishdagi yozuvga koʻra faqat kutish zalida.",
        "audio": {
         "cast": {
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "Hastaneye girmeden önce maske takmamız gerekiyor mu?"
          ]
         ]
        }
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B2",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "audio": {
       "cast": {
        "Spiker": "f"
       },
       "lines": [
        [
         "Spiker",
         "Bugünkü programımızda, adı çoğu zaman yalnızca bir padişahın hocası olarak anılan, oysa tıp tarihinde çok daha önemli bir yeri hak eden bir bilgini tanıyacağız: Akşemsettin."
        ],
        [
         "Spiker",
         "Asıl adı Muhammed Şemseddin olan Akşemsettin, 1389 yılında Şam’da doğdu. Henüz yedi yaşındayken ailesiyle birlikte Anadolu’ya göç etti ve gençliğini Amasya çevresinde geçirdi."
        ],
        [
         "Spiker",
         "Medresede din bilimlerinin yanı sıra tıp, botanik ve eczacılık okudu. Bitkilerin iyileştirici özelliklerini inceledi; hangi bitkinin hangi rahatsızlığa iyi geldiğini tek tek kaydetti."
        ],
        [
         "Spiker",
         "Onu çağdaşlarından ayıran asıl fikir ise Maddetü’l-Hayat adlı eserinde yer alır. Akşemsettin bu eserde, hastalıkların insanda kendiliğinden ortaya çıktığını düşünmenin yanlış olduğunu yazar."
        ],
        [
         "Spiker",
         "Ona göre hastalıklar insandan insana bulaşır; bu bulaşma da gözle görülemeyecek kadar küçük, ama canlı tohumlar aracılığıyla gerçekleşir."
        ],
        [
         "Spiker",
         "Bu düşünce, mikroskopla yapılan ilk gözlemlerden yaklaşık iki yüz yıl önce dile getirilmiştir. Ancak Akşemsettin bu canlıları hiçbir zaman kendi gözüyle görmemiş; onların varlığını hastalıkların yayılışını gözlemleyerek tahmin etmiştir."
        ],
        [
         "Spiker",
         "Hayatının son yıllarını Bolu yakınlarındaki Göynük’te geçiren Akşemsettin, 1459 yılında orada vefat etti. Göynük’teki türbesi bugün de pek çok ziyaretçiyi ağırlamaktadır."
        ]
       ]
      },
      "qs": [
       {
        "q": "Akşemsettin, Anadolu’da doğmuş ve gençliğinde Şam’a taşınmıştır.",
        "a": 1,
        "e": "Yanlış: Shomda tugʻilgan, yetti yoshida Anadoluga koʻchgan — teskarisi."
       },
       {
        "q": "Akşemsettin’in bilgi alanı yalnızca din bilimleriyle sınırlı kalmamıştır.",
        "a": 0,
        "e": "Doğru: tibbiyot, botanika va dorishunoslikni ham oʻqigan."
       },
       {
        "q": "Akşemsettin, hastalığa yol açan küçük canlıları mikroskopla incelemiştir.",
        "a": 1,
        "e": "Yanlış: ularni hech qachon oʻz koʻzi bilan koʻrmagan, kuzatib taxmin qilgan."
       },
       {
        "q": "Maddetü’l-Hayat’ta hastalıkların kendiliğinden ortaya çıktığı görüşü eleştirilmektedir.",
        "a": 0,
        "e": "Doğru: «kendiliğinden ortaya çıktığını düşünmek yanlıştır»."
       },
       {
        "q": "Bulaşma fikri, mikroskopla yapılan ilk gözlemlerden sonra ortaya atılmıştır.",
        "a": 1,
        "e": "Yanlış: taxminan ikki yuz yil oldin."
       },
       {
        "q": "Akşemsettin hayatının son yıllarını doğduğu şehirde geçirmiştir.",
        "a": 1,
        "e": "Yanlış: soʻnggi yillari Goʻynukda oʻtgan, tugʻilgan joyi esa Shom."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
      "o": [
       "Ekran başında geçen saatlerin bedelini fark etmek",
       "Hekime danışmadan alınan bir kararın pişmanlığı",
       "Küçük bir alışkanlıkla gelen büyük bir değişim",
       "Sağlık verilerine fazla güvenmenin yarattığı kaygı",
       "Birlikte yapılan sporun yalnızlığa iyi gelmesi",
       "Uykuyu öncelik hâline getirmenin kazandırdıkları"
      ],
      "audio": {
       "cast": {
        "Selma": "f",
        "Emre": "m",
        "Ece": "f",
        "Can": "m"
       },
       "lines": [
        [
         "Selma",
         "Geçen kış boğazım ağrıdığında evde kalan eski antibiyotiklerden birkaçını içtim; nasılsa aynı şikâyet diye düşündüm. İki gün sonra midem bozuldu, boğazım da hiç düzelmedi. Sonunda doktora gittiğimde enfeksiyonun virüs kaynaklı olduğunu, o ilaçların bana hiçbir yararı olmadığını öğrendim. Şimdi en küçük şeyde bile önce bir uzmana soruyorum."
        ],
        [
         "Emre",
         "Akıllı saatimi aldığımda çok heyecanlıydım; nabzımı, adımlarımı, uykumu, her şeyi ölçüyordu. Ama bir süre sonra gün içinde belki yirmi kez ekrana bakar oldum. Bir gece saat, nabzımın yüksek olduğunu söyleyince paniğe kapılıp acile gittim. Her şey normal çıktı; meğer o akşam iki fincan kahve içmiştim. Artık bildirimlerin çoğunu kapattım."
        ],
        [
         "Ece",
         "Bu şehre taşındığımda kimseyi tanımıyordum ve akşamları evde oturmaktan bunalmıştım. Bir gün parkta her sabah birlikte yürüyen bir grup gördüm ve aralarına katıldım. Hem kondisyonum arttı hem de şimdi hafta sonları kahvaltıya gittiğim arkadaşlarım var. Yalnız yürümek bana hiç bu kadar keyif vermemişti."
        ],
        [
         "Can",
         "Yıllarca gece yarısından sonra yatıp sabahları kahveyle ayakta durmaya çalıştım. Altı ay önce kendime bir kural koydum: her gece on bir buçukta yatakta olacağım ve telefon yatak odasına girmeyecek. İlk haftalar zordu, ama şimdi baş ağrılarım geçti, işte daha dikkatliyim ve hafta sonlarını uyuyarak geçirmiyorum."
        ]
       ]
      },
      "qs": [
       {
        "q": "1. konuşmacı (Selma)",
        "a": 1,
        "e": "Uydagi eski antibiotiklarni shifokorsiz ichib, foyda koʻrmagan va afsuslangan: B."
       },
       {
        "q": "2. konuşmacı (Emre)",
        "a": 3,
        "e": "Aqlli soat maʼlumotlaridan xavotirga tushib, tez yordamga borgan: D. Ekranga koʻp qarash (A) — sabab emas, natija."
       },
       {
        "q": "3. konuşmacı (Ece)",
        "a": 4,
        "e": "Bogʻda guruh bilan yurish yolgʻizlikdan qutqargan: E."
       },
       {
        "q": "4. konuşmacı (Can)",
        "a": 5,
        "e": "Uyquga qatʼiy vaqt ajratgani foydalarini aytadi: F. Telefon va «kichik odat» (A, C) — chalgʻituvchi. Ortiqcha: A va C."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
      "map": {
       "w": 370,
       "h": 200,
       "gate": {
        "t": "Giriş",
        "x": 148,
        "y": 184,
        "w": 74,
        "h": 16
       },
       "paths": [
        [
         185,
         184,
         185,
         12
        ],
        [
         12,
         100,
         358,
         100
        ]
       ],
       "marks": [
        {
         "t": "Havuz",
         "x": 185,
         "y": 100,
         "r": 13
        }
       ],
       "boxes": [
        {
         "l": "A",
         "x": 20,
         "y": 112,
         "w": 70,
         "h": 64
        },
        {
         "l": "B",
         "x": 98,
         "y": 112,
         "w": 72,
         "h": 64
        },
        {
         "l": "C",
         "x": 200,
         "y": 112,
         "w": 72,
         "h": 64
        },
        {
         "l": "D",
         "x": 280,
         "y": 112,
         "w": 70,
         "h": 64
        },
        {
         "l": "E",
         "x": 20,
         "y": 14,
         "w": 70,
         "h": 74
        },
        {
         "l": "F",
         "x": 98,
         "y": 14,
         "w": 72,
         "h": 74
        },
        {
         "l": "G",
         "x": 200,
         "y": 14,
         "w": 72,
         "h": 74
        },
        {
         "l": "H",
         "x": 280,
         "y": 14,
         "w": 70,
         "h": 74
        }
       ],
       "img": {
        "src": "img/mock/b11-kroki.jpg",
        "w": 1000,
        "h": 562,
        "alt": "Kroki: Şifalı Bitkiler Bahçesi — güneyde Giriş, ortada Havuz, kuzey-güney ve doğu-batı yolları; A–H harfli binalar, H bir sera"
       }
      },
      "audio": {
       "cast": {
        "Selin Hanım": "f"
       },
       "lines": [
        [
         "Selin Hanım",
         "Şifalı Bitkiler Bahçesi’ne hoş geldiniz! Şu anda bahçenin güneyindeki ana girişteyiz. Turumuza buradan, kuzeye doğru yürüyerek başlayacağız."
        ],
        [
         "Selin Hanım",
         "Girişten içeri girer girmez solunuzda kalan bina hediyelik eşya dükkânı. Sağınızdaki bina ise şu an tadilatta olduğu için ziyarete kapalı."
        ],
        [
         "Selin Hanım",
         "Biraz ilerleyince bahçenin ortasındaki havuza ulaşacaksınız. Havuzdan doğuya, yani sağa dönün. Hemen solunuzda, havuza en yakın bina Akşemsettin Tıp Tarihi Müzesi."
        ],
        [
         "Selin Hanım",
         "Müzenin bitişiğinde, yolun sonunda yine solunuzda kalan cam bina ise seramız. Tropikal bitkiler orada yetişiyor."
        ],
        [
         "Selin Hanım",
         "Seranın tam karşısındaki, yolun sağ tarafındaki bina çay bahçemiz; turun sonunda orada bitki çayı ikram edeceğiz."
        ],
        [
         "Selin Hanım",
         "Son olarak havuza dönüp batıya ilerleyin. Yolun sonunda, sağınızdaki bina bahçenin kütüphanesi. Ondan önceki bina yalnızca personele açık."
        ]
       ]
      },
      "qs": [
       {
        "q": "Hediyelik eşya dükkânı",
        "a": 1,
        "e": "Kirishdan shimolga yurganda darhol chapdagi (gʻarbdagi) bino: B. C — oʻngda, taʼmirda."
       },
       {
        "q": "Tıp Tarihi Müzesi",
        "a": 6,
        "e": "Hovuzdan sharqqa burilganda chapdagi (shimoldagi) va hovuzga eng yaqin bino: G."
       },
       {
        "q": "Sera",
        "a": 7,
        "e": "Muzey yonida, yoʻl oxirida chapda: H."
       },
       {
        "q": "Çay bahçesi",
        "a": 3,
        "e": "Seraning roʻparasi, yoʻlning oʻng (janub) tomoni, yoʻl oxirida: D. C — taʼmirdagi bino."
       },
       {
        "q": "Kütüphane",
        "a": 4,
        "e": "Hovuzdan gʻarbga yurganda yoʻl oxirida oʻngdagi (shimoldagi) bino: E. F — faqat xodimlar uchun. Ortiqcha: A, C, F."
       }
      ]
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Doktor, akıllı saatin uyarısı hakkında ne düşünmektedir?",
        "o": [
         "Saatin uyarısı doğrudur, tedaviye hemen başlanmalı.",
         "Saat yanılmış olabilir, ama emin olmak gerekir.",
         "Bu tür saatlere hiç güvenilmez, hemen çıkarılmalı."
        ],
        "a": 1,
        "e": "«Saat yanılmış olabilir… ama bu uyarıyı da görmezden gelmeyelim»: B.",
        "h": "1-suhbat · Shifokor qabulida",
        "audio": {
         "cast": {
          "Leyla": "f",
          "Mehmet Bey": "m"
         },
         "lines": [
          [
           "Leyla",
           "Doktor Bey, geçen hafta iki gece üst üste akıllı saatim kalp ritmimin düzensiz olduğunu söyleyip uyarı verdi. Çok korktum."
          ],
          [
           "Mehmet Bey",
           "Anlıyorum. Az önce çektiğimiz EKG tamamen normal çıktı. Bu saatler, kayış gevşekse ya da uykuda kol hareket ediyorsa bazen yanlış ölçüm yapabiliyor."
          ],
          [
           "Leyla",
           "Yani boşuna mı endişelendim?"
          ],
          [
           "Mehmet Bey",
           "Saat yanılmış olabilir, ama bu uyarıyı da görmezden gelmeyelim. Ritim bozuklukları bazen yalnızca birkaç dakika sürer ve muayene sırasında görünmez."
          ],
          [
           "Leyla",
           "Peki ne yapmamı önerirsiniz?"
          ],
          [
           "Mehmet Bey",
           "Size yirmi dört saat boyunca kalbinizi kaydeden küçük bir cihaz takacağız. Yarın aynı saatte gelip çıkartırsınız. O zamana kadar saati takmaya devam edebilirsiniz, yalnızca kayışı biraz sıkın."
          ]
         ]
        }
       },
       {
        "q": "Leyla’dan ne yapması istenmektedir?",
        "o": [
         "Bir gün boyunca kalbini kaydeden bir cihaz taşıması",
         "Saati bir hafta boyunca hiç takmadan beklemesi",
         "Her sabah tansiyonunu ölçüp bir deftere yazması"
        ],
        "a": 0,
        "e": "«Yirmi dört saat boyunca kalbinizi kaydeden küçük bir cihaz takacağız»: A. B — aksincha, soatni taqishi mumkin."
       },
       {
        "q": "Eczacı neden antibiyotik vermemektedir?",
        "o": [
         "İlacın stoku bitmiş, yenisi ancak yarın gelecek.",
         "Gül’ün daha önce bu ilaca alerjisi olmuş.",
         "Reçete yok ve şikâyet büyük olasılıkla virüs kaynaklı."
        ],
        "a": 2,
        "e": "«Reçetesiz antibiyotik veremem… boğaz ağrılarının çoğu virüslerden kaynaklanıyor»: C.",
        "h": "2-suhbat · Dorixonada",
        "audio": {
         "cast": {
          "Gül": "f",
          "Burak": "m"
         },
         "lines": [
          [
           "Gül",
           "İyi günler. Üç gündür boğazım ağrıyor. Geçen sefer bir antibiyotik iyi gelmişti, ondan bir kutu alabilir miyim?"
          ],
          [
           "Burak",
           "Geçmiş olsun. Maalesef reçetesiz antibiyotik veremem. Ayrıca boğaz ağrılarının çoğu virüslerden kaynaklanıyor; antibiyotik virüslere etki etmez."
          ],
          [
           "Gül",
           "Ama işe gitmem gerekiyor, bir an önce iyileşmek istiyorum."
          ],
          [
           "Burak",
           "Size boğaz için bir pastil ve ağrı kesici verebilirim. Bol ılık sıvı için, mümkünse iki gün dinlenin."
          ],
          [
           "Gül",
           "Peki ya geçmezse?"
          ],
          [
           "Burak",
           "Ateşiniz üç günden uzun sürerse ya da yutkunmakta çok zorlanırsanız mutlaka bir doktora görünün. Gerekirse antibiyotiğe o karar verir."
          ]
         ]
        }
       },
       {
        "q": "Eczacıya göre Gül hangi durumda doktora gitmelidir?",
        "o": [
         "Ilık içecekler ağrısını hiç hafifletmezse",
         "Ateşi üç günden daha uzun sürerse",
         "Boğazı yarın sabah hâlâ ağrıyorsa"
        ],
        "a": 1,
        "e": "«Ateşiniz üç günden uzun sürerse… mutlaka bir doktora görünün»: B."
       },
       {
        "q": "Kaan Bey’e göre hafta sonu uzun süre uyumak ne gibi bir sonuç doğurur?",
        "o": [
         "Hafta içindeki uyku eksikliğini tamamen kapatır.",
         "Biyolojik saati kaydırarak pazartesiyi zorlaştırır.",
         "Yalnızca gençlerin uyku düzenine fayda sağlar."
        ],
        "a": 1,
        "e": "«Biyolojik saatimizi kaydırıyor… pazartesi sabahı sanki başka bir ülkeden dönmüş gibi oluyoruz»: B.",
        "h": "3-suhbat · Radio: uyqu haqida",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Kaan": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Kaan Bey, birçok dinleyicimiz hafta içi az uyuyup hafta sonu öğlene kadar yatarak açığı kapattığını düşünüyor. Bu doğru mu?"
          ],
          [
           "Kaan",
           "Kısmen. Hafta sonu fazladan uyumak yorgunluğu biraz azaltır, ama eksikliği tamamen kapatmaz. Üstelik biyolojik saatimizi kaydırıyor; pazartesi sabahı sanki başka bir ülkeden dönmüş gibi oluyoruz. Biz buna sosyal jet lag diyoruz."
          ],
          [
           "Sunucu",
           "Peki yatmadan önce telefona bakmak? Hep ekran ışığının zararlı olduğu söyleniyor."
          ],
          [
           "Kaan",
           "Işığın etkisi var, ama sanıldığı kadar büyük değil. Asıl sorun içerik: bir haberi, bir tartışmayı ya da bir videoyu izlerken beynimiz uyarılıyor ve uyanık kalıyor. Gece modunu açmak bunu çözmüyor."
          ],
          [
           "Sunucu",
           "Son olarak dinleyicilerimize tek bir öneriniz olsa ne olurdu?"
          ],
          [
           "Kaan",
           "Her gün, hafta sonu da dahil, aynı saatte kalkın ve sabah ilk yarım saatte gün ışığı alın. Uyku saati kendiliğinden düzene girer."
          ]
         ]
        }
       },
       {
        "q": "Kaan Bey’e göre yatmadan önce telefon kullanmanın asıl zararı nedir?",
        "o": [
         "Ekran ışığının gözleri kalıcı olarak yorması",
         "Telefonun gece gelen bildirimlerle uyandırması",
         "İzlenen içeriğin beyni uyarıp uyanık tutması"
        ],
        "a": 2,
        "e": "«Asıl sorun içerik… beynimiz uyarılıyor ve uyanık kalıyor»: C. A — taʼsiri bor, lekin oʻylanganchalik katta emas."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "audio": {
       "cast": {
        "Selin Hanım": "f"
       },
       "lines": [
        [
         "Selin Hanım",
         "Bugün tıbbın en büyük başarılarından birinin, sessizce en büyük sorunlarından birine dönüşmesini konuşacağız: antibiyotik direncini."
        ],
        [
         "Selin Hanım",
         "1928 yılında Alexander Fleming, laboratuvarda unuttuğu bir bakteri kabında üreyen küfün, çevresindeki bakterileri öldürdüğünü fark etti. Penisilinin keşfi, daha önce ölümcül olan pek çok enfeksiyonu birkaç günlük bir tedaviye dönüştürdü."
        ],
        [
         "Selin Hanım",
         "İlginçtir ki Fleming, Nobel ödülünü alırken yaptığı konuşmada, ilacın bilinçsizce kullanılması hâlinde bakterilerin ona karşı direnç kazanabileceği uyarısında bulunmuştu."
        ],
        [
         "Selin Hanım",
         "Burada çok yaygın bir yanılgıyı düzeltmek isterim. Direnç kazanan, insan vücudu değil, bakterilerdir. Antibiyotik, duyarlı bakterileri öldürür; zaten dirençli olan az sayıdaki bakteri ise hayatta kalıp çoğalır. Yani ilaç direnci yaratmaz, onu seçer."
        ],
        [
         "Selin Hanım",
         "Bu seçimi hızlandıran pek çok etken var: virüs kaynaklı hastalıklarda gereksiz yere antibiyotik kullanılması, reçetesiz satış ve bazı ülkelerde hayvanların daha hızlı büyümesi için yemlerine antibiyotik katılması."
        ],
        [
         "Selin Hanım",
         "Sorunu ağırlaştıran bir başka durum da yeni antibiyotiklerin çok az geliştirilmesi. Antibiyotikler yalnızca birkaç gün kullanıldığı için, ömür boyu kullanılan ilaçlara göre şirketlere çok daha az kazandırıyor."
        ],
        [
         "Selin Hanım",
         "Araştırmalar, dirençli enfeksiyonların bugün bile her yıl bir milyondan fazla insanın doğrudan ölümüne yol açtığını gösteriyor."
        ],
        [
         "Selin Hanım",
         "Yine de karamsar olmak için bir neden yok. Enfeksiyonun bakteri mi virüs mü kaynaklı olduğunu dakikalar içinde gösteren hızlı testler, hastanelerdeki antibiyotik denetim ekipleri ve insan, hayvan, çevre sağlığını birlikte ele alan yaklaşımlar umut veriyor. Bu sorun, ancak hekimlerin, çiftçilerin, şirketlerin ve hepimizin ortak çabasıyla yönetilebilir."
        ]
       ]
      },
      "qs": [
       {
        "q": "Konuşmacının düzeltmek istediği yaygın yanılgı nedir?",
        "o": [
         "Antibiyotiklerin virüslere de etki ettiği",
         "İnsan vücudunun antibiyotiğe direnç kazandığı",
         "Bakterilerin antibiyotikle tamamen yok edildiği"
        ],
        "a": 1,
        "e": "«Direnç kazanan, insan vücudu değil, bakterilerdir»: B."
       },
       {
        "q": "Fleming’in Nobel konuşmasındaki uyarısı neyle ilgilidir?",
        "o": [
         "İlacın bilinçsiz kullanımının doğuracağı sonuçla",
         "Penisilinin çok pahalı bir ilaç olacağıyla",
         "Küflerin laboratuvarlarda yarattığı tehlikeyle"
        ],
        "a": 0,
        "e": "Bilmasdan ishlatilsa, bakteriyalar chidamli boʻlib qolishi mumkin: A."
       },
       {
        "q": "Konuşmacıya göre antibiyotik ile direnç arasındaki ilişki nedir?",
        "o": [
         "İlaç bakterilerde yeni genler oluşturur.",
         "İlaç zaten dirençli olan bakterileri seçer.",
         "İlaç yalnızca dirençli bakterileri öldürür."
        ],
        "a": 1,
        "e": "«İlaç direnci yaratmaz, onu seçer»: B. C — teskarisi: sezgir bakteriyalarni oʻldiradi."
       },
       {
        "q": "Hayvancılık, direncin artmasına nasıl katkıda bulunmaktadır?",
        "o": [
         "Hayvanların insanlardan daha sık hastalanmasıyla",
         "Hayvan ilaçlarının eczanelerde serbestçe satılmasıyla",
         "Hayvanlar hızlı büyüsün diye yeme antibiyotik katılmasıyla"
        ],
        "a": 2,
        "e": "«Hayvanların daha hızlı büyümesi için yemlerine antibiyotik katılması»: C."
       },
       {
        "q": "Yeni antibiyotiklerin az geliştirilmesinin nedeni nedir?",
        "o": [
         "Kısa süre kullanıldıkları için az kazandırmaları",
         "Bilim insanlarının bu alana ilgisini yitirmesi",
         "Yeni ilaçların hiçbir hastada denenememesi"
        ],
        "a": 0,
        "e": "Bir necha kungina ishlatiladi, shuning uchun kompaniyalarga kam foyda: A."
       },
       {
        "q": "Konuşmacının konuya genel yaklaşımı nasıldır?",
        "o": [
         "Sorun abartılıyor; bilim yakında onu çözecek.",
         "Ciddi bir tehdit, ama ortak çabayla yönetilebilir.",
         "Sorun çözümsüz; antibiyotik çağı artık bitti."
        ],
        "a": 1,
        "e": "«Karamsar olmak için bir neden yok… ortak çabasıyla yönetilebilir»: B."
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
      "lv": "B2",
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
      "title": "Suyun Sessiz Gücü",
      "text": "İnsan vücudunun yaklaşık yüzde altmışı sudan oluşur. Bu nedenle su, yalnızca susuzluğu gideren bir içecek değil, vücudun neredeyse bütün işlevlerini (1) ___ temel bir maddedir. Besinlerin hücrelere taşınması, vücut ısısının dengelenmesi ve atıkların vücuttan (2) ___ suya bağlıdır. Uzmanlar, vücut ağırlığının yalnızca yüzde biri ile ikisi kadar bir su kaybının bile dikkati ve kısa süreli belleği olumsuz (3) ___ belirtiyor.\n\nPeki günde ne kadar su içmeliyiz? Sıkça duyulan «günde sekiz bardak» kuralının sağlam bir bilimsel dayanağı (4) ___. Su ihtiyacı; yaşa, kiloya, iklime ve fiziksel etkinliğe göre değişir. Üstelik gün içinde aldığımız suyun önemli bir kısmı yediğimiz meyve, sebze ve çorbalardan gelir. Bu yüzden sağlıklı bir yetişkin için en güvenilir ölçü, susama hissini (5) ___ ve idrarın rengine dikkat etmektir.\n\nYaşlılarda ise durum farklıdır. Yaş ilerledikçe susama duygusu (6) ___ için, yaşlıların susamayı beklemeden, belirli aralıklarla su içmeyi alışkanlık hâline getirmesi önerilir.",
      "o": [
       "zayıfladığı",
       "bulunmuyor",
       "etkilemediğini",
       "destekleyen",
       "görmezden gelmemek",
       "etkilediğini",
       "güçlendiği",
       "atılması"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 3,
        "e": "«Bütün işlevlerini destekleyen temel bir madde» — barcha vazifalarini qoʻllab-quvvatlovchi asosiy modda."
       },
       {
        "q": "2. boşluk",
        "a": 7,
        "e": "«Atıkların vücuttan atılması suya bağlıdır» — chiqindilarning chiqarilishi suvga bogʻliq."
       },
       {
        "q": "3. boşluk",
        "a": 5,
        "e": "«Bile… olumsuz etkilediğini» — hatto oz suv yoʻqotish ham salbiy taʼsir qiladi. «Etkilemediğini» — «bile» va «olumsuz» bilan mos emas."
       },
       {
        "q": "4. boşluk",
        "a": 1,
        "e": "«Sağlam bir bilimsel dayanağı bulunmuyor» — keyingi gap: ehtiyoj odamga qarab oʻzgaradi."
       },
       {
        "q": "5. boşluk",
        "a": 4,
        "e": "«Susama hissini görmezden gelmemek» — chanqoq hissini eʼtiborsiz qoldirmaslik."
       },
       {
        "q": "6. boşluk",
        "a": 0,
        "e": "«Susama duygusu zayıfladığı için» — shuning uchun chanqashni kutmasdan ichish tavsiya etiladi. Ortiqcha: «etkilemediğini», «güçlendiği»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
      "o": [
       "Bilgisayar başında çalışmaktan boynum ve sırtım ağrıyor; bir uzmanla düzenli egzersiz yapmak istiyorum.",
       "Yaşlı babamın her ay kullandığı ilaçları evine getirecek bir hizmet arıyorum.",
       "Gözlükten kurtulmak istiyorum; önce gözlerimin buna uygun olup olmadığını öğrenmeliyim.",
       "Kilo vermek istiyorum ama hazır diyet listeleri bana uymuyor; kendime özel bir plan arıyorum.",
       "Kan bağışında bulunmak istiyorum ama bu hafta nerede yapılabileceğini bilmiyorum.",
       "Gece sık sık uyanıyorum; uyku sorunumun nedenini araştıracak bir merkez arıyorum.",
       "Annemin işitmesi zayıfladı; satın almadan önce ona uygun bir cihazı denemek istiyoruz.",
       "Hamileyim ve doğuma hazırlık için güvenli bir egzersiz kursu arıyorum.",
       "Altı yaşındaki oğlum ilk kez diş kontrolüne gidecek; korkmayacağı bir yer arıyorum.",
       "İş temposu yüzünden çok gerginim; nefes ve meditasyon tekniklerini öğrenmek istiyorum."
      ],
      "qs": [
       {
        "q": "KAPINIZDA ECZANE — Reçeteli ilaçlarınızı her ay düzenli olarak hazırlayıp kapınıza getiriyoruz. 65 yaş üstü müşterilerimize teslimat ücretsizdir.",
        "a": 1,
        "e": "Retseptli dorilarni har oy eshikka yetkazish, 65 yoshdan kattalarga bepul: B."
       },
       {
        "q": "NET BAKIŞ GÖZ MERKEZİ — Lazer tedavisine uygun olup olmadığınızı öğrenmek için ücretsiz ön muayene. Randevunuzu bugün alın, tedavi seçeneklerini uzmanımızla konuşun.",
        "a": 2,
        "e": "Lazer davolashga yaroqlilikni tekshirish: C."
       },
       {
        "q": "MİNİK GÜLÜŞLER — Çocuk diş hekimliğinde on beş yıllık deneyim. Oyun odamız ve sabırlı ekibimizle ilk muayene bir maceraya dönüşüyor.",
        "a": 8,
        "e": "Bolalar tish shifokori, oʻyin xonasi — birinchi koʻrik: I."
       },
       {
        "q": "DERİN UYKU MERKEZİ — Horlama, gece uyanmaları ve gündüz yorgunluğunun nedenlerini bir gecelik gözlemle araştırıyoruz.",
        "a": 5,
        "e": "Bir kecha kuzatuv bilan tungi uygʻonish sababini aniqlash: F."
       },
       {
        "q": "DENGE BESLENME — Hazır listeler yok! Kan tahlilinize, işinize ve damak zevkinize göre size özel beslenme programı hazırlıyoruz.",
        "a": 3,
        "e": "Shaxsiy ovqatlanish dasturi, tayyor roʻyxat emas: D."
       },
       {
        "q": "DURUŞ FİZYO — Masa başı çalışanlara özel boyun ve sırt egzersiz programları. Doğum sonrası toparlanma gruplarımız da yeniden başladı.",
        "a": 0,
        "e": "Ofisda ishlovchilar uchun boʻyin va bel mashqlari: A. Tugʻruqdan keyingi guruh — H (tugʻruqqa tayyorgarlik) emas."
       },
       {
        "q": "SES DÜNYASI — Ücretsiz işitme testi yaptırın, size uygun işitme cihazını on beş gün boyunca evinizde deneyin, ancak memnun kalırsanız satın alın.",
        "a": 6,
        "e": "Eshitish apparatini 15 kun uyda sinab koʻrish: G."
       },
       {
        "q": "BAĞIŞ GÜNLERİ — Gezici kan bağışı aracımız bu hafta salı ve çarşamba belediye meydanında. Bağıştan önce hafif bir kahvaltı yapmayı unutmayın.",
        "a": 4,
        "e": "Shu hafta qon topshirish joyi va kunlari: E. Ortiqcha: H (homiladorlar kursi) va J (meditatsiya)."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
      "title": "Tıbbın Yeni Ufukları",
      "o": [
       "Sağlıklıyken Hasta Gibi Yaşamak",
       "Daha Küçük Kesik, Daha Büyük Yatırım",
       "İlaç Fiyatlarını Belirleyen Görünmez Güçler",
       "Mesafeyi Kısaltan, Dokunuşu Eksik Muayene",
       "Laboratuvardan Hastaya Uzanan Uzun Yol",
       "Doğru Teşhis Koyan, Gerekçesini Söylemeyen Makine",
       "Hastanelerde Uzayan Bekleme Kuyrukları",
       "Aynı İlaca Farklı Yanıtların Şifresi"
      ],
      "qs": [
       {
        "q": "Köyünde uzman doktor bulunmayan bir hasta, bugün bilgisayarının kamerası aracılığıyla yüzlerce kilometre uzaktaki bir hekime görünebiliyor. Bu yöntem özellikle kronik hastalıkların takibinde zaman ve yol masrafı kazandırıyor. Ne var ki ekranın öbür ucundaki hekim, karnı elle muayene edemiyor, kalbi dinleyemiyor. Bazı hastalar da yüz yüze görüşmedikleri bir doktora aynı güveni duymakta zorlanıyor.",
        "a": 3,
        "e": "Masofani qisqartiradi, lekin qoʻl bilan koʻrik yoʻq: D.",
        "h": "I. paragraf"
       },
       {
        "q": "İki hasta aynı hastalık için aynı ilacı aynı dozda kullanıyor; biri hızla iyileşirken diğerinde ilaç hiç işe yaramıyor, hatta yan etki yapıyor. Araştırmacılar bu farkın önemli bir kısmını genlerimizdeki küçük değişikliklere bağlıyor. Genetik testler sayesinde ilacın ve dozun kişiye göre seçildiği bir tıp artık hayal değil. Ancak bu testlerin maliyeti ve genetik verilerin kimlerle paylaşılacağı hâlâ tartışılıyor.",
        "a": 7,
        "e": "Bir xil dori turli odamga turlicha taʼsir qiladi — genlar: H. Narx haqida gap bor, lekin asosiy fikr bu emas (C — chalgʻituvchi).",
        "h": "II. paragraf"
       },
       {
        "q": "Robot destekli ameliyatlarda cerrah, hastanın başında değil, birkaç metre ötedeki bir konsolda oturuyor ve robot kollarını yönetiyor. Birkaç milimetrelik kesiklerle yapılan bu ameliyatlarda kan kaybı azalıyor, hastalar daha kısa sürede evine dönüyor. Fakat bir robotun fiyatı milyonlarca lirayı buluyor ve cerrahların bu sistemi kullanabilmesi için uzun bir eğitim gerekiyor.",
        "a": 1,
        "e": "Kichik kesik, lekin robot va oʻqitish juda qimmat: B.",
        "h": "III. paragraf"
       },
       {
        "q": "Yapay zekâ destekli yazılımlar, röntgen ve tomografi görüntülerinde insan gözünün kaçırabileceği küçük lekeleri yakalayabiliyor. Bazı çalışmalarda deneyimli radyologlar kadar başarılı sonuçlar elde edildi. Yine de hekimleri düşündüren bir sorun var: sistem bir bulgunun neden şüpheli olduğunu açıklayamıyor. Bir hata durumunda sorumluluğun kimde olacağı da henüz netlik kazanmış değil.",
        "a": 5,
        "e": "Toʻgʻri tashxis qoʻyadi, lekin sababini tushuntira olmaydi: F.",
        "h": "IV. paragraf"
       },
       {
        "q": "Üç boyutlu yazıcılarla canlı hücrelerden doku üretmek, birkaç yıl öncesine kadar bilim kurgu gibi görünüyordu. Bugün laboratuvarlarda deri ve kıkırdak parçaları üretilebiliyor. Ancak böbrek ya da karaciğer gibi karmaşık bir organın, kan damarlarıyla birlikte üretilip bir hastaya nakledilmesi için daha onlarca yıllık bir çalışma gerekiyor.",
        "a": 4,
        "e": "Hozircha laboratoriyada, bemorgacha uzoq yoʻl: E.",
        "h": "V. paragraf"
       },
       {
        "q": "Adımlarını, nabzını ve uykusunu her gün ölçen milyonlarca insan var. Bu verilerin bir kısmı gerçekten erken uyarı sağlıyor; ama bazı uzmanlar başka bir tehlikeye dikkat çekiyor: hiçbir şikâyeti olmayan insanlar, ekrandaki küçük dalgalanmalar yüzünden kendilerini sürekli hasta hissetmeye başlıyor. Gereksiz tahliller ve kaygıyla geçen günler, bu teknolojilerin görünmeyen bedeli olabilir.",
        "a": 0,
        "e": "Shikoyati yoʻq odamlar oʻzini doim kasal his qiladi: A. Ortiqcha: C va G.",
        "h": "VI. paragraf"
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "C1",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "Giyilebilir Sağlık Teknolojileri: Vaat ile Gerçek Arasında",
      "text": "On yıl önce yalnızca adım sayan basit bileklikler olarak hayatımıza giren giyilebilir cihazlar, bugün kalp ritmini, kandaki oksijen düzeyini, uyku evrelerini ve hatta stres düzeyini ölçtüğünü iddia ediyor. Bu cihazların asıl yeniliği, ölçüm yapabilmeleri değil; ölçümü sürekli, zahmetsiz ve gündelik hâle getirmeleridir. Böylece sağlık, yalnızca hastalandığımızda hatırladığımız bir konu olmaktan çıkıp günün her saatinde izlenen bir veri akışına dönüşüyor.\n\nBu akışın gerçek bir klinik değeri olduğu da artık biliniyor. Akıllı saatler, bazı ritim bozukluklarını kullanıcı henüz hiçbir şey hissetmeden fark edebiliyor. Yüz binlerce kişinin katıldığı büyük bir araştırmada katılımcıların yüzde birinden azı düzensiz ritim uyarısı aldı; uyarı alanların ise yalnızca yaklaşık üçte birinde, sonradan yapılan ayrıntılı incelemede ritim bozukluğu doğrulandı. Diyabet hastalarının koluna yapıştırılan sensörler ise kan şekerini parmak delmeden, gün boyu izleyerek insülin dozunun daha isabetli belirlenmesine yardım ediyor. Hekimler, hastalarının verilerini uzaktan takip edebildiği için özellikle kırsal bölgelerde yaşayan ya da hareket kabiliyeti kısıtlı hastalar hastaneye daha seyrek gitmek zorunda kalıyor.\n\nAncak madalyonun öbür yüzü de var. Bileğe ışık göndererek ölçüm yapan optik sensörlerin doğruluğu; hareket, cihazın bileğe oturuşu ve cilt özellikleri gibi etkenlere göre değişebiliyor. Yanlış uyarılar, hiçbir sorunu olmayan kullanıcıları gereksiz yere acil servise yönlendirebiliyor. Uzmanların «endişeli sağlıklılar» adını verdiği bu kesim, ekrandaki her küçük dalgalanmayı bir hastalık belirtisi sanıyor. Daha da kaygı verici olan, sık tekrarlanan yanlış alarmların zamanla gerçek uyarıların da ciddiye alınmamasına yol açabilmesidir.\n\nVeri meselesi ise başlı başına bir sorun. Kalp ritmi ya da uyku düzeni gibi bilgiler son derece kişiseldir; bu verilerin sigorta şirketlerinin ya da işverenlerin eline geçmesi, bireyin aleyhine kullanılabilir. Üstelik kullanıcıların büyük çoğunluğu, cihazı kurarken karşısına çıkan uzun veri paylaşım sözleşmelerini okumadan onaylıyor. Bir başka sorun da algoritmaların, yalnızca belirli yaş ve nüfus gruplarından toplanan verilerle eğitilmesi hâlinde diğer gruplar için yanıltıcı sonuçlar üretebilmesidir.\n\nBütün bunlar, giyilebilir teknolojinin değersiz olduğu anlamına gelmiyor. Ancak bu cihazların hekimin yerini alması değil, ona yardımcı olması beklenmelidir. Pek çok uzman, sağlıkla ilgili teşhis iddiasında bulunan ürünlerin tıbbi cihazlar gibi denetlenmesi gerektiğini savunuyor. Ölçümlerin doğruluğu güvence altına alınmadıkça, veriler korunmadıkça ve bu cihazlar yalnızca varlıklı kesimlerin ulaşabildiği ürünler olarak kaldıkça, taşıdıkları büyük potansiyel de gerçekleşmeyecektir.",
      "qs": [
       {
        "q": "Yazara göre giyilebilir cihazların asıl yeniliği nedir?",
        "o": [
         "Hastanedeki cihazlardan daha doğru ölçüm yapmaları",
         "Ölçümü sürekli, zahmetsiz ve gündelik hâle getirmeleri",
         "Bütün verileri doğrudan hekimlere iletmeleri",
         "Yalnızca kronik hastalar için tasarlanmış olmaları"
        ],
        "a": 1,
        "e": "«Asıl yeniliği… ölçümü sürekli, zahmetsiz ve gündelik hâle getirmeleridir»: B."
       },
       {
        "q": "Metindeki büyük araştırmanın sonucundan hangisi çıkarılabilir?",
        "o": [
         "Katılımcıların büyük çoğunluğu en az bir kez uyarı almıştır.",
         "Saatler ritim bozukluklarını hiçbir zaman fark edememiştir.",
         "Uyarıların neredeyse tamamı gerçek bir rahatsızlığı göstermiştir.",
         "Uyarı alanların önemli bir kısmında sorun doğrulanmamıştır."
        ],
        "a": 3,
        "e": "Ogohlantirish olganlarning faqat uchdan birida tasdiqlangan — demak koʻpchiligida tasdiqlanmagan: D."
       },
       {
        "q": "«Endişeli sağlıklılar» ifadesiyle kimler kastedilmektedir?",
        "o": [
         "Hastalıkları olduğu hâlde cihaz kullanmayı reddedenler",
         "Doktorlarına güvenmeyip yalnızca cihaza inananlar",
         "Hiçbir sorunu olmadığı hâlde veriler yüzünden kaygılananlar",
         "Cihazların fiyatı nedeniyle onları satın alamayanlar"
        ],
        "a": 2,
        "e": "Hech qanday muammosi yoʻq, lekin ekrandagi har tebranishni kasallik deb biladiganlar: C."
       },
       {
        "q": "Yazarın giyilebilir teknolojiye genel bakışı hangisidir?",
        "o": [
         "Bu cihazlar artık hekimlerin yerini alabilecek düzeydedir.",
         "Zararları faydalarından fazladır, satışları durdurulmalıdır.",
         "Büyük bir potansiyeli vardır, ama bu belirli koşullara bağlıdır.",
         "Tek sorunu, cihazların henüz çok pahalı olmasıdır."
        ],
        "a": 2,
        "e": "Aniqlik, maʼlumot himoyasi va hammaga yetib borish shart: C."
       },
       {
        "q": "Uzaktan izleme sayesinde bazı hastalar hastaneye daha seyrek gidebilmektedir.",
        "a": 0,
        "e": "Doğru: qishloqdagi va harakati cheklangan bemorlar kasalxonaga kamroq boradi."
       },
       {
        "q": "Optik sensörlerin doğruluğu kullanım koşullarından etkilenebilmektedir.",
        "a": 0,
        "e": "Doğru: harakat, bilakka oʻtirishi, teri xususiyatlari."
       },
       {
        "q": "Giyilebilir cihaz kullananların çoğu verilerini düzenli olarak doktorlarıyla paylaşmaktadır.",
        "a": 2,
        "e": "Verilmemiş: bu haqda maʼlumot yoʻq."
       },
       {
        "q": "Kullanıcılar veri paylaşım sözleşmelerini genellikle dikkatle okumaktadır.",
        "a": 1,
        "e": "Yanlış: koʻpchiligi oʻqimasdan tasdiqlaydi."
       },
       {
        "q": "Yazara göre bu cihazların denetlenmesine gerek yoktur, çünkü kullanıcılar riskleri bilmektedir.",
        "a": 1,
        "e": "Yanlış: tashxis daʼvo qiluvchi mahsulotlar tibbiy qurilmadek nazorat qilinishi kerak."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
      "title": "Bilimsel Yöntemin Uzun Yolculuğu",
      "text": "A) Doğayı anlama çabası insanlık kadar eskidir; ancak bu çabanın sistemli bir yönteme dönüşmesi uzun zaman almıştır. Antik çağda bazı düşünürler, şimşeği ya da depremi tanrıların öfkesiyle değil, doğanın kendi işleyişiyle açıklamaya çalıştı. Bu, olayların nedenini akılda ve gözlemde arayan ilk ciddi adımdı. Yine de bu dönemde bir görüşün doğruluğu çoğunlukla tartışmanın gücüyle ölçülüyor, denetimli deneylere pek başvurulmuyordu.\n\nB) Dokuzuncu yüzyıldan itibaren Bağdat’taki Beytü’l-Hikme gibi kurumlarda Yunanca, Farsça ve Hintçe eserler Arapçaya çevrildi; ama bu eserler yalnızca korunmadı, eleştirilerek geliştirildi. Optik üzerine çalışan İbn Heysem, bir iddianın ancak tekrarlanabilir ve denetimli deneylerle sınandığında kabul edilebileceğini savundu. Bîrûnî ise Dünya’nın yarıçapını şaşırtıcı bir doğrulukla hesapladı. Bu birikim, on ikinci yüzyıldan itibaren Latinceye yapılan çevirilerle Avrupa’ya ulaştı.\n\nC) On yedinci yüzyılda Galileo, teleskopla yaptığı gözlemlerle yerleşik görüşleri sarstı; Newton ise hareket ve çekim yasalarını matematiksel bir dille ifade etti. Böylece gözlem, deney ve matematik tek bir yöntemde birleşti. Bir bilginin bilimsel sayılması için başkaları tarafından sınanabilir ve tekrar üretilebilir olması temel ölçüt hâline geldi.\n\nD) Yirminci yüzyılda bilim felsefecileri, bilimin nasıl ilerlediğini sorguladı. Karl Popper’a göre bir kuram, ne kadar çok gözlemle desteklenirse desteklensin kesin olarak doğrulanamaz: binlerce beyaz kuğu görmek «bütün kuğular beyazdır» önermesini kanıtlamaz, ama tek bir siyah kuğu onu çürütür. Bu nedenle bilimsel bir kuram, yanlışlanmaya açık olmalıdır. Thomas Kuhn ise bilimin düz bir çizgide değil, egemen bakış açılarının krize girmesiyle yaşanan sıçramalarla ilerlediğini öne sürdü.\n\nE) Bugün bilim, büyük veri kümeleri ve disiplinler arası çalışmalarla her zamankinden güçlü görünüyor. Yine de bazı alanlarda yayımlanmış deneylerin önemli bir kısmının, başka araştırmacılar tarafından tekrarlandığında aynı sonucu vermediği görülüyor. Bu durum, bilimin otoritesinin ünlü isimlerden ya da büyük bütçelerden değil, yöntemlerin ve verilerin şeffaf biçimde paylaşılıp sınanabilmesinden kaynaklandığını bir kez daha hatırlatıyor.",
      "qs": [
       {
        "q": "Metne göre İbn Heysem’in bilim tarihindeki önemi nedir?",
        "o": [
         "Antik Yunan eserlerini ilk kez Latinceye çevirmiş olması",
         "Dünya’nın yarıçapını büyük bir doğrulukla hesaplaması",
         "İddiaların denetimli deneylerle sınanmasını savunması",
         "Matematiği doğa bilimlerinden tümüyle ayırmış olması"
        ],
        "a": 2,
        "e": "«Bir iddianın ancak tekrarlanabilir ve denetimli deneylerle sınandığında kabul edilebileceğini savundu»: C. B — Beruniy."
       },
       {
        "q": "Beyaz kuğu örneği neyi açıklamak için kullanılmıştır?",
        "o": [
         "Gözlemlerin her zaman yanıltıcı olduğunu",
         "Doğrulanan her kuramın kesinlik kazandığını",
         "Bilimin canlıları sınıflandırmakla başladığını",
         "Bir genellemenin tek bir karşı örnekle çürüyebileceğini"
        ],
        "a": 3,
        "e": "Bitta qora oqqush umumiy daʼvoni rad etadi: D."
       },
       {
        "q": "E paragrafına göre bilimin otoritesi neye dayanmaktadır?",
        "o": [
         "Yöntem ve verilerin şeffaf biçimde sınanabilmesine",
         "Araştırmaya ayrılan bütçenin büyüklüğüne",
         "Ünlü bilim insanlarının kişisel itibarına",
         "Kullanılan veri kümelerinin çokluğuna"
        ],
        "a": 0,
        "e": "«Ünlü isimlerden ya da büyük bütçelerden değil… şeffaf biçimde paylaşılıp sınanabilmesinden»: A."
       },
       {
        "q": "Bir kültürde biriken bilginin çeviriler yoluyla başka bir coğrafyaya ulaşması",
        "a": 1,
        "e": "B xatbosh — Bagʻdod tarjimalari va Lotin tiliga tarjimalar."
       },
       {
        "q": "Bilimsel ilerlemenin düz bir çizgide değil, sıçramalarla gerçekleştiği görüşü",
        "a": 3,
        "e": "D xatbosh — Kun."
       },
       {
        "q": "Yayımlanmış deneylerin başka araştırmacılarca tekrarlanamaması sorunu",
        "a": 4,
        "e": "E xatbosh. Ortiqcha: A va C."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Su ve Kanalizasyon İdaresi’nden bir e-posta aldınız:\n\n«Sayın Abonemiz,\n\nMahallenizdeki eski su borularını yenileme çalışmalarımız önümüzdeki ay başlayacaktır. Çalışmalar süresince, üç hafta boyunca hafta içi her gün 09.00 ile 15.00 saatleri arasında planlı su kesintileri yapılacaktır.\n\nBu süreci sizin için en az rahatsız edici biçimde planlamak istiyoruz. Kesinti saatleri, duyuruların nasıl yapılması gerektiği ve kesintiler sırasında ihtiyaç duyabileceğiniz hizmetler hakkındaki görüş ve önerilerinizi bizimle paylaşmanızı rica ederiz.\n\nSu ve Kanalizasyon İdaresi»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Doʻstga xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Shu mahallada yashovchi doʻstingiz Deniz’ga xat yozing: suv uzilishlari haqida nimani his qilyapsiz va hokimiyat nima qilishi kerak (1–2 taklif).",
      "tr": "Aynı mahallede yaşayan arkadaşınız Deniz’e kısa bir e-posta yazınız. Su kesintileriyle ilgili duygularınızı belirtiniz ve idarenin bu süreçte neler yapması gerektiğine dair bir iki öneride bulununuz.",
      "m": "Selam Deniz! Su idaresinden gelen e-postayı gördün mü? Önümüzdeki ay üç hafta boyunca her gün sular kesilecekmiş. Açıkçası biraz endişeliyim, çünkü evden çalışıyorum ve sabahları suya çok ihtiyacım oluyor. Bence kesintiler gece yapılmalı, çünkü o saatlerde kimse suyu kullanmıyor. Ayrıca mahalleye su tankeri gönderilmeli. Sen ne düşünüyorsun? Görüşmek üzere!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|deniz"
       ],
       [
        "His-tuygʻu",
        "endişe|üzül|kızgın|şaşır|zor|rahatsız|sinir|mutsuz|korku"
       ],
       [
        "Taklif",
        "bence|öner|yapılmalı|gönderilmeli|olmalı|keşke|gerek"
       ],
       [
        "Savol",
        "sen ne düşünüyorsun|sence|sen de"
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
      "d": "Suv va kanalizatsiya boshqarmasiga rasmiy xat yozing: vaziyat haqidagi fikr-tuygʻularingizni, sizga qanday taʼsir qilishini ayting va aniq takliflar bering.",
      "tr": "Su ve Kanalizasyon İdaresi’ne resmî bir e-posta yazınız. Bu durumla ilgili duygularınızı ve kesintilerin sizi nasıl etkileyeceğini açıklayınız; idareden hangi düzenlemeleri beklediğinizi belirtiniz. E-postanıza «Su ve Kanalizasyon İdaresi’ne» diye başlayınız.",
      "m": "Su ve Kanalizasyon İdaresi’ne,\n\nMahallemizdeki boru yenileme çalışmalarıyla ilgili e-postanız için teşekkür ederim. Eski boruların yenilenmesinin gerekli olduğunu biliyorum; ancak planlanan kesinti saatleri konusunda bazı endişelerimi paylaşmak istiyorum.\n\nBen evden çalışıyorum ve evimizde yatağa bağlı, yaşlı bir babam var. Sabah dokuzdan öğleden sonra üçe kadar su olmaması, onun bakımını ve temizliğini oldukça zorlaştıracak. Mahallemizde küçük çocuklu ya da hasta yakını olan başka aileler de olduğunu ve onların da benzer zorluklar yaşayacağını düşünüyorum.\n\nBu nedenle kesintilerin mümkünse gece saatlerinde yapılmasını rica ediyorum. Bu mümkün değilse, kesinti günleri en az iki gün önceden kısa mesajla bildirilmeli ve mahalleye su tankeri gönderilmelidir. Ayrıca yaşlı ve hasta sakinler için özel bir iletişim hattı kurulmasının ve çalışmaların ne zaman biteceğinin düzenli olarak duyurulmasının çok faydalı olacağına inanıyorum.\n\nAnlayışınız için şimdiden teşekkür ederim.\n\nSaygılarımla,\nSelim Yılmaz",
      "need": [
       [
        "Rasmiy murojaat",
        "idaresi’ne|idaresine|sayın|değerli"
       ],
       [
        "Fikr-tuygʻular",
        "endişe|kaygı|üzül|memnun değil|zor|rahatsız|maalesef|ne yazık ki"
       ],
       [
        "Taʼsiri",
        "çünkü|nedeniyle|bu yüzden|etkile|zorlaş"
       ],
       [
        "Takliflar",
        "rica|öner|yapılmalı|gönderilmeli|olmalı|gerek|kurulması"
       ],
       [
        "Rasmiy yakun",
        "saygılarımla|iyi çalışmalar|teşekkür ederim"
       ]
      ]
     },
     {
      "id": "2",
      "t": "2-topshiriq · Forumga post (blog)",
      "min": 180,
      "max": 200,
      "lv": "B2",
      "d": "Forumga post yozing: «Aqlli soat va ilovalar bilan sogʻligʻimizni doimo kuzatish bizni sogʻlomroq qiladimi yoki xavotirliroqmi?» Fikringizni dalil va misollar bilan asoslang.",
      "tr": "Dil öğrenenler için çevrim içi bir tartışmaya katılıyorsunuz. Soru şu: “Akıllı saatler ve sağlık uygulamalarıyla sağlığımızı sürekli takip etmek bizi daha sağlıklı mı, yoksa daha kaygılı mı yapıyor?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Saatimiz bizi mi yönetiyor?\n\nMerhaba arkadaşlar! Üç yıldır akıllı saat kullanan biri olarak bu konudaki deneyimlerimi paylaşmak istiyorum.\n\nBence bu cihazlar doğru kullanıldığında bizi gerçekten daha sağlıklı yapabilir. Çünkü çoğumuz ne kadar az hareket ettiğimizi ya da ne kadar kötü uyuduğumuzu ancak sayıları görünce fark ediyoruz. Örneğin ben, günde ortalama üç bin adım attığımı öğrendiğimde çok şaşırdım ve işe yürüyerek gitmeye başladım. Ayrıca bu saatler bazı kalp ritim bozukluklarını erkenden fark edebiliyor; bu da hayat kurtarabilir. Diyabet hastaları için geliştirilen sensörler ise kan şekerini gün boyu izleyerek tedaviyi kolaylaştırıyor.\n\nÖte yandan madalyonun bir de öbür yüzü var. Bazı insanlar ekrana günde onlarca kez bakıyor ve her küçük değişikliği bir hastalık belirtisi sanıyor. Bir arkadaşım, saatinin verdiği yanlış bir uyarı yüzünden gece yarısı acile gitti; sonuçta hiçbir sorunu yoktu. Üstelik bu cihazlar en kişisel verilerimizi topluyor ve bu verilerin kimlerle paylaşıldığını çoğu zaman bilmiyoruz.\n\nSonuç olarak sorun teknolojide değil, onu nasıl kullandığımızda. Saatimiz bize yol gösterebilir, ama doktorun yerini alamaz. Bildirimleri azaltmak, verileri yalnızca genel bir eğilim olarak görmek ve şüpheli bir durumda doktora danışmak bence en akıllıca yol.\n\nSiz ne düşünüyorsunuz? Yorumlarda buluşalım!",
      "need": [
       [
        "Mavzu",
        "akıllı saat|sağlık|uygulama|takip|veri"
       ],
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"
       ],
       [
        "Dalil va misol",
        "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"
       ],
       [
        "Ikkinchi tomon",
        "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz ne düşünüyorsunuz|sizce|yorum|arkadaşlar"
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
      "qs": [
       {
        "q": "Sağlıklı kalmak için günlük hayatınızda neler yapıyorsunuz?",
        "kw": "spor|yürü|su|uyku|sebze|meyve|beslen|hareket|şeker|düzenli|her gün",
        "m": "Sağlıklı kalmak için her gün en az yarım saat yürüyorum ve asansör yerine merdivenleri kullanıyorum. Bol su içmeye, şekerli içeceklerden uzak durmaya çalışıyorum. Bir de akşamları erken yatıyorum, çünkü uykusuz kalınca bütün gün yorgun oluyorum."
       },
       {
        "q": "Hastalandığınızda hemen doktora mı gidersiniz, yoksa önce evde mi dinlenirsiniz?",
        "kw": "doktor|hastane|dinlen|ilaç|çay|ateş|ağrı|önce|eğer|genellikle|evde",
        "m": "Hafif bir soğuk algınlığında genellikle önce evde dinlenirim; bol ıhlamur içer, erken yatarım. Ama ateşim iki günden fazla sürerse ya da ağrım geçmezse hiç beklemeden doktora giderim. Kendi kendime ilaç kullanmayı doğru bulmuyorum."
       },
       {
        "q": "Uyku düzeninizden memnun musunuz? Neden?",
        "kw": "uyku|uyu|yat|kalk|saat|telefon|yorgun|memnun|düzen|çünkü|gece",
        "m": "Açıkçası pek memnun değilim. Hafta içi gece yarısından sonra yatıyorum, çünkü yatmadan önce telefona bakmayı bırakamıyorum. Sabahları da zor kalkıyorum. Bu yüzden son zamanlarda telefonu yatak odasının dışında bırakmaya çalışıyorum."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "eczane",
       "aktar"
      ],
      "lv": "B1",
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|eczane|eczacı|ilaç|raf|kutu|aktar|bitki|çay|kurutulmuş|doğal|modern|geleneksel|birinci|ikinci|farklı",
        "m": "Birinci resimde modern bir eczane görüyorum. Beyaz önlüklü bir eczacı, raflardaki ilaç kutularının önünde bir müşteriye bilgi veriyor. Her şey çok düzenli ve temiz. İkinci resimde ise geleneksel bir aktar var. Çuvallarda kurutulmuş bitkiler, baharatlar ve çaylar duruyor. Birinci resim bilimsel tıbbı, ikinci resim ise yüzyıllardır kullanılan doğal yöntemleri anlatıyor."
       },
       {
        "q": "Hafif bir hastalıkta ilaç mı kullanırsınız, yoksa doğal yöntemleri mi tercih edersiniz?",
        "kw": "ilaç|doğal|bitki|çay|ıhlamur|bal|nane|tercih|hafif|ama|bence|doktor",
        "m": "Hafif bir hastalıkta önce doğal yöntemleri denerim; örneğin boğazım ağrıdığında ballı ıhlamur içerim. Ama birkaç gün içinde iyileşmezsem doktora gidip ona göre ilaç kullanırım. Bence ikisini birlikte, dikkatli kullanmak gerekir."
       },
       {
        "q": "Sizce insanlar neden doktora danışmadan ilaç kullanıyor?",
        "kw": "zaman|doktor|randevu|kolay|ucuz|internet|alışkanlık|tehlike|bence|çünkü|eczane",
        "m": "Bence en önemli neden zaman. Doktordan randevu almak ve sıra beklemek zor geliyor. Bazı insanlar da internette okuduklarına ya da arkadaşlarının tavsiyelerine güveniyor. Oysa yanlış ilaç kullanmak çok tehlikeli olabilir."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "akillisaat"
      ],
      "lv": "B2",
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Teknoloji insanların sağlığını nasıl değiştiriyor?",
         "Siz sağlığınızı takip etmek için herhangi bir cihaz ya da uygulama kullanıyor musunuz? Neden?",
         "Sağlık verilerinin toplanmasının riskleri nelerdir?"
        ],
        "kw": "akıllı saat|nabız|adım|koşu|uygulama|veri|takip|teknoloji|sağlık|doktor|gizlilik|risk|kaygı|şirket|uyarı",
        "m": "Resimde parkta koşu yapan genç bir kadın görüyorum. Koşarken durmuş ve bileğindeki akıllı saate bakıyor; ekranda nabzı ve attığı adım sayısı yazıyor. Sanırım hedefine ne kadar kaldığını kontrol ediyor.\n\nBence teknoloji sağlığımızı iki yönden değiştiriyor. Bir yandan insanları daha bilinçli yapıyor; günde ne kadar hareket ettiğimizi, nasıl uyuduğumuzu görmek bizi harekete geçiriyor. Doktorlar da hastalarını uzaktan takip edebiliyor. Öte yandan bazı insanlar her sayıya takılıp gereksiz yere endişeleniyor.\n\nBen telefonumda adımlarımı sayan basit bir uygulama kullanıyorum. Bu uygulama bana daha çok yürümem gerektiğini hatırlatıyor, ama nabzımı ya da uykumu sürekli ölçmek istemiyorum, çünkü beni kaygılandırabilir.\n\nEn büyük risk bence gizlilik. Kalp ritmimiz ya da uyku düzenimiz çok kişisel bilgiler. Bu veriler sigorta şirketlerinin ya da işverenlerin eline geçerse aleyhimize kullanılabilir. Bu yüzden şirketlerin verileri nasıl sakladığı sıkı bir şekilde denetlenmeli."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
      "qs": [
       {
        "q": "«Organ bağışı, aksini belirtmeyen herkes için otomatik olarak kabul edilmeli mi?»",
        "pro": [
         "Organ bekleyen binlerce hastanın hayatı kurtulabilir.",
         "Pek çok insan bağışa karşı değildir, yalnızca kayıt yaptırmayı ihmal eder.",
         "Aileler, zor bir anda karar vermek zorunda kalmaz."
        ],
        "con": [
         "Beden üzerindeki karar, devletin değil, kişinin kendisine ait olmalıdır.",
         "Haberi olmayan insanlar istemedikleri bir duruma düşebilir.",
         "Sistem, sağlık kurumlarına duyulan güveni zedeleyebilir."
        ],
        "kw": "organ|bağış|otomatik|hasta|hayat|kurtar|karar|aile|özgürlük|beden|güven|kayıt|bilgilendir|bence|öte yandan",
        "m": "Organ bağışının otomatik hâle getirilmesi, hem hayat kurtarmayı hem de bireysel özgürlüğü ilgilendiren çok hassas bir konu. Bu sistemi savunanlar, organ bekleyen binlerce hastanın hayatının kurtulabileceğini söylüyor. Gerçekten de araştırmalar, insanların çoğunun bağışa karşı olmadığını, yalnızca kayıt yaptırmayı ihmal ettiğini gösteriyor. Ayrıca aileler, sevdiklerini kaybettikleri o zor anda karar vermek zorunda kalmıyor.\n\nÖte yandan karşı görüşün de güçlü gerekçeleri var. Bence en önemlisi, insanın kendi bedeni üzerindeki kararın devlete değil, kişinin kendisine ait olması gerektiği. Üstelik sistemden haberi olmayan, örneğin okuma yazma bilmeyen ya da yaşlı insanlar istemedikleri bir duruma düşebilir. Bu da sağlık kurumlarına duyulan güveni sarsabilir.\n\nBen bu iki görüş arasında bir denge kurulabileceğini düşünüyorum. Otomatik sistem uygulanabilir, ama ancak herkesin kolayca «hayır» diyebileceği bir kayıt düzeni kurulursa ve toplum uzun bir süre boyunca açıkça bilgilendirilirse. Ailenin görüşüne de mutlaka saygı gösterilmeli. Sonuç olarak amaç insanları zorlamak değil, bağışı kolaylaştırmak olmalı."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b12",
   "tr": "12. Bilet",
   "uz": "12-bilet · Inson va jamiyat",
   "l": {
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Henüz değil, ama ekip bana çok yardımcı oluyor.",
         "İş yerim evime yürüyerek on dakika uzaklıkta.",
         "Bu işe geçen ay internetten başvurmuştum."
        ],
        "a": 0,
        "e": "Savol: «Yeni işine alışabildin mi?» (yangi ishingga koʻnikdingmi?) — A: hali yoʻq, lekin jamoa juda yordam beryapti.",
        "audio": {
         "cast": {
          "Ayşe": "f"
         },
         "lines": [
          [
           "Ayşe",
           "Yeni işine alışabildin mi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Toplantı odası ikinci katın en sonunda.",
         "Müdürümüz son anda şehir dışına çıkmak zorunda kaldı.",
         "Toplantılar genellikle salı sabahı yapılır."
        ],
        "a": 1,
        "e": "Savol: «Toplantı neden ertelendi?» (yigʻilish nega kechiktirildi?) — sabab: direktor soʻnggi daqiqada shahar tashqarisiga ketishga majbur boʻldi: B.",
        "audio": {
         "cast": {
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Toplantı neden ertelendi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Bu yazarın bütün kitaplarını okudum.",
         "Kitabı aslında kütüphaneden almıştım.",
         "Hafta sonuna kadar bitirmiş olurum."
        ],
        "a": 2,
        "e": "Savol: «Bu kitabı bana ne zaman geri verirsin?» (bu kitobni menga qachon qaytarasan?) — C: hafta oxirigacha oʻqib boʻlaman (shunda qaytaraman).",
        "audio": {
         "cast": {
          "Oya": "f"
         },
         "lines": [
          [
           "Oya",
           "Bu kitabı bana ne zaman geri verirsin?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Seni yarın sabah erkenden ararım.",
         "Telefonum sessizdeydi, hiç duymadım.",
         "Yeni telefonumun kamerası çok iyi."
        ],
        "a": 1,
        "e": "Savol: «Dün akşam neden telefonlarımı açmadın?» (kecha nega qoʻngʻiroqlarimga javob bermading?) — sabab: telefonim ovozsiz edi: B. A — vaʼda, sabab emas.",
        "audio": {
         "cast": {
          "Cem": "m"
         },
         "lines": [
          [
           "Cem",
           "Dün akşam neden telefonlarımı açmadın?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Yeni evimiz metroya gerçekten çok yakın.",
         "Eski evimizde tam on yıl oturduk.",
         "Eşyaların yarısını şimdiden paketledik."
        ],
        "a": 2,
        "e": "Savol: «Taşınma işleri ne durumda?» (koʻchish ishlari qay holatda?) — C: buyumlarning yarmini allaqachon joyladik.",
        "audio": {
         "cast": {
          "Ece": "f"
         },
         "lines": [
          [
           "Ece",
           "Taşınma işleri ne durumda?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Bütçem el verirse eylülde gideceğim.",
         "Geçen yaz ailecek Antalya’daydık.",
         "Tatiller her zaman çok pahalı oluyor."
        ],
        "a": 0,
        "e": "Savol: «Bu yaz tatile çıkmayı düşünüyor musun?» — A: byudjetim yetsa, sentabrda boraman. B — oʻtgan yil haqida.",
        "audio": {
         "cast": {
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Bu yaz tatile çıkmayı düşünüyor musun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Kardeşim benden üç yaş küçük ve çok çalışkan.",
         "Dün uzun uzun konuştuk, artık her şey yolunda.",
         "Kardeşim şu anda İzmir’de üniversite okuyor."
        ],
        "a": 1,
        "e": "Savol: «Kardeşinle aranız düzeldi mi?» (ukang bilan munosabatingiz tuzaldimi?) — B: kecha uzoq gaplashdik, endi hammasi joyida.",
        "audio": {
         "cast": {
          "Gül": "f"
         },
         "lines": [
          [
           "Gül",
           "Kardeşinle aranız düzeldi mi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Sunumun konusu gerçekten çok ilginçti.",
         "Sunumlar genellikle yirmi dakika sürer.",
         "Elbette, yeter ki notlarını bana gönder."
        ],
        "a": 2,
        "e": "Savol: «Sunumu benim yerime sen yapabilir misin?» (taqdimotni men oʻrnimga qila olasanmi?) — C: albatta, faqat qaydlaringni menga yubor.",
        "audio": {
         "cast": {
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "Sunumu benim yerime sen yapabilir misin?"
          ]
         ]
        }
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B2",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "audio": {
       "cast": {
        "Selin Hanım": "f"
       },
       "lines": [
        [
         "Selin Hanım",
         "Duygular, karşılaştığımız olaylara verdiğimiz hem zihinsel hem de bedensel tepkilerdir. Sevinç ya da merak kadar korku, üzüntü ve öfke de bu tepkilerin doğal bir parçasıdır."
        ],
        [
         "Selin Hanım",
         "Gün içinde tek bir duygu yaşamayız; aynı saat içinde sevinçten kaygıya, kaygıdan rahatlamaya geçebiliriz."
        ],
        [
         "Selin Hanım",
         "Bugün öfkeye odaklanacağız. Öfke kötü bir duygu değildir; bize bir sınırımızın aşıldığını ya da haksızlığa uğradığımızı haber veren bir işarettir."
        ],
        [
         "Selin Hanım",
         "Öfkelendiğimizde beden hemen harekete geçer: kalp atışı hızlanır, kaslar gerilir, nefes sıklaşır. Beynin düşünen bölümü ise bir süreliğine geri planda kalır; bu yüzden öfkeyle verilen kararlar çoğu zaman pişmanlıkla sonuçlanır."
        ],
        [
         "Selin Hanım",
         "Araştırmalar, bu ilk dalganın genellikle birkaç dakika içinde yatıştığını gösteriyor. Bu nedenle uzmanlar, tepki vermeden önce kısa bir ara vermeyi, derin nefes almayı ya da ortamdan kısa bir süreliğine uzaklaşmayı öneriyor."
        ],
        [
         "Selin Hanım",
         "Öfkeyi bastırmak da çözüm değildir. Sürekli bastırılan öfke, baş ağrısı ve uykusuzluk gibi bedensel şikâyetlere dönüşebilir. Önemli olan, öfkeyi karşımızdakini suçlamadan ifade edebilmektir: «Sen hep geç kalıyorsun» yerine «Geç kaldığında kendimi önemsenmemiş hissediyorum» demek gibi."
        ]
       ]
      },
      "qs": [
       {
        "q": "Konuşmacıya göre korku ve öfke de doğal duygular arasındadır.",
        "a": 0,
        "e": "Doğru: qoʻrquv, qaygʻu va gʻazab ham tabiiy reaksiyalar."
       },
       {
        "q": "İnsan aynı gün içinde birbirinden farklı duygular yaşayabilir.",
        "a": 0,
        "e": "Doğru: bir soat ichida ham quvonchdan xavotirga oʻtish mumkin."
       },
       {
        "q": "Konuşmacı öfkeyi, her zaman kaçınılması gereken olumsuz bir duygu olarak tanımlamaktadır.",
        "a": 1,
        "e": "Yanlış: «Öfke kötü bir duygu değildir» — chegarasi buzilganini bildiruvchi belgi."
       },
       {
        "q": "Öfkelendiğimizde düşünerek karar verme yeteneğimiz güçlenir.",
        "a": 1,
        "e": "Yanlış: oʻylaydigan qism vaqtincha orqa planga oʻtadi."
       },
       {
        "q": "Uzmanlar, öfkelenen kişinin hemen tepki vermesini önermektedir.",
        "a": 1,
        "e": "Yanlış: avval qisqa tanaffus, chuqur nafas tavsiya qilinadi."
       },
       {
        "q": "Uzun süre bastırılan öfke bedensel sorunlara yol açabilir.",
        "a": 0,
        "e": "Doğru: bosh ogʻrigʻi va uyqusizlikka aylanishi mumkin."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
      "o": [
       "Pahalı bir üyelik olmadan forma girmenin yolu",
       "Acele etmeden yapılan yolculukların değeri",
       "Gündelik bir ritüelin zihni dinlendirmesi",
       "Ekran süresini öğrenmeye dönüştürmek",
       "Hazır yemek yerine planlı beslenmenin kazancı",
       "Yeni bir dil öğrenmenin beklenmedik faydası"
      ],
      "audio": {
       "cast": {
        "Burak": "m",
        "Leyla": "f",
        "Emre": "m",
        "Ayşe": "f"
       },
       "lines": [
        [
         "Burak",
         "İki yıl boyunca her ay spor salonuna para ödedim ama ayda belki üç kez gidebildim. Sonunda üyeliğimi iptal ettim. Şimdi her sabah salonda, internetteki ücretsiz videolarla yarım saat çalışıyorum. Bir mat ve iki küçük dambıl dışında hiçbir şeye ihtiyacım yok; üstelik bu yıl hiç olmadığım kadar formdayım."
        ],
        [
         "Leyla",
         "Her sabah işe gitmeden önce on beş dakikayı yalnızca kendime ayırıyorum. Kahvemi yavaşça demliyorum, pencerenin önüne oturup telefona hiç bakmadan içiyorum. Kahve çekirdeklerini mahalledeki küçük bir dükkândan alıyorum, ama asıl önemli olan kahve değil, o sessiz dakikalar. Günün geri kalanında çok daha sakin oluyorum."
        ],
        [
         "Emre",
         "Oğlum tableti elinden bırakmıyordu ve bu konuda sürekli tartışıyorduk. Yasaklamak yerine birlikte bir dil öğrenme uygulaması seçtik. Şimdi günde yarım saat, oyun oynar gibi İngilizce kelimeler öğreniyor ve akşamları bana öğrendiklerini anlatıyor. Süre dolunca tableti kendisi kapatıyor."
        ],
        [
         "Ayşe",
         "Geçen yaz İstanbul’dan Kars’a uçakla değil, trenle gitmeye karar verdim. Yolculuk bir buçuk gün sürdü. Pencereden değişen manzaraları izledim, kompartımandaki yaşlı bir çiftle saatlerce sohbet ettim. Varmak için değil, yolun kendisi için yolculuk yapmanın ne kadar güzel olduğunu o zaman anladım."
        ]
       ]
      },
      "qs": [
       {
        "q": "1. konuşmacı (Burak)",
        "a": 0,
        "e": "Sport zali aʼzoligini bekor qilib, uyda bepul videolar bilan formaga kirgan: A."
       },
       {
        "q": "2. konuşmacı (Leyla)",
        "a": 2,
        "e": "Har tongdagi 15 daqiqalik jim qahva odati uni tinchlantiradi: C. Qahva doʻkoni — chalgʻituvchi."
       },
       {
        "q": "3. konuşmacı (Emre)",
        "a": 3,
        "e": "Oʻgʻlining planshet vaqtini til oʻrganishga aylantirgan: D. F — til oʻrganish, lekin gap ekran vaqti haqida."
       },
       {
        "q": "4. konuşmacı (Ayşe)",
        "a": 1,
        "e": "Poyezdda shoshmasdan qilingan safarning qadri: B. Ortiqcha: E va F."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
      "map": {
       "w": 370,
       "h": 200,
       "gate": {
        "t": "Giriş",
        "x": 160,
        "y": 184,
        "w": 50,
        "h": 16
       },
       "paths": [
        [
         70,
         40,
         300,
         40
        ],
        [
         300,
         40,
         300,
         160
        ],
        [
         300,
         160,
         70,
         160
        ],
        [
         70,
         160,
         70,
         40
        ],
        [
         185,
         184,
         185,
         160
        ]
       ],
       "marks": [
        {
         "t": "Göl",
         "x": 185,
         "y": 100,
         "r": 34
        }
       ],
       "boxes": [
        {
         "l": "A",
         "x": 82,
         "y": 4,
         "w": 58,
         "h": 28
        },
        {
         "l": "B",
         "x": 156,
         "y": 2,
         "w": 58,
         "h": 30
        },
        {
         "l": "C",
         "x": 230,
         "y": 4,
         "w": 58,
         "h": 28
        },
        {
         "l": "D",
         "x": 6,
         "y": 46,
         "w": 52,
         "h": 50
        },
        {
         "l": "E",
         "x": 6,
         "y": 104,
         "w": 52,
         "h": 50
        },
        {
         "l": "F",
         "x": 312,
         "y": 46,
         "w": 52,
         "h": 50
        },
        {
         "l": "G",
         "x": 312,
         "y": 104,
         "w": 52,
         "h": 50
        },
        {
         "l": "H",
         "x": 96,
         "y": 170,
         "w": 52,
         "h": 26
        }
       ],
       "img": {
        "src": "img/mock/b12-kroki.jpg",
        "w": 1000,
        "h": 562,
        "alt": "Kroki: Göl Parkı — ortada Göl, çevresinde yürüyüş yolu, güneyde Giriş; A–H harfli binalar, B bir kuş gözlem kulesi"
       }
      },
      "audio": {
       "cast": {
        "Oya": "f"
       },
       "lines": [
        [
         "Oya",
         "Göl Parkı’na hoş geldiniz! Ana giriş parkın güneyinde. İçeri girer girmez solunuzda kalan küçük bina bisiklet kiralama noktası."
        ],
        [
         "Oya",
         "Düz ilerleyince gölün çevresini dolaşan yürüyüş yoluna çıkacaksınız. Burada sola dönün ve yolun sonuna kadar batıya yürüyün."
        ],
        [
         "Oya",
         "Köşeden kuzeye döndüğünüzde solunuzdaki ilk bina kafemiz. Kafeyi geçtikten sonra yine solunuzda kalan bina el sanatları atölyesi, ancak kış aylarında kapalı."
        ],
        [
         "Oya",
         "Kuzeybatı köşesinden sağa, yani doğuya dönün. Solunuzda yan yana üç bina göreceksiniz; ortadaki, en yüksek olanı kuş gözlem kulesi."
        ],
        [
         "Oya",
         "Yolun sonunda tekrar sağa dönüp güneye yürüyün. Solunuzdaki ilk bina açık hava sineması; yaz akşamları burada film gösteriliyor."
        ],
        [
         "Oya",
         "Sinemanın hemen güneyindeki bina çocuk kütüphanesi; onun arkasında da çocuk oyun alanı var. Oradan girişe dönmek için yolu izlemeniz yeterli."
        ]
       ]
      },
      "qs": [
       {
        "q": "Bisiklet kiralama",
        "a": 7,
        "e": "Kirishdan kirgach darhol chapdagi (gʻarbdagi) kichik bino: H."
       },
       {
        "q": "Kafe",
        "a": 4,
        "e": "Gʻarbiy burchakdan shimolga burilganda chapdagi birinchi bino: E. D — hunarmandlik ustaxonasi (yopiq)."
       },
       {
        "q": "Kuş gözlem kulesi",
        "a": 1,
        "e": "Shimoliy yoʻlda chapdagi uch binoning oʻrtadagisi, eng balandi: B."
       },
       {
        "q": "Açık hava sineması",
        "a": 5,
        "e": "Shimoli-sharqiy burchakdan janubga yurganda chapdagi (sharqdagi) birinchi bino: F."
       },
       {
        "q": "Çocuk kütüphanesi",
        "a": 6,
        "e": "Kinoteatrning darhol janubidagi bino: G; bolalar maydonchasi uning orqasida. Ortiqcha: A, C, D."
       }
      ]
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Tolga Bey’e göre duygusal açlığı fiziksel açlıktan ayıran özellik nedir?",
        "o": [
         "Yavaş yavaş başlayıp her yiyecekle geçmesi",
         "Aniden başlayıp belirli bir yiyeceği istemesi",
         "Yalnızca akşam saatlerinde ortaya çıkması"
        ],
        "a": 1,
        "e": "«Duygusal açlık aniden gelir ve hep belirli bir şeyi ister»: B. A — jismoniy ochlik.",
        "h": "1-suhbat · Hissiy ochlik",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Tolga": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Tolga Bey, birçok dinleyicimiz canı sıkıldığında ya da yorulduğunda kendini buzdolabının önünde bulduğunu söylüyor. Bu gerçek bir açlık mı?"
          ],
          [
           "Tolga",
           "Çoğu zaman hayır. Buna duygusal açlık diyoruz. Fiziksel açlık yavaş yavaş başlar ve önünüze konan hemen her yiyecekle geçer. Duygusal açlık ise aniden gelir ve hep belirli bir şeyi ister: çikolata, cips, tatlı."
          ],
          [
           "Sunucu",
           "Peki neden özellikle bu yiyecekleri istiyoruz?"
          ],
          [
           "Tolga",
           "Çünkü şekerli ve yağlı yiyecekler beyinde kısa süreli bir rahatlama yaratıyor. Ama sorun çözülmediği için o rahatlama çabucak geçiyor, arkasından da çoğu zaman suçluluk duygusu geliyor."
          ],
          [
           "Sunucu",
           "Ne önerirsiniz?"
          ],
          [
           "Tolga",
           "Canınız bir şey çektiğinde on dakika bekleyin ve kendinize sorun: gerçekten aç mıyım, yoksa sıkılmış ya da gergin miyim? Bir de birkaç hafta boyunca ne yediğinizi ve o anda ne hissettiğinizi not edin. Çoğu insan kendi düzenini ilk kez böyle görüyor."
          ]
         ]
        }
       },
       {
        "q": "Tolga Bey dinleyicilere ne önermektedir?",
        "o": [
         "Tatlıyı ve çikolatayı hayatından tamamen çıkarmayı",
         "Günde yalnızca iki öğün yemek yemeyi alışkanlık edinmeyi",
         "Yemeden önce biraz bekleyip duygularını sorgulamayı"
        ],
        "a": 2,
        "e": "«On dakika bekleyin ve kendinize sorun»: C."
       },
       {
        "q": "Ece’ye göre bilinçli rüya nedir?",
        "o": [
         "Kişinin rüya sırasında rüya gördüğünü fark etmesi",
         "Kişinin rüyasını uyandıktan sonra eksiksiz hatırlaması",
         "Kişinin uykusunda konuşup odada yürümesi"
        ],
        "a": 0,
        "e": "«Rüya görürken rüyada olduğunu fark ediyorsun»: A. B — tushni eslab qolish, bu boshqa narsa.",
        "h": "2-suhbat · Ongli tush",
        "audio": {
         "cast": {
          "Ece": "f",
          "Cem": "m"
         },
         "lines": [
          [
           "Ece",
           "Cem, bilinçli rüya diye bir şey duydun mu? Rüya görürken rüyada olduğunu fark ediyorsun ve bazen rüyayı yönlendirebiliyorsun."
          ],
          [
           "Cem",
           "Bana biraz bilim kurgu gibi geldi. Bunu kim, nasıl kanıtlamış?"
          ],
          [
           "Ece",
           "Laboratuvarda yapılan deneyler var. Uyuyan kişiler, rüyada olduklarını fark edince gözlerini önceden kararlaştırılmış bir biçimde sağa sola hareket ettiriyor ve cihazlar bu hareketi kaydediyor."
          ],
          [
           "Cem",
           "İlginç. Peki bunu öğrenmek mümkün mü?"
          ],
          [
           "Ece",
           "Okuduğuma göre gün içinde sık sık kendine «Şu an rüyada mıyım?» diye sormak gerekiyor. Mesela bir yazıyı okuyup başını çevirip tekrar okuyorsun; rüyada yazılar genellikle değişiyormuş. Bir de her sabah gördüğün rüyaları bir deftere yazmak öneriliyor."
          ],
          [
           "Cem",
           "Ben önce rüyalarımı hatırlamayı öğreneyim, sonra bakarız."
          ]
         ]
        }
       },
       {
        "q": "Ece’nin anlattığı yöntemlerden biri hangisidir?",
        "o": [
         "Yatmadan hemen önce bir bardak sıcak süt içmek",
         "Uyumadan önce uzun süre telefonla oyun oynamak",
         "Gün içinde bir yazıyı iki kez okuyup karşılaştırmak"
        ],
        "a": 2,
        "e": "«Bir yazıyı okuyup başını çevirip tekrar okuyorsun»: C."
       },
       {
        "q": "Kaan Bey’e göre Dünya’nın dönmeye devam etmesinin nedeni nedir?",
        "o": [
         "Güneş’in onu sürekli olarak itmesi",
         "Uzayda dönüşü yavaşlatan bir sürtünme olmaması",
         "Ay’ın çekim gücünün onu giderek hızlandırması"
        ],
        "a": 1,
        "e": "«Uzayda dönüşü yavaşlatacak bir sürtünme yok»: B. A — Kaan Bey buni notoʻgʻri fikr deydi.",
        "h": "3-suhbat · Planetariyda",
        "audio": {
         "cast": {
          "Gül": "f",
          "Kaan": "m"
         },
         "lines": [
          [
           "Gül",
           "Kaan Bey, çocuğum bana Dünya’nın neden döndüğünü sordu ve cevap veremedim. Güneş mi döndürüyor onu?"
          ],
          [
           "Kaan",
           "Çok sık duyduğum bir düşünce, ama hayır. Dünya, milyarlarca yıl önce dönen bir gaz ve toz bulutundan oluştu; o dönüş hareketi bugüne kadar korundu. Uzayda dönüşü yavaşlatacak bir sürtünme olmadığı için de dönmeye devam ediyor."
          ],
          [
           "Gül",
           "Peki bütün gezegenler aynı hızla mı dönüyor?"
          ],
          [
           "Kaan",
           "Hayır. Merkür, Güneş’e çok yakın olduğu için Güneş’in güçlü çekimi onu zamanla frenlemiş. Bu yüzden Merkür’de bir gün, yani güneşin doğuşundan bir sonraki doğuşuna kadar geçen süre, yaklaşık yüz yetmiş altı Dünya günü sürüyor."
          ],
          [
           "Gül",
           "İnanılmaz! Peki Venüs?"
          ],
          [
           "Kaan",
           "Venüs daha da şaşırtıcı: hem çok yavaş dönüyor hem de diğer gezegenlerin çoğunun tersi yönde. Yani orada Güneş batıdan doğuyor."
          ]
         ]
        }
       },
       {
        "q": "Merkür’ün çok yavaş dönmesinin nedeni nedir?",
        "o": [
         "Güneş’in güçlü çekiminin onu zamanla frenlemesi",
         "Yüzeyinin çok soğuk ve buzlarla kaplı olması",
         "Diğer gezegenlerden çok daha büyük olması"
        ],
        "a": 0,
        "e": "«Güneş’in güçlü çekimi onu zamanla frenlemiş»: A."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "audio": {
       "cast": {
        "Mehmet Bey": "m"
       },
       "lines": [
        [
         "Mehmet Bey",
         "Bugün adını hemen hepimizin her gün farkında olmadan andığı bir bilgini konuşacağız: Harezmî. Telefonunuzdaki her uygulama, arama motorlarının sonuçları, hatta navigasyonun önerdiği yol, onun adından türeyen bir kavrama dayanıyor: algoritma."
        ],
        [
         "Mehmet Bey",
         "Harezmî dokuzuncu yüzyılda yaşadı. Adı, bugün Özbekistan sınırları içinde kalan Harezm bölgesinden geliyor. Ne yazık ki hayatı hakkında bildiklerimiz oldukça sınırlı; doğum ve ölüm tarihleri bile kesin olarak bilinmiyor."
        ],
        [
         "Mehmet Bey",
         "Bildiğimiz şu: Abbasi halifesi Me’mun döneminde Bağdat’taki Beytü’l-Hikme’de, yani bilgelik evinde çalıştı. Burası, farklı dillerden eserlerin çevrildiği ve tartışıldığı bir bilim merkeziydi."
        ],
        [
         "Mehmet Bey",
         "En ünlü eseri, denklemlerin sistemli biçimde nasıl çözüleceğini anlatan kitabıdır. Kitabın adındaki «el-cebr» sözcüğü zamanla Avrupa dillerine geçerek bugünkü «cebir» teriminin kaynağı oldu. Harezmî bu kitabı soyut bir merak için değil, miras paylaşımı ve arazi ölçümü gibi gündelik sorunları çözmek için yazdığını belirtir."
        ],
        [
         "Mehmet Bey",
         "Bir başka eserinde ise Hint rakamlarını ve sıfırı kullanan onluk konum sistemini anlattı. Bu eser on ikinci yüzyılda Latinceye çevrildiğinde, çevirinin başında yazarın adı «Algoritmi» biçiminde geçiyordu. «Algoritma» sözcüğü işte buradan doğdu."
        ],
        [
         "Mehmet Bey",
         "Harezmî’nin çalışmaları matematikle de sınırlı değildi. Gök cisimlerinin konumlarını gösteren astronomi tabloları hazırladı ve yüzlerce şehrin, dağın ve nehrin koordinatlarını içeren bir coğrafya kitabı yazdı."
        ],
        [
         "Mehmet Bey",
         "Sık yapılan bir hataya dikkat çekmek isterim: sıfırı Harezmî icat etmedi. Sıfır kavramı Hint matematikçileri tarafından geliştirilmişti; Harezmî’nin büyük katkısı, bu sistemi anlaşılır biçimde açıklayıp yaygınlaşmasını sağlamasıdır."
        ],
        [
         "Mehmet Bey",
         "Kısacası Harezmî, başka kültürlerin bilgisini alıp onu sistemli hâle getiren ve gelecek kuşaklara aktaran bir köprüydü. Bugün bir problemi adım adım çözen her yöntem, bir anlamda onun mirasıdır."
        ]
       ]
      },
      "qs": [
       {
        "q": "Konuşmacıya göre Harezmî’nin hayatı hakkında ne söylenebilir?",
        "o": [
         "Hayatının ayrıntıları pek çok kaynakta anlatılmıştır.",
         "Doğum ve ölüm tarihleri bile kesin olarak bilinmemektedir.",
         "Bütün hayatını Harezm bölgesinde geçirmiştir."
        ],
        "a": 1,
        "e": "«Doğum ve ölüm tarihleri bile kesin olarak bilinmiyor»: B. C — u Bagʻdodda ishlagan."
       },
       {
        "q": "Beytü’l-Hikme nasıl bir yerdir?",
        "o": [
         "Eserlerin çevrildiği ve tartışıldığı bir bilim merkezi",
         "Halifenin ailesiyle birlikte yaşadığı bir saray",
         "Yalnızca eski eserlerin saklandığı bir kütüphane"
        ],
        "a": 0,
        "e": "«Farklı dillerden eserlerin çevrildiği ve tartışıldığı bir bilim merkezi»: A."
       },
       {
        "q": "Harezmî cebir kitabını hangi amaçla yazdığını belirtir?",
        "o": [
         "Yalnızca matematikçilerin merakını gidermek için",
         "Halifenin astronomi çalışmalarına destek olmak için",
         "Miras ve arazi ölçümü gibi sorunları çözmek için"
        ],
        "a": 2,
        "e": "«Miras paylaşımı ve arazi ölçümü gibi gündelik sorunları çözmek için»: C."
       },
       {
        "q": "«Algoritma» sözcüğü nasıl ortaya çıkmıştır?",
        "o": [
         "Hint matematikçilerinin kullandığı bir terimden",
         "Latince çeviride yazarın adının geçtiği biçimden",
         "Harezmî’nin en sevdiği öğrencisinin adından"
        ],
        "a": 1,
        "e": "Lotin tarjimasida muallif nomi «Algoritmi» deb yozilgan: B."
       },
       {
        "q": "Konuşmacıya göre sıfırla ilgili yaygın yanılgı nedir?",
        "o": [
         "Sıfırın Harezmî tarafından icat edildiği",
         "Sıfırın yalnızca Avrupa’da kullanıldığı",
         "Sıfırın hiçbir zaman yaygınlaşmadığı"
        ],
        "a": 0,
        "e": "«Sıfırı Harezmî icat etmedi» — uni hind matematiklari ishlab chiqqan: A."
       },
       {
        "q": "Konuşmacı Harezmî’yi en çok hangi yönüyle öne çıkarmaktadır?",
        "o": [
         "Bütün bilimleri tek başına kuran bir dâhi olmasıyla",
         "Başka kültürlerin bilgisini sistemleştiren bir köprü olmasıyla",
         "Avrupa’ya yerleşip orada eserler veren bir bilgin olmasıyla"
        ],
        "a": 1,
        "e": "«Başka kültürlerin bilgisini alıp onu sistemli hâle getiren… bir köprüydü»: B."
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
      "lv": "B2",
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
      "title": "Tarihin Sıfır Noktası: Göbeklitepe",
      "text": "Şanlıurfa’nın yaklaşık on beş kilometre kuzeydoğusunda bulunan Göbeklitepe, insanlık tarihine ilişkin bildiklerimizi (1) ___ bir keşiftir. Yaklaşık on iki bin yıl önce inşa edilen bu yapılar, bilinen en eski anıtsal tapınak alanı olarak kabul ediliyor. Bu yaşıyla Göbeklitepe, İngiltere’deki ünlü Stonehenge’den yaklaşık altı bin yıl daha (2) ___.\n\nAlanda, yüksekliği beş metreye varan, T biçiminde dikilmiş taşlar bulunuyor. Bu taşların üzerine tilki, yaban domuzu, yılan ve akbaba gibi hayvanların kabartmaları (3) ___. Bazı taşlarda kollar ve eller de açıkça görülebildiği için uzmanlar, bu dikili taşların insan bedenini simgelediğini düşünüyor.\n\nGöbeklitepe’yi bu kadar önemli kılan, yapıldığı dönemdir. Uzun süre, insanların önce yerleşik hayata geçip tarım yaptığı, tapınakları ise (4) ___ inşa ettiği düşünülüyordu. Oysa Göbeklitepe’yi yapanlar henüz tarım yapmayan avcı-toplayıcılardı. Bu da büyük bir ortak inanç projesinin, yerleşik hayatın sonucu değil, belki de (5) ___ olabileceğini gösteriyor.\n\nKazılar 1995 yılında başladı ve alan 2018’de UNESCO Dünya Mirası Listesi’ne alındı. Ancak uzmanlara göre bugüne kadar alanın yalnızca küçük bir bölümü gün ışığına çıkarıldı; yani Göbeklitepe’nin (6) ___ hâlâ toprağın altında.",
      "o": [
       "işlenmiştir",
       "doğrulayan",
       "sırlarının büyük kısmı",
       "eskidir",
       "ancak daha sonra",
       "altüst eden",
       "başlatıcısı",
       "yenidir"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 5,
        "e": "«Bildiklerimizi altüst eden bir keşif» — bilganlarimizni ostin-ustun qilgan kashfiyot. «Doğrulayan» — matn mazmuniga zid."
       },
       {
        "q": "2. boşluk",
        "a": 3,
        "e": "«Altı bin yıl daha eskidir» — olti ming yil qadimiyroq. «Yenidir» — 12 ming yil oldin qurilgani uchun notoʻgʻri."
       },
       {
        "q": "3. boşluk",
        "a": 0,
        "e": "«Kabartmaları işlenmiştir» — boʻrtma tasvirlar oʻyilgan."
       },
       {
        "q": "4. boşluk",
        "a": 4,
        "e": "«Tapınakları ise ancak daha sonra inşa ettiği» — ibodatxonalarni faqat keyinroq qurgan."
       },
       {
        "q": "5. boşluk",
        "a": 6,
        "e": "«Sonucu değil, belki de başlatıcısı» — natijasi emas, balki boshlovchisi."
       },
       {
        "q": "6. boşluk",
        "a": 2,
        "e": "«Sırlarının büyük kısmı hâlâ toprağın altında» — sirlarining katta qismi hali yer ostida. Ortiqcha: «doğrulayan», «yenidir»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
      "o": [
       "Yurt dışında yaşayacağım; üç ay içinde temel düzeyde İspanyolca konuşabilmek istiyorum.",
       "İki haftalık iş seyahatim boyunca kedime bakacak güvenilir bir yer arıyorum.",
       "Bisikletimin vitesi bozuldu; bu hafta sonu tamir ettirmem gerekiyor.",
       "Başka bir şehre taşınıyorum; eşyalarımı paketleyip taşıyacak bir firma arıyorum.",
       "Evde dünya mutfağından yemekler pişirmeyi öğrenmek istiyorum.",
       "Düğünümüz için fotoğraf ve video çekecek birini arıyoruz.",
       "İşten geç döndüğüm akşamlar altı yaşındaki kızıma bakacak birine ihtiyacım var.",
       "Haftada bir evimi düzenli olarak temizleyecek bir hizmet arıyorum.",
       "Babamın eski fotoğraflarını bilgisayara aktarıp dijital bir albüm yapmak istiyorum.",
       "Yeni emekli oldum; yaşıtlarımla birlikte yapabileceğim bir hobi arıyorum."
      ],
      "qs": [
       {
        "q": "PIRIL EV — Haftalık ya da aylık düzenli ev temizliği. Temizlik malzemeleri ekibimizden, siz yalnızca kahvenizi için.",
        "a": 7,
        "e": "Haftalik yoki oylik muntazam uy tozalash: H."
       },
       {
        "q": "HABLA — Yetişkinlere özel yoğun İspanyolca kursu. On iki haftada günlük konuşma düzeyi; sınıflarımız en fazla sekiz kişilik.",
        "a": 0,
        "e": "12 haftada (taxminan 3 oy) ispan tilida kundalik suhbat: A."
       },
       {
        "q": "AN’I YAKALA — Düğün, nişan ve doğum günleri için profesyonel fotoğraf ve kısa film çekimi. Yıpranmış eski fotoğraflarınızı da onarıyoruz.",
        "a": 5,
        "e": "Toʻy uchun foto va video: F. Eski suratlarni taʼmirlash — I (raqamli albom) bilan bir xil emas."
       },
       {
        "q": "PATİ OTEL — Siz yokken dostlarınız bizde! Kedi ve köpekler için günlük bakım, oyun alanı ve size her akşam bir fotoğraf.",
        "a": 1,
        "e": "Siz yoʻqligingizda mushuk va itlarga qarash: B."
       },
       {
        "q": "MİNİK ADIMLAR — Akşam saatlerinde çocuklarınıza evinizde bakım: ödev desteği, oyun ve yemek. Bakıcılarımız deneyimli ve belgeli.",
        "a": 6,
        "e": "Kechki paytda bolaga uyda qarash: G."
       },
       {
        "q": "TEKER USTASI — Vites, fren ve zincir ayarı aynı gün teslim. Cumartesi ve pazar günleri de açığız.",
        "a": 2,
        "e": "Velosiped vitesini oʻsha kuni tuzatish, dam olish kunlari ham ochiq: C."
       },
       {
        "q": "DÜNYA SOFRASI — Her hafta başka bir ülkenin mutfağı: Meksika, Japonya, Hindistan… Malzemeler bizden, öğrendiğiniz tarifler sizin.",
        "a": 4,
        "e": "Har hafta boshqa mamlakat oshxonasi: E."
       },
       {
        "q": "GÜVEN NAKLİYAT — Şehirler arası taşımacılık. Paketleme ekibimiz ve sigortalı araçlarımızla eşyalarınız emin ellerde.",
        "a": 3,
        "e": "Shaharlararo koʻchish, joylash jamoasi bilan: D. Ortiqcha: I va J."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
      "title": "Aklımızı Yanıltan Kısa Yollar",
      "o": [
       "Kalabalığa Uymanın Rahatlığı",
       "Reklamlarda Renklerin Gizli Dili",
       "Kendi Görüşümüzü Doğrulayan Bilgilerin Peşinde",
       "Az Bilenin Fazla Güveni",
       "Harcananı Kurtarma Çabasının Bedeli",
       "Uykusuzluğun Kararlarımıza Etkisi",
       "Akılda Kalanın Gerçek Sanılması",
       "İlk Duyulan Rakamın Gölgesi"
      ],
      "qs": [
       {
        "q": "Bir konuda fikrimizi bir kez oluşturduktan sonra, farkında olmadan yalnızca o fikri destekleyen haberleri okur, karşıt görüşleri ise ya görmezden gelir ya da hemen kusurlu buluruz. Sosyal medya akışları bu eğilimi daha da güçlendirir; çünkü bize zaten beğendiğimiz türden içerikleri gösterir. Sonuçta yanılmış olsak bile kendimizi her geçen gün daha haklı hissederiz.",
        "a": 2,
        "e": "Faqat oʻz fikrimizni tasdiqlaydigan maʼlumotni izlaymiz: C.",
        "h": "I. paragraf"
       },
       {
        "q": "Bir mağazada etiketi «2.000 TL yerine 1.200 TL» olan bir ceket gördüğünüzde, 1.200 lira size makul gelebilir. Oysa ceketin gerçek değeri hakkında hiçbir fikriniz yoktur; zihniniz yalnızca ilk gördüğü sayıyı bir ölçü olarak kullanmıştır. Araştırmalar, tamamen rastgele bir sayının bile sonraki tahminlerimizi etkileyebildiğini gösteriyor.",
        "a": 7,
        "e": "Birinchi koʻrilgan raqam keyingi baholarga taʼsir qiladi: H. Reklama haqida gap bor, lekin ranglar haqida emas (B — chalgʻituvchi).",
        "h": "II. paragraf"
       },
       {
        "q": "Sıkıcı bir filmin ilk yarısını izledikten sonra, «Bilete para verdim» diyerek sonuna kadar oturan çok kişi vardır. Oysa harcanan para geri gelmeyecektir; kalmak yalnızca bir saat daha kaybetmek demektir. Aynı düşünce hatası, başarısız olduğu belli olan bir projeye yıllarca yatırım yapmaya devam eden şirketlerde de görülür.",
        "a": 4,
        "e": "Sarflangan pul va vaqtni «qutqarish» uchun yanada koʻproq yoʻqotish: E.",
        "h": "III. paragraf"
       },
       {
        "q": "Uçak kazaları haberlerde uzun süre konuşulduğu için birçok insan uçmaktan, araba kullanmaktan daha çok korkar. Oysa istatistiklere göre kara yolu yolculuğu çok daha risklidir. Zihnimiz, bir olayın ne kadar sık yaşandığını, onu ne kadar kolay hatırlayabildiğimize göre tahmin eder; çarpıcı ve duygusal görüntüler de bu yüzden gerçeğinden büyük görünür.",
        "a": 6,
        "e": "Esda qolgani haqiqat deb hisoblanadi: G.",
        "h": "IV. paragraf"
       },
       {
        "q": "Yeni bir şehirde iki lokantadan birini seçmeniz gerektiğini düşünün: biri bomboş, diğerinin önünde uzun bir kuyruk var. Çoğumuz hiç düşünmeden kuyruğa gireriz. Belirsizlik anlarında başkalarının davranışını doğru bilgi sayarız. Bu bazen işe yarar, ama herkes aynı yanlışı yaptığında hata da büyüyerek yayılır.",
        "a": 0,
        "e": "Olomonga ergashish qulayligi: A.",
        "h": "V. paragraf"
       },
       {
        "q": "Psikologlar ilginç bir durumu defalarca gözlemlemiştir: bir alanda en az bilgiye sahip olanlar, çoğu zaman kendi becerilerini en çok abartanlardır. Bunun nedeni, hatalarını fark edebilmek için gereken bilginin de onlarda bulunmamasıdır. Uzmanlar ise tam tersine, konunun ne kadar karmaşık olduğunu bildikleri için kendilerini olduğundan daha az yetkin görebilir.",
        "a": 3,
        "e": "Kam biladiganning ortiqcha ishonchi: D. Ortiqcha: B va F.",
        "h": "VI. paragraf"
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "C1",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "Dijital Kimlik: Kimin Elinde?",
      "text": "Bugün çevrim içi dünyada kim olduğumuzu kanıtlamak için çoğunlukla kullanıcı adı ve şifre kullanıyoruz. Bu bilgiler bankaların, devlet kurumlarının ya da şirketlerin merkezi veri tabanlarında saklanıyor. Sorun şu ki bu veri tabanları, içerdikleri bilgi nedeniyle saldırganların en çekici hedefleri arasında yer alıyor. Tek bir sızıntı, milyonlarca kişinin adını, adresini ve kimlik numarasını aynı anda açığa çıkarabiliyor.\n\nBlokzincir teknolojisi bu soruna farklı bir yanıt öneriyor. Blokzincir, tek bir merkezde değil, ağdaki çok sayıda bilgisayarda aynı anda tutulan bir kayıt defteridir. Bilgiler «blok» adı verilen birimler hâlinde saklanır ve her blok, şifreleme yöntemleriyle bir öncekine bağlanır. Bir kaydı değiştirmek isteyen kişinin, o kayıttan sonraki bütün blokları ve ağdaki kopyaların çoğunu aynı anda değiştirmesi gerekir; bu da pratikte neredeyse imkânsızdır. Sistemin güvenilirliği, tek bir sunucuya duyulan güvenden değil, ağın kendisinden kaynaklanır.\n\nBu teknolojiye dayanan «öz egemen kimlik» yaklaşımında, kimlik bilgileri kurumların değil, kişinin kendi dijital cüzdanında saklanır. Üniversite diplomayı, devlet ise kimlik bilgisini dijital olarak imzalar; kişi bu belgeleri gerektiğinde kendisi sunar. Yaklaşımın en dikkat çekici yanı «seçici ifşa» ilkesidir: örneğin bir kişi, doğum tarihini hiç göstermeden yalnızca on sekiz yaşından büyük olduğunu kanıtlayabilir. Böylece üçüncü taraflarla paylaşılan veri miktarı en aza iner.\n\nBazı ülkeler dijital kimlik alanında uzun süredir deneyim biriktiriyor. Estonya’da vatandaşlar dijital kimlik kartlarıyla belgeleri imzalayabiliyor, vergilerini ödeyebiliyor ve birkaç saat içinde çevrim içi şirket kurabiliyor; ülke, kayıtların değiştirilmediğini doğrulamak için zincirleme bir doğrulama teknolojisinden de yararlanıyor. Hindistan’daki Aadhaar projesi ise bir milyardan fazla kişinin biyometrik verisini içeren dünyanın en büyük dijital kimlik sistemlerinden biri. Ancak Aadhaar merkezi bir yapıyla çalıştığı için dağıtık sistemlerden farklı güvenlik riskleri taşıyor.\n\nYine de blokzincir tabanlı kimlikler her sorunu çözmüyor. Avrupa Birliği’nin veri koruma kuralları, kişilere verilerinin silinmesini isteme hakkı tanır; oysa blokzincirin temel özelliği, kayıtların değiştirilememesidir. Bu gerilimi azaltmak için kişisel verilerin zincirin dışında tutulması, zincire yalnızca bu verilerin doğruluğunu gösteren kanıtların yazılması öneriliyor; ancak tartışma sürüyor. Dijital cüzdanının anahtarını kaybeden birinin kimliğine nasıl yeniden ulaşacağı da henüz net bir yanıt bulmuş değil. Üstelik bu alanda uluslararası düzeyde ortak bir yasal çerçeve bulunmuyor; bu da aynı teknolojinin ülkeden ülkeye birbiriyle uyumsuz biçimlerde uygulanmasına yol açıyor.\n\nSonuç olarak teknoloji, tek başına güven inşa edemez. Dijital kimliğin gerçekten kişinin elinde olabilmesi için sağlam yasalara, kullanıcıları bilgilendiren eğitimlere ve teknolojiyle arası iyi olmayanları dışarıda bırakmayan tasarımlara ihtiyaç var.",
      "qs": [
       {
        "q": "Yazara göre merkezi veri tabanlarının temel zayıflığı nedir?",
        "o": [
         "Kullanıcıların şifrelerini sık sık unutması",
         "Tek bir sızıntının pek çok kişinin verisini açığa çıkarması",
         "Devletlerin bu sistemleri hiçbir zaman denetlememesi",
         "Verilerin yalnızca kâğıt üzerinde saklanması"
        ],
        "a": 1,
        "e": "«Tek bir sızıntı, milyonlarca kişinin… bilgisini aynı anda açığa çıkarabiliyor»: B."
       },
       {
        "q": "Metinde sözü edilen «seçici ifşa» ne anlama gelmektedir?",
        "o": [
         "Kurumların hangi kişilere hizmet vereceğini seçmesi",
         "Devletin kimlik kartlarını yalnızca belirli kişilere vermesi",
         "Kişinin yalnızca gereken bilgiyi kanıtlayıp gerisini saklaması",
         "Ağdaki bazı blokların zaman zaman silinebilmesi"
        ],
        "a": 2,
        "e": "Tugʻilgan sanani koʻrsatmasdan faqat 18 yoshdan katta ekanini isbotlash: C."
       },
       {
        "q": "Estonya ile Aadhaar arasındaki farkla ilgili hangisi söylenebilir?",
        "o": [
         "Aadhaar merkezi yapısı nedeniyle farklı riskler taşır.",
         "Estonya’nın sistemi yalnızca yabancılar için geçerlidir.",
         "Aadhaar hiçbir biyometrik veriye dayanmamaktadır.",
         "İki sistem de yalnızca vergi ödemek için kullanılır."
        ],
        "a": 0,
        "e": "«Aadhaar merkezi bir yapıyla çalıştığı için… farklı güvenlik riskleri taşıyor»: A."
       },
       {
        "q": "Silinme hakkıyla ilgili gerilim nasıl azaltılmaya çalışılmaktadır?",
        "o": [
         "Blokzincirin bazı ülkelerde tamamen yasaklanmasıyla",
         "Kullanıcıların hiçbir veriyi paylaşmamasıyla",
         "Bütün zincirin her yıl yeniden yazılmasıyla",
         "Kişisel verilerin zincir dışında tutulmasıyla"
        ],
        "a": 3,
        "e": "Shaxsiy maʼlumot zanjirdan tashqarida, zanjirda faqat isbot: D."
       },
       {
        "q": "Blokzincirde bir kaydı değiştirmek için tek bir kopyayı düzeltmek yeterlidir.",
        "a": 1,
        "e": "Yanlış: keyingi barcha bloklar va koʻp nusxalarni bir vaqtda oʻzgartirish kerak."
       },
       {
        "q": "Estonya’da vatandaşlar şirket kurma işlemlerini çevrim içi yapabilmektedir.",
        "a": 0,
        "e": "Doğru: bir necha soatda onlayn kompaniya ochish mumkin."
       },
       {
        "q": "Aadhaar sistemine kayıtlı kişilerin çoğu bu sistemden memnundur.",
        "a": 2,
        "e": "Verilmemiş: mamnunlik haqida gap yoʻq."
       },
       {
        "q": "Dijital cüzdanının anahtarını kaybeden kişi kimliğine ulaşmakta sorun yaşayabilir.",
        "a": 0,
        "e": "Doğru: bu savolga hali aniq javob topilmagan."
       },
       {
        "q": "Blokzincir tabanlı kimlikler için dünya genelinde ortak bir yasal çerçeve oluşturulmuştur.",
        "a": 1,
        "e": "Yanlış: xalqaro umumiy huquqiy asos yoʻq."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
      "title": "Kalabalıklar İçinde Yalnız",
      "text": "A) Yalnızlık, yalnız olmakla aynı şey değildir. Psikologlar yalnızlığı, kişinin sahip olmak istediği ilişkiler ile gerçekte sahip olduğu ilişkiler arasındaki boşluğun acı veren farkındalığı olarak tanımlar. Bu nedenle bir insan kalabalık bir ailenin ortasında kendini yalnız hissedebilirken, tek başına yaşayan biri hayatından son derece memnun olabilir. Belirleyici olan, ilişkilerin sayısından çok, kişinin onları nasıl deneyimlediğidir.\n\nB) Uzun süren yalnızlık yalnızca ruh hâlini değil, bedeni de etkiler. Araştırmalar kronik yalnızlığın kalp hastalıkları, zayıflayan bağışıklık sistemi ve depresyon riskiyle ilişkili olduğunu gösteriyor. Bazı araştırmacılar, sosyal bağları zayıf olmanın erken ölüm riski üzerindeki etkisini, günde on beş sigara içmenin etkisiyle karşılaştırıyor. Uzmanlara göre bunun bir nedeni, yalnızlığın vücudu sürekli bir tehlike hâlindeymiş gibi tetikte tutması ve stres hormonlarını yükseltmesidir.\n\nC) Yalnızlığın neden yaygınlaştığına dair birçok açıklama var. Şehirleşme, insanları ailelerinden ve doğdukları topluluklardan uzaklaştırıyor; iş için başka şehirlere taşınmak sıradan hâle geliyor. Pek çok ülkede tek kişilik hanelerin oranı hızla artıyor. Yüz yüze görüşmelerin yerini giderek daha fazla ekran üzerinden kurulan iletişim alıyor. Ortaya çıkan tablo çelişkili: insanlık tarihinin en bağlantılı döneminde, kendini yalnız hisseden insanların sayısı da artıyor.\n\nD) Bazı hükümetler yalnızlığı artık bireysel bir dert değil, bir halk sağlığı meselesi olarak görüyor. Birleşik Krallık 2018’de, Japonya ise 2021’de bu konudan sorumlu bir bakanlık görevi oluşturdu. Bazı ülkelerde doktorlar, yalnız hastalarına ilaç yazmanın yanında onları koro, bahçe grubu ya da gönüllülük projeleri gibi topluluk etkinliklerine yönlendiriyor. «Sosyal reçete» adı verilen bu uygulamanın, hem hastaların ruh hâlini iyileştirdiği hem de sağlık hizmetlerine olan yükü azalttığı bildiriliyor.\n\nE) Bireysel düzeyde ise çözüm çoğu zaman sanıldığından daha küçük adımlardan geçiyor. Araştırmacılar, ilişkilerin sayısından çok niteliğinin önemli olduğunu vurguluyor. Komşuyla selamlaşmak, her sabah aynı fırıncıyla birkaç cümle konuşmak ya da haftada bir gönüllü çalışmak gibi küçük ama düzenli temaslar, aidiyet duygusunu güçlendiriyor. Kısacası yalnızlığa karşı mücadele, yalnızca bireylerin değil, mahallelerin, iş yerlerinin ve şehirlerin de sorumluluğunda.",
      "qs": [
       {
        "q": "A paragrafına göre yalnızlık nedir?",
        "o": [
         "Uzun bir süre boyunca kimseyle görüşmemek",
         "Kalabalık ve gürültülü yerlerden hoşlanmamak",
         "Ailesinden uzakta, tek başına yaşamak",
         "İstenen ve yaşanan ilişkiler arasındaki boşluk"
        ],
        "a": 3,
        "e": "«Sahip olmak istediği ilişkiler ile gerçekte sahip olduğu ilişkiler arasındaki boşluğun… farkındalığı»: D."
       },
       {
        "q": "C paragrafında sözü edilen çelişki nedir?",
        "o": [
         "Bağlantının hiç olmadığı kadar artmasına rağmen yalnızlığın da artması",
         "Şehirler büyüdükçe nüfuslarının giderek azalması",
         "Aileler kalabalıklaştıkça üyelerinin birbirinden uzaklaşması",
         "Teknoloji pahalılaşmasına rağmen daha çok insanın ona ulaşması"
        ],
        "a": 0,
        "e": "«En bağlantılı döneminde, kendini yalnız hisseden insanların sayısı da artıyor»: A."
       },
       {
        "q": "«Sosyal reçete» uygulamasında doktorlar ne yapmaktadır?",
        "o": [
         "Yalnız hastalara daha güçlü ilaçlar yazmaktadır.",
         "Hastaların telefon kullanma süresini sınırlamaktadır.",
         "Hastaları topluluk etkinliklerine yönlendirmektedir.",
         "Hastaları uzun süre hastanede gözlem altında tutmaktadır."
        ],
        "a": 2,
        "e": "Koro, bogʻ guruhi, koʻngillilik loyihalariga yoʻnaltirish: C."
       },
       {
        "q": "Yalnızlığın sağlığa etkisinin zararlı bir alışkanlıkla karşılaştırılması",
        "a": 1,
        "e": "B xatbosh — kuniga 15 ta sigaret bilan solishtirish."
       },
       {
        "q": "Devletlerin yalnızlığı bir kamu meselesi olarak ele alması",
        "a": 3,
        "e": "D xatbosh — Buyuk Britaniya va Yaponiya."
       },
       {
        "q": "Küçük ama düzenli gündelik temasların değeri",
        "a": 4,
        "e": "E xatbosh. Ortiqcha: A va C."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Üyesi olduğunuz spor merkezinin müdürlüğünden bir e-posta aldınız:\n\n«Sayın Üyemiz,\n\nSpor merkezimiz, soyunma odalarının yenilenmesi ve yeni ekipmanların kurulması nedeniyle önümüzdeki ayın başından itibaren beş hafta boyunca kapalı kalacaktır.\n\nBu süre içinde üyelerimiz için bazı seçenekler planlıyoruz: parkta açık hava dersleri, yakındaki bir spor salonunda indirimli giriş ya da çevrim içi canlı dersler. Hangi seçeneği tercih edersiniz? Yenileme sırasında başka nelerin değişmesini istersiniz? Görüşleriniz bizim için çok değerli.\n\nSpor Merkezi Müdürlüğü»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Doʻstga xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Shu sport markaziga birga qatnaydigan doʻstingiz Kerem’ga xat yozing: yopilish haqida nima his qilyapsiz va qaysi variantni tanlaysiz.",
      "tr": "Spor merkezine birlikte gittiğiniz arkadaşınız Kerem’e kısa bir e-posta yazınız. Merkezin kapanmasıyla ilgili duygularınızı belirtiniz ve hangi seçeneği tercih ettiğinizi nedeniyle birlikte yazınız.",
      "m": "Selam Kerem! Spor merkezinden gelen e-postayı okudun mu? Beş hafta kapalı kalacakmış. Açıkçası biraz üzüldüm, çünkü tam formumu yakalamıştım. Bence en iyisi parktaki açık hava dersleri; hem temiz hava alırız hem de birlikte gidebiliriz. Çevrim içi dersler bana pek uygun değil, çünkü evde çalışamıyorum. Sen hangisini seçeceksin? Görüşmek üzere!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|kerem"
       ],
       [
        "His-tuygʻu",
        "üzül|sevin|endişe|şaşır|kızgın|mutlu|maalesef|ne yazık"
       ],
       [
        "Tanlov va sabab",
        "tercih|bence|seçe|en iyisi|çünkü|park|çevrim içi|salon"
       ],
       [
        "Savol",
        "sen hangisini|sence|sen de|sen ne"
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
      "d": "Sport markazi rahbariyatiga rasmiy xat yozing: yopilish haqidagi fikringiz, qaysi variantni afzal koʻrishingiz va taʼmirda yana nimalar oʻzgarishini xohlashingiz.",
      "tr": "Spor Merkezi Müdürlüğüne resmî bir e-posta yazınız. Bu durumla ilgili duygularınızı ve hangi seçeneği tercih ettiğinizi belirtiniz; yenileme sırasında başka nelerin değişmesini istediğinizi önerileriyle açıklayınız.",
      "m": "Sayın Spor Merkezi Müdürlüğü,\n\nMerkezimizin yenilenmesiyle ilgili e-postanız için teşekkür ederim. Soyunma odalarının yenilenmesine çok sevindim, çünkü özellikle duşlar uzun zamandır yetersizdi. Ancak beş haftalık bir aranın, benim gibi düzenli spor yapan üyeler için oldukça uzun olduğunu ve emeklerimizin boşa gitmesinden endişe ettiğimizi de belirtmek isterim.\n\nSunduğunuz seçenekler arasında parkta yapılacak açık hava derslerini tercih ediyorum. Bu dersler hem üyeleri bir araya getirir hem de ek bir maliyet gerektirmez. Üstelik açık havada spor yapmak birçok üye için yeni ve eğlenceli bir deneyim olacaktır. Hava koşulları uygun olmadığında ise çevrim içi derslerin devreye girmesi iyi bir çözüm olabilir.\n\nYenileme sırasında bazı değişiklikler yapılmasını da rica ediyorum. Hafta sonu çalışma saatlerinin uzatılması, ağırlık bölümüne daha fazla ekipman eklenmesi ve otoparkın genişletilmesi pek çok üyenin işini kolaylaştıracaktır.\n\nİlginiz için şimdiden teşekkür ederim.\n\nSaygılarımla,\nDeniz Kaya",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|müdürlüğü"
       ],
       [
        "Fikr-tuygʻular",
        "sevindim|üzüldüm|memnun|endişe|ancak|maalesef|ne yazık ki"
       ],
       [
        "Tanlov va sabab",
        "tercih|seçenek|çünkü|hem|uygun"
       ],
       [
        "Takliflar",
        "rica|öner|uzatılması|eklenmesi|genişletilmesi|olmalı|gerek"
       ],
       [
        "Rasmiy yakun",
        "saygılarımla|iyi çalışmalar|teşekkür ederim"
       ]
      ]
     },
     {
      "id": "2",
      "t": "2-topshiriq · Forumga post (blog)",
      "min": 180,
      "max": 200,
      "lv": "B2",
      "d": "Forumga post yozing: «Maktablarda gʻazabni boshqarish va empatiya kabi hissiy koʻnikmalar majburiy fan sifatida oʻqitilishi kerakmi?» Fikringizni dalil va misollar bilan asoslang.",
      "tr": "Eğitim üzerine bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Okullarda öfke yönetimi ve empati gibi duygusal beceriler zorunlu bir ders olarak okutulmalı mı?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Duygular da öğrenilir mi?\n\nMerhaba arkadaşlar! Bir öğretmen olarak bu konuyu uzun zamandır düşünüyorum ve görüşlerimi paylaşmak istiyorum.\n\nBence öfke yönetimi ve empati gibi beceriler okullarda mutlaka öğretilmeli. Çünkü çocuklar matematik ve fen öğrenirken duygularıyla baş etmeyi çoğu zaman tek başına öğrenmek zorunda kalıyor. Örneğin benim sınıfımda, sinirlendiğinde arkadaşlarına bağıran bir öğrenci vardı. Birkaç hafta boyunca nefes alma ve duygularını kelimelerle ifade etme üzerine çalıştık; sonunda kavgalar belirgin biçimde azaldı. Ayrıca empati, zorbalığı önlemenin en etkili yollarından biri. Başkasının ne hissettiğini anlayabilen bir çocuk, sınıf arkadaşını kolay kolay dışlamaz ya da onunla alay etmez. Bu beceriler, ileride iş hayatında ve aile ilişkilerinde de onlara büyük bir avantaj sağlar.\n\nÖte yandan bu dersin zorunlu olmasına karşı çıkanların da haklı olduğu noktalar var. Duygular bir sınavla ölçülemez; not verilen bir ders, öğrencileri samimi olmaya değil, doğru cevabı ezberlemeye yöneltebilir. Üstelik her öğretmen bu konuda eğitim almış değil ve yanlış yürütülen bir ders yarardan çok zarar getirebilir.\n\nSonuç olarak bence bu beceriler okulda öğretilmeli, ama klasik bir ders gibi değil. Not verilmeyen, oyunlara ve gerçek durumlara dayanan, eğitimli öğretmenlerin yürüttüğü haftalık atölyeler en doğru yol olabilir.\n\nSiz ne düşünüyorsunuz? Yorumlarda buluşalım!",
      "need": [
       [
        "Mavzu",
        "duygu|öfke|empati|okul|ders"
       ],
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"
       ],
       [
        "Dalil va misol",
        "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"
       ],
       [
        "Ikkinchi tomon",
        "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz ne düşünüyorsunuz|sizce|yorum|arkadaşlar"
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
      "qs": [
       {
        "q": "Sinirlendiğinizde kendinizi nasıl sakinleştirirsiniz?",
        "kw": "sinir|öfke|sakin|nefes|yürü|müzik|su|konuş|bekle|dışarı|genellikle",
        "m": "Sinirlendiğimde önce hiçbir şey söylemeden birkaç kez derin nefes alıyorum. Eğer mümkünse kısa bir yürüyüşe çıkıyorum ya da kulaklığımı takıp sakin bir müzik dinliyorum. Sakinleştikten sonra konuşmak her zaman daha iyi sonuç veriyor."
       },
       {
        "q": "Boş zamanlarınızı genellikle nasıl değerlendirirsiniz?",
        "kw": "boş zaman|kitap|spor|arkadaş|film|yürü|müzik|aile|hafta sonu|genellikle",
        "m": "Boş zamanlarımda genellikle kitap okuyorum ya da arkadaşlarımla buluşuyorum. Hafta sonları ailemle birlikte şehir dışına, doğaya çıkmayı çok seviyorum. Akşamları da bazen yeni bir film izleyip biraz dinleniyorum."
       },
       {
        "q": "Sizi en son ne mutlu etti?",
        "kw": "mutlu|sevin|geçen|dün|hafta|aile|arkadaş|haber|başar|hediye|çünkü",
        "m": "Geçen hafta beni en çok mutlu eden şey, kardeşimin üniversite sınavını kazandığını öğrenmek oldu. Uzun zamandır çok çalışıyordu. Bütün aile bir araya gelip akşam yemeğinde bu başarıyı kutladık."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "evantrenman",
       "sporsalonu"
      ],
      "lv": "B1",
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|ev|salon|video|bilgisayar|antrenör|ağırlık|mat|spor|egzersiz|yalnız|birlikte|birinci|ikinci|farklı",
        "m": "Birinci resimde evinin salonunda spor yapan genç bir adam görüyorum. Yere bir mat sermiş ve dizüstü bilgisayardaki bir egzersiz videosunu izleyerek çalışıyor. İkinci resimde ise kalabalık bir spor salonu var. Bir antrenör, ağırlık kaldıran bir kadına yardım ediyor. Birinci resimde kişi yalnız ve kendi kendine çalışıyor, ikincisinde ise bir uzmanın desteği ve bol ekipman var."
       },
       {
        "q": "Siz spor yapmayı evde mi, yoksa salonda mı tercih edersiniz? Neden?",
        "kw": "ev|salon|tercih|çünkü|zaman|para|antrenör|motivasyon|rahat|ekipman",
        "m": "Ben spor salonunu tercih ederim, çünkü evde kendimi motive edemiyorum. Salonda başka insanları çalışırken görmek bana enerji veriyor. Ayrıca bir antrenörün hareketlerimi düzeltmesi sakatlanma riskini azaltıyor."
       },
       {
        "q": "Sizce insanlar neden spora başlayıp kısa sürede bırakıyor?",
        "kw": "motivasyon|zaman|yorgun|sonuç|hedef|sabır|alışkanlık|bence|çünkü|hemen",
        "m": "Bence insanlar çok hızlı sonuç bekliyor. İlk haftalarda büyük bir değişiklik göremeyince hayal kırıklığına uğruyorlar. Ayrıca çoğu kişi kendine fazla zor hedefler koyuyor ve kısa sürede yorulup vazgeçiyor."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "kalabalikyalniz"
      ],
      "lv": "B2",
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Sizce insanlar kalabalıklar içinde neden yalnız hissedebilir?",
         "Siz kendinizi yalnız hissettiğinizde ne yaparsınız?",
         "Teknoloji insanları birbirine yaklaştırıyor mu, yoksa uzaklaştırıyor mu?"
        ],
        "kw": "yalnız|kalabalık|kafe|telefon|arkadaş|sohbet|teknoloji|sosyal medya|yakın|uzak|aile|ilişki|konuş|ekran",
        "m": "Resimde kalabalık bir kafe görüyorum. Masaların çoğunda arkadaş grupları oturmuş, gülerek sohbet ediyor. Ama köşedeki bir masada genç bir kadın tek başına oturuyor ve telefonuna bakıyor. Yüzünde biraz hüzünlü bir ifade var.\n\nBence insanlar kalabalıklar içinde de yalnız hissedebilir, çünkü yalnızlık etrafımızdaki insan sayısıyla değil, kurduğumuz bağların derinliğiyle ilgilidir. Yeni bir şehre taşınan ya da kendini anlaşılmamış hisseden biri, yüzlerce insanın arasında bile yalnız olabilir.\n\nBen kendimi yalnız hissettiğimde genellikle eski bir arkadaşımı arıyorum ya da ailemi ziyaret ediyorum. Bazen de dışarı çıkıp yürüyorum, çünkü hareket etmek ruh hâlimi değiştiriyor.\n\nTeknolojinin iki yönlü bir etkisi olduğunu düşünüyorum. Bir yandan başka ülkelerdeki sevdiklerimizle her gün görüntülü konuşabiliyoruz; bu büyük bir şans. Öte yandan yanımızdaki insanlarla konuşmak yerine ekranlara bakıyoruz. Sonuç olarak teknoloji bizi uzaktakilere yaklaştırırken, yakındakilerden uzaklaştırabiliyor."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
      "qs": [
       {
        "q": "«Dört günlük çalışma haftası yaygınlaştırılmalı mı?»",
        "pro": [
         "Dinlenen çalışanlar daha verimli ve daha az hasta olur.",
         "Aileye ve kişisel gelişime daha çok zaman kalır.",
         "İşe gidiş gelişin azalması trafiği ve çevre kirliliğini azaltır."
        ],
        "con": [
         "Hastaneler ve mağazalar gibi her gün açık olması gereken sektörlere uymaz.",
         "Kalan günlerde iş yükü ve stres artabilir.",
         "Küçük işletmeler için maliyetler yükselebilir."
        ],
        "kw": "dört gün|çalışma|hafta|verim|dinlen|aile|stres|maliyet|sektör|işletme|trafik|esnek|bence|öte yandan",
        "m": "Dört günlük çalışma haftası, son yıllarda pek çok ülkede denenen ve hem çalışanların hem de işverenlerin ilgisini çeken bir uygulama. Bu fikri savunanlar, dinlenmiş çalışanların daha verimli olduğunu ve daha az hastalandığını söylüyor. Bazı deneylerde şirketlerin üretkenliğinin düşmediği, hatta arttığı görülmüş. Ayrıca çalışanlara ailelerine, hobilerine ve kendilerini geliştirmeye daha çok zaman kalıyor; işe gidiş gelişin azalması da trafiği ve çevre kirliliğini hafifletiyor.\n\nÖte yandan bu modelin her sektöre uygun olmadığını da kabul etmek gerekir. Hastaneler, marketler ya da toplu taşıma gibi alanlar haftanın her günü çalışmak zorunda. Bunun yanında aynı işin dört güne sıkıştırılması, kalan günlerde stresi artırabilir. Küçük işletmeler için de ek personel çalıştırmak ciddi bir maliyet anlamına gelebilir.\n\nBence dört günlük çalışma haftası herkese zorla uygulanmamalı, ama uygun sektörlerde teşvik edilmeli. Şirketler önce deneme süreçleriyle başlayabilir, sonuçları ölçüp kendi yapılarına göre karar verebilir. Sonuç olarak amaç daha az çalışmak değil, daha akıllıca ve daha sağlıklı çalışmak olmalı."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b13",
   "tr": "13. Bilet",
   "uz": "13-bilet · Madaniyat va anʼanalar",
   "l": {
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Kahveyi genellikle şekerli içmeyi severim.",
         "Az şekerli olsun lütfen, yanında da su.",
         "Bu fincanlar büyükannemden kaldı."
        ],
        "a": 1,
        "e": "Savol: «Kahveniz nasıl olsun?» (qahvangiz qanday boʻlsin?) — B: kam shakarli, yonida suv. A — umumiy odat, buyurtma emas.",
        "audio": {
         "cast": {
          "Ayşe": "f"
         },
         "lines": [
          [
           "Ayşe",
           "Kahveniz nasıl olsun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Bayramda bütün aile köyde toplanacağız.",
         "Geçen bayram çok güzel hediyeler aldık.",
         "Bayram namazı sabah erkenden kılınıyor."
        ],
        "a": 0,
        "e": "Savol: «Bayramda nereye gidiyorsunuz?» (bayramda qayerga borasizlar?) — A: butun oila qishloqda yigʻilamiz.",
        "audio": {
         "cast": {
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Bayramda nereye gidiyorsunuz?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Konser salonu şehrin tam merkezinde.",
         "Bu grubun bütün şarkılarını ezbere biliyorum.",
         "Maalesef biletler bir saatte tükenmiş."
        ],
        "a": 2,
        "e": "Savol: «Konsere bilet alabildin mi?» (konsertga chipta ola oldingmi?) — C: afsuski, chiptalar bir soatda tugab qolibdi.",
        "audio": {
         "cast": {
          "Oya": "f"
         },
         "lines": [
          [
           "Oya",
           "Konsere bilet alabildin mi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Tabii, ama önce annemden tarifini isteyeyim.",
         "Mantı en sevdiğim yemeklerden biridir.",
         "Dün akşam çok güzel bir lokantaya gittik."
        ],
        "a": 0,
        "e": "Savol: «Bu akşam bize mantı yapar mısın?» (bugun kechqurun bizga manti qilib berasanmi?) — A: albatta, avval onamdan retseptini soʻray.",
        "audio": {
         "cast": {
          "Cem": "m"
         },
         "lines": [
          [
           "Cem",
           "Bu akşam bize mantı yapar mısın?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Müze pazartesi günleri kapalı oluyor.",
         "Çok, özellikle eski el yazmaları etkileyiciydi.",
         "Müze kartımı geçen yıl almıştım."
        ],
        "a": 1,
        "e": "Savol: «Müzeyi beğendin mi?» (muzey yoqdimi?) — B: juda, ayniqsa eski qoʻlyozmalar taʼsirli edi.",
        "audio": {
         "cast": {
          "Ece": "f"
         },
         "lines": [
          [
           "Ece",
           "Müzeyi beğendin mi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Babam bu oyunu bana yedi yaşında öğretti.",
         "Tavla tahtası salondaki dolabın içinde.",
         "Bu akşam olmaz, ama yarın bir el oynarız."
        ],
        "a": 2,
        "e": "Savol: «Bir el tavla oynayalım mı?» (bir qoʻl nard oʻynaymizmi?) — C: bugun boʻlmaydi, ertaga oʻynaymiz.",
        "audio": {
         "cast": {
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Bir el tavla oynayalım mı?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Düğün temmuzda, deniz kenarında olacak.",
         "Gelinlik gerçekten çok şık ve sadeydi.",
         "Düğünlerde genellikle halay çekilir."
        ],
        "a": 0,
        "e": "Savol: «Düğün ne zaman ve nerede?» (toʻy qachon va qayerda?) — A: iyulda, dengiz boʻyida.",
        "audio": {
         "cast": {
          "Gül": "f"
         },
         "lines": [
          [
           "Gül",
           "Düğün ne zaman ve nerede?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Bu kitabı geçen hafta bir sahaftan aldım.",
         "Açıkçası pek sayılmaz, daha çok film izliyorum.",
         "Kitapçı akşam dokuza kadar açık oluyor."
        ],
        "a": 1,
        "e": "Savol: «Çok kitap okur musun?» (koʻp kitob oʻqiysanmi?) — B: rostini aytsam, unchalik emas, koʻproq kino koʻraman.",
        "audio": {
         "cast": {
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "Çok kitap okur musun?"
          ]
         ]
        }
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B2",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "audio": {
       "cast": {
        "Spiker": "f"
       },
       "lines": [
        [
         "Spiker",
         "Sabırla ilgili en sık anlatılan hikâyelerden biri, bambu yetiştiren bir çiftçiyle ilgilidir."
        ],
        [
         "Spiker",
         "Çiftçi tohumu toprağa eker, her gün sular ve gübreler. Ama ilk yıl topraktan tek bir filiz bile çıkmaz. İkinci, üçüncü ve dördüncü yıl da durum değişmez."
        ],
        [
         "Spiker",
         "Komşuları onunla alay eder, boşuna emek harcadığını söyler. Çiftçi ise hiçbir şey söylemeden işine devam eder."
        ],
        [
         "Spiker",
         "Beşinci yılın baharında küçük bir filiz görünür ve inanılmaz bir hızla büyümeye başlar. Yalnızca altı hafta içinde boyu yirmi metreyi aşar."
        ],
        [
         "Spiker",
         "Peki bambu altı haftada mı bu kadar büyümüştür? Hayır. Görünmeyen beş yıl boyunca toprağın altında, bu boyu taşıyacak güçlü bir kök ağı oluşturmuştur. O kökler olmasaydı, hızlı büyüme de mümkün olmazdı."
        ],
        [
         "Spiker",
         "Bilim insanları bu hikâyenin bazı ayrıntılarının abartıldığını hatırlatıyor; yine de anlattığı ders geçerliliğini koruyor: emeğin sonuçları çoğu zaman hemen görünmez, ama boşa gitmez."
        ]
       ]
      },
      "qs": [
       {
        "q": "Bambu, ekildikten birkaç ay sonra filiz vermeye başlamıştır.",
        "a": 1,
        "e": "Yanlış: toʻrt yil davomida bitta ham nihol chiqmagan."
       },
       {
        "q": "Çiftçi, sonuç göremediği yıllarda da bambuyla ilgilenmeyi sürdürmüştür.",
        "a": 0,
        "e": "Doğru: har kuni sugʻorgan va oʻgʻitlagan."
       },
       {
        "q": "Komşular, çiftçinin sabrını takdir edip onu desteklemiştir.",
        "a": 1,
        "e": "Yanlış: uni masxara qilishgan."
       },
       {
        "q": "Bambunun hızlı büyümesi, yıllarca oluşturduğu kökler sayesinde mümkün olmuştur.",
        "a": 0,
        "e": "Doğru: koʻrinmas besh yil ichida kuchli ildizlar hosil boʻlgan."
       },
       {
        "q": "Bilim insanları hikâyenin bütün ayrıntılarının doğru olduğunu söylemektedir.",
        "a": 1,
        "e": "Yanlış: baʼzi tafsilotlar boʻrttirilganini eslatishadi."
       },
       {
        "q": "Hikâyeye göre emeğin sonuçları her zaman hemen görülür.",
        "a": 1,
        "e": "Yanlış: natijalar koʻpincha darhol koʻrinmaydi."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
      "o": [
       "Ekranlardan uzaklaşıp yüz yüze oyunlara dönmek",
       "Bir el sanatının sabır öğretmesi",
       "Aile mutfağının unutulmaya yüz tutması",
       "Elle yazılmış bir mektubun değeri",
       "Çocukluk mahallesinin değişen yüzü",
       "Eski tariflerin yeni kuşağa taşınması"
      ],
      "audio": {
       "cast": {
        "Selma": "f",
        "Burak": "m",
        "Leyla": "f",
        "Emre": "m"
       },
       "lines": [
        [
         "Selma",
         "Babaannem geçen yıl vefat ettiğinde, mutfaktaki bir çekmecede onun eski bir defterini bulduk. İçinde elli yıl boyunca yazdığı tarifler vardı; bazılarının kenarına notlar düşmüştü. Ben de bu tarifleri tek tek deneyip fotoğraflıyorum ve kuzenlerimle paylaşıyorum. Böylece onun yemekleri yalnızca bizim sofralarımızda değil, çocuklarımızın sofralarında da yaşayacak."
        ],
        [
         "Burak",
         "Arkadaşlarla buluştuğumuzda herkes telefonuna gömülüyordu. Bir gün birimiz eski bir kutu oyunu getirdi ve o akşam saatlerce güldük. Şimdi her cuma, mahalledeki bir kafede toplanıp masa oyunları oynuyoruz. Kural basit: telefonlar masanın ortasındaki bir sepete konuyor."
        ],
        [
         "Leyla",
         "Bir yıl önce ebru kursuna başladım. İlk haftalarda boyalar hep birbirine karışıyor, istediğim deseni bir türlü yapamıyordum. Hocam bana acele etmememi, suyun kendi ritmini beklememi söyledi. Şimdi işten yorgun döndüğümde birkaç ebru yapmak, bana hiçbir şeyin vermediği bir sakinlik veriyor; aceleyle hiçbir güzel şeyin yapılamayacağını öğrendim."
        ],
        [
         "Emre",
         "Uzun zamandır yurt dışında yaşayan bir arkadaşıma doğum gününde e-posta yerine el yazısıyla bir mektup gönderdim. İki hafta sonra beni aradı ve mektubu okurken ağladığını söyledi. Bir mesajı silip yeniden yazmak bu kadar kolayken, kâğıda dökülen her kelimenin ne kadar özenle seçildiğini o zaman fark ettim."
        ]
       ]
      },
      "qs": [
       {
        "q": "1. konuşmacı (Selma)",
        "a": 5,
        "e": "Buvisining eski retseptlarini yangi avlodga yetkazyapti: F. C — unutilish haqida emas, aksincha saqlash haqida."
       },
       {
        "q": "2. konuşmacı (Burak)",
        "a": 0,
        "e": "Telefonlardan uzoqlashib stol oʻyinlariga qaytish: A."
       },
       {
        "q": "3. konuşmacı (Leyla)",
        "a": 1,
        "e": "Ebru unga sabrni oʻrgatgan: B."
       },
       {
        "q": "4. konuşmacı (Emre)",
        "a": 3,
        "e": "Qoʻlda yozilgan xatning qadri: D. Ortiqcha: C va E."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
      "map": {
       "w": 370,
       "h": 200,
       "gate": {
        "t": "Giriş",
        "x": 0,
        "y": 92,
        "w": 22,
        "h": 16
       },
       "paths": [
        [
         22,
         100,
         358,
         100
        ],
        [
         185,
         100,
         185,
         8
        ],
        [
         185,
         100,
         185,
         194
        ]
       ],
       "marks": [
        {
         "t": "Saat Kulesi",
         "x": 185,
         "y": 100,
         "r": 14
        }
       ],
       "img": {
        "src": "img/mock/b13-kroki.jpg",
        "w": 1000,
        "h": 562,
        "alt": "Kroki: eski şehir — batıda Giriş, ortadan Çarşı Caddesi, meydanda Saat Kulesi, kuzeye Kule Sokağı, güneye Han Sokağı; A–H harfli binalar"
       },
       "boxes": [
        {
         "l": "A",
         "x": 34,
         "y": 40,
         "w": 84,
         "h": 48
        },
        {
         "l": "B",
         "x": 34,
         "y": 112,
         "w": 84,
         "h": 48
        },
        {
         "l": "C",
         "x": 262,
         "y": 40,
         "w": 84,
         "h": 48
        },
        {
         "l": "D",
         "x": 262,
         "y": 112,
         "w": 84,
         "h": 48
        },
        {
         "l": "E",
         "x": 122,
         "y": 8,
         "w": 50,
         "h": 52
        },
        {
         "l": "F",
         "x": 198,
         "y": 8,
         "w": 50,
         "h": 52
        },
        {
         "l": "G",
         "x": 122,
         "y": 140,
         "w": 50,
         "h": 52
        },
        {
         "l": "H",
         "x": 198,
         "y": 140,
         "w": 50,
         "h": 52
        }
       ]
      },
      "audio": {
       "cast": {
        "Kaan": "m"
       },
       "lines": [
        [
         "Kaan",
         "Eski şehir turumuza hoş geldiniz! Şu anda batıdaki girişteyiz ve Çarşı Caddesi boyunca doğuya doğru yürüyeceğiz."
        ],
        [
         "Kaan",
         "Caddeye girer girmez sağınızdaki eski taş bina şehir müzesi. Müzenin tam karşısındaki bina ise restorasyonda olduğu için şu an kapalı."
        ],
        [
         "Kaan",
         "Meydana geldiğimizde saat kulesini göreceksiniz. Buradan sola, yani kuzeye, Kule Sokağı’na dönüyoruz. Sokağın sağındaki bina geleneksel kahve evi; Türk kahvesini burada közde pişiriyorlar."
        ],
        [
         "Kaan",
         "Kahve evinin tam karşısındaki bina ise şehrin en eski sahafı. Nadir kitaplar arıyorsanız mutlaka uğrayın."
        ],
        [
         "Kaan",
         "Şimdi meydana dönüp Han Sokağı’ndan güneye iniyoruz. Solunuzdaki büyük bina tarihî han; bugün el sanatları çarşısı olarak kullanılıyor."
        ],
        [
         "Kaan",
         "Son olarak meydana dönün ve caddeden doğuya devam edin. Caddenin sonunda solunuzda kalan bina kent tiyatrosu."
        ]
       ]
      },
      "qs": [
       {
        "q": "Şehir müzesi",
        "a": 1,
        "e": "Gʻarbdan sharqqa yurganda darhol oʻngdagi (janubdagi) bino: B. A — roʻparasi, taʼmirda."
       },
       {
        "q": "Kahve evi",
        "a": 5,
        "e": "Maydondan shimolga burilganda koʻchaning oʻng (sharq) tomoni: F."
       },
       {
        "q": "Sahaf",
        "a": 4,
        "e": "Qahvaxonaning roʻparasi (gʻarb tomoni): E."
       },
       {
        "q": "Tarihî han",
        "a": 7,
        "e": "Janubga tushganda chapdagi (sharqdagi) katta bino: H."
       },
       {
        "q": "Kent tiyatrosu",
        "a": 2,
        "e": "Koʻchaning oxirida chapdagi (shimoldagi) bino: C. Ortiqcha: A, D, G."
       }
      ]
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Selin Hanım’a göre evlilik yaşının yükselmesinin başlıca nedeni nedir?",
        "o": [
         "Gençlerin evliliğe tamamen karşı olması",
         "Eğitim süresinin uzaması ve ekonomik kaygılar",
         "Ailelerin evliliğe artık izin vermemesi"
        ],
        "a": 1,
        "e": "«Eğitim süresi uzadı… iş bulmak ve ev sahibi olmak zorlaştı»: B.",
        "h": "1-suhbat · Nega kech turmush quramiz?",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Selin Hanım": "f"
         },
         "lines": [
          [
           "Sunucu",
           "Selin Hanım, son yıllarda insanların daha geç evlendiğini görüyoruz. Bu bir evlilik karşıtlığı mı?"
          ],
          [
           "Selin Hanım",
           "Hayır, araştırmalar gençlerin büyük çoğunluğunun hâlâ evlenmek istediğini gösteriyor. Değişen, zamanlama. Eğitim süresi uzadı; üniversiteden sonra yüksek lisans yapanların sayısı arttı. Ayrıca iş bulmak ve ev sahibi olmak eskisinden çok daha zor."
          ],
          [
           "Sunucu",
           "Peki bazı insanlar neden hiç evlenmemeyi seçiyor?"
          ],
          [
           "Selin Hanım",
           "En sık duyduğumuz gerekçe, doğru kişiyi bulamamak ve mutsuz bir evlilik yerine yalnız yaşamayı tercih etmek. Toplumun bu tercihe bakışı da artık eskisi kadar sert değil."
          ],
          [
           "Sunucu",
           "Aşkın bilimsel bir açıklaması var mı?"
          ],
          [
           "Selin Hanım",
           "Aşkın ilk aşamasında beyinde dopamin gibi maddeler artıyor; bu da kişinin dikkatini sevdiği insana yoğunlaştırıyor ve ona bağlanmasını kolaylaştırıyor. Ama uzun süreli bir ilişkiyi ayakta tutan şey kimyadan çok, saygı ve emek."
          ]
         ]
        }
       },
       {
        "q": "Selin Hanım’a göre dopamin artışının etkisi nedir?",
        "o": [
         "Kişinin mantıklı düşünme gücünü artırması",
         "Dikkatin sevilen kişiye yoğunlaşması",
         "Uzun ilişkileri tek başına ayakta tutması"
        ],
        "a": 1,
        "e": "«Kişinin dikkatini sevdiği insana yoğunlaştırıyor»: B. C — buni u «kimyadan çok, saygı ve emek» deydi."
       },
       {
        "q": "Mehmet Bey’e göre artçı depremler hakkında hangisi doğrudur?",
        "o": [
         "Ana depremden her zaman daha büyüktür.",
         "Zamanla sıklığı ve büyüklüğü azalır.",
         "Yalnızca ana depremden sonraki gün yaşanır."
        ],
        "a": 1,
        "e": "«Zaman geçtikçe hem sayıları hem de büyüklükleri azalıyor»: B.",
        "h": "2-suhbat · Zilziladan keyin",
        "audio": {
         "cast": {
          "Gül": "f",
          "Mehmet Bey": "m"
         },
         "lines": [
          [
           "Gül",
           "Mehmet Bey, geçen haftaki depremden sonra hâlâ sarsıntılar hissediyoruz. Daha büyük bir deprem mi geliyor?"
          ],
          [
           "Mehmet Bey",
           "Anlıyorum, bu çok korkutucu. Hissettikleriniz büyük olasılıkla artçı depremler. Ana depremden sonra yer kabuğu yeni dengesini ararken bu küçük sarsıntılar oluşur. Genellikle ana depremden daha küçüktürler ve zaman geçtikçe hem sayıları hem de büyüklükleri azalır."
          ],
          [
           "Gül",
           "Ne kadar sürebilir?"
          ],
          [
           "Mehmet Bey",
           "Büyük depremlerden sonra haftalarca, hatta aylarca sürebilir. Ancak daha büyük bir depremin olmayacağını kesin olarak söyleyemeyiz; bu yüzden hasarlı binalara girmemek çok önemli."
          ],
          [
           "Gül",
           "Peki evde ne yapmalıyız?"
          ],
          [
           "Mehmet Bey",
           "Ağır eşyaları duvara sabitleyin ve kapının yanında su, el feneri, ilaç ve belgelerinizin bulunduğu bir deprem çantası hazır tutun. Ailenizle deprem sonrası nerede buluşacağınızı da önceden kararlaştırın."
          ]
         ]
        }
       },
       {
        "q": "Mehmet Bey’in önerilerinden biri hangisidir?",
        "o": [
         "Sarsıntı durana kadar balkonda beklemek",
         "Hasarlı binaya eşyalarını almak için girmek",
         "Ailece önceden bir buluşma yeri belirlemek"
        ],
        "a": 2,
        "e": "«Ailenizle deprem sonrası nerede buluşacağınızı… kararlaştırın»: C. B — aksincha, shikastlangan binoga kirmaslik kerak."
       },
       {
        "q": "Usta Tolga Bey’e göre ebrunun en zor yanı nedir?",
        "o": [
         "Boyaların çok pahalı olması",
         "Suyun ve boyanın kontrol edilememesi",
         "Desenlerin tamamen önceden çizilmesi"
        ],
        "a": 1,
        "e": "«Su sizin dediğinizi yapmaz… onu yönetemezsiniz, ona uyarsınız»: B.",
        "h": "3-suhbat · Ebru ustasi",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Tolga": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Tolga Bey, otuz yıldır ebru yapıyorsunuz. Bu sanatı bilmeyenlere nasıl anlatırsınız?"
          ],
          [
           "Tolga",
           "Ebru, kıvamlı bir suyun yüzeyine boyaları serpip onlarla desen oluşturma ve bu deseni kâğıda aktarma sanatı. Her ebru tektir; aynı deseni ikinci kez yapamazsınız."
          ],
          [
           "Sunucu",
           "En zor yanı ne?"
          ],
          [
           "Tolga",
           "Su sizin dediğinizi yapmaz. Boyanın nasıl dağılacağını tam olarak kontrol edemezsiniz; onu yönetemezsiniz, ona uyarsınız. Öğrencilerime ilk öğrettiğim şey sabır."
          ],
          [
           "Sunucu",
           "Ebru 2014’te UNESCO listesine alındı. Bu ne değiştirdi?"
          ],
          [
           "Tolga",
           "İlgi arttı, özellikle gençler arasında. Ama asıl mesele, ustadan çırağa aktarılan bilginin devam etmesi. Bir kitaptan ya da videodan öğrenilemeyecek incelikler var; onlar ancak yan yana çalışarak öğrenilir."
          ]
         ]
        }
       },
       {
        "q": "Tolga Bey’e göre ebrunun geleceği için asıl önemli olan nedir?",
        "o": [
         "Bilginin ustadan çırağa aktarılmaya devam etmesi",
         "Ebru videolarının internette çoğalması",
         "Ebrunun yalnızca müzelerde sergilenmesi"
        ],
        "a": 0,
        "e": "«Asıl mesele, ustadan çırağa aktarılan bilginin devam etmesi»: A."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "audio": {
       "cast": {
        "Selin Hanım": "f"
       },
       "lines": [
        [
         "Selin Hanım",
         "Bugün sık sorulan bir soruyu ele alacağız: ekrandan okumak, kâğıttan okumakla aynı şey mi?"
        ],
        [
         "Selin Hanım",
         "Önce e-kitabı tanımlayalım. E-kitap, basılı bir kitabın içeriğini telefon, tablet, bilgisayar ya da özel okuma cihazları gibi dijital araçlarla okunabilir hâle getiren bir yayın biçimidir."
        ],
        [
         "Selin Hanım",
         "E-kitapların yaygınlaşmasının temel nedeni, mobil cihazların hayatımızın her alanına girmesidir. Yüzlerce kitabı cebinizde taşıyabilir, gece yarısı bile birkaç saniyede yeni bir kitaba ulaşabilirsiniz. Yazı boyutunu büyütebilmek, görme sorunu yaşayanlar için de büyük bir kolaylık."
        ],
        [
         "Selin Hanım",
         "Peki anlama açısından durum nasıl? Son yıllarda yapılan pek çok araştırmanın sonuçlarını birleştiren çalışmalar ilginç bir eğilim gösteriyor: özellikle bilgi içeren metinlerde, okuyucular basılı metni ekrandakinden biraz daha iyi anlıyor. Bu fark, okuyucu zaman baskısı altındayken daha da belirginleşiyor."
        ],
        [
         "Selin Hanım",
         "Araştırmacılar bunu ekranda okurken daha hızlı ve yüzeysel taramaya eğilimli olmamızla açıklıyor. Üstelik okuyucular ekranda ne kadar iyi anladıklarını olduğundan fazla tahmin ediyor."
        ],
        [
         "Selin Hanım",
         "Hikâye anlatan metinlerde ise iki ortam arasında belirgin bir fark bulunmuyor. Yani sorun ekranın kendisinden çok, ekranda nasıl okuduğumuzla ilgili."
        ],
        [
         "Selin Hanım",
         "Çevresel etki de sanıldığı kadar basit değil. Bir okuma cihazının üretimi önemli miktarda kaynak gerektirir; cihaz ancak uzun yıllar boyunca çok sayıda kitap okumak için kullanıldığında basılı kitaba göre çevre dostu hâle gelir."
        ],
        [
         "Selin Hanım",
         "Sonuç olarak mesele bir tercih yapmak değil, amaca uygun ortamı seçmek: dikkat gerektiren bir ders kitabı için kâğıt, yolculukta bir roman için ekran pekâlâ iyi bir seçim olabilir."
        ]
       ]
      },
      "qs": [
       {
        "q": "Konuşmacıya göre e-kitapların yaygınlaşmasının temel nedeni nedir?",
        "o": [
         "Basılı kitapların giderek pahalılaşması",
         "Mobil cihazların hayatın her alanına girmesi",
         "Kütüphanelerin birer birer kapanması"
        ],
        "a": 1,
        "e": "«Temel nedeni, mobil cihazların hayatımızın her alanına girmesidir»: B."
       },
       {
        "q": "Araştırmalara göre bilgi içeren metinlerde hangi sonuç görülmektedir?",
        "o": [
         "Ekranda okunan metin her zaman daha iyi anlaşılır.",
         "Basılı metin ekrandakinden biraz daha iyi anlaşılır.",
         "İki ortam arasında hiçbir fark bulunmamaktadır."
        ],
        "a": 1,
        "e": "Maʼlumot beruvchi matnlarda bosma matn biroz yaxshiroq tushuniladi: B. C — hikoya matnlari uchun."
       },
       {
        "q": "Zaman baskısı farkı nasıl etkilemektedir?",
        "o": [
         "Farkı daha belirgin hâle getirmektedir.",
         "Farkı tamamen ortadan kaldırmaktadır.",
         "Ekranda okuyanların lehine çevirmektedir."
        ],
        "a": 0,
        "e": "«Bu fark, okuyucu zaman baskısı altındayken daha da belirginleşiyor»: A."
       },
       {
        "q": "Konuşmacıya göre ekranda okurken yaşanan sorunlardan biri hangisidir?",
        "o": [
         "Gözlerin kalıcı olarak zarar görmesi",
         "Metinlerin cihazda sık sık kaybolması",
         "Anlama düzeyini olduğundan fazla tahmin etmek"
        ],
        "a": 2,
        "e": "«Ne kadar iyi anladıklarını olduğundan fazla tahmin ediyor»: C."
       },
       {
        "q": "Konuşmacının çevresel etki hakkındaki görüşü nedir?",
        "o": [
         "E-kitaplar her durumda çevre dostudur.",
         "Cihaz uzun süre kullanılırsa çevre dostu olabilir.",
         "Basılı kitaplar çevreye hiçbir zarar vermez."
        ],
        "a": 1,
        "e": "Qurilma koʻp yillar koʻp kitob uchun ishlatilsagina ekologik foydali: B."
       },
       {
        "q": "Konuşmacının vardığı sonuç nedir?",
        "o": [
         "Okullarda yalnızca basılı kitaplar kullanılmalıdır.",
         "E-kitaplar basılı kitapların yerini tamamen alacaktır.",
         "Okuma amacına göre uygun ortam seçilmelidir."
        ],
        "a": 2,
        "e": "«Mesele bir tercih yapmak değil, amaca uygun ortamı seçmek»: C."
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
      "lv": "B2",
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
      "title": "Bir Fincan Kahvenin Hatırı",
      "text": "Türk kahvesi, yalnızca bir içecek değil; yüzyıllardır sohbetin, misafirperverliğin ve dostluğun (1) ___ bir gelenektir. Kahvenin İstanbul’a on altıncı yüzyılda geldiği ve kısa sürede şehirde ilk kahvehanelerin açıldığı (2) ___. Bu mekânlar zamanla yalnızca kahve içilen yerler olmaktan çıkmış; insanların haberleştiği, kitap okuduğu ve tartıştığı birer buluşma noktasına dönüşmüştür.\n\nTürk kahvesini diğer kahvelerden ayıran, hazırlanış biçimidir. Çok ince çekilmiş kahve, soğuk su ve isteğe göre şekerle birlikte cezvede yavaş yavaş pişirilir; süzülmeden, (3) ___ fincana dökülür. Yanında mutlaka bir bardak su, çoğu zaman da lokum ikram edilir. Suyun kahveden önce içilmesi, ağzı temizleyerek kahvenin tadının daha iyi (4) ___ sağlar.\n\nKahve, toplumsal hayatın önemli anlarında da yer alır. Kız isteme geleneğinde gelin adayının pişirdiği kahve, ailelerin tanışmasının bir parçasıdır. «Bir fincan kahvenin kırk yıl hatırı vardır» sözü ise küçük bir iyiliğin bile (5) ___ anlatır.\n\nTürk kahvesi kültürü ve geleneği, 2013 yılında UNESCO’nun İnsanlığın Somut Olmayan Kültürel Mirası Listesi’ne alındı. Bu karar, geleneğin yalnızca korunmasına değil, dünyanın dört bir yanında (6) ___ da katkı sağladı.",
      "o": [
       "unutulmaması gerektiğini",
       "köpüğüyle birlikte",
       "tanınmasına",
       "simgesi olan",
       "alınmasını",
       "bilinmektedir",
       "unutulabileceğini",
       "süzülerek"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 3,
        "e": "«Dostluğun simgesi olan bir gelenek» — doʻstlik ramzi boʻlgan anʼana."
       },
       {
        "q": "2. boşluk",
        "a": 5,
        "e": "«…açıldığı bilinmektedir» — maʼlum."
       },
       {
        "q": "3. boşluk",
        "a": 1,
        "e": "«Süzülmeden, köpüğüyle birlikte fincana dökülür» — koʻpigi bilan. «Süzülerek» — oldingi «süzülmeden» ga zid."
       },
       {
        "q": "4. boşluk",
        "a": 4,
        "e": "«Tadının daha iyi alınmasını sağlar» — taʼmini yaxshiroq his qilishni taʼminlaydi."
       },
       {
        "q": "5. boşluk",
        "a": 0,
        "e": "«Küçük bir iyiliğin bile unutulmaması gerektiğini anlatır» — kichik yaxshilik ham unutilmasligi kerak."
       },
       {
        "q": "6. boşluk",
        "a": 2,
        "e": "«Dünyanın dört bir yanında tanınmasına da katkı sağladı» — tanilishiga. Ortiqcha: «unutulabileceğini», «süzülerek»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
      "o": [
       "Hafta sonu çocuklarımla birlikte katılabileceğimiz bir sanat atölyesi arıyorum.",
       "Şehirdeki bütün müzelere indirimli girebileceğim bir kart istiyorum.",
       "Geleneksel Türk müziği aletlerinden birini çalmayı öğrenmek istiyorum.",
       "Eski kitaplarımı satıp yerine başka kitaplar almak istiyorum.",
       "Yazın açık havada film izleyebileceğim bir yer arıyorum.",
       "Türk mutfağının yöresel yemeklerini bir ustadan öğrenmek istiyorum.",
       "Kendi yazdığım öyküleri başkalarıyla paylaşıp yorum almak istiyorum.",
       "Halk danslarına ilgi duyuyorum ve bir topluluğa katılmak istiyorum.",
       "Doğum günü için arkadaşlarımla tiyatro gösterisine gitmek istiyoruz.",
       "Çocuğumun yaz tatilinde yabancı dil pratiği yapabileceği bir kamp arıyorum."
      ],
      "qs": [
       {
        "q": "SAZ EVİ — Bağlama ve kanun derslerine kayıtlar başladı. Hiç nota bilmeyenler için başlangıç grupları; haftada iki akşam.",
        "a": 2,
        "e": "Saz va qonun darslari: C."
       },
       {
        "q": "YILDIZLI SİNEMA — Temmuz ve ağustos boyunca her cuma akşamı parkta açık hava gösterimleri. Minderinizi getirmeyi unutmayın.",
        "a": 4,
        "e": "Yozda parkda ochiq havoda kino: E."
       },
       {
        "q": "KÜLTÜR KART — Tek kartla şehirdeki on iki müzeye bir yıl boyunca yarı fiyatına girin. Öğrencilere ek indirim.",
        "a": 1,
        "e": "Oʻn ikki muzeyga chegirmali kirish: B."
       },
       {
        "q": "KALEM VE KÂĞIT — Her ay toplanan yazarlık grubumuzda üyeler öykülerini okuyor, birbirine görüş bildiriyor. Yeni üyelere kapımız açık.",
        "a": 6,
        "e": "Hikoyalarini oʻqib, fikr oladigan guruh: G."
       },
       {
        "q": "SAHAF KÖŞESİ — Okunmuş kitaplarınızı getirin, değerini biz belirleyelim; dilerseniz para, dilerseniz başka kitap alın.",
        "a": 3,
        "e": "Eski kitoblarni sotish yoki almashtirish: D."
       },
       {
        "q": "MİNİK RESSAMLAR — Cumartesi sabahları ebeveyn ve çocuklar için birlikte boyama ve seramik atölyesi.",
        "a": 0,
        "e": "Ota-ona va bolalar uchun shanba ustaxonasi: A."
       },
       {
        "q": "ANADOLU SOFRASI — Usta aşçılarımızdan Gaziantep, Hatay ve Karadeniz mutfağının yöresel yemeklerini öğrenin.",
        "a": 5,
        "e": "Usta oshpazlardan mahalliy taomlar: F."
       },
       {
        "q": "HALAY TOPLULUĞU — Halk oyunları ekibimize her yaştan yeni üye arıyoruz. Deneyim şart değil; provalar salı ve perşembe.",
        "a": 7,
        "e": "Xalq raqslari jamoasi: H. Ortiqcha: I (teatr) va J (til lageri)."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
      "title": "Bir Şehrin Görünmeyen Hafızası",
      "o": [
       "Turizmin Geleneği Sahneye Dönüştürmesi",
       "Kayıt Altına Alınan Sesler",
       "Ustadan Çırağa Geçemeyen Bilgi",
       "Bir Kahvehanede Hayat Bulan Anlatı Sanatı",
       "Mimarinin Değişen Yüzü",
       "Kaybolmaya Yüz Tutan Ağızlar",
       "Ortak Sofranın Birleştirici Gücü",
       "Mevsimleri Karşılayan Kutlamalar"
      ],
      "qs": [
       {
        "q": "Eskiden kahvehanelerde, tek başına sahneye çıkan bir anlatıcı, elinde yalnızca bir mendil ve bir sopayla saatlerce hikâye anlatırdı. Farklı karakterleri sesini değiştirerek canlandırır, dinleyicilerini bazen güldürür bazen düşündürürdü. Meddah adı verilen bu sanatçılar, televizyon ve sinemanın yaygınlaşmasıyla neredeyse ortadan kalktı; bugün yalnızca birkaç kişi bu geleneği sürdürmeye çalışıyor.",
        "a": 3,
        "e": "Qahvaxonada hikoya aytuvchi meddah sanʼati: D.",
        "h": "I. paragraf"
       },
       {
        "q": "Bir bakır ustası, mesleğini otuz yılda, ustasının yanında çalışarak öğrendiğini anlatıyor. Ancak bugün çırak bulmakta zorlanıyor; gençler bu uzun ve zahmetli öğrenme sürecine sabır göstermek yerine daha hızlı para kazandıran işleri tercih ediyor. Usta, kendisinden sonra atölyesinin kapanacağından endişe ediyor.",
        "a": 2,
        "e": "Ustadan shogirdga oʻtmayotgan bilim: C.",
        "h": "II. paragraf"
       },
       {
        "q": "Bazı köylerde düğünlerde ve bayramlarda kazanlarda saatlerce pişirilen keşkek, bütün köylünün katkısıyla hazırlanır. Kimi buğdayı getirir, kimi eti, kimi odunu. Yemek pişerken davullar çalınır, herkes sırayla kazanı karıştırır. Uzmanlar bu geleneğin bir yemekten çok, topluluğu bir arada tutan bir dayanışma biçimi olduğunu vurguluyor.",
        "a": 6,
        "e": "Hamma birga tayyorlaydigan keşkek — umumiy dasturxon birlashtiradi: G.",
        "h": "III. paragraf"
       },
       {
        "q": "Her yıl mayıs ayının başında kutlanan Hıdrellez, baharın gelişini ve doğanın uyanışını simgeler. İnsanlar o gece dileklerini kâğıda yazıp bir gül ağacının dibine bırakır, ateşin üzerinden atlar. Benzer kutlamalar farklı adlarla Balkanlardan Orta Asya’ya kadar geniş bir coğrafyada yaşatılıyor.",
        "a": 7,
        "e": "Bahor kelishini nishonlash: H.",
        "h": "IV. paragraf"
       },
       {
        "q": "Dil bilimciler, Anadolu’nun bazı köylerinde yalnızca yaşlıların kullandığı kelimelerin ve söyleyiş biçimlerinin hızla kaybolduğunu belirtiyor. Okul, televizyon ve göç nedeniyle gençler standart dili konuşuyor; büyükanne ve büyükbabaların kullandığı pek çok kelime ise onlarla birlikte yok olma tehlikesiyle karşı karşıya.",
        "a": 5,
        "e": "Yoʻqolib borayotgan shevalar: F.",
        "h": "V. paragraf"
       },
       {
        "q": "Bu kaybın önüne geçmek için bazı üniversiteler, köy köy dolaşarak yaşlıların anlattığı masalları, türküleri ve hatıraları kaydediyor. Toplanan binlerce saatlik ses kaydı dijital bir arşivde saklanıyor ve araştırmacıların erişimine açılıyor. Böylece bir gün konuşulmayacak olsalar bile, bu seslerin hiç değilse kaydı kalacak.",
        "a": 1,
        "e": "Yozib olinayotgan ovozlar — raqamli arxiv: B. Ortiqcha: A va E.",
        "h": "VI. paragraf"
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "C1",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "Kuşaklar Arasında Müzik",
      "text": "Bir ailede üç kuşağın aynı arabada yolculuk yaptığını düşünün. Büyükanne radyoda eski bir türkü çalmasını isterken, anne doksanlı yılların pop şarkılarını açmak ister; arka koltuktaki genç ise kulaklığını takıp kendi listesini dinlemeyi tercih eder. Bu tablo, müzik zevklerinin yalnızca kişisel değil, aynı zamanda kuşaksal olduğunu gösteriyor.\n\nAraştırmalar, insanların müzik zevkinin büyük ölçüde on üç ile yirmi dört yaş arasında şekillendiğini ortaya koyuyor. Bu dönemde dinlenen şarkılar, kimlik arayışının, ilk arkadaşlıkların ve güçlü duyguların yaşandığı yıllarla iç içe geçtiği için hafızada özel bir yer ediniyor. Bu yüzden pek çok yetişkin, ömrü boyunca gençlik yıllarının müziğine geri dönüyor ve «eskiden şarkılar daha güzeldi» diye düşünüyor.\n\nKuşaklar arasındaki farkı belirleyen yalnızca yaş değil, müziğe erişim biçimidir. Plak ve kaset döneminde bir albümü satın almak bir emek ve yatırım gerektiriyordu; bu nedenle dinleyiciler bir albümü baştan sona, defalarca dinler, şarkı sözlerini ezberlerdi. Dijital platformlar ise milyonlarca şarkıyı tek bir dokunuşla erişilebilir kıldı. Bu bolluk, dinleyicinin keşfetme olanağını genişletirken, bir şarkıyla kurulan bağı da çoğu zaman anlık ve yüzeysel hâle getirdi. Bugün pek çok şarkının ilk otuz saniyesinde dinleyiciyi yakalamak zorunda olması, şarkı yapısını bile değiştirmiş durumda.\n\nSosyal medya ise müziğin işlevini dönüştürdü. Gençler artık müziği yalnızca dinlemiyor; kısa videolarla dans ediyor, yorumluyor ve onu kendilerini ifade etmenin bir aracı olarak kullanıyor. Bu süreçte bir şarkının popülerliği çoğu zaman müzikal niteliğinden çok, platformların algoritmalarına bağlı hâle geliyor. Öte yandan aynı platformlar, unutulmuş eski şarkıları da beklenmedik biçimde yeniden gündeme taşıyabiliyor; otuz yıl önceki bir şarkının bir gecede gençler arasında yeniden popüler olması artık şaşırtıcı değil.\n\nKuşaklar arasında köprü kuran örnekler de az değil. Eski şarkıların yeni düzenlemeleri ya da halk müziğiyle elektronik müziği birleştiren projeler, farklı yaşlardan dinleyicileri bir araya getirebiliyor. Ancak bu karşılaşmalar çoğu zaman tesadüfi kalıyor ve sistemli bir kültürel aktarıma dönüşmüyor.\n\nSonuç olarak her kuşağın müziği, kendi döneminin teknolojik, ekonomik ve toplumsal koşullarının bir yansımasıdır. Önemli olan bu farkları bir çatışma alanı olarak değil, karşılıklı bir zenginleşme fırsatı olarak görmektir.",
      "qs": [
       {
        "q": "Metne göre insanların gençlik yıllarının müziğine geri dönmesinin nedeni nedir?",
        "o": [
         "O yıllarda müziğin teknik kalitesinin daha yüksek olması",
         "Bu şarkıların güçlü duygular yaşanan yıllarla iç içe geçmesi",
         "Yetişkinlerin yeni şarkılara ulaşmakta zorlanması",
         "Eski şarkıların radyolarda daha sık çalınması"
        ],
        "a": 1,
        "e": "Bu qoʻshiqlar kuchli tuygʻular yillari bilan chambarchas bogʻlangan: B."
       },
       {
        "q": "Plak ve kaset döneminde dinleme alışkanlıkları nasıldı?",
        "o": [
         "Dinleyiciler şarkıların yalnızca başını dinlerdi.",
         "Albümler emek gerektirdiği için defalarca dinlenirdi.",
         "Müzik çoğunlukla canlı konserlerde dinlenirdi.",
         "Dinleyiciler her gün yeni sanatçılar keşfederdi."
        ],
        "a": 1,
        "e": "Albom olish mehnat talab qilgani uchun uni qayta-qayta tinglashgan: B."
       },
       {
        "q": "Dijital platformların şarkı yapısı üzerindeki etkisi nedir?",
        "o": [
         "Şarkıların giderek uzamasına yol açmıştır.",
         "Şarkı sözlerinin önemini artırmıştır.",
         "Şarkıların açılışını daha çarpıcı olmaya zorlamıştır.",
         "Albümlerin baştan sona dinlenmesini kolaylaştırmıştır."
        ],
        "a": 2,
        "e": "«İlk otuz saniyesinde dinleyiciyi yakalamak zorunda olması, şarkı yapısını bile değiştirmiş»: C."
       },
       {
        "q": "Kuşakları buluşturan projelerle ilgili yazarın görüşü nedir?",
        "o": [
         "Bu projeler kültürel aktarımı tamamen sağlamaktadır.",
         "Bu projeler yalnızca gençlerin ilgisini çekmektedir.",
         "Bu projeler eski müziğin unutulmasına yol açmaktadır.",
         "Bu projeler köprü kurar, ama sistemli bir aktarım sağlamaz."
        ],
        "a": 3,
        "e": "«Çoğu zaman tesadüfi kalıyor ve sistemli bir kültürel aktarıma dönüşmüyor»: D."
       },
       {
        "q": "Araştırmalara göre müzik zevki büyük ölçüde ergenlik ve gençlik yıllarında şekillenir.",
        "a": 0,
        "e": "Doğru: 13–24 yosh oraligʻida."
       },
       {
        "q": "Metne göre sosyal medya yalnızca yeni şarkıların popüler olmasını sağlamaktadır.",
        "a": 1,
        "e": "Yanlış: unutilgan eski qoʻshiqlarni ham qaytaradi."
       },
       {
        "q": "Bugün bir şarkının popülerliği çoğu zaman algoritmalarla da ilişkilidir.",
        "a": 0,
        "e": "Doğru: «algoritmalarına bağlı hâle geliyor»."
       },
       {
        "q": "Gençlerin çoğu artık hiç albüm satın almamaktadır.",
        "a": 2,
        "e": "Verilmemiş: bu haqda maʼlumot yoʻq."
       },
       {
        "q": "Yazara göre kuşaklar arasındaki müzik farkı bir çatışma kaynağı olarak görülmelidir.",
        "a": 1,
        "e": "Yanlış: oʻzaro boyish imkoniyati sifatida."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
      "title": "Göç ve Çok Kültürlü Toplumlar",
      "text": "A) Göç, insanlık tarihi kadar eskidir. İnsanlar yüzyıllar boyunca daha iyi bir yaşam, güvenlik ya da yeni fırsatlar aramak için doğdukları topraklardan ayrılmış; gittikleri yerlerde yeni kültürel etkileşimler ve ekonomik ilişkiler kurmuştur. Günümüzde ekonomik eşitsizlikler, iklim değişikliği, eğitim ve iş olanakları gibi etkenler bir araya geldiği için göç hareketleri hem daha yoğun hem de daha karmaşık hâle gelmiştir. Pek çok sosyolog, göçün artık istisnai bir durum değil, küresel dünyanın kalıcı bir özelliği olduğunu vurgulamaktadır.\n\nB) Göçmenlerin yeni topluma uyum sağlaması, çok kültürlü bir yapının sağlıklı işlemesi için büyük önem taşır. Ancak uyum, yalnızca göçmenlerden beklenen tek yönlü bir çaba değildir. Ev sahibi toplumun da farklılıklara açık olması, eğitim, sağlık ve iş olanaklarına eşit erişim sağlaması gerekir. Araştırmalar, dil kurslarına erken erişimin ve çocukların okula hızla dahil edilmesinin uyum sürecini belirgin biçimde kolaylaştırdığını göstermektedir.\n\nC) Göçün ekonomik etkileri de sıklıkla tartışılır. Kimileri göçmenlerin iş piyasasında rekabeti artırdığını ve ücretleri düşürdüğünü öne sürer. Oysa pek çok çalışma, göçmenlerin çoğu zaman yerli iş gücünün tercih etmediği alanlarda çalıştığını, yeni işletmeler kurarak istihdam yarattığını ve yaşlanan nüfusa sahip ülkelerde iş gücü açığını kapattığını ortaya koymaktadır. Etkiler, ülkenin ekonomik yapısına ve uygulanan politikalara göre önemli farklılıklar gösterir.\n\nD) Çok kültürlülüğün en görünür yüzü gündelik hayattır. Bir şehrin pazarında farklı ülkelerin baharatları satılır, sokaklarında birçok dil duyulur, mutfakları birbirinden etkilenir. Bu çeşitlilik toplumsal yaşamı zenginleştirirken, ön yargılar ve iletişim sorunları da gerilimlere yol açabilir. Uzmanlara göre bu gerilimleri azaltmanın en etkili yolu, farklı grupların okul, iş yeri ve mahalle gibi ortak alanlarda düzenli olarak bir araya gelmesidir; çünkü ön yargılar çoğu zaman tanımadığımız insanlara yöneliktir.\n\nE) Göçmenlerin ikinci ve üçüncü kuşakları ise genellikle iki kültür arasında bir köprü işlevi görür. Evde ailelerinin dilini konuşup okulda yaşadıkları ülkenin dilini öğrenen bu gençler, kimi zaman «nereye ait olduklarını» sorgulasalar da iki kültürün değerlerini bir araya getirebilen bir kimlik geliştirebilirler. Bu kimliğin bir eksiklik değil, bir zenginlik olarak görülmesi, çok kültürlü toplumların geleceği açısından belirleyicidir.",
      "qs": [
       {
        "q": "A paragrafına göre sosyologlar göçü nasıl değerlendirmektedir?",
        "o": [
         "Yalnızca doğal afet dönemlerine özgü bir olgu olarak",
         "Küresel dünyanın kalıcı bir özelliği olarak",
         "Önümüzdeki yıllarda sona erecek bir eğilim olarak",
         "Yalnızca ekonomik nedenlere bağlı bir hareket olarak"
        ],
        "a": 1,
        "e": "«Göçün artık istisnai bir durum değil, küresel dünyanın kalıcı bir özelliği olduğunu»: B."
       },
       {
        "q": "B paragrafına göre uyum süreci nasıl tanımlanmaktadır?",
        "o": [
         "Yalnızca göçmenlerin yerine getirmesi gereken bir görev",
         "Ev sahibi toplumun da sorumluluk aldığı iki yönlü bir süreç",
         "Devletin hiçbir rol oynamadığı bireysel bir çaba",
         "Yalnızca dil öğrenmekle tamamlanan bir süreç"
        ],
        "a": 1,
        "e": "«Tek yönlü bir çaba değildir… ev sahibi toplumun da…»: B. Ikki savolda bir xil harf — tasodif emas, mazmunga qarang."
       },
       {
        "q": "D paragrafına göre ön yargıları azaltmanın en etkili yolu nedir?",
        "o": [
         "Farklı grupların ortak alanlarda buluşması",
         "Göçmenlerin ayrı mahallelerde yaşamasının sağlanması",
         "Farklı kültürlerin festivallerinin yasaklanması",
         "Yalnızca medyada tanıtım kampanyaları yapılması"
        ],
        "a": 0,
        "e": "«Ortak alanlarda düzenli olarak bir araya gelmesi»: A."
       },
       {
        "q": "Göçmenlerin ekonomiye etkisine ilişkin farklı görüşler ve araştırma bulguları",
        "a": 2,
        "e": "C xatbosh — iqtisodiy taʼsir."
       },
       {
        "q": "İki kültür arasında büyüyen gençlerin kimlik arayışı",
        "a": 4,
        "e": "E xatbosh — ikkinchi va uchinchi avlod."
       },
       {
        "q": "Dil kurslarına erken erişimin uyumu kolaylaştırdığını gösteren araştırmalar",
        "a": 1,
        "e": "B xatbosh. Ortiqcha: A va D."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Belediye Kültür Müdürlüğünden bir e-posta aldınız:\n\n«Sayın Mahalle Sakinimiz,\n\nMahallenizdeki eski sinema binası, uzun süredir kullanılmıyordu. Binayı yenileyerek bir kültür merkezine dönüştürmeyi planlıyoruz. Merkezde bir kütüphane, sergi salonu, atölyeler ve küçük bir sahne bulunacak.\n\nMerkezde hangi etkinliklerin düzenlenmesini istersiniz? Çalışma saatleri ve ücretler konusunda önerileriniz nelerdir? Görüşlerinizi bizimle paylaşmanızı rica ederiz.\n\nBelediye Kültür Müdürlüğü»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Doʻstga xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Shu mahallada oʻsgan, hozir boshqa shaharda yashovchi doʻstingiz Selin’ga xat yozing: yangilik haqida nima his qilyapsiz va markazda nima boʻlishini xohlaysiz.",
      "tr": "Bu mahallede birlikte büyüdüğünüz ve şimdi başka bir şehirde yaşayan arkadaşınız Selin’e kısa bir e-posta yazınız. Bu haberle ilgili duygularınızı ve merkezde neler olmasını istediğinizi anlatınız.",
      "m": "Sevgili Selin, sana çok güzel bir haberim var! Çocukken birlikte gittiğimiz eski sinema kültür merkezine dönüşecekmiş. Çok heyecanlandım, çünkü bina yıllardır boş duruyordu ve hep üzülüyordum. Bence orada film gösterimleri yine yapılmalı, bir de çocuklar için resim atölyesi açılmalı. Bayramda gelince birlikte gideriz, değil mi? Sevgiler!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|selin"
       ],
       [
        "His-tuygʻu",
        "heyecan|sevin|mutlu|üzül|şaşır|harika|güzel"
       ],
       [
        "Istak",
        "bence|olmalı|açılmalı|yapılmalı|isterim|keşke|olsun"
       ],
       [
        "Savol",
        "değil mi|sence|sen de|sen ne"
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
      "d": "Madaniyat boshqarmasiga rasmiy xat yozing: loyiha haqidagi fikringiz, qanday tadbirlar boʻlishini xohlashingiz va ish vaqti hamda narxlar boʻyicha takliflaringiz.",
      "tr": "Belediye Kültür Müdürlüğüne resmî bir e-posta yazınız. Projeyle ilgili görüşlerinizi belirtiniz; merkezde hangi etkinliklerin düzenlenmesini istediğinizi ve çalışma saatleri ile ücretler konusundaki önerilerinizi açıklayınız.",
      "m": "Sayın Belediye Kültür Müdürlüğü,\n\nMahallemizdeki eski sinema binasının kültür merkezine dönüştürülmesi haberini büyük bir memnuniyetle okudum. Yıllardır boş duran ve her geçen gün biraz daha yıpranan bu tarihî binanın yeniden hayat bulması, mahallemiz için çok değerli bir adım olacaktır. Ancak yenileme sırasında binanın eski cephesinin korunmasını özellikle rica ediyorum.\n\nMerkezde öncelikle film gösterimlerinin sürdürülmesini öneriyorum; böylece binanın geçmişi de yaşatılmış olur. Bunun yanında çocuklar için resim ve müzik atölyeleri, yaşlılar için el sanatları kursları ve yerel sanatçıların eserlerini sergileyebileceği bir salon düzenlenebilir.\n\nÇalışma saatlerinin, işten dönenlerin de yararlanabilmesi için akşam dokuza kadar uzatılmasını rica ediyorum. Ayrıca öğrenciler ve emekliler için ücretlerin indirimli olması, merkezin herkes tarafından kullanılmasını sağlayacaktır. Hafta sonları da açık olması büyük bir kolaylık olur.\n\nİlginiz için şimdiden teşekkür ederim.\n\nSaygılarımla,\nCan Yıldız",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|müdürlüğü"
       ],
       [
        "Fikr",
        "memnuniyet|sevin|değerli|olumlu|güzel|ancak|endişe"
       ],
       [
        "Tadbirlar",
        "atölye|gösterim|kurs|sergi|konser|etkinlik"
       ],
       [
        "Vaqt va narx",
        "saat|ücret|indirim|ücretsiz|akşam|hafta sonu"
       ],
       [
        "Rasmiy yakun",
        "saygılarımla|iyi çalışmalar|teşekkür ederim"
       ]
      ]
     },
     {
      "id": "2",
      "t": "2-topshiriq · Forumga post (blog)",
      "min": 180,
      "max": 200,
      "lv": "B2",
      "d": "Forumga post yozing: «Globallashuv mahalliy madaniyatlarga tahdid soladimi?» Fikringizni dalil va misollar bilan asoslang.",
      "tr": "Kültür üzerine bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Küreselleşme yerel kültürleri tehdit ediyor mu?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Küresel köyde yerel kalmak\n\nMerhaba arkadaşlar! Kültür ve gelenekler konusuna ilgi duyan biri olarak bu soruya kendi gözlemlerimle cevap vermek istiyorum.\n\nBence küreselleşme yerel kültürler için gerçek bir risk taşıyor. Dünyanın her yerinde aynı markalardan giyiniyor, aynı dizileri izliyor ve aynı şarkıları dinliyoruz. Örneğin benim şehrimde eskiden her mahallede bir aşçı dükkânı vardı; bugün onların yerini büyük zincir restoranlar aldı. Gençler büyükannelerinin bildiği türküleri, yemekleri ve hatta bazı kelimeleri artık bilmiyor. Bu kayıp, yavaş ve sessiz olduğu için çoğu zaman fark edilmiyor; fark edildiğinde ise genellikle iş işten geçmiş oluyor.\n\nÖte yandan küreselleşmenin yerel kültürleri tanıtmak için büyük bir fırsat sunduğunu da kabul etmeliyiz. Sosyal medya sayesinde küçük bir köyde yapılan bir halı ya da yöresel bir yemek bütün dünyada tanınabiliyor. Bazı genç girişimciler, geleneksel el sanatlarını internette satarak hem bu sanatları yaşatıyor hem de para kazanıyor. Turistler de bir ülkenin yerel kültürünü merak ettikçe, o kültüre sahip çıkmak için yeni bir neden doğuyor.\n\nSonuç olarak küreselleşme kendi başına bir tehdit değil; asıl mesele, ona nasıl yaklaştığımız. Kendi kültürümüzü bilir ve sahiplenirsek, küresel dünyada onu kaybetmek yerine tanıtabiliriz.\n\nSiz ne düşünüyorsunuz? Yorumlarda buluşalım!",
      "need": [
       [
        "Mavzu",
        "küresel|kültür|gelenek|yerel"
       ],
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"
       ],
       [
        "Dalil va misol",
        "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"
       ],
       [
        "Ikkinchi tomon",
        "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz ne düşünüyorsunuz|sizce|yorum|arkadaşlar"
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
      "qs": [
       {
        "q": "Ailenizde bayramları nasıl geçirirsiniz?",
        "kw": "bayram|aile|ziyaret|yemek|büyük|akraba|hediye|sabah|toplan|tatlı",
        "m": "Bayramlarda sabah erkenden kalkıp önce büyüklerimizi ziyaret ediyoruz ve ellerini öpüyoruz. Öğle yemeğinde bütün aile bir araya geliyor, annem en güzel yemeklerini hazırlıyor. Çocuklara da küçük hediyeler ve harçlık veriyoruz."
       },
       {
        "q": "Ülkenizin en sevdiğiniz geleneksel yemeği nedir? Neden?",
        "kw": "yemek|pilav|lezzet|sev|aile|tarif|geleneksel|çünkü|annem|özel",
        "m": "En sevdiğim geleneksel yemek pilav. Özellikle hafta sonları ailece büyük bir kazanda pişiriyoruz. Bence onu özel yapan şey yalnızca lezzeti değil, herkesin aynı sofrada toplanmasına vesile olması."
       },
       {
        "q": "Hangi tür müzikleri dinlemekten hoşlanırsınız?",
        "kw": "müzik|şarkı|pop|klasik|türkü|dinle|sev|çünkü|sanatçı|konser",
        "m": "Genellikle pop ve halk müziği dinlemeyi seviyorum. Yolculuk yaparken türküler bana çocukluğumu hatırlatıyor. Çalışırken ise sözsüz, sakin müzikler tercih ediyorum, çünkü dikkatimi dağıtmıyor."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "kahvehane",
       "modernkafe"
      ],
      "lv": "B1",
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|kahvehane|kafe|tavla|çay|bilgisayar|telefon|yaşlı|genç|geleneksel|modern|sohbet|birinci|ikinci|farklı",
        "m": "Birinci resimde geleneksel bir kahvehane görüyorum. Yaşlı adamlar ince belli bardaklarda çay içiyor ve tavla oynuyor; birbirleriyle yüksek sesle sohbet ediyorlar. İkinci resimde ise modern bir kafe var. Gençler dizüstü bilgisayarlarıyla çalışıyor ya da telefonlarına bakıyor, ortam daha sessiz. Birinci mekân insanları bir araya getirirken, ikincisinde herkes kendi dünyasında gibi görünüyor."
       },
       {
        "q": "Siz arkadaşlarınızla buluşmak için nasıl bir mekânı tercih edersiniz?",
        "kw": "tercih|kafe|kahvehane|sessiz|sohbet|arkadaş|rahat|çünkü|genellikle|ucuz",
        "m": "Ben arkadaşlarımla genellikle sakin ve küçük kafelerde buluşmayı tercih ediyorum. Çok kalabalık ve gürültülü yerlerde rahatça sohbet edemiyoruz. Bazen de parkta yürüyüş yapıp sohbet ediyoruz."
       },
       {
        "q": "Sizce eski alışkanlıklar neden yavaş yavaş kayboluyor?",
        "kw": "teknoloji|hız|zaman|genç|şehir|alışkanlık|değiş|bence|çünkü|telefon",
        "m": "Bence en önemli neden hayatın hızlanması. İnsanların artık uzun sohbetlere ya da oyunlara zamanı yok. Ayrıca teknoloji, yüz yüze görüşmelerin yerini büyük ölçüde mesajlaşmaya bıraktı."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "ebru"
      ],
      "lv": "B2",
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Sizce geleneksel sanatlar neden giderek daha az insan tarafından yapılıyor?",
         "Siz geleneksel bir sanatı öğrenmek ister misiniz? Hangisini ve neden?",
         "Bu sanatların yaşatılması için neler yapılabilir?"
        ],
        "kw": "ebru|usta|çırak|gelenek|sanat|sabır|genç|öğren|kurs|destek|devlet|okul|kaybol|yaşat",
        "m": "Resimde yaşlı bir ebru ustası ve genç bir kadın görüyorum. Usta, suyun üzerindeki renkli boyalarla bir desen oluşturuyor; genç kadın da onu dikkatle izliyor ve not alıyor. Sanırım ustasından bu sanatı öğreniyor.\n\nBence geleneksel sanatların azalmasının en önemli nedeni, öğrenmenin uzun yıllar ve çok sabır gerektirmesi. Gençler daha hızlı sonuç veren ve daha çok para kazandıran işleri tercih ediyor. Ayrıca bu sanatlarla yapılan ürünler fabrika ürünlerine göre pahalı olduğu için satmak zorlaşıyor.\n\nBen ebru öğrenmeyi çok isterim. Çünkü hem çok estetik bir sanat hem de insanı sakinleştirdiğini düşünüyorum. Yoğun bir günün sonunda suyla ve renklerle uğraşmak bana iyi gelir.\n\nBu sanatların yaşatılması için okullarda tanıtıcı atölyeler düzenlenebilir. Devlet, ustalara çırak yetiştirmeleri için destek verebilir. Bunun yanında sosyal medya, bu sanatları gençlere sevdirmek için çok etkili bir araç olabilir; böylece eski bir gelenek yeni kuşaklarla yaşamaya devam eder."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
      "qs": [
       {
        "q": "«Tarihî binalar her durumda korunmalı mı, yoksa şehirlerin ihtiyaçlarına göre yerlerini yeni yapılara bırakabilir mi?»",
        "pro": [
         "Tarihî binalar bir şehrin hafızası ve kimliğidir.",
         "Bir kez yıkılan tarihî yapı bir daha geri getirilemez.",
         "Korunan tarihî bölgeler turizm ve ekonomi için de değerlidir."
        ],
        "con": [
         "Büyüyen şehirlerin konut ve ulaşım ihtiyaçları da önemlidir.",
         "Bazı eski binalar deprem açısından güvenli değildir.",
         "Restorasyon çok pahalıdır ve kamu kaynaklarını zorlar."
        ],
        "kw": "tarih|bina|koru|yık|hafıza|kimlik|turizm|güvenli|deprem|restorasyon|maliyet|şehir|ihtiyaç|bence|öte yandan",
        "m": "Tarihî binaların korunması meselesi, geçmişe duyduğumuz saygı ile bugünün ihtiyaçları arasında bir denge kurmayı gerektiriyor. Bu binaların mutlaka korunması gerektiğini savunanlar, onların bir şehrin hafızası ve kimliği olduğunu söylüyor. Gerçekten de bir kez yıkılan tarihî bir yapı bir daha asla geri getirilemez. Üstelik iyi korunmuş tarihî bölgeler turistleri çekerek şehir ekonomisine de önemli bir katkı sağlıyor.\n\nÖte yandan şehirlerin büyüdüğünü ve insanların konut, ulaşım ve okul gibi ihtiyaçlarının arttığını da görmezden gelemeyiz. Ayrıca bazı eski binalar deprem açısından ciddi risk taşıyor ve içlerinde yaşayanların güvenliği her şeyden önce gelmeli. Restorasyon da çoğu zaman yeni bir bina yapmaktan çok daha pahalı.\n\nBence tarihî değeri gerçekten yüksek olan yapılar her durumda korunmalı, gerekirse güçlendirilerek yeni işlevler kazandırılmalı; örneğin eski bir han kütüphaneye ya da müzeye dönüştürülebilir. Ancak her eski binayı tarihî eser saymak da gerçekçi değil. Uzmanların belirleyeceği açık kriterlerle hangi binaların korunacağına karar verilirse hem geçmişimizi kaybetmemiş hem de şehirlerimizi yaşanabilir kılmış oluruz."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b14",
   "tr": "14. Bilet",
   "uz": "14-bilet · Kashfiyot va adolat",
   "l": {
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Öğretmen ödevleri cuma günü topluyor.",
         "Henüz değil, son bölümü bu gece bitireceğim.",
         "Bu projeyi grupça hazırlamamız gerekiyordu."
        ],
        "a": 1,
        "e": "Savol: «Proje ödevini teslim ettin mi?» (loyiha vazifasini topshirdingmi?) — B: hali yoʻq, oxirgi qismini bugun kechasi tugataman.",
        "audio": {
         "cast": {
          "Ayşe": "f"
         },
         "lines": [
          [
           "Ayşe",
           "Proje ödevini teslim ettin mi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Sınav salonu ikinci katta, sağdaki oda.",
         "Matematik sınavı geçen hafta çok zordu.",
         "Dokuzda, ama sekiz buçukta içeride olmalıyız."
        ],
        "a": 2,
        "e": "Savol: «Sınav saat kaçta başlıyor?» (imtihon soat nechada boshlanadi?) — C: toʻqqizda, lekin sakkiz yarimda ichkarida boʻlishimiz kerak. A — qayerda, B — oʻtgan hafta.",
        "audio": {
         "cast": {
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Sınav saat kaçta başlıyor?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Cumartesi işim var, pazar olur mu?",
         "Geçen hafta sonu ailemi ziyaret ettim.",
         "Sizin ev metro durağına çok yakın."
        ],
        "a": 0,
        "e": "Savol: «Hafta sonu bize gelebilir misin?» (dam olish kuni bizga kela olasanmi?) — A: shanba ishim bor, yakshanba boʻladimi?",
        "audio": {
         "cast": {
          "Oya": "f"
         },
         "lines": [
          [
           "Oya",
           "Hafta sonu bize gelebilir misin?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Planetaryumda yıldızları izlemek harika.",
         "Otobüs biletimi evde unutmuşum galiba.",
         "Durağın karşısından kalkan 42 numara."
        ],
        "a": 2,
        "e": "Savol: «Planetaryuma hangi otobüs gidiyor?» (planetariyga qaysi avtobus boradi?) — C: bekatning roʻparasidan joʻnaydigan 42-raqam.",
        "audio": {
         "cast": {
          "Cem": "m"
         },
         "lines": [
          [
           "Cem",
           "Planetaryuma hangi otobüs gidiyor?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Dün gece sabaha kadar ders çalıştım.",
         "Yorulunca biraz dinlenmen gerekir.",
         "Bence bu akşam erken yatmalısın."
        ],
        "a": 0,
        "e": "Savol: «Neden bu kadar yorgun görünüyorsun?» (nega bunchalik charchagan koʻrinyapsan?) — A: kecha tonggacha dars qildim. B va C — maslahat, sabab emas.",
        "audio": {
         "cast": {
          "Ece": "f"
         },
         "lines": [
          [
           "Ece",
           "Neden bu kadar yorgun görünüyorsun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Yeni bir bilgisayar almayı düşünüyorum.",
         "Neredeyse beş yıl oldu, hâlâ iyi çalışıyor.",
         "Bilgisayarda en çok müzik dinliyorum."
        ],
        "a": 1,
        "e": "Savol: «Bu bilgisayarı ne zamandır kullanıyorsun?» (bu kompyuterni qachondan beri ishlatyapsan?) — B: qariyb besh yil boʻldi.",
        "audio": {
         "cast": {
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Bu bilgisayarı ne zamandır kullanıyorsun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Çok sabırlı, her soruyu tek tek cevaplıyor.",
         "Öğretmenler odası birinci katın sonunda.",
         "Yeni dönemde dört ders birden alıyoruz."
        ],
        "a": 0,
        "e": "Savol: «Yeni öğretmeniniz nasıl biri?» (yangi oʻqituvchingiz qanday odam?) — A: juda sabrli, har bir savolga birma-bir javob beradi.",
        "audio": {
         "cast": {
          "Gül": "f"
         },
         "lines": [
          [
           "Gül",
           "Yeni öğretmeniniz nasıl biri?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Evet, geç kaldım; yolda bir simit alırım.",
         "Kahvaltıda genellikle peynir ve zeytin yerim.",
         "Bu kafenin kahvaltısı çok meşhurmuş."
        ],
        "a": 0,
        "e": "Savol: «Kahvaltı yapmadan mı çıktın?» (nonushta qilmay chiqdingmi?) — A: ha, kechikdim; yoʻlda simit olaman.",
        "audio": {
         "cast": {
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "Kahvaltı yapmadan mı çıktın?"
          ]
         ]
        }
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B2",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "audio": {
       "cast": {
        "Spiker": "f"
       },
       "lines": [
        [
         "Spiker",
         "On yedinci yüzyıl İstanbul’unda yaşamış Hezarfen Ahmet Çelebi, havacılık tarihinin hem en ilginç hem de en tartışmalı figürlerinden biridir. «Hezarfen» lakabı, «bin bilim bilen» anlamına gelir."
        ],
        [
         "Spiker",
         "Onun hakkında bildiklerimizin neredeyse tamamı, ünlü gezgin Evliya Çelebi’nin Seyahatname’sine dayanır. Olayın başka hiçbir kaynakta izine rastlanmaması, tarihçileri temkinli olmaya yöneltiyor."
        ],
        [
         "Spiker",
         "Anlatıya göre Hezarfen, uçmayı denemeden önce uzun süre kuşların kanat yapısını ve rüzgârın yönünü inceledi; yaptığı kanatları Okmeydanı’nda defalarca denedi."
        ],
        [
         "Spiker",
         "Rüzgârın uygun olduğu bir gün Galata Kulesi’nden kendini boşluğa bıraktı ve Boğaz’ın üzerinden süzülerek Asya yakasında, Üsküdar’daki bir meydana indi. Bu, yaklaşık üç buçuk kilometrelik bir mesafedir."
        ],
        [
         "Spiker",
         "Padişah ona bir kese altın verdi; ancak böylesine yetenekli bir adamın tehlikeli olabileceğini düşünerek onu Cezayir’e sürgüne gönderdi. Hezarfen’in hayatının geri kalanını orada geçirdiği anlatılır."
        ],
        [
         "Spiker",
         "Bazı araştırmacılar, dönemin teknik imkânlarıyla böyle bir uçuşun mümkün olmadığını savunuyor; bazıları ise güçlü bir rüzgârın yardımıyla kısa bir süzülüşün yapılabileceğini düşünüyor. Gerçek ne olursa olsun, bu hikâye bir hayalin peşinden gitme cesaretinin simgesi olarak yaşamaya devam ediyor."
        ]
       ]
      },
      "qs": [
       {
        "q": "Hezarfen’in uçuşuyla ilgili bilgiler birçok farklı tarih kaynağında yer almaktadır.",
        "a": 1,
        "e": "Yanlış: deyarli hammasi bitta manbaga — Evliyo Chalabiyning «Sayohatnoma»siga tayanadi."
       },
       {
        "q": "Hezarfen, uçuş denemesinden önce kuşları ve rüzgârı gözlemlemiştir.",
        "a": 0,
        "e": "Doğru: qushlarning qanotini va shamol yoʻnalishini uzoq oʻrgangan."
       },
       {
        "q": "Anlatıya göre Hezarfen, Boğaz’ı geçerek Asya yakasına inmiştir.",
        "a": 0,
        "e": "Doğru: Usküdardagi maydonga — Osiyo qirgʻogʻiga qoʻngan."
       },
       {
        "q": "Padişah, Hezarfen’i ödüllendirdikten sonra onu sarayda yanında tutmuştur.",
        "a": 1,
        "e": "Yanlış: oltin bergan, lekin Jazoirga surgun qilgan."
       },
       {
        "q": "Araştırmacıların tamamı, bu uçuşun teknik olarak imkânsız olduğunu düşünmektedir.",
        "a": 1,
        "e": "Yanlış: baʼzilari shamol yordamida qisqa uchish mumkin boʻlgan deb hisoblaydi."
       },
       {
        "q": "Konuşmacıya göre hikâye, gerçekliği tartışılsa da önemini korumaktadır.",
        "a": 0,
        "e": "Doğru: «Gerçek ne olursa olsun… simgesi olarak yaşamaya devam ediyor»."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
      "o": [
       "Bir hobinin zamanla mesleğe dönüşmesi",
       "Yaşlı bir komşudan öğrenilen beceri",
       "Doğada yürümenin zihne iyi gelmesi",
       "Çocuğa kitap okumanın kurduğu bağ",
       "Atıkları azaltan bir aile alışkanlığı",
       "Erken kalkmanın günü verimli kılması"
      ],
      "audio": {
       "cast": {
        "Selma": "f",
        "Burak": "m",
        "Leyla": "f",
        "Emre": "m"
       },
       "lines": [
        [
         "Selma",
         "Kızım iki yaşındayken, uyusun diye her akşam ona masal okumaya başladım. Şimdi yedi yaşında ve kendisi okuyabiliyor, ama hâlâ yatmadan önceki o yarım saati istiyor. Bazen kitabı bırakıp karakterler hakkında konuşuyoruz; okulda yaşadığı sıkıntıları da çoğu zaman bu sohbetlerin arasında anlatıyor. O yarım saat, ikimizin de günün en sevdiği anı oldu."
        ],
        [
         "Burak",
         "Doktorum biraz kilo vermemi önerince hafta sonları dağ yürüyüşüne başladım. Sabah çok erken yola çıkıyoruz, ama zamanla fark ettim ki asıl kazancım kilo değil. Bütün hafta kafamda dönüp duran sorunlar, ormanda birkaç saat yürüdükten sonra küçülüyor. Pazartesi işe çok daha sakin ve berrak bir kafayla dönüyorum."
        ],
        [
         "Leyla",
         "Birkaç yıl önce ailece bir karar aldık: bir eşyayı atmadan önce tamir edilip edilemeyeceğine bakıyoruz. Mutfak artıklarını balkondaki kutuda gübreye dönüştürüyor, alışverişe kendi bez çantalarımızla gidiyoruz. Eskiden her hafta üç torba çöp çıkarırdık; şimdi bir torba bile dolmuyor. En çok da çocuklarım bu işi sahiplendi."
        ],
        [
         "Emre",
         "Dedemin eski fotoğraf makinesini bulduğumda on beş yaşındaydım. Önce sadece mahallemizi çekiyordum; sonra arkadaşlarım düğünlerini çekmemi istedi. Üniversitede mühendislik okudum, ama birkaç yıl önce işimi bırakıp kendi stüdyomu açtım. Artık bütün günüm, eskiden boş vakitlerimde yaptığım işle geçiyor."
        ]
       ]
      },
      "qs": [
       {
        "q": "1. konuşmacı (Selma)",
        "a": 3,
        "e": "Har kechqurun qiziga kitob oʻqish ularni yaqinlashtirgan: D."
       },
       {
        "q": "2. konuşmacı (Burak)",
        "a": 2,
        "e": "Togʻda yurish fikrini tinchlantiradi: C. F — u erta turadi, lekin gap bu haqda emas."
       },
       {
        "q": "3. konuşmacı (Leyla)",
        "a": 4,
        "e": "Oila boʻlib chiqindini kamaytirish: E."
       },
       {
        "q": "4. konuşmacı (Emre)",
        "a": 0,
        "e": "Sevimli mashgʻulot (fotografiya) kasbga aylangan: A. B — bobosining apparati, lekin undan hunar oʻrganmagan. Ortiqcha: B va F."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
      "map": {
       "w": 370,
       "h": 200,
       "gate": {
        "t": "Giriş",
        "x": 0,
        "y": 142,
        "w": 22,
        "h": 16
       },
       "paths": [
        [
         22,
         150,
         358,
         150
        ],
        [
         20,
         50,
         358,
         50
        ],
        [
         185,
         50,
         185,
         150
        ]
       ],
       "marks": [
        {
         "t": "Güneş Saati",
         "x": 185,
         "y": 100,
         "r": 14
        }
       ],
       "img": {
        "src": "img/mock/b14-kroki.jpg",
        "w": 1000,
        "h": 562,
        "alt": "Kroki: Keşif Parkı — batıda Giriş, iki paralel yol, ortada onları birleştiren yolda Güneş Saati; A–H harfli binalar"
       },
       "boxes": [
        {
         "l": "A",
         "x": 50,
         "y": 160,
         "w": 90,
         "h": 36
        },
        {
         "l": "B",
         "x": 230,
         "y": 160,
         "w": 90,
         "h": 36
        },
        {
         "l": "C",
         "x": 50,
         "y": 62,
         "w": 115,
         "h": 76
        },
        {
         "l": "D",
         "x": 205,
         "y": 62,
         "w": 100,
         "h": 76
        },
        {
         "l": "E",
         "x": 30,
         "y": 4,
         "w": 80,
         "h": 36
        },
        {
         "l": "F",
         "x": 140,
         "y": 4,
         "w": 90,
         "h": 36
        },
        {
         "l": "G",
         "x": 255,
         "y": 4,
         "w": 90,
         "h": 36
        },
        {
         "l": "H",
         "x": 318,
         "y": 62,
         "w": 44,
         "h": 76
        }
       ]
      },
      "audio": {
       "cast": {
        "Kaan": "m"
       },
       "lines": [
        [
         "Kaan",
         "Keşif Parkı’na hoş geldiniz! Şu anda parkın batısındaki girişteyiz. Önümüzde iki uzun yol var; biz önce aşağıdaki yoldan doğuya doğru yürüyeceğiz."
        ],
        [
         "Kaan",
         "Girişten içeri adımınızı atar atmaz sağınızda kalan alçak bina Bilim Müzesi. Çocuklar için deneylerin yapıldığı salonlar da orada."
        ],
        [
         "Kaan",
         "Biraz daha ilerleyince, güneş saatine çıkan yola varmadan önce solunuzda büyük bir bina göreceksiniz: Robot Atölyesi. Ziyaretçiler orada kendi robotlarını tasarlayabiliyor."
        ],
        [
         "Kaan",
         "Şimdi güneş saatinin yanından geçerek kuzeye, üstteki yola çıkıyoruz. Güneş saatinin doğusundaki bina yönetim binası; ziyaretçilere kapalı. Üst yola ulaştığınızda tam karşınızda duran bina Planetaryum."
        ],
        [
         "Kaan",
         "Üst yolda doğuya doğru devam edin. Yolun sonuna yaklaşırken solunuzda kalan bina Gözlemevi; akşamları teleskopla gökyüzünü izleyebilirsiniz."
        ],
        [
         "Kaan",
         "Son olarak, aşağıdaki yolun en sonunda, iki yolun arasında kalan küçük bina kafeterya. Turdan sonra orada dinlenebilirsiniz."
        ]
       ]
      },
      "qs": [
       {
        "q": "Bilim Müzesi",
        "a": 0,
        "e": "Gʻarbdagi kirishdan sharqqa yurganda darhol oʻngdagi (janubdagi) bino: A."
       },
       {
        "q": "Robot Atölyesi",
        "a": 2,
        "e": "Quyosh soatiga chiqadigan yoʻlgacha, chap (shimol) tomondagi katta bino: C."
       },
       {
        "q": "Planetaryum",
        "a": 5,
        "e": "Yuqori yoʻlga chiqqanda roʻparadagi bino: F. D — boshqaruv binosi."
       },
       {
        "q": "Gözlemevi",
        "a": 6,
        "e": "Yuqori yoʻlda sharqqa, oxiriga yaqin chap (shimol) tomonda: G."
       },
       {
        "q": "Kafeterya",
        "a": 7,
        "e": "Pastki yoʻlning oxirida, ikki yoʻl orasidagi kichik bino: H. Ortiqcha: B, D, E."
       }
      ]
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Burak içerik türünü neden değiştirmiştir?",
        "o": [
         "Komedi videoları artık hiç izlenmiyordu.",
         "Kalıcı ve öğretici bir şey üretmek istiyordu.",
         "Bir televizyon kanalından teklif almıştı."
        ],
        "a": 1,
        "e": "«Bir hafta sonra kimsenin hatırlamadığı videolar… kalıcı bir şey bırakmak istedim»: B. A — videolari hali milyonlab koʻrilardi.",
        "h": "1-suhbat · Kulgidan ilmga",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Burak": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Burak, yıllarca komedi videoları çektin, her biri milyonlarca kez izlendi. Neden birden bilim kanalına geçtin?"
          ],
          [
           "Burak",
           "İzlenme sayıları hâlâ çok yüksekti, yani sorun o değildi. Ama bir gün eski videolarıma baktım ve bir hafta sonra kimsenin hatırlamadığı şeyler ürettiğimi fark ettim. Yorumlarda da insanlar sürekli bir şeylerin nedenini soruyordu. Kalıcı bir şey bırakmak istedim."
          ],
          [
           "Sunucu",
           "Geçiş kolay oldu mu?"
          ],
          [
           "Burak",
           "Hiç olmadı. İlk aylarda izleyicilerimin yarısını kaybettim. Ama kalanlar çok sadık; videoların altında birbirleriyle tartışıyorlar, kaynak öneriyorlar."
          ],
          [
           "Sunucu",
           "Peki geçimini nasıl sağlıyorsun?"
          ],
          [
           "Burak",
           "Reklam gelirleri azaldı, ama artık kanalı asıl ayakta tutan şey izleyicilerin aylık üyelikleri. Bu da bana bağımsızlık veriyor; kimse bana ne anlatacağımı söylemiyor."
          ]
         ]
        }
       },
       {
        "q": "Burak’ın yeni kanalını ayakta tutan temel gelir kaynağı nedir?",
        "o": [
         "Reklamlardan gelen yüksek kazanç",
         "İzleyicilerin aylık üyelikleri",
         "Bir üniversitenin düzenli desteği"
        ],
        "a": 1,
        "e": "«Kanalı asıl ayakta tutan şey izleyicilerin aylık üyelikleri»: B. A — reklama daromadi kamaygan."
       },
       {
        "q": "Leyla Hanım’a göre dizinin ilk bölümlerindeki başarının asıl nedeni nedir?",
        "o": [
         "Ekibin uyumu ve titiz hazırlığı",
         "Dizinin çok büyük bir bütçesi olması",
         "Jenerik müziğinin herkesçe sevilmesi"
        ],
        "a": 0,
        "e": "«Senaristlerle oyuncular bir aile gibiydi… her sahneyi defalarca prova ettik»: A.",
        "h": "2-suhbat · Bir serialning siri",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Leyla": "f"
         },
         "lines": [
          [
           "Sunucu",
           "Leyla Hanım, diziniz ilk elli bölümde rekor kırdı. Sizce bu başarının sırrı neydi?"
          ],
          [
           "Leyla",
           "Bütçemiz aslında çok mütevazıydı. Bizi farklı kılan, ekibin uyumuydu. Senaristlerle oyuncular bir aile gibiydi; her sahneyi çekimden önce defalarca prova ettik. Seyirci bu samimiyeti hissetti."
          ],
          [
           "Sunucu",
           "Sonra çok sevilen Cemil karakteri diziden ayrıldı. Seyircinin tepkisi nasıldı?"
          ],
          [
           "Leyla",
           "İnanılmazdı. Yapım şirketine yüzlerce mektup geldi; insanlar bir yakınlarını kaybetmiş gibi hissettiklerini yazdılar. Açıkçası biz oyuncular da sette o boşluğu uzun süre hissettik."
          ],
          [
           "Sunucu",
           "Yerine gelen karakter sevildi mi?"
          ],
          [
           "Leyla",
           "Zamanla evet, ama hiçbir zaman Cemil’in yerini tutamadı."
          ]
         ]
        }
       },
       {
        "q": "Leyla Hanım, karakterin ayrılmasına seyircinin nasıl tepki verdiğini söylüyor?",
        "o": [
         "Seyirci bu ayrılığı fark etmedi bile.",
         "Seyirci derin bir boşluk ve üzüntü yaşadı.",
         "Seyirci yeni karakteri hemen benimsedi."
        ],
        "a": 1,
        "e": "«Bir yakınlarını kaybetmiş gibi hissettiklerini yazdılar»: B. C — yangi qahramon faqat vaqt oʻtib yoqqan."
       },
       {
        "q": "Kaan Bey geçmişte para işlerini nasıl yönetiyordu?",
        "o": [
         "Bütün harcamalarını kendisi takip ediyordu.",
         "Hepsini menajerine bırakmış, kontrol etmiyordu.",
         "Düzenli olarak birikim yapıp yatırım ediyordu."
        ],
        "a": 1,
        "e": "«Bütün parayı menajerim yönetiyordu, sözleşmeleri okumadan imzalıyordum»: B.",
        "h": "3-suhbat · Sahna ortida",
        "audio": {
         "cast": {
          "Gül": "f",
          "Kaan": "m"
         },
         "lines": [
          [
           "Gül",
           "Kaan Bey, yirmi yıldır sahnedesiniz. Geriye dönüp baktığınızda en büyük hatanız neydi?"
          ],
          [
           "Kaan",
           "Para işlerini hiç ciddiye almamak. Yıllarca bütün parayı menajerim yönetiyordu; ben sözleşmeleri okumadan imzalıyordum. Bir gün bankadan bir mektup geldi ve büyük bir borcum olduğunu öğrendim."
          ],
          [
           "Gül",
           "Bu deneyim sizi nasıl değiştirdi?"
          ],
          [
           "Kaan",
           "Artık kendimi yalnızca bir müzisyen değil, küçük bir şirketin yöneticisi olarak görüyorum. Her sözleşmeyi bir avukatla okuyorum, bir muhasebecim var. Ve konser sayısını azalttım, ama her konseri daha iyi hazırlıyorum."
          ],
          [
           "Gül",
           "Genç müzisyenlere ne tavsiye edersiniz?"
          ],
          [
           "Kaan",
           "Yeteneğiniz kadar emeğinizin karşılığını da koruyun. Sahne alkışla doyurur, ama faturaları ödemez."
          ]
         ]
        }
       },
       {
        "q": "Kaan Bey’in kariyerine bakışı nasıl değişmiştir?",
        "o": [
         "Sahneyi tamamen bırakmaya karar vermiştir.",
         "Kendini işinin yöneticisi olarak görmektedir.",
         "Daha çok kazanmak için konser sayısını artırmıştır."
        ],
        "a": 1,
        "e": "«Kendimi… küçük bir şirketin yöneticisi olarak görüyorum»: B. C — aksincha, konsertlar sonini kamaytirgan."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "audio": {
       "cast": {
        "Selin Hanım": "f"
       },
       "lines": [
        [
         "Selin Hanım",
         "Bugün beynin en gizemli yeteneklerinden birini konuşacağız: yaratıcılığı. Bu konuda en çok başvurulan isimlerden biri, yıllarını yazarların ve bilim insanlarının beynini incelemeye ayırmış sinir bilimci Nancy Andreasen’dir."
        ],
        [
         "Selin Hanım",
         "Andreasen yaratıcılığı, birbiriyle ilgisiz görünen şeyler arasında yeni bağlantılar kurarak işe yarar ya da estetik bir ürün ortaya koyma becerisi olarak tanımlar. Bu tanımda iki unsur var: yenilik ve değer. Yalnızca farklı olmak yetmez; ortaya çıkan şeyin bir anlamı olmalıdır."
        ],
        [
         "Selin Hanım",
         "Sık yapılan bir hata, yaratıcılığı zekâyla eş tutmaktır. Araştırmalar, belirli bir zekâ düzeyinin altında yaratıcılığın sınırlı kaldığını, ancak bu eşik aşıldıktan sonra zekâdaki artışın yaratıcılığı pek artırmadığını gösteriyor. Yani her zeki insan yaratıcı değildir; her yaratıcı insan da dâhi değildir."
        ],
        [
         "Selin Hanım",
         "Andreasen’in incelediği yaratıcı kişilerde bazı ortak özellikler dikkat çekiyor: belirsizliğe katlanabiliyorlar, kolay pes etmiyorlar ve çevrelerindeki dünyaya karşı neredeyse çocuksu bir merak taşıyorlar."
        ],
        [
         "Selin Hanım",
         "İlginç bir bulgu da şu: yeni fikirler çoğu zaman yoğun bir çalışma anında değil, zihnin serbestçe dolaştığı dinlenme anlarında ortaya çıkıyor. Duşta ya da yürüyüşte gelen o «buldum» anları tesadüf değil."
        ],
        [
         "Selin Hanım",
         "Peki yaratıcılık geliştirilebilir mi? Andreasen’in önerisi, hiç bilmediğiniz bir alanı derinlemesine öğrenmek. Çünkü bu, beyni alışılmış düşünce yollarından çıkarıyor. Gözlemlerinizi düzenli olarak yazmak ve günün içinde düşünmeye zaman ayırmak da önerileri arasında."
        ],
        [
         "Selin Hanım",
         "Son olarak sanat ve bilim. Sanatsal yaratıcılıkta duygular, bilimsel yaratıcılıkta ise bilişsel süreçler daha belirgin olabilir. Ama ikisinin temelinde aynı yetenek yatar: başkalarının göremediği bağlantıyı görmek."
        ]
       ]
      },
      "qs": [
       {
        "q": "Andreasen yaratıcılığı nasıl tanımlamaktadır?",
        "o": [
         "Yüksek zekânın doğal ve kaçınılmaz bir sonucu",
         "Yeni bağlantılarla değerli bir ürün ortaya koymak",
         "Yalnızca sanatçılara özgü doğuştan bir yetenek"
        ],
        "a": 1,
        "e": "«Yeni bağlantılar kurarak işe yarar ya da estetik bir ürün ortaya koyma becerisi»: B."
       },
       {
        "q": "Konuşmacıya göre zekâ ile yaratıcılık arasındaki ilişki nedir?",
        "o": [
         "Zekâ arttıkça yaratıcılık da sınırsızca artar.",
         "Bir eşikten sonra zekâ artışı pek fark yaratmaz.",
         "Yaratıcı olan herkes aynı zamanda dâhidir."
        ],
        "a": 1,
        "e": "«Eşik aşıldıktan sonra zekâdaki artışın yaratıcılığı pek artırmadığını»: B. C — bunga aniq «değildir» deyilgan."
       },
       {
        "q": "Konuşmacıya göre yaratıcı kişilerin ortak özelliklerinden biri hangisidir?",
        "o": [
         "Kurallara sıkı sıkıya bağlı kalmaları",
         "Belirsizliğe katlanıp kolay pes etmemeleri",
         "Matematikte herkesten başarılı olmaları"
        ],
        "a": 1,
        "e": "«Belirsizliğe katlanabiliyorlar, kolay pes etmiyorlar»: B."
       },
       {
        "q": "Konuşmacıya göre yeni fikirler çoğunlukla ne zaman ortaya çıkar?",
        "o": [
         "Yoğun bir çalışmanın tam ortasında",
         "Başkalarıyla hararetle tartışırken",
         "Zihnin serbest kaldığı dinlenme anlarında"
        ],
        "a": 2,
        "e": "«Zihnin serbestçe dolaştığı dinlenme anlarında»: C."
       },
       {
        "q": "Hiç bilinmeyen bir alanı öğrenmek neden önerilmektedir?",
        "o": [
         "Beyni alışılmış düşünce yollarından çıkardığı için",
         "Uzmanlık alanını zamanla unutturduğu için",
         "İş hayatında daha çok para kazandırdığı için"
        ],
        "a": 0,
        "e": "«Bu, beyni alışılmış düşünce yollarından çıkarıyor»: A."
       },
       {
        "q": "Konuşmacının sanat ve bilim hakkındaki görüşü nedir?",
        "o": [
         "Bilimsel çalışmalarda yaratıcılığa yer yoktur.",
         "Vurgu farklı olsa da temeldeki yetenek aynıdır.",
         "Sanatçılar bilim insanlarından daha yaratıcıdır."
        ],
        "a": 1,
        "e": "«İkisinin temelinde aynı yetenek yatar»: B."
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
      "lv": "B2",
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
      "title": "Kapadokya: Rüzgârın Yonttuğu Ülke",
      "text": "Kapadokya’nın masalsı manzarası, milyonlarca yıl süren doğal bir sürecin eseridir. Bölgedeki Erciyes ve Hasan dağlarından püsküren volkanik küller, çevreyi metrelerce kalınlıkta bir tabakayla (1) ___. Bu küllerin zamanla sıkışıp sertleşmesiyle tüf adı verilen, kolay aşınan yumuşak bir kaya (2) ___.\n\nYüzyıllar boyunca rüzgâr ve yağmur bu yumuşak tüfü yavaş yavaş aşındırdı. Ancak bazı yerlerde üstte kalan sert kaya parçaları, alttaki tüfü yağmurdan bir şapka gibi (3) ___. Böylece bugün «peri bacası» dediğimiz, tepesinde şapka taşıyan ince uzun kaya sütunları ortaya çıktı.\n\nKolayca oyulabilen bu kaya, insanlara evlerini, depolarını, ibadethanelerini ve hatta yerin onlarca metre altına uzanan şehirlerini (4) ___ imkân tanıdı. Derinkuyu gibi yer altı şehirlerinde, havalandırma bacaları ve taş kapılarla binlerce kişinin uzun süre yaşayabildiği biliniyor.\n\nBölge, doğal ve kültürel değerleri nedeniyle 1985 yılında UNESCO Dünya Mirası Listesi’ne (5) ___. Bugün gün doğumunda gökyüzünü dolduran yüzlerce sıcak hava balonu, Kapadokya’nın en tanınan görüntülerinden biri. Ne var ki aşınma hiç durmadığı için peri bacaları da yavaş yavaş (6) ___; uzmanlar, artan ziyaretçi sayısının bu süreci hızlandırmaması için dikkatli olunması gerektiğini vurguluyor.",
      "o": [
       "oluştu",
       "alındı",
       "incelmekte",
       "örttü",
       "yıkmasına",
       "korudu",
       "oymasına",
       "kalınlaşmakta"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 3,
        "e": "«Bir tabakayla örttü» — qatlam bilan qopladi (vositali kelishik «-la» bilan)."
       },
       {
        "q": "2. boşluk",
        "a": 0,
        "e": "«Yumuşak bir kaya oluştu» — ega «kaya», oʻtimsiz feʼl kerak."
       },
       {
        "q": "3. boşluk",
        "a": 5,
        "e": "«Tüfü yağmurdan … korudu» — «-dan korumak» birikmasi."
       },
       {
        "q": "4. boşluk",
        "a": 6,
        "e": "«Şehirlerini oymasına imkân tanıdı» — oʻyib qurishga. «Yıkmasına» maʼnoga zid."
       },
       {
        "q": "5. boşluk",
        "a": 1,
        "e": "«Listesi’ne alındı» — roʻyxatga kiritildi."
       },
       {
        "q": "6. boşluk",
        "a": 2,
        "e": "«Aşınma durmadığı için … incelmekte» — ingichkalashmoqda. Ortiqcha: «yıkmasına», «kalınlaşmakta»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
      "o": [
       "Öğrenci evim çok küçük; yemek pişirip ısıtabileceğim, az yer kaplayan tek bir cihaz istiyorum.",
       "Sabahları çok aceleyle çıkıyorum ama güne mutlaka taze bir kahveyle başlamak istiyorum.",
       "Evde sürekli tozdan alerjim tutuyor; havayı temizleyecek bir cihaz arıyorum.",
       "Yaşlı annem ilaçlarını unutuyor; ona saatini hatırlatacak basit bir cihaz arıyorum.",
       "Evden çalışıyorum ve görüntülü toplantılarda sesim karşı tarafa net gitmiyor.",
       "Uzun yolculuklarda telefonumun şarjı hep yolun yarısında bitiyor.",
       "Kedimin tüyleri halılarda birikiyor ama her gün süpürecek vaktim yok.",
       "Tatildeyken balkondaki çiçeklerimin kurumasından endişe ediyorum.",
       "Çocuğumun internette ne kadar vakit geçirdiğini takip etmek istiyorum.",
       "Evdeki eski kâğıt fotoğrafları dijital ortama aktarmak istiyorum."
      ],
      "qs": [
       {
        "q": "Siz işteyken evi kendi başına dolaşıyor, mobilyalara çarpmadan her köşeye ulaşıyor. Evcil hayvan tüyleri için özel fırçası var; çalışma saatini telefonunuzdan ayarlayabilirsiniz.",
        "a": 6,
        "e": "Oʻzi yuradigan changyutgich, hayvon juni uchun choʻtka: G."
       },
       {
        "q": "Akşamdan suyu ve çekirdekleri koyun; sabah alarmınız çaldığında yeni öğütülüp demlenmiş bir fincan sizi beklesin.",
        "a": 1,
        "e": "Ertalabki tayyor yangi qahva: B."
       },
       {
        "q": "Polen, toz ve hayvan tüyü kaynaklı parçacıkları üç aşamalı filtresiyle yakalıyor; gece modunda neredeyse hiç ses çıkarmıyor.",
        "a": 2,
        "e": "Havoni tozalovchi qurilma: C. G emas — gap gilam emas, havo haqida."
       },
       {
        "q": "Toprağın nemini ölçen algılayıcısı sayesinde bitkilere yalnızca gerektiğinde su veriyor; haftalarca evden uzak kalsanız bile saksılarınız susuz kalmıyor.",
        "a": 7,
        "e": "Avtomatik sugʻorish: H."
       },
       {
        "q": "Çevredeki gürültüyü süzen çift mikrofonu sayesinde karşı taraf yalnızca sizin sesinizi duyuyor; bütün gün takılsa bile kulakları yormayan hafif tasarım.",
        "a": 4,
        "e": "Mikrofonli quloqchin — onlayn yigʻilishlar: E."
       },
       {
        "q": "Izgara, fırın ve mikrodalga işlevlerini tek bir küçük gövdede birleştiriyor; dar mutfaklar ve yurt odaları için ideal.",
        "a": 0,
        "e": "Kichik uy uchun bir nechta vazifali pech: A."
       },
       {
        "q": "Cebinize sığan bu küçük cihaz bir telefonu dört kez tamamen doldurabiliyor; kapasitesi uçakta taşınmasına izin verilen sınırın içinde.",
        "a": 5,
        "e": "Powerbank — yoʻlda zaryad: F."
       },
       {
        "q": "Belirlediğiniz saatlerde sesli ve ışıklı uyarı veriyor; doz alınmazsa yakınınızın telefonuna mesaj gönderiyor. Büyük düğmeleri sayesinde kullanımı çok kolay.",
        "a": 3,
        "e": "Dori vaqtini eslatuvchi quti: D. Ortiqcha: I (bola interneti) va J (rasmlarni raqamlashtirish)."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
      "title": "İnsanın Gökyüzü Serüveni",
      "o": [
       "Havacılığın İklim Üzerindeki Yükü",
       "Rüzgârla Süzülmeyi Öğrenmek",
       "Okyanusları Aşan İlk Yolculuklar",
       "Kuşları Taklit Etmenin Sınırları",
       "Gökyüzünün Herkese Açılması",
       "Motorlu Uçuşun İlk Saniyeleri",
       "Uzaya Uzanan Merak",
       "Sıcak Havayla Gelen İlk Başarı"
      ],
      "qs": [
       {
        "q": "İnsanlar binlerce yıl boyunca kuşlara bakarak uçmanın sırrını kanat çırpmakta aradı. Leonardo da Vinci bile, insan kollarıyla çırpılan kanatlı makineler çizdi. Ancak sonradan anlaşıldı ki insan kasları, vücut ağırlığına oranla bir kuşun kaslarından çok daha zayıftır; kanat çırparak havada kalmak insan için neredeyse imkânsızdır.",
        "a": 3,
        "e": "Qushlarga taqlid qilish chegarasi — inson mushaklari kuchsiz: D.",
        "h": "I. paragraf"
       },
       {
        "q": "İlk gerçek başarı, kanatlardan değil, ısıtılan havadan geldi. 1783’te Fransa’da Montgolfier kardeşlerin yaptığı balon, önce bir koyun, bir ördek ve bir horozu taşıdı. Hayvanlar sağ salim yere inince, birkaç ay sonra iki insan da balonla şehrin üzerinde süzüldü.",
        "a": 7,
        "e": "Issiq havo shari — birinchi muvaffaqiyat: H. Qushlar tilga olingan, lekin mavzu shar.",
        "h": "II. paragraf"
       },
       {
        "q": "On dokuzuncu yüzyılın sonunda Alman mühendis Otto Lilienthal, kendi yaptığı kanatlarla tepelerden atlayarak iki binden fazla süzülüş gerçekleştirdi. Her denemeden sonra rüzgârın kanatlara etkisini not ediyordu. Bir kaza sonucu hayatını kaybetse de, bıraktığı ölçümler kendisinden sonrakilere yol gösterdi.",
        "a": 1,
        "e": "Shamol bilan sirpanib uchishni oʻrganish: B.",
        "h": "III. paragraf"
       },
       {
        "q": "1903 yılının aralık ayında Wright kardeşlerin motorlu uçağı yerden havalandı. İlk uçuş yalnızca on iki saniye sürdü ve otuz yedi metre mesafe kat edildi. Bu, bugün bir uçağın kanat açıklığından bile kısadır; ama insanlık ilk kez kendi gücüyle hareket eden bir araçla havada kalmayı başarmıştı.",
        "a": 5,
        "e": "Motorli uchishning ilk soniyalari: F.",
        "h": "IV. paragraf"
       },
       {
        "q": "Uzun yıllar boyunca uçak yolculuğu yalnızca zenginlerin karşılayabildiği bir lükstü. Yirminci yüzyılın son çeyreğinde düşük maliyetli hava yolu şirketlerinin ortaya çıkışı bu tabloyu değiştirdi. Bugün milyonlarca öğrenci, işçi ve emekli, bir zamanlar okyanusun ötesinde hayal ettikleri şehirlere birkaç saatte ulaşabiliyor.",
        "a": 4,
        "e": "Arzon chiptalar — osmon hammaga ochildi: E. C emas — okean faqat tilga olingan.",
        "h": "V. paragraf"
       },
       {
        "q": "Ne var ki bu kolaylığın bir bedeli var. Havacılık, dünyadaki karbon salımlarının küçük ama hızla büyüyen bir bölümünden sorumlu; üstelik yüksek irtifada bıraktığı izler ısınmayı ayrıca artırabiliyor. Mühendisler sürdürülebilir yakıtlar ve elektrikli uçaklar üzerinde çalışıyor, ancak uzun mesafeli uçuşlar için henüz kolay bir çözüm yok.",
        "a": 0,
        "e": "Aviatsiyaning iqlimga yuki: A. Ortiqcha: C va G.",
        "h": "VI. paragraf"
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "C1",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "Terazinin Öbür Kefesinde Algoritmalar",
      "text": "Pek çok ülkede mahkemeler, yıllarca süren davalar ve binlerce sayfalık dosyalar altında eziliyor. Bu yük, son yıllarda yapay zekânın yargı sistemlerine girmesinin önünü açtı. Bugün bazı mahkemelerde algoritmalar belgeleri tarıyor, benzer eski davaları buluyor ve hatta sanıklar hakkında risk değerlendirmeleri yapıyor.\n\nBu sistemler, büyük veri yığınlarından insan gözünün kaçırabileceği örüntüleri çıkarabiliyor. Örneğin ABD’nin bazı eyaletlerinde, bir sanığın yeniden suç işleme ihtimali algoritmalarla puanlanıyor ve yargıçlar kefalet ya da ceza kararı verirken bu puanları dikkate alabiliyor.\n\nYapay zekânın savunucuları en çok hız ve tutarlılık üzerinde duruyor. Dosyaların saniyeler içinde incelenmesi, dava yığılmalarını azaltabilir; benzer davalarda benzer kararlar verilmesi ise adaletin öngörülebilirliğini artırabilir. Bazı araştırmalar, insan yargıçların kararlarının yorgunluk ve açlık gibi etkenlerden bile etkilenebildiğini ileri sürüyor; örneğin öğle arasından hemen önce verilen kararların daha sert olduğu iddia edilmiş, ancak bu bulgular da sonradan tartışma konusu olmuştur.\n\nAsıl sorun ise algoritmaların tarafsızlığıdır. Yapay zekâ geçmişteki kararlardan öğrenir; geçmişteki kararlar adaletsizlik içeriyorsa, sistem bu adaletsizliği yalnızca tekrarlamakla kalmaz, ona bilimsel bir görünüm de kazandırır. ABD’de yaygın olarak kullanılan COMPAS adlı sistem, 2016’da yayımlanan bir araştırmada belirli gruplardan sanıkları gerçekte olduğundan daha riskli göstermekle eleştirildi. Bu tartışma, «algoritmik ön yargı» kavramını herkesin gündemine taşıdı.\n\nİkinci büyük sorun şeffaflıktır. Pek çok sistemin bir kararı neden verdiği, onu geliştirenler tarafından bile tam olarak açıklanamıyor; uzmanlar bu duruma «kara kutu» sorunu diyor. Üstelik bazı yazılımların kodu ticari sır olarak korunduğu için mahkemeler bile onu inceleyemeyebiliyor. Oysa adil yargılanma hakkı, kişinin hakkındaki kararın gerekçesini bilmesini ve ona itiraz edebilmesini gerektirir.\n\nBu nedenle hukukçuların çoğu, yapay zekânın yalnızca yardımcı bir araç olarak kalması ve son kararın mutlaka bir insan tarafından verilmesi gerektiğini savunuyor. Avrupa Birliği de yargıda kullanılan yapay zekâ sistemlerini «yüksek riskli» olarak sınıflandırarak bu sistemlere sıkı denetim ve şeffaflık şartları getirdi. Çin ise rutin davaların bir bölümünü çevrim içi yürüten «akıllı mahkemeler» kurdu; eleştirmenler bu modelin yargı bağımsızlığını zayıflatabileceğinden endişe ediyor.\n\nSonuç olarak yapay zekâ, yargının yükünü hafifletme potansiyeli taşıyor. Ancak bir sanığın hayatını etkileyen bir kararda vicdan, bağlam ve insanî değerlendirme, hiçbir istatistikle tam olarak ölçülemez. Teknoloji adaletin hizmetinde kaldığı sürece bir kazanç olabilir; adaletin yerine geçmeye başladığı an ise bir tehdide dönüşür.",
      "qs": [
       {
        "q": "Metne göre yapay zekâ mahkemelerde hangi amaçla kullanılmamaktadır?",
        "o": [
         "Benzer eski davaları bulup karşılaştırmak",
         "Binlerce sayfalık belgeyi hızla taramak",
         "Sanıkların ifadelerini kendi başına almak",
         "Yeniden suç işleme ihtimalini puanlamak"
        ],
        "a": 2,
        "e": "Matnda guvohlik olish haqida soʻz yoʻq: C. Qolgan uchtasi sanab oʻtilgan."
       },
       {
        "q": "İnsan yargıçların kararlarıyla ilgili araştırmalar hakkında metinde ne söylenmektedir?",
        "o": [
         "Yargıçların kararları hiçbir dış etkenden etkilenmez.",
         "Yorgunluk bile kararı etkileyebilir; bulgular tartışmalıdır.",
         "İnsan yargıçlar algoritmalardan her zaman daha tutarlıdır.",
         "Öğle yemeğinden sonra verilen kararlar belirgin biçimde daha serttir."
        ],
        "a": 1,
        "e": "«Yorgunluk ve açlık gibi etkenlerden bile… bu bulgular da tartışma konusu»: B. D — matnda «öğle arasından hemen önce»."
       },
       {
        "q": "Metinde «kara kutu» sorunu ile anlatılmak istenen nedir?",
        "o": [
         "Mahkeme kayıtlarının kamuoyundan gizlenmesi",
         "Bir kararın neden verildiğinin açıklanamaması",
         "Algoritmaların çok pahalı donanım gerektirmesi",
         "Yargıçların yeni teknolojilere güvenmemesi"
        ],
        "a": 1,
        "e": "«Bir kararı neden verdiği… tam olarak açıklanamıyor»: B."
       },
       {
        "q": "Yazara göre yapay zekânın yargıdaki en uygun rolü nedir?",
        "o": [
         "Bütün davalarda son kararı tek başına vermek",
         "Yalnızca küçük davalarda yargıcın yerini almak",
         "Son kararı insana bırakan bir yardımcı olmak",
         "Yalnızca gelecekteki suç oranlarını tahmin etmek"
        ],
        "a": 2,
        "e": "«Adaletin hizmetinde kaldığı sürece»; son qaror inson qoʻlida: C."
       },
       {
        "q": "ABD’nin bazı eyaletlerinde yargıçlar, algoritmaların verdiği risk puanlarını dikkate alabilmektedir.",
        "a": 0,
        "e": "Doğru: «yargıçlar… bu puanları dikkate alabiliyor»."
       },
       {
        "q": "COMPAS sistemi, eleştirilerin ardından bütün eyaletlerde yasaklanmıştır.",
        "a": 2,
        "e": "Verilmemiş: tanqid qilingan, lekin taqiqlangani haqida maʼlumot yoʻq."
       },
       {
        "q": "Bazı yazılımların kodunu mahkemelerin bile inceleyememesi mümkündür.",
        "a": 0,
        "e": "Doğru: kod tijorat siri sifatida himoyalangan."
       },
       {
        "q": "Avrupa Birliği, yargıda yapay zekâ kullanımını tamamen yasaklamıştır.",
        "a": 1,
        "e": "Yanlış: taqiqlamagan, «yüksek riskli» deb qatʼiy nazorat qoʻygan."
       },
       {
        "q": "Yazara göre yapay zekâ, geçmiş kararlardaki adaletsizlikleri kendiliğinden düzeltir.",
        "a": 1,
        "e": "Yanlış: aksincha, ularni takrorlaydi va «ilmiy» koʻrinish beradi."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
      "title": "Fırsat Eşitliği: Okul Kapısından Önce Başlayan Yarış",
      "text": "A) Eğitim, uzun zamandır toplumsal hareketliliğin en güçlü aracı olarak görülür: yoksul bir ailede doğan bir çocuğun okul sayesinde hayatını değiştirebileceğine inanılır. Ne var ki araştırmalar, öğrencilerin başarısını öngörmede ailenin sosyoekonomik durumunun hâlâ en belirleyici etkenlerden biri olduğunu gösteriyor. Üstelik farklar çocuklar okula başlamadan önce ortaya çıkıyor; bazı çalışmalar, okul öncesi dönemde bile kelime dağarcığında belirgin uçurumlar bulunduğunu ortaya koyuyor. Erken yaşta oluşan bu dezavantajlar sonraki yıllarda katlanarak büyüyor; bu nedenle müdahale ne kadar geç kalırsa, maliyeti de o kadar artıyor.\n\nB) Ailenin geliri, eğitimin neredeyse her aşamasına sızar. Özel ders, evde sessiz bir çalışma odası, kitaplar ve kurslar, varlıklı ailelerin çocukları için olağan imkânlardır. Düşük gelirli ailelerde ise çocuk okuldan sonra çalışmak zorunda kalabiliyor; ebeveynler de çoğu zaman ödevlerde yardımcı olacak zamana ya da bilgiye sahip olmuyor. Düşük başarı daha az iyi işe, daha az iyi iş de bir sonraki kuşağın daha sınırlı imkânlarına yol açıyor. Bu kısır döngüyü kırmak için burslar, şartlı nakit yardımları ve ücretsiz eğitim malzemeleri gibi telafi edici araçlar öneriliyor.\n\nC) Küresel salgın döneminde okulların kapanması, daha önce pek fark edilmeyen bir eşitsizliği görünür kıldı. Bilgisayarı ya da güvenilir internet bağlantısı olmayan milyonlarca öğrenci, derslerden fiilen koptu ve telafisi yıllar sürecek bir öğrenme kaybı yaşadı. Salgın geçtikten sonra da dijital araçlar eğitimin kalıcı bir parçası olarak kaldı. Uzmanlar, cihaz ve bağlantı desteğinin genel vaatlerle değil, en dezavantajlı öğrencilere doğrudan ulaşan programlarla sağlanmaması durumunda, bu geçici görünen uçurumun kalıcı hâle gelebileceği uyarısında bulunuyor.\n\nD) Kırsal bölgelerdeki okullar ise farklı bir sorunla boğuşuyor: öğretmenlerin sürekliliği. Deneyimli öğretmenler genellikle büyük şehirleri tercih ediyor; uzak köylere atanan genç öğretmenlerin önemli bir bölümü ise ilk fırsatta tayin istiyor. Her yıl öğretmeni değişen bir sınıfta öğrencilerle güven ilişkisi kurmak zorlaşıyor. Bazı ülkeler bu bölgelerde görev yapan öğretmenlere ek ödeme, lojman ve kariyer avantajları sunarak öğretmenlerin daha uzun süre kalmasını sağlamaya çalışıyor.\n\nE) Fırsat eşitliğine yönelik harcamalar çoğu zaman bir tür yardım gibi görülür. Oysa ekonomistler, özellikle erken çocukluk eğitimine yapılan yatırımın, ilerleyen yıllarda daha yüksek gelir, daha az sağlık harcaması ve daha düşük suç oranı olarak topluma fazlasıyla geri döndüğünü hesaplıyor. Bu açıdan bakıldığında eşitsizlikle mücadele, bir iyilik değil, bir toplumun kendi geleceğine yaptığı en akılcı yatırımlardan biridir.",
      "qs": [
       {
        "q": "A paragrafına göre erken yaşta ortaya çıkan dezavantajlarla ilgili hangisi doğrudur?",
        "o": [
         "Okul yıllarında kendiliğinden kapanır.",
         "Zamanla büyür; geç müdahale daha pahalıdır.",
         "Yalnızca kırsal bölgelerde görülmektedir.",
         "Ailenin geliriyle hiçbir ilgisi bulunmamaktadır."
        ],
        "a": 1,
        "e": "«Katlanarak büyüyor… müdahale ne kadar geç kalırsa, maliyeti de o kadar artıyor»: B."
       },
       {
        "q": "B paragrafında aile geliri ile eğitim arasındaki ilişki nasıl tanımlanmaktadır?",
        "o": [
         "Kuşaktan kuşağa süren bir kısır döngü",
         "Tek yönlü ve basit bir neden-sonuç ilişkisi",
         "Yalnızca okul kalitesine bağlı bir ilişki",
         "Zamanla kendiliğinden kaybolan bir bağ"
        ],
        "a": 0,
        "e": "«Bir sonraki kuşağın daha sınırlı imkânlarına… bu kısır döngü»: A."
       },
       {
        "q": "D paragrafına göre kırsal okulların temel sorunlarından biri nedir?",
        "o": [
         "Ders kitaplarının fazla pahalı olması",
         "Öğrenci sayısının her yıl hızla artması",
         "Velilerin okula hiç ilgi göstermemesi",
         "Öğretmenlerin kısa sürede ayrılması"
        ],
        "a": 3,
        "e": "«Genç öğretmenlerin önemli bir bölümü ise ilk fırsatta tayin istiyor»: D."
       },
       {
        "q": "Bir kriz döneminde görünür hâle gelen eşitsizliğin kalıcılaşma tehlikesi",
        "a": 2,
        "e": "C xatbosh — pandemiya va raqamli tafovut."
       },
       {
        "q": "Öğretmenleri uzak bölgelerde tutmak için sunulan teşvikler",
        "a": 3,
        "e": "D xatbosh — qoʻshimcha toʻlov, uy-joy, martaba."
       },
       {
        "q": "Eşitsizlikle mücadelenin bir yardım değil, yatırım olarak görülmesi",
        "a": 4,
        "e": "E xatbosh. Ortiqcha: A va B."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Belediye Ulaşım Hizmetleri Müdürlüğünden bir e-posta aldınız:\n\n«Sayın Velimiz,\n\nŞehrimizdeki okulların çevresinde yaşanan trafik kazalarını azaltmak amacıyla “Güvenli Okul Yolu” projesini başlatıyoruz. Bu kapsamda okul çevrelerinde hız sınırının düşürülmesini, yeni yaya geçitleri ve hız kesiciler yapılmasını, okul giriş ve çıkış saatlerinde gönüllü velilerin görev almasını planlıyoruz.\n\nÇocuğunuzun okul yolunda karşılaştığınız sorunları ve önerilerinizi bizimle paylaşmanızı rica ederiz.\n\nUlaşım Hizmetleri Müdürlüğü»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Doʻstga xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Farzandi siznikidek shu maktabda oʻqiydigan dugonangiz Elif’ga xat yozing: loyiha haqida nima his qilyapsiz va nima qilish kerak deb oʻylaysiz.",
      "tr": "Çocuğu sizin çocuğunuzla aynı okula giden arkadaşınız Elif’e kısa bir e-posta yazınız. Projeyle ilgili duygularınızı ve sizce neler yapılması gerektiğini anlatınız.",
      "m": "Sevgili Elif, belediyeden gelen e-postayı gördün mü? Okulun önündeki o tehlikeli caddeye sonunda yaya geçidi yapılacakmış, gerçekten çok sevindim! Her sabah çocuklar karşıya geçerken çok korkuyordum. Bence okul saatlerinde bir trafik görevlisi de olmalı. Ben sabahları gönüllü olmayı düşünüyorum, sen de katılmak ister misin? Görüşmek üzere!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|elif"
       ],
       [
        "His-tuygʻu",
        "sevin|mutlu|kork|endişe|üzül|harika|rahatla"
       ],
       [
        "Taklif",
        "bence|olmalı|yapılmalı|gerek|isterim|keşke"
       ],
       [
        "Savol",
        "değil mi|sence|sen de|ister misin|gördün mü"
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
      "d": "Ulaşım Hizmetleri Müdürlüğüga rasmiy xat yozing: loyiha haqidagi fikringiz, farzandingiz maktabi atrofidagi muammolar va ularning xavfsizlikka taʼsiri, takliflaringiz.",
      "tr": "Belediye Ulaşım Hizmetleri Müdürlüğüne resmî bir e-posta yazınız. Projeyle ilgili görüşlerinizi belirtiniz; çocuğunuzun okulunun çevresinde hangi sorunlar olduğunu, bunların güvenliği nasıl etkilediğini ve önerilerinizi açıklayınız.",
      "m": "Sayın Ulaşım Hizmetleri Müdürlüğü,\n\n“Güvenli Okul Yolu” projesini büyük bir memnuniyetle öğrendim. Kızım Atatürk İlkokulu’na gidiyor ve okulumuzun çevresindeki trafik, velilerin en büyük endişelerinden biri.\n\nOkulun önündeki cadde ana yola bağlandığı için araçlar burada çok hızlı geçiyor. Yaya geçidi yalnızca caddenin sonunda bulunduğu için öğrencilerin çoğu, okul kapısının tam önünden karşıya koşarak geçiyor. Ayrıca sabahları servis araçları ve velilerin arabaları kaldırımlara park ettiği için çocuklar yolda yürümek zorunda kalıyor. Geçen ay bir öğrencinin kıl payı kazadan kurtulması, bütün velileri ve öğretmenleri çok korkuttu.\n\nBu nedenle okul kapısının önüne ışıklı bir yaya geçidi ve hız kesiciler yapılmasını öneriyorum. Okul saatlerinde kaldırımlara park edilmesi de kesinlikle engellenmelidir. Ben de sabah saatlerinde gönüllü veli olarak görev almaya hazırım.\n\nİlginiz için teşekkür eder, çalışmalarınızda başarılar dilerim.\n\nSaygılarımla,\nMurat Erdem",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|müdürlüğü"
       ],
       [
        "Fikr",
        "memnuniyet|sevin|olumlu|endişe|ancak|teşekkür"
       ],
       [
        "Muammolar",
        "hızlı|geçit|kaldırım|park|servis|kaza|tehlike"
       ],
       [
        "Takliflar",
        "öneriyorum|önerim|yapılmalı|engellenmeli|rica ediyorum|gerekir"
       ],
       [
        "Rasmiy yakun",
        "saygılarımla|iyi çalışmalar|başarılar dilerim"
       ]
      ]
     },
     {
      "id": "2",
      "t": "2-topshiriq · Forumga post (blog)",
      "min": 180,
      "max": 200,
      "lv": "B2",
      "d": "Forumga post yozing: «Maktablarda tabiat taʼlimi majburiy boʻlishi kerakmi?» Fikringizni dalil va misollar bilan asoslang.",
      "tr": "Eğitim üzerine bir çevrim içi forumda tartışmaya katılıyorsunuz. Şehirleşme arttıkça çocukların doğayla bağı zayıflıyor ve bazı eğitimciler okullarda doğa eğitiminin zorunlu ders olmasını savunuyor. Soru şu: “Okullarda doğa eğitimi zorunlu hâle getirilmeli mi?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Ders zili ormanda çalsa\n\nMerhaba arkadaşlar! İki çocuk annesi ve bir öğretmen olarak bu tartışmaya katılmak istedim.\n\nBence okullarda doğa eğitimi zorunlu olmalı. Bugün şehirde büyüyen pek çok çocuk, bir domatesin nasıl yetiştiğini ya da bir ağacın adını bilmiyor. Öğrencilerim teneffüslerde bile telefonlarına bakıyor. Oysa geçen bahar okulumuzun bahçesinde küçük bir sebze bahçesi kurduğumuzda, derse en az ilgi gösteren öğrencilerin bile her sabah fidelerini sulamak için erkenden geldiğini gördüm. Araştırmalar da doğada vakit geçirmenin dikkati ve ruh sağlığını olumlu etkilediğini gösteriyor. Ayrıca doğayı tanımayan ve sevmeyen bir kuşağın, gelecekte onu korumasını bekleyemeyiz. Çevre sorunlarını çözecek olanlar, bugün bahçede toprakla oynayan bu çocuklar olacak.\n\nÖte yandan bu dersin nasıl verileceği de çok önemli. Haftada bir saat sınıfta oturup çevre kirliliği hakkında not tutmak, çocukları doğaya yaklaştırmaz; tam tersine sıkıcı bir zorunluluk hâline getirebilir. Bazı okulların bahçesi bile yok; öğretmenlerin de bu konuda eğitim alması gerekiyor. Bu nedenle belediyelerle iş birliği yapılarak çocuklar yakındaki parklara ve ormanlara götürülebilir.\n\nSonuç olarak doğa eğitimi zorunlu olmalı, ama bir sınav dersi olarak değil, açık havada yaşanarak öğrenilen bir deneyim olarak tasarlanmalı.\n\nSiz ne düşünüyorsunuz? Çocuklarınızın okulunda böyle bir uygulama var mı? Yorumlarda paylaşırsanız sevinirim!",
      "need": [
       [
        "Mavzu",
        "doğa|çevre|bahçe|okul|ders"
       ],
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"
       ],
       [
        "Dalil va misol",
        "örneğin|mesela|çünkü|nedeniyle|bu yüzden|gördüm|araştırma"
       ],
       [
        "Ikkinchi tomon",
        "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz ne düşünüyorsunuz|sizce|yorum|arkadaşlar"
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
      "qs": [
       {
        "q": "Çocukken en çok neyi merak ederdiniz?",
        "kw": "çocuk|merak|soru|yıldız|hayvan|nasıl|neden|sorardım|ilgi|kitap",
        "m": "Çocukken en çok gökyüzünü merak ederdim. Yıldızların neden yanıp söndüğünü, uçakların nasıl havada kalabildiğini babama sürekli sorardım. O da bana uzayla ilgili resimli kitaplar alırdı."
       },
       {
        "q": "Boş zamanlarınızda elinizle bir şey yapmaktan hoşlanır mısınız?",
        "kw": "boş zaman|el|resim|yemek|tamir|örgü|çiz|sev|hoşlan|genellikle",
        "m": "Evet, boş zamanlarımda resim yapmaktan çok hoşlanıyorum. Özellikle hafta sonları sulu boya ile manzara çiziyorum. Bu, bütün haftanın yorgunluğunu unutmama yardım ediyor."
       },
       {
        "q": "Yeni bir yere gitmeden önce o yer hakkında araştırma yapar mısınız?",
        "kw": "araştır|internet|yorum|harita|gezi|yer|önce|plan|bazen|genellikle",
        "m": "Genellikle evet. Gitmeden önce internette yorumları okuyorum ve görmek istediğim yerlerin bir listesini yapıyorum. Ama bazen plansız dolaşıp kendi keşiflerimi yapmayı da seviyorum."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "trenyolu",
       "havalimani"
      ],
      "lv": "B1",
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|tren|uçak|havalimanı|pencere|manzara|kalabalık|bekle|yolcu|hızlı|yavaş|rahat|birinci|ikinci|farklı",
        "m": "Birinci resimde bir tren yolculuğu görüyorum. Yolcular rahatça oturmuş, pencereden yeşil tepelere bakıyor; biri kitap okuyor, biri çay içiyor. İkinci resimde ise kalabalık bir havalimanı var. İnsanlar bavullarıyla uzun bir kuyrukta bekliyor ve çoğu yorgun ve aceleci görünüyor. Birinci yolculuk yavaş ama huzurlu, ikincisi ise hızlı ama stresli görünüyor."
       },
       {
        "q": "Siz nasıl yolculuk yapmayı tercih edersiniz? Neden?",
        "kw": "tercih|tren|uçak|otobüs|araba|hızlı|rahat|ucuz|manzara|çünkü",
        "m": "Kısa mesafelerde treni tercih ediyorum, çünkü hem rahat hem de manzarayı izleyebiliyorum. Ama başka bir ülkeye giderken zaman kazanmak için mecburen uçağa biniyorum."
       },
       {
        "q": "Sizce hızlı yolculuk her zaman daha mı iyidir?",
        "kw": "hız|zaman|yolculuk|keşif|deneyim|çevre|bence|çünkü|her zaman|bazen",
        "m": "Bence her zaman değil. Hızlı yolculuk zaman kazandırıyor, ama yolda gördüğümüz yerleri ve tanıştığımız insanları kaçırıyoruz. Bazen yolculuğun kendisi, varılan yer kadar değerli olabilir."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "teleskop"
      ],
      "lv": "B2",
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Sizce çocuklarda bilime karşı merak nasıl uyandırılabilir?",
         "Çocukken sizi en çok heyecanlandıran keşif neydi?",
         "Okullar çocukların merakını destekliyor mu, yoksa söndürüyor mu?"
        ],
        "kw": "teleskop|gökyüzü|yıldız|çocuk|merak|bilim|deney|soru|öğretmen|okul|ezber|keşif|heyecan|destek",
        "m": "Resimde gece açık havada bir grup çocuk ve bir öğretmen görüyorum. Çocuklardan biri teleskopla gökyüzüne bakıyor, diğerleri de heyecanla sırasını bekliyor. Öğretmen eliyle yıldızları gösteriyor ve bir şeyler anlatıyor.\n\nBence çocuklarda bilim merakı, en iyi kendi gözleriyle görerek ve elleriyle deneyerek uyanır. Kitaptan okumak yerine bir teleskopla Ay’a bakmak ya da basit bir deney yapmak, bir çocuğun aklında çok daha uzun süre kalır. Çocukların sorularına sabırla cevap vermek de çok önemli.\n\nBen çocukken bir yaz köyde ilk kez Samanyolu’nu görmüştüm. Şehirde hiç görmediğim binlerce yıldız beni o kadar etkilemişti ki, uzun süre astronot olmayı hayal ettim.\n\nMaalesef okulların bir kısmı merakı destekleyeceğine söndürüyor. Ezbere dayalı sınavlar yüzünden öğrenciler soru sormak yerine doğru cevabı ezberlemeye çalışıyor. Ama bilim merkezlerine geziler düzenleyen ve deney yaptıran öğretmenler de var. Bence okullar soru soran öğrenciyi ödüllendirmeli; çünkü bilimin başlangıcı doğru cevap değil, iyi bir sorudur."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
      "qs": [
       {
        "q": "«Yaratıcılık doğuştan gelen bir yetenek midir, yoksa eğitimle geliştirilebilir mi?»",
        "pro": [
         "Bazı insanlar çok küçük yaşta olağanüstü bir yetenek gösterir.",
         "Aynı eğitimi alan herkes aynı ölçüde yaratıcı olmaz.",
         "Ünlü sanatçıların ve mucitlerin çoğu çocukken fark edilmiştir."
        ],
        "con": [
         "Yaratıcılık bilgi ve deneyimle beslenen bir beceridir.",
         "Merakı ve soru sormayı destekleyen ortam yaratıcılığı artırır.",
         "Düzenli çalışma ve pratik, yeteneğin önüne geçebilir."
        ],
        "kw": "yaratıcılık|yetenek|doğuştan|eğitim|merak|pratik|deneyim|çalışma|ortam|okul|sanat|bilim|bence|öte yandan",
        "m": "Yaratıcılığın kaynağı, uzun zamandır tartışılan bir konu. Bazı insanlar onun doğuştan gelen bir yetenek olduğunu savunuyor. Gerçekten de bazı çocuklar çok küçük yaşta olağanüstü bir müzik ya da resim yeteneği gösteriyor. Üstelik aynı okulda, aynı öğretmenden eğitim alan öğrencilerin hepsi aynı ölçüde yaratıcı olmuyor; bu da işin içinde doğuştan bir farkın olduğunu düşündürüyor.\n\nÖte yandan yaratıcılığı yalnızca bir yetenek olarak görmek bence eksik bir bakış. Yaratıcılık, farklı şeyler arasında bağlantı kurabilmektir ve bunun için bilgi ve deneyim gerekir. Hiç kitap okumamış birinin özgün bir roman yazması ya da hiç deney yapmamış birinin bilimsel bir buluş yapması çok zor. Ayrıca merakın ve soru sormanın desteklendiği bir ortamda büyüyen çocukların daha yaratıcı olduğu biliniyor. Düzenli çalışma ve pratik de çoğu zaman yeteneğin önüne geçiyor.\n\nBence yaratıcılık bir tohuma benziyor: herkesin içinde farklı büyüklükte bir tohum olabilir, ama onu büyüten şey eğitim, çevre ve emektir. Bu yüzden okulların yalnızca yetenekli öğrencileri değil, bütün öğrencileri denemeye, hata yapmaya ve kendi fikirlerini üretmeye teşvik etmesi gerekiyor."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b15",
   "tr": "15. Bilet",
   "uz": "15-bilet · Meros va kundalik hayot",
   "l": {
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Daha ilk haftam, ama ekip çok sıcak.",
         "Yarın bir iş görüşmesine gideceğim.",
         "İş yerim evime yürüme mesafesinde."
        ],
        "a": 0,
        "e": "Savol: «Yeni işin nasıl gidiyor?» (yangi ishing qanday ketyapti?) — A: hali birinchi haftam, lekin jamoa juda samimiy.",
        "audio": {
         "cast": {
          "Ayşe": "f"
         },
         "lines": [
          [
           "Ayşe",
           "Yeni işin nasıl gidiyor?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Yeni telefonumun kamerası çok iyi.",
         "Kusura bakma, sessizdeymiş, görmedim.",
         "Seni akşam sekizde aramayı düşünüyordum."
        ],
        "a": 1,
        "e": "Savol: «Neden telefonu açmadın?» (nega telefonni olmading?) — B: kechirasan, ovozsiz rejimda ekan, koʻrmabman.",
        "audio": {
         "cast": {
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Neden telefonu açmadın?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Filmin yönetmeni çok ünlü biri.",
         "Sekizde, ama reklamlar on dakika sürer.",
         "Bu filmi geçen yıl izlemiştim."
        ],
        "a": 1,
        "e": "Savol: «Film kaçta başlıyor?» (film soat nechada boshlanadi?) — B: sakkizda, lekin reklamalar oʻn daqiqa davom etadi.",
        "audio": {
         "cast": {
          "Oya": "f"
         },
         "lines": [
          [
           "Oya",
           "Film kaçta başlıyor?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Evet, köşeyi dönünce hemen solda.",
         "İlacını yemekten sonra içmelisin.",
         "Eczaneler pazar günü kapalı olur."
        ],
        "a": 0,
        "e": "Savol: «Yakınlarda bir eczane var mı?» (yaqin atrofda dorixona bormi?) — A: ha, burilishdan keyin darhol chapda.",
        "audio": {
         "cast": {
          "Cem": "m"
         },
         "lines": [
          [
           "Cem",
           "Yakınlarda bir eczane var mı?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Sunumumu dün gece bitirdim.",
         "Toplantı odası üçüncü katta.",
         "Evet, perşembe sabahına kaldı."
        ],
        "a": 2,
        "e": "Savol: «Toplantı ertelendi mi?» (yigʻilish keyinga qoldirildimi?) — C: ha, payshanba ertalabga qoldi.",
        "audio": {
         "cast": {
          "Ece": "f"
         },
         "lines": [
          [
           "Ece",
           "Toplantı ertelendi mi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Dün akşam evde makarna yaptık.",
         "Harika fikir, yeni balıkçıya gidelim.",
         "Lokantalar hafta sonu çok kalabalık."
        ],
        "a": 1,
        "e": "Savol: «Bu akşam dışarıda yemek yiyelim mi?» (bugun kechqurun tashqarida ovqatlanamizmi?) — B: zoʻr fikr, yangi baliq restoraniga boramiz.",
        "audio": {
         "cast": {
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Bu akşam dışarıda yemek yiyelim mi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Ahmet’le geçen yıl tanıştık.",
         "Bilmiyorum, bugün hiç uğramadı.",
         "Ahmet çok çalışkan biridir."
        ],
        "a": 1,
        "e": "Savol: «Ahmet nerede, gördün mü?» (Ahmet qayerda, koʻrdingmi?) — B: bilmayman, bugun umuman kelmadi.",
        "audio": {
         "cast": {
          "Gül": "f"
         },
         "lines": [
          [
           "Gül",
           "Ahmet nerede, gördün mü?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Kışın kayak yapmayı çok severim.",
         "Sıcak bir çay iyi gelirdi şimdi.",
         "Hem de nasıl; kalın bir şey giy."
        ],
        "a": 2,
        "e": "Savol: «Dışarısı soğuk mu?» (tashqari sovuqmi?) — C: juda ham; qalin kiyim kiy. B — taklif, javob emas.",
        "audio": {
         "cast": {
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "Dışarısı soğuk mu?"
          ]
         ]
        }
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B2",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "audio": {
       "cast": {
        "Spiker": "f"
       },
       "lines": [
        [
         "Spiker",
         "On altıncı yüzyılın en ünlü Osmanlı denizcilerinden Piri Reis, denizcilik bilgisini gençliğinde amcası Kemal Reis’le birlikte çıktığı uzun yolculuklarda edindi."
        ],
        [
         "Spiker",
         "1513 yılında ceylan derisi üzerine çizdiği dünya haritası, bugün hâlâ tarihçilerin ilgisini çekiyor. Piri Reis, bu haritayı hazırlarken yirmi kadar eski haritadan yararlandığını, bunlardan birinin Kolomb’a ait olduğunu haritanın üzerine kendi eliyle not etmiştir."
        ],
        [
         "Spiker",
         "Ne yazık ki haritanın yalnızca üçte birlik bir bölümü günümüze ulaşabildi. Bu parçada Atlas Okyanusu, Avrupa ve Afrika’nın batı kıyıları ile Güney Amerika’nın doğu kıyıları görülüyor."
        ],
        [
         "Spiker",
         "Harita yüzyıllarca unutulmuş, ancak 1929’da Topkapı Sarayı müzeye dönüştürülürken yapılan çalışmalar sırasında yeniden bulunmuştur."
        ],
        [
         "Spiker",
         "Haritanın güney ucunda Antarktika’nın gösterildiğine dair iddialar zaman zaman gündeme gelse de, bilim insanlarının büyük çoğunluğu bu görüşü kabul etmiyor; o bölgenin büyük olasılıkla Güney Amerika kıyısının bükülmüş bir çizimi olduğunu düşünüyorlar."
        ],
        [
         "Spiker",
         "Piri Reis’in bir diğer önemli eseri olan Kitab-ı Bahriye ise Akdeniz’in limanlarını, koylarını ve tehlikeli sığlıklarını ayrıntılı çizimlerle anlatan bir denizcilik rehberidir. UNESCO, haritanın beş yüzüncü yılı olan 2013’ü Piri Reis’i anma yılı ilan etmiştir."
        ]
       ]
      },
      "qs": [
       {
        "q": "Piri Reis, denizcilik bilgisini amcasıyla birlikte yaptığı yolculuklarda edinmiştir.",
        "a": 0,
        "e": "Doğru: amakisi Kamol Rais bilan birga dengiz safarlarida oʻrgangan."
       },
       {
        "q": "Haritanın tamamı günümüze eksiksiz olarak ulaşmıştır.",
        "a": 1,
        "e": "Yanlış: faqat uchdan bir qismi saqlangan."
       },
       {
        "q": "Piri Reis, haritasını hazırlarken başka haritalardan da yararlanmıştır.",
        "a": 0,
        "e": "Doğru: yigirmaga yaqin eski xaritadan foydalangan."
       },
       {
        "q": "Harita, Piri Reis’in ölümünden kısa süre sonra Avrupa’daki bir müzede bulunmuştur.",
        "a": 1,
        "e": "Yanlış: 1929-yilda Toʻpqopi saroyida topilgan."
       },
       {
        "q": "Bilim insanlarının çoğu, haritanın Antarktika’yı gösterdiği iddiasını kabul etmektedir.",
        "a": 1,
        "e": "Yanlış: koʻpchilik bu fikrni qabul qilmaydi."
       },
       {
        "q": "Kitab-ı Bahriye, Akdeniz kıyıları hakkında ayrıntılı bilgiler içermektedir.",
        "a": 0,
        "e": "Doğru: limanlar, koʻrfazlar va sayozliklar chizmalar bilan tasvirlangan."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
      "o": [
       "Yazmanın insanı içten rahatlatması",
       "Yalnız yolculuğun insana kendini tanıtması",
       "Dinlemenin konuşmaktan daha etkili olması",
       "Sonuçtan çok sürecin değerini fark etmek",
       "Teknolojiyi hayatın merkezine koymak",
       "Yeni bir dilin dünyayı genişletmesi"
      ],
      "audio": {
       "cast": {
        "Selma": "f",
        "Burak": "m",
        "Leyla": "f",
        "Emre": "m"
       },
       "lines": [
        [
         "Selma",
         "Babamı kaybettikten sonra kimseyle konuşmak istemiyordum. Bir arkadaşım her gece yatmadan önce aklıma geleni bir deftere yazmamı önerdi. İlk günler sadece birkaç satır yazabildim; sonra sayfalar doldu. Şimdi fark ediyorum ki o defter, içimde biriken her şeyi boşalttığım güvenli bir yer oldu. Yazdıkça hafifledim."
        ],
        [
         "Burak",
         "İlk maratonuma hazırlanırken tek düşüncem bitiş çizgisiydi. Yarışa iki hafta kala sakatlandım ve koşamadım. Çok üzüldüm, ama sonra geriye dönüp baktım: o altı ay boyunca her sabah erken kalkmış, sabrı ve düzeni öğrenmiştim. Madalya alamadım, ama asıl kazancın o yolda olduğunu anladım."
        ],
        [
         "Leyla",
         "Otuz yaşıma girdiğimde ilk kez tek başıma Portekiz’e gittim. Yanımda bana karar verecek, beni yönlendirecek kimse yoktu. Kaybolduğum bir akşam, telaşlanmadan sorunu kendi başıma çözebildiğimi gördüm. Birkaç Portekizce kelime de öğrendim elbette, ama asıl keşfim, kendimin ne kadar güçlü olabildiğiydi."
        ],
        [
         "Emre",
         "Yıllardır arabuluculuk yapıyorum; yani anlaşmazlık yaşayan insanları bir masada buluşturuyorum. Mesleğe başladığımda sürekli konuşur, çözüm önerirdim. Zamanla şunu öğrendim: insanlar en çok, sözleri kesilmeden dinlendiklerinde yumuşuyor. Bazen birkaç saniyelik bir sessizlik, uzun bir konuşmadan çok daha fazlasını başarıyor."
        ]
       ]
      },
      "qs": [
       {
        "q": "1. konuşmacı (Selma)",
        "a": 0,
        "e": "Kundalik yozish uni yengillashtirgan: A."
       },
       {
        "q": "2. konuşmacı (Burak)",
        "a": 3,
        "e": "Medal emas, tayyorgarlik yoʻli qadrli boʻlgan: D."
       },
       {
        "q": "3. konuşmacı (Leyla)",
        "a": 1,
        "e": "Yolgʻiz safar oʻzini tanishga yordam bergan: B. F — bir necha soʻz oʻrgangan, lekin asosiy fikr bu emas."
       },
       {
        "q": "4. konuşmacı (Emre)",
        "a": 2,
        "e": "Tinglash va jimlik gapirishdan kuchliroq: C. Ortiqcha: E va F."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
      "map": {
       "w": 370,
       "h": 200,
       "roads": [
        {
         "t": "Sahil Caddesi",
         "x": 0,
         "y": 180,
         "w": 370,
         "h": 18
        }
       ],
       "gate": {
        "t": "Giriş",
        "x": 165,
        "y": 160,
        "w": 40,
        "h": 16
       },
       "paths": [
        [
         185,
         160,
         185,
         113
        ],
        [
         185,
         100,
         80,
         30
        ],
        [
         185,
         100,
         290,
         30
        ]
       ],
       "marks": [
        {
         "t": "Çeşme",
         "x": 185,
         "y": 100,
         "r": 13
        }
       ],
       "img": {
        "src": "img/mock/b15-kroki.jpg",
        "w": 1000,
        "h": 562,
        "alt": "Kroki: Müzeler Bahçesi — güneyde Sahil Caddesi ve Giriş, ortada Çeşme, oradan kuzeybatıya ve kuzeydoğuya giden yollar; A–H harfli binalar"
       },
       "boxes": [
        {
         "l": "A",
         "x": 95,
         "y": 120,
         "w": 66,
         "h": 36
        },
        {
         "l": "B",
         "x": 209,
         "y": 120,
         "w": 66,
         "h": 36
        },
        {
         "l": "C",
         "x": 20,
         "y": 70,
         "w": 70,
         "h": 40
        },
        {
         "l": "D",
         "x": 150,
         "y": 8,
         "w": 70,
         "h": 40
        },
        {
         "l": "E",
         "x": 10,
         "y": 8,
         "w": 62,
         "h": 36
        },
        {
         "l": "F",
         "x": 298,
         "y": 8,
         "w": 62,
         "h": 36
        },
        {
         "l": "G",
         "x": 280,
         "y": 70,
         "w": 70,
         "h": 40
        },
        {
         "l": "H",
         "x": 20,
         "y": 124,
         "w": 62,
         "h": 36
        }
       ]
      },
      "audio": {
       "cast": {
        "Kaan": "m"
       },
       "lines": [
        [
         "Kaan",
         "Müzeler Bahçesi’ne hoş geldiniz! Sahil Caddesi’ndeki ana girişten içeri girdik ve şimdi kuzeye, çeşmeye doğru yürüyoruz."
        ],
        [
         "Kaan",
         "Girişin hemen sağındaki bina müzenin kütüphanesi; araştırmacılar randevu alarak çalışabiliyor. Solundaki bina ise şu an tadilatta olduğu için kapalı."
        ],
        [
         "Kaan",
         "Çeşmeye vardığımızda yol ikiye ayrılıyor. Önce soldaki, kuzeybatıya giden yola sapalım. Bu yolun solunda kalan ilk bina Çini Müzesi; yüzyıllık karoları burada görebilirsiniz."
        ],
        [
         "Kaan",
         "Aynı yolun sonunda karşımıza çıkan büyük bina ise Arkeoloji Müzesi. Bahçenin en eski ve en büyük binası burası."
        ],
        [
         "Kaan",
         "Şimdi çeşmeye geri dönüyoruz. İki yolun arasında, kuzeyde kalan binayı görüyor musunuz? Orası restorasyon atölyesi; camlı duvarından uzmanların eski eserleri nasıl onardığını izleyebilirsiniz."
        ],
        [
         "Kaan",
         "Son olarak sağdaki, kuzeydoğuya giden yola geçin. Bu yolun sağında kalan bina müze kafesi. Yolun sonundaki bina ise yeni sergi salonu; gelecek yıl açılacak."
        ]
       ]
      },
      "qs": [
       {
        "q": "Kütüphane",
        "a": 1,
        "e": "Kirishdan shimolga yurganda darhol oʻngdagi bino: B. A — chapdagi, taʼmirda."
       },
       {
        "q": "Çini Müzesi",
        "a": 2,
        "e": "Chap (shimoli-gʻarbiy) yoʻlning chap tomonidagi birinchi bino: C."
       },
       {
        "q": "Arkeoloji Müzesi",
        "a": 4,
        "e": "Shu yoʻlning oxiridagi katta bino: E."
       },
       {
        "q": "Restorasyon atölyesi",
        "a": 3,
        "e": "Ikki yoʻl orasida, shimolda: D."
       },
       {
        "q": "Müze kafesi",
        "a": 6,
        "e": "Oʻng (shimoli-sharqiy) yoʻlning oʻng tomonida: G. Ortiqcha: A, F, H."
       }
      ]
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Selin Hanım’a göre aşk nedir?",
        "o": [
         "Yalnızca evlilikte ortaya çıkan bir bağ",
         "Sevginin tek bir kişiye yönelen yoğun biçimi",
         "Herkese karşı duyulan genel bir yakınlık"
        ],
        "a": 1,
        "e": "«Sevginin tek bir kişiye yönelmiş, en yoğun hâli»: B. C — bu «sevgi», «aşk» emas.",
        "h": "1-suhbat · Sevgi va ishq",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Selin Hanım": "f"
         },
         "lines": [
          [
           "Sunucu",
           "Selin Hanım, günlük hayatta «sevgi» ve «aşk» kelimelerini çoğu zaman birbirinin yerine kullanıyoruz. Aralarında bir fark var mı?"
          ],
          [
           "Selin Hanım",
           "Var, hem de önemli bir fark. Sevgiyi ailemize, arkadaşlarımıza, hatta bir şehre ya da mesleğe karşı duyabiliriz; geniş ve genel bir yakınlıktır. Aşk ise sevginin tek bir kişiye yönelmiş, en yoğun hâlidir."
          ],
          [
           "Sunucu",
           "Peki aşk neden zamanla değişiyor? İnsanlar «ilk günkü heyecan kalmadı» diye yakınıyor."
          ],
          [
           "Selin Hanım",
           "Çünkü ilk dönemdeki o yoğun heyecan, beynin kısa süreli bir tepkisi. Araştırmalar bu evrenin genellikle bir iki yıl sürdüğünü gösteriyor. Ama bu, sevginin bittiği anlamına gelmiyor. Heyecanın yerini daha sakin ama çok daha derin bir bağlılık alıyor. Sorun, bu doğal geçişi bir kayıp sanmamızda."
          ]
         ]
        }
       },
       {
        "q": "Selin Hanım’a göre ilişkilerdeki asıl sorun nedir?",
        "o": [
         "Heyecanın azalmasını bir kayıp sanmak",
         "Sevginin birkaç yıl içinde tamamen bitmesi",
         "İnsanların aşkı hiç yaşamamış olması"
        ],
        "a": 0,
        "e": "«Sorun, bu doğal geçişi bir kayıp sanmamızda»: A. B — aksincha, sevgi tugamaydi."
       },
       {
        "q": "Doktor Tolga Bey’e göre kas kaybının sonuçlarından biri nedir?",
        "o": [
         "Vücudun daha fazla enerji üretmesi",
         "Düşme ve kemik kırılması riskinin artması",
         "İştahın artması ve hızla kilo alınması"
        ],
        "a": 1,
        "e": "«Düşme ve kırık riski belirgin biçimde artıyor»: B.",
        "h": "2-suhbat · Mushaklar va yosh",
        "audio": {
         "cast": {
          "Gül": "f",
          "Tolga": "m"
         },
         "lines": [
          [
           "Gül",
           "Tolga Bey, yaş ilerledikçe kaslarımızın zayıfladığını söylüyorsunuz. Bu ne zaman başlıyor?"
          ],
          [
           "Tolga",
           "Çoğu insanda otuzlu yaşlardan sonra. Hiçbir önlem alınmazsa, her on yılda kas kütlesinin yüzde üç ile sekizi arasında bir bölümü kaybedilebiliyor."
          ],
          [
           "Gül",
           "Bunun günlük hayata etkisi ne oluyor?"
          ],
          [
           "Tolga",
           "Kaslar yalnızca hareket için değil, dengemiz ve kemiklerimiz için de önemli. Kas azaldıkça metabolizma yavaşlıyor, merdiven çıkmak zorlaşıyor ve özellikle ileri yaşta düşme ve kırık riski belirgin biçimde artıyor."
          ],
          [
           "Gül",
           "En büyük neden yaş mı?"
          ],
          [
           "Tolga",
           "Yaş tek başına belirleyici değil. Asıl etken hareketsizlik ve yetersiz protein alımı. Haftada iki üç gün direnç egzersizi yapan yetmiş yaşındaki biri, hiç hareket etmeyen kırk yaşındaki birinden daha güçlü olabilir."
          ]
         ]
        }
       },
       {
        "q": "Tolga Bey’e göre kas kaybının asıl nedeni nedir?",
        "o": [
         "Yaşın ilerlemesinin tek başına etkisi",
         "Çok sık ve yoğun spor yapılması",
         "Hareketsizlik ve yetersiz protein alımı"
        ],
        "a": 2,
        "e": "«Asıl etken hareketsizlik ve yetersiz protein alımı»: C. A — yoshning oʻzi hal qiluvchi emas deydi."
       },
       {
        "q": "Mehmet Bey’e göre mutasyon nedir?",
        "o": [
         "Virüsün başka bir canlıya dönüşmesi",
         "Virüsün tamamen ortadan kaybolması",
         "Kopyalanırken oluşan küçük değişiklikler"
        ],
        "a": 2,
        "e": "«Virüs çoğalırken genetik bilgisini kopyalıyor… küçük hatalar oluşuyor»: C.",
        "h": "3-suhbat · Viruslar nega oʻzgaradi?",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Mehmet Bey": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Mehmet Bey, grip aşısını neden her yıl yeniden olmamız gerekiyor? Bir kez olmak yetmiyor mu?"
          ],
          [
           "Mehmet Bey",
           "Çünkü grip virüsü sürekli değişiyor. Virüs çoğalırken genetik bilgisini kopyalıyor ve bu kopyalama sırasında küçük hatalar oluşuyor. Bunlara mutasyon diyoruz."
          ],
          [
           "Sunucu",
           "Mutasyon denince insanlar korkuyor; virüs bambaşka bir şeye mi dönüşüyor?"
          ],
          [
           "Mehmet Bey",
           "Hayır, bu çok yaygın bir yanlış anlama. Mutasyonların büyük çoğunluğu zararsızdır, hatta bazıları virüsü zayıflatır. Virüs başka bir canlıya dönüşmez; yalnızca yüzeyindeki bazı yapılar biraz değişir."
          ],
          [
           "Sunucu",
           "Peki bu değişiklik aşıyı nasıl etkiliyor?"
          ],
          [
           "Mehmet Bey",
           "Bağışıklık sistemimiz virüsü tam da o yüzey yapılarından tanıyor. Yapılar değişince eski aşının koruması azalıyor. Bu yüzden bilim insanları her yıl hangi türlerin yayılacağını tahmin edip aşıyı yeniden hazırlıyor."
          ]
         ]
        }
       },
       {
        "q": "Mehmet Bey’e göre grip aşısının her yıl yenilenmesinin nedeni nedir?",
        "o": [
         "Aşının vücutta yalnızca bir ay kalması",
         "Virüsün yüzey yapılarının değişmesi",
         "Virüsün her yıl daha tehlikeli olması"
        ],
        "a": 1,
        "e": "«Yapılar değişince eski aşının koruması azalıyor»: B. C — mutatsiyalarning koʻpi zararsiz deyilgan."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "audio": {
       "cast": {
        "Elif Hoca": "f"
       },
       "lines": [
        [
         "Elif Hoca",
         "Bugün hepimizin sevdiği bir tatlının uzun yolculuğunu konuşacağız: dondurmanın."
        ],
        [
         "Elif Hoca",
         "Soğuk tatlıların geçmişi binlerce yıl öncesine uzanıyor. Mezopotamya’da ve İran’da, dağlardan taşınan kar ve buz, toprağa gömülü buzhanelerde saklanır, sıcak günlerde meyve sularıyla karıştırılarak ikram edilirdi. Yani ilk soğuk tatlılar, bugünkü anlamda dondurmadan çok bir tür buzlu şerbetti."
        ],
        [
         "Elif Hoca",
         "Çin’de ise milattan önceki yüzyıllarda süt ve pirinçten yapılan bir karışımın karla soğutularak yendiği biliniyor."
        ],
        [
         "Elif Hoca",
         "Türk dünyasında ise Kaşgarlı Mahmud’un on birinci yüzyılda yazdığı Divanü Lügati’t-Türk’te, karla hazırlanan tatlı bir içecekten söz edildiği aktarılır. Osmanlı sarayında da yazın şerbetler, Uludağ’dan kalın keçelere sarılarak taşınan karla soğutulurdu."
        ],
        [
         "Elif Hoca",
         "Peki karışımı gerçekten dondurmayı ne mümkün kıldı? Asıl dönüm noktası, buza tuz eklendiğinde sıcaklığın sıfırın çok altına düştüğünün keşfedilmesidir. Bu basit buluş sayesinde tatlıyı yalnızca soğutmak değil, dondurmak da mümkün oldu."
        ],
        [
         "Elif Hoca",
         "Külahta dondurmanın yaygınlaşması ise 1904’te Amerika’daki bir dünya fuarına bağlanır; anlatılana göre kâseleri tükenen bir satıcı, yanındaki gözlemecinin hamurunu külah gibi kıvırmış."
        ],
        [
         "Elif Hoca",
         "Son olarak Maraş dondurması. Onu bıçakla kesilecek kadar sıkı ve sakız gibi uzayan bir tatlı yapan şey, yabani orkidelerin yumrularından elde edilen salep. Ancak bir kilo salep için binlerce orkide yumrusu gerekiyor. Bu yüzden aşırı toplama, bazı orkide türlerini yok olma tehlikesiyle karşı karşıya bırakmış ve koruma kararları alınmasına yol açmıştır."
        ]
       ]
      },
      "qs": [
       {
        "q": "Konuşmacıya göre ilk soğuk tatlılar nasıl hazırlanıyordu?",
        "o": [
         "Süt kaynatılıp soğuk suya bırakılarak",
         "Kar ya da buz meyve sularıyla karıştırılarak",
         "Bal ve un karışımı fırında dondurularak"
        ],
        "a": 1,
        "e": "«Kar ve buz… meyve sularıyla karıştırılarak ikram edilirdi»: B."
       },
       {
        "q": "Konuşmacıya göre dondurma tarihindeki gerçek dönüm noktası nedir?",
        "o": [
         "Buza tuz eklemenin sıcaklığı düşürdüğünün bulunması",
         "Sarayda şerbetlerin karla soğutulmaya başlanması",
         "Dondurmanın külahla satılmaya başlanması"
        ],
        "a": 0,
        "e": "«Asıl dönüm noktası, buza tuz eklendiğinde sıcaklığın… düştüğünün keşfedilmesi»: A."
       },
       {
        "q": "Divanü Lügati’t-Türk hakkında ne söylenmektedir?",
        "o": [
         "Dondurmanın tarifini ayrıntılı biçimde verdiği",
         "Karla hazırlanan tatlı bir içecekten söz ettiği",
         "Osmanlı sarayının mutfağını anlattığı"
        ],
        "a": 1,
        "e": "«Karla hazırlanan tatlı bir içecekten söz edildiği aktarılır»: B."
       },
       {
        "q": "Osmanlı sarayında şerbetler nasıl soğutuluyordu?",
        "o": [
         "Saray bahçesindeki derin kuyularda",
         "Uludağ’dan taşınan karla",
         "Denizden getirilen soğuk suyla"
        ],
        "a": 1,
        "e": "«Uludağ’dan kalın keçelere sarılarak taşınan karla soğutulurdu»: B."
       },
       {
        "q": "Konuşmacıya göre Maraş dondurmasına kendine özgü kıvamını veren nedir?",
        "o": [
         "Orkide yumrularından elde edilen salep",
         "İçine bolca eklenen keçi sütü kreması",
         "Çok uzun süre dövülen şekerli yoğurt"
        ],
        "a": 0,
        "e": "«Onu… sakız gibi uzayan bir tatlı yapan şey… salep»: A."
       },
       {
        "q": "Konuşmacının salep konusunda dile getirdiği kaygı nedir?",
        "o": [
         "Fiyatının her yıl hızla yükselmesi",
         "Bazı orkide türlerinin yok olma tehlikesi",
         "Dondurmanın tadını bozma ihtimali"
        ],
        "a": 1,
        "e": "«Aşırı toplama, bazı orkide türlerini yok olma tehlikesiyle karşı karşıya bırakmış»: B."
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
      "lv": "B2",
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
      "title": "Denizin Terk Ettiği Kent: Efes",
      "text": "İzmir’in Selçuk ilçesi yakınlarındaki Efes, antik çağda Ege’nin en zengin liman kentlerinden biriydi. Ancak Küçük Menderes Nehri’nin yüzyıllar boyunca taşıdığı alüvyonlar limanı yavaş yavaş (1) ___; deniz geri çekildikçe kent de ticari önemini yitirdi. Bugün antik liman, denizden yaklaşık beş kilometre içeride kalıyor.\n\nKentin simgesi hâline gelen Celsus Kütüphanesi, milattan sonra ikinci yüzyılda hem bir anıt mezar hem de bir kütüphane olarak (2) ___. Raflarında on iki bin kadar el yazması tomarın (3) ___ tahmin ediliyor. Ön cephesindeki dört kadın heykeli, bilgeliği, erdemi, aklı ve bilgiyi simgeliyor.\n\nAntik dünyanın yedi harikasından biri sayılan Artemis Tapınağı’ndan ise bugün, bataklık bir alanın ortasında yalnızca tek bir sütun (4) ___. Buna karşılık yaklaşık yirmi dört bin kişiyi (5) ___ büyük tiyatro, hâlâ zaman zaman konserlere ev sahipliği yapıyor.\n\n2015 yılında UNESCO Dünya Mirası Listesi’ne giren Efes’te kazılar, yüz yılı aşkın süredir (6) ___ ve uzmanlara göre kentin henüz yalnızca küçük bir bölümü gün yüzüne çıkarılmış durumda.",
      "o": [
       "doldurdu",
       "inşa edildi",
       "saklandığı",
       "ayakta duruyor",
       "alabilen",
       "sürüyor",
       "yıkıldığı",
       "boşalttı"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 0,
        "e": "«Alüvyonlar limanı … doldurdu» — choʻkindilar portni toʻldirdi. «Boşalttı» maʼnoga zid."
       },
       {
        "q": "2. boşluk",
        "a": 1,
        "e": "«Kütüphane olarak inşa edildi» — qurilgan (majhul nisbat)."
       },
       {
        "q": "3. boşluk",
        "a": 2,
        "e": "«Tomarın saklandığı tahmin ediliyor» — saqlangani taxmin qilinadi."
       },
       {
        "q": "4. boşluk",
        "a": 3,
        "e": "«Tek bir sütun ayakta duruyor» — bitta ustun tik turibdi."
       },
       {
        "q": "5. boşluk",
        "a": 4,
        "e": "«Yirmi dört bin kişiyi alabilen tiyatro» — sigʻdira oladigan."
       },
       {
        "q": "6. boşluk",
        "a": 5,
        "e": "«Kazılar yüz yılı aşkın süredir sürüyor» — davom etmoqda. Ortiqcha: «yıkıldığı», «boşalttı»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
      "o": [
       "Yurt dışında iş bulmak için kısa sürede temel düzeyde Almanca öğrenmem gerekiyor.",
       "On yaşındaki oğlum bilgisayar oyunlarına bayılıyor; kendi oyununu tasarlamayı öğrensin istiyorum.",
       "İş yerinde verileri tablolarla analiz etmem gerekiyor ama programları iyi bilmiyorum.",
       "Toplantılarda ve sunumlarda heyecandan sesim titriyor.",
       "Küçük bir pastane açtım; ürünlerimi internette daha çok kişiye tanıtmak istiyorum.",
       "Sınavlara hazırlanırken çok yavaş okuyor ve okuduğumu çabuk unutuyorum.",
       "Dil bilgisini çok iyi biliyorum ama İngilizce konuşurken takılıyorum.",
       "Emekli oldum; torunlarımla görüntülü konuşmak için akıllı telefonumu kullanmayı öğrenmek istiyorum.",
       "Balkonumda kendi sebzelerimi yetiştirmeyi öğrenmek istiyorum.",
       "Fotoğraf makinemi hep otomatik modda kullanmaktan sıkıldım."
      ],
      "qs": [
       {
        "q": "Kuralları ezbere bildiği hâlde ağzını açınca kelime arayanlara: haftada üç akşam, en fazla altı kişilik gruplarda, ana dili bu dil olan eğitmenlerle yalnızca sohbet. Ders kitabı yok, dil bilgisi anlatımı yok.",
        "a": 6,
        "e": "Grammatikani biladi, lekin gapira olmaydi — suhbat kursi: G."
       },
       {
        "q": "8–12 yaş arası meraklı çocuklar, blokları sürükleyerek önce basit karakterler, sonra kendi bölümleri olan küçük oyunlar tasarlıyor. Dönem sonunda aileler için bir oyun şenliği düzenleniyor.",
        "a": 1,
        "e": "Bolalar oʻz oʻyinini yaratadi: B."
       },
       {
        "q": "Kalabalık karşısında kalbiniz hızlanıyor, söyleyeceklerinizi unutuyorsanız: nefes ve ses çalışmaları, kamera karşısında kısa konuşmalar ve her hafta küçük bir grup önünde uygulama.",
        "a": 3,
        "e": "Omma oldida gapirish qoʻrquvi: D."
       },
       {
        "q": "Ürünleriniz harika ama kimse duymuyorsa: arama motorlarında görünürlük, paylaşım takvimi ve küçük bütçeli reklam kampanyaları üzerine uygulamalı bir program. Kendi işletmenizin hesabı üzerinden çalışıyoruz.",
        "a": 4,
        "e": "Oʻz biznesini internetda tanitish: E."
       },
       {
        "q": "Bir sayfayı üç kez okuyup yine de aklınızda bir şey kalmıyorsa: gözün satırlardaki hareketini yeniden eğiten ve not almadan hatırlamanızı sağlayan teknikler. Sınav dönemindekilere indirim.",
        "a": 5,
        "e": "Tez va eslab qolib oʻqish: F."
       },
       {
        "q": "Raporlarınızı saatler yerine dakikalar içinde hazırlayın: formüller, özet tablolar ve grafiklerle karmaşık sayıları anlamlı sonuçlara dönüştürün. Kursun sonunda kendi iş verilerinizle bir proje hazırlıyorsunuz.",
        "a": 2,
        "e": "Jadvallar bilan maʼlumot tahlili: C."
       },
       {
        "q": "Berlin’de, Viyana’da ya da Zürih’te yeni bir hayata başlamak isteyen yetişkinlere: iki ayda, haftada beş gün yoğun ders; iş görüşmesi ve resmî daire canlandırmaları dahil.",
        "a": 0,
        "e": "Berlin, Vena, Syurix — nemis tili, tezkor kurs: A. G emas — bu yerda noldan oʻrganiladi."
       },
       {
        "q": "Mesajlaşma, görüntülü arama, fotoğraf gönderme… Kendi telefonunuzu getirin; altmış yaş üstü katılımcılara sabırlı eğitmenlerle, yavaş tempoda ve bol tekrarla.",
        "a": 7,
        "e": "Keksalar uchun telefon darsi: H. Ortiqcha: I (sabzavot) va J (fotografiya)."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
      "title": "Değişen Türkiye’de Gündelik Hayat",
      "o": [
       "Ortak Gündemin Parçalanması",
       "Kırsaldan Kente Göçün Sona Ermesi",
       "Aynı Davranışa İki Farklı Bakış",
       "Yakın Duvarlar, Uzak Komşular",
       "Ziyaretçi Kalabalığı ile Koruma Arasında",
       "Dijital Sanatın Yükselişi",
       "İş Hayatına Katılımın Görünmeyen Bedeli",
       "Büyükanne ve Büyükbabaların Yeni Görevi"
      ],
      "qs": [
       {
        "q": "Son elli yılda kentlere göç eden milyonlarca insan, çoğunlukla yüksek apartmanlarda yaşamaya başladı. Bugün pek çok kişi, yalnızca birkaç santimetrelik bir duvarla ayrıldığı komşusunun adını bile bilmiyor. Eskiden bir tabak yemekle başlayan komşuluk, yerini asansörde kısa bir selamlaşmaya bıraktı.",
        "a": 3,
        "e": "Bir-biriga yaqin yashab, uzoq qolgan qoʻshnilar: D. B emas — koʻchish tugagani aytilmagan.",
        "h": "I. paragraf"
       },
       {
        "q": "Kadınların eğitim düzeyi son otuz yılda belirgin biçimde yükseldi ve çalışan kadın sayısı arttı. Ancak araştırmalar, çalışan kadınların büyük bölümünün eve döndüğünde yemek, temizlik ve çocuk bakımının da yükünü tek başına taşıdığını gösteriyor. Sosyologlar bu duruma «ikinci mesai» adını veriyor.",
        "a": 6,
        "e": "Ish hayotidagi ishtirokning koʻrinmas narxi — «ikkinchi smena»: G.",
        "h": "II. paragraf"
       },
       {
        "q": "Eskiden bütün ülke akşam haberlerini aynı saatte, aynı kanalda izlerdi. Bugün ise herkes, ilgi alanlarına göre şekillenen kendi haber akışını okuyor. Bu durum bireysel tercihleri öne çıkarırken, toplumun aynı konuları konuşmasını ve ortak bir gündem etrafında buluşmasını giderek zorlaştırıyor.",
        "a": 0,
        "e": "Umumiy kun tartibining parchalanishi: A.",
        "h": "III. paragraf"
       },
       {
        "q": "Anne ve babanın birlikte çalıştığı ailelerde, çocukların bakımını giderek daha sık büyükanne ve büyükbabalar üstleniyor. Emeklilikte dinlenmeyi bekleyen pek çok yaşlı, kendini sabahtan akşama torun bakarken buluyor. Uzmanlar bu desteğin aileleri güçlendirdiğini, ama yaşlıların yorgunluğunun da çoğu zaman görmezden gelindiğini söylüyor.",
        "a": 7,
        "e": "Buvi va bobolarning yangi vazifasi — nevara qarash: H.",
        "h": "IV. paragraf"
       },
       {
        "q": "Kapadokya ve Efes gibi tarihî yerler, her yıl milyonlarca turisti ağırlıyor. Bu ilgi yerel ekonomiye büyük katkı sağlıyor; ancak aynı kalabalık, binlerce yıllık yapıların aşınmasını da hızlandırıyor. Yetkililer, gelirden vazgeçmeden mirası korumanın yollarını arıyor.",
        "a": 4,
        "e": "Turistlar oqimi va merosni asrash orasida: E.",
        "h": "V. paragraf"
       },
       {
        "q": "Bir genç, yemek masasında telefonuyla arkadaşlarına mesaj atmayı son derece doğal bulurken, büyükbabası bunu sofraya ve aile büyüklerine karşı bir saygısızlık olarak görebiliyor. Uzmanlara göre evdeki pek çok tartışmanın kaynağı, aslında niyet farkı değil, aynı davranışın farklı kuşaklarca farklı yorumlanması.",
        "a": 2,
        "e": "Bir xil xatti-harakatga ikki xil qarash: C. Ortiqcha: B va F.",
        "h": "VI. paragraf"
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "C1",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "Sepetteki Dünya: Çevrim İçi Alışverişin İki Yüzü",
      "text": "Birkaç dokunuşla sipariş verip ertesi gün kapıda paket teslim almak, artık milyonlarca insan için sıradan bir alışkanlık. Küresel salgın döneminde mağazaların kapanması e-ticareti büyük bir sıçramaya taşıdı; ancak salgın sona erdikten sonra da tüketicilerin büyük bölümü eski alışkanlıklarına dönmedi. Bu da sıçramanın geçici değil, kalıcı bir dönüşümün başlangıcı olduğunu gösteriyor.\n\nE-ticaretin en büyük çekiciliği, zaman ve mekân sınırını ortadan kaldırmasıdır. Mağaza mağaza dolaşmak yerine, binlerce ürün dakikalar içinde karşılaştırılabiliyor. Bu kolaylık özellikle küçük kasabalarda yaşayanlar için önemli: büyük mağazaların bulunmadığı bir yerde oturan biri, artık büyük şehirdeki ürün çeşitliliğine ulaşabiliyor. E-ticaret kentle kasaba arasındaki farkı tümüyle silmese de, en azından tüketim düzeyinde belirgin biçimde azaltıyor.\n\nFiyatları karşılaştırabilmek ve diğer alıcıların yorumlarını okuyabilmek, tüketiciyi daha bilinçli kılıyor ve satıcıları rekabete zorluyor. Ne var ki aynı şeffaflık yeni bir sorunu da doğurdu: parayla yazdırılan sahte yorumlar ve şişirilmiş puanlar. Tüketici, kendisine yardım etmesi beklenen bilgiye artık güvenip güvenemeyeceğini sorgular hâle geldi.\n\nGüvenlik de önemli bir endişe kaynağı. Sahte siteler, kart bilgilerinin çalınması ve dolandırıcılık, yalnızca mağdur olan kişiye zarar vermiyor; sektöre duyulan genel güveni de aşındırarak dürüst satıcıların bile müşteri kaybetmesine yol açabiliyor. Bu yüzden pek çok kullanıcı, tanınmış ve güvenli ödeme sistemleri sunan platformları tercih ediyor.\n\nÜrünü görmeden ve dokunmadan almak ise hâlâ en büyük çekincelerden biri. Bu sorun özellikle giyimde belirgin: beden ve renk beklentiyi karşılamadığında ürün geri gönderiliyor. Bazı ülkelerde çevrim içi alınan kıyafetlerin önemli bir bölümünün iade edildiği; iade edilen ürünlerin bir kısmının ise yeniden satılmak yerine imha edildiği biliniyor. Bu da kolaylığın görünmeyen bir çevresel bedeli olduğunu gösteriyor.\n\nTeknoloji bu sorunlara çözüm arıyor. Artırılmış gerçeklik uygulamaları, bir koltuğun salonda nasıl duracağını ya da bir gözlüğün yüze nasıl oturacağını ekranda görmeyi sağlıyor. Yapay zekâ destekli öneri sistemleri ise kullanıcının davranışlarını analiz ederek ona özel ürünler sunuyor; ama bu kişiselleştirme hem verilerimizin nasıl kullanıldığı konusunda yeni soru işaretleri doğuruyor hem de aslında ihtiyacımız olmayan ürünleri almaya yönelik dürtüsel alışverişi körüklüyor.\n\nSonuç olarak e-ticaret hayatımızı kolaylaştıran ve küçük üreticilere dünyaya açılma imkânı veren bir araç. Ancak güven, mahremiyet ve çevre konusundaki sorunlar çözülmedikçe, sepetimize eklediğimiz her kolaylığın bir bedeli olduğunu unutmamak gerekiyor.",
      "qs": [
       {
        "q": "Metne göre salgın döneminde yaşanan sıçrama nasıl yorumlanmaktadır?",
        "o": [
         "Salgınla birlikte sona eren geçici bir hareketlilik",
         "Kalıcı bir dönüşümün başlangıcı",
         "Yalnızca büyük şehirlerde görülen bir değişim",
         "Küçük üreticileri olumsuz etkileyen bir süreç"
        ],
        "a": 1,
        "e": "«Sıçramanın geçici değil, kalıcı bir dönüşümün başlangıcı olduğunu»: B."
       },
       {
        "q": "Metne göre şeffaflığın yol açtığı yeni sorun nedir?",
        "o": [
         "Satıcılar arasındaki rekabetin tamamen bitmesi",
         "Fiyatların her yerde aynı kalması",
         "Sahte yorumlar nedeniyle bilgiye güvenin azalması",
         "Tüketicilerin yorum okumayı bırakması"
        ],
        "a": 2,
        "e": "«Parayla yazdırılan sahte yorumlar… güvenip güvenemeyeceğini sorgular»: C."
       },
       {
        "q": "Güvenlik sorunlarının sektör açısından önemi metinde nasıl açıklanıyor?",
        "o": [
         "Genel güveni sarsarak dürüst satıcılara da zarar verir.",
         "Yalnızca büyük şirketlerin müşterilerini etkiler.",
         "Ödeme sistemlerini tamamen kullanılmaz hâle getirir.",
         "Tüketicileri yalnızca mağazalara yönlendirir."
        ],
        "a": 0,
        "e": "«Sektöre duyulan genel güveni de aşındırarak dürüst satıcıların bile…»: A."
       },
       {
        "q": "Yazara göre kişiselleştirilmiş önerilerin olumsuz yönlerinden biri nedir?",
        "o": [
         "Önerilerin tamamen rastgele olması",
         "Dürtüsel alışverişi körüklemesi",
         "Yalnızca pahalı ürünleri göstermesi",
         "Küçük satıcıları sistem dışında bırakması"
        ],
        "a": 1,
        "e": "«İhtiyacımız olmayan ürünleri almaya yönelik dürtüsel alışverişi körüklüyor»: B."
       },
       {
        "q": "Metne göre e-ticaret, kentle kasaba arasındaki tüketim farkını tamamen ortadan kaldırmıştır.",
        "a": 1,
        "e": "Yanlış: «tümüyle silmese de… azaltıyor»."
       },
       {
        "q": "Ürünü görmeden alma çekincesi en çok giyim alanında hissedilmektedir.",
        "a": 0,
        "e": "Doğru: «özellikle giyimde belirgin»."
       },
       {
        "q": "İade edilen ürünlerin bir kısmı yeniden satılmak yerine yok edilmektedir.",
        "a": 0,
        "e": "Doğru: «yeniden satılmak yerine imha edildiği biliniyor»."
       },
       {
        "q": "Artırılmış gerçeklik uygulamaları, iade oranlarını yarı yarıya düşürmüştür.",
        "a": 2,
        "e": "Verilmemiş: qaytarish ulushiga taʼsiri haqida raqam yoʻq."
       },
       {
        "q": "Yazar, e-ticaretin küçük üreticilere hiçbir fayda sağlamadığını düşünmektedir.",
        "a": 1,
        "e": "Yanlış: «küçük üreticilere dünyaya açılma imkânı veren bir araç»."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
      "title": "Çöpe Giden Sofralar: Gıda İsrafı",
      "text": "A) Dünyada üretilen gıdanın kabaca üçte biri, tarladan sofraya uzanan yolculuğun bir aşamasında kayboluyor ya da çöpe atılıyor. Bu, yüz milyonlarca insanın hâlâ yeterli beslenemediği bir dünyada derin bir çelişkidir. Üstelik sorun yalnızca ahlaki değil: çöpe giden her ürünle birlikte onu üretmek için harcanan su, toprak, emek ve enerji de boşa gidiyor.\n\nB) İsrafın nerede yaşandığı, ülkelerin gelir düzeyine göre büyük farklılık gösteriyor. Gelişmekte olan ülkelerde kayıpların çoğu, yetersiz depolama ve soğutma imkânları nedeniyle hasattan hemen sonra yaşanıyor. Zengin ülkelerde ise israfın büyük bölümü market raflarında ve evlerde gerçekleşiyor. Araştırmalar, tüketicilerin «son kullanma tarihi» ile «tavsiye edilen tüketim tarihi» arasındaki farkı çoğu zaman bilmediğini; bu yüzden hâlâ yenebilir durumdaki pek çok ürünün gereksiz yere atıldığını gösteriyor.\n\nC) Gıda israfının iklim üzerindeki etkisi de sanıldığından büyük. Çöplüklerde havasız ortamda çürüyen yiyecekler, karbondioksitten çok daha güçlü bir sera gazı olan metan açığa çıkarıyor. Sıkça yapılan bir karşılaştırmaya göre gıda israfı bir ülke olsaydı, sera gazı salımında dünyada ilk üç arasında yer alırdı.\n\nD) Bazı ülkeler soruna yasalarla yaklaşıyor. Fransa, 2016 yılında büyük marketlerin satılmayan ama tüketilebilir durumdaki gıdaları imha etmesini yasakladı ve bu ürünlerin yardım kuruluşlarına bağışlanmasını zorunlu hâle getirdi. Türkiye’de ise yüzyıllardır süren «askıda ekmek» geleneği, yeni bir anlam kazanıyor: fırına giren biri, kendi ekmeğinin yanında bir ekmeğin daha parasını ödeyerek onu ihtiyacı olan birine bırakıyor. Benzer bir mantıkla çalışan uygulamalar, restoranların gün sonunda kalan yemeklerini indirimli fiyatla satmasını sağlıyor.\n\nE) Ancak kalıcı değişim, evlerde başlıyor. Alışveriş listesi hazırlamak, buzdolabını düzenli kontrol etmek ve artan yemekleri yeni tariflerle değerlendirmek, israfı belirgin biçimde azaltıyor. Uzmanlar özellikle «üç al iki öde» gibi kampanyalara karşı uyarıyor: indirimli görünen toplu alışveriş, tüketilemeyen ürünler çöpe gittiğinde aslında daha pahalıya mal oluyor.",
      "qs": [
       {
        "q": "A paragrafında gıda israfı neden bir çelişki olarak görülmektedir?",
        "o": [
         "Gıda üretimi her yıl hızla azaldığı için",
         "Pek çok insan hâlâ yeterli beslenemediği için",
         "Marketler gıda fiyatlarını sürekli artırdığı için",
         "Gıdaların büyük bölümü ihraç edildiği için"
        ],
        "a": 1,
        "e": "«Yüz milyonlarca insanın hâlâ yeterli beslenemediği bir dünyada derin bir çelişki»: B."
       },
       {
        "q": "B paragrafına göre zengin ülkelerde israfın nedenlerinden biri nedir?",
        "o": [
         "Ürünlerin üzerindeki tarihlerin yanlış anlaşılması",
         "Hasattan sonra yeterli depoların bulunmaması",
         "Soğutma imkânlarının son derece kısıtlı olması",
         "Tarım ürünlerinin çok pahalı olması"
        ],
        "a": 0,
        "e": "««Son kullanma tarihi» ile «tavsiye edilen tüketim tarihi» arasındaki farkı… bilmediğini»: A. B va C — rivojlanayotgan mamlakatlar uchun."
       },
       {
        "q": "E paragrafına göre «üç al iki öde» gibi kampanyalar neden sorunludur?",
        "o": [
         "Ürünlerin kalitesini belirgin biçimde düşürdükleri için",
         "Marketlerin zarar etmesine yol açtıkları için",
         "Atılan ürünler yüzünden pahalıya geldikleri için",
         "Yalnızca belirli ürünlerde uygulandıkları için"
        ],
        "a": 2,
        "e": "«Tüketilemeyen ürünler çöpe gittiğinde aslında daha pahalıya mal oluyor»: C."
       },
       {
        "q": "Çürüyen yiyeceklerin açığa çıkardığı güçlü bir sera gazı",
        "a": 2,
        "e": "C xatbosh — metan."
       },
       {
        "q": "Bir dayanışma geleneğinin israfla mücadelede yeniden önem kazanması",
        "a": 3,
        "e": "D xatbosh — «askıda ekmek»."
       },
       {
        "q": "Ürün tarihlerine ilişkin bilgi eksikliğinin yol açtığı gereksiz atıklar",
        "a": 1,
        "e": "B xatbosh. Ortiqcha: A va E."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Belediye Çevre Koruma Müdürlüğünden bir e-posta aldınız:\n\n«Sayın Mahalle Sakinimiz,\n\nSon aylarda mahallenizden gürültüyle ilgili çok sayıda şikâyet aldık. Özellikle gece geç saatlerde kafe ve restoranlardan gelen yüksek müzik ile egzozu değiştirilmiş motosikletler, sakinlerimizi rahatsız ediyor. Bu nedenle denetim saatleri, cezalar, bilinçlendirme kampanyaları ve yeni bir şikâyet hattı içeren bir eylem planı hazırlıyoruz.\n\nGürültüden nasıl etkilendiğinizi ve önerilerinizi bizimle paylaşmanızı rica ederiz.\n\nÇevre Koruma Müdürlüğü»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Doʻstga xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Shu mahallada yashaydigan va shovqindan siz kabi aziyat chekayotgan doʻstingiz Can’ga xat yozing: nima his qilyapsiz va belediye nima qilishi kerak (1–2 ta aniq taklif).",
      "tr": "Aynı mahallede oturan ve gürültüden sizin gibi rahatsız olan arkadaşınız Can’a kısa bir e-posta yazınız. Duygularınızı belirtiniz ve belediyenin neler yapması gerektiğine dair bir iki somut öneri yazınız.",
      "m": "Merhaba Can, belediyenin e-postasını gördün mü? Sonunda gürültü için bir şeyler yapacaklarmış, buna çok sevindim! Ben artık geceleri uyuyamıyorum, sabahları işe yorgun gidiyorum. Bence kafeler gece on birden sonra müzik çalmamalı ve gece saatlerinde motosikletlere sıkı denetim yapılmalı. Sen de belediyeye görüşlerini yazacak mısın? Görüşmek üzere!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım"
       ],
       [
        "His-tuygʻu",
        "sevin|mutlu|yorgun|uyuyamıyorum|bıktım|rahatsız|sinir"
       ],
       [
        "Taklif",
        "bence|olmalı|yapılmalı|çalmamalı|gerek|isterim"
       ],
       [
        "Savol",
        "değil mi|sence|sen de|mısın|gördün mü"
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
      "d": "Çevre Koruma Müdürlüğüga rasmiy xat yozing: shovqin qaysi soatlarda va qayerda kuchayishi, u sizga va qoʻshnilarga qanday taʼsir qilishi, takliflaringiz.",
      "tr": "Belediye Çevre Koruma Müdürlüğüne resmî bir e-posta yazınız. Duygularınızı belirtiniz; gürültünün hangi saatlerde ve hangi bölgelerde yoğunlaştığını, size ve komşularınıza etkilerini ve önerilerinizi açıklayınız.",
      "m": "Sayın Çevre Koruma Müdürlüğü,\n\nMahallemizdeki gürültü sorunuyla ilgili bir eylem planı hazırladığınızı öğrenmek beni çok sevindirdi. Beş yıldır Lale Sokağı’nda oturuyorum ve özellikle son bir yıldır bu sorun bütün sokağı ciddi biçimde etkiliyor.\n\nSokağımızdaki kafelerden yükselen müzik, özellikle hafta sonları gece ikiye kadar sürüyor. Ayrıca gece yarısından sonra egzozu değiştirilmiş motosikletler ana caddede yarış yapar gibi hızla geçiyor. Bu nedenle uyku düzenimiz tamamen bozuldu, sabahları işe ve okula yorgun gidiyoruz; yaşlı komşularımız ve küçük çocuklu aileler ise geceleri neredeyse hiç uyuyamıyor.\n\nKafelerin gece on birden sonra açık alanda müzik çalmasının yasaklanmasını ve bu kurala uymayanlara ceza verilmesini öneriyorum. Bunun yanında motosikletler için özellikle gece saatlerinde düzenli denetim yapılmalı ve şikâyet hattı yirmi dört saat açık olmalıdır.\n\nİlginiz için şimdiden teşekkür ederim.\n\nSaygılarımla,\nDeniz Aksoy",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|müdürlüğü"
       ],
       [
        "His va fikr",
        "sevin|memnun|endişe|rahatsız|ancak|teşekkür"
       ],
       [
        "Vaqt va joy",
        "gece|saat|hafta sonu|sokak|cadde|gece yarısı"
       ],
       [
        "Taʼsiri",
        "uyku|uyuyamıyor|yorgun|sağlık|çocuk|yaşlı"
       ],
       [
        "Takliflar",
        "öneriyorum|önerim|yapılmalı|yasaklan|ceza|denetim"
       ],
       [
        "Rasmiy yakun",
        "saygılarımla|iyi çalışmalar|teşekkür ederim"
       ]
      ]
     },
     {
      "id": "2",
      "t": "2-topshiriq · Forumga post (blog)",
      "min": 180,
      "max": 200,
      "lv": "B2",
      "d": "Forumga post yozing: «Universitet talabalarida raqamli chalgʻish (bildirishnomalar, ijtimoiy tarmoqlar, oʻyinlar) qanday muammolar keltirib chiqaradi va qanday yechimlar bor?» Fikringizni dalil va misollar bilan asoslang.",
      "tr": "Dil öğrenenler için hazırlanmış bir çevrim içi forumda tartışmaya katılıyorsunuz. Soru şu: “Üniversite öğrencilerinde dijital dikkat dağınıklığı (bildirimler, sosyal medya, oyunlar) nasıl sorunlara yol açıyor ve hangi çözümler uygulanabilir?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
      "m": "Bildirim sesi mi, ders mi?\n\nMerhaba arkadaşlar! Üniversitede üçüncü sınıf öğrencisi olarak bu konuyu her gün yaşıyorum, bu yüzden deneyimlerimi paylaşmak istedim.\n\nBence dijital dikkat dağınıklığı, öğrencilerin en büyük ama en az konuşulan sorunlarından biri. Ders çalışırken telefona gelen her bildirim, dikkatimizi bölüyor ve yeniden konsantre olmak dakikalar sürüyor. Örneğin geçen dönem bir sınava çalışırken, iki saatlik çalışmanın neredeyse yarısını farkında olmadan sosyal medyada geçirdiğimi fark ettim. Üstelik gece geç saatlere kadar telefona bakmak uyku düzenimizi bozuyor; bu da ertesi günkü derslerde verimimizi düşürüyor ve zamanla notlarımıza da yansıyor.\n\nÖte yandan çözümün telefonu tamamen bırakmak olduğunu düşünmüyorum, çünkü telefon aynı zamanda bir öğrenme aracı. Asıl önemli olan onu nasıl kullandığımız. Ben ders çalışırken telefonumu başka bir odaya bırakıyor ve yirmi beş dakikalık çalışma dilimleri kullanıyorum. Bazı uygulamalar da bildirimleri belirli saatlerde kapatmaya yardım ediyor. Üniversiteler ise öğrencilere zaman yönetimi atölyeleri sunabilir ve sınıflarda telefon kullanımı için ortak kurallar belirleyebilir.\n\nSonuç olarak teknoloji bizim düşmanımız değil; ama onu bilinçli bir şekilde biz yönetmezsek, o bizi yönetiyor. Küçük alışkanlıklarla başlamak bile büyük fark yaratabilir.\n\nSiz dikkatinizi korumak için neler yapıyorsunuz? Yorumlarda paylaşırsanız çok sevinirim!",
      "need": [
       [
        "Mavzu",
        "dikkat|bildirim|telefon|sosyal medya|öğrenci"
       ],
       [
        "Oʻz fikringiz",
        "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"
       ],
       [
        "Muammo va misol",
        "örneğin|mesela|çünkü|nedeniyle|bu yüzden|fark ettim"
       ],
       [
        "Yechimlar",
        "çözüm|kapat|bırak|uygulama|kural|atölye|yapabilir"
       ],
       [
        "Oʻquvchiga murojaat",
        "siz|sizce|yorum|arkadaşlar"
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
      "qs": [
       {
        "q": "Hangi tarihî yeri ya da müzeyi görmek isterdiniz? Neden?",
        "kw": "tarih|müze|şehir|görmek|gezmek|eski|ünlü|çünkü|isterdim|merak",
        "m": "Efes antik kentini görmeyi çok isterdim. Tarihî yerleri gezmeyi seviyorum ve oradaki kütüphanenin fotoğraflarını gördüğümde çok etkilenmiştim. Bence bir yeri gerçekten tanımak için geçmişini de bilmek gerekiyor."
       },
       {
        "q": "Gürültülü bir yerde mi, sessiz bir yerde mi çalışmayı tercih edersiniz?",
        "kw": "sessiz|gürültü|çalış|kafe|kütüphane|müzik|tercih|odak|çünkü|genellikle",
        "m": "Genellikle sessiz bir yerde çalışmayı tercih ediyorum, çünkü gürültüde dikkatimi toplayamıyorum. Ama bazen hafif bir müzik ya da kafedeki uğultu beni rahatlatıyor ve daha verimli olmamı sağlıyor."
       },
       {
        "q": "En sevdiğiniz tatlı hangisi ve onu en çok ne zaman yersiniz?",
        "kw": "tatlı|dondurma|baklava|şeker|yaz|bayram|sev|lezzet|çünkü|özellikle",
        "m": "En sevdiğim tatlı dondurma, özellikle yaz akşamlarında arkadaşlarımla sahilde yürürken yemeyi seviyorum. Kışın ise annemin evde yaptığı sıcak sütlü tatlıları tercih ediyorum."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "semtpazari",
       "kargo"
      ],
      "lv": "B1",
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|pazar|tezgâh|meyve|sebze|satıcı|kalabalık|internet|kargo|kutu|sipariş|ev|birinci|ikinci|farklı",
        "m": "Birinci resimde kalabalık bir semt pazarı görüyorum. Tezgâhlarda renkli meyveler ve sebzeler var; satıcılar bağırarak ürünlerini tanıtıyor, insanlar pazarlık yapıyor. İkinci resimde ise evinin kapısında kargo kutularını teslim alan bir kadın var. Elinde telefonu, muhtemelen siparişini kontrol ediyor. Birinci resimdeki alışveriş daha sosyal ve canlı, ikincisi ise daha hızlı ama yalnız görünüyor."
       },
       {
        "q": "Siz alışverişi daha çok nereden yaparsınız? Neden?",
        "kw": "alışveriş|internet|pazar|market|mağaza|ucuz|hızlı|taze|tercih|çünkü",
        "m": "Kıyafet ve kitap gibi ürünleri genellikle internetten alıyorum, çünkü hem daha ucuz hem de zaman kazandırıyor. Ama meyve ve sebzeyi mutlaka pazardan alıyorum; görmeden ve seçmeden almak istemiyorum."
       },
       {
        "q": "Sizce gelecekte semt pazarları ortadan kalkacak mı?",
        "kw": "pazar|gelecek|internet|kaybol|gelenek|taze|sosyal|bence|çünkü|sanmıyorum",
        "m": "Bence tamamen ortadan kalkmayacak. Pazarlar yalnızca alışveriş yeri değil, aynı zamanda insanların sohbet ettiği sosyal bir mekân. Ancak gençler internetten alışverişe alıştıkça pazarlar biraz küçülebilir."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "israf"
      ],
      "lv": "B2",
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Sizce insanlar neden bu kadar çok yemek israf ediyor?",
         "Siz evde yemek israfını önlemek için neler yapıyorsunuz?",
         "Restoranlar ve marketler bu konuda neler yapabilir?"
        ],
        "kw": "israf|yemek|artık|çöp|tabak|düğün|büfe|plan|alışveriş|buzdolabı|bağış|market|restoran|paylaş",
        "m": "Resimde büyük bir davetten sonra masalarda kalan yemekleri görüyorum. Tabakların çoğu yarı dolu; ekmekler, pilavlar ve tatlılar neredeyse hiç dokunulmadan duruyor. Bir görevli de bu yemekleri büyük bir çöp torbasına döküyor.\n\nBence insanların bu kadar çok yemek israf etmesinin en önemli nedeni, ihtiyaçtan fazla alışveriş yapmak ve misafirlere fazla yemek hazırlamak. Bizim kültürümüzde masada az yemek olması ayıp sayılıyor; bu yüzden her zaman gerekenden fazlası hazırlanıyor. Ayrıca açık büfelerde insanlar tabaklarını yiyebileceklerinden çok daha fazla dolduruyor.\n\nBen evde alışverişe çıkmadan önce mutlaka bir liste hazırlıyorum ve buzdolabını kontrol ediyorum. Artan yemekleri ertesi gün farklı bir tarifle değerlendiriyorum; örneğin bayat ekmeklerden tatlı ya da çorba yapıyoruz.\n\nRestoranlar ve marketler de bu konuda çok şey yapabilir. Gün sonunda kalan ürünler indirimli satılabilir ya da yardım kuruluşlarına bağışlanabilir. Restoranlar porsiyonları küçültebilir ve müşterilere artan yemeklerini paket yapma imkânı sunabilir. Böylece hem israf azalır hem de ihtiyaç sahiplerine destek olunur."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
      "qs": [
       {
        "q": "«Çok ziyaret edilen tarihî mekânlara günlük ziyaretçi sınırı getirilmeli mi?»",
        "pro": [
         "Aşırı kalabalık, binlerce yıllık yapılara kalıcı zarar veriyor.",
         "Sınırlı sayıda ziyaretçi, mekânı daha iyi deneyimler.",
         "Gelecek kuşaklar da bu mirası görebilmelidir."
        ],
        "con": [
         "Turizm, yerel halkın en önemli gelir kaynaklarından biridir.",
         "Sınır, bilet fiyatlarını artırıp mirası zenginlere özgü hâle getirebilir.",
         "Herkesin kendi kültürel mirasını görme hakkı vardır."
        ],
        "kw": "tarih|miras|ziyaretçi|sınır|kalabalık|zarar|turizm|gelir|ekonomi|bilet|koru|hak|kuşak|bence|öte yandan",
        "m": "Tarihî mekânlara ziyaretçi sınırı getirilmesi, son yıllarda dünyanın pek çok yerinde tartışılan bir konu. Sınırı savunanlar, aşırı kalabalığın binlerce yıllık yapılara kalıcı zarar verdiğini söylüyor. Gerçekten de her gün on binlerce insanın dokunduğu taşlar aşınıyor, oluşan nem ve kirlilik duvar resimlerini bozuyor. Ayrıca kalabalık olmadığında ziyaretçiler mekânı çok daha iyi deneyimleyebiliyor. En önemlisi, bu mirası gelecek kuşaklara da sağlam bir şekilde bırakmak zorundayız.\n\nÖte yandan sınırın olumsuz sonuçları da var. Pek çok bölgede turizm, yerel halkın en önemli geçim kaynağı; ziyaretçi sayısının azalması küçük işletmeleri zor durumda bırakabilir. Ayrıca sınır konduğunda bilet fiyatları yükselebilir ve tarihî yerleri görmek yalnızca varlıklı insanların ayrıcalığına dönüşebilir. Oysa herkesin kendi kültürel mirasını görme hakkı var.\n\nBence en makul çözüm, tamamen yasaklamak yerine akıllı bir düzenleme yapmak. Örneğin önceden saatli rezervasyon zorunlu hâle getirilebilir, en hassas bölümler yalnızca küçük gruplara açılabilir ve öğrencilere ücretsiz günler ayrılabilir. Böylece hem mirası koruyabilir hem de onu herkes için erişilebilir kılabiliriz."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "b16",
   "tr": "16. Bilet",
   "uz": "16-bilet · Bilim, tana va sanʼat",
   "l": {
    "min": 40,
    "parts": [
     {
      "t": "1-qism · Savol va javob",
      "k": "mc",
      "lv": "B1",
      "d": "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Geçen hafta sonu çok yağmur yağdı.",
         "Hafta içi her gün çalışıyorum.",
         "Evet, ailemi ziyarete gideceğim."
        ],
        "a": 2,
        "e": "Savol: «Hafta sonu bir planın var mı?» (dam olish kuniga rejang bormi?) — C: ha, oilamni koʻrgani boraman.",
        "audio": {
         "cast": {
          "Ayşe": "f"
         },
         "lines": [
          [
           "Ayşe",
           "Hafta sonu bir planın var mı?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Dil öğrenmek gerçekten sabır istiyor.",
         "Japonca, ama daha çok yeniyim.",
         "Türkçe dersleri salı günleri."
        ],
        "a": 1,
        "e": "Savol: «Hangi dili öğreniyorsun?» (qaysi tilni oʻrganyapsan?) — B: yapon tili, lekin hali yangiman.",
        "audio": {
         "cast": {
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Hangi dili öğreniyorsun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Bence rengi sana çok yakıştı.",
         "Mağaza saat dokuzda kapanıyor.",
         "Elbiseler ikinci kattaymış."
        ],
        "a": 0,
        "e": "Savol: «Bu elbise bana yakıştı mı?» (bu koʻylak menga yarashdimi?) — A: menimcha, rangi senga juda yarashdi.",
        "audio": {
         "cast": {
          "Oya": "f"
         },
         "lines": [
          [
           "Oya",
           "Bu elbise bana yakıştı mı?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Yarın sabah erkenden gelirim.",
         "Yarım saattir; otobüs hâlâ yok.",
         "Otobüs durağı biraz ileride."
        ],
        "a": 1,
        "e": "Savol: «Ne zamandır bekliyorsun?» (qachondan beri kutyapsan?) — B: yarim soatdan beri; avtobus hali yoʻq.",
        "audio": {
         "cast": {
          "Cem": "m"
         },
         "lines": [
          [
           "Cem",
           "Ne zamandır bekliyorsun?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Toplantı çok verimli geçti.",
         "Çocuğum hastalandı, doktora gittik.",
         "Bir sonraki toplantı ayın onunda."
        ],
        "a": 1,
        "e": "Savol: «Neden toplantıya gelmedin?» (nega yigʻilishga kelmading?) — B: bolam kasal boʻlib qoldi, shifokorga bordik.",
        "audio": {
         "cast": {
          "Ece": "f"
         },
         "lines": [
          [
           "Ece",
           "Neden toplantıya gelmedin?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Sinema evime çok yakın.",
         "Bu akşam film izleyelim mi?",
         "Çok, herkese tavsiye ederim."
        ],
        "a": 2,
        "e": "Savol: «Filmi beğendin mi?» (film yoqdimi?) — C: juda, hammaga tavsiya qilaman.",
        "audio": {
         "cast": {
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Filmi beğendin mi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Hayır, kardeşimin; ödünç aldım.",
         "Bisiklet sürmeyi babam öğretti.",
         "Bisiklet yolu parkın içinden geçiyor."
        ],
        "a": 0,
        "e": "Savol: «Bu bisiklet senin mi?» (bu velosiped senikimi?) — A: yoʻq, ukamniki; qarzga oldim.",
        "audio": {
         "cast": {
          "Gül": "f"
         },
         "lines": [
          [
           "Gül",
           "Bu bisiklet senin mi?"
          ]
         ]
        }
       },
       {
        "q": "Duyduğunuz soruya uygun cevap:",
        "o": [
         "Spor yapmak bana çok iyi geliyor.",
         "Pazartesi ve çarşamba akşamları.",
         "Salonun aylık ücreti beş yüz lira."
        ],
        "a": 1,
        "e": "Savol: «Hangi günler spor salonuna gidiyorsun?» (qaysi kunlari sport zaliga borasan?) — B: dushanba va chorshanba kechqurunlari.",
        "audio": {
         "cast": {
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "Hangi günler spor salonuna gidiyorsun?"
          ]
         ]
        }
       }
      ]
     },
     {
      "t": "2-qism · Doğru / Yanlış",
      "k": "mc",
      "lv": "B2",
      "o": [
       "Doğru",
       "Yanlış"
      ],
      "d": "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
      "audio": {
       "cast": {
        "Spiker": "f"
       },
       "lines": [
        [
         "Spiker",
         "Kulaklarının ucundaki uzun siyah tüylerle tanınan karakulak, orta büyüklükte yabani bir kedidir. Adını da Türkçeden alır: «kara kulak»."
        ],
        [
         "Spiker",
         "Karakulak, uyum yeteneği yüksek bir hayvandır. Kurak bozkırlarda, çalılık alanlarda, kayalık dağ yamaçlarında ve seyrek ormanlarda yaşayabilir. Suyun az olduğu yerlerde, ihtiyacının önemli bir bölümünü avlarının vücut sıvısından karşılar."
        ],
        [
         "Spiker",
         "En şaşırtıcı yeteneği, güçlü arka bacaklarıdır. Karakulak, yerden üç metreye kadar sıçrayıp havalanan kuşları uçarken yakalayabilir. Kemirgenler ve küçük memeliler de başlıca avları arasındadır."
        ],
        [
         "Spiker",
         "Çoğunlukla gece ve alacakaranlıkta avlanır. Yalnız yaşamayı tercih eder; her karakulağın kendine ait bir bölgesi vardır ve bu bölgeyi işaretleyerek diğerlerine karşı korur."
        ],
        [
         "Spiker",
         "Dişi karakulak genellikle iki ila dört yavru doğurur. Yavrular yaklaşık on hafta anne sütüyle beslenir, ama avlanmayı öğrenene kadar, yani dokuz on ay boyunca annelerinin yanında kalırlar."
        ],
        [
         "Spiker",
         "Türkiye’de karakulak oldukça nadir görülür. Sayılarının azalması nedeniyle avlanması yasaktır ve tür koruma altındadır. Son yıllarda bazı bölgelerde fotokapanlarla görüntülenmesi, araştırmacılara umut veriyor."
        ]
       ]
      },
      "qs": [
       {
        "q": "Karakulak yalnızca yoğun ormanlarda yaşayabilen bir hayvandır.",
        "a": 1,
        "e": "Yanlış: dashtlarda, butazorlarda, togʻ yonbagʻirlarida ham yashaydi."
       },
       {
        "q": "Karakulak, havalanan kuşları sıçrayarak yakalayabilir.",
        "a": 0,
        "e": "Doğru: uch metrgacha sakrab, uchayotgan qushni ushlaydi."
       },
       {
        "q": "Karakulaklar genellikle kalabalık gruplar hâlinde avlanır.",
        "a": 1,
        "e": "Yanlış: yolgʻiz yashaydi va oʻz hududini qoʻriqlaydi."
       },
       {
        "q": "Karakulak, su ihtiyacının bir bölümünü avlarından karşılayabilir.",
        "a": 0,
        "e": "Doğru: suv kam joyda ehtiyojini oʻljasining tana suyuqligidan oladi."
       },
       {
        "q": "Yavrular doğduktan birkaç hafta sonra annelerinden ayrılır.",
        "a": 1,
        "e": "Yanlış: toʻqqiz-oʻn oy onasi yonida qoladi."
       },
       {
        "q": "Türkiye’de karakulak, sayısı az olduğu için koruma altındadır.",
        "a": 0,
        "e": "Doğru: ovlash taqiqlangan, tur muhofazada."
       }
      ]
     },
     {
      "t": "3-qism · Kim nima haqida?",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
      "o": [
       "Çevrim içi derslerle bir enstrüman öğrenmek",
       "Bir uygulamayla çocuğun uyku düzenini kurmak",
       "Sağlıklı yemek aboneliğinin sağladığı kolaylık",
       "Spor salonunda kazanılan öz güven",
       "Akıllı cihazlarla evi yeniden düzenlemek",
       "Doğada yürüyerek huzur bulmak"
      ],
      "audio": {
       "cast": {
        "Selma": "f",
        "Burak": "m",
        "Leyla": "f",
        "Emre": "m"
       },
       "lines": [
        [
         "Selma",
         "Oğlum her gece saatlerce uyumamak için direniyordu. Bir arkadaşımın önerisiyle telefonuma bir uygulama indirdim. Her akşam aynı saatte ışıkları kısıp uygulamadaki sakin masallardan birini açıyoruz; bitince hafif bir yağmur sesi başlıyor. İki hafta içinde oğlum kendiliğinden yatağına gitmeye başladı."
        ],
        [
         "Burak",
         "İş yoğunluğundan dolayı yıllarca ayakta, ne bulursam onu yedim. Geçen yıl haftalık bir yemek aboneliğine başladım: diyetisyenlerin hazırladığı menüler her pazartesi kapıma geliyor. Artık market listesiyle, akşam ne pişireceğimle uğraşmıyorum; hem kilo verdim hem de akşamlarım bana kaldı."
        ],
        [
         "Leyla",
         "Çocukken piyano çalmayı hep istemiştim ama yakınımızda bir hoca yoktu. Kırk yaşında, başka bir şehirde yaşayan bir öğretmenle görüntülü derslere başladım. Öğretmenim ellerimi kameradan izleyip hatalarımı anında düzeltiyor. Geçen ay ilk kez bir parçayı baştan sona hatasız çaldım."
        ],
        [
         "Emre",
         "Çok utangaç bir çocuktum; eskiden insanlardan kaçmak için uzun yürüyüşlere çıkardım. Bir arkadaşım beni spor salonuna sürükledi. Her hafta biraz daha ağır kaldırdıkça, sadece bedenim değil, kendime bakışım da değişti. Artık toplantılarda söz almaktan çekinmiyorum."
        ]
       ]
      },
      "qs": [
       {
        "q": "1. konuşmacı (Selma)",
        "a": 1,
        "e": "Ilova va ertaklar bilan oʻgʻlining uyqu tartibi: B."
       },
       {
        "q": "2. konuşmacı (Burak)",
        "a": 2,
        "e": "Dietologlar tayyorlagan taomlar obunasi: C."
       },
       {
        "q": "3. konuşmacı (Leyla)",
        "a": 0,
        "e": "Video darslar bilan pianino oʻrganish: A."
       },
       {
        "q": "4. konuşmacı (Emre)",
        "a": 3,
        "e": "Sport zalida oʻziga ishonch: D. F — uzoq yurishlar faqat oʻtmishda edi. Ortiqcha: E va F."
       }
      ]
     },
     {
      "t": "4-qism · Kroki",
      "k": "mc",
      "lv": "B1",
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
      "d": "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
      "map": {
       "w": 370,
       "h": 200,
       "roads": [
        {
         "t": "Kampüs Yolu",
         "x": 338,
         "y": 0,
         "w": 28,
         "h": 200,
         "v": true
        },
        {
         "t": "Park Yolu",
         "x": 0,
         "y": 4,
         "w": 338,
         "h": 18
        }
       ],
       "gate": {
        "t": "Giriş",
        "x": 312,
        "y": 92,
        "w": 26,
        "h": 16
       },
       "paths": [
        [
         312,
         100,
         22,
         100
        ]
       ],
       "marks": [
        {
         "t": "Havuz",
         "x": 180,
         "y": 100,
         "r": 11
        }
       ],
       "img": {
        "src": "img/mock/b16-kroki.jpg",
        "w": 1000,
        "h": 562,
        "alt": "Kroki: kampüs — doğuda Kampüs Yolu ve Giriş, kuzeyde Park Yolu, batıya giden yolun ortasında Havuz; A–H harfli binalar"
       },
       "boxes": [
        {
         "l": "A",
         "x": 240,
         "y": 32,
         "w": 66,
         "h": 56
        },
        {
         "l": "B",
         "x": 240,
         "y": 112,
         "w": 66,
         "h": 56
        },
        {
         "l": "C",
         "x": 118,
         "y": 32,
         "w": 46,
         "h": 56
        },
        {
         "l": "D",
         "x": 118,
         "y": 112,
         "w": 46,
         "h": 56
        },
        {
         "l": "E",
         "x": 30,
         "y": 32,
         "w": 70,
         "h": 56
        },
        {
         "l": "F",
         "x": 30,
         "y": 112,
         "w": 70,
         "h": 56
        },
        {
         "l": "G",
         "x": 196,
         "y": 112,
         "w": 36,
         "h": 56
        },
        {
         "l": "H",
         "x": 196,
         "y": 32,
         "w": 36,
         "h": 56
        }
       ]
      },
      "audio": {
       "cast": {
        "Kaan": "m"
       },
       "lines": [
        [
         "Kaan",
         "Kampüse hoş geldiniz! Kampüs Yolu’ndaki doğu girişinden içeri girdik ve şimdi ana yürüyüş yolundan batıya doğru ilerleyeceğiz."
        ],
        [
         "Kaan",
         "Girişten girer girmez sağınızda gördüğünüz bina Öğrenci Yurdu. Yurdun tam karşısındaki bina ise spor salonu."
        ],
        [
         "Kaan",
         "Biraz daha yürüyün. Havuza varmadan önce iki küçük bina var: sağdaki kafeterya, soldaki ise Araştırma Merkezi. Laboratuvarlar orada."
        ],
        [
         "Kaan",
         "Havuzu geçtikten sonra sağınızdaki ilk bina Öğretim Merkezi; derslerin büyük çoğunluğu burada yapılıyor."
        ],
        [
         "Kaan",
         "Ana yolun sonuna, yani kampüsün en batısına geldiğimizde, sağınızda Park Yolu’na bakan bina Park Yolu Daireleri; yüksek lisans öğrencileri ve aileleri orada kalıyor."
        ],
        [
         "Kaan",
         "Dairelerin tam karşısındaki bina ise kreş. Çalışanlarımızın ve öğrencilerimizin çocukları gün boyu burada."
        ]
       ]
      },
      "qs": [
       {
        "q": "Öğrenci Yurdu",
        "a": 0,
        "e": "Sharqdagi kirishdan gʻarbga yurganda darhol oʻngdagi (shimoldagi) bino: A. B — roʻparasi, sport zali."
       },
       {
        "q": "Araştırma Merkezi",
        "a": 6,
        "e": "Hovuzgacha boʻlgan ikki kichik binoning chapdagisi (janubdagisi): G. H — kafeteriy."
       },
       {
        "q": "Öğretim Merkezi",
        "a": 2,
        "e": "Hovuzdan keyin oʻngdagi birinchi bino: C."
       },
       {
        "q": "Park Yolu Daireleri",
        "a": 4,
        "e": "Yoʻlning oxirida, oʻng tomonda, Park Yolu’ga qaragan bino: E."
       },
       {
        "q": "Kreş",
        "a": 5,
        "e": "Uylarning roʻparasi: F. Ortiqcha: B, D, H."
       }
      ]
     },
     {
      "t": "5-qism · Suhbatlar",
      "k": "mc",
      "lv": "B2",
      "d": "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "qs": [
       {
        "q": "Mehmet Bey’e göre sarımsağın faydalı bileşeni ne zaman oluşur?",
        "o": [
         "Sarımsak bütün hâlde yutulduğunda",
         "Sarımsak ezildiğinde ya da doğrandığında",
         "Sarımsak uzun süre kaynatıldığında"
        ],
        "a": 1,
        "e": "«Ezildiğinde ya da doğrandığında… allisin oluşuyor»: B. A — butunligicha yutish deyarli foyda bermaydi.",
        "h": "1-suhbat · Sarimsoq",
        "audio": {
         "cast": {
          "Gül": "f",
          "Mehmet Bey": "m"
         },
         "lines": [
          [
           "Gül",
           "Mehmet Bey, sarımsağın çok faydalı olduğunu duyuyoruz. Bu bir inanış mı, yoksa bilimsel bir gerçek mi?"
          ],
          [
           "Mehmet Bey",
           "Bilimsel bir temeli var. Sarımsaktaki en önemli bileşen allisin. İlginç olan, bütün bir sarımsak dişinde allisin bulunmaması. Diş ezildiğinde ya da doğrandığında, hücrelerdeki iki madde birbiriyle karşılaşıyor ve allisin o anda oluşuyor. Sarımsağın o keskin kokusu da buradan geliyor."
          ],
          [
           "Gül",
           "Yani bazı insanların yaptığı gibi bütün bir dişi yutmanın faydası yok mu?"
          ],
          [
           "Mehmet Bey",
           "Çok az. Bir de şuna dikkat etmek gerekiyor: allisin ısıya dayanıksız. Bu yüzden sarımsağı ezdikten sonra yemeğe eklemeden önce on dakika kadar bekletmenizi öneririm; böylece bileşen oluşmaya zaman bulur ve pişirme sırasında tamamen kaybolmaz."
          ]
         ]
        }
       },
       {
        "q": "Mehmet Bey, sarımsağı pişirmeden önce ne yapılmasını öneriyor?",
        "o": [
         "Ezdikten sonra bir süre bekletmeyi",
         "Bütün dişleri suda haşlamayı",
         "Kabuğuyla birlikte kızartmayı"
        ],
        "a": 0,
        "e": "«Ezdikten sonra… on dakika kadar bekletmenizi öneririm»: A."
       },
       {
        "q": "Tolga Bey’e göre ekranların uykuya etkisi nedir?",
        "o": [
         "Göz yorgunluğunu tamamen ortadan kaldırması",
         "Mavi ışığın uyku hormonunu geciktirmesi",
         "Uykuya dalmayı belirgin biçimde hızlandırması"
        ],
        "a": 1,
        "e": "«Mavi ışık… melatonin salgılanmasını geciktiriyor»: B.",
        "h": "2-suhbat · Sogʻlom uyqu",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Tolga": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Tolga Bey, iyi bir uyku için yatak odası nasıl olmalı?"
          ],
          [
           "Tolga",
           "Serin, karanlık ve sessiz. Oda sıcaklığının on sekiz derece civarında olması idealdir; çok sıcak bir odada vücut ısısı düşemediği için uykuya dalmak zorlaşır. Yatmadan bir saat önce ışıkları yavaş yavaş kısmak da beyne «gün bitiyor» mesajı verir."
          ],
          [
           "Sunucu",
           "Peki yatakta telefona bakmak ne kadar zararlı?"
          ],
          [
           "Tolga",
           "Ekranların yaydığı mavi ışık, uyku hormonu olan melatoninin salgılanmasını geciktiriyor. Üstelik okuduğumuz bir mesaj ya da izlediğimiz bir video zihnimizi uyanık tutuyor."
          ],
          [
           "Sunucu",
           "Hafta içi az uyuyup hafta sonu uzun uyuyanlar için ne söylersiniz?"
          ],
          [
           "Tolga",
           "Hafta sonu uzun uyumak biraz rahatlatır, ama haftanın uykusuzluğunu tam olarak telafi etmez. Üstelik pazartesi sabahı uyum saatimizi bozar. En iyisi her gün aynı saatte yatıp kalkmak."
          ]
         ]
        }
       },
       {
        "q": "Tolga Bey, hafta sonu uzun uyumak hakkında ne düşünüyor?",
        "o": [
         "Haftanın bütün uykusuzluğunu telafi eder.",
         "Rahatlatır, ama eksik uykuyu tam karşılamaz.",
         "Sağlık açısından hiçbir faydası yoktur."
        ],
        "a": 1,
        "e": "«Biraz rahatlatır, ama haftanın uykusuzluğunu tam olarak telafi etmez»: B."
       },
       {
        "q": "Leyla Hanım kendisi için neden «maalesef fedakârım» diyor?",
        "o": [
         "Hayır diyemediği için kendini ihmal ettiği için",
         "Çevresi onun iyiliklerini hiç fark etmediği için",
         "Fedakârlığın toplumda değer görmediği için"
        ],
        "a": 0,
        "e": "«Kimseye hayır diyemiyorum… kendime hiç zaman kalmıyor»: A.",
        "h": "3-suhbat · «Afsuski, fidoyiman»",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Leyla": "f"
         },
         "lines": [
          [
           "Sunucu",
           "Leyla Hanım, yeni kitabınızın adı «Maalesef Fedakârım». Fedakârlık güzel bir şey değil mi? Neden «maalesef»?"
          ],
          [
           "Leyla",
           "Güzel, ama ölçüsü kaçınca insanı tüketiyor. Ben yıllarca kimseye hayır diyemedim. Arkadaşım taşınacak, ben yardıma gidiyorum; iş yerinde biri işini yetiştiremiyor, ben üstleniyorum. Sonunda kendime, sağlığıma, sevdiğim işlere hiç zaman kalmadı."
          ],
          [
           "Sunucu",
           "Çevrenizdekiler bunun farkında mıydı?"
          ],
          [
           "Leyla",
           "Fazlasıyla. Hatta zamanla benim her şeye «evet» diyeceğimi varsaymaya başladılar. Bu da beni hem yordu hem de kırdı."
          ],
          [
           "Sunucu",
           "Peki şimdi ne öneriyorsunuz?"
          ],
          [
           "Leyla",
           "Fedakârlığı bırakmayı değil, ona sınır koymayı. Başkasına yardım etmek, kendinizi tamamen unutmanız anlamına gelmemeli. Sağlıklı bir «hayır», uzun vadede ilişkileri de korur."
          ]
         ]
        }
       },
       {
        "q": "Leyla Hanım’ın önerisi nedir?",
        "o": [
         "Başkalarına yardım etmeyi tamamen bırakmak",
         "Fedakârlığa sağlıklı sınırlar koymak",
         "Yalnızca aile üyelerine yardım etmek"
        ],
        "a": 1,
        "e": "«Fedakârlığı bırakmayı değil, ona sınır koymayı»: B."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "mc",
      "lv": "C1",
      "d": "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
      "audio": {
       "cast": {
        "Elif Hoca": "f"
       },
       "lines": [
        [
         "Elif Hoca",
         "Bugün basit görünen ama yanıtı hiç de basit olmayan bir soruyla başlamak istiyorum: sanat neden var?"
        ],
        [
         "Elif Hoca",
         "En genel tanımıyla sanat, insanın doğa ve çevresi karşısında yaşadığı duygu ve düşünceleri estetik bir biçimde ifade etmesidir. Bu ifade bir resim, bir melodi, bir dans ya da bir şiir olabilir."
        ],
        [
         "Elif Hoca",
         "Sanat insanlık kadar eskidir. Bilinen en eski mağara resimlerinin kırk bin yıldan daha eski olduğu düşünülüyor. Yani insanlar yazıyı bulmadan çok önce, deneyimlerini resimlerle birbirine anlatıyordu. Bu açıdan sanat, belki de insanın ilk iletişim biçimlerinden biridir."
        ],
        [
         "Elif Hoca",
         "Sanatın bireye etkisi de bilimsel olarak inceleniyor. Bir araştırmada, daha önce hiç sanat eğitimi almamış katılımcıların bile yalnızca kırk beş dakika resim yaptıktan sonra stres hormonu düzeylerinin belirgin biçimde düştüğü görülmüş. Demek ki sanatın faydası yetenekli olmaya bağlı değil."
        ],
        [
         "Elif Hoca",
         "Sanat eğitimi alan çocuklarda ise başka kazanımlar dikkat çekiyor: bir eseri bitirmenin verdiği öz güven, başkalarının duygularını anlama becerisi, yani empati, ve bir koroda ya da tiyatro grubunda birlikte çalışmayı öğrenmek."
        ],
        [
         "Elif Hoca",
         "Sık yapılan bir hata, sanatı bilimin karşıtı olarak görmektir. Oysa Leonardo da Vinci, insan anatomisini resim yapabilmek için inceledi; pek çok bilim insanı da en önemli buluşlarının hayal gücü sayesinde mümkün olduğunu söyler."
        ],
        [
         "Elif Hoca",
         "Sonuç olarak sanat bir lüks değil; bireyin iç dünyasını zenginleştiren, toplumu daha duyarlı kılan temel bir ihtiyaçtır."
        ]
       ]
      },
      "qs": [
       {
        "q": "Konuşmacıya göre sanat nedir?",
        "o": [
         "İnsanları yalnızca eğlendirmeye yarayan bir uğraş",
         "Duygu ve düşüncelerin estetik biçimde ifadesi",
         "Yalnızca resim ve müzikten oluşan bir faaliyet"
        ],
        "a": 1,
        "e": "«Duygu ve düşünceleri estetik bir biçimde ifade etmesidir»: B."
       },
       {
        "q": "Mağara resimlerinden hangi sonuç çıkarılmaktadır?",
        "o": [
         "Sanatın yazıdan önce bir iletişim aracı olduğu",
         "Sanatın yalnızca zenginlere özgü olduğu",
         "İlk resimlerin dinî törenler için yapıldığı"
        ],
        "a": 0,
        "e": "«Yazıyı bulmadan çok önce… ilk iletişim biçimlerinden biri»: A."
       },
       {
        "q": "Konuşmacının aktardığı araştırma neyi göstermektedir?",
        "o": [
         "Yalnızca yetenekli kişilerin sanattan fayda gördüğünü",
         "Resim yapmanın stresi azaltabildiğini",
         "Sanat eğitiminin en az bir yıl sürmesi gerektiğini"
        ],
        "a": 1,
        "e": "«Kırk beş dakika resim yaptıktan sonra stres hormonu düzeyleri… düşmüş»: B."
       },
       {
        "q": "Konuşmacıya göre sanat eğitimi çocuklara aşağıdakilerden hangisini kazandırmaz?",
        "o": [
         "Bir eseri bitirmenin verdiği öz güveni",
         "Başkalarının duygularını anlama becerisini",
         "Laboratuvarda deney yapma yeteneğini"
        ],
        "a": 2,
        "e": "Oʻziga ishonch, empatiya va jamoada ishlash sanab oʻtilgan; laboratoriya tajribasi yoʻq: C."
       },
       {
        "q": "Leonardo da Vinci örneği neyi desteklemek için kullanılmıştır?",
        "o": [
         "Sanatla bilimin birbirini beslediğini",
         "Ressamların bilimden uzak durması gerektiğini",
         "Anatominin yalnızca hekimleri ilgilendirdiğini"
        ],
        "a": 0,
        "e": "Sanʼat va ilm bir-biriga zid emas — Leonardo misoli: A."
       },
       {
        "q": "Konuşmacının vardığı sonuç nedir?",
        "o": [
         "Sanat, toplumun temel bir ihtiyacıdır.",
         "Sanat, yalnızca boş zaman etkinliğidir.",
         "Sanat eğitimi isteğe bağlı olmalıdır."
        ],
        "a": 0,
        "e": "«Sanat bir lüks değil… temel bir ihtiyaçtır»: A."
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
      "lv": "B2",
      "d": "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
      "title": "Perdenin Ardındaki İki Dost: Karagöz ve Hacivat",
      "text": "Karagöz ve Hacivat, Türk gölge oyununun en tanınmış iki karakteridir. Oyun, arkasından ışık verilen beyaz bir perdeye, deve ya da sığır derisinden yapılmış renkli figürlerin gölgelerinin (1) ___ dayanır. Figürler ışığı geçirecek kadar ince işlendiği için perdede renkli birer görüntü gibi belirir.\n\nBütün karakterleri tek bir sanatçı, «hayalî» canlandırır: figürleri sopalarla oynatırken her birine farklı bir ses (2) ___. Karagöz okumamış ama zeki ve dobra bir halk adamıdır; Hacivat ise süslü, ağdalı bir dil kullanmayı seven, kendini bilgili sayan bir karakterdir. Oyunun mizahı büyük ölçüde bu iki farklı dünyanın (3) ___ doğan yanlış anlamalardan beslenir.\n\nGölge oyunu yalnızca güldürmekle kalmaz; toplumdaki aksaklıkları ve gündelik sorunları da üstü kapalı bir biçimde (4) ___. Bu yüzden yüzyıllar boyunca hem halkın hem de sarayın ilgisini çekmiştir.\n\nÖzellikle Ramazan akşamlarında kahvehanelerde (5) ___ bu oyunlar, televizyonun yaygınlaşmasıyla eski gücünü yitirdi. Karagöz, 2009 yılında UNESCO İnsanlığın Somut Olmayan Kültürel Mirası Temsilî Listesi’ne (6) ___; bugün bazı ustalar bu sanatı okullarda ve festivallerde çocuklara tanıtarak yaşatmaya çalışıyor.",
      "o": [
       "yansıtılmasına",
       "verir",
       "çatışmasından",
       "eleştirir",
       "sahnelenen",
       "alındı",
       "susturur",
       "kapandı"
      ],
      "qs": [
       {
        "q": "1. boşluk",
        "a": 0,
        "e": "«Gölgelerinin yansıtılmasına dayanır» — soyalar pardaga tushirilishiga asoslanadi."
       },
       {
        "q": "2. boşluk",
        "a": 1,
        "e": "«Her birine farklı bir ses verir» — har biriga boshqacha ovoz beradi."
       },
       {
        "q": "3. boşluk",
        "a": 2,
        "e": "«İki farklı dünyanın çatışmasından doğan» — toʻqnashuvidan tugʻiladigan."
       },
       {
        "q": "4. boşluk",
        "a": 3,
        "e": "«Aksaklıkları üstü kapalı bir biçimde eleştirir» — yashirin tanqid qiladi."
       },
       {
        "q": "5. boşluk",
        "a": 4,
        "e": "«Kahvehanelerde sahnelenen bu oyunlar» — sahnaga qoʻyiladigan."
       },
       {
        "q": "6. boşluk",
        "a": 5,
        "e": "«Listesi’ne alındı» — roʻyxatga kiritildi. Ortiqcha: «susturur», «kapandı»."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
      "o": [
       "Turizm okudum; yabancı misafirleri karşılayıp onlara bölgeyi tanıtmak istiyorum.",
       "Telefonda insanlarla konuşmayı seviyorum ve vardiyalı çalışmaya hazırım.",
       "Düğün ve konferans gibi organizasyonların her aşamasını planlamakta deneyimliyim.",
       "Fotoğraf ve video kurgusunda iyiyim; kısa ve etkileyici videolar hazırlayabilirim.",
       "Gümrük işlemlerini iyi biliyorum ve sık seyahat etmekten çekinmem.",
       "Bir markanın sosyal medya hesaplarını yönetip içerik üretmek istiyorum.",
       "Muhasebe programlarını kullanıyorum; küçük bir işletmenin faturalarını tutabilirim.",
       "Yıllarca satış danışmanı olarak çalıştım; artık bir mağazanın ekibini yönetmek istiyorum.",
       "Bir hastanenin hasta kabul biriminde çalışmak istiyorum.",
       "Çocuklara yüzme öğreten bir antrenörüm; yaz kampında iş arıyorum."
      ],
      "qs": [
       {
        "q": "Markamızın görsel paylaşım ve video platformlarındaki sesi olacak, aylık paylaşım planı hazırlayıp takipçi yorumlarını yanıtlayacak yaratıcı bir ekip arkadaşı arıyoruz. Portfolyonuzu göndermeyi unutmayın.",
        "a": 5,
        "e": "Brendning ijtimoiy tarmoqlari va kontenti: F."
       },
       {
        "q": "Yeni açılan müşteri hizmetleri birimimizde gelen aramaları sabırla yanıtlayacak, sorunlara hızlı çözüm üretecek ve gece vardiyasına uyum sağlayabilecek çalışma arkadaşları arıyoruz.",
        "a": 1,
        "e": "Qoʻngʻiroqlarga javob, smenali ish: B."
       },
       {
        "q": "Avrupa’ya ürün gönderen lojistik firmamızda gümrük belgelerini hazırlayacak, ithalat-ihracat süreçlerini takip edecek ve gerektiğinde yurt dışındaki fuarlara katılacak bir uzman alınacaktır.",
        "a": 4,
        "e": "Bojxona hujjatlari, xorijga safarlar: E."
       },
       {
        "q": "Zincir mağazalarımızın Ankara şubesinde vitrin düzeninden stok sayımına, personel vardiyalarından günlük satış hedeflerine kadar her şeyden sorumlu olacak deneyimli bir yönetici arıyoruz. Hafta sonu çalışmak zorunludur.",
        "a": 7,
        "e": "Doʻkon jamoasini boshqarish: H."
       },
       {
        "q": "Küçük ölçekli işletmemizde alış ve satış faturalarını kaydedecek, banka hareketlerini takip edecek, tercihen muhasebe yazılımı kullanabilen bir çalışma arkadaşı arıyoruz. Yarı zamanlı çalışmak mümkündür.",
        "a": 6,
        "e": "Kichik biznesning hisob-fakturalari: G."
       },
       {
        "q": "Kurumsal müşterilerimizin toplantı, lansman ve gala yemeklerini mekân seçiminden ses sistemine, ikramdan davetiyeye kadar baştan sona planlayacak ve bütçesini yönetecek bir proje sorumlusu alınacaktır.",
        "a": 2,
        "e": "Tadbirlarni boshidan oxirigacha rejalash: C."
       },
       {
        "q": "Kapadokya’daki butik otelimizde yabancı konuklarımızı karşılayacak, onlara bölgedeki gezi rotalarını tanıtacak ve gerektiğinde günlük turlara eşlik edecek, en az iki yabancı dil bilen ekip arkadaşları arıyoruz.",
        "a": 0,
        "e": "Chet ellik mehmonlarni kutib olib, mintaqani tanishtirish: A."
       },
       {
        "q": "Haber sitemizin video ekibine katılacak, çekilen görüntüleri kısa ve etkileyici haber videolarına dönüştürecek, renk düzeltme ve alt yazı programlarını iyi kullanan bir çalışma arkadaşı arıyoruz.",
        "a": 3,
        "e": "Video montaj: D. Ortiqcha: I (shifoxona) va J (suzish murabbiyi)."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
      "title": "İbn Sina: Bin Yıl Önceki Hekim",
      "o": [
       "Batı’da Avicenna Adıyla Yaşayan Miras",
       "Erken Yaşta Parlayan Bir Zekâ",
       "Bir Öğretmenin Öğrencilerine Mektupları",
       "Akılla Varlığı Açıklama Çabası",
       "Yüzyıllarca Okutulan Bir Tıp Ansiklopedisi",
       "Sürgünde ve Zindanda Yazılan Eserler",
       "Modern Tıbbın Unuttuğu Yöntemler",
       "Tek Bir Alana Sığmayan Merak"
      ],
      "qs": [
       {
        "q": "İbn Sina, 980 yılında Buhara yakınlarındaki Afşana köyünde, yani bugünkü Özbekistan topraklarında doğdu. On yaşına geldiğinde Kur’an’ı ezberlemiş, kısa sürede mantık ve matematikte hocalarını geride bırakmıştı. On altı yaşında hastaları tedavi ediyor, on yedi yaşında ise Buhara emirini iyileştirerek sarayın zengin kütüphanesine girme hakkı kazanıyordu.",
        "a": 1,
        "e": "Yoshligidan porlagan aql: B.",
        "h": "I. paragraf"
       },
       {
        "q": "İbn Sina’nın en ünlü eseri El-Kanun fi’t-Tıb, beş kitaptan oluşan kapsamlı bir tıp ansiklopedisidir. Eserde hastalıkların nedenleri, belirtileri ve tedavileri sistemli bir biçimde ele alınır; bulaşıcı hastalıkların yayılma yollarına ve ilaçların denenmesine dair kurallar da yer alır. Kitap, yazıldıktan sonra yaklaşık altı yüz yıl boyunca hekimlerin başvuru kaynağı olmaya devam etti.",
        "a": 4,
        "e": "Asrlar davomida oʻqitilgan tibbiy ensiklopediya — «Tib qonunlari»: E. Yevropa bu yerda tilga olinmagan.",
        "h": "II. paragraf"
       },
       {
        "q": "İbn Sina yalnızca bir hekim değil, aynı zamanda bir filozoftu. Varlıkları «mümkün» ve «zorunlu» olarak ikiye ayırdı: var olmak için başka bir şeye ihtiyaç duyan varlıklar ile varlığı kendinden olan tek bir varlık. Bu ayrımla evrenin varlığını akıl yoluyla açıklamaya çalıştı.",
        "a": 3,
        "e": "Mavjudlikni aql bilan tushuntirish: D.",
        "h": "III. paragraf"
       },
       {
        "q": "Onun merakı tıp ve felsefeyle sınırlı kalmadı. Kitabü’ş-Şifa adlı dev eserinde mantıktan matematiğe, müzikten gök bilimine kadar pek çok konuyu inceledi. Ona ait olduğu düşünülen eserlerin sayısı iki yüzü aşıyor.",
        "a": 7,
        "e": "Bitta sohaga sigʻmaydigan qiziqish: H.",
        "h": "IV. paragraf"
       },
       {
        "q": "İbn Sina, siyasi karışıklıkların hiç bitmediği bir dönemde yaşadı. Hükümdarlar değiştikçe o da şehir şehir dolaşmak zorunda kaldı; bir dönem bir kalede hapsedildi. Şaşırtıcı olan, en önemli eserlerinden bazılarını tam da bu yolculuklar sırasında ve hapisteyken yazmış olmasıdır.",
        "a": 5,
        "e": "Surgun va zindonda yozilgan asarlar: F.",
        "h": "V. paragraf"
       },
       {
        "q": "On ikinci yüzyılda İspanya’daki Toledo’da yapılan Latince çeviriler sayesinde İbn Sina’nın eserleri Avrupa’ya ulaştı. «Avicenna» adıyla tanınan düşünürün tıp kitabı, Avrupa üniversitelerinde on yedinci yüzyıla kadar temel ders kitabı olarak okutuldu; felsefesi ise pek çok Orta Çağ düşünürünü etkiledi.",
        "a": 0,
        "e": "Gʻarbda Avitsenna nomi bilan yashagan meros: A. Tib kitobi tilga olingan, lekin asosiy mavzu — Yevropa. Ortiqcha: C va G.",
        "h": "VI. paragraf"
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "C1",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "d": "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
      "title": "Sahip Olmak mı, Paylaşmak mı?",
      "text": "Bir matkap, ömrü boyunca ortalama yalnızca on beş dakika kullanılır; bir otomobil ise günün büyük bölümünü park yerinde geçirir. «Paylaşım ekonomisi» denen model, tam da bu boşta duran kaynaklardan doğdu. İnsanlar artık her şeyi satın almak yerine evlerini, arabalarını, hatta aletlerini dijital platformlar aracılığıyla başkalarıyla paylaşıyor.\n\nModelin savunucularına göre bunun üç büyük faydası var. Birincisi, kaynaklar daha verimli kullanılıyor; daha az üretim, daha az atık anlamına geliyor. İkincisi, boş bir odası ya da arabası olan biri ek gelir elde edebiliyor. Üçüncüsü, tüketiciler daha düşük fiyatlarla daha geniş seçeneklere ulaşıyor. Ayrıca bu platformlar, birbirini hiç tanımayan insanlar arasında puan ve yorum sistemleri sayesinde bir güven ortamı kurmayı başardı.\n\nAncak modelin gölgede kalan yüzleri de var. Kısa süreli ev kiralama platformlarının yaygınlaşması, özellikle turistik şehirlerin merkezinde pek çok evin turistlere ayrılmasına yol açtı. Bu durum kiraları yükseltti ve kimi mahallelerin yerli sakinlerini şehrin dışına itti. Barselona ve Amsterdam gibi şehirler, bu nedenle kısa süreli kiralamalara katı sınırlamalar getirdi.\n\nÇalışanlar açısından da tablo karmaşık. Platformlar üzerinden yolcu taşıyan ya da paket teslim eden pek çok kişi, çalışan değil «bağımsız iş ortağı» olarak tanımlanıyor. Bu esneklik, işini kendi saatlerine göre düzenlemek isteyenler için bir avantaj olabilir; ancak aynı zamanda sağlık sigortası, ücretli izin ve kıdem tazminatı gibi temel güvencelerin yokluğu anlamına da geliyor.\n\nGüveni sağlayan puan sistemleri de kusursuz değil. Araştırmalar, kullanıcıların hizmetten memnun olmasalar bile çoğu zaman yüksek puan verdiğini, düşük bir puanın ise hizmet verenin geçimini doğrudan tehdit edebildiğini gösteriyor. Üstelik bazı çalışmalar, puanlamaların hizmet verenin görünüşü ya da adı gibi işle ilgisiz etkenlerden bile etkilenebildiğine işaret ediyor.\n\nEleştirmenlere göre asıl sorun, adın kendisinde yatıyor. «Paylaşım» kelimesi bir dayanışma çağrıştırsa da, bu platformların büyük bölümü her işlemden komisyon alan dev şirketlere dönüşmüş durumda. Yani söz konusu olan, bir komşunun matkabını ödünç vermesinden çok, son derece kârlı yeni bir ticaret biçimi.\n\nSonuç olarak paylaşım ekonomisi, kaynakları daha akıllıca kullanma konusunda gerçek bir fırsat sunuyor. Ancak bu fırsatın herkes için adil olması, şehirlerin, çalışanların ve tüketicilerin haklarını koruyan akıllıca düzenlemelere bağlı.",
      "qs": [
       {
        "q": "Metnin girişindeki matkap ve otomobil örnekleri neyi göstermek için kullanılmıştır?",
        "o": [
         "Bu ürünlerin çok pahalı olduğunu",
         "Pek çok eşyanın büyük ölçüde boşta durduğunu",
         "İnsanların araç kullanmayı bıraktığını",
         "Dijital platformların kusurlarını"
        ],
        "a": 1,
        "e": "Boʻsh turgan resurslar — modelning kelib chiqishi: B."
       },
       {
        "q": "Metne göre kısa süreli ev kiralamanın şehirler üzerindeki olumsuz etkisi nedir?",
        "o": [
         "Turist sayısının her yıl hızla azalması",
         "Şehir merkezindeki otellerin kapanması",
         "Kiraların artıp yerlilerin uzaklaşması",
         "Toplu taşımanın yetersiz kalmaya başlaması"
        ],
        "a": 2,
        "e": "«Kiraları yükseltti… yerli sakinlerini şehrin dışına itti»: C."
       },
       {
        "q": "«Bağımsız iş ortağı» tanımının çalışanlar açısından dezavantajı nedir?",
        "o": [
         "Çalışma saatlerini kendilerinin belirleyememesi",
         "Temel sosyal güvencelerden yoksun kalmaları",
         "Platformlara üyelik ücreti ödemek zorunda olmaları",
         "Yalnızca gece çalışabilmeleri"
        ],
        "a": 1,
        "e": "«Sağlık sigortası, ücretli izin… gibi temel güvencelerin yokluğu»: B."
       },
       {
        "q": "Eleştirmenlere göre «paylaşım» adının sorunu nedir?",
        "o": [
         "Ticari bir modeli dayanışma gibi göstermesi",
         "Yabancı bir dilden çevrilmiş olması",
         "Tüketicilere karmaşık gelmesi",
         "Yalnızca ev kiralamayı anlatması"
        ],
        "a": 0,
        "e": "«Paylaşım» birdamlikni eslatadi, aslida daromadli tijorat: A."
       },
       {
        "q": "Paylaşım platformları, birbirini tanımayan insanlar arasında güven kurmak için puan ve yorumlardan yararlanır.",
        "a": 0,
        "e": "Doğru: «puan ve yorum sistemleri sayesinde bir güven ortamı»."
       },
       {
        "q": "Barselona ve Amsterdam, kısa süreli kiralamaları tamamen yasaklamıştır.",
        "a": 1,
        "e": "Yanlış: taqiqlamagan, «katı sınırlamalar» qoʻygan."
       },
       {
        "q": "Platform çalışanlarının çoğu, bu işi ana gelir kaynağı olarak yapmaktadır.",
        "a": 2,
        "e": "Verilmemiş: bu haqda maʼlumot yoʻq."
       },
       {
        "q": "Araştırmalara göre kullanıcılar, memnun olmadıkları hizmetlere de sık sık yüksek puan verir.",
        "a": 0,
        "e": "Doğru: «memnun olmasalar bile çoğu zaman yüksek puan»."
       },
       {
        "q": "Yazara göre paylaşım ekonomisinin adil olması için düzenlemeye gerek yoktur.",
        "a": 1,
        "e": "Yanlış: «akıllıca düzenlemelere bağlı»."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xatboshilar",
      "k": "mc",
      "lv": "C1",
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      "d": "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
      "title": "Giden Beyinler, Dönen Fikirler",
      "text": "A) Beyin göçü, yüksek eğitimli ve nitelikli insanların daha iyi çalışma ve yaşam koşulları için kendi ülkelerinden başka ülkelere yerleşmesini ifade eder. Uzun süre bireysel bir tercih olarak görülen bu olgu, bugün daha çok yapısal bir sorunun belirtisi olarak değerlendiriliyor. Zira giden her doktor ya da mühendisin kararının ardında, çoğu zaman tek bir kişisel nedenden çok, bir ülkenin kurumlarının ve politikalarının ürettiği koşullar yatıyor.\n\nB) Beyin göçünü tetikleyen etkenler genellikle «itici» ve «çekici» olarak ikiye ayrılır. Kaynak ülkedeki düşük ücretler, araştırmalara ayrılan bütçenin yetersizliği, ağır bürokrasi ve terfilerde liyakatin göz ardı edilmesi insanları dışarı iter. Buna karşılık iyi donanımlı laboratuvarlar, yüksek maaşlar ve öngörülebilir bir kariyer yolu, gelişmiş ülkeleri cazip kılar. Araştırmalar, nitelikli insanların kararında maaşın tek başına belirleyici olmadığını; çalışma ortamının ve kendini gerçekleştirme imkânlarının en az onun kadar önemli olduğunu gösteriyor.\n\nC) Beyin göçünün bedelini en ağır ödeyen alanlardan biri sağlıktır. Bazı ülkelerde yetiştirilen doktor ve hemşirelerin önemli bir bölümü mezun olduktan kısa süre sonra yurt dışına gidiyor; geride kalan hastaneler ise personel açığıyla boğuşuyor. Bu durum, yoksul bir ülkenin büyük emek ve parayla yetiştirdiği uzmanların, aslında zengin bir ülkenin sağlık sistemini desteklemesi gibi çarpıcı bir çelişki yaratıyor.\n\nD) Öte yandan bazı araştırmacılar tablonun bu kadar karanlık olmadığını savunuyor. Yurt dışındaki uzmanlar ailelerine para gönderiyor, ülkeleriyle bilgi ve iş bağlantıları kuruyor, ortak projeler yürütüyor. Bu nedenle kimi uzmanlar artık tek yönlü bir «göç» yerine, bilginin ülkeler arasında dolaştığı bir «beyin dolaşımı»ndan söz etmeyi tercih ediyor.\n\nE) Son yıllarda pek çok ülke, yurt dışındaki uzmanlarını geri çağırmak için programlar geliştiriyor. Bu programlar araştırma fonları, vergi indirimleri ve konut desteği gibi teşvikler sunuyor. Ancak deneyimler, bu tür «tersine beyin göçü» politikalarının yalnızca maddi teşviklerle başarılı olamadığını gösteriyor: geri dönen uzman, ayrıldığı sorunlarla yeniden karşılaşırsa kısa süre sonra yeniden yola çıkıyor.",
      "qs": [
       {
        "q": "A paragrafına göre beyin göçü neden yapısal bir sorun olarak görülmektedir?",
        "o": [
         "Göç edenlerin sayısı her yıl azaldığı için",
         "Ardında kurumların yarattığı koşullar olduğu için",
         "Göç edenlerin çoğu kısa sürede geri döndüğü için",
         "Yalnızca sağlık alanında görülen bir sorun olduğu için"
        ],
        "a": 1,
        "e": "«Bir ülkenin kurumlarının ve politikalarının ürettiği koşullar yatıyor»: B."
       },
       {
        "q": "D paragrafında «beyin dolaşımı» kavramıyla anlatılmak istenen nedir?",
        "o": [
         "Bilgi ve bağlantıların ülkeler arasında dolaşması",
         "Uzmanların sürekli şehir değiştirmesi",
         "Öğrencilerin ülke içinde üniversite değiştirmesi",
         "Beyin göçünün tamamen sona ermesi"
        ],
        "a": 0,
        "e": "Bir tomonlama «göç» emas, bilim davlatlar orasida aylanadi: A."
       },
       {
        "q": "E paragrafına göre geri dönüş programları neden tek başına yetersiz kalabilir?",
        "o": [
         "Teşviklerin miktarı çok yüksek olduğu için",
         "Uzmanlar ülkelerini artık tanımadığı için",
         "Programlara yalnızca genç uzmanlar katılabildiği için",
         "Sorunlar sürerse uzmanlar yeniden gittiği için"
        ],
        "a": 3,
        "e": "«Ayrıldığı sorunlarla yeniden karşılaşırsa… yeniden yola çıkıyor»: D."
       },
       {
        "q": "Kaynak ülkedeki düşük ücretler, bürokrasi ve liyakatsizlik gibi itici etkenler",
        "a": 1,
        "e": "B xatbosh — «itici» omillar."
       },
       {
        "q": "Yoksul bir ülkenin yetiştirdiği uzmanların zengin bir ülkeye hizmet etmesi çelişkisi",
        "a": 2,
        "e": "C xatbosh — sogʻliqni saqlash."
       },
       {
        "q": "Yurt dışındaki uzmanların ülkelerine para, bilgi ve iş bağlantıları taşıması",
        "a": 3,
        "e": "D xatbosh. Ortiqcha: A va E."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Büyükşehir Belediyesi Bilgi İşlem Dairesi Başkanlığından bir e-posta aldınız:\n\n«Sayın Hemşehrimiz,\n\nŞehrimizin parklarında, meydanlarında ve otobüs duraklarında herkesin kullanabileceği ücretsiz kablosuz internet hizmeti sunmayı planlıyoruz. Hizmetin hangi noktalarda öncelikle kurulması gerektiği, günlük kullanım süresi, güvenli giriş yöntemleri ve bilgilendirme tabelaları konusundaki görüşlerinizi bizimle paylaşmanızı rica ederiz.\n\nBilgi İşlem Dairesi Başkanlığı»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Doʻstga xat",
      "min": 45,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Doʻstingiz Ece’ga xat yozing: bepul internet gʻoyasi haqida nima his qilyapsiz va belediye nima qilishi kerak (masalan, foydalanish vaqti, xavfsiz kirish, koʻrsatkich taxtalari).",
      "tr": "Arkadaşınız Ece’ye kısa bir e-posta yazınız. Ücretsiz kamu internetiyle ilgili duygularınızı belirtiniz ve belediyenin bu süreçte neler yapması gerektiğine dair (kullanım süresi, güvenli giriş, tabelalar gibi) önerilerinizi yazınız.",
      "m": "Merhaba Ece, belediye parklarda ve duraklarda ücretsiz internet kuracakmış, duydun mu? Bence bu gerçekten harika bir fikir, özellikle öğrenciler için çok faydalı olur! Ama kişisel bilgilerin güvenliği konusunda biraz endişeliyim. Bence giriş telefon numarasıyla yapılmalı ve her yere küçük bilgilendirme tabelaları konmalı. Sen ne düşünüyorsun? Görüşürüz!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım|ece"
       ],
       [
        "His-tuygʻu",
        "harika|sevin|mutlu|endişe|heyecan|güzel"
       ],
       [
        "Taklif",
        "bence|olmalı|yapılmalı|konmalı|gerek|isterim"
       ],
       [
        "Savol",
        "değil mi|sence|sen ne|duydun mu|düşünüyorsun"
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
      "d": "Bilgi İşlem Dairesi Başkanlığiga rasmiy xat yozing: loyiha haqidagi fikringiz, internet birinchi qayerda kerakligi va xizmat qanday tashkil qilinishi boʻyicha takliflaringiz.",
      "tr": "Büyükşehir Belediyesi Bilgi İşlem Dairesi Başkanlığına resmî bir e-posta yazınız. Projeyle ilgili duygularınızı ve düşüncelerinizi belirtiniz; hizmetin öncelikle nerelerde kurulması ve nasıl düzenlenmesi gerektiğine dair önerilerinizi açıklayınız.",
      "m": "Sayın Bilgi İşlem Dairesi Başkanlığı,\n\nŞehrimizde ücretsiz kablosuz internet hizmeti kurulacağını öğrenmek beni çok sevindirdi. Bir üniversite öğrencisi olarak bu hizmetin, özellikle evinde internet bağlantısı olmayan öğrenciler ve dar gelirli aileler için büyük bir fırsat olacağını düşünüyorum.\n\nHizmetin öncelikle otobüs duraklarında, hastanelerin bekleme alanlarında ve halk kütüphanelerinin çevresinde kurulmasını öneriyorum, çünkü insanlar bu yerlerde uzun süre beklemek zorunda kalıyor. Bağlantının herkese adil biçimde dağıtılması ve hızın düşmemesi için kişi başına günlük iki saatlik bir süre sınırı uygun olabilir.\n\nAncak güvenlik konusunda bazı endişelerim var. Kişisel bilgilerin korunması için girişin telefona gelen tek kullanımlık bir kodla yapılmasını rica ediyorum. Ayrıca her noktada hizmetin nasıl kullanılacağını anlatan, yaşlıların da kolayca anlayabileceği sade tabelalar bulunmalıdır. Hizmetin kesintisiz çalışması için düzenli bakım yapılması da önemlidir.\n\nİlginiz için teşekkür ederim.\n\nSaygılarımla,\nCem Arslan",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|değerli|başkanlığı"
       ],
       [
        "Fikr",
        "sevin|memnun|fırsat|olumlu|endişe|ancak"
       ],
       [
        "Joylar",
        "durak|park|meydan|hastane|kütüphane|okul"
       ],
       [
        "Takliflar",
        "öneriyorum|önerim|rica ediyorum|bulunmalı|sınır|kod|tabela"
       ],
       [
        "Rasmiy yakun",
        "saygılarımla|iyi çalışmalar|teşekkür ederim"
       ]
      ]
     },
     {
      "id": "2",
      "t": "2-topshiriq · Jurnalga maqola",
      "min": 180,
      "max": 200,
      "lv": "B2",
      "d": "Jurnal uchun maqola yozing: «Aqlli uy qurilmalari (aqlli rozetkalar, sensorlar, masofadan boshqariladigan tizimlar) — xavfsizlik, energiya tejash, shaxsiy hayot va qaramlik nuqtai nazaridan afzallik va kamchiliklari». Fikringizni misollar bilan asoslang.",
      "tr": "Bir dergi için makale hazırlıyorsunuz. Konu şu: Akıllı ev cihazları (akıllı prizler, sensörler, uzaktan kontrol edilen sistemler) gündelik hayatta hızla yayılıyor. Bu cihazların güvenlik, enerji verimliliği, mahremiyet ve bağımlılık açısından avantajlarını ve dezavantajlarını tartışınız. Görüşlerinizi örneklerle birlikte yazınız.",
      "m": "Evimiz Akıllanırken Biz Ne Kadar Akıllıyız?\n\nBirkaç yıl önce bilim kurgu filmlerinde gördüğümüz akıllı evler, bugün pek çok evin gerçeği. Telefonumuzla ışıkları kapatıyor, işteyken evin sıcaklığını ayarlıyoruz. Peki bu cihazlar hayatımızı gerçekten yalnızca kolaylaştırıyor mu, yoksa yeni sorunlar da mı getiriyor?\n\nAkıllı ev cihazlarının en önemli avantajı enerji tasarrufu. Örneğin akıllı termostatlar, evde kimse yokken ısıtmayı kendiliğinden azaltarak faturaları belirgin biçimde düşürebiliyor. Güvenlik açısından da faydalılar: hareket sensörleri ve kameralar, biz tatildeyken evimizi izlememizi sağlıyor. Yaşlılar ve engelliler için ise sesli komutlarla çalışan sistemler büyük bir bağımsızlık sunuyor.\n\nÖte yandan bu kolaylığın bir bedeli var. Evimizdeki her cihaz, ne zaman uyuduğumuzdan ne zaman evden çıktığımıza kadar pek çok veri topluyor. Bu verilerin kimin elinde olduğu ve nasıl kullanıldığı çoğu zaman belirsiz. Ayrıca zayıf şifreli cihazlar, kötü niyetli kişilerin evimize dijital olarak girmesine bile kapı açabiliyor. Bir de bağımlılık sorunu var: internet kesildiğinde ışığı bile açamayan, en basit işler için bile bir uygulamaya muhtaç bir hâle gelmek gerçekten düşündürücü.\n\nSonuç olarak akıllı ev cihazları, bilinçli kullanıldığında hayatı gerçekten kolaylaştırıyor. Güçlü şifreler kullanmak, yalnızca ihtiyaç duyduğumuz cihazları almak ve verilerimizin nasıl kullanıldığını sorgulamak, evimizi akıllı ama güvenli kılmanın ilk adımları.",
      "need": [
       [
        "Mavzu",
        "akıllı|cihaz|ev|sensör|termostat"
       ],
       [
        "Afzalliklar",
        "avantaj|tasarruf|güvenlik|kolay|fayda|bağımsızlık"
       ],
       [
        "Kamchiliklar",
        "veri|mahremiyet|şifre|bağımlı|risk|bedel"
       ],
       [
        "Misollar",
        "örneğin|mesela|çünkü|sayesinde"
       ],
       [
        "Ikkinchi tomon",
        "öte yandan|ancak|buna karşın|bununla birlikte|oysa"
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
      "d": "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
      "qs": [
       {
        "q": "Okulda en sevdiğiniz ders hangisiydi? Neden?",
        "kw": "ders|okul|sev|öğretmen|matematik|tarih|edebiyat|resim|çünkü|ilgi",
        "m": "Okulda en sevdiğim ders tarihti. Öğretmenimiz konuları hikâye anlatır gibi anlattığı için derslerde hiç sıkılmazdık. Hâlâ tarihî filmler ve belgeseller izlemeyi çok seviyorum."
       },
       {
        "q": "Genellikle gece kaçta yatarsınız? Yeterince uyuduğunuzu düşünüyor musunuz?",
        "kw": "gece|saat|yat|uyu|uyku|sabah|kalk|yeterli|telefon|bazen",
        "m": "Genellikle gece on bir civarında yatıyorum ve sabah yedide kalkıyorum. Ama bazen yatakta telefona bakarken saatin geçtiğini fark etmiyorum ve ertesi gün yorgun oluyorum."
       },
       {
        "q": "Boş zamanlarınızda müze ya da sergi gezer misiniz?",
        "kw": "müze|sergi|sanat|resim|gez|boş zaman|bazen|nadiren|sev|arkadaş",
        "m": "Çok sık olmasa da ayda bir kez arkadaşlarımla bir sergiye gitmeye çalışıyorum. Özellikle fotoğraf sergilerini seviyorum, çünkü her fotoğrafın bir hikâyesi olduğunu düşünüyorum."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "yurtodasi",
       "ogrencievi"
      ],
      "lv": "B1",
      "d": "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
      "qs": [
       {
        "q": "Resimlerde ne görüyorsunuz? Karşılaştırın.",
        "prep": 10,
        "talk": 45,
        "kw": "resim|yurt|oda|ev|arkadaş|ranza|masa|mutfak|yemek|ders|kalabalık|rahat|birinci|ikinci|farklı",
        "m": "Birinci resimde bir öğrenci yurdunun odası görüyorum. Odada iki ranza ve küçük çalışma masaları var; öğrencilerden biri masada bilgisayarla ders çalışıyor, diğeri üst ranzada uzanmış kitap okuyor. Oda düzenli ama oldukça küçük. İkinci resimde ise birkaç arkadaşın birlikte kiraladığı bir ev var. Mutfakta birlikte yemek pişiriyor ve gülüşüyorlar. Birinci yer daha disiplinli görünüyor, ikincisi ise daha özgür ve samimi."
       },
       {
        "q": "Öğrenciyken nerede kalmayı tercih edersiniz (ederdiniz)? Neden?",
        "kw": "yurt|ev|arkadaş|tercih|ucuz|güvenli|özgür|sessiz|çünkü|aile",
        "m": "Ben öğrenciyken arkadaşlarımla ev tutmayı tercih ederdim. Yurtlar daha ucuz ve güvenli, ama kurallar çok katı. Evde hem daha özgür olur hem de yemek yapmayı ve sorumluluk almayı öğrenirsiniz."
       },
       {
        "q": "Sizce aileden ayrı yaşamak gençlere ne kazandırır?",
        "kw": "ayrı|aile|sorumluluk|bağımsız|para|karar|öz güven|bence|çünkü|öğren",
        "m": "Bence aileden ayrı yaşamak gençlere her şeyden önce sorumluluk kazandırıyor. Kendi parasını yönetmeyi, kendi kararlarını vermeyi ve sorunlarını tek başına çözmeyi öğreniyorlar. Bu da onların öz güvenini artırıyor."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "uykusuz"
      ],
      "lv": "B2",
      "d": "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
      "qs": [
       {
        "q": "Resme bakın ve aşağıdaki soruları cevaplayın.",
        "cues": [
         "Sizce gençler neden eskisinden daha az uyuyor?",
         "Sizin uyku alışkanlıklarınız nasıl?",
         "Sağlıklı bir uyku için neler yapılmalı?"
        ],
        "kw": "uyku|gece|telefon|ekran|ışık|saat|yorgun|genç|sosyal medya|oda|karanlık|düzen|alarm|sabah",
        "m": "Resimde karanlık bir odada yatağında uzanmış bir genç görüyorum. Saat çok geç olmasına rağmen telefonuna bakıyor; yüzü ekranın mavi ışığıyla aydınlanmış. Yanındaki saat gece yarısını çoktan geçtiğini gösteriyor.\n\nBence gençlerin eskisinden daha az uyumasının en önemli nedeni telefonlar. Sosyal medyada bir video bitince hemen yenisi başlıyor ve insan zamanın nasıl geçtiğini anlamıyor. Bunun yanında sınav stresi, yoğun dersler ve gece geç saatlere kadar süren oyunlar da uykuyu azaltıyor.\n\nBenim uyku alışkanlıklarım maalesef pek düzenli değil. Hafta içi genellikle gece birde yatıyorum ve sabah yedide kalkıyorum, bu yüzden gün içinde sık sık yorgun hissediyorum. Hafta sonu ise öğlene kadar uyuyorum.\n\nSağlıklı bir uyku için öncelikle her gün aynı saatte yatıp kalkmak gerekiyor. Yatmadan en az bir saat önce telefonu bırakmak, odayı karanlık, sessiz ve serin tutmak da çok önemli. Akşamları ağır yemeklerden ve kahveden uzak durmak da uykunun kalitesini artırır. Ben de bu yıl telefonumu yatak odasının dışında şarj etmeye karar verdim."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "lv": "C1",
      "d": "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
      "qs": [
       {
        "q": "«Okullarda sanat dersleri, matematik ve fen dersleri kadar önemli midir?»",
        "pro": [
         "Sanat, yaratıcılığı ve hayal gücünü geliştirir.",
         "Resim ve müzik, çocukların duygularını ifade etmesine yardım eder.",
         "Sanat eğitimi empati ve takım çalışmasını güçlendirir."
        ],
        "con": [
         "İş dünyası matematik ve fen bilgisi olan insanlara daha çok ihtiyaç duyar.",
         "Ders saatleri sınırlıdır; öncelik temel derslere verilmelidir.",
         "Sanata ilgisi olan öğrenciler okul dışında kurslara gidebilir."
        ],
        "kw": "sanat|matematik|fen|okul|ders|yaratıcı|hayal|duygu|empati|iş|sınav|saat|öncelik|bence|öte yandan",
        "m": "Okullarda sanat derslerinin önemi, eğitimciler arasında uzun zamandır tartışılıyor. Sanat derslerinin en az matematik kadar önemli olduğunu savunanlar, bu derslerin yaratıcılığı ve hayal gücünü geliştirdiğini söylüyor. Gerçekten de resim yapan ya da müzikle uğraşan bir çocuk, duygularını sözcüklere dökemediğinde bile ifade etmenin bir yolunu buluyor. Ayrıca koroda ya da tiyatroda birlikte çalışmak, empati ve takım çalışması gibi hayat boyu gerekli becerileri kazandırıyor.\n\nÖte yandan karşı görüşü savunanların da haklı olduğu noktalar var. İş dünyası, matematik ve fen alanında güçlü insanlara giderek daha fazla ihtiyaç duyuyor ve okullardaki ders saatleri sınırlı. Bu yüzden bazı insanlar önceliğin temel derslere verilmesi gerektiğini, sanata ilgisi olan öğrencilerin ise okul dışında kurslara gidebileceğini düşünüyor. Ancak bu yaklaşım, kurs ücretini ödeyemeyen ailelerin çocuklarını sanattan tamamen uzaklaştırabilir.\n\nBence sanat dersleri en az diğer dersler kadar önemli, çünkü yaratıcılık yalnızca sanatçıların değil, mühendislerin ve bilim insanlarının da ihtiyaç duyduğu bir beceri. İdeal olan, sanatı matematik ve fenle yarışan değil, onları tamamlayan bir alan olarak görmek; örneğin geometri dersinde desen tasarlamak ya da fen dersinde bilimsel çizimler yapmak gibi."
       }
      ]
     }
    ]
   }
  }
 ]
};
