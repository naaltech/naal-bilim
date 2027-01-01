// Hareket ayarı: sağ elin bir bardağa uzanması. Yollar önden görünür, beyin sapı ön yarısı
// alınarak açılmıştır. Sağ beyincik yarım küresi kesiti okunsun diye yana ve öne çevrildi.
import * as T from "three"
import { bundle, brainstem } from "./model.js"
import { lowerHalf } from "./cutaway.js"

const { sin, cos, PI, exp, min, max } = Math
// Beyinciği z ekseni çevresinde öne yatır ve yana al. Parçalar birbirine göre yerini korur.
const pivot = [30, -30, -20]
const tilt = 0.62
export function displaced([x, y, z]) {
  const u = x - pivot[0],
    v = y - pivot[1]
  return [pivot[0] - 14 + u * cos(tilt) - v * sin(tilt), pivot[1] - 6 + u * sin(tilt) + v * cos(tilt), z - 25]
}
const S = ([x, w], h = 2.2) => displaced([x, -30 + h, -w])

// Kesit yüzündeki orta çizginin x değeri: yollar bu yüzün hemen önünden geçer.
function face(y) {
  const line = [
    [14, 0],
    [9.5, -5],
    [11, -9],
    [13, -15],
    [12, -20],
    [12, -30],
    [14, -37],
    [17, -42],
    [19.5, -47],
    [22, -52],
    [24, -57],
    [25, -65],
    [25, -90],
  ]
  for (let i = 1; i < line.length; i++)
    if (y >= line[i][1]) {
      const [a, b] = [line[i - 1], line[i]]
      return a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])
    }
  return 25
}
const F = (y, z, lift = 1.3) => [face(y) - lift, y, z]

export const routes = {
  plan: {
    id: 52,
    color: 0xa8641c,
    span: [0, 1],
    points: [[-13, 49, 41], [-10, 33, 32], [-3, 15, 24], [3, 1, 15], F(-9, 9.5), F(-18, 9), F(-27, 8.5)],
  },
  // Pons çekirdeklerinden çıkan lifler karşı tarafa geçer.
  cross: {
    id: 52,
    color: 0xa8641c,
    span: [1, 2],
    points: [
      F(-27, 8.5),
      F(-29.5, 4, 1.7),
      F(-30.5, -4, 1.9),
      F(-32, -12, 1.6),
      [11, -33, -19],
      S([22, 17]),
      S([34, 18]),
      S([48, 23]),
      S([60, 29]),
      S([66.5, 31.5]),
    ],
  },
  command: {
    id: 55,
    color: 0xc0302b,
    span: [0, 2],
    points: [
      [-16, 50, 44],
      [-12, 32, 36],
      [-5, 13, 28],
      [2, -1, 18],
      F(-9, 12.2),
      F(-19, 11.6),
      F(-32, 12),
      F(-42, 7.5),
      F(-50, 4.2),
      F(-56, 2.4, 1.6),
      F(-60.5, -1, 2),
      F(-65, -2.6, 1.6),
      F(-74, -2.8),
      F(-83.6, -2.8),
    ],
  },
  sense: {
    id: 53,
    color: 0x2c78c4,
    span: [2, 3],
    // Omurilikte en dıştadır. Hareket emri yolu onun iç yanından iner.
    points: [
      F(-83.6, -4.8),
      F(-72, -4.9),
      F(-62, -5.9),
      F(-54, -7.7),
      F(-47.5, -10.8, 0.8),
      [15, -43, -19],
      S([29, 11.6], 2.6),
      S([38, 15.5], 2.6),
      S([49, 14], 2.4),
      S([58, 11.5]),
    ],
  },
  nuclear: {
    id: 50,
    color: 0x8b4a9c,
    span: [3, 3.5],
    points: [S([66.5, 30.5]), S([61, 27.5]), S([55.5, 23.5]), S([52.5, 21.5], 3.4)],
  },
  nuclear2: {
    id: 50,
    color: 0x8b4a9c,
    span: [3, 3.5],
    points: [S([58, 12.5]), S([52, 12]), S([46.5, 10.4]), S([42.2, 9.3], 3.2)],
  },
  relay: {
    id: 54,
    color: 0x22947e,
    span: [3.5, 5],
    points: [
      S([40, 14.2], 2.9),
      S([34, 10.5], 4.5),
      S([27, 8], 8),
      [8.5, -25, -19],
      F(-20, -10.5, 1.8),
      F(-15, -5, 2),
      F(-12, 0.5, 2.2),
      F(-8, 6, 2),
      [7, -1, 9],
      [-2, 3.5, 11.5],
    ],
  },
  // Ara çekirdeklerin lifleri de üst beyincik sapına katılır.
  join: {
    id: 54,
    color: 0x22947e,
    span: [3.5, 4],
    points: [S([41.6, 9.1], 2.9), S([38, 9.4], 3.5), S([34, 10.3], 4.5)],
  },
  cortex: {
    id: 54,
    color: 0x22947e,
    span: [5, 5.5],
    points: [
      [-5, 9, 14.5],
      [-9, 20, 22],
      [-12, 34, 31],
      [-13, 47, 37],
    ],
  },
  teach: {
    id: 56,
    color: 0xc2447e,
    span: [7, 8],
    points: [
      F(-50.5, 7.8, 1.6),
      F(-51.5, 2, 2.3),
      F(-50, -5, 2.1),
      F(-45.5, -12, 1),
      [14, -40.5, -20.5],
      S([30, 13.6], 3),
      S([41, 21.5], 2.4),
      S([53, 27.5]),
      S([63.5, 34]),
    ],
  },
  // Düzeltilen emir aynı yoldan ele iner, yeni konum bilgisi yeniden yukarı çıkar.
  again: { like: "command", id: 55, span: [5.5, 6.25] },
  return: { like: "sense", id: 53, span: [6.25, 7] },
}
export const stages = 8
const pulses = []

// Maskenin 0,5 eş değer çizgisinden kesilen yüzey. Üçgen kenarları tırtıklı kalmaz.
function gyrus({ attributes: { position, normal, landmark }, index: { array } }) {
  const points = [],
    normals = [],
    index = []
  const slots = new Map()
  function vertex(key, a, b = a, t = 0) {
    if (!slots.has(key)) {
      slots.set(key, slots.size)
      for (const [source, out] of [
        [position, points],
        [normal, normals],
      ])
        for (let k = 0; k < 3; k++) out.push(source.getComponent(a, k) * (1 - t) + source.getComponent(b, k) * t)
    }
    return slots.get(key)
  }
  const value = (v) => landmark.getComponent(v, 2) - 0.5
  for (let i = 0; i < array.length; i += 3) {
    const face = [array[i], array[i + 1], array[i + 2]]
    const polygon = []
    for (let k = 0; k < 3; k++) {
      const a = face[k],
        b = face[(k + 1) % 3]
      const [u, v] = [value(a), value(b)]
      if (u >= 0) polygon.push(vertex(a, a))
      if (u >= 0 !== v >= 0) {
        const [p, q] = a < b ? [a, b] : [b, a]
        polygon.push(vertex(p * 1e6 + q, p, q, value(p) / (value(p) - value(q))))
      }
    }
    for (let k = 2; k < polygon.length; k++) index.push(polygon[0], polygon[k - 1], polygon[k])
  }
  const g = new T.BufferGeometry()
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3))
  g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3))
  g.setIndex(index)
  return g
}

export function circuit(pen, meshes) {
  const { layer, oval, tube } = pen
  layer(5)
  // Birincil motor korteks: ön merkez kıvrımının FreeSurfer yüzeyi.
  for (const m of meshes.filter((m) => m.userData.kind === "cortex")) pen.paint(51, gyrus(m.geometry), 0xf4a886)
  for (const m of meshes.filter((m) => m.userData.kind === "inner" && m.userData.id === 8)) {
    const g = new T.BufferGeometry()
    g.setAttribute("position", m.geometry.attributes.position.clone())
    g.setAttribute("normal", m.geometry.attributes.normal.clone())
    g.setIndex(Array.from(m.geometry.index.array))
    pen.paint(8, g, 0xb47cc4)
  }
  for (const [id, color] of [
    [15, 0xf5bd78],
    [16, 0xf59b98],
    [17, 0xf7b08a],
    [18, 0x86c3e2],
  ]) {
    // Düz kesit yüzleri üst üste gelen bölümleri ayrı derinlikte tut.
    pen.paint(id, bundle(brainstem[id], 72, 44, true).translate({ 16: -0.3, 18: 0 }[id] ?? -0.15, 0, 0), color)
  }
  // Pons çekirdekleri ve alt zeytin çekirdeği iki yanda da bulunur.
  for (const s of [1, -1]) {
    for (let k = 0; k < 9; k++)
      oval(
        58,
        [...F(-24 - (k % 3) * 3 - (k > 5 ? 1 : 0), s * (6.3 + Math.floor(k / 3) * 2.1), 0.3)],
        [1.15, 1.05, 1.15],
        0xd9566b,
        0,
        16,
      )
    const wave = []
    for (let i = 0; i <= 60; i++) {
      const a = -2.3 + (4.6 * i) / 60
      wave.push(
        F(
          -50.5 + (3.1 + 0.42 * sin(i * 1.15)) * cos(a + PI / 2),
          s * (6.8 + (1.9 + 0.4 * sin(i * 1.15)) * sin(a + PI / 2)),
          0.6,
        ),
      )
    }
    tube(59, wave, 0.5, 0xb95fa6, 150, 8)
  }
  lowerHalf(pen, { vermis: 28, hemisphere: 27, white: 32, cortex: 31 }, displaced)
  for (const [name, route] of Object.entries(routes)) {
    const points = route.points ?? routes[route.like].points
    layer(5)
    let track
    if (!route.like) {
      track = tube(route.id, points, 0.86, route.color, points.length * 12, 10)
      // Yolun ucundaki sinaps düğmeleri.
      const [x, y, z] = points.at(-1)
      if (!["command", "plan", "join"].includes(name))
        for (let k = 0; k < 4; k++)
          oval(
            route.id,
            [x - 0.5, y + 1.2 * sin(k * 1.57), z + 1.2 * cos(k * 1.57)],
            [0.8, 0.8, 0.8],
            route.color,
            0,
            12,
          )
    } else track = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
    const motion = "pulse-" + name
    layer(5, motion)
    oval(0, [0, 0, 0], [2.2, 2.2, 2.2], 0xffde09)
    pulses.push({ track, motion, span: route.span })
  }
}

const clamp = (t) => min(1, max(0, t))
// Hangi yapının çalıştığı, kaydırıcının aynı değerinden bulunur.
const silent = ["nuclear", "nuclear2", "relay", "join", "cortex", "teach"]
export function active(t, intact = true) {
  if (t <= 0 || t >= stages) return []
  const running = Object.entries(routes)
    .filter(([name, { span }]) => t >= span[0] && t < span[1] && (intact || !silent.includes(name)))
    .map(([, route]) => route.id)
  return [...new Set(running)]
}
export function pose(meshes, t, intact = true) {
  for (const mesh of meshes) {
    const { view, motion } = mesh.userData
    if (view !== 5 || !motion) continue
    const { track, span } = pulses.find((p) => p.motion === motion)
    mesh.visible = t > 0 && t >= span[0] && t < span[1] && (intact || !silent.includes(motion.slice(6)))
    if (mesh.visible) track.getPointAt(clamp((t - span[0]) / (span[1] - span[0])), mesh.position)
  }
}

// Elin bardağa göre konumu: 0 başlangıç, 1 bardak. Süre ve genlik şematiktir. Düzeltme 5,5'te
// ulaşana kadar iki durum aynıdır. Sağlam beyincikte el sonra yavaşlar, etkilendiğinde
// hedefi aşar ve çevresinde salınır. Her satır: zaman, konum, hız.
export const motion = [2, 7]
const course = {
  healthy: [
    [2, 0, 0],
    [5.5, 0.68, 0.26],
    [7, 1, 0],
  ],
  affected: [
    [2, 0, 0],
    [5.5, 0.68, 0.26],
    [6.1, 1.13, 0],
    [6.4, 0.9, 0],
    [6.7, 1.12, 0],
    [7, 0.94, 0],
  ],
}
export function reach(t, intact = true) {
  const line = intact ? course.healthy : course.affected
  const at = min(motion[1], max(motion[0], t))
  const i = line.findIndex(([end], k) => k && at <= end)
  const [[a, p, v], [b, q, w]] = [line[i - 1], line[i]]
  const h = b - a,
    u = (at - a) / h
  return p + u * (h * v + u * (3 * (q - p) - h * (2 * v + w) + u * (2 * (p - q) + h * (v + w))))
}
