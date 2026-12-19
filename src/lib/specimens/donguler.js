import { line, loop, stream, sin } from "./biyoloji/forms.js"
import { jade, green, gold, rust, pink, blue, aqua, iris, cream, ink, petal } from "./biyoloji/atlas.js"

import { valley, grove, height, cloud } from "./biyoloji/land.js"
function water(c) {
  valley(c, 18, 1)
  grove(c, 7, 9)
  cloud(c, 2, -27, 36, -12)
  for (let j = -1; j <= 1; j++) {
    const x = -26 + j * 7
    stream(
      c,
      3,
      [
        [x, 34, -11],
        [x, height(x, -11), -11],
      ],
      blue,
      0.88,
      5,
      j * 0.04 + 0.1,
    )
    stream(
      c,
      4,
      [
        [35 + j * 6, -3, 0],
        [37 + j * 5, 20, -5],
        [15, 32, -12],
        [-19, 37, -12],
      ],
      aqua,
      1.2,
      7,
    )
  }
  const path = line(36, (t) => {
    const x = -32 + 58 * t,
      z = 6 * sin(12 * t)
    return [x, height(x, z) + 0.6 - Math.max(0, (x - 12) * 0.3), z]
  })
  c.tube(6, path, 1.45, blue)
  stream(
    c,
    6,
    path.map(([x, y, z]) => [x, y + 1.5, z]),
    aqua,
    1,
    7,
  )
  const ground = [
    [-39, 1, 31],
    [-36, -10, 31],
    [-10, -13, 31],
    [21, -13, 31],
    [40, -7, 31],
  ]
  c.tube(5, ground, 1.8, blue)
  stream(c, 5, ground, aqua, 1.5, 8)
}
function carbon(c) {
  valley(c, 18, 1)
  grove(c, 7, 10)
  c.ball(8, [0, 36, 0], 4, ink)
  for (const s of [-1, 1]) c.ball(8, [s * 7, 36, 0], 3.5, rust)
  stream(
    c,
    9,
    [
      [-5, 33, 0],
      [-22, 30, 6],
      [-33, 18, 7],
    ],
    green,
    1.9,
    5,
  )
  for (const x of [-22, 5]) {
    const y = height(x, 18)
    c.tube(
      11,
      [
        [x, y, 18],
        [x, y + 6, 18],
      ],
      1,
      cream,
    )
    c.ball(11, [x, y + 6, 18], [4, 2.6, 4], pink)
    stream(
      c,
      10,
      [
        [x, y + 6, 18],
        [x + 9, 24, 12],
        [4, 34, 0],
      ],
      rust,
      1.7,
      5,
    )
  }
  stream(
    c,
    10,
    [
      [-43, 22, 0],
      [-24, 40, 0],
      [-6, 37, 0],
    ],
    rust,
    1.55,
    5,
  )
}
function nitrogen(c) {
  c.box(18, [0, -17, -6], [98, 34, 30], 0xc48b63)
  const root = [
    [-23, 0, 10],
    [-26, -11, 11],
    [-21, -29, 11],
  ]
  c.tube(13, root, [2.6, 1.3, 0.25], cream)
  for (const s of [-1, 1])
    loop(6, (t) => {
      const y = -17 * t - 4,
        x = -25 + s * 12
      c.tube(
        13,
        [
          [-25, y, 11],
          [x, y - 6, 12],
        ],
        [1, 0.13],
        cream,
      )
      c.ball(13, [x - s * 4, y - 4, 12], 1.7, pink)
    })
  for (const s of [-1, 1]) c.ball(12, [s * 3, 34, 0], 3.6, blue)
  c.tube(
    7,
    [
      [-23, 0, 10],
      [-23, 30, 10],
    ],
    1.4,
    jade,
  )
  for (const s of [-1, 1]) for (let j = 0; j < 3; j++) petal(c, 7, [-23, 3 + j * 8, 10], s, 14, 5, green)
  stream(
    c,
    13,
    [
      [-3, 34, 0],
      [-43, 24, 9],
      [-37, -12, 12],
    ],
    pink,
    1.27,
    7,
  )
  for (const [i, x] of [-6, 10, 26].entries()) {
    c.ball(14 + i, [x, -19, 13], 4.8, [gold, iris, jade][i])
    stream(
      c,
      14 + i,
      [
        [x - 13, -19, 15],
        [x, -19, 15],
      ],
      cream,
      1,
      3,
    )
  }
  stream(
    c,
    16,
    [
      [26, -17, 15],
      [14, -8, 15],
      [-13, -12, 15],
    ],
    green,
    1.2,
    5,
  )
  stream(
    c,
    17,
    [
      [26, -17, 15],
      [39, 15, 10],
      [4, 34, 0],
    ],
    blue,
    1.52,
    9,
  )
}
export default {
  sources: ["Biyotik 2026 · 10. sınıf · BİKAF 6 ve 2"],
  parts: [
    [
      1,
      "Su kütlesi",
      "Yüzey suları",
      "Su döngüsü",
      "Su buharlaşmayla atmosfere geçer.",
      "Yükselen tanecikleri izle.",
    ],
    [
      2,
      "Bulut",
      "Yoğuşma",
      "Su döngüsü",
      "Soğuyan havadaki su buharından küçük damlacıklar oluşabilir.",
      "Dağın üstündeki bulutu bul.",
    ],
    [
      3,
      "Yağış",
      "Atmosferden karaya",
      "Su döngüsü",
      "Su, yağmur veya kar gibi biçimlerde yeryüzüne döner.",
      "Mavi tanecikleri toprağa kadar takip et.",
    ],
    [
      4,
      "Buharlaşma",
      "Sıvıdan gaza",
      "Su döngüsü",
      "Güneş enerjisi su döngüsünün sürmesine katkı sağlar.",
      "Gölden yükselen açık renkli tanecikleri bul.",
    ],
    [
      5,
      "Yer altı suyu",
      "Sızma",
      "Su döngüsü",
      "Toprağa sızan su geçirgen tabakalarda hareket eder.",
      "Kesit yüzeyindeki mavi yolu takip et.",
    ],
    [
      6,
      "Yüzey akışı",
      "Akarsu",
      "Su döngüsü",
      "Suyun bir bölümü eğim boyunca göle ulaşır.",
      "Kıvrımlı yatağı kaynaktan göle izle.",
    ],
    [
      7,
      "Ağaçlar",
      "Üreticiler",
      "Karbon döngüsü",
      "Karbondioksiti fotosentezde kullanır ve solunumla ortama geri verir.",
      "Ağaçlar su döngüsüne terlemeyle de katılır.",
    ],
    [
      8,
      "Atmosferde CO₂",
      "Karbon havuzu",
      "Karbon döngüsü",
      "Atmosfer canlılarla sürekli karbon alışverişi yapar.",
      "Siyah ve kırmızı atomlarla gösterilen molekülü bul.",
    ],
    [
      9,
      "Fotosentez",
      "Karbon girişi",
      "Karbon döngüsü",
      "Karbon, üreticilerin organik maddelerine katılır.",
      "Yeşil akışı takip et.",
    ],
    [
      10,
      "Solunum",
      "Karbon çıkışı",
      "Karbon döngüsü",
      "Organik moleküllerin oksitlenmesiyle CO₂ oluşabilir.",
      "Turuncu akış atmosfere döner.",
    ],
    [
      11,
      "Ayrıştırıcılar",
      "Mineralleşme",
      "Karbon döngüsü",
      "Ölü organizma ve atıkların parçalanmasına katılır.",
      "Topraktaki mantarları bul.",
    ],
    [
      12,
      "Atmosferik azot",
      "N₂",
      "Azot döngüsü",
      "Çoğu canlı bu gazı doğrudan kullanamaz.",
      "İki mavi atomdan oluşan molekülü bul.",
    ],
    [
      13,
      "Kök nodülü",
      "Azot bağlama",
      "Azot döngüsü",
      "Baklagillerin köklerinde yaşayan bazı bakteriler azot gazını amonyağa dönüştürür.",
      "Kök üzerindeki yuvarlak oluşumları incele.",
    ],
    [
      14,
      "Amonyum",
      "NH₄⁺",
      "Azot döngüsü",
      "Organik azotun ayrışmasıyla da oluşabilir.",
      "Nitrifikasyonun başlangıç maddesidir.",
    ],
    [
      15,
      "Nitrit",
      "NO₂⁻",
      "Azot döngüsü",
      "Amonyağın oksitlenmesinde oluşan ara üründür.",
      "İki bakteri grubu arasındaki geçişi izle.",
    ],
    [
      16,
      "Nitrat",
      "NO₃⁻",
      "Azot döngüsü",
      "Bitkilerin kökleriyle alabildiği azotlu iyonlardandır.",
      "Köke ve atmosfere yönelen farklı yolları karşılaştır.",
    ],
    [
      17,
      "Denitrifikasyon",
      "Atmosfere dönüş",
      "Azot döngüsü",
      "Bazı mikroorganizmalar oksijeni sınırlı ortamlarda nitratı azot gazına kadar indirgeyebilir.",
      "Topraktan atmosfere dönen yolu izle.",
    ],
    [
      18,
      "Toprak",
      "Mineral havuzu",
      "Azot döngüsü",
      "Su ve mineralleri tutar.",
      "Katmanlardaki geçişleri izle.",
    ],
  ],
  views: [
    {
      name: "Su",
      hash: "su",
      labels: [1, 2, 3, 4, 5, 6, 7],
      hint: "Gölde buharlaşan suyu buluta, oradan yüzey ve yer altı sularına kadar takip et.",
      motion: "Suyun hareketi",
      eye: [0.16, 0.48, 1],
      samples: [0.5, 1],
      draw: water,
    },
    {
      name: "Karbon",
      hash: "karbon",
      labels: [7, 8, 9, 10, 11],
      hint: "Fotosentez ve solunumla karbonun atmosferle canlılar arasındaki hareketini izle.",
      motion: "Karbon akışı",
      eye: [0.2, 0.48, 1],
      samples: [0.5, 1],
      draw: carbon,
    },
    {
      name: "Azot",
      hash: "azot",
      labels: [12, 13, 14, 15, 16, 17, 7],
      hint: "Kök nodüllerindeki azot bağlanmasını, toprakta nitrifikasyonu ve sağdaki denitrifikasyon yolunu izle.",
      motion: "Azot dönüşümleri",
      eye: [0.14, 0.19, 1],
      samples: [0.5, 1],
      draw: nitrogen,
    },
  ],
}
