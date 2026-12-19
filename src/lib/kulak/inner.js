import { list, path, tau, grid, ball, sweep, taper, tube, curve } from "./geometry"
const { cos, sin, PI } = Math

export function ossicles(add) {
  const drum = (r, a) => [
    -6 - 4.6 * r * cos(a) + 4.1 * (1 - r),
    -4 + 13.4 * r * cos(a),
    0.5 + 11 * r * sin(a),
  ]
  add(
    3,
    0x9bbec3,
    grid(38, 112, (t, u) => drum(t, u * tau)),
  )
  add(
    3,
    0xe2ad82,
    tube(
      path(80, (t) => drum(1, t * tau)),
      1.12,
      95,
      14,
    ),
  )
  add(
    3,
    0xe6d3b1,
    list(48, (i) =>
      tube(
        path(9, (t) => drum(0.1 + 0.88 * t, (i * tau) / 48 + 0.06 * t)),
        0.078,
        10,
        5,
      ),
    ),
    { decorative: true },
  )
  add(
    3,
    0xb96a56,
    list(11, (i) =>
      sweep(
        path(10, (t) => drum(1 - t * (0.37 + 0.27 * sin(i)), (i * tau) / 11 + 0.09 * sin(i + t * 6))),
        (t) => 0.14 * (1 - t),
        15,
        6,
      ),
    ),
    { decorative: true },
  )
  add(4, 0xf9da9d, [
    sweep(
      [
        [-2, -5, 1],
        [-3, -1, 1],
        [-6, 6, 2],
        [-5, 10, 2],
        [-2, 13, 2],
        [0, 18, 1],
        [1, 21, 1],
      ],
      (t) => taper(1, 0.2)(t) * (1.5 + 1.4 * t + 0.46 * sin(4 * PI * t)),
      66,
      24,
    ),
    ball(0, 17, 1, 5, 6, 4.9, -0.33, 48),
    sweep(
      [
        [-7, 6, 2],
        [-6, 8, 3],
        [-3, 9, 6],
        [-1, 10, 8],
      ],
      taper(1.6),
      26,
      12,
    ),
    ball(-2, -4, 1, 1.25, 2, 1.18, 0.2),
  ])
  add(5, 0xf1ba79, [
    ball(8, 17, 1, 5.3, 5, 4.7, 0.4, 44),
    sweep(
      [
        [5, 16, 1],
        [9, 17, -1],
        [13, 18, -3],
        [18, 16, -6],
      ],
      (t) => taper(3.7, 0.26)(t) * (1 - 0.61 * t),
      48,
      24,
    ),
    sweep(
      [
        [7, 18, 1],
        [10, 15, 3],
        [11, 10, 4],
        [11, 4, 4],
        [14, 3, 4],
      ],
      (t) => taper(4, 0.24)(t) * (1 - 0.89 * t),
      54,
      24,
    ),
    ball(13.7, 3, 4, 1.45, 1.5, 1.3),
  ])
  add(6, 0xf4daac, [
    ball(15.8, 3, 4, 1.6, 1.9, 1.8),
    ...[-1, 1].map((d) =>
      sweep(
        [
          [15.5, 3, 4],
          [17, 3 + d * 1.2, 4],
          [19.5, 3 + d * 2.9, 4 + d],
          [23.9, 3 + d * 3.2, 4 + d],
        ],
        (t) => 0.66 + 0.48 * cos(PI * t) ** 4,
        40,
        14,
      ),
    ),
    ball(24, 3, 4, 0.95, 4.7, 2.4, -0.07),
  ])
  add(
    37,
    0xde856a,
    [
      sweep(
        [
          [30, 10, -1],
          [30, 4, -1],
          [31, -4, -1],
          [33, -9, 0],
          [34, -14, 0],
        ],
        (t) => taper(4.7, 0.4)(t) * (1 + 0.17 * sin(t * tau * 1.5)),
        75,
        32,
        0.81,
      ),
      ...[
        [25, 3, 5.6],
        [28, -8, 4.5],
      ].map(([x, y, r]) =>
        grid(76, 18, (a, t) => [
          x + 1.4 + 3.4 * t,
          y + r * (1 + 0.23 * t) * cos(a * tau),
          4 + r * 0.64 * (1 + 0.44 * t) * sin(a * tau),
        ]),
      ),
    ],
    { seat: true },
  )
  for (const [id, x, y, r] of [
    [7, 25, 3, 5.2],
    [8, 28, -8, 4],
  ]) {
    add(id, id === 7 ? 0x64959c : 0x843b59, [
      ball(x, y, 4, 0.95, r, r * 0.63),
      tube(
        path(46, (t) => [x, y + r * cos(t * tau), 4 + r * 0.63 * sin(t * tau)]),
        0.57,
        54,
        10,
      ),
    ])
  }
}

export const turns = 2.55
export function spiral(t) {
  const r = 28 - 27.9 * t,
    a = PI - 0.12 + turns * t * tau
  return [61 + r * cos(a), -10 + r * sin(a), -2 + 26 * t]
}
export const hearing = [
  [61, -11, -8],
  [74, 0, -14],
  [86, 6, -12],
  [104, 8, -5],
  [117, 10, -1],
]
function bundle(add, id, knots, w) {
  const c = curve(knots)
  add(
    id,
    0xe8a235,
    sweep(knots, (t) => w * (1 + 0.14 * sin(4.5 * t)), 55, 30),
  )
  const cords = list(22, (i) => {
    const a = (i * tau) / 22
    return tube(
      path(20, (t) => {
        const p = c.getPointAt(t)
        const angle = a + 0.39 * sin(t * 5) + 0.23 * t,
          r = w * (1 + 0.14 * sin(t * 4.5))
        return [p.x, p.y + r * cos(angle), p.z + r * sin(angle)]
      }),
      w * 0.133,
      28,
      7,
    )
  })
  add(id, 0xf3bc50, cords)
}
function cochlea(add) {
  const shell = sweep(
    path(224, spiral),
    (t) => (9.2 - 3.8 * t) * Math.min(1, Math.sqrt((1 - t) * 65)),
    355,
    46,
    1.03,
  )
  add(9, 0xf08e6e, shell)
  const core = ball(61, -10, 1, 21, 21, 11, 0, 56)
  const tip = ball(61, -10, 21, 6.5, 6.5, 5, 0, 48)
  for (const [g, t] of [
    [core, -1],
    [tip, 0.995],
  ]) {
    const uv = g.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setX(i, t)
    add(9, 0xc9654c, g)
  }
  add(37, 0xd77868, [ball(33, 1, -0.4, 9.1, 12, 8, -0.19, 44), ball(29, 3, 1, 5.6, 6.5, 5.1)])
  // Lifleri sarmalın gerçek yüzeyindeki boyuna eğrilerden türet.
  const p = shell.attributes.position
  for (const j of [1, 2]) {
    const strands = list(12, (k) =>
      tube(
        path(176, (t) => {
          const i = Math.round(t * 355) * 47 + ((k * 4 + j) % 46)
          return [p.getX(i), p.getY(i), p.getZ(i)]
        }),
        j === 1 ? 0.12 : 0.071,
        224,
        5,
      ),
    )
    add(9, j === 1 ? 0xf7b188 : 0xc46755, strands, { decorative: true })
  }
  bundle(add, 10, hearing, 4.7)
  add(
    10,
    0xffc257,
    list(24, (i) => {
      const a = (tau * i) / 24,
        r = 24 - (i % 6)
      return sweep(
        [
          [61 + r * cos(a), -10 + r * sin(a), -1],
          [61 + 13 * cos(a), -10 + 13 * sin(a), -7],
          [61, -10, -7],
          [70, -4, -11],
        ],
        taper(1.1, 0.2),
        25,
        7,
      )
    }),
  )
}
export const loops = [
  [
    [40, 11, 0],
    [49, 23, 4],
    [49, 43, 7],
    [40, 53, 4],
    [29, 49, -1],
    [25, 36, -4],
    [28, 25, -6],
    [33, 18, -6],
    [35, 10, -4],
  ],
  [
    [31, 9, -4],
    [22, 12, -9],
    [13, 23, -17],
    [13, 33, -19],
    [19, 39, -16],
    [27, 35, -10],
    [33, 18, -6],
    [35, 10, -4],
  ],
  [
    [38, 11, 1],
    [33, 18, 11],
    [22, 22, 18],
    [14, 22, 13],
    [13, 19, 3],
    [20, 15, -7],
    [31, 11, -5],
  ],
]
export function labyrinth(add) {
  cochlea(add)
  for (const [i, p] of loops.entries()) {
    add(
      11,
      [0xe69477, 0xda735f, 0xf4a176][i],
      sweep(p, (t) => 2.74 + 0.58 * cos(t * tau) + 0.2 * sin(t * 11), 97, 22),
    )
    add(
      16,
      0xb65562,
      sweep(p.slice(0, 3), (t) => taper(4.4, 0.4)(t) * (1 - 0.17 * t), 34, 22),
    )
  }
  add(12, 0xdc806c, ball(35, 10, 0, 11, 8, 8, 0.19, 48))
  add(13, 0xcb5b65, ball(34, 0, 1, 8.7, 7, 7, -0.23, 42))
  bundle(
    add,
    14,
    [
      [34, 10, -4],
      [57, 17, -9],
      [78, 19, -10],
      [102, 17, -5],
      [117, 17, -1],
    ],
    3.4,
  )
  add(
    14,
    0xffbb4d,
    list(15, (i) => {
      const p = i % 5 < 3 ? loops[i % 5][1] : [34, (i % 5) * 9 - 28, -3]
      return tube(
        [p, [35 + (i % 4), 8 + (i % 5), -4], [47, 13 + (i % 4), -6 + i * 0.1], [64, 18, -8]],
        0.49,
        30,
        7,
      )
    }),
  )
}
