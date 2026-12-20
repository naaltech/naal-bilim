import { BufferGeometry, Float32BufferAttribute, CylinderGeometry } from "three"
import { beads, line, loop, tau, PI, cos, sin } from "./forms.js"
import { jade, gold, blue, aqua, plum, iris, rust, place } from "./atlas.js"

export const phageSource = [
  "Structure and function of bacteriophage T4",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC4275845/",
]

// İki beşgen kuşak ve iki kutup. Kesitte yalnız ön yüzleri kaldır,
// arka duvarı ve pencereye komşu yüzlerin kenarlarını koru.
function capsid(c, id, parent, cut, small) {
  const points = [
    [0, 15.5, 0],
    [0, 1.5, 0],
  ]
  for (const sign of [1, -1])
    loop(5, (t) => {
      const a = tau * t + (sign === 1 ? 0 : PI / 5)
      points.push([5.65 * sin(a), 8.5 + sign * 3.18, 5.65 * cos(a)])
    })
  const vertices = [],
    edges = new Set(),
    studs = []
  function face(a, b, d) {
    const ids = [a, b, d]
    if (cut && ids.reduce((z, i) => z + points[i][2], 0) > 4) return
    for (const [j, i] of ids.entries()) {
      vertices.push(...points[i])
      const k = ids[(j + 1) % 3]
      const key = Math.min(i, k) * points.length + Math.max(i, k)
      if (!small && !edges.has(key)) c.tube(id, [points[i], points[k]], 0.105, plum, parent)
      edges.add(key)
    }
    if (small) return
    for (let u = 1; u <= 4; u++)
      for (let v = 1; v <= 5 - u; v++) {
        const p = points[a].map((x, i) => (u * x + v * points[b][i] + (6 - u - v) * points[d][i]) / 6)
        studs.push([...p, 0.32])
      }
  }
  loop(5, (_, i) => {
    const j = (i + 1) % 5
    face(0, 2 + i, 2 + j)
    face(2 + i, 7 + i, 2 + j)
    face(7 + i, 7 + j, 2 + j)
    face(1, 7 + j, 7 + i)
  })
  const geo = new BufferGeometry()
  geo.setAttribute("position", new Float32BufferAttribute(vertices, 3))
  c.mesh(id, geo, iris, parent)
  if (!small) beads(c, id, 0x9674bb, studs, parent, 8)
}

export function phage(c, { id, dna = 2, cut = false, small = false, surface, parent } = {}) {
  const g = c.group(parent)
  if (id == null) {
    c.pin(1, [-3.4, 10.2, 4])
    c.pin(3, [-1, 1.6, 1])
    c.pin(4, [1.2, -3.5, 1])
    c.pin(5, [-2.4, -9, 1])
    c.pin(6, [6.8, -6, 2])
    c.pin(12, [3.2, -10, 1])
    if (cut) c.pin(2, [2, 8.2, 2])
  }
  const part = (n) => id ?? (n === 11 && !cut ? 4 : n)
  const head = c.group(g)
  const shaft = c.group(g)
  const sheath = c.group(g)
  capsid(c, part(1), head, cut, small)
  const genome = place(c, [0, 1.8, 0], 1, 0, head)
  if (cut) {
    const strand = line(112, (t) => {
      const a = tau * 6.7 * t
      const r = 3.75 * sin(PI * t) ** 0.64
      return [r * cos(a), 11.8 * t + 0.48 * sin(2 * a), r * sin(a)]
    })
    c.tube(dna, strand, 0.34, rust, genome)
  }
  const collar = (n, y, h, top, bottom, color, sides = 12) => {
    const mount = n === 3 ? head : n === 4 ? sheath : n === 11 ? shaft : g
    const m = c.mesh(part(n), new CylinderGeometry(top, bottom, h, sides), color, mount)
    m.position.y = y
  }
  collar(3, 1.48, 1.45, 1.6, 1.28, gold)
  collar(3, 0.72, 0.48, 2.16, 2.16, plum)
  if (cut) {
    const tube = new CylinderGeometry(0.69, 0.69, 11.2, 20, 1, true, 0.82, tau - 1.64)
    c.mesh(part(11), tube.translate(0, -5, 0), blue, shaft)
  } else collar(11, -5, 11.2, 0.69, 0.69, blue)
  if (small) {
    collar(4, -3.95, 8.9, 1.52, 1.52, jade)
  } else {
    // Lifle çevrili kılıfın kesitinde ortadaki tüp görünür.
    const knots = []
    loop(12, (_, i) => {
      const y = 0.1 - i * 0.74
      loop(6, (u) => {
        const a = tau * u + 0.27 * i
        if (!cut || sin(a) < 0.65) knots.push([1.17 * cos(a), y, 1.17 * sin(a), 0.69, 0.49, 0.69])
      })
    })
    beads(c, part(4), jade, knots, sheath)
    if (!cut) collar(4, -3.95, 8.8, 1.26, 1.26, aqua)
  }
  collar(5, -8.7, 1.1, 1.66, 3.15, plum, 6)
  collar(5, -9.42, 0.48, 3.16, 2.96, gold, 6)
  const tip = c.tube(
    part(11),
    [
      [0, 0, 0],
      [0, -2.15, 0],
    ],
    [0.67, 0.12],
    blue,
    shaft,
  )
  tip.position.y = -9.65
  const joints = [],
    ends = []
  loop(6, (t) => {
    const a = tau * t + 0.28
    const at = (r, y) => [r * cos(a), y, r * sin(a)]
    const foot = (r, y) => at(r, surface ? surface(r * sin(a)) : y)
    const base = at(2.6, -9.18),
      joint = at(6.6, -5.46),
      end = foot(9.4, -14.2)
    c.tube(part(6), [base, joint], 0.255, blue, g)
    c.tube(part(6), [joint, end], [0.245, 0.14], jade, g)
    joints.push([...joint, 0.42])
    ends.push([...end, 0.26])
    c.tube(part(12), [base, foot(3.72, -11.45)], [0.37, 0.12], plum, g)
  })
  beads(c, part(6), gold, joints, g, 10)
  beads(c, part(6), blue, ends, g, 8)
  return { g, genome, head, sheath, shaft }
}
