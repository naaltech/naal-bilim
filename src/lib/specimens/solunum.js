import { line, loop, stream, tau, sin, cos, sheet } from "./biyoloji/forms.js"
import {
  jade,
  green,
  lime,
  gold,
  rust,
  pink,
  blue,
  plum,
  iris,
  cream,
  brown,
  ink,
  cup,
  cycle,
} from "./biyoloji/atlas.js"

function organelle(c) {
  cup(c, 1, 54, 27, 24, 2, rust, null, 0.8)
  c.ball(3, [0, 0, -4], [51, 24, 7], cream)
  const p = (t) => {
    const a = t * tau
    const r = 1 - 0.69 * Math.exp(-((3.6 * sin(8 * a)) ** 2)) * sin(a) ** 2
    return [49 * cos(a), 23 * sin(a) * r, 4]
  }
  c.tube(2, line(240, p), 1.32, rust)
  c.mesh(
    2,
    sheet(240, 8, (u, v) => {
      const [x, y, z] = p(u)
      return [x, y, z - 10 * v]
    }),
    pink,
  )
  loop(48, (t) => {
    const [x, y] = p(t)
    c.tube(
      4,
      [
        [x, y, 4],
        [x - 1, y, 7],
      ],
      0.46,
      brown,
    )
    c.ball(4, [x - 1, y, 7], 1.17, gold)
  })
}
function carbon(c) {
  for (let i = 0; i < 6; i++) c.ball(5, [-47 + 6 * (i % 3), 6 * Math.floor(i / 3) - 3, 0], 3, ink)
  for (const s of [-1, 1]) {
    for (let k = -1; k <= 1; k++) c.ball(6, [-19 + k * 6, 15 * s, 0], 2.9, plum)
    for (const k of [-1, 1]) c.ball(7, [2 + 3 * k, 15 * s, 0], 3, gold)
    stream(
      c,
      8,
      [
        [-10, 15 * s, 0],
        [-6, 22 * s, 0],
        [4, 31 * s, 0],
      ],
      rust,
      2,
      2,
    )
  }
  const at = (t) => [30 + 19 * cos(t * tau), 18 * sin(t * tau), 0]
  c.tube(9, line(60, at), 2, jade)
  cycle(c, 9, at, 3, green, 8)
  for (const s of [-1, 1])
    stream(
      c,
      8,
      [
        [36, 16 * s, 0],
        [44, 23 * s, 0],
        [51, 27 * s, 0],
      ],
      rust,
      2,
      2,
    )
}
function chain(c) {
  c.box(2, [0, 0, 0], [102, 9, 17], pink)
  for (const x of [-40, -19, 2]) {
    for (const i of [-1, 0, 1]) c.ball(10, [x + 4 * i, 0, 0], [4, 14 - i * i * 4, 9], i ? iris : plum)
    stream(
      c,
      11,
      [
        [x, -25, 10],
        [x, 0, 11],
        [x, 25, 9],
      ],
      blue,
      1.8,
      3,
    )
  }
  stream(
    c,
    13,
    [
      [-50, -22, 11],
      [-39, -2, 12],
      [-18, 4, 12],
      [3, -5, 12],
      [12, -18, 11],
    ],
    gold,
    2.2,
    6,
  )
  for (const x of [12, 18]) c.ball(12, [x, -21, 3], 3.8, rust)
  c.tube(
    4,
    [
      [36, 9, 0],
      [36, -17, 0],
    ],
    [9, 4],
    jade,
  )
  loop(6, (u) => c.ball(4, [36 + 6 * cos(tau * u), -18, 6 * sin(tau * u)], [5, 7, 5], lime))
  stream(
    c,
    11,
    [
      [21, 26, 7],
      [36, 14, 7],
      [36, -10, 9],
      [47, -25, 8],
    ],
    blue,
    2,
    5,
  )
}
function fermentation(c) {
  for (const s of [-1, 1]) {
    for (let j = -1; j <= 1; j++) {
      c.ball(6, [-35 + j * 7, 15 * s, 0], 3.5, plum)
      if (s > 0 || j < 1) c.ball(s > 0 ? 14 : 15, [32 + j * 7, 15 * s, 0], 3.5, s > 0 ? jade : gold)
    }
    stream(
      c,
      16,
      [
        [23, 10 * s, 1],
        [0, 4 * s, 0],
        [-23, 10 * s, 1],
      ],
      blue,
      2.5,
      4,
    )
    stream(
      c,
      s > 0 ? 14 : 15,
      [
        [-25, 15 * s, 0],
        [0, 21 * s, 0],
        [22, 15 * s, 0],
      ],
      s > 0 ? jade : gold,
      2,
      4,
    )
  }
  stream(
    c,
    8,
    [
      [0, -21, 0],
      [7, -28, 0],
      [21, -34, 0],
    ],
    rust,
    2.7,
    2,
  )
}

function fuels(c) {
  const start = [
    [-40, 27, 0],
    [0, 27, 0],
    [40, 27, 0],
  ]
  for (let i = 0; i < 6; i++) c.ball(5, [-46 + (i % 3) * 6, 24 + 6 * Math.floor(i / 3), 0], 3, ink)
  for (let i = -1; i <= 1; i++) {
    c.ball(17, [6 * i, 31, 0], 3, gold)
    c.tube(
      18,
      line(9, (t) => [6 * i + sin(t * 21), 28 - 10 * t, 0]),
      1.5,
      rust,
    )
  }
  c.tube(
    19,
    line(22, (t) => [28 + t * 24, 27 + 3 * sin(9 * t), 0]),
    1.2,
    plum,
  )
  loop(8, (t) => c.ball(19, [28 + t * 24, 27 + 3 * sin(9 * t), 0], 2.8, iris))
  const py = [-34, -5, 0],
    acetyl = [0, -12, 0]
  for (let j = -1; j <= 1; j++) c.ball(6, [py[0] + 6 * j, -5, 0], 3, plum)
  for (const x of [-3, 3]) c.ball(7, [x, -12, 0], 3, gold)
  const at = (t) => [33 + 13 * cos(t * tau), -15 + 13 * sin(t * tau), 0]
  c.tube(9, line(50, at), 2.1, jade)
  cycle(c, 9, at, 2.8, green, 5)
  for (const [from, to, color] of [
    [start[0], py, ink],
    [[0, 31, 3], [-37, 11, 0], gold],
    [[0, 18, 0], acetyl, rust],
    [start[2], acetyl, iris],
    [start[2], at(0.25), iris],
    [py, acetyl, plum],
    [acetyl, at(0.5), gold],
  ]) {
    c.tube(0, [from, to], 0.32, color)
    stream(c, 0, [from, to], color, 1.42, 4)
  }
}

export default {
  sources: ["Biyotik 2026 · 10. sınıf · BİKAF 4", "Biyotik 2026 · 9. sınıf · BİKAF 5"],
  parts: [
    [
      1,
      "Dış zar",
      "Organel sınırı",
      "Mitokondri",
      "Mitokondriyi sitozolden ayırır.",
      "İç zarla arasındaki boşluğu bul.",
    ],
    [
      2,
      "Krista",
      "İç zar kıvrımı",
      "Mitokondri",
      "Elektron taşıma sistemi ve ATP sentaz için yüzey alanı sağlar.",
      "İçeri uzanan kıvrımları izle.",
    ],
    [
      3,
      "Matriks",
      "İç sıvı",
      "Mitokondri",
      "Pirüvatın asetil CoA’ya dönüşümü ve Krebs döngüsünün büyük bölümü burada gerçekleşir.",
      "Kıvrımların arasındaki alanı incele.",
    ],
    [
      4,
      "ATP sentaz",
      "Kemiozmoz",
      "Mitokondri",
      "Protonların matrikse dönüşünden yararlanarak ATP sentezler.",
      "İç zardaki küçük başçıkları bul.",
    ],
    [
      5,
      "Glikoz",
      "6 karbon",
      "Karbon iskeleti",
      "Glikoliz sitozolde başlar. Bir glikozdan net iki ATP kazanılır.",
      "Koyu küreler karbon sayılarını gösterir.",
    ],
    [
      6,
      "Pirüvat",
      "3 karbon",
      "Karbon iskeleti",
      "Bir glikozdan iki pirüvat oluşur.",
      "Oksijenli solunumda mitokondriye geçişini izle.",
    ],
    [
      7,
      "Asetil CoA",
      "2 karbonlu asetil",
      "Karbon iskeleti",
      "Pirüvattan bir karbon ayrıldıktan sonra kalan iki karbonlu grup koenzim A’ya bağlanır.",
      "Asetil grubu döngüye girer.",
    ],
    [
      8,
      "Karbondioksit",
      "CO₂",
      "Karbon iskeleti",
      "Pirüvatın oksitlenmesi ve Krebs döngüsü sırasında çıkar.",
      "Fermantasyon yollarındaki farkı incele.",
    ],
    [
      9,
      "Krebs döngüsü",
      "Sitrik asit döngüsü",
      "Karbon iskeleti",
      "Asetil grubu dört karbonlu alıcıyla birleşir. Bir turda iki CO₂ açığa çıkar.",
      "Dört karbonlu alıcı tur sonunda yenilenir.",
    ],
    [
      10,
      "Elektron taşıyıcıları",
      "ETS",
      "Elektron aktarımı",
      "Elektron aktarımı sırasında açığa çıkan enerji protonların pompalanmasında kullanılır.",
      "İç zardaki kompleksleri bul.",
    ],
    [
      11,
      "Proton",
      "H⁺",
      "Elektron aktarımı",
      "Zarlar arası boşlukta birikerek elektrokimyasal fark oluşturur.",
      "ATP sentazdaki geçiş yönü tersine döner.",
    ],
    [
      12,
      "Oksijen",
      "Son elektron alıcısı",
      "Elektron aktarımı",
      "Elektron ve proton alarak su oluşumuna katılır.",
      "Oksijen glikolizde doğrudan kullanılmaz.",
    ],
    [
      13,
      "Elektron",
      "e⁻",
      "Elektron aktarımı",
      "NADH ve FADH₂ elektronlarını sisteme aktarır.",
      "Turuncu tanecikleri takip et.",
    ],
    [
      14,
      "Laktat",
      "Laktik asit fermantasyonu",
      "Fermantasyon",
      "Pirüvat indirgenirken NAD⁺ yenilenir.",
      "Bu dönüşümde karbondioksit çıkmaz.",
    ],
    [
      15,
      "Etanol",
      "Etil alkol fermantasyonu",
      "Fermantasyon",
      "Pirüvattan CO₂ ayrıldıktan sonra oluşan asetaldehit etanole indirgenir.",
      "Mayalarda görülebilir.",
    ],
    [
      16,
      "NAD⁺",
      "Elektron alıcısı",
      "Fermantasyon",
      "Fermantasyonda yeniden üretilerek glikolizin sürmesini sağlar.",
      "ATP kazancı glikoliz aşamasındadır.",
    ],
    [
      17,
      "Gliserol",
      "Yağın alkol kısmı",
      "Besinlerin katılımı",
      "Gliserol bazı ara dönüşümlerle glikolize katılabilir.",
      "Sarı yolun glikozun izlediği yola katıldığı yeri bul.",
    ],
    [
      18,
      "Yağ asitleri",
      "Beta oksidasyon",
      "Besinlerin katılımı",
      "Çift sayıda karbonlu yağ asitleri iki karbonlu asetil birimlerine parçalanabilir.",
      "Turuncu yolu asetil CoA’ya kadar izle.",
    ],
    [
      19,
      "Amino asitler",
      "Proteinlerin yapı taşları",
      "Besinlerin katılımı",
      "Amino grubu uzaklaştırılınca kalan karbon iskeleti farklı basamaklardan solunuma katılabilir.",
      "Mor yollar iki olası giriş noktasını gösterir.",
    ],
  ],
  views: [
    {
      name: "Mitokondri",
      hash: "mitokondri",
      labels: [1, 2, 3, 4],
      hint: "Dış zarı ve iç zarın oluşturduğu kristaları ayırt et. ATP sentazların yerini bul.",
      eye: [0.18, 0.36, 1],
      draw: organelle,
    },
    {
      name: "Glikoliz ve Krebs",
      hash: "krebs",
      labels: [5, 6, 7, 8, 9],
      hint: "Soldan sağa karbon sayılarını karşılaştır. Kırmızı küreler karbondioksit çıkışını gösterir.",
      motion: "Karbon akışı",
      samples: [0.5, 1],
      draw: carbon,
    },
    {
      name: "ETS",
      hash: "ets",
      labels: [2, 10, 11, 4, 12, 13],
      hint: "Matriks altta. Protonların pompalanmasını ve ATP sentaz üzerinden dönüşünü izle.",
      motion: "Elektron ve proton akışı",
      eye: [0.2, 0.2, 1],
      samples: [0.5, 1],
      draw: chain,
    },
    {
      name: "Fermantasyon",
      hash: "fermantasyon",
      labels: [6, 14, 15, 16, 8],
      hint: "Üstte laktat, altta etanol oluşur. Her iki yolda da NAD⁺ yenilenir.",
      motion: "Fermantasyon yolları",
      samples: [0.5, 1],
      draw: fermentation,
    },
    {
      name: "Besinler",
      hash: "besin",
      labels: [5, 17, 18, 19, 6, 7, 9],
      hint: "Karbohidrat, yağ ve proteinlerin parçalanma ürünlerinin solunuma nereden katıldığını izle.",
      draw: fuels,
      motion: "Besinlerin katılımı",
    },
  ],
}
