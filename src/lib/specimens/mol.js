import { balance as closeup } from "./lab/bench.js"
import { glass, liquid, cylinder, compound, palette, seeded, num, sci, loop, show, mix } from "./lab/kit.js"
const cbrt = Math.cbrt
const { rust, blue, gold, ink, steel, aqua, white, green, copper, cream, red, sky } = palette

// Bir mol: 12 g karbon, 18 g su, 58,5 g tuz, 63,5 g bakır, 342 g şeker. Her birinde 6,02 × 10²³ tanecik.
function samples(c) {
  const plate = (x) => cylinder(c, 0, [x, -12, 0], 8, 1, cream, null, 40)
  ;[-44, -22, 0, 22, 44].forEach(plate)
  c.box(1, [-44, -7.5, 0], [8, 8, 6], ink)
  glass(c, 2, [-22, -11, 0], 5, 11, blue, null, 8)
  liquid(c, 2, [-22, -11, 0], 4.7, 6, aqua)
  const rand = seeded(4)
  loop(26, () => {
    const a = rand() * Math.PI * 2,
      r = rand() * 5
    c.box(3, [r * Math.cos(a), -9.5 + (5 - r) * 0.7 + rand(), r * Math.sin(a) * 0.6], [1.4, 1.4, 1.4], white, [rand(), rand(), 0])
  })
  for (let i = 0; i < 3; i++) cylinder(c, 4, [22, -11 + i * 1.2, 0], 4.2, 1.1, copper, null, 40)
  loop(80, () => {
    const a = rand() * Math.PI * 2,
      r = rand() * 7
    c.ball(5, [44 + r * Math.cos(a), -10 + (7 - r) * 1.3 * rand(), r * Math.sin(a) * 0.6], 1, white)
  })
}
// Su: n mol → 18n g → 18n mL.
const n = (t) => 3 * t
function amount(c) {
  glass(c, 6, [-12, -20, 0], 13, 40, blue)
  const w = liquid(c, 7, [-12, -20, 0], 12.4, 1, aqua)
  // Her molekül simgesi 0,25 mol'ü temsil eder.
  const icons = loop(12, (u, i) => compound(c, 7, "H2O", [16 + (i % 3) * 11, -16 + Math.floor(i / 3) * 10, 0], 0.7).group)
  c.animate((t) => {
    w.level((n(t) * 18) / 1.5 / 1.1)
    icons.forEach((g, i) => show(g, i < Math.round(n(t) * 4), 0.7))
  })
}
// Molar hacim: normal koşullarda 1 mol gaz 22,4 L hacim kaplar; kütleler farklıdır.
const gases = [
  [8, -30, "H₂", 2, sky],
  [9, 0, "O₂", 32, red],
  [10, 30, "CO₂", 44, steel],
]
function volume(c) {
  const balloons = gases.map(([id, x, , , color]) => {
    c.tube(0, [[x, -24, 0], [x, 0, 0]], 0.2, ink)
    c.box(0, [x, -25, 0], [6, 2, 6], ink)
    return c.ball(id, [x, 12, 0], 1, color)
  })
  c.animate((t) => {
    const mol = mix(0.25, 1, t)
    balloons.forEach((b) => {
      const r = 11 * cbrt(mol)
      b.scale.set(r, r * 1.15, r)
      b.position.y = r * 1.15
    })
  })
}

export default {
  sources: ["Kimya 10 · MEB ders kitabı · 1. tema, 1.1.3. Mol Kavramı, s. 47–60"],
  parts: [
    ...closeup.parts,
    [1, "Karbon", "12 g", "Bir mol", "1 mol karbon atomunun kütlesi yaklaşık 12 gramdır.", "1 mol, tam 6,02214076 × 10²³ tanecik içerir (2019 SI tanımı). Bu sayı 12 g karbon-12'deki atom sayısına çok yakındır."],
    [2, "Su", "18 g = 18 mL", "Bir mol", "1 mol su molekülü yaklaşık bir yemek kaşığı sudur.", "H₂O: 2 × 1 + 16 = 18 g/mol"],
    [3, "Sofra tuzu", "58,5 g", "Bir mol", "1 mol NaCl birimi.", "NaCl: 23 + 35,5 = 58,5 g/mol"],
    [4, "Bakır", "63,5 g", "Bir mol", "1 mol bakır atomu.", "Bakırın mol kütlesi periyodik tabloda yazar."],
    [5, "Şeker", "342 g", "Bir mol", "1 mol sakkaroz (C₁₂H₂₂O₁₁) molekülü.", "Molekül büyüdükçe 1 molün kütlesi artar."],
    [6, "Beher", "Ölçülü kap", "Mol ve kütle", "Suyun hacmini gösterir.", "Suyun yoğunluğu 1 g/mL'dir."],
    [7, "Su molekülleri", "Her simge 0,25 mol", "Mol ve kütle", "Mol sayısı arttıkça kütle ve tanecik sayısı aynı oranda artar.", "N = n × 6,02 × 10²³"],
    [8, "Hidrojen balonu", "2 g", "Molar hacim", "1 mol H₂ normal koşullarda 22,4 L hacim kaplar.", "Avogadro: eşit hacimlerde eşit sayıda tanecik vardır."],
    [9, "Oksijen balonu", "32 g", "Molar hacim", "Aynı hacimde aynı sayıda molekül vardır ama kütle 16 kat fazladır.", "Normal koşullar: 0 °C ve 1 atm."],
    [10, "Karbon dioksit balonu", "44 g", "Molar hacim", "1 mol CO₂ de 22,4 L hacim kaplar.", "Gazın cinsi molar hacmi etkilemez."],
  ],
  views: [
    closeup.view,
    {
      name: "Bir mol",
      hash: "bir-mol",
      labels: [1, 2, 3, 4, 5],
      hint: "Her örnekte aynı sayıda tanecik var.",
      eye: [0, 0.35, 1],
      draw: samples,
      caption: () => "Her örnekte 6,02 × 10²³ tanecik (Avogadro sayısı) vardır.",
    },
    {
      name: "Mol ve kütle",
      hash: "kutle",
      labels: [6, 7],
      hint: "Su miktarını artır.",
      motion: "Mol sayısı",
      eye: [0, 0.2, 1],
      samples: [0.5],
      draw: amount,
      caption: (t) => "n = " + num(n(t), 2) + " mol · m = " + num(n(t) * 18, 1) + " g · N = " + (n(t) ? sci(n(t) * 6.02e23) : "0") + " molekül",
    },
    {
      name: "Molar hacim",
      hash: "hacim",
      labels: [8, 9, 10],
      hint: "Balonlara gaz ekle.",
      motion: "Mol sayısı",
      eye: [0, 0.1, 1],
      samples: [1],
      draw: volume,
      caption: (t) => {
        const mol = mix(0.25, 1, t)
        return num(mol, 2) + " mol · " + num(22.4 * mol, 1) + " L · H₂ " + num(2 * mol, 1) + " g, O₂ " + num(32 * mol, 1) + " g, CO₂ " + num(44 * mol, 1) + " g"
      },
    },
  ],
}
