import { references } from "./hareket/atlas.js"
import { bones, profile, throat } from "./duyu/nasal.js"
import { cells, path, pulse, series, wave } from "./duyu/form.js"

const nose = "Burun boşluğu",
  lining = "Koku epiteli",
  brain = "Koku yolu"
const gold = 0xebad34,
  blue = 0x258795,
  violet = 0x775095
function liningDetail(c) {
  const { tube, mesh, box, ball, ring } = c
  box(6, [0, -14, -6], [83, 27, 10], 0xf2b15f)
  box(7, [0, -31, -4], [83, 7, 10], 0x84c7bf)
  for (let i = -6; i <= 6; i++) {
    const x = 6 * i
    tube(
      8,
      [
        [x, -27, 1],
        [x + 1, -17, 1],
        [x, -6, 0],
        [x - 1, -1, 0],
      ],
      [3, 2.45, 3, 1.9],
      i % 2 ? 0xe69668 : 0xf3bf6c,
    )
    ball(8, [x, -8 + wave(i * 0.22), 3], [1.65, 2.65, 1.4], 0xb56a57)
  }
  box(10, [0, 6, -2], [86, 9, 10], 0xf2ce99)
  mesh(
    10,
    cells(series(70, (i) => [-41 + (i % 24) * 3.52, 3 + Math.floor(i / 24) * 3, 3, 1.32, 1, 0.6])),
    0xd4a56e,
  )
  for (const x of [-27, -9, 9, 27]) {
    ball(9, [x, -14, 4], [2.86, 6, 2.65], blue)
    ball(9, [x, -14, 6], [1.51, 2.4, 0.95], 0x1b5169)
    tube(
      9,
      [
        [x, -14, 4],
        [x + 0.65, -22, 4],
        [x, -28, 5],
      ],
      [1.6, 1, 1.2],
      blue,
    )
    ball(9, [x, -28, 5], [2.1, 1.55, 1.42], blue)
    for (let j = -3; j <= 3; j++)
      tube(
        15,
        [
          [x, -28, 5],
          [x + j, -31, 5],
          [x + 2 * j, -32 + wave(j * 0.2), 5],
          [x + 3 * j, -34, 4],
        ],
        [0.44, 0.32, 0.25, 0.1],
        0x16556b,
      )
    ring(10, [x, 6, 3.4], 2.43, 0.7, 0xaa7244)
    tube(
      11,
      [
        [x, -10, 4],
        [x - 1, -1, 4],
        [x, 6, 4],
        [x, 14, 4],
        [x, 19, 4],
      ],
      [0.92, 0.68, 0.91, 0.79, 0.64],
      gold,
    )
    ball(12, [x, 20, 3], [5.55, 4.7, 4.4], 0xf4c785)
    for (let j = 0; j < 3; j++)
      tube(
        12,
        path(26, (t) => [x + 3.7 * wave(t * 2 + j * 0.23), 20 + 3 * wave(t * 3), 6 + wave(t * 3.5)]),
        0.49,
        0xb9662e,
      )
    tube(
      12,
      [
        [x, 21, 5],
        [x - 3, 28, 4],
        [x + 3, 32, 4],
        [43, 34 + x * 0.13, 4],
      ],
      [0.9, 1.3, 0.74, 0.65],
      violet,
    )
    ball(12, [x - 3, 28, 4], [3, 3, 2.8], violet)
  }
  for (let i = 0; i < 14; i++) ball(16, [-38 + i * 5.9, -37 + 3 * wave(i * 0.34), 5], 1.2, 0x168e77)
  pulse(
    c,
    [
      [-15, -43, 6],
      [-10, -36, 6],
      [-9, -30, 6],
    ],
    0x199d81,
    1.75,
    2,
  )
  pulse(
    c,
    [
      [-9, -28, 7],
      [-9, -14, 7],
      [-9, 6, 6],
      [-9, 20, 8],
      [-12, 28, 7],
      [-6, 32, 6],
      [43, 33, 6],
    ],
    0xd32f30,
    1.6,
  )
}
function bulb(c) {
  const { tube, ball } = c
  ball(12, [-24, 0, -6], [39, 24, 18], 0xf5cb84)
  tube(
    13,
    [
      [-15, 6, -6],
      [18, 7, -6],
      [44, 13, -5],
      [61, 21, -4],
    ],
    [16, 8, 7, 4],
    0xedb04f,
  )
  for (let i = 0; i < 5; i++) {
    const x = -51 + i * 13,
      y = (x + 24) ** 2 * 0.01
    ball(12, [x, -12 + y, 10], [5.8, 5.4, 5], 0xe99051)
    for (let j = -2; j <= 2; j++) {
      tube(
        11,
        [
          [x + j * 2, -35 + j, 4],
          [x + j, -24, 9],
          [x + j * 1.8, -12 + y, 14],
        ],
        [0.71, 0.6, 0.43],
        blue,
      )
      tube(
        12,
        path(20, (t) => [x + 4 * wave(t * 1.7 + j * 0.15), -12 + y + 3.2 * wave(t * 2.55), 14 + wave(t * 2)]),
        0.46,
        0xffd67d,
      )
    }
    ball(17, [x, 3, 12], [3.3, 4, 2], violet)
    tube(
      17,
      [
        [x, -12 + y, 14],
        [x, 4, 13],
        [x + 5, 10, 12],
        [20, 6 + i, 5],
        [42, 11 + i, 3],
        [60, 19 + i, 2],
      ],
      [0.74, 1.12, 0.92, 0.66, 0.65, 0.55],
      violet,
    )
    for (const k of [-1, 1])
      tube(
        17,
        [
          [x, 3, 12],
          [x + 3 * k, 5, 12],
          [x + 6 * k, 4, 12],
        ],
        [0.6, 0.36, 0.15],
        violet,
      )
  }
  pulse(
    c,
    [
      [-25, -35, 5],
      [-25, -12, 16],
      [-25, 3, 15],
      [-20, 10, 13],
      [20, 8, 6],
      [42, 13, 4],
      [60, 21, 3],
    ],
    0xd93030,
    1.8,
    2,
  )
}
export default {
  parts: [
    [
      1,
      "Dış burun",
      "Nasus externus",
      nose,
      "Kemik ve kıkırdaklarla desteklenir. Hava, burun deliklerinden boşluğa girer.",
      "Burun girişinden tavana giden yolu izle.",
    ],
    [
      2,
      "Burun boşluğu",
      "Cavitas nasi",
      nose,
      "İç yüzeyindeki nemli ve damarlı örtü solunan havanın ısınmasına ve nemlenmesine yardım eder.",
      "Boşluğun yutağa doğru devamını bul.",
    ],
    [
      3,
      "Burun konkaları",
      "Conchae nasales",
      nose,
      "Yan duvardaki kıvrımlar havanın mukoza ile temas ettiği yüzeyi artırır.",
      "Üst üste dizilen kıvrımlar arasındaki geçitlere bak.",
    ],
    [
      4,
      "Sert damak",
      "Palatum durum",
      nose,
      "Ağız ile burun boşluklarını ayıran kemik bölmedir.",
      "Ağız ve geniz görünümünde bu bölmenin arkasındaki yumuşak damağı bul.",
    ],
    [
      5,
      "Burun kılları",
      "Vibrissae",
      nose,
      "Girişteki kıllar iri parçacıkları tutar.",
      "Girişteki kılları koku reseptörlerinin mikroskobik silleriyle karşılaştır.",
    ],
    [
      6,
      "Sarı bölge",
      "Regio olfactoria",
      lining,
      "Burun boşluğunun üst kısmında koku reseptörlerini barındıran alandır.",
      "Her nefeste havanın bir bölümü tavana ulaşır.",
    ],
    [
      7,
      "Mukus",
      "Mucus",
      lining,
      "Koku molekülleri bu ince sıvı tabakada çözünerek sillere ulaşır.",
      "Kesitte sillerin sıvı içine uzandığını gör.",
    ],
    [
      8,
      "Destek hücresi",
      "Epitheliocytus sustentans",
      lining,
      "Koku nöronlarının çevresini sarar ve çalıştıkları ortamın korunmasına yardım eder.",
      "Turuncu hücrelerin arasına yerleşmiş mavi nöronları bul.",
    ],
    [
      9,
      "Koku reseptörü",
      "Neuron olfactorium",
      lining,
      "Kokuyu algılayan bir duyu nöronudur. Uyarı yeterliyse aksonunda impuls oluşur.",
      "Bir uçta silleri, öbür uçta soğancığa giden aksonu izle.",
    ],
    [
      10,
      "Kalbursu kemik",
      "Os ethmoidale",
      brain,
      "Delikli levhası burun boşluğunun tavanında yer alır. Koku siniri lifleri deliklerden geçer.",
      "Kemiği geçen ince lifleri takip et.",
    ],
    [
      11,
      "Koku sinirleri",
      "Nervi olfactorii",
      brain,
      "Koku reseptörlerinin aksonları küçük demetler hâlinde soğancığa uzanır.",
      "Sinir liflerini soğancığın alt yüzüne kadar izle.",
    ],
    [
      12,
      "Koku soğancığı",
      "Bulbus olfactorius",
      brain,
      "Koku sinirlerinden gelen bilgi burada başka nöronlara aktarılır.",
      "Liflerin küçük yuvarlak kümelerde bir araya gelişini incele.",
    ],
    [
      13,
      "Koku yolu",
      "Tractus olfactorius",
      brain,
      "Soğancıktan çıkan aksonları beynin koku ile ilgili bölgelerine taşır.",
      "Soğancıktan arkaya uzanan demeti bul.",
    ],
    [
      14,
      "Koku korteksi",
      "Cortex olfactorius",
      brain,
      "Uç beyindeki bu alanlar koku bilgisini işler. İlk kortikal iletim için talamusta aktarma gerekmez.",
      "Koku yolunu dil atlasındaki tat yoluyla karşılaştır.",
    ],
    [
      15,
      "Koku silleri",
      "Cilia olfactoria",
      lining,
      "Hareketsiz uzantılar üzerinde koku moleküllerini tanıyan reseptör proteinleri bulunur.",
      "Mavi hücrelerin mukus içinde yayılan uçlarına yaklaş.",
    ],
    [
      16,
      "Koku molekülleri",
      "Moleculae odoriferae",
      lining,
      "Havayla taşınan uçucu moleküller uygun reseptörlere bağlanabilir.",
      "Yeşil moleküllerin mukusa girişini izle.",
    ],
    [
      17,
      "Mitral hücre",
      "Cellula mitralis",
      brain,
      "Koku soğancığındaki iletim hücrelerinden biridir. Aksonu koku yoluna katılır.",
      "Mor hücrelerden arkaya uzanan lifleri izle.",
    ],
    [
      18,
      "Yan burun kıkırdağı",
      "Cartilago nasi lateralis",
      nose,
      "Burun sırtının kemikten sonraki bölümünü destekleyen çift kıkırdaktır.",
      "Önden bakışta burun kemikleri ile kanat kıkırdakları arasındaki parçaları bul.",
    ],
    [
      19,
      "Kanat kıkırdağı",
      "Cartilago alaris major",
      nose,
      "Burun ucuna ve burun deliğinin kenarına biçim verir.",
      "İskelet görünümünde iki kıvrımlı kanadı ayır.",
    ],
    [
      20,
      "Burun kemiği",
      "Os nasale",
      nose,
      "Burun sırtının üst bölümünü oluşturan çift kemiktir.",
      "Alın kemiğiyle birleşme yerini izle.",
    ],
    [
      21,
      "Üst çene kemiği",
      "Maxilla",
      nose,
      "Burun boşluğunun tabanına ve yan duvarına katılır.",
      "Üst dişlerin kökleri bu kemikte yer alır.",
    ],
    [
      22,
      "Burun bölmesi",
      "Septum nasi",
      nose,
      "Burun boşluğunu sağ ve sol olarak ayıran kemik ve kıkırdak yapıdır.",
      "Kesitte konkaların görünmesi için bölme kaldırıldı. İskelet görünümünde ortadaki bölmeyi bul.",
    ],
    [
      23,
      "Östaki borusunun ağzı",
      "Ostium pharyngeum tubae auditivae",
      nose,
      "Orta kulağı genze bağlayan borunun yutak tarafındaki açıklığıdır.",
      "Burun boşluğunun arkasında, genzin yan duvarındaki küçük açıklığı ara.",
    ],
    [
      24,
      "Yumuşak damak",
      "Palatum molle",
      nose,
      "Yutma sırasında yükselerek genizle ağız arasındaki geçişi kapatır.",
      "Sert damağın gerisindeki esnek bölümü bul.",
    ],
    [
      25,
      "Dil",
      "Lingua",
      nose,
      "Ağız boşluğunda yer alan kaslı organdır.",
      "Yiyeceklerden ayrılan uçucu moleküller geniz üzerinden buruna ulaşabilir.",
    ],
    [
      26,
      "Dişler",
      "Dentes",
      nose,
      "Ağız ve geniz görünümünde ön dişler, iskelette üst diş sırası görünür.",
      "Diş köklerinin burun tabanıyla ilişkisine bak.",
    ],
    [
      27,
      "Alın kemiği",
      "Os frontale",
      nose,
      "Alnın kemik desteğini ve göz çukurunun tavanını oluşturur.",
      "Burun kökünün üzerindeki sinüsleri incele.",
    ],
    [
      28,
      "Temel kemik",
      "Os sphenoidale",
      nose,
      "Kafatası tabanında, kalbursu kemiğin arkasında bulunur.",
      "İçinde sfenoid sinüs yer alır.",
    ],
    [
      29,
      "Elmacık kemiği",
      "Os zygomaticum",
      nose,
      "Göz çukurunun dış kenarının bir bölümünü oluşturur.",
      "Yüz iskeletini yana çevirerek çıkıntıyı gör.",
    ],
    [
      30,
      "Alın sinüsü",
      "Sinus frontalis",
      nose,
      "Alın kemiğinin içindeki hava boşluğudur. Burun boşluğuna açılır.",
      "Burun kökünün yukarısındaki koyu boşluğu bul.",
    ],
    [
      31,
      "Sfenoid sinüs",
      "Sinus sphenoidalis",
      nose,
      "Burun boşluğunun üst arka bölümüne açılan hava boşluğudur.",
      "Kalbursu kemiğin gerisinde, temel kemiğin içinde yer alır.",
    ],
  ],
  sources: [
    ...references,
    "Yüz iskeletindeki kemik ve kıkırdaklar anatomik yüzeylerden uyarlandı. Yan duvarı göstermek için kesitte burun bölmesi kaldırıldı. Sinüsler, koku alanı ve sinirlerin seyri şematiktir.",
    ["NCBI · Burun boşluğu", "https://www.ncbi.nlm.nih.gov/books/NBK544232/"],
    ["NCBI · Konkalar", "https://www.ncbi.nlm.nih.gov/books/NBK546636/"],
    "Biyotik 2026 · Föy 3, s. 17",
    ["Koku soğancığı · Neuroscience", "https://www.ncbi.nlm.nih.gov/books/NBK11158/"],
  ],
  views: [
    {
      name: "Burun kesiti",
      hash: "kesit",
      hint: "Solunan havayla gelen koku moleküllerinin burun tavanındaki sarı bölgeye ulaşmasını izle.",
      eye: [-0.27, 0.14, 1],
      labels: [1, 2, 3, 6, 12, 14, 4, 31, 13, 30],
      motion: "Koklama",
      seconds: 7,
      draw: profile,
    },
    {
      name: "Ağız ve geniz",
      hash: "geniz",
      eye: [-0.12, 0.04, 1],
      labels: [2, 4, 23, 24, 25, 26],
      hint: "Sert damağın ayırdığı ağız ve burun boşluklarının geniz tarafında nasıl birleştiğine bak.",
      draw: throat,
    },
    {
      name: "Yüz iskeleti",
      hash: "iskelet",
      eye: [-1, 0.04, 0.38],
      labels: [20, 18, 19, 22, 21, 27, 26, 29],
      draw: bones,
      samples: [1],
      hint: "Burun kıkırdaklarını öne doğru ayır. Sağ ve sol boşlukları birbirinden ayıran bölmeyi ve arkasındaki kemikleri görmek için modeli döndür.",
      motion: "Kıkırdakları ayır",
      seconds: 5,
    },
    {
      name: "Koku epiteli",
      hash: "epitel",
      hint: "Yeşil moleküller mukusta çözünür. Kırmızı işaret sinirsel iletimi gösterir.",
      labels: [7, 9, 10, 11, 15, 16, 8, 12],
      motion: "Uyarılma",
      seconds: 6,
      draw: liningDetail,
    },
    {
      name: "Koku soğancığı",
      hash: "sogancik",
      hint: "Reseptör aksonları soğancıktaki küçük kümelerde mitral hücrelerle bağlantı kurar.",
      labels: [11, 12, 13, 17],
      eye: [-0.2, 0.16, 1],
      motion: "Sinir iletimi",
      seconds: 6,
      draw: bulb,
    },
  ],
}
