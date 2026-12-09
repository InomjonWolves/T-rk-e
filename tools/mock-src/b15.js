// 15. Bilet — «Miras ve gündelik hayat» (2026-12-09). Our own ticket on the frame of b1–b4; its ideas come from the deneme
// book's fifth test (a great Ottoman master, a museum quarter, love and affection, muscle loss, virus mutation, the history
// of ice cream, an ancient site, courses, social change, e-commerce, noise, digital distraction), every text, dialogue and
// question is rewritten and made harder. The book's architect is replaced by Piri Reis (Sinan is in an earlier ticket), its
// Göbeklitepe text by Ephesus (Göbeklitepe is in b12) and its text on war refugees by food waste (no war topics).
// tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b15", tr: "15. Bilet", uz: "15-bilet · Meros va kundalik hayot",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Daha ilk haftam, ama ekip çok sıcak.", "Yarın bir iş görüşmesine gideceğim.", "İş yerim evime yürüme mesafesinde."], 0,
            "Savol: «Yeni işin nasıl gidiyor?» (yangi ishing qanday ketyapti?) — A: hali birinchi haftam, lekin jamoa juda samimiy.", { audio: ask("Ayşe", "f", "Yeni işin nasıl gidiyor?") }),
          Q(Q1, ["Yeni telefonumun kamerası çok iyi.", "Kusura bakma, sessizdeymiş, görmedim.", "Seni akşam sekizde aramayı düşünüyordum."], 1,
            "Savol: «Neden telefonu açmadın?» (nega telefonni olmading?) — B: kechirasan, ovozsiz rejimda ekan, koʻrmabman.", { audio: ask("Can", "m", "Neden telefonu açmadın?") }),
          Q(Q1, ["Filmin yönetmeni çok ünlü biri.", "Sekizde, ama reklamlar on dakika sürer.", "Bu filmi geçen yıl izlemiştim."], 1,
            "Savol: «Film kaçta başlıyor?» (film soat nechada boshlanadi?) — B: sakkizda, lekin reklamalar oʻn daqiqa davom etadi.", { audio: ask("Oya", "f", "Film kaçta başlıyor?") }),
          Q(Q1, ["Evet, köşeyi dönünce hemen solda.", "İlacını yemekten sonra içmelisin.", "Eczaneler pazar günü kapalı olur."], 0,
            "Savol: «Yakınlarda bir eczane var mı?» (yaqin atrofda dorixona bormi?) — A: ha, burilishdan keyin darhol chapda.", { audio: ask("Cem", "m", "Yakınlarda bir eczane var mı?") }),
          Q(Q1, ["Sunumumu dün gece bitirdim.", "Toplantı odası üçüncü katta.", "Evet, perşembe sabahına kaldı."], 2,
            "Savol: «Toplantı ertelendi mi?» (yigʻilish keyinga qoldirildimi?) — C: ha, payshanba ertalabga qoldi.", { audio: ask("Ece", "f", "Toplantı ertelendi mi?") }),
          Q(Q1, ["Dün akşam evde makarna yaptık.", "Harika fikir, yeni balıkçıya gidelim.", "Lokantalar hafta sonu çok kalabalık."], 1,
            "Savol: «Bu akşam dışarıda yemek yiyelim mi?» (bugun kechqurun tashqarida ovqatlanamizmi?) — B: zoʻr fikr, yangi baliq restoraniga boramiz.", { audio: ask("Tolga", "m", "Bu akşam dışarıda yemek yiyelim mi?") }),
          Q(Q1, ["Ahmet’le geçen yıl tanıştık.", "Bilmiyorum, bugün hiç uğramadı.", "Ahmet çok çalışkan biridir."], 1,
            "Savol: «Ahmet nerede, gördün mü?» (Ahmet qayerda, koʻrdingmi?) — B: bilmayman, bugun umuman kelmadi.", { audio: ask("Gül", "f", "Ahmet nerede, gördün mü?") }),
          Q(Q1, ["Kışın kayak yapmayı çok severim.", "Sıcak bir çay iyi gelirdi şimdi.", "Hem de nasıl; kalın bir şey giy."], 2,
            "Savol: «Dışarısı soğuk mu?» (tashqari sovuqmi?) — C: juda ham; qalin kiyim kiy. B — taklif, javob emas.", { audio: ask("Kaan", "m", "Dışarısı soğuk mu?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B2", o: DY,
        d: "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Spiker: "f" }, [
          L("Spiker", "On altıncı yüzyılın en ünlü Osmanlı denizcilerinden Piri Reis, denizcilik bilgisini gençliğinde amcası Kemal Reis’le birlikte çıktığı uzun yolculuklarda edindi."),
          L("Spiker", "1513 yılında ceylan derisi üzerine çizdiği dünya haritası, bugün hâlâ tarihçilerin ilgisini çekiyor. Piri Reis, bu haritayı hazırlarken yirmi kadar eski haritadan yararlandığını, bunlardan birinin Kolomb’a ait olduğunu haritanın üzerine kendi eliyle not etmiştir."),
          L("Spiker", "Ne yazık ki haritanın yalnızca üçte birlik bir bölümü günümüze ulaşabildi. Bu parçada Atlas Okyanusu, Avrupa ve Afrika’nın batı kıyıları ile Güney Amerika’nın doğu kıyıları görülüyor."),
          L("Spiker", "Harita yüzyıllarca unutulmuş, ancak 1929’da Topkapı Sarayı müzeye dönüştürülürken yapılan çalışmalar sırasında yeniden bulunmuştur."),
          L("Spiker", "Haritanın güney ucunda Antarktika’nın gösterildiğine dair iddialar zaman zaman gündeme gelse de, bilim insanlarının büyük çoğunluğu bu görüşü kabul etmiyor; o bölgenin büyük olasılıkla Güney Amerika kıyısının bükülmüş bir çizimi olduğunu düşünüyorlar."),
          L("Spiker", "Piri Reis’in bir diğer önemli eseri olan Kitab-ı Bahriye ise Akdeniz’in limanlarını, koylarını ve tehlikeli sığlıklarını ayrıntılı çizimlerle anlatan bir denizcilik rehberidir. UNESCO, haritanın beş yüzüncü yılı olan 2013’ü Piri Reis’i anma yılı ilan etmiştir.")
        ]),
        qs: [
          S("Piri Reis, denizcilik bilgisini amcasıyla birlikte yaptığı yolculuklarda edinmiştir.", 0, "Doğru: amakisi Kamol Rais bilan birga dengiz safarlarida oʻrgangan."),
          S("Haritanın tamamı günümüze eksiksiz olarak ulaşmıştır.", 1, "Yanlış: faqat uchdan bir qismi saqlangan."),
          S("Piri Reis, haritasını hazırlarken başka haritalardan da yararlanmıştır.", 0, "Doğru: yigirmaga yaqin eski xaritadan foydalangan."),
          S("Harita, Piri Reis’in ölümünden kısa süre sonra Avrupa’daki bir müzede bulunmuştur.", 1, "Yanlış: 1929-yilda Toʻpqopi saroyida topilgan."),
          S("Bilim insanlarının çoğu, haritanın Antarktika’yı gösterdiği iddiasını kabul etmektedir.", 1, "Yanlış: koʻpchilik bu fikrni qabul qilmaydi."),
          S("Kitab-ı Bahriye, Akdeniz kıyıları hakkında ayrıntılı bilgiler içermektedir.", 0, "Doğru: limanlar, koʻrfazlar va sayozliklar chizmalar bilan tasvirlangan.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
        o: ["Yazmanın insanı içten rahatlatması", "Yalnız yolculuğun insana kendini tanıtması", "Dinlemenin konuşmaktan daha etkili olması", "Sonuçtan çok sürecin değerini fark etmek", "Teknolojiyi hayatın merkezine koymak", "Yeni bir dilin dünyayı genişletmesi"],
        audio: A({ Selma: "f", Burak: "m", Leyla: "f", Emre: "m" }, [
          L("Selma", "Babamı kaybettikten sonra kimseyle konuşmak istemiyordum. Bir arkadaşım her gece yatmadan önce aklıma geleni bir deftere yazmamı önerdi. İlk günler sadece birkaç satır yazabildim; sonra sayfalar doldu. Şimdi fark ediyorum ki o defter, içimde biriken her şeyi boşalttığım güvenli bir yer oldu. Yazdıkça hafifledim."),
          L("Burak", "İlk maratonuma hazırlanırken tek düşüncem bitiş çizgisiydi. Yarışa iki hafta kala sakatlandım ve koşamadım. Çok üzüldüm, ama sonra geriye dönüp baktım: o altı ay boyunca her sabah erken kalkmış, sabrı ve düzeni öğrenmiştim. Madalya alamadım, ama asıl kazancın o yolda olduğunu anladım."),
          L("Leyla", "Otuz yaşıma girdiğimde ilk kez tek başıma Portekiz’e gittim. Yanımda bana karar verecek, beni yönlendirecek kimse yoktu. Kaybolduğum bir akşam, telaşlanmadan sorunu kendi başıma çözebildiğimi gördüm. Birkaç Portekizce kelime de öğrendim elbette, ama asıl keşfim, kendimin ne kadar güçlü olabildiğiydi."),
          L("Emre", "Yıllardır arabuluculuk yapıyorum; yani anlaşmazlık yaşayan insanları bir masada buluşturuyorum. Mesleğe başladığımda sürekli konuşur, çözüm önerirdim. Zamanla şunu öğrendim: insanlar en çok, sözleri kesilmeden dinlendiklerinde yumuşuyor. Bazen birkaç saniyelik bir sessizlik, uzun bir konuşmadan çok daha fazlasını başarıyor.")
        ]),
        qs: [
          S("1. konuşmacı (Selma)", 0, "Kundalik yozish uni yengillashtirgan: A."),
          S("2. konuşmacı (Burak)", 3, "Medal emas, tayyorgarlik yoʻli qadrli boʻlgan: D."),
          S("3. konuşmacı (Leyla)", 1, "Yolgʻiz safar oʻzini tanishga yordam bergan: B. F — bir necha soʻz oʻrgangan, lekin asosiy fikr bu emas."),
          S("4. konuşmacı (Emre)", 2, "Tinglash va jimlik gapirishdan kuchliroq: C. Ortiqcha: E va F.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
        map: {
          w: 370, h: 200,
          roads: [{ t: "Sahil Caddesi", x: 0, y: 180, w: 370, h: 18 }],
          gate: { t: "Giriş", x: 165, y: 160, w: 40, h: 16 },
          paths: [[185, 160, 185, 113], [185, 100, 80, 30], [185, 100, 290, 30]],
          marks: [{ t: "Çeşme", x: 185, y: 100, r: 13 }],
          img: { src: "img/mock/b15-kroki.jpg", w: 1000, h: 562, alt: "Kroki: Müzeler Bahçesi — güneyde Sahil Caddesi ve Giriş, ortada Çeşme, oradan kuzeybatıya ve kuzeydoğuya giden yollar; A–H harfli binalar" },
          boxes: [
            { l: "A", x: 95, y: 120, w: 66, h: 36 }, { l: "B", x: 209, y: 120, w: 66, h: 36 },
            { l: "C", x: 20, y: 70, w: 70, h: 40 }, { l: "D", x: 150, y: 8, w: 70, h: 40 },
            { l: "E", x: 10, y: 8, w: 62, h: 36 }, { l: "F", x: 298, y: 8, w: 62, h: 36 },
            { l: "G", x: 280, y: 70, w: 70, h: 40 }, { l: "H", x: 20, y: 124, w: 62, h: 36 }
          ]
        },
        audio: A({ Kaan: "m" }, [
          L("Kaan", "Müzeler Bahçesi’ne hoş geldiniz! Sahil Caddesi’ndeki ana girişten içeri girdik ve şimdi kuzeye, çeşmeye doğru yürüyoruz."),
          L("Kaan", "Girişin hemen sağındaki bina müzenin kütüphanesi; araştırmacılar randevu alarak çalışabiliyor. Solundaki bina ise şu an tadilatta olduğu için kapalı."),
          L("Kaan", "Çeşmeye vardığımızda yol ikiye ayrılıyor. Önce soldaki, kuzeybatıya giden yola sapalım. Bu yolun solunda kalan ilk bina Çini Müzesi; yüzyıllık karoları burada görebilirsiniz."),
          L("Kaan", "Aynı yolun sonunda karşımıza çıkan büyük bina ise Arkeoloji Müzesi. Bahçenin en eski ve en büyük binası burası."),
          L("Kaan", "Şimdi çeşmeye geri dönüyoruz. İki yolun arasında, kuzeyde kalan binayı görüyor musunuz? Orası restorasyon atölyesi; camlı duvarından uzmanların eski eserleri nasıl onardığını izleyebilirsiniz."),
          L("Kaan", "Son olarak sağdaki, kuzeydoğuya giden yola geçin. Bu yolun sağında kalan bina müze kafesi. Yolun sonundaki bina ise yeni sergi salonu; gelecek yıl açılacak.")
        ]),
        qs: [
          S("Kütüphane", 1, "Kirishdan shimolga yurganda darhol oʻngdagi bino: B. A — chapdagi, taʼmirda."),
          S("Çini Müzesi", 2, "Chap (shimoli-gʻarbiy) yoʻlning chap tomonidagi birinchi bino: C."),
          S("Arkeoloji Müzesi", 4, "Shu yoʻlning oxiridagi katta bino: E."),
          S("Restorasyon atölyesi", 3, "Ikki yoʻl orasida, shimolda: D."),
          S("Müze kafesi", 6, "Oʻng (shimoli-sharqiy) yoʻlning oʻng tomonida: G. Ortiqcha: A, F, H.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Selin Hanım’a göre aşk nedir?",
            ["Yalnızca evlilikte ortaya çıkan bir bağ", "Sevginin tek bir kişiye yönelen yoğun biçimi", "Herkese karşı duyulan genel bir yakınlık"], 1,
            "«Sevginin tek bir kişiye yönelmiş, en yoğun hâli»: B. C — bu «sevgi», «aşk» emas.",
            { h: "1-suhbat · Sevgi va ishq", audio: A({ Sunucu: "f", "Selin Hanım": "f" }, [
              L("Sunucu", "Selin Hanım, günlük hayatta «sevgi» ve «aşk» kelimelerini çoğu zaman birbirinin yerine kullanıyoruz. Aralarında bir fark var mı?"),
              L("Selin Hanım", "Var, hem de önemli bir fark. Sevgiyi ailemize, arkadaşlarımıza, hatta bir şehre ya da mesleğe karşı duyabiliriz; geniş ve genel bir yakınlıktır. Aşk ise sevginin tek bir kişiye yönelmiş, en yoğun hâlidir."),
              L("Sunucu", "Peki aşk neden zamanla değişiyor? İnsanlar «ilk günkü heyecan kalmadı» diye yakınıyor."),
              L("Selin Hanım", "Çünkü ilk dönemdeki o yoğun heyecan, beynin kısa süreli bir tepkisi. Araştırmalar bu evrenin genellikle bir iki yıl sürdüğünü gösteriyor. Ama bu, sevginin bittiği anlamına gelmiyor. Heyecanın yerini daha sakin ama çok daha derin bir bağlılık alıyor. Sorun, bu doğal geçişi bir kayıp sanmamızda.")
            ]) }),
          Q("Selin Hanım’a göre ilişkilerdeki asıl sorun nedir?",
            ["Heyecanın azalmasını bir kayıp sanmak", "Sevginin birkaç yıl içinde tamamen bitmesi", "İnsanların aşkı hiç yaşamamış olması"], 0,
            "«Sorun, bu doğal geçişi bir kayıp sanmamızda»: A. B — aksincha, sevgi tugamaydi."),
          Q("Doktor Tolga Bey’e göre kas kaybının sonuçlarından biri nedir?",
            ["Vücudun daha fazla enerji üretmesi", "Düşme ve kemik kırılması riskinin artması", "İştahın artması ve hızla kilo alınması"], 1,
            "«Düşme ve kırık riski belirgin biçimde artıyor»: B.",
            { h: "2-suhbat · Mushaklar va yosh", audio: A({ Gül: "f", Tolga: "m" }, [
              L("Gül", "Tolga Bey, yaş ilerledikçe kaslarımızın zayıfladığını söylüyorsunuz. Bu ne zaman başlıyor?"),
              L("Tolga", "Çoğu insanda otuzlu yaşlardan sonra. Hiçbir önlem alınmazsa, her on yılda kas kütlesinin yüzde üç ile sekizi arasında bir bölümü kaybedilebiliyor."),
              L("Gül", "Bunun günlük hayata etkisi ne oluyor?"),
              L("Tolga", "Kaslar yalnızca hareket için değil, dengemiz ve kemiklerimiz için de önemli. Kas azaldıkça metabolizma yavaşlıyor, merdiven çıkmak zorlaşıyor ve özellikle ileri yaşta düşme ve kırık riski belirgin biçimde artıyor."),
              L("Gül", "En büyük neden yaş mı?"),
              L("Tolga", "Yaş tek başına belirleyici değil. Asıl etken hareketsizlik ve yetersiz protein alımı. Haftada iki üç gün direnç egzersizi yapan yetmiş yaşındaki biri, hiç hareket etmeyen kırk yaşındaki birinden daha güçlü olabilir.")
            ]) }),
          Q("Tolga Bey’e göre kas kaybının asıl nedeni nedir?",
            ["Yaşın ilerlemesinin tek başına etkisi", "Çok sık ve yoğun spor yapılması", "Hareketsizlik ve yetersiz protein alımı"], 2,
            "«Asıl etken hareketsizlik ve yetersiz protein alımı»: C. A — yoshning oʻzi hal qiluvchi emas deydi."),
          Q("Mehmet Bey’e göre mutasyon nedir?",
            ["Virüsün başka bir canlıya dönüşmesi", "Virüsün tamamen ortadan kaybolması", "Kopyalanırken oluşan küçük değişiklikler"], 2,
            "«Virüs çoğalırken genetik bilgisini kopyalıyor… küçük hatalar oluşuyor»: C.",
            { h: "3-suhbat · Viruslar nega oʻzgaradi?", audio: A({ Sunucu: "f", "Mehmet Bey": "m" }, [
              L("Sunucu", "Mehmet Bey, grip aşısını neden her yıl yeniden olmamız gerekiyor? Bir kez olmak yetmiyor mu?"),
              L("Mehmet Bey", "Çünkü grip virüsü sürekli değişiyor. Virüs çoğalırken genetik bilgisini kopyalıyor ve bu kopyalama sırasında küçük hatalar oluşuyor. Bunlara mutasyon diyoruz."),
              L("Sunucu", "Mutasyon denince insanlar korkuyor; virüs bambaşka bir şeye mi dönüşüyor?"),
              L("Mehmet Bey", "Hayır, bu çok yaygın bir yanlış anlama. Mutasyonların büyük çoğunluğu zararsızdır, hatta bazıları virüsü zayıflatır. Virüs başka bir canlıya dönüşmez; yalnızca yüzeyindeki bazı yapılar biraz değişir."),
              L("Sunucu", "Peki bu değişiklik aşıyı nasıl etkiliyor?"),
              L("Mehmet Bey", "Bağışıklık sistemimiz virüsü tam da o yüzey yapılarından tanıyor. Yapılar değişince eski aşının koruması azalıyor. Bu yüzden bilim insanları her yıl hangi türlerin yayılacağını tahmin edip aşıyı yeniden hazırlıyor.")
            ]) }),
          Q("Mehmet Bey’e göre grip aşısının her yıl yenilenmesinin nedeni nedir?",
            ["Aşının vücutta yalnızca bir ay kalması", "Virüsün yüzey yapılarının değişmesi", "Virüsün her yıl daha tehlikeli olması"], 1,
            "«Yapılar değişince eski aşının koruması azalıyor»: B. C — mutatsiyalarning koʻpi zararsiz deyilgan.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Elif Hoca": "f" }, [
          L("Elif Hoca", "Bugün hepimizin sevdiği bir tatlının uzun yolculuğunu konuşacağız: dondurmanın."),
          L("Elif Hoca", "Soğuk tatlıların geçmişi binlerce yıl öncesine uzanıyor. Mezopotamya’da ve İran’da, dağlardan taşınan kar ve buz, toprağa gömülü buzhanelerde saklanır, sıcak günlerde meyve sularıyla karıştırılarak ikram edilirdi. Yani ilk soğuk tatlılar, bugünkü anlamda dondurmadan çok bir tür buzlu şerbetti."),
          L("Elif Hoca", "Çin’de ise milattan önceki yüzyıllarda süt ve pirinçten yapılan bir karışımın karla soğutularak yendiği biliniyor."),
          L("Elif Hoca", "Türk dünyasında ise Kaşgarlı Mahmud’un on birinci yüzyılda yazdığı Divanü Lügati’t-Türk’te, karla hazırlanan tatlı bir içecekten söz edildiği aktarılır. Osmanlı sarayında da yazın şerbetler, Uludağ’dan kalın keçelere sarılarak taşınan karla soğutulurdu."),
          L("Elif Hoca", "Peki karışımı gerçekten dondurmayı ne mümkün kıldı? Asıl dönüm noktası, buza tuz eklendiğinde sıcaklığın sıfırın çok altına düştüğünün keşfedilmesidir. Bu basit buluş sayesinde tatlıyı yalnızca soğutmak değil, dondurmak da mümkün oldu."),
          L("Elif Hoca", "Külahta dondurmanın yaygınlaşması ise 1904’te Amerika’daki bir dünya fuarına bağlanır; anlatılana göre kâseleri tükenen bir satıcı, yanındaki gözlemecinin hamurunu külah gibi kıvırmış."),
          L("Elif Hoca", "Son olarak Maraş dondurması. Onu bıçakla kesilecek kadar sıkı ve sakız gibi uzayan bir tatlı yapan şey, yabani orkidelerin yumrularından elde edilen salep. Ancak bir kilo salep için binlerce orkide yumrusu gerekiyor. Bu yüzden aşırı toplama, bazı orkide türlerini yok olma tehlikesiyle karşı karşıya bırakmış ve koruma kararları alınmasına yol açmıştır.")
        ]),
        qs: [
          Q("Konuşmacıya göre ilk soğuk tatlılar nasıl hazırlanıyordu?",
            ["Süt kaynatılıp soğuk suya bırakılarak", "Kar ya da buz meyve sularıyla karıştırılarak", "Bal ve un karışımı fırında dondurularak"], 1,
            "«Kar ve buz… meyve sularıyla karıştırılarak ikram edilirdi»: B."),
          Q("Konuşmacıya göre dondurma tarihindeki gerçek dönüm noktası nedir?",
            ["Buza tuz eklemenin sıcaklığı düşürdüğünün bulunması", "Sarayda şerbetlerin karla soğutulmaya başlanması", "Dondurmanın külahla satılmaya başlanması"], 0,
            "«Asıl dönüm noktası, buza tuz eklendiğinde sıcaklığın… düştüğünün keşfedilmesi»: A."),
          Q("Divanü Lügati’t-Türk hakkında ne söylenmektedir?",
            ["Dondurmanın tarifini ayrıntılı biçimde verdiği", "Karla hazırlanan tatlı bir içecekten söz ettiği", "Osmanlı sarayının mutfağını anlattığı"], 1,
            "«Karla hazırlanan tatlı bir içecekten söz edildiği aktarılır»: B."),
          Q("Osmanlı sarayında şerbetler nasıl soğutuluyordu?",
            ["Saray bahçesindeki derin kuyularda", "Uludağ’dan taşınan karla", "Denizden getirilen soğuk suyla"], 1,
            "«Uludağ’dan kalın keçelere sarılarak taşınan karla soğutulurdu»: B."),
          Q("Konuşmacıya göre Maraş dondurmasına kendine özgü kıvamını veren nedir?",
            ["Orkide yumrularından elde edilen salep", "İçine bolca eklenen keçi sütü kreması", "Çok uzun süre dövülen şekerli yoğurt"], 0,
            "«Onu… sakız gibi uzayan bir tatlı yapan şey… salep»: A."),
          Q("Konuşmacının salep konusunda dile getirdiği kaygı nedir?",
            ["Fiyatının her yıl hızla yükselmesi", "Bazı orkide türlerinin yok olma tehlikesi", "Dondurmanın tadını bozma ihtimali"], 1,
            "«Aşırı toplama, bazı orkide türlerini yok olma tehlikesiyle karşı karşıya bırakmış»: B.")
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
        title: "Denizin Terk Ettiği Kent: Efes",
        text: "İzmir’in Selçuk ilçesi yakınlarındaki Efes, antik çağda Ege’nin en zengin liman kentlerinden biriydi. Ancak Küçük Menderes Nehri’nin yüzyıllar boyunca taşıdığı alüvyonlar limanı yavaş yavaş (1) ___; deniz geri çekildikçe kent de ticari önemini yitirdi. Bugün antik liman, denizden yaklaşık beş kilometre içeride kalıyor.\n\nKentin simgesi hâline gelen Celsus Kütüphanesi, milattan sonra ikinci yüzyılda hem bir anıt mezar hem de bir kütüphane olarak (2) ___. Raflarında on iki bin kadar el yazması tomarın (3) ___ tahmin ediliyor. Ön cephesindeki dört kadın heykeli, bilgeliği, erdemi, aklı ve bilgiyi simgeliyor.\n\nAntik dünyanın yedi harikasından biri sayılan Artemis Tapınağı’ndan ise bugün, bataklık bir alanın ortasında yalnızca tek bir sütun (4) ___. Buna karşılık yaklaşık yirmi dört bin kişiyi (5) ___ büyük tiyatro, hâlâ zaman zaman konserlere ev sahipliği yapıyor.\n\n2015 yılında UNESCO Dünya Mirası Listesi’ne giren Efes’te kazılar, yüz yılı aşkın süredir (6) ___ ve uzmanlara göre kentin henüz yalnızca küçük bir bölümü gün yüzüne çıkarılmış durumda.",
        o: ["doldurdu", "inşa edildi", "saklandığı", "ayakta duruyor", "alabilen", "sürüyor", "yıkıldığı", "boşalttı"],
        qs: [
          S("1. boşluk", 0, "«Alüvyonlar limanı … doldurdu» — choʻkindilar portni toʻldirdi. «Boşalttı» maʼnoga zid."),
          S("2. boşluk", 1, "«Kütüphane olarak inşa edildi» — qurilgan (majhul nisbat)."),
          S("3. boşluk", 2, "«Tomarın saklandığı tahmin ediliyor» — saqlangani taxmin qilinadi."),
          S("4. boşluk", 3, "«Tek bir sütun ayakta duruyor» — bitta ustun tik turibdi."),
          S("5. boşluk", 4, "«Yirmi dört bin kişiyi alabilen tiyatro» — sigʻdira oladigan."),
          S("6. boşluk", 5, "«Kazılar yüz yılı aşkın süredir sürüyor» — davom etmoqda. Ortiqcha: «yıkıldığı», «boşalttı».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
        o: [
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
        qs: [
          S("Kuralları ezbere bildiği hâlde ağzını açınca kelime arayanlara: haftada üç akşam, en fazla altı kişilik gruplarda, ana dili bu dil olan eğitmenlerle yalnızca sohbet. Ders kitabı yok, dil bilgisi anlatımı yok.", 6, "Grammatikani biladi, lekin gapira olmaydi — suhbat kursi: G."),
          S("8–12 yaş arası meraklı çocuklar, blokları sürükleyerek önce basit karakterler, sonra kendi bölümleri olan küçük oyunlar tasarlıyor. Dönem sonunda aileler için bir oyun şenliği düzenleniyor.", 1, "Bolalar oʻz oʻyinini yaratadi: B."),
          S("Kalabalık karşısında kalbiniz hızlanıyor, söyleyeceklerinizi unutuyorsanız: nefes ve ses çalışmaları, kamera karşısında kısa konuşmalar ve her hafta küçük bir grup önünde uygulama.", 3, "Omma oldida gapirish qoʻrquvi: D."),
          S("Ürünleriniz harika ama kimse duymuyorsa: arama motorlarında görünürlük, paylaşım takvimi ve küçük bütçeli reklam kampanyaları üzerine uygulamalı bir program. Kendi işletmenizin hesabı üzerinden çalışıyoruz.", 4, "Oʻz biznesini internetda tanitish: E."),
          S("Bir sayfayı üç kez okuyup yine de aklınızda bir şey kalmıyorsa: gözün satırlardaki hareketini yeniden eğiten ve not almadan hatırlamanızı sağlayan teknikler. Sınav dönemindekilere indirim.", 5, "Tez va eslab qolib oʻqish: F."),
          S("Raporlarınızı saatler yerine dakikalar içinde hazırlayın: formüller, özet tablolar ve grafiklerle karmaşık sayıları anlamlı sonuçlara dönüştürün. Kursun sonunda kendi iş verilerinizle bir proje hazırlıyorsunuz.", 2, "Jadvallar bilan maʼlumot tahlili: C."),
          S("Berlin’de, Viyana’da ya da Zürih’te yeni bir hayata başlamak isteyen yetişkinlere: iki ayda, haftada beş gün yoğun ders; iş görüşmesi ve resmî daire canlandırmaları dahil.", 0, "Berlin, Vena, Syurix — nemis tili, tezkor kurs: A. G emas — bu yerda noldan oʻrganiladi."),
          S("Mesajlaşma, görüntülü arama, fotoğraf gönderme… Kendi telefonunuzu getirin; altmış yaş üstü katılımcılara sabırlı eğitmenlerle, yavaş tempoda ve bol tekrarla.", 7, "Keksalar uchun telefon darsi: H. Ortiqcha: I (sabzavot) va J (fotografiya).")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
        title: "Değişen Türkiye’de Gündelik Hayat",
        o: ["Ortak Gündemin Parçalanması", "Kırsaldan Kente Göçün Sona Ermesi", "Aynı Davranışa İki Farklı Bakış", "Yakın Duvarlar, Uzak Komşular", "Ziyaretçi Kalabalığı ile Koruma Arasında", "Dijital Sanatın Yükselişi", "İş Hayatına Katılımın Görünmeyen Bedeli", "Büyükanne ve Büyükbabaların Yeni Görevi"],
        qs: [
          S("Son elli yılda kentlere göç eden milyonlarca insan, çoğunlukla yüksek apartmanlarda yaşamaya başladı. Bugün pek çok kişi, yalnızca birkaç santimetrelik bir duvarla ayrıldığı komşusunun adını bile bilmiyor. Eskiden bir tabak yemekle başlayan komşuluk, yerini asansörde kısa bir selamlaşmaya bıraktı.", 3,
            "Bir-biriga yaqin yashab, uzoq qolgan qoʻshnilar: D. B emas — koʻchish tugagani aytilmagan.", { h: "I. paragraf" }),
          S("Kadınların eğitim düzeyi son otuz yılda belirgin biçimde yükseldi ve çalışan kadın sayısı arttı. Ancak araştırmalar, çalışan kadınların büyük bölümünün eve döndüğünde yemek, temizlik ve çocuk bakımının da yükünü tek başına taşıdığını gösteriyor. Sosyologlar bu duruma «ikinci mesai» adını veriyor.", 6,
            "Ish hayotidagi ishtirokning koʻrinmas narxi — «ikkinchi smena»: G.", { h: "II. paragraf" }),
          S("Eskiden bütün ülke akşam haberlerini aynı saatte, aynı kanalda izlerdi. Bugün ise herkes, ilgi alanlarına göre şekillenen kendi haber akışını okuyor. Bu durum bireysel tercihleri öne çıkarırken, toplumun aynı konuları konuşmasını ve ortak bir gündem etrafında buluşmasını giderek zorlaştırıyor.", 0,
            "Umumiy kun tartibining parchalanishi: A.", { h: "III. paragraf" }),
          S("Anne ve babanın birlikte çalıştığı ailelerde, çocukların bakımını giderek daha sık büyükanne ve büyükbabalar üstleniyor. Emeklilikte dinlenmeyi bekleyen pek çok yaşlı, kendini sabahtan akşama torun bakarken buluyor. Uzmanlar bu desteğin aileleri güçlendirdiğini, ama yaşlıların yorgunluğunun da çoğu zaman görmezden gelindiğini söylüyor.", 7,
            "Buvi va bobolarning yangi vazifasi — nevara qarash: H.", { h: "IV. paragraf" }),
          S("Kapadokya ve Efes gibi tarihî yerler, her yıl milyonlarca turisti ağırlıyor. Bu ilgi yerel ekonomiye büyük katkı sağlıyor; ancak aynı kalabalık, binlerce yıllık yapıların aşınmasını da hızlandırıyor. Yetkililer, gelirden vazgeçmeden mirası korumanın yollarını arıyor.", 4,
            "Turistlar oqimi va merosni asrash orasida: E.", { h: "V. paragraf" }),
          S("Bir genç, yemek masasında telefonuyla arkadaşlarına mesaj atmayı son derece doğal bulurken, büyükbabası bunu sofraya ve aile büyüklerine karşı bir saygısızlık olarak görebiliyor. Uzmanlara göre evdeki pek çok tartışmanın kaynağı, aslında niyet farkı değil, aynı davranışın farklı kuşaklarca farklı yorumlanması.", 2,
            "Bir xil xatti-harakatga ikki xil qarash: C. Ortiqcha: B va F.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "C1", o: DYV,
        d: "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
        title: "Sepetteki Dünya: Çevrim İçi Alışverişin İki Yüzü",
        text: "Birkaç dokunuşla sipariş verip ertesi gün kapıda paket teslim almak, artık milyonlarca insan için sıradan bir alışkanlık. Küresel salgın döneminde mağazaların kapanması e-ticareti büyük bir sıçramaya taşıdı; ancak salgın sona erdikten sonra da tüketicilerin büyük bölümü eski alışkanlıklarına dönmedi. Bu da sıçramanın geçici değil, kalıcı bir dönüşümün başlangıcı olduğunu gösteriyor.\n\nE-ticaretin en büyük çekiciliği, zaman ve mekân sınırını ortadan kaldırmasıdır. Mağaza mağaza dolaşmak yerine, binlerce ürün dakikalar içinde karşılaştırılabiliyor. Bu kolaylık özellikle küçük kasabalarda yaşayanlar için önemli: büyük mağazaların bulunmadığı bir yerde oturan biri, artık büyük şehirdeki ürün çeşitliliğine ulaşabiliyor. E-ticaret kentle kasaba arasındaki farkı tümüyle silmese de, en azından tüketim düzeyinde belirgin biçimde azaltıyor.\n\nFiyatları karşılaştırabilmek ve diğer alıcıların yorumlarını okuyabilmek, tüketiciyi daha bilinçli kılıyor ve satıcıları rekabete zorluyor. Ne var ki aynı şeffaflık yeni bir sorunu da doğurdu: parayla yazdırılan sahte yorumlar ve şişirilmiş puanlar. Tüketici, kendisine yardım etmesi beklenen bilgiye artık güvenip güvenemeyeceğini sorgular hâle geldi.\n\nGüvenlik de önemli bir endişe kaynağı. Sahte siteler, kart bilgilerinin çalınması ve dolandırıcılık, yalnızca mağdur olan kişiye zarar vermiyor; sektöre duyulan genel güveni de aşındırarak dürüst satıcıların bile müşteri kaybetmesine yol açabiliyor. Bu yüzden pek çok kullanıcı, tanınmış ve güvenli ödeme sistemleri sunan platformları tercih ediyor.\n\nÜrünü görmeden ve dokunmadan almak ise hâlâ en büyük çekincelerden biri. Bu sorun özellikle giyimde belirgin: beden ve renk beklentiyi karşılamadığında ürün geri gönderiliyor. Bazı ülkelerde çevrim içi alınan kıyafetlerin önemli bir bölümünün iade edildiği; iade edilen ürünlerin bir kısmının ise yeniden satılmak yerine imha edildiği biliniyor. Bu da kolaylığın görünmeyen bir çevresel bedeli olduğunu gösteriyor.\n\nTeknoloji bu sorunlara çözüm arıyor. Artırılmış gerçeklik uygulamaları, bir koltuğun salonda nasıl duracağını ya da bir gözlüğün yüze nasıl oturacağını ekranda görmeyi sağlıyor. Yapay zekâ destekli öneri sistemleri ise kullanıcının davranışlarını analiz ederek ona özel ürünler sunuyor; ama bu kişiselleştirme hem verilerimizin nasıl kullanıldığı konusunda yeni soru işaretleri doğuruyor hem de aslında ihtiyacımız olmayan ürünleri almaya yönelik dürtüsel alışverişi körüklüyor.\n\nSonuç olarak e-ticaret hayatımızı kolaylaştıran ve küçük üreticilere dünyaya açılma imkânı veren bir araç. Ancak güven, mahremiyet ve çevre konusundaki sorunlar çözülmedikçe, sepetimize eklediğimiz her kolaylığın bir bedeli olduğunu unutmamak gerekiyor.",
        qs: [
          Q("Metne göre salgın döneminde yaşanan sıçrama nasıl yorumlanmaktadır?",
            ["Salgınla birlikte sona eren geçici bir hareketlilik", "Kalıcı bir dönüşümün başlangıcı", "Yalnızca büyük şehirlerde görülen bir değişim", "Küçük üreticileri olumsuz etkileyen bir süreç"], 1,
            "«Sıçramanın geçici değil, kalıcı bir dönüşümün başlangıcı olduğunu»: B."),
          Q("Metne göre şeffaflığın yol açtığı yeni sorun nedir?",
            ["Satıcılar arasındaki rekabetin tamamen bitmesi", "Fiyatların her yerde aynı kalması", "Sahte yorumlar nedeniyle bilgiye güvenin azalması", "Tüketicilerin yorum okumayı bırakması"], 2,
            "«Parayla yazdırılan sahte yorumlar… güvenip güvenemeyeceğini sorgular»: C."),
          Q("Güvenlik sorunlarının sektör açısından önemi metinde nasıl açıklanıyor?",
            ["Genel güveni sarsarak dürüst satıcılara da zarar verir.", "Yalnızca büyük şirketlerin müşterilerini etkiler.", "Ödeme sistemlerini tamamen kullanılmaz hâle getirir.", "Tüketicileri yalnızca mağazalara yönlendirir."], 0,
            "«Sektöre duyulan genel güveni de aşındırarak dürüst satıcıların bile…»: A."),
          Q("Yazara göre kişiselleştirilmiş önerilerin olumsuz yönlerinden biri nedir?",
            ["Önerilerin tamamen rastgele olması", "Dürtüsel alışverişi körüklemesi", "Yalnızca pahalı ürünleri göstermesi", "Küçük satıcıları sistem dışında bırakması"], 1,
            "«İhtiyacımız olmayan ürünleri almaya yönelik dürtüsel alışverişi körüklüyor»: B."),
          S("Metne göre e-ticaret, kentle kasaba arasındaki tüketim farkını tamamen ortadan kaldırmıştır.", 1, "Yanlış: «tümüyle silmese de… azaltıyor»."),
          S("Ürünü görmeden alma çekincesi en çok giyim alanında hissedilmektedir.", 0, "Doğru: «özellikle giyimde belirgin»."),
          S("İade edilen ürünlerin bir kısmı yeniden satılmak yerine yok edilmektedir.", 0, "Doğru: «yeniden satılmak yerine imha edildiği biliniyor»."),
          S("Artırılmış gerçeklik uygulamaları, iade oranlarını yarı yarıya düşürmüştür.", 2, "Verilmemiş: qaytarish ulushiga taʼsiri haqida raqam yoʻq."),
          S("Yazar, e-ticaretin küçük üreticilere hiçbir fayda sağlamadığını düşünmektedir.", 1, "Yanlış: «küçük üreticilere dünyaya açılma imkânı veren bir araç».")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
        title: "Çöpe Giden Sofralar: Gıda İsrafı",
        text: "A) Dünyada üretilen gıdanın kabaca üçte biri, tarladan sofraya uzanan yolculuğun bir aşamasında kayboluyor ya da çöpe atılıyor. Bu, yüz milyonlarca insanın hâlâ yeterli beslenemediği bir dünyada derin bir çelişkidir. Üstelik sorun yalnızca ahlaki değil: çöpe giden her ürünle birlikte onu üretmek için harcanan su, toprak, emek ve enerji de boşa gidiyor.\n\nB) İsrafın nerede yaşandığı, ülkelerin gelir düzeyine göre büyük farklılık gösteriyor. Gelişmekte olan ülkelerde kayıpların çoğu, yetersiz depolama ve soğutma imkânları nedeniyle hasattan hemen sonra yaşanıyor. Zengin ülkelerde ise israfın büyük bölümü market raflarında ve evlerde gerçekleşiyor. Araştırmalar, tüketicilerin «son kullanma tarihi» ile «tavsiye edilen tüketim tarihi» arasındaki farkı çoğu zaman bilmediğini; bu yüzden hâlâ yenebilir durumdaki pek çok ürünün gereksiz yere atıldığını gösteriyor.\n\nC) Gıda israfının iklim üzerindeki etkisi de sanıldığından büyük. Çöplüklerde havasız ortamda çürüyen yiyecekler, karbondioksitten çok daha güçlü bir sera gazı olan metan açığa çıkarıyor. Sıkça yapılan bir karşılaştırmaya göre gıda israfı bir ülke olsaydı, sera gazı salımında dünyada ilk üç arasında yer alırdı.\n\nD) Bazı ülkeler soruna yasalarla yaklaşıyor. Fransa, 2016 yılında büyük marketlerin satılmayan ama tüketilebilir durumdaki gıdaları imha etmesini yasakladı ve bu ürünlerin yardım kuruluşlarına bağışlanmasını zorunlu hâle getirdi. Türkiye’de ise yüzyıllardır süren «askıda ekmek» geleneği, yeni bir anlam kazanıyor: fırına giren biri, kendi ekmeğinin yanında bir ekmeğin daha parasını ödeyerek onu ihtiyacı olan birine bırakıyor. Benzer bir mantıkla çalışan uygulamalar, restoranların gün sonunda kalan yemeklerini indirimli fiyatla satmasını sağlıyor.\n\nE) Ancak kalıcı değişim, evlerde başlıyor. Alışveriş listesi hazırlamak, buzdolabını düzenli kontrol etmek ve artan yemekleri yeni tariflerle değerlendirmek, israfı belirgin biçimde azaltıyor. Uzmanlar özellikle «üç al iki öde» gibi kampanyalara karşı uyarıyor: indirimli görünen toplu alışveriş, tüketilemeyen ürünler çöpe gittiğinde aslında daha pahalıya mal oluyor.",
        qs: [
          Q("A paragrafında gıda israfı neden bir çelişki olarak görülmektedir?",
            ["Gıda üretimi her yıl hızla azaldığı için", "Pek çok insan hâlâ yeterli beslenemediği için", "Marketler gıda fiyatlarını sürekli artırdığı için", "Gıdaların büyük bölümü ihraç edildiği için"], 1,
            "«Yüz milyonlarca insanın hâlâ yeterli beslenemediği bir dünyada derin bir çelişki»: B."),
          Q("B paragrafına göre zengin ülkelerde israfın nedenlerinden biri nedir?",
            ["Ürünlerin üzerindeki tarihlerin yanlış anlaşılması", "Hasattan sonra yeterli depoların bulunmaması", "Soğutma imkânlarının son derece kısıtlı olması", "Tarım ürünlerinin çok pahalı olması"], 0,
            "««Son kullanma tarihi» ile «tavsiye edilen tüketim tarihi» arasındaki farkı… bilmediğini»: A. B va C — rivojlanayotgan mamlakatlar uchun."),
          Q("E paragrafına göre «üç al iki öde» gibi kampanyalar neden sorunludur?",
            ["Ürünlerin kalitesini belirgin biçimde düşürdükleri için", "Marketlerin zarar etmesine yol açtıkları için", "Atılan ürünler yüzünden pahalıya geldikleri için", "Yalnızca belirli ürünlerde uygulandıkları için"], 2,
            "«Tüketilemeyen ürünler çöpe gittiğinde aslında daha pahalıya mal oluyor»: C."),
          S("Çürüyen yiyeceklerin açığa çıkardığı güçlü bir sera gazı", 2, "C xatbosh — metan."),
          S("Bir dayanışma geleneğinin israfla mücadelede yeniden önem kazanması", 3, "D xatbosh — «askıda ekmek»."),
          S("Ürün tarihlerine ilişkin bilgi eksikliğinin yol açtığı gereksiz atıklar", 1, "B xatbosh. Ortiqcha: A va E.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Belediye Çevre Koruma Müdürlüğünden bir e-posta aldınız:\n\n«Sayın Mahalle Sakinimiz,\n\nSon aylarda mahallenizden gürültüyle ilgili çok sayıda şikâyet aldık. Özellikle gece geç saatlerde kafe ve restoranlardan gelen yüksek müzik ile egzozu değiştirilmiş motosikletler, sakinlerimizi rahatsız ediyor. Bu nedenle denetim saatleri, cezalar, bilinçlendirme kampanyaları ve yeni bir şikâyet hattı içeren bir eylem planı hazırlıyoruz.\n\nGürültüden nasıl etkilendiğinizi ve önerilerinizi bizimle paylaşmanızı rica ederiz.\n\nÇevre Koruma Müdürlüğü»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "Shu mahallada yashaydigan va shovqindan siz kabi aziyat chekayotgan doʻstingiz Can’ga xat yozing: nima his qilyapsiz va belediye nima qilishi kerak (1–2 ta aniq taklif).",
        tr: "Aynı mahallede oturan ve gürültüden sizin gibi rahatsız olan arkadaşınız Can’a kısa bir e-posta yazınız. Duygularınızı belirtiniz ve belediyenin neler yapması gerektiğine dair bir iki somut öneri yazınız.",
        m: "Merhaba Can, belediyenin e-postasını gördün mü? Sonunda gürültü için bir şeyler yapacaklarmış, buna çok sevindim! Ben artık geceleri uyuyamıyorum, sabahları işe yorgun gidiyorum. Bence kafeler gece on birden sonra müzik çalmamalı ve gece saatlerinde motosikletlere sıkı denetim yapılmalı. Sen de belediyeye görüşlerini yazacak mısın? Görüşmek üzere!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım"], ["His-tuygʻu", "sevin|mutlu|yorgun|uyuyamıyorum|bıktım|rahatsız|sinir"], ["Taklif", "bence|olmalı|yapılmalı|çalmamalı|gerek|isterim"], ["Savol", "değil mi|sence|sen de|mısın|gördün mü"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Çevre Koruma Müdürlüğüga rasmiy xat yozing: shovqin qaysi soatlarda va qayerda kuchayishi, u sizga va qoʻshnilarga qanday taʼsir qilishi, takliflaringiz.",
        tr: "Belediye Çevre Koruma Müdürlüğüne resmî bir e-posta yazınız. Duygularınızı belirtiniz; gürültünün hangi saatlerde ve hangi bölgelerde yoğunlaştığını, size ve komşularınıza etkilerini ve önerilerinizi açıklayınız.",
        m: "Sayın Çevre Koruma Müdürlüğü,\n\nMahallemizdeki gürültü sorunuyla ilgili bir eylem planı hazırladığınızı öğrenmek beni çok sevindirdi. Beş yıldır Lale Sokağı’nda oturuyorum ve özellikle son bir yıldır bu sorun bütün sokağı ciddi biçimde etkiliyor.\n\nSokağımızdaki kafelerden yükselen müzik, özellikle hafta sonları gece ikiye kadar sürüyor. Ayrıca gece yarısından sonra egzozu değiştirilmiş motosikletler ana caddede yarış yapar gibi hızla geçiyor. Bu nedenle uyku düzenimiz tamamen bozuldu, sabahları işe ve okula yorgun gidiyoruz; yaşlı komşularımız ve küçük çocuklu aileler ise geceleri neredeyse hiç uyuyamıyor.\n\nKafelerin gece on birden sonra açık alanda müzik çalmasının yasaklanmasını ve bu kurala uymayanlara ceza verilmesini öneriyorum. Bunun yanında motosikletler için özellikle gece saatlerinde düzenli denetim yapılmalı ve şikâyet hattı yirmi dört saat açık olmalıdır.\n\nİlginiz için şimdiden teşekkür ederim.\n\nSaygılarımla,\nDeniz Aksoy",
        need: [["Rasmiy murojaat", "sayın|değerli|müdürlüğü"], ["His va fikr", "sevin|memnun|endişe|rahatsız|ancak|teşekkür"], ["Vaqt va joy", "gece|saat|hafta sonu|sokak|cadde|gece yarısı"], ["Taʼsiri", "uyku|uyuyamıyor|yorgun|sağlık|çocuk|yaşlı"], ["Takliflar", "öneriyorum|önerim|yapılmalı|yasaklan|ceza|denetim"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar|teşekkür ederim"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Forumga post yozing: «Universitet talabalarida raqamli chalgʻish (bildirishnomalar, ijtimoiy tarmoqlar, oʻyinlar) qanday muammolar keltirib chiqaradi va qanday yechimlar bor?» Fikringizni dalil va misollar bilan asoslang.",
        tr: "Dil öğrenenler için hazırlanmış bir çevrim içi forumda tartışmaya katılıyorsunuz. Soru şu: “Üniversite öğrencilerinde dijital dikkat dağınıklığı (bildirimler, sosyal medya, oyunlar) nasıl sorunlara yol açıyor ve hangi çözümler uygulanabilir?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Bildirim sesi mi, ders mi?\n\nMerhaba arkadaşlar! Üniversitede üçüncü sınıf öğrencisi olarak bu konuyu her gün yaşıyorum, bu yüzden deneyimlerimi paylaşmak istedim.\n\nBence dijital dikkat dağınıklığı, öğrencilerin en büyük ama en az konuşulan sorunlarından biri. Ders çalışırken telefona gelen her bildirim, dikkatimizi bölüyor ve yeniden konsantre olmak dakikalar sürüyor. Örneğin geçen dönem bir sınava çalışırken, iki saatlik çalışmanın neredeyse yarısını farkında olmadan sosyal medyada geçirdiğimi fark ettim. Üstelik gece geç saatlere kadar telefona bakmak uyku düzenimizi bozuyor; bu da ertesi günkü derslerde verimimizi düşürüyor ve zamanla notlarımıza da yansıyor.\n\nÖte yandan çözümün telefonu tamamen bırakmak olduğunu düşünmüyorum, çünkü telefon aynı zamanda bir öğrenme aracı. Asıl önemli olan onu nasıl kullandığımız. Ben ders çalışırken telefonumu başka bir odaya bırakıyor ve yirmi beş dakikalık çalışma dilimleri kullanıyorum. Bazı uygulamalar da bildirimleri belirli saatlerde kapatmaya yardım ediyor. Üniversiteler ise öğrencilere zaman yönetimi atölyeleri sunabilir ve sınıflarda telefon kullanımı için ortak kurallar belirleyebilir.\n\nSonuç olarak teknoloji bizim düşmanımız değil; ama onu bilinçli bir şekilde biz yönetmezsek, o bizi yönetiyor. Küçük alışkanlıklarla başlamak bile büyük fark yaratabilir.\n\nSiz dikkatinizi korumak için neler yapıyorsunuz? Yorumlarda paylaşırsanız çok sevinirim!",
        need: [["Mavzu", "dikkat|bildirim|telefon|sosyal medya|öğrenci"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Muammo va misol", "örneğin|mesela|çünkü|nedeniyle|bu yüzden|fark ettim"], ["Yechimlar", "çözüm|kapat|bırak|uygulama|kural|atölye|yapabilir"], ["Oʻquvchiga murojaat", "siz|sizce|yorum|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
        qs: [
          { q: "Hangi tarihî yeri ya da müzeyi görmek isterdiniz? Neden?", kw: "tarih|müze|şehir|görmek|gezmek|eski|ünlü|çünkü|isterdim|merak",
            m: "Efes antik kentini görmeyi çok isterdim. Tarihî yerleri gezmeyi seviyorum ve oradaki kütüphanenin fotoğraflarını gördüğümde çok etkilenmiştim. Bence bir yeri gerçekten tanımak için geçmişini de bilmek gerekiyor." },
          { q: "Gürültülü bir yerde mi, sessiz bir yerde mi çalışmayı tercih edersiniz?", kw: "sessiz|gürültü|çalış|kafe|kütüphane|müzik|tercih|odak|çünkü|genellikle",
            m: "Genellikle sessiz bir yerde çalışmayı tercih ediyorum, çünkü gürültüde dikkatimi toplayamıyorum. Ama bazen hafif bir müzik ya da kafedeki uğultu beni rahatlatıyor ve daha verimli olmamı sağlıyor." },
          { q: "En sevdiğiniz tatlı hangisi ve onu en çok ne zaman yersiniz?", kw: "tatlı|dondurma|baklava|şeker|yaz|bayram|sev|lezzet|çünkü|özellikle",
            m: "En sevdiğim tatlı dondurma, özellikle yaz akşamlarında arkadaşlarımla sahilde yürürken yemeyi seviyorum. Kışın ise annemin evde yaptığı sıcak sütlü tatlıları tercih ediyorum." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["semtpazari", "kargo"], lv: "B1",
        d: "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|pazar|tezgâh|meyve|sebze|satıcı|kalabalık|internet|kargo|kutu|sipariş|ev|birinci|ikinci|farklı",
            m: "Birinci resimde kalabalık bir semt pazarı görüyorum. Tezgâhlarda renkli meyveler ve sebzeler var; satıcılar bağırarak ürünlerini tanıtıyor, insanlar pazarlık yapıyor. İkinci resimde ise evinin kapısında kargo kutularını teslim alan bir kadın var. Elinde telefonu, muhtemelen siparişini kontrol ediyor. Birinci resimdeki alışveriş daha sosyal ve canlı, ikincisi ise daha hızlı ama yalnız görünüyor." },
          { q: "Siz alışverişi daha çok nereden yaparsınız? Neden?", kw: "alışveriş|internet|pazar|market|mağaza|ucuz|hızlı|taze|tercih|çünkü",
            m: "Kıyafet ve kitap gibi ürünleri genellikle internetten alıyorum, çünkü hem daha ucuz hem de zaman kazandırıyor. Ama meyve ve sebzeyi mutlaka pazardan alıyorum; görmeden ve seçmeden almak istemiyorum." },
          { q: "Sizce gelecekte semt pazarları ortadan kalkacak mı?", kw: "pazar|gelecek|internet|kaybol|gelenek|taze|sosyal|bence|çünkü|sanmıyorum",
            m: "Bence tamamen ortadan kalkmayacak. Pazarlar yalnızca alışveriş yeri değil, aynı zamanda insanların sohbet ettiği sosyal bir mekân. Ancak gençler internetten alışverişe alıştıkça pazarlar biraz küçülebilir." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["israf"], lv: "B2",
        d: "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce insanlar neden bu kadar çok yemek israf ediyor?", "Siz evde yemek israfını önlemek için neler yapıyorsunuz?", "Restoranlar ve marketler bu konuda neler yapabilir?"],
            kw: "israf|yemek|artık|çöp|tabak|düğün|büfe|plan|alışveriş|buzdolabı|bağış|market|restoran|paylaş",
            m: "Resimde büyük bir davetten sonra masalarda kalan yemekleri görüyorum. Tabakların çoğu yarı dolu; ekmekler, pilavlar ve tatlılar neredeyse hiç dokunulmadan duruyor. Bir görevli de bu yemekleri büyük bir çöp torbasına döküyor.\n\nBence insanların bu kadar çok yemek israf etmesinin en önemli nedeni, ihtiyaçtan fazla alışveriş yapmak ve misafirlere fazla yemek hazırlamak. Bizim kültürümüzde masada az yemek olması ayıp sayılıyor; bu yüzden her zaman gerekenden fazlası hazırlanıyor. Ayrıca açık büfelerde insanlar tabaklarını yiyebileceklerinden çok daha fazla dolduruyor.\n\nBen evde alışverişe çıkmadan önce mutlaka bir liste hazırlıyorum ve buzdolabını kontrol ediyorum. Artan yemekleri ertesi gün farklı bir tarifle değerlendiriyorum; örneğin bayat ekmeklerden tatlı ya da çorba yapıyoruz.\n\nRestoranlar ve marketler de bu konuda çok şey yapabilir. Gün sonunda kalan ürünler indirimli satılabilir ya da yardım kuruluşlarına bağışlanabilir. Restoranlar porsiyonları küçültebilir ve müşterilere artan yemeklerini paket yapma imkânı sunabilir. Böylece hem israf azalır hem de ihtiyaç sahiplerine destek olunur." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
        qs: [
          { q: "«Çok ziyaret edilen tarihî mekânlara günlük ziyaretçi sınırı getirilmeli mi?»",
            pro: ["Aşırı kalabalık, binlerce yıllık yapılara kalıcı zarar veriyor.", "Sınırlı sayıda ziyaretçi, mekânı daha iyi deneyimler.", "Gelecek kuşaklar da bu mirası görebilmelidir."],
            con: ["Turizm, yerel halkın en önemli gelir kaynaklarından biridir.", "Sınır, bilet fiyatlarını artırıp mirası zenginlere özgü hâle getirebilir.", "Herkesin kendi kültürel mirasını görme hakkı vardır."],
            kw: "tarih|miras|ziyaretçi|sınır|kalabalık|zarar|turizm|gelir|ekonomi|bilet|koru|hak|kuşak|bence|öte yandan",
            m: "Tarihî mekânlara ziyaretçi sınırı getirilmesi, son yıllarda dünyanın pek çok yerinde tartışılan bir konu. Sınırı savunanlar, aşırı kalabalığın binlerce yıllık yapılara kalıcı zarar verdiğini söylüyor. Gerçekten de her gün on binlerce insanın dokunduğu taşlar aşınıyor, oluşan nem ve kirlilik duvar resimlerini bozuyor. Ayrıca kalabalık olmadığında ziyaretçiler mekânı çok daha iyi deneyimleyebiliyor. En önemlisi, bu mirası gelecek kuşaklara da sağlam bir şekilde bırakmak zorundayız.\n\nÖte yandan sınırın olumsuz sonuçları da var. Pek çok bölgede turizm, yerel halkın en önemli geçim kaynağı; ziyaretçi sayısının azalması küçük işletmeleri zor durumda bırakabilir. Ayrıca sınır konduğunda bilet fiyatları yükselebilir ve tarihî yerleri görmek yalnızca varlıklı insanların ayrıcalığına dönüşebilir. Oysa herkesin kendi kültürel mirasını görme hakkı var.\n\nBence en makul çözüm, tamamen yasaklamak yerine akıllı bir düzenleme yapmak. Örneğin önceden saatli rezervasyon zorunlu hâle getirilebilir, en hassas bölümler yalnızca küçük gruplara açılabilir ve öğrencilere ücretsiz günler ayrılabilir. Böylece hem mirası koruyabilir hem de onu herkes için erişilebilir kılabiliriz." }
        ]
      }
    ]
  }
};
