import { line, loop, beads, tau, sin, cos, PI, sqrt } from "./biyoloji/forms.js"
import {
  jade,
  lime,
  gold,
  rust,
  blue,
  aqua,
  plum,
  iris,
  place,
  oval,
  cup,
  coil,
  frill,
} from "./biyoloji/atlas.js"

function bacterium(c) {
  for (const [id, w, h, d, col, z] of [
    [1, 45, 25, 23, aqua, -3],
    [2, 43, 22, 21, gold, -1],
    [3, 40, 19, 19, jade, 1],
  ]) {
    const g = place(c, [-10, 0, z])
    cup(c, id, w, h, d, 1.6, col, g, 0.76)
  }
  c.ball(3, [-10, 0, -4], [40, 19, 5], 0xc1e3d6)
  coil(c, 4, [-11, 0, 4], 20, 7, 15, 1.1, plum)
  coil(c, 4, [-11, 0, 5], 12, 4, 8, 0.7, iris)
  for (const x of [-40, 18]) oval(c, 5, [x, 0, 4], 4, 5, 0.85, rust)
  beads(
    c,
    6,
    blue,
    loop(78, (t, i) => [
      -10 + 34 * cos(t * tau) * sqrt(((i * 19) % 79) / 79),
      16 * sin(t * tau) * sqrt(((i * 19) % 79) / 79),
      3 + sin(i),
      0.92,
    ]),
  )
  loop(52, (t) => {
    const a = t * tau
    c.tube(
      8,
      [
        [-10 + 43 * cos(a), 23 * sin(a), -5],
        [-10 + 49 * cos(a), 28 * sin(a), -4],
        [-10 + 52 * cos(a + 0.03), 32 * sin(a), -6 + 4 * sin(19 * a)],
      ],
      [0.6, 0.45, 0.14],
      jade,
    )
  })
  const g = place(c, [31, 0, -4])
  for (let i = -1; i <= 1; i++)
    frill(c, 7, [0, i * 3, 0], 38 - i * 4, blue, place(c, [0, 0, 0], 1, 0.31 * i, g))
  c.animate((t) => (g.rotation.x = t * tau))
}
function domains(c) {
  for (const s of [-1, 1]) {
    for (let i = -4; i <= 4; i++)
      for (const sign of [-1, 1]) {
        const x = s * 29 + i * 5,
          id = s < 0 ? 3 : 9
        c.ball(id, [x, sign * 10, 0], 2.4, s < 0 ? jade : plum)
        for (const k of [-1, 1]) {
          c.tube(
            id,
            [
              [x + k, sign * 9, 0],
              [x + k, sign * 5, 0],
              [x + k * 1.3, 0, 0],
            ],
            0.74,
            s < 0 ? lime : iris,
          )
          if (s > 0)
            c.tube(
              id,
              [
                [x + k, sign * 6, 0],
                [x + k * 1.9, sign * 4, 1.8],
              ],
              0.7,
              plum,
            )
        }
      }
    for (let j = 0; j < 3; j++)
      for (let i = -4; i <= 4; i++)
        c.ball(
          s < 0 ? 2 : 10,
          [s * 29 + i * 5 + (j % 2) * 2, 16 + 4 * j, 0],
          s < 0 ? [3, 1.7, 3] : 2.6,
          s < 0 ? gold : blue,
        )
  }
}
function shapes(c) {
  loop(12, (_, i) => c.ball(11, [-36 + 6 * (i % 3), 12 - 6 * Math.floor(i / 3), 3 * sin(i)], 3.6, jade))
  for (let i = -1; i <= 1; i++) c.ball(12, [0, i * 12, 0], [12, 4.1, 4.1], gold, [0, 0, 0.3])
  c.tube(
    13,
    line(80, (t) => [32 + 5 * cos(6 * PI * t), 22 - 44 * t, 5 * sin(6 * PI * t)]),
    2.3,
    plum,
  )
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 6", "Biyotik 2026 · 10. sınıf · BİKAF 2"],
  parts: [
    [
      1,
      "Kapsül",
      "Dış örtü",
      "Bakteri",
      "Bazı bakterilerin çeper dışında koruyucu bir örtüsü bulunur.",
      "En dıştaki açık mavi katmanı izle.",
    ],
    [
      2,
      "Hücre duvarı",
      "Peptidoglikan",
      "Bakteri",
      "Çoğu bakteride hücre biçiminin korunmasına yardım eder.",
      "Zarla kapsül arasında yer alır.",
    ],
    [
      3,
      "Hücre zarı",
      "Seçici sınır",
      "Bakteri",
      "Madde geçişini düzenler ve enerji dönüşümlerine katılır.",
      "Mitokondri bulunmayan bu hücrede zarın görevlerini düşün.",
    ],
    [
      4,
      "Nükleoit",
      "Kromozom bölgesi",
      "Bakteri",
      "DNA çekirdek zarfıyla çevrili değildir.",
      "Kıvrımlı mor ipliği takip et.",
    ],
    [
      5,
      "Plazmit",
      "Ek DNA",
      "Bakteri",
      "Bazı bakterilerde kromozomdan ayrı küçük DNA halkaları vardır.",
      "Ana DNA ile küçük halkaları karşılaştır.",
    ],
    [
      6,
      "Ribozom",
      "70S",
      "Bakteri",
      "Protein sentezinin gerçekleştiği yapıdır.",
      "Sitoplazmaya dağılmış küçük noktaları bul.",
    ],
    [
      7,
      "Kamçı",
      "Flagellum",
      "Bakteri",
      "Bazı bakterilerin hareket etmesine yardım eder.",
      "Uzun kıvrımlı uzantıyı kısa tüycüklerle karşılaştır.",
    ],
    [
      8,
      "Fimbria",
      "Tutunma uzantısı",
      "Bakteri",
      "Kısa protein uzantıları yüzeylere tutunmayı kolaylaştırabilir.",
      "Hücrenin çevresinde çok sayıda görülür.",
    ],
    [
      9,
      "Arke zarı",
      "Eter bağlı lipitler",
      "Üst âlemler",
      "Arkelerin zarlarında dallanmış hidrokarbon zincirleri bulunur.",
      "Bu örnekte iki tabakalı bir arke zarı var.",
    ],
    [
      10,
      "S tabakası",
      "Protein örgüsü",
      "Üst âlemler",
      "Pek çok arkede proteinlerden oluşan bir dış katman vardır.",
      "Arke duvarlarında bakterilere özgü peptidoglikan yoktur.",
    ],
    [
      11,
      "Kok",
      "Coccus",
      "Bakteri biçimleri",
      "Yaklaşık küre biçimindeki bakterilerdir.",
      "Hücrelerin bir arada bulunma şekli değişebilir.",
    ],
    [
      12,
      "Basil",
      "Bacillus biçimi",
      "Bakteri biçimleri",
      "Çomak biçimindeki bakterilerdir.",
      "Uçları yuvarlak uzun gövdeyi bul.",
    ],
    [
      13,
      "Spiral",
      "Sarmal biçim",
      "Bakteri biçimleri",
      "Hücre gövdesi kıvrımlıdır.",
      "Gövdenin kıvrımlarını kamçıyla karıştırma.",
    ],
  ],
  views: [
    {
      name: "Bakteri",
      hash: "bakteri",
      labels: [4, 1, 7, 5, 6, 8, 2, 3],
      hint: "Zarla çevrili çekirdeği olmayan bir hücreyi döndür. Kamçının kendi ekseni çevresindeki hareketini izle.",
      motion: "Kamçı dönüşü",
      eye: [0.1, 0.32, 1],
      samples: [0.5, 1],
      draw: bacterium,
    },
    {
      name: "Bakteri ve arke",
      hash: "arke",
      labels: [2, 3, 9, 10],
      hint: "Solda bakterinin, sağda arkenin yüzeyini karşılaştır. Arke zarındaki dallanmış zincirlere yaklaş.",
      draw: domains,
    },
    {
      name: "Biçimler",
      hash: "bicim",
      labels: [11, 12, 13],
      hint: "Küre, çomak ve sarmal biçimli hücreleri karşılaştır. Tek başına şekil akrabalığı göstermez.",
      draw: shapes,
    },
  ],
}
