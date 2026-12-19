import { glass, liquid, cylinder, chart, dashed, tint, place, palette, seeded, mix, ease, span, clamp, sin, tau, loop, num, show, log10 } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, green, red, plum, sky, white, aqua, cream, pink } = palette

// 25 mL 0,1 M asit, 0,1 M NaOH ile titre edilir. V: eklenen baz (0–50 mL).
const V = (t) => 50 * t
function strongPH(v) {
  const acid = 2.5 - 0.1 * v
  if (Math.abs(acid) < 1e-9) return 7
  return acid > 0 ? -log10(acid / (25 + v)) : 14 + log10(-acid / (25 + v))
}
const Ka = 1.8e-5
function weakPH(v) {
  if (v < 1e-6) return 0.5 * (-log10(Ka) - log10(0.1))
  if (v < 25) return -log10(Ka) + log10(v / (25 - v))
  if (Math.abs(v - 25) < 1e-9) {
    const C = 2.5 / 50
    return 14 + log10(Math.sqrt((1e-14 / Ka) * C))
  }
  return 14 + log10((0.1 * v - 2.5) / (25 + v))
}
// Fenolftalein pH 8,2–10 arasında renksizden pembeye döner.
const pinkness = (p) => clamp((p - 8.2) / 1.8)
function rig(c, ph, color, curveId) {
  // Büret
  c.box(0, [-44, -30, 0], [20, 1.4, 14], ink)
  c.box(0, [-50, 4, 0], [1.4, 68, 1.4], steel)
  c.box(0, [-44, 22, 0], [12, 1.2, 1.2], steel)
  const tube = place(c, [-34, 4, 0])
  glass(c, 1, [0, 0, 0], 2.2, 36, blue, tube, 6, 0.16)
  const base = liquid(c, 2, [0, 0, 0], 2, 36, sky, tube)
  cylinder(c, 1, [0, -6, 0], 0.6, 6, steel, tube, 12)
  c.box(1, [0, -1, 0], [4, 1, 1], gold, null, tube)
  const drop = c.ball(2, [-34, -6, 0], 0.7, sky)
  // Erlen: tepeden geniş tabana koni
  const flask = place(c, [-34, -28, 0])
  c.ring(3, [0, 0, 0], 10, 0.5, blue, [Math.PI / 2, 0, 0], flask)
  c.ring(3, [0, 16, 0], 2.6, 0.4, blue, [Math.PI / 2, 0, 0], flask)
  c.ring(3, [0, 22, 0], 2.6, 0.4, blue, [Math.PI / 2, 0, 0], flask)
  loop(10, (u) => {
    const a = u * tau
    c.tube(3, [[10 * Math.cos(a), 0, 10 * Math.sin(a)], [2.6 * Math.cos(a), 16, 2.6 * Math.sin(a)], [2.6 * Math.cos(a), 22, 2.6 * Math.sin(a)]], 0.3, blue, flask)
  })
  const sol = cylinder(c, 4, [0, 0.3, 0], 9.6, 9, white, flask, 40, 5.4)
  const g = chart(c, 5, [-8, -26, 0], 54, 50)
  g.plot(curveId, (u) => ph(50 * u) / 14, color, 0.5, 200)
  dashed(c, 0, g.at(0, 0.5), g.at(1, 0.5), ink, 0.2)
  const dot = g.dot(7, ink, 1.4)
  return (t) => {
    const v = V(t),
      p = ph(v)
    base.level(36 * (1 - v / 55))
    drop.position.y = -6 - ((t * 40) % 1) * 9
    show(drop, t > 0.01 && t < 0.99, 0.7)
    tint(sol, 0xf4f1ea, 0xe0528f, pinkness(p))
    dot.move(t, p / 14)
  }
}
const strong = (c) => c.animate(rig(c, strongPH, rust, 6))
const weak = (c) => c.animate(rig(c, weakPH, plum, 8))

const parts = (group) => [
  [1, "Büret", "0,1 M NaOH", group, "Eklenen baz hacmini hassas olarak ölçer.", "Musluk açılarak damla damla baz eklenir."],
  [2, "Sodyum hidroksit", "Titrant", group, "Derişimi bilinen çözeltidir.", "Ayarlı çözelti"],
  [3, "Erlenmayer", "25 mL asit", group, "Derişimi bulunacak asit çözeltisi buradadır.", "Erlen çalkalanarak karıştırılır."],
  [4, "Fenolftalein", "Belirteç", group, "pH 8,2'nin üzerinde pembe renk verir.", "Renk değişiminin olduğu an dönüm noktasıdır."],
  [5, "Titrasyon eğrisi", "pH–hacim", group, "Eşdeğerlik noktası çevresinde pH hızla değişir.", "Mₐ · Vₐ = Mᵦ · Vᵦ (1:1 tepkime)"],
  [7, "Ölçüm noktası", "Anlık pH", group, "Kaydırıcı eklenen baz hacmini değiştirir.", "pH metre ile ölçülür."],
]
export default {
  sources: ["Kimya 11 · MEB ders kitabı · 2. tema, 2.2.5–2.2.6. Nötralleşme ve Titrasyon, s. 219–238"],
  parts: [
    ...parts("Kuvvetli asit"),
    [6, "Kuvvetli asit eğrisi", "HCl + NaOH", "Kuvvetli asit", "Eşdeğerlik noktası pH 7'dedir.", "HCl + NaOH → NaCl + H₂O"],
    [8, "Zayıf asit eğrisi", "CH₃COOH + NaOH", "Zayıf asit", "Eşdeğerlik noktası pH 7'nin üzerindedir; yarı yolda pH = pKa olur.", "CH₃COO⁻ iyonu suyla etkileşip ortamı bazik yapar."],
  ],
  views: [
    {
      name: "Kuvvetli asit",
      hash: "kuvvetli",
      labels: [1, 3, 4, 5, 6],
      hint: "25 mL 0,1 M HCl'ye baz ekle.",
      motion: "Eklenen baz",
      eye: [0, 0, 1],
      samples: [0.5],
      draw: strong,
      caption: (t) => num(V(t), 1) + " mL NaOH · pH = " + num(strongPH(V(t)), 2) + (Math.abs(V(t) - 25) < 0.6 ? " · eşdeğerlik noktası" : ""),
    },
    {
      name: "Zayıf asit",
      hash: "zayif",
      labels: [1, 2, 3, 7, 8],
      hint: "25 mL 0,1 M CH₃COOH'ye baz ekle.",
      motion: "Eklenen baz",
      eye: [0, 0, 1],
      samples: [0.5],
      draw: weak,
      caption: (t) => num(V(t), 1) + " mL NaOH · pH = " + num(weakPH(V(t)), 2) + (Math.abs(V(t) - 12.5) < 0.6 ? " · pH = pKa = 4,74" : Math.abs(V(t) - 25) < 0.6 ? " · eşdeğerlik noktası pH 8,72" : ""),
    },
  ],
}
