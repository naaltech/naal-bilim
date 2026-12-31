// Molekül geometrisi ve sınıflandırma. Uzunluklar ångström, açılar derece cinsindendir.
import { Quaternion, Vector3 } from "three"

export const vec = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
export const lerp = (a, b, t) => a + (b - a) * t
export const smooth = (t) => {
  t = clamp(t, 0, 1)
  return t * t * (3 - 2 * t)
}
// Ara karelerin hepsinden geçen yumuşak eğri (Catmull–Rom)
export function spline(knots, t) {
  const last = knots.length - 1,
    i = Math.min(Math.floor(t * last), last - 1),
    s = t * last - i
  return knots[i].map((p, k) => {
    const q = knots[i + 1][k],
      a = i ? knots[i - 1][k] : 2 * p - q,
      b = i + 2 <= last ? knots[i + 2][k] : 2 * q - p
    return (2 * p + (q - a) * s + (2 * a - 5 * p + 4 * q - b) * s * s + (3 * p - a - 3 * q + b) * s ** 3) / 2
  })
}
const UP = vec(0, 1, 0)

// ad, top-çubuk yarıçapı, van der Waals yarıçapı, renk, elektronegatiflik, mol kütlesi
export const elements = {
  H: ["Hidrojen", 0.25, 1.1, 0xe6e8e4, 2.2, 1.008],
  C: ["Karbon", 0.38, 1.7, 0x4d565e, 2.55, 12.011],
  N: ["Azot", 0.38, 1.55, 0x3f6fd8, 3.04, 14.007],
  O: ["Oksijen", 0.38, 1.52, 0xdb4a3c, 3.44, 15.999],
  F: ["Flor", 0.36, 1.47, 0x93d65f, 3.98, 18.998],
  Cl: ["Klor", 0.46, 1.75, 0x3fae52, 3.16, 35.45],
  Br: ["Brom", 0.5, 1.85, 0xa4502f, 2.96, 79.904],
  I: ["İyot", 0.56, 1.98, 0x8152b8, 2.66, 126.904],
  S: ["Kükürt", 0.46, 1.8, 0xeec53c, 2.58, 32.06],
  P: ["Fosfor", 0.46, 1.8, 0xf09a45, 2.19, 30.974],
  B: ["Bor", 0.4, 1.7, 0xf0aa92, 2.04, 10.81],
  Be: ["Berilyum", 0.42, 1.6, 0xa9d08e, 1.57, 9.012],
  Si: ["Silisyum", 0.46, 2, 0xc9a56c, 1.9, 28.085],
  Xe: ["Ksenon", 0.55, 2.1, 0x4bb3bd, 2.6, 131.293],
}

export const subscript = (s) => String(s).replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[d])
export const number = (x, digits = 1) => String(+(+x).toFixed(digits)).replace(".", ",").replace("-", "−")

export function formula(atoms) {
  const count = {}
  for (const a of atoms) count[a] = (count[a] || 0) + 1
  const rest = Object.keys(count)
    .filter((a) => a !== "C" && a !== "H")
    .sort()
  return ["C", "H", ...rest]
    .filter((a) => count[a])
    .map((a) => a + (count[a] > 1 ? subscript(count[a]) : ""))
    .join("")
}
export const mass = (atoms) => atoms.reduce((sum, a) => sum + elements[a][5], 0)

export function neighbors(count, bonds) {
  const list = Array.from({ length: count }, () => [])
  bonds.forEach(([a, b, order], i) => {
    list[a].push([b, order, i])
    list[b].push([a, order, i])
  })
  return list
}

// Halka bağlarını ve çevresinde dönülebilen tekli bağları bulur.
export function topology(m) {
  const near = (m.near = neighbors(m.atoms.length, m.bonds))
  const reach = (from, block, skip) => {
    const seen = new Set([from]),
      queue = [from]
    while (queue.length)
      for (const [j, , k] of near[queue.pop()])
        if (k !== skip && j !== block && !seen.has(j)) {
          seen.add(j)
          queue.push(j)
        }
    return seen
  }
  m.ring = new Set()
  m.bonds.forEach(([a, b], i) => {
    if (reach(a, -1, i).has(b)) m.ring.add(i)
  })
  m.rotors = []
  m.bonds.forEach(([a, b, order], i) => {
    if (order !== 1 || m.ring.has(i) || near[a].length < 2 || near[b].length < 2) return
    let from = a,
      to = b,
      moving = reach(b, a)
    const other = reach(a, b)
    if (other.size < moving.size) [from, to, moving] = [b, a, other]
    moving.delete(to)
    const unsaturated = (p) => near[p].some(([, o]) => o > 1)
    const conjugated =
      (unsaturated(a) && "ON".includes(m.atoms[b])) || (unsaturated(b) && "ON".includes(m.atoms[a]))
    const linear = [a, b].some((p) => near[p].length === 2 && near[p].some(([, o]) => o === 3))
    m.rotors.push({
      bond: i,
      from,
      to,
      moving: [...moving],
      methyl: !conjugated && near[to].length === 4 && near[to].every(([p]) => p === from || m.atoms[p] === "H"),
      fixed: conjugated || linear,
      // Amit, ester ve asitte C–N ve C–O bağı kısmen çift bağdır.
      stiff: [
        [a, b],
        [b, a],
      ].some(
        ([p, q]) =>
          m.atoms[p] === "C" &&
          "ON".includes(m.atoms[q]) &&
          near[p].some(([r, o]) => o === 2 && "ON".includes(m.atoms[r])),
      ),
      phase: i * 1.7,
    })
  })
  return m
}

// Bir ya da birkaç molekülü yan yana tek sahnede birleştirir.
// Dar ekranda kalabalık takımlar iki sıraya bölünür.
export function assemble(items, rows = 1) {
  const out = {
    atoms: [],
    xyz: [],
    bonds: [],
    rings: [],
    functional: [],
    chiral: [],
    charge: {},
    partial: [],
    owner: [],
    offsets: [],
    members: [],
    hybrid: "",
    radii: [],
    items,
  }
  items.forEach(({ molecule: m, mirror }, k) => {
    const start = out.atoms.length
    out.atoms.push(...m.atoms)
    m.xyz.forEach((x, i) => out.xyz.push(mirror && i % 3 === 0 ? -x : x))
    for (const [a, b, order] of m.bonds) out.bonds.push([a + start, b + start, order])
    for (const ring of m.rings) out.rings.push(ring.map((i) => i + start))
    out.functional.push(...m.functional.map((i) => i + start))
    out.chiral.push(...m.chiral.map((i) => i + start))
    for (const i in m.charge) out.charge[+i + start] = m.charge[i]
    out.partial.push(...(m.partial || m.atoms.map(() => 0)))
    out.hybrid += m.hybrid || ""
    let r = 0
    m.atoms.forEach((_, i) => {
      out.owner.push(k)
      r = Math.max(r, Math.hypot(...m.xyz.slice(3 * i, 3 * i + 3)))
    })
    out.radii.push(r + 0.9)
    out.members.push(m)
  })
  const columns = Math.ceil(items.length / rows),
    cell = Math.max(...out.radii)
  let widest = 0
  for (let row = 0; row < rows; row++) {
    // Sıralar varsa hücreler eşit genişliktedir, adlar üst üste binmez.
    const line = out.radii.slice(row * columns, (row + 1) * columns).map((r) => (rows > 1 ? cell : r)),
      width = 2 * line.reduce((a, b) => a + b, 0)
    let x = -width / 2
    for (const r of line) {
      out.offsets.push(vec(x + r, rows > 1 ? (rows - 1.3 - 2 * row) * cell : 0))
      x += 2 * r
    }
    widest = Math.max(widest, width)
  }
  Object.assign(out, { columns, rows, cell, group: items.length > 1 })
  out.radius = out.group ? widest / 2 : out.radii[0]
  return topology(out)
}

// Bağa dik iki yön: ilki π orbitalinin ekseni, ikincisi molekül düzleminin içi.
export function bondFrame(m, a, b, points) {
  const axis = points[b].clone().sub(points[a]).normalize()
  const beside =
    m.near[a].map(([j]) => [j, a]).find(([j]) => j !== b) || m.near[b].map(([j]) => [j, b]).find(([j]) => j !== a)
  let normal = beside ? points[beside[0]].clone().sub(points[beside[1]]).cross(axis) : vec()
  if (normal.length() < 0.15) normal = (Math.abs(axis.y) < 0.9 ? UP.clone() : vec(1)).cross(axis)
  normal.normalize()
  return [normal, normal.clone().cross(axis).normalize()]
}

export function ringFrame(ring, points) {
  const center = ring.reduce((sum, i) => sum.add(points[i]), vec()).multiplyScalar(1 / ring.length)
  const normal = points[ring[0]].clone().sub(center).cross(points[ring[1]].clone().sub(center)).normalize()
  return [center, normal, points[ring[0]].distanceTo(center)]
}

// Ortaklanmamış elektron çiftlerinin yönleri
export function lonePairs(m, points, i) {
  const atom = m.atoms[i],
    near = m.near[i]
  if (!["N", "O", "S", "F", "Cl", "Br", "I"].includes(atom)) return []
  const order = near.reduce((sum, [, o]) => sum + (o === 4 ? 1.5 : o), 0)
  const out = near.map(([j]) => points[j].clone().sub(points[i]).normalize())
  const away = out.reduce((sum, d) => sum.sub(d), vec())
  const mix = (a, x, b, y) => a.clone().multiplyScalar(x).addScaledVector(b, y).normalize()
  if (atom === "N") {
    if (m.charge[i]) return []
    if (near.length < 3) return [away.normalize()]
    if (near.some(([, o]) => o !== 1)) return []
    return [
      (away.length() > 0.25 ? away : out[0].clone().sub(out[1]).cross(out[1].clone().sub(out[2]))).normalize(),
    ]
  }
  if (atom === "O" || atom === "S") {
    if (near.length === 2 && order < 3.1) {
      const side = out[0].clone().cross(out[1]).normalize()
      away.normalize()
      if (near.some(([, o]) => o === 4)) return [away]
      return [-1, 1].map((s) => mix(away, 0.58, side, 0.81 * s))
    }
    if (near.length !== 1) return []
    const [normal, plane] = bondFrame(m, i, near[0][0], points)
    away.normalize()
    const pairs = [-1, 1].map((s) => mix(away, 0.5, plane, 0.866 * s))
    return m.charge[i] ? [...pairs, normal] : pairs
  }
  if (near.length !== 1) return []
  const [u, v] = bondFrame(m, i, near[0][0], points)
  away.normalize()
  return [0, 1, 2].map((k) => {
    const t = (k * 2 * Math.PI) / 3
    return mix(away, 0.33, u.clone().multiplyScalar(Math.sin(t)).addScaledVector(v, Math.cos(t)), 0.94)
  })
}

// VSEPR: bağ ve ortaklanmamış çift yönleri. angle, örnek molekülün ölçülen bağ açısıdır.
export function domains(bonded, lone, angle) {
  const rad = Math.PI / 180,
    r = angle * rad,
    third = [0, 1, 2].map((i) => i * 120 * rad)
  const polar = (t, p) => vec(Math.sin(t) * Math.cos(p), Math.cos(t), Math.sin(t) * Math.sin(p))
  const bent = [vec(Math.sin(r / 2), -Math.cos(r / 2)), vec(-Math.sin(r / 2), -Math.cos(r / 2))]
  const poles = [vec(0, 1), vec(0, -1)]
  switch (bonded + "," + lone) {
    case "2,0":
      return [[vec(1), vec(-1)], []]
    case "3,0":
      return [third.map((t) => vec(Math.sin(t), Math.cos(t))), []]
    case "2,1":
      return [bent, [vec(0, 1)]]
    case "4,0":
      return [[vec(0, 1), ...third.map((t) => polar(Math.acos(-1 / 3), t))], []]
    case "3,1": {
      const tilt = Math.PI - Math.asin(Math.min(1, (2 / Math.sqrt(3)) * Math.sin(r / 2)))
      return [third.map((t) => polar(tilt, t)), [vec(0, 1)]]
    }
    case "2,2":
      return [bent, [1, -1].map((s) => vec(0, Math.cos(57 * rad), s * Math.sin(57 * rad)))]
  }
  const around = third.map((t) => vec(Math.cos(t), 0, Math.sin(t))),
    square = [0, 1, 2, 3].map((i) => vec(Math.cos((i * Math.PI) / 2), 0, Math.sin((i * Math.PI) / 2)))
  switch (bonded + "," + lone) {
    case "5,0":
      return [[...poles, ...around], []]
    case "4,1":
      return [
        [
          ...[1, -1].map((s) => vec(-0.06, s).normalize()),
          ...[1, -1].map((s) => vec(-Math.cos(r / 2), 0, s * Math.sin(r / 2))),
        ],
        [around[0]],
      ]
    case "3,2":
      return [
        [vec(Math.cos(r), Math.sin(r)), vec(Math.cos(r), -Math.sin(r)), around[0]],
        [around[1], around[2]],
      ]
    case "2,3":
      return [poles, around]
    case "6,0":
      return [[...poles, ...square], []]
    case "5,1":
      return [[poles[0], ...square.map((v) => vec(v.x * Math.sin(r), Math.cos(r), v.z * Math.sin(r)))], [poles[1]]]
    case "4,2":
      return [square, poles]
  }
  throw new Error("Tanımsız VSEPR düzeni: " + bonded + "," + lone)
}

// Bir atomun ve çevresinin fonksiyonel grup adları
export function functionalGroups(m) {
  const found = new Set(),
    near = m.near || neighbors(m.atoms.length, m.bonds)
  const carbonyl = (i) => near[i].some(([j, o]) => o === 2 && m.atoms[j] === "O")
  m.atoms.forEach((atom, i) => {
    const n = near[i]
    if (atom === "C") {
      if (n.some(([, o]) => o === 4)) found.add("aromatik halka")
      if (n.some(([j, o]) => o === 2 && m.atoms[j] === "C")) found.add("C=C (alken)")
      const triple = n.find(([, o]) => o === 3)
      if (triple) found.add(m.atoms[triple[0]] === "N" ? "–C≡N (nitril)" : "C≡C (alkin)")
      if (carbonyl(i)) {
        const oxygen = n.find(([j, o]) => o === 1 && m.atoms[j] === "O")
        if (oxygen)
          found.add(
            near[oxygen[0]].some(([j]) => m.atoms[j] === "H") ? "–COOH (karboksilik asit)" : "–COO– (ester)",
          )
        else if (n.some(([j]) => m.atoms[j] === "N")) found.add("–CON– (amit)")
        else found.add(n.some(([j]) => m.atoms[j] === "H") ? "–CHO (aldehit)" : "C=O (keton)")
      }
    }
    if (atom === "O" && n.length === 2 && !n.some(([j]) => m.atoms[j] === "C" && carbonyl(j))) {
      const hydrogen = n.some(([j]) => m.atoms[j] === "H"),
        carbon = n.find(([j]) => m.atoms[j] === "C")
      if (!hydrogen) found.add("–O– (eter)")
      else if (carbon) found.add(near[carbon[0]].some(([, o]) => o === 4) ? "–OH (fenol)" : "–OH (alkol)")
    }
    if (atom === "N" && n.length === 3 && n.every(([, o]) => o === 1) && !n.some(([j]) => carbonyl(j)))
      found.add("–N< (amin)")
    if (atom === "N" && m.charge?.[i] === 1) found.add("–NO₂ (nitro)")
    if (["F", "Cl", "Br", "I"].includes(atom)) found.add("–" + atom + " (halojenür)")
  })
  return [...found]
}

// Bağ düzeninden bağımsız numaralamayla aynı kalan imza. Çift bağların cis/trans düzeni de katılır.
export function signature(m) {
  const near = neighbors(m.atoms.length, m.bonds)
  const hash = (s) => {
    let h = 5381
    for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0
    return h.toString(36)
  }
  let code = [...m.atoms]
  for (let k = 0; k < 9; k++)
    code = code.map((c, i) =>
      hash(
        c +
          near[i]
            .map(([j, o]) => o + code[j])
            .sort()
            .join(),
      ),
    )
  const at = (i) => vec(m.xyz[3 * i], m.xyz[3 * i + 1], m.xyz[3 * i + 2])
  const stereo = []
  for (const [a, b, order] of m.bonds) {
    if (order !== 2 || m.atoms[a] !== "C" || m.atoms[b] !== "C") continue
    if (m.rings.some((r) => r.includes(a) && r.includes(b))) continue
    const axis = at(b).sub(at(a)).normalize()
    const side = (i, j) => {
      const list = near[i]
        .filter(([k]) => k !== j)
        .map(([k]) => k)
        .sort((p, q) => (code[p] < code[q] ? -1 : 1))
      if (list.length < 2 || code[list[0]] === code[list[1]]) return null
      return at(list[0]).sub(at(i)).projectOnPlane(axis)
    }
    const p = side(a, b),
      q = side(b, a)
    if (p && q) stereo.push([code[a], code[b]].sort().join() + (p.dot(q) > 0 ? "z" : "e"))
  }
  return code.sort().join("") + "|" + stereo.sort().join()
}

const radius = { H: 0.32, C: 0.77, N: 0.72, O: 0.68, F: 0.6, Cl: 1, Br: 1.17, I: 1.37 }

// Bir hidrojenin yerine, grubun kendi hidrojeninden ayrılan ucunu bağlar. Yer yoksa null döner.
export function substitute(base, hydrogen, group) {
  const at = (m, i) => vec(m.xyz[3 * i], m.xyz[3 * i + 1], m.xyz[3 * i + 2])
  const partner = (m, i) => {
    const [a, b] = m.bonds.find((x) => x[0] === i || x[1] === i)
    return a === i ? b : a
  }
  const { molecule: g, leaving } = group,
    root = partner(g, leaving),
    anchor = partner(base, hydrogen)
  const origin = at(base, anchor),
    axis = at(base, hydrogen).sub(origin).normalize(),
    pivot = at(g, root)
  const align = new Quaternion().setFromUnitVectors(at(g, leaving).sub(pivot).normalize(), axis.clone().negate())
  const place = origin.clone().addScaledVector(axis, radius[base.atoms[anchor]] + radius[g.atoms[root]])
  const local = g.atoms.map((_, i) => at(g, i).sub(pivot).applyQuaternion(align))
  let best = -1,
    turn
  for (let k = 0; k < 36; k++) {
    const q = new Quaternion().setFromAxisAngle(axis, (k * Math.PI) / 18)
    let gap = 9
    local.forEach((p, i) => {
      if (i === leaving || i === root) return
      const world = p.clone().applyQuaternion(q).add(place)
      base.atoms.forEach((atom, j) => {
        if (j === hydrogen || j === anchor) return
        gap = Math.min(gap, world.distanceTo(at(base, j)) / (atom === "H" && g.atoms[i] === "H" ? 0.8 : 1))
      })
    })
    if (gap > best + 0.01) [best, turn] = [gap, q]
  }
  if (best < 1.35) return null
  const atoms = [],
    xyz = [],
    old = {},
    added = {}
  base.atoms.forEach((atom, i) => {
    if (i === hydrogen) return
    old[i] = atoms.length
    atoms.push(atom)
    xyz.push(...at(base, i).toArray())
  })
  local.forEach((p, i) => {
    if (i === leaving) return
    added[i] = atoms.length
    atoms.push(g.atoms[i])
    xyz.push(...p.clone().applyQuaternion(turn).add(place).toArray())
  })
  const move = (bonds, map, gone) =>
    bonds.filter(([a, b]) => a !== gone && b !== gone).map(([a, b, o]) => [map[a], map[b], o])
  const charge = {}
  for (const i in base.charge) charge[old[i]] = base.charge[i]
  for (const i in g.charge) charge[added[i]] = g.charge[i]
  return center({
    atoms,
    xyz,
    bonds: [...move(base.bonds, old, hydrogen), ...move(g.bonds, added, leaving), [old[anchor], added[root], 1]],
    rings: [...base.rings.map((r) => r.map((i) => old[i])), ...g.rings.map((r) => r.map((i) => added[i]))],
    charge,
  })
}

function center(m) {
  const mean = [0, 1, 2].map((k) => m.atoms.reduce((sum, _, i) => sum + m.xyz[3 * i + k], 0) / m.atoms.length)
  m.xyz = m.xyz.map((x, i) => x - mean[i % 3])
  return m
}

// Kurulan molekül için hibritleşme ve yaklaşık kısmi yükler
export function describe(m) {
  const near = neighbors(m.atoms.length, m.bonds),
    partial = m.atoms.map(() => 0)
  for (const [a, b, order] of m.bonds) {
    const shift = (elements[m.atoms[a]][4] - elements[m.atoms[b]][4]) * (order === 2 ? 24 : 17)
    partial[a] -= shift
    partial[b] += shift
  }
  const hybrid = m.atoms
    .map((atom, i) => {
      if (atom === "H") return "s"
      const orders = near[i].map(([, o]) => o)
      if (orders.includes(3) || orders.filter((o) => o === 2).length > 1) return "1"
      return orders.some((o) => o === 2 || o === 4) ? "2" : "3"
    })
    .join("")
  return { ...m, partial, hybrid, functional: [], chiral: [] }
}

// Kütüphanede bulunmayan küçük grupların, ayrılan hidrojenleriyle birlikte geometrisi
const small = {
  OH: {
    atoms: ["O", "H", "H"],
    xyz: [0, 0, 0, 0.96, 0, 0, -0.24, 0.93, 0],
    bonds: [
      [0, 1, 1],
      [0, 2, 1],
    ],
  },
  "NH₂": {
    atoms: ["N", "H", "H", "H"],
    xyz: [0, 0, 0, 1.01, 0, 0, -0.33, 0.95, 0, -0.33, -0.47, 0.82],
    bonds: [
      [0, 1, 1],
      [0, 2, 1],
      [0, 3, 1],
    ],
  },
  CN: {
    atoms: ["C", "H", "N"],
    xyz: [0, 0, 0, 1.07, 0, 0, -1.16, 0, 0],
    bonds: [
      [0, 1, 1],
      [0, 2, 3],
    ],
  },
  "NO₂": {
    atoms: ["N", "H", "O", "O"],
    xyz: [0, 0, 0, 1, 0, 0, -0.6, 1.06, 0, -0.6, -1.06, 0],
    bonds: [
      [0, 1, 1],
      [0, 2, 2],
      [0, 3, 1],
    ],
    charge: { 0: 1, 3: -1 },
  },
}

export function fragment([label, source, atom], library) {
  if (!library.has(source)) {
    const g = small[label] || { atoms: [label, "H"], xyz: [0, 0, 0, 1.4, 0, 0], bonds: [[0, 1, 1]] }
    return { molecule: { rings: [], charge: {}, ...g }, leaving: 1 }
  }
  const molecule = library.get(source)
  const near = neighbors(molecule.atoms.length, molecule.bonds)
  const leaving = molecule.atoms.findIndex((a, i) => {
    if (a !== "H") return false
    const [root] = near[i][0]
    // Yıldız, grubun karbonil karbonundan bağlandığını gösterir.
    return atom === "*"
      ? molecule.atoms[root] === "C" && near[root].some(([, o]) => o === 2)
      : molecule.atoms[root] === atom
  })
  return { molecule, leaving }
}

export function bondCount(m) {
  const list = m.kekule || m.bonds
  return { sigma: m.bonds.length, pi: list.reduce((sum, [, , order]) => sum + (order === 4 ? 0 : order - 1), 0) }
}
