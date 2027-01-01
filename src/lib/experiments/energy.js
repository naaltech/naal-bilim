import { rad, clamp } from "./model.js"
import { g, phases, fullHeat, heated, springPeriod, pendulumPeriod } from "./laws.js"
import { ink, gray, pale, teal, red, blue, tau, fmt } from "./pen.js"

// ---------- Mekanik enerji ----------
// Pist y = x²/10 parabolüdür. Sürtünme kuvveti sabit ve μmg kabul edilir.
const drag = [0, 0.04, 0.16],
  scale = 22
const level = (x) => (x * x) / 10
export const ramp = {
  tasks: [
    (s) => s.choice === 0 && s.height === 5 && s.top > 9.8,
    (s) => s.seen[s.height]?.size > 1,
    (s) => s.choice === 2 && s.rest,
  ],
  init(s) {
    s.seen = {}
    this.change(s)
  },
  change(s) {
    s.playing = false
    s.x = -Math.sqrt(10 * s.height)
    s.v = s.time = s.top = 0
    s.rest = false
  },
  select(s) {
    this.change(s)
  },
  start(s) {
    if (s.rest) this.change(s)
  },
  tick(s, dt) {
    const mu = drag[s.choice],
      n = Math.ceil(dt / 0.0005),
      h = dt / n
    for (let i = 0; i < n; i++) {
      const rise = s.x / 5,
        length = Math.hypot(1, rise)
      const pull = (-g * rise) / length
      const way = Math.sign(s.v || pull)
      const next = s.v + (pull - mu * g * way) * h
      if (mu && next * way <= 0 && Math.abs(pull) <= mu * g) {
        s.v = 0
        s.rest = true
        s.playing = false
        break
      }
      const from = s.x
      s.v = next
      s.x += (next / length) * h
      s.top = Math.max(s.top, Math.abs(next))
      // Sürtünmesiz pistte dipten geçen kütleler, aynı yükseklik için karşılaştırılır.
      if (!mu && from * s.x <= 0 && from) (s.seen[s.height] ??= new Set()).add(s.mass)
    }
    s.time += dt
  },
  pointer(s, x) {
    s.height = clamp(Math.round(2 * level((x - 262) / scale)) / 2, 1, 10)
    this.change(s)
  },
  draw(s, { path, dot, label, arrow, rect }) {
    const at = (x, out = 0) => {
      const t = Math.atan(x / 5)
      return [262 + x * scale - out * Math.sin(t), 392 - level(x) * scale - out * Math.cos(t)]
    }
    for (let h = 0; h <= 10; h += 2) {
      path([[34, 392 - h * scale], [490, 392 - h * scale]], pale, 1)
      label(h, 24, 392 - h * scale, gray, 17, "right")
    }
    label("m", 24, 140, gray, 17, "right")
    const track = Array.from({ length: 81 }, (_, i) => at(-10.2 + (i * 20.4) / 80))
    path([...track, [486, 404], [38, 404], track[0]], "#eef3f4", 1, "#eef3f4")
    path(track, ink, 5)
    const total = s.mass * g * s.height,
      kinetic = (s.mass * s.v ** 2) / 2,
      potential = s.mass * g * level(s.x)
    const heat = s.choice ? Math.max(0, total - kinetic - potential) : 0
    const size = 11 + s.mass * 0.7,
      ball = at(s.x, size + 3)
    path([[ball[0], ball[1]], [ball[0], 392]], gray, 1.5, null, true)
    if (Math.abs(s.v) > 0.1) {
      const t = Math.atan(s.x / 5),
        length = s.v * 8
      arrow(ball, [ball[0] + length * Math.cos(t), ball[1] - length * Math.sin(t)], red, 4, 13)
    }
    dot(...ball, size, teal)
    const bars = [
      ["Kinetik", kinetic, red],
      ["Potansiyel", potential, teal],
      ["Isı", heat, gray],
    ]
    label("Enerji (J)", 612, 74, ink, 20)
    bars.forEach(([name, value, color], i) => {
      const x = 522 + i * 66,
        height = (264 * value) / total
      rect(x, 128, 48, 264, null, "#eef3f4")
      rect(x, 392 - height, 48, height, null, color)
      label(fmt(value, 0), x + 24, 110, color, 18)
      label(name, x + 24, i === 1 ? 432 : 412, color, 15)
    })
    return {
      note: s.choice
        ? "Sürtünme mekanik enerjiyi azar azar ısıya dönüştürür. Üç sütunun toplamı değişmez."
        : "Top inerken potansiyel enerji kinetik enerjiye, çıkarken kinetik enerji potansiyel enerjiye dönüşür. Toplam değişmez.",
      reading: s.rest ? "Top durdu. Mekanik enerji ısıya dönüştü." : "En büyük sürat " + fmt(s.top) + " m/s",
      formula:
        "½mv² + mgh" + (s.choice ? " + ısı" : "") + " = " + fmt(kinetic, 0) + " + " + fmt(potential, 0) + (s.choice ? " + " + fmt(heat, 0) : "") + " = " + fmt(total, 0) + " J",
      stats: [
        [fmt(Math.abs(s.v)) + " m/s", "sürat"],
        [fmt(level(s.x)) + " m", "yükseklik"],
        [fmt(total, 0) + " J", "toplam enerji"],
      ],
    }
  },
}

// ---------- Isınma ve hâl değişimi ----------
const faster = 40
const spread = (i, n) => {
  const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453
  return v - Math.floor(v)
}
const bounceIn = (v) => Math.abs(((((v % 2) + 2) % 2) + 1) % 2 - 1)
const grains = Array.from({ length: 48 }, (_, i) => {
  const [a, b, c, d] = [1, 2, 3, 4].map((n) => spread(i + 1, n))
  const col = i % 8,
    row = Math.floor(i / 8)
  return (clock, heat) => {
    const shake = 1.2 + heat * 2
    return [
      [72 + col * 22 + shake * Math.sin(clock * 9 + a * 20), 318 - row * 22 + shake * Math.cos(clock * 8 + b * 20)],
      [50 + 200 * bounceIn(a * 2 + clock * 0.13 * (c - 0.5)) , 324 - 84 * bounceIn(b * 2 + clock * 0.16 * (d - 0.5)) + 2 * Math.sin(clock * 5 + a * 9)],
      [50 + 200 * bounceIn(a * 2 + clock * (0.5 + c)), 324 - 250 * bounceIn(b * 2 + clock * (0.45 + d))],
    ]
  }
})
const heatOf = (s) => {
  const used = (s.time * 60 * s.power) / s.mass
  return s.choice ? fullHeat - used : used
}
const minutes = (s) => (fullHeat * s.mass) / s.power / 60
export const heating = {
  notes: [
    "Madde tek hâldeyken ısı aldıkça ısınır. Öz ısısı büyük olan hâlde sıcaklık daha yavaş değişir.",
    "Madde tek hâldeyken ısı verdikçe soğur. Öz ısısı büyük olan hâlde sıcaklık daha yavaş değişir.",
    "Hâl değişirken sıcaklık sabit kalır. Alınan ısı, tanecikleri bir arada tutan çekimi yenmeye harcanır.",
    "Hâl değişirken sıcaklık sabit kalır. Tanecikler düzenli yapıya bağlanırken dışarı ısı verir. Su donarken hacmi artar.",
    "Hâl değişirken sıcaklık sabit kalır. Tanecikler birbirine yaklaşırken dışarı ısı verir.",
  ],
  tasks: [
    (s) => s.choice === 0 && heated(heatOf(s)).stage === 2,
    (s) => heated(heatOf(s)).stage === 3,
    (s) => s.choice === 0 && heated(heatOf(s)).stage === 4 && s.time <= 5,
  ],
  init(s) {
    s.clock = 0
  },
  change(s) {
    s.playing = false
    s.time = 0
  },
  select(s) {
    this.change(s)
  },
  start(s) {
    if (s.time >= minutes(s)) s.time = 0
  },
  tick(s, dt) {
    s.clock += dt
    s.time = Math.min(minutes(s), s.time + (dt * faster) / 60)
    if (s.time >= minutes(s)) s.playing = false
  },
  pointer(s, x) {
    if (x < 300) return
    s.time = clamp((x - 372) / 318, 0, 1) * minutes(s)
    s.playing = false
  },
  draw(s, { path, dot, label, arrow, rect, chart }) {
    const { stage, part, temperature } = heated(heatOf(s)),
      phase = phases[stage]
    rect(36, 60, 228, 280, null, "#f4f9fb")
    path([[36, 60], [36, 340], [264, 340], [264, 60]], ink, 4)
    grains.forEach((grain, i) => {
      const places = grain(s.clock, (temperature + 20) / 140)
      // Hâl değişirken tanecikler sırayla yeni düzene geçer.
      const from = [0, 0, 1, 1, 2][stage]
      const blend = phase.l ? clamp(part * 48 - i, 0, 1) : 0
      const [p, q] = [places[from], places[Math.min(2, from + 1)]]
      dot(p[0] + (q[0] - p[0]) * blend, p[1] + (q[1] - p[1]) * blend, 8, blue, "white", 1.5)
    })
    label(["Katı", "Katı + sıvı", "Sıvı", "Sıvı + gaz", "Gaz"][stage], 150, 34, blue, 22)
    const tone = s.choice ? blue : red
    for (let i = 0; i < 5; i++) {
      const x = 70 + i * 40,
        flame = s.playing ? 5 * Math.sin(s.clock * 9 + i * 2) : 0
      if (s.choice) {
        arrow([x, 350], [x, 388 + flame / 2], tone, 3, 11)
        continue
      }
      path([[x - 9, 384], [x - 5, 366 - flame], [x, 354 - flame], [x + 5, 366 - flame], [x + 9, 384]], tone, 2, "#f7e1da")
    }
    label(s.choice ? "ısı veriyor" : "ısı alıyor", 150, 410, tone, 19)
    const end = minutes(s),
      at = chart([372, 60, 318, 290], [0, end], [-20, 120], "Sıcaklık (°C)", { nx: 5, ny: 7, unit: "zaman (dk)" })
    let sum = 0
    const corners = [[0, -20], ...phases.map((p) => [(sum += p.heat), p.to])]
    const line = corners.map(([h, t]) => [s.choice ? end * (1 - h / fullHeat) : (end * h) / fullHeat, t])
    if (s.choice) line.reverse()
    path(line.map((p) => at(...p)), red, 2, null, true)
    const now = [s.time, temperature]
    path([...line.filter(([t]) => t < s.time), now].map((p) => at(...p)), red, 4)
    dot(...at(...now), 8, red)
    const joules = (phase.heat * part * s.mass) / 1000
    return {
      note: this.notes[phase.l ? (s.choice ? (stage === 1 ? 3 : 4) : 2) : s.choice],
      reading: (s.choice ? ["Buz soğuyor", "Su donuyor", "Su soğuyor", "Buhar yoğuşuyor", "Su buharı soğuyor"][stage] : phase.name) + ". Gösterim 40 kat hızlıdır.",
      formula: phase.l
        ? "Q = m·L = " + fmt(s.mass, 0) + " g · " + fmt(phase.l, 0) + " J/g = " + fmt((s.mass * phase.l) / 1000) + " kJ"
        : "Q = m·c·ΔT, " + "c = " + fmt(phase.c, 2) + " J/g°C → " + fmt(s.choice ? (phase.heat * s.mass) / 1000 - joules : joules) + " kJ",
      stats: [
        [fmt(temperature) + " °C", "sıcaklık"],
        [fmt(s.time) + " dk", "süre"],
        [fmt((s.time * 60 * s.power) / 1000, 0) + " kJ", s.choice ? "verilen ısı" : "alınan ısı"],
      ],
    }
  },
}

// ---------- Yay sarkacı ve basit sarkaç ----------
const windowed = 5
const swing = (s) => (s.choice ? pendulumPeriod(s.length) : springPeriod(s.mass, s.k))
export const pendulum = {
  tasks: [
    (s) => s.choice === 0 && s.mass === 4 && s.k === 40,
    (s) => s.choice === 1 && Math.abs(swing(s) - 2) < 0.02,
    (s) => s.choice === 1 && s.mass !== 1 && s.time > 0,
  ],
  locked: (s) => (s.choice ? ["k"] : ["length"]),
  change(s) {
    s.time = 0
  },
  select(s) {
    s.time = 0
  },
  tick(s, dt) {
    s.time += dt
  },
  draw(s, { path, dot, label, rect, chart }) {
    const period = swing(s),
      peak = s.choice ? 12 : 10
    const move = (t) => peak * Math.cos((tau * t) / period)
    const size = 13 + s.mass * 3.4
    path([[50, 42], [270, 42]], ink, 6)
    for (let x = 56; x <= 266; x += 15) path([[x, 40], [x + 9, 28]], gray, 2)
    if (s.choice) {
      const t = move(s.time) * rad,
        length = 60 + s.length * 130
      const ball = [160 + length * Math.sin(t), 42 + length * Math.cos(t)]
      path([[160, 42], [160, 62 + length + size]], gray, 1.5, null, true)
      path([[160, 42], ball], ink, 3)
      dot(160, 42, 5, ink)
      dot(...ball, size, teal)
      label(fmt(s.mass) + " kg", ball[0] + size + 10, ball[1], teal, 20, "left")
      label(fmt(s.length, 2) + " m", 160 + (length / 2) * Math.sin(t) + 40, 42 + length / 2, gray, 19)
    } else {
      // Grafikteki gibi denge konumunun üstü artıdır.
      const y = 214 - move(s.time) * 6
      const coils = 16,
        from = 62,
        to = y - size - 8
      path([[160, 42], [160, from], ...Array.from({ length: coils }, (_, i) => [160 + (i % 2 ? 20 : -20), from + ((i + 0.5) * (to - from)) / coils]), [160, to], [160, y - size]], ink, 3)
      path([[70, 214], [126, 214]], gray, 1.5, null, true)
      label("denge", 62, 214, gray, 17, "right")
      label(fmt(s.mass) + " kg", 170 + size, y, teal, 20, "left")
      rect(160 - size, y - size, 2 * size, 2 * size, "white", teal)
      label(fmt(s.k, 0) + " N/m", 200, 128, gray, 19, "left")
    }
    const start = Math.max(0, s.time - windowed)
    const at = chart([380, 74, 310, 264], [start, start + windowed], [-peak * 1.25, peak * 1.6], s.choice ? "Açı (°)" : "Uzanım (cm)", { nx: 5, ny: 5, unit: "zaman (s)" })
    const points = (to) => {
      const n = Math.ceil((Math.max(0, to - start) / period) * 40) + 1
      return Array.from({ length: n + 1 }, (_, i) => start + ((to - start) * i) / n).map((t) => at(t, move(t)))
    }
    path(points(start + windowed), red, 1.6, null, true)
    path(points(s.time), red, 4)
    // İki tepe arası bir periyottur.
    const first = Math.ceil(start / period - 1e-9) * period
    if (first + period <= start + windowed) {
      const [a, y] = at(first, peak * 1.18),
        [b] = at(first + period, 0)
      path([[a, y], [b, y]], blue, 2)
      for (const x of [a, b]) path([[x, y - 7], [x, y + 7]], blue, 2)
      if (b - a > 34) label("T", (a + b) / 2, y - 13, blue, 19)
    }
    dot(...at(s.time, move(s.time)), 7, red)
    return {
      note: s.choice
        ? "Küçük açılarda periyot yalnız ipin uzunluğuna ve yer çekimi ivmesine bağlıdır. Kütle etkilemez."
        : "Kütle büyüdükçe periyot uzar, yay sertleştikçe kısalır. Periyot genliğe bağlı değildir.",
      reading: "Uzanım " + fmt(move(s.time)) + (s.choice ? "°" : " cm"),
      formula: s.choice
        ? "T = 2π√(L/g) = 2π√(" + fmt(s.length, 2) + "/9,81) = " + fmt(period, 2) + " s"
        : "T = 2π√(m/k) = 2π√(" + fmt(s.mass) + "/" + fmt(s.k, 0) + ") = " + fmt(period, 2) + " s",
      stats: [
        [fmt(period, 2) + " s", "periyot"],
        [fmt(1 / period, 2) + " Hz", "frekans"],
        [fmt(peak, 0) + (s.choice ? "°" : " cm"), "genlik"],
      ],
    }
  },
}
