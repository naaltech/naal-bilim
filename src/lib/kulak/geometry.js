import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"

export const tau = Math.PI * 2
export const v = (...a) => new T.Vector3(...a)
export const list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i))
export const path = (n, fn) => list(n + 1, (i) => fn(i / n))
export const curve = (points, closed = false) =>
  new T.CatmullRomCurve3(
    points.map((p) => v(...p)),
    closed,
  )
export const ball = (x, y, z, a, b = a, c = a, tilt = 0, n = 32) =>
  new T.SphereGeometry(1, n, n / 2).scale(a, b, c).rotateZ(tilt).translate(x, y, z)
export const tube = (p, r, n = 20, k = 10) => new T.TubeGeometry(curve(p), n, r, k)
export function grid(n, k, fn) {
  const pos = [],
    idx = [],
    uv = []
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= k; j++) {
      const a = pos.length / 3,
        b = a - k - 1
      pos.push(...fn(i / n, j / k, i, j))
      uv.push(i / n, j / k)
      if (i && j) idx.push(b - 1, b, a, b - 1, a, a - 1)
    }
  }
  const g = new T.BufferGeometry()
  g.setIndex(idx)
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3))
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2))
  g.computeVertexNormals()
  return g
}
// Paralel taşınan kesit düzlemi, kıvrım boyunca aniden yön değiştirmez.
export function sweep(knots, width, n = 50, k = 18, aspect = 1) {
  const c = curve(knots),
    { normals, binormals } = c.computeFrenetFrames(n, false)
  const centers = c.getSpacedPoints(n)
  return grid(n, k, (t, s, i) => {
    const a = s * tau,
      r = typeof width === "function" ? width(t) : width
    return centers[i]
      .clone()
      .addScaledVector(normals[i], r * Math.cos(a))
      .addScaledVector(binormals[i], r * aspect * Math.sin(a))
      .toArray()
  })
}
export const taper =
  (r, exp = 0.42) =>
  (t) =>
    r * Math.pow(Math.max(0, Math.sin(t * Math.PI)), exp)
export function slab(points, depth, z = 0, bevel = 0.5) {
  const shape = new T.Shape(points.map((p) => new T.Vector2(...p)))
  const g = new T.ExtrudeGeometry(shape, {
    depth,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 3,
    bevelEnabled: !!bevel,
  })
  g.setIndex(list(g.attributes.position.count, (i) => i))
  return g.translate(0, 0, z - depth)
}
export function builder(scene, material, meshes) {
  return (id, color, shapes, options = {}) => {
    const g = Array.isArray(shapes) ? mergeGeometries(shapes) : shapes
    const count = g.attributes.position.count
    g.setAttribute("part", new T.BufferAttribute(new Float32Array(count).fill(id), 1))
    const rgb = new T.Color().setHex(color, T.LinearSRGBColorSpace).toArray()
    const pigment = new Float32Array(3 * count)
    for (let i = 0; i < count; i++) pigment.set(rgb, 3 * i)
    g.setAttribute("pigment", new T.BufferAttribute(pigment, 3))
    const mesh = new T.Mesh(g, material)
    mesh.userData = { id, decorative: !id, ...options }
    scene.add(mesh)
    meshes.push(mesh)
    return mesh
  }
}
