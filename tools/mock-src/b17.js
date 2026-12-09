// 17. Bilet — «İletişim, gelenek ve gelecek» (2026-12-09). Our own ticket on the frame of b1–b4; its ideas come from the deneme
// book's seventh test (body language, a tomb complex map, a childhood circus dream, gastronomy, Gaziantep cuisine, flats to rent,
// Generation Z at work, a digital library, urban heat islands), every text, dialogue and question is rewritten and made harder.
// Replaced: the political lecture on the Republic (→ the printing press), a talk on men and strong women (→ procrastination),
// Cappadocia headings (b14 has Cappadocia → Mardin) and the unreadable fifth text (→ the proteins of the future).
// tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b17", tr: "17. Bilet", uz: "17-bilet · Muloqot va kelajak",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Bugün hava gerçekten çok güzelmiş.", "Biraz yorgunum ama iyiyim, sağ ol.", "Yarın akşam sinemaya gideceğim."], 1,
            "Savol: «Bugün nasılsın?» (bugun qalaysan?) — B: biroz charchadim, lekin yaxshiman, rahmat.", { audio: ask("Ayşe", "f", "Bugün nasılsın?") }),
          Q(Q1, ["Akşam yemeğini saat sekizde yeriz.", "Çok lezzetliydi, ellerine sağlık.", "Bu lokantayı bir arkadaşım önerdi."], 1,
            "Savol: «Yemekler nasıldı?» (taomlar qanday edi?) — B: juda mazali edi, qoʻlingiz dard koʻrmasin.", { audio: ask("Can", "m", "Yemekler nasıldı?") }),
          Q(Q1, ["Evet, öğleden sonra dişçiye gideceğim.", "Randevu almak bazen çok zor oluyor.", "Doktorum çok ilgili bir insandır."], 0,
            "Savol: «Bugün bir randevun var mı?» (bugun biror uchrashuving bormi?) — A: ha, tushdan keyin tish shifokoriga boraman.", { audio: ask("Oya", "f", "Bugün bir randevun var mı?") }),
          Q(Q1, ["Köyde dedemin yanında kalacağım.", "Geçen yaz hava çok sıcaktı.", "Yaz tatili haziranda başlıyor."], 0,
            "Savol: «Bu yaz nereye gitmeyi düşünüyorsun?» (bu yoz qayerga borishni oʻylayapsan?) — A: qishloqda bobomning yonida qolaman.", { audio: ask("Cem", "m", "Bu yaz nereye gitmeyi düşünüyorsun?") }),
          Q(Q1, ["Dosyanın rengi kırmızıydı.", "Dosyaları dün düzenledim.", "Tabii, hemen veriyorum."], 2,
            "Savol: «Şu dosyayı bana uzatır mısın?» (anavi papkani uzatib yuborasanmi?) — C: albatta, hozir beraman.", { audio: ask("Ece", "f", "Şu dosyayı bana uzatır mısın?") }),
          Q(Q1, ["Kahve bu sabah çok sertti.", "Bir çay alırsam sevinirim.", "Kafeterya ikinci katta."], 1,
            "Savol: «Bir şey içer misin?» (biror narsa ichasanmi?) — B: bir choy olsam xursand boʻlaman.", { audio: ask("Tolga", "m", "Bir şey içer misin?") }),
          Q(Q1, ["Otobüs yolda bozuldu, kusura bakma.", "Ders her gün saat dokuzda bitiyor.", "Bu dersi gerçekten çok seviyorum."], 0,
            "Savol: «Neden derse geç kaldın?» (nega darsga kechikding?) — A: avtobus yoʻlda buzildi, kechirasan.", { audio: ask("Gül", "f", "Neden derse geç kaldın?") }),
          Q(Q1, ["Doğum günüm aslında martta.", "Pastayı almayı sakın unutma.", "Çok teşekkür ederim, çok incesin!"], 2,
            "Gap: «Doğum günün kutlu olsun!» (tugʻilgan kuning muborak!) — C: katta rahmat, juda nozik odamsan!", { audio: ask("Kaan", "m", "Doğum günün kutlu olsun!") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B2", o: DY,
        d: "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Spiker: "f" }, [
          L("Spiker", "Bir arkadaşınız «İyiyim» derken gözlerini kaçırıyor ve kollarını kavuşturuyorsa, sözlerinden çok bedenine inanırsınız. Beden dili, büyük ölçüde farkında olmadan kullandığımız bir iletişim yoludur."),
          L("Spiker", "Beden dili yalnızca yüz ifadelerinden ibaret değildir. Duruşumuz, el hareketlerimiz, ses tonumuz, hatta konuşurken karşımızdakiyle aramızda bıraktığımız mesafe de bu dilin bir parçasıdır."),
          L("Spiker", "Beynimiz bu işaretleri inanılmaz bir hızla işler. Araştırmalar, bir yüze baktığımızda o kişinin güvenilir olup olmadığına dair ilk izlenimimizi saniyenin onda biri kadar kısa bir sürede oluşturduğumuzu gösteriyor."),
          L("Spiker", "Bu yeteneği öğrenmeye çok erken başlarız. Bebekler daha birkaç aylıkken annelerinin gülümseyen yüzünü kızgın bir yüzden ayırt edebilir."),
          L("Spiker", "Sık duyulan bir iddiaya göre iletişimin yüzde doksan üçü sözsüzdür. Oysa bu rakam, yalnızca duygulardan söz edilen çok özel bir deneyden çıkarılmıştır ve günlük konuşmaların tamamı için geçerli değildir."),
          L("Spiker", "Beden dili öğrenmede de önemlidir. Konuşurken elleriyle anlattığını destekleyen öğretmenlerin öğrencileri, konuyu daha iyi anlıyor ve daha uzun süre hatırlıyor.")
        ]),
        qs: [
          S("Beden dilinin büyük bölümünü bilinçli olarak kontrol ederiz.", 1, "Yanlış: koʻp qismini sezmagan holda ishlatamiz."),
          S("Ses tonu ve kişiler arasındaki mesafe de beden dilinin bir parçasıdır.", 0, "Doğru: tana holati, qoʻl harakati, ovoz ohangi, masofa ham."),
          S("İlk izlenimimizi oluşturmak için bir kişiyi uzun süre gözlemlememiz gerekir.", 1, "Yanlış: soniyaning oʻndan birida shakllanadi."),
          S("Bebekler yüz ifadelerini ancak okul çağına geldiklerinde ayırt edebilir.", 1, "Yanlış: bir necha oylik chaqaloq ham farqlaydi."),
          S("Konuşmacıya göre «yüzde doksan üç» iddiası her konuşma için geçerli değildir.", 0, "Doğru: bu raqam faqat his-tuygʻular haqidagi maxsus tajribadan olingan."),
          S("Öğretmenin el hareketleri öğrencilerin konuyu hatırlamasına yardımcı olabilir.", 0, "Doğru: tushunish va eslab qolish yaxshilanadi.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
        o: ["Beklemenin insana sabrı öğretmesi", "Bir gülümsemenin umut vermesi", "Günlük alışkanlıkların huzur vermesi", "Kokuların eski anıları canlandırması", "Ezbere dayalı eğitimin eleştirisi", "Toplumun başarıya yüklediği baskı"],
        audio: A({ Selma: "f", Burak: "m", Leyla: "f", Emre: "m" }, [
          L("Selma", "Geçen hafta bir pazarda ayva reçeli kokusu duydum ve bir anda kendimi on yaşında, babaannemin mutfağında buldum. Bakır tencereyi, pencereden giren güneşi, hatta onun mavi önlüğünü bile hatırladım. Yıllardır aklıma gelmeyen bir sahne, tek bir kokuyla bütün ayrıntılarıyla geri geldi."),
          L("Burak", "Her sabah aynı saatte kalkıyor, aynı fincanda kahvemi içip yirmi dakika yürüyorum. Arkadaşlarım bunun sıkıcı olduğunu söylüyor, ama ben öyle düşünmüyorum. Günün geri kalanı ne kadar karmaşık olursa olsun, o sabah saatleri bana ayaklarımın yere bastığını hissettiriyor."),
          L("Leyla", "Hemşireyim. Ameliyat öncesi çok korkan yaşlı bir hasta vardı; hiçbir açıklama onu sakinleştiremiyordu. Bir sabah ona sadece gülümseyip elini tuttum. Sonra bana, o gülümsemeyi görünce her şeyin yoluna gireceğine inandığını söyledi. O günden beri gülümsemenin bir ilaç kadar güçlü olabileceğini biliyorum."),
          L("Emre", "Ailemde herkes doktor ya da mühendis olmamı bekliyordu. Mahallede bile sınav sonucum konuşulurdu. Üniversiteyi bitirdim ama mutsuzdum. Otuz yaşında marangozluğa başladım. Şimdi çok mutluyum, ama akrabalarım hâlâ bunu bir başarısızlık olarak görüyor. Bence bizde başarı, kişinin kendisinden çok çevrenin onayıyla ölçülüyor.")
        ]),
        qs: [
          S("1. konuşmacı (Selma)", 3, "Murabbo hidi bolalik xotirasini qaytargan: D."),
          S("2. konuşmacı (Burak)", 2, "Har kungi bir xil tartib xotirjamlik beradi: C."),
          S("3. konuşmacı (Leyla)", 1, "Tabassum bemorga umid bergan: B."),
          S("4. konuşmacı (Emre)", 5, "Muvaffaqiyatni atrofdagilar baholaydi — jamiyat bosimi: F. E — imtihon tilga olingan, lekin taʼlim tanqid qilinmagan. Ortiqcha: A va E.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
        map: {
          w: 370, h: 200,
          gate: { t: "Giriş", x: 170, y: 0, w: 30, h: 16 },
          paths: [[185, 16, 185, 107], [30, 120, 340, 120]],
          marks: [{ t: "Şadırvan", x: 185, y: 120, r: 13 }],
          img: { src: "img/mock/b17-kroki.jpg", w: 1000, h: 562, alt: "Kroki: tarihî külliye — kuzeyde Giriş, güneye inen yol, ortada Şadırvan ve doğu-batı yönünde uzanan yol; A–H harfli yapılar ve bahçeler" },
          boxes: [
            { l: "A", x: 110, y: 24, w: 60, h: 60 }, { l: "B", x: 200, y: 24, w: 60, h: 60 },
            { l: "C", x: 20, y: 44, w: 76, h: 62 }, { l: "D", x: 274, y: 44, w: 76, h: 62 },
            { l: "E", x: 20, y: 136, w: 76, h: 56 }, { l: "F", x: 110, y: 136, w: 60, h: 56 },
            { l: "G", x: 200, y: 136, w: 60, h: 56 }, { l: "H", x: 274, y: 136, w: 76, h: 56 }
          ]
        },
        audio: A({ Kaan: "m" }, [
          L("Kaan", "Tarihî külliyemize hoş geldiniz! Kuzeydeki ana kapıdan girdik; şimdi güneye, avlunun ortasındaki şadırvana doğru yürüyoruz."),
          L("Kaan", "Kapıdan girer girmez solunuzda kalan bina misafirhane; uzaktan gelen ziyaretçiler eskiden burada ağırlanırdı. Sağınızdaki bina ise eski medrese; bugün kütüphane olarak kullanılıyor."),
          L("Kaan", "Şadırvana geldiğimizde, yolun güneyinde yan yana iki bina göreceksiniz. Bunlardan sağdaki, yani batıdaki, türbe. Külliyeyi yaptıran kişi burada yatıyor."),
          L("Kaan", "Şimdi şadırvandan batıya dönüyoruz. Yolun sonunda sağınızda kalan bina, eskiden külliyede çalışan görevlilerin odalarıydı."),
          L("Kaan", "Görevli odalarının tam karşısında, yolun güneyinde ise gül bahçesi var. Baharda burası gerçekten görülmeye değer."),
          L("Kaan", "Son olarak şadırvana dönüp doğuya, yolun en sonuna kadar yürüyün. Solunuzda kalan zarif yapı köşk; padişahların dinlenmek için kullandığı söyleniyor.")
        ]),
        qs: [
          S("Misafirhane", 1, "Shimoldan janubga yurganda darhol chapdagi (sharqdagi) bino: B. A — oʻngdagi, eski madrasa."),
          S("Türbe", 5, "Shadirvondan janubdagi ikki binoning oʻngdagisi (gʻarbdagisi): F."),
          S("Görevli odaları", 2, "Gʻarbga yurganda yoʻl oxirida oʻngda (shimolda): C."),
          S("Gül bahçesi", 4, "Xizmatchilar xonalari roʻparasida, janubda: E."),
          S("Köşk", 3, "Sharqqa yurganda yoʻl oxirida chapda (shimolda): D. Ortiqcha: A, G, H.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Burak’ın çocukken sirke duyduğu ilgi neyin göstergesidir?",
            ["Tehlikeli maceralara olan tutkusunun", "Kalabalık bir aileye ait olma özleminin", "Hayvan terbiyecisi olma merakının"], 1,
            "«Beni çeken aslanlar değil, o kalabalık aileydi»: B.",
            { h: "1-suhbat · Sirk orzusi", audio: A({ Sunucu: "f", Burak: "m" }, [
              L("Sunucu", "Burak Bey, yeni romanınız bir sirk ailesini anlatıyor. Sirke ilginiz nereden geliyor?"),
              L("Burak", "Çocukken şehrimize her yaz bir sirk gelirdi. Herkes aslanları ve cambazları konuşurdu, ama beni çeken şey onlar değildi. Gösteriden sonra karavanların etrafında birlikte yemek yiyen, gülen, birbirine yardım eden o kalabalık aileye hayrandım."),
              L("Sunucu", "Neden bu kadar etkilendiniz?"),
              L("Burak", "Ben bir apartman dairesinde, tek çocuk olarak büyüdüm. Annem de babam da çok çalışırdı; akşamları ev çok sessizdi. O sirk ailesi, benim hiç sahip olmadığım bir aidiyet duygusunu temsil ediyordu."),
              L("Sunucu", "Peki o hayali hiç gerçekleştirebildiniz mi?"),
              L("Burak", "Hayır, hiç bir sirkte çalışmadım. Ama otuz yıl sonra o kalabalık sofrayı romanımda kurdum. Sanırım yazmak, benim karavanım oldu.")
            ]) }),
          Q("Burak’ın hayali ile yaşadığı hayat arasındaki ilişki nedir?",
            ["Sirkte çalışarak hayalini tamamen gerçekleştirmiştir.", "Hayalini hiç hatırlamadan bambaşka bir hayat kurmuştur.", "Hiç sirkte çalışmamış, ama hayalini romanında yaşatmıştır."], 2,
            "«Hiç bir sirkte çalışmadım. Ama… o kalabalık sofrayı romanımda kurdum»: C."),
          Q("Şef Mehmet Bey’e göre gastronominin temel unsuru nedir?",
            ["Pahalı ve gösterişli mutfak aletleri", "Mevsiminde yetişmiş kaliteli ürün", "Şefin karmaşık pişirme teknikleri"], 1,
            "«İyi bir yemeğin yüzde sekseni üründür»: B.",
            { h: "2-suhbat · Oshpaz va tabiat", audio: A({ Sunucu: "f", "Mehmet Bey": "m" }, [
              L("Sunucu", "Mehmet Bey, restoranınız yalnızca yerel ürün kullanmasıyla tanınıyor. Gastronominin sırrı sizce ne?"),
              L("Mehmet Bey", "Bence iyi bir yemeğin yüzde sekseni üründür. En iyi teknik bile, tadı olmayan bir domatesi lezzetli yapamaz. Şefin görevi, iyi bir ürünü bozmadan sofraya taşımaktır."),
              L("Sunucu", "Menünüzü neden her ay değiştiriyorsunuz?"),
              L("Mehmet Bey", "Çünkü yalnızca mevsiminde yetişen ürünleri kullanıyorum. Ocak ayında domates kullanmıyorum; o domates bir serada, tadını kaybederek büyümüştür. Doğanın takvimine uymak, hem lezzeti hem de çevreyi korur."),
              L("Sunucu", "Yani doğa olmadan gastronomi olmaz mı?"),
              L("Mehmet Bey", "Kesinlikle. Toprak yorulursa ürün de yorulur. Bu yüzden ürünlerimi aldığım köylülerle birlikte, toprağı dinlendiren eski tarım yöntemlerini yeniden canlandırmaya çalışıyoruz.")
            ]) }),
          Q("Mehmet Bey menüsünü neden her ay değiştirmektedir?",
            ["Müşterileri her ay yeni tatlarla şaşırtmak için", "Yalnızca mevsimindeki ürünleri kullandığı için", "Sera ürünleri her yıl daha pahalı olduğu için"], 1,
            "«Yalnızca mevsiminde yetişen ürünleri kullanıyorum»: B."),
          Q("Selin Hanım’a göre erteleme davranışının asıl nedeni nedir?",
            ["Kişinin tembel ve disiplinsiz olması", "Görevin yarattığı olumsuz duygudan kaçmak", "Yapılacak işlerin sayısının çok fazla olması"], 1,
            "«Erteleme bir zaman sorunu değil, bir duygu sorunu… o hoş olmayan duygudan kaçıyoruz»: B.",
            { h: "3-suhbat · «Ertaga qilaman»", audio: A({ Gül: "f", "Selin Hanım": "f" }, [
              L("Gül", "Selin Hanım, hepimiz yapmamız gereken işleri son dakikaya bırakıyoruz. Bu tembellik mi?"),
              L("Selin Hanım", "Çoğu zaman hayır. Araştırmalar, ertelemenin bir zaman yönetimi sorunu değil, bir duygu sorunu olduğunu gösteriyor. Bir görev bize sıkıntı, kaygı ya da başarısız olma korkusu veriyorsa, o hoş olmayan duygudan kaçmak için işi erteliyoruz."),
              L("Gül", "Ama erteleyince rahatlamıyoruz ki."),
              L("Selin Hanım", "Kısa bir süre rahatlıyoruz, sonra suçluluk duygusu geliyor ve iş daha da ağır görünmeye başlıyor. Bu bir kısır döngü."),
              L("Gül", "Peki bu döngüyü nasıl kırabiliriz?"),
              L("Selin Hanım", "Bütün işi düşünmek yerine, çok küçük bir ilk adım belirleyin. «Raporu yazacağım» demek yerine «Raporun başlığını yazacağım» deyin. Başlamak çoğu zaman en zor kısımdır; bir kez başladığınızda devam etmek kolaylaşır.")
            ]) }),
          Q("Selin Hanım ertelemeyle mücadele için ne öneriyor?",
            ["İşi çok küçük bir ilk adımla başlatmak", "Bütün işleri tek bir günde bitirmek", "Önemli işleri gece geç saatlere bırakmak"], 0,
            "«Çok küçük bir ilk adım belirleyin»: A.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Elif Hoca": "f" }, [
          L("Elif Hoca", "Bugünkü konumuz, insanlık tarihinin en büyük dönüşümlerinden biri: matbaa. On beşinci yüzyılın ortasında Gutenberg’in hareketli harflerle baskı yapmaya başlaması, kitapları el yazmasına göre çok daha hızlı ve ucuz çoğaltmayı mümkün kıldı. Bilgi, ilk kez dar bir çevrenin tekelinden çıktı."),
          L("Elif Hoca", "Osmanlı topraklarında matbaanın hikâyesi ise genellikle yanlış anlatılır. Aslında İstanbul’da on beşinci yüzyılın sonundan itibaren farklı topluluklar kendi dillerinde kitap basıyordu. Türkçe ve Arapça harflerle basılan ilk kitap ise ancak 1729’da, İbrahim Müteferrika’nın matbaasında çıktı."),
          L("Elif Hoca", "Müteferrika’nın bastığı ilk eser bir sözlüktü. Matbaasında yalnızca birkaç düzine eser basabildi; bunlar arasında tarih, coğrafya ve dil kitapları vardı. Dinî kitapların basılmasına ise izin verilmemişti."),
          L("Elif Hoca", "Peki neden bu kadar geç kalındı? Bu soruya tek bir cevap vermek zor. Bazı tarihçiler hattatların karşı çıkışını öne çıkarır; el yazması bir kitap, aynı zamanda bir sanat eseriydi ve güzel yazı derin bir saygı görüyordu. Diğerleri, kâğıdın pahalılığına ve okuryazar sayısının azlığına, yani yeterli talep olmamasına dikkat çeker."),
          L("Elif Hoca", "Bence asıl ders şu: bir teknolojinin yayılması, yalnızca icat edilmesine değil, toplumun ona ihtiyaç duyup duymadığına, ekonomik koşullara ve kültürel değerlere bağlıdır. Bugün yeni teknolojiler karşısında da aynı soruları sormamız gerekiyor.")
        ]),
        qs: [
          Q("Konuşmacıya göre Gutenberg’in matbaasının en önemli sonucu nedir?",
            ["El yazması kitapların tamamen yasaklanması", "Bilginin hızla ve ucuza çoğaltılabilmesi", "Kitapların yalnızca saraylarda basılması"], 1,
            "«Çok daha hızlı ve ucuz çoğaltmayı mümkün kıldı»: B."),
          Q("Müteferrika’dan önce Osmanlı topraklarındaki durum nasıldı?",
            ["Hiçbir şehirde tek bir kitap bile basılmıyordu.", "Farklı topluluklar kendi dillerinde kitap basıyordu.", "Bütün kitaplar Avrupa’dan satın alınıp getiriliyordu."], 1,
            "«Farklı topluluklar kendi dillerinde kitap basıyordu»: B. A — maʼruzachi aynan shu notoʻgʻri fikrni rad etadi."),
          Q("Müteferrika matbaasında basılan ilk eser hangisidir?",
            ["Bir tarih kitabı", "Bir dinî eser", "Bir sözlük"], 2,
            "«Bastığı ilk eser bir sözlüktü»: C."),
          Q("Müteferrika matbaasında hangi tür kitapların basılmasına izin verilmemişti?",
            ["Coğrafya kitaplarının", "Dinî kitapların", "Dil kitaplarının"], 1,
            "«Dinî kitapların basılmasına ise izin verilmemişti»: B."),
          Q("Konuşmacı gecikmenin nedenleri konusunda ne düşünmektedir?",
            ["Tek bir nedene bağlanamayacak kadar karmaşık olduğunu", "Tamamen hattatların karşı çıkmasından kaynaklandığını", "Yalnızca kâğıdın pahalılığıyla açıklanabileceğini"], 0,
            "«Bu soruya tek bir cevap vermek zor» — bir necha sabab sanaladi: A."),
          Q("Konuşmacının vardığı genel sonuç nedir?",
            ["Bir teknolojinin icadı onun yayılması için yeterlidir.", "Teknolojinin yayılması ihtiyaca, ekonomiye ve kültüre bağlıdır.", "Yeni teknolojilere her zaman karşı çıkılmalıdır."], 1,
            "«Toplumun ona ihtiyaç duyup duymadığına, ekonomik koşullara ve kültürel değerlere bağlıdır»: B.")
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
        title: "Gaziantep: Bir Şehrin Sofrası",
        text: "Gaziantep, yüzlerce yöresel yemeğiyle Türkiye’nin gastronomi başkentlerinden biri sayılır. Şehir, 2015 yılında UNESCO Yaratıcı Şehirler Ağı’na gastronomi alanında (1) ___. Bu unvanın ardında, yüzyıllar boyunca İpek Yolu üzerinde farklı kültürlerin mutfaklarının bir araya (2) ___ zengin bir birikim yatar.\n\nŞehrin en ünlü tatlısı baklavadır. İnce açılmış onlarca kat yufka, bol tereyağı ve bölgenin meşhur fıstığıyla hazırlanan Antep baklavası, 2013 yılında Avrupa Birliği’nde coğrafi işaretle tescil edilen ilk Türk ürünü (3) ___.\n\nGaziantep’te kahvaltı da başlı başına bir deneyimdir. Sabahın erken saatlerinde fırınlardan yükselen katmer kokusu, şehrin gündelik ritminin bir parçasıdır. Kaymak ve fıstıkla (4) ___ bu ince hamur tatlısı, genellikle sıcak sıcak yenir.\n\nYöre mutfağında baharatın yeri ayrıdır. Pul biber, isot ve kekik, yemeklere hem renk hem de derinlik (5) ___. Ancak ustalara göre iyi bir yemeğin sırrı, baharatın miktarında değil, dengesinde gizlidir.\n\nBugün şehirde açılan gastronomi müzesi ve mutfak okulları, bu mirasın yeni kuşaklara (6) ___ amaçlıyor.",
        o: ["seçildi", "gelmesiyle oluşan", "olmuştur", "hazırlanan", "katar", "aktarılmasını", "gelmesini", "unutulmasını"],
        qs: [
          S("1. boşluk", 0, "«Ağı’na … seçildi» — tarmoqqa tanlandi."),
          S("2. boşluk", 1, "«Bir araya gelmesiyle oluşan bir birikim» — kelishidan hosil boʻlgan. «Gelmesini» bu yerda grammatik emas."),
          S("3. boşluk", 2, "«İlk Türk ürünü olmuştur» — birinchi turk mahsuloti boʻlgan."),
          S("4. boşluk", 3, "«Kaymak ve fıstıkla hazırlanan bu tatlı» — tayyorlanadigan."),
          S("5. boşluk", 4, "«Renk ve derinlik katar» — rang va chuqurlik qoʻshadi."),
          S("6. boşluk", 5, "«Yeni kuşaklara aktarılmasını amaçlıyor» — yetkazilishini. Ortiqcha: «gelmesini», «unutulmasını».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
        o: [
          "Üniversiteye yürüyerek gidebileceğim, eşyalı ve uygun fiyatlı küçük bir daire arıyorum.",
          "Evden çalışan bir ressamım; bol ışık alan, yüksek tavanlı bir yere ihtiyacım var.",
          "İki çocuğumuz ve bir köpeğimiz var; bahçeli bir ev arıyoruz.",
          "Yaşlı annem merdiven çıkamıyor; ona uygun bir daire bulmamız gerekiyor.",
          "Yazın yalnızca üç ay kalacağım; kısa süreli kiralık bir yer arıyorum.",
          "Arabam yok; metroya ve markete çok yakın bir ev istiyorum.",
          "Emekliliğimi deniz manzaralı ve sessiz bir yerde geçirmek istiyorum.",
          "Faturalarla uğraşmak istemiyorum; her şeyin kiraya dahil olduğu bir oda arıyorum.",
          "Kendi işimi kurmak için ana cadde üzerinde bir dükkân arıyorum.",
          "Bir arkadaşımla birlikte oturacağımız üç odalı bir daire arıyoruz."
        ],
        qs: [
          S("Eski bir tütün deposundan dönüştürülmüş, dört metre tavan yüksekliği olan loft daire. Kuzeye bakan büyük pencereleri sayesinde gün boyu dengeli ışık alıyor; atölye olarak kullanmaya çok uygun.", 1, "Baland shift, yorugʻ, ustaxona uchun qulay: B."),
          S("Şehir merkezine yirmi dakika uzaklıkta, iki yüz metrekare bahçe içinde müstakil ev. Evcil hayvan kabul edilir; yakınında ilkokul ve oyun parkı bulunuyor.", 2, "Bogʻli uy, uy hayvoniga ruxsat, maktab yaqin: C."),
          S("Haziran–ağustos dönemi için eşyalı stüdyo daire. Haftalık ya da aylık ödeme seçeneği var; uzun süreli kiralama yapılmamaktadır.", 4, "Faqat yoz oylari uchun: E."),
          S("Sitemizin giriş katındaki daire, basamaksız girişi ve geniş kapılarıyla tekerlekli sandalye kullanımına da uygundur. Bina görevlisi gün boyu hizmet veriyor.", 3, "Zinapoyasiz, birinchi qavat: D."),
          S("Öğrenci ve çalışanlara uygun, ortak mutfaklı bir dairede tek kişilik oda. Bütün faturalar ve hızlı internet aylık ücrete dahildir; ek ödeme yoktur.", 7, "Hamma toʻlovlar ijaraga kirgan xona: H."),
          S("Metro istasyonuna iki dakika, büyük bir süpermarketin tam karşısında. Otopark yok; ancak toplu taşımayla şehrin her yerine kolayca ulaşılıyor.", 5, "Metro va doʻkon yonida, mashina shart emas: F."),
          S("Kampüsün ana kapısına beş dakikalık yürüme mesafesinde, tamamen eşyalı bir artı bir daire. Öğrencilere indirimli kira uygulanıyor.", 0, "Universitet yonida, jihozlangan, arzon: A."),
          S("Kıyıdan yüz metre yukarıda, yalnızca altı dairelik sakin bir binada balkonlu daire. Her odadan koy manzarası görünüyor; çevrede gürültü yapan işletme yok.", 6, "Dengiz manzarasi, sokin: G. Ortiqcha: I (doʻkon) va J (uch xonali).")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
        title: "Taşın Şiiri: Mardin",
        o: ["Gölgeyi Hesaba Katan Sokaklar", "Denize Kıyısı Olan Bir Liman", "İnce Bir Tel Üzerinde Ustalık", "Kesildikçe Sertleşen Taş", "Ticaret Yollarının Kavşağında", "Dillerin ve İnançların Buluştuğu Şehir", "Kayak Merkezlerinin Yükselişi", "Turizmle Gelen Koruma Tartışması"],
        qs: [
          S("Mardin’in evleri, çevredeki dağlardan çıkarılan sarımsı bir kireç taşıyla yapılır. Bu taş, ocaktan ilk çıktığında o kadar yumuşaktır ki ustalar onu bıçakla oyar gibi işleyebilir. Ancak havayla temas ettikçe sertleşir ve yüzyıllara dayanan bir yapı malzemesine dönüşür.", 3,
            "Kesilgach havoda qotadigan tosh: D.", { h: "I. paragraf" }),
          S("Şehrin sokaklarında aynı gün içinde Türkçe, Kürtçe, Arapça ve Süryanice duymak mümkündür. Camilerin minareleri ile kiliselerin çan kuleleri yan yana yükselir. Yüzyıllardır farklı toplulukların bir arada yaşadığı Mardin, bu yönüyle bir hoşgörü örneği olarak anılır.", 5,
            "Tillar va dinlar uchrashadigan shahar: F.", { h: "II. paragraf" }),
          S("Eski şehirde evler yamaç boyunca basamak basamak sıralanır; çoğu zaman bir evin damı, üstteki evin avlusu olur. Dar sokakların üzeri yer yer «abbara» denen kemerli geçitlerle örtülüdür. Bu geçitler, yazın kavurucu güneşine karşı serin bir gölge sağlar.", 0,
            "Soyani hisobga olgan tor koʻchalar: A.", { h: "III. paragraf" }),
          S("Mardin’in en ünlü el sanatlarından biri telkâridir. Ustalar, saç teli inceliğindeki gümüş telleri büküp birbirine lehimleyerek dantel gibi süslemeler yapar. Tek bir broşun tamamlanması bazen günler sürer ve bu sabır gerektiren sanat, babadan oğula aktarılarak yaşatılır.", 2,
            "Ingichka sim ustidagi mahorat — telkari: C.", { h: "IV. paragraf" }),
          S("Mardin, tarih boyunca Mezopotamya’yı Anadolu’ya bağlayan kervan yollarının üzerinde yer aldı. Baharat, kumaş ve değerli taşlar taşıyan kervanlar, şehrin hanlarında konaklardı. Bu ticaret, Mardin’e yalnızca zenginlik değil, farklı kültürlerin izlerini de getirdi.", 4,
            "Savdo yoʻllari chorrahasi: E.", { h: "V. paragraf" }),
          S("Son yıllarda turist sayısının hızla artması, şehre ekonomik bir canlılık getirdi. Ancak bazı tarihî evlerin otele dönüştürülürken özgün dokusunu kaybetmesi, uzmanları endişelendiriyor. Kimileri turizmin mirası koruduğunu savunurken, kimileri onu bir dekora dönüştürdüğünü düşünüyor.", 7,
            "Turizm bilan kelgan muhofaza bahsi: H. Ortiqcha: B va G.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "C1", o: DYV,
        d: "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
        title: "Z Kuşağı İş Başında",
        text: "Kabaca 1997 ile 2012 yılları arasında doğanları kapsayan Z kuşağı, internetin ve akıllı telefonların olmadığı bir dünyayı hiç tanımayan ilk kuşaktır. Bu kuşak bugün iş hayatına hızla giriyor ve beraberinde iş kültürüne dair pek çok varsayımı da sorgulamaya açıyor.\n\nAraştırmalar, Z kuşağının bir işi seçerken maaş kadar, o işin bir anlamı olup olmadığına da önem verdiğini gösteriyor. Bu kuşaktan pek çok kişi, değerleriyle çelişen bir şirkette yüksek maaşla çalışmaktansa, daha az kazanıp inandığı bir işte çalışmayı tercih edebileceğini söylüyor. Esnek çalışma saatleri ve uzaktan çalışma imkânı da onlar için bir ayrıcalık değil, olağan bir beklenti.\n\nZ kuşağı aynı zamanda geri bildirime alışkın bir kuşak. Sosyal medyada yaptıkları her paylaşıma anında tepki alarak büyüdükleri için, yılda bir yapılan performans değerlendirmeleri onlara fazlasıyla yavaş geliyor. Düzenli ve yapıcı geri bildirim alamadıklarında motivasyonlarının hızla düştüğü görülüyor.\n\nBu kuşağın belki de en dikkat çekici özelliği, ruh sağlığı konusundaki açıklığı. Önceki kuşakların çoğu zaman sakladığı tükenmişlik ya da kaygı gibi sorunları açıkça konuşuyor, işverenlerden bu konuda destek bekliyorlar. Son yıllarda gündeme gelen «sessiz istifa» kavramı da, yani yalnızca iş tanımındaki görevleri yapıp fazlasını reddetme eğilimi, kimilerine göre bu kuşağın iş ile özel hayat arasına çizdiği sınırın bir yansıması.\n\nİşverenler bu beklentilere farklı biçimlerde uyum sağlamaya çalışıyor. Bazı şirketler deneyimli çalışanlarla gençleri bir araya getiren mentorluk programları kuruyor; bazıları maaş aralıklarını şeffaf biçimde ilan ediyor. Çünkü Z kuşağı, kendini geliştiremediği bir iş yerinden ayrılmakta önceki kuşaklara göre çok daha az tereddüt ediyor.\n\nYine de bir uyarıyı göz ardı etmemek gerekir: bir kuşağı tek bir kalıba sokmak yanıltıcıdır. Aynı yıllarda doğan iki kişinin beklentileri, ailesine, yaşadığı yere ve ekonomik koşullarına göre birbirinden çok farklı olabilir. Kuşak araştırmaları bir eğilimi gösterebilir, ama tek tek bireyleri açıklamaz.",
        qs: [
          Q("Metne göre Z kuşağı iş seçerken neye önem vermektedir?",
            ["Yalnızca maaşın yüksekliğine", "Maaş kadar işin anlamlı olmasına", "Yalnızca şirketin büyüklüğüne", "İş yerinin evine yakınlığına"], 1,
            "«Maaş kadar, o işin bir anlamı olup olmadığına da önem verdiğini»: B."),
          Q("Yıllık performans değerlendirmeleri Z kuşağına neden yetersiz gelmektedir?",
            ["Anında tepki almaya alışkın oldukları için", "Değerlendirmeler çok sert yapıldığı için", "Bu değerlendirmeleri hiç önemsemedikleri için", "Değerlendirmeler maaşı etkilemediği için"], 0,
            "Ijtimoiy tarmoqlarda darhol munosabat olishga oʻrganganlar: A."),
          Q("Metinde «sessiz istifa» nasıl tanımlanmaktadır?",
            ["İşten kimseye haber vermeden ayrılıp gitmek", "Toplantılarda hiçbir konuda söz almamak", "Tanımlı görevleri yapıp fazlasını reddetmek", "Maaş artışı istemeden çalışmayı sürdürmek"], 2,
            "«Yalnızca iş tanımındaki görevleri yapıp fazlasını reddetme eğilimi»: C."),
          Q("Yazarın son paragraftaki uyarısı nedir?",
            ["Kuşak araştırmalarının tamamen yanlış olduğu", "Z kuşağının önceki kuşaklardan daha başarılı olduğu", "İşverenlerin bu kuşağı işe almaması gerektiği", "Bir kuşağı tek bir kalıba sokmanın yanıltıcı olduğu"], 3,
            "«Bir kuşağı tek bir kalıba sokmak yanıltıcıdır»: D."),
          S("Z kuşağı için uzaktan çalışma imkânı olağan bir beklentidir.", 0, "Doğru: «bir ayrıcalık değil, olağan bir beklenti»."),
          S("Z kuşağı, ruh sağlığı sorunlarını önceki kuşaklara göre daha çok gizlemektedir.", 1, "Yanlış: ochiq gapiradi."),
          S("Mentorluk programları, Z kuşağının işten ayrılma oranını yarı yarıya azaltmıştır.", 2, "Verilmemiş: raqam aytilmagan."),
          S("Bazı şirketler maaş aralıklarını açıkça paylaşmaya başlamıştır.", 0, "Doğru: «maaş aralıklarını şeffaf biçimde ilan ediyor»."),
          S("Yazara göre aynı yıllarda doğan herkesin iş beklentileri aynıdır.", 1, "Yanlış: oila, joy va iqtisodiy sharoitga koʻra juda farq qiladi.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
        title: "Sofradaki Devrim: Geleceğin Proteinleri",
        text: "A) Dünya nüfusunun yüzyılın ortasında on milyara yaklaşması bekleniyor. Bu kadar insanı beslemek, özellikle protein ihtiyacı açısından büyük bir sorun. Üstelik bugünkü hayvancılık, küresel sera gazı salımlarının önemli bir bölümünden sorumlu; tarım arazilerinin büyük kısmı da ya hayvanların otlatılmasına ya da onlar için yem yetiştirilmesine ayrılıyor. Bu tablo, bilim insanlarını yeni protein kaynakları aramaya yöneltiyor.\n\nB) Bu arayışın en çok konuşulan ürünü, laboratuvarda üretilen et. Bir hayvandan alınan az sayıda hücre, besin dolu tanklarda çoğaltılarak gerçek et dokusuna dönüştürülüyor. 2013 yılında tanıtılan ilk laboratuvar hamburgerinin maliyeti yüz binlerce doları bulmuştu; o günden bu yana maliyet hızla düşse de, bu ürünler hâlâ sıradan etle rekabet edebilecek fiyatlara ulaşabilmiş değil. Bazı ülkeler ise bu etin satışına izin vermeye başladı.\n\nC) Daha az konuşulan ama çok daha eski bir seçenek ise böcekler. Çekirge ve bazı larvalar gibi böcekler, yüksek oranda protein içeriyor ve aynı miktarda besin için sığırlara göre çok daha az yem, su ve alan gerektiriyor. Asya, Afrika ve Latin Amerika’nın pek çok bölgesinde böcekler yüzyıllardır geleneksel mutfağın bir parçası. Avrupa Birliği de son yıllarda bazı böcek türlerinin gıda olarak satışına onay verdi.\n\nD) Bugün market raflarında en çok karşılaşılan alternatif ise bitki bazlı ürünler. Bezelye ya da soyadan elde edilen proteinlerle hazırlanan bu ürünler, etin tadını ve dokusunu taklit etmeye çalışıyor. Ancak eleştirmenler, bu ürünlerin bir kısmının çok sayıda katkı maddesi içeren, aşırı işlenmiş gıdalar olduğuna dikkat çekiyor ve sağlıklı olduklarının sorgusuz kabul edilmemesi gerektiğini söylüyor.\n\nE) Teknik sorunlar kadar belki de daha büyük engel, alışkanlıklarımız. Yemek, yalnızca bir beslenme meselesi değil; kültürün, kimliğin ve aile geleneklerinin bir parçası. Pek çok insan için bayram sofrasındaki etin yerine laboratuvarda üretilmiş bir ürünü ya da bir böcek yemeğini koymak, kabul edilmesi zor bir değişim. Uzmanlara göre bu yeni proteinlerin geleceği, laboratuvarlardan çok sofralarda belirlenecek.",
        qs: [
          Q("A paragrafına göre yeni protein kaynakları neden aranmaktadır?",
            ["Etin tadının giderek bozulması nedeniyle", "Artan nüfus ve hayvancılığın çevresel yükü nedeniyle", "Hayvancılıkla uğraşan insan sayısının artması nedeniyle", "Tarım arazilerinin tamamen boş kalması nedeniyle"], 1,
            "Aholi oʻsishi va chorvachilikning ekologik yuki: B."),
          Q("B paragrafına göre laboratuvar etinin bugünkü durumu nedir?",
            ["Fiyatı sıradan etten çok daha ucuzdur.", "Maliyeti düşse de fiyatı hâlâ rekabetçi değildir.", "Bütün ülkelerde satışı tamamen yasaktır.", "Üretimine 2013 yılında son verilmiştir."], 1,
            "«Maliyet hızla düşse de… rekabet edebilecek fiyatlara ulaşabilmiş değil»: B."),
          Q("D paragrafına göre bitki bazlı ürünlere yöneltilen eleştiri nedir?",
            ["Bir kısmının aşırı işlenmiş gıdalar olması", "Hiçbir markette bulunamaması", "Etten daha fazla sera gazına yol açması", "Yalnızca böceklerden üretilmesi"], 0,
            "«Aşırı işlenmiş gıdalar olduğuna dikkat çekiyor»: A."),
          S("Bazı bölgelerde yüzyıllardır sofraların parçası olan bir protein kaynağı", 2, "C xatbosh — hasharotlar."),
          S("Yemeğin kültür ve kimlikle bağı nedeniyle değişime direnç", 4, "E xatbosh — madaniyat va odatlar."),
          S("Hayvancılığın arazi kullanımı ve sera gazı salımıyla ilgili yükü", 0, "A xatbosh. Ortiqcha: B va D.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Şehir Kütüphanesi Müdürlüğünden bir e-posta aldınız:\n\n«Sayın Üyemiz,\n\n“Dijital Kütüphane” programı kapsamında e-kitap ve sesli kitap koleksiyonumuzu genişletiyoruz. Programa dijital üyelik, telefon uygulaması, kütüphanede sessiz dijital çalışma alanları ve tablet ödünç verme hizmeti eklemeyi planlıyoruz. Kullanıcılarımız için eğitim oturumları da düzenleyeceğiz.\n\nBu hizmetlerle ilgili önerilerinizi ve çalışma saatleri konusundaki görüşlerinizi bizimle paylaşmanızı rica ederiz.\n\nŞehir Kütüphanesi Müdürlüğü»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "Kutubxonaga birga boradigan doʻstingiz Kerem’ga xat yozing: yangilik haqida nima his qilyapsiz va 1–2 ta aniq taklif.",
        tr: "Kütüphaneye birlikte gittiğiniz arkadaşınız Kerem’e kısa bir e-posta yazınız. Bu haberle ilgili duygularınızı belirtiniz ve bir iki somut öneri yazınız.",
        m: "Merhaba Kerem, kütüphaneden gelen e-postayı okudun mu? Artık sesli kitapları da telefondan dinleyebileceğiz, buna çok sevindim! Otobüste giderken kitap dinlemek harika olur. Bence uygulama çevrim dışı da çalışmalı ve tablet ödünç verme süresi en az iki hafta olmalı. Sen de kütüphaneye görüşlerini yazacak mısın? Görüşürüz!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|kerem"], ["His-tuygʻu", "sevin|mutlu|heyecan|harika|güzel"], ["Taklif", "bence|olmalı|çalışmalı|gerek|isterim"], ["Savol", "değil mi|sence|sen de|mısın|okudun mu"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Şehir Kütüphanesi Müdürlüğüga rasmiy xat yozing: dastur haqidagi fikringiz va nima qilish kerakligi boʻyicha takliflaringiz (foydalanish qulayligi, kirish imkoniyati, ish vaqti).",
        tr: "Şehir Kütüphanesi Müdürlüğüne resmî bir e-posta yazınız. Programla ilgili duygularınızı ve düşüncelerinizi belirtiniz; kullanım kolaylığı, erişilebilirlik ve çalışma saatleri konusunda neler yapılması gerektiğini açıklayınız.",
        m: "Sayın Şehir Kütüphanesi Müdürlüğü,\n\n“Dijital Kütüphane” programını büyük bir memnuniyetle öğrendim. Beş yıldır kütüphanenizin düzenli bir üyesiyim ve bu programın özellikle işten dolayı kütüphaneye gelemeyen okurlar için büyük bir kolaylık sağlayacağını düşünüyorum.\n\nAncak bazı önerilerim var. Öncelikle uygulamanın görme engelli kullanıcılar için sesli menüyle ve büyük yazı seçeneğiyle tasarlanmasını rica ediyorum. Ayrıca indirilen kitapların internet bağlantısı olmadan da okunabilmesi çok önemli, çünkü pek çok okur kitaplarını toplu taşımada okuyor. Tablet ödünç verme hizmetinde ise kendi cihazı olmayan öğrencilere ve yaşlılara öncelik verilmesini öneriyorum. Eğitim oturumlarının da özellikle teknolojiye yabancı yaşlı üyeler için düzenlenmesi faydalı olacaktır.\n\nÇalışma saatleri konusunda da bir talebim var: dijital çalışma alanlarının hafta içi akşam dokuza kadar, hafta sonları ise en az öğleden sonraya kadar açık olması, çalışanların da bu hizmetlerden yararlanmasını sağlayacaktır.\n\nİlginiz için şimdiden teşekkür ederim.\n\nSaygılarımla,\nLeyla Kaya",
        need: [["Rasmiy murojaat", "sayın|değerli|müdürlüğü"], ["Fikr", "memnun|sevin|kolaylık|olumlu|ancak"], ["Takliflar", "öneriyorum|rica ediyorum|önemli|öncelik|olması"], ["Ish vaqti", "saat|akşam|hafta sonu|hafta içi|açık"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar|teşekkür ederim"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Forumga post yozing: «Katta shaharlardagi „issiqlik oroli“ hodisasining asosiy sabablari va oqibatlari». Fikringizni dalil va misollar bilan asoslang.",
        tr: "Şehir ve çevre üzerine bir çevrim içi forumda tartışma gönderisi hazırlıyorsunuz. Konu şu: “Büyük şehirlerde görülen ‘kentsel ısı adası’ olgusunun başlıca nedenleri ve sonuçları nelerdir?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Şehir neden köyden daha sıcak?\n\nMerhaba arkadaşlar! Geçen yaz bir akşam şehir merkezinden köyümüze gittiğimde sıcaklığın birkaç derece birden düştüğünü fark ettim. Bunun adı «kentsel ısı adası» ve bu konuda düşüncelerimi paylaşmak istiyorum.\n\nBence bu olgunun en önemli nedeni, şehirlerin betonla ve asfaltla kaplanması. Bu malzemeler gün boyunca güneşin ısısını emiyor ve geceleri yavaş yavaş geri veriyor; bu yüzden şehirler gece bile serinlemiyor. Örneğin bizim mahallede ağaç neredeyse kalmadı; bütün bahçeler otoparka dönüştü. Ayrıca klimalar, arabalar ve fabrikalar da şehre ek ısı veriyor. Yüksek binalar ise rüzgârın geçişini engelliyor.\n\nBu durumun sonuçları sanıldığından daha ciddi. Sıcak dalgaları sırasında özellikle yaşlılar ve küçük çocuklar sağlık sorunları yaşıyor. İnsanlar daha çok klima kullandığı için elektrik tüketimi artıyor; bu da yeni bir kısır döngü yaratıyor, çünkü klimalar dışarıya daha fazla sıcak hava veriyor.\n\nÖte yandan bu sorunun çözümleri de var. Şehirlere daha çok park ve ağaç eklemek, çatıları açık renklere boyamak ya da yeşil çatılar yapmak sıcaklığı belirgin biçimde düşürebilir. Belediyeler yeni binalarda bu kuralları zorunlu hâle getirmeli.\n\nSonuç olarak ısı adaları, şehirlerimizi doğaya rağmen değil, doğayla birlikte planlamamız gerektiğini gösteriyor. Siz yaşadığınız şehirde bu farkı hissediyor musunuz?",
        need: [["Mavzu", "ısı|sıcak|şehir|beton|asfalt"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Sabablar", "neden|çünkü|yüzünden|sebep|örneğin"], ["Oqibatlar", "sonuç|sağlık|tüketim|artıyor|yaşlı"], ["Oʻquvchiga murojaat", "siz|sizce|yorum|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
        qs: [
          { q: "Kütüphaneye gider misiniz? Neden?", kw: "kütüphane|kitap|sessiz|ders|çalış|ödünç|okumak|genellikle|bazen|çünkü",
            m: "Sınav dönemlerinde kütüphaneye sık sık gidiyorum, çünkü evde dikkatim çok kolay dağılıyor. Kütüphanenin sessiz ortamında çok daha verimli çalışıyorum. Bazen de oradan roman ödünç alıyorum." },
          { q: "Sabah rutininiz nasıldır?", kw: "sabah|kalk|kahvaltı|saat|duş|yürü|kahve|çay|her gün|genellikle",
            m: "Genellikle sabah yedide kalkıyorum. Önce bir bardak su içip kısa bir duş alıyorum, sonra ailemle birlikte kahvaltı yapıyorum. Evden çıkmadan önce günün planını telefonuma not ediyorum." },
          { q: "Yaşadığınız bölgenin en sevdiğiniz yöresel yemeği hangisidir?", kw: "yemek|yöresel|pilav|lezzet|tarif|annem|bayram|sev|özellikle|çünkü",
            m: "Bölgemizin en sevdiğim yöresel yemeği pilav. Özellikle düğünlerde ve bayramlarda büyük kazanlarda pişiriliyor. Bence onu özel yapan, herkesin aynı sofrada buluşmasına vesile olması." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["yuzyuze", "goruntulu"], lv: "B1",
        d: "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|arkadaş|park|sohbet|yüz yüze|tablet|ekran|görüntülü|büyükanne|aile|uzak|gül|birinci|ikinci|farklı",
            m: "Birinci resimde parkta bir bankta oturup sohbet eden birkaç arkadaş görüyorum. Birbirlerine bakarak gülüyorlar, biri eliyle bir şey anlatıyor. İkinci resimde ise evde tabletten görüntülü konuşan bir aile var; ekranda büyükanne ve büyükbaba görünüyor. Birinci resimde insanlar aynı yerdeler ve birbirlerine dokunabiliyorlar, ikincisinde ise uzakta olsalar da teknoloji sayesinde birbirlerini görebiliyorlar." },
          { q: "Uzakta yaşayan akrabalarınızla nasıl iletişim kurarsınız?", kw: "telefon|görüntülü|mesaj|ziyaret|bayram|hafta|akraba|genellikle|bazen|uzak",
            m: "Genellikle haftada bir kez görüntülü arama yapıyorum. Özellikle büyükannemle konuşurken onun yüzünü görmek bana çok iyi geliyor. Bayramlarda ise mutlaka ziyaretlerine gidiyoruz." },
          { q: "Sizce görüntülü konuşmalar yüz yüze görüşmelerin yerini tutabilir mi?", kw: "görüntülü|yüz yüze|sarıl|dokun|duygu|beden dili|bence|çünkü|tam|yerini",
            m: "Bence tam olarak tutamaz. Görüntülü konuşma uzaktaki insanları yakın hissettiriyor, ama birine sarılmak ya da aynı sofrada oturmak çok farklı. Ayrıca ekranda beden dilini tam olarak anlamak zor." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["mutfakusta"], lv: "B2",
        d: "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce yöresel yemekler neden önemlidir?", "Siz hangi yemeği yapmayı biliyorsunuz? Bunu kimden öğrendiniz?", "Hazır yiyecekler yöresel mutfakları tehdit ediyor mu?"],
            kw: "yemek|yöresel|aşçı|şef|sebze|taze|tarif|anne|kültür|gelenek|hazır|fast food|mutfak|öğren",
            m: "Resimde bir restoran mutfağında çalışan bir aşçı ve onun yanında genç bir çırak görüyorum. Tezgâhta taze sebzeler ve baharatlar var. Aşçı, çırağına bir yemeğin nasıl hazırlanacağını gösteriyor; ikisi de çok dikkatli görünüyor.\n\nBence yöresel yemekler çok önemli, çünkü bir bölgenin tarihini, iklimini ve kültürünü yansıtıyorlar. Bir yemeğin tarifi, kuşaktan kuşağa aktarılan bir hatıra gibi. Ayrıca yöresel yemekler turistleri çekiyor ve yerel ekonomiye katkı sağlıyor.\n\nBen en iyi mercimek çorbası yapmayı biliyorum. Bunu küçükken annemden öğrendim. Hâlâ onun gibi yapamıyorum ama her seferinde biraz daha yaklaştığımı düşünüyorum.\n\nBence hazır yiyecekler yöresel mutfaklar için gerçek bir tehdit. Özellikle gençler, hızlı ve kolay olduğu için hazır yemekleri tercih ediyor ve geleneksel tarifleri öğrenmiyor. Ancak son yıllarda sosyal medyada eski tarifleri paylaşan pek çok genç aşçı da var. Bu yüzden okullarda yemek atölyeleri düzenlenirse ve aileler çocuklarını mutfağa davet ederse, bu miras yaşamaya devam edebilir." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
        qs: [
          { q: "«Ezbere dayalı sınavlar kaldırılmalı mı?»",
            pro: ["Ezber, eleştirel düşünmeyi ve yaratıcılığı geliştirmez.", "Ezberlenen bilgiler sınavdan sonra kısa sürede unutulur.", "Sınav kaygısı öğrencilerin ruh sağlığını olumsuz etkiler."],
            con: ["Bazı temel bilgilerin ezberlenmesi gerekir; örneğin çarpım tablosu.", "Sınavlar herkesi aynı ölçütle değerlendiren adil bir yoldur.", "Alternatif değerlendirme yöntemleri daha öznel olabilir."],
            kw: "ezber|sınav|düşünme|yaratıcı|unut|kaygı|temel|adil|ölçüt|proje|değerlendirme|öğrenci|bence|öte yandan",
            m: "Ezbere dayalı sınavlar, eğitim tartışmalarının en eski konularından biri. Bu sınavların kaldırılmasını savunanlar, ezberin eleştirel düşünmeyi ve yaratıcılığı geliştirmediğini söylüyor. Gerçekten de pek çok öğrenci, sınavdan bir gün önce ezberlediği bilgileri birkaç hafta sonra tamamen unutuyor. Üstelik yalnızca tek bir sınavın sonucuna bağlı bir sistem, öğrencilerde ciddi bir kaygıya yol açıyor ve ruh sağlıklarını olumsuz etkiliyor.\n\nÖte yandan sınavları savunanların da haklı olduğu noktalar var. Bazı temel bilgilerin ezberlenmesi gerçekten gerekli; çarpım tablosunu ya da bir dilin temel kelimelerini bilmeden ileri düzeyde düşünmek mümkün değil. Ayrıca sınavlar, herkesi aynı ölçütle değerlendiren ve kişisel ilişkilerden bağımsız, görece adil bir yöntem. Proje ve sunum gibi alternatif yöntemler ise öğretmenin kişisel yargısına daha açık olabilir.\n\nBence çözüm sınavları tamamen kaldırmak değil, onların ne ölçtüğünü değiştirmek. Sınavlar bilgiyi ezberleyip tekrar etmeyi değil, o bilgiyi yeni bir durumda kullanabilmeyi ölçmeli. Bunun yanında öğrencinin yıl boyunca hazırladığı projeler de değerlendirmeye katılırsa, hem daha adil hem de daha anlamlı bir sistem kurulabilir." }
        ]
      }
    ]
  }
};
