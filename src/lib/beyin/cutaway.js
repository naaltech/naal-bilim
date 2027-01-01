// Beyinciğin içi: sol yarım küre bütün, sağ yarım kürenin üst parçası kaldırılmış.
// Kesitte kabuk, ak madde ve derin çekirdekler, yanda beyin sapına giden üç sap görünür.
import * as T from "three"
import { path } from "@/lib/omurilik/shapes"
import { shell, partition, profile, subset, center, smooth } from "./cerebellum.js"
import { curve, grow, midline, slice, border } from "./arbor.js"
import { relief } from "./model.js"

const { sin, cos, PI, hypot, atan2 } = Math
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const ramp = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
export const tones = {
  white: [0.99, 0.875, 0.7],
  granular: [0.72, 0.3, 0.43],
  molecular: [0.92, 0.62, 0.68],
}
export const tissue = (d, groove) =>
  mix(
    mix(mix(tones.white, tones.granular, ramp(-0.06, 0.09, d)), tones.molecular, ramp(0.43, 0.56, d)),
    [0.33, 0.1, 0.17],
    0.85 * groove,
  )

// Kesit yüzünü ak madde ve kabuk olarak ikiye ayırıp boyar.
function paintFace(pen, face, geometry, ids, keep = () => true) {
  const n = face.points.length
  const dye = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) dye.set(tissue(face.layer[i], face.sulcus[i]), i * 3)
  geometry.setAttribute("dye", new T.BufferAttribute(dye, 3))
  geometry.deleteAttribute("ao")
  const faces = [[], []]
  const { array } = geometry.index
  for (let i = 0; i < array.length; i += 3) {
    const t = [array[i], array[i + 1], array[i + 2]]
    if (!t.every((v) => keep(face.points[v]))) continue
    faces[+(t.reduce((s, v) => s + face.layer[v], 0) / 3 > 0.02)].push(...t)
  }
  faces.forEach((list, k) => pen.paint(ids[k], subset(geometry, list)))
}

// Dış yüzün boyası: yaprak sırtları açık, olukların dibi koyu.
export function paintShell(pen, geometry, classify) {
  const { ao, medium } = geometry.attributes
  const dye = new Float32Array(ao.count * 3)
  for (let i = 0; i < ao.count; i++) {
    const m = medium.getX(i)
    const shade = (1 - ao.getX(i)) * 1.15
    const base = m < 9 ? tones.white : mix([0.64, 0.27, 0.42], [0.92, 0.6, 0.68], (0.5 - 0.5 * cos(m * 2 * PI)) ** 0.8)
    dye.set(mix(base, [0.42, 0.13, 0.25], shade), i * 3)
  }
  geometry.setAttribute("dye", new T.BufferAttribute(dye, 3))
  geometry.deleteAttribute("ao")
  geometry.deleteAttribute("medium")
  for (const [id, g] of partition(geometry, classify)) pen.paint(id, g)
}

// Sağ yarım kürenin yatay kesiti. Düzlem koordinatları: x arkaya, w orta hattan yana.
function horizontal(geometry) {
  const { position } = geometry.attributes
  const { columns, tracks } = geometry.userData
  const m = columns + 1
  const edge = (row) =>
    Array.from({ length: m }, (_, j) => [position.getX(row * m + j), Math.abs(position.getZ(row * m + j))])
  // Kesit düzlemine oturan en alttaki sıra yüzeyin kenarıdır.
  const back = Array.from({ length: m }, (_, j) => {
    let row = 0
    while (row + 1 < tracks.length && position.getY((row + 1) * m + j) > center[1] - 1e-3) row++
    return [position.getX(row * m + j), Math.abs(position.getZ(row * m + j))]
  })
  return [...back, ...edge(tracks.length - 1).reverse()]
}
export function plate(outline) {
  const inside = border(outline)
  const hub = [45, 18]
  const ray = (degrees, from, bend = 0, width = 1.25) => {
    const a = (degrees * PI) / 180
    let r = 8
    while (r < 70 && inside([hub[0] + r * cos(a), hub[1] + r * sin(a)]).d > 0) r += 0.25
    const end = [hub[0] + (r - 2) * cos(a), hub[1] + (r - 2) * sin(a)]
    const middle = [
      (from[0] + end[0]) / 2 - bend * (end[1] - from[1]),
      (from[1] + end[1]) / 2 + bend * (end[0] - from[0]),
    ]
    return { points: curve([from, middle, end], 60), from: width, to: 0.22 }
  }
  const trunk = (points, from, to) => ({ points: curve(points, 30), from, to, bare: true })
  const stems = [
    trunk(
      [
        [33, 15],
        [41, 17],
        [50, 21],
      ],
      7,
      6.4,
    ),
    trunk(
      [
        [36, 15],
        [27, 16.5],
        [18, 17.5],
      ],
      6,
      5.2,
    ),
    trunk(
      [
        [42, 0.4],
        [42.5, 5],
        [43, 11],
      ],
      4.3,
      5.4,
    ),
    ray(-38, [48, 12], 0.05),
    ray(-22, [52, 16], 0.06),
    ray(-6, [54, 19], 0.04),
    ray(9, [55, 21], 0.02),
    ray(24, [55, 23], -0.02),
    ray(40, [53, 25.5], -0.03),
    ray(57, [50, 26.5], -0.04),
    ray(75, [47, 26.5], -0.04),
    ray(95, [42, 24.5], -0.03),
    ray(117, [37, 22.5], 0.02),
    ray(137, [30, 21.5], 0.04, 1),
  ]
  return slice(outline, grow(outline, stems, { gap: 2.15, step: 2.3, reach: 7.5, margin: 1.05 }), {
    pitch: 0.27,
    cortex: 1.06,
  })
}

// Sinir lifi demeti: birlikte bükülen ince teller.
export function cable(pen, id, points, radius, color, strands = 12, steps = 40) {
  const main = path(points)
  const { normals, binormals } = main.computeFrenetFrames(steps, false)
  const tint = new T.Color(color)
  for (let k = 0; k < strands; k++) {
    const ring = k < strands * 0.68 ? 0.8 : 0.36
    const a0 = (k * 2 * PI) / (ring > 0.5 ? Math.round(strands * 0.68) : strands - Math.round(strands * 0.68))
    const line = []
    for (let i = 0; i <= steps; i += 2) {
      const t = i / steps
      const r = (typeof radius === "function" ? radius(t) : radius) * ring * (1 + 0.1 * sin(t * 9 + k * 2.1))
      const a = a0 + 0.7 * t + 0.12 * sin(t * 7 + k)
      const p = main.getPointAt(t)
      p.addScaledVector(normals[i], cos(a) * r).addScaledVector(binormals[i], sin(a) * r)
      line.push(p.toArray())
    }
    const size = (typeof radius === "function" ? radius(0.5) : radius) * (strands > 9 ? 0.34 : 0.46)
    const shade = tint.clone().offsetHSL(0, 0, 0.035 * sin(k * 2.4))
    pen.tube(id, line, size, shade, steps, 8)
  }
  return main
}

// Dişli çekirdek: kıvrımlı, öne ve ortaya açılan bir kese. Kesitte dalgalı bir şerit görünür.
export function dentate(pen, id, place, color) {
  const middle = [45.5, 17.5],
    tilt = 0.42
  const outline = (t) => {
    const a = lerp(-2.35, 2.35, t)
    const ripple = 1.15 * sin(t * 2 * PI * 11.5) * ramp(0, 0.06, t) * ramp(0, 0.06, 1 - t)
    const u = 9.2 * cos(a) + ripple * cos(a) * 0.9,
      v = 5.3 * sin(a) * (1 + 0.12 * cos(a)) + ripple * sin(a)
    return [middle[0] + u * cos(tilt) - v * sin(tilt), middle[1] + u * sin(tilt) + v * cos(tilt)]
  }
  const e = 1e-3
  pen.grid(
    id,
    420,
    12,
    (t, s) => {
      const p = outline(t),
        q = outline(Math.min(1, t + e)),
        o = outline(Math.max(0, t - e))
      const length = hypot(q[0] - o[0], q[1] - o[1]) || 1
      const nx = -(q[1] - o[1]) / length,
        nw = (q[0] - o[0]) / length
      const a = s * 2 * PI
      const end = ramp(0, 0.012, t) * ramp(0, 0.012, 1 - t)
      const width = 0.62 * cos(a) * end,
        height = 2.3 * sin(a) * end * (1 + 0.1 * sin(t * 61))
      return place(p[0] + nx * width, p[1] + nw * width, 0.5 + height)
    },
    color,
  )
}
const lerp = (a, b, t) => a + (b - a) * t

// Topak biçimli çekirdek, yüzeyi hafif girintili.
export function kernel(pen, id, place, [x, w], size, angle, color) {
  pen.grid(
    id,
    40,
    28,
    (t, s) => {
      const a = t * 2 * PI,
        b = (s - 0.5) * PI
      const k = 1 + 0.06 * sin(3 * a + 2 * b) + 0.045 * sin(7 * a - 3 * b)
      const u = size[0] * cos(b) * cos(a) * k,
        v = size[1] * cos(b) * sin(a) * k
      return place(x + u * cos(angle) - v * sin(angle), w + u * sin(angle) + v * cos(angle), 0.4 + size[2] * sin(b) * k)
    },
    color,
  )
}
export const colors = { dentate: 0xe08a2e, interposed: 0x2f9f93, fastigial: 0x5b86cf }

// Alt parça ve kesit yüzü, devre görünümünde de kullanılır.
export function lowerHalf(pen, ids, transform = (p) => p) {
  const geometry = shell(-1, { lower: true })
  const face = plate(horizontal(geometry))
  const place = (x, w, h) => transform([x, center[1] + h, -w])
  const move = (g) => {
    const { position } = g.attributes
    for (let i = 0; i < position.count; i++)
      position.setXYZ(i, ...transform([position.getX(i), position.getY(i), position.getZ(i)]))
    g.computeVertexNormals()
    return g
  }
  move(geometry)
  paintShell(pen, geometry, (_, theta) => (theta < 0.235 ? ids.vermis : ids.hemisphere))
  const top = relief(face, 1, ([x, w], h) => place(x, w, h))
  paintFace(pen, face, top, [ids.white, ids.cortex])
  dentate(pen, 33, place, colors.dentate)
  kernel(pen, 34, place, [37.6, 11.4], [4.1, 1.35, 1.7], 0.5, colors.interposed)
  kernel(pen, 34, place, [41.6, 9.1], [1.7, 1.25, 1.5], 0.4, colors.interposed)
  kernel(pen, 34, place, [44.9, 8.1], [1.5, 1.2, 1.4], 0, colors.interposed)
  kernel(pen, 35, place, [41.2, 3.5], [2.9, 1.7, 1.8], 0.1, colors.fastigial)
  return place
}

export function cutaway(pen, stem) {
  pen.layer(3)
  const whole = shell(1)
  const outline = profile(whole)
  const near = (line, i, width) => line.lobule === i && line.t * line.folia < width
  const before = (line, i, width) => line.lobule === i - 1 && (1 - line.t) * line.folia < width
  paintShell(pen, whole, (line, theta) => {
    if (theta > 0.12 && (near(line, 3, 2.05) || before(line, 3, 2.05))) return 29
    if (theta > 0.12 && (near(line, 5, 1.1) || before(line, 5, 1.1))) return 30
    return theta < 0.235 ? 28 : 27
  })
  // Sol yarım kürenin orta hattaki yüzü, kaldırılan parçanın yerinden görünür.
  const face = slice(outline, grow(outline, midline(outline)))
  const wall = relief(face, -1, ([x, y], z) => [x, Math.max(y, center[1]), z])
  paintFace(pen, face, wall, [19, 31], ([, y]) => y > center[1] - 0.3)
  lowerHalf(pen, { vermis: 28, hemisphere: 27, white: 32, cortex: 31 })
  for (const [id, color] of [
    [15, 0xf0a95b],
    [16, 0xf47f80],
    [17, 0xf39b70],
    [18, 0x62afd9],
  ])
    pen.paint(id, stem(id), color)
  for (const s of [1, -1]) {
    // Orta sap ponstan yana, üst sap orta beyne, alt sap omurilik soğanından gelir.
    cable(
      pen,
      37,
      [
        [9, -32, s * 13],
        [13, -33, s * 18],
        [19, -32, s * 19.5],
        [27, -32.5, s * 18],
        [34, -37.5, s * 16],
      ],
      (t) => 6.4 - 1.5 * t,
      0xf2c98f,
      22,
    )
    cable(
      pen,
      36,
      [
        [40.5, -29.6, s * 14],
        [35, -25.6, s * 10.2],
        [28, -19.5, s * 7.6],
        [21, -14, s * 6.2],
        [15, -10, s * 5],
      ],
      (t) => 0.7 + 1.9 * smooth(0, 0.4, t),
      0x8fb8dc,
      11,
    )
    cable(
      pen,
      38,
      [
        [25, -62, s * 6],
        [26.5, -53, s * 9.2],
        [27.5, -44, s * 11.6],
        [30, -36, s * 12.4],
        [35, -31.6, s * 12],
      ],
      2.5,
      0x9ccb8e,
      11,
    )
  }
}
