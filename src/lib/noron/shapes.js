import * as T from "three"

export const v = (...a) => new T.Vector3(...a)
export const { sin, cos, PI, pow } = Math
export const tau = PI * 2
export const blend = T.MathUtils.lerp
export const ease = (t, a = 0, b = 1) => T.MathUtils.smootherstep(t, a, b)
export const radial = (r, a, z = 0) => v(r * cos(a), r * sin(a), z)
export function noise(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
}

// Aynı yapıya ait yüzeyler tek çizim çağrısını paylaşır. Her yüzeyin kendi tarama yönü var.
export function structure(scene, material, meshes, view) {
  const batches = new Map()
  return function tissue(id, dynamic = null, separate = false) {
    if (!dynamic && !separate && batches.has(id)) return batches.get(id)
    const pos = [],
      palette = [],
      uv = [],
      triangles = []
    const geometry = new T.BufferGeometry()
    const mesh = new T.Mesh(geometry, material)
    mesh.userData = { id, view }
    mesh.animate = dynamic
    meshes.push(mesh)
    scene.add(mesh)
    function surface(color, rows, cols, point, u = 10, w = 16, wrap = true) {
      const start = pos.length / 3,
        stride = cols + (wrap ? 0 : 1)
      const red = (color >> 16) / 255,
        green = ((color >> 8) & 255) / 255,
        blue = (color & 255) / 255
      for (let j = 0; j <= rows; j++) {
        for (let i = 0; i < stride; i++) {
          const t = j / rows,
            a = i / cols,
            p = point(t, a * tau)
          pos.push(p.x, p.y, p.z)
          palette.push(red, green, blue)
          uv.push(u * t, w * a)
          if (j === rows || i === cols) continue
          const k = start + j * stride + i,
            next = start + j * stride + ((i + 1) % stride)
          triangles.push(k, next, k + stride, next, next + stride, k + stride)
        }
      }
    }
    function oval(color, at, x, y = x, z = x, angle = 0, n = 14, distortion = 0) {
      surface(
        color,
        Math.ceil(n * 0.65),
        n,
        (t, a) => {
          const r = sin(t * PI) * (1 + distortion * sin(3 * a + 5 * t) * cos(7 * t - a))
          const X = x * r * cos(a),
            Y = y * r * sin(a)
          return v(X * cos(angle) - Y * sin(angle), X * sin(angle) + Y * cos(angle), z * cos(t * PI)).add(at)
        },
        x + y,
        Math.round(PI * (x + y)),
      )
    }
    function thread(color, path, radius, n = 16, k = 8) {
      const curve = new T.CatmullRomCurve3(path)
      const frames = curve.computeFrenetFrames(n, false)
      const ring = []
      for (let i = 0; i <= n; i++) ring.push(curve.getPointAt(i / n))
      const get = typeof radius === "function" ? radius : () => radius
      surface(
        color,
        n,
        k,
        (t, a) => {
          const j = Math.round(t * n),
            r = get(t, a)
          return ring[j]
            .clone()
            .addScaledVector(frames.normals[j], r * cos(a))
            .addScaledVector(frames.binormals[j], r * sin(a))
        },
        curve.getLength(),
        Math.round(tau * get(0.5, 0)),
      )
    }
    mesh.finish = () => {
      const attr = (name, data, n) => geometry.setAttribute(name, new T.Float32BufferAttribute(data, n))
      attr("position", pos, 3)
      attr("ink", palette, 3)
      attr("uv", uv, 2)
      attr("part", new Float32Array(pos.length / 3).fill(id), 1)
      geometry.setIndex(triangles)
      geometry.computeVertexNormals()
      geometry.computeBoundingBox()
      geometry.computeBoundingSphere()
      delete mesh.finish
    }
    const api = { oval, thread, surface, mesh }
    if (!dynamic && !separate) batches.set(id, api)
    return api
  }
}

export function mitochondrion(tissue, p, r, a) {
  const pt = (x, y, z) =>
    v(x * cos(a) - y * sin(a), x * sin(a) + y * cos(a), z)
      .multiplyScalar(r)
      .add(p)
  tissue.oval(0xaf4b25, p, 2.55 * r, 1.03 * r, 0.88 * r, a, 24, 0.12)
  tissue.oval(0xffcc58, pt(0, 0, 0.26), 2.39 * r, 0.89 * r, 0.78 * r, a, 26, 0.11)
  for (let i = -3; i <= 3; i++) {
    const sign = i % 2 ? 1 : -1,
      x = i * 0.54
    const ridge = []
    for (let j = 0; j <= 6; j++) {
      const y = sign * (0.68 - j * 0.184) * Math.sqrt(1 - (x * x) / 5.8)
      ridge.push(
        pt(x + 0.12 * sin(j), y, 0.26 + 0.78 * Math.sqrt(Math.max(0, 1 - (x * x) / 5.72 - (y * y) / 0.8))),
      )
    }
    tissue.thread(0xc35128, ridge, 0.095 * r, 10, 6)
  }
}
