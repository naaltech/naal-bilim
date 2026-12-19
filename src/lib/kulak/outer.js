import { list, path, tau, grid, ball, sweep, taper, tube, curve, slab } from "./geometry"
const { cos, sin, PI } = Math

// Dış kulak yolu ve Östaki borusunu ön yarısından aç. Duvarın iki kenarı
// yumuşak dokuya, kıvrılan iç yüzü de hava boşluğuna bakar.
export const canal = (t) => [
  -80 + 74 * t,
  -6 + 5 * sin(PI * (t - 0.2)) + 1.5 * sin(2 * PI * t),
  4 - 6 * sin(t * PI * 0.8),
]
function duct(add, id, line, radius, slope) {
  const surface = (t, a, h) => {
    const [x, y, z] = line(t)
    const r = radius(t) + h
    return [x - slope(t) * cos(a) * r, y + cos(a) * r, z - sin(a) * r]
  }
  add(
    id,
    0xdf8877,
    grid(92, 32, (t, u) => surface(t, PI * u, 0)),
  )
  add(
    id,
    0xf4ad8c,
    grid(92, 32, (t, u) => surface(t, PI * u, 3.4)),
  )
  add(
    id,
    0xffcbab,
    [0, PI].flatMap((a) => [
      grid(92, 3, (t, u) => surface(t, a, 3.4 * u)),
      ...[0.6, 2.7].map((r) =>
        tube(
          path(42, (t) => surface(t, a, r)),
          0.24,
          56,
          7,
        ),
      ),
    ]),
  )
  add(
    id,
    0xd78b7c,
    [0, 1].map((t) => grid(36, 3, (u, s) => surface(t, PI * u, 3.4 * s))),
  )
  add(
    id,
    0xf3b19a,
    list(13, (j) =>
      tube(
        path(18, (t) => surface(t, PI * (0.07 + 0.071 * j) + 0.014 * sin(16 * t + j), 0.04)),
        0.08,
        26,
        5,
      ),
    ),
    { decorative: true },
  )
  if (id !== 2) return
  // Kıl kökleri dış üçte birde yoğunlaşır.
  add(
    id,
    0x74412c,
    list(65, (i) => {
      const t = 0.01 + (0.33 * ((i * 17) % 65)) / 65,
        a = PI * (0.06 + (0.88 * ((i * 13) % 29)) / 29)
      const [x, y, z] = surface(t, a, 0.2),
        r = 1.8 + sin(i * 0.71)
      return sweep(
        [
          [x, y, z],
          [x - 1, y - r * 0.74 * cos(a), z + r * 0.75 * sin(a)],
          [x - 3.7, y - r * cos(a), z + r * sin(a)],
        ],
        (t) => 0.164 * (1 - t),
        7,
        5,
      )
    }),
    { decorative: true },
  )
}
function pinna(add) {
  const edge = curve(
    [
      [-68, -5, 3],
      [-63, 19, 4],
      [-62, 46, 8],
      [-73, 64, 13],
      [-94, 68, 16],
      [-115, 58, 18],
      [-126, 38, 17],
      [-127, 12, 14],
      [-120, -17, 11],
      [-112, -38, 8],
      [-107, -55, 9],
      [-96, -63, 11],
      [-85, -60, 10],
      [-78, -48, 6],
      [-75, -30, 3],
    ],
    true,
  )
  const edgePath = edge.getSpacedPoints(176)
  const surface = (t, u, back) => {
    const p = edgePath[Math.round(176 * u)]
    const a = tau * u
    const x = -80 + 10 * cos(a),
      y = -9 + 15 * sin(a),
      z = 4 - 4 * cos(a)
    const wav = 1.5 * sin(3 * a + 2 * t) + 2 * cos(5 * a - 2 * t) + sin(6 * a + t)
    const bump = 10 * Math.exp(-((t - 0.73) ** 2) / 0.038) * Math.max(0, -cos(a))
    return [
      x + t * (p.x - x),
      y + t * (p.y - y),
      z * (1 - t) + p.z * t + sin(PI * t) * (wav - 7) + bump - (back ? 8 + 2 * sin(PI * t) : 0),
    ]
  }
  add(1, 0xf1aa89, [
    ...[false, true].map((back) => grid(60, 176, (t, u) => surface(t, u, back))),
    ...[0, 1].map((t) =>
      grid(8, 176, (s, u) => {
        const [x, y, z] = surface(t, u, false)
        return [x + 2 * sin(PI * s) * cos(tau * u), y + 2 * sin(PI * s) * sin(tau * u), z - 8 * s]
      }),
    ),
    ball(-94, -46, 6, 16, 18, 10, 0.16, 48),
    ball(-83, -6, -6, 19, 26, 9, -0.13, 48),
    ball(-90, -24, 11, 8, 7, 6),
    sweep(
      [
        [-98, -19, 4],
        [-89, -21, 5],
        [-77, -22, 2],
        [-68, -19, 0],
      ],
      taper(5, 0.4),
      48,
      20,
    ),
  ])
  const helix = [
    [-95, 10, 9],
    [-81, 18, 11],
    [-69, 24, 14],
    [-64, 39, 13],
    [-69, 54, 16],
    [-82, 64, 18],
    [-100, 64, 22],
    [-115, 53, 23],
    [-121, 36, 22],
    [-122, 15, 18],
    [-118, -6, 15],
    [-112, -24, 12],
    [-108, -42, 10],
  ]
  add(
    18,
    0xf5af8c,
    sweep(helix, (t) => taper(7, 0.32)(t) * (1 + 0.09 * cos(t * 17)), 160, 32),
  )
  const fork = [
    [-88, -21, 12],
    [-100, -26, 13],
    [-107, -12, 14],
    [-106, 3, 15],
    [-100, 15, 14],
    [-102, 33, 17],
    [-96, 47, 17],
    [-87, 53, 15],
  ]
  add(19, 0xe89a7f, [
    sweep(fork, taper(6.6, 0.34), 96, 24),
    sweep(
      [
        [-103, 12, 12],
        [-98, 22, 14],
        [-89, 31, 12],
        [-79, 37, 11],
      ],
      taper(5, 0.39),
      38,
      24,
    ),
  ])
  add(
    20,
    0xeea587,
    sweep(
      [
        [-73, -22, 2],
        [-69, -11, 6],
        [-68, -3, 7],
        [-71, 4, 4],
      ],
      taper(7.9, 0.5),
      44,
      26,
    ),
  )
  const vessels = []
  for (let i = 0; i < 12; i++) {
    const a = 0.206 + 0.048 * i
    vessels.push(
      sweep(
        path(14, (t) => surface(0.18 + t * 0.43, a + 0.014 * sin(5 * t + i) + t * 0.032, false)),
        taper(0.25),
        22,
        6,
      ),
    )
  }
  add(1, 0xaf5651, vessels, { decorative: true })
}

export function exterior(add) {
  pinna(add)
  duct(
    add,
    2,
    canal,
    (t) => 10 + 3 * cos(t * tau + 0.24),
    (t) => 0.35 * t * t,
  )
  duct(
    add,
    15,
    (t) => [15 + 46 * t, -13 - 55 * t, -6 + 2 * t],
    (t) => 5 + 3 * Math.cos(tau * t),
    () => -0.78,
  )
  const wall = [
    [-12, 11],
    [-10, 20],
    [0, 26],
    [14, 25],
    [23, 21],
    [26, 13],
    [26, 1],
    [32, -8],
    [24, -21],
    [17, -23],
    [11, -19],
    [1, -18],
    [-5, -14],
  ]
  const rim = curve(
    wall.map(([x, y]) => [x, y, -6 + 2 * sin(x / 4)]),
    true,
  ).getSpacedPoints(88)
  add(
    36,
    0xd5826e,
    grid(88, 24, (_u, t, i) => {
      const p = rim[i]
      return [8 + (p.x - 8) * t, 2 + (p.y - 2) * t, p.z - 11 * (1 - t * t)]
    }),
  )
  add(
    36,
    0xeea28a,
    sweep(
      rim.map((p) => p.toArray()),
      (t) => 1.47 + 0.4 * sin(13 * t),
      108,
      10,
    ),
  )
  add(
    36,
    0xe69a7f,
    list(8, (i) =>
      sweep(
        [
          [2 + i * 2, -9, -10],
          [6 + i * 1.8, -16, -7],
          [13 + i * 2, -21, -9],
        ],
        taper(2.1),
        16,
        9,
      ),
    ),
  )
  const behind = [
    [-76, 60],
    [-57, 61],
    [-52, 48],
    [-43, 40],
    [-26, 33],
    [-7, 32],
    [14, 35],
    [34, 53],
    [56, 60],
    [78, 51],
    [85, 33],
    [108, 24],
    [111, 9],
    [99, -17],
    [94, -38],
    [80, -48],
    [68, -67],
    [55, -69],
    [34, -48],
    [16, -32],
    [-4, -26],
    [-26, -23],
    [-48, -29],
    [-61, -45],
    [-78, -52],
  ]
  const section = (knots) =>
    curve(
      knots.map(([x, y]) => [x, y, 0]),
      true,
    )
      .getSpacedPoints(150)
      .slice(0, -1)
      .map(({ x, y }) => [x, y])
  add(17, 0xf5d8a2, slab(section(behind), 16, -22, 1.5))
  const top = [
    [-75, 57],
    [-59, 57],
    [-55, 44],
    [-45, 36],
    [-21, 29],
    [-9, 28],
    [-14, 18],
    [-27, 14],
    [-46, 15],
    [-64, 11],
    [-75, 16],
  ]
  const base = [
    [-70, -23],
    [-55, -20],
    [-34, -15],
    [-16, -16],
    [2, -22],
    [-3, -25],
    [-23, -21],
    [-43, -25],
    [-62, -38],
    [-74, -47],
  ]
  add(
    17,
    0xf6d6a1,
    [top, base].map((p) => slab(section(p), 19, -2, 0.85)),
  )
  add(
    17,
    0xc69367,
    [top, base].map((p) =>
      tube(
        section(p).map(([x, y]) => [x, y, -1.16]),
        0.42,
        128,
        6,
      ),
    ),
  )
}
