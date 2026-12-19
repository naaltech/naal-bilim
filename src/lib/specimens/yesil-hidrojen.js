import { fuel as closeup } from "./lab/environment.js"
import { glass, liquid, wire, flow, bulb, compound, atom, cylinder, place, palette, seeded, mix, ease, span, clamp, sin, cos, tau, loop, num, show } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, green, red, plum, sky, white, aqua, cream, copper, jade } = palette

// Güneş enerjisiyle suyun elektrolizi: 2 H₂O → 2 H₂ + O₂. Katotta iki kat hacimde H₂ toplanır.
function electrolysis(c) {
  // Güneş paneli
  const panel = place(c, [-40, 6, 0], 1, [0.5, 0, 0.25])
  c.box(1, [0, 0, 0], [22, 1, 16], 0x2b3e6b, null, panel)
  for (let i = -1; i <= 1; i++) c.box(1, [i * 7.3, 0.6, 0], [0.4, 0.3, 16], steel, null, panel)
  c.box(0, [-40, -10, 0], [1.4, 30, 1.4], steel)
  c.ball(0, [-48, 28, -6], 5, gold)
  // Elektroliz kabı
  glass(c, 2, [10, -26, 0], 24, 22, blue)
  liquid(c, 2, [10, -26, 0], 23.4, 18, aqua)
  const tubes = [
    [-2, 3, sky],
    [22, 4, red],
  ].map(([x, id, color]) => {
    glass(c, id, [x, -16, 0], 4.4, 34, steel, null, 8, 0.2)
    c.box(id, [x, -18, 0], [2, 6, 2], ink)
    const gas = cylinder(c, id, [x, 18, 0], 4, 1, 0xf4f7f8, null, 24)
    return { x, gas }
  })
  wire(c, 5, [[-34, 0, 0], [-26, 0, 0], [-26, 26, 0], [-2, 26, 0], [-2, 18, 0]], copper, 0.5)
  wire(c, 5, [[-34, -4, 0], [-30, -4, 0], [-30, 30, 0], [22, 30, 0], [22, 18, 0]], copper, 0.5)
  const rand = seeded(3)
  const bubbles = loop(24, (u, i) => ({ side: i % 3 === 0 ? 1 : 0, dx: (rand() - 0.5) * 4, f: rand(), m: c.ball(6, [0, 0, 0], 0.7, white) }))
  c.animate((t) => {
    tubes.forEach(({ gas }, i) => {
      const h = (i ? 7 : 14) * ease(t)
      gas.scale.y = Math.max(0.0001, h)
      gas.position.y = 18 - h
    })
    bubbles.forEach(({ side, dx, f, m }) => {
      const u = (f + 4 * t) % 1
      m.position.set((side ? 22 : -2) + dx, -14 + 30 * u, 3)
      show(m, t > 0.02 && 18 - 30 * u > 0, 0.7)
    })
  })
}
// Yakıt pili: H₂ anotta yükseltgenir, O₂ katotta indirgenir; ürün yalnızca sudur.
function fuelCell(c) {
  c.box(7, [-18, 0, 0], [18, 30, 10], 0x9fbfd6)
  c.box(8, [0, 0, 0], [4, 30, 10], cream)
  c.box(9, [18, 0, 0], [18, 30, 10], 0xe7c1b5)
  const light = bulb(c, 10, [0, 34, 0])
  wire(c, 11, [[-18, 15, 0], [-18, 26, 0], [-3, 26, 0], [-3, 30, 0]], copper, 0.6)
  wire(c, 11, [[18, 15, 0], [18, 26, 0], [3, 26, 0], [3, 30, 0]], copper, 0.6)
  const electrons = flow(c, 12, [[-18, 15, 1], [-18, 26, 1], [-3, 26, 1], [3, 26, 1], [18, 26, 1], [18, 15, 1]], 10, gold, 0.9)
  const rand = seeded(7)
  const h2 = loop(5, (u) => ({ f: u, y: (rand() - 0.5) * 20, g: compound(c, 13, "H2", [0, 0, 0], 0.5).group }))
  const o2 = loop(3, (u) => ({ f: u, y: (rand() - 0.5) * 20, g: compound(c, 14, "O2", [0, 0, 0], 0.5).group }))
  const protons = loop(6, (u) => ({ f: u, y: (rand() - 0.5) * 22, m: c.ball(15, [0, 0, 0], 1, red) }))
  const water = loop(4, (u) => ({ f: u, y: -6 + (rand() - 0.5) * 10, g: compound(c, 16, "H2O", [0, 0, 0], 0.45).group }))
  c.animate((t) => {
    electrons(t * 3)
    light.set(0.8)
    h2.forEach(({ f, y, g }) => g.position.set(-40 + 16 * ((f + 2 * t) % 1), y, 6))
    o2.forEach(({ f, y, g }) => g.position.set(40 - 16 * ((f + 2 * t) % 1), y, 6))
    protons.forEach(({ f, y, m }) => m.position.set(-10 + 20 * ((f + 3 * t) % 1), y, 6))
    water.forEach(({ f, y, g }) => g.position.set(28 + 4 * ((f + t) % 1), y - 18 * ((f + 2 * t) % 1), 6))
  })
}

export default {
  sources: ["Kimya 11 · MEB ders kitabı · 3. tema, 3.1.1. Yeşil Hidrojen ve Yakıt Pilleri, s. 285–295"],
  parts: [
    ...closeup.parts,
    [1, "Güneş paneli", "Yenilenebilir enerji", "Elektroliz", "Güneş ışığından elektrik üretir.", "Yenilenebilir elektrikle üretilen hidrojene yeşil hidrojen denir."],
    [2, "Elektroliz kabı", "Su ve elektrolit", "Elektroliz", "Elektrik akımı suyu bileşenlerine ayırır.", "2 H₂O(s) → 2 H₂(g) + O₂(g)"],
    [3, "Hidrojen tüpü", "Katot (−)", "Elektroliz", "Katotta H₂ gazı toplanır; hacmi O₂'nin iki katıdır.", "4 H₂O + 4e⁻ → 2 H₂ + 4 OH⁻"],
    [4, "Oksijen tüpü", "Anot (+)", "Elektroliz", "Anotta O₂ gazı toplanır.", "4 OH⁻ → O₂ + 2 H₂O + 4e⁻"],
    [5, "Kablolar", "Elektrik akımı", "Elektroliz", "Paneli elektrotlara bağlar.", "Fosil yakıtlardan üretilen hidrojene gri hidrojen denir."],
    [6, "Gaz kabarcıkları", "H₂ ve O₂", "Elektroliz", "Elektrot yüzeylerinde oluşur.", "Hidrojen depolanıp taşınabilir bir enerji kaynağıdır."],
    [7, "Anot bölmesi", "H₂ girişi", "Yakıt pili", "Hidrojen elektron vererek H⁺ iyonuna dönüşür.", "2 H₂ → 4 H⁺ + 4e⁻"],
    [8, "Zar", "Proton geçirgen", "Yakıt pili", "Yalnızca H⁺ iyonlarının geçmesine izin verir.", "Elektronlar dış devreden dolaşmak zorundadır."],
    [9, "Katot bölmesi", "O₂ girişi", "Yakıt pili", "Oksijen, elektron ve H⁺ ile birleşip su oluşturur.", "O₂ + 4 H⁺ + 4e⁻ → 2 H₂O"],
    [10, "Ampul", "Elektrik enerjisi", "Yakıt pili", "Dış devredeki elektron akışıyla yanar.", "Toplam: 2 H₂ + O₂ → 2 H₂O + elektrik enerjisi"],
    [11, "Dış devre", "Kablolar", "Yakıt pili", "Elektronları anottan katoda taşır.", "Yakıt pilleri otobüs ve gemilerde kullanılır."],
    [12, "Elektronlar", "e⁻", "Yakıt pili", "Anottan katoda akar.", "Kimyasal enerji doğrudan elektriğe dönüşür."],
    [13, "Hidrojen", "H₂", "Yakıt pili", "Yakıt olarak sürekli verilir.", "Pil biter ama yakıt pili yakıt verildikçe çalışır."],
    [14, "Oksijen", "O₂", "Yakıt pili", "Havadan alınır.", "Yanma olmadan enerji elde edilir."],
    [15, "Protonlar", "H⁺", "Yakıt pili", "Zardan geçerek katoda ulaşır.", "Zar polimer elektrolittir."],
    [16, "Su", "H₂O", "Yakıt pili", "Tek atık üründür.", "Karbon dioksit salımı yoktur."],
  ],
  views: [
    closeup.view,
    {
      name: "Elektroliz",
      hash: "elektroliz",
      labels: [1, 2, 3, 4, 5, 6],
      hint: "Güneş enerjisiyle suyu ayrıştır.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [1],
      draw: electrolysis,
      caption: (t) => "H₂ : O₂ hacim oranı 2 : 1 · toplanan H₂ " + num(40 * ease(t), 1) + " mL, O₂ " + num(20 * ease(t), 1) + " mL",
    },
    {
      name: "Yakıt pili",
      hash: "yakit-pili",
      labels: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
      hint: "Yakıt pilinin çalışmasını izle.",
      motion: "Zaman",
      eye: [0, 0.05, 1],
      samples: [0.5],
      draw: fuelCell,
      caption: () => "2 H₂(g) + O₂(g) → 2 H₂O(s) + elektrik enerjisi",
    },
  ],
}
