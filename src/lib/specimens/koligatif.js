import { osmosis as closeup } from "./lab/bench.js"
import { glass, liquid, flame, chart, place, palette, seeded, clamp, loop, show, num, span } from "./lab/kit.js"
const { rust, blue, gold, ink, aqua, white, iris, sky } = palette

// 1 molal NaCl (i = 2): kaynama noktası 0,52 × 2 = 1,04 °C yükselir, donma noktası 1,86 × 2 = 3,72 °C düşer.
const Tb = 101.04,
  Tf = -3.72
const heat = (t, top) => Math.min(top, 20 + 110 * t)
function boiling(c) {
  const rigs = [
    [1, -36, aqua, 100],
    [2, -12, sky, Tb],
  ].map(([id, x, color, top]) => {
    glass(c, 0, [x, -18, 0], 9, 24, blue)
    liquid(c, id, [x, -18, 0], 8.6, 18, color)
    flame(c, 4, [x, -26, 0]).set(1)
    const rand = seeded(id)
    const bubbles = loop(8, () => ({ dx: (rand() - 0.5) * 12, f: rand(), m: c.ball(0, [0, 0, 0], 1, white) }))
    if (id === 2) loop(10, () => c.ball(2, [x + (rand() - 0.5) * 14, -16 + rand() * 15, 2 + rand() * 5], 0.8, iris))
    return { x, top, bubbles }
  })
  const g = chart(c, 3, [6, -20, 0], 44, 40)
  // y: 20–105 °C
  const y = (T) => (T - 20) / 85
  g.plot(3, (u) => y(heat(u, 100)), blue, 0.45)
  g.plot(3, (u) => y(heat(u, Tb)), rust, 0.45)
  const dots = [g.dot(3, blue, 1.4), g.dot(3, rust, 1.4)]
  c.animate((t) => {
    rigs.forEach(({ x, top, bubbles }, i) => {
      const T = heat(t, top)
      bubbles.forEach(({ dx, f, m }) => {
        const u = (f + 5 * t) % 1
        m.position.set(x + dx, -17 + 17 * u, 2)
        show(m, T >= top, 0.6 + 0.6 * u)
      })
      dots[i].move(t, y(T))
    })
  })
}
// Donma: saf su 0 °C'de, tuzlu su −3,72 °C'de donar.
// Donan su tuzu sıvıda bırakır. Örnek süreçte suyun en çok %40’ı donar.
const iceFraction = (t, onset) => 0.4 * span(t, (15 - onset) / 40, 1)
const cool = (t, onset) => Math.max(onset / (1 - iceFraction(t, onset)), 15 - 40 * t)
function freezing(c) {
  const rigs = [
    [5, -36, aqua, 0],
    [6, -12, sky, Tf],
  ].map(([id, x, color, bottom]) => {
    glass(c, 0, [x, -18, 0], 9, 24, blue)
    liquid(c, id, [x, -18, 0], 8.6, 18, color)
    const rand = seeded(id + 4)
    const ice = loop(12, () => c.box(id, [x + (rand() - 0.5) * 12, -2 + rand() * 1.5, 1 + rand() * 5], [3, 1.6, 3], white, [rand(), rand(), 0]))
    return { bottom, ice }
  })
  const g = chart(c, 7, [6, 0, 0], 44, 20, ink, null, { below: true })
  const y = (T) => T / 15
  g.plot(7, (u) => y(cool(u, 0)), blue, 0.45)
  g.plot(7, (u) => y(cool(u, Tf)), rust, 0.45)
  const dots = [g.dot(7, blue, 1.4), g.dot(7, rust, 1.4)]
  c.animate((t) => {
    rigs.forEach(({ bottom, ice }, i) => {
      const T = cool(t, bottom)
      const frozen = iceFraction(t, bottom) / 0.4
      ice.forEach((m, k) => show(m, T <= bottom && k < 12 * frozen, 1))
      dots[i].move(t, y(T))
    })
  })
}
// Yollara tuz serpilir: tuzlu suyun donma noktası düştüğü için buz erir.
function road(c) {
  c.box(0, [0, -4, 0], [100, 4, 30], ink)
  const rand = seeded(19)
  const ice = loop(40, () => c.box(8, [(rand() - 0.5) * 90, -1.4, (rand() - 0.5) * 24], [6, 1.2, 5], 0xe6f2f6, [0, rand() * 3, 0]))
  const salt = loop(60, () => ({ p: [(rand() - 0.5) * 90, (rand() - 0.5) * 24], f: rand(), m: c.box(9, [0, 0, 0], [0.9, 0.9, 0.9], white) }))
  const truck = place(c, [-60, 4, -22])
  c.box(10, [0, 0, 0], [16, 10, 10], gold, null, truck)
  c.box(10, [10, -1, 0], [6, 8, 10], rust, null, truck)
  c.animate((t) => {
    truck.position.x = -60 + 120 * t
    salt.forEach(({ p, f, m }) => {
      const fall = clamp((truck.position.x - p[0]) / 10)
      m.position.set(p[0], 12 - 13 * fall, p[1])
      show(m, truck.position.x > p[0] - 4, 1)
    })
    ice.forEach((m, i) => {
      const x = m.position.x
      const melt = clamp((truck.position.x - x - 10) / 30)
      m.scale.set(1 - 0.85 * melt, 1 - 0.7 * melt, 1 - 0.85 * melt)
    })
  })
}

export default {
  sources: ["Kimya 10 · MEB ders kitabı · 2. tema, 2.1.8. Koligatif Özellikler, s. 200–206"],
  parts: [
    ...closeup.parts,
    [1, "Saf su", "100 °C'de kaynar", "Kaynama noktası", "Deniz seviyesinde 100 °C'de kaynar.", "Kaynarken sıcaklık sabit kalır."],
    [2, "Tuzlu su", "1 molal NaCl", "Kaynama noktası", "Çözünen tanecikler buhar basıncını düşürür; kaynama noktası yükselir.", "ΔTk = Kk · m · i = 0,52 × 1 × 2 = 1,04 °C"],
    [3, "Isınma grafiği", "Sıcaklık–zaman", "Kaynama noktası", "Model buharlaşma ile derişim değişimini ihmal eder. Tuzlu su daha yüksek sıcaklıkta kaynamaya başlar.", "Koligatif özellikler tanecik sayısına bağlıdır, cinsine bağlı değildir."],
    [4, "Isıtıcı", "Bek alevi", "Kaynama noktası", "İki kabı aynı hızla ısıtır.", "Makarna suyuna tuz eklemek kaynama noktasını çok az yükseltir."],
    [5, "Saf su buzu", "0 °C", "Donma noktası", "Saf su 0 °C'de donar.", "Donarken sıcaklık sabit kalır."],
    [6, "Tuzlu su", "İlk buz −3,72 °C", "Donma noktası", "Çözünen tanecikler donmayı zorlaştırır.", "ΔTd = Kd · m · i = 1,86 × 1 × 2 = 3,72 °C"],
    [7, "Soğuma grafiği", "Sıcaklık–zaman", "Donma noktası", "Buz oluştukça kalan sıvı tuzca zenginleşir ve donma sıcaklığı düşer.", "Modelin sonunda başlangıçtaki suyun %40’ı buz hâlindedir."],
    [8, "Buz", "Yol yüzeyi", "Yollara tuz", "Tuz serpilen buzun yüzeyinde tuzlu su oluşur.", "Tuzlu suyun donma noktası düşük olduğundan buz erir."],
    [9, "Tuz taneleri", "NaCl veya CaCl₂", "Yollara tuz", "Kışın karayollarına serpilir.", "CaCl₂ üç iyona ayrıştığı için daha etkilidir."],
    [10, "Tuzlama aracı", "Kamyon", "Yollara tuz", "Yola tuz serper.", "Antifriz de aynı ilkeyle motor suyunun donmasını önler."],
  ],
  views: [
    closeup.view,
    {
      name: "Kaynama noktası",
      hash: "kaynama",
      labels: [1, 2, 3, 4],
      hint: "İki kabı ısıt.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.85],
      draw: boiling,
      caption: (t) => "Saf su " + num(heat(t, 100), 2) + " °C · tuzlu su " + num(heat(t, Tb), 2) + " °C",
    },
    {
      name: "Donma noktası",
      hash: "donma",
      labels: [5, 6, 7],
      hint: "İki kabı soğut.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.8],
      draw: freezing,
      caption: (t) => "Saf su " + num(cool(t, 0), 2) + " °C · tuzlu su " + num(cool(t, Tf), 2) + " °C · İdeal çözeltide ilk buz −3,72 °C’de oluşur.",
    },
    {
      name: "Yollara tuz",
      hash: "yol",
      labels: [8, 9, 10],
      hint: "Buzlu yola tuz serp.",
      motion: "Zaman",
      eye: [0, 0.6, 1],
      samples: [0.7],
      draw: road,
      caption: () => "Tuz, buzun erime sıcaklığını düşürür; −5 °C'deki yolda buz erir.",
    },
  ],
}
