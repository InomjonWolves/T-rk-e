// Türkçe Yoʻl — «Imtihon yoʻli» (2026-12-08): Deneme sınavining har bir qismiga tayyorlov kursi.
// Qolip va mavzular foydalanuvchining 4 ta biletidan (b1–b4) olingan; matnlar, suhbatlar va savollar — oʻzimiz yozgan
// original (biletdagi savollar bu yerda takrorlanmaydi — ular pullik sinov uchun). Har bir dars:
//   { id, s: "l"|"r"|"w"|"s", part, lv, uz, tr, how: [strategiya], ph: [[turkcha, oʻzbekcha]], pack (lugʻat toʻplami), steps }
// Qadam (step):
//   set   — { k: "set", d, quz? (savollar oʻzbekcha), au?: [[soʻzlovchi, gap]], tx?: matn, map?: kroki (mkMap), o?: umumiy variantlar, typed?, qs: [{ q, o?, a, e, au? }] }
//           a — toʻgʻri variant raqami (typed boʻlsa — toʻgʻri javob matni, «/» bilan muqobillar)
//   write — { k: "write", d, tr, min, max, lv, need: [[talab, "soʻz|boshlari"]], m }
//   speak — { k: "speak", d, qs: [{ q, prep, talk, kw, m, pro?, con? }] }
var PREP = { units: [
/* ---------------- Tinglash (Dinleme) ---------------- */
{ id: "l1", s: "l", part: "1-qism", lv: "B1", uz: "Qisqa savol va javob", tr: "Kısa konuşmalar",
  how: [
    "Har bir yozuv — 2–3 gapli qisqa suhbat yoki eʼlon. Audio boshlanishidan oldin savolni va variantlarni oʻqib oling: nimani eshitishingiz kerakligini biling (vaqt, joy, narx, sabab).",
    "Yozuvda koʻpincha «tuzoq» boʻladi: birinchi aytilgan narsa keyin oʻzgaradi («Saat üçte… hayır, dörtte buluşalım»). Gapni oxirigacha tinglang.",
    "Variantdagi soʻz audioda aynan eshitilsa ham, bu toʻgʻri javob degani emas. Maʼnosiga qarang.",
    "Imtihonda har bir yozuv ikki marta eshittiriladi: birinchisida javobni belgilang, ikkinchisida tekshiring."
  ],
  ph: [["Hayır, aslında…", "Yoʻq, aslida…"], ["Vazgeçtim.", "Fikrimdan qaytdim."], ["Yerine…", "Oʻrniga…"], ["Ne zaman? / Nerede? / Neden?", "Qachon? / Qayerda? / Nima uchun?"], ["yarım saat sonra", "yarim soatdan keyin"], ["bir sonraki", "navbatdagi, keyingi"]],
  pack: "ex-seyahat",
  steps: [
    { k: "set", d: "Har bir suhbatni tinglang va savolga javob bering.", qs: [
      { au: [["Ayşe", "Can, sinemaya saat yedide gidelim mi?"], ["Can", "Yedide işim var. Sekizde olur mu?"], ["Ayşe", "Tamam, sekizde girişte buluşalım."]],
        q: "Ayşe ve Can saat kaçta buluşacak?", o: ["Yedide", "Sekizde", "Dokuzda"], a: 1, e: "Can «Yedide işim var. Sekizde olur mu?» deydi, Ayşe rozi boʻladi — soat sakkizda." },
      { au: [["Spiker", "Sayın yolcular, İzmir otobüsü teknik bir arıza nedeniyle yirmi dakika gecikecektir. Otobüs üç numaralı perondan kalkacaktır."]],
        q: "Otobüs neden gecikiyor?", o: ["Hava kötü olduğu için", "Teknik bir sorun yüzünden", "Şoför gelmediği için"], a: 1, e: "«teknik bir arıza nedeniyle» — texnik nosozlik sababli." },
      { au: [["Oya", "Bu ceket kaç lira?"], ["Kaan", "Normalde bin iki yüz lira ama bu hafta yüzde yirmi indirim var."], ["Oya", "O zaman alıyorum."]],
        q: "Oya ceket için kaç lira ödeyecek?", o: ["Bin iki yüz lira", "İki yüz kırk lira", "Dokuz yüz altmış lira"], a: 2, e: "1200 liradan 20% chegirma: 1200 − 240 = 960 lira (dokuz yüz altmış)." },
      { au: [["Cem", "Ece, yarın kütüphaneye gelecek misin?"], ["Ece", "Gelmek isterdim ama annem hastanede, onun yanında olmam lazım."]],
        q: "Ece yarın nerede olacak?", o: ["Kütüphanede", "Hastanede", "Evde"], a: 1, e: "«annem hastanede, onun yanında olmam lazım» — kasalxonada onasining yonida boʻladi." },
      { au: [["Gül", "Doktor bey, bu ilacı ne zaman içmeliyim?"], ["Mehmet Bey", "Günde iki kez, sabah ve akşam yemekten sonra için. Aç karnına içmeyin."]],
        q: "İlaç ne zaman içilmeli?", o: ["Yemekten önce", "Yemekten sonra", "Sadece gece"], a: 1, e: "«sabah ve akşam yemekten sonra için» — ovqatdan keyin." },
      { au: [["Tolga", "Hafta sonu dağa çıkacaktık ama hava raporu kar yağacağını söylüyor."], ["Leyla", "O zaman müzeye gidelim, sonra da bir kafede otururuz."]],
        q: "Hafta sonu ne yapmaya karar veriyorlar?", o: ["Dağa çıkmaya", "Müzeye gitmeye", "Evde kalmaya"], a: 1, e: "Qor yogʻishi sababli togʻ rejasi oʻzgaradi — muzeyga borishadi. Birinchi aytilgan reja — tuzoq." }
    ] }
  ] },
{ id: "l2", s: "l", part: "2-qism", lv: "B1", uz: "Toʻgʻri yoki notoʻgʻri", tr: "Doğru / Yanlış",
  how: [
    "Bitta uzunroq matn (radio eʼloni, maʼruza parchasi, intervyu) va 6 ta gap beriladi. Har bir gap matnga mosmi — «Doğru» yoki «Yanlış».",
    "Gaplar matndagi tartibda keladi. Audio boshlanishidan oldin har gapdagi kalit soʻzni (raqam, kun, joy, «her zaman», «hiç») belgilab oling.",
    "«Yanlış» koʻpincha bitta soʻz bilan farq qiladi: «her gün» ↔ «hafta sonları», «ücretsiz» ↔ «ücretli», «artıyor» ↔ «azalıyor».",
    "Matnda aytilmagan narsani taxmin qilmang: faqat eshitganingizga tayaning."
  ],
  ph: [["ücretsiz / ücretli", "bepul / pullik"], ["her gün / hafta sonları", "har kuni / dam olish kunlari"], ["artmak / azalmak", "oshmoq / kamaymoq"], ["sadece", "faqat"], ["herkes", "hamma"], ["katılım", "qatnashish"]],
  pack: "ex-cevre",
  steps: [
    { k: "set", d: "Mahalla eʼlonini tinglang. Gaplar toʻgʻrimi yoki notoʻgʻrimi?", o: ["Doğru", "Yanlış"],
      au: [["Spiker", "Değerli komşularımız, mahallemizin parkı yenileniyor. Çalışmalar on beş Mayıs'ta başlayacak ve yaklaşık iki ay sürecek. Bu süre içinde parkın sadece çocuk oyun alanı kapalı olacak; yürüyüş yolları açık kalacak. Parka yeni banklar, aydınlatma direkleri ve elli ağaç eklenecek. Ağaç dikme etkinliği haziran ayının ilk pazar günü yapılacak. Etkinliğe katılmak isteyen gönüllüler muhtarlığa adlarını yazdırabilir. Katılım ücretsizdir ve fidanlar belediye tarafından verilecektir. Ayrıca parkta yeni geri dönüşüm kutuları olacak. Lütfen çöplerinizi ayırarak atınız."]],
      qs: [
        { q: "Çalışmalar iki ay kadar sürecek.", a: 0, e: "«yaklaşık iki ay sürecek» — taxminan ikki oy." },
        { q: "Çalışmalar sırasında park tamamen kapalı olacak.", a: 1, e: "Faqat bolalar maydonchasi yopiladi, yurish yoʻllari ochiq qoladi." },
        { q: "Parka yeni banklar konulacak.", a: 0, e: "«Parka yeni banklar… eklenecek»." },
        { q: "Ağaç dikme etkinliği bir cumartesi günü yapılacak.", a: 1, e: "Iyunning birinchi yakshanbasi (pazar) — shanba emas." },
        { q: "Gönüllüler fidan için para ödeyecek.", a: 1, e: "«Katılım ücretsizdir ve fidanlar belediye tarafından verilecektir»." },
        { q: "Parkta çöpler ayrı ayrı toplanacak.", a: 0, e: "Qayta ishlash qutilari — «çöplerinizi ayırarak atınız»." }
      ] }
  ] },
{ id: "l3", s: "l", part: "3-qism", lv: "B2", uz: "Kim nima haqida gapiryapti?", tr: "Kim ne düşünüyor?",
  how: [
    "Toʻrt kishi bitta mavzuda fikr bildiradi. Har bir soʻzlovchiga 6 ta fikrdan (A–F) mosini tanlaysiz; ikkitasi ortiqcha.",
    "Avval A–F fikrlarni oʻqib, har biridagi asosiy gʻoyani qisqa qilib eslab qoling: «pul tejaydi», «vaqt yoʻqotadi»…",
    "Soʻzlovchilar fikrni toʻgʻridan-toʻgʻri aytmaydi: «Açıkçası bana göre…», «Ama şunu da söylemeliyim…» kabi iboralardan keyingi qismga eʼtibor bering.",
    "Bir harfni ikki soʻzlovchiga bermang — imtihon dasturi buni koʻrsatadi."
  ],
  ph: [["Açıkçası…", "Ochigʻini aytganda…"], ["Bana kalırsa…", "Menimcha…"], ["Ama şunu da söylemeliyim…", "Lekin shuni ham aytishim kerak…"], ["Ne yazık ki…", "Afsuski…"], ["Hiç pişman değilim.", "Umuman afsuslanmayman."], ["Bence abartılıyor.", "Menimcha, oshirib yuborilyapti."]],
  pack: "ex-tartisma",
  steps: [
    { k: "set", d: "Toʻrt kishi uydan ishlash haqida gapiradi. Har biriga mos fikrni tanlang (ikkitasi ortiqcha).",
      o: ["Evden çalışmak para tasarrufu sağlıyor.", "İş arkadaşlarını özlüyor.", "Evde dikkatini toplamakta zorlanıyor.", "Çalışma saatleri uzadı.", "Evden çalışmayı hiç denemedi.", "Ailesine daha çok zaman ayırabiliyor."],
      qs: [
        { q: "1. konuşmacı", au: [["Can", "Açıkçası ilk aylarda çok mutluydum. Ama şimdi en çok kahve molalarını, ofisteki sohbetleri arıyorum. Ekranda görüşmek aynı şey değil, insanlarla gerçekten konuşmak istiyorum."]], a: 1, e: "Ofisdagi suhbatlarni, odamlarni qoʻmsaydi — B." },
        { q: "2. konuşmacı", au: [["Oya", "Bana kalırsa en büyük kazancım yol masrafı oldu. Artık her ay benzine, otoparka ve dışarıda yemeğe para vermiyorum. Bu parayla yaz tatili için birikim yapıyorum."]], a: 0, e: "Yoʻl, benzin, tushlik xarajati tejaladi — A." },
        { q: "3. konuşmacı", au: [["Cem", "Ofisteyken saat altıda işim biterdi. Şimdi bilgisayar hep açık, akşam dokuzda bile e-posta geliyor. Ne zaman çalışıp ne zaman dinleneceğimi bilemiyorum."]], a: 3, e: "Ish soatlari kechgacha choʻzildi — D." },
        { q: "4. konuşmacı", au: [["Ece", "Ne yazık ki evde çocuklar bağırıyor, kapı çalıyor, telefon susmuyor. Bir raporu okumaya başlıyorum, beş dakika sonra aklım başka yerde oluyor."]], a: 2, e: "Uyda diqqatini jamlay olmaydi — C. E va F ortiqcha." }
      ] }
  ] },
{ id: "l4", s: "l", part: "4-qism", lv: "B1", uz: "Kroki — yoʻl tushuntirish", tr: "Kroki",
  how: [
    "Xarita (kroki) va harfli joylar beriladi. Ovoz kirish eshigidan boshlab yoʻlni tushuntiradi — barmogʻingiz bilan xaritada «yuring».",
    "Avval xaritadagi nomi yozilgan joylarni (koʻcha, kirish, yozilgan xonalar) oʻqing: ular — tayanch nuqtalar.",
    "Yoʻnalish soʻzlarini oldindan biling: sağa / sola dönmek, düz gitmek, karşısında, yanında, köşede, koridorun sonunda, kuzey / güney / doğu / batı.",
    "Har bir harf bitta joyga toʻgʻri keladi, bir nechtasi ortiqcha qoladi."
  ],
  ph: [["Girişten girince…", "Kirishdan kirganda…"], ["koridorun sonunda", "yoʻlakning oxirida"], ["sağ tarafta / sol tarafta", "oʻng tomonda / chap tomonda"], ["… karşısında", "… roʻparasida"], ["köşede", "burchakda"], ["merdivenlerin yanında", "zinapoya yonida"]],
  pack: "ex-yol",
  steps: [
    { k: "set", d: "Kutubxona sxemasi. Tushuntirishni tinglang va har bir joyning harfini tanlang (bittasi ortiqcha).",
      o: ["A", "B", "C", "D", "E", "F"],
      map: { w: 340, h: 200, gate: { t: "Giriş", x: 140, y: 180, w: 60, h: 16 },
        roads: [{ t: "Koridor", x: 20, y: 92, w: 300, h: 18 }],
        named: [{ t: "Danışma", x: 140, y: 126, w: 60, h: 40, fs: 8 }, { t: "Merdiven", x: 270, y: 126, w: 54, h: 40, fs: 8 }],
        boxes: [{ l: "A", x: 24, y: 20, w: 60, h: 56 }, { l: "B", x: 100, y: 20, w: 60, h: 56 }, { l: "C", x: 176, y: 20, w: 60, h: 56 }, { l: "D", x: 252, y: 20, w: 68, h: 56 }, { l: "E", x: 24, y: 126, w: 70, h: 56 }, { l: "F", x: 210, y: 126, w: 50, h: 40 }] },
      au: [["Sunucu", "Kütüphanemize hoş geldiniz. Girişten girince tam karşınızda danışma masası var. Danışmanın arkasından geçen koridora çıkın. Sola dönerseniz koridorun sonunda, kuzey batı köşede çocuk bölümünü görürsünüz. Çocuk bölümünün hemen yanında, yine koridorun kuzey tarafında sessiz okuma salonu bulunuyor. Koridorun sağ ucunda, kuzey köşede ise bilgisayar odası var. Merdivenlerin hemen solundaki küçük oda fotokopi odasıdır. Kafeterya ise girişin solunda, güney batı köşededir."]],
      qs: [
        { q: "Çocuk bölümü", a: 0, e: "Yoʻlakda chapga — oxirida, chap (shimoli-gʻarbiy) burchakda: A." },
        { q: "Sessiz okuma salonu", a: 1, e: "Bolalar boʻlimining yonida, yoʻlakning shimol tomonida: B." },
        { q: "Bilgisayar odası", a: 3, e: "Yoʻlakning oʻng uchi, shimoliy burchak: D." },
        { q: "Fotokopi odası", a: 5, e: "Zinapoyaning chap tomonidagi kichik xona: F." },
        { q: "Kafeterya", a: 4, e: "Kirishning chap tomoni, janubi-gʻarbiy burchak: E. C — ortiqcha." }
      ] }
  ] },
{ id: "l5", s: "l", part: "5-qism", lv: "B2", uz: "Suhbatlar", tr: "Konuşmalar",
  how: [
    "Uchta suhbat, har biriga ikkita savol. Savollar koʻpincha soʻzlovchining maqsadi, his-tuygʻusi yoki keyingi qadami haqida: «Kadın neden üzgün?», «Adam ne yapmaya karar veriyor?»",
    "Ohangga quloq soling: rozilik, eʼtiroz, hayrat, hafsala pir boʻlishi ovozda bilinadi.",
    "Javob koʻpincha suhbat oxirida — qaror va xulosa u yerda aytiladi.",
    "Variantlar boshqa soʻzlar bilan yozilgan boʻladi (sinonim): «pahalı» ↔ «bütçesini aşıyor»."
  ],
  ph: [["Haklısın ama…", "Haqsan, lekin…"], ["Emin değilim.", "Ishonchim komil emas."], ["Bunu hiç beklemiyordum.", "Buni umuman kutmagandim."], ["O zaman şöyle yapalım…", "Unda bunday qilaylik…"], ["Fikrini değiştirmek", "Fikrini oʻzgartirmoq"], ["bütçeyi aşmak", "byudjetdan oshib ketmoq"]],
  pack: "ex-saglik",
  steps: [
    { k: "set", d: "1-suhbat. Tinglang va ikki savolga javob bering.",
      au: [["Selma", "Burak, otel rezervasyonunu yaptın mı?"], ["Burak", "Baktım ama deniz manzaralı odalar çok pahalı, bütçemizi aşıyor."], ["Selma", "Peki kiralık daire olmaz mı? Mutfağı olursa yemekleri kendimiz yaparız."], ["Burak", "Haklısın, hem daha ucuz hem daha rahat. Bu akşam birkaç ilana bakarım."]],
      qs: [
        { q: "Burak neden otel rezervasyonu yapmadı?", o: ["Oteller dolu olduğu için", "Odalar fazla pahalı olduğu için", "Tatil iptal olduğu için"], a: 1, e: "«çok pahalı, bütçemizi aşıyor»." },
        { q: "Burak bu akşam ne yapacak?", o: ["Kiralık ev ilanlarına bakacak", "Otele telefon edip oda ayırtacak", "Arkadaşıyla yemek yapacak"], a: 0, e: "«Bu akşam birkaç ilana bakarım» — ijara uy eʼlonlari." }
      ] },
    { k: "set", d: "2-suhbat. Tinglang va ikki savolga javob bering.",
      au: [["Gül", "Hastaneden geldim, bir buçuk saat bekledim!"], ["Emre", "Randevun yok muydu?"], ["Gül", "Vardı, ama kimse gecikme hakkında bilgi vermedi. Hasta ilişkileri birimine bir şikâyet yazacağım."], ["Emre", "İyi fikir. Önerilerini de yaz, belki bir şey değişir."]],
      qs: [
        { q: "Gül en çok neye kızıyor?", o: ["Doktorun kaba davranmasına", "Bilgi verilmeden bekletilmesine", "Randevu alamamasına"], a: 1, e: "Randevusi bor edi, lekin kechikish haqida hech kim aytmadi." },
        { q: "Emre Gül'e ne tavsiye ediyor?", o: ["Başka bir hastaneye gitmesini", "Mektubuna önerilerini de eklemesini", "Doktoru telefonla aramasını"], a: 1, e: "«Önerilerini de yaz» — takliflarini ham yozsin." }
      ] },
    { k: "set", d: "3-suhbat. Tinglang va ikki savolga javob bering.",
      au: [["Kaan", "Leyla, yüksek lisansa başvuracak mısın?"], ["Leyla", "Çok istiyorum ama İngilizce şartı var. Sınavdan en az yetmiş almam gerekiyor."], ["Kaan", "Altı ay çalışırsan bence başarırsın. Ben de sana konuşma pratiğinde yardım ederim."], ["Leyla", "Gerçekten mi? O zaman bu hafta bir kursa kaydolacağım."]],
      qs: [
        { q: "Leyla'nın önündeki engel nedir?", o: ["Burs bulamaması", "Yabancı dil şartı", "Zamanının olmaması"], a: 1, e: "Ingliz tili talabi — kamida 70 ball." },
        { q: "Konuşmanın sonunda Leyla nasıl hissediyor?", o: ["Umutlu", "Kızgın", "Kararsız"], a: 0, e: "Yordam taklifidan keyin kursga yozilishga qaror qiladi — umid bilan." }
      ] }
  ] },
{ id: "l6", s: "l", part: "6-qism", lv: "C1", uz: "Maʼruza — boʻsh joylarni toʻldirish", tr: "Konferans",
  how: [
    "Uzun ilmiy-ommabop maʼruza eshitiladi. Savollar — qisqa gaplar, har birida boʻsh joy: unga maʼruzada eshitgan 1–2 soʻzni yozasiz.",
    "Boʻsh joydan oldin va keyingi soʻzlarga qarab, qanday soʻz kerakligini taxmin qiling: ot, raqam, feʼl, qoʻshimcha.",
    "Soʻzni eshitganingizdek yozing — imlo muhim: ç, ş, ğ, ı, ö, ü harflarini toʻgʻri qoʻying (pastdagi tugmalar yordam beradi).",
    "Gaplar maʼruzadagi tartibda keladi; bittasini oʻtkazib yuborsangiz, keyingisiga oʻting."
  ],
  ph: [["Araştırmalar gösteriyor ki…", "Tadqiqotlar shuni koʻrsatyaptiki…"], ["… açısından", "… nuqtai nazaridan"], ["Bunun başlıca nedeni…", "Buning asosiy sababi…"], ["sonuç olarak", "natijada"], ["… ile kıyaslandığında", "… bilan solishtirilganda"], ["uzmanlara göre", "mutaxassislarga koʻra"]],
  pack: "ex-bilim",
  steps: [
    { k: "set", d: "«Uyku ve öğrenme» maʼruzasini tinglang. Har bir boʻsh joyga 1–2 soʻz yozing.", typed: 1,
      au: [["Selma", "Bugün uykunun öğrenme üzerindeki etkisinden bahsedeceğim. Uzun yıllar boyunca uyku, beynin dinlendiği pasif bir süreç olarak görüldü. Oysa araştırmalar gösteriyor ki uyku sırasında beyin oldukça aktiftir. Özellikle derin uyku evresinde gün içinde öğrendiğimiz bilgiler kısa süreli bellekten uzun süreli belleğe aktarılır. Bir deneyde öğrencilerden kelime listesi ezberlemeleri istendi. Ardından bir grup sekiz saat uyudu, diğer grup ise sabaha kadar uyanık kaldı. Ertesi gün uyuyan grup, kelimelerin yaklaşık yüzde kırk daha fazlasını hatırladı. Uzmanlara göre gençlerin her gece en az sekiz saat uyuması gerekiyor. Bunun başlıca düşmanı ise yatmadan önce kullanılan telefonlardır; çünkü ekran ışığı uyku hormonunu azaltır. Sonuç olarak, sınavdan önceki gece sabahlamak yerine erken yatmak, en akıllıca çalışma yöntemidir."]],
      qs: [
        { q: "Eskiden uyku, beynin dinlendiği ___ bir süreç sanılırdı.", a: "pasif", e: "«beynin dinlendiği pasif bir süreç»." },
        { q: "Bilgiler özellikle ___ evresinde uzun süreli belleğe aktarılır.", a: "derin uyku", e: "«Özellikle derin uyku evresinde…»." },
        { q: "Deneyde öğrencilerden bir ___ ezberlemeleri istendi.", a: "kelime listesi", e: "«kelime listesi ezberlemeleri istendi»." },
        { q: "Uyuyan grup kelimelerin yaklaşık yüzde ___ daha fazlasını hatırladı.", a: "kırk / 40", e: "«yüzde kırk daha fazlasını»." },
        { q: "Ekran ışığı uyku ___ azaltır.", a: "hormonunu / hormonu", e: "«ekran ışığı uyku hormonunu azaltır»." }
      ] }
  ] },
/* ---------------- Oʻqish (Okuma) ---------------- */
{ id: "r1", s: "r", part: "1-qism", lv: "B1", uz: "Boʻsh joylar — soʻzlar banki", tr: "Boşluk doldurma",
  how: [
    "Qisqa matnda 6 ta boʻsh joy va 8 ta soʻz (A–H) beriladi: ikkitasi ortiqcha.",
    "Avval butun matnni bir marta oʻqing — boʻsh joylarsiz ham maʼnosini tushunasiz.",
    "Har bir boʻsh joy uchun soʻz turini aniqlang: ot (isim), feʼl, sifat? Qoʻshimchalar ham yordam beradi: «___ yı» — ot, «___ mak» — feʼl.",
    "Eng ishonchli joylarni birinchi toʻldiring, qolganlari uchun variantlar kamayadi."
  ],
  ph: [["isim / fiil / sıfat", "ot / feʼl / sifat"], ["bağlaç", "bogʻlovchi"], ["anlam bütünlüğü", "maʼno butunligi"], ["eş anlamlı", "maʼnodosh"], ["zıt anlamlı", "zid maʼnoli"], ["bağlam", "kontekst"]],
  pack: "ex-cevre",
  steps: [
    { k: "set", d: "Matnni oʻqing va har bir boʻsh joyga mos soʻzni tanlang (ikkitasi ortiqcha).",
      o: ["A) geri dönüşüm", "B) gönüllü", "C) israf", "D) tasarruf", "E) kirlilik", "F) bilinçli", "G) şikâyet", "H) sakin"],
      tx: "Şehirlerde çevre sorunları her geçen yıl artıyor. Özellikle hava [1] büyük şehirlerde insan sağlığını tehdit ediyor. Uzmanlar, bu sorunun çözümünün sadece devletin elinde olmadığını söylüyor. Her bireyin [2] bir tüketici olması gerekiyor. Örneğin evde suyu ve elektriği gereksiz yere kullanmamak, yani [3] yapmak, hem çevreye hem de aile bütçesine katkı sağlar. Ayrıca plastik, cam ve kâğıt atıkları ayrı toplanırsa [4] mümkün olur ve çöp miktarı azalır. Yiyecekleri çöpe atmak da önemli bir [5] türüdür. Son yıllarda pek çok mahallede [6] gençler hafta sonları park temizliği gibi etkinlikler düzenliyor.",
      qs: [
        { q: "[1]", a: 4, e: "«hava kirliliği» — havo ifloslanishi (E)." },
        { q: "[2]", a: 5, e: "«bilinçli bir tüketici» — ongli isteʼmolchi (F)." },
        { q: "[3]", a: 3, e: "Suv va elektrni behuda ishlatmaslik — «tasarruf» (D)." },
        { q: "[4]", a: 0, e: "Chiqindilar alohida yigʻilsa — «geri dönüşüm» (A)." },
        { q: "[5]", a: 2, e: "Ovqatni tashlash — «israf» turi (C)." },
        { q: "[6]", a: 1, e: "Dam olish kunlari park tozalaydigan «gönüllü gençler» (B). G va H ortiqcha." }
      ] }
  ] },
{ id: "r2", s: "r", part: "2-qism", lv: "B1", uz: "Eʼlonlar va vaziyatlar", tr: "İlanlar",
  how: [
    "Bir necha kishining vaziyati (ehtiyoji) va bir nechta eʼlon beriladi. Har bir eʼlonga mos vaziyatni topasiz; vaziyatlarning baʼzilari ortiqcha.",
    "Har bir vaziyatdan 2–3 ta shartni ajrating: kim uchun, qachon, qancha pul, qayerda. Eʼlon barcha shartlarga mos kelishi kerak.",
    "Bir xil soʻz ikki eʼlonda uchrashi mumkin — faqat bitta eʼlon hamma shartni qondiradi.",
    "Raqamlar va vaqtlarga ayniqsa diqqat qiling: «hafta içi», «18 yaş üstü», «ilk ay ücretsiz»."
  ],
  ph: [["hafta içi / hafta sonu", "ish kunlari / dam olish kunlari"], ["… yaş üstü", "… yoshdan katta"], ["ilk ders ücretsiz", "birinchi dars bepul"], ["yerinde servis", "joyida xizmat"], ["ön kayıt", "oldindan yozilish"], ["kontenjan sınırlı", "oʻrinlar soni cheklangan"]],
  pack: "ex-seyahat",
  steps: [
    { k: "set", d: "Eʼlonlarni (1–5) oʻqing va har biriga mos kishini (A–G) tanlang. Ikkitasi ortiqcha.",
      o: ["A) Murat sadece hafta sonları boş, yüzmeyi öğrenmek istiyor.", "B) Selin'in bisikleti bozuldu, tamirci eve gelirse çok iyi olur.", "C) Kerem on iki yaşındaki oğlu için yaz kampı arıyor.", "D) Aylin ucuz bir şekilde İngilizce konuşma pratiği yapmak istiyor.", "E) Defne'nin evi küçük, eski eşyalarını satmak istiyor.", "F) Jasur akşamları çalışıyor, sabah erken spor yapmak istiyor.", "G) Zeynep doğum günü için pasta sipariş etmek istiyor."],
      qs: [
        { q: "1. «Mavi Havuz: Cumartesi ve pazar günleri yetişkinler için başlangıç yüzme kursu. İlk ders ücretsiz.»", a: 0, e: "Dam olish kunlari, kattalar uchun suzish — Murat (A)." },
        { q: "2. «Hızlı Pedal: Bisikletiniz mi bozuldu? Adresinize gelip yerinde tamir ediyoruz.»", a: 1, e: "Ustaning uyga kelishi — Selin (B)." },
        { q: "3. «Yeşil Vadi Kampı: 10–14 yaş arası çocuklar için doğa ve spor kampı. Temmuz boyunca, kontenjan sınırlı.»", a: 2, e: "10–14 yoshli bolalar uchun yozgi lager — Kerem (C)." },
        { q: "4. «Kahve ve Sohbet Kulübü: Her perşembe yabancı öğrencilerle İngilizce konuşma saati. Katılım sadece bir kahve parası.»", a: 3, e: "Arzon ingliz tili suhbat amaliyoti — Aylin (D)." },
        { q: "5. «Erken Kuş Spor Salonu: Sabah altıda açılıyor! Sabah grubu için aylık indirimli üyelik.»", a: 5, e: "Ertalab erta ochiladigan sport zali — Jasur (F). E va G ortiqcha." }
      ] }
  ] },
{ id: "r3", s: "r", part: "3-qism", lv: "B2", uz: "Xatboshilarga sarlavha tanlash", tr: "Başlıklar",
  how: [
    "Matn bir necha xatboshidan iborat; har biriga roʻyxatdan (koʻproq) sarlavha tanlaysiz.",
    "Har bir xatboshining birinchi va oxirgi gapini diqqat bilan oʻqing: asosiy fikr koʻpincha shu yerda.",
    "Sarlavha butun xatboshining fikrini qamrashi kerak — faqat bitta misolga mos sarlavha — tuzoq.",
    "Xatboshidagi soʻz sarlavhada aynan takrorlansa, ehtiyot boʻling: toʻgʻri sarlavha koʻpincha boshqa soʻzlar bilan ifodalanadi."
  ],
  ph: [["ana fikir", "asosiy fikr"], ["yardımcı fikir", "yordamchi fikr"], ["paragraf", "xatboshi"], ["başlık", "sarlavha"], ["özetlemek", "qisqacha bayon qilmoq"], ["genel olarak", "umuman olganda"]],
  pack: "ex-egitim",
  steps: [
    { k: "set", d: "«Dijital çağda kitap okumak» matni. Har bir xatboshiga sarlavha tanlang (ikkitasi ortiqcha).",
      o: ["A) Ekranın yorduğu gözler", "B) Basılı kitabın geri dönüşü", "C) Okuma alışkanlığı nasıl kazanılır?", "D) Her yerde taşınabilen kütüphane", "E) Kitap fiyatlarındaki artış", "F) Dikkatimizi çalan bildirimler"],
      tx: "I. Bir e-kitap okuyucusuna yüzlerce kitap sığıyor. Yolculuğa çıkarken ağır bir çanta taşımak yerine cebinizdeki cihazla istediğiniz kitabı açabiliyorsunuz. Bu kolaylık, özellikle sık seyahat edenler için büyük bir avantaj.\n\nII. Ancak uzun süre ekrana bakmak gözler için yorucu olabiliyor. Göz doktorları, dijital ekranlarda okuyan kişilerin daha az göz kırptığını ve bu yüzden gözlerinin kuruduğunu belirtiyor.\n\nIII. Telefonda kitap okurken bir mesaj ya da haber bildirimi geldiğinde okumayı yarıda bırakmak çok kolay. Araştırmacılar, sürekli bölünen okumanın metni anlamayı zorlaştırdığını söylüyor.\n\nIV. İlginç olan şu ki son yıllarda gençler arasında kâğıt kitaplara ilgi yeniden artıyor. Pek çok genç, sayfaları çevirmenin ve kitabın kokusunun okumayı daha keyifli hâle getirdiğini düşünüyor.",
      qs: [
        { q: "I. paragraf", a: 3, e: "Yuzlab kitob bitta qurilmada, safarda qulay — D." },
        { q: "II. paragraf", a: 0, e: "Ekran koʻzni charchatadi — A." },
        { q: "III. paragraf", a: 5, e: "Bildirishnomalar oʻqishni boʻladi — F." },
        { q: "IV. paragraf", a: 1, e: "Yoshlar orasida qogʻoz kitobga qiziqish qaytmoqda — B. C va E ortiqcha." }
      ] }
  ] },
{ id: "r4", s: "r", part: "4-qism", lv: "B2", uz: "Doğru / Yanlış / Verilmemiş", tr: "Doğru – Yanlış – Verilmemiş",
  how: [
    "Uzun matn va gaplar beriladi. «Doğru» — matnda xuddi shunday aytilgan; «Yanlış» — matn buning aksini aytadi; «Verilmemiş» — matnda bu haqida maʼlumot yoʻq.",
    "Eng qiyini — «Yanlış» va «Verilmemiş» farqi. Matnda bunga qarshi dalil topsangiz — Yanlış; umuman gap boʻlmasa — Verilmemiş.",
    "Oʻzingizning bilimingizni qoʻshmang: «menimcha, toʻgʻri» yetarli emas, matnda yozilgan boʻlishi kerak.",
    "«Her zaman», «hiçbir zaman», «sadece», «en çok» kabi kuchli soʻzlarga eʼtibor bering — ular koʻpincha gapni Yanlış qiladi."
  ],
  ph: [["metne göre", "matnga koʻra"], ["belirtilmek", "koʻrsatilmoq, taʼkidlanmoq"], ["bilgi verilmemiş", "maʼlumot berilmagan"], ["aksine", "aksincha"], ["iddia edilmek", "daʼvo qilinmoq"], ["kesin olarak", "aniq qilib"]],
  pack: "ex-saglik",
  steps: [
    { k: "set", d: "«Şehirde bisiklet» matnini oʻqing. Har bir gap uchun javob tanlang.", o: ["Doğru", "Yanlış", "Verilmemiş"],
      tx: "Avrupa'nın pek çok şehrinde bisiklet artık bir spor aracı olmaktan çıkıp günlük ulaşımın bir parçası hâline geldi. Örneğin Kopenhag'da çalışanların neredeyse yarısı işe bisikletle gidiyor. Belediye, son yirmi yılda şehrin her yerine güvenli bisiklet yolları yaptı ve kavşaklarda bisikletliler için ayrı trafik ışıkları kurdu.\n\nUzmanlara göre bisikletin faydası sadece sağlıkla sınırlı değil. Düzenli bisiklet kullanan kişiler hem daha az stres yaşıyor hem de ulaşıma daha az para harcıyor. Şehir açısından bakıldığında ise trafik sıkışıklığı ve hava kirliliği azalıyor.\n\nYine de bisikletin her şehirde kolayca yaygınlaşması beklenmemeli. Yokuşlu sokaklar, sert kışlar ve dar yollar insanları bisikletten uzaklaştırabiliyor. Bu yüzden bazı şehirler elektrikli bisiklet kiralama sistemleri kuruyor. Bu bisikletler yokuşları kolaylaştırdığı için özellikle yaşlılar arasında ilgi görüyor.",
      qs: [
        { q: "Kopenhag'da çalışanların yarısına yakını işe bisikletle gidiyor.", a: 0, e: "«neredeyse yarısı işe bisikletle gidiyor»." },
        { q: "Kopenhag'da bisiklet yolları son beş yılda yapıldı.", a: 1, e: "Matnda — «son yirmi yılda»." },
        { q: "Bisiklet kullananlar ulaşıma daha çok para harcıyor.", a: 1, e: "Aksincha — «daha az para harcıyor»." },
        { q: "Kopenhag'da bisiklet kiralamak ücretsizdir.", a: 2, e: "Kopengagendagi ijara narxi haqida maʼlumot yoʻq — Verilmemiş." },
        { q: "Hava koşulları bisiklet kullanımını etkileyebilir.", a: 0, e: "«sert kışlar… insanları bisikletten uzaklaştırabiliyor»." },
        { q: "Elektrikli bisikletler en çok öğrenciler arasında popüler.", a: 1, e: "Matnda — «özellikle yaşlılar arasında ilgi görüyor»." }
      ] }
  ] },
{ id: "r5", s: "r", part: "5-qism", lv: "C1", uz: "Matn va xatboshilar — qayerda aytilgan?", tr: "Paragraf eşleştirme",
  how: [
    "Uzun, akademik uslubdagi matn A–E xatboshilarga boʻlingan. Savollar: «Bu fikr qaysi xatboshida?» va matnning umumiy maʼnosi haqida.",
    "Avval har bir xatboshining asosiy fikrini 2–3 soʻz bilan chetga yozib chiqing — keyin savollarga tez javob topasiz.",
    "Savoldagi gap matnda boshqa soʻzlar bilan (parafraz) beriladi: «artış gösterdi» ↔ «yükseldi», «olumsuz etkiler» ↔ «zararlar».",
    "Umumiy savol (yazarın amacı, metnin başlığı) uchun birinchi va oxirgi xatboshiga qayting."
  ],
  ph: [["yazarın amacı", "muallifning maqsadi"], ["… vurgulanıyor", "… taʼkidlanyapti"], ["… ele alınıyor", "… koʻrib chiqilyapti"], ["örnek verilmek", "misol keltirilmoq"], ["karşılaştırma yapılmak", "taqqoslash qilinmoq"], ["öneride bulunmak", "taklif bildirmoq"]],
  pack: "ex-bilim",
  steps: [
    { k: "set", d: "«Yapay zekâ ve iş dünyası» matni. Har bir fikr qaysi xatboshida (A–E)?", o: ["A", "B", "C", "D", "E"],
      tx: "A. Yapay zekâ, son on yılda laboratuvarlardan çıkıp günlük hayatımıza girdi. Telefonlarımızdaki sesli asistanlar, çeviri uygulamaları ve bankaların müşteri hizmetleri bu teknolojiyi kullanıyor. Pek çok insan bu değişimi fark etmeden yapay zekâyla her gün etkileşim hâlinde.\n\nB. Bu hızlı yayılma, iş dünyasında ciddi kaygılara yol açıyor. Özellikle tekrar eden görevlerin yapıldığı muhasebe, veri girişi ve çağrı merkezi gibi alanlarda çalışanlar işlerini kaybetmekten korkuyor. Bazı raporlar, önümüzdeki yirmi yılda mesleklerin önemli bir bölümünün dönüşeceğini öngörüyor.\n\nC. Öte yandan tarih, teknolojinin yalnızca iş yok etmediğini, yeni meslekler de yarattığını gösteriyor. Sanayi devriminden sonra fabrikalarda, bilgisayarların yaygınlaşmasından sonra ise yazılım sektöründe milyonlarca yeni iş alanı doğdu. Bugün de veri analisti ve yapay zekâ eğitmeni gibi daha birkaç yıl önce adı bile duyulmamış meslekler ortaya çıkıyor.\n\nD. Uzmanlar, bu dönüşümde en büyük sorumluluğun eğitim sistemlerine düştüğünü vurguluyor. Okulların ezber yerine eleştirel düşünme, yaratıcılık ve iş birliği gibi makinelerin kolayca taklit edemediği becerileri öğretmesi gerekiyor.\n\nE. Sonuç olarak yapay zekâ ne bir kurtarıcı ne de bir düşmandır; onu nasıl kullanacağımız bizim elimizde. Değişimden korkmak yerine ona hazırlanan toplumlar, bu teknolojiden en çok kazanç sağlayanlar olacaktır.",
      qs: [
        { q: "Bazı mesleklerin yok olma riski taşıdığı belirtiliyor.", a: 1, e: "B — buxgalteriya, maʼlumot kiritish, chaqiruv markazi xodimlarining qoʻrquvi." },
        { q: "Geçmişten örnekler verilerek yeni işlerin doğduğu anlatılıyor.", a: 2, e: "C — sanoat inqilobi va kompyuterlar misoli." },
        { q: "Okulların neyi öğretmesi gerektiği tartışılıyor.", a: 3, e: "D — tanqidiy fikrlash, ijodkorlik, hamkorlik." },
        { q: "İnsanların bu teknolojiyi farkında olmadan kullandığı söyleniyor.", a: 0, e: "A — «fark etmeden… etkileşim hâlinde»." },
        { q: "Yazar, değişime hazırlanmanın önemini vurguluyor.", a: 4, e: "E — «Değişimden korkmak yerine ona hazırlanan toplumlar…»." },
        { q: "Metnin genel amacı nedir?", o: ["Yapay zekânın iş dünyasındaki tehlikelerini abartmak", "Yapay zekânın iş dünyasına etkisini dengeli biçimde ele almak", "Yapay zekâ ile ortaya çıkan yeni meslekleri tanıtmak"], a: 1, e: "Muallif xavotirlarni ham, imkoniyatlarni ham koʻrsatadi va muvozanatli xulosa qiladi." }
      ] }
  ] },
/* ---------------- Yozish (Yazma) ---------------- */
{ id: "w1", s: "w", part: "1.1-topshiriq", lv: "B1", uz: "Doʻstga norasmiy xat", tr: "Arkadaşa e-posta",
  how: [
    "Bitta vaziyat (masalan, mahalla parki, mehmonxona, kasalxona) haqida xat keladi. 1.1 da shu vaziyat haqida doʻst yoki qarindoshga norasmiy xat yozasiz: 45–60 soʻz.",
    "Tuzilma: murojaat («Merhaba Aren,» / «Sevgili Aren,») → xat uchun rahmat → his-tuygʻu va fikringiz → savol yoki taklif → xayrlashuv («Görüşmek üzere,» + ism).",
    "Topshiriqdagi har bir punktga javob bering — bitta punkt tushib qolsa, «Topshiriq» mezoni pasayadi.",
    "Soʻzlar sonini oshirib yubormang: 60 dan ancha koʻp yozish ham ball kamaytiradi. Rasmiy iboralar («Saygılarımla») bu yerda kerak emas."
  ],
  ph: [["Merhaba … , nasılsın?", "Salom …, qalaysan?"], ["E-postan için çok teşekkürler.", "Xating uchun katta rahmat."], ["Bu habere çok sevindim.", "Bu xabardan juda xursand boʻldim."], ["Bence en iyisi…", "Menimcha eng yaxshisi…"], ["Sen ne düşünüyorsun?", "Sen nima deb oʻylaysan?"], ["Görüşmek üzere, …", "Koʻrishguncha, …"]],
  pack: "ex-mektup",
  steps: [
    { k: "set", quz: 1, d: "Norasmiy xatga qaysi ibora mos? Tanlang.", qs: [
      { q: "Xatning boshi (doʻstga):", o: ["Sayın Aren Bey,", "Merhaba Aren,", "İlgili makama,"], a: 1, e: "Doʻstga — «Merhaba Aren,» yoki «Sevgili Aren,». Qolganlari rasmiy." },
      { q: "Xatning oxiri (doʻstga):", o: ["Saygılarımla,", "Bilgilerinize arz ederim.", "Görüşmek üzere, Dilnoza"], a: 2, e: "«Görüşmek üzere» — norasmiy. «Saygılarımla» — rasmiy xatda." },
      { q: "Fikr soʻrash:", o: ["Sen ne düşünüyorsun?", "Görüşlerinizi arz ederim.", "Gereğini rica ederim."], a: 0, e: "Doʻstga «sen» bilan oddiy savol." }
    ] },
    { k: "write", d: "Topshiriq. Qoʻshningiz Kerem sizga xat yozdi: mahallangizdagi kutubxona taʼmirlanadi va bir oy yopiq boʻladi. Unga javob yozing: bu xabar haqida nima his qilyapsiz, shu oy davomida qayerda dars qilishni rejalashtiryapsiz va unga nima taklif qilasiz? (45–60 soʻz)",
      tr: "Komşunuz Kerem'e cevap yazınız: Kütüphane bir ay kapalı olacak. Ne hissediyorsunuz, bu süre içinde nerede ders çalışmayı planlıyorsunuz ve ona ne öneriyorsunuz?",
      min: 45, max: 60, lv: "A2",
      need: [["Murojaat (Merhaba / Sevgili)", "merhaba|sevgili|selam"], ["His-tuygʻu (üzüldüm, sevindim…)", "üzül|sevin|şaşır|kızdı|mutlu|üzgün"], ["Reja (planlıyorum, -eceğim)", "planlı|eceğim|acağım|düşünüyorum"], ["Taklif (-elim, öneriyorum)", "elim|alım|öneri|ister misin|ne dersin"], ["Xayrlashuv", "görüşmek|sevgiler|kendine iyi bak|hoşça kal"]],
      m: "Merhaba Kerem,\n\nE-postan için teşekkürler. Kütüphanenin kapanacağını duyunca biraz üzüldüm, çünkü her gün orada ders çalışıyorum. Ama yenilenmesi de iyi olacak. Bu ay şehir merkezindeki sessiz bir kafede çalışmayı planlıyorum, orada internet de var. İstersen birlikte gidelim, hem birbirimize yardım ederiz hem de sınava beraber hazırlanırız. Ne dersin?\n\nGörüşmek üzere,\nDilnoza" }
  ] },
{ id: "w2", s: "w", part: "1.2-topshiriq", lv: "B1", uz: "Rasmiy xat (shikoyat va taklif)", tr: "Resmî mektup",
  how: [
    "Xuddi shu vaziyat haqida endi muassasaga (mahalla raisi, mehmonxona, shifoxona, kompaniya) rasmiy xat yozasiz: 120–150 soʻz.",
    "Tuzilma: «Sayın …,» → maqsad («… hakkında yazıyorum») → muammo va misollar → takliflar («Öncelikle…, ayrıca…») → yakun («Konuyla ilgilenmenizi rica ederim.») → «Saygılarımla,» + ism.",
    "Uslub: «siz» shakli, toʻliq gaplar, his-tuygʻuni odobli ifodalash: «memnun kalmadım», «hayal kırıklığı yaşadım».",
    "Takliflarni aniq yozing: nimani, qanday oʻzgartirish kerak. Bogʻlovchilar (öncelikle, ayrıca, bunun yanı sıra, sonuç olarak) «Bogʻlanish» mezoniga ball beradi."
  ],
  ph: [["Sayın Yetkili,", "Hurmatli masʼul shaxs,"], ["… hakkında yazıyorum.", "… haqida yozyapman."], ["Maalesef … memnun kalmadım.", "Afsuski … dan mamnun boʻlmadim."], ["… önermek istiyorum.", "… taklif qilmoqchiman."], ["Konuyla ilgilenmenizi rica ederim.", "Masala bilan shugʻullanishingizni soʻrayman."], ["Saygılarımla,", "Hurmat bilan,"]],
  pack: "ex-mektup",
  steps: [
    { k: "set", quz: 1, d: "Rasmiy xat qismlarini toʻgʻri tanlang.", qs: [
      { q: "Rasmiy xatning boshi:", o: ["Selam millet,", "Sayın Yetkili,", "Canım dostum,"], a: 1, e: "«Sayın Yetkili» yoki «Sayın + muassasa nomi»." },
      { q: "Muammoni odobli aytish:", o: ["Otel berbattı, hayatımda böyle bir yer görmedim!", "Maalesef konaklamamdan memnun kalmadım.", "Bir daha asla ama asla bu otele gelmem."], a: 1, e: "Rasmiy xatda his-tuygʻu odobli ifodalanadi." },
      { q: "Taklif:", o: ["Bence personel sayısı artırılabilir.", "Personeliniz çok tembel ve ilgisiz.", "Ne yaparsanız yapın, umurumda değil."], a: 0, e: "Aniq va odobli taklif: «… artırılabilir»." },
      { q: "Xatning oxiri:", o: ["Görüşürüz!", "Hadi bay bay,", "Saygılarımla,"], a: 2, e: "Rasmiy xat — «Saygılarımla,»." }
    ] },
    { k: "write", d: "Topshiriq. «Yıldız» avtobus kompaniyasi bilan safaringiz yomon oʻtdi: avtobus 2 soat kechikdi, konditsioner ishlamadi va hech kim maʼlumot bermadi. Kompaniyaning mijozlar xizmatiga rasmiy xat yozing: hafsalangiz pir boʻlganini bildiring va xizmatni yaxshilash boʻyicha takliflar bering. (120–150 soʻz)",
      tr: "Yıldız Turizm müşteri hizmetlerine resmî bir mektup yazınız. Yolculuğunuzdaki sorunları anlatınız, hayal kırıklığınızı ifade ediniz ve hizmetin nasıl iyileştirilebileceğine dair önerilerde bulununuz.",
      min: 120, max: 150, lv: "B1",
      need: [["Rasmiy murojaat (Sayın …)", "sayın|değerli"], ["Muammo (gecikme, klima…)", "gecik|rötar|klima|bilgi veril"], ["His-tuygʻu (hayal kırıklığı, memnun kalmadım)", "hayal kırıklığı|memnun kalmad|üzül"], ["Taklif (öner…, -abilir)", "öner|ebilir|abilir|rica ed"], ["Bogʻlovchilar (öncelikle, ayrıca)", "öncelikle|ayrıca|bunun yanı sıra|ilk olarak"], ["Rasmiy yakun (Saygılarımla)", "saygılarımla|saygılarımı"]],
      m: "Sayın Yıldız Turizm Müşteri Hizmetleri,\n\nGeçen cuma günü Ankara'dan İzmir'e yaptığım yolculuk hakkında yazıyorum. Maalesef bu yolculuktan hiç memnun kalmadım. Öncelikle otobüs terminalden iki saat geç hareket etti ve bu gecikme hakkında yolculara hiçbir açıklama yapılmadı. Ayrıca yolculuk boyunca klima çalışmadı; özellikle yaşlı yolcular ve küçük çocuklar sıcaktan çok rahatsız oldu. Su ya da yiyecek ikramı da yapılmadı. Firmanızı yıllardır tercih eden ve arkadaşlarına da tavsiye eden bir müşteri olarak büyük bir hayal kırıklığı yaşadım.\n\nHizmetinizi iyileştirmek için birkaç önerim var. İlk olarak gecikmelerde yolculara kısa mesajla bilgi verilebilir. Bunun yanı sıra otobüslerin klimaları yolculuktan önce düzenli olarak kontrol edilmelidir. Son olarak personelin yolcularla daha ilgili olması ve şikâyetleri dikkatle dinlemesi gerekir. Bu değişiklikler yapılırsa yolcuların güveni yeniden kazanılabilir.\n\nKonuyla ilgilenmenizi rica eder, yanıtınızı beklerim.\n\nSaygılarımla,\nJasur Karimov" }
  ] },
{ id: "w3", s: "w", part: "2-topshiriq", lv: "B2", uz: "Forum posti — fikr inshosi", tr: "Görüş yazısı",
  how: [
    "Onlayn muhokamada bir savol beriladi («… mı yoksa … mı?»). Siz fikringizni dalillar bilan yozasiz: 180–200 soʻz.",
    "Tuzilma (4 xatboshi): kirish — mavzu va pozitsiyangiz; 1-tomon — dalil + misol; 2-tomon — qarshi fikr va unga javob; xulosa — fikringizni qisqacha takrorlang.",
    "Har bir dalilni misol bilan mustahkamlang («Örneğin…», «Kendi deneyimime göre…»). Umumiy gaplar ball bermaydi.",
    "Bogʻlovchilar va xilma-xil soʻzlar «Lugʻat» va «Bogʻlanish» mezonlarini koʻtaradi: bir yandan / öte yandan, buna rağmen, bu nedenle, sonuç olarak."
  ],
  ph: [["Bu konuda farklı görüşler var.", "Bu masalada turli fikrlar bor."], ["Bir yandan…, öte yandan…", "Bir tomondan…, boshqa tomondan…"], ["Bunun en önemli nedeni…", "Buning eng muhim sababi…"], ["Kendi deneyimime göre…", "Oʻz tajribamga koʻra…"], ["Buna rağmen…", "Shunga qaramay…"], ["Sonuç olarak, bence…", "Xulosa qilib aytganda, menimcha…"]],
  pack: "ex-tartisma",
  steps: [
    { k: "set", quz: 1, d: "Insho qismlariga mos bogʻlovchini tanlang.", qs: [
      { q: "Qarshi fikrni boshlash: «___ bazı insanlar uzaktan eğitimin daha verimli olduğunu düşünüyor.»", o: ["Öte yandan", "Sonuç olarak", "Örneğin"], a: 0, e: "«Öte yandan» — boshqa tomondan; qarshi fikrni boshlaydi." },
      { q: "Misol keltirish: «___ geçen yıl tüm derslerimi çevrim içi aldım.»", o: ["Kısacası", "Örneğin", "Buna rağmen"], a: 1, e: "«Örneğin» — masalan." },
      { q: "Xulosa: «___ bence en iyi yol iki yöntemi birleştirmektir.»", o: ["Bunun yanında", "Sonuç olarak", "Öte yandan"], a: 1, e: "«Sonuç olarak» — xulosa qilib aytganda." }
    ] },
    { k: "write", d: "Topshiriq. Talabalar forumidagi muhokama: «Üniversite eğitimi yüz yüze mi olmalı, yoksa çevrim içi mi?» Fikringizni dalillar va misollar bilan yozing. (180–200 soʻz)",
      tr: "Bir öğrenci forumunda şu soru tartışılıyor: «Üniversite eğitimi yüz yüze mi olmalı, yoksa çevrim içi mi?» Görüşünüzü gerekçeleriyle ve örneklerle yazınız.",
      min: 180, max: 200, lv: "B2",
      need: [["Mavzu (yüz yüze / çevrim içi)", "yüz yüze|çevrim içi|uzaktan|online"], ["Pozitsiya (bence, bana göre)", "bence|bana göre|kanaatimce|düşünüyorum"], ["Ikki tomon (bir yandan / öte yandan)", "bir yandan|öte yandan|buna karşın|ancak"], ["Misol (örneğin)", "örneğin|mesela|deneyim"], ["Xulosa (sonuç olarak)", "sonuç olarak|kısacası|özetle"]],
      m: "Son yıllarda üniversite eğitiminin nasıl olması gerektiği sıkça tartışılıyor. Bence en doğru yol yüz yüze eğitimdir, ancak çevrim içi derslerin de bazı avantajlarını kabul etmek gerekir.\n\nBir yandan yüz yüze eğitim öğrencilere gerçek bir öğrenme ortamı sunuyor. Öğrenciler hocalarına anında soru sorabiliyor, arkadaşlarıyla tartışarak birlikte öğreniyor. Örneğin laboratuvar dersleri ya da grup projeleri ekran başında aynı verimle yapılamaz. Ayrıca kampüs hayatı, gençlerin sosyal becerilerini geliştirmesine yardımcı olur. Kulüplerde yeni insanlarla tanışmak, birlikte etkinlik düzenlemek ve kütüphanede ders çalışmak da üniversite deneyiminin önemli bir parçasıdır.\n\nÖte yandan çevrim içi eğitimin önemli kolaylıkları var. Uzak şehirlerde yaşayan ya da çalışan öğrenciler zaman ve yol masrafından tasarruf ediyor. Kendi deneyimime göre kayıtlı dersleri tekrar izlemek konuyu anlamamı kolaylaştırdı. Buna rağmen evde dikkatimi toplamakta zorlandığım çok oldu; telefon, bildirimler ve ev işleri sık sık derslerimi böldü. Üstelik her öğrencinin evinde hızlı internet ve sessiz bir oda bulunmuyor.\n\nSonuç olarak, bence üniversite eğitiminin temeli yüz yüze olmalı; çevrim içi dersler ise özellikle kayıtlı dersler ve ödevler için ek bir destek olarak kullanılmalıdır. Böylece öğrenciler iki yöntemin de güçlü yanlarından yararlanabilir ve kendi ihtiyaçlarına uygun bir öğrenme düzeni kurabilir." }
  ] },
/* ---------------- Gapirish (Konuşma) ---------------- */
{ id: "s1", s: "s", part: "1.1-qism", lv: "B1", uz: "Oʻzingiz haqingizda", tr: "Kendinizden bahsedin",
  how: [
    "3 ta qisqa savol: yashash joyi, sevimli taom, musiqa, kitob, boʻsh vaqt… Har biriga 5 soniya tayyorlanish va 30 soniya gapirish.",
    "Formula: javob + sabab + misol. «İstanbul'da oturuyorum. Çünkü… Örneğin…» — 30 soniya shunda toʻladi.",
    "Bir soʻzli javob («Evet.», «Pilav.») ball bermaydi: imtihonchi hajm va bogʻlovchilarni baholaydi.",
    "Gapirmay qolsangiz, savolni oʻz soʻzlaringiz bilan qaytaring: «En sevdiğim yemek mi? Aslında birkaç tane var…»."
  ],
  ph: [["Aslında…", "Aslida…"], ["Çünkü…", "Chunki…"], ["Örneğin…", "Masalan…"], ["En çok … seviyorum.", "Eng koʻp … ni yaxshi koʻraman."], ["Bunun nedeni…", "Buning sababi…"], ["Bir de şunu söyleyeyim…", "Yana shuni aytay…"]],
  pack: "ex-tartisma",
  steps: [
    { k: "speak", d: "Har bir savolga 30 soniya gapiring: javob + sabab + misol.", qs: [
      { q: "Boş zamanlarınızda neler yaparsınız?", prep: 5, talk: 30, kw: "boş zaman|hafta sonu|kitap|spor|yürü|arkadaş|müzik|film|seviyorum", m: "Boş zamanlarımda genellikle kitap okurum ve yürüyüş yaparım. Çünkü yoğun bir haftadan sonra bu ikisi beni dinlendiriyor. Örneğin geçen hafta sonu arkadaşlarımla sahilde uzun bir yürüyüş yaptık. Akşamları da bazen film izlerim." },
      { q: "Yaşadığınız şehri tanıtır mısınız?", prep: 5, talk: 30, kw: "şehir|yaşıyorum|oturuyorum|tarihî|kalabalık|sakin|park|meşhur", m: "Ben Taşkent'te yaşıyorum. Taşkent büyük ve modern bir şehir ama tarihî yerleri de var. En sevdiğim yer şehir merkezindeki parklar, çünkü akşamları çok güzel oluyorlar. Yazın biraz sıcak olsa da insanları çok misafirperverdir." },
      { q: "En son hangi kitabı okudunuz?", prep: 5, talk: 30, kw: "kitap|okudum|roman|yazar|konu|beğendim|tavsiye", m: "En son bir Türk yazarın romanını okudum. Roman, köyden şehre göç eden bir ailenin hikâyesini anlatıyor. Çok beğendim, çünkü karakterler çok gerçekçiydi. Arkadaşlarıma da tavsiye ettim." }
    ] }
  ] },
{ id: "s2", s: "s", part: "1.2 va 2-qism", lv: "B2", uz: "Rasm va taqqoslash", tr: "Karşılaştırma ve resim",
  how: [
    "1.2 da ikki rasmni taqqoslaysiz, 2-qismda bitta rasm boʻyicha uchta savolga javob berasiz (tayyorlanish 1 daqiqa, gapirish 2 daqiqagacha).",
    "Rasmda nima borligini 2–3 gap bilan tasvirlang («Resimde … görüyorum. … gibi görünüyor.»), keyin oʻxshashlik va farqqa oʻting.",
    "Taqqoslash iboralari: «Her iki resimde de…», «Birinci resimde…, ikincisinde ise…», «… -den daha …».",
    "Rasm haqidagi savoldan oʻz hayotingizga oʻting: «Ben de benzer bir durum yaşadım…» — bu nutqni tabiiy va uzun qiladi."
  ],
  ph: [["Resimde … görüyorum.", "Rasmda … ni koʻryapman."], ["Her iki resimde de…", "Ikkala rasmda ham…"], ["Birinci resimde…, ikincisinde ise…", "Birinchi rasmda…, ikkinchisida esa…"], ["… gibi görünüyor.", "… ga oʻxshaydi."], ["… -den daha …", "… dan koʻra …roq"], ["Bence bunun nedeni…", "Menimcha buning sababi…"]],
  pack: "ex-egitim",
  steps: [
    { k: "set", d: "Taqqoslash uchun toʻgʻri iborani tanlang.", qs: [
      { q: "«___ insanlar yemek yiyor ama ortamlar çok farklı.»", o: ["Her iki resimde de", "Hiçbir resimde", "Sadece birinci resimde"], a: 0, e: "«Her iki resimde de» — ikkala rasmda ham." },
      { q: "«Birinci resimde aile evde yemek yiyor, ___ insanlar bir restoranda.»", o: ["ikincisinde ise", "çünkü ikincisinde", "örneğin üçüncüsünde"], a: 0, e: "«ikincisinde ise» — ikkinchisida esa." },
      { q: "«Ev yemekleri restoran yemeklerinden ___ sağlıklı.»", o: ["en", "daha", "çok çok"], a: 1, e: "Qiyoslash: «-den daha …»." }
    ] },
    { k: "speak", d: "Tasavvur qiling: birinchi rasmda talabalar sinfda oʻqituvchi bilan, ikkinchisida bir talaba uyda kompyuter oldida dars qilyapti. Savollarga javob bering.", qs: [
      { q: "İki resmi karşılaştırın: Ne görüyorsunuz?", prep: 30, talk: 60, kw: "resim|sınıf|öğretmen|bilgisayar|ev|her iki|ikincisinde|ise", m: "Her iki resimde de öğrenciler ders çalışıyor ama ortamlar çok farklı. Birinci resimde öğrenciler bir sınıfta, öğretmenlerini dinliyorlar. Sınıf kalabalık ve canlı görünüyor. İkincisinde ise bir öğrenci evde, bilgisayarının başında tek başına çalışıyor. Bence birinci resimdeki öğrenciler daha kolay soru sorabilir, ikinci resimdeki öğrenci ise daha rahat ama biraz yalnız görünüyor." },
      { q: "Çevrim içi derslerin dezavantajları nelerdir?", prep: 30, talk: 60, kw: "dezavantaj|dikkat|internet|ekran|yalnız|soru|zor|ancak", m: "Bence çevrim içi derslerin birkaç dezavantajı var. Öncelikle evde dikkati toplamak zor, çünkü telefon ve bildirimler sürekli dikkatimizi dağıtıyor. Ayrıca internet bağlantısı koptuğunda dersin önemli bir kısmını kaçırabiliyoruz. Bir de öğrenciler arkadaşlarıyla yüz yüze konuşamadığı için kendini yalnız hissedebiliyor." },
      { q: "Siz hangi eğitim türünü seçersiniz? Neden?", prep: 30, talk: 60, kw: "seçerim|tercih|yüz yüze|çevrim içi|çünkü|bence|örneğin", m: "Ben yüz yüze eğitimi tercih ederim. Çünkü öğretmenle göz göze konuşmak ve hemen soru sormak bana daha iyi öğrenme imkânı veriyor. Örneğin geçen yıl matematik derslerini çevrim içi aldım ve konuları anlamakta çok zorlandım. Yine de yetişkinler ve çalışanlar için çevrim içi dersler iyi bir seçenek olabilir." }
    ] }
  ] },
{ id: "s3", s: "s", part: "3-qism", lv: "C1", uz: "Munozara — ikki tomonni muhokama qilish", tr: "Münazara",
  how: [
    "Bahsli fikr va jadval beriladi: «Lehte» (yoqlab) va «Aleyhte» (qarshi) dalillar. 1 daqiqa tayyorlanasiz, 2 daqiqa gapirasiz.",
    "Reja: kirish (mavzu + bu bahsli ekanini ayting) → yoqlab 2 dalil → qarshi 2 dalil → oʻz fikringiz va sababi → xulosa.",
    "Jadvaldagi dalillarni oʻqib bermang — oʻz soʻzlaringiz bilan ayting va misol qoʻshing. Bu C1 darajasining belgisi.",
    "2 daqiqani toʻldirish uchun har bir dalilga «çünkü» va «örneğin» bilan bittadan gap qoʻshing."
  ],
  ph: [["Bu, toplumda çok tartışılan bir konu.", "Bu — jamiyatda koʻp muhokama qilinadigan mavzu."], ["Bu görüşü savunanlar…", "Bu fikr tarafdorlari…"], ["Karşı görüştekiler ise…", "Qarshi fikrdagilar esa…"], ["Her iki tarafın da haklı olduğu noktalar var.", "Ikkala tomonning ham haq joylari bor."], ["Bana sorarsanız…", "Mendan soʻrasangiz…"], ["Sonuç olarak…", "Xulosa qilib aytganda…"]],
  pack: "ex-tartisma",
  steps: [
    { k: "speak", d: "Fikrni ikki tomondan muhokama qiling va oʻz qarashingizni ayting (2 daqiqa).", qs: [
      { q: "«Şehir merkezlerine özel araçlarla girmek yasaklanmalı mı?»", prep: 60, talk: 120,
        pro: ["Hava kirliliği ve gürültü azalır.", "Toplu taşıma ve bisiklet kullanımı artar.", "Yayalar için daha güvenli bir şehir olur."],
        con: ["Yaşlılar ve engelliler için ulaşım zorlaşır.", "Merkezdeki dükkânlar müşteri kaybedebilir.", "Toplu taşıma her şehirde yeterli değil."],
        kw: "araç|araba|şehir merkezi|yasak|kirlilik|toplu taşıma|bisiklet|yaya|dükkân|bir yandan|öte yandan|sonuç olarak",
        m: "Şehir merkezlerine özel araçların girmesinin yasaklanması, son yıllarda çok tartışılan bir konu. Bu görüşü savunanlar öncelikle çevreyi düşünüyor. Araç sayısı azalınca hava kirliliği ve gürültü de azalır; örneğin bazı Avrupa şehirlerinde bu uygulamadan sonra hava kalitesi belirgin şekilde iyileşti. Ayrıca insanlar toplu taşıma ve bisiklete yönelir, sokaklar yayalar için daha güvenli olur.\n\nKarşı görüştekiler ise haklı endişeler dile getiriyor. Yaşlılar ve engelli kişiler için merkeze ulaşmak zorlaşabilir. Bunun yanı sıra merkezdeki küçük dükkânlar müşteri kaybedebilir. Üstelik her şehirde toplu taşıma bu yükü kaldıracak kadar gelişmiş değil.\n\nBana sorarsanız tam bir yasak yerine aşamalı bir çözüm daha doğru olur. Önce toplu taşıma güçlendirilmeli, yaşlılar ve engelliler için özel izinler verilmeli, sonra yasak adım adım uygulanmalı. Sonuç olarak amaç insanları cezalandırmak değil, şehri daha yaşanabilir hâle getirmek olmalıdır." }
    ] }
  ] }
] };
