import { curve, grid, path, tau } from "./geometry.js"

const { cos, sin, PI } = Math
const angle = (t) => PI - 0.12 + 2.55 * t * tau
export function spiral(t) {
  const r = 28 - 27.9 * t
  return [61 + r * cos(angle(t)), -10 + r * sin(angle(t)), -2 + 26 * t]
}

export const fluids = { 21: 0x8dcee9, 22: 0x55c3a7, 23: 0x778bcd }

// Kesitin dış duvarını öne yatırarak üç boşluğu aynı sarmal üzerinde göster.
function point(t, x, y) {
  const [cx, cy, cz] = spiral(t)
  const r = (6.9 - 2.4 * t) * Math.min(1, (1 - t) * 10)
  const radial = r * (0.5 * x - 0.866 * y)
  return [cx + radial * cos(angle(t)), cy + radial * sin(angle(t)), cz + r * (0.866 * x + 0.5 * y)]
}

const floor = -0.13
const inner = [-0.38, sin(floor)]
const end = 0.94
const roof = (t) => floor + 0.99 * Math.min(1, (end - t) / 0.06)
function rim(t, a) {
  return point(t, cos(a), sin(a))
}

// Baziler zarın frekans bandı dış yüzeyle aynı yay uzunluğu ölçeğini kullanır.
export function channels(add) {
  const axis = curve(path(224, (t) => spiral(t * end)))
  const steps = 320
  const positions = path(steps, (u) => end * axis.getUtoTmapping(u))
  const arcs = {
    21: (t, u) => roof(t) + (PI - floor - roof(t)) * u,
    22: (t, u) => roof(t) + (floor - roof(t)) * u,
    23: (_t, u) => PI - floor + (PI + 2 * floor) * u,
  }
  for (const id of [21, 22, 23]) {
    // Her kanalın iki iç yüzü aynı köşede buluşur. Dış duvar aralarında bir yay çizer.
    const side = (t, j) => (j === 0 || j === 26 ? point(t, ...inner) : rim(t, arcs[id](t, (j - 1) / 24)))
    const wall = grid(steps, 26, (_u, _v, i, j) => side(positions[i], j))
    const cap = grid(1, 24, (_u, _v, i, j) => (i ? side(0, j + 1) : point(0, ...inner)))
    cap.attributes.uv.array.fill(0)
    const shapes = [wall, cap]
    // Helikotremada ara duvarlar biter ve iki perilenf boşluğu birleşir.
    if (id !== 22)
      shapes.push(
        grid(20, 24, (u, v) => {
          const t = end + (1 - end) * u
          const a = id === 21 ? floor + (PI - 2 * floor) * v : arcs[23](t, v)
          return rim(t, a)
        }),
      )
    add(id, fluids[id], shapes, { spiral: true })
  }
  for (const [id, color] of [
    [31, 0xffe0a1],
    [24, 0xe47563],
  ]) {
    const corner = (t) => rim(t, id === 31 ? roof(t) : floor)
    const membrane = grid(steps, 1, (_u, v, i) => (v ? corner(positions[i]) : point(positions[i], ...inner)))
    const edge = grid(steps, 10, (_u, v, i) => {
      const t = positions[i]
      const [x, y, z] = corner(t)
      const width = (0.44 - 0.16 * t) * Math.min(1, (end - t) * 40)
      const offset = width * cos(v * tau)
      return [x + offset * cos(angle(t)), y + offset * sin(angle(t)), z + width * sin(v * tau)]
    })
    add(id, color, [membrane, edge], { spiral: true })
  }
}
