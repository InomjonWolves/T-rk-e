// 12. Bilet — «İnsan, zihin ve toplum» (2026-12-09). Our own ticket on the frame of b1–b4; its ideas come from the deneme
// book's second test (anger and emotions, a map, lucid dreams, al-Khwarizmi, digital identity), every text, dialogue and
// question is rewritten and made harder. tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b12", tr: "12. Bilet", uz: "12-bilet · Inson va jamiyat",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Henüz değil, ama ekip bana çok yardımcı oluyor.", "İş yerim evime yürüyerek on dakika uzaklıkta.", "Bu işe geçen ay internetten başvurmuştum."], 0,
            "Savol: «Yeni işine alışabildin mi?» (yangi ishingga koʻnikdingmi?) — A: hali yoʻq, lekin jamoa juda yordam beryapti.", { audio: ask("Ayşe", "f", "Yeni işine alışabildin mi?") }),
          Q(Q1, ["Toplantı odası ikinci katın en sonunda.", "Müdürümüz son anda şehir dışına çıkmak zorunda kaldı.", "Toplantılar genellikle salı sabahı yapılır."], 1,
            "Savol: «Toplantı neden ertelendi?» (yigʻilish nega kechiktirildi?) — sabab: direktor soʻnggi daqiqada shahar tashqarisiga ketishga majbur boʻldi: B.", { audio: ask("Can", "m", "Toplantı neden ertelendi?") }),
          Q(Q1, ["Bu yazarın bütün kitaplarını okudum.", "Kitabı aslında kütüphaneden almıştım.", "Hafta sonuna kadar bitirmiş olurum."], 2,
            "Savol: «Bu kitabı bana ne zaman geri verirsin?» (bu kitobni menga qachon qaytarasan?) — C: hafta oxirigacha oʻqib boʻlaman (shunda qaytaraman).", { audio: ask("Oya", "f", "Bu kitabı bana ne zaman geri verirsin?") }),
          Q(Q1, ["Seni yarın sabah erkenden ararım.", "Telefonum sessizdeydi, hiç duymadım.", "Yeni telefonumun kamerası çok iyi."], 1,
            "Savol: «Dün akşam neden telefonlarımı açmadın?» (kecha nega qoʻngʻiroqlarimga javob bermading?) — sabab: telefonim ovozsiz edi: B. A — vaʼda, sabab emas.", { audio: ask("Cem", "m", "Dün akşam neden telefonlarımı açmadın?") }),
          Q(Q1, ["Yeni evimiz metroya gerçekten çok yakın.", "Eski evimizde tam on yıl oturduk.", "Eşyaların yarısını şimdiden paketledik."], 2,
            "Savol: «Taşınma işleri ne durumda?» (koʻchish ishlari qay holatda?) — C: buyumlarning yarmini allaqachon joyladik.", { audio: ask("Ece", "f", "Taşınma işleri ne durumda?") }),
          Q(Q1, ["Bütçem el verirse eylülde gideceğim.", "Geçen yaz ailecek Antalya’daydık.", "Tatiller her zaman çok pahalı oluyor."], 0,
            "Savol: «Bu yaz tatile çıkmayı düşünüyor musun?» — A: byudjetim yetsa, sentabrda boraman. B — oʻtgan yil haqida.", { audio: ask("Tolga", "m", "Bu yaz tatile çıkmayı düşünüyor musun?") }),
          Q(Q1, ["Kardeşim benden üç yaş küçük ve çok çalışkan.", "Dün uzun uzun konuştuk, artık her şey yolunda.", "Kardeşim şu anda İzmir’de üniversite okuyor."], 1,
            "Savol: «Kardeşinle aranız düzeldi mi?» (ukang bilan munosabatingiz tuzaldimi?) — B: kecha uzoq gaplashdik, endi hammasi joyida.", { audio: ask("Gül", "f", "Kardeşinle aranız düzeldi mi?") }),
          Q(Q1, ["Sunumun konusu gerçekten çok ilginçti.", "Sunumlar genellikle yirmi dakika sürer.", "Elbette, yeter ki notlarını bana gönder."], 2,
            "Savol: «Sunumu benim yerime sen yapabilir misin?» (taqdimotni men oʻrnimga qila olasanmi?) — C: albatta, faqat qaydlaringni menga yubor.", { audio: ask("Kaan", "m", "Sunumu benim yerime sen yapabilir misin?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B2", o: DY,
        d: "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ "Selin Hanım": "f" }, [
          L("Selin Hanım", "Duygular, karşılaştığımız olaylara verdiğimiz hem zihinsel hem de bedensel tepkilerdir. Sevinç ya da merak kadar korku, üzüntü ve öfke de bu tepkilerin doğal bir parçasıdır."),
          L("Selin Hanım", "Gün içinde tek bir duygu yaşamayız; aynı saat içinde sevinçten kaygıya, kaygıdan rahatlamaya geçebiliriz."),
          L("Selin Hanım", "Bugün öfkeye odaklanacağız. Öfke kötü bir duygu değildir; bize bir sınırımızın aşıldığını ya da haksızlığa uğradığımızı haber veren bir işarettir."),
          L("Selin Hanım", "Öfkelendiğimizde beden hemen harekete geçer: kalp atışı hızlanır, kaslar gerilir, nefes sıklaşır. Beynin düşünen bölümü ise bir süreliğine geri planda kalır; bu yüzden öfkeyle verilen kararlar çoğu zaman pişmanlıkla sonuçlanır."),
          L("Selin Hanım", "Araştırmalar, bu ilk dalganın genellikle birkaç dakika içinde yatıştığını gösteriyor. Bu nedenle uzmanlar, tepki vermeden önce kısa bir ara vermeyi, derin nefes almayı ya da ortamdan kısa bir süreliğine uzaklaşmayı öneriyor."),
          L("Selin Hanım", "Öfkeyi bastırmak da çözüm değildir. Sürekli bastırılan öfke, baş ağrısı ve uykusuzluk gibi bedensel şikâyetlere dönüşebilir. Önemli olan, öfkeyi karşımızdakini suçlamadan ifade edebilmektir: «Sen hep geç kalıyorsun» yerine «Geç kaldığında kendimi önemsenmemiş hissediyorum» demek gibi.")
        ]),
        qs: [
          S("Konuşmacıya göre korku ve öfke de doğal duygular arasındadır.", 0, "Doğru: qoʻrquv, qaygʻu va gʻazab ham tabiiy reaksiyalar."),
          S("İnsan aynı gün içinde birbirinden farklı duygular yaşayabilir.", 0, "Doğru: bir soat ichida ham quvonchdan xavotirga oʻtish mumkin."),
          S("Konuşmacı öfkeyi, her zaman kaçınılması gereken olumsuz bir duygu olarak tanımlamaktadır.", 1, "Yanlış: «Öfke kötü bir duygu değildir» — chegarasi buzilganini bildiruvchi belgi."),
          S("Öfkelendiğimizde düşünerek karar verme yeteneğimiz güçlenir.", 1, "Yanlış: oʻylaydigan qism vaqtincha orqa planga oʻtadi."),
          S("Uzmanlar, öfkelenen kişinin hemen tepki vermesini önermektedir.", 1, "Yanlış: avval qisqa tanaffus, chuqur nafas tavsiya qilinadi."),
          S("Uzun süre bastırılan öfke bedensel sorunlara yol açabilir.", 0, "Doğru: bosh ogʻrigʻi va uyqusizlikka aylanishi mumkin.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
        o: ["Pahalı bir üyelik olmadan forma girmenin yolu", "Acele etmeden yapılan yolculukların değeri", "Gündelik bir ritüelin zihni dinlendirmesi", "Ekran süresini öğrenmeye dönüştürmek", "Hazır yemek yerine planlı beslenmenin kazancı", "Yeni bir dil öğrenmenin beklenmedik faydası"],
        audio: A({ Burak: "m", Leyla: "f", Emre: "m", Ayşe: "f" }, [
          L("Burak", "İki yıl boyunca her ay spor salonuna para ödedim ama ayda belki üç kez gidebildim. Sonunda üyeliğimi iptal ettim. Şimdi her sabah salonda, internetteki ücretsiz videolarla yarım saat çalışıyorum. Bir mat ve iki küçük dambıl dışında hiçbir şeye ihtiyacım yok; üstelik bu yıl hiç olmadığım kadar formdayım."),
          L("Leyla", "Her sabah işe gitmeden önce on beş dakikayı yalnızca kendime ayırıyorum. Kahvemi yavaşça demliyorum, pencerenin önüne oturup telefona hiç bakmadan içiyorum. Kahve çekirdeklerini mahalledeki küçük bir dükkândan alıyorum, ama asıl önemli olan kahve değil, o sessiz dakikalar. Günün geri kalanında çok daha sakin oluyorum."),
          L("Emre", "Oğlum tableti elinden bırakmıyordu ve bu konuda sürekli tartışıyorduk. Yasaklamak yerine birlikte bir dil öğrenme uygulaması seçtik. Şimdi günde yarım saat, oyun oynar gibi İngilizce kelimeler öğreniyor ve akşamları bana öğrendiklerini anlatıyor. Süre dolunca tableti kendisi kapatıyor."),
          L("Ayşe", "Geçen yaz İstanbul’dan Kars’a uçakla değil, trenle gitmeye karar verdim. Yolculuk bir buçuk gün sürdü. Pencereden değişen manzaraları izledim, kompartımandaki yaşlı bir çiftle saatlerce sohbet ettim. Varmak için değil, yolun kendisi için yolculuk yapmanın ne kadar güzel olduğunu o zaman anladım.")
        ]),
        qs: [
          S("1. konuşmacı (Burak)", 0, "Sport zali aʼzoligini bekor qilib, uyda bepul videolar bilan formaga kirgan: A."),
          S("2. konuşmacı (Leyla)", 2, "Har tongdagi 15 daqiqalik jim qahva odati uni tinchlantiradi: C. Qahva doʻkoni — chalgʻituvchi."),
          S("3. konuşmacı (Emre)", 3, "Oʻgʻlining planshet vaqtini til oʻrganishga aylantirgan: D. F — til oʻrganish, lekin gap ekran vaqti haqida."),
          S("4. konuşmacı (Ayşe)", 1, "Poyezdda shoshmasdan qilingan safarning qadri: B. Ortiqcha: E va F.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
        map: {
          w: 370, h: 200,
          gate: { t: "Giriş", x: 160, y: 184, w: 50, h: 16 },
          paths: [[70, 40, 300, 40], [300, 40, 300, 160], [300, 160, 70, 160], [70, 160, 70, 40], [185, 184, 185, 160]],
          marks: [{ t: "Göl", x: 185, y: 100, r: 34 }],
          boxes: [
            { l: "A", x: 82, y: 4, w: 58, h: 28 }, { l: "B", x: 156, y: 2, w: 58, h: 30 }, { l: "C", x: 230, y: 4, w: 58, h: 28 },
            { l: "D", x: 6, y: 46, w: 52, h: 50 }, { l: "E", x: 6, y: 104, w: 52, h: 50 },
            { l: "F", x: 312, y: 46, w: 52, h: 50 }, { l: "G", x: 312, y: 104, w: 52, h: 50 },
            { l: "H", x: 96, y: 170, w: 52, h: 26 }
          ],
          img: { src: "img/mock/b12-kroki.jpg", w: 1000, h: 562, alt: "Kroki: Göl Parkı — ortada Göl, çevresinde yürüyüş yolu, güneyde Giriş; A–H harfli binalar, B bir kuş gözlem kulesi" }
        },
        audio: A({ Oya: "f" }, [
          L("Oya", "Göl Parkı’na hoş geldiniz! Ana giriş parkın güneyinde. İçeri girer girmez solunuzda kalan küçük bina bisiklet kiralama noktası."),
          L("Oya", "Düz ilerleyince gölün çevresini dolaşan yürüyüş yoluna çıkacaksınız. Burada sola dönün ve yolun sonuna kadar batıya yürüyün."),
          L("Oya", "Köşeden kuzeye döndüğünüzde solunuzdaki ilk bina kafemiz. Kafeyi geçtikten sonra yine solunuzda kalan bina el sanatları atölyesi, ancak kış aylarında kapalı."),
          L("Oya", "Kuzeybatı köşesinden sağa, yani doğuya dönün. Solunuzda yan yana üç bina göreceksiniz; ortadaki, en yüksek olanı kuş gözlem kulesi."),
          L("Oya", "Yolun sonunda tekrar sağa dönüp güneye yürüyün. Solunuzdaki ilk bina açık hava sineması; yaz akşamları burada film gösteriliyor."),
          L("Oya", "Sinemanın hemen güneyindeki bina çocuk kütüphanesi; onun arkasında da çocuk oyun alanı var. Oradan girişe dönmek için yolu izlemeniz yeterli.")
        ]),
        qs: [
          S("Bisiklet kiralama", 7, "Kirishdan kirgach darhol chapdagi (gʻarbdagi) kichik bino: H."),
          S("Kafe", 4, "Gʻarbiy burchakdan shimolga burilganda chapdagi birinchi bino: E. D — hunarmandlik ustaxonasi (yopiq)."),
          S("Kuş gözlem kulesi", 1, "Shimoliy yoʻlda chapdagi uch binoning oʻrtadagisi, eng balandi: B."),
          S("Açık hava sineması", 5, "Shimoli-sharqiy burchakdan janubga yurganda chapdagi (sharqdagi) birinchi bino: F."),
          S("Çocuk kütüphanesi", 6, "Kinoteatrning darhol janubidagi bino: G; bolalar maydonchasi uning orqasida. Ortiqcha: A, C, D.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Tolga Bey’e göre duygusal açlığı fiziksel açlıktan ayıran özellik nedir?",
            ["Yavaş yavaş başlayıp her yiyecekle geçmesi", "Aniden başlayıp belirli bir yiyeceği istemesi", "Yalnızca akşam saatlerinde ortaya çıkması"], 1,
            "«Duygusal açlık aniden gelir ve hep belirli bir şeyi ister»: B. A — jismoniy ochlik.",
            { h: "1-suhbat · Hissiy ochlik", audio: A({ Sunucu: "f", Tolga: "m" }, [
              L("Sunucu", "Tolga Bey, birçok dinleyicimiz canı sıkıldığında ya da yorulduğunda kendini buzdolabının önünde bulduğunu söylüyor. Bu gerçek bir açlık mı?"),
              L("Tolga", "Çoğu zaman hayır. Buna duygusal açlık diyoruz. Fiziksel açlık yavaş yavaş başlar ve önünüze konan hemen her yiyecekle geçer. Duygusal açlık ise aniden gelir ve hep belirli bir şeyi ister: çikolata, cips, tatlı."),
              L("Sunucu", "Peki neden özellikle bu yiyecekleri istiyoruz?"),
              L("Tolga", "Çünkü şekerli ve yağlı yiyecekler beyinde kısa süreli bir rahatlama yaratıyor. Ama sorun çözülmediği için o rahatlama çabucak geçiyor, arkasından da çoğu zaman suçluluk duygusu geliyor."),
              L("Sunucu", "Ne önerirsiniz?"),
              L("Tolga", "Canınız bir şey çektiğinde on dakika bekleyin ve kendinize sorun: gerçekten aç mıyım, yoksa sıkılmış ya da gergin miyim? Bir de birkaç hafta boyunca ne yediğinizi ve o anda ne hissettiğinizi not edin. Çoğu insan kendi düzenini ilk kez böyle görüyor.")
            ]) }),
          Q("Tolga Bey dinleyicilere ne önermektedir?",
            ["Tatlıyı ve çikolatayı hayatından tamamen çıkarmayı", "Günde yalnızca iki öğün yemek yemeyi alışkanlık edinmeyi", "Yemeden önce biraz bekleyip duygularını sorgulamayı"], 2,
            "«On dakika bekleyin ve kendinize sorun»: C."),
          Q("Ece’ye göre bilinçli rüya nedir?",
            ["Kişinin rüya sırasında rüya gördüğünü fark etmesi", "Kişinin rüyasını uyandıktan sonra eksiksiz hatırlaması", "Kişinin uykusunda konuşup odada yürümesi"], 0,
            "«Rüya görürken rüyada olduğunu fark ediyorsun»: A. B — tushni eslab qolish, bu boshqa narsa.",
            { h: "2-suhbat · Ongli tush", audio: A({ Ece: "f", Cem: "m" }, [
              L("Ece", "Cem, bilinçli rüya diye bir şey duydun mu? Rüya görürken rüyada olduğunu fark ediyorsun ve bazen rüyayı yönlendirebiliyorsun."),
              L("Cem", "Bana biraz bilim kurgu gibi geldi. Bunu kim, nasıl kanıtlamış?"),
              L("Ece", "Laboratuvarda yapılan deneyler var. Uyuyan kişiler, rüyada olduklarını fark edince gözlerini önceden kararlaştırılmış bir biçimde sağa sola hareket ettiriyor ve cihazlar bu hareketi kaydediyor."),
              L("Cem", "İlginç. Peki bunu öğrenmek mümkün mü?"),
              L("Ece", "Okuduğuma göre gün içinde sık sık kendine «Şu an rüyada mıyım?» diye sormak gerekiyor. Mesela bir yazıyı okuyup başını çevirip tekrar okuyorsun; rüyada yazılar genellikle değişiyormuş. Bir de her sabah gördüğün rüyaları bir deftere yazmak öneriliyor."),
              L("Cem", "Ben önce rüyalarımı hatırlamayı öğreneyim, sonra bakarız.")
            ]) }),
          Q("Ece’nin anlattığı yöntemlerden biri hangisidir?",
            ["Yatmadan hemen önce bir bardak sıcak süt içmek", "Uyumadan önce uzun süre telefonla oyun oynamak", "Gün içinde bir yazıyı iki kez okuyup karşılaştırmak"], 2,
            "«Bir yazıyı okuyup başını çevirip tekrar okuyorsun»: C."),
          Q("Kaan Bey’e göre Dünya’nın dönmeye devam etmesinin nedeni nedir?",
            ["Güneş’in onu sürekli olarak itmesi", "Uzayda dönüşü yavaşlatan bir sürtünme olmaması", "Ay’ın çekim gücünün onu giderek hızlandırması"], 1,
            "«Uzayda dönüşü yavaşlatacak bir sürtünme yok»: B. A — Kaan Bey buni notoʻgʻri fikr deydi.",
            { h: "3-suhbat · Planetariyda", audio: A({ Gül: "f", Kaan: "m" }, [
              L("Gül", "Kaan Bey, çocuğum bana Dünya’nın neden döndüğünü sordu ve cevap veremedim. Güneş mi döndürüyor onu?"),
              L("Kaan", "Çok sık duyduğum bir düşünce, ama hayır. Dünya, milyarlarca yıl önce dönen bir gaz ve toz bulutundan oluştu; o dönüş hareketi bugüne kadar korundu. Uzayda dönüşü yavaşlatacak bir sürtünme olmadığı için de dönmeye devam ediyor."),
              L("Gül", "Peki bütün gezegenler aynı hızla mı dönüyor?"),
              L("Kaan", "Hayır. Merkür, Güneş’e çok yakın olduğu için Güneş’in güçlü çekimi onu zamanla frenlemiş. Bu yüzden Merkür’de bir gün, yani güneşin doğuşundan bir sonraki doğuşuna kadar geçen süre, yaklaşık yüz yetmiş altı Dünya günü sürüyor."),
              L("Gül", "İnanılmaz! Peki Venüs?"),
              L("Kaan", "Venüs daha da şaşırtıcı: hem çok yavaş dönüyor hem de diğer gezegenlerin çoğunun tersi yönde. Yani orada Güneş batıdan doğuyor.")
            ]) }),
          Q("Merkür’ün çok yavaş dönmesinin nedeni nedir?",
            ["Güneş’in güçlü çekiminin onu zamanla frenlemesi", "Yüzeyinin çok soğuk ve buzlarla kaplı olması", "Diğer gezegenlerden çok daha büyük olması"], 0,
            "«Güneş’in güçlü çekimi onu zamanla frenlemiş»: A.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Mehmet Bey": "m" }, [
          L("Mehmet Bey", "Bugün adını hemen hepimizin her gün farkında olmadan andığı bir bilgini konuşacağız: Harezmî. Telefonunuzdaki her uygulama, arama motorlarının sonuçları, hatta navigasyonun önerdiği yol, onun adından türeyen bir kavrama dayanıyor: algoritma."),
          L("Mehmet Bey", "Harezmî dokuzuncu yüzyılda yaşadı. Adı, bugün Özbekistan sınırları içinde kalan Harezm bölgesinden geliyor. Ne yazık ki hayatı hakkında bildiklerimiz oldukça sınırlı; doğum ve ölüm tarihleri bile kesin olarak bilinmiyor."),
          L("Mehmet Bey", "Bildiğimiz şu: Abbasi halifesi Me’mun döneminde Bağdat’taki Beytü’l-Hikme’de, yani bilgelik evinde çalıştı. Burası, farklı dillerden eserlerin çevrildiği ve tartışıldığı bir bilim merkeziydi."),
          L("Mehmet Bey", "En ünlü eseri, denklemlerin sistemli biçimde nasıl çözüleceğini anlatan kitabıdır. Kitabın adındaki «el-cebr» sözcüğü zamanla Avrupa dillerine geçerek bugünkü «cebir» teriminin kaynağı oldu. Harezmî bu kitabı soyut bir merak için değil, miras paylaşımı ve arazi ölçümü gibi gündelik sorunları çözmek için yazdığını belirtir."),
          L("Mehmet Bey", "Bir başka eserinde ise Hint rakamlarını ve sıfırı kullanan onluk konum sistemini anlattı. Bu eser on ikinci yüzyılda Latinceye çevrildiğinde, çevirinin başında yazarın adı «Algoritmi» biçiminde geçiyordu. «Algoritma» sözcüğü işte buradan doğdu."),
          L("Mehmet Bey", "Harezmî’nin çalışmaları matematikle de sınırlı değildi. Gök cisimlerinin konumlarını gösteren astronomi tabloları hazırladı ve yüzlerce şehrin, dağın ve nehrin koordinatlarını içeren bir coğrafya kitabı yazdı."),
          L("Mehmet Bey", "Sık yapılan bir hataya dikkat çekmek isterim: sıfırı Harezmî icat etmedi. Sıfır kavramı Hint matematikçileri tarafından geliştirilmişti; Harezmî’nin büyük katkısı, bu sistemi anlaşılır biçimde açıklayıp yaygınlaşmasını sağlamasıdır."),
          L("Mehmet Bey", "Kısacası Harezmî, başka kültürlerin bilgisini alıp onu sistemli hâle getiren ve gelecek kuşaklara aktaran bir köprüydü. Bugün bir problemi adım adım çözen her yöntem, bir anlamda onun mirasıdır.")
        ]),
        qs: [
          Q("Konuşmacıya göre Harezmî’nin hayatı hakkında ne söylenebilir?",
            ["Hayatının ayrıntıları pek çok kaynakta anlatılmıştır.", "Doğum ve ölüm tarihleri bile kesin olarak bilinmemektedir.", "Bütün hayatını Harezm bölgesinde geçirmiştir."], 1,
            "«Doğum ve ölüm tarihleri bile kesin olarak bilinmiyor»: B. C — u Bagʻdodda ishlagan."),
          Q("Beytü’l-Hikme nasıl bir yerdir?",
            ["Eserlerin çevrildiği ve tartışıldığı bir bilim merkezi", "Halifenin ailesiyle birlikte yaşadığı bir saray", "Yalnızca eski eserlerin saklandığı bir kütüphane"], 0,
            "«Farklı dillerden eserlerin çevrildiği ve tartışıldığı bir bilim merkezi»: A."),
          Q("Harezmî cebir kitabını hangi amaçla yazdığını belirtir?",
            ["Yalnızca matematikçilerin merakını gidermek için", "Halifenin astronomi çalışmalarına destek olmak için", "Miras ve arazi ölçümü gibi sorunları çözmek için"], 2,
            "«Miras paylaşımı ve arazi ölçümü gibi gündelik sorunları çözmek için»: C."),
          Q("«Algoritma» sözcüğü nasıl ortaya çıkmıştır?",
            ["Hint matematikçilerinin kullandığı bir terimden", "Latince çeviride yazarın adının geçtiği biçimden", "Harezmî’nin en sevdiği öğrencisinin adından"], 1,
            "Lotin tarjimasida muallif nomi «Algoritmi» deb yozilgan: B."),
          Q("Konuşmacıya göre sıfırla ilgili yaygın yanılgı nedir?",
            ["Sıfırın Harezmî tarafından icat edildiği", "Sıfırın yalnızca Avrupa’da kullanıldığı", "Sıfırın hiçbir zaman yaygınlaşmadığı"], 0,
            "«Sıfırı Harezmî icat etmedi» — uni hind matematiklari ishlab chiqqan: A."),
          Q("Konuşmacı Harezmî’yi en çok hangi yönüyle öne çıkarmaktadır?",
            ["Bütün bilimleri tek başına kuran bir dâhi olmasıyla", "Başka kültürlerin bilgisini sistemleştiren bir köprü olmasıyla", "Avrupa’ya yerleşip orada eserler veren bir bilgin olmasıyla"], 1,
            "«Başka kültürlerin bilgisini alıp onu sistemli hâle getiren… bir köprüydü»: B.")
        ]
      }
    ]
  },
  r: {
    min: 60,
    parts: [
      {
        t: "1-qism · Boʻsh joylar", k: "mc", lv: "B2",
        d: "Boʻsh joylarni (1–6) soʻzlar bilan toʻldiring (A–H). Ikkitasi ortiqcha.",
        title: "Tarihin Sıfır Noktası: Göbeklitepe",
        text: "Şanlıurfa’nın yaklaşık on beş kilometre kuzeydoğusunda bulunan Göbeklitepe, insanlık tarihine ilişkin bildiklerimizi (1) ___ bir keşiftir. Yaklaşık on iki bin yıl önce inşa edilen bu yapılar, bilinen en eski anıtsal tapınak alanı olarak kabul ediliyor. Bu yaşıyla Göbeklitepe, İngiltere’deki ünlü Stonehenge’den yaklaşık altı bin yıl daha (2) ___.\n\nAlanda, yüksekliği beş metreye varan, T biçiminde dikilmiş taşlar bulunuyor. Bu taşların üzerine tilki, yaban domuzu, yılan ve akbaba gibi hayvanların kabartmaları (3) ___. Bazı taşlarda kollar ve eller de açıkça görülebildiği için uzmanlar, bu dikili taşların insan bedenini simgelediğini düşünüyor.\n\nGöbeklitepe’yi bu kadar önemli kılan, yapıldığı dönemdir. Uzun süre, insanların önce yerleşik hayata geçip tarım yaptığı, tapınakları ise (4) ___ inşa ettiği düşünülüyordu. Oysa Göbeklitepe’yi yapanlar henüz tarım yapmayan avcı-toplayıcılardı. Bu da büyük bir ortak inanç projesinin, yerleşik hayatın sonucu değil, belki de (5) ___ olabileceğini gösteriyor.\n\nKazılar 1995 yılında başladı ve alan 2018’de UNESCO Dünya Mirası Listesi’ne alındı. Ancak uzmanlara göre bugüne kadar alanın yalnızca küçük bir bölümü gün ışığına çıkarıldı; yani Göbeklitepe’nin (6) ___ hâlâ toprağın altında.",
        o: ["işlenmiştir", "doğrulayan", "sırlarının büyük kısmı", "eskidir", "ancak daha sonra", "altüst eden", "başlatıcısı", "yenidir"],
        qs: [
          S("1. boşluk", 5, "«Bildiklerimizi altüst eden bir keşif» — bilganlarimizni ostin-ustun qilgan kashfiyot. «Doğrulayan» — matn mazmuniga zid."),
          S("2. boşluk", 3, "«Altı bin yıl daha eskidir» — olti ming yil qadimiyroq. «Yenidir» — 12 ming yil oldin qurilgani uchun notoʻgʻri."),
          S("3. boşluk", 0, "«Kabartmaları işlenmiştir» — boʻrtma tasvirlar oʻyilgan."),
          S("4. boşluk", 4, "«Tapınakları ise ancak daha sonra inşa ettiği» — ibodatxonalarni faqat keyinroq qurgan."),
          S("5. boşluk", 6, "«Sonucu değil, belki de başlatıcısı» — natijasi emas, balki boshlovchisi."),
          S("6. boşluk", 2, "«Sırlarının büyük kısmı hâlâ toprağın altında» — sirlarining katta qismi hali yer ostida. Ortiqcha: «doğrulayan», «yenidir».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
        o: [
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
        qs: [
          S("PIRIL EV — Haftalık ya da aylık düzenli ev temizliği. Temizlik malzemeleri ekibimizden, siz yalnızca kahvenizi için.", 7, "Haftalik yoki oylik muntazam uy tozalash: H."),
          S("HABLA — Yetişkinlere özel yoğun İspanyolca kursu. On iki haftada günlük konuşma düzeyi; sınıflarımız en fazla sekiz kişilik.", 0, "12 haftada (taxminan 3 oy) ispan tilida kundalik suhbat: A."),
          S("AN’I YAKALA — Düğün, nişan ve doğum günleri için profesyonel fotoğraf ve kısa film çekimi. Yıpranmış eski fotoğraflarınızı da onarıyoruz.", 5, "Toʻy uchun foto va video: F. Eski suratlarni taʼmirlash — I (raqamli albom) bilan bir xil emas."),
          S("PATİ OTEL — Siz yokken dostlarınız bizde! Kedi ve köpekler için günlük bakım, oyun alanı ve size her akşam bir fotoğraf.", 1, "Siz yoʻqligingizda mushuk va itlarga qarash: B."),
          S("MİNİK ADIMLAR — Akşam saatlerinde çocuklarınıza evinizde bakım: ödev desteği, oyun ve yemek. Bakıcılarımız deneyimli ve belgeli.", 6, "Kechki paytda bolaga uyda qarash: G."),
          S("TEKER USTASI — Vites, fren ve zincir ayarı aynı gün teslim. Cumartesi ve pazar günleri de açığız.", 2, "Velosiped vitesini oʻsha kuni tuzatish, dam olish kunlari ham ochiq: C."),
          S("DÜNYA SOFRASI — Her hafta başka bir ülkenin mutfağı: Meksika, Japonya, Hindistan… Malzemeler bizden, öğrendiğiniz tarifler sizin.", 4, "Har hafta boshqa mamlakat oshxonasi: E."),
          S("GÜVEN NAKLİYAT — Şehirler arası taşımacılık. Paketleme ekibimiz ve sigortalı araçlarımızla eşyalarınız emin ellerde.", 3, "Shaharlararo koʻchish, joylash jamoasi bilan: D. Ortiqcha: I va J.")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
        title: "Aklımızı Yanıltan Kısa Yollar",
        o: ["Kalabalığa Uymanın Rahatlığı", "Reklamlarda Renklerin Gizli Dili", "Kendi Görüşümüzü Doğrulayan Bilgilerin Peşinde", "Az Bilenin Fazla Güveni", "Harcananı Kurtarma Çabasının Bedeli", "Uykusuzluğun Kararlarımıza Etkisi", "Akılda Kalanın Gerçek Sanılması", "İlk Duyulan Rakamın Gölgesi"],
        qs: [
          S("Bir konuda fikrimizi bir kez oluşturduktan sonra, farkında olmadan yalnızca o fikri destekleyen haberleri okur, karşıt görüşleri ise ya görmezden gelir ya da hemen kusurlu buluruz. Sosyal medya akışları bu eğilimi daha da güçlendirir; çünkü bize zaten beğendiğimiz türden içerikleri gösterir. Sonuçta yanılmış olsak bile kendimizi her geçen gün daha haklı hissederiz.", 2,
            "Faqat oʻz fikrimizni tasdiqlaydigan maʼlumotni izlaymiz: C.", { h: "I. paragraf" }),
          S("Bir mağazada etiketi «2.000 TL yerine 1.200 TL» olan bir ceket gördüğünüzde, 1.200 lira size makul gelebilir. Oysa ceketin gerçek değeri hakkında hiçbir fikriniz yoktur; zihniniz yalnızca ilk gördüğü sayıyı bir ölçü olarak kullanmıştır. Araştırmalar, tamamen rastgele bir sayının bile sonraki tahminlerimizi etkileyebildiğini gösteriyor.", 7,
            "Birinchi koʻrilgan raqam keyingi baholarga taʼsir qiladi: H. Reklama haqida gap bor, lekin ranglar haqida emas (B — chalgʻituvchi).", { h: "II. paragraf" }),
          S("Sıkıcı bir filmin ilk yarısını izledikten sonra, «Bilete para verdim» diyerek sonuna kadar oturan çok kişi vardır. Oysa harcanan para geri gelmeyecektir; kalmak yalnızca bir saat daha kaybetmek demektir. Aynı düşünce hatası, başarısız olduğu belli olan bir projeye yıllarca yatırım yapmaya devam eden şirketlerde de görülür.", 4,
            "Sarflangan pul va vaqtni «qutqarish» uchun yanada koʻproq yoʻqotish: E.", { h: "III. paragraf" }),
          S("Uçak kazaları haberlerde uzun süre konuşulduğu için birçok insan uçmaktan, araba kullanmaktan daha çok korkar. Oysa istatistiklere göre kara yolu yolculuğu çok daha risklidir. Zihnimiz, bir olayın ne kadar sık yaşandığını, onu ne kadar kolay hatırlayabildiğimize göre tahmin eder; çarpıcı ve duygusal görüntüler de bu yüzden gerçeğinden büyük görünür.", 6,
            "Esda qolgani haqiqat deb hisoblanadi: G.", { h: "IV. paragraf" }),
          S("Yeni bir şehirde iki lokantadan birini seçmeniz gerektiğini düşünün: biri bomboş, diğerinin önünde uzun bir kuyruk var. Çoğumuz hiç düşünmeden kuyruğa gireriz. Belirsizlik anlarında başkalarının davranışını doğru bilgi sayarız. Bu bazen işe yarar, ama herkes aynı yanlışı yaptığında hata da büyüyerek yayılır.", 0,
            "Olomonga ergashish qulayligi: A.", { h: "V. paragraf" }),
          S("Psikologlar ilginç bir durumu defalarca gözlemlemiştir: bir alanda en az bilgiye sahip olanlar, çoğu zaman kendi becerilerini en çok abartanlardır. Bunun nedeni, hatalarını fark edebilmek için gereken bilginin de onlarda bulunmamasıdır. Uzmanlar ise tam tersine, konunun ne kadar karmaşık olduğunu bildikleri için kendilerini olduğundan daha az yetkin görebilir.", 3,
            "Kam biladiganning ortiqcha ishonchi: D. Ortiqcha: B va F.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "C1", o: DYV,
        d: "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
        title: "Dijital Kimlik: Kimin Elinde?",
        text: "Bugün çevrim içi dünyada kim olduğumuzu kanıtlamak için çoğunlukla kullanıcı adı ve şifre kullanıyoruz. Bu bilgiler bankaların, devlet kurumlarının ya da şirketlerin merkezi veri tabanlarında saklanıyor. Sorun şu ki bu veri tabanları, içerdikleri bilgi nedeniyle saldırganların en çekici hedefleri arasında yer alıyor. Tek bir sızıntı, milyonlarca kişinin adını, adresini ve kimlik numarasını aynı anda açığa çıkarabiliyor.\n\nBlokzincir teknolojisi bu soruna farklı bir yanıt öneriyor. Blokzincir, tek bir merkezde değil, ağdaki çok sayıda bilgisayarda aynı anda tutulan bir kayıt defteridir. Bilgiler «blok» adı verilen birimler hâlinde saklanır ve her blok, şifreleme yöntemleriyle bir öncekine bağlanır. Bir kaydı değiştirmek isteyen kişinin, o kayıttan sonraki bütün blokları ve ağdaki kopyaların çoğunu aynı anda değiştirmesi gerekir; bu da pratikte neredeyse imkânsızdır. Sistemin güvenilirliği, tek bir sunucuya duyulan güvenden değil, ağın kendisinden kaynaklanır.\n\nBu teknolojiye dayanan «öz egemen kimlik» yaklaşımında, kimlik bilgileri kurumların değil, kişinin kendi dijital cüzdanında saklanır. Üniversite diplomayı, devlet ise kimlik bilgisini dijital olarak imzalar; kişi bu belgeleri gerektiğinde kendisi sunar. Yaklaşımın en dikkat çekici yanı «seçici ifşa» ilkesidir: örneğin bir kişi, doğum tarihini hiç göstermeden yalnızca on sekiz yaşından büyük olduğunu kanıtlayabilir. Böylece üçüncü taraflarla paylaşılan veri miktarı en aza iner.\n\nBazı ülkeler dijital kimlik alanında uzun süredir deneyim biriktiriyor. Estonya’da vatandaşlar dijital kimlik kartlarıyla belgeleri imzalayabiliyor, vergilerini ödeyebiliyor ve birkaç saat içinde çevrim içi şirket kurabiliyor; ülke, kayıtların değiştirilmediğini doğrulamak için zincirleme bir doğrulama teknolojisinden de yararlanıyor. Hindistan’daki Aadhaar projesi ise bir milyardan fazla kişinin biyometrik verisini içeren dünyanın en büyük dijital kimlik sistemlerinden biri. Ancak Aadhaar merkezi bir yapıyla çalıştığı için dağıtık sistemlerden farklı güvenlik riskleri taşıyor.\n\nYine de blokzincir tabanlı kimlikler her sorunu çözmüyor. Avrupa Birliği’nin veri koruma kuralları, kişilere verilerinin silinmesini isteme hakkı tanır; oysa blokzincirin temel özelliği, kayıtların değiştirilememesidir. Bu gerilimi azaltmak için kişisel verilerin zincirin dışında tutulması, zincire yalnızca bu verilerin doğruluğunu gösteren kanıtların yazılması öneriliyor; ancak tartışma sürüyor. Dijital cüzdanının anahtarını kaybeden birinin kimliğine nasıl yeniden ulaşacağı da henüz net bir yanıt bulmuş değil. Üstelik bu alanda uluslararası düzeyde ortak bir yasal çerçeve bulunmuyor; bu da aynı teknolojinin ülkeden ülkeye birbiriyle uyumsuz biçimlerde uygulanmasına yol açıyor.\n\nSonuç olarak teknoloji, tek başına güven inşa edemez. Dijital kimliğin gerçekten kişinin elinde olabilmesi için sağlam yasalara, kullanıcıları bilgilendiren eğitimlere ve teknolojiyle arası iyi olmayanları dışarıda bırakmayan tasarımlara ihtiyaç var.",
        qs: [
          Q("Yazara göre merkezi veri tabanlarının temel zayıflığı nedir?",
            ["Kullanıcıların şifrelerini sık sık unutması", "Tek bir sızıntının pek çok kişinin verisini açığa çıkarması", "Devletlerin bu sistemleri hiçbir zaman denetlememesi", "Verilerin yalnızca kâğıt üzerinde saklanması"], 1,
            "«Tek bir sızıntı, milyonlarca kişinin… bilgisini aynı anda açığa çıkarabiliyor»: B."),
          Q("Metinde sözü edilen «seçici ifşa» ne anlama gelmektedir?",
            ["Kurumların hangi kişilere hizmet vereceğini seçmesi", "Devletin kimlik kartlarını yalnızca belirli kişilere vermesi", "Kişinin yalnızca gereken bilgiyi kanıtlayıp gerisini saklaması", "Ağdaki bazı blokların zaman zaman silinebilmesi"], 2,
            "Tugʻilgan sanani koʻrsatmasdan faqat 18 yoshdan katta ekanini isbotlash: C."),
          Q("Estonya ile Aadhaar arasındaki farkla ilgili hangisi söylenebilir?",
            ["Aadhaar merkezi yapısı nedeniyle farklı riskler taşır.", "Estonya’nın sistemi yalnızca yabancılar için geçerlidir.", "Aadhaar hiçbir biyometrik veriye dayanmamaktadır.", "İki sistem de yalnızca vergi ödemek için kullanılır."], 0,
            "«Aadhaar merkezi bir yapıyla çalıştığı için… farklı güvenlik riskleri taşıyor»: A."),
          Q("Silinme hakkıyla ilgili gerilim nasıl azaltılmaya çalışılmaktadır?",
            ["Blokzincirin bazı ülkelerde tamamen yasaklanmasıyla", "Kullanıcıların hiçbir veriyi paylaşmamasıyla", "Bütün zincirin her yıl yeniden yazılmasıyla", "Kişisel verilerin zincir dışında tutulmasıyla"], 3,
            "Shaxsiy maʼlumot zanjirdan tashqarida, zanjirda faqat isbot: D."),
          S("Blokzincirde bir kaydı değiştirmek için tek bir kopyayı düzeltmek yeterlidir.", 1, "Yanlış: keyingi barcha bloklar va koʻp nusxalarni bir vaqtda oʻzgartirish kerak."),
          S("Estonya’da vatandaşlar şirket kurma işlemlerini çevrim içi yapabilmektedir.", 0, "Doğru: bir necha soatda onlayn kompaniya ochish mumkin."),
          S("Aadhaar sistemine kayıtlı kişilerin çoğu bu sistemden memnundur.", 2, "Verilmemiş: mamnunlik haqida gap yoʻq."),
          S("Dijital cüzdanının anahtarını kaybeden kişi kimliğine ulaşmakta sorun yaşayabilir.", 0, "Doğru: bu savolga hali aniq javob topilmagan."),
          S("Blokzincir tabanlı kimlikler için dünya genelinde ortak bir yasal çerçeve oluşturulmuştur.", 1, "Yanlış: xalqaro umumiy huquqiy asos yoʻq.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
        title: "Kalabalıklar İçinde Yalnız",
        text: "A) Yalnızlık, yalnız olmakla aynı şey değildir. Psikologlar yalnızlığı, kişinin sahip olmak istediği ilişkiler ile gerçekte sahip olduğu ilişkiler arasındaki boşluğun acı veren farkındalığı olarak tanımlar. Bu nedenle bir insan kalabalık bir ailenin ortasında kendini yalnız hissedebilirken, tek başına yaşayan biri hayatından son derece memnun olabilir. Belirleyici olan, ilişkilerin sayısından çok, kişinin onları nasıl deneyimlediğidir.\n\nB) Uzun süren yalnızlık yalnızca ruh hâlini değil, bedeni de etkiler. Araştırmalar kronik yalnızlığın kalp hastalıkları, zayıflayan bağışıklık sistemi ve depresyon riskiyle ilişkili olduğunu gösteriyor. Bazı araştırmacılar, sosyal bağları zayıf olmanın erken ölüm riski üzerindeki etkisini, günde on beş sigara içmenin etkisiyle karşılaştırıyor. Uzmanlara göre bunun bir nedeni, yalnızlığın vücudu sürekli bir tehlike hâlindeymiş gibi tetikte tutması ve stres hormonlarını yükseltmesidir.\n\nC) Yalnızlığın neden yaygınlaştığına dair birçok açıklama var. Şehirleşme, insanları ailelerinden ve doğdukları topluluklardan uzaklaştırıyor; iş için başka şehirlere taşınmak sıradan hâle geliyor. Pek çok ülkede tek kişilik hanelerin oranı hızla artıyor. Yüz yüze görüşmelerin yerini giderek daha fazla ekran üzerinden kurulan iletişim alıyor. Ortaya çıkan tablo çelişkili: insanlık tarihinin en bağlantılı döneminde, kendini yalnız hisseden insanların sayısı da artıyor.\n\nD) Bazı hükümetler yalnızlığı artık bireysel bir dert değil, bir halk sağlığı meselesi olarak görüyor. Birleşik Krallık 2018’de, Japonya ise 2021’de bu konudan sorumlu bir bakanlık görevi oluşturdu. Bazı ülkelerde doktorlar, yalnız hastalarına ilaç yazmanın yanında onları koro, bahçe grubu ya da gönüllülük projeleri gibi topluluk etkinliklerine yönlendiriyor. «Sosyal reçete» adı verilen bu uygulamanın, hem hastaların ruh hâlini iyileştirdiği hem de sağlık hizmetlerine olan yükü azalttığı bildiriliyor.\n\nE) Bireysel düzeyde ise çözüm çoğu zaman sanıldığından daha küçük adımlardan geçiyor. Araştırmacılar, ilişkilerin sayısından çok niteliğinin önemli olduğunu vurguluyor. Komşuyla selamlaşmak, her sabah aynı fırıncıyla birkaç cümle konuşmak ya da haftada bir gönüllü çalışmak gibi küçük ama düzenli temaslar, aidiyet duygusunu güçlendiriyor. Kısacası yalnızlığa karşı mücadele, yalnızca bireylerin değil, mahallelerin, iş yerlerinin ve şehirlerin de sorumluluğunda.",
        qs: [
          Q("A paragrafına göre yalnızlık nedir?",
            ["Uzun bir süre boyunca kimseyle görüşmemek", "Kalabalık ve gürültülü yerlerden hoşlanmamak", "Ailesinden uzakta, tek başına yaşamak", "İstenen ve yaşanan ilişkiler arasındaki boşluk"], 3,
            "«Sahip olmak istediği ilişkiler ile gerçekte sahip olduğu ilişkiler arasındaki boşluğun… farkındalığı»: D."),
          Q("C paragrafında sözü edilen çelişki nedir?",
            ["Bağlantının hiç olmadığı kadar artmasına rağmen yalnızlığın da artması", "Şehirler büyüdükçe nüfuslarının giderek azalması", "Aileler kalabalıklaştıkça üyelerinin birbirinden uzaklaşması", "Teknoloji pahalılaşmasına rağmen daha çok insanın ona ulaşması"], 0,
            "«En bağlantılı döneminde, kendini yalnız hisseden insanların sayısı da artıyor»: A."),
          Q("«Sosyal reçete» uygulamasında doktorlar ne yapmaktadır?",
            ["Yalnız hastalara daha güçlü ilaçlar yazmaktadır.", "Hastaların telefon kullanma süresini sınırlamaktadır.", "Hastaları topluluk etkinliklerine yönlendirmektedir.", "Hastaları uzun süre hastanede gözlem altında tutmaktadır."], 2,
            "Koro, bogʻ guruhi, koʻngillilik loyihalariga yoʻnaltirish: C."),
          S("Yalnızlığın sağlığa etkisinin zararlı bir alışkanlıkla karşılaştırılması", 1, "B xatbosh — kuniga 15 ta sigaret bilan solishtirish."),
          S("Devletlerin yalnızlığı bir kamu meselesi olarak ele alması", 3, "D xatbosh — Buyuk Britaniya va Yaponiya."),
          S("Küçük ama düzenli gündelik temasların değeri", 4, "E xatbosh. Ortiqcha: A va C.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Üyesi olduğunuz spor merkezinin müdürlüğünden bir e-posta aldınız:\n\n«Sayın Üyemiz,\n\nSpor merkezimiz, soyunma odalarının yenilenmesi ve yeni ekipmanların kurulması nedeniyle önümüzdeki ayın başından itibaren beş hafta boyunca kapalı kalacaktır.\n\nBu süre içinde üyelerimiz için bazı seçenekler planlıyoruz: parkta açık hava dersleri, yakındaki bir spor salonunda indirimli giriş ya da çevrim içi canlı dersler. Hangi seçeneği tercih edersiniz? Yenileme sırasında başka nelerin değişmesini istersiniz? Görüşleriniz bizim için çok değerli.\n\nSpor Merkezi Müdürlüğü»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "Shu sport markaziga birga qatnaydigan doʻstingiz Kerem’ga xat yozing: yopilish haqida nima his qilyapsiz va qaysi variantni tanlaysiz.",
        tr: "Spor merkezine birlikte gittiğiniz arkadaşınız Kerem’e kısa bir e-posta yazınız. Merkezin kapanmasıyla ilgili duygularınızı belirtiniz ve hangi seçeneği tercih ettiğinizi nedeniyle birlikte yazınız.",
        m: "Selam Kerem! Spor merkezinden gelen e-postayı okudun mu? Beş hafta kapalı kalacakmış. Açıkçası biraz üzüldüm, çünkü tam formumu yakalamıştım. Bence en iyisi parktaki açık hava dersleri; hem temiz hava alırız hem de birlikte gidebiliriz. Çevrim içi dersler bana pek uygun değil, çünkü evde çalışamıyorum. Sen hangisini seçeceksin? Görüşmek üzere!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|kerem"], ["His-tuygʻu", "üzül|sevin|endişe|şaşır|kızgın|mutlu|maalesef|ne yazık"], ["Tanlov va sabab", "tercih|bence|seçe|en iyisi|çünkü|park|çevrim içi|salon"], ["Savol", "sen hangisini|sence|sen de|sen ne"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Sport markazi rahbariyatiga rasmiy xat yozing: yopilish haqidagi fikringiz, qaysi variantni afzal koʻrishingiz va taʼmirda yana nimalar oʻzgarishini xohlashingiz.",
        tr: "Spor Merkezi Müdürlüğüne resmî bir e-posta yazınız. Bu durumla ilgili duygularınızı ve hangi seçeneği tercih ettiğinizi belirtiniz; yenileme sırasında başka nelerin değişmesini istediğinizi önerileriyle açıklayınız.",
        m: "Sayın Spor Merkezi Müdürlüğü,\n\nMerkezimizin yenilenmesiyle ilgili e-postanız için teşekkür ederim. Soyunma odalarının yenilenmesine çok sevindim, çünkü özellikle duşlar uzun zamandır yetersizdi. Ancak beş haftalık bir aranın, benim gibi düzenli spor yapan üyeler için oldukça uzun olduğunu ve emeklerimizin boşa gitmesinden endişe ettiğimizi de belirtmek isterim.\n\nSunduğunuz seçenekler arasında parkta yapılacak açık hava derslerini tercih ediyorum. Bu dersler hem üyeleri bir araya getirir hem de ek bir maliyet gerektirmez. Üstelik açık havada spor yapmak birçok üye için yeni ve eğlenceli bir deneyim olacaktır. Hava koşulları uygun olmadığında ise çevrim içi derslerin devreye girmesi iyi bir çözüm olabilir.\n\nYenileme sırasında bazı değişiklikler yapılmasını da rica ediyorum. Hafta sonu çalışma saatlerinin uzatılması, ağırlık bölümüne daha fazla ekipman eklenmesi ve otoparkın genişletilmesi pek çok üyenin işini kolaylaştıracaktır.\n\nİlginiz için şimdiden teşekkür ederim.\n\nSaygılarımla,\nDeniz Kaya",
        need: [["Rasmiy murojaat", "sayın|değerli|müdürlüğü"], ["Fikr-tuygʻular", "sevindim|üzüldüm|memnun|endişe|ancak|maalesef|ne yazık ki"], ["Tanlov va sabab", "tercih|seçenek|çünkü|hem|uygun"], ["Takliflar", "rica|öner|uzatılması|eklenmesi|genişletilmesi|olmalı|gerek"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar|teşekkür ederim"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Forumga post yozing: «Maktablarda gʻazabni boshqarish va empatiya kabi hissiy koʻnikmalar majburiy fan sifatida oʻqitilishi kerakmi?» Fikringizni dalil va misollar bilan asoslang.",
        tr: "Eğitim üzerine bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Okullarda öfke yönetimi ve empati gibi duygusal beceriler zorunlu bir ders olarak okutulmalı mı?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Duygular da öğrenilir mi?\n\nMerhaba arkadaşlar! Bir öğretmen olarak bu konuyu uzun zamandır düşünüyorum ve görüşlerimi paylaşmak istiyorum.\n\nBence öfke yönetimi ve empati gibi beceriler okullarda mutlaka öğretilmeli. Çünkü çocuklar matematik ve fen öğrenirken duygularıyla baş etmeyi çoğu zaman tek başına öğrenmek zorunda kalıyor. Örneğin benim sınıfımda, sinirlendiğinde arkadaşlarına bağıran bir öğrenci vardı. Birkaç hafta boyunca nefes alma ve duygularını kelimelerle ifade etme üzerine çalıştık; sonunda kavgalar belirgin biçimde azaldı. Ayrıca empati, zorbalığı önlemenin en etkili yollarından biri. Başkasının ne hissettiğini anlayabilen bir çocuk, sınıf arkadaşını kolay kolay dışlamaz ya da onunla alay etmez. Bu beceriler, ileride iş hayatında ve aile ilişkilerinde de onlara büyük bir avantaj sağlar.\n\nÖte yandan bu dersin zorunlu olmasına karşı çıkanların da haklı olduğu noktalar var. Duygular bir sınavla ölçülemez; not verilen bir ders, öğrencileri samimi olmaya değil, doğru cevabı ezberlemeye yöneltebilir. Üstelik her öğretmen bu konuda eğitim almış değil ve yanlış yürütülen bir ders yarardan çok zarar getirebilir.\n\nSonuç olarak bence bu beceriler okulda öğretilmeli, ama klasik bir ders gibi değil. Not verilmeyen, oyunlara ve gerçek durumlara dayanan, eğitimli öğretmenlerin yürüttüğü haftalık atölyeler en doğru yol olabilir.\n\nSiz ne düşünüyorsunuz? Yorumlarda buluşalım!",
        need: [["Mavzu", "duygu|öfke|empati|okul|ders"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Dalil va misol", "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"], ["Ikkinchi tomon", "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"], ["Oʻquvchiga murojaat", "siz ne düşünüyorsunuz|sizce|yorum|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
        qs: [
          { q: "Sinirlendiğinizde kendinizi nasıl sakinleştirirsiniz?", kw: "sinir|öfke|sakin|nefes|yürü|müzik|su|konuş|bekle|dışarı|genellikle",
            m: "Sinirlendiğimde önce hiçbir şey söylemeden birkaç kez derin nefes alıyorum. Eğer mümkünse kısa bir yürüyüşe çıkıyorum ya da kulaklığımı takıp sakin bir müzik dinliyorum. Sakinleştikten sonra konuşmak her zaman daha iyi sonuç veriyor." },
          { q: "Boş zamanlarınızı genellikle nasıl değerlendirirsiniz?", kw: "boş zaman|kitap|spor|arkadaş|film|yürü|müzik|aile|hafta sonu|genellikle",
            m: "Boş zamanlarımda genellikle kitap okuyorum ya da arkadaşlarımla buluşuyorum. Hafta sonları ailemle birlikte şehir dışına, doğaya çıkmayı çok seviyorum. Akşamları da bazen yeni bir film izleyip biraz dinleniyorum." },
          { q: "Sizi en son ne mutlu etti?", kw: "mutlu|sevin|geçen|dün|hafta|aile|arkadaş|haber|başar|hediye|çünkü",
            m: "Geçen hafta beni en çok mutlu eden şey, kardeşimin üniversite sınavını kazandığını öğrenmek oldu. Uzun zamandır çok çalışıyordu. Bütün aile bir araya gelip akşam yemeğinde bu başarıyı kutladık." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["evantrenman", "sporsalonu"], lv: "B1",
        d: "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|ev|salon|video|bilgisayar|antrenör|ağırlık|mat|spor|egzersiz|yalnız|birlikte|birinci|ikinci|farklı",
            m: "Birinci resimde evinin salonunda spor yapan genç bir adam görüyorum. Yere bir mat sermiş ve dizüstü bilgisayardaki bir egzersiz videosunu izleyerek çalışıyor. İkinci resimde ise kalabalık bir spor salonu var. Bir antrenör, ağırlık kaldıran bir kadına yardım ediyor. Birinci resimde kişi yalnız ve kendi kendine çalışıyor, ikincisinde ise bir uzmanın desteği ve bol ekipman var." },
          { q: "Siz spor yapmayı evde mi, yoksa salonda mı tercih edersiniz? Neden?", kw: "ev|salon|tercih|çünkü|zaman|para|antrenör|motivasyon|rahat|ekipman",
            m: "Ben spor salonunu tercih ederim, çünkü evde kendimi motive edemiyorum. Salonda başka insanları çalışırken görmek bana enerji veriyor. Ayrıca bir antrenörün hareketlerimi düzeltmesi sakatlanma riskini azaltıyor." },
          { q: "Sizce insanlar neden spora başlayıp kısa sürede bırakıyor?", kw: "motivasyon|zaman|yorgun|sonuç|hedef|sabır|alışkanlık|bence|çünkü|hemen",
            m: "Bence insanlar çok hızlı sonuç bekliyor. İlk haftalarda büyük bir değişiklik göremeyince hayal kırıklığına uğruyorlar. Ayrıca çoğu kişi kendine fazla zor hedefler koyuyor ve kısa sürede yorulup vazgeçiyor." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["kalabalikyalniz"], lv: "B2",
        d: "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce insanlar kalabalıklar içinde neden yalnız hissedebilir?", "Siz kendinizi yalnız hissettiğinizde ne yaparsınız?", "Teknoloji insanları birbirine yaklaştırıyor mu, yoksa uzaklaştırıyor mu?"],
            kw: "yalnız|kalabalık|kafe|telefon|arkadaş|sohbet|teknoloji|sosyal medya|yakın|uzak|aile|ilişki|konuş|ekran",
            m: "Resimde kalabalık bir kafe görüyorum. Masaların çoğunda arkadaş grupları oturmuş, gülerek sohbet ediyor. Ama köşedeki bir masada genç bir kadın tek başına oturuyor ve telefonuna bakıyor. Yüzünde biraz hüzünlü bir ifade var.\n\nBence insanlar kalabalıklar içinde de yalnız hissedebilir, çünkü yalnızlık etrafımızdaki insan sayısıyla değil, kurduğumuz bağların derinliğiyle ilgilidir. Yeni bir şehre taşınan ya da kendini anlaşılmamış hisseden biri, yüzlerce insanın arasında bile yalnız olabilir.\n\nBen kendimi yalnız hissettiğimde genellikle eski bir arkadaşımı arıyorum ya da ailemi ziyaret ediyorum. Bazen de dışarı çıkıp yürüyorum, çünkü hareket etmek ruh hâlimi değiştiriyor.\n\nTeknolojinin iki yönlü bir etkisi olduğunu düşünüyorum. Bir yandan başka ülkelerdeki sevdiklerimizle her gün görüntülü konuşabiliyoruz; bu büyük bir şans. Öte yandan yanımızdaki insanlarla konuşmak yerine ekranlara bakıyoruz. Sonuç olarak teknoloji bizi uzaktakilere yaklaştırırken, yakındakilerden uzaklaştırabiliyor." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
        qs: [
          { q: "«Dört günlük çalışma haftası yaygınlaştırılmalı mı?»",
            pro: ["Dinlenen çalışanlar daha verimli ve daha az hasta olur.", "Aileye ve kişisel gelişime daha çok zaman kalır.", "İşe gidiş gelişin azalması trafiği ve çevre kirliliğini azaltır."],
            con: ["Hastaneler ve mağazalar gibi her gün açık olması gereken sektörlere uymaz.", "Kalan günlerde iş yükü ve stres artabilir.", "Küçük işletmeler için maliyetler yükselebilir."],
            kw: "dört gün|çalışma|hafta|verim|dinlen|aile|stres|maliyet|sektör|işletme|trafik|esnek|bence|öte yandan",
            m: "Dört günlük çalışma haftası, son yıllarda pek çok ülkede denenen ve hem çalışanların hem de işverenlerin ilgisini çeken bir uygulama. Bu fikri savunanlar, dinlenmiş çalışanların daha verimli olduğunu ve daha az hastalandığını söylüyor. Bazı deneylerde şirketlerin üretkenliğinin düşmediği, hatta arttığı görülmüş. Ayrıca çalışanlara ailelerine, hobilerine ve kendilerini geliştirmeye daha çok zaman kalıyor; işe gidiş gelişin azalması da trafiği ve çevre kirliliğini hafifletiyor.\n\nÖte yandan bu modelin her sektöre uygun olmadığını da kabul etmek gerekir. Hastaneler, marketler ya da toplu taşıma gibi alanlar haftanın her günü çalışmak zorunda. Bunun yanında aynı işin dört güne sıkıştırılması, kalan günlerde stresi artırabilir. Küçük işletmeler için de ek personel çalıştırmak ciddi bir maliyet anlamına gelebilir.\n\nBence dört günlük çalışma haftası herkese zorla uygulanmamalı, ama uygun sektörlerde teşvik edilmeli. Şirketler önce deneme süreçleriyle başlayabilir, sonuçları ölçüp kendi yapılarına göre karar verebilir. Sonuç olarak amaç daha az çalışmak değil, daha akıllıca ve daha sağlıklı çalışmak olmalı." }
        ]
      }
    ]
  }
};
