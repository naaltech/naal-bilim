import { line, loop, stream, tau, sin, cos, PI } from "./biyoloji/forms.js"
import {
  jade,
  green,
  lime,
  gold,
  rust,
  pink,
  blue,
  aqua,
  plum,
  iris,
  cream,
  place,
  oval,
  cup,
  chloroplast,
} from "./biyoloji/atlas.js"

function cell(c) {
  cup(c, 1, 56, 40, 31, 2.2, green, null, 0.46)
  const g = c.group()
  cup(c, 2, 53, 37, 26, 0.95, jade, g, 0.46)
  c.box(3, [0, 0, -9], [97, 66, 18], cream, null, g)
  c.box(5, [4, 0, 0], [69, 45, 16], blue, null, g)
  c.box(4, [4, 0, 1], [67, 43, 16], aqua, null, g)
  c.ball(6, [-36, 0, 5], [13, 14, 10], iris, null, g)
  c.ball(6, [-39, 2, 13], 5, plum, null, g)
  loop(12, (u) => c.ball(6, [-36 + 11 * cos(tau * u), 12 * sin(tau * u), 10], 0.8, plum, null, g))
  for (const [x, y, a] of [
    [-33, 24, 0.3],
    [-12, 28, -0.14],
    [29, 26, 0.12],
    [44, -7, 1.4],
    [-28, -26, 0.2],
    [15, -28, -0.1],
  ])
    chloroplast(c, 8, [x, y, 2], 0.85, a, g)
  for (const [x, y, a] of [
    [7, 28, -0.3],
    [-4, -27, 0.3],
    [44, 13, 1.5],
    [-45, -17, -1],
  ]) {
    const m = place(c, [x, y, 2], 1, a, g)
    c.ball(7, [0, 0, 0], [7, 3.4, 3], rust, null, m)
    c.tube(
      7,
      line(26, (t) => [10 * t - 5, 1.6 * sin(8 * PI * t), 2.65]),
      0.5,
      gold,
      m,
    )
  }
  for (const [x, y] of [
    [-22, 17],
    [35, -23],
    [-16, -26],
  ])
    c.ball(14, [x, y, 2], 2.7, gold, null, g)
  c.animate((t) => g.scale.setScalar(1 - 0.28 * sin(PI * t) ** 2))
  // Sağ sütundaki dört katmanın işaretleri sağ kenarda, yukarıdan aşağı sırayla dursun.
  c.pin(1, [54.4, 24.4, 2.2])
  c.pin(2, [52.6, 16.5, 1])
  c.pin(5, [38.2, 8, 7])
  c.pin(4, [22, -10, 9.1])
}
function plastids(c) {
  chloroplast(c, 8, [-33, 9, 0], 2.2, 0.55)
  c.ball(9, [17, 12, 0], [26, 15, 12], gold, [0, 0, -0.27])
  loop(18, (u, i) =>
    c.ball(
      9,
      [17 + 16 * cos(tau * u), 11 + 8 * sin(tau * u) - 4 * cos(tau * u), 9],
      [2.2, 6, 2],
      i % 2 ? rust : pink,
      [0, 0, u * 8],
    ),
  )
  c.ball(10, [-1, -23, 0], [25, 13, 10], cream)
  for (const x of [-13, 0, 13]) {
    c.ball(10, [x, -23, 7], [7, 10, 5], 0xfff3d7)
    for (let j = 1; j < 5; j++)
      oval(c, 10, [x, -25 + j * 0.4, 12 - j * j * 0.1], j * 1.2, j * 1.85, 0.2, 0xc6995f)
  }
}
function bridge(c) {
  for (const s of [-1, 1]) {
    c.box(3, [s * 33, 0, -9], [38, 58, 21], cream)
    c.box(2, [s * 14, 0, -5], [2, 58, 25], jade)
    c.box(1, [s * 7, 0, -5], [12, 58, 23], lime)
  }
  c.box(12, [0, 0, -5], [2, 58, 23], gold)
  for (const y of [-17, 0, 17]) {
    c.tube(
      11,
      [
        [-16, y, 5],
        [0, y, 6],
        [16, y, 5],
      ],
      3.4,
      jade,
    )
    c.tube(
      11,
      [
        [-16, y, 7],
        [0, y, 8],
        [16, y, 7],
      ],
      2,
      cream,
    )
    stream(
      c,
      13,
      [
        [-33, y, 4],
        [-15, y, 9],
        [0, y, 10],
        [15, y, 9],
        [33, y, 4],
      ],
      blue,
      1.6,
      3,
    )
  }
  // İnce katmanların işaretleri kanallar arasında, ön yüzde dursun; çizgiler kesişmesin.
  c.pin(2, [-14, -8.5, 7.6])
  c.pin(1, [7, -8.5, 6.6])
  c.pin(12, [0, 8.5, 6.6])
}

export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 4 ve 5", "Biyotik 2026 · 10. sınıf · BİKAF 2"],
  parts: [
    [
      1,
      "Hücre çeperi",
      "Hücre duvarı",
      "Hücre kesiti",
      "Selüloz lifleriyle güçlenen çeper hücrenin biçimini korur.",
      "Su kaybederken çeperin dış çizgisini takip et.",
    ],
    [
      2,
      "Hücre zarı",
      "Plazma zarı",
      "Hücre kesiti",
      "Madde geçişini seçici olarak düzenler.",
      "Plazmoliz sırasında çeperden uzaklaşır.",
    ],
    [
      3,
      "Sitoplazma",
      "Sitozol ve organeller",
      "Hücre kesiti",
      "Organelleri ve onları çevreleyen sıvıyı içerir.",
      "Merkezî koful büyüdükçe kenarda ince bir tabaka kalır.",
    ],
    [
      4,
      "Merkezî koful",
      "Vakuol",
      "Hücre kesiti",
      "Su, iyon ve çeşitli organik maddeleri biriktirir.",
      "İçindeki sıvının basıncı hücreye destek sağlar.",
    ],
    [
      5,
      "Tonoplast",
      "Koful zarı",
      "Hücre kesiti",
      "Koful öz suyunu sitozolden ayırır.",
      "Mavi bölgeyi çevreleyen ince çizgiyi bul.",
    ],
    [
      6,
      "Çekirdek",
      "Nükleus",
      "Hücre kesiti",
      "Kalıtsal bilginin büyük bölümünü içerir.",
      "Büyük koful çekirdeği yana itebilir.",
    ],
    [
      7,
      "Mitokondri",
      "Hücresel solunum",
      "Hücre kesiti",
      "Organik besinlerden ATP üretimine katılır.",
      "Yeşil bitki hücreleri de gece ve gündüz solunum yapar.",
    ],
    [
      8,
      "Kloroplast",
      "Chloroplast",
      "Plastitler",
      "Klorofil içeren tilakoitlerde ışık enerjisi yakalanır.",
      "Üst üste dizilmiş zar keselerini bul.",
    ],
    [
      9,
      "Kromoplast",
      "Chromoplast",
      "Plastitler",
      "Karotenoit pigmentlerini biriktirebilir.",
      "Olgun domatesin kırmızı rengine katkı sağlar.",
    ],
    [
      10,
      "Lökoplast",
      "Amiloplast örneği",
      "Plastitler",
      "Renksiz plastitlerin bir kısmı nişasta depolar.",
      "Patates yumrusundaki nişasta tanelerini düşün.",
    ],
    [
      11,
      "Plazmodesma",
      "Sitoplazmik bağlantı",
      "Hücreler arası geçiş",
      "Komşu hücrelerin sitoplazmaları arasında çeperi aşan bir kanal oluşturur.",
      "Zarın kanal boyunca nasıl devam ettiğini izle.",
    ],
    [
      12,
      "Orta lamel",
      "Pektin tabakası",
      "Hücreler arası geçiş",
      "Komşu çeperlerin birbirine tutunmasına yardım eder.",
      "İki çeper arasındaki sarı katmanı bul.",
    ],
    [
      13,
      "Su",
      "H₂O",
      "Hücreler arası geçiş",
      "Su, seçici geçirgen zardan ozmozla geçer.",
      "Dış ortam derişik olduğunda net hareket dışarı doğrudur.",
    ],
    [
      14,
      "Peroksizom",
      "Oksidasyon",
      "Hücre kesiti",
      "Hidrojen peroksidin parçalanmasında görevli katalazı içerir.",
      "Yaprak hücresinde fotorespirasyona da katılır.",
    ],
  ],
  views: [
    {
      name: "Bitki hücresi",
      hash: "kesit",
      labels: [1, 4, 6, 8, 7, 2, 14, 5],
      hint: "Dış ortam deriştiğinde hücre su kaybeder. Zamanı ilerletip plazmolizi ve tatlı suya dönünce gerçekleşen deplazmolizi izle.",
      motion: "Su kaybı ve kazanımı",
      eye: [0.24, 0.3, 1],
      samples: [0.5, 1],
      draw: cell,
    },
    {
      name: "Plastitler",
      hash: "plastit",
      labels: [8, 9, 10],
      hint: "Yaprak, olgun meyve ve yumru hücrelerinde görülebilen üç farklı plastidi karşılaştır.",
      draw: plastids,
    },
    {
      name: "Çeper",
      hash: "ceper",
      labels: [1, 2, 11, 12, 13, 3],
      hint: "İki komşu hücrenin arasındaki kanallardan geçen suyu takip et.",
      motion: "Hücreler arası geçiş",
      eye: [0.35, 0.18, 1],
      samples: [0.5, 1],
      draw: bridge,
    },
  ],
}
