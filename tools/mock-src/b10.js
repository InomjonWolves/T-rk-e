// 10. Bilet — «Akıllı şehirler ve sürdürülebilir yaşam» (2026-12-08). Our own ticket on the frame of b1–b4; tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b10", tr: "10. Bilet", uz: "10-bilet · Aqlli shahar",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savollarni tinglang (har biri ikki marta). Har bir savolga mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Çünkü metro hem daha hızlı hem de daha ucuz.", "Arabamı geçen yıl ikinci el olarak aldım.", "İş yerim şehir merkezindeki büyük binada."], 0,
            "Savol: «Neden artık işe arabayla gitmiyorsun?» (nega endi ishga mashinada bormaysan?) — sabab: metro tezroq va arzonroq: A.", { audio: ask("Ayşe", "f", "Neden artık işe arabayla gitmiyorsun?") }),
          Q(Q1, ["Dolabı geçen ay bir antikacıdan aldık.", "Odamın duvarlarını geçen hafta boyadım.", "Hayır, boyayıp balkonda kullanacağım."], 2,
            "Savol: «Bu eski dolabı atacak mısın?» (bu eski shkafni tashlab yuborasanmi?) — C: yoʻq, boʻyab, balkonda ishlataman.", { audio: ask("Can", "m", "Bu eski dolabı atacak mısın?") }),
          Q(Q1, ["Plastikleri ve camları ayrı ayrı topluyoruz.", "Apartmanın girişinde, asansörün yanında.", "Kutular her salı sabahı boşaltılıyor."], 1,
            "Savol: «Geri dönüşüm kutuları nerede?» (qayta ishlash qutilari qayerda?) — joy: kirish yoʻlagida, lift yonida: B.", { audio: ask("Oya", "f", "Geri dönüşüm kutuları nerede?") }),
          Q(Q1, ["Evet, ama önce mahalleye şarj istasyonu kurulsun.", "Elektrikli arabalar çok sessiz ve hızlı gidiyor.", "Ehliyetimi on yıl önce, üniversitedeyken aldım."], 0,
            "Savol: «Elektrikli araba almayı düşünüyor musun?» — A: ha, lekin avval mahallamizga quvvatlash shoxobchasi qurilishini kutyapman.", { audio: ask("Cem", "m", "Elektrikli araba almayı düşünüyor musun?") }),
          Q(Q1, ["Domates salatasını ve domates çorbasını çok severim.", "Oldu, hem de marketten aldıklarımızdan daha lezzetli.", "Tohumları ilkbaharda balkondaki saksılara ektim."], 1,
            "Savol: «Bahçede yetiştirdiğin domatesler oldu mu?» (bogʻda oʻstirgan pomidoring pishdimi?) — B: pishdi, doʻkondagidan ancha mazali.", { audio: ask("Ece", "f", "Bahçede yetiştirdiğin domatesler oldu mu?") }),
          Q(Q1, ["Faturayı bu sabah bankanın uygulamasından ödedim.", "Fatura her ayın beşinde e-posta ile geliyor.", "Bütün lambaları tasarruflu ampullerle değiştirdik."], 2,
            "Savol: «Bu ay elektrik faturası neden bu kadar düşük geldi?» (bu oy elektr hisobi nega bunchalik kam?) — sabab: barcha lampalarni tejamkor lampochkalarga almashtirdik: C.", { audio: ask("Tolga", "m", "Bu ay elektrik faturası neden bu kadar düşük geldi?") }),
          Q(Q1, ["Pazar her cumartesi sabah erkenden kuruluyor.", "Bu çantayı annem eski bir kumaştan dikti.", "Artık plastik poşet kullanmak istemiyorum."], 2,
            "Savol: «Pazara giderken neden yanına bez çanta alıyorsun?» (bozorga nega mato sumka olib ketasan?) — sabab: plastik paket ishlatmoqchi emasman: C.", { audio: ask("Gül", "f", "Pazara giderken neden yanına bez çanta alıyorsun?") }),
          Q(Q1, ["Harika, her yere yürüyerek gidebiliyorum.", "Geçen ay taşındık, eşyalar hâlâ kolilerde.", "Mahallenin adını bir türlü hatırlayamıyorum."], 0,
            "Savol: «Yeni mahallen yaşamak için nasıl?» (yangi mahallang yashash uchun qanday?) — A: ajoyib, hamma joyga piyoda bora olaman.", { audio: ask("Kaan", "m", "Yeni mahallen yaşamak için nasıl?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B1", o: DY,
        d: "Shahardagi velosiped ijarasi tizimi haqidagi xabarni tinglang. Har bir gap eshitganingizga koʻra toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Sunucu: "f" }, [
          L("Sunucu", "Belediyemizin geçen bahar başlattığı bisiklet paylaşım sistemi, ilk yılını geride bıraktı."),
          L("Sunucu", "Şehrin farklı noktalarındaki altmış istasyonda toplam bin iki yüz bisiklet bulunuyor; bunların üçte biri elektrikli."),
          L("Sunucu", "Kullanıcılar, telefonlarındaki uygulamayla istedikleri istasyondan bir bisiklet alıp başka bir istasyona bırakabiliyor."),
          L("Sunucu", "İlk yarım saat ücretsiz; sonraki her yarım saat için küçük bir ücret alınıyor. Öğrenciler ve altmış beş yaş üstündekiler ise yüzde elli indirimden yararlanıyor."),
          L("Sunucu", "Belediyenin açıkladığı verilere göre sistem bir yılda yaklaşık dokuz yüz bin kez kullanıldı. Kullanıcıların çoğu bisikleti işe ya da okula gitmek için tercih ediyor."),
          L("Sunucu", "Yetkililer, en büyük sorunun bazı mahallelerde bisiklet yolu bulunmaması olduğunu belirtiyor; bu yüzden gelecek yıl kırk kilometrelik yeni bisiklet yolu yapılacak."),
          L("Sunucu", "Kış aylarında ise kullanımın yarı yarıya düştüğü görüldü."),
          L("Sunucu", "Belediye, yeni istasyonlar kurmadan önce mevcut istasyonların kullanımını ayrıntılı olarak inceleyeceğini açıkladı.")
        ]),
        qs: [
          S("Bisiklet paylaşım sistemi yaklaşık bir yıl önce başlatılmıştır.", 0, "Doğru: «ilk yılını geride bıraktı»."),
          S("Sistemdeki bisikletlerin hepsi elektriklidir.", 1, "Yanlış: faqat uchdan biri elektrli."),
          S("Bisiklet, alındığı istasyondan farklı bir istasyona bırakılabilir.", 0, "Doğru: istalgan boshqa stansiyaga."),
          S("Öğrenciler bisikletleri indirimli kullanabilmektedir.", 0, "Doğru: talabalar va 65 yoshdan kattalarga 50% chegirma."),
          S("Kullanıcıların çoğu bisikleti yalnızca hafta sonları gezmek için kullanmaktadır.", 1, "Yanlış: koʻpchilik ishga yoki oʻqishga borish uchun."),
          S("Belediye gelecek ay hemen yeni istasyonlar kuracaktır.", 1, "Yanlış: avval mavjud stansiyalardan foydalanishni oʻrganadi.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Toʻrt kishining hayot tarzidagi oʻzgarishlar haqidagi hikoyasini tinglang. Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkita sarlavha ortiqcha.",
        o: ["Toplu taşımanın eksiklikleri", "Onarmanın keyfini yeniden keşfetmek", "Mahallede başlayan bir paylaşım", "Organik gıdaların yüksek fiyatı", "Az eşyayla yaşamanın getirdiği özgürlük", "Evde enerji tasarrufu için teknoloji"],
        audio: A({ Selma: "f", Emre: "m", Ece: "f", Can: "m" }, [
          L("Selma", "Eskiden bir şey bozulduğunda hiç düşünmeden yenisini alırdım. Geçen yıl tost makinem bozulunca bir arkadaşım beni mahalledeki tamir kafeye götürdü. Gönüllü bir usta, makineyi benimle birlikte açtı ve yalnızca bir kablonun koptuğunu gösterdi. On dakikada tamir ettik. Şimdi her ay oraya gidiyorum; bir şeyi kendi ellerimle onarmanın verdiği mutluluğu hiçbir alışveriş vermiyor."),
          L("Emre", "Üç yıl önce iş için küçük bir daireye taşınmak zorunda kaldım ve eşyalarımın yarısından fazlasını bağışladım. Başta çok zorlandım, ama zamanla fark ettim ki o eşyaların çoğunu yıllardır kullanmıyormuşum. Şimdi evi temizlemek on dakika sürüyor, para biriktirebiliyorum ve hafta sonlarımı alışveriş merkezlerinde değil, doğada geçiriyorum. Kendimi hiç bu kadar hafif hissetmemiştim."),
          L("Ece", "Apartmanımızda herkesin evinde bir matkap vardı, ama hepsi yılda belki bir kez kullanılıyordu. Ben de komşulara bir mesaj grubu kurmayı önerdim. Artık matkaptan merdivene, çadırdan dikiş makinesine kadar her şeyi birbirimizden ödünç alıyoruz. En güzeli de yıllardır selamlaşmadığımız komşularla dost olmamız oldu."),
          L("Can", "Kışın ısınma faturalarımız çok yüksek geliyordu. Geçen sonbahar evimize akıllı bir termostat taktırdık. Telefonla kontrol edebiliyorum; evde kimse yokken ısıyı otomatik olarak düşürüyor, biz eve dönmeden yarım saat önce de odaları ısıtıyor. Ayrıca prizlere taktığımız küçük cihazlar, hangi aletin ne kadar elektrik harcadığını gösteriyor. Bu kış faturamız neredeyse üçte bir azaldı.")
        ]),
        qs: [
          S("1. konuşmacı (Selma)", 1, "Buzilgan tost pechini taʼmirlash kafesida tuzatib, taʼmirlash zavqini topgan: B."),
          S("2. konuşmacı (Emre)", 4, "Buyumlarining yarmidan koʻpini tarqatib, oʻzini yengil his qiladi: E."),
          S("3. konuşmacı (Ece)", 2, "Qoʻshnilar guruhi — parma, narvon, chodirni bir-biridan qarzga olishadi: C."),
          S("4. konuşmacı (Can)", 5, "Aqlli termostat va rozetka qurilmalari hisobni kamaytirgan: F. Ortiqcha: A va D.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "«Yashil mahalla» boʻylab sayohatni tinglang. Krokida har bir joy qaysi harf bilan belgilanganini tanlang (A–H). Uchta harf ortiqcha.",
        map: {
          w: 370, h: 200,
          gate: { t: "Giriş", x: 282, y: 2, w: 76, h: 16 },
          paths: [[320, 18, 320, 120], [320, 120, 12, 120], [160, 120, 160, 12], [160, 120, 160, 194]],
          marks: [{ t: "Durak", x: 346, y: 118, r: 13 }],
          boxes: [
            { l: "A", x: 334, y: 24, w: 30, h: 80 }, { l: "B", x: 236, y: 24, w: 70, h: 82 },
            { l: "C", x: 20, y: 14, w: 126, h: 44 }, { l: "D", x: 20, y: 66, w: 126, h: 40 },
            { l: "E", x: 176, y: 134, w: 130, h: 58 }, { l: "F", x: 20, y: 134, w: 126, h: 58 },
            { l: "G", x: 334, y: 140, w: 30, h: 52 }, { l: "H", x: 176, y: 24, w: 48, h: 82 }
          ],
          img: { src: "img/mock/b10-kroki.jpg", w: 1000, h: 562, alt: "Kroki: Giriş, Giriş Yolu, Durak, Ana Yol, Kuzey Sokağı, Güney Sokağı; A–H harfli binalar" }
        },
        audio: A({ "Selin Hanım": "f" }, [
          L("Selin Hanım", "Yeşil Mahalle’ye hoş geldiniz! Şu anda kuzeydoğudaki girişteyiz. Buradan güneye doğru yürüyerek turumuza başlayacağız."),
          L("Selin Hanım", "Güneye yürürken sağınızda gördüğünüz bina geri dönüşüm merkezi. Mahallede toplanan bütün atıklar burada ayrıştırılıyor."),
          L("Selin Hanım", "Yol batıya döndüğünde, köşede solunuzda kalan geniş alan topluluk bahçesi. Mahalle sakinleri burada birlikte sebze yetiştiriyor."),
          L("Selin Hanım", "Batıya devam edip kavşağa geldiğimizde kuzeye, yani sağa dönüyoruz. Döner dönmez sağınızdaki dar bina elektrikli araç şarj istasyonu."),
          L("Selin Hanım", "Bu yolun sonuna kadar yürüyün; yolun bittiği yerde solunuzdaki bina enerji müzesi."),
          L("Selin Hanım", "Son olarak kavşağa geri dönüp güneye devam edin. Döner dönmez sağınızdaki bina paylaşım kütüphanesi; burada kitapların yanında matkap ve merdiven gibi aletler de ödünç alınabiliyor.")
        ]),
        qs: [
          S("Geri dönüşüm merkezi", 1, "Kirishdan janubga yurganda oʻngdagi (gʻarbdagi) bino: B. A — chapda."),
          S("Topluluk bahçesi", 4, "Yoʻl gʻarbga burilganda burchakda chapdagi (janubdagi) maydon: E."),
          S("Şarj istasyonu", 7, "Chorrahadan shimolga (oʻngga) burilganda darhol oʻngdagi tor bino: H."),
          S("Enerji müzesi", 2, "Shu yoʻlning oxirida chapdagi (gʻarbdagi) bino: C. D — undan oldin."),
          S("Paylaşım kütüphanesi", 5, "Chorrahadan janubga burilganda darhol oʻngdagi (gʻarbdagi) bino: F. Ortiqcha: A, D, G.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Uchta suhbatni tinglang (har biri ikki marta). Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Güneş panellerinin maliyeti nasıl karşılanacaktır?",
            ["Tamamı apartman sakinleri tarafından tek seferde", "Yarısı belediye tarafından, kalanı taksitle", "Tamamı bir enerji şirketi tarafından"], 1,
            "«Belediye yarısını karşılıyor, kalanını da on iki ay taksitle ödeyeceğiz»: B.",
            { h: "1-suhbat · Uy-joy yigʻilishi", audio: A({ Leyla: "f", Burak: "m" }, [
              L("Leyla", "Burak Bey, dünkü toplantıya gelemediniz; size alınan kararları anlatayım. Çatıya güneş panelleri kurulmasına oy çokluğuyla karar verdik."),
              L("Burak", "Maliyeti ne kadar olacak? Açıkçası bu aralar bütçem biraz sıkışık."),
              L("Leyla", "Merak etmeyin. Belediye yarısını karşılıyor, kalanını da on iki ay taksitle ödeyeceğiz. Hesaplarımıza göre ortak alanların elektrik faturası neredeyse sıfırlanacak; yani paneller kendini dört yılda amorti edecek."),
              L("Burak", "Güzel haber. Peki bodrumdaki o eski kazan ne olacak?"),
              L("Leyla", "Onu da konuştuk. Kazanı değiştirmek yerine önce binanın dış cephesine yalıtım yapılmasına karar verdik; çünkü ısının büyük kısmı duvarlardan kaçıyor."),
              L("Burak", "Mantıklı. Bir önerim var: bahçeye bisiklet park yeri de yapılabilir mi? Artık işe bisikletle gidiyorum."),
              L("Leyla", "Çok iyi fikir. Bir sonraki toplantıda gündeme alalım.")
            ]) }),
          Q("Yönetim, kazanı değiştirmek yerine neye karar vermiştir?",
            ["Yeni bir doğal gaz hattı çekilmesine", "Bisiklet park yeri yapılmasına", "Dış cepheye yalıtım yapılmasına"], 2,
            "«Önce binanın dış cephesine yalıtım yapılmasına karar verdik»: C. B — Burakning taklifi, hali qaror emas."),
          Q("Oya’nın sözünü ettiği uygulama ne işe yaramaktadır?",
            ["Satılamayan yiyeceklerin gün sonunda ucuza satılmasını sağlar.", "Evdeki yiyeceklerin son kullanma tarihini her sabah hatırlatır.", "Evdeki malzemelere göre yemek tarifleri önerir."], 0,
            "«Gün sonunda satamadıkları yiyecekleri yarı fiyatına bu uygulamadan satıyormuş»: A.",
            { h: "2-suhbat · Oziq-ovqat isrofi", audio: A({ Oya: "f", Cem: "m" }, [
              L("Oya", "Cem, bu ekmekleri yine mi atıyorsun? Geçen hafta da yarım tencere yemek çöpe gitti."),
              L("Cem", "Ne yapayım, bozulmuşlar. Ama haklısın, hep ihtiyacımızdan fazlasını alıyoruz."),
              L("Oya", "Bir arkadaşım bir uygulamadan bahsetti. Fırınlar ve restoranlar gün sonunda satamadıkları yiyecekleri yarı fiyatına bu uygulamadan satıyormuş."),
              L("Cem", "Güzel fikir, ama asıl sorun bizim alışkanlıklarımız. Markete aç karnına gidip ne görürsek alıyoruz; plan diye bir şey yok."),
              L("Oya", "O zaman şöyle yapalım: haftalık bir yemek planı hazırlayıp markete listeyle gidelim. Artan yemekleri de dondurucuya koyarız."),
              L("Cem", "Anlaştık. Ekmekleri de dilimleyip dondururuz, her sabah ihtiyacımız kadarını çıkarırız.")
            ]) }),
          Q("Cem’e göre asıl sorun nedir?",
            ["Fırınlardaki ekmeklerin her geçen gün pahalanması", "Dondurucularının çok küçük olması", "Plansız ve gereğinden fazla alışveriş yapmaları"], 2,
            "«Asıl sorun bizim alışkanlıklarımız… plan diye bir şey yok»: C."),
          Q("Kaan Bey’e göre akıllı şehir nedir?",
            ["Her sokağında ve meydanında kamera bulunan şehir", "Verileri kullanarak halkın hayatını kolaylaştıran şehir", "En yeni teknolojilere en çok parayı harcayan şehir"], 1,
            "«Verileri kullanarak yaşayanların hayatını kolaylaştıran şehirdir»: B.",
            { h: "3-suhbat · Aqlli shahar nima?", audio: A({ Sunucu: "f", Kaan: "m" }, [
              L("Sunucu", "Kaan Bey, «akıllı şehir» deyince çoğumuzun aklına sensörler ve kameralar geliyor. Sizce akıllı şehir tam olarak nedir?"),
              L("Kaan", "Bence teknoloji yalnızca bir araç. Akıllı şehir, verileri kullanarak yaşayanların hayatını kolaylaştıran şehirdir. Örneğin trafik ışıkları kavşaktaki araç yoğunluğuna göre kendini ayarladığında hem bekleme süresi hem de hava kirliliği azalıyor."),
              L("Sunucu", "Peki bu kadar veri toplanması mahremiyet açısından endişe verici değil mi?"),
              L("Kaan", "Kesinlikle haklı bir endişe. Bu yüzden verilerin kişiyi tanımlamayacak şekilde, yani anonim olarak toplanması ve vatandaşların neyin, neden toplandığını bilmesi gerekiyor."),
              L("Sunucu", "Sizce şehirler en çok neye yatırım yapmalı?"),
              L("Kaan", "Pahalı teknolojilerden önce iyi bir toplu taşımaya, güvenli bisiklet yollarına ve yürünebilir mahallelere. Bana göre gerçekten akıllı bir şehir, insanların arabaya ihtiyaç duymadığı şehirdir.")
            ]) }),
          Q("Kaan Bey’e göre şehirler öncelikle neye yatırım yapmalıdır?",
            ["Toplu taşıma, bisiklet yolu ve yürünebilir mahallelere", "Daha geniş otoyollara ve büyük katlı otoparklara", "Yeni sensörlere, kameralara ve akıllı trafik ekranlarına"], 0,
            "«Pahalı teknolojilerden önce iyi bir toplu taşımaya, güvenli bisiklet yollarına ve yürünebilir mahallelere»: A.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Aylanma iqtisodiyot haqidagi maʼruzani tinglang. Har bir savolga toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Selin Hanım": "f" }, [
          L("Selin Hanım", "Bugün ekonomimizin dayandığı temel modeli sorgulayacağız: al, üret, kullan ve at."),
          L("Selin Hanım", "Sanayi devriminden bu yana ekonomi doğrusal bir çizgide işliyor. Doğadan hammadde alıyor, ürünler üretiyor, onları kısa bir süre kullanıyor ve sonra atıyoruz. Bu model, kaynakların sınırsız olduğu varsayımına dayanıyordu."),
          L("Selin Hanım", "Oysa dünya nüfusu sekiz milyarı aşmışken bu varsayımın geçersiz olduğu açık. Döngüsel ekonomi tam da bu noktada farklı bir yol öneriyor: atık kavramını daha tasarım aşamasında ortadan kaldırmak."),
          L("Selin Hanım", "Bu yaklaşımda ürünler en baştan onarılabilir, parçalarına ayrılabilir ve yeniden kullanılabilir biçimde tasarlanır. Örneğin bazı telefon üreticileri, bataryası ve ekranı kullanıcı tarafından kolayca değiştirilebilen modeller geliştiriyor."),
          L("Selin Hanım", "Burada sık yapılan bir yanılgıya dikkat çekmek isterim: döngüsel ekonomi, geri dönüşümle aynı şey değildir. Geri dönüşüm, zincirin en sonunda yer alan ve çoğu zaman enerji kaybına yol açan son çaredir. Asıl hedef, ürünlerin ömrünü uzatmak ve onları olabildiğince uzun süre kullanımda tutmaktır."),
          L("Selin Hanım", "Yeni iş modelleri de bu dönüşümü destekliyor. Bazı şirketler artık ürünü satmak yerine hizmet olarak kiralıyor; örneğin bir binaya lamba değil, ışık satıyorlar. Böylece ürünü dayanıklı yapmak şirketin kendi çıkarına oluyor."),
          L("Selin Hanım", "Elbette bu geçiş kolay değil. Onarım hakkını güvence altına alan yasalar, ikinci el ürünlere duyulan güvenin artması ve tüketici alışkanlıklarının değişmesi gerekiyor."),
          L("Selin Hanım", "Son olarak şunu vurgulamak isterim: döngüsel ekonomi bir fedakârlık değil, kaynakları daha akıllıca kullanmanın bir yoludur.")
        ]),
        qs: [
          Q("Konuşmacıya göre doğrusal ekonomi modeli hangi varsayıma dayanıyordu?",
            ["Nüfusun azalacağı", "Ürünlerin her zaman onarılabileceği", "Kaynakların sınırsız olduğu"], 2,
            "«Kaynakların sınırsız olduğu varsayımına dayanıyordu»: C."),
          Q("Döngüsel ekonominin temel önerisi nedir?",
            ["Daha fazla fabrika ve geri dönüşüm tesisi kurmak", "Atık kavramını tasarım aşamasında ortadan kaldırmak", "Kullanılan bütün ürünleri geri dönüştürmek"], 1,
            "«Atık kavramını daha tasarım aşamasında ortadan kaldırmak»: B. C — maʼruzachi buni asosiy maqsad emas deydi."),
          Q("Telefon üreticileri örneği neyi göstermektedir?",
            ["Ürünlerin onarılabilir biçimde tasarlanabileceğini", "Telefonların her yıl giderek daha da ucuzladığını", "Bataryaların çevreye hiçbir zarar vermediğini"], 0,
            "Batareya va ekranni foydalanuvchi oʻzi almashtira oladi: A."),
          Q("Konuşmacı geri dönüşümü nasıl tanımlamaktadır?",
            ["Döngüsel ekonominin asıl hedefi", "Enerji tasarrufu sağlayan en iyi yöntem", "Zincirin sonunda yer alan son çare"], 2,
            "«Zincirin en sonunda yer alan… son çaredir»: C."),
          Q("«Lamba değil, ışık satmak» örneğinde şirket için ne değişmektedir?",
            ["Ürünü daha sık yenilemek kârlı hâle gelir.", "Ürünü dayanıklı yapmak şirketin kendi çıkarına olur.", "Şirket lamba yerine elektrik üretmeye başlar."], 1,
            "«Ürünü dayanıklı yapmak şirketin kendi çıkarına oluyor»: B."),
          Q("Konuşmacıya göre bu geçişin önündeki zorluklardan biri hangisidir?",
            ["Onarım hakkını güvence altına alan yasalara ihtiyaç duyulması", "Gereken teknolojinin henüz hiçbir ülkede yeterince gelişmemiş olması", "Şirketlerin bu yeni modelle hiç ilgilenmemesi"], 0,
            "«Onarım hakkını güvence altına alan yasalar… gerekiyor»: A.")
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
        title: "Kent Bostanları",
        text: "Büyük şehirlerde yaşayanların çoğu, yediği sebzenin nerede ve nasıl yetiştiğini bilmiyor. Son yıllarda (1) ___ kent bostanları, bu kopukluğu gidermeyi amaçlıyor. Boş arsalar, okul bahçeleri hatta apartman çatıları, mahalle sakinlerinin birlikte sebze yetiştirdiği yeşil alanlara dönüşüyor.\n\nKent bostanlarının yararları yalnızca taze sebzeyle (2) ___ . Uzmanlara göre toprakla uğraşmak stresi azaltıyor ve ruh sağlığını olumlu yönde etkiliyor. Çocuklar ise bir tohumun nasıl filizlendiğini kendi gözleriyle görerek doğayı daha iyi (3) ___ .\n\nBostanlar, mahalle sakinlerini bir araya getiren birer buluşma noktası da oluyor. Yıllardır aynı apartmanda oturup birbirini tanımayan komşular, burada tecrübelerini (4) ___ ve ürünlerini paylaşıyor.\n\nBununla birlikte bostan kurmak her zaman kolay değil. Şehir toprağı bazen ağır metallerle (5) ___ olabiliyor; bu yüzden ekim yapmadan önce toprağın test edilmesi gerekiyor. Ayrıca bostanların uzun ömürlü olması, gönüllülerin düzenli olarak (6) ___ bağlı.",
        o: ["yaygınlaşan", "aktarıyor", "çalışmasına", "tanıyor", "pahalı", "kuraklık", "sınırlı değil", "kirlenmiş"],
        qs: [
          S("1. boşluk", 0, "«Son yıllarda yaygınlaşan kent bostanları» — soʻnggi yillarda keng tarqalgan shahar polizlari."),
          S("2. boşluk", 6, "«Yalnızca taze sebzeyle sınırlı değil» — faqat yangi sabzavot bilan cheklanmaydi."),
          S("3. boşluk", 3, "«Doğayı daha iyi tanıyor» — tabiatni yaxshiroq taniydi."),
          S("4. boşluk", 1, "«Tecrübelerini aktarıyor» — tajribasini oʻrtoqlashadi."),
          S("5. boşluk", 7, "«Ağır metallerle kirlenmiş olabiliyor» — ogʻir metallar bilan ifloslangan boʻlishi mumkin."),
          S("6. boşluk", 2, "«Gönüllülerin düzenli olarak çalışmasına bağlı» — koʻngillilarning muntazam ishlashiga bogʻliq. Ortiqcha: «pahalı», «kuraklık».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Vaziyatlarni (A–J) va eʼlonlarni (7–14) oʻqing. Har bir eʼlonga mos vaziyatni tanlang. Har biri bir marta ishlatiladi, ikkitasi ortiqcha.",
        o: [
          "Eski kıyafetlerimi atmak istemiyorum; onları başka kıyafetlerle değiştirebileceğim bir yer arıyorum.",
          "Bozulan elektrikli süpürgemi yenisini almadan önce tamir ettirmek istiyorum.",
          "Evime ısı yalıtımı yaptırıp kış aylarındaki doğal gaz faturamı düşürmek istiyorum.",
          "Şehir dışında, doğanın içinde bir ev satın almak istiyorum.",
          "Balkonumda kendi sebzelerimi yetiştirmek istiyorum, ama nereden başlayacağımı bilmiyorum.",
          "Mutfak atıklarımı çöpe atmak yerine gübreye dönüştürmek istiyorum.",
          "İşe her gün arabayla gidiyorum; aynı güzergâhı kullanan biriyle yolculuğu paylaşmak istiyorum.",
          "Çocuğumun okulunda çevre bilinci üzerine bir etkinlik düzenlemek için konuşmacı arıyorum.",
          "Kullanmadığım eski telefonumu satmak istiyorum.",
          "Hafta sonu ailemle birlikte sahildeki çöpleri toplamak gibi gönüllü bir işe katılmak istiyoruz."
        ],
        qs: [
          S("YOL ARKADAŞI — Aynı yöne giden sürücü ve yolcuları buluşturuyoruz. Yakıt masrafını paylaşın, trafiği azaltın. Uygulamamızı hemen indirin.", 6, "Bir yoʻnalishdagi haydovchi va yoʻlovchilarni topishtiradi — har kuni mashinada ishga boradigan odam: G."),
          S("TAKAS PAZARI — Her ayın son pazarı belediye meydanında. Giymediğiniz kıyafetleri getirin, beğendiklerinizle değiştirin. Para geçmez!", 0, "Kiyimlarni almashish bozori: A."),
          S("MAVİ KIYI GÖNÜLLÜLERİ — Bu cumartesi sabah dokuzda sahil temizliğindeyiz. Eldiven ve torbalar bizden; her yaştan gönüllüye kapımız açık.", 9, "Sohilni tozalash, har yoshdagi koʻngillilar — oila bilan: J."),
          S("SAKSIDA SEBZE KURSU — Küçük alanlarda domates, biber ve yeşillik yetiştirmenin püf noktaları. Tohum ve toprak hediyeli, iki haftalık akşam kursu.", 4, "Kichik joyda sabzavot oʻstirish — balkonda: E."),
          S("ENERJİ DOSTU EVLER — Dış cephe ve çatı yalıtımında uzman ekip. Ücretsiz keşif; ısınma giderlerinizi yüzde kırka kadar azaltın.", 2, "Tashqi devor va tom izolyatsiyasi: C."),
          S("YEŞİL ELÇİLER — Okullara ve derneklere ücretsiz çevre semineri veriyoruz. Geri dönüşüm, su tasarrufu ve iklim değişikliği konularında eğlenceli sunumlar.", 7, "Maktablarga bepul ekologik seminar: H."),
          S("TAMİR KAFE — Her perşembe akşamı gönüllü ustalarımızla bozuk ev aletlerinizi birlikte onarıyoruz. Çayımız da bizden!", 1, "Buzilgan uy jihozlarini taʼmirlash — changyutgich: B."),
          S("KOMPOST ATÖLYESİ — Sebze ve meyve kabuklarından evde kompost yapmayı öğrenin. Katılımcılara küçük bir kompost kutusu hediye.", 5, "Oshxona chiqindisidan oʻgʻit: F. Ortiqcha: D (shahar tashqarisidagi uy) va I (eski telefon).")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Oltita xatboshini (I–VI) oʻqing va har biriga mos sarlavhani tanlang (A–H). Har bir sarlavha bir marta ishlatiladi, ikkitasi ortiqcha.",
        title: "Geleceğin Şehirleri",
        o: ["Yağmur Suyunu Toplayan Binalar", "Şehirlerin Isı Adaları", "Arabasız Sokakların Dönüşümü", "Gece Işıklarının Görünmez Zararı", "Atık Isıyla Isınan Mahalleler", "Akıllı Sayaçlarla Bilinçli Tüketim", "Gökdelenlerin Mimari Tarihi", "Kırsaldan Kente Göçün Nedenleri"],
        qs: [
          S("Bazı Avrupa şehirleri merkezdeki sokakları araç trafiğine kapatma kararı aldığında esnaf büyük bir tepki gösterdi; müşterilerinin azalacağından korkuyorlardı. Oysa birkaç yıl içinde tam tersi oldu. Yayaların rahatça dolaşabildiği bu sokaklarda kafeler ve dükkânlar daha çok ziyaretçi ağırlamaya başladı, gürültü ve hava kirliliği azaldı. Bugün bu sokaklar şehrin en canlı yerleri arasında.", 2,
            "Mashinalar uchun yopilgan koʻchalar jonlandi: C.", { h: "I. paragraf" }),
          S("Kurak bölgelerdeki bazı yeni binalar, çatılarına düşen yağmur suyunu depolarda biriktiriyor. Bu su, bahçe sulamasında ve tuvaletlerde kullanılarak şebeke suyuna olan ihtiyacı önemli ölçüde azaltıyor. Ani sağanaklarda ise sokakları su basmasının önüne geçiyor.", 0,
            "Tomga tushgan yomgʻir suvi yigʻiladi: A.", { h: "II. paragraf" }),
          S("Fabrikalar ve veri merkezleri çalışırken büyük miktarda ısı üretir ve bu ısı genellikle havaya verilerek boşa harcanır. İskandinav ülkelerindeki bazı şehirler ise bu atık ısıyı borularla evlere taşıyarak binlerce haneyi ısıtıyor. Böylece hem enerji tasarrufu sağlanıyor hem de karbon salımı azalıyor.", 4,
            "Zavod va serverlarning ortiqcha issiqligi uylarni isitadi: E.", { h: "III. paragraf" }),
          S("Yaz aylarında şehir merkezleri, çevredeki kırsal alanlardan birkaç derece daha sıcak olabiliyor. Bunun başlıca nedeni, güneş ışığını emip geceleri yeniden yayan beton ve asfalt yüzeyler. Uzmanlar, daha fazla ağaç dikilmesini, çatıların açık renge boyanmasını ve yeşil çatıların yaygınlaştırılmasını öneriyor.", 1,
            "Shahar markazi qishloqdan bir necha daraja issiqroq: B.", { h: "IV. paragraf" }),
          S("Eskiden elektrik ve su tüketimimizi ancak ay sonunda gelen faturayla öğrenebiliyorduk. Akıllı sayaçlar ise tüketimi anlık olarak telefonumuza gönderiyor. Hangi cihazın ne kadar enerji harcadığını gören aileler, araştırmalara göre tüketimlerini kendiliğinden yüzde on civarında azaltıyor.", 5,
            "Aqlli hisoblagichlar isteʼmolni darhol koʻrsatadi: F.", { h: "V. paragraf" }),
          S("Geceleri ışıl ışıl aydınlatılan şehirler göz alıcı görünse de aşırı ışık, doğadaki pek çok canlının yaşamını olumsuz etkiliyor. Göçmen kuşlar yönlerini şaşırıyor, deniz kaplumbağası yavruları denize değil, şehrin ışıklarına doğru yürüyor. İnsanlarda ise uyku düzeni bozuluyor. Bu nedenle bazı şehirler sokak lambalarını aşağıya doğru yönlendiriyor ve gece yarısından sonra ışıkları kısıyor.", 3,
            "Tungi yorugʻlik qushlar, toshbaqalar va odamlarga zarar: D. Ortiqcha: G va H.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "B2", o: DYV,
        d: "Matnni oʻqing. 21–24 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 25–29: gap matnga mos kelsa — «Doğru», zid boʻlsa — «Yanlış», matnda bu haqda maʼlumot boʻlmasa — «Verilmemiş».",
        title: "Hızlı Modanın Gerçek Bedeli",
        text: "Bir zamanlar giyim mağazaları yılda iki koleksiyon çıkarırdı: biri yaz, biri kış için. Bugün ise bazı büyük markalar her hafta yeni ürünler sunuyor. «Hızlı moda» adı verilen bu model, son moda kıyafetleri çok düşük fiyatlarla satarak tüketicileri sık sık alışveriş yapmaya teşvik ediyor. Araştırmalara göre bugün bir kişi, yirmi yıl öncesine göre yaklaşık iki kat fazla giysi satın alıyor; ama her birini neredeyse yarı yarıya daha kısa süre giyiyor.\n\nBu modelin çevresel bedeli oldukça ağır. Tek bir pamuklu tişörtün üretimi için binlerce litre su gerekiyor. Kumaşların boyanması sırasında kullanılan kimyasallar ise pek çok ülkede doğrudan nehirlere karışıyor. Sentetik kumaşlar yıkandıkça suya minik plastik lifler bırakıyor ve bu lifler sonunda okyanuslara ulaşıyor. Üstelik satılan giysilerin önemli bir bölümü birkaç yıl içinde çöp sahalarına gidiyor.\n\nHızlı modanın insani boyutu da göz ardı edilmemeli. Düşük fiyatların arkasında, çoğu zaman uzun saatler boyunca düşük ücretlerle ve güvencesiz koşullarda çalışan işçiler bulunuyor.\n\nSon yıllarda bu duruma tepki olarak «yavaş moda» anlayışı yaygınlaşıyor. Bu anlayışı benimseyenler daha az ama daha kaliteli giysi almayı, eskiyen kıyafetlerini onarmayı ve ikinci el ürünleri tercih etmeyi öneriyor. Uzmanlara göre en sürdürülebilir giysi, zaten dolabımızda bulunan giysidir.",
        qs: [
          Q("Metne göre hızlı moda modelinin temel özelliği nedir?",
            ["Yılda yalnızca iki koleksiyon çıkarması", "Yalnızca kaliteli kumaşlar kullanması", "Ürünlerini yalnızca internetten satması", "Sık sık yeni ürünleri düşük fiyatlarla sunması"], 3,
            "Har hafta yangi mahsulot, juda past narx: D."),
          Q("Araştırmalara göre bugün insanlar giysilerini nasıl kullanmaktadır?",
            ["Daha az giysi alıp daha uzun süre giyiyorlar.", "Giysilerini atmak yerine genellikle onarıp giyiyorlar.", "Daha çok giysi alıp her birini daha kısa süre giyiyorlar.", "Çoğunlukla yalnızca ikinci el giysi satın alıyorlar."], 2,
            "«İki kat fazla giysi satın alıyor; ama her birini neredeyse yarı yarıya daha kısa süre giyiyor»: C."),
          Q("Aşağıdakilerden hangisi metinde hızlı modanın çevresel zararları arasında sayılmamıştır?",
            ["Mağazaların çok fazla elektrik tüketmesi", "Pamuk üretiminde çok su harcanması", "Boya kimyasallarının nehirlere karışması", "Sentetik liflerin okyanuslara ulaşması"], 0,
            "Doʻkonlarning elektr sarfi haqida gap yoʻq: A."),
          Q("Uzmanlara göre en sürdürülebilir giysi hangisidir?",
            ["Organik pamuktan yapılmış yeni bir giysi", "İkinci el mağazasından alınan bir giysi", "Geri dönüştürülmüş kumaştan üretilen bir giysi", "Hâlihazırda dolabımızda bulunan bir giysi"], 3,
            "«En sürdürülebilir giysi, zaten dolabımızda bulunan giysidir»: D."),
          S("Giyim mağazaları eskiden de her hafta yeni ürünler sunardı.", 1, "Yanlış: avval yiliga ikki kolleksiya."),
          S("Tek bir pamuklu tişörtün üretimi için büyük miktarda su kullanılmaktadır.", 0, "Doğru: minglab litr suv."),
          S("Hızlı moda ürünlerinin çoğu Asya ülkelerinde üretilmektedir.", 2, "Verilmemiş: qayerda ishlab chiqarilishi aytilmagan."),
          S("Düşük fiyatlı giysilerin üretiminde çalışanların koşulları çoğu zaman ağırdır.", 0, "Doğru: uzoq soatlar, past maosh, kafolatsiz sharoit."),
          S("Yavaş moda anlayışı, daha çok sayıda ama daha ucuz giysi almayı önerir.", 1, "Yanlış: kamroq, lekin sifatliroq kiyim.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "Matnni oʻqing. 30–32 savollarda toʻgʻri javobni tanlang (A, B, C yoki D). 33–35: har bir gap qaysi xatboshiga (A–E) tegishli ekanini toping. Ikkita xatbosh ortiqcha.",
        title: "Yeşil Şehir, Adil Şehir",
        text: "A) Dünya nüfusunun yarısından fazlası bugün şehirlerde yaşıyor ve bu oranın yüzyılın ortasına kadar üçte ikiye ulaşması bekleniyor. Küresel enerji tüketiminin ve karbon salımının büyük bölümünden sorumlu olan şehirler, iklim krizinin hem başlıca nedeni hem de çözümün anahtarı konumunda.\n\nB) Bu nedenle pek çok şehir yönetimi iddialı yeşil dönüşüm planları açıklıyor: geniş parklar, bisiklet yolları, enerji verimli binalar. Ne var ki bu projeler beklenmedik bir yan etkiye yol açabiliyor. Yeşillendirilen mahallelerde konut fiyatları ve kiralar hızla yükseliyor; o mahallenin eski, çoğu zaman dar gelirli sakinleri başka semtlere taşınmak zorunda kalıyor. Araştırmacılar bu olguya «yeşil soylulaştırma» adını veriyor.\n\nC) Ortaya çıkan tablo ironik: çevre kirliliğinden ve sıcak hava dalgalarından en çok etkilenen kesimler, iyileştirme yapıldığında o iyileştirmeden en az yararlanabilenler oluyor. Sürdürülebilirlik, yalnızca çevreyi değil adaleti de gözeten bir anlayışla ele alınmadığında, var olan eşitsizlikleri derinleştirebilir.\n\nD) Bazı şehirler bu sorunu aşmak için farklı yollar deniyor. Yeşil alanları tek bir gösterişli park yerine, şehrin dört bir yanına dağılmış küçük cep parkları biçiminde planlıyorlar. Kira artışlarını sınırlayan düzenlemelerle ve belediyeye ait uygun fiyatlı konutlarla eski sakinlerin mahallelerinde kalmasını sağlamaya çalışıyorlar.\n\nE) Uzmanlar, en kalıcı çözümün planlamaya mahalle sakinlerinin baştan katılması olduğunu vurguluyor. Yukarıdan dayatılan projeler yerine, ihtiyaçları en iyi bilen insanların söz sahibi olduğu süreçler hem daha adil hem de daha uzun ömürlü sonuçlar doğuruyor. Kısacası geleceğin şehri yalnızca yeşil değil, herkes için yaşanabilir olmalı.",
        qs: [
          Q("A paragrafına göre şehirler neden iklim krizinde kilit bir konumdadır?",
            ["Nüfusun hızla azalmakta olduğu ve göç veren yerler oldukları için", "Salımın büyük kısmından sorumlu olup çözümün de anahtarı oldukları için", "Kırsal alanlara göre daha serin ve daha az kirli oldukları için", "Ülkedeki yeşil alanların en çok bulunduğu yerler oldukları için"], 1,
            "«İklim krizinin hem başlıca nedeni hem de çözümün anahtarı»: B."),
          Q("«Yeşil soylulaştırma» nedir?",
            ["Şehirlerdeki parkların ve yeşil alanların özel şirketlere satılması", "Yalnızca zengin mahallelerin daha çok ve daha sık ağaçlandırılması", "Bisiklet yollarının yalnızca şehir merkezinde ve turistik yerlerde yapılması", "Yeşillenen mahallede kiralar artınca eski sakinlerin taşınmak zorunda kalması"], 3,
            "Yashillashtirilgan mahallada ijara oshib, eski aholi koʻchib ketishga majbur boʻladi: D."),
          Q("Yazara göre geleceğin şehri nasıl olmalıdır?",
            ["Yalnızca yeşil değil, herkes için yaşanabilir", "Mümkün olduğunca büyük parklara ve ormanlara sahip", "Tamamen arabasız ve yalnızca yaya yollu", "Yalnızca yeni ve yüksek binalardan oluşan"], 0,
            "«Yalnızca yeşil değil, herkes için yaşanabilir olmalı»: A."),
          S("Kirlilikten en çok zarar görenler, iyileştirmelerden en az yararlananlar olabilmektedir.", 2, "C xatbosh — kinoyali manzara."),
          S("Şehirler, dünyadaki karbon salımının büyük kısmından sorumludur.", 0, "A xatbosh — shaharlar va karbon chiqindisi."),
          S("Kararların mahalle sakinleriyle birlikte alınması daha adil ve kalıcı sonuçlar doğurur.", 4, "E xatbosh. Ortiqcha: B va D.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Belediyeden bir e-posta aldınız:\n\n«Sayın Mahalle Sakinimiz,\n\nGeçen ay mahallenizde ‘Akıllı Atık’ uygulamasını başlattık. Sokaklara doluluk oranını ölçen akıllı konteynerler yerleştirildi; atıklar artık yalnızca konteynerler dolduğunda toplanıyor. Ayrıca geri dönüşüm için ayrı kutular kondu.\n\nBazı sakinlerimiz konteynerlerin evlerine uzak olduğunu, bazıları da geri dönüşüm kutularının nasıl kullanılacağını bilmediğini bildirdi. Siz bu değişikliği nasıl buldunuz? Hangi yönlerini beğendiniz, neleri geliştirmemizi istersiniz?\n\nSaygılarımızla,\nBelediye Temizlik İşleri Müdürlüğü»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "E-pochtani oʻqing. Boshqa shaharda yashaydigan doʻstingiz Ezgi’ga xat yozib, mahallangizdagi bu yangilik haqida aytib bering: nima oʻzgardi, sizga yoqdimi yoki yoʻqmi (taxminan 50 soʻz).",
        tr: "Başka bir şehirde yaşayan arkadaşınız Ezgi’ye bir mektup yazınız. Mahallenizdeki bu yeniliği anlatınız: neler değişti, beğendiniz mi, beğenmediniz mi?",
        m: "Selam Ezgi! Mahallemizde yeni bir uygulama başladı. Sokaklara akıllı çöp konteynerleri kondu; çöpler artık yalnızca konteynerler dolunca toplanıyor. Geri dönüşüm kutuları da var. Bu çok hoşuma gitti, sokaklar daha temiz. Ama en yakın konteyner evimize biraz uzak. Senin şehrinde de böyle bir şey var mı? Görüşmek üzere!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|ezgi"], ["Nima oʻzgardi", "konteyner|geri dönüşüm|çöp|uygulama|kutu"], ["Fikringiz", "beğendim|hoşuma gitti|güzel|temiz|memnun|ama|maalesef|uzak"], ["Savol", "var mı|sen|senin"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Hokimiyatning tozalik boʻlimiga rasmiy xat yozing: yangi tizimning yoqqan tomonlarini, duch kelgan muammolarni aytib, yaxshilash boʻyicha takliflar bering (120–150 soʻz).",
        tr: "Belediye Temizlik İşleri Müdürlüğüne bir mektup yazınız. Yeni uygulamanın beğendiğiniz yönlerini ve yaşadığınız sorunları anlatınız; uygulamanın nasıl geliştirilebileceğine dair önerilerde bulununuz.",
        m: "Sayın Belediye Temizlik İşleri Müdürlüğü,\n\nE-postanız için teşekkür ederim. Mahallemizde başlatılan ‘Akıllı Atık’ uygulamasıyla ilgili görüşlerimi paylaşmak istiyorum.\n\nÖncelikle uygulamanın genel olarak başarılı olduğunu düşünüyorum. Konteynerler artık taşmadığı için sokaklarımız çok daha temiz ve kötü koku sorunu büyük ölçüde ortadan kalktı. Çöp kamyonlarının daha az gelmesi de gürültüyü azalttı.\n\nNe yazık ki bazı sorunlar da var. Bizim sokağımızdaki konteyner kaldırıldı ve en yakını şimdi yaklaşık üç yüz metre uzakta. Bu durum özellikle yaşlı komşularımız için büyük bir zorluk. Ayrıca geri dönüşüm kutularının üzerinde hangi atığın nereye atılacağını gösteren bir açıklama bulunmuyor; bu yüzden pek çok kişi atıkları yanlış kutuya atıyor.\n\nBu nedenle konteyner sayısının artırılmasını ve kutuların üzerine resimli açıklamalar konmasını öneriyorum. Mahallede kısa bir bilgilendirme toplantısı da düzenlenebilir.\n\nİlginiz için şimdiden teşekkür ederim.\n\nSaygılarımla,\nCan Yıldız",
        need: [["Rasmiy murojaat", "sayın|değerli|müdürlüğü"], ["Yoqqan tomonlar", "başarılı|temiz|memnun|azalttı|olumlu|beğendim"], ["Muammolar", "ne yazık ki|maalesef|sorun|uzak|zorluk|yanlış"], ["Takliflar", "öner|rica|olmalı|gerek|artırılmasını|düzenlenebilir"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Shahar hayoti haqidagi onlayn muhokamada qatnashyapsiz. Savol: «Shahar markazlarida shaxsiy avtomobildan foydalanish taqiqlanishi kerakmi?» Fikringizni dalillar va misollar bilan post (blog) koʻrinishida yozing (180–200 soʻz).",
        tr: "Şehir hayatını ele alan bir çevrim içi tartışmaya katılıyorsunuz. Soru şu: “Şehir merkezlerinde özel araç kullanımı yasaklanmalı mı?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Şehir merkezi kimin için?\n\nMerhaba arkadaşlar! Her gün şehir merkezinde çalışan biri olarak bu konudaki düşüncelerimi paylaşmak istiyorum.\n\nBence şehir merkezlerinde özel araç kullanımı büyük ölçüde sınırlandırılmalı. Çünkü merkezdeki trafik hem zamanımızı hem de sağlığımızı tüketiyor. Örneğin benim işe gitmem arabayla kırk dakika sürüyordu, metroyla ise yalnızca on beş dakika sürüyor. Ayrıca egzoz gazları hava kirliliğinin en önemli nedenlerinden biri; bu kirlilik özellikle çocukların ve yaşlıların sağlığını tehdit ediyor. Arabasız sokaklar, yayalar ve bisikletliler için çok daha güvenli. Avrupa’daki bazı şehirlerde arabaya kapatılan sokaklarda dükkânların daha çok müşteri kazandığı da biliniyor.\n\nÖte yandan tam bir yasağın bazı insanları zor durumda bırakacağını da kabul etmeliyiz. Engelli bireyler, yaşlılar ve küçük çocuklu aileler için araba bazen bir lüks değil, bir ihtiyaç. Merkezde dükkânı olan esnafın da mallarını taşıyabilmesi gerekiyor. Üstelik toplu taşıması yetersiz olan bir şehirde yasak, insanları işe gitmekte zorlanır hâle getirebilir.\n\nSonuç olarak, yasaktan önce güçlü bir toplu taşıma sistemi kurulmalı. Engelliler, acil durum araçları ve belirli saatlerde mal taşıyan araçlar için istisnalar tanınmalı. Böylece şehir merkezleri gerçekten herkesin keyifle yaşadığı yerler hâline gelebilir.\n\nSiz ne düşünüyorsunuz? Kendi şehrinizde arabasız bir merkez hayal edebiliyor musunuz? Yorumlarda paylaşın!",
        need: [["Mavzu", "araç|araba|şehir merkezi|trafik"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Dalil va misol", "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"], ["Ikkinchi tomon", "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"], ["Oʻquvchiga murojaat", "siz ne düşünüyorsunuz|sizce|yorum|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Uchta savolga javob bering. Har biriga 30 soniya vaqt bor. Toʻliq gaplar bilan, misol keltirib gapiring.",
        qs: [
          { q: "Yaşadığınız şehirde en çok neyi seviyorsunuz?", kw: "şehir|sev|park|tarih|insan|deniz|yemek|sokak|çünkü|hareketli|sakin",
            m: "Yaşadığım şehirde en çok tarihî sokaklarını seviyorum. Hafta sonları eski mahallelerde yürüyüş yapıyor, küçük kafelerde çay içiyorum. İnsanlar da çok misafirperver. Ama trafik bazen beni gerçekten yoruyor." },
          { q: "Evinizde çevreyi korumak için neler yapıyorsunuz?", kw: "çevre|geri dönüşüm|ayır|su|elektrik|tasarruf|plastik|poşet|kapat|lamba",
            m: "Evde atıkları ayrı ayrı topluyoruz; plastikleri, kâğıtları ve camları farklı kutulara atıyoruz. Odadan çıkarken lambaları kapatıyor, dişlerimi fırçalarken suyu açık bırakmıyorum. Markete de her zaman bez çantayla gidiyorum." },
          { q: "İşe ya da okula genellikle nasıl gidiyorsunuz?", kw: "otobüs|metro|araba|bisiklet|yürü|dakika|trafik|ucuz|hızlı|genellikle",
            m: "Genellikle metroyla gidiyorum, çünkü hem hızlı hem de ucuz. Yolculuk yaklaşık yirmi dakika sürüyor ve bu sürede kitap okuyorum. Hava güzel olduğunda ise bisikletle gitmeyi tercih ediyorum." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["trafiksikisik", "bisikletyolu"], lv: "B1",
        d: "Ikki rasmga qarang va savollarga javob bering. Birinchi savolga 45 soniya, qolganlariga 30 soniyadan vaqt bor.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|trafik|araba|kalabalık|bisiklet|yol|ağaç|gürültü|duman|karşılaştır|farklı|birinci|ikinci",
            m: "Birinci resimde trafikte sıkışıp kalmış onlarca araba görüyorum. Hava gri ve dumanlı, sürücüler sinirli görünüyor. İkinci resimde ise ağaçlarla çevrili geniş bir bisiklet yolu var. İnsanlar bisikletle rahatça ilerliyor, bazıları da yürüyor. Birinci resim stresli ve gürültülü bir şehri, ikincisi ise sakin ve sağlıklı bir şehri gösteriyor." },
          { q: "Sizce şehirlerde trafik sorunu nasıl çözülebilir?", kw: "trafik|toplu taşıma|metro|otobüs|bisiklet|yol|ucuz|paylaş|çözüm|bence|daha",
            m: "Bence en önemli çözüm toplu taşımayı geliştirmek. Metro ve otobüsler daha sık, daha ucuz ve daha temiz olursa insanlar arabalarını evde bırakır. Ayrıca güvenli bisiklet yolları yapılmalı. Aynı yöne giden insanlar arabalarını paylaşabilir." },
          { q: "Büyük bir şehirde mi, yoksa küçük bir kasabada mı yaşamayı tercih edersiniz? Neden?", kw: "şehir|kasaba|tercih|sakin|iş|imkân|sessiz|doğa|kalabalık|çünkü|bence",
            m: "Ben şimdilik büyük bir şehirde yaşamayı tercih ediyorum, çünkü iş ve eğitim imkânları daha fazla. Tiyatroya, sinemaya gitmek de kolay. Ama emekli olduğumda doğanın içinde, sakin bir kasabada yaşamak isterim." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["plastiksahil"], lv: "B2",
        d: "Rasmga qarang. Bir daqiqa tayyorlaning, keyin ikki daqiqa davomida uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce plastik kirliliğinin en önemli nedenleri neler?", "Siz günlük hayatınızda plastik kullanımını azaltmak için neler yapıyorsunuz?", "Bu sorunun çözümünde devletlerin ve bireylerin sorumluluğu nedir?"],
            kw: "plastik|sahil|deniz|şişe|poşet|çöp|tek kullanımlık|bez çanta|matara|geri dönüşüm|devlet|yasa|birey|sorumluluk|gönüllü",
            m: "Resimde plastik şişelerle, poşetlerle ve ambalajlarla dolu bir sahil görüyorum. Birkaç gönüllü eldivenlerle çöpleri topluyor; bir martı da çöplerin arasında yiyecek arıyor. Bu manzara gerçekten çok üzücü. Bence plastik kirliliğinin en önemli nedeni tek kullanımlık ürünler. Bir şişe suyu birkaç dakikada içiyoruz, ama o şişe doğada yüzlerce yıl kalıyor. Ayrıca geri dönüşüm sistemlerinin yetersiz olması ve insanların çöplerini doğaya bırakması da sorunu büyütüyor. Ben günlük hayatımda plastik kullanımını azaltmak için birkaç şey yapıyorum. Her zaman yanımda bir matara taşıyorum ve markete bez çantayla gidiyorum. Kahve aldığımda kendi bardağımı kullanıyorum. Bence bu sorunun çözümünde hem devletlere hem de bireylere görev düşüyor. Devletler tek kullanımlık plastikleri yasalarla sınırlandırmalı ve geri dönüşümü kolaylaştırmalı. Üreticiler de daha az ambalaj kullanmaya teşvik edilmeli. Bireyler ise alışkanlıklarını değiştirmeli ve çocuklarına doğayı korumayı öğretmeli. Sonuçta deniz hepimizin." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Fikrni ikki tomondan muhokama qiling va oʻz qarashingizni ayting. Jadvaldagi dalillardan foydalanishingiz mumkin.",
        qs: [
          { q: "«Çevreyi kirleten ürünlere ek vergi getirilmeli mi?»",
            pro: ["İnsanları çevre dostu ürünlere yönlendirir.", "Toplanan vergi çevre projelerine harcanabilir.", "Kirletenin bedel ödemesi adil bir ilkedir."],
            con: ["Fiyatların artması en çok dar gelirli aileleri etkiler.", "Şirketler ek maliyeti doğrudan tüketiciye yansıtır.", "Vergi tek başına alışkanlıkları değiştirmeye yetmeyebilir."],
            kw: "vergi|çevre|kirlet|fiyat|ürün|tüketici|dar gelirli|adil|teşvik|alternatif|şirket|alışkanlık|bence|öte yandan",
            m: "Çevreyi kirleten ürünlere ek vergi getirilmesi, ekonomi ile çevre arasındaki dengeyi sorgulayan önemli bir tartışma. Bu fikri savunanlar, verginin insanları çevre dostu ürünlere yönlendireceğini söylüyor. Gerçekten de bazı ülkelerde plastik poşetlere küçük bir ücret konduğunda poşet kullanımının kısa sürede büyük ölçüde azaldığı görüldü. Ayrıca toplanan vergiler, geri dönüşüm tesisleri ya da toplu taşıma gibi çevre projelerine harcanabilir. Kirletenin bedel ödemesi de bana göre son derece adil bir ilke. Öte yandan bu uygulamanın sosyal bir maliyeti olduğunu da göz ardı edemeyiz. Fiyatların artması en çok dar gelirli aileleri etkiler; çünkü onlar daha pahalı alternatifleri satın alamayabilir. Şirketler de ek maliyeti çoğu zaman doğrudan tüketiciye yansıtır. Üstelik çevre dostu bir alternatif yoksa, vergi yalnızca hayatı pahalılaştırır ama alışkanlıkları değiştirmez. Bence ek vergi doğru bir araç, ama tek başına yeterli değil. Vergiden elde edilen gelirin bir bölümü dar gelirli ailelere destek olarak geri verilmeli ve aynı zamanda uygun fiyatlı alternatifler teşvik edilmeli. Kısacası amaç insanları cezalandırmak değil, onlara daha iyi seçenekler sunmak olmalı." }
        ]
      }
    ]
  }
};
