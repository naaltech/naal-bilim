import { lathe, stamp, finish } from "./lab/materials.js"
import { glass, liquid, cylinder, place, palette, seeded, bounce, mix, sin, cos, tau, loop, show, num, int } from "./lab/kit.js"
const { rust, blue, ink, aqua, green, iris, sky, cream, red } = palette

// Balon joje (250 mL): gövde küre, boyun silindir.
function flask(c, id, x) {
  const g = place(c, [x, 0, 0])
  const body = [
    [0, -20],
    [8, -20],
    [11, -19],
    [13, -16],
    [14, -11],
    [13.6, -7],
    [12, -4],
    [8, 0],
    [4, 3],
    [2.7, 5],
    [2.7, 18],
  ]
  lathe(c, id, [...body, [2.7, 24], [3.1, 25]], sky, g)
  lathe(c, id, [...body, [0, 18]], 0x71c3da, g, "solution", 0.27)
  for (const [y, r] of [
    [-20, 8],
    [18, 2.75],
    [25, 3],
  ])
    c.ring(id, [0, y, 0], r, 0.24, y === 18 ? rust : blue, [Math.PI / 2, 0, 0], g)
  for (const sign of [-1, 1])
    c.tube(
      id,
      body
        .slice(1)
        .map(([r, y]) => [sign * r, y, 0])
        .concat([[sign * 2.7, 25, 0]]),
      0.14,
      blue,
      g,
    )
  stamp(c, id, "250 mL", [0, -9, 14.2], 3.7, g)
  stamp(c, id, "20 °C", [0, -12, 14.2], 2.2, g)
  finish(cylinder(c, id, [0, 24, 0], 2.25, 3, cream, g, 32, 3.2), "enamel")
  c.box(id, [0, 28, 0], [7, 2.2, 4], blue, null, g)
}
// Molarite: 250 mL'lik çözeltiye eklenen NaCl (58,5 g/mol). M = n / V
const grams = (t) => 14.625 * t
function molarity(c) {
  flask(c, 1, 0)
  const rand = seeded(3)
  const ions = loop(40, (u, i) => ({
    p: [rand() * 2 - 1, rand() * 2 - 1, rand()],
    a: rand() * tau,
    m: c.ball(2, [0, 0, 0], 0.9, i % 2 ? green : iris),
  }))
  c.animate((t) => {
    const n = 2 * Math.round(20 * t)
    ions.forEach(({ p, a, m }, i) => {
      m.position.set(bounce(p[0] * 8 + 30 * t * cos(a), 8), -11 + bounce(p[1] * 6 + 30 * t * sin(a), 6), 10 * (p[2] - 0.5))
      show(m, i < n, 0.9)
    })
  })
}
// Seyreltme: tanecik sayısı aynı kalır, hacim artar. M₁V₁ = M₂V₂
const volume = (t) => mix(100, 400, t)
function dilution(c) {
  glass(c, 4, [0, -22, 0], 16, 44, blue)
  const sol = liquid(c, 4, [0, -22, 0], 15.4, 10, aqua)
  const rand = seeded(9)
  const ions = loop(24, (u, i) => ({
    p: [rand() * 2 - 1, rand(), rand()],
    a: rand() * tau,
    m: c.ball(2, [0, 0, 0], 0.9, i % 2 ? green : iris),
  }))
  const bottle = place(c, [20, 34, 0], 1, [0, 0, 2.2])
  cylinder(c, 3, [0, 0, 0], 4, 14, 0xdcebf0, bottle, 24)
  cylinder(c, 3, [0, 14, 0], 1.2, 5, 0xdcebf0, bottle, 16)
  const stream = c.tube(
    3,
    [
      [6, 24, 0],
      [6, -10, 0],
    ],
    0.5,
    sky,
  )
  c.animate((t) => {
    const h = (volume(t) / 400) * 40
    sol.level(h)
    ions.forEach(({ p, a, m }) => {
      m.position.set(
        bounce(p[0] * 13 + 20 * t * cos(a), 13),
        -22 + h / 2 + bounce((p[1] - 0.5) * h + 20 * t * sin(a), Math.max(1, h / 2 - 1)),
        2 + p[2] * 8,
      )
    })
    stream.scale.setScalar(t > 0.02 && t < 0.98 ? 1 : 0.0001)
  })
}
// ppm: milyonda bir. 1 kg suda 1 mg madde = 1 ppm.
function ppm(c) {
  c.box(5, [-14, 0, 0], [40, 40, 40], aqua)
  c.box(6, [-14, 0, 20.4], [0.5, 0.5, 0.5], red)
  c.tube(
    0,
    [
      [-13.6, 0.2, 20.6],
      [22, 4, 6],
    ],
    0.12,
    ink,
  )
  c.ring(0, [-14, 0, 20.6], 1.6, 0.12, ink)
  c.ring(0, [28, 4, 6], 6.4, 0.15, ink)
  c.box(6, [28, 4, 6], [6, 6, 6], red)
}

export default {
  sources: ["Kimya 10 · MEB ders kitabı · 2. tema, 2.1.7. Derişim Birimleri (Molarite, ppm), s. 191–199"],
  parts: [
    [1, "Balon joje", "250 mL", "Molarite", "Çözelti hacmini kesin olarak ölçer.", "Molarite: 1 L çözeltideki çözünenin mol sayısı."],
    [2, "Na⁺ ve Cl⁻ iyonları", "Çözünen", "Molarite", "Eklenen tuz arttıkça iyon sayısı ve derişim artar.", "M = n / V"],
    [3, "Saf su", "Çözücü", "Seyreltme", "Eklendikçe çözelti hacmi artar.", "Seyreltmede çözünenin mol sayısı değişmez."],
    [4, "Beher", "Çözelti", "Seyreltme", "Tanecikler daha büyük hacme dağılır.", "M₁·V₁ = M₂·V₂"],
    [5, "1 kg su", "10 cm kenarlı küp", "ppm", "Bir milyon birimlik çözelti.", "ppm: milyonda bir kısım."],
    [6, "1 mg madde", "Milyonda bir", "ppm", "1 kg suda 1 mg çözünen 1 ppm derişim demektir.", "İçme suyunda florür 1,5 ppm'i aşmamalıdır."],
  ],
  views: [
    {
      name: "Molarite",
      hash: "molarite",
      labels: [1, 2],
      hint: "250 mL çözeltiye tuz ekle.",
      motion: "Eklenen tuz",
      eye: [0, 0.15, 1],
      samples: [0.5],
      draw: molarity,
      caption: (t) => {
        const g = grams(t)
        return num(g, 2) + " g NaCl = " + num(g / 58.5, 3) + " mol · M = " + num(g / 58.5 / 0.25, 2) + " mol/L"
      },
    },
    {
      name: "Seyreltme",
      hash: "seyreltme",
      labels: [3, 4, 2],
      hint: "1 M çözeltiye su ekle.",
      motion: "Hacim",
      eye: [0, 0.15, 1],
      samples: [0.5],
      draw: dilution,
      caption: (t) => "V = " + int(volume(t)) + " mL · M = 1 × 100 / " + int(volume(t)) + " = " + num(100 / volume(t), 2) + " mol/L",
    },
    {
      name: "ppm",
      hash: "ppm",
      labels: [5, 6],
      hint: "Milyonda bir kısım.",
      eye: [0.25, 0.25, 1],
      draw: ppm,
      caption: () => "Küçük kırmızı küp büyük küpün milyonda biri kadardır: 1 ppm.",
    },
  ],
}
