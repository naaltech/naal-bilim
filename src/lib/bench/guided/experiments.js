// Katalog derleme sırasında yalnız metaveriyi kullanır. Düzenekler tarayıcıda bağlanır.
export function experiments({ ST, DY, IRD, MSD, NMD, UVS, rnd, uvE } = {}) {
  // Deneyler: [id, sınıf, tema, kod, ad, amaç, kurulum | istasyon, adımlar, sonuç, denklem, soru, şıklar, doğru, açıklama]
  // Tezgâh komutları: A+HCl:50 ekle, A@bunsen ısıt, A#termo tak, A!baget kullan, A>B boşalt, A&NaOHt büret, A?koşul bekle
  const EX = []
  const E_ = (...a) => {
    const [id, g, th, kod, ad, am, ku, ad_, so, dk, s, o, d, ac] = a
    EX.push({
      id,
      g,
      th,
      kod,
      ad,
      am,
      ku,
      st: ku.startsWith("*") ? ku.slice(1) : null,
      steps: ad_,
      so,
      dk,
      q: { s, o, d, ac },
    })
  }
  const ET = "Etkileşim",
    CE = "Çeşitlilik",
    SU = "Sürdürülebilirlik"
  const see = (k, v) => (s) => s[k] == v
  // ---- 9 ----
  E_(
    "guv",
    9,
    ET,
    "9.1.2",
    "Laboratuvar güvenliği",
    "Kimyasalların üstündeki uyarı işaretlerini tanı.",
    "*guv",
    [
      [
        "Sorulan işarete dokun, sekizini de bul.",
        (s) => s.q > 7,
        (s) => {
          s.q = 8
          s.ok = 8
        },
      ],
    ],
    "Her işaret bir tehlike sınıfını anlatır. Etiketi okumadan hiçbir şişe açılmaz.",
    "",
    "Derişik asit seyreltilirken hangisi yapılır?",
    ["Su aside dökülür", "Asit suya yavaşça eklenir", "İkisi aynı anda dökülür"],
    1,
    "Isı açığa çıkar; asit suya azar azar eklenirse sıçrama önlenir.",
  )
  E_(
    "alev",
    9,
    ET,
    "9.1.4",
    "Alev testi",
    "Metal tuzlarının aleve verdiği renkleri karşılaştır.",
    "*alev",
    [
      [
        "Listeden en az 5 farklı tuzu aleve tut.",
        (s) => Object.keys(s.seen).length >= 5,
        (s) => {
          for (const k of ["Li", "K", "Ca", "Cu", "Ba"]) s.seen[k] = 1
          s.l = "Cu"
          s.h = 0
        },
      ],
    ],
    "Her metal iyonu kendine özgü bir renk verdi.",
    "",
    "Alev renginin kaynağı nedir?",
    ["Çekirdeğin parçalanması", "Elektronların alt düzeye dönerken ışık yayması", "Tuzun erimesi"],
    1,
    "Isı elektronları uyarır, elektronlar geri dönerken belirli dalga boyunda ışık yayar.",
  )
  E_(
    "spek",
    9,
    ET,
    "9.1.4",
    "Atom spektrumları",
    "Gazların çizgi spektrumlarını ve hidrojenin elektron geçişlerini incele.",
    "*spek",
    [
      [
        "Üç farklı gaz tüpünü dene.",
        (s) => {
          ;(s.sg ??= {})[s.g] = 1
          return Object.keys(s.sg).length >= 3
        },
        (s) => {
          s.sg = { H: 1, He: 1, Ne: 1 }
          s.g = "H"
        },
      ],
      [
        "Hidrojende 5 → 2 geçişini seç ve elektronu uyar.",
        (s) => s.n == "5" && s.cnt > 0,
        (s) => {
          s.n = "5"
          s.t = 0
          s.cnt = 1
        },
      ],
    ],
    "Çizgiler ayrı ayrıdır: elektron her enerjiyi değil, belirli enerjileri alabilir.",
    "ΔE = h·ν",
    "Hangi geçiş daha yüksek enerjili ışık yayar?",
    ["3 → 2", "6 → 2", "İkisi eşit"],
    1,
    "Enerji farkı büyüdükçe dalga boyu kısalır.",
  )
  E_(
    "ptab",
    9,
    ET,
    "9.1.5–9.1.8",
    "Elektron dizilimi ve periyodik eğilimler",
    "Elementlerin dizilimini, yarıçapını ve iyonlaşma enerjisini karşılaştır.",
    "*ptab",
    [
      [
        "Tabloda en az 4 elemente dokun.",
        (s) => Object.keys(s.seen).length >= 4,
        (s) => {
          s.seen = { 3: 1, 11: 1, 19: 1, 17: 1 }
          s.z = 17
        },
      ],
      ["Renklendirmeyi “İyonlaşma enerjisi” yap.", see("m", "ie"), (s) => (s.m = "ie")],
    ],
    "Yarıçap grupta aşağı indikçe artar, periyotta sağa gittikçe azalır; iyonlaşma enerjisi genelde ters yönde değişir.",
    "",
    "Hangisinin atom yarıçapı en büyüktür?",
    ["Na", "Mg", "Cl"],
    0,
    "Aynı periyotta sağa gidildikçe çekirdek yükü artar, yarıçap küçülür.",
  )
  E_(
    "alk",
    9,
    ET,
    "9.1.8",
    "Alkali metallerin suyla tepkimesi",
    "Grupta aktiflik nasıl değişiyor, gözlemle.",
    "*alkali",
    [
      [
        "Lityumu suya bırak.",
        (s) => s.seen.Li,
        (s) => {
          s.m = "Li"
          ST.alkali.act(s)
        },
      ],
      [
        "Sodyumu suya bırak.",
        (s) => s.seen.Na,
        (s) => {
          s.m = "Na"
          ST.alkali.act(s)
        },
      ],
      [
        "Potasyumu suya bırak.",
        (s) => s.seen.K,
        (s) => {
          s.m = "K"
          ST.alkali.act(s)
        },
      ],
    ],
    "Tepkime Li < Na < K sırasıyla şiddetlendi, çözelti bazik oldu.",
    "2M(k) + 2H₂O(s) → 2MOH(suda) + H₂(g)",
    "Potasyum neden en şiddetli tepkimeyi verdi?",
    ["En küçük atom olduğu için", "Değerlik elektronunu en kolay verdiği için", "En ağır olduğu için"],
    1,
    "İyonlaşma enerjisi en düşük olan potasyumdur.",
  )
  E_(
    "halo",
    9,
    ET,
    "9.1.8",
    "Halojenlerin yer değiştirmesi",
    "Klorun bromür ve iyodür çözeltilerine etkisini incele.",
    "A:tup+KBr:8,B:tup+KIa:8",
    [
      ["A tüpüne klorlu su ekle.", "A+Cl2w:5"],
      ["B tüpüne klorlu su ekle.", "B+Cl2w:5"],
      ["B tüpüne hekzan ekle ve karıştır.", "B+Hex:5"],
      ["Bagetle karıştır.", "B!baget"],
    ],
    "A tüpünde turuncu Br₂, B tüpünde kahverengi I₂ oluştu; I₂ hekzanda mor görünür.",
    "Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂",
    "Halojenlerin yükseltgen gücü nasıl sıralanır?",
    ["Cl₂ > Br₂ > I₂", "I₂ > Br₂ > Cl₂", "Hepsi eşit"],
    0,
    "Klor en kuvvetli yükseltgendir, ötekileri bileşiklerinden ayırır.",
  )
  E_(
    "bag",
    9,
    CE,
    "9.2.1–9.2.3",
    "Bağ oluşumu",
    "İyonik, kovalent ve metalik bağda elektronların ne yaptığını gör.",
    "*bag",
    [
      [
        "NaCl için atomları %100 yaklaştır.",
        (s) => s.m == "NaCl" && s.q > 95,
        (s) => {
          s.m = "NaCl"
          s.q = 100
        },
      ],
      [
        "HCl’yi seç ve atomları yaklaştır.",
        (s) => s.m == "HCl" && s.q > 95,
        (s) => {
          s.m = "HCl"
          s.q = 100
        },
      ],
      ["Metalik bağı incele.", see("m", "Met"), (s) => (s.m = "Met")],
    ],
    "İyonik bağda elektron aktarılır, kovalent bağda ortaklaşa kullanılır, metalik bağda serbest dolaşır.",
    "",
    "HCl molekülü neden polardır?",
    ["İki atom özdeş olduğu için", "Elektronegatiflikleri farklı olduğu için", "Elektron aktarıldığı için"],
    1,
    "Klor bağ elektronlarını daha çok çeker.",
  )
  E_(
    "ilet",
    9,
    CE,
    "9.2.2",
    "Hangi madde elektriği iletir?",
    "İyonik ve moleküler maddelerin çözeltilerini karşılaştır.",
    "A:beher+H2O:100,B:beher+H2O:100",
    [
      ["A kabına iletkenlik ölçer tak.", "A#ilet"],
      ["B kabına iletkenlik ölçer tak.", "B#ilet"],
      ["A kabına 5 g sofra tuzu ekle.", "A+sNaCl:5"],
      ["A kabını karıştır.", "A!baget"],
      ["B kabına 10 g şeker ekle.", "B+sSuc:10"],
      ["B kabını karıştır.", "B!baget"],
    ],
    "Tuzlu suda lamba yandı, şekerli suda yanmadı.",
    "NaCl(k) → Na⁺(suda) + Cl⁻(suda)",
    "Şekerli su neden iletmez?",
    ["Şeker çözünmez", "Moleküler çözünür, iyon oluşmaz", "Su buharlaşır"],
    1,
    "Akımı taşıyacak iyon yoktur.",
  )
  E_(
    "polar",
    9,
    CE,
    "9.2.5",
    "Polar sıvı çubuğa yaklaşır mı?",
    "Yüklü çubukla sıvı akışını saptır.",
    "*polar",
    [
      [
        "Suda çubuğu yaklaştır.",
        (s) => +s.l == 1 && s.r == "1",
        (s) => {
          s.l = "1"
          s.r = "1"
        },
      ],
      [
        "Çubuk yakındayken hekzanı dene.",
        (s) => s.l == "0" && s.r == "1",
        (s) => {
          s.l = "0"
          s.r = "1"
        },
      ],
    ],
    "Su akışı büküldü, hekzan akışı bükülmedi.",
    "",
    "CCl₄ molekülü neden apolardır?",
    ["Bağları apolar olduğu için", "Bağ dipolleri birbirini götürdüğü için", "Yüklü olduğu için"],
    1,
    "Düzgün dörtyüzlü geometride dipollerin toplamı sıfırdır.",
  )
  E_(
    "benz",
    9,
    CE,
    "9.2.7",
    "Benzer benzeri çözer",
    "İyodun su ve hekzandaki çözünürlüğünü karşılaştır.",
    "A:beher1+H2O:40",
    [
      ["Suya 0,05 g iyot kristali ekle.", "A+I2k:0.05"],
      ["Karıştır ve renge bak.", "A!baget"],
      ["20 mL hekzan ekle.", "A+Hex:20"],
      ["Yeniden karıştır.", "A!baget@2"],
    ],
    "İyot suda az çözündü (sarı), hekzan fazına geçince mor renk verdi. İki sıvı karışmadı.",
    "",
    "İyot neden hekzanda daha iyi çözünür?",
    ["İkisi de apolar olduğu için", "Hekzan ağır olduğu için", "Su soğuk olduğu için"],
    0,
    "Apolar madde apolar çözücüde London kuvvetleriyle çözünür.",
  )
  E_(
    "isin",
    9,
    CE,
    "9.2.8",
    "Kristal ve amorf katılar",
    "Buz ile mumun ısınma eğrilerini karşılaştır.",
    "*isin",
    [
      [
        "Buzu ısıt ve sıvılaşana kadar izle.",
        (s) => (s.kb = s.kb || (s.m == "buz" && s.f >= 1)),
        (s) => {
          s.m = "buz"
          ST.isin.act(s)
        },
      ],
      [
        "Mumu seç ve ısıt.",
        (s) => s.m == "cam" && s.f > 0.5,
        (s) => {
          s.m = "cam"
          ST.isin.act(s)
        },
      ],
    ],
    "Buz 0 °C’ta sabit sıcaklıkta eridi, mum yavaşça yumuşadı.",
    "",
    "Erirken buzun sıcaklığı neden sabit kaldı?",
    ["Isı verilmediği için", "Isı, tanecikler arası çekimi yenmeye harcandığı için", "Buz yalıtkan olduğu için"],
    1,
    "Hâl değişiminde potansiyel enerji artar, kinetik enerji değişmez.",
  )
  E_(
    "buh",
    9,
    CE,
    "9.2.9",
    "Buhar basıncına etki eden faktörler",
    "Dört sıvının buhar basıncını sıcaklıkla değiştir.",
    "*buhar",
    [
      ["Sıcaklığı 50 °C’a çıkar.", (s) => s.T >= 50, (s) => (s.T = 50)],
      ["Sıcaklığı 10 °C’a düşür.", (s) => s.T <= 10, (s) => (s.T = 10)],
    ],
    "Buhar basıncı sıcaklıkla arttı; dietil eterde en yüksek, suda en düşük oldu.",
    "",
    "Oda sıcaklığında en uçucu sıvı hangisi?",
    ["Su", "Etanol", "Dietil eter"],
    2,
    "Moleküller arası çekim kuvveti en zayıf olandır.",
  )
  E_(
    "kay",
    9,
    CE,
    "9.2.10",
    "Su 60 °C’ta kaynar mı?",
    "Dış basıncı değiştirerek kaynama noktasını ayarla.",
    "*kayna",
    [
      [
        "Su 60 °C iken basıncı düşürerek kaynat.",
        (s) => s.b && s.T <= 62 && s.T >= 55,
        (s) => {
          s.T = 60
          s.P = 140
        },
      ],
      [
        "Basıncı 1400 mmHg yap ve suyu yine kaynat.",
        (s) => s.b && s.P >= 1390,
        (s) => {
          s.P = 1400
          s.T = 118
        },
      ],
    ],
    "Düşük basınçta 60 °C’ta, yüksek basınçta 100 °C’un üstünde kaynadı.",
    "",
    "Düdüklü tencerede yemek neden çabuk pişer?",
    ["Su daha düşük sıcaklıkta kaynar", "Su daha yüksek sıcaklıkta kaynar", "Buhar kaçar"],
    1,
    "Basınç arttıkça kaynama noktası yükselir.",
  )
  E_(
    "vis",
    9,
    CE,
    "9.2.11",
    "Viskozite yarışı",
    "Beş sıvıda bilyelerin düşme süresini ölç, sıcaklığın etkisini bul.",
    "*visk",
    [
      [
        "25 °C’ta bilyeleri bırak, gliserinde de süre çıkana dek bekle.",
        (s) => (s.v1 = s.v1 || (s.T < 40 && s.r[4] > 0)),
        (s) => {
          s.T = 25
          ST.visk.act(s)
        },
      ],
      [
        "Sıcaklığı en az 60 °C yapıp yeniden bırak.",
        (s) => s.T >= 60 && s.r[4] > 0,
        (s) => {
          s.T = 70
          ST.visk.act(s)
        },
      ],
    ],
    "Gliserin en viskoz sıvıdır; ısınınca akıcılığı arttı.",
    "",
    "Gliserin neden etanolden daha viskozdur?",
    ["Daha çok hidrojen bağı yaptığı için", "Apolar olduğu için", "Daha az yoğun olduğu için"],
    0,
    "Üç –OH grubu moleküller arası çekimi artırır.",
  )
  E_(
    "kil",
    9,
    CE,
    "9.2.12",
    "Kılcallık",
    "Su ve cıvanın ince borulardaki davranışını karşılaştır.",
    "*kilcal",
    [
      ["Suyun yükselmesini izle.", (s) => s.l == "1" && s.h > 0.9, (s) => (s.l = "1")],
      [
        "Cıvaya geç.",
        (s) => s.l == "-.9" && s.h > 0.9,
        (s) => {
          s.l = "-.9"
          s.h = 0
        },
      ],
    ],
    "Su dar boruda daha çok yükseldi, cıva alçaldı.",
    "",
    "Cıvada yüzey neden dışbükeydir?",
    ["Adezyon kohezyondan büyük", "Kohezyon adezyondan büyük", "İkisi eşit"],
    1,
    "Cıva atomları birbirini cama göre daha güçlü çeker.",
  )
  E_(
    "yuz",
    9,
    CE,
    "9.2.13",
    "Paranın üstünde kaç damla?",
    "Yüzey gerilimini sıvı türü ve deterjanla değiştir.",
    "*yuzey",
    [
      [
        "Suda para taşana kadar damla ekle.",
        (s) => s.rec["72"],
        (s) => {
          s.l = "72"
          s.n = 30
          s.rec["72"] = 30
          s.sp = 1
        },
      ],
      [
        "Aynı ölçümü deterjanlı suyla yap.",
        (s) => s.rec["30"],
        (s) => {
          s.l = "30"
          s.n = 13
          s.rec["30"] = 12
          s.sp = 1
        },
      ],
    ],
    "Deterjan yüzey gerilimini düşürdü, daha az damla sığdı.",
    "",
    "Deterjan ne yapar?",
    ["Hidrojen bağlarını güçlendirir", "Yüzeydeki çekimi zayıflatır", "Suyu ağırlaştırır"],
    1,
    "Yüzey aktif moleküller yüzeye dizilir ve kohezyonu azaltır.",
  )
  E_(
    "nano",
    9,
    SU,
    "9.3.1",
    "Gümüş ve bakır nanoparçacık sentezi",
    "Sitratla gümüş, C vitaminiyle bakır nanoparçacık elde et.",
    "A:beher1+H2O:50,B:beher1+H2O:50",
    [
      ["A kabına 5 mL gümüş nitrat ekle.", "A+AgNO3:5"],
      ["A kabına 5 mL sodyum sitrat ekle.", "A+NaCit:5"],
      ["A kabını ısıtıcıya koy.", "A@isitici"],
      ["Çözelti sararana kadar bekle.", "A?v.sp.AgNP>1e-4"],
      ["Lazer tut: ışık yolu görünüyor mu?", "A#lazer"],
      ["B kabına 5 mL bakır(II) sülfat ekle.", "B+CuSO4a:5"],
      ["B kabına 1 g C vitamini ekle.", "B+sAsc:1"],
      ["B kabını su banyosuna koy ve renk değişimini izle.", "B@subanyo"],
      ["Kızıl-kahve rengi bekle.", "B?v.sp.CuNP>1e-4"],
    ],
    "Metal iyonları indirgenip nanoparçacık oldu; lazer ışığı Tyndall etkisiyle göründü.",
    "Ag⁺ + e⁻ → Ag⁰",
    "Bu sentez neden “yeşil” sayılır?",
    ["Renk yeşil olduğu için", "Zararsız indirgenler kullanıldığı için", "Hiç su kullanılmadığı için"],
    1,
    "Sitrat ve C vitamini zararlı indirgenlerin yerini alır.",
  )
  // ---- 10 ----
  E_(
    "deg",
    10,
    ET,
    "10.1.1",
    "Kimyasal değişimin belirtileri",
    "Kabartma tozu ve sirkeyle gaz çıkışını, soğumayı izle.",
    "A:beher+Sirke:100",
    [
      ["Termometre tak.", "A#termo"],
      ["5 g kabartma tozu ekle.", "A+sNaHCO3:5"],
      ["Yanan çöpü ağzına yaklaştır.", "A!kibrit"],
    ],
    "Gaz çıktı, sıcaklık düştü, yanan çöp söndü.",
    "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂",
    "Çöp neden söndü?",
    ["O₂ çıktığı için", "CO₂ yanmayı desteklemediği için", "Su sıçradığı için"],
    1,
    "CO₂ havadan yoğundur, kabın içini doldurur.",
  )
  E_(
    "fiz",
    10,
    ET,
    "10.1.1",
    "Fiziksel mi, kimyasal mı?",
    "Şekeri ve iyodu ısıtıp karşılaştır.",
    "A:kroze+sSuc:5,B:kroze+I2k:1",
    [
      ["Şekerli krozeyi beke koy.", "A@bunsen"],
      ["Şeker kararana kadar bekle.", "A?v.sp.C>.05"],
      ["İyotlu krozeyi ispirto ocağına koy.", "B@ispirto"],
      ["Mor buharı gör.", "B?(v.gas.I2||0)>1e-4"],
    ],
    "Şeker kömürleşti (kimyasal), iyot süblimleşti (fiziksel).",
    "C₁₂H₂₂O₁₁ → 12C + 11H₂O",
    "İyodun mor buhara dönüşmesi nedir?",
    ["Kimyasal değişim", "Fiziksel değişim", "Çekirdek tepkimesi"],
    1,
    "Molekül yine I₂’dir, yalnız hâli değişir.",
  )
  E_(
    "fes",
    10,
    ET,
    "10.1.2",
    "Demir ve kükürt: karışım ve bileşik",
    "Mıknatısı ısıtmadan önce ve sonra dene.",
    "A:saat+Fep:2+S:2,B:kroze+Fep:2+S:2",
    [
      ["Karışıma mıknatıs yaklaştır.", "A!miknatis"],
      ["Krozeyi beke koy.", "B@bunsen"],
      ["Kor hâline gelene kadar bekle.", "B?v.sp.FeSs>.02"],
    ],
    "Karışımdan demir mıknatısla ayrıldı; ısıtılınca yeni madde FeS oluştu.",
    "Fe(k) + S(k) → FeS(k)",
    "FeS için hangisi doğrudur?",
    ["Demir ve kükürdün özelliklerini taşır", "Kendine özgü özellikleri vardır", "Mıknatısla ayrılır"],
    1,
    "Bileşik, bileşenlerinden farklı özellik gösterir.",
  )
  E_(
    "mg",
    10,
    ET,
    "10.1.3",
    "Magnezyumun yanması",
    "Mg şeridi yak, külünü suda çöz ve pH’a bak.",
    "A:kapsul",
    [
      ["0,5 g magnezyum şerit koy.", "A+Mg:0.5"],
      ["Çakmakla yak.", "A!cakmak"],
      ["Küle 50 mL saf su ekle.", "A+H2O:50"],
      ["3 damla fenolftalein ekle.", "A+i_ff:3"],
    ],
    "Göz alıcı ışıkla yandı; oksidi suda bazik çözelti verdi.",
    "2Mg(k) + O₂(g) → 2MgO(k)",
    "Mg bu tepkimede ne oldu?",
    ["İndirgendi", "Yükseltgendi", "Değişmedi"],
    1,
    "Mg elektron verdi, yükseltgenme basamağı 0’dan +2’ye çıktı.",
  )
  E_(
    "metas",
    10,
    ET,
    "10.1.3",
    "Metaller ve seyreltik asit",
    "Mg, Zn, Fe ve Cu’yu HCl çözeltisine at.",
    "A:tup+HCl:12,B:tup+HCl:12,C:tup+HCl:12,D:tup+HCl:12",
    [
      ["A tüpüne Mg ekle.", "A+Mg:0.1"],
      ["B tüpüne Zn ekle.", "B+Zn:0.5"],
      ["C tüpüne Fe çivi ekle.", "C+Fe:0.5"],
      ["D tüpüne Cu tel ekle.", "D+Cu:0.5"],
      ["A tüpüne yanan çöp yaklaştır.", "A!kibrit"],
    ],
    "Mg çok hızlı, Zn orta, Fe yavaş tepkidi; Cu tepkimedi. Çıkan gaz “pop” sesiyle yandı.",
    "Mg(k) + 2HCl(suda) → MgCl₂(suda) + H₂(g)",
    "Cu neden H₂ çıkarmadı?",
    ["Asit zayıf olduğu için", "Hidrojenden pasif olduğu için", "Isıtılmadığı için"],
    1,
    "Bakırın elektron verme eğilimi hidrojenden azdır.",
  )
  E_(
    "altin",
    10,
    ET,
    "10.1.3",
    "Altın yağmuru: PbI₂ çökelmesi",
    "Renksiz iki çözeltiden sarı çökelek elde et, ısıtıp soğut.",
    "A:beher+H2O:100",
    [
      ["5 mL kurşun(II) nitrat ekle.", "A+PbNO3:5"],
      ["5 mL potasyum iyodür ekle.", "A+KIa:5"],
      ["Isıtıcıya koy, çökelek çözünene kadar bekle.", "A@isitici"],
      ["Çözelti berraklaşsın.", "A?v.T>85&&(v.sp.PbI2||0)<3e-5"],
      ["Buz banyosuna al ve pırıltılı kristalleri izle.", "A@buzbanyo"],
      ["Kristaller oluşsun.", "A?v.T<40&&v.sp.PbI2>1e-4"],
    ],
    "Sarı PbI₂ sıcakta çözündü, soğurken altın pulcuklar hâlinde yeniden çöktü.",
    "Pb²⁺(suda) + 2I⁻(suda) → PbI₂(k)",
    "Seyirci iyonlar hangileridir?",
    ["Pb²⁺ ve I⁻", "K⁺ ve NO₃⁻", "Pb²⁺ ve NO₃⁻"],
    1,
    "Net iyon denklemine girmezler.",
  )
  E_(
    "coklu",
    10,
    SU,
    "10.3.1",
    "Mikro ölçekte çökelme",
    "Aynı tepkimeleri birkaç mL ile yap, atığı azalt.",
    "A:tup+CuSO4a:5,B:tup+FeCl3a:5,C:tup+NiSO4:5,D:tup+AgNO3:5",
    [
      ["A tüpüne NaOH ekle.", "A+NaOH:5"],
      ["B tüpüne NaOH ekle.", "B+NaOH:5"],
      ["C tüpüne NaOH ekle.", "C+NaOH:5"],
      ["D tüpüne NaCl ekle.", "D+NaCl:5"],
    ],
    "Mavi Cu(OH)₂, kahverengi Fe(OH)₃, yeşil Ni(OH)₂ ve beyaz AgCl çöktü.",
    "Cu²⁺ + 2OH⁻ → Cu(OH)₂(k)",
    "Mikro ölçekli deneyin yararı nedir?",
    ["Daha çok çökelek", "Daha az atık ve su", "Daha yavaş tepkime"],
    1,
    "Yeşil kimyanın atık önleme ilkesine uyar.",
  )
  E_(
    "notr",
    10,
    ET,
    "10.1.3",
    "Asit ve bazın tepkimesi",
    "HCl ile NaOH’yi indikatörlü karıştır.",
    "A:beher+HCl:50",
    [
      ["3 damla bromtimol mavisi ekle.", "A+i_btb:3"],
      ["Termometre tak.", "A#termo"],
      ["pH metre tak.", "A#phm"],
      ["50 mL NaOH ekle.", "A+NaOH:50"],
      ["5 mL daha NaOH ekle.", "A+NaOH:55"],
    ],
    "Sarı → yeşil → mavi; sıcaklık yaklaşık 6 °C arttı.",
    "H⁺(suda) + OH⁻(suda) → H₂O(s)",
    "Eşit mol HCl ve NaOH karışınca pH kaç olur (25 °C)?",
    ["1", "7", "13"],
    1,
    "Kuvvetli asit ve baz tam nötralleşir.",
  )
  E_(
    "kutle",
    10,
    ET,
    "10.1.5",
    "Kütlenin korunumu",
    "Tepkimeden önce ve sonra terazi ne gösteriyor?",
    "A:beher1+BaCl2:20,B:beher1+Na2SO4a:20",
    [
      ["A kabını teraziye koy.", "A@terazi"],
      ["B kabını A’ya boşalt.", "B>A"],
      ["Çökelek oluşsun.", "A?v.sp.BaSO4>.001"],
    ],
    "BaSO₄ çöktü, toplam kütle değişmedi.",
    "Ba²⁺ + SO₄²⁻ → BaSO₄(k)",
    "Açık kapta mermer + asit denenseydi terazi ne yapardı?",
    ["Artardı", "Azalırdı", "Değişmezdi"],
    1,
    "CO₂ kaçar; kapalı kapta kütle yine korunur.",
  )
  E_(
    "sinir",
    10,
    ET,
    "10.1.6",
    "Sınırlayıcı bileşen",
    "Farklı Mg kütlelerinin çıkardığı H₂ hacmini ölç.",
    "A:erlen+HCl:20,B:erlen+HCl:20",
    [
      ["A kabına gaz şırıngası tak.", "A#siringa"],
      ["A kabına 0,1 g Mg ekle.", "A+Mg:0.1"],
      ["B kabına gaz şırıngası tak.", "B#siringa"],
      ["B kabına 0,5 g Mg ekle.", "B+Mg:0.5"],
      ["Gaz çıkışı bitsin.", "B?(v.gas.H2||0)>.0092"],
    ],
    "A’da Mg, B’de HCl önce bitti. B’de hacim yaklaşık 240 mL’de durdu.",
    "Mg + 2HCl → MgCl₂ + H₂",
    "B kabında sınırlayıcı bileşen hangisi?",
    ["Mg", "HCl", "Su"],
    1,
    "0,02 mol HCl en çok 0,01 mol Mg ile tepkir; ortamda 0,02 mol Mg vardır.",
  )
  E_(
    "gaz",
    10,
    ET,
    "10.1.9–10.1.10",
    "Gaz yasaları",
    "Pistonla P, V, n ve T arasındaki ilişkileri bul.",
    "*gaz",
    [
      [
        "Boyle: sıcaklık sabitken basıncı 3 atm yap.",
        (s) => s.m == "p" && s.P >= 3,
        (s) => {
          s.m = "p"
          s.P = 3
        },
      ],
      [
        "Charles: basıncı 1 atm’ye getir, sıcaklığı 500 K yap.",
        (s) => s.m == "p" && s.P <= 1.05 && s.T >= 500,
        (s) => {
          s.P = 1
          s.T = 500
        },
      ],
      ["Avogadro: mol sayısını 2 yap.", (s) => s.n >= 2, (s) => (s.n = 2)],
      [
        "Gay-Lussac: pistonu kilitle ve sıcaklığı 200 K’e indir.",
        (s) => s.m == "v" && s.T <= 200,
        (s) => {
          s.m = "v"
          s.T = 200
        },
      ],
    ],
    "PV/(nT) oranı her durumda 0,082 L·atm/(mol·K) çıktı.",
    "P·V = n·R·T",
    "Hacmi sabit kapta sıcaklık (K) iki katına çıkarsa basınç ne olur?",
    ["Yarıya iner", "İki katına çıkar", "Değişmez"],
    1,
    "P ile T doğru orantılıdır.",
  )
  E_(
    "dif",
    10,
    ET,
    "10.1.11",
    "Gazların yayılması",
    "NH₃ ile HCl nerede buluşur?",
    "*difuz",
    [
      [
        "Tüpü başlat ve beyaz halkayı bekle.",
        (s) => (s.r1 = s.r1 || (s.b == "36.5" && s.pos)),
        (s) => {
          s.b = "36.5"
          s.t = 0
          s.ring = 0
          s.pos = 0
        },
      ],
      [
        "Sağ pamuğu HBr yap ve yeniden başlat.",
        (s) => s.b == "81" && s.ring > 0.4,
        (s) => {
          s.b = "81"
          s.t = 0
          s.ring = 0
        },
      ],
    ],
    "Halka ağır gazın olduğu uca yakın oluştu.",
    "NH₃(g) + HCl(g) → NH₄Cl(k)",
    "HBr kullanınca halka neden daha sağa kaydı?",
    ["HBr daha hızlı", "HBr daha ağır ve yavaş", "NH₃ yavaşladı"],
    1,
    "Yayılma hızı mol kütlesinin karekökü ile ters orantılıdır.",
  )
  E_(
    "efu",
    10,
    ET,
    "10.1.11",
    "Hangi balon önce söner?",
    "Efüzyon hızlarını karşılaştır.",
    "*efuz",
    [["Süreyi başlat, balon 1 yarıya inene kadar izle.", (s) => s.t > 0 && s.f0 < 0.5, (s) => (s.t = 0)]],
    "He balonu CO₂ balonundan önce söndü.",
    "v₁/v₂ = √(M₂/M₁)",
    "He, CO₂’den yaklaşık kaç kat hızlı kaçar?",
    ["11 kat", "3,3 kat", "Eşit"],
    1,
    "√(44/4) = 3,3.",
  )
  E_(
    "coz",
    10,
    CE,
    "10.2.5–10.2.6",
    "Çözünürlük ve sıcaklık: KNO₃",
    "Soğukta doymuş çözeltiyi ısıt, sonra soğutup kristallendir.",
    "A:beher1+H2O:50",
    [
      ["20 g potasyum nitrat ekle.", "A+sKNO3:20"],
      ["Bagetle karıştır.", "A!baget"],
      ["Isıtıcıya koy.", "A@isitici"],
      ["Katı tamamen çözünsün.", "A?v.T>45&&!(v.sp.s_KNO3>1e-4)"],
      ["Buz banyosuna al.", "A@buzbanyo"],
      ["Kristaller oluşsun.", "A?v.sp.s_KNO3>.05"],
    ],
    "Sıcakta hepsi çözündü, soğuyunca iğne kristaller oluştu.",
    "KNO₃(k) ⇌ K⁺(suda) + NO₃⁻(suda)",
    "KNO₃’ün suda çözünmesi nasıldır?",
    ["Ekzotermik", "Endotermik", "Isı değişimi yok"],
    1,
    "Sıcaklıkla çözünürlüğü artar.",
  )
  E_(
    "mol",
    10,
    CE,
    "10.2.7",
    "Belirli derişimde çözelti hazırlama",
    "100 mL yaklaşık 0,2 M CuSO₄ çözeltisi hazırla.",
    "A:joje",
    [
      ["50 mL saf su koy.", "A+H2O:50"],
      ["5 g CuSO₄·5H₂O ekle.", "A+sCuSO4:5"],
      ["Karıştırıp çöz.", "A!baget"],
      ["Çizgiye kadar 50 mL su tamamla.", "A+H2O:100"],
    ],
    "5 g / 249,7 g/mol = 0,02 mol; 0,1 L’de 0,2 M.",
    "M = n / V",
    "Aynı çözeltinin 50 mL’si 100 mL’ye seyreltilirse derişim?",
    ["0,4 M", "0,1 M", "0,2 M"],
    1,
    "Mol sabit, hacim iki kat.",
  )
  E_(
    "kol",
    10,
    CE,
    "10.2.8",
    "Tuzlu su kaç derecede kaynar?",
    "Kaynama ve donma noktasını derişimle değiştir.",
    "*kolig",
    [
      [
        "NaCl’yi 2 mol/kg yap ve sıcaklığı 101,5 °C’a getir.",
        (s) => s.m >= 2 && s.T >= 101 && s.T < 102.1,
        (s) => {
          s.l = "2"
          s.m = 2
          s.T = 101.5
        },
      ],
      ["Sıcaklığı −5 °C’a indir.", (s) => s.T <= -5 && s.T > -7 && s.m >= 2, (s) => (s.T = -5)],
    ],
    "Saf su kaynarken ve donarken çözelti sıvı kaldı.",
    "ΔT = K·m·i",
    "Yollara neden tuz dökülür?",
    ["Donma noktasını düşürmek için", "Buzu renklendirmek için", "Suyu ısıtmak için"],
    0,
    "Çözünen tanecikler donmayı zorlaştırır.",
  )
  E_(
    "suz",
    10,
    CE,
    "10.2.4",
    "Karışımları ayırma: kum + tuz",
    "Çöz, süz ve buharlaştır.",
    "A:beher1+Kum:10+sNaCl:5,B:kapsul",
    [
      ["A kabına 50 mL su ekle.", "A+H2O:50"],
      ["Karıştır.", "A!baget"],
      ["B kabına huni ve süzgeç kâğıdı tak.", "B#huni"],
      ["A’yı huniye boşalt.", "A>B"],
      ["B kabını beke koy.", "B@bunsen"],
      ["Su buharlaşsın, tuz kalsın.", "B?v.w<1&&v.sp.s_NaCl>.01"],
    ],
    "Kum kâğıtta kaldı, tuz kapta kristallendi.",
    "",
    "Tuzu sudan ayırmak için neden süzme yetmez?",
    ["Tuz çok ağır", "İyonlar kâğıdın gözeneklerinden geçer", "Tuz uçar"],
    1,
    "Çözünmüş iyonlar süzülemez.",
  )
  E_(
    "dam",
    10,
    CE,
    "10.2.4",
    "Damıtma: suyu ve etanolü ayır",
    "Kaynama noktası farkından yararlan.",
    "A:balon+H2O:60+EtOH:50,B:beher1",
    [
      ["A balonuna termometre tak.", "A#termo"],
      ["Geri soğutucu bağla (B kabına).", "A#sogut"],
      ["A balonunu ısıtıcıya koy.", "A@isitici"],
      ["Etanol B kabında toplansın.", "B?(v.sp.EtOH||0)>.4"],
    ],
    "Önce düşük kaynama noktalı etanol buharlaştı ve yoğunlaştı.",
    "",
    "İlk hangi madde toplanır?",
    ["Su (100 °C)", "Etanol (78 °C)", "İkisi birlikte"],
    1,
    "Kaynama noktası düşük olan önce ayrılır.",
  )
  E_(
    "ayir",
    10,
    CE,
    "10.2.4",
    "Ayırma hunisi: su ve yağ",
    "Karışmayan iki sıvıyı ayır.",
    "A:ayir+H2O:50+i_btb:3,B:beher1",
    [
      ["Huniye 20 mL zeytinyağı ekle.", "A+Oil:20"],
      ["Musluğu açıp alttaki suyu B kabına al.", "A>B"],
    ],
    "Yoğunluğu büyük olan su alttan aktı, yağ hunide kaldı.",
    "",
    "Yağ neden üstte kalır?",
    ["Daha az yoğun olduğu için", "Daha viskoz olduğu için", "Polar olduğu için"],
    0,
    "Zeytinyağının yoğunluğu yaklaşık 0,92 g/mL’dir.",
  )
  E_(
    "kro",
    10,
    CE,
    "10.2.4",
    "Mürekkebin renkleri",
    "Kromatografiyle bileşenleri ayır.",
    "*kroma",
    [
      [
        "Siyah mürekkebi yürüt.",
        (s) => (s.k1 = s.k1 || (s.l == "s" && s.t >= 0.95)),
        (s) => {
          s.l = "s"
          s.t = 0
        },
      ],
      [
        "Ispanak özütünü yürüt.",
        (s) => s.l == "y" && s.t >= 0.95,
        (s) => {
          s.l = "y"
          s.t = 0
        },
      ],
    ],
    "Siyah mürekkep birkaç renge ayrıldı.",
    "Rf = madde yolu / çözücü yolu",
    "Rf değeri büyük olan madde nasıldır?",
    ["Kâğıda daha çok tutunur", "Çözücüyle daha çok sürüklenir", "Daha ağırdır"],
    1,
    "Çözücüye ilgisi fazladır.",
  )
  E_(
    "kirec",
    10,
    SU,
    "10.3.2",
    "CO₂ testi ve kireç suyu",
    "CO₂’yi kireç suyuna geçir, sonra fazlasını ver.",
    "A:beher1+CaOH2:50",
    [
      ["50 mL CO₂ gazı geçir.", "A+CO2:50"],
      ["Bulanıklığı gör.", "A?v.sp.CaCO3>3e-4"],
      ["200 mL daha CO₂ geçir.", "A+CO2:250"],
    ],
    "Kireç suyu bulandı; fazla CO₂ ile çökelek kısmen yeniden çözündü (mağara oluşumu gibi).",
    "Ca(OH)₂ + CO₂ → CaCO₃(k) + H₂O",
    "Beyaz çökelek nedir?",
    ["CaO", "CaCO₃", "Ca(HCO₃)₂"],
    1,
    "Kalsiyum karbonat suda çok az çözünür.",
  )
  E_(
    "okya",
    10,
    SU,
    "10.3.2",
    "Okyanus asitlenmesi",
    "CO₂ suyun pH’ını nasıl değiştirir?",
    "A:beher+H2O:100",
    [
      ["3 damla evrensel indikatör ekle.", "A+i_uni:3"],
      ["pH metre tak.", "A#phm"],
      ["200 mL CO₂ geçir.", "A+CO2:200"],
    ],
    "pH 7’den yaklaşık 4’e düştü, renk yeşilden sarı-turuncuya döndü.",
    "CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻",
    "CO₂ artışı kabuklu canlıları nasıl etkiler?",
    ["Kabukları kalınlaşır", "CaCO₃ kabuk aşınır", "Etkisi yoktur"],
    1,
    "Asitlik karbonatı çözer.",
  )
  E_(
    "dmr",
    10,
    ET,
    "10.1.3",
    "Demir tozunun yanması",
    "Temas yüzeyi artınca demir yanar mı?",
    "A:kapsul",
    [
      ["1 g demir tozu koy.", "A+Fep:1"],
      ["Çakmak tut.", "A!cakmak"],
    ],
    "Demir tozu kıvılcımla yandı; çivi bu koşulda yanmaz.",
    "4Fe(k) + 3O₂(g) → 2Fe₂O₃(k)",
    "Bu tepkime hangi türdendir?",
    ["Çökelme", "Redoks", "Asit-baz"],
    1,
    "Demir yükseltgenir, oksijen indirgenir.",
  )
  // ---- 11 ----
  E_(
    "ekz",
    11,
    ET,
    "11.1.1",
    "Isı veren ve ısı alan çözünme",
    "CaCl₂ ve NH₄NO₃’ün çözünme ısısını kalorimetrede ölç.",
    "A:kalori+H2O:100,B:kalori+H2O:100",
    [
      ["A kabına termometre tak.", "A#termo"],
      ["A kabına 10 g CaCl₂ ekle.", "A+sCaCl2:10"],
      ["A kabını karıştır.", "A!baget"],
      ["B kabına termometre tak.", "B#termo"],
      ["B kabına 10 g NH₄NO₃ ekle.", "B+sNH4NO3:10"],
      ["B kabını karıştır.", "B!baget"],
    ],
    "CaCl₂ yaklaşık 17 °C ısıttı, NH₄NO₃ yaklaşık 7 °C soğuttu.",
    "q = m·c·ΔT",
    "Soğuk kompreste hangisi kullanılabilir?",
    ["CaCl₂", "NH₄NO₃", "NaOH"],
    1,
    "Çözünmesi endotermiktir.",
  )
  E_(
    "yan",
    11,
    ET,
    "11.1.2",
    "Fındık mı, ceviz mi? Yanma ısısı",
    "Yiyeceklerin verdiği enerjiyi suyu ısıtarak ölç.",
    "*yakma",
    [
      [
        "Fındığı yak.",
        (s) => s.rec.fin,
        (s) => {
          s.l = "fin"
          ST.yakma.act(s)
        },
      ],
      [
        "Cevizi yak.",
        (s) => s.rec.cev,
        (s) => {
          s.l = "cev"
          ST.yakma.act(s)
        },
      ],
      [
        "Şekeri yak.",
        (s) => s.rec.sek,
        (s) => {
          s.l = "sek"
          ST.yakma.act(s)
        },
      ],
    ],
    "Yağ oranı yüksek olan daha çok enerji verdi.",
    "Q = m·c·ΔT",
    "Hesaplanan değer neden gerçekten düşük çıkar?",
    ["Isının bir kısmı çevreye kaçar", "Su kaynar", "Termometre yanlıştır"],
    0,
    "Bu yüzden bomba kalorimetresi kullanılır.",
  )
  E_(
    "hess",
    11,
    ET,
    "11.1.4",
    "Hess yasası",
    "NaOH(k) + HCl tepkimesini iki yolla yap.",
    "A:kalori+HCl:50+H2O:50,B:kalori+H2O:50",
    [
      ["A kabına termometre tak.", "A#termo"],
      ["A kabına 2 g NaOH(k) ekle (tek basamak).", "A+sNaOH:2"],
      ["A kabını karıştır.", "A!baget"],
      ["B kabına termometre tak.", "B#termo"],
      ["B kabında 2 g NaOH çöz (1. basamak).", "B+sNaOH:2"],
      ["B kabını karıştır.", "B!baget"],
      ["B kabına 50 mL HCl ekle (2. basamak).", "B+HCl:50"],
    ],
    "İki yolun toplam ısısı birbirine yakın çıktı.",
    "ΔH = ΔH₁ + ΔH₂",
    "Entalpi değişimi neye bağlıdır?",
    ["Yola", "İlk ve son duruma", "Kabın şekline"],
    1,
    "Entalpi hâl fonksiyonudur.",
  )
  E_(
    "tiy",
    11,
    ET,
    "11.1.7",
    "Derişim ve hız: kaybolan çarpı",
    "Na₂S₂O₃ derişimini değiştir, bulanma süresini karşılaştır.",
    "A:beher1+Na2S2O3:50,B:beher1+Na2S2O3:20+H2O:30",
    [
      ["A kabına 5 mL HCl ekle.", "A+HCl:5"],
      ["B kabına 5 mL HCl ekle.", "B+HCl:5"],
      ["A kabı bulansın.", "A?v.sp.S>4e-4"],
    ],
    "Derişik olan önce bulandı.",
    "S₂O₃²⁻ + 2H⁺ → S(k) + SO₂(g) + H₂O",
    "Derişim artınca hız neden artar?",
    ["Aktivasyon enerjisi düşer", "Birim zamandaki çarpışma sayısı artar", "Sıcaklık artar"],
    1,
    "Etkin çarpışma sayısı artar.",
  )
  E_(
    "sic",
    11,
    ET,
    "11.1.7",
    "Sıcaklık ve hız",
    "Aynı tepkimeyi soğuk ve sıcak yap.",
    "A:beher1+Na2S2O3:20+Buz:20,B:beher1+Na2S2O3:20+H2Oh:20",
    [
      ["A (soğuk) kabına 5 mL HCl ekle.", "A+HCl:5"],
      ["B (sıcak) kabına 5 mL HCl ekle.", "B+HCl:5"],
      ["B kabı bulansın.", "B?v.sp.S>2e-4"],
    ],
    "Sıcak kap çok daha çabuk bulandı.",
    "k = A·e^(−Ea/RT)",
    "Sıcaklık neyi değiştirmez?",
    ["Hız sabitini", "Aktivasyon enerjisini", "Ortalama hızı"],
    1,
    "Ea yalnız mekanizmaya ve katalizöre bağlıdır.",
  )
  E_(
    "yuzy",
    11,
    ET,
    "11.1.7",
    "Temas yüzeyi: mermer ve tozu",
    "Aynı kütlede toz ve parça CaCO₃’ü aside at.",
    "A:erlen+HCl:50,B:erlen+HCl:50",
    [
      ["A’ya gaz şırıngası tak.", "A#siringa"],
      ["B’ye gaz şırıngası tak.", "B#siringa"],
      ["A’ya 1 g mermer parçası ekle.", "A+CaCO3m:1"],
      ["B’ye 1 g CaCO₃ tozu ekle.", "B+CaCO3p:1"],
      ["B kabında gaz toplansın.", "B?(v.gas.CO2||0)>.005"],
    ],
    "Toz daha hızlı gaz verdi; toplam hacim sonunda aynı olur.",
    "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂",
    "Toz kullanmak neyi artırır?",
    ["Toplam CO₂ miktarını", "Tepkime hızını", "Aktivasyon enerjisini"],
    1,
    "Miktar aynıdır, yalnız hız artar.",
  )
  E_(
    "kat",
    11,
    ET,
    "11.1.7",
    "Fil diş macunu: katalizör",
    "H₂O₂’yi katalizörle parçala.",
    "A:mezur+H2O2:20",
    [
      ["5 mL sıvı deterjan ekle.", "A+Det:5"],
      ["0,5 g MnO₂ ekle.", "A+MnO2:0.5"],
      ["Kor hâlindeki çöpü yaklaştır.", "A!kor"],
    ],
    "Köpük taştı, kor çöp yeniden alevlendi: O₂.",
    "2H₂O₂(suda) → 2H₂O(s) + O₂(g)",
    "MnO₂ tepkimede ne olur?",
    ["Tükenir", "Değişmeden kalır", "Oksijene dönüşür"],
    1,
    "Katalizör yolu değiştirir, harcanmaz.",
  )
  E_(
    "saat",
    11,
    ET,
    "11.1.6–11.1.8",
    "Renkle hız ölçme: iyot oluşumu",
    "H₂O₂ + I⁻ tepkimesinde nişasta mavisini izle.",
    "A:beher1+KIa:20+H2SO4:5+Nis:5",
    [
      ["5 mL H₂O₂ ekle.", "A+H2O2:5"],
      ["Koyu mavi renk oluşsun.", "A?v.sp.I2>1e-4"],
    ],
    "I₂ oluştukça nişastayla lacivert renk verdi.",
    "H₂O₂ + 2I⁻ + 2H⁺ → I₂ + 2H₂O",
    "Hız denklemi nasıl bulunur?",
    ["Denkleştirilmiş denklemden her zaman", "Deneysel olarak", "Renkten bağımsız tahminle"],
    1,
    "Çok basamaklı tepkimelerde deney gerekir.",
  )
  E_(
    "cay",
    11,
    CE,
    "11.2.1",
    "Çayla tersinirlik",
    "Demli çaya limon ve karbonat ekle.",
    "A:beher1+i_cay:40",
    [
      ["5 mL limon suyu ekle.", "A+Limon:5"],
      ["1 g kabartma tozu ekle.", "A+sNaHCO3:1"],
      ["Karıştır.", "A!baget"],
      ["Yeniden limon ekle.", "A+Limon:25"],
    ],
    "Çay limonla açıldı, karbonatla koyulaştı, limonla yeniden açıldı.",
    "HTea ⇌ H⁺ + Tea⁻",
    "Rengin geri dönmesi neyi gösterir?",
    ["Tepkimenin tersinir olduğunu", "Çayın bozulduğunu", "Kütlenin azaldığını"],
    0,
    "Denge iki yönde de ilerleyebilir.",
  )
  E_(
    "scn",
    11,
    CE,
    "11.2.5",
    "Le Chatelier: kan kırmızısı denge",
    "Fe³⁺ + SCN⁻ dengesine derişimin etkisini gör.",
    "A:beher1+FeNO3:20+KSCN:20+H2O:40",
    [
      ["5 mL FeCl₃ ekle (Fe³⁺ artar).", "A+FeCl3a:5"],
      ["Renk koyulaşsın.", "A?v.sp.FeS>5e-5"],
      ["20 mL NaOH ekle (Fe³⁺ çöker).", "A+NaOH:20"],
    ],
    "Fe³⁺ eklenince renk koyulaştı, OH⁻ ile Fe³⁺ çökünce renk açıldı.",
    "Fe³⁺ + SCN⁻ ⇌ [FeSCN]²⁺",
    "Ortama SCN⁻ eklenirse denge nereye kayar?",
    ["Ürünlere", "Girenlere", "Kaymaz"],
    0,
    "Sistem eklenen maddeyi azaltır.",
  )
  E_(
    "co",
    11,
    CE,
    "11.2.5",
    "Sıcaklıkla renk değiştiren kobalt",
    "Pembe ⇌ mavi dengesini ısıt ve soğut.",
    "A:tup+CoCl2a:6",
    [
      ["5 mL derişik HCl ekle.", "A+HCl6:5"],
      ["Su banyosuna koy.", "A@subanyo"],
      ["Mavi renk belirginleşsin.", "A?v.T>70"],
      ["Buz banyosuna al.", "A@buzbanyo"],
      ["Pembeye dönsün.", "A?v.T<12"],
    ],
    "Isıtınca mavi, soğutunca pembe-mor oldu.",
    "[Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ + 6H₂O",
    "İleri tepkime nasıldır?",
    ["Ekzotermik", "Endotermik", "Isıya duyarsız"],
    1,
    "Isıtınca ürün arttı.",
  )
  E_(
    "krom",
    11,
    CE,
    "11.2.5",
    "Kromat ⇌ dikromat",
    "Dengeyi asit ve bazla kaydır.",
    "A:beher1+K2CrO4:30",
    [
      ["5 mL HCl ekle.", "A+HCl:5"],
      ["Turuncu rengi gör.", "A?v.pH<3"],
      ["20 mL NaOH ekle.", "A+NaOH:20"],
    ],
    "Asitte turuncu, bazda sarı.",
    "2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O",
    "Baz eklemek neden sarıya döndürdü?",
    ["H⁺ azaldı, denge girenlere kaydı", "Krom indirgendi", "Sıcaklık düştü"],
    0,
    "OH⁻, H⁺’yı tüketir.",
  )
  E_(
    "no2",
    11,
    CE,
    "11.2.4–11.2.5",
    "NO₂ ⇌ N₂O₄ şırıngası",
    "Sıcaklık ve basıncın gaz dengesine etkisi.",
    "*no2",
    [
      ["Sıcaklığı 80 °C yap.", (s) => s.T >= 80 && s.x > 0.4, (s) => (s.T = 80)],
      ["Sıcaklığı 5 °C’a indir.", (s) => s.T <= 5 && s.x < 0.35, (s) => (s.T = 5)],
      [
        "25 °C’ta hacmi 25 mL’ye sıkıştır.",
        (s) => s.V <= 25 && s.T >= 20,
        (s) => {
          s.T = 25
          s.V = 25
        },
      ],
    ],
    "Sıcakta koyulaştı, soğukta açıldı; sıkıştırınca NO₂ yüzdesi düştü.",
    "N₂O₄(g) ⇌ 2NO₂(g)   ΔH > 0",
    "Hacim küçülünce denge hangi yöne kayar?",
    ["Mol sayısı az olan yöne", "Mol sayısı çok olan yöne", "Kaymaz"],
    0,
    "N₂O₄ tarafında 1 mol gaz vardır.",
  )
  E_(
    "lah",
    11,
    CE,
    "11.2.7",
    "Kırmızı lahana pH skalası",
    "Doğal indikatörle dört maddeyi sınıflandır.",
    "A:beher1+i_lah:20,B:beher1+i_lah:20,C:beher1+i_lah:20,D:beher1+i_lah:20",
    [
      ["A kabına HCl ekle.", "A+HCl:20"],
      ["B kabına sirke ekle.", "B+Sirke:20"],
      ["C kabına Na₂CO₃ ekle.", "C+Na2CO3a:20"],
      ["D kabına NaOH ekle.", "D+NaOH:20"],
    ],
    "Kırmızı, pembe, yeşilimsi ve sarı renkler oluştu.",
    "",
    "Lahana suyu hangi ortamda sarıdır?",
    ["Kuvvetli asidik", "Nötr", "Kuvvetli bazik"],
    2,
    "Antosiyaninler yüksek pH’ta sarıya döner.",
  )
  E_(
    "kuv",
    11,
    CE,
    "11.2.8–11.2.9",
    "Kuvvetli ve zayıf asit",
    "Aynı derişimde HCl ve asetik asidin pH’ını, iletkenliğini ölç.",
    "A:beher+HClt:100,B:beher+HAct:100",
    [
      ["A’ya pH metre tak.", "A#phm"],
      ["B’ye pH metre tak.", "B#phm"],
      ["A’ya iletkenlik ölçer tak.", "A#ilet"],
      ["B’ye iletkenlik ölçer tak.", "B#ilet"],
    ],
    "HCl pH 1, asetik asit pH 2,9; HCl çok daha iyi iletti.",
    "CH₃COOH ⇌ H⁺ + CH₃COO⁻",
    "Zayıf asit çözeltisi neden az iletir?",
    ["Az iyonlaştığı için", "Derişimi düşük olduğu için", "Renksiz olduğu için"],
    0,
    "Moleküllerin çoğu iyonlaşmadan kalır.",
  )
  E_(
    "tit",
    11,
    CE,
    "11.2.11",
    "Asit-baz titrasyonu",
    "HCl’nin derişimini NaOH ile bul.",
    "A:erlen+HClt:20+H2O:20",
    [
      ["3 damla fenolftalein ekle.", "A+i_ff:3"],
      ["pH metre tak.", "A#phm"],
      ["Büreti NaOH 0,1 M ile doldurup kabın üstüne kur.", "A&NaOHt"],
      ["Musluğu aç; ilk kalıcı pembede kapat (yaklaşık 20 mL).", "A?v.bur&&v.bur.used>=19.7&&v.pH>8.2|open"],
    ],
    "Dönüm noktası 20 mL dolayında: Ma = 0,1 M. “Ölçüm” sekmesinde titrasyon eğrisi var.",
    "Mₐ·Vₐ = M_b·V_b",
    "25 mL asit için 0,1 M bazdan 50 mL harcanırsa asit derişimi?",
    ["0,05 M", "0,1 M", "0,2 M"],
    2,
    "0,1 × 50 / 25 = 0,2 M.",
  )
  E_(
    "tit2",
    11,
    CE,
    "11.2.11",
    "Zayıf asit titrasyonu ve tampon",
    "Asetik asidi NaOH ile titre et.",
    "A:erlen+HAct:20+H2O:20",
    [
      ["3 damla fenolftalein ekle.", "A+i_ff:3"],
      ["pH metre tak.", "A#phm"],
      ["Büreti NaOH 0,1 M ile kur.", "A&NaOHt"],
      ["Yarı noktayı (10 mL) geç.", "A?v.bur&&v.bur.used>=10|open"],
      ["Eşdeğerlik noktasını (20 mL) geç.", "A?v.bur&&v.bur.used>=20.1|open"],
    ],
    "Yarı noktada pH ≈ 4,75 (pKa); eşdeğerlikte pH 7’nin üstünde.",
    "CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O",
    "Eşdeğerlik noktasında pH neden 7’den büyüktür?",
    ["Fazla NaOH vardır", "CH₃COO⁻ zayıf bazdır", "Fenolftalein bazdır"],
    1,
    "Asetat iyonu suyla OH⁻ oluşturur.",
  )
  E_(
    "mide",
    11,
    CE,
    "11.2.12",
    "Mide ilacı deneyi",
    "Antiasitlerin mide asidine etkisini karşılaştır.",
    "A:beher1+HClt:50+i_mo:3,B:beher1+HClt:50+i_mo:3",
    [
      ["A’ya pH metre tak.", "A#phm"],
      ["B’ye pH metre tak.", "B#phm"],
      ["A’ya 0,5 g Mg(OH)₂ ekle.", "A+MgOH2:0.5"],
      ["B’ye 1 g kabartma tozu ekle.", "B+sNaHCO3:1"],
      ["A’yı karıştır.", "A!baget"],
      ["pH 4’ün üstüne çıksın.", "A?v.pH>4"],
    ],
    "İkisi de asidi giderdi; karbonat gaz çıkardı.",
    "Mg(OH)₂ + 2H⁺ → Mg²⁺ + 2H₂O",
    "Karbonatlı ilaç neden şişkinlik yapar?",
    ["Mg²⁺ yüzünden", "CO₂ çıktığı için", "pH düştüğü için"],
    1,
    "Asitle CO₂ gazı oluşur.",
  )
  E_(
    "kcc",
    11,
    CE,
    "11.2.13–11.2.14",
    "Kçç ve ortak iyon etkisi",
    "PbCl₂’yi çöktür, ısıt, sonra ortak iyon ekle.",
    "A:beher1+PbNO3:40",
    [
      ["20 mL NaCl ekle.", "A+NaCl:20"],
      ["Beyaz çökeleği gör.", "A?v.sp.PbCl2>1e-3"],
      ["Isıtıcıya koy.", "A@isitici"],
      ["Çökeleğin bir kısmı çözünsün.", "A?v.T>90"],
      ["Buz banyosunda soğut.", "A@buzbanyo"],
      ["Soğusun.", "A?v.T<30"],
      ["20 mL daha NaCl ekle (ortak iyon Cl⁻).", "A+NaCl:40"],
    ],
    "Sıcaklık çözünürlüğü artırdı, ortak iyon azalttı.",
    "PbCl₂(k) ⇌ Pb²⁺ + 2Cl⁻   Kçç = [Pb²⁺][Cl⁻]²",
    "Ortak iyon Kçç’yi nasıl etkiler?",
    ["Artırır", "Azaltır", "Değiştirmez"],
    2,
    "Kçç yalnız sıcaklıkla değişir.",
  )
  E_(
    "kab",
    11,
    CE,
    "11.2.10",
    "Amonyak ve kompleks iyon",
    "Cu(OH)₂’yi fazla amonyakla çöz.",
    "A:beher1+CuSO4a:10+H2O:20",
    [
      ["5 mL amonyak ekle.", "A+NH3:5"],
      ["Açık mavi çökeleği gör.", "A?v.sp.CuOH>1e-3"],
      ["50 mL daha amonyak ekle.", "A+NH3:55"],
      ["Karıştır.", "A!baget"],
    ],
    "Önce açık mavi çökelek, sonra koyu mavi çözelti oluştu.",
    "Cu²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺",
    "Çökelek neden çözündü?",
    ["Isındığı için", "Cu²⁺ komplekse bağlanıp azaldığı için", "pH düştüğü için"],
    1,
    "Denge çözünme yönüne kaydı.",
  )
  E_(
    "bio",
    11,
    SU,
    "11.3.1",
    "Atıktan yeşil hidrojen",
    "Fermantasyon koşullarını değiştirip en çok H₂’yi bul.",
    "*bioh",
    [
      [
        "Karanlık ortamda, 35 °C’ta meyve kabuğunu 72 saat beklet.",
        (s) => s.v > 130,
        (s) => {
          s.l = "1"
          s.T = 36
          s.d = "1"
          ST.bioh.act(s)
        },
      ],
      [
        "60 °C’ta yeniden dene.",
        (s) => s.T >= 58 && s.t >= 1,
        (s) => {
          s.T = 60
          ST.bioh.act(s)
        },
      ],
    ],
    "35 °C dolayında ve havasız ortamda verim en yüksek.",
    "C₆H₁₂O₆ + 2H₂O → 2CH₃COOH + 2CO₂ + 4H₂",
    "Yüksek sıcaklıkta verim neden düştü?",
    ["Enzimler bozulduğu için", "Basınç arttığı için", "Atık bittiği için"],
    0,
    "Bakteri enzimleri ısıya duyarlıdır.",
  )
  E_(
    "mpl",
    11,
    SU,
    "11.3.3",
    "Mikroplastik ayırma",
    "Tuzla yoğunluğu artırıp plastikleri yüzdür.",
    "*mplas",
    [
      [
        "Tuzsuz suda karıştır.",
        (s) => (s.a1 = s.a1 || (s.s == 0 && s.t >= 1 && s.tch)),
        (s) => {
          s.s = 0
          s.t = 0
          s.tch = 1
        },
      ],
      [
        "Tuzu 30 g yap ve karıştır.",
        (s) => s.s >= 30 && s.t >= 1,
        (s) => {
          s.s = 30
          s.t = 0
        },
      ],
    ],
    "Tuzlu suda PS ve naylon da yüzdü; PET ve PVC battı.",
    "d = m / V",
    "PET’i yüzdürmek için ne gerekir?",
    ["Daha yoğun bir çözelti", "Daha sıcak su", "Daha çok karıştırma"],
    0,
    "Çözelti yoğunluğu 1,38 g/mL’yi geçmelidir.",
  )
  // ---- 12 ----
  E_(
    "zncu",
    12,
    ET,
    "12.1.1",
    "Çinko ile bakır(II) nitrat",
    "Metalin üstünde ne birikiyor?",
    "A:beher1+CuNO3:50",
    [
      ["3 g çinko levha koy.", "A+Zn:3"],
      ["Bakır biriksin, mavi renk açılsın.", "A?v.sp.Cus>.005"],
    ],
    "Çinko çözündü, kızıl bakır birikti, mavi renk açıldı.",
    "Zn(k) + Cu²⁺(suda) → Zn²⁺(suda) + Cu(k)",
    "İndirgen hangisidir?",
    ["Zn", "Cu²⁺", "NO₃⁻"],
    0,
    "Zn elektron verir ve yükseltgenir.",
  )
  E_(
    "cuag",
    12,
    ET,
    "12.1.1",
    "Gümüş ağacı",
    "Bakır teli gümüş nitrata daldır.",
    "A:beher1+AgNO3:50",
    [
      ["1 g bakır tel koy.", "A+Cu:1"],
      ["Gümüş kristalleri büyüsün.", "A?v.sp.Ags>.001"],
    ],
    "Tel üstünde iğne gümüş kristalleri, çözeltide mavi Cu²⁺.",
    "Cu(k) + 2Ag⁺(suda) → Cu²⁺(suda) + 2Ag(k)",
    "Çözelti neden mavileşti?",
    ["Ag⁺ mavi olduğu için", "Cu²⁺ oluştuğu için", "NO₃⁻ yüzünden"],
    1,
    "Bakır yükseltgenerek çözeltiye geçti.",
  )
  E_(
    "akt",
    12,
    ET,
    "12.1.2",
    "Aktiflik sıralaması",
    "Dört metal-tuz çiftini mikro ölçekte dene.",
    "A:tup+CuSO4a:10,B:tup+ZnSO4:10,C:tup+PbNO3:10,D:tup+AgNO3:10",
    [
      ["A tüpüne (Cu²⁺) demir çivi at.", "A+Fe:0.5"],
      ["B tüpüne (Zn²⁺) bakır tel at.", "B+Cu:0.5"],
      ["C tüpüne (Pb²⁺) çinko at.", "C+Zn:0.5"],
      ["D tüpüne (Ag⁺) bakır tel at.", "D+Cu:0.5"],
      ["D tüpünde gümüş biriksin.", "D?v.sp.Ags>1e-4"],
    ],
    "A, C ve D’de tepkime oldu, B’de olmadı.",
    "Aktiflik: Zn > Fe > Pb > Cu > Ag",
    "B tüpünde neden tepkime olmadı?",
    ["Cu, Zn’den pasif olduğu için", "Çözelti seyreltik olduğu için", "Zn²⁺ renksiz olduğu için"],
    0,
    "Pasif metal, aktif metalin iyonunu indirgeyemez.",
  )
  E_(
    "gal",
    12,
    ET,
    "12.1.3–12.1.4",
    "Zn–Cu galvanik hücresi",
    "Pili kur, tuz köprüsünü çıkar, elektrodu değiştir.",
    "*galvan",
    [
      [
        "Zn–Cu pilinin gerilimini oku (1,10 V).",
        (s) => s.a == "Zn" && s.b == "Cu" && s.E > 1.05,
        (s) => {
          s.a = "Zn"
          s.b = "Cu"
          s.k = "1"
          s.ca = s.cb = 0
        },
      ],
      ["Tuz köprüsünü çıkar.", see("k", "0"), (s) => (s.k = "0")],
      [
        "Köprüyü tak, sağ elektrodu Ag yap.",
        (s) => s.k == "1" && s.b == "Ag" && s.E > 1.5,
        (s) => {
          s.k = "1"
          s.b = "Ag"
          s.w = 0
        },
      ],
    ],
    "Köprü çıkınca gerilim sıfırlandı; Zn–Ag pili 1,56 V verdi.",
    "E°hücre = E°katot − E°anot",
    "Elektronlar hangi yönde akar?",
    ["Katottan anoda", "Anottan katoda", "Tuz köprüsünden"],
    1,
    "Dış devrede anottan katoda akarlar.",
  )
  E_(
    "ner",
    12,
    ET,
    "12.1.5",
    "Pil gerilimini etkileyen faktörler",
    "Derişimi ve sıcaklığı değiştir.",
    "*galvan",
    [
      [
        "Sol (Zn²⁺) derişimini en aza indir.",
        (s) => s.ca <= -4 && s.k == "1",
        (s) => {
          s.k = "1"
          s.ca = -4
        },
      ],
      [
        "Bu kez sağ (Cu²⁺) derişimini en aza indir, solu 1 M yap.",
        (s) => s.cb <= -4 && s.ca >= 0,
        (s) => {
          s.ca = 0
          s.cb = -4
        },
      ],
      ["Sıcaklığı 70 °C yap.", (s) => s.T >= 70, (s) => (s.T = 70)],
    ],
    "Anot derişimi azalınca gerilim arttı, katot derişimi azalınca düştü.",
    "E = E° − (RT/nF) ln Q",
    "Derişim pilinde gerilim ne zaman sıfır olur?",
    ["Derişimler eşitlenince", "Elektrot büyüyünce", "Köprü takılınca"],
    0,
    "Q = 1 olur.",
  )
  E_(
    "hof",
    12,
    ET,
    "12.1.6–12.1.7",
    "Suyun elektrolizi",
    "Hofmann voltametresinde gaz hacimlerini karşılaştır.",
    "*hofman",
    [
      [
        "Gerilimi 8 V’un üstüne çıkar.",
        (s) => s.m == "su" && s.U >= 8,
        (s) => {
          s.m = "su"
          s.U = 9
        },
      ],
      ["H₂ hacmi 60 mL olsun.", (s) => s.m == "su" && s.h >= 60, (s) => (s.U = 12)],
    ],
    "H₂ hacmi O₂’nin iki katı.",
    "2H₂O(s) → 2H₂(g) + O₂(g)",
    "Hangi elektrotta O₂ çıkar?",
    ["Katot", "Anot", "İkisinde"],
    1,
    "Anotta yükseltgenme olur.",
  )
  E_(
    "eri",
    12,
    ET,
    "12.1.6",
    "Ergimiş tuzların elektrolizi",
    "NaCl ve PbBr₂ eriyiklerinden metal elde et.",
    "*hofman",
    [
      [
        "Ergimiş NaCl’yi seç, sodyum toplansın.",
        (s) => (s.e1 = s.e1 || (s.m == "nacl" && s.h > 30)),
        (s) => {
          s.m = "nacl"
          s.U = 10
          s.h = 0
        },
      ],
      [
        "Ergimiş PbBr₂’yi dene.",
        (s) => s.m == "pbbr" && s.h > 30,
        (s) => {
          s.m = "pbbr"
          s.U = 10
          s.h = 0
        },
      ],
    ],
    "Katotta metal, anotta halojen oluştu.",
    "2NaCl(s) → 2Na(s) + Cl₂(g)",
    "Sulu NaCl elektrolizinde katotta neden Na oluşmaz?",
    ["Na⁺ yoktur", "Su daha kolay indirgenir", "Cl₂ engeller"],
    1,
    "Suyun indirgenme potansiyeli daha yüksektir.",
  )
  E_(
    "elk",
    12,
    ET,
    "12.1.6",
    "CuCl₂ çözeltisinin elektrolizi",
    "Kendi elektroliz düzeneğini kur.",
    "A:beher+CuCl2:100",
    [
      ["DC güç kaynağını bağla.", "A#guc"],
      ["Katotta bakır biriksin.", "A?v.sp.Cus>.003"],
    ],
    "Katotta kızıl bakır, anotta klor gazı.",
    "CuCl₂(suda) → Cu(k) + Cl₂(g)",
    "Mavi renk zamanla neden açılır?",
    ["Su buharlaştığı için", "Cu²⁺ derişimi azaldığı için", "Cl⁻ arttığı için"],
    1,
    "Cu²⁺ katotta indirgenir.",
  )
  E_(
    "kap",
    12,
    ET,
    "12.1.8",
    "Anahtarı bakırla kapla",
    "Akım ve sürenin birikime etkisini ölç.",
    "*kapla",
    [
      [
        "1 A akımı 20 dakika ver.",
        (s) => (s.k1 = s.k1 || (s.t >= 1 && s.g > 0.3)),
        (s) => {
          s.m = "Cu"
          s.I = 1
          s.d = 20
          ST.kapla.act(s)
        },
      ],
      [
        "Akımı 2 A yapıp yeniden dene.",
        (s) => s.I >= 2 && s.t >= 1,
        (s) => {
          s.I = 2
          ST.kapla.act(s)
        },
      ],
    ],
    "Akım iki katına çıkınca biriken kütle iki katına çıktı.",
    "m = M·I·t / (n·F)",
    "Kaplanacak cisim nereye bağlanır?",
    ["Anoda", "Katoda", "Tuz köprüsüne"],
    1,
    "İndirgenme katotta olur.",
  )
  E_(
    "kor",
    12,
    ET,
    "12.1.9",
    "Çiviler neden paslanır?",
    "Altı farklı ortamı 14 gün izle.",
    "*koroz",
    [["Süreyi 14 güne getir.", (s) => s.d >= 14 && s.s > 12.5, (s) => (s.d = 14)]],
    "Tuzlu su paslanmayı hızlandırdı, çinko demiri korudu.",
    "4Fe + 3O₂ + 2nH₂O → 2Fe₂O₃·nH₂O",
    "Gemi gövdelerine neden Zn blok takılır?",
    ["Hafiflik için", "Kurban anot olarak", "Renk için"],
    1,
    "Zn demirden önce yükseltgenir.",
  )
  E_(
    "mno",
    12,
    ET,
    "12.1.1",
    "Redoks titrasyonu: KMnO₄",
    "Fe²⁺ derişimini mor rengin kalıcı olduğu noktadan bul.",
    "A:erlen+FeSO4:20+H2SO4:10",
    [
      ["Büreti KMnO₄ 0,02 M ile kur.", "A&KMnO4a"],
      ["Musluğu aç, kalıcı pembede kapat (yaklaşık 20 mL).", "A?v.bur&&v.bur.used>=20.1|open"],
    ],
    "KMnO₄ kendi indikatörüdür: ilk fazla damla pembe bırakır.",
    "MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O",
    "Mn’nin yükseltgenme basamağı nasıl değişir?",
    ["+7 → +2", "+2 → +7", "+7 → +4"],
    0,
    "5 elektron alır.",
  )
  E_(
    "geo",
    12,
    CE,
    "12.2.1–12.2.3",
    "Hibritleşme ve molekül geometrisi",
    "Altı temel molekülü üç boyutta incele.",
    "*mol",
    [
      [
        "BeH₂, BF₃, CH₄, NH₃ ve H₂O’yu aç.",
        (s) => ["BeH2", "BF3", "CH4", "NH3", "H2O"].every((k) => s.seen[k]),
        (s) => {
          for (const k of ["BeH2", "BF3", "CH4", "NH3", "H2O"]) s.seen[k] = 1
          s.m = "CH4"
        },
      ],
      ["CO₂’deki π bağlarını say.", see("m", "CO2"), (s) => (s.m = "CO2")],
    ],
    "sp doğrusal, sp² üçgen düzlem, sp³ dörtyüzlü yerleşim verir.",
    "",
    "H₂O’nun bağ açısı neden 109,5°’den küçüktür?",
    ["H küçük olduğu için", "Ortaklanmamış çiftler daha çok ittiği için", "O ağır olduğu için"],
    1,
    "İki ortaklanmamış çift bağları sıkıştırır.",
  )
  E_(
    "org",
    12,
    CE,
    "12.2.5–12.2.11",
    "Organik moleküller ve izomerler",
    "Hidrokarbonları ve fonksiyonel grupları karşılaştır.",
    "*mol",
    [
      [
        "Bütan ve 2-metilpropanı aç (yapı izomeri).",
        (s) => s.seen.butan && s.seen.izob,
        (s) => {
          s.seen.butan = 1
          s.m = "izob"
        },
      ],
      [
        "cis- ve trans-2-büteni aç.",
        (s) => s.seen.cis && s.seen.trans,
        (s) => {
          s.seen.trans = 1
          s.m = "cis"
        },
      ],
      [
        "Etanol ve dimetil eteri aç (fonksiyonel grup izomeri).",
        (s) => s.seen.etol && s.seen.eter,
        (s) => {
          s.seen.etol = 1
          s.m = "eter"
        },
      ],
    ],
    "Aynı molekül formülü farklı yapılar oluşturabilir.",
    "C₂H₆O: etanol ve dimetil eter",
    "cis-trans izomerliği için ne gerekir?",
    ["Tekli bağ", "Dönemeyen C=C ve her C’de farklı iki grup", "Aromatik halka"],
    1,
    "Çift bağ etrafında serbest dönme yoktur.",
  )
  E_(
    "kri",
    12,
    CE,
    "12.2.2",
    "Elmas, grafit ve tuz",
    "Kristal örgüleri döndürerek incele.",
    "*mol",
    [
      ["Elması aç.", see("m", "elmas"), (s) => (s.m = "elmas")],
      ["Grafiti aç.", see("m", "grafit"), (s) => (s.m = "grafit")],
      ["NaCl kristalini aç.", see("m", "NaCl"), (s) => (s.m = "NaCl")],
    ],
    "Elmasta sp³ ağ, grafitte sp² katmanlar, tuzda iyon örgüsü var.",
    "",
    "Grafit neden elektriği iletir?",
    ["İyon içerdiği için", "Hibritleşmeye katılmayan p elektronları dolaştığı için", "Metal olduğu için"],
    1,
    "Katman boyunca delokalize elektron vardır.",
  )
  E_(
    "gra",
    12,
    CE,
    "12.2.3",
    "Kurşun kalemden grafen",
    "Bant yöntemiyle tek katmana in.",
    "*grafen",
    [
      [
        "Tek katman kalana kadar soy.",
        (s) => s.n == 1,
        (s) => {
          s.n = 1
          s.k = 8
          s.a = 0
        },
      ],
    ],
    "Her soymada katman sayısı yaklaşık yarıya indi.",
    "",
    "Grafen kaç atom kalınlığındadır?",
    ["1", "2", "100"],
    0,
    "Tek katman karbon atomudur.",
  )
  E_(
    "doy",
    12,
    CE,
    "12.2.8",
    "Doymamışlık testi",
    "Hekzan ve hekzeni bromlu suyla ayırt et.",
    "A:tup+Br2w:8,B:tup+Br2w:8,C:tup+KMnO4a:3+H2O:5",
    [
      ["A tüpüne hekzan ekle.", "A+Hex:5"],
      ["A’yı karıştır.", "A!baget"],
      ["B tüpüne 1-hekzen ekle.", "B+Hexe:5"],
      ["B’yi karıştır.", "B!baget"],
      ["C tüpüne (KMnO₄) 1-hekzen ekle.", "C+Hexe:5"],
      ["C’yi karıştır.", "C!baget"],
    ],
    "Hekzen bromun ve permanganatın rengini giderdi, hekzan gidermedi.",
    "C₆H₁₂ + Br₂ → C₆H₁₂Br₂",
    "Hangi bileşik bromlu suyu renksizleştirir?",
    ["Propan", "Eten", "Siklohekzan"],
    1,
    "π bağına katılma tepkimesi verir.",
  )
  E_(
    "alky",
    12,
    CE,
    "12.2.12",
    "Alkollerin yanma ısısı",
    "Aynı karbon sayılı alkolleri karşılaştır.",
    "*yakma",
    [
      [
        "1-Propanolü yak.",
        (s) => s.rec.pro,
        (s) => {
          s.l = "pro"
          ST.yakma.act(s)
        },
      ],
      [
        "2-Propanolü yak.",
        (s) => s.rec.pr2,
        (s) => {
          s.l = "pr2"
          ST.yakma.act(s)
        },
      ],
      [
        "1-Bütanolü yak.",
        (s) => s.rec.but,
        (s) => {
          s.l = "but"
          ST.yakma.act(s)
        },
      ],
    ],
    "Karbon sayısı artınca gram başına enerji arttı; izomerler birbirine yakın.",
    "2C₃H₇OH + 9O₂ → 6CO₂ + 8H₂O",
    "Tam yanma ürünleri nelerdir?",
    ["C ve H₂", "CO₂ ve H₂O", "CO ve O₂"],
    1,
    "Yeterli oksijende tam yanma olur.",
  )
  E_(
    "yak",
    12,
    CE,
    "12.2.12",
    "Alev renkleri: metanol, etanol, hekzan",
    "Yanma alevlerini tezgâhta karşılaştır.",
    "A:kapsul+MeOH:20,B:kapsul+EtOH:20,C:kapsul+Hex:20",
    [
      ["A’yı yak.", "A!cakmak"],
      ["B’yi yak.", "B!cakmak"],
      ["C’yi yak.", "C!cakmak"],
      ["Battaniyeyle C’yi söndür.", "C!ortu"],
    ],
    "Alkoller mavimsi, hekzan sarı alevle yandı.",
    "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O",
    "Hekzan alevi neden sarıdır?",
    ["Kor hâlindeki is tanecikleri yüzünden", "Metal içerdiği için", "Soğuk yandığı için"],
    0,
    "Karbon oranı yüksek olduğundan is oluşur.",
  )
  E_(
    "oks",
    12,
    CE,
    "12.2.9",
    "Etanolün yükseltgenmesi",
    "Dikromatla alkolü tanı (alkolmetre ilkesi).",
    "A:tup+K2Cr2O7a:8+H2SO4:8",
    [
      ["5 mL etanol ekle.", "A+EtOH:5"],
      ["Su banyosuna koy.", "A@subanyo"],
      ["Yeşil renk oluşsun.", "A?v.sp.Cr3>5e-4"],
    ],
    "Turuncu yeşile döndü: Cr(VI) → Cr(III).",
    "3C₂H₅OH + 2Cr₂O₇²⁻ + 16H⁺ → 3CH₃COOH + 4Cr³⁺ + 11H₂O",
    "Tersiyer alkol bu testi verir mi?",
    ["Evet, daha hızlı", "Hayır, kolay yükseltgenmez", "Yalnız soğukta"],
    1,
    "–OH bağlı karbonda H yoktur.",
  )
  E_(
    "feh",
    12,
    CE,
    "12.2.9",
    "Fehling testi",
    "İndirgen şekeri kiremit kırmızısıyla tanı.",
    "A:tup+Feh:10",
    [
      ["5 mL glikoz çözeltisi ekle.", "A+Glua:5"],
      ["Su banyosuna koy.", "A@subanyo"],
      ["Kırmızı çökelek oluşsun.", "A?v.sp.Cu2O>3e-4"],
    ],
    "Mavi çözelti Cu₂O nedeniyle kiremit kırmızısı oldu.",
    "RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O(k) + 3H₂O",
    "Hangi grup bu testi verir?",
    ["Keton", "Aldehit", "Eter"],
    1,
    "Aldehitler yükseltgenir, ketonlar vermez.",
  )
  E_(
    "tol",
    12,
    CE,
    "12.2.9",
    "Gümüş ayna (Tollens)",
    "Tüpün içini gümüşle kapla.",
    "A:tup+AgNO3:8",
    [
      ["5 mL amonyak ekle.", "A+NH3:5"],
      ["5 mL glikoz çözeltisi ekle.", "A+Glua:5"],
      ["Su banyosuna koy.", "A@subanyo"],
      ["Ayna oluşsun.", "A?v.mirror>.6"],
    ],
    "Tüp duvarında parlak gümüş ayna oluştu. Gerçekte çözelti bekletilmez, hemen atık kabına alınır.",
    "2[Ag(NH₃)₂]⁺ + RCHO + 3OH⁻ → 2Ag + RCOO⁻ + 4NH₃ + 2H₂O",
    "Ag⁺ ne oldu?",
    ["Yükseltgendi", "İndirgendi", "Çöktü ama değişmedi"],
    1,
    "Ag⁺ elektron alarak Ag oldu.",
  )
  E_(
    "est",
    12,
    CE,
    "12.2.10",
    "Ester sentezi",
    "Etanol ve asetik asitten meyve kokulu ester elde et.",
    "A:beher1+HAc:20+EtOH:20",
    [
      ["5 mL derişik H₂SO₄ ekle.", "A+H2SO4c:5"],
      ["Su banyosuna koy.", "A@subanyo"],
      ["Üstte ester fazı oluşsun.", "A?v.sp.EtAc>.01"],
    ],
    "Etil asetat ayrı faz oluşturdu.",
    "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O",
    "H₂SO₄’ün görevi nedir?",
    ["Girenlerden biri", "Katalizör ve su çekici", "İndikatör"],
    1,
    "Dengeyi ester yönüne kaydırır.",
  )
  E_(
    "sab",
    12,
    CE,
    "12.2.9",
    "Sabun yapımı",
    "Zeytinyağını bazla sabunlaştır.",
    "A:beher+Oil:20",
    [
      ["50 mL NaOH ekle.", "A+NaOH:50"],
      ["Isıtıcıya koy.", "A@isitici"],
      ["Yağ sabuna dönüşsün.", "A?v.sp.Soap>.02"],
      ["20 mL NaCl ekle (tuzla ayırma).", "A+NaCl:20"],
    ],
    "Yağ tabakası kayboldu, sabun ve gliserin oluştu.",
    "yağ + 3NaOH → 3RCOONa + gliserin",
    "Sabunun kir çıkarması neye bağlıdır?",
    ["Polar baş ve apolar kuyruğa", "Yüksek pH’a", "Rengine"],
    0,
    "Apolar kuyruk yağa, polar baş suya tutunur.",
  )
  E_(
    "kar",
    12,
    CE,
    "12.2.4",
    "Kara yılan: şeker ve sülfürik asit",
    "Derişik H₂SO₄’ün su çekici özelliğini gör.",
    "A:beher1+sSuc:20",
    [
      ["Çeker ocağı aç.", "A?safe.ceker|ceker"],
      ["20 mL derişik H₂SO₄ ekle.", "A+H2SO4c:20"],
      ["Karbon sütunu yükselsin.", "A?v.sp.C>.2"],
    ],
    "Şekerden su ayrıldı, geriye karbon kaldı.",
    "C₁₂H₂₂O₁₁ → 12C + 11H₂O",
    "Bu deney şekerde hangi elementi gösterir?",
    ["Karbon", "Azot", "Kükürt"],
    0,
    "Siyah kalıntı karbondur.",
  )
  E_(
    "maya",
    12,
    CE,
    "12.2.9",
    "Mayalanma: etanol üretimi",
    "Maya şekeri etanole ve CO₂’ye dönüştürsün.",
    "A:erlen+H2Oh:40+H2O:80",
    [
      ["5 g glikoz ekle.", "A+sGlu:5"],
      ["3 g maya ekle.", "A+Maya:3"],
      ["Balonu tak.", "A#balonl"],
      ["Balon şişsin.", "A?(v.gas.CO2||0)>.008"],
    ],
    "CO₂ balonu şişirdi, ortamda etanol oluştu.",
    "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂",
    "Su 90 °C olsaydı ne olurdu?",
    ["Daha hızlı şişerdi", "Maya ölür, şişmezdi", "H₂ çıkardı"],
    1,
    "Enzimler bozulur.",
  )
  E_(
    "kaz",
    12,
    SU,
    "12.3.2",
    "Sütten plastik",
    "Kazeini asitle çöktür ve süz.",
    "A:beher+Sut:100,B:beher",
    [
      ["Isıtıcıya koy, 50 °C olsun.", "A@isitici"],
      ["Isınsın.", "A?v.T>50"],
      ["20 mL sirke ekle.", "A+Sirke:20"],
      ["Pıhtılar oluşsun.", "A?v.sp.Curd>2"],
      ["B kabına huni tak.", "B#huni"],
      ["A’yı süz.", "A>B"],
    ],
    "Pıhtı şekillendirilip kurutulunca sert, biyobozunur plastik olur.",
    "",
    "Kazein pıhtısı neden oluştu?",
    ["pH izoelektrik noktaya düştüğü için", "Su kaynadığı için", "Yağ donduğu için"],
    0,
    "pH 4,6 dolayında proteinler çöker.",
  )
  E_(
    "bip",
    12,
    SU,
    "12.3.2",
    "Nişastadan biyoplastik",
    "Gliserin ve sirke oranını ayarla, filmi test et.",
    "*biyop",
    [
      [
        "Karışımı pişir ve kurut.",
        (s) => s.st >= 2,
        (s) => {
          s.st = 1
          s.p = 0
        },
      ],
      [
        "Çekme testini yap.",
        (s) => (s.c1 = s.c1 || (s.st == 3 && s.p > 0.9)),
        (s) => {
          s.st = 3
          s.p = 0
        },
      ],
      [
        "Toprağa göm ve 30 gün bekle.",
        (s) => s.st == 4 && s.p > 0.95,
        (s) => {
          s.st = 4
          s.p = 0
        },
      ],
    ],
    "Gliserin esneklik kattı; biyoplastik toprakta parçalandı.",
    "",
    "Gliserinin görevi nedir?",
    ["Katalizör", "Plastikleştirici", "Renklendirici"],
    1,
    "Zincirler arasına girip esneklik sağlar.",
  )
  E_(
    "dss",
    12,
    SU,
    "12.3.1",
    "Böğürtlen boyalı güneş pili",
    "Boyaların verimini karşılaştır.",
    "*dssc",
    [
      [
        "Böğürtleni 700 W/m² üstünde dene.",
        (s) => s.l == "bog" && s.P >= 700,
        (s) => {
          s.l = "bog"
          s.P = 800
        },
      ],
      [
        "En az üç farklı boya dene.",
        (s) => new Set(Object.keys(s.rec).map((k) => k.slice(0, 3))).size >= 3,
        (s) => {
          for (const k in DY) s.rec[k + "0"] = [DY[k][0], DY[k][1]]
        },
      ],
      ["Ag nanoparçacık ekle.", see("np", "1"), (s) => (s.np = "1")],
    ],
    "Antosiyaninli böğürtlen TiO₂’ye iyi bağlandığı için en yüksek verimi verdi (örnek değerler).",
    "",
    "Boyanın görevi nedir?",
    ["Işığı soğurup elektron vermek", "Akımı kesmek", "Camı ısıtmak"],
    0,
    "Uyarılan elektron TiO₂’ye geçer.",
  )

  // Yeni deneyler
  const has = (o, n) => Object.keys(o || {}).length >= n
  const SPK = "Spektroskopi ve ölçüm",
    AYR = "Ayırma ve saflaştırma",
    MAL = "Malzeme ve ısıl analiz",
    ANL = "Nicel analiz"
  // ---- 9 ----
  E_(
    "met",
    9,
    ET,
    "9.1.8",
    "Metal koleksiyonu",
    "Periyodik tablodaki 74 metalin katı hâlini incele, özelliklerini sına.",
    "*metal",
    [
      [
        "Tablodan en az 6 farklı metale dokun.",
        (s) => has(s.seen, 6),
        (s) => {
          for (const k of ["Au", "Fe", "Cu", "Hg", "Na", "W", "Bi"]) s.seen[k] = 1
          s.s = "Bi"
        },
      ],
      [
        "Demiri seçip mıknatısla sına.",
        (s) => s.ts.Femik,
        (s) => {
          s.s = "Fe"
          s.t = "mik"
          s.a = 0
          s.ts.Femik = 1
        },
      ],
      [
        "Sodyumu seçip suya at.",
        (s) => s.ts.Nasu,
        (s) => {
          s.s = "Na"
          s.t = "su"
          s.a = 0
          s.ts.Nasu = 1
        },
      ],
      [
        "Galyumu ısıt.",
        (s) => s.ts.Gaisi,
        (s) => {
          s.s = "Ga"
          s.t = "isi"
          s.a = 0
          s.ts.Gaisi = 1
        },
      ],
    ],
    "Metaller parlaktır, iletkendir ve çoğu dövülebilir; ama yoğunluk, erime noktası ve etkinlikleri çok farklıdır.",
    "",
    "Oda sıcaklığında sıvı olan metal hangisidir?",
    ["Kurşun", "Cıva", "Çinko"],
    1,
    "Cıvanın erime noktası −38,8 °C’tur.",
  )
  E_(
    "toa",
    9,
    ET,
    "9.1.8",
    "Toprak alkali metaller suda",
    "Mg, Ca, Sr ve Ba’nın suyla tepkimesini karşılaştır.",
    "A:beher1+H2O:60+i_ff:3,B:beher1+H2O:60+i_ff:3,C:beher1+H2O:60+i_ff:3,D:beher1+H2O:60+i_ff:3",
    [
      ["A kabına 0,25 g magnezyum şerit ekle.", "A+Mg:0.25"],
      ["B kabına 0,5 g kalsiyum ekle.", "B+Ca:0.5"],
      ["C kabına 0,2 g stronsiyum ekle.", "C+mSr:0.2"],
      ["D kabına 0,2 g baryum ekle.", "D+mBa:0.2"],
      ["Tepkimeler ilerlesin.", "B?v.pH>11"],
    ],
    "Mg soğuk suda belirgin tepki vermedi; Ca, Sr ve Ba giderek hızlanan tepkimeyle H₂ çıkardı ve suyu pembeye çevirdi.",
    "Ca(k) + 2H₂O(s) → Ca(OH)₂(suda) + H₂(g)",
    "2A grubunda aşağı inildikçe metalik etkinlik nasıl değişir?",
    ["Azalır", "Artar", "Değişmez"],
    1,
    "Atom yarıçapı büyür, değerlik elektronları daha kolay verilir.",
  )
  E_(
    "ruth",
    9,
    ET,
    "9.1.4",
    "Rutherford altın levha deneyi",
    "Alfa tanecikleriyle atomun içini keşfet.",
    "*ruth",
    [
      [
        "En az 300 taneciğin levhadan geçişini izle.",
        (s) => s.n >= 300,
        (s) => {
          s.n = 320
          s.big = 3
        },
      ],
      [
        "Üzümlü kek modelini seç, geri sapma var mı bak.",
        (s) => s.m == "t" && s.n > 60,
        (s) => {
          s.m = "t"
          s.n = 80
          s.big = 0
          s.mk = []
        },
      ],
    ],
    "Taneciklerin çoğu düz geçti, çok azı geri döndü. Atomun kütlesi ve pozitif yükü küçücük bir çekirdektedir.",
    "",
    "Alfa taneciklerinin çoğu neden sapmadan geçti?",
    ["Altın yumuşak olduğu için", "Atomun büyük kısmı boşluk olduğu için", "Alfa yüksüz olduğu için"],
    1,
    "Çekirdek, atomun yaklaşık on binde biri çapındadır.",
  )
  E_(
    "katot",
    9,
    ET,
    "9.1.4",
    "Katot ışınları ve elektronun keşfi",
    "Işını elektrik ve manyetik alanla saptır.",
    "*katot",
    [
      ["Levha gerilimini en az 150 V yap.", (s) => Math.abs(s.U) >= 150, (s) => (s.U = 200)],
      [
        "Manyetik alanı ayarlayıp ışını yeniden düz hâle getir.",
        (s) => Math.abs(s.U) >= 150 && Math.abs(s.f) < 0.05,
        (s) => {
          s.U = 200
          s.B = 2
          s.f = 0
        },
      ],
      ["Katot metalini değiştir.", (s) => s.g != "Al", (s) => (s.g = "Fe")],
    ],
    "Işın pozitif levhaya saptı ve metal değişse de aynı kaldı: elektron bütün atomlarda bulunur.",
    "e/m = 1,76 × 10¹¹ C/kg",
    "Katot ışınları neden pozitif levhaya sapar?",
    ["Nötr oldukları için", "Negatif yüklü oldukları için", "Işık oldukları için"],
    1,
    "Katot ışınları elektron demetidir.",
  )
  E_(
    "milli",
    9,
    ET,
    "9.1.4",
    "Elektronun yükü: Millikan",
    "Yağ damlasını havada asılı tut ve yükünü bul.",
    "*milli",
    [
      [
        "Gerilimi ayarlayıp bir damlayı durdur ve kaydet.",
        (s) => s.rec.length >= 1,
        (s) => {
          s.V = ST.milli.V0(s)
          s.rec.push(s.q)
        },
      ],
      [
        "Yeni damlalarla en az 3 ölçüm yap.",
        (s) => s.rec.length >= 3,
        (s) => {
          while (s.rec.length < 3) s.rec.push(1 + s.rec.length * 2)
          s.V = ST.milli.V0(s)
        },
      ],
    ],
    "Bütün damlaların yükü 1,602 × 10⁻¹⁹ C’un tam katı çıktı.",
    "q = m·g·d / U",
    "Ölçülen yükler neden hep aynı sayının katıdır?",
    ["Damlalar eşit olduğu için", "Yük, elektronun yükünden küçük olamadığı için", "Gerilim sabit olduğu için"],
    1,
    "Yük kuantumludur: en küçük parçası elektronun yüküdür.",
  )
  E_(
    "izo",
    9,
    ET,
    "9.1.3",
    "İzotoplar ve ortalama atom kütlesi",
    "Kütle spektrometresinde izotopları ayır.",
    "*kutle",
    [
      [
        "Klorun iki izotopunu da dedektöre düşür.",
        (s) => s.e == "Cl" && s.rec[35] && s.rec[37],
        (s) => {
          s.e = "Cl"
          s.rec = { 35: 1, 37: 1 }
        },
      ],
      [
        "Başka bir element seç ve izotoplarını bul.",
        (s) => s.e != "Cl" && MSD[s.e][1].every((q) => s.rec[q[0]]),
        (s) => {
          s.e = "Cu"
          s.rec = { 63: 1, 65: 1 }
        },
      ],
    ],
    "Hafif izotop manyetik alanda daha çok büküldü. Ortalama atom kütlesi, bolluklarla ağırlıklı ortalamadır.",
    "Ā = Σ (izotop kütlesi × bolluk)",
    "Klorun atom kütlesi neden 35,45’tir?",
    ["Yarım nötronu olduğu için", "İki izotopun ağırlıklı ortalaması olduğu için", "Ölçüm hatası olduğu için"],
    1,
    "³⁵Cl yaklaşık %76, ³⁷Cl yaklaşık %24 bulunur.",
  )
  E_(
    "renk",
    9,
    ET,
    "9.1.8",
    "Geçiş metali iyonlarının renkleri",
    "Altı metal iyonunun rengini yan yana gör.",
    "A:tup+H2O:4,B:tup+H2O:4,C:tup+H2O:4,D:tup+H2O:4,E:tup+H2O:4,F:tup+H2O:4",
    [
      ["A tüpüne bakır(II) sülfat ekle.", "A+CuSO4a:8"],
      ["B tüpüne nikel(II) sülfat ekle.", "B+NiSO4:8"],
      ["C tüpüne kobalt(II) klorür ekle.", "C+CoCl2a:8"],
      ["D tüpüne demir(III) klorür ekle.", "D+FeCl3a:8"],
      ["E tüpüne krom(III) klorür ekle.", "E+CrCl3a:8"],
      ["F tüpüne çinko sülfat ekle.", "F+ZnSO4:8"],
    ],
    "Cu²⁺ mavi, Ni²⁺ yeşil, Co²⁺ pembe, Fe³⁺ sarı, Cr³⁺ koyu yeşil-menekşe, Zn²⁺ renksiz çıktı.",
    "",
    "Zn²⁺ çözeltisi neden renksizdir?",
    ["d orbitali tam dolu olduğu için", "Çinko metal olmadığı için", "Suda çözünmediği için"],
    0,
    "Dolu d¹⁰ düzeninde görünür ışığı soğuracak d–d geçişi yoktur.",
  )
  E_(
    "flo",
    9,
    ET,
    "9.1.4",
    "Tonik suyu neden parlar? Floresans",
    "UV ışıkla uyarılan elektronların yaydığı ışığı izle.",
    "A:beher1+Tonik:60,B:beher1+H2O:60,C:beher1+H2O:50",
    [
      ["C kabına 10 mL fluoresein ekle.", "C+Fluo:10"],
      ["Işığı kapat.", "A?safe.isikk|isikk"],
      ["A kabına UV ışık tut.", "A!uv"],
      ["B kabına UV ışık tut.", "B!uv"],
      ["C kabına UV ışık tut.", "C!uv"],
    ],
    "Kinin mavi, fluoresein yeşil parladı; saf su parlamadı.",
    "UV foton → uyarılmış elektron → görünür ışık + ısı",
    "Floresansta yayılan ışığın enerjisi soğurulandan neden küçüktür?",
    ["Enerjinin bir kısmı ısıya dönüştüğü için", "Işık yavaşladığı için", "Su soğuk olduğu için"],
    0,
    "Bu yüzden görünmeyen UV, daha uzun dalga boylu görünür ışığa dönüşür.",
  )
  E_(
    "foto",
    9,
    ET,
    "9.1.4",
    "Işıkla kararma: fotoğrafın kimyası",
    "Gümüş klorüre UV ışık tut.",
    "A:beher1+AgNO3:20,B:beher1+AgNO3:20",
    [
      ["A kabına 20 mL NaCl ekle.", "A+NaCl:20"],
      ["B kabına 20 mL NaCl ekle.", "B+NaCl:20"],
      ["Yalnız A kabına UV ışık tut.", "A!uv"],
      ["A kabı kararsın.", "A?v.sp.AgCld>1e-3"],
    ],
    "Işık alan AgCl morumsu griye döndü, karanlıktaki beyaz kaldı.",
    "2AgCl(k) + ışık → 2Ag(k) + Cl₂",
    "Gümüş tuzları neden koyu şişede saklanır?",
    ["Pahalı olduğu için", "Işıkla bozunduğu için", "Koktuğu için"],
    1,
    "Işık enerjisi Ag⁺ iyonunu metalik gümüşe indirger.",
  )
  E_(
    "cekic",
    9,
    CE,
    "9.2.2",
    "Çekiç testi: tuz kırılır, metal ezilir",
    "İyonik kristal ile metalin darbeye tepkisini karşılaştır.",
    "*cekic",
    [
      [
        "Kaya tuzuna çekiç vur.",
        (s) => s.done.t && s.m == "t" && s.a > 1.1,
        (s) => {
          s.m = "t"
          s.a = 1.1
          s.done.t = 1
        },
      ],
      [
        "Bakıra geç ve çekiç vur.",
        (s) => s.done.b && s.m == "b" && s.a > 1.1,
        (s) => {
          s.m = "b"
          s.a = 1.1
          s.done.b = 1
        },
      ],
    ],
    "Tuzda aynı yüklü iyonlar yan yana gelip birbirini itti ve kristal kırıldı. Bakır ise yassılaştı.",
    "",
    "Metaller neden dövülebilir?",
    [
      "İyonları olmadığı için",
      "Serbest elektronlar kayan katmanları bir arada tuttuğu için",
      "Çok yumuşak oldukları için",
    ],
    1,
    "Elektron denizi modeli bunu açıklar.",
  )
  E_(
    "tani",
    9,
    CE,
    "9.2.1–9.2.4",
    "Dört beyaz katıyı tanı",
    "Tuz, şeker, nişasta ve kumu özellikleriyle ayırt et.",
    "A:beher1+H2O:60,B:beher1+H2O:60,C:beher1+H2O:60,D:beher1+H2O:60",
    [
      ["A kabına 5 g tuz ekle.", "A+sNaCl:5"],
      ["B kabına 5 g şeker ekle.", "B+sSuc:5"],
      ["C kabına 1 g nişasta ekle.", "C+Nist:1"],
      ["D kabına 5 g kum ekle.", "D+Kum:5"],
      ["A kabını karıştır.", "A!baget"],
      ["B kabını karıştır.", "B!baget"],
      ["A kabına iletkenlik ölçer tak.", "A#ilet"],
      ["B kabına iletkenlik ölçer tak.", "B#ilet"],
      ["C kabına 5 mL iyot çözeltisi damlat.", "C+I2w:5"],
    ],
    "Tuz çözündü ve iletti (iyonik), şeker çözündü ama iletmedi (moleküler), nişasta iyotla mavileşti, kum çözünmedi (ağ örgülü).",
    "",
    "Kum (SiO₂) suda neden çözünmez?",
    ["Kovalent ağ örgülü olduğu için", "Çok hafif olduğu için", "İyonik olduğu için"],
    0,
    "Örgüdeki güçlü kovalent bağları su koparamaz.",
  )
  E_(
    "oksit",
    9,
    ET,
    "9.1.8",
    "Metal ve ametal oksitlerinin sudaki çözeltisi",
    "CaO ve CO₂’yi suda çöz, indikatörle sına.",
    "A:beher+H2O:100+i_uni:4,B:beher+H2O:100+i_uni:4",
    [
      ["A kabına 0,2 g kalsiyum oksit ekle.", "A+CaO:0.2"],
      ["A kabını karıştır.", "A!baget"],
      ["B kabına 200 mL CO₂ geçir.", "B+CO2:200"],
      ["Renkler otursun.", "A?v.pH>11"],
    ],
    "CaO suyu bazik (mavi-mor), CO₂ asidik (sarı-turuncu) yaptı.",
    "CaO + H₂O → Ca(OH)₂   ·   CO₂ + H₂O ⇌ H₂CO₃",
    "Periyotta soldan sağa gidildikçe oksitlerin karakteri nasıl değişir?",
    ["Bazikten asidiğe", "Asidikten baziğe", "Değişmez"],
    0,
    "Metalik özellik azaldıkça oksitler asidikleşir.",
  )
  E_(
    "fis",
    9,
    CE,
    "9.2.6",
    "Amonyak fıskiyesi",
    "NH₃ gazının suda ne kadar çok çözündüğünü gör.",
    "*fiskiye",
    [
      [
        "Damlalıktan su vererek fıskiyeyi başlat.",
        (s) => s.seen.NH3,
        (s) => {
          s.g = "NH3"
          s.t = 5
          s.l = 0.6
        },
      ],
      [
        "Aynı düzeneği O₂ ile dene.",
        (s) => s.seen.O2,
        (s) => {
          s.g = "O2"
          s.t = 2
          s.l = 0
          s.seen.O2 = 1
        },
      ],
    ],
    "NH₃ suda çözününce balondaki basınç düştü ve su fışkırdı; bazik çözelti pembe oldu. O₂ ile fıskiye olmadı.",
    "NH₃(g) + H₂O(s) ⇌ NH₄⁺(suda) + OH⁻(suda)",
    "NH₃ suda neden çok iyi çözünür?",
    ["Apolar olduğu için", "Suyla hidrojen bağı yaptığı için", "Ağır olduğu için"],
    1,
    "Polar NH₃, su molekülleriyle hidrojen bağı kurar.",
  )
  E_(
    "yogn",
    9,
    CE,
    "9.2.12",
    "Yoğunluk kulesi",
    "Altı sıvıyı karıştırmadan üst üste diz.",
    "*yogun",
    [
      [
        "Altı sıvıyı sırayla dök.",
        (s) => s.n == 6 && (s.fl ?? 0) >= 1,
        (s) => {
          s.n = 6
          s.fl = 1
        },
      ],
      [
        "En az üç farklı cismi bırak ve nerede durduğunu gör.",
        (s) => has(s.ob, 3),
        (s) => {
          s.ob = { civ: 1, uzum: 1, mantar: 1 }
          s.o = "uzum"
          s.y = 1
        },
      ],
    ],
    "Yoğunluğu büyük sıvı altta kaldı; cisimler kendilerinden daha yoğun ilk sıvının üstünde durdu.",
    "d = m / V",
    "Yoğunluğu 0,95 g/mL olan plastik nerede durur?",
    ["Suyun üstünde, yağın altında", "Balın altında", "Alkolün üstünde"],
    0,
    "Sudan hafif, zeytinyağından yoğundur.",
  )
  E_(
    "kuru",
    9,
    CE,
    "9.2.8",
    "Kuru buz: süblimleşen katı",
    "Kuru buzu indikatörlü suya at.",
    "A:beher+H2Oh:120+i_uni:4",
    [
      ["pH metre tak.", "A#phm"],
      ["10 g kuru buz ekle.", "A+CO2k:10"],
      ["Sisi ve renk değişimini izle.", "A?v.pH<5"],
      ["Yanan çöpü ağzına yaklaştır.", "A!kibrit"],
    ],
    "Kuru buz erimeden gaza dönüştü, beyaz sis oluştu, su asitleşti ve çöp söndü.",
    "CO₂(k) → CO₂(g)",
    "Görülen beyaz sis nedir?",
    ["CO₂ gazı", "Yoğunlaşmış su damlacıkları", "Duman"],
    1,
    "CO₂ gazı renksizdir; soğuyan havadaki su buharı yoğunlaşır.",
  )
  E_(
    "aunp",
    9,
    SU,
    "9.3.1",
    "Altın neden kırmızı görünür?",
    "Altın iyonlarından nanoparçacık sentezle.",
    "A:beher1+H2O:50",
    [
      ["5 mL tetrakloroaurik asit ekle.", "A+AuCl3:5"],
      ["Manyetik karıştırıcılı ısıtıcıya koy.", "A@isitici"],
      ["Çözelti kaynama noktasına yaklaşsın.", "A?v.T>88"],
      ["5 mL sodyum sitrat ekle.", "A+NaCit:5"],
      ["Yakut kırmızısı rengi bekle.", "A?v.sp.AuNP>1.2e-5"],
      ["Lazer tut.", "A#lazer"],
    ],
    "Soluk sarı çözelti yakut kırmızısına döndü; lazer yolu göründü (Tyndall etkisi).",
    "Au³⁺ + 3e⁻ → Au⁰",
    "Nano altın neden sarı değil kırmızıdır?",
    ["Bakır karıştığı için", "Boyut küçülünce ışığı soğurma biçimi değiştiği için", "Isındığı için"],
    1,
    "Yüzey elektronları yaklaşık 520 nm’deki yeşil ışığı soğurur, geriye kırmızı kalır.",
  )
  // ---- 10 ----
  E_(
    "cudo",
    10,
    ET,
    "10.1.3",
    "Bakır döngüsü",
    "Bakırı beş tepkimeden geçirip yeniden metal olarak kazan.",
    "A:beher",
    [
      ["Çeker ocağı aç.", "A?safe.ceker|ceker"],
      ["0,5 g bakır tel koy.", "A+Cu:0.5"],
      ["20 mL derişik nitrik asit ekle.", "A+HNO3c:20"],
      ["Bakır tamamen çözünsün.", "A?v.sp.Cu>7e-3"],
      ["100 mL saf su ekle.", "A+H2O:100"],
      ["12 g katı NaOH ekle.", "A+sNaOH:12"],
      ["Karıştır: mavi Cu(OH)₂ çöker.", "A!baget@2"],
      ["Isıtıcıya koy, siyah CuO oluşsun.", "A@isitici"],
      ["Mavi çökelek siyaha dönsün.", "A?v.sp.CuO>6e-3"],
      ["Tezgâha alıp 50 mL sülfürik asit ekle.", "A+H2SO4:50"],
      ["Siyah katı çözünsün.", "A?v.sp.Cu>6e-3"],
      ["2 g çinko tozu ekle.", "A+Znp:2"],
      ["Kızıl bakır geri gelsin.", "A?v.sp.Cus>5e-3"],
    ],
    "Bakır; Cu → Cu(NO₃)₂ → Cu(OH)₂ → CuO → CuSO₄ → Cu yolunu izledi ve kaybolmadı.",
    "Cu → Cu²⁺ → Cu(OH)₂ → CuO → Cu²⁺ → Cu",
    "Bu döngü neyi gösterir?",
    ["Bakırın yok olduğunu", "Atomların tepkimelerde korunduğunu", "Çinkonun bakıra dönüştüğünü"],
    1,
    "Bakır atomları yalnız bağlandığı tanecikleri değiştirir.",
  )
  E_(
    "agx",
    10,
    ET,
    "10.1.3",
    "Halojenür iyonlarını tanıma",
    "AgNO₃ ile çöktür, amonyakla ayırt et.",
    "A:tup+NaCl:4,B:tup+KBr:4,C:tup+KIa:4",
    [
      ["A tüpüne AgNO₃ ekle.", "A+AgNO3:4"],
      ["B tüpüne AgNO₃ ekle.", "B+AgNO3:4"],
      ["C tüpüne AgNO₃ ekle.", "C+AgNO3:4"],
      ["A tüpüne amonyak ekle.", "A+NH3:8"],
      ["C tüpüne amonyak ekle.", "C+NH3:8"],
      ["A tüpünü karıştır.", "A!baget"],
      ["Çökelek çözünsün.", "A?(v.sp.AgCl||0)<4e-5"],
    ],
    "Beyaz AgCl amonyakta çözündü, krem AgBr zor çözünür, sarı AgI çözünmedi.",
    "AgCl(k) + 2NH₃ → [Ag(NH₃)₂]⁺ + Cl⁻",
    "Hangi halojenür amonyakta en kolay çözünür?",
    ["AgCl", "AgBr", "AgI"],
    0,
    "Çözünürlüğü en yüksek olan AgCl’dir.",
  )
  E_(
    "pig",
    10,
    ET,
    "10.1.3",
    "Ressamın pigmentleri",
    "Prusya mavisi ve krom sarısını çöktür.",
    "A:beher1+FeCl3a:20,B:beher1+PbNO3:20",
    [
      ["A kabına 20 mL K₄[Fe(CN)₆] ekle.", "A+Hcf:20"],
      ["B kabına 20 mL potasyum kromat ekle.", "B+K2CrO4:20"],
      ["A kabını karıştır.", "A!baget"],
      ["B kabını karıştır.", "B!baget"],
    ],
    "Koyu mavi Prusya mavisi ve parlak sarı PbCrO₄ oluştu.",
    "4Fe³⁺ + 3[Fe(CN)₆]⁴⁻ → Fe₄[Fe(CN)₆]₃(k)",
    "Krom sarısı bugün neden az kullanılır?",
    ["Rengi soluk olduğu için", "Kurşun ve kromat zehirli olduğu için", "Suda çözündüğü için"],
    1,
    "Yerini daha güvenli organik pigmentler almıştır.",
  )
  E_(
    "zni",
    10,
    ET,
    "10.1.3",
    "Çinko iyodür: birleştir, sonra ayır",
    "Elementlerden bileşik yap, elektrolizle geri elde et.",
    "A:beher+I2w:100",
    [
      ["2 g çinko tozu ekle.", "A+Znp:2"],
      ["Karıştır.", "A!baget@2"],
      ["Kahverengi renk kaybolsun.", "A?(v.sp.I2||0)<2e-5"],
      ["Güç kaynağını bağla.", "A#guc"],
      ["Anotta iyot yeniden belirsin.", "A?v.sp.I2>1e-4"],
    ],
    "Zn ile I₂ birleşti, renk kayboldu; elektrik akımı bileşiği yeniden Zn ve I₂’ye ayırdı.",
    "Zn + I₂ → ZnI₂   ·   ZnI₂ → Zn + I₂",
    "İkinci basamak hangi tür tepkimedir?",
    ["Birleşme (sentez)", "Ayrışma (analiz)", "Yanma"],
    1,
    "Bileşik, elektrik enerjisiyle elementlerine ayrıldı.",
  )
  E_(
    "kal",
    10,
    ET,
    "10.1.3",
    "Kireç döngüsü",
    "Kireç taşını sönmüş kirece, sonra yeniden kireç taşına çevir.",
    "A:kroze+CaCO3p:2",
    [
      ["Krozeyi kül fırınına koy.", "A@firin"],
      ["Kireç taşı tümüyle bozunsun.", "A?v.sp.CaO>.0185"],
      ["Fırından alıp 25 mL su ekle.", "A+H2O:25"],
      ["Karıştır, kireç sönsün.", "A!baget@2"],
      ["3 damla fenolftalein ekle.", "A+i_ff:3"],
      ["200 mL CO₂ geçir.", "A+CO2:200"],
    ],
    "CaCO₃ → CaO → Ca(OH)₂ → CaCO₃ döngüsü tamamlandı; sönerken ısı açığa çıktı.",
    "CaCO₃ → CaO + CO₂",
    "Kireç badanası duvarda neden sertleşir?",
    ["Su donduğu için", "Havadaki CO₂ ile CaCO₃ oluştuğu için", "Boya kuruduğu için"],
    1,
    "Ca(OH)₂ havadaki CO₂’yi alıp yeniden kireç taşına dönüşür.",
  )
  E_(
    "cev",
    10,
    ET,
    "10.1.3",
    "Cevherden bakır eldesi",
    "Bakır(II) oksidi karbonla indirge.",
    "A:kroze+CuCO3:5",
    [
      ["Malakiti (CuCO₃) beke koy, siyahlaşsın.", "A@bunsen"],
      ["CuO oluşsun.", "A?v.sp.CuO>.035"],
      ["1 g kömür tozu ekle.", "A+C:1"],
      ["Kızıl bakır oluşana dek ısıt.", "A?v.sp.Cus>.02"],
    ],
    "Yeşil cevher siyah oksite, oksit kızıl bakıra dönüştü.",
    "2CuO(k) + C(k) → 2Cu(k) + CO₂(g)",
    "Karbonun görevi nedir?",
    ["Yükseltgen", "İndirgen", "Katalizör"],
    1,
    "Karbon, oksijeni alarak bakırı indirger.",
  )
  E_(
    "hidr",
    10,
    ET,
    "10.1.6",
    "Hidratın su yüzdesi",
    "CuSO₄·5H₂O’nun suyunu uçur, kütle farkını ölç.",
    "A:kroze+sCuSO4:5",
    [
      ["Krozeyi teraziye koyup kütleyi oku.", "A@terazi"],
      ["Beke al, mavi katı beyazlasın.", "A@bunsen"],
      ["Suyun hepsi uçsun.", "A?v.sp.CuSa>.0195"],
      ["Yeniden teraziye koy.", "A@terazi"],
      ["5 mL su damlat, renge ve sıcaklığa bak.", "A+H2O:5"],
    ],
    "5,00 g mavi tuz 3,2 g beyaz tuza indi: kütlenin yaklaşık %36’sı sudur. Su eklenince yeniden mavileşti.",
    "CuSO₄·5H₂O(k) → CuSO₄(k) + 5H₂O(g)",
    "5 mol suyun kütlece yüzdesi yaklaşık kaçtır? (90 / 249,7)",
    ["%18", "%36", "%64"],
    1,
    "90 / 249,7 = 0,36.",
  )
  E_(
    "molv",
    10,
    ET,
    "10.1.7",
    "Gazın molar hacmi",
    "Kütlesi bilinen mermerden çıkan CO₂’yi ölç.",
    "A:erlen+HCl:50",
    [
      ["Gaz şırıngası tak.", "A#siringa"],
      ["1 g kalsiyum karbonat tozu ekle.", "A+CaCO3p:1"],
      ["Gaz çıkışı bitsin.", "A?(v.gas.CO2||0)>.0078"],
    ],
    "0,01 mol CaCO₃’ten beklenen hacim 245 mL’dir. Yaklaşık 190 mL toplandı, çünkü CO₂’nin bir kısmı suda çözünmüş kalır.",
    "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂",
    "Oda koşullarında 1 mol gaz yaklaşık kaç litredir?",
    ["2,45 L", "24,5 L", "245 L"],
    1,
    "25 °C ve 1 atm’de V = nRT/P ≈ 24,5 L.",
  )
  E_(
    "ser",
    10,
    CE,
    "10.2.7",
    "Seri seyreltme",
    "KMnO₄ çözeltisini adım adım 2 kat seyrelt.",
    "A:beher1+KMnO4a:40,B:beher1+H2O:20,C:beher1+H2O:20,D:beher1+H2O:20",
    [
      ["A’dan enjektörle 20 mL çek.", "A!enjek"],
      ["B kabına boşalt.", "B!enjek"],
      ["B’den 20 mL çek.", "B!enjek@2"],
      ["C kabına boşalt.", "C!enjek"],
      ["C’den 20 mL çek.", "C!enjek@2"],
      ["D kabına boşalt.", "D!enjek"],
    ],
    "Derişim her adımda yarıya indi: 0,02 → 0,01 → 0,005 → 0,0025 M. Renk giderek açıldı.",
    "M₁·V₁ = M₂·V₂",
    "Üçüncü seyreltmeden sonra derişim başlangıcın kaçta kaçıdır?",
    ["1/3", "1/6", "1/8"],
    2,
    "Her adımda yarıya iner: (1/2)³ = 1/8.",
  )
  E_(
    "sicb",
    10,
    CE,
    "10.2.6",
    "Sıcak buz",
    "Aşırı doymuş sodyum asetatı bir kristalle dondur.",
    "A:beher1+H2O:30",
    [
      ["50 g sodyum asetat ekle.", "A+sNaAc:50"],
      ["Isıtıcıya koy, hepsi çözünsün.", "A@isitici"],
      ["Katı kalmasın.", "A?v.T>70&&!(v.sp.s_NaAc>1e-4)"],
      ["Buz banyosunda soğut.", "A@buzbanyo"],
      ["Çözelti 25 °C altına insin.", "A?v.T<25"],
      ["Tezgâha alıp 1 g aşı kristali bırak.", "A+sNaAc:51"],
      ["Kristallenmeyi izle.", "A?v.sp.s_NaAc>.05"],
    ],
    "Soğuyan çözelti aşırı doymuştu; tek kristal bütün çözeltiyi saniyeler içinde katılaştırdı ve ısı verdi.",
    "CH₃COO⁻(suda) + Na⁺(suda) → CH₃COONa(k) + ısı",
    "Tekrar kullanılabilen el ısıtıcıları nasıl çalışır?",
    ["Yanarak", "Aşırı doymuş çözelti kristallenirken ısı vererek", "Pille"],
    1,
    "Kaynar suda ısıtılınca kristaller yeniden çözünür.",
  )
  E_(
    "kris",
    10,
    CE,
    "10.2.6",
    "Mavi kristal bahçesi",
    "Doymuş CuSO₄ çözeltisinden kristal elde et.",
    "A:beher1+H2Oh:50",
    [
      ["20 g CuSO₄·5H₂O ekle.", "A+sCuSO4:20"],
      ["Karıştır.", "A!baget@2"],
      ["Isıtıcıya koy.", "A@isitici"],
      ["Tümü çözünsün.", "A?v.T>70&&!(v.sp.s_CuSO4>1e-4)"],
      ["Buz banyosuna al.", "A@buzbanyo"],
      ["Mavi kristaller oluşsun.", "A?v.sp.s_CuSO4>.012"],
    ],
    "Sıcakta çözünen tuzun bir kısmı soğuyunca mavi kristaller hâlinde ayrıldı.",
    "",
    "Büyük kristal elde etmek için ne yapılır?",
    ["Hızla soğutulur", "Yavaş soğutulur ve sarsılmaz", "Sürekli karıştırılır"],
    1,
    "Yavaş soğumada az sayıda çekirdek düzenli büyür.",
  )
  E_(
    "sert",
    10,
    SU,
    "10.3.2",
    "Sert su ve sabun",
    "Sabunun yumuşak ve sert sudaki davranışını karşılaştır.",
    "A:erlen+H2O:80,B:erlen+Sert:80",
    [
      ["A kabına 5 mL sabun çözeltisi ekle.", "A+SabC:5"],
      ["B kabına 5 mL sabun çözeltisi ekle.", "B+SabC:5"],
      ["A kabını çalkala.", "A!baget@2"],
      ["B kabını çalkala.", "B!baget@2"],
    ],
    "Yumuşak suda bol köpük, sert suda beyaz tortu oluştu.",
    "Ca²⁺ + 2RCOO⁻ → (RCOO)₂Ca(k)",
    "Sert su sabunun etkisini neden azaltır?",
    ["Suyu soğuttuğu için", "Ca²⁺ sabunu çöktürdüğü için", "Sabunu yaktığı için"],
    1,
    "Köpürme ancak Ca²⁺ ve Mg²⁺ tükendikten sonra başlar.",
  )
  E_(
    "arit",
    10,
    SU,
    "10.3.2",
    "İçme suyu nasıl arıtılır?",
    "Bulanık suyu durult, süz, rengini gider.",
    "A:beher+Camur:100,B:beher",
    [
      ["2 g şap ekle.", "A+sAlum:2"],
      ["12 mL NaOH ekle.", "A+NaOH:12"],
      ["Karıştır.", "A!baget"],
      ["Yumaklar çöksün.", "A?v.cloud<.3"],
      ["B kabına huni ve süzgeç kâğıdı tak.", "B#huni"],
      ["A’yı B’ye süz.", "A>B"],
      ["1 mL çamaşır suyuyla dezenfekte et.", "B+NaClO:1"],
    ],
    "Al(OH)₃ yumakları kil taneciklerini topladı; süzüntü berrak çıktı.",
    "Al³⁺ + 3OH⁻ → Al(OH)₃(k)",
    "Şapın görevi nedir?",
    ["Mikropları öldürmek", "Askıdaki tanecikleri yumaklaştırmak", "Suyu tatlandırmak"],
    1,
    "Bu işleme koagülasyon–flokülasyon denir.",
  )
  E_(
    "akom",
    10,
    SU,
    "10.3.2",
    "Aktif kömürle renk giderme",
    "Boyalı atık suyu temizle.",
    "A:beher1+Boyac:60,B:beher1",
    [
      ["5 g aktif kömür ekle.", "A+C:5"],
      ["Karıştır.", "A!baget@3"],
      ["Renk kaybolsun.", "A?(v.sp.Boy||0)<4e-6"],
      ["B kabına huni ve süzgeç kâğıdı tak.", "B#huni"],
      ["A’yı süz.", "A>B"],
    ],
    "Boya molekülleri kömürün gözenekli yüzeyine tutundu, süzüntü renksiz çıktı.",
    "",
    "Aktif kömür neden etkilidir?",
    ["Suyu ısıttığı için", "1 gramının yüzeyi yüzlerce m² olduğu için", "Asit olduğu için"],
    1,
    "Bu olay adsorpsiyondur: yüzeye tutunma.",
  )
  E_(
    "ozm",
    10,
    CE,
    "10.2.8",
    "Ozmoz ve deniz suyundan içme suyu",
    "Zardan su geçişini basınçla tersine çevir.",
    "*ozmoz",
    [
      [
        "Sol tarafı 0,5 M yap, sağı saf su bırak.",
        (s) => s.a >= 0.45 && s.b < 0.1 && s.P < 5,
        (s) => {
          s.a = 0.5
          s.b = 0
          s.P = 0
        },
      ],
      [
        "Basıncı artırarak akışı durdur.",
        (s) => s.a > 0.2 && Math.abs(s.net) < 1.6,
        (s) => {
          s.a = 0.5
          s.b = 0
          s.P = 24
          s.net = 0.4
        },
      ],
      [
        "Basıncı daha da artırıp ters ozmoz yap.",
        (s) => s.net < -6,
        (s) => {
          s.P = 45
          s.net = -20
          s.seen = 1
        },
      ],
    ],
    "Basınç ozmotik basıncı aşınca su, tuzlu taraftan tatlı tarafa geçti.",
    "π = i · M · R · T",
    "Ters ozmoz tesislerinde neden pompa gerekir?",
    ["Suyu ısıtmak için", "Ozmotik basıncı yenmek için", "Tuzu eritmek için"],
    1,
    "Deniz suyunun ozmotik basıncı yaklaşık 27 atm’dir.",
  )
  E_(
    "bah",
    10,
    ET,
    "10.1.3",
    "Kimyasal bahçe",
    "Metal tuzlarını su camına at, bitki gibi büyüsün.",
    "*bahce",
    [
      [
        "En az 3 farklı kristal bırak.",
        (s) => new Set(s.L.map((q) => q.k)).size >= 3,
        (s) => {
          for (const k of ["Cu", "Co", "Fe3", "Ni"])
            s.L.push({ k, x: rnd(-0.8, 0.8), t: 0, sd: Math.random() * 99, h: 240 })
        },
      ],
      [
        "Büyümeyi izle.",
        (s) => s.L.some((q) => q.t > 12),
        (s) => {
          s.L.forEach((q) => (q.t = Math.max(q.t, 13)))
        },
      ],
    ],
    "Her metal kendi renginde, zar tüpler hâlinde yukarı büyüdü.",
    "M²⁺ + SiO₃²⁻ → MSiO₃(k)",
    "Tüpler neden yukarı doğru büyür?",
    ["Işığa yöneldikleri için", "İçeri giren suyun yoğunluğu düşük olduğu için", "Mıknatıs çektiği için"],
    1,
    "Zardan fışkıran çözelti çevresinden hafiftir ve yükselir.",
  )
  E_(
    "yks",
    10,
    ET,
    "10.1.1",
    "CO₂ ile yangın söndürme",
    "Gazı iletip alevi söndür.",
    "A:erlen+Sirke:150,B:kapsul+EtOH:10",
    [
      ["A kabına gaz iletim borusu tak.", "A#hortum"],
      ["B kabındaki alkolü yak.", "B!cakmak"],
      ["A kabına 10 g kabartma tozu ekle.", "A+sNaHCO3:10"],
      ["Alev sönsün.", "B?!(v.fire)"],
    ],
    "Sirke ile karbonatın çıkardığı CO₂ alevi örttü ve söndürdü.",
    "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂(g)",
    "CO₂ alevi neden söndürür?",
    ["Soğuk olduğu için", "Havadan yoğun olup oksijeni kestiği için", "Islak olduğu için"],
    1,
    "Yangın üçgeninin oksijen köşesi ortadan kalkar.",
  )
  E_(
    "iyk",
    10,
    CE,
    "10.2.4",
    "Süblimleştirerek ayırma: iyot ve kum",
    "Karışımı ısıt, yalnız iyodu uçur.",
    "A:kapsul+Kum:10+I2k:1",
    [
      ["İspirto ocağına koy.", "A@ispirto"],
      ["Mor buharı izle.", "A?(v.gas.I2||0)>1e-3"],
      ["İyodun tamamı ayrılsın.", "A?(v.sp.I2s||0)<4e-4"],
    ],
    "İyot mor buhar olarak ayrıldı, kum kapta kaldı.",
    "I₂(k) → I₂(g)",
    "Bu ayırmada hangi özellikten yararlanıldı?",
    ["Çözünürlük farkı", "Süblimleşme", "Mıknatıslanma"],
    1,
    "İyot, kumun etkilenmediği sıcaklıkta buharlaşır.",
  )
  // ---- 11 ----
  E_(
    "iyos",
    11,
    ET,
    "11.1.6–11.1.8",
    "İyot saati",
    "Çözelti bir anda lacivert olsun; süreyi derişimle değiştir.",
    "A:beher+KIa:20+HClt:20+Nis:5+H2O:60,B:beher+KIa:20+HClt:20+Nis:5+H2O:60",
    [
      ["A kabına 2 mL tiyosülfat ekle.", "A+Na2S2O3:2"],
      ["B kabına 2 mL tiyosülfat ekle.", "B+Na2S2O3:2"],
      ["A kabına 2 mL H₂O₂ ekle.", "A+H2O2:2"],
      ["B kabına 4 mL H₂O₂ ekle.", "B+H2O2:4"],
      ["A kabı da lacivert olsun.", "A?(v.sp.S2O3||0)<1e-6&&v.sp.I2>6e-5"],
    ],
    "H₂O₂ iki katına çıkınca renk yaklaşık iki kat erken döndü.",
    "H₂O₂ + 2I⁻ + 2H⁺ → I₂ + 2H₂O",
    "Renk neden birden değişir?",
    ["Nişasta geç çözündüğü için", "Tiyosülfat bitene kadar oluşan I₂’yi harcadığı için", "Su ısındığı için"],
    1,
    "Tiyosülfat tükendiği anda I₂ nişastayla mavi kompleks yapar.",
  )
  E_(
    "bri",
    11,
    ET,
    "11.1.6",
    "Salınan tepkime: Briggs–Rauscher",
    "Renksiz, kehribar ve lacivert arasında gidip gelen tepkimeyi izle.",
    "*salinim",
    [
      [
        "Çözeltileri karıştır ve 3 döngü izle.",
        (s) => s.n >= 3,
        (s) => {
          s.t = 50
          s.ph = 3.7
          s.n = 3
        },
      ],
      [
        "Sıcaklığı 35 °C üstüne çıkar, yeniden başlat.",
        (s) => s.T >= 35 && s.n >= 3,
        (s) => {
          s.T = 38
          s.t = 30
          s.ph = 3.7
          s.n = 3
        },
      ],
    ],
    "Renk düzenli aralıklarla değişti; sıcaklık artınca döngü kısaldı.",
    "",
    "Salınım neden sonsuza dek sürmez?",
    ["Kap kirlendiği için", "Başlangıç maddeleri tükendiği için", "Işık söndüğü için"],
    1,
    "Toplam enerji sürekli azalır; salınan yalnız ara ürünlerin derişimidir.",
  )
  E_(
    "mavi",
    11,
    ET,
    "11.1.7",
    "Mavi şişe",
    "Bekleyince renksiz, çalkalayınca mavi.",
    "A:erlen+NaOH:60+H2O:60+Glua:30",
    [
      ["1 mL metilen mavisi ekle.", "A+MBc:1"],
      ["Beklet, renk kaybolsun.", "A?(v.sp.MB||0)<6e-7"],
      ["Çalkala.", "A!baget"],
      ["Yeniden beklet.", "A?v.stir<.05&&(v.sp.MB||0)<6e-7"],
      ["Bir kez daha çalkala.", "A!baget@2"],
    ],
    "Glikoz boyayı renksizleştirdi, çalkalayınca çözünen O₂ onu yeniden mavileştirdi.",
    "boya(mavi) + glikoz → boya(renksiz)   ·   boya(renksiz) + O₂ → boya(mavi)",
    "Bu döngüde metilen mavisinin görevi nedir?",
    ["Tükenen madde", "Elektron taşıyan katalizör", "Çöktürücü"],
    1,
    "Boya değişip geri döner; harcanan glikoz ve oksijendir.",
  )
  E_(
    "buka",
    11,
    ET,
    "11.1.6",
    "Kimyasal bukalemun",
    "Permanganatın renk renk indirgenmesini izle.",
    "A:beher+H2O:100+NaOH:30",
    [
      ["5 mL glikoz çözeltisi ekle.", "A+Glua:5"],
      ["10 mL KMnO₄ ekle.", "A+KMnO4a:10"],
      ["Yeşil renk belirsin.", "A?v.sp.MnG>1.2e-4"],
      ["Sarı-kahverengi olsun.", "A?v.sp.Mn4>1.4e-4"],
    ],
    "Mor (+7) → yeşil (+6) → sarı-kahverengi (+4) renkler sırayla göründü.",
    "MnO₄⁻ → MnO₄²⁻ → MnO₂",
    "Yeşil renkteki Mn’nin yükseltgenme basamağı kaçtır?",
    ["+7", "+6", "+4"],
    1,
    "MnO₄²⁻: x + 4(−2) = −2 → x = +6.",
  )
  E_(
    "bomb",
    11,
    ET,
    "11.1.2",
    "Bomba kalorimetresi",
    "Besin ve yakıtların yanma ısısını ölç.",
    "*bomba",
    [
      [
        "Benzoik asidi yakıp düzeneği ayarla.",
        (s) => s.rec.benz,
        (s) => {
          s.m = "benz"
          s.t = 19
          s.T = 24.6
          s.rec.benz = 2.588
        },
      ],
      [
        "İki örnek daha yak.",
        (s) => has(s.rec, 3),
        (s) => {
          s.rec.sek = 1.617
          s.rec.yag = 3.87
          s.m = "yag"
          s.t = 19
          s.T = 25.87
        },
      ],
    ],
    "Zeytinyağı gram başına şekerin iki katından fazla ısı verdi.",
    "q = C · ΔT",
    "ΔT 2 °C ve C = 10 kJ/°C ise açığa çıkan ısı kaç kJ’dir?",
    ["5", "12", "20"],
    2,
    "q = 10 × 2 = 20 kJ.",
  )
  E_(
    "mxw",
    11,
    ET,
    "11.1.7",
    "Neden bazı çarpışmalar etkisizdir?",
    "Sıcaklık ve katalizörün etkisini molekül düzeyinde gör.",
    "*maxw",
    [
      ["Sıcaklığı 600 K yap, dağılım nasıl değişti bak.", (s) => s.T >= 600, (s) => (s.T = 600)],
      [
        "Sıcaklığı 350 K altına indirip katalizör ekle.",
        (s) => s.T <= 350 && s.k == "1",
        (s) => {
          s.T = 300
          s.k = "1"
        },
      ],
    ],
    "Sıcaklık, yüksek enerjili molekül oranını; katalizör, daha düşük enerjili geçiş yolunu artırdı.",
    "k = A · e^(−Ea/RT)",
    "Katalizör dağılım eğrisini nasıl değiştirir?",
    ["Sağa kaydırır", "Yüksekliğini artırır", "Değiştirmez, eşiği düşürür"],
    2,
    "Eğri yalnız sıcaklığa bağlıdır.",
  )
  E_(
    "hab",
    11,
    CE,
    "11.2.5",
    "Haber süreci: en iyi koşulu bul",
    "Verim ile hız arasında denge kur.",
    "*haber",
    [
      ["Düşük sıcaklığı dene (300 °C altı).", (s) => s.T <= 300, (s) => (s.T = 270)],
      ["Sıcaklığı 600 °C üstüne çıkar.", (s) => s.T >= 600, (s) => (s.T = 620)],
      [
        "Üretim puanını 18’in üstüne çıkar.",
        (s) => s.pr > 0.18 && s.T > 330 && s.T < 560,
        (s) => {
          s.T = 450
          s.P = 250
          s.k = "1"
          s.pr = 0.3
        },
      ],
    ],
    "Düşük sıcaklıkta verim yüksek ama hız çok düşük; 400–500 °C ve yüksek basınç en iyi uzlaşmadır.",
    "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   ΔH = −92 kJ",
    "Basınç artınca denge neden NH₃ yönüne kayar?",
    ["NH₃ daha ağır olduğu için", "Ürün tarafında daha az mol gaz olduğu için", "Isı arttığı için"],
    1,
    "4 mol gaz, 2 mol gaza dönüşür.",
  )
  E_(
    "hdr",
    11,
    CE,
    "11.2.10",
    "Tuz çözeltisi hep nötr müdür?",
    "Dört tuzun pH’ını evrensel indikatörle karşılaştır.",
    "A:beher1+NaCl:50,B:beher1+NH4Cla:50,C:beher1+NaAca:50,D:beher1+Na2CO3a:50",
    [
      ["A kabına 4 damla evrensel indikatör ekle.", "A+i_uni:4"],
      ["B kabına 4 damla ekle.", "B+i_uni:4"],
      ["C kabına 4 damla ekle.", "C+i_uni:4"],
      ["D kabına 4 damla ekle.", "D+i_uni:4"],
      ["B kabına pH metre tak.", "B#phm"],
      ["D kabına pH metre tak.", "D#phm"],
    ],
    "NaCl nötr, NH₄Cl asidik, CH₃COONa ve Na₂CO₃ bazik çıktı.",
    "NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺",
    "Zayıf asit ile kuvvetli bazın tuzu nasıl bir çözelti verir?",
    ["Asidik", "Nötr", "Bazik"],
    2,
    "Zayıf asidin eşlenik bazı sudan proton alır, OH⁻ oluşur.",
  )
  E_(
    "tamp",
    11,
    CE,
    "11.2.11",
    "Tampon çözelti pH’ı nasıl korur?",
    "Suya ve tampona aynı miktarda asit ekle.",
    "A:beher+H2O:100,B:beher+HAc:50+NaAca:100",
    [
      ["A kabına pH metre tak.", "A#phm"],
      ["B kabına pH metre tak.", "B#phm"],
      ["A kabına 5 mL HCl ekle.", "A+HCl:5"],
      ["B kabına 5 mL HCl ekle.", "B+HCl:5"],
    ],
    "Suyun pH’ı 7’den yaklaşık 1,3’e düştü; tamponunki yaklaşık 0,1 değişti.",
    "CH₃COO⁻ + H⁺ → CH₃COOH",
    "Kanın pH’ını hangi tampon korur?",
    ["HCl/NaCl", "H₂CO₃/HCO₃⁻", "NaOH/NaCl"],
    1,
    "Karbonik asit–bikarbonat sistemi pH’ı 7,35–7,45 arasında tutar.",
  )
  E_(
    "amf",
    11,
    CE,
    "11.2.12",
    "Amfoter hidroksit: Al(OH)₃",
    "Çökeleği hem asitte hem bazda çöz.",
    "A:beher+AlCl3:20",
    [
      ["17 mL NaOH ekle ve beyaz çökeleği gözle.", "A+NaOH:17"],
      ["Fazla NaOH ekle: çökelek çözünsün.", "A+NaOH:45"],
      ["Berraklaşsın.", "A?(v.sp.AlOH||0)<3e-4"],
      ["HCl ekle: çökelek geri gelsin.", "A+HCl:22"],
      ["Daha çok HCl ekle: yeniden çözünsün.", "A+HCl:75"],
    ],
    "Al(OH)₃ hem bazda hem asitte çözündü.",
    "Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻   ·   Al(OH)₃ + 3H⁺ → Al³⁺ + 3H₂O",
    "Amfoter madde ne demektir?",
    ["Yalnız asitle tepkiyen", "Hem asit hem bazla tepkiyen", "Hiç tepkimeyen"],
    1,
    "Al, Zn, Sn, Pb ve Cr hidroksitleri buna örnektir.",
  )
  E_(
    "iltt",
    11,
    CE,
    "11.2.11",
    "İndikatörsüz titrasyon: iletkenlik",
    "Ba(OH)₂’yi H₂SO₄ ile titre et, lambayı izle.",
    "A:beher+BaOH2:20+H2O:80",
    [
      ["İletkenlik ölçer tak.", "A#ilet"],
      ["Büreti 1 M H₂SO₄ ile doldur.", "A&H2SO4"],
      ["Lamba sönene dek damlat.", "A?v.bur.used>=1.99&&v.lamp<=0.01|open", 2],
      ["Birkaç mL daha damlat.", "A?v.bur.used>4|open"],
    ],
    "İyonlar BaSO₄ ve suya dönüştü, eşdeğerlikte iletkenlik en aza indi; asit fazlası onu yeniden artırdı.",
    "Ba²⁺ + 2OH⁻ + 2H⁺ + SO₄²⁻ → BaSO₄(k) + 2H₂O",
    "Eşdeğerlik noktasında lamba neden söner?",
    ["Pil bittiği için", "Çözeltide iyon neredeyse kalmadığı için", "Su kaynadığı için"],
    1,
    "BaSO₄ çok az çözünür. H⁺ ve OH⁻ iyonları su oluşturunca çözeltinin iletkenliği minimuma iner.",
  )
  E_(
    "mohr",
    11,
    CE,
    "11.2.13",
    "Deniz suyunda klorür tayini (Mohr)",
    "AgNO₃ ile titre et, kiremit rengini yakala.",
    "A:erlen+NaCl:2+H2O:60",
    [
      ["1 mL potasyum kromat ekle (indikatör).", "A+K2CrO4:1"],
      ["Büreti AgNO₃ ile doldur.", "A&AgNO3"],
      ["Beyaz AgCl çöksün.", "A?v.bur.used>10|open"],
      ["Kalıcı kiremit rengi görünsün.", "A?v.bur.used>20.3&&v.sp.Ag2CrO4>2e-6|open"],
    ],
    "Önce AgCl, klorür bitince kırmızı Ag₂CrO₄ çöktü. Yaklaşık 20 mL AgNO₃ harcandı.",
    "Ag⁺ + Cl⁻ → AgCl(k)   ·   2Ag⁺ + CrO₄²⁻ → Ag₂CrO₄(k)",
    "Neden önce AgCl çöker?",
    ["Daha ağır olduğu için", "Çökmesi için daha az Ag⁺ yettiği için", "Beyaz olduğu için"],
    1,
    "Bu koşulda AgCl’nin çözünürlük sınırı daha düşük Ag⁺ derişiminde aşılır.",
  )
  E_(
    "asya",
    11,
    CE,
    "11.2.12",
    "Asit yağmuru ve mermer heykeller",
    "Mermeri saf suya ve asitli suya koy.",
    "A:beher1+H2O:60+CaCO3m:2,B:beher1+H2O:55+CaCO3m:2",
    [
      ["A kabına pH metre tak.", "A#phm"],
      ["B kabına 5 mL sülfürik asit ekle.", "B+H2SO4:5"],
      ["B kabına pH metre tak.", "B#phm"],
      ["Mermer aşınsın.", "B?(v.gas.CO2||0)>2e-3"],
    ],
    "Saf suda değişim olmadı; asitli suda CO₂ çıktı ve mermer aşındı.",
    "CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂",
    "Asit yağmurunun ana nedeni nedir?",
    ["O₂ ve N₂", "SO₂ ve NOₓ gazları", "Su buharı"],
    1,
    "Bu gazlar suyla sülfürik ve nitrik asit oluşturur.",
  )
  E_(
    "poli",
    11,
    CE,
    "11.2.11",
    "İki basamaklı titrasyon: H₃PO₄",
    "Fosforik asidin iki eşdeğerlik noktasını bul.",
    "A:erlen+H3PO4:1+H2O:50",
    [
      ["pH metre tak.", "A#phm"],
      ["Büreti 0,1 M NaOH ile doldur.", "A&NaOHt"],
      ["Birinci eşdeğerliği geç (10 mL).", "A?v.bur.used>12|open"],
      ["İkinci eşdeğerliği geç (20 mL).", "A?v.bur.used>23|open"],
    ],
    "pH eğrisinde 10 mL ve 20 mL’de iki sıçrama görüldü. “Ölçüm” sekmesinde titrasyon eğrisine bak.",
    "H₃PO₄ → H₂PO₄⁻ → HPO₄²⁻",
    "Üçüncü sıçrama neden görünmez?",
    ["Proton kalmadığı için", "Üçüncü proton çok zayıf asit olduğu için", "Baz bittiği için"],
    1,
    "Ka₃ ≈ 4,5 × 10⁻¹³ çok küçüktür.",
  )
  E_(
    "kmp",
    11,
    CE,
    "11.2.10",
    "Kompleks iyonların renk paleti",
    "Aynı metale farklı ligandlar bağla.",
    "A:tup+CuSO4a:5,B:tup+NiSO4:5,C:tup+CoCl2a:5,D:tup+FeNO3:5",
    [
      ["A tüpüne amonyak ekle.", "A+NH3:12"],
      ["B tüpüne amonyak ekle.", "B+NH3:15"],
      ["C tüpüne derişik HCl ekle.", "C+HCl6:12"],
      ["D tüpüne potasyum tiyosiyanat ekle.", "D+KSCN:5"],
      ["B tüpünü karıştır.", "B!baget"],
    ],
    "Cu lacivert, Ni mavi-menekşe, Co mavi, Fe kan kırmızısı kompleks verdi.",
    "Ni²⁺ + 6NH₃ ⇌ [Ni(NH₃)₆]²⁺",
    "Ligand değişince renk neden değişir?",
    ["Metal değiştiği için", "d orbitallerinin enerji farkı değiştiği için", "Su buharlaştığı için"],
    1,
    "Soğurulan ışığın dalga boyu bu enerji farkına bağlıdır.",
  )
  E_(
    "enz",
    11,
    ET,
    "11.1.7",
    "Enzim ve sıcaklık: katalaz",
    "Mayadaki katalazın H₂O₂’yi parçalamasını ılık ve kaynar suda dene.",
    "A:erlen+H2O:40+H2O2:20,B:erlen+H2O:40+H2O2:20",
    [
      ["A kabına gaz şırıngası tak.", "A#siringa"],
      ["B kabına gaz şırıngası tak.", "B#siringa"],
      ["B kabını su banyosuna koy.", "B@subanyo"],
      ["B kabı 70 °C’u geçsin.", "B?v.T>70"],
      ["A kabına 1 g maya ekle.", "A+Maya:1"],
      ["B kabına 1 g maya ekle.", "B+Maya:1"],
      ["A kabında gaz toplansın.", "A?(v.gas.O2||0)>.008"],
    ],
    "Ilık kapta gaz hızla ve sürekli çıktı; sıcak kapta enzim bozulduğu için tepkime kısa sürede durdu.",
    "2H₂O₂ → 2H₂O + O₂",
    "Enzim yüksek sıcaklıkta neden çalışmaz?",
    ["Buharlaştığı için", "Üç boyutlu yapısı bozulduğu için", "Donduğu için"],
    1,
    "Etkin bölgenin biçimi değişir (denatürasyon).",
  )
  // ---- 12 ----
  E_(
    "van",
    12,
    ET,
    "12.1.1",
    "Vanadyumun dört rengi",
    "Çinkoyla +5’ten +2’ye adım adım indirge.",
    "A:beher1+VO2:40",
    [
      ["3 g çinko granül ekle.", "A+Zn:3"],
      ["Mavi VO²⁺ oluşsun.", "A?v.sp.V4>1e-3"],
      ["Yeşil V³⁺ oluşsun.", "A?v.sp.V3>1e-3"],
      ["Menekşe V²⁺ oluşsun.", "A?v.sp.V2>1.6e-3"],
    ],
    "Sarı → mavi → yeşil → menekşe: V sırasıyla +5, +4, +3, +2 oldu.",
    "VO₂⁺ → VO²⁺ → V³⁺ → V²⁺",
    "VO₂⁺ iyonunda V kaç değerliklidir?",
    ["+3", "+4", "+5"],
    2,
    "x + 2(−2) = +1 → x = +5.",
  )
  E_(
    "lum",
    12,
    ET,
    "12.1.1",
    "Luminol: karanlıkta mavi ışık",
    "Kimyasal enerjiyi doğrudan ışığa çevir.",
    "A:beher1+Lumc:40",
    [
      ["Işığı kapat.", "A?safe.isikk|isikk"],
      ["2 mL K₄[Fe(CN)₆] ekle.", "A+Hcf:2"],
      ["10 mL H₂O₂ ekle.", "A+H2O2:10"],
      ["Mavi parıltıyı izle.", "A?v.glow>.4"],
    ],
    "Luminol yükseltgenirken mavi ışık yaydı (kemilüminesans).",
    "C₈H₇N₃O₂ + 2H₂O₂ + 2OH⁻ → C₈H₅NO₄²⁻ + N₂ + 4H₂O + ışık",
    "Olay yeri incelemede luminol neyi bulur?",
    ["Parmak izini", "Kandaki demir içeren hemoglobini", "Teri"],
    1,
    "Demir, tepkimeyi katalizler ve ışıma başlar.",
  )
  E_(
    "iyof",
    12,
    CE,
    "12.2.9",
    "İyodoform testi",
    "Sarı çökelekle CH₃–C=O grubunu tanı.",
    "A:tup+I2w:8,B:tup+I2w:8",
    [
      ["A tüpüne 1 mL aseton damlat.", "A+Ace:1"],
      ["B tüpüne 1 mL metanol damlat.", "B+MeOH:1"],
      ["A tüpüne 4 mL NaOH ekle.", "A+NaOH:4"],
      ["B tüpüne 4 mL NaOH ekle.", "B+NaOH:4"],
      ["A tüpünü karıştır.", "A!baget"],
    ],
    "Aseton sarı CHI₃ verdi, metanol vermedi.",
    "CH₃COCH₃ + 3I₂ + 4OH⁻ → CHI₃(k) + CH₃COO⁻ + 3I⁻ + 3H₂O",
    "Hangi madde bu testi verir?",
    ["Metanol", "Etanol", "Hekzan"],
    1,
    "CH₃–CH(OH)– grubu olan etanol, ısıtılınca olumlu sonuç verir.",
  )
  E_(
    "dnp",
    12,
    CE,
    "12.2.9",
    "Aldehit mi, keton mu, alkol mü?",
    "2,4-DNFH ve Fehling ile üç sıvıyı ayırt et.",
    "A:tup+DNPc:8,B:tup+DNPc:8,C:tup+DNPc:8,D:tup+Feh:8,E:tup+Feh:8",
    [
      ["A tüpüne 1 mL asetaldehit ekle.", "A+Aldc:1"],
      ["B tüpüne 1 mL aseton ekle.", "B+Ace:1"],
      ["C tüpüne 1 mL etanol ekle.", "C+EtOH:1"],
      ["D tüpüne 1 mL asetaldehit ekle.", "D+Aldc:1"],
      ["E tüpüne 1 mL aseton ekle.", "E+Ace:1"],
      ["D tüpünü su banyosuna koy.", "D@subanyo"],
      ["Kiremit rengi oluşsun.", "D?v.sp.Cu2O>1e-4"],
    ],
    "Aldehit ve keton DNFH ile turuncu çökelek verdi, alkol vermedi. Fehling yalnız aldehitte kiremit rengi oldu.",
    "R₂C=O + H₂N–NH–Ar → R₂C=N–NH–Ar + H₂O",
    "Ketonu aldehitten ayıran test hangisidir?",
    ["2,4-DNFH", "Fehling ya da Tollens", "pH ölçümü"],
    1,
    "Aldehit kolay yükseltgenir, keton yükseltgenmez.",
  )
  E_(
    "fen",
    12,
    CE,
    "12.2.9",
    "Fenol ve salisilat: FeCl₃ testi",
    "Aspirinin saf olup olmadığını renkle anla.",
    "A:tup+Fenc:8,B:tup+Salc:8,C:tup+Aspc:8,D:tup+EtOH:5+H2O:3",
    [
      ["A tüpüne 1 mL FeCl₃ ekle.", "A+FeCl3a:1"],
      ["B tüpüne 1 mL FeCl₃ ekle.", "B+FeCl3a:1"],
      ["C tüpüne 1 mL FeCl₃ ekle.", "C+FeCl3a:1"],
      ["D tüpüne 1 mL FeCl₃ ekle.", "D+FeCl3a:1"],
    ],
    "Fenol ve salisilik asit mor renk verdi; saf aspirin ve etanol vermedi.",
    "Fe³⁺ + C₆H₅OH ⇌ [Fe(OC₆H₅)]²⁺ + H⁺",
    "Aspirin tableti mor renk verirse ne anlaşılır?",
    ["Çok saf olduğu", "Bir kısmının salisilik aside bozunduğu", "İçinde demir olduğu"],
    1,
    "Serbest fenol grubu FeCl₃ ile renklenir.",
  )
  E_(
    "asp",
    12,
    CE,
    "12.2.10",
    "Aspirin sentezi",
    "Salisilik asidi asetilleyip kristallendir.",
    "A:erlen+Sals:3",
    [
      ["10 mL asetik anhidrit ekle.", "A+AnA:10"],
      ["1 mL derişik sülfürik asit damlat.", "A+H2SO4c:1"],
      ["Su banyosuna koy.", "A@subanyo"],
      ["Tepkime tamamlansın.", "A?v.sp.Asp>.018"],
      ["50 mL buzlu su ekle.", "A+Buz:50"],
      ["Buz banyosuna al.", "A@buzbanyo"],
      ["Beyaz kristaller ayrılsın.", "A?v.sp.Aspk>.012"],
    ],
    "Salisilik asidin –OH grubu esterleşti; soğutunca beyaz aspirin kristalleri ayrıldı.",
    "C₇H₆O₃ + (CH₃CO)₂O → C₉H₈O₄ + CH₃COOH",
    "Aspirinde yeni oluşan grup hangisidir?",
    ["Amit", "Ester", "Eter"],
    1,
    "–OH grubu –OCOCH₃ ester grubuna dönüşür.",
  )
  E_(
    "nay",
    12,
    CE,
    "12.2.13",
    "Naylon ipi çekme",
    "İki sıvının arayüzeyinden polimer ip çek.",
    "*naylon",
    [
      [
        "İpi yavaşça çekip en az 1 m sar.",
        (s) => s.L >= 100,
        (s) => {
          s.v = 7
          s.L = 110
        },
      ],
      [
        "Hızı artırarak ipin ne zaman koptuğunu bul.",
        (s) => s.k,
        (s) => {
          s.v = 18
          s.k = 1
        },
      ],
    ],
    "Arayüzeyde sürekli yeni naylon oluştu. Çok hızlı çekilince film yetişemedi ve koptu.",
    "n H₂N–R–NH₂ + n ClCO–R′–COCl → naylon + 2n HCl",
    "Naylonun yapı birimlerini hangi bağ bağlar?",
    ["Ester", "Amit", "Glikozit"],
    1,
    "Poliamitler, –CO–NH– bağı taşır.",
  )
  E_(
    "biyd",
    12,
    SU,
    "12.3.1",
    "Bitkisel yağdan biyodizel",
    "Yağı metanolle transesterleştir ve yak.",
    "A:erlen+Oil:40,B:kapsul",
    [
      ["20 mL metanol ekle.", "A+MeOH:20"],
      ["2 mL NaOH ekle (katalizör).", "A+NaOH:2"],
      ["Su banyosuna koy.", "A@subanyo"],
      ["Karıştır.", "A!baget@3"],
      ["Biyodizel oluşsun.", "A?v.sp.FAME>.06"],
      ["Tezgâhta biraz soğuyup ayrılsın, üst fazdan B’ye boşalt.", "A>B"],
    ],
    "Yağ biyodizele dönüştü; gliserin alt fazda kaldı.",
    "yağ + 3CH₃OH → 3RCOOCH₃ + gliserin",
    "Biyodizelin yan ürünü nedir?",
    ["Etanol", "Gliserin", "Asetik asit"],
    1,
    "Gliserin kozmetik ve ilaç sanayisinde değerlendirilir.",
  )
  E_(
    "biur",
    12,
    CE,
    "12.2.9",
    "Protein testi ve denatürasyon",
    "Yumurta akını biüretle tanı, sonra ısıt.",
    "A:tup+Yumak:8,B:tup+Glua:8,C:beher1+Yumak:50",
    [
      ["A tüpüne 4 mL biüret ekle.", "A+Biuc:4"],
      ["B tüpüne 4 mL biüret ekle.", "B+Biuc:4"],
      ["C kabını ısıtıcıya koy.", "C@isitici"],
      ["Yumurta akı pıhtılaşsın.", "C?v.sp.Curd>1.5"],
    ],
    "Protein mor renk verdi, glikoz vermedi; ısınan yumurta akı geri dönüşsüz pıhtılaştı.",
    "Cu²⁺ + peptit bağları → mor kompleks",
    "Pişen yumurta neden sıvı hâle dönmez?",
    ["Su kaybettiği için", "Proteinin katlanması kalıcı olarak bozulduğu için", "Tuz eklendiği için"],
    1,
    "Zincirler açılır ve birbirine dolanır.",
  )
  E_(
    "iyod",
    12,
    ET,
    "12.1.1",
    "İyodometri: bakır tayini",
    "Cu²⁺ derişimini tiyosülfatla bul.",
    "A:erlen+CuSO4a:4+H2O:40",
    [
      ["30 mL potasyum iyodür ekle.", "A+KIa:30"],
      ["Büreti Na₂S₂O₃ ile doldur.", "A&Na2S2O3"],
      ["Kahverengi renk açılsın.", "A?v.bur.used>7|open"],
      ["2 mL nişasta ekle.", "A+Nis:2"],
      ["Mavi renk kaybolsun.", "A?v.bur.used>=9.99&&(v.sp.I2||0)<3e-6|open", 10],
    ],
    "2 mmol Cu²⁺ için yaklaşık 10 mL 0,2 M tiyosülfat harcandı.",
    "2Cu²⁺ + 4I⁻ → 2CuI(k) + I₂   ·   I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻",
    "Harcanan S₂O₃²⁻ molü ile Cu²⁺ molü arasındaki oran nedir?",
    ["1:1", "2:1", "1:2"],
    0,
    "2 Cu²⁺ 1 I₂ verir, 1 I₂ da 2 S₂O₃²⁻ harcar.",
  )
  E_(
    "kral",
    12,
    ET,
    "12.1.2",
    "Altını çözen karışım: kral suyu",
    "Altını önce tek tek asitlerde, sonra karışımda dene.",
    "A:beher1+mAu:0.5,B:beher1+mAu:0.5,C:beher1+mAu:0.5",
    [
      ["Çeker ocağı aç.", "A?safe.ceker|ceker"],
      ["A kabına 40 mL derişik HCl ekle.", "A+HCl6:40"],
      ["B kabına 20 mL derişik HNO₃ ekle.", "B+HNO3c:20"],
      ["C kabına 30 mL derişik HCl ekle.", "C+HCl6:30"],
      ["C kabına 10 mL derişik HNO₃ ekle.", "C+HNO3c:10"],
      ["Altın çözünsün.", "C?v.sp.Au>1.5e-3"],
    ],
    "Altın tek başına hiçbir asitte çözünmedi; 3:1 HCl–HNO₃ karışımında sarı H[AuCl₄] verdi.",
    "Au + HNO₃ + 4HCl → H[AuCl₄] + NO + 2H₂O",
    "HCl’nin görevi nedir?",
    ["Altını yakmak", "Au³⁺ iyonunu [AuCl₄]⁻ yaparak bağlamak", "Suyu uçurmak"],
    1,
    "Kompleks oluşumu yükseltgenmeyi kolaylaştırır.",
  )
  E_(
    "aukap",
    12,
    ET,
    "12.1.8",
    "Bakırı altınla kaplama",
    "Akımsız kaplama: bakır, altın iyonunu indirgesin.",
    "A:beher1+AuCl3:40",
    [
      ["0,5 g bakır tel koy.", "A+Cu:0.5"],
      ["Karıştır.", "A!baget"],
      ["Yüzey altınla kaplansın.", "A?v.sp.Aus>1.2e-4"],
    ],
    "Daha aktif olan bakır çözündü, yüzeyinde altın birikti.",
    "3Cu(k) + 2[AuCl₄]⁻ → 3Cu²⁺ + 2Au(k) + 8Cl⁻",
    "Bu tepkimede indirgen hangisidir?",
    ["Au³⁺", "Cu", "Cl⁻"],
    1,
    "Bakır elektron verir, altın iyonu alır.",
  )
  E_(
    "cunit",
    12,
    ET,
    "12.1.1",
    "Bakır nitrik asitte",
    "Kahverengi NO₂ gazını çeker ocakta gözle.",
    "A:erlen",
    [
      ["Çeker ocağı aç.", "A?safe.ceker|ceker"],
      ["1 g bakır tel koy.", "A+Cu:1"],
      ["20 mL derişik nitrik asit ekle.", "A+HNO3c:20"],
      ["Kahverengi gaz çıksın.", "A?(v.gas.NO2||0)>.01"],
      ["50 mL su ekle.", "A+H2O:50"],
    ],
    "Bakır çözündü, kahverengi NO₂ çıktı; su eklenince çözelti mavi göründü.",
    "Cu + 4HNO₃(der.) → Cu(NO₃)₂ + 2NO₂(g) + 2H₂O",
    "Bakır HCl’de çözünmezken HNO₃’te neden çözünür?",
    ["HNO₃ daha ağır olduğu için", "NO₃⁻ iyonu kuvvetli yükseltgen olduğu için", "Bakır eridiği için"],
    1,
    "Burada yükseltgen H⁺ değil, nitrat iyonudur.",
  )
  E_(
    "yakh",
    12,
    SU,
    "12.3.1",
    "Hidrojen yakıt hücresi",
    "Akım, gerilim ve güç ilişkisini bul.",
    "*yakit",
    [
      [
        "Akımı değiştirerek en az 4 farklı nokta ölç.",
        (s) => has(s.seen, 4),
        (s) => {
          s.seen = { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 }
          s.i = 0.9
        },
      ],
      [
        "Gücü 0,40 W/cm² üstüne çıkar.",
        (s) => s.Pw > 0.4,
        (s) => {
          s.h = 100
          s.i = 1
          s.Pw = 0.41
        },
      ],
    ],
    "Akım arttıkça gerilim düştü; güç belirli bir akımda en yüksek oldu. Tek ürün sudur.",
    "2H₂ + O₂ → 2H₂O + elektrik",
    "Yakıt hücresinin bataryadan farkı nedir?",
    ["Hiç ısınmaz", "Yakıt verildikçe çalışmayı sürdürür", "Metal içermez"],
    1,
    "Tepkenler dışarıdan sürekli beslenir.",
  )
  E_(
    "lii",
    12,
    SU,
    "12.3.1",
    "Lityum iyon pil nasıl çalışır?",
    "Şarj ve deşarjda iyonların yolunu izle.",
    "*liion",
    [
      [
        "Pili kullan (deşarj), %25 altına insin.",
        (s) => s.seen.d,
        (s) => {
          s.m = "d"
          s.q = 0.2
          s.seen.d = 1
        },
      ],
      [
        "Pili şarj et, %80 üstüne çıksın.",
        (s) => s.seen.s,
        (s) => {
          s.m = "s"
          s.q = 0.85
          s.seen.s = 1
        },
      ],
    ],
    "Deşarjda Li⁺ grafitten LiCoO₂’ye, şarjda ters yöne geçti; elektronlar dış devreden aktı.",
    "LiC₆ + CoO₂ ⇌ C₆ + LiCoO₂",
    "Li-iyon pilde elektronlar neden zardan geçmez?",
    ["Çok büyük oldukları için", "Ayırıcı ve elektrolit elektronu iletmediği için", "Pozitif oldukları için"],
    1,
    "Böylece elektronlar dış devreden geçip iş yapar.",
  )
  E_(
    "eteney",
    12,
    CE,
    "12.2.8",
    "Eten gazı ve çift bağ testleri",
    "Eteni bromlu suya ve permanganata gönder.",
    "A:tup+Br2w:12,B:tup+KMnO4a:3+H2O:8,C:tup+Br2w:12",
    [
      ["A tüpüne (bromlu su) 50 mL eten gazı gönder.", "A+C2H4g:50"],
      ["B tüpüne (KMnO₄) 50 mL eten gazı gönder.", "B+C2H4g:50"],
      ["C tüpüne karşılaştırma için 5 mL hekzan ekle.", "C+Hex:5"],
      ["Renkler kaybolana kadar bekle.", "B?v.sp.MnO4<2e-6&&v.sp.Ety>0"],
    ],
    "Eten bromun turuncu rengini giderdi, permanganatı kahverengi MnO₂’ye dönüştürdü. Hekzan (alkan) tepkimedi.",
    "CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br",
    "Eten bromlu suyla hangi tür tepkimeyi verir?",
    ["Yer değiştirme", "Katılma", "Ayrılma"],
    1,
    "π bağı açılır ve iki karbona birer brom bağlanır. Bol suda bromlardan birinin yerini çoğu kez –OH alır (2-bromoetanol).",
  )
  E_(
    "asety",
    12,
    CE,
    "12.2.8",
    "Karpitten asetilen",
    "Karpit ve sudan etin elde et, uç alkin testini yap.",
    "A:erlen+H2O:60+i_ff:4,B:tup+NH3Ag:8,C:tup+NH3Ag:8,D:tup+Br2w:10",
    [
      ["A kabına 1 g karpit at.", "A+CaC2:1"],
      ["Asetilen çıkışını izle.", "A?v.gas.C2H2>.005"],
      ["B tüpündeki amonyaklı AgNO₃ çözeltisine 50 mL etin gönder.", "B+C2H2g:50"],
      ["C tüpüne karşılaştırma için 50 mL eten gönder.", "C+C2H4g:50"],
      ["D tüpündeki bromlu suya 50 mL etin gönder.", "D+C2H2g:50"],
    ],
    "Karpit suyla asetilen ve kalsiyum hidroksit verdi; su bazik olduğu için pembeleşti. Yalnız etin, amonyaklı gümüş nitratla çöktü.",
    "CaC₂(k) + 2H₂O(s) → Ca(OH)₂ + C₂H₂(g)",
    "Hangi alkin amonyaklı AgNO₃ ile çökelek verir?",
    ["2-Bütin", "1-Bütin", "3-Hekzin"],
    1,
    "Yalnız uçtaki ≡C–H hidrojeni gümüşle yer değiştirir. Kuru gümüş asetilenür patlayıcıdır; gerçek deneyde hemen asitle bozulur.",
  )
  E_(
    "benzbr",
    12,
    CE,
    "12.2.8",
    "Aromatik halka neden katılma yapmaz?",
    "Hekzen ile tolueni bromlu su ve KMnO₄ ile karşılaştır.",
    "A:tup+Br2w:8,B:tup+Br2w:8,C:tup+KMnO4a:3+H2O:6,D:tup+KMnO4a:3+H2O:6",
    [
      ["A tüpüne 3 mL 1-hekzen ekle.", "A+Hexe:3"],
      ["B tüpüne 3 mL toluen ekle.", "B+Tln:3"],
      ["C tüpüne 3 mL 1-hekzen ekle.", "C+Hexe:3"],
      ["D tüpüne 3 mL toluen ekle.", "D+Tln:3"],
      ["A’yı karıştır.", "A!baget"],
      ["B’yi karıştır.", "B!baget"],
      ["C’yi karıştır.", "C!baget"],
      ["D’yi karıştır.", "D!baget"],
    ],
    "Hekzen iki reaktifin de rengini giderdi. Toluen halkasında üç “çift bağ” çizilse de soğukta tepkime olmadı; brom yalnızca organik faza geçti.",
    "",
    "Benzen halkası neden kolayca katılma vermez?",
    [
      "Çift bağı olmadığı için",
      "π elektronları halkaya yayılıp kararlılık kazandırdığı için",
      "Suda çözünmediği için",
    ],
    1,
    "Katılma olursa aromatik kararlılık kaybedilir. Bu yüzden halka yer değiştirme tepkimesi verir.",
  )
  E_(
    "trib",
    12,
    CE,
    "12.2.9",
    "Fenolün bromlanması",
    "–OH grubunun halkayı nasıl etkinleştirdiğini gör.",
    "A:tup+Fenc:2+H2O:4,B:tup+Tln:2+H2O:4",
    [
      ["A tüpündeki fenole 8 mL bromlu su ekle.", "A+Br2w:8"],
      ["B tüpündeki toluene 8 mL bromlu su ekle.", "B+Br2w:8"],
      ["A’yı karıştır.", "A!baget"],
      ["Beyaz çökelek oluşsun.", "A?v.sp.TBF>4e-5"],
    ],
    "Fenol katalizörsüz ve anında bromlandı, beyaz tribromofenol çöktü. Toluen tepkimedi.",
    "C₆H₅OH + 3Br₂ → C₆H₂Br₃OH(k) + 3HBr",
    "Fenol neden benzenden daha kolay bromlanır?",
    ["–OH halkaya elektron verdiği için", "Asit olduğu için", "Suda çözündüğü için"],
    0,
    "Oksijenin ortaklanmamış çifti halkanın elektron yoğunluğunu artırır.",
  )
  E_(
    "lucas",
    12,
    CE,
    "12.2.9",
    "Lucas testi: hangi alkol daha hızlı?",
    "Primer, sekonder ve tersiyer alkolü ayırt et.",
    "A:tup+EtOH:1,B:tup+PrOH:1,C:tup+TBu:1",
    [
      ["A tüpüne (etanol, primer) 8 mL Lucas reaktifi ekle.", "A+Lucas:8"],
      ["B tüpüne (2-propanol, sekonder) 8 mL Lucas reaktifi ekle.", "B+Lucas:8"],
      ["C tüpüne (2-metil-2-propanol, tersiyer) 8 mL Lucas reaktifi ekle.", "C+Lucas:8"],
      ["C tüpünün hemen bulandığını gör.", "C?v.sp.LRCl>.004"],
      ["B tüpü bulanana kadar bekle.", "B?v.sp.LRCl>.002"],
    ],
    "Tersiyer alkol anında, sekonder alkol birkaç dakikada bulandı; primer alkol oda sıcaklığında berrak kaldı.",
    "R–OH + HCl → R–Cl + H₂O (ZnCl₂)",
    "En hızlı bulanan alkol hangisidir?",
    ["Primer", "Sekonder", "Tersiyer"],
    2,
    "Tersiyer karbokatyon en kararlı olandır.",
  )
  E_(
    "naet",
    12,
    CE,
    "12.2.9",
    "Alkoller ve sodyum",
    "Sodyumun su, etanol ve 2-propanoldeki hızını karşılaştır.",
    "A:beher1+H2O:50,B:beher1+EtOH:40,C:beher1+PrOH:40",
    [
      ["A kabına (su) 0,1 g sodyum at.", "A+Na:0.1"],
      ["B kabına (etanol) 0,1 g sodyum at.", "B+Na:0.1"],
      ["C kabına (2-propanol) 0,1 g sodyum at.", "C+Na:0.1"],
      ["B kabında H₂ çıkışını izle.", "B?v.gas.H2>8e-4"],
      ["C kabını da izle.", "C?v.gas.H2>8e-4"],
    ],
    "Sodyum suda çok şiddetli, etanolde sakin, 2-propanolde daha da yavaş tepkidi. Hepsinde H₂ çıktı.",
    "2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂(g)",
    "Bu tepkimede alkolün hangi bağı kopar?",
    ["C–C", "O–H", "C–O"],
    1,
    "Eterlerde O–H bağı olmadığından sodyumla tepkimezler; bu, alkolü eterden ayıran testtir.",
  )
  E_(
    "schiff",
    12,
    CE,
    "12.2.9",
    "Schiff testi",
    "Renksiz reaktifle aldehidi yakala.",
    "A:tup+Schf:8,B:tup+Schf:8,C:tup+Schf:8",
    [
      ["A tüpüne 1 mL asetaldehit ekle.", "A+Aldc:1"],
      ["B tüpüne 1 mL aseton ekle.", "B+Ace:1"],
      ["C tüpüne 1 mL etanol ekle.", "C+EtOH:1"],
      ["Magenta renk oluşsun.", "A?v.sp.SchA>2e-5"],
    ],
    "Yalnız aldehit magenta renk verdi.",
    "",
    "Schiff testi neyi tanır?",
    ["Keton", "Aldehit", "Ester"],
    1,
    "Aynı ilke, mikroskopta DNA’yı boyayan Feulgen yönteminde kullanılır.",
  )
  E_(
    "asitt",
    12,
    CE,
    "12.2.10",
    "Karboksilik asit testi",
    "Kabartma tozuyla asidi fenolden ve alkolden ayır.",
    "A:tup+HAc:8,B:tup+EtOH:4+H2O:4,C:tup+Fenc:8,D:tup+Limon:8",
    [
      ["A tüpüne (asetik asit) 0,5 g NaHCO₃ ekle.", "A+sNaHCO3:0.5"],
      ["B tüpüne (etanol) 0,5 g NaHCO₃ ekle.", "B+sNaHCO3:0.5"],
      ["C tüpüne (fenol) 0,5 g NaHCO₃ ekle.", "C+sNaHCO3:0.5"],
      ["D tüpüne (limon suyu) 0,5 g NaHCO₃ ekle.", "D+sNaHCO3:0.5"],
      ["A tüpünde CO₂ çıkışını izle.", "A?v.gas.CO2>5e-4"],
    ],
    "Asetik asit ve limondaki sitrik asit CO₂ çıkardı. Alkol ve fenol, karbonik asitten zayıf olduğu için tepkimedi.",
    "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂(g)",
    "Hangisi NaHCO₃ ile gaz çıkarır?",
    ["Etanol", "Benzoik asit", "Fenol"],
    1,
    "Karboksilik asitler karbonik asitten kuvvetlidir.",
  )
  E_(
    "salm",
    12,
    CE,
    "12.2.10",
    "Kas kremi kokusu: metil salisilat",
    "Salisilik asit ve metanolden kokulu bir ester yap.",
    "A:erlen+Sals:3,B:beher+Buz:80",
    [
      ["A kabına 20 mL metanol ekle.", "A+MeOH:20"],
      ["3 mL derişik H₂SO₄ damlat.", "A+H2SO4c:3"],
      ["Su banyosuna koy.", "A@subanyo"],
      ["Ester oluşsun.", "A?v.sp.MSal>.012"],
      ["Karışımı B kabındaki buzlu suya dök.", "A>B"],
    ],
    "Salisilik asit, asit katalizörlüğünde metanolle birleşti. Suya dökülünce yağımsı ester ayrı faz oluşturdu.",
    "C₇H₆O₃ + CH₃OH ⇌ C₈H₈O₃ + H₂O",
    "Metanolün fazla kullanılmasının nedeni nedir?",
    ["Rengi açmak", "Dengeyi ürünler yönüne kaydırmak", "Isıyı düşürmek"],
    1,
    "Le Chatelier ilkesi: girenin fazlası ürünü artırır.",
  )
  E_(
    "eshid",
    12,
    CE,
    "12.2.10",
    "Esterin bazla parçalanması",
    "Etil asetatı NaOH ile hidroliz et, pembe rengin solmasını izle.",
    "A:erlen+NaOHt:40+i_ff:4",
    [
      ["10 mL etil asetat ekle; üstte ayrı faz oluşur.", "A+EtAc:10"],
      ["Su banyosuna koy.", "A@subanyo"],
      ["Karıştır.", "A!baget"],
      ["Baz tükenip pembe renk solana kadar bekle.", "A?v.pH<8.8"],
    ],
    "Ester OH⁻ ile asetat iyonu ve etanole ayrıldı. Baz tükenince fenolftaleinin pembesi soldu.",
    "CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH",
    "Yağların bu tepkimesinden ne elde edilir?",
    ["Polimer", "Sabun ve gliserin", "Eter"],
    1,
    "Yağlar da esterdir; bu yüzden tepkimenin adı sabunlaşmadır.",
  )
  E_(
    "azo",
    12,
    CE,
    "12.2.13",
    "Azo boyası sentezi",
    "Buz banyosunda diazonyum tuzu hazırla, parlak turuncu boya elde et.",
    "A:beher1+Anil:20",
    [
      ["Buz banyosuna al.", "A@buzbanyo"],
      ["5 °C’un altına soğumasını bekle.", "A?v.T<5"],
      ["5 mL sodyum nitrit çözeltisi ekle.", "A+NaNO2:5"],
      ["Diazonyum tuzu oluşsun.", "A?v.sp.Dzo>.002"],
      ["10 mL bazik 2-naftol çözeltisi ekle.", "A+Nafc:10"],
      ["Karıştır.", "A!baget"],
    ],
    "Diazonyum tuzu 2-naftolle kenetlendi ve parlak turuncu-kırmızı boya anında çöktü.",
    "C₆H₅N₂⁺ + C₁₀H₇OH → C₆H₅–N=N–C₁₀H₆OH + H⁺",
    "Boyaya renk veren grup hangisidir?",
    ["–OH", "–N=N–", "–CH₃"],
    1,
    "–N=N– iki aromatik halkayı eşlenik hâle getirir ve görünür ışık soğurulur. Buz olmazsa diazonyum tuzu N₂ vererek bozunur.",
  )
  E_(
    "indigo",
    12,
    CE,
    "12.2.13",
    "İndigo: kot pantolonun mavisi",
    "İki küçük organik molekülden lacivert boya yap.",
    "A:beher1+NBAc:10+H2O:20",
    [
      ["Çözeltiyi karıştır.", "A!baget"],
      ["5 mL 1 M NaOH damlat.", "A+NaOH:5"],
      ["Lacivert çökelek oluşsun.", "A?v.sp.Ind>4e-4"],
    ],
    "2-nitrobenzaldehit ve aseton bazik ortamda birleşti; birkaç dakikada lacivert indigo çöktü (Baeyer–Drewsen sentezi, 1882).",
    "2C₇H₅NO₃ + 2C₃H₆O + 2OH⁻ → C₁₆H₁₀N₂O₂(k) + 2CH₃COO⁻ + 4H₂O",
    "İndigo neden renklidir?",
    ["Metal içerdiği için", "Uzun eşlenik bağ dizisi olduğu için", "Çözünmediği için"],
    1,
    "Eşlenik π sistemi kırmızı-turuncu ışığı soğurur, geriye mavi kalır.",
  )
  E_(
    "haloh",
    12,
    CE,
    "12.2.8",
    "C–X bağının kuvveti",
    "Üç halojenürün gümüş nitratla çökme hızını karşılaştır.",
    "A:tup+EtOH:3+H2O:3+AgNO3:3,B:tup+EtOH:3+H2O:3+AgNO3:3,C:tup+EtOH:3+H2O:3+AgNO3:3",
    [
      ["A tüpünü su banyosuna koy.", "A@subanyo"],
      ["B tüpünü su banyosuna koy.", "B@subanyo"],
      ["C tüpünü su banyosuna koy.", "C@subanyo"],
      ["A tüpüne 0,5 mL 1-klorobütan ekle.", "A+BuCl:0.5"],
      ["B tüpüne 0,5 mL 1-bromobütan ekle.", "B+BuBr:0.5"],
      ["C tüpüne 0,5 mL 1-iyodobütan ekle.", "C+BuI:0.5"],
      ["Sarı AgI çökeleğini gör.", "C?v.sp.AgI>1e-4"],
      ["Krem renkli AgBr oluşsun.", "B?v.sp.AgBr>5e-5"],
    ],
    "İlk çökelek iyodürde, sonra bromürde oluştu; klorürde en geç görülür. En zayıf bağ C–I’dır.",
    "C₄H₉–X + H₂O → C₄H₉OH + H⁺ + X⁻ ;  Ag⁺ + X⁻ → AgX(k)",
    "En hızlı hidroliz olan hangisidir?",
    ["1-Klorobütan", "1-Bromobütan", "1-İyodobütan"],
    2,
    "Bağ zayıfladıkça kopması kolaylaşır.",
  )
  E_(
    "sli",
    12,
    SU,
    "12.2.13",
    "Slime: polimer zincirlerini bağla",
    "Akışkan polimer çözeltisini jele dönüştür.",
    "A:beher1+PVA:50",
    [
      ["10 mL boraks çözeltisi ekle.", "A+Borx:10"],
      ["Karıştır.", "A!baget"],
      ["Bir kez daha karıştır.", "A!baget"],
      ["Jel oluşsun.", "A?v.sp.Slm>.012"],
    ],
    "Borat iyonları polivinil alkol zincirleri arasında köprüler kurdu. Köprüler kopup yeniden kurulduğu için jel hem akar hem uzar.",
    "",
    "Slime’ı katılaştıran nedir?",
    ["Suyun donması", "Zincirler arasındaki çapraz bağlar", "Çökelme"],
    1,
    "Çapraz bağ sayısı arttıkça polimer sertleşir; araba lastiğinde bu görevi kükürt yapar.",
  )
  E_(
    "ninh",
    12,
    CE,
    "12.2.13",
    "Ninhidrin: görünmeyen parmak izi",
    "Amino asidi mor renkle tanı.",
    "A:tup+Glic:5,B:tup+Glua:5,C:tup+H2O:5",
    [
      ["A tüpüne (glisin) 2 mL ninhidrin ekle.", "A+Nihd:2"],
      ["B tüpüne (glikoz) 2 mL ninhidrin ekle.", "B+Nihd:2"],
      ["C tüpüne (su) 2 mL ninhidrin ekle.", "C+Nihd:2"],
      ["A tüpünü su banyosuna koy.", "A@subanyo"],
      ["B tüpünü su banyosuna koy.", "B@subanyo"],
      ["C tüpünü su banyosuna koy.", "C@subanyo"],
      ["Mor renk oluşsun.", "A?v.sp.NinP>3e-6"],
    ],
    "Yalnız amino asit mor renk verdi.",
    "",
    "Ninhidrin parmak izinde neyi boyar?",
    ["Yağı", "Terdeki amino asitleri", "Tuzu"],
    1,
    "Terle kâğıda geçen amino asitler ısıtılınca mora boyanır.",
  )
  E_(
    "inv",
    12,
    CE,
    "12.2.13",
    "Çay şekerini parçala",
    "Sakkarozu asitle hidroliz edip Fehling ile sına.",
    "A:tup+H2O:5+sSuc:0.5,B:tup+H2O:5+sSuc:0.5",
    [
      ["A tüpüne 2 mL 1 M HCl ekle.", "A+HCl:2"],
      ["A tüpünü su banyosuna koy.", "A@subanyo"],
      ["Hidroliz ilerlesin.", "A?v.sp.Glu>.0008"],
      ["Asidi nötrleştirmek için 3 mL NaOH ekle.", "A+NaOH:3"],
      ["A tüpüne 4 mL Fehling ekle.", "A+Feh:4"],
      ["B tüpüne 4 mL Fehling ekle.", "B+Feh:4"],
      ["B tüpünü de su banyosuna koy.", "B@subanyo"],
      ["A tüpünde kiremit rengi oluşsun.", "A?v.sp.Cu2O>1e-4"],
    ],
    "Sakkaroz Fehling testini vermedi. Asitle glikoz ve fruktoza ayrılınca kiremit kırmızısı Cu₂O oluştu.",
    "C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆",
    "Hangi şeker Fehling testini vermez?",
    ["Glikoz", "Fruktoz", "Sakkaroz"],
    2,
    "Sakkarozda iki halkanın aldehit ve keton uçları bağlanmıştır, açılamaz.",
  )
  // ---- ileri laboratuvar ----
  E_(
    "uvvis",
    13,
    SPK,
    "",
    "Spektrofotometreyle derişim bulma",
    "Beer–Lambert doğrusunu çiz, bilinmeyen çözeltiyi ölç.",
    "*uvvis",
    [
      [
        "Dalga boyunu soğurmanın en yüksek olduğu yere getir (KMnO₄: 525 nm).",
        (s) => Math.abs(s.l - UVS[s.m][1][0][0]) <= 5,
        (s) => (s.l = Math.round(UVS[s.m][1][0][0] / 5) * 5),
      ],
      [
        "Üç farklı derişimi ölçüp doğruya ekle.",
        (s) => s.P.length >= 3,
        (s) => {
          for (const f of [20, 50, 80]) {
            const c = (f / 100) * UVS[s.m][5]
            s.P.push([c, ((uvE(s.m, s.l) * c) / 1000) * s.b])
          }
        },
      ],
      ["Bilinmeyeni ölç.", (s) => s.bi > 0, (s) => ST.uvvis.act(s, "bil")],
    ],
    "Soğurbanlık derişimle doğru orantılı çıktı; bilinmeyenin derişimi doğrudan okundu.",
    "A = ε · b · c",
    "Derişim iki katına çıkarsa soğurbanlık ne olur?",
    ["Yarıya iner", "İki katına çıkar", "Değişmez"],
    1,
    "A ile c doğru orantılıdır.",
  )
  E_(
    "gc",
    13,
    AYR,
    "",
    "Gaz kromatografisiyle karışım analizi",
    "Alkol karışımını bileşenlerine ayır.",
    "*gc",
    [
      [
        "Dört alkol karışımını enjekte et ve bitmesini bekle.",
        (s) => s.seen.k,
        (s) => {
          s.m = "k"
          s.t = 20
          s.seen.k = 1
        },
      ],
      [
        "Kolonya örneğini enjekte et.",
        (s) => s.seen.b,
        (s) => {
          s.m = "b"
          s.t = 20
          s.seen.b = 1
        },
      ],
    ],
    "Kaynama noktası düşük olan metanol ilk, 1-bütanol son çıktı. Kolonyada baskın bileşen etanol.",
    "",
    "Kolon sıcaklığı artarsa ne olur?",
    ["Tepeler geç çıkar", "Tepeler erken çıkar ama birbirine yaklaşır", "Hiçbir şey değişmez"],
    1,
    "Isınan bileşikler gaz fazında daha çok kalır.",
  )
  E_(
    "ftir",
    13,
    SPK,
    "",
    "FTIR ile fonksiyonel grup tanıma",
    "Beş organik sıvının kızılötesi spektrumunu karşılaştır.",
    "*ftir",
    [
      [
        "Beş örneğin hepsini tara.",
        (s) => has(s.seen, 5),
        (s) => {
          for (const k in IRD) s.seen[k] = 1
          s.m = "asetik"
          s.t = 1
        },
      ],
      [
        "C=O bağını titreştir ve bandını bul.",
        (s) => s.q == "C=O" && IRD[s.m][2].some((q) => q[3] == "C=O"),
        (s) => {
          s.m = "aseton"
          s.q = "C=O"
          s.t = 1
        },
      ],
    ],
    "O–H geniş, C=O keskin ve çok kuvvetli bant verdi; hekzanda yalnız C–H bantları vardı.",
    "ν̃ ∝ √(k/μ)",
    "1715 cm⁻¹’deki kuvvetli bant neyi gösterir?",
    ["O–H", "C=O", "C–H"],
    1,
    "Karbonil bağının gerilme titreşimidir.",
  )
  E_(
    "nmr",
    13,
    SPK,
    "",
    "¹H NMR ile yapı bulma",
    "Hidrojenlerin çevresini tepelerden oku.",
    "*nmr",
    [
      [
        "Etanolün üç sinyalini incele.",
        (s) => s.seen.etanol && s.m == "etanol",
        (s) => {
          s.m = "etanol"
          s.t = 1
          s.seen.etanol = 1
        },
      ],
      [
        "En az üç bileşik daha ölç.",
        (s) => has(s.seen, 4),
        (s) => {
          for (const k in NMD) s.seen[k] = 1
          s.m = "etas"
          s.t = 1
        },
      ],
    ],
    "Sinyal sayısı farklı H türünü, alan H sayısını, yarılma komşu H sayısını gösterdi.",
    "Basit yarılmada n eşdeğer komşu proton, sinyali n + 1 çizgiye ayırır.",
    "Etanolde CH₃ sinyali neden üçlü görünür?",
    ["3 hidrojeni olduğu için", "Komşu karbonda 2 hidrojen olduğu için", "3 karbon olduğu için"],
    1,
    "n + 1 kuralı: 2 + 1 = 3.",
  )
  E_(
    "ms",
    13,
    SPK,
    "",
    "Bilinmeyen elementin izotop parmak izi",
    "Üç elementin izotop desenini çıkar.",
    "*kutle",
    [
      [
        "Bromun izotoplarını bul.",
        (s) => s.e == "Br" && s.rec[79] && s.rec[81],
        (s) => {
          s.e = "Br"
          s.rec = { 79: 1, 81: 1 }
          s.seen.Br = 1
        },
      ],
      [
        "Kurşunun dört izotopunu bul.",
        (s) => s.e == "Pb" && [204, 206, 207, 208].every((m) => s.rec[m]),
        (s) => {
          s.e = "Pb"
          s.rec = { 204: 1, 206: 1, 207: 1, 208: 1 }
        },
      ],
    ],
    "Bromda neredeyse eşit iki tepe, kurşunda dört tepe görüldü.",
    "",
    "Bromlu bir bileşiğin spektrumunda ne beklenir?",
    ["M ve M+2 tepeleri yaklaşık eşit", "Tek tepe", "M+2 tepesi yok"],
    0,
    "⁷⁹Br ve ⁸¹Br bollukları birbirine çok yakındır.",
  )
  E_(
    "aas",
    13,
    ANL,
    "",
    "Suda kurşun analizi (AAS)",
    "İz miktardaki metali atomik soğurmayla ölç.",
    "*aas",
    [
      [
        "Üç farklı standardı ölç.",
        (s) => s.P.length >= 3,
        (s) => {
          s.P = [
            [0.2, 0.16],
            [0.5, 0.4],
            [0.9, 0.72],
          ]
        },
      ],
      [
        "Su örneğini ölç.",
        (s) => s.bi,
        (s) => {
          s.bi = 1
          s.w = "su"
        },
      ],
      [
        "Bakır lambasını tak.",
        (s) => s.e == "Cu",
        (s) => {
          s.e = "Cu"
          s.P = []
          s.bi = 0
        },
      ],
    ],
    "Alevdeki atomlar lambanın ışığını derişimle orantılı soğurdu.",
    "A = k · c",
    "Kurşun ölçerken neden kurşun lambası kullanılır?",
    [
      "Daha parlak olduğu için",
      "Yalnız kurşun atomlarının soğurduğu dalga boyunu yaydığı için",
      "Ucuz olduğu için",
    ],
    1,
    "Yöntemin seçiciliği buradan gelir.",
  )
  E_(
    "edta",
    13,
    ANL,
    "",
    "Su sertliği: EDTA titrasyonu",
    "Ca²⁺ derişimini kompleksometrik titrasyonla bul.",
    "A:erlen+Sert:50",
    [
      ["5 mL pH 10 tamponu ekle.", "A+Tamp:5"],
      ["1 mL eriokrom siyahı T ekle: şarap kırmızısı.", "A+EBTc:1"],
      ["Büreti 0,01 M EDTA ile doldur.", "A&EDTA"],
      ["Renk maviye dönmeye başlasın.", "A?v.bur.used>18|open"],
      ["Dönüm noktasını gör.", "A?v.bur.used>20.3|open"],
    ],
    "Yaklaşık 20 mL EDTA’da renk şarap kırmızısından maviye döndü: 50 mL örnekte 0,2 mmol, yani 4 mmol/L Ca²⁺ ve 400 mg/L CaCO₃ eşdeğeri (çok sert su).",
    "Ca²⁺ + H₂EDTA²⁻ → [CaEDTA]²⁻ + 2H⁺",
    "EDTA kalsiyuma nasıl bağlanır?",
    ["Tek noktadan", "Altı noktadan sararak (şelat)", "Bağlanmaz"],
    1,
    "Altı dişli ligand, iyonu kıskaç gibi kavrar.",
  )
  E_(
    "xrd",
    13,
    MAL,
    "",
    "XRD ile kristal tanıma",
    "Toz örneklerin kırınım desenini tara.",
    "*xrd",
    [
      [
        "Sofra tuzunu tara.",
        (s) => s.seen.NaCl,
        (s) => {
          s.m = "NaCl"
          s.t = 1
          s.on = 1
          s.seen.NaCl = 1
        },
      ],
      [
        "Kuvarsı ve camı tarayıp karşılaştır.",
        (s) => s.seen.kuv && s.seen.cam,
        (s) => {
          s.seen.kuv = s.seen.cam = 1
          s.m = "cam"
          s.t = 1
          s.on = 1
        },
      ],
    ],
    "Kristaller keskin tepeler, cam yalnız geniş bir kambur verdi. Kuvars da cam da büyük ölçüde SiO₂’dir; fark atomların dizilişindedir.",
    "n·λ = 2·d·sin θ",
    "Cam neden keskin tepe vermez?",
    ["Saydam olduğu için", "Atomları düzenli dizilmediği için", "İnce olduğu için"],
    1,
    "Amorf katıda uzun erimli düzen yoktur.",
  )
  E_(
    "rota",
    13,
    AYR,
    "",
    "Rotavap ile çözücü uçurma",
    "Çözücüyü düşük sıcaklıkta uzaklaştır.",
    "*rota",
    [
      [
        "40 °C’ta etanolü kaynatacak basıncı bul.",
        (s) => s.b && s.T <= 45,
        (s) => {
          s.T = 40
          s.P = 95
          s.b = true
        },
      ],
      [
        "Çözücünün tamamı uçsun.",
        (s) => s.q < 0.03,
        (s) => {
          s.q = 0.02
        },
      ],
    ],
    "Etanol 78 °C yerine 40 °C’ta kaynadı; ürün ısınmadan geride kaldı.",
    "",
    "Balon neden döndürülür?",
    ["Güzel görünsün diye", "İnce film oluşturup yüzeyi artırmak ve sıçramayı önlemek için", "Soğutmak için"],
    1,
    "Geniş ve ince film daha hızlı buharlaşır.",
  )
  E_(
    "sox",
    13,
    AYR,
    "",
    "Çaydan kafein özütleme",
    "Soxhlet düzeneğinde sürekli özütleme yap.",
    "*sox",
    [
      [
        "Isıtıcıyı aç ve ilk sifonu bekle.",
        (s) => s.n >= 1,
        (s) => {
          s.on = true
          s.n = 1
          s.ex = 0.42
        },
      ],
      [
        "Kafeinin %85’ini özütle.",
        (s) => s.ex >= 0.85,
        (s) => {
          s.n = 4
          s.ex = 0.89
        },
      ],
    ],
    "Her döngüde taze sıcak çözücü kafeini aldı; 4 döngüde büyük kısmı balonda toplandı.",
    "",
    "Aynı çözücü neden defalarca kullanılabilir?",
    ["Kafein uçtuğu için", "Balonda buharlaşan yalnız çözücü olduğu için", "Çözücü azaldığı için"],
    1,
    "Kafein balonda birikir, çözücü damıtılarak saf döner.",
  )
  E_(
    "kolon",
    13,
    AYR,
    "",
    "Kolon kromatografisi: yaprak pigmentleri",
    "Dört pigmenti ayrı ayrı topla.",
    "*kolon",
    [
      [
        "Musluğu aç ve karotenin çıkmasını bekle.",
        (s) => s.z[0] >= 1.02,
        (s) => {
          s.on = true
          s.z = [1.1, 0.5, 0.38, 0.2]
        },
      ],
      [
        "Asetonu artırarak kalan pigmentleri de topla.",
        (s) => s.ck == 4,
        (s) => {
          s.p = 40
          s.z = [1.25, 1.25, 1.2, 1.1]
          s.ck = 4
        },
      ],
    ],
    "Apolar karoten önce, polar ksantofil en son çıktı.",
    "Rf = maddenin yolu / çözücünün yolu",
    "Karoten neden önce iner?",
    ["En ağır olduğu için", "Polar silikaya az tutunduğu için", "Turuncu olduğu için"],
    1,
    "Apolar madde, apolar çözücüyle sürüklenir.",
  )
  E_(
    "jel",
    13,
    AYR,
    "",
    "DNA parmak izi: jel elektroforezi",
    "Örneğin kime ait olduğunu bul.",
    "*jel",
    [
      [
        "Gerilimi uygula ve DNA’yı yürüt.",
        (s) => s.t > 0.75,
        (s) => {
          s.V = 100
          s.t = 0.85
        },
      ],
      [
        "UV ışığını aç ve bantları karşılaştır.",
        (s) => s.uv && s.t > 0.75,
        (s) => {
          s.uv = true
        },
      ],
    ],
    "Örneğin 1000 ve 500 baz çiftlik bantları yalnız Kişi 2 ile aynı.",
    "",
    "DNA neden artı uca yürür?",
    ["Pozitif yüklü olduğu için", "Fosfat grupları negatif yüklü olduğu için", "Ağır olduğu için"],
    1,
    "Fosfat omurgası DNA’ya negatif yük verir.",
  )
  E_(
    "cv",
    13,
    ANL,
    "",
    "Dönüşümlü voltametri",
    "Tepe akımı tarama hızına nasıl bağlı?",
    "*cv",
    [
      [
        "100 mV/s hızla bir tarama yap.",
        (s) => has(s.vs, 1),
        (s) => {
          ST.cv.act(s, "go")
          const q = s.L[s.L.length - 1]
          for (let i = 0; i <= 200; i++) {
            const t = i / 200,
              e = t < 0.5 ? 0.6 - 1.6 * t : -0.2 + 1.6 * (t - 0.5)
            q.p.push([e, ST.cv.I(e, q.v, q.k, t < 0.5 ? 1 : -1)])
          }
          s.t = 1
          s.vs[q.v] = 1
        },
      ],
      [
        "Hızı değiştirip en az iki tarama daha yap.",
        (s) => has(s.vs, 3),
        (s) => {
          for (const v of [50, 300]) {
            const q = { v, k: s.k, p: [] }
            for (let i = 0; i <= 200; i++) {
              const t = i / 200,
                e = t < 0.5 ? 0.6 - 1.6 * t : -0.2 + 1.6 * (t - 0.5)
              q.p.push([e, ST.cv.I(e, v, s.k, t < 0.5 ? 1 : -1)])
            }
            s.L.push(q)
            s.vs[v] = 1
          }
          s.t = 1
        },
      ],
    ],
    "Tarama hızı 4 katına çıkınca tepe akımı yaklaşık 2 katına çıktı.",
    "iₚ ∝ c · √v",
    "Tepe akımından ne bulunabilir?",
    ["Maddenin derişimi", "Kabın hacmi", "Oda sıcaklığı"],
    0,
    "Kan şekeri ölçerler de akımdan derişim hesaplar.",
  )
  E_(
    "tga",
    13,
    MAL,
    "",
    "Termogravimetri: ısınınca ne uçuyor?",
    "Kalsiyum oksalatın üç basamaklı bozunmasını izle.",
    "*tga",
    [
      [
        "CaC₂O₄·H₂O’yu 900 °C’a kadar ısıt.",
        (s) => s.seen.ok,
        (s) => {
          s.m = "ok"
          s.on = 1
          s.t = 1
          s.seen.ok = 1
        },
      ],
      [
        "CuSO₄·5H₂O’yu ısıt.",
        (s) => s.seen.cu,
        (s) => {
          s.m = "cu"
          s.on = 1
          s.t = 1
          s.seen.cu = 1
        },
      ],
    ],
    "Sırayla H₂O, CO ve CO₂ ayrıldı; geriye CaO kaldı.",
    "CaC₂O₄·H₂O → CaC₂O₄ → CaCO₃ → CaO",
    "146 g/mol olan CaC₂O₄·H₂O’da suyun payı yüzde kaçtır?",
    ["%12,3", "%18", "%44"],
    0,
    "18 / 146 = 0,123.",
  )
  E_(
    "erime",
    13,
    MAL,
    "",
    "Erime noktasıyla saflık denetimi",
    "Saf ve katışkılı örneği karşılaştır.",
    "*erime",
    [
      [
        "Saf örneği ısıtıp erime aralığını bul.",
        (s) => Object.keys(s.rec).some((k) => k.endsWith("1")),
        (s) => {
          s.rec.ben1 = [121.4, 122.6]
          s.T = 123
        },
      ],
      [
        "Katışkılı örneği ölç.",
        (s) => Object.keys(s.rec).some((k) => k.endsWith(".9")),
        (s) => {
          s.s = ".9"
          s.rec["ben.9"] = [109, 117]
          s.T = 118
        },
      ],
    ],
    "Katışkılı örnek daha düşük sıcaklıkta ve daha geniş aralıkta eridi.",
    "",
    "Erime aralığı geniş olan örnek için ne denir?",
    ["Çok saf", "Katışkılı", "Yanlış tartılmış"],
    1,
    "Katışkı kristal düzenini bozar.",
  )
  E_(
    "polari",
    13,
    SPK,
    "",
    "Polarimetre: şeker ışığı çevirir",
    "Şeker çözeltilerinin optik çevirmesini ölç.",
    "*polari",
    [
      [
        "Sakkarozda karanlık noktayı bulup kaydet.",
        (s) => s.rec.some((q) => q[0] == "sak"),
        (s) => {
          s.a = Math.round(ST.polari.al(s))
          s.rec.push(["sak", s.k, s.a])
        },
      ],
      [
        "Fruktozu ölç: çevirme yönü nasıl?",
        (s) => s.rec.some((q) => q[0] == "fru"),
        (s) => {
          s.m = "fru"
          s.a = Math.round(ST.polari.al(s))
          s.rec.push(["fru", s.k, s.a])
        },
      ],
    ],
    "Sakkaroz ışığı sağa (+), fruktoz sola (−) çevirdi.",
    "α = [α] · l · c",
    "Optikçe etkin molekülün özelliği nedir?",
    ["Renkli olması", "Ayna görüntüsüyle çakışmaması (kiral)", "Büyük olması"],
    1,
    "Kiral karbon, polarize ışığın düzlemini çevirir.",
  )
  E_(
    "sem",
    13,
    MAL,
    "",
    "Elektron mikroskobuyla nano dünyaya bakış",
    "Dört örneği uygun büyütmede görüntüle.",
    "*sem",
    [
      [
        "Tuz kristalini netleştir.",
        (s) => s.seen.tuz,
        (s) => {
          s.m = "tuz"
          s.z = 3
          s.seen.tuz = 1
        },
      ],
      [
        "Öteki üç örneği de görüntüle.",
        (s) => has(s.seen, 4),
        (s) => {
          for (const k of ["tuz", "pol", "cnt", "nan"]) s.seen[k] = 1
          s.m = "nan"
          s.z = 4.8
        },
      ],
    ],
    "Tuz ve polen bin kat, nanotüp ve nanoparçacık yüz bin kata yakın büyütmede göründü.",
    "",
    "Işık mikroskobu nanotüpü neden gösteremez?",
    ["Işığın dalga boyu çok uzun olduğu için", "Mercek kirli olduğu için", "Tüpler siyah olduğu için"],
    0,
    "Ayrıntı sınırı, kullanılan dalga boyunun yaklaşık yarısıdır.",
  )

  return EX
}
