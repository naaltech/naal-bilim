import {
  Vector3,
  TetrahedronGeometry,
  BoxGeometry,
  OctahedronGeometry,
  DodecahedronGeometry,
  IcosahedronGeometry,
} from "three"
import { klein } from "three/addons/geometries/ParametricFunctions.js"

export const tau = 2 * Math.PI

// Üçgenleri aynı düzlemdeki komşularıyla birleştir. Küp ve onikiyüzlünün
// yüzlerinde üçgenlemeden kalan köşegenler gerçek ayrıt değildir.
function polyhedron(Shape) {
  const source = Shape === BoxGeometry ? new BoxGeometry(2, 2, 2).toNonIndexed() : new Shape(1)
  const vertices = [],
    faces = []
  const positions = source.getAttribute("position")
  for (let i = 0; i < positions.count; i += 3) {
    const ids = [0, 1, 2].map((j) => {
      const point = new Vector3().fromBufferAttribute(positions, i + j).normalize()
      const index = vertices.findIndex((v) => v.distanceToSquared(point) < 1e-9)
      return index < 0 ? vertices.push(point) - 1 : index
    })
    const [a, b, c] = ids.map((id) => vertices[id])
    const normal = b.clone().sub(a).cross(c.clone().sub(a)).normalize()
    let face = faces.find((f) => f.normal.dot(normal) > 0.99999)
    if (!face) faces.push((face = { normal, ids: [] }))
    for (const id of ids) if (!face.ids.includes(id)) face.ids.push(id)
  }
  source.dispose()
  const edges = []
  for (const { normal, ids } of faces) {
    const u = vertices[ids[0]].clone().projectOnPlane(normal).normalize()
    const v = normal.clone().cross(u)
    const angle = (i) => Math.atan2(vertices[i].dot(v), vertices[i].dot(u))
    ids.sort((a, b) => angle(a) - angle(b))
    ids.forEach((a, i) => {
      const b = ids[(i + 1) % ids.length]
      if (a < b) edges.push([a, b])
    })
  }
  return { vertices, faces, edges }
}

export const solids = [
  TetrahedronGeometry,
  BoxGeometry,
  OctahedronGeometry,
  DodecahedronGeometry,
  IcosahedronGeometry,
].map(polyhedron)

// Birleşim çizgisinde noktayı yeni turun başında göster.
export function stripPosition(progress, twist) {
  const turns = (progress / 100) * (twist ? 2 : 1)
  return { turns, u: turns % 1, v: twist && Math.floor(turns) === 1 ? 0 : 1 }
}

export function strip(u, v, twist) {
  const t = u * tau,
    a = twist ? t / 2 : Math.PI / 2,
    width = (v - 0.5) * 0.68
  const r = 0.69 + width * Math.cos(a)
  return new Vector3(r * Math.cos(t), width * Math.sin(a), r * Math.sin(t))
}

export function bottle(u, v) {
  const p = new Vector3()
  klein(v, u, p)
  const { x, y, z } = p
  return new Vector3(-x, -z - 0.55, -y).multiplyScalar(0.103)
}

// Şemada üst ve alt kenar v = −1/4 ve 3/4'te birleşir.
// İçteki iki yol v = 0 ve 1/2'dir. Her turda diğerine geçilir.
export function bottlePath(turns) {
  return bottle(turns % 1, (Math.floor(turns) % 2) / 2)
}

// Her bit bir eksenin işaretidir. Kesirli boyut, yeni eksendeki açılma miktarını gösterir.
export function hypercube(dimension, angles) {
  const d = Math.ceil(dimension),
    vertices = [],
    edges = [],
    squares = []
  for (let i = 0; i < 2 ** d; i++) {
    const p = [0, 0, 0, 0]
    for (let k = 0; k < d; k++) {
      const bit = 1 << k
      p[k] = (i & bit ? 1 : -1) * Math.min(1, dimension - k)
      if (i & bit) continue
      edges.push([i, i + bit])
      for (let j = k + 1; j < d; j++) {
        const other = 1 << j
        if (!(i & other)) squares.push([i, i + bit, i + bit + other, i + other])
      }
    }
    angles.forEach((angle, axis) => {
      const a = (angle * Math.max(0, dimension - 3) * tau) / 360
      const c = Math.cos(a),
        s = Math.sin(a)
      const x = p[axis]
      p[axis] = c * x - s * p[3]
      p[3] = s * x + c * p[3]
    })
    vertices.push(p)
  }
  return { vertices, edges, squares }
}

// Her kare yüzün W = sabit hiperdüzlemiyle kesişimi bir kesit ayrıtı verir.
export function section({ vertices, squares }, w) {
  const points = [],
    edges = [],
    seen = new Set()
  function index(p) {
    const i = points.findIndex((q) => q.distanceToSquared(p) < 1e-12)
    return i < 0 ? points.push(p) - 1 : i
  }
  function link(a, b) {
    const key = Math.min(a, b) + "/" + Math.max(a, b)
    if (a === b || seen.has(key)) return
    edges.push([a, b])
    seen.add(key)
  }
  for (const square of squares) {
    const hits = new Set()
    square.forEach((id, i) => {
      const a = vertices[id],
        b = vertices[square[(i + 1) % 4]]
      const da = a[3] - w,
        db = b[3] - w
      if (Math.abs(da) < 1e-9) hits.add(index(new Vector3(...a)))
      else if (da * db < 0 && Math.abs(db) > 1e-9)
        hits.add(index(new Vector3(...a).lerp(new Vector3(...b), da / (da - db))))
    })
    const ids = [...hits]
    if (ids.length === 2) link(...ids)
    if (ids.length === 4) ids.forEach((id, i) => link(id, ids[(i + 1) % 4]))
  }
  return { vertices: points, edges }
}

// Yayın orta noktasını sabit tutarak şeridi kıvır. Son kare mevcut yüzeyle aynıdır.
export function foldedStrip(u, v, twist, t) {
  if (t === 1) return strip(u, v, twist)
  const arc = Math.PI * t
  const a = (2 * u - 1) * arc
  const tilt = twist ? (Math.PI / 2) * (1 - t) + u * arc : Math.PI / 2
  const w = (v - 0.5) * (0.38 + 0.3 * t)
  const r = 0.69 / Math.max(0.00001, t)
  const x = r * ((1 + Math.cos(arc)) / 2 - Math.cos(a)) - w * Math.cos(tilt) * Math.cos(a)
  const z = t ? -(r + w * Math.cos(tilt)) * Math.sin(a) : 0.69 * Math.PI * (1 - 2 * u)
  const angle = ((t - 1) * Math.PI) / 2
  const scale = 1 / (1 + 1.22 * (1 - t) ** 1.5)
  return new Vector3(
    x * Math.cos(angle) + z * Math.sin(angle),
    w * Math.sin(tilt),
    z * Math.cos(angle) - x * Math.sin(angle),
  ).multiplyScalar(scale)
}

// v = −1/4 ve 3/4 kenarlarını sar. Ardından u = 1 ucundan başlayarak
// tüpü şişenin merkez eğrisine yatır. Kalan düz kısım eğriye teğettir.
export function foldedBottle(u, v, t) {
  if (t === 1) return u < 0.25 ? bottle(u + 0.75, 0.5 - v) : bottle(u - 0.25, v)
  if (t <= 0.4) {
    const f = t / 0.4,
      a = (v - 0.25) * tau * f
    const r = 0.66 / Math.PI / Math.max(f, 1e-6)
    return new Vector3(
      1.32 * (u - 0.5),
      f ? -r * Math.sin(a) : 1.32 * (0.25 - v),
      r * (Math.cos(a) - (1 + Math.cos(Math.PI * f)) / 2),
    )
  }
  const k = (t - 0.4) / 0.6
  const cut = 0.75 - k
  u -= 0.25
  const a = cut * tau
  const dx = 3 * (Math.sin(a) - Math.cos(2 * a)),
    dy = 8 * Math.cos(a)
  const length = ((u - cut) * tau * 0.206) / Math.max(1e-8, Math.hypot(dx, dy))
  const q = Math.max(cut, u)
  const p = q < 0 ? bottle(q + 1, 0.5 - v) : bottle(q, v)
  if (u < cut) {
    p.x += dx * length
    p.y += dy * length
  }

  const angle = (Math.PI / 2) * Math.max(0, 1 - k * 3)
  const c = Math.cos(angle),
    s = Math.sin(angle)
  return new Vector3(p.x * c - p.y * s, p.x * s + p.y * c, p.z)
}
