/* Türkçe Yoʻl — imtihon sinovlari (mock). Oʻynatgich, vaqt va baholash — js/exam.js; kerak boʻlganda yuklanadi (loadMock).
   Hammasi original: matnlar, suhbatlar, savollar va topshiriqlar oʻzimiz yozgan; kitoblardan faqat imtihon qolipi olinadi.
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
   "id": "1",
   "tr": "Deneme Sınavı 1",
   "uz": "Namunaviy sinov 1",
   "free": true,
   "l": {
    "min": 45,
    "extra": 10,
    "parts": [
     {
      "t": "1-qism · Qisqa suhbatlar",
      "k": "mc",
      "lv": "A2",
      "d": "Sakkizta qisqa suhbatni tinglang va har biridan keyin savolga javob bering.",
      "qs": [
       {
        "audio": {
         "cast": {
          "Ayşe": "f",
          "Can": "m"
         },
         "lines": [
          [
           "Ayşe",
           "Can, akşam yemeğe kaçta geliyorsun? Annem yediyi düşünüyordu."
          ],
          [
           "Can",
           "Yedide zor yetişirim, toplantım altı buçukta bitiyor. Sekize doğru orada olurum."
          ],
          [
           "Ayşe",
           "Tamam, o zaman yemeği sekiz buçuğa alalım."
          ]
         ]
        },
        "q": "Akşam yemeği saat kaçta olacak?",
        "o": [
         "Yedide",
         "Sekizde",
         "Sekiz buçukta"
        ],
        "a": 2,
        "e": "Ayşe oxirida «yemeği sekiz buçuğa alalım» deydi — kechki ovqat 8:30 da. Can esa faqat «sekize doğru» yetib kelishini aytadi."
       },
       {
        "audio": {
         "cast": {
          "Oya": "f",
          "Cem": "m"
         },
         "lines": [
          [
           "Oya",
           "Bu ceketi geçen hafta aldım ama kolları biraz uzun geldi."
          ],
          [
           "Cem",
           "Değiştirmek mi istiyorsunuz, yoksa paranızı geri mi verelim?"
          ],
          [
           "Oya",
           "Aslında rengini çok seviyorum. Bir küçük bedeni varsa onu alırım."
          ]
         ]
        },
        "q": "Oya ne istiyor?",
        "o": [
         "Parasını geri almak",
         "Ceketin bir küçük bedenini almak",
         "Başka renk bir ceket almak"
        ],
        "a": 1,
        "e": "«Bir küçük bedeni varsa onu alırım» — bir oʻlcham kichigini olmoqchi. Rangi unga yoqadi, pulini qaytarishni soʻramaydi."
       },
       {
        "audio": {
         "cast": {
          "Ece": "f",
          "Tolga": "m"
         },
         "lines": [
          [
           "Tolga",
           "Hafta sonu dağa çıkacaktık ama hava raporu yağmur diyor."
          ],
          [
           "Ece",
           "O zaman planı iptal etmeyelim, sadece erteleyelim. Gelecek cumartesi nasıl?"
          ],
          [
           "Tolga",
           "Gelecek cumartesi kardeşimin düğünü var. Pazar olur mu?"
          ],
          [
           "Ece",
           "Olur, pazar sabahı erkenden çıkarız."
          ]
         ]
        },
        "q": "Dağ yürüyüşü ne zamana kaldı?",
        "o": [
         "Bu hafta sonuna",
         "Gelecek cumartesiye",
         "Gelecek pazara"
        ],
        "a": 2,
        "e": "Kelasi shanba Tolganing ukasining toʻyi, shuning uchun «Pazar olur mu?» — «Olur». Sayr kelasi yakshanbaga qoldi."
       },
       {
        "audio": {
         "cast": {
          "Gül": "f",
          "Kaan": "m"
         },
         "lines": [
          [
           "Gül",
           "Kaan, eczaneye gidiyorum. Senin için de bir şey alayım mı?"
          ],
          [
           "Kaan",
           "Baş ağrısı ilacım bitmişti ama dün aldım. Bana sadece bir şişe su alır mısın?"
          ],
          [
           "Gül",
           "Tabii, eczanenin yanındaki marketten alırım."
          ]
         ]
        },
        "q": "Gül, Kaan için ne alacak?",
        "o": [
         "Baş ağrısı ilacı",
         "Su",
         "Vitamin"
        ],
        "a": 1,
        "e": "Kaan dorini kecha olgan, endi faqat «bir şişe su» — bir shisha suv soʻraydi."
       },
       {
        "audio": {
         "cast": {
          "Ayşe": "f",
          "Can": "m"
         },
         "lines": [
          [
           "Can",
           "Yeni işin nasıl gidiyor? Yol uzun değil mi?"
          ],
          [
           "Ayşe",
           "Yol eskisinden kısa aslında, metroyla yirmi dakika. Asıl zor olan, her şeyi yeniden öğrenmek."
          ],
          [
           "Can",
           "İlk aylar hep böyledir, alışırsın."
          ]
         ]
        },
        "q": "Ayşe'yi yeni işinde en çok ne zorluyor?",
        "o": [
         "Yolun uzun olması",
         "Yeni şeyler öğrenmek",
         "Metronun kalabalık olması"
        ],
        "a": 1,
        "e": "«Asıl zor olan, her şeyi yeniden öğrenmek» — eng qiyini hammasini qaytadan oʻrganish. Yoʻl esa avvalgidan qisqa."
       },
       {
        "audio": {
         "cast": {
          "Oya": "f",
          "Cem": "m"
         },
         "lines": [
          [
           "Oya",
           "Bu kitabı kütüphaneden ödünç almıştım. Acaba iade tarihi geçti mi?"
          ],
          [
           "Cem",
           "Bir bakayım… Son gün dündü. Ama bir gün için ceza yok, sadece bir dahaki sefere dikkat edin."
          ],
          [
           "Oya",
           "Çok teşekkür ederim, bir daha olmaz."
          ]
         ]
        },
        "q": "Kütüphane görevlisi ne söylüyor?",
        "o": [
         "Oya'nın ceza ödemesi gerektiğini",
         "Kitabın iade tarihinin yarın olduğunu",
         "Bu sefer ceza olmadığını"
        ],
        "a": 2,
        "e": "«Bir gün için ceza yok» — bir kunlik kechikish uchun jarima yoʻq. Oxirgi kun kecha boʻlgan, ertaga emas."
       },
       {
        "audio": {
         "cast": {
          "Ece": "f",
          "Tolga": "m"
         },
         "lines": [
          [
           "Ece",
           "Tolga, bu akşamki konsere nasıl gidiyoruz? Otobüsle mi, metroyla mı?"
          ],
          [
           "Tolga",
           "Otobüs çok yavaş, metro da konser salonuna uzak. Bence taksiye binelim, zaten üç kişiyiz."
          ],
          [
           "Ece",
           "Haklısın, ücreti de üçe böleriz."
          ]
         ]
        },
        "q": "Konsere nasıl gidecekler?",
        "o": [
         "Otobüsle",
         "Metroyla",
         "Taksiyle"
        ],
        "a": 2,
        "e": "Tolga «taksiye binelim» deydi, Ece rozi boʻladi — taksida boradilar. Avtobus sekin, metro esa konsert zalidan uzoq."
       },
       {
        "audio": {
         "cast": {
          "Gül": "f",
          "Kaan": "m"
         },
         "lines": [
          [
           "Kaan",
           "Gül, toplantı yarın sabah değil miydi?"
          ],
          [
           "Gül",
           "Öyleydi ama müdür hastalandı. Toplantıyı perşembe öğleden sonraya aldık."
          ],
          [
           "Kaan",
           "Perşembe öğleden sonra dersim var ama dersten sonra yetişirim."
          ]
         ]
        },
        "q": "Toplantı ne zaman yapılacak?",
        "o": [
         "Yarın sabah",
         "Perşembe öğleden sonra",
         "Perşembe sabah"
        ],
        "a": 1,
        "e": "«Toplantıyı perşembe öğleden sonraya aldık» — yigʻilish payshanba kuni tushdan keyinga koʻchirildi."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlon",
      "k": "gap",
      "lv": "B1",
      "d": "Kutubxona eʼlonini tinglang va yozuvdagi boʻsh joylarni toʻldiring. Har bir joyga bitta soʻz yoki raqam yozing.",
      "audio": {
       "cast": {
        "Spiker": "f"
       },
       "lines": [
        [
         "Spiker",
         "Değerli dinleyiciler, Karşıyaka Halk Kütüphanesi'nden önemli bir duyuru."
        ],
        [
         "Spiker",
         "Kütüphanemiz bakım çalışmaları nedeniyle on beş Mart'tan itibaren iki hafta kapalı olacaktır."
        ],
        [
         "Spiker",
         "Bu süre içinde kitaplarınızı kütüphanenin arka kapısındaki iade kutusuna bırakabilirsiniz."
        ],
        [
         "Spiker",
         "Yeniden açılışla birlikte çalışma saatlerimiz de değişiyor: hafta içi sabah dokuzdan akşam sekize kadar hizmet vereceğiz."
        ],
        [
         "Spiker",
         "Cumartesi günleri ise çocuklar için ücretsiz masal saati düzenlenecek."
        ],
        [
         "Spiker",
         "Masal saatine katılmak için kütüphanenin internet sitesinden kayıt yaptırmanız gerekiyor."
        ],
        [
         "Spiker",
         "Kayıtlar her hafta perşembe günü başlıyor ve yer sayısı yirmi çocukla sınırlı."
        ],
        [
         "Spiker",
         "Ayrıntılı bilgi için bizi her zaman arayabilirsiniz. İyi günler dileriz."
        ]
       ]
      },
      "title": "Karşıyaka Halk Kütüphanesi — notlar",
      "qs": [
       {
        "q": "Kütüphane ___ hafta kapalı olacak.",
        "a": "iki / 2",
        "e": "«İki hafta kapalı olacaktır» — ikki hafta yopiq boʻladi."
       },
       {
        "q": "Kitaplar arka kapıdaki iade ___ bırakılabilir.",
        "a": "kutusuna / kutusu / kutu",
        "e": "«İade kutusuna bırakabilirsiniz» — qaytarish qutisiga."
       },
       {
        "q": "Yeni çalışma saatleri: hafta içi 09.00 – ___",
        "a": "20.00 / 20:00 / 20 / sekiz / akşam sekiz / 8",
        "e": "«Sabah dokuzdan akşam sekize kadar» — 9:00 dan 20:00 gacha."
       },
       {
        "q": "Cumartesi günleri çocuklar için ücretsiz ___ saati var.",
        "a": "masal",
        "e": "«Ücretsiz masal saati» — bepul ertak soati."
       },
       {
        "q": "Kayıtlar her hafta ___ günü başlıyor.",
        "a": "perşembe",
        "e": "«Kayıtlar her hafta perşembe günü başlıyor» — roʻyxat payshanba kuni boshlanadi."
       },
       {
        "q": "Masal saatine en fazla ___ çocuk katılabilir.",
        "a": "yirmi / 20",
        "e": "«Yer sayısı yirmi çocukla sınırlı» — joylar 20 bola bilan cheklangan."
       }
      ]
     },
     {
      "t": "3-qism · Fikrlar",
      "k": "mc",
      "lv": "B1",
      "d": "Toʻrt kishi uydan ishlash haqida gapiradi. Har bir soʻzlovchiga mos fikrni tanlang (A–F). Ikkita variant ortiqcha.",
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
         "Evden çalışmaya başladığımdan beri sabahları trafikte kaybettiğim bir saati spora ayırıyorum. Kendimi hiç bu kadar enerjik hissetmemiştim."
        ],
        [
         "Burak",
         "Evde çalışmak bana göre değil. Mutfakla çalışma masası arasında gidip gelirken dikkatim sürekli dağılıyor. Ofiste çok daha verimliyim."
        ],
        [
         "Leyla",
         "Bence en iyisi karma sistem. Haftada iki gün ofise gidip arkadaşlarımla yüz yüze görüşüyorum, kalan günlerde evde sessizce çalışıyorum."
        ],
        [
         "Emre",
         "Evden çalışınca iş ile özel hayat arasındaki sınır kayboldu. Akşam dokuzda bile e-posta cevaplıyorum ve bu beni çok yoruyor."
        ]
       ]
      },
      "o": [
       "Ofiste daha iyi odaklanıyor.",
       "Kazandığı zamanı sağlığı için kullanıyor.",
       "Çalışma saatlerinin uzadığından şikâyet ediyor.",
       "İki çalışma biçimini birleştirmeyi tercih ediyor.",
       "Evden çalışmak için yeni bir ev aldı.",
       "Patronunun izin vermediğini söylüyor."
      ],
      "qs": [
       {
        "q": "Selma",
        "a": 1,
        "e": "Selma tirbandlikda yoʻqotadigan bir soatini sportga ajratadi — vaqtini sogʻligʻiga sarflaydi."
       },
       {
        "q": "Burak",
        "a": 0,
        "e": "Burak uyda chalgʻiydi, ofisda «çok daha verimli» — samaraliroq ishlaydi."
       },
       {
        "q": "Leyla",
        "a": 3,
        "e": "«Karma sistem» — haftada ikki kun ofisda, qolgan kunlar uyda: ikkala usulni birlashtiradi."
       },
       {
        "q": "Emre",
        "a": 2,
        "e": "Ish va shaxsiy hayot chegarasi yoʻqolgan, kechki toʻqqizda ham xatlarga javob beradi — ish soatlari choʻzilgan."
       }
      ]
     },
     {
      "t": "4-qism · Xarita",
      "k": "mc",
      "lv": "B1",
      "d": "Kampus boʻylab sayohatni tinglang. Xaritaga qarab har bir joyning harfini tanlang (A–G). Ikkita harf ortiqcha.",
      "audio": {
       "cast": {
        "Rehber": "f"
       },
       "lines": [
        [
         "Rehber",
         "Kampüsümüze hoş geldiniz! Şu anda ana girişteyiz. Tam karşınızda gördüğünüz fıskiye, kampüsün ortasında yer alıyor."
        ],
        [
         "Rehber",
         "Fıskiyenin sol tarafındaki bina kütüphanemiz. Hafta içi gece yarısına kadar açık."
        ],
        [
         "Rehber",
         "Fıskiyenin arkasından dümdüz devam ederseniz spor salonuna ulaşırsınız."
        ],
        [
         "Rehber",
         "Sağlık merkezi ise spor salonunun hemen solunda, köşedeki binada."
        ],
        [
         "Rehber",
         "Fıskiyenin sağ tarafında öğrenci işleri var; kayıt işlemlerinizi orada yapacaksınız."
        ],
        [
         "Rehber",
         "Girişten girer girmez sağ tarafta kafeteryayı göreceksiniz, öğle yemeği orada veriliyor."
        ],
        [
         "Rehber",
         "Sağ üst köşedeki bina öğrenci yurdu. Girişin solundaki bina ise şu anda yenileniyor, o yüzden kapalı."
        ]
       ]
      },
      "map": {
       "w": 320,
       "h": 232,
       "paths": [
        [
         160,
         200,
         160,
         135
        ],
        [
         160,
         91,
         160,
         58
        ],
        [
         138,
         113,
         92,
         113
        ],
        [
         182,
         113,
         228,
         113
        ]
       ],
       "boxes": [
        {
         "l": "A",
         "x": 10,
         "y": 10,
         "w": 95,
         "h": 46
        },
        {
         "l": "B",
         "x": 112,
         "y": 10,
         "w": 96,
         "h": 46
        },
        {
         "l": "C",
         "x": 215,
         "y": 10,
         "w": 95,
         "h": 46
        },
        {
         "l": "D",
         "x": 10,
         "y": 90,
         "w": 80,
         "h": 46
        },
        {
         "l": "E",
         "x": 230,
         "y": 90,
         "w": 80,
         "h": 46
        },
        {
         "l": "F",
         "x": 10,
         "y": 172,
         "w": 100,
         "h": 46
        },
        {
         "l": "G",
         "x": 210,
         "y": 172,
         "w": 100,
         "h": 46
        }
       ],
       "marks": [
        {
         "t": "Fıskiye",
         "x": 160,
         "y": 113,
         "r": 22
        }
       ],
       "gate": {
        "t": "Giriş",
        "x": 124,
        "y": 202,
        "w": 72,
        "h": 26
       }
      },
      "o": [
       "A",
       "B",
       "C",
       "D",
       "E",
       "F",
       "G"
      ],
      "qs": [
       {
        "q": "Kütüphane",
        "a": 3,
        "e": "«Fıskiyenin sol tarafındaki bina kütüphanemiz» — favvoraning chap tomoni: D."
       },
       {
        "q": "Spor salonu",
        "a": 1,
        "e": "«Fıskiyenin arkasından dümdüz devam ederseniz spor salonu» — favvoradan toʻgʻri yuqoriga: B."
       },
       {
        "q": "Sağlık merkezi",
        "a": 0,
        "e": "«Spor salonunun hemen solunda, köşedeki binada» — sport zalining chap tomonidagi burchak: A."
       },
       {
        "q": "Öğrenci işleri",
        "a": 4,
        "e": "«Fıskiyenin sağ tarafında öğrenci işleri var» — favvoraning oʻng tomoni: E."
       },
       {
        "q": "Kafeterya",
        "a": 6,
        "e": "«Girişten girer girmez sağ tarafta kafeterya» — kirish eshigining oʻng tomoni: G."
       }
      ]
     },
     {
      "t": "5-qism · Uchta parcha",
      "k": "mc",
      "lv": "B2",
      "d": "Uchta qisqa parchani tinglang. Har bir parchadan keyin ikkita savolga javob bering.",
      "qs": [
       {
        "h": "1-parcha",
        "audio": {
         "cast": {
          "Sunucu": "f",
          "Mehmet Bey": "m"
         },
         "lines": [
          [
           "Sunucu",
           "Mehmet Bey, mahallenizdeki tamir kafesi fikri nereden çıktı?"
          ],
          [
           "Mehmet Bey",
           "Emekli olunca insanların küçük bir arıza yüzünden çalışan cihazları çöpe attığını gördüm. Şimdi ayda iki kez, cumartesi günleri kültür merkezinde buluşuyoruz ve gönüllülerimiz eşyaları ücretsiz tamir ediyor."
          ],
          [
           "Sunucu",
           "En büyük zorluğunuz ne?"
          ],
          [
           "Mehmet Bey",
           "Yedek parça bulmak. Bazı firmalar parçaları ayrı satmıyor, bu yüzden basit bir cihazı bile tamir edemediğimiz oluyor."
          ]
         ]
        },
        "q": "Tamir kafesi ne sıklıkla toplanıyor?",
        "o": [
         "Her cumartesi",
         "Ayda iki kez",
         "Ayda bir kez"
        ],
        "a": 1,
        "e": "«Ayda iki kez, cumartesi günleri» — oyda ikki marta, shanba kunlari."
       },
       {
        "q": "Mehmet Bey'e göre en büyük zorluk nedir?",
        "o": [
         "Yedek parça bulmak",
         "Gönüllü bulmak",
         "Toplanacak yer bulmak"
        ],
        "a": 0,
        "e": "«Yedek parça bulmak» — ehtiyot qism topish; baʼzi firmalar qismlarni alohida sotmaydi."
       },
       {
        "h": "2-parcha",
        "audio": {
         "cast": {
          "Oya": "f",
          "Can": "m"
         },
         "lines": [
          [
           "Oya",
           "Bu yaz tatili için ne düşünüyorsun? Ben deniz kenarında güzel bir otel buldum."
          ],
          [
           "Can",
           "Otel güzel ama fiyatı çok yüksek. Geçen yıl kamp yapmıştık, çok eğlenmiştik."
          ],
          [
           "Oya",
           "Kamp çok yorucu ama. Ortasını bulalım: deniz kenarında küçük bir pansiyon tutalım."
          ],
          [
           "Can",
           "Tamam, ama ağustos yerine temmuzun başında gidelim. Ağustosta her yer çok kalabalık oluyor."
          ]
         ]
        },
        "q": "Tatilde nerede kalacaklar?",
        "o": [
         "Otelde",
         "Kampta",
         "Pansiyonda"
        ],
        "a": 2,
        "e": "Oya «küçük bir pansiyon tutalım» deydi, Can «tamam» deb rozi boʻladi."
       },
       {
        "q": "Can neden temmuzu tercih ediyor?",
        "o": [
         "Ağustosta her yer kalabalık olduğu için",
         "Temmuzda fiyatlar düşük olduğu için",
         "Ağustosta işi olduğu için"
        ],
        "a": 0,
        "e": "«Ağustosta her yer çok kalabalık oluyor» — avgustda hamma joy gavjum boʻladi."
       },
       {
        "h": "3-parcha",
        "audio": {
         "cast": {
          "Spiker": "f"
         },
         "lines": [
          [
           "Spiker",
           "Şimdi de hafta sonu için hava durumu. Cumartesi sabah saatlerinde İzmir ve çevresinde sağanak yağış bekleniyor. Öğleden sonra ise yağmur yerini güneşe bırakacak."
          ],
          [
           "Spiker",
           "Pazar günü hava açık ve sıcak olacak; sıcaklık otuz dereceye kadar çıkacak. Denize girmek isteyenler için en uygun gün pazar. Ancak akşam saatlerinde rüzgâr kuvvetlenebilir."
          ]
         ]
        },
        "q": "Cumartesi sabahı hava nasıl olacak?",
        "o": [
         "Güneşli",
         "Yağmurlu",
         "Rüzgârlı"
        ],
        "a": 1,
        "e": "«Cumartesi sabah saatlerinde sağanak yağış bekleniyor» — shanba ertalab jala kutilmoqda."
       },
       {
        "q": "Spikere göre denize girmek için en uygun zaman hangisi?",
        "o": [
         "Cumartesi öğleden sonra",
         "Pazar günü",
         "Pazar akşamı"
        ],
        "a": 1,
        "e": "«Denize girmek isteyenler için en uygun gün pazar» — lekin kechqurun shamol kuchayishi mumkin."
       }
      ]
     },
     {
      "t": "6-qism · Maʼruza",
      "k": "gap",
      "lv": "C1",
      "d": "Universitetdagi qisqa maʼruzani tinglang va qaydlardagi boʻsh joylarni toʻldiring. Har bir joyga bitta soʻz yoki raqam yozing.",
      "audio": {
       "cast": {
        "Elif Hoca": "f"
       },
       "lines": [
        [
         "Elif Hoca",
         "Bugün sizlere üniversitemizde geçen yıl yapılan bir araştırmadan söz edeceğim. Araştırmaya iki yüz öğrenci katıldı."
        ],
        [
         "Elif Hoca",
         "Öğrencilerin çoğu en verimli çalışma saatinin sabah olduğunu söyledi; ama aslında büyük bir kısmı gece çalışıyordu."
        ],
        [
         "Elif Hoca",
         "Katılımcıların yarısından fazlası çalışırken telefonunu yanında tutuyordu ve ortalama her on iki dakikada bir telefonuna bakıyordu."
        ],
        [
         "Elif Hoca",
         "Telefonunu başka bir odaya bırakan öğrencilerin sınav notları ise yüzde on beş daha yüksekti."
        ],
        [
         "Elif Hoca",
         "Bir diğer sonuç da şuydu: kısa molalar veren öğrenciler, saatlerce ara vermeden çalışanlardan daha az yoruluyordu."
        ],
        [
         "Elif Hoca",
         "Bu yüzden size kırk beş dakika çalışıp on dakika mola vermenizi öneriyorum. Bir sonraki dersimizde not alma yöntemlerini konuşacağız."
        ]
       ]
      },
      "title": "Ders çalışma alışkanlıkları — notlar",
      "qs": [
       {
        "q": "Araştırmaya ___ öğrenci katıldı.",
        "a": "iki yüz / 200 / ikiyüz",
        "e": "«Araştırmaya iki yüz öğrenci katıldı» — tadqiqotda 200 talaba qatnashgan."
       },
       {
        "q": "Öğrenciler en verimli saatin ___ olduğunu söyledi.",
        "a": "sabah",
        "e": "«En verimli çalışma saatinin sabah olduğunu söyledi» — lekin aslida koʻpchilik kechasi oʻqigan."
       },
       {
        "q": "Öğrenciler ortalama her ___ dakikada bir telefona bakıyordu.",
        "a": "on iki / 12 / oniki",
        "e": "«Ortalama her on iki dakikada bir» — oʻrtacha har 12 daqiqada."
       },
       {
        "q": "Telefonunu başka odada bırakanların notları yüzde ___ daha yüksekti.",
        "a": "on beş / 15 / onbeş",
        "e": "«Yüzde on beş daha yüksekti» — 15 foiz yuqori."
       },
       {
        "q": "Kısa ___ veren öğrenciler daha az yoruluyordu.",
        "a": "molalar / mola",
        "e": "«Kısa molalar veren öğrenciler» — qisqa tanaffus qilgan talabalar kamroq charchagan."
       },
       {
        "q": "Bir sonraki derste ___ alma yöntemleri konuşulacak.",
        "a": "not",
        "e": "«Bir sonraki dersimizde not alma yöntemlerini konuşacağız» — keyingi darsda qayd olish usullari."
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
      "k": "gap",
      "lv": "A2",
      "d": "Eʼlonni oʻqing. Har bir boʻsh joyga mos keladigan bitta soʻz yozing.",
      "title": "Apartman bahar şenliği",
      "text": "Sevgili komşularımız,\n\nÖnümüzdeki cumartesi apartmanımızın bahçesinde bir temizlik ve bahar şenliği düzenliyoruz. Etkinlik sabah onda başlayıp öğleden sonra üçe (1) ___ sürecek. Temizlikten sonra hep (2) ___ bahçeye çiçek ekeceğiz. Eldivenleri ve çöp torbalarını yönetim karşılayacak; sizden (3) ___ istediğimiz şey, güler yüz ve biraz zaman. Etkinliğe katılmak isteyen komşularımızın cuma akşamına (4) ___ kapıcımız Hasan Bey'e haber vermesi yeterli. Çocuklar (5) ___ bir resim yarışması da olacak. Yağmur yağarsa etkinlik bir hafta (6) ___ ertelenecek.\n\nApartman Yönetimi",
      "qs": [
       {
        "q": "___",
        "a": "kadar",
        "e": "«-e kadar» — «…gacha»: üçe kadar = soat uchgacha."
       },
       {
        "q": "___",
        "a": "birlikte / beraber",
        "e": "«Hep birlikte» — hammamiz birgalikda."
       },
       {
        "q": "___",
        "a": "sadece / yalnızca / yalnız",
        "e": "«Sizden sadece istediğimiz şey…» — sizdan faqat soʻraydiganimiz…"
       },
       {
        "q": "___",
        "a": "kadar / dek",
        "e": "«Cuma akşamına kadar» — juma kechqurungacha."
       },
       {
        "q": "___",
        "a": "için",
        "e": "«Çocuklar için» — bolalar uchun."
       },
       {
        "q": "___",
        "a": "sonraya / ileriye",
        "e": "«Bir hafta sonraya ertelenecek» — bir hafta keyinga qoldiriladi."
       }
      ]
     },
     {
      "t": "2-qism · Eʼlonlar",
      "k": "mc",
      "lv": "B1",
      "d": "Oʻnta qisqa eʼlonni (A–J) va sakkiz kishi haqidagi maʼlumotni oʻqing. Har bir kishiga eng mos eʼlonni tanlang. Ikkita eʼlon ortiqcha.",
      "o": [
       "Yüzme kursu: Yetişkinler için hafta sonu sabah grupları açılıyor. İlk ders ücretsiz.",
       "Satılık bisiklet: Az kullanılmış, şehir içi için ideal. Yanında kask da veriyoruz.",
       "Gitar dersleri: Deneyimli öğretmenden birebir ders. Çocuklar ve yetişkinler kabul edilir; dersler akşam saatlerinde.",
       "Evde yemek hizmeti: Haftada üç gün evinize sıcak ve sağlıklı yemek getiriyoruz. Yaşlılara indirim yapılır.",
       "Kayıp kedi: Beyaz, mavi gözlü kedimiz Kar dün akşamdan beri kayıp. Görenlerin bizi aramasını rica ederiz.",
       "Fotoğrafçılık atölyesi: Telefonla güzel fotoğraf çekmenin yollarını öğrenin. Cumartesi öğleden sonra, tek günlük ve ücretsiz.",
       "Özel matematik dersi: Lise öğrencilerine üniversite sınavına hazırlık. Çevrim içi ders de verilir.",
       "Ev arkadaşı aranıyor: Üniversiteye yürüme mesafesindeki iki odalı evde kalacak sessiz bir öğrenci arıyoruz. Kira uygun.",
       "Bahçe bakımı: Çim biçme, ağaç budama ve çiçek dikimi. Hafta içi her gün hizmetinizdeyiz.",
       "Türkçe konuşma kulübü: Yabancı öğrenciler için her çarşamba akşamı kafede sohbet. Katılım ücretsiz."
      ],
      "qs": [
       {
        "q": "Rustam İzmir'e yeni geldi ve Türkçesini geliştirmek için yerli insanlarla konuşmak istiyor.",
        "a": 9,
        "e": "J — chet ellik talabalar uchun har chorshanba kafeda suhbat: turklar bilan gaplashish imkoniyati."
       },
       {
        "q": "Zehra Hanım yetmiş yaşında; artık her gün yemek yapmakta zorlanıyor.",
        "a": 3,
        "e": "D — uyga issiq ovqat yetkazish, keksalarga chegirma bor."
       },
       {
        "q": "Murat hafta içi çok çalışıyor ama cumartesi sabahları spor yapmak istiyor.",
        "a": 0,
        "e": "A — kattalar uchun dam olish kunlari ertalabki suzish guruhlari."
       },
       {
        "q": "Leyla üniversiteyi kazandı ve okula yakın, uygun fiyatlı bir yer arıyor.",
        "a": 7,
        "e": "H — universitetga piyoda boriladigan uyda arzon ijara."
       },
       {
        "q": "Kerem'in oğlu üniversite sınavına hazırlanıyor ve matematikte zorlanıyor.",
        "a": 6,
        "e": "G — litsey oʻquvchilarini universitet imtihoniga tayyorlash (matematika)."
       },
       {
        "q": "Defne tatilde çektiği fotoğrafların daha güzel olmasını istiyor ama kursa para vermek istemiyor.",
        "a": 5,
        "e": "F — telefon bilan suratga olish boʻyicha bepul bir kunlik ustaxona."
       },
       {
        "q": "Can okula arabayla gitmek yerine daha sağlıklı ve ucuz bir yol arıyor.",
        "a": 1,
        "e": "B — sotiladigan velosiped: arzon va sogʻliq uchun foydali."
       },
       {
        "q": "Akşamları boş vakti olan Selin bir müzik aleti çalmayı öğrenmek istiyor.",
        "a": 2,
        "e": "C — gitara darslari kechqurun boʻladi."
       }
      ]
     },
     {
      "t": "3-qism · Sarlavhalar",
      "k": "mc",
      "lv": "B2",
      "d": "Matndagi oltita xatboshini oʻqing va har biriga mos sarlavhani tanlang (A–H). Ikkita sarlavha ortiqcha.",
      "title": "İyi bir uyku için altı öneri",
      "o": [
       "Gündüz hareket edin",
       "Kahve içmenin faydaları",
       "Uyku için doğru ortam",
       "Düzenli bir uyku saati",
       "Öğle uykusu ne kadar olmalı?",
       "Akşam yemeğine dikkat",
       "Ekranlardan uzak durun",
       "Akşamları kafeinden uzak durun"
      ],
      "qs": [
       {
        "q": "Her gece farklı saatlerde yatmak vücudun iç saatini karıştırır. Hafta sonları bile aynı saatte yatıp kalkmak, uykuya dalmayı kolaylaştırır.",
        "a": 3,
        "e": "Har kecha bir vaqtda yotish — «Düzenli bir uyku saati» (muntazam uyqu vaqti)."
       },
       {
        "q": "Telefon ve bilgisayar ekranlarının mavi ışığı, beyne hâlâ gündüz olduğu mesajını verir. Yatmadan en az bir saat önce ekranları kapatmak uykunun kalitesini artırır.",
        "a": 6,
        "e": "Ekranlar nuri haqida — «Ekranlardan uzak durun» (ekranlardan uzoq turing)."
       },
       {
        "q": "Ağır ve yağlı bir yemek midede uzun süre kalır. Akşam yemeğini yatmadan iki üç saat önce ve hafif bir şekilde yemek daha doğrudur.",
        "a": 5,
        "e": "Ogʻir kechki ovqat haqida — «Akşam yemeğine dikkat»."
       },
       {
        "q": "Kafein yalnızca kahvede değil, çayda ve bazı gazlı içeceklerde de bulunur. Bu içecekleri öğleden sonra içmek, gece uykuya dalmayı zorlaştırabilir.",
        "a": 7,
        "e": "Kofein faqat qahvada emas — kechqurun kofeindan saqlanish haqida: H. «Kahve içmenin faydaları» bu yerga mos emas."
       },
       {
        "q": "Yatak odası serin, karanlık ve sessiz olmalıdır. Kalın perdeler ve rahat bir yastık, küçük ama etkili değişikliklerdir.",
        "a": 2,
        "e": "Xona salqin, qorongʻi va jim boʻlishi — «Uyku için doğru ortam» (uyqu uchun toʻgʻri muhit)."
       },
       {
        "q": "Gün içinde yapılan yürüyüş ya da hafif egzersiz, gece daha derin uyumayı sağlar. Ancak yoğun sporu yatmadan hemen önce yapmamak gerekir.",
        "a": 0,
        "e": "Kunduzi yurish va mashq — «Gündüz hareket edin» (kunduzi harakat qiling)."
       }
      ]
     },
     {
      "t": "4-qism · Matn",
      "k": "mc",
      "lv": "B2",
      "d": "Matnni oʻqing. 1–4 savollarda toʻgʻri javobni tanlang. Keyingi gaplar matnga mos kelsa — «Doğru», zid boʻlsa — «Yanlış», matnda bu haqda maʼlumot boʻlmasa — «Verilmemiş».",
      "title": "Tohumları paylaşan köy",
      "text": "Ege'nin küçük bir köyünde yaşayan Fatma Hanım, yıllar önce annesinden kalan bir avuç domates tohumunu saklarken bunun bir gün köyün kaderini değiştireceğini bilmiyordu. Köylüler uzun süre marketlerden aldıkları hazır tohumları kullanmıştı. Bu tohumlardan alınan ürünler güzel görünüyordu ama bir sonraki yıl yeniden ekilemiyordu; çiftçiler her yıl tohum satın almak zorundaydı.\n\nFatma Hanım, emekli öğretmen olan komşusu Hüseyin Bey'le birlikte köy kahvesinin bir köşesine küçük bir dolap yerleştirdi. Dolaba yerel tohumlarla dolu kavanozlar koydular ve basit bir kural belirlediler: Dolaptan tohum alan kişi, hasattan sonra aldığının iki katını geri getirecekti. İlk yıl sadece birkaç komşu bu fikre güvendi. İkinci yıl ise dolap yetmedi ve köy okulunun boş bir sınıfı tohum kütüphanesine dönüştürüldü.\n\nBugün kütüphanede kırktan fazla yerel bitki türü var. Öğrenciler her bahar kavanozlara etiket yazıyor; tohumların hangi aileden geldiğini ve hangi toprağı sevdiğini kaydediyor. Yaşlılar ise bu sayede unuttukları tatları yeniden buluyor. Hüseyin Bey'e göre asıl kazanç ekonomik değil: \"İnsanlar birbirine yeniden güvenmeye başladı. Tohum paylaşmak, aslında hikâye paylaşmak demek.\"\n\nYine de her şey kolay olmadı. Bazı çiftçiler yerel tohumların daha az ürün verdiğini söyleyerek eski alışkanlıklarına döndü. Fatma Hanım bunu doğal karşılıyor: \"Herkesin ikna olması zaman alır. Biz kimseyi zorlamıyoruz, sadece seçenek sunuyoruz.\" Komşu köylerden gelen ziyaretçilerin sayısı her yıl artıyor. Belki birkaç yıl sonra bu küçük kavanozlar, bütün bölgenin ortak hafızası olacak.",
      "o": [
       "Doğru",
       "Yanlış",
       "Verilmemiş"
      ],
      "qs": [
       {
        "q": "Köylüler hazır tohumlarla ilgili hangi sorunu yaşıyordu?",
        "o": [
         "Ürünler güzel görünmüyordu",
         "Tohumlar bir sonraki yıl yeniden ekilemiyordu",
         "Tohumlar köye çok geç geliyordu",
         "Ürünler marketlerde satılmıyordu"
        ],
        "a": 1,
        "e": "1-xatbosh: hosil chiroyli, lekin urugʻini keyingi yili qayta ekib boʻlmasdi — har yili yangi urugʻ sotib olish kerak edi."
       },
       {
        "q": "Tohum dolabının kuralı neydi?",
        "o": [
         "Tohum almak için para ödemek",
         "Hasattan sonra aldığının iki katını geri getirmek",
         "Sadece öğretmenlerin tohum alabilmesi",
         "Her ailenin yılda bir kavanoz alması"
        ],
        "a": 1,
        "e": "«Aldığının iki katını geri getirecekti» — olganining ikki baravarini qaytarib olib kelish."
       },
       {
        "q": "Hüseyin Bey'e göre projenin en önemli kazancı nedir?",
        "o": [
         "Köyün daha çok para kazanması",
         "İnsanlar arasındaki güvenin artması",
         "Okulun yeni sınıflar açması",
         "Ürünlerin daha çok satılması"
        ],
        "a": 1,
        "e": "«Asıl kazanç ekonomik değil… İnsanlar birbirine yeniden güvenmeye başladı» — asosiy foyda — ishonch."
       },
       {
        "q": "Fatma Hanım, eski alışkanlıklarına dönen çiftçiler hakkında ne düşünüyor?",
        "o": [
         "Onlara kızıyor",
         "Onları ikna etmek için para veriyor",
         "Bunu doğal buluyor ve kimseyi zorlamıyor",
         "Onları kütüphaneden uzaklaştırıyor"
        ],
        "a": 2,
        "e": "«Bunu doğal karşılıyor… Biz kimseyi zorlamıyoruz» — buni tabiiy qabul qiladi, hech kimni majburlamaydi."
       },
       {
        "q": "Fatma Hanım'ın sakladığı tohumlar annesinden kalmıştı.",
        "a": 0,
        "e": "«Annesinden kalan bir avuç domates tohumu» — urugʻlar onasidan qolgan."
       },
       {
        "q": "Tohum dolabı daha ilk yılında çok popüler oldu.",
        "a": 1,
        "e": "«İlk yıl sadece birkaç komşu bu fikre güvendi» — birinchi yili faqat bir necha qoʻshni ishongan."
       },
       {
        "q": "Kütüphane köy okulunun boş bir sınıfına taşındı.",
        "a": 0,
        "e": "«Köy okulunun boş bir sınıfı tohum kütüphanesine dönüştürüldü»."
       },
       {
        "q": "Kütüphanedeki tohumlar başka ülkelere de gönderiliyor.",
        "a": 2,
        "e": "Urugʻlarning chet elga yuborilishi haqida matnda hech narsa yoʻq — «Verilmemiş»."
       },
       {
        "q": "Köydeki bütün çiftçiler yerel tohumlara geçti.",
        "a": 1,
        "e": "«Bazı çiftçiler … eski alışkanlıklarına döndü» — hammasi emas."
       }
      ]
     },
     {
      "t": "5-qism · Matn va xulosa",
      "k": "mc",
      "lv": "C1",
      "d": "Matnni oʻqing. Xulosadagi boʻsh joylarni matndagi bitta soʻz bilan toʻldiring, soʻng ikkita savolga javob bering.",
      "title": "Çatıda sebze bahçeleri",
      "text": "Bir yıl önce Yeşilvadi Belediyesi, şehir merkezindeki okulların ve kamu binalarının düz çatılarını sebze bahçesine dönüştürmeye karar verdi. Projenin ilk aşamasında on iki binanın çatısında toplam üç bin metrekarelik bir alan hazırlandı. Bahçelerde domates, biber, fasulye ve çeşitli otlar yetiştiriliyor.\n\nBahçelerin bakımını belediye çalışanları değil, mahalle sakinlerinden oluşan gönüllü grupları yapıyor. Her grup, sulama ve temizlik için haftada en az iki kez çatıya çıkıyor. Elde edilen ürünlerin yarısı okul yemekhanelerine gönderiliyor, kalanı ise gönüllüler arasında paylaştırılıyor.\n\nUzmanlara göre çatı bahçeleri yazın binaların içini birkaç derece serinletiyor; bu da klima kullanımını azaltıyor. Belediye, projenin ikinci aşamasında hastane ve kütüphane çatılarını da eklemeyi planlıyor. Ancak bazı eski binaların çatıları toprağın ağırlığını taşıyamayacağı için bu binalar projeye dahil edilmeyecek.",
      "sum": "Yeşilvadi Belediyesi, şehir merkezindeki okulların ve kamu binalarının (30) ___ sebze bahçesine dönüştürdü. Bahçelerin bakımını mahalle sakinlerinden oluşan (31) ___ grupları yapıyor. Elde edilen ürünlerin yarısı okul (32) ___ gönderiliyor. Uzmanlara göre bu bahçeler yazın binaları serinletiyor ve (33) ___ kullanımını azaltıyor.",
      "qs": [
       {
        "k": "gap",
        "q": "___",
        "a": "çatılarını / çatılarını / çatıları / çatılar",
        "e": "Matnda: «düz çatılarını sebze bahçesine dönüştürmeye karar verdi» — tomlarini."
       },
       {
        "k": "gap",
        "q": "___",
        "a": "gönüllü",
        "e": "«Mahalle sakinlerinden oluşan gönüllü grupları» — koʻngillilar guruhlari."
       },
       {
        "k": "gap",
        "q": "___",
        "a": "yemekhanelerine / yemekhanelere / yemekhanesine",
        "e": "«Ürünlerin yarısı okul yemekhanelerine gönderiliyor» — maktab oshxonalariga."
       },
       {
        "k": "gap",
        "q": "___",
        "a": "klima",
        "e": "«Klima kullanımını azaltıyor» — konditsionerdan foydalanishni kamaytiradi."
       },
       {
        "q": "Bazı eski binalar projeye neden dahil edilmeyecek?",
        "o": [
         "Çatıları toprağın ağırlığını taşıyamayacağı için",
         "Sahipleri izin vermediği için",
         "Çatıları çok küçük olduğu için",
         "Yeterince güneş almadıkları için"
        ],
        "a": 0,
        "e": "«Bazı eski binaların çatıları toprağın ağırlığını taşıyamayacağı için…» — tomlari tuproq ogʻirligini koʻtara olmaydi."
       },
       {
        "q": "Metnin ana fikri nedir?",
        "o": [
         "Şehirde tarım yapmak imkânsızdır",
         "Çatı bahçeleri hem çevreye hem de topluma fayda sağlıyor",
         "Belediye okul yemeklerini ucuzlatmak istiyor",
         "Gönüllüler maaş almadan çalışmak istemiyor"
        ],
        "a": 1,
        "e": "Matn tom bogʻlarining foydasi haqida: hosil, binolarni salqinlatish, mahalla aholisining birga ishlashi."
       }
      ]
     }
    ]
   },
   "w": {
    "min": 60,
    "ctx": "Spor salonunuzun müdüründen bütün üyelere şu e-posta geldi:\n\n«Değerli üyelerimiz, önümüzdeki aydan itibaren salonumuzda yenileme çalışmaları başlayacak. Bu nedenle salon iki ay boyunca hafta sonları kapalı olacak, yüzme havuzu da kullanılamayacak. Ayrıca artan masraflar yüzünden aylık üyelik ücreti yüzde yirmi artacak. Görüş ve önerilerinizi bekliyoruz.»",
    "tasks": [
     {
      "id": "1.1",
      "t": "1.1-topshiriq · Doʻstga xabar",
      "min": 40,
      "max": 60,
      "lv": "A2",
      "ctx": 1,
      "d": "Eʼlonni oʻqing. Shu sport zaliga birga qatnaydigan doʻstingizga norasmiy xabar yozing (taxminan 50 soʻz).",
      "tr": "Bu spor salonuna birlikte gittiğiniz arkadaşınıza bir mesaj yazın. Değişiklikler hakkında ne hissettiğinizi ve ne yapmayı düşündüğünüzü anlatın.",
      "m": "Selam Elif! Spor salonundan gelen e-postayı okudun mu? Hafta sonları kapalı olacakmış ve üyelik ücreti de artıyor. Buna çok üzüldüm, çünkü ben sadece cumartesi günleri gidebiliyorum. Havuzun kapanması da kötü bir haber. Bence başka bir salona bakalım. Belki birlikte daha ucuz bir yer buluruz. Sen ne düşünüyorsun? Yarın akşam konuşalım mı? Görüşürüz!",
      "need": [
       [
        "Salomlashish",
        "merhaba|selam|sevgili|canım"
       ],
       [
        "His-tuygʻu va fikr",
        "üzül|kız|sevin|kötü|iyi|bence|düşünüyorum|hoşuma|maalesef"
       ],
       [
        "Nima qilmoqchi",
        "bakalım|gidelim|yapalım|planlıyorum|düşünüyorum|karar|başka|konuşalım"
       ],
       [
        "Xayrlashish",
        "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal|öptüm"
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
      "d": "Xuddi shu eʼlon boʻyicha sport zali direktoriga rasmiy xat yozing (120–150 soʻz).",
      "tr": "Spor salonunun müdürüne resmî bir e-posta yazın. Değişiklikler hakkındaki görüşlerinizi belirtin ve önerilerde bulunun.",
      "m": "Sayın Müdür,\n\nSalonunuza üç yıldır düzenli olarak gelen bir üyeyim. Gönderdiğiniz e-postayı okudum ve planlanan değişiklikler hakkındaki görüşlerimi paylaşmak istiyorum.\n\nÖncelikle yenileme çalışmalarının gerekli olduğunu anlıyorum. Ancak salonun hafta sonları tamamen kapanması, benim gibi hafta içi çalışan üyeler için büyük bir sorun. Ben de hafta içi akşamları geç saatlere kadar çalıştığım için salona ancak cumartesi ve pazar günleri gelebiliyorum. Bu nedenle çalışmaların hafta içi gece saatlerinde yapılmasını öneriyorum. Ayrıca havuz kullanılamazken üyelik ücretinin artırılması bence adil değil. En azından bu iki ay boyunca ücretin aynı kalmasını ya da üyelere indirim yapılmasını rica ediyorum. Yenileme süresince üyelerin başka bir şubeyi kullanabilmesi de iyi bir çözüm olabilir.\n\nSalonunuzdan bugüne kadar çok memnun kaldım ve üyeliğime devam etmek istiyorum. Önerilerimi değerlendireceğinizi umuyor, cevabınızı bekliyorum.\n\nSaygılarımla,\nJasur Karimov",
      "need": [
       [
        "Rasmiy murojaat",
        "sayın|ilgili|yetkili"
       ],
       [
        "Oʻzini tanishtirish",
        "üyeyim|üye|yıldır"
       ],
       [
        "Fikr bildirish",
        "anlıyorum|düşünüyorum|bence|kanaatimce|sorun|adil"
       ],
       [
        "Taklif",
        "öneri|öner|yapılmasını|olmasını|kalmasını"
       ],
       [
        "Rasmiy ohang",
        "rica|talep|bekliyorum|bekl|arz|umuyor"
       ],
       [
        "Rasmiy yakun",
        "saygılarımla|saygılarımızla|iyi çalışmalar"
       ]
      ]
     },
     {
      "id": "2",
      "t": "2-topshiriq · Insho",
      "min": 180,
      "max": 200,
      "lv": "B2",
      "m": "Çocukların yabancı dil öğrenmeye ne zaman başlaması gerektiği, ailelerin ve öğretmenlerin sık sık tartıştığı bir konudur. Bence yabancı dil eğitimi ilkokulun ilk yılında başlamalıdır; ancak bu, ana dilin ihmal edilmesi anlamına gelmemelidir.\n\nHer şeyden önce, küçük çocuklar yeni sesleri büyüklerden çok daha kolay taklit eder. Örneğin altı yaşında şarkılar ve oyunlarla İngilizce öğrenen bir çocuk, yıllar sonra bile doğal bir telaffuzla konuşabilir. Ayrıca erken yaşta başka bir dille tanışmak, çocuğun farklı kültürlere karşı merakını artırır ve dünyaya daha açık bakmasını sağlar. Üstelik dil öğrenen çocuklar problem çözmede ve dikkat gerektiren işlerde de daha başarılı olabilir.\n\nÖte yandan, ana dilini henüz iyi bilmeyen bir çocuğun iki dili karıştırabileceği de doğrudur. Bu nedenle bazı uzmanlar önce ana dilin sağlamlaştırılmasını önerir. Ne var ki araştırmalar, bu karışıklığın genellikle kısa sürdüğünü gösteriyor. Asıl önemli olan, derslerin çocuğun yaşına uygun ve eğlenceli olmasıdır. Bu yüzden derslerde oyun, şarkı ve hikâye gibi yöntemler kullanılmalıdır.\n\nSonuç olarak, yabancı dil eğitimine erken başlamanın faydaları zararlarından fazladır. Okullar ana dil derslerine de yeterli zaman ayırırsa, çocuklar iki dili de başarıyla öğrenebilir. Bunun için ailelerin de evde çocuklarıyla bol bol kitap okuması gerekir. Kısacası, iki dil birbirinin rakibi değil, tamamlayıcısıdır.",
      "d": "Berilgan mavzu boʻyicha fikringizni dalillar va misollar bilan asoslab, insho yozing (180–200 soʻz).",
      "tr": "Bazı insanlar, çocukların yabancı dili ilkokulun ilk yılından itibaren öğrenmesi gerektiğini düşünüyor. Bazıları ise önce ana dilin iyice öğrenilmesi gerektiğini savunuyor. Siz ne düşünüyorsunuz? Görüşünüzü gerekçeler ve örneklerle açıklayan bir kompozisyon yazın.",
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
        "Qarshi fikrni koʻrib chiqish",
        "öte yandan|buna karşın|ancak|bununla birlikte|aksine|diğer taraftan|oysa"
       ],
       [
        "Xulosa",
        "sonuç olarak|kısacası|özetle|sonuçta|son olarak"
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
      "d": "Uchta savolga javob bering. Har biriga 30 soniya vaqt bor. Toʻliq gaplar bilan, misol keltirib gapiring.",
      "lv": "B1",
      "qs": [
       {
        "q": "Boş zamanlarınızda ne yapmaktan hoşlanırsınız?",
        "kw": "hoşlan|sev|zaman|hafta sonu|kitap|spor|müzik|film|yürü|oku|arkadaş",
        "m": "Boş zamanlarımda kitap okumayı ve yürüyüş yapmayı çok severim. Özellikle hafta sonları arkadaşlarımla parka gidiyoruz. Akşamları da bazen Türk dizileri izliyorum, çünkü hem eğleniyorum hem de Türkçemi geliştiriyorum."
       },
       {
        "q": "Yaşadığınız şehri ya da köyü kısaca anlatır mısınız?",
        "kw": "şehir|köy|yaşa|güzel|büyük|küçük|insan|sokak|park|kalabalık|sakin",
        "m": "Taşkent'te yaşıyorum. Büyük ve kalabalık bir şehir ama aynı zamanda çok yeşil. Geniş caddeleri, güzel parkları ve tarihî binaları var. İnsanlar misafirperverdir. Akşamları şehir ışıklarla daha da güzel oluyor."
       },
       {
        "q": "Türkçe öğrenmeye neden başladınız?",
        "kw": "türkçe|öğren|çünkü|iş|okul|üniversite|türkiye|dizi|arkadaş|seyahat",
        "m": "Türkçe öğrenmeye iki yıl önce başladım, çünkü Türkiye'de üniversitede okumak istiyorum. Ayrıca Türkçe ile Özbekçe birbirine çok benziyor, bu yüzden öğrenmek bana zevkli geliyor."
       }
      ]
     },
     {
      "t": "1.2-qism · Ikki rasm",
      "prep": 5,
      "talk": 30,
      "pics": [
       "sehir",
       "koy"
      ],
      "d": "Ikki rasmga qarang va savollarga javob bering. Birinchi savolga 45 soniya, qolganlariga 30 soniyadan vaqt bor.",
      "lv": "B1",
      "qs": [
       {
        "q": "Bu iki resmi karşılaştırın. Resimlerde neler görüyorsunuz?",
        "prep": 10,
        "talk": 45,
        "kw": "resim|şehir|köy|bina|ev|ağaç|araba|yol|kalabalık|sakin|huzur",
        "m": "Birinci resimde büyük bir şehir var: yüksek binalar, geniş bir yol ve arabalar görüyorum. İkinci resimde ise sakin bir köy var; küçük bir ev, ağaçlar ve yeşil tepeler görünüyor. Şehir kalabalık ve hareketli görünüyor, köy ise çok huzurlu."
       },
       {
        "q": "Sizce şehirde yaşamanın en büyük avantajı nedir?",
        "kw": "şehir|iş|okul|hastane|imkân|ulaşım|avantaj|kolay",
        "m": "Bence şehirde yaşamanın en büyük avantajı imkânların fazla olması. İş bulmak daha kolay, iyi okullar ve hastaneler var. Ayrıca toplu taşıma sayesinde her yere hızlıca gidebiliyorsunuz."
       },
       {
        "q": "Gelecekte insanlar daha çok şehirde mi, köyde mi yaşayacak? Neden?",
        "kw": "gelecek|şehir|köy|yaşa|iş|uzaktan|çünkü|sakin",
        "m": "Bence gelecekte insanlar yine daha çok şehirde yaşayacak, çünkü iş imkânları orada. Ama uzaktan çalışma yaygınlaştıkça bazı aileler sakin bir hayat için köylere dönebilir."
       }
      ]
     },
     {
      "t": "2-qism · Rasm va savollar",
      "prep": 60,
      "talk": 120,
      "pics": [
       "calisma"
      ],
      "d": "Rasmga qarang. Bir daqiqa tayyorlaning, keyin ikki daqiqa davomida uchala savolga javob bering.",
      "lv": "B2",
      "qs": [
       {
        "q": "Resimdeki kişiyi ve yeri anlatın.",
        "cues": [
         "Resimde neler görüyorsunuz?",
         "Siz en çok nerede ve nasıl ders çalışırsınız?",
         "Sizce teknoloji öğrenmeyi kolaylaştırıyor mu?"
        ],
        "kw": "resim|kütüphane|kitap|bilgisayar|ders|çalış|teknoloji|internet|sessiz|öğren",
        "m": "Resimde genç bir kız kütüphanede ders çalışıyor. Masasında bir dizüstü bilgisayar ve birkaç kitap var. Arkasında büyük bir kitaplık görünüyor; raflar renkli kitaplarla dolu. Pencereden gün ışığı giriyor, bu yüzden ortam aydınlık ve sakin. Ben de genellikle evde değil, kütüphanede çalışırım, çünkü evde dikkatim kolayca dağılıyor. Kütüphanede herkes sessizce çalışıyor ve bu bana motivasyon veriyor. Bence teknoloji öğrenmeyi gerçekten kolaylaştırıyor. İnternette her konuda video ve kaynak bulabiliyoruz. Örneğin ben Türkçe telaffuzumu çevrim içi derslerle geliştirdim. Ancak teknoloji tek başına yeterli değil; düzenli çalışmak ve sabırlı olmak da çok önemli."
       }
      ]
     },
     {
      "t": "3-qism · Munozara",
      "prep": 60,
      "talk": 120,
      "d": "Fikrni ikki tomondan muhokama qiling va oʻz qarashingizni ayting. Jadvaldagi dalillardan foydalanishingiz mumkin.",
      "lv": "C1",
      "qs": [
       {
        "q": "«Teknoloji insanları birbirinden uzaklaştırıyor.»",
        "pro": [
         "Aileler yemekte bile telefona bakıyor.",
         "Yüz yüze görüşmeler azaldı.",
         "Sanal arkadaşlıklar yüzeysel kalıyor."
        ],
        "con": [
         "Uzaktaki akrabalarla görüntülü konuşabiliyoruz.",
         "Aynı ilgi alanına sahip insanlarla tanışmak kolaylaştı.",
         "Yalnız yaşayan yaşlılar için büyük bir destek."
        ],
        "kw": "teknoloji|telefon|internet|insan|uzaklaş|yakınlaş|aile|arkadaş|görüş|sanal",
        "m": "Bu konuda iki farklı görüş var. Bir yandan teknolojinin insanları uzaklaştırdığı doğru. Örneğin birçok aile yemekte bile telefonuna bakıyor ve yüz yüze konuşmalar azalıyor. Sanal arkadaşlıklar da çoğu zaman yüzeysel kalıyor. Gençler bazen sokakta yürürken bile başlarını telefondan kaldırmıyor. Öte yandan teknoloji insanları birbirine yakınlaştırıyor da. Yurt dışında yaşayan akrabalarımla her hafta görüntülü konuşabiliyorum. Ayrıca yalnız yaşayan yaşlılar için internet büyük bir destek; torunlarını ekranda görerek yalnızlık hissinden biraz olsun kurtuluyorlar. Bence sorun teknolojinin kendisi değil, onu nasıl kullandığımız. Teknoloji bir araçtır; onu iyi ya da kötü yapan bizim alışkanlıklarımızdır. Sonuç olarak teknolojiyi bilinçli kullanırsak insanları uzaklaştırmaz, aksine yakınlaştırır."
       }
      ]
     }
    ]
   }
  },
  {
   "id": "10",
   "tr": "Deneme Sınavı 10",
   "uz": "10-sinov",
   "free": false,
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
  }
 ]
};
