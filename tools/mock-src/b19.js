// 19. Bilet — «Şehir, doğa ve kültür» (2026-12-09). Our own ticket on the frame of b1–b4; its ideas come from the deneme book's
// ninth test (carpets, radio ads, a festival map, hiring, street animals, teeth whitening, cultural event ads, water scarcity,
// street trees, tele-health), every text, dialogue and question is rewritten and made harder. Replaced: Turkish folk music
// (b18 has Âşık Veysel → Nasreddin Hoca), the lecture on communication (b17 has body language → the science of laughter),
// climate-change headings (→ light pollution) and Göbeklitepe (b12 → Çatalhöyük). tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b19", tr: "19. Bilet", uz: "19-bilet · Shahar, tabiat va madaniyat",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Hafta sonu çok yağmur yağdı.", "Belki dağa yürüyüşe gideriz.", "Geçen hafta çok yoruldum."], 1,
            "Savol: «Hafta sonu ne yapmayı düşünüyorsun?» (dam olish kuni nima qilmoqchisan?) — B: balki toqqa sayrga boramiz.", { audio: ask("Ayşe", "f", "Hafta sonu ne yapmayı düşünüyorsun?") }),
          Q(Q1, ["Çarşıdaki küçük bir dükkândan.", "Çantam her zaman çok ağırdır.", "Yarın yeni bir çanta alacağım."], 0,
            "Savol: «Bu çantayı nereden aldın?» (bu sumkani qayerdan olding?) — A: bozordagi kichik doʻkondan.", { audio: ask("Can", "m", "Bu çantayı nereden aldın?") }),
          Q(Q1, ["Toplantı çok uzun sürdü.", "Toplantıya müdür gelmedi.", "Saat ikide, ama erken gel."], 2,
            "Savol: «Toplantı kaçta başlıyor?» (yigʻilish soat nechada boshlanadi?) — C: soat ikkida, lekin erta kel.", { audio: ask("Oya", "f", "Toplantı kaçta başlıyor?") }),
          Q(Q1, ["Bütün gece ödev yaptım.", "Yarın erken kalkacağım.", "Yorgunluk iyi bir şey değil."], 0,
            "Savol: «Neden bu kadar yorgun görünüyorsun?» (nega bunchalik charchagan koʻrinyapsan?) — A: tun boʻyi uy vazifasi qildim.", { audio: ask("Cem", "m", "Neden bu kadar yorgun görünüyorsun?") }),
          Q(Q1, ["Çay sağlığa çok yararlıdır.", "Tabii, şekerli mi olsun?", "Dün iki bardak çay içtim."], 1,
            "Savol: «Bize de bir çay söyler misin?» (bizga ham bitta choy buyurtma qilasanmi?) — B: albatta, shakarli boʻlsinmi?", { audio: ask("Ece", "f", "Bize de bir çay söyler misin?") }),
          Q(Q1, ["Eczaneler gece kapalıdır.", "İlacımı sabah içtim.", "Var, sağdaki ikinci bina."], 2,
            "Savol: «Bu yolun sonunda eczane var mı?» (bu yoʻlning oxirida dorixona bormi?) — C: bor, oʻngdagi ikkinchi bino.", { audio: ask("Tolga", "m", "Bu yolun sonunda eczane var mı?") }),
          Q(Q1, ["Şimdilik iyi, herkes yardımcı oluyor.", "Eski işimden hâlâ ayrılmadım.", "Her gün iş ilanlarına bakıyorum."], 0,
            "Savol: «Yeni işin nasıl gidiyor?» (yangi ishing qanday ketyapti?) — A: hozircha yaxshi, hamma yordam beryapti.", { audio: ask("Gül", "f", "Yeni işin nasıl gidiyor?") }),
          Q(Q1, ["Film saat dokuzda başlayacak.", "Sinemaya otobüsle gittik.", "Pek değil, biraz tahmin edilebilirdi."], 2,
            "Savol: «Filmin sonunu beğendin mi?» (filmning oxiri yoqdimi?) — C: unchalik emas, biroz oldindan bilsa boʻlardi.", { audio: ask("Kaan", "m", "Filmin sonunu beğendin mi?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B2", o: DY,
        d: "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Spiker: "f" }, [
          L("Spiker", "Anadolu’da halı dokumacılığı binlerce yıllık bir gelenektir. Bilinen en eski düğümlü halı yaklaşık iki bin beş yüz yıl önce dokunmuş ve Sibirya’daki bir mezarda buz içinde korunarak günümüze ulaşmıştır."),
          L("Spiker", "Halılar ilk başta süs için değil, göçebe toplulukları soğuk topraktan ve rüzgârdan korumak için yapılmıştı. Zamanla çadırların ve evlerin en değerli eşyası hâline geldiler."),
          L("Spiker", "Bir halının değeri yalnızca desenlerinin güzelliğine bağlı değildir. Uzmanlar santimetrekaredeki düğüm sayısına, kullanılan yünün ya da ipeğin kalitesine ve boyaların doğal olup olmadığına bakar."),
          L("Spiker", "Geleneksel ustalar renkleri bitkilerden elde ederdi: kökboya kırmızıyı, cehri sarıyı, çivit ise maviyi verirdi. Doğal boyalı halılar yıllar geçtikçe solmaz, aksine daha yumuşak bir parlaklık kazanır."),
          L("Spiker", "Anadolu halıları yüzyıllar boyunca Avrupa saraylarına gönderildi. Bazı Rönesans ressamları bu halıları tablolarında o kadar sık çizdi ki bugün bazı halı desenleri bu ressamların adıyla anılıyor."),
          L("Spiker", "Bugün makinede üretilen halılar çok daha ucuz olsa da el dokuması halılar, ailelerin kuşaktan kuşağa aktardığı bir miras olarak görülmeye devam ediyor.")
        ]),
        qs: [
          S("Halılar ilk olarak süs eşyası olarak tasarlanmıştır.", 1, "Yanlış: avval koʻchmanchilarni sovuq yer va shamoldan himoya qilish uchun toʻqilgan."),
          S("Bilinen en eski düğümlü halı buz içinde korunarak günümüze ulaşmıştır.", 0, "Doğru: Sibirdagi qabrda muz ichida saqlangan."),
          S("Bir halının değeri yalnızca desenlerinin güzelliğiyle belirlenir.", 1, "Yanlış: tugunlar soni, jun yoki ipak sifati va boʻyoqlar ham muhim."),
          S("Doğal boyalı halıların renkleri zamanla solar.", 1, "Yanlış: oʻchmaydi, aksincha yumshoq yaltiroqlik oladi."),
          S("Bazı halı desenleri Avrupalı ressamların adıyla anılmaktadır.", 0, "Doğru: Uygʻonish davri rassomlari ularni tez-tez chizgan."),
          S("El dokuması halılar bugün de aile mirası olarak değer görmektedir.", 0, "Doğru: avloddan avlodga oʻtadigan meros.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Har bir notiqqa (reklama) mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
        o: ["Fotoğrafçılık kursu ve ekipman kiralama", "Doğal içerikli cilt bakım ürünü", "On parmak klavye kullanma kursu", "Yurt dışı eğitim danışmanlığı", "Ev yemeği sipariş uygulaması", "Bisiklet tamir ve bakım servisi"],
        audio: A({ Oya: "f", Cem: "m", Ayşe: "f", Can: "m" }, [
          L("Oya", "Telefonunuzla çektiğiniz fotoğraflar hep bulanık mı çıkıyor? Işığı nasıl kullanacağınızı, kadrajı nasıl kuracağınızı hafta sonu atölyelerimizde öğrenin. Profesyonel bir makineniz yoksa dert etmeyin: derslerde kullanmanız için ekipmanı biz veriyoruz, isterseniz kurstan sonra uygun fiyata kiralayabilirsiniz."),
          L("Cem", "Mesai bitti, eve geldiniz ve yemek yapacak enerjiniz kalmadı mı? Mahallenizdeki emekli aşçıların ve ev hanımlarının o gün pişirdiği yemekleri uygulamamızdan seçin. Katkısız, doğal malzemelerle hazırlanmış sıcacık bir ev yemeği bir saat içinde kapınızda!"),
          L("Ayşe", "Rapor yazarken sürekli klavyeye bakmaktan boynunuz mu ağrıyor? Dört haftalık programımızla ekrandan gözünüzü ayırmadan, on parmağınızı kullanarak dakikada en az kırk kelime yazmayı öğreneceksiniz. Dersler çevrim içi ve akşam saatlerinde."),
          L("Can", "Yurt dışında yüksek lisans yapma hayaliniz mi var? Okul seçiminden niyet mektubunun yazılmasına, burs başvurusundan öğrenci vizesi için gereken belgelere kadar her adımda yanınızdayız. İlk görüşme ücretsiz.")
        ]),
        qs: [
          S("1. konuşmacı (Oya)", 0, "Fotografiya kursi va jihozlarni ijaraga berish: A."),
          S("2. konuşmacı (Cem)", 4, "Uy ovqati buyurtma ilovasi: E. B emas — «doğal malzemeler» ovqat haqida, teriga qarash vositasi haqida emas."),
          S("3. konuşmacı (Ayşe)", 2, "Oʻn barmoq bilan klaviaturada yozish kursi: C."),
          S("4. konuşmacı (Can)", 3, "Chet elda taʼlim boʻyicha maslahat: D. Ortiqcha: B va F.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
        map: {
          w: 370, h: 200,
          roads: [{ t: "Festival Yolu", x: 26, y: 34, w: 330, h: 14 }, { t: "Çınar Yolu", x: 26, y: 34, w: 16, h: 150, v: true, ty: 120 }],
          gate: { t: "Giriş", x: 14, y: 184, w: 40, h: 16 },
          marks: [{ t: "Sahne", x: 205, y: 135, r: 16 }],
          boxes: [
            { l: "A", x: 56, y: 136, w: 60, h: 40 }, { l: "B", x: 56, y: 72, w: 60, h: 40 },
            { l: "C", x: 136, y: 4, w: 60, h: 26 }, { l: "D", x: 226, y: 4, w: 60, h: 26 },
            { l: "E", x: 300, y: 58, w: 60, h: 40 }, { l: "F", x: 136, y: 58, w: 60, h: 30 },
            { l: "G", x: 300, y: 136, w: 60, h: 40 }, { l: "H", x: 226, y: 58, w: 60, h: 30 }
          ],
          img: { src: "img/mock/b19-kroki.jpg", w: 1000, h: 562, alt: "Kroki: festival alanı — güneybatıda Giriş, kuzeye uzanan Çınar Yolu, doğuya dönen Festival Yolu ve ortada Sahne; A–H harfli çadırlar" }
        },
        audio: A({ Ece: "f" }, [
          L("Ece", "Kültür ve Doğa Festivali’ne hoş geldiniz! Şu anda alanın güneybatı köşesindeki girişteyiz. Önce Çınar Yolu boyunca kuzeye doğru yürüyeceğiz."),
          L("Ece", "Girişten girer girmez sağınızdaki çadır bilet gişesi; bilekliğinizi oradan alabilirsiniz. Biraz ilerideki ikinci çadır ise ilk yardım noktası."),
          L("Ece", "Yolun sonunda sağa, yani doğuya, Festival Yolu’na dönüyoruz. Döner dönmez solunuzda gördüğünüz ilk çadır el sanatları çadırı; tam karşısında, sağda ise yemek alanı var."),
          L("Ece", "Yürümeye devam edin. Solunuzdaki ikinci çadır fotoğraf sergisi; onun karşısındaki çadır ise kayıp çocuk ve kayıp eşya noktası. Çocuğunuz kaybolursa hemen oraya gelin."),
          L("Ece", "Festival Yolu’nun en sonunda, sağınızdaki büyük çadır yöresel ürünler pazarı; bal, peynir ve kuru meyve almak için harika bir yer."),
          L("Ece", "Son olarak sahneye bakın: sahnenin doğusunda, alanın güneydoğu köşesindeki geniş alan halk dansları gösterilerine ayrıldı. Gösteriler her akşam saat yedide başlıyor.")
        ]),
        qs: [
          S("Bilet gişesi", 0, "Kirishdan kirgach darhol oʻngdagi (sharqdagi) chodir: A. B — ikkinchi chodir, birinchi yordam."),
          S("El sanatları çadırı", 2, "Sharqqa burilgach chapdagi (shimoldagi) birinchi chodir: C. F — roʻparasi, ovqatlanish joyi."),
          S("Kayıp çocuk ve kayıp eşya noktası", 7, "Chapdagi ikkinchi chodir (D — fotokoʻrgazma) roʻparasi, janubda: H."),
          S("Yöresel ürünler pazarı", 4, "Festival Yolu oxirida oʻngdagi (janubdagi) katta chodir: E."),
          S("Halk dansları alanı", 6, "Sahnaning sharqida, janubi-sharqiy burchakda: G. Ortiqcha: B, D, F.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Emre Bey’e göre işe alımda en belirleyici ölçüt nedir?",
            ["Adayın mezun olduğu üniversitenin adı", "Adayın somut bir işte neler başardığı", "Adayın kaç yabancı dil konuştuğu"], 1,
            "«Bana bir projede tam olarak ne yaptığını anlatabilen adayı seçerim»: B.",
            { h: "1-suhbat · Ishga qabul qilish", audio: A({ Sunucu: "f", Emre: "m" }, [
              L("Sunucu", "Emre Bey, yıllardır insan kaynakları müdürüsünüz. Bir adayın özgeçmişinde ilk neye bakıyorsunuz? Üniversitesine mi?"),
              L("Emre", "Açıkçası hayır. Mezun olunan okul ilk elemede bir fikir veriyor, ama karar anında pek bir şey ifade etmiyor. Ben mülakatta adaya hep aynı şeyi sorarım: «Bana üzerinde çalıştığın bir işi ve o işte tam olarak senin ne yaptığını anlat.» Somut bir sonuç anlatabilen adayla, yalnızca sertifika sayan aday arasında büyük fark vardır."),
              L("Sunucu", "Peki yabancı dil? Bugün her ilanda yabancı dil şartı görüyoruz."),
              L("Emre", "Bu biraz alışkanlık. Şirketin yurt dışıyla bağlantısı varsa, yabancı müşterilerle yazışılacaksa, elbette çok önemli. Ama örneğin yalnızca yurt içindeki müşterilerle çalışan bir muhasebe biriminde, iyi bir uzmanı sırf İngilizcesi zayıf diye elemek bence büyük bir hata."),
              L("Sunucu", "Gençlere bir tavsiyeniz var mı?"),
              L("Emre", "Staj yapın, gönüllü projelerde görev alın, küçük de olsa gerçek bir iş çıkarın. Mülakatta anlatacak bir hikâyeniz olsun.")
            ]) }),
          Q("Emre Bey’e göre yabancı dil bilgisi hangi durumda belirleyici değildir?",
            ["Pozisyon üst düzey yöneticilik olduğunda", "Adayın diploması yurt dışından olduğunda", "İşin yurt dışıyla hiçbir bağlantısı olmadığında"], 2,
            "Faqat mamlakat ichidagi mijozlar bilan ishlaydigan boʻlimda til hal qiluvchi emas: C."),
          Q("Leyla Hanım’ın sokak hayvanları konusundaki temel görüşü nedir?",
            ["Bulundukları yerde sağlıklı biçimde yaşatılmalıdır.", "Hepsi barınaklara toplanıp sahiplendirilmelidir.", "Şehir dışındaki doğal alanlara taşınmalıdır."], 0,
            "«Hayvanı yaşadığı yerde, sağlıklı ve kontrollü biçimde yaşatmak»: A.",
            { h: "2-suhbat · Koʻcha hayvonlari", audio: A({ Gül: "f", Leyla: "f" }, [
              L("Gül", "Leyla Hanım, siz yıllardır belediye veterinerisiniz. Sokak hayvanları sorunu nasıl çözülür? Herkesi barınaklara mı toplamak gerekir?"),
              L("Leyla", "Bu en sık duyduğum öneri, ama işe yaramıyor. Barınakların kapasitesi sınırlı, hayvanlar orada çok kalabalık ve stres altında yaşıyor. Üstelik bir bölgeden hayvanları toplarsanız, kısa sürede başka hayvanlar o boş alanı dolduruyor."),
              L("Gül", "Peki sizce doğru yaklaşım ne?"),
              L("Leyla", "Hayvanı yaşadığı yerde, sağlıklı ve kontrollü biçimde yaşatmak. Mahalleli o hayvanları tanıyor, besliyor; hayvanlar da bölgelerini koruyor. Önemli olan, sayılarının artmasını ve hastalık yaymalarını engellemek."),
              L("Gül", "Yasa yapma yetkisi sizde olsaydı, ilk ne yapardınız?"),
              L("Leyla", "Üç şey: önce bütün sokak hayvanlarını kısırlaştırırdım, sonra hepsini düzenli olarak aşılatırdım ve son olarak her mahallede temiz su ve mama noktalarıyla onları bulundukları yerde yaşatırdım. Barınakları ise yalnızca hasta, yaralı ya da yaşlı hayvanlar için kullanırdım.")
            ]) }),
          Q("Leyla Hanım’ın yasa yapma yetkisi olsaydı atacağı ilk üç adım nedir?",
            ["Barınak kurmak, sahiplendirmek, kayıt tutmak", "Kısırlaştırmak, aşılatmak, yerinde yaşatmak", "Toplamak, şehir dışına taşımak, beslemek"], 1,
            "«Kısırlaştırırdım… aşılatırdım… bulundukları yerde yaşatırdım»: B."),
          Q("Cem Bey’e göre karbonat ve limonla diş beyazlatmak neden zararlıdır?",
            ["Etkisi çok yavaş olduğu için zaman kaybettirir.", "Mineyi aşındırır ve dişler daha çabuk lekelenir.", "Diş etlerinde geçici ama zararsız bir sızı yapar."], 1,
            "«Diş minesini aşındırır… dişler daha hızlı lekelenir»: B.",
            { h: "3-suhbat · Tishlarni oqartirish", audio: A({ Sunucu: "f", Cem: "m" }, [
              L("Sunucu", "Cem Bey, sosyal medyada evde karbonat ve limonla dişleri beyazlatma tarifleri çok yaygın. Bunlar işe yarıyor mu?"),
              L("Cem", "İlk birkaç gün dişler biraz daha parlak görünebilir, ama bu tam bir tuzak. Karbonat zımpara gibi davranıyor, limon ise asidik. İkisi birlikte diş minesini aşındırıyor. Mine incelince alttaki sarımsı tabaka daha çok görünüyor ve pürüzlü yüzey kahve, çay gibi içeceklerin rengini çok daha hızlı tutuyor."),
              L("Sunucu", "Yani sonuç tam tersi oluyor."),
              L("Cem", "Kesinlikle. Üstelik kaybedilen mine bir daha geri gelmiyor; dişlerde kalıcı bir hassasiyet başlayabiliyor."),
              L("Sunucu", "Peki beyazlatma nasıl yapılmalı?"),
              L("Cem", "Önce diş hekimi ağzı muayene etmeli; çürük ya da diş eti sorunu varsa önce onlar tedavi edilmeli. Beyazlatma da mutlaka hekimin kontrolünde, onun belirlediği ürünlerle ve dozlarla yapılmalı. İnternetten alınan, ne olduğu belirsiz ürünlerden ise uzak durulmalı.")
            ]) }),
          Q("Cem Bey’e göre diş beyazlatma nasıl yapılmalıdır?",
            ["Diş hekiminin kontrolünde ve onun ürünleriyle", "İnternetten alınan kitlerle evde, haftada bir", "Doğal yöntemlerle ama daha seyrek aralıklarla"], 0,
            "«Mutlaka hekimin kontrolünde, onun belirlediği ürünlerle»: A.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Elif Hoca": "f" }, [
          L("Elif Hoca", "Bugün hepimizin her gün yaptığı ama pek az düşündüğü bir davranışı, gülmeyi konuşacağız. Çoğumuz güldüğümüz şeyin bir şaka olduğunu sanırız. Oysa insanların gündelik konuşmalarını kaydeden araştırmacılar, kahkahaların yalnızca küçük bir bölümünün gerçekten komik bir sözden sonra geldiğini fark etmiştir. Gülmelerin çoğu, «Görüşürüz!» ya da «Ne yapıyorsun?» gibi sıradan cümlelerin ardından gelir."),
          L("Elif Hoca", "Bu da gülmenin her şeyden önce bir iletişim aracı olduğunu gösteriyor. Araştırmalara göre insanlar bir başkasıyla birlikteyken, yalnızken olduğundan kat kat daha fazla gülüyor. Yani kahkaha, «Seninle aynı taraftayım» demenin sözsüz bir yolu."),
          L("Elif Hoca", "Gülme, dilden çok daha eskidir. Şempanzeler ve başka bazı maymunlar, boğuşarak oyun oynarken kesik kesik nefes alıp verdikleri bir ses çıkarır. Bilim insanları bu sesi insan kahkahasının atası olarak görüyor; anlamı da şu: «Bu kavga gerçek değil, sadece oyun.»"),
          L("Elif Hoca", "Kahkahanın bulaşıcı olması da bu sosyal işlevle ilgili. Beynimiz başkasının gülme sesini duyduğunda, yüz kaslarımızı harekete geçiren bölgeler de hafifçe etkinleşir. Bu yüzden ne olduğunu bilmesek bile, gülen bir kalabalığın içinde ciddi durmak zordur."),
          L("Elif Hoca", "Peki gülmenin sağlığa etkisi? Bazı deneylerde, birlikte komedi izleyen katılımcıların acıya karşı dayanıklılığının arttığı görülmüş; bu etki, beynin salgıladığı doğal ağrı kesicilerle açıklanıyor. Ancak dikkatli olmak gerekir: gülmenin hastalıkları tedavi ettiğine dair iddiaların çoğu henüz güçlü kanıtlara dayanmıyor."),
          L("Elif Hoca", "Son olarak şunu da ekleyeyim: gülmek, kültürden kültüre değişen kurallara da bağlıdır. Neye, kiminle ve ne kadar yüksek sesle gülebileceğimizi bize içinde büyüdüğümüz toplum öğretir.")
        ]),
        qs: [
          Q("Araştırmacıların gündelik konuşmalarla ilgili bulgusu nedir?",
            ["Kahkahaların çoğu komik bir sözden sonra gelir.", "Kahkahaların çoğu sıradan cümlelerin ardından gelir.", "İnsanlar şaka duyduklarında genellikle gülmez."], 1,
            "«Gülmelerin çoğu… sıradan cümlelerin ardından gelir»: B."),
          Q("Konuşmacıya göre insanlar ne zaman çok daha fazla güler?",
            ["Başkalarıyla birlikteyken", "Yalnız film izlerken", "Yorgun olduklarında"], 0,
            "«Bir başkasıyla birlikteyken… kat kat daha fazla gülüyor»: A."),
          Q("Maymunların oyun sırasında çıkardığı ses neyi ifade eder?",
            ["Gerçek bir tehlikenin yaklaştığını", "Grubun liderine boyun eğildiğini", "Kavganın gerçek değil, oyun olduğunu"], 2,
            "«Bu kavga gerçek değil, sadece oyun»: C."),
          Q("Kahkahanın bulaşıcı olmasının nedeni olarak ne gösteriliyor?",
            ["Gülme sesinin yüz kaslarını yöneten bölgeleri uyarması", "Kalabalıkta farklı görünmekten utanma duygusu", "Kahkahanın kulağa hoş gelen tiz bir ses olması"], 0,
            "«Yüz kaslarımızı harekete geçiren bölgeler de hafifçe etkinleşir»: A."),
          Q("Konuşmacı gülmenin sağlığa etkisi hakkında ne söylüyor?",
            ["Gülmenin pek çok hastalığı tedavi ettiği kanıtlanmıştır.", "Acıya dayanıklılığı artırabilir, ama iddiaların çoğu kanıtsızdır.", "Gülmenin vücut üzerinde ölçülebilir hiçbir etkisi yoktur."], 1,
            "Ogʻriqqa chidamlilik ortadi, lekin davolash haqidagi daʼvolar isbotlanmagan: B."),
          Q("Konuşmacıya göre neye ve nasıl güldüğümüzü ne belirler?",
            ["Yalnızca kişinin doğuştan gelen mizacı", "Beynimizdeki ağrı kesici maddelerin miktarı", "İçinde büyüdüğümüz toplumun kuralları"], 2,
            "«Bize içinde büyüdüğümüz toplum öğretir»: C.")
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
        title: "Gülerek Düşündüren Bilge: Nasreddin Hoca",
        text: "Nasreddin Hoca, yüzyıllardır Anadolu’dan Balkanlar’a, Orta Asya’dan Orta Doğu’ya kadar geniş bir coğrafyada anlatılan fıkraların kahramanıdır. Onun on üçüncü yüzyılda Akşehir’de yaşadığı (1) ___; ancak bugün ona ait olduğu söylenen fıkraların hepsini gerçekten onun anlatıp anlatmadığı bilinmiyor.\n\nFıkralar genellikle kısa ve sade bir dille anlatılır. Hoca bazen bilge bir öğretmen, bazen de saf bir köylü gibi (2) ___; ama hikâyenin sonunda dinleyiciyi hep düşündüren bir ders vardır.\n\nÖrneğin bir düğüne eski elbiseleriyle gittiğinde kimse onunla ilgilenmez. Eve dönüp en güzel kürkünü giyer; yeniden geldiğinde başköşeye oturtulur. Hoca yemeği kürkünün yenine dökerek «Ye kürküm ye!» der. Bu fıkra, insanlara giyimlerine göre değer (3) ___ anlayışı eleştirir.\n\nFıkraların bu kadar uzun yaşamasının bir nedeni de mizahın, acı gerçekleri (4) ___ en etkili yollarından biri olmasıdır. Güçlülerle doğrudan tartışmak tehlikeli olduğunda, bir fıkra aynı eleştiriyi gülümseterek yapabilir.\n\nNasreddin Hoca fıkraları kuşaktan kuşağa, ağızdan ağıza aktarılırken her bölgede yerel ayrıntılarla (5) ___. Bu yüzden aynı fıkranın Türkiye’de, Özbekistan’da ve İran’da birbirinden biraz farklı biçimleri vardır.\n\nUNESCO, 1996-1997 yılını Uluslararası Nasreddin Hoca Yılı ilan etti. Bugün Akşehir’de her yıl düzenlenen şenlikler, Hoca’nın mirasını yaşatmaya (6) ___.",
        o: ["davranır", "yumuşatmanın", "kabul edilir", "devam ediyor", "veren", "zenginleşmiştir", "gizleyen", "unutulmuştur"],
        qs: [
          S("1. boşluk", 2, "«Akşehir’de yaşadığı kabul edilir; ancak…» — shunday deb hisoblanadi."),
          S("2. boşluk", 0, "«Saf bir köylü gibi davranır» — oʻzini sodda qishloqidek tutadi."),
          S("3. boşluk", 4, "«Giyimlerine göre değer veren anlayış» — kiyimiga qarab qadrlaydigan qarash."),
          S("4. boşluk", 1, "«Acı gerçekleri yumuşatmanın yollarından biri» — achchiq haqiqatni yumshatish. «Gizleyen» emas: keyingi gapda tanqid yashirilmaydi, kulgi bilan aytiladi."),
          S("5. boşluk", 5, "«Yerel ayrıntılarla zenginleşmiştir» — boyigan. «Unutulmuştur» keyingi gap bilan zid."),
          S("6. boşluk", 3, "«Mirasını yaşatmaya devam ediyor» — davom etyapti. Ortiqcha: «gizleyen», «unutulmuştur».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
        o: [
          "Altı yaşındaki kızım sahnede oyunculara katılmayı çok seviyor.",
          "Gençliğimin pop şarkılarını yeniden dinleyip dans etmek istiyorum.",
          "Bütçem kısıtlı; hafta sonu parkta müzik dinlemek istiyorum.",
          "Kostümlü, geçmiş yüzyıllarda geçen bir aile dramı izlemek istiyorum.",
          "Türkçe bilmeyen bir arkadaşımla diyalogsuz bir gösteri izleyeceğim.",
          "Yabancı orkestraların çaldığı senfonileri dinlemekten hoşlanırım.",
          "Yaz akşamı dalga sesleri eşliğinde caz dinlemek isterim.",
          "Doğa ve insan hakları üzerine gerçek hikâyeler izlemek istiyorum.",
          "Eski sinema salonlarına duyulan özlemi anlatan bir film arıyorum.",
          "Seyircinin önerileriyle anında kurulan komik sahneleri severim."
        ],
        qs: [
          S("Bu yıl otuzuncu kez düzenlenen festivalde Viyana, Prag ve Seul’den gelen orkestralar, on gün boyunca Beethoven’dan Çaykovski’ye uzanan bir programla dinleyicilerle buluşuyor.", 5, "Chet el orkestrlari, simfoniyalar: F."),
          S("Küçük bir kasabadaki tek sinema salonunun kapanmaması için mücadele eden yaşlı bir makinistin hikâyesi… Film, beyaz perdeye ve seyirciye yazılmış bir vefa mektubu gibi.", 8, "Eski kinozallarga sogʻinch: I."),
          S("Modern dans, ışık ve canlı perküsyonun birleştiği bu gösteride oyuncular tek kelime etmeden bir göç hikâyesi anlatıyor. Dil engeli olmadan herkes için.", 4, "Soʻzsiz tomosha, til shart emas: E."),
          S("Bozcaada’da her yaz düzenlenen festivalde çevre, göç ve insan hakları konulu belgeseller deniz kenarındaki açık hava sinemasında gösteriliyor.", 7, "Hujjatli filmlar — tabiat va inson huquqlari: H. G emas — dengiz boʻyida jazz emas, kino."),
          S("Devlet Tiyatroları’nın yeni oyunu, on yedinci yüzyıl İstanbul’unda üç kuşak bir ailenin yaşadıklarını görkemli kostüm ve dekorlarla sahneye taşıyor.", 3, "Kostyumli, oʻtmishdagi oila dramasi: D."),
          S("Doksanların unutulmaz pop şarkıları, ünlü DJ’lerin yeni düzenlemeleriyle bu cumartesi Harbiye’de! O yılların kıyafetleriyle gelenlere sürpriz hediye.", 1, "Yoshlikdagi pop qoʻshiqlar: B."),
          S("Çocuklar ve aileleri için hazırlanan bu oyunda küçük seyirciler sahneye davet ediliyor ve hikâyenin sonunu kendi seçimleriyle belirliyor. 4–10 yaş.", 0, "Bolalar sahnaga taklif qilinadi: A."),
          S("Yaz boyunca her pazar akşamüstü şehrin büyük parklarında farklı müzik grupları sahne alıyor. Giriş ücretsiz; piknik örtünüzü getirmeyi unutmayın.", 2, "Bepul, parkda musiqa: C. Ortiqcha: G (dengizda jazz) va J (improvizatsiya).")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
        title: "Karanlığı Kaybeden Geceler",
        o: ["Gökyüzünü Kaybeden Şehirler", "Gece Yolunu Şaşıran Kuşlar", "Biyolojik Saatimizin Bozulması", "Denizi Bulamayan Yavrular", "Boşa Harcanan Enerji ve Para", "Karanlığı Geri Kazanmanın Yolları", "Gece Çalışanların Hakları", "Yıldızlara Yolculuğun Tarihi"],
        qs: [
          S("Bugün dünya nüfusunun üçte birinden fazlası gece gökyüzünde Samanyolu’nu hiç göremiyor; Avrupa’da ve Kuzey Amerika’da bu oran çok daha yüksek. Sokak lambalarından, reklam panolarından ve binalardan yayılan ışık, yıldızların zayıf parıltısını bastırarak şehirlerin üzerinde turuncu bir kubbe oluşturuyor.", 0,
            "Osmonni yoʻqotgan shaharlar: A.", { h: "I. paragraf" }),
          S("İnsan vücudu milyonlarca yıl boyunca gündüz ile gecenin düzenli değişimine uyum sağladı. Karanlıkta salgılanan melatonin hormonu uykuyu düzenler. Geceleri sürekli yapay ışığa, özellikle de ekranların ve LED lambaların mavi ışığına maruz kalmak, bu hormonun salgılanmasını geciktirerek uyku bozukluklarına zemin hazırlayabiliyor.", 2,
            "Biologik soatimiz buziladi: C. G emas — tunda ishlovchilarning huquqlari haqida gap yoʻq.", { h: "II. paragraf" }),
          S("Deniz kaplumbağası yavruları yumurtadan çıktıklarında, denizin üzerindeki ufkun daha aydınlık olmasına bakarak suya doğru ilerler. Ancak sahildeki otellerin ve restoranların ışıkları onları ters yöne, karaya çekebiliyor. Bu nedenle bazı ülkelerde yumurtlama mevsiminde kıyı aydınlatmasına sınırlama getiriliyor.", 3,
            "Dengizni topa olmagan bolalar: D.", { h: "III. paragraf" }),
          S("Göç eden kuşların büyük bölümü geceleri uçar ve yönünü bulmak için yıldızlardan yararlanır. Işıklarla aydınlatılmış gökdelenler, sisli gecelerde bu kuşları şaşırtarak binaların çevresinde saatlerce dönmelerine ya da camlara çarpmalarına neden oluyor. Bazı şehirler göç dönemlerinde yüksek binaların ışıklarını kapatmaya başladı.", 1,
            "Tunda yoʻlini adashtirgan qushlar: B.", { h: "IV. paragraf" }),
          S("Uzmanlara göre dış mekân aydınlatmasının önemli bir bölümü gökyüzüne ya da hiç gerekmeyen yerlere yayılarak boşa gidiyor. Bu da her yıl milyarlarca liralık elektriğin ve buna bağlı büyük miktarda karbon salımının hiçbir işe yaramadan harcanması anlamına geliyor.", 4,
            "Behuda sarflangan energiya va pul: E.", { h: "V. paragraf" }),
          S("İşin iyi yanı, ışık kirliliğinin geri döndürülebilir olması. Işığı yalnızca aşağıya yönlendiren armatürler, sıcak renkli lambalar ve hareket sensörleri kullanmak, gereksiz aydınlatmayı gece yarısından sonra kapatmak, karanlığı geri kazanmak için atılabilecek basit ama etkili adımlar.", 5,
            "Qorongʻilikni qaytarish yoʻllari: F. Ortiqcha: G va H.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "C1", o: DYV,
        d: "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
        title: "Mavi Gezegenin Susuzluğu",
        text: "Dünyanın yüzeyinin yaklaşık dörtte üçü suyla kaplı olduğu için çoğumuz suyun tükenmez bir kaynak olduğunu düşünürüz. Oysa yeryüzündeki suyun yalnızca yüzde 2,5 kadarı tatlı sudur ve bunun da büyük bölümü buzullarda ya da yer altında, kolayca ulaşılamayacak derinliklerde bulunur. Nüfus artışı, hızlı kentleşme ve iklim değişikliği bir araya geldiğinde, bu sınırlı kaynak üzerindeki baskı her geçen yıl artıyor.\n\nSu kıtlığı yalnızca musluktan su akmaması demek değildir. Suya güvenli biçimde erişemeyen bir toplumda gıda üretimi düşer, salgın hastalıklar yayılır, kız çocukları okula gitmek yerine kilometrelerce yürüyerek su taşır. Bu nedenle uzmanlar su krizini çevresel bir sorundan çok, eğitimi, sağlığı ve ekonomiyi birlikte etkileyen bir kalkınma sorunu olarak tanımlıyor.\n\nTatlı suyun yaklaşık yüzde yetmişi tarımda kullanılıyor ve geleneksel salma sulama, bu suyun önemli bir kısmının buharlaşarak ya da toprağa sızarak kaybolmasına yol açıyor. Bitkinin köküne damla damla su veren sistemler ve toprağın nemini ölçen sensörler, aynı ürünü çok daha az suyla yetiştirmeyi mümkün kılıyor. Ancak bu teknolojilerin ilk kurulum maliyeti, küçük çiftçiler için hâlâ önemli bir engel.\n\nDeniz suyunu içme suyuna dönüştüren arıtma tesisleri özellikle Körfez ülkelerinde yaygınlaştı. Bu tesislerin en büyük sorunları çok fazla enerji tüketmeleri ve geriye kalan yoğun tuzlu suyun denize geri verilmesidir; bu tuzlu atık, kıyıdaki deniz canlıları için tehlike oluşturabiliyor. Araştırmacılar, tesisleri güneş ve rüzgâr enerjisiyle çalıştırarak hem maliyeti hem de çevresel etkiyi azaltmanın yollarını arıyor.\n\nŞehirlerde ise kayıp çoğu zaman görünmez. Bazı büyük kentlerde şebekeye verilen suyun dörtte biri, eskimiş borulardaki sızıntılar yüzünden tüketiciye ulaşmadan kayboluyor. Akıllı sayaçlar ve sızıntıyı anında haber veren sensörler bu kaybı azaltabilir; fakat altyapı yenilenmeden yalnızca bireylere «suyu tasarruflu kullanın» çağrısı yapmak, sorunun yalnızca küçük bir kısmını çözer.\n\nSu, sınır tanımaz. Dünyada iki ya da daha fazla ülkenin paylaştığı yüzlerce nehir havzası bulunuyor. Bir ülkenin nehrin yukarısında kurduğu barajlar, aşağıdaki ülkelerin tarımını ve içme suyunu doğrudan etkileyebiliyor. Bu nedenle su yönetimi, yirmi birinci yüzyılda diplomasinin en hassas başlıklarından biri hâline geldi ve paylaşılan kaynakların adil kullanımı için ortak anlaşmalar giderek daha fazla önem kazanıyor.",
        qs: [
          Q("Yazara göre su kıtlığı neden bir kalkınma sorunu olarak görülmektedir?",
            ["Yalnızca gelişmiş ülkeleri etkilediği için", "Eğitimi, sağlığı ve ekonomiyi birlikte etkilediği için", "Tarım ürünlerinin fiyatlarını düşürdüğü için", "Musluk suyunun kalitesini bozduğu için"], 1,
            "«Eğitimi, sağlığı ve ekonomiyi birlikte etkileyen bir kalkınma sorunu»: B."),
          Q("Metne göre damla sulama sistemlerinin yaygınlaşmasının önündeki engel nedir?",
            ["Bitkilerin bu sistemlere uyum sağlayamaması", "Sistemlerin ürün verimini düşürmesi", "Kurulum maliyetinin küçük çiftçiler için yüksek olması", "Toprağın nemini ölçmenin imkânsız olması"], 2,
            "«İlk kurulum maliyeti, küçük çiftçiler için hâlâ önemli bir engel»: C."),
          Q("Deniz suyu arıtma tesisleriyle ilgili metinde vurgulanan çevresel sorun nedir?",
            ["Geriye kalan tuzlu atığın kıyı canlılarına zarar vermesi", "Tesislerin içme suyunun tadını bozması", "Tesislerin yalnızca kış aylarında çalışabilmesi", "Arıtılan suyun tarımda kullanılamaması"], 0,
            "«Tuzlu atık, kıyıdaki deniz canlıları için tehlike oluşturabiliyor»: A."),
          Q("Yazar, bireylere yapılan tasarruf çağrıları hakkında ne düşünmektedir?",
            ["Su sorununu tek başına çözebilecek en etkili yoldur.", "Altyapı yenilenmeden sorunun küçük bir kısmını çözer.", "Şehirlerde hiçbir etkisi olmayan gereksiz bir çabadır.", "Yalnızca tarım bölgelerinde anlamlı sonuç verir."], 1,
            "«Altyapı yenilenmeden… sorunun yalnızca küçük bir kısmını çözer»: B."),
          S("Yeryüzündeki tatlı suyun büyük bölümü buzullarda ya da yer altında bulunur.", 0, "Doğru: muzliklarda yoki chuqur yer ostida."),
          S("Damla sulama sistemleri aynı ürün için daha fazla su gerektirir.", 1, "Yanlış: xuddi shu hosilni ancha kam suv bilan yetishtirish mumkin."),
          S("Körfez ülkeleri arıttıkları suyun tamamını başka ülkelere satmaktadır.", 2, "Verilmemiş: bu haqda maʼlumot yoʻq."),
          S("Bazı şehirlerde şebeke suyunun bir kısmı tüketiciye ulaşmadan kaybolmaktadır.", 0, "Doğru: baʼzi shaharlarda toʻrtdan biri."),
          S("Dünyada birden fazla ülkenin paylaştığı nehir havzası sayısı çok azdır.", 1, "Yanlış: yuzlab daryo havzasi bor.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
        title: "Çatalhöyük: Sokaksız Şehir",
        text: "A) Konya Ovası’ndaki Çatalhöyük, yaklaşık dokuz bin yıl önce binlerce insanın bir arada yaşadığı, dünyanın bilinen en eski ve en büyük yerleşimlerinden biridir. İlk kazılar 1960’larda başladı; 1990’lardan itibaren ise farklı ülkelerden yüzlerce araştırmacının katıldığı uzun soluklu bir proje, bu yerleşimin gündelik yaşamını bütün ayrıntılarıyla ortaya çıkardı. Çatalhöyük, 2012’de UNESCO Dünya Mirası Listesi’ne alındı.\n\nB) Çatalhöyük’ü benzerlerinden ayıran en çarpıcı özellik, yerleşimde sokak bulunmamasıdır. Kerpiçten yapılmış evler duvar duvara bitişik olarak inşa edilmişti ve insanlar evlerine kapıdan değil, damdaki bir açıklıktan tahta merdivenle iniyordu. Yani damlar, aynı zamanda yerleşimin yolları ve buluşma alanlarıydı.\n\nC) Evlerin içi de en az dışı kadar şaşırtıcıdır. Duvarlarda boğa başları, av sahneleri ve geometrik desenler içeren resimler bulunur; bazı evlerin tabanının altına ise ölüler gömülmüştür. Araştırmacılar, bir ailenin atalarını kendi ayaklarının altında tutmasını, geçmişle bugünü birbirine bağlayan güçlü bir inancın işareti olarak yorumluyor.\n\nD) Belki de en çok tartışılan konu toplumsal eşitliktir. Evlerin büyüklükleri ve içlerinden çıkan eşyalar birbirine çok benziyor; ne bir saray ne de belirgin biçimde zengin bir mahalle var. Kemikler üzerinde yapılan incelemeler, kadınların ve erkeklerin benzer besinlerle beslendiğini ve benzer işlerde çalıştığını gösteriyor. Bu bulgular, toplumlarda hiyerarşinin kaçınılmaz olduğu yönündeki yaygın görüşü sorgulatıyor.\n\nE) Ancak kalabalık bir arada yaşamanın bedeli de vardı. Yerleşimin son dönemlerine ait iskeletlerde bulaşıcı hastalıkların ve diş çürüklerinin arttığı görülüyor. Çevredeki ormanların yakacak için tüketilmesi, insanları odun aramak için giderek daha uzağa gitmeye zorlamış olabilir. Bilim insanlarına göre Çatalhöyük, şehir hayatının bugün de karşılaştığımız sorunlarının ilk örneklerini barındırıyor.",
        qs: [
          Q("Metne göre Çatalhöyük’te insanlar evlerine nasıl giriyordu?",
            ["Sokaklara açılan ahşap kapılardan", "Damdaki bir açıklıktan merdivenle", "Evlerin altındaki dar tünellerden", "Ortak avludan geçen yollardan"], 1,
            "«Damdaki bir açıklıktan tahta merdivenle iniyordu»: B."),
          Q("Ölülerin evlerin tabanı altına gömülmesi nasıl yorumlanmaktadır?",
            ["Mezarlık için yer bulunamamasının sonucu olarak", "Hastalıkların yayılmasını önleme çabası olarak", "Geçmişle bugünü bağlayan bir inancın işareti olarak", "Yalnızca zengin ailelere tanınan bir ayrıcalık olarak"], 2,
            "«Geçmişle bugünü birbirine bağlayan güçlü bir inancın işareti»: C."),
          Q("D paragrafındaki bulgular hangi görüşü sorgulatmaktadır?",
            ["Hiyerarşinin her toplumda kaçınılmaz olduğu görüşünü", "Kadınların tarımda hiç çalışmadığı görüşünü", "Evlerin kerpiçten yapıldığı görüşünü", "Çatalhöyük’ün bir liman şehri olduğu görüşünü"], 0,
            "«Hiyerarşinin kaçınılmaz olduğu yönündeki yaygın görüşü sorgulatıyor»: A."),
          S("Kalabalık yaşamın sağlık üzerindeki olumsuz etkileri", 4, "E xatbosh: yuqumli kasalliklar va tish chirishi."),
          S("Yerleşimin kazı tarihi ve uluslararası tanınırlığı", 0, "A xatbosh: qazishmalar va UNESCO."),
          S("Evlerin birbirine bitişik yapısı ve damların işlevi", 1, "B xatbosh: tomlar yoʻl vazifasini bajargan. Ortiqcha: C va D.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Belediye Park ve Bahçeler Müdürlüğünden bir e-posta aldınız:\n\n«Sayın Mahalle Sakinimiz,\n\nYaz aylarında artan sıcaklığı azaltmak ve yayaların daha rahat yürüyebilmesi için mahallenizdeki cadde ve sokaklarda “Gölgeli Sokaklar” ağaçlandırma çalışması başlatıyoruz. Fidanların dikileceği yerler, ağaç türlerinin seçimi (kök yapısı ve alerji etkisi), sulama yöntemleri ve dikimden sonraki bakım konularında görüşlerinize ihtiyacımız var.\n\nÖnerilerinizi bizimle paylaşmanızı rica ederiz.\n\nPark ve Bahçeler Müdürlüğü»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "Qoʻshningiz va doʻstingiz Kerem’ga xat yozing: loyiha haqida nima his qilyapsiz va u nima qilishi kerak.",
        tr: "Aynı sokakta oturan arkadaşınız Kerem’e kısa bir e-posta yazınız. Çalışmayla ilgili duygularınızı belirtiniz ve bu süreçte neler yapması gerektiğini açıklayınız.",
        m: "Selam Kerem, belediyenin e-postasını gördün mü? Sokağımıza ağaç dikilecekmiş, buna çok sevindim! Yazın kaldırımda yürümek gerçekten çok zor oluyor. Bence dikim gününe birlikte gönüllü olarak katılalım. Ben de fidan taşımaya yardım ederim. Bir de senin polen alerjin vardı, değil mi? Hangi ağaçların sana dokunduğunu belediyeye mutlaka yazmalısın. Görüşürüz, kendine iyi bak!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|kerem"], ["His-tuygʻu", "sevin|mutlu|heyecan|endişe|harika"], ["Taklif", "bence|katılalım|yapmalısın|yazmalısın|gerek"], ["Savol", "değil mi|sence|sen de|mı\\?|mi\\?|gördün mü"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Park ve Bahçeler Müdürlüğüga rasmiy xat yozing: loyiha haqidagi fikringiz va nima qilish kerakligi (ekish joylari, daraxt turlari, sugʻorish va parvarish).",
        tr: "Park ve Bahçeler Müdürlüğüne resmî bir e-posta yazınız. Çalışmayla ilgili duygularınızı belirtiniz; dikim yerleri, ağaç türleri, sulama ve bakım konusunda neler yapılması gerektiğini açıklayınız.",
        m: "Sayın Park ve Bahçeler Müdürlüğü,\n\n“Gölgeli Sokaklar” çalışmasını öğrendiğimde çok sevindim. Geçen yaz sokağımızda hiç gölge olmadığı için yaşlılar ve çocuklar öğle saatlerinde dışarı çıkamıyordu; bu nedenle projenin çok yerinde olduğunu düşünüyorum. Böyle bir çalışmaya mahalle sakinlerinin de katılması çok değerli olacaktır.\n\nÖncelikle fidanların kaldırımların genişliği dikkate alınarak dikilmesini öneriyorum. Otobüs duraklarının ve okul yollarının çevresine öncelik verilirse, gölge en çok ihtiyaç duyulan yerlerde oluşur. Dar sokaklarda kökleri yüzeye yakın ağaçlar kaldırımları kırabilir; bu yüzden derin köklü türler seçilmelidir. Ayrıca baharda çok polen yayan ağaçlardan kaçınılmasını rica ediyorum, çünkü mahallemizde alerjisi olan pek çok çocuk var.\n\nSulama konusunda ise damla sulama sistemi kurulmasını ve çatılardan toplanan yağmur suyunun kullanılmasını öneriyorum. Dikimden sonra da her sokakta fidanların bakımını üstlenecek gönüllü komşular belirlenebilir.\n\nİlginiz için teşekkür eder, çalışmalarınızda başarılar dilerim.\n\nSaygılarımla,\nZeynep Arslan",
        need: [["Rasmiy murojaat", "sayın|değerli|müdürlüğü"], ["Fikr", "sevin|memnun|yerinde|önemli|düşünüyorum"], ["Ekish joylari", "kaldırım|sokak|cadde|dikil|nokta"], ["Turlar va allergiya", "kök|polen|alerji|tür"], ["Sugʻorish va parvarish", "sulama|yağmur|bakım|gönüllü"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar|başarılar dilerim"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Forumga post yozing: masofaviy shifokor koʻrigining (tele-sogʻliq) qulayligi, narxi, sifati va tenglik jihatidan afzalliklari va kamchiliklari.",
        tr: "Sağlık konulu bir çevrim içi forumda tartışmaya katılıyorsunuz. Salgından sonra doktorla görüntülü görüşme yoluyla yapılan “uzaktan muayene” (tele-sağlık) hizmetleri hızla yaygınlaştı. Bu hizmetlerin erişim, maliyet, muayene kalitesi ve eşitlik açısından avantajlarını ve dezavantajlarını tartışan bir post (blog yazısı) yazınız.",
        m: "Ekranın öbür ucundaki doktor\n\nMerhaba arkadaşlar! Geçen kış yüksek ateşle evde yatarken ilk kez görüntülü muayene oldum. Açıkçası başta biraz şüpheliydim, ama bu deneyimi sizinle paylaşmak istiyorum.\n\nBence uzaktan muayenenin en büyük avantajı erişim kolaylığı. Köyde yaşayan biri, bir uzmana ulaşmak için saatlerce yol gitmek zorunda kalmıyor. Ayrıca yol masrafı ve iş kaybı olmadığı için hasta açısından maliyet de düşüyor. Bekleme salonunda saatlerce oturup başka hastalardan mikrop kapma riski de ortadan kalkıyor. Örneğin benim doktorum ilaçlarımı birkaç dakika içinde reçeteye yazdı ve ben yataktan kalkmadan tedaviye başladım.\n\nÖte yandan bu hizmetin ciddi sınırları da var. Doktor hastanın kalbini dinleyemiyor, karnına dokunamıyor; bu yüzden bazı hastalıklar gözden kaçabilir. Bazen bağlantı kopuyor ve görüşme yarıda kalıyor. Bunun yanında herkesin hızlı internete, akıllı telefona ya da bu teknolojiyi kullanacak bilgiye sahip olmadığını unutmamalıyız. Özellikle yaşlılar ve dar gelirli aileler bu yeni sistemde geride kalabilir.\n\nSonuç olarak uzaktan muayene, yüz yüze muayenenin yerini almamalı, onu tamamlamalı. Kontrol görüşmeleri ve basit şikâyetler için ideal; ancak ciddi belirtilerde mutlaka hastaneye gidilmeli. Devlet de internet erişimi olmayanlara yerel sağlık ocaklarında destek sağlamalı. Siz hiç uzaktan muayene oldunuz mu? Deneyimlerinizi merak ediyorum!",
        need: [["Mavzu", "muayene|sağlık|doktor|tele|uzaktan"], ["Afzalliklar", "avantaj|kolaylık|erişim|maliyet|ucuz"], ["Kamchiliklar", "öte yandan|ancak|dezavantaj|sınır|geride"], ["Dalil va misol", "örneğin|mesela|deneyim|çünkü"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
        qs: [
          { q: "Yaşadığınız sokakta ağaç ve yeşil alan var mı?", kw: "ağaç|park|yeşil|bahçe|sokak|gölge|çiçek|yok|var|keşke",
            m: "Maalesef sokağımızda çok az ağaç var; çoğu yer beton ve otopark. Ama evimize beş dakika uzaklıkta küçük bir park var. Akşamları orada yürüyüş yapmayı ve çocukları izlemeyi seviyorum." },
          { q: "Hiç bir festivale ya da açık hava konserine katıldınız mı?", kw: "festival|konser|açık hava|müzik|arkadaş|kalabalık|katıldım|hiç|bir kez|yaz",
            m: "Evet, geçen yaz arkadaşlarımla sahilde düzenlenen bir müzik festivaline gittik. Çok kalabalıktı ama gece yıldızların altında canlı müzik dinlemek gerçekten unutulmaz bir deneyimdi." },
          { q: "Çocukken hangi oyunları oynamayı severdiniz?", kw: "oyun|saklambaç|top|ip|arkadaş|sokak|bilgisayar|çocuk|severdim|oynardık",
            m: "Çocukken mahalledeki arkadaşlarımla akşama kadar sokakta saklambaç ve futbol oynardık. Annem pencereden seslenmeden eve dönmezdik. Bugünün çocukları bu oyunları pek bilmiyor bence." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["agaclisokak", "betonsokak"], lv: "B1",
        d: "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|ağaç|gölge|sokak|beton|sıcak|yaz|yürü|insan|serin|birinci|ikinci|farklı|oysa",
            m: "Birinci resimde iki yanı ağaçlarla dolu, gölgeli bir sokak görüyorum. İnsanlar rahatça yürüyor, bir bankta oturup sohbet eden yaşlılar var. İkinci resimde ise ağacı olmayan, her yeri beton ve asfalt olan bir cadde var. Güneş çok yakıcı görünüyor ve insanlar sıcaktan kaçmak için hızlı hızlı yürüyor. Birinci sokak serin ve yaşanabilir, ikincisi ise yaz aylarında oldukça bunaltıcı." },
          { q: "Siz hangi sokakta yaşamayı tercih ederdiniz? Neden?", kw: "tercih|ağaç|gölge|serin|sessiz|sağlık|çünkü|bence|yaşamak|huzur",
            m: "Tabii ki ağaçlı sokakta yaşamayı tercih ederdim. Çünkü ağaçlar yazın serinlik sağlıyor, havayı temizliyor ve sokak gürültüsünü azaltıyor. Ayrıca yeşil bir çevre insana huzur veriyor." },
          { q: "Sizce şehirleri daha yeşil yapmak için neler yapılabilir?", kw: "ağaç|park|çatı|bahçe|belediye|fidan|gönüllü|bence|yeşil|dikmek",
            m: "Bence belediyeler her yeni yolda ağaç dikmeyi zorunlu hâle getirmeli. Binaların çatılarında bahçeler kurulabilir. Ayrıca mahalle sakinleri gönüllü olarak fidan dikip bakımını üstlenebilir." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["barinak"], lv: "B2",
        d: "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce insanlar neden barınaktan hayvan sahiplenmeli?", "Siz bir evcil hayvan beslemek ister misiniz? Neden?", "Belediyeler sokak hayvanları için neler yapabilir?"],
            kw: "barınak|köpek|kedi|sahiplen|hayvan|aile|sorumluluk|aşı|mama|belediye|kısırlaştır|sevgi|bakım",
            m: "Resimde bir hayvan barınağında küçük bir köpeği sahiplenen bir aile görüyorum. Çocuk köpeği kucaklamış, çok mutlu görünüyor; anne ve baba da görevliyle konuşarak bazı belgeleri dolduruyor.\n\nBence insanlar hayvan satın almak yerine barınaktan sahiplenmeli. Barınaklarda sevgiye ve bir yuvaya ihtiyacı olan binlerce hayvan var. Bir hayvanı sahiplendiğimizde hem onun hayatını kurtarıyoruz hem de hayvan ticaretini azaltıyoruz. Ayrıca barınaktaki hayvanların çoğu zaten aşılı ve sağlık kontrolünden geçmiş oluyor.\n\nAçıkçası ben de bir kedi beslemek isterdim, çünkü kediler sakin ve sevgi dolu hayvanlar. Ancak şu anda küçük bir evde yaşıyorum ve gün boyu işteyim. Bir hayvanın bakımı ciddi bir sorumluluk; ona yeterince zaman ayıramayacaksam sahiplenmemem daha doğru olur.\n\nBelediyeler ise sokak hayvanlarını düzenli olarak aşılatmalı ve kısırlaştırmalı. Mahallelerde temiz su ve mama noktaları kurulabilir. Okullarda da çocuklara hayvan sevgisi ve sorumluluk bilinci kazandıran projeler düzenlenebilir." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
        qs: [
          { q: "«Okullarda üniforma zorunlu olmalı mı?»",
            pro: ["Üniforma öğrenciler arasındaki ekonomik farkları görünmez kılar.", "Sabahları kıyafet seçme derdini ortadan kaldırır.", "Okula aidiyet duygusunu ve disiplini güçlendirir."],
            con: ["Öğrencilerin kendini ifade etme özgürlüğünü kısıtlar.", "Üniformalar aileler için ek bir masraf olabilir.", "Kıyafet, öğrenmenin kalitesini belirleyen bir etken değildir."],
            kw: "üniforma|okul|öğrenci|kıyafet|eşitlik|özgürlük|masraf|disiplin|aidiyet|ifade|bence|öte yandan|ancak|sonuç olarak",
            m: "Okullarda üniforma uygulaması, eğitimle ilgili en çok tartışılan konulardan biri. Üniformayı savunanlara göre en önemli avantaj eşitlik. Herkes aynı kıyafeti giydiğinde, pahalı markalar ve ekonomik farklar okul ortamında görünmez oluyor; böylece öğrenciler birbirini giydiğiyle değil, kişiliğiyle değerlendiriyor. Ayrıca sabahları ne giyeceğini düşünme derdi ortadan kalkıyor ve üniforma, okula aidiyet duygusunu güçlendiriyor.\n\nÖte yandan karşı görüştekilerin de güçlü gerekçeleri var. Özellikle ergenlik çağındaki gençler için kıyafet, kimliklerini ve zevklerini ifade etmenin bir yolu. Üniforma bu özgürlüğü kısıtlayabilir. Ayrıca kaliteli üniformalar pahalı olabilir ve her yıl yenilenmesi gerektiğinde dar gelirli aileler için ek bir yük hâline gelir. Üstelik bir öğrencinin ne giydiği, ne kadar iyi öğrendiğini belirlemiyor.\n\nBence en makul çözüm, katı bir üniforma yerine basit bir kıyafet kuralı. Örneğin belirli renklerde, sade ve rahat kıyafetler serbest olabilir; okul logolu bir tişört ise yalnızca törenlerde ve gezilerde giyilebilir. Böylece hem eşitlik hem de öğrencilerin kendini ifade etme hakkı korunmuş olur. Sonuç olarak önemli olan kıyafetin kendisi değil, okulun öğrencilere saygı ve eşitlik ortamı sunabilmesidir." }
        ]
      }
    ]
  }
};
