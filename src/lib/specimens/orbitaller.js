import { orbit as closeup } from "./lab/structure.js"
import { arrow, crate, place, palette, cos, sin, PI, tau, loop } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, jade, plum, sky, iris, aqua, red } = palette

// Lob: çekirdekten dışa doğru uzanan damla biçimi (uzatılmış küre).
function lobe(c, id, dir, color, parent, len = 9, r = 4.2) {
  const g = place(c, [0, 0, 0], 1, null, parent)
  c.ball(id, [0, len, 0], [r, len, r], color, null, g)
  // y ekseni → dir
  const [x, y, z] = dir
  g.rotation.set(Math.atan2(z, y), 0, -Math.atan2(x, Math.hypot(y, z)))
  return g
}
function shapes(c) {
  const turn = []
  const s = place(c, [-44, 0, 0])
  c.ball(1, [0, 0, 0], 8, sky, null, s)
  const p = place(c, [0, 0, 0])
  ;[
    [[1, 0, 0], rust],
    [[0, 1, 0], jade],
    [[0, 0, 1], blue],
  ].forEach(([d, color]) => {
    lobe(c, 2, d, color, p)
    lobe(c, 2, d.map((v) => -v), color, p)
  })
  const d = place(c, [46, 0, 0])
  loop(4, (u) => lobe(c, 3, [cos(u * tau + PI / 4), sin(u * tau + PI / 4), 0], plum, d, 8, 3.4))
  c.ball(4, [0, 0, 0], 1.6, ink, null, p)
  turn.push(s, p, d)
  c.animate((t) => turn.forEach((g) => g.rotation.set(0.5, tau * t * 0.5, 0.2)))
}

// Orbital kutuları: Aufbau sırası (1s 2s 2p 3s 3p 4s), Hund kuralı ve Pauli ilkesi.
const boxes = [
  ["1s", -36, -24],
  ["2s", -36, -12],
  ["2p", -14, -8],
  ["2p", -4, -8],
  ["2p", 6, -8],
  ["3s", -36, 2],
  ["3p", -14, 6],
  ["3p", -4, 6],
  ["3p", 6, 6],
  ["4s", -36, 18],
]
const order = [
  [0, 1], [0, -1], [1, 1], [1, -1],
  [2, 1], [3, 1], [4, 1], [2, -1], [3, -1], [4, -1],
  [5, 1], [5, -1],
  [6, 1], [7, 1], [8, 1], [6, -1], [7, -1], [8, -1],
  [9, 1], [9, -1],
]
const symbols = ["H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca"]
const Z = (t) => 1 + Math.round(19 * t)
function configuration(z) {
  const counts = {}
  for (const [b] of order.slice(0, z)) counts[boxes[b][0]] = (counts[boxes[b][0]] ?? 0) + 1
  const sup = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶" }
  return Object.entries(counts)
    .map(([k, n]) => k + sup[n])
    .join(" ")
}
function filling(c) {
  for (const [, x, y] of boxes) crate(c, 5, [x, y, 0], [9, 8, 1], 0.3, ink)
  const arrows = order.map(([b, spin]) => {
    const [, x, y] = boxes[b]
    const a = arrow(c, 6, spin > 0 ? rust : blue, 0.35)
    const dx = spin > 0 ? -1.8 : 1.8
    return { a, from: [x + dx, y - spin * 3, 0], to: [x + dx, y + spin * 3, 0] }
  })
  // Enerji ekseni
  arrow(c, 7, steel, 0.4).set([-46, -28, 0], [-46, 26, 0])
  c.animate((t) => arrows.forEach(({ a, from, to }, i) => a.set(from, to, i < Z(t) ? 1 : 0)))
}

export default {
  sources: ["Kimya 9 · MEB ders kitabı · 1. tema, 1.2.2. Atom Orbitalleri ve Elektron Dizilimi, s. 54–66"],
  parts: [
    ...closeup.parts,
    [1, "s orbitali", "Küresel", "Orbital biçimleri", "Elektronun bulunma olasılığı çekirdekten her yönde aynıdır.", "Her enerji düzeyinde bir s orbitali vardır."],
    [2, "p orbitalleri", "pₓ, pᵧ, p_z", "Orbital biçimleri", "Birbirine dik üç eksen boyunca uzanan iki loblu orbitallerdir.", "2. enerji düzeyinden itibaren bulunur."],
    [3, "d orbitali", "Dört loblu", "Orbital biçimleri", "Beş d orbitalinin dördü yonca biçimindedir.", "3. enerji düzeyinden itibaren bulunur."],
    [4, "Çekirdek", "Merkez", "Orbital biçimleri", "Orbitaller çekirdeği çevreleyen olasılık bölgeleridir.", "Orbital, elektronun bulunma olasılığının en yüksek olduğu bölgedir."],
    [5, "Orbital kutuları", "Orbital şeması", "Elektron dizilimi", "Her kutu bir orbitali gösterir ve en fazla iki elektron alır.", "Pauli ilkesi: aynı orbitaldeki iki elektronun spinleri zıttır."],
    [6, "Elektronlar", "Spin ↑ ↓", "Elektron dizilimi", "Elektronlar düşük enerjili orbitalden başlayarak yerleşir (Aufbau).", "Hund kuralı: eş enerjili orbitallere önce birer birer yerleşir."],
    [7, "Enerji", "Artan enerji", "Elektron dizilimi", "4s orbitali 3d'den önce dolar.", "Sıra: 1s 2s 2p 3s 3p 4s 3d…"],
  ],
  views: [
    closeup.view,
    {
      name: "Orbital biçimleri",
      hash: "bicim",
      labels: [1, 2, 3, 4],
      hint: "Orbitalleri çevirerek incele.",
      motion: "Dönüş",
      eye: [0, 0.2, 1],
      samples: [0.2],
      draw: shapes,
      caption: () => "s, p ve d orbitalleri.",
    },
    {
      name: "Elektron dizilimi",
      hash: "dizilim",
      labels: [5, 6, 7],
      hint: "Atom numarasını artır.",
      motion: "Atom numarası",
      eye: [0, 0, 1],
      samples: [0.36, 0.84],
      draw: filling,
      caption: (t) => symbols[Z(t) - 1] + " (Z = " + Z(t) + "): " + configuration(Z(t)),
    },
  ],
}
