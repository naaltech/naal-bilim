import * as T from "three"
import { drawing, path } from "./shapes"
import { reflexes } from "./reflexes"

const { cos, sin, PI } = Math
const border = [
  [0, 29],
  [0.8, 33],
  [3, 34],
  [11, 34],
  [19, 32],
  [24, 29],
  [26, 26],
  [28, 26],
  [35, 20],
  [40, 10],
  [41, 1],
  [39, -13],
  [33, -22],
  [26, -27],
  [20, -31],
  [11, -34],
  [5, -34],
  [2, -32],
  [1.4, -25],
  [1, -13],
  [0, -10],
]
const posterior = [
  [10, 6],
  [13, 11],
  [16, 19],
  [20, 23],
  [25, 25],
  [27, 25.7],
  [25.6, 23],
  [24, 21],
  [23, 16],
  [21, 11],
  [19, 7],
  [19, 5],
]
const middle = [
  [0, 3.2],
  [5, 3.4],
  [8, 4.5],
  [10, 6],
  [19, 5],
  [19, 2],
  [21, -1],
  [23, -3],
  [8, -5],
  [5, -3.9],
  [0, -3.5],
]
const anterior = [
  [23, -3],
  [27, -5],
  [28, -8],
  [25, -11],
  [23.6, -14],
  [23.7, -19],
  [25, -24],
  [21, -22],
  [15, -19],
  [11, -15],
  [9, -9],
  [8, -5],
]
const mirror = (line) => line.map(([x, y]) => [-x, y]).reverse()
function smooth(points) {
  const curve = path(points.map((pt) => [...pt, 0]))
  return curve.getPoints((points.length - 1) * 6).map((v) => new T.Vector2(v.x, v.y))
}
const outer = smooth([...border, ...mirror(border).slice(1)])
const right = [
  ...smooth(middle.slice(0, 4)),
  ...smooth(posterior).slice(1),
  ...smooth(middle.slice(4, 8)).slice(1),
  ...smooth(anterior).slice(1),
  ...smooth(middle.slice(8)).slice(1),
]
const both = (pts) => [
  ...pts,
  ...pts
    .slice(1, -1)
    .reverse()
    .map((v) => new T.Vector2(-v.x, v.y)),
]
function core({ paint, tube }, depth) {
  function column(id, contour, holes, col) {
    const shape = new T.Shape(contour)
    shape.holes = holes.map((h) => new T.Path(h))
    const g = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false })
    paint(id, g.translate(0, 0, -depth), col)
  }
  const grey = both(right)
  column(1, outer, [grey], 0xf6dfb8)
  const bridge = both([
    ...smooth(middle.slice(0, 4)),
    ...smooth(middle.slice(4, 8)),
    ...smooth(middle.slice(8)),
  ])
  const canal = new T.Path().absarc(0, 0, 1.85, 0, PI * 2).getPoints(18)
  column(2, bridge, [canal], 0xbc816c)
  column(3, canal, [], 0x81cbd0)
  for (const side of [-1, 1]) {
    const reflect = (pt) => new T.Vector2(pt.x * side, pt.y)
    column(4, smooth(posterior).map(reflect), [], 0xba7d68)
    column(5, smooth(anterior).map(reflect), [], 0xbc7960)
    // İnce sınır çizgisi ile iki dokunun ortak kenarını izle.
    for (const z of [0, -depth])
      tube(
        2,
        right.map((pt) => [side * pt.x, pt.y, z]),
        0.235,
        0x804332,
        166,
        6,
      )
  }
  for (const z of [0, -depth])
    tube(
      3,
      canal.map((pt) => [pt.x, pt.y, z]),
      0.48,
      0x854336,
      40,
      8,
    )
}
function roots({ tube, oval }, side, z, slice) {
  const coord = (pts) => pts.map(([x, y, d = 0]) => [x * side, y, z + d])
  const palette = [0xf3c36e, 0xffda86, 0xe7a756, 0xffcf71]
  for (const d of [1, -1]) {
    const id = d === 1 ? 6 : 7
    const y = d === 1 ? 26 : -26
    for (let j = 0; j < 8; j++) {
      const h = (j - 3.5) / 3.5
      const skew = 0.4 * sin(j * 22)
      const fan = slice ? h * 2 : h * 15
      const root = coord([
        [23 + 2 * h, y - 2 * d, fan],
        [30 + h, y + d * (2 + 2 * h), fan * 0.94],
        [39 + h, y + d * (4 + h * 3), fan * 0.65],
        [47, y + d * (4.2 + h * 2), fan * 0.23],
        [55, y + d * (2 + h * 1.7), h + skew],
      ])
      tube(id, root, (t) => 0.68 + 0.43 * t, palette[j % 4], 23, 9)
      root.forEach((p) => (p[0] += side * 0.67))
      tube(id, root, 0.15, 0xb46736, 22, 5)
    }
    const route = coord([
      [44, y + d * 4],
      [52, y + d * 3],
      [64, d * 24],
      [73, d * 16],
      [82, d * 6],
      [88, d * 2],
      [92, d * 1.4],
    ])
    const size = (t) =>
      1.7 + 1.2 * Math.min(1, t * 5) + (d > 0 ? 3.75 * Math.exp(-(((t - 0.48) * 6) ** 2)) : 0)
    const curve = tube(id, route, size, 0xf6bd5d, 55, 18)
    if (d > 0) {
      const pts = Array.from({ length: 19 }, (_, i) => curve.getPointAt(0.21 + (0.56 * i) / 18).toArray())
      tube(8, pts, (t) => size(0.21 + 0.56 * t) + 0.36 * sin(t * PI) - 0.04, 0xecaa62, 40, 22)
    }
    const { normals, binormals } = curve.computeFrenetFrames(32, false)
    for (let j = 0; j < 14; j++) {
      const pts = normals.map((normal, i) => {
        const t = i / 32,
          angle = (j * PI) / 7 + t * 0.65 + 0.085 * sin(j + t * 11)
        const r = size(t) + 0.08
        return curve
          .getPointAt(t)
          .addScaledVector(normal, cos(angle) * r)
          .addScaledVector(binormals[i], sin(angle) * r)
          .toArray()
      })
      tube(id, pts, 0.185, palette[j % 4], 32, 5)
    }
  }
  const trunk = coord([
    [85, 0],
    [90, 0],
    [98, 0.35],
    [104, 1],
    [109, 0.8],
  ])
  tube(9, trunk, (t) => 4.7 - 0.55 * t, 0xf0b357, 24, 20)
  for (let j = 0; j < 15; j++) {
    const a = (j * 2 * PI) / 15
    tube(
      9,
      trunk.map(([x, y, z], i) => [
        x,
        y + cos(a + i * 0.09) * (4.5 - i * 0.14),
        z + sin(a + i * 0.09) * (4.5 - i * 0.14),
      ]),
      0.45,
      palette[j % 4],
      21,
      7,
    )
  }
  for (const d of [-1, 1]) {
    tube(
      9,
      coord([
        [103, d],
        [110, d * 1.5],
        [115, d * 4],
        [119, d * 6],
      ]),
      (t) => 3.25 - 1.25 * t,
      0xf5c66f,
      18,
      12,
    )
    for (let j = -1; j <= 1; j++) {
      tube(
        9,
        coord([
          [113, d * 2, j],
          [118, d * 5 + j, j],
          [121, d * 6 + j, j * 1.3],
        ]),
        0.98,
        palette[1 + j],
        12,
        7,
      )
      const tip = coord([[121, d * 6 + j, j * 1.3]])[0]
      oval(9, tip, [0.3, 1.02, 1.02], 0xc87a3d, side * d * 0.28, 12)
      oval(9, tip, [0.38, 0.74, 0.74], 0xffdb88, side * d * 0.28, 12)
    }
  }
}
function membranes({ grid, tube }) {
  // Üst kenarları kademeli kesilmiş kılıflar. Ön yüzde açılan pencere damarları gösterir.
  for (const [id, r, start, gap, color] of [
    [12, 11, 38, 0.96, 0xd69a81],
    [11, 8.5, 26, 0.68, 0xf4c9b0],
    [14, 6.5, 23, 0.58, 0x95ced5],
    [10, 0.4, 5, 0.12, 0xf4c596],
  ]) {
    const surface = (t, v, R = 0) => {
      const a = gap + t * (2 * PI - 2 * gap)
      const top = start + 5 * cos(a * 2.1) + 4 * sin(a * 3.6) + 5
      const flare = (1 - v) ** 2 * (id === 10 ? 0 : 3)
      return [(41 + r + R + flare) * sin(a), -(34.7 + r + R + flare) * cos(a), -top - (92 - top) * v]
    }
    grid(id, 132, 24, surface, color)
    grid(id, 132, 5, (t, v) => surface(t, 0, -v * (id === 14 ? 5 : 1.25)), color)
    for (const side of [0, 1]) grid(id, 24, 5, (t, v) => surface(side, t, -v * (id === 14 ? 5 : 1.25)), color)
    if (id === 14) continue
    tube(
      id,
      Array.from({ length: 97 }, (_, i) => surface(i / 96, 0)),
      0.58,
      color,
      124,
    )
    for (const j of [0, 1])
      tube(
        id,
        Array.from({ length: 22 }, (_, i) => surface(j, i / 21)),
        0.63,
        color,
        26,
      )
    for (let j = 0; j < 124; j++) {
      const pts = Array.from({ length: 9 }, (_, i) =>
        surface((j + 0.5 + 0.2 * sin(i + j)) / 124, i / 8, 0.035),
      )
      tube(id, pts, 0.126, j % 3 === 1 ? 0xb77157 : 0xffe8bb, 13, 4)
    }
  }
}
function vessels({ tube }) {
  const surface = (a, z) => [(42 + 0.3 * sin(z * 0.2)) * sin(a), -35.5 * cos(a), z]
  const artery = (z) => [0.68 * sin(z * 0.28) + 0.48 * cos(z * 0.52), -34.5, z]
  tube(
    13,
    Array.from({ length: 52 }, (_, j) => artery(-j * 1.8)),
    1.44,
    0xba392d,
    120,
    14,
  )
  // Damarları silindirin teğet düzleminde dallandırıp piyanın üzerine yatır.
  const at = (x, z) => surface(x / 42, z)
  function twig(x, z, heading, length, radius, seed, level) {
    const pts = [at(x, z)],
      fork = []
    for (let i = 1; i <= 12; i++) {
      const a = heading + 0.41 * sin(seed + i * 0.79) + 0.26 * cos(seed * 0.76 + i * 0.32)
      x += (length / 12) * cos(a)
      z += (length / 12) * sin(a)
      pts.push(at(x, z))
      if ((i === 5 || i === 10) && level > 0) fork.push([x, z, i])
    }
    tube(13, pts, (t) => radius * (1 - 0.78 * t), level === 2 ? 0xc64a35 : 0xba5a3d, 22, 7)
    for (const [u, v, i] of fork) {
      const direction = (i === 5 ? 1 : -1) * Math.sign(sin(seed * 47))
      twig(
        u,
        v,
        heading + direction * (0.86 + 0.3 * sin(seed)),
        length * (0.44 + sin(seed + i) * 0.12),
        radius * 0.51,
        seed + i * 0.96,
        level - 1,
      )
    }
  }
  for (const side of [-1, 1]) {
    for (const [index, z] of [-15, -27, -44, -57, -70, -82].entries()) {
      const start = z + 3.8 * sin(index * 17 + side * 3.7)
      const [x] = artery(start)
      const angle = side === 1 ? 0 : PI
      const key = side * (13 + index * 1.76)
      twig(x, start, angle + 0.28 * sin(key), 36 + 7 * cos(key), 1.03 + 0.2 * cos(key), key, 2)
      twig(x, start, angle + 0.67 * sin(key + 0.72), 15, 0.55, key + 1, 1)
    }
  }
}
export function anatomy(scene, material) {
  const pen = drawing(scene, material)
  pen.layer("full")
  core(pen, 92)
  for (const side of [-1, 1]) for (const z of [-21, -65]) roots(pen, side, z, false)
  membranes(pen)
  vessels(pen)
  pen.layer("slice")
  core(pen, 8)
  roots(pen, 1, -4, true)
  pen.layer("left")
  roots(pen, -1, -4, true)
  reflexes(pen)
  return pen.finish()
}
export function adjust(meshes, value) {
  for (const m of meshes) {
    const { id } = m.userData
    if (id >= 10 && id <= 14) {
      const f = (value / 100) * { 10: 0.06, 13: 0.06, 11: 0.36, 12: 0.72, 14: 0.15 }[id]
      m.scale.set(1 + f, 1 + f, 1)
      m.position.z = -25 * f
    }
  }
}
