import { beads, line, loop, sheet, ease, tau, PI, sin, cos } from "./forms.js"
import { jade, gold, rust, blue, aqua, plum, place, oval } from "./atlas.js"

// Uçları yarım küre olan çomak. Ön yüzdeki pencere kutuplara doğru
// daralır. Her katmanın dış yüzeyi ile kesit boyunca uzanan kenarı birleşir.
export const radius = 15
const half = 17
const limit = half + (radius * PI) / 2
const opening = (s) => 1.16 * Math.sqrt(Math.max(0, 1 - (Math.max(0, Math.abs(s) - 16) / 14) ** 2))
function surface(s, a, r) {
  const x = Math.max(-half, Math.min(half, s))
  const b = (s - x) / radius
  return [x + r * sin(b), r * cos(b) * sin(a), r * cos(b) * cos(a)]
}

function layers(c, g, ids, breakApart) {
  // Litik döngüde iki yarının kesik kenarları ayrılana kadar aynı eğriyi izler.
  const halves = breakApart ? [c.group(g), c.group(g)] : [c.group(g)]
  function shell(id, length, n, m, point, color) {
    halves.forEach((parent, i) => {
      const mesh = sheet(n / halves.length, m, (u, v) => {
        const t = (2 * (i + u)) / halves.length - 1
        const p = point(length * t, v)
        if (breakApart) p[0] += (1 - Math.abs(t)) * (1.4 * sin(p[1] * 1.3) + cos(p[2] * 1.8))
        return p
      })
      c.mesh(id, mesh, color, parent)
    })
  }
  const walls = [
    [15, 13.9, aqua, 0x66b5ac],
    [13.9, 12.9, gold, 0xf5cc76],
    [12.9, 12.15, jade, 0x297f78],
  ]
  walls.forEach(([outer, inner, color, edge], i) => {
    const id = ids[i]
    shell(
      id,
      limit,
      104,
      60,
      (s, v) => {
        const a = opening(s)
        return surface(s, a + (tau - 2 * a) * v, outer)
      },
      color,
    )
    for (const side of [-1, 1]) {
      shell(
        id,
        30,
        90,
        4,
        (s, v) => {
          return surface(s, side * opening(s), outer + (inner - outer) * v)
        },
        edge,
      )
    }
  })
  shell(
    ids[2],
    30,
    90,
    40,
    (s, v) => {
      const [x, y, z] = surface(s, opening(s), 12.15)
      const f = v * 2 - 1
      return [x, f * y, z - (1 - f * f) * (z - 0.4) * Math.min(1, y / 7)]
    },
    0xc3e6cd,
  )
  return halves
}

function coat(c, g, id) {
  const roots = []
  loop(84, (t, i) => {
    const s = (2 * t - 1) * (limit - 2)
    const a = (i * 2.4) % tau
    if (Math.abs(s) < 11 && sin(a) > 0.64) return
    if (cos(a) > cos(opening(s) + 0.13)) return
    const len = 3.6 + 1.2 * sin(i * 13)
    const root = surface(s, a, radius - 0.2)
    roots.push([...root, 0.42])
    c.tube(
      id,
      [root, surface(s + 0.45, a, radius + len * 0.54), surface(s + 1.2, a + 0.08 * sin(i), radius + len)],
      [0.23, 0.19, 0.085],
      jade,
      g,
    )
  })
  beads(c, id, jade, roots, g, 8)
}

function flagella(c, parent, id) {
  const g = place(c, [half + radius - 1, 0, 0], 1, 0, parent)
  for (const side of [-1, 1]) {
    const path = line(52, (t) => {
      const a = 10 * t + side * 1.8
      const r = 3.5 * ease(t * 4)
      return [21 * t, side * (2 + 6 * t) + r * sin(a), r * cos(a)]
    })
    c.tube(id, path, [0.56, 0.42, 0.31, 0.12], blue, g)
    c.ball(id, [0.94, side * 2, 0], [0.7, 0.94, 0.94], gold, null, g)
  }
  return g
}

// Profaj, kromozomun iki ucunu birleştiren renkli parça.
function chromosome(c, g, id, prophage) {
  const strand = line(168, (t) => {
    const a = tau * (t + 0.16)
    const b = 11 * a + 0.7 * sin(5 * a) + 0.45 * cos(3 * a)
    return [
      14 * cos(a) + 3.5 * sin(b),
      4.3 * sin(a) + 2.35 * cos(b) - 1.35 + 0.76 * sin(4 * a),
      5.7 + 1.55 * sin(b + a) + 0.8 * sin(3 * a),
    ]
  })
  if (prophage) {
    c.tube(prophage, strand.slice(0, 26), 0.76, rust, g)
    c.tube(id, strand.slice(25), 0.62, plum, g)
  } else c.tube(id, strand, 0.62, plum, g)
}

export function bacterium(c, { host, prophage, breakApart = false } = {}) {
  const g = c.group()
  const halves = layers(c, g, host ? [host, host, host] : [1, 2, 3], breakApart)
  const contents = c.group(g)
  coat(c, contents, host || 8)
  const tail = flagella(c, halves.at(-1), host || 7)
  const dna = c.group(g)
  chromosome(c, dna, host ? 2 : 4, prophage)
  const grains = []
  loop(122, (t, i) => {
    const x = 46 * t - 23,
      y = 9.9 * sin(i * 2.4)
    if (Math.abs(x) > 18 && Math.abs(y) > 7) return
    if (Math.abs(x) < 5 && y > 3) return
    grains.push([x, y, 4.4 + sin(7 * i), 0.39 + 0.12 * cos(9 * i)])
  })
  beads(c, host || 6, blue, grains, contents, 10)
  if (!host) {
    for (const x of [-21, 21]) oval(c, 5, [x, 0, 7.4], 2.4, 3.3, 0.47, rust, g)
    c.pin(1, [-23, 10, 9])
    c.pin(2, [13, -12, 5])
    c.pin(3, [-12, -11, 5])
    c.pin(4, [10, 2, 7])
    c.pin(5, [-21, 3, 7])
    c.pin(6, [-10, 9, 5])
    c.pin(8, [29, 10, 3])
    c.animate((t) => (tail.rotation.x = t * tau))
  }
  return { g, halves, contents, dna }
}
