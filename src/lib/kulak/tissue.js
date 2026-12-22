import * as T from "three"
import { list, path, ball, sweep, taper, tube, slab, curve, tau } from "./geometry"
import { fluids } from "./channels"

const { sin, cos, PI } = Math
function smooth(points) {
  return curve(
    points.map(([x, y]) => [x, y, 0]),
    true,
  )
    .getSpacedPoints(110)
    .slice(0, -1)
    .map(({ x, y }) => [x, y])
}

// Bir koklea turunun enine kesiti. Ortadaki üçgen boşluğun eğik tavanı
// Reissner zarı, düz tabanı ise baziler zardır.
export function section(make) {
  const add = (id, c, g) => make(id, c, g, { section: true })
  const upper = path(70, (t) => [-65 * cos(PI * t), -5 + 57 * sin(t * PI)])
  const edge = 51
  const [rx, ry] = upper[edge]
  const lower = path(70, (t) => [-65 * cos(PI * t), -9 - 42 * sin(t * PI)])
  add(21, fluids[21], slab([...upper.slice(0, edge + 1), [-27, -5]], 32, 0, 0.35))
  add(23, fluids[23], slab([...lower, [64, -7], [-65, -7]], 32, 0, 0.6))
  add(22, fluids[22], slab([[-27, -5], ...upper.slice(edge)], 32, 0, 0.35))
  add(
    31,
    0xf7e1b5,
    slab(
      [
        [-28, -5],
        [rx, ry + 0.5],
        [rx + 1, ry - 0.5],
        [-26, -5],
      ],
      32,
      1,
      0.4,
    ),
  )
  add(
    24,
    0xe48178,
    slab(
      [
        [-28, -7],
        [64, -7],
        [64, -5],
        [-28, -5],
      ],
      32,
      1,
      0.5,
    ),
  )
  add(
    30,
    0xe0a854,
    slab(
      [
        [-13, -5],
        [-11, 1],
        [-6, 3],
        [7, 3],
        [13, -5],
      ],
      31,
      1,
      0.4,
    ),
  )
  add(
    30,
    0x479d89,
    [-8, 1, 4.4, 7.8].map((x) => ball(x, -1, 1.6, 1.54, 3.6, 1.2, -0.19, 16)),
  )
  add(
    30,
    0x8c5229,
    [-8, 1, 4.4, 7.8].map((x) =>
      tube(
        [
          [x, 2, 1.8],
          [x, 3.7, 2.1],
        ],
        0.26,
        3,
        5,
      ),
    ),
  )
  add(
    25,
    0x497ca2,
    slab(
      [
        [-16, 0],
        [-10, 6],
        [8, 6],
        [11, 4],
        [-9, 3],
      ],
      31,
      2,
      0.5,
    ),
  )
  add(
    28,
    0xf8b348,
    list(9, (i) =>
      tube(
        [
          [-80, -41 + i, -8],
          [-66, -11 + i * 0.86, 1],
          [-49, -5 + i * 0.43, 2],
          [-10 + i * 1.9, -4, 2],
        ],
        0.68,
        35,
        8,
      ),
    ),
  )
  ;[upper, lower].forEach((p, i) =>
    add(
      i ? 23 : 21,
      0xefa978,
      tube(
        p.map(([x, y]) => [x, y, 0]),
        2.4,
        82,
        12,
      ),
    ),
  )
  for (const id of [21, 22, 23]) {
    const lines = []
    for (let i = 0; i < 6; i++) {
      const x = id === 22 ? 1 + i * 6 : -54 + i * 8,
        y = id === 22 ? 7 + (i % 2) * 4 : id === 23 ? -16 - i * 3 : 12 + (i % 3) * 5
      lines.push(
        sweep(
          [
            [x, y, 0.4],
            [x + 4, y + 0.45, 0.4],
            [x + 8, y, 0.4],
          ],
          taper(0.34),
          10,
          5,
        ),
      )
    }
    add(id, 0xe3fdf5, lines)
  }
}
export function corti(make) {
  const add = (id, c, g, properties) => make(id, c, g, { corti: true, ...properties })
  add(
    24,
    0xda8080,
    slab(
      [
        [-68, -25],
        [68, -25],
        [68, -22],
        [-68, -22],
      ],
      46,
      6,
      0.8,
    ),
  )
  add(
    24,
    0xf4aea0,
    list(26, (i) =>
      tube(
        [
          [-68, -21.6, 6 - i * 1.81],
          [0, -21.6, 6 - i * 1.81],
          [68, -21.6, 6 - i * 1.81],
        ],
        0.4,
        14,
        6,
      ),
    ),
  )
  const bases = [],
    nuclei = [],
    pillars = [],
    hair = [],
    afferents = []
  const rows = [-28, 10, 22, 34]
  for (let j = 0; j < 6; j++) {
    const z = 1 - j * 7.2
    bases.push(
      sweep(
        [
          [-38, 6, z],
          [-28, 11, z],
          [-10, 11, z],
          [12, 11, z],
          [35, 11, z],
          [43, 8, z],
        ],
        (t) => 1.15 + 1.4 * cos(t * PI) ** 2,
        48,
        12,
        1.3,
      ),
    )
    for (const x of [-36, 4, 16, 28, 40]) {
      bases.push(
        sweep(
          [
            [x + 3, -22, z],
            [x + 4, -8, z],
            [x, 5, z],
            [x, 11, z],
          ],
          (t) => 3.9 - 2.5 * t,
          20,
          10,
        ),
      )
    }
    // Destek hücrelerinin arasındaki üçgen açıklık Korti tüneli.
    for (const x of [-25, 4]) {
      pillars.push(
        sweep(
          [
            [x, -22, z],
            [-12 + (x + 11) * 0.7, -9, z],
            [-10 + (x + 11) * 0.22, 7, z],
            [-10, 12, z],
          ],
          (t) => 2.5 + 0.96 * cos(t * tau),
          30,
          12,
        ),
      )
    }
    for (const x of [-60, -52, -44, -36, 43, 51, 59, 65]) {
      const h = x < -36 ? 27 + (x + 60) * 0.21 : 34 - Math.max(0, x - 43) * 0.7
      bases.push(ball(x, -22 + h / 2, z, 4.7, h * 0.54, 4, 0, 16))
      nuclei.push(ball(x, -16, z + 3.1, 2.3, 3, 1.5, 0.1, 12))
    }
    for (const [i, x] of rows.entries()) {
      const inner = !i
      const foot = x + (inner ? -1 : 5),
        height = inner ? -6 : -12
      const knots = [
        [foot, height, z],
        [foot, -2, z],
        [x, 7, z],
        [x, 13, z],
      ]
      const cell = sweep(
        knots,
        (t) =>
          inner
            ? 5.6 * taper(1, 0.22)(Math.min(0.92, t)) * (1.2 - 0.53 * t)
            : 3.6 * taper(1, 0.1)(Math.min(0.92, t)),
        29,
        16,
        0.91,
      )
      add(inner ? 26 : 27, inner ? 0xed9462 : 0xeebc52, [cell, ball(x, 12.6, z, 3.5, 1.1, 3.6, 0, 16)])
      add(inner ? 26 : 27, inner ? 0x9c4f63 : 0xae6453, ball(foot, height + 5, z + 3, 2.3, 3, 1.1, -0.13, 16))
      bases.push(
        sweep(
          [
            [foot, -24, z],
            [foot, -14, z],
            [foot, height + 5, z],
          ],
          (t) => 4.1 - 0.8 * t,
          14,
          10,
        ),
      )
      nuclei.push(ball(foot, -17, z + 3, 2.2, 2.7, 1.3, 0.25, 12))
      // Demet üç sıradır ve boyları basamak gibi dışa (+x, modiolustan uzağa) doğru artar.
      // Sıralar sarmal boyunca (z) uzanır; dış tüylü hücrelerde V'nin ucu dışa bakar.
      // İç tüylü hücrenin demeti tektoryal zara gömülmez; uçları zarın altında kalır.
      const top = inner ? 4.2 : 7.4
      for (let row = 0; row < 3; row++) {
        for (let k = -3; k <= 3; k++) {
          const dz = z - 0.3 + k * 0.82
          const dx = (row - 1) * 0.72 - (inner ? 0.06 * k * k : 0.42 * Math.abs(k))
          const h = top * [0.48, 0.7, 1][row]
          // İç tüylü hücrenin stereosilyaları dış tüylülerinkinden yaklaşık 1,5 kat kalındır.
          const r = inner ? 0.36 : 0.24
          hair.push(
            sweep(
              [
                [x + dx, 13, dz],
                [x + dx, 13 + 0.4 * h, dz],
                [x + dx + 0.4, 13 + h, dz],
              ],
              (t) => r - 0.09 * t,
              6,
              6,
            ),
          )
        }
      }
      const nerveZ = z + 4.3
      afferents.push(
        tube(
          [
            [-81, -36 + i * 1.6, nerveZ - 4],
            [-63, -22 + i * 0.9, nerveZ],
            [-34, -20 + i * 0.5, nerveZ],
            [foot - 2, height - 4, nerveZ],
            [foot, height + 1, nerveZ - 1],
          ],
          inner ? 1.03 : 0.51,
          36,
          7,
        ),
      )
      afferents.push(ball(foot, height + 0.7, nerveZ - 1, 1.8, 1.8, 1.55, 0, 10))
    }
  }
  add(30, 0x77b79d, bases)
  add(30, 0x416d84, nuclei)
  add(30, 0x9cd5b7, pillars)
  add(29, 0x994021, hair)
  add(28, 0xea822c, afferents)
  add(
    25,
    0x75bdcc,
    slab(
      smooth([
        [-62, 1],
        [-64, 17],
        [-58, 23],
        [-36, 26],
        [-2, 27],
        [26, 26],
        [41, 23],
        [43, 19],
        [16, 20],
        [-22, 20],
        [-45, 18],
        [-55, 12],
      ]),
      45,
      6,
      0.74,
    ),
  )
  add(
    25,
    0xb9e3de,
    list(23, (i) =>
      tube(
        [
          [-63, 15, 6 - 2 * i],
          [-48, 24.7, 6 - 2 * i],
          [-3, 27.9, 6 - 2 * i],
          [22, 27.1, 6 - 2 * i],
          [41, 23, 6 - 2 * i],
        ],
        0.34,
        37,
        6,
      ),
    ),
  )
  add(
    25,
    0x387b98,
    list(6, (i) =>
      sweep(
        [
          [-62, 7 + i * 2, 7],
          [-46, 18 + i, 7],
          [-10, 20 + i, 7],
          [36, 20 + i * 0.49, 7],
        ],
        taper(0.24),
        30,
        5,
      ),
    ),
  )
}

// Kılların üst ucu kupulayla veya otolit zarıyla yer değiştirir.
export function equilibrium(make) {
  const add = (id, c, g, field) => make(id, c, g, { equilibrium: true, ...field })
  const cells = [],
    nuclei = [],
    nerves = [],
    bristles = [],
    support = []
  for (let i = -4; i <= 4; i++) {
    const x = i * 6,
      y = 4 * cos(i * 0.33)
    for (let j = 0; j < 3; j++) {
      const z = -6 * j
      cells.push(
        sweep(
          [
            [x, y - 17, z],
            [x, y - 10, z],
            [x, y - 4, z],
            [x, y, z],
          ],
          (t) => 2.95 * taper(1, 0.24)(Math.min(0.8, t)),
          22,
          14,
        ),
      )
      nuclei.push(ball(x, y - 10, z + 2.2, 1.73, 2.8, 1.21, 0, 14))
      nerves.push(
        tube(
          [
            [x, y - 13, z + 2],
            [x + 2, y - 22, z + 2],
            [x * 0.7, -32, z - 2],
            [x * 0.67 - 16, -39, z - 4],
          ],
          0.88,
          25,
          8,
        ),
      )
      nerves.push(ball(x, y - 13, z + 2, 1.7, 1.87, 1.5, 0, 12))
      support.push(ball(x + 3, y - 11, z, 1.7, 11, 3, 0, 16))
      for (let k = 0; k < 6; k++)
        bristles.push(
          tube(
            [
              [x + (k - 2.5) * 0.78, y - 0.3, z],
              [x + (k - 2.5) * 0.78, y + 5 + k * 0.7, z],
            ],
            0.32,
            4,
            6,
          ),
        )
    }
  }
  add(34, 0x40a7b2, cells)
  add(34, 0x294364, nuclei)
  add(34, 0x943f29, bristles, { flex: true })
  add(34, 0xf2a189, support)
  add(
    34,
    0xffc094,
    slab(
      smooth([
        [-32, -28],
        [-32, -12],
        [0, -8],
        [32, -12],
        [32, -28],
        [20, -33],
        [-13, -33],
      ]),
      20,
      0,
      1,
    ),
  )
  add(35, 0xe99427, nerves)
  const cap = [[-29, 3], ...path(24, (t) => [-27 + 54 * t, 4 + 5 * sin(PI * t)]), [29, 3]]
  const dome = [...cap, [26, 17], [21, 29], [12, 38], [0, 42], [-13, 39], [-21, 33], [-26, 19]]
  add(32, 0x74c9cf, slab(smooth(dome), 22, 1, 0.81), { flex: true })
  add(
    32,
    0xbaf5ef,
    list(17, (i) =>
      sweep(
        [
          [-23 + 2.8 * i, 9, 2],
          [-19 + 2.4 * i, 22, 2],
          [-9 + i * 1.1, 39, 2],
        ],
        taper(0.31),
        26,
        6,
      ),
    ),
    { flex: true },
  )
  add(33, 0xddbc82, slab(smooth([...cap, [28, 15], [0, 21], [-28, 15]]), 21, 1, 0.93), { flex: true })
  const stones = []
  for (let i = -6; i <= 6; i++) {
    for (let j = 0; j < 5; j++) {
      const a = new T.DodecahedronGeometry(2.23)
        .scale(1, 0.77, 0.98)
        .rotateY(j + i)
        .rotateZ(i)
      a.setIndex(list(a.attributes.position.count, (k) => k))
      stones.push(a.translate(i * 4.32, 22 - Math.abs(i) * 0.95 + 0.51 * sin(i * j), -j * 4))
    }
  }
  add(33, 0xf4e9d5, stones, { flex: true })
}
