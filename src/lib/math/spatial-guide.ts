type SpatialGuide = {
  heading: string
  options: string[]
  start: number
  slider: string
  toggle: string
  explanation: string
  references: [string, string][]
}

export const spatialGuide: Record<string, SpatialGuide> = {
  "menger-sungeri": {
    heading: "Fraktal adımı",
    options: ["Başlangıç", "1. adım", "2. adım", "3. adım"],
    start: 2,
    slider: "Görünen katman",
    toggle: "Ön katmanı boya",
    explanation:
      "Bir küpü 27 eş küpe ayır. Ortadaki küpü ve altı yüzün merkezindeki küpleri çıkar. Kalan 20 küpün her biri için aynı işlemi tekrarla. n adım sonunda 20ⁿ küp kalır. Her birinin ayrıtı ilk ayrıtın 1/3ⁿ katıdır. Bütün katmanlar görünürken hacim oranı (20/27)ⁿ olur. Kaydırıcıyla önden katman kaldırdığında alttaki ölçüler yalnızca ekranda kalan kısmı gösterir.",
    references: [["MengerSponge", "Menger süngeri"]],
  },
  "torus-dugumleri": {
    heading: "Sarım sayıları (p, q)",
    options: ["Yonca (2, 3)", "(2, 5)", "(3, 4)", "Hopf (2, 2)"],
    start: 0,
    slider: "Yolda ilerleme",
    toggle: "Torus ağını göster",
    explanation:
      "Simit biçimindeki yüzeye torus denir. İp büyük çember boyunca p tur atarken tüpün çevresine q kez sarılır. p ile q aralarında asalsa tek bir kapalı yol oluşur. Ortak bölenlerin en büyüğü d ise d ayrı yol vardır. Her yol p/d ve q/d tur atar. Hopf örneğinde iki halka birbirine geçer. İşaretçi yalnızca turkuaz yolu izler. Yüzde, yol parametresindeki ilerlemeyi gösterir.",
    references: [
      ["TorusKnot", "Torus düğümü"],
      ["HopfLink", "Hopf halkaları"],
    ],
  },
  "donel-cisimler": {
    heading: "Dönen bölge",
    options: ["Dikdörtgen", "Dik üçgen", "Yarım daire"],
    start: 2,
    slider: "Dönüş açısı",
    toggle: "Yüzey ağını göster",
    explanation:
      "Dikdörtgeni uzun kenarı, dik üçgeni uzun dik kenarı, yarım daireyi çapı etrafında döndür. Üç cismin de yarıçapı 1, yüksekliği 2 birimdir. Tam turda silindirin hacmi πr²h, konininki πr²h/3, küreninki 4πr³/3 olur. Her eşit açı aynı hacmi tarar. Örneğin 90° döndürünce tam hacmin dörtte biri oluşur. Hacimler birim küp cinsindendir.",
    references: [
      ["SolidofRevolution", "Dönel cisim"],
      ["Sphere", "Küre"],
    ],
  },
  "ikinci-derece-yuzeyler": {
    heading: "Yüzey",
    options: ["Eyer", "Çanak", "Hiperboloit"],
    start: 0,
    slider: "Kesit yüksekliği",
    toggle: "Düzlemi göster",
    explanation:
      "Yatay düzlemde y = h sabittir. Eyer yüzeyinde (hiperbolik paraboloit) x² − z² = h elde edilir. Sıfırda x = z ve x = −z doğruları kesişir. Çanakta (dönel paraboloit) x² + z² = h olduğundan sıfırda yalnızca tepe noktası kalır. Tek yapraklı hiperboloitte x² + z² = 0,36 + h² olur. En dar çemberin yarıçapı 0,6 birimdir. Sonsuza uzanan yüzeylerin yalnızca bir bölümü çizilmiştir.",
    references: [
      ["HyperbolicParaboloid", "Eyer"],
      ["EllipticParaboloid", "Çanak"],
      ["One-SheetedHyperboloid", "Tek yapraklı hiperboloit"],
    ],
  },
  "sierpinski-dortyuzlusu": {
    heading: "Fraktal adımı",
    options: ["Başlangıç", "1. adım", "2. adım", "3. adım", "4. adım"],
    start: 3,
    slider: "Parça aralığı",
    toggle: "Köşeleri renklendir",
    explanation:
      "Düzgün dörtyüzlünün her köşesinde yarı ölçekli bir kopya bırak. Her kopyanın hacmi öncekinin sekizde biri olduğundan dört kopyanın toplam hacmi yarıya iner. Aralık yalnızca ilk dört grubu birbirinden uzaklaştırır. Hacim oranı başlangıç dörtyüzlüsüne göredir.",
    references: [["SierpinskiTetrahedron", "Sierpiński Dörtyüzlüsü"]],
  },
  helis: {
    heading: "Sarım sayısı",
    options: ["2 tur", "3 tur", "5 tur"],
    start: 1,
    slider: "Helis adımı",
    toggle: "Silindiri göster",
    explanation:
      "Bir tam turda eksen boyunca alınan yola adım denir. Yarıçap 1 birimdir. Silindirin yan yüzünü açarsan her tur, dik kenarları 2π ve adım uzunluğu olan bir dik üçgenin hipotenüsüne dönüşür. Toplam uzunluk bu hipotenüsün tur sayısıyla çarpımıdır.",
    references: [["Helix", "Helis"]],
  },
  "lissajous-egrileri": {
    heading: "Frekans oranı",
    options: ["1 ∶ 2 ∶ 3", "2 ∶ 3 ∶ 5", "3 ∶ 4 ∶ 7"],
    start: 1,
    slider: "Faz farkı",
    toggle: "İzdüşümü göster",
    explanation:
      "Düzlemdeki Lissajous eğrisine üçüncü bir hareket ekliyoruz. x = sin(at + φ), y = sin(bt), z = cos(ct) ve 0 ≤ t ≤ 2π. Tam sayı frekansları nedeniyle yol kapanır. Turuncu çizgi eğrinin arkadaki düzleme dik izdüşümüdür. İzdüşümde çakışan noktalar uzayda ayrı olabilir.",
    references: [["LissajousCurve", "Lissajous Eğrileri"]],
  },
  "bezier-egrisi": {
    heading: "Eğrinin derecesi",
    options: ["İkinci derece", "Üçüncü derece", "Dördüncü derece"],
    start: 1,
    slider: "Parametre",
    toggle: "Ara adımları göster",
    explanation:
      "De Casteljau yönteminde her komşu nokta çifti arasında aynı t oranında ilerle. Elde ettiğin yeni noktalarla işlemi tek bir nokta kalana kadar tekrarla. Kırmızı nokta bu son noktadır. Eğri her iki uçtan geçer. Ara kontrol noktaları eğrinin yönünü belirler.",
    references: [["BezierCurve", "Bézier Eğrisi"]],
  },
  "dik-prizmalar": {
    heading: "Düzgün taban",
    options: ["Üçgen", "Kare", "Altıgen", "Sekizgen"],
    start: 2,
    slider: "Yükseklik",
    toggle: "Taban üçgenleri",
    explanation:
      "Her taban, yarıçapı 1 birim olan bir çemberin içine çizilmiştir. n kenarlı düzgün çokgenin alanı A = n sin(360°/n)/2 olur. Hacim Ah, toplam yüzey alanı ise iki taban alanı ile çevre × yükseklik çarpımının toplamıdır.",
    references: [["Prism", "Dik Prizmalar"]],
  },
  "kesik-piramit": {
    heading: "Taban",
    options: ["Üçgen", "Kare", "Altıgen"],
    start: 1,
    slider: "Kesit yüksekliği",
    toggle: "Tepeyi tamamla",
    explanation:
      "Başlangıç piramidinin yüksekliği 2, tabanının çevrel çember yarıçapı 1 birimdir. Tabandan h kadar yukarıda kesilirse üst tabanın uzunlukları 1 − h/2 katsayısıyla küçülür. Alt ve üst alanlar A ve B ise kalan hacim h(A + √(AB) + B)/3 olur.",
    references: [["PyramidalFrustum", "Kesik Piramit"]],
  },
  "cavalieri-ilkesi": {
    heading: "Kesit biçimi",
    options: ["Kare", "Altıgen", "Daire"],
    start: 2,
    slider: "Üst taban kayması",
    toggle: "Orta kesitler",
    explanation:
      "İki cismin yüksekliği 2 birimdir. Tabanların çevrel çember yarıçapı 0,7 birimdir. Sağdaki cismin her yatay kesitini yüksekliğiyle orantılı olarak yana kaydırıyoruz. Her yükseklikte aynı alanı elde ettiğimiz için hacimler eşit kalır. Turuncu kesitler bunun bir örneğidir.",
    references: [["CavalierisPrinciple", "Cavalieri İlkesi"]],
  },
  "kuresel-ucgen": {
    heading: "Yarım küre",
    options: ["Kuzey", "Güney"],
    start: 0,
    slider: "Kutup açısı",
    toggle: "Meridyen ağı",
    explanation:
      "Birim kürede iki meridyen ve ekvator arasındaki üçgenin ekvatorda iki dik açısı vardır. Üçüncü açı kutuptadır. Açı toplamının 180° üzerindeki kısmı küresel fazlalıktır. Bunu radyana çevirince birim küre üzerindeki üçgenin alanını bulursun.",
    references: [["SphericalTriangle", "Küresel Üçgen"]],
  },
  "kup-acinimlari": {
    heading: "Karelerin dizilişi",
    options: ["Haç", "T biçimi", "Kaydırılmış"],
    start: 0,
    slider: "Katlama açısı",
    toggle: "Menteşeleri göster",
    explanation:
      "Her kare birim kenarlıdır. Kareler beş ortak ayrıt boyunca katlanır. Açıyı 90° yaptığında yedi ayrıt çifti daha birleşir ve küp kapanır. Açınımın biçimi değişse de toplam yüzey alanı 6 birimkaredir.",
    references: [["Net", "Küp Açınımları"]],
  },
  "uzayda-vektorler": {
    heading: "İşlem",
    options: ["a + b", "a − b", "a × b"],
    start: 2,
    slider: "Aradaki açı",
    toggle: "Paralelkenar",
    explanation:
      "Mavi a ve turkuaz b vektörlerinin uzunluğu 1 birimdir. Toplam, paralelkenarın köşegenidir. Fark, b’nin ucundan a’nın ucuna gider. Vektörel çarpım her iki vektöre diktir. Yönünü sağ el kuralı belirler. Uzunluğu paralelkenarın alanına eşittir.",
    references: [["CrossProduct", "Uzayda Vektörler"]],
  },
  determinant: {
    heading: "Üst yüzün kayması",
    options: ["Dik", "Sağa", "Sola"],
    start: 1,
    slider: "İşaretli yükseklik",
    toggle: "Yüksekliği göster",
    explanation:
      "Taban vektörleri a ve b birbirine dik birim vektörlerdir. Üçüncü vektör c’nin a × b yönündeki bileşeni işaretli yüksekliktir. Sütunları a, b ve c olan matrisin determinantı (a × b) · c olur. Hacim bunun mutlak değeridir. Sıfırda üç vektör aynı düzlemde kalır.",
    references: [["ScalarTripleProduct", "Determinant ve Hacim"]],
  },
  "iki-zar": {
    heading: "Toplam koşulu",
    options: ["Eşit", "En çok", "En az"],
    start: 0,
    slider: "Hedef toplam",
    toggle: "Koşula göre boya",
    explanation:
      "İki adil ve bağımsız zar için 36 eş olasılıklı sıralı ikili vardır. Satır ve sütun iki zarın değerlerini, sütun yüksekliği toplamı gösterir. En kısa sütun (1, 1), en uzun sütun (6, 6) sonucudur. Turuncu sütunların sayısını 36’ya bölerek seçtiğin olayın olasılığını bul.",
    references: [["Dice", "İki Zarın Toplamı"]],
  },
  "riemann-toplami": {
    heading: "Örnek noktası",
    options: ["Sol uç", "Orta nokta", "Sağ uç"],
    start: 1,
    slider: "Dilim sayısı",
    toggle: "Eğriyi göster",
    explanation:
      "[0, 1] aralığında f(x) = x² eğrisinin altında kalan alan 1/3 birimkaredir. Her dilimin genişliği 1/n, yüksekliği seçilen noktadaki fonksiyon değeridir. Dikdörtgenleri 1 birim derinliğe uzattığımız için prizma hacimlerinin toplamı ile alan yaklaşımı sayısal olarak eşittir.",
    references: [["RiemannSum", "Riemann Toplamı"]],
  },
  "minimal-yuzeyler": {
    heading: "Parametre aralığı",
    options: ["Yarım tur", "Tam tur"],
    start: 1,
    slider: "Bükülme açısı",
    toggle: "Yüzey ağını göster",
    explanation:
      "Katenoit, zincir eğrisinin dönmesiyle oluşur. Helikoit bir doğrunun dönüp aynı anda yükselmesiyle oluşur. Bu iki minimal yüzey arasındaki dönüşümde karşılık gelen yüzey yollarının uzunluğu değişmez. Uzaydaki uçlar arasındaki düz uzaklık değişebilir. Başlangıçtaki birleşme çizgisi açı arttıkça açılır.",
    references: [
      ["Catenoid", "Minimal Yüzeyler"],
      ["Helicoid", "Helikoit"],
    ],
  },
  "kure-paketleme": {
    heading: "Kübik örgü",
    options: ["Basit", "Hacim merkezli", "Yüzey merkezli"],
    start: 2,
    slider: "Komşu uzaklığı",
    toggle: "Merkezleri bağla",
    explanation:
      "Turuncu kürenin yalnızca en yakın komşuları gösterilir. Tüm yarıçaplar 1 birimdir. Merkezler arası uzaklık 2 iken küreler birbirine değer. Dizilimi genişletirsen komşu sayısı aynı kalır, temas kesilir. Çizgiler merkezden komşulara gider.",
    references: [
      ["SpherePacking", "Küre Paketleme"],
      ["CubicClosePacking", "Kübik sıkı paketleme"],
    ],
  },
  "altin-aci": {
    heading: "Dönüş adımı",
    options: ["Altın açı", "120°", "144°"],
    start: 0,
    slider: "Nokta sayısı",
    toggle: "Küreyi göster",
    explanation:
      "Birim küreyi eşit yükseklikte yatay kuşaklara böl. Her kuşağın orta yüksekliğine bir nokta koy ve boylamı sabit bir açı kadar artır. 120° üç, 144° beş farklı boylam verir. Altın açı 180°(3 − √5) olduğunda boylamlar tekrarlanmaz. Bu yöntem noktalar arasındaki tüm uzaklıkları eşitlemez.",
    references: [["GoldenAngle", "Kürede Altın Açı"]],
  },
}
