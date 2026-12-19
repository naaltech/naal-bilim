import * as T from "three"
import { ball, line, merge } from "./shapes"

// İç yüz yukarıda. Dış parçalar pigment epiteline uzanır.
export function tissue(add) {
  for (const zone of ["periphery", "fovea", "disc"]) {
    const cells = new Map()
    function put(id, tone, ...geos) {
      const key = id * 1000 + tone
      if (!cells.has(key)) cells.set(key, [])
      cells.get(key).push(...geos)
    }
    const central = zone === "fovea",
      disk = zone === "disc"
    const opening = (x) => disk && Math.abs(x) < 23
    const offset = (x) => (central ? Math.sign(x || 1) * Math.max(0, 32 - Math.abs(x)) * 0.85 : 0)
    for (const z of [-10, 0, 10]) {
      for (let i = -10; i <= 10; i++) {
        const x = i * 7
        if (opening(x)) continue
        put(28, 54, new T.CylinderGeometry(4.6, 4.4, 8, 6).translate(x, -47, z))
        put(28, 55, ball(x, -43, z, 2.9, 1.1, 2.6))
        const cone = (central && Math.abs(x) < 30) || (i + (z === 0 ? 0 : 1)) % 4 === 0
        const id = cone ? 25 : 24,
          tone = cone ? [50, 51, 52][(i + 12) % 3] : 53
        const shift = offset(x)
        const foot = x + shift
        put(
          id,
          tone,
          new T.CylinderGeometry(cone ? 3.1 : 1.94, cone ? 0.94 : 1.94, 18, 12).translate(x, -33, z),
          ball(x, -21, z, 2.7, 5, 2.7),
          ball(x, -12, z, 2.65, 3.5, 2.65),
          line(
            [
              [x, -22, z],
              [x, -13, z],
              [foot, -4, z],
            ],
            0.93,
          ),
          ball(foot, -4, z, 2.55, 1.45, 2.25),
        )
        put(id, 56, ball(x, -12, z + 1.45, 1.76, 2, 1.26))
        for (let j = 0; j < 8; j++) {
          const r = cone ? 1.16 + j * 0.265 : 2
          put(id, 57, new T.CylinderGeometry(r, r, 0.42, 10).translate(x, -40 + j * 2, z))
        }
        if (i % 2 !== 0) continue
        const b = foot + 1.6
        put(
          26,
          58,
          ball(b, 9, z, 3.9, 5, 3.4),
          line(
            [
              [b, 19, z],
              [b, 10, z],
              [foot, 0, z],
            ],
            1.1,
          ),
        )
        put(26, 56, ball(b, 9, z + 2.2, 2.45))
        for (const k of [-1, 0, 1]) {
          put(
            26,
            58,
            line(
              [
                [foot, 2, z],
                [foot + k * 3, 0, z],
                [foot + k * 5, -2.8, z],
              ],
              0.63,
            ),
            line(
              [
                [b, 17, z],
                [b + k * 3, 20, z],
                [b + k * 4, 21, z],
              ],
              0.72,
            ),
          )
        }
        if (i % 4 !== 0) continue
        put(27, 59, ball(b, 33, z, 6.7, 6, 5.6))
        put(27, 56, ball(b, 33, z + 3, 4, 3.8, 3))
        for (let k = -2; k <= 2; k++) {
          put(
            27,
            59,
            line(
              [
                [b, 30, z],
                [b + k * 2, 26, z],
                [b + k * 6, 23, z],
                [b + k * 7, 21, z],
              ],
              0.87,
            ),
          )
        }
        const y = 41 + (i + 8) * 0.45
        const path = disk
          ? [
              [b, 37, z],
              [b, y, z],
              [b * 0.56, y + 2, z],
              [b * 0.22, 30, z],
              [b * 0.15, -56, z],
            ]
          : [
              [b, 37, z],
              [b + 3, y, z],
              [b + 13, y + 1, z],
              [78, y + 1, z],
            ]
        put(disk ? 13 : 27, 60, line(path, 1.13, 32))
      }
    }
    if (disk) {
      for (const d of [-1, 1]) {
        put(
          13,
          d === 1 ? 18 : 19,
          line(
            [
              [d * 3, -56, 14],
              [d * 3, 14, 14],
              [d * 13, 42, 14],
              [d * 64, 52, 15],
            ],
            2.1,
            32,
          ),
        )
      }
    }
    if (central) {
      for (let i = -6; i <= 6; i++)
        put(23, 61, new T.CylinderGeometry(1.32, 0.65, 18, 9).translate(3.5 + i * 3.5, -33, 14))
    }
    for (const [key, list] of cells) add(Math.floor(key / 1000), merge(list), zone, key % 1000)
  }
  // Dış parçanın zarı içinde üst üste dizilen diskler.
  const disks = []
  for (let i = 0; i < 32; i++)
    disks.push(new T.CylinderGeometry(15, 15, 1.1, 48).translate(0, -44 + 1.78 * i, 0))
  add(44, merge(disks), "rod", 53)
  add(
    24,
    new T.CylinderGeometry(16, 16, 60, 48, 1, true, 0, Math.PI * 1.46).rotateY(0.9).translate(0, -16, 0),
    "rod",
    52,
  )
  add(
    24,
    merge([
      ball(0, 32, 0, 19, 23, 19),
      line(
        [
          [0, 11, 0],
          [0, 21, 0],
        ],
        5,
      ),
    ]),
    "rod",
    53,
  )
  const pigments = []
  for (let i = 0; i < 85; i++)
    pigments.push(ball(10 * Math.sin(21 * i), -43 + 1.78 * (i % 32), 9 * Math.cos(i * 4), 1.45))
  add(44, merge(pigments), "rod", 61)
}
