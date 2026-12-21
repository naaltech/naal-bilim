import { themes, type Theme } from "./themes"
import { figure, tau } from "../figure"

export function mount(root: HTMLElement) {
  const name = root.dataset.theme as Theme
  const [depth, light, accent] = themes[name]
  const space = depth === "#000000"
  let s = 1
  const canvas = root.querySelector("canvas")!
  const button = root.querySelector("button")!
  const { c, oval, line } = figure(canvas)
  const html = document.documentElement
  const reduced = matchMedia("(prefers-reduced-motion: reduce)")
  const { sin, cos, hypot } = Math
  let w = 0,
    h = 0,
    x = 0,
    y = 0,
    t = 0,
    energy = 0,
    seed = 1
  let frame = 0,
    targetX = 0,
    targetY = 0,
    wakeTime = 0,
    clock = 0,
    last = 0,
    enabled = false
  let tail: { x: number; y: number }[] = []
  html.style.setProperty("--depth", depth)
  html.style.setProperty("--glow", light)
  function rand() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  function glow(px: number, py: number, r: number, color: string, alpha: number) {
    c.save()
    c.globalAlpha *= alpha
    if (!space) {
      c.globalAlpha *= 0.55
      ring(px, py, r * 0.45, color)
      ring(px, py, r * 0.68, color)
      c.restore()
      return
    }
    const g = c.createRadialGradient(px, py, 0, px, py, r)
    g.addColorStop(0, color)
    g.addColorStop(0.34, color + "65")
    g.addColorStop(1, color + "00")
    c.fillStyle = g
    c.fillRect(px - r, py - r, 2 * r, 2 * r)
    c.restore()
  }
  function point(px: number, py: number, r: number, color: string = light) {
    oval(px, py, r, color, "")
  }
  function ring(px: number, py: number, r: number, color: string = light) {
    oval(px, py, r, "", color, r, 0, 1)
  }
  function local(px: number, py: number, rotation: number, paint: () => void) {
    c.save()
    c.translate(px, py)
    c.rotate(rotation)
    paint()
    c.restore()
  }
  function comet() {
    const path =
      tail.length > 1
        ? tail
        : Array.from({ length: 31 }, (_, i) => ({
            x: x + (x > w / 2 ? -1 : 1) * (30 - i) * 9,
            y: y - (30 - i) * 5,
          }))
    for (let i = 0; i < 400; i++) {
      const j = rand(),
        u = (1 - j) * (path.length - 1),
        a = path[Math.floor(u)],
        b = path[Math.ceil(u)],
        f = u % 1,
        p = { x: a.x * (1 - f) + b.x * f, y: a.y * (1 - f) + b.y * f }
      const spread = j * 62
      point(
        p.x + spread * (rand() - 0.5),
        p.y + spread * (rand() - 0.5),
        rand() * 1.5,
        i % 4 ? light + "88" : accent + "96",
      )
    }
    glow(x, y, 73, light, 0.8)
    glow(x, y, 19, "#ffffff", 1)
    point(x, y, 5, "#ffffff")
  }
  const disk = document.createElement("canvas")
  function galaxy() {
    const a = w * 0.76,
      b = h * 0.38,
      r = Math.min(w * 0.48, h * 0.45)
    if (!disk.width) {
      disk.width = disk.height = Math.ceil(r * 2 + 24)
      const brush = disk.getContext("2d")!
      brush.translate(disk.width / 2, disk.height / 2)
      for (let i = 0; i < 1750; i++) {
        const d = rand() ** 1.3 * r,
          q = ((i % 3) * tau) / 3 + (6 * d) / r + rand() ** 2 * 2
        brush.beginPath()
        brush.arc(d * cos(q) + rand() * 9, d * sin(q) + rand() * 9, 0.4 + rand() * 1.2, 0, tau)
        brush.fillStyle = i % 5 ? light + "8c" : accent
        brush.fill()
      }
    }
    local(a, b, -0.47, () => {
      c.scale(1, 0.64)
      c.rotate(clock * 0.025)
      c.drawImage(disk, -disk.width / 2, -disk.height / 2)
      glow(0, 0, r * 0.38, accent, 0.8)
    })
    const R = Math.min(hypot(x - a, y - b), r * 1.4)
    ring(a, b, R, light + "76")
    ring(a, b, R + 6, light + "35")
    glow(x, y, 82, light, energy * 0.6)
  }
  function nova() {
    const symbols = ["Fe", "Au", "C", "O", "He", "Si", "Ca"]
    for (let j = 0; j < 340; j++) {
      const q = rand() * tau,
        d = (0.08 + t) * rand() * Math.min(w, h) * 0.65
      const a = x + cos(q) * d,
        b = y + sin(q) * d
      const color = j % 3 ? light : accent
      line(a, b, x + 0.85 * d * cos(q), y + 0.85 * d * sin(q), color + "88", rand() * 2)
      if (j % 22 === 0 && d > 70) {
        c.fillStyle = color
        c.font = "15px 'Geist Variable'"
        c.fillText(symbols[j % 7], a, b)
      }
    }
    glow(x, y, 165, accent, 0.34 + energy * 0.6)
    glow(x, y, 53, light, 1)
    point(x, y, 7, "#fffceb")
  }
  const near = (px: number, py: number, r = 160) => energy * Math.exp(-hypot(px - x, py - y) / r)
  function neurons() {
    for (let i = 0; i < 15; i++) {
      const a = rand() * w,
        b = rand() * h,
        pulse = near(a, b, 300)
      glow(a, b, 58, light, 0.12 + pulse)
      point(a, b, 6, light + "82")
      function fork(px: number, py: number, theta: number, length: number, d: number) {
        const X = px + cos(theta) * length,
          Y = py + sin(theta) * length
        line(px, py, X, Y, light + "77", d * 0.68)
        if (d > 1)
          for (const sign of [-1, 1]) fork(X, Y, theta + sign * (0.18 + rand() * 0.72), length * 0.63, d - 1)
        else point(X, Y, 1.5, accent)
      }
      for (let j = 0; j < 5; j++) fork(a, b, (j * tau) / 5 + rand(), 50 * s, 3)
      const phase = 1 - ((clock * 0.72 + i * 0.13) % 1)
      const X = a + (x - a) * phase,
        Y = b + (y - b) * phase
      if (pulse > 0.08) {
        line(x, y, a, b, light + "41", 0.8)
        glow(X, Y, 18, light, pulse)
        point(X, Y, 2.3)
      }
    }
  }
  function compass() {
    for (let i = -9; i <= 9; i++) {
      c.beginPath()
      c.moveTo(-20, h * 0.46 + i * 60)
      c.bezierCurveTo(w * 0.38, h * 0.58 + i * 110, w * 0.64, h * 0.18 + i * 87, w + 24, h * 0.38 + i * 68)
      c.strokeStyle = light + "47"
      c.lineWidth = 1
      c.stroke()
    }
    for (let a = 40; a < w; a += 107)
      for (let b = 72; b < h; b += 109) {
        const r = 11 + near(a, b, 260) * 19
        local(a, b, Math.atan2(y - b, x - a), () => {
          ring(0, 0, r, light + "92")
          for (const side of [-1, 1]) {
            c.beginPath()
            c.moveTo(side * r, 0)
            c.lineTo(0, 3)
            c.lineTo(0, -3)
            c.closePath()
            c.fillStyle = side > 0 ? accent : light
            c.fill()
          }
        })
      }
  }
  function cells(phage: boolean) {
    for (let i = 0; i < 36; i++) {
      const a = rand() * w,
        b = rand() * h,
        r = (18 + rand() * 26) * s
      const hit = near(a, b, 130)
      c.save()
      c.globalAlpha = 0.31 + 0.67 * hit
      local(a, b, rand() * tau + hit * 0.6, () => {
        if (phage) {
          const R = r * 0.48
          for (let j = 0; j < 6; j++) {
            const q = (j * tau) / 6
            line(R * cos(q), R * sin(q), R * cos(q + tau / 6), R * sin(q + tau / 6), light, 1.7)
            line(0, 0, R * cos(q), R * sin(q), light + "88", 0.8)
          }
          for (let j = 0; j < 7; j++) line(-3, R + (j * r) / 9, 3, R + (j * r) / 9, accent, 2.3)
          for (const k of [-1, -0.4, 0.4, 1]) {
            line(0, r * 1.2, k * r * 0.51, r, light)
            line(k * r * 0.51, r, k * r * 0.86, r * 1.65, light)
          }
        } else {
          ring(0, 0, r)
          ring(0, 0, r * 0.9, light + "80")
          glow(-r * 0.15, 0, r, accent, 0.6)
          oval(-r * 0.16, 0, r * 0.59, accent + "25", accent, r * 0.7, 0.4)
          // Zardaki 28 kısa çizgi tek yolda çizilir; telefonda her çizgi ayrı bir çizim işidir.
          c.beginPath()
          for (let j = 0; j < 28; j++) {
            const q = (j * tau) / 28
            c.moveTo(r * cos(q), r * sin(q))
            c.lineTo(r * 1.11 * cos(q), r * 1.11 * sin(q))
          }
          c.strokeStyle = light
          c.lineWidth = 1
          c.stroke()
          if (hit > 0.06) ring(0, 0, r * (1 + 2 * t), accent + "88")
        }
      })
      c.restore()
    }
    if (phage) {
      ring(x, y, 69, accent + "7a")
      glow(x, y, 90, accent, 0.22)
    }
  }
  function ice() {
    for (let i = 0; i < 14; i++) {
      const a = (w * (i + 0.5)) / 14
      line(a, 0, a, h, light + "38", 0.8)
      for (let b = (i % 3) * 14; b < h; b += 47) {
        const dist = hypot(a - x, b - y)
        const response = energy * Math.exp(-Math.abs(dist - t * 620) / 65)
        point(a, b, 2.3, light + "87")
        if (response > 0.035) {
          glow(a, b, 29, light, response)
          point(a, b, 4, accent)
        }
      }
    }
    line(x - h * 0.5, y - h, x + h * 0.5, y + h, accent + "90")
    glow(x, y, 72, accent, 0.5 * energy)
  }
  function muons() {
    for (let i = 0; i < 24; i++) {
      const a = rand() * w,
        b = rand() * h
      line(a, b, a - 34, b + 134, light + "44", 0.9)
    }
    for (let i = -3; i <= 3; i++) {
      const dx = i * 0.22 - 0.12,
        dy = (t + 0.07 * i) * h
      const a = x + dx * dy,
        b = y + dy - h * 0.42
      line(a, b, a - dx * 260, b - 260, light + "85", 1.2)
      glow(a, b, 25, accent, energy)
      point(a, b, 2, accent)
    }
  }
  function gas() {
    const count = Math.min(180, Math.ceil((w * h) / 4100))
    for (let j = 0; j < count; j++) {
      const a = rand() * w + sin(clock * 0.65 + j) * 12,
        b = rand() * h + cos(clock * 0.53 + j) * 14
      const d = hypot(a - x, b - y),
        q = Math.atan2(b - y, a - x) + near(a, b, 180) * 1.65
      point(x + cos(q) * d, y + sin(q) * d, 1 + rand() * 2.6, (a < w / 2 ? light : accent) + "a0")
    }
  }
  function waves() {
    const wall = w * 0.65
    c.fillStyle = accent + "17"
    c.fillRect(wall, 0, 22, h)
    for (let j = -4; j <= 4; j++) {
      c.beginPath()
      for (let a = 0; a < w + 6; a += 6) {
        const amp = Math.exp(-Math.max(0, Math.min(22, a - wall)) / 18)
        const phase = (a - x * 0.36) * 0.028 - clock * 0.86
        const b = y + j * 12 + amp * (32 + 12 * energy) * sin(phase + j * 0.2) * Math.exp(-(((a - x) / 420) ** 2))
        c.lineTo(a, b)
      }
      c.strokeStyle = j % 3 ? light + "78" : accent + "88"
      c.lineWidth = 1
      c.stroke()
    }
  }
  function mirror() {
    const R = Math.min(w * 0.13, 115)
    line(w / 2, 0, w / 2, h, light + "47", 1)
    for (const sign of [-1, 1]) {
      local(w / 2 + sign * w * 0.27, h * 0.41, 0, () => {
        c.scale(sign, 1)
        for (let j = 0; j < 4; j++) {
          const q = (j * tau) / 4 + (x / w) * 3
          const a = R * cos(q),
            b = R * sin(q) * (0.35 + (0.65 * y) / h)
          const color = [light, accent, "#ffbd83", "#a4a6ff"][j]
          line(0, 0, a, b, color, 3)
          glow(a, b, 33, color, 0.7)
          point(a, b, R * (0.12 + 0.03 * j), color)
        }
        point(0, 0, R * 0.19, "#ebffff")
      })
    }
  }
  function folds() {
    for (let i = 0; i < 3; i++) {
      let X = 0,
        Y = 0
      for (let j = 0; j < 190; j++) {
        const q = j * 0.11 + clock * 0.19 + i * 2
        const a = w * (0.08 + i * 0.42) + s * (71 * cos(q) + 43 * sin(q * 2.1)) + (x / w - 0.5) * 85
        const b = (h * j) / 189 + 30 * sin(q * 1.8 + (y / h) * 4)
        const color = i % 2 ? accent : light
        if (j) line(X, Y, a, b, color + "66", 1.7)
        point(a, b, 2 + sin(q), color + "c4")
        X = a
        Y = b
      }
    }
  }
  function wheat() {
    for (let j = 0; j < Math.ceil(w / 38); j++) {
      const a = j * 38,
        b = h * (0.15 + rand() * 0.68)
      const bend = (x - a) * near(a, b, 160) * 0.85 + 30 * sin(j + clock * 0.45)
      const color = j % 3 ? light : accent
      c.beginPath()
      c.moveTo(a, h)
      c.quadraticCurveTo(a - 15, (h + b) / 2, a + bend, b)
      c.strokeStyle = color + "77"
      c.lineWidth = 1.5
      c.stroke()
      local(a + bend, b, bend / 170, () => {
        for (let i = 0; i < 7; i++)
          for (const sign of [-1, 1]) {
            oval(sign * 5, -i * 8, 4, color + "65", color + "99", 10, sign * 0.58, 0.7)
            line(sign * 8, -i * 8 - 6, sign * 20, -i * 8 - 30, color + "77", 0.65)
          }
      })
    }
  }
  function battery() {
    for (let i = 0; i < 13; i++) {
      const b = (h * (i + 0.5)) / 13
      for (const side of [0, 0.78]) line(w * side, b, w * (side + 0.22), b, light + "66", 4)
      const a = w * (0.1 + 0.8 * ((i * 0.38 + clock * 0.18 + (x / w) * 0.55) % 1))
      const color = i % 2 ? light : accent
      glow(a, b, 32, color, 0.6)
      ring(a, b, 10, color)
      line(a - 4, b, a + 4, b, color)
      line(a, b - 4, a, b + 4, color)
    }
  }
  const subjects: Record<Theme, () => void> = {
    optogenetik: neurons,
    "kuantum-biyolojisi": compass,
    bakteriyofajlar: () => cells(true),
    "duzenleyici-t-hucreleri": () => cells(false),
    icecube: ice,
    "muonlar-ve-gorelilik": muons,
    entropi: gas,
    "2025-nobel-fizik": waves,
    "2026-nobel-kimya": mirror,
    alphafold: folds,
    "haber-bosch": wheat,
    "lityum-iyon-pil": battery,
    "3i-atlas": comet,
    "karanlik-madde": galaxy,
    "kozmik-simya": nova,
  }
  function paint(now: number) {
    frame = 0
    if (!enabled) return
    const dt = last ? Math.min(50, Math.max(0, now - last)) : 16
    last = now
    if (!reduced.matches) clock += dt / 1000
    // İmleç yalnızca hedefi değiştirir. Kare süresine göre hedefe yaklaş.
    const follow = reduced.matches ? 1 : 1 - Math.exp(-dt / (name === "3i-atlas" ? 72 : 145))
    x += (targetX - x) * follow
    y += (targetY - y) * follow
    const elapsed = Math.max(0, now - wakeTime)
    const fade = Math.min(1, elapsed / 2100)
    energy = reduced.matches ? 0.4 : 1 - fade * fade * (3 - 2 * fade)
    t = reduced.matches ? 0.62 : Math.min(1, t + dt / 1900)
    if (name === "3i-atlas" && hypot(targetX - x, targetY - y) > 0.3) {
      tail.push({ x, y })
      if (tail.length > 36) tail.shift()
    }
    seed = 1821
    c.clearRect(0, 0, w, h)
    if (space) {
      c.globalAlpha = 0.41
      for (let j = 0; j < 380; j++) point(rand() * w, rand() * h, rand() * 1.4, "#ddedff")
    }
    c.globalAlpha = space ? 0.63 : 0.38
    subjects[name]()
    c.globalAlpha = 1
    // Metnin altındaki kalem izlerini incelt, kenarlardaki çizgileri koru.
    c.globalCompositeOperation = "destination-out"
    c.fillStyle = space ? "#0005" : "#0008"
    c.fillRect((w - 744) / 2, 0, 744, h)
    c.globalCompositeOperation = "source-over"
    // Durgun sahnelerde hafif hareketi tarayıcının birleştiricisi sürdürür.
    if (!reduced.matches && (elapsed < 2100 || name === "entropi" || name === "2025-nobel-fizik"))
      frame = requestAnimationFrame(paint)
  }
  function wake(px: number, py: number) {
    if (!enabled) return
    targetX = px
    targetY = py
    const now = performance.now()
    if (now - wakeTime > 750) {
      t = 0
      if (name === "3i-atlas") tail = []
    }
    wakeTime = now
    if (!frame) frame = requestAnimationFrame(paint)
  }
  function resize() {
    if (!enabled) return
    const ratio = Math.min(devicePixelRatio, 1.5, Math.sqrt(1400000 / (innerWidth * innerHeight)))
    disk.width = 0
    w = innerWidth
    h = innerHeight
    s = Math.min(1, w / 650)
    canvas.width = w * ratio
    canvas.height = h * ratio
    c.scale(ratio, ratio)
    c.lineCap = "round"
    x = w * 0.76
    y = h * 0.37
    wake(x, y)
  }
  function toggle() {
    enabled = !enabled
    html.classList.toggle(space ? "night" : "paper", enabled)
    button.textContent = space ? (enabled ? "Gündüze dön" : "Geceye geç") : enabled ? "Efekti kapat" : "Efekti aç"
    button.setAttribute("aria-pressed", String(enabled))
    resize()
    window.dispatchEvent(new Event("article-theme"))
  }
  root.hidden = false
  button.onclick = toggle
  window.addEventListener("resize", resize)
  window.addEventListener("pointerdown", (e) => wake(e.clientX, e.clientY), { passive: true })
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "touch") wake(e.clientX, e.clientY)
    },
    { passive: true },
  )
  window.addEventListener(
    "touchmove",
    (e) => {
      const p = e.touches[0]
      if (p) wake(p.clientX, p.clientY)
    },
    { passive: true },
  )
  toggle()
}
