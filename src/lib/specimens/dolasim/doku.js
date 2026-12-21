import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"
import { grid, tau, sin, cos, PI } from "../organ/shape.js"
import { finish } from "../lab/materials.js"
import { seeded } from "../lab/kit.js"

// Kan, lenf ve bağışıklık atlaslarının ortak doku parçaları.
export const artery = 0xc73a35,
  vein = 0x41769f,
  plasma = 0xf0cd74,
  lymph = 0xc9d68f,
  rbc = 0xb92b2b,
  tissue = 0xeeb9a2,
  nucleus = 0x8d4a73

const mix = (a, b, k) => new T.Color(a).lerp(new T.Color(b), k).getHex()
export const oxygen = (k) => mix(artery, 0x7d3f73, Math.min(1, k * 1.25)) // atardamar ucundan toplardamar ucuna
export const venous = (k) => mix(0x7d3f73, vein, k)

// Damar ekseni x boyunca. a=0 üst, a=π/2 ön, a=π alt, a=3π/2 arka.
// rough(x, a) yarıçapa küçük kabartılar ekler. flat, kesiti dikey yönde basıklaştırır.
export function shell(ctx, id, color, o, parent) {
  const { x0, x1, r0, r1, a0 = 0, a1 = tau, y = 0, z = 0, flat = 1, rough = () => 0, bend = () => 0 } = o
  const at = (x, a, r) => {
    const k = r + rough(x, a, r)
    return [x, y + bend(x) + k * cos(a) * flat, z + k * sin(a)]
  }
  const n = Math.max(16, Math.round((x1 - x0) * 1.6)),
    m = Math.max(12, Math.round((96 * (a1 - a0)) / tau)),
    along = (u) => x0 + (x1 - x0) * u,
    round = (v) => a0 + (a1 - a0) * v,
    wall = (u) => r0 + (r1 - r0) * u
  const parts = [
    grid(n, m, (u, v) => at(along(u), round(v), r1)),
    grid(n, m, (u, v) => at(along(1 - u), round(v), r0)),
    grid(3, m, (u, v) => at(x0, round(v), wall(u))),
    grid(3, m, (u, v) => at(x1, round(v), wall(1 - u))),
  ]
  if (a1 - a0 < tau - 1e-6)
    for (const a of [a0, a1]) parts.push(grid(n, 3, (u, v) => at(along(u), a, wall(a === a0 ? v : 1 - v))))
  return ctx.mesh(id, mergeGeometries(parts.map((g) => g.toNonIndexed())), color, parent)
}

// Evans ve Fung (1972): alyuvarın ölçülmüş kalınlık profili. R0 = 3,91 µm.
export function disc(scale = 1) {
  const profile = []
  const h = (r) => 0.5 * Math.sqrt(Math.max(0, 1 - r * r)) * (0.207 + 2.003 * r * r - 1.123 * r ** 4)
  for (let i = 0; i <= 40; i++) {
    const r = sin((i / 40) * (PI / 2))
    profile.push(new T.Vector2(r * 3.91 * scale, h(r) * 3.91 * scale + 0.001))
  }
  for (let i = 40; i >= 0; i--) {
    const r = sin((i / 40) * (PI / 2))
    profile.push(new T.Vector2(r * 3.91 * scale, -h(r) * 3.91 * scale - 0.001))
  }
  return new T.LatheGeometry(profile.reverse(), 48).rotateX(PI / 2)
}

export function redCell(ctx, id, p, scale, rot = [0, 0, 0], color = rbc, parent) {
  const m = ctx.mesh(id, disc(scale), color, parent)
  m.position.set(...p)
  m.rotation.set(...rot)
  return m
}

// Hücreleri hafif köşeli, birbirine yaslanan kesecikler olarak diz.
export function tissueCells(ctx, id, { x0, x1, z0, z1, y0, y1, n, seed = 3, size = 5.5, keep = () => true }) {
  const rand = seeded(seed)
  const out = []
  for (let i = 0; i < n * 3 && out.length < n; i++) {
    const p = [x0 + (x1 - x0) * rand(), y0 + (y1 - y0) * rand(), z0 + (z1 - z0) * rand()]
    if (!keep(p) || out.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < size * 1.55)) continue
    out.push(p)
  }
  for (const [i, p] of out.entries()) {
    const s = size * (0.85 + 0.3 * rand())
    const k = 1 + i * 0.37
    ctx.mesh(
      id,
      grid(26, 36, (u, v) => {
        const b = (u - 0.5) * PI,
          a = v * tau
        const r = s * (1 + 0.1 * cos(3 * a + k) * cos(b) + (0.07 * sin(2 * b + 2 * a + k) + 0.035 * cos(7 * a - k)) * cos(b))
        return [p[0] + 1.18 * r * cos(b) * cos(a), p[1] + 0.82 * r * sin(b), p[2] + r * cos(b) * sin(a)]
      }),
      mix(tissue, 0xe7a58e, rand()),
    )
    ctx.ball(id, [p[0] + 0.25 * s, p[1] + 0.12 * s, p[2] + 0.2 * s], [0.42 * s, 0.33 * s, 0.38 * s], nucleus)
    ctx.ball(id, [p[0] + 0.33 * s, p[1] + 0.2 * s, p[2] + 0.4 * s], 0.09 * s, 0x5b2a4d)
    for (let j = 0; j < 3; j++)
      ctx.ball(
        id,
        [p[0] - 0.4 * s + 0.25 * s * j, p[1] - 0.25 * s, p[2] + 0.45 * s * cos(j)],
        [0.18 * s, 0.08 * s, 0.09 * s],
        0xd98a6f,
        [0, j, 0.4 * j],
      )
  }
  return out
}

// Ucu kapalı lenf kılcalı: endotel hücreleri birbirinin üzerine biner, aralar tek yönlü kapakçık gibi açılır.
// Hücrelerin dış yüzüne bağlanan tutucu iplikler doku şişince aralıkları açar.
export function lymphCapillary(ctx, id, points, r, { open = 0, color = lymph, anchors = true, anchor = 0, edge = id, alpha = 1 } = {}) {
  const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
  const length = path.getLength()
  const flaps = Math.max(4, Math.round(length / 7))
  const meshes = []
  const frame = (t) => {
    const c = path.getPointAt(t),
      d = path.getTangentAt(t)
    const side = new T.Vector3(0, 0, 1).cross(d)
    if (side.lengthSq() < 0.01) side.set(0, 1, 0)
    side.normalize()
    return [c, side, d.clone().cross(side).normalize()]
  }
  // Meşe yaprağı biçimli hücre sınırları: komşu hücrenin ön kenarı bu hücrenin arka kenarıyla aynı dalgayı izler.
  const border = (a, k) => 0.32 * sin(3 * a + k * 1.3)
  const darker = new T.Color(color).multiplyScalar(0.82).getHex()
  for (let i = 0; i < flaps; i++)
    for (let j = 0; j < 3; j++) {
      const a0 = (j + 0.4 * (i % 2)) * (tau / 3),
        a1 = a0 + tau / 3 + 0.12
      const point = (u, v) => {
        const a = a0 + (a1 - a0) * v
        const t = Math.min(1, Math.max(0, (i + (i ? border(a, i) : 0) * (1 - u) + (1.16 + border(a, i + 1)) * u) / flaps))
        const [c, side, up] = frame(t)
        const tip = Math.min(1, Math.sqrt(Math.min(1, (t * length) / Math.min(r, length))))
        // Arka kenar içe doğru kalkar; aralık doku sıvısının girdiği tek yönlü kapıdır.
        const lift = 1 + 0.04 * (j % 2) - open * 0.16 * Math.max(0, (u - 0.72) / 0.28) ** 2
        const rr = r * tip * lift * (1 + 0.04 * sin(5 * a + i))
        return c.addScaledVector(side, rr * cos(a)).addScaledVector(up, rr * sin(a)).toArray()
      }
      meshes.push(ctx.mesh(id, grid(12, 12, (u, v) => point(u * 0.78, v)), color))
      meshes.push(ctx.mesh(edge, grid(5, 12, (u, v) => point(0.78 + 0.22 * u, v)), edge === id ? color : darker))
      // Endotel hücresi çekirdeği.
      const nucleus = point(0.4, 0.5)
      ctx.ball(id, nucleus, Math.min(1.1, r * 0.17), 0x8c7a4a)
    }
  if (anchors)
    for (let i = 0; i < flaps; i += 2) {
      const [c, side, up] = frame((i + 0.5) / flaps)
      for (const s of [-1, 1]) {
        const p = (k, w) => c.clone().addScaledVector(up, s * (r + k)).addScaledVector(side, w).toArray()
        ctx.tube(anchor, [p(-0.1, 0), p(2.6, 1.2), p(5, 0.4)], 0.12, 0xb59c74)
      }
    }
  if (alpha < 1) for (const mesh of meshes) finish(mesh, "membrane", alpha)
  return meshes
}

// Taneciklerin damar duvarını geçişini döngüyle göster.
export function stream(ctx, points, color, size, count, shift = 0, speed = 1, id = 0) {
  const track = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
  const items = Array.from({ length: count }, () => ctx.ball(id, points[0], size, color))
  ctx.animate((t) =>
    items.forEach((m, i) => {
      const u = (t * speed + shift + i / count) % 1
      track.getPointAt(u, m.position)
      m.scale.setScalar(size * Math.max(0.001, Math.min(1, u * 12, (1 - u) * 12)))
    }),
  )
  return items
}
