// 13. Bilet — «Kültür, gelenek ve değişim» (2026-12-09). Our own ticket on the frame of b1–b4; its ideas come from the deneme
// book's third test (the bamboo story, aftershocks, e-books, Turkish coffee, music across generations, migration), every
// text, dialogue and question is rewritten and made harder. tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b13", tr: "13. Bilet", uz: "13-bilet · Madaniyat va anʼanalar",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Kahveyi genellikle şekerli içmeyi severim.", "Az şekerli olsun lütfen, yanında da su.", "Bu fincanlar büyükannemden kaldı."], 1,
            "Savol: «Kahveniz nasıl olsun?» (qahvangiz qanday boʻlsin?) — B: kam shakarli, yonida suv. A — umumiy odat, buyurtma emas.", { audio: ask("Ayşe", "f", "Kahveniz nasıl olsun?") }),
          Q(Q1, ["Bayramda bütün aile köyde toplanacağız.", "Geçen bayram çok güzel hediyeler aldık.", "Bayram namazı sabah erkenden kılınıyor."], 0,
            "Savol: «Bayramda nereye gidiyorsunuz?» (bayramda qayerga borasizlar?) — A: butun oila qishloqda yigʻilamiz.", { audio: ask("Can", "m", "Bayramda nereye gidiyorsunuz?") }),
          Q(Q1, ["Konser salonu şehrin tam merkezinde.", "Bu grubun bütün şarkılarını ezbere biliyorum.", "Maalesef biletler bir saatte tükenmiş."], 2,
            "Savol: «Konsere bilet alabildin mi?» (konsertga chipta ola oldingmi?) — C: afsuski, chiptalar bir soatda tugab qolibdi.", { audio: ask("Oya", "f", "Konsere bilet alabildin mi?") }),
          Q(Q1, ["Tabii, ama önce annemden tarifini isteyeyim.", "Mantı en sevdiğim yemeklerden biridir.", "Dün akşam çok güzel bir lokantaya gittik."], 0,
            "Savol: «Bu akşam bize mantı yapar mısın?» (bugun kechqurun bizga manti qilib berasanmi?) — A: albatta, avval onamdan retseptini soʻray.", { audio: ask("Cem", "m", "Bu akşam bize mantı yapar mısın?") }),
          Q(Q1, ["Müze pazartesi günleri kapalı oluyor.", "Çok, özellikle eski el yazmaları etkileyiciydi.", "Müze kartımı geçen yıl almıştım."], 1,
            "Savol: «Müzeyi beğendin mi?» (muzey yoqdimi?) — B: juda, ayniqsa eski qoʻlyozmalar taʼsirli edi.", { audio: ask("Ece", "f", "Müzeyi beğendin mi?") }),
          Q(Q1, ["Babam bu oyunu bana yedi yaşında öğretti.", "Tavla tahtası salondaki dolabın içinde.", "Bu akşam olmaz, ama yarın bir el oynarız."], 2,
            "Savol: «Bir el tavla oynayalım mı?» (bir qoʻl nard oʻynaymizmi?) — C: bugun boʻlmaydi, ertaga oʻynaymiz.", { audio: ask("Tolga", "m", "Bir el tavla oynayalım mı?") }),
          Q(Q1, ["Düğün temmuzda, deniz kenarında olacak.", "Gelinlik gerçekten çok şık ve sadeydi.", "Düğünlerde genellikle halay çekilir."], 0,
            "Savol: «Düğün ne zaman ve nerede?» (toʻy qachon va qayerda?) — A: iyulda, dengiz boʻyida.", { audio: ask("Gül", "f", "Düğün ne zaman ve nerede?") }),
          Q(Q1, ["Bu kitabı geçen hafta bir sahaftan aldım.", "Açıkçası pek sayılmaz, daha çok film izliyorum.", "Kitapçı akşam dokuza kadar açık oluyor."], 1,
            "Savol: «Çok kitap okur musun?» (koʻp kitob oʻqiysanmi?) — B: rostini aytsam, unchalik emas, koʻproq kino koʻraman.", { audio: ask("Kaan", "m", "Çok kitap okur musun?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B2", o: DY,
        d: "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Spiker: "f" }, [
          L("Spiker", "Sabırla ilgili en sık anlatılan hikâyelerden biri, bambu yetiştiren bir çiftçiyle ilgilidir."),
          L("Spiker", "Çiftçi tohumu toprağa eker, her gün sular ve gübreler. Ama ilk yıl topraktan tek bir filiz bile çıkmaz. İkinci, üçüncü ve dördüncü yıl da durum değişmez."),
          L("Spiker", "Komşuları onunla alay eder, boşuna emek harcadığını söyler. Çiftçi ise hiçbir şey söylemeden işine devam eder."),
          L("Spiker", "Beşinci yılın baharında küçük bir filiz görünür ve inanılmaz bir hızla büyümeye başlar. Yalnızca altı hafta içinde boyu yirmi metreyi aşar."),
          L("Spiker", "Peki bambu altı haftada mı bu kadar büyümüştür? Hayır. Görünmeyen beş yıl boyunca toprağın altında, bu boyu taşıyacak güçlü bir kök ağı oluşturmuştur. O kökler olmasaydı, hızlı büyüme de mümkün olmazdı."),
          L("Spiker", "Bilim insanları bu hikâyenin bazı ayrıntılarının abartıldığını hatırlatıyor; yine de anlattığı ders geçerliliğini koruyor: emeğin sonuçları çoğu zaman hemen görünmez, ama boşa gitmez.")
        ]),
        qs: [
          S("Bambu, ekildikten birkaç ay sonra filiz vermeye başlamıştır.", 1, "Yanlış: toʻrt yil davomida bitta ham nihol chiqmagan."),
          S("Çiftçi, sonuç göremediği yıllarda da bambuyla ilgilenmeyi sürdürmüştür.", 0, "Doğru: har kuni sugʻorgan va oʻgʻitlagan."),
          S("Komşular, çiftçinin sabrını takdir edip onu desteklemiştir.", 1, "Yanlış: uni masxara qilishgan."),
          S("Bambunun hızlı büyümesi, yıllarca oluşturduğu kökler sayesinde mümkün olmuştur.", 0, "Doğru: koʻrinmas besh yil ichida kuchli ildizlar hosil boʻlgan."),
          S("Bilim insanları hikâyenin bütün ayrıntılarının doğru olduğunu söylemektedir.", 1, "Yanlış: baʼzi tafsilotlar boʻrttirilganini eslatishadi."),
          S("Hikâyeye göre emeğin sonuçları her zaman hemen görülür.", 1, "Yanlış: natijalar koʻpincha darhol koʻrinmaydi.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
        o: ["Ekranlardan uzaklaşıp yüz yüze oyunlara dönmek", "Bir el sanatının sabır öğretmesi", "Aile mutfağının unutulmaya yüz tutması", "Elle yazılmış bir mektubun değeri", "Çocukluk mahallesinin değişen yüzü", "Eski tariflerin yeni kuşağa taşınması"],
        audio: A({ Selma: "f", Burak: "m", Leyla: "f", Emre: "m" }, [
          L("Selma", "Babaannem geçen yıl vefat ettiğinde, mutfaktaki bir çekmecede onun eski bir defterini bulduk. İçinde elli yıl boyunca yazdığı tarifler vardı; bazılarının kenarına notlar düşmüştü. Ben de bu tarifleri tek tek deneyip fotoğraflıyorum ve kuzenlerimle paylaşıyorum. Böylece onun yemekleri yalnızca bizim sofralarımızda değil, çocuklarımızın sofralarında da yaşayacak."),
          L("Burak", "Arkadaşlarla buluştuğumuzda herkes telefonuna gömülüyordu. Bir gün birimiz eski bir kutu oyunu getirdi ve o akşam saatlerce güldük. Şimdi her cuma, mahalledeki bir kafede toplanıp masa oyunları oynuyoruz. Kural basit: telefonlar masanın ortasındaki bir sepete konuyor."),
          L("Leyla", "Bir yıl önce ebru kursuna başladım. İlk haftalarda boyalar hep birbirine karışıyor, istediğim deseni bir türlü yapamıyordum. Hocam bana acele etmememi, suyun kendi ritmini beklememi söyledi. Şimdi işten yorgun döndüğümde birkaç ebru yapmak, bana hiçbir şeyin vermediği bir sakinlik veriyor; aceleyle hiçbir güzel şeyin yapılamayacağını öğrendim."),
          L("Emre", "Uzun zamandır yurt dışında yaşayan bir arkadaşıma doğum gününde e-posta yerine el yazısıyla bir mektup gönderdim. İki hafta sonra beni aradı ve mektubu okurken ağladığını söyledi. Bir mesajı silip yeniden yazmak bu kadar kolayken, kâğıda dökülen her kelimenin ne kadar özenle seçildiğini o zaman fark ettim.")
        ]),
        qs: [
          S("1. konuşmacı (Selma)", 5, "Buvisining eski retseptlarini yangi avlodga yetkazyapti: F. C — unutilish haqida emas, aksincha saqlash haqida."),
          S("2. konuşmacı (Burak)", 0, "Telefonlardan uzoqlashib stol oʻyinlariga qaytish: A."),
          S("3. konuşmacı (Leyla)", 1, "Ebru unga sabrni oʻrgatgan: B."),
          S("4. konuşmacı (Emre)", 3, "Qoʻlda yozilgan xatning qadri: D. Ortiqcha: C va E.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
        map: {
          w: 370, h: 200,
          gate: { t: "Giriş", x: 0, y: 92, w: 22, h: 16 },
          paths: [[22, 100, 358, 100], [185, 100, 185, 8], [185, 100, 185, 194]],
          marks: [{ t: "Saat Kulesi", x: 185, y: 100, r: 14 }],
          img: { src: "img/mock/b13-kroki.jpg", w: 1000, h: 562, alt: "Kroki: eski şehir — batıda Giriş, ortadan Çarşı Caddesi, meydanda Saat Kulesi, kuzeye Kule Sokağı, güneye Han Sokağı; A–H harfli binalar" },
          boxes: [
            { l: "A", x: 34, y: 40, w: 84, h: 48 }, { l: "B", x: 34, y: 112, w: 84, h: 48 },
            { l: "C", x: 262, y: 40, w: 84, h: 48 }, { l: "D", x: 262, y: 112, w: 84, h: 48 },
            { l: "E", x: 122, y: 8, w: 50, h: 52 }, { l: "F", x: 198, y: 8, w: 50, h: 52 },
            { l: "G", x: 122, y: 140, w: 50, h: 52 }, { l: "H", x: 198, y: 140, w: 50, h: 52 }
          ]
        },
        audio: A({ Kaan: "m" }, [
          L("Kaan", "Eski şehir turumuza hoş geldiniz! Şu anda batıdaki girişteyiz ve Çarşı Caddesi boyunca doğuya doğru yürüyeceğiz."),
          L("Kaan", "Caddeye girer girmez sağınızdaki eski taş bina şehir müzesi. Müzenin tam karşısındaki bina ise restorasyonda olduğu için şu an kapalı."),
          L("Kaan", "Meydana geldiğimizde saat kulesini göreceksiniz. Buradan sola, yani kuzeye, Kule Sokağı’na dönüyoruz. Sokağın sağındaki bina geleneksel kahve evi; Türk kahvesini burada közde pişiriyorlar."),
          L("Kaan", "Kahve evinin tam karşısındaki bina ise şehrin en eski sahafı. Nadir kitaplar arıyorsanız mutlaka uğrayın."),
          L("Kaan", "Şimdi meydana dönüp Han Sokağı’ndan güneye iniyoruz. Solunuzdaki büyük bina tarihî han; bugün el sanatları çarşısı olarak kullanılıyor."),
          L("Kaan", "Son olarak meydana dönün ve caddeden doğuya devam edin. Caddenin sonunda solunuzda kalan bina kent tiyatrosu.")
        ]),
        qs: [
          S("Şehir müzesi", 1, "Gʻarbdan sharqqa yurganda darhol oʻngdagi (janubdagi) bino: B. A — roʻparasi, taʼmirda."),
          S("Kahve evi", 5, "Maydondan shimolga burilganda koʻchaning oʻng (sharq) tomoni: F."),
          S("Sahaf", 4, "Qahvaxonaning roʻparasi (gʻarb tomoni): E."),
          S("Tarihî han", 7, "Janubga tushganda chapdagi (sharqdagi) katta bino: H."),
          S("Kent tiyatrosu", 2, "Koʻchaning oxirida chapdagi (shimoldagi) bino: C. Ortiqcha: A, D, G.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Selin Hanım’a göre evlilik yaşının yükselmesinin başlıca nedeni nedir?",
            ["Gençlerin evliliğe tamamen karşı olması", "Eğitim süresinin uzaması ve ekonomik kaygılar", "Ailelerin evliliğe artık izin vermemesi"], 1,
            "«Eğitim süresi uzadı… iş bulmak ve ev sahibi olmak zorlaştı»: B.",
            { h: "1-suhbat · Nega kech turmush quramiz?", audio: A({ Sunucu: "f", "Selin Hanım": "f" }, [
              L("Sunucu", "Selin Hanım, son yıllarda insanların daha geç evlendiğini görüyoruz. Bu bir evlilik karşıtlığı mı?"),
              L("Selin Hanım", "Hayır, araştırmalar gençlerin büyük çoğunluğunun hâlâ evlenmek istediğini gösteriyor. Değişen, zamanlama. Eğitim süresi uzadı; üniversiteden sonra yüksek lisans yapanların sayısı arttı. Ayrıca iş bulmak ve ev sahibi olmak eskisinden çok daha zor."),
              L("Sunucu", "Peki bazı insanlar neden hiç evlenmemeyi seçiyor?"),
              L("Selin Hanım", "En sık duyduğumuz gerekçe, doğru kişiyi bulamamak ve mutsuz bir evlilik yerine yalnız yaşamayı tercih etmek. Toplumun bu tercihe bakışı da artık eskisi kadar sert değil."),
              L("Sunucu", "Aşkın bilimsel bir açıklaması var mı?"),
              L("Selin Hanım", "Aşkın ilk aşamasında beyinde dopamin gibi maddeler artıyor; bu da kişinin dikkatini sevdiği insana yoğunlaştırıyor ve ona bağlanmasını kolaylaştırıyor. Ama uzun süreli bir ilişkiyi ayakta tutan şey kimyadan çok, saygı ve emek.")
            ]) }),
          Q("Selin Hanım’a göre dopamin artışının etkisi nedir?",
            ["Kişinin mantıklı düşünme gücünü artırması", "Dikkatin sevilen kişiye yoğunlaşması", "Uzun ilişkileri tek başına ayakta tutması"], 1,
            "«Kişinin dikkatini sevdiği insana yoğunlaştırıyor»: B. C — buni u «kimyadan çok, saygı ve emek» deydi."),
          Q("Mehmet Bey’e göre artçı depremler hakkında hangisi doğrudur?",
            ["Ana depremden her zaman daha büyüktür.", "Zamanla sıklığı ve büyüklüğü azalır.", "Yalnızca ana depremden sonraki gün yaşanır."], 1,
            "«Zaman geçtikçe hem sayıları hem de büyüklükleri azalıyor»: B.",
            { h: "2-suhbat · Zilziladan keyin", audio: A({ Gül: "f", "Mehmet Bey": "m" }, [
              L("Gül", "Mehmet Bey, geçen haftaki depremden sonra hâlâ sarsıntılar hissediyoruz. Daha büyük bir deprem mi geliyor?"),
              L("Mehmet Bey", "Anlıyorum, bu çok korkutucu. Hissettikleriniz büyük olasılıkla artçı depremler. Ana depremden sonra yer kabuğu yeni dengesini ararken bu küçük sarsıntılar oluşur. Genellikle ana depremden daha küçüktürler ve zaman geçtikçe hem sayıları hem de büyüklükleri azalır."),
              L("Gül", "Ne kadar sürebilir?"),
              L("Mehmet Bey", "Büyük depremlerden sonra haftalarca, hatta aylarca sürebilir. Ancak daha büyük bir depremin olmayacağını kesin olarak söyleyemeyiz; bu yüzden hasarlı binalara girmemek çok önemli."),
              L("Gül", "Peki evde ne yapmalıyız?"),
              L("Mehmet Bey", "Ağır eşyaları duvara sabitleyin ve kapının yanında su, el feneri, ilaç ve belgelerinizin bulunduğu bir deprem çantası hazır tutun. Ailenizle deprem sonrası nerede buluşacağınızı da önceden kararlaştırın.")
            ]) }),
          Q("Mehmet Bey’in önerilerinden biri hangisidir?",
            ["Sarsıntı durana kadar balkonda beklemek", "Hasarlı binaya eşyalarını almak için girmek", "Ailece önceden bir buluşma yeri belirlemek"], 2,
            "«Ailenizle deprem sonrası nerede buluşacağınızı… kararlaştırın»: C. B — aksincha, shikastlangan binoga kirmaslik kerak."),
          Q("Usta Tolga Bey’e göre ebrunun en zor yanı nedir?",
            ["Boyaların çok pahalı olması", "Suyun ve boyanın kontrol edilememesi", "Desenlerin tamamen önceden çizilmesi"], 1,
            "«Su sizin dediğinizi yapmaz… onu yönetemezsiniz, ona uyarsınız»: B.",
            { h: "3-suhbat · Ebru ustasi", audio: A({ Sunucu: "f", Tolga: "m" }, [
              L("Sunucu", "Tolga Bey, otuz yıldır ebru yapıyorsunuz. Bu sanatı bilmeyenlere nasıl anlatırsınız?"),
              L("Tolga", "Ebru, kıvamlı bir suyun yüzeyine boyaları serpip onlarla desen oluşturma ve bu deseni kâğıda aktarma sanatı. Her ebru tektir; aynı deseni ikinci kez yapamazsınız."),
              L("Sunucu", "En zor yanı ne?"),
              L("Tolga", "Su sizin dediğinizi yapmaz. Boyanın nasıl dağılacağını tam olarak kontrol edemezsiniz; onu yönetemezsiniz, ona uyarsınız. Öğrencilerime ilk öğrettiğim şey sabır."),
              L("Sunucu", "Ebru 2014’te UNESCO listesine alındı. Bu ne değiştirdi?"),
              L("Tolga", "İlgi arttı, özellikle gençler arasında. Ama asıl mesele, ustadan çırağa aktarılan bilginin devam etmesi. Bir kitaptan ya da videodan öğrenilemeyecek incelikler var; onlar ancak yan yana çalışarak öğrenilir.")
            ]) }),
          Q("Tolga Bey’e göre ebrunun geleceği için asıl önemli olan nedir?",
            ["Bilginin ustadan çırağa aktarılmaya devam etmesi", "Ebru videolarının internette çoğalması", "Ebrunun yalnızca müzelerde sergilenmesi"], 0,
            "«Asıl mesele, ustadan çırağa aktarılan bilginin devam etmesi»: A.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Selin Hanım": "f" }, [
          L("Selin Hanım", "Bugün sık sorulan bir soruyu ele alacağız: ekrandan okumak, kâğıttan okumakla aynı şey mi?"),
          L("Selin Hanım", "Önce e-kitabı tanımlayalım. E-kitap, basılı bir kitabın içeriğini telefon, tablet, bilgisayar ya da özel okuma cihazları gibi dijital araçlarla okunabilir hâle getiren bir yayın biçimidir."),
          L("Selin Hanım", "E-kitapların yaygınlaşmasının temel nedeni, mobil cihazların hayatımızın her alanına girmesidir. Yüzlerce kitabı cebinizde taşıyabilir, gece yarısı bile birkaç saniyede yeni bir kitaba ulaşabilirsiniz. Yazı boyutunu büyütebilmek, görme sorunu yaşayanlar için de büyük bir kolaylık."),
          L("Selin Hanım", "Peki anlama açısından durum nasıl? Son yıllarda yapılan pek çok araştırmanın sonuçlarını birleştiren çalışmalar ilginç bir eğilim gösteriyor: özellikle bilgi içeren metinlerde, okuyucular basılı metni ekrandakinden biraz daha iyi anlıyor. Bu fark, okuyucu zaman baskısı altındayken daha da belirginleşiyor."),
          L("Selin Hanım", "Araştırmacılar bunu ekranda okurken daha hızlı ve yüzeysel taramaya eğilimli olmamızla açıklıyor. Üstelik okuyucular ekranda ne kadar iyi anladıklarını olduğundan fazla tahmin ediyor."),
          L("Selin Hanım", "Hikâye anlatan metinlerde ise iki ortam arasında belirgin bir fark bulunmuyor. Yani sorun ekranın kendisinden çok, ekranda nasıl okuduğumuzla ilgili."),
          L("Selin Hanım", "Çevresel etki de sanıldığı kadar basit değil. Bir okuma cihazının üretimi önemli miktarda kaynak gerektirir; cihaz ancak uzun yıllar boyunca çok sayıda kitap okumak için kullanıldığında basılı kitaba göre çevre dostu hâle gelir."),
          L("Selin Hanım", "Sonuç olarak mesele bir tercih yapmak değil, amaca uygun ortamı seçmek: dikkat gerektiren bir ders kitabı için kâğıt, yolculukta bir roman için ekran pekâlâ iyi bir seçim olabilir.")
        ]),
        qs: [
          Q("Konuşmacıya göre e-kitapların yaygınlaşmasının temel nedeni nedir?",
            ["Basılı kitapların giderek pahalılaşması", "Mobil cihazların hayatın her alanına girmesi", "Kütüphanelerin birer birer kapanması"], 1,
            "«Temel nedeni, mobil cihazların hayatımızın her alanına girmesidir»: B."),
          Q("Araştırmalara göre bilgi içeren metinlerde hangi sonuç görülmektedir?",
            ["Ekranda okunan metin her zaman daha iyi anlaşılır.", "Basılı metin ekrandakinden biraz daha iyi anlaşılır.", "İki ortam arasında hiçbir fark bulunmamaktadır."], 1,
            "Maʼlumot beruvchi matnlarda bosma matn biroz yaxshiroq tushuniladi: B. C — hikoya matnlari uchun."),
          Q("Zaman baskısı farkı nasıl etkilemektedir?",
            ["Farkı daha belirgin hâle getirmektedir.", "Farkı tamamen ortadan kaldırmaktadır.", "Ekranda okuyanların lehine çevirmektedir."], 0,
            "«Bu fark, okuyucu zaman baskısı altındayken daha da belirginleşiyor»: A."),
          Q("Konuşmacıya göre ekranda okurken yaşanan sorunlardan biri hangisidir?",
            ["Gözlerin kalıcı olarak zarar görmesi", "Metinlerin cihazda sık sık kaybolması", "Anlama düzeyini olduğundan fazla tahmin etmek"], 2,
            "«Ne kadar iyi anladıklarını olduğundan fazla tahmin ediyor»: C."),
          Q("Konuşmacının çevresel etki hakkındaki görüşü nedir?",
            ["E-kitaplar her durumda çevre dostudur.", "Cihaz uzun süre kullanılırsa çevre dostu olabilir.", "Basılı kitaplar çevreye hiçbir zarar vermez."], 1,
            "Qurilma koʻp yillar koʻp kitob uchun ishlatilsagina ekologik foydali: B."),
          Q("Konuşmacının vardığı sonuç nedir?",
            ["Okullarda yalnızca basılı kitaplar kullanılmalıdır.", "E-kitaplar basılı kitapların yerini tamamen alacaktır.", "Okuma amacına göre uygun ortam seçilmelidir."], 2,
            "«Mesele bir tercih yapmak değil, amaca uygun ortamı seçmek»: C.")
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
        title: "Bir Fincan Kahvenin Hatırı",
        text: "Türk kahvesi, yalnızca bir içecek değil; yüzyıllardır sohbetin, misafirperverliğin ve dostluğun (1) ___ bir gelenektir. Kahvenin İstanbul’a on altıncı yüzyılda geldiği ve kısa sürede şehirde ilk kahvehanelerin açıldığı (2) ___. Bu mekânlar zamanla yalnızca kahve içilen yerler olmaktan çıkmış; insanların haberleştiği, kitap okuduğu ve tartıştığı birer buluşma noktasına dönüşmüştür.\n\nTürk kahvesini diğer kahvelerden ayıran, hazırlanış biçimidir. Çok ince çekilmiş kahve, soğuk su ve isteğe göre şekerle birlikte cezvede yavaş yavaş pişirilir; süzülmeden, (3) ___ fincana dökülür. Yanında mutlaka bir bardak su, çoğu zaman da lokum ikram edilir. Suyun kahveden önce içilmesi, ağzı temizleyerek kahvenin tadının daha iyi (4) ___ sağlar.\n\nKahve, toplumsal hayatın önemli anlarında da yer alır. Kız isteme geleneğinde gelin adayının pişirdiği kahve, ailelerin tanışmasının bir parçasıdır. «Bir fincan kahvenin kırk yıl hatırı vardır» sözü ise küçük bir iyiliğin bile (5) ___ anlatır.\n\nTürk kahvesi kültürü ve geleneği, 2013 yılında UNESCO’nun İnsanlığın Somut Olmayan Kültürel Mirası Listesi’ne alındı. Bu karar, geleneğin yalnızca korunmasına değil, dünyanın dört bir yanında (6) ___ da katkı sağladı.",
        o: ["unutulmaması gerektiğini", "köpüğüyle birlikte", "tanınmasına", "simgesi olan", "alınmasını", "bilinmektedir", "unutulabileceğini", "süzülerek"],
        qs: [
          S("1. boşluk", 3, "«Dostluğun simgesi olan bir gelenek» — doʻstlik ramzi boʻlgan anʼana."),
          S("2. boşluk", 5, "«…açıldığı bilinmektedir» — maʼlum."),
          S("3. boşluk", 1, "«Süzülmeden, köpüğüyle birlikte fincana dökülür» — koʻpigi bilan. «Süzülerek» — oldingi «süzülmeden» ga zid."),
          S("4. boşluk", 4, "«Tadının daha iyi alınmasını sağlar» — taʼmini yaxshiroq his qilishni taʼminlaydi."),
          S("5. boşluk", 0, "«Küçük bir iyiliğin bile unutulmaması gerektiğini anlatır» — kichik yaxshilik ham unutilmasligi kerak."),
          S("6. boşluk", 2, "«Dünyanın dört bir yanında tanınmasına da katkı sağladı» — tanilishiga. Ortiqcha: «unutulabileceğini», «süzülerek».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
        o: [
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
        qs: [
          S("SAZ EVİ — Bağlama ve kanun derslerine kayıtlar başladı. Hiç nota bilmeyenler için başlangıç grupları; haftada iki akşam.", 2, "Saz va qonun darslari: C."),
          S("YILDIZLI SİNEMA — Temmuz ve ağustos boyunca her cuma akşamı parkta açık hava gösterimleri. Minderinizi getirmeyi unutmayın.", 4, "Yozda parkda ochiq havoda kino: E."),
          S("KÜLTÜR KART — Tek kartla şehirdeki on iki müzeye bir yıl boyunca yarı fiyatına girin. Öğrencilere ek indirim.", 1, "Oʻn ikki muzeyga chegirmali kirish: B."),
          S("KALEM VE KÂĞIT — Her ay toplanan yazarlık grubumuzda üyeler öykülerini okuyor, birbirine görüş bildiriyor. Yeni üyelere kapımız açık.", 6, "Hikoyalarini oʻqib, fikr oladigan guruh: G."),
          S("SAHAF KÖŞESİ — Okunmuş kitaplarınızı getirin, değerini biz belirleyelim; dilerseniz para, dilerseniz başka kitap alın.", 3, "Eski kitoblarni sotish yoki almashtirish: D."),
          S("MİNİK RESSAMLAR — Cumartesi sabahları ebeveyn ve çocuklar için birlikte boyama ve seramik atölyesi.", 0, "Ota-ona va bolalar uchun shanba ustaxonasi: A."),
          S("ANADOLU SOFRASI — Usta aşçılarımızdan Gaziantep, Hatay ve Karadeniz mutfağının yöresel yemeklerini öğrenin.", 5, "Usta oshpazlardan mahalliy taomlar: F."),
          S("HALAY TOPLULUĞU — Halk oyunları ekibimize her yaştan yeni üye arıyoruz. Deneyim şart değil; provalar salı ve perşembe.", 7, "Xalq raqslari jamoasi: H. Ortiqcha: I (teatr) va J (til lageri).")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
        title: "Bir Şehrin Görünmeyen Hafızası",
        o: ["Turizmin Geleneği Sahneye Dönüştürmesi", "Kayıt Altına Alınan Sesler", "Ustadan Çırağa Geçemeyen Bilgi", "Bir Kahvehanede Hayat Bulan Anlatı Sanatı", "Mimarinin Değişen Yüzü", "Kaybolmaya Yüz Tutan Ağızlar", "Ortak Sofranın Birleştirici Gücü", "Mevsimleri Karşılayan Kutlamalar"],
        qs: [
          S("Eskiden kahvehanelerde, tek başına sahneye çıkan bir anlatıcı, elinde yalnızca bir mendil ve bir sopayla saatlerce hikâye anlatırdı. Farklı karakterleri sesini değiştirerek canlandırır, dinleyicilerini bazen güldürür bazen düşündürürdü. Meddah adı verilen bu sanatçılar, televizyon ve sinemanın yaygınlaşmasıyla neredeyse ortadan kalktı; bugün yalnızca birkaç kişi bu geleneği sürdürmeye çalışıyor.", 3,
            "Qahvaxonada hikoya aytuvchi meddah sanʼati: D.", { h: "I. paragraf" }),
          S("Bir bakır ustası, mesleğini otuz yılda, ustasının yanında çalışarak öğrendiğini anlatıyor. Ancak bugün çırak bulmakta zorlanıyor; gençler bu uzun ve zahmetli öğrenme sürecine sabır göstermek yerine daha hızlı para kazandıran işleri tercih ediyor. Usta, kendisinden sonra atölyesinin kapanacağından endişe ediyor.", 2,
            "Ustadan shogirdga oʻtmayotgan bilim: C.", { h: "II. paragraf" }),
          S("Bazı köylerde düğünlerde ve bayramlarda kazanlarda saatlerce pişirilen keşkek, bütün köylünün katkısıyla hazırlanır. Kimi buğdayı getirir, kimi eti, kimi odunu. Yemek pişerken davullar çalınır, herkes sırayla kazanı karıştırır. Uzmanlar bu geleneğin bir yemekten çok, topluluğu bir arada tutan bir dayanışma biçimi olduğunu vurguluyor.", 6,
            "Hamma birga tayyorlaydigan keşkek — umumiy dasturxon birlashtiradi: G.", { h: "III. paragraf" }),
          S("Her yıl mayıs ayının başında kutlanan Hıdrellez, baharın gelişini ve doğanın uyanışını simgeler. İnsanlar o gece dileklerini kâğıda yazıp bir gül ağacının dibine bırakır, ateşin üzerinden atlar. Benzer kutlamalar farklı adlarla Balkanlardan Orta Asya’ya kadar geniş bir coğrafyada yaşatılıyor.", 7,
            "Bahor kelishini nishonlash: H.", { h: "IV. paragraf" }),
          S("Dil bilimciler, Anadolu’nun bazı köylerinde yalnızca yaşlıların kullandığı kelimelerin ve söyleyiş biçimlerinin hızla kaybolduğunu belirtiyor. Okul, televizyon ve göç nedeniyle gençler standart dili konuşuyor; büyükanne ve büyükbabaların kullandığı pek çok kelime ise onlarla birlikte yok olma tehlikesiyle karşı karşıya.", 5,
            "Yoʻqolib borayotgan shevalar: F.", { h: "V. paragraf" }),
          S("Bu kaybın önüne geçmek için bazı üniversiteler, köy köy dolaşarak yaşlıların anlattığı masalları, türküleri ve hatıraları kaydediyor. Toplanan binlerce saatlik ses kaydı dijital bir arşivde saklanıyor ve araştırmacıların erişimine açılıyor. Böylece bir gün konuşulmayacak olsalar bile, bu seslerin hiç değilse kaydı kalacak.", 1,
            "Yozib olinayotgan ovozlar — raqamli arxiv: B. Ortiqcha: A va E.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "C1", o: DYV,
        d: "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
        title: "Kuşaklar Arasında Müzik",
        text: "Bir ailede üç kuşağın aynı arabada yolculuk yaptığını düşünün. Büyükanne radyoda eski bir türkü çalmasını isterken, anne doksanlı yılların pop şarkılarını açmak ister; arka koltuktaki genç ise kulaklığını takıp kendi listesini dinlemeyi tercih eder. Bu tablo, müzik zevklerinin yalnızca kişisel değil, aynı zamanda kuşaksal olduğunu gösteriyor.\n\nAraştırmalar, insanların müzik zevkinin büyük ölçüde on üç ile yirmi dört yaş arasında şekillendiğini ortaya koyuyor. Bu dönemde dinlenen şarkılar, kimlik arayışının, ilk arkadaşlıkların ve güçlü duyguların yaşandığı yıllarla iç içe geçtiği için hafızada özel bir yer ediniyor. Bu yüzden pek çok yetişkin, ömrü boyunca gençlik yıllarının müziğine geri dönüyor ve «eskiden şarkılar daha güzeldi» diye düşünüyor.\n\nKuşaklar arasındaki farkı belirleyen yalnızca yaş değil, müziğe erişim biçimidir. Plak ve kaset döneminde bir albümü satın almak bir emek ve yatırım gerektiriyordu; bu nedenle dinleyiciler bir albümü baştan sona, defalarca dinler, şarkı sözlerini ezberlerdi. Dijital platformlar ise milyonlarca şarkıyı tek bir dokunuşla erişilebilir kıldı. Bu bolluk, dinleyicinin keşfetme olanağını genişletirken, bir şarkıyla kurulan bağı da çoğu zaman anlık ve yüzeysel hâle getirdi. Bugün pek çok şarkının ilk otuz saniyesinde dinleyiciyi yakalamak zorunda olması, şarkı yapısını bile değiştirmiş durumda.\n\nSosyal medya ise müziğin işlevini dönüştürdü. Gençler artık müziği yalnızca dinlemiyor; kısa videolarla dans ediyor, yorumluyor ve onu kendilerini ifade etmenin bir aracı olarak kullanıyor. Bu süreçte bir şarkının popülerliği çoğu zaman müzikal niteliğinden çok, platformların algoritmalarına bağlı hâle geliyor. Öte yandan aynı platformlar, unutulmuş eski şarkıları da beklenmedik biçimde yeniden gündeme taşıyabiliyor; otuz yıl önceki bir şarkının bir gecede gençler arasında yeniden popüler olması artık şaşırtıcı değil.\n\nKuşaklar arasında köprü kuran örnekler de az değil. Eski şarkıların yeni düzenlemeleri ya da halk müziğiyle elektronik müziği birleştiren projeler, farklı yaşlardan dinleyicileri bir araya getirebiliyor. Ancak bu karşılaşmalar çoğu zaman tesadüfi kalıyor ve sistemli bir kültürel aktarıma dönüşmüyor.\n\nSonuç olarak her kuşağın müziği, kendi döneminin teknolojik, ekonomik ve toplumsal koşullarının bir yansımasıdır. Önemli olan bu farkları bir çatışma alanı olarak değil, karşılıklı bir zenginleşme fırsatı olarak görmektir.",
        qs: [
          Q("Metne göre insanların gençlik yıllarının müziğine geri dönmesinin nedeni nedir?",
            ["O yıllarda müziğin teknik kalitesinin daha yüksek olması", "Bu şarkıların güçlü duygular yaşanan yıllarla iç içe geçmesi", "Yetişkinlerin yeni şarkılara ulaşmakta zorlanması", "Eski şarkıların radyolarda daha sık çalınması"], 1,
            "Bu qoʻshiqlar kuchli tuygʻular yillari bilan chambarchas bogʻlangan: B."),
          Q("Plak ve kaset döneminde dinleme alışkanlıkları nasıldı?",
            ["Dinleyiciler şarkıların yalnızca başını dinlerdi.", "Albümler emek gerektirdiği için defalarca dinlenirdi.", "Müzik çoğunlukla canlı konserlerde dinlenirdi.", "Dinleyiciler her gün yeni sanatçılar keşfederdi."], 1,
            "Albom olish mehnat talab qilgani uchun uni qayta-qayta tinglashgan: B."),
          Q("Dijital platformların şarkı yapısı üzerindeki etkisi nedir?",
            ["Şarkıların giderek uzamasına yol açmıştır.", "Şarkı sözlerinin önemini artırmıştır.", "Şarkıların açılışını daha çarpıcı olmaya zorlamıştır.", "Albümlerin baştan sona dinlenmesini kolaylaştırmıştır."], 2,
            "«İlk otuz saniyesinde dinleyiciyi yakalamak zorunda olması, şarkı yapısını bile değiştirmiş»: C."),
          Q("Kuşakları buluşturan projelerle ilgili yazarın görüşü nedir?",
            ["Bu projeler kültürel aktarımı tamamen sağlamaktadır.", "Bu projeler yalnızca gençlerin ilgisini çekmektedir.", "Bu projeler eski müziğin unutulmasına yol açmaktadır.", "Bu projeler köprü kurar, ama sistemli bir aktarım sağlamaz."], 3,
            "«Çoğu zaman tesadüfi kalıyor ve sistemli bir kültürel aktarıma dönüşmüyor»: D."),
          S("Araştırmalara göre müzik zevki büyük ölçüde ergenlik ve gençlik yıllarında şekillenir.", 0, "Doğru: 13–24 yosh oraligʻida."),
          S("Metne göre sosyal medya yalnızca yeni şarkıların popüler olmasını sağlamaktadır.", 1, "Yanlış: unutilgan eski qoʻshiqlarni ham qaytaradi."),
          S("Bugün bir şarkının popülerliği çoğu zaman algoritmalarla da ilişkilidir.", 0, "Doğru: «algoritmalarına bağlı hâle geliyor»."),
          S("Gençlerin çoğu artık hiç albüm satın almamaktadır.", 2, "Verilmemiş: bu haqda maʼlumot yoʻq."),
          S("Yazara göre kuşaklar arasındaki müzik farkı bir çatışma kaynağı olarak görülmelidir.", 1, "Yanlış: oʻzaro boyish imkoniyati sifatida.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
        title: "Göç ve Çok Kültürlü Toplumlar",
        text: "A) Göç, insanlık tarihi kadar eskidir. İnsanlar yüzyıllar boyunca daha iyi bir yaşam, güvenlik ya da yeni fırsatlar aramak için doğdukları topraklardan ayrılmış; gittikleri yerlerde yeni kültürel etkileşimler ve ekonomik ilişkiler kurmuştur. Günümüzde ekonomik eşitsizlikler, iklim değişikliği, eğitim ve iş olanakları gibi etkenler bir araya geldiği için göç hareketleri hem daha yoğun hem de daha karmaşık hâle gelmiştir. Pek çok sosyolog, göçün artık istisnai bir durum değil, küresel dünyanın kalıcı bir özelliği olduğunu vurgulamaktadır.\n\nB) Göçmenlerin yeni topluma uyum sağlaması, çok kültürlü bir yapının sağlıklı işlemesi için büyük önem taşır. Ancak uyum, yalnızca göçmenlerden beklenen tek yönlü bir çaba değildir. Ev sahibi toplumun da farklılıklara açık olması, eğitim, sağlık ve iş olanaklarına eşit erişim sağlaması gerekir. Araştırmalar, dil kurslarına erken erişimin ve çocukların okula hızla dahil edilmesinin uyum sürecini belirgin biçimde kolaylaştırdığını göstermektedir.\n\nC) Göçün ekonomik etkileri de sıklıkla tartışılır. Kimileri göçmenlerin iş piyasasında rekabeti artırdığını ve ücretleri düşürdüğünü öne sürer. Oysa pek çok çalışma, göçmenlerin çoğu zaman yerli iş gücünün tercih etmediği alanlarda çalıştığını, yeni işletmeler kurarak istihdam yarattığını ve yaşlanan nüfusa sahip ülkelerde iş gücü açığını kapattığını ortaya koymaktadır. Etkiler, ülkenin ekonomik yapısına ve uygulanan politikalara göre önemli farklılıklar gösterir.\n\nD) Çok kültürlülüğün en görünür yüzü gündelik hayattır. Bir şehrin pazarında farklı ülkelerin baharatları satılır, sokaklarında birçok dil duyulur, mutfakları birbirinden etkilenir. Bu çeşitlilik toplumsal yaşamı zenginleştirirken, ön yargılar ve iletişim sorunları da gerilimlere yol açabilir. Uzmanlara göre bu gerilimleri azaltmanın en etkili yolu, farklı grupların okul, iş yeri ve mahalle gibi ortak alanlarda düzenli olarak bir araya gelmesidir; çünkü ön yargılar çoğu zaman tanımadığımız insanlara yöneliktir.\n\nE) Göçmenlerin ikinci ve üçüncü kuşakları ise genellikle iki kültür arasında bir köprü işlevi görür. Evde ailelerinin dilini konuşup okulda yaşadıkları ülkenin dilini öğrenen bu gençler, kimi zaman «nereye ait olduklarını» sorgulasalar da iki kültürün değerlerini bir araya getirebilen bir kimlik geliştirebilirler. Bu kimliğin bir eksiklik değil, bir zenginlik olarak görülmesi, çok kültürlü toplumların geleceği açısından belirleyicidir.",
        qs: [
          Q("A paragrafına göre sosyologlar göçü nasıl değerlendirmektedir?",
            ["Yalnızca doğal afet dönemlerine özgü bir olgu olarak", "Küresel dünyanın kalıcı bir özelliği olarak", "Önümüzdeki yıllarda sona erecek bir eğilim olarak", "Yalnızca ekonomik nedenlere bağlı bir hareket olarak"], 1,
            "«Göçün artık istisnai bir durum değil, küresel dünyanın kalıcı bir özelliği olduğunu»: B."),
          Q("B paragrafına göre uyum süreci nasıl tanımlanmaktadır?",
            ["Yalnızca göçmenlerin yerine getirmesi gereken bir görev", "Ev sahibi toplumun da sorumluluk aldığı iki yönlü bir süreç", "Devletin hiçbir rol oynamadığı bireysel bir çaba", "Yalnızca dil öğrenmekle tamamlanan bir süreç"], 1,
            "«Tek yönlü bir çaba değildir… ev sahibi toplumun da…»: B. Ikki savolda bir xil harf — tasodif emas, mazmunga qarang."),
          Q("D paragrafına göre ön yargıları azaltmanın en etkili yolu nedir?",
            ["Farklı grupların ortak alanlarda buluşması", "Göçmenlerin ayrı mahallelerde yaşamasının sağlanması", "Farklı kültürlerin festivallerinin yasaklanması", "Yalnızca medyada tanıtım kampanyaları yapılması"], 0,
            "«Ortak alanlarda düzenli olarak bir araya gelmesi»: A."),
          S("Göçmenlerin ekonomiye etkisine ilişkin farklı görüşler ve araştırma bulguları", 2, "C xatbosh — iqtisodiy taʼsir."),
          S("İki kültür arasında büyüyen gençlerin kimlik arayışı", 4, "E xatbosh — ikkinchi va uchinchi avlod."),
          S("Dil kurslarına erken erişimin uyumu kolaylaştırdığını gösteren araştırmalar", 1, "B xatbosh. Ortiqcha: A va D.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Belediye Kültür Müdürlüğünden bir e-posta aldınız:\n\n«Sayın Mahalle Sakinimiz,\n\nMahallenizdeki eski sinema binası, uzun süredir kullanılmıyordu. Binayı yenileyerek bir kültür merkezine dönüştürmeyi planlıyoruz. Merkezde bir kütüphane, sergi salonu, atölyeler ve küçük bir sahne bulunacak.\n\nMerkezde hangi etkinliklerin düzenlenmesini istersiniz? Çalışma saatleri ve ücretler konusunda önerileriniz nelerdir? Görüşlerinizi bizimle paylaşmanızı rica ederiz.\n\nBelediye Kültür Müdürlüğü»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "Shu mahallada oʻsgan, hozir boshqa shaharda yashovchi doʻstingiz Selin’ga xat yozing: yangilik haqida nima his qilyapsiz va markazda nima boʻlishini xohlaysiz.",
        tr: "Bu mahallede birlikte büyüdüğünüz ve şimdi başka bir şehirde yaşayan arkadaşınız Selin’e kısa bir e-posta yazınız. Bu haberle ilgili duygularınızı ve merkezde neler olmasını istediğinizi anlatınız.",
        m: "Sevgili Selin, sana çok güzel bir haberim var! Çocukken birlikte gittiğimiz eski sinema kültür merkezine dönüşecekmiş. Çok heyecanlandım, çünkü bina yıllardır boş duruyordu ve hep üzülüyordum. Bence orada film gösterimleri yine yapılmalı, bir de çocuklar için resim atölyesi açılmalı. Bayramda gelince birlikte gideriz, değil mi? Sevgiler!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|selin"], ["His-tuygʻu", "heyecan|sevin|mutlu|üzül|şaşır|harika|güzel"], ["Istak", "bence|olmalı|açılmalı|yapılmalı|isterim|keşke|olsun"], ["Savol", "değil mi|sence|sen de|sen ne"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Madaniyat boshqarmasiga rasmiy xat yozing: loyiha haqidagi fikringiz, qanday tadbirlar boʻlishini xohlashingiz va ish vaqti hamda narxlar boʻyicha takliflaringiz.",
        tr: "Belediye Kültür Müdürlüğüne resmî bir e-posta yazınız. Projeyle ilgili görüşlerinizi belirtiniz; merkezde hangi etkinliklerin düzenlenmesini istediğinizi ve çalışma saatleri ile ücretler konusundaki önerilerinizi açıklayınız.",
        m: "Sayın Belediye Kültür Müdürlüğü,\n\nMahallemizdeki eski sinema binasının kültür merkezine dönüştürülmesi haberini büyük bir memnuniyetle okudum. Yıllardır boş duran ve her geçen gün biraz daha yıpranan bu tarihî binanın yeniden hayat bulması, mahallemiz için çok değerli bir adım olacaktır. Ancak yenileme sırasında binanın eski cephesinin korunmasını özellikle rica ediyorum.\n\nMerkezde öncelikle film gösterimlerinin sürdürülmesini öneriyorum; böylece binanın geçmişi de yaşatılmış olur. Bunun yanında çocuklar için resim ve müzik atölyeleri, yaşlılar için el sanatları kursları ve yerel sanatçıların eserlerini sergileyebileceği bir salon düzenlenebilir.\n\nÇalışma saatlerinin, işten dönenlerin de yararlanabilmesi için akşam dokuza kadar uzatılmasını rica ediyorum. Ayrıca öğrenciler ve emekliler için ücretlerin indirimli olması, merkezin herkes tarafından kullanılmasını sağlayacaktır. Hafta sonları da açık olması büyük bir kolaylık olur.\n\nİlginiz için şimdiden teşekkür ederim.\n\nSaygılarımla,\nCan Yıldız",
        need: [["Rasmiy murojaat", "sayın|değerli|müdürlüğü"], ["Fikr", "memnuniyet|sevin|değerli|olumlu|güzel|ancak|endişe"], ["Tadbirlar", "atölye|gösterim|kurs|sergi|konser|etkinlik"], ["Vaqt va narx", "saat|ücret|indirim|ücretsiz|akşam|hafta sonu"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar|teşekkür ederim"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Forumga post yozing: «Globallashuv mahalliy madaniyatlarga tahdid soladimi?» Fikringizni dalil va misollar bilan asoslang.",
        tr: "Kültür üzerine bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Küreselleşme yerel kültürleri tehdit ediyor mu?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Küresel köyde yerel kalmak\n\nMerhaba arkadaşlar! Kültür ve gelenekler konusuna ilgi duyan biri olarak bu soruya kendi gözlemlerimle cevap vermek istiyorum.\n\nBence küreselleşme yerel kültürler için gerçek bir risk taşıyor. Dünyanın her yerinde aynı markalardan giyiniyor, aynı dizileri izliyor ve aynı şarkıları dinliyoruz. Örneğin benim şehrimde eskiden her mahallede bir aşçı dükkânı vardı; bugün onların yerini büyük zincir restoranlar aldı. Gençler büyükannelerinin bildiği türküleri, yemekleri ve hatta bazı kelimeleri artık bilmiyor. Bu kayıp, yavaş ve sessiz olduğu için çoğu zaman fark edilmiyor; fark edildiğinde ise genellikle iş işten geçmiş oluyor.\n\nÖte yandan küreselleşmenin yerel kültürleri tanıtmak için büyük bir fırsat sunduğunu da kabul etmeliyiz. Sosyal medya sayesinde küçük bir köyde yapılan bir halı ya da yöresel bir yemek bütün dünyada tanınabiliyor. Bazı genç girişimciler, geleneksel el sanatlarını internette satarak hem bu sanatları yaşatıyor hem de para kazanıyor. Turistler de bir ülkenin yerel kültürünü merak ettikçe, o kültüre sahip çıkmak için yeni bir neden doğuyor.\n\nSonuç olarak küreselleşme kendi başına bir tehdit değil; asıl mesele, ona nasıl yaklaştığımız. Kendi kültürümüzü bilir ve sahiplenirsek, küresel dünyada onu kaybetmek yerine tanıtabiliriz.\n\nSiz ne düşünüyorsunuz? Yorumlarda buluşalım!",
        need: [["Mavzu", "küresel|kültür|gelenek|yerel"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Dalil va misol", "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"], ["Ikkinchi tomon", "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"], ["Oʻquvchiga murojaat", "siz ne düşünüyorsunuz|sizce|yorum|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
        qs: [
          { q: "Ailenizde bayramları nasıl geçirirsiniz?", kw: "bayram|aile|ziyaret|yemek|büyük|akraba|hediye|sabah|toplan|tatlı",
            m: "Bayramlarda sabah erkenden kalkıp önce büyüklerimizi ziyaret ediyoruz ve ellerini öpüyoruz. Öğle yemeğinde bütün aile bir araya geliyor, annem en güzel yemeklerini hazırlıyor. Çocuklara da küçük hediyeler ve harçlık veriyoruz." },
          { q: "Ülkenizin en sevdiğiniz geleneksel yemeği nedir? Neden?", kw: "yemek|pilav|lezzet|sev|aile|tarif|geleneksel|çünkü|annem|özel",
            m: "En sevdiğim geleneksel yemek pilav. Özellikle hafta sonları ailece büyük bir kazanda pişiriyoruz. Bence onu özel yapan şey yalnızca lezzeti değil, herkesin aynı sofrada toplanmasına vesile olması." },
          { q: "Hangi tür müzikleri dinlemekten hoşlanırsınız?", kw: "müzik|şarkı|pop|klasik|türkü|dinle|sev|çünkü|sanatçı|konser",
            m: "Genellikle pop ve halk müziği dinlemeyi seviyorum. Yolculuk yaparken türküler bana çocukluğumu hatırlatıyor. Çalışırken ise sözsüz, sakin müzikler tercih ediyorum, çünkü dikkatimi dağıtmıyor." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["kahvehane", "modernkafe"], lv: "B1",
        d: "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|kahvehane|kafe|tavla|çay|bilgisayar|telefon|yaşlı|genç|geleneksel|modern|sohbet|birinci|ikinci|farklı",
            m: "Birinci resimde geleneksel bir kahvehane görüyorum. Yaşlı adamlar ince belli bardaklarda çay içiyor ve tavla oynuyor; birbirleriyle yüksek sesle sohbet ediyorlar. İkinci resimde ise modern bir kafe var. Gençler dizüstü bilgisayarlarıyla çalışıyor ya da telefonlarına bakıyor, ortam daha sessiz. Birinci mekân insanları bir araya getirirken, ikincisinde herkes kendi dünyasında gibi görünüyor." },
          { q: "Siz arkadaşlarınızla buluşmak için nasıl bir mekânı tercih edersiniz?", kw: "tercih|kafe|kahvehane|sessiz|sohbet|arkadaş|rahat|çünkü|genellikle|ucuz",
            m: "Ben arkadaşlarımla genellikle sakin ve küçük kafelerde buluşmayı tercih ediyorum. Çok kalabalık ve gürültülü yerlerde rahatça sohbet edemiyoruz. Bazen de parkta yürüyüş yapıp sohbet ediyoruz." },
          { q: "Sizce eski alışkanlıklar neden yavaş yavaş kayboluyor?", kw: "teknoloji|hız|zaman|genç|şehir|alışkanlık|değiş|bence|çünkü|telefon",
            m: "Bence en önemli neden hayatın hızlanması. İnsanların artık uzun sohbetlere ya da oyunlara zamanı yok. Ayrıca teknoloji, yüz yüze görüşmelerin yerini büyük ölçüde mesajlaşmaya bıraktı." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["ebru"], lv: "B2",
        d: "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce geleneksel sanatlar neden giderek daha az insan tarafından yapılıyor?", "Siz geleneksel bir sanatı öğrenmek ister misiniz? Hangisini ve neden?", "Bu sanatların yaşatılması için neler yapılabilir?"],
            kw: "ebru|usta|çırak|gelenek|sanat|sabır|genç|öğren|kurs|destek|devlet|okul|kaybol|yaşat",
            m: "Resimde yaşlı bir ebru ustası ve genç bir kadın görüyorum. Usta, suyun üzerindeki renkli boyalarla bir desen oluşturuyor; genç kadın da onu dikkatle izliyor ve not alıyor. Sanırım ustasından bu sanatı öğreniyor.\n\nBence geleneksel sanatların azalmasının en önemli nedeni, öğrenmenin uzun yıllar ve çok sabır gerektirmesi. Gençler daha hızlı sonuç veren ve daha çok para kazandıran işleri tercih ediyor. Ayrıca bu sanatlarla yapılan ürünler fabrika ürünlerine göre pahalı olduğu için satmak zorlaşıyor.\n\nBen ebru öğrenmeyi çok isterim. Çünkü hem çok estetik bir sanat hem de insanı sakinleştirdiğini düşünüyorum. Yoğun bir günün sonunda suyla ve renklerle uğraşmak bana iyi gelir.\n\nBu sanatların yaşatılması için okullarda tanıtıcı atölyeler düzenlenebilir. Devlet, ustalara çırak yetiştirmeleri için destek verebilir. Bunun yanında sosyal medya, bu sanatları gençlere sevdirmek için çok etkili bir araç olabilir; böylece eski bir gelenek yeni kuşaklarla yaşamaya devam eder." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
        qs: [
          { q: "«Tarihî binalar her durumda korunmalı mı, yoksa şehirlerin ihtiyaçlarına göre yerlerini yeni yapılara bırakabilir mi?»",
            pro: ["Tarihî binalar bir şehrin hafızası ve kimliğidir.", "Bir kez yıkılan tarihî yapı bir daha geri getirilemez.", "Korunan tarihî bölgeler turizm ve ekonomi için de değerlidir."],
            con: ["Büyüyen şehirlerin konut ve ulaşım ihtiyaçları da önemlidir.", "Bazı eski binalar deprem açısından güvenli değildir.", "Restorasyon çok pahalıdır ve kamu kaynaklarını zorlar."],
            kw: "tarih|bina|koru|yık|hafıza|kimlik|turizm|güvenli|deprem|restorasyon|maliyet|şehir|ihtiyaç|bence|öte yandan",
            m: "Tarihî binaların korunması meselesi, geçmişe duyduğumuz saygı ile bugünün ihtiyaçları arasında bir denge kurmayı gerektiriyor. Bu binaların mutlaka korunması gerektiğini savunanlar, onların bir şehrin hafızası ve kimliği olduğunu söylüyor. Gerçekten de bir kez yıkılan tarihî bir yapı bir daha asla geri getirilemez. Üstelik iyi korunmuş tarihî bölgeler turistleri çekerek şehir ekonomisine de önemli bir katkı sağlıyor.\n\nÖte yandan şehirlerin büyüdüğünü ve insanların konut, ulaşım ve okul gibi ihtiyaçlarının arttığını da görmezden gelemeyiz. Ayrıca bazı eski binalar deprem açısından ciddi risk taşıyor ve içlerinde yaşayanların güvenliği her şeyden önce gelmeli. Restorasyon da çoğu zaman yeni bir bina yapmaktan çok daha pahalı.\n\nBence tarihî değeri gerçekten yüksek olan yapılar her durumda korunmalı, gerekirse güçlendirilerek yeni işlevler kazandırılmalı; örneğin eski bir han kütüphaneye ya da müzeye dönüştürülebilir. Ancak her eski binayı tarihî eser saymak da gerçekçi değil. Uzmanların belirleyeceği açık kriterlerle hangi binaların korunacağına karar verilirse hem geçmişimizi kaybetmemiş hem de şehirlerimizi yaşanabilir kılmış oluruz." }
        ]
      }
    ]
  }
};
