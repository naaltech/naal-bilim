import { dimer as closeup } from "./lab/molecular.js"
import { compound, crate, chart, glass, tint, palette, seeded, bounce, mix, ease, span, clamp, exp, sin, cos, tau, loop, num, int, show, place } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, green, red, plum, sky, white, brown, cream } = palette

// N₂O₄(g) ⇌ 2 NO₂(g), 100 °C, Kc = 0,36. Başlangıç: 0,10 M N₂O₄ → dengede 0,04 M N₂O₄ ve 0,12 M NO₂.
const x = (t) => 0.06 * (1 - exp(-7 * t))
const n2o4 = (t) => 0.1 - x(t),
  no2 = (t) => 2 * x(t)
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
const forward = (t) => 0.9 * mix(1, 0.4, 1 - exp(-7 * t)) // ∝ [N₂O₄]; dengede ikisi de 0,36
const backward = (t) => 0.9 * 0.4 * (1 - exp(-7 * t)) ** 2 // ∝ [NO₂]²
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
  const flasks = [
    [9, -24, 0.1, 0],
    [10, 24, 0, 0.2],
  ].map(([id, xx, a0, b0]) => {
    c.ball(id, [xx, -6, 0], [13, 13, 13], 0xe9e4da)
    c.tube(id, [[xx, 6, 0], [xx, 18, 0]], 3.4, 0xe9e4da)
    c.box(11, [xx, 19, 0], [8, 3, 8], ink)
    const rand = seeded(id)
    const mols = loop(6, (u, i) => ({ p: [rand() * 2 - 1, rand() * 2 - 1], a: rand() * tau, g: compound(c, id, i % 2 ? "NO2" : "N2O4", [0, 0, 0], 0.3).group }))
    return { m: c.ball(id, [xx, -6, 6], [9, 9, 8], brown), a0, b0, xx, mols }
  })
  c.animate((t) => {
    flasks.forEach(({ xx, mols }) =>
      mols.forEach(({ p, a, g }, i) => {
        g.position.set(xx + bounce(p[0] * 6 + 30 * t * cos(a), 6), -6 + bounce(p[1] * 6 + 30 * t * sin(a), 6), 14)
        g.rotation.z = tau * t + i
      }),
    )
    // Biri saf N₂O₄ ile, diğeri saf NO₂ ile başlar; ikisi aynı dengeye ulaşır.
    const k = 1 - exp(-7 * t)
    const [A, B] = flasks
    tint(A.m, 0xf1ede2, brown, (no2(t) / 0.12) * 0.75)
    tint(B.m, 0xf1ede2, brown, mix(1, 0.75, k))
  })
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
    [10, "Saf NO₂ ile başlayan kap", "Koyudan açığa", "Renk", "NO₂ birleştikçe renk açılır.", "Aynı sıcaklıkta iki kap aynı renge ulaşır."],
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
      caption: (t) => "[N₂O₄] = " + num(n2o4(t), 3) + " M · [NO₂] = " + num(no2(t), 3) + " M · Qc = " + (n2o4(t) ? num(no2(t) ** 2 / n2o4(t), 3) : "0") + (t > 0.7 ? " = Kc" : ""),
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
      caption: (t) => (Math.abs(forward(t) - backward(t)) < 0.01 ? "İleri hız = geri hız: denge kuruldu." : "İleri tepkime hâlâ geri tepkimeden hızlı."),
    },
    {
      name: "Renk",
      hash: "renk",
      labels: [9, 10, 11],
      hint: "İki kabı karşılaştır.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      draw: color,
      caption: (t) => (t > 0.7 ? "İki kap aynı dengeye ulaştı: renkler aynı." : "Tepkimeler dengeye doğru ilerliyor."),
    },
  ],
}
