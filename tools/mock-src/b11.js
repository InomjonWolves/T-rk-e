// 11. Bilet — «Sağlık, tıp ve bilim» (2026-12-09). Our own ticket on the frame of b1–b4; its ideas come from the deneme
// book's first test (the author got permission to use it as a source), every text, dialogue and question is rewritten
// and made harder. tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b11", tr: "11. Bilet", uz: "11-bilet · Sogʻliq va tibbiyot",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Elbette, ama aç karnına içince midem ağrıyor.", "Eczane köşedeki fırının tam karşısında.", "Doktorum genç ama çok deneyimli biri."], 0,
            "Savol: «Doktorun verdiği ilaçları düzenli içiyor musun?» (shifokor bergan dorilarni muntazam ichyapsanmi?) — A: albatta, lekin och qoringa ichsam oshqozonim ogʻriydi.", { audio: ask("Ayşe", "f", "Doktorun verdiği ilaçları düzenli içiyor musun?") }),
          Q(Q1, ["Geçen hafta yağmurda epey ıslanmıştım galiba.", "Hâlâ biraz var, ama eskisi kadar rahatsız etmiyor.", "Öksürüğe en iyi ıhlamur çayı gelir derler."], 1,
            "Savol: «Geçen hafta başlayan öksürüğün geçti mi?» (yoʻtaling oʻtdimi?) — B: hali biroz bor, lekin avvalgidek bezovta qilmayapti. A — sababi, savolga javob emas.", { audio: ask("Can", "m", "Geçen hafta başlayan öksürüğün geçti mi?") }),
          Q(Q1, ["Sabah aç karnına gidip kan verdim.", "Hemşire çok nazik ve dikkatli biriydi.", "Laboratuvar yarın öğleden sonra mesaj atacakmış."], 2,
            "Savol: «Kan tahlili sonuçların ne zaman çıkacak?» (qon tahlili natijasi qachon chiqadi?) — vaqt: ertaga tushdan keyin xabar yuborisharkan: C.", { audio: ask("Oya", "f", "Kan tahlili sonuçların ne zaman çıkacak?") }),
          Q(Q1, ["Koşu ayakkabılarımı geçen ay indirimde aldım.", "Parktaki koşu yolu tam üç kilometre uzunluğunda.", "Çok isterdim, ama dizim hâlâ tam iyileşmedi."], 2,
            "Savol: «Bu akşam koşuya benimle gelir misin?» (bugun kechqurun men bilan yugurishga borasanmi?) — C: juda istardim, lekin tizzam hali toʻliq tuzalmadi (muloyim rad).", { audio: ask("Cem", "m", "Bu akşam koşuya benimle gelir misin?") }),
          Q(Q1, ["Saatimi her gece şarja takıp öyle yatıyorum.", "Bu modeli doğum günümde ablam hediye etti.", "Kesin değil, ama genel bir fikir verdiği söyleniyor."], 2,
            "Savol: «Akıllı saatin uyku düzenini gerçekten ölçebiliyor mu?» (aqlli soating uyquni rostdan oʻlchay oladimi?) — C: aniq emas, lekin umumiy tasavvur beradi deyishadi.", { audio: ask("Ece", "f", "Akıllı saatin uyku düzenini gerçekten ölçebiliyor mu?") }),
          Q(Q1, ["Dişçim şehrin öbür ucunda, ama çok iyi biri.", "Ağrı geçince gitmeye gerek kalmadı sandım.", "Diş fırçamı her üç ayda bir değiştiriyorum."], 1,
            "Savol: «Diş randevunu neden yine erteledin?» (tish shifokoriga qabulni nega yana kechiktirding?) — sabab: ogʻriq oʻtgach, borish shart emas deb oʻyladim: B.", { audio: ask("Tolga", "m", "Diş randevunu neden yine erteledin?") }),
          Q(Q1, ["Kahveyi genellikle şekersiz ve sütlü içerim.", "Köşedeki kafenin kahvesi gerçekten çok güzel.", "Öğleden sonra hiç içmediğim için pek sanmıyorum."], 2,
            "Savol: «Bu kadar kahve içmen uykunu etkilemiyor mu?» (shuncha qahva ichishing uyqungga taʼsir qilmaydimi?) — C: tushdan keyin umuman ichmaganim uchun unchalik emas deb oʻylayman.", { audio: ask("Gül", "f", "Bu kadar kahve içmen uykunu etkilemiyor mu?") }),
          Q(Q1, ["Girişteki tabelaya göre yalnızca bekleme salonunda.", "Hastanenin ana girişi otoparkın tam karşısında.", "Maskeleri eczaneden kutu kutu satın alıyoruz."], 0,
            "Savol: «Hastaneye girmeden önce maske takmamız gerekiyor mu?» (kasalxonaga kirishdan oldin niqob taqishimiz kerakmi?) — A: kirishdagi yozuvga koʻra faqat kutish zalida.", { audio: ask("Kaan", "m", "Hastaneye girmeden önce maske takmamız gerekiyor mu?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B2", o: DY,
        d: "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Spiker: "f" }, [
          L("Spiker", "Bugünkü programımızda, adı çoğu zaman yalnızca bir padişahın hocası olarak anılan, oysa tıp tarihinde çok daha önemli bir yeri hak eden bir bilgini tanıyacağız: Akşemsettin."),
          L("Spiker", "Asıl adı Muhammed Şemseddin olan Akşemsettin, 1389 yılında Şam’da doğdu. Henüz yedi yaşındayken ailesiyle birlikte Anadolu’ya göç etti ve gençliğini Amasya çevresinde geçirdi."),
          L("Spiker", "Medresede din bilimlerinin yanı sıra tıp, botanik ve eczacılık okudu. Bitkilerin iyileştirici özelliklerini inceledi; hangi bitkinin hangi rahatsızlığa iyi geldiğini tek tek kaydetti."),
          L("Spiker", "Onu çağdaşlarından ayıran asıl fikir ise Maddetü’l-Hayat adlı eserinde yer alır. Akşemsettin bu eserde, hastalıkların insanda kendiliğinden ortaya çıktığını düşünmenin yanlış olduğunu yazar."),
          L("Spiker", "Ona göre hastalıklar insandan insana bulaşır; bu bulaşma da gözle görülemeyecek kadar küçük, ama canlı tohumlar aracılığıyla gerçekleşir."),
          L("Spiker", "Bu düşünce, mikroskopla yapılan ilk gözlemlerden yaklaşık iki yüz yıl önce dile getirilmiştir. Ancak Akşemsettin bu canlıları hiçbir zaman kendi gözüyle görmemiş; onların varlığını hastalıkların yayılışını gözlemleyerek tahmin etmiştir."),
          L("Spiker", "Hayatının son yıllarını Bolu yakınlarındaki Göynük’te geçiren Akşemsettin, 1459 yılında orada vefat etti. Göynük’teki türbesi bugün de pek çok ziyaretçiyi ağırlamaktadır.")
        ]),
        qs: [
          S("Akşemsettin, Anadolu’da doğmuş ve gençliğinde Şam’a taşınmıştır.", 1, "Yanlış: Shomda tugʻilgan, yetti yoshida Anadoluga koʻchgan — teskarisi."),
          S("Akşemsettin’in bilgi alanı yalnızca din bilimleriyle sınırlı kalmamıştır.", 0, "Doğru: tibbiyot, botanika va dorishunoslikni ham oʻqigan."),
          S("Akşemsettin, hastalığa yol açan küçük canlıları mikroskopla incelemiştir.", 1, "Yanlış: ularni hech qachon oʻz koʻzi bilan koʻrmagan, kuzatib taxmin qilgan."),
          S("Maddetü’l-Hayat’ta hastalıkların kendiliğinden ortaya çıktığı görüşü eleştirilmektedir.", 0, "Doğru: «kendiliğinden ortaya çıktığını düşünmek yanlıştır»."),
          S("Bulaşma fikri, mikroskopla yapılan ilk gözlemlerden sonra ortaya atılmıştır.", 1, "Yanlış: taxminan ikki yuz yil oldin."),
          S("Akşemsettin hayatının son yıllarını doğduğu şehirde geçirmiştir.", 1, "Yanlış: soʻnggi yillari Goʻynukda oʻtgan, tugʻilgan joyi esa Shom.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
        o: ["Ekran başında geçen saatlerin bedelini fark etmek", "Hekime danışmadan alınan bir kararın pişmanlığı", "Küçük bir alışkanlıkla gelen büyük bir değişim", "Sağlık verilerine fazla güvenmenin yarattığı kaygı", "Birlikte yapılan sporun yalnızlığa iyi gelmesi", "Uykuyu öncelik hâline getirmenin kazandırdıkları"],
        audio: A({ Selma: "f", Emre: "m", Ece: "f", Can: "m" }, [
          L("Selma", "Geçen kış boğazım ağrıdığında evde kalan eski antibiyotiklerden birkaçını içtim; nasılsa aynı şikâyet diye düşündüm. İki gün sonra midem bozuldu, boğazım da hiç düzelmedi. Sonunda doktora gittiğimde enfeksiyonun virüs kaynaklı olduğunu, o ilaçların bana hiçbir yararı olmadığını öğrendim. Şimdi en küçük şeyde bile önce bir uzmana soruyorum."),
          L("Emre", "Akıllı saatimi aldığımda çok heyecanlıydım; nabzımı, adımlarımı, uykumu, her şeyi ölçüyordu. Ama bir süre sonra gün içinde belki yirmi kez ekrana bakar oldum. Bir gece saat, nabzımın yüksek olduğunu söyleyince paniğe kapılıp acile gittim. Her şey normal çıktı; meğer o akşam iki fincan kahve içmiştim. Artık bildirimlerin çoğunu kapattım."),
          L("Ece", "Bu şehre taşındığımda kimseyi tanımıyordum ve akşamları evde oturmaktan bunalmıştım. Bir gün parkta her sabah birlikte yürüyen bir grup gördüm ve aralarına katıldım. Hem kondisyonum arttı hem de şimdi hafta sonları kahvaltıya gittiğim arkadaşlarım var. Yalnız yürümek bana hiç bu kadar keyif vermemişti."),
          L("Can", "Yıllarca gece yarısından sonra yatıp sabahları kahveyle ayakta durmaya çalıştım. Altı ay önce kendime bir kural koydum: her gece on bir buçukta yatakta olacağım ve telefon yatak odasına girmeyecek. İlk haftalar zordu, ama şimdi baş ağrılarım geçti, işte daha dikkatliyim ve hafta sonlarını uyuyarak geçirmiyorum.")
        ]),
        qs: [
          S("1. konuşmacı (Selma)", 1, "Uydagi eski antibiotiklarni shifokorsiz ichib, foyda koʻrmagan va afsuslangan: B."),
          S("2. konuşmacı (Emre)", 3, "Aqlli soat maʼlumotlaridan xavotirga tushib, tez yordamga borgan: D. Ekranga koʻp qarash (A) — sabab emas, natija."),
          S("3. konuşmacı (Ece)", 4, "Bogʻda guruh bilan yurish yolgʻizlikdan qutqargan: E."),
          S("4. konuşmacı (Can)", 5, "Uyquga qatʼiy vaqt ajratgani foydalarini aytadi: F. Telefon va «kichik odat» (A, C) — chalgʻituvchi. Ortiqcha: A va C.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
        map: {
          w: 370, h: 200,
          gate: { t: "Giriş", x: 148, y: 184, w: 74, h: 16 },
          paths: [[185, 184, 185, 12], [12, 100, 358, 100]],
          marks: [{ t: "Havuz", x: 185, y: 100, r: 13 }],
          boxes: [
            { l: "A", x: 20, y: 112, w: 70, h: 64 }, { l: "B", x: 98, y: 112, w: 72, h: 64 },
            { l: "C", x: 200, y: 112, w: 72, h: 64 }, { l: "D", x: 280, y: 112, w: 70, h: 64 },
            { l: "E", x: 20, y: 14, w: 70, h: 74 }, { l: "F", x: 98, y: 14, w: 72, h: 74 },
            { l: "G", x: 200, y: 14, w: 72, h: 74 }, { l: "H", x: 280, y: 14, w: 70, h: 74 }
          ],
          img: { src: "img/mock/b11-kroki.jpg", w: 1000, h: 562, alt: "Kroki: Şifalı Bitkiler Bahçesi — güneyde Giriş, ortada Havuz, kuzey-güney ve doğu-batı yolları; A–H harfli binalar, H bir sera" }
        },
        audio: A({ "Selin Hanım": "f" }, [
          L("Selin Hanım", "Şifalı Bitkiler Bahçesi’ne hoş geldiniz! Şu anda bahçenin güneyindeki ana girişteyiz. Turumuza buradan, kuzeye doğru yürüyerek başlayacağız."),
          L("Selin Hanım", "Girişten içeri girer girmez solunuzda kalan bina hediyelik eşya dükkânı. Sağınızdaki bina ise şu an tadilatta olduğu için ziyarete kapalı."),
          L("Selin Hanım", "Biraz ilerleyince bahçenin ortasındaki havuza ulaşacaksınız. Havuzdan doğuya, yani sağa dönün. Hemen solunuzda, havuza en yakın bina Akşemsettin Tıp Tarihi Müzesi."),
          L("Selin Hanım", "Müzenin bitişiğinde, yolun sonunda yine solunuzda kalan cam bina ise seramız. Tropikal bitkiler orada yetişiyor."),
          L("Selin Hanım", "Seranın tam karşısındaki, yolun sağ tarafındaki bina çay bahçemiz; turun sonunda orada bitki çayı ikram edeceğiz."),
          L("Selin Hanım", "Son olarak havuza dönüp batıya ilerleyin. Yolun sonunda, sağınızdaki bina bahçenin kütüphanesi. Ondan önceki bina yalnızca personele açık.")
        ]),
        qs: [
          S("Hediyelik eşya dükkânı", 1, "Kirishdan shimolga yurganda darhol chapdagi (gʻarbdagi) bino: B. C — oʻngda, taʼmirda."),
          S("Tıp Tarihi Müzesi", 6, "Hovuzdan sharqqa burilganda chapdagi (shimoldagi) va hovuzga eng yaqin bino: G."),
          S("Sera", 7, "Muzey yonida, yoʻl oxirida chapda: H."),
          S("Çay bahçesi", 3, "Seraning roʻparasi, yoʻlning oʻng (janub) tomoni, yoʻl oxirida: D. C — taʼmirdagi bino."),
          S("Kütüphane", 4, "Hovuzdan gʻarbga yurganda yoʻl oxirida oʻngdagi (shimoldagi) bino: E. F — faqat xodimlar uchun. Ortiqcha: A, C, F.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Doktor, akıllı saatin uyarısı hakkında ne düşünmektedir?",
            ["Saatin uyarısı doğrudur, tedaviye hemen başlanmalı.", "Saat yanılmış olabilir, ama emin olmak gerekir.", "Bu tür saatlere hiç güvenilmez, hemen çıkarılmalı."], 1,
            "«Saat yanılmış olabilir… ama bu uyarıyı da görmezden gelmeyelim»: B.",
            { h: "1-suhbat · Shifokor qabulida", audio: A({ Leyla: "f", "Mehmet Bey": "m" }, [
              L("Leyla", "Doktor Bey, geçen hafta iki gece üst üste akıllı saatim kalp ritmimin düzensiz olduğunu söyleyip uyarı verdi. Çok korktum."),
              L("Mehmet Bey", "Anlıyorum. Az önce çektiğimiz EKG tamamen normal çıktı. Bu saatler, kayış gevşekse ya da uykuda kol hareket ediyorsa bazen yanlış ölçüm yapabiliyor."),
              L("Leyla", "Yani boşuna mı endişelendim?"),
              L("Mehmet Bey", "Saat yanılmış olabilir, ama bu uyarıyı da görmezden gelmeyelim. Ritim bozuklukları bazen yalnızca birkaç dakika sürer ve muayene sırasında görünmez."),
              L("Leyla", "Peki ne yapmamı önerirsiniz?"),
              L("Mehmet Bey", "Size yirmi dört saat boyunca kalbinizi kaydeden küçük bir cihaz takacağız. Yarın aynı saatte gelip çıkartırsınız. O zamana kadar saati takmaya devam edebilirsiniz, yalnızca kayışı biraz sıkın.")
            ]) }),
          Q("Leyla’dan ne yapması istenmektedir?",
            ["Bir gün boyunca kalbini kaydeden bir cihaz taşıması", "Saati bir hafta boyunca hiç takmadan beklemesi", "Her sabah tansiyonunu ölçüp bir deftere yazması"], 0,
            "«Yirmi dört saat boyunca kalbinizi kaydeden küçük bir cihaz takacağız»: A. B — aksincha, soatni taqishi mumkin."),
          Q("Eczacı neden antibiyotik vermemektedir?",
            ["İlacın stoku bitmiş, yenisi ancak yarın gelecek.", "Gül’ün daha önce bu ilaca alerjisi olmuş.", "Reçete yok ve şikâyet büyük olasılıkla virüs kaynaklı."], 2,
            "«Reçetesiz antibiyotik veremem… boğaz ağrılarının çoğu virüslerden kaynaklanıyor»: C.",
            { h: "2-suhbat · Dorixonada", audio: A({ Gül: "f", Burak: "m" }, [
              L("Gül", "İyi günler. Üç gündür boğazım ağrıyor. Geçen sefer bir antibiyotik iyi gelmişti, ondan bir kutu alabilir miyim?"),
              L("Burak", "Geçmiş olsun. Maalesef reçetesiz antibiyotik veremem. Ayrıca boğaz ağrılarının çoğu virüslerden kaynaklanıyor; antibiyotik virüslere etki etmez."),
              L("Gül", "Ama işe gitmem gerekiyor, bir an önce iyileşmek istiyorum."),
              L("Burak", "Size boğaz için bir pastil ve ağrı kesici verebilirim. Bol ılık sıvı için, mümkünse iki gün dinlenin."),
              L("Gül", "Peki ya geçmezse?"),
              L("Burak", "Ateşiniz üç günden uzun sürerse ya da yutkunmakta çok zorlanırsanız mutlaka bir doktora görünün. Gerekirse antibiyotiğe o karar verir.")
            ]) }),
          Q("Eczacıya göre Gül hangi durumda doktora gitmelidir?",
            ["Ilık içecekler ağrısını hiç hafifletmezse", "Ateşi üç günden daha uzun sürerse", "Boğazı yarın sabah hâlâ ağrıyorsa"], 1,
            "«Ateşiniz üç günden uzun sürerse… mutlaka bir doktora görünün»: B."),
          Q("Kaan Bey’e göre hafta sonu uzun süre uyumak ne gibi bir sonuç doğurur?",
            ["Hafta içindeki uyku eksikliğini tamamen kapatır.", "Biyolojik saati kaydırarak pazartesiyi zorlaştırır.", "Yalnızca gençlerin uyku düzenine fayda sağlar."], 1,
            "«Biyolojik saatimizi kaydırıyor… pazartesi sabahı sanki başka bir ülkeden dönmüş gibi oluyoruz»: B.",
            { h: "3-suhbat · Radio: uyqu haqida", audio: A({ Sunucu: "f", Kaan: "m" }, [
              L("Sunucu", "Kaan Bey, birçok dinleyicimiz hafta içi az uyuyup hafta sonu öğlene kadar yatarak açığı kapattığını düşünüyor. Bu doğru mu?"),
              L("Kaan", "Kısmen. Hafta sonu fazladan uyumak yorgunluğu biraz azaltır, ama eksikliği tamamen kapatmaz. Üstelik biyolojik saatimizi kaydırıyor; pazartesi sabahı sanki başka bir ülkeden dönmüş gibi oluyoruz. Biz buna sosyal jet lag diyoruz."),
              L("Sunucu", "Peki yatmadan önce telefona bakmak? Hep ekran ışığının zararlı olduğu söyleniyor."),
              L("Kaan", "Işığın etkisi var, ama sanıldığı kadar büyük değil. Asıl sorun içerik: bir haberi, bir tartışmayı ya da bir videoyu izlerken beynimiz uyarılıyor ve uyanık kalıyor. Gece modunu açmak bunu çözmüyor."),
              L("Sunucu", "Son olarak dinleyicilerimize tek bir öneriniz olsa ne olurdu?"),
              L("Kaan", "Her gün, hafta sonu da dahil, aynı saatte kalkın ve sabah ilk yarım saatte gün ışığı alın. Uyku saati kendiliğinden düzene girer.")
            ]) }),
          Q("Kaan Bey’e göre yatmadan önce telefon kullanmanın asıl zararı nedir?",
            ["Ekran ışığının gözleri kalıcı olarak yorması", "Telefonun gece gelen bildirimlerle uyandırması", "İzlenen içeriğin beyni uyarıp uyanık tutması"], 2,
            "«Asıl sorun içerik… beynimiz uyarılıyor ve uyanık kalıyor»: C. A — taʼsiri bor, lekin oʻylanganchalik katta emas.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Selin Hanım": "f" }, [
          L("Selin Hanım", "Bugün tıbbın en büyük başarılarından birinin, sessizce en büyük sorunlarından birine dönüşmesini konuşacağız: antibiyotik direncini."),
          L("Selin Hanım", "1928 yılında Alexander Fleming, laboratuvarda unuttuğu bir bakteri kabında üreyen küfün, çevresindeki bakterileri öldürdüğünü fark etti. Penisilinin keşfi, daha önce ölümcül olan pek çok enfeksiyonu birkaç günlük bir tedaviye dönüştürdü."),
          L("Selin Hanım", "İlginçtir ki Fleming, Nobel ödülünü alırken yaptığı konuşmada, ilacın bilinçsizce kullanılması hâlinde bakterilerin ona karşı direnç kazanabileceği uyarısında bulunmuştu."),
          L("Selin Hanım", "Burada çok yaygın bir yanılgıyı düzeltmek isterim. Direnç kazanan, insan vücudu değil, bakterilerdir. Antibiyotik, duyarlı bakterileri öldürür; zaten dirençli olan az sayıdaki bakteri ise hayatta kalıp çoğalır. Yani ilaç direnci yaratmaz, onu seçer."),
          L("Selin Hanım", "Bu seçimi hızlandıran pek çok etken var: virüs kaynaklı hastalıklarda gereksiz yere antibiyotik kullanılması, reçetesiz satış ve bazı ülkelerde hayvanların daha hızlı büyümesi için yemlerine antibiyotik katılması."),
          L("Selin Hanım", "Sorunu ağırlaştıran bir başka durum da yeni antibiyotiklerin çok az geliştirilmesi. Antibiyotikler yalnızca birkaç gün kullanıldığı için, ömür boyu kullanılan ilaçlara göre şirketlere çok daha az kazandırıyor."),
          L("Selin Hanım", "Araştırmalar, dirençli enfeksiyonların bugün bile her yıl bir milyondan fazla insanın doğrudan ölümüne yol açtığını gösteriyor."),
          L("Selin Hanım", "Yine de karamsar olmak için bir neden yok. Enfeksiyonun bakteri mi virüs mü kaynaklı olduğunu dakikalar içinde gösteren hızlı testler, hastanelerdeki antibiyotik denetim ekipleri ve insan, hayvan, çevre sağlığını birlikte ele alan yaklaşımlar umut veriyor. Bu sorun, ancak hekimlerin, çiftçilerin, şirketlerin ve hepimizin ortak çabasıyla yönetilebilir.")
        ]),
        qs: [
          Q("Konuşmacının düzeltmek istediği yaygın yanılgı nedir?",
            ["Antibiyotiklerin virüslere de etki ettiği", "İnsan vücudunun antibiyotiğe direnç kazandığı", "Bakterilerin antibiyotikle tamamen yok edildiği"], 1,
            "«Direnç kazanan, insan vücudu değil, bakterilerdir»: B."),
          Q("Fleming’in Nobel konuşmasındaki uyarısı neyle ilgilidir?",
            ["İlacın bilinçsiz kullanımının doğuracağı sonuçla", "Penisilinin çok pahalı bir ilaç olacağıyla", "Küflerin laboratuvarlarda yarattığı tehlikeyle"], 0,
            "Bilmasdan ishlatilsa, bakteriyalar chidamli boʻlib qolishi mumkin: A."),
          Q("Konuşmacıya göre antibiyotik ile direnç arasındaki ilişki nedir?",
            ["İlaç bakterilerde yeni genler oluşturur.", "İlaç zaten dirençli olan bakterileri seçer.", "İlaç yalnızca dirençli bakterileri öldürür."], 1,
            "«İlaç direnci yaratmaz, onu seçer»: B. C — teskarisi: sezgir bakteriyalarni oʻldiradi."),
          Q("Hayvancılık, direncin artmasına nasıl katkıda bulunmaktadır?",
            ["Hayvanların insanlardan daha sık hastalanmasıyla", "Hayvan ilaçlarının eczanelerde serbestçe satılmasıyla", "Hayvanlar hızlı büyüsün diye yeme antibiyotik katılmasıyla"], 2,
            "«Hayvanların daha hızlı büyümesi için yemlerine antibiyotik katılması»: C."),
          Q("Yeni antibiyotiklerin az geliştirilmesinin nedeni nedir?",
            ["Kısa süre kullanıldıkları için az kazandırmaları", "Bilim insanlarının bu alana ilgisini yitirmesi", "Yeni ilaçların hiçbir hastada denenememesi"], 0,
            "Bir necha kungina ishlatiladi, shuning uchun kompaniyalarga kam foyda: A."),
          Q("Konuşmacının konuya genel yaklaşımı nasıldır?",
            ["Sorun abartılıyor; bilim yakında onu çözecek.", "Ciddi bir tehdit, ama ortak çabayla yönetilebilir.", "Sorun çözümsüz; antibiyotik çağı artık bitti."], 1,
            "«Karamsar olmak için bir neden yok… ortak çabasıyla yönetilebilir»: B.")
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
        title: "Suyun Sessiz Gücü",
        text: "İnsan vücudunun yaklaşık yüzde altmışı sudan oluşur. Bu nedenle su, yalnızca susuzluğu gideren bir içecek değil, vücudun neredeyse bütün işlevlerini (1) ___ temel bir maddedir. Besinlerin hücrelere taşınması, vücut ısısının dengelenmesi ve atıkların vücuttan (2) ___ suya bağlıdır. Uzmanlar, vücut ağırlığının yalnızca yüzde biri ile ikisi kadar bir su kaybının bile dikkati ve kısa süreli belleği olumsuz (3) ___ belirtiyor.\n\nPeki günde ne kadar su içmeliyiz? Sıkça duyulan «günde sekiz bardak» kuralının sağlam bir bilimsel dayanağı (4) ___. Su ihtiyacı; yaşa, kiloya, iklime ve fiziksel etkinliğe göre değişir. Üstelik gün içinde aldığımız suyun önemli bir kısmı yediğimiz meyve, sebze ve çorbalardan gelir. Bu yüzden sağlıklı bir yetişkin için en güvenilir ölçü, susama hissini (5) ___ ve idrarın rengine dikkat etmektir.\n\nYaşlılarda ise durum farklıdır. Yaş ilerledikçe susama duygusu (6) ___ için, yaşlıların susamayı beklemeden, belirli aralıklarla su içmeyi alışkanlık hâline getirmesi önerilir.",
        o: ["zayıfladığı", "bulunmuyor", "etkilemediğini", "destekleyen", "görmezden gelmemek", "etkilediğini", "güçlendiği", "atılması"],
        qs: [
          S("1. boşluk", 3, "«Bütün işlevlerini destekleyen temel bir madde» — barcha vazifalarini qoʻllab-quvvatlovchi asosiy modda."),
          S("2. boşluk", 7, "«Atıkların vücuttan atılması suya bağlıdır» — chiqindilarning chiqarilishi suvga bogʻliq."),
          S("3. boşluk", 5, "«Bile… olumsuz etkilediğini» — hatto oz suv yoʻqotish ham salbiy taʼsir qiladi. «Etkilemediğini» — «bile» va «olumsuz» bilan mos emas."),
          S("4. boşluk", 1, "«Sağlam bir bilimsel dayanağı bulunmuyor» — keyingi gap: ehtiyoj odamga qarab oʻzgaradi."),
          S("5. boşluk", 4, "«Susama hissini görmezden gelmemek» — chanqoq hissini eʼtiborsiz qoldirmaslik."),
          S("6. boşluk", 0, "«Susama duygusu zayıfladığı için» — shuning uchun chanqashni kutmasdan ichish tavsiya etiladi. Ortiqcha: «etkilemediğini», «güçlendiği».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
        o: [
          "Bilgisayar başında çalışmaktan boynum ve sırtım ağrıyor; bir uzmanla düzenli egzersiz yapmak istiyorum.",
          "Yaşlı babamın her ay kullandığı ilaçları evine getirecek bir hizmet arıyorum.",
          "Gözlükten kurtulmak istiyorum; önce gözlerimin buna uygun olup olmadığını öğrenmeliyim.",
          "Kilo vermek istiyorum ama hazır diyet listeleri bana uymuyor; kendime özel bir plan arıyorum.",
          "Kan bağışında bulunmak istiyorum ama bu hafta nerede yapılabileceğini bilmiyorum.",
          "Gece sık sık uyanıyorum; uyku sorunumun nedenini araştıracak bir merkez arıyorum.",
          "Annemin işitmesi zayıfladı; satın almadan önce ona uygun bir cihazı denemek istiyoruz.",
          "Hamileyim ve doğuma hazırlık için güvenli bir egzersiz kursu arıyorum.",
          "Altı yaşındaki oğlum ilk kez diş kontrolüne gidecek; korkmayacağı bir yer arıyorum.",
          "İş temposu yüzünden çok gerginim; nefes ve meditasyon tekniklerini öğrenmek istiyorum."
        ],
        qs: [
          S("KAPINIZDA ECZANE — Reçeteli ilaçlarınızı her ay düzenli olarak hazırlayıp kapınıza getiriyoruz. 65 yaş üstü müşterilerimize teslimat ücretsizdir.", 1, "Retseptli dorilarni har oy eshikka yetkazish, 65 yoshdan kattalarga bepul: B."),
          S("NET BAKIŞ GÖZ MERKEZİ — Lazer tedavisine uygun olup olmadığınızı öğrenmek için ücretsiz ön muayene. Randevunuzu bugün alın, tedavi seçeneklerini uzmanımızla konuşun.", 2, "Lazer davolashga yaroqlilikni tekshirish: C."),
          S("MİNİK GÜLÜŞLER — Çocuk diş hekimliğinde on beş yıllık deneyim. Oyun odamız ve sabırlı ekibimizle ilk muayene bir maceraya dönüşüyor.", 8, "Bolalar tish shifokori, oʻyin xonasi — birinchi koʻrik: I."),
          S("DERİN UYKU MERKEZİ — Horlama, gece uyanmaları ve gündüz yorgunluğunun nedenlerini bir gecelik gözlemle araştırıyoruz.", 5, "Bir kecha kuzatuv bilan tungi uygʻonish sababini aniqlash: F."),
          S("DENGE BESLENME — Hazır listeler yok! Kan tahlilinize, işinize ve damak zevkinize göre size özel beslenme programı hazırlıyoruz.", 3, "Shaxsiy ovqatlanish dasturi, tayyor roʻyxat emas: D."),
          S("DURUŞ FİZYO — Masa başı çalışanlara özel boyun ve sırt egzersiz programları. Doğum sonrası toparlanma gruplarımız da yeniden başladı.", 0, "Ofisda ishlovchilar uchun boʻyin va bel mashqlari: A. Tugʻruqdan keyingi guruh — H (tugʻruqqa tayyorgarlik) emas."),
          S("SES DÜNYASI — Ücretsiz işitme testi yaptırın, size uygun işitme cihazını on beş gün boyunca evinizde deneyin, ancak memnun kalırsanız satın alın.", 6, "Eshitish apparatini 15 kun uyda sinab koʻrish: G."),
          S("BAĞIŞ GÜNLERİ — Gezici kan bağışı aracımız bu hafta salı ve çarşamba belediye meydanında. Bağıştan önce hafif bir kahvaltı yapmayı unutmayın.", 4, "Shu hafta qon topshirish joyi va kunlari: E. Ortiqcha: H (homiladorlar kursi) va J (meditatsiya).")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
        title: "Tıbbın Yeni Ufukları",
        o: ["Sağlıklıyken Hasta Gibi Yaşamak", "Daha Küçük Kesik, Daha Büyük Yatırım", "İlaç Fiyatlarını Belirleyen Görünmez Güçler", "Mesafeyi Kısaltan, Dokunuşu Eksik Muayene", "Laboratuvardan Hastaya Uzanan Uzun Yol", "Doğru Teşhis Koyan, Gerekçesini Söylemeyen Makine", "Hastanelerde Uzayan Bekleme Kuyrukları", "Aynı İlaca Farklı Yanıtların Şifresi"],
        qs: [
          S("Köyünde uzman doktor bulunmayan bir hasta, bugün bilgisayarının kamerası aracılığıyla yüzlerce kilometre uzaktaki bir hekime görünebiliyor. Bu yöntem özellikle kronik hastalıkların takibinde zaman ve yol masrafı kazandırıyor. Ne var ki ekranın öbür ucundaki hekim, karnı elle muayene edemiyor, kalbi dinleyemiyor. Bazı hastalar da yüz yüze görüşmedikleri bir doktora aynı güveni duymakta zorlanıyor.", 3,
            "Masofani qisqartiradi, lekin qoʻl bilan koʻrik yoʻq: D.", { h: "I. paragraf" }),
          S("İki hasta aynı hastalık için aynı ilacı aynı dozda kullanıyor; biri hızla iyileşirken diğerinde ilaç hiç işe yaramıyor, hatta yan etki yapıyor. Araştırmacılar bu farkın önemli bir kısmını genlerimizdeki küçük değişikliklere bağlıyor. Genetik testler sayesinde ilacın ve dozun kişiye göre seçildiği bir tıp artık hayal değil. Ancak bu testlerin maliyeti ve genetik verilerin kimlerle paylaşılacağı hâlâ tartışılıyor.", 7,
            "Bir xil dori turli odamga turlicha taʼsir qiladi — genlar: H. Narx haqida gap bor, lekin asosiy fikr bu emas (C — chalgʻituvchi).", { h: "II. paragraf" }),
          S("Robot destekli ameliyatlarda cerrah, hastanın başında değil, birkaç metre ötedeki bir konsolda oturuyor ve robot kollarını yönetiyor. Birkaç milimetrelik kesiklerle yapılan bu ameliyatlarda kan kaybı azalıyor, hastalar daha kısa sürede evine dönüyor. Fakat bir robotun fiyatı milyonlarca lirayı buluyor ve cerrahların bu sistemi kullanabilmesi için uzun bir eğitim gerekiyor.", 1,
            "Kichik kesik, lekin robot va oʻqitish juda qimmat: B.", { h: "III. paragraf" }),
          S("Yapay zekâ destekli yazılımlar, röntgen ve tomografi görüntülerinde insan gözünün kaçırabileceği küçük lekeleri yakalayabiliyor. Bazı çalışmalarda deneyimli radyologlar kadar başarılı sonuçlar elde edildi. Yine de hekimleri düşündüren bir sorun var: sistem bir bulgunun neden şüpheli olduğunu açıklayamıyor. Bir hata durumunda sorumluluğun kimde olacağı da henüz netlik kazanmış değil.", 5,
            "Toʻgʻri tashxis qoʻyadi, lekin sababini tushuntira olmaydi: F.", { h: "IV. paragraf" }),
          S("Üç boyutlu yazıcılarla canlı hücrelerden doku üretmek, birkaç yıl öncesine kadar bilim kurgu gibi görünüyordu. Bugün laboratuvarlarda deri ve kıkırdak parçaları üretilebiliyor. Ancak böbrek ya da karaciğer gibi karmaşık bir organın, kan damarlarıyla birlikte üretilip bir hastaya nakledilmesi için daha onlarca yıllık bir çalışma gerekiyor.", 4,
            "Hozircha laboratoriyada, bemorgacha uzoq yoʻl: E.", { h: "V. paragraf" }),
          S("Adımlarını, nabzını ve uykusunu her gün ölçen milyonlarca insan var. Bu verilerin bir kısmı gerçekten erken uyarı sağlıyor; ama bazı uzmanlar başka bir tehlikeye dikkat çekiyor: hiçbir şikâyeti olmayan insanlar, ekrandaki küçük dalgalanmalar yüzünden kendilerini sürekli hasta hissetmeye başlıyor. Gereksiz tahliller ve kaygıyla geçen günler, bu teknolojilerin görünmeyen bedeli olabilir.", 0,
            "Shikoyati yoʻq odamlar oʻzini doim kasal his qiladi: A. Ortiqcha: C va G.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "C1", o: DYV,
        d: "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
        title: "Giyilebilir Sağlık Teknolojileri: Vaat ile Gerçek Arasında",
        text: "On yıl önce yalnızca adım sayan basit bileklikler olarak hayatımıza giren giyilebilir cihazlar, bugün kalp ritmini, kandaki oksijen düzeyini, uyku evrelerini ve hatta stres düzeyini ölçtüğünü iddia ediyor. Bu cihazların asıl yeniliği, ölçüm yapabilmeleri değil; ölçümü sürekli, zahmetsiz ve gündelik hâle getirmeleridir. Böylece sağlık, yalnızca hastalandığımızda hatırladığımız bir konu olmaktan çıkıp günün her saatinde izlenen bir veri akışına dönüşüyor.\n\nBu akışın gerçek bir klinik değeri olduğu da artık biliniyor. Akıllı saatler, bazı ritim bozukluklarını kullanıcı henüz hiçbir şey hissetmeden fark edebiliyor. Yüz binlerce kişinin katıldığı büyük bir araştırmada katılımcıların yüzde birinden azı düzensiz ritim uyarısı aldı; uyarı alanların ise yalnızca yaklaşık üçte birinde, sonradan yapılan ayrıntılı incelemede ritim bozukluğu doğrulandı. Diyabet hastalarının koluna yapıştırılan sensörler ise kan şekerini parmak delmeden, gün boyu izleyerek insülin dozunun daha isabetli belirlenmesine yardım ediyor. Hekimler, hastalarının verilerini uzaktan takip edebildiği için özellikle kırsal bölgelerde yaşayan ya da hareket kabiliyeti kısıtlı hastalar hastaneye daha seyrek gitmek zorunda kalıyor.\n\nAncak madalyonun öbür yüzü de var. Bileğe ışık göndererek ölçüm yapan optik sensörlerin doğruluğu; hareket, cihazın bileğe oturuşu ve cilt özellikleri gibi etkenlere göre değişebiliyor. Yanlış uyarılar, hiçbir sorunu olmayan kullanıcıları gereksiz yere acil servise yönlendirebiliyor. Uzmanların «endişeli sağlıklılar» adını verdiği bu kesim, ekrandaki her küçük dalgalanmayı bir hastalık belirtisi sanıyor. Daha da kaygı verici olan, sık tekrarlanan yanlış alarmların zamanla gerçek uyarıların da ciddiye alınmamasına yol açabilmesidir.\n\nVeri meselesi ise başlı başına bir sorun. Kalp ritmi ya da uyku düzeni gibi bilgiler son derece kişiseldir; bu verilerin sigorta şirketlerinin ya da işverenlerin eline geçmesi, bireyin aleyhine kullanılabilir. Üstelik kullanıcıların büyük çoğunluğu, cihazı kurarken karşısına çıkan uzun veri paylaşım sözleşmelerini okumadan onaylıyor. Bir başka sorun da algoritmaların, yalnızca belirli yaş ve nüfus gruplarından toplanan verilerle eğitilmesi hâlinde diğer gruplar için yanıltıcı sonuçlar üretebilmesidir.\n\nBütün bunlar, giyilebilir teknolojinin değersiz olduğu anlamına gelmiyor. Ancak bu cihazların hekimin yerini alması değil, ona yardımcı olması beklenmelidir. Pek çok uzman, sağlıkla ilgili teşhis iddiasında bulunan ürünlerin tıbbi cihazlar gibi denetlenmesi gerektiğini savunuyor. Ölçümlerin doğruluğu güvence altına alınmadıkça, veriler korunmadıkça ve bu cihazlar yalnızca varlıklı kesimlerin ulaşabildiği ürünler olarak kaldıkça, taşıdıkları büyük potansiyel de gerçekleşmeyecektir.",
        qs: [
          Q("Yazara göre giyilebilir cihazların asıl yeniliği nedir?",
            ["Hastanedeki cihazlardan daha doğru ölçüm yapmaları", "Ölçümü sürekli, zahmetsiz ve gündelik hâle getirmeleri", "Bütün verileri doğrudan hekimlere iletmeleri", "Yalnızca kronik hastalar için tasarlanmış olmaları"], 1,
            "«Asıl yeniliği… ölçümü sürekli, zahmetsiz ve gündelik hâle getirmeleridir»: B."),
          Q("Metindeki büyük araştırmanın sonucundan hangisi çıkarılabilir?",
            ["Katılımcıların büyük çoğunluğu en az bir kez uyarı almıştır.", "Saatler ritim bozukluklarını hiçbir zaman fark edememiştir.", "Uyarıların neredeyse tamamı gerçek bir rahatsızlığı göstermiştir.", "Uyarı alanların önemli bir kısmında sorun doğrulanmamıştır."], 3,
            "Ogohlantirish olganlarning faqat uchdan birida tasdiqlangan — demak koʻpchiligida tasdiqlanmagan: D."),
          Q("«Endişeli sağlıklılar» ifadesiyle kimler kastedilmektedir?",
            ["Hastalıkları olduğu hâlde cihaz kullanmayı reddedenler", "Doktorlarına güvenmeyip yalnızca cihaza inananlar", "Hiçbir sorunu olmadığı hâlde veriler yüzünden kaygılananlar", "Cihazların fiyatı nedeniyle onları satın alamayanlar"], 2,
            "Hech qanday muammosi yoʻq, lekin ekrandagi har tebranishni kasallik deb biladiganlar: C."),
          Q("Yazarın giyilebilir teknolojiye genel bakışı hangisidir?",
            ["Bu cihazlar artık hekimlerin yerini alabilecek düzeydedir.", "Zararları faydalarından fazladır, satışları durdurulmalıdır.", "Büyük bir potansiyeli vardır, ama bu belirli koşullara bağlıdır.", "Tek sorunu, cihazların henüz çok pahalı olmasıdır."], 2,
            "Aniqlik, maʼlumot himoyasi va hammaga yetib borish shart: C."),
          S("Uzaktan izleme sayesinde bazı hastalar hastaneye daha seyrek gidebilmektedir.", 0, "Doğru: qishloqdagi va harakati cheklangan bemorlar kasalxonaga kamroq boradi."),
          S("Optik sensörlerin doğruluğu kullanım koşullarından etkilenebilmektedir.", 0, "Doğru: harakat, bilakka oʻtirishi, teri xususiyatlari."),
          S("Giyilebilir cihaz kullananların çoğu verilerini düzenli olarak doktorlarıyla paylaşmaktadır.", 2, "Verilmemiş: bu haqda maʼlumot yoʻq."),
          S("Kullanıcılar veri paylaşım sözleşmelerini genellikle dikkatle okumaktadır.", 1, "Yanlış: koʻpchiligi oʻqimasdan tasdiqlaydi."),
          S("Yazara göre bu cihazların denetlenmesine gerek yoktur, çünkü kullanıcılar riskleri bilmektedir.", 1, "Yanlış: tashxis daʼvo qiluvchi mahsulotlar tibbiy qurilmadek nazorat qilinishi kerak.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
        title: "Bilimsel Yöntemin Uzun Yolculuğu",
        text: "A) Doğayı anlama çabası insanlık kadar eskidir; ancak bu çabanın sistemli bir yönteme dönüşmesi uzun zaman almıştır. Antik çağda bazı düşünürler, şimşeği ya da depremi tanrıların öfkesiyle değil, doğanın kendi işleyişiyle açıklamaya çalıştı. Bu, olayların nedenini akılda ve gözlemde arayan ilk ciddi adımdı. Yine de bu dönemde bir görüşün doğruluğu çoğunlukla tartışmanın gücüyle ölçülüyor, denetimli deneylere pek başvurulmuyordu.\n\nB) Dokuzuncu yüzyıldan itibaren Bağdat’taki Beytü’l-Hikme gibi kurumlarda Yunanca, Farsça ve Hintçe eserler Arapçaya çevrildi; ama bu eserler yalnızca korunmadı, eleştirilerek geliştirildi. Optik üzerine çalışan İbn Heysem, bir iddianın ancak tekrarlanabilir ve denetimli deneylerle sınandığında kabul edilebileceğini savundu. Bîrûnî ise Dünya’nın yarıçapını şaşırtıcı bir doğrulukla hesapladı. Bu birikim, on ikinci yüzyıldan itibaren Latinceye yapılan çevirilerle Avrupa’ya ulaştı.\n\nC) On yedinci yüzyılda Galileo, teleskopla yaptığı gözlemlerle yerleşik görüşleri sarstı; Newton ise hareket ve çekim yasalarını matematiksel bir dille ifade etti. Böylece gözlem, deney ve matematik tek bir yöntemde birleşti. Bir bilginin bilimsel sayılması için başkaları tarafından sınanabilir ve tekrar üretilebilir olması temel ölçüt hâline geldi.\n\nD) Yirminci yüzyılda bilim felsefecileri, bilimin nasıl ilerlediğini sorguladı. Karl Popper’a göre bir kuram, ne kadar çok gözlemle desteklenirse desteklensin kesin olarak doğrulanamaz: binlerce beyaz kuğu görmek «bütün kuğular beyazdır» önermesini kanıtlamaz, ama tek bir siyah kuğu onu çürütür. Bu nedenle bilimsel bir kuram, yanlışlanmaya açık olmalıdır. Thomas Kuhn ise bilimin düz bir çizgide değil, egemen bakış açılarının krize girmesiyle yaşanan sıçramalarla ilerlediğini öne sürdü.\n\nE) Bugün bilim, büyük veri kümeleri ve disiplinler arası çalışmalarla her zamankinden güçlü görünüyor. Yine de bazı alanlarda yayımlanmış deneylerin önemli bir kısmının, başka araştırmacılar tarafından tekrarlandığında aynı sonucu vermediği görülüyor. Bu durum, bilimin otoritesinin ünlü isimlerden ya da büyük bütçelerden değil, yöntemlerin ve verilerin şeffaf biçimde paylaşılıp sınanabilmesinden kaynaklandığını bir kez daha hatırlatıyor.",
        qs: [
          Q("Metne göre İbn Heysem’in bilim tarihindeki önemi nedir?",
            ["Antik Yunan eserlerini ilk kez Latinceye çevirmiş olması", "Dünya’nın yarıçapını büyük bir doğrulukla hesaplaması", "İddiaların denetimli deneylerle sınanmasını savunması", "Matematiği doğa bilimlerinden tümüyle ayırmış olması"], 2,
            "«Bir iddianın ancak tekrarlanabilir ve denetimli deneylerle sınandığında kabul edilebileceğini savundu»: C. B — Beruniy."),
          Q("Beyaz kuğu örneği neyi açıklamak için kullanılmıştır?",
            ["Gözlemlerin her zaman yanıltıcı olduğunu", "Doğrulanan her kuramın kesinlik kazandığını", "Bilimin canlıları sınıflandırmakla başladığını", "Bir genellemenin tek bir karşı örnekle çürüyebileceğini"], 3,
            "Bitta qora oqqush umumiy daʼvoni rad etadi: D."),
          Q("E paragrafına göre bilimin otoritesi neye dayanmaktadır?",
            ["Yöntem ve verilerin şeffaf biçimde sınanabilmesine", "Araştırmaya ayrılan bütçenin büyüklüğüne", "Ünlü bilim insanlarının kişisel itibarına", "Kullanılan veri kümelerinin çokluğuna"], 0,
            "«Ünlü isimlerden ya da büyük bütçelerden değil… şeffaf biçimde paylaşılıp sınanabilmesinden»: A."),
          S("Bir kültürde biriken bilginin çeviriler yoluyla başka bir coğrafyaya ulaşması", 1, "B xatbosh — Bagʻdod tarjimalari va Lotin tiliga tarjimalar."),
          S("Bilimsel ilerlemenin düz bir çizgide değil, sıçramalarla gerçekleştiği görüşü", 3, "D xatbosh — Kun."),
          S("Yayımlanmış deneylerin başka araştırmacılarca tekrarlanamaması sorunu", 4, "E xatbosh. Ortiqcha: A va C.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Su ve Kanalizasyon İdaresi’nden bir e-posta aldınız:\n\n«Sayın Abonemiz,\n\nMahallenizdeki eski su borularını yenileme çalışmalarımız önümüzdeki ay başlayacaktır. Çalışmalar süresince, üç hafta boyunca hafta içi her gün 09.00 ile 15.00 saatleri arasında planlı su kesintileri yapılacaktır.\n\nBu süreci sizin için en az rahatsız edici biçimde planlamak istiyoruz. Kesinti saatleri, duyuruların nasıl yapılması gerektiği ve kesintiler sırasında ihtiyaç duyabileceğiniz hizmetler hakkındaki görüş ve önerilerinizi bizimle paylaşmanızı rica ederiz.\n\nSu ve Kanalizasyon İdaresi»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "Shu mahallada yashovchi doʻstingiz Deniz’ga xat yozing: suv uzilishlari haqida nimani his qilyapsiz va hokimiyat nima qilishi kerak (1–2 taklif).",
        tr: "Aynı mahallede yaşayan arkadaşınız Deniz’e kısa bir e-posta yazınız. Su kesintileriyle ilgili duygularınızı belirtiniz ve idarenin bu süreçte neler yapması gerektiğine dair bir iki öneride bulununuz.",
        m: "Selam Deniz! Su idaresinden gelen e-postayı gördün mü? Önümüzdeki ay üç hafta boyunca her gün sular kesilecekmiş. Açıkçası biraz endişeliyim, çünkü evden çalışıyorum ve sabahları suya çok ihtiyacım oluyor. Bence kesintiler gece yapılmalı, çünkü o saatlerde kimse suyu kullanmıyor. Ayrıca mahalleye su tankeri gönderilmeli. Sen ne düşünüyorsun? Görüşmek üzere!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|deniz"], ["His-tuygʻu", "endişe|üzül|kızgın|şaşır|zor|rahatsız|sinir|mutsuz|korku"], ["Taklif", "bence|öner|yapılmalı|gönderilmeli|olmalı|keşke|gerek"], ["Savol", "sen ne düşünüyorsun|sence|sen de"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Suv va kanalizatsiya boshqarmasiga rasmiy xat yozing: vaziyat haqidagi fikr-tuygʻularingizni, sizga qanday taʼsir qilishini ayting va aniq takliflar bering.",
        tr: "Su ve Kanalizasyon İdaresi’ne resmî bir e-posta yazınız. Bu durumla ilgili duygularınızı ve kesintilerin sizi nasıl etkileyeceğini açıklayınız; idareden hangi düzenlemeleri beklediğinizi belirtiniz. E-postanıza «Su ve Kanalizasyon İdaresi’ne» diye başlayınız.",
        m: "Su ve Kanalizasyon İdaresi’ne,\n\nMahallemizdeki boru yenileme çalışmalarıyla ilgili e-postanız için teşekkür ederim. Eski boruların yenilenmesinin gerekli olduğunu biliyorum; ancak planlanan kesinti saatleri konusunda bazı endişelerimi paylaşmak istiyorum.\n\nBen evden çalışıyorum ve evimizde yatağa bağlı, yaşlı bir babam var. Sabah dokuzdan öğleden sonra üçe kadar su olmaması, onun bakımını ve temizliğini oldukça zorlaştıracak. Mahallemizde küçük çocuklu ya da hasta yakını olan başka aileler de olduğunu ve onların da benzer zorluklar yaşayacağını düşünüyorum.\n\nBu nedenle kesintilerin mümkünse gece saatlerinde yapılmasını rica ediyorum. Bu mümkün değilse, kesinti günleri en az iki gün önceden kısa mesajla bildirilmeli ve mahalleye su tankeri gönderilmelidir. Ayrıca yaşlı ve hasta sakinler için özel bir iletişim hattı kurulmasının ve çalışmaların ne zaman biteceğinin düzenli olarak duyurulmasının çok faydalı olacağına inanıyorum.\n\nAnlayışınız için şimdiden teşekkür ederim.\n\nSaygılarımla,\nSelim Yılmaz",
        need: [["Rasmiy murojaat", "idaresi’ne|idaresine|sayın|değerli"], ["Fikr-tuygʻular", "endişe|kaygı|üzül|memnun değil|zor|rahatsız|maalesef|ne yazık ki"], ["Taʼsiri", "çünkü|nedeniyle|bu yüzden|etkile|zorlaş"], ["Takliflar", "rica|öner|yapılmalı|gönderilmeli|olmalı|gerek|kurulması"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar|teşekkür ederim"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Forumga post yozing: «Aqlli soat va ilovalar bilan sogʻligʻimizni doimo kuzatish bizni sogʻlomroq qiladimi yoki xavotirliroqmi?» Fikringizni dalil va misollar bilan asoslang.",
        tr: "Dil öğrenenler için çevrim içi bir tartışmaya katılıyorsunuz. Soru şu: “Akıllı saatler ve sağlık uygulamalarıyla sağlığımızı sürekli takip etmek bizi daha sağlıklı mı, yoksa daha kaygılı mı yapıyor?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Saatimiz bizi mi yönetiyor?\n\nMerhaba arkadaşlar! Üç yıldır akıllı saat kullanan biri olarak bu konudaki deneyimlerimi paylaşmak istiyorum.\n\nBence bu cihazlar doğru kullanıldığında bizi gerçekten daha sağlıklı yapabilir. Çünkü çoğumuz ne kadar az hareket ettiğimizi ya da ne kadar kötü uyuduğumuzu ancak sayıları görünce fark ediyoruz. Örneğin ben, günde ortalama üç bin adım attığımı öğrendiğimde çok şaşırdım ve işe yürüyerek gitmeye başladım. Ayrıca bu saatler bazı kalp ritim bozukluklarını erkenden fark edebiliyor; bu da hayat kurtarabilir. Diyabet hastaları için geliştirilen sensörler ise kan şekerini gün boyu izleyerek tedaviyi kolaylaştırıyor.\n\nÖte yandan madalyonun bir de öbür yüzü var. Bazı insanlar ekrana günde onlarca kez bakıyor ve her küçük değişikliği bir hastalık belirtisi sanıyor. Bir arkadaşım, saatinin verdiği yanlış bir uyarı yüzünden gece yarısı acile gitti; sonuçta hiçbir sorunu yoktu. Üstelik bu cihazlar en kişisel verilerimizi topluyor ve bu verilerin kimlerle paylaşıldığını çoğu zaman bilmiyoruz.\n\nSonuç olarak sorun teknolojide değil, onu nasıl kullandığımızda. Saatimiz bize yol gösterebilir, ama doktorun yerini alamaz. Bildirimleri azaltmak, verileri yalnızca genel bir eğilim olarak görmek ve şüpheli bir durumda doktora danışmak bence en akıllıca yol.\n\nSiz ne düşünüyorsunuz? Yorumlarda buluşalım!",
        need: [["Mavzu", "akıllı saat|sağlık|uygulama|takip|veri"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Dalil va misol", "örneğin|mesela|çünkü|nedeniyle|bu yüzden|için"], ["Ikkinchi tomon", "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"], ["Oʻquvchiga murojaat", "siz ne düşünüyorsunuz|sizce|yorum|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
        qs: [
          { q: "Sağlıklı kalmak için günlük hayatınızda neler yapıyorsunuz?", kw: "spor|yürü|su|uyku|sebze|meyve|beslen|hareket|şeker|düzenli|her gün",
            m: "Sağlıklı kalmak için her gün en az yarım saat yürüyorum ve asansör yerine merdivenleri kullanıyorum. Bol su içmeye, şekerli içeceklerden uzak durmaya çalışıyorum. Bir de akşamları erken yatıyorum, çünkü uykusuz kalınca bütün gün yorgun oluyorum." },
          { q: "Hastalandığınızda hemen doktora mı gidersiniz, yoksa önce evde mi dinlenirsiniz?", kw: "doktor|hastane|dinlen|ilaç|çay|ateş|ağrı|önce|eğer|genellikle|evde",
            m: "Hafif bir soğuk algınlığında genellikle önce evde dinlenirim; bol ıhlamur içer, erken yatarım. Ama ateşim iki günden fazla sürerse ya da ağrım geçmezse hiç beklemeden doktora giderim. Kendi kendime ilaç kullanmayı doğru bulmuyorum." },
          { q: "Uyku düzeninizden memnun musunuz? Neden?", kw: "uyku|uyu|yat|kalk|saat|telefon|yorgun|memnun|düzen|çünkü|gece",
            m: "Açıkçası pek memnun değilim. Hafta içi gece yarısından sonra yatıyorum, çünkü yatmadan önce telefona bakmayı bırakamıyorum. Sabahları da zor kalkıyorum. Bu yüzden son zamanlarda telefonu yatak odasının dışında bırakmaya çalışıyorum." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["eczane", "aktar"], lv: "B1",
        d: "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|eczane|eczacı|ilaç|raf|kutu|aktar|bitki|çay|kurutulmuş|doğal|modern|geleneksel|birinci|ikinci|farklı",
            m: "Birinci resimde modern bir eczane görüyorum. Beyaz önlüklü bir eczacı, raflardaki ilaç kutularının önünde bir müşteriye bilgi veriyor. Her şey çok düzenli ve temiz. İkinci resimde ise geleneksel bir aktar var. Çuvallarda kurutulmuş bitkiler, baharatlar ve çaylar duruyor. Birinci resim bilimsel tıbbı, ikinci resim ise yüzyıllardır kullanılan doğal yöntemleri anlatıyor." },
          { q: "Hafif bir hastalıkta ilaç mı kullanırsınız, yoksa doğal yöntemleri mi tercih edersiniz?", kw: "ilaç|doğal|bitki|çay|ıhlamur|bal|nane|tercih|hafif|ama|bence|doktor",
            m: "Hafif bir hastalıkta önce doğal yöntemleri denerim; örneğin boğazım ağrıdığında ballı ıhlamur içerim. Ama birkaç gün içinde iyileşmezsem doktora gidip ona göre ilaç kullanırım. Bence ikisini birlikte, dikkatli kullanmak gerekir." },
          { q: "Sizce insanlar neden doktora danışmadan ilaç kullanıyor?", kw: "zaman|doktor|randevu|kolay|ucuz|internet|alışkanlık|tehlike|bence|çünkü|eczane",
            m: "Bence en önemli neden zaman. Doktordan randevu almak ve sıra beklemek zor geliyor. Bazı insanlar da internette okuduklarına ya da arkadaşlarının tavsiyelerine güveniyor. Oysa yanlış ilaç kullanmak çok tehlikeli olabilir." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["akillisaat"], lv: "B2",
        d: "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Teknoloji insanların sağlığını nasıl değiştiriyor?", "Siz sağlığınızı takip etmek için herhangi bir cihaz ya da uygulama kullanıyor musunuz? Neden?", "Sağlık verilerinin toplanmasının riskleri nelerdir?"],
            kw: "akıllı saat|nabız|adım|koşu|uygulama|veri|takip|teknoloji|sağlık|doktor|gizlilik|risk|kaygı|şirket|uyarı",
            m: "Resimde parkta koşu yapan genç bir kadın görüyorum. Koşarken durmuş ve bileğindeki akıllı saate bakıyor; ekranda nabzı ve attığı adım sayısı yazıyor. Sanırım hedefine ne kadar kaldığını kontrol ediyor.\n\nBence teknoloji sağlığımızı iki yönden değiştiriyor. Bir yandan insanları daha bilinçli yapıyor; günde ne kadar hareket ettiğimizi, nasıl uyuduğumuzu görmek bizi harekete geçiriyor. Doktorlar da hastalarını uzaktan takip edebiliyor. Öte yandan bazı insanlar her sayıya takılıp gereksiz yere endişeleniyor.\n\nBen telefonumda adımlarımı sayan basit bir uygulama kullanıyorum. Bu uygulama bana daha çok yürümem gerektiğini hatırlatıyor, ama nabzımı ya da uykumu sürekli ölçmek istemiyorum, çünkü beni kaygılandırabilir.\n\nEn büyük risk bence gizlilik. Kalp ritmimiz ya da uyku düzenimiz çok kişisel bilgiler. Bu veriler sigorta şirketlerinin ya da işverenlerin eline geçerse aleyhimize kullanılabilir. Bu yüzden şirketlerin verileri nasıl sakladığı sıkı bir şekilde denetlenmeli." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
        qs: [
          { q: "«Organ bağışı, aksini belirtmeyen herkes için otomatik olarak kabul edilmeli mi?»",
            pro: ["Organ bekleyen binlerce hastanın hayatı kurtulabilir.", "Pek çok insan bağışa karşı değildir, yalnızca kayıt yaptırmayı ihmal eder.", "Aileler, zor bir anda karar vermek zorunda kalmaz."],
            con: ["Beden üzerindeki karar, devletin değil, kişinin kendisine ait olmalıdır.", "Haberi olmayan insanlar istemedikleri bir duruma düşebilir.", "Sistem, sağlık kurumlarına duyulan güveni zedeleyebilir."],
            kw: "organ|bağış|otomatik|hasta|hayat|kurtar|karar|aile|özgürlük|beden|güven|kayıt|bilgilendir|bence|öte yandan",
            m: "Organ bağışının otomatik hâle getirilmesi, hem hayat kurtarmayı hem de bireysel özgürlüğü ilgilendiren çok hassas bir konu. Bu sistemi savunanlar, organ bekleyen binlerce hastanın hayatının kurtulabileceğini söylüyor. Gerçekten de araştırmalar, insanların çoğunun bağışa karşı olmadığını, yalnızca kayıt yaptırmayı ihmal ettiğini gösteriyor. Ayrıca aileler, sevdiklerini kaybettikleri o zor anda karar vermek zorunda kalmıyor.\n\nÖte yandan karşı görüşün de güçlü gerekçeleri var. Bence en önemlisi, insanın kendi bedeni üzerindeki kararın devlete değil, kişinin kendisine ait olması gerektiği. Üstelik sistemden haberi olmayan, örneğin okuma yazma bilmeyen ya da yaşlı insanlar istemedikleri bir duruma düşebilir. Bu da sağlık kurumlarına duyulan güveni sarsabilir.\n\nBen bu iki görüş arasında bir denge kurulabileceğini düşünüyorum. Otomatik sistem uygulanabilir, ama ancak herkesin kolayca «hayır» diyebileceği bir kayıt düzeni kurulursa ve toplum uzun bir süre boyunca açıkça bilgilendirilirse. Ailenin görüşüne de mutlaka saygı gösterilmeli. Sonuç olarak amaç insanları zorlamak değil, bağışı kolaylaştırmak olmalı." }
        ]
      }
    ]
  }
};
