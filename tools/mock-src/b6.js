// 6. Bilet — «Yapay zekâ» (2026-12-08). Our own ticket on the frame of b1–b4; tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b6", tr: "6. Bilet", uz: "6-bilet · Sunʼiy intellekt",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savollarni tinglang (har biri ikki marta). Har bir savolga mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Geçen hafta telefonuma indirdim, çok beğendim.", "Genellikle yabancı makaleleri özetletmek için.", "Uygulama tamamen ücretsiz, sen de indirebilirsin."], 1,
            "Savol: «Bu yapay zekâ uygulamasını en çok ne için kullanıyorsun?» (bu ilovadan koʻproq nima uchun foydalanasan?) — maqsad: maqolalarni qisqartirish: B.", { audio: ask("Ayşe", "f", "Bu yapay zekâ uygulamasını en çok ne için kullanıyorsun?") }),
          Q(Q1, ["Her zaman başka kaynaklardan kontrol ederim.", "Robot bana çok hızlı cevap verdi.", "Evet, dün onunla uzun uzun konuştum, çok eğlendim."], 0,
            "Savol: «Sohbet robotunun verdiği bilgilere güveniyor musun?» (chat-botning maʼlumotlariga ishonasanmi?) — A: har doim boshqa manbalardan tekshiraman.", { audio: ask("Can", "m", "Sohbet robotunun verdiği bilgilere güveniyor musun?") }),
          Q(Q1, ["Işıkları sesimle açıp kapatabiliyorum.", "Elektrik faturamız epey düştü.", "Geçen ay taşınır taşınmaz kurduk."], 2,
            "Savol: «Akıllı ev sisteminiz ne zaman kuruldu?» (aqlli uy tizimi qachon oʻrnatildi?) — vaqt: koʻchib kelishimiz bilan oʻtgan oy: C.", { audio: ask("Oya", "f", "Akıllı ev sisteminiz ne zaman kuruldu?") }),
          Q(Q1, ["İşime her sabah otobüsle gidiyorum, yarım saat sürüyor.", "Sanmıyorum; o rutin işleri yapar, ben yaratıcı işlere odaklanırım.", "Yeni bir iş arıyorum ama henüz uygun bir şey bulamadım."], 1,
            "Savol: «Sence yapay zekâ senin işini elinden alır mı?» (sunʼiy intellekt ishingni tortib oladimi?) — B: yoʻq, u bir xil ishlarni qiladi, men ijodiy ishga eʼtibor beraman.", { audio: ask("Cem", "m", "Sence yapay zekâ senin işini elinden alır mı?") }),
          Q(Q1, ["Harita güncel değilmiş; yeni açılan köprüyü göstermiyordu.", "Yolculuk tam üç saat sürdü, çok yorulduk.", "Bir dahaki sefere navigasyon yerine trenle gitmeyi düşünüyorum."], 0,
            "Savol: «Navigasyon uygulaması seni neden yanlış yola soktu?» (navigator nega adashtirdi?) — sabab: xarita yangilanmagan: A.", { audio: ask("Ece", "f", "Navigasyon uygulaması seni neden yanlış yola soktu?") }),
          Q(Q1, ["Programı kardeşim önerdi, o da işinde kullanıyor.", "Denedim; çeviriler o kadar iyi ki ağzım açık kaldı.", "Çeviri yaparken hâlâ kâğıt sözlük kullanıyorum."], 1,
            "Savol: «Yeni çeviri programını denedin mi, nasıl buldun?» (yangi tarjima dasturini sinab koʻrdingmi?) — «ağzım açık kaldı» — hayratdan ogʻzim ochilib qoldi: B.", { audio: ask("Tolga", "m", "Yeni çeviri programını denedin mi, nasıl buldun?") }),
          Q(Q1, ["Fotoğraf makinem çok eski, yenisini alacağım.", "Bu fotoğrafları geçen yaz tatilde birlikte çektik.", "Hiç kimse; bir uygulama otomatik olarak düzenledi."], 2,
            "Savol: «Fotoğrafları kim düzenledi? Çok profesyonel görünüyor.» (suratlarni kim tahrir qildi?) — hech kim, ilova avtomatik: C. B suratga olinganini aytadi, tahrirni emas.", { audio: ask("Gül", "f", "Fotoğrafları kim düzenledi? Çok profesyonel görünüyor.") }),
          Q(Q1, ["Çocuklarım bu yıl ikisi de ilkokula başladı.", "Ekranımızı geçen yıl daha büyüğüyle değiştirdik.", "Endişeleniyorum, bu yüzden günde bir saatle sınırladık."], 2,
            "Savol: «Çocuklarının ekran başında bu kadar vakit geçirmesinden endişelenmiyor musun?» (bolalaring ekran qarshisida koʻp vaqt oʻtkazishidan xavotir olmaysanmi?) — C: xavotirdaman, kuniga bir soat bilan cheklaganmiz.", { audio: ask("Kaan", "m", "Çocuklarının ekran başında bu kadar vakit geçirmesinden endişelenmiyor musun?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B1", o: DY,
        d: "Kasalxonadagi sunʼiy intellekt tizimi haqidagi yangilikni tinglang. Har bir gap eshitganingizga koʻra toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Spiker: "f" }, [
          L("Spiker", "Şimdi sağlık haberlerine geçiyoruz."),
          L("Spiker", "Şehrimizdeki devlet hastanesi, göğüs röntgenlerini inceleyen yapay zekâ destekli bir sistemi altı aydır deneme amaçlı kullanıyor."),
          L("Spiker", "Sistem her röntgeni birkaç saniye içinde değerlendiriyor ve şüpheli bulguları doktorlar için işaretliyor."),
          L("Spiker", "Hastane yöneticilerine göre bu sayede raporların hazırlanma süresi iki günden yarım güne indi."),
          L("Spiker", "Ancak yetkililer, kesin kararı her zaman bir uzman doktorun verdiğinin altını çiziyor; sistem yalnızca yardımcı bir araç olarak kullanılıyor."),
          L("Spiker", "Deneme süresince sistemin, doktorların ilk incelemede gözden kaçırdığı on iki erken evre vakayı fark ettiği bildirildi."),
          L("Spiker", "Öte yandan sistem bazı sağlıklı hastalarda da yanlış alarm verdi; bu nedenle doktorlar her işareti tek tek kontrol ediyor."),
          L("Spiker", "Hasta verilerinin gizliliği konusunda ise görüntülerin isimsiz hâle getirildiği ve hastane dışına çıkarılmadığı açıklandı."),
          L("Spiker", "Sistemin önümüzdeki yıl ildeki üç hastanede daha kullanılması planlanıyor.")
        ]),
        qs: [
          S("Sistem hastanede bir yıldan uzun süredir kullanılmaktadır.", 1, "Yanlış: tizim «altı aydır» — olti oydan beri sinovda."),
          S("Sistem sayesinde raporların hazırlanma süresi kısalmıştır.", 0, "Doğru: hisobot muddati ikki kundan yarim kunga tushgan."),
          S("Hastaya kesin tanıyı yapay zekâ sistemi koymaktadır.", 1, "Yanlış: «kesin kararı her zaman bir uzman doktor» beradi, tizim faqat yordamchi."),
          S("Sistem, doktorların ilk incelemede fark etmediği bazı vakaları tespit etmiştir.", 0, "Doğru: shifokorlar eʼtibordan qochirgan 12 ta erta bosqich holatini topgan."),
          S("Doktorlar, sistemin işaretlediği vakaları ayrıca kontrol etmektedir.", 0, "Doğru: yolgʻon signallar sababli shifokorlar har bir belgini birma-bir tekshiradi."),
          S("Sistemin gelecek yıl ülkedeki bütün hastanelerde kullanılması planlanmaktadır.", 1, "Yanlış: faqat viloyatdagi yana uchta kasalxonada.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Toʻrt kishining sunʼiy intellekt bilan bogʻliq tajribasini tinglang. Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkita sarlavha ortiqcha.",
        o: ["Yapay zekâ sayesinde kazanılan zaman", "Makineye fazla güvenmenin bedeli", "Yaratıcılıkta yeni bir ortak", "Kişisel verilerin korunması kaygısı", "Yapay zekânın dil öğrenmeye katkısı", "Robotların fabrikalarda işçilerin yerini alması"],
        audio: A({ Leyla: "f", Burak: "m", Selma: "f", Emre: "m" }, [
          L("Leyla", "Geçen ay bir sunum hazırlarken istatistikleri bir sohbet robotundan aldım. Rakamlar o kadar ikna edici görünüyordu ki kontrol etmeye gerek duymadım. Toplantıda müdürümüz bir rakamın kaynağını sorunca cevap veremedim; sonradan o istatistiğin hiç var olmadığını öğrendim. O gün çok mahcup oldum. Artık yapay zekâdan aldığım her bilgiyi mutlaka güvenilir bir kaynaktan doğruluyorum."),
          L("Burak", "Ben bir müzisyenim ve uzun süre yapay zekâya mesafeli durdum. Ama bir gün bir melodide tıkanıp kaldım. Uygulamadan bu melodiye farklı devamlar önermesini istedim. Önerilerin hiçbirini olduğu gibi kullanmadım, ama biri aklıma bambaşka bir fikir getirdi. Şimdi onu bir rakip değil, fikir alışverişi yaptığım bir çalışma arkadaşı gibi görüyorum."),
          L("Selma", "Bir muhasebe bürosunda çalışıyorum. Eskiden faturaları tek tek bilgisayara girmek günde üç saatimi alırdı. Şirketimiz faturaları okuyup sisteme otomatik olarak işleyen bir program kullanmaya başladı. Ben de artık o saatleri müşterilerle görüşmeye ve onlara danışmanlık yapmaya ayırıyorum. İşim hem daha keyifli hem de daha verimli hâle geldi."),
          L("Emre", "Akıllı saatim uykumu, nabzımı, hatta kaç adım attığımı kaydediyor. Bir gün bir sigorta şirketinden bana özel bir teklif geldi ve teklifte spor alışkanlıklarımdan söz ediliyordu. Bu bilgileri nereden öğrendiklerini düşününce tüylerim diken diken oldu. Uygulamanın gizlilik ayarlarını açtığımda verilerimin başka şirketlerle paylaşıldığını gördüm. Hemen paylaşımların hepsini kapattım.")
        ]),
        qs: [
          S("1. konuşmacı (Leyla)", 1, "Leyla chat-bot bergan statistikani tekshirmagan, u esa mavjud boʻlmagan ekan: B — mashinaga haddan tashqari ishonishning narxi."),
          S("2. konuşmacı (Burak)", 2, "Burak musiqachi: ilova takliflaridan yangi gʻoya olgan, uni ish hamkoridek koʻradi: C — ijodda yangi hamkor."),
          S("3. konuşmacı (Selma)", 0, "Selma kuniga uch soat schyotlarni kiritardi, endi dastur qiladi, u esa mijozlar bilan ishlaydi: A — tejalgan vaqt."),
          S("4. konuşmacı (Emre)", 3, "Emre aqlli soati maʼlumotlari boshqa kompaniyalarga uzatilganini koʻrgan: D — shaxsiy maʼlumotlar xavotiri. Ortiqcha: E va F.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Texnologiya yarmarkasidagi yoʻl tushuntirishini tinglang. Krokida har bir joy qaysi harf bilan belgilanganini tanlang (A–H). Uchta harf ortiqcha.",
        map: {
          w: 370, h: 200,
          gate: { t: "Giriş Kapısı", x: 147, y: 182, w: 76, h: 16 },
          paths: [[185, 182, 185, 40], [30, 100, 340, 100]],
          named: [{ t: "Konferans Salonu", x: 130, y: 6, w: 110, h: 30, fs: 8 }],
          marks: [{ t: "Danışma", x: 185, y: 150, r: 15 }],
          boxes: [
            { l: "A", x: 16, y: 10, w: 100, h: 40 }, { l: "B", x: 16, y: 56, w: 100, h: 36 },
            { l: "C", x: 16, y: 112, w: 100, h: 64 }, { l: "D", x: 254, y: 10, w: 100, h: 40 },
            { l: "E", x: 254, y: 56, w: 100, h: 36 }, { l: "F", x: 254, y: 112, w: 100, h: 64 },
            { l: "G", x: 130, y: 50, w: 40, h: 40 }, { l: "H", x: 206, y: 112, w: 40, h: 40 }
          ],
          img: { src: "img/mock/b6-kroki.jpg", w: 1000, h: 562, alt: "Kroki: Giriş Kapısı, Danışma, Ana Koridor, Yan Koridor, Konferans Salonu; A–H harfli salonlar" }
        },
        audio: A({ "Görevli": "m" }, [
          L("Görevli", "Teknoloji fuarına hoş geldiniz! Şu anda giriş kapısının hemen önündeki danışma masasındasınız. Ana koridorun sonunda gördüğünüz yer konferans salonu."),
          L("Görevli", "Danışmanın hemen sağındaki küçük stant robotik alanı; orada öğrencilerin yaptığı robotları deneyebilirsiniz."),
          L("Görevli", "Ana koridorda ilerleyip ilk kavşakta sola dönün; koridorun sonunda, sol tarafınızda kalan büyük salon akıllı ev teknolojilerine ayrıldı."),
          L("Görevli", "Kavşaktan sağa dönüp koridorun sonuna kadar giderseniz, sağ tarafınızdaki büyük salonda oyun ve sanal gerçeklik alanını bulursunuz."),
          L("Görevli", "Kavşaktan dümdüz devam edip konferans salonuna doğru yürürken hemen solunuzdaki küçük stant ise yapay zekâ girişimlerine ait."),
          L("Görevli", "Son olarak sağlık teknolojileri, konferans salonunun sağında, fuarın sağ üst köşesindeki stantta. Saat on dörtte konferans salonunda yapay zekâ ve etik konulu bir panel var; kaçırmayın!")
        ]),
        qs: [
          S("Robotik alanı", 7, "«Danışmanın hemen sağındaki küçük stant» — maʼlumot stolining darhol oʻng tomonida: H."),
          S("Akıllı ev teknolojileri", 2, "Chorrahada chapga (gʻarbga) burilib yoʻlak oxirigacha — chap tomondagi katta zal (janub): C."),
          S("Oyun ve sanal gerçeklik", 5, "Chorrahadan oʻngga (sharqqa) — yoʻlak oxirida oʻng tomondagi katta zal (janub): F."),
          S("Yapay zekâ girişimleri", 6, "Chorrahadan toʻgʻri konferensiya zaliga qarab yurganda darhol chapdagi kichik stend: G."),
          S("Sağlık teknolojileri", 3, "Konferensiya zalining oʻng tomonida, yarmarkaning oʻng yuqori burchagida: D. Ortiqcha: A, B, E.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Uchta suhbatni tinglang (har biri ikki marta). Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Öğretmen ödevden neden şüphelenmiştir?",
            ["Ödev teslim tarihinden sonra gönderildiği için", "Bazı paragraflar öğrencinin üslubuna benzemediği için", "Ödevde çok fazla dil bilgisi hatası olduğu için"], 1,
            "«Dil çok akıcı, ama bazı paragraflar senin üslubuna hiç benzemiyor»: B.",
            { h: "1-suhbat · Uy vazifasida sunʼiy intellekt", audio: A({ "Elif Hoca": "f", Kerem: "m" }, [
              L("Elif Hoca", "Kerem, ödevini okudum. Dil çok akıcı, ama bazı paragraflar senin üslubuna hiç benzemiyor. Yapay zekâ kullandın mı?"),
              L("Kerem", "Açıkçası evet hocam. Ama metni ona yazdırmadım; önce kendim yazdım, sonra dil bilgisi hatalarımı düzeltmesini istedim. Galiba bazı cümleleri de baştan yazmış."),
              L("Elif Hoca", "Yapay zekâ kullanmak yasak değil, ama bunu ödevin sonunda belirtmen gerekiyordu. Okulumuzun kuralı bu."),
              L("Kerem", "Bilmiyordum, özür dilerim. Ne yapmamı istersiniz?"),
              L("Elif Hoca", "Ödevi bu hafta sonuna kadar kendi cümlelerinle yeniden teslim et. Hangi aracı nasıl kullandığını da kısa bir notla açıkla. Sonra derste bana sözlü olarak da anlatırsın."),
              L("Kerem", "Tamam hocam, teşekkür ederim.")
            ]) }),
          Q("Öğretmen öğrenciden ne istemektedir?",
            ["Ödevi yeniden yazıp kullandığı aracı açıklamasını", "Yapay zekâyı bir daha hiç kullanmamasını", "Ödevi bir arkadaşıyla birlikte hazırlamasını"], 0,
            "«Kendi cümlelerinle yeniden teslim et… hangi aracı nasıl kullandığını açıkla»: A. Sunʼiy intellekt taqiqlanmagan."),
          Q("Kadın, sanal asistandan neden şikâyetçidir?",
            ["Asistanın şifresini kendisine sormadan değiştirmiş olması", "Asistanın ona hesabıyla ilgili yanlış bakiye bilgisi vermesi", "Asistanın aynı soruları sorup onu bir insana yönlendirmemesi"], 2,
            "«Sürekli aynı soruları soruyor, bir türlü bir insanla görüşemedim»: C.",
            { h: "2-suhbat · Bank mijozlar xizmati", audio: A({ "Görevli": "m", Ece: "f" }, [
              L("Görevli", "Akıllı Banka müşteri hizmetleri, buyurun."),
              L("Ece", "Merhaba. Kartımdan bilmediğim bir ödeme çekilmiş. Yarım saattir sanal asistanınızla yazışıyorum, ama sürekli aynı soruları soruyor; bir türlü bir insanla görüşemedim."),
              L("Görevli", "Yaşadığınız sorun için özür dileriz. Sanal asistanımız şifre ve bakiye gibi basit işlemler için tasarlandı; şüpheli işlemlerde sizi bize yönlendirmesi gerekiyordu. Durumu teknik ekibimize ileteceğim."),
              L("Ece", "Teşekkür ederim. Peki o ödeme ne olacak?"),
              L("Görevli", "Kartınızı güvenlik amacıyla şimdi geçici olarak kullanıma kapatıyorum. İtiraz kaydınızı da oluşturdum; inceleme on iş günü içinde sonuçlanacak. Yeni kartınız üç gün içinde adresinize gelecek."),
              L("Ece", "Anladım. Umarım bir daha böyle bir şey yaşamam.")
            ]) }),
          Q("Görevli hangi işlemi hemen yapmıştır?",
            ["Ödenen parayı müşteriye iade etmiştir.", "Kartı geçici olarak kullanıma kapatmıştır.", "Müşteriyi bankanın şubesine davet etmiştir."], 1,
            "«Kartınızı… şimdi geçici olarak kullanıma kapatıyorum»: B. Pul qaytarilmagan — eʼtiroz 10 ish kunida koʻriladi."),
          Q("Murat Bey’e göre sürücüsüz araçların önündeki asıl engel nedir?",
            ["Yazılımın beklenmedik durumları yorumlamakta zorlanması", "Araçların çok pahalı olması ve az sayıda üretilmesi", "İnsanların bu araçlara binmekten korkması ve çekinmesi"], 0,
            "«Asıl sorun teknoloji değil, belirsiz durumlar» — bolaning yoʻlga chiqishi, politsiyaning qoʻl ishorasi: A.",
            { h: "3-suhbat · Haydovchisiz avtomobillar", audio: A({ Sunucu: "f", "Murat Bey": "m" }, [
              L("Sunucu", "Murat Bey, sürücüsüz otomobillerin şehir trafiğinde yaygınlaşması ne kadar zaman alacak?"),
              L("Murat Bey", "Teknik olarak bu araçların büyük kısmı bugün de kendi kendine gidebiliyor. Ama asıl sorun teknoloji değil, belirsiz durumlar: bir çocuğun aniden yola fırlaması ya da bir trafik polisinin el işaretiyle yön göstermesi gibi."),
              L("Sunucu", "Yani yazılım bu tür durumları henüz tam olarak yorumlayamıyor."),
              L("Murat Bey", "Aynen öyle. Bir de hukuki boyut var: bir kaza olduğunda sorumlu kim olacak? Araç sahibi mi, üretici mi, yazılımı yapan şirket mi? Yasalar bu soruya henüz net bir cevap vermiyor."),
              L("Sunucu", "Peki bu araçları ilk nerede göreceğiz?"),
              L("Murat Bey", "Bence önce limanlar, havalimanları ve büyük depolar gibi kapalı alanlarda. Bu alanlarda yayalar az ve rotalar belli olduğu için risk çok daha düşük.")
            ]) }),
          Q("Murat Bey, sürücüsüz araçların ilk olarak nerelerde kullanılacağını düşünmektedir?",
            ["Şehir merkezlerindeki kalabalık caddelerde", "Okul servislerinde ve toplu taşıma otobüslerinde", "Yayaların az, rotaların belli olduğu kapalı alanlarda"], 2,
            "Portlar, aeroportlar, omborlar — piyodalar kam, yoʻnalishlar maʼlum: C.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Sunʼiy intellektdagi xolislik muammosi haqidagi maʼruzani tinglang. Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Mehmet Bey": "m" }, [
          L("Mehmet Bey", "Bugün yapay zekâ sistemlerinin belki de en az konuşulan ama en önemli sorunlarından birini ele alacağız: algoritmik ön yargı."),
          L("Mehmet Bey", "Yaygın bir yanılgıya göre makineler tarafsızdır; çünkü duyguları yoktur ve yalnızca verilere dayanarak karar verirler."),
          L("Mehmet Bey", "Oysa sorun tam da buradadır: makine öğrenmesi sistemleri geçmişte üretilmiş verilerden öğrenir ve bu veriler toplumdaki eşitsizlikleri de içinde taşır."),
          L("Mehmet Bey", "Bir örnek vereyim. Bir şirket, iş başvurularını değerlendirmek için geçmiş on yılın işe alım kayıtlarıyla bir sistem eğitti. O dönemde teknik pozisyonlara çoğunlukla erkekler alındığı için sistem, kadın adayların özgeçmişlerini sistematik olarak daha düşük puanladı."),
          L("Mehmet Bey", "Dikkat edin: kimse sisteme kadınları elemesini söylememişti; sistem bu örüntüyü verilerden kendiliğinden çıkardı."),
          L("Mehmet Bey", "Şirket sorunu fark edince cinsiyet bilgisini verilerden sildi, ama bu da yetmedi; çünkü sistem bazı okulların ve kulüplerin isimlerinden cinsiyeti dolaylı olarak tahmin edebiliyordu."),
          L("Mehmet Bey", "Bu durum bize önemli bir ders veriyor: ön yargıyı yalnızca bir değişkeni silerek ortadan kaldıramayız."),
          L("Mehmet Bey", "Peki çözüm ne? Birincisi, eğitim verilerinin farklı toplumsal grupları dengeli biçimde temsil etmesi gerekir. İkincisi, sistemler kullanıma sunulmadan önce farklı gruplar için ayrı ayrı test edilmelidir."),
          L("Mehmet Bey", "Üçüncüsü ve belki de en önemlisi, insan hayatını doğrudan etkileyen kararlarda son sözün bir insanda olması ve kararın gerekçesinin açıklanabilir olmasıdır."),
          L("Mehmet Bey", "Unutmayalım ki algoritmalar bir aynadır; bize çoğu zaman kendi ön yargılarımızı daha büyük bir ölçekte gösterirler.")
        ]),
        qs: [
          Q("Konuşmacıya göre «makineler tarafsızdır» düşüncesi neden yanıltıcıdır?",
            ["Makinelerin de insanlar gibi duygulara ve fikirlere sahip olması", "Sistemler, toplumsal eşitsizlikleri içeren geçmiş verilerden öğrendiği için", "Makinelerin çok az ve güncelliğini yitirmiş veriyle çalışması"], 1,
            "«Geçmişte üretilmiş verilerden öğrenir ve bu veriler toplumdaki eşitsizlikleri de içinde taşır»: B."),
          Q("Örnekteki işe alım sistemi kadın adayları neden düşük puanlamıştır?",
            ["Şirket yöneticileri sisteme açıkça böyle bir talimat verdiği için", "Kadın adayların başvuru formlarını eksik ve hatalı doldurması", "Geçmişte teknik pozisyonlara çoğunlukla erkekler alındığı için"], 2,
            "Oʻtgan oʻn yilda texnik lavozimlarga asosan erkaklar olingan, tizim shu qolipni oʻrgangan: C. «Kimse sisteme… söylememişti» — A notoʻgʻri."),
          Q("Cinsiyet bilgisinin verilerden silinmesi sorunu neden çözmemiştir?",
            ["Sistem cinsiyeti başka bilgilerden dolaylı olarak çıkarabildiği için", "Silme işlemi teknik olarak imkânsız ve çok pahalı olduğu için", "Adaylar cinsiyetlerini özgeçmişlerine yeniden ve açıkça yazdığı için"], 0,
            "Tizim maktab va klub nomlaridan jinsni bilvosita taxmin qilgan: A."),
          Q("Konuşmacının örnekten çıkardığı ders hangisidir?",
            ["Yapay zekâ işe alımda hiçbir zaman kullanılmamalıdır.", "Ön yargı, tek bir değişkeni silmekle ortadan kalkmaz.", "Teknik işlerde erkek adaylar daha başarılıdır."], 1,
            "«Ön yargıyı yalnızca bir değişkeni silerek ortadan kaldıramayız»: B."),
          Q("Aşağıdakilerden hangisi konuşmacının önerdiği çözümlerden biri değildir?",
            ["Sistemlerin farklı gruplar için ayrı ayrı test edilmesi", "Önemli kararlarda son sözün bir insanda olması", "Yapay zekâ sistemlerinin tamamen yasaklanması"], 2,
            "Notiq muvozanatli maʼlumot, alohida sinov va soʻnggi soʻz insonda boʻlishini taklif qiladi; taqiqlashni emas: C."),
          Q("Konuşmacı algoritmaları neden bir aynaya benzetmektedir?",
            ["Toplumun ön yargılarını daha büyük bir ölçekte yansıttıkları için", "Her kullanıcıya ve her ülkeye farklı sonuçlar gösterdikleri için", "Zamanla kendi hatalarını görüp kendileri düzelttikleri için"], 0,
            "«Bize çoğu zaman kendi ön yargılarımızı daha büyük bir ölçekte gösterirler»: A.")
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
        title: "Akıllı Asistanlar Hayatımızda",
        text: "Birkaç yıl öncesine kadar bilim kurgu filmlerinde gördüğümüz sesli asistanlar, bugün pek çok evin (1) ___ bir parçası oldu. Mutfakta yemek yaparken tarif sormak, sabah alarmı kurmak ya da en sevdiğimiz şarkıyı çaldırmak için artık bir düğmeye (2) ___ bile gerek yok.\n\nBu asistanlar, söylediklerimizi anlamak için büyük miktarda veriyle (3) ___ yapay zekâ modellerini kullanıyor. Ne kadar çok kullanırsak alışkanlıklarımızı o kadar iyi öğreniyorlar. Örneğin her sabah aynı saatte haberleri dinleyen birine, bir süre sonra haber bültenini kendiliğinden önerebiliyorlar.\n\nAncak bu kolaylığın bir (4) ___ de var. Asistanların bizi duyabilmesi için sürekli dinleme modunda olması, pek çok kişide gizlilik kaygısı yaratıyor. Uzmanlar, ses kayıtlarının saklanıp saklanmadığını cihazın ayarlarından düzenli olarak (5) ___ öneriyor.\n\nYaşlılar ve görme engelliler için ise sesli asistanlar gerçek bir (6) ___ niteliği taşıyor. İlaç saatlerini hatırlatan, telefonla arama yapan ve gazete haberlerini okuyan bir asistan, onların hayatını önemli ölçüde kolaylaştırıyor.",
        o: ["eğitilmiş", "yardımcı", "dokunmak", "vazgeçilmez", "kontrol etmeyi", "eskimiş", "bedeli", "basmaya"],
        qs: [
          S("1. boşluk", 3, "«Pek çok evin vazgeçilmez bir parçası» — koʻp uylarning ajralmas qismi."),
          S("2. boşluk", 7, "«Bir düğmeye basmaya bile gerek yok» — «gerek yok» oldidan -maya shakli kerak: «basmaya». «Dokunmak» shakli mos emas."),
          S("3. boşluk", 0, "«Büyük miktarda veriyle eğitilmiş yapay zekâ modelleri» — katta maʼlumot bilan oʻrgatilgan modellar."),
          S("4. boşluk", 6, "«Bu kolaylığın bir bedeli de var» — bu qulaylikning narxi ham bor: keyin maxfiylik xavotiri."),
          S("5. boşluk", 4, "«Düzenli olarak kontrol etmeyi öneriyor» — muntazam tekshirishni tavsiya qiladi."),
          S("6. boşluk", 1, "«Gerçek bir yardımcı niteliği taşıyor» — haqiqiy yordamchi. Ortiqcha: «dokunmak», «eskimiş».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Vaziyatlarni (A–J) va eʼlonlarni (7–14) oʻqing. Har bir eʼlonga mos vaziyatni tanlang. Har biri bir marta ishlatiladi, ikkitasi ortiqcha.",
        o: [
          "Bilgisayarım çöktü ve içinde tezimin tek kopyası vardı; ne yapacağımı bilmiyorum.",
          "Gün boyu ekrana bakmaktan gözlerim ve zihnim yoruldu; birkaç gün her şeyden uzaklaşmak istiyorum.",
          "Babam yetmiş yaşında; telefonla gelen sahte kampanya mesajlarına kanmasından korkuyoruz.",
          "Yeni bir dizüstü bilgisayar almak istiyorum, ama hangi modelin bana uygun olduğunu bilmiyorum.",
          "Muhasebeciyim, ama mesleğimi değiştirip yazılımcı olmak istiyorum; sıfırdan başlamam gerek.",
          "Oğlum ve arkadaşları okulda bir robot yaptı; onu başka okulların robotlarıyla karşılaştırmak istiyorlar.",
          "Akşamları evde değilken ısıtmayı ve ışıkları telefonumdan kontrol etmek istiyorum.",
          "Kızım için çocuklara uygun, eğitici bir tablet oyunu arıyorum.",
          "İki dil biliyorum; çevirmenliğin yapay zekâyla nasıl değiştiğini öğrenip bu alanda çalışmak istiyorum.",
          "Yapay zekâyla verilen kararların adil olup olmadığını uzmanlardan dinlemek istiyorum."
        ],
        qs: [
          S("KODLAMA KAMPI — Hiç programlama bilmeyenler için on iki haftalık yoğun yazılım eğitimi. Hafta içi akşamları ve cumartesi günleri. Mezunlarımıza iş bulma desteği!", 4, "Dasturlashni bilmaydiganlar uchun 12 haftalik kurs — kasbini oʻzgartirmoqchi boʻlgan buxgalter: E."),
          S("YAŞLILAR İÇİN DİJİTAL OKURYAZARLIK — Akıllı telefon kullanmayı, görüntülü arama yapmayı ve dolandırıcılara karşı korunmayı öğrenin. 60 yaş üstüne ücretsiz.", 2, "Firibgarlardan himoyalanish, 60 yoshdan oshganlar — yolgʻon xabarlarga aldanishidan qoʻrqilgan 70 yoshli ota: C."),
          S("VERİ KURTARMA MERKEZİ — Bozulan diskler, silinen fotoğraflar, çalışmayan telefonlar. Verilerinizi kurtaramazsak ücret almıyoruz!", 0, "Maʼlumotni tiklash — kompyuteri buzilib, dissertatsiyasining yagona nusxasi qolib ketgan odam: A."),
          S("YAPAY ZEKÂ VE ETİK SÖYLEŞİSİ — Algoritmalar adil mi? Hukukçu ve mühendis konuklarımızla tartışıyoruz. Cuma 19.00, Kültür Merkezi. Katılım ücretsiz.", 9, "Algoritmlar adolatlimi — sunʼiy intellekt qarorlari haqida mutaxassislarni tinglamoqchi boʻlgan odam: J."),
          S("AKILLI EV KURULUMU — Işıklarınızı, ısıtmanızı ve güvenlik kameralarınızı tek uygulamadan yönetin. Ücretsiz keşif, aynı gün kurulum.", 6, "Chiroq va isitishni bitta ilovadan boshqarish — uyda boʻlmaganda telefondan boshqarmoqchi boʻlgan odam: G."),
          S("ÇEVİRİ ATÖLYESİ — Makine çevirisi editörlüğüne giriş: yapay zekânın yaptığı çevirileri nasıl kontrol eder ve düzeltiriz? Dil bilen herkese açık, sertifikalı.", 8, "Mashina tarjimasini tahrirlash — ikki til biladigan va tarjimonlikda ishlamoqchi boʻlgan odam: I."),
          S("ROBOTİK YARIŞMASI — Lise öğrencileri, kendi robotlarınızla şehir finaline katılın! Kayıtlar okul öğretmenleri aracılığıyla yapılır. Birincilere yurt dışı gezisi.", 5, "Robotlar musobaqasi — oʻz robotini boshqa maktablarnikiga solishtirmoqchi boʻlgan oʻquvchilar: F."),
          S("DİJİTAL DETOKS KAMPI — Telefonsuz, internetsiz üç gün: doğa yürüyüşleri, meditasyon ve el sanatları. Ekran yorgunluğuna son!", 1, "Telefon va internetsiz uch kun — ekrandan charchagan odam: B. Ortiqcha: D va H.")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Oltita xatboshini (I–VI) oʻqing va har biriga mos sarlavhani tanlang (A–H). Har bir sarlavha bir marta ishlatiladi, ikkitasi ortiqcha.",
        title: "Yapay Zekâ Gündelik Hayatı Nasıl Değiştiriyor?",
        o: ["Sağlıkta Erken Teşhis", "Tarımda Akıllı Çözümler", "Kişiselleştirilmiş Eğitim Deneyimi", "Uzay Turizminin Geleceği", "Ulaşımda Trafik Yönetimi", "Sanatta İnsan ve Makine İş Birliği", "Enerji Tüketiminin Akıllıca Yönetimi", "Antik Çağda Otomatik Makineler"],
        qs: [
          S("Radyoloji, yapay zekânın en hızlı geliştiği alanlardan biri. Binlerce röntgen ve tomografi görüntüsüyle eğitilen sistemler, bazı kanser türlerinin belirtilerini insan gözünün fark edemeyeceği kadar erken bir aşamada yakalayabiliyor. Bu sistemler doktorun yerini almıyor; ancak yoğun çalışan uzmanların dikkatini öncelikli vakalara yöneltmelerine yardım ediyor. Erken teşhisin tedavi başarısını doğrudan etkilediği düşünüldüğünde, bu katkı hayati önem taşıyor.", 0,
            "Rentgen, kasallik belgilarini erta aniqlash: A.", { h: "I. paragraf" }),
          S("Geniş arazilerde çalışan çiftçiler, artık tarlalarının her köşesini tek tek dolaşmak zorunda değil. Dronlarla çekilen görüntüleri analiz eden yazılımlar, hangi bölgede su eksikliği olduğunu ya da hastalık başladığını gösterebiliyor. Böylece gübre ve ilaç yalnızca ihtiyaç duyulan yere uygulanıyor. Bu yöntem hem maliyetleri düşürüyor hem de toprağın ve yeraltı sularının gereksiz kimyasallarla kirlenmesini önlüyor.", 1,
            "Fermerlar, dalalar, dronlar, oʻgʻit: B.", { h: "II. paragraf" }),
          S("Büyük şehirlerde trafik ışıkları çoğu zaman sabit bir programla çalışır; yol boş olsa bile sürücüler kırmızı ışıkta beklemek zorunda kalır. Yeni nesil sistemler ise kavşaklardaki kameralardan gelen verileri anlık olarak değerlendirerek ışık sürelerini araç yoğunluğuna göre ayarlıyor. Bazı şehirlerde yapılan denemelerde ortalama bekleme süresinin dörtte bir oranında azaldığı ve buna bağlı olarak egzoz emisyonlarının da düştüğü bildiriliyor.", 4,
            "Svetoforlar, chorrahalar, kutish vaqti: E.", { h: "III. paragraf" }),
          S("Her öğrencinin öğrenme hızı ve zorlandığı konular farklıdır. Yapay zekâ destekli eğitim platformları, öğrencinin cevaplarını analiz ederek ona uygun alıştırmalar ve açıklamalar sunuyor. Bir konuyu kavrayan öğrenci beklemeden ilerleyebilirken, zorlanan öğrenci farklı örneklerle desteklenebiliyor. Öğretmenler ise platformun hazırladığı raporlar sayesinde hangi öğrencinin bireysel ilgiye ihtiyaç duyduğunu kolayca görebiliyor.", 2,
            "Har bir oʻquvchiga mos mashqlar: C.", { h: "IV. paragraf" }),
          S("Bazı ressamlar ve besteciler yapay zekâyı bir tehdit olarak görse de, giderek artan sayıda sanatçı onu yaratıcı sürecin bir parçası hâline getiriyor. Bir besteci, yazılımın ürettiği yüzlerce melodi taslağı arasından seçim yapıp onları kendi üslubuyla işleyebiliyor. Burada makine sınırsız seçenek sunan bir yardımcı, insan ise anlam ve duygu katan asıl yaratıcı konumunda. Eleştirmenler ise bu eserlerde emeğin kime ait olduğu sorusunun hâlâ cevapsız olduğunu hatırlatıyor.", 5,
            "Rassomlar, bastakorlar, mashina — yordamchi, inson — asl ijodkor: F.", { h: "V. paragraf" }),
          S("Elektrik şebekelerinde en büyük sorunlardan biri, tüketimin gün içinde ani dalgalanmalar göstermesidir. Yapay zekâ sistemleri hava durumunu, tatil günlerini ve geçmiş tüketim verilerini birlikte değerlendirerek ertesi günün elektrik ihtiyacını büyük bir doğrulukla tahmin edebiliyor. Bu sayede santraller gereksiz yere çalıştırılmıyor; güneş ve rüzgâr enerjisinden elde edilen elektrik de daha verimli biçimde dağıtılıyor.", 6,
            "Elektr isteʼmolini oldindan bilish: G. Ortiqcha: D va H.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "B2", o: DYV,
        d: "Matnni oʻqing. 21–24 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 25–29: gap matnga mos kelsa — «Doğru», zid boʻlsa — «Yanlış», matnda bu haqda maʼlumot boʻlmasa — «Verilmemiş».",
        title: "Gerçek ile Sahtenin Sınırında",
        text: "Birkaç yıl öncesine kadar bir videoyu kanıt olarak gösterdiğimizde tartışma genellikle sona ererdi. Bugün ise durum değişti. «Derin sahte» olarak adlandırılan teknoloji sayesinde, bir kişinin yüzünü ve sesini taklit eden videolar birkaç saat içinde, üstelik çoğu zaman ücretsiz uygulamalarla üretilebiliyor.\n\nBu teknolojinin her kullanımı kötü niyetli değil. Sinema endüstrisi, yaşlı oyuncuları gençleştirmek ya da farklı dillerdeki dublajlarda dudak hareketlerini sese uydurmak için benzer yöntemlerden yararlanıyor. Bazı müzeler de tarihî kişilikleri «konuşturarak» ziyaretçilerin ilgisini çekmeye çalışıyor.\n\nNe var ki asıl tehlike, bu araçların aldatmak için kullanılması. Ünlü kişileri hiç söylemedikleri sözleri söylüyormuş gibi gösteren videolar sosyal medyada hızla yayılıyor. Araştırmalar, yanlış haberlerin doğru haberlere göre çok daha hızlı paylaşıldığını, yalanlamaların ise aynı kitleye çoğu zaman hiç ulaşmadığını ortaya koyuyor. Dolandırıcılar da bir şirket yöneticisinin sesini taklit ederek çalışanlardan para transferi yapmalarını isteyebiliyor.\n\nPeki sahte bir videoyu nasıl anlayabiliriz? Uzmanlar, göz kırpma sıklığındaki doğal olmayan değişiklikleri, yüz ile boyun arasındaki renk farklarını ve ses ile dudak hareketleri arasındaki küçük uyumsuzlukları dikkate almayı öneriyor. Ancak teknoloji geliştikçe bu ipuçları da giderek azalıyor. Bu nedenle en güvenilir yöntem, şaşırtıcı bir içerikle karşılaştığımızda önce kaynağını sorgulamak ve haberi güvenilir yayın kuruluşlarından doğrulamaktır. Bazı ülkeler, yapay zekâyla üretilen içeriklerin açıkça etiketlenmesini zorunlu kılan yasalar hazırlıyor.",
        qs: [
          Q("Metnin ilk paragrafında vurgulanan değişiklik nedir?",
            ["Videoların kolayca taklit edilebildiği için artık kesin kanıt sayılmaması", "Video çekmenin eskisinden çok daha pahalı ve zahmetli hâle gelmesi", "İnsanların artık video yerine yazılı haberleri tercih etmesi", "Sosyal medyada video paylaşmanın birçok ülkede yasaklanması"], 0,
            "Avval video dalil boʻlardi, endi yuz va ovozni bir necha soatda taqlid qilish mumkin: A."),
          Q("Yazar, derin sahte teknolojisinin olumlu kullanımına örnek olarak neyi göstermektedir?",
            ["Şirket yöneticilerinin seslerini taklit etmeyi", "Filmlerde dublajı dudak hareketlerine uydurmayı", "Ünlülerin sözlerini değiştirmeyi", "Yanlış haberleri yalanlamayı"], 1,
            "Kino sanoati dublyajda lab harakatini ovozga moslaydi: B. A — firibgarlik misoli."),
          Q("Metne göre yanlış haberlerle ilgili hangisi doğrudur?",
            ["Yanlış haberler, doğru haberlere göre daha yavaş ve daha dar bir alanda yayılır.", "Yalanlamalar, yanlış haberi gören herkese kısa sürede ve eksiksiz olarak ulaşır.", "Yanlış haberler daha hızlı yayılır; yalanlamalar çoğu zaman aynı kitleye ulaşmaz.", "Yanlış haberler çoğunlukla yalnızca ünlü kişileri ve siyasetçileri etkiler."], 2,
            "«Yanlış haberler… çok daha hızlı paylaşıldığını, yalanlamaların ise aynı kitleye çoğu zaman hiç ulaşmadığını»: C."),
          Q("Yazara göre sahte içeriklere karşı en güvenilir yöntem hangisidir?",
            ["Videodaki kişinin göz kırpma sıklığını dikkatle saymak", "Yüz ile boyun arasındaki renk ve ışık farkına bakmak", "Videoyu yavaşlatarak birkaç kez dikkatle izlemek", "İçeriğin kaynağını sorgulayıp güvenilir yerlerden doğrulamak"], 3,
            "Belgilar kamayib bormoqda, shuning uchun «en güvenilir yöntem… kaynağını sorgulamak ve… doğrulamaktır»: D."),
          S("Derin sahte videolar üretmek için her zaman pahalı programlar gerekir.", 1, "Yanlış: «çoğu zaman ücretsiz uygulamalarla» yaratiladi."),
          S("Bazı müzeler, tarihî kişileri konuşturmak için bu teknolojiden yararlanmaktadır.", 0, "Doğru: muzeylar tarixiy shaxslarni «gapirtiradi»."),
          S("Sahte videoların büyük bölümü siyasi amaçlarla üretilmektedir.", 2, "Verilmemiş: soxta videolarning qanday maqsadda koʻproq yaratilishi haqida foiz yoki maʼlumot yoʻq."),
          S("Teknoloji geliştikçe sahte videoları ayırt etmeyi sağlayan ipuçları azalmaktadır.", 0, "Doğru: «teknoloji geliştikçe bu ipuçları da giderek azalıyor»."),
          S("Bütün ülkeler, yapay zekâyla üretilen içeriklerin etiketlenmesini zorunlu hâle getirmiştir.", 1, "Yanlış: faqat «bazı ülkeler» qonun tayyorlayapti.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "Matnni oʻqing. 30–32 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 33–35: har bir gap qaysi xatboshiga (A–E) tegishli ekanini toping. Ikkita xatbosh ortiqcha.",
        title: "Yapay Zekâyı Yönetmek",
        text: "A) Yapay zekâ teknolojilerinin baş döndürücü bir hızla gelişmesi, hükümetleri zor bir ikilemle karşı karşıya bırakıyor. Erken ve katı bir düzenleme yeniliği boğabilir; geç kalınmış bir düzenleme ise toplumu, etkileri henüz tam anlaşılmamış sistemlerin insafına terk edebilir. Teknoloji tarihinde bu gerilimin pek çok örneği vardır, ancak hiçbirinde değişimin hızı bu denli yüksek olmamıştır.\n\nB) Bazı ülkelerin benimsediği risk temelli yaklaşım, yapay zekâ uygulamalarını yol açabilecekleri zararın büyüklüğüne göre sınıflandırmayı öneriyor. Buna göre bir film öneri sistemi ile kredi başvurularını değerlendiren ya da hastalara teşhis koyan bir sistem aynı kurallara tabi tutulmuyor. Yüksek riskli kabul edilen uygulamalar için şeffaflık, insan denetimi ve düzenli bağımsız denetimler zorunlu hâle getiriliyor.\n\nC) Eleştirmenler ise bu yaklaşımın uygulamada sanıldığı kadar kolay olmadığını vurguluyor. Aynı yazılım farklı bağlamlarda bambaşka riskler taşıyabiliyor: bir metin üretme aracı ödev hazırlamak için zararsız görünürken, sahte haber üretmek için kullanıldığında ciddi bir tehdit hâline geliyor. Ayrıca düzenlemelerin getirdiği yüksek uyum maliyetlerinin büyük şirketlere avantaj sağlayıp küçük girişimleri piyasadan silebileceği kaygısı dile getiriliyor.\n\nD) Sorunun bir başka boyutu, teknolojinin sınır tanımamasıdır. Bir ülkede yasaklanan bir uygulama, başka bir ülkedeki sunucular üzerinden kolayca erişilebilir durumda kalabiliyor. Bu nedenle pek çok uzman, iklim değişikliğiyle mücadelede olduğu gibi, yapay zekâ alanında da uluslararası iş birliği olmadan kalıcı bir çözüm bulunamayacağını savunuyor. Ancak ülkelerin ekonomik çıkarlarının farklılığı, ortak kurallar üzerinde uzlaşmayı güçleştiriyor.\n\nE) Belki de en önemli soru, düzenlemenin kimin sesini yansıtacağıdır. Teknik konuların karmaşıklığı, karar süreçlerinin büyük ölçüde mühendislerin ve şirket temsilcilerinin elinde kalmasına yol açabiliyor. Oysa yapay zekânın etkilerini en çok hissedecek olan öğretmenler, sağlık çalışanları, sanatçılar ve sıradan yurttaşlar da bu tartışmanın tarafıdır. Demokratik bir denetim, ancak toplumun farklı kesimlerinin sürece anlamlı biçimde katılmasıyla mümkün olabilir.",
        qs: [
          Q("Metnin ana fikri hangisidir?",
            ["Yapay zekâ teknolojileri, riskleri nedeniyle tüm ülkelerde tamamen yasaklanmalıdır.", "Düzenleme, riskleri, uluslararası boyutu ve toplumsal katılımı birlikte gözetmelidir.", "Yapay zekâ düzenlemeleri yalnızca büyük teknoloji şirketlerini ilgilendiren bir konudur.", "Risk temelli yaklaşım, yapay zekânın yarattığı bütün sorunları tek başına çözmüştür."], 1,
            "Matn tartibga solishning qiyinligi, xavf yondashuvi, uning tanqidi, xalqaro va demokratik jihatlarini koʻrsatadi: B."),
          Q("A paragrafına göre hükümetlerin karşı karşıya kaldığı ikilem nedir?",
            ["Erken düzenlemenin yeniliği boğabilmesi, geç düzenlemenin toplumu korumasız bırakması", "Yapay zekâya mı yoksa eğitime mi yatırım yapılacağına karar vermek zorunda kalmak", "Yerli ve yabancı teknoloji şirketleri arasında hangisini destekleyeceğini seçmek", "Teknolojiyi geliştirecek yeterli sayıda mühendis ve uzman bulamamak"], 0,
            "«Erken ve katı bir düzenleme yeniliği boğabilir; geç kalınmış bir düzenleme ise toplumu… terk edebilir»: A."),
          Q("C paragrafına göre eleştirmenlerin kaygılarından biri hangisidir?",
            ["Film öneri sistemlerinin yüksek riskli sayılması", "Bağımsız denetimlerin gereksiz bulunması", "Uyum maliyetlerinin küçük girişimleri piyasadan çıkarabilmesi", "Metin üretme araçlarının her bağlamda ve her koşulda zararsız olması"], 2,
            "«Yüksek uyum maliyetlerinin… küçük girişimleri piyasadan silebileceği kaygısı»: C."),
          S("Ulusal düzeyde konulan yasaklar, teknolojinin sınır ötesi doğası nedeniyle etkisiz kalabilmektedir.", 3, "D xatbosh — bir mamlakatda taqiqlangan ilova boshqa davlat serverlari orqali ochiladi."),
          S("Bir uygulamanın tabi olacağı kurallar, toplum için taşıdığı olası zararın derecesine göre belirlenmelidir.", 1, "B xatbosh — xavf darajasiga asoslangan yondashuv."),
          S("Karar süreçlerine yalnızca teknik uzmanların değil, teknolojiden etkilenen geniş kesimlerin de katılması gerekir.", 4, "E xatbosh — oʻqituvchilar, shifokorlar, sanʼatkorlar, oddiy fuqarolar. Ortiqcha: A va C.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Belediyenizden bir e-posta aldınız:\n\n«Değerli Hemşehrimiz Ali Demir,\n\nBelediyemizin geçen ay hizmete açtığı ‘Akıllı Belediye’ sanal asistanını kullandığınız için teşekkür ederiz. Asistanımız; su arızası bildirimi, vergi ödemesi ve etkinlik bilgisi gibi konularda yirmi dört saat hizmet veriyor.\n\nBazı vatandaşlarımız, asistanın sorularını anlamadığını ve kendilerini bir çalışana yönlendirmediğini belirtti. Sizin deneyiminiz nasıldı? Asistanın hangi yönlerini yararlı bulduğunuzu ve nelerin geliştirilmesi gerektiğini bizimle paylaşır mısınız?\n\nSaygılarımızla,\nBilgi İşlem Müdürlüğü»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "E-pochtani oʻqing. Doʻstingiz Kerem’ga xat yozib, virtual yordamchidan foydalanish tajribangizni aytib bering: nimasi foydali boʻldi, nimasi yoqmadi (taxminan 50 soʻz).",
        tr: "Arkadaşınız Kerem’e bu sanal asistanı kullanma deneyiminizi anlatan bir mektup yazınız. Neleri yararlı bulduğunuzu ve neleri beğenmediğinizi belirtiniz.",
        m: "Merhaba Kerem! Belediyenin yeni sanal asistanını denedim. Gece yarısı su arızasını bildirmek çok kolaydı, vergimi de birkaç dakikada ödedim. Ama otoparkla ilgili bir soru sorduğumda beni hiç anlamadı ve bir çalışana da bağlamadı. Yine de basit işler için harika. Sen de bir dene, bence işine yarar. Görüşürüz!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|kerem"], ["Foydali tomonlar", "kolay|hızlı|yararlı|faydalı|harika|güzel|ödedim|bildirdim"], ["Yoqmagan tomonlar", "ama|ancak|anlamadı|bağlamadı|sorun|beğenmedim|maalesef"], ["Maslahat yoki fikr", "bence|dene|tavsiye|öner"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Axborot texnologiyalari boshqarmasiga rasmiy xat yozing: virtual yordamchining foydali tomonlarini, duch kelgan muammolaringizni aytib, uni yaxshilash boʻyicha takliflar bering (120–150 soʻz).",
        tr: "Bilgi İşlem Müdürlüğüne bir mektup yazınız. Asistanın yararlı bulduğunuz yönlerini ve karşılaştığınız sorunları anlatınız; asistanın nasıl geliştirilebileceğine dair önerilerde bulununuz.",
        m: "Sayın Bilgi İşlem Müdürlüğü,\n\nE-postanız için teşekkür ederim. ‘Akıllı Belediye’ sanal asistanıyla ilgili deneyimlerimi paylaşmak isterim.\n\nÖncelikle asistanın yirmi dört saat hizmet vermesi çok yararlı. Geçen hafta gece yarısı sokağımızdaki su arızasını birkaç dakika içinde bildirebildim. Vergi ödeme işlemi de oldukça hızlı ve anlaşılırdı. Ayrıca ödeme sonrasında makbuzun e-posta adresime hemen gönderilmesi çok pratikti.\n\nNe yazık ki daha ayrıntılı sorularda ciddi sorunlar yaşadım. Mahallemizdeki otopark düzenlemesiyle ilgili sorumu asistan üç kez yanlış anladı ve her seferinde aynı genel cevabı verdi. Üstelik beni bir çalışana yönlendirme seçeneği de sunmadı.\n\nBu nedenle asistanın anlayamadığı sorularda vatandaşları otomatik olarak bir belediye çalışanına bağlamasını öneriyorum. Ayrıca sık sorulan sorular listesinin güncellenmesi ve asistanın yaşlılar için sesli kullanım seçeneği sunması da faydalı olacaktır.\n\nÖnerilerimin dikkate alınacağını umuyorum.\n\nSaygılarımla,\nAli Demir",
        need: [["Rasmiy murojaat", "sayın|değerli|müdürlüğü"], ["Foydali tomonlar", "yararlı|faydalı|hızlı|anlaşılır|kolay|bildirebildim"], ["Muammolar", "sorun|yanlış anladı|ne yazık ki|maalesef|sunmadı|anlamadı"], ["Takliflar", "öner|rica|olmalı|gerek|bağlamasını|güncellenmesi|sunması"], ["Rasmiy ohang", "rica|umuyor|dikkate|teşekkür ederim"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Texnologiya haqidagi onlayn muhokamada qatnashyapsiz. Savol: «Sunʼiy intellekt hayotimizni osonlashtiryaptimi yoki yangi muammolar keltirib chiqaryaptimi?» Fikringizni dalillar va misollar bilan post (blog) koʻrinishida yozing (180–200 soʻz).",
        tr: "Teknolojiyi ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Yapay zekâ hayatımızı kolaylaştırıyor mu, yoksa yeni sorunlar mı yaratıyor?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Yardımcı mı, yeni bir dert mi?\n\nMerhaba arkadaşlar! Yapay zekâyı her gün işimde kullanan biri olarak bu konudaki düşüncelerimi paylaşmak istiyorum.\n\nBence yapay zekâ hayatımızı büyük ölçüde kolaylaştırıyor. Örneğin ben bir pazarlama şirketinde çalışıyorum ve eskiden saatlerimi alan rapor özetlerini artık birkaç dakikada hazırlayabiliyorum. Annem de telefonundaki çeviri uygulaması sayesinde yurt dışındaki torunuyla rahatça konuşabiliyor. Üstelik doktorlar bazı hastalıkları yapay zekâ desteğiyle çok daha erken teşhis edebiliyor. Navigasyon uygulamaları da trafikte kaybettiğimiz zamanı her gün azaltıyor.\n\nÖte yandan bu teknolojinin yarattığı sorunları da görmezden gelemeyiz. Sohbet robotları bazen tamamen uydurma bilgileri büyük bir özgüvenle sunabiliyor. Geçen ay bir arkadaşım ödevinde böyle bir bilgi kullandığı için düşük not aldı. Ayrıca kişisel verilerimizin nasıl toplandığı ve kimlerle paylaşıldığı da belirsiz. Bazı meslek gruplarının işini kaybetme korkusu da oldukça haklı bir kaygı. Özellikle çeviri ve müşteri hizmetleri gibi alanlarda bu değişim şimdiden hissediliyor.\n\nSonuç olarak yapay zekâ kendi başına ne iyi ne de kötü; her şey onu nasıl kullandığımıza bağlı. Bilgiyi kontrol etmeyi bilen bilinçli kullanıcılar ve adil yasalar olursa, faydaları zararlarından çok daha fazla olacaktır. Bu yüzden okullarda da yapay zekâ okuryazarlığı öğretilmeli.\n\nSiz ne düşünüyorsunuz? Yorumlarda deneyimlerinizi paylaşır mısınız?",
        need: [["Mavzu", "yapay zekâ|yapay zeka|teknoloji|robot"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Dalil va misol", "örneğin|mesela|çünkü|nedeniyle|sayesinde|bu yüzden|için"], ["Ikkinchi tomon", "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"], ["Oʻquvchiga murojaat", "siz ne düşünüyorsunuz|sizce|yorum|paylaş|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Uchta savolga javob bering. Har biriga 30 soniya vaqt bor. Toʻliq gaplar bilan, misol keltirib gapiring.",
        qs: [
          { q: "Günlük hayatınızda hangi teknolojik cihazları kullanıyorsunuz?", kw: "telefon|bilgisayar|tablet|saat|televizyon|kulaklık|kullan|her gün|iş|ders|cihaz",
            m: "Günlük hayatımda en çok akıllı telefonumu kullanıyorum. Sabah alarmım, mesajlarım ve haritalarım hep telefonda. İşte ise bütün gün dizüstü bilgisayarla çalışıyorum. Akşamları da kulaklığımla müzik dinleyip bazen tablette film izliyorum." },
          { q: "Hiç bir yapay zekâ uygulaması kullandınız mı? Ne için?", kw: "yapay zekâ|yapay zeka|uygulama|kullan|çeviri|soru|özet|ödev|yardım|bilgi|sohbet",
            m: "Evet, bir sohbet uygulamasını sık sık kullanıyorum. Özellikle Türkçe yazdığım e-postalardaki hataları kontrol etmesi için ona başvuruyorum. Bazen de uzun makaleleri özetletiyorum. Ama verdiği bilgileri her zaman başka kaynaklardan kontrol ediyorum." },
          { q: "Telefonunuz olmadan bir gün geçirebilir misiniz?", kw: "telefon|gün|geçir|zor|bağımlı|internet|rahat|kitap|doğa|haber|aile",
            m: "Açıkçası bu benim için biraz zor olurdu, çünkü işim için sürekli mesajlaşmam gerekiyor. Ama geçen yaz köyde telefonsuz bir hafta sonu geçirdim. İlk saatler huzursuz oldum, sonra kitap okudum ve ailemle daha çok konuştum. Aslında çok iyi geldi." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["robotgarson", "insangarson"], lv: "B1",
        d: "Ikki rasmga qarang va savollarga javob bering. Birinchi savolga 45 soniya, qolganlariga 30 soniyadan vaqt bor.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|robot|garson|kafe|restoran|müşteri|servis|insan|gülümse|tepsi|karşılaştır|farklı|birinci|ikinci",
            m: "Birinci resimde bir kafede müşterilere servis yapan bir robot görüyorum. Robotun üzerinde tepsiler var ve masaya doğru ilerliyor. İkinci resimde ise gülümseyen bir garson müşterilerle sohbet ederek kahvelerini getiriyor. Birinci resim daha modern ve ilginç görünüyor, ama ikinci resimdeki ortam bence daha sıcak ve samimi." },
          { q: "Sizce restoranlarda robot garsonlar insanların yerini almalı mı?", kw: "robot|garson|restoran|insan|yer|iş|sıcak|samimi|hızlı|maliyet|bence|çünkü",
            m: "Bence robot garsonlar insanların yerini tamamen almamalı. Robotlar yemeği hızlı taşıyabilir, ama bir garsonun gülümsemesi ve müşteriyle sohbeti restorana sıcaklık katıyor. Ayrıca pek çok insan bu işte çalışarak geçimini sağlıyor." },
          { q: "Teknoloji, insanların birbiriyle iletişimini nasıl etkiliyor?", kw: "teknoloji|iletişim|insan|mesaj|görüntülü|uzak|aile|yüz yüze|yalnız|sosyal medya|kolay",
            m: "Teknoloji iletişimi hem kolaylaştırıyor hem de zayıflatıyor. Uzaktaki ailemizle görüntülü konuşabiliyoruz, bu harika bir şey. Ama aynı masada oturan insanlar bile birbirleri yerine telefonlarına bakıyor. Bence yüz yüze iletişimin değerini unutmamalıyız." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["yzdoktor"], lv: "B2",
        d: "Rasmga qarang. Bir daqiqa tayyorlaning, keyin ikki daqiqa davomida uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Yapay zekâ en çok hangi alanlarda insanlara yardımcı olabilir?", "Sağlığınızla ilgili bir konuda bir doktora mı, yoksa bir yapay zekâ uygulamasına mı danışmayı tercih edersiniz? Neden?", "Gelecekte yapay zekânın hayatımızı nasıl değiştireceğini düşünüyorsunuz?"],
            kw: "yapay zekâ|yapay zeka|doktor|röntgen|hastalık|teşhis|sağlık|eğitim|ulaşım|güven|gelecek|iş|danış|tercih",
            m: "Resimde bir doktor bilgisayar ekranında bir röntgen görüntüsünü inceliyor. Ekranda yapay zekânın işaretlediği bir bölge var; doktor da bu bölgeye dikkatle bakıyor. Bence yapay zekâ en çok sağlık, eğitim ve ulaşım alanlarında insanlara yardımcı olabilir. Örneğin hastalıkları erken teşhis edebilir ya da her öğrenciye kendi hızında öğrenme imkânı sunabilir. Sağlığımla ilgili bir konuda ise ben yine de bir doktora danışmayı tercih ederim. Yapay zekâ uygulamaları bilgi verebilir, ama beni muayene edemez ve sorumluluk alamaz. Ayrıca bir doktorun bana güven vermesi ve durumumu anlayışla açıklaması benim için çok önemli. Gelecekte yapay zekânın hayatımızın her alanına gireceğini düşünüyorum. Rutin işlerin çoğunu makineler yapacak, insanlar da daha yaratıcı işlere yönelecek. Ama bu değişimin adil olması için hepimizin bu teknolojiyi bilinçli kullanmayı öğrenmesi gerekiyor." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Fikrni ikki tomondan muhokama qiling va oʻz qarashingizni ayting. Jadvaldagi dalillardan foydalanishingiz mumkin.",
        qs: [
          { q: "«Okullarda yapay zekâ kullanımı serbest bırakılmalı mı?»",
            pro: ["Öğrencilerin araştırma yapmasını hızlandırır.", "Her öğrenciye kişisel destek sağlar.", "Öğrencileri geleceğin iş dünyasına hazırlar."],
            con: ["Öğrenciler düşünmeden hazır cevaplara yönelebilir.", "Kopya ve intihal kolaylaşır.", "Yanlış bilgiler sorgulanmadan kabul edilebilir."],
            kw: "yapay zekâ|yapay zeka|okul|öğrenci|öğretmen|serbest|yasak|kopya|intihal|düşün|araştırma|destek|gelecek|kural|bence|öte yandan",
            m: "Okullarda yapay zekâ kullanımının serbest bırakılıp bırakılmaması, bugün eğitimin en güncel tartışmalarından biri. Serbest bırakılmasını savunanlar, bu araçların öğrencilerin araştırma yapmasını büyük ölçüde hızlandırdığını söylüyor. Ayrıca yapay zekâ, kalabalık sınıflarda öğretmenin her öğrenciyle tek tek ilgilenemediği durumlarda kişisel bir öğretmen gibi destek olabiliyor. Gelecekte hemen her meslekte bu araçlar kullanılacağı için öğrencilerin onları okulda tanıması da önemli. Öte yandan ciddi riskler de var. Öğrenciler düşünmek yerine hazır cevaplara yönelebilir ve ödevlerini tamamen makineye yazdırabilir. Bu da kopya ve intihal sorununu büyütüyor. Üstelik yapay zekâ bazen yanlış bilgiler veriyor ve eleştirel düşünmeyi öğrenmemiş bir öğrenci bunları sorgulamadan kabul edebilir. Bana göre çözüm, yasaklamak ya da tamamen serbest bırakmak değil, açık kurallar koymaktır. Öğrenciler yapay zekâyı hangi amaçla kullandıklarını belirtmeli, öğretmenler de ezber yerine düşünmeyi ölçen ödevler vermeli. Kısacası yapay zekâyı bir kopya aracı değil, bir öğrenme ortağı hâline getirmek okulların elinde." }
        ]
      }
    ]
  }
};
