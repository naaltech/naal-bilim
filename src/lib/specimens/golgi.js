import { sac, cargo } from "./biyoloji/cistern.js"
import { line, loop, sin, cos } from "./biyoloji/forms.js"
import { jade, lime, gold, rust, pink, blue, plum, iris, brown } from "./biyoloji/atlas.js"

function stack(c) {
  for (let j = -2; j <= 2; j++)
    sac(
      c,
      j === 2 ? 1 : j === -2 ? 3 : 2,
      4,
      j * 9,
      32 + 5 * cos(j),
      7,
      [rust, pink, lime, jade, blue][j + 2],
    )
  loop(12, (_, i) => cargo(c, 5, [(i % 2 ? 1 : -1) * (39 + 5 * cos(i)), i * 4 - 14, 8 * sin(i)], 2 + (i % 3)))
  const m = cargo(c, 5, [0, 40, 2], 5)
  c.animate((t) => m.position.set(14 - 8 * t, 40 - 19 * t, 2))
  for (const k of [-1, 1]) {
    const v = cargo(c, k < 0 ? 7 : 8, [0, 0, 0], 5, k < 0 ? blue : iris)
    c.animate((t) => v.position.set(k * (12 + 21 * t), -23 - 16 * t, 5))
  }
}
function glycan(c) {
  sac(c, 2, 4, -18, 37, 3, jade)
  c.tube(
    6,
    line(55, (t) => [t * 62 - 31, -7 + 4 * sin(t * 24), 4 * sin(12 * t)]),
    2.6,
    plum,
  )
  for (const x of [-20, 0, 20]) {
    c.tube(
      6,
      [
        [x, -9, 0],
        [x, 7, 0],
      ],
      1,
      brown,
    )
    for (const s of [-1, 1]) {
      c.tube(
        6,
        [
          [x, 7, 0],
          [x + 6 * s, 19, 0],
        ],
        1,
        brown,
      )
      for (let i = 0; i < 3; i++) c.ball(6, [x + 3 * i * s, 7 + 6 * i, 0], 3.7, i === 2 ? rust : gold)
    }
  }
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 4, s. 9–11"],
  parts: [
    [
      1,
      "Giriş yüzü",
      "Cis",
      "Golgi keseleri",
      "ER’den gelen keseciklerin yükünü kabul eder.",
      "Üstteki mavi keseyi incele.",
    ],
    [
      2,
      "Orta keseler",
      "Medial",
      "Golgi keseleri",
      "Protein ve lipitlerin şeker zincirleri değiştirilebilir.",
      "İstif içindeki yassı keseler birbirinden ayrıdır.",
    ],
    [
      3,
      "Çıkış yüzü",
      "Trans",
      "Golgi keseleri",
      "Yükler hedeflerine göre ayrılır ve keseciklere paketlenir.",
      "Alttaki kıvrımlı yüzü bul.",
    ],
    [
      4,
      "Lümen",
      "İç boşluk",
      "Golgi keseleri",
      "Golgi enzimlerinin bir bölümü bu boşluğa bakar.",
      "Kesenin ön kesitindeki açık katmana yaklaş.",
    ],
    [
      5,
      "Taşıma keseciği",
      "Vezikül",
      "Golgi keseleri",
      "Yükün bir zar bölmesinden diğerine aktarılmasına katılır.",
      "Üstten gelen keseciğin yönünü izle.",
    ],
    [
      6,
      "Glikoprotein",
      "Şeker bağlı protein",
      "Paketleme",
      "Proteinlere bağlı şeker zincirleri Golgi’de işlenebilir.",
      "Mor omurganın yanındaki sarı dalları bul.",
    ],
    [
      7,
      "Salgı keseciği",
      "Hücre zarına",
      "Paketleme",
      "Hücre dışına verilecek yükü zara taşır.",
      "Soldaki yolu izle.",
    ],
    [
      8,
      "Enzim taşıyan kesecik",
      "Endozoma",
      "Paketleme",
      "Bazı sindirim enzimlerini endozomlara taşır.",
      "Sağdaki yol lizozomal sisteme ulaşır.",
    ],
  ],
  views: [
    {
      name: "İstif",
      hash: "istif",
      labels: [1, 2, 3, 4, 5, 7, 8],
      hint: "Giriş yüzüne yaklaşan keseciği ve çıkış yüzünden ayrılan iki farklı yükü izle.",
      motion: "Kesecik trafiği",
      eye: [0.35, 0.35, 1],
      samples: [0.5, 1],
      draw: stack,
    },
    {
      name: "Şeker zinciri",
      hash: "seker",
      labels: [2, 4, 6],
      hint: "Protein üzerindeki dallanmış şeker zincirlerini incele. Eklenen ve çıkarılan gruplar proteine göre değişir.",
      motion: null,
      eye: [0.12, 0.12, 1],
      draw: glycan,
    },
  ],
}
