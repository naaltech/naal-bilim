import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"
import { readAtlas } from "../hareket/atlas.js"
import { grains } from "../hareket/sekil.js"
import { grid, path, tau, sin, cos, PI } from "./shape.js"
import { finish } from "../lab/materials.js"
import { seeded, num, mix } from "../lab/kit.js"

const skeleton = await readAtlas(new URL("../hareket/kemikler.bin", import.meta.url))

// ------------------------------------------------------- Soluk alma ve verme
// f: soluğun derinliği, 0 (soluk verme sonu) – 1 (soluk alma sonu).
export const depth = (t) => (1 - cos(tau * t)) / 2
export const lungVolume = (t) => 2.4 + 0.5 * depth(t)
// Hava, akış hızıyla orantılı basınç farkıyla girer ve çıkar (dinlenirken en çok ±1 mmHg).
export const outside = 760
export const alveolar = (t) => outside - sin(tau * t)
export const pleural = (t) => alveolar(t) - (4 + 2 * depth(t))
export function breathCaption(t) {
  const flow = outside - alveolar(t)
  const phase =
    Math.abs(flow) < 0.03
      ? depth(t) > 0.5
        ? "Soluk alma bitti, hava akışı durdu. "
        : "Soluk verme sonu, hava akışı yok. "
      : flow > 0
        ? "Soluk alma: kaslar kasılıyor, göğüs boşluğu genişliyor. "
        : "Soluk verme: kaslar gevşiyor, akciğerler geri yaylanıyor. "
  return (
    phase + "Akciğer hacmi " + num(lungVolume(t), 1) + "\u00a0L, alveol basıncı " + num(alveolar(t), 1) + "\u00a0mmHg, plevra boşluğu " + num(pleural(t), 1) + "\u00a0mmHg (dış hava " + outside + ")."
  )
}

export function breathing(ctx, { anatomy, segments, colors }) {
  const { pin } = ctx
  const root = ctx.group()
  root.scale.setScalar(0.235)
  root.position.set(0, -80, -22)
  const steps = []
  const vertices = (g, step = 1) => {
    const p = g.attributes.position
    return Array.from({ length: Math.ceil(p.count / step) }, (_, i) => new T.Vector3().fromBufferAttribute(p, i * step))
  }
  const steady = (id, items, color) => items.forEach(({ geometry }) => ctx.mesh(id, geometry, color, root))
  steady(64, skeleton.get(5), 0xe7bd8b)

  // Kaburgalar yukarıdan aşağıya sıralanır, her biri omurga eklemi çevresinde döner.
  const ribs = { "-1": [], 1: [] }
  for (const item of skeleton.get(9)) ribs[Math.sign(item.center.x)].push(item)
  const hinge = new T.Vector3()
  const all = []
  for (const s of [-1, 1]) {
    const heads = ribs[s].map(({ geometry }) => {
      const p = vertices(geometry)
      const inner = Math.min(...p.filter((v) => v.z < 90).map((v) => Math.abs(v.x)))
      const joint = p.filter((v) => v.z < 90 && Math.abs(v.x) < inner + 9)
      const pivot = joint.reduce((a, v) => a.add(v), new T.Vector3()).divideScalar(joint.length)
      const tip = p.reduce((a, v) => (v.z > a.z ? v : a))
      return { geometry, points: p, pivot, tip, s }
    })
    heads.sort((a, b) => b.pivot.y - a.pivot.y)
    heads.forEach((rib, i) => {
      rib.i = i
      const g = ctx.group(root)
      g.position.copy(rib.pivot)
      const m = ctx.mesh(58, rib.geometry, i % 2 ? 0xf0cd9c : 0xf4d6a8, g)
      m.position.copy(rib.pivot).negate()
      rib.group = g
      // Üst kaburgalar öne ve yukarı (tulumba kolu), alttakiler yana doğru (kova sapı) açılır.
      const pump = i < 6 ? 0.075 : i < 10 ? 0.045 : 0.012,
        bucket = i < 2 ? 0.012 : i < 6 ? 0.045 : i < 10 ? 0.085 : 0.03
      rib.tilt = (turn, f) => turn.set(-pump * f, 0, s * bucket * f)
      steps.push((f) => {
        rib.tilt(g.rotation, f)
        g.updateMatrix()
      })
    })
    all.push(...heads)
  }
  // Kıkırdaklar komşu oldukları kaburganın hareketini izler.
  for (const { geometry, center } of skeleton.get(10)) {
    const p = vertices(geometry, 4)
    const mate = all
      .filter((r) => r.s === Math.sign(center.x) && r.i < 10)
      .map((r) => [Math.min(...p.map((v) => v.distanceTo(r.tip))), r])
      .sort((a, b) => a[0] - b[0])[0][1]
    const m = ctx.mesh(65, geometry, 0x9fc0c0, mate.group)
    m.position.copy(mate.pivot).negate()
  }
  const breast = ctx.group(root)
  for (const { geometry } of skeleton.get(11)) ctx.mesh(59, geometry, 0xeec48f, breast)
  // Göğüs kemiği, kendisine bağlanan ilk yedi kaburganın uçlarındaki ortalama yer değiştirmeyle taşınır.
  const carriers = all.filter((r) => r.i < 7)
  steps.push(() => {
    breast.position.set(0, 0, 0)
    for (const r of carriers) {
      hinge.copy(r.tip).sub(r.pivot).applyEuler(r.group.rotation).add(r.pivot).sub(r.tip)
      breast.position.y += hinge.y / carriers.length
      breast.position.z += hinge.z / carriers.length
    }
  })

  // Dış kaburgalar arası kaslar: üst kaburganın alt kenarından alttakinin üst kenarına, öne ve aşağıya eğik.
  // Orta çizgiyi bulmak için kaburganın noktalarını gövde ekseni çevresindeki açıya göre topla.
  const axis = 88
  const midline = (rib) => {
    const bins = Array.from({ length: 31 }, () => [])
    for (const v of rib.points) {
      const a = Math.atan2(Math.abs(v.x), v.z - axis) // 0 ön, π arka
      bins[Math.min(30, Math.floor((a / PI) * 31))].push(v)
    }
    const known = bins.map((b, k) => (b.length ? [k, b.reduce((q, v) => q.add(v), new T.Vector3()).divideScalar(b.length)] : null)).filter(Boolean)
    rib.range = [known[0][0], known.at(-1)[0]]
    const c = new T.CatmullRomCurve3(known.map(([, v]) => v))
    return (k) => c.getPoint(Math.max(0, Math.min(1, (k - rib.range[0]) / (rib.range[1] - rib.range[0]))))
  }
  const right = all.filter((r) => r.s === -1)
  const lines = right.map(midline)
  const out = new T.Vector3(),
    low = new T.Vector3()
  for (let i = 0; i < 9; i++) {
    const a = right[i],
      b = right[i + 1]
    const from = Math.max(a.range[0], b.range[0]) + 1.5,
      to = Math.min(a.range[1], b.range[1]) - 4
    if (to - from < 4) continue
    const n = 46,
      m = 6
    const upper = Array.from({ length: n + 1 }, (_, j) => lines[i](mix(from, to, j / n)).sub(a.pivot))
    const lower = Array.from({ length: n + 1 }, (_, j) => lines[i + 1](mix(from, to, j / n) - 1.5).sub(b.pivot))
    const point = (j, v, target) => {
      out.copy(upper[j]).applyEuler(a.group.rotation).add(a.pivot)
      low.copy(lower[j]).applyEuler(b.group.rotation).add(b.pivot)
      target.lerpVectors(out, low, v)
      // Lif demetleri yüzeyde ince kabartılar oluşturur.
      const k = 1 + (0.012 * sin(PI * v) + 0.006 * sin(j * 2.1)) * (v > 0 && v < 1 ? 1 : 0)
      target.x *= k
      return target
    }
    const p = new T.Vector3()
    const geometry = grid(n, m, (_u, v, j) => point(j, v, p).toArray())
    geometry.setAttribute("rest", geometry.attributes.position.clone())
    const sheet = ctx.mesh(60, geometry, i % 2 ? 0xc4584c : 0xcb6354, root)
    sheet.userData.fiberAxis = 1
    const place = () => {
      const { position } = geometry.attributes
      for (let j = 0; j <= n; j++) for (let k = 0; k <= m; k++) position.setXYZ(j * (m + 1) + k, ...point(j, k / m, p).toArray())
      position.needsUpdate = true
      geometry.computeVertexNormals()
    }
    steps.push(place)
  }

  // Akciğerler: HuBMAP yüzeyleri iskeletin ölçeğine taşınır (1 birim ≈ 2 mm).
  const L = 2.02,
    Ly = 2.35
  const lungs = ctx.group(root)
  const seat = new T.Vector3(-1, 436, 96)
  lungs.position.copy(seat)
  const body = ctx.group(lungs)
  // Kaburgaların iç yüzü, gövde ekseni çevresinde açı ve yüksekliğe göre ölçülür. Akciğer ve plevra bu yüzün içinde kalır.
  const spine = 96,
    around = 48,
    low0 = 150,
    cell = 8,
    levels = 50
  const chest = (f) => {
    const map = Array.from({ length: around }, () => new Array(levels).fill(Infinity))
    const turn = new T.Euler(),
      p = new T.Vector3()
    for (const rib of all) {
      rib.tilt(turn, f)
      for (const v of rib.points) {
        p.copy(v).sub(rib.pivot).applyEuler(turn).add(rib.pivot)
        const j = Math.floor(((Math.atan2(p.x, p.z - spine) + PI) / tau) * around) % around,
          i = Math.floor((p.y - low0) / cell)
        if (i >= 0 && i < levels) map[j][i] = Math.min(map[j][i], Math.hypot(p.x, p.z - spine))
      }
    }
    // Kaburga aralarını komşu iki kaburganın arasından geçir.
    for (const column of map) {
      const known = column.flatMap((r, i) => (r < Infinity ? [i] : []))
      for (let k = 1; k < known.length; k++)
        for (let i = known[k - 1] + 1; i < known[k]; i++) column[i] = mix(column[known[k - 1]], column[known[k]], (i - known[k - 1]) / (known[k] - known[k - 1]))
    }
    return (x, y, z) => {
      const j = ((Math.atan2(x, z - spine) + PI) / tau) * around - 0.5,
        i = (y - low0) / cell - 0.5
      let limit = 0,
        weight = 0
      for (let dj = 0; dj < 2; dj++)
        for (let di = 0; di < 2; di++) {
          const r = map[(Math.floor(j) + dj + around) % around][Math.floor(i) + di]
          const w = (dj ? j - Math.floor(j) : 1 - (j - Math.floor(j))) * (di ? i - Math.floor(i) : 1 - (i - Math.floor(i)))
          if (r < Infinity && w) {
            limit += r * w
            weight += w
          }
        }
      return weight ? limit / weight : Infinity
    }
  }
  const walls = [0, 0.5, 1].map((f) => [f, chest(f)])
  const swell = (f) => [L * (1 + 0.035 * f), Ly * (1 + 0.075 * f), L * (1 + 0.045 * f), -0.075 * f * 31 * Ly]
  // Akciğer koordinatındaki noktayı, soluk boyunca kaburgalardan en az gap kadar içeride tutar.
  const fit = (v, gap) => {
    for (const [f, wall] of walls) {
      const [sx, sy, sz, dy] = swell(f)
      const x = v.x * sx + seat.x,
        y = v.y * sy + dy + seat.y,
        z = v.z * sz + seat.z
      const bone = ahead(x, y) + 1
      if (z < bone) v.z = (bone - seat.z) / sz
      const r = Math.hypot(x, z - spine),
        k = Math.max(0.7, (wall(x, y, z) - gap) / r)
      if (k >= 1 || z < bone) continue
      v.x = (x * k - seat.x) / sx
      v.z = ((z - spine) * k + spine - seat.z) / sz
    }
    return v
  }
  // Omurların ön yüzü: her yükseklik ve orta hattan uzaklık için en öndeki nokta.
  const step = 4
  let bodies = Array.from({ length: 16 }, () => new Array(levels).fill(-Infinity))
  for (const { geometry } of skeleton.get(5))
    for (const v of vertices(geometry)) {
      const j = Math.floor(Math.abs(v.x) / step),
        i = Math.floor((v.y - low0) / cell)
      if (j < 16 && i >= 0 && i < levels) bodies[j][i] = Math.max(bodies[j][i], v.z)
    }
  // Omurlar arası diskler ve gövdenin yanları için komşu gözelerin en önündeki değeri al.
  bodies = bodies.map((column, j) => column.map((_, i) => Math.max(...[-1, 0, 1].flatMap((dj) => [-2, -1, 0, 1, 2].map((di) => bodies[Math.abs(j + dj)]?.[i + di] ?? -Infinity)))))
  const ahead = (x, y) => bodies[Math.floor(Math.abs(x) / step)]?.[Math.floor((y - low0) / cell)] ?? -Infinity
  const surfaceOf = new Map()
  for (const [key, id] of segments) {
    const g = anatomy.get(key)[0].geometry.clone(),
      p = g.attributes.position.clone(),
      v = new T.Vector3()
    for (let i = 0; i < p.count; i++) p.setXYZ(i, ...fit(v.fromBufferAttribute(p, i), 6.5).toArray())
    g.setAttribute("position", p)
    g.computeVertexNormals()
    g.computeBoundingBox()
    surfaceOf.set(key, g)
    ctx.mesh(id, g, colors[id], body)
  }
  const tree = ctx.group(lungs)
  tree.scale.set(L, Ly, L)
  for (const id of [1, 2, 3, 4, 25]) {
    const m = ctx.mesh(id, anatomy.get(id)[0].geometry, colors[id], tree)
    // Soluk borusunun ve ana bronşların duvarı saydam, hava içinden geçer.
    if (id !== 2) finish(m, "organ", 0.42)
  }
  steps.push((f) => {
    const [sx, sy, sz, dy] = swell(f)
    body.scale.set(sx, sy, sz)
    // Tepe yerinde kalır, akciğer diyaframla birlikte aşağı uzar.
    body.position.set(0, dy, 0)
  })

  // Akciğer tabanının yükseklik haritası: diyafram her noktada bunun altında kalır.
  const floorAt = [0, 1].map((f) => {
    const n = 44,
      size = 6
    let map = new Float32Array(n * n).fill(1e3)
    const [sx, sy, sz, dy] = swell(f)
    for (const g of surfaceOf.values())
      for (const v of vertices(g)) {
        const i = Math.floor((v.x * sx + seat.x) / size + n / 2),
          j = Math.floor((v.z * sz + seat.z - spine) / size + n / 2)
        if (i >= 0 && i < n && j >= 0 && j < n) map[i * n + j] = Math.min(map[i * n + j], v.y * sy + dy + seat.y)
      }
    const near = (fn) =>
      map.map((_, k) => {
        const list = []
        for (let di = -1; di <= 1; di++)
          for (let dj = -1; dj <= 1; dj++) {
            const i = Math.floor(k / n) + di,
              j = (k % n) + dj
            if (i >= 0 && i < n && j >= 0 && j < n) list.push(map[i * n + j])
          }
        return fn(list)
      })
    map = near((list) => Math.min(...list))
    return (x, z) => {
      const i = x / size + n / 2 - 0.5,
        j = (z - spine) / size + n / 2 - 0.5
      const a = Math.floor(i),
        b = Math.floor(j)
      if (a < 0 || b < 0 || a > n - 2 || b > n - 2) return 1e3
      return mix(mix(map[a * n + b], map[a * n + b + 1], j - b), mix(map[(a + 1) * n + b], map[(a + 1) * n + b + 1], j - b), i - a)
    }
  })
  // Diyafram: kubbe, kaburga kenarına tutunur. Kasılınca kubbe düzleşip alçalır.
  const dome = (u, v, f) => {
    const a = u * tau,
      r = v
    const x = 118 * r * sin(a) * (1 + 0.02 * f),
      z = 92 + (cos(a) > 0 ? 82 : 74) * r * cos(a)
    const rim = 262 + 34 * Math.max(0, cos(a)) ** 1.5 - 34 * Math.abs(sin(a)) - 30 * Math.max(0, -cos(a))
    // İki kubbe, akciğer tabanlarının ölçülen çukurluğunu izler. Sağ kubbe karaciğer nedeniyle daha yüksektir.
    const lx = (x - seat.x) / L,
      lz = (z - seat.z) / L
    const back = 16 * ((lz - 6) / 34) ** 2
    const base = Math.max(-39 - 9 * ((lx + 30) / 20) ** 2 - back, -43 - 7 * ((lx - 32) / 20) ** 2 - back, -49 - 0.4 * back)
    const top = seat.y + Ly * base - 16 * f
    const y = mix(top, rim + 3 * f, r ** 5) + 0.6 * sin(a * 40) * r * (1 - r)
    // Kenar, göğüs duvarının iç yüzünü aşmaz. Arkada omurların önünde kalır.
    const reachOut = Math.hypot(x, z - spine),
      k = Math.min(1, Math.max(0.3, (Math.min(...walls.flatMap(([, wall]) => [-8, 0, 8].map((dy) => wall(x, y + dy, z)))) - 4) / reachOut))
    const px = x * k
    // Arka kenar omurganın çevresinden dolanır: orta hatta en önde, yanlara doğru geriye açılır.
    let pz = (z - spine) * k + spine
    const under = () => Math.min(y, mix(floorAt[0](px, pz), floorAt[1](px, pz), f) - 2.5)
    for (const h of [y, under()]) for (let d = -12; d <= 12; d += 3) pz = Math.max(pz, ahead(px + d, h) + 4 - 0.14 * d * d)
    return [px, under(), pz]
  }
  const sheet = grid(30, 96, (v, u) => dome(u, v, 0))
  sheet.setAttribute("rest", sheet.attributes.position.clone())
  ctx.mesh(12, sheet, 0xc67456, root)
  // Ortadaki açık renkli bölüm kirişsi merkezdir.
  const center = grid(10, 96, (v, u) => dome(u, v * 0.42, 0))
  center.setAttribute("rest", center.attributes.position.clone())
  const tendon = ctx.mesh(12, center, 0xecc9a4, root)
  tendon.position.y = 0.8
  const move = (g, rows, scale) => (f) => {
    const { position } = g.attributes
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= 96; j++) position.setXYZ(i * 97 + j, ...dome(j / 96, (i / rows) * scale, f))
    position.needsUpdate = true
    g.computeVertexNormals()
  }
  steps.push(move(sheet, 30, 1), move(center, 10, 0.42))

  // Plevra: sol akciğerin çevresinde iki yaprak, arada sıvı. Akciğer yüzeyinin dışa en uzak noktalarından kurulur.
  const cx = 30,
    cz = -1,
    rows = 26,
    cols = 40
  const reach = Array.from({ length: rows + 1 }, () => new Float32Array(cols + 1).fill(0))
  for (const [key, id] of segments) {
    if (id !== 10 && id !== 11 && ![39, 40, 41, 42, 43, 44, 45, 46, 47, 48].includes(id)) continue
    for (const v of vertices(surfaceOf.get(key))) {
      const i = Math.round(((v.y + 59) / 90) * rows),
        a = Math.atan2(v.x - cx, v.z - cz), // 0 ön, π/2 yan
        j = Math.round(((a + 0.25) / (PI + 0.25)) * cols)
      if (i < 0 || i > rows || j < 0 || j > cols) continue
      reach[i][j] = Math.max(reach[i][j], Math.hypot(v.x - cx, v.z - cz))
    }
  }
  const soft = (i, j) => {
    let sum = 0,
      w = 0
    for (let di = -2; di <= 2; di++)
      for (let dj = -3; dj <= 3; dj++) {
        const r = reach[i + di]?.[j + dj]
        if (r) {
          sum += r
          w++
        }
      }
    return w ? sum / w : 0
  }
  const profile = reach.map((row, i) => Array.from(row, (_, j) => soft(i, j)))
  for (const [id, gap, color] of [
    [61, 1.6, 0xe7a7a0],
    [62, 4.1, 0x9db7c6],
  ]) {
    const at = (i, j) => {
      const a = -0.25 + ((PI + 0.25) * j) / cols,
        r = profile[i][j] + gap * (1 - 0.45 * (i / rows) ** 2)
      const p = new T.Vector3(cx + r * sin(a), -59 + (90 * i) / rows + (gap - 1.6) * 0.5 * (i / rows - 0.4), cz + r * cos(a))
      return fit(p, id === 61 ? 5 : 3).toArray()
    }
    const first = 2,
      last = rows - 7
    const g = ctx.group(lungs)
    const film = ctx.mesh(id, grid(last - first, cols - 17, (_u, _v, i, j) => at(i + first, j + 17)), color, g)
    finish(film, "membrane", id === 61 ? 0.34 : 0.26)
    // Ön kesit kenarı: iki yaprak ayrı çizgiler hâlinde görünür.
    ctx.tube(id, path(last - first, (_t, i) => at(i + first, 17)), 0.62, color, g)
    ctx.tube(id, path(cols - 17, (_t, j) => at(first, j + 17)), 0.5, color, g)
    steps.push(() => {
      g.scale.copy(body.scale)
      g.position.copy(body.position)
    })
  }

  // Hava, soluk borusunda hacim değişimiyle aynı yönde ilerler.
  for (let i = 0; i < 9; i++) {
    const side = i % 2 ? 1 : -1
    const track = new T.CatmullRomCurve3(
      [
        [0, 72, 19],
        [0, 52, 15],
        [0, 24, 12],
        [side * 3, 3, 3],
        [side * 15, -9, -3],
        [side * 26, -20, -4],
      ].map((p) => new T.Vector3(...p)),
    )
    const m = ctx.ball(63, [0, 0, 0], 1.5, 0x4fa6c9, null, tree)
    steps.push((f) => {
      const u = (i / 9 + 0.9 * f) % 1
      track.getPointAt(u, m.position)
      m.scale.setScalar(1.5 * Math.max(0.001, Math.min(1, u * 9, (1 - u) * 9)))
    })
  }
  ctx.animate((t) => steps.forEach((step) => step(depth(t))))
  const w = (x, y, z) => [x * 0.235, y * 0.235 - 80, z * 0.235 - 22]
  pin(58, w(-118, 372, 120))
  pin(60, w(-104, 330, 150))
  pin(59, w(0, 400, 190))
  pin(65, w(-52, 330, 196))
  const front = dome(0.93, 0.86, 0)
  pin(12, w(front[0], front[1], front[2]))
  pin(1, w(0, 520, 120))
  pin(63, w(0, 590, 140))
  pin(61, w(104, 350, 150))
  pin(62, w(118, 420, 120))
  pin(64, w(0, 215, 90))
}

// --------------------------------------------------------- Soluk borusu duvarı
// Eksen y, a = 0 ön. Arka duvar düzleşir, orada kıkırdak yerine düz kas bulunur.
const at = (r, a, y) => {
  const z = r * cos(a),
    k = -0.62 * r
  return [r * sin(a), y, z < k ? k + (z - k) * 0.32 : z]
}
const open = 0.86 // öndeki kesit aralığının yarısı
const cartilageEnd = 2.38

export function wall(ctx) {
  const { mesh, pin, ball, tube } = ctx
  const rand = seeded(61)
  const H = 27
  const block = (id, r0, r1, a0, a1, y0, y1, color, rough = 0) => {
    const n = Math.max(6, Math.round((a1 - a0) * 26)),
      m = Math.max(2, Math.round((y1 - y0) * 0.9))
    const bump = (r, a, y) => r + rough * (sin(a * 17 + y * 0.7) + 0.6 * sin(y * 1.9 - a * 9))
    const A = (u) => mix(a0, a1, u),
      Y = (v) => mix(y0, y1, v)
    const parts = [
      grid(n, m, (u, v) => at(bump(r1, A(u), Y(v)), A(u), Y(v))),
      grid(n, m, (u, v) => at(bump(r0, A(1 - u), Y(v)), A(1 - u), Y(v))),
      grid(n, 4, (u, v) => at(mix(r1, r0, v), A(u), y1)),
      grid(n, 4, (u, v) => at(mix(r0, r1, v), A(u), y0)),
      grid(4, m, (u, v) => at(mix(r0, r1, u), a0, Y(v))),
      grid(4, m, (u, v) => at(mix(r1, r0, u), a1, Y(v))),
    ]
    return mesh(id, mergeGeometries(parts.map((g) => g.toNonIndexed())), color)
  }
  const a0 = open,
    a1 = tau - open
  // Katmanlar içten dışa: silli epitel, bağ dokusu ve bezler, kıkırdak ya da düz kas, dış kılıf.
  block(50, 17.6, 20.4, a0, a1, -H, H, 0xf0b9a0, 0.05)
  block(50, 20.4, 20.75, a0, a1, -H, H, 0xb97f74)
  block(57, 20.75, 25.4, a0, a1, -H, H, 0xf1d3b4, 0.06)
  block(57, 30.6, 32.4, a0, a1, -H, H, 0xe4b795, 0.12)
  // Halkalar arasını dolduran bağ dokusu.
  block(57, 25.4, 30.6, a0, cartilageEnd, -H, H, 0xeac7a4, 0)
  block(57, 25.4, 30.6, tau - cartilageEnd, a1, -H, H, 0xeac7a4, 0)
  block(57, 25.4, 30.6, cartilageEnd, tau - cartilageEnd, -H, H, 0xe8bfa0, 0)
  // C biçimli hiyalin kıkırdaklar: uçları arkada açık kalır.
  const ringH = 11.4,
    pitch = 16.6
  const chondro = [],
    lacunae = []
  const rings = [-H + 5.2 - ringH / 2 + 0.6, -H + 5.2 + pitch - ringH / 2 + 2.4, H - ringH + 0.35]
  for (const y of rings)
    for (const [s, e] of [
      [a0 - 0.012, cartilageEnd],
      [tau - cartilageEnd, a1 + 0.012],
    ]) {
      const m = block(2, 25.7, 30.4, s, e, y, y + ringH, 0xa9cfd0)
      m.userData.fiberAxis = 1
      // Kesit yüzlerinde kıkırdak hücreleri çiftler hâlinde boşluklarına yerleşir.
      const face = s < PI ? s - 0.004 : e + 0.004
      for (let i = 0; i < 26; i++) {
        const r = 26.5 + 3 * rand(),
          h = y + 1 + (ringH - 2) * rand(),
          p = at(r, face, h)
        lacunae.push([...p, 0.5, 0.42, 0.5])
        chondro.push([p[0] + 0.12 * Math.sign(-sin(face) || 1), p[1], p[2] + 0.42, 0.26, 0.24, 0.2])
      }
      if (y === rings[2])
        for (let i = 0; i < 90; i++) {
          const a = mix(s + 0.05, e - 0.05, rand()),
            r = 26.5 + 3 * rand()
          for (const d of [-0.012, 0.012]) {
            const p = at(r, a + d, y + ringH + 0.02)
            lacunae.push([...p, 0.42, 0.16, 0.42])
            chondro.push([p[0], p[1] + 0.14, p[2], 0.2, 0.1, 0.2])
          }
        }
    }
  grains(ctx, 2, 0xdcecea, lacunae, undefined, 8)
  grains(ctx, 2, 0x4f7f8c, chondro, undefined, 8)
  // Arkadaki düz kas: kıkırdak uçlarını enine birleştiren demetler.
  for (let i = 0; i < 17; i++) {
    const y = -H + 1.5 + i * 3.18
    for (const r of [26.4, 28.4])
      tube(54, path(26, (t) => {
        const a = mix(cartilageEnd - 0.1, tau - cartilageEnd + 0.1, t)
        return at(r + 0.25 * sin(t * 19 + i), a, y + 0.5 * sin(t * 7 + i * 2) + (r > 27 ? 1.5 : 0))
      }), [0.7, 1.05, 1.1, 1.05, 0.7], i % 2 ? 0xc65b50 : 0xd06f5e)
  }
  // Üst kesitte kas liflerinin görünümü.
  for (let i = 0; i < 5; i++)
    tube(54, path(30, (t) => at(26 + i * 0.95, mix(cartilageEnd - 0.06, tau - cartilageEnd + 0.06, t), H + 0.1)), 0.42, i % 2 ? 0xc65b50 : 0xdb8472)

  // Epitel hücreleri: üst ve yan kesit yüzlerinde çekirdekler iki üç sıraya dağılır (yalancı çok katlı).
  const nuclei = [],
    borders = [],
    cups = [],
    drops = []
  const faces = [
    { n: 150, map: (u, r) => at(r, mix(a0 + 0.02, a1 - 0.02, u), H + 0.06), flat: 1 },
    { n: 44, map: (u, r) => at(r, a0 - 0.006, mix(-H + 1, H - 1, u)), flat: 0 },
    { n: 44, map: (u, r) => at(r, a1 + 0.006, mix(-H + 1, H - 1, u)), flat: 0 },
  ]
  for (const { n, map, flat } of faces)
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n
      const goblet = i % 6 === 3
      const p = map(u, goblet ? 19.6 : [19.5, 18.9, 19.9][i % 3])
      nuclei.push([...p, 0.36, flat ? 0.14 : 0.3, 0.36])
      if (goblet) {
        cups.push([...map(u, 18.45), 0.62, flat ? 0.2 : 0.55, 0.62])
        for (let k = 0; k < 4; k++) drops.push([...map(u + (0.16 * (k % 2 ? 1 : -1)) / n, 18.1 + 0.26 * k).map((v, j) => v + (j === 1 && flat ? 0.18 : j === 2 && !flat ? 0.45 : 0)), 0.17])
      } else borders.push(mergeTube([map(u + 0.5 / n, 17.65), map(u + 0.5 / n, 20.35)], 0.045))
    }
  grains(ctx, 50, 0x8a4f73, nuclei, undefined, 8)
  mesh(50, mergeGeometries(borders), 0xc98a78)
  grains(ctx, 51, 0xe9d27e, cups, undefined, 10)
  grains(ctx, 51, 0xfaf0c0, drops, undefined, 6)
  // Goblet hücrelerinin iç yüzeydeki ağızları.
  const mouths = []
  for (let i = 0; i < 90; i++) mouths.push([...at(17.55, mix(a0 + 0.06, a1 - 0.06, rand()), mix(-H + 1, H - 1, rand())), 0.6, 0.5, 0.6])
  grains(ctx, 51, 0xe9cf74, mouths, undefined, 10)

  // Bağ dokusundaki mukus bezleri: salkım biçimli bezler ve iç yüze açılan kanalları.
  const acini = [],
    glandNuclei = []
  const gland = (map, u, flat) => {
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * tau,
        d = k % 3 === 0 ? 0.5 : 1
      const p = map(u, 23.2 + 1.25 * d * cos(a), 1.35 * d * sin(a))
      acini.push([...p, 0.72, flat ? 0.34 : 0.68, 0.72])
      const q = map(u, 23.2 + 1.6 * d * cos(a), 1.7 * d * sin(a))
      glandNuclei.push([q[0], q[1] + (flat ? 0.22 : 0), q[2] + (flat ? 0 : 0.4), 0.2, 0.14, 0.2])
    }
    tube(53, path(8, (t) => map(u, mix(22.4, 17.7, t), 0.35 * sin(t * 6))), [0.42, 0.3, 0.34], 0xd9a3b0)
  }
  for (let i = 0; i < 13; i++) gland((u, r, d) => at(r, mix(a0 + 0.14, a1 - 0.14, u) + d / r, H + 0.15), i / 12, true)
  for (const [a, s] of [
    [a0, -1],
    [a1, 1],
  ])
    for (let i = 0; i < 5; i++) gland((u, r, d) => at(r, a + s * 0.008, u + d), -H + 6 + i * 10.6, false)
  grains(ctx, 53, 0xcf8fa3, acini, undefined, 12)
  grains(ctx, 53, 0x7d4568, glandNuclei, undefined, 6)
  // İnce kan damarları.
  for (let i = 0; i < 12; i++) {
    const p = at(24.7, mix(a0 + 0.2, a1 - 0.2, (i + 0.5) / 12), H + 0.05)
    ball(66, p, [0.55, 0.22, 0.55], i % 2 ? 0x5288af : 0xcd4743)
  }

  // Siller: yukarı doğru güçlü vuruş, aşağı doğru bükülerek dönüş. Dalga gırtlağa doğru ilerler.
  const base = new T.CylinderGeometry(0.05, 0.1, 1, 5, 4).translate(0, 0.5, 0)
  const hairs = []
  const lift = 1.75
  for (let i = 0; i < 27; i++)
    for (let j = 0; j < 84; j++) {
      const a = mix(a0 + 0.02, a1 - 0.02, (j + 0.5 * (i % 2)) / 84),
        y = -H + 1 + i * 2 + 0.5 * rand()
      hairs.push({ a, y })
    }
  const count = base.attributes.position.count
  const cilia = mergeGeometries(hairs.map(() => base.clone()))
  cilia.setAttribute("rest", cilia.attributes.position.clone())
  const tuft = mesh(56, cilia, 0xf7e2b0)
  const swing = (t, y, a) => {
    const phase = (((t * 14 - y / 13 + 0.05 * sin(a * 9)) % 1) + 1) % 1
    // Hızlı ileri vuruş (döngünün üçte biri), yavaş geri dönüş.
    return phase < 0.33 ? [mix(-0.7, 0.85, phase / 0.33), 0] : [mix(0.85, -0.7, (phase - 0.33) / 0.67), 1]
  }
  ctx.animate((t) => {
    const { position } = cilia.attributes,
      local = base.attributes.position
    for (const [k, { a, y }] of hairs.entries()) {
      const [tilt, back] = swing(t, y, a)
      const bend = back * 0.55
      for (let v = 0; v < count; v++) {
        const h = local.getY(v)
        const angle = tilt * (1 - bend + bend * h)
        const [x, yy, z] = at(17.7 - lift * h * cos(angle) + local.getX(v) * 0.6, a + local.getZ(v) / 17, y + lift * h * sin(angle) + local.getX(v))
        position.setXYZ(k * count + v, x, yy, z)
      }
    }
    position.needsUpdate = true
  })
  tuft.frustumCulled = false
  // Mukus tabakası sillerin ucunda, toz ve mikropları yukarı taşır.
  const sheet = mesh(
    52,
    grid(90, 40, (u, v) => {
      const a = mix(2.75, a1 - 0.02, u),
        y = mix(-H + 1, H - 0.5, v)
      return at(15.85 + 0.12 * sin(a * 11 + y) + 0.1 * sin(y * 1.3), a, y)
    }),
    0xd8e08c,
  )
  finish(sheet, "solution", 0.3)
  for (let i = 0; i < 34; i++) {
    const a = mix(2.85, a1 - 0.12, rand()),
      kind = i % 3
    const m = ball(55, [0, 0, 0], kind ? [0.42, 0.36, 0.4] : [0.75, 0.32, 0.32], [0x5b7d4a, 0x5a4a42, 0x7b6655][kind], [0, a, 0.6 * i])
    const y0 = rand()
    ctx.animate((t) => m.position.set(...at(15.7, a, mix(-H + 1.5, H - 1, (y0 + t * 0.55) % 1))))
  }
  // Hava lümenin ortasında iki yöne de akar, mukustan bağımsızdır.
  for (let i = 0; i < 12; i++) {
    const m = ball(63, [0, 0, 0], 0.72, 0x4fa6c9)
    const x = 6.5 * cos(i * 2.4),
      z = 5.5 * sin(i * 2.4) - 1
    ctx.animate((t) => {
      const y = mix(H + 5, -H - 1, (i / 12 + 1.9 * depth((t * 2) % 1)) % 1)
      m.position.set(x, y, z)
    })
  }
  pin(50, at(19, a1, 9))
  pin(56, at(16.3, 2.5, 6))
  pin(52, at(15.8, PI + 0.55, -3))
  pin(51, at(18.45, a1, 18))
  pin(53, at(23.2, a0, -H + 6 + 21.2))
  pin(2, at(28, a0, rings[0] + 5))
  pin(54, at(28.4, PI, H + 0.4))
  pin(57, at(31.5, a1, 0))
  pin(55, at(15.7, PI - 0.5, -10))
  pin(63, [2, 8, 2])
}

function mergeTube(points, r) {
  const c = new T.LineCurve3(new T.Vector3(...points[0]), new T.Vector3(...points[1]))
  return new T.TubeGeometry(c, 1, r, 5)
}
export function wallCaption(t) {
  const f = depth((t * 2) % 1),
    next = depth((t * 2 + 0.002) % 1)
  const air = Math.abs(next - f) < 1e-4 ? "Hava akışı yön değiştiriyor" : next > f ? "Hava aşağı, akciğerlere iniyor" : "Hava yukarı çıkıyor"
  return air + ". Mukus ise iki durumda da sillerin vuruşuyla yukarı, yutağa doğru taşınıyor."
}

const chest = "Göğüs kafesi",
  lining = "Hava yolu duvarı"
export const breathParts = [
  [50, "Silli epitel", "Epithelium pseudostratificatum ciliatum", lining, "Soluk borusunun iç yüzünü döşer. Hücrelerin hepsi tabana oturur, çekirdekler farklı yüksekliklerde olduğu için çok katlı görünür.", "Kesit yüzündeki mor çekirdek sıralarını incele."],
  [51, "Goblet hücresi", "Exocrinocytus caliciformis", lining, "Mukus salgılayan, kadeh biçimli tek hücreli bezdir.", "Silli hücrelerin arasındaki sarı hücreleri bul."],
  [52, "Mukus tabakası", "Mucus", lining, "Havadaki toz ve mikropları tutar, havayı nemlendirir.", "Yalnız bir yanda gösterildi, öbür yanda siller açıkta. Üzerindeki taneciklerin hangi yöne taşındığını izle."],
  [53, "Mukus bezleri", "Glandulae tracheales", lining, "Bağ dokusunda yer alır. Salgısını ince kanallarla iç yüzeye verir.", "Kesitte salkım biçimli kümeleri ve kanallarını bul."],
  [54, "Düz kas", "Musculus trachealis", lining, "Kıkırdak halkaların arkada kalan açık uçlarını birleştirir. Kasılınca soluk borusunun çapı küçülür.", "Bu esnek duvarın arkasında yemek borusu bulunur."],
  [55, "Toz ve mikroplar", "Particulae", lining, "Solunan havayla gelen tanecikler mukusa yapışır ve akciğere ulaşmadan uzaklaştırılır.", "Yutağa ulaşan mukus çoğunlukla yutulur ve mide asidiyle karşılaşır."],
  [56, "Siller", "Cilia", lining, "Hücre yüzeyindeki hareketli uzantılardır. Eş güdümlü vuruşlarıyla mukusu yukarı iter.", "Sigara dumanı sillerin çalışmasını bozar ve mukus birikir."],
  [57, "Bağ dokusu", "Textus connectivus", lining, "Epiteli destekler, içinden damarlar geçer. En dışta soluk borusunu çevre dokulara bağlar.", "Kıkırdağın iç ve dış yanındaki açık renkli katmanları karşılaştır."],
  [66, "Duvardaki kan damarları", "Vasa sanguinea", lining, "Duvarı besler ve geçen havayı ısıtır.", "Üst kesitteki küçük kırmızı ve mavi kesitleri bul."],
  [58, "Kaburgalar", "Costae", chest, "On iki çift kemiktir. Soluk alırken yukarı ve dışa doğru hareket eder.", "Üst kaburgaların daha çok öne, alttakilerin yana açıldığını karşılaştır."],
  [59, "Göğüs kemiği", "Sternum", chest, "Kaburgalar yükselince öne ve yukarı itilir. Böylece göğüs boşluğu önden arkaya genişler.", "Modeli yandan çevirip hareketi izle."],
  [60, "Dış kaburgalar arası kaslar", "Musculi intercostales externi", "Solunum kası", "Soluk almada kasılarak kaburgaları kaldırır. Dinlenirken soluk vermede gevşer.", "Yalnız sağ tarafta gösterildi. Sol taraf akciğer ve plevra görünsün diye açık bırakıldı."],
  [65, "Kaburga kıkırdakları", "Cartilagines costales", chest, "Kaburgaları göğüs kemiğine esnek biçimde bağlar. Soluk vermede geri yaylanmaya katkı sağlar.", "On birinci ve on ikinci kaburgalar göğüs kemiğine ulaşmaz."],
  [64, "Göğüs omurları", "Vertebrae thoracicae", chest, "Kaburgalar arkada bu omurlarla eklem yapar. Dönme ekseni bu eklemlerden geçer.", "Modeli arkaya çevirip eklem yerlerini bul."],
  [61, "İç plevra yaprağı", "Pleura visceralis", "Akciğer zarı", "Akciğerin yüzeyine yapışık olan zardır.", "Kesit kenarında pembe çizgi iç, mavi çizgi dış yaprağı gösterir."],
  [62, "Dış plevra yaprağı", "Pleura parietalis", "Akciğer zarı", "Göğüs duvarının ve diyaframın iç yüzünü döşer. İki yaprağın arasında kaygan plevra sıvısı vardır.", "Aradaki boşluk modelde büyütüldü. Gerçekte yalnız ince bir sıvı tabakası bulunur."],
  [63, "Hava", "Aer", "Hava yolları", "Her zaman basıncın yüksek olduğu yerden düşük olduğu yere akar.", "Alveol basıncı 760 mmHg’nin altına inince hava içeri girer."],
]
export const breathViews = (atlas) => [
  {
    name: "Soluk alıp verme",
    hash: "solunum",
    hint: "Diyafram ve kaburgalar arası kaslar kasılınca göğüs boşluğu genişler. Hareket, görülebilmesi için abartıldı.",
    labels: [58, 60, 65, 12, 59, 1, 61, 62],
    eye: [0.16, 0.04, 1],
    motion: "Bir soluk",
    seconds: 7,
    samples: [0.5],
    caption: breathCaption,
    draw: (ctx) => breathing(ctx, atlas),
  },
  {
    name: "Hava yolu duvarı",
    hash: "duvar",
    hint: "Soluk borusunun önünden bir parça çıkarıldı. Üstten ve yandan kesit yüzlerinde katmanları karşılaştır.",
    labels: [56, 52, 50, 51, 53, 2, 54, 57],
    eye: [0.12, 0.62, 1],
    motion: "Sillerin vuruşu",
    seconds: 12,
    caption: wallCaption,
    draw: wall,
  },
]
