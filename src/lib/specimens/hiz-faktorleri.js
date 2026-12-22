import { marble as closeup } from "./lab/bench.js"
import { crate, glass, liquid, flame, thermometer, chart, arrow, dashed, palette, seeded, bounce, mix, ease, span, clamp, exp, sqrt, sin, cos, tau, loop, num, int, show, place } from "./lab/kit.js"
import { energy } from "./lab/energy.js"
const { rust, blue, gold, ink, steel, green, red, plum, sky, white, aqua, cream, jade } = palette

// Kutudaki A ve B tanecikleri çarpıştıkça AB ürününe dönüşür. rate: birim zamanda dönüşme hızı.
function box(c, x, n, speed, rate, ids, seed) {
  const g = place(c, [x, 0, 0])
  crate(c, ids.box, [0, 0, 0], [34, 34, 14], 0.4, steel, g, false)
  const rand = seeded(seed)
  const items = loop(n, () => {
    const p = [rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1],
      a = rand() * tau
    return {
      p,
      a,
      A: c.ball(ids.a, [0, 0, 0], 1.6, blue, null, g),
      B: c.ball(ids.b, [0, 0, 0], 1.4, red, null, g),
      AB: c.group(g),
    }
  })
  items.forEach(({ AB }) => {
    c.ball(ids.ab, [-1.3, 0, 0], 1.6, blue, null, AB)
    c.ball(ids.ab, [1.3, 0, 0], 1.4, red, null, AB)
  })
  return (t) => {
    const s = speed * t
    const made = Math.round(n * (1 - exp(-rate * t)))
    items.forEach(({ p, a, A, B, AB }, i) => {
      const pa = [bounce(p[0] * 14 + s * cos(a), 14.5), bounce(p[1] * 14 + s * sin(a), 14.5), p[2] * 4]
      const pb = [bounce(-p[1] * 14 + s * cos(a + 2), 14.5), bounce(p[0] * 14 + s * sin(a + 2), 14.5), -p[2] * 4]
      A.position.set(...pa)
      B.position.set(...pb)
      AB.position.set(...pa)
      AB.rotation.z = s * 0.05 + i
      show(A, i >= made, 1.6)
      show(B, i >= made, 1.4)
      show(AB, i < made, 1)
    })
  }
}
const ids = { box: 1, a: 2, b: 3, ab: 4 }
function temperature(c) {
  const cold = box(c, -24, 12, 60, 0.7, ids, 3)
  const hot = box(c, 24, 12, 120, 2.8, { ...ids, box: 5 }, 3)
  flame(c, 6, [24, -24, 0]).set(1)
  c.animate((t) => {
    cold(t)
    hot(t)
  })
}
function concentration(c) {
  const low = box(c, -24, 6, 80, 0.6, { ...ids, box: 7 }, 8)
  const high = box(c, 24, 14, 80, 1.4, { ...ids, box: 8 }, 8)
  c.animate((t) => {
    low(t)
    high(t)
  })
}
// Katalizör tepkimeye farklı ve daha düşük enerjili bir yol açar; ΔH değişmez.
// Animasyon kolaylığı: katalizörlü yoldaki örnek tanecik t = 1 / 2,2 anında, katalizörsüz
// yoldaki t = 1 anında ürüne ulaşır. Altyazılar bu iki ana bağlıdır.
const speedup = 2.2
function catalyst(c) {
  const g = energy(c, 9, [-46, -24, 0], 92, 44)
  const slow = g.curve(10, 0.62, 0.15, 0.95, rust)
  const fast = g.curve(11, 0.62, 0.15, 0.78, jade)
  g.level(0, 0.62, 0, 0.5)
  arrow(c, 12, rust, 0.4).set(g.at(0.47, 0.62), g.at(0.47, 0.95))
  arrow(c, 13, jade, 0.4).set(g.at(0.53, 0.62), g.at(0.53, 0.78))
  const a = g.dot(10, rust, 1.6),
    b = g.dot(11, jade, 1.6)
  c.animate((t) => {
    const u = clamp(t * speedup)
    a.move(t, slow.E(t))
    b.move(u, fast.E(u))
  })
}
// Yüzey alanı: toz mermer, aynı kütledeki parça mermerden hızlı tepkime verir.
function surface(c) {
  const sides = [
    [-22, 14, 1],
    [22, 15, 4],
  ]
  const rand = seeded(12)
  const all = sides.map(([x, id, rate], k) => {
    glass(c, 0, [x, -20, 0], 13, 30, sky)
    liquid(c, 16, [x, -20, 0], 12.4, 24, aqua)
    if (k === 0) c.box(id, [x, -16, 1], [8, 7, 7], cream)
    else loop(40, () => c.box(id, [x + (rand() - 0.5) * 18, -19.2 + rand() * 1.2, 1 + (rand() - 0.5) * 10], [1.3, 1, 1.3], cream, [0, rand() * 3, 0]))
    const bubbles = loop(28, () => ({ dx: (rand() - 0.5) * (k ? 20 : 8), f: rand(), m: c.ball(17, [0, 0, 0], 0.8, white) }))
    return { x, rate, bubbles }
  })
  c.animate((t) =>
    all.forEach(({ x, rate, bubbles }) =>
      bubbles.forEach(({ dx, f, m }, i) => {
        const u = (f + 5 * t) % 1
        m.position.set(x + dx, -17 + 22 * u, 4)
        show(m, t > 0.02 && i < 7 * rate, 0.5 + 0.5 * u)
      }),
    ),
  )
}

export default {
  sources: ["Kimya 11 · MEB ders kitabı · 1. tema, 1.2.3–1.2.4. Tepkime Hızına Etki Eden Faktörler ve Hız Denklemi, s. 70–99"],
  parts: [
    ...closeup.parts,
    [1, "Soğuk kap", "25 °C", "Sıcaklık", "Tanecikler yavaş hareket eder, az sayıda etkin çarpışma olur.", "Sıcaklık artınca hız sabiti (k) büyür."],
    [2, "A tanecikleri", "Tepken", "Sıcaklık", "B ile etkin çarpışma yapınca AB oluşur.", "A + B → AB"],
    [3, "B tanecikleri", "Tepken", "Sıcaklık", "Kutuda gelişigüzel hareket eder.", "Hız = k[A][B]"],
    [4, "AB molekülleri", "Ürün", "Sıcaklık", "Etkin çarpışmaların ürünüdür.", "Ürün sayısının artış hızı tepkime hızını gösterir."],
    [5, "Sıcak kap", "Isıtılmış", "Sıcaklık", "Tanecikler hızlanır; enerjisi Ea'yı aşanların sayısı artar.", "Buzdolabı besinlerin bozulma tepkimelerini yavaşlatır."],
    [6, "Isıtıcı", "Bek alevi", "Sıcaklık", "Kaba ısı verir.", "Düdüklü tencerede yemek daha çabuk pişer."],
    [7, "Seyreltik", "Az tanecik", "Derişim", "Birim hacimdeki tanecik sayısı azdır; çarpışmalar seyrektir.", "Derişim artınca çarpışma sayısı artar."],
    [8, "Derişik", "Çok tanecik", "Derişim", "Tanecikler daha sık çarpışır.", "Hız = k[A]ᵐ[B]ⁿ; üsler deneyle bulunur."],
    [9, "Enerji diyagramı", "Katalizörlü ve katalizörsüz", "Katalizör", "Aynı tepkimenin iki farklı yolu.", "Katalizör tepkimeden değişmeden çıkar."],
    [10, "Katalizörsüz yol", "Yüksek Ea", "Katalizör", "Engel yüksek olduğu için tepkime yavaştır.", "2 H₂O₂ → 2 H₂O + O₂ kendiliğinden çok yavaştır."],
    [11, "Katalizörlü yol", "Düşük Ea", "Katalizör", "Katalizör daha düşük enerjili bir yol açar.", "MnO₂ veya katalaz enzimi H₂O₂'nin bozunmasını hızlandırır."],
    [12, "Ea (katalizörsüz)", "Yüksek engel", "Katalizör", "Tepkenlerden tepeye kadar olan enerji farkı.", "Katalizör ΔH'yi değiştirmez."],
    [13, "Ea (katalizörlü)", "Düşük engel", "Katalizör", "Daha çok tanecik engeli aşabilir.", "Arabalardaki katalitik konvertör zararlı gazları dönüştürür."],
    [14, "Parça mermer", "CaCO₃ parçası", "Yüzey alanı", "Asitle yalnızca dış yüzeyi temas eder.", "CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂"],
    [15, "Toz mermer", "Aynı kütle", "Yüzey alanı", "Temas yüzeyi çok daha büyüktür; tepkime hızlıdır.", "Un ve kömür tozu havada patlayıcı olabilir."],
    [16, "Hidroklorik asit", "HCl(suda)", "Yüzey alanı", "İki kapta da aynı derişim ve hacimdedir.", "Değiştirilen tek değişken yüzey alanıdır."],
    [17, "CO₂ kabarcıkları", "Gaz çıkışı", "Yüzey alanı", "Kabarcık sayısı tepkime hızını gösterir.", "Toz hâlindeki ilaçlar daha hızlı etki eder."],
  ],
  views: [
    closeup.view,
    {
      name: "Sıcaklık",
      hash: "sicaklik",
      labels: [1, 2, 3, 4, 5, 6],
      hint: "İki kaptaki ürün oluşumunu karşılaştır.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.4],
      draw: temperature,
      caption: (t) => "Soğuk kapta " + Math.round(12 * (1 - exp(-0.7 * t))) + ", sıcak kapta " + Math.round(12 * (1 - exp(-2.8 * t))) + " AB oluştu.",
    },
    {
      name: "Derişim",
      hash: "derisim",
      labels: [7, 8, 2, 3, 4],
      hint: "İki kaptaki ürün oluşumunu karşılaştır.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.4],
      draw: concentration,
      caption: () => "Hız = k[A][B]: derişim arttıkça birim zamandaki çarpışma sayısı artar.",
    },
    {
      name: "Katalizör",
      hash: "katalizor",
      labels: [9, 10, 11, 12, 13],
      hint: "İki yolu karşılaştır.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.5],
      draw: catalyst,
      caption: (t) =>
        t * speedup < 1
          ? "Katalizörlü yolun engeli daha düşük. Bu yoldaki tanecik ürüne önce ulaşacak."
          : t < 1
            ? "Katalizörlü yoldaki tanecik ürüne ulaştı; katalizörsüz yoldaki henüz ulaşmadı. ΔH ikisinde de aynı."
            : "İki yoldaki tanecik de ürüne ulaştı. Katalizör Ea'yı düşürerek birim zamanda engeli aşan tanecik sayısını artırır, ΔH'yi değiştirmez.",
    },
    {
      name: "Yüzey alanı",
      hash: "yuzey",
      labels: [14, 15, 16, 17],
      hint: "Mermeri asite at.",
      motion: "Zaman",
      eye: [0, 0.15, 1],
      samples: [0.5],
      draw: surface,
      caption: () => "Aynı kütlede toz mermer, parça mermerden çok daha hızlı CO₂ çıkarır.",
    },
  ],
}
