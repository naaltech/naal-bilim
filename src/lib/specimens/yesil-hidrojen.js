import { show as present } from "./biyoloji/forms.js"
import { finish } from "./lab/materials.js"
import { Vector3 } from "three"
import { fuel as closeup } from "./lab/environment.js"
import { glass, liquid, wire, flow, bulb, compound, cylinder, place, palette, seeded, ease, loop, num } from "./lab/kit.js"
const { blue, gold, ink, steel, red, white, aqua, cream, copper } = palette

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
  const tubes = [-2, 22].map((x, i) => {
    const id = 3 + i
    const tube = glass(c, id, [x, 18, 0], 4.4, 34, steel, null, 8, 0.2)
    tube.rotation.z = Math.PI
    c.box(id, [x, -18, 0], [2, 6, 2], ink)
    const gas = cylinder(c, id, [x, 18, 0], 4, 1, 0xf4f7f8, null, 24)
    const water = liquid(c, id, [x, -16, 0], 4, 34, aqua)
    // Panelin iki ayrı klemensinden kabın ağzını aşarak elektrotlara in.
    const terminal = c.ball(5, [i ? -6 : 6, 0, 7], 0.9, copper, null, panel)
    const start = terminal.getWorldPosition(new Vector3()).toArray()
    const height = i ? 29 : 24
    const side = x + (i ? 7 : -7)
    wire(c, 5, [start, [start[0], height, start[2]], [side, height, 0],
      [side, -21, 0], [x, -21, 0]], copper, 0.5)
    return { x, gas, water }
  })
  const rand = seeded(3)
  const bubbles = loop(24, (u, i) => ({ side: i % 3 === 0 ? 1 : 0, dx: (rand() - 0.5) * 4, f: rand(), m: c.ball(6, [0, 0, 0], 0.7, white) }))
  c.animate((t) => {
    tubes.forEach(({ gas, water }, i) => {
      const h = (i ? 7 : 14) * ease(t)
      gas.scale.y = Math.max(0.0001, h)
      gas.position.y = 18 - h
      water.level(34 - h)
    })
    bubbles.forEach(({ side, dx, f, m }) => {
      const u = (f + 4 * t) % 1
      const { x, gas } = tubes[side]
      m.position.set(x + dx, -15 + (gas.position.y + 15) * u, 2)
      present(m, t > 0.02)
    })
  })
}
// Yakıt pili: H₂ anotta yükseltgenir, O₂ katotta indirgenir; ürün yalnızca sudur.
const connected = (t) => t >= 0.1
function fuelCell(c) {
  finish(c.box(7, [-13, 0, 0], [22, 30, 10], 0x9fbfd6), "enamel", 0.4)
  finish(c.box(8, [0, 0, 0], [4, 30, 10], cream), "enamel", 0.35)
  finish(c.box(9, [13, 0, 0], [22, 30, 10], 0xe7c1b5), "enamel", 0.4)
  const light = bulb(c, 10, [0, 34, 0])
  const left = [[-18, 15, 0], [-18, 26, 0], [-13, 26, 0]]
  const contact = [[-7, 26, 0], [-1.4, 26, 0], light.path[0]]
  const right = [light.path.at(-1), [1.4, 26, 0], [18, 26, 0], [18, 15, 0]]
  const lever = c.tube(11, [[0, 0, 0], [6, 0, 0]], 0.6, copper)
  lever.position.set(...left.at(-1))
  for (const path of [left, contact, right]) wire(c, 11, path, copper, 0.6)
  const path = [...left, ...contact, ...light.path.slice(1, -1), ...right]
  const electrons = flow(c, 12, path, 10, gold, 0.9)
  const rand = seeded(7)
  const h2 = loop(6, (u) => ({ f: u, y: (rand() - 0.5) * 20, g: compound(c, 13, "H2", [0, 0, 0], 0.5).group }))
  const o2 = loop(3, (u) => ({ f: u, y: (rand() - 0.5) * 20, g: compound(c, 14, "O2", [0, 0, 0], 0.5).group }))
  const protons = loop(6, (u) => ({ f: u, y: (rand() - 0.5) * 22, m: c.ball(15, [0, 0, 0], 1, red) }))
  const water = loop(6, (u) => ({ f: u, y: -6 + (rand() - 0.5) * 10, g: compound(c, 16, "H2O", [0, 0, 0], 0.45).group }))
  c.animate((t) => {
    const on = connected(t)
    const time = Math.max(0, t - 0.1)
    lever.rotation.z = on ? 0 : 0.7
    electrons(time * 3, on)
    light.set(on ? 0.8 : 0)
    h2.forEach(({ f, y, g }) => g.position.set(-40 + 20 * ((f + 2 * time) % 1), y, 0))
    o2.forEach(({ f, y, g }) => g.position.set(40 - 20 * ((f + 2 * time) % 1), y, 0))
    protons.forEach(({ f, y, m }) => {
      m.position.set(-18 + 36 * ((f + 3 * time) % 1), y, 0)
      present(m, on)
    })
    water.forEach(({ f, y, g }) => {
      const u = (f + 2 * time) % 1
      g.position.set(20 + 12 * u, y - 18 * u, 0)
      present(g, on)
    })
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
    [11, "Dış devre", "Kablolar ve anahtar", "Yakıt pili", "Elektronları anottan katoda taşır.", "Yakıt pilleri otobüs ve gemilerde kullanılır."],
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
      inspectAt: { 6: 0.5 },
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
      inspectAt: { 12: 0.6, 15: 0.6, 16: 0.6 },
      labels: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
      hint: "Yakıt pilinin çalışmasını izle.",
      motion: "Zaman",
      eye: [0, 0.05, 1],
      samples: [0.5],
      draw: fuelCell,
      caption: (t) => connected(t) ? "2 H₂(g) + O₂(g) → 2 H₂O(s) + elektrik enerjisi ve ısı" : "Anahtar açık. Akım geçmez ve ampul yanmaz.",
    },
  ],
}
