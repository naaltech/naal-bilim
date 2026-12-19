import { line, loop, stream, sin, PI, ease, mix, sheet } from "./biyoloji/forms.js"
import { jade, green, lime, gold, rust, blue, cream, brown, ink } from "./biyoloji/atlas.js"

import { valley, grove, tree, height, cloud } from "./biyoloji/land.js"
function habitat(c) {
  valley(c, 5, 6)
  for (const x of [-45, -32, 0, 11])
    for (let z = -23; z <= 24; z += 12) tree(c, 1, x, z, 0.6 + 0.25 * sin(z), x !== 0)
  c.mesh(
    2,
    sheet(20, 60, (u, v) => {
      const x = -22 + 12 * u,
        z = 62 * v - 31
      return [x, height(x, z) + 0.4, z]
    }),
    ink,
  )
  for (let i = -7; i <= 7; i++)
    c.tube(
      2,
      line(5, (t) => [-16, height(-16, i * 4 + 2 * t) + 0.7, i * 4 + 2 * t]),
      0.26,
      cream,
    )
  const path = line(40, (t) => {
    const x = -31 + 30 * t
    return [x, height(x, 6) + 1 + 8 * sin(PI * t), 6]
  })
  c.mesh(
    3,
    sheet(40, 5, (u, v) => {
      const [x, y] = path[Math.round(u * 40)]
      return [x, y, 1 + 10 * v]
    }),
    green,
  )
  for (const k of [1, 11])
    c.tube(
      3,
      path.map(([x, y]) => [x, y, k]),
      0.8,
      brown,
    )
  const g = c.group()
  c.ball(4, [0, 2, 0], [3, 1.8, 1.6], brown, null, g)
  c.ball(4, [2.8, 3, 0], 1.4, gold, null, g)
  for (const s of [-1, 1])
    c.tube(
      4,
      [
        [s * 1.5, 2, 0],
        [s * 1.5, -0.2, 0],
      ],
      0.55,
      brown,
      g,
    )
  c.animate((t) => {
    const i = Math.min(39, Math.floor(40 * t)),
      f = t * 40 - i
    g.position.set(...path[i].map((x, j) => mix(x, path[i + 1][j], f)))
  })
}
function erosion(c) {
  valley(c, 5, 6, 5, 0xdeaf78)
  for (let j = 0; j < 7; j++) {
    const x = -43 + j * 7
    tree(c, 1, x, 26, 0.65)
    for (const s of [-1, 1])
      c.tube(
        7,
        [
          [x, 1, 26],
          [x, -3, 31],
          [x + s * 4, -11, 31],
        ],
        [1.2, 0.8, 0.1],
        cream,
      )
  }
  for (let j = 0; j < 5; j++)
    stream(
      c,
      8,
      line(36, (t) => {
        const x = -34 + 70 * t,
          z = j * 4 - 14 + 3 * sin(t * 7)
        return [x, Math.max(-3, height(x, z) - Math.max(0, (x - 12) * 0.3) + 1), z]
      }),
      brown,
      1.23,
      8,
      j * 0.1,
    )
}
function algae(c) {
  valley(c, 5, 6)
  for (let j = 0; j < 8; j++) {
    const z = j * 6 - 20
    c.tube(
      12,
      line(20, (t) => {
        const x = -25 + 35 * t
        return [x, height(x, z), z]
      }),
      1.65,
      j % 2 ? lime : gold,
    )
  }
  for (let j = 0; j < 4; j++)
    stream(
      c,
      9,
      [
        [5, 1, j * 10 - 16],
        [19, -1, j * 10 - 16],
        [35, -3, j * 10 - 16],
      ],
      gold,
      1,
      4,
    )
  loop(64, (u, i) => {
    const x = 27 + (24 * ((i * 13) % 65)) / 65,
      z = 54 * u - 27
    const m = c.ball(10, [x, -3.4, z], [3, 0.7, 3], i % 2 ? jade : green)
    c.animate((t) => m.scale.set(1 + 3 * ease(2 * t - u), 0.8, 1 + 3 * ease(2 * t - u)))
  })
  loop(14, (u) => {
    const m = c.ball(11, [52.6, -8 + 2 * sin(u * 44), 56 * u - 28], 1.4, blue)
    c.animate((t) => m.scale.setScalar(1.35 - 0.99 * ease(2 * t - 0.8)))
  })
}
function rain(c) {
  valley(c, 5, 6)
  grove(c, 1, 7)
  cloud(c, 14, 9, 37, -9)
  for (const x of [-31, -22]) {
    c.tube(
      13,
      [
        [x, 1, 16],
        [x, 25, 16],
      ],
      [3, 2],
      rust,
    )
    stream(
      c,
      13,
      [
        [x, 26, 16],
        [-26, 38, 8],
        [8, 38, -8],
      ],
      ink,
      1.4,
      8,
    )
  }
  for (let i = 0; i < 6; i++)
    stream(
      c,
      14,
      [
        [i * 4, 34, -9],
        [9 + i * 5, 0, -9],
      ],
      gold,
      1,
      5,
      0.12 * i,
    )
}
export default {
  sources: ["Biyotik 2026 · 10. sınıf · BİKAF 7 ve 5", "Biyotik 2026 · 9. sınıf · BİKAF 8"],
  parts: [
    [
      1,
      "Orman",
      "Habitat",
      "Yaşam alanları",
      "Canlılara besin, barınak ve üreme alanı sağlar.",
      "Yolun iki yanındaki ağaç gruplarını karşılaştır.",
    ],
    [
      2,
      "Yol",
      "Habitat parçalanması",
      "Yaşam alanları",
      "Bir yol bazı türlerin yaşam alanları arasındaki geçişini zorlaştırabilir.",
      "Kesintinin orman bütünlüğüne etkisine bak.",
    ],
    [
      3,
      "Ekolojik köprü",
      "Yaban hayatı geçidi",
      "Yaşam alanları",
      "Uygun tasarlanmış geçitler parçalar arasındaki hareketi kolaylaştırabilir.",
      "İki tarafı bağlayan yeşil yüzeyi takip et.",
    ],
    [
      4,
      "Geçiş yapan canlı",
      "Popülasyon bağlantısı",
      "Yaşam alanları",
      "Bireylerin yer değiştirmesi popülasyonlar arasında gen akışına katkıda bulunabilir.",
      "Köprü boyunca hareket eden bireyi izle.",
    ],
    [
      5,
      "Toprak",
      "Üst katman",
      "Toprak ve su",
      "Üst toprak organik madde ve mineraller içerir.",
      "Bitki örtüsü azaldığında kayıp artabilir.",
    ],
    [
      6,
      "Göl",
      "Alıcı ortam",
      "Toprak ve su",
      "Havzadaki maddeler yüzey akışıyla göle ulaşabilir.",
      "Çevredeki arazi kullanımını düşün.",
    ],
    [
      7,
      "Kökler",
      "Bitki örtüsü",
      "Toprak ve su",
      "Kökler toprağı tutarak erozyonu sınırlayabilir.",
      "Ağaçlık kısımla açık yamacı karşılaştır.",
    ],
    [
      8,
      "Taşınan toprak",
      "Erozyon",
      "Toprak ve su",
      "Su toprağı aşındırıp başka yere taşıyabilir.",
      "Kahverengi taneciklerin göle ilerleyişini izle.",
    ],
    [
      9,
      "Besin tuzları",
      "Azot ve fosfor",
      "Kirlilik",
      "Tarım alanlarından göle taşınan fazla besin tuzları alglerin çoğalmasını hızlandırabilir.",
      "Sarı taneciklerin geldiği yeri bul.",
    ],
    [
      10,
      "Alg artışı",
      "Ötrofikasyon",
      "Kirlilik",
      "Aşırı çoğalma suyun alt katmanlarına ulaşan ışığı azaltabilir.",
      "Su yüzeyindeki yeşil örtüyü takip et.",
    ],
    [
      11,
      "Çözünmüş oksijen",
      "O₂",
      "Kirlilik",
      "Ölü organik maddeleri ayrıştıran canlıların solunumu oksijeni azaltabilir.",
      "Mavi taneciklerin azalması bir ölçüm değil, olası bir sonuçtur.",
    ],
    [
      12,
      "Tarla",
      "Arazi kullanımı",
      "Kirlilik",
      "Bitkilerin kullanamadığı besin tuzları topraktan uzaklaşabilir.",
      "Gölle tarla arasındaki eğime dikkat et.",
    ],
    [
      13,
      "Baca gazları",
      "Emisyon",
      "Atmosfer",
      "Kükürt dioksit ve azot oksitler atmosferde asit oluşumuna katkıda bulunabilir.",
      "Yükselen taneciklerin buluta ulaşmasını izle.",
    ],
    [
      14,
      "Asit yağışı",
      "Asit birikimi",
      "Atmosfer",
      "Asitli bileşikler yağışla toprağa ve suya ulaşabilir.",
      "Yağışın kaynaktan uzakta da görülebileceğini düşün.",
    ],
  ],
  views: [
    {
      name: "Habitat",
      hash: "kopru",
      labels: [1, 2, 3, 4, 5, 6],
      hint: "Yolun ikiye böldüğü yaşam alanını döndür. Yeşil köprüden geçen canlıyı takip et.",
      motion: "Geçiş",
      eye: [0.52, 0.74, 1],
      samples: [0.5, 1],
      draw: habitat,
    },
    {
      name: "Erozyon",
      hash: "erozyon",
      labels: [7, 8, 5, 1, 6],
      hint: "Öndeki kökleri ve bitki örtüsü seyrek yamaçtan göle taşınan toprağı incele.",
      motion: "Yüzey akışı",
      eye: [0.38, 0.55, 1],
      samples: [0.5, 1],
      draw: erosion,
    },
    {
      name: "Su kirliliği",
      hash: "gol",
      labels: [9, 10, 11, 12, 6],
      hint: "Besin tuzu girdisi arttığında alglerin yayılmasını ve zamanla çözünmüş oksijendeki olası düşüşü izle.",
      motion: "Ötrofikasyon",
      eye: [0.8, 0.69, 1],
      samples: [0.5, 1],
      draw: algae,
    },
    {
      name: "Asit yağışı",
      hash: "yagis",
      labels: [13, 14, 1, 6],
      hint: "Gazların rüzgârla taşınmasını ve asitli bileşiklerin yağışla yeryüzüne dönmesini izle.",
      motion: "Taşınım ve yağış",
      eye: [0.36, 0.36, 1],
      samples: [0.5, 1],
      draw: rain,
    },
  ],
}
