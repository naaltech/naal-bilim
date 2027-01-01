// Beyincik: dış biçim FreeSurfer ölçümünden gelir, yarıklar ve yapraklar (folia) bunun
// üstüne işlenir. Yüzey, sağ-sol ekseni çevresindeki phi açısı ve orta hattan (0) orta
// beyincik sapına (PI/2) uzanan theta ile taranır. Yapraklar böylece sapta birleşir.
import * as T from "three"
import { radii } from "./shape.js"

const { sin, cos, PI, abs, min, max, hypot } = Math
const TURN = 96,
  SPAN = 33
export const center = [46, -30, 0]
const pole = [-0.87, 0.493]
const clamp = (x, a = 0, b = 1) => max(a, min(b, x))
const lerp = (a, b, t) => a + (b - a) * t
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
// Derece cinsinden yarıklar: orta hattaki açı, yandaki açı, derinlik, bu yarığa kadarki yaprak sayısı.
// Lobçuk sırası dilcikten (I) nodüle (X) doğrudur.
export const fissures = [
  { at: [160, 160], depth: 0, folia: 0 },
  { at: [136, 138], depth: 1.7, folia: 7 },
  { at: [110, 104], depth: 2, folia: 9 },
  { name: "prima", at: [77, 63], depth: 4.4, folia: 17 },
  { name: "superior", at: [34, 37], depth: 3.4, folia: 12 },
  { name: "horizontalis", at: [9, 7], depth: 4.6, folia: 23 },
  { name: "prepyramidalis", at: [-30, -47], depth: 3.2, folia: 27 },
  { name: "secunda", at: [-72, -98], depth: 3.4, folia: 23 },
  { name: "posterolateralis", at: [-122, -134], depth: 3.2, folia: 15 },
  { at: [-160, -160], depth: 0, folia: 8 },
]
const spline = (t) => [
  (1 - t) ** 3 / 6,
  (3 * t ** 3 - 6 * t * t + 4) / 6,
  (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6,
  t ** 3 / 6,
]
// Ölçülen yarıçap, mm. Kübik spline ölçüm adımlarını yüzeyde belli etmez.
function radius(phi, theta) {
  const u = ((((phi / (2 * PI)) % 1) + 1) % 1) * TURN,
    v = clamp(theta / (PI / 2)) * (SPAN - 1)
  const i = Math.floor(u),
    j = Math.floor(v)
  const a = spline(u - i),
    b = spline(v - j)
  let r = 0
  for (let k = 0; k < 4; k++)
    for (let l = 0; l < 4; l++)
      r += a[k] * b[l] * radii[((i + k - 1 + TURN) % TURN) * SPAN + clamp(j + l - 1, 0, SPAN - 1)]
  // Gruplar arası ortalama, iki yarım kürenin arasında kalan vermisi ufaltır. Orta hattı biraz doldur.
  const back = 0.5 + 0.5 * cos(phi + 0.45)
  return r / 10 + 1.1 + (2 + 5 * back * back) * (1 - smooth(0, 0.34, theta))
}
export function surface(phi, theta, side = 1) {
  const c = cos(theta),
    s = sin(theta)
  const x = c * cos(phi) + s * pole[0],
    y = c * sin(phi),
    z = s * pole[1]
  const r = radius(phi, theta) / hypot(x, y, z)
  return [center[0] + x * r, center[1] + y * r, side * z * r]
}
const spread = (theta) => smooth(0.1, 0.95, theta)
export const fissureAngle = (i, theta) => (lerp(...fissures[i].at, spread(theta)) * PI) / 180
// Yaprak sırası (lobçuk + kesir) ile açı arasındaki dönüşüm.
function angle(lobule, t, theta) {
  return lerp(fissureAngle(lobule, theta), fissureAngle(lobule + 1, theta), t)
}
const wander = (k, theta) =>
  0.5 * sin(theta * 5.3 + k * 1.93) + 0.3 * sin(theta * 13.7 + k * 2.33) + 0.16 * sin(theta * 31 + k * 3.7)

// Dış kabuk. lower, yatay düzlemle kesilmiş yarım kürenin yalnız alt parçasını üretir.
export function shell(side, { lower = false, columns = 84, rows = 6 } = {}) {
  const lines = []
  const gap = 10
  if (!lower) for (let i = 0; i < gap; i++) lines.push({ lobule: -1, t: i / gap })
  for (let lobule = 0; lobule < fissures.length - 1; lobule++) {
    const { folia } = fissures[lobule + 1]
    for (let i = 0; i < folia * rows; i++) lines.push({ lobule, t: i / (folia * rows), folia, step: i })
  }
  lines.push({ lobule: fissures.length - 2, t: 1, folia: 8, step: 8 * rows })
  // Kesik parçanın ön yüzü de kesit düzleminde biter.
  if (lower) for (let i = 1; i <= gap / 2; i++) lines.push({ lobule: -1, t: 1 + i / gap, end: true })
  const position = [],
    ao = [],
    order = [],
    index = [],
    tracks = []
  const first = fissures.map((_, i) => fissures.slice(0, i + 1).reduce((n, f) => n + f.folia, 0))
  const m = columns + 1
  const a = new T.Vector3(),
    b = new T.Vector3(),
    n = new T.Vector3()
  let used = 0
  for (const line of lines) {
    const { lobule, t, folia, step } = line
    const plain = lobule < 0
    const at = (theta) =>
      plain ? ((line.end ? -lerp(140, 160, t) : lerp(200, 160, t)) * PI) / 180 : angle(lobule, t, theta)
    // Kesitin üstünde kalan sıraları atla, sınırdaki sıra düzleme oturur.
    if (lower && !line.end && at(0) > 0.05 && at(PI / 2) > 0.05) continue
    tracks.push(line)
    for (let j = 0; j < m; j++) {
      const theta = (PI / 2) * (j / columns)
      let phi = lower ? max(-PI, min(0, at(theta))) : at(theta)
      let fold = 0,
        groove = 0
      const r0 = radius(phi, theta)
      if (!plain) {
        const f = step / rows,
          k = Math.floor(f),
          u = f - k
        const width =
          (abs(fissureAngle(lobule, theta) - fissureAngle(lobule + 1, theta)) / folia) * r0 * cos(theta * 0.93)
        // Yaprakların boyu sınırlıdır: dar yerlerde komşu iki yaprak birleşir.
        const strength = (line) => {
          const id = first[lobule] + line
          if (line === 0 || line === folia) return 1
          const reach = 0.5 + 0.5 * sin(id * 2.4 + theta * 9.3 + side)
          // Komşu yapraklar boyları boyunca yer yer birleşip yeniden ayrılır.
          const merge = line % 2 ? smooth(-0.75, -0.3, sin(id * 4.7 + theta * 6.1 + 2 * side)) : 1
          const slim =
            merge *
            (line % 2 ? smooth(0.95, 1.55, width + 0.55 * reach - 0.3) : line % 4 ? smooth(0.42, 0.8, width) : 1)
          return slim * (0.62 + 0.38 * reach)
        }
        const near = strength(k) * (1 - smooth(0, 0.5, u)) ** 1.6
        const far = strength(k + 1) * (1 - smooth(0, 0.5, 1 - u)) ** 1.6
        groove = max(near, far)
        fold = -min(1.15, 0.7 * width + 0.1) * groove
        const edge = (d, e) => d * Math.exp(-((e / 0.8) ** 2))
        const deep = max(
          edge(fissures[lobule].depth, t * folia * width),
          edge(fissures[lobule + 1].depth, (1 - t) * folia * width),
        )
        const taper = 1 - 0.72 * smooth(1.15, 1.55, theta)
        fold -= deep * taper
        groove = max(groove, min(1.5, deep * 0.55) * taper)
        phi +=
          wander(first[lobule] * 0.37 + f * 0.31, theta) * 0.032 * sin((PI / 2) * clamp(t * 5)) * clamp((1 - t) * 5)
        // Lobçuklar hafifçe kabarır.
        fold += 1.5 * sin(PI * t) ** 0.55 * cos(theta * 0.75)
        // Her birkaç yaprakta bir daha derin bir ara oluk bulunur.
        const group = f / 5 + 0.35 * sin(theta * 4.1 + lobule * 2)
        const gap2 = (1 - smooth(0, 0.13, abs(group - Math.round(group)))) * clamp(min(t, 1 - t) * folia * 0.6 - 0.4)
        fold -= 0.85 * gap2
        groove = max(groove, 0.9 * gap2)
      }
      // Solucan iki yanındaki sığ olukla yarım kürelerden ayrılır.
      const lateral = theta - 0.235 - 0.03 * sin(phi * 3)
      const vale = Math.exp(-((lateral / 0.055) ** 2)) * (0.7 + 0.5 * smooth(0.3, -0.6, phi > PI ? phi - 2 * PI : phi))
      fold -= vale
      // Kesilen parçanın kenarı düzlemden taşmaz.
      if (lower) phi = max(-PI, min(0, phi))
      const e = 0.012
      a.fromArray(surface(phi + e, theta, side)).sub(n.fromArray(surface(phi - e, theta, side)))
      const t0 = clamp(theta, 0.02, PI / 2 - 0.05)
      b.fromArray(surface(phi, t0 + e, side)).sub(n.fromArray(surface(phi, t0 - e, side)))
      n.crossVectors(a, b).multiplyScalar(side).normalize()
      const p = surface(phi, theta, side)
      // Orta hatta yer değiştirme kesit düzleminde kalır.
      const keep = smooth(0, 0.07, theta)
      const y = p[1] + n.y * fold * (lower ? smooth(0, 0.12, min(-phi, PI + phi)) : 1)
      position.push(p[0] + n.x * fold, lower ? min(y, center[1]) : y, p[2] + n.z * fold * keep)
      // Ön yüz dördüncü karıncığın boşluğundan görünür ve gölgede kalır.
      const hollow = plain ? 0.78 : 0
      ao.push(clamp(1 - 0.5 * groove - 0.16 * vale - hollow, 0.16, 1))
      // Ön yüzde kabuk yoktur, beyincik sapları girer.
      order.push(plain ? 3.4 : 10 + first[lobule] + step / rows)
    }
    if (used)
      for (let j = 0; j < columns; j++) {
        const k = used * m + j
        if (side > 0) index.push(k - m, k, k + 1, k - m, k + 1, k - m + 1)
        else index.push(k - m, k + 1, k, k - m, k - m + 1, k + 1)
      }
    used++
  }
  const g = new T.BufferGeometry()
  g.setAttribute("position", new T.Float32BufferAttribute(position, 3))
  g.setAttribute("ao", new T.Float32BufferAttribute(ao, 1))
  g.setAttribute("medium", new T.Float32BufferAttribute(order, 1))
  g.setIndex(index)
  g.computeVertexNormals()
  g.userData = { tracks, columns }
  return g
}

// Kabuğu yapılara ayır. classify(sıra, theta), her dörtgenin yapı numarasını verir.
export function partition(geometry, classify) {
  const { tracks, columns } = geometry.userData
  const groups = new Map()
  const source = geometry.index.array
  for (let i = 1; i < tracks.length; i++)
    for (let j = 0; j < columns; j++) {
      const id = classify(tracks[i], ((j + 0.5) / columns) * (PI / 2))
      if (!groups.has(id)) groups.set(id, [])
      const at = ((i - 1) * columns + j) * 6
      for (let k = 0; k < 6; k++) groups.get(id).push(source[at + k])
    }
  return [...groups].map(([id, faces]) => [id, subset(geometry, faces)])
}
export function subset(geometry, faces) {
  const slots = new Map()
  const index = faces.map((v) => {
    if (!slots.has(v)) slots.set(v, slots.size)
    return slots.get(v)
  })
  const g = new T.BufferGeometry()
  for (const [name, a] of Object.entries(geometry.attributes)) {
    const size = a.itemSize
    const array = new Float32Array(slots.size * size)
    for (const [from, to] of slots) for (let k = 0; k < size; k++) array[to * size + k] = a.getComponent(from, k)
    g.setAttribute(name, new T.BufferAttribute(array, size))
  }
  g.setIndex(index)
  return g
}

// Kabuğun orta hattaki kenarı [x, y]. Kesit tam bu çizgiye oturur.
export function profile(geometry, columns = 84) {
  const { position } = geometry.attributes
  const points = []
  for (let i = 0; i < position.count; i += columns + 1) points.push([position.getX(i), position.getY(i)])
  return points
}
