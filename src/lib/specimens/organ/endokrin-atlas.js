import * as T from "three"
import { readAtlas } from "../hareket/atlas.js"
import { series, grains, random, TAU } from "../hareket/sekil.js"
import { grid, path, red, blue } from "./shape.js"

const atlas = await readAtlas(new URL("./endokrin.bin", import.meta.url))
const { sin, cos, PI } = Math
const bone = 0xecc693,
  air = 0xb3c6c1
const pigments = {
  1: 0xae6ead,
  2: 0xd55154,
  3: 0xf1af33,
  8: 0xe79932,
  11: 0xedab52,
  17: 0xc7c6b6,
  22: 0x92afb3,
  23: 0xe9b648,
  24: 0xdfa87a,
  25: 0xffdab1,
  26: air,
  28: 0xb65d56,
  29: red,
  30: blue,
  31: 0xfad5ab,
  32: 0xd48862,
  33: red,
  34: 0xde936a,
  35: 0xc06b50,
  41: 0xefad73,
  51: 0xe3a389,
  52: 0xc17c69,
  53: 0xf6cfa3,
  54: 0xce896a,
  55: 0xc77462,
  56: 0xb44a41,
  57: 0x548daa,
  58: 0xc14c46,
  59: blue,
  60: 0xf6bf78,
  61: 0x995774,
  62: blue,
  63: red,
  64: blue,
  65: bone,
  66: bone,
  67: air,
  68: bone,
  72: 0xe7a580,
  74: 0xb65d56,
  76: bone,
  77: air,
  85: 0xebc6ab,
  86: 0xbf7161,
  87: bone,
  88: bone,
  91: 0xd69338,
  92: 0xfbc154,
  93: 0xad4945,
  94: 0xe27b5f,
  95: 0xe59652,
  96: 0xf6b966,
  97: 0xed9f56,
  98: 0xf0c189,
  99: 0xffe0b6,
  100: 0xc57050,
}
function specimen(ctx, [x, y, z], scale) {
  const parent = ctx.group()
  parent.scale.setScalar(scale)
  const offset = [-x, 850 - y, -z]
  function add(key, id = key < 50 ? key : 0, { side = 0, tone = 0, enlarge = 1, move = [0, 0, 0] } = {}) {
    for (const { geometry, center } of atlas.get(key)) {
      if (side && Math.sign(center.x) !== side) continue
      const m = ctx.mesh(id, geometry, tone || pigments[key], parent)
      m.position
        .set(...offset)
        .addScaledVector(center, 1 - enlarge)
        .add(new T.Vector3(...move))
      m.scale.setScalar(enlarge)
    }
  }
  const pin = (id, x, y, z) => ctx.pin(id, [x * scale, y * scale, z * scale])
  return { parent, add, pin }
}

// Kesit çevresinde liflerin ve damarların yüzeyde kalması için aynı parametrik kabuğu örnekle.
function leaf(ctx, parent, id, color, rows, rough = 0.017) {
  const curve = new T.CatmullRomCurve3(rows.map((r) => new T.Vector3(...r.slice(0, 3))))
  const radii = new T.SplineCurve(rows.map((r) => new T.Vector2(r[3], r[4])))
  const point = (v, a, delta = 0) => {
    const t = Math.max(0, Math.min(1, v))
    const p = curve.getPoint(t),
      r = radii.getPoint(t)
    const relief = 1 + rough * (sin(64 * t + 5 * a) + 0.7 * sin(21 * a - 29 * t) + 0.5 * cos(13 * a + 41 * t))
    return [p.x + (r.x * relief + delta) * sin(a), p.y, p.z + (r.y * relief + delta) * cos(a)]
  }
  ctx.mesh(
    id,
    grid(92, 80, (t, u) => point(t, TAU * u)),
    color,
    parent,
  )
  return point
}

export function overview(ctx) {
  const { add, parent, pin } = specimen(ctx, [0, 1160, 85], 0.146)
  for (const key of [85, 65, 66, 67, 68, 76, 87, 86, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 72, 77, 88]) add(key)
  add(17)
  add(26)
  add(28)
  add(8, 8, { enlarge: 1.23, move: [0, 6, 7] })
  add(32)
  add(11)
  add(33)
  add(34, 34, { enlarge: 1.43, move: [0, 0, 6] })
  add(35)
  add(41)
  for (const s of [-1, 1]) {
    const axis = ctx.group(parent)
    axis.position.set(0, 214, 23)
    leaf(ctx, axis, 5, 0xd05347, thyroidProfile(s))
    const p = leaf(
      ctx,
      parent,
      7,
      0xd98094,
      [
        [s * 10, 157, 53, 0, 0],
        [s * 11, 136, 59, 8, 6],
        [s * 13, 120, 71, 13, 9],
        [s * 14, 93, 80, 16, 11],
        [s * 16, 76, 87, 15, 10],
        [s * 11, 62, 92, 0, 0],
      ],
      0.065,
    )
    for (let i = 0; i < 5; i++)
      ctx.tube(
        7,
        path(13, (t) => p(0.2 + t * 0.69, 0.64 * i - 1.28 + 0.12 * cos(t * 9), 0.3)),
        0.46,
        0xe59ca2,
        parent,
      )
  }
  ctx.tube(
    42,
    [
      [-16, 211, 30],
      [0, 208, 35],
      [16, 211, 30],
    ],
    6.5,
    0xcc4c42,
    parent,
  )
  // Ortadan açılan baş kesiti öne dönük. Küçük bezler üst üste binmeden seçilebilsin.
  const half = specimen(ctx, [0, 1537, 84], 1)
  parent.add(half.parent)
  half.parent.position.set(0, 377, 0)
  half.parent.rotation.y = -PI / 2
  half.parent.scale.set(0.94, 0.93, 0.88)
  for (const key of [51, 52, 53, 54]) half.add(key)
  for (const key of [22, 23, 24, 25]) half.add(key)
  half.add(1, 1, { enlarge: 1.64, move: [12, 2, 0] })
  half.add(2, 2, { enlarge: 2.5, move: [12, -7, 0] })
  half.add(3, 3, { enlarge: 3, move: [12, 4, -12] })
  pin(5, -19, 213, 23)
  pin(8, 52, -68, 0)
  pin(11, 34, -106, 43)
  pin(34, -21, -456, 78)
}

export function brain(ctx) {
  const { add, pin, parent } = specimen(ctx, [0, 1545, 82], 0.85)
  for (const key of [51, 52, 53, 54, 24, 25, 22, 23]) add(key)
  add(1)
  add(2)
  add(3)
  ctx.tube(
    4,
    [
      [0.3, -8, 19],
      [0.4, -11, 21],
      [0.7, -14, 23],
    ],
    [2.1, 1.44, 1.83],
    0xec956a,
    parent,
  )
  pin(1, 1, -4, 15)
  pin(23, 0.4, -5, 25)
  pin(24, 2, -24, -8)
}

function thyroidProfile(s) {
  return [
    [s * 19, 23, 1, 0, 0],
    [s * 17, 19, 1, 5.7, 5.6],
    [s * 16, 12, 0.35, 8.8, 9.7],
    [s * 17, 4, -0.8, 9.5, 12.2],
    [s * 18, -4, -1.45, 10.1, 12.6],
    [s * 18, -14, -3, 9.7, 11.9],
    [s * 16, -22, -5, 6.4, 8.9],
    [s * 14, -26, -5, 0, 0],
  ]
}

// Bez arkadan görünür: dört paratiroit arka yüzdedir, kıstak önde kalır.
export function thyroidGland(ctx, parent) {
  const g = ctx.group(parent)
  g.rotation.y = PI
  for (const s of [-1, 1]) {
    const point = leaf(ctx, g, 5, 0xcb5749, thyroidProfile(s), 0.034)
    for (const v of [0.29, 0.72]) {
      const [x, y, z] = point(v, PI + s * 0.2, 0.9)
      leaf(ctx, g, 6, 0xf9bf4f, [[x, y + 4.4, z, 0, 0], [x, y + 2.6, z, 2.3, 1.8], [x, y - 0.3, z, 3, 2.2], [x + 0.3, y - 2.6, z, 2.2, 1.6], [x + 0.4, y - 4.2, z, 0, 0]], 0.033)
    }
    for (let i = 0; i < 6; i++) {
      const line = path(16, (t) => point(0.14 + 0.72 * t, PI - 1 + 0.4 * i + 0.16 * sin(t * 9 + i), 0.35))
      ctx.tube(5, line, [0.75, 0.55, 0.3], i % 3 ? 0x9b3544 : 0x526d91, g)
    }
  }
  ctx.tube(42, [[-17, -4, 4], [-9, -5, 9], [0, -5, 11], [9, -5, 9], [17, -4, 4]], [6.6, 5, 4.3, 5, 6.6], 0xcf5549, g)
}

export function thyroid(ctx) {
  const { add, parent, pin } = specimen(ctx, [0, 1374, 99], 1.07)
  add(17)
  add(26)

  const dots = []
  const rand = random(83)
  for (const s of [-1, 1]) {
    ctx.tube(
      27,
      [
        [s * 36, -46, -5],
        [s * 32, -25, -5],
        [s * 33, 1, -3],
        [s * 33, 31, -2],
        [s * 30, 51, -6],
      ],
      2.53,
      0xb65149,
      parent,
    )
    ctx.tube(
      27,
      [
        [s * 33, -26, -5],
        [s * 28, -20, -9],
        [s * 21, -17, -12],
      ],
      [1.1, 1, 0.66],
      0xab423f,
      parent,
    )
    const point = leaf(ctx, parent, 5, 0xcb5749, thyroidProfile(s), 0.034)
    for (const [v, shift] of [
      [0.29, 0.03],
      [0.72, -0.09],
    ]) {
      const [x, y, z] = point(v, PI + shift, 0.7)
      leaf(
        ctx,
        parent,
        6,
        0xf9bf4f,
        [
          [x - 0.5, y + 3.4, z, 0, 0],
          [x - 0.3, y + 2, z, 1.68, 1.39],
          [x, y - 0.3, z, 2.27, 1.78],
          [x + 0.4, y - 2, z, 1.72, 1.22],
          [x + 0.6, y - 3.2, z, 0, 0],
        ],
        0.033,
      )
    }
    for (const sign of [-1, 1]) {
      const a = (sign < 0 ? PI : 0) + s * 0.49
      const trunks = [
        [s * 33, 31, -2],
        [s * 30, 21, -3],
        ...path(12, (t) => point(0.19 + t * 0.65, a + 0.19 * cos(t * 8), 0.45)),
      ]
      ctx.tube(
        27,
        trunks,
        trunks.map((_, i) => 1.05 - i * 0.052),
        sign < 0 ? 0x9b3544 : red,
        parent,
      )
      series(8, (i) => {
        const v = 0.21 + i * 0.074
        const q = path(10, (t) =>
          point(v + t * 0.113, a + 0.19 * cos(i * 0.99) + s * t * (i % 2 ? 1.21 : -1.16), 0.27),
        )
        ctx.tube(
          27,
          q,
          q.map((_, i) => 0.53 - i * 0.041),
          i % 3 ? 0x983241 : 0x526d91,
          parent,
        )
      })
      const vein = path(19, (t) => point(0.13 + 0.72 * t, a - s * 0.94 + 0.064 * sin(17 * t), 0.38))
      ctx.tube(27, vein, 0.5, 0x486b98, parent)
    }
    for (let i = 0; i < 400; i++)
      dots.push([...point(0.09 + 0.83 * rand(), TAU * rand(), -0.12), 0.18 + 0.26 * rand()])
  }
  grains(ctx, 5, 0xe58369, dots, parent, 7)
  for (let i = 0; i < 16; i++) {
    const y = 11 - i * 5.4
    ctx.tube(
      17,
      path(23, (t) => [10.2 * sin(5.01 * (t - 0.5)) - 0.72, y, 8.5 * cos(5.01 * (t - 0.5)) + y * 0.155]),
      1.58,
      air,
      parent,
    )
  }
  ctx.tube(
    42,
    [
      [-16, -3, 6],
      [-9, -3, 10],
      [0, -5, 11],
      [9, -4, 10],
      [16, -3, 6],
    ],
    [6.3, 5.5, 4.9, 5.7, 6],
    0xcb5749,
    parent,
  )
  ctx.tube(
    27,
    [
      [-14, -1, 13],
      [-9, -1, 14],
      [0, -3, 15.5],
      [9, -3, 14.6],
      [13, -2, 13],
    ],
    0.65,
    0x9d3942,
    parent,
  )
  pin(6, 17, 11, -11)
  pin(5, -19, -10, -14)
  pin(17, -3, -57, -11)
  pin(26, 15, 38, -3)
}

export function adrenals(ctx) {
  const { add, pin } = specimen(ctx, [-45, 1067, 88], 2.42)
  add(74, 28, { side: -1 })
  add(91, 8)
  add(92, 9)
  add(93, 10)
  add(94, 10)
  add(29, 29, { side: -1 })
  add(30, 30, { side: -1 })
  add(102, 9, { tone: 0xca6a3a })
  add(103, 9, { tone: 0xf7b449 })
  add(104, 9, { tone: 0xc76f44 })
  pin(9, 6, 13, 0.37)
  pin(10, 1, 7, 0.7)
  pin(8, -9, 2, 3)
}

export function digestive(ctx) {
  const { add, pin } = specimen(ctx, [11, 1046, 112], 0.82)
  add(32)
  add(61)
  add(62)
  add(33)
  add(95, 11)
  add(96, 11)
  add(97, 11)
  add(101, 11, { tone: 0xb85c41 })
  add(31)
  pin(11, -37, -18, 9)
  pin(31, 32, 12, 8)
  pin(33, 13, 31, 19)
}

export function gonads(ctx) {
  const { tube, ball } = ctx
  const { add, parent, pin } = specimen(ctx, [0, 704, 153], 2.11)
  add(98, 34)
  add(99, 34)
  add(100, 34)
  add(35, 35, { side: 1 })
  add(89, 41, { tone: 0xd48660 })
  const rng = random(128)
  const leydig = []

  for (let j = 0; j < 11; j++) {
    const a = -1.47 + j * 0.285
    const p = (u, b = 0) => [
      18 - 6 * (1 - u) + u * 7.48 * cos(a + b),
      u * 11.9 * sin(a + b) + 1.9 * u * cos(a + b),
      0.91,
    ]
    const strand = path(34, (t) => {
      const [x, y] = p(0.2 + 0.74 * t, 0.04 * sin(t * 41))
      return [x + 0.4 * sin(t * 27), y + 0.42 * cos(t * 27), 1.06 + 0.26 * sin(t * 18)]
    })
    tube(36, strand, 0.36, j % 2 ? 0xeeb476 : 0xfed99a, parent)

    tube(34, [p(0.13, -0.14), p(0.51, -0.14), p(0.99, -0.14)], 0.16, 0xffebc2, parent)
    series(4, () => leydig.push([...p(0.43 + 0.49 * rng(), 0.093), 0.26 + rng() * 0.23]))
  }
  grains(ctx, 37, 0x99424e, leydig, parent, 10)
  tube(
    36,
    [
      [12, -4, 0.6],
      [12, 1, 0.74],
      [13, 5, 0.86],
      [14, 11, 0.7],
      [13, 15, -2],
    ],
    [0.72, 1, 0.86, 0.63, 0.37],
    0xf1c798,
    parent,
  )
  // Sol tarafta farklı evrelerde foliküllerin yer aldığı yumurtalık kesiti.
  const shape = new T.Shape()

  const loop = path(68, (t) => {
    const a = TAU * t,
      r = 1 + 0.051 * sin(4 * a) + 0.028 * sin(7 * a)
    return new T.Vector2(-16 + 14 * r * cos(a), 1 + 10 * r * sin(a) - 2 * cos(a))
  })
  shape.setFromPoints(loop)
  const cortex = new T.ExtrudeGeometry(shape, {
    depth: 3,
    bevelSegments: 9,
    bevelSize: 1.4,
    bevelThickness: 2.72,
  })
  ctx.mesh(13, cortex.translate(0, 0, -5), 0xe89f8d, parent)
  ctx.mesh(13, new T.ShapeGeometry(shape).translate(0, 0, 0.81), 0xf6c8a1, parent)
  const stroma = []
  series(65, (_, u) => {
    const a = u * TAU,
      r = 0.05 + 0.9 * rng()
    stroma.push([-16 + 12 * r * cos(a), 1 + 8 * r * sin(a) - 2 * r * cos(a), 0.85, 0.35, 0.15, 0.17, a])
  })
  grains(ctx, 13, 0xe79d7f, stroma, parent)
  const cells = []
  for (const [x, y, r] of [
    [-23, 4, 4.5],
    [-23, -3, 2.26],
    [-15, -5, 2.8],
    [-9, -4, 1.7],
    [-14, 7, 1.2],
    [-17, 7.1, 1.37],
    [-27, 0.2, 0.92],
  ]) {
    ball(38, [x, y, 0.85], [r, r, 0.6], 0x9b5169, null, parent)
    ball(38, [x, y, 1.18], [r * 0.76, r * 0.76, 0.58], 0xd98994, null, parent)
    ball(38, [x, y, 1.45], [r * 0.65, r * 0.65, 0.5], 0x9db7c2, null, parent)
    ball(38, [x - r * 0.24, y - r * 0.24, 1.82], [r * 0.29, r * 0.29, 0.56], 0xffe8ac, null, parent)
    series(Math.floor(5 * r + 7), (_, u) =>
      cells.push([x + 0.86 * r * cos(TAU * u), y + 0.86 * r * sin(TAU * u), 1.24, r * 0.079 + 0.093]),
    )
  }
  grains(ctx, 38, 0xf8b9b0, cells, parent)
  for (let i = 0; i < 4; i++)
    tube(
      39,
      path(54, (t) => {
        const a = t * TAU,
          r = 3.61 - 0.72 * i + 0.52 * sin(8 * a)
        return [-10 + r * cos(a), 3 + r * sin(a), 1.39 + 0.1 * i]
      }),
      0.62,
      i % 2 ? 0xf3ae42 : 0xffd273,
      parent,
    )
  tube(
    40,
    [
      [-1, 13, -1],
      [-8, 16, -2],
      [-22, 17, -2],
      [-32, 12, -2],
      [-33, 7, -1],
    ],
    [0.92, 1.23, 1.8, 2.31, 2.64],
    0xdf806d,
    parent,
  )
  for (let i = 0; i < 13; i++) {
    const s = i * 0.52
    tube(
      40,
      [
        [-33, 7, -1],
        [-33 + 2.4 * cos(s), 4, -1 + 2.4 * sin(s)],
        [-33 + 4 * cos(s), 0.4 + rng() * 2, 4 * sin(s)],
        [-33 + 5.2 * cos(s), rng() * 2 - 2, 4 * sin(s)],
      ],
      [0.66, 0.69, 0.44, 0.16],
      0xe58e75,
      parent,
    )
  }
  for (let i = 0; i < 4; i++) {
    const x = -12 + 1.5 * i
    tube(
      13,
      [
        [x, 15, -2],
        [x + 0.4, 11, -1],
        [x - 2, 7, 1],
        [x - 5, 3, 1.06],
        [x - 6, 1, 1.1],
      ],
      [0.46, 0.44, 0.33, 0.21, 0.07],
      i % 2 ? red : blue,
      parent,
    )
  }
  pin(13, -20, -7, 1)
  pin(38, -23, 4, 1)
  pin(39, -10, 2, 1)
  pin(36, 21, 5, 1)
  pin(37, 21, -3, 1)
  pin(34, 16, -10, 0.71)
}

export function feedbackLoop(ctx) {
  // Şemanın üstünde ara beyin, altında tiroit. Aradaki hatlar dolaşım yolunu temsil eder.
  const { tube, ball, animate } = ctx
  const top = specimen(ctx, [0, 1538, 97], 1.17)
  top.parent.position.y += 38
  for (const i of [1, 2, 22]) top.add(i)
  top.parent.rotation.y = -1.33
  tube(
    4,
    [
      [-4, 40, 3],
      [-7, 34, 3],
      [-10, 30, 2],
    ],
    [1.8, 1.4, 1.71],
    0xd87e5e,
  )
  const g = ctx.group()
  g.position.set(0, -36, 0)
  g.scale.setScalar(0.86)
  for (const s of [-1, 1]) {
    const p = leaf(ctx, g, 5, 0xd4655a, thyroidProfile(s), 0.031)
    for (let i = 0; i < 5; i++)
      tube(
        5,
        path(10, (t) => p(0.19 + 0.65 * t, 0.3 * i - 0.62 + 0.08 * sin(t * 14), 0.29)),
        0.33,
        0xa44545,
        g,
      )
  }
  tube(
    42,
    [
      [-17, -4, 4],
      [-9, -5, 9],
      [0, -5, 11],
      [9, -5, 9],
      [17, -4, 4],
    ],
    [6.6, 5, 4.3, 5, 6.6],
    0xcf5549,
    g,
  )
  const trh = [
    [-4, 43, 9],
    [-17, 39, 12],
    [-19, 34, 10],
    [-11, 29, 8],
  ]
  const tsh = [
    [-12, 26, 6],
    [-27, 20, 9],
    [-32, 6, 11],
    [-32, -11, 11],
    [-16, -29, 9],
  ]
  const hormones = [
    [17, -32, 9],
    [32, -16, 9],
    [34, 7, 11],
    [29, 27, 10],
    [15, 38, 10],
    [2, 42, 9],
  ]
  const branch = [
    [29, 27, 10],
    [15, 27, 13],
    [2, 28, 12],
    [-8, 28, 7],
  ]
  const rows = [
    [44, trh, 0x469c96, 0xc3ffdb],
    [45, tsh, 0x9f5581, 0xffbbeb],
    [46, hormones, 0xe69d41, 0xffec8b],
    [46, branch, 0xe69d41, 0xffec8b],
  ]
  rows.forEach(([id, points, tone, glow], i) => {
    const line = tube(id, points, 1.16, tone)
    const c = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
    const markers = series(5, () => ball(id, points[0], 1.64, glow))
    const base = line.userData.pigment.clone()
    animate((t) => {
      const start = [0, 0.15, 0.38, 0.62][i]
      const speed = [6.2, 4.3, 2.65, 6][i]
      const level =
        T.MathUtils.smoothstep(t, start - 0.1, start + 0.04) *
        (i < 2 ? 1 - 0.9 * T.MathUtils.smoothstep(t, 0.69, 0.96) : 1)
      line.userData.pigment.copy(base).lerp(new T.Color(0.8, 0.77, 0.72), 0.72 * (1 - level))
      for (const [j, m] of markers.entries()) {
        const f = (t - start) * speed - j / 5
        const u = Math.max(0, f % 1)
        c.getPointAt(u, m.position)
        m.scale.setScalar(Math.max(0.001, 1.86 * level * Math.min(1, u * 16, (1 - u) * 16)))
      }
    })
  })
}
