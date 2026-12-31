// Seçime göre çizilecek atom, bağ, orbital ve etiketleri hazırlar. Çizimin kendisi render.js dosyasındadır.
import { Quaternion } from "three"
import { elements, vec, clamp, lerp, smooth, number, neighbors, spline } from "./chemistry.js"
import { bondFrame, ringFrame, lonePairs, domains } from "./chemistry.js"
import { hybrids, geometries, isomers } from "./content.js"

export const palette = {
  metal: 0xc3cbcf,
  s: 0xf2c14b,
  plus: 0x4f8fe0,
  minus: 0xf08a4c,
  hybrid: 0x35b184,
  tail: 0xb9ddcd,
  lone: 0xa583e6,
  electron: 0xe3b53a,
  ring: 0xeab84a,
  halo: 0xf5cf4e,
  selected: 0x35c76a,
}
const UP = vec(0, 1, 0),
  Z = vec(0, 0, 1)

const size = (style, atom) =>
  style === "fill"
    ? elements[atom][2]
    : style === "stick"
      ? 0.13
      : style === "cloud"
        ? elements[atom][1] * 0.8
        : elements[atom][1]

// Molekülün o andaki dönmüş ve titreşen biçimi
export function pose(m, state, clock) {
  const points = (m.points ||= m.atoms.map(() => vec()))
  points.forEach((p, i) => p.fromArray(m.xyz, 3 * i))
  const moving = state.vibrate && state.style !== "cloud"
  const turn = new Quaternion(),
    axis = vec()
  for (const r of m.rotors) {
    let angle = 0
    if (moving && state.bond < 0) {
      if (r.methyl) {
        const t = clock * 0.22 + r.phase,
          n = Math.floor(t)
        angle = ((n + smooth((t - n - 0.55) / 0.45)) * 2 * Math.PI) / 3 + 0.09 * Math.sin(clock * 5 + r.phase)
      } else if (!r.fixed)
        angle = (0.24 / Math.sqrt(Math.max(1, m.rotors.length / 3))) * Math.sin(clock * 0.8 + r.phase)
    }
    if (state.bond === r.bond) angle = (state.torsion * Math.PI) / 180
    if (!angle) continue
    axis.copy(points[r.to]).sub(points[r.from]).normalize()
    turn.setFromAxisAngle(axis, angle)
    for (const i of r.moving) points[i].sub(points[r.to]).applyQuaternion(turn).add(points[r.to])
  }
  if (moving)
    points.forEach((p, i) => {
      const a = m.atoms[i] === "H" ? 0.03 : 0.014,
        k = i * 2.399
      p.x += a * Math.sin(clock * 11 + k)
      p.y += a * Math.sin(clock * 9.3 + k * 1.7)
      p.z += a * Math.sin(clock * 10.1 + k * 2.3)
    })
  return points
}

export function createScene(state) {
  const view = new Quaternion()
  let out,
    shape = null // VSEPR düzeninin ara geçişi
  const place = (p, offset, q = view) => {
    const v = p.clone().applyQuaternion(q)
    return offset ? v.add(offset) : v
  }
  const atom = (p, kind, r, color = elements[kind][3], q = view) => out.atoms.push({ p, kind, r, color, q })
  const rod = (a, b, r, color = palette.metal) => out.rods.push({ a, b, r, color })
  const halo = (p, r, color, alpha = 0.34) => out.halos.push({ p, r, color, alpha })

  function bond(m, points, a, b, order, scale = 1) {
    if (state.style === "fill" || scale < 0.03) return
    const thin = state.style === "stick",
      start = points[a],
      end = points[b]
    const line = (from, to, r) => {
      if (!thin) return rod(from, to, r)
      const middle = from.clone().add(to).multiplyScalar(0.5)
      rod(from, middle, r, elements[m.atoms[a]][3])
      rod(middle, to, r, elements[m.atoms[b]][3])
    }
    if (order === 1 || order === 4) return line(start, end, (thin ? 0.13 : 0.095) * scale)
    const [normal, side] = bondFrame(m, a, b, points),
      gap = thin ? 0.13 : 0.15
    const shift = (d) => line(start.clone().add(d), end.clone().add(d), (order === 3 ? 0.06 : 0.07) * scale)
    if (order === 3)
      for (let k = 0; k < 3; k++) {
        const t = (k * 2 * Math.PI) / 3
        shift(
          side
            .clone()
            .multiplyScalar(Math.cos(t) * gap * 1.15)
            .addScaledVector(normal, Math.sin(t) * gap * 1.15),
        )
      }
    else for (const k of [-1, 1]) shift(side.clone().multiplyScalar(k * gap))
  }

  function piClouds(m, points) {
    for (const [a, b, order] of m.bonds) {
      if (order !== 2 && order !== 3) continue
      const [normal, side] = bondFrame(m, a, b, points),
        middle = points[a].clone().add(points[b]).multiplyScalar(0.5),
        along = points[b].clone().sub(points[a])
      for (const d of order === 3 ? [normal, side] : [normal])
        for (const k of [-1, 1])
          out.shapes.push({
            kind: "pi",
            p: middle.clone().addScaledVector(d, k * 0.52),
            d: along.clone().normalize(),
            size: [0.36, along.length() / 2 + 0.34, 0.36],
            color: k > 0 ? palette.plus : palette.minus,
            alpha: 0.42,
          })
    }
    for (const ring of m.rings) {
      const [center, normal, r] = ringFrame(ring, points)
      for (const k of [-1, 1]) torus(center.clone().addScaledVector(normal, k * 0.55), normal, r, k, 0.42)
    }
  }
  const torus = (p, d, r, k, alpha) =>
    out.shapes.push({ kind: "torus", p, d, size: [r, r, r], color: k > 0 ? palette.plus : palette.minus, alpha })
  const lone = (p, d, length, alpha) =>
    out.shapes.push({ kind: "lone", p, d, size: [length, length, length], color: palette.lone, alpha })

  function molecule(m, clock) {
    const local = pose(m, state, clock)
    const mirror = view.clone().set(view.x, -view.y, -view.z, view.w)
    const pair = state.section === "izomer" ? isomers[state.isomer].molecules : null
    const spin = (i) => (pair?.[m.owner[i]].mirror ? mirror : view)
    const points = local.map((p, i) => place(p, m.offsets[m.owner[i]], spin(i)))
    const r = (i) => size(state.style, m.atoms[i])
    m.atoms.forEach((kind, i) => atom(points[i], kind, r(i), undefined, spin(i)))
    for (const [a, b, order] of m.bonds) bond(m, points, a, b, order)
    if (state.style !== "fill")
      for (const ring of m.rings) {
        const [center, normal, radius] = ringFrame(ring, points)
        out.shapes.push({
          kind: "ring",
          p: center,
          d: normal,
          size: Array(3).fill(radius * 0.62),
          color: palette.ring,
        })
      }
    if (state.functional) for (const i of m.functional) halo(points[i], r(i) * 1.28 + 0.06, palette.halo)
    const chosen = state.bond >= 0 && m.bonds[state.bond] ? m.bonds[state.bond].slice(0, 2) : state.selected
    for (const i of chosen) if (points[i]) halo(points[i], r(i) * 1.2 + 0.05, palette.selected)
    if (state.pi) piClouds(m, points)
    if (state.lone)
      m.atoms.forEach((_, i) => lonePairs(m, points, i).forEach((d) => lone(points[i], d, 1.25, 0.4)))
    if (state.style === "cloud") out.cloud = true
    if (m.group)
      m.members.forEach((item, k) =>
        out.labels.push({
          span: m.columns,
          at: m.offsets[k].clone().add(vec(0, -m.cell * (m.rows > 1 ? 0.62 : 0.8))),
          text: item.name + (pair?.[k].mirror ? " (ayna görüntüsü)" : ""),
          detail: item.boil ? "k.n. " + item.boil.replace("-", "−") + " °C" : "",
        }),
      )
    if (pair?.some((x) => x.mirror))
      out.shapes.push({ kind: "mirror", p: vec(), size: [m.radius * 0.7, m.radius * 0.8, 1], alpha: 0.28 })
    return { ...m, points, local, turned: state.bond >= 0 ? state.torsion : 0 }
  }

  function hybrid(dt) {
    const h = hybrids[state.hybrid]
    state.stageNow += clamp(state.stage - state.stageNow, -dt * 0.55, dt * 0.55)
    const t = state.stageNow,
      gather = smooth(t),
      mix = smooth(t - 1),
      join = smooth(t - 2),
      done = smooth(t - 3)
    const count = h.directions.length,
      share = 1 / Math.sqrt(count),
      axes = [vec(1), vec(0, 1), vec(0, 0, 1)]
    const directions = bend(h, done)
    const orbitals = [0, 1, 2, 3].map((i) => {
      let s = i ? 0 : 1,
        p = i ? axes[i - 1].clone() : vec()
      if (i < count) {
        s = lerp(s, share, mix)
        p.lerp(directions[i].clone().multiplyScalar(Math.sqrt(1 - share * share)), mix)
        const norm = Math.hypot(s, p.length())
        s /= norm
        p.multiplyScalar(1 / norm)
      }
      return { s, p: p.length(), d: p.length() > 0.001 ? p.clone().normalize() : UP.clone(), mixed: i < count }
    })
    const lobe = (o) => out.shapes.push({ kind: state.dots ? "dots" : "orbital", ...o })
    const cloud = (center, turn, main, alpha) =>
      orbitals.forEach((o, i) => {
        const at = main ? vec((i - 1.5) * 3.1 * (1 - gather)) : vec(),
          pair = o.mixed && h.ends[i] === ""
        let a = alpha
        if (o.mixed && !pair) a *= 1 - done * 0.93
        if (!o.mixed) a *= 1 - done
        if (a < 0.03) return
        const p = place(center.clone().add(at))
        lobe({
          p,
          d: o.d.clone().applyQuaternion(turn).applyQuaternion(view),
          s: o.s,
          w: o.p,
          size: Array(3).fill(1.05),
          color: o.mixed
            ? pair
              ? palette.lone
              : mix > 0.5
                ? palette.hybrid
                : i
                  ? palette.plus
                  : palette.s
            : palette.plus,
          tail: o.mixed && mix > 0.5 ? palette.tail : palette.minus,
          alpha: a * 0.6,
        })
        if (main && t < 0.8)
          out.labels.push({
            at: p.clone().add(vec(0, -1.95)),
            text: ["2s", "2p (x)", "2p (y)", "2p (z)"][i],
            alpha: 1 - gather,
          })
      })
    const still = new Quaternion(),
      opposite = new Quaternion().setFromAxisAngle(Z, Math.PI)
    const nuclei = [],
      links = [],
      gap = (1 - join) * 3.2,
      shown = smooth((t - 2) * 3)
    const end = (center, d, kind, scale) => {
      const p = center.clone().addScaledVector(d, h.length + gap)
      nuclei.push([p, kind, scale])
      links.push([center, p])
      if (done > 0.97) return
      const hydrogen = kind === "H"
      lobe({
        p: place(p),
        d: d.clone().negate().applyQuaternion(view),
        s: hydrogen ? 1 : 0,
        w: hydrogen ? 0 : 1,
        size: Array(3).fill(hydrogen ? 0.62 : 0.8),
        color: palette.s,
        tail: palette.s,
        alpha: 0.5 * scale * (1 - done),
      })
    }
    if (state.hybrid === "C6H6") {
      const far = h.core * (1 + (1 - join) * 1.1),
        ring = []
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3,
          d = vec(Math.cos(angle), Math.sin(angle)),
          at = d.clone().multiplyScalar(i ? far : far * join)
        if (i && t < 2) continue
        nuclei.push([at, "C", 1])
        if (join > 0.5 || !i) cloud(at, new Quaternion().setFromAxisAngle(Z, angle), !i, i ? shown : 1)
        if (t >= 2) end(at, d, "H", shown)
        ring.push(at)
      }
      if (join > 0.9) ring.forEach((p, i) => links.push([p, ring[(i + 1) % 6]]))
      if (done > 0.02)
        for (const k of [-1, 1])
          torus(place(vec(0, 0, k * 0.6)), Z.clone().applyQuaternion(view), h.core, k, 0.48 * done)
    } else if (h.core) {
      const half = h.core / 2 + (1 - join) * 2.4,
        left = vec(t < 2 ? 0 : -half * smooth(t - 2)),
        right = vec(half)
      cloud(left, still, true, 1)
      nuclei.push([left, "C", 1])
      if (t >= 2 && shown > 0) {
        nuclei.push([right, "C", shown])
        cloud(right, opposite, false, shown)
        directions.forEach((d, i) => {
          if (h.ends[i] !== "H") return
          end(left, d, "H", shown)
          end(right, d.clone().applyQuaternion(opposite), "H", shown)
        })
      }
      if (join > 0.9) links.push([left, right])
      if (done > 0.02)
        for (const d of count === 3 ? [Z] : [UP, Z])
          for (const k of [-1, 1])
            out.shapes.push({
              kind: "pi",
              p: place(d.clone().multiplyScalar(k * 0.6)),
              d: vec(1).applyQuaternion(view),
              size: [0.4, h.core / 2 + 0.42, 0.4],
              color: k > 0 ? palette.plus : palette.minus,
              alpha: 0.5 * done,
            })
    } else {
      cloud(vec(), still, true, 1)
      nuclei.push([vec(), h.atom, 1])
      if (shown > 0) directions.forEach((d, i) => h.ends[i] && end(vec(), d, h.ends[i], shown))
    }
    for (const [p, kind, scale] of nuclei) {
      const at = place(p)
      atom(at, kind, elements[kind][1] * (0.35 + 0.65 * done) * scale * (done > 0.5 ? 1 : 0.9))
      if (join > 0.6 || (p.lengthSq() < 1e-6 && gather > 0.9)) out.symbols.push({ p: at, text: kind, r: 0.4 })
    }
    if (done > 0.05) for (const [a, b] of links) rod(place(a), place(b), 0.095 * done)
    if (done > 0.9 && state.angles) {
      const outer = directions.filter((_, i) => h.ends[i] && h.ends[i] !== "*"),
        base = h.core && state.hybrid !== "C6H6" ? vec(-h.core / 2) : vec()
      if (!h.core) out.arcs.push(arc(outer[0], outer[1], base, h.length, h.angle))
      else if (state.hybrid === "C6H6") {
        const [a, b, c] = [0, 1, 2].map((i) => nuclei.filter((n) => n[1] === "C")[i][0])
        out.arcs.push({ points: [a, b, c].map((p) => place(p)), text: h.angle })
      } else out.arcs.push(arc(outer[0], vec(1), base, h.length, h.angle))
    }
    const benzene = state.hybrid === "C6H6"
    const full = h.core ? (benzene ? 5.2 : 3.3) : 2.45,
      final = benzene ? 3.5 : h.core ? 3.1 : 2.6
    return {
      atoms: nuclei.map((n) => n[1]),
      points: [],
      bonds: [],
      radius: t < 1.02 && state.stage < 1 ? 6 : lerp(full, final, done),
      locked: true,
    }
  }
  const arc = (a, b, base, length, text) => ({
    points: [
      a.clone().multiplyScalar(length).add(base),
      base.clone(),
      b.clone().multiplyScalar(length).add(base),
    ].map((p) => place(p)),
    text,
  })

  function geometry(dt) {
    const [bonded, pairs] = state.geometry.split(",").map(Number),
      list = geometries[state.geometry].examples,
      example = list[state.example] || list[0],
      key = state.geometry + state.example
    const target = domains(bonded, pairs, example.angle),
      goal = [...target[0].map((d) => [d, 0]), ...target[1].map((d) => [d, 1])]
    if (!shape) shape = { key, length: example.length, now: goal.map(([d, k]) => [d.clone(), k]) }
    if (shape.key !== key) {
      // Her yeni yön, önceki en yakın çiftten başlayarak yerine kayar.
      const free = [...shape.now]
      shape.now = goal.map(([d, kind]) => {
        let best = -1,
          score = -9
        free.forEach(([q, k], i) => {
          const s = q.dot(d) + (k === kind ? 0.6 : 0)
          if (s > score) [score, best] = [s, i]
        })
        return [best < 0 ? vec(d.y, d.z, d.x) : free.splice(best, 1)[0][0].clone(), kind]
      })
      shape.key = key
    }
    let settled = Math.abs(shape.length - example.length) < 0.002
    goal.forEach(([d], i) => {
      const now = shape.now[i][0]
      if (state.still) now.copy(d)
      now.lerp(d, 1 - Math.exp(-dt * 3.2))
      if (now.length() < 0.05) now.set(d.y, d.z, d.x)
      now.normalize()
      if (now.angleTo(d) > 0.004) settled = false
    })
    shape.length = state.still ? example.length : lerp(shape.length, example.length, Math.min(1, dt * 4))
    const m = { atoms: [example.center], bonds: [], rings: [], charge: {} },
      points = [vec()],
      // Üçgen çift piramitte eksen bağları ekvator bağlarından uzundur.
      reach = (d) =>
        shape.length *
        (example.formula === "PCl₅" ? lerp(0.985, 1.044, smooth(clamp(Math.abs(d.dot(axis)), 0, 1))) : 1),
      axis =
        shape.now.map(([d]) => d).find((d) => shape.now.filter(([q]) => Math.abs(q.dot(d)) < 0.1).length === 3) ||
        vec()
    for (const [d, kind] of shape.now)
      if (!kind) {
        m.atoms.push(example.end)
        m.bonds.push([0, m.atoms.length - 1, example.order])
        points.push(place(d.clone().multiplyScalar(reach(d))))
      }
    m.near = neighbors(m.atoms.length, m.bonds)
    m.atoms.forEach((kind, i) => {
      const r = size(state.style, kind) * (i ? 1 : 1.15)
      atom(points[i], kind, r)
      out.symbols.push({ p: points[i], text: kind, r })
    })
    for (const [a, b, order] of m.bonds) bond(m, points, a, b, order)
    for (const [d, kind] of shape.now) {
      if (!kind) continue
      const axis = place(d)
      lone(vec(), axis, 1.75, 0.42)
      const side = (Math.abs(axis.y) < 0.9 ? UP.clone() : vec(1)).cross(axis).normalize()
      for (const k of [-1, 1])
        atom(
          axis
            .clone()
            .multiplyScalar(1.12)
            .addScaledVector(side, k * 0.17),
          "H",
          0.075,
          palette.electron,
        )
    }
    if (state.polyhedron) {
      const corners = shape.now.map(([d]) => place(d.clone().multiplyScalar(reach(d))))
      const limit = corners.length < 5 ? Infinity : shape.length * (corners.length === 5 ? 1.76 : 1.6)
      if (corners.length > 2)
        corners.forEach((a, i) =>
          corners.slice(i + 1).forEach((b) => a.distanceTo(b) < limit && rod(a, b, 0.018, palette.electron)),
        )
    }
    for (const i of state.selected)
      if (points[i]) halo(points[i], size(state.style, m.atoms[i]) * 1.2 + 0.05, palette.selected)
    const seen = new Set()
    for (let a = 1; a < points.length; a++)
      for (let b = a + 1; b < points.length; b++) {
        const angle = (points[a].angleTo(points[b]) * 180) / Math.PI,
          group = Math.round(angle / 6)
        if ((angle > 172 && points.length > 3) || seen.has(group) || seen.size > 1) continue
        seen.add(group)
        const exact = example.angle === 109.5 && Math.abs(angle - 109.5) < 1 ? 109.5 : angle
        out.arcs.push({
          points: [points[a], points[0], points[b]],
          text: number(exact, Math.abs(exact - Math.round(exact)) < 0.12 ? 0 : 1) + "°",
          wide: true,
        })
      }
    if (state.dipole) {
      const sum = dipole(example, shape.now)
      if (sum) out.arrow = place(sum).multiplyScalar(shape.length + 0.9)
      else out.balanced = true
    }
    return { ...m, points, radius: shape.length + 1.35, locked: true, settled }
  }

  function reaction(dt, clock) {
    const r = state.reactions[state.reaction]
    if (state.playing) {
      state.progress += dt / 9
      if (state.progress > 1.18) state.progress = 0
    }
    const t = clamp(state.progress, 0, 1),
      part = t < 0.28 ? 0 : t < 0.72 ? 1 : 2,
      local = [t / 0.28, (t - 0.28) / 0.44, (t - 0.72) / 0.28][part],
      ease = smooth(local),
      change = part === 1 ? local : part / 2
    const frame = part === 1 && r.path && spline([r.frames[1], ...r.path, r.frames[2]], ease)
    const from = frame || r.frames[part],
      to = frame || r.frames[part + 1]
    const shake = state.vibrate ? 0.03 * (part === 1 ? 1.8 : 1) : 0
    const points = r.atoms.map((_, i) => {
      const k = i * 2.4,
        c = (j, f, n) => lerp(from[3 * i + j], to[3 * i + j], ease) + shake * Math.sin(clock * f + k * n)
      return place(vec(c(0, 11, 1), c(1, 9.4, 2), c(2, 10, 3)))
    })
    // SN2 tek basamaklıdır: yeni bağ kurulurken eski bağ kopar.
    const together = r.id === "sn2",
      breaking = together ? 0.85 : 0.42,
      forming = together ? 0.05 : 0.5
    const near = [neighbors(r.atoms.length, r.before), neighbors(r.atoms.length, r.after)]
    const late = change >= 0.5
    const m = {
      atoms: r.atoms,
      bonds: late ? r.after : r.before,
      near: near[+late],
      rings: [],
      charge: late ? r.chargeAfter : r.chargeBefore,
    }
    r.atoms.forEach((kind, i) => {
      const s = size(state.style, kind)
      atom(points[i], kind, s)
      out.symbols.push({ p: points[i], text: kind, r: s })
    })
    const key = ([a, b]) => (a < b ? a + "-" + b : b + "-" + a)
    const before = new Map(r.before.map((b) => [key(b), b])),
      after = new Map(r.after.map((b) => [key(b), b])),
      active = new Set()
    for (const id of new Set([...before.keys(), ...after.keys()])) {
      const a = before.get(id),
        b = after.get(id),
        link = a || b
      if (a && b) {
        if (a[2] !== b[2]) active.add(a[0]).add(a[1])
        bond(m, points, a[0], a[1], late ? b[2] : a[2])
      } else {
        active.add(link[0]).add(link[1])
        bond(
          m,
          points,
          ...link,
          a ? 1 - smooth((change - 0.05) / breaking) : smooth((change - forming) / breaking),
        )
      }
    }
    const aromatic = [r.before, r.after].map((l) => [
      ...new Set(l.filter((b) => b[2] === 4).flatMap((b) => b.slice(0, 2))),
    ])
    const ring = late ? aromatic[1] : aromatic[0]
    if (ring.length === 6 && state.style !== "fill") {
      const center = ring.reduce((sum, i) => sum.add(points[i]), vec()).multiplyScalar(1 / 6)
      const d = points[ring[0]].clone().sub(center).cross(points[ring[2]].clone().sub(center)).normalize()
      const grow = aromatic[0].length ? 1 : smooth((change - 0.6) / 0.3)
      out.shapes.push({
        kind: "ring",
        p: center,
        d,
        size: Array(3).fill(0.86 * grow + 0.001),
        color: palette.ring,
      })
    }
    if (part === 1) {
      const glow = Math.sin(Math.PI * change)
      for (const i of active)
        halo(points[i], size(state.style, r.atoms[i]) * 1.25 + 0.12 * glow, palette.halo, 0.34 * glow)
    }
    for (const i in m.charge) out.charges.push({ p: points[i], text: m.charge[i] < 0 ? "−" : "+" })
    out.caption =
      part === 0
        ? pieces(r) > 1
          ? "1. Moleküller birbirine yaklaşır"
          : "1. Molekül enerji kazanır"
        : together && part === 1
          ? "2. Yeni bağ kurulurken eski bağ kopar"
          : change < 0.5
            ? "2. Eski bağlar kopar"
            : part === 1
              ? "3. Yeni bağlar kurulur"
              : (together ? "3" : "4") + ". Ürünler oluştu"
    const radius = Math.max(
      ...r.frames.map((f) => Math.max(...r.atoms.map((_, i) => Math.hypot(f[3 * i], f[3 * i + 1], f[3 * i + 2])))),
    )
    return { ...m, points, radius: radius * 0.86 + 0.8, locked: true }
  }

  function measure(m) {
    const { points } = m,
      chosen = state.selected.filter((i) => points[i])
    if (chosen.length === 2) {
      const [a, b] = chosen.map((i) => points[i])
      out.ruler = { a, b, text: number(a.distanceTo(b) * 100, 0) + " pm" }
    }
    const between = (a, b, c) =>
      (points[a].clone().sub(points[b]).angleTo(points[c].clone().sub(points[b])) * 180) / Math.PI
    if (chosen.length === 3)
      out.arcs.push({ points: chosen.map((i) => points[i]), text: number(between(...chosen)) + "°" })
    if (!state.angles || m.locked || chosen.length > 2) return
    const used = {}
    m.near.forEach((near, i) => {
      const k = m.owner[i]
      if (near.length < 2 || m.atoms[i] === "H" || (used[k] || 0) >= (m.group ? 2 : 5)) return
      used[k] = (used[k] || 0) + 1
      const [a, b] = near.map(([j]) => j).sort((p, q) => (m.atoms[p] === "H") - (m.atoms[q] === "H"))
      out.arcs.push({ points: [points[a], points[i], points[b]], text: number(between(a, i, b), 0) + "°" })
    })
  }

  return {
    view,
    build(model, dt, clock) {
      out = { atoms: [], rods: [], halos: [], shapes: [], labels: [], symbols: [], arcs: [], charges: [] }
      out.model =
        state.section === "hibrit"
          ? hybrid(dt)
          : state.section === "vsepr"
            ? geometry(dt)
            : state.section === "tepkime"
              ? reaction(dt, clock)
              : molecule(model, clock)
      if (state.section !== "hibrit") measure(out.model)
      if (state.labels && !out.symbols.length)
        out.model.points.forEach((p, i) =>
          out.symbols.push({ p, text: out.model.atoms[i], r: size(state.style, out.model.atoms[i]) }),
        )
      return out
    },
    radiusOf: (kind) => size(state.style, kind),
  }
}

// Son aşamada bağ yönleri ölçülen açıya gelir. Ortaklanmamış çiftlerin yönü değişmez.
export function bend(h, amount) {
  const list = h.directions.map((d) => vec(...d).normalize()),
    bonded = list.filter((_, i) => h.ends[i])
  if (!h.ends.includes("") || !amount) return list
  const axis = bonded.reduce((sum, d) => sum.add(d), vec()).normalize(),
    half = ((parseFloat(h.angle.replace(",", ".")) / 2) * Math.PI) / 180,
    tilt = bonded.length === 2 ? half : Math.asin((2 / Math.sqrt(3)) * Math.sin(half))
  return list.map((d, i) => {
    if (!h.ends[i]) return d
    const side = d.clone().projectOnPlane(axis).normalize()
    return d.lerp(side.multiplyScalar(Math.sin(tilt)).addScaledVector(axis, Math.cos(tilt)), amount).normalize()
  })
}

// Tepkimeye giren molekül sayısı
function pieces(r) {
  const group = r.atoms.map((_, i) => i)
  for (const [a, b] of r.before) {
    const [from, to] = [group[a], group[b]]
    group.forEach((g, i) => g === from && (group[i] = to))
  }
  return new Set(group).size
}
// Bağ dipollerinin ve ortaklanmamış çiftlerin toplam yönü. Birbirini yok ediyorsa null döner.
export function dipole(example, list) {
  const pull = example.formula === "O₃" ? 0.6 : elements[example.end][4] - elements[example.center][4]
  const sum = list.reduce((v, [d, pair]) => v.addScaledVector(d, pair ? 0.3 : pull), vec())
  return sum.length() > 0.2 ? sum.normalize() : null
}
