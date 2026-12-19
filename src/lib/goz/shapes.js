import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"
export const v = (...a) => new T.Vector3(...a)
export const ball = (x, y, z, a, b = a, c = a) =>
  new T.SphereGeometry(1, 16, 10).scale(a, b, c).translate(x, y, z)
export const line = (path, r, n = 12, k = 7) =>
  new T.TubeGeometry(new T.CatmullRomCurve3(path.map((a) => v(...a))), n, r, k)
export function merge(list) {
  return mergeGeometries(
    list.map((g) => {
      if (!g.attributes.uv)
        g.setAttribute("uv", new T.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2))
      return g
    }),
  )
}
export const ring = (x, r, t) => new T.TorusGeometry(r, t, 8, 72).rotateY(Math.PI / 2).translate(x, 0, 0)
export function deform(m, fn) {
  const g = m.geometry,
    p = g.attributes.position
  m.rest ??= p.clone()
  const q = v()
  for (let i = 0; i < p.count; i++) {
    q.fromBufferAttribute(m.rest, i)
    fn(q)
    p.setXYZ(i, q.x, q.y, q.z)
  }
  p.needsUpdate = true
  g.computeVertexNormals()
  g.computeBoundingBox()
  g.computeBoundingSphere()
  g.boundsTree?.refit()
}
