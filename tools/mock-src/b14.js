// 14. Bilet — «Keşif, yaratıcılık ve adalet» (2026-12-09). Our own ticket on the frame of b1–b4; its ideas come from the deneme
// book's fourth test (Hezarfen's flight, a science park map, an interview about a career, creativity, AI in courts, inequality
// in education, road safety near schools, nature lessons), every text, dialogue and question is rewritten and made harder.
// tools/mock-build.js puts it into mock.js.
const { L, A, Q, S, DY, DYV, AE, AH } = require("./_h.js");
const ask = (who, g, text) => A({ [who]: g }, [L(who, text)]);
const Q1 = "Duyduğunuz soruya uygun cevap:";

module.exports = {
  id: "b14", tr: "14. Bilet", uz: "14-bilet · Kashfiyot va adolat",
  l: {
    min: 40,
    parts: [
      {
        t: "1-qism · Savol va javob", k: "mc", lv: "B1",
        d: "Savolni tinglang va mos javobni tanlang (A, B yoki C).",
        qs: [
          Q(Q1, ["Öğretmen ödevleri cuma günü topluyor.", "Henüz değil, son bölümü bu gece bitireceğim.", "Bu projeyi grupça hazırlamamız gerekiyordu."], 1,
            "Savol: «Proje ödevini teslim ettin mi?» (loyiha vazifasini topshirdingmi?) — B: hali yoʻq, oxirgi qismini bugun kechasi tugataman.", { audio: ask("Ayşe", "f", "Proje ödevini teslim ettin mi?") }),
          Q(Q1, ["Sınav salonu ikinci katta, sağdaki oda.", "Matematik sınavı geçen hafta çok zordu.", "Dokuzda, ama sekiz buçukta içeride olmalıyız."], 2,
            "Savol: «Sınav saat kaçta başlıyor?» (imtihon soat nechada boshlanadi?) — C: toʻqqizda, lekin sakkiz yarimda ichkarida boʻlishimiz kerak. A — qayerda, B — oʻtgan hafta.", { audio: ask("Can", "m", "Sınav saat kaçta başlıyor?") }),
          Q(Q1, ["Cumartesi işim var, pazar olur mu?", "Geçen hafta sonu ailemi ziyaret ettim.", "Sizin ev metro durağına çok yakın."], 0,
            "Savol: «Hafta sonu bize gelebilir misin?» (dam olish kuni bizga kela olasanmi?) — A: shanba ishim bor, yakshanba boʻladimi?", { audio: ask("Oya", "f", "Hafta sonu bize gelebilir misin?") }),
          Q(Q1, ["Planetaryumda yıldızları izlemek harika.", "Otobüs biletimi evde unutmuşum galiba.", "Durağın karşısından kalkan 42 numara."], 2,
            "Savol: «Planetaryuma hangi otobüs gidiyor?» (planetariyga qaysi avtobus boradi?) — C: bekatning roʻparasidan joʻnaydigan 42-raqam.", { audio: ask("Cem", "m", "Planetaryuma hangi otobüs gidiyor?") }),
          Q(Q1, ["Dün gece sabaha kadar ders çalıştım.", "Yorulunca biraz dinlenmen gerekir.", "Bence bu akşam erken yatmalısın."], 0,
            "Savol: «Neden bu kadar yorgun görünüyorsun?» (nega bunchalik charchagan koʻrinyapsan?) — A: kecha tonggacha dars qildim. B va C — maslahat, sabab emas.", { audio: ask("Ece", "f", "Neden bu kadar yorgun görünüyorsun?") }),
          Q(Q1, ["Yeni bir bilgisayar almayı düşünüyorum.", "Neredeyse beş yıl oldu, hâlâ iyi çalışıyor.", "Bilgisayarda en çok müzik dinliyorum."], 1,
            "Savol: «Bu bilgisayarı ne zamandır kullanıyorsun?» (bu kompyuterni qachondan beri ishlatyapsan?) — B: qariyb besh yil boʻldi.", { audio: ask("Tolga", "m", "Bu bilgisayarı ne zamandır kullanıyorsun?") }),
          Q(Q1, ["Çok sabırlı, her soruyu tek tek cevaplıyor.", "Öğretmenler odası birinci katın sonunda.", "Yeni dönemde dört ders birden alıyoruz."], 0,
            "Savol: «Yeni öğretmeniniz nasıl biri?» (yangi oʻqituvchingiz qanday odam?) — A: juda sabrli, har bir savolga birma-bir javob beradi.", { audio: ask("Gül", "f", "Yeni öğretmeniniz nasıl biri?") }),
          Q(Q1, ["Evet, geç kaldım; yolda bir simit alırım.", "Kahvaltıda genellikle peynir ve zeytin yerim.", "Bu kafenin kahvaltısı çok meşhurmuş."], 0,
            "Savol: «Kahvaltı yapmadan mı çıktın?» (nonushta qilmay chiqdingmi?) — A: ha, kechikdim; yoʻlda simit olaman.", { audio: ask("Kaan", "m", "Kahvaltı yapmadan mı çıktın?") })
        ]
      },
      {
        t: "2-qism · Doğru / Yanlış", k: "mc", lv: "B2", o: DY,
        d: "Tinglang: har bir gap toʻgʻrimi (Doğru) yoki notoʻgʻrimi (Yanlış)?",
        audio: A({ Spiker: "f" }, [
          L("Spiker", "On yedinci yüzyıl İstanbul’unda yaşamış Hezarfen Ahmet Çelebi, havacılık tarihinin hem en ilginç hem de en tartışmalı figürlerinden biridir. «Hezarfen» lakabı, «bin bilim bilen» anlamına gelir."),
          L("Spiker", "Onun hakkında bildiklerimizin neredeyse tamamı, ünlü gezgin Evliya Çelebi’nin Seyahatname’sine dayanır. Olayın başka hiçbir kaynakta izine rastlanmaması, tarihçileri temkinli olmaya yöneltiyor."),
          L("Spiker", "Anlatıya göre Hezarfen, uçmayı denemeden önce uzun süre kuşların kanat yapısını ve rüzgârın yönünü inceledi; yaptığı kanatları Okmeydanı’nda defalarca denedi."),
          L("Spiker", "Rüzgârın uygun olduğu bir gün Galata Kulesi’nden kendini boşluğa bıraktı ve Boğaz’ın üzerinden süzülerek Asya yakasında, Üsküdar’daki bir meydana indi. Bu, yaklaşık üç buçuk kilometrelik bir mesafedir."),
          L("Spiker", "Padişah ona bir kese altın verdi; ancak böylesine yetenekli bir adamın tehlikeli olabileceğini düşünerek onu Cezayir’e sürgüne gönderdi. Hezarfen’in hayatının geri kalanını orada geçirdiği anlatılır."),
          L("Spiker", "Bazı araştırmacılar, dönemin teknik imkânlarıyla böyle bir uçuşun mümkün olmadığını savunuyor; bazıları ise güçlü bir rüzgârın yardımıyla kısa bir süzülüşün yapılabileceğini düşünüyor. Gerçek ne olursa olsun, bu hikâye bir hayalin peşinden gitme cesaretinin simgesi olarak yaşamaya devam ediyor.")
        ]),
        qs: [
          S("Hezarfen’in uçuşuyla ilgili bilgiler birçok farklı tarih kaynağında yer almaktadır.", 1, "Yanlış: deyarli hammasi bitta manbaga — Evliyo Chalabiyning «Sayohatnoma»siga tayanadi."),
          S("Hezarfen, uçuş denemesinden önce kuşları ve rüzgârı gözlemlemiştir.", 0, "Doğru: qushlarning qanotini va shamol yoʻnalishini uzoq oʻrgangan."),
          S("Anlatıya göre Hezarfen, Boğaz’ı geçerek Asya yakasına inmiştir.", 0, "Doğru: Usküdardagi maydonga — Osiyo qirgʻogʻiga qoʻngan."),
          S("Padişah, Hezarfen’i ödüllendirdikten sonra onu sarayda yanında tutmuştur.", 1, "Yanlış: oltin bergan, lekin Jazoirga surgun qilgan."),
          S("Araştırmacıların tamamı, bu uçuşun teknik olarak imkânsız olduğunu düşünmektedir.", 1, "Yanlış: baʼzilari shamol yordamida qisqa uchish mumkin boʻlgan deb hisoblaydi."),
          S("Konuşmacıya göre hikâye, gerçekliği tartışılsa da önemini korumaktadır.", 0, "Doğru: «Gerçek ne olursa olsun… simgesi olarak yaşamaya devam ediyor».")
        ]
      },
      {
        t: "3-qism · Kim nima haqida?", k: "mc", lv: "B2",
        d: "Har bir notiqqa mos sarlavhani tanlang (A–F). Ikkitasi ortiqcha.",
        o: ["Bir hobinin zamanla mesleğe dönüşmesi", "Yaşlı bir komşudan öğrenilen beceri", "Doğada yürümenin zihne iyi gelmesi", "Çocuğa kitap okumanın kurduğu bağ", "Atıkları azaltan bir aile alışkanlığı", "Erken kalkmanın günü verimli kılması"],
        audio: A({ Selma: "f", Burak: "m", Leyla: "f", Emre: "m" }, [
          L("Selma", "Kızım iki yaşındayken, uyusun diye her akşam ona masal okumaya başladım. Şimdi yedi yaşında ve kendisi okuyabiliyor, ama hâlâ yatmadan önceki o yarım saati istiyor. Bazen kitabı bırakıp karakterler hakkında konuşuyoruz; okulda yaşadığı sıkıntıları da çoğu zaman bu sohbetlerin arasında anlatıyor. O yarım saat, ikimizin de günün en sevdiği anı oldu."),
          L("Burak", "Doktorum biraz kilo vermemi önerince hafta sonları dağ yürüyüşüne başladım. Sabah çok erken yola çıkıyoruz, ama zamanla fark ettim ki asıl kazancım kilo değil. Bütün hafta kafamda dönüp duran sorunlar, ormanda birkaç saat yürüdükten sonra küçülüyor. Pazartesi işe çok daha sakin ve berrak bir kafayla dönüyorum."),
          L("Leyla", "Birkaç yıl önce ailece bir karar aldık: bir eşyayı atmadan önce tamir edilip edilemeyeceğine bakıyoruz. Mutfak artıklarını balkondaki kutuda gübreye dönüştürüyor, alışverişe kendi bez çantalarımızla gidiyoruz. Eskiden her hafta üç torba çöp çıkarırdık; şimdi bir torba bile dolmuyor. En çok da çocuklarım bu işi sahiplendi."),
          L("Emre", "Dedemin eski fotoğraf makinesini bulduğumda on beş yaşındaydım. Önce sadece mahallemizi çekiyordum; sonra arkadaşlarım düğünlerini çekmemi istedi. Üniversitede mühendislik okudum, ama birkaç yıl önce işimi bırakıp kendi stüdyomu açtım. Artık bütün günüm, eskiden boş vakitlerimde yaptığım işle geçiyor.")
        ]),
        qs: [
          S("1. konuşmacı (Selma)", 3, "Har kechqurun qiziga kitob oʻqish ularni yaqinlashtirgan: D."),
          S("2. konuşmacı (Burak)", 2, "Togʻda yurish fikrini tinchlantiradi: C. F — u erta turadi, lekin gap bu haqda emas."),
          S("3. konuşmacı (Leyla)", 4, "Oila boʻlib chiqindini kamaytirish: E."),
          S("4. konuşmacı (Emre)", 0, "Sevimli mashgʻulot (fotografiya) kasbga aylangan: A. B — bobosining apparati, lekin undan hunar oʻrganmagan. Ortiqcha: B va F.")
        ]
      },
      {
        t: "4-qism · Kroki", k: "mc", lv: "B1", o: AH,
        d: "Tinglang va krokida har bir joyning harfini toping (A–H). Uchtasi ortiqcha.",
        map: {
          w: 370, h: 200,
          gate: { t: "Giriş", x: 0, y: 142, w: 22, h: 16 },
          paths: [[22, 150, 358, 150], [20, 50, 358, 50], [185, 50, 185, 150]],
          marks: [{ t: "Güneş Saati", x: 185, y: 100, r: 14 }],
          img: { src: "img/mock/b14-kroki.jpg", w: 1000, h: 562, alt: "Kroki: Keşif Parkı — batıda Giriş, iki paralel yol, ortada onları birleştiren yolda Güneş Saati; A–H harfli binalar" },
          boxes: [
            { l: "A", x: 50, y: 160, w: 90, h: 36 }, { l: "B", x: 230, y: 160, w: 90, h: 36 },
            { l: "C", x: 50, y: 62, w: 115, h: 76 }, { l: "D", x: 205, y: 62, w: 100, h: 76 },
            { l: "E", x: 30, y: 4, w: 80, h: 36 }, { l: "F", x: 140, y: 4, w: 90, h: 36 },
            { l: "G", x: 255, y: 4, w: 90, h: 36 }, { l: "H", x: 318, y: 62, w: 44, h: 76 }
          ]
        },
        audio: A({ Kaan: "m" }, [
          L("Kaan", "Keşif Parkı’na hoş geldiniz! Şu anda parkın batısındaki girişteyiz. Önümüzde iki uzun yol var; biz önce aşağıdaki yoldan doğuya doğru yürüyeceğiz."),
          L("Kaan", "Girişten içeri adımınızı atar atmaz sağınızda kalan alçak bina Bilim Müzesi. Çocuklar için deneylerin yapıldığı salonlar da orada."),
          L("Kaan", "Biraz daha ilerleyince, güneş saatine çıkan yola varmadan önce solunuzda büyük bir bina göreceksiniz: Robot Atölyesi. Ziyaretçiler orada kendi robotlarını tasarlayabiliyor."),
          L("Kaan", "Şimdi güneş saatinin yanından geçerek kuzeye, üstteki yola çıkıyoruz. Güneş saatinin doğusundaki bina yönetim binası; ziyaretçilere kapalı. Üst yola ulaştığınızda tam karşınızda duran bina Planetaryum."),
          L("Kaan", "Üst yolda doğuya doğru devam edin. Yolun sonuna yaklaşırken solunuzda kalan bina Gözlemevi; akşamları teleskopla gökyüzünü izleyebilirsiniz."),
          L("Kaan", "Son olarak, aşağıdaki yolun en sonunda, iki yolun arasında kalan küçük bina kafeterya. Turdan sonra orada dinlenebilirsiniz.")
        ]),
        qs: [
          S("Bilim Müzesi", 0, "Gʻarbdagi kirishdan sharqqa yurganda darhol oʻngdagi (janubdagi) bino: A."),
          S("Robot Atölyesi", 2, "Quyosh soatiga chiqadigan yoʻlgacha, chap (shimol) tomondagi katta bino: C."),
          S("Planetaryum", 5, "Yuqori yoʻlga chiqqanda roʻparadagi bino: F. D — boshqaruv binosi."),
          S("Gözlemevi", 6, "Yuqori yoʻlda sharqqa, oxiriga yaqin chap (shimol) tomonda: G."),
          S("Kafeterya", 7, "Pastki yoʻlning oxirida, ikki yoʻl orasidagi kichik bino: H. Ortiqcha: B, D, E.")
        ]
      },
      {
        t: "5-qism · Suhbatlar", k: "mc", lv: "B2",
        d: "Suhbatlarni tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        qs: [
          Q("Burak içerik türünü neden değiştirmiştir?",
            ["Komedi videoları artık hiç izlenmiyordu.", "Kalıcı ve öğretici bir şey üretmek istiyordu.", "Bir televizyon kanalından teklif almıştı."], 1,
            "«Bir hafta sonra kimsenin hatırlamadığı videolar… kalıcı bir şey bırakmak istedim»: B. A — videolari hali milyonlab koʻrilardi.",
            { h: "1-suhbat · Kulgidan ilmga", audio: A({ Sunucu: "f", Burak: "m" }, [
              L("Sunucu", "Burak, yıllarca komedi videoları çektin, her biri milyonlarca kez izlendi. Neden birden bilim kanalına geçtin?"),
              L("Burak", "İzlenme sayıları hâlâ çok yüksekti, yani sorun o değildi. Ama bir gün eski videolarıma baktım ve bir hafta sonra kimsenin hatırlamadığı şeyler ürettiğimi fark ettim. Yorumlarda da insanlar sürekli bir şeylerin nedenini soruyordu. Kalıcı bir şey bırakmak istedim."),
              L("Sunucu", "Geçiş kolay oldu mu?"),
              L("Burak", "Hiç olmadı. İlk aylarda izleyicilerimin yarısını kaybettim. Ama kalanlar çok sadık; videoların altında birbirleriyle tartışıyorlar, kaynak öneriyorlar."),
              L("Sunucu", "Peki geçimini nasıl sağlıyorsun?"),
              L("Burak", "Reklam gelirleri azaldı, ama artık kanalı asıl ayakta tutan şey izleyicilerin aylık üyelikleri. Bu da bana bağımsızlık veriyor; kimse bana ne anlatacağımı söylemiyor.")
            ]) }),
          Q("Burak’ın yeni kanalını ayakta tutan temel gelir kaynağı nedir?",
            ["Reklamlardan gelen yüksek kazanç", "İzleyicilerin aylık üyelikleri", "Bir üniversitenin düzenli desteği"], 1,
            "«Kanalı asıl ayakta tutan şey izleyicilerin aylık üyelikleri»: B. A — reklama daromadi kamaygan."),
          Q("Leyla Hanım’a göre dizinin ilk bölümlerindeki başarının asıl nedeni nedir?",
            ["Ekibin uyumu ve titiz hazırlığı", "Dizinin çok büyük bir bütçesi olması", "Jenerik müziğinin herkesçe sevilmesi"], 0,
            "«Senaristlerle oyuncular bir aile gibiydi… her sahneyi defalarca prova ettik»: A.",
            { h: "2-suhbat · Bir serialning siri", audio: A({ Sunucu: "f", Leyla: "f" }, [
              L("Sunucu", "Leyla Hanım, diziniz ilk elli bölümde rekor kırdı. Sizce bu başarının sırrı neydi?"),
              L("Leyla", "Bütçemiz aslında çok mütevazıydı. Bizi farklı kılan, ekibin uyumuydu. Senaristlerle oyuncular bir aile gibiydi; her sahneyi çekimden önce defalarca prova ettik. Seyirci bu samimiyeti hissetti."),
              L("Sunucu", "Sonra çok sevilen Cemil karakteri diziden ayrıldı. Seyircinin tepkisi nasıldı?"),
              L("Leyla", "İnanılmazdı. Yapım şirketine yüzlerce mektup geldi; insanlar bir yakınlarını kaybetmiş gibi hissettiklerini yazdılar. Açıkçası biz oyuncular da sette o boşluğu uzun süre hissettik."),
              L("Sunucu", "Yerine gelen karakter sevildi mi?"),
              L("Leyla", "Zamanla evet, ama hiçbir zaman Cemil’in yerini tutamadı.")
            ]) }),
          Q("Leyla Hanım, karakterin ayrılmasına seyircinin nasıl tepki verdiğini söylüyor?",
            ["Seyirci bu ayrılığı fark etmedi bile.", "Seyirci derin bir boşluk ve üzüntü yaşadı.", "Seyirci yeni karakteri hemen benimsedi."], 1,
            "«Bir yakınlarını kaybetmiş gibi hissettiklerini yazdılar»: B. C — yangi qahramon faqat vaqt oʻtib yoqqan."),
          Q("Kaan Bey geçmişte para işlerini nasıl yönetiyordu?",
            ["Bütün harcamalarını kendisi takip ediyordu.", "Hepsini menajerine bırakmış, kontrol etmiyordu.", "Düzenli olarak birikim yapıp yatırım ediyordu."], 1,
            "«Bütün parayı menajerim yönetiyordu, sözleşmeleri okumadan imzalıyordum»: B.",
            { h: "3-suhbat · Sahna ortida", audio: A({ Gül: "f", Kaan: "m" }, [
              L("Gül", "Kaan Bey, yirmi yıldır sahnedesiniz. Geriye dönüp baktığınızda en büyük hatanız neydi?"),
              L("Kaan", "Para işlerini hiç ciddiye almamak. Yıllarca bütün parayı menajerim yönetiyordu; ben sözleşmeleri okumadan imzalıyordum. Bir gün bankadan bir mektup geldi ve büyük bir borcum olduğunu öğrendim."),
              L("Gül", "Bu deneyim sizi nasıl değiştirdi?"),
              L("Kaan", "Artık kendimi yalnızca bir müzisyen değil, küçük bir şirketin yöneticisi olarak görüyorum. Her sözleşmeyi bir avukatla okuyorum, bir muhasebecim var. Ve konser sayısını azalttım, ama her konseri daha iyi hazırlıyorum."),
              L("Gül", "Genç müzisyenlere ne tavsiye edersiniz?"),
              L("Kaan", "Yeteneğiniz kadar emeğinizin karşılığını da koruyun. Sahne alkışla doyurur, ama faturaları ödemez.")
            ]) }),
          Q("Kaan Bey’in kariyerine bakışı nasıl değişmiştir?",
            ["Sahneyi tamamen bırakmaya karar vermiştir.", "Kendini işinin yöneticisi olarak görmektedir.", "Daha çok kazanmak için konser sayısını artırmıştır."], 1,
            "«Kendimi… küçük bir şirketin yöneticisi olarak görüyorum»: B. C — aksincha, konsertlar sonini kamaytirgan.")
        ]
      },
      {
        t: "6-qism · Maʼruza", k: "mc", lv: "C1",
        d: "Tinglang va toʻgʻri javobni tanlang (A, B yoki C).",
        audio: A({ "Selin Hanım": "f" }, [
          L("Selin Hanım", "Bugün beynin en gizemli yeteneklerinden birini konuşacağız: yaratıcılığı. Bu konuda en çok başvurulan isimlerden biri, yıllarını yazarların ve bilim insanlarının beynini incelemeye ayırmış sinir bilimci Nancy Andreasen’dir."),
          L("Selin Hanım", "Andreasen yaratıcılığı, birbiriyle ilgisiz görünen şeyler arasında yeni bağlantılar kurarak işe yarar ya da estetik bir ürün ortaya koyma becerisi olarak tanımlar. Bu tanımda iki unsur var: yenilik ve değer. Yalnızca farklı olmak yetmez; ortaya çıkan şeyin bir anlamı olmalıdır."),
          L("Selin Hanım", "Sık yapılan bir hata, yaratıcılığı zekâyla eş tutmaktır. Araştırmalar, belirli bir zekâ düzeyinin altında yaratıcılığın sınırlı kaldığını, ancak bu eşik aşıldıktan sonra zekâdaki artışın yaratıcılığı pek artırmadığını gösteriyor. Yani her zeki insan yaratıcı değildir; her yaratıcı insan da dâhi değildir."),
          L("Selin Hanım", "Andreasen’in incelediği yaratıcı kişilerde bazı ortak özellikler dikkat çekiyor: belirsizliğe katlanabiliyorlar, kolay pes etmiyorlar ve çevrelerindeki dünyaya karşı neredeyse çocuksu bir merak taşıyorlar."),
          L("Selin Hanım", "İlginç bir bulgu da şu: yeni fikirler çoğu zaman yoğun bir çalışma anında değil, zihnin serbestçe dolaştığı dinlenme anlarında ortaya çıkıyor. Duşta ya da yürüyüşte gelen o «buldum» anları tesadüf değil."),
          L("Selin Hanım", "Peki yaratıcılık geliştirilebilir mi? Andreasen’in önerisi, hiç bilmediğiniz bir alanı derinlemesine öğrenmek. Çünkü bu, beyni alışılmış düşünce yollarından çıkarıyor. Gözlemlerinizi düzenli olarak yazmak ve günün içinde düşünmeye zaman ayırmak da önerileri arasında."),
          L("Selin Hanım", "Son olarak sanat ve bilim. Sanatsal yaratıcılıkta duygular, bilimsel yaratıcılıkta ise bilişsel süreçler daha belirgin olabilir. Ama ikisinin temelinde aynı yetenek yatar: başkalarının göremediği bağlantıyı görmek.")
        ]),
        qs: [
          Q("Andreasen yaratıcılığı nasıl tanımlamaktadır?",
            ["Yüksek zekânın doğal ve kaçınılmaz bir sonucu", "Yeni bağlantılarla değerli bir ürün ortaya koymak", "Yalnızca sanatçılara özgü doğuştan bir yetenek"], 1,
            "«Yeni bağlantılar kurarak işe yarar ya da estetik bir ürün ortaya koyma becerisi»: B."),
          Q("Konuşmacıya göre zekâ ile yaratıcılık arasındaki ilişki nedir?",
            ["Zekâ arttıkça yaratıcılık da sınırsızca artar.", "Bir eşikten sonra zekâ artışı pek fark yaratmaz.", "Yaratıcı olan herkes aynı zamanda dâhidir."], 1,
            "«Eşik aşıldıktan sonra zekâdaki artışın yaratıcılığı pek artırmadığını»: B. C — bunga aniq «değildir» deyilgan."),
          Q("Konuşmacıya göre yaratıcı kişilerin ortak özelliklerinden biri hangisidir?",
            ["Kurallara sıkı sıkıya bağlı kalmaları", "Belirsizliğe katlanıp kolay pes etmemeleri", "Matematikte herkesten başarılı olmaları"], 1,
            "«Belirsizliğe katlanabiliyorlar, kolay pes etmiyorlar»: B."),
          Q("Konuşmacıya göre yeni fikirler çoğunlukla ne zaman ortaya çıkar?",
            ["Yoğun bir çalışmanın tam ortasında", "Başkalarıyla hararetle tartışırken", "Zihnin serbest kaldığı dinlenme anlarında"], 2,
            "«Zihnin serbestçe dolaştığı dinlenme anlarında»: C."),
          Q("Hiç bilinmeyen bir alanı öğrenmek neden önerilmektedir?",
            ["Beyni alışılmış düşünce yollarından çıkardığı için", "Uzmanlık alanını zamanla unutturduğu için", "İş hayatında daha çok para kazandırdığı için"], 0,
            "«Bu, beyni alışılmış düşünce yollarından çıkarıyor»: A."),
          Q("Konuşmacının sanat ve bilim hakkındaki görüşü nedir?",
            ["Bilimsel çalışmalarda yaratıcılığa yer yoktur.", "Vurgu farklı olsa da temeldeki yetenek aynıdır.", "Sanatçılar bilim insanlarından daha yaratıcıdır."], 1,
            "«İkisinin temelinde aynı yetenek yatar»: B.")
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
        title: "Kapadokya: Rüzgârın Yonttuğu Ülke",
        text: "Kapadokya’nın masalsı manzarası, milyonlarca yıl süren doğal bir sürecin eseridir. Bölgedeki Erciyes ve Hasan dağlarından püsküren volkanik küller, çevreyi metrelerce kalınlıkta bir tabakayla (1) ___. Bu küllerin zamanla sıkışıp sertleşmesiyle tüf adı verilen, kolay aşınan yumuşak bir kaya (2) ___.\n\nYüzyıllar boyunca rüzgâr ve yağmur bu yumuşak tüfü yavaş yavaş aşındırdı. Ancak bazı yerlerde üstte kalan sert kaya parçaları, alttaki tüfü yağmurdan bir şapka gibi (3) ___. Böylece bugün «peri bacası» dediğimiz, tepesinde şapka taşıyan ince uzun kaya sütunları ortaya çıktı.\n\nKolayca oyulabilen bu kaya, insanlara evlerini, depolarını, ibadethanelerini ve hatta yerin onlarca metre altına uzanan şehirlerini (4) ___ imkân tanıdı. Derinkuyu gibi yer altı şehirlerinde, havalandırma bacaları ve taş kapılarla binlerce kişinin uzun süre yaşayabildiği biliniyor.\n\nBölge, doğal ve kültürel değerleri nedeniyle 1985 yılında UNESCO Dünya Mirası Listesi’ne (5) ___. Bugün gün doğumunda gökyüzünü dolduran yüzlerce sıcak hava balonu, Kapadokya’nın en tanınan görüntülerinden biri. Ne var ki aşınma hiç durmadığı için peri bacaları da yavaş yavaş (6) ___; uzmanlar, artan ziyaretçi sayısının bu süreci hızlandırmaması için dikkatli olunması gerektiğini vurguluyor.",
        o: ["oluştu", "alındı", "incelmekte", "örttü", "yıkmasına", "korudu", "oymasına", "kalınlaşmakta"],
        qs: [
          S("1. boşluk", 3, "«Bir tabakayla örttü» — qatlam bilan qopladi (vositali kelishik «-la» bilan)."),
          S("2. boşluk", 0, "«Yumuşak bir kaya oluştu» — ega «kaya», oʻtimsiz feʼl kerak."),
          S("3. boşluk", 5, "«Tüfü yağmurdan … korudu» — «-dan korumak» birikmasi."),
          S("4. boşluk", 6, "«Şehirlerini oymasına imkân tanıdı» — oʻyib qurishga. «Yıkmasına» maʼnoga zid."),
          S("5. boşluk", 1, "«Listesi’ne alındı» — roʻyxatga kiritildi."),
          S("6. boşluk", 2, "«Aşınma durmadığı için … incelmekte» — ingichkalashmoqda. Ortiqcha: «yıkmasına», «kalınlaşmakta».")
        ]
      },
      {
        t: "2-qism · Eʼlonlar", k: "mc", lv: "B1",
        d: "Har bir eʼlonga (7–14) mos vaziyatni tanlang (A–J). Ikkitasi ortiqcha.",
        o: [
          "Öğrenci evim çok küçük; yemek pişirip ısıtabileceğim, az yer kaplayan tek bir cihaz istiyorum.",
          "Sabahları çok aceleyle çıkıyorum ama güne mutlaka taze bir kahveyle başlamak istiyorum.",
          "Evde sürekli tozdan alerjim tutuyor; havayı temizleyecek bir cihaz arıyorum.",
          "Yaşlı annem ilaçlarını unutuyor; ona saatini hatırlatacak basit bir cihaz arıyorum.",
          "Evden çalışıyorum ve görüntülü toplantılarda sesim karşı tarafa net gitmiyor.",
          "Uzun yolculuklarda telefonumun şarjı hep yolun yarısında bitiyor.",
          "Kedimin tüyleri halılarda birikiyor ama her gün süpürecek vaktim yok.",
          "Tatildeyken balkondaki çiçeklerimin kurumasından endişe ediyorum.",
          "Çocuğumun internette ne kadar vakit geçirdiğini takip etmek istiyorum.",
          "Evdeki eski kâğıt fotoğrafları dijital ortama aktarmak istiyorum."
        ],
        qs: [
          S("Siz işteyken evi kendi başına dolaşıyor, mobilyalara çarpmadan her köşeye ulaşıyor. Evcil hayvan tüyleri için özel fırçası var; çalışma saatini telefonunuzdan ayarlayabilirsiniz.", 6, "Oʻzi yuradigan changyutgich, hayvon juni uchun choʻtka: G."),
          S("Akşamdan suyu ve çekirdekleri koyun; sabah alarmınız çaldığında yeni öğütülüp demlenmiş bir fincan sizi beklesin.", 1, "Ertalabki tayyor yangi qahva: B."),
          S("Polen, toz ve hayvan tüyü kaynaklı parçacıkları üç aşamalı filtresiyle yakalıyor; gece modunda neredeyse hiç ses çıkarmıyor.", 2, "Havoni tozalovchi qurilma: C. G emas — gap gilam emas, havo haqida."),
          S("Toprağın nemini ölçen algılayıcısı sayesinde bitkilere yalnızca gerektiğinde su veriyor; haftalarca evden uzak kalsanız bile saksılarınız susuz kalmıyor.", 7, "Avtomatik sugʻorish: H."),
          S("Çevredeki gürültüyü süzen çift mikrofonu sayesinde karşı taraf yalnızca sizin sesinizi duyuyor; bütün gün takılsa bile kulakları yormayan hafif tasarım.", 4, "Mikrofonli quloqchin — onlayn yigʻilishlar: E."),
          S("Izgara, fırın ve mikrodalga işlevlerini tek bir küçük gövdede birleştiriyor; dar mutfaklar ve yurt odaları için ideal.", 0, "Kichik uy uchun bir nechta vazifali pech: A."),
          S("Cebinize sığan bu küçük cihaz bir telefonu dört kez tamamen doldurabiliyor; kapasitesi uçakta taşınmasına izin verilen sınırın içinde.", 5, "Powerbank — yoʻlda zaryad: F."),
          S("Belirlediğiniz saatlerde sesli ve ışıklı uyarı veriyor; doz alınmazsa yakınınızın telefonuna mesaj gönderiyor. Büyük düğmeleri sayesinde kullanımı çok kolay.", 3, "Dori vaqtini eslatuvchi quti: D. Ortiqcha: I (bola interneti) va J (rasmlarni raqamlashtirish).")
        ]
      },
      {
        t: "3-qism · Sarlavhalar", k: "mc", lv: "B2",
        d: "Har bir xatboshiga (I–VI) mos sarlavhani tanlang (A–H). Ikkitasi ortiqcha.",
        title: "İnsanın Gökyüzü Serüveni",
        o: ["Havacılığın İklim Üzerindeki Yükü", "Rüzgârla Süzülmeyi Öğrenmek", "Okyanusları Aşan İlk Yolculuklar", "Kuşları Taklit Etmenin Sınırları", "Gökyüzünün Herkese Açılması", "Motorlu Uçuşun İlk Saniyeleri", "Uzaya Uzanan Merak", "Sıcak Havayla Gelen İlk Başarı"],
        qs: [
          S("İnsanlar binlerce yıl boyunca kuşlara bakarak uçmanın sırrını kanat çırpmakta aradı. Leonardo da Vinci bile, insan kollarıyla çırpılan kanatlı makineler çizdi. Ancak sonradan anlaşıldı ki insan kasları, vücut ağırlığına oranla bir kuşun kaslarından çok daha zayıftır; kanat çırparak havada kalmak insan için neredeyse imkânsızdır.", 3,
            "Qushlarga taqlid qilish chegarasi — inson mushaklari kuchsiz: D.", { h: "I. paragraf" }),
          S("İlk gerçek başarı, kanatlardan değil, ısıtılan havadan geldi. 1783’te Fransa’da Montgolfier kardeşlerin yaptığı balon, önce bir koyun, bir ördek ve bir horozu taşıdı. Hayvanlar sağ salim yere inince, birkaç ay sonra iki insan da balonla şehrin üzerinde süzüldü.", 7,
            "Issiq havo shari — birinchi muvaffaqiyat: H. Qushlar tilga olingan, lekin mavzu shar.", { h: "II. paragraf" }),
          S("On dokuzuncu yüzyılın sonunda Alman mühendis Otto Lilienthal, kendi yaptığı kanatlarla tepelerden atlayarak iki binden fazla süzülüş gerçekleştirdi. Her denemeden sonra rüzgârın kanatlara etkisini not ediyordu. Bir kaza sonucu hayatını kaybetse de, bıraktığı ölçümler kendisinden sonrakilere yol gösterdi.", 1,
            "Shamol bilan sirpanib uchishni oʻrganish: B.", { h: "III. paragraf" }),
          S("1903 yılının aralık ayında Wright kardeşlerin motorlu uçağı yerden havalandı. İlk uçuş yalnızca on iki saniye sürdü ve otuz yedi metre mesafe kat edildi. Bu, bugün bir uçağın kanat açıklığından bile kısadır; ama insanlık ilk kez kendi gücüyle hareket eden bir araçla havada kalmayı başarmıştı.", 5,
            "Motorli uchishning ilk soniyalari: F.", { h: "IV. paragraf" }),
          S("Uzun yıllar boyunca uçak yolculuğu yalnızca zenginlerin karşılayabildiği bir lükstü. Yirminci yüzyılın son çeyreğinde düşük maliyetli hava yolu şirketlerinin ortaya çıkışı bu tabloyu değiştirdi. Bugün milyonlarca öğrenci, işçi ve emekli, bir zamanlar okyanusun ötesinde hayal ettikleri şehirlere birkaç saatte ulaşabiliyor.", 4,
            "Arzon chiptalar — osmon hammaga ochildi: E. C emas — okean faqat tilga olingan.", { h: "V. paragraf" }),
          S("Ne var ki bu kolaylığın bir bedeli var. Havacılık, dünyadaki karbon salımlarının küçük ama hızla büyüyen bir bölümünden sorumlu; üstelik yüksek irtifada bıraktığı izler ısınmayı ayrıca artırabiliyor. Mühendisler sürdürülebilir yakıtlar ve elektrikli uçaklar üzerinde çalışıyor, ancak uzun mesafeli uçuşlar için henüz kolay bir çözüm yok.", 0,
            "Aviatsiyaning iqlimga yuki: A. Ortiqcha: C va G.", { h: "VI. paragraf" })
        ]
      },
      {
        t: "4-qism · Matn", k: "mc", lv: "C1", o: DYV,
        d: "21–24: toʻgʻri javobni tanlang. 25–29: Doğru (matnga mos), Yanlış (zid) yoki Verilmemiş (aytilmagan).",
        title: "Terazinin Öbür Kefesinde Algoritmalar",
        text: "Pek çok ülkede mahkemeler, yıllarca süren davalar ve binlerce sayfalık dosyalar altında eziliyor. Bu yük, son yıllarda yapay zekânın yargı sistemlerine girmesinin önünü açtı. Bugün bazı mahkemelerde algoritmalar belgeleri tarıyor, benzer eski davaları buluyor ve hatta sanıklar hakkında risk değerlendirmeleri yapıyor.\n\nBu sistemler, büyük veri yığınlarından insan gözünün kaçırabileceği örüntüleri çıkarabiliyor. Örneğin ABD’nin bazı eyaletlerinde, bir sanığın yeniden suç işleme ihtimali algoritmalarla puanlanıyor ve yargıçlar kefalet ya da ceza kararı verirken bu puanları dikkate alabiliyor.\n\nYapay zekânın savunucuları en çok hız ve tutarlılık üzerinde duruyor. Dosyaların saniyeler içinde incelenmesi, dava yığılmalarını azaltabilir; benzer davalarda benzer kararlar verilmesi ise adaletin öngörülebilirliğini artırabilir. Bazı araştırmalar, insan yargıçların kararlarının yorgunluk ve açlık gibi etkenlerden bile etkilenebildiğini ileri sürüyor; örneğin öğle arasından hemen önce verilen kararların daha sert olduğu iddia edilmiş, ancak bu bulgular da sonradan tartışma konusu olmuştur.\n\nAsıl sorun ise algoritmaların tarafsızlığıdır. Yapay zekâ geçmişteki kararlardan öğrenir; geçmişteki kararlar adaletsizlik içeriyorsa, sistem bu adaletsizliği yalnızca tekrarlamakla kalmaz, ona bilimsel bir görünüm de kazandırır. ABD’de yaygın olarak kullanılan COMPAS adlı sistem, 2016’da yayımlanan bir araştırmada belirli gruplardan sanıkları gerçekte olduğundan daha riskli göstermekle eleştirildi. Bu tartışma, «algoritmik ön yargı» kavramını herkesin gündemine taşıdı.\n\nİkinci büyük sorun şeffaflıktır. Pek çok sistemin bir kararı neden verdiği, onu geliştirenler tarafından bile tam olarak açıklanamıyor; uzmanlar bu duruma «kara kutu» sorunu diyor. Üstelik bazı yazılımların kodu ticari sır olarak korunduğu için mahkemeler bile onu inceleyemeyebiliyor. Oysa adil yargılanma hakkı, kişinin hakkındaki kararın gerekçesini bilmesini ve ona itiraz edebilmesini gerektirir.\n\nBu nedenle hukukçuların çoğu, yapay zekânın yalnızca yardımcı bir araç olarak kalması ve son kararın mutlaka bir insan tarafından verilmesi gerektiğini savunuyor. Avrupa Birliği de yargıda kullanılan yapay zekâ sistemlerini «yüksek riskli» olarak sınıflandırarak bu sistemlere sıkı denetim ve şeffaflık şartları getirdi. Çin ise rutin davaların bir bölümünü çevrim içi yürüten «akıllı mahkemeler» kurdu; eleştirmenler bu modelin yargı bağımsızlığını zayıflatabileceğinden endişe ediyor.\n\nSonuç olarak yapay zekâ, yargının yükünü hafifletme potansiyeli taşıyor. Ancak bir sanığın hayatını etkileyen bir kararda vicdan, bağlam ve insanî değerlendirme, hiçbir istatistikle tam olarak ölçülemez. Teknoloji adaletin hizmetinde kaldığı sürece bir kazanç olabilir; adaletin yerine geçmeye başladığı an ise bir tehdide dönüşür.",
        qs: [
          Q("Metne göre yapay zekâ mahkemelerde hangi amaçla kullanılmamaktadır?",
            ["Benzer eski davaları bulup karşılaştırmak", "Binlerce sayfalık belgeyi hızla taramak", "Sanıkların ifadelerini kendi başına almak", "Yeniden suç işleme ihtimalini puanlamak"], 2,
            "Matnda guvohlik olish haqida soʻz yoʻq: C. Qolgan uchtasi sanab oʻtilgan."),
          Q("İnsan yargıçların kararlarıyla ilgili araştırmalar hakkında metinde ne söylenmektedir?",
            ["Yargıçların kararları hiçbir dış etkenden etkilenmez.", "Yorgunluk bile kararı etkileyebilir; bulgular tartışmalıdır.", "İnsan yargıçlar algoritmalardan her zaman daha tutarlıdır.", "Öğle yemeğinden sonra verilen kararlar belirgin biçimde daha serttir."], 1,
            "«Yorgunluk ve açlık gibi etkenlerden bile… bu bulgular da tartışma konusu»: B. D — matnda «öğle arasından hemen önce»."),
          Q("Metinde «kara kutu» sorunu ile anlatılmak istenen nedir?",
            ["Mahkeme kayıtlarının kamuoyundan gizlenmesi", "Bir kararın neden verildiğinin açıklanamaması", "Algoritmaların çok pahalı donanım gerektirmesi", "Yargıçların yeni teknolojilere güvenmemesi"], 1,
            "«Bir kararı neden verdiği… tam olarak açıklanamıyor»: B."),
          Q("Yazara göre yapay zekânın yargıdaki en uygun rolü nedir?",
            ["Bütün davalarda son kararı tek başına vermek", "Yalnızca küçük davalarda yargıcın yerini almak", "Son kararı insana bırakan bir yardımcı olmak", "Yalnızca gelecekteki suç oranlarını tahmin etmek"], 2,
            "«Adaletin hizmetinde kaldığı sürece»; son qaror inson qoʻlida: C."),
          S("ABD’nin bazı eyaletlerinde yargıçlar, algoritmaların verdiği risk puanlarını dikkate alabilmektedir.", 0, "Doğru: «yargıçlar… bu puanları dikkate alabiliyor»."),
          S("COMPAS sistemi, eleştirilerin ardından bütün eyaletlerde yasaklanmıştır.", 2, "Verilmemiş: tanqid qilingan, lekin taqiqlangani haqida maʼlumot yoʻq."),
          S("Bazı yazılımların kodunu mahkemelerin bile inceleyememesi mümkündür.", 0, "Doğru: kod tijorat siri sifatida himoyalangan."),
          S("Avrupa Birliği, yargıda yapay zekâ kullanımını tamamen yasaklamıştır.", 1, "Yanlış: taqiqlamagan, «yüksek riskli» deb qatʼiy nazorat qoʻygan."),
          S("Yazara göre yapay zekâ, geçmiş kararlardaki adaletsizlikleri kendiliğinden düzeltir.", 1, "Yanlış: aksincha, ularni takrorlaydi va «ilmiy» koʻrinish beradi.")
        ]
      },
      {
        t: "5-qism · Matn va xatboshilar", k: "mc", lv: "C1", o: AE,
        d: "30–32: toʻgʻri javobni tanlang. 33–35: gap qaysi xatboshida (A–E)? Ikkitasi ortiqcha.",
        title: "Fırsat Eşitliği: Okul Kapısından Önce Başlayan Yarış",
        text: "A) Eğitim, uzun zamandır toplumsal hareketliliğin en güçlü aracı olarak görülür: yoksul bir ailede doğan bir çocuğun okul sayesinde hayatını değiştirebileceğine inanılır. Ne var ki araştırmalar, öğrencilerin başarısını öngörmede ailenin sosyoekonomik durumunun hâlâ en belirleyici etkenlerden biri olduğunu gösteriyor. Üstelik farklar çocuklar okula başlamadan önce ortaya çıkıyor; bazı çalışmalar, okul öncesi dönemde bile kelime dağarcığında belirgin uçurumlar bulunduğunu ortaya koyuyor. Erken yaşta oluşan bu dezavantajlar sonraki yıllarda katlanarak büyüyor; bu nedenle müdahale ne kadar geç kalırsa, maliyeti de o kadar artıyor.\n\nB) Ailenin geliri, eğitimin neredeyse her aşamasına sızar. Özel ders, evde sessiz bir çalışma odası, kitaplar ve kurslar, varlıklı ailelerin çocukları için olağan imkânlardır. Düşük gelirli ailelerde ise çocuk okuldan sonra çalışmak zorunda kalabiliyor; ebeveynler de çoğu zaman ödevlerde yardımcı olacak zamana ya da bilgiye sahip olmuyor. Düşük başarı daha az iyi işe, daha az iyi iş de bir sonraki kuşağın daha sınırlı imkânlarına yol açıyor. Bu kısır döngüyü kırmak için burslar, şartlı nakit yardımları ve ücretsiz eğitim malzemeleri gibi telafi edici araçlar öneriliyor.\n\nC) Küresel salgın döneminde okulların kapanması, daha önce pek fark edilmeyen bir eşitsizliği görünür kıldı. Bilgisayarı ya da güvenilir internet bağlantısı olmayan milyonlarca öğrenci, derslerden fiilen koptu ve telafisi yıllar sürecek bir öğrenme kaybı yaşadı. Salgın geçtikten sonra da dijital araçlar eğitimin kalıcı bir parçası olarak kaldı. Uzmanlar, cihaz ve bağlantı desteğinin genel vaatlerle değil, en dezavantajlı öğrencilere doğrudan ulaşan programlarla sağlanmaması durumunda, bu geçici görünen uçurumun kalıcı hâle gelebileceği uyarısında bulunuyor.\n\nD) Kırsal bölgelerdeki okullar ise farklı bir sorunla boğuşuyor: öğretmenlerin sürekliliği. Deneyimli öğretmenler genellikle büyük şehirleri tercih ediyor; uzak köylere atanan genç öğretmenlerin önemli bir bölümü ise ilk fırsatta tayin istiyor. Her yıl öğretmeni değişen bir sınıfta öğrencilerle güven ilişkisi kurmak zorlaşıyor. Bazı ülkeler bu bölgelerde görev yapan öğretmenlere ek ödeme, lojman ve kariyer avantajları sunarak öğretmenlerin daha uzun süre kalmasını sağlamaya çalışıyor.\n\nE) Fırsat eşitliğine yönelik harcamalar çoğu zaman bir tür yardım gibi görülür. Oysa ekonomistler, özellikle erken çocukluk eğitimine yapılan yatırımın, ilerleyen yıllarda daha yüksek gelir, daha az sağlık harcaması ve daha düşük suç oranı olarak topluma fazlasıyla geri döndüğünü hesaplıyor. Bu açıdan bakıldığında eşitsizlikle mücadele, bir iyilik değil, bir toplumun kendi geleceğine yaptığı en akılcı yatırımlardan biridir.",
        qs: [
          Q("A paragrafına göre erken yaşta ortaya çıkan dezavantajlarla ilgili hangisi doğrudur?",
            ["Okul yıllarında kendiliğinden kapanır.", "Zamanla büyür; geç müdahale daha pahalıdır.", "Yalnızca kırsal bölgelerde görülmektedir.", "Ailenin geliriyle hiçbir ilgisi bulunmamaktadır."], 1,
            "«Katlanarak büyüyor… müdahale ne kadar geç kalırsa, maliyeti de o kadar artıyor»: B."),
          Q("B paragrafında aile geliri ile eğitim arasındaki ilişki nasıl tanımlanmaktadır?",
            ["Kuşaktan kuşağa süren bir kısır döngü", "Tek yönlü ve basit bir neden-sonuç ilişkisi", "Yalnızca okul kalitesine bağlı bir ilişki", "Zamanla kendiliğinden kaybolan bir bağ"], 0,
            "«Bir sonraki kuşağın daha sınırlı imkânlarına… bu kısır döngü»: A."),
          Q("D paragrafına göre kırsal okulların temel sorunlarından biri nedir?",
            ["Ders kitaplarının fazla pahalı olması", "Öğrenci sayısının her yıl hızla artması", "Velilerin okula hiç ilgi göstermemesi", "Öğretmenlerin kısa sürede ayrılması"], 3,
            "«Genç öğretmenlerin önemli bir bölümü ise ilk fırsatta tayin istiyor»: D."),
          S("Bir kriz döneminde görünür hâle gelen eşitsizliğin kalıcılaşma tehlikesi", 2, "C xatbosh — pandemiya va raqamli tafovut."),
          S("Öğretmenleri uzak bölgelerde tutmak için sunulan teşvikler", 3, "D xatbosh — qoʻshimcha toʻlov, uy-joy, martaba."),
          S("Eşitsizlikle mücadelenin bir yardım değil, yatırım olarak görülmesi", 4, "E xatbosh. Ortiqcha: A va B.")
        ]
      }
    ]
  },
  w: {
    min: 60,
    ctx: "Belediye Ulaşım Hizmetleri Müdürlüğünden bir e-posta aldınız:\n\n«Sayın Velimiz,\n\nŞehrimizdeki okulların çevresinde yaşanan trafik kazalarını azaltmak amacıyla “Güvenli Okul Yolu” projesini başlatıyoruz. Bu kapsamda okul çevrelerinde hız sınırının düşürülmesini, yeni yaya geçitleri ve hız kesiciler yapılmasını, okul giriş ve çıkış saatlerinde gönüllü velilerin görev almasını planlıyoruz.\n\nÇocuğunuzun okul yolunda karşılaştığınız sorunları ve önerilerinizi bizimle paylaşmanızı rica ederiz.\n\nUlaşım Hizmetleri Müdürlüğü»",
    tasks: [
      {
        id: "1.1", t: "1.1-topshiriq · Doʻstga xat", min: 45, max: 60, lv: "A2", ctx: 1,
        d: "Farzandi siznikidek shu maktabda oʻqiydigan dugonangiz Elif’ga xat yozing: loyiha haqida nima his qilyapsiz va nima qilish kerak deb oʻylaysiz.",
        tr: "Çocuğu sizin çocuğunuzla aynı okula giden arkadaşınız Elif’e kısa bir e-posta yazınız. Projeyle ilgili duygularınızı ve sizce neler yapılması gerektiğini anlatınız.",
        m: "Sevgili Elif, belediyeden gelen e-postayı gördün mü? Okulun önündeki o tehlikeli caddeye sonunda yaya geçidi yapılacakmış, gerçekten çok sevindim! Her sabah çocuklar karşıya geçerken çok korkuyordum. Bence okul saatlerinde bir trafik görevlisi de olmalı. Ben sabahları gönüllü olmayı düşünüyorum, sen de katılmak ister misin? Görüşmek üzere!",
        need: [["Salomlashish", "merhaba|selam|sevgili|canım|elif"], ["His-tuygʻu", "sevin|mutlu|kork|endişe|üzül|harika|rahatla"], ["Taklif", "bence|olmalı|yapılmalı|gerek|isterim|keşke"], ["Savol", "değil mi|sence|sen de|ister misin|gördün mü"], ["Xayrlashish", "görüşürüz|görüşmek üzere|sevgiler|kendine iyi bak|hoşça kal"]]
      },
      {
        id: "1.2", t: "1.2-topshiriq · Rasmiy xat", min: 120, max: 150, lv: "B1", ctx: 1,
        d: "Ulaşım Hizmetleri Müdürlüğüga rasmiy xat yozing: loyiha haqidagi fikringiz, farzandingiz maktabi atrofidagi muammolar va ularning xavfsizlikka taʼsiri, takliflaringiz.",
        tr: "Belediye Ulaşım Hizmetleri Müdürlüğüne resmî bir e-posta yazınız. Projeyle ilgili görüşlerinizi belirtiniz; çocuğunuzun okulunun çevresinde hangi sorunlar olduğunu, bunların güvenliği nasıl etkilediğini ve önerilerinizi açıklayınız.",
        m: "Sayın Ulaşım Hizmetleri Müdürlüğü,\n\n“Güvenli Okul Yolu” projesini büyük bir memnuniyetle öğrendim. Kızım Atatürk İlkokulu’na gidiyor ve okulumuzun çevresindeki trafik, velilerin en büyük endişelerinden biri.\n\nOkulun önündeki cadde ana yola bağlandığı için araçlar burada çok hızlı geçiyor. Yaya geçidi yalnızca caddenin sonunda bulunduğu için öğrencilerin çoğu, okul kapısının tam önünden karşıya koşarak geçiyor. Ayrıca sabahları servis araçları ve velilerin arabaları kaldırımlara park ettiği için çocuklar yolda yürümek zorunda kalıyor. Geçen ay bir öğrencinin kıl payı kazadan kurtulması, bütün velileri ve öğretmenleri çok korkuttu.\n\nBu nedenle okul kapısının önüne ışıklı bir yaya geçidi ve hız kesiciler yapılmasını öneriyorum. Okul saatlerinde kaldırımlara park edilmesi de kesinlikle engellenmelidir. Ben de sabah saatlerinde gönüllü veli olarak görev almaya hazırım.\n\nİlginiz için teşekkür eder, çalışmalarınızda başarılar dilerim.\n\nSaygılarımla,\nMurat Erdem",
        need: [["Rasmiy murojaat", "sayın|değerli|müdürlüğü"], ["Fikr", "memnuniyet|sevin|olumlu|endişe|ancak|teşekkür"], ["Muammolar", "hızlı|geçit|kaldırım|park|servis|kaza|tehlike"], ["Takliflar", "öneriyorum|önerim|yapılmalı|engellenmeli|rica ediyorum|gerekir"], ["Rasmiy yakun", "saygılarımla|iyi çalışmalar|başarılar dilerim"]]
      },
      {
        id: "2", t: "2-topshiriq · Forumga post (blog)", min: 180, max: 200, lv: "B2",
        d: "Forumga post yozing: «Maktablarda tabiat taʼlimi majburiy boʻlishi kerakmi?» Fikringizni dalil va misollar bilan asoslang.",
        tr: "Eğitim üzerine bir çevrim içi forumda tartışmaya katılıyorsunuz. Şehirleşme arttıkça çocukların doğayla bağı zayıflıyor ve bazı eğitimciler okullarda doğa eğitiminin zorunlu ders olmasını savunuyor. Soru şu: “Okullarda doğa eğitimi zorunlu hâle getirilmeli mi?” Görüşlerinizi gerekçeler ve örneklerle birlikte post (blog yazısı) olarak yazınız.",
        m: "Ders zili ormanda çalsa\n\nMerhaba arkadaşlar! İki çocuk annesi ve bir öğretmen olarak bu tartışmaya katılmak istedim.\n\nBence okullarda doğa eğitimi zorunlu olmalı. Bugün şehirde büyüyen pek çok çocuk, bir domatesin nasıl yetiştiğini ya da bir ağacın adını bilmiyor. Öğrencilerim teneffüslerde bile telefonlarına bakıyor. Oysa geçen bahar okulumuzun bahçesinde küçük bir sebze bahçesi kurduğumuzda, derse en az ilgi gösteren öğrencilerin bile her sabah fidelerini sulamak için erkenden geldiğini gördüm. Araştırmalar da doğada vakit geçirmenin dikkati ve ruh sağlığını olumlu etkilediğini gösteriyor. Ayrıca doğayı tanımayan ve sevmeyen bir kuşağın, gelecekte onu korumasını bekleyemeyiz. Çevre sorunlarını çözecek olanlar, bugün bahçede toprakla oynayan bu çocuklar olacak.\n\nÖte yandan bu dersin nasıl verileceği de çok önemli. Haftada bir saat sınıfta oturup çevre kirliliği hakkında not tutmak, çocukları doğaya yaklaştırmaz; tam tersine sıkıcı bir zorunluluk hâline getirebilir. Bazı okulların bahçesi bile yok; öğretmenlerin de bu konuda eğitim alması gerekiyor. Bu nedenle belediyelerle iş birliği yapılarak çocuklar yakındaki parklara ve ormanlara götürülebilir.\n\nSonuç olarak doğa eğitimi zorunlu olmalı, ama bir sınav dersi olarak değil, açık havada yaşanarak öğrenilen bir deneyim olarak tasarlanmalı.\n\nSiz ne düşünüyorsunuz? Çocuklarınızın okulunda böyle bir uygulama var mı? Yorumlarda paylaşırsanız sevinirim!",
        need: [["Mavzu", "doğa|çevre|bahçe|okul|ders"], ["Oʻz fikringiz", "bence|bana göre|kanaatimce|düşünüyorum|inanıyorum"], ["Dalil va misol", "örneğin|mesela|çünkü|nedeniyle|bu yüzden|gördüm|araştırma"], ["Ikkinchi tomon", "öte yandan|buna karşın|ancak|bununla birlikte|diğer taraftan|oysa"], ["Oʻquvchiga murojaat", "siz ne düşünüyorsunuz|sizce|yorum|arkadaşlar"], ["Xulosa", "sonuç olarak|kısacası|özetle|sonuçta"]]
      }
    ]
  },
  s: {
    parts: [
      {
        t: "1.1-qism · Oʻzingiz haqingizda", prep: 5, talk: 30, lv: "B1",
        d: "Har bir savolga 30 soniya ichida, toʻliq gaplar bilan javob bering.",
        qs: [
          { q: "Çocukken en çok neyi merak ederdiniz?", kw: "çocuk|merak|soru|yıldız|hayvan|nasıl|neden|sorardım|ilgi|kitap",
            m: "Çocukken en çok gökyüzünü merak ederdim. Yıldızların neden yanıp söndüğünü, uçakların nasıl havada kalabildiğini babama sürekli sorardım. O da bana uzayla ilgili resimli kitaplar alırdı." },
          { q: "Boş zamanlarınızda elinizle bir şey yapmaktan hoşlanır mısınız?", kw: "boş zaman|el|resim|yemek|tamir|örgü|çiz|sev|hoşlan|genellikle",
            m: "Evet, boş zamanlarımda resim yapmaktan çok hoşlanıyorum. Özellikle hafta sonları sulu boya ile manzara çiziyorum. Bu, bütün haftanın yorgunluğunu unutmama yardım ediyor." },
          { q: "Yeni bir yere gitmeden önce o yer hakkında araştırma yapar mısınız?", kw: "araştır|internet|yorum|harita|gezi|yer|önce|plan|bazen|genellikle",
            m: "Genellikle evet. Gitmeden önce internette yorumları okuyorum ve görmek istediğim yerlerin bir listesini yapıyorum. Ama bazen plansız dolaşıp kendi keşiflerimi yapmayı da seviyorum." }
        ]
      },
      {
        t: "1.2-qism · Ikki rasm", prep: 5, talk: 30, pics: ["trenyolu", "havalimani"], lv: "B1",
        d: "Rasmlarni solishtiring: 1-savolga 45, qolganlariga 30 soniya.",
        qs: [
          { q: "Resimlerde ne görüyorsunuz? Karşılaştırın.", prep: 10, talk: 45, kw: "resim|tren|uçak|havalimanı|pencere|manzara|kalabalık|bekle|yolcu|hızlı|yavaş|rahat|birinci|ikinci|farklı",
            m: "Birinci resimde bir tren yolculuğu görüyorum. Yolcular rahatça oturmuş, pencereden yeşil tepelere bakıyor; biri kitap okuyor, biri çay içiyor. İkinci resimde ise kalabalık bir havalimanı var. İnsanlar bavullarıyla uzun bir kuyrukta bekliyor ve çoğu yorgun ve aceleci görünüyor. Birinci yolculuk yavaş ama huzurlu, ikincisi ise hızlı ama stresli görünüyor." },
          { q: "Siz nasıl yolculuk yapmayı tercih edersiniz? Neden?", kw: "tercih|tren|uçak|otobüs|araba|hızlı|rahat|ucuz|manzara|çünkü",
            m: "Kısa mesafelerde treni tercih ediyorum, çünkü hem rahat hem de manzarayı izleyebiliyorum. Ama başka bir ülkeye giderken zaman kazanmak için mecburen uçağa biniyorum." },
          { q: "Sizce hızlı yolculuk her zaman daha mı iyidir?", kw: "hız|zaman|yolculuk|keşif|deneyim|çevre|bence|çünkü|her zaman|bazen",
            m: "Bence her zaman değil. Hızlı yolculuk zaman kazandırıyor, ama yolda gördüğümüz yerleri ve tanıştığımız insanları kaçırıyoruz. Bazen yolculuğun kendisi, varılan yer kadar değerli olabilir." }
        ]
      },
      {
        t: "2-qism · Rasm va savollar", prep: 60, talk: 120, pics: ["teleskop"], lv: "B2",
        d: "1 daqiqa tayyorlaning, 2 daqiqa uchala savolga javob bering.",
        qs: [
          { q: "Resme bakın ve aşağıdaki soruları cevaplayın.", cues: ["Sizce çocuklarda bilime karşı merak nasıl uyandırılabilir?", "Çocukken sizi en çok heyecanlandıran keşif neydi?", "Okullar çocukların merakını destekliyor mu, yoksa söndürüyor mu?"],
            kw: "teleskop|gökyüzü|yıldız|çocuk|merak|bilim|deney|soru|öğretmen|okul|ezber|keşif|heyecan|destek",
            m: "Resimde gece açık havada bir grup çocuk ve bir öğretmen görüyorum. Çocuklardan biri teleskopla gökyüzüne bakıyor, diğerleri de heyecanla sırasını bekliyor. Öğretmen eliyle yıldızları gösteriyor ve bir şeyler anlatıyor.\n\nBence çocuklarda bilim merakı, en iyi kendi gözleriyle görerek ve elleriyle deneyerek uyanır. Kitaptan okumak yerine bir teleskopla Ay’a bakmak ya da basit bir deney yapmak, bir çocuğun aklında çok daha uzun süre kalır. Çocukların sorularına sabırla cevap vermek de çok önemli.\n\nBen çocukken bir yaz köyde ilk kez Samanyolu’nu görmüştüm. Şehirde hiç görmediğim binlerce yıldız beni o kadar etkilemişti ki, uzun süre astronot olmayı hayal ettim.\n\nMaalesef okulların bir kısmı merakı destekleyeceğine söndürüyor. Ezbere dayalı sınavlar yüzünden öğrenciler soru sormak yerine doğru cevabı ezberlemeye çalışıyor. Ama bilim merkezlerine geziler düzenleyen ve deney yaptıran öğretmenler de var. Bence okullar soru soran öğrenciyi ödüllendirmeli; çünkü bilimin başlangıcı doğru cevap değil, iyi bir sorudur." }
        ]
      },
      {
        t: "3-qism · Munozara", prep: 60, talk: 120, lv: "C1",
        d: "Ikki tomonni muhokama qilib, oʻz fikringizni ayting.",
        qs: [
          { q: "«Yaratıcılık doğuştan gelen bir yetenek midir, yoksa eğitimle geliştirilebilir mi?»",
            pro: ["Bazı insanlar çok küçük yaşta olağanüstü bir yetenek gösterir.", "Aynı eğitimi alan herkes aynı ölçüde yaratıcı olmaz.", "Ünlü sanatçıların ve mucitlerin çoğu çocukken fark edilmiştir."],
            con: ["Yaratıcılık bilgi ve deneyimle beslenen bir beceridir.", "Merakı ve soru sormayı destekleyen ortam yaratıcılığı artırır.", "Düzenli çalışma ve pratik, yeteneğin önüne geçebilir."],
            kw: "yaratıcılık|yetenek|doğuştan|eğitim|merak|pratik|deneyim|çalışma|ortam|okul|sanat|bilim|bence|öte yandan",
            m: "Yaratıcılığın kaynağı, uzun zamandır tartışılan bir konu. Bazı insanlar onun doğuştan gelen bir yetenek olduğunu savunuyor. Gerçekten de bazı çocuklar çok küçük yaşta olağanüstü bir müzik ya da resim yeteneği gösteriyor. Üstelik aynı okulda, aynı öğretmenden eğitim alan öğrencilerin hepsi aynı ölçüde yaratıcı olmuyor; bu da işin içinde doğuştan bir farkın olduğunu düşündürüyor.\n\nÖte yandan yaratıcılığı yalnızca bir yetenek olarak görmek bence eksik bir bakış. Yaratıcılık, farklı şeyler arasında bağlantı kurabilmektir ve bunun için bilgi ve deneyim gerekir. Hiç kitap okumamış birinin özgün bir roman yazması ya da hiç deney yapmamış birinin bilimsel bir buluş yapması çok zor. Ayrıca merakın ve soru sormanın desteklendiği bir ortamda büyüyen çocukların daha yaratıcı olduğu biliniyor. Düzenli çalışma ve pratik de çoğu zaman yeteneğin önüne geçiyor.\n\nBence yaratıcılık bir tohuma benziyor: herkesin içinde farklı büyüklükte bir tohum olabilir, ama onu büyüten şey eğitim, çevre ve emektir. Bu yüzden okulların yalnızca yetenekli öğrencileri değil, bütün öğrencileri denemeye, hata yapmaya ve kendi fikirlerini üretmeye teşvik etmesi gerekiyor." }
        ]
      }
    ]
  }
};
