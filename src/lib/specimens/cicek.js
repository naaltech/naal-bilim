import { loop, tau, sin, cos, PI } from "./biyoloji/forms.js"
import { jade, green, lime, gold, pink, cream, brown, place, petal } from "./biyoloji/atlas.js"

function flower(c) {
  c.tube(
    2,
    [
      [0, -45, -3],
      [2, -20, 0],
      [0, -6, 0],
    ],
    2.7,
    jade,
  )
  loop(6, (t) => {
    const g = place(c, [0, -6, 0])
    g.rotation.y = t * tau
    petal(c, 2, [0, 0, 0], -1.72, 26, 6, green, g, -3)
    if (t > 0.15 && t < 0.5) return
    petal(c, 1, [0, 0, 0], -1.04, 48, 20, pink, g, 6)
  })
  c.ball(4, [0, 0, 0], [10, 12, 9], jade)
  c.ball(4, [0, 0, 6], [8, 10, 4], lime)
  loop(6, (_, i) => c.ball(5, [i % 2 ? 3 : -3, 5 * Math.floor(i / 2) - 5, 10], 2.35, cream))
  c.tube(
    4,
    [
      [0, 8, 0],
      [0, 30, 0],
      [0, 34, 0],
    ],
    [3, 1.7, 4],
    green,
  )
  c.ball(4, [0, 34, 0], [6, 3, 5], lime)
  loop(9, (t) => {
    const x = 18 * cos(t * tau),
      z = 15 * sin(t * tau)
    c.tube(
      3,
      [
        [x * 0.42, 0, z * 0.4],
        [x * 0.8, 11, z * 0.8],
        [x, 24, z],
      ],
      0.93,
      cream,
    )
    c.ball(3, [x, 24, z], [2.8, 5, 2.6], gold, [0, 0, x * 0.022])
  })
}
function cone(c) {
  c.tube(
    6,
    [
      [0, -37, 0],
      [0, 36, 0],
    ],
    [5, 2],
    brown,
  )
  loop(56, (u, i) => {
    const g = place(c, [0, u * 55 - 27, 0], 1, 0)
    g.rotation.y = i * 2.4
    const l = 12 + 16 * sin(PI * (0.2 + 0.8 * u))
    petal(c, 7, [0, 0, 0], -1 + u * 0.46, l, 9, i % 2 ? 0xb06c40 : 0xce8f50, g)
    for (const z of [-2, 2]) c.ball(8, [7, 9, z], [3, 5, 2], cream, [0, 0, -0.62], g)
  })
  const g = place(c, [44, 0, 0], 1, 0.48)
  petal(c, 8, [0, -15, 0], 0, 36, 8, cream, g)
  c.ball(8, [0, -14, 0], [6, 8, 4], brown, null, g)
}
function fern(c) {
  c.tube(
    9,
    [
      [0, -49, 0],
      [0, 12, 0],
      [0, 48, 0],
    ],
    [2, 1, 0.3],
    jade,
  )
  for (const s of [-1, 1])
    loop(11, (u, i) => {
      const l = 8 + 27 * sin(PI * (u * 0.73 + 0.27))
      const g = petal(c, 9, [0, i * 7 - 33, 0], s * 1.04, l, 4.9, green, null, 3)
      for (const k of [-1, 1])
        loop(5, (v) => c.ball(10, [k * 2, l * (0.23 + v * 0.7), 1 + v * 3], 1, brown, null, g))
    })
}
function moss(c) {
  loop(9, (_, i) => {
    const g = place(c, [i * 7 - 28, -25, 7 * sin(i)], 0.72 + 0.4 * cos(i * 3), 0.25 * sin(i))
    c.tube(
      11,
      [
        [0, 0, 0],
        [0, 26, 0],
      ],
      1,
      jade,
      g,
    )
    loop(12, (_, j) => petal(c, 11, [0, 2 * j, 0], j % 2 ? 0.8 : -0.8, 12, 3, green, g))
    if (i % 2 === 0) {
      c.tube(
        12,
        [
          [0, 24, 0],
          [3, 43, 0],
          [0, 58, 0],
        ],
        0.8,
        brown,
        g,
      )
      c.ball(12, [-2, 59, 0], [3, 6, 3], gold, [0, 0, 0.74], g)
    }
  })
  // İşaret sapın değil, ilk kapsülün üzerinde dursun.
  c.pin(12, [-30.2, 41.1, 2])
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 7"],
  parts: [
    [
      1,
      "Taç yaprak",
      "Petal",
      "Kapalı tohumlular",
      "Renkli taç yapraklar tozlaşmaya yardım eden hayvanları çekebilir.",
      "Taç yaprakların tabandaki bağlantısını bul.",
    ],
    [
      2,
      "Çanak yaprak",
      "Sepal",
      "Kapalı tohumlular",
      "Çiçek tomurcuğunu koruyan dış halkadır.",
      "Çiçeğin altındaki yeşil yaprakları incele.",
    ],
    [
      3,
      "Erkek organ",
      "Stamen",
      "Kapalı tohumlular",
      "Başçık ve sapçıktan oluşur. Polenler başçıkta gelişir.",
      "Sarı uçların merkez çevresindeki dizilişini izle.",
    ],
    [
      4,
      "Dişi organ",
      "Pistil",
      "Kapalı tohumlular",
      "Tepecik, dişicik borusu ve yumurtalık bölümlerini taşır.",
      "Polenin tutunabileceği tepeciği bul.",
    ],
    [
      5,
      "Tohum taslağı",
      "Ovül",
      "Kapalı tohumlular",
      "Yumurtalık içindeki bu yapı döllenme sonrasında tohuma dönüşebilir.",
      "Kesitte yeşil yumurtalığın içini incele.",
    ],
    [
      6,
      "Kozalak ekseni",
      "Merkezî eksen",
      "Açık tohumlular",
      "Kozalak pullarının bağlandığı bölümdür.",
      "Pulların eksen etrafındaki sıralanışına bak.",
    ],
    [
      7,
      "Kozalak pulu",
      "Tohum taşıyan pul",
      "Açık tohumlular",
      "Çamda tohum taslakları pul yüzeyinde yer alır.",
      "Kapalı bir yumurtalık bulunmaz.",
    ],
    [
      8,
      "Kanatlı tohum",
      "Çam tohumu",
      "Açık tohumlular",
      "İnce kanat tohumun rüzgârla dağılmasına yardım eder.",
      "Pula yakın tohum gövdesiyle kanadı ayırt et.",
    ],
    [
      9,
      "Eğrelti yaprağı",
      "Frond",
      "Tohumsuz bitkiler",
      "Damarlı tohumsuz bitkilerden eğreltilerin yaprağıdır.",
      "Alt yüzeydeki kümelere yaklaş.",
    ],
    [
      10,
      "Sorus",
      "Spor kesesi kümesi",
      "Tohumsuz bitkiler",
      "Birçok eğrelti türünde yaprağın altında oluşur.",
      "Kahverengi noktaların her biri bir kümedir.",
    ],
    [
      11,
      "Kara yosunu",
      "Gametofit",
      "Tohumsuz bitkiler",
      "İletim demetleri bulunmayan bitkinin yeşil evresidir.",
      "Üzerinden yükselen sapları takip et.",
    ],
    [
      12,
      "Spor kapsülü",
      "Sporofit",
      "Tohumsuz bitkiler",
      "Sapın ucundaki kapsülde sporlar oluşur.",
      "Çiçek ve kozalakla karşılaştır.",
    ],
  ],
  views: [
    {
      name: "Çiçek",
      hash: "cicek",
      labels: [1, 2, 3, 4, 5],
      hint: "Öndeki yaprakları kaldırılmış çiçeğin merkezinde yumurtalık ve tohum taslaklarını bul.",
      eye: [0.1, 0.32, 1],
      draw: flower,
    },
    {
      name: "Kozalak",
      hash: "kozalak",
      labels: [6, 7, 8],
      hint: "Çam kozalağını döndür. Sağda büyütülmüş kanatlı tohumu incele.",
      eye: [0.2, 0.3, 1],
      draw: cone,
    },
    {
      name: "Eğrelti",
      hash: "egrelti",
      labels: [9, 10],
      hint: "Eğrelti yaprağının alt yüzündeki spor kesesi kümelerine yaklaş.",
      draw: fern,
    },
    {
      name: "Kara yosunu",
      hash: "yosun",
      labels: [11, 12],
      hint: "Yeşil gövdeciklerin üzerinde yükselen kapsülleri incele.",
      draw: moss,
    },
  ],
}
