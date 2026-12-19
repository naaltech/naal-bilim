import { line, loop, tau, cos, sin, PI, sheet } from "./forms.js"
export const jade = 0x369182,
  green = 0x87b953,
  lime = 0xc3d978,
  gold = 0xf2b241,
  rust = 0xc75f40,
  pink = 0xe78c81,
  blue = 0x518db7,
  aqua = 0x97d5d8,
  plum = 0x79528e,
  iris = 0xb29ccf,
  cream = 0xf3d9a1,
  brown = 0x915440,
  ink = 0x384662

export function place(c, p, s = 1, a = 0, parent) {
  const g = c.group(parent)
  g.position.set(...p)
  g.rotation.z = a
  g.scale.setScalar(s)
  return g
}
export function oval(c, id, p, w, h, r, col, parent) {
  return c.tube(
    id,
    line(60, (t) => [p[0] + w * cos(t * tau), p[1] + h * sin(t * tau), p[2]]),
    r,
    col,
    parent,
  )
}
// Kesit düzleminde açık bırakılan yüzeyin kenarı gerçek bir kalınlığa sahip.
export function cup(c, id, w, h, d, r, col, g, power = 1) {
  const pow = (x) => Math.sign(x) * Math.abs(x) ** power
  const point = (a, k, z) => [w * pow(cos(a)) * k, h * pow(sin(a)) * k, z]
  c.mesh(
    id,
    sheet(100, 25, (u, v) => point(u * tau, 1 - v ** 5, -d * v)),
    col,
    g,
  )
  c.tube(
    id,
    line(100, (u) => point(tau * u, 1, 0)),
    r,
    col,
    g,
  )
}
export function coil(c, id, p, w, h, n, r, col, parent) {
  c.tube(
    id,
    line(n * 14, (t) => {
      const a = t * tau,
        b = n * a
      return [
        p[0] + (w + 2.6 * sin(b)) * cos(a),
        p[1] + (h + 3 * cos(b + 0.7)) * sin(a),
        p[2] + 2 * sin(b * 2) + 1.3 * cos(3 * a),
      ]
    }),
    r,
    col,
    parent,
  )
}
export function chloroplast(c, id, p, s, a = 0, parent) {
  const g = place(c, p, s, a, parent)
  c.ball(id, [0, 0, 0], [12, 6.3, 5], jade, null, g)
  c.ball(id, [0, 0, 2.2], [11, 5.6, 4.1], lime, null, g)
  for (const x of [-6, 0, 6]) {
    c.tube(
      id,
      [
        [x - 2.5, -1, 5],
        [x + 2.5, 1, 5],
      ],
      0.4,
      jade,
      g,
    )
    for (let j = -2; j <= 2; j++)
      c.ball(id, [x, j * 1.15, 5.3], [2.5, 0.72, 1.55], j % 2 ? green : jade, null, g)
  }
}
export function frill(c, id, p, length, col, g) {
  c.tube(
    id,
    line(60, (t) => [p[0] + length * t, p[1] + 6 * sin(12 * t) * t, p[2] + 5 * cos(12 * t) * t]),
    [1.1, 0.72, 0.2],
    col,
    g,
  )
}
export function cycle(c, id, path, r, col, n = 1) {
  loop(n, (f) => {
    const m = c.ball(id, path(f), r, col)
    c.animate((t) => m.position.set(...path((t + f) % 1)))
  })
}
export function petal(c, id, p, angle, length, width, col, g, bend = 5) {
  const stem = place(c, p, 1, angle, g)
  const surface = (u, v) => [
    width * sin(PI * u) ** 0.72 * (2 * v - 1),
    length * u,
    bend * u * u + 2 * sin(PI * u) * (2 * v - 1) ** 2,
  ]
  c.mesh(id, sheet(30, 12, surface), col, stem)
  c.tube(
    id,
    line(16, (t) => surface(t, 0.5)),
    [0.55, 0.3, 0.08],
    col,
    stem,
  )
  return stem
}
