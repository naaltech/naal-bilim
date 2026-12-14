export function mount(root: HTMLElement) {
  const canvas = root.querySelector("canvas")!
  const c = canvas.getContext("2d")!
  const button = root.querySelector("button")!
  const reduced = matchMedia("(prefers-reduced-motion: reduce)")
  const sprite = document.createElement("canvas")
  sprite.width = sprite.height = 96
  const brush = sprite.getContext("2d")!
  const light = brush.createRadialGradient(48, 48, 0, 48, 48, 48)
  for (const [at, color] of [
    [0, "#faffff"],
    [0.05, "#97fffd"],
    [0.11, "#27eadbaf"],
    [0.27, "#07cbff55"],
    [0.55, "#007fff19"],
    [1, "#008fff00"],
  ] as const)
    light.addColorStop(at, color)
  brush.fillStyle = light
  brush.fillRect(0, 0, 96, 96)
  let w = 0,
    h = 0,
    night = false,
    frame = 0
  type Spark = { x: number; y: number; dx: number; dy: number; size: number; birth: number; life: number }
  let sparks: Spark[] = []
  function resize() {
    w = innerWidth
    h = innerHeight
    const ratio = Math.min(2, devicePixelRatio)
    canvas.width = w * ratio
    canvas.height = h * ratio
    c.scale(ratio, ratio)
    c.globalCompositeOperation = "lighter"
    if (night) paint(performance.now())
  }
  function glow(x: number, y: number, size: number, alpha: number) {
    c.globalAlpha = alpha
    c.drawImage(sprite, x - size / 2, y - size / 2, size, size)
  }
  function paint(now: number) {
    c.clearRect(0, 0, w, h)
    for (let i = 1; i < Math.min(580, (w * h) / 2000); i++) {
      const x = ((i * 0.618034) % 1) * w,
        y = ((i * i * 0.23571) % 1) * h
      glow(x, y, 4 + (i % 12), 0.1 + (0.3 * (i % 9)) / 9)
    }
    sparks = sparks.filter((p) => now - p.birth < p.life)
    for (const p of sparks) {
      const t = Math.max(0, (now - p.birth) / p.life)
      const drift = reduced.matches ? 0 : 1 - (1 - t) ** 3
      const x = p.x + drift * p.dx,
        y = p.y + drift * p.dy
      const alpha = Math.min(1, t * 12) * (1 - t) ** 1.8
      glow(x, y, p.size, alpha * 0.8)
      if (p.size > 38) glow(x, y, p.size * 3, alpha * 0.13)
    }
    if (sparks.length && !frame)
      frame = requestAnimationFrame((t) => {
        frame = 0
        paint(t)
      })
  }
  function scatter(x: number, y: number, count: number) {
    const now = performance.now()
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2,
        r = Math.random() ** 1.7 * 43
      sparks.push({
        x: x + Math.cos(a) * r,
        y: y + Math.sin(a) * r,
        dx: Math.cos(a) * 21,
        dy: Math.sin(a) * 22 - 14,
        size: 9 + Math.random() ** 3 * 52,
        birth: now,
        life: 700 + Math.random() * 1200,
      })
    }
    if (sparks.length > 640) sparks.splice(0, sparks.length - 640)
    if (!frame) paint(now)
  }
  let lastX = 0,
    lastY = 0,
    lastTime = 0
  function trail(x: number, y: number) {
    if (!night) return
    const now = performance.now()
    const steps = now - lastTime > 110 ? 1 : Math.min(14, Math.ceil(Math.hypot(x - lastX, y - lastY) / 9))
    for (let i = 1; i <= steps; i++)
      scatter(lastX + ((x - lastX) * i) / steps, lastY + ((y - lastY) * i) / steps, 8)
    lastX = x
    lastY = y
    lastTime = now
  }
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "touch") trail(e.clientX, e.clientY)
    },
    { passive: true },
  )
  window.addEventListener(
    "touchmove",
    (e) => {
      const t = e.touches[0]
      if (t) trail(t.clientX, t.clientY)
    },
    { passive: true },
  )
  window.addEventListener(
    "pointerdown",
    (e) => {
      if (night) scatter(e.clientX, e.clientY, 45)
    },
    { passive: true },
  )
  function toggle() {
    night = !night
    document.documentElement.classList.toggle("sea", night)
    button.textContent = night ? "Gündüze dön" : "Geceye geç"
    button.setAttribute("aria-pressed", String(night))
    sparks = []
    if (night) {
      resize()
      if (!reduced.matches)
        for (let i = 0; i < 44; i++) scatter(w * (0.03 + (0.94 * i) / 44), h * 0.47 + Math.sin(i * 0.17) * 48, 6)
    }
  }
  button.onclick = toggle
  window.addEventListener("resize", resize)
  toggle()
}
