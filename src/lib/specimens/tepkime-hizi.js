import { peroxide as closeup } from "./lab/bench.js"
import { compound, molecule, crate, chart, glass, liquid, arrow, tint, palette, seeded, bounce, exp, sin, cos, tau, loop, num, int, show, place } from "./lab/kit.js"
const { rust, blue, ink, steel, plum, sky, white, aqua, brown } = palette

// 2 H₂O₂ → 2 H₂O + O₂ (katalizörlü). [H₂O₂] = 1,0 · e^(−kt), süre 0–100 s.
const k = 0.023
const conc = (s) => Math.exp(-k * s)
const sec = (t) => 100 * t
const peroxide = [
  [["O", -2.9, 0, 0], ["O", 2.9, 0, 0], ["H", -5.4, 3.6, 0], ["H", 5.4, -3.6, 0]],
  [[0, 1], [0, 2], [1, 3]],
]
function concentration(c) {
  crate(c, 0, [-30, 0, 0], [40, 40, 16], 0.4, steel, null, false)
  const rand = seeded(3)
  const items = loop(16, (u, i) => {
    const p = [rand() * 2 - 1, rand() * 2 - 1],
      a = rand() * tau
    const go = (t) => [-30 + bounce(p[0] * 16 + 90 * t * cos(a), 16), bounce(p[1] * 16 + 90 * t * sin(a), 16), 0]
    return { go, h2o2: molecule(c, 1, ...peroxide, [0, 0, 0], 0.45).group, h2o: compound(c, 2, "H2O", [0, 0, 0], 0.45).group, o2: i % 2 ? null : compound(c, 3, "O2", [0, 0, 0], 0.45).group, i }
  })
  const g = chart(c, 4, [2, -20, 0], 44, 40)
  g.plot(5, (u) => conc(100 * u), rust, 0.5)
  g.plot(6, (u) => 1 - conc(100 * u), sky, 0.5)
  const dot = g.dot(5, ink, 1.4)
  // Ortalama hız: 0 ile t arasındaki kiriş
  const chord = arrow(c, 7, plum, 0.35)
  c.animate((t) => {
    const left = conc(sec(t))
    // Tek bir olayda iki peroksit, iki su ve bir oksijen molekülüne dönüşür.
    const remaining = 2 * Math.round(8 * left)
    items.forEach(({ go, h2o2, h2o, o2, i }) => {
      const p = go(t)
      const done = i >= remaining
      h2o2.position.set(...p)
      h2o.position.set(p[0], p[1], p[2])
      if (o2) o2.position.set(p[0] + 3, p[1] + 4, 3)
      h2o2.rotation.z = h2o.rotation.z = tau * t + i
      show(h2o2, !done, 0.45)
      show(h2o, done, 0.45)
      if (o2) show(o2, done, 0.45)
    })
    dot.move(t, left)
    chord.set(g.at(0, 1), g.at(t, left), t > 0.05 ? 1 : 0)
  })
}
// Mg + 2 HCl → MgCl₂ + H₂: açığa çıkan gaz şırıngada toplanır.
const gasV = (s) => 60 * (1 - Math.exp(-s / 30))
const sec2 = (t) => 120 * t
function syringe(c) {
  glass(c, 8, [-36, -22, 0], 9, 20, blue)
  liquid(c, 8, [-36, -22, 0], 8.6, 14, aqua)
  const ribbon = c.box(9, [-36, -19, 2], [8, 1, 3], steel)
  c.tube(0, [[-36, -2, 0], [-36, 6, 0], [-14, 6, 0]], 0.6, steel)
  // Şırınga: yatay silindir
  const body = place(c, [-14, 6, 0], 1, [0, 0, -Math.PI / 2])
  glass(c, 10, [0, 0, 0], 4, 34, blue, body, 8, 0.2)
  const plunger = place(c, [0, 0, 0], 1, [0, 0, -Math.PI / 2])
  c.box(10, [0, 0, 0], [7.6, 1, 7.6], steel, null, plunger)
  c.tube(10, [[0, 0, 0], [0, 16, 0]], 0.6, steel, plunger)
  const rand = seeded(5)
  const bubbles = loop(14, () => ({ x: (rand() - 0.5) * 6, f: rand(), m: c.ball(11, [0, 0, 0], 0.7, white) }))
  const g = chart(c, 12, [14, -30, 0], 36, 24)
  g.plot(12, (u) => gasV(120 * u) / 60, rust, 0.45)
  const dot = g.dot(12, ink, 1.3)
  c.animate((t) => {
    const s = sec2(t),
      V = gasV(s)
    plunger.position.x = -13 + (V / 60) * 30
    ribbon.scale.x = Math.max(0.05, 1 - V / 62)
    const rate = Math.exp(-s / 30)
    bubbles.forEach(({ x, f, m }, i) => {
      const u = (f + 6 * t) % 1
      m.position.set(-36 + x * ribbon.scale.x, -18 + 14 * u, 3)
      show(m, i < 14 * rate + 0.5, 0.7)
    })
    dot.move(t, V / 60)
  })
}
// Renk değişimi: Br₂(suda) + HCOOH → 2 HBr + CO₂. Kahverengi renk zamanla açılır.
function color(c) {
  glass(c, 13, [-20, -20, 0], 14, 34, blue)
  const sol = liquid(c, 13, [-20, -20, 0], 13.4, 28, brown)
  const rand = seeded(9)
  const co2 = loop(16, () => ({ x: (rand() - 0.5) * 20, f: rand(), m: compound(c, 14, "CO2", [0, 0, 0], 0.35).group }))
  const g = chart(c, 15, [8, -20, 0], 40, 36)
  g.plot(15, (u) => conc(100 * u), brown, 0.45)
  const dot = g.dot(15, ink, 1.3)
  c.animate((t) => {
    const left = conc(sec(t))
    tint(sol, 0xf3efe2, brown, left)
    co2.forEach(({ x, f, m }, i) => {
      const u = (f + 4 * t) % 1
      m.position.set(-20 + x, -16 + 26 * u, 4)
      show(m, i < 16 * left + 1 && t > 0.02, 0.35)
    })
    dot.move(t, left)
  })
}

export default {
  sources: ["Kimya 11 · MEB ders kitabı · 1. tema, 1.2.2. Tepkime Hızı ve Hız Ölçüm Yöntemleri, s. 60–69"],
  parts: [
    ...closeup.parts,
    [1, "Hidrojen peroksit", "H₂O₂", "Derişim–zaman", "Tepken olduğu için zamanla azalır.", "Ortalama harcanma hızı = −Δ[H₂O₂] / Δt"],
    [2, "Su", "H₂O", "Derişim–zaman", "Ürün olarak oluşur.", "2 H₂O₂ → 2 H₂O + O₂"],
    [3, "Oksijen", "O₂", "Derişim–zaman", "Her 2 H₂O₂ molekülünden 1 O₂ oluşur.", "Oksijenin oluşma hızı H₂O₂'nin harcanma hızının yarısıdır."],
    [4, "Derişim–zaman grafiği", "mol/L ve s", "Derişim–zaman", "Tepken derişimi azalır, ürün derişimi artar.", "Tepkime ilerledikçe hız azalır: eğri yatıklaşır."],
    [5, "[H₂O₂]", "Tepken eğrisi", "Derişim–zaman", "Başlangıçta 1,0 mol/L.", "Eğim en büyük başlangıçtadır."],
    [6, "Oluşan su", "Δ[H₂O]", "Derişim–zaman", "Tepken harcandıkça artar.", "Tepken bitince tepkime durur."],
    [7, "Ortalama hız", "Kiriş", "Derişim–zaman", "İki an arasındaki derişim değişiminin süreye oranıdır.", "Birimi mol/(L·s)"],
    [8, "Asit çözeltisi", "HCl(suda)", "Gaz hacmi", "Magnezyumla tepkimeye girer.", "Mg(k) + 2 HCl(suda) → MgCl₂(suda) + H₂(g)"],
    [9, "Magnezyum şerit", "Mg(k)", "Gaz hacmi", "Tepkime ilerledikçe küçülür.", "Katı kütlesindeki azalma da hız ölçmekte kullanılabilir."],
    [10, "Gaz şırıngası", "Hacim ölçümü", "Gaz hacmi", "Açığa çıkan H₂ gazı pistonu iter.", "Gaz çıkışı olan tepkimelerde hız hacim değişimiyle ölçülür."],
    [11, "Hidrojen kabarcıkları", "H₂(g)", "Gaz hacmi", "Başta hızlı, sonra yavaş çıkar.", "Asit derişimi azaldıkça hız düşer."],
    [12, "Hacim–zaman grafiği", "mL ve s", "Gaz hacmi", "Eğim tepkime hızını gösterir.", "Eğri yataylaşınca tepkime bitmiştir."],
    [13, "Brom çözeltisi", "Br₂(suda)", "Renk değişimi", "Kahverengi brom harcandıkça renk açılır.", "Br₂(suda) + HCOOH(suda) → 2 HBr(suda) + CO₂(g)"],
    [14, "Karbon dioksit", "CO₂(g)", "Renk değişimi", "Gaz olarak çözeltiden ayrılır.", "Renk şiddeti spektrofotometreyle ölçülür."],
    [15, "Renk–zaman grafiği", "[Br₂]", "Renk değişimi", "Renk şiddeti brom derişimiyle orantılıdır.", "Renkli bir madde varsa hız renk değişiminden izlenebilir."],
  ],
  views: [
    closeup.view,
    {
      name: "Derişim–zaman",
      hash: "derisim",
      labels: [1, 2, 3, 4, 5, 6, 7],
      hint: "Tepkimeyi ilerlet.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.5],
      draw: concentration,
      caption: (t) => {
        const s = sec(t)
        return int(s) + " s · [H₂O₂] = " + num(conc(s), 2) + " mol/L" + (s > 1 ? " · H₂O₂ harcanma hızı (ortalama) = " + num((1 - conc(s)) / s, 4) + " mol/(L·s)" : "")
      },
    },
    {
      name: "Gaz hacmi",
      hash: "gaz",
      labels: [8, 9, 10, 11, 12],
      hint: "Magnezyumu asite at.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [1],
      draw: syringe,
      caption: (t) => int(sec2(t)) + " s · " + num(gasV(sec2(t)), 1) + " mL H₂",
    },
    {
      name: "Renk değişimi",
      hash: "renk",
      labels: [13, 14, 15],
      hint: "Rengin açılmasını izle.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.5],
      draw: color,
      caption: (t) => int(sec(t)) + " s · [Br₂] = " + num(conc(sec(t)) * 0.01, 4) + " mol/L",
    },
  ],
}
