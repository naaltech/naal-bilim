// Elektron bulutu: atomların Gauss yoğunluklarının eş değer yüzeyi. Rengini kısmi yüklerin potansiyeli belirler.
import { BufferAttribute, BufferGeometry } from "three"
import { edgeTable, triTable } from "three/examples/jsm/objects/MarchingCubes.js"
import { clamp, elements, lerp } from "./chemistry.js"

export const chargeColors = [
  [0.85, 0.24, 0.17],
  [0.92, 0.93, 0.9],
  [0.2, 0.36, 0.84],
]
const corners = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i & 1, (i >> 1) & 1, i >> 2])
const bits = [1, 2, 8, 4, 16, 32, 128, 64]
// Küpün her kenarı: başlangıç köşesi ve eksen
const edges = [
  [0, 0, 0, 0],
  [1, 0, 0, 1],
  [0, 1, 0, 0],
  [0, 0, 0, 1],
  [0, 0, 1, 0],
  [1, 0, 1, 1],
  [0, 1, 1, 0],
  [0, 0, 1, 1],
  [0, 0, 0, 2],
  [1, 0, 0, 2],
  [1, 1, 0, 2],
  [0, 1, 0, 2],
]

export function cloudData(m, coarse = false) {
  const points = m.atoms.map((atom, i) => ({
    at: m.xyz.slice(3 * i, 3 * i + 3),
    r: elements[atom][2] * 1.02,
    q: (m.partial[i] || 0) / 100,
  }))
  const low = [0, 1, 2].map((k) => Math.min(...points.map((p) => p.at[k])) - 2.6),
    high = [0, 1, 2].map((k) => Math.max(...points.map((p) => p.at[k])) + 2.6)
  const volume = high.reduce((v, x, k) => v * (x - low[k]), 1),
    step = Math.max(0.2, Math.cbrt(volume / (coarse ? 45e3 : 11e4)))
  const size = high.map((x, k) => Math.ceil((x - low[k]) / step) + 1),
    [nx, ny, nz] = size,
    field = new Float32Array(nx * ny * nz)
  for (const { at, r } of points) {
    const reach = r * 1.75,
      from = at.map((x, k) => Math.max(0, Math.floor((x - reach - low[k]) / step))),
      to = at.map((x, k) => Math.min(size[k] - 1, Math.ceil((x + reach - low[k]) / step)))
    for (let z = from[2]; z <= to[2]; z++)
      for (let y = from[1]; y <= to[1]; y++)
        for (let x = from[0]; x <= to[0]; x++) {
          const d =
            (low[0] + x * step - at[0]) ** 2 + (low[1] + y * step - at[1]) ** 2 + (low[2] + z * step - at[2]) ** 2
          field[x + nx * (y + ny * z)] += Math.exp(-2.1 * (d / (r * r) - 1))
        }
  }
  const position = [],
    normal = [],
    color = [],
    index = [],
    cache = new Map()
  const value = (x, y, z) => field[x + nx * (y + ny * z)] || 0
  function vertex(x, y, z, axis) {
    const id = (x + nx * (y + ny * z)) * 3 + axis
    if (cache.has(id)) return cache.get(id)
    const a = value(x, y, z),
      b = value(x + (axis === 0), y + (axis === 1), z + (axis === 2)),
      p = [x, y, z].map((c, k) => low[k] + (c + (k === axis ? (1 - a) / (b - a || 1e-9) : 0)) * step)
    const n = [0, 0, 0]
    let potential = 0
    for (const { at, r, q } of points) {
      const d = p.map((c, k) => c - at[k]),
        square = d[0] ** 2 + d[1] ** 2 + d[2] ** 2
      if (square < r * r * 3.1) {
        const w = Math.exp(-2.1 * (square / (r * r) - 1)) / (r * r)
        for (let k = 0; k < 3; k++) n[k] += d[k] * w
      }
      potential += q / Math.sqrt(square)
    }
    const length = Math.hypot(...n) || 1,
      t = clamp(potential / 0.045, -1, 1)
    position.push(...p)
    normal.push(...n.map((c) => c / length))
    color.push(...chargeColors[1].map((c, k) => lerp(c, chargeColors[t < 0 ? 0 : 2][k], Math.abs(t))))
    cache.set(id, position.length / 3 - 1)
    return position.length / 3 - 1
  }
  for (let z = 0; z < nz - 1; z++)
    for (let y = 0; y < ny - 1; y++)
      for (let x = 0; x < nx - 1; x++) {
        let code = 0
        corners.forEach(([a, b, c], i) => {
          if (value(x + a, y + b, z + c) < 1) code |= bits[i]
        })
        const mask = edgeTable[code]
        if (!mask) continue
        const v = edges.map(([a, b, c, axis], i) => (mask & (1 << i) ? vertex(x + a, y + b, z + c, axis) : -1))
        for (let k = code * 16; triTable[k] !== -1; k += 3)
          index.push(v[triTable[k]], v[triTable[k + 2]], v[triTable[k + 1]])
      }
  return { position, normal, color, index }
}

export function cloudGeometry(m, coarse) {
  const data = cloudData(m, coarse),
    geometry = new BufferGeometry()
  for (const name of ["position", "normal", "color"])
    geometry.setAttribute(name, new BufferAttribute(new Float32Array(data[name]), 3))
  geometry.setIndex(data.index)
  return geometry
}
