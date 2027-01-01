// Hayat ağacı: ak madde gövdeden lobçuklara, oradan yapraklara dallanır. Gri kabuk her dalı
// aynı kalınlıkta sarar, komşu iki kabuğun buluştuğu yerde oluk kalır. Dallar dış çizgiye
// ve birbirine belirli bir uzaklığa kadar büyür. Dal düzeni şematiktir.
import { center, fissures } from "./cerebellum.js"

const lerp = (a, b, t) => a + (b - a) * t
const distance = ([a, b], [c, d]) => Math.hypot(a - c, b - d)
// Üç noktadan geçen yumuşak yay.
export function curve([a, m, b], count = 24) {
  const c = [0, 1].map((k) => 2 * m[k] - (a[k] + b[k]) / 2)
  return Array.from({ length: count + 1 }, (_, i) => {
    const t = i / count
    return [0, 1].map((k) => lerp(lerp(a[k], c[k], t), lerp(c[k], b[k], t), t))
  })
}
// Çokgene işaretli uzaklık, içeride artı.
export function border(outline) {
  return ([x, y]) => {
    let within = false,
      best = Infinity,
      foot = null
    for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
      const [ax, ay] = outline[i],
        [bx, by] = outline[j]
      if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) within = !within
      const size = (bx - ax) ** 2 + (by - ay) ** 2 || 1e-9
      const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / size))
      const px = lerp(ax, bx, t),
        py = lerp(ay, by, t)
      const d = Math.hypot(x - px, y - py)
      if (d < best) {
        best = d
        foot = [px, py]
      }
    }
    return { d: within ? best : -best, foot }
  }
}

// stems: { points, from, to } ana dallar. Her dalın iki yanından yapraklar çıkar.
export function grow(outline, stems, { gap = 1.72, step = 1.9, reach = 7, margin = 0.86 } = {}) {
  const measure = border(outline)
  const limbs = stems.map((s, i) => ({ ...s, id: i }))
  // Yakındaki dalları bulmak için 2 mm'lik hücreler.
  const cells = new Map()
  const key = (x, y) => Math.floor(x / 2) * 4096 + Math.floor(y / 2)
  function register(limb) {
    for (const p of limb.points) {
      const k = key(...p)
      if (!cells.has(k)) cells.set(k, [])
      cells.get(k).push([p, limb.id])
    }
  }
  limbs.forEach(register)
  function free(p, parent, clearance) {
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++)
        for (const [q, id] of cells.get(key(p[0] + 2 * i, p[1] + 2 * j)) ?? [])
          if (id !== parent && distance(p, q) < clearance) return false
    return measure(p).d > margin
  }
  function sprout(parent, longest, spacing, angle, from) {
    const made = []
    const { points } = parent
    let walked = spacing * 0.55,
      count = 0
    for (let i = 1; i < points.length; i++) {
      walked += distance(points[i], points[i - 1])
      if (walked < spacing / 2) continue
      walked = 0
      const side = count++ % 2 ? 1 : -1
      const p = points[i],
        o = points[i - 1]
      const heading = Math.atan2(p[1] - o[1], p[0] - o[0])
      // Yapraklar dalın ucuna doğru eğilir, uçta dikleşir.
      const lean = angle * (1 + 0.13 * Math.sin(count * 2.3 + p[0]))
      let x = p,
        a = heading + side * lean
      const path = [p]
      for (let length = 0; length < longest; length += 0.3) {
        const next = [x[0] + 0.3 * Math.cos(a), x[1] + 0.3 * Math.sin(a)]
        const clear = Math.min(gap, 0.35 + length * 1.5)
        if (!free(next, parent.id, length < 0.9 ? 0.35 : clear)) break
        // Kendi gövdesine geri dönmesin.
        path.push(next)
        x = next
        a -= side * 0.022 * lean
      }
      if (path.length < 6) continue
      const limb = { points: path, from, to: 0.13, id: limbs.length, level: (parent.level ?? 0) + 1 }
      limbs.push(limb)
      register(limb)
      made.push(limb)
    }
    return made
  }
  const first = limbs.filter((l) => !l.bare).flatMap((l) => sprout(l, reach, step, 1.02, 0.3))
  const second = first.flatMap((l) => (l.points.length > 9 ? sprout(l, 3.4, step * 0.84, 0.85, 0.2) : []))
  for (const l of second) if (l.points.length > 9) sprout(l, 2, step * 0.84, 0.8, 0.17)
  return limbs
}

// Kesitin ızgarası. Her düğüm: ak maddeye uzaklık (kabuk kalınlığına bölünmüş) ve oluk payı.
export function slice(outline, limbs, { pitch = 0.22, cortex = 0.84 } = {}) {
  const xs = outline.map((p) => p[0]),
    ys = outline.map((p) => p[1])
  const x0 = Math.min(...xs) - pitch,
    y0 = Math.min(...ys) - pitch
  const n = Math.ceil((Math.max(...xs) - x0) / pitch) + 2,
    m = Math.ceil((Math.max(...ys) - y0) / pitch) + 2
  const near = new Float32Array(n * m).fill(99),
    next = new Float32Array(n * m).fill(99),
    owner = new Int32Array(n * m).fill(-1)
  const reach = 3.4
  for (const { points, from, to, id } of limbs)
    for (let k = 1; k < points.length; k++) {
      const [ax, ay] = points[k - 1],
        [bx, by] = points[k]
      const ra = lerp(from, to, (k - 1) / (points.length - 1)),
        rb = lerp(from, to, k / (points.length - 1))
      const pad = reach + Math.max(ra, rb)
      const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - pad - x0) / pitch)),
        i1 = Math.min(n - 1, Math.ceil((Math.max(ax, bx) + pad - x0) / pitch)),
        j0 = Math.max(0, Math.floor((Math.min(ay, by) - pad - y0) / pitch)),
        j1 = Math.min(m - 1, Math.ceil((Math.max(ay, by) + pad - y0) / pitch))
      const size = (bx - ax) ** 2 + (by - ay) ** 2 || 1e-9
      for (let i = i0; i <= i1; i++)
        for (let j = j0; j <= j1; j++) {
          const x = x0 + i * pitch,
            y = y0 + j * pitch
          const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / size))
          const d = Math.hypot(x - lerp(ax, bx, t), y - lerp(ay, by, t)) - lerp(ra, rb, t)
          const q = i * m + j
          if (d < near[q]) {
            if (owner[q] !== id) next[q] = near[q]
            near[q] = d
            owner[q] = id
          } else if (owner[q] !== id && d < next[q]) next[q] = d
        }
    }
  // Dış çizgiye uzaklık yalnız kenar çevresinde ölçülür, içerisi sütun sütun taranır.
  const rim = new Float32Array(n * m).fill(99),
    foot = new Map()
  const crossings = Array.from({ length: n }, () => [])
  for (let k = 0, l = outline.length - 1; k < outline.length; l = k++) {
    const [ax, ay] = outline[l],
      [bx, by] = outline[k]
    const size = (bx - ax) ** 2 + (by - ay) ** 2 || 1e-9
    for (let i = 0; i < n; i++) {
      const x = x0 + i * pitch
      if (ax > x !== bx > x) crossings[i].push(lerp(ay, by, (x - ax) / (bx - ax)))
    }
    const pad = 2.2
    const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - pad - x0) / pitch)),
      i1 = Math.min(n - 1, Math.ceil((Math.max(ax, bx) + pad - x0) / pitch)),
      j0 = Math.max(0, Math.floor((Math.min(ay, by) - pad - y0) / pitch)),
      j1 = Math.min(m - 1, Math.ceil((Math.max(ay, by) + pad - y0) / pitch))
    for (let i = i0; i <= i1; i++)
      for (let j = j0; j <= j1; j++) {
        const x = x0 + i * pitch,
          y = y0 + j * pitch
        const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / size))
        const px = lerp(ax, bx, t),
          py = lerp(ay, by, t)
        const d = Math.hypot(x - px, y - py)
        if (d < rim[i * m + j]) {
          rim[i * m + j] = d
          foot.set(i * m + j, [px, py])
        }
      }
  }
  const slot = new Int32Array(n * m).fill(-1)
  const points = [],
    layer = [],
    sulcus = [],
    index = []
  const ramp = (a, b, x) => Math.max(0, Math.min(1, (x - a) / (b - a)))
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const q = i * m + j
      let p = [x0 + i * pitch, y0 + j * pitch]
      const inside = crossings[i].filter((y) => y > p[1]).length % 2
      if (!inside && rim[q] > pitch * 1.45) continue
      if (!inside) p = foot.get(q)
      slot[q] = points.length
      points.push(p)
      const d = near[q] / cortex
      layer.push(Math.max(-1, Math.min(1.6, d)))
      // Komşu dalın kabuğuyla sınır oluktur. Ak maddenin çatalında oluk bulunmaz.
      const seam = (1 - ramp(0, 0.34, next[q] - near[q])) * ramp(0.42, 0.72, d)
      // Dış kenarda yaprakların arası açılır, içeride kabuk boşluğu doldurur.
      const open = ramp(1.75, 2.3, d) * (1 - ramp(0.9, 2.1, inside ? rim[q] : 0))
      sulcus.push(Math.max(seam, open))
    }
  for (let i = 1; i < n; i++)
    for (let j = 1; j < m; j++) {
      const [a, b, c, d] = [slot[(i - 1) * m + j - 1], slot[i * m + j - 1], slot[i * m + j], slot[(i - 1) * m + j]]
      if (a >= 0 && b >= 0 && c >= 0) index.push(a, b, c)
      if (a >= 0 && c >= 0 && d >= 0) index.push(a, c, d)
    }
  return { points, layer, sulcus, index }
}

// Orta hat kesitinin ana dalları. Her lobçuğun dalı, iki yarığın ortasına uzanır.
export function midline(outline) {
  const reachOf = (degrees) => {
    const a = (degrees * Math.PI) / 180
    const measure = border(outline)
    let r = 4
    while (r < 60 && measure([center[0] + r * Math.cos(a), center[1] + r * Math.sin(a)]).d > 0) r += 0.25
    return (k) => [center[0] + (r - 1.5) * k * Math.cos(a), center[1] + (r - 1.5) * k * Math.sin(a)]
  }
  const between = (i, t = 0.5) => lerp(fissures[i].at[0], fissures[i + 1].at[0], t)
  const core = [42.5, -29],
    front = [41, -18.5],
    back = [49.5, -28],
    low = [43.6, -37]
  const stem = (start, degrees, bend = 0, from = 0.95) => {
    const end = reachOf(degrees)(1)
    const mid = [
      (start[0] + end[0]) / 2 - bend * (end[1] - start[1]),
      (start[1] + end[1]) / 2 + bend * (end[0] - start[0]),
    ]
    return { points: curve([start, mid, end], 44), from, to: 0.2 }
  }
  const trunk = (points, from, to) => ({ points: curve(points), from, to })
  return [
    // Ak maddenin gövdesi, dördüncü karıncığın tavanında küt biter.
    { ...trunk([[38, -29.6], [40.4, -29.2], core], 1.5, 2.3), bare: true },
    trunk([core, [42.4, -24], front], 2.2, 1.35),
    trunk([core, [46, -28.2], back], 2.2, 1.35),
    trunk([core, [43.6, -33], low], 2, 1.3),
    stem([42.1, -23], between(0), 0.06, 0.75),
    stem([41.6, -20.5], between(1), 0.03),
    stem(front, between(2, 0.32), 0.02),
    stem([41.4, -19.5], between(2, 0.78), -0.1),
    stem([47.2, -28], between(3, 0.35), 0.1),
    stem(back, between(3, 0.82), 0.06, 0.85),
    stem(back, between(4), 0, 0.85),
    stem(back, between(5), -0.05, 0.85),
    stem([46.3, -28.5], between(6, 0.16), -0.06, 0.9),
    stem([43.9, -35], between(6, 0.72), 0.08, 0.9),
    stem(low, between(7), 0.02),
    stem([43.5, -34.4], between(8), -0.12, 0.8),
  ]
}
