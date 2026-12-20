import { compression as closeup } from "./lab/gases.js"
import { chart, glass, liquid, cylinder, thermometer, flame, compound, tint, palette, seeded, bounce, mix, ease, span, exp, sqrt, sin, cos, tau, PI, loop, num, int, show, place } from "./lab/kit.js"
const { blue, ink, steel, plum, sky, brown, aqua } = palette

// N₂ + 3 H₂ ⇌ 2 NH₃: dengeye H₂ eklenince denge ürünler yönüne kayar.
const add = 0.3
const Kc = 0.3 ** 2 / (0.4 * 0.6 ** 3)
const ammoniaQ = (n, h, a) => a ** 2 / (n * h ** 3)
// H₂ eklendikten sonra Qc, tüketilen N₂ miktarıyla monoton artar.
function equilibriumExtent() {
  let lo = 0, hi = 0.9 / 3
  for (let i = 0; i < 48; i++) {
    const x = (lo + hi) / 2
    if (ammoniaQ(0.4 - x, 0.9 - 3 * x, 0.3 + 2 * x) < Kc) lo = x
    else hi = x
  }
  return (lo + hi) / 2
}
const target = equilibriumExtent()
const relax = (t) => (1 - exp(-9 * Math.max(0, t - add))) / (1 - exp(-9 * (1 - add)))
const H2 = (t) => (t < add ? 0.6 : 0.9 - 3 * target * relax(t))
const N2 = (t) => 0.4 - target * relax(t)
const NH3 = (t) => 0.3 + 2 * target * relax(t)
function concentrationCaption(t) {
  const q = ammoniaQ(N2(t), H2(t), NH3(t))
  const status = t < add ? "Başlangıç dengesi" : Math.abs(q - Kc) < 1e-10
    ? "Yeni denge kuruldu" : "H₂ eklendi, denge NH₃ yönüne kayıyor"
  return status + " · Qc = " + num(q, 4) + " · Kc = " + num(Kc, 4)
}
function concentration(c) {
  const g = chart(c, 1, [-44, -22, 0], 88, 44)
  g.plot(2, H2, sky, 0.5, 200)
  g.plot(3, N2, blue, 0.5, 200)
  g.plot(4, NH3, plum, 0.5, 200)
  const dots = [
    [2, H2],
    [3, N2],
    [4, NH3],
  ].map(([id, f]) => ({ f, d: g.dot(id, ink, 1.3) }))
  c.animate((t) => dots.forEach(({ f, d }) => d.move(t, f(t))))
}
// Sıcaklık: N₂O₄ ⇌ 2 NO₂ ileri yönde endotermiktir (ΔH = +57 kJ). Isıtınca kahverengi NO₂ artar.
const temp = (t) => mix(0, 100, t)
function temperature(c) {
  glass(c, 5, [0, -26, 0], 22, 36, blue)
  const water = liquid(c, 5, [0, -26, 0], 21.4, 30, aqua)
  c.ball(6, [-6, -8, 0], [9, 9, 9], 0xe9e4da)
  c.tube(6, [[-6, 0, 0], [-6, 16, 0]], 2.6, 0xe9e4da)
  c.box(0, [-6, 17, 0], [6, 2.4, 6], ink)
  const gas = c.ball(7, [-6, -8, 5], [6.5, 6.5, 5], brown)
  const fire = flame(c, 8, [0, -36, 0])
  c.box(0, [0, -27, 0], [50, 1, 50], steel)
  const th = thermometer(c, 9, [12, -16, 6], 34)
  c.animate((t) => {
    tint(gas, 0xf3efe2, brown, mix(0.15, 1, t))
    tint(water, 0xdcefff, aqua, t)
    fire.set(t > 0.5 ? (t - 0.5) * 2 : 0)
    th.set(mix(0.05, 0.95, t))
  })
}
// Basınç: piston itilince hacim yarıya iner. Önce renk koyulaşır, sonra denge daha az gaz molekülü olan N₂O₄ yönüne kayar.
const push = [0.15, 0.3]
const vol = (t) => mix(1, 0.5, ease(span(t, ...push)))
// Başlangıç hacmi 1, toplam NO₂ eşdeğeri 14. Yeni yarı hacimde de
// [NO₂]² / [N₂O₄] = 8²/3 ve n(NO₂) + 2 n(N₂O₄) = 14.
const halfK = (8 ** 2 / 3) * 0.5
const finalNO2 = (sqrt(halfK ** 2 + 112 * halfK) - halfK) / 4
const shift = (t) => (1 - exp(-8 * Math.max(0, t - push[1]))) / (1 - exp(-8 * (1 - push[1])))
function pressure(c) {
  const body = place(c, [-30, 0, 0], 1, [0, 0, -PI / 2])
  glass(c, 10, [0, 0, 0], 9, 60, blue, body, 10, 0.24)
  const gas = liquid(c, 11, [0, 0.4, 0], 8.4, 1, brown, body)
  const plunger = place(c, [0, 0, 0], 1, [0, 0, -PI / 2])
  cylinder(c, 12, [0, -1, 0], 8.6, 2, steel, plunger, 32)
  c.tube(12, [[0, 1, 0], [0, 22, 0]], 1.2, steel, plunger)
  c.box(12, [0, 23, 0], [12, 1.6, 12], steel, null, plunger)
  const rand = seeded(4)
  const parts = loop(14, (u, i) => {
    const p = [rand(), rand() * 2 - 1],
      a = rand() * tau
    return { p, a, i, no2: compound(c, 13, "NO2", [0, 0, 0], 0.35).group, n2o4: compound(c, 14, "N2O4", [0, 0, 0], 0.35).group }
  })
  c.animate((t) => {
    const L = 58 * vol(t)
    gas.level(L)
    plunger.position.x = -30 + L + 0.4
    // Koyuluk derişimle artar, kaymayla kısmen azalır.
    const amount = mix(8, finalNO2, shift(t))
    tint(gas, 0xf3efe2, brown, 0.45 * amount / (8 * vol(t)))
    const pairs = Math.round((14 - amount) / 2)
    parts.forEach(({ p, a, i, no2, n2o4 }) => {
      const x = -30 + L / 2 + bounce(p[0] * L + 50 * t * cos(a), L / 2 - 5)
      const y = bounce(p[1] * 6 + 50 * t * sin(a), 6)
      const joined = i < pairs * 2 && i % 2 === 0
      const partner = i < pairs * 2 && i % 2 === 1
      no2.position.set(x, y, 2)
      n2o4.position.set(x, y, 2)
      show(no2, !joined && !partner, 0.35)
      show(n2o4, joined, 0.35)
    })
  })
}

export default {
  sources: ["Kimya 11 · MEB ders kitabı · 2. tema, 2.1.5. Dengeye Etki Eden Faktörler (Le Chatelier İlkesi), s. 157–178"],
  parts: [
    ...closeup.parts,
    [1, "Derişim–zaman grafiği", "Dengeye H₂ eklenmesi", "Derişim", "Eklenen maddenin derişimi bir anda artar.", "Dengeye dışarıdan etki edilirse sistem bu etkiyi azaltacak yöne kayar."],
    [2, "[H₂]", "Eklenen madde", "Derişim", "Eklenen H₂'nin bir kısmı harcanır.", "Denge ürünler yönüne kayar."],
    [3, "[N₂]", "Tepken", "Derişim", "H₂ ile birlikte harcandığı için azalır.", "N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)"],
    [4, "[NH₃]", "Ürün", "Derişim", "Yeni dengede artar.", "Haber–Bosch yönteminde NH₃ sürekli ortamdan alınarak verim artırılır."],
    [5, "Su banyosu", "Sıcaklık kontrolü", "Sıcaklık", "Kabın sıcaklığını değiştirir.", "Kc yalnızca sıcaklıkla değişir."],
    [6, "Kapalı balon", "N₂O₄ ⇌ 2 NO₂", "Sıcaklık", "İçinde dengedeki gaz karışımı vardır.", "İleri tepkime endotermiktir: ΔH = +57 kJ"],
    [7, "Gaz karışımı", "Renk", "Sıcaklık", "Isıtılınca denge endotermik yöne (NO₂) kayar; renk koyulaşır.", "Buzlu suda renk açılır: denge N₂O₄ yönüne kayar."],
    [8, "Isıtıcı", "Bek alevi", "Sıcaklık", "Su banyosunu ısıtır.", "Sıcaklık artınca Kc büyür."],
    [9, "Termometre", "0–100 °C", "Sıcaklık", "Banyonun sıcaklığını gösterir.", "Ekzotermik tepkimelerde sıcaklık artışı Kc'yi küçültür."],
    [10, "Şırınga", "Kapalı kap", "Basınç", "Hacim azalınca gaz basıncı artar.", "Basınç artınca denge mol sayısı az olan tarafa kayar."],
    [11, "Gaz karışımı", "NO₂ ve N₂O₄", "Basınç", "Sıkıştırılınca önce koyulaşır, sonra kısmen açılır.", "1 mol N₂O₄ ⇌ 2 mol NO₂: sol taraf daha az moldür."],
    [12, "Piston", "Hacmi yarıya indirir", "Basınç", "Gazı sıkıştırır.", "Mol sayıları eşitse basınç dengeyi etkilemez."],
    [13, "NO₂ molekülleri", "Kahverengi", "Basınç", "Sıkıştırınca bir kısmı ikişer birleşir.", "2 NO₂ → N₂O₄"],
    [14, "N₂O₄ molekülleri", "Renksiz", "Basınç", "Yeni dengede sayıları artar.", "Kc değişmez; yalnızca denge konumu değişir."],
  ],
  views: [
    closeup.view,
    {
      name: "Derişim",
      hash: "derisim",
      labels: [1, 2, 3, 4],
      hint: "Dengedeki sisteme H₂ ekle.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.5],
      draw: concentration,
      caption: concentrationCaption,
    },
    {
      name: "Sıcaklık",
      hash: "sicaklik",
      labels: [5, 6, 7, 8, 9],
      hint: "Su banyosunu ısıt.",
      motion: "Sıcaklık",
      eye: [0, 0.15, 1],
      samples: [1],
      draw: temperature,
      caption: (t) => int(temp(t)) + " °C · " + (t < 0.3 ? "renk açık: N₂O₄ çok" : t < 0.7 ? "denge NO₂ yönüne kayıyor" : "renk koyu: NO₂ çok"),
    },
    {
      name: "Basınç",
      hash: "basinc",
      labels: [10, 11, 12, 13, 14],
      hint: "Pistonu it.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0, 1],
      draw: pressure,
      caption: (t) => (t < push[0] ? "Sistem dengede." : t < push[1] ? "Hacim yarıya iniyor: renk koyulaşıyor." : "NO₂ kısmen N₂O₄ oluşturur. Renk biraz açılır. Tanecik sayıları yuvarlanmıştır."),
    },
  ],
}
