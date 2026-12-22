import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"
import { grid, path, tau, sin, cos, PI } from "../organ/shape.js"
import { show } from "../biyoloji/forms.js"
import { finish, stamp } from "../lab/materials.js"
import { seeded, num, mix, span, ease, loop } from "../lab/kit.js"
import { cylinder, grains } from "./sekil.js"

// Kasın uyarılması: motor birimler, sinir–kas kavşağı ve kuvvet eğrileri.
const muscle = 0xd9695a,
  pale = 0xe9b7a0,
  membrane = 0xeea88a,
  nerve = 0xeec36a,
  purple = 0x80609a,
  calcium = 0x2c5fb3,
  transmitter = 0xe08a2e,
  reticulum = 0x79aaa2,
  paper = 0xf3ead8,
  ink = 0x4b4a55

const paint = (m, color) => m.userData.pigment.set(color).convertLinearToSRGB()
const blend = (a, b, k) => new T.Color(a).lerp(new T.Color(b), k).getHex()

// ---------------------------------------------------------------- Motor birim
// Küçük motor nöronların uyarılma eşiği düşüktür, önce onlar devreye girer (boyut ilkesi).
export const units = [
  { fibres: 4, threshold: 2, soma: 3.1, color: 0x3f9b8f },
  { fibres: 9, threshold: 4.5, soma: 3.9, color: 0xe2a035 },
  { fibres: 18, threshold: 7, soma: 4.8, color: 0x8a68a8 },
]
export const strength = (t) => 10 * t
export const recruited = (t) => units.filter((u) => strength(t) >= u.threshold)
export const fibreCount = units.reduce((n, u) => n + u.fibres, 0)

export function unitCaption(t) {
  const on = recruited(t),
    n = on.reduce((sum, u) => sum + u.fibres, 0)
  const head = "Uyarı şiddeti " + num(strength(t)) + " birim. "
  if (!n) return head + "Hiçbir motor birimin eşiği aşılmadı, kasılma yok."
  return (
    head +
    on.length +
    " motor birim etkin, " +
    fibreCount +
    " liften " +
    n +
    " tanesi tam yanıt veriyor." +
    (on.length < units.length ? " Kuvvet, yeni birimler katıldıkça artar." : " Bütün birimler etkin.")
  )
}

export function motorUnits(ctx) {
  const { tube, ball, mesh, pin } = ctx
  // Omurilik kesiti: önde (altta) motor nöronların bulunduğu boynuzlar.
  const cord = (r, a) => [-60 + 19 * r * cos(a) * (1 + 0.05 * cos(4 * a)), 14 + 15.5 * r * sin(a) * (1 - 0.1 * Math.max(0, -sin(a)) ** 12)]
  const slab = (id, outline, z0, z1, color) => {
    const c = outline.reduce((s, p) => [s[0] + p[0] / outline.length, s[1] + p[1] / outline.length], [0, 0])
    const n = outline.length
    mesh(
      id,
      grid(12, n, (u, _v, i, j) => {
        const p = outline[j % n]
        const k = i < 4 ? i / 4 : i > 8 ? (12 - i) / 4 : 1
        const z = i < 4 ? z1 : i > 8 ? z0 : mix(z1, z0, (i - 4) / 4)
        return [mix(c[0], p[0], k), mix(c[1], p[1], k), z]
      }),
      color,
    )
  }
  slab(21, loop(64, (u) => cord(1, u * tau)), -7, 5, 0xf2dcb4)
  // Kelebek biçimli boz madde: geniş ön boynuzlar aşağıda, dar arka boynuzlar yukarıda.
  const wing = [
    [0, 2.2], [2.5, 2.6], [4.4, 6], [6.2, 10.4], [7.6, 10.2], [7.4, 6], [6.6, 2], [8.6, -1.5], [10.6, -5.5], [9.6, -9], [6, -9.4], [3.6, -6], [2.4, -2], [0, -1.8],
  ]
  const wings = [...wing, ...wing.slice(1, -1).reverse().map(([x, y]) => [-x, y])]
  const smooth = new T.CatmullRomCurve3(wings.map(([x, y]) => new T.Vector3(x - 60, y + 14, 0)), true).getPoints(110).slice(0, -1)
  slab(22, smooth.map((p) => [p.x, p.y]), 3, 6.1, 0xd9a08c)
  ball(21, [-60, 14.4, 6.2], [0.9, 0.7, 0.5], 0x9c6a62)
  // Beyaz maddede uzunlamasına giden aksonların kesitleri.
  const rand = seeded(17),
    tracts = []
  while (tracts.length < 190) {
    const a = rand() * tau,
      r = 0.55 + 0.4 * rand(),
      [x, y] = cord(r, a)
    if (Math.abs(x + 60) < 11.5 && Math.abs(y - 14) < 11) continue
    tracts.push([x, y, 5.1, 0.42 + 0.25 * rand(), 0.42 + 0.2 * rand(), 0.2])
  }
  grains(ctx, 21, 0xd9b777, tracts)

  // Kas demeti: 31 lif, üç birime dağılır. Aynı birimin lifleri birbirinin arasına serpilir.
  const cells = []
  for (let k = 0; k <= 3; k++)
    for (let i = 0; i < (k ? 6 * k : 1); i++) {
      const a = (i / (6 * k || 1)) * tau + 0.26 * k
      if (k === 3 && i % 3 === 2) continue
      cells.push([6.9 * k * cos(a), 6.9 * k * sin(a)])
    }
  const front = cells.map((c, i) => ({ y: c[0], z: c[1], i })).sort((a, b) => b.z - a.z)
  // Ön yüzdeki lifler her birimden örnek içersin.
  const owner = []
  const pattern = [2, 1, 2, 0, 2, 1, 2, 2, 1]
  const left = units.map((u) => u.fibres)
  front.forEach((c, i) => {
    let u = pattern[i % pattern.length]
    while (!left[u]) u = (u + 1) % 3
    left[u]--
    owner[c.i] = u
  })
  const x0 = 6,
    x1 = 66
  const fibres = cells.map(([y, z], i) => {
    const g = ctx.group()
    g.position.set((x0 + x1) / 2, y, z)
    const u = owner[i]
    const m = mesh(
      4,
      grid(60, 22, (s, v) => {
        const a = v * tau,
          r = 3.15 * Math.min(1, sin(PI * Math.min(1, Math.max(0, 0.02 + s * 0.96))) * 5) * (1 + 0.025 * cos(5 * a))
        return [(s - 0.5) * (x1 - x0), r * cos(a), r * sin(a)]
      }),
      pale,
      g,
    )
    const bands = mergeGeometries(
      loop(17, (_, k) => new T.TorusGeometry(3.16, 0.17, 6, 26).rotateY(PI / 2).translate(-24 + 3 * k, 0, 0)),
    )
    const stripes = mesh(4, bands, 0xb5665a, g)
    return { g, m, stripes, u, y, z }
  })
  // Uçlarda lifleri toplayan tendon.
  for (const s of [-1, 1]) {
    const at = s < 0 ? x0 : x1
    for (const [y, z] of cells)
      tube(1, [[at - s * 0.6, y, z], [at + s * 5, y * 0.62, z * 0.62], [at + s * 13, y * 0.28, z * 0.28]], [1.9, 1.25, 0.8], 0xefd7b6)
  }

  // Motor nöronlar ön boynuzda. Aksonlar ön kökten çıkar, kasta dallanır.
  const somas = [
    [-51.2, 9.4],
    [-54.6, 6.9],
    [-50.9, 4.6],
  ]
  const active = units.map(() => [])
  units.forEach((unit, u) => {
    const [x, y] = somas[u]
    const body = ball(18, [x, y, 7], [unit.soma * 0.52, unit.soma * 0.46, unit.soma * 0.42], unit.color)
    ball(18, [x + 0.2, y + 0.1, 7 + unit.soma * 0.36], unit.soma * 0.16, 0x5b3a55)
    for (let k = 0; k < 6; k++) {
      const a = 1.2 + k * 0.72 + u
      tube(18, [[x, y, 7], [x + 2.1 * cos(a), y + 2 * sin(a), 7.3], [x + (3.1 + 0.6 * sin(k)) * cos(a + 0.25), y + 3 * sin(a + 0.25), 7]], [0.62, 0.3, 0.09], unit.color)
    }
    const lane = (u - 1) * 2.1
    const trunk = [
      [x, y, 7],
      [x + 5, y - 5, 7],
      [-40, -8 + lane, 8],
      [-26, -15 + lane, 12],
      [-13, -15 + lane * 1.4, 22],
      [-5, -9 + lane * 1.6, 25],
    ]
    tube(19, trunk, 0.52 + 0.12 * u, unit.color)
    // Miyelin kılıf, düğümlerle kesintiye uğrar.
    const curve = new T.CatmullRomCurve3(trunk.map((p) => new T.Vector3(...p)))
    const sheaths = loop(9, (s) => {
      const a = 0.2 + s * 0.8
      return tube(19, path(6, (k) => curve.getPointAt(a + 0.078 * k).toArray()), [0.6, 1.1 + 0.12 * u, 1.15 + 0.12 * u, 0.6], blend(unit.color, 0xfff0d0, 0.62))
    })
    active[u].push(body, ...sheaths)
    const root = curve.getPointAt(1)
    const mine = fibres.filter((f) => f.u === u)
    mine.forEach((f, k) => {
      const end = new T.Vector3(16 + 5.5 * (k % 4) + 3 * u, f.y, f.z)
      const out = new T.Vector3(0, f.y, f.z)
      if (out.lengthSq() < 1) out.set(0, 0, 1)
      out.normalize()
      end.addScaledVector(out, 3.2)
      // Dal, lifler arasındaki bağ dokusundan geçip kendi lifine ulaşır.
      const mid = new T.Vector3(3, end.y * 0.9 - 1, end.z + 3)
      const points = [root.toArray(), root.clone().lerp(mid, 0.55).toArray(), mid.toArray(), end.toArray()]
      tube(19, points, [0.5, 0.42, 0.36, 0.3], unit.color)
      // Uç plak: lif yüzeyine yayılmış birkaç kısa uç.
      for (let j = 0; j < 4; j++) {
        const d = (j - 1.5) * 1.15
        ball(20, [end.x + d, end.y + 0.2 * out.y, end.z + 0.2 * out.z], [0.62, 0.52, 0.52], blend(unit.color, 0x5b3a55, 0.35))
      }
      const track = new T.CatmullRomCurve3([...trunk.slice(0, -1), ...points].map((p) => new T.Vector3(...p)))
      const spark = ball(0, points[0], 0.95, 0xfff1b0)
      ctx.animate((t) => {
        const on = strength(t) >= unit.threshold
        show(spark, on)
        if (on) track.getPointAt((t * 9 + 0.13 * u) % 1, spark.position)
      })
    })
  })
  ctx.animate((t) => {
    units.forEach((unit, u) => {
      const on = strength(t) >= unit.threshold
      for (const f of fibres)
        if (f.u === u) {
          // Uçlar tendona bağlı kalır, etkin lif kalınlaşıp renklenir (eş boylu kasılma).
          paint(f.m, on ? blend(unit.color, muscle, 0.16) : blend(unit.color, pale, 0.72))
          paint(f.stripes, on ? 0x8d3c39 : 0xb98577)
          f.g.scale.set(1, on ? 1.075 : 1, on ? 1.075 : 1)
        }
    })
  })
  pin(18, [somas[2][0], somas[2][1], 8.5])
  pin(21, [-74, 20, 5])
  pin(22, [-66, 7, 6])
  pin(19, [-26, -15, 13])
  const shown = fibres.filter((f) => f.u === 1).sort((a, b) => b.z - a.z)[0]
  pin(20, [19.5, shown.y, shown.z + 3])
  pin(4, [50, front[0].y, front[0].z + 3])
  pin(1, [74, 0, 0])
}

// -------------------------------------------------------- Sinir–kas kavşağı
// Olay sırası tek listeden okunur; hareket ve açıklama aynı aralıkları kullanır.
export const junctionSteps = [
  [0, "1. Uyarı (aksiyon potansiyeli) motor akson boyunca uç düğmeye gelir."],
  [0.13, "2. Uç düğmeye kalsiyum girer. Keseciklerin zarı hücre zarıyla kaynaşır, asetilkolin sinaptik aralığa boşalır."],
  [0.3, "3. Asetilkolin reseptörlere bağlanır. Kanallar açılınca lifin içine sodyum girer ve kas zarında yeni bir uyarı başlar."],
  [0.44, "4. Uyarı sarkolemma boyunca yayılır, T tüpleriyle lifin içine iner. Asetilkolin ise enzimle hemen parçalanır."],
  [0.58, "5. Sarkoplazmik retikulumdan kalsiyum çıkar, troponine bağlanır. Aktinin bağlanma bölgeleri açılır ve kasılma başlar."],
  [0.8, "6. Uyarı bitti. Kalsiyum, ATP harcanarak sarkoplazmik retikuluma geri pompalanır ve lif gevşer."],
]
export const junctionCaption = (t) => junctionSteps.filter(([at]) => t >= at).pop()[1]
export const CA = 36
// Depodan çıkan kalsiyumun payı: salınma ve geri pompalanma.
export const released = (t) => ease(span(t, 0.58, 0.7)) * (1 - ease(span(t, 0.8, 0.99)))

export function junction(ctx) {
  const { tube, ball, mesh, pin } = ctx
  const rand = seeded(83)
  const depth = 13 // Kesit yüzü z = 0'da, doku arkaya uzanır.
  const surface = 6 // Sarkolemmanın yüksekliği.
  const tubules = [21, 47]
  // Zarın profili: kavşak altında derin kıvrımlar, sağda T tüpü girişleri.
  const fold = (x) => {
    const w = Math.max(0, 1 - ((x + 26) / 25) ** 2)
    const dip = Math.max(0, sin(((x + 26) * PI) / 4.4 + PI / 2)) ** 1.4
    const cradle = -7.5 * Math.max(0, 1 - ((x + 26) / 30) ** 2) ** 0.8
    return surface + cradle - (w > 0 ? 6.2 * dip * Math.min(1, w * 3) : 0)
  }
  // Kesitli zar bandı: üst yüz, alt yüz ve öndeki kalınlık.
  const band = (id, points, thick, color, back = depth) => {
    const n = points.length - 1
    const normal = points.map((_, i) => {
      const a = points[Math.max(0, i - 1)],
        b = points[Math.min(n, i + 1)]
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
      return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]
    })
    const at = (i, s, z) => [points[i][0] + normal[i][0] * thick * s, points[i][1] + normal[i][1] * thick * s, z]
    const parts = [
      grid(n, 14, (_u, v, i) => at(i, 0.5, -back * v)),
      grid(n, 14, (_u, v, i) => at(i, -0.5, -back * (1 - v))),
      grid(n, 3, (_u, v, i) => at(i, v - 0.5, 0)),
      grid(n, 3, (_u, v, i) => at(i, 0.5 - v, -back)),
    ]
    return mesh(id, mergeGeometries(parts.map((g) => g.toNonIndexed())), color)
  }
  const runs = [
    [-60, tubules[0] - 1.5],
    [tubules[0] + 1.5, tubules[1] - 1.5],
    [tubules[1] + 1.5, 62],
  ]
  runs.forEach(([a, b], i) => {
    const n = i ? 40 : 260
    band(5, path(n, (t) => [mix(a, b, t), fold(mix(a, b, t))]), 1.5, membrane)
  })
  // T tüpü: zar içeri kıvrılır, tüpün içi hücre dışı sıvıyla süreklidir.
  const bottom = -34
  for (const x of tubules)
    band(
      23,
      [
        [x - 1.5, surface],
        ...path(26, (t) => [x - 1.5 - 0.1 * sin(t * 12), mix(surface - 1, bottom + 2, t)]),
        ...path(12, (t) => [x - 1.5 * cos(PI * t), bottom + 2 - 1.7 * sin(PI * t)]).slice(1, -1),
        ...path(26, (t) => [x + 1.5 - 0.1 * sin(t * 12), mix(bottom + 2, surface - 1, t)]),
        [x + 1.5, surface],
      ],
      0.9,
      0xdc8d78,
      9,
    )

  // Uç düğme: kesilmiş akson ucu, içinde kesecikler ve mitokondriler.
  const bouton = [
    [-29.4, 46], [-29.7, 38], [-31, 31], [-36, 26.5], [-43, 21], [-46.5, 14.5], [-44, 8.2], [-37, 4.4], [-26, 2.6], [-15, 4.4], [-8, 8.2], [-5.5, 14.5], [-9, 21], [-16, 26.5], [-21, 31], [-22.3, 38], [-22.6, 46],
  ]
  const shape = new T.SplineCurve(bouton.map((p) => new T.Vector2(...p))).getPoints(150).map((p) => [p.x, p.y])
  band(24, [...shape].reverse(), 1.2, nerve, 12)
  // Sitoplazma, kesit düzleminin gerisinde.
  mesh(
    24,
    grid(60, 24, (u, v) => {
      const a = shape[Math.round(u * 75)],
        b = shape[150 - Math.round(u * 75)]
      return [mix(a[0], b[0], v), mix(a[1], b[1], v), -7.5 - 4 * sin(PI * v)]
    }),
    0xf7dfa6,
  )
  // Schwann hücresi ve miyelin uç düğmede sona erer.
  for (const s of [-1, 1])
    for (let k = 0; k < 4; k++)
      tube(19, path(14, (t) => [-26 + s * (4.6 + 1.05 * k + (t > 0.85 ? -0.8 * (t - 0.85) * 6 : 0)), 47 - (13 - 1.4 * k) * t, -3]), 0.55, k % 2 ? 0xf6e6c4 : 0xe5c48e)
  // Mitokondriler: kristalar kesit yüzünde görünür.
  for (const [x, y, a] of [
    [-38, 19.5, 0.5],
    [-14.6, 20.4, -0.55],
    [-26, 27.5, 1.5],
  ]) {
    const g = ctx.group()
    g.position.set(x, y, -4)
    g.rotation.z = a
    ball(25, [0, 0, 0], [5, 2.5, 2.6], 0xc9705f, null, g)
    tube(
      25,
      path(60, (t) => [-4.1 + 8.2 * t, 1.7 * Math.sqrt(Math.max(0, 1 - ((t - 0.5) * 1.95) ** 2)) * sin(t * 40), 2.4 * Math.sqrt(Math.max(0.05, 1 - ((t - 0.5) * 1.8) ** 2))]),
      0.32,
      0xf3b79b,
      g,
    )
  }
  // Sinaptik kesecikler. Etkin bölgelerin üstündekiler zarla kaynaşır.
  const zones = [-39.6, -35.2, -30.8, -26.4, -22, -17.6, -13.2]
  const floor = (x) => {
    let best = 99
    for (const [px, py] of shape) if (py < 14 && Math.abs(px - x) < 1.2) best = Math.min(best, py)
    return best
  }
  const vesicles = []
  zones.forEach((x, i) => {
    vesicles.push({ x, y: floor(x) + 3, dock: true, i })
  })
  while (vesicles.length < 34) {
    const x = -44 + 36 * rand(),
      y = 8.5 + 12 * rand()
    if (((x + 26) / 17.5) ** 2 + ((y - 14.5) / 8) ** 2 > 0.95 || y < floor(x) + 5) continue
    if (vesicles.some((v) => Math.hypot(v.x - x, v.y - y) < 3)) continue
    if ([[-38, 19.5], [-14.6, 20.4]].some(([a, b]) => Math.hypot(a - x, b - y) < 5.5)) continue
    vesicles.push({ x, y, i: vesicles.length })
  }
  for (const v of vesicles) {
    const g = ctx.group()
    g.position.set(v.x, v.y, -1.8 - 2 * rand())
    const film = ball(26, [0, 0, 0], 1.45, 0xe9c98f, null, g)
    finish(film, "membrane", 0.5)
    for (let k = 0; k < 5; k++) ball(27, [0.7 * cos(k * 1.257), 0.7 * sin(k * 1.257), 0.25 * cos(k * 3)], 0.42, transmitter, null, g)
    if (!v.dock) continue
    // Keseciğin zarı uç düğmenin zarına katılır.
    const y0 = v.y,
      y1 = floor(v.x) + 0.4
    ctx.animate((t) => {
      const k = ease(span(t, 0.17 + 0.008 * v.i, 0.25 + 0.008 * v.i))
      g.position.y = mix(y0, y1, k)
      g.scale.set(1 + 0.5 * k, Math.max(0.05, 1 - 0.95 * k), 1)
      show(g, k < 0.98)
    })
    // Serbest kalan asetilkolin reseptöre iner, ardından enzimle parçalanıp dağılır.
    for (let k = 0; k < 4; k++) {
      const a = ball(27, [v.x, y1, 0], 0.46, transmitter)
      const crest = v.x + (k < 2 ? -1.6 : 1.6) * (k % 2 ? 1 : 0.55)
      const target = fold(crest) + 1.7
      const start = 0.22 + 0.008 * v.i + 0.006 * k
      ctx.animate((t) => {
        const down = ease(span(t, start, start + 0.1)),
          gone = span(t, 0.46, 0.56)
        a.position.set(mix(v.x, crest, down), mix(y1 - 0.6, target, down) + 1.2 * gone, -1.5 - 1.2 * (k % 2))
        a.scale.setScalar(0.46 * Math.max(0.001, 1 - gone))
        show(a, t >= start && gone < 1)
      })
    }
  }
  // Uç düğmedeki kalsiyum kanalları ve giren kalsiyum.
  zones.forEach((x, i) => {
    const px = x + 2.2,
      y = floor(px)
    if (y > 20) return
    for (const s of [-0.55, 0.55]) ball(28, [px + s, y, 0.4], [0.5, 1.15, 0.8], 0x5a86a8)
    const ion = ball(29, [px, y - 3, 0.9], 0.55, calcium)
    ctx.animate((t) => {
      const k = span(t, 0.12 + 0.005 * i, 0.2 + 0.005 * i)
      ion.position.y = y - 2.2 + 6 * ease(k)
      show(ion, k > 0 && t < 0.3)
    })
  })
  // Kıvrım tepelerindeki asetilkolin reseptörleri: beş alt birim, ortada kanal.
  const crests = []
  for (let k = -5; k <= 5; k++) {
    const x = -26 + 4.4 * k + 2.2
    if (Math.abs(x + 26) < 20) crests.push(x)
  }
  const sodium = []
  crests.forEach((c, j) => {
    for (const d of [-0.95, 0.95]) {
      const x = c + d,
        y = fold(x) + 0.55
      const g = ctx.group()
      g.position.set(x, y, -0.7)
      const petals = loop(5, (u) => ball(30, [0.42 * cos(u * tau), 0, 0.42 * sin(u * tau)], [0.33, 1.15, 0.33], 0x6f77b5, null, g))
      ctx.animate((t) => {
        const k = ease(span(t, 0.3, 0.35)) * (1 - ease(span(t, 0.47, 0.54)))
        petals.forEach((m, i) => m.position.set((0.42 + 0.26 * k) * cos((i / 5) * tau), 0, (0.42 + 0.26 * k) * sin((i / 5) * tau)))
      })
      if (d < 0) sodium.push([x, y, j])
    }
  })
  for (const [x, y, j] of sodium) {
    const ion = ball(31, [x, y + 3, 0.6], 0.5, 0xd8c23c)
    ctx.animate((t) => {
      const k = span(t, 0.32 + 0.004 * j, 0.45 + 0.004 * j)
      ion.position.set(x + 0.8 * sin(k * 5), y + 2.6 - 8.5 * k, 0.4)
      ion.scale.setScalar(0.5 * Math.max(0.001, Math.min(1, k * 8, (1 - k) * 8)))
      show(ion, k > 0 && k < 1)
    })
  }

  // Miyofibriller ve onları saran sarkoplazmik retikulum.
  const rows = [-7.5, -18, -28.5]
  const heads = []
  for (const [r, y] of rows.entries()) {
    const start = -58,
      end = 61
    cylinder(ctx, 7, (start + end) / 2, y, -5.5, 3.5, end - start, muscle)
    // Tüpler A ve I bantlarının sınırına denk gelir: Z çizgisi 2 birim solda, A bandı sarkomerin yaklaşık %70’i.
    for (let x = tubules[0] - 80; x < end; x += 13) {
      if (x > start + 1) cylinder(ctx, 10, x, y, -5.5, 3.62, 0.7, purple)
      if (x + 11 < end) cylinder(ctx, 11, x + 6.5, y, -5.5, 3.56, 9, 0xb04a45)
    }
    // Retikulum tüpçükleri: T tüpüne komşu genişlemeler (uç sarnıçlar) ve aradaki ağ.
    for (const x of tubules) {
      for (const s of [-1, 1]) {
        tube(9, path(16, (t) => [x + s * 3.5, y + 4.9 * cos(PI * t * 1.15 - 0.25), -5.5 + 4.9 * sin(PI * t * 1.15 - 0.25)]), 1.25, reticulum)
        for (let k = 0; k < 5; k++) {
          const a = 0.12 * PI + k * 0.19 * PI
          tube(
            9,
            path(12, (t) => {
              const b = a + 0.16 * sin(t * 6 + k)
              return [x + s * (4.2 + 7.6 * t), y + 4.55 * cos(b), -5.5 + 4.55 * sin(b)]
            }),
            [0.62, 0.42, 0.5, 0.36],
            blend(reticulum, 0xffffff, 0.12),
          )
        }
        tube(9, path(14, (t) => [x + s * 8.1, y + 4.55 * cos(PI * t), -5.5 + 4.55 * sin(PI * t)]), 0.4, reticulum)
      }
      heads.push([x, y, r])
    }
  }
  // Kalsiyum: sayısı sabit. Depodan miyofibrile gider ve geri döner.
  for (let i = 0; i < CA; i++) {
    const [x, y] = heads[i % heads.length]
    const side = Math.floor(i / heads.length) % 2 ? 1 : -1, // Sarnıçların iki yanına eşit dağılır.
      a = 0.2 * PI + 0.6 * PI * (((i * 7) % 11) / 10)
    const home = new T.Vector3(x + side * 3.5, y + 5.6 * cos(a), -5.5 + 5.7 * sin(a))
    const b = a + 0.25 * sin(i)
    const away = new T.Vector3(x + side * (5.2 + 6.5 * (((i * 5) % 9) / 8)), y + 4.1 * cos(b), -5.5 + 4.5 * sin(b))
    const ion = ball(29, home.toArray(), 0.78, calcium)
    ctx.animate((t) => {
      ion.position.lerpVectors(home, away, released(t))
      ion.position.z += 1.6 * sin(PI * released(t))
    })
  }
  // Uyarı: aksonda, sonra sarkolemmada ve T tüplerinde ilerleyen parlak nokta.
  const wave = (points, a, b, r = 1.15) => {
    const curve = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
    const m = ball(32, points[0], r, 0xffe27a)
    ctx.animate((t) => {
      const k = span(t, a, b)
      curve.getPointAt(k, m.position)
      show(m, k > 0 && k < 1)
    })
    return m
  }
  const first = ball(32, [-26, 45, 1], 1.3, 0xffe27a)
  ctx.animate((t) => {
    const k = span(t, 0, 0.14)
    first.position.set(-26, 45 - 22 * k, 1)
    show(first, k < 1)
  })
  const along = (a, b) => path(12, (t) => [mix(a, b, t), fold(mix(a, b, t)) + 0.6, 1])
  wave(along(-4, tubules[0] - 2), 0.44, 0.49)
  wave(along(tubules[0] + 2, tubules[1] - 2), 0.49, 0.54)
  tubules.forEach((x, i) => wave(path(8, (t) => [x, mix(surface, bottom + 3, t), 1]), 0.49 + 0.045 * i, 0.55 + 0.03 * i))
  wave(along(-48, -59), 0.44, 0.5)

  pin(24, [-45, 15, 0])
  pin(26, [vesicles[9].x, vesicles[9].y, 0])
  pin(27, [zones[1], floor(zones[1]) + 3, 0])
  pin(30, [crests[1], fold(crests[1]) + 1, 0])
  pin(5, [34, surface, 0])
  pin(23, [tubules[1], -11, 0])
  pin(9, [tubules[0] + 9, rows[1], 0])
  pin(7, [-31.8, rows[1], -2])
  pin(29, [tubules[0] - 3.5, rows[2] + 2, 0])
}

// ------------------------------------------------------------ Kas sarsısı
// Tek uyarının etkisi. Süreler iskelet kasına yakın, öğretim amaçlı değerlerdir (ms).
export const latency = 6,
  peakAt = 40,
  relaxed = 150
export const pulse = (ms) => {
  const x = (ms - latency) / peakAt
  return x <= 0 ? 0 : (x * Math.exp(1 - x)) ** 2
}
// Hücre içi kalsiyum kuvvetten önce yükselir ve önce düşer.
export const ions = (ms) => {
  const x = (ms - 2) / 10
  return x <= 0 ? 0 : x * Math.exp(1 - x)
}
// Çok sayıda uyarının etkisi toplanır, kasın kuvveti ise sınırlıdır.
export function force(ms, stimuli) {
  const sum = stimuli.reduce((s, at) => s + pulse(ms - at), 0)
  return sum / (sum + 8)
}
export const twitch = force(latency + peakAt, [0])
export const twitchEnd = 200
export const twitchTime = (t) => twitchEnd * t
export function twitchCaption(t) {
  const ms = twitchTime(t),
    f = pulse(ms),
    now = Math.round(ms) + " ms · "
  const rest = " Tepe değerlerine göre kuvvet %" + Math.round(100 * f) + ", hücre içi kalsiyum %" + Math.round(100 * ions(ms)) + "."
  if (ms <= latency) return now + "Gizli evre: uyarı yayılıyor ve kalsiyum salınıyor, kuvvet henüz oluşmadı."
  if (ms <= latency + peakAt) return now + "Kasılma evresi: çapraz köprüler kuruluyor." + rest
  if (f > 0.02 && ions(ms) < 0.01) return now + "Gevşeme evresi: kalsiyum depoya döndü, kalan köprüler çözülüyor." + rest
  if (f > 0.02) return now + "Gevşeme evresi: kalsiyum geri pompalandıkça köprüler çözülüyor." + rest
  return now + "Lif başlangıç durumuna döndü."
}
export const trainEnd = 1500
export const train = [40, 290, 560, 620, ...Array.from({ length: 34 }, (_, i) => 860 + 12 * i)]
export const trainTime = (t) => trainEnd * t
export function trainCaption(t) {
  const ms = trainTime(t),
    times = (force(ms, train) / twitch).toFixed(1).replace(".", ",")
  const now = "Kuvvet, tek sarsının tepe değerinin " + times + " katı. "
  if (ms < 560) return now + "Uyarılar seyrek: kas her birinden sonra gevşer, sarsılar birbirinden ayrıdır."
  if (ms < 860) return now + "Birikme (sumasyon): ikinci uyarı gevşeme bitmeden gelir ve yeni kasılma öncekine eklenir."
  if (ms < train.at(-1) + latency) return now + "Fizyolojik tetanus: uyarılar çok sık, sarsılar birbirinden ayırt edilemez."
  return now + "Uyarı kesildi, kas gevşiyor."
}

// Baldır kası ve ağırlık: kuvvet eğrisiyle aynı değerden kısalır.
function lifter(ctx, x, value) {
  const { tube, ball, mesh, box } = ctx
  const top = 33,
    rest = 40
  box(0, [x, top + 6.4, 0], [24, 3, 12], 0xb9986f)
  tube(1, [[x, top + 5, 0], [x, top + 2, 0], [x, top - 2, 0]], [2.4, 1.6, 2], 0xefd7b6)
  const belly = ctx.group()
  belly.position.set(x, top, 0)
  const outline = (s) => 1.3 + 8.6 * sin(PI * Math.min(1, s * 1.04)) ** 1.25 * (1 - 0.32 * s)
  mesh(
    2,
    grid(80, 60, (s, v) => {
      const a = v * tau,
        r = outline(s) * (1 + 0.045 * cos(9 * a + 3 * s) + 0.02 * cos(23 * a))
      return [r * cos(a), -rest * s, 0.86 * r * sin(a)]
    }),
    0xcc6152,
    belly,
  )
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * tau
    tube(2, path(18, (s) => {
      const q = 0.04 + 0.92 * s,
        r = outline(q) * (1.012 + 0.045 * cos(9 * a + 3 * q)),
        b = a + 0.1 * sin(3 * q)
      return [r * cos(b), -rest * q, 0.86 * r * sin(b)]
    }), [0.12, 0.34, 0.12], i % 2 ? 0xe39482 : 0xa94a42, belly)
  }
  // Uyarıyı getiren sinir ve elektrot uçları.
  tube(19, [[x + 21, 27, 2], [x + 14, 22, 5], [x + 7.6, 17, 5]], [1.1, 1, 0.8], nerve)
  const load = ctx.group()
  tube(1, [[x, 0, 0], [x, -7, 0], [x, -13, 0]], [1.7, 1.1, 0.9], 0xefd7b6, load)
  ctx.ring(0, [x, -14.6, 0], 1.7, 0.42, 0x77808c, [0, 0, 0], load)
  mesh(0, new T.CylinderGeometry(5.6, 6.2, 9, 48).translate(x, -21, 0), 0x8b95a1, load)
  mesh(0, new T.CylinderGeometry(1.1, 1.1, 2.4, 24).translate(x, -15.8, 0), 0x77808c, load)
  const flash = ball(32, [x + 7.6, 17, 6.2], 1.5, 0xffe27a)
  ctx.animate((t) => {
    const f = value(t),
      k = 1 - 0.24 * f
    // Hacim korunur: boy kısalırken kesit büyür.
    belly.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k))
    load.position.y = top - rest * k
  })
  return flash
}

function board(ctx, x0, x1, y0, y1) {
  const { box, tube } = ctx
  box(0, [(x0 + x1) / 2, (y0 + y1) / 2 - 3, -3], [x1 - x0 + 17, y1 - y0 + 26, 2], paper)
  tube(0, [[x0, y0, 0], [x1 + 3, y0, 0]], 0.35, ink)
  tube(0, [[x0, y0, 0], [x0, y1 + 3, 0]], 0.35, ink)
}
const curveOf = (ctx, id, fn, a, b, map, r, color, n = 120, z = 0.5) => ctx.tube(id, path(n, (t) => [...map(mix(a, b, t), fn(mix(a, b, t))), z]), r, color)

export function twitchView(ctx) {
  const x0 = -22,
    x1 = 62,
    y0 = -22,
    y1 = 30
  const map = (ms, f) => [x0 + ((x1 - x0) * ms) / twitchEnd, y0 + (y1 - y0) * f]
  const flash = lifter(ctx, -50, (t) => pulse(twitchTime(t)))
  board(ctx, x0, x1, y0, y1)
  const top = latency + peakAt
  // Üç evre: eğri parçaları ve altlarındaki renkli alanlar.
  for (const [id, a, b, color] of [
    [33, 0, latency, 0x7f8fa6],
    [34, latency, top, 0xc64f43],
    [35, top, relaxed, 0x4f8f86],
  ]) {
    curveOf(ctx, id, pulse, a, b, map, 0.85, color, id === 33 ? 12 : 60)
    ctx.mesh(
      id,
      grid(id === 33 ? 4 : 40, 8, (u, v) => {
        const [x, y] = map(mix(a, b, u), pulse(mix(a, b, u)) * v)
        return [x, id === 33 ? mix(y0, y0 + 7, v) : y, -1.4]
      }),
      blend(color, paper, 0.55),
    )
    if (b < twitchEnd && id !== 35) ctx.tube(0, [[...map(b, 0), -0.6], [map(b, 0)[0], y1, -0.6]], 0.13, 0xa8a094)
  }
  curveOf(ctx, 35, pulse, relaxed, twitchEnd, map, 0.6, 0x4f8f86, 16)
  curveOf(ctx, 29, ions, 0, twitchEnd, map, 0.5, calcium, 140, 1.2)
  for (let ms = 0; ms <= twitchEnd; ms += 50) {
    const [x] = map(ms, 0)
    ctx.tube(0, [[x, y0, 0], [x, y0 - 1.6, 0]], 0.25, ink)
    stamp(ctx, 0, String(ms), [x, y0 - 5, 0], 5.8)
  }
  stamp(ctx, 0, "Zaman (ms)", [(x0 + x1) / 2, y0 - 11.2, 0], 5.8)
  stamp(ctx, 0, "Kuvvet", [x0 - 4, (y0 + y1) / 2, 0], 5.8, undefined, "#253348", [0, 0, PI / 2])
  // Mavi eğrinin adı boş alanda, renk örneğiyle birlikte durur.
  ctx.tube(29, [[...map(122, 0.72), 0.5], [...map(136, 0.72), 0.5]], 0.6, calcium)
  stamp(ctx, 0, "Kalsiyum", [map(170, 0)[0], map(0, 0.72)[1], 0], 5.6, undefined, "#23508f")
  const dot = ctx.ball(36, [x0, y0, 1.6], 1.7, 0xd94f3f),
    ion = ctx.ball(29, [x0, y0, 2], 1.25, calcium)
  ctx.animate((t) => {
    const ms = twitchTime(t)
    dot.position.set(...map(ms, pulse(ms)), 1.8)
    ion.position.set(...map(ms, ions(ms)), 2)
    show(flash, ms <= latency)
  })
  ctx.pin(33, [map(3, 0)[0], y0 + 5, 0])
  ctx.pin(34, [...map(32, pulse(32)), 1])
  ctx.pin(35, [...map(88, pulse(88)), 1])
  ctx.pin(29, [...map(52, ions(52)), 1.5])
  ctx.pin(2, [-50, 16, 8])
  ctx.pin(1, [-50, -12, 1])
}

export function tetanusView(ctx) {
  const x0 = -22,
    x1 = 62,
    y0 = -18,
    y1 = 30
  const f = (ms) => force(ms, train)
  const max = Math.max(...path(600, (t) => f(trainEnd * t)))
  const map = (ms, v) => [x0 + ((x1 - x0) * ms) / trainEnd, y0 + ((y1 - y0) * v) / max]
  const flash = lifter(ctx, -50, (t) => f(trainTime(t)) / max)
  board(ctx, x0, x1, y0 - 4, y1)
  for (const [id, a, b, color, n] of [
    [37, 0, 560, 0x5b7fa8, 200],
    [38, 560, 860, 0xe09a3a, 130],
    [39, 860, trainEnd, 0xc64f43, 240],
  ]) {
    curveOf(ctx, id, f, a, b, map, 0.75, color, n)
    ctx.mesh(id, grid(90, 6, (u, v) => [...map(mix(a, b, u), f(mix(a, b, u)) * v), -1.4]), blend(color, paper, 0.6))
  }
  // Uyarı anları eksenin altında.
  for (const ms of train) ctx.tube(40, [[map(ms, 0)[0], y0 - 1.6, 0.4], [map(ms, 0)[0], y0 - 5, 0.4]], 0.28, 0x7a5aa0)
  stamp(ctx, 0, "Uyarılar", [x0 + 11, y0 - 10, 0], 5.8, undefined, "#5f4486")
  stamp(ctx, 0, "Zaman", [x1 - 6, y0 - 10, 0], 5.8)
  stamp(ctx, 0, "Kuvvet", [x0 - 4, 6, 0], 5.8, undefined, "#253348", [0, 0, PI / 2])
  const dot = ctx.ball(36, [x0, y0, 1.8], 1.7, 0xd94f3f)
  ctx.animate((t) => {
    const ms = trainTime(t)
    dot.position.set(...map(ms, f(ms)), 1.8)
    show(flash, train.some((at) => ms >= at && ms - at < 9))
  })
  ctx.pin(37, [...map(86, f(86)), 1])
  ctx.pin(38, [...map(660, f(660)), 1])
  ctx.pin(39, [...map(1100, f(1100)), 1])
  ctx.pin(40, [map(290, 0)[0], y0 - 3.4, 0.6])
  ctx.pin(2, [-50, 16, 8])
}

const drive = "Sinirsel uyarı",
  curves = "Kuvvet eğrisi"
export const excitationParts = [
  [18, "Motor nöron", "Neuronum motorium", drive, "Omuriliğin ön boynuzundaki hücre gövdesinden kas liflerine uzanır. Bir motor nöron ile uyardığı liflerin tümüne motor birim denir.", "Üç nöronun rengi, uyardığı liflerde de kullanıldı. Uyarı güçlendikçe önce küçük nöron devreye girer."],
  [19, "Motor akson", "Axon", drive, "Uyarıyı hücre gövdesinden kasa taşır. Miyelin kılıf iletimi hızlandırır, uçtaki dallar ayrı liflere gider.", "Bir aksonu izleyip aynı renkteki kaç life ulaştığına bak."],
  [20, "Motor uç plak", "Terminatio neuromuscularis", drive, "Akson ucu ile kas lifi zarının karşılaştığı bölgedir. Her iskelet kası lifi genellikle tek bir uç plaktan uyarı alır.", "Dalların liflere değdiği küçük noktaları bul. Yakın planı Sinir–kas kavşağı görünümünde."],
  [21, "Omurilik", "Medulla spinalis", drive, "Kesitte dışta beyaz madde, içte kelebek biçimli boz madde bulunur.", "Motor aksonların omurilikten ön kökle çıktığını izle."],
  [22, "Ön boynuz", "Cornu anterius", drive, "Boz maddenin öne bakan geniş bölümüdür. İskelet kaslarını uyaran motor nöronların gövdeleri burada yer alır.", "Kesitte ön taraf aşağıdadır. Dar olan arka boynuzlar yukarıda kalır."],
  [23, "T tüpü", "Tubulus transversus", cell(), "Sarkolemmanın hücre içine uzanan kıvrımıdır. Uyarıyı lifin derinindeki miyofibrillere ulaştırır.", "Tüpün iki yanında sarkoplazmik retikulumun genişlemiş uçları durur. Bu üçlüye triat denir. İskelet kasında her sarkomerde iki triat bulunur, modelde yalnız ikisi çizildi."],
  [24, "Uç düğme", "Bulbus terminalis axonis", drive, "Motor aksonun genişlemiş ucudur. İçinde asetilkolin dolu kesecikler ve mitokondriler bulunur.", "Kesit yüzünde keseciklerin alt zara yakın sıralandığını gör."],
  [25, "Mitokondri", "Mitochondrion", drive, "Uç düğmenin ATP ihtiyacını karşılar. Asetilkolinin yeniden yapımı ve keseciklere doldurulması enerji ister.", "Kesitteki kıvrımlı iç zarı bul."],
  [26, "Sinaptik kesecik", "Vesicula synaptica", drive, "Asetilkolin depolar. Uç düğmeye kalsiyum girince zarla kaynaşıp içeriğini boşaltır.", "Çubuğu ilerlet ve alt sıradaki keseciklerin zara katılmasını izle."],
  [27, "Asetilkolin", "Acetylcholinum", drive, "Motor nöronun nörotransmitteridir. Sinaptik aralığı difüzyonla geçer, sonra asetilkolinesteraz enzimiyle parçalanır.", "Turuncu tanecikler uyarıyı kimyasal yolla karşıya taşır."],
  [28, "Kalsiyum kanalı", "Canalis calcii", drive, "Uyarı uç düğmeye gelince açılır ve hücre dışındaki kalsiyumun içeri girmesini sağlar.", "Kesecikler, bu kanalların yanındaki zara yanaşır."],
  [29, "Kalsiyum iyonu", "Ca²⁺", cell(), "Sarkoplazmik retikulumdan çıkıp troponine bağlanır. Troponin ve tropomiyozin yer değiştirince aktindeki bağlanma bölgeleri açılır.", "Gevşemede ATP harcanarak depoya geri pompalanır. Modelde iyon sayısı hiç değişmez."],
  [30, "Asetilkolin reseptörü", "Receptor nicotinicus", drive, "Asetilkolin bağlanınca açılan bir iyon kanalıdır. Kas zarı kıvrımlarının tepelerinde yoğunlaşır.", "Beş alt birimin arasındaki açıklığın genişlemesine bak."],
  [31, "Sodyum iyonu", "Na⁺", drive, "Açılan reseptör kanalından life girer. Zarın içi daha az negatif olur ve eşik aşılınca yeni bir uyarı doğar.", "Aynı kanaldan daha az miktarda potasyum da dışarı çıkar. Modelde yalnız sodyum gösterildi."],
  [32, "Uyarı", "Potentiale actionis", drive, "Zar boyunca yayılan elektriksel değişimdir (aksiyon potansiyeli).", "Sarı işareti önce aksonda, sonra sarkolemmada ve T tüplerinde izle."],
  [33, "Gizli evre", "Periodus latens", curves, "Uyarının verilmesi ile kuvvetin ortaya çıkması arasındaki kısa süredir. Bu sırada uyarı yayılır, kalsiyum salınır.", "Modelde 6 ms sürer. Kalsiyum eğrisi yükselirken kuvvet hâlâ sıfırdır."],
  [34, "Kasılma evresi", "Periodus contractionis", curves, "Çapraz köprülerin kurulduğu ve kuvvetin en yüksek değere çıktığı evredir.", "Ağırlığın yükseldiği aralık budur."],
  [35, "Gevşeme evresi", "Periodus relaxationis", curves, "Kalsiyum depoya döndükçe köprüler çözülür ve kuvvet azalır. Kasılma evresinden uzun sürer.", "Kalsiyum eğrisinin kuvvetten önce düştüğünü karşılaştır."],
  [36, "O andaki kuvvet", "Vis contractionis", curves, "Kırmızı işaretin yüksekliği ile kasın kısalması aynı değerden hesaplanır.", "Zaman çubuğunu sürükleyip eğriyle kası birlikte izle."],
  [37, "Ayrı kas sarsıları", "Contractiones singulares", curves, "Uyarılar arasında kas tam gevşer. Her uyarı ayrı ve eşit büyüklükte bir sarsı oluşturur.", "İki tepenin yüksekliğini karşılaştır."],
  [38, "Birikme", "Summatio", curves, "İkinci uyarı gevşeme tamamlanmadan gelirse yeni kasılma öncekinin üzerine eklenir. Buna sumasyon da denir.", "Turuncu bölümde ikinci tepenin daha yüksek olduğunu gör."],
  [39, "Fizyolojik tetanus", "Contractio tetanica", curves, "Çok sık uyarılan kas gevşeyemez ve yüksek düzeyde kasılı kalır. Bakterinin yol açtığı tetanos hastalığından farklı bir kavramdır.", "Kırmızı bölümde tek tek sarsılar seçilemez."],
  [40, "Uyarı anları", "Stimuli", curves, "Mor çizgilerin her biri sinire verilen eş şiddette bir uyarıdır.", "Çizgiler sıklaştıkça eğrinin nasıl değiştiğine bak."],
]
function cell() {
  return "Kas hücresi"
}

export const excitationViews = [
  {
    name: "Motor birim",
    hash: "motor",
    hint: "Uyarı şiddetini artır. Aynı renkteki lifler tek bir motor nörona bağlıdır ve birlikte yanıt verir.",
    labels: [21, 22, 18, 19, 20, 4, 1],
    eye: [0.12, 0.16, 1],
    motion: "Uyarı şiddetini artır",
    seconds: 10,
    caption: unitCaption,
    draw: motorUnits,
  },
  {
    name: "Sinir–kas kavşağı",
    hash: "kavsak",
    hint: "Akson ucundan kas zarına, oradan T tüpüyle miyofibrillere geçen uyarıyı izle.",
    labels: [24, 26, 27, 30, 5, 23, 9, 29, 7],
    eye: [0.1, 0.12, 1],
    motion: "Uyarıdan kalsiyuma",
    seconds: 16,
    inspectAt: { 31: 0.38, 32: 0.05 },
    caption: junctionCaption,
    draw: junction,
  },
  {
    name: "Kas sarsısı",
    hash: "sarsi",
    hint: "Tek bir uyarı verildi. Kırmızı işaret kuvveti, mavi işaret hücre içi kalsiyumu gösterir.",
    labels: [2, 1, 33, 34, 35, 29],
    eye: [0.06, 0.05, 1],
    motion: "Tek bir uyarı",
    seconds: 9,
    caption: twitchCaption,
    draw: twitchView,
  },
  {
    name: "Uyarı sıklığı",
    hash: "tetanus",
    hint: "Uyarılar sıklaştıkça ayrı sarsıların önce birbirine eklenmesini, sonra tek bir kasılmaya dönüşmesini izle.",
    labels: [2, 37, 38, 39, 40],
    eye: [0.06, 0.05, 1],
    motion: "Sıklaşan uyarılar",
    seconds: 13,
    caption: trainCaption,
    draw: tetanusView,
  },
]
