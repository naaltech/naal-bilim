import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"

export const path = (points) => new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v)))
export function drawing(scene, material) {
  const batches = new Map()
  let view = 0,
    motion = ""
  function layer(key, joint = "") {
    view = key
    motion = joint
  }
  // Aynı dokudaki lifler tek çizim çağrısını ve tek seçim ağacını paylaşır.
  function paint(id, g, col) {
    const key = [view, id, motion].join("/")
    if (!batches.has(key)) batches.set(key, { view, id, motion, items: [] })
    if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i))
    g.deleteAttribute("uv")
    const n = g.attributes.position.count
    // Katmanlı kesitler köşe renklerini kendileri getirir.
    if (!g.attributes.dye) {
      const c = new T.Color(col).convertLinearToSRGB()
      const color = new Float32Array(n * 3)
      for (let i = 0; i < n; i++) c.toArray(color, 3 * i)
      g.setAttribute("dye", new T.BufferAttribute(color, 3))
    }
    g.setAttribute("part", new T.BufferAttribute(new Float32Array(n).fill(id), 1))
    batches.get(key).items.push(g)
  }
  function finish() {
    const meshes = []
    for (const { view, id, motion, items } of batches.values()) {
      const mesh = new T.Mesh(mergeGeometries(items), material)
      mesh.userData = { id, view, motion, decorative: !id }
      scene.add(mesh)
      meshes.push(mesh)
    }
    return meshes
  }
  function oval(id, c, r, col, angle = 0, n = 24) {
    paint(
      id,
      new T.SphereGeometry(1, n, Math.ceil(n * 0.64))
        .scale(...r)
        .rotateZ(angle)
        .translate(...c),
      col,
    )
  }
  function grid(id, n, m, point, col) {
    const pos = [],
      index = []
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= m; j++) {
        pos.push(...point(i / n, j / m))
        if (i < n && j < m) {
          const k = i * (m + 1) + j
          index.push(k, k + 1, k + m + 2, k, k + m + 2, k + m + 1)
        }
      }
    const g = new T.BufferGeometry()
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3))
    g.setIndex(index)
    g.computeVertexNormals()
    paint(id, g, col)
  }
  // Katmanların enine profilleri bir eğrinin hareketli normal düzleminde birleşir.
  function tube(id, points, radius, col, n = 26, m = 9) {
    const curve = path(points)
    if (typeof radius === "number") {
      paint(id, new T.TubeGeometry(curve, n, radius, m, false), col)
      return curve
    }
    const { normals, binormals } = curve.computeFrenetFrames(n, false)
    grid(
      id,
      n,
      m,
      (t, a) => {
        const k = Math.round(t * n),
          r = radius(t)
        const [x, y] = Array.isArray(r) ? r : [r, r]
        return curve
          .getPointAt(t)
          .addScaledVector(normals[k], Math.cos(a * 2 * Math.PI) * x)
          .addScaledVector(binormals[k], Math.sin(a * 2 * Math.PI) * y)
          .toArray()
      },
      col,
    )
    return curve
  }
  return { layer, finish, paint, grid, tube, oval }
}
