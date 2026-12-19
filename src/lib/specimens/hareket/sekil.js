import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"

export const TAU = 2 * Math.PI
export const series = (n, fn) => Array.from({ length: n }, (_, i) => fn(i, i / n))
export const cycle = (t) => 0.5 - 0.5 * Math.cos(TAU * t)
export function grains({ mesh }, id, color, points, parent, detail = 10) {
  const base = new T.SphereGeometry(1, detail, Math.max(5, Math.floor(detail * 0.65)))
  const cells = points.map(([x, y, z, a, b = a, c = a, r = 0]) =>
    base.clone().scale(a, b, c).rotateZ(r).translate(x, y, z),
  )
  return mesh(id, mergeGeometries(cells), color, parent)
}

export function cylinder({ mesh }, id, x, y, z, r, length, color, parent) {
  return mesh(
    id,
    new T.CylinderGeometry(r, r, length, 40).rotateZ(-Math.PI / 2).translate(x, y, z),
    color,
    parent,
  )
}

export function random(seed) {
  let k = seed
  return () => {
    k = (Math.imul(k, 1664525) + 1013904223) >>> 0
    return k / 4294967296
  }
}
