import { diamond as closeup } from "./lab/structure.js"
import { compound, bond, thermometer, place, palette, seeded, ease, span, mix, sin, cos, tau, loop, int } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, green, sky, iris, aqua, copper, cream, plum } = palette

// Isıtılan kristal belirli bir sıcaklıkta birden erir; amorf katı geniş bir aralıkta yumuşar.
const melt = 0.6
const temp = (t) => 20 + 1480 * t
function heating(c) {
  const rand = seeded(4)
  c.box(3, [0, -22, 0], [104, 4, 20], rust)
  const make = (id, x0, ordered) =>
    loop(36, (u, i) => {
      const gx = (i % 6) - 2.5,
        gy = Math.floor(i / 6)
      const home = ordered ? [x0 + gx * 6, -16 + gy * 6] : [x0 + (rand() - 0.5) * 34, -16 + rand() * 30]
      const loose = [x0 + (rand() - 0.5) * 40, -18 + rand() * 8]
      return { home, loose, ph: rand() * tau, m: c.ball(id, [0, 0, 0], 2.2, ordered ? aqua : plum) }
    })
  const crystal = make(1, -26, true),
    glassy = make(2, 26, false)
  const th = thermometer(c, 4, [0, -14, 6], 34)
  c.animate((t) => {
    const shake = 0.2 + 1.2 * t
    const k1 = ease(span(t, melt, melt + 0.06)) // kristal: dar aralıkta erir
    const k2 = ease(span(t, 0.3, 1)) // amorf: geniş aralıkta yumuşar
    for (const [list, k] of [
      [crystal, k1],
      [glassy, k2],
    ])
      for (const { home, loose, ph, m } of list)
        m.position.set(mix(home[0], loose[0], k) + shake * sin(tau * 9 * t + ph), mix(home[1], loose[1], k) + shake * cos(tau * 11 * t + ph), 0)
    th.set(t)
  })
}
// Kristal türleri
const S = 6
function ionic(c, g) {
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 3; k++) {
        const na = (i + j + k) % 2 === 0
        c.ball(5, [(i - 1) * S, (j - 1) * S, (k - 1) * S], na ? 1.8 : 3, na ? iris : green, null, g)
      }
}
function molecular(c, g) {
  // Kuru buz: CO₂ molekülleri yüzey merkezli kübik düzende.
  const points = [
    [0, 0, 0],
    [0.5, 0.5, 0],
    [0.5, 0, 0.5],
    [0, 0.5, 0.5],
  ]
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 2; k++)
        points.forEach(([a, b, d], n) =>
          compound(c, 6, "CO2", [(i + a - 0.75) * 14, (j + b - 0.75) * 14, (k + d - 0.75) * 14], 0.45, g, [n, n * 0.7, 0]),
        )
}
function network(c, g) {
  // Elmas: her karbon dört karbona düzgün dört yüzlü bağlıdır.
  const a = 12
  const base = [
    [0, 0, 0],
    [0, 0.5, 0.5],
    [0.5, 0, 0.5],
    [0.5, 0.5, 0],
  ]
  const pts = []
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 2; k++)
        for (const [x, y, z] of base)
          for (const o of [0, 0.25]) {
            const p = [(i + x + o) * a, (j + y + o) * a, (k + z + o) * a]
            if (p.every((v) => v <= 1.5 * a + 0.01) && !pts.some((q) => q.every((v, n) => Math.abs(v - p[n]) < 0.01))) pts.push(p)
          }
  const centered = pts.map((p) => p.map((v) => v - 0.75 * a))
  centered.forEach((p) => c.ball(7, p, 1.6, ink, null, g))
  const L = (a * Math.sqrt(3)) / 4
  for (let i = 0; i < centered.length; i++)
    for (let j = i + 1; j < centered.length; j++) {
      const d = Math.hypot(...centered[i].map((v, n) => v - centered[j][n]))
      if (Math.abs(d - L) < 0.1) bond(c, 7, centered[i], centered[j], 1, 0.5, null, g)
    }
}
function metallic(c, g) {
  // Bakır: birbirine değen küreler, yüzey merkezli kübik.
  const r = 3.5,
    a = r * 2 * Math.SQRT2
  const base = [
    [0, 0, 0],
    [0.5, 0.5, 0],
    [0.5, 0, 0.5],
    [0, 0.5, 0.5],
  ]
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 2; k++) for (const [x, y, z] of base) c.ball(8, [(i + x - 0.75) * a, (j + y - 0.75) * a, (k + z - 0.75) * a], r, copper, null, g)
}
function types(c) {
  const groups = [ionic, molecular, network, metallic].map((build, i) => {
    const g = place(c, [-48 + 32 * i, 0, 0])
    build(c, g)
    return g
  })
  c.animate((t) => groups.forEach((g) => g.rotation.set(0.45, tau * t * 0.5 + 0.5, 0)))
}

export default {
  sources: ["Kimya 9 · MEB ders kitabı · 2. tema, 2.2.2. Katılar ve Özellikleri, s. 159–165"],
  parts: [
    ...closeup.parts,
    [1, "Kristal katı", "Düzenli tanecikler", "Erime", "Tanecikler düzenli ve tekrarlanan bir örgüde dizilir; belirli bir erime sıcaklığı vardır.", "Buz 0 °C'de, sofra tuzu 801 °C'de erir."],
    [2, "Amorf katı", "Düzensiz tanecikler", "Erime", "Tanecikleri gelişigüzel dizilmiştir; ısıtılınca belirli bir sıcaklıkta değil, bir aralıkta yumuşar.", "Cam, plastik ve tereyağı amorf katıdır."],
    [3, "Isıtıcı", "Sıcak levha", "Erime", "İki katıyı aynı hızla ısıtır.", "Isınan taneciklerin titreşimi artar."],
    [4, "Termometre", "Sıcaklık", "Erime", "Ortamın sıcaklığını gösterir.", "Kristal katı yaklaşık 900 °C'de erir."],
    [5, "İyonik kristal", "NaCl", "Kristal türleri", "İyonlar arasındaki güçlü çekim nedeniyle sert ve erime noktası yüksektir.", "Katı hâlde elektriği iletmez, eriyiği iletir."],
    [6, "Moleküler kristal", "Kuru buz (CO₂)", "Kristal türleri", "Moleküller zayıf etkileşimlerle bir arada durur; erime noktası düşüktür.", "Buz, iyot ve şeker moleküler kristaldir."],
    [7, "Kovalent ağ kristali", "Elmas", "Kristal türleri", "Bütün atomlar kovalent bağlarla dev bir ağ oluşturur; çok serttir.", "Elmas, grafit ve kuvars (SiO₂)."],
    [8, "Metalik kristal", "Bakır", "Kristal türleri", "Katyonlar elektron denizi içinde sık istiflenir.", "Isı ve elektriği iyi iletir, dövülebilir."],
  ],
  views: [
    closeup.view,
    {
      name: "Erime",
      hash: "erime",
      labels: [1, 2, 3, 4],
      hint: "İki katıyı ısıt.",
      motion: "Sıcaklık",
      eye: [0, 0.1, 1],
      samples: [0.45],
      draw: heating,
      caption: (t) =>
        int(temp(t)) + " °C · " + (t < melt ? "Kristal katı hâlâ düzenli." : t < melt + 0.06 ? "Kristal katı eriyor." : "Kristal katı tamamen eridi.") + " " + (t < 0.3 ? "Amorf katı sert." : t < 1 ? "Amorf katı giderek yumuşuyor." : "Amorf katı akışkan."),
    },
    {
      name: "Kristal türleri",
      hash: "turler",
      labels: [5, 6, 7, 8],
      hint: "Kristalleri çevir.",
      motion: "Dönüş",
      eye: [0, 0.2, 1],
      samples: [0],
      draw: types,
      caption: () => "İyonik, moleküler, kovalent ağ ve metalik kristaller.",
    },
  ],
}
