import { line, loop, beads, sheet, stream, sin, cos, tau, PI, show } from "./biyoloji/forms.js"

const forest = 0x387f58,
  lime = 0xa2c35e,
  moss = 0x689b44,
  light = 0xcadf83,
  olive = 0x4e8d55,
  wood = 0xca955c,
  blue = 0x349dc7,
  orange = 0xe39946
const plant = "Çiçekli bitki",
  leaf = "Yaprak kesiti",
  guard = "Stoma",
  green = "Kloroplast",
  photo = "Fotosentez"
function blade(c, id, origin, l, w, roll, tilt) {
  const g = c.group()
  g.position.set(...origin)
  g.rotation.z = roll
  g.rotation.x = tilt
  const p = (t, u) => [
    l * t,
    w * u * Math.pow(Math.max(0, sin(t * PI)), 0.78) * (1 + 0.032 * sin(t * 42)),
    (1.8 - 2 * u * u) * sin(PI * t) + 2.7 * sin(PI * 1.3 * t),
  ]
  c.mesh(
    id,
    sheet(70, 24, (a, b) => p(a, b * 2 - 1)),
    moss,
    g,
  )
  c.tube(
    id,
    line(32, (u) => p(u, 0)),
    line(32, (u) => 0.63 - 0.51 * u),
    light,
    g,
  )
  for (const s of [-1, 1])
    loop(7, (u) => {
      const t = 0.06 + u * 0.78
      c.tube(
        id,
        line(7, (v) => p(t + 0.2 * v, s * 0.91 * v)),
        0.18,
        0xb3cf71,
        g,
      )
    })
}
function whole(c) {
  const trunk = [
    [0, -24, 0],
    [-1, -8, 0],
    [2, 14, 0],
    [-2, 34, 0],
    [0, 56, 0],
  ]
  c.tube(2, trunk, [2.8, 2.45, 2.2, 1.6, 0.72], olive)
  for (const [x, y, s, l, w, a] of [
    [-1, -7, -1, 39, 13, 0.15],
    [1, 4, 1, 45, 14, 0.18],
    [1, 18, -1, 41, 12, 0.36],
    [-2, 29, 1, 34, 11, 0.59],
    [-2, 37, -1, 25, 9, 0.72],
    [0, 48, 1, 19, 6, 0.96],
  ]) {
    const p = [x + s * 7, y + 5, 0]
    c.tube(2, [[x, y, 0], p], [1.25, 0.66], moss)
    blade(c, 3, p, l, w, s > 0 ? a : PI - a, s * 0.36)
  }
  c.tube(
    1,
    [
      [0, -23, 0],
      [-0.1, -30, 0],
      [2, -49, 0],
      [-2, -71, 0],
    ],
    [2.8, 2.6, 1.4, 0.23],
    wood,
  )
  loop(13, (u, i) => {
    const s = i % 2 ? 1 : -1,
      y = -26 - u * 31,
      len = 37 - u * 22
    const f = (t) => [1 + s * len * t, y - 17 * t + 2.5 * sin(t * 7 + i) * t, 4 * sin(7 * u) * t]
    c.tube(
      1,
      line(15, f),
      line(15, (t) => 1.32 - 1.2 * t),
      wood,
    )
    for (let j = 1; j < 6; j++) {
      const [x, y, z] = f(j / 6)
      c.tube(
        4,
        [
          [x, y, z],
          [x + 2 * s, y - 4, z + 2],
          [x + s * (4 + (j % 3)), y - 7 - (j % 3), z + 2],
          [x + 6 * s, y - 8 - (j % 3), z + 3],
        ],
        [0.58, 0.41, 0.26, 0.08],
        0xd5ac7c,
      )
    }
  })
  stream(
    c,
    5,
    [
      [-31, -43, 2],
      [-9, -30, 2],
      [0, -27, 3],
      [1, -2, 3],
      [2, 14, 2],
      [-2, 29, 2],
      [6, 34, 2],
      [27, 48, 6],
    ],
    blue,
    1.46,
    7,
  )
  stream(
    c,
    6,
    [
      [37, 15, 6],
      [8, 9, 2],
      [0, 4, 2],
      [-3, -6, 2],
      [-2, -24, 2],
      [0, -42, 2],
      [-1, -65, 1],
    ],
    orange,
    1.35,
    5,
  )
}
function cross(c) {
  c.box(7, [0, 27, 0], [112, 1.3, 34], 0xb4d89b)
  for (const d of [-1, 1])
    for (let i = 0; i < 13; i++)
      for (let j = 0; j < 3; j++) {
        if (d < 0 && i === 8 && j === 2) continue
        c.box(8, [(i - 6) * 8.6, d * 23, 11 * (j - 1)], [8.6, 6.7, 11], 0xcedc97)
      }
  const chlor = []
  for (let i = 0; i < 16; i++)
    for (let j = 0; j < 3; j++) {
      const x = (i - 7.5) * 6.97,
        y = 9.8,
        z = 11 * (j - 1)
      c.ball(9, [x, y, z], [3.48, 10.3, 5.37], 0xa7c96c)
      loop(9, (u, k) => {
        const a = tau * u
        chlor.push([
          x + 2.6 * cos(a),
          y + 8 * sin(a),
          z + (k % 2 ? 1 : -1) * 3.43,
          1.24,
          0.84,
          0.72,
          a + 0.9,
        ])
      })
    }
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 12; i++) {
      const x = (i - 5.5) * 9.2,
        y = -9.6 + 4 * sin(5 * i + 6 * j),
        z = (j - 1) * 10
      if (Math.abs(x) < 12) continue
      c.ball(10, [x, y, z], [6.1, 5.7, 5.4], lime, [0.26, 0.3, i])
      loop(5, (u) =>
        chlor.push([x + 4.6 * cos(tau * u), y + 3.8 * sin(tau * u), z + 3.3, 1.2, 0.87, 0.88, tau * u]),
      )
    }
  beads(c, 13, forest, chlor)
  for (const d of [-1, 1])
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 4.7,
        y = d === 1 ? -5.7 : -13
      c.tube(
        d === 1 ? 5 : 6,
        [
          [x, y, -18],
          [x, y, 18],
        ],
        d === 1 ? 2.25 : 2.09,
        d === 1 ? blue : orange,
      )
    }
  for (const s of [-1, 1]) c.ball(11, [17.2 + 3.74 * s, -23.4, 11], [2.45, 3.6, 5.45], olive)
  stream(
    c,
    12,
    [
      [17.2, -37, 13],
      [17.2, -23, 13],
      [14, -13, 16],
      [23, -5, 18],
      [26, 5, 18],
    ],
    0xc55e45,
    1.28,
    4,
  )
}
function stoma(c) {
  for (const d of [-1, 1]) {
    const g = c.group()
    const path = (t) => [d * (6 + 10 * sin(PI * t)), 58 * t - 29, 3 * cos(t * PI)]
    c.tube(
      11,
      line(40, path),
      line(40, (t) => 5.2 + 3.8 * sin(t * PI)),
      0x86b958,
      g,
    )
    loop(12, (u, i) => {
      const [x, y, z] = path(u + 0.035)
      c.ball(
        13,
        [x + (i % 2 ? 2 : -2), y, z + 4.9 + 2.9 * sin(PI * u)],
        [1.8, 2.4, 1.35],
        forest,
        [0.1, 0.2, u * 6],
        g,
      )
    })
    c.animate((t) => {
      g.position.x = -d * 6.8 * cos(t * PI) ** 2
    })
  }
  for (let i = -3; i <= 3; i++)
    for (const d of [-1, 1]) {
      c.ball(8, [d * (30 + 12 * cos(i * 0.51)), i * 12, -5], [15, 6.6, 7.6], 0xc1d786, [
        0,
        0.1,
        0.36 * d * i,
      ])
    }
  for (const d of [-1, 1])
    for (let i = -1; i <= 1; i++) c.ball(8, [i * 14, d * 39, -4], [7.8, 8.1, 8], 0xd2da8a)
  for (let j = 0; j < 6; j++) {
    const gas = c.ball(12, [0, 0, 0], 1.35, 0xc1553e)
    c.animate((t) => {
      gas.position.set(1.3 * sin(j * 4), j * 5 - 13, 28 - 56 * ((t * 2 + j / 6) % 1))
      gas.scale.setScalar(0.04 + 1.6 * sin(t * PI) ** 4)
      // Nokta kadar küçük kabarcığın etiketi boşluğu göstermesin.
      show(gas, sin(t * PI) ** 4 > 0.05)
    })
  }
}
function chloroplast(c) {
  const edge = (u, v) => [
    58 * cos(tau * u) * sin((v * PI) / 2),
    36 * sin(tau * u) * sin((v * PI) / 2),
    -24 * cos((v * PI) / 2),
  ]
  c.mesh(14, sheet(100, 28, edge), forest)
  for (const r of [1, 0.95])
    c.tube(
      14,
      line(96, (t) => [58 * r * cos(tau * t), 36 * r * sin(tau * t), 0]),
      1.22,
      r === 1 ? olive : lime,
    )
  c.ball(15, [0, 0, -2], [54, 33, 4], 0xd1df92)
  for (const [x, y, n] of [
    [-32, 2, 7],
    [-12, 14, 9],
    [14, 13, 6],
    [33, 1, 9],
    [-15, -14, 5],
    [13, -14, 8],
  ]) {
    for (let j = 0; j < n; j++) {
      const z = 3 + 1.71 * j
      c.ball(j === n - 1 ? 17 : 16, [x, y, z], [9.7, 8.6, 1.17], j === n - 1 ? 0x83b64f : olive)
      c.ring(16, [x, y, z], 8.9, 0.55, forest).scale.y = 0.94
    }
  }
  for (const y of [-12, 11])
    c.tube(
      18,
      [
        [-32, 2, 6],
        [-13, y, 6],
        [14, y, 6],
        [33, 1, 6],
      ],
      1.9,
      0x91b461,
    )
  for (const [x, y] of [
    [-40, -9],
    [30, -14],
    [3, 26],
    [-28, 19],
  ])
    c.ball(19, [x, y, 4], [4.7, 2.7, 2.23], 0xf5dd95, [0, 0.4, -0.3])
}
function reactions(c) {
  c.tube(
    17,
    [
      [-45, 1, 0],
      [-35, 13, 0],
      [-5, 13, 0],
      [8, 11, 0],
    ],
    2,
    olive,
  )
  c.tube(
    17,
    [
      [-45, 1, 0],
      [-35, -10, 0],
      [-5, -10, 0],
      [8, 11, 0],
    ],
    2,
    olive,
  )
  for (let i = 0; i < 3; i++) {
    const x = i * 16 - 35
    c.ball(20, [x, 12, 0], [5.7, 9, 6], forest)
    loop(6, (u) => c.ball(20, [x + 3.8 * cos(u * tau), 13 + 6 * sin(u * tau), 4.5], 1.8, lime))
    stream(
      c,
      21,
      [
        [x - 10, 40, 0],
        [x, 20, 2],
      ],
      0xffc035,
      1.6,
      3,
      0.2 * i,
    )
  }
  const cycle = (t) => [39 + 18 * cos(tau * t), -3 + 18 * sin(tau * t), 0]
  c.tube(22, line(60, cycle), 1.65, 0xdca746)
  for (const u of [0, 0.34, 0.67]) c.ball(22, cycle(u), 3.9, 0xeabc68)
  stream(
    c,
    23,
    [
      [-5, 18, 2],
      [5, 21, 2],
      [16, 17, 2],
      [25, 8, 3],
    ],
    blue,
    1.86,
    4,
  )
  stream(
    c,
    12,
    [
      [49, 37, 1],
      [43, 26, 2],
      [39, 15, 2],
    ],
    0xc75442,
    1.91,
    3,
  )
  stream(
    c,
    22,
    line(24, (t) => cycle(0.25 + t)),
    0xb86c28,
    2.23,
    4,
  )
  stream(
    c,
    24,
    [
      [46, -20, 1],
      [51, -29, 3],
      [63, -34, 4],
    ],
    0x8663ae,
    2.57,
    2,
  )
  stream(
    c,
    25,
    [
      [-35, 10, 3],
      [-45, 18, 4],
      [-58, 30, 5],
    ],
    0x5995b6,
    1.76,
    3,
  )
}
export default {
  sources: [
    ["OpenStax · Yaprak", "https://openstax.org/books/biology-2e/pages/30-4-leaves"],
    [
      "OpenStax · Fotosentez",
      "https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis",
    ],
    [
      "OpenStax · Işığa bağlı tepkimeler",
      "https://openstax.org/books/biology-2e/pages/8-2-the-light-dependent-reactions-of-photosynthesis",
    ],
    "Modelde yaprak, stoma ve kloroplast farklı ölçeklerde gösterildi. Tepkime şeması madde ve enerji akışının bir özetidir.",
  ],
  parts: [
    [
      1,
      "Kök",
      "Radix",
      plant,
      "Bitkiyi toprağa bağlar, su ve mineral alımına katılır.",
      "Ana kökten ayrılan yan köklerin yayılışını incele.",
    ],
    [
      2,
      "Gövde",
      "Caulis",
      plant,
      "Yaprakları taşır ve organlar arasında madde iletimini sağlar.",
      "Gövde boyunca iki farklı taşıma yolunu izle.",
    ],
    [
      3,
      "Yaprak",
      "Folium",
      plant,
      "Fotosentez ve gaz alışverişinin yoğun olduğu organdır.",
      "Ana damardan ayrılan yan damarları izle.",
    ],
    [
      4,
      "İnce yan kökler",
      "Radices laterales",
      plant,
      "Kök sisteminin toprakla temas ettiği alanı genişletir.",
      "İnce kökler farklı yönlere uzanır.",
    ],
    [
      5,
      "Ksilem",
      "Xylema",
      plant,
      "Su ve çözünmüş mineralleri kökten sürgüne taşır.",
      "Yaprak damarında maviyle gösterilen odun borularını bul.",
    ],
    [
      6,
      "Floem",
      "Phloema",
      plant,
      "Şekerleri kaynak dokulardan tüketen veya depolayan dokulara taşır.",
      "Burada yapraktan köke taşıma örneği gösteriliyor.",
    ],
    [
      7,
      "Kütikula",
      "Cuticula",
      leaf,
      "Epidermisi örten hidrofobik tabakadır. Su kaybını sınırlar.",
      "Yaprağın üstündeki ince örtüyü bul.",
    ],
    [
      8,
      "Epidermis",
      "Epidermis",
      leaf,
      "Yaprak yüzeyini örten koruyucu dokudur.",
      "Stomalar bu doku içinde yer alır.",
    ],
    [
      9,
      "Palizat parankiması",
      "Mesophyllum palisadicum",
      leaf,
      "Bu yaprakta üst yüzeyin altında yer alan uzun, bol kloroplastlı hücrelerdir.",
      "Hücrelerin sık yerleşimini incele.",
    ],
    [
      10,
      "Sünger parankiması",
      "Mesophyllum spongiosum",
      leaf,
      "Geniş hava boşlukları gazların hareketine olanak verir.",
      "Stomadan gelen karbondioksitin izlediği yolu bul.",
    ],
    [
      11,
      "Bekçi hücreleri",
      "Cellulae stomaticae",
      guard,
      "Turgor değişimiyle stoma açıklığını düzenleyen iki hücredir.",
      "Ortadaki açıklığın nasıl değiştiğini izle.",
    ],
    [
      12,
      "Karbondioksit",
      "CO₂",
      guard,
      "Fotosentezde organik moleküllerin karbon kaynağıdır.",
      "Kırmızı taneciklerin yaprağa girişini izle.",
    ],
    [
      13,
      "Kloroplast",
      "Chloroplastus",
      green,
      "Işık enerjisinin kimyasal enerjiye dönüştürülmesine ve karbonun organik moleküllere katılmasına aracılık eder.",
      "Palizat hücrelerindeki küçük yeşil yapıları bul.",
    ],
    [
      14,
      "Kloroplast zarfı",
      "Involucrum",
      green,
      "Kloroplastı çevreleyen iki zardan oluşur.",
      "Dış kenarı oluşturan iç içe halkalara bak.",
    ],
    [
      15,
      "Stroma",
      "Stroma",
      green,
      "Kloroplastta tilakoitlerin çevresini doldurur. Calvin döngüsü burada gerçekleşir.",
      "Disklerin arasında kalan açık renkli bölgedir.",
    ],
    [
      16,
      "Granum",
      "Granum",
      green,
      "Üst üste dizilmiş tilakoitlerden oluşan yığındır.",
      "Modeli yana çevirip diskleri say.",
    ],
    [
      17,
      "Tilakoit",
      "Thylakoideum",
      green,
      "Zarında ışığa bağlı tepkimelerin gerçekleştiği kesedir.",
      "Granumun en üstündeki tek diski incele.",
    ],
    [
      18,
      "Stroma lameli",
      "Lamella",
      green,
      "Granumlar arasında uzanan tilakoit zarı bölümüdür.",
      "Yığınlar arasındaki yeşil bağlantıları izle.",
    ],
    [
      19,
      "Nişasta tanesi",
      "Amylum",
      green,
      "Üretilen karbonhidratın bir kısmı kloroplastta geçici olarak nişasta biçiminde depolanabilir.",
      "Açık sarı oval tanecikleri bul.",
    ],
    [
      20,
      "Fotosistemler",
      "Photosystemata",
      photo,
      "Tilakoit zarında ışığı soğuran pigment ve protein kompleksleridir.",
      "Yeşil simgeler ışık toplayan kompleksleri temsil eder.",
    ],
    [
      21,
      "Işık",
      "Foton",
      photo,
      "Işığa bağlı tepkimelerin enerji kaynağıdır.",
      "Sarı işaretler tilakoit zarına yönelir.",
    ],
    [
      22,
      "Calvin döngüsü",
      "Stroma",
      photo,
      "ATP ve NADPH kullanarak karbondioksitten organik molekül üretir.",
      "Turuncu halka basamakların döngüsel niteliğini gösterir.",
    ],
    [
      23,
      "ATP ve NADPH",
      "Enerji ve indirgeme gücü",
      photo,
      "Işığa bağlı tepkimelerde oluşur ve Calvin döngüsünde kullanılır.",
      "Soldan sağa ilerleyen mavi işaretleri izle.",
    ],
    [
      24,
      "Üç karbonlu şeker",
      "G3P",
      photo,
      "Döngüden ayrılan G3P farklı organik maddelerin üretiminde kullanılır.",
      "Mor tanecikler net ürünü gösterir.",
    ],
    [
      25,
      "Oksijen",
      "O₂",
      photo,
      "Işığa bağlı tepkimelerde suyun parçalanmasıyla açığa çıkar.",
      "Solda yukarı doğru uzaklaşan tanecikleri bul.",
    ],
  ],
  views: [
    {
      name: "Bitki",
      hash: "bitki",
      labels: [1, 2, 3, 4, 5, 6],
      hint: "Mavi işaretlerle kökten yaprağa suyun, turuncu işaretlerle yapraktan köke şekerin taşınmasını izle.",
      motion: "Madde taşınması",
      draw: whole,
    },
    {
      name: "Yaprak",
      hash: "yaprak",
      labels: [7, 8, 9, 10, 11, 13, 5, 6],
      eye: [0.29, 0.22, 1],
      motion: "Gaz girişi",
      hint: "Yaprağın alt yüzündeki gözenekten giren karbondioksit, hücreler arasındaki hava boşluklarına geçer.",
      draw: cross,
    },
    {
      name: "Stoma",
      hash: "stoma",
      labels: [8, 11, 12, 13],
      eye: [0.04, 0.25, 1],
      motion: "Stoma açıklığı",
      hint: "İki bekçi hücresinin arasındaki açıklık büyüdükçe gaz alışverişi kolaylaşır. Kırmızı tanecikler karbondioksiti gösterir.",
      samples: [0.5],
      draw: stoma,
    },
    {
      name: "Kloroplast",
      hash: "kloroplast",
      labels: [14, 15, 16, 17, 18, 19],
      eye: [0.26, -0.62, 1],
      hint: "Üst üste dizilen diskleri tek tek incele. Yığınların arasındaki bağlantıları ve çevredeki stromayı bul.",
      draw: chloroplast,
    },
    {
      name: "Fotosentez",
      hash: "tepkimeler",
      labels: [17, 20, 21, 22, 23, 24, 25, 12],
      motion: "Enerji ve madde akışı",
      hint: "Solda ışık enerjisiyle ATP ve NADPH üretilir, suyun parçalanmasıyla oksijen çıkar. Sağda Calvin döngüsü CO₂ kullanarak G3P üretir.",
      samples: [0.25, 0.5],
      draw: reactions,
    },
  ],
}
