// 5. Bilet — «Eğitim ve öğrenme» (2026-12-08). Our own ticket on the frame of b1–b4; tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b5", tr: "5. Bilet", uz: "5-bilet · Taʼlim",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savollarni tinglang (har biri ikki marta). Har bir savolga mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Dersler bu dönem çok zor geçti.", "Hocamız çok anlayışlı ve sabırlıdır.", "Pazartesi ve çarşamba sabahları."], 2,
            "Savol: «Dersler bu dönem hangi günler yapılıyor?» (bu semestr darslar qaysi kunlari?) — kunlar aytilgan javob: C.", { audio: ask("Ayşe", "f", "Dersler bu dönem hangi günler yapılıyor?") }),
          Q(Q1, ["Kurs ücreti bütçemi aşıyordu.", "Kursa yarın yazılacağım.", "Kurs merkezi şehrin tam ortasında."], 0,
            "Savol: «Neden kursa yazılmaktan vazgeçtin?» (nega kursga yozilishdan voz kechding?) — sabab: kurs narxi byudjetdan oshib ketgan: A.", { audio: ask("Can", "m", "Neden kursa yazılmaktan vazgeçtin?") }),
          Q(Q1, ["Danışmanım çok yardımcı oldu.", "Ayın sonuna kadar vaktim var.", "Tezimin konusu yapay zekâ."], 1,
            "Savol: «Tezini ne zaman teslim etmen gerekiyor?» (dissertatsiyani qachon topshirishing kerak?) — muddat: oy oxirigacha: B.", { audio: ask("Oya", "f", "Tezini ne zaman teslim etmen gerekiyor?") }),
          Q(Q1, ["Kitapları okulun kütüphanesinden ödünç aldım.", "Kitaplar biraz pahalıydı ama hepsini aldım.", "Her gece yatmadan önce iki saat okudum."], 2,
            "Savol: «Bu kadar kitabı bir haftada nasıl bitirdin?» (shuncha kitobni bir haftada qanday tugatding?) — usul: har kecha ikki soat oʻqiganman: C. A kitob qayerdan olinganini aytadi.", { audio: ask("Cem", "m", "Bu kadar kitabı bir haftada nasıl bitirdin?") }),
          Q(Q1, ["Sınıfın en yüksek notunu ben aldım.", "Öğretmenim yarın izinli, ders yapılmayacak.", "Teşekkür ederim, ben de seni tebrik ederim."], 0,
            "Savol: «Öğretmenin seni neden tebrik etti?» (oʻqituvching seni nega tabrikladi?) — sabab: sinfda eng yuqori bahoni olganman: A.", { audio: ask("Ece", "f", "Öğretmenin seni neden tebrik etti?") }),
          Q(Q1, ["Derslere her gün internetten bağlanıp katılıyorum.", "Başta zorlandım ama artık evden çalışmak hoşuma gidiyor.", "Bilgisayarım yeni değil ama hızlı çalışıyor."], 1,
            "Savol: «Çevrim içi derslere alışabildin mi?» (onlayn darslarga koʻnika oldingmi?) — B: avval qiynaldim, endi yoqyapti. A savolni takrorlaydi, javob emas.", { audio: ask("Tolga", "m", "Çevrim içi derslere alışabildin mi?") }),
          Q(Q1, ["Yeni dil kursu yarın başlıyor.", "O dili on yaşında, okulda öğrenmeye başladım.", "Başta zorlandım ama zamanla dilim çözüldü."], 2,
            "Savol: «Yeni bir dil öğrenmek senin için zor oldu mu?» (yangi til oʻrganish senga qiyin boʻldimi?) — «dilim çözüldü» — tilim chiqdi, gapira boshladim: C.", { audio: ask("Gül", "f", "Yeni bir dil öğrenmek senin için zor oldu mu?") }),
          Q(Q1, ["Burs başvuruları dün akşam saat beşte sona erdi.", "Bir yıl boyunca gece gündüz demeden çalıştım.", "Bu bursla gelecek yıl yurt dışına gideceğim."], 1,
            "Savol: «Bu bursu kazanmak için ne kadar çalıştın?» (bu grantni yutish uchun qancha ishlading?) — «gece gündüz demeden» — kechayu kunduz: B.", { audio: ask("Kaan", "m", "Bu bursu kazanmak için ne kadar çalıştın?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B1", o: DY,
        d: "Radiodagi «umr boʻyi oʻrganish» haqidagi eshittirishni tinglang. Har bir gap eshitganingizga koʻra toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Sunucu: "f" }, [
          L("Sunucu", "Değerli dinleyiciler, bugünkü programımızda ömür boyu öğrenme kavramını konuşacağız."),
          L("Sunucu", "Eskiden insanlar okulda öğrendikleriyle bütün meslek hayatlarını geçirebiliyordu; bugün ise bilgi çok hızlı eskiyor."),
          L("Sunucu", "Yapılan bir araştırmaya göre çalışanların yarısından fazlası, son beş yılda işinde yeni bir beceri öğrenmek zorunda kalmış."),
          L("Sunucu", "Ömür boyu öğrenme yalnızca diploma almak demek değildir; bir müzik aleti çalmayı ya da yeni bir yemek tarifini öğrenmek de bu sürecin bir parçasıdır."),
          L("Sunucu", "Uzmanlar, yetişkinlerin en iyi kısa ve düzenli çalışmalarla öğrendiğini söylüyor. Günde yirmi dakikalık çalışma, haftada bir kez yapılan üç saatlik çalışmadan daha verimli olabiliyor."),
          L("Sunucu", "Belediyemizin halk eğitim merkezinde bu yıl kırktan fazla ücretsiz kurs açıldı."),
          L("Sunucu", "Kurslara on sekiz yaşını doldurmuş herkes katılabiliyor; üst yaş sınırı yok. Geçen yılın en yaşlı katılımcısı, bilgisayar kursunu başarıyla tamamlayan yetmiş sekiz yaşında emekli bir öğretmendi."),
          L("Sunucu", "Kayıtlar merkezin internet sitesinden yapılıyor; internet kullanamayanlar ise merkeze gelerek de kayıt olabilir."),
          L("Sunucu", "Unutmayın, öğrenmenin yaşı yoktur. Bir sonraki programda görüşmek üzere!")
        ]),
        qs: [
          S("Konuşmacıya göre günümüzde okulda öğrenilen bilgiler bütün meslek hayatı için yeterlidir.", 1, "Yanlış: «eskiden» shunday edi, «bugün ise bilgi çok hızlı eskiyor» — bilim tez eskiradi."),
          S("Araştırmaya göre çalışanların yarısından fazlası son beş yılda yeni bir beceri öğrenmiştir.", 0, "Doğru: «çalışanların yarısından fazlası, son beş yılda … yeni bir beceri öğrenmek zorunda kalmış»."),
          S("Konuşmacı, müzik aleti çalmak gibi hobileri ömür boyu öğrenmenin dışında tutmaktadır.", 1, "Yanlış: musiqa asbobi chalish ham «bu sürecin bir parçasıdır» — shu jarayonning bir qismi."),
          S("Uzmanlara göre kısa ve düzenli çalışmalar, uzun ve seyrek çalışmalardan daha verimli olabilir.", 0, "Doğru: kuniga 20 daqiqa haftada bir marta 3 soatdan samaraliroq boʻlishi mumkin."),
          S("Halk eğitim merkezinde bu yıl açılan ücretsiz kursların sayısı kırkı geçmiştir.", 0, "Doğru: «kırktan fazla ücretsiz kurs açıldı»."),
          S("Kurslara kayıtlar yalnızca internet üzerinden yapılmaktadır.", 1, "Yanlış: internetdan foydalana olmaydiganlar markazga kelib ham yozilishi mumkin.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Toʻrt kishining oʻrganish tajribasi haqidagi hikoyasini tinglang. Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkita sarlavha ortiqcha.",
        o: ["Hatalardan öğrenmenin değeri", "Teknolojinin öğrenmeye getirdiği dikkat sorunu", "Akranlarla birlikte öğrenmenin gücü", "Öğretmenin rol model olması", "Ezberci eğitimin sınırları", "Uzaktan eğitimin maliyet avantajı"],
        audio: A({ Selma: "f", Burak: "m", Leyla: "f", Emre: "m" }, [
          L("Selma", "Üniversitede en zor dersim istatistikti. Hocanın anlattıklarını derste anlamıyordum, ama sınavdan önce dört arkadaşla bir çalışma grubu kurduk. Her birimiz bir konuyu üstlenip diğerlerine anlattı. Bir konuyu başkasına anlatmaya çalışırken kendi eksiklerimi de fark ettim. Dönem sonunda hepimiz dersi geçtik; tek başıma çalışsaydım bunu başarabileceğimi sanmıyorum."),
          L("Burak", "Lisede tarih derslerinde yüzlerce tarihi ve ismi ezberlerdik. Sınavda iyi not alıyordum, ama birkaç hafta sonra hiçbirini hatırlamıyordum. Olayların nedenlerini, birbiriyle bağlantısını hiç tartışmadık. Bugün tarihi seviyorsam, bunu okul dışında okuduğum kitaplara borçluyum. Bence yalnızca hatırlamaya dayalı bir sistem, öğrenciyi düşünmekten alıkoyuyor."),
          L("Leyla", "Bir yazılım şirketinde stajyer olarak çalışırken yazdığım bir kod yüzünden sistem birkaç saat çöktü. Utancımdan yerin dibine girdim. Ama yöneticim beni azarlamak yerine hatanın nedenini birlikte bulmamızı istedi. O gün öğrendiğim şeyi hiçbir kitaptan öğrenemezdim. Artık bir hata yaptığımda onu saklamıyorum; ondan ne çıkarabileceğime bakıyorum."),
          L("Emre", "Ders çalışırken telefonumu hep yanımda tutardım. Bir bildirim geldiğinde bir saniye bakayım diyordum, sonra yarım saat geçiyordu. Bir gün çalışma süremi ölçtüm: üç saatlik çalışmanın ancak bir saati gerçekten verimliydi. Şimdi telefonu başka bir odada bırakıyorum. Teknoloji harika bir araç, ama dikkatimizi çalmasına izin vermemeliyiz.")
        ]),
        qs: [
          S("1. konuşmacı (Selma)", 2, "Selma toʻrt doʻsti bilan guruh boʻlib oʻqigan, mavzuni boshqalarga tushuntirib oʻz kamchiligini topgan: C — tengdoshlar bilan oʻrganish."),
          S("2. konuşmacı (Burak)", 4, "Burak sanalar va ismlarni yodlagan, lekin tez unutgan; sabablar muhokama qilinmagan: E — yodlashga asoslangan taʼlimning chegarasi."),
          S("3. konuşmacı (Leyla)", 0, "Leyla xato kod yozgan, rahbari esa xatoning sababini birga topishni soʻragan: A — xatolardan oʻrganish."),
          S("4. konuşmacı (Emre)", 1, "Emre telefon bildirishnomalari diqqatini bolgani, uch soatning faqat bir soati samarali boʻlganini aytadi: B. Ortiqcha: D va F.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Universitet kampusi boʻylab sayohatni tinglang. Krokida har bir joy qaysi harf bilan belgilanganini tanlang (A–H). Uchta harf ortiqcha.",
        map: {
          w: 370, h: 200,
          gate: { t: "Ana Giriş", x: 147, y: 182, w: 76, h: 16 },
          paths: [[185, 182, 185, 40], [40, 110, 330, 110]],
          named: [{ t: "Rektörlük", x: 140, y: 6, w: 90, h: 30, fs: 8 }],
          marks: [{ t: "Fıskiye", x: 185, y: 110, r: 13 }],
          boxes: [
            { l: "A", x: 20, y: 24, w: 90, h: 52 }, { l: "B", x: 20, y: 124, w: 90, h: 48 },
            { l: "C", x: 260, y: 24, w: 90, h: 52 }, { l: "D", x: 260, y: 124, w: 90, h: 48 },
            { l: "E", x: 118, y: 52, w: 50, h: 40 }, { l: "F", x: 202, y: 52, w: 50, h: 40 },
            { l: "G", x: 118, y: 128, w: 50, h: 40 }, { l: "H", x: 202, y: 128, w: 50, h: 40 }
          ],
          img: { src: "img/mock/b5-kroki.jpg", w: 1000, h: 562, alt: "Kroki: Ana Giriş, Ana Yol, Kampüs Yolu, Fıskiye, Rektörlük; A–H harfli binalar" }
        },
        audio: A({ Rehber: "f" }, [
          L("Rehber", "Kampüsümüze hoş geldiniz! Şu anda ana girişteyiz. Karşınızda, yolun sonunda gördüğünüz bina rektörlük; kampüsün tam ortasında da bir fıskiye var."),
          L("Rehber", "Ana girişten girer girmez sağınızdaki küçük bina kafeterya. Derse yetişmeye çalışırken kahvenizi buradan alabilirsiniz."),
          L("Rehber", "Fıskiyeye doğru yürürken solunuzda, fıskiyeye varmadan önceki küçük bina ise kütüphanemiz. Sınav dönemlerinde gece yarısına kadar açık."),
          L("Rehber", "Fıskiyeye geldiğinizde sola dönüp yolun sonuna kadar yürürseniz, yolun sağ tarafında spor salonunu görürsünüz."),
          L("Rehber", "Fıskiyeden sağa dönüp yolun sonuna kadar giderseniz, yolun sağında kalan büyük bina yemekhanemiz. Öğle yemeği on ikiden ikiye kadar veriliyor."),
          L("Rehber", "Son olarak, fıskiyeyi geçip rektörlüğe doğru ilerlerken hemen sağınızdaki küçük bina bilgisayar laboratuvarı. Öğrenci kartınızla girebilirsiniz.")
        ]),
        qs: [
          S("Kütüphane", 6, "«Fıskiyeye doğru yürürken solunuzda, fıskiyeye varmadan önceki küçük bina» — kirishdan shimolga yurganda chapda, favvoradan oldin: G."),
          S("Spor salonu", 0, "Favvoradan chapga (gʻarbga) burilib yoʻl oxirigacha — yoʻlning oʻng tomoni (shimol): A."),
          S("Yemekhane", 3, "Favvoradan oʻngga (sharqqa) burilib yoʻl oxirigacha — yoʻlning oʻng tomonidagi katta bino (janub): D."),
          S("Bilgisayar laboratuvarı", 5, "Favvorani oʻtib rektoratga qarab yurganda darhol oʻngdagi kichik bino: F."),
          S("Kafeterya", 7, "«Ana girişten girer girmez sağınızdaki küçük bina» — kirgan zahoti oʻngda: H. Ortiqcha: B, C, E.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Uchta suhbatni tinglang (har biri ikki marta). Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Oya Hanım’ın yüksek lisans için kendi ülkesindeki bir üniversiteyi seçmesinin temel nedeni nedir?",
            ["Yurt dışındaki üniversitelerin ücretleri çok yüksek olduğu için", "Araştırmasının verilerini yerinde toplaması gerektiği için", "Ailesinden uzakta yaşamak istemediği için"], 1,
            "Oya tadqiqot maʼlumotlarini qishloq maktablaridan oʻzi yigʻishi kerak: «yurt dışında olsaydım sahaya düzenli gidemezdim»: B.",
            { h: "1-suhbat · Grant suhbati", audio: A({ "Mehmet Bey": "m", Oya: "f" }, [
              L("Mehmet Bey", "Oya Hanım, başvurunuzda yüksek lisans için yurt dışını değil, kendi ülkenizdeki bir üniversiteyi seçtiğinizi yazmışsınız. Biraz açar mısınız?"),
              L("Oya", "Tabii. Araştırma konum, bölgemizdeki küçük köy okullarında dijital eğitim. Verileri bizzat bu okullardan toplamam gerekiyor; yurt dışında olsaydım sahaya düzenli gidemezdim."),
              L("Mehmet Bey", "Peki, burs kazanırsanız mezuniyetten sonra ne yapmayı planlıyorsunuz?"),
              L("Oya", "Açıkçası akademide kalmaktan çok uygulamaya dönük çalışmak istiyorum. Okullarla birlikte öğretmenlere yönelik bir eğitim programı hazırlamayı hedefliyorum."),
              L("Mehmet Bey", "Komitemiz, bursiyerlerden iki yıl boyunca her dönem bir ilerleme raporu bekliyor. Bu sizin için sorun olur mu?"),
              L("Oya", "Hiç olmaz, hatta düzenli geri bildirim almak işime yarar.")
            ]) }),
          Q("Oya Hanım’ın mezuniyet sonrası planı hakkında hangisi doğrudur?",
            ["Akademide kalıp üniversitede öğretim üyesi olmak istiyor.", "Kendi özel okulunu açıp orada müdür olmayı düşünüyor.", "Öğretmenler için uygulamaya dönük bir program hazırlamak istiyor."], 2,
            "«Akademide kalmaktan çok uygulamaya dönük… öğretmenlere yönelik bir eğitim programı hazırlamayı hedefliyorum»: C."),
          Q("Öğretmen veliyi asıl hangi konu için çağırmıştır?",
            ["Öğrencinin matematik notlarının düşmesi", "Öğrencinin davranışlarındaki değişiklik", "Öğrencinin okula sık sık geç kalması"], 1,
            "Oʻqituvchi baholar pasayganini aytadi, lekin «sizi asıl bunun için çağırmadım» — Deniz jim boʻlib qolgan, doʻstlaridan uzoqlashgan: B.",
            { h: "2-suhbat · Ota-ona yigʻilishi", audio: A({ Cem: "m", Ayşe: "f" }, [
              L("Cem", "Ayşe Hanım, Deniz’in matematik notları son dönemde biraz düştü, ama sizi asıl bunun için çağırmadım."),
              L("Ayşe", "Öyle mi? Ben de notlar yüzünden diye endişelenmiştim."),
              L("Cem", "Hayır. Deniz derste çok sessizleşti; eskiden en çok soru soran öğrencilerimden biriydi. Teneffüslerde de arkadaşlarıyla pek vakit geçirmiyor."),
              L("Ayşe", "Haklısınız, evde de daha içine kapanık. Geçen ay taşındık; belki eski mahallesini ve arkadaşlarını özlüyordur."),
              L("Cem", "Bu çok olası. Okulumuzun rehberlik öğretmeniyle bir görüşme ayarlayalım. Ayrıca Deniz’i bilim kulübüne davet edebilirim; orada ilgi alanı ortak öğrencilerle tanışır."),
              L("Ayşe", "Çok iyi olur. Ben de evde onunla daha çok konuşmaya çalışacağım.")
            ]) }),
          Q("Öğretmenin önerilerinden biri hangisidir?",
            ["Öğrenciyi okuldaki bir kulübe katılmaya teşvik etmek", "Öğrenciyi başka bir şubeye ve öğretmene aldırmak", "Öğrenciye her hafta özel matematik dersi aldırmak"], 0,
            "Oʻqituvchi psixolog bilan uchrashuv va «bilim kulübü»ga taklif qilishni taklif qiladi: A."),
          Q("Tolga Bey’e göre platformda kurs tamamlama oranının yüksek olmasının nedeni nedir?",
            ["Kursların tamamen ücretsiz ve sertifikalı olması", "Öğrencilerin küçük gruplarda mentorlarca takip edilmesi", "Videoların uzun, ayrıntılı ve eğlenceli olması"], 1,
            "«Öğrencileri küçük gruplara ayırıp her gruba bir mentor atayarak başardık»: B. Videolar esa qisqa (10 daqiqagacha).",
            { h: "3-suhbat · Onlayn taʼlim platformasi", audio: A({ Sunucu: "f", Tolga: "m" }, [
              L("Sunucu", "Tolga Bey, kurduğunuz çevrim içi eğitim platformu kısa sürede yüz bin kullanıcıya ulaştı. Sizce başarının sırrı ne?"),
              L("Tolga", "Videolarımızı kısa tutuyoruz; hiçbir ders on dakikayı geçmiyor. Ama asıl fark, her videonun sonunda öğrencinin hemen uygulayabileceği küçük bir görev olması."),
              L("Sunucu", "Eleştirmenler, çevrim içi kurslarda tamamlama oranının çok düşük olduğunu söylüyor. Sizin platformunuzda durum nasıl?"),
              L("Tolga", "Sektör ortalaması yüzde on civarında; bizde bu oran yüzde otuz beşe çıktı. Bunu, öğrencileri küçük gruplara ayırıp her gruba bir mentor atayarak başardık. İnsan, birinin onu takip ettiğini bilince yarı yolda bırakmıyor."),
              L("Sunucu", "Önümüzdeki dönem için planlarınız neler?"),
              L("Tolga", "Kırsal bölgelerde internet bağlantısı hâlâ zayıf. Bu yüzden derslerin indirilip çevrim dışı izlenebileceği bir sürüm hazırlıyoruz.")
            ]) }),
          Q("Platformun yeni sürümü hangi soruna çözüm getirmeyi amaçlamaktadır?",
            ["Videoların çok kısa ve yüzeysel kalması", "Mentor sayısının öğrenci sayısına yetmemesi", "Kırsal bölgelerdeki zayıf internet bağlantısı"], 2,
            "«Kırsal bölgelerde internet bağlantısı hâlâ zayıf… çevrim dışı izlenebileceği bir sürüm»: C.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Xotira va «unutish egri chizigʻi» haqidagi maʼruzani tinglang. Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Elif Hoca": "f" }, [
          L("Elif Hoca", "Bugünkü dersimizde belleğin işleyişine dair en eski ve en çok tekrarlanan deneylerden birini ele alacağız."),
          L("Elif Hoca", "On dokuzuncu yüzyılın sonunda Alman psikolog Hermann Ebbinghaus, anlamsız hecelerden oluşan listeleri ezberleyerek kendi belleğini sınadı. Anlamsız heceler seçmesinin nedeni, önceki bilgilerin ve çağrışımların sonuçları etkilemesini önlemekti."),
          L("Elif Hoca", "Ebbinghaus, öğrendiklerinin önemli bir kısmını ilk saatler içinde unuttuğunu, sonrasında ise unutmanın giderek yavaşladığını gördü. Bu bulgu bugün unutma eğrisi olarak bilinir: eğri başta keskin biçimde düşer, ardından yataylaşır."),
          L("Elif Hoca", "Ancak asıl önemli bulgu, bilginin her tekrar edilişinde eğrinin daha yavaş düşmesiydi. Başka bir deyişle, doğru zamanda yapılan her tekrar bir sonraki unutmayı geciktirir."),
          L("Elif Hoca", "Aralıklı tekrar adı verilen yöntem bu ilkeye dayanır: bilgi pekiştikçe tekrarlar arasındaki süre uzatılır; örneğin bir gün, üç gün, bir hafta, bir ay."),
          L("Elif Hoca", "Araştırmalar, aynı toplam süre harcandığında, sınavdan önceki geceye yığılan çalışmanın aralıklı çalışmaya göre çok daha hızlı unutulduğunu göstermektedir."),
          L("Elif Hoca", "Öğrencilerin yığarak çalışmayı yine de tercih etmesinin bir nedeni, bu yöntemin kısa vadede yarattığı akıcılık yanılsamasıdır: bilgi o an tanıdık geldiği için öğrenilmiş sanılır."),
          L("Elif Hoca", "Bir diğer etkili teknik ise kendini sınamadır. Notları yeniden okumak yerine bilgiyi hafızadan çağırmaya çalışmak, bellekteki izi güçlendirir."),
          L("Elif Hoca", "Elbette deneyin sınırlılıkları da vardır: tek bir denek, yani Ebbinghaus’un kendisi üzerinde yürütülmüştür ve anlamsız heceler gerçek hayattaki anlamlı bilgiden farklıdır. Yine de sonraki yüzyılda yapılan pek çok çalışma, genel eğilimin anlamlı malzemeler için de geçerli olduğunu doğrulamıştır."),
          L("Elif Hoca", "Bugün dil öğrenme uygulamalarının çoğu, kelimeleri tam da unutulmak üzereyken karşımıza çıkaran algoritmalarla bu ilkeyi kullanmaktadır.")
        ]),
        qs: [
          Q("Ebbinghaus’un deneyinde anlamsız heceler kullanmasının amacı nedir?",
            ["Deneyi daha kısa sürede ve daha az emekle tamamlamak", "Önceki bilgi ve çağrışımların sonucu etkilemesini önlemek", "Belleğin yabancı dil öğrenmedeki rolünü ölçebilmek"], 1,
            "«Anlamsız heceler seçmesinin nedeni, önceki bilgilerin ve çağrışımların sonuçları etkilemesini önlemekti»: B."),
          Q("Unutma eğrisine göre aşağıdakilerden hangisi doğrudur?",
            ["Unutma, öğrenmeden sonraki ilk saatlerde en hızlıdır.", "Unutma, zaman geçtikçe giderek hızlanır.", "Bilgi ilk günlerde hiç unutulmaz, sonra birden kaybolur."], 0,
            "Egri chiziq «başta keskin biçimde düşer, ardından yataylaşır» — unutish dastlabki soatlarda eng tez: A."),
          Q("Konuşmacıya göre tekrarın unutma üzerindeki etkisi nedir?",
            ["Tekrar sayısı arttıkça bilgi beklenenden daha hızlı unutulur.", "Tekrar yalnızca öğrenilen ilk gün yapıldığında etkili olur.", "Doğru zamanda yapılan her tekrar bir sonraki unutmayı geciktirir."], 2,
            "«Doğru zamanda yapılan her tekrar bir sonraki unutmayı geciktirir»: C."),
          Q("Öğrencilerin yığarak çalışmayı tercih etmesinin nedeni olarak ne gösterilmektedir?",
            ["Aralıklı çalışmanın toplamda daha fazla zaman gerektirmesi", "Bilginin o an tanıdık gelmesi yüzünden öğrenilmiş sanılması", "Sınav sorularının genellikle ezbere dayanması"], 1,
            "«Akıcılık yanılsaması: bilgi o an tanıdık geldiği için öğrenilmiş sanılır»: B. A notoʻgʻri — taqqoslash bir xil umumiy vaqt bilan qilingan."),
          Q("Konuşmacı «kendini sınama» tekniğini nasıl tanımlamaktadır?",
            ["Notları defalarca yeniden okumak", "Öğrenilenleri bir arkadaşa yazılı olarak anlatmak", "Bilgiyi hafızadan çağırmaya çalışmak"], 2,
            "«Notları yeniden okumak yerine bilgiyi hafızadan çağırmaya çalışmak»: C."),
          Q("Ebbinghaus’un deneyinin sınırlılığı olarak hangisi belirtilmiştir?",
            ["Deneyin yalnızca araştırmacının kendisi üzerinde yapılması", "Deneyin çok kısa bir sürede ve az heceyle yapılması", "Sonuçların sonraki çalışmalarla çürütülmüş olması"], 0,
            "«Tek bir denek, yani Ebbinghaus’un kendisi üzerinde yürütülmüştür»: A. C notoʻgʻri — keyingi tadqiqotlar natijani tasdiqlagan.")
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
        title: "Okuma Alışkanlığı Nasıl Kazanılır?",
        text: "Okuma alışkanlığı, çocuklukta kazanıldığında hayat boyu (1) ___ bir hazinedir. Araştırmalar, evde kitap okunan ailelerde büyüyen çocukların kelime dağarcığının daha geniş olduğunu gösteriyor. Ancak bu alışkanlığı kazandırmak için çocuğa kitabı bir (2) ___ gibi sunmamak gerekir. «Bu kitabı bitirmeden tablet yok» gibi cümleler, okumayı bir cezaya dönüştürür.\n\nUzmanlara göre en etkili yöntem, çocuğun ilgi alanına uygun kitaplar seçmektir. Dinozorları seven bir çocuk, önce dinozor ansiklopedilerine, sonra da bilim kurgu (3) ___ yönelebilir. Kütüphaneye birlikte gitmek ve kitabı çocuğun kendisinin seçmesine izin vermek de merakı artırır.\n\nEbeveynlerin örnek olması da en az bu kadar önemlidir. Elinden telefonu düşürmeyen bir annenin ya da babanın çocuğuna «kitap oku» demesi pek (4) ___ değildir. Akşamları ailece yarım saatlik bir okuma zamanı belirlemek, zamanla herkes için keyifli bir (5) ___ hâline gelebilir.\n\nSon olarak, okumanın yalnızca kâğıt kitaplarla sınırlı olmadığını unutmamak gerekir. Sesli kitaplar ve çocuk dergileri de okuma sevgisini (6) ___ araçlardır. Önemli olan, çocuğun okumayı bir zorunluluk değil, bir keyif olarak görmesidir.",
        o: ["ödev", "besleyen", "kitaplığa", "sürecek", "alışkanlık", "zorunlu", "romanlarına", "inandırıcı"],
        qs: [
          S("1. boşluk", 3, "«Hayat boyu sürecek bir hazine» — umr boʻyi davom etadigan xazina: «sürecek» (sifatdosh, otdan oldin)."),
          S("2. boşluk", 0, "«Kitabı bir ödev gibi sunmamak» — kitobni uy vazifasidek bermaslik: keyingi gap ham majburlash haqida."),
          S("3. boşluk", 6, "«Bilim kurgu romanlarına yönelebilir» — qoʻshma ot egalik qoʻshimchasi va yoʻnalish kelishigi bilan: «romanlarına»."),
          S("4. boşluk", 7, "Telefondan boshini koʻtarmaydigan ota-onaning «kitob oʻqi» deyishi ishonarli emas: «pek inandırıcı değildir»."),
          S("5. boşluk", 4, "«Keyifli bir alışkanlık hâline gelebilir» — yoqimli odatga aylanishi mumkin."),
          S("6. boşluk", 1, "«Okuma sevgisini besleyen araçlar» — oʻqishga muhabbatni oziqlantiradigan vositalar. Ortiqcha: «kitaplığa», «zorunlu».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Vaziyatlarni (A–J) va eʼlonlarni (7–14) oʻqing. Har bir eʼlonga mos vaziyatni tanlang. Har biri bir marta ishlatiladi, ikkitasi ortiqcha.",
        o: [
          "Gün boyu bilgisayar başında çalışıyorum; akşamları ellerimle bir şey üretip kafamı dağıtmak istiyorum.",
          "Oğlum on yaşında; oyun oynamak yerine bilgisayarda kendi oyununu yazmayı hayal ediyor.",
          "Gelecek yıl hangi üniversiteyi seçeceğime karar veremedim; kampüsleri görmeden tercih yapmak istemiyorum.",
          "Annem çocukken okula gönderilmemiş; altmış yaşında da olsa gazete okuyabilmek istiyor.",
          "Eylülde yurt dışında işe başlayacağım; kısa sürede yoğun bir şekilde dil öğrenip bunu belgelemem gerek.",
          "En sevdiğim romancının bütün kitaplarını okudum; onu bir kez yüz yüze görmek benim için hayal.",
          "Kızım türev ve integral konularında zorlanıyor; önce öğretmenin anlatımını görüp sonra karar vermek istiyoruz.",
          "Kursa gidecek zamanım yok; otobüste bile çalışabileceğim ve eksiklerimi gösterecek bir şey arıyorum.",
          "Emekli olduktan sonra resim yapmaya başladım; tablolarımı sergileyebileceğim bir salon arıyorum.",
          "Yüksek lisans için burs veren kurumları araştırıyorum; başvuru şartlarını öğrenmek istiyorum."
        ],
        qs: [
          S("YABANCI DİL MERKEZİ — Yaz döneminde yoğun İngilizce kursu: haftada beş gün, günde dört saat. Kur sonunda uluslararası geçerliliği olan sertifika. Erken kayıtta %15 indirim!", 4, "Qisqa muddatda jadal til va xalqaro sertifikat — sentyabrda chet elda ishlaydigan odamga: E."),
          S("KÜÇÜK MUCİTLER ATÖLYESİ — 8–12 yaş arası çocuklar için robotik ve kodlama. Bilgisayar bizden, hayal gücü sizden! Cumartesi sabahları, on kişilik gruplar.", 1, "8–12 yoshli bolalar uchun dasturlash — oʻz oʻyinini yozishni orzu qiladigan 10 yoshli bola: B."),
          S("ŞEHİR KÜTÜPHANESİ — Bu ay her perşembe akşamı yazar buluşmaları: sevdiğiniz yazarla tanışın, kitabınızı imzalatın. Giriş ücretsizdir, yer sınırlıdır.", 5, "Yozuvchi bilan uchrashuv — sevimli romannavisni yuzma-yuz koʻrishni orzu qilgan odam: F."),
          S("BİRE BİR MATEMATİK DERSİ — Deneyimli öğretmenden lise öğrencilerine evde ya da çevrim içi özel ders. Üniversite sınavına hazırlık. İlk ders deneme amaçlı ve ücretsizdir.", 6, "Matematika xususiy darsi, birinchi dars sinov uchun bepul — avval oʻqituvchining tushuntirishini koʻrmoqchi boʻlgan oila: G."),
          S("AÇIK KAMPÜS GÜNÜ — Üniversitemizi tanımak isteyen lise son sınıf öğrencileri ve aileleri, 12 Mayıs’ta laboratuvarlarımızı, kütüphanemizi ve yurtlarımızı gezebilir. Bölüm başkanlarıyla soru-cevap.", 2, "Ochiq eshiklar kuni — kampuslarni koʻrmasdan tanlov qilmoqchi boʻlmagan bitiruvchi: C."),
          S("OKUMA-YAZMA SEFERBERLİĞİ — Hiç okula gidememiş ya da okumayı unutmuş yetişkinler için halk eğitim merkezinde akşam kursları. Utanmayın, öğrenmenin yaşı yok!", 3, "Kattalar uchun savod kursi — bolaligida maktabga borolmagan 60 yoshli ona: D."),
          S("SERAMİK ATÖLYESİ — İş stresinden uzaklaşmak isteyenlere hafta içi akşamları çömlek yapımı. Önceden deneyim gerekmez; malzemeler atölyemizden.", 0, "Kechqurun qoʻl bilan kulolchilik — kun boʻyi kompyuterda ishlab, kechqurun chalgʻimoqchi boʻlgan odam: A."),
          S("SINAV KOÇU UYGULAMASI — Telefonunuza indirin: her gün size özel deneme testleri, yanlışlarınızın analizi ve haftalık ilerleme raporu. Aylık abonelik.", 7, "Telefondagi ilova, xatolar tahlili — kursga vaqti yoʻq, avtobusda ham oʻqimoqchi boʻlgan odam: H. Ortiqcha: I, J.")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Oltita xatboshini (I–VI) oʻqing va har biriga mos sarlavhani tanlang (A–H). Har bir sarlavha bir marta ishlatiladi, ikkitasi ortiqcha.",
        title: "Geleceğin Okulu",
        o: ["Sınıfın Fiziksel Yapısı Değişiyor", "Notların Ötesinde Değerlendirme", "Öğretmenin Yeni Rolü: Rehberlik", "Okul Yemeklerinin Besin Değeri", "Kişiye Özel Öğrenme Yolları", "Duygusal Becerilerin Önemi", "Okul ile Aile Arasındaki Köprü", "Okul Üniformalarının Tarihi"],
        qs: [
          S("Sıra sıra dizilmiş masalar ve öğretmenin tahtanın önünde durduğu klasik sınıf düzeni yavaş yavaş tarihe karışıyor. Yeni okullarda hareketli masalar, birkaç dakika içinde küçük grup çalışmasına ya da tüm sınıfın katıldığı bir tartışma çemberine dönüştürülebiliyor. Duvarlar yazı yazılabilen yüzeylerle kaplanıyor, köşelerde sessiz okuma alanları oluşturuluyor. Mimarlar, mekânın öğrenme biçimini doğrudan etkilediğini ve öğrencilerin gün boyu aynı sandalyeye bağlı kalmasının dikkati olumsuz etkilediğini vurguluyor.", 0,
            "Harakatlanuvchi partalar, devorlar, burchaklar, meʼmorlar — sinfning jismoniy tuzilishi: A.", { h: "I. paragraf" }),
          S("Bilgiye birkaç saniyede ulaşılabilen bir dünyada öğretmen artık bilginin tek kaynağı değil. Bu durum öğretmenliği değersizleştirmiyor; tam tersine, ona yeni bir anlam kazandırıyor. Geleceğin öğretmeni, öğrencinin doğru soruyu sormasına, güvenilir kaynağı yanlış bilgiden ayırmasına ve öğrendiklerini birbirine bağlamasına yardım eden bir yol göstericidir. Kısacası, ders anlatan kişiden çok, öğrenme sürecini tasarlayan ve yöneten bir uzman hâline gelmektedir.", 2,
            "Oʻqituvchi endi bilimning yagona manbai emas, yoʻl koʻrsatuvchi: C.", { h: "II. paragraf" }),
          S("Aynı sınıftaki otuz öğrencinin aynı konuyu aynı hızda öğrenmesini beklemek gerçekçi değildir. Dijital platformlar, her öğrencinin cevaplarını analiz ederek ona uygun zorlukta alıştırmalar sunabiliyor. Bir konuyu hızla kavrayan öğrenci bir sonraki aşamaya geçerken, zorlanan arkadaşı ek açıklamalar ve örneklerle desteklenebiliyor. Böylece hem sıkılan hem de geride kalan öğrenci sayısı azalıyor.", 4,
            "Har bir oʻquvchiga mos qiyinlikdagi mashqlar, oʻz tezligi: E — shaxsiy oʻrganish yoʻllari.", { h: "III. paragraf" }),
          S("Yıl sonunda verilen tek bir not, öğrencinin gerçekte neler öğrendiğini anlatmakta yetersiz kalıyor. Bu nedenle pek çok okul, proje dosyaları, sunumlar ve öğrencinin kendi gelişimini değerlendirdiği günlükler gibi yöntemleri kullanmaya başladı. Amaç, öğrenciyi bir sayıyla etiketlemek değil, güçlü ve gelişmeye açık yönlerini görünür kılmaktır. Bu yaklaşımda hata yapmak cezalandırılan bir durum değil, öğrenmenin doğal bir parçası olarak görülür.", 1,
            "Bitta baho yetarli emas: loyihalar, taqdimotlar, kundaliklar — baholashning boshqa usullari: B.", { h: "IV. paragraf" }),
          S("İş dünyasından gelen raporlar, işverenlerin teknik bilgiden çok empati, iş birliği ve stresle başa çıkma gibi becerileri aradığını gösteriyor. Bu beceriler kendiliğinden gelişmiyor; okulda bilinçli olarak öğretilmesi gerekiyor. Bazı okullarda haftalık programa eklenen derslerde öğrenciler duygularını tanımayı, anlaşmazlıkları konuşarak çözmeyi ve farklı görüşlere saygı duymayı öğreniyor. Araştırmalar, bu programlara katılan öğrencilerin akademik başarısının da arttığını ortaya koyuyor.", 5,
            "Empatiya, hamkorlik, stressni yengish, his-tuygularni tanish: F — hissiy koʻnikmalar.", { h: "V. paragraf" }),
          S("Çocuğun eğitimi okulun kapısında bitmiyor. Ebeveynlerin okulda olup bitenden haberdar olması ve öğretmenle düzenli iletişim kurması çocuğun motivasyonunu doğrudan etkiliyor. Mobil uygulamalar sayesinde veliler artık yalnızca karne gününde değil, her hafta çocuklarının gelişimini takip edebiliyor. Bazı okullar ise ailelerin de katıldığı atölyeler düzenleyerek okulu tüm mahalleyi kapsayan bir öğrenme merkezine dönüştürüyor.", 6,
            "Ota-onaning maktab bilan aloqasi: G. Ortiqcha: D (maktab ovqati) va H (forma tarixi).", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "B2", o: DYV,
        d: "Matnni oʻqing. 21–24 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 25–29: gap matnga mos kelsa — «Doğru», zid boʻlsa — «Yanlış», matnda bu haqda maʼlumot boʻlmasa — «Verilmemiş».",
        title: "İki Dilli Büyümek",
        text: "Dünya nüfusunun yarısından fazlasının günlük hayatında birden fazla dil kullandığı tahmin ediliyor. Buna rağmen uzun yıllar boyunca iki dilli büyümenin çocukların gelişimini olumsuz etkilediği düşünüldü. Yirminci yüzyılın başlarında yapılan bazı araştırmalar, iki dilli çocukların zekâ testlerinde daha düşük puanlar aldığını ileri sürüyordu. Ancak sonraki yıllarda bu çalışmaların ciddi yöntem hataları içerdiği anlaşıldı: testler çocukların iyi bilmediği dilde yapılmış, ailelerin ekonomik durumu ise hiç hesaba katılmamıştı.\n\n1960’lardan itibaren yürütülen daha dikkatli araştırmalar, tablonun tam tersini çizdi. İki dilli çocukların özellikle dikkati yönetme ve görevler arasında geçiş yapma konusunda tek dilli akranlarından daha başarılı olduğu gözlemlendi. Bilim insanları bunu, iki dilli beynin sürekli olarak bir dili etkinleştirip diğerini bastırmak zorunda kalmasıyla açıklıyor. Bu durum, beyin için bir tür günlük egzersiz işlevi görüyor.\n\nBununla birlikte iki dilliliğin bazı zorlukları da yok değil. İki dilli çocukların her bir dildeki kelime dağarcığı, ilk yıllarda tek dilli akranlarınınkinden biraz daha dar olabiliyor. Ne var ki iki dildeki kelimeler birlikte sayıldığında aradaki fark ortadan kalkıyor. Çocukların bir cümlede iki dili karıştırması da ailelerin sık sık endişelendiği bir konu. Uzmanlar, bunun bir karışıklık belirtisi değil, iki dili esnek biçimde kullanabilmenin doğal bir göstergesi olduğunu belirtiyor.\n\nPeki aileler ne yapmalı? Araştırmacılar en önemli etkenin, çocuğun her iki dille de yeterince ve anlamlı biçimde karşılaşması olduğunu vurguluyor. Bazı aileler «bir ebeveyn, bir dil» yöntemini uyguluyor: anne bir dilde, baba diğer dilde konuşuyor. Bu yöntem işe yarayabilir, ancak tek doğru yol değildir. Asıl belirleyici olan, dilin oyunlarda, masallarda ve günlük sohbetlerde canlı tutulmasıdır. Çocuğun ikinci dili yalnızca ödev yaparken duyması, o dili sevmesini zorlaştırır.",
        qs: [
          Q("Metne göre yirminci yüzyılın başındaki araştırmaların yanıltıcı olmasının nedeni nedir?",
            ["Araştırmaların yalnızca yetişkinlerle ve tek dilli kişilerle yapılması", "Testlerin çocukların bilmediği dilde yapılması, ekonomik durumun yok sayılması", "İki dilli çocukların testlere katılmayı reddetmesi ve yarıda bırakması", "Araştırmacıların tek bir ülkeden ve tek bir okuldan veri toplaması"], 1,
            "«Testler çocukların iyi bilmediği dilde yapılmış, ailelerin ekonomik durumu ise hiç hesaba katılmamıştı»: B."),
          Q("Bilim insanları iki dilli çocukların dikkat konusundaki başarısını neyle açıklıyor?",
            ["Bu çocukların okula daha erken yaşta başlayıp daha çok ders görmesiyle", "Ailelerin bu çocuklarla her gün daha fazla vakit geçirip ilgilenmesiyle", "Beynin bir dili açıp diğerini bastırma çabasının egzersiz işlevi görmesiyle", "İki dilli çocukların doğuştan daha zeki ve dikkatli olmalarıyla"], 2,
            "Miya doim bir tilni faollashtirib, ikkinchisini bostiradi — bu «günlük egzersiz»: C."),
          Q("Metinde iki dilli çocukların kelime dağarcığı hakkında ne söylenmektedir?",
            ["İki dildeki kelimeler birlikte sayıldığında tek dilli akranlarından geri kalmazlar.", "Her iki dilde de akranlarından çok daha geniş bir kelime dağarcığına sahiptirler.", "Kelime dağarcıkları ancak ergenlik döneminde gelişmeye başlar.", "İkinci dildeki kelime dağarcıkları birinci dildekini her zaman geçer."], 0,
            "Har bir tilda biroz torroq boʻlishi mumkin, lekin «birlikte sayıldığında aradaki fark ortadan kalkıyor»: A."),
          Q("Yazara göre ailelerin dikkat etmesi gereken en önemli nokta hangisidir?",
            ["Mutlaka ve her koşulda «bir ebeveyn, bir dil» yöntemini uygulamak", "İkinci dili yalnızca okul ödevleri aracılığıyla öğretmeye çalışmak", "Çocuğun iki dili karıştırdığı her durumda onu hemen düzeltmek", "Çocuğun iki dille de yeterli ve anlamlı biçimde karşılaşmasını sağlamak"], 3,
            "«En önemli etken, çocuğun her iki dille de yeterince ve anlamlı biçimde karşılaşması»: D. «Bir ebeveyn, bir dil» — «tek doğru yol değildir»."),
          S("Dünya nüfusunun yarısından fazlasının günlük hayatta birden çok dil kullandığı tahmin edilmektedir.", 0, "Doğru: matnning birinchi gapi."),
          S("1960’lardan sonraki araştırmalar, iki dilliliğin çocukların gelişimini olumsuz etkilediği görüşünü doğrulamıştır.", 1, "Yanlış: ular «tablonun tam tersini çizdi» — aksincha natija bergan."),
          S("İki dilli çocuklar matematik derslerinde tek dilli akranlarından daha yüksek not alır.", 2, "Verilmemiş: matnda diqqat va vazifalar orasida oʻtish haqida gap bor, matematika baholari haqida emas."),
          S("Uzmanlara göre çocuğun bir cümlede iki dili karıştırması bir dil bozukluğunun işaretidir.", 1, "Yanlış: mutaxassislar buni «karışıklık belirtisi değil», tabiiy belgi deydi."),
          S("«Bir ebeveyn, bir dil» yöntemi en çok Avrupa ülkelerinde uygulanmaktadır.", 2, "Verilmemiş: usul qaysi mamlakatlarda koʻproq qoʻllanilishi aytilmagan.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "Matnni oʻqing. 30–32 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 33–35: har bir gap qaysi xatboshiga (A–E) tegishli ekanini toping. Ikkita xatbosh ortiqcha.",
        title: "Üniversitenin Geleceği: Diploma mı, Beceri mi?",
        text: "A) Yüzyıllar boyunca üniversite diploması, bireyin belirli bir bilgi birikimine sahip olduğunu kanıtlayan en güvenilir belge olarak kabul edildi. Ne var ki son yıllarda bazı büyük teknoloji şirketlerinin işe alımda diploma şartını kaldırması, bu kabulün sarsıldığını gösteriyor. Söz konusu şirketler, adayın hangi okuldan mezun olduğundan çok, gerçek bir problemi nasıl çözdüğüne bakmayı tercih ettiklerini açıklıyor.\n\nB) Bu eğilimin arkasında, bilginin yarı ömrünün giderek kısalması yatıyor. Dört yıllık bir lisans programının ilk yılında öğretilen bazı teknik bilgilerin, öğrenci mezun olduğunda çoktan güncelliğini yitirmiş olması artık şaşırtıcı değil. Bu durum, belirli bir alanda kısa sürede yetkinlik kazandıran sertifika programlarının ve mikro yeterlilik belgelerinin hızla yaygınlaşmasına yol açtı.\n\nC) Ancak üniversitenin işlevini yalnızca mesleki beceri kazandırmaya indirgemek, kurumun tarihsel misyonunu gözden kaçırmak anlamına gelir. Üniversite; eleştirel düşünmenin, farklı disiplinlerin bir araya geldiği tartışmaların ve kısa vadeli ekonomik getirisi olmayan temel araştırmaların yapıldığı ender mekânlardan biridir. Bugün kullandığımız pek çok teknolojinin kökeninde, ilk yapıldığında hiçbir pratik amacı olmayan akademik çalışmalar bulunmaktadır.\n\nD) Öte yandan üniversitelerin değişime direnmesi de kendi meşruiyetini tehdit ediyor. Eleştirmenler, pek çok programın müfredatının on yıllardır neredeyse hiç değişmediğini, öğrencilerin ise yüksek harçlar ödeyerek iş piyasasında karşılığı belirsiz bir diploma aldığını vurguluyor. Özellikle öğrenim kredisi borcunun genç kuşakların omzunda ağır bir yük hâline geldiği ülkelerde, üniversitenin bir yatırım olarak mantıklı olup olmadığı yüksek sesle sorgulanıyor.\n\nE) Muhtemel gelecek, bu iki ucun bir sentezi olacak gibi görünüyor. Bazı üniversiteler, lisans eğitimini sabit bir dört yıllık süreç olmaktan çıkarıp hayat boyu dönülebilen modüler bir yapıya dönüştürmeye başladı. Bu modelde mezunlar, meslek hayatları boyunca belirli aralıklarla kampüse dönerek kısa programlarla bilgilerini güncelliyor. Böylece üniversite, gençliğin birkaç yılını geçirdiği bir durak olmaktan çıkıp ömür boyu süren bir öğrenme ortaklığına dönüşüyor.",
        qs: [
          Q("Metnin ana fikri aşağıdakilerden hangisidir?",
            ["Diplomalar değerini tamamen yitirmiştir ve üniversiteler yakında kapanmak zorunda kalacaktır.", "Üniversiteler, mesleki beceri ile temel araştırmayı dengeleyen esnek bir yapıya dönüşmelidir.", "Kısa sertifika programları gelecekte üniversitelerin yerini tamamen almalıdır.", "Teknoloji şirketleri üniversitelerin müfredatını doğrudan kendileri belirlemelidir."], 1,
            "Matn ikki tomonni koʻrsatadi (B, D — oʻzgarish zarur; C — fundamental tadqiqot muhim) va E da sintez: B."),
          Q("B paragrafına göre sertifika programlarının yaygınlaşmasının nedeni nedir?",
            ["Üniversite harçlarının düşmesi", "Teknoloji şirketlerinin üniversite kurması", "Bazı teknik bilgilerin hızla eskimesi", "Öğrencilerin eleştirel düşünmeye ilgisizliği"], 2,
            "«Bilginin yarı ömrünün giderek kısalması… güncelliğini yitirmiş olması»: C."),
          Q("Yazar, C paragrafında temel araştırmaların önemini hangi gerekçeyle savunmaktadır?",
            ["Temel araştırmaların üniversitelere patentler aracılığıyla doğrudan gelir sağlaması", "Temel araştırmaların üniversitelere gelen öğrenci sayısını önemli ölçüde artırması", "Özel şirketlerin temel araştırmalara yatırım yapmayı açıkça reddetmesi", "Bugünkü pek çok teknolojinin pratik amacı olmayan akademik çalışmalara dayanması"], 3,
            "«Pek çok teknolojinin kökeninde… hiçbir pratik amacı olmayan akademik çalışmalar bulunmaktadır»: D."),
          S("Yüksek eğitim maliyetleri, gençlerin üniversiteye gitmenin akıllıca bir tercih olup olmadığını sorgulamasına neden olmaktadır.", 3, "D xatbosh — yuqori kontrakt va taʼlim krediti qarzi."),
          S("Bazı işverenler, adayların okul geçmişinden çok somut sorun çözme becerilerini değerlendirmektedir.", 0, "A xatbosh — kompaniyalar diplom shartini olib tashlagan."),
          S("Mezunların çalışma hayatları boyunca dönemsel olarak üniversiteye dönmesi, kurumun işlevini kökten değiştirmektedir.", 4, "E xatbosh — modulli tizim, umrbod oʻrganish hamkorligi. Ortiqcha: B va C.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Geçen ay tamamladığınız çevrim içi İspanyolca kursunun düzenleyicisinden bir e-posta aldınız:\n\n«Değerli Öğrencimiz Deniz Kaya,\n\n‘Temel İspanyolca’ kursumuzu tamamladığınız için teşekkür ederiz. Kursumuzdan memnun kalmış olmanızı umuyoruz.\n\nBazı öğrencilerimiz, canlı derslerde teknik sorunlar yaşadığını ve ödevlerine geç geri bildirim aldığını bildirdi. Sizin deneyiminiz nasıldı? Kursun hangi yönlerini beğendiğinizi, hangilerinin geliştirilmesi gerektiğini bizimle paylaşır mısınız?\n\nGörüşleriniz, gelecek dönemin programını hazırlarken bize yol gösterecek.\n\nSaygılarımızla,\nBilgiYolu Çevrim İçi Eğitim, Öğrenci Hizmetleri Ekibi»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "E-pochtani oʻqing. Doʻstingiz Selin ham shu kursga yozilmoqchi. Unga xat yozib, kurs haqidagi tajribangizni aytib bering: nima yoqdi, nima yoqmadi va unga nima maslahat berasiz (taxminan 50 soʻz).",
        tr: "Arkadaşınız Selin de bu kursa yazılmayı düşünüyor. Ona bir mektup yazarak kursla ilgili deneyiminizi anlatınız. Beğendiğiniz ve beğenmediğiniz noktaları belirtiniz ve ona bir tavsiyede bulununuz.",
        m: "Selam Selin! Nasılsın? BilgiYolu’ndaki İspanyolca kursunu sonunda bitirdim. Öğretmenimiz çok sabırlıydı ve dersler gerçekten eğlenceliydi. Ama canlı derslerde bağlantı sık sık kesildi, ödevlerime de bazen iki hafta sonra cevap geldi. Yine de temel konuşmayı öğrendim ve çok eğlendim. Bence kursa yazıl, ama kayıttan önce teknik desteği sor. Görüşürüz, sevgiler!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|selin"], ["Yoqqan tomonlar", "beğendim|sevdim|sabırlı|eğlenceli|faydalı|güzel|iyi|öğrendim"], ["Yoqmagan tomonlar", "ama|ancak|kesil|geç|sorun|beğenmedim|maalesef"], ["Maslahat", "bence|tavsiye|yazıl|öner|sor|dikkat"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Oʻquvchilar xizmati jamoasiga rasmiy xat yozing: kursning qaysi tomonlari yoqqanini, qanday muammolar boʻlganini aytib, kursni yaxshilash boʻyicha takliflar bering (120–150 soʻz).",
        tr: "Öğrenci hizmetleri ekibine bir mektup yazınız. Kursun beğendiğiniz yönlerini ve karşılaştığınız sorunları anlatınız; kursun nasıl geliştirilebileceğine dair önerilerde bulununuz.",
        m: "Sayın BilgiYolu Öğrenci Hizmetleri Ekibi,\n\nE-postanız için teşekkür ederim. ‘Temel İspanyolca’ kursuyla ilgili görüşlerimi memnuniyetle paylaşmak isterim.\n\nÖncelikle öğretmenimizin anlatımı çok açıktı ve ders materyalleri oldukça faydalıydı. Haftalık konuşma pratikleri sayesinde kısa sürede temel diyalogları kurabilir hâle geldim. Ders notlarının her dersten sonra sisteme yüklenmesi de tekrar yapmamı kolaylaştırdı.\n\nNe yazık ki canlı derslerde sık sık bağlantı sorunu yaşadık. Bazı derslerde görüntü donduğu için konuyu takip edemedim. Ayrıca ödevlerime ancak iki hafta sonra geri bildirim aldım; bu da hatalarımı zamanında düzeltmemi zorlaştırdı.\n\nBu nedenle canlı dersler için daha güçlü bir platform kullanılmasını ve derslerin kaydının öğrencilerle paylaşılmasını öneriyorum. Ödevlere en geç üç gün içinde dönüş yapılması da öğrencilerin motivasyonunu artıracaktır. Ayrıca teknik bir sorun yaşandığında öğrencilerin hızlıca ulaşabileceği bir destek hattı oluşturulabilir.\n\nÖnerilerimin dikkate alınacağını umuyorum.\n\nSaygılarımla,\nDeniz Kaya",
        need: [["Rasmiy murojaat", "sayın|değerli|öğrenci hizmetleri"], ["Yoqqan tomonlar", "faydalı|açık|memnun|beğendim|sayesinde|başarılı"], ["Muammolar", "sorun|kesil|don|geç|ne yazık ki|maalesef|zorlaş"], ["Takliflar", "öner|rica|olmalı|gerek|kullanılmasını|paylaşılmasını|yapılması"], ["Rasmiy ohang", "rica|umuyor|dikkate|teşekkür ederim|memnuniyetle"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Taʼlim haqidagi onlayn muhokamada qatnashyapsiz. Savol: «Onlayn taʼlim yuzma-yuz taʼlim oʻrnini bosa oladimi?» Fikringizni dalillar va misollar bilan post (blog) koʻrinishida yozing (180–200 soʻz).",
        tr: "Eğitimin geleceğini ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Çevrim içi eğitim, yüz yüze eğitimin yerini alabilir mi?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Ekran mı, sınıf mı?\n\nMerhaba arkadaşlar! Geçen yıl hem çevrim içi hem de yüz yüze kurslara katıldım, bu yüzden bu tartışmaya ben de katılmak istiyorum.\n\nBence çevrim içi eğitim çok değerli, ancak yüz yüze eğitimin yerini tamamen alamaz. Elbette çevrim içi derslerin önemli avantajları var. Örneğin küçük bir kasabada yaşayan biri, büyük şehirdeki en iyi öğretmenlerin derslerine evinden katılabiliyor. Ayrıca kayıtlı dersleri istediğimiz zaman tekrar izleyebiliyoruz; bu da çalışan insanlar için büyük bir kolaylık. Üstelik yol masrafı ve zaman kaybı da ortadan kalkıyor.\n\nÖte yandan öğrenme yalnızca bilgi almak değildir. Sınıfta arkadaşlarımızla tartışıyor, birlikte proje hazırlıyor ve öğretmenin yüz ifadesinden bile bir şeyler öğreniyoruz. Ekran başında ise dikkat çok kolay dağılıyor. Benim çevrim içi kursumda katılımcıların yarısı kameralarını hiç açmadı ve derse ilgileri giderek azaldı. Özellikle küçük çocukların sosyal becerilerini geliştirmesi için okul ortamı vazgeçilmezdir. Laboratuvar deneyleri, spor ve sanat dersleri de ekran başında aynı verimle yapılamaz.\n\nSonuç olarak en doğru yol, iki yöntemi akıllıca birleştirmektir. Teorik konular çevrim içi öğrenilebilir, uygulama ve tartışmalar ise sınıfta yapılabilir. Böylece hem esneklikten hem de birlikte öğrenmenin sıcaklığından vazgeçmemiş oluruz.\n\nSiz ne düşünüyorsunuz? Deneyimlerinizi yorumlarda paylaşır mısınız?",
        need: [["Mavzu", "çevrim içi|online|uzaktan|yüz yüze|sınıf"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Dalil va misol", "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"], ["Ikkinchi tomon", "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"], ["Oʻquvchiga murojaat", "siz ne düşünüyorsunuz|sizce|yorum|paylaş|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Uchta savolga javob bering. Har biriga 30 soniya vaqt bor. Toʻliq gaplar bilan, misol keltirib gapiring.",
        qs: [
          { q: "Okulda en sevdiğiniz ders hangisiydi? Neden?", kw: "ders|sev|matematik|edebiyat|tarih|fizik|kimya|biyoloji|resim|müzik|öğretmen|çünkü|ilgi",
            m: "Okulda en sevdiğim ders biyolojiydi. Çünkü canlıların nasıl çalıştığını öğrenmek bana hep çok ilginç geliyordu. Ayrıca öğretmenimiz dersleri deneylerle anlatırdı; laboratuvarda mikroskopla hücreleri incelediğimiz günü hâlâ hatırlıyorum." },
          { q: "Hiç bir kursa katıldınız mı? Anlatır mısınız?", kw: "kurs|katıl|dil|bilgisayar|müzik|sürücü|öğren|ders|hafta|sertifika|faydalı",
            m: "Evet, geçen yıl üç ay boyunca bir bilgisayar kursuna katıldım. Haftada iki akşam derse gidiyordum. Kursta tablo hazırlamayı ve sunum yapmayı öğrendim. Bu beceriler şimdi işimde çok işime yarıyor, bu yüzden kursa katıldığıma çok memnunum." },
          { q: "Ders çalışırken nerede çalışmayı tercih edersiniz?", kw: "çalış|ev|oda|kütüphane|kafe|sessiz|masa|müzik|dikkat|tercih|rahat",
            m: "Ders çalışırken genellikle kütüphaneyi tercih ederim. Evde telefonum ve televizyon dikkatimi kolayca dağıtıyor. Kütüphane ise sessiz ve herkes çalıştığı için ben de daha çok motive oluyorum. Sınav dönemlerinde sabahtan akşama kadar orada kalıyorum." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["muzegezi", "sinifders"], lv: "B1",
        d: "Ikki rasmga qarang va savollarga javob bering. Birinchi savolga 45 soniya, qolganlariga 30 soniyadan vaqt bor.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|müze|gezi|sınıf|ders|öğrenci|öğretmen|rehber|tahta|kitap|karşılaştır|farklı|ikinci|birinci",
            m: "Birinci resimde bir grup öğrenci bir müzeyi geziyor. Rehber onlara eski eserleri anlatıyor, öğrenciler de dikkatle dinleyip not alıyor. İkinci resimde ise öğrenciler sınıfta, sıralarında oturmuş kitaplarından ders çalışıyor. Birinci resimde öğrenme daha hareketli ve eğlenceli görünüyor, ikincisinde ise daha sessiz ve düzenli." },
          { q: "Sizce okul gezileri öğrenmeye katkı sağlar mı?", kw: "gezi|müze|öğren|katkı|görmek|deneyim|akılda|eğlenceli|bence|çünkü|hatırla",
            m: "Bence okul gezileri öğrenmeye çok katkı sağlar. Çünkü öğrenciler kitapta okudukları şeyleri kendi gözleriyle görünce daha iyi anlıyor ve daha uzun süre hatırlıyor. Örneğin ben tarih müzesine gittikten sonra o dönemi hiç unutmadım." },
          { q: "Okulda öğrendiklerimiz günlük hayatta ne kadar işimize yarar?", kw: "okul|öğren|günlük|hayat|işe yar|matematik|dil|okuma|düşün|beceri|bence|bazı",
            m: "Okulda öğrendiklerimizin bir kısmı günlük hayatta çok işimize yarar. Örneğin okuma, yazma ve temel matematik her gün kullandığımız beceriler. Ama bazı ayrıntılı bilgileri hiç kullanmıyoruz. Bence okul daha çok düşünmeyi ve problem çözmeyi öğretmeli." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["mezuniyet"], lv: "B2",
        d: "Rasmga qarang. Bir daqiqa tayyorlaning, keyin ikki daqiqa davomida uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Mezuniyet sizin için ne anlama gelir?", "Eğitim hayatınızda sizi en çok etkileyen kişi kimdi?", "Gelecekte eğitiminizi nasıl sürdürmek istiyorsunuz?"],
            kw: "mezuniyet|mezun|diploma|tören|öğretmen|etkile|eğitim|üniversite|yüksek lisans|kurs|gelecek|hedef|emek|gurur|aile",
            m: "Resimde mezuniyet töreninde keplerini havaya atan, çok mutlu görünen öğrenciler var. Arkada aileleri onları alkışlıyor. Bence mezuniyet, yıllarca verilen emeğin karşılığıdır. Benim için mezuniyet, bir dönemin sona ermesi ama aynı zamanda yeni bir hayatın başlaması anlamına gelir. Lise mezuniyetimde hem çok gururluydum hem de biraz hüzünlüydüm, çünkü arkadaşlarımdan ayrılıyordum. Eğitim hayatımda beni en çok etkileyen kişi, lisedeki edebiyat öğretmenimdi. O bana sadece şiirleri değil, bir metni eleştirel bir gözle okumayı öğretti. Bana güvendiği için kendime de güvenmeye başladım. Gelecekte eğitimimi yurt dışında yüksek lisansla sürdürmek istiyorum. Ama öğrenmenin sadece okulla sınırlı olmadığını biliyorum; bu yüzden çalışırken de kurslara katılmayı ve yeni diller öğrenmeyi planlıyorum." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Fikrni ikki tomondan muhokama qiling va oʻz qarashingizni ayting. Jadvaldagi dalillardan foydalanishingiz mumkin.",
        qs: [
          { q: "«Ev ödevleri kaldırılmalı mı?»",
            pro: ["Öğrencilere dinlenme ve hobiler için zaman kalır.", "Aileyle geçirilen zaman artar.", "Okuldaki öğrenme daha verimli hâle gelebilir."],
            con: ["Konular tekrar edilmezse kolay unutulur.", "Öğrenci düzenli çalışma alışkanlığı kazanamaz.", "Öğretmen öğrencinin eksiklerini göremez."],
            kw: "ödev|kaldır|öğrenci|dinlen|hobi|aile|tekrar|unut|alışkanlık|sorumluluk|öğretmen|eksik|denge|bence|öte yandan",
            m: "Ev ödevlerinin kaldırılıp kaldırılmaması, eğitim dünyasında uzun süredir tartışılan bir konu. Ödevlerin kaldırılmasını savunanlar, öğrencilerin okuldan sonra dinlenmeye, spor yapmaya ve hobilerine zaman ayırmaya ihtiyacı olduğunu söylüyor. Gerçekten de saatlerce ödev yapan bir çocuk hem yoruluyor hem de aileyle vakit geçiremiyor. Üstelik bazı uzmanlar, okulda daha verimli dersler yapılırsa ödeve gerek kalmayacağını düşünüyor. Öte yandan ödevlerin önemli faydaları olduğunu da göz ardı edemeyiz. Derste öğrenilen bir konu tekrar edilmezse kısa sürede unutuluyor. Ödev aynı zamanda öğrenciye sorumluluk ve düzenli çalışma alışkanlığı kazandırıyor. Ayrıca öğretmen, ödevler sayesinde hangi öğrencinin hangi konuda zorlandığını görebiliyor. Bana göre ödevler tamamen kaldırılmamalı, ama miktarı ve niteliği değişmeli. Ezbere dayalı uzun ödevler yerine kısa, düşündüren ve günlük hayatla bağlantılı görevler verilmeli. Kısacası sorun ödevin kendisi değil, dengesiz ve anlamsız ödevlerdir." }
        ]
      }
    ]
  }
};
