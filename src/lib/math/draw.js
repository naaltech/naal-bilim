import { Box3, Euler, Quaternion, Vector3 } from "three"
import {
  foldedBottle,
  foldedStrip,
  bottle,
  bottlePath,
  hypercube,
  section,
  solids,
  strip,
  stripPosition,
  tau,
} from "./geometry.js"

const ink = "#253948",
  copper = "#b44325",
  teal = "#096f70"
const light = new Vector3(-0.48, 0.76, 0.44).normalize()

export function view(slug) {
  const angles = {
    "mobius-seridi": [0.46, -0.4, 0.09],
    "klein-sisesi": [0.24, 0.49, 0.17],
    "platonik-cisimler": [0.32, -0.49, 0.07],
    tesseract: [0.37, -0.54, -0.04],
  }
  return new Quaternion().setFromEuler(new Euler(...angles[slug], "ZXY"))
}

// Yol işareti ilerlerken sabit yüzeyi her karede yeniden tarama.
let surfaceLayer
// Sürüklerken ve kendiliğinden dönerken ağ seyrek çizilir; ızgara çizgilerinin
// aralığı aynı kalır, hareket bitince tam ayrıntıya dönülür. Klein şişesinde
// tüpün çevresi korunur (silüet ve ağız yuvarlak kalsın), yalnız boyu seyrekleşir.
export function density(ribbon, folding, moving) {
  const coarse = moving ? 2 : 1
  const around = ribbon ? coarse : 1
  return {
    coarse,
    n: (folding ? 72 : ribbon ? 108 : 120) / coarse,
    m: (folding ? (ribbon ? 12 : 24) : ribbon ? 18 : 32) / around,
    gridI: 4 / coarse,
    gridJ: 4 / around,
  }
}

export function draw(ctx, state) {
  const { slug, rotation, zoom, choice } = state
  const { width, height } = ctx.canvas
  const unit = Math.min(width, height) / 600
  ctx.setTransform(unit, 0, 0, unit, width / 2, height / 2)
  ctx.clearRect(-width / unit / 2, -height / unit / 2, width / unit, height / unit)
  ctx.lineCap = "round"
  ctx.lineJoin = "round"
  const radius = 262 * zoom
  const project = (p) => {
    const v = p.clone().applyQuaternion(rotation).multiplyScalar(radius)
    v.y *= -1
    return v
  }
  function path(points, color, size, fill, close = false) {
    ctx.beginPath()
    ctx.moveTo(points[0].x, points[0].y)
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y)
    if (close) ctx.closePath()
    if (fill) {
      ctx.fillStyle = fill
      ctx.fill()
    }
    if (size) {
      ctx.strokeStyle = color
      ctx.lineWidth = size
      ctx.stroke()
    }
  }
  function dot(p, r, color) {
    ctx.beginPath()
    ctx.arc(p.x, p.y, r, 0, tau)
    ctx.fillStyle = color
    ctx.fill()
    ctx.strokeStyle = "white"
    ctx.lineWidth = 1.3
    ctx.stroke()
  }
  function frame() {
    ctx.save()
    ctx.strokeStyle = "#cdd4d5"
    ctx.lineWidth = 0.8
    ctx.beginPath()
    ctx.arc(0, 0, 275, 0, tau)
    ctx.stroke()
    ctx.beginPath()
    for (let i = 0; i < 180; i++) {
      const a = (tau * i) / 180,
        r = i % 15 ? 279 : 286
      ctx.moveTo(275 * Math.cos(a), 275 * Math.sin(a))
      ctx.lineTo(r * Math.cos(a), r * Math.sin(a))
    }
    ctx.stroke()
    ctx.setLineDash([4, 6])
    ctx.lineWidth = 0.7
    ctx.beginPath()
    ctx.moveTo(-292, 0)
    ctx.lineTo(292, 0)
    ctx.moveTo(0, -292)
    ctx.lineTo(0, 292)
    ctx.stroke()
    ctx.restore()
  }
  if (slug === "platonik-cisimler" || slug === "tesseract") frame()
  if (slug === "platonik-cisimler") {
    const solid = solids[choice]
    const points = solid.vertices.map(project)
    const faces = solid.faces.map((f) => ({ normal: f.normal.clone().applyQuaternion(rotation), ids: f.ids }))
    if (!state.wire) {
      for (const { normal, ids } of faces) {
        if (normal.z < 0) continue
        const poly = ids.map((i) => points[i])
        const shade = (normal.dot(light) + 1) / 2
        const fill = "hsl(36 62% " + (52 + shade * 41) + "%)"
        path(poly, ink, 2.3, fill, true)
        ctx.save()
        ctx.clip()
        // Yüzün iki ayrıtı arasına, cisimle birlikte dönen tarama çizgileri çiz.
        const [a, b] = poly
        const dx = b.x - a.x,
          dy = b.y - a.y
        const length = Math.hypot(dx, dy)
        ctx.translate(a.x, a.y)
        ctx.rotate(Math.atan2(dy, dx) + 0.29)
        ctx.beginPath()
        for (let i = -2 * radius; i < 2 * radius; i += 3 + 2 * shade) {
          ctx.moveTo(-2 * radius, i)
          ctx.lineTo(2 * radius + length, i)
        }
        ctx.strokeStyle = "rgba(101,55,21," + (0.48 - 0.32 * shade) + ")"
        ctx.lineWidth = 0.85
        ctx.stroke()
        ctx.restore()
      }
    }
    const visible = new Set(faces.filter((f) => f.normal.z > 0).flatMap((f) => f.ids))
    ctx.setLineDash([6, 6])
    for (const [i, j] of solid.edges)
      if (state.wire || !visible.has(i) || !visible.has(j)) path([points[i], points[j]], "#52372080", 1.5)
    ctx.setLineDash([])
    for (const { normal, ids } of faces)
      if (normal.z > 0)
        path(
          ids.map((i) => points[i]),
          ink,
          2.3,
          null,
          true,
        )
    points.forEach((p, i) => {
      if (visible.has(i) || state.wire) dot(p, 4.4, ink)
    })
    return
  }
  if (slug === "tesseract") {
    const cube = hypercube(state.dimension, state.angles)
    const cutting = state.cut && state.dimension === 4
    const strength = state.perspective * 0.0038
    const scale = 0.56 / (1 + strength * 1.4 * Math.max(0, state.dimension - 3))
    const points = cube.vertices.map(([x, y, z, w]) =>
      project(new Vector3(x, y, z).multiplyScalar(scale / (1 - strength * w))),
    )
    ctx.save()
    if (cutting) ctx.globalAlpha = 0.15
    for (const ids of cube.squares) {
      const fill = ids.every((i) => i < 8) ? "#cb693313" : "#42899d0b"
      path(
        ids.map((i) => points[i]),
        null,
        0,
        fill,
        true,
      )
    }
    // İki küpü dördüncü eksen boyunca bağlayan ayrıtlar.
    for (const [i, j] of cube.edges.sort(
      ([a, b], [c, d]) => points[a].z + points[b].z - points[c].z - points[d].z,
    )) {
      const bridge = j - i === 8
      const color = bridge ? teal : j < 8 && points.length === 16 ? copper : ink
      const pair = [points[i], points[j]]
      path(pair, "#ffffffbd", 5.1)
      path(pair, color, bridge ? 1.9 : 2.7)
    }
    points.forEach((p, i) =>
      dot(p, points.length > 1 ? 5.2 : 8, i < 8 && points.length === 16 ? copper : ink),
    )
    ctx.restore()
    if (cutting) {
      const slice = section(cube, state.w)
      const projected = slice.vertices.map((p) => project(p.multiplyScalar(scale / (1 - strength * state.w))))
      for (const [a, b] of slice.edges) path([projected[a], projected[b]], copper, 3.5)
      for (const p of projected) dot(p, 5, copper)
      return slice.vertices.length
    }
    return
  }

  const ribbon = slug === "mobius-seridi"
  const tracing = ribbon || choice === 0
  const fold = state.fold / 100
  const folding = tracing && fold < 1
  const { n, m, gridI, gridJ, coarse } = density(ribbon, folding, state.moving)
  const key = [fold, slug, width, height, choice, zoom, state.wire, coarse, ...rotation.toArray()].join("/")
  if (tracing && surfaceLayer?.key === key) {
    ctx.save()
    ctx.resetTransform()
    ctx.drawImage(surfaceLayer.canvas, 0, 0)
    ctx.restore()
  } else {
    frame()
    const patches = []
    const halves = !ribbon && choice !== 0 ? [0, 1] : [0]
    for (const half of halves) {
      const rows = []
      if (choice === 2 && !ribbon && half) continue
      const points = []
      for (let i = 0; i <= n; i++) {
        const row = []
        for (let j = 0; j <= m / halves.length; j++) {
          const u = i / n,
            v = j / m + half / 2
          const p = ribbon
            ? foldedStrip(u, v, !choice, fold)
            : folding
              ? foldedBottle(u, v - 0.25, fold)
              : bottle(u, v)
          if (halves.length > 1) {
            p.z += ((half ? 1 : -1) * state.gap) / 170
            p.multiplyScalar(0.87)
          }
          row.push(p)
          points.push(p)
        }
        rows.push(row)
      }
      if (folding && !ribbon && fold > 0.4) {
        const box = new Box3().setFromPoints(points)
        const center = box.getCenter(new Vector3())
        const scale = Math.min(
          1.02 + Math.min(1, (fold - 0.4) * 5),
          1.9 / Math.max(...box.getSize(new Vector3()).toArray()),
        )
        const end = Math.min(1, (1 - fold) * 8)
        center.multiplyScalar(end)
        for (const p of points) p.sub(center).multiplyScalar(1 + (scale - 1) * end)
      }
      for (const p of points) p.copy(project(p))
      for (let i = 1; i <= n; i++) {
        const row = rows[i]
        const prev = rows[i - 1]
        for (let j = 1; j < row.length; j++) {
          const a = prev[j - 1],
            b = row[j - 1],
            c = row[j],
            d = prev[j]
          const normal = b.clone().sub(a).cross(d.clone().sub(a)).normalize()
          if (normal.z < 0) normal.negate()
          normal.y *= -1
          const value = normal.dot(light)
          const hue = ribbon ? 174 : half ? 27 : 207
          const shade = 49 + 27 * value + 17 * normal.z
          const fill = "hsl(" + hue + " 42% " + Math.round(shade) + "%)"
          patches.push({ a, b, c, d, i, j, fill, z: a.z + b.z + c.z + d.z })
        }
      }
    }
    patches.sort((a, b) => a.z - b.z)
    const line = ribbon ? "#164c48" : "#153957"
    for (const { a, b, c, d, i, j, fill } of patches) {
      if (!state.wire) path([a, b, c, d], fill, 1.25, fill, true)
      path([b, a, d, c, b], line, 0.4)
      if (folding && i === 1) path([a, d], copper, 3)
      if (folding && i === n) path([b, c], copper, 3)
      if (j % gridJ === 1 % gridJ) path([a, b], line, 0.88)
      if (i % gridI === 1 % gridI) path([a, d], line, 0.84)
      if ((ribbon || halves.length === 2) && j === 1) path([a, b], ink, 2)
      if ((ribbon || halves.length === 2) && j === m / halves.length) path([c, d], ink, 2)
    }
    if (folding && !ribbon && fold > 0.84 && !state.wire) {
      ctx.setLineDash([4, 4])
      const last = patches.filter((p) => p.i === 1)
      for (const { a, d } of last) path([a, d], copper, 1.6)
      for (const { i, j, a, b } of patches) if (i <= n * 0.15 && j % gridJ === 1 % gridJ) path([a, b], "#12385888", 1)
      ctx.setLineDash([])
    }
    if (!folding && !ribbon && !choice && !state.wire) {
      // Gövdenin içinde kalan boynun kesikli izdüşümü.
      ctx.setLineDash([3, 4])
      for (let i = 0; i < 8; i++) {
        const curve = Array.from({ length: 25 }, (_, k) => project(bottle(1 - k / 150, i / 8)))
        path(curve, "#1238588c", 0.95)
      }
      ctx.setLineDash([])
    }

    if (tracing && !folding && !state.spin && coarse === 1) {
      const canvas = surfaceLayer?.canvas ?? document.createElement("canvas")
      if (canvas.width !== width) canvas.width = width
      if (canvas.height !== height) canvas.height = height
      canvas.getContext("2d").clearRect(0, 0, width, height)
      canvas.getContext("2d").drawImage(ctx.canvas, 0, 0)
      surfaceLayer = { key, canvas }
    }
  }
  if (tracing && !folding) {
    const at = (turns) => project(ribbon ? strip(turns, 1, !choice) : bottlePath(turns))
    const { turns: t } = stripPosition(state.progress, !choice)
    const trace = []
    for (let i = 0; i < t * n; i++) trace.push(at(i / n))
    const p = at(t)
    trace.push(p)
    path(trace, "#fff9", 5)
    path(trace, copper, 3)
    const a = trace[0]
    const b = choice ? project(strip(0, 0, false)) : at(1)
    const size = Math.max(15, (12 * width) / ctx.canvas.clientWidth / unit)
    dot(a, 5, ink)
    dot(b, 5, ink)
    ctx.save()
    ctx.font = "bold " + size + "px sans-serif"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.lineWidth = size / 4
    ctx.strokeStyle = "white"
    ctx.fillStyle = ink
    function mark(point, name, side) {
      const y = point.y + side * size
      ctx.strokeText(name, point.x, y)
      ctx.fillText(name, point.x, y)
    }
    const side = a.y < b.y ? -1 : 1
    mark(a, "A", side)
    mark(b, "B", -side)
    ctx.restore()
    dot(p, Math.max(7, size * 0.36), copper)
  }
}
