import { clamp } from "./model.js"
import { induced, resistors } from "./laws.js"
import { ink, gray, teal, red, blue, tau, fmt } from "./pen.js"

// ---------- Dirençlerin bağlanması ----------
function zigzag([x, y], upright) {
  const points = [[-46, 0], ...Array.from({ length: 8 }, (_, i) => [-32 + i * 9.1, i % 2 ? 14 : -14]), [46, 0]]
  return points.map(([a, b]) => (upright ? [x + b, y + a] : [x + a, y + b]))
}
// Yük taneciklerini kapalı ya da açık bir yol boyunca eşit aralıkla dizer.
function beads(points, offset, gap = 34) {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]))
  const total = lengths.reduce((a, b) => a + b, 0),
    out = []
  for (let d = ((offset % gap) + gap) % gap; d < total; d += gap) {
    let i = 0,
      left = d
    while (left > lengths[i]) left -= lengths[i++]
    const t = left / lengths[i]
    out.push(points[i].map((v, n) => v + (points[i + 1][n] - v) * t))
  }
  return out
}
export const network = {
  tasks: [
    (s) => s.choice === 1 && s.r1 === 2 * s.r2,
    (s) => s.choice === 2 && Math.abs(resistors(2, s.volts, s.r1, s.r2).total - 5) < 1e-9,
    (s) => s.choice === 2 && Math.abs(resistors(2, s.volts, s.r1, s.r2).current - 6) < 1e-9,
  ],
  locked: (s) => (s.choice ? [] : ["r2"]),
  init(s) {
    s.flow = [0, 0, 0]
  },
  tick(s, dt) {
    const { current, i1, i2 } = resistors(s.choice, s.volts, s.r1, s.r2)
    // Hız her akımda orantılı kalır; en büyük akım 24 A'dir.
    ;[current, i1, i2].forEach((i, n) => (s.flow[n] += i * 13 * dt))
  },
  draw(s, { path, dot, label }) {
    const r = resistors(s.choice, s.volts, s.r1, s.r2)
    const parallel = s.choice === 2
    const [l, t, b] = [110, 86, 380]
    const wires = parallel
      ? [
          [[[l, 224], [l, t], [380, t]], 0],
          [[[380, t], [380, b]], 1],
          [[[380, t], [600, t], [600, b], [380, b]], 2],
          [[[380, b], [l, b], [l, 236]], 0],
        ]
      : [[[[l, 224], [l, t], [600, t], [600, b], [l, b], [l, 236]], 0]]
    for (const [points] of wires) path(points, ink, 4)
    const parts = [
      [parallel ? [380, 233] : [s.choice ? 250 : 355, t], "R₁", s.r1, r.u1, r.i1, teal],
      ...(s.choice ? [[parallel ? [600, 233] : [460, t], "R₂", s.r2, r.u2, r.i2, red]] : []),
    ]
    for (const [at] of parts) path(parallel ? [[at[0], at[1] - 46], [at[0], at[1] + 46]] : [[at[0] - 46, at[1]], [at[0] + 46, at[1]]], "white", 9)
    path([[l, 212], [l, 248]], "white", 9)
    path([[l - 36, 212], [l + 36, 212]], ink, 6)
    path([[l - 19, 244], [l + 19, 244]], ink, 9)
    path([[l, 244], [l, 262]], ink, 4)
    label("+", l - 42, 190, red, 25)
    label("−", l - 42, 264, blue, 25)
    label(fmt(s.volts, 0) + " V", l + 62, 229, ink, 21)
    for (const [points, n] of wires)
      for (const p of beads(points, s.flow[n])) {
        const covered = parts.some(([at]) => Math.hypot(p[0] - at[0], p[1] - at[1]) < 52) || (p[0] === l && Math.abs(p[1] - 232) < 34)
        if (!covered) dot(...p, 6, "#e5a50a", "white", 1.5)
      }
    for (const [at, name, ohm, volt, amp, color] of parts) {
      path(zigzag(at, parallel), color, 4)
      const [x, y] = parallel ? [at[0] + 32, at[1] - 24] : [at[0], at[1] - 54]
      const side = parallel ? "left" : "center"
      label(name + " = " + fmt(ohm, 0) + " Ω", x, parallel ? y - 2 : at[1] - 38, color, 20, side)
      label(fmt(volt, 2) + " V", x, parallel ? y + 24 : at[1] + 38, color, 20, side)
      label(fmt(amp, 2) + " A", x, parallel ? y + 50 : at[1] + 64, color, 20, side)
    }
    label("Ana kol " + fmt(r.current, 2) + " A", parallel ? 245 : 355, b - 24, ink, 20)
    return {
      note: [
        "Tek dirençli devre. İkinci direnci seri ya da paralel ekleyip ana kol akımını karşılaştır.",
        "Seri bağlamada akım her yerde aynıdır. Gerilim dirençlerle doğru orantılı paylaşılır.",
        "Paralel bağlamada gerilimler eşittir. Akım kollara ayrılır, küçük dirençten daha büyük akım geçer.",
      ][s.choice],
      reading: "Sarı noktalar akımın yönünü gösterir. Elektronlar ters yönde hareket eder.",
      formula: [
        "I = V/R = " + fmt(s.volts, 0) + "/" + fmt(s.r1, 0) + " = " + fmt(r.current, 2) + " A",
        "R = R₁ + R₂ = " + fmt(s.r1, 0) + " + " + fmt(s.r2, 0) + " = " + fmt(r.total, 2) + " Ω",
        "1/R = 1/R₁ + 1/R₂ = 1/" + fmt(s.r1, 0) + " + 1/" + fmt(s.r2, 0) + " → R = " + fmt(r.total, 2) + " Ω",
      ][s.choice],
      stats: [
        [fmt(r.total, 2) + " Ω", "eşdeğer direnç"],
        [fmt(r.current, 2) + " A", "ana kol akımı"],
        [fmt(r.power) + " W", "toplam güç"],
      ],
    }
  },
}

// ---------- Elektromanyetik indüksiyon ----------
const coil = 400,
  travel = 200, // 10 cm
  centimeter = 20
export const induction = {
  notes: [
    "Mıknatıs dururken bobinden geçen manyetik akı değişmez, gerilim oluşmaz.",
    "Mıknatıs yaklaşırken bobinden geçen akı artar, uzaklaşırken azalır. Gerilim bu yüzden yön değiştirir. Mıknatıs tam ortadayken akı en büyüktür, gerilim bir an sıfır olur.",
  ],
  // Mıknatısı elle hareket ettirmek bir görevdir, sürüklerken de denetlenir.
  handheld: true,
  tasks: [
    (s) => s.held && Math.abs(s.emf) > 0.05,
    (s) => s.choice === 1 && Math.abs(s.emf) > 0.05,
    (s) => s.peak > 3,
  ],
  init(s) {
    s.x = s.from = coil - travel
    s.emf = s.peak = s.clock = s.quiet = s.rate = 0
    s.phase = Math.PI
    s.trace = []
  },
  change(s) {
    s.peak = 0
  },
  select(s) {
    s.peak = 0
  },
  start(s) {
    s.held = false
    s.phase = Math.acos(clamp((s.x - coil) / travel, -1, 1))
    if (s.x < coil) s.phase = tau - s.phase
    s.from = s.x
  },
  pointer(s, x, y, drag, type) {
    if (type === "down") drag.shift = Math.abs(x - s.x) < 90 ? s.x - x : 0
    s.x = clamp(x + drag.shift, coil - travel, coil + travel)
    s.playing = false
    s.live = s.held = true
    s.quiet = 0
  },
  tick(s, dt) {
    if (!dt) return
    if (s.playing) {
      s.phase += ((s.speed * centimeter) / travel) * dt
      s.x = coil + travel * Math.cos(s.phase)
    }
    // Sürükleme olayları kare kare gelmediği için elle hareketin hızı yumuşatılır.
    const speed = (s.x - s.from) / centimeter / 100 / dt
    s.rate = speed
    const emf = (s.choice ? -1 : 1) * induced(s.turns, (s.x - coil) / centimeter / 100, clamp(speed, -2, 2))
    s.emf = s.playing ? emf : s.emf + (emf - s.emf) * 0.35
    s.from = s.x
    s.peak = Math.max(s.peak, Math.abs(s.emf))
    s.clock += dt
    s.trace.push([s.clock, s.emf])
    while (s.trace[0][0] < s.clock - 5) s.trace.shift()
    s.quiet = Math.abs(s.emf) < 0.005 ? s.quiet + dt : 0
    if (!s.playing && s.quiet > 1) s.live = false
  },
  draw(s, { ctx, path, dot, label, arrow, rect, chart }) {
    const y = 138,
      n = 5 + Math.round(s.turns / 100)
    const loops = Array.from({ length: n }, (_, i) => coil + (i - (n - 1) / 2) * 15)
    const half = (from) => {
      for (const x of loops) {
        ctx.beginPath()
        ctx.ellipse(x, y, 13, 62, 0, from, from + Math.PI)
        ctx.strokeStyle = from > 1 ? "#d79a72" : "#b0623a"
        ctx.lineWidth = 5
        ctx.stroke()
      }
    }
    half(Math.PI / 2)
    const [a, b] = s.choice ? ["N", "S"] : ["S", "N"]
    for (const [dx, pole] of [[-70, a], [0, b]]) {
      rect(s.x + dx, y - 22, 70, 44, null, pole === "N" ? red : blue)
      label(pole, s.x + dx + 35, y, "white", 24)
    }
    half(-Math.PI / 2)
    // Bobinin uçları voltmetreye gider.
    const meter = [130, 330]
    path([[loops[0], y + 62], [loops[0], 232], [meter[0] - 24, 232], [meter[0] - 24, 276]], "#b0623a", 3)
    path([[loops.at(-1), y + 62], [loops.at(-1), 246], [meter[0] + 24, 246], [meter[0] + 24, 276]], "#b0623a", 3)
    dot(...meter, 66, "white", ink, 4)
    // Ölçek, ekranda kalan eski izi de kapsar.
    const top = Math.max(s.peak, ...s.trace.map(([, v]) => Math.abs(v)))
    const scale = [1, 2, 5, 10, 20].find((v) => v >= top) ?? 50
    for (let i = -4; i <= 4; i++) {
      const t = (i / 4) * 1.05
      path([[meter[0] + 50 * Math.sin(t), meter[1] - 50 * Math.cos(t)], [meter[0] + 58 * Math.sin(t), meter[1] - 58 * Math.cos(t)]], gray, 2)
    }
    for (const sign of [-1, 1]) label(fmt(sign * scale, 0), meter[0] + sign * 42, meter[1] - 8, gray, 14)
    const t = clamp(s.emf / scale, -1, 1) * 1.05
    arrow([meter[0], meter[1] + 20], [meter[0] + 48 * Math.sin(t), meter[1] - 48 * Math.cos(t)], red, 3, 10)
    label("V", meter[0], meter[1] + 42, ink, 20)
    label(fmt(s.emf, 2) + " V", meter[0], 418, red, 21)
    const start = Math.max(0, s.clock - 5)
    const at = chart([320, 290, 370, 104], [start, start + 5], [-scale, scale], "İndüksiyon gerilimi (V)", { nx: 5, ny: 2, unit: "zaman (s)" })
    if (s.trace.length > 1) path(s.trace.map((p) => at(...p)), red, 3)
    const far = (s.x - coil) / centimeter
    return {
      note: this.notes[s.playing || Math.abs(s.rate) > 0.005 ? 1 : 0],
      reading: "Mıknatısın merkezi bobinin " + (Math.abs(far) < 0.05 ? "tam ortasında." : fmt(Math.abs(far)) + " cm " + (far < 0 ? "solunda." : "sağında.")),
      formula: "ε = −N·ΔΦ/Δt = " + fmt(s.emf, 2) + " V",
      stats: [
        [fmt(s.turns, 0), "sarım"],
        [fmt(s.emf, 2) + " V", "gerilim"],
        [fmt(s.peak, 2) + " V", "en büyük"],
      ],
    }
  },
}
