import * as T from "three"
import { readAtlas, references } from "./hareket/atlas.js"
import { grid, path, tau, sin, cos, PI } from "./organ/shape.js"
import { seeded } from "./lab/kit.js"
import { finish } from "./lab/materials.js"
import { artery, vein, oxygen, shell, tissueCells, lymphCapillary, stream } from "./dolasim/doku.js"

const atlas = await readAtlas(new URL("./organ/lenf.bin", import.meta.url))
const routes = "Lenf yolları",
  organs = "Lenf organları ve kan damarları",
  tissue = "Doku ve lenf kılcalı",
  node = "Lenf düğümü",
  gut = "Yağların taşınması"
const green = 0x4f9a3a,
  deep = 0x2f6f2a,
  cortex = 0x8e78b3,
  germinal = 0xcdbde0

const tint = {
  9: 0x9b4a5e,
  10: 0xe2b49a,
  12: 0x4a7aa6,
  13: 0x4a7aa6,
  14: 0x3f6f9e,
  15: 0xc73a35,
  16: 0x3f6f9e,
  17: 0x5d87b0,
  60: 0xefe2c6,
}
const body = 0.1

// Koordinatlar milimetre, BodyParts3D gövdesinin merkezine göre: x hastanın solu, y yukarı, z ön.
const duct = [
  [-6, 225, 2],
  [-3, 300, -18],
  [0, 380, -33],
  [1, 450, -37],
  [8, 492, -35],
  [16, 527, -26],
  [22, 562, -8],
  [27, 556, 8],
  [24, 537, 16],
]
const rightDuct = [
  [-40, 552, 6],
  [-31, 548, 11],
  [-24, 539, 16],
]
const leg = (s) => [
  [s * 96, -745, 34],
  [s * 88, -560, 32],
  [s * 74, -330, 42],
  [s * 70, -110, 44],
  [s * 74, 0, 50],
  [s * 46, 82, 32],
  [s * 24, 160, 16],
  duct[0],
]
const arm = (s) => [
  [s * 272, -40, -6],
  [s * 242, 105, -18],
  [s * 200, 255, -20],
  [s * 160, 400, -6],
  [s * 128, 478, 0],
  [s * 80, 520, 10],
  duct.at(-1),
]
const head = (s) => [
  [s * 62, 800, 22],
  [s * 46, 688, 32],
  [s * 32, 620, 22],
  duct.at(-2),
]
const clusters = [
  [4, "boyun", (s) => [s * 34, 640, 18], 18, 7],
  [4, "çene altı", (s) => [s * 46, 688, 34], 10, 3],
  [5, "koltuk altı", (s) => [s * 128, 478, 2], 18, 7],
  [6, "kasık", (s) => [s * 74, 2, 50], 18, 6],
  [7, "bağırsak askısı", (s) => [s * 22, 170, 58], 26, 8],
  [8, "kalça", (s) => [s * 40, 95, 26], 10, 3],
]

function silhouette(ctx) {
  const g = ctx.group()
  g.scale.setScalar(body)
  const anchors = new Map()
  for (const [id, list] of atlas)
    for (const { geometry, center } of list) {
      const m = ctx.mesh(id, geometry, tint[id], g)
      if (id === 60) finish(m, "bone", 0.1)
      const size = geometry.attributes.position.count
      if (id !== 60 && (!anchors.has(id) || anchors.get(id).size < size)) anchors.set(id, { size, center })
    }
  for (const [id, { center }] of anchors) ctx.pin(id, center.toArray().map((v) => v * body))
  return g
}
function lymphTree(ctx, g) {
  const rand = seeded(5)
  ctx.tube(1, duct, [4, 6, 4.4, 4.4, 4.4, 4.4, 4.6, 4.6, 4.2], green, g)
  // Lenf sarnıcı: göğüs kanalının karın içindeki genişlemiş başlangıcı.
  ctx.ball(3, [-6, 228, 2], [11, 24, 10], 0x9cc26a, null, g)
  ctx.tube(2, rightDuct, 4.2, green, g)
  for (const s of [-1, 1]) {
    finish(ctx.tube(8, leg(s), [3, 3.2, 3.5, 3.8, 4, 4.2, 4.3, 4.2], green, g), "vessel", 0.72)
    const a = arm(s)
    ctx.tube(8, s > 0 ? a : [...a.slice(0, 6), rightDuct[0]], 3.2, green, g)
    ctx.tube(8, s > 0 ? head(s) : [...head(s).slice(0, 3), rightDuct[1]], 3, green, g)
    // Yüzeysel toplayıcı damarlar, kol ve bacak boyunca ana yola katılır.
    for (const [list, n] of [
      [leg(s), 4],
      [arm(s), 4],
    ])
      for (let i = 0; i < n; i++) {
        const p = list[i],
          q = list[i + 1]
        const off = (rand() - 0.5) * 30
        ctx.tube(
          8,
          [
            [p[0] + off, p[1] - 20, p[2] + 12],
            [(p[0] + q[0]) / 2 + off * 0.6, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2 + 14],
            q,
          ],
          2,
          green,
          g,
        )
      }
    // Gövdenin ön yüzünden koltuk altı ve kasık düğümlerine giden damarlar.
    for (let i = 0; i < 3; i++) {
      ctx.tube(8, [[s * (20 + 25 * i), 330 - 30 * i, 120], [s * (70 + 15 * i), 420, 70], [s * 124, 476, 6]], 2, green, g)
      ctx.tube(8, [[s * (25 + 20 * i), 170 - 20 * i, 120], [s * (55 + 8 * i), 60, 90], [s * 72, 6, 52]], 2, green, g)
    }
  }
  // Bağırsaktan gelen yağlı lenf sarnıca akar.
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * tau
    ctx.tube(8, [[34 * cos(a), 150 + 18 * sin(a), 80], [12 * cos(a), 175, 58], [-4, 220, 8]], 1.1, 0xd9cf86, g)
  }
  // Para-aortik zincir.
  const lumbar = path(5, (t) => [36 - 42 * t, 116 + 109 * t, 24 - 22 * t])
  ctx.tube(8, lumbar, 1.8, green, g)
  for (const [x, y, z] of lumbar.slice(1)) ctx.tube(8, [[x + 18, y - 18, z + 6], [x + 9, y - 5, z + 4], [x, y, z]], 1.2, green, g)
  for (const [id, , at, spread, n] of clusters)
    for (const s of id === 7 ? [1] : [-1, 1])
      for (let i = 0; i < n; i++) {
        const c = at(s)
        const p = [c[0] + spread * (rand() - 0.5), c[1] + spread * (rand() - 0.5), c[2] + 0.5 * spread * (rand() - 0.5)]
        const r = 5.5 + 3.5 * rand()
        ctx.ball(id, p, [r * 1.35, r, r * 0.9], deep, [rand(), rand(), rand()], g)
      }

}
function whole(ctx) {
  const g = silhouette(ctx)
  lymphTree(ctx, g)
  // Lenf akışı: bacaktan sarnıca, oradan göğüs kanalıyla sol toplardamar açısına.
  const flow = [...leg(1).slice(0, -1), ...duct].map((p) => p.map((v) => v * body))
  stream(ctx, flow, 0x2f7d3a, 0.55, 12, 0, 1)
  const right = [...arm(-1).slice(0, 6), ...rightDuct].map((p) => p.map((v) => v * body))
  stream(ctx, right, 0x2f7d3a, 0.5, 6, 0.3, 1)
  const pins = {
    1: [1, 450, -37],
    2: [-31, 548, 11],
    3: [-6, 236, 6],
    4: [34, 640, 20],
    5: [128, 478, 4],
    6: [74, 2, 52],
    7: [22, 170, 60],
    8: [-200, 255, -20],
  }
  for (const [id, p] of Object.entries(pins)) ctx.pin(+id, p.map((v) => v * body))
}

// Lenf kılcalı ve çevresi.
function capillary(ctx) {
  const bloodAt = (t) => [-60 + 120 * t, 18 + 6 * sin(t * 4), -4 + 3 * cos(t * 3)]
  const blood = path(18, bloodAt)
  for (let i = 0; i < 6; i++)
    ctx.tube(23, blood.slice(i * 3, i * 3 + 4), 3.6, oxygen((i + 0.5) / 6))
  tissueCells(ctx, 24, { x0: -54, x1: 54, y0: -12, y1: 30, z0: -22, z1: -11, n: 22, seed: 9, size: 6.2 })
  tissueCells(ctx, 24, { x0: -54, x1: 54, y0: -30, y1: -18, z0: -6, z1: 6, n: 7, seed: 19, size: 5.8, keep: (p) => Math.abs(p[0]) > 14 })
  const lymphPath = path(20, (t) => [-34 + 94 * t, -4 - 10 * t * t + 2 * sin(t * 6), 3])
  lymphCapillary(ctx, 20, lymphPath, 6.5, { open: 1.2, anchor: 22, edge: 21, alpha: 0.53 })
  const track = new T.CatmullRomCurve3(lymphPath.map((p) => new T.Vector3(...p)))
  const box = ctx.box(25, [0, 0, -6], [124, 70, 30], 0xbfe0e6)
  finish(box, "water", 0.1)
  // Sıvı kan kılcalından dokuya, oradan lenf kılcalına geçer.
  for (let i = 0; i < 6; i++) {
    const start = bloodAt(0.15 + 0.14 * i)
    const end = track.getPointAt(0.1 + 0.16 * i)
    stream(ctx, [start, [start[0] + 2, 9, -3], [end.x, end.y + 8, 1], end.toArray()], 0x458eb6, 0.7, 3, i * 0.17)
  }
  stream(ctx, lymphPath.slice(2), 0x3f8d48, 0.85, 8)
  ctx.pin(20, [-28, -3, 8])
  ctx.pin(21, track.getPointAt(0.5).add(new T.Vector3(0, 0, 6.6)).toArray())
  ctx.pin(22, [-2, 3.5, 6])
  ctx.pin(23, [-40, 18, 0])
  ctx.pin(24, [20, 22, -14])
  ctx.pin(25, [-50, -24, 6])
}

// Toplayıcı lenf damarı: kapakçıklarla bölünmüş odacıklar ve onu sıkıştıran iskelet kası.
const squeeze = (t) => Math.max(0, sin(tau * t * 2)) ** 2
function collecting(ctx) {
  const vessel = ctx.group()
  const R = 9,
    seg = 26
  const sinus = (x, a) => 0.55 * Math.max(0, cos((x + 40) * (tau / seg))) ** 4 + 0.1 * sin(a * 8)
  shell(ctx, 26, 0xc4d48f, { x0: -60, x1: 60, r0: R, r1: R + 1, a0: PI, a1: tau, rough: sinus }, vessel)
  for (let k = 0; k < 4; k++) {
    const xv = -40 + k * seg
    // İki yaprak duvara tutunur. Serbest kenarlar akış durunca ortada birleşir.
    for (const s of [1, -1]) {
      const point = (u, v) => {
        const phi = v * PI / 2
        const base = xv - 9 * sin(phi)
        const r = R + sinus(base, 1.5 * PI + s * phi)
        return [base + u * (xv + 2 - base), s * r * sin(phi) * (1 - u), -r * cos(phi)]
      }
      const geo = grid(24, 20, point)
      const pos = geo.attributes.position
      geo.setAttribute("rest", pos.clone())
      const valve = ctx.mesh(27, geo, 0xdbe3ad, vessel)
      let previous = -1
      ctx.animate((t) => {
        const open = Math.min(1, Math.max(0, sin(tau * t * 2)) * 5)
        if (open === previous) return
        previous = open
        for (let i = 0; i < pos.count; i++) {
          const u = Math.floor(i / 21) / 24
          const v = (i % 21) / 20
          pos.setY(i, geo.attributes.rest.getY(i) + s * 5 * open * u * sin(v * PI / 2))
        }
        pos.needsUpdate = true
        geo.computeVertexNormals()
        geo.computeBoundingBox()
        geo.computeBoundingSphere()
        valve.geometry.boundsTree?.refit()
      })
    }
    // Odacık duvarındaki düz kas.
    for (let j = 0; j < 5; j++)
      ctx.mesh(
        28,
        grid(40, 8, (u, v) => {
          const a = PI + PI * u,
            x = xv + 6 + j * 3,
            r = R + sinus(x, a) + 1.02 + 0.4 * sin(v * PI)
          return [x + 0.9 * (v - 0.5), r * cos(a), r * sin(a)]
        }),
        0xd58a7c,
        vessel,
      )
  }
  // Üst ve alttaki iskelet kası demetleri kasılınca kalınlaşır ve damarı sıkar.
  const muscles = []
  for (let side = 0; side < 2; side++) {
    const g = ctx.group()
    for (let i = 0; i < 9; i++) {
      const z = -14 + i * 3.4,
        y = 2 * sin(i * 1.7 + side)
      ctx.tube(29, path(30, (t) => [-62 + 124 * t, y + 0.35 * sin(t * tau + i), z]), path(30, (t) => 1.7 + 2.2 * sin(t * PI)).filter((_, j) => j % 5 === 0), i % 2 ? 0xbd5a52 : 0xc96a5f, g)
    }
    muscles.push(g)
  }
  ctx.animate((t) => {
    const k = squeeze(t)
    for (const [i, g] of muscles.entries()) {
      g.scale.set(1 - 0.06 * k, 1 + 0.35 * k, 1 + 0.2 * k)
      g.position.y = (i ? -1 : 1) * (R + 7 - 2.5 * k)
    }
    vessel.scale.set(1, 1 - 0.28 * k, 1 - 0.18 * k)
  })
  // Kesitte izlenen tanecikler kapakçığın ortasından geçer.
  const rand = seeded(4)
  const perChamber = 5
  const items = Array.from({ length: 5 * perChamber }, (_, i) => {
    const m = ctx.ball(0, [0, 0, 0], 0.9, 0x3f8d48)
    return { m, offset: (i + 0.5) / perChamber, y: 3 * (rand() - 0.5), z: -2 - 3 * rand() }
  })
  // Lenf yalnız sıkışma sırasında ilerler; her kasılma onu bir odacık öteye taşır.
  ctx.animate((t) => {
    const n = t * 2,
      k = n - Math.floor(n)
    const stroke = T.MathUtils.smoothstep(k, 0.04, 0.46)
    const push = Math.floor(n) + stroke
    for (const { m, offset, y, z } of items) {
      // Bir çevrim beş tam odacık sürer. Durma anında tanecikler kapak kenarını ortalamaz.
      const chamber = (offset + push) % 5
      const x = -38 + (chamber - 1) * seg
      const nearValve = Math.abs(chamber - Math.round(chamber)) * seg
      const clearance = T.MathUtils.smoothstep(nearValve, 0, 5)
      m.position.set(x, y * vessel.scale.y * clearance, z * vessel.scale.z)
      m.scale.setScalar(0.9 * Math.max(0.001, Math.min(1, (x + 60) / 4, (60 - x) / 4)))
    }
  })
  ctx.pin(26, [-55, R + 0.5, -1])
  ctx.pin(27, [-40 + 26, 2.5, -3])
  ctx.pin(28, [-40 + 26 * 2 + 9, R + 1.3, -0.5])
  ctx.pin(29, [30, R + 10 + 3, 2])
}

// Lenf düğümünün orta kesiti. Kesit yüzü z = 0 düzleminde.
function outline(a, k = 1) {
  const hilum = 1 - 0.3 * Math.exp(-((Math.atan2(sin(a), cos(a)) / 0.42) ** 2))
  const r = (36 * 24) / Math.hypot(24 * cos(a), 36 * sin(a))
  return [k * r * hilum * cos(a) - 2, k * r * hilum * sin(a) * 1.02]
}
function plate(ctx, id, k0, k1, z, color, from = -PI, to = PI) {
  return ctx.mesh(
    id,
    grid(140, 6, (u, v) => {
      const a = from + (to - from) * u
      const [x, y] = outline(a, k0 + (k1 - k0) * v)
      return [x, y, z]
    }),
    color,
  )
}
function lymphNode(ctx) {
  const D = 16
  // Arka yarının kapsülü.
  ctx.mesh(
    30,
    grid(140, 30, (u, v) => {
      const a = -PI + tau * u,
        f = (v * PI) / 2
      const [x, y] = outline(a)
      return [x * cos(f), y * cos(f), 0.35 - D * sin(f) * (1 + 0.04 * cos(5 * a) * cos(f))]
    }),
    0xd7b08c,
  )
  plate(ctx, 30, 0.955, 1.0, 0.35, 0xd7b08c)
  plate(ctx, 32, 0.91, 0.955, 0.12, 0xf2e6c4)
  plate(ctx, 37, 0.0, 0.91, 0.05, 0xf0dcc0)
  // Kabuk ve parakorteks, öz bölgesinin çevresinde hilus dışında halka oluşturur.
  plate(ctx, 33, 0.66, 0.91, 0.32, cortex, 0.45, tau - 0.45)
  plate(ctx, 35, 0.47, 0.66, 0.36, 0xa47fb0, 0.45, tau - 0.45)
  // Foliküller ve çoğalma merkezleri kabuğun dış kısmında.
  const rand = seeded(12)
  for (let i = 0; i < 15; i++) {
    const a = 0.72 + (tau - 1.44) * (i / 14)
    const [x, y] = outline(a, 0.79)
    const r = 2.65 + 0.55 * rand() + 0.7 * cos(a) ** 2
    ctx.ball(33, [x, y, 0.55], [r, r * 0.95, 1.5], 0x6d5799)
    ctx.ball(34, [x + 0.3, y + 0.2, 1.1], [r * 0.58, r * 0.55, 1.4], germinal)
    for (let j = 0; j < 6; j++) {
      const b = rand() * tau
      ctx.ball(34, [x + 0.45 * r * cos(b), y + 0.45 * r * sin(b), 2.1], 0.45, 0x7d68a8)
    }
  }
  // Öz kordonları hilusa doğru dallanır.
  for (let i = 0; i < 9; i++) {
    const a = 0.65 + (tau - 1.3) * (i / 8)
    const [x0, y0] = outline(a, 0.5)
    const [x1, y1] = outline(a, 0.3)
    const [x2, y2] = [18, 0.12 * y1]
    ctx.tube(36, [[x0, y0, 0.5], [(x0 + x1) / 2 + 2 * rand(), (y0 + y1) / 2, 0.6], [x1, y1, 0.55], [x2, y2, 0.5]], [1.6, 1.3, 1.1, 0.8], 0x96608f)
  }
  // Trabeküller kapsülden içe uzanır.
  for (let i = 0; i < 10; i++) {
    const a = 0.72 + (tau - 1.44) * ((i + 0.5) / 10)
    const [x0, y0] = outline(a, 0.97),
      [x1, y1] = outline(a, 0.5)
    ctx.tube(40, [[x0, y0, 0.45], [(x0 + x1) / 2, (y0 + y1) / 2, 0.5], [x1, y1, 0.45]], [0.8, 0.6, 0.35], 0xd7b08c)
  }
  // Getirici damarlar dışbükey yüzden, götürücü damar hilustan.
  const entries = [1.72, 2.25, 2.88, -1.72, -2.25, -2.88]
  const afferent = entries.map((a) => {
    const [x, y] = outline(a, 0.965)
    const [xo, yo] = outline(a, 1.55)
    const pts = [[xo, yo, -4], [(xo + x) / 2, (yo + y) / 2, -3.2], [x, y, -1.5]]
    ctx.tube(31, pts, 1.7, 0xb7cc7f)
    ctx.ring(31, pts[1], 1.9, 0.35, 0x9fb86a, [PI / 2, 0, Math.atan2(yo - y, xo - x) + PI / 2])
    return pts
  })
  const efferent = [[16, 0, -1], [30, -1, -2], [44, -4, -2], [56, -2, -2]]
  ctx.tube(38, efferent, 2.6, 0xb7cc7f)
  ctx.tube(39, [[58, 7, -3], [36, 6, -2], [22, 4, -1], [10, 8, 0.4]], [1.6, 1.4, 1.2, 0.6], artery)
  ctx.tube(39, [[8, -7, 0.4], [22, -6, -1], [36, -7, -2], [58, -8, -3]], [0.8, 1.4, 1.8, 2], vein)
  // Öz sinüslerindeki makrofajlar ve tutulan bakteriler.
  for (let i = 0; i < 6; i++) {
    const a = 0.85 + (tau - 1.7) * (i / 5)
    const [x, y] = outline(a, 0.36)
    ctx.ball(42, [x, y, 1.1], [2.2, 1.8, 1.2], 0xc8a7a0, [0, 0, i])
    for (let j = 0; j < 5; j++) {
      const b = (j / 5) * tau + i
      ctx.tube(42, [[x, y, 1.1], [x + 2.6 * cos(b), y + 2.6 * sin(b), 1.2], [x + 3.6 * cos(b + 0.3), y + 3.6 * sin(b + 0.3), 1]], [0.6, 0.35, 0.12], 0xc8a7a0)
    }
    ctx.ball(43, [x + 0.6, y + 0.4, 2.2], [0.9, 0.35, 0.35], 0x4f9a3c, [0, 0, i])
  }
  // Lenfositler kabuk ve parakortekste yoğun.
  for (let i = 0; i < 90; i++) {
    const a = 0.6 + (tau - 1.2) * rand()
    const [x, y] = outline(a, 0.48 + 0.42 * rand())
    ctx.ball(41, [x, y, 0.6 + 0.2 * rand()], 0.55, 0x4b3a85)
  }
  // Lenf getirici damardan girer, kapsül altı sinüsten özdeki sinüslere, oradan götürücü damara akar.
  for (const [i, pts] of afferent.entries()) {
    const a = entries[i]
    const along = path(6, (t) => {
      const [x, y] = outline(a + (a > 0 ? -1 : 1) * 0.5 * t, 0.93)
      return [x, y, 0.4]
    })
    const [xm, ym] = outline(a * 0.6, 0.3)
    stream(ctx, [...pts, ...along, [xm, ym, 0.6], [14, 0, 0.6], ...efferent], 0x2f7d3a, 0.55, 4, i * 0.13)
  }
  ctx.pin(30, outline(1.7, 1.0).concat(0.5))
  ctx.pin(31, afferent[1][1])
  ctx.pin(32, outline(-1.9, 0.93).concat(0.3))
  ctx.pin(33, outline(2.5, 0.72).concat(0.5))
  ctx.pin(34, outline(-2.5, 0.79).concat(1.5))
  ctx.pin(35, outline(-1.1, 0.56).concat(0.5))
  ctx.pin(36, outline(1.4, 0.35).concat(0.7))
  ctx.pin(37, [4, 3, 0.2])
  ctx.pin(38, [40, -3.5, -1.5])
  ctx.pin(39, [40, 6.3, -2])
  ctx.pin(40, outline(-0.75, 0.75).concat(0.5))
  ctx.pin(41, outline(2.0, 0.55).concat(0.7))
  ctx.pin(42, outline(-1.6, 0.36).concat(1.2))
}

// İnce bağırsak tüyü: yağ asitleri epitelde şilomikron olarak paketlenip lenf kılcalına geçer.
function villus(ctx) {
  const H = 46,
    R = 13
  const radius = (y) => R * Math.sqrt(Math.max(0, 1 - Math.max(0, (y - (H - R)) / R) ** 2)) * (1 - 0.06 * (y / H))
  const surface = (y, a, k) => {
    const r = radius(y) * k
    return [r * cos(a) * 1.04, y, r * sin(a)]
  }
  // Komşu tüyler.
  for (const [x, z, h] of [
    [-34, -22, 0.9],
    [33, -20, 0.95],
    [0, -38, 0.85],
  ]) {
    ctx.mesh(
      50,
      grid(40, 48, (u, v) => {
        const y = -H + 2 * H * u
        const [a, b, c] = surface(y, v * tau, 1)
        return [a + x, -H + (b + H) * h, c + z]
      }),
      0xe8a796,
    )
  }
  // Kesilen tüyün arka yarısı: epitel, bağ dokusu.
  const half = (k0, k1, id, color, rough = () => 0) => {
    const rows = 70,
      cols = 48
    ctx.mesh(
      id,
      grid(rows, cols, (u, v) => {
        const y = -H + 2 * H * u
        const a = PI + PI * v
        const r = radius(Math.min(H, y)) * k1 + rough(y, a)
        return [r * cos(a) * 1.04, Math.min(y, H), r * sin(a)]
      }),
      color,
    )
    // Kesit yüzü.
    ctx.mesh(
      id,
      grid(rows, 4, (u, v) => {
        const y = -H + 2 * H * u
        const k = k0 + (k1 - k0) * v
        const r = radius(Math.min(H, y))
        return [-r * k * 1.04, Math.min(y, H), 0.02]
      }),
      color,
    )
    ctx.mesh(
      id,
      grid(rows, 4, (u, v) => {
        const y = -H + 2 * H * u
        const k = k0 + (k1 - k0) * v
        const r = radius(Math.min(H, y))
        return [r * k * 1.04, Math.min(y, H), 0.02]
      }),
      color,
    )
  }
  half(0.78, 1, 51, 0xedb5a3, (y, a) => 0.25 * Math.abs(sin(a * 40) * sin(y * 4)))
  // Bağ dokusunun yalnız arka yüzü çizilir, böylece kesitte damarlar ve lenf kılcalı görünür.
  ctx.mesh(
    55,
    grid(70, 48, (u, v) => {
      const y = -H + 2 * H * u
      const a = PI + PI * v
      const r = radius(Math.min(H, y)) * 0.77
      return [r * cos(a) * 1.04, Math.min(y, H) - 0.4, r * sin(a)]
    }),
    0xf2cdb5,
  )
  // Epitel hücrelerinin çekirdekleri ve kadeh hücreleri kesit yüzünde.
  for (const s of [-1, 1])
    for (let y = -H + 3; y < H - 4; y += 3.2) {
      const r = radius(y)
      ctx.ball(51, [s * r * 0.86, y, 0.35], [0.7, 1.2, 0.3], 0x8c4c70)
      if (Math.round(y) % 5 === 0) ctx.ball(56, [s * r * 0.93, y + 1.2, 0.45], [1.1, 1.7, 0.5], 0xf3efe6)
    }
  // Fırçamsı kenar (mikrovilluslar) kesitte ince çizgiler.
  for (const s of [-1, 1])
    for (let y = -H + 1; y < H - 2; y += 0.9) {
      const r = radius(y) * 1.04
      ctx.tube(51, [[s * r, y, 0.3], [s * (r + 0.7), y, 0.3]], 0.08, 0xd08a7a)
    }
  // Merkezî lenf kılcalı: ucu kapalı, geniş.
  const lacteal = path(10, (t) => [0, H - 12 - (2 * H - 12) * t, -1.5])
  lymphCapillary(ctx, 52, lacteal, 3, { open: 0.6, anchors: false, color: 0xf0e6b2, alpha: 0.48 })
  // İki boyuna dalın üzerindeki aynı noktalara bağlanan kılcal halkalar.
  const angle = (y, side) => PI * 1.5 + side * (1.06 + 0.16 * sin(y * 0.21 + side))
  const branch = (y, side) => surface(y, angle(y, side), 0.68)
  for (const side of [-1, 1])
    ctx.tube(53, path(84, (t) => branch(-H + (2 * H - 10) * t, side)), 0.84, oxygen(side > 0 ? 0 : 1))
  for (let y = -H + 5; y <= H - 10; y += 7) {
    const a = angle(y, -1), b = angle(y, 1)
    ctx.tube(53, path(24, (t) => surface(y + 1.4 * sin(t * PI), a + (b - a) * t, 0.68)), 0.52, oxygen(0.55))
  }
  // Tepenin altında iki dal birleşir.
  ctx.tube(53, [branch(36, -1), [-4, 39, -5], [0, 40, -6], [4, 39, -5], branch(36, 1)], 0.75, oxygen(0.5))
  for (let i = 0; i < 7; i++) {
    const y = -20 + i * 8
    const r = radius(y)
    // Şilomikron ancak epitel hücresinde paketlendikten sonra görülür.
    stream(ctx, [[-r * 0.89, y, -1], [-r * 0.5, y - 1, -1.3], [0, y - 5, -1.5], [0, y - 14, -1.5], [0, -H, -1.5]], 0xe7b124, 0.72, 2, i * 0.11, 1, 54)
    stream(ctx, [[r * 1.1, y + 2, -1], [r * 0.9, y + 1, -2], branch(y, 1)], 0xe97728, 0.52, 2, 0.4 + i * 0.07)
  }
  ctx.pin(50, [-34, 30, -10])
  ctx.pin(51, [-radius(10) * 0.9, 10, 0.4])
  ctx.pin(52, [0, 6, -1])
  ctx.pin(53, branch(-24, 1))
  ctx.pin(54, [-6, -10, -1.4])
  ctx.pin(55, [-6, -36, 0.1])
  ctx.pin(56, [radius(5) * 0.93, 6.2, 0.45])
}

export default {
  parts: [
    [1, "Göğüs kanalı", "Ductus thoracicus", routes, "Vücudun en büyük lenf damarıdır. Bacaklar, karın ve vücudun sol üst bölümünden gelen lenfi sol iç şah ve köprücük altı toplardamarlarının birleştiği yere boşaltır.", "Omurganın önünden yükselir, boyun tabanında sola kıvrılır."],
    [2, "Sağ lenf kanalı", "Ductus lymphaticus dexter", routes, "Sağ kol, başın ve göğsün sağ yarısından gelen lenfi sağ toplardamar açısına boşaltır.", "Sağ ve sol tarafın lenfinin farklı yollardan döndüğüne dikkat et."],
    [3, "Lenf sarnıcı", "Cisterna chyli", routes, "Göğüs kanalının karın boşluğundaki genişlemiş başlangıcıdır. Bacaklardan ve bağırsaklardan gelen lenfi toplar.", "Bağırsaktan gelen lenf yağ damlacıkları yüzünden süt beyazıdır."],
    [4, "Boyun lenf düğümleri", "Nodi lymphoidei cervicales", routes, "İç şah toplardamarı boyunca dizilir. Baş ve boyundan gelen lenfi süzer.", "Boğaz enfeksiyonunda boynun iki yanında şişip ele gelebilirler."],
    [5, "Koltuk altı lenf düğümleri", "Nodi lymphoidei axillares", routes, "Kol, göğüs duvarı ve meme bölgesinden gelen lenfi süzer.", "Koldaki bir yaradan gelen mikroplar önce burada tutulur."],
    [6, "Kasık lenf düğümleri", "Nodi lymphoidei inguinales", routes, "Bacak, kalça ve karın duvarının alt bölümünden gelen lenfi süzer.", "Ayaktaki bir enfeksiyonda kasıkta şişlik oluşabilir."],
    [7, "Bağırsak askısı lenf düğümleri", "Nodi lymphoidei mesenterici", routes, "İnce bağırsaktan gelen yağlı lenfi süzer ve lenf sarnıcına iletir.", "Sindirim kanalı mikroplarla en sık karşılaşan yüzeylerden biridir."],
    [8, "Lenf damarları", "Vasa lymphatica", routes, "Lenf kılcallarının birleşmesiyle oluşur. Kapakçıklarla bölünmüş duvarları lenfi tek yönde, kalbe doğru taşır.", "Kol ve bacak boyunca yüzeysel ve derin damarları izle."],
    [9, "Dalak", "Splen", organs, "Karnın sol üst bölümündeki lenf organıdır. Kanı süzer, yaşlanmış alyuvarları yıkar ve kandaki antijenlere karşı lenfosit yanıtı başlatır.", "Lenf düğümleri lenfi, dalak kanı süzer."],
    [10, "Timüs", "Thymus", organs, "Göğüs kemiğinin arkasındaki lenf organıdır. T lenfositler burada olgunlaşır. Çocuklukta büyüktür, ergenlikten sonra küçülür.", "Kemik iliğinde oluşan T hücrelerinin olgunlaştığı yer."],
    [12, "Köprücük altı toplardamarı", "Vena subclavia", organs, "Kolun kanını taşır. İç şah toplardamarıyla birleştiği açıya lenf kanalları açılır.", "Lenf, kana bu açıda katılır."],
    [13, "İç şah ve kol-baş toplardamarları", "Vena jugularis interna et vena brachiocephalica", organs, "İç şah toplardamarı baş ve boyundan gelen kanı taşır. Köprücük altı toplardamarıyla birleşerek kol-baş toplardamarını oluşturur.", "Sol toplardamar açısında göğüs kanalının açıldığı yeri bul."],
    [14, "Üst ana toplardamar", "Vena cava superior", organs, "İki kol-baş toplardamarının birleşmesiyle oluşur ve kanı, içine katılmış lenfle birlikte sağ kulakçığa getirir.", "Lenf sistemi kalbe ayrı bir damarla dönmez."],
    [15, "Aort", "Aorta", organs, "Göğüs kanalı göğüste aortun arkasında ve sağında yükselir.", "Lenf sisteminde aort gibi bir atardamar bulunmaz."],
    [16, "Alt ana toplardamar", "Vena cava inferior", organs, "Vücudun alt bölümünden kanı kalbe getirir. Lenf sarnıcının sağında uzanır.", "Bacaktan gelen lenf ile kan farklı yollardan kalbe döner."],
    [17, "Kol ve bacak toplardamarları", "Venae axillares, iliacae et femorales", organs, "Kol ve bacaktaki derin lenf damarları bu toplardamarlara eşlik eder.", "Lenf damarlarıyla toplardamarların yan yana uzandığını gör."],
    [60, "İskelet", "Skeleton", organs, "Lenf yollarının vücuttaki yerini göstermek için silik çizildi.", "Göğüs kanalının omurganın hemen önünden yükseldiğini gör."],
    [20, "Lenf kılcalı", "Vas lymphocapillare", tissue, "Ucu kapalı, ince duvarlı bir borudur. Kan kılcalından daha geçirgendir. Kana dönmeyen doku sıvısını, proteinleri ve hücre parçalarını alır.", "Kılcalın bir ucunun kapalı olduğunu döndürerek gör."],
    [21, "Bindirmeli endotel hücreleri", "Endotheliocyti lymphatici", tissue, "Kenarları birbirinin üzerine biner. Doku sıvısı basıncı artınca içe doğru açılır, lenf geri basınç yaptığında kapanır. Böylece tek yönlü giriş sağlanır.", "Kalkık kenarların aralığından sıvının girişini izle."],
    [22, "Tutucu iplikler", "Filamenta ancorantia", tissue, "Endotel hücrelerini çevre dokuya bağlar. Doku sıvı biriktirip şişince iplikler gerilir ve aralıkları açar.", "Kılcalın neden sıvı biriktiğinde çökmediğini düşün."],
    [23, "Kan kılcalı", "Vas capillare sanguineum", tissue, "Kandan dokuya sıvı süzülür. Bu sıvının çoğu lenf yoluyla kana geri döner.", "Rengin atardamar ucundan toplardamar ucuna değiştiğine bak."],
    [24, "Doku hücresi", "Cellula", tissue, "Doku sıvısından oksijen ve besin alır, atıklarını bu sıvıya verir.", "Hücreler arasındaki boşluğu dolduran sıvıyı izle."],
    [25, "Doku sıvısı", "Liquor interstitialis", tissue, "Hücreler arasındaki sıvıdır. Lenf kılcalına girince lenf adını alır. Lenf akışı yetersiz kalırsa sıvı birikir ve ödem oluşur.", "Doku sıvısı ile lenfin aynı sıvı olduğuna dikkat et."],
    [26, "Toplayıcı lenf damarı", "Vas lymphaticum colligens", routes, "Lenf kılcallarının birleşmesiyle oluşur. Kapakçıklar damarı kısa odacıklara böler.", "Kapakçıklar arasında kalan her bölüm küçük bir pompa gibi çalışır."],
    [27, "Lenf damarı kapakçığı", "Valvula lymphatica", routes, "İki cepli kapakçıklar lenfin yalnız kalbe doğru akmasını sağlar.", "Cep ağızlarının hangi yöne baktığını bul."],
    [28, "Düz kas", "Myocyti leves", routes, "Toplayıcı damarın duvarındaki düz kas odacıkları sırayla kasarak lenfi ilerletir.", "Lenf sisteminde kalp gibi tek bir pompa yoktur."],
    [29, "İskelet kası", "Musculus skeletalis", routes, "Kasılan iskelet kasları yakındaki lenf damarlarını sıkıştırır. Kapakçıklar sayesinde lenf ileri itilir.", "Uzun süre hareketsiz kalınca ayaklarda şişlik olabilmesinin bir nedeni budur."],
    [30, "Kapsül", "Capsula", node, "Düğümü saran sıkı bağ dokusudur. İçe doğru uzanan bölmeleri vardır.", "Getirici damarların kapsülü dışbükey yüzden deldiğini gör."],
    [31, "Getirici lenf damarı", "Vas lymphaticum afferens", node, "Lenfi düğüme getirir. Bir düğüme birden çok getirici damar girer.", "Getirici damarların sayısını götürücü damarlarla karşılaştır."],
    [32, "Kapsül altı sinüs", "Sinus subcapsularis", node, "Kapsülün hemen altında lenfin ilk yayıldığı aralıktır.", "Lenfin buradan öze doğru süzüldüğünü izle."],
    [33, "Lenf folikülü", "Folliculus lymphoideus", node, "Kabukta yuvarlak B lenfositi kümeleridir.", "Folikülün açık renkli merkezine yaklaş."],
    [34, "Çoğalma merkezi", "Centrum germinale", node, "Antijenle karşılaşan B lenfositlerinin hızla bölündüğü bölgedir. Buradan plazma hücreleri ve hafıza hücreleri çıkar.", "Enfeksiyon sırasında foliküller büyür, düğüm şişer."],
    [35, "Parakorteks", "Paracortex", node, "Kabukla öz arasındaki T lenfositi bölgesidir. Antijen sunan hücreler T lenfositlerle burada karşılaşır.", "Bağışıklık modelinde T hücrelerinin uyarılmasını incele."],
    [36, "Öz kordonları", "Chordae medullares", node, "Lenfosit, plazma hücresi ve makrofajlardan oluşan dallı kordonlardır. Plazma hücreleri antikoru buradan lenfe verir.", "Kordonların hilusa doğru birleştiğini izle."],
    [37, "Öz sinüsleri", "Sinus medullares", node, "Kordonlar arasındaki geniş aralıklardır. Makrofajlar burada mikropları yakalar.", "Süzülen lenf buradan götürücü damara geçer."],
    [38, "Götürücü lenf damarı", "Vas lymphaticum efferens", node, "Süzülmüş lenfi düğümden hilustan çıkarır ve bir sonraki düğüme ya da kanallara taşır.", "Düğümdeki lenfositlerin bir bölümü bu damarla ayrılır."],
    [39, "Hilus damarları", "Arteria et vena nodi", node, "Düğümü besleyen atardamar ve toplardamar hilustan girip çıkar. Kandaki lenfositler düğüme bu yoldan da girer.", "Atardamar kırmızı, toplardamar mavi."],
    [40, "Trabekül", "Trabeculae", node, "Kapsülden içe uzanan bağ dokusu bölmeleridir.", "Bölmelerin düğümü küçük bölümlere ayırdığını gör."],
    [41, "Lenfosit", "Lymphocytus", node, "Kabuk ve parakortekste yoğun bulunur. Lenfle gelen antijenleri tanıyabilen B ve T hücreleridir.", "Koyu renkli küçük hücreleri say."],
    [42, "Makrofaj", "Macrophagus", node, "Sinüslerde lenfteki mikropları ve hücre artıklarını içine alarak yok eder.", "Uzantılı hücrelerin arasındaki yeşil bakterilere bak."],
    [43, "Bakteri", "Bacterium", node, "Lenfle düğüme taşınan mikroplar makrofajlar tarafından tutulur.", "Lenf düğümü bir süzgeç gibi çalışır."],
    [50, "Bağırsak tüyleri", "Villi intestinales", gut, "İnce bağırsağın iç yüzündeki parmak biçimli çıkıntılardır. Emilim yüzeyini büyütür.", "Sindirim sistemi modelinde tüylerin bağırsaktaki yerini gör."],
    [51, "Emici epitel hücresi", "Enterocytus", gut, "Tüyü örten tek katlı silindirik hücrelerdir. Serbest yüzeyindeki mikrovilluslar fırçamsı kenar oluşturur.", "Uzun zincirli yağ asitleri ve monogliseritlerden hücre içinde yeniden trigliserit yapılır."],
    [52, "Merkezî lenf kılcalı", "Vas chyliferum centrale", gut, "Tüyün ortasındaki kör uçlu lenf kılcalıdır. Kan kılcalının duvarından geçemeyecek kadar büyük yağ paketlerini alır.", "Yağ dolu lenf beyaz renkli olduğu için bu kılcala süt kılcalı da denir."],
    [53, "Kılcal damar ağı", "Rete capillare villi", gut, "Glikoz ve amino asitler kana geçer, kapı toplardamarıyla karaciğere taşınır.", "Kan ve lenfin tüyde farklı maddeleri aldığını karşılaştır."],
    [54, "Şilomikron", "Chylomicron", gut, "Epitel hücresinde yağ ve proteinden paketlenen büyük taneciklerdir. Lenf yoluyla taşınır, göğüs kanalıyla kana karışır.", "Sarı taneciklerin merkezî lenf kılcalına girişini izle."],
    [55, "Bağ dokusu", "Lamina propria", gut, "Tüyün iç kısmını dolduran gevşek bağ dokusudur. Damarları, lenf kılcalını ve savunma hücrelerini taşır.", "Kesitte epitelin altındaki açık renkli bölge."],
    [56, "Kadeh hücresi", "Exocrinocytus caliciformis", gut, "Emici hücrelerin arasında mukus salgılayan hücrelerdir.", "Mukus, epitel yüzeyini kayganlaştırır ve korur."],
  ],
  sources: [
    ...references,
    "Biyotik 2026 · 11. sınıf Föy 8, s. 4, 19",
    ["OpenStax · Lenf sisteminin anatomisi", "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems"],
    ["NIH · Bağırsak villuslarında lenf ve yağ taşınması", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10471172/"],
    ["Breslin ve diğerleri (2018) · Lenf taşınması", "https://doi.org/10.1002/cphy.c170020"],
    ["OpenStax · İnce bağırsakta emilim", "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-7-chemical-digestion-and-absorption-a-closer-look"],
  ],
  views: [
    {
      name: "Lenf yolları",
      hash: "yollar",
      hint: "Yeşil damarlar ve düğümler lenf sistemi. Her iki bacaktan, karından ve vücudun sol üst bölümünden gelen lenf göğüs kanalıyla sol toplardamar açısına, sağ üst bölümden gelen lenf sağ lenf kanalıyla sağ toplardamar açısına döner.",
      eye: [0.1, 0.04, 1],
      labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 16],
      motion: "Lenfin akışı",
      seconds: 10,
      draw: whole,
    },
    {
      name: "Lenf kılcalı",
      hash: "kilcal",
      hint: "Kan kılcalından süzülen sıvı hücrelerin arasından geçer. Ucu kapalı lenf kılcalı, bindirmeli kenarlarının aralığından bu sıvıyı alır.",
      eye: [0.2, 0.35, 1],
      labels: [20, 21, 22, 23, 24, 25],
      motion: "Sıvının lenfe geçişi",
      seconds: 8,
      draw: capillary,
    },
    {
      name: "Lenf damarı",
      hash: "damar",
      hint: "Kesik damarda kapakçıklar görülüyor. Çevredeki kaslar kasılınca damar sıkışır ve kapakçıklar lenfin yalnız sağa, kalbe doğru ilerlemesine izin verir.",
      eye: [0.25, 0.3, 1],
      labels: [26, 27, 28, 29],
      motion: "Kas pompası",
      seconds: 8,
      samples: [0, 0.125, 0.25],
      draw: collecting,
    },
    {
      name: "Lenf düğümü",
      hash: "dugum",
      hint: "Düğümün ortadan kesiti. Lenf dışbükey yüzden girer, kabuk ve özdeki sinüslerden süzülerek hilustan çıkar.",
      eye: [0.12, 0.18, 1],
      labels: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 42],
      motion: "Lenfin süzülmesi",
      seconds: 10,
      draw: lymphNode,
    },
    {
      name: "Yağların taşınması",
      hash: "villus",
      hint: "Bağırsak tüyü ortadan kesildi. Sarı şilomikronlar merkezdeki lenf kılcalına, turuncu glikoz tanecikleri kan kılcallarına geçer.",
      eye: [0.15, 0.12, 1],
      labels: [50, 51, 52, 53, 54, 55, 56],
      motion: "Emilim",
      seconds: 9,
      draw: villus,
    },
  ],
}
