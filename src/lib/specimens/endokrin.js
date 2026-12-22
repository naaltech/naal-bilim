import { random, grains, series } from "./hareket/sekil.js"
import { references } from "./hareket/atlas.js"
import { overview, brain, thyroid, adrenals, digestive, gonads, feedbackLoop } from "./organ/endokrin-atlas.js"
import { balanceParts, balanceViews } from "./organ/denge.js"
import { red, ivory, grid, lobe, path, tau, sin, cos, PI, travel } from "./organ/shape.js"

const head = "Beyin ve hipofiz",
  neck = "Boyun ve göğüs",
  abdomen = "Karın ve pelvis",
  islet = "Langerhans adacığı"
const violet = 0x95699e,
  reproductive = "Eşey bezleri",
  feedback = "Tiroit ekseni"

function axis(ctx) {
  const { tube, ball, pin } = ctx
  lobe(
    ctx,
    1,
    0xe1a987,
    [
      [-47, 34],
      [-25, 48],
      [19, 47],
      [44, 36],
      [35, 18],
      [20, 13],
      [10, 5],
      [-7, 5],
      [-19, 14],
      [-39, 18],
    ],
    [0, 27, -2],
    10,
  )
  tube(
    4,
    [
      [0, 15, 0],
      [2, 3, 0],
      [5, -14, 0],
      [9, -27, 0],
    ],
    [8, 6, 5, 9],
    0xefbc86,
  )
  const rng = random(672)
  lobe(
    ctx,
    14,
    0xda785f,
    [
      [-32, -24],
      [-23, -14],
      [-13, -10],
      [-8, -5],
      [-1, -6],
      [2, -16],
      [9, -23],
      [7, -34],
      [1, -41],
      [-12, -44],
      [-26, -39],
    ],
    [-11, -27, 0],
    [17, 15.4],
  )
  lobe(
    ctx,
    15,
    0xedb363,
    [
      [2, -13],
      [8, -10],
      [13, -14],
      [24, -18],
      [28, -26],
      [24, -35],
      [15, -39],
      [8, -37],
      [4, -29],
    ],
    [14, -26, 0],
    [14, 13],
  )
  const somata = [],
    nuclei = []
  for (let i = 0; i < 110; i++) {
    const a = 2.39996 * i,
      r = Math.sqrt(i / 110)
    const x = -11 + r * 17.3 * cos(a),
      y = -27 + r * 13.8 * sin(a),
      z = 15.2 * Math.sqrt(1 - r * r * 0.66)
    somata.push([x, y, z, 1.74, 1.62, 1.38, a])
    nuclei.push([x + 0.21, y, z + 1.02, 0.58, 0.51, 0.57])
  }
  grains(ctx, 14, 0xf2a686, somata)
  grains(ctx, 14, 0x934950, nuclei)
  const endings = []
  for (let j = 0; j < 7; j++) {
    const x = 8 + 1.74 * j
    for (let d = -1; d <= 1; d++) {
      const q = [x + d * 2, -28 - 6 * rng(), 12.5 + 2 * rng()]
      tube(15, [[x, -19, 12], [x + 1.1 * d, -26, 13.3], q], [0.41, 0.3, 0.24], violet)
      endings.push([...q, 0.61])
    }
  }
  grains(ctx, 15, 0x794e7c, endings)
  for (let j = 0; j < 3; j++)
    tube(
      15,
      path(15, (t) => [7 + 15 * t, -24 - j * 4 + 1.31 * sin(t * 9), 13.6 - 3.44 * Math.abs(t - 0.5)]),
      0.42,
      0xb55348,
    )
  for (const sign of [-1, 1]) {
    series(11, (j) => {
      const x = sign * (6 + j * 2.8),
        y = 35 + 3 * cos(j * 3),
        z = 8
      const p = [x, y, z]
      const tip = [x + sign * 3, 39 + 5 * rng(), 7]
      tube(1, [p, [x + sign * 2, y + 2.3, z], tip], [0.58, 0.41, 0.15], 0x985a89)
      tube(
        1,
        [
          [x + sign * 2, y + 2.3, z],
          [x + sign * 5, y + 5, z - 0.3],
          [x + sign * 7, y + 6, z - 1],
        ],
        [0.34, 0.22, 0.14],
        0x985a89,
      )
    })
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const x = s * (9 + 4 * j),
        y = 32 + 5 * sin(3 * j),
        z = 9 + sin(j * 4)
      ball(1, [x, y, z], [2.57, 2.93, 2], violet)
      ball(1, [x, y, z + 1.45], 1.07, 0x614374)
      for (let i = -1; i <= 1; i++)
        tube(
          1,
          [
            [x, y + 1, z],
            [x + i * 3, y + 5, z],
            [x + i * 4, y + 7, z],
          ],
          0.49,
          violet,
        )
      const p = [
        [x, y, z],
        [x * 0.67, 19 + j, z],
        [s * (3 + j * 0.58), 10, 8],
      ]
      if (s > 0) p.push([4 + j, 0, 7], [8 + j, -11, 9], [12 + j, -25, 14], [9 + 2 * j, -30 + 4 * sin(j), 14])
      tube(s > 0 ? 15 : 1, p, 0.65, violet)
      if (j === 3 && s > 0)
        travel(
          ctx,
          p.map(([x, y, z]) => [x, y, z + 1]),
          ivory,
          1.48,
          4,
        )
    }
  }
  for (let i = 0; i < 5; i++) {
    const p = [
      [-3 - i * 3, 14, 10],
      [-8 - i * 1.25, 9, 9],
      [-5 - i * 1.38, 0, 9],
      [-10 - i * 2, -15, 14],
      [-12 + 3 * i, -27, 17],
      [-23 + 4 * i, -37, 13],
    ]
    tube(16, p, 1.05, i % 2 ? 0xc34952 : 0xac6170)
    if (i === 3)
      travel(
        ctx,
        p.map(([x, y, z]) => [x, y, z + 1.5]),
        0x55ded3,
        1.44,
        5,
      )
    tube(
      16,
      path(14, (t) => [-18 + 17 * t, 13.9 - i + 1.1 * sin(12 * t + i), 9.73 + 0.64 * cos(11 * t)]),
      0.54,
      red,
    )
    tube(
      16,
      path(14, (t) => [-26 + t * 25, -21 - 2.7 * i + 1.3 * sin(11 * t + i), 12 + 4.69 * sin(2.6 * t)]),
      0.64,
      red,
    )
  }
  for (const x of [-17, -13, -7, -3]) {
    tube(
      16,
      path(10, (t) => [x + 0.69 * sin(8 * t), 14 - 5 * t, 10.2 + 0.32 * cos(6 * t)]),
      0.41,
      0xaf4051,
    )
    tube(
      16,
      path(12, (t) => [x + 0.92 * sin(10 * t), -21 - 12 * t, 12 + 4.69 * sin((2.6 * (x + 26)) / 25)]),
      0.42,
      0xbb4950,
    )
  }
  tube(
    16,
    [
      [-26, -21, 12],
      [-28, -29, 11],
      [-23, -37, 13],
      [-16, -40, 12],
      [-4, -38, 13],
    ],
    [0.63, 0.84, 0.91, 0.76, 0.61],
    0x8d5a73,
  )
  pin(1, [-33, 27, 9])
  pin(4, [4, 1, 7])
  pin(14, [-26, -21, 10])
  pin(15, [19, -23, 13])
  pin(16, [-12, -4, 11])
}
// İç salgı adacığını, çevre asinüsleri ve bunların arasındaki kapiller yatağı göster.
function pancreas(ctx) {
  const { tube, ball, pin } = ctx
  const rng = random(279)
  const rim = (u, r, depth = 0) => {
    const a = u * tau
    const d = r * (1 + 0.081 * sin(3 * a) + 0.043 * cos(5 * a))
    return [d * 1.1 * cos(a), d * 0.81 * sin(a), depth]
  }
  const ring = (r, z) => path(41, (t) => rim(t, r, z))
  lobe(ctx, 11, 0xd47e65, ring(49, -0.15).slice(0, -1), [0, 0, -8], [6, 5])
  lobe(ctx, 12, 0xf3d59e, ring(34, 0).slice(0, -1), [0, 0, 0], [6, 4])
  const secretory = [],
    nuclei = [],
    granules = []
  for (let i = 0; i < 16; i++) {
    const [x, y] = rim(i / 16, 40)
    const shift = rng()
    const acinus = (a, r, z) => [x + r * cos(a + shift), y + 0.84 * r * sin(a + shift), z]
    const lumen = path(7, (t) => acinus(t * tau, 1.8, 0)).slice(0, -1)
    lobe(ctx, 43, 0x9e564b, lumen, [x, y, -1], 1.4)
    series(8, (_j, u) => {
      const a = tau * u
      secretory.push([...acinus(a, 4.45, -0.47), 3.44, 2.21, 1.55, a + shift])
      nuclei.push([...acinus(a, 5.74, 0.85), 0.95, 0.78, 0.57, a + shift])
      for (let k = 0; k < 5; k++) granules.push([...acinus(a + rng() * 0.31, 2.81 + rng() * 0.8, 0.97), 0.25])
    })
    const map = path(18, (t) => acinus(t * tau, 7.71, 0))
    tube(43, map, 0.22, 0xf4b79a)
  }
  grains(ctx, 43, 0xe39b76, secretory, undefined, 14)
  grains(ctx, 43, 0x905063, nuclei)
  grains(ctx, 43, 0xd05f59, granules, undefined, 6)
  const granuleLists = [[], [], []]
  for (let i = 0; i < 65; i++) {
    const a = i * 2.39996,
      r = Math.sqrt(i / 65) * 27
    const x = r * cos(a) * 1.15,
      y = r * sin(a) * 0.85,
      z = 5.4 - 0.004 * r * r
    const id = i % 9 === 5 ? 20 : i % 3 === 0 ? 18 : 19
    const color = id === 20 ? 0xefb765 : id === 18 ? 0x9976ae : 0x6bb6a2
    const width = 4.42 + rng() * 0.61
    const contour = path(6, (t) => {
      const b = a + t * tau,
        f = width * (0.92 + 0.16 * rng())
      return [x + f * cos(b), y + f * 0.82 * sin(b), 0.17 * rng()]
    }).slice(0, 6)
    const curve = path(18, (t) => {
      const k = t * 6,
        j = Math.floor(k) % 6,
        u = k - Math.floor(k)
      return contour[j].map((v, n) => (1 - u) * v + u * contour[(j + 1) % 6][n])
    })
    const shape = grid(12, 18, (t, _u, _, j) => {
      const [px, py] = curve[j]
      const f = Math.pow(sin(PI * t), 0.59)
      return [x + (px - x) * f, y + (py - y) * f, z + cos(PI * t) * 2.93]
    })
    ctx.mesh(id, shape, color)
    const nx = x + 0.78 * sin(a),
      ny = y + 0.65 * cos(a)
    ball(id, [nx, ny, z + 2.7], [1.53, 1.26, 0.74], id === 20 ? 0xb16b37 : id === 18 ? 0x533b73 : 0x32746d, [
      0,
      0,
      a,
    ])
    ball(id, [nx + 0.43, ny - 0.12, z + 3.36], 0.33, 0xf5caa0)
    series(9, (_, u) =>
      granuleLists[id - 18].push([x + 2.5 * cos(u * tau), y + 1.96 * sin(u * tau), z + 2.5, 0.16 + rng() * 0.17]),
    )
    if ([5, 16, 27].includes(i)) pin(id, [nx, ny, z + 3])
  }
  granuleLists.forEach((list, i) => grains(ctx, i + 18, [0xdab4db, 0xafe0bb, 0xf6e0a4][i], list, undefined, 6))
  const arch = [
    [-52, -14, 2],
    [-33, -9, 4],
    [-21, -11, 7],
    [-13, -6, 9],
    [-7, 2, 9],
    [7, 4, 9],
    [16, 2, 9],
    [29, 6, 6],
    [47, 14, 2],
  ]
  tube(21, arch, [1.87, 1.51, 1.46, 1.43, 1.32, 1.29, 1.51, 1.88, 2.07], red)
  for (const [from, to, sign] of [
    [1, 4, 1],
    [2, 6, -1],
    [4, 7, 1],
    [5, 7, -1],
  ]) {
    const m = arch[from],
      n = arch[to]
    const net = path(13, (t) => [
      m[0] + (n[0] - m[0]) * t + sin(t * tau) * 2,
      m[1] + (n[1] - m[1]) * t + sign * sin(t * PI) * 14,
      m[2] + (n[2] - m[2]) * t + 0.4,
    ])
    tube(21, net, 0.71, sign < 0 ? 0xbb4652 : 0x915374)
    travel(
      ctx,
      net.map(([x, y, z]) => [x, y, z + 0.75]),
      ivory,
      0.71,
      3,
    )
  }
  travel(
    ctx,
    arch.map(([x, y, z]) => [x, y, z + 1.52]),
    ivory,
    0.98,
    8,
  )
  pin(12, [-30, 3, 2])
  pin(43, [41, -1, 0])
  pin(21, [38, 11, 5])
}
export default {
  sources: [
    ...references,
    [
      "OpenStax · Hipotalamus, hipofiz ve negatif geri bildirim",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-3-the-pituitary-gland-and-hypothalamus",
    ],
    "Gövde, erkek donör modelinden uyarlanmıştır. Beynin orta kesiti öne döndürüldü. Tiroit, timüs, eşey bezi kesitleri, damar ayrıntıları ve hücreler öğretim amaçlı modellenmiştir.",
    [
      "Endocrine Society · Hormonlar ve iç salgı bezleri",
      "https://www.endocrine.org/patient-engagement/endocrine-library/hormones-and-endocrine-function",
    ],
    "Biyotik 2026 · Föy 7, s. 13–15",
    [
      "OpenStax · Pankreas, insülin ve glukagon",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-9-the-endocrine-pancreas",
    ],
    [
      "OpenStax · Kalsiyum dengesi",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/6-7-calcium-homeostasis-interactions-of-the-skeletal-system-and-other-organ-systems",
    ],
    ["OpenStax · Endokrin sistem", "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-introduction"],
  ],
  parts: [
    [
      1,
      "Hipotalamus",
      "Hypothalamus",
      head,
      "Sinir sistemiyle iç salgı sistemini bağlar. Hipofizin ön lobunu düzenler. ADH ve oksitosin burada üretilir.",
      "İki hipofiz lobuna giden farklı yolları karşılaştır.",
    ],
    [
      2,
      "Hipofiz bezi",
      "Hypophysis",
      head,
      "Beynin tabanında hipotalamusa bağlı küçük bir bezdir. Büyüme, üreme ve su dengesinde rol oynar.",
      "Ön ve arka lop farklı hücrelerden oluşur.",
    ],
    [
      3,
      "Epifiz bezi",
      "Glandula pinealis",
      head,
      "Melatonin salgısıyla uyku ve uyanıklık döngüsünün düzenlenmesine katkıda bulunur.",
      "Melatonin salgısı genellikle karanlıkta artar.",
    ],
    [
      4,
      "Hipofiz sapı",
      "Infundibulum",
      head,
      "Hipofizle hipotalamus arasında uzanır. İçinden sinir lifleri ve damarlar geçer.",
      "Sap içindeki mor sinir liflerini arka loba kadar izle.",
    ],
    [
      5,
      "Tiroit bezi",
      "Glandula thyroidea",
      neck,
      "Tiroit hormonları enerji kullanımını, büyümeyi ve gelişmeyi etkiler. Bez ayrıca kalsitonin salgılar.",
      "Soluk borusunun iki yanındaki lopları önde bir doku köprüsü bağlar.",
    ],
    [
      6,
      "Paratiroit bezleri",
      "Glandulae parathyroideae",
      neck,
      "Parathormon salgılayarak kandaki kalsiyum düzeyinin yükselmesine yardımcı olur.",
      "Genellikle dört küçük bez tiroidin arka yüzünde bulunur.",
    ],
    [
      7,
      "Timüs",
      "Thymus",
      neck,
      "Göğüs kemiğinin arkasında yer alır. T lenfositlerin olgunlaşmasına katkıda bulunur.",
      "Çocuklukta belirgindir ve ergenlikten sonra küçülür.",
    ],
    [
      8,
      "Böbrek üstü bezi",
      "Glandula suprarenalis",
      abdomen,
      "Her böbreğin üzerinde birer tane bulunur. Kabuk ve öz bölgeleri farklı hormonlar üretir.",
      "Kesitte dıştaki sarı tabakayla içteki koyu alanı karşılaştır.",
    ],
    [
      9,
      "Kabuk bölgesi",
      "Cortex glandulae suprarenalis",
      abdomen,
      "Kortizol, aldosteron ve bazı eşey hormonlarını üretir.",
      "Aldosteron böbrekte sodyumun geri emilimini artırır.",
    ],
    [
      10,
      "Öz bölgesi",
      "Medulla glandulae suprarenalis",
      abdomen,
      "Sempatik uyarıyla adrenalin ve noradrenalin salgılar.",
      "Ani tehlike sırasında kalbin hızlanmasında bu hormonların da payı vardır.",
    ],
    [
      11,
      "Pankreas",
      "Pancreas",
      abdomen,
      "Adacık hücreleri kana hormon verirken çevrelerindeki doku kanallara sindirim salgısı verir.",
      "Pankreas hem iç hem dış salgı yapan karma bir bezdir.",
    ],
    [
      12,
      "Langerhans adacığı",
      "Insula pancreatica",
      islet,
      "Pankreasın hormon salgılayan hücrelerinden oluşan kümedir.",
      "Hücrelerin arasındaki kılcal ağı incele.",
    ],
    [
      13,
      "Yumurtalık",
      "Ovarium",
      abdomen,
      "Östrojenler ve progesteron salgılar. Yumurtaların olgunlaştığı organdır.",
      "Erkekte eşey bezleri testislerdir ve başlıca testosteron salgılar.",
    ],
    [
      14,
      "Hipofiz ön lobu",
      "Adenohypophysis",
      head,
      "Büyüme hormonu, prolaktin, TSH, ACTH, FSH ve LH salgılar.",
      "TSH kan yoluyla tiroide ulaşır ve tiroit hormonlarının üretimini uyarır.",
    ],
    [
      15,
      "Hipofiz arka lobu",
      "Neurohypophysis",
      head,
      "Hipotalamusta üretilen ADH ve oksitosini sinir uçlarında depolar ve kana verir.",
      "ADH böbreğin toplama kanallarında suyun geri emilimini artırır.",
    ],
    [
      16,
      "Hipofiz kapı damarları",
      "Vasa portalia hypophysialia",
      head,
      "Hipotalamusun düzenleyici hormonlarını doğrudan ön lobun kılcal ağına taşır.",
      "Turkuaz noktaların damar boyunca hareketini izle.",
    ],
    [
      17,
      "Soluk borusu",
      "Trachea",
      neck,
      "Tiroit bezinin yerini belirlemeye yardım eden kıkırdak destekli hava yoludur.",
      "Tiroit loplarının arasında ve arkasında kalır.",
    ],
    [
      18,
      "Alfa hücresi",
      "Cellula alpha",
      islet,
      "Glukagon salgılar. Glukagon karaciğerin kana glikoz vermesini artırır.",
      "Kandaki glikoz azalınca glukagon salgısı artabilir.",
    ],
    [
      19,
      "Beta hücresi",
      "Cellula beta",
      islet,
      "İnsülin salgılar. İnsülin kas ve yağ hücrelerine glikoz girişini artırır.",
      "Yemekten sonra kan glikozunun yükselmesi insülin salgısını uyarır.",
    ],
    [
      20,
      "Delta hücresi",
      "Cellula delta",
      islet,
      "Somatostatin salgılar. Yakındaki hücrelerden insülin ve glukagon salınmasını baskılayabilir.",
      "Sarı hücreler aynı adacığın içindeki komşularını etkileyebilir.",
    ],
    [
      21,
      "Adacık kılcalı",
      "Vas capillare",
      islet,
      "İç salgı hücrelerinden çıkan hormonlar kılcal damarlara geçer ve kanla taşınır.",
      "Açık noktalar damardaki akış yönünü gösterir.",
    ],
    [
      22,
      "Talamus",
      "Thalamus",
      head,
      "Hipotalamusun üst komşusudur. Duyusal bilginin beyin kabuğuna aktarılmasında rol alır.",
      "İki yapıyı ayırmak için hipofizden yukarıya ilerle.",
    ],
    [
      23,
      "Optik kiyazma",
      "Chiasma opticum",
      head,
      "Görme sinirlerinin bir bölümünün çaprazlandığı bölgedir. Hipofizin üstünde, sapının önünde bulunur.",
      "Gözden gelen sarı sinir demetini izle.",
    ],
    [
      24,
      "Beyin sapı",
      "Truncus encephali",
      head,
      "Orta beyin, pons ve omurilik soğanından oluşur. Ara beynin altında uzanır.",
      "Arka tarafta beyincik, ön üst tarafta hipofiz yer alır.",
    ],
    [
      25,
      "Nasırlı cisim",
      "Corpus callosum",
      head,
      "İki beyin yarım küresini birbirine bağlayan sinir lifi demetidir.",
      "Talamusun üzerindeki açık renkli kemeri izle.",
    ],
    [
      26,
      "Gırtlak",
      "Larynx",
      neck,
      "Hava yolunun soluk borusu üzerindeki bölümüdür. Ses tellerini barındırır.",
      "Kalkan biçimli tiroit kıkırdağını hormon salgılayan tiroit bezinden ayırt et.",
    ],
    [
      27,
      "Tiroit damarları",
      "Vasa thyroidea",
      neck,
      "Bezdeki hücreler besin ve iyodu kandan alır, ürettikleri hormonları kana verir.",
      "Kırmızı ve mavi dalların lopların yüzeyinde dağılımını izle.",
    ],
    [
      28,
      "Böbrek",
      "Ren",
      abdomen,
      "Kanı süzen organdır. Ayrıca alyuvar üretimini uyaran eritropoietin hormonu üretir.",
      "Üst kutbuna yakın yer alan böbrek üstü bezi ayrı bir organdır.",
    ],
    [
      29,
      "Böbrek üstü atardamarları",
      "Arteriae suprarenales",
      abdomen,
      "Farklı kaynaklardan çıkan ince atardamarlar beze oksijen ve besin taşır.",
      "Kırmızı dallardan birini bezin dış yüzüne kadar izle.",
    ],
    [
      30,
      "Böbrek üstü toplardamarı",
      "Vena suprarenalis",
      abdomen,
      "Bezden çıkan hormonları dolaşıma taşır. Sağ tarafta alt ana toplardamara açılır.",
      "Kesitte mavi damarın bezden ayrıldığı yönü gör.",
    ],
    [
      31,
      "Pankreas kanalı",
      "Ductus pancreaticus",
      abdomen,
      "Dış salgı hücrelerinin ürettiği enzimleri onikiparmak bağırsağına taşır.",
      "İnsülin ve glukagon bu kanaldan geçmez. Kılcal damarlara verilir.",
    ],
    [
      32,
      "Onikiparmak bağırsağı",
      "Duodenum",
      abdomen,
      "İnce bağırsağın ilk bölümüdür. Pankreas başını C biçiminde kuşatır.",
      "Pankreas kanalının bağırsağa ulaştığı bölgeyi bul.",
    ],
    [
      33,
      "Pankreas atardamarları",
      "Arteriae pancreaticae",
      abdomen,
      "Pankreasın farklı bölümlerini besleyen dallardır. Dalak atardamarı üst kenar boyunca uzanır.",
      "Bez boyunca ilerleyen kıvrımlı kırmızı damarı izle.",
    ],
    [
      34,
      "Testis",
      "Testis",
      reproductive,
      "Sperm üreten ve başta testosteron olmak üzere hormon salgılayan erkek eşey bezidir.",
      "Hücrelerin yerleşimini görmek için bezin kesitine geç.",
    ],
    [
      35,
      "Epididimis",
      "Epididymis",
      reproductive,
      "Testisin arkasındaki uzun, kıvrımlı kanal sistemidir. Spermler burada olgunlaşır.",
      "Testisin üst tarafından başlayıp arka yüzüne doğru uzanır.",
    ],
    [
      36,
      "Sperm kanalcıkları",
      "Tubuli seminiferi",
      reproductive,
      "Testisin içinde kıvrımlar yapan bu kanalcıklarda sperm üretimi gerçekleşir.",
      "Kıvrımlı yapıların arasında kalan küçük hücre kümelerini ara.",
    ],
    [
      37,
      "Leydig hücreleri",
      "Endocrinocyti interstitiales",
      reproductive,
      "Kanalcıkların arasındaki bu hücreler LH etkisiyle testosteron üretir. Hormon kana geçer.",
      "Koyu renkli küçük kümeler, hormon üreten hücrelerin temsili yerleşimidir.",
    ],
    [
      38,
      "Yumurtalık folikülü",
      "Folliculus ovaricus",
      reproductive,
      "Gelişmekte olan yumurta hücresiyle onu saran hücrelerden oluşur. Gelişen folikül östrojen salgılar.",
      "Kesitte farklı olgunluk düzeylerindeki folikülleri karşılaştır.",
    ],
    [
      39,
      "Sarı cisim",
      "Corpus luteum",
      reproductive,
      "Yumurtlama sonrasında folikülden gelişir. Özellikle progesteron salgılayarak rahim iç tabakasının korunmasına katkıda bulunur.",
      "Yumurtalık kesitinde sarı kıvrımlar hâlinde gösterilir.",
    ],
    [
      40,
      "Yumurta kanalı",
      "Tuba uterina",
      reproductive,
      "Yumurtalıktan çıkan hücrenin rahme doğru ilerlediği kanaldır.",
      "Saçaklı uç, yumurtalığın yanında açılır.",
    ],
    [
      41,
      "Sperm kanalı",
      "Ductus deferens",
      reproductive,
      "Spermleri epididimisten taşıyan kaslı kanaldır.",
      "Kanın taşıdığı testosteron ile bu kanaldan ilerleyen spermin yolunu karşılaştır.",
    ],
    [
      42,
      "Tiroit kıstağı",
      "Isthmus glandulae thyroideae",
      neck,
      "İki tiroit lobunu soluk borusunun önünden birleştiren dar doku köprüsüdür.",
      "Lopların birleştiği yerdeki küçük köprüyü bul.",
    ],
    [
      43,
      "Asinüs",
      "Acinus pancreaticus",
      islet,
      "Sindirim enzimlerini küçük kanallara veren pankreas hücrelerinin oluşturduğu kümedir.",
      "Açık renkli adacığın çevresindeki salgı birimlerini bul.",
    ],
    [
      44,
      "TRH",
      "Thyreoliberinum",
      feedback,
      "Hipotalamusta üretilir. Kapı damarlarından hipofizin ön lobuna geçerek TSH salgısını uyarır.",
      "Turkuaz hattın iki ucu hipotalamus ve hipofizdir.",
    ],
    [
      45,
      "TSH",
      "Thyrotropinum",
      feedback,
      "Hipofizin ön lobundan salgılanır. Tiroit bezinde T3 ve T4 yapımını ve kana verilmesini uyarır.",
      "Mor hat tiroit bezine ulaşır. Tiroit hormonları yükseldiğinde bu hattaki uyarı azalır.",
    ],
    [
      46,
      "T3 ve T4",
      "Triiodothyroninum et thyroxinum",
      feedback,
      "Tiroit hormonları kanda yükseldiğinde hipotalamus ve hipofizi baskılar. Böylece bezin uyarılması azalır.",
      "Sarı yol ikiye ayrılır. Geri bildirim başladığında mor ve turkuaz hatların solduğunu gör.",
    ],
    ...balanceParts,
  ],
  views: [
    {
      name: "Bezler",
      hash: "bezler",
      labels: [1, 2, 5, 7, 8, 11, 34, 3],
      hint: "Erkek gövdesinde seçili dokular açıldı. Beynin orta kesiti öne çevrildi, küçük bezler büyütüldü.",
      draw: overview,
    },
    {
      name: "Ara beyin",
      hash: "beyin",
      labels: [1, 2, 3, 4, 22, 23, 24, 25],
      eye: [1, -0.09, 0.17],
      hint: "Sağ yarım kürenin iç yüzü. Hipotalamusun altındaki hipofiz ile talamusun arkasındaki epifizi bul.",
      draw: brain,
    },
    {
      name: "Hipofiz",
      hash: "hipofiz",
      labels: [1, 4, 14, 15, 16],
      hint: "Turkuaz noktalar ön loba gelen düzenleyici hormonları, açık sarı noktalar arka loba sinir lifleriyle taşınan hormonları gösterir.",
      motion: "İki iletim yolu",
      draw: axis,
    },
    {
      name: "Tiroit",
      hash: "tiroit",
      labels: [5, 6, 17, 26, 27, 42],
      eye: [0.31, 0.09, -1],
      hint: "Boyna arkadan bakıyorsun. Sarı paratiroit bezlerini bul ve modeli çevirerek öndeki kıstağı gör.",
      draw: thyroid,
    },
    {
      name: "Geri bildirim",
      hash: "geri",
      labels: [1, 2, 44, 45, 46, 5],
      hint: "Turkuaz TRH, mor renkle gösterilen TSH salgısını uyarır. Sarı tiroit hormonları arttıkça iki uyarı da zayıflar. Hatlar işlevsel bağlantıları gösterir.",
      draw: feedbackLoop,
      motion: "Negatif geri bildirim",
      seconds: 11,
    },
    {
      name: "Böbrek üstü",
      hash: "bobrekustu",
      labels: [8, 9, 10, 28, 29, 30],
      eye: [-0.1, 0.26, 1],
      hint: "Sağ böbreğin tepesindeki bezin kesitinde dıştaki kabuk ile içteki öz bölgesini ayırt et.",
      draw: adrenals,
    },
    {
      name: "Pankreas",
      hash: "pankreas",
      labels: [11, 31, 32, 33],
      eye: [0.08, 0.32, 1],
      hint: "Ön yüzün bir bölümü kaldırıldı. Sindirim enzimlerinin geçtiği kanalı ve farklı bir yol izleyen kan damarlarını bul.",
      draw: digestive,
    },
    {
      name: "Adacık",
      hash: "adacik",
      labels: [12, 18, 19, 20, 21, 43],
      hint: "Mor alfa, yeşil beta ve sarı delta hücreleri bir arada. Aralarındaki kılcal damarın izlediği yolu bul.",
      draw: pancreas,
      motion: "Kan akışı",
    },
    {
      name: "Eşey bezleri",
      hash: "esey",
      labels: [13, 34, 36, 37, 38, 39, 40, 41],
      hint: "Solda yumurtalık ve yumurta kanalı, sağda testis kesiti. Salgı yapan folikülleri ve kanalcıklar arasındaki Leydig hücrelerini karşılaştır.",
      draw: gonads,
      eye: [0.1, 0.21, 1],
    },
    ...balanceViews,
  ],
}
