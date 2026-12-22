import { line, loop, sheet, beads, stream, sin, cos, tau, PI, sqrt } from "./biyoloji/forms.js"

const membrane = 0x409b9c,
  cytoplasm = 0xf7dfba,
  iris = 0x897db7,
  violet = 0x635082,
  rust = 0xc16345,
  gold = 0xf6b855
const loc = "Hücre ve zar",
  core = "Çekirdek",
  factory = "Salgı yolu",
  energy = "Mitokondri"
function outline(t) {
  const a = tau * t,
    r = 1 + 0.037 * sin(3 * a) + 0.027 * cos(5 * a)
  return [62 * cos(a) * r, 49 * sin(a) * r]
}
function nucleus(c, x, y, s) {
  const g = c.group()
  g.position.set(x, y, 2)
  g.scale.setScalar(s)
  c.ball(4, [0, 0, 0], [21, 19, 14], iris, null, g)
  c.ball(5, [0, 0, 11], [17, 15, 4], 0xbaa8d3, null, g)
  loop(5, (_, j) => {
    c.tube(
      5,
      line(36, (u) => {
        const a = u * tau * 0.92 + j * 2.3,
          r = 5 + 1.85 * j + 1.5 * sin(3 * a + j) + 0.65 * cos(11 * a)
        return [r * cos(a), 0.88 * r * sin(a), 14.9 - 0.008 * r * r + 0.38 * sin(7 * a + j)]
      }),
      0.44,
      j % 2 ? violet : 0x896895,
      g,
    )
  })
  c.ball(6, [2, 2, 15], [5.7, 5.1, 4.3], 0x854b83, null, g)
  loop(14, (u) => {
    const p = [18.2 * cos(tau * u), 16.5 * sin(tau * u), 8.8]
    c.ring(7, p, 1.19, 0.38, 0xdac7d5, null, g)
    c.ball(7, p, [0.94, 0.94, 0.36], violet, null, g)
  })
}
function mitochondrion(c, x, y, s, a, detail = false) {
  const g = c.group()
  g.position.set(x, y, detail ? 0 : 5)
  g.rotation.z = a
  g.scale.setScalar(s)
  const p = (t, r, z) => [20 * r * cos(tau * t), 9.4 * r * sin(tau * t) + 2 * cos(tau * t) ** 2, z]
  c.mesh(
    12,
    sheet(84, 26, (u, v) => p(u, sin(PI * v), -7.9 * cos(PI * v))),
    rust,
    g,
  )
  c.mesh(
    13,
    sheet(84, 18, (u, v) => p(u, 0.91 * sin(PI * v), 4.9 + 5.9 * cos(PI * v))),
    0xf2b76e,
    g,
  )
  c.tube(
    14,
    line(80, (t) => p(t, 0.835, 7.7)),
    0.55,
    0xb0452a,
    g,
  )
  for (let j = -3; j <= 3; j++) {
    const a = j * 4.2,
      b = j % 2 ? 1 : -1,
      top = 7.7 * sqrt(1 - (a / 17) ** 2)
    const fold = line(32, (t) => [
      a - 0.95 * cos(t * PI) + 0.48 * sin(2 * PI * t),
      b * (top - (top + 3.4) * sin(t * PI)) + 0.007 * a * a,
      11.5 - 0.008 * a * a + 0.3 * sin(PI * t),
    ])
    c.tube(14, fold, 0.55, 0xbd5936, g)
    c.mesh(
      14,
      sheet(32, 6, (u, v) => {
        const [x, y, z] = fold[Math.round(u * 32)]
        return [x, y, z - 2.8 * v]
      }),
      0xe18041,
      g,
    )
    if (detail)
      for (let k = 0; k < 4; k++) {
        const [px, py, pz] = fold[5 + 2 * k]
        c.tube(
          15,
          [
            [px, py, pz],
            [px - 0.45, py, pz + 1.2],
          ],
          0.105,
          0x824f37,
          g,
        )
        c.ball(15, [px - 0.45, py, pz + 1.3], 0.33, 0xffdc66, null, g)
      }
  }
}
function factoryGroup(c, whole) {
  const g = c.group()
  if (whole) {
    g.position.set(4, -4, 4)
    g.scale.setScalar(0.57)
  }
  const dots = []
  for (let i = 0; i < 5; i++) {
    const p = (u, v) => [
      -12 + 5.6 * i + 6 * cos((u - 0.5) * PI) + 2 * sin(12 * u + i) + v * 2,
      -29 + 53 * u,
      3 + v * 8 + 2 * sin(u * 9 + i * 0.57),
    ]
    c.mesh(8, sheet(54, 9, p), 0x5a97b4, g)
    c.tube(
      8,
      line(48, (t) => p(t, 1)),
      1.65,
      0x74b4cc,
      g,
    )
    loop(16, (u, j) => {
      const [x, y, z] = p(u + 0.02, 1)
      dots.push([x + 0.52 * sin(j * 2), y, z + 1.57, 0.72])
    })
  }
  beads(c, 9, violet, dots, g)
  for (let j = 0; j < 6; j++) {
    const row = line(36, (t) => [
      35 + j * 3.6 + 9 * sin(PI * t) + 0.8 * cos(11 * t + j),
      -18 + 36 * t + 2 * sin(j + t),
      8 + 1.8 * cos(7 * t),
    ])
    c.tube(
      10,
      row,
      row.map((_, k) => 1.45 + 1.52 * Math.abs(cos((k * PI) / 36)) ** 10),
      j % 2 ? 0xe09854 : 0xefba6b,
      g,
    )
    for (const d of [-1, 1])
      c.ball(11, [39 + 3.6 * j, d * (23 + (j % 3) * 2.2), 8], 1 + (j % 3) * 0.6, 0xd68547, null, g)
  }
  if (!whole) {
    nucleus(c, -45, 0, 1.18)
    stream(
      c,
      11,
      [
        [17, -1, 13],
        [24, 1, 15],
        [36, 1, 14],
        [43, 2, 11],
      ],
      gold,
      2.5,
      2,
    )
    stream(
      c,
      11,
      [
        [57, 16, 11],
        [63, 20, 12],
        [70, 28, 12],
        [73, 36, 10],
      ],
      rust,
      2.6,
      2,
    )
    c.tube(
      1,
      [
        [47, 39, 7],
        [64, 39, 7],
        [76, 35, 7],
        [79, 19, 7],
      ],
      1.5,
      membrane,
    )
  }
}
function cell(c) {
  c.mesh(
    2,
    sheet(110, 32, (u, v) => {
      const [x, y] = outline(u),
        r = sin((v * PI) / 2)
      return [x * r, y * r, -32 * cos((v * PI) / 2)]
    }),
    cytoplasm,
  )
  c.mesh(
    2,
    sheet(110, 18, (u, v) => {
      const [x, y] = outline(u)
      return [x * v, y * v, 1.5 * (1 - v * v)]
    }),
    0xffeac8,
  )
  for (let k = 0; k < 2; k++)
    c.tube(
      1,
      line(110, (t) =>
        outline(t)
          .map((v) => v * (1 - 0.034 * k))
          .concat([0]),
      ),
      1,
      membrane,
    )
  nucleus(c, -16, 5, 0.9)
  factoryGroup(c, true)
  for (const p of [
    [-34, -22, 0.57, -0.6],
    [19, 29, 0.61, 0.32],
    [47, -2, 0.58, 1.3],
    [-40, 17, 0.48, 1.1],
    [12, -32, 0.5, -0.4],
  ])
    mitochondrion(c, ...p)
  loop(5, (_, i) =>
    c.tube(
      16,
      line(38, (u) => [-29 + 27 * u, 25 + i * 2.5 + 1.7 * sin(16 * u + i), 5 + 2 * cos(13 * u)]),
      0.87,
      0x87bdb4,
    ),
  )
  for (const [x, y, r] of [
    [-37, -8, 4],
    [-7, -25, 3.4],
    [25, -23, 3],
    [-5, 18, 2.6],
    [37, 16, 3.8],
  ]) {
    c.ball(17, [x, y, 4], r, 0xa1ae5b)
    loop(6, (u) =>
      c.ball(
        17,
        [x + 0.62 * r * cos(tau * u), y + 0.62 * r * sin(tau * u), 4 + 0.76 * r],
        r * 0.12,
        0x677c44,
      ),
    )
  }
  for (const [x, y, a] of [
    [-45, 1, 0.3],
    [-50, -5, 1.87],
  ]) {
    const g = c.group()
    g.position.set(x, y, 6)
    g.rotation.z = a
    loop(9, (u) =>
      c.tube(
        18,
        [
          [1.8 * cos(tau * u), -4, 1.8 * sin(tau * u)],
          [1.8 * cos(tau * u), 4, 1.8 * sin(tau * u)],
        ],
        0.55,
        gold,
        g,
      ),
    )
  }
  const dots = loop(134, (t, i) => {
    const [x, y] = outline(t),
      q = 0.71 + 0.23 * sin(i * 112.41) ** 2
    return [q * x, q * y, 2, 0.43 + 0.16 * cos(i)]
  })
  beads(c, 9, 0x986775, dots)
  c.pin(2, [2, 40, 1])
  c.pin(1, [-40, 33, 0])
}
function bilayer(c) {
  const heads = [],
    tails = []
  for (const d of [-1, 1])
    for (let j = 0; j < 7; j++)
      for (let i = -10; i <= 10; i++) {
        const x = 5 * i + 1.25 * (j % 2),
          z = 5 * j - 15,
          y = 2.3 * sin(i * 0.47) + 1.4 * cos(j * 0.84)
        if (Math.hypot(x + 10, z) < 9) continue
        heads.push([x, y + 12 * d, z, 2.43])
        for (const s of [-1, 1]) tails.push([x + s * 1.03, y + 5.8 * d, z, 0.86, 5.4, 0.86, s * 0.09])
      }
  beads(c, 3, 0x57aaa8, heads, null, 18)
  beads(c, 3, 0xe3a350, tails)
  loop(7, (u) => {
    const a = u * tau
    c.tube(
      19,
      line(12, (t) => [
        -10 + (7.5 + 1.5 * cos(t * tau)) * cos(a),
        -19 + 33 * t,
        (7.5 + 1.5 * cos(t * tau)) * sin(a),
      ]),
      3.6,
      0x8876b5,
    )
  })
  stream(
    c,
    20,
    [
      [-12, 31, 0],
      [-10, 17, 0],
      [-10, -3, 0],
      [-10, -27, 0],
      [-4, -35, 0],
    ],
    0x236ca7,
    2.1,
    6,
  )
}
export default {
  sources: [
    ["OpenStax · Ökaryot hücre", "https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells"],
    [
      "OpenStax · Hücre içi zar sistemi",
      "https://openstax.org/books/biology-2e/pages/4-4-the-endomembrane-system-and-proteins",
    ],
  ],
  parts: [
    [
      1,
      "Hücre zarı",
      "Membrana cellularis",
      loc,
      "Hücrenin dış ortamla madde alışverişini düzenler.",
      "Kesitin çevresindeki ince çifti zar görünümünde büyüt.",
    ],
    [
      2,
      "Sitoplazma",
      "Cytoplasma",
      loc,
      "Çekirdek ile hücre zarı arasında kalan bölgedir. Sitozol ve içindeki yapıları kapsar.",
      "Açık renkli kesitte organellerin yerleşimine bak.",
    ],
    [
      3,
      "Fosfolipit",
      "Phospholipidum",
      loc,
      "Suya dönük başlar ve sudan kaçınan kuyruklar çift katman oluşturur.",
      "İki sıranın kuyrukları ortada karşılaşır.",
    ],
    [
      4,
      "Çekirdek zarfı",
      "Involucrum nucleare",
      core,
      "Çekirdeği çevreleyen iki zardan oluşur.",
      "Üzerindeki küçük halka biçimli porları bul.",
    ],
    [
      5,
      "Kromatin",
      "Chromatinum",
      core,
      "DNA ve ona bağlı proteinlerden meydana gelir.",
      "Çekirdekçik çevresindeki iplikleri incele.",
    ],
    [
      6,
      "Çekirdekçik",
      "Nucleolus",
      core,
      "Ribozomal RNA işlenir ve ribozom alt birimleri burada bir araya gelir.",
      "Çekirdek içinde zarsız bir bölgedir.",
    ],
    [
      7,
      "Çekirdek poru",
      "Porus nuclearis",
      core,
      "Çekirdekle sitoplazma arasındaki geçişleri denetleyen protein kompleksidir.",
      "mRNA sitoplazmaya bu açıklıklardan çıkar.",
    ],
    [
      8,
      "Granüllü ER",
      "Reticulum endoplasmicum granulosum",
      factory,
      "Yüzeyindeki ribozomlar salgılanacak veya zara yerleşecek birçok proteini üretir.",
      "Mavi kıvrımlar üzerindeki koyu tanecikleri bul.",
    ],
    [
      9,
      "Ribozom",
      "Ribosoma",
      factory,
      "mRNA üzerindeki bilgiye göre amino asitleri birleştirir.",
      "Hem serbest hem de granüllü ER yüzeyinde bulunabilir.",
    ],
    [
      10,
      "Golgi aygıtı",
      "Apparatus golgiensis",
      factory,
      "Proteinleri ve lipitleri işler, ayırır ve hedeflerine gönderir.",
      "Turuncu yassı keselerin iki yüzünü karşılaştır.",
    ],
    [
      11,
      "Taşıma keseciği",
      "Vesicula",
      factory,
      "Zarla çevrili yükü hücrenin farklı bölümleri arasında taşır.",
      "Salgı yolunda ER ile Golgi arasındaki hareketi izle.",
    ],
    [
      12,
      "Dış zar",
      "Membrana externa",
      energy,
      "Mitokondrinin dış sınırıdır.",
      "İç zarın kıvrımlarını dıştaki düzgün sınırla karşılaştır.",
    ],
    [
      13,
      "Matriks",
      "Matrix mitochondrialis",
      energy,
      "İç zarın kuşattığı sıvı kısımdır. Sitrik asit döngüsünün pek çok tepkimesi burada gerçekleşir.",
      "Kıvrımlar arasında kalan alanı incele.",
    ],
    [
      14,
      "Krista",
      "Crista mitochondrialis",
      energy,
      "Mitokondrinin iç zarında yüzey alanını artıran kıvrımdır.",
      "Kıvrım yüzeylerinde ATP sentaz bulunur.",
    ],
    [
      15,
      "ATP sentaz",
      "ATP synthase",
      energy,
      "Proton akışının sağladığı enerjiyle ATP sentezler.",
      "Baş kısımları matrikse doğru uzanır.",
    ],
    [
      16,
      "Düz ER",
      "Reticulum endoplasmicum non granulosum",
      factory,
      "Lipit sentezine ve bazı maddelerin dönüşümüne katılır.",
      "Granüllü ER ile yüzeyini karşılaştır.",
    ],
    [
      17,
      "Lizozom",
      "Lysosoma",
      loc,
      "Asidik ortamında büyük molekülleri parçalayan enzimler taşır.",
      "Yeşil keseciklerin içindeki tanecikler enzimleri temsil eder.",
    ],
    [
      18,
      "Sentriyoller",
      "Centriola",
      loc,
      "Hayvan hücrelerinde sentrozomda genellikle bir çift halinde bulunan mikrotübül yapılarıdır.",
      "Birbirine yaklaşık dik iki silindiri bul.",
    ],
    [
      19,
      "Kanal proteini",
      "Canalis ionicus",
      loc,
      "Zar içinde belirli iyonların geçebileceği bir yol oluşturur.",
      "İyonlar açık kanaldan elektrokimyasal eğimleri yönünde geçer.",
    ],
    [
      20,
      "İyon",
      "Ion",
      loc,
      "Elektrik yükü taşıyan taneciktir.",
      "Mavi tanecikler temsili bir iyon akışını gösterir.",
    ],
  ],
  views: [
    {
      name: "Hücre",
      hash: "hucre",
      hint: "Bir insan hücresinin kesitinde çekirdeği, çevresindeki zar sistemini ve mitokondrileri bul.",
      labels: [1, 2, 6, 8, 10, 14, 16, 17, 18],
      eye: [0.06, 0.19, 1],
      draw: cell,
    },
    {
      name: "Zar",
      hash: "zar",
      hint: "Turkuaz başlar suya dönük. Mavi iyonların mor kanaldan geçişini izle.",
      labels: [3, 19, 20],
      eye: [0.24, 0.45, 1],
      motion: "Kolaylaştırılmış difüzyon",
      seconds: 6,
      draw: bilayer,
    },
    {
      name: "Çekirdek",
      hash: "cekirdek",
      hint: "Porlarla çevrili kesitte kromatin ipliklerini ve çekirdekçiği incele.",
      labels: [4, 5, 6, 7],
      eye: [0.25, 0.11, 1],
      draw(c) {
        nucleus(c, 0, 0, 2.35)
      },
    },
    {
      name: "Salgı yolu",
      hash: "salgi",
      hint: "Ribozomlu zar sisteminden Golgi’ye, oradan hücre zarına uzanan iki taşıma basamağını izle.",
      labels: [4, 8, 9, 10, 11, 1],
      motion: "Keseciklerin taşınması",
      draw: (c) => factoryGroup(c, false),
    },
    {
      name: "Mitokondri",
      hash: "mitokondri",
      hint: "İç zarın kıvrımlarına yaklaş. Sarı başlı ATP sentazlar matrikse bakar.",
      labels: [12, 13, 14, 15],
      eye: [0.08, 0.21, 1],
      draw(c) {
        mitochondrion(c, 0, 0, 3, 0.2, true)
        // Kutu ortası bir kristaya düşüyor. Matriks işareti iki krista arasındaki boşlukta.
        c.pin(13, [-16.7, -12.6, 30.9])
      },
    },
  ],
}
