import { figure, ink as brown, tau } from "../figure"
import { backbone } from "./ubiquitin"

export function mount(root: HTMLElement) {
  const kind = root.dataset.live!
  const canvas = root.querySelector<HTMLCanvasElement>("canvas")!
  const { c, fit, line, oval, label } = figure(canvas)
  const button = root.querySelector<HTMLButtonElement>("button:not([data-redraw])"),
    range = root.querySelector("input"),
    output = root.querySelector("output")!
  const reduce = matchMedia("(prefers-reduced-motion: reduce)")
  let value = Number(range?.value ?? 0),
    time = 0,
    active = false,
    visible = false,
    frame = 0,
    last = 0
  let night = false,
    ink = brown,
    blue = "#176bc8",
    green = "#12844c"
  const { cos, sin, sqrt } = Math
  function status(text: string) {
    if (output.textContent !== text) output.textContent = text
  }
  function halo(x: number, y: number, r: number, color: string) {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, color)
    g.addColorStop(1, color + "00")
    c.fillStyle = g
    c.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  let sketchTime = 0
  function neuron() {
    const stage = (from: number, duration: number) =>
      reduce.matches ? 1 : Math.max(0, Math.min(1, (sketchTime - from) / duration))
    let order = 0
    function contour(
      x: number,
      y: number,
      r: number,
      h: number,
      rotation: number,
      fill: string,
      stroke: string,
      progress: number,
      width = 1.4,
    ) {
      if (progress === 1) return oval(x, y, r, fill, stroke, h, rotation, width)
      if (progress <= 0) return
      c.beginPath()
      c.ellipse(x, y, r, h, rotation, 0, tau * progress)
      c.lineWidth = width
      c.strokeStyle = stroke
      c.stroke()
    }
    if (time > 2.2) active = false
    let seed = 421
    function random() {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const firing = active && time < 0.8
    const color = firing ? blue : ink
    function branch(x: number, y: number, a: number, len: number, depth: number) {
      const X = x + cos(a) * len,
        Y = y + sin(a) * len
      const part = order++
      const fraction = part < 248 ? stage(0.32 + part * 0.0047, 0.095) : stage(2.14 + (part - 248) * 0.014, 0.15)
      c.beginPath()
      c.moveTo(x, y)
      c.quadraticCurveTo((X + x) / 2 + random() * 15 - 7, (Y + y) / 2 + random() * 17 - 8, X, Y)
      c.strokeStyle = color
      c.lineWidth = 0.85 + depth ** 2 * 0.32
      if (fraction > 0) {
        if (fraction < 1) c.setLineDash([len * fraction, 100])
        c.stroke()
        c.setLineDash([])
      }
      if (depth === 0) {
        if (fraction === 1) oval(X, Y, 1.7, color, "")
        return
      }
      for (const sign of [-1, 1])
        branch(X, Y, a + sign * (0.18 + random() * 0.72), len * (0.52 + random() * 0.33), depth - 1)
    }
    for (let j = 0; j < 8; j++) branch(186, 157, 0.94 + j * 0.645, 47, 4)
    const wave = (x: number) => 157 + sin((x - 186) / 46) * 9
    for (let j = 186; j < 186 + 361 * stage(1.48, 0.65); j++) line(j, wave(j), j + 1, wave(j + 1), ink, 4)
    for (let j = 257; j < 530; j += 56)
      contour(
        j,
        wave(j),
        23,
        9,
        cos((j - 186) / 46) * 0.19,
        "#f6e9d6",
        ink,
        stage(1.66 + (j - 257) * 0.0017, 0.21),
      )
    branch(546, wave(546), -0.64, 51, 3)
    branch(546, wave(546), 0.65, 51, 3)
    contour(186, 157, 35, 29, -0.35, firing ? "#b7e6ff" : "#fbefdd", color, stage(0, 0.32), 2)
    contour(179, 153, 13, 13, 0, firing ? blue : "#8f664f", ink, stage(0.24, 0.19))
    for (let j = 0; j < 40 * stage(0.4, 0.36); j++) {
      const a = random() * tau
      oval(186 + cos(a) * 26, 157 + sin(a) * 21, random() * 1.6, color, "")
    }
    if (firing) {
      const beam = c.createLinearGradient(280, 0, 186, 157)
      beam.addColorStop(0, "#1277ff")
      beam.addColorStop(1, "#36adff22")
      c.fillStyle = beam
      c.beginPath()
      c.moveTo(265, 0)
      c.lineTo(298, 0)
      c.lineTo(217, 183)
      c.lineTo(144, 145)
      c.fill()
      halo(186, 157, 88, "#62d3ff")
    }
    if (active) {
      const x = 186 + Math.min(1, Math.max(0, (time - 0.42) / 1.48)) * 364
      halo(x, wave(x), 37, "#14a8ff")
      oval(x, wave(x), 7, "white", blue)
    }
    status(
      stage(0, 2.7) < 1
        ? "Nöron çiziliyor"
        : firing
          ? "Mavi ışık açık"
          : active
            ? "Sinyal iletiliyor"
            : "Nöron dinleniyor",
    )
  }
  const skyLayer = root.querySelector<HTMLCanvasElement>("#polar-sky")
  if (skyLayer) {
    skyLayer.width = 1360
    skyLayer.height = 600
    document.documentElement.classList.add("polar")
  }
  // Yıldızlar, dağ silueti ve ışık sütunlarını bir defa oluştur.
  const skyBase = document.createElement("canvas")
  const hills = new Path2D()
  const curtains: HTMLCanvasElement[] = []
  if (skyLayer) {
    skyBase.width = 1360
    skyBase.height = 600
    const bg = skyBase.getContext("2d")!
    bg.fillStyle = "#06162d"
    bg.fillRect(0, 0, 1360, 600)
    bg.fillStyle = "#e1f2ff99"
    for (let j = 0; j < 200; j++) {
      bg.beginPath()
      bg.arc(((j * 113.7) % 680) * 2, ((j * j * 3.353) % 235) * 2, 0.7 + (j % 4) * 0.4, 0, tau)
      bg.fill()
    }
    hills.moveTo(0, 300)
    for (let x = 0; x <= 680; x++) hills.lineTo(x, 245 + 22 * sin(x * 0.014) + 7 * cos(x * 0.07) + 2 * sin(x * 2))
    hills.lineTo(680, 300)
    hills.closePath()
    for (const color of ["#32fa9fcc", "#00dab5a0"]) {
      const strip = document.createElement("canvas")
      strip.width = 6
      strip.height = 360
      const ctx = strip.getContext("2d")!
      const g = ctx.createLinearGradient(0, 0, 0, 360)
      g.addColorStop(0, "#762afe00")
      g.addColorStop(0.43, "#683dd644")
      g.addColorStop(0.88, color)
      g.addColorStop(1, "#7bffc300")
      ctx.fillStyle = g
      ctx.fillRect(0, 0, 6, 360)
      curtains.push(strip)
    }
  }
  let strength = value / 100
  function aurora() {
    strength += (value / 100 - strength) * (reduce.matches ? 1 : 0.1)
    const power = strength
    c.drawImage(skyBase, 0, 0, 680, 300)
    c.globalCompositeOperation = "lighter"
    for (let k = 0; k < 2; k++) {
      const t = time * (0.16 + 0.39 * power) + k * 3
      for (let x = 0; x < 680; x += 2.5) {
        const q = x * 0.013
        const y = 155 + 36 * k + 35 * sin(q + t) + 15 * sin(q * 2.8 - t) + 5 * sin(q * 7 + t)
        const length = (72 + power * 95) * (1 + 0.15 * cos(q * 6 + t) + 0.09 * sin(x * 1.67))
        c.globalAlpha = (0.14 + power * 0.86) * (0.66 + 0.18 * sin(q * 4 + t) + 0.1 * cos(x * 8))
        c.drawImage(curtains[k], x, y - length, 2.5, length + 9)
      }
    }
    c.globalAlpha = 1
    c.globalCompositeOperation = "source-over"
    c.fillStyle = "#031121"
    c.fill(hills)
    status("Etki %" + value)
  }
  function muon() {
    const beta = value / 1000,
      gamma = 1 / sqrt(1 - beta ** 2)
    const fmt = (n: number, d = 2) => n.toFixed(d).replace(".", ",")
    for (const [x, factor, color, name] of [
      [175, 1, green, "Müon"],
      [505, gamma, blue, "Dünya"],
    ] as const) {
      oval(x, 133, 87, "", color, 87, 0, 2)
      for (let j = 0; j < 60; j++) {
        const a = (j * tau) / 60,
          r = j % 5 ? 80 : 72
        line(x + cos(a) * r, 133 + sin(a) * r, x + cos(a) * 85, 133 + sin(a) * 85, color, j % 5 ? 1 : 3)
      }
      const angle = (tau * 2.197 * factor) / 10 - Math.PI / 2
      line(x, 133, x + 60 * cos(angle), 133 + 60 * sin(angle), color, 5)
      oval(x, 133, 6, color, "")
      label(name, x, 30, ink, 24)
      label(fmt(2.197 * factor, 3) + " µs", x, 262, color, 28)
    }
    status(fmt(beta, 3) + " c · γ = " + fmt(gamma))
  }
  const particles = Array.from({ length: 132 }, (_, i) => ({
    x: 24 + ((i * 47.3) % 304) + (i % 2) * 330,
    y: 25 + ((i * 71.2) % 250),
    vx: cos(i * 31.2) * 97,
    vy: sin(i * 31.2) * 97,
  }))
  function entropy(dt: number) {
    c.strokeStyle = "#a6a6a6"
    c.lineWidth = 2
    c.strokeRect(12, 12, 656, 276)
    if (!active) line(340, 12, 340, 288)
    let left = 0
    particles.forEach((p, i) => {
      if (!active) {
        p.x = 24 + ((i * 47.3) % 304) + (i % 2) * 330
        p.y = 25 + ((i * 71.2) % 250)
      } else {
        p.x += dt * p.vx
        p.y += dt * p.vy
        if (p.x < 20 || p.x > 660) {
          p.vx *= -1
          p.x = Math.max(20, Math.min(660, p.x))
        }
        if (p.y < 20 || p.y > 280) {
          p.vy *= -1
          p.y = Math.max(20, Math.min(280, p.y))
        }
      }
      if (p.x < 340 && i % 2 === 0) left++
      oval(p.x, p.y, 6.2, i % 2 ? "#ec7643" : "#199cc3", "")
    })
    if (!dt || Math.floor(time * 4) !== Math.floor((time - dt) * 4))
      status("Soldaki mavi moleküller " + left + " / 66")
  }
  let tilt = -0.3
  const center = [0, 1, 2].map((i) => backbone.reduce((sum, p) => sum + p[i], 0) / backbone.length)
  function protein() {
    const a = (value * tau) / 360
    const points = backbone.map(([X, Y, Z]) => {
      const x = X - center[0],
        y = Y - center[1],
        z = Z - center[2]
      const u = x * cos(a) + z * sin(a),
        v = z * cos(a) - x * sin(a)
      return [u, y * cos(tilt) - v * sin(tilt), y * sin(tilt) + v * cos(tilt)]
    })
    const scale = 255 / (Math.max(...points.map((p) => p[1])) - Math.min(...points.map((p) => p[1])) + 5)
    const k = Math.min(11, scale)
    const mid = (Math.max(...points.map((p) => p[1])) + Math.min(...points.map((p) => p[1]))) / 2
    const segments = []
    for (let i = 0; i < 75; i++) {
      const p = points[i],
        q = points[i + 1]
      for (let step = 0; step < 10; step++) {
        const t = step / 10
        const [x, y, z] = p.map((v, d) => {
          const prev = points[Math.max(0, i - 1)][d],
            next = points[Math.min(75, i + 2)][d]
          return (
            v +
            0.5 * t * (q[d] - prev + t * (2 * prev - 5 * v + 4 * q[d] - next + t * (3 * (v - q[d]) + next - prev)))
          )
        })
        segments.push({ x: 340 + x * k, y: 150 - (y - mid) * k, z, hue: 214 - i * 2.45 })
      }
    }
    segments.sort((a, b) => a.z - b.z)
    for (const { x, y, z, hue } of segments) {
      const r = 7 + z * 0.13
      const g = c.createRadialGradient(x - r * 0.28, y - r * 0.3, 0, x, y, r)
      g.addColorStop(0, "hsl(" + hue + " 78% " + (73 + z) + "%)")
      g.addColorStop(1, "hsl(" + hue + " 77% " + (27 + z * 0.5) + "%)")
      c.fillStyle = g
      c.beginPath()
      c.arc(x, y, r, 0, tau)
      c.fill()
    }
    status(value + "°")
  }
  const ions = Array<number>(6).fill(558)
  let origin = ions.slice()
  function battery() {
    for (const [x, text] of [
      [101, "Grafit"],
      [340, "Elektrolit"],
      [579, "Metal oksit"],
    ] as const)
      label(text, x, 285, ink)
    c.fillStyle = night ? "#75cdea15" : "#f0faff"
    c.fillRect(180, 50, 320, 192)
    for (let j = 0; j < 7; j++) {
      line(36, 55 + 30 * j, 164, 55 + 30 * j, ink, 8)
      for (let k = 0; k < 6; k++) oval(520 + k * 24, 55 + 30 * j, 9, "#bbcbd3", "#718794")
    }
    for (let j = 0; j < 6; j++) {
      const t = Math.max(0, Math.min(1, time / 2 - j * 0.12))
      const target = active ? 102 : 558
      const x = origin[j] + (target - origin[j]) * t
      ions[j] = x
      oval(x, 70 + j * 30, 13, "#47de89", green)
      label("+", x, 76 + j * 30, brown, 19)
    }
    label("Li⁺ " + (active ? "←" : "→"), 340, 32, green, 26)
    status(active ? "Şarj" : "Deşarj")
  }
  function render(dt = 0) {
    night = document.documentElement.classList.contains("night")
    ink = night ? "#d9ecff" : brown
    blue = night ? "#5ecbff" : "#176bc8"
    green = night ? "#73efb5" : "#12844c"
    c.clearRect(0, 0, 680, 300)
    switch (kind) {
      case "optogenetik":
        neuron()
        break
      case "entropi":
        entropy(dt)
        break
      case "kutup-isiklari":
        aurora()
        break
      case "muonlar-ve-gorelilik":
        muon()
        break
      case "alphafold":
        protein()
        break
      case "lityum-iyon-pil":
        battery()
        break
    }
    const moving =
      (kind === "optogenetik" && !reduce.matches && sketchTime < 2.7) ||
      (kind === "kutup-isiklari" && !reduce.matches) ||
      (kind === "lityum-iyon-pil" && time < 3.3) ||
      (active && (kind === "optogenetik" || kind === "entropi"))
    if (visible && moving && !frame) {
      frame = requestAnimationFrame((now) => {
        frame = 0
        const delta = last ? Math.min(0.05, (now - last) / 1000) : 0
        last = now
        sketchTime += delta
        time += delta
        render(delta)
      })
    } else if (!moving) last = 0
  }
  if (kind === "lityum-iyon-pil") time = 4
  if (range)
    range.oninput = () => {
      value = +range.value
      render()
    }
  if (button)
    button.onclick = () => {
      if (skyLayer) {
        const dark = document.documentElement.classList.toggle("polar")
        button.textContent = dark ? "Gündüze dön" : "Geceye geç"
        button.setAttribute("aria-pressed", String(dark))
        render()
        return
      }
      time = 0
      active = !active
      if (kind === "optogenetik") {
        active = true
        sketchTime = 2.7
      }
      if (kind === "entropi") button.textContent = active ? "Ayır" : "Bölmeyi kaldır"
      if (kind === "lityum-iyon-pil") {
        origin = ions.slice()
        button.textContent = active ? "Pili kullan" : "Şarj et"
      }
      if (kind === "alphafold") {
        value = 0
        range!.value = "0"
        tilt = -0.3
      }
      render()
    }
  if (kind === "alphafold") {
    let x = 0,
      y = 0
    canvas.onpointerdown = (e) => {
      x = e.clientX
      y = e.clientY
      canvas.setPointerCapture(e.pointerId)
    }
    canvas.onpointermove = (e) => {
      if (!canvas.hasPointerCapture(e.pointerId)) return
      value = Math.round(((value + 540 + e.clientX - x) % 360) - 180)
      tilt += (e.clientY - y) * 0.013
      range!.value = String(value)
      x = e.clientX
      y = e.clientY
      render()
    }
  }
  if (kind === "optogenetik") {
    function replay() {
      if (reduce.matches) return
      active = false
      sketchTime = 0
      last = 0
      render()
    }
    canvas.onclick = replay
    root.querySelector<HTMLButtonElement>("[data-redraw]")!.onclick = replay
  }
  window.addEventListener("article-theme", () => render())
  new ResizeObserver(() => {
    if (skyLayer) {
      c.setTransform(2, 0, 0, 2, 0, 0)
    } else fit(680, 300)
    render()
  }).observe(canvas)
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && kind === "optogenetik") {
      active = false
      sketchTime = 0
    }
    visible = entry.isIntersecting
    last = 0
    render()
  }).observe(canvas)
}
