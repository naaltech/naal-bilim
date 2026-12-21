import * as T from "three"
import { grid, path, tau, sin, cos, PI } from "../organ/shape.js"
import { seeded } from "../lab/kit.js"
import { finish } from "../lab/materials.js"

// Bağışıklık atlasının ortak hücre ve molekül çizimleri.
export const germ = 0x5f9e45,
  virusColor = 0xd9822b,
  heavy = 0x3f78b5,
  light = 0x8fb7df,
  ige = 0xc0569b

export const phase = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)))
export const ease = (k) => k * k * (3 - 2 * k)

// Çubuk bakteri: kapsül, hücre duvarı kabartıları ve kamçılar.
export function bacterium(ctx, id, p, len = 4, r = 1.1, rot = [0, 0, 0], parent, flagella = true) {
  const g = ctx.group(parent)
  g.position.set(...p)
  g.rotation.set(...rot)
  ctx.mesh(
    id,
    grid(30, 24, (u, v) => {
      const x = (u - 0.5) * (len + 2 * r)
      const end = Math.max(0, Math.abs(x) - len / 2)
      const rr = Math.sqrt(Math.max(0, r * r - end * end)) * (1 + 0.04 * sin(v * tau * 6 + u * 9))
      return [x, rr * cos(v * tau), rr * sin(v * tau)]
    }),
    germ,
    g,
  )
  if (flagella)
    for (let i = 0; i < 3; i++)
      ctx.tube(0, path(16, (t) => [-len / 2 - r - 6 * t, 0.7 * sin(t * 9 + i) + 0.4 * (i - 1), 0.7 * cos(t * 9 + i)]), 0.07, 0x4c7d35, g)
  return g
}

// Zarflı virüs: kapsit yüzeyi ve yüzey proteinleri (antijen).
export function virus(ctx, id, p, r = 1.6, parent) {
  const g = ctx.group(parent)
  g.position.set(...p)
  ctx.ball(id, [0, 0, 0], r, virusColor, null, g)
  const n = 18
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n,
      a = i * 2.4
    const q = Math.sqrt(1 - y * y)
    const d = [q * cos(a), y, q * sin(a)]
    ctx.tube(id, [d.map((v) => v * r), d.map((v) => v * r * 1.35)], 0.09 * r, 0xb5651e, g)
    ctx.ball(id, d.map((v) => v * r * 1.42), 0.16 * r, 0xf0b25a, null, g)
  }
  return g
}

// Saydam zarlı hücre. Dalgalı yüzey, gerçek hücre zarının düzensizliğini verir.
export function cell(ctx, id, p, r, color, { alpha = 0.34, squash = [1, 1, 1], seed = 1, parent, ruffle = 0.05 } = {}) {
  const m = ctx.mesh(
    id,
    grid(44, 60, (u, v) => {
      const b = (u - 0.5) * PI,
        a = v * tau
      const k = r * (1 + ruffle * cos(b) * (sin(5 * a + 3 * b + seed) + 0.6 * cos(9 * a - 2 * b + seed * 2)))
      return [p[0] + squash[0] * k * cos(b) * cos(a), p[1] + squash[1] * k * sin(b), p[2] + squash[2] * k * cos(b) * sin(a)]
    }),
    color,
    parent,
  )
  if (alpha < 1) finish(m, "cell", alpha)
  return m
}

export function nucleusBall(ctx, id, p, r, color = 0x5a4790, parent) {
  return ctx.mesh(
    id,
    grid(30, 44, (u, v) => {
      const b = (u - 0.5) * PI,
        a = v * tau
      const k = r * (1 + cos(b) * (0.06 * sin(4 * a + 2 * b) + 0.03 * cos(11 * a)))
      return [p[0] + k * cos(b) * cos(a), p[1] + 0.9 * k * sin(b), p[2] + k * cos(b) * sin(a)]
    }),
    color,
    parent,
  )
}

// Y biçimli IgG: her ağır zincirde dört, her hafif zincirde iki immünoglobulin bölgesi.
// Uçlardaki değişken bölgeler antijeni bağlar. Yön (dir), Fc kuyruğundan kollara doğrudur.
const up = new T.Vector3(0, 1, 0)
export function antibody(ctx, id, p, dir = [0, 1, 0], s = 1, { color = heavy, chain = light, parent } = {}) {
  const g = ctx.group(parent)
  g.position.set(...p)
  g.quaternion.setFromUnitVectors(up, new T.Vector3(...dir).normalize())
  g.scale.setScalar(s)
  const dom = (q, c, rot = 0) => ctx.ball(id, q, [0.42, 0.62, 0.4], c, [0, 0, rot], g)
  // Fc: CH3 ve CH2 çiftleri.
  for (const x of [-0.38, 0.38]) {
    dom([x, 0, 0], color)
    dom([x * 1.15, 1.15, 0], color)
  }
  // Menteşe.
  ctx.tube(id, [[0, 1.7, 0], [-0.5, 2.1, 0], [-1.0, 2.4, 0]], 0.12, color, g)
  ctx.tube(id, [[0, 1.7, 0], [0.5, 2.1, 0], [1.0, 2.4, 0]], 0.12, color, g)
  for (const sx of [-1, 1]) {
    const [d, out, base] = arm(sx)
    for (const k of [0.55, 1.75]) {
      const c = base.map((v, i) => v + d[i] * k)
      dom(c.map((v, i) => v - out[i] * 0.43), color, -sx * 0.85)
      dom(c.map((v, i) => v + out[i] * 0.43), chain, -sx * 0.85)
    }
  }
  return g
}
function arm(sx) {
  const a = sx * 0.85
  const d = [sin(a), cos(a), 0],
    n = [cos(a), -sin(a), 0]
  return [d, n.map((v) => v * sx), [sx * 1.0, 2.45, 0]]
}

// Y'nin iki ucundaki bağlanma noktaları, antibody() ile aynı yerel koordinatlarda.
export function antigenTip(s = 1) {
  return [-1, 1].map((sx) => {
    const [d, , base] = arm(sx)
    return base.map((v, i) => (v + d[i] * 2.5) * s)
  })
}

// İçinde zar katmanı olan bir sitoplazma kesesi: lizozom, fagozom.
export function vesicle(ctx, id, p, r, color, parent) {
  const m = ctx.ball(id, p, r, color, null, parent)
  return m
}

export function granules(ctx, id, p, r, n, size, color, seed, parent) {
  const rand = seeded(seed)
  const out = []
  for (let i = 0; i < n; i++) {
    const u = rand() * 2 - 1,
      a = rand() * tau,
      rr = r * (0.3 + 0.65 * Math.cbrt(rand()))
    const q = Math.sqrt(1 - u * u)
    out.push(ctx.ball(id, [p[0] + rr * q * cos(a), p[1] + rr * u, p[2] + rr * q * sin(a)], size * (0.75 + 0.5 * rand()), color, null, parent))
  }
  return out
}
