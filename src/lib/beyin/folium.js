// Tek bir beyincik yaprağının büyütülmüş kesiti. x yaprağa dik yön, y kabuğun dışı, z yaprak
// boyunca uzanan yöndür. Purkinje hücrelerinin dalları x-y düzleminde yassıdır, paralel lifler
// z boyunca bu dalların içinden geçer. Hücreler okunabilsin diye seyrek ve büyük çizildi.
import * as T from "three"
import { grow, curve } from "./arbor.js"

const { sin, cos, PI, min, max, abs } = Math
const DEEP = -50
// Ak maddenin ortasından dışa doğru tabaka sınırları.
export const bands = { white: 9, granular: 25, purkinje: 28.5, molecular: 52 }
const FOOT = -46
function seeded(s) {
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}
// Tepeden aşağı inen çizgi: yay, ardından iki yanda düz duvar. s, Purkinje sırasındaki uzunluk.
const R = bands.purkinje
const ARC = (R * PI) / 2
function at(s, r) {
  const side = Math.sign(s) || 1
  if (abs(s) <= ARC) return [sin(s / R) * r, cos(s / R) * r]
  return [side * r, -(abs(s) - ARC)]
}
const LIMIT = ARC - FOOT
const wobble = (s, z) => 0.55 * sin(s * 0.21 + z * 0.06) + 0.35 * sin(s * 0.47 - z * 0.11)
// Ön sağda moleküler tabaka kaldırılır, hücreler ve paralel lifler açıkta kalır.
export const open = { from: 9, to: 62, depth: -30 }

function layers(pen) {
  const shade = (base, a, b) => {
    const k = 0.5 + 0.5 * sin(a * 1.3 + 0.6 * sin(b * 0.9)) * sin(b * 1.1)
    return base.map((v) => v * (0.95 + 0.07 * k))
  }
  function sheet(id, n, m, point, base) {
    const position = [],
      dye = [],
      index = []
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= m; j++) {
        position.push(...point(i / n, j / m))
        dye.push(...shade(base, i, j))
        if (i < n && j < m) {
          const k = i * (m + 1) + j
          index.push(k, k + 1, k + m + 2, k, k + m + 2, k + m + 1)
        }
      }
    const g = new T.BufferGeometry()
    g.setAttribute("position", new T.Float32BufferAttribute(position, 3))
    g.setAttribute("dye", new T.Float32BufferAttribute(dye, 3))
    g.setIndex(index)
    g.computeVertexNormals()
    pen.paint(id, g)
  }
  const mix = (a, b, t) => a + (b - a) * t
  const rim = { white: 0, granular: bands.white, purkinje: bands.granular, molecular: bands.purkinje }
  const skin = {
    white: [0.99, 0.885, 0.73],
    granular: [0.79, 0.43, 0.56],
    purkinje: [0.93, 0.73, 0.67],
    molecular: [0.975, 0.8, 0.79],
  }
  const ids = { white: 32, granular: 42, purkinje: 57, molecular: 40 }
  for (const name of ["white", "granular", "purkinje", "molecular"]) {
    const inner = rim[name],
      outer = bands[name]
    const face = (s0, s1, z, n) =>
      sheet(
        ids[name],
        n,
        name === "purkinje" ? 4 : 12,
        (t, k) => {
          const s = mix(s0, s1, t)
          const edge = k === 0 && !inner ? 0 : 1
          const r = mix(inner, outer, k) + edge * wobble(s, z) * (name === "molecular" && k === 1 ? 1.5 : 0.7)
          const [x, y] = at(s, max(0, r))
          return [x, y, z + 0.28 * sin(s * 0.7 + k * 5) * sin(k * PI)]
        },
        skin[name],
      )
    if (name !== "molecular") face(-LIMIT, LIMIT, 0, 180)
    else {
      face(-LIMIT, open.from, 0, 110)
      face(open.from, open.to, open.depth, 70)
      face(open.to, LIMIT, 0, 30)
      // Basamağın iki yan duvarı.
      for (const s of [open.from, open.to])
        sheet(
          40,
          12,
          12,
          (t, k) => {
            const [x, y] = at(s, mix(inner, outer, t) + wobble(s, 0) * (t === 1 ? 1.5 : 0.7))
            return [x, y, open.depth * k]
          },
          skin.molecular,
        )
      // Purkinje sırasının açıkta kalan üst yüzü.
      sheet(
        57,
        50,
        24,
        (t, k) => [...at(mix(open.from, open.to, t), inner + 0.5 * wobble(t * 50, k * 30)), open.depth * k],
        skin.purkinje,
      )
    }
    // Arka yüz ve tabanlar.
    sheet(ids[name], 120, 4, (t, k) => [...at(mix(-LIMIT, LIMIT, t), mix(inner, outer, k)), DEEP], skin[name])
    for (const side of [1, -1])
      sheet(ids[name], 4, 24, (t, k) => [...at(side * LIMIT, mix(inner, outer, t)), DEEP * k], skin[name])
  }
  // Yaprağın dış yüzü, boyuna ince kırışıklarla.
  const crust = (s0, s1, z0, n, m) =>
    sheet(
      40,
      n,
      m,
      (t, k) => {
        const s = mix(s0, s1, t),
          z = mix(z0, DEEP, k)
        const [x, y] = at(s, bands.molecular + wobble(s, z) * 1.5)
        return [x, y, z]
      },
      [0.965, 0.72, 0.745],
    )
  crust(-LIMIT, open.from, 0, 110, 40)
  crust(open.from, open.to, open.depth, 64, 16)
  crust(open.to, LIMIT, 0, 26, 40)
}

// Purkinje hücresinin yelpazesi bir kez büyütülür, her hücre aynalanıp hafifçe çarpıtılır.
function fan() {
  const shape = []
  for (let i = 0; i <= 40; i++) {
    const t = i / 40
    const a = PI * (1 - t)
    shape.push([10.4 * Math.sign(cos(a)) * abs(cos(a)) ** 0.55, 4.5 + 17.2 * sin(a) ** 0.42])
  }
  shape.push([3.5, 1.2], [-3.5, 1.2])
  const main = (a, m, b, from) => ({ points: curve([a, m, b], 40), from, to: 0.16 })
  const stems = [
    {
      points: curve(
        [
          [0, 1.6],
          [0.1, 3],
          [0.1, 4.6],
        ],
        8,
      ),
      from: 1.05,
      to: 0.82,
      bare: true,
    },
    main([0.1, 4.4], [-3.4, 6.4], [-4.6, 20.2], 0.66),
    main([0.1, 4.4], [3.2, 6.8], [3.9, 20.4], 0.66),
    main([-2.7, 6.1], [-7.4, 8], [-9, 17.6], 0.46),
    main([2.6, 6.4], [7.2, 8.4], [8.9, 17.8], 0.46),
    main([0.3, 5], [0.2, 11], [-0.4, 20.4], 0.44),
  ]
  return grow(shape, stems, { gap: 0.72, step: 1, reach: 4.2, margin: 0.3 })
}

export function folium(pen) {
  const { oval, tube } = pen
  pen.layer(4)
  layers(pen)
  const limbs = fan()
  const random = seeded(77)
  // Hücre yerleşimi: [Purkinje sırasındaki konum, derinlik]. İlki tırmanıcı lifle birlikte gösterilir.
  const front = [-60, -38.5, -13.5]
  const exposed = [
    [23, -4.5],
    [47, -4.5],
    [23, -14],
    [47, -14],
    [23, -23.5],
    [47, -23.5],
  ]
  function purkinje(s0, z, k) {
    const flip = k % 2 ? -1 : 1
    // Yelpaze dışa doğru açılır, yayın üzerinde komşu hücreye girmez.
    const place = ([u, v], lift = 0) => {
      const r = R - 1 + v
      const spread = abs(s0) < ARC ? R / (R * 0.35 + r * 0.65) : 1
      const [x, y] = at(s0 + flip * u * spread, r)
      return [x, y, z + lift]
    }
    for (const limb of limbs) {
      const { points, from, to } = limb
      const stride = max(1, Math.floor(points.length / 9))
      const line = points.filter((_, i) => i % stride === 0 || i === points.length - 1)
      if (line.length < 2) continue
      const bend = 0.35 * sin(limb.id * 2.1)
      tube(
        41,
        line.map((p, i) => place(p, bend * sin((i / line.length) * 3))),
        (t) => (from + (to - from) * t) * (1 + 0.1 * sin(t * 19 + limb.id)),
        0xd9772b,
        min(22, line.length * 2 + 2),
        limb.level ? 5 : 8,
      )
    }
    // Armut biçimli gövde ve çekirdek.
    const spin = abs(s0) < ARC ? -s0 / R : (-Math.sign(s0) * PI) / 2
    const body = place([0, 0])
    const soma = []
    for (let i = 0; i <= 12; i++) soma.push(place([0, -2.9 + (i / 12) * 6.2]))
    tube(41, soma, (t) => 2.75 * sin(PI * min(1, t * 0.9 + 0.04)) ** 0.62 * (1 - 0.42 * t) + 0.06, 0xe0842f, 26, 20)
    oval(41, [body[0], body[1], z + 1.72], [1.15, 1.15, 0.75], 0x7a2f55, spin)
    oval(41, [body[0] + 0.2, body[1] + 0.2, z + 2.4], [0.38, 0.38, 0.2], 0x4a1838, 0, 12)
    // Akson granüler tabakayı geçip ak maddeye iner.
    const [ax, ay] = place([0, -2.8])
    const [bx, by] = at(s0, bands.granular - 6)
    const [cx, cy] = at(s0, bands.white + 2)
    const sign = Math.sign(s0)
    const lane = sign * (2.2 + (k % 4) * 1.35)
    tube(
      50,
      [
        [ax, ay, z],
        [bx + 0.6, by, z + 1.2],
        [cx, cy, max(z, -1) + 1.4],
        [lane, min(cy - 10, -6), max(z, -1) + 1.5],
        [lane, -26, max(z, -1) + 1.5],
        [lane * 0.9, FOOT + 0.5, max(z, -1) + 1.4],
      ],
      0.42,
      0xb4521f,
      60,
      8,
    )
    return place
  }
  const places = front.map((s, i) => purkinje(s, 0.8, i))
  exposed.forEach(([s, z], i) => purkinje(s, z, i + 3))

  // Paralel lifler z boyunca bütün yelpazeleri deler.
  for (let i = 0; i < 13; i++)
    for (let j = 0; j < 7; j++) {
      const s = open.from + 2.6 + i * 4 + 1.1 * sin(j * 2.1),
        r = R + 5.4 + j * 2.55 + 0.5 * sin(i * 1.7)
      if (s > open.to - 1.5 || (i * 3 + j * 5) % 4 === 0) continue
      const line = []
      for (let k = 0; k <= 9; k++) {
        const z = open.depth - 0.4 + ((1.2 - open.depth) * k) / 9
        const [x, y] = at(s + 0.35 * sin(k * 1.3 + i), r + 0.3 * sin(k * 1.7 + j))
        line.push([x, y, z])
      }
      tube(44, line, (t) => 0.2 + 0.07 * max(0, sin(t * 46 + i)) ** 6, 0x2f86c9, 46, 6)
    }
  // Ön yüzde aynı lifler enine kesilmiş nokta olarak görünür.
  for (let i = 0; i < 300; i++) {
    const s = -LIMIT + 3 + random() * (LIMIT + open.from - 5),
      r = R + 5 + random() * 16.5
    const [x, y] = at(s, r)
    oval(44, [x, y, 0.22], [0.27, 0.27, 0.3], 0x4f9bd4, 0, 8)
  }

  // Granül hücreleri: kabuğun en küçük ve en kalabalık nöronları.
  const occupied = []
  for (let i = 0; i < 2600 && occupied.length < 620; i++) {
    const s = -LIMIT + 2 + random() * (2 * LIMIT - 4),
      r = bands.white + 1.6 + random() * (bands.granular - bands.white - 3)
    const [x, y] = at(s, r)
    if (occupied.some(([a, b]) => (a - x) ** 2 + (b - y) ** 2 < 2.1)) continue
    occupied.push([x, y])
    const size = 0.66 + 0.16 * random()
    oval(43, [x, y, 0.3], [size, size, size], i % 5 ? 0x8a4aa0 : 0x7a3c93, 0, 10)
  }
  // Seçilmiş granül hücrelerinde pençe dendritler ve dışa çıkıp T biçiminde ayrılan akson.
  const wired = [
    [-49.5, 17.5, 41],
    [-26, 16, 44.5],
    [-3, 18.5, 39.5],
    [16, 17, 0],
    [35.5, 18, 0],
  ]
  for (const [i, [s, r, top]] of wired.entries()) {
    const [x, y] = at(s, r)
    oval(43, [x, y, 1.9], [1.45, 1.45, 1.3], 0x9a55b5, 0, 20)
    oval(43, [x, y, 2.9], [0.8, 0.8, 0.45], 0x55206f, 0, 14)
    for (let k = 0; k < 4; k++) {
      const a = (k * PI) / 2 + 0.5 + s
      const q = (l, b = 0) => [x + l * cos(a + b), y + l * sin(a + b), 1.9 + 0.3 * sin(l)]
      tube(43, [q(1), q(2.6, 0.15), q(3.9, -0.08)], 0.22, 0x9a55b5, 12, 6)
      for (const b of [-0.16, 0.02, 0.2]) tube(43, [q(3.8, -0.08), q(4.5, b), q(4.9, b * 1.4)], 0.13, 0x9a55b5, 6, 5)
    }
    const height = top || R + 9 + i
    const z = top ? 1.3 : -9.2
    const line = []
    for (let k = 0; k <= 10; k++) {
      const t = k / 10
      const [u, v] = at(s + 0.7 * sin(t * 5 + i), r + 1 + (height - r - 1) * t)
      line.push([u, v, 1.6 + (z - 1.6) * (top ? t : T.MathUtils.smoothstep(t, 0.3, 0.62))])
    }
    tube(43, line, 0.21, 0x9a55b5, 50, 6)
    const [u, v, w] = line.at(-1)
    // T çatalından sonra lifin adı paralel liftir.
    const far = top ? [w - 0.4, w + 4.4] : [open.depth - 0.3, 1.6]
    tube(
      44,
      [
        [u, v, far[0]],
        [u, v + 0.15, w - 0.1],
        [u, v + 0.1, (w + far[1]) / 2],
        [u, v, far[1]],
      ],
      0.27,
      0x1f78bd,
      30,
      7,
    )
  }

  // Yosunsu lif: ak maddeden gelir, granüler tabakada dallanıp yumruk biçimli uçlarla biter.
  function mossy(root, branches) {
    tube(45, root, 0.46, 0x2c9a72, 60, 8)
    for (const points of branches) {
      tube(45, points, 0.33, 0x2c9a72, 30, 7)
      const [x, y, z] = points.at(-1)
      for (let k = 0; k < 11; k++) {
        const a = k * 2.4,
          b = 1 - (2 * k + 1) / 11
        const q = Math.sqrt(1 - b * b) * 1.05
        oval(
          45,
          [x + q * cos(a), y + b * 1.05, z + q * sin(a) * 0.7],
          [0.72, 0.72, 0.66],
          k % 3 ? 0x36ad82 : 0x27906a,
          0,
          12,
        )
      }
    }
  }
  const spot = (s, r, z = 2.1) => [...at(s, r), z]
  mossy(
    [[-6.6, FOOT + 0.5, 1.5], [-6.3, -26, 1.7], [-5.6, -8, 1.8], spot(-30, 9), spot(-32, 13)],
    [
      [spot(-32, 13), spot(-35, 15), spot(-39.5, 15.5)],
      [spot(-32, 13), spot(-29, 17), spot(-21, 20.5)],
      [
        [-5.9, -14, 1.8],
        [-9.5, -12, 2],
        [-14.6, -9.5, 2.1],
      ],
    ],
  )
  mossy(
    [[7, FOOT + 0.5, 1.5], [6.8, -24, 1.7], [6, -6, 1.8], spot(26, 9), spot(27, 12.5)],
    [
      [spot(27, 12.5), spot(24, 15), spot(20.5, 20.3)],
      [spot(27, 12.5), spot(33, 14), spot(41, 14.3)],
      [
        [6.5, -15, 1.8],
        [10.5, -14, 2],
        [15.5, -12.5, 2.1],
      ],
    ],
  )

  // Tırmanıcı lif: tek bir Purkinje hücresinin dallarına sarılarak çıkar.
  const host = places[2]
  const s2 = front[2]
  tube(
    46,
    [
      [-0.4, FOOT + 0.5, 2],
      [-0.6, -26, 2.1],
      [-1.2, -6, 2.1],
      spot(s2 + 6, 10, 2.3),
      spot(s2 + 4.4, 19, 2.6),
      host([3.4, -1.5], 2.4),
      host([1.4, 2.2], 1.7),
    ],
    0.4,
    0xc22f5c,
    80,
    8,
  )
  for (const stem of limbs.slice(0, 6)) {
    const { points, from, to } = stem
    const line = points.map((p, i) => {
      const t = i / (points.length - 1)
      const r = from + (to - from) * t + 0.34
      const a = i * 0.62 + stem.id
      const o = points[max(0, i - 1)],
        q = points[min(points.length - 1, i + 1)]
      const d = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1
      return host([p[0] - ((q[1] - o[1]) / d) * r * cos(a), p[1] + ((q[0] - o[0]) / d) * r * cos(a)], r * sin(a))
    })
    tube(46, line, (t) => 0.27 - 0.1 * t, 0xd03a67, line.length * 4, 6)
  }

  // Sepet hücresi: aksonu yaprağa dik uzanır, dalları Purkinje gövdelerini sepet gibi sarar.
  {
    const s = -49.2
    const [x, y] = at(s, R + 7)
    oval(47, [x, y, 2], [1.7, 1.5, 1.3], 0x3c9fb0, s / -R, 24)
    oval(47, [x, y, 3.05], [0.8, 0.8, 0.4], 0x1f4f63, 0, 14)
    for (const [a, l] of [
      [0.4, 8],
      [1.1, 10],
      [1.9, 11],
      [2.6, 8.5],
    ]) {
      const e = (k, b = 0) => {
        const [u, v] = at(s + cos(a + b) * l * k, R + 7 + sin(a + b) * l * k)
        return [u, v, 2 + 0.25 * sin(k * 9)]
      }
      tube(47, [e(0.1), e(0.4, 0.1), e(0.72, -0.05), e(1, 0.08)], (t) => 0.42 - 0.3 * t, 0x3c9fb0, 24, 7)
      tube(47, [e(0.5, 0.06), e(0.76, 0.25), e(0.95, 0.34)], (t) => 0.24 - 0.13 * t, 0x3c9fb0, 14, 6)
    }
    for (const target of [front[0], front[1]]) {
      const d = Math.sign(target - s)
      tube(
        47,
        [
          spot(s, R + 6.4, 2.2),
          spot(s + d * 3, R + 4.8, 2.9),
          spot(target - d * 3, R + 4.4, 3.2),
          spot(target - d * 0.4, R + 3.6, 3.2),
        ],
        0.28,
        0x3c9fb0,
        30,
        7,
      )
      for (let k = 0; k < 7; k++) {
        const a = -1.5 + k * 0.5
        const line = []
        for (let i = 0; i <= 8; i++) {
          const t = i / 8
          const v = 3.4 - t * 6.2
          const w = 2.95 * sin(PI * min(1, t * 0.74 + 0.16)) ** 0.7
          line.push(spot(target + w * sin(a), R - 1 + v, 0.9 + w * max(0.2, cos(a)) * 0.98))
        }
        tube(47, line, 0.15, 0x3c9fb0, 24, 5)
      }
    }
  }
  // Yıldızsı hücreler: moleküler tabakanın dış kısmında, kısa ve her yöne dallı.
  for (const [s, r, turn] of [
    [-26, R + 17.5, 0],
    [-70, R + 17, 1],
    [1.5, R + 18, 2.2],
  ]) {
    const [x, y] = at(s, r)
    oval(48, [x, y, 1.6], [1.15, 1.1, 1], 0xd8a51c, 0, 20)
    oval(48, [x, y, 2.42], [0.52, 0.52, 0.3], 0x6f4a06, 0, 12)
    for (let k = 0; k < 6; k++) {
      const a = turn + (k * PI) / 3,
        l = 3.4 + 0.9 * sin(k * 2.2)
      const e = (m, b = 0) => [x + cos(a + b) * l * m, y + sin(a + b) * l * m, 1.6 + 0.2 * sin(m * 7)]
      tube(48, [e(0.2), e(0.55, 0.14), e(1, -0.06)], (t) => 0.3 - 0.2 * t, 0xd8a51c, 16, 6)
      tube(48, [e(0.55, 0.14), e(0.85, 0.42)], 0.13, 0xd8a51c, 8, 5)
    }
  }
  // Golgi hücresi: gövdesi granüler tabakanın üstünde, dendritleri moleküler tabakaya uzanır.
  {
    const s = -25.5
    const [x, y] = at(s, bands.granular - 1.6)
    oval(49, [x, y, 2.3], [2.15, 1.95, 1.5], 0x5d79c9, 0.4, 24)
    oval(49, [x, y, 3.5], [0.95, 0.95, 0.45], 0x28356f, 0, 14)
    for (const [d, l] of [
      [-3.6, 18],
      [-1.2, 21],
      [1.4, 20],
      [3.9, 16.5],
    ]) {
      const e = (k) => spot(s + d * k ** 0.8 * 1.15, bands.granular - 1 + l * k, 2.4 - k)
      tube(49, [e(0.05), e(0.3), e(0.65), e(1)], (t) => 0.42 - 0.3 * t, 0x5d79c9, 30, 7)
      const [u, v, w] = e(0.62)
      tube(
        49,
        [
          [u, v, w],
          [u + 1.1, v + 1.7, w],
          [u + 1.4, v + 3.9, w],
        ],
        0.15,
        0x5d79c9,
        10,
        5,
      )
    }
    for (let k = 0; k < 6; k++) {
      const a = -0.2 - k * 0.5
      const e = (l, b = 0) => [x + l * cos(a + b), y + l * sin(a + b), 2.2]
      tube(49, [e(1.6), e(3.6, 0.15), e(5.6 + (k % 2), -0.05)], (t) => 0.24 - 0.12 * t, 0x5d79c9, 14, 5)
    }
  }
}
