import { bottles, capacity, clear, type Key, type Mixture } from "./chemistry"

type Context = CanvasRenderingContext2D
type Paint = string | CanvasGradient
function tools(c: Context) {
  function path(d: string | Path2D, fill?: Paint, stroke?: Paint, width = 1) {
    const p = typeof d === "string" ? new Path2D(d) : d
    if (fill) {
      c.fillStyle = fill
      c.fill(p)
    }
    if (stroke) {
      c.lineWidth = width
      c.strokeStyle = stroke
      c.stroke(p)
    }
    return p
  }
  function oval(x: number, y: number, w: number, h: number, fill?: Paint, stroke?: Paint, width?: number) {
    const p = new Path2D()
    p.ellipse(x, y, w, h, 0, 0, 2 * Math.PI)
    return path(p, fill, stroke, width)
  }
  function gradient(x: number, end: number, ...colors: string[]) {
    const g = c.createLinearGradient(x, 0, end, 0)
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
    return g
  }
  function box(x: number, y: number, w: number, h: number, r: number, fill: Paint, stroke?: Paint) {
    const p = new Path2D()
    p.roundRect(x, y, w, h, r)
    path(p, fill, stroke)
  }
  function shadow(x: number, y: number, w: number, h: number) {
    c.save()
    c.translate(x, y)
    c.scale(w, h)
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
    g.addColorStop(0, "#27364255")
    g.addColorStop(0.6, "#35424928")
    g.addColorStop(1, "#35424900")
    oval(0, 0, 1, 1, g)
    c.restore()
  }
  return { path, oval, gradient, box, shadow }
}
const ink = "#445d6c"
const shine = "#ffffffcf"
export function bottle(canvas: HTMLCanvasElement, id: Key) {
  const c = canvas.getContext("2d")!
  const { cap, color, formula } = bottles[id]
  const { path, oval, gradient, box, shadow } = tools(c)
  const amber = id === "AgNO3"
  c.setTransform(canvas.width / 100, 0, 0, canvas.height / 124, 0, 0)
  c.clearRect(0, 0, 100, 124)
  shadow(54, 115, 46, 7)
  const glass = gradient(16, 84, "#71828e", "#eff6fa", "#b9ccd8", "#fff", "#ebf2f3", "#a9bdc9", "#5c7682")
  const outline = path(
    "M32 21H68V29C68 38 83 36 83 53V106Q83 116 76 117Q50 121 24 117Q17 116 17 106V53C17 36 32 38 32 29Z",
    glass,
    ink,
    1.3,
  )
  c.save()
  c.clip(outline)
  if (amber) box(15, 12, 70, 109, 10, gradient(16, 84, "#341609", "#8a370a", "#c86b19", "#813408", "#351006"))
  const base = amber ? "#793009" : color
  path(
    "M20 54 Q48 58 80 54V108Q80 118 50 116Q20 117 20 108Z",
    gradient(20, 80, "#14263785", base, base, base, "#081825a3"),
  )
  oval(50, 54, 30, 3, base, shine, 0.8)
  oval(50, 54, 29, 2, "#ffffff42")
  path("M22 58V48Q22 42 36 36L31 46V108L22 112Z", "#ffffff88")
  path("M74 45V106M37 34L28 44M34 112Q51 115 68 112", undefined, shine, 1.8)
  path("M16 107Q50 115 85 107V119H16Z", "#25393e2a")
  box(19, 64, 62, 36, 2, gradient(19, 81, "#c5c7bf", "#fffef9", "#fffef9", "#f6f7f3", "#bbbdb6"), "#242e3333")
  box(19, 64, 62, 4, 1, cap)
  c.fillStyle = "#1c262d"
  c.textAlign = "center"
  c.font = "bold 16px Arial"
  c.fillText(formula, 50, 89, 58)
  c.restore()
  box(29, 8, 42, 20, 3, cap, "#162530")
  box(29, 8, 42, 20, 3, gradient(29, 71, "#10172766", "#ffffff48", "#ffffff00", "#0004"))
  for (let i = 31; i < 71; i += 2.4) path("M" + i + " 9v15", undefined, "#0004", 1)
  oval(50, 8, 20.5, 2.8, cap, "#283343aa")
  oval(49, 7.5, 18, 1.5, "#ffffff55")
  path("M29 25H71", undefined, "#19223288", 1.6)
}

function glassWall(c: Context, x: number, y: number, w: number, h: number) {
  const { gradient, box } = tools(c)
  const light = gradient(
    x,
    x + w,
    "#38566a5a",
    "#fff9",
    "#ffffff17",
    "#cce6ea04",
    "#81bed009",
    "#f9fcff0a",
    "#6f8c9928",
    "#3a516057",
  )
  box(x, y, w, h, 0, light)
  box(x + w * 0.055, y, w * 0.033, h * 0.97, 2, shine)
  box(x + w * 0.106, y, w * 0.011, h * 0.89, 1, "#ffffffae")
  box(x + w * 0.86, y, w * 0.062, h * 0.93, 2, "#ffffff73")
  box(x + w * 0.939, y, w * 0.012, h * 0.96, 1, "#fffd")
}
function grain(i: number) {
  const n = Math.sin(i * 371.65 + 6) * 8584.42
  return n - Math.floor(n)
}
function rack(c: Context, samples: Mixture[], active: number) {
  const { path, oval, box, gradient, shadow } = tools(c)
  shadow(488, 384, 111, 21)
  function plank(y: number, height: number) {
    const g = gradient(390, 582, "#a16a3c", "#e1ad75", "#ce9459", "#e8b780", "#bc804e")
    path(`M390 ${y}l10 -10h173l9 10Z`, "#efd0a1", "#986735")
    box(390, y, 192, height, 2, g, "#8f603c")
    for (let i = 0; i < 38; i++) {
      const x = 391 + grain(i) * 102
      path(
        `M${x} ${y + grain(i + 73) * height}q25 -2 ${grain(i + 28) * 82} 0`,
        undefined,
        i % 2 ? "#51290e39" : "#fff4",
        0.75,
      )
    }
    for (const x of [400, 572]) oval(x, y + height * 0.5, 2.7, 2.7, "#855d3e", "#fcdb9c")
  }
  for (const x of [398, 560]) box(x, 265, 14, 109, 2, gradient(x, x + 14, "#9e6539", "#deb27e", "#825a32"))
  plank(370, 17)
  samples.forEach((m, i) => {
    const x = 435 + i * 51
    const outline = `M${x - 15} 198v151a15 16 0 0 0 30 0V198Z`
    c.save()
    c.clip(path(outline, "#eaf3f57a", ink, 2))
    if (m.total) {
      const top = 331 - (m.total / capacity) * 99
      box(x - 15, top, 30, 148, 0, clear)
      c.globalAlpha = Math.sqrt(m.strength)
      box(x - 15, top, 30, 148, 0, m.color)
      c.globalAlpha = 1
      oval(x, top, 15, 2.7, "#fff7", ink, 0.6)
      if (m.reaction?.solid) box(x - 15, 359 - m.product, 30, 45, 3, m.reaction.solid, "#7592a1")
    }
    glassWall(c, x - 15, 200, 30, 161)
    c.restore()
    oval(x, 198, 18, 4, "#d9e6eb", ink, 1.4)
    oval(x, 197, 15, 2.6, "#ebf4f7", shine, 1)
    path(`M${x - 11} 215v29`, undefined, "white", 2.6)
  })
  plank(274, 29)
  for (let i = 0; i < 3; i++) {
    const x = 435 + i * 51
    box(x - 13, 276, 26, 25, 4, i === active ? "#48d77a" : "#fff9eb", "#805931")
    c.font = "bold 17px Arial"
    c.textAlign = "center"
    c.fillStyle = "#18231e"
    c.fillText("ABC"[i], x, 295)
  }
}
export function drawBench(
  c: Context,
  m: Mixture,
  samples: Mixture[],
  active: number,
  seconds: number,
  previous?: Mixture,
  added?: Key,
  still = false,
) {
  const { path, oval, box, gradient, shadow } = tools(c)
  c.clearRect(0, 0, 600, 440)
  shadow(245, 389, 232, 35)
  shadow(193, 390, 150, 20)
  const ml = m.total
  const level = 364 - ml * 1.05
  const wall =
    "M38 75Q55 86 55 105L59 358C59 378 65 385 83 389C152 404 253 404 322 389Q346 385 346 358L350 100Q350 86 358 77"
  path(wall, gradient(55, 349, "#7599ab44", "#eef8ff60", "#ffffff77", "#ecf6f942", "#a6c5d239"), ink, 2.6)
  oval(202, 364, 140, 27, "#c1dbe148", "#6d8d9d8c", 2)
  oval(202, 362, 135, 23, "#fff6", "#effaff", 3)
  if (ml > 0) {
    const ry = 18 + ml * 0.018
    c.save()
    const inside = path(`M62 ${level}v${364 - level}C62 398 340 398 340 364V${level}Z`, clear)
    c.clip(inside)
    const strength = Math.pow(m.strength, 0.56)
    c.globalAlpha = strength
    box(58, level, 290, 300, 0, m.color)
    c.globalAlpha = 1
    box(58, level, 290, 300, 0, gradient(62, 340, "#00497557", "#ffffff38", "#bfefff13", "#05629912", "#20476b52"))
    const solid = m.reaction?.solid
    if (solid) {
      const settle = Math.min(1, seconds / 3)
      const depth = Math.sqrt(m.product) * 10
      for (let i = 0; i < Math.min(850, Math.sqrt(m.product) * 275); i++) {
        const x = 68 + grain(i + 130) * 266
        const bottom = 363 + Math.sqrt(1 - ((x - 201) / 139) ** 2) * 24
        const y = bottom - 4 - grain(i + 30) * (depth + (1 - settle) * (bottom - level - depth - 8))
        c.globalAlpha = 0.36 + grain(i + 1) * 0.63
        oval(x, y, grain(i) * 6 + 2, grain(i + 45) * 4 + 2, solid, i % 4 === 0 ? "#304c6444" : "#ffffff63", 0.8)
      }
      c.globalAlpha = 1
    }
    if (m.reaction?.product === "CO₂" && (still || (seconds < 4 && m.product > (previous?.product ?? 0)))) {
      for (let i = 0; i < Math.sqrt(still ? m.product : m.product - (previous?.product ?? 0)) * 32; i++) {
        const t = (grain(i) + seconds * (0.45 + grain(i + 1) * 0.42)) % 1
        const x = 75 + grain(i + 21) * 249 + 4 * Math.sin(t * 15 + i),
          y = 371 - (367 - level) * t
        const r = (1 + t) * (0.6 + grain(i + 9) * 2.7)
        c.globalAlpha = still ? 1 : Math.min(1, 4 - seconds)
        oval(x, y, r, r, "#effdffae", "#49839e")
        oval(x - r * 0.3, y - r * 0.38, r * 0.32, r * 0.25, "white")
      }
      c.globalAlpha = 1
    }
    c.restore()
    oval(201, level, 139, ry, clear, ink, 1.3)
    c.globalAlpha = strength
    oval(201, level, 139, ry, m.color)
    c.globalAlpha = 1
    oval(201, level, 137, ry - 1, "#ffffff45", shine, 1.7)
    if (added) {
      box(194, 0, 13, level, 6, bottles[added].color, "#748d9f")
      box(196, 0, 3, level, 1, shine)
      oval(200, level, 22 + seconds * 60, 4 + seconds * 12, "#fff5", shine, 1.8)
    }
  }
  c.save()
  c.clip(new Path2D(wall))
  glassWall(c, 55, 89, 295, 292)
  path("M67 112L72 359Q72 381 102 382L88 370L83 111Z", "#ffffff4a")
  path("M110 133L111 345M300 155L298 362", undefined, "#ffffff81", 2)
  path("M77 379C115 399 289 397 329 377", undefined, "#354d5b8f", 1.6)
  path("M93 386C132 397 232 399 283 391", undefined, shine, 3.3)
  c.restore()
  path("M38 75Q8 54 28 54Q53 60 94 58C185 40 356 53 358 77C358 104 129 107 59 89Z", "#d3e9f15a", ink, 2.3)
  path("M36 62Q60 68 94 62C195 44 352 58 352 77C352 98 136 104 60 85Z", "#ffffff88", "#799dab", 1.5)
  path("M80 89C167 103 314 96 347 82M46 58L66 61", undefined, "white", 3.2)
  c.font = "600 15px Arial"
  c.textAlign = "right"
  for (let i = 1; i <= 25; i++) {
    const y = 377 - 10.37 * i
    c.lineWidth = 3
    c.strokeStyle = "#ffffff99"
    c.fillStyle = ink
    if (i % 5 === 0) {
      c.strokeText(String(i * 10), 277, y + 6)
      c.fillText(String(i * 10), 277, y + 6)
    }
    path(`M${i % 5 === 0 ? 284 : 302} ${y}l${i % 5 === 0 ? 33 : 15} -4`, undefined, ink, 1.8)
  }
  c.textAlign = "center"
  c.font = "bold 19px Arial"
  c.fillStyle = ink
  c.fillText("250 mL", 151, 189)
  path("M116 197q40 5 73 3", undefined, ink, 1.3)
  rack(c, samples, active)
}
