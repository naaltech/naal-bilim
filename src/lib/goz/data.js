export const chapters = [
  { title: "Göz küresinin tabakaları", pages: "10–11", ids: [1, 2, 3] },
  { title: "Işığın girişi ve odaklanma", pages: "11", ids: [4, 5, 6, 7, 8, 9] },
  { title: "Göz içi sıvıları", pages: "11", ids: [10, 11] },
  { title: "Görme ve sinirsel iletim", pages: "11–12", ids: [12, 13, 14, 15] },
  { title: "Odalar ve iris", pages: "11", ids: [16, 17, 18, 19] },
  { title: "Merceğin yapısı", ids: [20, 21, 22] },
  { title: "Retinanın hücreleri", ids: [23, 24, 25, 26, 27, 28, 44] },
  { title: "Göz küresi kasları", ids: [29, 30, 31, 32, 33, 34] },
  { title: "Yardımcı yapılar", pages: "10", ids: [35, 36, 37, 38, 39] },
  { title: "Görme yolları", ids: [40, 41, 42, 43] },
]
export const order = chapters.flatMap((c) => c.ids)
export const parts = {}
function part(id, name, latin, xyz, desc, example, related, alias = "") {
  const group = chapters.find((c) => c.ids.includes(id)).title
  parts[id] = { id, name, latin, xyz, desc, example, related, alias, group }
}
part(
  1,
  "Sert tabaka",
  "Sclera",
  [-43, 60, 0],
  "Göz küresinin dışını saran dayanıklı bağ dokusudur. Gözün biçimini korur ve göz küresini hareket ettiren kaslara tutunma yüzeyi sağlar.",
  "Aynada gözünün beyaz kısmına baktığında sert tabakayı görürsün. Önde saydam korneayla birleşir.",
  [4, 2],
  "sklera göz akı",
)
part(
  2,
  "Damar tabaka",
  "Choroidea",
  [-56, 40, 0],
  "Sert tabaka ile ağ tabaka arasında uzanır. Sık damar ağı, özellikle retinanın dış kısmına oksijen ve besin taşır.",
  "İçerdiği koyu renkli melanin, göz içinde saçılan ışığı soğurur. Bu sayede görüntünün kontrastı korunur.",
  [1, 3, 8],
  "koroid koroit",
)
part(
  3,
  "Ağ tabaka",
  "Retina",
  [-15, 63, 0],
  "Işığı sinirsel sinyallere dönüştüren hücreleri içerir. Çubuk hücreleri loş ışığa duyarlıdır. Koni hücreleri aydınlıkta renkleri ve ince ayrıntıları ayırt etmemizi sağlar.",
  "Alacakaranlıkta bir çiçeğin şeklini hâlâ seçebilirken rengini ayırt etmen zorlaşır. Bu koşullarda çubuk hücrelerinin görmeye katkısı artar.",
  [12, 13, 15],
  "fotoreseptör çubuk koni rodopsin",
)
part(
  4,
  "Kornea",
  "Cornea",
  [80, -19, 0],
  "Gözün önündeki saydam kubbedir. Işık havadan göze geçerken en çok bu yüzeyde kırılır.",
  "Kornea saydamlığını koruyabilmek için damarsızdır. Oksijenin önemli bir bölümünü gözyaşı tabakası üzerinden alır.",
  [1, 10, 7],
  "saydam tabaka",
)
part(
  5,
  "İris",
  "Iris",
  [61, 24, 0],
  "Gözün renkli kısmıdır. İçindeki halka biçimli ve ışınsal kaslar, ortasındaki açıklığın çapını değiştirerek göze giren ışığı düzenler.",
  "Dış görünümde güneş düğmesini seçip ışığı artır. İrisin ortasındaki açıklığın küçüldüğünü görebilirsin.",
  [6, 4, 8],
  "renkli tabaka",
)
part(
  6,
  "Göz bebeği",
  "Pupilla",
  [62, 0, 0],
  "İrisin merkezinde ışığın geçtiği açıklıktır. Göze giren ışığın büyük kısmı içeride soğurulduğu için siyah görünür.",
  "Karanlık bir salona girdiğinde göz bebeğin genişler. Böylece retinaya daha çok ışık ulaşır.",
  [5, 4, 7],
  "gözbebeği pupil",
)
part(
  7,
  "Göz merceği",
  "Lens",
  [43, 0, 0],
  "İrisin arkasındaki saydam, iki yüzü dışbükey yapıdır. Eğriliği değişerek farklı uzaklıklardaki cisimlerden gelen ışığın retina üzerinde odaklanmasını sağlar.",
  "Tahtadan defterine baktığında mercek daha bombeli hâle gelir. Gözün odağını bu şekilde değiştirmesine göz uyumu denir.",
  [8, 9, 11],
  "akomodasyon göz uyumu",
)
part(
  8,
  "Kirpiksi cisim",
  "Corpus ciliare",
  [43, 46, 0],
  "İrisin arkasında bir halka oluşturur. İçindeki kirpiksi kas, mercek bağlarının gerginliğini değiştirir. Kirpiksi çıkıntılar aköz sıvıyı üretir.",
  "Yakına bakarken kirpiksi kas kasılır, bağların gerginliği azalır ve esnek mercek kalınlaşır.",
  [9, 7, 10],
  "kirpiksi kaslar siliyer cisim",
)
part(
  9,
  "Mercek bağları",
  "Zonula ciliaris",
  [44, 34, 0],
  "Merceğin çevresini kirpiksi cisme bağlayan ince liflerdir. Merceğin yerinde durmasına yardım eder ve kasın etkisini merceğe aktarır.",
  "Uzağa bakarken kirpiksi kas gevşer. Gerilen bağlar merceği çevresinden çekerek yassılaştırır.",
  [7, 8],
  "asıcı bağlar zonül",
)
part(
  10,
  "Aköz sıvı",
  "Humor aquosus",
  [70, 12, 0],
  "Kornea ile iris arasındaki ön odayı ve irisin arkasındaki dar arka odayı doldurur. Damarsız korneaya ve merceğe besin taşır.",
  "Kirpiksi cisimde üretilen sıvı arka odadan göz bebeği yoluyla ön odaya geçer. Buradan gözün drenaj kanallarına ulaşır.",
  [4, 8, 11],
  "ön oda arka oda aköz hümör",
)
part(
  11,
  "Camsı cisim",
  "Corpus vitreum",
  [5, -32, 0],
  "Mercek ile retina arasındaki geniş boşluğu dolduran saydam jeldir. Işığın retinaya ulaşmasına izin verir ve gözün biçiminin korunmasına katkıda bulunur.",
  "Kesitte bu alanın arkasında gördüğün dallar retinanın yüzeyindeki kan damarlarıdır.",
  [7, 3, 10],
  "vitröz sıvı vitreus",
)
part(
  12,
  "Sarı benek",
  "Macula lutea",
  [-62, 0, -10],
  "Retinanın merkezî görmeden sorumlu bölgesidir. Ortasındaki küçük çukurda koniler yoğunlaşır ve görme keskinliği en yüksek düzeye ulaşır.",
  "Bu satırı okurken gözlerin küçük sıçramalar yapar. Böylece sırayla baktığın kelimelerin görüntüsü bu çukura düşer.",
  [3, 13, 7],
  "sarı nokta makula fovea merkezî çukur",
)
part(
  13,
  "Kör nokta",
  "Discus nervi optici",
  [-59, -21, -5],
  "Retinadaki sinir liflerinin bir araya gelip gözden çıktığı bölgedir. Burada çubuk ve koni hücreleri bulunmadığı için üzerine düşen ışık algılanmaz.",
  "İki gözün kör noktaları görme alanının farklı yerlerine denk gelir. Bir gözün kaçırdığı ayrıntıyı çoğu zaman diğeri görür.",
  [14, 3, 12],
  "optik disk papilla",
)
part(
  14,
  "Görme siniri",
  "Nervus opticus",
  [-94, -34, 0],
  "Retinadaki gangliyon hücrelerinin uzantılarından oluşur. Retinada işlenen bilgiyi elektriksel impulslar hâlinde beyne taşır.",
  "Işığın yolu retinada biter. Görme bilgisi sinirsel iletilerle talamus üzerinden beynin oksipital lobundaki görme alanına ulaşır.",
  [13, 3, 15],
  "optik sinir talamus",
)
part(
  15,
  "Retina damarları",
  "Vasa retinae",
  [-34, -26, -45],
  "Retinanın iç katmanlarına oksijen ve besin sağlayan damar ağıdır. Atardamarlar ve toplardamarlar optik diskten itibaren dallanır.",
  "Sarı beneğin merkezindeki küçük alandan damar geçmez. Bu bölgedeki fotoreseptörler koroidden beslenir.",
  [3, 13, 2],
  "kan damarı retinal arter ven",
)
part(
  16,
  "Ön oda",
  "Camera anterior",
  [71, 14, 0],
  "Kornea ile iris arasında aköz sıvıyla dolu boşluktur.",
  "Sıvı göz bebeğinden geçerek buraya gelir ve kornea ile irisin birleştiği açıda süzülür.",
  [17, 10, 4],
)
part(
  17,
  "Arka oda",
  "Camera posterior",
  [55, 23, 0],
  "İrisin arkasında, mercek ve kirpiksi cisimle sınırlanan dar boşluktur.",
  "Merceğin arkasındaki geniş bölmede ise camsı cisim bulunur.",
  [16, 8, 11],
)
part(
  18,
  "Halkasal kas",
  "M. sphincter pupillae",
  [61, 15, 0],
  "Göz bebeğini çepeçevre sarar. Parlak ışıkta kasılıp açıklığı daraltır.",
  "Bir fotoğraf makinesinin diyaframı gibi göze giren ışık miktarını sınırlar.",
  [19, 5, 6],
)
part(
  19,
  "Işınsal kas",
  "M. dilatator pupillae",
  [61, 28, 0],
  "İriste merkezden çevreye uzanan düz kas lifleridir.",
  "Loş ortamda kasıldığında göz bebeği genişler.",
  [18, 6, 5],
)
part(
  20,
  "Mercek kapsülü",
  "Capsula lentis",
  [43, 28, 0],
  "Esnek ve saydam zar merceğin yüzeyini sarar. Mercek bağları kapsüle tutunur.",
  "Bağların gerginliği azalınca kapsülün esnekliği merceğin yuvarlaklaşmasına yardım eder.",
  [7, 9, 22],
)
part(
  21,
  "Mercek çekirdeği",
  "Nucleus lentis",
  [43, 0, 0],
  "Merceğin ortasında, daha eski liflerin sıkıca bir araya geldiği bölümdür.",
  "Yaşla birlikte esneklik azalabilir ve yakına odaklanmak güçleşebilir.",
  [7, 22, 20],
)
part(
  22,
  "Mercek lifleri",
  "Fibrae lentis",
  [43, 21, 0],
  "Saydam, uzun hücreler iç içe katmanlar oluşturur.",
  "Olgun liflerin çekirdeklerini ve pek çok organelini kaybetmesi ışığın saçılmasını azaltır.",
  [21, 20, 7],
)
part(
  23,
  "Merkezî çukur",
  "Fovea centralis",
  [0, 8, 2],
  "Sarı beneğin ortasında, konilerin çok sık dizildiği bölgedir. İç retina katmanları kenarlara çekilir.",
  "Bir harfe doğrudan baktığında görüntüsü buraya düşer. Çukurun tam merkezinde çubuk bulunmaz.",
  [12, 25, 13],
  "fovea sarı nokta",
)
part(
  24,
  "Çubuk hücresi",
  "Cellula neurosensoria bacillifera",
  [-42, -24, 6],
  "Az ışıkta çalışabilen fotoreseptördür. Dış parçasında rodopsin içeren diskler bulunur.",
  "Loş ortamda çevredeki hareketi fark ederken renkleri ayırmak zorlaşır.",
  [44, 25, 26],
  "rodopsin fotoreseptör",
)
part(
  25,
  "Koni hücresi",
  "Cellula neurosensoria conifera",
  [0, -23, 6],
  "Gün ışığında renk ve ayrıntı görmeyi sağlar. Kısa, orta ve uzun dalga boylarına duyarlı üç tipi vardır.",
  "Duyarlılık aralıkları örtüşür. Beyin, farklı konilerin yanıtlarını karşılaştırarak renkleri ayırır.",
  [23, 24, 26],
  "fotoreseptör",
)
part(
  26,
  "Bipolar hücre",
  "Neuron bipolare",
  [-28, 8, 5],
  "Fotoreseptörlerden gelen bilgiyi gangliyon hücrelerine ileten ara nörondur.",
  "Gelen ışık ile hücreler arasındaki sinyalin ilerleyişini karşılaştır. Yönleri terstir.",
  [24, 25, 27],
)
part(
  27,
  "Gangliyon hücresi",
  "Neuron ganglionare",
  [0, 33, 4],
  "Retinanın iç yüzüne yakın yer alır. Aksonları birleşip görme sinirini oluşturur.",
  "Elektriksel impulslar bu aksonlar boyunca beyne ulaşır.",
  [26, 13, 14],
)
part(
  28,
  "Pigment epiteli",
  "Epithelium pigmentosum",
  [30, -47, 4],
  "Işığın saçılmasını sınırlar. Fotoreseptörlerin dış parçalarının yenilenmesine ve görme pigmenti döngüsüne katılır.",
  "Koyu renkli bu hücreler, çubuk ve konilerin hemen arkasında yer alır.",
  [2, 24, 25],
)
const muscles = [
  ["Üst düz kas", "rectus superior", [0, 78, 0], "yukarı çevirir, içe yaklaştırır ve içe döndürür"],
  ["Alt düz kas", "rectus inferior", [0, -78, 0], "aşağı çevirir, içe yaklaştırır ve dışa döndürür"],
  ["Dış düz kas", "rectus lateralis", [0, 0, 78], "şakağa doğru çevirir"],
  ["İç düz kas", "rectus medialis", [0, 0, -78], "burna doğru çevirir"],
  ["Üst eğik kas", "obliquus superior", [-5, 69, 40], "içe döndürür, aşağı ve dışa çevirir"],
  ["Alt eğik kas", "obliquus inferior", [0, -68, 43], "dışa döndürür, yukarı ve dışa çevirir"],
]
muscles.forEach(([name, latin, xyz, role], i) =>
  part(
    29 + i,
    name,
    "M. " + latin,
    xyz,
    "Göz küresini " + role + ".",
    "Bakış yönü değişirken birden çok çizgili kas birlikte çalışır. Kasların ucu sert tabakaya tutunur.",
    [29 + (i ^ 1), 1, 38],
  ),
)
part(
  35,
  "Göz kapakları",
  "Palpebrae",
  [74, 46, 0],
  "Gözü korur, kırpma sırasında gözyaşını yüzeye dağıtır.",
  "Her kırpmada korneanın üzerindeki ince sıvı tabakası yenilenir.",
  [36, 37, 39],
)
part(
  36,
  "Kirpikler",
  "Cilia",
  [89, 32, 0],
  "Göz kapaklarının kenarında dizili kıllardır.",
  "Dokunma, göz kırpma refleksini tetikleyebilir.",
  [35, 4],
)
part(
  37,
  "Gözyaşı bezi",
  "Glandula lacrimalis",
  [45, 67, 49],
  "Göz çukurunun üst dış kısmında yer alır. Gözyaşının sulu kısmını üretir.",
  "Gözyaşı kırpmayla yayılır ve burun tarafındaki küçük açıklıklardan boşalır.",
  [35, 39, 38],
)
part(
  38,
  "Göz çukuru",
  "Orbita",
  [-45, 95, 0],
  "Göz küresini, kasları, damarları ve sinirleri barındıran kemik boşluktur.",
  "Çukurun arkasındaki kanaldan görme siniri geçer.",
  [1, 29, 37],
)
part(
  39,
  "Gözyaşı filmi",
  "Film lacrimalis",
  [85, 3, 2],
  "Korneanın ön yüzünü nemli tutan ince katmandır. Düzgün bir kırılma yüzeyi oluşturur.",
  "Göz kırptığında bu tabaka yüzeye yeniden yayılır.",
  [4, 35, 37],
)
part(
  40,
  "Optik kiyazma",
  "Chiasma opticum",
  [24, 0, 0],
  "İki gözün görme sinirlerinin buluştuğu bölgedir. Retinanın burun tarafındaki lifler burada karşıya geçer.",
  "Böylece sol görme alanından gelen bilgi sağ yarım küreye, sağdan gelen bilgi sol yarım küreye gider.",
  [14, 41, 42],
  "optik kiazma çapraz",
)
part(
  41,
  "Talamus",
  "Thalamus",
  [-34, 6, 16],
  "Talamusun dış dizsi cismi, görme bilgisinin beyin kabuğuna aktarılmasında görev alır.",
  "Buradan çıkan lifler görme ışınları adıyla ense lobuna doğru yayılır.",
  [40, 42, 43],
)
part(
  42,
  "Görme korteksi",
  "Cortex visualis",
  [-102, 8, 19],
  "Ense lobundaki birincil görme alanı, talamustan gelen bilgiyi işler.",
  "Görsel örüntüleri tanımak için başka beyin alanları da birlikte çalışır.",
  [41, 40, 14],
  "oksipital lob ense lobu",
)
part(
  43,
  "Orta beyin",
  "Mesencephalon",
  [-44, -10, 0],
  "Işık refleksinde retinadan gelen bilgi orta beyindeki çekirdeklere ulaşır.",
  "Tek göze ışık tutulduğunda normalde her iki göz bebeği de daralır.",
  [18, 14, 6],
)
part(
  44,
  "Çubuk diskleri",
  "Disci membranacei",
  [0, -16, 0],
  "Çubuğun dış parçasındaki zar disklerinde ışığa duyarlı rodopsin bulunur.",
  "Rodopsinin ışığı soğuran retinal bileşeni A vitamininden türetilir. Karanlıkta pigment yenilenirken duyarlılık giderek artar.",
  [24, 28, 25],
  "A vitamini retinal rodopsin",
)
for (const [id, links] of Object.entries({
  3: [24, 25, 12, 13, 27],
  5: [18, 19, 6],
  7: [20, 21, 22, 8, 9],
  10: [16, 17, 8],
  12: [23, 25, 13],
  13: [27, 14, 12],
  14: [40, 41, 42, 43, 13],
  1: [29, 38, 4, 2],
}))
  parts[id].related = links
export const modes = [
  {
    name: "Orta kesit",
    compact: [
      [1, 2, 12, 14],
      [8, 5, 7, 4],
    ],
    center: [-16, 0, 0],
    eye: [0, 0, 1],
    left: [3, 1, 2, 12, 13, 14],
    right: [8, 9, 5, 7, 4, 11],
    rows: [
      [0.088, 0.23, 0.36, 0.505, 0.65, 0.82],
      [0.092, 0.22, 0.35, 0.49, 0.63, 0.78],
    ],
    labelWidth: 102,
    labelHeight: 77,
  },
  {
    name: "Dış görünüm",
    center: [-5, 0, 0],
    eye: [0.9, 0.12, 1],
    left: [1, 14],
    right: [5, 6, 4],
    rows: [
      [0.26, 0.72],
      [0.22, 0.46, 0.7],
    ],
    labelWidth: 90,
    labelHeight: 77,
  },
  {
    name: "Işığın yolu",
    center: [44, 0, 0],
    eye: [0, 0, 1],
    left: [3, 12, 14],
    right: [4, 7, 11],
    rows: [
      [0.17, 0.47, 0.81],
      [0.13, 0.8, 0.91],
    ],
    labelWidth: 160,
    labelHeight: 78,
    hideSlider: true,
  },
  {
    name: "Göz uyumu",
    center: [44, 0, 0],
    eye: [0, 0, 1],
    left: [3, 12, 11],
    right: [8, 9, 7],
    rows: [
      [0.17, 0.47, 0.81],
      [0.08, 0.21, 0.86],
    ],
    labelWidth: 160,
    labelHeight: 78,
    hideSlider: true,
  },
  {
    name: "Retina",
    center: [0, 0, 0],
    eye: [0.14, 0.14, 1],
    left: [27, 26, 24],
    right: [25, 28],
    rows: [
      [0.15, 0.43, 0.69],
      [0.62, 0.85],
    ],
    labelWidth: 91,
    labelHeight: 59,
    hideSlider: true,
  },
  {
    name: "Görme yolları",
    center: [-9, 0, 0],
    eye: [0, 1, 0.12],
    left: [42, 41],
    right: [14, 40],
    rows: [
      [0.28, 0.67],
      [0.21, 0.78],
    ],
    labelWidth: 132,
    labelHeight: 87,
    hideSlider: true,
  },
]
export const mobile = [
  [
    [1, 3, 8],
    [14, 11, 7],
  ],
  [
    [1, 5],
    [14, 6, 4],
  ],
  [
    [3, 7, 4],
    [14, 12, 11],
  ],
  [
    [3, 8, 9],
    [12, 11, 7],
  ],
  [
    [27, 26],
    [24, 25, 28],
  ],
  [
    [42, 14],
    [41, 40],
  ],
]
