import { goldParticle as closeup } from "./lab/structure.js"
import { glass, liquid, cylinder, place, palette, seeded, num, int, sin, cos, tau, loop, show } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, plum, red, iris, cream, sky } = palette

// Küp bölündükçe toplam yüzey alanı artar: kenar başına n parça → yüzey 6·n·a² (a = 1 cm).
const steps = [1, 2, 4, 8]
const cut = (t) => steps[Math.min(3, Math.floor(t * 4))]
function cube(c) {
  const L = 30
  const pools = steps.map((n) => {
    const g = place(c, [-14, 0, 0])
    const s = L / n
    const gap = n > 1 ? 1.6 : 0
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++)
        for (let k = 0; k < n; k++) {
          const outer = i === 0 || j === 0 || k === 0 || i === n - 1 || j === n - 1 || k === n - 1
          if (!outer) continue // içtekiler dışarıdan görünmez
          c.box(1, [(i - (n - 1) / 2) * (s + gap), (j - (n - 1) / 2) * (s + gap), (k - (n - 1) / 2) * (s + gap)], [s, s, s], gold, null, g)
        }
    return g
  })
  const area = cylinder(c, 2, [30, -18, 0], 3, 1, rust, null, 24)
  c.box(0, [30, -19, 0], [10, 2, 10], ink)
  c.animate((t) => {
    const n = cut(t)
    pools.forEach((g, i) => {
      show(g, steps[i] === n)
      g.rotation.set(0.5, 0.6 + t * 1.5, 0)
    })
    area.scale.y = 4.5 * n
  })
}
// Altın nanoparçacık çözeltileri: parçacık büyüdükçe renk kırmızıdan mora ve maviye kayar.
const vials = [
  [10, 0xc0273a],
  [40, 0xa02a5a],
  [80, 0x6b3a8c],
  [100, 0x3f4f9a],
]
function gold_(c) {
  vials.forEach(([nm, color], i) => {
    const x = -36 + 22 * i
    glass(c, 3, [x, -20, 0], 6, 30, steel, null, 8)
    liquid(c, 3, [x, -20, 0], 5.6, 24, color)
    // Parçacık boyu ölçekli: 10 nm → küçük küre
    c.ball(4, [x, 18 + nm * 0.08, 0], 0.9 + nm * 0.035, gold)
  })
  const bar = place(c, [56, -14, 0])
  c.box(5, [0, 0, 0], [14, 6, 7], gold, null, bar)
  const rand = seeded(8)
  const dots = loop(16, () => ({ x: (rand() - 0.5) * 9, y: rand() * 22, z: (rand() - 0.5) * 3, m: c.ball(4, [0, 0, 0], 0.5, gold) }))
  c.animate((t) => {
    dots.forEach(({ x, y, z, m }, i) => {
      const vx = -36 + 22 * (i % 4)
      m.position.set(vx + x * 0.8 + 0.5 * sin(tau * 3 * t + i), -18 + ((y + 30 * t) % 22), -2 + z)
    })
    bar.rotation.y = tau * t * 0.3
  })
}

export default {
  sources: [
    "Kimya 9 · MEB ders kitabı · 3. tema, 3.1.1. Metal Nanoparçacıklar ve 3.1.3. Metal, Alaşım ve Metal Nanoparçacıkların Çevresel Etkileri, s. 238–264",
    ["Barber ve Freestone · Lykurgos kupasının rengi", "https://doi.org/10.1111/j.1475-4754.1990.tb01079.x"],
  ],
  parts: [
    ...closeup.parts,
    [1, "Küp", "1 cm kenarlı", "Yüzey alanı", "Bölündükçe toplam hacim aynı kalır, toplam yüzey alanı artar.", "Nanoparçacıklar 1–100 nm boyutundadır."],
    [2, "Toplam yüzey alanı", "6·n·a²", "Yüzey alanı", "Kenar başına n parçaya bölünen küpün yüzeyi n katına çıkar.", "Yüzeyi büyük parçacıklar daha hızlı tepkimeye girer; bu yüzden nanoparçacıklar iyi katalizördür."],
    [3, "Altın çözeltileri", "Koloidal altın", "Altın nanoparçacıklar", "Parçacık boyu değiştikçe çözeltinin rengi kırmızıdan maviye kayar.", "Roma dönemine ait Lykurgos kupasının renk değiştiren camında altın–gümüş alaşımı nanoparçacıklar bulunur."],
    [4, "Nanoparçacıklar", "10–100 nm", "Altın nanoparçacıklar", "Işıkla etkileşimleri boyutlarına bağlıdır.", "Hızlı gebelik testlerinde de altın nanoparçacıklar kullanılır."],
    [5, "Külçe altın", "Makro boyut", "Altın nanoparçacıklar", "Büyük parçalar hâlinde altın sarıdır ve neredeyse hiç tepkimeye girmez.", "Birkaç nanometrelik altın parçacıkları ise katalizör olarak etkindir."],
  ],
  views: [
    closeup.view,
    {
      name: "Yüzey alanı",
      hash: "yuzey",
      labels: [1, 2],
      hint: "Küpü daha küçük parçalara böl.",
      motion: "Bölünme",
      eye: [0, 0.2, 1],
      samples: [0.6],
      draw: cube,
      caption: (t) => {
        const n = cut(t)
        return int(n ** 3) + " küp · kenar " + num(1 / n, 3) + " cm · toplam yüzey " + int(6 * n) + " cm² · yüzey/hacim " + int(6 * n) + " cm⁻¹"
      },
    },
    {
      name: "Altın nanoparçacıklar",
      hash: "altin",
      labels: [3, 4, 5],
      hint: "Farklı boyutlardaki altın parçacıklarını karşılaştır.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.3],
      draw: gold_,
      caption: () => "Soldan sağa: 10, 40, 80 ve 100 nm'lik altın parçacıklar. En sağda külçe altın.",
    },
  ],
}
