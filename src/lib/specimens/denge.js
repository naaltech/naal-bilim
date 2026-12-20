import { finish } from "./lab/materials.js"
import { dimer as closeup } from "./lab/molecular.js"
import { compound, crate, chart, glass, tint, palette, seeded, bounce, mix, exp, sin, cos, tau, loop, num, show } from "./lab/kit.js"
const { rust, ink, steel, plum, sky, brown } = palette

// N₂O₄(g) ⇌ 2 NO₂(g), 100 °C, Kc = 0,36. Başlangıç: 0,10 M N₂O₄ → dengede 0,04 M N₂O₄ ve 0,12 M NO₂.
const Kc = 0.36
// Zaman çubuğunun sonu denge durumunu temsil eder.
const progress = (t) => (1 - exp(-7 * t)) / (1 - exp(-7))
const x = (t) => 0.06 * progress(t)
const n2o4 = (t) => 0.1 - x(t),
  no2 = (t) => 2 * x(t)
const quotient = (t) => no2(t) ** 2 / n2o4(t)
const balanced = (t) => Math.abs(quotient(t) - Kc) < 1e-10
function dynamic(c) {
  crate(c, 0, [-28, 0, 0], [40, 40, 16], 0.4, steel, null, false)
  const rand = seeded(11)
  // 10 N₂O₄ molekülü: her ayrışan molekül 2 NO₂ olur. Dengede bile bazıları ayrışır, bazıları birleşir.
  const items = loop(10, (u, i) => {
    const p = [rand() * 2 - 1, rand() * 2 - 1],
      a = rand() * tau
    const go = (t, o = 0) => [-28 + bounce(p[0] * 13 + 70 * t * cos(a + o), 13), bounce(p[1] * 13 + 70 * t * sin(a + o), 13), 0]
    return { i, go, whole: compound(c, 1, "N2O4", [0, 0, 0], 0.42).group, halves: [compound(c, 2, "NO2", [0, 0, 0], 0.42).group, compound(c, 2, "NO2", [0, 0, 0], 0.42).group] }
  })
  const g = chart(c, 3, [4, -20, 0], 44, 40)
  g.plot(4, (u) => n2o4(u) / 0.14, plum, 0.5)
  g.plot(5, (u) => no2(u) / 0.14, brown, 0.5)
  const d1 = g.dot(4, ink, 1.3),
    d2 = g.dot(5, ink, 1.3)
  c.animate((t) => {
    const split = Math.round(10 * (x(t) / 0.1))
    // Dengede hangi moleküllerin ayrışık olduğu zamanla değişir (dinamik denge).
    const shift = Math.floor(t * 12) % 10
    items.forEach(({ i, go, whole, halves }) => {
      const j = (i + (t > 0.5 ? shift : 0)) % 10
      const apart = j < split
      const p = go(t)
      whole.position.set(...p)
      whole.rotation.z = tau * t + i
      show(whole, !apart, 0.42)
      halves.forEach((h, k) => {
        const q = go(t, k ? 2 : -2)
        h.position.set(mix(p[0], q[0], 0.3), mix(p[1], q[1], 0.3) + (k ? 3 : -3), 2)
        h.rotation.z = -tau * t + k
        show(h, apart, 0.42)
      })
    })
    d1.move(t, n2o4(t) / 0.14)
    d2.move(t, no2(t) / 0.14)
  })
}
// İleri ve geri tepkime hızları eşitlenince denge kurulur.
const forward = (t) => 9 * n2o4(t)
const backward = (t) => 9 * no2(t) ** 2 / Kc
function rates(c) {
  const g = chart(c, 6, [-40, -22, 0], 80, 44)
  g.plot(7, forward, rust, 0.55)
  g.plot(8, backward, sky, 0.55)
  const a = g.dot(7, ink, 1.4),
    b = g.dot(8, ink, 1.4)
  c.animate((t) => {
    a.move(t, forward(t))
    b.move(t, backward(t))
  })
}
// Kapalı kaplarda renk: denge kurulunca renk değişmez.
function color(c) {
  for (const [id, xx, initial] of [[9, -24, 0], [10, 24, 1]]) {
    finish(c.ball(id, [xx, -6, 0], 13, 0xe9e4da), "glass", 0.12)
    finish(c.tube(id, [[xx, 6, 0], [xx, 18, 0]], 3.4, 0xe9e4da), "glass", 0.18)
    c.box(11, [xx, 19, 0], [8, 3, 8], ink)
    const gas = finish(c.ball(id, [xx, -6, 0], 12.6, brown), "solution", 0.36)
    // Beş N₂O₄ eşdeğeri. Dengedeki %60 ayrışma iki kapta da tam sayıda molekül verir.
    const pairs = loop(5, (u) => ({
      angle: tau * u,
      dimer: compound(c, id, "N2O4", [0, 0, 0], 0.32).group,
      monomers: loop(2, () => compound(c, id, "NO2", [0, 0, 0], 0.32).group),
    }))
    c.animate((t) => {
      const fraction = mix(initial, 0.6, progress(t))
      tint(gas, 0xfaf8ef, brown, fraction)
      pairs.forEach(({ angle, dimer, monomers }, i) => {
        const a = angle + t * 2
        const split = i < Math.round(5 * fraction)
        dimer.position.set(xx + 7 * cos(a), -6 + 7 * sin(a), 2 * sin(3 * a))
        dimer.rotation.z = a
        show(dimer, !split, 0.32)
        monomers.forEach((m, j) => {
          const r = j ? 8.7 : 4.6
          m.position.set(xx + r * cos(a + j * 0.55), -6 + r * sin(a + j * 0.55), j ? 2 : -2)
          m.rotation.z = a + j
          show(m, split, 0.32)
        })
      })
    })
  }
}

export default {
  sources: ["Kimya 11 · MEB ders kitabı · 2. tema, 2.1.1–2.1.4. Fiziksel ve Kimyasal Denge, Denge Sabiti, s. 121–156"],
  parts: [
    ...closeup.parts,
    [1, "Diazot tetraoksit", "N₂O₄, renksiz", "Dinamik denge", "Ayrışarak iki NO₂ molekülü oluşturur.", "N₂O₄(g) ⇌ 2 NO₂(g)"],
    [2, "Azot dioksit", "NO₂, kahverengi", "Dinamik denge", "İki NO₂ birleşerek yeniden N₂O₄ oluşturur.", "Dengede ileri ve geri tepkimeler durmadan sürer."],
    [3, "Derişim–zaman grafiği", "mol/L", "Dinamik denge", "Derişimler değişmez hâle gelince denge kurulmuştur.", "Denge derişimleri eşit olmak zorunda değildir."],
    [4, "[N₂O₄]", "0,10 → 0,04 M", "Dinamik denge", "Başlangıçta yalnızca N₂O₄ vardır.", "Kc = [NO₂]² / [N₂O₄]"],
    [5, "[NO₂]", "0 → 0,12 M", "Dinamik denge", "Dengede NO₂ derişimi sabit kalır.", "Kc = 0,12² / 0,04 = 0,36 (100 °C)"],
    [6, "Hız–zaman grafiği", "İleri ve geri hız", "Hızların eşitlenmesi", "Denge, iki hızın eşitlendiği andır.", "Kc = k(ileri) / k(geri)"],
    [7, "İleri tepkime hızı", "N₂O₄ → 2 NO₂", "Hızların eşitlenmesi", "N₂O₄ azaldıkça yavaşlar.", "Hız(ileri) = k₁[N₂O₄]"],
    [8, "Geri tepkime hızı", "2 NO₂ → N₂O₄", "Hızların eşitlenmesi", "NO₂ arttıkça hızlanır.", "Hız(geri) = k₂[NO₂]²"],
    [9, "Saf N₂O₄ ile başlayan kap", "Renksizden kahverengiye", "Renk", "NO₂ oluştukça renk koyulaşır.", "Denge iki yönden de kurulabilir."],
    [10, "Saf NO₂ ile başlayan kap", "Koyudan açığa", "Renk", "NO₂ birleştikçe renk açılır.", "Bu iki kapta sıcaklık, hacim ve toplam azot miktarı aynıdır."],
    [11, "Tıpa", "Kapalı sistem", "Renk", "Denge yalnızca kapalı sistemde kurulur.", "Makroskobik özellikler (renk, basınç) sabitleşir."],
  ],
  views: [
    closeup.view,
    {
      name: "Dinamik denge",
      hash: "dinamik",
      labels: [1, 2, 3, 4, 5],
      hint: "Dengenin kurulmasını izle.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.5],
      draw: dynamic,
      caption: (t) => {
        const q = quotient(t)
        const relation = balanced(t) ? " = Kc" : Math.abs(q - Kc) < 0.0005 ? " ≈ Kc" : " < Kc"
        return "[N₂O₄] = " + num(n2o4(t), 3) + " M · [NO₂] = " + num(no2(t), 3) +
          " M · Qc = " + num(q, 3) + relation + " (" + num(Kc, 3) + ")"
      },
    },
    {
      name: "Hızların eşitlenmesi",
      hash: "hizlar",
      labels: [6, 7, 8],
      hint: "İki hızı karşılaştır.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.5],
      draw: rates,
      caption: (t) => (balanced(t) ? "İleri hız = geri hız: denge kuruldu." : "İleri tepkime hâlâ geri tepkimeden hızlı."),
    },
    {
      name: "Renk",
      hash: "renk",
      labels: [9, 10, 11],
      hint: "İki kabı karşılaştır.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      draw: color,
      caption: (t) => (balanced(t) ? "İki kapta da 2 N₂O₄ ve 6 NO₂ var. Renkler aynı." : "Aynı sıcaklık ve hacimde, eşit sayıda azot atomuyla iki yönden dengeye yaklaşılıyor."),
    },
  ],
}
