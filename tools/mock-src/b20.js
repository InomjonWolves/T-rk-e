// 20. Bilet — «Bilim, yolculuk ve medya» (2026-12-09). Our own ticket on the frame of b1–b4; its ideas come from the deneme book's
// tenth test (Socrates' three filters, radio ads, a park map, coffee timing, crash diets, Kopi Luwak, an Antarctic voyage, tour
// ads, cybernetics, Turkish TV series abroad, e-scooter rules, compulsory attendance), every text, dialogue and question is
// rewritten and made harder. Replaced: Nasreddin Hoca (b19 has it → the Turkish bath) and the conquest of Istanbul (a siege —
// military → the Silk Road). tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b20", tr: "20. Bilet", uz: "20-bilet · Fan, sayohat va media",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Akşam yemeğinde çok yedim.", "Mercimek çorbası yapalım mı?", "Mutfak çok küçük ve dağınık."], 1,
            "Savol: «Bu akşam ne pişirelim?» (bugun kechqurun nima pishiramiz?) — B: yasmiq shoʻrva qilaylikmi?", { audio: ask("Ayşe", "f", "Bu akşam ne pişirelim?") }),
          Q(Q1, ["On yaşında, futbola yeni başladı.", "Kardeşim şu an evde değil.", "Ben ondan çok daha uzunum."], 0,
            "Savol: «Kardeşin kaç yaşında?» (ukang necha yoshda?) — A: oʻn yoshda, futbolga endi qatnay boshladi.", { audio: ask("Can", "m", "Kardeşin kaç yaşında?") }),
          Q(Q1, ["Ders saat dokuzda başlıyor.", "Yarın mutlaka geleceğim.", "Ateşim vardı, doktora gittim."], 2,
            "Savol: «Dün neden derse gelmedin?» (kecha nega darsga kelmading?) — C: isitmam bor edi, shifokorga bordim.", { audio: ask("Oya", "f", "Dün neden derse gelmedin?") }),
          Q(Q1, ["Kahve makinesi bozuldu dün.", "Evet, sade olsun lütfen.", "Dün iki fincan kahve içtim."], 1,
            "Savol: «Kahve içer misin?» (qahva ichasanmi?) — B: ha, shakarsiz boʻlsin, iltimos.", { audio: ask("Cem", "m", "Kahve içer misin?") }),
          Q(Q1, ["Tatil iki hafta sürdü.", "Kapadokya’ya, balona bindik.", "Gelecek yıl yine gideceğiz."], 1,
            "Savol: «Tatilde nereye gittiniz?» (taʼtilda qayerga bordingiz?) — B: Kapadokyaga, havo sharida uchdik.", { audio: ask("Ece", "f", "Tatilde nereye gittiniz?") }),
          Q(Q1, ["Salon evimize çok yakın.", "Spor sağlık için önemli.", "Salı ve perşembe akşamları."], 2,
            "Savol: «Spor salonuna hangi günler gidiyorsun?» (sport zaliga qaysi kunlari borasan?) — C: seshanba va payshanba kechqurunlari.", { audio: ask("Tolga", "m", "Spor salonuna hangi günler gidiyorsun?") }),
          Q(Q1, ["Güneş saat altıda batıyor.", "Şapkamı evde unutmuşum dün.", "Evet, biraz gölgede duralım."], 2,
            "Savol: «Güneş çok yakıyor, değil mi?» (quyosh juda kuydiryapti, toʻgʻrimi?) — C: ha, biroz soyada turaylik.", { audio: ask("Gül", "f", "Güneş çok yakıyor, değil mi?") }),
          Q(Q1, ["Film çok uzun sürdü bence.", "Evet, iki kez, çok beğendim.", "Sinema bileti pahalı olmuş."], 1,
            "Savol: «Bu filmi daha önce izledin mi?» (bu filmni oldin koʻrganmisan?) — B: ha, ikki marta, juda yoqdi.", { audio: ask("Kaan", "m", "Bu filmi daha önce izledin mi?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B2", o: DY,
        d: "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Spiker: "f" }, [
          L("Spiker", "Antik Yunan’da yaşayan filozof Sokrates’in, bilgiye duyduğu saygıyla tanındığı anlatılır. Bir gün bir tanıdığı nefes nefese yanına gelir: «Az önce senin bir arkadaşın hakkında ne duydum, biliyor musun?»"),
          L("Spiker", "Sokrates onu nazikçe durdurur: «Bana bir şey anlatmadan önce, söyleyeceklerini küçük bir testten geçirelim. Ben buna üçlü süzgeç diyorum.»"),
          L("Spiker", "«Birinci süzgeç doğruluktur. Anlatacağın şeyin kesinlikle doğru olduğundan emin misin?» Adam omuz silker: «Hayır, sadece birinden duydum.»"),
          L("Spiker", "«Peki, ikinci süzgeç iyiliktir. Arkadaşım hakkında söyleyeceğin şey iyi bir şey mi?» «Hayır, tam tersine, kötü bir şey.»"),
          L("Spiker", "«Son süzgeç yararlılıktır. Bu bilgi benim işime yarayacak mı?» Adam biraz düşünür: «Pek sayılmaz.»"),
          L("Spiker", "Sokrates gülümser: «Madem doğru olduğundan emin değilsin, iyi bir şey değil ve bana bir yararı da yok, neden anlatmak istiyorsun?» Bu hikâye bugün de dedikodunun ve doğrulanmamış haberlerin yayılmasına karşı sık sık hatırlatılır.")
        ]),
        qs: [
          S("Sokrates, adamın anlattıklarını hemen dinlemeye başlamıştır.", 1, "Yanlış: avval uni toʻxtatib, «uch elak» sinovini taklif qiladi."),
          S("Sokrates’in birinci süzgeci, söylenecek şeyin doğru olup olmadığıdır.", 0, "Doğru: birinchi elak — haqiqat."),
          S("Adam, anlatmak istediği bilgiyi başka birinden duymuştur.", 0, "Doğru: «sadece birinden duydum»."),
          S("Adamın anlatmak istediği şey, arkadaş hakkında iyi bir haberdir.", 1, "Yanlış: «tam tersine, kötü bir şey»."),
          S("Sokrates’e göre bir bilgi yararlıysa, doğru olmasa bile anlatılabilir.", 1, "Yanlış: uchala elakdan ham oʻtishi kerak."),
          S("Bu hikâye, doğrulanmamış haberlerin yayılmasına karşı bir uyarı olarak anlatılır.", 0, "Doğru: gʻiybat va tekshirilmagan xabarlarga qarshi.")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Har bir notiqqa (reklama) mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
        o: ["Çevrim içi müzik eğitimi", "Girişimcilik eğitimi programı", "Kamp ve doğa ekipmanları", "Kişisel beslenme uygulaması", "Çocuklara kodlama öğreten robot", "İngilizce hikâye kitabı seti"],
        audio: A({ Leyla: "f", Burak: "m", Selma: "f", Emre: "m" }, [
          L("Leyla", "Çocuğunuz ekran başında saatler geçiriyor ama yalnızca oyun mu oynuyor? Minik robotumuz, kartlarla verilen komutlara göre hareket ediyor; çocuklar oynarken farkında olmadan algoritma mantığını ve problem çözmeyi öğreniyor. Altı yaş ve üzeri için."),
          L("Burak", "Hafta sonu şehirden kaçmak mı istiyorsunuz? Üç dakikada kurulan çadırlarımız, eksi on dereceye dayanıklı uyku tulumlarımız ve hafif ocaklarımızla doğada evinizdeki kadar rahat olun. Bu ay tüm ürünlerde yüzde yirmi indirim!"),
          L("Selma", "Yıllardır gitar çalmayı hayal ediyor ama kursa gidecek zamanı bulamıyor musunuz? Uzman eğitmenlerimizle canlı derslerinizi evinizden, istediğiniz saatte yapın. İlk ders ücretsiz; tek ihtiyacınız bir enstrüman ve internet bağlantısı."),
          L("Emre", "Her yeni yıl diyete başlayıp şubatta mı bırakıyorsunuz? Uygulamamız yaşınıza, boyunuza ve günlük hareketinize göre size özel bir plan hazırlıyor, öğünlerinizi fotoğraftan tanıyıp kalorileri hesaplıyor. Diyetisyenlerimiz de her hafta ilerlemenizi kontrol ediyor.")
        ]),
        qs: [
          S("1. konuşmacı (Leyla)", 4, "Bolalarga dasturlashni oʻrgatadigan robot: E. F emas — bolalar tilga olingan, lekin bu kitob emas."),
          S("2. konuşmacı (Burak)", 2, "Lager va tabiat jihozlari: C."),
          S("3. konuşmacı (Selma)", 0, "Onlayn musiqa darslari: A."),
          S("4. konuşmacı (Emre)", 3, "Shaxsiy ovqatlanish ilovasi: D. Ortiqcha: B va F.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
        map: {
          w: 370, h: 200,
          roads: [{ t: "Gül Yolu", x: 14, y: 40, w: 326, h: 14 }, { t: "Göl Yolu", x: 178, y: 54, w: 14, h: 96, v: true, ty: 100 }],
          gate: { t: "Giriş", x: 334, y: 39, w: 34, h: 16 },
          marks: [{ t: "Gölet", x: 185, y: 170, r: 16 }],
          boxes: [
            { l: "A", x: 222, y: 64, w: 70, h: 40 }, { l: "B", x: 222, y: 118, w: 70, h: 40 },
            { l: "C", x: 92, y: 64, w: 70, h: 40 }, { l: "D", x: 92, y: 118, w: 70, h: 40 },
            { l: "E", x: 250, y: 6, w: 76, h: 26 }, { l: "F", x: 50, y: 6, w: 76, h: 26 },
            { l: "G", x: 14, y: 64, w: 62, h: 104 }, { l: "H", x: 306, y: 118, w: 58, h: 64 }
          ],
          img: { src: "img/mock/b20-kroki.jpg", w: 1000, h: 562, alt: "Kroki: botanik park — doğuda Giriş, batıya uzanan Gül Yolu, güneye inen Göl Yolu ve sonunda Gölet; A–H harfli bahçeler ve yapılar" }
        },
        audio: A({ Tolga: "m" }, [
          L("Tolga", "Botanik Park’a hoş geldiniz! Parkın doğu kapısından girdik; şimdi Gül Yolu boyunca batıya doğru yürüyeceğiz."),
          L("Tolga", "Girişin hemen sağında, yolun kuzeyinde ziyaretçi merkezi var; parkın haritasını oradan alabilirsiniz. Biraz ilerleyince sol tarafta, Göl Yolu’na varmadan hemen önce çiçek bahçesini göreceksiniz."),
          L("Tolga", "Şimdi sola, Göl Yolu’na dönüp güneye, göletin olduğu yere doğru inelim. Bu yolda sağınızda kalan ilk alan sera, ikinci alan ise dinlenme alanı; banklar ve gölgelikler orada."),
          L("Tolga", "Dinlenme alanının tam karşısında, yolun solunda çocuk oyun parkı var. Göletin doğusunda, parkın güneydoğu köşesindeki küçük binada ise kafe bulunuyor."),
          L("Tolga", "Tekrar Gül Yolu’na dönüp batıya devam edin. Yolun en sonunda, solunuzda uzanan büyük yeşil alan ağaçlık alan; sessizce yürüyüş yapmak isteyenler için harika bir yer."),
          L("Tolga", "Ağaçlık alana varmadan önce yolun sağında, yani kuzeyinde kalan bahçe ise kelebek bahçesi. Keyifli gezmeler!")
        ]),
        qs: [
          S("Çiçek bahçesi", 0, "Gʻarbga yurganda chapdagi (janubdagi), Göl Yolu’dan oldingi joy: A."),
          S("Dinlenme alanı", 3, "Göl Yolu’da janubga yurganda oʻngdagi (gʻarbdagi) ikkinchi joy: D. C — birinchisi, issiqxona."),
          S("Çocuk oyun parkı", 1, "Dam olish joyining roʻparasi, yoʻlning chap (sharq) tomoni: B."),
          S("Ağaçlık alan", 6, "Gül Yolu oxirida chapdagi (janubdagi) katta yashil maydon: G."),
          S("Kafe", 7, "Hovuzning sharqida, janubi-sharqiy burchakda: H. Ortiqcha: C, E, F.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Mehmet Bey’e göre kahveyi uyanır uyanmaz içmenin sakıncası nedir?",
            ["Uykuyu derinleştirip daha fazla yorgunluk yaratması", "Vücudun doğal uyanma düzenine karışabilmesi", "Sabahları kahvenin tadının acı gelmesi"], 1,
            "«Vücudun bu doğal uyanma düzenine karışabilir»: B.",
            { h: "1-suhbat · Qahva qachon ichiladi?", audio: A({ Sunucu: "f", "Mehmet Bey": "m" }, [
              L("Sunucu", "Mehmet Bey, birçoğumuz güne gözümüzü açar açmaz bir fincan kahveyle başlıyoruz. Bunun bir sakıncası var mı?"),
              L("Mehmet Bey", "Büyük bir zararı yok, ama en verimli zaman da değil. Vücudumuz, uyandıktan sonraki ilk saatte bizi zaten uyandıran kortizol hormonunu doğal olarak yükseltiyor. Bazı araştırmacılara göre bu sırada kahve içmek, vücudun bu doğal uyanma düzenine karışabilir ve kafeinin etkisini azaltabilir."),
              L("Sunucu", "Peki ideal zaman ne zaman?"),
              L("Mehmet Bey", "Uyandıktan yaklaşık bir, bir buçuk saat sonra. O saatlerde kortizol düşmeye başlıyor ve kahvenin canlandırıcı etkisi daha belirgin hissediliyor. Bir de şunu unutmayın: kafein vücutta saatlerce kalır; bu yüzden öğleden sonra üçten sonra içilen kahve uykunuzu bozabilir."),
              L("Sunucu", "Aç karnına içmeye ne dersiniz?"),
              L("Mehmet Bey", "Midesi hassas olanlara tavsiye etmem; kahveyi kahvaltıyla birlikte içmek daha doğru.")
            ]) }),
          Q("Mehmet Bey’e göre kahve içmek için en uygun zaman hangisidir?",
            ["Uyandıktan hemen sonra, aç karnına", "Öğleden sonra saat üçten sonra", "Uyandıktan bir, bir buçuk saat sonra"], 2,
            "«Uyandıktan yaklaşık bir, bir buçuk saat sonra»: C."),
          Q("Selma Hanım’a göre aşağıdakilerden hangisi sağlıklı bir kilo verme yöntemi değildir?",
            ["Bütün besin gruplarını dengeli tüketmek", "Yalnızca tek bir besine dayalı beslenmek", "Porsiyonları küçültüp düzenli hareket etmek"], 1,
            "Bir xil ovqatga asoslangan parhez (faqat karam shoʻrvasi) — sogʻlom emas: B.",
            { h: "2-suhbat · Shok parhezlar", audio: A({ Gül: "f", Selma: "f" }, [
              L("Gül", "Selma Hanım, yaz yaklaşırken herkes «on günde beş kilo» vaat eden diyetlerin peşine düşüyor. Bu diyetler işe yarıyor mu?"),
              L("Selma", "Tartıda evet, ama bu bir yanılsama. Yalnızca lahana çorbası ya da sadece kabak yemek gibi tek besine dayalı diyetlerde, ilk günlerde verilen kiloların çoğu yağ değil, su ve kas. Vücut aç kaldığını düşündüğünde metabolizmayı yavaşlatıyor."),
              L("Gül", "Yani en büyük sorun ne?"),
              L("Selma", "Kalıcı olmaması. Diyet biter bitmez kişi eski alışkanlıklarına dönüyor ve yavaşlamış metabolizma yüzünden verdiği kiloları, hatta fazlasını kısa sürede geri alıyor. Buna yo-yo etkisi diyoruz."),
              L("Gül", "Doğru yöntem ne olmalı?"),
              L("Selma", "Bütün besin gruplarını dengeli tüketmek, porsiyonları küçültmek ve haftada en az üç gün hareket etmek. Sıkıcı geliyor, biliyorum; ama ayda bir iki kilo vermek hem sağlıklı hem de kalıcı olanı.")
            ]) }),
          Q("Selma Hanım’a göre şok diyetlerin en büyük sorunu nedir?",
            ["Verilen kilonun kısa sürede geri alınması", "Vücutta kalıcı bir su kaybına yol açması", "Kas kütlesini hızla ve aşırı artırması"], 0,
            "«Kalıcı olmaması… kısa sürede geri alıyor»: A."),
          Q("Aşağıdakilerden hangisi Kopi Luwak kahvesi hakkında söylenenlerle uyuşmaz?",
            ["Gerçek Kopi Luwak piyasada kolayca bulunabilir.", "Çekirdekler sindirim sırasında fermantasyona uğrar.", "Bazı hayvanlar üretim için kafeslerde tutulur."], 0,
            "Haqiqiy, yovvoyi hayvondan olingan Kopi Luwak juda kam uchraydi — A notoʻgʻri.",
            { h: "3-suhbat · Kopi Luwak", audio: A({ Sunucu: "f", Can: "m" }, [
              L("Sunucu", "Can Bey, dünyanın en pahalı kahvelerinden biri olan Kopi Luwak’ı anlatır mısınız?"),
              L("Can", "Bu kahve, Endonezya’da yaşayan, misk kedisine benzeyen küçük bir hayvanla ilgili. Hayvan olgun kahve meyvelerini yiyor, ama çekirdekleri sindiremiyor. Çekirdekler sindirim sisteminden geçerken bir tür fermantasyona uğruyor; bu da kahvenin acılığını azaltıp ona farklı bir tat kazandırıyor. Sonra çekirdekler toplanıp iyice temizleniyor ve kavruluyor."),
              L("Sunucu", "Pahalı olmasının nedeni bu mu?"),
              L("Can", "Hem bu özel süreç hem de üretimin çok az olması. Ama asıl sorun şu: talep artınca bazı üreticiler hayvanları doğadan toplayıp dar kafeslerde tutmaya ve onları yalnızca kahve meyvesiyle beslemeye başladı. Bu hem hayvanlar için büyük bir eziyet hem de kahvenin kalitesini düşürüyor."),
              L("Sunucu", "Market raflarında gördüğümüz Kopi Luwak paketleri gerçek mi?"),
              L("Can", "Çoğu değil. Yabani hayvanlardan elde edilen gerçek Kopi Luwak son derece nadir; piyasadaki ürünlerin büyük kısmı ya taklit ya da kafes üretimi. Ben kahveseverlere, bu kahvenin peşine düşmek yerine adil ticaretle üretilmiş iyi bir kahve seçmelerini öneriyorum.")
            ]) }),
          Q("Can Bey kahveseverlere ne öneriyor?",
            ["Kopi Luwak’ı yalnızca güvenilir marketlerden almalarını", "Adil ticaretle üretilmiş iyi bir kahve seçmelerini", "Kahve çekirdeklerini evde kendilerinin kavurmasını"], 1,
            "«Adil ticaretle üretilmiş iyi bir kahve seçmelerini öneriyorum»: B.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ Burak: "m" }, [
          L("Burak", "Antarktika’ya giden gemiye bindiğimde, beyaz ve sessiz bir boşluk göreceğimi sanıyordum. Yanılmışım. İlk sabah güverteye çıktığımda, bir rengin bu kadar çok tonu olabileceğine inanamadım: buzun içinde maviler, yeşiller, hatta morlar vardı."),
          L("Burak", "Birçok kişi, oraya kadar gidip neden her gün karaya çıkmadığımızı soruyor. Cevap basit: hava ve buz koşulları birkaç saat içinde değişebiliyor; ayrıca kıtayı korumak için konulan kurallar, aynı anda karada bulunabilecek ziyaretçi sayısını sınırlıyor. Bazı günler kaptan, rüzgâr yüzünden botları hiç indirmedi."),
          L("Burak", "Gökyüzü de ayrı bir dünyaydı. Bulutlar her saat şekil değiştiriyordu; ben de okulda öğrenip unuttuğum bulut adlarını yeniden öğrenmeye karar verdim. Gördüğüm şeyi doğru kelimelerle anlatamamak beni rahatsız ediyordu."),
          L("Burak", "Rehberimiz, bir buzdağının yalnızca yaklaşık onda birinin suyun üstünde göründüğünü anlattı. Bu yüzden kaptan, küçük görünen bir buz kütlesine bile asla fazla yaklaşmıyordu; asıl tehlike, görmediğimiz kısımdaydı."),
          L("Burak", "İlk günlerde soğuğa aldırmadan saatlerce güvertede kalıp fotoğraf çektim. Sonra bir sabah, güneşin ufukta neredeyse hiç batmadan yeniden yükselişini izlerken makineyi bıraktım. Hem büyük bir hayranlık hem de kendimi çok küçük hissetme duygusu… Bazı anlar fotoğrafa sığmıyor."),
          L("Burak", "Dönüş yolunda şunu düşündüm: bu kadar kırılgan bir dünyayı görmek bir ayrıcalık, ama her yıl daha fazla gemi geldikçe bu sessizlik de tehlikeye giriyor. Belki de gösterebileceğimiz en büyük saygı, ziyaretçi sayısını sınırlamak ve oraya iz bırakmadan gitmek.")
        ]),
        qs: [
          Q("Konuşmacıya göre yolcular neden her gün karaya çıkamıyordu?",
            ["Karaya çıkmak için ayrıca ücret ödendiği için", "Koşullar ve kurallar karaya çıkmayı sınırladığı için", "Yolcuların çoğu soğuktan hastalandığı için"], 1,
            "Havo va muz sharoiti hamda qirgʻoqdagi odamlar sonini cheklovchi qoidalar: B."),
          Q("Konuşmacı bulut adlarını neden yeniden öğrenmeye karar verdi?",
            ["Gördüklerini doğru kelimelerle anlatabilmek için", "Rehberin bunu zorunlu tutması nedeniyle", "Hava durumunu kendisi tahmin edebilmek için"], 0,
            "«Gördüğüm şeyi doğru kelimelerle anlatamamak beni rahatsız ediyordu»: A."),
          Q("«Buzdağının yalnızca onda biri görünür» bilgisi ne için veriliyor?",
            ["Buzdağlarının nasıl oluştuğunu açıklamak için", "Su altı araştırmalarını tanıtmak için", "Kaptanın buza neden yaklaşmadığını açıklamak için"], 2,
            "«Asıl tehlike, görmediğimiz kısımdaydı» — kapitan shuning uchun yaqinlashmagan: C."),
          Q("Konuşmacı güneşin yeniden yükselişini izlerken ne hissetti?",
            ["Hayal kırıklığı ve yorgunluk", "Hayranlık ve kendini küçük hissetme", "Korku ve eve dönme isteği"], 1,
            "«Hem büyük bir hayranlık hem de kendimi çok küçük hissetme»: B."),
          Q("Konuşmacı ilk günlerde nasıl davrandı?",
            ["Soğuğa aldırmadan saatlerce fotoğraf çekti", "Soğuk yüzünden kamarasından hiç çıkmadı", "Geminin sallanması yüzünden sürekli uyudu"], 0,
            "«Soğuğa aldırmadan saatlerce güvertede kalıp fotoğraf çektim»: A."),
          Q("Konuşmacı yolculuğun sonunda hangi sonuca varıyor?",
            ["Antarktika’ya herkesin mutlaka gitmesi gerektiğine", "Ziyaretçi sayısının sınırlanması gerektiğine", "Gemilerin daha büyük yapılması gerektiğine"], 1,
            "«Ziyaretçi sayısını sınırlamak ve oraya iz bırakmadan gitmek»: B.")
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
        title: "Buharın Ardındaki Gelenek: Türk Hamamı",
        text: "Türk hamamı, Roma ve Bizans dönemindeki yıkanma geleneklerinin İslam’daki temizlik anlayışıyla birleşmesinden doğmuş bir yapıdır. Osmanlı şehirlerinde cami, çarşı ve medreseyle birlikte bir mahallenin olmazsa olmaz yapıları arasında (1) ___.\n\nKlasik bir hamam üç bölümden oluşur: soyunulan serin bölüm, vücudun sıcağa alıştığı ılık bölüm ve ortasında büyük bir mermer göbek taşı bulunan sıcak bölüm. Sıcak bölümün kubbesindeki küçük cam pencerelerden içeriye loş ve huzur veren bir ışık (2) ___.\n\nHamam yalnızca yıkanılan bir yer değildi. Özellikle kadınlar için haftalık hamam günleri, komşularla buluşup sohbet etmenin ve haberleşmenin en önemli (3) ___ biriydi.\n\nEvlenmeden önceki gelin hamamı, doğumdan sonraki lohusa hamamı gibi gelenekler, hamamın hayatın önemli dönüm noktalarına da (4) ___ gösteriyor.\n\nEvlere banyolar girdikçe hamamlara gidenlerin sayısı (5) ___ ve pek çok tarihi hamam kapandı. Son yıllarda ise restore edilen hamamlar hem turistlerin hem de bu geleneği yeniden keşfeden gençlerin ilgisini çekiyor.\n\nUzmanlara göre hamamın sıcağı kasları gevşetir ve kan dolaşımını hızlandırır; ancak kalp ve tansiyon sorunu olanların sıcak bölümde uzun süre kalmaması (6) ___.",
        o: ["fırsatlarından", "azaldı", "süzülür", "önerilir", "yer alırdı", "eşlik ettiğini", "arttı", "engellediğini"],
        qs: [
          S("1. boşluk", 4, "«Yapılar arasında yer alırdı» — binolar qatorida turardi."),
          S("2. boşluk", 2, "«Pencerelerden içeriye ışık süzülür» — yorugʻlik sizib kiradi."),
          S("3. boşluk", 0, "«En önemli fırsatlarından biriydi» — eng muhim imkoniyatlardan biri edi."),
          S("4. boşluk", 5, "«Dönüm noktalarına da eşlik ettiğini gösteriyor» — hamroh boʻlganini. «Engellediğini» maʼnoga zid."),
          S("5. boşluk", 1, "«Gidenlerin sayısı azaldı ve… kapandı» — kamaydi. «Arttı» keyingi qism bilan zid."),
          S("6. boşluk", 3, "«Uzun süre kalmaması önerilir» — tavsiya etiladi. Ortiqcha: «arttı», «engellediğini».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
        o: [
          "Doğada uzun yürüyüşler yapmayı ve patika keşfetmeyi seviyorum.",
          "Bir günde gidip dönebileceğim bir arkeoloji gezisi arıyorum.",
          "Bel ağrılarım için termal sularda dinlenmek istiyorum.",
          "Ege’nin yöresel lezzetlerini üreticisinden tatmak istiyorum.",
          "Tarihi yapıların hikâyesini bir uzmandan dinlemek istiyorum.",
          "Taş evler arasında gezip yöresel bir müzik gecesine katılmak isterim.",
          "Sisli yaylalarda ahşap evlerde kalmak istiyorum.",
          "Tekneyle koylara gidip şnorkelle yüzmek istiyorum.",
          "Kuşları fotoğraflamak için sabah erkenden doğada olmak istiyorum.",
          "Adaları bisikletle dolaşmak istiyorum."
        ],
        qs: [
          S("İstanbul’dan sabah erkenden yola çıkıp akşam dönülen bu programda, Trakya’da binlerce yıllık yerleşim katmanlarının ortaya çıktığı bir kazı alanını ve küçük bir müzeyi rehber eşliğinde geziyoruz.", 1, "Bir kunlik arxeologik sayohat: B."),
          S("Üç gün boyunca sisin arasından görünen yeşil tepeler, ahşap yayla evleri ve köy kahvaltıları sizi bekliyor. Konaklama, yöresel ahşap pansiyonlarda.", 6, "Tumanli yaylovlar, yogʻoch uylar: G. A emas — piyoda sayr haqida gap yoʻq."),
          S("Mardin’in taş evleri ve dar sokaklarında geçen üç günlük bu turun son akşamında, yöresel sanatçıların katıldığı bir müzik ve halk oyunları gecesi düzenleniyor.", 5, "Tosh uylar va mahalliy musiqa kechasi: F."),
          S("Kıyı köylerindeki küçük işletmelere, zeytinyağı fabrikalarına ve peynir üreticilerine uğrayan bu turda, Ege’nin lezzetlerini bir gastronomi uzmanı eşliğinde yerinde tadıyorsunuz.", 3, "Egey taomlarini ishlab chiqaruvchidan tatib koʻrish: D."),
          S("Likya Yolu’nun deniz manzaralı patikalarında, deneyimli bir rehberle günde ortalama on beş kilometre yürüyoruz. Katılımcıların sağlam yürüyüş ayakkabısı getirmesi gerekiyor.", 0, "Uzoq piyoda sayr, soʻqmoqlar: A. H emas — dengiz faqat manzara."),
          S("Osmanlı dönemi konakları, köprüleri ve çeşmeleriyle ünlü Safranbolu’yu bir sanat tarihçisi eşliğinde geziyor, her yapının hikâyesini yerinde dinliyorsunuz.", 4, "Tarixiy binolarning hikoyasi mutaxassisdan: E."),
          S("Afyon ve Denizli’deki termal tesislerde geçen bu programda kaplıca, çamur banyosu ve masaj seansları var. Romatizma ve bel ağrısı şikâyeti olanlar için idealdir.", 2, "Termal suvlar, bel ogʻrigʻi: C."),
          S("Göcek koylarında günübirlik tekne turu: berrak sularda şnorkelle balıkları izleyin; maske ve palet tekneden ücretsiz veriliyor.", 7, "Qayiqda koʻrfazlar, shnorkel: H. Ortiqcha: I (qushlar) va J (velosiped).")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
        title: "İpek Yolu: Kıtaları Birleştiren Ağ",
        o: ["Bir Adın Doğuşu", "Kervansaraylar: Yol Üzerindeki Duraklar", "Yalnızca İpek Taşınmadı", "Fikirlerin ve İnançların Yolculuğu", "Semerkant ve Buhara’nın Altın Çağı", "Hastalıkların da Yayıldığı Yol", "Denizin Karayı Geçmesi", "Günümüzde Yeniden Canlanan Yollar"],
        qs: [
          S("«İpek Yolu» adı, aslında yolun kullanıldığı dönemde değil, çok daha sonra, on dokuzuncu yüzyılda bir Alman coğrafyacı tarafından ortaya atıldı. Oysa bu tek bir yol değil; Çin’den Akdeniz’e uzanan, çöllerden, dağ geçitlerinden ve vahalardan geçen bir yollar ağıydı.", 0,
            "Nomning tugʻilishi: A.", { h: "I. paragraf" }),
          S("Adı ipekten gelse de bu yollarda taşınan mallar çok daha çeşitliydi. Batıya doğru ipek, porselen ve çay giderken, doğuya cam eşyalar, değerli taşlar, yün ve atlar taşınıyordu. Baharatlar, pamuk ve şeker gibi ürünler de bu ağ sayesinde kıtalar arasında yayıldı.", 2,
            "Faqat ipak tashilmagan: C.", { h: "II. paragraf" }),
          S("Bir kervan günde ancak otuz kırk kilometre yol alabiliyordu. Bu yüzden yol boyunca, yaklaşık bir günlük mesafelerle kervansaraylar inşa edildi. Yüksek duvarlarla çevrili bu yapılarda tüccarlar geceyi güvenle geçirebiliyor, hayvanlarını dinlendirebiliyor ve yüklerini depolayabiliyordu.", 1,
            "Karvonsaroylar: B.", { h: "III. paragraf" }),
          S("Yolun kavşak noktalarında kurulan şehirler bu ticaretten büyük pay aldı. Semerkant ve Buhara, pazarları, medreseleri ve kütüphaneleriyle yüzyıllar boyunca hem ticaretin hem de bilimin merkezleri oldu; dünyanın dört bir yanından gelen tüccarlar ve âlimler bu şehirlerde buluştu.", 4,
            "Samarqand va Buxoroning oltin davri: E.", { h: "IV. paragraf" }),
          S("Ancak bu yollarda yalnızca mallar değil, fikirler de yolculuk etti. Kâğıt yapımı Çin’den İslam dünyasına, oradan da Avrupa’ya ulaştı. Dinler, diller, masallar, müzik aletleri ve matematik bilgisi kervanlarla birlikte bir uçtan öbür uca taşındı.", 3,
            "Gʻoyalar va eʼtiqodlar safari: D.", { h: "V. paragraf" }),
          S("On beşinci yüzyıldan itibaren gemi yapımındaki gelişmeler, Avrupalı tüccarların Asya’ya deniz yoluyla ulaşmasını sağladı. Gemiler bir seferde yüzlerce devenin taşıyabileceğinden çok daha fazla yük taşıyabiliyordu. Bu da kara yollarının önemini giderek azalttı ve kervansarayların birçoğu zamanla terk edildi.", 6,
            "Dengiz quruqlikni ortda qoldirdi: G. Ortiqcha: F va H.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "C1", o: DYV,
        d: "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
        title: "İnsan ile Makine Arasındaki Sınır",
        text: "Sibernetik, canlılarda ve makinelerde kontrol, iletişim ve geri bildirim süreçlerini inceleyen disiplinler arası bir bilim dalıdır. Kavram, Amerikalı matematikçi Norbert Wiener’in 1948’de yayımladığı kitapla geniş kitlelere ulaştı. Bugün mühendislikten biyolojiye, bilgisayar bilimlerinden psikolojiye kadar pek çok alanı etkileyen sibernetik, insan ile makine arasındaki sınırın giderek bulanıklaştığı bir geleceğin de habercisi.\n\nBu alanın en somut örneklerinden biri biyonik uzuvlardır. Geleneksel protezlerden farklı olarak bu cihazlar, kullanıcının kas ya da sinir sinyallerini algılayarak hareket eder; en gelişmiş modeller, sensörler aracılığıyla kullanıcıya basınç ve dokunma hissini de geri iletebiliyor. Uzmanlara göre bu geri bildirim, cihazı «yabancı bir alet» olmaktan çıkarıp bedenin bir parçası gibi hissettirdiği için kullanıcıların psikolojik uyumunu da önemli ölçüde artırıyor.\n\nBeyin-bilgisayar arayüzleri ise bir adım daha ileri gidiyor. Beynin elektriksel etkinliğini okuyan bu sistemler, felçli hastaların yalnızca düşünerek bir imleci hareket ettirmesini ya da ekrana harf yazmasını mümkün kılıyor. Başlangıçta yalnızca tıbbi amaçla geliştirilen bu teknoloji, bugün oyun ve sanal gerçeklik şirketlerinin de ilgisini çekiyor; bu da tıp için üretilen buluşların zamanla nasıl ticari ürünlere dönüşebildiğini gösteriyor.\n\nGiyilebilir dış iskeletler, yani vücudun dışına takılan motorlu destek sistemleri, özellikle lojistik ve inşaat gibi ağır işlerin yapıldığı sektörlerde yaygınlaşıyor. İşçilerin ağır yükleri daha az yorularak kaldırmasını sağlayan bu sistemlerin rehabilitasyon amaçlı modelleri ise felç geçirmiş hastaların yeniden yürümeyi öğrenmesine yardımcı oluyor.\n\nNe var ki bu gelişmeler ciddi soruları da beraberinde getiriyor. Beyinden okunan veriler kime aittir? Bir şirket, kullanıcının düşüncelerine dair bilgileri saklayabilir mi? Üstelik bu teknolojiler pahalı olduğu için yalnızca varlıklı kişilerin ve zengin ülkelerin erişebileceği bir ayrıcalığa dönüşme riski taşıyor. Zihinsel ya da fiziksel kapasitesi teknolojiyle artırılmış biriyle sıradan bir insanın aynı iş için yarışması adil olur mu?\n\nKimi düşünürler, insanın biyolojik sınırlarını teknolojiyle aşmasını kaçınılmaz ve olumlu bir gelişme olarak görüyor. Eleştirenler ise insan doğasına yapılan bu müdahalenin öngörülemeyen sonuçlar doğurabileceği konusunda uyarıyor. Görünen o ki asıl mesele teknolojinin ne kadar ilerleyeceği değil, bu ilerlemeyi hangi hukuki ve etik kurallarla yöneteceğimiz.",
        qs: [
          Q("Yazara göre biyonik uzuvlardaki dokunma geri bildirimi neden önemlidir?",
            ["Cihazın daha uzun süre şarj tutmasını sağladığı için", "Protezlerin üretim maliyetini düşürdüğü için", "Cihazın bedenin bir parçası gibi hissedilmesini sağladığı için", "Kullanıcının kas gücünü kalıcı olarak artırdığı için"], 2,
            "«Bedenin bir parçası gibi hissettirdiği için… psikolojik uyumunu artırıyor»: C."),
          Q("Beyin-bilgisayar arayüzlerinin oyun şirketlerinin ilgisini çekmesi neyi göstermektedir?",
            ["Tıbbi buluşların zamanla ticari ürünlere dönüşebildiğini", "Bu teknolojinin tıpta artık kullanılmadığını", "Oyun şirketlerinin tıbbi araştırmaları finanse ettiğini", "Felçli hastaların oyun oynamayı tercih ettiğini"], 0,
            "«Tıp için üretilen buluşların zamanla nasıl ticari ürünlere dönüşebildiğini»: A."),
          Q("Yazar, bu teknolojilerin yalnızca varlıklı kişilere ulaşmasını hangi açıdan sorun olarak görür?",
            ["Teknolojinin gelişmesini tamamen durduracağı için", "Bilimsel araştırmaların gizli kalmasına yol açacağı için", "Şirketlerin ürünlerini satamamasına neden olacağı için", "Toplumda yeni bir eşitsizlik ve adalet sorunu yaratacağı için"], 3,
            "Imtiyozga aylanish va «yarışma adil olur mu?» — tengsizlik: D."),
          Q("Yazara göre sibernetik tartışmasındaki asıl mesele nedir?",
            ["Teknolojinin ne kadar hızlı ilerleyeceği", "İlerlemenin hangi kurallarla yönetileceği", "İnsanların makinelerden korkup korkmadığı", "Biyonik uzuvların ne kadara satılacağı"], 1,
            "«Bu ilerlemeyi hangi hukuki ve etik kurallarla yöneteceğimiz»: B."),
          S("Norbert Wiener’in kitabı, yayımlandığı yıl en çok satan kitaplar arasına girmiştir.", 2, "Verilmemiş: savdo haqida maʼlumot yoʻq."),
          S("Biyonik uzuvlar, geleneksel protezler gibi yalnızca mekanik olarak çalışır.", 1, "Yanlış: mushak va asab signallarini sezadi."),
          S("Beyin-bilgisayar arayüzleri başlangıçta tıbbi amaçla geliştirilmiştir.", 0, "Doğru: «başlangıçta yalnızca tıbbi amaçla»."),
          S("Dış iskeletlerin bazı modelleri, felç geçirmiş hastaların rehabilitasyonunda kullanılmaktadır.", 0, "Doğru: yana yurishni oʻrganishga yordam beradi."),
          S("Yazara göre sibernetiğin etik sorunlarının tamamı çözülmüştür.", 1, "Yanlış: jiddiy savollar hali ochiq.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
        title: "Ekranlardan Dünyaya: Türk Dizileri",
        text: "A) Türk televizyon dizileri, 2000’li yılların başından bu yana olağanüstü bir dönüşüm geçirdi. Önceleri yalnızca yerli izleyiciye hitap eden bu yapımlar, önce Balkanlar’da, Orta Doğu’da ve Orta Asya’da, ardından Latin Amerika’dan Güneydoğu Asya’ya kadar uzak coğrafyalarda geniş kitlelere ulaştı. Bugün Türkiye, dizi ihracatında dünyanın önde gelen ülkeleri arasında gösteriliyor.\n\nB) Bu başarının arkasında birkaç etken var. Aşk, aile, sadakat, sınıf farkı, gelenek ile modernlik arasındaki çatışma gibi temalar hemen her kültürde bir karşılık buluyor. Uzun bölüm süreleri karakterlerin derinlemesine işlenmesine olanak tanıyor; İstanbul’un hem Doğulu hem Batılı havası ise izleyicilere tanıdık ama aynı zamanda egzotik bir dünya sunuyor.\n\nC) Diziler artık yalnızca bitmiş yapımlar olarak satılmıyor. Yapım şirketleri senaryo ve format haklarını da satıyor; aynı hikâye İspanya’da, Endonezya’da ya da Meksika’da yerel oyuncularla yeniden çekiliyor. Uluslararası dijital platformların Türkiye’de dizi üretmeye başlaması da sektöre duyulan güvenin bir göstergesi; bu platformlar için daha kısa sezonlu ve yüksek bütçeli yapımlar hazırlanıyor.\n\nD) Uzmanlar, dizilerin bir ülkenin imajını zorlamayla değil, beğeni ve ilgi uyandırarak etkileyen «yumuşak güç» araçlarından biri olduğunu belirtiyor. Dizileri izleyen pek çok kişi Türkçe öğrenmeye, Türk mutfağını denemeye ya da Türkiye’yi ziyaret etmeye karar veriyor; bazı ülkelerde dizilerin çekildiği mekânlar turistlerin uğrak yeri hâline geliyor.\n\nE) Ancak bu başarı eleştirilerden de muaf değil. Bazı izleyiciler ve uzmanlar, dizilerin fazla dramatik anlatımını, uzun ve tekrara düşen bölümlerini ve kimi zaman kalıplaşmış kadın-erkek rollerini eleştiriyor. Kimi ülkelerde ise bazı sahnelerin yerel değerlerle çeliştiği gerekçesiyle diziler kısaltılarak yayınlanıyor ya da yayından kaldırılıyor.",
        qs: [
          Q("B paragrafına göre İstanbul’un dizilerde sık kullanılmasının izleyiciye etkisi nedir?",
            ["İzleyicilerin dizilere olan ilgisini azaltması", "Tanıdık ama aynı zamanda egzotik bir dünya sunması", "Dizilerin yalnızca yerli izleyiciye hitap etmesi", "Çekim maliyetlerinin önemli ölçüde düşmesi"], 1,
            "«Tanıdık ama aynı zamanda egzotik bir dünya sunuyor»: B."),
          Q("C paragrafına göre dijital platformlar için hazırlanan diziler nasıl yapımlardır?",
            ["Daha uzun sezonlu ve düşük bütçeli", "Yalnızca yerli oyuncularla çekilen", "Daha kısa sezonlu ve yüksek bütçeli", "Yalnızca İspanya’da çekilen yeni çevrimler"], 2,
            "«Daha kısa sezonlu ve yüksek bütçeli yapımlar»: C."),
          Q("D paragrafında «yumuşak güç» kavramı hangi örnekle somutlaştırılmıştır?",
            ["İzleyicilerin Türkçe öğrenmeye ve Türkiye’yi gezmeye başlaması", "Dizilerin yalnızca devlet kanallarında yayınlanmaya başlaması", "Yapım şirketlerinin format haklarını yurt dışına satması", "Bazı sahnelerin yerel değerler nedeniyle kesilmesi"], 0,
            "Turkcha oʻrganish, oshxonani sinash, Turkiyaga sayohat: A."),
          S("Dizilerin bazı ülkelerde kısaltılarak yayınlanması ya da yayından kaldırılması", 4, "E xatbosh: tanqidlar va senzura."),
          S("Format haklarının satılması ve yerel uyarlamalar", 2, "C xatbosh: bir hikoya boshqa mamlakatda qayta suratga olinadi."),
          S("Dizilerin hangi coğrafyalara ve ne zamandan beri yayıldığı", 0, "A xatbosh: 2000-yillardan beri. Ortiqcha: B va D.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Büyükşehir Belediyesi Ulaşım Dairesinden bir e-posta aldınız:\n\n«Sayın Kent Sakinimiz,\n\nŞehrimizde hızla yaygınlaşan elektrikli scooterlar için yeni bir düzenleme hazırlıyoruz. Hız sınırları, scooterların park edileceği alanlar, yaya yoğunluğu yüksek bölgelerde otomatik yavaşlama, kask kullanımı, bisiklet yollarıyla bağlantı ve kurallara uymayanlara uygulanacak cezalar konusundaki görüşlerinizi öğrenmek istiyoruz.\n\nÖnerileriniz karar sürecimize ışık tutacaktır.\n\nUlaşım Dairesi Başkanlığı»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "Har kuni elektr samokatda yuradigan doʻstingiz Deniz’ga xat yozing: yangi qoidalar haqida nima his qilyapsiz va u nima qilishi kerak.",
        tr: "Her gün elektrikli scooter kullanan arkadaşınız Deniz’e kısa bir e-posta yazınız. Düzenlemeyle ilgili duygularınızı belirtiniz ve neler yapması gerektiğini açıklayınız.",
        m: "Selam Deniz, belediyenin scooter düzenlemesini duydun mu? Açıkçası buna çok sevindim, çünkü dün kaldırımda bir scooter neredeyse yaşlı bir teyzeye çarpıyordu. Sen her gün scooter kullanıyorsun; lütfen artık kask tak ve kaldırımda yavaş git. Senin için gerçekten endişeleniyorum. Yeni kurallar bence çok gerekli. Belediyeye sen de fikrini yazar mısın? Görüşürüz, dikkatli ol!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|deniz"], ["His-tuygʻu", "sevin|mutlu|endişe|kork|rahatla"], ["Taklif", "lütfen|tak|git|gerek|yapmalısın|bence"], ["Savol", "değil mi|sence|sen de|mı\\?|mi\\?|mısın\\?|misin\\?"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|dikkatli ol"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Ulaşım Dairesi Başkanlığiga rasmiy xat yozing: yangi qoidalar haqidagi fikringiz va nima qilish kerakligi (tezlik, toʻxtash joylari, dubulgʻa, jarimalar).",
        tr: "Ulaşım Dairesi Başkanlığına resmî bir e-posta yazınız. Düzenlemeyle ilgili duygularınızı belirtiniz; hız, park alanları, kask kullanımı ve cezalar konusunda neler yapılması gerektiğini açıklayınız.",
        m: "Sayın Ulaşım Dairesi Başkanlığı,\n\nElektrikli scooterlarla ilgili yeni bir düzenleme hazırlandığını memnuniyetle öğrendim. Scooterlar şehir içinde kısa mesafeler için pratik ve çevre dostu bir ulaşım aracı; ancak şu anda kaldırımlar, özellikle yaşlılar, çocuklar ve engelliler için tehlikeli hâle gelmiş durumda.\n\nÖncelikle kaldırımlarda scooter kullanımının tamamen yasaklanmasını ve yaya yoğunluğu yüksek bölgelerde hızın otomatik olarak saatte on kilometreye düşürülmesini öneriyorum. Bunun yanında scooterların yalnızca belirli park alanlarına bırakılabilmesi gerekir; gelişigüzel bırakılan scooterlar görme engelli vatandaşlarımız için ciddi bir engel oluşturuyor.\n\nAyrıca kask kullanımı en azından on sekiz yaşından küçükler için zorunlu olmalı ve bisiklet yolları scooterlarla ortak kullanılabilecek şekilde genişletilmelidir. Kurallara uymayanlara ise önce uyarı, tekrarında para cezası uygulanabilir. Yeni kurallar ilk aylarda bilgilendirme kampanyalarıyla da tanıtılmalıdır. Bu düzenleme hem sürücülerin hem de yayaların güvenliğini artıracaktır.\n\nİlginiz için teşekkür eder, çalışmalarınızda başarılar dilerim.\n\nSaygılarımla,\nEmre Kaya",
        need: [["Rasmiy murojaat", "sayın|değerli|başkanlığı"], ["Fikr", "memnun|sevin|ancak|tehlikeli|pratik"], ["Tezlik va toʻxtash joyi", "hız|park|kilometre|yavaş|bırak"], ["Xavfsizlik", "kask|yaya|kaldırım|engelli"], ["Jarimalar", "ceza|uyarı|kural|denetim"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar|başarılar dilerim"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Forumga post yozing: «Universitetlarda darsga majburiy qatnashish (yoʻqlama) oʻrganishni haqiqatan oshiradimi?» Fikringizni dalil va misollar bilan asoslang.",
        tr: "Dil öğrenenler için bir çevrim içi forumda tartışmaya katılıyorsunuz. Soru şu: “Üniversitelerde zorunlu devam (yoklama) uygulaması öğrenmeyi gerçekten artırır mı?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Yoklama mı, motivasyon mu?\n\nMerhaba arkadaşlar! Üniversitede üçüncü yılımdayım ve bu dönem iki farklı hocanın derslerini alıyorum: birinde yoklama zorunlu, diğerinde değil. Bu yüzden konu hakkında söyleyecek çok şeyim var.\n\nYoklamayı savunanlar, düzenli katılımın başarıyı artırdığını söylüyor ve bunda haklılar. Derse gelen öğrenci hocaya soru sorabiliyor, tartışmalara katılıyor ve konuları zamanında takip ediyor. Örneğin yoklamalı dersimde sınıf her hafta dolu ve sınav ortalamamız oldukça yüksek. Ayrıca sınıfta arkadaşlarla birlikte çalışmak, evde tek başına okumaktan çok daha verimli olabiliyor.\n\nÖte yandan bence zorunlu katılım, öğrenmeyi her zaman artırmıyor. Yoklama yüzünden derse gelen pek çok arkadaşım dersin yarısını telefonuna bakarak geçiriyor. Hoca konuyu anlatırken onların aklı başka yerde; yani fiziksel olarak orada olmak, öğrenmek anlamına gelmiyor. Ayrıca çalışmak zorunda olan öğrenciler için katı bir yoklama kuralı adil değil. Yoklamasız dersimiz ise o kadar ilgi çekici ki kimse onu kaçırmak istemiyor.\n\nSonuç olarak bana göre asıl sorun yoklama değil, dersin kalitesi. Üniversiteler öğrencileri zorlamak yerine derslerini daha etkileşimli hâle getirmeli; belki de yoklama yerine derse aktif katılımı ödüllendiren küçük puanlar verilebilir. Çünkü ilgi çekici bir ders, yoklamaya ihtiyaç duymaz. Sizin üniversitenizde durum nasıl? Yorumlarda paylaşırsanız sevinirim!",
        need: [["Mavzu", "yoklama|katılım|ders|üniversite|devam"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Dalil va misol", "örneğin|mesela|çünkü|ayrıca"], ["Ikkinchi tomon", "öte yandan|ancak|buna karşın|bununla birlikte|oysa"], ["Oʻquvchiga murojaat", "siz|sizce|yorum|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
        qs: [
          { q: "Tatillerinizi genellikle nerede geçirirsiniz?", kw: "tatil|deniz|köy|şehir|aile|dağ|otel|genellikle|bazen|yaz",
            m: "Tatillerimi genellikle ailemle birlikte büyükannemin köyünde geçiririm. Orada bahçede çalışıyor, temiz hava alıyor ve şehrin gürültüsünden uzaklaşıyoruz. Bazen de arkadaşlarımla deniz kenarına gidiyoruz." },
          { q: "Hangi tür dizileri ya da filmleri izlemeyi seversiniz?", kw: "dizi|film|komedi|dram|belgesel|tarih|izle|sev|akşam|hafta sonu",
            m: "Ben en çok belgeselleri ve tarihî dizileri izlemeyi severim. Özellikle doğa belgeselleri bana hem yeni bilgiler öğretiyor hem de beni dinlendiriyor. Komedi filmlerini de hafta sonları ailemle izliyorum." },
          { q: "Sabahları güne nasıl başlarsınız?", kw: "sabah|kahvaltı|çay|kahve|uyan|spor|duş|erken|alarm|genellikle",
            m: "Genellikle saat yedide uyanıyorum. Önce bir bardak su içiyor, sonra kısa bir yürüyüş yapıyorum. Ardından ailemle birlikte kahvaltı ediyoruz; kahvaltıda mutlaka çay ve peynir oluyor." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["cadirkamp", "otel"], lv: "B1",
        d: "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|kamp|çadır|doğa|göl|ateş|otel|havuz|aile|konfor|pahalı|birinci|ikinci|farklı|oysa",
            m: "Birinci resimde ormanın içinde, bir gölün kenarında çadır kurmuş bir grup genç görüyorum. Ateş yakmışlar, yemek pişiriyor ve sohbet ediyorlar. İkinci resimde ise lüks bir otelin havuz başında şezlonglarda dinlenen bir aile var. Birinci tatil doğayla iç içe ve ucuz ama biraz yorucu; ikincisi ise konforlu ama daha pahalı. Kamp yapanlar her şeyi kendileri hazırlıyor, otelde ise her şey hazır." },
          { q: "Siz hangi tatili tercih ederdiniz? Neden?", kw: "tercih|kamp|otel|doğa|huzur|konfor|çünkü|bence|yıldız|sessiz",
            m: "Ben kamp tatilini tercih ederdim, çünkü doğada olmak bana huzur veriyor. Gece yıldızların altında arkadaşlarla sohbet etmek, otel odasında televizyon izlemekten çok daha güzel bence." },
          { q: "Sizce tatil yaparken doğaya zarar vermemek için neler yapmalıyız?", kw: "çöp|ateş|plastik|hayvan|doğa|temiz|bence|yapmalıyız|geri dönüşüm|saygı",
            m: "Bence çöplerimizi mutlaka yanımızda geri getirmeliyiz. Ateşi yalnızca izin verilen yerlerde yakmalı, hayvanları rahatsız etmemeliyiz. Ayrıca tek kullanımlık plastik yerine kendi şişemizi taşımalıyız." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["robotkodlama"], lv: "B2",
        d: "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce çocuklar kodlamayı hangi yaşta öğrenmeye başlamalı?", "Siz okulda teknolojiyle ilgili neler öğrendiniz?", "Teknoloji eğitiminin çocuklara faydaları ve riskleri nelerdir?"],
            kw: "robot|kodlama|çocuk|öğretmen|sınıf|teknoloji|bilgisayar|yaş|problem|ekran|fayda|risk|okul",
            m: "Resimde bir sınıfta küçük robotlarla çalışan çocuklar ve onlara yardım eden bir öğretmen görüyorum. Çocuklar masanın üzerindeki robotlara kartlarla komut veriyor; hepsi çok meraklı ve heyecanlı görünüyor.\n\nBence çocuklar kodlamayı yedi sekiz yaşlarında, oyun yoluyla öğrenmeye başlayabilir. Bu yaşta amaç programcı yetiştirmek değil, adım adım düşünmeyi ve problem çözmeyi öğretmek olmalı. Kartlarla çalışan robotlar bunun için ideal, çünkü çocuklar ekrana bağımlı olmadan öğreniyor.\n\nAçıkçası ben okuldayken teknolojiyle ilgili çok az şey öğrendim. Bilgisayar dersinde yalnızca yazı yazmayı ve basit sunumlar hazırlamayı gördük. Kodlamayı ise üniversitede, kendi çabamla öğrenmeye başladım.\n\nTeknoloji eğitiminin faydası, çocukları geleceğin mesleklerine hazırlaması ve onlara yaratıcı düşünmeyi öğretmesi. Riskleri ise uzun süre ekran başında kalmak, hareketsizlik ve yüz yüze iletişimin azalması. Bu yüzden teknoloji dersleri, spor ve sanat gibi etkinliklerle dengelenmeli." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
        qs: [
          { q: "«Gençler üniversiteye başlamadan önce bir yıl ara vermeli mi?»",
            pro: ["Bu süre gençlerin ilgi alanlarını keşfetmesine yardımcı olur.", "Çalışarak ya da gezerek hayat deneyimi kazanırlar.", "Bilinçli bir bölüm seçimi yapmalarını sağlar."],
            con: ["Akranlarından geride kalabilirler.", "Ders çalışma alışkanlığını kaybedebilirler.", "Her ailenin bu yılı karşılayabilmesi mümkün değildir."],
            kw: "ara yıl|üniversite|genç|deneyim|bölüm|çalışmak|gezmek|geride|alışkanlık|maliyet|bence|öte yandan|ancak|sonuç olarak",
            m: "Liseden sonra üniversiteye başlamadan önce bir yıl ara vermek, bazı ülkelerde oldukça yaygın bir gelenek. Bunu savunanlara göre bu bir yıl, gençlerin kendilerini tanıması için büyük bir fırsat. On sekiz yaşındaki bir genç, çoğu zaman hangi mesleği gerçekten sevdiğini bilmiyor. Bir yıl boyunca çalışarak, gönüllü projelerde görev alarak ya da yeni yerler görerek ilgi alanlarını keşfedebilir ve üniversitede çok daha bilinçli bir bölüm seçimi yapabilir. Ayrıca para kazanmak ve kendi işini görmek, gençlere sorumluluk duygusu kazandırıyor.\n\nÖte yandan bu fikre karşı çıkanların da haklı olduğu noktalar var. Ara veren öğrenciler akranlarından bir yıl geride kalabiliyor ve bu bazen motivasyon kaybına yol açıyor. Uzun süre ders çalışmayan bir gencin yeniden düzenli çalışma alışkanlığı kazanması zor olabiliyor. Üstelik seyahat etmek ya da ücretsiz bir stajda çalışmak her ailenin karşılayabileceği bir şey değil; bu da ara yılı varlıklı ailelerin çocuklarına özgü bir ayrıcalığa dönüştürebiliyor.\n\nBence ara yıl herkes için zorunlu ya da yasak olmamalı, iyi planlanmış bir seçenek olmalı. Hangi bölümü okuyacağından emin olmayan bir genç için bu yıl çok değerli olabilir; ama yıl boyunca neler yapacağı önceden belirlenmeli. Sonuç olarak önemli olan bir yıl beklemek değil, o yılı nasıl değerlendirdiğimizdir." }
        ]
      }
    ]
  }
};
