import { line, loop, sin, cos, sheet, beads } from "./forms.js"
import { blue, gold, aqua, cream, plum } from "./atlas.js"
// Yassı zar kesesinin önünü açık bırakarak lümeni göster.
export function sac(c, id, lumen, y, w, bend, color, g, rib = 0) {
  const point = (u, v, h) => {
    const x = 2 * u - 1
    return [
      w * x,
      y + bend * x * x + 1.6 * sin(x * 4 + y * 0.17) + h * (1.6 + 1.1 * x * x),
      v * (12 + 3 * cos(x * 5 + y * 0.26)),
    ]
  }
  for (const side of [-1, 1]) {
    c.mesh(
      id,
      sheet(55, 10, (u, v) => point(u, 2 * v - 1, side)),
      color,
      g,
    )
    c.tube(
      id,
      line(45, (u) => point(u, 1, side)),
      0.66,
      color,
      g,
    )
    for (const edge of [0, 1])
      c.tube(
        id,
        line(10, (v) => point(edge, 2 * v - 1, 0)),
        2.6,
        color,
        g,
      )
  }
  c.mesh(
    id,
    sheet(55, 6, (u, v) => point(u, -1, 2 * v - 1)),
    color,
    g,
  )
  c.mesh(
    lumen,
    sheet(55, 6, (u, v) => point(u, 0.96, 2 * v - 1)),
    cream,
    g,
  )
  if (rib)
    beads(
      c,
      rib,
      plum,
      loop(52, (_, i) => [...point(((i % 13) + 0.5) / 13, Math.floor(i / 13) * 0.5 - 0.7, 1.56), 1.2]),
      g,
    )
}
export function cargo(c, id, p, r = 4, col = blue) {
  const g = c.group()
  g.position.set(...p)
  c.ball(id, [0, 0, 0], r, col, null, g)
  c.ball(id, [0, 0, 0.57 * r], [r * 0.78, r * 0.78, r * 0.52], aqua, null, g)
  loop(4, (_, i) =>
    c.ball(id, [r * 0.29 * (i % 2 ? 1 : -1), r * 0.27 * (i < 2 ? 1 : -1), r], 0.21 * r, gold, null, g),
  )
  return g
}
