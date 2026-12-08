// 9. Bilet — «Bilim ve inovasyon» (2026-12-08). Our own ticket on the frame of b1–b4; tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b9", tr: "9. Bilet", uz: "9-bilet · Fan va innovatsiya",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savollarni tinglang (har biri ikki marta). Har bir savolga mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Müze hafta içi saat beşte, hafta sonu altıda kapanıyor.", "Bilet fiyatları öğrenciler için oldukça uygundu.", "Dinozor iskeletlerinin olduğu salon beni büyüledi."], 2,
            "Savol: «Bu müzede en çok hangi bölümü beğendin?» (muzeyning qaysi qismi koʻproq yoqdi?) — dinozavr skeletlari zali: C.", { audio: ask("Ayşe", "f", "Bu müzede en çok hangi bölümü beğendin?") }),
          Q(Q1, ["Teleskobu geçen hafta bir arkadaşımdan ödünç aldım.", "Hava açık olursa bu gece balkonda kuracağım.", "Yıldızları izlemeyi çok severim."], 1,
            "Savol: «Teleskobu ne zaman kurmayı planlıyorsun?» (teleskopni qachon oʻrnatmoqchisan?) — vaqt: havo ochiq boʻlsa, bu kecha: B.", { audio: ask("Can", "m", "Teleskobu ne zaman kurmayı planlıyorsun?") }),
          Q(Q1, ["Çünkü hem temiz hem de köyümüzde bol bulunan bir kaynak.", "Projemi geçen hafta öğretmenime teslim ettim.", "Güneş panelleri pahalı ama uzun yıllar dayanıyor."], 0,
            "Savol: «Projen için neden güneş enerjisini seçtin?» (nega quyosh energiyasini tanlading?) — sabab: toza va qishlogʻimizda koʻp: A.", { audio: ask("Oya", "f", "Projen için neden güneş enerjisini seçtin?") }),
          Q(Q1, ["Deneye sabah erkenden başladık, öğlen bitti.", "Sonuçları yarın hocamıza sunacağız.", "Galiba karışımın sıcaklığını yanlış ölçtük."], 2,
            "Savol: «Deney neden beklediğiniz gibi sonuçlanmadı?» (tajriba nega kutilgandek chiqmadi?) — sabab: aralashmaning haroratini notoʻgʻri oʻlchagan boʻlsak kerak: C.", { audio: ask("Cem", "m", "Deney neden beklediğiniz gibi sonuçlanmadı?") }),
          Q(Q1, ["Üniversitede okuyan üç genç kız.", "Uygulama tamamen ücretsiz, herkes indirebilir.", "Geçen yıl piyasaya çıktı."], 0,
            "Savol: «Bu uygulamayı kim geliştirdi?» (bu ilovani kim yaratdi?) — «kim» savoliga javob: universitetda oʻqiydigan uch qiz: A.", { audio: ask("Ece", "f", "Bu uygulamayı kim geliştirdi?") }),
          Q(Q1, ["Dün akşam arkadaşlarımla sinemaya gittim, çok kalabalıktı.", "Bayılırım, özellikle uzay yolculuğunu anlatanlara.", "Film tam iki saat sürdü, hiç sıkılmadım."], 1,
            "Savol: «Bilim kurgu filmlerinden hoşlanır mısın?» (ilmiy fantastika filmlarini yoqtirasanmi?) — «bayılırım» — juda yoqtiraman: B.", { audio: ask("Tolga", "m", "Bilim kurgu filmlerinden hoşlanır mısın?") }),
          Q(Q1, ["Mühendislik zor bir bölüm, dört yıl sürüyor.", "Sınav haziranda yapılacak.", "Evet, hem de ilk tercihini kazandı."], 2,
            "Savol: «Kardeşin mühendislik bölümünü kazandı mı?» (ukang muhandislikka kirdimi?) — C: ha, birinchi tanloviga kirdi.", { audio: ask("Gül", "f", "Kardeşin mühendislik bölümünü kazandı mı?") }),
          Q(Q1, ["Tam üç ayımızı aldı.", "Robotu okulun bilim fuarında sergileyeceğiz.", "Parçaları internetten sipariş ettik."], 0,
            "Savol: «Bu robotu yapmak ne kadar sürdü?» (robotni yasash qancha vaqt oldi?) — «tam üç ayımızı aldı» — roppa-rosa uch oy: A.", { audio: ask("Kaan", "m", "Bu robotu yapmak ne kadar sürdü?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B1", o: DY,
        d: "«Yosh ixtirochilar» tanlovi haqidagi xabarni tinglang. Har bir gap eshitganingizga koʻra toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Spiker: "m" }, [
          L("Spiker", "Bu yıl dördüncüsü düzenlenen Genç Mucitler Yarışması’nın sonuçları dün akşam açıklandı."),
          L("Spiker", "Yarışmaya on dört ile on sekiz yaş arasındaki öğrencilerden tam iki bin üç yüz proje başvurdu."),
          L("Spiker", "Birinciliği, Kars’ta yaşayan iki lise öğrencisinin geliştirdiği akıllı bir sulama sistemi kazandı."),
          L("Spiker", "Toprağın nemini ölçen bu sistem, bitkilere yalnızca ihtiyaç duydukları kadar su vererek suyun neredeyse yarısından tasarruf sağlıyor."),
          L("Spiker", "Öğrenciler sistemi, dedelerinin tarlasında her yaz yaşanan kuraklık sorununu çözmek için tasarladıklarını söylüyor."),
          L("Spiker", "İkinciliği ise görme engelli bireyleri yoldaki engellere karşı titreşimle uyaran bir baston aldı."),
          L("Spiker", "Jüri başkanı, projelerin büyük bölümünün yerel sorunlardan yola çıkmasının çok sevindirici olduğunu belirtti."),
          L("Spiker", "Dereceye giren öğrencilere burs verilecek; ayrıca projelerini geliştirmek için bir yıl boyunca üniversite laboratuvarlarından ücretsiz yararlanabilecekler.")
        ]),
        qs: [
          S("Yarışma bu yıl dördüncü kez düzenlenmiştir.", 0, "Doğru: «bu yıl dördüncüsü düzenlenen»."),
          S("Yarışmaya üniversite öğrencileri de katılabilmektedir.", 1, "Yanlış: faqat 14–18 yoshli oʻquvchilar."),
          S("Birinci olan sistem, bitkilere her gün aynı miktarda su vermektedir.", 1, "Yanlış: tuproq namligini oʻlchab, faqat kerakli miqdorda suv beradi."),
          S("Birinci olan öğrenciler, fikirlerini kendi ailelerinin yaşadığı bir sorundan almıştır.", 0, "Doğru: bobolarining dalasidagi qurgʻoqchilik."),
          S("İkinci olan proje, işitme engelli bireyler için tasarlanmıştır.", 1, "Yanlış: koʻrishida nuqsoni bor (görme engelli) odamlar uchun hassa."),
          S("Dereceye giren öğrenciler üniversite laboratuvarlarını bir yıl ücretsiz kullanabilecektir.", 0, "Doğru: bir yil davomida bepul.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Toʻrt kishining fan va texnologiya bilan bogʻliq hikoyasini tinglang. Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkita sarlavha ortiqcha.",
        o: ["Hasta takibini kolaylaştıran bir buluş", "Bir icadın beklenmedik zararları", "Bilimin çocukluk merakıyla başlaması", "Laboratuvardaki bir başarısızlıktan çıkan ders", "Bilim insanlarının düşük maaşları", "Bir uygulamanın tarım işini dönüştürmesi"],
        audio: A({ Zeynep: "f", "Murat Bey": "m", Defne: "f", Tolga: "m" }, [
          L("Zeynep", "Doktora tezim için tam sekiz ay boyunca aynı deneyi tekrarladım ve her seferinde beklediğimin tersi bir sonuç aldım. Neredeyse pes edecektim. Sonunda kullandığım cihazın yanlış ayarlandığını fark ettim; ama asıl önemli olan, bu süreçte varsayımlarımı sorgulamayı öğrenmemdi. Artık bir sonuç beni şaşırttığında hemen kendimi değil, önce yöntemimi kontrol ediyorum."),
          L("Murat Bey", "Kırk yıldır domates yetiştiriyorum. Eskiden bir hastalığı ancak yapraklar sararınca fark ederdim, o zaman da iş işten geçmiş olurdu. Oğlum telefonuma bir uygulama yükledi; yaprağın fotoğrafını çekiyorum, uygulama hastalığı daha başlamadan tanıyor ve ne yapmam gerektiğini söylüyor. Bu yıl hem ilaç kullanımını azalttım hem de rekor bir hasat elde ettim."),
          L("Defne", "Kalp hastalarının bulunduğu bir serviste hemşireyim. Eskiden geceleri her iki saatte bir odaları dolaşıp hastaların nabzını tek tek ölçerdik ve onları uykularından uyandırırdık. Şimdi hastaların bileğindeki küçük bir cihaz, verileri sürekli olarak bizim ekranlarımıza gönderiyor. Bir sorun olduğunda alarm çalıyor; hem hastalar rahat uyuyor hem de biz çok daha hızlı müdahale edebiliyoruz."),
          L("Tolga", "Sekiz yaşındayken dedemin eski radyosunu, içinden sesin nereden geldiğini bulmak için tornavidayla açmıştım. Radyo bir daha hiç çalmadı, ama dedem bana kızmak yerine her parçanın ne işe yaradığını anlattı. Bugün bir fizik öğretmeniyim ve öğrencilerim bir şeyi kurcaladığında aynı şeyi yapıyorum; çünkü bilimin bir sorudan doğduğuna inanıyorum.")
        ]),
        qs: [
          S("1. konuşmacı (Zeynep)", 3, "Sakkiz oy tajriba muvaffaqiyatsiz chiqqan, lekin oʻz taxminlarini tekshirishni oʻrgangan: D."),
          S("2. konuşmacı (Murat Bey)", 5, "Pomidor kasalligini barg suratidan aniqlaydigan ilova — dehqonchilik oʻzgargan: F."),
          S("3. konuşmacı (Defne)", 0, "Bilakdagi qurilma bemorlar maʼlumotini doim ekranga yuboradi: A."),
          S("4. konuşmacı (Tolga)", 2, "Bolaligida radioni ochib koʻrgan, bugun oʻquvchilarining qiziqishini qoʻllab-quvvatlaydi: C. Ortiqcha: B va E.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Texnoparkdagi ekskursiyani tinglang. Krokida har bir joy qaysi harf bilan belgilanganini tanlang (A–H). Uchta harf ortiqcha.",
        map: {
          w: 370, h: 200,
          gate: { t: "Giriş", x: 147, y: 2, w: 76, h: 16 },
          paths: [[185, 18, 185, 194], [185, 60, 358, 60], [185, 150, 12, 150]],
          marks: [{ t: "Bilgi", x: 207, y: 34, r: 12 }],
          boxes: [
            { l: "A", x: 20, y: 22, w: 150, h: 48 }, { l: "B", x: 20, y: 82, w: 70, h: 54 },
            { l: "C", x: 100, y: 82, w: 70, h: 54 }, { l: "D", x: 234, y: 6, w: 122, h: 44 },
            { l: "E", x: 200, y: 72, w: 70, h: 50 }, { l: "F", x: 282, y: 72, w: 74, h: 50 },
            { l: "G", x: 20, y: 162, w: 150, h: 30 }, { l: "H", x: 200, y: 136, w: 70, h: 56 }
          ],
          img: { src: "img/mock/b9-kroki.jpg", w: 1000, h: 563, alt: "Kroki: Giriş, Bilgi, Ana Yol, Doğu Yolu, Batı Yolu; A–H harfli binalar" }
        },
        audio: A({ "Murat Bey": "m" }, [
          L("Murat Bey", "Teknoparkımıza hoş geldiniz! Şu anda kuzeydeki ana girişteyiz. Ana yol buradan güneye doğru uzanıyor; sorularınız olursa hemen yanımızdaki bilgi noktasına uğrayabilirsiniz."),
          L("Murat Bey", "Ana yoldan güneye yürümeye başlar başlamaz sağınızda gördüğünüz uzun bina yapay zekâ laboratuvarı. Burada konuşmayı anlayan programlar geliştiriliyor."),
          L("Murat Bey", "Şimdi ilk soldan doğuya dönüyoruz. Döner dönmez sağınızdaki bina girişimcilik merkezi; genç şirketler ilk ofislerini burada kuruyor."),
          L("Murat Bey", "Bu yolun sonuna kadar yürüyün. Yolun bittiği yerde sağınızda kalan bina biyoteknoloji laboratuvarı."),
          L("Murat Bey", "Ana yola dönüp güneye devam edelim ve ilk sağdan batıya dönelim. Döner dönmez sağınızdaki bina 3D baskı atölyesi."),
          L("Murat Bey", "Son olarak ana yola geri dönün ve sonuna kadar yürüyün. Yolun bittiği yerde solunuzdaki bina uzay simülasyon merkezi; orada kendinizi bir astronot gibi hissedeceksiniz.")
        ]),
        qs: [
          S("Yapay zekâ laboratuvarı", 0, "Kirishdan janubga yura boshlaganda oʻngdagi (gʻarbdagi) uzun bino: A."),
          S("Girişimcilik merkezi", 4, "Birinchi chapdan (sharqqa) burilganda darhol oʻngdagi (janubdagi) bino: E."),
          S("Biyoteknoloji laboratuvarı", 5, "Shu yoʻlning oxirida oʻngdagi bino: F. D — chapda (shimolda)."),
          S("3D baskı atölyesi", 2, "Birinchi oʻngdan (gʻarbga) burilganda darhol oʻngdagi (shimoldagi) bino: C."),
          S("Uzay simülasyon merkezi", 7, "Asosiy yoʻlning oxirida chapdagi (sharqdagi) bino: H. Ortiqcha: B, D, G.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Uchta suhbatni tinglang (har biri ikki marta). Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Burak Bey’in uygulaması ne işe yaramaktadır?",
            ["Hastanelerdeki eski işitme cihazlarını onarır.", "İşitme cihazlarını internetten daha ucuza satar.", "Sıradan bir telefonla işitme testi yapılmasını sağlar."], 2,
            "«Sıradan bir telefon ve kulaklıkla on dakikada işitme testi yapılmasını sağlıyor»: C.",
            { h: "1-suhbat · Investorga taqdimot", audio: A({ Selma: "f", Burak: "m" }, [
              L("Selma", "Burak Bey, beş dakikanız var. Uygulamanızı kısaca anlatır mısınız?"),
              L("Burak", "Tabii. Pek çok insan işitme kaybı yaşadığı hâlde bunu yıllarca fark etmiyor. Bizim uygulamamız, sıradan bir telefon ve kulaklıkla on dakikada işitme testi yapılmasını sağlıyor."),
              L("Selma", "Fikir ilginç. Ama beni asıl düşündüren şu: bir telefon testi, hastanedeki cihazlar kadar güvenilir olabilir mi?"),
              L("Burak", "Haklı bir soru. Üç hastanede beş yüz kişiyle karşılaştırmalı bir çalışma yaptık; sonuçlarımız yüzde doksan oranında hastane ölçümleriyle örtüştü. Elbette uygulama teşhis koymuyor; yalnızca risk taşıyan kişileri doktora yönlendiriyor."),
              L("Selma", "Peki nasıl para kazanacaksınız?"),
              L("Burak", "Uygulama bireyler için ücretsiz olacak. Geliri, çalışanlarına düzenli test yaptırmak isteyen fabrikalardan elde edeceğiz.")
            ]) }),
          Q("Selma Hanım’ı asıl düşündüren nedir?",
            ["Telefon testinin hastane cihazları kadar güvenilir olup olmadığı", "Uygulamanın kaç farklı dilde ve ülkede kullanılabileceği", "Burak Bey’in daha önce başka bir şirket kurup kurmadığı"], 0,
            "«Bir telefon testi, hastanedeki cihazlar kadar güvenilir olabilir mi?»: A."),
          Q("Kerem neden balkondan izlemeyi önermemektedir?",
            ["Balkonda yeterince yer olmadığı için", "Şehir ışıkları yüzünden meteorların çoğu görünmeyeceği için", "Gece yarısından sonra balkonun çok soğuk ve rüzgârlı olacağı için"], 1,
            "«Şehir ışıkları gökyüzünü çok aydınlatıyor; balkondan ancak en parlak birkaçını görürüz»: B.",
            { h: "2-suhbat · Meteor yomgʻiri", audio: A({ Defne: "f", Kerem: "m" }, [
              L("Defne", "Kerem, bu gece meteor yağmuru varmış. Saat kaçta izlemeliyiz?"),
              L("Kerem", "Gece yarısından sonra, özellikle sabaha karşı ikiyle dört arası en iyi zaman. O saatlerde neredeyse dakikada bir meteor görebiliriz."),
              L("Defne", "Balkondan izlesek olmaz mı? Şehrin dışına çıkmak zor."),
              L("Kerem", "Şehir ışıkları gökyüzünü çok aydınlatıyor; balkondan ancak en parlak birkaçını görürüz. Babamın arabasıyla yarım saatlik mesafedeki tepeye gidelim."),
              L("Defne", "Teleskobumu da getireyim mi?"),
              L("Kerem", "Gerek yok; aslında teleskop işimizi zorlaştırır, çünkü gökyüzünün çok dar bir bölümünü gösterir. Meteorlar her yerde belirebildiği için en iyisi çıplak gözle izlemek. Sen battaniye ve sıcak bir şeyler getir yeter; tepede gece çok soğuk oluyor.")
            ]) }),
          Q("Kerem’e göre teleskop neden gereksizdir?",
            ["Teleskop çok ağır ve taşıması zor olduğu için oraya götürülemez", "Meteorlar her yerde belirebildiği için dar görüş alanı işe yaramaz", "Teleskobun gece karanlığında doğru kullanılamaması ve ayar istemesi"], 1,
            "«Gökyüzünün çok dar bir bölümünü gösterir. Meteorlar her yerde belirebildiği için en iyisi çıplak gözle»: B."),
          Q("Mehmet Bey’e göre vatandaş bilimi nedir?",
            ["Gönüllülerin veri toplayarak bilimsel araştırmalara katkıda bulunması", "Bilim insanlarının halka hafta sonları ücretsiz ders vermesi", "Devletin bütün bilimsel araştırmaları denetlemesi ve onaylaması"], 0,
            "«Bilim insanı olmayan gönüllülerin bilimsel araştırmalara veri toplayarak katkıda bulunmasıdır»: A.",
            { h: "3-suhbat · Fuqarolar ilmi", audio: A({ Sunucu: "f", "Mehmet Bey": "m" }, [
              L("Sunucu", "Mehmet Bey, son zamanlarda sık duyduğumuz «vatandaş bilimi» kavramı ne anlama geliyor?"),
              L("Mehmet Bey", "Bilim insanı olmayan gönüllülerin bilimsel araştırmalara veri toplayarak katkıda bulunmasıdır. Örneğin bizim kuş sayımı projemizde binlerce gönüllü, gördükleri kuşların fotoğraflarını bir uygulamaya yüklüyor."),
              L("Sunucu", "Peki uzman olmayan insanların topladığı verilere güvenebilir misiniz?"),
              L("Mehmet Bey", "Tek tek bakarsanız elbette hatalar oluyor. Ama aynı kuş türü yüzlerce farklı kişi tarafından kaydedildiğinde hatalar birbirini dengeliyor. Ayrıca şüpheli kayıtları uzmanlarımız tek tek kontrol ediyor."),
              L("Sunucu", "Bu veriler ne işe yarıyor?"),
              L("Mehmet Bey", "Hiçbir araştırma ekibinin tek başına inceleyemeyeceği kadar geniş bir alanı kapsıyor. Böylece göç yollarının iklim değişikliğiyle nasıl kaydığını izleyebiliyoruz. Güzel bir yan etkisi de var: katılımcılar doğayı çok daha dikkatli gözlemlemeye başlıyor.")
            ]) }),
          Q("Gönüllülerin hataları nasıl telafi edilmektedir?",
            ["Gönüllülere uygulamaya başlamadan önce ücretli bir eğitim verildiği için", "Uygulama hatalı ve bulanık fotoğrafları otomatik olarak sildiği için", "Çok sayıda kayıt karşılaştırılıp şüpheliler uzmanlarca kontrol edildiği için"], 2,
            "Koʻp kishi bir turni qayd etganda xatolar bir-birini muvozanatlaydi, shubhali yozuvlarni mutaxassislar tekshiradi: C.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Tasodifiy kashfiyotlar haqidagi maʼruzani tinglang. Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Zehra Hanım": "f" }, [
          L("Zehra Hanım", "Bugün bilim tarihinin belki de en çok sevilen hikâyelerini konuşacağız: tesadüfen yapılan keşifleri."),
          L("Zehra Hanım", "1928 yılında Alexander Fleming, tatilden döndüğünde laboratuvarındaki bakteri kaplarından birinde küf ürediğini fark etti. Küfün çevresindeki bakteriler ölmüştü. Bu basit gözlem, ilk antibiyotik olan penisilinin keşfine yol açtı."),
          L("Zehra Hanım", "Benzer bir hikâye yapışkan not kâğıtlarına aittir. Güçlü bir yapıştırıcı geliştirmeye çalışan bir kimyager, tam tersine çok zayıf bir yapıştırıcı elde etti. Bu başarısız ürün, yıllar sonra bir meslektaşının aklına gelen fikirle dünyanın en çok kullanılan ofis malzemelerinden biri oldu."),
          L("Zehra Hanım", "Ancak bu hikâyeleri yalnızca şans olarak görmek büyük bir yanılgı olur. Fleming’den önce de pek çok araştırmacının kaplarında küf ürediği biliniyor; onlar ise bu kapları kirlenmiş sayıp çöpe attı."),
          L("Zehra Hanım", "Louis Pasteur’ün ünlü sözünü hatırlayalım: şans yalnızca hazırlıklı zihinlerden yanadır. Bir tesadüfü keşfe dönüştüren, beklenmedik olanı fark edecek bilgi birikimi ve onu ciddiye alacak meraktır."),
          L("Zehra Hanım", "Bu durum, bugünkü bilim politikaları için de önemli bir ders içeriyor. Yalnızca kısa sürede somut sonuç vaat eden projelere destek vermek, keşfedilmeyi bekleyen tesadüflere yer bırakmıyor."),
          L("Zehra Hanım", "Bu yüzden pek çok bilim insanı, sonucu önceden bilinmeyen temel araştırmaların da desteklenmesi gerektiğini savunuyor; çünkü bilimin en büyük sıçramaları çoğu zaman kimsenin aramadığı yerlerden geliyor.")
        ]),
        qs: [
          Q("Fleming’in penisilini keşfetmesine yol açan gözlem nedir?",
            ["Küfün çevresindeki bakterilerin ölmüş olması", "Bakterilerin soğukta daha hızlı ve yoğun üremesi", "Tatilde okuduğu bir makale"], 0,
            "«Küfün çevresindeki bakteriler ölmüştü»: A."),
          Q("Yapışkan not kâğıdı hikâyesindeki kimyager aslında ne yapmaya çalışıyordu?",
            ["Yeni ve dayanıklı bir kâğıt türü üretmeye", "Ofis malzemeleri satmaya", "Güçlü bir yapıştırıcı geliştirmeye"], 2,
            "«Güçlü bir yapıştırıcı geliştirmeye çalışan bir kimyager»: C."),
          Q("Konuşmacıya göre Fleming’i kendisinden önceki araştırmacılardan ayıran nedir?",
            ["Daha pahalı bir laboratuvarda çalışması", "Beklenmedik olanı ciddiye alıp incelemesi", "Daha çok bakteri kabı kullanması"], 1,
            "Boshqalar idishlarni «ifloslangan» deb tashlab yuborgan, Fleming esa kutilmagan narsani jiddiy qabul qilgan: B."),
          Q("Pasteur’ün sözüyle anlatılmak istenen nedir?",
            ["Bilimde başarının tamamen şansa ve tesadüfe bağlı olduğu", "Bilim insanlarının tatile çıkmaması ve hep çalışması gerektiği", "Tesadüfleri fark etmek için bilgi birikimi ve merak gerektiği"], 2,
            "«Şans yalnızca hazırlıklı zihinlerden yanadır»: C."),
          Q("Konuşmacı günümüz bilim politikalarını neden eleştirmektedir?",
            ["Yalnızca kısa sürede somut sonuç vaat eden projeleri desteklediği için", "Bilim insanlarına gereğinden fazla özgürlük ve zaman tanıdığı için", "Temel araştırmalara gereğinden fazla bütçe ayırdığı için"], 0,
            "«Yalnızca kısa sürede somut sonuç vaat eden projelere destek vermek…»: A."),
          Q("Konuşmacının vardığı sonuç hangisidir?",
            ["Tesadüfi keşiflerin günümüz biliminde artık mümkün olmadığı", "Sonucu önceden bilinmeyen temel araştırmaların da desteklenmesi", "Bütün araştırmaların devlet yerine özel şirketlerce yapılması gerektiği"], 1,
            "«Sonucu önceden bilinmeyen temel araştırmaların da desteklenmesi gerektiğini savunuyor»: B.")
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
        title: "3D Yazıcılar: Evdeki Küçük Fabrika",
        text: "Bir zamanlar yalnızca bilim kurgu filmlerinde gördüğümüz 3D yazıcılar, bugün okullarda, hastanelerde hatta evlerde (1) ___ bir hâle geldi. Bu cihazlar, bilgisayarda tasarlanan bir nesneyi plastik ya da metal gibi malzemeleri katman katman üst üste koyarak üretiyor.\n\nTeknolojinin en heyecan verici kullanım alanlarından biri tıp. Hastanın vücut ölçülerine tam olarak (2) ___ protezler artık birkaç gün içinde ve çok daha düşük bir maliyetle üretilebiliyor. Bazı cerrahlar ise zor bir ameliyattan önce hastanın organının bir modelini basarak ameliyatı (3) ___ planlayabiliyor.\n\n3D yazıcılar, üretimin (4) ___ yollarını da değiştiriyor. Bir yedek parçayı fabrikadan sipariş edip haftalarca beklemek yerine, onu ihtiyaç duyulan yerde basmak mümkün. Bu, özellikle ulaşımın zor olduğu bölgeler için büyük bir avantaj.\n\nYine de bu teknolojinin bazı (5) ___ var. Evde kullanılan yazıcıların çoğu plastikle çalışıyor ve hatalı baskılar ciddi miktarda atık oluşturuyor. Ayrıca telif hakkıyla korunan tasarımların izinsiz kopyalanması da yeni hukuki (6) ___ yol açıyor.",
        o: ["önceden", "sınırlılıkları", "yaygın", "pahalı", "tartışmalara", "uyan", "kalıcı", "geleneksel"],
        qs: [
          S("1. boşluk", 2, "«Evlerde yaygın bir hâle geldi» — uylarda keng tarqaldi."),
          S("2. boşluk", 5, "«Vücut ölçülerine tam olarak uyan protezler» — oʻlchamiga aniq mos keladigan protezlar."),
          S("3. boşluk", 0, "«Ameliyatı önceden planlayabiliyor» — operatsiyani oldindan rejalashtira oladi."),
          S("4. boşluk", 7, "«Üretimin geleneksel yollarını da değiştiriyor» — anʼanaviy ishlab chiqarish yoʻllarini oʻzgartirmoqda."),
          S("5. boşluk", 1, "«Bazı sınırlılıkları var» — ayrim cheklovlari bor."),
          S("6. boşluk", 4, "«Yeni hukuki tartışmalara yol açıyor» — yangi huquqiy bahslarga sabab boʻlmoqda. Ortiqcha: «pahalı», «kalıcı».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Vaziyatlarni (A–J) va eʼlonlarni (7–14) oʻqing. Har bir eʼlonga mos vaziyatni tanlang. Har biri bir marta ishlatiladi, ikkitasi ortiqcha.",
        o: [
          "Kızım uzaya çok meraklı; ona yıldızları gösterebileceğimiz bir etkinlik arıyorum.",
          "Kurduğum küçük teknoloji şirketi için yatırımcılarla tanışmak istiyorum.",
          "Emekli bir öğretmenim; boş zamanımda bilimsel bir projeye evden gönüllü olarak katkıda bulunmak istiyorum.",
          "Oğlum on yaşında ve robotlara bayılıyor; ona kodlama öğretecek bir kurs arıyorum.",
          "Üniversitede biyoloji okuyorum ve yaz tatilinde bir laboratuvarda staj yapmak istiyorum.",
          "Bir buluş yaptım ve patent başvurusunda bulunmak istiyorum, ama süreci hiç bilmiyorum.",
          "Elektrik faturamı düşürmek için evimin çatısına güneş paneli taktırmak istiyorum.",
          "Bilimsel konuları anlamakta zorlanıyorum; onları sade bir dille anlatan bir yayın arıyorum.",
          "Kardeşimin okulundaki bilim fuarı için deney malzemeleri almam gerekiyor.",
          "Arkadaşlarımla hafta sonu bulmaca çözüp akıl oyunları oynayabileceğimiz bir yer arıyoruz."
        ],
        qs: [
          S("KÜÇÜK MÜHENDİSLER ATÖLYESİ — 8–12 yaş arası çocuklara robot yapımı ve temel kodlama eğitimi. Hafta sonu grupları, malzemeler bizden.", 3, "8–12 yoshli bolalarga robot va kodlash — robotlarni yaxshi koʻradigan oʻn yoshli oʻgʻil: D."),
          S("MERAK DERGİSİ — Bilimin en yeni gelişmeleri, karmaşık terimler olmadan, herkesin anlayabileceği bir dille. Yıllık abonelikte üç sayı hediye.", 7, "Murakkab atamalarsiz, sodda tildagi jurnal: H."),
          S("GÖKYÜZÜ GECELERİ — Her ayın ilk cumartesisi şehir dışındaki gözlemevimizde teleskopla gezegen ve yıldız gözlemi. Aileler ve çocuklar için uygundur.", 0, "Teleskop bilan yulduz kuzatish, oilalar uchun — koinotga qiziquvchi qiz: A."),
          S("AKIL KAFE — Yüzlerce kutu oyunu, zekâ bulmacaları ve kaçış odası. Hafta sonları gece yarısına kadar açığız.", 9, "Stol oʻyinlari va boshqotirmalar: J."),
          S("FİKİR KORUMA DANIŞMANLIĞI — Buluşunuzu nasıl korursunuz? Patent ve marka başvurularında yanınızdayız; ilk görüşme ücretsiz.", 5, "Patent arizasi boʻyicha maslahat: F."),
          S("GİRİŞİMCİ BULUŞMALARI — Ayda bir akşam genç şirketler projelerini yatırımcılara sunuyor. Başvurular internet sitemizden.", 1, "Yosh kompaniyalar investorlarga taqdimot qiladi: B."),
          S("BİLİM MALZEMELERİ DÜKKÂNI — Mikroskoptan deney tüplerine, okul projeleri için ihtiyacınız olan her şey. Öğrencilere yüzde yirmi indirim.", 8, "Maktab loyihalari uchun tajriba jihozlari: I."),
          S("GÖNÜLLÜ ARŞİV PROJESİ — Yüz yıllık hava durumu kayıtlarını dijital ortama aktarıyoruz; iklim araştırmalarına evinizden katkıda bulunun. Yaş ve deneyim şartı yok.", 2, "Uydan turib iqlim tadqiqotiga koʻngilli yordam — nafaqadagi oʻqituvchi: C. Ortiqcha: E (laboratoriyada amaliyot) va G (quyosh paneli).")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Oltita xatboshini (I–VI) oʻqing va har biriga mos sarlavhani tanlang (A–H). Har bir sarlavha bir marta ishlatiladi, ikkitasi ortiqcha.",
        title: "Bilim Gündelik Hayatımızda",
        o: ["Mutfaktaki Bilim: Pişirmenin Kimyası", "Gökyüzündeki Görünmez Yardımcılar", "Uykunun Beyin İçin Önemi", "Aşıların Kısa Tarihi", "Doğadan İlham Alan Tasarımlar", "Bir Mucize Malzemenin Bugünkü Sorunları", "Antik Çağda Astronomi", "Dünyanın En Uzun Köprüleri"],
        qs: [
          S("Yüzyıllar önce çiçek hastalığı her yıl yüz binlerce insanın ölümüne yol açıyordu. 18. yüzyılın sonunda bir İngiliz doktor, inek çiçeği geçiren sağmalcıların bu hastalığa yakalanmadığını fark etti ve ilk aşıyı geliştirdi. Sonraki yıllarda kuduz, çocuk felci ve kızamık gibi pek çok hastalığa karşı aşılar üretildi. Bugün çiçek hastalığı yeryüzünden tamamen silinmiş durumda.", 3,
            "Chechakka qarshi birinchi emlashdan bugungacha: D.", { h: "I. paragraf" }),
          S("Telefonumuzdaki harita uygulaması yolumuzu bulurken ya da hava durumu sunucusu yarının yağmurunu haber verirken, arka planda dünyanın çevresinde dönen yüzlerce uydu çalışıyor. Bu uydular konum bilgisinden televizyon yayınlarına, orman yangınlarının izlenmesinden tarımsal planlamaya kadar pek çok alanda hayatımızı kolaylaştırıyor; ancak çoğu zaman varlıklarını fark etmiyoruz bile.", 1,
            "Sunʼiy yoʻldoshlar hayotni yengillashtiradi, lekin koʻzga koʻrinmaydi: B.", { h: "II. paragraf" }),
          S("20. yüzyılın başında ucuz, hafif ve dayanıklı olduğu için büyük bir heyecanla karşılanan plastik, kısa sürede hayatımızın her alanına girdi. Ne var ki onu bu kadar kullanışlı yapan dayanıklılığı, bugün en büyük sorunu hâline geldi: doğada yüzlerce yıl yok olmayan plastik atıklar okyanuslarda birikiyor ve küçük parçacıklar hâlinde besin zincirine karışıyor.", 5,
            "Bir paytlar moʻjiza boʻlgan plastik bugun muammo: F.", { h: "III. paragraf" }),
          S("Bir dilim ekmeği kızarttığımızda ya da bir et parçasını pişirdiğimizde ortaya çıkan o güzel kahverengi renk ve iştah açıcı koku, şekerlerle proteinler arasındaki kimyasal bir tepkimenin sonucudur. Yumurtanın pişince katılaşması, mayanın hamuru kabartması ya da limonun sütü kesmesi de birer kimya deneyidir. Kısacası her aşçı, farkında olmasa da küçük bir laboratuvarda çalışır.", 0,
            "Pishirish — kimyoviy reaksiyalar: A.", { h: "IV. paragraf" }),
          S("Japonya’daki hızlı trenler tünellerden çıkarken yüksek bir gürültü yapıyordu. Mühendisler sorunu, suya neredeyse hiç sıçratmadan dalan yalıçapkını kuşunun gagasını taklit ederek çözdü. Benzer şekilde, bazı bitki tohumlarının giysilere yapışmasından esinlenerek cırt cırt bant icat edildi. Doğanın milyonlarca yılda geliştirdiği çözümler, mühendisler için tükenmez bir ilham kaynağı.", 4,
            "Qushning tumshugʻi va urugʻlardan ilhomlangan ixtirolar: E.", { h: "V. paragraf" }),
          S("Uyurken beynimiz dinlenmiyor; aksine gün boyunca öğrendiklerimizi düzenleyip kalıcı hâle getiriyor. Araştırmalar, sınavdan önceki gece uykusuz kalan öğrencilerin öğrendiklerinin önemli bir bölümünü hatırlayamadığını gösteriyor. Üstelik uyku sırasında beyin, gün içinde biriken zararlı maddelerden de temizleniyor.", 2,
            "Uyqu paytida miya oʻrganilganini mustahkamlaydi: C. Ortiqcha: G va H.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "B2", o: DYV,
        d: "Matnni oʻqing. 21–24 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 25–29: gap matnga mos kelsa — «Doğru», zid boʻlsa — «Yanlış», matnda bu haqda maʼlumot boʻlmasa — «Verilmemiş».",
        title: "Bilimde Tekrarlanabilirlik Sorunu",
        text: "Bilimin en temel ilkelerinden biri, bir araştırmanın sonuçlarının başka araştırmacılar tarafından aynı yöntemlerle tekrarlandığında da elde edilebilmesidir. Bir bulgu ancak bu şekilde doğrulandığında bilimsel bilgi olarak kabul edilir. Ne var ki son yıllarda yapılan büyük çaplı çalışmalar, özellikle psikoloji ve tıp alanında yayımlanmış pek çok araştırmanın sonuçlarının tekrarlanamadığını ortaya koydu. Bu durum bilim dünyasında «tekrarlanabilirlik krizi» olarak adlandırılıyor.\n\nSorunun birkaç nedeni var. Bilimsel dergiler, şaşırtıcı ve olumlu sonuçlar içeren makaleleri yayımlamaya daha isteklidir; bir yöntemin işe yaramadığını gösteren çalışmalar ise çoğu zaman çekmecelerde kalır. Akademik kariyeri büyük ölçüde yayın sayısına bağlı olan araştırmacılar da bu nedenle dikkat çekici sonuçlar elde etme baskısı hisseder. Az sayıda katılımcıyla yapılan çalışmalar ise tesadüfi sonuçları gerçek bir etki gibi gösterebilir.\n\nÖnemle belirtmek gerekir ki bu kriz, bilimin güvenilmez olduğu anlamına gelmez. Aksine, hataların başka bilim insanları tarafından fark edilmesi, bilimin kendini düzelten bir sistem olduğunu gösterir. Nitekim bilim dünyası bu soruna karşı önlemler almaya başladı. Bazı dergiler, araştırmacıların çalışmaya başlamadan önce yöntemlerini ve hipotezlerini kaydettirmesini istiyor; böylece sonuç ne olursa olsun makale yayımlanabiliyor. Araştırma verilerinin herkese açık paylaşılması da giderek yaygınlaşıyor.\n\nUzmanlar, medyanın da bu konuda sorumluluk taşıdığını hatırlatıyor. Tek bir araştırmaya dayanan «Kahve ömrü uzatıyor» ya da «Çikolata zayıflatıyor» gibi haber başlıkları, sonraki çalışmalarla çürütüldüğünde bilime duyulan güveni zedeleyebiliyor.",
        qs: [
          Q("Metne göre bir bulgu ne zaman bilimsel bilgi olarak kabul edilir?",
            ["Başka araştırmacılar aynı yöntemle tekrarlayıp aynı sonucu bulursa", "Tanınmış ve saygın bir bilimsel dergide yayımlandığında", "Çok sayıda bilim insanı tarafından okunup alıntılandığında", "Televizyonda ve sosyal medyada geniş yer bulduğunda"], 0,
            "«Bir bulgu ancak bu şekilde doğrulandığında bilimsel bilgi olarak kabul edilir»: A."),
          Q("Aşağıdakilerden hangisi metinde krizin nedenleri arasında sayılmamıştır?",
            ["Dergilerin şaşırtıcı sonuçları tercih etmesi", "Araştırmacıların hissettiği yayın baskısı", "Az katılımcıyla yapılan çalışmalar", "Laboratuvar cihazlarının eski olması"], 3,
            "Eski jihozlar haqida matnda gap yoʻq: D."),
          Q("Yazara göre tekrarlanabilirlik krizi neyi göstermektedir?",
            ["Bilimin hiçbir alanda güvenilir olmadığını", "Psikolojinin aslında bir bilim dalı olmadığını", "Bilimin kendi hatalarını düzeltebilen bir sistem olduğunu", "Dergilerin artık hiçbir alanda makale yayımlamaması gerektiğini"], 2,
            "«Bilimin kendini düzelten bir sistem olduğunu gösterir»: C."),
          Q("Bazı dergilerin aldığı önlem nedir?",
            ["Yalnızca olumlu sonuç veren çalışmaları hızla yayımlamak", "Yöntem ve hipotezlerin çalışmadan önce kaydedilmesini istemek", "Az katılımcıyla yapılan çalışmaları ödüllendirmek", "Araştırma verilerini başka araştırmacılardan tamamen gizli tutmak"], 1,
            "«Çalışmaya başlamadan önce yöntemlerini ve hipotezlerini kaydettirmesini istiyor»: B."),
          S("Tekrarlanamayan araştırmalara özellikle psikoloji ve tıp alanında rastlanmıştır.", 0, "Doğru: birinchi xatboshida aytilgan."),
          S("Bir yöntemin işe yaramadığını gösteren çalışmalar genellikle daha az yayımlanır.", 0, "Doğru: «çoğu zaman çekmecelerde kalır»."),
          S("Az katılımcıyla yapılan çalışmalar daha güvenilir sonuçlar verir.", 1, "Yanlış: tasodifiy natijani haqiqiy taʼsir kabi koʻrsatishi mumkin."),
          S("Tekrarlanabilirlik krizini ilk kez bir gazeteci fark etmiştir.", 2, "Verilmemiş: krizni kim birinchi payqagani aytilmagan."),
          S("Uzmanlara göre medyanın, bilime duyulan güven üzerinde hiçbir etkisi yoktur.", 1, "Yanlış: tekshirilmagan sarlavhalar ishonchga putur yetkazadi.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "Matnni oʻqing. 30–32 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 33–35: har bir gap qaysi xatboshiga (A–E) tegishli ekanini toping. Ikkita xatbosh ortiqcha.",
        title: "Açık Bilim: Bilginin Duvarlarını Yıkmak",
        text: "A) Kamu kaynaklarıyla finanse edilen araştırmaların sonuçları, çoğu zaman yalnızca yüksek abonelik ücretleri ödeyen kurumların erişebildiği dergilerde yayımlanır. Böylece vergileriyle bu araştırmaları destekleyen yurttaşlar, ortaya çıkan bilgiye ulaşmak için bir kez daha ödeme yapmak zorunda kalır. Açık bilim hareketi, bu çelişkiye bir tepki olarak doğdu.\n\nB) Açık bilim yalnızca makalelere ücretsiz erişimden ibaret değildir. Araştırmada kullanılan ham verilerin, analiz yöntemlerinin ve hatta başarısız deneylerin de paylaşılmasını savunur. Bu sayede başka araştırmacılar sonuçları denetleyebilir, aynı veriyi farklı sorular için kullanabilir ve aynı deneyi gereksiz yere tekrarlamaktan kurtulur.\n\nC) Açıklığın somut yararları, özellikle salgın dönemlerinde belirgin biçimde görüldü. Bir virüsün genetik dizilimi birkaç gün içinde dünyanın dört bir yanındaki laboratuvarlarla paylaşıldığında, teşhis testleri ve tedavi çalışmaları eşi görülmemiş bir hızla başladı. Bilginin serbestçe dolaşması, bilim insanları arasında rekabet yerine iş birliğini öne çıkardı.\n\nD) Yine de açık bilimin önünde ciddi engeller bulunuyor. Makaleleri ücretsiz erişime açmanın maliyeti çoğu zaman yazarlara yükleniyor; bu da kaynakları kısıtlı ülkelerdeki araştırmacıları dezavantajlı duruma düşürüyor. Ayrıca hasta bilgileri gibi hassas verilerin paylaşılması, kişisel mahremiyetin korunması açısından dikkatli düzenlemeler gerektiriyor.\n\nE) Belki de en büyük engel, akademik dünyanın ödül sisteminde yatıyor. Araştırmacılar hâlâ büyük ölçüde saygın dergilerde yayımladıkları makalelerle değerlendiriliyor; veri paylaşmak ya da başkalarının çalışmalarını tekrarlamak ise kariyerlerine pek katkı sağlamıyor. Açık bilimin gerçek anlamda yaygınlaşması, bilim insanlarının nasıl değerlendirildiğine dair köklü bir değişimi gerektiriyor.",
        qs: [
          Q("A paragrafında sözü edilen «çelişki» nedir?",
            ["Bilim insanlarının makalelerini dergilerde yayımlamak istememesi", "Dergilerin her yıl çok az sayıda makaleyi yayına kabul etmesi", "Araştırmayı vergisiyle destekleyen yurttaşın sonuç için yine ödemesi", "Kamu kaynaklarının araştırmada yalnızca özel şirketlere ayrılması"], 2,
            "Soliq toʻlab tadqiqotni moliyalagan fuqaro natijani oʻqish uchun yana pul toʻlaydi: C."),
          Q("B paragrafına göre ham verilerin paylaşılmasının yararlarından biri hangisidir?",
            ["Başka araştırmacıların sonuçları denetleyebilmesi", "Makalelerin daha kısa ve anlaşılır yazılması", "Deneylerin daha pahalıya mal olması", "Dergilerin abonelik ücretlerini her yıl artırması"], 0,
            "«Başka araştırmacılar sonuçları denetleyebilir»: A."),
          Q("Yazara göre açık bilimin yaygınlaşması için en çok neye ihtiyaç vardır?",
            ["Her alanda daha fazla bilimsel dergi kurulmasına", "Hassas verilerin her durumda tamamen gizli tutulmasına", "Üniversitelerdeki laboratuvar sayısının artırılmasına", "Bilim insanlarının değerlendirilme biçiminin köklü değişmesine"], 3,
            "«Bilim insanlarının nasıl değerlendirildiğine dair köklü bir değişimi gerektiriyor»: D."),
          S("Ücretsiz yayın masraflarının yazarlara yüklenmesi, kaynakları kısıtlı ülkelerdeki bilim insanlarını zor durumda bırakmaktadır.", 3, "D xatbosh — toʻsiqlar."),
          S("Başarısız deneylerin de paylaşılması, aynı deneylerin boşuna tekrarlanmasını önler.", 1, "B xatbosh — ochiq ilmning mazmuni."),
          S("Veri paylaşmanın akademik kariyere katkısı sınırlı kalmaktadır.", 4, "E xatbosh — mukofot tizimi. Ortiqcha: A va C.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Katıldığınız bir etkinliğin düzenleyicilerinden e-posta aldınız:\n\n«Değerli Ziyaretçimiz,\n\nGeçen hafta sonu düzenlediğimiz ‘Bilim Şenliği’ne katıldığınız için teşekkür ederiz.\n\nBu yıl şenliğimizi ilk kez açık havada, şehir parkında düzenledik. Bazı ziyaretçilerimiz atölyelerin çok kalabalık olduğunu, bazı deney gösterilerinin ise iyi duyulmadığını bildirdi. Siz şenlikte neler yaşadınız? Hangi etkinlikleri beğendiniz, gelecek yıl neleri değiştirmemizi istersiniz?\n\nSaygılarımızla,\nŞehir Bilim Merkezi Etkinlik Ekibi»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "E-pochtani oʻqing. Doʻstingiz Deniz’ga xat yozib, «Bilim Şenliği»da nimalar boʻlganini, nima yoqqanini aytib bering va keyingi yili birga borishni taklif qiling (taxminan 50 soʻz).",
        tr: "Arkadaşınız Deniz’e bir mektup yazınız. Bilim Şenliği’nde neler yaşadığınızı ve neleri beğendiğinizi anlatınız; gelecek yıl birlikte gitmeyi öneriniz.",
        m: "Merhaba Deniz! Geçen hafta sonu şehir parkındaki Bilim Şenliği’ne gittim. Robot atölyesine katıldım ve kendi elimle küçük bir robot yaptım. En çok gökyüzü gösterisini beğendim. Ama atölyeler çok kalabalıktı, bu yüzden biraz sırada bekledim. Gelecek yıl birlikte gidelim mi? Eminim sen de benim gibi çok eğlenirsin. Biletler de ucuzdu. Görüşmek üzere!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|deniz"], ["Nima boʻldi", "gittim|katıldım|yaptım|izledim|gördüm"], ["Yoqqan narsa", "beğendim|sevdim|güzel|eğlenceli|harika"], ["Taklif", "birlikte|gidelim|gelir misin|ister misin|beraber"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Bilim markazining tadbirlar jamoasiga rasmiy xat yozing: qaysi tadbirlar yoqqanini, qanday muammolar boʻlganini aytib, keyingi yil uchun takliflar bering (120–150 soʻz).",
        tr: "Şehir Bilim Merkezi Etkinlik Ekibine bir mektup yazınız. Beğendiğiniz etkinlikleri ve yaşadığınız sorunları anlatınız; gelecek yıl için önerilerde bulununuz.",
        m: "Sayın Şehir Bilim Merkezi Etkinlik Ekibi,\n\nE-postanız için teşekkür ederim. Bilim Şenliği’ne on yaşındaki oğlumla birlikte katıldık ve genel olarak çok memnun kaldık.\n\nÖzellikle robot atölyesi ve akşamki gökyüzü gözlemi harikaydı. Gönüllü üniversite öğrencilerinin her soruyu sabırla cevaplaması da oğlumun bilime olan ilgisini artırdı. Oğlum eve döndüğünde kendi deneylerini yapmak istediğini söyledi.\n\nBununla birlikte bazı sorunlar yaşadık. Robot atölyesine girebilmek için bir saatten fazla sırada bekledik. Ayrıca kimya gösterisinde ses sistemi yetersizdi; arka sıralarda oturanlar hiçbir şey duyamadı. Parkta dinlenmek için oturacak gölge bir yer de yoktu.\n\nGelecek yıl atölyeler için internetten saatli kayıt sistemi kurulmasını öneriyorum. Gösteriler için daha güçlü hoparlörler kullanılabilir ve dinlenme alanlarına tente kurulabilir. Böylece hem bekleme süreleri kısalacak hem de ziyaretçiler etkinliklerden çok daha fazla yararlanacaktır.\n\nŞenliğin her yıl düzenlenmesini dilerim.\n\nSaygılarımla,\nCan Yıldız",
        need: [["Rasmiy murojaat", "sayın|değerli|ekibi"], ["Yoqqan tadbirlar", "harika|memnun|beğendim|başarılı|ilgi"], ["Muammolar", "ne yazık ki|maalesef|bununla birlikte|sorun|bekledik|yetersiz|kalabalık"], ["Takliflar", "öner|rica|olmalı|gerek|kurulabilir|kullanılabilir"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Fan haqidagi onlayn muhokamada qatnashyapsiz. Savol: «Davlatlar koinot tadqiqotlariga katta pul ajratishi kerakmi yoki bu mablagʻ Yerdagi muammolarga sarflanishi kerakmi?» Fikringizni dalillar va misollar bilan post (blog) koʻrinishida yozing (180–200 soʻz).",
        tr: "Bilimi ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Devletler uzay araştırmalarına büyük bütçeler ayırmalı mı, yoksa bu kaynaklar dünyadaki sorunlara mı harcanmalı?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Uzaya harcanan para boşa mı gidiyor?\n\nMerhaba arkadaşlar! Bir fizik öğretmeni olarak bu konuda ben de fikrimi paylaşmak istiyorum.\n\nİlk bakışta, dünyada hâlâ açlık ve yoksulluk varken uzaya milyarlarca harcamak yanlış görünebilir. Bu parayla okullar, hastaneler ve temiz su kaynakları yapılabileceğini düşünenleri anlıyorum. Ayrıca uzay projeleri çoğu zaman yıllarca sürüyor, çok pahalıya mal oluyor ve sonuçları belirsiz olabiliyor.\n\nAncak bence uzay araştırmaları dünyadaki sorunlardan ayrı değil, aksine onların çözümüne katkı sağlıyor. Örneğin hava durumu tahminleri, orman yangınlarının erken tespiti ve tarımda ürün takibi, uydular sayesinde mümkün oluyor. Kuraklık yaşayan bir bölgedeki çiftçi, uydudan gelen verilerle ne zaman ekim yapacağına karar verebiliyor. Üstelik su arıtma sistemlerinden hafif protezlere kadar pek çok buluş, ilk olarak uzay çalışmaları için geliştirildi.\n\nBunun yanında uzay araştırmaları gençlere ilham veriyor. Pek çok öğrencim, bir roket fırlatışını izledikten sonra fiziğe ilgi duymaya başladı ve mühendis olmaya karar verdi. Bu merak, bir ülkenin geleceği için en değerli yatırımlardan biri.\n\nSonuç olarak, uzay bütçesini tamamen kesmek yerine onu akıllıca kullanmak gerektiğini düşünüyorum. Öncelik, insanların günlük hayatına doğrudan katkı sağlayan projelere verilmeli.\n\nSiz ne düşünüyorsunuz? Uzaya yatırım yapmak sizce bir lüks mü, yoksa bir ihtiyaç mı? Yorumlarda buluşalım!",
        need: [["Mavzu", "uzay|bütçe|araştırma"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Dalil va misol", "örneğin|mesela|çünkü|sayesinde|bu yüzden|nedeniyle"], ["Ikkinchi tomon", "ilk bakışta|öte yandan|buna karşın|ancak|bununla birlikte|oysa"], ["Oʻquvchiga murojaat", "siz ne düşünüyorsunuz|sizce|yorum|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Uchta savolga javob bering. Har biriga 30 soniya vaqt bor. Toʻliq gaplar bilan, misol keltirib gapiring.",
        qs: [
          { q: "Okulda en sevdiğiniz fen dersi hangisiydi? Neden?", kw: "fizik|kimya|biyoloji|ders|deney|öğretmen|sevdim|çünkü|laboratuvar|ilginç",
            m: "Okulda en sevdiğim ders biyolojiydi. Çünkü canlıların nasıl yaşadığını öğrenmek bana çok ilginç geliyordu. Öğretmenimiz bizi sık sık laboratuvara götürür, mikroskopla yaprakları incelerdik. O günlerden beri doğaya daha dikkatli bakıyorum." },
          { q: "Sizce hayatınızı en çok kolaylaştıran icat hangisi?", kw: "icat|telefon|internet|buzdolabı|çamaşır makinesi|araba|kolaylaştır|zaman|bence|çünkü",
            m: "Bence hayatımı en çok kolaylaştıran icat çamaşır makinesi. Annemin anlattığına göre eskiden çamaşırları elle yıkamak bütün bir günü alıyormuş. Şimdi ben bu zamanı kitap okumaya ya da ailemle vakit geçirmeye ayırabiliyorum." },
          { q: "Hiç bir bilim müzesini ya da bilim fuarını ziyaret ettiniz mi? Anlatır mısınız?", kw: "müze|fuar|ziyaret|gittim|gördüm|deney|robot|uzay|çocuk|ilginç|beğendim",
            m: "Evet, geçen yıl yeğenimle birlikte bir bilim müzesine gittik. Orada kendi elimizle deneyler yaptık ve kocaman bir dinozor iskeleti gördük. En çok planetaryum gösterisini beğendim; sanki gerçekten uzaydaymışım gibi hissettim." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["labdeney", "dogagozlem"], lv: "B1",
        d: "Ikki rasmga qarang va savollarga javob bering. Birinchi savolga 45 soniya, qolganlariga 30 soniyadan vaqt bor.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|laboratuvar|deney|doğa|çocuk|büyüteç|böcek|tüp|önlük|karşılaştır|farklı|birinci|ikinci",
            m: "İki resimde de bilimle ilgilenen çocuklar görüyorum. Birinci resimde beyaz önlüklü ve gözlüklü öğrenciler bir laboratuvarda deney yapıyor; ellerinde renkli sıvılarla dolu tüpler var. İkinci resimde ise bir çocuk bahçede elindeki büyüteçle bir yaprağın üzerindeki böceği inceliyor. Birinci resimdeki ortam daha düzenli ve resmî, ikincisi ise daha özgür ve doğal görünüyor." },
          { q: "Sizce çocuklar bilimi en iyi nerede öğrenir?", kw: "çocuk|bilim|öğren|doğa|laboratuvar|deney|merak|gözlem|dokun|bence|çünkü",
            m: "Bence çocuklar bilimi en iyi doğada öğrenir. Çünkü orada her şeye dokunabilir, gözlem yapabilir ve kendi sorularını sorabilirler. Merak, bilimin başlangıcıdır. Ama laboratuvar da önemli; çünkü orada bir deneyin nasıl yapılacağını öğrenirler." },
          { q: "Okullarda fen dersleri nasıl daha ilgi çekici hâle getirilebilir?", kw: "okul|fen|ders|deney|gezi|proje|video|soru|uygulama|öğrenci|bence|daha",
            m: "Bence fen derslerinde daha çok deney yapılmalı. Öğrenciler yalnızca kitaptan okumak yerine bir şeyi kendi elleriyle denemeli. Ayrıca müzelere ve fabrikalara geziler düzenlenebilir. Öğrencilerin kendi projelerini hazırlaması da derse ilgiyi artırır." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["mucit"], lv: "B2",
        d: "Rasmga qarang. Bir daqiqa tayyorlaning, keyin ikki daqiqa davomida uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce iyi bir mucidin hangi özellikleri olmalı?", "Çocukken bir şey icat etmeyi ya da yapmayı denediniz mi?", "Gençleri bilim ve teknolojiye yönlendirmek için neler yapılabilir?"],
            kw: "mucit|icat|robot|merak|sabır|hata|dene|çocukken|yaptım|atölye|okul|destek|proje|genç|ilham",
            m: "Resimde evinin garajını küçük bir atölyeye dönüştürmüş genç bir kız görüyorum. Masasında kablolar, aletler ve yarım kalmış bir robot var; gözlerinde büyük bir heyecan ve merak okunuyor. Bence iyi bir mucidin en önemli özelliği meraktır. Etrafındaki sorunları fark etmeli ve onlara çözüm aramalı. Bunun yanında sabırlı olmalı, çünkü bir buluş ilk denemede nadiren başarılı olur. Hatalardan korkmamak ve onlardan bir şeyler öğrenmek de çok önemli. Ben çocukken karton kutulardan ve eski oyuncak parçalarından bir araba yapmayı denemiştim. Arabam hiç çalışmadı, ama onu yaparken çok şey öğrendim ve babam bana her parçanın ne işe yaradığını anlattı. Bence gençleri bilime yönlendirmek için okullarda daha çok uygulamalı atölye olmalı. Bilim fuarları ve yarışmalar da onlara kendilerini gösterme fırsatı verir. Ayrıca başarılı bilim insanlarının hikâyeleri gençlere ilham verebilir. En önemlisi de ailelerin, çocuklarının sorularını sabırla cevaplaması ve meraklarını desteklemesi." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Fikrni ikki tomondan muhokama qiling va oʻz qarashingizni ayting. Jadvaldagi dalillardan foydalanishingiz mumkin.",
        qs: [
          { q: "«Genetiği değiştirilmiş gıdaların üretimi ve satışı serbest bırakılmalı mı?»",
            pro: ["Kuraklığa ve hastalıklara dayanıklı ürünler açlıkla mücadeleye katkı sağlar.", "Daha az ilaç kullanımı gerektirerek doğayı korur.", "Besin değeri artırılmış ürünler sağlığa yararlı olabilir."],
            con: ["Uzun vadeli sağlık etkileri henüz tam olarak bilinmiyor.", "Biyolojik çeşitliliği azaltabilir.", "Tohum üretimi birkaç büyük şirketin tekeline girebilir."],
            kw: "genetik|gıda|ürün|kuraklık|açlık|ilaç|sağlık|risk|çeşitlilik|şirket|tohum|denetim|etiket|bence|öte yandan",
            m: "Genetiği değiştirilmiş gıdalar, bilimin sunduğu fırsatlarla taşıdığı riskler arasındaki dengeyi sorgulatan tartışmalı bir konu. Bu ürünlerin serbest bırakılmasını savunanlar, kuraklığa ve hastalıklara dayanıklı bitkilerin açlıkla mücadelede büyük bir rol oynayabileceğini söylüyor. Gerçekten de iklim değişikliği nedeniyle pek çok bölgede hasat azalırken, daha az suyla yetişebilen ürünler hayati önem taşıyabilir. Ayrıca zararlılara dayanıklı bitkiler daha az tarım ilacı gerektirdiği için doğanın korunmasına da katkı sağlayabilir. Öte yandan karşı çıkanların kaygıları da göz ardı edilemez. Bu ürünlerin insan sağlığı üzerindeki uzun vadeli etkileri henüz tam olarak bilinmiyor. Tek tip ürünlerin yaygınlaşması biyolojik çeşitliliği azaltabilir. Belki de en önemlisi, patentli tohumların birkaç büyük şirketin elinde toplanması, küçük çiftçileri bu şirketlere bağımlı hâle getirebilir. Bana göre bu ürünleri tamamen yasaklamak da tamamen serbest bırakmak da doğru değil. Her ürün bağımsız bilim insanlarınca ayrı ayrı test edilmeli, tüketicilerin bilinçli seçim yapabilmesi için ürünler açıkça etiketlenmeli. Kısacası bilimden korkmak yerine, onu sıkı bir denetimle kullanmak gerekiyor." }
        ]
      }
    ]
  }
};
