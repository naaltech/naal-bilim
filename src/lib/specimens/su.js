import { loop, stream, tau, sin, cos, PI, ease, sheet } from "./biyoloji/forms.js"
import { jade, blue, aqua, brown, ink } from "./biyoloji/atlas.js"

function capillary(c) {
  c.box(1, [0, -25, 0], [96, 12, 31], aqua)
  for (const s of [-1, 1]) {
    const x = s * 23,
      r = s < 0 ? 6 : 15
    for (const y of [-24, 34]) c.ring(3, [x, y, 0], r, 0.75, blue, [PI / 2, 0, 0])
    loop(12, (u) =>
      c.tube(
        3,
        [
          [x + r * cos(u * tau), -24, r * sin(u * tau)],
          [x + r * cos(u * tau), 34, r * sin(u * tau)],
        ],
        0.29,
        blue,
      ),
    )
    const col = c.tube(
      1,
      [
        [x, 0, 0],
        [x, 1, 0],
      ],
      r - 0.6,
      aqua,
    )
    col.position.y = -20
    const rim = c.ring(2, [x, 0, 0], r - 1, 1, jade, [PI / 2, 0, 0])
    c.animate((t) => {
      col.scale.y = 6 + (s < 0 ? 39 : 16) * ease(t)
      rim.position.y = col.scale.y - 20
    })
  }
}
function insect(c) {
  const feet = []
  c.ball(5, [0, 2, 0], [4, 4, 15], brown)
  c.ball(5, [0, 3, 13], 4, ink)
  for (const s of [-1, 1])
    for (let i = -1; i <= 1; i++) {
      const x = s * (i === 0 ? 37 : 20),
        z = 24 * i
      feet.push([x, z])
      c.tube(
        5,
        [
          [0, 3, i * 6],
          [x * 0.45, 10, z * 0.6],
          [x, -4, z],
          [x + s * 4, -4, z],
        ],
        [0.96, 0.8, 0.48, 0.32],
        brown,
      )
    }
  c.mesh(
    4,
    sheet(96, 72, (u, v) => {
      const x = 100 * u - 50,
        z = 76 * v - 38
      return [x, -1 - 3 * feet.reduce((a, [p, q]) => a + Math.exp(-((x - p) ** 2 + (z - q) ** 2) / 28), 0), z]
    }),
    aqua,
  )
}
function ice(c) {
  c.box(7, [0, -13, 0], [88, 25, 37], blue)
  loop(12, (u, i) =>
    c.box(6, [-31 + 12 * (i % 6), 1, i < 6 ? -7 : 7], [11, 6 + 2 * sin(u * 17), 12], 0xc4e6f1, [
      0,
      0.18 * sin(i),
      0.08 * cos(i),
    ]),
  )
  loop(6, (u) =>
    stream(
      c,
      8,
      [
        [40, 0, u * 22 - 11],
        [39, 13, 4],
        [27, 27, 3],
      ],
      aqua,
      1.3,
      2,
      u,
    ),
  )
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 2, s. 2–6"],
  parts: [
    [
      1,
      "Kohezyon",
      "Su molekülleri",
      "Su ve yüzeyler",
      "Su molekülleri arasındaki çekim su sütununun bütünlüğüne yardım eder.",
      "İki borudaki su sütunlarını karşılaştır.",
    ],
    [
      2,
      "Adhezyon",
      "Yüzeye tutunma",
      "Su ve yüzeyler",
      "Su, ıslattığı yüzeylere tutunur.",
      "Kenarların merkeze göre yüksekliğini karşılaştır.",
    ],
    [
      3,
      "Kılcal boru",
      "Kılcallık",
      "Su ve yüzeyler",
      "Aynı koşullarda daha dar cam boruda su daha yükseğe çıkabilir.",
      "Bitkide uzun mesafeli taşımada terleme de önemlidir.",
    ],
    [
      4,
      "Yüzey gerilimi",
      "Sıvı yüzeyi",
      "Su ve yüzeyler",
      "Yüzeydeki moleküllerin etkileşimleri yüzey alanının artmasına karşı koyar.",
      "Böcek ayaklarının altındaki çöküntüleri bul.",
    ],
    [
      5,
      "Su böceği",
      "Su yürüyeni",
      "Su ve yüzeyler",
      "Suyu iten ince kıllar ve geniş temas alanı batmadan durmaya yardım eder.",
      "Yükün altı bacağa nasıl yayıldığını gör.",
    ],
    [
      6,
      "Buz",
      "Kristal örgü",
      "Isı ve yoğunluk",
      "Katılaşan suyun açık örgüsü yoğunluğunu sıvı suya göre azaltır.",
      "Buz üstte kalır ve alttaki suyun ısı kaybını sınırlar.",
    ],
    [
      7,
      "Sıvı su",
      "Yüksek özgül ısı",
      "Isı ve yoğunluk",
      "Sıcaklığını değiştirmek için görece fazla enerji gerekir.",
      "Su kütleleri çevrenin sıcaklık değişimini yavaşlatır.",
    ],
    [
      8,
      "Su buharı",
      "Buharlaşma",
      "Isı ve yoğunluk",
      "Sıvıdan ayrılan moleküller enerji taşır.",
      "Terin buharlaşması vücudu soğutabilir.",
    ],
  ],
  views: [
    {
      name: "Kılcallık",
      hash: "kilcal",
      labels: [1, 2, 3],
      hint: "Aynı sıvının farklı genişliklerdeki cam borularda ulaştığı yükseklikleri karşılaştır.",
      motion: "Suyun yükselmesi",
      eye: [0.26, 0.28, 1],
      samples: [0.5, 1],
      draw: capillary,
    },
    {
      name: "Yüzey gerilimi",
      hash: "yuzey",
      labels: [4, 5],
      hint: "Su tutmayan bacakların yüzeyde oluşturduğu küçük çukurları yandan incele.",
      motion: null,
      eye: [0.35, 0.69, 1],
      draw: insect,
    },
    {
      name: "Buz ve su",
      hash: "buz",
      labels: [6, 7, 8],
      hint: "Suyun üzerinde kalan buz tabakasına ve açık yüzeyden ayrılan moleküllere bak.",
      motion: "Buharlaşma",
      eye: [0.2, 0.39, 1],
      samples: [0.5, 1],
      draw: ice,
    },
  ],
}
