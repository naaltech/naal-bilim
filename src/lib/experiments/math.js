import { ceiling, clamp, conic, escape, hue, rad, sectionIndex, survey } from "./model.js"
import { glPainter } from "./fractal-gl.js"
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

// Hazır noktalar kümenin sınırındadır: artıya basıldıkça yakınlaşılan
// merkezde her ölçekte yeni ayrıntı belirir.
export const views = [
  [-0.6, 0, 1],
  [-0.7446057602693327, 0.11260716167930515, 160],
  [-0.7436438870371587, 0.131825904205312, 24000],
]
// 64 bitlik sayılarla merkez 10¹² kattan sonra piksel piksel kaydırılamaz.
export const deepest = 1e12
const colors = [
  [249, 252, 252],
  [198, 232, 237],
  [67, 161, 164],
  [17, 96, 119],
  [32, 74, 120],
  [185, 84, 41],
  [247, 190, 108],
  [248, 237, 191],
]
let gpu,
  wake = () => {}
// Tuvaldeki 720 × 448 çizim alanının sayfadaki yeri.
function frameOf(canvas, t) {
  const ratio = canvas.width / canvas.clientWidth || 1
  return {
    left: canvas.offsetLeft + t.e / ratio,
    top: canvas.offsetTop + t.f / ratio,
    width: (720 * t.a) / ratio,
    height: (448 * t.a) / ratio,
  }
}
function look(s) {
  // Kaydırırken tarama tekrarlanmaz; bırakınca yeni görünüme göre güncellenir.
  const key = s.panning && s.look?.zoom === s.zoom ? s.lookKey : [s.x, s.y, s.zoom].join("/")
  if (s.lookKey !== key) {
    s.look = { ...survey(s.x, s.y, s.zoom), zoom: s.zoom }
    s.lookKey = key
  }
  return s.look
}
function layer(width) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = Math.round((width * 448) / 720)
  const ctx = canvas.getContext("2d")
  return { canvas, ctx, image: ctx.createImageData(canvas.width, canvas.height), row: 0 }
}
// Ekran kartı yoksa işlemcide çizilir: önce kaba, sonra tam çözünürlük.
// Her karede en çok ~10 ms hesaplanır, sayfa donmaz.
function cpuPaint(s, ctx, view) {
  const full = Math.min(640, Math.round(ctx.getTransform().a * 720))
  const key = [s.x, s.y, s.zoom, view.limit, full].join("/")
  let job = s.job
  if (job?.key !== key) {
    if (job?.done) s.last = { canvas: job.done, x: job.x, y: job.y, zoom: job.zoom }
    job = s.job = { key, x: s.x, y: s.y, zoom: s.zoom, levels: [layer(Math.max(48, Math.round(full / 6))), layer(full)], level: 0 }
  }
  const end = performance.now() + 10
  while (job.level < (s.panning ? 1 : 2) && performance.now() < end) {
    const part = job.levels[job.level],
      { width, height } = part.canvas,
      size = 3.8 / width / s.zoom,
      first = part.row
    while (part.row < height && performance.now() < end) {
      const y = s.y + (height / 2 - part.row) * size
      // Süre 32 pikselde bir denetlenir; satırın ortasında da durulabilir.
      const stop = Math.min(width, (part.column ?? 0) + 32)
      for (let i = part.column ?? 0, k = (part.row * width + i) * 4; i < stop; i++) {
        const a = escape(s.x + (i - width / 2) * size, y, view.limit)
        const color = a < 0 ? 0 : hue(a) % colors.length
        const index = Math.floor(color),
          f = color - index
        for (let c = 0; c < 3; c++)
          part.image.data[k++] =
            a < 0 ? [18, 39, 57][c] : colors[index][c] * (1 - f) + colors[(index + 1) % colors.length][c] * f
        part.image.data[k++] = 255
      }
      part.column = stop
      if (stop === width) {
        part.column = 0
        part.row++
      }
    }
    part.ctx.putImageData(part.image, 0, 0, 0, first, width, part.row - first + 1)
    if (part.row >= height) {
      job.level++
      job.done = part.canvas
    }
  }
  // Eski görünüm yeni konumuna kaydırılıp ölçeklenir, üstüne kaba kare,
  // en üste netleşen satırlar gelir.
  if (s.last && !job.done) {
    const k = s.zoom / s.last.zoom,
      unit = (720 * s.zoom) / 3.8
    const cx = 360 + (s.last.x - s.x) * unit,
      cy = 224 - (s.last.y - s.y) * unit
    ctx.drawImage(s.last.canvas, cx - 360 * k, cy - 224 * k, 720 * k, 448 * k)
  }
  for (const part of job.levels) if (part.row) ctx.drawImage(part.canvas, 0, 0, 720, 448)
  if (job.level < (s.panning ? 1 : 2)) s.request?.(0)
}
function paint(s, ctx) {
  const view = look(s)
  wake = () => s.request?.(0)
  if (gpu === undefined)
    gpu = glPainter(
      ctx.canvas,
      colors,
      () => wake(),
      () => {
        gpu = undefined
        wake()
      },
    )
  if (gpu && !gpu.lost) {
    // Parmak hareketsiz kalınca, basılı tutulsa da netleşme başlar.
    const quick = performance.now() - (s.moved ?? 0) < 120
    const more = gpu.draw(s, view, frameOf(ctx.canvas, ctx.getTransform()), quick)
    if (more) s.request?.(quick ? 130 : 0)
    return view
  }
  if (gpu) {
    gpu.hide()
    gpu = null
  }
  cpuPaint(s, ctx, view)
  return view
}
export const fractal = {
  init(s) {
    this.select(s, 0)
  },
  select(s, i) {
    ;[s.x, s.y, s.zoom] = views[i]
    s.moved = performance.now()
  },
  zoom(s, factor, x = 360, y = 224) {
    const zoom = clamp(s.zoom * factor, 1, deepest)
    s.moved = performance.now()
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
      s.moved = performance.now()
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
      s.moved = performance.now()
      s.choice = -1
    } else return false
    return true
  },
  draw(s, { ctx }) {
    const view = paint(s, ctx)
    const note = view.inside
      ? `Örnek noktaların hiçbiri ${fmt(ceiling)} adımda kaçmadı, büyük olasılıkla kümenin içindesin. Önce uzaklaş (−), sonra koyu bölgenin kenarına dokun.`
      : view.flat
        ? "Bu görünümde kümenin sınırı yok, renk neredeyse hiç değişmiyor. Uzaklaşıp koyu bölgenin kenarını ara."
        : s.zoom >= deepest
          ? "En derin yakınlık bu. Tarayıcının 64 bitlik sayıları merkezi daha küçük adımlarla taşımaya yetmez."
          : view.limit >= ceiling
            ? `Bu bölge ${fmt(ceiling)} adımdan uzun sürüyor. Sınıra çok yakın bazı dış noktalar koyu görünebilir.`
            : "Koyu bölgenin sınırına yaklaş. Küçük ölçekte beliren sarmalları ve kümenin küçük kopyalarını ara."
    return {
      note,
      reading: "z₀ = 0 · zₙ₊₁ = zₙ² + c",
      stats: [
        [fmt(s.zoom) + "×", "yakınlık"],
        [fmt(view.limit), "adım"],
      ],
    }
  },
}
