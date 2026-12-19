import { v, cos, sin, tau, noise, ease, blend } from "./shapes"

export function myelin(tissue) {
  const point = (x, r, a) => v(x, r * cos(a), r * sin(a))
  const ax = tissue(5),
    node = tissue(7)
  ax.surface(
    0xf5b161,
    70,
    92,
    (t, a) => point(blend(-86, 86, t), 14 + 0.17 * sin(6 * a + t * 16), a),
    156,
    90,
  )
  for (const sign of [-1, 1]) ax.surface(0xffd491, 12, 80, (t, a) => point(sign * 86, t * 14, a), 12, 80)
  node.surface(0xe38048, 14, 80, (t, a) => point(-8 + 16 * t, 14.43 + 0.1 * sin(14 * a), a), 14, 89)
  const fibers = tissue(13)
  for (let i = 0; i < 22; i++) {
    const angle = (tau * i) / 22
    const pts = Array.from({ length: 14 }, (_, j) =>
      point(-86.1 + (j * 172.2) / 13, i % 2 ? 9 : 5, angle + 0.15 * sin(j)),
    )
    fibers.thread(0xbb5431, pts, 0.72, 28, 8)
    fibers.oval(0xc66c30, pts.at(-1), 0.34, 0.73, 0.73)
    fibers.oval(0xc66c30, pts[0], 0.34, 0.73, 0.73)
  }
  const sheath = tissue(6),
    cell = tissue(14)
  for (const side of [-1, 1]) {
    // Uçta aksonu sıkıca kavrayan katmanlar, kesitte dışarı doğru açılır.
    for (let j = 0; j <= 10; j++) {
      const r = 14.6 + 1.49 * j
      const fold = j === 10 ? cell : sheath
      const color = j === 10 ? 0x5c94b8 : j % 2 ? 0x82c6e3 : 0xafd9e8
      const angle = (a) => (side === 1 ? 1.79 + a * 0.68 : a)
      const edge = (t, a, dr = 0) => {
        const x = side * (5 + 1.17 * j + t * (61 - 1.2 * j))
        const y = r + dr + 0.27 * sin(6 * a + t * 5) + 0.14 * sin(a * 14)
        return point(x, y, angle(a))
      }
      fold.surface(color, 42, 88, (t, a) => edge(t, a), 55, 130, side < 0)
      if (side > 0) {
        fold.surface(0x75a4bc, 38, 84, (t, a) => edge(t, a, -1.36), 51, 125, false)
        for (const a of [0, tau])
          fold.surface(color, 34, 3, (t, k) => edge(t, a, (-1.4 * k) / tau), 50, 1, false)
      }
      for (const t of [0, 1]) {
        fold.surface(color, 4, 90, (k, a) => edge(t, a, -1.49 * k), 2, 118, side < 0)
        fold.thread(
          0x336383,
          Array.from({ length: 81 }, (_, i) => edge(t, (i * tau) / 80, -0.05)),
          0.29,
          118,
          6,
        )
      }
    }
  }
  cell.oval(0x7bb1cd, v(-39, 20.3, 18.92), 19.2, 6.98, 4.85, 0.074, 40, 0.04)
  tissue(15).oval(0x665084, v(-39, 20.8, 21.57), 13.1, 4.74, 3.8, 0.074, 40, 0.12)
  for (let j = 0; j < 22; j++) {
    const a = (tau * j) / 22
    tissue(19).thread(
      0x278b95,
      [point(0, 14.14, a), point(0, 17, a)],
      (t) => 1.12 + 0.37 * cos(t * tau),
      8,
      11,
    )
  }
}

export const membraneY = (x, z) => 1.88 * sin(x * 0.069) + 0.004 * z * z
export const channelCenter = (sign) => v(sign * 26, membraneY(sign * 26, 0), 0)
export function membrane(tissue) {
  const lipid = tissue(16),
    rand = noise(6234)
  for (let i = -17; i <= 17; i++)
    for (let j = -5; j <= 5; j++) {
      const x = i * 4,
        z = j * 4,
        y = membraneY(x, z)
      if (Math.hypot(Math.abs(x) - 26, z) < 9.7 || (Math.abs(Math.abs(x) - 26) <= 6 && z > 0)) continue
      for (const sign of [-1, 1]) {
        const at = v(x, y + sign * (6.15 + rand() * 0.44), z)
        lipid.oval(sign > 0 ? 0xf6bb78 : 0xe69b6f, at, 1.93, 1.84, 1.88, 0, 10, 0.09)
        for (const d of [-1, 1]) {
          lipid.thread(
            0xe7a65b,
            [
              at,
              v(x + d * 0.83, y + sign * 3.45, z),
              v(x + d * 0.56, y + sign * 2.46, z + 0.65),
              v(x + d * 0.87, y, z + 0.36),
            ],
            0.48,
            6,
            5,
          )
        }
      }
    }
  for (const sign of [-1, 1]) {
    const na = sign < 0
    const color = na ? 0x198db1 : 0x8a549d
    const center = channelCenter(sign)
    for (let j = 0; j < 6; j++) {
      if (j === 1 || j === 2) continue
      const a = (j * tau) / 6,
        shift = v(cos(a), 0, sin(a))
      const jaw = tissue(na ? 19 : 20, (mesh, { activity }) => {
        mesh.position.copy(shift).multiplyScalar(2.93 * Math.max(0, -activity * sign))
      })
      const at = (r, y) =>
        center
          .clone()
          .addScaledVector(shift, r)
          .add(v(0, y, 0))
      const path = [at(7, -12), at(5.5, -7), at(3.61, 0), at(6.4, 8), at(6.68, 12.1)]
      jaw.thread(color, path, (t, a) => 3.18 + 0.21 * sin(a * 3 + t * 8), 24, 20)
      for (const p of [path[0], path.at(-1)]) jaw.oval(color, p, 3.3, 3.44, 3.2, 0, 24, 0.16)
    }
    const ionColor = na ? 0x29b8e2 : 0xc55fbb
    const bath = tissue(na ? 17 : 18)
    for (let j = 0; j < 23; j++) {
      const side = j < 19 ? -sign : sign
      const x = (rand() - 0.5) * 125
      const z = rand() * 41 - 20
      const y = side * (18 + rand() * 20)
      if (Math.hypot(Math.abs(x) - 26, z) < 14) continue
      bath.oval(ionColor, v(x, y, z), 1.91, 1.91, 1.91, 0, 17)
    }
    for (let j = 0; j < 5; j++) {
      const stream = tissue(na ? 17 : 18, (mesh, { flux }) => {
        const t = ease(flux[na ? 0 : 1], j * 0.12, 0.5 + j * 0.12)
        mesh.position
          .copy(center)
          .add(
            v(
              (1 - sin(Math.PI * t)) * sin(j * 4) * 12,
              sign * (-22 - j * 2 + t * (44 + j * 4)),
              cos(j * 7) * 1.2,
            ),
          )
      })
      stream.oval(ionColor, v(), 1.84, 1.84, 1.84, 0, 25)
    }
  }
}
