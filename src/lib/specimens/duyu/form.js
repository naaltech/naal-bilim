import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"

export const tau = Math.PI * 2
export const series = (n, fn) => Array.from({ length: n }, (_, i) => fn(i))
export const path = (n, fn) => series(n + 1, (i) => fn(i / n))
export const wave = (a) => Math.sin(tau * a)
export const sides = [-1, 1]
export function grid(n, k, fn) {
  const vertices = [],
    triangles = [],
    uv = []
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= k; j++) {
      const a = i * (k + 1) + j,
        b = a - k - 1
      vertices.push(...fn(i / n, j / k))
      uv.push(i / n, j / k)
      if (i && j) triangles.push(b - 1, a - 1, a, b - 1, a, b)
    }
  const geo = new T.BufferGeometry()
  geo.setIndex(triangles)
  geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3))
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2))
  geo.computeVertexNormals()
  return geo
}

// Yükseklik boyunca elips profillerini birleştir. Kesitler [y, en yarıçapı, derinlik, x, z].
export function loft(rows, adjust = (p) => p) {
  const curve = (fn) =>
    new T.CatmullRomCurve3(
      rows.map((r) => new T.Vector3(...fn(r))),
      false,
      "catmullrom",
      0.36,
    )
  const center = curve(([y, , , x = 0, z = 0]) => [x, y, z])
  const radius = curve(([y, w, d = w]) => [w, d, y])
  return grid(rows.length * 6, 64, (u, v) => {
    const { x, y, z } = center.getPoint(u),
      { x: w, y: d } = radius.getPoint(u)
    return adjust([x + w * Math.cos(tau * v), y, z + d * wave(v)], u, v)
  })
}

export function relief(points, depth = 4, z = 0, bevel = 0.45) {
  const line = new T.SplineCurve([...points, points[0]].map((p) => new T.Vector2(...p)))
  const shape = new T.Shape(line.getPoints(6 * points.length))
  const geo = new T.ExtrudeGeometry(shape, {
    depth,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 3,
  })
  geo.setIndex(series(geo.attributes.position.count, (i) => i))
  return geo.translate(0, 0, z - depth)
}

export function cells(rows, n = 12) {
  return mergeGeometries(
    rows.map(([x, y, z, w, h = w, d = w, rot = 0]) =>
      new T.SphereGeometry(1, n, n / 2).scale(w, h, d).rotateZ(rot).translate(x, y, z),
    ),
  )
}

export function pulse({ ball, animate }, points, color = 0xffab19, size = 1.75, count = 1) {
  const line = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
  const markers = series(count, () => ball(0, points[0], size, color))
  const baseline = markers[0].scale.clone()
  animate((t) =>
    markers.forEach((obj, i) => {
      const f = (t + i / count) % 1
      line.getPointAt(f, obj.position)
      obj.scale.copy(baseline).multiplyScalar(Math.max(0.001, Math.min(1, 30 * f, 30 * (1 - f))))
    }),
  )
}

// Uç beynin yandan görünüşünde girusların kabartısını elipsoit yüzeyine işle.
export function cerebrum({ mesh }, id, x, y, z, w, h, d) {
  mesh(
    id,
    grid(120, 180, (u, v) => {
      const b = (u - 0.5) * Math.PI,
        a = tau * v
      const i = Math.cos(b) * Math.cos(a),
        j = Math.sin(b),
        k = Math.cos(b) * Math.sin(a)
      const fold =
        Math.sin(12 * i + 3 * Math.sin(4 * j) + 2 * k) +
        0.65 * Math.sin(17 * j + 4 * Math.sin(4 * i) + 3 * k)
      const r = 1 - 0.058 * Math.exp(-8 * fold * fold) + 0.022 * Math.cos(16 * k + 9 * j + 6 * i)
      return [x + w * i * r, y + h * j * r - 0.1 * i * h, z + d * k * r]
    }),
    0xe7a394,
  )
}
