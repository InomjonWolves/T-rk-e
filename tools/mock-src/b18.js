// 18. Bilet — «Sanat, bilim ve toplum» (2026-12-09). Our own ticket on the frame of b1–b4; its ideas come from the deneme book's
// eighth test (Âşık Veysel, radio ads, a campus map, looks and promotion, cooking methods, mRNA vaccines, women in science, the
// future of energy, disaster preparedness, community service at university), every text, dialogue and question is rewritten
// and made harder. Replaced: ebru (b13 has ebru → calligraphy), the lecture on calligraphy and ebru (→ miniature painting),
// Turkish coffee (b13 → tea) and teacher job ads (b16 has job ads → volunteering). tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b18", tr: "18. Bilet", uz: "18-bilet · Sanʼat, fan va jamiyat",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Sabah okul yolu çok kalabalıktı.", "Evet, ama on dakika gecikti.", "Yarın otobüsle gitmeyeceğim."], 1,
            "Savol: «Otobüs geldi mi?» (avtobus keldimi?) — B: ha, lekin oʻn daqiqa kechikdi.", { audio: ask("Ayşe", "f", "Otobüs geldi mi?") }),
          Q(Q1, ["Dün akşam güzel bir film izledim.", "Akşam yemeğini dışarıda yedik.", "Seve seve, saat kaçta geleyim?"], 2,
            "Savol: «Bu akşam bize yemeğe gelir misin?» (bugun kechqurun bizga ovqatga kelasanmi?) — C: jon deb, soat nechada kelay?", { audio: ask("Can", "m", "Bu akşam bize yemeğe gelir misin?") }),
          Q(Q1, ["Evet, peynir ve zeytin yedim.", "Kahvaltıdan sonra kitap okurum.", "Yarın sabah kahve içeceğim."], 0,
            "Savol: «Kahvaltı yaptın mı?» (nonushta qildingmi?) — A: ha, pishloq va zaytun yedim.", { audio: ask("Oya", "f", "Kahvaltı yaptın mı?") }),
          Q(Q1, ["Otelin yemekleri çok güzeldi.", "Sahildeki küçük bir pansiyonda.", "Tatil iki hafta sürecek."], 1,
            "Savol: «Tatilde nerede kalıyorsun?» (taʼtilda qayerda qolyapsan?) — B: sohildagi kichik mehmonxonada.", { audio: ask("Cem", "m", "Tatilde nerede kalıyorsun?") }),
          Q(Q1, ["Evet, dün akşam internete yüklendi.", "Bu sınava daha önce hiç girmedim.", "Sınavlar haziranın başında."], 0,
            "Savol: «Sınav sonuçları açıklandı mı?» (imtihon natijalari eʼlon qilindimi?) — A: ha, kecha kechqurun internetga joylandi.", { audio: ask("Ece", "f", "Sınav sonuçları açıklandı mı?") }),
          Q(Q1, ["Bu bilgisayar çok pahalıydı.", "Dilersen sana göstereyim.", "Her gün bilgisayarda çalışıyorum."], 1,
            "Savol: «Bu bilgisayarı nasıl açıyorum?» (bu kompyuterni qanday yoqaman?) — B: istasang, koʻrsatib qoʻyaman.", { audio: ask("Tolga", "m", "Bu bilgisayarı nasıl açıyorum?") }),
          Q(Q1, ["Annem bugün işte, akşam döner.", "Selamlaşmak çok güzel bir adet.", "Tabii, söylerim, teşekkür ederim."], 2,
            "Gap: «Annene benden selam söyle.» (onangga mendan salom ayt) — C: albatta, aytaman, rahmat.", { audio: ask("Gül", "f", "Annene benden selam söyle.") }),
          Q(Q1, ["Tabii, akşam hepsini gönderirim.", "Yeni bir fotoğraf makinesi aldım.", "Fotoğraf çekmeyi çok severim."], 0,
            "Savol: «Fotoğrafları bana gönderir misin?» (rasmlarni menga yuborasanmi?) — A: albatta, kechqurun hammasini yuboraman.", { audio: ask("Kaan", "m", "Fotoğrafları bana gönderir misin?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B2", o: DY,
        d: "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Spiker: "f" }, [
          L("Spiker", "Türk halk müziğinin en sevilen isimlerinden Âşık Veysel, 1894 yılında Sivas’ın bir köyünde doğdu. Yedi yaşındayken geçirdiği çiçek hastalığı nedeniyle önce bir gözünü, kısa süre sonra da diğerini kaybetti."),
          L("Spiker", "Babası, oğlunun bu karanlık dünyada yalnız kalmaması için ona küçük bir bağlama hediye etti ve köye gelen halk ozanlarının şiirlerini ona okumaya başladı. Veysel, sazını ve şiirlerini işte bu yıllarda öğrendi."),
          L("Spiker", "Uzun yıllar yalnızca kendi çevresinde tanınan Veysel’in adı, 1930’lu yılların başında Sivas’ta düzenlenen bir halk şairleri şenliğiyle geniş kitlelere duyuldu."),
          L("Spiker", "1940’lı yıllarda bazı köy enstitülerinde saz öğretmenliği yaptı ve pek çok öğrenci yetiştirdi. Sesi plaklara ve radyo programlarına kaydedildi; böylece türküleri bütün ülkeye ulaştı."),
          L("Spiker", "Şiirlerinde toprak, doğa, sevgi, ayrılık ve insanların birliği gibi temalar öne çıkar. Hayatı bir yolculuğa benzettiği «Uzun İnce Bir Yoldayım» adlı eseri, bugün hâlâ en çok söylenen türküler arasındadır."),
          L("Spiker", "Âşık Veysel 1973’te hayata gözlerini yumdu; ama onun sade ve derin sözleri, kuşaktan kuşağa aktarılmaya devam ediyor.")
        ]),
        qs: [
          S("Âşık Veysel doğuştan görme engelliydi.", 1, "Yanlış: yetti yoshida chechak kasalligidan koʻzini yoʻqotgan."),
          S("Babası ona küçük yaşta bir bağlama hediye etmiştir.", 0, "Doğru: yolgʻiz qolmasin deb kichik bagʻlama sovgʻa qilgan."),
          S("Âşık Veysel’in adı ilk kez 1960’lı yıllarda duyulmuştur.", 1, "Yanlış: 1930-yillar boshida."),
          S("Şiirlerinde doğa, toprak ve birlik gibi temalar öne çıkar.", 0, "Doğru: tuproq, tabiat, muhabbat, birlik."),
          S("Âşık Veysel, köy enstitülerinde öğrencilere saz dersi vermiştir.", 0, "Doğru: 1940-yillarda saz oʻqituvchisi boʻlgan."),
          S("Âşık Veysel’in sesi hiçbir zaman kayda alınmamıştır.", 1, "Yanlış: plastinka va radioga yozilgan.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Har bir notiqqa (reklama) mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
        o: ["Yaşlılara evde bakım hizmeti", "Sağlıklı atıştırmalık tarifleri kitabı", "Evcil hayvanlar için gezici veteriner", "Kısa derslerle dil öğreten uygulama", "İkinci el spor malzemesi pazarı", "Nefes ve meditasyon atölyesi"],
        audio: A({ Selma: "f", Burak: "m", Leyla: "f", Emre: "m" }, [
          L("Selma", "Kediniz taşıma çantasını görünce saklanıyor mu? Yaşlı köpeğiniz arabaya binmekte zorlanıyor mu? Artık kliniğe gitmenize gerek yok! Tam donanımlı aracımızla kapınıza geliyor, aşıdan muayeneye kadar her şeyi evinizde yapıyoruz. Randevu için uygulamamızı indirin."),
          L("Burak", "Bir dil öğrenmek için saatlerce ders başında oturmak zorunda değilsiniz. Uygulamamız, her gün yalnızca on dakikalık oyunlaştırılmış derslerle size yeni kelimeler ve kalıplar öğretiyor. Otobüste, kuyrukta, kahve molasında… Telefonunuz yanınızdaysa, sınıfınız da yanınızda."),
          L("Leyla", "Gün boyu ekranlara bakmaktan yorgun mu düşüyorsunuz? Her perşembe akşamı stüdyomuzda, uzman eğitmenler eşliğinde nefes egzersizleri ve rehberli meditasyonla zihninizi sakinleştirin. Seans sonunda bitki çayı ve küçük bir sağlıklı ikram da bizden!"),
          L("Emre", "Çocuğunuz her yıl yeni bir spora mı merak sarıyor? Pahalı ekipmanları sıfırdan almak yerine sitemize uğrayın: az kullanılmış bisikletler, kayak takımları ve tenis raketleri yarı fiyatına. Kullanmadığınız malzemeleri de bize satabilirsiniz.")
        ]),
        qs: [
          S("1. konuşmacı (Selma)", 2, "Uyga keladigan veterinariya mashinasi: C. A — «yaşlı köpek» tilga olingan, lekin bu odamlarga parvarish emas."),
          S("2. konuşmacı (Burak)", 3, "Har kuni 10 daqiqalik darslar bilan til oʻrgatadigan ilova: D."),
          S("3. konuşmacı (Leyla)", 5, "Nafas va meditatsiya mashgʻuloti: F. B — «sağlıklı ikram» faqat qoʻshimcha."),
          S("4. konuşmacı (Emre)", 4, "Ishlatilgan sport anjomlari: E. Ortiqcha: A va B.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
        map: {
          w: 370, h: 200,
          roads: [{ t: "Bahçe Sokak", x: 0, y: 82, w: 370, h: 16 }, { t: "Vatan Caddesi", x: 176, y: 0, w: 18, h: 184, v: true, ty: 150 }],
          gate: { t: "Ana Kapı", x: 160, y: 184, w: 50, h: 16 },
          boxes: [
            { l: "A", x: 100, y: 110, w: 66, h: 62 }, { l: "B", x: 20, y: 110, w: 66, h: 62 },
            { l: "C", x: 204, y: 110, w: 66, h: 62 }, { l: "D", x: 284, y: 110, w: 66, h: 62 },
            { l: "E", x: 100, y: 12, w: 66, h: 60 }, { l: "F", x: 20, y: 12, w: 66, h: 60 },
            { l: "G", x: 204, y: 12, w: 66, h: 60 }, { l: "H", x: 284, y: 12, w: 66, h: 60 }
          ],
          img: { src: "img/mock/b18-kroki.jpg", w: 1000, h: 562, alt: "Kroki: üniversite kampüsü — güneyde Ana Kapı, kuzeye uzanan Vatan Caddesi ve onu ortada kesen Bahçe Sokak; A–H harfli sekiz bina" }
        },
        audio: A({ Kaan: "m" }, [
          L("Kaan", "Üniversitemize hoş geldiniz! Ana kapıdan girdik; şimdi Vatan Caddesi boyunca kuzeye doğru yürüyeceğiz."),
          L("Kaan", "Kapıdan girer girmez sağınızda kalan bina Öğrenci Sağlık Merkezi. Onun tam karşısındaki büyük bina ise yemekhane."),
          L("Kaan", "Bahçe Sokak’a geldiğimizde sola, yani batıya dönüyoruz. Sokağın sonunda solunuzda kalan bina Öğrenci İşleri; kayıt ve belge işlemlerinizi orada yapabilirsiniz."),
          L("Kaan", "Öğrenci İşleri’nin tam karşısında, sokağın sağında ise internet kafe var; gece yarısına kadar açık."),
          L("Kaan", "Şimdi kavşağa dönüp Vatan Caddesi’nden kuzeye devam edin. Caddenin sonunda sağınızda kalan bina Öğrenci Merkezi; kulüp odaları ve konser salonu orada."),
          L("Kaan", "Öğrenci Merkezi’nin hemen doğusundaki küçük bina ise öğrencilerin en sevdiği yer: küçük kafe.")
        ]),
        qs: [
          S("Öğrenci Sağlık Merkezi", 2, "Janubdan shimolga yurganda darhol oʻngdagi (sharqdagi) bino: C. A — roʻparasi, oshxona."),
          S("Öğrenci İşleri", 1, "Bahçe Sokak’da gʻarbga yurib, oxirida chapdagi (janubdagi) bino: B."),
          S("İnternet kafe", 5, "Öğrenci İşleri’ning roʻparasi, shimolda: F."),
          S("Öğrenci Merkezi", 6, "Vatan Caddesi oxirida oʻngdagi (sharqdagi) bino: G."),
          S("Küçük kafe", 7, "Öğrenci Merkezi’ning sharqidagi kichik bino: H. Ortiqcha: A, D, E.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Selin Hanım’a göre dış görünüm ne zaman etkili olabilir?",
            ["Her terfi kararında en başta ve her zaman", "Adayların diğer özellikleri eşit olduğunda", "Yalnızca yöneticilik için aday seçilirken"], 1,
            "Ikki nomzodning bilimi va tajribasi deyarli bir xil boʻlsa, koʻrinish farq qilishi mumkin: B.",
            { h: "1-suhbat · Tashqi koʻrinish va martaba", audio: A({ Sunucu: "f", "Selin Hanım": "f" }, [
              L("Sunucu", "Selin Hanım, iş hayatında dış görünüm ne kadar önemli? Şık giyinen biri daha hızlı mı yükseliyor?"),
              L("Selin Hanım", "Bu konuda çok abartılı inançlar var. Araştırmalar, terfi kararlarında belirleyici olanın her şeyden önce yetkinlik, deneyim ve sonuç olduğunu gösteriyor. Görünüm, bunların yerini alamaz."),
              L("Sunucu", "Yani hiç önemi yok mu?"),
              L("Selin Hanım", "Onu da söyleyemem. Diyelim ki iki aday bilgi, deneyim ve başarı açısından neredeyse aynı. İşte o zaman, toplantılara düzenli ve işine uygun bir kıyafetle gelen kişi bir adım öne geçebilir. Ama bu, güzel ya da yakışıklı olmakla değil, özen göstermekle ilgili."),
              L("Sunucu", "Genç çalışanlara ne tavsiye edersiniz?"),
              L("Selin Hanım", "Kıyafetinize değil, önce işinize yatırım yapın. Düzenli görünmek bir kapıyı aralayabilir, ama o kapıdan sizi içeri yeteneğiniz sokar.")
            ]) }),
          Q("Selin Hanım’ın görüşüne göre aşağıdakilerden hangisi yanlıştır?",
            ["Görünüm, terfiyi tek başına belirleyen etkendir.", "Özenli giyinmek küçük bir avantaj sağlayabilir.", "Terfide asıl belirleyici olan yetkinliktir."], 0,
            "Uning fikricha koʻrinish yolgʻiz hal qilmaydi — A notoʻgʻri."),
          Q("Mehmet Bey’e göre çayın demlenmesinde en önemli kural nedir?",
            ["Çaya her zaman bol şeker ekleyip karıştırmak", "Çayı uzun süre yüksek ateşte kaynatmak", "Çayı kısık ateşte acele etmeden demlendirmek"], 2,
            "«Çay asla kaynatılmaz… en az on beş dakika kısık ateşte… Acele eden, çayın tadını kaçırır»: C.",
            { h: "2-suhbat · Choy madaniyati", audio: A({ Gül: "f", "Mehmet Bey": "m" }, [
              L("Gül", "Mehmet Bey, Türkiye dünyada kişi başına en çok çay içilen ülkelerden biri. İyi bir çayın sırrı nedir?"),
              L("Mehmet Bey", "Önce iyi bir yaprak, tabii. Ama asıl sır sabırda. Çay asla kaynatılmaz. Alttaki çaydanlıkta su kaynar, üstteki demlikteki çayın üzerine dökülür ve en az on beş dakika kısık ateşte demlenmeye bırakılır. Acele eden, çayın tadını kaçırır."),
              L("Gül", "Peki neden çayı ince belli bardaklarda içiyoruz?"),
              L("Mehmet Bey", "Birkaç nedeni var. Cam bardak çayın rengini gösterir; iyi bir çay, tavşan kanı denen koyu kırmızı bir renkte olmalı. Bardağın ince beli de elinizi yakmadan tutmanızı sağlar ve üst kısımdaki çayın daha yavaş soğumasına yardım eder."),
              L("Gül", "Çay bizde sadece bir içecek mi?"),
              L("Mehmet Bey", "Hayır, bir davet. Birine «Bir çay içelim mi?» dediğinizde aslında «Biraz sohbet edelim mi?» diyorsunuz.")
            ]) }),
          Q("Mehmet Bey’e göre ince belli bardağın işlevlerinden biri hangisidir?",
            ["Çayın daha çabuk soğumasını sağlamak", "Elin yanmadan tutulmasını sağlamak", "Çayın rengini gizlemek"], 1,
            "«Elinizi yakmadan tutmanızı sağlar»: B. A — aksincha, sekin sovishiga yordam beradi."),
          Q("Diyetisyen Tolga Bey buğulama yöntemi hakkında ne söylüyor?",
            ["Sağlıklıdır, ama yemeklerin tadı hiç kalmaz.", "Vitaminlerin büyük bölümünü yok eden bir yöntemdir.", "Hem sağlıklı hem de lezzetli bir yöntemdir."], 2,
            "«Hem vitaminler korunuyor hem de malzemenin kendi lezzeti öne çıkıyor»: C.",
            { h: "3-suhbat · Pishirish usullari", audio: A({ Sunucu: "f", Tolga: "m" }, [
              L("Sunucu", "Tolga Bey, en sağlıklı pişirme yöntemi hangisi?"),
              L("Tolga", "Buğulama bence en iyilerinden biri. Sebze ya da balık, kendi suyunda ya da buharda kısık ateşte pişiyor. Böylece hem vitaminler korunuyor hem de malzemenin kendi lezzeti öne çıkıyor. Kimileri buğulamanın tatsız olduğunu düşünür, ama doğru baharatla çok lezzetli olur."),
              L("Sunucu", "Peki herkesin sevdiği mangal?"),
              L("Tolga", "Mangal keyiflidir, ama dikkat etmek gerekiyor. Et doğrudan ateşe çok yakın pişirildiğinde, yağ közün üzerine damlıyor ve oluşan duman sağlığa zararlı maddeler taşıyor. Etin kararıp kömürleşen kısımları da aynı şekilde zararlı."),
              L("Sunucu", "Bunu önlemenin bir yolu var mı?"),
              L("Tolga", "Eti ateşten biraz uzak tutun, sık sık çevirin ve asla kömürleşmesine izin vermeyin. Pişirmeden önce eti zeytinyağı ve baharatlarla marine etmek de zararlı maddelerin oluşumunu azaltıyor.")
            ]) }),
          Q("Tolga Bey mangal yaparken ne öneriyor?",
            ["Eti doğrudan közün üzerine koymayı", "Etin kömürleşmesine izin vermemeyi", "Eti hiç çevirmeden pişirmeyi"], 1,
            "«Asla kömürleşmesine izin vermeyin»: B.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Elif Hoca": "f" }, [
          L("Elif Hoca", "Bugün sizlerle Osmanlı sanatının en ince alanlarından birine, minyatüre bakacağız. Minyatür, el yazması kitaplardaki anlatıyı görselleştirmek için yapılan küçük boyutlu resimlerdir. Yani bir minyatür, her şeyden önce bir hikâye anlatır."),
          L("Elif Hoca", "Minyatürlere ilk kez bakan biri genellikle perspektifin eksik olduğunu düşünür. Oysa bu bir eksiklik değil, bilinçli bir tercihtir. Minyatür sanatçısı dünyayı tek bir noktadan görmeye çalışmaz; önemli olanı büyük çizer, olayın bütün aşamalarını aynı sahnede gösterebilir. Amaç gerçeği kopyalamak değil, anlatmaktır."),
          L("Elif Hoca", "Bu eserler sarayın nakkaşhanesinde, yani bir tür sanat atölyesinde, birlikte çalışan ustalar tarafından üretilirdi. Biri taslağı çizer, bir başkası boyar, bir diğeri altın varakla süsleme yapardı."),
          L("Elif Hoca", "On altıncı yüzyılda yaşayan Matrakçı Nasuh, bu alanda ayrı bir yere sahiptir. Seferlere katıldığı yolculuklarda gördüğü şehirleri kuşbakışı resmetmiş; binaları, köprüleri ve yolları öyle ayrıntılı çizmiştir ki bu resimler bugün tarihçiler için birer belge değeri taşır."),
          L("Elif Hoca", "Malzemeler de tamamen doğaldı. Boyalar topraktan, taşlardan ve bitkilerden elde edilir, yumurta sarısı ya da zamkla karıştırılırdı. En ince çizgiler için kullanılan fırçalar ise kedi tüyünden yapılırdı."),
          L("Elif Hoca", "On sekizinci yüzyılda Levni, figürlere daha canlı hareketler ve kişisel yüz ifadeleri kazandırarak bu geleneğe yeni bir soluk getirdi. Bugün minyatür, akademilerde hem geleneksel teknikleriyle öğretiliyor hem de çağdaş sanatçılar tarafından yeniden yorumlanıyor.")
        ]),
        qs: [
          Q("Konuşmacıya göre minyatürün temel işlevi nedir?",
            ["Saray duvarlarını süslemek", "Kitaplardaki anlatıyı görselleştirmek", "Gerçeği fotoğraf gibi kopyalamak"], 1,
            "«El yazması kitaplardaki anlatıyı görselleştirmek için»: B."),
          Q("Minyatürlerde perspektif kullanılmamasının nedeni nedir?",
            ["Amacın gerçeği kopyalamak değil, anlatmak olması", "Sanatçıların bu tekniği o dönem hiç bilmemesi", "Kâğıtların bu tekniğe hiçbir şekilde uygun olmaması"], 0,
            "«Bu bir eksiklik değil, bilinçli bir tercihtir… amaç anlatmaktır»: A."),
          Q("Nakkaşhanede çalışma düzeni nasıldı?",
            ["Her usta bir eseri baştan sona tek başına yapardı.", "Eserler yalnızca saray dışındaki atölyelerde yapılırdı.", "Ustalar işi aralarında paylaşarak birlikte çalışırdı."], 2,
            "«Biri taslağı çizer, bir başkası boyar…»: C."),
          Q("Matrakçı Nasuh’un eserleri neden bugün de önemlidir?",
            ["Yağlı boyayı Osmanlı’ya ilk getirdiği için", "Şehirleri ayrıntılı ve kuşbakışı resmettiği için", "Yalnızca saray portreleri yaptığı için"], 1,
            "«Kuşbakışı… tarihçiler için birer belge değeri taşır»: B."),
          Q("En ince çizgiler için kullanılan fırçalar neyden yapılırdı?",
            ["Kedi tüyünden", "At kılından", "Kuş tüyünden"], 0,
            "«Fırçalar ise kedi tüyünden yapılırdı»: A."),
          Q("Levni’nin minyatür sanatına getirdiği yenilik nedir?",
            ["Minyatürlerde perspektifi kesin kurallara bağlaması", "Doğal boyaların yerine yapay boyalar kullanması", "Figürlere canlılık ve kişisel ifade kazandırması"], 2,
            "«Figürlere daha canlı hareketler ve kişisel yüz ifadeleri kazandırarak»: C.")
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
        title: "Kamışın Ucundaki Sabır: Hat Sanatı",
        text: "Hat, Arap harfleriyle yazılan yazının ölçülü ve güzel bir biçimde yazılması sanatıdır. Hattatlar yazılarını su kamışından (1) ___ kalemlerle yazar; kalemin ucunun kesilme açısı, harflerin kalınlığını ve karakterini belirler.\n\nHat sanatında kullanılan kâğıt da özel bir hazırlıktan geçer. Yumurta akı ve nişasta karışımından oluşan «âhar» kâğıda sürülür, ardından kâğıt mühre denen pürüzsüz bir taşla (2) ___. Böylece mürekkep kâğıda işlemez ve hata yapıldığında silinebilir.\n\nBir hattat adayının ustasından «icazet», yani bağımsız olarak yazı yazma izni alması yıllar (3) ___. Bu süreçte öğrenci, ustasının yazdığı örnekleri defalarca kopyalayarak elini ve gözünü eğitir.\n\nHat yalnızca biçimle ilgilenmez; yazının anlamı da en az görünüşü kadar önemlidir. Bu nedenle hattatlar, çoğu zaman yazdıkları metnin ruhuna uygun bir yazı türü (4) ___.\n\nMatbaanın yaygınlaşmasıyla hattatların sayısı (5) ___; ancak hat sanatı hiçbir zaman tamamen yok olmadı. Bugün pek çok genç, hem geleneksel teknikleri öğrenmek hem de hattı çağdaş tasarımlarla (6) ___ atölyelere katılıyor.",
        o: ["açılan", "parlatılır", "sürebilir", "seçer", "azaldı", "buluşturmak için", "unutulmamak için", "arttı"],
        qs: [
          S("1. boşluk", 0, "«Su kamışından açılan kalemler» — qamishdan yoʻnilgan qalamlar (kalem açmak)."),
          S("2. boşluk", 1, "«Mühre denen taşla parlatılır» — tosh bilan silliqlanadi."),
          S("3. boşluk", 2, "«İzin alması yıllar sürebilir» — yillar davom etishi mumkin."),
          S("4. boşluk", 3, "«Uygun bir yazı türü seçer» — mos yozuv turini tanlaydi."),
          S("5. boşluk", 4, "«Hattatların sayısı azaldı; ancak… yok olmadı» — kamaydi. «Arttı» «ancak» bilan mos emas."),
          S("6. boşluk", 5, "«Çağdaş tasarımlarla buluşturmak için» — uygʻunlashtirish uchun. Ortiqcha: «unutulmamak için» (maʼnoga mos emas), «arttı».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
        o: [
          "Hafta sonları hayvanlarla vakit geçirmek istiyorum.",
          "Emekli bir öğretmenim; çocuklara ders desteği vermek isterim.",
          "Doğada vakit geçirip çevreye faydalı olmak istiyorum.",
          "Yaşlı insanlarla sohbet etmekten çok hoşlanırım.",
          "İki dil biliyorum; yeni gelen ailelere tercümanlık yapabilirim.",
          "Yemek yapmayı seviyorum; ihtiyaç sahipleri için yemek hazırlamak isterim.",
          "Bilgisayarı iyi kullanırım; yaşlılara teknoloji öğretebilirim.",
          "Görme engelliler için kitap seslendirmek istiyorum.",
          "Futbolu seven çocuklara antrenörlük yapmak istiyorum.",
          "Kan bağışı kampanyalarında görev almak istiyorum."
        ],
        qs: [
          S("Sokaktan kurtardığımız kedi ve köpeklerin bakımı, beslenmesi ve gezdirilmesi için cumartesi ve pazar günleri gönüllüler arıyoruz.", 0, "Dam olish kunlari hayvonlar bilan: A."),
          S("Sesli kütüphanemiz için romanları ve ders kitaplarını kayıt stüdyomuzda okuyacak, sesi açık ve anlaşılır gönüllüler arıyoruz.", 7, "Koʻzi ojizlar uchun audiokitob: H."),
          S("Huzurevimizdeki sakinlerimizle haftada bir öğleden sonra çay içip sohbet edecek, onlarla tavla ya da satranç oynayacak gönüllüler bekliyoruz.", 3, "Qariyalar bilan suhbat: D. G emas — bu yerda texnologiya oʻrgatilmaydi."),
          S("Mahalle aşevimizde her sabah üç yüz kişilik sıcak yemek hazırlanıyor; sebze doğramaktan servise kadar mutfakta yardım edecek gönüllülere ihtiyacımız var.", 5, "Muhtojlar uchun ovqat tayyorlash: F."),
          S("Sonbahar boyunca şehrin kuzeyindeki yanmış ormanlık alanda fidan dikimi yapılacak; eldivenler ve ulaşım bizden.", 2, "Tabiatda, atrof-muhitga foyda: C."),
          S("Altmış beş yaş üstü katılımcılara telefonla görüntülü arama yapmayı ve e-devlet işlemlerini öğretecek sabırlı gönüllüler arıyoruz.", 6, "Keksalarga texnologiya oʻrgatish: G."),
          S("Köy okullarındaki ilkokul öğrencilerine matematik ve okuma desteği verecek, deneyimli eğitimcilerden oluşan bir gönüllü ekip kuruyoruz.", 1, "Bolalarga dars yordami, tajribali oʻqituvchilar: B."),
          S("Yeni gelen yabancı ailelere hastane ve okul kayıtlarında eşlik edecek, Türkçenin yanında Arapça ya da Farsça bilen gönüllüler arıyoruz.", 4, "Ikki til biladigan tarjimon: E. Ortiqcha: I (futbol) va J (qon topshirish).")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
        title: "mRNA Aşılarının Hikâyesi",
        o: ["Soğuk Zincirin Yarattığı Eşitsizlik", "Aşı Karşıtlığının Kökenleri", "Hücreye Verilen Geçici Bir Tarif", "Sınır Tanımayan Bir İş Birliği", "Yıllarca Görmezden Gelinen Bir Fikir", "Bitkilerden Elde Edilen İlaçlar", "Aşının Ötesinde: Yeni Hedefler", "Hazırlıklı Olmanın Getirdiği Hız"],
        qs: [
          S("mRNA molekülü 1960’larda keşfedildi, ama onu tedavi amacıyla kullanma fikri uzun yıllar ciddiye alınmadı. Macar asıllı biyokimyacı Katalin Karikó, araştırmaları için fon bulamadığı, hatta görev yaptığı üniversitede unvanının düşürüldüğü yıllar boyunca çalışmayı sürdürdü. Meslektaşı Drew Weissman’la birlikte yaptığı keşif, 2023’te Nobel Ödülü’ne layık görüldü.", 4,
            "Yillar davomida eʼtibor berilmagan gʻoya: E.", { h: "I. paragraf" }),
          S("mRNA aşısı, vücuda virüsün kendisini değil, onun yüzeyindeki bir proteinin «tarifini» verir. Hücrelerimiz bu tarifi okuyarak proteini üretir ve bağışıklık sistemi bu proteini tanımayı öğrenir. mRNA hücre çekirdeğine girmez, genlerimizle karışmaz ve birkaç gün içinde vücutta parçalanarak yok olur.", 2,
            "Hujayraga beriladigan vaqtinchalik retsept: C.", { h: "II. paragraf" }),
          S("Küresel salgın sırasında mRNA aşılarının bir yıldan kısa sürede geliştirilmesi pek çok insanı şaşırttı. Ancak bu hız bir anda ortaya çıkmadı: bilim insanları yıllardır benzer virüsler üzerinde çalışıyordu ve virüsün genetik dizilimi paylaşılır paylaşılmaz aşı tasarımı birkaç gün içinde tamamlanabildi.", 7,
            "Oldindan tayyorgarlik bergan tezlik: H.", { h: "III. paragraf" }),
          S("İlk mRNA aşılarının bazıları eksi yetmiş derece gibi çok düşük sıcaklıklarda saklanmak zorundaydı. Bu durum, özel dondurucuları ve güvenilir elektriği olmayan yoksul ülkelerin aşılara ulaşmasını belirgin biçimde zorlaştırdı; bilimsel başarı, dağıtımda adaletsiz bir tabloya dönüştü.", 0,
            "Sovuq zanjir keltirib chiqargan tengsizlik: A.", { h: "IV. paragraf" }),
          S("Bugün araştırmacılar aynı teknolojiyi bulaşıcı hastalıkların ötesine taşımaya çalışıyor. Hastanın tümörüne özgü proteinleri hedef alan kişiye özel kanser aşıları, klinik çalışmalarda umut verici sonuçlar veriyor. Grip ve çeşitli virüslere karşı yeni mRNA aşıları da geliştirilme aşamasında.", 6,
            "Vaksinadan tashqari yangi maqsadlar: G.", { h: "V. paragraf" }),
          S("mRNA aşılarının kısa sürede geliştirilmesi, küçük biyoteknoloji şirketlerinin büyük ilaç firmalarıyla, üniversitelerin ve kamu kurumlarının birbirleriyle ortak çalışmasıyla mümkün oldu. Farklı ülkelerden düzenleyici kurumların verileri hızla değerlendirmesi de bu sürecin önemli bir parçasıydı.", 3,
            "Chegara bilmaydigan hamkorlik: D. Ortiqcha: B va F.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "C1", o: DYV,
        d: "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
        title: "Laboratuvarın Görünmeyen Yüzleri",
        text: "1952’de Londra’da çekilen ve «Fotoğraf 51» olarak bilinen bir röntgen görüntüsü, DNA’nın çift sarmal yapısının anlaşılmasında kilit rol oynadı. Görüntüyü elde eden kimyager Rosalind Franklin’di. Ancak DNA’nın yapısını açıklayan çalışma yayımlandığında Franklin’in katkısı neredeyse hiç anılmadı; 1962’deki Nobel Ödülü’nü ise o hayatını kaybettikten sonra erkek meslektaşları aldı. Bilim tarihçileri, kadınların katkılarının erkek meslektaşlarına mal edilmesine «Matilda etkisi» adını veriyor.\n\nBugün kadınlar üniversitelerde pek çok bilim dalında erkeklerle eşit ya da daha yüksek oranda okuyor. Buna rağmen akademik kariyerin her basamağında kadınların oranı azalıyor: doktora öğrencileri arasında neredeyse yarı yarıya olan oran, profesörler ve laboratuvar yöneticileri arasında belirgin biçimde düşüyor. Araştırmacılar bu duruma «sızdıran boru hattı» benzetmesini yapıyor.\n\nBu sızıntının nedenleri tek değil. Kız çocuklarının çok erken yaşta «matematik erkeklere göredir» gibi kalıp yargılarla karşılaşması, rol model eksikliği ve aile sorumluluklarının hâlâ eşitsiz paylaşılması bunların başında geliyor. Daha az fark edilen bir neden ise değerlendirmelerdeki bilinçsiz ön yargı. Bir araştırmada, bilim insanlarına içeriği tamamen aynı olan iş başvuruları gösterilmiş; yalnızca adayın adı değiştirilmişti. Erkek adı taşıyan başvuru, hem daha yetkin bulunmuş hem de ona daha yüksek bir maaş önerilmişti.\n\nKüresel salgın dönemi bu tablonun iki yüzünü birlikte gösterdi. Bir yandan aşı geliştirme çalışmalarında öne çıkan kadın bilim insanları, dünyanın dört bir yanında tanınır hâle geldi ve pek çok kız çocuğu için yeni bir rol model oldu. Öte yandan okulların kapandığı aylarda çocuk bakımının yükünü daha çok kadınlar üstlendiği için, kadın araştırmacıların yayın sayısının erkeklere göre daha fazla düştüğü görüldü.\n\nCinsiyet eşitliği yalnızca bir adalet meselesi değil. Araştırmalar, farklı bakış açılarına sahip ekiplerin sorunlara daha yaratıcı çözümler ürettiğini gösteriyor. Örneğin uzun yıllar boyunca ilaç denemelerinin ağırlıklı olarak erkekler üzerinde yapılması, bazı ilaçların kadınlarda beklenmeyen yan etkilere yol açmasına neden olmuştu. Bilimin yarısını dışarıda bırakmak, bilginin kendisini de eksik bırakıyor.",
        qs: [
          Q("Metinde «Matilda etkisi» ile anlatılan nedir?",
            ["Kadınların bilimsel alanlara hiç ilgi duymaması", "Kadınların katkılarının erkek meslektaşlarına mal edilmesi", "Nobel Ödülü’nün yalnızca kimyacılara verilmesi", "Kadın bilim insanlarının yalnız çalışmayı tercih etmesi"], 1,
            "«Kadınların katkılarının erkek meslektaşlarına mal edilmesine»: B."),
          Q("«Sızdıran boru hattı» benzetmesi neyi anlatmaktadır?",
            ["Kariyer basamaklarında kadın oranının giderek azalmasını", "Laboratuvarlardaki donanımın yıllar içinde eskimesini", "Üniversitelere yapılan kayıtların her yıl düşmesini", "Araştırma bütçelerinin her yıl boşa harcanmasını"], 0,
            "«Akademik kariyerin her basamağında kadınların oranı azalıyor»: A."),
          Q("Metindeki iş başvurusu araştırması neyi göstermektedir?",
            ["Kadın adayların başvurularının daha özenli hazırlandığını", "Erkek adayların genellikle daha çok deneyime sahip olduğunu", "Aynı başvuruların yalnızca isme göre farklı değerlendirildiğini", "Bilim insanlarının başvuruları hiç okumadan değerlendirdiğini"], 2,
            "«İçeriği tamamen aynı… yalnızca adayın adı değiştirilmişti»: C."),
          Q("Yazara göre salgın dönemi neyi göstermiştir?",
            ["Kadın bilim insanlarının yalnızca olumlu yönde etkilendiğini", "Laboratuvarların aylarca tamamen kapalı kaldığını", "Yayın sayılarının herkes için eşit biçimde arttığını", "Hem görünürlüğün arttığını hem de yükün eşitsiz dağıldığını"], 3,
            "Bir tomondan taniqlilik, boshqa tomondan bola parvarishi yuki: D."),
          S("Rosalind Franklin, DNA çalışması nedeniyle Nobel Ödülü’nü meslektaşlarıyla birlikte almıştır.", 1, "Yanlış: mukofotni u vafot etgach erkak hamkasblari olgan."),
          S("Doktora öğrencileri arasında kadın ve erkek oranı birbirine yakındır.", 0, "Doğru: «neredeyse yarı yarıya»."),
          S("Kadın bilim insanlarının çoğu, kariyerlerinin başında farklı bir mesleğe geçmektedir.", 2, "Verilmemiş: bu haqda maʼlumot yoʻq."),
          S("Salgın döneminde kadın araştırmacıların yayın sayısı erkeklere göre daha çok düşmüştür.", 0, "Doğru: bola parvarishi yuki tufayli."),
          S("Yazara göre ilaç denemelerinin çoğunlukla erkekler üzerinde yapılmasının hiçbir sakıncası olmamıştır.", 1, "Yanlış: ayollarda kutilmagan nojoʻya taʼsirlarga sabab boʻlgan.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
        title: "Enerjinin Yarını",
        text: "A) Enerji, bugün yalnızca bir kalkınma unsuru değil; çevresel, toplumsal ve siyasi dengelerin tam merkezinde yer alan stratejik bir kaynaktır. Sanayiden tarıma, ulaşımdan sağlığa kadar hemen her alan enerjiye bağımlıdır. Bu nedenle enerjinin nasıl üretileceği ve kimin ne kadar tüketeceği sorusu, teknik olduğu kadar etik ve siyasi bir sorudur.\n\nB) Son on yılda güneş panellerinin ve rüzgâr türbinlerinin maliyeti büyük ölçüde düştü; pek çok ülkede yenilenebilir enerji artık fosil yakıtlardan daha ucuz. Ancak bu kaynakların önemli bir zayıflığı var: güneş her zaman parlamaz, rüzgâr her zaman esmez. Üretimin hava koşullarına bağlı olması, enerjiyi depolayacak bataryaların ve hidrojen gibi teknolojilerin gelişimini yenilenebilir enerjinin geleceği için kilit hâle getiriyor.\n\nC) Yenilenebilir enerjinin de bir bedeli var. Rüzgâr türbinleri bazı bölgelerde kuşların göç yollarını etkileyebiliyor, büyük güneş santralleri geniş tarım arazilerini kaplayabiliyor. Bataryalar için gereken lityum ve kobalt gibi madenlerin çıkarılması ise hem doğaya zarar verebiliyor hem de bazı ülkelerde ağır çalışma koşullarına yol açıyor.\n\nD) Nükleer enerji konusundaki tartışma, enerji politikalarının yalnızca teknik verilerle belirlenmediğini açıkça gösteriyor. Almanya, 2011’de Japonya’da yaşanan nükleer kazanın ardından kamuoyunun baskısıyla nükleer santrallerini kapatma kararı aldı ve son santrallerini 2023’te kapattı. Çin ise aynı dönemde onlarca yeni reaktör inşa etmeyi sürdürdü. İki ülkenin farklı yolları, toplumun risk algısının, tarihsel deneyimlerin ve ekonomik önceliklerin enerji tercihlerini ne kadar etkilediğini ortaya koyuyor.\n\nE) Uzmanlara göre en ucuz ve en temiz enerji, hiç tüketilmeyen enerjidir. Binaların iyi yalıtılması, verimli cihazların kullanılması ve tüketimi anlık olarak dengeleyen akıllı şebekeler, yeni santraller kurmaktan çok daha hızlı ve ucuz çözümler sunabiliyor. Bu nedenle enerjinin geleceği yalnızca nasıl üreteceğimize değil, nasıl tüketeceğimize de bağlı.",
        qs: [
          Q("D paragrafına göre Almanya ile Çin’in farklı tercihleri neyi göstermektedir?",
            ["Enerji politikalarının yalnızca teknik ve bilimsel verilere dayandığını", "İki ülkenin de aynı dönemde nükleer enerjiden tamamen vazgeçtiğini", "Enerji tercihlerinin toplumsal ve tarihsel etkenlerle de şekillendiğini", "Nükleer enerjinin her koşulda en ucuz ve en güvenli kaynak olduğunu"], 2,
            "«Toplumun risk algısının, tarihsel deneyimlerin ve ekonomik önceliklerin… etkilediğini»: C."),
          Q("B paragrafına göre yenilenebilir enerjinin temel zayıflığı nedir?",
            ["Fosil yakıtlardan çok daha pahalı olması", "Üretimin hava koşullarına bağlı olması", "Yalnızca birkaç ülkede kullanılabilmesi", "Hiçbir şekilde depolanamaması"], 1,
            "«Üretimin hava koşullarına bağlı olması»: B."),
          Q("E paragrafındaki «en ucuz enerji» ifadesiyle anlatılmak istenen nedir?",
            ["Hiç tüketilmeyen, yani tasarruf edilen enerji", "Güneşten elde edilen ücretsiz enerji", "Devletin desteklediği nükleer enerji", "Gece saatlerinde kullanılan elektrik"], 0,
            "«En ucuz ve en temiz enerji, hiç tüketilmeyen enerjidir»: A."),
          S("Batarya madenlerinin çıkarılmasıyla ilgili çevre ve çalışma koşulları kaygıları", 2, "C xatbosh: lityum va kobalt qazib olish."),
          S("Enerjinin teknik olduğu kadar etik ve siyasi bir mesele olması", 0, "A xatbosh: texnik va axloqiy masala."),
          S("Yenilenebilir enerjinin maliyetindeki büyük düşüş", 1, "B xatbosh: narx keskin tushgan. Ortiqcha: D va E.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Belediye Afet ve Acil Durum Müdürlüğünden bir e-posta aldınız:\n\n«Sayın Mahalle Sakinimiz,\n\nOlası bir depreme karşı mahallenizde “Hazır Mahalle” programını başlatıyoruz. Program kapsamında bir tahliye çalışması, ilk yardım eğitimleri ve toplanma alanlarının tanıtılması planlanmaktadır. Yaşlı ve engelli komşularımızın nasıl bilgilendirileceği de önemli konularımız arasındadır.\n\nÇalışmanın gün ve saati, toplanma alanları ve eğitimler hakkındaki önerilerinizi bizimle paylaşmanızı rica ederiz.\n\nAfet ve Acil Durum Müdürlüğü»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "Shu mahallada yashovchi doʻstingiz Defne’ga xat yozing: dastur haqida nima his qilyapsiz va 1–2 ta aniq taklif.",
        tr: "Aynı mahallede oturan arkadaşınız Defne’ye kısa bir e-posta yazınız. Programla ilgili duygularınızı belirtiniz ve bir iki somut öneri yazınız.",
        m: "Sevgili Defne, belediyenin e-postasını gördün mü? Mahallemizde deprem hazırlık programı başlıyormuş, buna gerçekten çok sevindim! Ben depremden hep çok korkuyorum. Bence ilk yardım eğitimi hafta sonu yapılmalı, böylece çalışanlar da katılabilir. Bir de üçüncü kattaki yaşlı komşumuz Ayten Teyze’ye haber verelim mi? Onun yardıma ihtiyacı olabilir. Görüşürüz!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|defne"], ["His-tuygʻu", "sevin|mutlu|kork|endişe|rahatla"], ["Taklif", "bence|yapılmalı|olmalı|gerek|verelim"], ["Savol", "değil mi|sence|sen de|mı\\?|mi\\?|gördün mü"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Afet ve Acil Durum Müdürlüğüga rasmiy xat yozing: dastur haqidagi fikringiz va nima qilish kerakligi (vaqt, yigʻilish joylari, keksalar va nogironlarni xabardor qilish, oʻqishlar).",
        tr: "Belediye Afet ve Acil Durum Müdürlüğüne resmî bir e-posta yazınız. Programla ilgili duygularınızı belirtiniz; çalışmanın zamanı, toplanma alanları, yaşlı ve engelli komşuların bilgilendirilmesi ve eğitimler konusunda neler yapılması gerektiğini açıklayınız.",
        m: "Sayın Afet ve Acil Durum Müdürlüğü,\n\n“Hazır Mahalle” programını büyük bir memnuniyetle öğrendim. Deprem bölgesinde yaşayan biri olarak bu tür bir hazırlığın hayat kurtarabileceğine inanıyorum.\n\nÖncelikle tahliye çalışmasının hafta sonu, öğleden önce yapılmasını öneriyorum; böylece çalışan aileler ve okul çağındaki çocuklar da katılabilir. Mahallemizdeki toplanma alanı şu an park olarak kullanılıyor, ancak orada hiçbir tabela bulunmuyor. Bu alanın ışıklı ve kolay görülebilen tabelalarla işaretlenmesi, oraya giden yolların da haritayla gösterilmesi gerekir.\n\nYaşlı ve engelli komşularımız konusunda ise yalnızca internet duyurularının yeterli olmayacağını düşünüyorum. Görevlilerin bu kişileri evlerinde ziyaret ederek bilgilendirmesini rica ediyorum. Ayrıca ilk yardım eğitimlerinin her apartmandan en az bir kişinin katılacağı şekilde planlanması çok faydalı olacaktır. Bu eğitimlere gönüllü olarak katılmaya hazırım.\n\nİlginiz için teşekkür eder, çalışmalarınızda başarılar dilerim.\n\nSaygılarımla,\nEmre Yılmaz",
        need: [["Rasmiy murojaat", "sayın|değerli|müdürlüğü"], ["Fikr", "memnun|sevin|inanıyorum|önemli|ancak"], ["Vaqt va joy", "hafta sonu|saat|toplanma|alan|park"], ["Keksalar va nogironlar", "yaşlı|engelli|ziyaret|bilgilendir"], ["Takliflar", "öneriyorum|rica ediyorum|gerekir|faydalı|planlanması"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar|başarılar dilerim"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Forumga post yozing: «Universitetlarda jamiyatga xizmat (koʻngillilik) darsi majburiy boʻlishi kerakmi?» Fikringizni dalil va misollar bilan asoslang.",
        tr: "Eğitim üzerine bir çevrim içi forumda tartışmaya katılıyorsunuz. Bazı üniversiteler, öğrencilerin mezun olabilmesi için belirli saatlerde gönüllü olarak topluma hizmet etmesini şart koşuyor. Soru şu: “Üniversitelerde topluma hizmet dersi zorunlu olmalı mı?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Diplomadan önce bir iyilik\n\nMerhaba arkadaşlar! Geçen yıl üniversitemizde seçmeli bir topluma hizmet dersi aldım ve bu konuda düşüncelerimi paylaşmak istiyorum.\n\nBence üniversitelerde bu ders zorunlu olmalı. Ders kapsamında bir köy okulunda çocuklara haftada iki saat İngilizce öğrettim. Başlangıçta biraz çekiniyordum, ama bu deneyim bana sınıfta öğrenemeyeceğim pek çok şey kazandırdı: sabırlı olmayı, farklı koşullarda yaşayan insanları anlamayı ve bir ekiple birlikte çalışmayı öğrendim. Ayrıca iş görüşmelerinde işverenlerin en çok bu deneyimimi sorduğunu fark ettim. Üniversiteler yalnızca meslek değil, aynı zamanda sorumluluk sahibi vatandaşlar da yetiştirmeli.\n\nÖte yandan bu dersin zorunlu olmasına karşı çıkanların da haklı olduğu noktalar var. Pek çok öğrenci derslerinin yanında çalışmak zorunda ve onlara ek bir yük getirmek adil olmayabilir. Ayrıca bazı uzmanlara göre zorla yapılan bir iyiliğin gönüllülük ruhunu zedeleyebileceği de söyleniyor.\n\nBu yüzden dersin zorunlu, ama esnek bir şekilde tasarlanması gerektiğini düşünüyorum. Öğrenciler hizmet alanını ve saatlerini kendi programlarına göre seçebilmeli; çalışan öğrenciler için çevrim içi gönüllülük seçenekleri de sunulmalı. Böylece hiçbir öğrenci bu dersi bir ceza gibi görmez.\n\nSonuç olarak topluma hizmet, iyi düzenlendiğinde öğrencilere bir yük değil, ömür boyu sürecek bir kazanım sağlar. Siz bu konuda ne düşünüyorsunuz?",
        need: [["Mavzu", "gönüllü|hizmet|toplum|üniversite|ders"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Dalil va misol", "örneğin|mesela|çünkü|deneyim|kazandırdı"], ["Ikkinchi tomon", "öte yandan|ancak|buna karşın|bununla birlikte|oysa"], ["Oʻquvchiga murojaat", "siz|sizce|yorum|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
        qs: [
          { q: "Hiç gönüllü olarak bir işe katıldınız mı?", kw: "gönüllü|yardım|okul|hayvan|yaşlı|ağaç|temizlik|katıldım|hiç|bir kez",
            m: "Evet, lisedeyken arkadaşlarımla birlikte bir sahil temizliğine katılmıştım. Bir günde onlarca torba çöp topladık. O gün küçük bir çabanın bile büyük bir fark yaratabileceğini anladım." },
          { q: "Çay mı, kahve mi içmeyi tercih edersiniz? Neden?", kw: "çay|kahve|tercih|sabah|akşam|sev|sohbet|şeker|çünkü|genellikle",
            m: "Ben çayı tercih ediyorum. Sabah kahvaltıda ve akşam yemekten sonra mutlaka birkaç bardak içerim. Bence çay yalnızca bir içecek değil, ailece sohbet etmenin de bir bahanesi." },
          { q: "Çocukken hangi sanat dalıyla ilgilenirdiniz?", kw: "resim|müzik|dans|tiyatro|enstrüman|çocuk|kurs|sev|ilgi|okul",
            m: "Çocukken resim yapmaya çok meraklıydım. Annem beni bir resim kursuna yazdırmıştı. Şimdi pek vaktim olmasa da tatillerde hâlâ sulu boya ile küçük manzaralar çiziyorum." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["fidandikim", "avm"], lv: "B1",
        d: "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|gönüllü|fidan|ağaç|dik|doğa|alışveriş|avm|mağaza|çanta|genç|hafta sonu|birinci|ikinci|farklı",
            m: "Birinci resimde bir grup genç gönüllüyü bir tepede fidan dikerken görüyorum. Ellerinde kürekler ve eldivenler var; hepsi biraz yorgun ama mutlu görünüyor. İkinci resimde ise bir alışveriş merkezinde, elleri torbalarla dolu gençler var. Birinci resimdeki gençler doğaya ve topluma katkı sağlıyor, ikincisindekiler ise kendileri için vakit geçiriyor. İkisi de bir hafta sonu etkinliği, ama amaçları çok farklı." },
          { q: "Siz hafta sonlarınızı genellikle nasıl geçirirsiniz?", kw: "hafta sonu|aile|arkadaş|dinlen|gez|sinema|kitap|spor|genellikle|bazen",
            m: "Cumartesi günleri genellikle evi topluyor ve haftanın yorgunluğunu atıyorum. Pazar günleri ise ailemle ya da arkadaşlarımla şehir dışına çıkıp doğada yürüyüş yapmayı seviyorum." },
          { q: "Sizce gençleri gönüllülüğe nasıl teşvik edebiliriz?", kw: "gönüllü|genç|okul|sosyal medya|örnek|ödül|sertifika|bence|çünkü|deneyim",
            m: "Bence okullar gönüllülük projelerini derslerin bir parçası yapabilir. Ayrıca gönüllü çalışan gençlere sertifika verilmesi ve bu deneyimlerin iş başvurularında değer görmesi onları teşvik eder." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["depremcanta"], lv: "B2",
        d: "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce doğal afetlere karşı hazırlıklı olmak neden önemlidir?", "Sizin evinizde böyle bir hazırlık var mı?", "Okullar ve belediyeler bu konuda neler yapabilir?"],
            kw: "deprem|afet|çanta|su|el feneri|ilk yardım|belge|aile|hazırlık|tatbik|eğitim|okul|belediye|toplanma",
            m: "Resimde evinin salonunda bir deprem çantası hazırlayan bir aile görüyorum. Masanın üzerinde su şişeleri, el feneri, ilk yardım malzemeleri, piller ve bazı belgeler var. Anne ve baba malzemeleri tek tek kontrol ediyor, çocuklar da onlara yardım ediyor.\n\nBence afetlere karşı hazırlıklı olmak çok önemli, çünkü afetin ilk saatlerinde yardım ekipleri herkese hemen ulaşamayabilir. O ilk saatlerde hazırlıklı olan aileler kendilerini ve komşularını koruyabilir. Ayrıca önceden ne yapacağını bilen insanlar panik yapmadan daha doğru kararlar verir.\n\nAçıkçası bizim evde henüz eksiksiz bir deprem çantası yok. Sadece kapının yanında bir el feneri ve birkaç şişe su duruyor. Bu resmi görünce, bu hafta sonu ailemle oturup bir çanta hazırlamamız gerektiğini düşündüm.\n\nOkullar, öğrencilere düzenli olarak afet eğitimi verebilir ve tahliye çalışmaları yapabilir. Belediyeler ise toplanma alanlarını açıkça işaretlemeli, eski binaları denetlemeli ve her mahallede ücretsiz ilk yardım kursları düzenlemelidir. Böylece hem bireyler hem de toplum olarak çok daha güvende oluruz." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
        qs: [
          { q: "«Müzeler ve sanat galerileri herkese ücretsiz olmalı mı?»",
            pro: ["Sanat ve kültür, gelir düzeyinden bağımsız olarak herkesin hakkıdır.", "Ücretsiz müzeler, gençlerin ve ailelerin sanatla tanışmasını kolaylaştırır.", "Kültürel mirası korumak için önce onu sevdirmek gerekir."],
            con: ["Müzelerin bakımı ve eserlerin korunması çok pahalıdır.", "Bilet gelirleri yeni sergilerin düzenlenmesini sağlar.", "Aşırı kalabalık, eserlere ve ziyaretçi deneyimine zarar verebilir."],
            kw: "müze|sanat|galeri|ücretsiz|bilet|hak|kültür|gelir|bakım|maliyet|kalabalık|devlet|indirim|bence|öte yandan",
            m: "Müzelerin ve sanat galerilerinin ücretsiz olması, kültür politikalarının en çok tartışılan konularından biri. Ücretsiz olması gerektiğini savunanlar, sanatın ve kültürün gelir düzeyinden bağımsız olarak herkesin hakkı olduğunu söylüyor. Gerçekten de pahalı bir bilet, özellikle kalabalık ailelerin ve öğrencilerin müzeye gitmesini engelleyebiliyor. Ücretsiz müzeler, çocukların sanatla erken yaşta tanışmasını sağlıyor; bir eseri seven insan da onu korumak için daha istekli oluyor.\n\nÖte yandan müzelerin bakımı ve eserlerin korunması son derece pahalı. Nem ve sıcaklık kontrolü, restorasyon ve güvenlik için büyük bütçeler gerekiyor. Bilet gelirleri, yeni sergilerin düzenlenmesine ve eğitim programlarına da kaynak sağlıyor. Ayrıca tamamen ücretsiz olan müzelerde aşırı kalabalık, hem eserlere hem de ziyaretçilerin deneyimine zarar verebilir.\n\nBence en makul çözüm, tamamen ücretsiz ya da tamamen ücretli olmak yerine dengeli bir model. Örneğin öğrenciler, çocuklar ve emekliler için müzeler her zaman ücretsiz olabilir; herkes için de ayın belirli günleri ücretsiz ziyaret imkânı sunulabilir. Turistlerden ve varlıklı ziyaretçilerden alınan biletler ise müzelerin masraflarını karşılamaya yardımcı olur. Böylece sanat hem korunur hem de herkes için erişilebilir kalır." }
        ]
      }
    ]
  }
};
