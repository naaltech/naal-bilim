import { capillary as closeup } from "./lab/bench.js"
import { glass, liquid, block, crate, cylinder, flame, thermometer, chart, place, palette, seeded, bounce, ease, span, mix, clamp, sin, cos, exp, tau, loop, num, int, show } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, aqua, sky, cream, brown, white, lime } = palette

// Kapalı kapta buharlaşma: buhar molekülleri artar, yoğuşma hızı buharlaşma hızına eşitlenince denge kurulur.
const vapor = (t) => 1 - exp(-5 * t)
function pressure(c) {
  crate(c, 4, [-8, 0, 0], [40, 44, 20], 0.4, steel, null, false)
  block(c, 1, [-8, -22, 0], 39, 19, 14, aqua)
  const rand = seeded(2)
  const items = loop(22, (u, i) => ({ i, p: [rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1], a: rand() * tau, m: c.ball(2, [0, 0, 0], 1.4, sky) }))
  // Manometre: U boru; sıvı farkı buhar basıncını gösterir.
  c.tube(3, [[12, 14, 0], [20, 14, 0], [20, -16, 0], [30, -16, 0], [30, 14, 0]], 1.4, steel)
  const left = cylinder(c, 3, [20, -16, 0.4], 1, 10, gold),
    right = cylinder(c, 3, [30, -16, 0.4], 1, 10, gold)
  c.animate((t) => {
    const n = Math.round(22 * vapor(t))
    for (const { i, p, a, m } of items) {
      const on = i < n
      const s = 60 * t
      m.position.set(-8 + bounce(p[0] * 18 + cos(a) * s, 18), 10 + bounce(p[1] * 10 + sin(a) * s * 0.7, 10), bounce(p[2] * 8 + s * 0.3, 8))
      show(m, on, 1.4)
    }
    const dh = 10 * vapor(t)
    left.scale.y = 10 - dh / 2
    right.scale.y = 10 + dh / 2
  })
}
// Kaynama: sıcaklık 100 °C'ye ulaşınca sabit kalır, sıvının içinde kabarcıklar oluşur.
const T = (t) => Math.min(100, 20 + 160 * t)
function boiling(c) {
  glass(c, 0, [-22, -10, 0], 12, 30, blue)
  liquid(c, 0, [-22, -10, 0], 11.4, 20, aqua)
  const fire = flame(c, 5, [-22, -20, 0])
  const rand = seeded(6)
  const bubbles = loop(14, () => ({ x: (rand() - 0.5) * 18, z: (rand() - 0.5) * 6, f: rand(), m: c.ball(6, [0, 0, 0], 1.2, white) }))
  const th = thermometer(c, 8, [-14, -6, 4], 30)
  const g = chart(c, 7, [6, -12, 0], 44, 34)
  g.plot(7, (u) => (T(u) - 20) / 100, rust, 0.5, 100)
  const dot = g.dot(7, ink)
  c.animate((t) => {
    fire.set(1)
    const boil = T(t) >= 100
    for (const { x, z, f, m } of bubbles) {
      const u = (f + t * 6) % 1
      m.position.set(-22 + x, -9 + 19 * u, z)
      show(m, boil, 0.6 + 1.2 * u)
    }
    th.set((T(t) - 0) / 110)
    dot.move(t, (T(t) - 20) / 100)
  })
}
// Viskozite: bilye suda hızlı, zeytinyağında yavaş, balda çok yavaş iner.
const tubes = [
  [9, -24, aqua, 1],
  [10, 0, gold, 0.25],
  [11, 24, brown, 0.06],
]
function viscosity(c) {
  const balls = tubes.map(([id, x, color, v]) => {
    glass(c, 0, [x, -24, 0], 6, 48, blue, null, 8)
    liquid(c, id, [x, -24, 0], 5.6, 44, color)
    return { v, m: c.ball(12, [x, 0, 0], 2.2, steel) }
  })
  c.animate((t) => balls.forEach(({ v, m }) => (m.position.y = Math.max(-21.5, 18 - 40 * Math.min(1, (t * v) / 0.4)))))
}
// Kılcallık: su cam boruda yükselir (adezyon > kohezyon), cıva alçalır (kohezyon > adezyon).
function capillary(c) {
  const rigs = [
    [13, -18, aqua, 14],
    [14, 18, steel, -5],
  ].map(([id, x, color, rise]) => {
    glass(c, 0, [x, -24, 0], 14, 20, blue)
    block(c, id, [x, -24, 0], 26, 20, 14, color)
    glass(c, 15, [x, -18, 2], 2, 40, ink, null, 6, 0.16)
    const col = cylinder(c, id, [x, -18, 2], 1.6, 8, color, null, 16)
    return { rise, col }
  })
  c.animate((t) => {
    const k = ease(span(t, 0, 0.8))
    // Havuz yüzeyi boru tabanından 8 birim yukarıda: su yükselir, cıva yüzeyin altında kalır.
    for (const { rise, col } of rigs) col.scale.y = 8 + rise * k
  })
}

export default {
  sources: ["Kimya 9 · MEB ders kitabı · 2. tema, 2.2.3. Sıvılar ve Özellikleri, s. 166–211"],
  parts: [
    ...closeup.parts,
    [1, "Sıvı", "Su", "Buhar basıncı", "Yüzeydeki yeterli enerjili moleküller sıvıdan ayrılır.", "Buharlaşma her sıcaklıkta olur."],
    [2, "Buhar molekülleri", "Gaz hâli", "Buhar basıncı", "Kapalı kapta birikir; bir kısmı yeniden sıvıya döner.", "Buharlaşma ve yoğuşma hızları eşitlenince denge kurulur."],
    [3, "Manometre", "Basınç ölçer", "Buhar basıncı", "Kollar arasındaki sıvı farkı buhar basıncını gösterir.", "Suyun 25 °C'deki denge buhar basıncı 23,8 mmHg'dir."],
    [4, "Kapalı kap", "Sabit sıcaklık", "Buhar basıncı", "Denge buhar basıncı yalnızca sıvının cinsine ve sıcaklığa bağlıdır.", "Kabın hacmi ve sıvı miktarı etkilemez."],
    [5, "Isıtıcı", "Bek alevi", "Kaynama", "Sıvıya sürekli ısı verir.", "Kaynama sırasında verilen ısı hâl değişimine harcanır."],
    [6, "Kabarcıklar", "Buhar", "Kaynama", "Buhar basıncı dış basınca eşitlenince sıvının her yerinde kabarcık oluşur.", "Deniz seviyesinde su 100 °C'de kaynar."],
    [7, "Isınma grafiği", "Sıcaklık–zaman", "Kaynama", "Kaynama süresince sıcaklık sabit kalır.", "Yükseklerde dış basınç düştüğü için su daha düşük sıcaklıkta kaynar."],
    [8, "Termometre", "Sıcaklık", "Kaynama", "Sıvının sıcaklığını gösterir.", "Kaynama noktası saf maddeler için ayırt edici özelliktir."],
    [9, "Su", "Düşük viskozite", "Viskozite", "Moleküller arası etkileşimi zayıf olduğundan kolay akar.", "Viskozite, sıvının akmaya karşı direncidir."],
    [10, "Zeytinyağı", "Orta viskozite", "Viskozite", "Büyük molekülleri arasındaki etkileşimler akışı yavaşlatır.", "Sıcaklık artınca viskozite azalır."],
    [11, "Bal", "Yüksek viskozite", "Viskozite", "Şeker molekülleri arasındaki çok sayıda hidrojen bağı akışı zorlaştırır.", "Isıtılan bal daha kolay akar."],
    [12, "Bilye", "Çelik", "Viskozite", "Sıvıdaki iniş süresi viskoziteyi karşılaştırmayı sağlar.", "Viskozimetreler bu ilkeyle çalışır."],
    [13, "Su", "Adezyon > kohezyon", "Kılcallık", "Su molekülleri cama, birbirlerine olduğundan daha güçlü tutunur; boruda yükselir ve yüzeyi çukur olur.", "Bitkilerde su, ince borularda kılcallıkla yükselir."],
    [14, "Cıva", "Kohezyon > adezyon", "Kılcallık", "Cıva atomları birbirine güçlü tutunur; boruda alçalır ve yüzeyi tümsek olur.", "Kohezyon aynı, adezyon farklı tanecikler arasındaki çekimdir."],
    [15, "Kılcal boru", "İnce cam boru", "Kılcallık", "Boru inceldikçe yükselme ya da alçalma artar.", "Yüzey gerilimi de moleküller arası etkileşimden kaynaklanır."],
  ],
  views: [
    closeup.view,
    {
      name: "Buhar basıncı",
      hash: "buhar",
      labels: [1, 2, 3, 4],
      hint: "Kapalı kaptaki sıvıyı bekle.",
      motion: "Zaman",
      eye: [0, 0.15, 1],
      samples: [0.6],
      draw: pressure,
      caption: (t) => (vapor(t) < 0.97 ? "Buharlaşma hızı yoğuşma hızından büyük; buhar basıncı artıyor." : "Denge: buharlaşma hızı = yoğuşma hızı, buhar basıncı sabit."),
    },
    {
      name: "Kaynama",
      hash: "kaynama",
      labels: [5, 6, 7, 8],
      hint: "Suyu ısıt.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.8],
      draw: boiling,
      caption: (t) => int(T(t)) + " °C · " + (T(t) < 100 ? "su ısınıyor." : "su kaynıyor; sıcaklık sabit."),
    },
    {
      name: "Viskozite",
      hash: "viskozite",
      labels: [9, 10, 11, 12],
      hint: "Bilyeleri aynı anda bırak.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.5],
      draw: viscosity,
      caption: (t) => (t < 0.4 ? "Bilye suda hızla iniyor." : "Su > zeytinyağı > bal: akıcılık sırası. Viskozite ters sıradadır."),
    },
    {
      name: "Kılcallık",
      hash: "kilcallik",
      labels: [13, 14, 15],
      hint: "Kılcal boruları sıvılara daldır.",
      motion: "Zaman",
      eye: [0, 0.2, 1],
      samples: [1],
      draw: capillary,
      caption: (t) => (t < 0.1 ? "Borular sıvıya daldırıldı." : "Su boruda yükseldi, cıva alçaldı."),
    },
  ],
}
