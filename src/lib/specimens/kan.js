import * as T from "three"
import { readAtlas, references } from "./hareket/atlas.js"
import { grid, path, tau, sin, cos, PI } from "./organ/shape.js"
import { show } from "./biyoloji/forms.js"
import { seeded, num } from "./lab/kit.js"
import { finish } from "./lab/materials.js"
import {
  artery,
  vein,
  plasma,
  rbc,
  oxygen,
  shell,
  disc,
  redCell,
  tissueCells,
  lymphCapillary,
  stream,
} from "./dolasim/doku.js"

const atlas = await readAtlas(new URL("./organ/kan.bin", import.meta.url))
const trunk = "Büyük damarlar",
  wall = "Damar duvarı",
  bed = "Doku ve madde alışverişi",
  blood = "Kanın bileşenleri"
const water = 0x5fa9cf,
  gas = 0x2a958e,
  sugar = 0xe9a43c,
  waste = 0x8a6a9e,
  protein = 0xf2e3a6,
  muscle = 0xd98478,
  collagen = 0xf1dcc0

const tint = {
  1: 0xc4302c,
  2: 0xcf3d36,
  3: 0xcf3d36,
  4: 0xd0473e,
  5: 0xcf3d36,
  6: 0xd0473e,
  7: 0xc9443b,
  8: 0x5a7fb5,
  9: 0x3f6f9e,
  10: 0x3f6f9e,
  11: 0x4a7aa6,
  12: 0x5683ab,
  14: 0x4a7aa6,
  15: 0x6a8fb4,
  16: 0x6d6aa2,
  17: 0xd0524a,
  18: 0x4a7aa6,
  19: 0xc8705f,
  20: 0xd65a50,
  21: 0x5d87b0,
}

// Vücut ölçeği: 1 birim = 10 mm.
const body = 0.1
function tree(ctx) {
  const g = ctx.group()
  g.scale.setScalar(body)
  const anchors = new Map()
  for (const [id, list] of atlas)
    for (const { geometry, center } of list) {
      ctx.mesh(id, geometry, tint[id], g)
      const size = geometry.attributes.position.count
      if (!anchors.has(id) || anchors.get(id).size < size) anchors.set(id, { size, center })
    }
  for (const [id, { center }] of anchors) ctx.pin(id, center.toArray().map((v) => v * body))
}

// Telesko gibi basamaklanan duvar katmanları. Her katman bir sonrakinden daha uzun.
function layered(ctx, layers, o) {
  for (const L of layers) shell(ctx, L.id, L.color, { ...o, ...L })
}
function endothelium(ctx, { x0, x1, r, y = 0, a0 = PI, a1 = tau, flat = 1, seed = 2 }) {
  const rand = seeded(seed)
  for (let x = x0 + 2; x < x1 - 1.5; x += 5.2)
    for (let a = a0 + 0.17; a < a1 - 0.1; a += 0.42) {
      const aa = a + 0.18 * (rand() - 0.5) + (Math.round((x - x0) / 5.2) % 2) * 0.21
      const xx = x + 1.4 * (rand() - 0.5)
      const p = [xx, y + (r - 0.12) * cos(aa) * flat, (r - 0.12) * sin(aa)]
      ctx.ball(30, p, [2.6, 0.16, 0.23 * r], 0xe9b5aa, [aa, 0, 0])
      ctx.ball(30, [xx + 0.3, y + (r - 0.3) * cos(aa) * flat, (r - 0.3) * sin(aa)], [0.95, 0.28, 0.45], 0x9a5272, [aa, 0, 0])
    }
}
function adventitia(ctx, { x0, x1, r, y, seed, flat = 1 }) {
  const rand = seeded(seed)
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * tau + 0.1 * rand()
    const pts = path(8, (t) => {
      const x = x0 + 1 + (x1 - x0 - 2) * t
      const aa = a + 0.06 * sin(t * 9 + i)
      return [x, y + (r + 0.05) * cos(aa) * flat, (r + 0.05) * sin(aa)]
    })
    ctx.tube(32, pts, 0.22 + 0.1 * rand(), collagen)
  }
  // Damar duvarını besleyen küçük damarlar ve sinir lifi.
  for (const [k, c, a] of [
    [0, artery, 2.2],
    [1, vein, 2.45],
    [2, 0xe6c36a, 2.0],
  ]) {
    const pts = path(14, (t) => {
      const x = x0 + 2 + (x1 - x0 - 4) * t
      const aa = a + 0.22 * sin(t * 7 + k)
      return [x, y + (r + 0.35) * cos(aa) * flat, (r + 0.35) * sin(aa)]
    })
    ctx.tube(k === 2 ? 0 : 38, pts, k === 2 ? 0.28 : 0.42, c)
    for (let j = 1; j < 5 && k < 2; j++) {
      const s = pts[j * 3]
      const aa = Math.atan2(s[2], s[1] - y)
      ctx.tube(
        38,
        [s, [s[0] + 2.5, s[1] + 1.6 * cos(aa + 0.8), s[2] + 1.6 * sin(aa + 0.8)], [s[0] + 4, s[1] + 2.4 * cos(aa + 1.2), s[2] + 2.4 * sin(aa + 1.2)]],
        [0.3, 0.22, 0.12],
        c,
      )
    }
  }
}
// Kesit yüzünde düz kas hücrelerinin çekirdekleri ve elastik lif halkaları.
function mediaFace(ctx, x, r0, r1, y, flat = 1, rings = 3) {
  const rand = seeded(Math.round(r1 * 10))
  for (let k = 0; k < rings; k++) {
    const r = r0 + ((k + 0.7) / (rings + 0.4)) * (r1 - r0)
    ctx.tube(
      33,
      path(96, (t) => {
        const a = t * tau,
          rr = r + 0.12 * sin(a * 31 + k)
        return [x + 0.06, y + rr * cos(a) * flat, rr * sin(a)]
      }),
      0.09,
      0xf3d98a,
    )
  }
  const n = Math.round(r1 * 7)
  for (let i = 0; i < n; i++)
    for (let k = 0; k < rings + 1; k++) {
      const a = ((i + 0.5 * (k % 2)) / n) * tau + 0.05 * rand()
      const r = r0 + ((k + 0.25) / (rings + 0.5)) * (r1 - r0)
      ctx.ball(31, [x + 0.08, y + r * cos(a) * flat, r * sin(a)], [0.12, 0.17, 0.5], 0x8c3d4d, [a + PI / 2, 0, 0])
    }
}

function vessels(ctx) {
  const smooth = (x, a) => 0.1 * cos(a * 13 + x * 0.35) + 0.05 * sin(x * 0.9)
  // Atardamar
  const A = { y: 25, a0: 0, a1: tau }
  layered(
    ctx,
    [
      { id: 32, color: 0xe8c2a6, x0: -58, x1: -2, r0: 12.4, r1: 15, rough: (x, a) => 0.18 * sin(a * 9 + x * 0.2) },
      { id: 31, color: muscle, x0: -58, x1: 14, r0: 8.1, r1: 12.4, rough: smooth },
      { id: 33, color: 0xf0cf73, x0: -58, x1: 24, r0: 7.55, r1: 8.1, rough: (_, a) => 0.22 * cos(a * 30) },
      { id: 30, color: 0xeab0a6, x0: -58, x1: 34, r0: 7.0, r1: 7.55 },
    ],
    A,
  )
  shell(ctx, 30, 0xeab0a6, { ...A, x0: 34, x1: 48, r0: 7.0, r1: 7.55, a0: PI, a1: tau })
  endothelium(ctx, { x0: 34, x1: 48, r: 7, y: 25, seed: 4 })
  adventitia(ctx, { x0: -58, x1: -2, r: 15, y: 25, seed: 7 })
  mediaFace(ctx, 14, 8.1, 12.4, 25)
  for (const [x, a, s] of [
    [40, PI * 1.15, 1],
    [44.5, PI * 1.6, 1.05],
    [38, PI * 1.8, 0.95],
  ])
    redCell(ctx, 43, [x, 25 + 3.4 * cos(a), 3.4 * sin(a)], s * 0.9, [a, 0.4, 0.2], rbc)
  ctx.pin(32, [-30, 38.5, 6])
  ctx.pin(31, [8, 34.5, 5])
  ctx.pin(33, [20, 32.8, 2.5])
  ctx.pin(30, [42, 21.5, -5.6])
  ctx.pin(38, [-24, 25 + 15.3 * cos(2.2), 15.3 * sin(2.2)])

  // Toplardamar: geniş, hafif basık iç boşluk, ince orta tabaka, kalın dış tabaka ve kapakçık.
  const V = { y: -10, flat: 0.82 }
  layered(
    ctx,
    [
      { id: 32, color: 0xe3c1a8, x0: -58, x1: 2, r0: 10.9, r1: 14.2, rough: (x, a) => 0.24 * sin(a * 7 + x * 0.25) },
      { id: 31, color: 0xd99486, x0: -58, x1: 14, r0: 9.85, r1: 10.9, rough: smooth },
      { id: 30, color: 0xe2afa9, x0: -58, x1: 22, r0: 9.4, r1: 9.85 },
    ],
    V,
  )
  shell(ctx, 30, 0xe2afa9, { ...V, x0: 22, x1: 54, r0: 9.4, r1: 9.85, a0: PI, a1: tau })
  endothelium(ctx, { x0: 22, x1: 54, r: 9.4, y: -10, flat: 0.82, seed: 9 })
  adventitia(ctx, { x0: -58, x1: 2, r: 14.2, y: -10, seed: 11, flat: 0.82 })
  mediaFace(ctx, 14, 9.85, 10.9, -10, 0.82, 1)
  // Kapakçığın iki cebi kalbe doğru (sağa) açılır. Kesit düzlemi iki cebi de ortadan böler.
  const xv = 40
  for (const s of [1, -1])
    ctx.mesh(
      34,
      grid(28, 24, (u, v) => {
        const phi = (v * PI) / 2 // arka komisürden cebin ortasına (üst ya da alt)
        const a = 1.5 * PI + s * phi
        const base = xv - 10 * sin(phi)
        const x = base + u * (xv + 1.5 - base)
        const r = 9.35 * (1 - u * 0.94 * sin(phi) ** 0.8) - 0.2 * u * (1 - u)
        return [x, -10 + r * cos(a) * 0.82, r * sin(a)]
      }),
      0xefb7ae,
    )
  for (const [x, a] of [
    [28, PI * 1.25],
    [49, PI * 1.5],
  ])
    redCell(ctx, 43, [x, -10 + 4 * cos(a), 4 * sin(a)], 0.95, [a, 0.6, 0], 0x8e2d3f)
  ctx.pin(34, [36, -4.5, -3])

  // Kılcal damar: tek katlı endotel. Alyuvar ancak tek sıra geçer.
  const C = { y: -40 }
  shell(ctx, 35, 0xe5a9a0, { ...C, x0: -58, x1: 12, r0: 3.4, r1: 3.9, rough: (x, a) => 0.08 * cos(a * 3 + x * 0.6) })
  shell(ctx, 35, 0xe5a9a0, { ...C, x0: 12, x1: 52, r0: 3.4, r1: 3.9, a0: PI, a1: tau })
  for (const x of [-40, -18, 22, 40]) ctx.ball(35, [x, -40 + 3.9, 0.4], [2.1, 0.5, 1.4], 0x9a5272)
  for (const [x, rot] of [
    [26, 0.25],
    [38, -0.2],
  ])
    redCell(ctx, 43, [x, -40, -0.15], 0.78, [0, PI / 2 + rot, 0], rbc)
  ctx.pin(35, [-6, -36.3, 1])
  ctx.pin(43, [26, -40, -0.4])
}

// Kılcal ağ: atardamarcık, kılcal damarlar, toplardamarcık ve aralarındaki doku.
function capillaryBed(ctx) {
  const rand = seeded(21)
  const cols = 7,
    rows = 5
  const node = []
  for (let i = 0; i <= cols; i++) {
    node.push([])
    for (let j = 0; j < rows; j++) {
      const x = -36 + (72 * i) / cols + (i && i < cols ? 4 * (rand() - 0.5) : 0)
      const y = -22 + (44 * j) / (rows - 1) + 3 * (rand() - 0.5)
      const z = 3 * sin(i * 1.3 + j) + 1.5 * (rand() - 0.5)
      node[i].push([x, y, z])
    }
  }
  // Her alyuvar, duvarı çizen eğrilerin merkezini izler.
  const tracks = Array.from({ length: rows }, () => new T.CurvePath())
  const capillary = (a, b, k, wobble) => {
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + wobble, (a[2] + b[2]) / 2 + 2 * (rand() - 0.5)]
    const points = [a, mid, b]
    finish(ctx.tube(35, points, 0.95, oxygen(k)), "membrane", 0.42)
    return new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
  }
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const k = (i + 0.5) / cols
      tracks[j].add(capillary(node[i][j], node[i + 1][j], k, 2 * (rand() - 0.5)))
      if (j < rows - 1 && (i + j) % 2 === 0) capillary(node[i][j], node[i + 1][j + 1], k, 1.5 * (rand() - 0.5))
      if (j < rows - 1 && i % 3 === 1) capillary(node[i][j], node[i][j + 1], k, 0)
    }
  for (let j = 0; j < rows; j++) {
    for (let i = 1; i < cols; i++) finish(ctx.ball(35, node[i][j], 0.95, oxygen(i / cols)), "membrane", 0.35)
    ctx.ball(35, node[0][j], 1.05, oxygen(0))
    ctx.ball(35, node[cols][j], 1.05, oxygen(1))
  }
  // Atardamarcık ve toplardamarcık, kılcal ağın iki ucundaki dallarla.
  const feed = path(24, (t) => [-62 + 26 * t, 14 - 14 * t * t + 3 * sin(t * 3), -2 + 3 * t])
  ctx.tube(36, feed, [3.1, 2.9, 2.6, 2.2], artery)
  for (let t = 0.08; t < 0.96; t += 0.075) {
    const p = feed[Math.round(t * 24)]
    ctx.ring(36, p, 2.85 - t * 0.6, 0.38, 0xd27b72, [0, PI / 2 + 0.2 * sin(t * 30), 0])
  }
  const drain = path(24, (t) => [36 + 28 * t, -12 * t * t + 2 * sin(t * 3), 1 - 4 * t])
  ctx.tube(37, drain, [2.6, 3.0, 3.5, 3.9], vein)
  for (let j = 0; j < rows; j++) {
    const end = feed[24]
    ctx.tube(36, [end, [end[0] + 0.5, (end[1] + node[0][j][1]) / 2, (end[2] + node[0][j][2]) / 2], node[0][j]], [1.9, 1.4, 1.05], artery)
    const start = drain[0]
    ctx.tube(37, [node[cols][j], [start[0] - 0.4, (start[1] + node[cols][j][1]) / 2, (start[2] + node[cols][j][2]) / 2], start], [1.05, 1.6, 2.4], vein)
  }
  // Doku hücreleri ağın arkasında yer alır.
  tissueCells(ctx, 40, {
    x0: -34,
    x1: 34,
    y0: -24,
    y1: 24,
    z0: -13,
    z1: -10,
    n: 26,
    seed: 5,
    size: 5.4,
  })
  // Lenf kılcalı: ağın içinden başlar, kör uçludur ve aşağı doğru toplanır.
  lymphCapillary(
    ctx,
    41,
    path(16, (t) => [-18 + 50 * t, 4 - 30 * t * t + 3 * sin(t * 5), 8 + 0.6 * sin(t * 4)]),
    2.1,
    { open: 0.6 },
  )
  // Tek sıra hâlinde ilerleyen alyuvarlar oksijen bıraktıkça koyulaşır.
  const axis = new T.Vector3(0, 0, 1)
  const from = new T.Color(rbc).convertLinearToSRGB(),
    to = new T.Color(0x6b2c4a).convertLinearToSRGB()
  for (const r of [1, 2, 3]) {
    const track = tracks[r]
    const cellsOn = Array.from({ length: 5 }, () => redCell(ctx, 43, node[0][r], 0.205))
    ctx.animate((t) =>
      cellsOn.forEach((m, i) => {
        const u = (t + i / 5 + r * 0.07) % 1
        track.getPoint(u, m.position)
        m.quaternion.setFromUnitVectors(axis, track.getTangent(u))
        const k = Math.min(1, Math.max(0, (m.position.x + 34) / 68))
        m.userData.pigment.copy(from).lerp(to, k)
        m.scale.setScalar(Math.max(0.001, Math.min(1, u * 20, (1 - u) * 20)))
      }),
    )
  }
  // Doku sıvısı: ağı ve hücreleri saran ince, saydam katman.
  const fluid = ctx.box(39, [0, 0, -4], [80, 60, 31], 0xbfe0e6)
  finish(fluid, "water", 0.12)
  ctx.pin(39, [-30, 25, 7])
  ctx.pin(36, [-50, 11, -1])
  ctx.pin(37, [52, -5, -2])
  ctx.pin(35, [node[3][2][0] + 4, node[3][2][1], node[3][2][2]])
  ctx.pin(41, [-15, 4.5, 8])
  ctx.pin(43, tracks[2].getPoint(0.34).toArray())
  ctx.pin(40, [10, 16, -8])
}

// Klasik Starling modeli: kan basıncı 32 → 15 mmHg, plazma proteinlerinin ozmotik basıncı 22 mmHg.
const pressure = (t) => 32 - 17 * t
const oncotic = 22
function exchange(ctx) {
  const r = 7.4
  // Endotel hücreleri, aralarında dar yarıklar bırakan eğri plakalar.
  for (let i = 0; i < 6; i++) {
    const x0 = -56 + i * 18.7 + 0.35,
      x1 = x0 + 18
    const k = (i + 0.5) / 6
    shell(ctx, 35, k < 0.5 ? 0xe7aaa0 : 0xd9a3ae, {
      x0,
      x1,
      r0: r,
      r1: r + 0.75,
      a0: PI + 0.04,
      a1: tau - 0.04,
      rough: (x, a) => 0.25 * Math.exp(-(((x - (x0 + x1) / 2) / 4) ** 2)) * Math.exp(-(((a - 1.5 * PI) / 0.4) ** 2)),
    })
    ctx.ball(35, [(x0 + x1) / 2, -0.4, -(r + 0.55)], [3.5, 1.1, 0.7], 0x9a5272)
  }
  // Bazal zar.
  shell(ctx, 35, 0xf0d5c4, { x0: -56, x1: 56, r0: r + 0.8, r1: r + 1.05, a0: PI, a1: tau })
  // Plazma proteinleri büyük oldukları için damar içinde kalır.
  const rand = seeded(13)
  for (let i = 0; i < 36; i++) {
    const a = PI + PI * rand(),
      rr = (r - 1.2) * Math.sqrt(rand())
    ctx.ball(53, [-54 + 108 * rand(), rr * cos(a), rr * sin(a) * 0.9], 0.55, protein)
  }
  for (let i = 0; i < 7; i++) {
    const x = -48 + i * 16
    redCell(ctx, 43, [x, 1.5 * sin(i * 2), -2.5], 0.85, [0.3 * i, PI / 2 + 0.25 * sin(i), 0.4], oxygen((x + 56) / 112))
  }
  // Doku hücreleri ve doku sıvısı.
  tissueCells(ctx, 40, { x0: -52, x1: 52, y0: -26, y1: -14, z0: -14, z1: 0, n: 12, seed: 8, size: 6 })
  tissueCells(ctx, 40, { x0: -52, x1: 52, y0: 14, y1: 24, z0: -14, z1: 0, n: 10, seed: 17, size: 6 })
  const fluid = ctx.box(39, [0, 0, -7], [116, 58, 18], 0xbfe0e6)
  finish(fluid, "water", 0.1)
  // Lenf kılcalı damarın altından kör uçla başlar ve fazla sıvıyı alır.
  lymphCapillary(ctx, 41, path(10, (t) => [-6 + 62 * t, -13 - 3 * t, 4 - 2 * t]), 2.6, { open: 1 })
  // Klasik modelde atardamar ucunda sıvı dışarı, toplardamar ucunda içeri geçer.
  const gaps = Array.from({ length: 5 }, (_, i) => -56 + (i + 1) * 18.7)
  for (const [i, x] of gaps.slice(0, 2).entries()) {
    stream(ctx, [[x, 0, -2], [x, -4, -6.5], [x, -6, -8], [x - 1, -9, -9], [x - 3, -17, -9]], water, 0.55, 4, i * 0.3)
    stream(ctx, [[x, 2, -2], [x + 0.5, 5, -6.8], [x + 2, 11, -9], [x + 1, 18, -10]], gas, 0.6, 3, 0.15 + i * 0.2)
    stream(ctx, [[x, 1, -1.5], [x, -5, -7], [x + 2, -12, -8], [x + 6, -19, -7]], sugar, 0.6, 3, 0.5 + i * 0.1)
  }
  for (const [i, x] of gaps.slice(3).entries()) {
    stream(ctx, [[x + 3, -17, -9], [x + 1, -9, -9], [x, -6, -8], [x, -4, -6.5], [x, 0, -2]], water, 0.55, 4, i * 0.25)
    stream(ctx, [[x - 2, 18, -10], [x - 1, 11, -9], [x, 5, -6.8], [x, 2, -2]], waste, 0.6, 3, 0.3 + i * 0.2)
  }
  // Damara dönmeyen sıvı lenf kılcalına girer.
  stream(ctx, [[gaps[2], -1, -2], [gaps[2], -6, -6], [6, -12, -2], [12, -13.5, 4], [40, -15, 3]], water, 0.5, 5, 0.1)
  // Ölçüm halkası damar boyunca ilerler.
  const gauge = ctx.ring(0, [-56, 0, 0], r + 1.6, 0.35, 0x2f4a5a, [0, PI / 2, 0])
  ctx.animate((t) => {
    gauge.position.x = -54 + 108 * t
  })
  ctx.pin(35, [-30, r + 0.2, -2])
  ctx.pin(53, [-26, -3, -3])
  ctx.pin(43, [-48, 0, -2])
  ctx.pin(39, [-46, -10, -2])
  ctx.pin(40, [20, 20, -6])
  ctx.pin(41, [30, -14.5, 3])
}

function components(ctx) {
  // Santrifüj edilmiş kan: plazma yaklaşık %55, akyuvar ve kan pulcukları %1'den az, alyuvarlar yaklaşık %45.
  const x = -44,
    h = 62,
    bottom = -31
  // Düz tabanlı tüpte kesit sabittir. Katman yüksekliği hacim payını verir.
  const layers = [
    [43, 0, 0.445, 0x8f1d24],
    [52, 0.445, 0.45, 0xf3efe4],
    [42, 0.45, 1, plasma],
  ]
  const R = 7.6
  for (const [id, a, b, c] of layers) {
    const y0 = bottom + a * h,
      y1 = bottom + b * h
    const profile = [[0, y0], [R, y0], [R, y1], [0, y1]]
    const lathe = new T.LatheGeometry(
      profile.map(([r, y]) => new T.Vector2(r, y)),
      64,
    )
    const m = ctx.mesh(id, lathe, c)
    m.position.x = x
    if (id === 42) finish(m, "solution", 0.82)
  }
  const glass = ctx.mesh(
    0,
    new T.LatheGeometry(
      [
        [0, bottom - 0.8],
        [R, bottom - 0.8],
        [R + 0.6, bottom],
        [R + 0.6, bottom + h + 12],
        [R + 1.2, bottom + h + 13],
      ].map(([r, y]) => new T.Vector2(r, y)),
      64,
    ),
    0xdfeaf0,
  )
  glass.position.x = x
  finish(glass, "glass", 0.12)
  ctx.pin(42, [x + 4, bottom + 0.75 * h, 6])
  ctx.pin(52, [x + 5, bottom + 0.448 * h, 5.5])

  // Hücreler 1 µm ≈ 1,1 birim ölçeğinde, gerçek boyut oranlarıyla.
  const s = 1.1
  const row1 = 16,
    row2 = -16
  // Alyuvarlar: biri yüzden, biri yandan görünür.
  ctx.mesh(43, disc(s), rbc).position.set(-18, row1, 0)
  const side = ctx.mesh(43, disc(s), 0xa52a2e)
  side.position.set(-18, row1 - 12, 0)
  side.rotation.set(PI / 2 - 0.25, 0, 0)
  const stack = ctx.group()
  for (let i = 0; i < 4; i++) {
    const m = ctx.mesh(43, disc(s * 0.9), 0xb12f31, stack)
    m.position.set(i * 2.45, 0, 0)
    m.rotation.set(0, PI / 2 - 0.25, 0)
  }
  stack.position.set(-23, row1 - 22, 0)
  ctx.pin(43, [-18, row1, 1])

  const cell = (id, p, r, color, alpha = 0.32) => {
    const m = ctx.mesh(
      id,
      grid(40, 56, (u, v) => {
        const b = (u - 0.5) * PI,
          a = v * tau
        const k = r * (1 + cos(b) * (0.035 * sin(5 * a + 3 * b) + 0.02 * cos(9 * a)))
        return [p[0] + k * cos(b) * cos(a), p[1] + k * sin(b), p[2] + k * cos(b) * sin(a)]
      }),
      color,
    )
    finish(m, "cell", alpha)
    return m
  }
  const granules = (id, p, r, n, size, color, seed) => {
    const rand = seeded(seed)
    for (let i = 0; i < n; i++) {
      const u = rand() * 2 - 1,
        a = rand() * tau,
        rr = r * (0.35 + 0.6 * Math.cbrt(rand()))
      const q = Math.sqrt(1 - u * u)
      ctx.ball(id, [p[0] + rr * q * cos(a), p[1] + rr * u, p[2] + rr * q * sin(a)], size * (0.75 + 0.5 * rand()), color)
    }
  }
  const lobes = (id, points, radius, color) => {
    points.forEach((p, i) => {
      ctx.ball(id, p, [radius * 1.1, radius * 0.85, radius * 0.75], color, [0, 0, i])
      if (i) ctx.tube(id, [points[i - 1], p], radius * 0.28, color)
    })
  }
  // Nötrofil: 12 µm, 3–5 loblu çekirdek, ince soluk granüller.
  let p = [2, row1, 0]
  cell(44, p, 6 * s, 0xf1d6de)
  lobes(44, [[-3.6, 2], [-1.2, 3.2], [1.6, 1.4], [3.2, -1.8]].map(([a, b]) => [p[0] + a, p[1] + b, p[2]]), 1.9, 0x6a3f8a)
  granules(44, p, 5.2, 70, 0.22, 0xd9a8c4, 31)
  ctx.pin(44, [p[0], p[1] - 3, 3])
  // Eozinofil: 13 µm, iki loblu çekirdek, iri turuncu-kırmızı granüller.
  p = [22, row1, 0]
  cell(45, p, 6.4 * s, 0xf6e0dc)
  lobes(45, [[-2.6, 1.2], [2.6, 1.2]].map(([a, b]) => [p[0] + a, p[1] + b, p[2]]), 2.3, 0x5d3c86)
  granules(45, p, 5.8, 120, 0.5, 0xe0603e, 41)
  ctx.pin(45, [p[0] + 3, p[1] - 3.5, 3])
  // Bazofil: 11 µm, koyu mor granüller çekirdeği örter.
  p = [42, row1, 0]
  cell(46, p, 5.5 * s, 0xe4d6ea)
  lobes(46, [[-2.2, 0.5], [0.6, 1.8], [2.4, -0.6]].map(([a, b]) => [p[0] + a, p[1] + b, p[2]]), 1.8, 0x5f4a8e)
  granules(46, p, 5, 70, 0.55, 0x3a2266, 51)
  ctx.pin(46, [p[0], p[1] - 3.5, 3.5])
  // Lenfosit: 8 µm, çekirdek hücreyi büyük ölçüde doldurur.
  p = [2, row2, 0]
  cell(47, p, 4.1 * s, 0xc9d9ee, 0.45)
  ctx.mesh(
    47,
    grid(32, 48, (u, v) => {
      const b = (u - 0.5) * PI,
        a = v * tau
      const k = 3.6 * (1 + 0.04 * sin(4 * a + b) * cos(b))
      return [p[0] + 0.3 + k * cos(b) * cos(a), p[1] + 0.2 + k * sin(b), p[2] + k * cos(b) * sin(a)]
    }),
    0x463c8c,
  )
  ctx.pin(47, [p[0], p[1] + 2, 4])
  // Monosit: 17 µm, böbrek biçimli çekirdek, gri-mavi sitoplazma.
  p = [24, row2, 0]
  cell(48, p, 8.6 * s, 0xd6dbe8, 0.3)
  // Böbrek biçimli çekirdek: bir yanı çökük, kalın bir mercimek.
  ctx.mesh(
    48,
    grid(36, 56, (u, v) => {
      const b = (u - 0.5) * PI,
        a = v * tau
      const dent = 1 - 0.42 * Math.exp(-(((a - PI * 1.55) / 0.55) ** 2)) * cos(b) ** 2
      const r = 5.2 * dent
      return [p[0] - 0.8 + r * cos(b) * cos(a), p[1] + 0.6 + 0.72 * r * cos(b) * sin(a), p[2] + 2.3 * sin(b)]
    }),
    0x5a4c94,
  )
  granules(48, p, 8, 30, 0.18, 0xbca7cf, 61)
  ctx.pin(48, [p[0] - 4, p[1] + 4, 4])
  // Kan pulcukları: 2–3 µm, çekirdeksiz hücre parçaları.
  const rand = seeded(71)
  for (let i = 0; i < 5; i++) {
    const q = [42 + 7 * cos(i * 1.3), row2 + 5 * sin(i * 2.1), 0]
    ctx.ball(49, q, [1.5, 0.55, 1.2].map((v) => v * s * (0.8 + 0.4 * rand())), 0xc993b9, [rand(), rand(), rand()])
    for (let j = 0; j < 4; j++) ctx.ball(49, [q[0] + 0.6 * cos(j * 1.7), q[1] + 0.15, q[2] + 0.6 * sin(j * 1.7)], 0.22, 0x7e3d7d)
  }
  ctx.pin(49, [42, row2, 1])
}

// Pıhtılaşma: damar daralması → kan pulcuğu tıkacı → fibrin ağı.
const phase = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)))
function clot(ctx) {
  const wallGroup = ctx.group()
  const R = 16
  // Dış tabaka sağlam kalır. Yırtık iç ve orta tabakadadır, alttaki kollajen açığa çıkar.
  shell(ctx, 32, 0xe8c2a6, { x0: -50, x1: 50, r0: R + 4.2, r1: R + 6.4, a0: PI, a1: tau }, wallGroup)
  for (const [id, c, r0, r1] of [
    [30, 0xeab0a6, R, R + 0.6],
    [31, muscle, R + 0.6, R + 4.2],
  ]) {
    for (const [a0, a1] of [
      [PI, 1.62 * PI - 0.42],
      [1.62 * PI + 0.42, tau],
    ])
      shell(ctx, id, c, { x0: -50, x1: 50, r0, r1, a0, a1 }, wallGroup)
    for (const [x0, x1] of [
      [-50, -7],
      [7, 50],
    ])
      shell(ctx, id, c, { x0, x1, r0, r1, a0: 1.62 * PI - 0.42, a1: 1.62 * PI + 0.42 }, wallGroup)
  }
  // Yırtıkta açığa çıkan kollajen lifleri.
  const rand = seeded(91)
  for (let i = 0; i < 14; i++) {
    const a = 1.62 * PI + 0.75 * (rand() - 0.5),
      x = 12 * (rand() - 0.5)
    const pts = path(8, (t) => {
      const rr = R + 4.3 - 4.6 * t
      const aa = a + 0.1 * sin(t * 8 + i)
      return [x + 5 * (t - 0.5) * sin(i), rr * cos(aa), rr * sin(aa)]
    })
    ctx.tube(51, pts, 0.32, collagen, wallGroup)
  }
  const site = new T.Vector3(0, (R - 1) * cos(1.62 * PI), (R - 1) * sin(1.62 * PI))
  // 1. Damar daralması: düz kas kasılır, çap küçülür.
  ctx.animate((t) => {
    const k = 1 - 0.14 * phase(t, 0, 0.22) + 0.04 * phase(t, 0.85, 1)
    wallGroup.scale.set(1, k, k)
  })
  // 2. Kan pulcukları yırtığa yapışır, uzantılar çıkararak birbirine tutunur.
  const plateletHome = []
  for (let i = 0; i < 18; i++) {
    const a = 1.62 * PI + 0.55 * (rand() - 0.5),
      rr = R - 1.6 - 4.5 * rand()
    plateletHome.push(new T.Vector3(9 * (rand() - 0.5), rr * cos(a), rr * sin(a)))
  }
  plateletHome.forEach((home, i) => {
    const g = ctx.group()
    ctx.ball(49, [0, 0, 0], [1.7, 0.6, 1.4], 0xc993b9, null, g)
    const spikes = ctx.group(g)
    for (let j = 0; j < 7; j++) {
      const a = (j / 7) * tau + i
      ctx.tube(49, [[0, 0, 0], [2.4 * cos(a), 0.4 * sin(j * 3), 2.2 * sin(a)], [3.4 * cos(a + 0.2), 0.2, 3 * sin(a + 0.2)]], [0.35, 0.18, 0.06], 0xb878a8, spikes)
    }
    const start = new T.Vector3(-48, 4 * sin(i), -6 + 6 * cos(i * 1.7))
    ctx.animate((t) => {
      const k = phase(t, 0.18 + 0.012 * i, 0.42 + 0.012 * i)
      g.position.lerpVectors(start, home, k * k * (3 - 2 * k))
      g.rotation.set(i, i * 0.5 + t * 2 * (1 - k), 0)
      show(g, k > 0)
      const on = phase(k, 0.75, 1)
      spikes.scale.setScalar(Math.max(0.001, on))
      g.scale.setScalar(Math.max(0.001, Math.min(1, phase(t, 0.16 + 0.012 * i, 0.2 + 0.012 * i))))
      g.position.multiply(wallGroup.scale)
    })
  })
  // 3. Fibrin iplikleri tıkacın üzerinde ağ örer, alyuvarları yakalar.
  for (let i = 0; i < 34; i++) {
    const a = 1.62 * PI + 0.9 * (rand() - 0.5),
      b = 1.62 * PI + 0.9 * (rand() - 0.5)
    const point = (angle, r) => [16 * (rand() - 0.5), r * cos(angle), r * sin(angle)]
    const p0 = point(a, R - 1.5 - 7 * rand())
    const p1 = point(b, R - 2 - 8 * rand())
    const g = ctx.group(wallGroup)
    g.position.set(...p0)
    const d = p1.map((v, k) => v - p0[k])
    ctx.tube(50, [[0, 0, 0], [d[0] * 0.5 + rand() - 0.5, d[1] * 0.5 + rand() - 0.5, d[2] * 0.5], d], 0.16, 0xf2e2a2, g)
    ctx.animate((t) => {
      const k = phase(t, 0.55 + 0.008 * i, 0.82 + 0.004 * i)
      g.scale.setScalar(Math.max(0.001, k))
      show(g, k > 0)
    })
  }
  // Ağa takılan alyuvarlar ve akmaya devam edenler.
  for (let i = 0; i < 7; i++) {
    const a = 1.62 * PI + 0.25 * sin(i * 2),
      rr = 9 + 1.4 * cos(i * 2)
    const m = redCell(ctx, 43, [-7.5 + i * 2.5, rr * cos(a), rr * sin(a)], 0.78, [0.3 * sin(i), PI / 2 + 0.25 * cos(i), 0], rbc)
    const home = m.position.clone()
    ctx.animate((t) => {
      const k = phase(t, 0.62 + 0.03 * i, 0.72 + 0.03 * i)
      m.scale.setScalar(Math.max(0.001, k))
      show(m, k > 0)
      m.position.copy(home).multiply(wallGroup.scale)
    })
  }
  for (let i = 0; i < 6; i++) {
    const m = redCell(ctx, 43, [0, 0, 0], 0.95, [i, 0.5 * i, 0], rbc)
    const y = -5 + 2.5 * sin(i * 2.3),
      z = -3 + 2 * cos(i * 2.45)
    ctx.animate((t) => {
      const u = (t * 1.6 + i / 6) % 1
      m.position.set(-48 + 96 * u, y * wallGroup.scale.y, z * wallGroup.scale.z)
      m.scale.setScalar(Math.max(0.001, Math.min(1, u * 15, (1 - u) * 15)))
    })
  }
  ctx.pin(51, [0, (R + 2) * cos(1.62 * PI), (R + 2) * sin(1.62 * PI)])
  ctx.pin(49, site.clone().multiplyScalar(0.8).toArray())
  ctx.pin(50, site.clone().multiplyScalar(0.62).toArray())
  ctx.pin(30, [-30, (R + 0.3) * cos(1.2 * PI), (R + 0.3) * sin(1.2 * PI)])
  ctx.pin(31, [-38, (R + 2.4) * cos(1.95 * PI), (R + 2.4) * sin(1.95 * PI)])
  ctx.pin(32, [36, (R + 6.3) * cos(1.05 * PI), (R + 6.3) * sin(1.05 * PI)])
}

export default {
  parts: [
    [1, "Aort", "Aorta", trunk, "Sol karıncıktan çıkan en büyük atardamardır. Yay yaparak göğüs ve karın boyunca iner, vücut dolaşımının bütün atardamarları ondan ayrılır.", "Aort yayından boyna ve kollara giden dalları bul."],
    [2, "Ortak şah atardamarları", "Arteriae carotides communes", trunk, "Boynun iki yanında yükselir, başı ve beyni besleyen iç ve dış dallara ayrılırlar. Sağ ortak şah atardamarı, burada aynı renkle gösterilen kol-baş atardamarından çıkar.", "Boynunda nabzını hissettiğin damar budur."],
    [3, "Köprücük altı atardamarı", "Arteria subclavia", trunk, "Köprücük kemiğinin altından geçerek kola uzanır. Beyne giden omur atardamarını da verir.", "Sağda kol-baş atardamarından, solda doğrudan aort yayından çıkar."],
    [4, "Kol atardamarları", "Arteria axillaris, brachialis, radialis et ulnaris", trunk, "Koltuk altı, kol, döner ve dirsek atardamarları kanı omuzdan parmaklara kadar götürür.", "Bilekten nabız, başparmak tarafındaki döner (radial) atardamardan alınır."],
    [5, "Kalça atardamarları", "Arteriae iliacae", trunk, "Karın aortu bel hizasında sağ ve sol ortak kalça atardamarlarına ayrılır. Bunlar leğen organlarına ve bacağa kan götürür.", "Aortun alt ucundaki çatallanmayı bul."],
    [6, "Bacak atardamarları", "Arteriae femoralis, poplitea et tibiales", trunk, "Uyluk atardamarı diz arkasında diz arkası atardamarına, oradan ön ve arka kaval kemiği atardamarlarına devam eder.", "Kasıkta uyluk atardamarının nabzı hissedilebilir."],
    [7, "Böbrek atardamarı", "Arteria renalis", trunk, "Karın aortundan doğrudan ayrılır. Dinlenirken kalbin pompaladığı kanın yaklaşık beşte biri böbreklere gider.", "Kısa ve kalın olması, böbreğe yüksek basınçla kan ulaşmasını sağlar."],
    [8, "Akciğer atardamarı", "Truncus pulmonalis et arteriae pulmonales", trunk, "Sağ karıncıktan çıkar ve oksijeni az kanı akciğerlere taşır. Kalpten kan götürdüğü için atardamardır.", "Atardamar olduğu hâlde oksijeni az kan taşıdığı için mavi boyandı."],
    [9, "Üst ana toplardamar", "Vena cava superior", trunk, "Baş, boyun ve kollardan gelen oksijeni az kanı sağ kulakçığa getirir.", "Kalbin hemen üstünde, aortun sağında yer alır."],
    [10, "Alt ana toplardamar", "Vena cava inferior", trunk, "Karın, leğen ve bacaklardan gelen kanı sağ kulakçığa getirir. Vücudun en kalın toplardamarıdır.", "Karın aortunun sağında ona paralel uzanır."],
    [11, "İç şah ve kol-baş toplardamarları", "Vena jugularis interna et vena brachiocephalica", trunk, "İç şah toplardamarı beyin, yüz ve boyundan gelen kanı toplar. Köprücük altı toplardamarıyla birleşerek kol-baş toplardamarını oluşturur.", "Ortak şah atardamarının yanında aşağı iner."],
    [12, "Kol toplardamarları", "Venae membri superioris", trunk, "Derin toplardamarlar atardamarlara eşlik eder. Deri altındaki yüzeysel toplardamarlar kolun iki yanından yükselir.", "Kan tahlilinde kan, dirsek içindeki yüzeysel toplardamardan alınır."],
    [14, "Bacak toplardamarları", "Vena femoralis, poplitea et venae iliacae", trunk, "Bacaktan gelen kanı yerçekimine karşı yukarı taşır. Kapakçıklar ve çevredeki kasların sıkıştırması kanın geri kaçmasını önler.", "Yürürken baldır kasları bu damarları pompa gibi sıkar."],
    [15, "Safen toplardamarları", "Venae saphenae magna et parva", trunk, "Bacağın deri altındaki yüzeysel toplardamarlarıdır. Büyük safen toplardamarı ayak bileğinden kasığa kadar uzanır.", "Kapakçıkları yetersiz kalırsa toplardamar genişler ve varis oluşabilir."],
    [16, "Kapı toplardamarı", "Vena portae hepatis", trunk, "Mide, bağırsaklar ve dalaktan gelen, sindirilmiş besinlerce zengin kanı kalbe değil karaciğere taşır.", "Karaciğerin içinde yeniden kılcallara ayrılır."],
    [17, "Akciğer toplardamarları", "Venae pulmonales", trunk, "Akciğerlerden oksijence zengin kanı sol kulakçığa getirir. Kalbe kan getirdikleri için toplardamardır.", "Toplardamar oldukları hâlde oksijeni bol kan taşıdıkları için kırmızı boyandı."],
    [18, "Böbrek toplardamarı", "Vena renalis", trunk, "Böbrekte süzülüp düzenlenmiş kanı alt ana toplardamara taşır.", "Sol böbrek toplardamarı aortun önünden geçtiği için daha uzundur."],
    [19, "Kalp", "Cor", trunk, "Kanı damarlara pompalayan kas organıdır. Sağ tarafı akciğer dolaşımına, sol tarafı vücut dolaşımına kan gönderir.", "Odacıkları ve kapakçıkları kalp modelinde incele."],
    [20, "Organ ve kas atardamarları", "Arteriae", trunk, "Ana atardamarlardan ayrılan dallar organlara ve kaslara girer. Dallandıkça çapları küçülür, sonunda atardamarcıklara ayrılır.", "Beyni, karaciğeri ve kalbi saran ince dalları bul."],
    [21, "Organ ve kas toplardamarları", "Venae", trunk, "Kılcal ağlardan gelen kan giderek kalınlaşan toplardamarlarda birleşir ve kalbe döner.", "Toplardamarlar çoğu yerde atardamarlarla yan yana uzanır."],
    [30, "İç tabaka", "Tunica intima", wall, "Damarın iç yüzünü döşeyen tek katlı yassı endotel ve altındaki ince bağ dokusudur. Kaygan yüzeyi kanın pürüzsüz akmasını sağlar.", "Uzun eksenleri kan akışı yönünde dizilen endotel hücrelerini bul."],
    [31, "Orta tabaka", "Tunica media", wall, "Halka biçimli düz kas hücreleri ve elastik liflerden oluşur. Atardamarda kalın, toplardamarda incedir. Kasılıp gevşeyerek damar çapını değiştirir.", "Kesit yüzündeki kas hücresi çekirdeklerini say."],
    [32, "Dış tabaka", "Tunica externa", wall, "Kollajenden zengin bağ dokusudur. Damarı çevre dokuya bağlar. Toplardamarda en kalın katmandır.", "Boyuna uzanan kollajen liflerini izle."],
    [33, "Elastik zar", "Membrana elastica interna", wall, "Atardamarda iç ve orta tabaka arasındadır. Kalbin her atımında gerilip geri toplanarak basınç dalgasını yumuşatır.", "Kesitte dalgalı görünür. Toplardamarda belirgin değildir."],
    [34, "Toplardamar kapakçığı", "Valvula venosa", wall, "İç tabakanın cep biçimli iki kıvrımıdır. Kan kalbe doğru akarken açılır, geri akmaya başlayınca dolup kapanır.", "Ceplerin hangi yöne açıldığına bakarak kanın akış yönünü bul."],
    [35, "Kılcal damar", "Vas capillare", wall, "Duvarı yalnız endotel ve bazal zardan oluşur. Çapı 5–10 µm kadardır, alyuvarlar tek sıra hâlinde geçer. Madde alışverişi burada olur.", "İnce duvar, maddelerin kısa yoldan geçmesini sağlar."],
    [36, "Atardamarcık", "Arteriola", bed, "Atardamarların dokuya giren en ince dallarıdır. Halka kasları kasılınca kılcal ağa giden kan azalır.", "Halka biçimli düz kas hücrelerini bul."],
    [37, "Toplardamarcık", "Venula", bed, "Kılcal damarların birleşmesiyle oluşur ve kanı toplardamarlara iletir.", "Çapı kılcallardan büyük, duvarı atardamarcıktan incedir."],
    [38, "Damar duvarı damarları", "Vasa vasorum", wall, "Kalın damar duvarının dış katmanlarını besleyen küçük atardamar ve toplardamarlardır.", "Büyük damarların kendi kılcalları dış tabakada bulunur."],
    [39, "Doku sıvısı", "Liquor interstitialis", bed, "Hücrelerin arasını dolduran sıvıdır. Kılcal damardan süzülür, besin ve oksijen hücrelere bu sıvı içinden ulaşır. Fazlası birikirse ödem oluşur.", "Plazma proteinlerinin azalması dokuda sıvı birikmesine yol açabilir."],
    [40, "Doku hücresi", "Cellula", bed, "Kılcal damarlardan gelen oksijen ve besini kullanır, karbondioksit ve atıkları doku sıvısına verir.", "Kılcal ağ ile hücreler arasındaki kısa mesafe difüzyonu kolaylaştırır."],
    [41, "Lenf kılcalı", "Vas lymphocapillare", bed, "Ucu kapalıdır. Birbirinin üzerine binen endotel hücreleri, kana dönmeyen doku sıvısının içeri girmesine izin verir.", "Lenf sistemi modelinde bu sıvının toplardamarlara dönüşünü izle."],
    [42, "Plazma", "Plasma sanguinis", blood, "Kan hacminin yaklaşık %55'ini oluşturan sarımsı sıvıdır. Büyük bölümü sudur. Proteinler, tuzlar, besinler, hormonlar, gazlar ve atıklar taşır.", "Albümin gibi büyük proteinler damarda kalarak suyu geri çeker."],
    [43, "Alyuvar", "Erythrocytus", blood, "Ortası iki yandan çökük, çekirdeksiz bir disktir. Hemoglobini sayesinde oksijen ve bir kısım karbondioksit taşır. Kan hacminin yaklaşık %40–45'ini oluşturur.", "Çukur yüzey, hücrenin hacmine göre yüzeyini büyütür."],
    [44, "Nötrofil", "Granulocytus neutrophilus", blood, "En çok bulunan akyuvardır. 3–5 loblu çekirdeği vardır. Enfeksiyon bölgesine ilk ulaşır, bakterileri içine alarak yok eder.", "Lobların ince köprülerle bağlandığına dikkat et."],
    [45, "Eozinofil", "Granulocytus eosinophilus", blood, "İki loblu çekirdeği ve turuncu-kırmızı boyanan iri granülleri vardır. Parazitlere karşı savunmada ve alerjik tepkilerde görev alır.", "Granüllerin boyutunu nötrofilinkilerle karşılaştır."],
    [46, "Bazofil", "Granulocytus basophilus", blood, "En az bulunan akyuvardır. Koyu granülleri çekirdeği örter. Histamin salgılayarak yangı ve alerjik tepkilere katılır.", "Çekirdeğin sınırını granüllerin arasından seçmeye çalış."],
    [47, "Lenfosit", "Lymphocytus", blood, "Yuvarlak çekirdeği hücrenin büyük bölümünü doldurur. B ve T lenfositler belirli bir antijeni tanıyarak özgül bağışıklığı sağlar.", "Çekirdeğin çevresindeki ince sitoplazma kuşağını bul."],
    [48, "Monosit", "Monocytus", blood, "En büyük akyuvardır, çekirdeği böbrek biçimlidir. Kandan dokuya geçince makrofaja dönüşür.", "Boyunu alyuvarla karşılaştır."],
    [49, "Kan pulcuğu", "Thrombocytus", blood, "Kemik iliğindeki dev hücrelerden kopan çekirdeksiz hücre parçalarıdır. Damar zedelenince yapışıp tıkaç oluşturur ve pıhtılaşmayı başlatır.", "Etkinleşince yuvarlak diskten uzantılı bir biçime geçer."],
    [50, "Fibrin ağı", "Fibrinum", blood, "Plazmadaki çözünür fibrinojen, pıhtılaşmanın son adımında trombin etkisiyle çözünmez fibrin ipliklerine dönüşür. Ağ, kan hücrelerini tutarak pıhtıyı sağlamlaştırır.", "İpliklerin arasına takılan alyuvarlar pıhtıya kırmızı rengini verir."],
    [51, "Kollajen lifleri", "Fibrae collagenosae", wall, "Zedelenen damar duvarında açığa çıkar. Kan pulcukları bu liflere tutunarak etkinleşir.", "Sağlam damarda endotel bu lifleri kandan ayırır."],
    [53, "Plazma proteinleri", "Proteina plasmatis", blood, "Albümin gibi büyük proteinlerin çoğu kılcal damarda kalır ve plazmanın kolloid ozmotik basıncına katkıda bulunur.", "Sarı proteinleri damar duvarından geçen küçük taneciklerle karşılaştır."],
    [52, "Akyuvar ve kan pulcuğu tabakası", "Leucocyti et thrombocyti", blood, "Santrifüjde plazma ile alyuvarlar arasında kalan ince beyaz tabakadır. Kan hacminin %1'inden azını oluşturur.", "Akyuvarlar alyuvarlardan büyük ama sayıca çok azdır."],
  ],
  sources: [
    ...references,
    "Biyotik 2026 · 11. sınıf Föy 8, s. 2–5, 18–19 · Föy 7, s. 8",
    ["Evans ve Fung (1972) · Alyuvarın biçim ölçümleri", "https://doi.org/10.1016/0026-2862(72)90016-1"],
    ["OpenStax · Kan damarlarının yapısı ve işlevi", "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-1-structure-and-function-of-blood-vessels"],
    ["OpenStax · Kılcal alışveriş", "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-3-capillary-exchange"],
    ["OpenStax · Pıhtılaşma", "https://openstax.org/books/anatomy-and-physiology-2e/pages/18-5-hemostasis"],
    ["Levick ve Michel (2010) · Mikrodamar sıvı alışverişi ve düzeltilmiş Starling ilkesi", "https://pubmed.ncbi.nlm.nih.gov/20200043/"],
  ],
  views: [
    {
      name: "Damar ağacı",
      hash: "agac",
      hint: "Kırmızılar atardamar, maviler toplardamar. Akciğer damarlarında renkler ters: akciğer atardamarı oksijeni az, akciğer toplardamarları oksijeni bol kan taşır.",
      eye: [0.12, 0.05, 1],
      labels: [1, 2, 4, 6, 8, 17, 9, 10, 16, 19, 15, 7],
      draw: tree,
    },
    {
      name: "Damar duvarı",
      hash: "duvar",
      hint: "Üstte atardamar, ortada toplardamar, altta kılcal damar. Katmanlar basamak basamak açıldı. Çizimler aynı ölçekte değil.",
      eye: [0.55, 0.22, 1],
      labels: [30, 33, 31, 32, 38, 34, 35, 43],
      draw: vessels,
    },
    {
      name: "Kılcal ağ",
      hash: "kilcal",
      hint: "Atardamarcıktan gelen kan kılcal ağda dokuya oksijen bırakır ve toplardamarcıkta toplanır. Alyuvarların rengi oksijen azaldıkça koyulaşıyor.",
      eye: [0.15, 0.3, 1],
      labels: [36, 35, 37, 41, 40, 39, 43],
      motion: "Kanın kılcal ağdaki yolu",
      trackMotion: true,
      seconds: 9,
      draw: capillaryBed,
    },
    {
      name: "Madde alışverişi",
      hash: "alisveris",
      hint: "Klasik Starling modeli: atardamar ucunda kan basıncı ozmotik basınçtan büyüktür ve sıvı dokuya geçer, toplardamar ucunda tersi olur. Damara dönmeyen sıvıyı lenf kılcalı toplar.",
      eye: [0.08, 0.36, 1],
      labels: [35, 53, 43, 39, 40, 41],
      motion: "Ölçüm halkasını damar boyunca kaydır",
      seconds: 10,
      caption: (t) => {
        const bp = pressure(t),
          net = bp - oncotic
        const direction = net > 0 ? "dokuya" : "damara"
        const flow = Math.abs(net) < 0.05 ? "Net basınç ≈ 0 mmHg" : "Net " + num(Math.abs(net)) + " mmHg " + direction + " doğru"
        return "Klasik Starling modeli · Kan basıncı " + num(bp) + " mmHg · Onkotik basınç " + oncotic + " mmHg · " + flow +
          ". Çoğu dokuda süzülen sıvının büyük kısmı kana lenf yoluyla döner."
      },
      draw: exchange,
    },
    {
      name: "Kanın bileşenleri",
      hash: "bilesenler",
      hint: "Pıhtılaşması önlenip santrifüj edilen kan üç katmana ayrılır. Sağdaki hücreler birbirine göre gerçek boyut oranlarında çizildi.",
      eye: [0, 0.08, 1],
      labels: [42, 52, 43, 44, 45, 46, 47, 48, 49],
      draw: components,
    },
    {
      name: "Pıhtılaşma",
      hash: "pihti",
      hint: "Zedelenen damar önce daralır. Kan pulcukları açığa çıkan kollajene yapışıp tıkaç oluşturur. Ardından fibrin ağı tıkacı sağlamlaştırır.",
      eye: [0.2, 0.25, 1],
      labels: [30, 31, 32, 51, 49, 50, 43],
      motion: "Pıhtılaşma",
      seconds: 10,
      trackMotion: true,
      inspectAt: { 49: 0.6, 50: 1 },
      samples: [0, 1],
      caption: (t) =>
        t < 0.2
          ? "1. Damar daralması: düz kaslar kasılır, kan kaybı azalır."
          : t < 0.55
            ? "2. Kan pulcuğu tıkacı: pulcuklar kollajene yapışır, etkinleşip birbirine tutunur."
            : "3. Fibrin ağı: fibrinojen fibrine dönüşür, ağ alyuvarları yakalar ve pıhtı oluşur.",
      draw: clot,
    },
  ],
}
