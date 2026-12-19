import { orbit } from "./orbit"
import { tissue } from "./retina"
import { details, optics } from "./optics"
import { pathway } from "./pathway"
import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"

const { sin, cos, sqrt, PI } = Math
const V = (...args) => new T.Vector3(...args)
const points = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n))
const arc = (r, start, end) =>
  points(92, (t) => [r * cos(start + (end - start) * t), r * sin(start + (end - start) * t)])
const dome = (r) => 84 - 21 * (r / 42.5) ** 2

// Profilin yatay eksen çevresinde dönmesiyle hem küresel katmanlar hem mercek oluşur.
// Kesitin iki düz yüzü de profilin kendi sınırlarından üçgenlenir.
function revolve(profile, whole = false) {
  const count = whole ? 144 : 72
  const positions = [],
    index = []
  const at = (x, r, a) => positions.push(x, r * cos(a), -r * sin(a))
  for (let j = 0; j <= count; j++) {
    const a = (j * PI) / 72
    for (const [i, [x, r]] of profile.entries()) {
      const k = positions.length / 3,
        l = k - profile.length
      at(x, r, a)
      if (i && j) index.push(l - 1, k - 1, k, l - 1, k, l)
    }
  }
  if (!whole) {
    const outline = profile.map(([x, r]) => new T.Vector2(x, r))
    const faces = T.ShapeUtils.triangulateShape(outline, [])
    for (const a of [0, PI]) {
      const base = positions.length / 3
      for (const p of outline) at(p.x, p.y, a)
      for (const [i, j, k] of faces) index.push(base + i, base + j, base + k)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

function tube(path, radius, steps = 40, sides = 9) {
  const curve = new T.CatmullRomCurve3(path)
  const g = new T.TubeGeometry(curve, steps, 1, sides)
  const p = g.attributes.position
  for (let i = 0; i <= steps; i++) {
    const center = curve.getPointAt(i / steps)
    const r = typeof radius === "function" ? radius(i / steps) : radius
    for (let j = 0; j <= sides; j++) {
      const k = i * (sides + 1) + j
      const v = V().fromBufferAttribute(p, k).sub(center).multiplyScalar(r).add(center)
      p.setXYZ(k, v.x, v.y, v.z)
    }
  }
  return g
}

// Dalları retina yüzeyine yatır. Optik diskin iki yanındaki yaylar sarı beneğin çevresini açık bırakır.
function vessels() {
  let seed = 126
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const groups = [[], []]
  function branch(knots, width, color, level) {
    const curve = new T.CatmullRomCurve3(knots.map(([x, y]) => V(x, y, 0)))
    const n = Math.ceil(curve.getLength() / 1.25)
    const path = []
    for (let j = 0; j <= n; j++) {
      const p = curve.getPointAt(j / n)
      const wobble = sin(j * 0.97) * 0.23 + sin(j * 0.57) * 0.37
      p.y += wobble
      if (p.length() > 63.32 || p.x > 29) break
      p.z = -sqrt(63.42 ** 2 - p.lengthSq())
      path.push(p)
    }
    if (path.length < 3) return
    groups[color].push(tube(path, (t) => width * (1 - 0.94 * t), path.length * 2, 7))
    if (!level) return
    let sign = 1
    for (let i = 6; i < path.length * 0.83; i += level === 2 ? 10 : 7) {
      const { x, y } = path[i]
      const angle = Math.atan2(y - path[i - 3].y, x - path[i - 3].x)
      const dir = angle + sign * (0.46 + random() * 0.67)
      const length = (level === 2 ? 20 : 8) * (1.1 + random() * 0.57)
      const fork = points(4, (t) => {
        const a = dir + sin(t * 6) * 0.1 - t * sign * 0.45
        return [x + cos(a) * length * t, y + sin(a) * length * t]
      })
      branch(fork, width * 0.47, color, level - 1)
      sign *= -1
    }
  }
  const trunks = [
    [
      [-54, -8],
      [-50, 13],
      [-43, 27],
      [-29, 37],
      [-18, 36],
      [4, 42],
      [22, 49],
    ],
    [
      [-49, -14],
      [-38, 0],
      [-32, 12],
      [-21, 17],
      [-9, 16],
      [2, 22],
      [23, 25],
    ],
    [
      [-49, -21],
      [-35, -16],
      [-21, -17],
      [-4, -10],
      [10, -14],
      [26, -6],
    ],
    [
      [-50, -30],
      [-38, -39],
      [-24, -39],
      [-12, -44],
      [3, -43],
      [26, -50],
    ],
  ]
  for (const knots of trunks) {
    for (const color of [0, 1]) {
      const path = knots.map(([x, y], i) => [
        x + color * (1.2 + random() * 2),
        y + color * (3 + sin(i * 2) * 3),
      ])
      branch([[-59, -21], ...path], color ? 0.62 : 0.72, color, 2)
    }
  }
  return groups.map((g) => mergeGeometries(g))
}

// Sklera üzerindeki ince damarlar kürenin eğimini izler.
function surfaceVeins() {
  const lines = []
  for (let i = 0; i < 21; i++) {
    const angle = (2 * PI * i) / 21 + 0.14 * sin(i * 27)
    const start = 1.49 + 0.41 * cos(i * 17)
    const end = 0.6 + 0.25 * (1 + sin(i * 3))
    const at = (t, branch = 0) => {
      const a = angle + sin(t * 7 + i) * 0.058 + sin(t * 21) * 0.013 + branch
      const b = start + (end - start) * t
      return V(76 * cos(b), 76 * sin(b) * cos(a), 76 * sin(b) * sin(a))
    }
    lines.push(
      tube(
        points(40, (t) => at(t)),
        (t) => 0.18 * (1 - t) + 0.06,
      ),
    )
    for (const side of [-1, 1]) {
      const s = 0.38 + 0.2 * side
      lines.push(
        tube(
          points(15, (t) => at(s + 0.3 * t, side * (0.13 * t + 0.021 * sin(t * 5)))),
          (t) => 0.135 * (1 - t) + 0.04,
          18,
          5,
        ),
      )
    }
  }
  return mergeGeometries(lines)
}
export function anatomy(scene, material) {
  const meshes = []
  function add(id, geometry, view = "cut", kind = id, decorative = false) {
    const mesh = new T.Mesh(geometry, material)
    if (id === 11 || view === "glasses") {
      mesh.material = material.clone()
      mesh.material.uniforms = material.uniforms
      mesh.material.transparent = true
      mesh.material.depthWrite = false
      mesh.material.forceSinglePass = true
    }
    mesh.userData = { id, view, kind, decorative }
    const count = geometry.attributes.position.count
    geometry.setAttribute("part", new T.BufferAttribute(new Float32Array(count).fill(id), 1))
    geometry.setAttribute("pigment", new T.BufferAttribute(new Float32Array(count).fill(kind), 1))
    geometry.computeBoundingBox()
    scene.add(mesh)
    meshes.push(mesh)
    return mesh
  }
  function shell(id, outer, inner, a, b) {
    const profile = [...arc(outer, a, PI), ...arc(inner, PI, b)]
    profile.push(profile[0])
    add(id, revolve(profile))
    if (id === 1) add(id, revolve(profile, true), "outer", 22)
    else add(id, revolve(profile, true), "isolated")
  }
  add(1, surfaceVeins(), "outer", 23, true)
  shell(1, 76, 71, 0.59, 0.64)
  shell(2, 71, 67, 0.64, 0.81)
  shell(3, 67, 64, 1.06, 1.06)
  const cornea = points(44, (t) => [dome(42.5 * t), 42.5 * t])
  const cap = [...cornea, ...points(44, (t) => [dome(42.5 * (1 - t)) - 4.5, 42.5 * (1 - t)])]
  add(4, revolve(cap))
  add(4, revolve(cap, true), "isolated")
  // Ön görünümde saydam korneanın arkasındaki iris, kubbe üzerindeki izdüşümüyle çizilir.
  add(4, revolve(cornea.slice(37), true), "outer")
  add(5, revolve(cornea.slice(0, 38), true), "outer", 16)
  add(
    6,
    revolve(
      points(20, (t) => [dome(12 * t) + 0.24, 12 * t]),
      true,
    ),
    "outer",
    17,
  )
  const iris = [
    [61, 12],
    [62.2, 14],
    [61, 24],
    [59, 37],
    [55, 39],
    [56, 27],
    [58.8, 13],
    [61, 12],
  ]
  add(5, revolve(iris))
  add(5, revolve(iris, true), "isolated", 16)
  add(
    6,
    revolve(
      [
        [60, 0],
        [60, 12],
      ],
      true,
    ),
    "isolated",
    17,
  )
  const lens = points(64, (t) => [43 + 15.4 * cos(PI * t), 29 * sin(PI * t)])
  add(7, revolve(lens))
  add(7, revolve(lens, true), "isolated")
  const body = [
    [29, 60],
    [38, 51],
    [49, 42],
    [55, 38],
    [58, 40],
    [56, 44],
    [48, 52],
    [37, 59],
    [29, 60],
  ]
  add(8, revolve(body))
  add(8, revolve(body, true), "isolated")
  const folds = [],
    fibers = []
  for (let i = 0; i <= 48; i++) {
    const a = (i * PI) / 48
    const p = (x, r) => V(x, r * cos(a), -r * sin(a))
    folds.push(tube([p(28, 60), p(34, 53), p(41, 43), p(49, 39), p(54, 40)], (t) => 0.4 + 1.72 * sin(PI * t)))
    for (const d of [-1, 1]) {
      fibers.push(tube([p(44, 41), p(44 + d * 2, 34), p(43 + d * 5, 27)], 0.32, 5, 5))
    }
  }
  for (const [id, half] of [
    [8, mergeGeometries(folds)],
    [9, mergeGeometries(fibers)],
  ]) {
    add(id, half)
    add(id, mergeGeometries([half, half.clone().rotateX(PI)]), "isolated")
  }
  add(
    10,
    revolve([...points(40, (t) => [dome(40 * t) - 4.5, 40 * t]), [59, 37], [61, 24], [62, 12], [59, 0]]),
  )
  add(11, revolve([...arc(63.7, 1.09, PI).reverse(), [39, 44], [42, 29], ...lens.slice(33)]), "cut", 11)
  // Çukur ve disk, retina yüzeyini izleyen ince yamalardır.
  for (const id of [12, 13]) {
    const g = new T.CircleGeometry(1, 64)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const y = (id === 12 ? 0 : -21) + p.getX(i) * 6.1,
        z = -7 + p.getY(i) * 6.8
      p.setXYZ(i, -sqrt(63.35 ** 2 - y * y - z * z) + (i ? 1.2 : 0), y, z)
    }
    g.computeVertexNormals()
    add(id, g)
  }
  vessels().forEach((g, i) => add(15, g, "cut", 18 + i))
  // Sinir lifleri ve ortadaki damarlar, diskten çıkan aynı kıvrımı izler.
  const nerve = [
    [-60, -21],
    [-76, -28],
    [-90, -32],
    [-114, -40],
  ]
  const strand = (y, z, r) =>
    tube(
      nerve.map(([x, h]) => V(x, h + y, z)),
      r,
      32,
      18,
    )
  add(14, strand(0, -5, 10), "both")
  for (const [x, y] of [nerve[0], nerve.at(-1)]) {
    add(
      14,
      new T.CircleGeometry(10, 32)
        .rotateY(PI / 2)
        .rotateZ(0.35)
        .translate(x, y, -5),
      "both",
    )
  }
  add(14, mergeGeometries([-5, -3, 3, 5].map((y) => strand(y, 3, 0.75))), "both", 20)
  add(14, strand(1, 4.4, 1.1), "both", 18)
  add(14, strand(-1, 4.4, 0.95), "both", 19)
  details(add, revolve)
  optics(add)
  tissue(add)
  orbit(add)
  pathway(add, meshes)
  return meshes
}

export function adjust(meshes, amount) {
  const pupil = 19 - amount * 0.14
  for (const m of meshes) {
    const { id, view } = m.userData
    if (id === 6 && view === "outer") {
      const g = m.geometry,
        p = g.attributes.position
      for (let i = 0; i < p.count; i++)
        p.setX(i, dome((Math.hypot(p.getY(i), p.getZ(i)) * pupil) / 12) + 0.24)
      p.needsUpdate = true
      g.computeBoundingBox()
      g.boundsTree?.refit()
    }
    if (id === 6 && view !== "globe") {
      m.scale.y = pupil / 12
      if (id === 6) m.scale.z = pupil / 12
    }
    if (view !== "cut" || id !== 5) continue
    const g = m.geometry,
      p = g.attributes.position
    m.original ??= p.clone()
    for (let i = 0; i < p.count; i++) {
      const y = m.original.getY(i),
        z = m.original.getZ(i)
      const r = Math.hypot(y, z)
      const factor = 1 + ((pupil - 12) * Math.max(0, (37 - r) / 25)) / r
      p.setY(i, y * factor)
      p.setZ(i, z * factor)
    }
    p.needsUpdate = true
    g.computeVertexNormals()
    g.computeBoundingSphere()
    g.computeBoundingBox()
    g.boundsTree?.refit()
  }
}
