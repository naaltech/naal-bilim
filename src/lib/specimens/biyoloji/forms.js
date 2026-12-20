import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"

export const { sin, cos, PI, sqrt } = Math
export const tau = 2 * PI
export const line = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n, i))
export const loop = (n, fn) => Array.from({ length: n }, (_, i) => fn(i / n, i))
export const clamp = (x) => Math.max(0, Math.min(1, x))
export const ease = (t) => T.MathUtils.smoothstep(t, 0, 1)
export const mix = T.MathUtils.lerp
export function sheet(n, m, point) {
  const pos = [],
    ix = []
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      const a = i * (m + 1) + j,
        b = a - m - 1
      pos.push(...point(i / n, j / m))
      if (i && j) ix.push(b - 1, b, a, b - 1, a, a - 1)
    }
  const geo = new T.BufferGeometry()
  geo.setIndex(ix)
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3))
  geo.computeVertexNormals()
  return geo
}
// Yakın plandaki çok sayıda taneciği tek çizim çağrısında işle.
export function beads(c, id, color, items, parent, n = 12) {
  const source = new T.SphereGeometry(1, n, Math.max(6, n / 2))
  return c.mesh(
    id,
    mergeGeometries(
      items.map(([x, y, z, w, h = w, d = w, a = 0]) =>
        source.clone().scale(w, h, d).rotateZ(a).translate(x, y, z),
      ),
    ),
    color,
    parent,
  )
}
export function stream(c, id, path, color, r, count = 1, offset = 0) {
  const curve = new T.CatmullRomCurve3(path.map((p) => new T.Vector3(...p)))
  loop(count, (f) => {
    const obj = c.ball(id, path[0], r, color)
    c.animate((t) => {
      const u = (t + offset + f) % 1
      curve.getPointAt(u, obj.position)
      obj.scale.setScalar(Math.max(0.001, r * clamp(17 * Math.min(u, 1 - u))))
    })
  })
}

// Kaybolan yapılar için ne seçilebilir bir yüzey ne de havada bir etiket kalsın.
export function show(group, visible) {
  if (group.userData.present === visible) return
  group.userData.present = visible
  group.traverse((m) => {
    if (m.isMesh) {
      m.userData.absent = !visible
      m.visible = visible
    }
  })
}
