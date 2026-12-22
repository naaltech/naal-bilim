import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"
import { grid, path, red, blue, tau, sin, cos, PI } from "./shape.js"
import { finish, stamp } from "../lab/materials.js"
import { seeded, num, int, mix, span, ease, loop } from "../lab/kit.js"
import { show } from "../biyoloji/forms.js"

const gold = 0xf3c267
export const pigments = { water: 0x4f9fce, sodium: 0x8a63b0, glucose: 0xe2862c, urea: 0x6f8f3a, acid: 0xc8405a }

// Süzülen miktarın kanalda kalan yüzdesi. Değerler bölümün sonundaki yaklaşık ders kitabı ortalamalarıdır
// (ADH varken). Duraklar: süzülme, proksimal tüp sonu, inen kol sonu, çıkan kol sonu, distal tüp sonu, idrar.
export const remaining = {
  water: [100, 35, 20, 20, 12, 1],
  sodium: [100, 35, 35, 10, 5, 1],
  glucose: [100, 0, 0, 0, 0, 0],
  urea: [100, 50, 50, 50, 50, 45],
}
export const stages = ["Proksimal tüp", "Henle kulpunun inen kolu", "Henle kulpunun çıkan kolu", "Distal tüp", "İdrar toplama kanalı"]
// Yolculuğun zaman aralıkları: her durak çubukta aynı uzunlukta yer kaplamaz.
const marks = [0.06, 0.32, 0.47, 0.64, 0.8, 1]
const start = marks[0]
export function place(t) {
  if (t < start) return [0, 0]
  const i = Math.min(4, marks.findIndex((m, k) => k && t <= m) - 1)
  return [i, (t - marks[i]) / (marks[i + 1] - marks[i])]
}
export function left(name, t) {
  const [i, u] = place(t),
    levels = remaining[name]
  return mix(levels[i], levels[i + 1], u)
}
const percent = (x) => "%" + (x > 0 && x < 1 ? "1’den az" : Math.round(x))
export function tubuleCaption(t) {
  if (t < start) return "Bowman kapsülü. Süzüntüdeki her maddenin miktarı %100 kabul edildi."
  const [i] = place(t)
  const values = ["su " + percent(left("water", t)), "sodyum " + percent(left("sodium", t)), "glikoz " + percent(left("glucose", t)), "üre " + percent(left("urea", t))]
  return (t === 1 ? "İdrar" : stages[i]) + ". Süzülenin kanalda kalan kısmı: " + values.join(", ") + "."
}

const proximal = [[-22, 21, 1], [-18, 13, 3], [-24, 8, 5], [-32, 13, 3], [-42, 9, 1], [-39, 0, 0], [-25, -1, 0], [-15, 6, 1], [-11, -2, 0]]
const descending = [[-11, -2, 0], [-10, -15, 0], [-9, -36, 1], [-8, -48, 2], [-3, -51, 2]]
const ascending = [[-3, -51, 2], [2, -48, 2], [4, -31, 1], [4, 0, 1], [2, 20, -2], [-6, 26, -4], [-15, 31, -4]]
const distal = [[-15, 31, -4], [-10, 40, -4], [3, 41, 1], [14, 31, 3], [10, 20, 2], [16, 13, 1], [26, 17, 3], [25, 28, 4], [32, 33, 4], [43, 23, 0]]
const duct = [[43, 23, 0], [43, 5, 0], [43, -15, 1], [44, -53, 2]]
const segments = [proximal, descending, ascending, distal, duct]
const curve = (points) => new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
// Proksimal tüpten distal tüpün sonuna kadar tek kesintisiz eğri. Bölümler bu eğrinin parçalarıdır,
// bu yüzden birleşme yerlerinde ne yön ne de çap sıçrar.
const chain = segments.slice(0, 4)
const joined = curve(chain.flatMap((points, i) => (i ? points.slice(1) : points)))
const joints = chain.reduce((list, points) => [...list, list.at(-1) + points.length - 1], [0]).map((k, _i, all) => k / all.at(-1))
class Part extends T.Curve {
  constructor(a, b) {
    super()
    this.a = a
    this.b = b
  }
  getPoint(u, target) {
    return joined.getPoint(mix(this.a, this.b, u), target)
  }
}
const tracks = [...chain.map((_, i) => new Part(joints[i], joints[i + 1])), curve(duct)]
const widths = [3.9, 2.7, 2.9, 3.5, 4.4]
export function radius(stage, u) {
  const w = widths[stage]
  if (stage === 4) return w
  const join = (k) => (widths[stage] + widths[k]) / 2
  if (stage > 0 && u < 0.12) return mix(join(stage - 1), w, ease(u / 0.12))
  if (stage < 3 && u > 0.88) return mix(w, join(stage + 1), ease((u - 0.88) / 0.12))
  return w
}

export function tubuleJourney(ctx, corpuscle) {
  const { tube, ball, pin } = ctx
  corpuscle(ctx, false)
  // Saydam kanal duvarı: tanecikler gerçekten içeride ilerler. Hücre çekirdekleri duvarın epitel olduğunu gösterir.
  segments.forEach((points, i) => {
    const c = i === 4 ? curve([[43, 41, 0], ...points]) : tracks[i]
    const w = (u) => (i === 4 ? widths[4] : radius(i, u))
    // Komşu bölümler son halkayı paylaşır. Uçlar kapaksızdır, kanalın içi kesintisiz görünür.
    const rings = Math.round(c.getLength() * 1.6),
      normals = []
    const wall = grid(rings, 32, (u, v) => {
      const d = c.getTangentAt(u),
        side = new T.Vector3(0, 0, 1).cross(d).normalize()
      const out = side.clone().multiplyScalar(cos(v * tau)).addScaledVector(d.cross(side), sin(v * tau))
      normals.push(...out.toArray())
      return c.getPointAt(u).addScaledVector(out, w(u)).toArray()
    })
    wall.setAttribute("normal", new T.Float32BufferAttribute(normals, 3))
    finish(ctx.mesh(13 + i, wall, i === 4 ? 0xd98940 : gold), "membrane", 0.26)
    const n = Math.round(c.getLength() / 4.2)
    const nuclei = [],
      base = new T.SphereGeometry(1, 10, 7)
    for (let k = 0; k <= n; k++)
      for (let j = 0; j < 3; j++) {
        const u = (k + 0.3 * j) / (n + 1),
          p = c.getPointAt(u),
          d = c.getTangentAt(u)
        const side = new T.Vector3(0, 0, 1).cross(d).normalize(),
          up = d.clone().cross(side)
        // Ön yüz açık kalsın, çekirdekler kenarlara ve arkaya dizilsin.
        const a = [0.12, PI - 0.12, 1.5 * PI][j] + 0.2 * sin(k * 2.3)
        p.addScaledVector(side, (w(u) - 0.25) * cos(a)).addScaledVector(up, (w(u) - 0.25) * sin(a))
        nuclei.push(base.clone().scale(0.5, 0.5, 0.36).translate(p.x, p.y, p.z))
      }
    ctx.mesh(13 + i, mergeGeometries(nuclei), i === 4 ? 0xb9783c : 0xd0a052)
  })
  // Tüp çevresi kılcalları: proksimal ve distal kıvrımların arkasında, kulpun yanında.
  const vessel = [
    [-50, 34, 1], [-55, 22, -5], [-51, 6, -6], [-45, -7, -6], [-27, -9, -6], [-17, -13, -4], [-15.5, -43, -1], [-9, -57, 1], [5, -57, 2], [10.5, -42, 1], [10.5, -13, 0], [19, 4, -3], [35, 5, -4],
  ]
  tube(19, vessel, 1.5, 0xaf5361)
  // Yan dallar ana damarın üzerindeki noktadan ayrılır.
  const main = curve(vessel).getSpacedPoints(200)
  const root = (x, y, z) => {
    const p = new T.Vector3(x, y, z)
    return main.reduce((a, b) => (b.distanceToSquared(p) < a.distanceToSquared(p) ? b : a)).toArray()
  }
  tube(19, [root(-50, 13, -6), [-38, 16.5, -5], [-28, 15, -6], [-18, 7.5, -6], [-17, -13, -4]], 1.05, 0xb55561)
  tube(19, [root(10.5, -8, -1), [9, 14, -4], [5, 31, -6], [19, 36, -5], [33, 24, -4], [35, 5, -4]], 1.05, 0x9a5c7a)
  tube(19, [[35, 5, -4], [36.4, -13, 0], [35.5, -34, 0], [36, -54, 0]], 1.9, blue)
  for (let i = 0; i < 6; i++) {
    const y = -15 - i * 6
    tube(19, [[-16, y, -2], [-6, y - 2, -4], [3, y - 1, -4], [10.5, y, 0]], 0.56, 0xb46470)
  }
  ball(11, [-50, 34, 1], 1.7, red)
  const blood = curve(vessel).getSpacedPoints(90)
  blood.push(...curve([[35, 5, -4], [36.4, -13, 0], [35.5, -34, 0], [36, -54, 0]]).getSpacedPoints(30))
  const nearest = (p) => blood.reduce((a, b) => (b.distanceToSquared(p) < a.distanceToSquared(p) ? b : a))

  // Tanecikler: her madde için kalan yüzde, taneciğin kanaldan çıkacağı anı belirler.
  const rand = seeded(29)
  const species = [
    [27, "water", 40, 0.85],
    [28, "sodium", 20, 1.02],
    [29, "glucose", 10, 1.35],
    [30, "urea", 20, 1.02],
  ]
  for (const [id, name, count, size] of species)
    for (let i = 0; i < count; i++) {
      // Sıradaki taneciğin temsil ettiği yüzde dilimi, kalan miktar onun altına inince kana geçer.
      const share = (100 * (i + 0.5)) / count
      let exit = 2
      if (remaining[name][5] < share && !(name === "water" && i === 0) && !(name === "sodium" && i === 0))
        for (let k = 0; k <= 400; k++)
          if (left(name, start + ((1 - start) * k) / 400) < share) {
            exit = start + ((1 - start) * k) / 400
            break
          }
      const a = rand() * tau,
        r = Math.sqrt(rand()) * 0.62,
        lag = (rand() - 0.5) * 0.085
      const seat = new T.Vector3(-30 + 9 * cos(a) * r - 1, 29 - 9 * Math.abs(sin(a)) * r - 2, 9)
      const m = ball(id, seat.toArray(), size, pigments[name])
      const inside = (t, out) => {
        const [stage, u] = place(Math.max(start, Math.min(1, t + lag * Math.min(1, (t - start) * 8, (1 - t) * 8))))
        const c = tracks[stage],
          w = radius(stage, u) - size - 0.5
        c.getPointAt(Math.max(0, Math.min(1, u)), out)
        const d = c.getTangentAt(Math.max(0, Math.min(1, u)))
        const side = new T.Vector3(0, 0, 1).cross(d).normalize()
        const up = d.cross(side)
        return out.addScaledVector(side, w * r * 1.35 * cos(a)).addScaledVector(up, w * r * 1.35 * sin(a))
      }
      const door = new T.Vector3(),
        goal = new T.Vector3()
      if (exit < 2) {
        inside(exit, door)
        goal.copy(nearest(door))
      }
      const p = new T.Vector3()
      ctx.animate((t) => {
        show(m, true)
        if (t < start) return m.position.copy(seat).lerp(inside(start, p), ease(t / start))
        if (t < exit) return inside(t, m.position)
        const k = span(t, exit, Math.min(1, exit + 0.05))
        m.position.lerpVectors(door, goal, ease(k))
        show(m, k < 1)
      })
    }
  // Salgılama ters yöndedir: hidrojen iyonu kandan distal tüpe ve toplama kanalına geçer.
  for (let i = 0; i < 6; i++) {
    const at = i < 3 ? [3, 0.35 + 0.2 * i] : [4, 0.1 + 0.12 * (i - 3)]
    const end = tracks[at[0]].getPointAt(at[1])
    const begin = nearest(end)
    const when = mix(marks[at[0]], marks[at[0] + 1], at[1]) - 0.05
    const m = ball(31, begin.toArray(), 1.05, pigments.acid)
    ctx.animate((t) => {
      const k = span(t, when, when + 0.05)
      if (k < 1) m.position.lerpVectors(begin, end, ease(k))
      else {
        const [stage, u] = place(t)
        tracks[stage].getPointAt(u, m.position)
        m.position.x += 0.9 * sin(i * 2.1)
        m.position.z += 1.2 * cos(i * 1.7)
      }
    })
  }
  pin(13, [-42, 9, 4])
  pin(14, [-9.5, -31, 3])
  pin(15, [4, -14, 3])
  pin(16, [25, 24, 7])
  pin(17, [43.5, -32, 5])
  pin(19, [36, -44, 2])
  pin(9, [-33, 41, 4])
}

// ------------------------------------------------------------- ADH ve su dengesi
// Günde atılması gereken yaklaşık 600 mOsm çözünen madde sabit; idrarın yoğunluğu hacmi belirler.
export const solute = 600
export const osmolality = (adh) => 50 * 24 ** adh // 50–1200 mOsm/kg
export const volume = (adh) => solute / osmolality(adh)
export const permeability = (adh) => adh
export function adhCaption(t) {
  const osm = osmolality(t),
    where = t < 0.12 ? "ADH yok denecek kadar az. " : t < 0.6 ? "ADH artıyor. " : "ADH yüksek. "
  return (
    where +
    "İdrar yoğunluğu yaklaşık " +
    int(Math.round(osm / 10) * 10) +
    " mOsm/kg, günlük idrar " +
    num(volume(t), 1) +
    " L. " +
    (osm < 290 ? "İdrar kan plazmasından seyreltik." : "İdrar kan plazmasından yoğun.")
  )
}

export function waterChannel(ctx) {
  const { ball, tube, mesh, box, pin } = ctx
  const rand = seeded(53)
  const h = 38 // yarı yükseklik
  // Uzunlamasına açılmış kanal: iki yanda tek sıra kübik esas hücreler, arkada lümenin duvarı.
  mesh(
    17,
    grid(60, 26, (u, v) => {
      const a = PI * v
      return [-11 * cos(a), mix(h, -h, u), -4 - 11 * sin(a) * (1 + 0.02 * sin(u * 40))]
    }),
    0xf0c27c,
  )
  // Arka duvardaki hücre sınırları.
  for (let k = 0; k < 7; k++)
    tube(17, path(20, (t) => [-10.8 * cos(PI * t), h - 5.4 - 10.8 * k + 0.5 * sin(t * 9 + k), -3.8 - 10.8 * sin(PI * t)]), 0.28, 0xc98a44)
  for (let j = 1; j < 4; j++)
    tube(17, path(30, (t) => [-10.8 * cos((PI * j) / 4), mix(h, -h, t), -3.8 - 10.8 * sin((PI * j) / 4) + 0.2 * sin(t * 50)]), 0.24, 0xc98a44)
  const size = 10.4,
    rows = 7
  const cells = []
  for (const s of [-1, 1])
    for (let i = 0; i < rows; i++) {
      const y = h - 5.4 - 10.8 * i,
        x = s * 17
      const block = (w, height, d) =>
        grid(40, 60, (u, v) => {
          const a = v * tau,
            b = (u - 0.5) * PI
          // Köşeleri yuvarlatılmış prizma (süperelips).
          const f = (q, e) => Math.sign(q) * Math.abs(q) ** e
          return [
            (w / 2) * f(cos(b), 0.28) * f(cos(a), 0.28) * (1 + 0.012 * sin(9 * a)),
            (height / 2) * f(sin(b), 0.28),
            (d / 2) * f(cos(b), 0.28) * f(sin(a), 0.28),
          ]
        })
      const g = ctx.group()
      g.position.set(x, y, -5)
      const body = mesh(32, block(11.6, size, 12), 0xf1b98a, g)
      finish(body, "cell", 0.42)
      ball(32, [s * 2, 0.4, -1], [2.7, 2.9, 2.6], 0x9c5a78, null, g)
      ball(32, [s * 2.7, 1.1, 1], 0.7, 0x6b3557, null, g)
      for (let k = 0; k < 3; k++) ball(32, [s * (0.5 + 1.6 * k), -3.4 + 0.3 * k, 1.5 - k], [1.35, 0.6, 0.7], 0xd0745c, [0, 0, 0.5 * k], g)
      cells.push({ s, x, y, i })
    }
  // Bazal zar ve çevre doku: aşağı indikçe daha yoğun (öz bölgesi).
  for (const s of [-1, 1]) {
    box(17, [s * 23.4, 0, -5], [0.7, 2 * h, 12], 0xb87c4c)
    for (let i = 0; i < 74; i++) {
      const u = rand() ** 0.6
      ball(28, [s * (25.3 + (s > 0 ? 6.5 : 15) * rand()), h - 2 * h * u, -10 + 10 * rand()], 0.6, pigments.sodium)
    }
  }
  // Düz kılcal (vasa recta) geri emilen suyu alır.
  mesh(
    19,
    grid(60, 26, (u, v) => {
      const a = PI * v
      return [39 - 5.6 * cos(a), mix(h, -h, u), -6 - 5.6 * sin(a)]
    }),
    0xc9707a,
  )
  for (const s of [-1, 1]) tube(19, path(20, (t) => [39 + s * 5.6, mix(h, -h, t), -6]), 0.8, 0xb04d5c)
  for (let i = 0; i < 9; i++) {
    const m = mesh(
      19,
      new T.TorusGeometry(1.7, 1.05, 12, 30).scale(1, 1, 0.62),
      0xb3303a,
    )
    m.rotation.set(0.5 * sin(i), 0.6 + 0.4 * i, 0.3 * i)
    ctx.animate((t) => {
      const u = (i / 9 + t * 2) % 1
      m.position.set(39 + 1.6 * sin(i * 2.2), mix(-h + 3, h - 3, u), -6.5)
    })
  }

  // Akuaporin-2: kesecik içinde bekler, ADH artınca lümen tarafındaki zara taşınır.
  const channel = (g) => {
    for (let k = 0; k < 4; k++) ball(33, [0, 0.52 * cos((k * PI) / 2 + PI / 4), 0.52 * sin((k * PI) / 2 + PI / 4)], [1, 0.46, 0.46], 0x3c78b8, null, g)
  }
  // İğne, zara en son taşınan keseciği gösterir.
  let waiting,
    last = 0
  for (const c of cells) {
    for (let k = 0; k < 4; k++) {
      const g = ctx.group()
      channel(g)
      const film = ball(34, [0, 0, 0], 1.7, 0xf6e2b8, null, g)
      finish(film, "membrane", 0.4)
      const home = new T.Vector3(c.x + c.s * (-1.8 + 1.3 * (k % 2)), c.y - 2.6 + 1.9 * k, 2.6)
      const seat = new T.Vector3(c.x - c.s * 5.9, c.y - 3.4 + 2.3 * k, 0.6)
      // Hücreden hücreye ve kanaldan kanala farklı ADH düzeylerinde yerleşir.
      const need = 0.08 + 0.8 * (((c.i * 4 + k * 5 + (c.s > 0 ? 3 : 0)) % 17) / 17)
      if (home.x < 0 && c !== cells[4] && need > last) {
        last = need
        waiting = home
      }
      ctx.animate((t) => {
        const u = ease(span(t, need, need + 0.1))
        g.position.lerpVectors(home, seat, u)
        film.scale.setScalar(1.7 * Math.max(0.001, 1 - u))
        show(film, u < 1)
      })
    }
    // Kan tarafındaki zarda reseptör her zaman bulunur, ADH oraya bağlanır.
    const rx = c.x + c.s * 6.1
    ball(35, [rx, c.y + 2.7, 1], [0.8, 1, 1], 0x8c5a9e)
    ball(35, [rx, c.y + 1.5, 1], [0.7, 0.5, 0.8], 0x8c5a9e)
    const hormone = ball(36, [rx + c.s * 1.4, c.y + 2.2, 1.2], 0.85, 0xf0c93a)
    const need = 0.04 + 0.75 * (((c.i * 3 + (c.s > 0 ? 5 : 0)) % 14) / 14)
    ctx.animate((t) => {
      const u = ease(span(t, need, need + 0.07))
      hormone.position.set(rx + c.s * mix(9, 1.3, u), c.y + mix(5, 2.2, u), 1.2)
      show(hormone, u > 0)
    })
    // Aynı hücreden geçen su. Geçiş yalnız zarda yeterince kanal varken görülür.
    for (let k = 0; k < 3; k++) {
      const order = (c.i * 2 + k * 5 + (c.s > 0 ? 1 : 0)) % 21
      const drop = ball(27, [0, 0, 0], 0.72, pigments.water)
      ctx.animate((t) => {
        const on = permeability(t) > 0.1 + (0.85 * order) / 21
        show(drop, on)
        const u = (t * 6 + k / 3 + c.i * 0.17) % 1
        drop.position.set(mix(c.x - c.s * 10, c.x + c.s * (c.s > 0 ? 20 : 11), u), c.y - 3 + 2.6 * k + 0.6 * sin(u * 7), 1.4 - 4 * u)
        drop.scale.setScalar(0.72 * Math.max(0.001, Math.min(1, u * 8, (1 - u) * 8)))
      })
    }
  }
  // Lümendeki su: aşağıda kalan miktar geçirgenliğe göre azalır.
  const n = 84
  for (let i = 0; i < n; i++) {
    const m = ball(27, [0, 0, 0], 0.8, pigments.water)
    const a = rand() * PI,
      r = 8.4 * Math.sqrt(rand()),
      order = ((i * 37) % n) / n
    ctx.animate((t) => {
      const u = (i / n + t * 1.5) % 1
      m.position.set(r * cos(a), mix(h - 1, -h + 1, u), -4 - 0.9 * r * sin(a) + 1.5)
      const kept = 1 - (1 - volume(t) / volume(0)) * u ** 0.8
      show(m, order < kept)
    })
  }
  // Atılacak çözünenler lümende kalır.
  for (let i = 0; i < 12; i++) {
    const m = ball(30, [0, 0, 0], 0.95, pigments.urea)
    const x = 7 * sin(i * 2.4)
    ctx.animate((t) => {
      const u = (i / 12 + t * 1.5) % 1
      m.position.set(x, mix(h - 1, -h + 1, u), -2.5 - 2 * cos(i))
    })
  }
  // Alttaki kap günlük idrar hacmini aynı hesapla gösterir.
  const top = -h - 5,
    deep = 21
  const cup = mesh(0, new T.CylinderGeometry(9.5, 8.6, deep, 48, 1, true).translate(0, top - deep / 2, -4), 0xcfdde4)
  finish(cup, "glass", 0.2)
  const fluid = mesh(37, new T.CylinderGeometry(9, 8.3, 1, 48).translate(0, 0.5, 0), 0xe9c74a)
  fluid.position.set(0, top - deep + 0.5, -4)
  const lightUrine = new T.Color(0xf4e7a4).convertLinearToSRGB(),
    darkUrine = new T.Color(0xd9962a).convertLinearToSRGB()
  ctx.animate((t) => {
    fluid.scale.y = Math.max(0.5, ((deep - 1.5) * volume(t)) / volume(0))
    fluid.userData.pigment.copy(lightUrine).lerp(darkUrine, t)
  })
  for (const l of [4, 8, 12]) {
    const y = top - deep + 0.5 + ((deep - 1.5) * l) / volume(0)
    tube(0, [[7.5, y, 5], [9.8, y, 3]], 0.18, 0x5b6b78)
    stamp(ctx, 0, l + " L", [13.6, y, 3], 2.7)
  }
  pin(17, [0, 30, -14])
  pin(32, [-17, cells[1].y, 1])
  pin(33, [-11, cells[4].y, 1])
  pin(34, [waiting.x, waiting.y, 4])
  pin(35, [23, cells[4].y + 2.7, 2])
  pin(36, [24, cells[2].y + 2.2, 2])
  pin(27, [3, -6, 0])
  pin(28, [-32, -26, -3])
  pin(19, [40, 14, -10])
  pin(37, [0, top - deep + 2, 4])
}

const substance = "Taşınan maddeler",
  hormone = "ADH ve su dengesi"
export const transportParts = [
  [27, "Su", "Aqua", substance, "Günde yaklaşık 180 litre süzüntünün %99’u geri emilir. Proksimal tüp ve inen kolda osmozla, toplama kanalında ADH etkisiyle kana döner.", "Çıkan kolda su oranı değişmez, çünkü bu bölüm suya geçirgen değildir."],
  [28, "Sodyum iyonu", "Na⁺", substance, "Aktif taşımayla geri emilir. Suyun ve birçok maddenin geri emilimi bu taşımaya bağlıdır.", "Aldosteron distal tüpün sonunda ve toplama kanalında geri emilimi artırır, potasyum atılımını da hızlandırır."],
  [29, "Glikoz", "Glucosum", substance, "Normal koşullarda tamamı proksimal tüpte sodyumla birlikte geri emilir ve idrarda bulunmaz.", "Kan şekeri çok yükselirse taşıyıcılar doygunluğa ulaşır, fazlası idrara geçer."],
  [30, "Üre", "Urea", substance, "Karaciğerde oluşan azotlu atıktır. Bir bölümü pasif olarak geri emilir, kalanı idrarla atılır.", "Bir kısmı öz bölgesinde dolaşır ve yoğunluk farkına katkı verir. Bu dolaşım modelde gösterilmedi."],
  [31, "Hidrojen iyonu", "H⁺", substance, "Kandan kanala salgılanır. Böylece kanın pH değeri dengede tutulur.", "Hareket yönünü geri emilen maddelerle karşılaştır. Salgılama proksimal tüpte de olur, modelde distal bölüm gösterildi."],
  [32, "Esas hücre", "Epitheliocytus principalis", hormone, "Toplama kanalını döşeyen hücredir. ADH’ye yanıt vererek suya geçirgenliğini değiştirir.", "Hücrenin kanala bakan yüzü ile kana bakan yüzünü ayırt et."],
  [33, "Su kanalı", "Aquaporinum 2", hormone, "Zardan yalnız suyun geçmesini sağlayan proteindir. ADH varken kanala bakan zara yerleşir.", "Çubuğu ilerletip mavi kanalların hücre içinden zara geçişini izle."],
  [34, "Kesecik", "Vesicula", hormone, "Kullanılmayan su kanallarını hücre içinde saklar. Zarla kaynaşınca kanallar yüzeye çıkar.", "ADH azaldığında kanallar yeniden hücre içine alınır."],
  [35, "ADH reseptörü", "Receptor V2", hormone, "Hücrenin kana bakan yüzündedir. Hormon bağlanınca su kanallarının zara taşınmasını başlatan sinyal oluşur.", "Reseptör bu yanıtı veremezse ADH yeterli olsa da idrar seyreltik kalır (böbrek kaynaklı şekersiz diyabet)."],
  [36, "ADH", "Vasopressinum", hormone, "Hipotalamusta üretilir, hipofizin arka lobundan kana verilir. Susuzlukta salgısı artar.", "Eksikliğinde günde litrelerce seyreltik idrar çıkarılır (şekersiz diyabet)."],
  [37, "İdrar", "Urina", hormone, "Günde atılması gereken çözünen miktarı modelde 600 mOsm alındı. Su geri emildikçe aynı miktar daha az hacimde atılır.", "Kaptaki düzey ile açıklamadaki litre değeri aynı hesaptan gelir."],
]

export const transportViews = (corpuscle) => [
  {
    name: "Madde takibi",
    hash: "madde",
    hint: "Mavi su, mor sodyum, turuncu glikoz, yeşil üre. Kırmızı hidrojen iyonları ters yönde, kandan kanala geçer.",
    labels: [9, 13, 14, 15, 16, 17, 19],
    motion: "Süzüntünün yolculuğu",
    seconds: 18,
    caption: tubuleCaption,
    draw: (ctx) => tubuleJourney(ctx, corpuscle),
  },
  {
    name: "ADH etkisi",
    hash: "adh",
    hint: "Toplama kanalının boyuna kesiti. ADH arttıkça su kanalları zara yerleşir ve su kana döner.",
    labels: [17, 32, 33, 34, 35, 36, 28, 19, 37],
    eye: [0.1, 0.08, 1],
    motion: "ADH düzeyini artır",
    seconds: 14,
    caption: adhCaption,
    draw: waterChannel,
  },
]
