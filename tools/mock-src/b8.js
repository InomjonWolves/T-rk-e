// 8. Bilet — «Dijital dünya» (2026-12-08). Our own ticket on the frame of b1–b4; tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b8", tr: "8. Bilet", uz: "8-bilet · Raqamli dunyo",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savollarni tinglang (har biri ikki marta). Har bir savolga mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Şifrem çok uzun ve karmaşık, unutmam imkânsız.", "Hatırlamıyorum, sanırım iki yıl önce.", "Şifremi kimseyle paylaşmam."], 1,
            "Savol: «Şifreni en son ne zaman değiştirdin?» (parolingni oxirgi marta qachon oʻzgartirding?) — vaqt haqidagi javob: B.", { audio: ask("Ayşe", "f", "Şifreni en son ne zaman değiştirdin?") }),
          Q(Q1, ["Evet, iki farklı haber sitesinden teyit ettim.", "Haberi bu sabah kahvaltıda telefonumdan okudum.", "Bu haber en çok gençlerin ilgisini çekiyor."], 0,
            "Savol: «Bu haberi paylaşmadan önce doğruluğunu kontrol ettin mi?» (ulashishdan oldin tekshirdingmi?) — A: ha, ikki saytdan tasdiqladim.", { audio: ask("Can", "m", "Bu haberi paylaşmadan önce doğruluğunu kontrol ettin mi?") }),
          Q(Q1, ["Hesaplarımı kapatmak sandığımdan çok daha kolaydı.", "Hesaplarımı geçen ay bir hafta içinde kapattım.", "Kendimi sürekli başkalarıyla kıyaslamaktan yorulmuştum."], 2,
            "Savol: «Neden sosyal medya hesaplarını kapattın?» (nega ijtimoiy tarmoqdagi hisoblaringni yopding?) — sabab: oʻzimni doim boshqalar bilan solishtirishdan charchadim: C.", { audio: ask("Oya", "f", "Neden sosyal medya hesaplarını kapattın?") }),
          Q(Q1, ["Ayakkabıları geçen hafta sipariş ettim.", "Fotoğraftakiyle aynı, numarası da tam oldu.", "İnternetten alışveriş yapmayı severim."], 1,
            "Savol: «İnternetten aldığın ayakkabılar nasıl çıktı?» (internetdan olgan poyabzaling qanday chiqdi?) — natija: rasmdagidek, oʻlchami ham mos: B.", { audio: ask("Cem", "m", "İnternetten aldığın ayakkabılar nasıl çıktı?") }),
          Q(Q1, ["Telefonum yeni bir model, çok hızlı.", "Mesaj sabah saat sekizde gelmişti galiba.", "Hayır, hemen sildim ve bankamı aradım."], 2,
            "Savol: «Telefonuna gelen o şüpheli bağlantıya tıkladın mı?» (shubhali havolani bosdingmi?) — C: yoʻq, darhol oʻchirdim.", { audio: ask("Ece", "f", "Telefonuna gelen o şüpheli bağlantıya tıkladın mı?") }),
          Q(Q1, ["Evet, ekranın başından kalkmıyor; gözü başka şey görmüyor.", "Kardeşim on iki yaşında, bu yıl ortaokula gidiyor.", "Bilgisayarımız biraz yavaş, yenisini almalıyız."], 0,
            "Savol: «Kardeşin bütün gün bilgisayar oyunu mu oynuyor?» — «gözü başka bir şey görmüyor» — boshqa hech narsani koʻrmayapti: A.", { audio: ask("Tolga", "m", "Kardeşin bütün gün bilgisayar oyunu mu oynuyor?") }),
          Q(Q1, ["Dersler her gün saat dokuzda başlayıp öğlen bitiyor.", "Okulun kendi geliştirdiği bir uygulamayı kullanıyoruz.", "Öğretmenimiz derste çok anlayışlı ve sabırlı."], 1,
            "Savol: «Çevrim içi derslere katılmak için hangi programı kullanıyorsunuz?» (onlayn darslar uchun qaysi dastur?) — maktabning oʻz ilovasi: B.", { audio: ask("Gül", "f", "Çevrim içi derslere katılmak için hangi programı kullanıyorsunuz?") }),
          Q(Q1, ["Fotoğraf çekmeyi çok severim, her gün çekerim.", "Telefonumun kamerası çok iyi, renkleri canlı.", "Özel hayatımı yabancıların görmesini istemiyorum."], 2,
            "Savol: «Fotoğraflarını neden herkese açık paylaşmıyorsun?» (suratlaringni nega hammaga ochiq joylamaysan?) — sabab: shaxsiy hayotimni begonalar koʻrishini istamayman: C.", { audio: ask("Kaan", "m", "Fotoğraflarını neden herkese açık paylaşmıyorsun?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B1", o: DY,
        d: "Maktablardagi yangi «raqamli savodxonlik» darsi haqidagi xabarni tinglang. Har bir gap eshitganingizga koʻra toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Sunucu: "f" }, [
          L("Sunucu", "Şehrimizdeki ortaokullarda bu dönemden itibaren haftada bir saatlik dijital okuryazarlık dersi verilecek."),
          L("Sunucu", "Dersin amacı, öğrencilerin internette karşılaştıkları bilgilerin doğruluğunu sorgulamayı öğrenmesi."),
          L("Sunucu", "Programı hazırlayan uzmanlar, gençlerin büyük bölümünün bir içeriğin reklam mı, yoksa gerçek bir haber mi olduğunu ayırt edemediğini belirtiyor."),
          L("Sunucu", "Derslerde öğrenciler, bir fotoğrafın gerçek olup olmadığını anlamak için görsel arama yapmayı ve bir haberi farklı kaynaklarla karşılaştırmayı öğrenecek."),
          L("Sunucu", "Güçlü şifre oluşturmak ve kişisel bilgileri korumak da programın konuları arasında yer alıyor."),
          L("Sunucu", "Dersi bilişim öğretmenleri değil, bu konuda özel bir eğitim alan sosyal bilgiler öğretmenleri verecek."),
          L("Sunucu", "Program ilk yıl yirmi okulda deneme olarak uygulanacak; başarılı olursa bütün okullara yayılacak."),
          L("Sunucu", "Velilere yönelik akşam seminerleri de planlanıyor; çünkü uzmanlara göre çocuklar internet alışkanlıklarını büyük ölçüde ailelerinden öğreniyor.")
        ]),
        qs: [
          S("Dijital okuryazarlık dersi haftada iki saat olarak verilecektir.", 1, "Yanlış: «haftada bir saatlik» dars."),
          S("Uzmanlara göre gençlerin çoğu reklamı gerçek haberden ayırt etmekte zorlanmaktadır.", 0, "Doğru: yoshlarning katta qismi reklamani haqiqiy xabardan ajrata olmaydi."),
          S("Derslerde fotoğrafların gerçekliğini kontrol etme yöntemleri de öğretilecektir.", 0, "Doğru: rasmning haqiqiyligini bilish uchun tasvir boʻyicha qidiruv oʻrgatiladi."),
          S("Dersi bilişim öğretmenleri verecektir.", 1, "Yanlış: maxsus tayyorlangan ijtimoiy fanlar oʻqituvchilari beradi."),
          S("Program ilk yıl yalnızca yirmi okulda uygulanacaktır.", 0, "Doğru: birinchi yil 20 ta maktabda sinov tariqasida."),
          S("Velilere yönelik herhangi bir etkinlik planlanmamıştır.", 1, "Yanlış: ota-onalar uchun kechki seminarlar rejalashtirilgan.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Toʻrt kishining ijtimoiy tarmoqlar bilan bogʻliq tajribasini tinglang. Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkita sarlavha ortiqcha.",
        o: ["Sosyal medyanın küçük işletmelere kazandırdıkları", "Uzaktaki aileyle bağ kurmanın yolu", "Beğeni sayısına bağımlı hâle gelmek", "Yanlış bilginin hızla yayılması", "Çevrim içi zorbalığın etkileri", "Sosyal medyada yeni bir dil öğrenmek"],
        audio: A({ Leyla: "f", Burak: "m", Selma: "f", Emre: "m" }, [
          L("Leyla", "Bir dönem paylaştığım her fotoğrafın kaç beğeni aldığını dakikada bir kontrol ediyordum. Beklediğim kadar beğeni gelmeyince bütün günüm kötü geçiyordu. Bir gün fark ettim ki fotoğraf çekmeyi sevdiğim için değil, başkalarının onayı için paylaşıyordum. Uygulamanın beğeni sayılarını gizleme ayarını açtım. Şimdi yalnızca gerçekten paylaşmak istediğim anları paylaşıyorum."),
          L("Burak", "Annemle birlikte küçük bir zeytinyağı işletmesi yürütüyoruz. Eskiden ürünlerimizi yalnızca köyümüzün pazarında satabiliyorduk. Üç yıl önce bir sosyal medya hesabı açtık ve zeytin hasadından kısa videolar paylaşmaya başladık. Şimdi ülkenin dört bir yanından sipariş alıyoruz. Hiçbir reklam ajansıyla çalışmadan müşterilerimizle doğrudan bağ kurabiliyoruz."),
          L("Selma", "Geçen kış mahalle grubumuzda, şehir suyunun zehirli olduğuna dair bir mesaj dolaştı. Komşularımın çoğu panikle marketlerdeki şişe suları tüketti. Ertesi gün belediye mesajın tamamen asılsız olduğunu açıkladı, ama açıklama ilk mesaj kadar ilgi görmedi. O günden beri bir mesajı iletmeden önce mutlaka resmî kaynaklardan kontrol ediyorum."),
          L("Emre", "Ağabeyim on yıldır yurt dışında yaşıyor. Eskiden yalnızca bayramlarda telefonla kısa kısa konuşabiliyorduk. Şimdi aile grubumuzda her gün fotoğraflar ve sesli mesajlar paylaşıyoruz. Yeğenim yürümeye başladığında videosunu aynı gün izledik. Sosyal medyanın birçok kusuru var, ama benim için uzaktaki ailemle aramızdaki bir köprü.")
        ]),
        qs: [
          S("1. konuşmacı (Leyla)", 2, "Leyla har daqiqada «yoqtirishlar» sonini tekshirgan, kayfiyati ularga bogʻliq boʻlgan: C."),
          S("2. konuşmacı (Burak)", 0, "Burak zaytun moyi biznesi uchun sahifa ochib, butun mamlakatdan buyurtma oladi: A."),
          S("3. konuşmacı (Selma)", 3, "Mahalla guruhida «suv zaharli» degan yolgʻon xabar tarqalgan, rad etish kam eʼtibor olgan: D."),
          S("4. konuşmacı (Emre)", 1, "Akasi chet elda, endi oila guruhida har kuni bogʻlanishadi: B. Ortiqcha: E va F.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Fan va texnologiya muzeyidagi ekskursiyani tinglang. Krokida har bir joy qaysi harf bilan belgilanganini tanlang (A–H). Uchta harf ortiqcha.",
        map: {
          w: 370, h: 200,
          gate: { t: "Giriş", x: 282, y: 182, w: 76, h: 16 },
          paths: [[320, 182, 320, 64], [320, 70, 16, 70], [320, 140, 16, 140]],
          marks: [{ t: "Bilet", x: 296, y: 162, r: 13 }],
          boxes: [
            { l: "A", x: 20, y: 6, w: 180, h: 52 }, { l: "B", x: 210, y: 6, w: 80, h: 52 },
            { l: "C", x: 20, y: 82, w: 80, h: 46 }, { l: "D", x: 110, y: 82, w: 80, h: 46 },
            { l: "E", x: 200, y: 82, w: 90, h: 46 }, { l: "F", x: 20, y: 152, w: 120, h: 40 },
            { l: "G", x: 150, y: 152, w: 110, h: 40 }, { l: "H", x: 334, y: 82, w: 30, h: 46 }
          ],
          img: { src: "img/mock/b8-kroki.jpg", w: 1000, h: 562, alt: "Kroki: Giriş, Bilet, Ana Koridor, 1. Koridor, 2. Koridor; A–H harfli salonlar" }
        },
        audio: A({ Rehber: "f" }, [
          L("Rehber", "Bilim ve Teknoloji Müzemize hoş geldiniz! Şu anda girişteyiz; biletlerinizi aldıysanız turumuza başlayabiliriz."),
          L("Rehber", "Girişten düz ilerlerken sağ tarafınızda gördüğünüz küçük oda robotik atölyesi. Hafta sonları çocuklar burada kendi robotlarını yapıyor."),
          L("Rehber", "Önünüze çıkan ilk koridordan sola döner dönmez solunuzdaki salon enerji salonu. Burada rüzgârın ve güneşin nasıl elektriğe dönüştüğünü görebilirsiniz."),
          L("Rehber", "Aynı koridorda ilerlemeye devam ederseniz sağınızdaki ikinci oda insan vücuduna ayrılmış. Dev bir kalp modelinin içinden geçebilirsiniz."),
          L("Rehber", "Ana koridora geri dönüp ikinci koridordan sola dönerseniz, döner dönmez sağınızdaki salonda optik illüzyonlar sergisi var."),
          L("Rehber", "Son olarak ikinci koridorun sonuna kadar yürüyün; sağınızdaki en büyük salon uzay ve gezegenler salonu. Planetaryum gösterileri her saat başı başlıyor.")
        ]),
        qs: [
          S("Robotik atölyesi", 7, "Kirishdan toʻgʻri yurganda oʻng tomondagi kichik xona: H."),
          S("Enerji salonu", 6, "Birinchi yoʻlakdan chapga (gʻarbga) burilganda darhol chapdagi zal (janubda): G."),
          S("İnsan vücudu", 3, "Birinchi yoʻlakda davom etsangiz oʻngdagi (shimoldagi) ikkinchi xona — birinchisi E: D."),
          S("Optik illüzyonlar", 1, "Ikkinchi yoʻlakdan chapga burilganda darhol oʻngdagi zal: B."),
          S("Uzay ve gezegenler", 0, "Ikkinchi yoʻlakning oxirida oʻngdagi eng katta zal: A. Ortiqcha: C, E, F.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Uchta suhbatni tinglang (har biri ikki marta). Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Kadını arayan kişi ondan ne istemiştir?",
            ["Bankaya gelip yeni bir kart almasını", "Kartının arkasındaki üç haneli kodu söylemesini", "Hesabındaki parayı başka bir hesaba aktarmasını"], 1,
            "«Kartımın arkasındaki üç haneli kodu söylememi istediler»: B.",
            { h: "1-suhbat · Firibgar qoʻngʻirogʻi", audio: A({ Kerem: "m", Anne: "f" }, [
              L("Kerem", "Anne, sesin çok telaşlı geliyor. Ne oldu?"),
              L("Anne", "Az önce bankadan aradılar. Hesabımda şüpheli bir işlem varmış; kartımın arkasındaki üç haneli kodu söylememi istediler."),
              L("Kerem", "Söylemedin, değil mi? Bankalar telefonda asla böyle bir bilgi istemez."),
              L("Anne", "Söylemedim, ama adam o kadar kibar ve bilgiliydi ki az kalsın inanıyordum. Adımı, soyadımı, hatta oturduğum mahalleyi bile biliyordu."),
              L("Kerem", "Dolandırıcılar bu bilgileri sosyal medyadan kolayca toplayabiliyor. Şimdi telefonu kapat, kartının arkasındaki numaradan bankayı kendin ara ve durumu anlat."),
              L("Anne", "Tamam oğlum, hemen arıyorum. İyi ki seni aramışım.")
            ]) }),
          Q("Kerem annesine ne yapmasını tavsiye etmektedir?",
            ["Arayan kişiye geri dönüp bilgilerini doğrulamasını", "Sosyal medya hesaplarını ve e-postasını hemen kapatmasını", "Bankayı kartın arkasındaki numaradan kendisinin aramasını"], 2,
            "«Kartının arkasındaki numaradan bankayı kendin ara»: C."),
          Q("Doktora göre tableti bir anda tamamen yasaklamak neden doğru değildir?",
            ["Genellikle istenen sonucun tersini doğurduğu için", "Çocuğun derslerinde geri kalmasına neden olacağı için", "Çocuğun arkadaşlarından uzaklaşmasına yol açacağı için"], 0,
            "«Bir anda tamamen yasaklamak genellikle ters tepiyor» — teskari natija beradi: A.",
            { h: "2-suhbat · Bolaning ekran vaqti", audio: A({ Ayşe: "f", Doktor: "m" }, [
              L("Ayşe", "Doktor Bey, oğlum yedi yaşında ve tablet elinden düşmüyor. Elinden aldığımızda ağlama krizine giriyor."),
              L("Doktor", "Bu yaşta günde bir saatten fazla ekran süresi önermiyoruz. Ama tableti bir anda tamamen yasaklamak genellikle ters tepiyor."),
              L("Ayşe", "Peki ne yapmamızı önerirsiniz?"),
              L("Doktor", "Önce birlikte kurallar koyun; örneğin yemekte ve yatmadan bir saat önce ekran yok. Ekran süresini ödül ya da ceza olarak kullanmayın. En önemlisi de onun yerine geçecek keyifli etkinlikler bulun: parkta top oynamak, birlikte resim yapmak gibi."),
              L("Ayşe", "Açıkçası biz de akşamları hep telefonla meşgulüz."),
              L("Doktor", "İşte asıl nokta bu. Çocuklar söylediklerimizden çok yaptıklarımızı taklit eder. Siz de akşamları telefonunuzu bir kenara bırakırsanız, onu ikna etmeniz çok daha kolay olur.")
            ]) }),
          Q("Doktorun vurguladığı «asıl nokta» nedir?",
            ["Ekran süresinin çocuğa ödül olarak kullanılması", "Çocuğa ekran yerine pahalı oyuncaklar alınması", "Ebeveynlerin kendi telefon kullanımıyla örnek olması"], 2,
            "«Çocuklar söylediklerimizden çok yaptıklarımızı taklit eder» — ota-ona oʻrnak boʻlishi: C. A notoʻgʻri — shifokor buning aksini aytadi."),
          Q("Kaan Bey’e göre siber saldırıların çoğu nasıl başlamaktadır?",
            ["Çok karmaşık yazılımlarla", "İnsan hatalarıyla", "Bilgisayarların çalınmasıyla"], 1,
            "«Saldırıların büyük bölümü karmaşık yazılımlarla değil, insan hatalarıyla başlıyor»: B.",
            { h: "3-suhbat · Kiberxavfsizlik", audio: A({ Sunucu: "f", Kaan: "m" }, [
              L("Sunucu", "Kaan Bey, siber saldırıların çoğu nasıl gerçekleşiyor? Hepsi dâhi bilgisayar korsanlarının işi mi?"),
              L("Kaan", "Aslında hayır. Saldırıların büyük bölümü karmaşık yazılımlarla değil, insan hatalarıyla başlıyor. Sahte bir e-postadaki bağlantıya tıklayan tek bir çalışan, bütün şirket ağının kapısını açabiliyor."),
              L("Sunucu", "Bireyler kendilerini korumak için ne yapmalı?"),
              L("Kaan", "Üç basit kural var. Birincisi, her hesap için farklı bir şifre kullanın. İkincisi, mümkün olan her yerde iki aşamalı doğrulamayı açın; yani şifrenin yanında telefonunuza gelen bir kodu da isteyin. Üçüncüsü, programlarınızı ve telefonunuzu güncel tutun; güncellemeler çoğu zaman güvenlik açıklarını kapatır."),
              L("Sunucu", "Ücretsiz kablosuz ağlar hakkında ne düşünüyorsunuz?"),
              L("Kaan", "Kafelerde ya da havalimanlarında haber okumak sorun değil; ama bu ağlarda banka işlemi yapmamanızı öneririm.")
            ]) }),
          Q("Kaan Bey ücretsiz kablosuz ağlarla ilgili ne önermektedir?",
            ["Bu ağlara hiç bağlanılmamasını", "Bu ağlarda yalnızca haber okunmasını ve hiçbir şey indirilmemesini", "Bu ağlarda banka işlemi yapılmamasını"], 2,
            "«Haber okumak sorun değil; ama bu ağlarda banka işlemi yapmamanızı öneririm»: C.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "«Diqqat iqtisodiyoti» haqidagi maʼruzani tinglang. Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Elif Hoca": "f" }, [
          L("Elif Hoca", "Bugün dijital çağın görünmez pazarını konuşacağız: dikkat ekonomisi."),
          L("Elif Hoca", "Ücretsiz kullandığımız pek çok uygulamanın asıl ürünü aslında bizim dikkatimizdir; şirketler bu dikkati reklam verenlere satarak gelir elde eder. Bu nedenle uygulamaların temel hedefi, bizi ekranın başında olabildiğince uzun süre tutmaktır."),
          L("Elif Hoca", "Tasarımcılar bunun için psikolojiden yararlanır. Örneğin sayfayı aşağı çekerek yenileme hareketi, kumar makinelerindeki kolu çekme hissine benzetilir: her yenilemede ne çıkacağını bilmemek, beynin ödül sistemini harekete geçirir."),
          L("Elif Hoca", "Sonsuz kaydırma özelliği ise doğal durma noktalarını ortadan kaldırır. Bir gazetenin son sayfası ya da bir bölümün sonu eskiden bize burada durabilirsin diyordu; bugün ise içerik hiç bitmiyor."),
          L("Elif Hoca", "Bildirimler de dikkatimizi parçalara böler. Araştırmalar, bir bildirimle bölünen bir işe yeniden tam olarak odaklanmanın ortalama yirmi dakika sürebildiğini gösteriyor."),
          L("Elif Hoca", "Burada önemli bir ayrım yapmak gerekir: sorun teknolojinin kendisi değil, bizim yerimize karar veren tasarım tercihleridir. Nitekim bazı ülkelerde, çocuklara yönelik uygulamalarda sonsuz kaydırma ve otomatik oynatma gibi özelliklerin sınırlandırılması tartışılıyor."),
          L("Elif Hoca", "Bireysel düzeyde ise bildirimleri kapatmak, telefonu yatak odasının dışında şarj etmek ve ekranı gri tonlara çevirmek gibi küçük adımların bile etkili olduğu görülüyor."),
          L("Elif Hoca", "Son olarak şunu hatırlatmak isterim: dikkatimiz sınırlı bir kaynaktır ve onu neye verdiğimiz, aslında hayatımızı neye harcadığımızı belirler.")
        ]),
        qs: [
          Q("Konuşmacıya göre ücretsiz uygulamaların asıl ürünü nedir?",
            ["Uygulamaların içinde satılan ürünler", "Kullanıcıların dikkati", "Kullanıcıların ödediği abonelik ücretleri"], 1,
            "«Asıl ürünü aslında bizim dikkatimizdir» — kompaniyalar uni reklamachilarga sotadi: B."),
          Q("Sayfayı aşağı çekerek yenileme hareketi neden kumar makinesine benzetilmektedir?",
            ["Belirsiz sonuç beynin ödül sistemini harekete geçirdiği için", "Her yenilemede kullanıcılardan küçük bir ücret istediği için", "Yalnızca yetişkinler tarafından ve geceleri kullanıldığı için"], 0,
            "«Her yenilemede ne çıkacağını bilmemek, beynin ödül sistemini harekete geçirir»: A."),
          Q("Sonsuz kaydırma özelliğinin etkisi nedir?",
            ["Sayfaların daha hızlı yüklenmesini sağlar.", "Kullanıcıların içerik bulmasını zorlaştırır.", "Doğal durma noktalarını ortadan kaldırır."], 2,
            "«Doğal durma noktalarını ortadan kaldırır» — kontent hech tugamaydi: C."),
          Q("Araştırmalara göre bildirimle bölünen bir işe yeniden odaklanmak ne kadar sürebilir?",
            ["Yalnızca birkaç saniye", "Ortalama yirmi dakika", "Yaklaşık iki saat kadar"], 1,
            "«Ortalama yirmi dakika sürebildiğini»: B."),
          Q("Konuşmacının yaptığı «önemli ayrım» hangisidir?",
            ["Sorunun teknolojinin kendisinde değil, tasarım tercihlerinde olduğu", "Çocukların bu tasarımlardan yetişkinlerden daha az etkilendiği", "Uygulamalardaki reklamların tamamen yasaklanması gerektiği"], 0,
            "«Sorun teknolojinin kendisi değil, bizim yerimize karar veren tasarım tercihleridir»: A."),
          Q("Konuşmacının bireysel düzeyde önerdiği adımlardan biri hangisidir?",
            ["Telefonu ve sosyal medyayı tamamen bırakmak", "Bildirimleri hızlı görmek için yeni telefon almak", "Telefonu yatak odasının dışında şarj etmek"], 2,
            "Bildirishnomalarni oʻchirish, telefonni yotoqxonadan tashqarida quvvatlash, ekranni kulrang qilish: C.")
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
        title: "Güçlü Bir Şifre Nasıl Oluşturulur?",
        text: "Hesaplarımızı korumanın ilk adımı güçlü bir şifre kullanmaktır. Ne var ki pek çok kişi hâlâ doğum tarihi ya da «123456» gibi kolayca (1) ___ şifreler seçiyor. Bilgisayar programları bu tür şifreleri saniyeler içinde çözebiliyor.\n\nUzmanlar, rastgele harf dizileri yerine birbiriyle ilgisiz birkaç kelimeden oluşan uzun bir ifade kullanmayı öneriyor. Örneğin «mavi bisiklet sabah çay içer» gibi bir ifadeyi (2) ___ kolaydır, ama kırmak çok zordur. Şifrenin uzunluğu, içerdiği özel karakterlerden daha (3) ___ bir rol oynar.\n\nBir diğer önemli kural, aynı şifreyi birden fazla hesapta kullanmamaktır. Bir sitede yaşanan veri sızıntısı, aynı şifreyle korunan bütün hesaplarınızı (4) ___ bırakabilir. Onlarca farklı şifreyi akılda tutmak elbette zor; bu yüzden şifre yöneticisi adı verilen uygulamalar giderek (5) ___ kazanıyor.\n\nSon olarak, şifre ne kadar güçlü olursa olsun, onu kimseyle paylaşmamak gerekir. Bankanızdan geldiğini (6) ___ bir mesajda şifreniz soruluyorsa, bunun bir dolandırıcılık girişimi olduğundan emin olabilirsiniz.",
        o: ["savunmasız", "iddia eden", "unutulmuş", "hatırlamak", "tahmin edilebilen", "korumalı", "belirleyici", "popülerlik"],
        qs: [
          S("1. boşluk", 4, "«Kolayca tahmin edilebilen şifreler» — oson taxmin qilinadigan parollar (tugʻilgan sana, 123456)."),
          S("2. boşluk", 3, "«Bir ifadeyi hatırlamak kolaydır, ama kırmak çok zordur» — eslab qolish oson, buzish qiyin."),
          S("3. boşluk", 6, "«Daha belirleyici bir rol oynar» — uzunlik maxsus belgilardan koʻra hal qiluvchiroq."),
          S("4. boşluk", 0, "«Bütün hesaplarınızı savunmasız bırakabilir» — barcha hisoblaringizni himoyasiz qoldirishi mumkin."),
          S("5. boşluk", 7, "«Giderek popülerlik kazanıyor» — tobora ommalashmoqda."),
          S("6. boşluk", 1, "«Bankanızdan geldiğini iddia eden bir mesaj» — bankdan kelganini daʼvo qiladigan xabar. Ortiqcha: «unutulmuş», «korumalı».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Vaziyatlarni (A–J) va eʼlonlarni (7–14) oʻqing. Har bir eʼlonga mos vaziyatni tanlang. Har biri bir marta ishlatiladi, ikkitasi ortiqcha.",
        o: [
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
        qs: [
          S("FOTOĞRAF ARŞİVİ DİJİTALLEŞTİRME — Eski aile fotoğraflarınızı ve videokasetlerinizi dijital ortama aktarıyoruz. Bulut depolama hediyeli!", 2, "Eski oilaviy suratlarni raqamlashtirish — bobosining rangi oʻchayotgan suratlari: C."),
          S("ÇOCUKLAR İÇİN GÜVENLİ İNTERNET SEMİNERİ — Ebeveynlere yönelik: çocuğunuzu çevrim içi tehlikelerden nasıl korursunuz? Ebeveyn denetimi ayarları uygulamalı olarak gösterilecek.", 4, "Ota-ona nazorati sozlamalari — qiziga birinchi telefon olgan ota-ona: E."),
          S("İKİNCİ EL ELEKTRONİK — Garantili yenilenmiş telefon ve bilgisayarlar, sıfırının yarı fiyatına. Eski cihazınızı getirin, indirim kazanın.", 8, "Yangisining yarim narxidagi kafolatli kompyuterlar — byudjeti cheklangan talaba: I."),
          S("E-TİCARET ATÖLYESİ — El yapımı ürünlerinizi internette nasıl satarsınız? Fotoğraf çekiminden kargo süreçlerine kadar her şey. Kadın girişimcilere ücretsiz.", 7, "Qoʻlda yasalgan mahsulotlarni internetda sotish — toʻqigan sharf va shapkalarini sotmoqchi boʻlgan ayol: H."),
          S("SİBER GÜVENLİK DANIŞMANLIĞI — Küçük işletmeler için: müşteri verilerinizi koruyun, çalışanlarınıza sahte e-postaları tanımayı öğretin.", 0, "Xodimlarga soxta xatlarni tanishni oʻrgatish — xodimi soxta schyotni bosgan buxgalteriya byurosi: A."),
          S("PODCAST STÜDYOSU KİRALIK — Ses yalıtımlı stüdyo, profesyonel mikrofonlar ve kurgu desteği. Saatlik kiralama, öğrencilere indirim.", 9, "Ovoz izolyatsiyali studiya — uyda shovqin koʻp, suhbat dasturi yozmoqchi boʻlgan doʻstlar: J."),
          S("DİJİTAL DETOKS YÜRÜYÜŞLERİ — Her pazar sabahı telefonlarımızı kasada bırakıp ormanda üç saat yürüyoruz. Katılım ücretsiz, kayıt gerekli.", 3, "Telefonsiz oʻrmonda sayr — hafta boʻyi ekranda oʻtirgan odam: D."),
          S("BİLGİSAYAR TAMİR SERVİSİ — Virüs temizliği, yavaşlayan bilgisayarlara bakım, ekran değişimi. Aynı gün teslim, eve servis imkânı.", 6, "Viruslarni tozalash, sekinlashgan kompyuter — reklamalar ochilayotgan sekin kompyuter: G. Ortiqcha: B (telefon, rasmiy servis) va F.")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Oltita xatboshini (I–VI) oʻqing va har biriga mos sarlavhani tanlang (A–H). Har bir sarlavha bir marta ishlatiladi, ikkitasi ortiqcha.",
        title: "Dijital Dünyada Yaşamak",
        o: ["Ekran Işığı ve Uyku Düzeni", "Çevrim İçi Alışverişin Gizli Maliyetleri", "Veri Merkezlerinin Çevresel Ayak İzi", "Daktilonun İcadı", "Kayıt Altındaki Hayatlar: Dijital Ayak İzi", "Yaşlıların Dijital Dünyaya Katılımı", "Video Oyunlarının Bilişsel Etkileri", "Radyo Tiyatrosunun Altın Çağı"],
        qs: [
          S("İnternette yaptığımız her arama, beğendiğimiz her paylaşım ve ziyaret ettiğimiz her site, arkamızda görünmez bir iz bırakır. Bu izler bir araya geldiğinde, ilgi alanlarımızdan alışveriş alışkanlıklarımıza kadar ayrıntılı bir profil oluşturur. Pek çok işveren, bir adayı işe almadan önce onun sosyal medya geçmişine göz atıyor. Yıllar önce düşünmeden yapılmış bir paylaşım, bugün bir iş fırsatını kaybetmeye yol açabiliyor.", 4,
            "Har bir qidiruv va ulashish iz qoldiradi, ish beruvchilar koʻrib chiqadi: E.", { h: "I. paragraf" }),
          S("Akşamları yatakta telefona bakmak pek çok kişinin alışkanlığı. Oysa ekranların yaydığı mavi ışık, beynimize hâlâ gündüz olduğu mesajını vererek uyku hormonunun salgılanmasını geciktiriyor. Üstelik okuduğumuz haberler ve gelen mesajlar zihnimizi uyarılmış hâlde tutuyor. Uzmanlar, yatmadan en az bir saat önce ekranları bırakmayı ve telefonu yatak odasının dışında tutmayı öneriyor.", 0,
            "Koʻk nur uyqu gormonini kechiktiradi: A.", { h: "II. paragraf" }),
          S("«Bulut» kelimesi, verilerimizin havada süzülen hafif bir şey olduğu izlenimini veriyor. Gerçekte ise fotoğraflarımız ve e-postalarımız, dev binalardaki binlerce sunucuda saklanıyor. Bu veri merkezleri hem çalışmak hem de soğutulmak için muazzam miktarda elektrik ve su tüketiyor. Bazı şirketler, merkezlerini soğuk iklimli bölgelere taşıyarak ya da yenilenebilir enerji kullanarak bu yükü azaltmaya çalışıyor.", 2,
            "Serverlar koʻp elektr va suv sarflaydi: C.", { h: "III. paragraf" }),
          S("Video oyunları uzun süre yalnızca zaman kaybı olarak görüldü. Ancak bazı araştırmalar, belirli oyun türlerinin görsel dikkat, uzamsal düşünme ve hızlı karar verme gibi becerileri geliştirebildiğini ortaya koyuyor. Cerrahlık eğitiminde bile simülasyon oyunlarından yararlanılıyor. Elbette bu olumlu etkiler, oyunların ölçülü oynanması ve uyku ile sosyal hayatın ihmal edilmemesi koşuluna bağlı.", 6,
            "Oʻyinlar diqqat, fazoviy fikrlash va tez qaror qabul qilishni rivojlantiradi: G.", { h: "IV. paragraf" }),
          S("Banka işlemlerinden hastane randevularına kadar pek çok hizmetin dijitalleşmesi, teknolojiyle büyümemiş yaşlıları zor durumda bırakabiliyor. Bu kuşağın bir kısmı, sırf uygulama kullanamadığı için hizmetlere erişmekte zorlanıyor. Bazı belediyeler, gençlerin gönüllü olarak yaşlılara akıllı telefon kullanmayı öğrettiği programlar başlattı. Bu programlar hem dijital uçurumu daraltıyor hem de kuşaklar arasında yeni bir bağ kuruyor.", 5,
            "Keksalar ilovalardan foydalana olmaydi, yoshlar ularga oʻrgatadi: F.", { h: "V. paragraf" }),
          S("İnternetten alışveriş zaman kazandırıyor ve çoğu zaman daha uygun fiyatlar sunuyor. Ama bu kolaylığın bir bedeli var. Tek tıkla verilen siparişler, ihtiyacımız olmayan ürünleri almamıza yol açabiliyor. Ücretsiz iade imkânı ise iade edilen milyonlarca ürünün taşınması nedeniyle ciddi bir karbon ayak izi yaratıyor; bazı ürünler iade edildikten sonra yeniden satılmak yerine imha ediliyor.", 1,
            "Keraksiz xaridlar, qaytarishning uglerod izi: B. Ortiqcha: D va H.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "B2", o: DYV,
        d: "Matnni oʻqing. 21–24 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 25–29: gap matnga mos kelsa — «Doğru», zid boʻlsa — «Yanlış», matnda bu haqda maʼlumot boʻlmasa — «Verilmemiş».",
        title: "Sosyal Medya ve Gençlerin Ruh Sağlığı",
        text: "Son on yılda gençlerin sosyal medyada geçirdiği süre hızla artarken, aynı dönemde kaygı ve depresyon belirtileri gösteren gençlerin oranında da bir yükseliş gözlemlendi. Bu eş zamanlılık, pek çok kişiyi sosyal medyanın gençlerin ruh sağlığına zarar verdiği sonucuna götürdü. Ancak bilim insanları, iki olgunun aynı anda yaşanmasının birinin diğerine neden olduğu anlamına gelmediğini hatırlatıyor.\n\nAraştırmaların sonuçları, sanıldığından daha karmaşık bir tablo çiziyor. Sosyal medyayı ölçülü kullanan gençlerin, hiç kullanmayanlara göre kendilerini daha az yalnız hissettiğini gösteren çalışmalar da var. Asıl belirleyici olan, ne kadar süre değil, nasıl kullanıldığı gibi görünüyor. Arkadaşlarıyla aktif olarak yazışan ve içerik üreten gençler genellikle olumlu etkiler bildirirken, başkalarının paylaşımlarını saatlerce pasif biçimde izleyenlerde kıskançlık ve yetersizlik duyguları daha sık görülüyor.\n\nÖzellikle görüntüye dayalı platformlar, filtrelerle kusursuzlaştırılmış bedenler ve hayatlar sunarak gençlerin kendilerini sürekli başkalarıyla kıyaslamasına yol açıyor. Ergenlik döneminde kimlik ve öz güven henüz gelişmekteyken bu kıyaslar daha derin izler bırakabiliyor.\n\nUzmanlar yasaklardan çok bilinçlendirmeyi öneriyor. Gençlerin, gördükleri görüntülerin çoğunun düzenlenmiş olduğunu fark etmesi, kendi kullanım alışkanlıklarını gözlemlemesi ve rahatsız edici hesapları takipten çıkarabilmesi önemli. Ailelere ise çocuklarıyla ekran süresinden çok, ekranda neler yaşadıklarını konuşmaları tavsiye ediliyor.",
        qs: [
          Q("Bilim insanlarına göre ilk paragrafta sözü edilen eş zamanlılık neyi kanıtlamaz?",
            ["Gençlerin sosyal medyada eskisinden daha çok vakit geçirdiğini", "Sosyal medyanın gençlerdeki kaygı ve depresyonun nedeni olduğunu", "Gençlerde kaygı ve depresyon belirtilerinin arttığını", "Bu araştırmaların son on yıl içinde yapılmış olduğunu"], 1,
            "Ikki hodisaning bir vaqtda boʻlishi biri ikkinchisining sababi ekanini anglatmaydi: B."),
          Q("Metne göre sosyal medyanın etkisini belirleyen asıl etken nedir?",
            ["Kullanılan telefonun markası ve modeli", "Gençlerin yaşadığı şehir", "Sosyal medyanın nasıl kullanıldığı", "Günde kaç saat uyunduğu"], 2,
            "«Asıl belirleyici olan, ne kadar süre değil, nasıl kullanıldığı»: C."),
          Q("Görüntüye dayalı platformların ergenler üzerindeki olumsuz etkisi neden daha derin olabilir?",
            ["Ergenlikte kimlik ve öz güvenin henüz gelişmekte olması", "Ergenlerin bu platformları yetişkinlerden daha az kullanması", "Bu platformların ergenler için ücretli ve pahalı olması", "Ergenlerin fotoğraflarda filtre kullanmayı hiç bilmemesi"], 0,
            "«Kimlik ve öz güven henüz gelişmekteyken bu kıyaslar daha derin izler bırakabiliyor»: A."),
          Q("Uzmanların ailelere tavsiyesi nedir?",
            ["Çocuklarının telefonlarını tamamen yasaklamaları", "Ekran süresini kesin saatlerle sınırlamaları", "Çocuklarının sosyal medya hesaplarını kendilerinin yönetmesi", "Çocuklarıyla ekranda neler yaşadıklarını konuşmaları"], 3,
            "«Ekran süresinden çok, ekranda neler yaşadıklarını konuşmaları»: D."),
          S("Bazı araştırmalara göre sosyal medyayı ölçülü kullanan gençler, hiç kullanmayanlara göre kendilerini daha az yalnız hissetmektedir.", 0, "Doğru: shunday tadqiqotlar ham bor."),
          S("Başkalarının paylaşımlarını pasif biçimde izlemek genellikle olumlu duygulara yol açar.", 1, "Yanlış: passiv kuzatuvchilarda hasad va yetishmovchilik hissi koʻproq."),
          S("Kızlar, sosyal medyanın olumsuz etkilerinden erkeklere göre daha çok etkilenmektedir.", 2, "Verilmemiş: matnda qiz va oʻgʻil bolalar solishtirilmagan."),
          S("Uzmanlar, gençlerin sosyal medya kullanımının yasalarla yasaklanmasını önermektedir.", 1, "Yanlış: «yasaklardan çok bilinçlendirmeyi öneriyor»."),
          S("Gençlerin, gördükleri görüntülerin çoğunun düzenlenmiş olduğunu fark etmesi önemli görülmektedir.", 0, "Doğru: oxirgi xatboshida aytilgan.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "Matnni oʻqing. 30–32 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 33–35: har bir gap qaysi xatboshiga (A–E) tegishli ekanini toping. Ikkita xatbosh ortiqcha.",
        title: "Gözetim Çağında Mahremiyet",
        text: "A) «Saklayacak bir şeyim yoksa korkacak bir şeyim de yok» cümlesi, mahremiyet tartışmalarında en sık duyulan savunmalardan biridir. Bu bakış açısına göre yalnızca yasa dışı işler yapanların gözetimden çekinmesi gerekir. Ne var ki bu argüman, mahremiyeti suç saklamakla eşitleyerek onun insan onuru ve özgürlükle olan derin bağını göz ardı eder.\n\nB) Mahremiyet, bireyin kendini kime, ne ölçüde ve hangi bağlamda açacağına kendisinin karar verebilmesidir. Bir doktorla paylaştığımız bilginin işverenimizin eline geçmesi, ortada hiçbir suç olmasa bile ciddi bir hak ihlalidir. Sorun bilginin kendisi değil, bağlamından koparılarak başka amaçlarla kullanılmasıdır.\n\nC) Dijital çağda gözetim, devletlerin tekelinde olmaktan çıktı. Ücretsiz hizmet sunan pek çok şirket, kullanıcıların davranışlarını kaydederek ayrıntılı profiller oluşturuyor ve bu profilleri reklamcılara satıyor. Kullanıcıların büyük bölümü, kimsenin okumadığı uzun kullanım koşullarını onaylayarak bu sürece farkında olmadan rıza gösteriyor.\n\nD) Gözetimin belki de en sinsi etkisi, davranışlarımızı farkında olmadan değiştirmesidir. İzlendiğini bilen insanlar, yasal olsa bile tartışmalı görüşlerini dile getirmekten kaçınmaya, merak ettikleri konuları araştırmaktan çekinmeye başlar. Bu «caydırıcı etki», demokratik toplumların can damarı olan özgür düşünce ortamını sessizce aşındırır.\n\nE) Bu nedenle mahremiyetin korunması yalnızca bireysel önlemlerle sağlanamaz. Verilerin toplanmasında açık ve anlaşılır rızayı zorunlu kılan, gereğinden fazla veri toplanmasını yasaklayan ve bağımsız kurumlarca denetlenen yasal düzenlemeler gerekir. Mahremiyeti bir lüks değil, temel bir hak olarak görmek, dijital çağın en önemli sınavlarından biridir.",
        qs: [
          Q("Yazar, A paragrafında «saklayacak bir şeyim yok» argümanını neden yetersiz bulmaktadır?",
            ["Bu argümanın çoğunlukla yalnızca suç işlemiş kişilerce kullanıldığı için", "Mahremiyeti suç saklamakla eşitleyip onun onur ve özgürlükle bağını görmediği için", "Devletin yaptığı her türlü gözetimin tamamen yasal olduğunu kabul ettiği için", "Devletlerin gerektiğinde gözetim yapmasını tamamen engellediği için"], 1,
            "«Mahremiyeti suç saklamakla eşitleyerek onun insan onuru ve özgürlükle olan derin bağını göz ardı eder»: B."),
          Q("B paragrafına göre mahremiyet ihlalinde asıl sorun nedir?",
            ["Bilginin tamamen gizli kalması", "Doktorların hastalarına yeterli bilgi vermemesi", "Bilginin bağlamından koparılıp başka amaçlarla kullanılması", "İşverenlerin çalışanlarının sağlığıyla hiç ama hiç ilgilenmemesi"], 2,
            "«Sorun bilginin kendisi değil, bağlamından koparılarak başka amaçlarla kullanılmasıdır»: C."),
          Q("D paragrafında sözü edilen «caydırıcı etki» nedir?",
            ["İzlendiğini bilen insanların fikrini söylemekten ve araştırmaktan kaçınması", "Ağır cezaların insanları korkutarak suç oranını önemli ölçüde azaltması", "Kullanıcılar azaldıkça şirketlerin reklam gelirlerinin hızla düşmesi", "Gözetimden korkan kullanıcıların uygulamaları telefonlarından silmesi"], 0,
            "Kuzatilayotganini bilgan odamlar fikr bildirish va izlanishdan qochadi: A."),
          S("Kullanıcılar, okumadıkları uzun metinleri onaylayarak verilerinin toplanmasına bilmeden izin vermektedir.", 2, "C xatbosh — hech kim oʻqimaydigan foydalanish shartlari."),
          S("Mahremiyet, kişinin kendisiyle ilgili bilgiyi kiminle ve hangi koşulda paylaşacağına karar verme hakkıdır.", 1, "B xatbosh — maxfiylik taʼrifi."),
          S("Bireysel önlemler yetersiz kaldığından, veri toplamayı sınırlayan ve denetleyen yasalar gereklidir.", 4, "E xatbosh — qonuniy tartibga solish. Ortiqcha: A va D.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Alışveriş yaptığınız bir uygulamadan e-posta aldınız:\n\n«Değerli Müşterimiz Can Yıldız,\n\n‘ModaNet’ uygulamamız üzerinden verdiğiniz sipariş için teşekkür ederiz.\n\nSon güncellememizden sonra bazı müşterilerimiz uygulamanın yavaşladığını, ödeme sırasında hata aldığını ve izinleri olmadan reklam e-postaları gönderildiğini bildirdi. Siz uygulamayı kullanırken neler yaşadınız? Uygulamamızın beğendiğiniz yönlerini ve geliştirilmesini istediğiniz noktaları bizimle paylaşır mısınız?\n\nSaygılarımızla,\nModaNet Müşteri Deneyimi Ekibi»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Qarindoshga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "E-pochtani oʻqing. Xolangizning qizi (kuzeningiz) Aylin’ga xat yozib, bu ilova haqidagi tajribangizni aytib bering: nimasi yoqdi va qanday muammolar boʻldi (taxminan 50 soʻz).",
        tr: "Kuzeniniz Aylin’e bu uygulamayla ilgili deneyiminizi anlatan bir mektup yazınız. Neleri beğendiğinizi ve hangi sorunları yaşadığınızı belirtiniz.",
        m: "Selam Aylin! Geçen hafta ModaNet’ten bir mont aldım. Uygulamada çok fazla seçenek var ve fiyatlar gerçekten uygun. Ama ödeme yaparken iki kez hata aldım, sonra da bana sürekli reklam e-postaları gelmeye başladı. Yine de mont çok güzel çıktı. Sen de oradan alışveriş yaparsan ödeme sırasında dikkatli ol. Sevgiler!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|aylin"], ["Yoqqan tomonlar", "beğendim|uygun|güzel|seçenek|kolay|sevdim"], ["Muammolar", "ama|ancak|hata|sorun|reklam|yavaş|maalesef"], ["Maslahat", "dikkatli|bence|tavsiye|öner"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Mijozlar tajribasi jamoasiga rasmiy xat yozing: ilovaning yoqqan tomonlarini, duch kelgan muammolarni aytib (shaxsiy maʼlumotlar masalasini ham), yaxshilash boʻyicha takliflar bering (120–150 soʻz).",
        tr: "ModaNet Müşteri Deneyimi Ekibine bir mektup yazınız. Uygulamanın beğendiğiniz yönlerini ve yaşadığınız sorunları anlatınız; uygulamanın nasıl geliştirilebileceğine dair önerilerde bulununuz.",
        m: "Sayın ModaNet Müşteri Deneyimi Ekibi,\n\nE-postanız için teşekkür ederim. Uygulamanızla ilgili deneyimlerimi aşağıda paylaşıyorum.\n\nÖncelikle ürün çeşitliliği ve fiyatlarınız oldukça başarılı. Kargo takibinin anlık olarak yapılabilmesi de büyük bir kolaylık. Siparişim söz verilen tarihte ve özenle paketlenmiş olarak elime ulaştı.\n\nNe yazık ki son güncellemeden sonra uygulama belirgin biçimde yavaşladı. Ödeme sırasında iki kez hata aldım ve kartımdan para çekilip çekilmediğini anlamak için bankamı aramak zorunda kaldım. Daha da önemlisi, hiçbir onay vermememe rağmen her gün reklam e-postaları almaya başladım. Bu durum kişisel verilerimin nasıl kullanıldığı konusunda ciddi bir endişe yarattı.\n\nBu nedenle ödeme sisteminin acilen kontrol edilmesini ve reklam e-postaları için müşterilerden açık onay alınmasını öneriyorum. Ayrıca e-posta listesinden tek tıkla çıkılabilmesi ve güncellemelerin yayımlanmadan önce daha dikkatli test edilmesi de faydalı olacaktır. Böylece müşterilerinizin güveni de artacaktır.\n\nÖnerilerimin dikkate alınacağını umuyorum.\n\nSaygılarımla,\nCan Yıldız",
        need: [["Rasmiy murojaat", "sayın|değerli|ekibi"], ["Yoqqan tomonlar", "başarılı|kolaylık|memnun|uygun|zamanında|beğendim"], ["Muammolar", "ne yazık ki|maalesef|yavaş|hata|sorun|endişe"], ["Shaxsiy maʼlumotlar", "kişisel veri|onay|izin|gizlilik|reklam e-posta"], ["Takliflar", "öner|rica|olmalı|gerek|edilmesini|alınmasını"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Ijtimoiy tarmoqlar haqidagi onlayn muhokamada qatnashyapsiz. Savol: «Bolalarning ijtimoiy tarmoqlardan foydalanishi uchun yosh chegarasi qoʻyilishi kerakmi?» Fikringizni dalillar va misollar bilan post (blog) koʻrinishida yozing (180–200 soʻz).",
        tr: "Sosyal medyayı ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Çocukların sosyal medya kullanımı için yaş sınırı getirilmeli mi?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Kaç yaşında sosyal medya?\n\nMerhaba arkadaşlar! İki çocuk annesi bir öğretmen olarak bu tartışmaya ben de katılmak istiyorum.\n\nBence çocukların sosyal medya kullanımı için mutlaka bir yaş sınırı olmalı ve bu sınır gerçekten uygulanmalı. Çünkü küçük yaştaki çocuklar, karşılaştıkları içeriklerin gerçek mi yoksa düzenlenmiş mi olduğunu ayırt edemiyor. Örneğin sınıfımdaki on yaşındaki bir öğrencim, filtreli fotoğraflardaki kusursuz yüzleri gerçek sanıp kendi görünüşünden utanmaya başlamıştı. Ayrıca çocuklar tanımadıkları kişilerle kolayca iletişim kurabiliyor; bu da onları dolandırıcılara ve zorbalığa karşı savunmasız bırakıyor. Üstelik saatlerce ekran başında kalmak, çocukların uykusunu, derslerini ve arkadaşlarıyla yüz yüze oyun oynama zamanını da azaltıyor.\n\nÖte yandan yasakların tek başına çözüm olmadığını da biliyorum. Çocuklar bir şekilde bu yasakları aşmanın yolunu buluyor; yaşlarını farklı yazarak hesap açabiliyorlar. Üstelik sosyal medya, doğru kullanıldığında çocukların ilgi alanlarını keşfetmesine ve uzaktaki akrabalarıyla iletişim kurmasına da yardımcı oluyor.\n\nSonuç olarak yaş sınırı gerekli, ama yeterli değil. Okullarda dijital okuryazarlık dersleri verilmeli, aileler de çocuklarıyla ekranda neler yaşadıklarını düzenli olarak konuşmalı. Teknoloji şirketleri de yaş doğrulama sistemlerini ciddiye almalı ve çocuklara yönelik hesaplarda sonsuz kaydırma gibi özellikleri kapatmalı.\n\nSiz ne düşünüyorsunuz? Çocuklarınız kaç yaşında sosyal medyaya başladı? Yorumlarda paylaşır mısınız?",
        need: [["Mavzu", "sosyal medya|yaş sınırı|çocuk"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Dalil va misol", "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"], ["Ikkinchi tomon", "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"], ["Oʻquvchiga murojaat", "siz ne düşünüyorsunuz|sizce|yorum|paylaş|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Uchta savolga javob bering. Har biriga 30 soniya vaqt bor. Toʻliq gaplar bilan, misol keltirib gapiring.",
        qs: [
          { q: "Günde ortalama kaç saatinizi internette geçiriyorsunuz?", kw: "saat|internet|gün|telefon|iş|ders|sosyal medya|video|haber|fazla|azalt",
            m: "Günde ortalama dört saatimi internette geçiriyorum. Bunun iki saati işimle ilgili; e-postalara bakıyor ve araştırma yapıyorum. Akşamları da haber okuyup video izliyorum. Açıkçası bu süreyi biraz azaltmam gerektiğini düşünüyorum." },
          { q: "En çok hangi sosyal medya uygulamasını kullanıyorsunuz? Neden?", kw: "sosyal medya|uygulama|kullan|arkadaş|aile|fotoğraf|video|haber|mesaj|çünkü|takip",
            m: "En çok bir mesajlaşma uygulamasını kullanıyorum, çünkü ailem ve arkadaşlarımla orada iletişim kuruyorum. Fotoğraf paylaşılan uygulamalara ise daha az giriyorum. Bazen gereksiz yere vakit kaybettiğimi fark ettiğim için onlardan uzak durmaya çalışıyorum." },
          { q: "Hiç internetten alışveriş yaptınız mı? Deneyiminiz nasıldı?", kw: "internet|alışveriş|sipariş|kargo|ürün|ucuz|beden|iade|memnun|kolay|sorun",
            m: "Evet, sık sık internetten alışveriş yapıyorum. Genellikle kitap ve elektronik ürünler alıyorum, çünkü fiyatlar daha uygun. Bir kez aldığım ayakkabı küçük geldi ve iade etmek biraz uğraştırdı. Ama genel olarak memnunum." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["ailetelefon", "ailesohbet"], lv: "B1",
        d: "Ikki rasmga qarang va savollarga javob bering. Birinchi savolga 45 soniya, qolganlariga 30 soniyadan vaqt bor.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|aile|yemek|masa|telefon|sohbet|gül|konuş|ekran|karşılaştır|farklı|birinci|ikinci",
            m: "İki resimde de akşam yemeği yiyen bir aile görüyorum. Birinci resimde aile üyelerinin hepsi telefonuna bakıyor; kimse birbiriyle konuşmuyor ve yemekler soğuyor. İkinci resimde ise masada telefon yok. Aile üyeleri gülerek sohbet ediyor ve birbirlerine bakıyor. Bence ikinci resimdeki aile çok daha mutlu görünüyor." },
          { q: "Sizce yemek masasında telefon kullanmak neden bir sorun olabilir?", kw: "telefon|masa|yemek|sohbet|aile|saygı|dikkat|iletişim|çocuk|örnek|bence|çünkü",
            m: "Bence yemek masası, ailenin bir araya gelip konuştuğu ender zamanlardan biri. Herkes telefonuna bakınca bu fırsat kayboluyor. Ayrıca karşımızdaki kişiyi dinlemediğimiz için ona saygısızlık yapmış oluyoruz. Çocuklar da bu davranışı bizden öğreniyor." },
          { q: "Teknolojinin aile ilişkilerine olumlu bir etkisi var mı?", kw: "teknoloji|aile|olumlu|uzak|görüntülü|fotoğraf|grup|iletişim|birlikte|film|evet|bence",
            m: "Evet, bence olumlu etkileri de var. Örneğin başka şehirdeki büyükannemle her hafta görüntülü konuşabiliyoruz. Aile grubumuzda fotoğraflar paylaşıyoruz. Bazen de ailece birlikte film izliyoruz. Önemli olan teknolojiyi ölçülü kullanmak." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["geceekran"], lv: "B2",
        d: "Rasmga qarang. Bir daqiqa tayyorlaning, keyin ikki daqiqa davomida uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce teknoloji bağımlılığının belirtileri nelerdir?", "Hiç telefonunuzdan uzak kalmayı denediniz mi? Nasıl hissettiniz?", "İnsanlar teknolojiyi daha sağlıklı kullanmak için neler yapabilir?"],
            kw: "telefon|gece|ekran|uyku|bağımlı|bildirim|yorgun|denedim|uzak|huzur|kapat|sınır|spor|kitap|sağlıklı",
            m: "Resimde gece karanlık bir odada yatağında uzanmış, telefonuna bakan bir genç görüyorum. Yüzü ekranın ışığıyla aydınlanmış ve oldukça yorgun görünüyor. Bence teknoloji bağımlılığının en belirgin belirtisi, telefon elimizde değilken huzursuz olmak. Uyandığımızda ilk iş olarak telefona bakmak, bildirim gelmediği hâlde ekranı sürekli kontrol etmek ve gece geç saatlere kadar uyuyamamak da önemli işaretler. Ben geçen yaz bir hafta sonunu tamamen telefonsuz geçirmeyi denedim. İlk birkaç saat çok zorlandım; sanki önemli bir şeyi kaçırıyormuşum gibi hissettim. Ama ikinci gün kendimi çok daha sakin hissettim, uzun zamandır okumadığım bir kitabı bitirdim. Bence insanlar teknolojiyi daha sağlıklı kullanmak için küçük adımlarla başlayabilir. Örneğin gereksiz bildirimleri kapatabilir, telefonu yatak odasının dışında şarj edebilir ve günün belirli saatlerini ekransız geçirebilirler. Bunun yerine spor yapmak ya da arkadaşlarla yüz yüze buluşmak çok daha iyi gelir." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Fikrni ikki tomondan muhokama qiling va oʻz qarashingizni ayting. Jadvaldagi dalillardan foydalanishingiz mumkin.",
        qs: [
          { q: "«Sosyal medya hesapları için kimlik doğrulaması zorunlu olmalı mı?»",
            pro: ["Sahte hesapların ve dolandırıcılığın önüne geçer.", "Çevrim içi zorbalık yapanlar daha kolay bulunur.", "İnsanlar yazdıklarının sorumluluğunu daha çok üstlenir."],
            con: ["Kişisel verilerin ele geçirilme riski artar.", "İfade özgürlüğü kısıtlanabilir.", "Anonim kalmaya ihtiyaç duyan kişilerin güvenliği tehlikeye girer."],
            kw: "kimlik|doğrulama|sosyal medya|sahte hesap|dolandırıcı|zorbalık|sorumluluk|veri|gizlilik|özgürlük|anonim|güvenlik|bence|öte yandan",
            m: "Sosyal medya hesapları için kimlik doğrulamasının zorunlu olup olmaması, güvenlik ile özgürlük arasındaki dengeyi sorgulayan önemli bir tartışma. Zorunlu doğrulamayı savunanlar, bunun sahte hesapların ve dolandırıcılığın önüne geçeceğini söylüyor. Gerçekten de bugün pek çok dolandırıcılık, gerçek kişileri taklit eden sahte profillerle yapılıyor. Ayrıca çevrim içi zorbalık yapan kişiler, kimliklerinin bilinmesi durumunda daha kolay bulunabilir ve insanlar yazdıklarının sorumluluğunu daha çok üstlenir. Öte yandan bu uygulamanın ciddi riskleri var. Milyonlarca kişinin kimlik bilgilerinin şirketlerin elinde toplanması, büyük veri sızıntılarına kapı açabilir. Üstelik kimliğini açıklamak zorunda kalan insanlar, eleştirel görüşlerini dile getirmekten çekinebilir; bu da ifade özgürlüğünü zayıflatır. Şiddet mağdurları gibi anonim kalmaya ihtiyaç duyan kişilerin güvenliği de tehlikeye girebilir. Bana göre tüm kullanıcılara zorunlu kimlik doğrulaması getirmek yerine daha dengeli çözümler aranmalı. Örneğin kimlik doğrulaması isteğe bağlı olabilir ve doğrulanmış hesaplar bir işaretle gösterilebilir. Kısacası amaç, güvenliği artırırken özgürlüğü feda etmemek olmalı." }
        ]
      }
    ]
  }
};
