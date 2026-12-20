import { ball, curve, grid, path, tau, tube } from "./geometry.js"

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
const radius = (t) => 27 - 19 * t
const height = (t) => 37 * t - 5 * t * t
const size = (t) => 7.6 - 2.65 * t
export function profile(t, x, y) {
  const a = 2.5 * tau * t
  const r = radius(t) + size(t) * x
  return [r * cos(a), height(t) + size(t) * y * 0.91, -r * sin(a)]
}
const floor = -0.13
const end = 0.94
const inner = (t) => profile(t, -0.12 - 0.23 * t, sin(floor))
// Zarlar ve kemik spiral lamina helikotremadan önce incelerek sonlanır.
function partition(t) {
  const u = Math.max(0, Math.min(1, (end - t) / 0.07))
  return u * u * (3 - 2 * u)
}
const roof = (t) => floor + 0.99 * partition(t)
const lip = (t, side) => PI - floor + side * 0.16 * partition(t)
const rim = (t, a, r = 1) => profile(t, r * cos(a), r * sin(a))
const arcs = {
  21: (t, u) => roof(t) + (lip(t, -1) - roof(t)) * u,
  22: (t, u) => roof(t) + (floor - roof(t)) * u,
  23: (t, u) => lip(t, 1) + (tau + floor - lip(t, 1)) * u,
}
const cuts = [0, 0.2, 0.4, 0.6, 0.8]
const bone = 0xe5be8c
const shaft = (t) => radius(t) - 1.11 * size(t)
const ganglion = (t) => [profile(t, -1.4, 0)[0], inner(t)[1], 0.46]
export const axisGanglion = ganglion(cuts[1])
export const leftVestibule = rim(0.23, 1.24)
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
  const halves = [
    [back, "both"],
    [front, "ducts"],
  ]
  // İlk kesit iki görünümde de açıktır.
  function faces(id, color, shape, decorative = false) {
    const base = shape(0)
    // Frekans bandı kesit yüzüne taşmasın.
    base.attributes.uv.array.fill(-1)
    add(id, color, base, { spiral: "both", decorative })
    add(id, color, cuts.slice(1).map(shape), { spiral: "axis", decorative })
  }
  for (const id of [21, 22, 23]) {
    const side = (t, j) => (j === 0 || j === 26 ? inner(t) : rim(t, arcs[id](t, (j - 1) / 24)))
    const walls = (spans) => spans.map(([a, b]) => strip(a, b, 26, (t, _v, j) => side(t, j)))
    const cap = (t) => grid(1, 24, (u, v) => (u ? rim(t, arcs[id](t, v)) : inner(t)))
    const rear = walls(back)
    // Son kesiti yarım elips boyunca kapat. İki perilenf boşluğu burada birleşir.
    if (id !== 22)
      rear.push(
        grid(32, 24, (u, v) => {
          const angle = (u * PI) / 2
          return rim(end + (1 - end) * sin(angle), arcs[id](end, v), cos(angle))
        }),
      )
    add(id, fluids[id], walls(front), { spiral: "ducts" })
    add(id, fluids[id], rear, { spiral: "both" })
    faces(id, fluids[id], cap)
  }
  for (const [id, color] of [
    [31, 0xffdf94],
    [24, 0xe47563],
  ]) {
    const corner = (t) => rim(t, id === 31 ? roof(t) : floor)
    for (const [spans, spiral] of halves) {
      const surfaces = spans.flatMap(([a, b]) => [
        strip(a, b, 1, (t, v) => (v ? corner(t) : inner(t))),
        strip(a, b, 10, (t, v) => {
          const [x, y, z] = corner(t)
          const w = (0.3 - 0.1 * t) * partition(t)
          const d = w * cos(v * tau)
          return [x + d * cos(t * 2.5 * tau), y + w * sin(v * tau), z - d * sin(t * 2.5 * tau)]
        }),
      ])
      add(id, color, surfaces, { spiral })
    }
    faces(id, color, (t) => tube([inner(t), corner(t)], 0.21, 4, 10))
  }

  // Kemik raf, eksenden iki kanalın iç kenarlarına ve zarların birleştiği noktaya uzanır.
  function shelf(t, j) {
    if (j === 2) return inner(t)
    const edge = rim(t, lip(t, j < 2 ? -1 : 1))
    if (j === 1 || j === 3) return edge
    const [x, , z] = profile(t, -1.32, 0)
    return [x, edge[1], z]
  }
  for (const [spans, spiral] of halves)
    add(
      38,
      bone,
      spans.map(([a, b]) => strip(a, b, 4, (t, _v, j) => shelf(t, j))),
      { spiral },
    )
  faces(38, bone, (t) =>
    grid(2, 1, (u, v, i) => {
      const [x, y] = shelf(t, v ? 4 - i : i)
      return [x, y, 0.08 * (1 - u)]
    }),
  )
  faces(
    9,
    0xf2cf9c,
    (t) =>
      tube(
        path(64, (u) => rim(t, u * tau, 1.048)),
        0.46,
        72,
        10,
      ),
    true,
  )
  modiolus(add)
}

function modiolus(add) {
  const axis = { spiral: "axis" }
  // Eksen her turda iç duvarı izler. Üst ucunu yuvarla ve tabanı kapat.
  function outline(u) {
    const t = -0.16 + 1.2 * u
    if (t <= 0.88) return [shaft(t) - 3 * (Math.min(0, t) / 0.16) ** 2, height(t)]
    const angle = (((t - 0.88) / 0.16) * PI) / 2
    const tip = 0.88 + 0.16 * sin(angle)
    return [shaft(tip) * cos(angle), height(tip)]
  }
  for (const side of [-1, 1]) {
    const wall = grid(72, 48, (u, v) => {
      const [r, y] = outline(u)
      return [r * cos(PI * v), y, side * r * sin(PI * v)]
    })
    const [r, y] = outline(0)
    const base = grid(1, 48, (u, v) => [u * r * cos(PI * v), y, side * u * r * sin(PI * v)])
    add(38, bone, [wall, base], { spiral: side < 0 ? "both" : "ducts" })
  }
  add(
    38,
    bone,
    grid(72, 1, (u, v) => {
      const [r, y] = outline(u)
      return [r * (2 * v - 1), y, 0]
    }),
    axis,
  )
  const fibers = [],
    ganglia = [],
    organs = []
  for (const [k, t] of cuts.entries()) {
    const sign = k % 2 ? -1 : 1
    const [x, y] = inner(t)
    const r = size(t)
    const [g, , z] = ganglion(t)
    ganglia.push(ball(g, y, z, r * 0.21, r * 0.16, 0.82))
    organs.push(ball(x + sign * r * 0.4, y + 0.48, 0.39, r * 0.2, 0.52, 0.41))
    // Üst turun lifleri ortada, tabana yakın turların lifleri dışta kalır.
    const bundle = k % 2 ? (k - 1) / 2 : cuts.length - 1 - k / 2
    for (let i = 0; i < 6; i++) {
      const d = (i - 2.5) * 0.14
      const root = 0.24 * (6 * (bundle - cuts.length / 2) + i + 0.5)
      fibers.push(
        tube(
          [
            [x + sign * r * 0.38, y + 0.24 + d * 0.26, 0.44],
            [x, y + d * 0.4, 0.45],
            [g, y + d, z],
            [root + (g - root) * 0.25, y - 1.4 + d, 0.55],
            [root, y - 4.8, 0.55],
            [root, -8, 0.55],
            [root, -11, 0.55],
          ],
          0.115,
          84,
          6,
        ),
      )
    }
  }
  add(39, 0xf1ab41, ganglia, axis)
  add(30, 0xd99137, organs, axis)
  add(10, 0xfabb46, fibers, axis)
  add(
    10,
    0xe89c36,
    grid(1, 32, (u, v) => [3.6 * cos(v * tau), -11 + u * 6, 0.46 * sin(v * tau)]),
    axis,
  )
}
