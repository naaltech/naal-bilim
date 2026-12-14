import { createInspector, type Detail } from "./study-details"
const ink = "#33251e"
const red = "#983b2b"
const pale = "#aa9e92"
const tau = Math.PI * 2
const { sin, cos } = Math

export function mountStudies(root: HTMLElement) {
  const canvas = root.querySelector("canvas")!
  const ctx = canvas.getContext("2d")!
  const eye = root.querySelector<HTMLElement>("#eye-study")!
  const buttons = [...root.querySelectorAll("[data-choices] button")]
  const inspect = createInspector(root)
  const points: Detail[] = []
  function mark(name: Detail["name"], x: number, y: number) {
    const p = ctx.getTransform().transformPoint({ x, y })
    points.push({ name, x: p.x / 2, y: p.y / 2 })
  }
  const hint = root.querySelector("p")!
  const reduced = matchMedia("(prefers-reduced-motion: reduce)")
  const hints = [
    "Işığı sürükle. Bilgi almak için kırmızı işaretlere dokun.",
    "Sarmalı döndürmek için kaydır.",
    "Zamanı ilerletmek için yatay kaydır.",
    "Sinir iletimini başlatmak için dokun.",
    "1s, 2p ve 3d orbitalleri arasında geçmek için dokun.",
  ]
  let page = 0,
    phase = 0,
    frame = 0,
    orbital = 0
  let seed = 1
  let progress = 1
  function stage(from: number, to: number) {
    return Math.min(1, Math.max(0, (progress - from) / (to - from)))
  }
  function random() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  function pen(color = ink, width = 1.5) {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke()
  }
  function line(x: number, y: number, a: number, b: number, color = ink, w = 1.5) {
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(a, b)
    pen(color, w)
  }
  function oval(x: number, y: number, r: number, h = r, color = ink, w = 1.5, fill = "", fraction = 1) {
    ctx.beginPath()
    ctx.ellipse(x, y, r, h, 0, 0, tau * fraction)
    if (fill) {
      ctx.fillStyle = fill
      ctx.fill()
    }
    pen(color, w)
  }
  function label(value: string, x: number, y: number, size = 21, color = ink) {
    ctx.fillStyle = color
    ctx.font = `italic ${size}px Georgia, serif`
    ctx.fillText(value, x, y)
  }
  function hatch(x: number, y: number, r: number, h = r) {
    ctx.save()
    oval(x, y, r, h, ink, 1.8, "white")
    ctx.clip()
    for (let i = -r - h; i < r + h; i += 5) line(x + i, y - h, x + i - h, y + h, ink, 0.8 + random() * 0.65)
    ctx.restore()
  }
  function paper() {
    seed = 83
    ctx.setTransform(2, 0, 0, 2, 0, 0)
    ctx.clearRect(0, 0, 800, 624)
    ctx.lineCap = "round"
    oval(400, 308, 296, 296, pale, 1)
    ctx.strokeStyle = pale
    ctx.lineWidth = 0.9
    ctx.strokeRect(142, 91, 516, 432)
    ctx.setLineDash([8, 7])
    line(62, 308, 739, 308, pale, 1)
    line(400, 0, 400, 622, pale, 1)
    ctx.setLineDash([2, 7])
    line(142, 91, 658, 523, pale, 0.8)
    line(658, 91, 142, 523, pale, 0.8)
    ctx.setLineDash([])
    label("N", 695, 23, 18)
    oval(702, 62, 31)
    line(671, 62, 733, 62)
    ctx.fillStyle = red
    ctx.fill(new Path2D("M702 34L696 62H708Z"))
    ctx.stroke(new Path2D("M696 62L702 90L708 62"))
    ctx.font = "17px Georgia, serif"
    ctx.fillStyle = ink
    ctx.fillText("F I G .  " + ["I", "II", "III", "IV", "V"][page], 676, 607)
  }

  function dna() {
    label("doppia elica", 42, 52, 26)
    label("çift sarmal", 57, 80, 20)
    ctx.save()
    ctx.translate(400, 305)
    ctx.rotate(-0.63)
    const point = (t: number, strand: number) => {
      const angle = (t * tau) / 246 + phase + strand * Math.PI
      return { x: t + sin(angle) * 17, y: cos(angle) * 88, z: sin(angle) }
    }
    // İki omurganın öndeki ve arkadaki parçalarını derinlik sırasıyla çiz.
    for (const front of [false, true]) {
      if (front) {
        for (let i = -12; i <= 12; i++) {
          const start = 0.48 + (i + 12) * 0.015
          const p = stage(start, start + 0.09)
          if (!p) continue
          const a = point(i * 24, 0),
            b = point(i * 24, 1)
          const mx = (a.x + b.x) / 2,
            my = (a.y + b.y) / 2
          ctx.save()
          ctx.setLineDash([Math.hypot(a.x - mx, a.y - my) * p, 500])
          line(a.x, a.y, mx, my, red, 1.8)
          line(b.x, b.y, mx, my, ink, 1.8)
          line(a.x + 4, a.y, mx + 4, my, red, 1)
          line(b.x + 4, b.y, mx + 4, my, ink, 1)
          ctx.restore()
        }
      }
      for (const strand of [0, 1]) {
        const end = -300 + 600 * stage(strand * 0.17, 0.45 + strand * 0.17)
        let drawing = false
        ctx.beginPath()
        for (let t = -300; t <= end; t++) {
          const a = point(t, strand)
          if (a.z >= 0 !== front) {
            drawing = false
            continue
          }
          if (!drawing) ctx.moveTo(a.x, a.y)
          else ctx.lineTo(a.x, a.y)
          drawing = true
        }
        const w = front ? 16 : 11
        pen(front ? ink : "#88796b", w + 2.5)
        pen("white", w)
        const shading = -300 + 600 * stage(0.54 + strand * 0.08, 0.89 + strand * 0.08)
        for (let t = -300; t <= shading - 1; t += 3) {
          const a = point(t, strand),
            b = point(t + 1, strand)
          if (a.z >= 0 !== front) continue
          const normal = Math.atan2(b.y - a.y, b.x - a.x) + 1.23
          const dx = w * 0.5 * cos(normal),
            dy = w * 0.5 * sin(normal)
          line(a.x - dx, a.y - dy, a.x + dx, a.y + dy, ink, 0.8)
          if (t % 24 === 0) oval(a.x, a.y, 3.6, 3.6, ink, 1.4, front ? "white" : pale)
        }
      }
    }
    const backbone = point(-177, 0)
    mark("Şeker-fosfat omurgası", backbone.x, backbone.y)
    mark("Baz çifti", 96, 0)
    ctx.globalAlpha = stage(0.83, 1)
    for (const side of [-1, 1]) {
      for (const strand of [0, 1]) {
        const a = point(300 * side, strand)
        label(
          (strand === 0) === (side === 1) ? "3′" : "5′",
          a.x + side * 29 - 8,
          a.y + 7 + Math.sign(a.y) * 12,
          22,
          red,
        )
      }
    }
    ctx.restore()
    ctx.globalAlpha = stage(0.83, 1)
    label("baz çifti", 550, 379)
    line(543, 372, 454, 328, red, 1.1)
  }
  function planets() {
    label("orbite", 50, 52, 27)
    label("yörüngeler", 49, 80)
    ctx.save()
    ctx.translate(400, 307)
    ctx.rotate(-0.25)
    for (let i = 0; i < 52; i++) {
      const t = (i * tau) / 52
      const r = 46 + random() * 19
      if (i < 52 * stage(0, 0.22))
        line(38 * cos(t), 38 * sin(t), r * cos(t), r * sin(t), ink, i % 5 === 0 ? 2 : 0.8)
    }
    mark("Güneş", 0, 0)
    oval(0, 0, 34, 34, ink, 1.5, "", stage(0, 0.13))
    oval(0, 0, 28, 28, red, 1.7, "", stage(0.04, 0.18))

    const names = ["Merkür", "Venüs", "Dünya", "Mars"] as const
    const periods = [88, 224.7, 365.25, 687]
    for (let i = 0; i < 4; i++) {
      const r = [87, 151, 212, 320][i]
      const t = [0.4, 2.78, 4.9, 1.12][i] - (phase * 365.25) / periods[i]
      const x = r * cos(t),
        y = r * 0.68 * sin(t)
      const arc = stage(0.07 + i * 0.135, 0.39 + i * 0.135)
      oval(0, 0, r, r * 0.68, ink, 1.5, "", arc)
      ctx.setLineDash([1, 6])
      oval(0, 0, r + 5, r * 0.68 + 4, pale, 1, "", stage(0.26 + i * 0.135, 0.52 + i * 0.135))
      ctx.setLineDash([])
      if (arc < 1) continue
      const size = [7, 12, 14, 10][i]
      const detail = stage(0.4 + i * 0.135, 0.56 + i * 0.135)
      if (i === 2) line(0, 0, x * detail, y * detail, red, 1.5)
      if (detail < 1) {
        oval(x, y, size, size, ink, 1.5, "", detail)
        continue
      }
      mark(names[i], x, y)
      hatch(x, y, size)
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(0.25)
      if (i === 2) {
        oval(0, 0, 27, 23, ink, 1)
        oval(24, 10, 4, 4, ink, 1, ink)
      }
      const offset = y > 0 ? (i === 2 ? 48 : 33) : i === 2 ? -34 : -20
      ctx.font = "italic 19px Georgia, serif"
      ctx.strokeStyle = "white"
      ctx.lineWidth = 6
      ctx.strokeText(names[i], -25, offset)
      label(names[i], -25, offset, 19, i === 2 ? red : ink)
      ctx.restore()
    }
    ctx.restore()
    ctx.globalAlpha = stage(0.86, 1)
    label("Bir Dünya yılı", 519, 552, 19)
    label("≈ 365 gün", 546, 578, 19, red)
  }
  function neuron() {
    label("neurone · nöron", 40, 60, 25)
    mark("Hücre çekirdeği", 238, 310)
    mark("Miyelin kılıf", 464, 310)
    mark("Akson ucu", 639, 310)
    function branch(x: number, y: number, t: number, len: number, depth: number, start: number) {
      const u = x + cos(t) * len,
        v = y + sin(t) * len
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo((x + u) / 2 + random() * 16 - 8, (y + v) / 2 + random() * 15 - 8, u, v)
      const growth = stage(start, start + 0.038)
      if (growth > 0) {
        ctx.setLineDash([growth * (len + 8), 200])
        pen(ink, depth * 0.23 + 0.9)
        if (depth >= 2) {
          ctx.save()
          ctx.translate(-sin(t) * (depth - 1), cos(t) * (depth - 1))
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(u, v)
          pen(ink, 0.85)
          ctx.restore()
        }
        ctx.setLineDash([])
      }
      if (depth > 0) {
        for (const sign of [-1, 1])
          branch(
            u,
            v,
            t + sign * (0.22 + random() * 0.63),
            len * (0.55 + 0.24 * random()),
            depth - 1,
            start + (sign === 1 ? 0.041 : 0.026),
          )
      } else if (growth === 1) oval(u, v, 1.7, 1.7, ink, 1, ink)
    }
    for (let i = 0; i < 9; i++) branch(238, 310, 0.67 + i * 0.62, 65 + random() * 19, 4, 0.1 + i * 0.046)
    branch(639, 310, -0.43, 43, 3, 0.73)
    branch(639, 310, 0.62, 45, 3, 0.8)
    oval(238, 310, 50, 44, ink, 1.6, "white", stage(0, 0.13))
    oval(238, 310, 45, 40, ink, 0.8, "", stage(0.06, 0.19))
    oval(238, 310, 23, 23, ink, 1.5, "white", stage(0.1, 0.19))
    oval(238, 310, 12, 12, red, 1.5, "", stage(0.14, 0.23))
    for (let i = 0; i < 50; i++) {
      const angle = random() * tau,
        r = 27 + random() * 13
      if (i < 50 * stage(0.6, 0.93)) oval(238 + r * cos(angle), 310 + r * sin(angle), 2, 1, ink, 1)
    }
    const tip = 288 + 352 * stage(0.47, 0.74)
    line(288, 308, tip, 308, ink, 1.5)
    line(288, 312, 288 + 352 * stage(0.55, 0.82), 312, ink, 1.2)
    for (let i = 0; i < 5; i++) {
      const start = 0.56 + i * 0.065
      if (progress < start) break
      const x = 307 + i * 66
      ctx.beginPath()
      ctx.roundRect(x, 293, 54, 34, 13)
      ctx.fillStyle = "white"
      ctx.fill()
      ctx.setLineDash([155 * stage(start, start + 0.07), 250])
      pen()
      ctx.setLineDash([])
      for (let j = 9; j < 50 * stage(start + 0.07, start + 0.16); j += 5) {
        ctx.beginPath()
        ctx.moveTo(x + j, 296)
        ctx.quadraticCurveTo(x + j - 10, 310, x + j, 324)
        pen(ink, 1)
      }
    }
    ctx.globalAlpha = stage(0.78, 1)
    if (phase > 0) {
      const x = 276 + phase * 368
      line(277, 310, x, 310, red, 3)
      oval(x, 310, 8, 8, red, 2, red)
      oval(x, 310, 15, 15, red, 1)
    }
    label("dendrit", 84, 128)
    line(131, 135, 157, 182, ink, 1)
    label("miyelin kılıf", 437, 223)
    line(470, 231, 464, 289, ink, 1)
    label("akson", 504, 400)
    line(522, 379, 501, 317, ink, 1)
    label("uyartı", 404, 476, 21, red)
    line(407, 490, 565, 490, red, 2)
    line(552, 483, 565, 490, red)
    line(552, 497, 565, 490, red)
  }
  function orbitals() {
    const names = ["1s", "2p", "3d"]
    label("orbitale · orbital", 41, 53, 24)
    label(names[orbital], 370, 570, 38, red)
    ctx.save()
    ctx.translate(400, 308)
    ctx.rotate(-0.32)
    mark("Atom çekirdeği", 0, 0)
    mark(orbital === 0 ? "Olasılık bulutu" : "Orbital lobu", 119, 0)
    const count = [1, 2, 4][orbital]
    for (let i = 0; i < count; i++) {
      ctx.save()
      ctx.rotate((i * tau) / count)
      const color = i % 2 ? red : ink
      const r = orbital === 0 ? 169 : 113
      const h = [169, 84, 65][orbital]
      const center = orbital === 0 ? 0 : 119
      for (let j = 0; j < 14; j++) {
        ctx.globalAlpha = 0.28 + j * 0.04
        const t = (j + 1) / 14
        const start = j * 0.039 + i * 0.045
        oval(center, 0, r, h * t, color, 1.2, "", stage(start, start + 0.24))
        oval(center, 0, r * t, h, color, 1.1, "", stage(start + 0.1, start + 0.34))
      }
      ctx.globalAlpha = 0.72
      for (let j = 0; j < 900; j++) {
        const a = random() * tau,
          f = Math.pow(random(), 0.67)
        const px = center + r * f * cos(a),
          py = h * f * sin(a)
        ctx.fillStyle = color
        if (j < 900 * stage(0.48, 1)) ctx.fillRect(px, py, 1.7, 1.7)
      }
      ctx.restore()
    }
    oval(0, 0, 6, 6, ink, 1, ink)
    ctx.restore()
    ctx.globalAlpha = stage(0.8, 1)
    label("çekirdek", 478, 125)
    line(478, 130, 404, 300, ink, 1)
    label("olasılık bulutu", 490, 513, 19)
  }
  function render() {
    if (!page) return
    ctx.save()
    points.length = 0
    paper()
    const draw = [dna, planets, neuron, orbitals][page - 1]
    draw()
    ctx.restore()
    if (progress === 1) inspect(points)
  }
  function illustrate() {
    cancelAnimationFrame(frame)
    inspect([])
    const start = performance.now()
    function trace(now: number) {
      progress = reduced.matches ? 1 : Math.min(1, (now - start) / 3000)
      render()
      if (progress < 1) frame = requestAnimationFrame(trace)
    }
    trace(start)
  }
  function animate(amount: number) {
    cancelAnimationFrame(frame)
    if (page === 3) phase = 0
    const start = phase
    const time = performance.now()
    function step(now: number) {
      const t = reduced.matches ? 1 : Math.min(1, (now - time) / 1500)
      phase = start + amount * (page === 3 ? t : (1 - cos(t * Math.PI)) / 2)
      render()
      if (t < 1) frame = requestAnimationFrame(step)
    }
    step(time)
  }
  function select(index: number) {
    cancelAnimationFrame(frame)
    page = index
    phase = 0
    orbital = 0
    eye.hidden = page !== 0
    canvas.hidden = !page
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === page)))
    hint.textContent = hints[page]
    canvas.setAttribute("aria-label", buttons[index].textContent + " · " + hints[page])
    if (page) illustrate()
    else {
      inspect([
        { x: 367, y: 307, name: "Mercek" },
        { x: 550, y: 307, name: "Retina" },
        { x: 594, y: 481, name: "Buz kristali" },
      ])
    }
  }
  function activate(direction = 1) {
    progress = 1
    if (page === 4) {
      orbital = (orbital + direction + 3) % 3
      hint.textContent = ["1s", "2p", "3d"][orbital] + " orbitalini görüyorsun. Değiştirmek için dokun."
      illustrate()
    } else animate(page === 3 ? 1 : direction * (page === 1 ? Math.PI / 2 : 0.8))
  }
  let origin = 0,
    initial = 0
  canvas.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary) return
    canvas.setPointerCapture(event.pointerId)
    cancelAnimationFrame(frame)
    if (progress < 1) {
      progress = 1
      render()
    }
    origin = event.clientX
    initial = phase
  })
  canvas.addEventListener("pointermove", (event) => {
    if (page > 2 || !canvas.hasPointerCapture(event.pointerId)) return
    phase = initial + ((event.clientX - origin) * tau) / canvas.clientWidth
    render()
  })
  canvas.addEventListener("pointerup", (event) => {
    if (event.isPrimary && (page > 2 || Math.abs(event.clientX - origin) < 5)) activate()
  })
  canvas.addEventListener("keydown", (event) => {
    if (["Enter", " ", "ArrowRight", "ArrowLeft"].includes(event.key)) {
      event.preventDefault()
      activate(event.key === "ArrowLeft" ? -1 : 1)
    }
  })
  buttons.forEach((button, i) =>
    button.addEventListener("click", () => {
      select(i)
      if (i === 0) eye.dispatchEvent(new Event("replay"))
    }),
  )
  root.querySelector<HTMLElement>("[data-choices]")!.hidden = false
  select(0)
}
