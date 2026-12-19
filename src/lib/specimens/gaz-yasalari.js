import { finish, stamp } from "./lab/materials.js"
import { gas, glass, crate, cylinder, disc, flame, meter, chart, place, palette, num, int, mix, PI, show } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, sky, red } = palette

const base = -20
// Pistonlu silindir: gaz bölgesi tabandan h yüksekliğe kadar.
function cylinderRig(c, x, h0) {
  glass(c, 0, [x, base, 0], 12, 44, blue)
  c.box(0, [x, base - 1, 0], [28, 2, 28], ink)
  const piston = place(c, [x, base + h0, 0])
  disc(c, 1, [0, 0.9, 0], 11.6, steel, [0, 0, 0], piston, 1.8)
  finish(cylinder(c, 1, [0, 1.8, 0], 1.35, 30, steel, piston), "alloy")
  for (const y of [0.3, 1.6]) c.ring(1, [0, y, 0], 11.5, 0.34, ink, [PI / 2, 0, 0], piston)
  finish(cylinder(c, 1, [0, 30, 0], 7, 1.5, rust, piston), "alloy")
  for (const s of [-1, 1]) {
    for (const z of [-10, 10]) {
      finish(cylinder(c, 0, [x + s * 10, base, z], 0.58, 45, steel), "alloy")
      cylinder(c, 0, [x + s * 10, base + 44, z], 1.1, 1.1, gold, null, 6)
    }
  }
  for (let i = 0; i < 5; i++) stamp(c, 1, String(10 * i), [x - 3, base + i * 10, 12.1], 2)
  const g = place(c, [x, base + h0 / 2, 0])
  const particles = gas(c, 2, 24, [7.5, h0 / 2 - 1.2, 6], 1.2, sky, (t) => 220 * t, g, 9)
  return {
    set(h, t) {
      piston.position.y = base + h
      g.position.y = base + h / 2
      particles.move(t, 7.5, Math.max(0.5, h / 2 - 1.2))
    },
  }
}
// Boyle: sabit sıcaklıkta P·V sabit. V 40 → 13,3 birim; P 1 → 3 atm.
const V = (t) => mix(40, 40 / 3, t)
function boyle(c) {
  const rig = cylinderRig(c, -22, 40)
  const gauge = meter(c, 3, [-44, base + 14, 0])
  c.tube(
    3,
    [
      [-44, base + 8, 0],
      [-44, base + 3, 0],
      [-34, base + 3, 0],
    ],
    0.5,
    steel,
  )
  const g = chart(c, 4, [8, -20, 0], 40, 40)
  g.plot(4, (u) => 1 / 3 / u, rust, 0.45, 80, 1 / 3, 1)
  const dot = g.dot(4, ink)
  c.animate((t) => {
    rig.set(V(t), t)
    gauge.set(40 / V(t) / 3)
    dot.move(V(t) / 40, 40 / V(t) / 3)
  })
}
// Charles: sabit basınçta V / T sabit. 200 K → 600 K.
const T = (t) => mix(200, 600, t)
function charles(c) {
  const rig = cylinderRig(c, -22, 13)
  const fire = flame(c, 5, [-22, base - 10, 0])
  const g = chart(c, 6, [8, -20, 0], 40, 40)
  g.plot(6, (u) => u, rust, 0.45, 40, 1 / 3, 1)
  const dot = g.dot(6, ink)
  c.animate((t) => {
    rig.set((13 * T(t)) / 200, t)
    fire.set(0.4 + 0.6 * t)
    dot.move(T(t) / 600, T(t) / 600)
  })
}
// Gay-Lussac: sabit hacimde P / T sabit.
function gayLussac(c) {
  crate(c, 7, [-22, 0, 0], [30, 30, 20], 0.6, ink, null, false)
  c.box(7, [-22, 15.5, 0], [31, 1.2, 21], steel)
  const particles = gas(c, 2, 24, [13, 13, 8], 1.2, sky, (t) => 30 * t, place(c, [-22, 0, 0]), 4)
  const fire = flame(c, 5, [-22, -24, 0])
  const gauge = meter(c, 3, [-22, 24, 0])
  c.tube(
    0,
    [
      [-22, 15, 0],
      [-22, 19, 0],
    ],
    0.5,
    steel,
  )
  const g = chart(c, 8, [8, -20, 0], 40, 40)
  g.plot(8, (u) => u, rust, 0.45, 40, 1 / 3, 1)
  const dot = g.dot(8, ink)
  let s = 0
  // Hız √T ile artar: yol, hızın zamana göre toplamıdır.
  const path = (t) => {
    const n = 120
    let d = 0
    for (let i = 0; i < n * t; i++) d += Math.sqrt(T(i / n) / 200) / n
    return d
  }
  c.animate((t) => {
    s = 90 * path(t)
    particles.move(s / 30)
    fire.set(0.4 + 0.6 * t)
    gauge.set(T(t) / 600)
    dot.move(T(t) / 600, T(t) / 600)
  })
}
// Avogadro: sabit sıcaklık ve basınçta V / n sabit.
const n = (t) => mix(1, 4, t)
function avogadro(c) {
  const balloon = c.ball(9, [0, 0, 0], 1, red)
  c.tube(
    0,
    [
      [0, -26, 0],
      [0, -8, 0],
    ],
    0.25,
    ink,
  )
  const g = place(c, [0, 0, 0])
  const particles = gas(c, 2, 40, [6, 6, 4], 1, sky, (t) => 160 * t, g, 2)
  const pump = c.box(10, [24, -22, 0], [8, 10, 8], steel)
  c.tube(
    10,
    [
      [24, -17, 0],
      [24, -12, 0],
      [4, -9, 0],
    ],
    0.5,
    ink,
  )
  c.animate((t) => {
    const r = 10 * Math.cbrt(n(t))
    balloon.scale.set(r, r * 1.1, r)
    balloon.position.y = r * 1.1 - 8
    g.position.y = balloon.position.y
    const k = Math.round(10 * n(t))
    particles.move(t, r * 0.55, r * 0.55)
    particles.items.forEach(({ m }, i) => {
      show(m, i < k, 1)
      m.position.z = r + 1.2
    })
    pump.scale.y = 1 - 0.15 * Math.abs(Math.sin(PI * 6 * t))
  })
}

export default {
  sources: ["Kimya 10 · MEB ders kitabı · 1. tema, 1.2.2–1.2.3. Gaz Yasaları ve İdeal Gaz Yasası, s. 88–101"],
  parts: [
    [1, "Piston", "Hareketli kapak", "Boyle yasası", "Gazın hacmini belirler.", "Charles deneyinde piston serbesttir; basınç sabit kalır."],
    [2, "Gaz tanecikleri", "İdeal gaz", "Boyle yasası", "Çeperlere çarparak basınç oluşturur.", "PV = nRT"],
    [3, "Manometre", "Basınç ölçer", "Boyle yasası", "Gazın basıncını gösterir.", "1 atm = 760 mmHg"],
    [4, "Basınç–hacim grafiği", "P–V", "Boyle yasası", "Sabit sıcaklıkta basınç hacimle ters orantılıdır.", "P₁V₁ = P₂V₂"],
    [5, "Isıtıcı", "Bek alevi", "Charles yasası", "Gazı ısıtarak taneciklerin hızını artırır.", "Sıcaklık kelvin cinsinden kullanılır: T = t + 273"],
    [6, "Hacim–sıcaklık grafiği", "V–T", "Charles yasası", "Sabit basınçta hacim mutlak sıcaklıkla doğru orantılıdır.", "V₁ / T₁ = V₂ / T₂"],
    [7, "Kapalı kap", "Sabit hacim", "Gay-Lussac yasası", "Hacmi değişmeyen çelik kap.", "Isıtılan sprey kutuları bu yüzden patlayabilir."],
    [8, "Basınç–sıcaklık grafiği", "P–T", "Gay-Lussac yasası", "Sabit hacimde basınç mutlak sıcaklıkla doğru orantılıdır.", "P₁ / T₁ = P₂ / T₂"],
    [9, "Balon", "Esnek kap", "Avogadro yasası", "Eklenen gaz kadar şişer.", "Sabit sıcaklık ve basınçta V / n sabittir."],
    [10, "Pompa", "Gaz ekleme", "Avogadro yasası", "Balona gaz tanecikleri ekler.", "Mol sayısı iki katına çıkınca hacim de iki katına çıkar."],
  ],
  views: [
    {
      name: "Boyle yasası",
      hash: "boyle",
      labels: [1, 2, 3, 4],
      hint: "Pistonu aşağı it.",
      motion: "Hacim",
      eye: [0.16, 0.24, 1],
      samples: [0.5],
      draw: boyle,
      caption: (t) => "V = " + num(V(t) / 4, 2) + " L · P = " + num(40 / V(t), 2) + " atm · P·V = 10,00 atm·L",
    },
    {
      name: "Charles yasası",
      hash: "charles",
      labels: [1, 2, 5, 6],
      hint: "Gazı ısıt.",
      motion: "Sıcaklık",
      eye: [0.16, 0.24, 1],
      samples: [0.6],
      draw: charles,
      caption: (t) => "T = " + int(T(t)) + " K · V = " + num(T(t) / 200, 2) + " L · V / T sabit",
    },
    {
      name: "Gay-Lussac yasası",
      hash: "gay-lussac",
      labels: [7, 2, 3, 5, 8],
      hint: "Kapalı kaptaki gazı ısıt.",
      motion: "Sıcaklık",
      eye: [0.16, 0.24, 1],
      samples: [0.6],
      draw: gayLussac,
      caption: (t) => "T = " + int(T(t)) + " K · P = " + num(T(t) / 200, 2) + " atm · P / T sabit",
    },
    {
      name: "Avogadro yasası",
      hash: "avogadro",
      labels: [9, 10, 2],
      hint: "Balona gaz ekle.",
      motion: "Mol sayısı",
      eye: [0, 0.1, 1],
      samples: [0.6],
      draw: avogadro,
      caption: (t) => "n = " + num(n(t), 2) + " mol · V = " + num(22.4 * n(t), 1) + " L (normal koşullar)",
    },
  ],
}
