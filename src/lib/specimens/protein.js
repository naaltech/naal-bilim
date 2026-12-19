import { chains } from "./biyoloji/hemoglobin.js"
import { line, loop, beads, tau, sin, cos, PI, ease, sheet } from "./biyoloji/forms.js"
import { jade, green, gold, rust, blue, plum, iris, cream, ink } from "./biyoloji/atlas.js"

function primary(c) {
  const p = (t) => [92 * t - 46, 9 * sin(t * tau), 4 * cos(t * tau)]
  c.tube(2, line(36, p), 1.5, cream)
  loop(13, (_, i) => {
    const a = p(i / 12),
      s = i % 2 ? 1 : -1
    c.ball(1, a, 3.4, blue)
    const b = [a[0], a[1] + s * (9 + (i % 4)), a[2] + 4]
    c.tube(1, [a, b], 1.3, ink)
    c.ball(1, b, 3 + (i % 3), [green, gold, plum, rust][i % 4])
  })
}
function secondary(c) {
  c.mesh(
    3,
    sheet(168, 5, (u, v) => [
      -26 + 11 * cos(10 * PI * u),
      60 * u - 30 + 7 * (v - 0.5),
      11 * sin(10 * PI * u),
    ]),
    jade,
  )
  for (let i = 0; i < 3; i++) {
    const x = i * 13 + 7,
      s = i % 2 ? 1 : -1
    c.mesh(
      4,
      sheet(56, 5, (u, v) => [
        x + (v - 0.5) * (u < 0.84 ? 9 : 88 * (1 - u)),
        s * (58 * u - 29),
        2 * cos(12 * PI * u),
      ]),
      iris,
    )
    if (i < 2)
      loop(11, (_, j) =>
        c.tube(
          5,
          [
            [x + 4, j * 4.8 - 24, 2],
            [x + 9, j * 4.8 - 24, 2],
          ],
          0.46,
          gold,
        ),
      )
  }
  for (let i = 0; i < 4; i++)
    loop(8, (t) =>
      c.tube(
        5,
        line(2, (u) => [-26 + 11 * cos(t * tau), -27 + (i + t) * 12 + 6 * u, 11 * sin(t * tau)]),
        0.4,
        gold,
      ),
    )
}
function hb(c, all) {
  chains.slice(0, all ? 4 : 1).forEach(({ ca, iron }, i) => {
    const g = c.group(),
      s = i % 2 ? 7 : 6
    c.tube(s, ca, 1.35, [jade, iris, blue, plum][i], g)
    beads(
      c,
      s,
      [jade, iris, blue, plum][i],
      ca.map((v) => [...v, 1.5]),
      g,
    )
    c.ball(8, iron, 2.5, rust, null, g)
    if (all) c.animate((t) => g.position.set(...iron.map((v, j) => (v - [9, 14, 40][j]) * 1.1 * ease(t))))
  })
}
export default {
  sources: [
    ["RCSB PDB · 4HHB · İnsan deoksihemoglobini", "https://www.rcsb.org/structure/4HHB"],
    "Biyotik 2026 · 9. sınıf · BİKAF 2, s. 13–16",
    "Biyotik 2026 · 9. sınıf · BİKAF 3, s. 2–7",
  ],
  parts: [
    [
      1,
      "Amino asit dizisi",
      "Birincil yapı",
      "Protein düzeyleri",
      "Amino asitlerin zincirdeki sırasıdır.",
      "Renkler farklı yan grupları temsil eder.",
    ],
    [
      2,
      "Peptit bağı",
      "Kovalent bağ",
      "Protein düzeyleri",
      "Bir amino asidin karboksil karbonuyla diğerinin amino azotunu birleştirir.",
      "Zinciri bir uçtan diğerine takip et.",
    ],
    [
      3,
      "Alfa sarmal",
      "İkincil yapı",
      "Protein düzeyleri",
      "Aynı zincirdeki omurga gruplarının hidrojen bağlarıyla desteklenen sarmaldır.",
      "Hidrojen bağları sarmalın eksenine yaklaşık paraleldir.",
    ],
    [
      4,
      "Beta tabaka",
      "İkincil yapı",
      "Protein düzeyleri",
      "Komşu zincir bölümleri arasında hidrojen bağları oluşur.",
      "Bu örnekteki oklar zıt yönlere bakar.",
    ],
    [
      5,
      "Hidrojen bağı",
      "Omurga etkileşimi",
      "Protein düzeyleri",
      "Omurgadaki karbonil ve amino grupları arasında kurulabilir.",
      "İki yapıda kesikli çizgilerin yönünü karşılaştır.",
    ],
    [
      6,
      "Alfa zinciri",
      "Üçüncül yapı",
      "Hemoglobin",
      "Tek bir polipeptidin uzayda aldığı bütün biçim üçüncül yapıdır.",
      "Bu zincir 141 amino asit içerir.",
    ],
    [
      7,
      "Beta zinciri",
      "Dördüncül yapı",
      "Hemoglobin",
      "Erişkin hemoglobinin yaygın biçiminde iki alfa ve iki beta zinciri birleşir.",
      "Beta zincirlerinin her biri 146 amino asit içerir.",
    ],
    [
      8,
      "Hem demiri",
      "Fe²⁺",
      "Hemoglobin",
      "Her alt birimin hem grubunda bir demir iyonu vardır.",
      "Dört alt birimdeki dört demir konumunu bul.",
    ],
  ],
  views: [
    {
      name: "Dördüncül",
      hash: "dort",
      labels: [6, 7, 8],
      hint: "Hemoglobinin iki alfa ve iki beta zincirini ayır. Kırmızı küreler hem gruplarındaki demir iyonlarını gösterir.",
      motion: "Zincirleri ayır",
      eye: [0.36, 0.62, 1],
      samples: [0.5, 1],
      draw: (c) => hb(c, true),
    },
    {
      name: "Üçüncül",
      hash: "uc",
      labels: [6, 8],
      hint: "Tek bir alfa zincirinin katlanmış omurgasını döndür. Modelde alfa karbonları birleştirildi.",
      draw: (c) => hb(c, false),
    },
    {
      name: "İkincil",
      hash: "iki",
      labels: [3, 4, 5],
      hint: "Sarmal ve tabaka iki farklı katlanma örneğidir. Hemoglobinde alfa sarmallar baskındır.",
      motion: null,
      eye: [0.18, 0.17, 1],
      draw: secondary,
    },
    {
      name: "Birincil",
      hash: "bir",
      labels: [1, 2],
      hint: "Örnek bir polipeptit zincirinde amino asitlerin sırasını ve yan grupları incele.",
      draw: primary,
    },
  ],
}
