// 7. Bilet — «Geleceğin meslekleri» (2026-12-08). Our own ticket on the frame of b1–b4; tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b7", tr: "7. Bilet", uz: "7-bilet · Zamonaviy kasblar",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savollarni tinglang (har biri ikki marta). Har bir savolga mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Ofisimiz şehrin merkezinde, metroya çok yakın.", "Her gün yeni bir şey öğrenmek beni çok mutlu ediyor.", "Geçen ay işe başladım, hâlâ alışmaya çalışıyorum."], 1,
            "Savol: «Yeni işinde en çok neyi seviyorsun?» (yangi ishingda nimani koʻproq yoqtirasan?) — har kuni yangi narsa oʻrganish: B.", { audio: ask("Ayşe", "f", "Yeni işinde en çok neyi seviyorsun?") }),
          Q(Q1, ["Trafikte kaybettiğim iki saati kendime ayırabiliyorum.", "Evimiz iki katlı ve bahçesi oldukça geniş.", "Haftada iki gün ofise, üç gün evden çalışıyorum."], 0,
            "Savol: «Neden evden çalışmayı tercih ediyorsun?» (nega uydan ishlashni afzal koʻrasan?) — sabab: tirbandlikda yoʻqotadigan ikki soat oʻzimga qoladi: A.", { audio: ask("Can", "m", "Neden evden çalışmayı tercih ediyorsun?") }),
          Q(Q1, ["Mülakat yarın sabah onda, biraz heyecanlıyım.", "Mülakata yeni aldığım takım elbisemle gittim.", "Sorular zordu ama kendimi iyi ifade ettim."], 2,
            "Savol: «Mülakat nasıl geçti?» (ish suhbati qanday oʻtdi?) — oʻtgan zamondagi baho: C. A kelajak haqida.", { audio: ask("Oya", "f", "Mülakat nasıl geçti?") }),
          Q(Q1, ["Daha önce bir bankada çalışıyordum, orayı özlemiyorum.", "İşlerim tıkırında; artık düzenli müşterilerim var.", "Serbest çalışanlar vergi ödemek zorunda."], 1,
            "Savol: «Serbest çalışmaya başladığından beri işlerin nasıl gidiyor?» — «işlerim tıkırında» — ishlarim joyida, yaxshi ketyapti: B.", { audio: ask("Cem", "m", "Serbest çalışmaya başladığından beri işlerin nasıl gidiyor?") }),
          Q(Q1, ["Veri analizi alanında iş bulmamı sağladı.", "Program altı ay sürdü, hafta sonları ders vardı.", "Programın ücreti biraz yüksekti ama taksit yaptılar."], 0,
            "Savol: «Bu sertifika programı sana ne kazandırdı?» (bu dastur senga nima berdi?) — natija: maʼlumotlar tahlili sohasida ish topdim: A.", { audio: ask("Ece", "f", "Bu sertifika programı sana ne kazandırdı?") }),
          Q(Q1, ["Kararımı verdikten sonra kendimi çok rahat hissettim.", "Üniversitede iki yıl işletme okudum, sonra bıraktım.", "Birkaç farklı alanda staj yaptıktan sonra karar verdim."], 2,
            "Savol: «Hangi mesleği seçeceğine nasıl karar verdin?» (qaysi kasbni tanlashga qanday qaror qilding?) — usul: bir necha sohada amaliyot oʻtib: C.", { audio: ask("Tolga", "m", "Hangi mesleği seçeceğine nasıl karar verdin?") }),
          Q(Q1, ["Zamlar şirketimizde yılda yalnızca bir kez yapılıyor.", "Yıl sonundaki performans değerlendirmesini beklememi söyledi.", "Yöneticim bu hafta yeni ve büyük bir proje başlattı."], 1,
            "Savol: «Yöneticin zam talebine ne cevap verdi?» (rahbaring maosh oshirish soʻroviga nima dedi?) — yil oxiridagi baholashni kutishimni aytdi: B.", { audio: ask("Gül", "f", "Yöneticin zam talebine ne cevap verdi?") }),
          Q(Q1, ["İş yerim evime çok yakın, yürüyerek gidiyorum.", "İşimi her zaman çok sevdim, orayı özleyeceğim.", "Bana daha iyi bir teklif geldi; kaçırmak istemedim."], 2,
            "Savol: «İşten ayrılmak için neden bu kadar acele ettin?» (ishdan ketishga nega shoshilding?) — yaxshiroq taklif kelgan, uni boy bermoqchi emasman: C.", { audio: ask("Kaan", "m", "İşten ayrılmak için neden bu kadar acele ettin?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B1", o: DY,
        d: "Masofadan ishlash haqidagi tadqiqot yangiligini tinglang. Har bir gap eshitganingizga koʻra toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Spiker: "f" }, [
          L("Spiker", "Bir insan kaynakları şirketinin yaptığı yeni bir araştırma, uzaktan çalışmanın çalışanlar üzerindeki etkilerini ortaya koydu."),
          L("Spiker", "Araştırmaya farklı sektörlerden üç bin çalışan katıldı."),
          L("Spiker", "Katılımcıların yüzde altmışı, haftanın bir bölümünü evde, bir bölümünü ofiste geçirdiği karma modeli en ideal çalışma biçimi olarak gördü. Tamamen evden çalışmak isteyenlerin oranı ise yüzde yirmi beşte kaldı."),
          L("Spiker", "Uzaktan çalışanlar en büyük avantaj olarak yola harcanan zamanın ortadan kalkmasını gösterdi."),
          L("Spiker", "Ancak her iki çalışandan biri, evden çalışırken iş ile özel hayat arasındaki sınırın bulanıklaştığını ve akşam saatlerinde de iş e-postalarına cevap verdiğini söyledi."),
          L("Spiker", "Araştırmaya göre genç çalışanlar, mesleki gelişim açısından ofis ortamını daha faydalı buluyor; çünkü deneyimli meslektaşlarını izleyerek öğrenebiliyorlar."),
          L("Spiker", "Yöneticilerin büyük çoğunluğu ise uzaktan çalışmanın verimliliği düşürmediğini, hatta bazı ekiplerde artırdığını belirtti."),
          L("Spiker", "Araştırmacılar şirketlere, çalışanların mesai sonrasında iş iletişiminden uzak kalma hakkını güvence altına almalarını öneriyor.")
        ]),
        qs: [
          S("Araştırmaya farklı sektörlerden binlerce çalışan katılmıştır.", 0, "Doğru: «farklı sektörlerden üç bin çalışan katıldı»."),
          S("Katılımcıların çoğunluğu karma çalışma modelini en ideal model olarak görmektedir.", 0, "Doğru: 60 foiz aralash modelni afzal koʻradi."),
          S("Tamamen evden çalışmak isteyenler katılımcıların yarısından fazladır.", 1, "Yanlış: ularning ulushi atigi 25 foiz."),
          S("Uzaktan çalışanların yarısı akşamları da iş e-postalarına cevap verdiğini söylemiştir.", 0, "Doğru: «her iki çalışandan biri… akşam saatlerinde de iş e-postalarına cevap verdiğini söyledi»."),
          S("Genç çalışanlar ofis ortamını mesleki gelişimleri için daha yararlı bulmaktadır.", 0, "Doğru: tajribali hamkasblarini kuzatib oʻrganishadi."),
          S("Yöneticilerin çoğuna göre uzaktan çalışma verimliliği belirgin biçimde azaltmıştır.", 1, "Yanlış: rahbarlar samaradorlik pasaymaganini, hatto oshganini aytgan.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Kasbini oʻzgartirgan toʻrt kishining hikoyasini tinglang. Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkita sarlavha ortiqcha.",
        o: ["Hobiyi mesleğe dönüştürmek", "Yaşın yeni bir başlangıca engel olmaması", "Teknolojinin bir mesleği ortadan kaldırması", "Yüksek maaştan çok anlamlı bir iş", "Yurt dışında çalışmanın zorlukları", "Mesleki hayatta mentorluğun rolü"],
        audio: A({ Selma: "f", Burak: "m", Leyla: "f", Emre: "m" }, [
          L("Selma", "Kırk beş yaşında, yirmi yıllık muhasebecilik kariyerimi bırakıp yazılım öğrenmeye karar verdim. Çevremdeki herkes bu yaşta sıfırdan başlamanın çılgınlık olduğunu söyledi. Kursta sınıfın en yaşlısıydım, ama aynı zamanda en disiplinlisiydim. Bir yıl sonra bir finans şirketinde yazılımcı olarak işe başladım. Eski muhasebe bilgim de şimdi büyük bir avantaj oldu."),
          L("Burak", "Çocukluğumdan beri fotoğraf çekmeyi severdim, ama bunu hep bir uğraş olarak gördüm. Bankadaki işimden arta kalan zamanlarda düğün ve doğum günü fotoğrafları çekmeye başladım. Talep o kadar arttı ki hafta sonları yetmez oldu. Sonunda bankadan istifa edip kendi stüdyomu açtım. Kazancım ilk yıl azaldı, ama artık sevdiğim şeyi yaparak para kazanıyorum."),
          L("Leyla", "Büyük bir reklam ajansında çok iyi bir maaşla çalışıyordum. Ama her sabah işe giderken içimde bir boşluk vardı; ürettiğim şeylerin kimsenin hayatına dokunmadığını düşünüyordum. Şimdi bir dernekte engelli çocuklara yönelik projelerin iletişimini yönetiyorum. Maaşım neredeyse yarı yarıya düştü, ama akşamları eve döndüğümde kendimi çok daha huzurlu hissediyorum."),
          L("Emre", "On beş yıl boyunca bir matbaada dizgici olarak çalıştım. Dijital baskı makineleri ve tasarım programları yaygınlaşınca işimizin büyük kısmı ortadan kalktı. Matbaamız önce küçüldü, sonra kapandı. Bir süre ne yapacağımı bilemedim. Sonunda belediyenin açtığı grafik tasarım kursuna katıldım ve şimdi bir tasarım bürosunda çalışıyorum.")
        ]),
        qs: [
          S("1. konuşmacı (Selma)", 1, "Selma 45 yoshida noldan dasturlashni oʻrgangan, hamma «aqldan ozganlik» degan: B — yosh yangi boshlanishga toʻsiq emas."),
          S("2. konuşmacı (Burak)", 0, "Burak bolalikdan yoqtirgan fotosuratini oʻz studiyasiga aylantirgan: A — sevimli mashgʻulotni kasbga aylantirish."),
          S("3. konuşmacı (Leyla)", 3, "Leyla yuqori maoshli ishni tashlab, nogiron bolalar loyihalarida ishlaydi, maoshi yarmiga tushgan, lekin xotirjam: D."),
          S("4. konuşmacı (Emre)", 2, "Emre bosmaxonada ishlagan, raqamli bosma va dasturlar uning ishini yoʻq qilgan: C. Ortiqcha: E va F.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Umumiy ish maydoni (kovorking) boʻylab sayohatni tinglang. Krokida har bir joy qaysi harf bilan belgilanganini tanlang (A–H). Uchta harf ortiqcha.",
        map: {
          w: 370, h: 200,
          gate: { t: "Giriş", x: 20, y: 182, w: 60, h: 16 },
          paths: [[50, 182, 50, 110], [50, 110, 345, 110], [250, 110, 250, 18]],
          named: [{ t: "Resepsiyon", x: 70, y: 124, w: 70, h: 26, fs: 8 }],
          boxes: [
            { l: "A", x: 10, y: 20, w: 84, h: 74 }, { l: "B", x: 104, y: 20, w: 88, h: 74 },
            { l: "C", x: 270, y: 20, w: 90, h: 38 }, { l: "D", x: 270, y: 64, w: 90, h: 34 },
            { l: "E", x: 200, y: 20, w: 40, h: 74 }, { l: "F", x: 160, y: 124, w: 80, h: 56 },
            { l: "G", x: 256, y: 124, w: 46, h: 56 }, { l: "H", x: 310, y: 124, w: 52, h: 56 }
          ],
          img: { src: "img/mock/b7-kroki.jpg", w: 1000, h: 562, alt: "Kroki: Giriş, Kısa Koridor, Ana Koridor, Yan Koridor, Resepsiyon; A–H harfli odalar" }
        },
        audio: A({ "Selin Hanım": "f" }, [
          L("Selin Hanım", "Ortak çalışma alanımıza hoş geldiniz! Şimdi girişteyiz; önümüzdeki kısa koridordan yürüyerek ana koridora çıkacağız."),
          L("Selin Hanım", "Ana koridora çıktığınızda tam karşınızdaki oda mutfak. Çay ve kahve herkese ücretsiz."),
          L("Selin Hanım", "Ana koridorda sağa dönüp ilerlediğinizde sağınızda önce resepsiyonu göreceksiniz. Resepsiyonu geçtikten sonra sağ tarafınızdaki ilk oda sessiz çalışma odası; orada telefonla konuşmak yasak."),
          L("Selin Hanım", "Yine sağa dönüp ilerlerken, mutfaktan sonra solunuza düşen büyük oda toplantı odamız. Rezervasyonu uygulamadan yapabilirsiniz."),
          L("Selin Hanım", "Ana koridordaki kavşakta sola, yani yukarı doğru giden koridora girerseniz, sağınızdaki ikinci oda podcast stüdyosu."),
          L("Selin Hanım", "Son olarak telefon kabinleri, ana koridorun en sonunda, sağ tarafta. Özel bir görüşme yapmanız gerekirse orayı kullanabilirsiniz.")
        ]),
        qs: [
          S("Mutfak", 0, "Kirish yoʻlagidan asosiy yoʻlakka chiqqanda «tam karşınızdaki oda» — roppa-rosa qarshingizda: A."),
          S("Sessiz çalışma odası", 5, "Asosiy yoʻlakda oʻngga, resepsiyondan keyin oʻng tomondagi birinchi xona: F."),
          S("Toplantı odası", 1, "Oʻngga yurganda oshxonadan keyin chap tomondagi katta xona: B."),
          S("Podcast stüdyosu", 2, "Chorrahada chapga (yuqoriga) — oʻng tomondagi ikkinchi xona (birinchisi D): C."),
          S("Telefon kabinleri", 7, "Asosiy yoʻlakning eng oxirida, oʻng tomonda: H. Ortiqcha: D, E, G.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Uchta suhbatni tinglang (har biri ikki marta). Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Jasur Bey bir şirkette çalışmak istemesinin nedeni olarak ne söylüyor?",
            ["Serbest çalışırken yeterli ve düzenli para kazanamaması", "Bir ekipte çalışıp deneyimli meslektaşlardan öğrenmek istemesi", "Serbest çalışırken yeni müşteri bulmakta çok zorlanması"], 1,
            "«Büyük projelerde bir ekibin parçası olmayı ve deneyimli meslektaşlardan öğrenmeyi özledim»: B.",
            { h: "1-suhbat · Ish suhbati", audio: A({ "Zehra Hanım": "f", Jasur: "m" }, [
              L("Zehra Hanım", "Jasur Bey, özgeçmişinizde iki yıl boyunca serbest çalıştığınızı görüyorum. Neden şimdi bir şirkette çalışmak istiyorsunuz?"),
              L("Jasur", "Serbest çalışırken çok şey öğrendim, ama hep tek başımaydım. Büyük projelerde bir ekibin parçası olmayı ve deneyimli meslektaşlardan öğrenmeyi özledim."),
              L("Zehra Hanım", "Anlıyorum. Bu pozisyonda zaman zaman yoğun teslim tarihleriyle çalışmak gerekiyor. Baskı altında nasıl çalışırsınız?"),
              L("Jasur", "Açıkçası teslim tarihleri beni strese sokmuyor; serbest çalışırken aynı anda üç müşterinin işini yetiştirdiğim oldu. Önemli olan, işi küçük parçalara bölüp her gün takip etmek."),
              L("Zehra Hanım", "Son olarak, maaş beklentiniz nedir?"),
              L("Jasur", "Rakamdan önce şirketin eğitim imkânlarını öğrenmek isterim; benim için gelişim fırsatları en az maaş kadar önemli.")
            ]) }),
          Q("Maaş sorusuna verdiği cevaptan Jasur Bey hakkında ne anlaşılmaktadır?",
            ["Yalnızca yüksek maaşla ilgilendiği", "Maaş ve çalışma saatleri konusunda hiçbir beklentisi olmadığı", "Gelişim fırsatlarına en az maaş kadar önem verdiği"], 2,
            "«Gelişim fırsatları en az maaş kadar önemli»: C. B notoʻgʻri — maoshni rad etmaydi, avval taʼlim imkoniyatlarini soʻraydi."),
          Q("Defne’nin kafasının karışık olmasının nedeni nedir?",
            ["Ailesinin beklentisiyle kendi ilgisinin farklı olması", "Sınav sonuçlarının beklediğinden çok daha düşük gelmesi", "Hangi şehirde okuyacağına karar verememesi"], 0,
            "Oilasi muhandis boʻlishini istaydi, Defne esa rasm chizishni yaxshi koʻradi: A.",
            { h: "2-suhbat · Kasb tanlash", audio: A({ Zeynep: "f", Defne: "f" }, [
              L("Zeynep", "Defne, testinin sonuçlarına baktım. Sayısal derslerin çok iyi, ama ilgi anketinde en yüksek puanı sanata vermişsin."),
              L("Defne", "Evet, kafam bu yüzden karışık. Ailem mühendis olmamı istiyor, ben ise çizim yapmayı çok seviyorum."),
              L("Zeynep", "Bunlar birbirinin alternatifi olmak zorunda değil. Kullanıcı deneyimi tasarımı diye bir alan var; hem teknolojiyi hem de görsel tasarımı bir araya getiriyor. Bu alanda çalışanlar, uygulamaların ve internet sitelerinin kolay kullanılmasını sağlıyor."),
              L("Defne", "Hiç duymamıştım. Bu alanda iş bulmak zor mu?"),
              L("Zeynep", "Şu an en çok aranan mesleklerden biri. Ama sana önerim şu: karar vermeden önce yaz tatilinde bir yazılım şirketinde iki haftalık bir gözlem stajı yap. İşi yakından görmek, testlerden çok daha fazlasını anlatır."),
              L("Defne", "Harika bir fikir, hemen araştırmaya başlayacağım.")
            ]) }),
          Q("Danışmanın Defne’ye somut önerisi nedir?",
            ["Hiç beklemeden hemen mühendislik bölümüne kaydolmak", "Yaz tatilinde bir resim ve tasarım kursuna yazılmak", "Karar vermeden önce kısa bir gözlem stajı yapmak"], 2,
            "«Yaz tatilinde bir yazılım şirketinde iki haftalık bir gözlem stajı yap»: C."),
          Q("Rustam Bey’in market zinciri örneği neyi açıklamaktadır?",
            ["Veri biliminin şirketlere nasıl karar desteği sağladığını", "Büyük marketlerde kasiyer olarak çalışmanın zorluklarını", "Mevsimlik ürünlerin fiyatlarının neden arttığını"], 0,
            "Qaysi mahsulotlar birga sotilishini tahlil qilish → peshtaxta va zaxiralar rejalashtiriladi: A.",
            { h: "3-suhbat · Yangi kasblar", audio: A({ Sunucu: "f", Rustam: "m" }, [
              L("Sunucu", "Rustam Bey, veri bilimci olarak çalışıyorsunuz. Bu meslek on yıl önce neredeyse hiç bilinmiyordu. Tam olarak ne yapıyorsunuz?"),
              L("Rustam", "Kısaca, şirketlerin topladığı büyük veri yığınlarından anlamlı sonuçlar çıkarıyorum. Örneğin bir market zinciri için hangi ürünlerin hangi mevsimde birlikte satıldığını analiz ediyorum; böylece raf düzeni ve stoklar buna göre planlanıyor."),
              L("Sunucu", "Bu alanda çalışmak için mutlaka bilgisayar mühendisi olmak mı gerekiyor?"),
              L("Rustam", "Hayır. Ben aslında istatistik okudum. Ekibimizde ekonomistler, hatta bir psikolog bile var. Programlama elbette şart, ama en önemli beceri doğru soruyu sorabilmek."),
              L("Sunucu", "Gençlere ne tavsiye edersiniz?"),
              L("Rustam", "Teknik araçlar çok hızlı değişiyor; bugün öğrendiğiniz program beş yıl sonra kullanılmayabilir. Bu yüzden belirli bir araca değil, öğrenmeyi öğrenmeye yatırım yapsınlar.")
            ]) }),
          Q("Rustam Bey gençlere ne tavsiye etmektedir?",
            ["Belirli bir programlama aracında uzmanlaşmalarını", "Öğrenmeyi öğrenmeye yatırım yapmalarını", "Önce mutlaka istatistik okumalarını"], 1,
            "«Belirli bir araca değil, öğrenmeyi öğrenmeye yatırım yapsınlar»: B.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Texnologiya va bandlik haqidagi maʼruzani tinglang. Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Murat Bey": "m" }, [
          L("Murat Bey", "Bugünkü dersimizin konusu, teknolojik değişimin istihdam üzerindeki etkisi."),
          L("Murat Bey", "On dokuzuncu yüzyılın başında İngiltere’de bazı dokuma işçileri, işlerini ellerinden aldığını düşündükleri makineleri kırarak protesto etmişti. Benzer kaygılar bugün yapay zekâ için dile getiriliyor. Peki tarih bize ne söylüyor?"),
          L("Murat Bey", "İktisatçıların yaratıcı yıkım olarak adlandırdığı süreçte, yeni teknolojiler bazı meslekleri ortadan kaldırırken daha önce hiç var olmayan meslekleri de doğurur."),
          L("Murat Bey", "Örneğin otomobilin yaygınlaşmasıyla arabacılık mesleği neredeyse yok oldu; ama otomobil fabrikalarında, tamirhanelerde, yol yapımında ve turizmde milyonlarca yeni iş ortaya çıktı."),
          L("Murat Bey", "Ancak bu geçiş hiçbir zaman sancısız olmamıştır. İşini kaybeden kişi ile yeni yaratılan işi alan kişi çoğu zaman aynı insan değildir. Kırk yaşındaki bir dizgicinin bir gecede yazılımcıya dönüşmesini beklemek gerçekçi değildir; bu yüzden geçiş dönemlerinde gelir eşitsizliği genellikle artar."),
          L("Murat Bey", "Bugünkü dönüşümün öncekilerden önemli bir farkı var: önceki makineler ağırlıklı olarak kas gücünün yerini alırken, yapay zekâ ilk kez bilişsel görevleri de üstlenebiliyor."),
          L("Murat Bey", "Araştırmalar, tümüyle otomasyona açık mesleklerin sanıldığından az olduğunu, ancak hemen her meslekte bazı görevlerin otomasyona açık olduğunu gösteriyor."),
          L("Murat Bey", "Dolayısıyla meslekler tamamen yok olmaktan çok, içerik olarak dönüşecek. Bir radyoloğun işi ortadan kalkmayacak, ama görüntü taramaya ayırdığı zaman azalıp hastayla iletişime ayırdığı zaman artabilir."),
          L("Murat Bey", "Bu tablo, eğitim politikaları için açık bir mesaj içeriyor: tek seferlik bir mesleki eğitim yerine, yetişkinlerin hayatları boyunca yeniden beceri kazanabileceği esnek sistemler kurulmalı.")
        ]),
        qs: [
          Q("Konuşmacı dokuma işçilerinin makineleri kırması örneğini neden vermektedir?",
            ["Teknolojiye duyulan kaygının yeni olmadığını göstermek için", "Makinelerin kalitesinin düşük olduğunu kanıtlamak için", "İngiltere ekonomisinin çöktüğünü anlatmak için"], 0,
            "«Benzer kaygılar bugün yapay zekâ için dile getiriliyor» — xavotir yangi emas: A."),
          Q("«Yaratıcı yıkım» kavramı neyi ifade etmektedir?",
            ["Yeni teknolojilerin her dönemde yalnızca iş kaybına yol açmasını", "Teknolojinin bazı meslekleri yok ederken yenilerini doğurmasını", "Fabrikaların işçiler tarafından tahrip edilmesini"], 1,
            "«Bazı meslekleri ortadan kaldırırken daha önce hiç var olmayan meslekleri de doğurur»: B."),
          Q("Konuşmacıya göre geçiş dönemlerinde gelir eşitsizliğinin artmasının nedeni nedir?",
            ["Yeni ortaya çıkan işlerin maaşlarının çok düşük olması", "Devletlerin geçiş döneminde vergileri sürekli artırması", "İşini kaybedenlerin yeni işlere hemen uyum sağlayamaması"], 2,
            "Ishini yoʻqotgan va yangi ishni olgan odam koʻpincha bir kishi emas, 40 yoshli dizgichi bir kechada dasturchi boʻlmaydi: C."),
          Q("Bugünkü dönüşümü öncekilerden ayıran özellik nedir?",
            ["Makinelerin ilk kez fabrikalarda kullanılması", "Yapay zekânın bilişsel görevleri de üstlenebilmesi", "Teknolojinin yalnızca hizmet sektörünü etkilemesi"], 1,
            "Oldingi mashinalar jismoniy kuch oʻrnini olgan, sunʼiy intellekt «ilk kez bilişsel görevleri de» bajara oladi: B."),
          Q("Araştırmalara göre aşağıdakilerden hangisi doğrudur?",
            ["Tamamen otomatikleşen meslek azdır; ama çoğu meslekte bazı görevler otomatikleşir.", "Mesleklerin büyük çoğunluğu önümüzdeki on yılda tamamen ortadan kalkacaktır.", "Hiçbir meslekteki görevler otomasyondan ve yapay zekâdan etkilenmeyecektir."], 0,
            "«Tümüyle otomasyona açık mesleklerin sanıldığından az… hemen her meslekte bazı görevlerin otomasyona açık»: A."),
          Q("Konuşmacı eğitim politikalarına ilişkin ne önermektedir?",
            ["Mesleki eğitimin tamamen lise yıllarında bitirilip sonra hiç sürdürülmemesini", "Yapay zekâ derslerinin ilkokuldan itibaren bütün okullarda zorunlu olmasını", "Yetişkinlerin hayat boyu yeni beceri kazanabileceği esnek sistemler kurulmasını"], 2,
            "«Yetişkinlerin hayatları boyunca yeniden beceri kazanabileceği esnek sistemler kurulmalı»: C.")
        ]
      }
    ]
  },
  r: {
    min: 60,
    parts: [
      {
        t: "1-qism · Boʻsh joylar", k: "mc", lv: "B1",
        d: "Matnni oʻqing va boʻsh joylarni (1–6) pastdagi soʻzlar (A–H) bilan toʻldiring. Har bir soʻz bir marta ishlatiladi, ikkita soʻz ortiqcha.",
        title: "Evden Çalışmanın Altın Kuralları",
        text: "Son yıllarda milyonlarca insan, mutfak masasını bir anda bir (1) ___ dönüştürmek zorunda kaldı. Bugün uzaktan çalışma pek çok sektörde kalıcı hâle geldi; ancak evden verimli çalışmak sanıldığı kadar kolay değil.\n\nUzmanların ilk önerisi, evde yalnızca çalışmaya (2) ___ bir köşe oluşturmak. Yatakta dizüstü bilgisayarla çalışmak hem duruşumuzu bozuyor hem de beynimizin dinlenme ile çalışma alanlarını birbirinden ayırmasını zorlaştırıyor.\n\nİkinci kural, ofisteymiş gibi düzenli bir (3) ___ uymak. Sabah belirli bir saatte işe başlamak ve akşam bilgisayarı kapatmak, işin bütün güne yayılmasını önlüyor. Bazı çalışanlar, mesaiye başlamadan önce kısa bir yürüyüş yaparak «işe gitme» hissini (4) ___ çalışıyor.\n\nÜçüncü kural iletişimle ilgili. Ofiste bir arkadaşımızın masasına gidip sorabileceğimiz küçük bir soru, uzaktan çalışırken saatlerce (5) ___ bir yazışmaya dönüşebiliyor. Bu nedenle ekiplerin hangi konuda hangi kanalı kullanacağını önceden belirlemesi gerekiyor.\n\nSon olarak yalnızlık meselesini (6) ___ gerek. Haftada en az bir kez meslektaşlarla yüz yüze buluşmak ya da ortak çalışma alanlarında çalışmak, motivasyonu canlı tutmanın en etkili yollarından biri.",
        o: ["süren", "ofise", "kapalı", "unutmamak", "programa", "toplantıya", "yaratmaya", "ayrılmış"],
        qs: [
          S("1. boşluk", 1, "«Mutfak masasını bir ofise dönüştürmek» — oshxona stolini ofisga aylantirish (-e kelishigi)."),
          S("2. boşluk", 7, "«Yalnızca çalışmaya ayrılmış bir köşe» — faqat ishga ajratilgan burchak."),
          S("3. boşluk", 4, "«Düzenli bir programa uymak» — muntazam jadvalga rioya qilish: «uymak» -e kelishigini talab qiladi."),
          S("4. boşluk", 6, "«İşe gitme hissini yaratmaya çalışıyor» — ishga borish hissini yaratishga harakat qiladi."),
          S("5. boşluk", 0, "«Saatlerce süren bir yazışma» — soatlab davom etadigan yozishma."),
          S("6. boşluk", 3, "«Yalnızlık meselesini unutmamak gerek» — yolgʻizlik masalasini unutmaslik kerak. Ortiqcha: «kapalı», «toplantıya».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Vaziyatlarni (A–J) va eʼlonlarni (7–14) oʻqing. Har bir eʼlonga mos vaziyatni tanlang. Har biri bir marta ishlatiladi, ikkitasi ortiqcha.",
        o: [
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
        qs: [
          S("SOSYAL MEDYA UZMANI ARANIYOR — Genç ve dinamik ajansımız için içerik üretebilen, fotoğraf ve video düzenlemeyi bilen bir ekip arkadaşı arıyoruz. Tamamen uzaktan çalışma imkânı.", 3, "Ijtimoiy tarmoqlar, toʻliq masofadan — iqtidorini uydan qilinadigan ishga aylantirmoqchi boʻlgan odam: D."),
          S("YAZ STAJI PROGRAMI — Üniversite öğrencileri için mühendislik firmamızda sekiz haftalık ücretli staj. Başvurular nisan sonuna kadar.", 9, "Muhandislik firmasida yozgi amaliyot — mashinasozlik talabasi: J."),
          S("KARİYER DANIŞMANLIĞI — Hangi meslek size uygun? Kişilik ve ilgi testleriyle birlikte uzman danışmanlarla bire bir görüşme.", 8, "Qaysi kasb mos — kasb tanlashda qiynalayotgan bitiruvchi: I."),
          S("ELEKTRİKLİ ARAÇ TEKNİSYENLİĞİ KURSU — Otomotivin geleceğine hazır olun! Deneyimli oto tamircilerine özel altı aylık sertifika programı.", 6, "Tajribali avtomexaniklar uchun elektromobil kursi — benzinli mashina taʼmirlovchi usta: G."),
          S("ÖZGEÇMİŞ ATÖLYESİ — İş görüşmesinde kendinizi nasıl anlatırsınız? Özgeçmiş yazımı ve mülakat provası. Cumartesi, belediye gençlik merkezi.", 2, "Ish suhbatiga tayyorlov — ertaga birinchi suhbati boʻladigan odam: C."),
          S("SERBEST ÇALIŞANLAR BULUŞMASI — Tasarımcı, çevirmen, yazılımcı… Aylık buluşmamızda deneyimlerinizi paylaşın, yeni iş bağlantıları kurun.", 4, "Mustaqil ishlovchilar uchrashuvi — oʻzini yolgʻiz his qilayotgan tarjimon: E."),
          S("DANIŞMANLIK GÖNÜLLÜLERİ ARANIYOR — Mesleki deneyiminizi genç girişimcilerle paylaşın; haftada birkaç saatinizi ayırmanız yeterli.", 0, "Tajribani yosh tadbirkorlarga ulashish — tajribasini yoshlarga oʻtkazmoqchi boʻlgan nafaqadagi bankir: A."),
          S("YARI ZAMANLI KAFE ÇALIŞANI — Esnek çalışma saatleri, öğrencilere öncelik. Deneyim şartı yoktur.", 7, "Yarim stavka, moslashuvchan soatlar, talabalarga ustunlik — oʻqib turib pul topmoqchi boʻlgan talaba: H. Ortiqcha: B (kafe ochish — ruxsatnoma haqida) va F.")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Oltita xatboshini (I–VI) oʻqing va har biriga mos sarlavhani tanlang (A–H). Har bir sarlavha bir marta ishlatiladi, ikkitasi ortiqcha.",
        title: "Geleceğin İş Dünyası",
        o: ["Dört Günlük Çalışma Haftası Deneyleri", "Yeşil Ekonominin Yeni Meslekleri", "Ömür Boyu Tek Kariyer Döneminin Sonu", "Antik Roma’da Lonca Sistemi", "Platform Ekonomisi ve Güvencesiz Çalışma", "Yaşlanan Nüfus ve Bakım Meslekleri", "Dijital Göçebeler", "Ofis Mobilyasında Moda Akımları"],
        qs: [
          S("Dedelerimizin kuşağında bir insanın hayatı boyunca aynı kurumda, hatta aynı masada çalışması olağan bir durumdu. Bugünün gençleri ise meslek hayatları boyunca ortalama beş ila yedi kez iş, birkaç kez de meslek değiştirmeyi bekliyor. Bu değişim bir yandan özgürlük ve yeni deneyimler sunarken, öte yandan sürekli öğrenmeyi ve kendini yenilemeyi zorunlu kılıyor.", 2,
            "Bobolarimiz bir joyda ishlagan, bugungi yoshlar ish va kasbni bir necha bor oʻzgartiradi: C.", { h: "I. paragraf" }),
          S("Akıllı telefon uygulamaları aracılığıyla yemek taşıyan kuryeler ya da kısa süreli işler alan serbest çalışanlar, «platform ekonomisi» adı verilen yeni bir çalışma biçiminin parçası. Bu model esnek çalışma saatleri sunuyor; ancak çalışanların büyük kısmı sağlık sigortası, ücretli izin ve emeklilik gibi haklardan yoksun. Pek çok ülkede bu çalışanların işçi mi, yoksa bağımsız girişimci mi sayılacağı mahkemelerde tartışılıyor.", 4,
            "Kuryerlar, ilovalar orqali qisqa ishlar, sugʻurta va taʼtilsiz: E.", { h: "II. paragraf" }),
          S("İklim değişikliğiyle mücadele, ekonominin yapısını kökten değiştiriyor. Güneş paneli kurulumu, rüzgâr türbini bakımı, binaların enerji verimliliğini ölçen denetçilik ve atık yönetimi gibi alanlarda iş ilanları her yıl hızla artıyor. Uzmanlar, önümüzdeki on yılda çevre dostu teknolojilerle ilgili mesleklerin istihdamın en hızlı büyüyen kalemlerinden biri olacağını öngörüyor.", 1,
            "Quyosh panellari, shamol turbinalari, chiqindilarni boshqarish: B.", { h: "III. paragraf" }),
          S("Pek çok ülkede doğum oranları düşerken ortalama yaşam süresi uzuyor. Bu durum, yaşlı bakımı, fizyoterapi ve evde sağlık hizmeti gibi alanlarda büyük bir insan gücü ihtiyacı doğuruyor. Robotlar ve akıllı cihazlar bazı görevlerde yardımcı olsa da, bir yaşlının elini tutmak, onunla sohbet etmek ve duygusal destek sunmak gibi görevlerin uzun süre insanlara ait kalacağı düşünülüyor.", 5,
            "Tugʻilish kamayib, umr uzaymoqda — keksalarga parvarish kasblari: F.", { h: "IV. paragraf" }),
          S("Dizüstü bilgisayarı ve iyi bir internet bağlantısı olan bazı çalışanlar, artık belirli bir şehre bağlı kalmadan dünyayı dolaşarak çalışıyor. Birkaç ay deniz kenarındaki bir kasabada, birkaç ay başka bir ülkenin başkentinde yaşayan bu kişiler için bazı ülkeler özel vizeler çıkarmaya başladı. Ancak farklı saat dilimlerinde toplantılara katılmak ve sürekli yer değiştirmek, bu yaşam tarzının göründüğü kadar romantik olmadığını gösteriyor.", 6,
            "Dunyani kezib ishlaydigan xodimlar, maxsus vizalar: G.", { h: "V. paragraf" }),
          S("Bazı şirketler, maaşları düşürmeden haftalık çalışma süresini beş günden dört güne indirmeyi deniyor. Altı ay süren bir pilot uygulamada çalışanların stres düzeyinin belirgin biçimde azaldığı, verimliliğin ise korunduğu, hatta bazı ekiplerde arttığı gözlemlendi. Eleştirmenler ise bu modelin hastaneler ya da fabrikalar gibi kesintisiz hizmet gerektiren sektörlerde uygulanmasının kolay olmadığını hatırlatıyor.", 0,
            "Besh kunlikdan toʻrt kunlik ish haftasiga oʻtish tajribasi: A. Ortiqcha: D va H.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "B2", o: DYV,
        d: "Matnni oʻqing. 21–24 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 25–29: gap matnga mos kelsa — «Doğru», zid boʻlsa — «Yanlış», matnda bu haqda maʼlumot boʻlmasa — «Verilmemiş».",
        title: "Yumuşak Beceriler",
        text: "İş ilanlarına göz attığınızda, teknik bilgilerin yanında giderek daha sık rastlanan bazı ifadeler dikkat çekiyor: iletişim becerisi, ekip çalışmasına yatkınlık, problem çözme yeteneği… «Yumuşak beceriler» olarak adlandırılan bu özellikler, uzun yıllar boyunca diploma ve sertifikaların gölgesinde kalmıştı. Bugün ise pek çok işveren, işe alımda bunları teknik bilgi kadar, hatta ondan daha fazla önemsiyor.\n\nBunun başlıca nedeni, teknik bilgilerin hızla eskimesi. Bir yazılım dilini ya da bir muhasebe programını öğrenmek birkaç ay sürebilir; ancak öfkeli bir müşteriyi yatıştırmak, farklı görüşteki meslektaşlarla uzlaşmak ya da belirsiz bir durumda karar verebilmek yıllar içinde gelişen becerilerdir. İşverenler, teknik eksiklikleri eğitimle kapatabileceklerini, ancak kişilik özelliklerini değiştirmenin çok daha zor olduğunu düşünüyor.\n\nNe var ki yumuşak becerileri ölçmek kolay değil. Bir adayın özgeçmişine «iletişimi güçlüdür» diye yazması hiçbir şey kanıtlamıyor. Bu nedenle şirketler, adayları gerçek iş durumlarını canlandıran grup görevlerine katmaya, onlara geçmişte karşılaştıkları zorlukları ve bunları nasıl aştıklarını sormaya başladı. Bazı işverenler ise adayların gönüllü çalışmalarını ve takım sporlarındaki deneyimlerini de değerlendirmeye alıyor.\n\nİyi haber şu ki yumuşak beceriler doğuştan gelen yetenekler değildir; geliştirilebilirler. Uzmanlar bunun için kitaplardan çok deneyimin önemli olduğunu vurguluyor. Bir öğrenci kulübünde görev almak, yarı zamanlı bir işte müşterilerle çalışmak ya da bir topluluk önünde konuşma yapmak, insanı bu becerilere hazırlayan en etkili yollar arasında sayılıyor.",
        qs: [
          Q("Metne göre işverenlerin yumuşak becerilere daha çok önem vermesinin başlıca nedeni nedir?",
            ["Üniversite diplomalarının artık iş piyasasında tamamen değersiz hâle gelmesi", "Teknik bilginin hızla eskimesi, kişilik özelliklerinin ise zor değiştirilmesi", "Adayların çoğunun teknik sınavlarda ve mülakatlarda başarısız olması", "Yumuşak becerilerin teknik bilgilere göre çok daha kolay ölçülebilmesi"], 1,
            "«Başlıca nedeni, teknik bilgilerin hızla eskimesi… kişilik özelliklerini değiştirmenin çok daha zor»: B."),
          Q("Yazar, «iletişimi güçlüdür» ifadesini neden örnek olarak vermektedir?",
            ["Özgeçmişe yazılan bir ifadenin tek başına kanıt olmadığını göstermek için", "Adayların özgeçmişlerini olabildiğince kısa ve sade tutması gerektiğini anlatmak için", "İletişim becerisinin en önemli beceri olduğunu vurgulamak için", "İşverenlerin özgeçmişleri okumadığını eleştirmek için"], 0,
            "«…diye yazması hiçbir şey kanıtlamıyor» — yumshoq koʻnikmalarni oʻlchash qiyinligi: A."),
          Q("Şirketlerin yumuşak becerileri ölçmek için kullandığı yöntemlerden biri hangisidir?",
            ["Adaylara yazılı bir dil bilgisi ve yazım sınavı yapmak", "Adayların okul ve üniversite notlarını ayrıntılı incelemek", "Adaylara geçmişteki zorlukları nasıl aştıklarını sormak", "Adaylardan eski işverenlerinden referans mektubu istemek"], 2,
            "Kompaniyalar guruh vazifalari beradi va «geçmişte karşılaştıkları zorlukları ve bunları nasıl aştıklarını» soʻraydi: C."),
          Q("Son paragrafa göre yumuşak beceriler nasıl geliştirilebilir?",
            ["Yalnızca bu konuda yazılmış kişisel gelişim kitaplarını okuyarak", "Bu beceriler doğuştan geldiği için sonradan geliştirilemezler", "Teknik sertifika programlarına ve çevrim içi kurslara katılarak", "Kulüp, iş ve topluluk önünde konuşma gibi gerçek deneyimlerle"], 3,
            "«Kitaplardan çok deneyimin önemli» — klub, yarim stavka ish, ommaviy nutq: D."),
          S("Yumuşak beceriler uzun yıllar boyunca diploma ve sertifikalar kadar önemsenmemiştir.", 0, "Doğru: ular «diploma ve sertifikaların gölgesinde kalmıştı»."),
          S("Bir yazılım dilini öğrenmek, öfkeli bir müşteriyi yatıştırmayı öğrenmekten daha uzun sürer.", 1, "Yanlış: dasturlash tilini oʻrganish bir necha oy, mijozni tinchlantirish esa yillar davomida rivojlanadi."),
          S("Yumuşak becerilere önem veren şirketlerin çalışanları aynı işte daha uzun süre kalmaktadır.", 2, "Verilmemiş: xodimlarning ishda qancha qolishi haqida maʼlumot yoʻq."),
          S("Uzmanlara göre yumuşak beceriler doğuştan gelir ve sonradan değiştirilemez.", 1, "Yanlış: «doğuştan gelen yetenekler değildir; geliştirilebilirler»."),
          S("Gönüllü çalışmalar, bazı işverenler tarafından işe alım sürecinde dikkate alınmaktadır.", 0, "Doğru: «bazı işverenler… gönüllü çalışmalarını… değerlendirmeye alıyor».")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "Matnni oʻqing. 30–32 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 33–35: har bir gap qaysi xatboshiga (A–E) tegishli ekanini toping. Ikkita xatbosh ortiqcha.",
        title: "Girişimcilik Efsanesi ve Gerçekler",
        text: "A) Garajda doğan teknoloji devlerinin hikâyeleri, girişimciliği popüler kültürde neredeyse romantik bir maceraya dönüştürdü. Okulu bırakıp birkaç arkadaşıyla dünyayı değiştiren genç dâhi imgesi, sayısız filme, kitaba ve konferans konuşmasına ilham verdi. Ne var ki bu anlatı, istatistiklerin ortaya koyduğu çok daha sıradan bir gerçeği gölgede bırakıyor.\n\nB) Araştırmalar, yeni kurulan şirketlerin önemli bir bölümünün ilk beş yıl içinde kapandığını gösteriyor. Üstelik başarılı girişimcilerin ortalama yaşı, sanılanın aksine yirmili yaşlar değil, kırklı yaşların ortasıdır. Sektör deneyimi, geniş bir mesleki ilişki ağı ve belirli bir birikim, genç yaşın getirdiği enerjiden çok daha belirleyici görünüyor.\n\nC) Başarısızlığın kültürel algısı da ülkeden ülkeye büyük farklılık gösteriyor. Bazı toplumlarda batan bir şirket, kurucusu için silinmesi güç bir leke olarak görülürken, başka toplumlarda değerli bir öğrenme deneyimi olarak kabul ediliyor. Hatta bazı yatırımcılar, daha önce bir girişimi başarısızlıkla sonuçlanmış kurucuları, hatalarından ders çıkarmış oldukları gerekçesiyle tercih ediyor.\n\nD) Girişimcilik anlatısının bir başka eksik yanı, başarının bireysel dehaya indirgenmesidir. Oysa pek çok başarılı girişimin arkasında, kamu kaynaklarıyla desteklenen üniversite araştırmaları, devletin kurduğu altyapı ve uzun yıllar boyunca biriken kolektif bilgi bulunuyor. İnterneti ya da konum belirleme sistemlerini kullanan sayısız şirket, aslında kamu yatırımlarının meyvelerini topluyor.\n\nE) Bütün bunlar girişimciliğin değersiz olduğu anlamına gelmiyor. Aksine, yeni fikirlerin hayata geçirilmesi ekonomik dinamizmin vazgeçilmez bir koşulu. Ancak sağlıklı bir girişimcilik ekosistemi efsanelere değil; risk almayı makul kılan sosyal güvenlik ağlarına, erişilebilir finansmana ve başarısızlığı damgalamayan bir kültüre dayanmalıdır.",
        qs: [
          Q("Metnin ana fikri hangisidir?",
            ["Girişimcilik, her gencin başarılı olmak için mutlaka seçmesi gereken tek kariyer yoludur.", "Girişimciliğin romantik efsanesi, başarıyı belirleyen deneyimi, kamu desteğini ve kültürü gölgeler.", "Yeni kurulan şirketlerin neredeyse hepsi, kuruldukları ilk yıl içinde kapanmak zorunda kalır.", "Girişimcilik ekonomik açıdan hiçbir değer taşımaz ve devlet tarafından desteklenmemelidir."], 1,
            "Matn afsonani (A) faktlar bilan solishtiradi (B, C, D) va xulosa qiladi (E): B. D notoʻgʻri — E xatboshida tadbirkorlik qadrli deyiladi."),
          Q("B paragrafına göre başarılı girişimciler hakkında hangisi doğrudur?",
            ["Çoğunlukla yirmili yaşlardadır.", "Genellikle sektörde hiç deneyimleri yoktur.", "Ortalama yaşları kırklı yaşların ortasıdır.", "Hepsi okulunu yarıda bırakmıştır."], 2,
            "«Ortalama yaşı… yirmili yaşlar değil, kırklı yaşların ortasıdır»: C."),
          Q("D paragrafında yazar internet ve konum belirleme sistemlerini neden örnek vermektedir?",
            ["Bu teknolojilerin artık eskidiğini göstermek için", "Bu sistemlerin kullanımının pahalı olduğunu belirtmek için", "Yatırımcıların teknoloji şirketlerini tercih ettiğini anlatmak için", "Girişimlerin başarısında kamu yatırımlarının payını vurgulamak için"], 3,
            "«Kamu yatırımlarının meyvelerini topluyor» — muvaffaqiyat faqat shaxsiy daho emas: D."),
          S("Bazı yatırımcılar, daha önce başarısız olmuş kurucuları deneyim kazandıkları için daha güvenilir bulmaktadır.", 2, "C xatbosh — muvaffaqiyatsizlikdan saboq olgan asoschilarni afzal koʻrishadi."),
          S("Popüler kültürdeki girişimci imgesi, gerçeklerden çok bir efsaneye dayanmaktadır.", 0, "A xatbosh — garajdan chiqqan yosh daho obrazi."),
          S("Girişimciliği teşvik etmenin yolu, risk almayı kolaylaştıran sosyal ve ekonomik güvencelerden geçer.", 4, "E xatbosh — ijtimoiy himoya tarmoqlari, moliyaga kirish. Ortiqcha: B va D.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Çalıştığınız şirketin insan kaynakları biriminden bir e-posta aldınız:\n\n«Değerli Çalışanımız Selin Arslan,\n\nŞirketimizde üç aydır uygulanan karma çalışma modelinin (haftada iki gün evden, üç gün ofisten çalışma) deneme süresi sona erdi.\n\nBazı çalışanlarımız evde verimli çalışamadığını, bazıları ise ofise gelmenin gereksiz olduğunu belirtti. Sizin deneyiminiz nasıldı? Modelin hangi yönlerini olumlu bulduğunuzu ve nelerin değiştirilmesi gerektiğini bizimle paylaşır mısınız?\n\nGörüşleriniz, yeni çalışma düzenimizi belirlerken dikkate alınacaktır.\n\nSaygılarımızla,\nİnsan Kaynakları Müdürlüğü»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "E-pochtani oʻqing. Doʻstingiz Emre’ga xat yozib, aralash ish modeli haqidagi tajribangizni aytib bering: nimadan mamnunsiz va nima qiyin boʻldi (taxminan 50 soʻz).",
        tr: "Arkadaşınız Emre’ye karma çalışma modeliyle ilgili deneyiminizi anlatan bir mektup yazınız. Nelerden memnun kaldığınızı ve nelerin sizi zorladığını belirtiniz.",
        m: "Merhaba Emre! Nasılsın? Bizim şirkette üç aydır haftada iki gün evden çalışıyoruz. Trafiğe girmediğim için sabahları çok rahatım ve daha çok uyuyabiliyorum. Ama evde çocuklar varken dikkatimi toplamak zor oluyor, akşamları da e-postalara bakıyorum. Yine de bu düzenden memnunum. Sen nasıl çalışıyorsun? Bir gün buluşup konuşalım. Görüşürüz!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|emre"], ["Mamnun boʻlgan tomonlar", "memnun|rahat|güzel|seviyorum|kolay|iyi"], ["Qiyinchiliklar", "ama|ancak|zor|sorun|yorucu|maalesef"], ["Doʻstga savol", "sen nasıl|sen ne|senin|sence"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Kadrlar boʻlimiga rasmiy xat yozing: aralash modelning ijobiy tomonlarini, duch kelgan qiyinchiliklaringizni aytib, ish tartibini yaxshilash boʻyicha takliflar bering (120–150 soʻz).",
        tr: "İnsan Kaynakları Müdürlüğüne bir mektup yazınız. Karma modelin olumlu yönlerini ve karşılaştığınız zorlukları anlatınız; çalışma düzeninin nasıl iyileştirilebileceğine dair önerilerde bulununuz.",
        m: "Sayın İnsan Kaynakları Müdürlüğü,\n\nKarma çalışma modeliyle ilgili görüşlerimi sorduğunuz için teşekkür ederim.\n\nÖncelikle evden çalıştığım günlerde yola harcadığım iki saati kazanıyorum ve bu sayede raporlarımı çok daha dikkatli hazırlayabiliyorum. Ofiste geçirdiğim günler ise ekip arkadaşlarımla fikir alışverişi yapmak için oldukça verimli geçiyor. Ayrıca bu düzen sayesinde iş ve aile hayatımı daha dengeli bir şekilde planlayabiliyorum.\n\nBununla birlikte bazı zorluklar yaşadım. Ekibimizin her üyesi farklı günlerde ofise geldiği için bazen bütün haftayı kimseyle yüz yüze görüşmeden geçiriyorum. Ayrıca evden çalıştığım günlerde akşam saatlerinde de sık sık iş e-postaları alıyorum. Bu durum zaman zaman dinlenmemi zorlaştırıyor.\n\nBu nedenle her ekibin aynı günlerde ofise gelmesini öneriyorum. Böylece toplantılar ofis günlerinde toplanabilir. Bunun yanı sıra mesai saatleri dışında e-posta gönderilmemesi konusunda açık bir kural konulması çalışanların motivasyonunu artıracaktır.\n\nÖnerilerimin dikkate alınacağını umuyorum.\n\nSaygılarımla,\nSelin Arslan",
        need: [["Rasmiy murojaat", "sayın|değerli|müdürlüğü"], ["Ijobiy tomonlar", "kazan|verimli|sayesinde|olumlu|memnun|dikkatli"], ["Qiyinchiliklar", "zorluk|sorun|ne yazık ki|maalesef|bununla birlikte|ancak"], ["Takliflar", "öner|rica|olmalı|gerek|gelmesini|konulması|gönderilmemesi"], ["Rasmiy ohang", "rica|umuyor|dikkate|teşekkür ederim"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Martaba haqidagi onlayn muhokamada qatnashyapsiz. Savol: «Yoshlar oʻz biznesini ochishi kerakmi yoki kompaniyada ishlashi kerakmi?» Fikringizni dalillar va misollar bilan post (blog) koʻrinishida yozing (180–200 soʻz).",
        tr: "Kariyer konusunu ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Gençler kendi işini mi kurmalı, yoksa bir şirkette mi çalışmalı?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Patron mu olmalı, çalışan mı?\n\nMerhaba arkadaşlar! İki yıl önce üniversiteden mezun olan biri olarak bu konuda kendi deneyimimi paylaşmak istiyorum.\n\nBence gençler kendi işini kurmadan önce birkaç yıl bir şirkette çalışmalı. Çünkü okulda öğrendiklerimiz iş hayatının ancak küçük bir kısmını oluşturuyor. Örneğin ben bir yazılım şirketinde çalışmaya başladığımda müşteriyle nasıl konuşulacağını, bütçenin nasıl yönetileceğini ve bir ekibin nasıl yönlendirileceğini deneyimli meslektaşlarımı izleyerek öğrendim. Ayrıca düzenli bir maaş, insanın birikim yapmasını ve geleceğini planlamasını kolaylaştırıyor. Bir hata yaptığınızda da bedelini tek başınıza ödemiyorsunuz.\n\nÖte yandan kendi işini kurmanın da büyük avantajları var. İnsan kendi fikrini hayata geçirdiğinde çok daha motive oluyor ve zamanını özgürce planlayabiliyor. Üniversiteden arkadaşım Deniz, mezun olur olmaz küçük bir tasarım stüdyosu açtı. İlk yıl çok zorlandı, ama şimdi beş kişiye iş veriyor. Üstelik genç yaşta risk almak daha kolay, çünkü bakmamız gereken bir aile ya da ödememiz gereken büyük borçlar genellikle henüz yok.\n\nSonuç olarak tek bir doğru cevap yok. Her şey kişinin karakterine, fikrine ve hazırlığına bağlı. Ama deneyim kazanmadan atılan adımın çok daha riskli olduğunu düşünüyorum. Önemli olan, hangi yolu seçersek seçelim öğrenmeyi bırakmamak.\n\nSiz ne düşünüyorsunuz? Kendi işini kuranlar deneyimlerini yorumlarda paylaşabilir mi?",
        need: [["Mavzu", "kendi işini|girişim|şirket|patron|çalışan"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Dalil va misol", "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"], ["Ikkinchi tomon", "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"], ["Oʻquvchiga murojaat", "siz ne düşünüyorsunuz|sizce|yorum|paylaş|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Uchta savolga javob bering. Har biriga 30 soniya vaqt bor. Toʻliq gaplar bilan, misol keltirib gapiring.",
        qs: [
          { q: "Şu anda ne iş yapıyorsunuz ya da hangi mesleği yapmak istiyorsunuz?", kw: "iş|meslek|çalış|öğrenci|mühendis|öğretmen|doktor|yazılım|istiyorum|çünkü|şirket",
            m: "Şu anda üniversitenin son sınıfındayım ve bilgisayar mühendisliği okuyorum. Mezun olunca bir yazılım şirketinde mobil uygulama geliştirmek istiyorum. Çünkü insanların günlük hayatını kolaylaştıran bir şey üretmek bana çok anlamlı geliyor." },
          { q: "Çocukken ne olmak istiyordunuz?", kw: "çocuk|olmak|istiyordum|hayal|doktor|pilot|öğretmen|futbolcu|astronot|değişti|neden",
            m: "Çocukken astronot olmak istiyordum. Geceleri balkonda yıldızlara bakar, uzaya gittiğimi hayal ederdim. Büyüdükçe bu hayal değişti, ama bilime olan merakım hiç azalmadı. Belki de mühendisliği bu yüzden seçtim." },
          { q: "Hiç yarı zamanlı bir işte çalıştınız mı?", kw: "yarı zamanlı|çalış|kafe|mağaza|öğrenci|yaz|para|deneyim|öğren|müşteri",
            m: "Evet, lisedeyken yaz tatillerinde bir kafede garson olarak çalıştım. Hem kendi harçlığımı kazandım hem de müşterilerle iletişim kurmayı öğrendim. Zor günler de oldu, ama bu iş bana sorumluluk duygusu kazandırdı." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["evofis", "acikofis"], lv: "B1",
        d: "Ikki rasmga qarang va savollarga javob bering. Birinchi savolga 45 soniya, qolganlariga 30 soniyadan vaqt bor.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|ev|ofis|bilgisayar|kedi|toplantı|çalış|kalabalık|yalnız|rahat|karşılaştır|farklı|birinci|ikinci",
            m: "Birinci resimde evinde dizüstü bilgisayarla çalışan bir kadın var. Rahat kıyafetleri giymiş, kucağında da bir kedi oturuyor. İkinci resimde ise kalabalık bir ofiste çalışanlar bir masanın etrafında toplantı yapıyor. Birinci resimdeki ortam daha sakin ve rahat görünüyor, ikincisi ise daha hareketli ve resmî." },
          { q: "Sizce evden çalışmanın en büyük avantajı ve dezavantajı nedir?", kw: "ev|çalış|avantaj|dezavantaj|yol|trafik|zaman|yalnız|dikkat|aile|sınır|bence",
            m: "Bence evden çalışmanın en büyük avantajı, yola zaman harcamamak. O zamanı ailemize ya da sporumuza ayırabiliyoruz. En büyük dezavantajı ise yalnızlık. Ayrıca evde iş ile özel hayat arasındaki sınırı korumak zor oluyor." },
          { q: "İnsanlar iş seçerken en çok neye dikkat etmeli?", kw: "iş|seç|maaş|mutlu|sev|gelişim|ortam|ekip|yöneticisi|yakın|dikkat|bence|önemli",
            m: "Bence insanlar iş seçerken önce o işi sevip sevmeyeceklerine dikkat etmeli. Maaş elbette önemli, ama sevmediğimiz bir işte uzun süre mutlu olamayız. Ayrıca kendimizi geliştirebileceğimiz bir ortam ve iyi bir ekip de çok önemli." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["akillisera"], lv: "B2",
        d: "Rasmga qarang. Bir daqiqa tayyorlaning, keyin ikki daqiqa davomida uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce gelecekte hangi meslekler daha önemli hâle gelecek?", "Teknoloji sizin mesleğinizi ya da hayalinizdeki mesleği nasıl değiştirebilir?", "Yeni bir meslek öğrenmeniz gerekseydi neler yapardınız?"],
            kw: "meslek|gelecek|teknoloji|sera|tarım|tablet|sensör|veri|yazılım|sağlık|bakım|çevre|değiş|öğren|kurs|staj",
            m: "Resimde bir serada elindeki tabletle bitkileri kontrol eden genç bir tarım teknisyeni görüyorum. Bitkilerin arasında sensörler var ve tablette sıcaklık ve nem bilgileri görünüyor. Bu resim bana tarımın bile ne kadar değiştiğini gösteriyor. Bence gelecekte veri analizi, yazılım ve yapay zekâyla ilgili mesleklerin yanında sağlık, yaşlı bakımı ve çevre dostu enerji alanları da çok önemli hâle gelecek. Benim hayalimdeki meslek öğretmenlik. Teknoloji bu mesleği de değiştiriyor; artık öğretmenler sadece ders anlatmıyor, dijital araçlarla her öğrenciye uygun materyaller hazırlıyor. Yine de bir öğretmenin öğrenciye verdiği güveni hiçbir makinenin veremeyeceğini düşünüyorum. Yeni bir meslek öğrenmem gerekseydi önce o alanda çalışan insanlarla konuşurdum. Sonra çevrim içi kurslara katılır, mümkünse kısa bir staj yapardım. Bence en önemli şey, merakımızı kaybetmeden öğrenmeye devam etmek." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Fikrni ikki tomondan muhokama qiling va oʻz qarashingizni ayting. Jadvaldagi dalillardan foydalanishingiz mumkin.",
        qs: [
          { q: "«Üniversite diploması iş bulmak için hâlâ gerekli mi?»",
            pro: ["Düzenli ve derinlemesine bir bilgi birikimi sağlar.", "Doktorluk, avukatlık gibi pek çok meslek için yasal bir zorunluluktur.", "Geniş bir sosyal ve mesleki çevre kazandırır."],
            con: ["Pek çok beceri kısa kurslarla da kazanılabilir.", "Birçok şirket artık diplomaya değil, yeteneğe bakıyor.", "Üniversite eğitimi uzun ve masraflıdır."],
            kw: "üniversite|diploma|iş|meslek|beceri|kurs|şirket|yetenek|doktor|avukat|deneyim|masraf|gerekli|bence|öte yandan",
            m: "Üniversite diplomasının iş bulmak için hâlâ gerekli olup olmadığı, özellikle gençler arasında sık tartışılan bir konu. Diplomayı savunanlar, üniversitenin düzenli ve derinlemesine bir bilgi birikimi sağladığını vurguluyor. Gerçekten de doktorluk, avukatlık ya da mühendislik gibi mesleklerde diploma yalnızca bir belge değil, yasal bir zorunluluk. Ayrıca üniversite yılları insana geniş bir sosyal ve mesleki çevre kazandırıyor; ilk iş fırsatları çoğu zaman bu çevreden geliyor. Öte yandan iş dünyası hızla değişiyor. Yazılım, tasarım ya da dijital pazarlama gibi alanlarda pek çok beceri birkaç aylık yoğun kurslarla da kazanılabiliyor. Bazı büyük şirketler artık adayların diplomasına değil, ortaya koyduğu projelere ve yeteneğe bakıyor. Üstelik dört yıllık bir eğitimin hem zaman hem de para açısından ciddi bir yük olduğunu unutmamak gerekiyor. Bana göre diplomanın değeri mesleğe göre değişiyor. Bazı alanlarda vazgeçilmez, bazılarında ise beceri ve deneyim çok daha belirleyici. Kısacası diploma tek başına yeterli değil; onu sürekli öğrenme ve gerçek deneyimle desteklemek gerekiyor." }
        ]
      }
    ]
  }
};
