// Kimya modellerinin ortak parçaları. Bütün hareketler zaman çubuğunun
// 0–1 arasındaki değerinden hesaplanır; oynatma ve elle sürükleme aynı sonucu verir.
import * as T from "three"
import { show as present } from "../biyoloji/forms.js"
import { finish, lathe } from "./materials.js"

// Izgara yüzey: point(u, v) → [x, y, z]. Bütün üçgenler aynı yönde sarılır; böylece
// düz bölgelerde normaller birbirini götürmez.
export function sheet(n, m, point) {
  const pos = [],
    ix = []
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      const a = i * (m + 1) + j,
        b = a - m - 1
      pos.push(...point(i / n, j / m))
      if (i && j) ix.push(b - 1, b, a, a, a - 1, b - 1)
    }
  const geo = new T.BufferGeometry()
  geo.setIndex(ix)
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3))
  geo.computeVertexNormals()
  return geo
}
export const { sin, cos, PI, sqrt, abs, min, max, exp, log10 } = Math
export const tau = 2 * PI
export const line = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n, i))
export const loop = (n, fn) => Array.from({ length: n }, (_, i) => fn(i / n, i))
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x))
export const mix = (a, b, t) => a + (b - a) * t
export const ease = (t) => T.MathUtils.smoothstep(t, 0, 1)
// t aralığını [a, b] içinde 0–1 olarak yeniden ölçekle.
export const span = (t, a, b) => clamp((t - a) / (b - a))
// Duvarlar arasında yansıyan bir koordinat: üçgen dalga, [-L, L].
export function bounce(x, L) {
  const p = 4 * L
  const u = (((x + L) % p) + p) % p
  return u < 2 * L ? u - L : 3 * L - u
}
// Sabit tohumlu sözde rastgele sayılar: her yüklemede aynı düzen.
export function seeded(seed = 1) {
  let s = seed >>> 0 || 1
  return () => {
    s ^= s << 13
    s ^= s >>> 17
    s ^= s << 5
    return ((s >>> 0) % 100000) / 100000
  }
}
// Türkçe sayı yazımı: ondalık virgül ve tire değil eksi işareti (−). Binlik nokta yalnız int() ile konur.
export function num(x, d = 1) {
  const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d)
  return (s === "-0" || /^-0[.,]0*$/.test(s) ? s.slice(1) : s).replace(".", ",").replace("-", "−")
}
export const int = (x) =>
  String(Math.round(x))
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    .replace("-", "−")
const sup = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" }
export const power = (n) => String(n).replace(/[-0-9]/g, (d) => sup[d])
export function sci(x, d = 2) {
  if (x === 0) return "0"
  let e = Math.floor(Math.log10(Math.abs(x)))
  // 9,97 gibi bir katsayı yuvarlanınca 10,0 olmasın: 1,0 × 10 üssü bir artar.
  if (Math.abs(Math.round((x / 10 ** e) * 10 ** d)) >= 10 ** (d + 1)) e++
  const m = x / 10 ** e
  return num(m, d) + " × 10" + power(e)
}

export const palette = {
  jade: 0x369182,
  green: 0x87b953,
  lime: 0xc3d978,
  gold: 0xf2b241,
  rust: 0xc75f40,
  pink: 0xe78c81,
  blue: 0x518db7,
  aqua: 0x97d5d8,
  sky: 0xc4e6f1,
  plum: 0x79528e,
  iris: 0xb29ccf,
  cream: 0xf3d9a1,
  brown: 0x915440,
  ink: 0x384662,
  steel: 0x9aa7b4,
  paper: 0xf4efe6,
  copper: 0xc9814b,
  red: 0xd2553f,
  white: 0xf7f5ef,
}

const up = new T.Vector3(0, 1, 0)
const vec = (p) => (p instanceof T.Vector3 ? p.clone() : new T.Vector3(...p))

export function place(c, p = [0, 0, 0], s = 1, rot, parent) {
  const g = c.group(parent)
  g.position.set(...p)
  if (rot) g.rotation.set(...rot)
  if (typeof s === "number") g.scale.setScalar(s)
  else g.scale.set(...s)
  return g
}
export const hide = (m, on) => m.scale.setScalar(on ? 1 : 0.0001)
// Gizlenen parça küçülür; etiketi ve seçilebilir yüzeyi de kaybolur.
export function show(m, on, s = 1) {
  if (typeof s === "number") m.scale.setScalar(on ? s : 0.0001)
  else if (on) m.scale.set(...s)
  else m.scale.setScalar(0.0001)
  present(m, on)
}

// Ok: gövde ve uç ayrı ölçeklenir, uç biçimini korur.
export function arrow(c, id, color, r = 0.8, parent) {
  const g = c.group(parent)
  const shaft = c.tube(id, [[0, 0, 0], [0, 1, 0]], r, color, g)
  const head = c.mesh(id, new T.ConeGeometry(r * 2.5, r * 6, 18), color, g)
  const q = new T.Quaternion()
  function set(from, to, scale = 1) {
    const a = vec(from),
      d = vec(to).sub(a)
    const L = d.length()
    // Boyu sıfırlanan ok, etiketiyle birlikte kaybolur.
    present(g, !(L < 1e-3 || scale < 1e-3))
    if (L < 1e-3 || scale < 1e-3) {
      g.scale.setScalar(0.0001)
      return
    }
    g.scale.setScalar(1)
    g.position.copy(a)
    g.quaternion.copy(q.setFromUnitVectors(up, d.normalize()))
    const h = Math.min(r * 6, L * 0.45)
    shaft.scale.set(1, Math.max(0.0001, L - h), 1)
    head.scale.set(h / (r * 6), h / (r * 6), h / (r * 6))
    head.position.y = L - h / 2
  }
  set([0, 0, 0], [0, 1, 0])
  return { group: g, set }
}
export function fixedArrow(c, id, from, to, color, r = 0.8, parent) {
  const a = arrow(c, id, color, r, parent)
  a.set(from, to)
  return a
}

// Düzlemde kalan bir eğri için kesit çerçevesi sabit; parça parça gösterilebilir.
function ribbon(points, r, sides) {
  const pos = [],
    ix = []
  const n = points.length
  for (let i = 0; i < n; i++) {
    const p = points[i],
      a = points[Math.max(0, i - 1)],
      b = points[Math.min(n - 1, i + 1)]
    const t = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize()
    let nrm = new T.Vector3(0, 0, 1).cross(t)
    if (nrm.lengthSq() < 1e-6) nrm = new T.Vector3(1, 0, 0).cross(t)
    nrm.normalize()
    const bin = t.clone().cross(nrm).normalize()
    for (let j = 0; j < sides; j++) {
      const a = (j / sides) * tau
      pos.push(
        p[0] + r * (cos(a) * nrm.x + sin(a) * bin.x),
        p[1] + r * (cos(a) * nrm.y + sin(a) * bin.y),
        p[2] + r * (cos(a) * nrm.z + sin(a) * bin.z),
      )
    }
  }
  for (let i = 1; i < n; i++)
    for (let j = 0; j < sides; j++) {
      const a = (i - 1) * sides + j,
        b = (i - 1) * sides + ((j + 1) % sides),
        c2 = i * sides + j,
        d = i * sides + ((j + 1) % sides)
      ix.push(a, c2, b, b, c2, d)
    }
  const geo = new T.BufferGeometry()
  geo.setIndex(ix)
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3))
  geo.computeVertexNormals()
  return geo
}
// Grafikteki gibi soldan sağa çizilen eğri. reveal(u) eğrinin ilk u kısmını gösterir.
export function trace(c, id, points, r, color, parent) {
  const sides = 8
  const m = c.mesh(id, ribbon(points, r, sides), color, parent)
  const per = sides * 6
  m.reveal = (u) => m.geometry.setDrawRange(0, Math.max(per, Math.round(clamp(u) * (points.length - 1)) * per))
  return m
}
// Yüksekliği zamana göre değişen yüzey (su yüzeyi, zar).
export function surface(c, id, nx, nz, w, d, height, color, parent) {
  const geo = sheet(nx, nz, (u, v) => [(u - 0.5) * w, height((u - 0.5) * w, (v - 0.5) * d, 0), (v - 0.5) * d])
  // Doku dalgalanan yüzeyle kaymasın diye ilk biçim ayrı tutulur.
  geo.setAttribute("rest", geo.attributes.position.clone())
  const m = c.mesh(id, geo, color, parent)
  const attr = geo.attributes.position
  m.wave = (t) => {
    for (let i = 0; i < attr.count; i++) attr.setY(i, height(attr.getX(i), attr.getZ(i), t))
    attr.needsUpdate = true
    geo.computeVertexNormals()
  }
  return m
}

// Taban noktası p olan dik silindir; scale.y ile yüksekliği değişir.
export function cylinder(c, id, p, r, h, color, parent, segments = 40, top = r) {
  const geo = new T.CylinderGeometry(top, r, 1, segments)
  geo.translate(0, 0.5, 0)
  const m = c.mesh(id, geo, color, parent)
  m.position.set(...p)
  m.scale.y = Math.max(0.0001, h)
  return m
}
export function cone(c, id, p, r, h, color, rot, parent) {
  const m = c.mesh(id, new T.ConeGeometry(r, h, 32), color, parent)
  m.position.set(...p)
  if (rot) m.rotation.set(...rot)
  return m
}
// Disk: ekseni y; yüzü kameraya dönsün diye [PI / 2, 0, 0] döndür.
export function disc(c, id, p, r, color, rot = [0, 0, 0], parent, thick = 0.6) {
  const m = c.mesh(id, new T.CylinderGeometry(r, r, thick, 48), color, parent)
  m.position.set(...p)
  m.rotation.set(...rot)
  return m
}
// Borosilikat camın kıvrımlı ağzı, kalın tabanı ve yüzeyi izleyen bölmeler.
export function glass(c, id, p, r, h, color = palette.blue, parent, divisions = 10, wire = 0.32) {
  const g = place(c, p, 1, null, parent)
  const lip = Math.min(wire * 1.35, r * 0.12)
  lathe(c, id, [[0, 0], [r - lip, 0], [r, lip], [r, h - lip], [r + lip, h]], 0x99cddd, g)
  for (const y of [0, h])
    finish(c.ring(id, [0, y, 0], r, lip, color, [PI / 2, 0, 0], g), "glass")
  c.ring(id, [0, lip * 1.85, 0], r - lip, lip * 0.45, palette.sky, [PI / 2, 0, 0], g)
  for (const a of [-1.56, 1.56]) {
    c.tube(id, [[r*sin(a), 0, r*cos(a)], [r*sin(a), h, r*cos(a)]], wire * 0.54, color, g)
  }
  for (let i = 1; i < divisions; i++) {
    const len = (i % 2 ? 0.18 : 0.37) * Math.min(1.8, 12 / r)
    c.tube(id, line(4, u => [(r+.05)*sin(-.86+len*u), h*i/divisions, (r+.05)*cos(-.86+len*u)]),
      Math.min(.13, wire*.53), palette.ink, g)
  }
  return g
}

// Tam hacimli sıvıda menisküs, seviye değişirken kalınlığını korur.
export function liquid(c, id, p, r, h, color, parent) {
  const m = finish(cylinder(c, id, p, r, h, color, parent, 64), "solution", .32)
  const rim = finish(c.ring(id, p, r-.1, Math.min(.22, r*.06), color, [PI/2, 0, 0], parent), "solution")
  const pool = finish(disc(c, id, p, r-.12, color, [0,0,0], parent, .08), "solution", .33)
  m.userData.liquidEdges = [rim, pool]
  m.level = (v) => {
    m.scale.y = Math.max(.0001, v)
    rim.position.y = pool.position.y = p[1] + v
    rim.scale.setScalar(v > .01 ? 1 : .0001)
    pool.scale.copy(rim.scale)
    // Boşalan kapta sıvının etiketi de kaybolur.
    for (const part of [m, rim, pool]) present(part, v > .01)
  }
  m.level(h)
  return m
}
// Koordinat ekseni ve ızgara çizgileri olan grafik. plot(fn) 0–1 aralığında çizer.
export function chart(c, id, origin, w, h, color = palette.ink, parent, opts = {}) {
  const [x, y, z] = origin
  const g = parent
  fixedArrow(c, id, [x, y, z], [x + w + 4, y, z], color, 0.45, g)
  fixedArrow(c, id, [x, y + (opts.below ? -h : 0), z], [x, y + h + 4, z], color, 0.45, g)
  // opts.rows: yatay ızgara çizgilerinin ve y eksenindeki çentiklerin yeri (0–1).
  const quarters = [0.25, 0.5, 0.75, 1]
  for (const k of opts.ticks ?? quarters) c.tube(id, [[x + w * k, y - 1.1, z], [x + w * k, y + 1.1, z]], 0.22, color, g)
  for (const k of opts.rows ?? opts.ticks ?? quarters) c.tube(id, [[x - 1.1, y + h * k, z], [x + 1.1, y + h * k, z]], 0.22, color, g)
  const bottom = opts.below ? y - h : y
  for (const u of quarters) c.tube(0, [[x+w*u, bottom, z-.65], [x+w*u, y+h, z-.65]], .075, 0xc5ced2, g)
  for (const u of opts.rows ?? quarters) {
    c.tube(0, [[x, y+h*u, z-.65], [x+w, y+h*u, z-.65]], .075, 0xc5ced2, g)
    if (opts.below) c.tube(0, [[x, y-h*u, z-.65], [x+w, y-h*u, z-.65]], .075, 0xc5ced2, g)
  }
  const at = (u, v) => [x + w * u, y + h * v, z]
  return {
    at,
    plot(pid, fn, col, r = 0.55, n = 80, from = 0, to = 1) {
      return trace(c, pid, line(n, (u) => at(from + (to - from) * u, fn(from + (to - from) * u))), r, col, g)
    },
    dot(pid, col, r = 1.6) {
      const b = c.ball(pid, at(0, 0), r, col, null, g)
      b.move = (u, v) => b.position.set(...at(u, v))
      return b
    },
  }
}
// Isıtıcı alev: boyu güçle değişir.
export function flame(c, id, p, parent) {
  const g = place(c, p, 1, null, parent)
  lathe(c, id, [[0,0],[2.2,.5],[2.8,1.8],[2.6,3],[1.3,5],[0,8]], palette.gold, g, "glass", .45)
  lathe(c, id, [[0,0],[1.4,.6],[1.7,1.5],[.8,3.1],[0,4.7]], palette.rust, g, "enamel", 1)
  cylinder(c, id, [0,-1.6,0], 2.6, 1.6, palette.ink, g)
  return {
    group: g,
    set(k) {
      g.scale.set(k > 0.01 ? 1 : 0.0001, Math.max(0.0001, k), k > 0.01 ? 1 : 0.0001)
      present(g, k > 0.01)
    },
  }
}
// Pil: uzun ve kısa plakalı devre sembolü yerine gerçek bir hücre.
export function cell(c, id, p, rot = [0, 0, 0], parent, len = 12) {
  const g = place(c, p, 1, rot, parent)
  const body = c.mesh(id, new T.CylinderGeometry(3, 3, len, 28), palette.ink, g)
  body.rotation.z = PI / 2
  const cap = c.mesh(id, new T.CylinderGeometry(3.05, 3.05, len * 0.3, 28), palette.gold, g)
  cap.rotation.z = PI / 2
  cap.position.x = len * 0.35
  const tip = c.mesh(id, new T.CylinderGeometry(1.1, 1.1, 1.2, 16), palette.steel, g)
  tip.rotation.z = PI / 2
  tip.position.x = len / 2 + 0.6
  return g
}
// Ampul: parlaklık 0–1 arasında cam rengini değiştirir.
export function bulb(c, id, p, parent, glowId = id) {
  const g = place(c, p, 1, null, parent)
  cylinder(c, id, [0, -4, 0], 2.4, 3.2, palette.steel, g, 24)
  finish(c.ball(glowId, [0, 3, 0], 5, palette.cream, null, g), "glass", 0.22)
  const filament = [[-1.4, -4, 0], [-1.4, -0.8, 0], [-0.7, 3, 0], [0, 2.2, 0], [0.7, 3, 0], [1.4, -0.8, 0], [1.4, -4, 0]]
  wire(c, id, filament, palette.brown, 0.25, g)
  const glow = finish(c.ball(glowId, [0, 3, 0], 1, palette.gold, null, g), "glass", 0.4)
  return {
    group: g,
    path: filament.map((point) => point.map((x, i) => x + p[i])),
    set(k) {
      glow.scale.setScalar(k > 0 ? 5.3 + 2.4 * clamp(k) : 0.0001)
      glow.userData.alpha = 0.08 + 0.37 * clamp(k)
    },
  }
}
// Kablo: köşelerden geçen yol ve üzerinde akan yük taşıyıcıları.
export function wire(c, id, path, color = palette.copper, r = 0.55, parent) {
  // Kablo ve taşıyıcılar aynı doğrusal parçaları izler.
  for (let i = 1; i < path.length; i++) {
    c.tube(id, [path[i - 1], path[i]], r, color, parent)
    if (i < path.length - 1) c.ball(id, path[i], r, color, null, parent)
  }
}
export function flow(c, id, path, count, color, r = 0.9, parent) {
  const curve = new T.CurvePath()
  for (let i = 1; i < path.length; i++) curve.add(new T.LineCurve3(vec(path[i - 1]), vec(path[i])))
  const items = loop(count, (f) => ({ f, b: c.ball(id, path[0], r, color, null, parent) }))
  const update = (s, visible = true) => {
    for (const { f, b } of items) {
      curve.getPointAt((((s + f) % 1) + 1) % 1, b.position)
      present(b, visible)
    }
  }
  return update
}
// Dağınık tanecikler: kutuda serbestçe hareket eder. distance(t) kat edilen yolu verir.
export function gas(c, id, n, size, r, color, distance, parent, seed = 7, z = true) {
  const rand = seeded(seed)
  const [W, H, D] = size
  const items = loop(n, () => {
    const p = [rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1]
    const a = rand() * tau,
      b = (rand() - 0.5) * (z ? 1.2 : 0)
    const v = [cos(a) * cos(b), sin(a) * cos(b), sin(b)]
    return { p, v, k: 0.7 + rand() * 0.6, m: c.ball(id, [0, 0, 0], r, color, null, parent) }
  })
  const move = (t, w = W, h = H) => {
    const s = distance(t)
    for (const { p, v, k, m } of items)
      m.position.set(bounce(p[0] * w + v[0] * s * k, w), bounce(p[1] * h + v[1] * s * k, h), bounce(p[2] * D + v[2] * s * k, D))
  }
  move(0)
  return { items, move }
}

// Kimya: element renkleri ve yarıçapları (şematik).
export const elements = {
  H: [palette.white, 2.2],
  C: [0x4a505e, 3.4],
  N: [palette.blue, 3.3],
  O: [palette.red, 3.2],
  F: [palette.lime, 3],
  Cl: [palette.green, 3.9],
  Br: [palette.brown, 4.2],
  I: [palette.plum, 4.6],
  S: [palette.gold, 4],
  P: [palette.copper, 4],
  Na: [palette.iris, 4.4],
  K: [palette.plum, 5],
  Mg: [palette.jade, 4.2],
  Ca: [palette.steel, 4.6],
  Ag: [0xc8ccd2, 4.3],
  Au: [palette.gold, 4.3],
  Cu: [palette.copper, 4],
  Fe: [palette.rust, 4.1],
  Al: [palette.steel, 4.1],
  He: [palette.aqua, 2.4],
  Ne: [palette.aqua, 2.8],
  Ar: [palette.aqua, 3.4],
  e: [palette.gold, 0.9],
}
export function atom(c, id, el, p, s = 1, parent) {
  const [color, r] = elements[el]
  return finish(c.ball(id, p, r * s, color, null, parent), "atomic")
}
// Bağ: tek, çift veya üçlü; iki ucun renginde ikiye bölünür.
export function bond(c, id, a, b, order = 1, r = 0.8, colors, parent, normal = [0, 0, 1]) {
  const p = vec(a),
    q = vec(b)
  const mid = p.clone().lerp(q, 0.5)
  const axis = q.clone().sub(p).normalize()
  let side = axis.clone().cross(vec(normal))
  if (side.lengthSq() < 1e-6) side = axis.clone().cross(new T.Vector3(1, 0, 0))
  side.normalize()
  const out = []
  for (let i = 0; i < order; i++) {
    const shift = side.clone().multiplyScalar(r * 2.4 * (i - (order - 1) / 2))
    const rr = order > 1 ? r * 0.75 : r
    if (colors) {
      out.push(c.tube(id, [p.clone().add(shift).toArray(), mid.clone().add(shift).toArray()], rr, colors[0], parent))
      out.push(c.tube(id, [mid.clone().add(shift).toArray(), q.clone().add(shift).toArray()], rr, colors[1], parent))
    } else out.push(c.tube(id, [p.clone().add(shift).toArray(), q.clone().add(shift).toArray()], rr, palette.steel, parent))
  }
  return out
}
// Molekül: [element, x, y, z] atomları ve [i, j, derece] bağları. ids(i) parça numarası.
export function molecule(c, ids, atoms, bonds, p = [0, 0, 0], s = 1, parent, rot) {
  const g = place(c, p, s, rot, parent)
  const meshes = atoms.map(([el, x, y, z], i) => atom(c, typeof ids === "function" ? ids(i, el) : ids, el, [x, y, z], 1, g))
  for (const [i, j, order = 1] of bonds) {
    const [ei, ...a] = atoms[i],
      [ej, ...b] = atoms[j]
    const id = typeof ids === "function" ? ids(i, ei) : ids
    bond(c, id, a, b, order, 0.75, [elements[ei][0], elements[ej][0]], g)
  }
  return { group: g, atoms: meshes }
}
// H atomları eşkenar üçgendir. İki N–H vektörünün skaler çarpımı 107° açıyı belirler.
const nhRadius = 5.4
const nhCos = cos(107 * PI / 180)
const nhHeight = nhRadius * sqrt((nhCos + 0.5) / (1 - nhCos))
// Sık kullanılan moleküller (Å yerine şematik birim; bağ boyu ~6).
export const shapes = {
  H2O: [[["O", 0, 0, 0], ["H", -4.6, -3.6, 0], ["H", 4.6, -3.6, 0]], [[0, 1], [0, 2]]],
  CO2: [[["C", 0, 0, 0], ["O", -6.6, 0, 0], ["O", 6.6, 0, 0]], [[0, 1, 2], [0, 2, 2]]],
  CH4: [
    [["C", 0, 0, 0], ["H", 0, 6, 0], ["H", 5.66, -2, 0], ["H", -2.83, -2, 4.9], ["H", -2.83, -2, -4.9]],
    [[0, 1], [0, 2], [0, 3], [0, 4]],
  ],
  NH3: [
    [["N", 0, 1.2, 0], ...loop(3, (u) => ["H", nhRadius * cos(tau * u), 1.2 - nhHeight, nhRadius * sin(tau * u)])],
    [[0, 1], [0, 2], [0, 3]],
  ],
  O2: [[["O", -3.1, 0, 0], ["O", 3.1, 0, 0]], [[0, 1, 2]]],
  N2: [[["N", -2.9, 0, 0], ["N", 2.9, 0, 0]], [[0, 1, 3]]],
  H2: [[["H", -2.2, 0, 0], ["H", 2.2, 0, 0]], [[0, 1]]],
  Cl2: [[["Cl", -3.6, 0, 0], ["Cl", 3.6, 0, 0]], [[0, 1]]],
  HCl: [[["H", -3.6, 0, 0], ["Cl", 2.6, 0, 0]], [[0, 1]]],
  // NO₂: O–N–O 134°. N₂O₄: düzlemsel, O–N–O 135°, N–N bağı N–O bağının 1,5 katı. N–O iki molekülde de aynı.
  NO2: [[["N", 0, 1, 0], ["O", -5.04, -1.14, 0], ["O", 5.04, -1.14, 0]], [[0, 1, 2], [0, 2]]],
  N2O4: [
    [["N", -4.1, 0, 0], ["N", 4.1, 0, 0], ["O", -6.19, 5.05, 0], ["O", -6.19, -5.05, 0], ["O", 6.19, 5.05, 0], ["O", 6.19, -5.05, 0]],
    [[0, 1], [0, 2, 2], [0, 3], [1, 4, 2], [1, 5]],
  ],
  O3: [[["O", 0, 1.5, 0], ["O", -5.4, -1.8, 0], ["O", 5.4, -1.8, 0]], [[0, 1, 2], [0, 2]]],
  SO2: [[["S", 0, 1.5, 0], ["O", -5.6, -1.8, 0], ["O", 5.6, -1.8, 0]], [[0, 1, 2], [0, 2, 2]]],
}
export function compound(c, ids, name, p, s = 1, parent, rot) {
  const [atoms, bonds] = shapes[name]
  return molecule(c, ids, atoms, bonds, p, s, parent, rot)
}
// Uçları zamana göre değişen düz çubuk: ışın, ip, yardımcı çizgi.
export function bar(c, id, color, r = 0.5, parent) {
  const g = c.group(parent)
  c.tube(id, [[0, 0, 0], [0, 1, 0]], r, color, g)
  const q = new T.Quaternion()
  function set(from, to) {
    const a = vec(from),
      d = vec(to).sub(a)
    const L = d.length()
    present(g, L >= 1e-4)
    if (L < 1e-4) return g.scale.setScalar(0.0001)
    g.position.copy(a)
    g.quaternion.copy(q.setFromUnitVectors(up, d.normalize()))
    g.scale.set(1, L, 1)
  }
  return { group: g, set }
}
export function dashed(c, id, from, to, color, r = 0.35, dash = 2.4, parent) {
  const a = vec(from),
    b = vec(to)
  const n = Math.max(1, Math.floor(a.distanceTo(b) / (dash * 2)))
  for (let i = 0; i < n; i++)
    c.tube(id, [a.clone().lerp(b, i / n).toArray(), a.clone().lerp(b, (i + 0.5) / n).toArray()], r, color, parent)
}
// Kesikli ve hareketli çizgi: sabit sayıda parça iki nokta arasına dağılır.
export function dashes(c, id, color, n = 10, r = 0.35, parent) {
  const parts = loop(n, () => bar(c, id, color, r, parent))
  return {
    set(from, to) {
      const a = vec(from),
        b = vec(to)
      parts.forEach((p, i) => p.set(a.clone().lerp(b, i / n), a.clone().lerp(b, (i + 0.5) / n)))
    },
  }
}
// Bir parçanın rengini zamanla değiştir (ısınan metal, ayıraç, parlayan tel).
const tmpA = new T.Color(),
  tmpB = new T.Color()
export function tint(m, a, b = a, k = 0) {
  tmpA.set(a)
  tmpB.set(b)
  m.userData.pigment.copy(tmpA.lerp(tmpB, clamp(k))).convertLinearToSRGB()
  for (const edge of m.userData.liquidEdges ?? []) edge.userData.pigment.copy(m.userData.pigment)
}
// Dikdörtgen kabın kenarları: merkez, [genişlik, yükseklik, derinlik].
export function crate(c, id, p, size, r = 0.4, color = palette.blue, parent, open = true) {
  const [x, y, z] = p,
    [w, h, d] = size.map((v) => v / 2)
  const corners = [[-w, -d], [w, -d], [w, d], [-w, d]]
  corners.forEach(([a, b], i) => {
    const [e, f] = corners[(i + 1) % 4]
    c.tube(id, [[x + a, y - h, z + b], [x + e, y - h, z + f]], r, color, parent)
    if (!open) c.tube(id, [[x + a, y + h, z + b], [x + e, y + h, z + f]], r, color, parent)
    else c.tube(id, [[x + a, y + h, z + b], [x + e, y + h, z + f]], r * 1.3, color, parent)
    c.tube(id, [[x + a, y - h, z + b], [x + a, y + h, z + b]], r, color, parent)
  })
}
// Tabanı y = p[1] olan dikdörtgen sıvı bloğu; level(h) ile yükselir. Kesit olarak kabın
// arka yarısını doldurur (cut = false ise tamamını).
export function block(c, id, p, w, d, h, color, parent, cut = true) {
  const geo = new T.BoxGeometry(w, 1, cut ? d / 2 : d)
  geo.translate(0, 0.5, cut ? -d / 4 : 0)
  const m = c.mesh(id, geo, color, parent)
  m.position.set(...p)
  m.scale.y = Math.max(0.0001, h)
  m.level = (v) => (m.scale.y = Math.max(0.0001, v))
  return m
}
// Sıvılı termometre: set(k) sütunu 0–1 arasında doldurur.
export function thermometer(c, id, p, h = 40, liquid = palette.red, parent, ticks = 10) {
  const g = place(c, p, 1, null, parent)
  glass(c, id, [0, 0, 0], 1.6, h, palette.steel, g, 6, 0.18)
  c.ball(id, [0, -1.6, 0], 3, liquid, null, g)
  for (let i = 0; i <= ticks; i++) c.tube(id, [[1.8, (h * i) / ticks, 0], [i % 5 ? 3 : 4, (h * i) / ticks, 0]], 0.16, palette.ink, g)
  const col = cylinder(c, id, [0, 0, 0], 1, 1, liquid, g, 12)
  return {
    group: g,
    set(k) {
      col.scale.y = Math.max(0.0001, h * clamp(k))
    },
  }
}
// Ölçü aleti: kadranlı kutu, set(k) ibreyi 0–1 arasında çevirir.
export function meter(c, id, p, parent, face = palette.cream) {
  const g = place(c, p, 1, null, parent)
  c.box(id, [0, 0, 0], [12, 10, 4], palette.ink, null, g)
  disc(c, id, [0, 0.6, 2.1], 4.3, face, [PI / 2, 0, 0], g)
  c.ring(id, [0,.6,2.45], 4.4, .28, palette.steel, null, g)
  loop(13, (_, i) => {
    const a = .85 - i*1.7/12
    const pt = r => [r*sin(a), -2.4+r*cos(a), 2.52]
    c.tube(id, [pt(i%3 ? 5.85 : 5.35), pt(6.25)], .09, palette.ink, g)
  })
  c.ball(id, [0,-2.4,2.84], .6, palette.copper, null, g)
  const needle = c.group(g)
  needle.position.set(0, -2.4, 2.7)
  c.tube(id, [[0, 0, 0], [0, 6, 0]], 0.28, palette.red, needle)
  return {
    group: g,
    set(k) {
      needle.rotation.z = (0.5 - clamp(k)) * 1.7
    },
  }
}
