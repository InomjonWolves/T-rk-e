// 16. Bilet — «Bilgi, beden ve sanat» (2026-12-09). Our own ticket on the frame of b1–b4; its ideas come from the deneme book's
// sixth test (the caracal, a campus map, garlic, sleep, self-sacrifice, what art gives us, Karagöz and Hacivat, job ads,
// Ibn Sina, brain drain, free public Wi-Fi, smart homes), every text, dialogue and question is rewritten and made harder.
// The book's text on cryptocurrencies is replaced by the sharing economy (Bitcoin is in b1).
// tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b16", tr: "16. Bilet", uz: "16-bilet · Bilim, tana va sanʼat",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Geçen hafta sonu çok yağmur yağdı.", "Hafta içi her gün çalışıyorum.", "Evet, ailemi ziyarete gideceğim."], 2,
            "Savol: «Hafta sonu bir planın var mı?» (dam olish kuniga rejang bormi?) — C: ha, oilamni koʻrgani boraman.", { audio: ask("Ayşe", "f", "Hafta sonu bir planın var mı?") }),
          Q(Q1, ["Dil öğrenmek gerçekten sabır istiyor.", "Japonca, ama daha çok yeniyim.", "Türkçe dersleri salı günleri."], 1,
            "Savol: «Hangi dili öğreniyorsun?» (qaysi tilni oʻrganyapsan?) — B: yapon tili, lekin hali yangiman.", { audio: ask("Can", "m", "Hangi dili öğreniyorsun?") }),
          Q(Q1, ["Bence rengi sana çok yakıştı.", "Mağaza saat dokuzda kapanıyor.", "Elbiseler ikinci kattaymış."], 0,
            "Savol: «Bu elbise bana yakıştı mı?» (bu koʻylak menga yarashdimi?) — A: menimcha, rangi senga juda yarashdi.", { audio: ask("Oya", "f", "Bu elbise bana yakıştı mı?") }),
          Q(Q1, ["Yarın sabah erkenden gelirim.", "Yarım saattir; otobüs hâlâ yok.", "Otobüs durağı biraz ileride."], 1,
            "Savol: «Ne zamandır bekliyorsun?» (qachondan beri kutyapsan?) — B: yarim soatdan beri; avtobus hali yoʻq.", { audio: ask("Cem", "m", "Ne zamandır bekliyorsun?") }),
          Q(Q1, ["Toplantı çok verimli geçti.", "Çocuğum hastalandı, doktora gittik.", "Bir sonraki toplantı ayın onunda."], 1,
            "Savol: «Neden toplantıya gelmedin?» (nega yigʻilishga kelmading?) — B: bolam kasal boʻlib qoldi, shifokorga bordik.", { audio: ask("Ece", "f", "Neden toplantıya gelmedin?") }),
          Q(Q1, ["Sinema evime çok yakın.", "Bu akşam film izleyelim mi?", "Çok, herkese tavsiye ederim."], 2,
            "Savol: «Filmi beğendin mi?» (film yoqdimi?) — C: juda, hammaga tavsiya qilaman.", { audio: ask("Tolga", "m", "Filmi beğendin mi?") }),
          Q(Q1, ["Hayır, kardeşimin; ödünç aldım.", "Bisiklet sürmeyi babam öğretti.", "Bisiklet yolu parkın içinden geçiyor."], 0,
            "Savol: «Bu bisiklet senin mi?» (bu velosiped senikimi?) — A: yoʻq, ukamniki; qarzga oldim.", { audio: ask("Gül", "f", "Bu bisiklet senin mi?") }),
          Q(Q1, ["Spor yapmak bana çok iyi geliyor.", "Pazartesi ve çarşamba akşamları.", "Salonun aylık ücreti beş yüz lira."], 1,
            "Savol: «Hangi günler spor salonuna gidiyorsun?» (qaysi kunlari sport zaliga borasan?) — B: dushanba va chorshanba kechqurunlari.", { audio: ask("Kaan", "m", "Hangi günler spor salonuna gidiyorsun?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B2", o: DY,
        d: "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Spiker: "f" }, [
          L("Spiker", "Kulaklarının ucundaki uzun siyah tüylerle tanınan karakulak, orta büyüklükte yabani bir kedidir. Adını da Türkçeden alır: «kara kulak»."),
          L("Spiker", "Karakulak, uyum yeteneği yüksek bir hayvandır. Kurak bozkırlarda, çalılık alanlarda, kayalık dağ yamaçlarında ve seyrek ormanlarda yaşayabilir. Suyun az olduğu yerlerde, ihtiyacının önemli bir bölümünü avlarının vücut sıvısından karşılar."),
          L("Spiker", "En şaşırtıcı yeteneği, güçlü arka bacaklarıdır. Karakulak, yerden üç metreye kadar sıçrayıp havalanan kuşları uçarken yakalayabilir. Kemirgenler ve küçük memeliler de başlıca avları arasındadır."),
          L("Spiker", "Çoğunlukla gece ve alacakaranlıkta avlanır. Yalnız yaşamayı tercih eder; her karakulağın kendine ait bir bölgesi vardır ve bu bölgeyi işaretleyerek diğerlerine karşı korur."),
          L("Spiker", "Dişi karakulak genellikle iki ila dört yavru doğurur. Yavrular yaklaşık on hafta anne sütüyle beslenir, ama avlanmayı öğrenene kadar, yani dokuz on ay boyunca annelerinin yanında kalırlar."),
          L("Spiker", "Türkiye’de karakulak oldukça nadir görülür. Sayılarının azalması nedeniyle avlanması yasaktır ve tür koruma altındadır. Son yıllarda bazı bölgelerde fotokapanlarla görüntülenmesi, araştırmacılara umut veriyor.")
        ]),
        qs: [
          S("Karakulak yalnızca yoğun ormanlarda yaşayabilen bir hayvandır.", 1, "Yanlış: dashtlarda, butazorlarda, togʻ yonbagʻirlarida ham yashaydi."),
          S("Karakulak, havalanan kuşları sıçrayarak yakalayabilir.", 0, "Doğru: uch metrgacha sakrab, uchayotgan qushni ushlaydi."),
          S("Karakulaklar genellikle kalabalık gruplar hâlinde avlanır.", 1, "Yanlış: yolgʻiz yashaydi va oʻz hududini qoʻriqlaydi."),
          S("Karakulak, su ihtiyacının bir bölümünü avlarından karşılayabilir.", 0, "Doğru: suv kam joyda ehtiyojini oʻljasining tana suyuqligidan oladi."),
          S("Yavrular doğduktan birkaç hafta sonra annelerinden ayrılır.", 1, "Yanlış: toʻqqiz-oʻn oy onasi yonida qoladi."),
          S("Türkiye’de karakulak, sayısı az olduğu için koruma altındadır.", 0, "Doğru: ovlash taqiqlangan, tur muhofazada.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
        o: ["Çevrim içi derslerle bir enstrüman öğrenmek", "Bir uygulamayla çocuğun uyku düzenini kurmak", "Sağlıklı yemek aboneliğinin sağladığı kolaylık", "Spor salonunda kazanılan öz güven", "Akıllı cihazlarla evi yeniden düzenlemek", "Doğada yürüyerek huzur bulmak"],
        audio: A({ Selma: "f", Burak: "m", Leyla: "f", Emre: "m" }, [
          L("Selma", "Oğlum her gece saatlerce uyumamak için direniyordu. Bir arkadaşımın önerisiyle telefonuma bir uygulama indirdim. Her akşam aynı saatte ışıkları kısıp uygulamadaki sakin masallardan birini açıyoruz; bitince hafif bir yağmur sesi başlıyor. İki hafta içinde oğlum kendiliğinden yatağına gitmeye başladı."),
          L("Burak", "İş yoğunluğundan dolayı yıllarca ayakta, ne bulursam onu yedim. Geçen yıl haftalık bir yemek aboneliğine başladım: diyetisyenlerin hazırladığı menüler her pazartesi kapıma geliyor. Artık market listesiyle, akşam ne pişireceğimle uğraşmıyorum; hem kilo verdim hem de akşamlarım bana kaldı."),
          L("Leyla", "Çocukken piyano çalmayı hep istemiştim ama yakınımızda bir hoca yoktu. Kırk yaşında, başka bir şehirde yaşayan bir öğretmenle görüntülü derslere başladım. Öğretmenim ellerimi kameradan izleyip hatalarımı anında düzeltiyor. Geçen ay ilk kez bir parçayı baştan sona hatasız çaldım."),
          L("Emre", "Çok utangaç bir çocuktum; eskiden insanlardan kaçmak için uzun yürüyüşlere çıkardım. Bir arkadaşım beni spor salonuna sürükledi. Her hafta biraz daha ağır kaldırdıkça, sadece bedenim değil, kendime bakışım da değişti. Artık toplantılarda söz almaktan çekinmiyorum.")
        ]),
        qs: [
          S("1. konuşmacı (Selma)", 1, "Ilova va ertaklar bilan oʻgʻlining uyqu tartibi: B."),
          S("2. konuşmacı (Burak)", 2, "Dietologlar tayyorlagan taomlar obunasi: C."),
          S("3. konuşmacı (Leyla)", 0, "Video darslar bilan pianino oʻrganish: A."),
          S("4. konuşmacı (Emre)", 3, "Sport zalida oʻziga ishonch: D. F — uzoq yurishlar faqat oʻtmishda edi. Ortiqcha: E va F.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
        map: {
          w: 370, h: 200,
          roads: [{ t: "Kampüs Yolu", x: 338, y: 0, w: 28, h: 200, v: true }, { t: "Park Yolu", x: 0, y: 4, w: 338, h: 18 }],
          gate: { t: "Giriş", x: 312, y: 92, w: 26, h: 16 },
          paths: [[312, 100, 22, 100]],
          marks: [{ t: "Havuz", x: 180, y: 100, r: 11 }],
          img: { src: "img/mock/b16-kroki.jpg", w: 1000, h: 562, alt: "Kroki: kampüs — doğuda Kampüs Yolu ve Giriş, kuzeyde Park Yolu, batıya giden yolun ortasında Havuz; A–H harfli binalar" },
          boxes: [
            { l: "A", x: 240, y: 32, w: 66, h: 56 }, { l: "B", x: 240, y: 112, w: 66, h: 56 },
            { l: "C", x: 118, y: 32, w: 46, h: 56 }, { l: "D", x: 118, y: 112, w: 46, h: 56 },
            { l: "E", x: 30, y: 32, w: 70, h: 56 }, { l: "F", x: 30, y: 112, w: 70, h: 56 },
            { l: "G", x: 196, y: 112, w: 36, h: 56 }, { l: "H", x: 196, y: 32, w: 36, h: 56 }
          ]
        },
        audio: A({ Kaan: "m" }, [
          L("Kaan", "Kampüse hoş geldiniz! Kampüs Yolu’ndaki doğu girişinden içeri girdik ve şimdi ana yürüyüş yolundan batıya doğru ilerleyeceğiz."),
          L("Kaan", "Girişten girer girmez sağınızda gördüğünüz bina Öğrenci Yurdu. Yurdun tam karşısındaki bina ise spor salonu."),
          L("Kaan", "Biraz daha yürüyün. Havuza varmadan önce iki küçük bina var: sağdaki kafeterya, soldaki ise Araştırma Merkezi. Laboratuvarlar orada."),
          L("Kaan", "Havuzu geçtikten sonra sağınızdaki ilk bina Öğretim Merkezi; derslerin büyük çoğunluğu burada yapılıyor."),
          L("Kaan", "Ana yolun sonuna, yani kampüsün en batısına geldiğimizde, sağınızda Park Yolu’na bakan bina Park Yolu Daireleri; yüksek lisans öğrencileri ve aileleri orada kalıyor."),
          L("Kaan", "Dairelerin tam karşısındaki bina ise kreş. Çalışanlarımızın ve öğrencilerimizin çocukları gün boyu burada.")
        ]),
        qs: [
          S("Öğrenci Yurdu", 0, "Sharqdagi kirishdan gʻarbga yurganda darhol oʻngdagi (shimoldagi) bino: A. B — roʻparasi, sport zali."),
          S("Araştırma Merkezi", 6, "Hovuzgacha boʻlgan ikki kichik binoning chapdagisi (janubdagisi): G. H — kafeteriy."),
          S("Öğretim Merkezi", 2, "Hovuzdan keyin oʻngdagi birinchi bino: C."),
          S("Park Yolu Daireleri", 4, "Yoʻlning oxirida, oʻng tomonda, Park Yolu’ga qaragan bino: E."),
          S("Kreş", 5, "Uylarning roʻparasi: F. Ortiqcha: B, D, H.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Mehmet Bey’e göre sarımsağın faydalı bileşeni ne zaman oluşur?",
            ["Sarımsak bütün hâlde yutulduğunda", "Sarımsak ezildiğinde ya da doğrandığında", "Sarımsak uzun süre kaynatıldığında"], 1,
            "«Ezildiğinde ya da doğrandığında… allisin oluşuyor»: B. A — butunligicha yutish deyarli foyda bermaydi.",
            { h: "1-suhbat · Sarimsoq", audio: A({ Gül: "f", "Mehmet Bey": "m" }, [
              L("Gül", "Mehmet Bey, sarımsağın çok faydalı olduğunu duyuyoruz. Bu bir inanış mı, yoksa bilimsel bir gerçek mi?"),
              L("Mehmet Bey", "Bilimsel bir temeli var. Sarımsaktaki en önemli bileşen allisin. İlginç olan, bütün bir sarımsak dişinde allisin bulunmaması. Diş ezildiğinde ya da doğrandığında, hücrelerdeki iki madde birbiriyle karşılaşıyor ve allisin o anda oluşuyor. Sarımsağın o keskin kokusu da buradan geliyor."),
              L("Gül", "Yani bazı insanların yaptığı gibi bütün bir dişi yutmanın faydası yok mu?"),
              L("Mehmet Bey", "Çok az. Bir de şuna dikkat etmek gerekiyor: allisin ısıya dayanıksız. Bu yüzden sarımsağı ezdikten sonra yemeğe eklemeden önce on dakika kadar bekletmenizi öneririm; böylece bileşen oluşmaya zaman bulur ve pişirme sırasında tamamen kaybolmaz.")
            ]) }),
          Q("Mehmet Bey, sarımsağı pişirmeden önce ne yapılmasını öneriyor?",
            ["Ezdikten sonra bir süre bekletmeyi", "Bütün dişleri suda haşlamayı", "Kabuğuyla birlikte kızartmayı"], 0,
            "«Ezdikten sonra… on dakika kadar bekletmenizi öneririm»: A."),
          Q("Tolga Bey’e göre ekranların uykuya etkisi nedir?",
            ["Göz yorgunluğunu tamamen ortadan kaldırması", "Mavi ışığın uyku hormonunu geciktirmesi", "Uykuya dalmayı belirgin biçimde hızlandırması"], 1,
            "«Mavi ışık… melatonin salgılanmasını geciktiriyor»: B.",
            { h: "2-suhbat · Sogʻlom uyqu", audio: A({ Sunucu: "f", Tolga: "m" }, [
              L("Sunucu", "Tolga Bey, iyi bir uyku için yatak odası nasıl olmalı?"),
              L("Tolga", "Serin, karanlık ve sessiz. Oda sıcaklığının on sekiz derece civarında olması idealdir; çok sıcak bir odada vücut ısısı düşemediği için uykuya dalmak zorlaşır. Yatmadan bir saat önce ışıkları yavaş yavaş kısmak da beyne «gün bitiyor» mesajı verir."),
              L("Sunucu", "Peki yatakta telefona bakmak ne kadar zararlı?"),
              L("Tolga", "Ekranların yaydığı mavi ışık, uyku hormonu olan melatoninin salgılanmasını geciktiriyor. Üstelik okuduğumuz bir mesaj ya da izlediğimiz bir video zihnimizi uyanık tutuyor."),
              L("Sunucu", "Hafta içi az uyuyup hafta sonu uzun uyuyanlar için ne söylersiniz?"),
              L("Tolga", "Hafta sonu uzun uyumak biraz rahatlatır, ama haftanın uykusuzluğunu tam olarak telafi etmez. Üstelik pazartesi sabahı uyum saatimizi bozar. En iyisi her gün aynı saatte yatıp kalkmak.")
            ]) }),
          Q("Tolga Bey, hafta sonu uzun uyumak hakkında ne düşünüyor?",
            ["Haftanın bütün uykusuzluğunu telafi eder.", "Rahatlatır, ama eksik uykuyu tam karşılamaz.", "Sağlık açısından hiçbir faydası yoktur."], 1,
            "«Biraz rahatlatır, ama haftanın uykusuzluğunu tam olarak telafi etmez»: B."),
          Q("Leyla Hanım kendisi için neden «maalesef fedakârım» diyor?",
            ["Hayır diyemediği için kendini ihmal ettiği için", "Çevresi onun iyiliklerini hiç fark etmediği için", "Fedakârlığın toplumda değer görmediği için"], 0,
            "«Kimseye hayır diyemiyorum… kendime hiç zaman kalmıyor»: A.",
            { h: "3-suhbat · «Afsuski, fidoyiman»", audio: A({ Sunucu: "f", Leyla: "f" }, [
              L("Sunucu", "Leyla Hanım, yeni kitabınızın adı «Maalesef Fedakârım». Fedakârlık güzel bir şey değil mi? Neden «maalesef»?"),
              L("Leyla", "Güzel, ama ölçüsü kaçınca insanı tüketiyor. Ben yıllarca kimseye hayır diyemedim. Arkadaşım taşınacak, ben yardıma gidiyorum; iş yerinde biri işini yetiştiremiyor, ben üstleniyorum. Sonunda kendime, sağlığıma, sevdiğim işlere hiç zaman kalmadı."),
              L("Sunucu", "Çevrenizdekiler bunun farkında mıydı?"),
              L("Leyla", "Fazlasıyla. Hatta zamanla benim her şeye «evet» diyeceğimi varsaymaya başladılar. Bu da beni hem yordu hem de kırdı."),
              L("Sunucu", "Peki şimdi ne öneriyorsunuz?"),
              L("Leyla", "Fedakârlığı bırakmayı değil, ona sınır koymayı. Başkasına yardım etmek, kendinizi tamamen unutmanız anlamına gelmemeli. Sağlıklı bir «hayır», uzun vadede ilişkileri de korur.")
            ]) }),
          Q("Leyla Hanım’ın önerisi nedir?",
            ["Başkalarına yardım etmeyi tamamen bırakmak", "Fedakârlığa sağlıklı sınırlar koymak", "Yalnızca aile üyelerine yardım etmek"], 1,
            "«Fedakârlığı bırakmayı değil, ona sınır koymayı»: B.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Elif Hoca": "f" }, [
          L("Elif Hoca", "Bugün basit görünen ama yanıtı hiç de basit olmayan bir soruyla başlamak istiyorum: sanat neden var?"),
          L("Elif Hoca", "En genel tanımıyla sanat, insanın doğa ve çevresi karşısında yaşadığı duygu ve düşünceleri estetik bir biçimde ifade etmesidir. Bu ifade bir resim, bir melodi, bir dans ya da bir şiir olabilir."),
          L("Elif Hoca", "Sanat insanlık kadar eskidir. Bilinen en eski mağara resimlerinin kırk bin yıldan daha eski olduğu düşünülüyor. Yani insanlar yazıyı bulmadan çok önce, deneyimlerini resimlerle birbirine anlatıyordu. Bu açıdan sanat, belki de insanın ilk iletişim biçimlerinden biridir."),
          L("Elif Hoca", "Sanatın bireye etkisi de bilimsel olarak inceleniyor. Bir araştırmada, daha önce hiç sanat eğitimi almamış katılımcıların bile yalnızca kırk beş dakika resim yaptıktan sonra stres hormonu düzeylerinin belirgin biçimde düştüğü görülmüş. Demek ki sanatın faydası yetenekli olmaya bağlı değil."),
          L("Elif Hoca", "Sanat eğitimi alan çocuklarda ise başka kazanımlar dikkat çekiyor: bir eseri bitirmenin verdiği öz güven, başkalarının duygularını anlama becerisi, yani empati, ve bir koroda ya da tiyatro grubunda birlikte çalışmayı öğrenmek."),
          L("Elif Hoca", "Sık yapılan bir hata, sanatı bilimin karşıtı olarak görmektir. Oysa Leonardo da Vinci, insan anatomisini resim yapabilmek için inceledi; pek çok bilim insanı da en önemli buluşlarının hayal gücü sayesinde mümkün olduğunu söyler."),
          L("Elif Hoca", "Sonuç olarak sanat bir lüks değil; bireyin iç dünyasını zenginleştiren, toplumu daha duyarlı kılan temel bir ihtiyaçtır.")
        ]),
        qs: [
          Q("Konuşmacıya göre sanat nedir?",
            ["İnsanları yalnızca eğlendirmeye yarayan bir uğraş", "Duygu ve düşüncelerin estetik biçimde ifadesi", "Yalnızca resim ve müzikten oluşan bir faaliyet"], 1,
            "«Duygu ve düşünceleri estetik bir biçimde ifade etmesidir»: B."),
          Q("Mağara resimlerinden hangi sonuç çıkarılmaktadır?",
            ["Sanatın yazıdan önce bir iletişim aracı olduğu", "Sanatın yalnızca zenginlere özgü olduğu", "İlk resimlerin dinî törenler için yapıldığı"], 0,
            "«Yazıyı bulmadan çok önce… ilk iletişim biçimlerinden biri»: A."),
          Q("Konuşmacının aktardığı araştırma neyi göstermektedir?",
            ["Yalnızca yetenekli kişilerin sanattan fayda gördüğünü", "Resim yapmanın stresi azaltabildiğini", "Sanat eğitiminin en az bir yıl sürmesi gerektiğini"], 1,
            "«Kırk beş dakika resim yaptıktan sonra stres hormonu düzeyleri… düşmüş»: B."),
          Q("Konuşmacıya göre sanat eğitimi çocuklara aşağıdakilerden hangisini kazandırmaz?",
            ["Bir eseri bitirmenin verdiği öz güveni", "Başkalarının duygularını anlama becerisini", "Laboratuvarda deney yapma yeteneğini"], 2,
            "Oʻziga ishonch, empatiya va jamoada ishlash sanab oʻtilgan; laboratoriya tajribasi yoʻq: C."),
          Q("Leonardo da Vinci örneği neyi desteklemek için kullanılmıştır?",
            ["Sanatla bilimin birbirini beslediğini", "Ressamların bilimden uzak durması gerektiğini", "Anatominin yalnızca hekimleri ilgilendirdiğini"], 0,
            "Sanʼat va ilm bir-biriga zid emas — Leonardo misoli: A."),
          Q("Konuşmacının vardığı sonuç nedir?",
            ["Sanat, toplumun temel bir ihtiyacıdır.", "Sanat, yalnızca boş zaman etkinliğidir.", "Sanat eğitimi isteğe bağlı olmalıdır."], 0,
            "«Sanat bir lüks değil… temel bir ihtiyaçtır»: A.")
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
        title: "Perdenin Ardındaki İki Dost: Karagöz ve Hacivat",
        text: "Karagöz ve Hacivat, Türk gölge oyununun en tanınmış iki karakteridir. Oyun, arkasından ışık verilen beyaz bir perdeye, deve ya da sığır derisinden yapılmış renkli figürlerin gölgelerinin (1) ___ dayanır. Figürler ışığı geçirecek kadar ince işlendiği için perdede renkli birer görüntü gibi belirir.\n\nBütün karakterleri tek bir sanatçı, «hayalî» canlandırır: figürleri sopalarla oynatırken her birine farklı bir ses (2) ___. Karagöz okumamış ama zeki ve dobra bir halk adamıdır; Hacivat ise süslü, ağdalı bir dil kullanmayı seven, kendini bilgili sayan bir karakterdir. Oyunun mizahı büyük ölçüde bu iki farklı dünyanın (3) ___ doğan yanlış anlamalardan beslenir.\n\nGölge oyunu yalnızca güldürmekle kalmaz; toplumdaki aksaklıkları ve gündelik sorunları da üstü kapalı bir biçimde (4) ___. Bu yüzden yüzyıllar boyunca hem halkın hem de sarayın ilgisini çekmiştir.\n\nÖzellikle Ramazan akşamlarında kahvehanelerde (5) ___ bu oyunlar, televizyonun yaygınlaşmasıyla eski gücünü yitirdi. Karagöz, 2009 yılında UNESCO İnsanlığın Somut Olmayan Kültürel Mirası Temsilî Listesi’ne (6) ___; bugün bazı ustalar bu sanatı okullarda ve festivallerde çocuklara tanıtarak yaşatmaya çalışıyor.",
        o: ["yansıtılmasına", "verir", "çatışmasından", "eleştirir", "sahnelenen", "alındı", "susturur", "kapandı"],
        qs: [
          S("1. boşluk", 0, "«Gölgelerinin yansıtılmasına dayanır» — soyalar pardaga tushirilishiga asoslanadi."),
          S("2. boşluk", 1, "«Her birine farklı bir ses verir» — har biriga boshqacha ovoz beradi."),
          S("3. boşluk", 2, "«İki farklı dünyanın çatışmasından doğan» — toʻqnashuvidan tugʻiladigan."),
          S("4. boşluk", 3, "«Aksaklıkları üstü kapalı bir biçimde eleştirir» — yashirin tanqid qiladi."),
          S("5. boşluk", 4, "«Kahvehanelerde sahnelenen bu oyunlar» — sahnaga qoʻyiladigan."),
          S("6. boşluk", 5, "«Listesi’ne alındı» — roʻyxatga kiritildi. Ortiqcha: «susturur», «kapandı».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
        o: [
          "Turizm okudum; yabancı misafirleri karşılayıp onlara bölgeyi tanıtmak istiyorum.",
          "Telefonda insanlarla konuşmayı seviyorum ve vardiyalı çalışmaya hazırım.",
          "Düğün ve konferans gibi organizasyonların her aşamasını planlamakta deneyimliyim.",
          "Fotoğraf ve video kurgusunda iyiyim; kısa ve etkileyici videolar hazırlayabilirim.",
          "Gümrük işlemlerini iyi biliyorum ve sık seyahat etmekten çekinmem.",
          "Bir markanın sosyal medya hesaplarını yönetip içerik üretmek istiyorum.",
          "Muhasebe programlarını kullanıyorum; küçük bir işletmenin faturalarını tutabilirim.",
          "Yıllarca satış danışmanı olarak çalıştım; artık bir mağazanın ekibini yönetmek istiyorum.",
          "Bir hastanenin hasta kabul biriminde çalışmak istiyorum.",
          "Çocuklara yüzme öğreten bir antrenörüm; yaz kampında iş arıyorum."
        ],
        qs: [
          S("Markamızın görsel paylaşım ve video platformlarındaki sesi olacak, aylık paylaşım planı hazırlayıp takipçi yorumlarını yanıtlayacak yaratıcı bir ekip arkadaşı arıyoruz. Portfolyonuzu göndermeyi unutmayın.", 5, "Brendning ijtimoiy tarmoqlari va kontenti: F."),
          S("Yeni açılan müşteri hizmetleri birimimizde gelen aramaları sabırla yanıtlayacak, sorunlara hızlı çözüm üretecek ve gece vardiyasına uyum sağlayabilecek çalışma arkadaşları arıyoruz.", 1, "Qoʻngʻiroqlarga javob, smenali ish: B."),
          S("Avrupa’ya ürün gönderen lojistik firmamızda gümrük belgelerini hazırlayacak, ithalat-ihracat süreçlerini takip edecek ve gerektiğinde yurt dışındaki fuarlara katılacak bir uzman alınacaktır.", 4, "Bojxona hujjatlari, xorijga safarlar: E."),
          S("Zincir mağazalarımızın Ankara şubesinde vitrin düzeninden stok sayımına, personel vardiyalarından günlük satış hedeflerine kadar her şeyden sorumlu olacak deneyimli bir yönetici arıyoruz. Hafta sonu çalışmak zorunludur.", 7, "Doʻkon jamoasini boshqarish: H."),
          S("Küçük ölçekli işletmemizde alış ve satış faturalarını kaydedecek, banka hareketlerini takip edecek, tercihen muhasebe yazılımı kullanabilen bir çalışma arkadaşı arıyoruz. Yarı zamanlı çalışmak mümkündür.", 6, "Kichik biznesning hisob-fakturalari: G."),
          S("Kurumsal müşterilerimizin toplantı, lansman ve gala yemeklerini mekân seçiminden ses sistemine, ikramdan davetiyeye kadar baştan sona planlayacak ve bütçesini yönetecek bir proje sorumlusu alınacaktır.", 2, "Tadbirlarni boshidan oxirigacha rejalash: C."),
          S("Kapadokya’daki butik otelimizde yabancı konuklarımızı karşılayacak, onlara bölgedeki gezi rotalarını tanıtacak ve gerektiğinde günlük turlara eşlik edecek, en az iki yabancı dil bilen ekip arkadaşları arıyoruz.", 0, "Chet ellik mehmonlarni kutib olib, mintaqani tanishtirish: A."),
          S("Haber sitemizin video ekibine katılacak, çekilen görüntüleri kısa ve etkileyici haber videolarına dönüştürecek, renk düzeltme ve alt yazı programlarını iyi kullanan bir çalışma arkadaşı arıyoruz.", 3, "Video montaj: D. Ortiqcha: I (shifoxona) va J (suzish murabbiyi).")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
        title: "İbn Sina: Bin Yıl Önceki Hekim",
        o: ["Batı’da Avicenna Adıyla Yaşayan Miras", "Erken Yaşta Parlayan Bir Zekâ", "Bir Öğretmenin Öğrencilerine Mektupları", "Akılla Varlığı Açıklama Çabası", "Yüzyıllarca Okutulan Bir Tıp Ansiklopedisi", "Sürgünde ve Zindanda Yazılan Eserler", "Modern Tıbbın Unuttuğu Yöntemler", "Tek Bir Alana Sığmayan Merak"],
        qs: [
          S("İbn Sina, 980 yılında Buhara yakınlarındaki Afşana köyünde, yani bugünkü Özbekistan topraklarında doğdu. On yaşına geldiğinde Kur’an’ı ezberlemiş, kısa sürede mantık ve matematikte hocalarını geride bırakmıştı. On altı yaşında hastaları tedavi ediyor, on yedi yaşında ise Buhara emirini iyileştirerek sarayın zengin kütüphanesine girme hakkı kazanıyordu.", 1,
            "Yoshligidan porlagan aql: B.", { h: "I. paragraf" }),
          S("İbn Sina’nın en ünlü eseri El-Kanun fi’t-Tıb, beş kitaptan oluşan kapsamlı bir tıp ansiklopedisidir. Eserde hastalıkların nedenleri, belirtileri ve tedavileri sistemli bir biçimde ele alınır; bulaşıcı hastalıkların yayılma yollarına ve ilaçların denenmesine dair kurallar da yer alır. Kitap, yazıldıktan sonra yaklaşık altı yüz yıl boyunca hekimlerin başvuru kaynağı olmaya devam etti.", 4,
            "Asrlar davomida oʻqitilgan tibbiy ensiklopediya — «Tib qonunlari»: E. Yevropa bu yerda tilga olinmagan.", { h: "II. paragraf" }),
          S("İbn Sina yalnızca bir hekim değil, aynı zamanda bir filozoftu. Varlıkları «mümkün» ve «zorunlu» olarak ikiye ayırdı: var olmak için başka bir şeye ihtiyaç duyan varlıklar ile varlığı kendinden olan tek bir varlık. Bu ayrımla evrenin varlığını akıl yoluyla açıklamaya çalıştı.", 3,
            "Mavjudlikni aql bilan tushuntirish: D.", { h: "III. paragraf" }),
          S("Onun merakı tıp ve felsefeyle sınırlı kalmadı. Kitabü’ş-Şifa adlı dev eserinde mantıktan matematiğe, müzikten gök bilimine kadar pek çok konuyu inceledi. Ona ait olduğu düşünülen eserlerin sayısı iki yüzü aşıyor.", 7,
            "Bitta sohaga sigʻmaydigan qiziqish: H.", { h: "IV. paragraf" }),
          S("İbn Sina, siyasi karışıklıkların hiç bitmediği bir dönemde yaşadı. Hükümdarlar değiştikçe o da şehir şehir dolaşmak zorunda kaldı; bir dönem bir kalede hapsedildi. Şaşırtıcı olan, en önemli eserlerinden bazılarını tam da bu yolculuklar sırasında ve hapisteyken yazmış olmasıdır.", 5,
            "Surgun va zindonda yozilgan asarlar: F.", { h: "V. paragraf" }),
          S("On ikinci yüzyılda İspanya’daki Toledo’da yapılan Latince çeviriler sayesinde İbn Sina’nın eserleri Avrupa’ya ulaştı. «Avicenna» adıyla tanınan düşünürün tıp kitabı, Avrupa üniversitelerinde on yedinci yüzyıla kadar temel ders kitabı olarak okutuldu; felsefesi ise pek çok Orta Çağ düşünürünü etkiledi.", 0,
            "Gʻarbda Avitsenna nomi bilan yashagan meros: A. Tib kitobi tilga olingan, lekin asosiy mavzu — Yevropa. Ortiqcha: C va G.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "C1", o: DYV,
        d: "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
        title: "Sahip Olmak mı, Paylaşmak mı?",
        text: "Bir matkap, ömrü boyunca ortalama yalnızca on beş dakika kullanılır; bir otomobil ise günün büyük bölümünü park yerinde geçirir. «Paylaşım ekonomisi» denen model, tam da bu boşta duran kaynaklardan doğdu. İnsanlar artık her şeyi satın almak yerine evlerini, arabalarını, hatta aletlerini dijital platformlar aracılığıyla başkalarıyla paylaşıyor.\n\nModelin savunucularına göre bunun üç büyük faydası var. Birincisi, kaynaklar daha verimli kullanılıyor; daha az üretim, daha az atık anlamına geliyor. İkincisi, boş bir odası ya da arabası olan biri ek gelir elde edebiliyor. Üçüncüsü, tüketiciler daha düşük fiyatlarla daha geniş seçeneklere ulaşıyor. Ayrıca bu platformlar, birbirini hiç tanımayan insanlar arasında puan ve yorum sistemleri sayesinde bir güven ortamı kurmayı başardı.\n\nAncak modelin gölgede kalan yüzleri de var. Kısa süreli ev kiralama platformlarının yaygınlaşması, özellikle turistik şehirlerin merkezinde pek çok evin turistlere ayrılmasına yol açtı. Bu durum kiraları yükseltti ve kimi mahallelerin yerli sakinlerini şehrin dışına itti. Barselona ve Amsterdam gibi şehirler, bu nedenle kısa süreli kiralamalara katı sınırlamalar getirdi.\n\nÇalışanlar açısından da tablo karmaşık. Platformlar üzerinden yolcu taşıyan ya da paket teslim eden pek çok kişi, çalışan değil «bağımsız iş ortağı» olarak tanımlanıyor. Bu esneklik, işini kendi saatlerine göre düzenlemek isteyenler için bir avantaj olabilir; ancak aynı zamanda sağlık sigortası, ücretli izin ve kıdem tazminatı gibi temel güvencelerin yokluğu anlamına da geliyor.\n\nGüveni sağlayan puan sistemleri de kusursuz değil. Araştırmalar, kullanıcıların hizmetten memnun olmasalar bile çoğu zaman yüksek puan verdiğini, düşük bir puanın ise hizmet verenin geçimini doğrudan tehdit edebildiğini gösteriyor. Üstelik bazı çalışmalar, puanlamaların hizmet verenin görünüşü ya da adı gibi işle ilgisiz etkenlerden bile etkilenebildiğine işaret ediyor.\n\nEleştirmenlere göre asıl sorun, adın kendisinde yatıyor. «Paylaşım» kelimesi bir dayanışma çağrıştırsa da, bu platformların büyük bölümü her işlemden komisyon alan dev şirketlere dönüşmüş durumda. Yani söz konusu olan, bir komşunun matkabını ödünç vermesinden çok, son derece kârlı yeni bir ticaret biçimi.\n\nSonuç olarak paylaşım ekonomisi, kaynakları daha akıllıca kullanma konusunda gerçek bir fırsat sunuyor. Ancak bu fırsatın herkes için adil olması, şehirlerin, çalışanların ve tüketicilerin haklarını koruyan akıllıca düzenlemelere bağlı.",
        qs: [
          Q("Metnin girişindeki matkap ve otomobil örnekleri neyi göstermek için kullanılmıştır?",
            ["Bu ürünlerin çok pahalı olduğunu", "Pek çok eşyanın büyük ölçüde boşta durduğunu", "İnsanların araç kullanmayı bıraktığını", "Dijital platformların kusurlarını"], 1,
            "Boʻsh turgan resurslar — modelning kelib chiqishi: B."),
          Q("Metne göre kısa süreli ev kiralamanın şehirler üzerindeki olumsuz etkisi nedir?",
            ["Turist sayısının her yıl hızla azalması", "Şehir merkezindeki otellerin kapanması", "Kiraların artıp yerlilerin uzaklaşması", "Toplu taşımanın yetersiz kalmaya başlaması"], 2,
            "«Kiraları yükseltti… yerli sakinlerini şehrin dışına itti»: C."),
          Q("«Bağımsız iş ortağı» tanımının çalışanlar açısından dezavantajı nedir?",
            ["Çalışma saatlerini kendilerinin belirleyememesi", "Temel sosyal güvencelerden yoksun kalmaları", "Platformlara üyelik ücreti ödemek zorunda olmaları", "Yalnızca gece çalışabilmeleri"], 1,
            "«Sağlık sigortası, ücretli izin… gibi temel güvencelerin yokluğu»: B."),
          Q("Eleştirmenlere göre «paylaşım» adının sorunu nedir?",
            ["Ticari bir modeli dayanışma gibi göstermesi", "Yabancı bir dilden çevrilmiş olması", "Tüketicilere karmaşık gelmesi", "Yalnızca ev kiralamayı anlatması"], 0,
            "«Paylaşım» birdamlikni eslatadi, aslida daromadli tijorat: A."),
          S("Paylaşım platformları, birbirini tanımayan insanlar arasında güven kurmak için puan ve yorumlardan yararlanır.", 0, "Doğru: «puan ve yorum sistemleri sayesinde bir güven ortamı»."),
          S("Barselona ve Amsterdam, kısa süreli kiralamaları tamamen yasaklamıştır.", 1, "Yanlış: taqiqlamagan, «katı sınırlamalar» qoʻygan."),
          S("Platform çalışanlarının çoğu, bu işi ana gelir kaynağı olarak yapmaktadır.", 2, "Verilmemiş: bu haqda maʼlumot yoʻq."),
          S("Araştırmalara göre kullanıcılar, memnun olmadıkları hizmetlere de sık sık yüksek puan verir.", 0, "Doğru: «memnun olmasalar bile çoğu zaman yüksek puan»."),
          S("Yazara göre paylaşım ekonomisinin adil olması için düzenlemeye gerek yoktur.", 1, "Yanlış: «akıllıca düzenlemelere bağlı».")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
        title: "Giden Beyinler, Dönen Fikirler",
        text: "A) Beyin göçü, yüksek eğitimli ve nitelikli insanların daha iyi çalışma ve yaşam koşulları için kendi ülkelerinden başka ülkelere yerleşmesini ifade eder. Uzun süre bireysel bir tercih olarak görülen bu olgu, bugün daha çok yapısal bir sorunun belirtisi olarak değerlendiriliyor. Zira giden her doktor ya da mühendisin kararının ardında, çoğu zaman tek bir kişisel nedenden çok, bir ülkenin kurumlarının ve politikalarının ürettiği koşullar yatıyor.\n\nB) Beyin göçünü tetikleyen etkenler genellikle «itici» ve «çekici» olarak ikiye ayrılır. Kaynak ülkedeki düşük ücretler, araştırmalara ayrılan bütçenin yetersizliği, ağır bürokrasi ve terfilerde liyakatin göz ardı edilmesi insanları dışarı iter. Buna karşılık iyi donanımlı laboratuvarlar, yüksek maaşlar ve öngörülebilir bir kariyer yolu, gelişmiş ülkeleri cazip kılar. Araştırmalar, nitelikli insanların kararında maaşın tek başına belirleyici olmadığını; çalışma ortamının ve kendini gerçekleştirme imkânlarının en az onun kadar önemli olduğunu gösteriyor.\n\nC) Beyin göçünün bedelini en ağır ödeyen alanlardan biri sağlıktır. Bazı ülkelerde yetiştirilen doktor ve hemşirelerin önemli bir bölümü mezun olduktan kısa süre sonra yurt dışına gidiyor; geride kalan hastaneler ise personel açığıyla boğuşuyor. Bu durum, yoksul bir ülkenin büyük emek ve parayla yetiştirdiği uzmanların, aslında zengin bir ülkenin sağlık sistemini desteklemesi gibi çarpıcı bir çelişki yaratıyor.\n\nD) Öte yandan bazı araştırmacılar tablonun bu kadar karanlık olmadığını savunuyor. Yurt dışındaki uzmanlar ailelerine para gönderiyor, ülkeleriyle bilgi ve iş bağlantıları kuruyor, ortak projeler yürütüyor. Bu nedenle kimi uzmanlar artık tek yönlü bir «göç» yerine, bilginin ülkeler arasında dolaştığı bir «beyin dolaşımı»ndan söz etmeyi tercih ediyor.\n\nE) Son yıllarda pek çok ülke, yurt dışındaki uzmanlarını geri çağırmak için programlar geliştiriyor. Bu programlar araştırma fonları, vergi indirimleri ve konut desteği gibi teşvikler sunuyor. Ancak deneyimler, bu tür «tersine beyin göçü» politikalarının yalnızca maddi teşviklerle başarılı olamadığını gösteriyor: geri dönen uzman, ayrıldığı sorunlarla yeniden karşılaşırsa kısa süre sonra yeniden yola çıkıyor.",
        qs: [
          Q("A paragrafına göre beyin göçü neden yapısal bir sorun olarak görülmektedir?",
            ["Göç edenlerin sayısı her yıl azaldığı için", "Ardında kurumların yarattığı koşullar olduğu için", "Göç edenlerin çoğu kısa sürede geri döndüğü için", "Yalnızca sağlık alanında görülen bir sorun olduğu için"], 1,
            "«Bir ülkenin kurumlarının ve politikalarının ürettiği koşullar yatıyor»: B."),
          Q("D paragrafında «beyin dolaşımı» kavramıyla anlatılmak istenen nedir?",
            ["Bilgi ve bağlantıların ülkeler arasında dolaşması", "Uzmanların sürekli şehir değiştirmesi", "Öğrencilerin ülke içinde üniversite değiştirmesi", "Beyin göçünün tamamen sona ermesi"], 0,
            "Bir tomonlama «göç» emas, bilim davlatlar orasida aylanadi: A."),
          Q("E paragrafına göre geri dönüş programları neden tek başına yetersiz kalabilir?",
            ["Teşviklerin miktarı çok yüksek olduğu için", "Uzmanlar ülkelerini artık tanımadığı için", "Programlara yalnızca genç uzmanlar katılabildiği için", "Sorunlar sürerse uzmanlar yeniden gittiği için"], 3,
            "«Ayrıldığı sorunlarla yeniden karşılaşırsa… yeniden yola çıkıyor»: D."),
          S("Kaynak ülkedeki düşük ücretler, bürokrasi ve liyakatsizlik gibi itici etkenler", 1, "B xatbosh — «itici» omillar."),
          S("Yoksul bir ülkenin yetiştirdiği uzmanların zengin bir ülkeye hizmet etmesi çelişkisi", 2, "C xatbosh — sogʻliqni saqlash."),
          S("Yurt dışındaki uzmanların ülkelerine para, bilgi ve iş bağlantıları taşıması", 3, "D xatbosh. Ortiqcha: A va E.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Büyükşehir Belediyesi Bilgi İşlem Dairesi Başkanlığından bir e-posta aldınız:\n\n«Sayın Hemşehrimiz,\n\nŞehrimizin parklarında, meydanlarında ve otobüs duraklarında herkesin kullanabileceği ücretsiz kablosuz internet hizmeti sunmayı planlıyoruz. Hizmetin hangi noktalarda öncelikle kurulması gerektiği, günlük kullanım süresi, güvenli giriş yöntemleri ve bilgilendirme tabelaları konusundaki görüşlerinizi bizimle paylaşmanızı rica ederiz.\n\nBilgi İşlem Dairesi Başkanlığı»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "Doʻstingiz Ece’ga xat yozing: bepul internet gʻoyasi haqida nima his qilyapsiz va belediye nima qilishi kerak (masalan, foydalanish vaqti, xavfsiz kirish, koʻrsatkich taxtalari).",
        tr: "Arkadaşınız Ece’ye kısa bir e-posta yazınız. Ücretsiz kamu internetiyle ilgili duygularınızı belirtiniz ve belediyenin bu süreçte neler yapması gerektiğine dair (kullanım süresi, güvenli giriş, tabelalar gibi) önerilerinizi yazınız.",
        m: "Merhaba Ece, belediye parklarda ve duraklarda ücretsiz internet kuracakmış, duydun mu? Bence bu gerçekten harika bir fikir, özellikle öğrenciler için çok faydalı olur! Ama kişisel bilgilerin güvenliği konusunda biraz endişeliyim. Bence giriş telefon numarasıyla yapılmalı ve her yere küçük bilgilendirme tabelaları konmalı. Sen ne düşünüyorsun? Görüşürüz!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|ece"], ["His-tuygʻu", "harika|sevin|mutlu|endişe|heyecan|güzel"], ["Taklif", "bence|olmalı|yapılmalı|konmalı|gerek|isterim"], ["Savol", "değil mi|sence|sen ne|duydun mu|düşünüyorsun"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Bilgi İşlem Dairesi Başkanlığiga rasmiy xat yozing: loyiha haqidagi fikringiz, internet birinchi qayerda kerakligi va xizmat qanday tashkil qilinishi boʻyicha takliflaringiz.",
        tr: "Büyükşehir Belediyesi Bilgi İşlem Dairesi Başkanlığına resmî bir e-posta yazınız. Projeyle ilgili duygularınızı ve düşüncelerinizi belirtiniz; hizmetin öncelikle nerelerde kurulması ve nasıl düzenlenmesi gerektiğine dair önerilerinizi açıklayınız.",
        m: "Sayın Bilgi İşlem Dairesi Başkanlığı,\n\nŞehrimizde ücretsiz kablosuz internet hizmeti kurulacağını öğrenmek beni çok sevindirdi. Bir üniversite öğrencisi olarak bu hizmetin, özellikle evinde internet bağlantısı olmayan öğrenciler ve dar gelirli aileler için büyük bir fırsat olacağını düşünüyorum.\n\nHizmetin öncelikle otobüs duraklarında, hastanelerin bekleme alanlarında ve halk kütüphanelerinin çevresinde kurulmasını öneriyorum, çünkü insanlar bu yerlerde uzun süre beklemek zorunda kalıyor. Bağlantının herkese adil biçimde dağıtılması ve hızın düşmemesi için kişi başına günlük iki saatlik bir süre sınırı uygun olabilir.\n\nAncak güvenlik konusunda bazı endişelerim var. Kişisel bilgilerin korunması için girişin telefona gelen tek kullanımlık bir kodla yapılmasını rica ediyorum. Ayrıca her noktada hizmetin nasıl kullanılacağını anlatan, yaşlıların da kolayca anlayabileceği sade tabelalar bulunmalıdır. Hizmetin kesintisiz çalışması için düzenli bakım yapılması da önemlidir.\n\nİlginiz için teşekkür ederim.\n\nSaygılarımla,\nCem Arslan",
        need: [["Rasmiy murojaat", "sayın|değerli|başkanlığı"], ["Fikr", "sevin|memnun|fırsat|olumlu|endişe|ancak"], ["Joylar", "durak|park|meydan|hastane|kütüphane|okul"], ["Takliflar", "öneriyorum|önerim|rica ediyorum|bulunmalı|sınır|kod|tabela"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar|teşekkür ederim"]]
      },
      {
        id: "2", t: "2-topshiriq · Jurnalga maqola", min: 180, max: 200, lv: "B2",
        d: "Jurnal uchun maqola yozing: «Aqlli uy qurilmalari (aqlli rozetkalar, sensorlar, masofadan boshqariladigan tizimlar) — xavfsizlik, energiya tejash, shaxsiy hayot va qaramlik nuqtai nazaridan afzallik va kamchiliklari». Fikringizni misollar bilan asoslang.",
        tr: "Bir dergi için makale hazırlıyorsunuz. Konu şu: Akıllı ev cihazları (akıllı prizler, sensörler, uzaktan kontrol edilen sistemler) gündelik hayatta hızla yayılıyor. Bu cihazların güvenlik, enerji verimliliği, mahremiyet ve bağımlılık açısından avantajlarını ve dezavantajlarını tartışınız. Görüşlerinizi örneklerle birlikte yazınız.",
        m: "Evimiz Akıllanırken Biz Ne Kadar Akıllıyız?\n\nBirkaç yıl önce bilim kurgu filmlerinde gördüğümüz akıllı evler, bugün pek çok evin gerçeği. Telefonumuzla ışıkları kapatıyor, işteyken evin sıcaklığını ayarlıyoruz. Peki bu cihazlar hayatımızı gerçekten yalnızca kolaylaştırıyor mu, yoksa yeni sorunlar da mı getiriyor?\n\nAkıllı ev cihazlarının en önemli avantajı enerji tasarrufu. Örneğin akıllı termostatlar, evde kimse yokken ısıtmayı kendiliğinden azaltarak faturaları belirgin biçimde düşürebiliyor. Güvenlik açısından da faydalılar: hareket sensörleri ve kameralar, biz tatildeyken evimizi izlememizi sağlıyor. Yaşlılar ve engelliler için ise sesli komutlarla çalışan sistemler büyük bir bağımsızlık sunuyor.\n\nÖte yandan bu kolaylığın bir bedeli var. Evimizdeki her cihaz, ne zaman uyuduğumuzdan ne zaman evden çıktığımıza kadar pek çok veri topluyor. Bu verilerin kimin elinde olduğu ve nasıl kullanıldığı çoğu zaman belirsiz. Ayrıca zayıf şifreli cihazlar, kötü niyetli kişilerin evimize dijital olarak girmesine bile kapı açabiliyor. Bir de bağımlılık sorunu var: internet kesildiğinde ışığı bile açamayan, en basit işler için bile bir uygulamaya muhtaç bir hâle gelmek gerçekten düşündürücü.\n\nSonuç olarak akıllı ev cihazları, bilinçli kullanıldığında hayatı gerçekten kolaylaştırıyor. Güçlü şifreler kullanmak, yalnızca ihtiyaç duyduğumuz cihazları almak ve verilerimizin nasıl kullanıldığını sorgulamak, evimizi akıllı ama güvenli kılmanın ilk adımları.",
        need: [["Mavzu", "akıllı|cihaz|ev|sensör|termostat"], ["Afzalliklar", "avantaj|tasarruf|güvenlik|kolay|fayda|bağımsızlık"], ["Kamchiliklar", "veri|mahremiyet|şifre|bağımlı|risk|bedel"], ["Misollar", "örneğin|mesela|çünkü|sayesinde"], ["Ikkinchi tomon", "öte yandan|ancak|buna karşın|bununla birlikte|oysa"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
        qs: [
          { q: "Okulda en sevdiğiniz ders hangisiydi? Neden?", kw: "ders|okul|sev|öğretmen|matematik|tarih|edebiyat|resim|çünkü|ilgi",
            m: "Okulda en sevdiğim ders tarihti. Öğretmenimiz konuları hikâye anlatır gibi anlattığı için derslerde hiç sıkılmazdık. Hâlâ tarihî filmler ve belgeseller izlemeyi çok seviyorum." },
          { q: "Genellikle gece kaçta yatarsınız? Yeterince uyuduğunuzu düşünüyor musunuz?", kw: "gece|saat|yat|uyu|uyku|sabah|kalk|yeterli|telefon|bazen",
            m: "Genellikle gece on bir civarında yatıyorum ve sabah yedide kalkıyorum. Ama bazen yatakta telefona bakarken saatin geçtiğini fark etmiyorum ve ertesi gün yorgun oluyorum." },
          { q: "Boş zamanlarınızda müze ya da sergi gezer misiniz?", kw: "müze|sergi|sanat|resim|gez|boş zaman|bazen|nadiren|sev|arkadaş",
            m: "Çok sık olmasa da ayda bir kez arkadaşlarımla bir sergiye gitmeye çalışıyorum. Özellikle fotoğraf sergilerini seviyorum, çünkü her fotoğrafın bir hikâyesi olduğunu düşünüyorum." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["yurtodasi", "ogrencievi"], lv: "B1",
        d: "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|yurt|oda|ev|arkadaş|ranza|masa|mutfak|yemek|ders|kalabalık|rahat|birinci|ikinci|farklı",
            m: "Birinci resimde bir öğrenci yurdunun odası görüyorum. Odada iki ranza ve küçük çalışma masaları var; öğrencilerden biri masada bilgisayarla ders çalışıyor, diğeri üst ranzada uzanmış kitap okuyor. Oda düzenli ama oldukça küçük. İkinci resimde ise birkaç arkadaşın birlikte kiraladığı bir ev var. Mutfakta birlikte yemek pişiriyor ve gülüşüyorlar. Birinci yer daha disiplinli görünüyor, ikincisi ise daha özgür ve samimi." },
          { q: "Öğrenciyken nerede kalmayı tercih edersiniz (ederdiniz)? Neden?", kw: "yurt|ev|arkadaş|tercih|ucuz|güvenli|özgür|sessiz|çünkü|aile",
            m: "Ben öğrenciyken arkadaşlarımla ev tutmayı tercih ederdim. Yurtlar daha ucuz ve güvenli, ama kurallar çok katı. Evde hem daha özgür olur hem de yemek yapmayı ve sorumluluk almayı öğrenirsiniz." },
          { q: "Sizce aileden ayrı yaşamak gençlere ne kazandırır?", kw: "ayrı|aile|sorumluluk|bağımsız|para|karar|öz güven|bence|çünkü|öğren",
            m: "Bence aileden ayrı yaşamak gençlere her şeyden önce sorumluluk kazandırıyor. Kendi parasını yönetmeyi, kendi kararlarını vermeyi ve sorunlarını tek başına çözmeyi öğreniyorlar. Bu da onların öz güvenini artırıyor." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["uykusuz"], lv: "B2",
        d: "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce gençler neden eskisinden daha az uyuyor?", "Sizin uyku alışkanlıklarınız nasıl?", "Sağlıklı bir uyku için neler yapılmalı?"],
            kw: "uyku|gece|telefon|ekran|ışık|saat|yorgun|genç|sosyal medya|oda|karanlık|düzen|alarm|sabah",
            m: "Resimde karanlık bir odada yatağında uzanmış bir genç görüyorum. Saat çok geç olmasına rağmen telefonuna bakıyor; yüzü ekranın mavi ışığıyla aydınlanmış. Yanındaki saat gece yarısını çoktan geçtiğini gösteriyor.\n\nBence gençlerin eskisinden daha az uyumasının en önemli nedeni telefonlar. Sosyal medyada bir video bitince hemen yenisi başlıyor ve insan zamanın nasıl geçtiğini anlamıyor. Bunun yanında sınav stresi, yoğun dersler ve gece geç saatlere kadar süren oyunlar da uykuyu azaltıyor.\n\nBenim uyku alışkanlıklarım maalesef pek düzenli değil. Hafta içi genellikle gece birde yatıyorum ve sabah yedide kalkıyorum, bu yüzden gün içinde sık sık yorgun hissediyorum. Hafta sonu ise öğlene kadar uyuyorum.\n\nSağlıklı bir uyku için öncelikle her gün aynı saatte yatıp kalkmak gerekiyor. Yatmadan en az bir saat önce telefonu bırakmak, odayı karanlık, sessiz ve serin tutmak da çok önemli. Akşamları ağır yemeklerden ve kahveden uzak durmak da uykunun kalitesini artırır. Ben de bu yıl telefonumu yatak odasının dışında şarj etmeye karar verdim." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
        qs: [
          { q: "«Okullarda sanat dersleri, matematik ve fen dersleri kadar önemli midir?»",
            pro: ["Sanat, yaratıcılığı ve hayal gücünü geliştirir.", "Resim ve müzik, çocukların duygularını ifade etmesine yardım eder.", "Sanat eğitimi empati ve takım çalışmasını güçlendirir."],
            con: ["İş dünyası matematik ve fen bilgisi olan insanlara daha çok ihtiyaç duyar.", "Ders saatleri sınırlıdır; öncelik temel derslere verilmelidir.", "Sanata ilgisi olan öğrenciler okul dışında kurslara gidebilir."],
            kw: "sanat|matematik|fen|okul|ders|yaratıcı|hayal|duygu|empati|iş|sınav|saat|öncelik|bence|öte yandan",
            m: "Okullarda sanat derslerinin önemi, eğitimciler arasında uzun zamandır tartışılıyor. Sanat derslerinin en az matematik kadar önemli olduğunu savunanlar, bu derslerin yaratıcılığı ve hayal gücünü geliştirdiğini söylüyor. Gerçekten de resim yapan ya da müzikle uğraşan bir çocuk, duygularını sözcüklere dökemediğinde bile ifade etmenin bir yolunu buluyor. Ayrıca koroda ya da tiyatroda birlikte çalışmak, empati ve takım çalışması gibi hayat boyu gerekli becerileri kazandırıyor.\n\nÖte yandan karşı görüşü savunanların da haklı olduğu noktalar var. İş dünyası, matematik ve fen alanında güçlü insanlara giderek daha fazla ihtiyaç duyuyor ve okullardaki ders saatleri sınırlı. Bu yüzden bazı insanlar önceliğin temel derslere verilmesi gerektiğini, sanata ilgisi olan öğrencilerin ise okul dışında kurslara gidebileceğini düşünüyor. Ancak bu yaklaşım, kurs ücretini ödeyemeyen ailelerin çocuklarını sanattan tamamen uzaklaştırabilir.\n\nBence sanat dersleri en az diğer dersler kadar önemli, çünkü yaratıcılık yalnızca sanatçıların değil, mühendislerin ve bilim insanlarının da ihtiyaç duyduğu bir beceri. İdeal olan, sanatı matematik ve fenle yarışan değil, onları tamamlayan bir alan olarak görmek; örneğin geometri dersinde desen tasarlamak ya da fen dersinde bilimsel çizimler yapmak gibi." }
        ]
      }
    ]
  }
};
