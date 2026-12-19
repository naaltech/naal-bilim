import { line, loop, sin, cos, tau } from "./forms.js"
import { gold, brown, jade, green, lime, blue, cream, place, petal } from "./atlas.js"

export function sprout(c, id, p, s = 1, potted = false) {
  const g = place(c, p, s)
  if (potted) {
    c.tube(
      id,
      [
        [0, -14, 0],
        [0, -1, 0],
      ],
      [9, 13],
      0xc26948,
      g,
    )
    c.tube(
      id,
      [
        [0, -1, 0],
        [0, 0, 0],
      ],
      12.1,
      brown,
      g,
    )
  }
  c.tube(
    id,
    line(20, (u) => [2 * sin(u * 6), 42 * u, 0]),
    [1.6, 0.6],
    jade,
    g,
  )
  loop(12, (u, i) => {
    const base = place(c, [2 * sin(6 * u), 5 + 32 * u, 0], 1, 0, g)
    base.rotation.y = i * 2.4
    petal(c, id, [0, 0, 0], -1.25 + 0.64 * u, 19 - 6 * u, 6 - 2 * u, i % 2 ? green : lime, base, 4)
  })
  return g
}
export function jar(c, id, x, r = 22) {
  for (const y of [-27, 17]) c.ring(id, [x, y, 0], r, 0.65, blue, [PI / 2, 0, 0])
  loop(6, (t) =>
    c.tube(
      id,
      line(23, (u) => [
        x + r * cos(tau * t) * Math.min(1, cos(Math.max(0, u - 0.78) * 7)),
        u * 55 - 27,
        r * sin(tau * t) * Math.min(1, cos(Math.max(0, u - 0.78) * 7)),
      ]),
      0.37,
      blue,
    ),
  )
  c.ball(id, [x, 29, 0], 2.8, blue)
  c.tube(
    id,
    [
      [x, -29, 0],
      [x, -27, 0],
    ],
    r + 1,
    cream,
  )
}
export function sun(c, id, x, y) {
  c.ball(id, [x, y, 0], 6, gold)
  loop(12, (u) =>
    c.tube(
      id,
      [
        [x + 8 * cos(tau * u), y + 8 * sin(tau * u), 0],
        [x + 11 * cos(tau * u), y + 11 * sin(tau * u), 0],
      ],
      0.65,
      gold,
    ),
  )
}
