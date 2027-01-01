type Experiment = {
  heading: string
  options: string[]
  // Değişken, ad, en küçük, en büyük, başlangıç, birim, adım
  ranges: [string, string, number, number, number, string, number?][]
  action?: string
  hint: string
  explanation: string
  // Görevlerin denetimi, deneyin kendi dosyasındaki tasks listesinde aynı sırayla durur.
  tasks?: string[]
  // MEB Fizik Dersi Öğretim Programı (2026) öğrenme çıktıları
  outcomes?: string[]
}
export const program = "https://mufredat.meb.gov.tr/Dosyalar/2026518151437471-fizikd%C3%B6p.pdf"
export const guide: Record<string, Experiment> = {
  vektorler: {
    heading: "Yöntem",
    options: ["Uç uca ekleme", "Paralelkenar"],
    ranges: [
      ["a", "A kuvveti", 1, 6, 4, " N", 0.5],
      ["b", "B kuvveti", 1, 6, 3, " N", 0.5],
      ["angle", "Aradaki açı", 0, 180, 60, "°", 5],
    ],
    hint: "B okunun ucunu sürükle.",
    explanation:
      "Vektörel niceliklerin büyüklüğü kadar yönü de önemlidir. İki kuvvet aynı yöndeyse büyüklükleri toplanır, zıt yöndeyse çıkarılır. Diğer açılarda bileşke bu iki değerin arasında kalır. Uç uca ekleme ve paralelkenar yöntemleri her zaman aynı bileşkeyi verir. Izgaranın bir karesi 1 N’dur.",
    tasks: [
      "A = 3 N ve B = 4 N ile 5 N’luk bileşke elde et.",
      "İki kuvvetin birbirini dengelemesini sağla.",
      "Aynı yönlü iki kuvvetle 10 N’luk bileşke elde et.",
    ],
    outcomes: ["FİZ.9.2.3", "FİZ.9.2.4"],
  },
  "kaldirma-kuvveti": {
    heading: "Sıvı",
    options: ["Su", "Tuzlu su", "Zeytinyağı"],
    ranges: [
      ["density", "Cismin özkütlesi", 0.1, 3, 0.6, " g/cm³", 0.01],
      ["volume", "Cismin hacmi", 1, 8, 4, " L", 0.5],
    ],
    hint: "Taşan sıvının hacmini cismin batan hacmiyle karşılaştır.",
    explanation:
      "Sıvı, içindeki cisme yukarı yönlü bir kaldırma kuvveti uygular. Bu kuvvet, cismin yerini değiştirdiği sıvının ağırlığına eşittir. Cismin yüzmesini ya da batmasını ağırlığı değil, özkütlesinin sıvınınkine oranı belirler. Kap ağzına kadar dolu olduğu için batan hacim kadar sıvı taşar.",
    tasks: [
      "Cismi sıvının içinde askıda bırak.",
      "Buz gibi davranan bir cisim yap: suda hacminin %90’ı batsın.",
      "Suda yüzen ama zeytinyağında batan bir cisim bul.",
    ],
    outcomes: ["FİZ.9.3.5", "FİZ.9.3.6"],
  },
  bernoulli: {
    heading: "Boru",
    options: ["Düz boru", "Daralan boru", "Çok daralan boru"],
    ranges: [
      ["speed", "Geniş kesitte sürat", 0.5, 2, 1, " m/s", 0.1],
      ["ratio", "Dar kesitin alanı", 40, 100, 60, "%", 5],
    ],
    action: "Akışı başlat",
    hint: "Ortadaki ince borunun su düzeyini izle.",
    explanation:
      "Borudan her saniye aynı hacimde su geçtiği için kesit daraldıkça su hızlanır. Hızlanan suyun kinetik enerjisi artar, basıncı düşer. Bernoulli ilkesi bu ilişkiyi açıklar: p + ½ρv² yatay boru boyunca sabittir. Suyun sıkışmadığını ve sürtünmesiz aktığını kabul ediyoruz. Çizimde borunun genişliği kesit alanıyla orantılıdır.",
    tasks: [
      "Dar kesitteki sürati geniş kesittekinin iki katı yap.",
      "Basınç farkını sıfıra indir.",
      "Su düzeyleri arasındaki farkı en az 50 cm yap.",
    ],
    outcomes: ["FİZ.9.3.7"],
  },
  "hal-degisimi": {
    heading: "İşlem",
    options: ["Isıt", "Soğut"],
    ranges: [
      ["mass", "Kütle", 100, 300, 200, " g", 10],
      ["power", "Isı aktarım gücü", 500, 2000, 1000, " W", 100],
    ],
    action: "Başlat",
    hint: "Zamanda gezinmek için grafiği sürükle.",
    explanation:
      "−20 °C’deki buz ısı aldıkça ısınır, erir, yeniden ısınır ve kaynar. Hâl değişimi boyunca ısı verilmeye devam edilse de sıcaklık sabit kalır. Öz ısılar buz için 2,1, su için 4,18, buhar için 2,0 J/g°C; erime ısısı 334 J/g, buharlaşma ısısı 2260 J/g alınmıştır. Deney 1 atm basınçtadır, çevreye ısı kaybı yoktur. Tanecik çizimi temsilidir.",
    tasks: [
      "Buzun tamamını erit.",
      "Sıcaklığın 100 °C’de sabit kaldığı aralığa gel.",
      "Buzu en çok 5 dakikada tamamen buhara dönüştür.",
    ],
    outcomes: ["FİZ.9.4.2", "FİZ.9.4.3"],
  },
  "hareket-grafikleri": {
    heading: "Hareket",
    options: ["Sabit hız", "Hızlanan", "Yavaşlayan"],
    ranges: [
      ["v0", "İlk hız", 0, 20, 10, " m/s"],
      ["a", "İvme", -4, 4, 2, " m/s²", 0.5],
    ],
    action: "Hareketi başlat",
    hint: "Bir ana gitmek için grafiğin üzerinde sürükle.",
    explanation:
      "Aynı hareketi üç grafikle izliyorsun. Konum-zaman grafiğinin eğimi hızı, hız-zaman grafiğinin eğimi ivmeyi verir. Hız-zaman grafiği ile zaman ekseni arasındaki alan yer değiştirmedir, eksenin altında kalan alan negatif sayılır. İvme hıza zıt yöndeyse araç önce yavaşlar, durur ve geri döner.",
    tasks: [
      "Sabit hızla 8 saniyede 80 m yol al.",
      "Aracı yavaşlatıp geri döndür.",
      "Durgun hâlden başlayıp 8 saniyede 64 m git.",
    ],
    outcomes: ["FİZ.10.1.1", "FİZ.10.1.2", "FİZ.10.1.3"],
  },
  "mekanik-enerji": {
    heading: "Pist",
    options: ["Sürtünmesiz", "Az sürtünmeli", "Çok sürtünmeli"],
    ranges: [
      ["height", "Bırakma yüksekliği", 1, 10, 8, " m", 0.5],
      ["mass", "Kütle", 1, 10, 2, " kg"],
    ],
    action: "Topu bırak",
    hint: "Topu pist üzerinde sürükleyerek yüksekliği seç.",
    explanation:
      "Sürtünme yoksa kinetik ve potansiyel enerjinin toplamı değişmez. Topun en alttaki sürati v = √(2gh) bağıntısıyla bulunur ve kütleye bağlı değildir. Sürtünme varsa mekanik enerji ısıya dönüşür, toplam enerji yine korunur. Topun dönmesini hesaba katmıyor, sürtünme kuvvetini pist boyunca sabit kabul ediyoruz.",
    tasks: [
      "Sürtünmesiz pistte topu 5 m’den bırak. En büyük süratini oku.",
      "Aynı yükseklikten, kütlesi farklı ikinci bir top bırak. Sürat değişti mi?",
      "Çok sürtünmeli pistte top durana kadar bekle.",
    ],
    outcomes: ["FİZ.10.2.4"],
  },
  direncler: {
    heading: "Bağlantı",
    options: ["Yalnız R₁", "Seri", "Paralel"],
    ranges: [
      ["volts", "Pil gerilimi", 1, 24, 12, " V"],
      ["r1", "R₁", 2, 20, 6, " Ω"],
      ["r2", "R₂", 2, 20, 4, " Ω"],
    ],
    action: "Akımı izle",
    hint: "Aynı dirençleri bir seri, bir paralel bağla.",
    explanation:
      "Seri bağlı dirençlerde akım aynıdır, eşdeğer direnç dirençlerin toplamıdır. Paralel bağlı dirençlerde gerilim aynıdır, eşdeğer direnç en küçük dirençten de küçük olur. Pilin iç direncini ve tellerin direncini ihmal ediyoruz. Noktaların hızı akımla orantılıdır.",
    tasks: [
      "Seri bağlamada R₁’in gerilimini R₂’ninkinin iki katı yap.",
      "Paralel bağlamada eşdeğer direnci 5 Ω yap.",
      "Paralel bağlamada ana kol akımını 6 A yap.",
    ],
    outcomes: ["FİZ.10.3.3", "FİZ.10.3.4"],
  },
  sarkac: {
    heading: "Sarkaç",
    options: ["Yay sarkacı", "Basit sarkaç"],
    ranges: [
      ["mass", "Kütle", 0.5, 5, 1, " kg", 0.5],
      ["k", "Yay sabiti", 10, 100, 40, " N/m", 5],
      ["length", "İp uzunluğu", 0.1, 2, 0.5, " m", 0.05],
    ],
    action: "Salınımı başlat",
    hint: "Grafikte iki tepe arası bir periyottur.",
    explanation:
      "Periyot, bir tam salınımın süresidir. Frekans, saniyedeki salınım sayısıdır ve periyodun tersine eşittir. Yay sarkacında periyodu kütle ve yay sabiti, basit sarkaçta ipin uzunluğu ve yer çekimi ivmesi belirler. Basit sarkaç bağıntısı küçük açılar içindir. Sürtünmeyi ihmal ediyoruz. Çizimde ipin boyu ölçekli değildir.",
    tasks: [
      "Yay sarkacında yalnız kütleyi dört katına çıkar. Periyot kaç katına çıktı?",
      "Periyodu 2 s olan bir basit sarkaç yap.",
      "Basit sarkaçta kütleyi değiştirip salınımı başlat. Periyot değişti mi?",
    ],
    outcomes: ["FİZ.10.4.1"],
  },
  "egik-duzlem": {
    heading: "Yüzey",
    options: ["Sürtünmesiz", "Tahta", "Kauçuk"],
    ranges: [
      ["angle", "Eğim açısı", 0, 60, 25, "°"],
      ["mu", "Sürtünme katsayısı", 0, 1, 0.3, "", 0.05],
      ["mass", "Kütle", 1, 10, 2, " kg"],
    ],
    action: "Cismi bırak",
    hint: "Oklar cisme etki eden kuvvetleri gösterir.",
    explanation:
      "Ağırlığın düzleme paralel bileşeni cismi aşağı çeker, dik bileşeni yüzeye bastırır. Cisim, paralel bileşen en büyük sürtünme kuvvetini aşınca kayar. Kaymaya başladığı açı için tan θ = μ olur ve bu açı kütleye bağlı değildir. Gerçekte statik sürtünme katsayısı kinetikten biraz büyüktür, burada ikisini eşit alıyoruz. Yüzeylerin katsayıları örnek değerlerdir.",
    tasks: [
      "μ = 0,3 iken cismin kaymaya başladığı en küçük tam sayı açıyı bul.",
      "Sürtünmesiz düzlemde ivmeyi yer çekimi ivmesinin yarısı yap.",
      "Kütleyi değiştirip cismi bırak. İvme değişti mi?",
    ],
    outcomes: ["FİZ.11.1.5", "FİZ.11.1.7"],
  },
  "cembersel-hareket": {
    heading: "İp",
    options: ["İpe bağlı", "İpi kes"],
    ranges: [
      ["radius", "Yarıçap", 1, 5, 2, " m", 0.5],
      ["speed", "Sürat", 1, 10, 4, " m/s", 0.5],
      ["mass", "Kütle", 1, 10, 2, " kg"],
    ],
    action: "Döndür",
    hint: "Cisim dönerken ipi kes.",
    explanation:
      "Düzgün çembersel harekette sürat sabittir, hızın yönü her an değişir. Hız yörüngeye teğet, ivme ve net kuvvet merkeze yöneliktir. Yatay ve sürtünmesiz bir masaya yukarıdan bakıyorsun, net kuvvet ipteki gerilmedir. Okların boyu temsilidir, büyüklükleri sayılardan oku. İp koparsa cisim merkezden dışarı değil, o andaki hızının yönünde gider.",
    tasks: [
      "İpi kes ve cismin gittiği doğrultuya bak.",
      "Merkezcil kuvveti 100 N yap.",
      "Başlangıç ayarlarında yalnız yarıçapı iki katına çıkar. Kuvvet ne oldu?",
    ],
    outcomes: ["FİZ.11.1.9", "FİZ.11.1.10"],
  },
  induksiyon: {
    heading: "Bobine dönük kutup",
    options: ["N kutbu sağda", "S kutbu sağda"],
    ranges: [
      ["turns", "Sarım sayısı", 50, 500, 200, "", 50],
      ["speed", "En büyük sürat", 10, 100, 40, " cm/s", 5],
    ],
    action: "Mıknatısı salındır",
    hint: "Mıknatısı bobinin içinden sürükleyerek geçir.",
    explanation:
      "Bobinden geçen manyetik akı değiştiğinde bobinin uçları arasında indüksiyon gerilimi oluşur. Gerilim, sarım sayısı ve akının değişim hızıyla orantılıdır. Eksi işareti, oluşan akımın akıdaki değişime karşı koyduğunu anlatır. Mıknatıs bobine girerken ve çıkarken akı zıt yönde değiştiği için ibre iki yana sapar. Mıknatısı küçük bir manyetik dipol, tüm sarımları aynı yerde kabul ediyoruz.",
    tasks: [
      "Mıknatısı elinle hareket ettirip gerilim oluştur.",
      "Kutupları ters çevir. İbrenin sapma yönü nasıl değişti?",
      "En büyük gerilimi 3 V’un üstüne çıkar.",
    ],
    outcomes: ["FİZ.11.2.10", "FİZ.11.2.11", "FİZ.11.2.12"],
  },
  kirilma: {
    heading: "Ortamlar",
    options: ["Havadan suya", "Havadan cama", "Sudan havaya", "Camdan havaya"],
    ranges: [
      ["angle", "Gelme açısı", 0, 89, 40, "°"],
      ["n1", "1. ortamın indisi", 1, 2.5, 1, "", 0.01],
      ["n2", "2. ortamın indisi", 1, 2.5, 1.33, "", 0.01],
    ],
    hint: "Işık kaynağını sürükle.",
    explanation:
      "Işığın sürati ortama göre değişir. Kırılma indisi, ışığın boşluktaki süratinin o ortamdaki süratine oranıdır. Açılar yüzeyden değil, yüzeye dik olan normalden ölçülür. Işık çok kırıcı ortamdan az kırıcı ortama sınır açısından büyük bir açıyla gelirse tam yansır. Yansıyan ve kırılan ışınların koyuluğu, taşıdıkları ışık oranıyla artar. Çok zayıf ışınlar görülebilsin diye olduğundan koyu çizilir.",
    tasks: [
      "Tam yansıma oluştur.",
      "Sudan havaya geçişte, ışığın çıkabildiği en büyük tam sayı gelme açısını bul.",
      "Eğik gelen ışığın doğrultusunu değiştirmeden geçmesini sağla.",
    ],
    outcomes: ["FİZ.11.3.5"],
  },
  "tork-ve-denge": {
    heading: "Kütle oranı",
    options: ["1 : 1", "1 : 2", "1 : 3"],
    ranges: [
      ["left", "Sol kütle", 10, 80, 20, " kg", 5],
      ["farLeft", "Sol uzaklık", 0.3, 2, 1.5, " m", 0.1],
      ["right", "Sağ kütle", 10, 80, 40, " kg", 5],
      ["farRight", "Sağ uzaklık", 0.3, 2, 1.5, " m", 0.1],
    ],
    hint: "Kütleleri kalas üzerinde sürükle.",
    explanation:
      "Tork, kuvvetin döndürme etkisidir. Kuvvet kalasa dikken kuvvet ile destek noktasına olan uzaklığın çarpımına eşittir. İki taraftaki torklar eşitlenince kalas dengede kalır. Bu yüzden hafif bir çocuk, desteğe yakın oturan bir yetişkini dengeleyebilir. Kalasın ağırlık merkezi desteğin üzerindedir, torkları kalas yataydayken hesaplıyoruz.",
    tasks: [
      "Kütleleri farklı iki cismi dengele.",
      "Hafif cisim sağdayken kalası saat yönünde döndür.",
      "İki taraftaki torku da 196,2 N·m yap.",
    ],
    outcomes: ["FİZ.12.1.1", "FİZ.12.1.2"],
  },
  momentum: {
    heading: "Çarpışma türü",
    options: ["Esnek", "Kısmen esnek", "Kenetlenen"],
    ranges: [
      ["m1", "1. aracın kütlesi", 1, 10, 4, " kg"],
      ["v1", "1. aracın hızı", 0, 6, 3, " m/s", 0.5],
      ["m2", "2. aracın kütlesi", 1, 10, 2, " kg"],
      ["v2", "2. aracın hızı", -6, 6, -1, " m/s", 0.5],
    ],
    action: "Çarpıştır",
    hint: "Eksi işaretli hız sola doğrudur.",
    explanation:
      "Momentum, kütle ile hızın çarpımıdır ve yönlüdür. Dışarıdan net kuvvet etki etmezse çarpışmadan önceki ve sonraki toplam momentum eşittir. Kinetik enerji ise yalnız esnek çarpışmada korunur. Kısmen esnek çarpışmada araçların birbirinden uzaklaşma sürati, yaklaşma süratinin yarısıdır. Yol sürtünmesizdir.",
    tasks: [
      "Eşit kütleli araçlarla esnek çarpışma yap. Hızlar yer değiştirdi mi?",
      "Duran ağır bir araca çarpan hafif aracı geri döndür.",
      "Kenetlenen araçların çarpışmadan sonra durmasını sağla.",
    ],
    outcomes: ["FİZ.12.1.4"],
  },
  fotoelektrik: {
    heading: "Metal",
    options: ["Sezyum", "Sodyum", "Çinko"],
    ranges: [
      ["wave", "Dalga boyu", 200, 700, 500, " nm", 5],
      ["power", "Işık şiddeti", 10, 100, 50, "%", 10],
    ],
    action: "Işığı aç",
    hint: "Önce dalga boyunu, sonra şiddeti değiştir.",
    explanation:
      "Işık, enerjisi frekansıyla orantılı fotonlardan oluşur. Bir foton tek bir elektronla etkileşir. Foton enerjisi metalin bağlanma enerjisinden (eşik enerjisi) büyükse elektron kopar, artan enerji elektronun kinetik enerjisi olur. Işık şiddeti foton sayısını değiştirir, fotonların enerjisini değiştirmez. Bağlanma enerjileri yaklaşık değerlerdir. Gerçekte fotonların yalnız küçük bir kısmı elektron koparır.",
    tasks: [
      "Kırmızı ışığın (en az 650 nm) şiddetini %100 yapıp ışığı aç. Elektron koptu mu?",
      "Çinkodan elektron kopar.",
      "Sodyumdan elektron koparabilen en büyük dalga boyunu bul.",
    ],
    outcomes: ["FİZ.12.4.1", "FİZ.12.4.2"],
  },
  "egik-atis": {
    heading: "Atış açısı",
    options: ["30°", "45°", "60°"],
    ranges: [
      ["angle", "Açı", 0, 85, 45, "°"],
      ["speed", "İlk hız", 5, 50, 30, " m/s"],
      ["height", "Atış yüksekliği", 0, 50, 0, " m"],
    ],
    action: "Fırlat",
    hint: "Yönü değiştirmek için oku sürükle.",
    explanation:
      "Hava direncini ihmal ediyoruz. Yatay hız sabittir, düşey hız her saniye 9,81 m/s azalır. Yerden yapılan atışlarda en uzun menzil 45°’de elde edilir ve toplamı 90° olan iki açı aynı menzili verir. Açı 0° ise atış yataydır. Son üç atışın yörüngesi karşılaştırma için ekranda kalır, Sıfırla düğmesi hepsini siler.",
    tasks: [
      "Aynı hızla yerden 30° ve 60° açıyla atış yap. Menzilleri karşılaştır.",
      "Cismi 20 m yükseklikten yatay at.",
      "Yerden yapılan bir atışta menzili 50 m yap.",
    ],
    outcomes: ["FİZ.11.1.3"],
  },
  dalgalar: {
    heading: "Dalga kaynağı",
    options: ["İki kaynak", "Çift yarık", "Tek yarık"],
    ranges: [
      ["wave", "Dalga boyu", 16, 60, 34, " mm"],
      ["gap", "Aralık", 40, 180, 108, " mm"],
    ],
    action: "Dalgaları başlat",
    hint: "Sağdaki eğri ortalama şiddeti gösterir.",
    explanation:
      "Eş fazlı iki noktasal kaynağın dalgaları üst üste biner. Yol farkı dalga boyunun tam katıysa dalgalar birbirini güçlendirir, tek sayıda yarım dalga boyuna eşitse söndürür. Dar yarıkları eş genlikli noktasal kaynaklar olarak modelliyoruz. Yayılmayla genlik kaybını ve yarık genişliğini ihmal ediyoruz.",
    tasks: [
      "Yarıklardan birini kapat. Girişim deseni ne oldu?",
      "Çift yarıkta aralığı dalga boyunun en az 5 katı yapıp saçakları sıklaştır.",
      "Çift yarıkta aralığı dalga boyunun tam 2 katı yap.",
    ],
    outcomes: ["FİZ.12.3.2", "FİZ.12.3.3"],
  },
  "mercek-ve-aynalar": {
    heading: "Optik eleman",
    options: ["İnce kenarlı mercek", "Kalın kenarlı mercek", "Çukur ayna", "Tümsek ayna"],
    ranges: [
      ["distance", "Cisim uzaklığı", 5, 60, 36, " cm"],
      ["focus", "Odak uzaklığı", 8, 24, 14, " cm"],
    ],
    hint: "Yeşil oku yatay sürükle.",
    explanation:
      "Asal eksene yakın ışınlar için 1/f = 1/dₒ + 1/dᵢ bağıntısını kullanıyoruz. Kesikli çizgiler ışınların uzantılarıdır. Işınlar kesişirse gerçek, yalnız uzantıları kesişirse sanal görüntü oluşur. Turuncu ok görüntüyü gösterir. F odak noktasıdır.",
    tasks: [
      "İnce kenarlı mercek ya da çukur aynada cisimle aynı boyda, ters bir görüntü oluştur.",
      "Büyüteç yap: düz ve cisimden büyük bir görüntü elde et.",
      "Kalın kenarlı mercekte ya da tümsek aynada cismi yaklaştır. Görüntü hiç ters döndü mü?",
    ],
    outcomes: ["FİZ.11.3.4", "FİZ.11.3.10"],
  },
  "elektrik-devresi": {
    heading: "Bağlantılar",
    options: ["Son teli çıkar", "Telleri kaldır", "Örnek devre"],
    ranges: [
      ["volts", "Pil gerilimi", 1, 12, 6, " V"],
      ["resistance", "Direnç", 1, 50, 10, " Ω"],
    ],
    hint: "Bir teli çıkarmak için ucuna dokun.",
    explanation:
      "İki boş ucu sırayla seçerek bir tel ekle. Her uca bir tel bağlayabilirsin. Pilin iki kutbu arasında kapalı bir yol oluştuğunda akım geçer. Ampulün direnci sabit 10 Ω kabul edilir. Akım I = V/R, ampulün gücü P = I²R ile hesaplanır.",
    tasks: [
      "Ampulü yak.",
      "Ampulün gücünü 10 W’ın üstüne çıkar.",
      "Kısa devre oluştur ve ne olduğunu oku.",
    ],
    outcomes: ["FİZ.10.3.1", "FİZ.10.3.3"],
  },
  "elektrik-alani": {
    heading: "Yükler",
    options: ["Zıt yükler", "İki pozitif", "İki negatif"],
    ranges: [
      ["left", "A konumu", 10, 90, 28, "%"],
      ["right", "B konumu", 10, 90, 72, "%"],
    ],
    hint: "Yükleri çizim üzerinde sürükle.",
    explanation:
      "Her noktada iki eşit büyüklükteki yükün alanlarını vektörel olarak topluyoruz. Oklar, o konumdaki pozitif bir deneme yüküne etki edecek kuvvetin yönünü gösterir. Üç boyutlu alanın yüklerden geçen düzlemdeki çizgilerini görüyorsun.",
    tasks: [
      "İki pozitif yükün tam ortasında alan çizgilerine ne olduğuna bak.",
      "Zıt yükleri birbirine yaklaştır. Çizgiler nerede sıklaştı?",
      "Yükleri sürükleyip üst üste, düşey doğrultuda diz.",
    ],
    outcomes: ["FİZ.11.2.2"],
  },
  "birim-cember": {
    heading: "Grafikler",
    options: ["İkisi", "Sinüs", "Kosinüs"],
    ranges: [["angle", "Açı", 0, 360, 135, "°"]],
    action: "Döndür",
    hint: "Çemberdeki noktayı sürükle.",
    explanation:
      "Birim çemberin yarıçapı 1’dir. Pozitif yatay eksenden saat yönünün tersine ölçülen açının kosinüsü noktanın yatay, sinüsü düşey koordinatıdır. Açı 360° olduğunda iki grafik de bir tam dönem çizer.",
  },
  "koni-kesitleri": {
    heading: "Kesit",
    options: ["Çember", "Elips", "Parabol", "Hiperbol"],
    ranges: [
      ["tilt", "Düzlemin eğimi", 0, 85, 26, "°"],
      ["view", "Bakış açısı", -70, 70, -26, "°"],
    ],
    hint: "Bakış açısını değiştirmek için sürükle.",
    explanation:
      "Çift koninin yan doğruları yatayla 45° açı yapar. Yatay bir düzlem çember verir. Düzlemi eğdikçe kesit elipse dönüşür. Düzlem yan doğrulardan birine paralelse parabol, iki koniyi de kesiyorsa hiperbol oluşur. Açık eğrilerin yalnızca görünen kısmı çizilir.",
  },
  mandelbrot: {
    heading: "Bölge",
    options: ["Bütün küme", "Denizatı vadisi", "Sarmal"],
    ranges: [],
    hint: "Yaklaşmak için dokun, gezinmek için sürükle.",
    explanation:
      "Her piksel karmaşık bir c sayısıdır. Sıfırdan başla ve her adımda z yerine z² + c yaz. Mutlak değeri 2’yi aşan noktalar kümenin dışındadır. Renkler bu sınıra ne kadar hızlı ulaşıldığını gösterir. Koyu bölgelerde seçilen adım sayısında kaçış gözlenmemiştir.",
  },
}
