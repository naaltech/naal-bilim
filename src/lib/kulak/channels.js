import { ball, curve, grid, list, path, sweep, tau, tube } from "./geometry.js"

const { cos, sin, PI } = Math
export const fluids = { 21: 0x8dcee9, 22: 0x55c3a7, 23: 0x778bcd }

// Kulak bütününde salyangozun uzun ekseni kameraya bakar.
export function spiral(t) {
  const r = 28 - 27.9 * t
  const a = PI - 0.12 + 2.55 * t * tau
  return [61 + r * cos(a), -10 + r * sin(a), -2 + 26 * t]
}

// Yakın planda eksen dikeydir. x eksenden dış duvara, y tabandan tepeye gider.
// Kesit düzlemi 2,5 tur yapan sarmalın ön yarısını kaldırır.
const radius = (t) => 27 - 22.5 * t
const height = (t) => 37 * t - 5 * t * t
const size = (t) => (7.6 - 2.65 * t) * Math.min(1, (1 - t) * 13)
export function profile(t, x, y) {
  const a = 2.5 * tau * t
  const r = radius(t) + size(t) * x
  return [r * cos(a), height(t) + size(t) * y * 0.91, -r * sin(a)]
}
const floor = -0.13
const end = 0.94
const inner = (t) => profile(t, -0.12 - 0.23 * t, sin(floor))
const roof = (t) => floor + 0.99 * Math.min(1, (end - t) / 0.06)
const rim = (t, a, r = 1) => profile(t, r * cos(a), r * sin(a))
const arcs = {
  21: (t, u) => roof(t) + (PI - floor - roof(t)) * u,
  22: (t, u) => roof(t) + (floor - roof(t)) * u,
  23: (_t, u) => PI - floor + (PI + 2 * floor) * u,
}
const cuts = [0, 0.2, 0.4, 0.6, 0.8]
const back = [
  [0, 0.2],
  [0.4, 0.6],
  [0.8, end],
]
const front = [
  [0.2, 0.4],
  [0.6, 0.8],
]

// Ön ve arka yarılar aynı kesit noktalarını ve frekans ölçeğini paylaşır.
export function channels(add) {
  const lengths = curve(path(224, (t) => profile(t * end, 0, 0))).getLengths(500)
  const distance = (t) => lengths[Math.round((500 * t) / end)] / lengths.at(-1)
  function strip(a, b, columns, fn) {
    const g = grid(Math.round((b - a) * 350), columns, (u, v, _i, j) => fn(a + (b - a) * u, v, j))
    const uv = g.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setX(i, distance(a + (b - a) * uv.getX(i)))
    return g
  }
  for (const id of [21, 22, 23]) {
    const side = (t, j) => (j === 0 || j === 26 ? inner(t) : rim(t, arcs[id](t, (j - 1) / 24)))
    const walls = (spans) => spans.map(([a, b]) => strip(a, b, 26, (t, _v, j) => side(t, j)))
    const cap = (t) => {
      const g = grid(1, 24, (u, v) => (u ? rim(t, arcs[id](t, v)) : inner(t)))
      g.attributes.uv.array.fill(0)
      return g
    }
    const rear = [...walls(back), cap(0)]
    // Helikotremada iki perilenf boşluğu arasındaki bölme sona erer.
    if (id !== 22)
      rear.push(
        grid(24, 24, (u, v) => {
          const t = end + (1 - end) * u
          return rim(t, arcs[id](t, v))
        }),
      )
    add(id, fluids[id], rear, { spiral: "both" })
    add(id, fluids[id], walls(front), { spiral: "ducts" })
    add(id, fluids[id], cuts.slice(1).map(cap), { spiral: "axis" })
  }
  for (const [id, color] of [
    [31, 0xffdf94],
    [24, 0xe47563],
  ]) {
    const corner = (t) => rim(t, id === 31 ? roof(t) : floor)
    for (const [spans, spiral] of [
      [back, "both"],
      [front, "ducts"],
    ]) {
      const surfaces = spans.flatMap(([a, b]) => [
        strip(a, b, 1, (t, v) => (v ? corner(t) : inner(t))),
        strip(a, b, 10, (t, v) => {
          const [x, y, z] = corner(t)
          const w = (0.3 - 0.1 * t) * Math.min(1, (end - t) * 40)
          const d = w * cos(v * tau)
          return [x + d * cos(t * 2.5 * tau), y + w * sin(v * tau), z - d * sin(t * 2.5 * tau)]
        }),
      ])
      add(id, color, surfaces, { spiral })
    }
    add(
      id,
      color,
      cuts.map((t) => tube([inner(t), corner(t)], 0.21, 4, 10)),
      { spiral: "axis" },
    )
  }
  modiolus(add)
}

function modiolus(add) {
  const axis = { spiral: "axis" }
  const bone = 0xe5be8c
  // Modiolusun ön yarısı kesitle birlikte kalkar. Lifler kesit yüzünde izlenebilir.
  const shaft = (t) => 11.6 * (1 - t) ** 0.86
  const wall = (side) =>
    grid(50, 32, (t, u) => [shaft(t) * cos(PI * u), -6 + 36 * t, side * shaft(t) * sin(PI * u)])
  add(38, bone, wall(-1), { spiral: "both" })
  add(38, bone, wall(1), { spiral: "ducts" })
  add(
    38,
    bone,
    grid(50, 1, (t, u) => [shaft(t) * (2 * u - 1), -6 + 36 * t, 0]),
    axis,
  )
  const branches = [],
    fibers = [],
    ganglia = [],
    rings = [],
    organs = []
  for (const [k, t] of cuts.entries()) {
    const sign = k % 2 ? -1 : 1
    const [x, y] = inner(t)
    const r = size(t)
    const g = x - sign * r * 1.13
    const base = sign * (5.6 - 5.1 * t)
    rings.push(
      tube(
        path(64, (u) => rim(t, u * tau, 1.048)),
        0.46,
        72,
        10,
      ),
    )
    branches.push(
      sweep(
        [
          [base, y - 2, -1.9],
          [g, y, -1.05],
          [x, y, -0.4],
        ],
        (v) => 0.42 + 1.64 * (1 - v) ** 0.8,
        24,
        12,
      ),
    )
    ganglia.push(ball(g, y, 0.62, 1.47, 1.1, 0.82))
    organs.push(ball(x + sign * r * 0.4, y + 0.48, 0.39, r * 0.2, 0.52, 0.41))
    for (let i = 0; i < 6; i++) {
      const d = (i - 2.5) * 0.18
      const root = sign * (0.26 * (6 * Math.floor((4 - k) / 2) + i) + 0.13)
      fibers.push(
        tube(
          [
            [x + sign * r * 0.38, y + 0.24 + d * 0.26, 0.44],
            [x, y + d * 0.4, 0.45],
            [g, y + d, 0.65],
            [base + d, y - 1.8, 0.85],
            [root, y - 5, 0.66],
            [root, -8, 0.7],
            [root, -11, 0.7],
          ],
          0.125,
          60,
          6,
        ),
      )
    }
  }
  add(38, bone, branches, axis)
  add(39, 0xf1ab41, ganglia, axis)
  add(30, 0xd99137, organs, axis)
  add(10, 0xfabb46, fibers, axis)
  add(9, 0xf2cf9c, rings, { ...axis, decorative: true })
  add(
    10,
    0xe89c36,
    list(16, (i) =>
      tube(
        [
          [i * 0.5 - 3.75, -11, -0.45],
          [i * 0.5 - 3.75, -6, -0.45],
          [0, 2, -0.45],
        ],
        0.43,
        16,
        8,
      ),
    ),
    { spiral: "both" },
  )
}
