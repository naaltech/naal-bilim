import { clamp, conic, escape, rad, sectionIndex } from "./model.js"
import { ink, pale, gray, teal, red, blue, fmt, tau } from "./pen.js"
export const circle = {
  start(s) {
    if (s.angle >= 360) s.angle = 0
  },
  change(s) {
    s.playing = false
  },
  tick(s, dt) {
    s.angle = Math.min(s.angle + dt * 45, 360)
    if (s.angle === 360) s.playing = false
  },
  pointer(s, x, y) {
    s.playing = false
    s.angle =
      x >= 320
        ? clamp(Math.round(x - 330), 0, 360)
        : Math.round((Math.atan2(224 - y, x - 155) / rad + 360) % 360)
  },
  draw(s, { ctx, path, dot, label, arrow }) {
    const a = rad * s.angle,
      c = Math.cos(a),
      b = Math.sin(a)
    const x = 155 + 120 * c,
      y = 224 - 120 * b
    const v = 330 + s.angle
    const curve = (fn, col) => {
      const pts = Array.from({ length: 361 }, (_, i) => [330 + i, 224 - 120 * fn(rad * i)])
      path(pts, col + "44", 2, null, true)
      path(pts.slice(0, Math.floor(s.angle) + 1).concat([[v, 224 - 120 * fn(a)]]), col, 4)
      dot(v, 224 - 120 * fn(a), 7, col)
    }
    for (const i of [-1, 1])
      path(
        [
          [155, 224 + i * 120],
          [690, 224 + i * 120],
        ],
        pale,
        1.4,
        null,
        true,
      )
    for (let i = 0; i <= 360; i += 90) {
      path(
        [
          [330 + i, 90],
          [330 + i, 357],
        ],
        pale,
        1.6,
      )
      label(i + "°", 330 + i, 382, gray, 18)
    }
    dot(155, 224, 120, "#ecf7f860", ink, 2.5)
    arrow([12, 224], [302, 224], gray, 1.8)
    arrow([155, 368], [155, 80], gray, 1.8)
    arrow([320, 224], [710, 224], gray, 1.8)
    path(
      [
        [330, 88],
        [330, 358],
      ],
      gray,
      1.6,
    )
    path(
      [
        [v, 94],
        [v, 354],
      ],
      ink,
      1.4,
      null,
      true,
    )
    path(
      [
        [155, 224],
        [x, y],
      ],
      ink,
      3,
    )
    ctx.beginPath()
    ctx.arc(155, 224, 34, -a, 0)
    ctx.strokeStyle = gray
    ctx.lineWidth = 3
    ctx.stroke()
    if (s.choice !== 2) {
      path(
        [
          [x, y],
          [v, y],
        ],
        red,
        1.3,
        null,
        true,
      )
      path(
        [
          [x, 224],
          [x, y],
        ],
        red,
        4,
      )
      curve(Math.sin, red)
      label("sin θ", 418, 55, red, 24)
    }
    if (s.choice !== 1) {
      path(
        [
          [155, 224],
          [x, 224],
        ],
        teal,
        5,
      )
      curve(Math.cos, teal)
      label("cos θ", 600, 55, teal, 24)
    }
    label("θ = " + Math.round(s.angle) + "°", 155, 55, ink, 24)
    dot(x, y, 8, ink)
    return {
      note: "Yatay koordinat kosinüsü, düşey koordinat sinüsü verir. Grafikteki kesikli dikey çizgi seçtiğin açıyı gösterir.",
      stats: [
        [Math.round(s.angle) + "°", "açı"],
        [fmt(b, 3), "sin θ"],
        [fmt(c, 3), "cos θ"],
      ],
    }
  },
}

const tilts = [0, 26, 45, 72]
const names = ["Çember", "Elips", "Parabol", "Hiperbol"]
export const sections = {
  init(s) {
    this.change(s)
  },
  change(s) {
    s.choice = sectionIndex(s.tilt)
  },
  select(s, i) {
    s.tilt = tilts[i]
  },
  pointer(s, x, _y, d, type) {
    if (type === "down") d.view = s.view
    s.view = clamp(Math.round(d.view + (x - d.start[0]) / 3), -70, 70)
  },
  draw(s, { path, label, dot }) {
    const a = s.tilt * rad,
      v = s.view * rad
    const project = ([x, y, z]) => [
      232 + 148 * (x * Math.cos(v) - y * Math.sin(v)),
      224 - 148 * (0.94 * z - 0.34 * (x * Math.sin(v) + y * Math.cos(v))),
    ]
    const surface = (z, t) => project([z * Math.cos(t), z * Math.sin(t), z])
    const plane = (u, w) =>
      project([u * Math.cos(a) - 0.38 * Math.sin(a), w, u * Math.sin(a) + 0.38 * Math.cos(a)])
    for (const sign of [-1, 1]) {
      for (let i = 1; i <= 9; i++) {
        const pts = Array.from({ length: 97 }, (_, j) => surface((sign * i) / 9, (tau * j) / 96))
        path(pts, blue + "88", 1.4, i === 9 ? "#427ead10" : null)
      }
      for (let i = 0; i < 36; i++) path([project([0, 0, 0]), surface(sign, (i * tau) / 36)], blue + "77", 1.2)
    }
    path(
      [plane(-1.13, -1), plane(1.13, -1), plane(1.13, 1), plane(-1.13, 1), plane(-1.13, -1)],
      teal,
      2,
      "#41c1a142",
    )
    dot(...project([0, 0, 0]), 4, ink)
    // Sağdaki görünüm düzlemin kendi koordinatlarında, eşit ölçekle çizilir.
    path(
      [
        [467, 78],
        [467, 370],
      ],
      pale,
      1.5,
    )
    label(names[s.choice], 598, 64, ink, 25)
    let segment = []
    const flush = () => {
      if (segment.length > 1) {
        path(segment, "white", 7)
        path(segment, red, 4)
      }
      segment = []
    }
    for (let j = 0; j <= 1200; j++) {
      const p = conic(s.tilt, (j * tau) / 1200)
      if (Math.abs(p[2]) > 1) {
        flush()
        continue
      }
      segment.push(project(p))
    }
    flush()
    // Tam kesiti eksenlerine göre ortala. Uçları koninin dışına taşan
    // elipsler de sağdaki görünümde kapalı kalır.
    const ratio = Math.sqrt(Math.abs(Math.cos(2 * a)))
    const plot = (point) =>
      path(
        Array.from({ length: 201 }, (_, i) => point((i - 100) / 100)),
        red,
        4,
      )
    if (s.choice < 2)
      plot((t) => [598 + 99 * ratio * Math.sin(Math.PI * t), 240 + 99 * Math.cos(Math.PI * t)])
    else if (s.choice === 2) plot((t) => [598 + 102 * t, 330 - 182 * t * t])
    else
      for (const sign of [-1, 1])
        plot((t) => [598 + 48 * ratio * Math.sinh(1.58 * t), 240 + sign * 48 * Math.cosh(1.58 * t)])
    return {
      note: [
        "Yatay düzlem koniyi bir çember boyunca keser.",
        "Düzlem bir kanadı keser. Eğimi artırdıkça elips uzar.",
        "Düzlem koninin bir ana doğrusuna paraleldir.",
        "Düzlem iki kanadı da keser. Hiperbolün iki kolu vardır.",
      ][s.choice],
      reading: "Sağdaki çizim kesiti kendi düzleminde gösterir. Soldaki koni sınırlı uzunluktadır.",
      stats: [
        [s.tilt + "°", "eğim"],
        [names[s.choice], "kesit"],
      ],
    }
  },
}

const views = [
  [-0.6, 0, 1],
  [-0.745, 0.113, 160],
  [-0.743643887, 0.131825904, 24000],
]
const colors = [
  [249, 252, 252],
  [198, 232, 237],
  [67, 161, 164],
  [17, 96, 119],
  [20, 48, 81],
  [185, 84, 41],
  [247, 190, 108],
  [248, 237, 191],
]
function paint(s, ctx) {
  const width = Math.min(s.panning ? 360 : 1080, Math.round(ctx.getTransform().a * 720))
  const height = Math.round((width * 448) / 720)
  const limit = 100 + Math.ceil(Math.log2(s.zoom)) * 24
  const key = [s.x, s.y, s.zoom, width].join("/")
  if (s.key !== key) {
    const bitmap = s.bitmap ?? document.createElement("canvas")
    bitmap.width = width
    bitmap.height = height
    const off = bitmap.getContext("2d"),
      image = off.createImageData(width, height)
    const size = 3.8 / width / s.zoom
    for (let j = 0, k = 0; j < height; j++) {
      const y = s.y + (height / 2 - j) * size
      for (let i = 0; i < width; i++) {
        const x = s.x + (i - width / 2) * size
        const a = escape(x, y, limit)
        let color = a < 0 ? 0 : (Math.log2(1 + Math.max(0, a)) * 1.48) % colors.length
        const index = Math.floor(color),
          f = color - index
        for (let c = 0; c < 3; c++)
          image.data[k++] =
            a < 0 ? [18, 39, 57][c] : colors[index][c] * (1 - f) + colors[(index + 1) % colors.length][c] * f
        image.data[k++] = 255
      }
    }
    off.putImageData(image, 0, 0)
    s.bitmap = bitmap
    s.key = key
  }
  ctx.drawImage(s.bitmap, 0, 0, 720, 448)
  return limit
}
export const fractal = {
  init(s) {
    this.select(s, 0)
  },
  select(s, i) {
    ;[s.x, s.y, s.zoom] = views[i]
  },
  zoom(s, factor, x = 360, y = 224) {
    const zoom = clamp(s.zoom * factor, 1, 1e9)
    if (zoom === 1) {
      this.init(s)
      s.choice = 0
      return
    }
    const delta = (3.8 / 720) * (1 / s.zoom - 1 / zoom)
    s.x += (x - 360) * delta
    s.y -= (y - 224) * delta
    s.zoom = zoom
    s.choice = -1
  },
  pointer(s, x, y, d, type) {
    if (type === "down") {
      d.x = s.x
      d.y = s.y
      return
    }
    const dx = x - d.start[0],
      dy = y - d.start[1]
    if (Math.hypot(dx, dy) > 5) d.moved = true
    if (d.moved) {
      s.panning = type !== "up"
      s.x = d.x - (dx * 3.8) / 720 / s.zoom
      s.y = d.y + (dy * 3.8) / 720 / s.zoom
      s.choice = -1
    } else if (type === "up") this.zoom(s, 2, x, y)
  },
  key(s, key) {
    if (key === "+" || key === "-") this.zoom(s, key === "+" ? 2 : 0.5)
    else if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(key)) {
      s.x += (((key === "ArrowRight") - (key === "ArrowLeft")) * 0.2) / s.zoom
      s.y += (((key === "ArrowUp") - (key === "ArrowDown")) * 0.2) / s.zoom
      s.choice = -1
    } else return false
    return true
  },
  draw(s, { ctx }) {
    const limit = paint(s, ctx)
    return {
      note: "Koyu bölgenin sınırına yaklaş. Küçük ölçekte beliren sarmalları ve kümenin küçük kopyalarını ara.",
      reading: "z₀ = 0 · zₙ₊₁ = zₙ² + c",
      stats: [
        [fmt(s.zoom) + "×", "yakınlık"],
        [limit, "adım"],
      ],
    }
  },
}
