import * as T from "three"
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js"
import { finishIndex, finishes } from "../atlas/surfaces.js"

const sphere = new Map()
function globe(radius) {
  const n = radius < 1 ? 16 : radius < 3 ? 24 : radius < 12 ? 40 : 72
  if (!sphere.has(n)) sphere.set(n, new T.SphereGeometry(1, n, n * 0.625))
  return sphere.get(n)
}

// Enine kesitin yarıçapını eğri boyunca ayrı ayrı belirle. Çap değişirken
// uçlardaki üçgenler gövdenin normalini bozmasın diye kapakları ayır.
function vessel(points, radius, follow) {
  const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
  const radii = Array.isArray(radius) ? radius : [radius, radius]
  const radiusAt = (u) => {
    const k = path.getUtoTmapping(u) * (radii.length - 1)
    const i = Math.min(Math.floor(k), radii.length - 2)
    return Math.max(0.0001, T.MathUtils.lerp(radii[i], radii[i + 1], k - i))
  }
  const n = points.length === 2 ? 1 : Math.min(256, Math.max(10, points.length * 4))
  const sides = Math.max(...radii) < 0.55 ? 8 : Math.max(...radii) < 2 ? 14 : 28
  const geometry = new T.TubeGeometry(path, n, 1, sides, false)
  const p = geometry.attributes.position
  const positions = Array.from(p.array),
    index = Array.from(geometry.index.array)
  // Tüpü uzunluğu boyunca aç. Doku bükülen damarın yönünü izler, dikişte kesilmez.
  const length = path.getLength()
  const rest = follow ? new Float32Array(positions.length + 6 * (sides + 2)) : null
  const v = new T.Vector3()
  for (let i = 0; i <= n; i++) {
    const mid = path.getPointAt(i / n),
      r = radiusAt(i / n)
    for (let j = 0; j <= sides; j++) {
      const k = i * (sides + 1) + j
      if (rest) {
        const angle = (j * 2 * Math.PI) / sides
        rest[k * 3] = (i * length) / n
        rest[k * 3 + 1] = r * Math.cos(angle)
        rest[k * 3 + 2] = r * Math.sin(angle)
      }
      v.fromBufferAttribute(p, k)
        .sub(mid)
        .multiplyScalar(r)
        .add(mid)
        .toArray(positions, k * 3)
    }
    if (i === 0 || i === n) {
      const k = positions.length / 3
      positions.push(...mid.toArray())
      const offset = i * (sides + 1) * 3
      if (rest) {
        rest[k * 3] = i ? length : 0
        rest.set(rest.subarray(offset, offset + 3 * (sides + 1)), (k + 1) * 3)
      }
      positions.push(...positions.slice(offset, offset + 3 * (sides + 1)))
      for (let j = 1; j <= sides; j++) index.push(k, k + j + (i ? 1 : 0), k + j + (i ? 0 : 1))
    }
  }
  geometry.setIndex(index)
  geometry.setAttribute("position", new T.Float32BufferAttribute(positions, 3))
  if (rest) geometry.setAttribute("rest", new T.BufferAttribute(rest, 3))
  geometry.deleteAttribute("normal")
  geometry.deleteAttribute("uv")
  geometry.computeVertexNormals()
  const normal = geometry.attributes.normal
  for (let i = 0; i <= n; i++) {
    const a = i * (sides + 1),
      b = a + sides
    v.fromBufferAttribute(normal, a).add(new T.Vector3().fromBufferAttribute(normal, b)).normalize()
    normal.setXYZ(a, v.x, v.y, v.z)
    normal.setXYZ(b, v.x, v.y, v.z)
  }
  return geometry
}

export function buildView(view, mode, scene, material, slug) {
  const objects = [],
    pins = new Map(),
    steps = []
  function group(parent = scene) {
    const g = new T.Group()
    ;(parent || scene).add(g)
    return g
  }
  function mesh(id, geometry, color, parent) {
    if (!geometry.attributes.normal) geometry.computeVertexNormals()
    if (!geometry.boundingBox) geometry.computeBoundingBox()
    if (!geometry.attributes.rest) geometry.setAttribute("rest", geometry.attributes.position)
    const m = new T.Mesh(geometry, material)
    const frame = new T.Vector4()
    const surface = finishIndex(slug, id)
    const pigment = new T.Color(color).convertLinearToSRGB()
    m.userData = { id, mode, decorative: !id, pigment, frame, surface }
    m.onBeforeRender = (_renderer, _scene, _camera, _geometry, active) => {
      material.uniforms.alpha.value = m.userData.alpha ?? 1
      material.uniforms.frame.value.copy(frame)
      material.uniforms.surface.value = m.userData.surface
      material.uniforms.pigment.value.copy(pigment)
      material.uniforms.part.value = id
      active.uniformsNeedUpdate = true
    }
    ;(parent || scene).add(m)
    objects.push(m)
    return m
  }
  function pose(m, point, rot) {
    m.position.set(...point)
    if (rot) m.rotation.set(...rot)
    return m
  }
  function ball(id, p, r, c, rot, parent) {
    const radii = typeof r === "number" ? [r, r, r] : r
    const m = pose(mesh(id, globe(Math.max(...radii)), c, parent), p, rot)
    m.scale.set(...radii)
    return m
  }
  function box(id, p, d, c, rot, parent) {
    return pose(mesh(id, new RoundedBoxGeometry(...d, 3, Math.min(...d) * 0.19), c, parent), p, rot)
  }
  function ring(id, p, r, a, c, rot, parent) {
    return pose(mesh(id, new T.TorusGeometry(r, a, 12, r < 3 ? 32 : 80), c, parent), p, rot)
  }
  function tube(id, points, r, c, parent) {
    const follow = finishes[finishIndex(slug, id)] !== "water"
    return mesh(id, vessel(points, r, follow), c, parent)
  }
  view.draw({
    ball,
    mesh,
    box,
    ring,
    tube,
    group,
    animate: (fn) => steps.push(fn),
    pin: (id, p) => pins.set(id, new T.Vector3(...p)),
  })
  // Başlangıçtaki ölçeği koru. Kasılıp uzayan dokunun lifleri de onunla hareket etsin.
  const scale = new T.Vector3(),
    size = new T.Vector3()
  for (const m of objects) {
    m.getWorldScale(scale)
    scale.set(Math.abs(scale.x) || 1, Math.abs(scale.y) || 1, Math.abs(scale.z) || 1)
    m.geometry.boundingBox.getSize(size).multiply(scale)
    const tube = m.geometry.type === "TubeGeometry"
    const axis = tube || (size.x >= size.y && size.x >= size.z) ? 0 : size.y >= size.z ? 1 : 2
    m.userData.frame.set(scale.x, scale.y, scale.z, m.userData.fiberAxis ?? axis)
  }
  const advance = (t) => steps.forEach((fn) => fn(t))
  advance(0)
  return { objects, pins, advance }
}
