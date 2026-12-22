import { finishes } from "../../atlas/surfaces.js"
import { PI, loop, sin, cos, tau, sheet } from "./forms.js"
import { green, lime, jade, cream, brown, gold, blue, aqua, ink, rust, place } from "./atlas.js"
export function height(x, z) {
  const hill = Math.exp(-((x + 32) ** 2 + (z + 13) ** 2) / 390)
  return 17 * hill + 1.1 * sin(x * 0.17) * cos(z * 0.11) - 0.048 * x
}
// layers: kesit duvarındaki üç katmanın rengi (varsayılan toprak profili).
export function valley(c, land, river, soil = land, cover = green, layers = [brown, 0xbb835b, 0x956349]) {
  const y = (x, z) => height(x, z) - Math.max(0, (x - 12) * 0.3)
  c.mesh(
    land,
    sheet(84, 54, (u, v) => {
      const x = 104 * u - 52,
        z = v * 62 - 31
      return [x, y(x, z), z]
    }),
    cover,
  )
  for (const s of [-1, 1])
    for (const front of [true, false]) {
      const edge = (t) => (front ? [104 * t - 52, 31 * s] : [52 * s, 62 * t - 31])
      for (const i of [0, 1, 2])
        c.mesh(
          soil,
          sheet(64, 3, (t, u) => {
            const [x, z] = edge(t),
              top = y(x, z)
            const layers = [top, top * 0.78 - 4, top * 0.48 - 10, -24]
            return [x, layers[i] * (1 - u) + layers[i + 1] * u, z]
          }),
          layers[i],
        )
    }
  c.box(soil, [0, -24.4, 0], [104, 0.9, 62], brown)
  c.mesh(
    river,
    sheet(36, 54, (u, v) => {
      const ripple = 0.21 * sin(v * 38 + u * 8 + 1.5 * sin(u * 13)) + 0.12 * sin(v * 27 - u * 14)
      return [13 + 39 * u, -4 + u * ripple, 62 * v - 31]
    }),
    aqua,
  )
  for (const s of [-1, 1])
    c.mesh(
      river,
      sheet(36, 4, (t, u) => {
        const x = 13 + 39 * t
        return [x, -4 + u * (y(x, 31 * s) + 4), 31 * s]
      }),
      blue,
    )
  c.box(river, [51.8, -9, 0], [0.45, 10, 62], blue)
  for (let i = 0; i < 15; i++) {
    const x = 26 + i * 1.58,
      z = 24 * sin(37 * i)
    c.tube(
      river,
      [
        [x, -3.6, z],
        [x + 1, -3.54, z + 1],
        [x + 3, -3.7, z],
      ],
      0.21,
      cream,
    )
  }
}
export function tree(c, id, x, z, s = 1, pine = true) {
  const g = place(c, [x, height(x, z), z], s)
  const trunk = c.tube(
    id,
    [
      [0, -1, 0],
      [0, 18, 0],
    ],
    [1.4, 0.5],
    brown,
    g,
  )
  trunk.userData.surface = finishes.indexOf("wood")
  if (pine)
    for (let i = 0; i < 3; i++)
      c.tube(
        id,
        [
          [0, 5 + i * 4, 0],
          [0, 14 + i * 4, 0],
        ],
        [6 - i, 0.06],
        [jade, green, lime][i],
        g,
      )
  else {
    loop(5, (t) =>
      c.ball(
        id,
        [4 * cos(t * tau), 13 + 2 * sin(3 * t * tau), 4 * sin(t * tau)],
        [5, 6, 5],
        t < 0.5 ? green : jade,
        null,
        g,
      ),
    )
    c.ball(id, [0, 18, 0], 6, lime, null, g)
  }
  return g
}
export function grove(c, id, n = 13) {
  loop(n, (_, i) =>
    tree(c, id, -45 + ((i * 13) % 55), 23 * sin(i * 3.8), 0.52 + 0.32 * cos(i * 2) ** 2, i % 3 !== 1),
  )
}
export function cloud(c, id, x, y, z) {
  const g = place(c, [x, y, z])
  loop(8, (t, i) =>
    c.ball(id, [i * 3 - 10, 4 * sin(t * PI), sin(i) * 3], [5, 3 + (i % 3), 5], 0xd4e6ec, null, g),
  )
}
export function school(c, id, p, s = 1) {
  const g = place(c, p, s)
  c.ball(id, [0, 0, 0], [5, 2.4, 2], gold, null, g)
  c.ball(id, [-3, 0.7, 1.5], 0.59, ink, null, g)
  for (const k of [-1, 1]) c.ball(id, [6, k, 0], [2.6, 1, 0.6], rust, [0, 0, k * 0.65], g)
  return g
}
export function bird(c, id, p, s = 1) {
  const g = place(c, p, s)
  c.ball(id, [0, 0, 0], [4, 2, 2], cream, null, g)
  c.ball(id, [-3, 2, 0], 2, ink, null, g)
  c.tube(
    id,
    [
      [-4, 2, 0],
      [-8, 1, 0],
    ],
    [1, 0.1],
    gold,
    g,
  )
  for (const k of [-1, 1])
    c.tube(
      id,
      [
        [0, 1, 0],
        [1, 5, 5 * k],
        [3, 4, 11 * k],
      ],
      [1.6, 1.4, 0.1],
      brown,
      g,
    )
  return g
}
