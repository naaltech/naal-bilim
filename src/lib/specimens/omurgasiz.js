import { line, loop, stream, tau, sin, cos, PI, sheet } from "./biyoloji/forms.js"
import { jade, green, gold, rust, pink, blue, cream, brown, ink, place } from "./biyoloji/atlas.js"

function water(c) {
  c.mesh(
    1,
    sheet(90, 32, (u, v) => {
      const a = tau * u,
        r = 17 + 3 * sin(5 * a + v) + 4 * cos(v * 5)
      return [-26 + r * cos(a), 50 * v - 25 + 2 * sin(3 * a), r * sin(a)]
    }),
    gold,
  )
  loop(36, (t, i) => {
    const a = t * tau * 4,
      v = ((i % 4) + 0.5) / 4,
      r = 17 + 3 * sin(5 * a + v) + 4 * cos(v * 5)
    c.ball(2, [-26 + r * cos(a), 50 * v - 25 + 2 * sin(3 * a), r * sin(a)], 1.8, brown)
  })
  c.ring(3, [-26, 25, 0], 18, 2, cream, [PI / 2, 0, 0])
  stream(
    c,
    2,
    [
      [-62, -4, 5],
      [-45, -5, 5],
      [-26, 0, 0],
      [-26, 40, 0],
    ],
    blue,
    1.8,
    8,
  )
  c.tube(
    4,
    [
      [24, -25, 0],
      [29, -8, 0],
      [24, 11, 0],
    ],
    [7, 5, 8],
    jade,
  )
  loop(10, (u) => {
    const g = place(c, [24, 10, 0])
    g.rotation.y = tau * u
    c.tube(
      5,
      [
        [4, 0, 0],
        [12, 12, 2],
        [21, 15, 0],
        [29, 26, -2],
      ],
      [2.3, 2, 1, 0.23],
      green,
      g,
    )
  })
}
function snail(c) {
  const spiral = (t) => {
    const a = t * PI * 5,
      r = 2 + t * 16
    return [r * cos(a), 12 + r * sin(a), 2 * t]
  }
  c.tube(7, line(90, spiral), [1, 3, 4, 7, 9], gold)
  c.tube(
    7,
    line(90, (t) => {
      const [x, y, z] = spiral(t)
      return [x, y, z + 1 + 7 * t]
    }),
    0.76,
    brown,
  )
  c.tube(
    8,
    [
      [-39, -10, 0],
      [-17, -7, 0],
      [13, -6, 0],
      [32, 4, 0],
    ],
    [0.2, 5, 7, 6],
    jade,
  )
  for (const k of [-1, 1]) {
    const p = [38 + k * 6, 17, 5 * k]
    c.tube(8, [[32, 6, 0], p], 0.9, green)
    c.ball(8, p, 1.7, ink)
  }
  loop(41, (u, i) =>
    c.ball(
      6,
      [90 * u - 45, -26 + 4 * sin(tau * u), 5 * cos(tau * u)],
      [2.3, i > 26 && i < 32 ? 5 : 3.6, 3.8],
      i > 26 && i < 32 ? rust : pink,
      [0, 0, 0.26 * cos(tau * u)],
    ),
  )
}
function insect(c) {
  c.ball(10, [0, 21, 0], [10, 9, 7], ink)
  c.ball(11, [0, 5, 0], [14, 12, 9], jade)
  loop(7, (_, i) =>
    c.ball(12, [0, -7 - 4 * i, 0], [16 - i * i * 0.28, 6, 10 - i * 0.7], i % 2 ? green : jade),
  )
  for (const s of [-1, 1]) {
    c.ball(10, [s * 8, 23, 2], 4, gold)
    c.tube(
      10,
      [
        [s * 4, 27, 0],
        [s * 9, 36, 0],
        [s * 22, 42, 2],
      ],
      [1.6, 0.9, 0.4],
      brown,
    )
    for (let i = -1; i <= 1; i++) {
      const j = [s * 26, 5 + i * 17, 4]
      c.tube(9, [[s * 8, 4 + 6 * i, 0], j], [2.7, 1.9], jade)
      c.ball(9, j, 2.1, gold)
      c.tube(9, [j, [s * 34, i * 30, -6], [s * 42, i * 31, -7]], [1.6, 1, 0.3], ink)
    }
  }
}
function star(c) {
  c.ball(13, [0, 0, 0], [15, 15, 7], rust)
  loop(5, (u) => {
    const g = place(c, [0, 0, 0], 1, tau * u)
    c.tube(
      13,
      [
        [0, 6, 0],
        [0, 23, 0],
        [3, 43, 2],
      ],
      [11, 7, 0.7],
      pink,
      g,
    )
    for (const s of [-1, 1])
      loop(10, (t) =>
        c.tube(
          14,
          [
            [s * 2, 10 + 26 * t, 2],
            [s * 3, 10 + 26 * t, 11 - 5 * t],
          ],
          [1.1, 1.2],
          gold,
          g,
        ),
      )
  })
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 8"],
  parts: [
    [
      1,
      "Sünger",
      "Porifera",
      "Suda yaşam",
      "Su küçük gözeneklerden girer ve besin parçacıkları süzülür.",
      "Gövdenin ortasındaki geniş açıklığı bul.",
    ],
    [
      2,
      "Gözenekler",
      "Porlar",
      "Suda yaşam",
      "Su girişine izin veren küçük açıklıklardır.",
      "Mavi taneciklerin gövdeye yönelişini izle.",
    ],
    [
      3,
      "Üst açıklık",
      "Oskulum",
      "Suda yaşam",
      "Süngerden suyun çıkmasını sağlar.",
      "Giriş gözenekleriyle boyutunu karşılaştır.",
    ],
    [
      4,
      "Polip",
      "Sölenter",
      "Suda yaşam",
      "Ağız çevresinde yakıcı hücreler taşıyan uzantılar bulunur.",
      "Hidranın gövdesi tek açıklıklı sindirim boşluğunu çevreler.",
    ],
    [
      5,
      "Dokunaç",
      "Tentakül",
      "Suda yaşam",
      "Avın yakalanmasına yardım eder.",
      "Ağız çevresindeki radyal dizilişi incele.",
    ],
    [
      6,
      "Halkalı solucan",
      "Annelida",
      "Solucanlar ve yumuşakçalar",
      "Gövdesi tekrarlanan bölmelerden oluşur.",
      "Toprak solucanında kalınlaşmış kuşağa bak.",
    ],
    [
      7,
      "Kabuk",
      "Salyangoz",
      "Solucanlar ve yumuşakçalar",
      "Mantonun salgıladığı sert yapı iç organları korur.",
      "Sarmal yapıyı merkezden dışarı doğru izle.",
    ],
    [
      8,
      "Kaslı ayak",
      "Gastropoda",
      "Solucanlar ve yumuşakçalar",
      "Yüzeyde sürünmeye yardım eder.",
      "Kabuğun altındaki uzun tabanı bul.",
    ],
    [
      9,
      "Eklemli bacak",
      "Arthropoda",
      "Dış iskelet",
      "Dış iskeletin eklem bölgeleri hareket etmeye izin verir.",
      "Böceklerde üç çift bacak göğse bağlanır.",
    ],
    [10, "Baş", "Anten ve göz", "Dış iskelet", "Duyu organlarını taşır.", "Bir çift anteni ve gözleri bul."],
    [
      11,
      "Göğüs",
      "Toraks",
      "Dış iskelet",
      "Bacakların bağlandığı bölümdür.",
      "Baş ile karın arasındaki konumuna bak.",
    ],
    [
      12,
      "Karın",
      "Abdomen",
      "Dış iskelet",
      "Sindirim ve üreme organlarının büyük kısmını barındırır.",
      "Gövdenin arka bölümündeki halkaları izle.",
    ],
    [
      13,
      "Denizyıldızı",
      "Asteroidea",
      "Derisi dikenliler",
      "Erginde beşli radyal simetri yaygındır.",
      "Merkezden çıkan kolları say.",
    ],
    [
      14,
      "Tüp ayaklar",
      "Ambulakral ayaklar",
      "Derisi dikenliler",
      "Su damar sistemine bağlı hareket yapılarıdır.",
      "Kolların altındaki iki sırayı takip et.",
    ],
  ],
  views: [
    {
      name: "Sünger ve hidra",
      hash: "su",
      labels: [1, 2, 3, 4, 5],
      hint: "Solda süngerin su akışını, sağda hidranın dokunaçlarını incele.",
      motion: "Su akışı",
      eye: [0.1, 0.4, 1],
      samples: [0.5, 1],
      draw: water,
    },
    {
      name: "Solucan ve salyangoz",
      hash: "ayak",
      labels: [6, 7, 8],
      hint: "Altta toprak solucanının bölmelerini, üstte salyangozun kaslı ayağını bul.",
      draw: snail,
    },
    {
      name: "Böcek",
      hash: "bocek",
      labels: [9, 10, 11, 12],
      hint: "Üç çift eklemli bacağı göğse kadar takip et.",
      eye: [0.2, 0.3, 1],
      draw: insect,
    },
    {
      name: "Denizyıldızı",
      hash: "yildiz",
      labels: [13, 14],
      hint: "Ağız tarafına bakan yüzeydeki tüp ayakları bul.",
      eye: [0.32, 0.34, 1],
      draw: star,
    },
  ],
}
