import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"
import { readAtlas } from "../hareket/atlas.js"
import { grains } from "../hareket/sekil.js"
import { grid, path, tau, sin, cos, PI } from "./shape.js"
import { finish } from "../lab/materials.js"
import { redCell } from "../dolasim/doku.js"
import { seeded, num, int, mix, span, ease, clamp } from "../lab/kit.js"
import { show } from "../biyoloji/forms.js"
import { thyroidGland } from "./endokrin-atlas.js"

const [belly, glands] = await Promise.all([
  readAtlas(new URL("./karin.bin", import.meta.url)),
  readAtlas(new URL("./endokrin.bin", import.meta.url)),
])
const sugar = 0xe2862c,
  insulin = 0x3f9b86,
  glucagon = 0x8a68a8,
  calcium = 0x2c5fb3,
  parathormone = 0xd8a21f,
  calcitonin = 0xc8506a,
  vitamin = 0xe07b39

// -------------------------------------------------------------- Kan şekeri
// Öğretim amaçlı küçük bir denge modeli: zaman saat, glikoz mg/dL, hormonlar açlık düzeyinin katı,
// glikojen gram. Öğün t = 1. saatte yenir. Eğri bir kez hesaplanır, bütün görünüm ondan okunur.
export const hours = 14
const step = 0.005
export const course = (() => {
  let g = 90,
    i = 1,
    n = 1,
    store = 60
  const rows = []
  for (let k = 0; k <= hours / step; k++) {
    const m = k * step - 1
    const absorbed = m > 0 ? 440 * (m / 0.5) * Math.exp(-m / 0.55) : 0
    const release = 45 * n * (0.3 + 0.7 * Math.min(1, store / 55)),
      uptake = 14 * Math.max(0, i - 1)
    const used = 45 * (g / 90) * (0.6 + 0.4 * i)
    rows.push({ g, i, n, store, absorbed, liver: release - uptake, tissue: used })
    g += step * (absorbed + release - uptake - used)
    i += (step * (clamp(1 + (g - 90) / 7, 0.3, 9) - i)) / 0.25
    n += (step * (clamp(1 + (90 - g) / 9 - 0.12 * Math.max(0, i - 1), 0.25, 4) - n)) / 0.25
    store = clamp(store + step * (0.24 * uptake - 0.11 * release), 0, 110)
  }
  return rows
})()
export const state = (t) => course[Math.round(t * (course.length - 1))]
export function sugarCaption(t) {
  const h = hours * t,
    { g, i, n, store, liver } = state(t)
  const when = h < 1 ? "Öğünden önce. " : "Öğünden " + num(h - 1, 1) + " saat sonra. "
  const levels = "Kan şekeri " + int(g) + " mg/dL, insülin açlık düzeyinin " + num(i, 1) + " katı, glukagon " + num(n, 1) + " katı. "
  const act = Math.abs(liver) < 4 ? "Karaciğerin aldığı ve verdiği glikoz birbirine yakın" : liver < 0 ? "Karaciğer glikozu glikojen olarak depoluyor" : "Karaciğer kana glikoz veriyor"
  return when + levels + act + " (glikojen " + int(store) + " g)."
}

// Önü açık kan damarı: arka yarısı duvar, kenarlarında kesit kalınlığı.
function vesselBed(ctx, id, { x0, x1, y, r, color = 0xd98078, cells = 9 }) {
  const wave = (x) => y + 0.5 * sin(x / 9)
  const z0 = -3
  const wall = (rr, x, a) => [x, wave(x) + rr * cos(a), z0 - rr * sin(a)]
  const parts = [
    grid(60, 26, (u, v) => wall(r, mix(x0, x1, u), PI * v)),
    grid(60, 26, (u, v) => wall(r + 1.4, mix(x0, x1, u), PI * (1 - v))),
    ...[0, PI].map((a) => grid(60, 3, (u, v) => wall(r + 1.4 * (a ? 1 - v : v), mix(x0, x1, u), a))),
    ...[x0, x1].map((x) => grid(3, 26, (u, v) => wall(r + 1.4 * u, x, PI * v))),
  ]
  ctx.mesh(id, mergeGeometries(parts.map((g) => g.toNonIndexed())), color)
  // Endotel hücrelerinin çekirdekleri duvarda hafif kabartı yapar.
  const nuclei = []
  for (let k = 0; k < 26; k++) {
    const x = mix(x0 + 3, x1 - 3, k / 25)
    nuclei.push([...wall(r - 0.1, x, PI * (0.2 + 0.6 * ((k * 0.618) % 1))), 1.7, 0.6, 0.7])
  }
  grains(ctx, id, 0x9a4a5c, nuclei)
  for (let k = 0; k < cells; k++) {
    const m = redCell(ctx, 0, [0, 0, 0], 0.68, [0.5 + k, 0.4 * k, 0.3])
    ctx.animate((t) => {
      const x = mix(x0 + 3, x1 - 3, (k / cells + t * 1.6) % 1)
      m.position.set(x, wave(x) + (r - 4) * sin(k * 2.2), z0 - 3.4 - 1.2 * cos(k))
    })
  }
  return wave
}
// Kandaki tanecikler akar; sayıları verilen düzeyden hesaplanır.
function dissolved(ctx, id, { x0, x1, wave, r, max, size, color, level, seed }) {
  const rand = seeded(seed)
  for (let k = 0; k < max; k++) {
    const a = rand() * tau,
      d = (r - 1.6) * Math.sqrt(rand()),
      from = rand()
    const m = ctx.ball(id, [mix(x0, x1, from), 0, 0], size, color)
    ctx.animate((t) => {
      const x = mix(x0 + 2, x1 - 2, (from + t * 1.6) % 1)
      m.position.set(x, wave(x) + d * cos(a), -2.2 - 0.55 * Math.abs(d * sin(a)))
      show(m, k < Math.round(level(t)))
    })
  }
}
// İki yer arasında süren geçiş. Akış hızı aynı anda yolda olan tanecik sayısını belirler.
function flux(ctx, id, points, { size, color, max, rate, speed = 6, shift = 0 }) {
  const track = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
  for (let k = 0; k < max; k++) {
    const m = ctx.ball(id, points[0], size, color)
    ctx.animate((t) => {
      const u = (t * speed + shift + k / max) % 1
      track.getPointAt(u, m.position)
      m.scale.setScalar(size * Math.max(0.001, Math.min(1, u * 9, (1 - u) * 9)))
      show(m, k < Math.round(max * clamp(rate(t))))
    })
  }
}
function organ(ctx, items, id, colors, { at, scale, center, rot = [0, 0, 0] }) {
  const g = ctx.group()
  g.position.set(...at)
  g.rotation.set(...rot)
  g.scale.setScalar(scale)
  items.forEach((item, k) => {
    const m = ctx.mesh(id, item.geometry, Array.isArray(colors) ? colors[k % colors.length] : colors, g)
    m.position.set(...center.map((v) => -v))
  })
  return g
}
const rounded = (w, h, d, bump = 0.012) =>
  grid(44, 64, (u, v) => {
    const a = v * tau,
      b = (u - 0.5) * PI,
      f = (q, e) => Math.sign(q) * Math.abs(q) ** e
    const k = 1 + bump * sin(7 * a) * cos(b) + bump * sin(11 * b + 3 * a)
    return [(w / 2) * k * f(cos(b), 0.34) * f(cos(a), 0.34), (h / 2) * k * f(sin(b), 0.34), (d / 2) * k * f(cos(b), 0.34) * f(sin(a), 0.34)]
  })

export function bloodSugar(ctx) {
  const { ball, mesh, tube, pin } = ctx
  const rand = seeded(47)
  const x0 = -62,
    x1 = 62,
    r = 8
  const wave = vesselBed(ctx, 68, { x0, x1, y: 0, r })
  dissolved(ctx, 47, { x0, x1, wave, r, max: 60, size: 0.95, color: sugar, seed: 5, level: (t) => state(t).g / 3 })
  dissolved(ctx, 48, { x0, x1, wave, r, max: 24, size: 0.8, color: insulin, seed: 15, level: (t) => 3.4 * state(t).i })
  dissolved(ctx, 49, { x0, x1, wave, r, max: 16, size: 0.8, color: glucagon, seed: 25, level: (t) => 4 * state(t).n })

  // Pankreas (BodyParts3D) solda üstte, hormonları kana verir.
  organ(ctx, glands.get(11), 11, 0xedab52, { at: [-39, 27, -4], scale: 0.31, center: [12, 191, 120] })
  // Adacıklar bezin içine dağılmış küçük kümelerdir. Yüzeye en yakın olanlar açık renkle gösterilir.
  const pancreas = glands.get(11)[0].geometry.attributes
  const islets = []
  for (let k = 0; k < pancreas.position.count && islets.length < 16; k++) {
    const i = (k * 911) % pancreas.position.count
    if (pancreas.normal.getZ(i) < 0.9) continue
    const p = [0, 1, 2].map((a) => (pancreas.position.getComponent(i, a) - [12, 191, 120][a]) * 0.31 + [-39, 27, -4][a])
    if (islets.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > 2.7)) islets.push(p)
  }
  grains(ctx, 12, 0xf6e3cf, islets.map((p) => [...p, 0.8, 0.7, 0.35]), undefined, 10)
  flux(ctx, 48, [[-44, 22, 0], [-43, 15, 1], [-42, 9, 0], [-38, 3, -2]], { size: 0.95, color: insulin, max: 8, rate: (t) => state(t).i / 5, speed: 7 })
  flux(ctx, 49, [[-34, 25, 0], [-33, 16, 1], [-32, 9, 0], [-28, 3, -2]], { size: 0.95, color: glucagon, max: 6, rate: (t) => (state(t).n - 0.2) / 1.6, speed: 7, shift: 0.2 })
  // Bağırsaktan emilen glikoz.
  flux(ctx, 47, [[-74, 7, 0], [-68, 4, 0], [-60, 1, -1]], { size: 1.05, color: sugar, max: 10, rate: (t) => state(t).absorbed / 300, speed: 9 })

  // Karaciğer ve ondan büyütülmüş bir hücre.
  const liver = belly.get(13)
  organ(ctx, liver, 50, [0xa9574a, 0xb4604f, 0xa04d43, 0xb96a56], { at: [40, 34, -8], scale: 0.2, center: [-21, 255, 122] })
  const cx = 8,
    cy = 21.5
  const film = mesh(51, rounded(25, 17, 13), 0xe3a07f)
  film.position.set(cx, cy, -3)
  finish(film, "cell", 0.4)
  ball(51, [cx - 6.5, cy + 2.8, -3], [3.5, 3.3, 3], 0x8a4d74)
  ball(51, [cx - 5.6, cy + 3.7, -0.4], 0.9, 0x5b2a4d)
  for (let k = 0; k < 6; k++) {
    const a = k * 1.9
    ball(51, [cx - 2 + 9 * cos(a) * 0.9, cy - 0.5 + 5.6 * sin(a), -5], [1.8, 0.8, 0.9], 0xc9705f, [0, 0, a])
  }
  for (let k = 0; k < 3; k++) tube(51, path(18, (t) => [cx - 10.5 + 6.5 * t, cy - 2.2 - 1.2 * k + 0.4 * sin(t * 12), -2 - 0.4 * k]), 0.28, 0xc98a94)
  // Glikojen: her tane çok sayıda glikozdan oluşur, sayısı depodaki grama göre değişir.
  const spots = []
  while (spots.length < 30) {
    const p = [cx - 1 + 11.5 * rand(), cy - 6 + 12.4 * rand()]
    if (spots.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > 1.55)) spots.push(p)
  }
  spots.forEach(([x, y], k) => {
    const g = ctx.group()
    g.position.set(x, y, 0.5 + 0.8 * sin(k * 3))
    const beads = []
    for (let j = 0; j < 16; j++) {
      const b = Math.acos(1 - (2 * (j + 0.5)) / 16),
        a = j * 2.4
      beads.push([0.62 * sin(b) * cos(a), 0.62 * cos(b), 0.62 * sin(b) * sin(a), 0.3])
    }
    grains(ctx, 52, k % 2 ? 0xf0b45c : 0xe9a348, beads, g, 7)
    ctx.animate((t) => show(g, k < Math.round((30 * state(t).store) / 100)))
  })
  flux(ctx, 47, [[4, 3, 0], [5, 9, 2], [7, 14, 2], [9, 19, 2]], { size: 1.05, color: sugar, max: 7, rate: (t) => -state(t).liver / 45, speed: 7 })
  flux(ctx, 47, [[13, 19, 2], [15, 14, 2], [17, 9, 2], [19, 3, 0]], { size: 1.05, color: sugar, max: 7, rate: (t) => state(t).liver / 75, speed: 7, shift: 0.1 })

  // Kas lifi (sol alt) ve yağ hücresi (sağ alt): insülin varken GLUT4 taşıyıcıları zara yerleşir.
  const fibre = ctx.group()
  fibre.position.set(-31, -24, -4)
  finish(
    mesh(
      53,
      grid(60, 40, (u, v) => {
        const a = v * tau
        return [mix(-27, 27, u), 9.3 * cos(a) * (1 + 0.012 * cos(6 * a)), 8.4 * sin(a)]
      }),
      0xe9a08a,
      fibre,
    ),
    "membrane",
    0.34,
  )
  for (let k = 0; k < 7; k++) {
    const a = (k / 6) * tau,
      y = k < 6 ? 4.6 * cos(a) : 0,
      z = k < 6 ? 4.4 * sin(a) - 0.6 : -0.6
    mesh(53, new T.CylinderGeometry(1.95, 1.95, 53, 26).rotateZ(PI / 2).translate(0, y - 1, z), 0xc85b50, fibre)
    const bands = []
    for (let j = 0; j < 13; j++) bands.push(new T.CylinderGeometry(2.02, 2.02, 1.7, 26).rotateZ(PI / 2).translate(-24 + j * 4, y - 1, z))
    mesh(53, mergeGeometries(bands), 0x9c3f3c, fibre)
  }
  for (let k = 0; k < 4; k++) ball(53, [-20 + 13 * k, 7.6, 4], [2.6, 0.8, 1.2], 0x7d4a78, null, fibre)
  const fatAt = [33, -25]
  const fat = mesh(54, grid(50, 70, (u, v) => {
    const b = u * PI,
      a = v * tau,
      k = 13.4 * (1 + 0.018 * sin(3 * a) * sin(b) + 0.012 * cos(5 * b))
    return [k * sin(b) * cos(a) * 1.22, k * cos(b), 0.82 * k * sin(b) * sin(a)]
  }), 0xf0c98a)
  fat.position.set(fatAt[0], fatAt[1], -5)
  finish(fat, "membrane", 0.36)
  const drop = ball(54, [fatAt[0] + 0.6, fatAt[1] - 1.2, -5.4], [13.6, 10.2, 8.6], 0xf6d873)
  drop.userData.surface = fat.userData.surface
  ball(54, [fatAt[0] - 13.7, fatAt[1] + 3, -2], [1.5, 3.2, 2.6], 0x8a4d74, [0, 0, -0.25])

  const transporters = []
  for (let k = 0; k < 9; k++) transporters.push({ x: -52 + 5.3 * k, top: -24 + 9.2, z: 0.5, deep: 4.2, k })
  for (let k = 0; k < 5; k++) {
    const x = 24.5 + 4.2 * k
    transporters.push({ x, top: fatAt[1] + 13.4 * Math.sqrt(1 - ((x - fatAt[0]) / 16.4) ** 2) + 0.1, z: 0.5, deep: 1.9, k: k + 9 })
  }
  for (const { x, top, z, deep, k } of transporters) {
    const g = ctx.group()
    for (const s of [-0.5, 0.5]) ball(55, [s, 0, 0], [0.48, 1.25, 0.8], 0x3c78b8, null, g)
    const sac = ball(55, [0, 0, 0], 1.75, 0xf6e2b8, null, g)
    finish(sac, "membrane", 0.42)
    // Bazıları insülin olmadan da zardadır; diğerleri insülin arttıkça yerleşir.
    const need = k % 7 === 0 ? 0.2 : 1.1 + 0.27 * ((k * 5) % 11)
    ctx.animate((t) => {
      const u = ease(span(state(t).i, need, need + 0.5))
      g.position.set(x, mix(top - deep, top, u), z + 2.6 * (1 - u))
      sac.scale.setScalar(1.75 * Math.max(0.001, 1 - u))
      show(sac, u < 1)
    })
    const inside = [
      [x, wave(x) - r + 3, -1],
      [x, mix(-r, top, 0.55), 1.5],
      [x, top, z + 0.4],
      [x + 0.7, top - deep - 1.6, z + 2],
    ]
    flux(ctx, 47, inside, { size: 0.92, color: sugar, max: 2, speed: 6, shift: 0.13 * k, rate: (t) => span(state(t).i, need + 0.2, need + 0.6) })
  }
  // İnsülin reseptörleri zarın kana bakan yüzünde durur.
  for (const [x, y] of [[-46, -14.2], [-28.5, -14.2], [-11, -14.2], [fatAt[0] - 11, fatAt[1] + 10.6], [fatAt[0] + 12, fatAt[1] + 9.8]]) {
    for (const s of [-1, 1]) {
      tube(56, [[x + 0.45 * s, y - 1.5, 1.6], [x + 0.45 * s, y + 0.6, 1.6], [x + 1.15 * s, y + 2, 1.6]], [0.42, 0.42, 0.55], 0x9a5f9a)
    }
    const key = ball(48, [x, y + 2.3, 1.8], 0.85, insulin)
    ctx.animate((t) => {
      const u = ease(span(state(t).i, 1.4, 2))
      key.position.y = y + mix(6, 2.2, u)
      show(key, u > 0)
    })
  }
  pin(11, [-34, 29, 0])
  pin(68, [50, 6.5, -10])
  pin(50, [48, 38, 0])
  pin(51, [cx - 11, cy + 5, 2])
  pin(52, [spots[0][0], spots[0][1], 1])
  pin(53, [-44, -28, 3])
  pin(54, [fatAt[0] + 5, fatAt[1] - 3, 3])
  pin(55, [transporters[0].x, transporters[0].top, 1])
  pin(47, [-60, 1, 0])
  pin(56, [fatAt[0] + 12, fatAt[1] + 10.4, 2])
}

// --------------------------------------------------------- Kalsiyum dengesi
// Toplam kan kalsiyumu, mg/dL. Erişkinde yaklaşık 8,5–10,5 aralığı normaldir.
export const level = (t) => 7 + 5.5 * t
export const pth = (t) => 1 / (1 + Math.exp((level(t) - 9.1) * 3))
export const ct = (t) => 1 / (1 + Math.exp((10.9 - level(t)) * 3.2))
// Akış hızları, en yüksek hızın kesri olarak. Hem tanecikler hem açıklama bunları okur.
export const boneOut = (t) => 0.12 + 0.88 * pth(t)
export const boneIn = (t) => 0.2 + 0.45 * ct(t)
export function calciumCaption(t) {
  const c = Math.round(10 * level(t)) / 10,
    net = boneOut(t) - boneIn(t)
  const name = c < 8.5 ? "düşük" : c <= 10.5 ? "normal aralıkta" : "yüksek"
  const act =
    net > 0.12
      ? "Kemikten kana geçen kalsiyum, kemiğe girenden fazla. Böbrek ve bağırsak da kana kalsiyum kazandırıyor."
      : net > -0.12
        ? "Kemiğin aldığı ve verdiği kalsiyum birbirine yakın."
        : "Kemiğe giren kalsiyum çıkandan fazla" + (c > 10.5 ? ", idrarla atılım da yüksek." : ".")
  return "Kan kalsiyumu " + num(c, 1) + " mg/dL, " + name + ". Salgı, en yüksek düzeye göre parathormonda %" + Math.round(100 * pth(t)) + ", kalsitoninde %" + Math.round(100 * ct(t)) + ". " + act
}

export function calciumBalance(ctx) {
  const { ball, mesh, tube, pin } = ctx
  const rand = seeded(71)
  const x0 = -62,
    x1 = 62,
    r = 7.4
  const wave = vesselBed(ctx, 68, { x0, x1, y: 2, r })
  dissolved(ctx, 57, { x0, x1, wave, r, max: 50, size: 0.92, color: calcium, seed: 8, level: (t) => 4 * level(t) })
  dissolved(ctx, 58, { x0, x1, wave, r, max: 16, size: 0.85, color: parathormone, seed: 18, level: (t) => 16 * pth(t) })
  dissolved(ctx, 59, { x0, x1, wave, r, max: 12, size: 0.85, color: calcitonin, seed: 28, level: (t) => 12 * ct(t) })

  // Tiroit ve paratiroitler arkadan: hormonlar buradan kana verilir.
  const neck = ctx.group()
  neck.position.set(0, 32, -6)
  neck.scale.setScalar(0.62)
  thyroidGland(ctx, neck)
  flux(ctx, 58, [[-11, 25, 3], [-13, 18, 3], [-14, 11, 1], [-12, 4, -1]], { size: 1, color: parathormone, max: 8, rate: pth, speed: 7 })
  flux(ctx, 59, [[11, 25, 3], [13, 18, 3], [14, 11, 1], [16, 4, -1]], { size: 1, color: calcitonin, max: 8, rate: ct, speed: 7, shift: 0.1 })

  // Kemik yüzeyi: katmanlı mineral doku, çukurda osteoklast, düz yüzde osteoblastlar.
  const bx = -41
  const surface = (x) => -19 - 4.6 * Math.exp(-(((x - bx + 8) / 5.6) ** 2)) + 0.5 * sin(x * 0.8)
  const front = (z) => 1 - 0.05 * z
  mesh(60, mergeGeometries([
    grid(70, 14, (u, v) => { const x = mix(bx - 20, bx + 20, u); return [x, surface(x) * front(0), mix(4, -10, v)] }),
    grid(70, 30, (u, v) => { const x = mix(bx - 20, bx + 20, u); return [x, mix(-43 + 1.6 * sin(x * 0.4), surface(x), v), 4] }),
    grid(8, 30, (u, v) => [bx - 20, mix(-43, surface(bx - 20), v), mix(-10, 4, u)]),
    grid(8, 30, (u, v) => [bx + 20, mix(-43, surface(bx + 20), v), mix(4, -10, u)]),
  ].map((g) => g.toNonIndexed())), 0xefd0a0)
  for (let k = 1; k < 7; k++) tube(60, path(50, (t) => { const x = mix(bx - 19.6, bx + 19.6, t); return [x, surface(x) * (1 - 0.13 * k) - 43 * 0.13 * k + 0.25 * sin(x + k), 4.06] }), 0.16, 0xc89c66)
  // Kemik hücreleri mineral dokuda, ince uzantılarıyla birlikte.
  for (let k = 0; k < 11; k++) {
    const x = bx - 17 + 3.4 * k,
      y = surface(x) - 5 - 14 * ((k * 0.618) % 1)
    ball(61, [x, y, 4.2], [1.15, 0.5, 0.4], 0xa8643f, [0, 0, 0.3 * sin(k)])
    for (let j = 0; j < 7; j++) {
      const a = (j / 7) * tau + k
      tube(61, [[x, y, 4.15], [x + 1.6 * cos(a), y + 1.3 * sin(a), 4.2], [x + 2.7 * cos(a + 0.2), y + 2 * sin(a + 0.2), 4.1]], [0.16, 0.09, 0.04], 0xa8643f)
    }
  }
  // Osteoklast: çok çekirdekli, kemiğe bakan yüzü kıvrımlı büyük hücre.
  const ox = bx - 8
  const clast = mesh(62, grid(56, 80, (u, v) => {
    const b = u * PI,
      a = v * tau
    const y = cos(b),
      down = Math.max(0, -y)
    const k = 1 + 0.05 * sin(4 * a + 2 * b) + down * 0.09 * sin(18 * a) * sin(b)
    return [8.4 * k * sin(b) * cos(a), (y > 0 ? 5.4 : 4) * y * k + down * 0.5 * sin(9 * cos(a) * 3), 6 * k * sin(b) * sin(a)]
  }), 0xd98a9a)
  clast.position.set(ox, -17.6, 0)
  finish(clast, "cell", 0.62)
  for (let k = 0; k < 7; k++) {
    const a = k * 0.9
    ball(62, [ox + 4.7 * cos(a), -16.2 + 1.5 * sin(a), 2.4 + 1.6 * sin(k)], [1.35, 1.2, 1], 0x7d4069)
    ball(62, [ox + 4.7 * cos(a) + 0.2, -16 + 1.5 * sin(a), 3.4 + 1.6 * sin(k)], 0.32, 0x4d2243)
  }
  // Osteoblastlar yeni kemik yapar.
  for (let k = 0; k < 6; k++) {
    const x = bx + 3 + 3.1 * k
    const c = mesh(63, rounded(2.9, 4.2, 5, 0.02), k % 2 ? 0x8fb9a8 : 0x9cc4b0)
    c.position.set(x, surface(x) + 2.3, 1)
    ball(63, [x, surface(x) + 3.1, 3.2], [0.85, 0.95, 0.6], 0x466f6a)
  }
  flux(ctx, 57, [[ox, -22.5, 4.6], [ox - 5, -16, 6.4], [ox - 3, -9, 4], [ox + 1, -2, -1]], { size: 1, color: calcium, max: 9, rate: boneOut, speed: 7 })
  flux(ctx, 57, [[bx + 9, -1, -1], [bx + 11, -8, 4], [bx + 11, -14, 5], [bx + 11, -21, 4.6]], { size: 1, color: calcium, max: 9, rate: boneIn, speed: 7, shift: 0.1 })

  // Böbrek tüpü: distal bölümün enine kesiti.
  const kx = 2,
    ky = -29
  for (let k = 0; k < 11; k++) {
    const a = (k / 11) * tau
    const cell = grid(24, 30, (u, v) => {
      const b = a + (u - 0.5) * (tau / 11) * 0.95,
        q = v * tau
      const m = 9.6 + 3.7 * cos(q) * (0.93 + 0.07 * cos(6 * (u - 0.5)))
      const edge = Math.sin(PI * clamp(u, 0.02, 0.98)) ** 0.18
      return [kx + (9.6 + (m - 9.6) * edge) * cos(b), ky + (9.6 + (m - 9.6) * edge) * sin(b), -3 + 5.4 * sin(q) * edge]
    })
    mesh(64, cell, k % 2 ? 0xecb887 : 0xf1c396)
    ball(64, [kx + 10.2 * cos(a), ky + 10.2 * sin(a), 2], [1.6, 1.6, 0.9], 0x9a5a74)
  }
  mesh(64, new T.CircleGeometry(6.4, 40).translate(kx, ky, -6), 0xf8e3b4)
  // Süzüntüdeki kalsiyum: tutulmayanı idrarla gider.
  for (let k = 0; k < 14; k++) {
    const a = k * 2.4,
      d = 4.6 * Math.sqrt((k + 0.5) / 14)
    const m = ball(57, [0, 0, 0], 0.85, calcium)
    ctx.animate((t) => {
      m.position.set(kx + d * cos(a + t * 3), ky + d * sin(a + t * 3), 0.5)
      show(m, k < Math.round(4 + 10 * (1 - pth(t))))
    })
  }
  flux(ctx, 57, [[kx + 2, ky + 5, 1], [kx + 3, ky + 10, 3.6], [kx + 4, ky + 18, 4], [kx + 5, 0, -1]], { size: 1, color: calcium, max: 8, rate: (t) => 0.15 + 0.85 * pth(t), speed: 7, shift: 0.2 })

  // Bağırsak villusu, boyuna kesit: tek sıra epitel, ortada kılcal ağ ve lenf kılcalı.
  const vx = 42,
    base = -43
  const outline = (s, w = 0) => {
    // s: 0 sol taban, 0,5 tepe, 1 sağ taban
    const straight = 0.38
    if (s < straight) return [vx - 8.6 + w, mix(base, -21, s / straight)]
    if (s > 1 - straight) return [vx + 8.6 - w, mix(-21, base, (s - 1 + straight) / straight)]
    const a = PI * (1 - (s - straight) / (1 - 2 * straight))
    return [vx + (8.6 - w) * cos(a), -21 + (8.6 - w) * sin(a)]
  }
  mesh(65, grid(70, 8, (u, v) => { const [x, y] = outline(u, 3.4); return [mix(x, vx, v), mix(y, Math.min(y, -21), v), -2] }), 0xf4cdb4)
  const count = 44
  for (let k = 0; k < count; k++) {
    const s = (k + 0.5) / count,
      [x, y] = outline(s, 1.7),
      [ax, ay] = outline(s, 0),
      [ix, iy] = outline(s, 3.4)
    const angle = Math.atan2(ay - iy, ax - ix)
    const c = mesh(65, rounded(3.5, 1.72, 6, 0.01), k % 6 === 4 ? 0xe9d58c : k % 2 ? 0xe59d84 : 0xeba98f)
    c.position.set(x, y, -1)
    c.rotation.z = angle
    ball(65, [mix(ix, ax, 0.3), mix(iy, ay, 0.3), 2.1], [0.6, 0.45, 0.4], 0x8a4d74, [0, 0, angle])
    for (let j = -2; j <= 2; j++)
      tube(65, [[ax - 0.3 * sin(angle) * j, ay + 0.3 * cos(angle) * j, 1.2], [ax - 0.3 * sin(angle) * j + 0.95 * cos(angle), ay + 0.3 * cos(angle) * j + 0.95 * sin(angle), 1.2]], 0.11, 0xc9786a)
  }
  tube(66, [[vx - 3, base, 0], [vx - 3.4, -32, 0.6], [vx - 2.4, -20, 0.6], [vx, -16.6, 0.6], [vx + 2.4, -20, 0.6], [vx + 3.4, -32, 0.6], [vx + 3, base, 0]], 0.85, 0xc0504c)
  for (let k = 0; k < 5; k++) tube(66, path(8, (t) => [vx + mix(-3.3, 3.3, t), -38 + 4 * k + 0.9 * sin(t * PI) * (k % 2 ? 1 : -1), 1]), 0.42, 0xa96a80)
  // Emilen kalsiyum villus kılcalına geçer, oradan dolaşıma katılır.
  const absorb = [[vx + 15, -27, 3], [vx + 9, -26, 3], [vx + 3.2, -25, 2.4], [vx + 0.6, -17, 3], [vx + 1, -9, 4], [vx + 2, -1, -1]]
  flux(ctx, 57, absorb, { size: 1, color: calcium, max: 10, rate: (t) => 0.15 + 0.85 * pth(t), speed: 6, shift: 0.05 })
  // Aktif D vitamini: böbrekte etkinleşir, kanla bağırsağa gelir.
  flux(ctx, 67, [[kx + 11, ky + 7, 3], [kx + 16, ky + 17, 5], [kx + 22, ky + 21, 5], [vx - 9, -17, 5], [vx - 6, -23, 4]], { size: 1.05, color: vitamin, max: 7, rate: pth, speed: 5 })

  pin(5, [9, 34, 4])
  pin(6, [-9.5, 39, 4])
  pin(68, [54, 8.4, -10])
  pin(57, [-56, 3, 0])
  pin(60, [bx + 12, -36, 4])
  pin(62, [ox - 3, -15, 5])
  pin(63, [bx + 3 + 3.1 * 4, -16.6, 3])
  pin(64, [kx + 9, ky - 5, 2])
  pin(65, [vx + 8, -34, 2])
  pin(67, [kx + 18, ky + 18.6, 5])
}

const glucose = "Kan şekeri dengesi",
  mineral = "Kalsiyum dengesi"
export const balanceParts = [
  [47, "Glikoz", "Glucosum", glucose, "Kandaki tanecik sayısı, hesaplanan kan şekeriyle orantılıdır. Hücrelerin temel enerji kaynaklarındandır.", "Öğünden sonra karaciğere giren, açlıkta karaciğerden çıkan taneciklere bak."],
  [48, "İnsülin", "Insulinum", glucose, "Kan şekeri yükselince beta hücrelerinden salgılanır. Kas ve yağ hücrelerinin glikoz almasını, karaciğerin glikojen depolamasını artırır.", "Yeşil tanecik reseptöre bağlanınca mavi taşıyıcıların zara geçişini izle."],
  [49, "Glukagon", "Glucagonum", glucose, "Kan şekeri düşünce alfa hücrelerinden salgılanır. Karaciğerde glikojenin glikoza dönüşümünü uyarır.", "Öğünden saatler sonra mor taneciklerin yeniden arttığını gör."],
  [50, "Karaciğer", "Hepar", glucose, "Fazla glikozu glikojen olarak depolar, açlıkta kana geri verir. Depo azaldıkça amino asit ve laktat gibi maddelerden de glikoz üretir.", "Önündeki hücre bu organdan büyütüldü."],
  [51, "Karaciğer hücresi", "Hepatocytus", glucose, "Glikojen yapımını ve yıkımını yürütür. Glikozu insüline bağlı olmayan taşıyıcılarla alıp verir.", "Hücredeki sarı glikojen tanelerinin sayısını öğün öncesi ve sonrasında karşılaştır."],
  [52, "Glikojen", "Glycogenum", glucose, "Çok sayıda glikozun dallanarak birleştiği depo karbonhidratıdır.", "Modeldeki her tane çok sayıda glikozu temsil eder."],
  [53, "Kas lifi", "Fibra muscularis", glucose, "İnsülin varken glikoz alır, kullanır ya da glikojen olarak saklar. Kas glikojeni kana glikoz olarak verilmez.", "Kas çalışırken taşıyıcılar insülin olmadan da zara yerleşebilir."],
  [54, "Yağ hücresi", "Adipocytus", glucose, "İnsülin etkisiyle glikoz alır ve yağ depolar. Sitoplazmanın büyük bölümünü tek bir yağ damlası kaplar.", "Kenara itilmiş çekirdeği bul."],
  [55, "Glikoz taşıyıcısı", "GLUT4", glucose, "Glikozu kolaylaştırılmış difüzyonla hücreye geçirir. İnsülin yokken çoğu hücre içindeki keseciklerde bekler.", "Mavi taşıyıcıların zara çıkışını izle."],
  [56, "İnsülin reseptörü", "Receptor insulini", glucose, "İnsülin bağlanınca hücre içinde sinyal başlatır. Glikoz bu reseptörden geçmez.", "Tip 2 diyabette hücrelerin bu sinyale yanıtı azalır, tip 1 diyabette ise insülin yeterince üretilemez."],
  [57, "Kalsiyum iyonu", "Ca²⁺", mineral, "Kas kasılması, sinir iletimi ve kanın pıhtılaşması için gereklidir. Vücuttaki kalsiyumun yaklaşık %99’u kemiklerde bulunur.", "Taneciklerin yönünü düşük ve yüksek kan kalsiyumunda karşılaştır."],
  [58, "Parathormon", "Parathormonum", mineral, "Kan kalsiyumu düşünce paratiroitlerden salgılanır. Kemikten kalsiyum çıkışını ve böbrekte geri emilimi artırır, D vitaminini etkinleştirir.", "Kalsiyum yükseldikçe sarı taneciklerin azaldığını gör."],
  [59, "Kalsitonin", "Calcitoninum", mineral, "Kan kalsiyumu yükselince tiroitten salgılanır ve osteoklastları baskılar. Erişkin insanda etkisi parathormonunkinden zayıftır.", "Kırmızı tanecikler çubuğun sonuna doğru çoğalır."],
  [60, "Kemik dokusu", "Textus osseus", mineral, "Kalsiyumun en büyük deposudur. Yüzeyinde yıkım ve yapım sürekli birlikte yürür.", "Kesitteki ince çizgiler kemik katmanlarıdır."],
  [61, "Osteosit", "Osteocytus", mineral, "Kemik dokusunun içindeki olgun hücredir. İnce uzantılarıyla komşu hücrelere bağlanır.", "Kesit yüzündeki yıldız biçimli hücreleri bul."],
  [62, "Osteoklast", "Osteoclastus", mineral, "Kemiği eriten çok çekirdekli hücredir. Kalsiyum serbest kalır.", "Parathormon osteoklastları doğrudan değil, osteoblastlardan gelen sinyaller aracılığıyla etkinleştirir."],
  [63, "Osteoblast", "Osteoblastus", mineral, "Yeni kemik yapan hücredir. Kalsiyum bu yeni dokuda birikir.", "Kemik yüzeyinde yan yana dizilen yeşil hücreleri bul."],
  [64, "Böbrek tüpü", "Tubulus renalis", mineral, "Süzülen kalsiyumun büyük bölümü geri emilir. Parathormon distal tüpte geri emilimi artırır, kalanı idrarla atılır.", "Parathormon azaldıkça kanalın içinde kalan taneciklerin arttığını gör."],
  [65, "Bağırsak villusu", "Villus intestinalis", mineral, "Besinlerle alınan kalsiyum buradan emilir. Aktif D vitamini emilimi artırır.", "Fırçamsı kenarlı epitel hücrelerini ve aralarındaki sarı goblet hücrelerini bul."],
  [66, "Villus kılcalları", "Vasa capillaria villi", mineral, "Emilen kalsiyumu alıp kan dolaşımına katar.", "Villusun ortasındaki kırmızı ağı izle."],
  [67, "Aktif D vitamini", "Calcitriolum", mineral, "D vitamini son etkin biçimine böbrekte, parathormonun uyarısıyla dönüşür. Kanla bağırsağa ulaşır.", "Etkinleşme en çok proksimal tüpte olur, modelde böbreği tek bir tüp kesiti temsil eder. Yolun kan içindeki bölümü kısaltıldı. Bağırsaktaki etkisi saatler ve günler içinde ortaya çıkar."],
  [68, "Kan damarı", "Vas sanguineum", "Kan şekeri dengesi", "Hormonları ve besinleri organlar arasında taşır. Önü açık çizildi, içindeki tanecik sayıları hesaplanan düzeylerden gelir.", "Organların gerçekte ayrı damarları vardır. Modelde hepsi tek bir damarda birleştirildi."],
]
export const balanceViews = [
  {
    name: "Kan şekeri",
    hash: "seker",
    hint: "Turuncu glikoz, yeşil insülin, mor glukagon. Bir öğünü ve ardından gelen açlığı izle.",
    labels: [11, 51, 50, 47, 53, 54, 68, 52, 55, 56],
    eye: [0.05, 0.1, 1],
    motion: "Öğün ve sonrası",
    seconds: 20,
    inspectAt: { 48: 0.1, 49: 0.1 },
    caption: sugarCaption,
    draw: bloodSugar,
  },
  {
    name: "Kalsiyum",
    hash: "kalsiyum",
    hint: "Kan kalsiyumunu değiştir. Mavi kalsiyumun kemik, böbrek ve bağırsaktaki yönünü izle.",
    labels: [6, 5, 68, 60, 64, 65, 57, 62, 63, 67],
    eye: [0.05, 0.08, 1],
    motion: "Kan kalsiyumunu artır",
    seconds: 16,
    caption: calciumCaption,
    draw: calciumBalance,
  },
]
