import { rad, clamp } from "./model.js"
import { motion, resultant, incline, collide, circular, torque, g } from "./laws.js"
import { ink, gray, pale, teal, red, blue, tau, fmt, nice } from "./pen.js"

const near = (a, b, d = 1e-6) => Math.abs(a - b) < d
const signed = (v, d) => (v < 0 ? "(" + fmt(v, d) + ")" : fmt(v, d))

// ---------- Vektörler ----------
const unit = 38,
  root = [236, 322],
  lane = 44 // aynı doğrultudaki oklar üst üste binmesin diye bu kadar arayla çizilir
const flat = (s) => s.angle % 180 === 0
export const vectors = {
  tasks: [
    (s) => near(s.b, 4) && near(s.a, 3) && s.angle === 90,
    (s) => s.angle === 180 && near(s.a, s.b),
    (s) => s.angle === 0 && near(resultant(s.a, s.b, 0), 10),
  ],
  pointer(s, x, y, drag, type) {
    if (type === "down") drag.lift = flat(s) && Math.abs(root[1] - lane - y) < lane / 2 ? lane : 0
    // Uç uca ekleme çiziminde B, A'nın ucundan başlar.
    const dx = (x - root[0]) / unit - (s.choice ? 0 : s.a),
      dy = (root[1] - drag.lift - y) / unit
    s.b = clamp(Math.round(Math.hypot(dx, dy) * 2) / 2, 1, 6)
    s.angle = clamp(Math.round(Math.atan2(Math.max(0, dy), dx) / rad / 5) * 5, 0, 180)
  },
  draw(s, { path, dot, arrow, label, grid }) {
    const at = (x, y) => [root[0] + x * unit, root[1] - y * unit]
    const bx = s.b * Math.cos(s.angle * rad),
      by = s.b * Math.sin(s.angle * rad)
    const r = resultant(s.a, s.b, s.angle),
      turn = Math.atan2(by, s.a + bx) / rad
    grid(root[0] - 6 * unit, root[1] - 8 * unit, 18 * unit, 10 * unit, unit)
    const a = at(s.a, 0),
      b = at(bx, by),
      c = at(s.a + bx, by),
      o = at(0, 0)
    const up = ([x, y], n) => [x, y - n * lane]
    if (flat(s)) {
      const [from, to] = s.choice ? [o, b] : [a, c]
      path([from, up(from, 1)], gray, 1.5, null, true)
      arrow(up(from, 1), up(to, 1), blue, 5, 18)
      label("B", (from[0] + to[0]) / 2, from[1] - lane - 19, blue, 23)
      if (r > 0.05) {
        path([o, up(o, 2)], gray, 1.5, null, true)
        path([up(to, 1), up(c, 2)], gray, 1.5, null, true)
        arrow(up(o, 2), up(c, 2), red, 6, Math.min(20, r * 20))
        label("R", (o[0] + c[0]) / 2, o[1] - 2 * lane - 20, red, 23)
      }
    } else if (s.choice) {
      path([a, c], gray, 2, null, true)
      path([b, c], gray, 2, null, true)
      arrow(o, b, blue, 5, 18)
    } else {
      path([a, at(s.a + 1.6, 0)], gray, 1.5, null, true)
      arrow(a, c, blue, 5, 18)
    }
    arrow(o, a, teal, 5, 18)
    if (!flat(s)) arrow(o, c, red, 6, Math.min(20, r * 20))
    dot(...o, 6, ink)
    const from = s.choice ? o : a
    if (!flat(s)) path(
      Array.from({ length: 31 }, (_, i) => [
        from[0] + 34 * Math.cos((s.angle * rad * i) / 30),
        from[1] - 34 * Math.sin((s.angle * rad * i) / 30),
      ]),
      gray,
      2,
    )
    label("A", (o[0] + a[0]) / 2, o[1] + 24, teal, 23)
    const middle = s.choice ? [(o[0] + b[0]) / 2, (o[1] + b[1]) / 2] : [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]
    const side = s.choice ? -1 : 1
    if (!flat(s)) {
      label("B", middle[0] + side * 24 * Math.sin(s.angle * rad), middle[1] + side * 24 * Math.cos(s.angle * rad), blue, 23)
      label("R", (o[0] + c[0]) / 2 - side * 24 * Math.sin(turn * rad), (o[1] + c[1]) / 2 - (turn > 1 && turn < 179 ? side * 24 * Math.cos(turn * rad) : 26), red, 23)
    }
    return {
      note: s.choice
        ? "İki vektörü aynı noktadan başlat ve paralelkenarı tamamla. Köşegen bileşkeyi verir."
        : "B’nin başlangıcını A’nın ucuna taşı. İlk başlangıçtan son uca çizilen ok bileşkedir.",
      reading:
        (r > 0.05 ? "R, A ile " + fmt(Math.abs(turn)) + "° açı yapar." : "İki kuvvet birbirini dengeler.") +
        (flat(s) ? " Oklar aynı doğrultudadır, üst üste binmesin diye kaydırılarak çizildi." : ""),
      formula: "R = √(A² + B² + 2AB·cos θ) = " + fmt(r, 2) + " N",
      stats: [
        [fmt(s.a) + " N", "A"],
        [fmt(s.b) + " N", "B"],
        [fmt(r, 2) + " N", "bileşke"],
      ],
    }
  },
}

// ---------- Hareket grafikleri ----------
const span = 8,
  accelerations = [0, 2, -2]
function bounds(values) {
  const low = Math.min(0, ...values),
    high = Math.max(0, ...values)
  const step = nice(high - low || 1, 4)
  return [Math.floor(low / step + 1e-6) * step, Math.ceil(high / step - 1e-6) * step || step]
}
const panels = [0, 1, 2].map((i) => [62 + i * 234, 190, 178, 196])
export const graphs = {
  tasks: [
    (s) => s.a === 0 && near(s.v0, 10) && near(s.time, span),
    (s) => s.v0 > 0 && s.a < 0 && s.time > -s.v0 / s.a + 0.2,
    (s) => s.v0 === 0 && near(s.time, span) && near(motion(0, s.a, span).x, 64),
  ],
  change(s) {
    // Duran araç eksi ivmeyle yavaşlamaz, geriye doğru hızlanır.
    s.choice = s.a < 0 && !s.v0 ? -1 : accelerations.indexOf(s.a)
    s.playing = false
    s.time = 0
  },
  init(s) {
    this.change(s)
  },
  select(s, i) {
    s.a = accelerations[i]
    if (i === 2 && !s.v0) s.v0 = 10
    this.change(s)
  },
  start(s) {
    if (s.time >= span) s.time = 0
  },
  tick(s, dt) {
    s.time = Math.min(span, s.time + dt)
    if (s.time >= span) s.playing = false
  },
  pointer(s, x) {
    const panel = panels.find(([a, , w]) => x > a - 22 && x < a + w + 22)
    if (!panel) return
    s.time = clamp(((x - panel[0]) / panel[2]) * span, 0, span)
    s.playing = false
  },
  draw(s, { ctx, path, dot, label, arrow, rect, chart }) {
    const points = Array.from({ length: 81 }, (_, i) => (i * span) / 80)
    const xs = bounds(points.map((t) => motion(s.v0, s.a, t).x)),
      vs = bounds([s.v0, s.v0 + s.a * span])
    const now = motion(s.v0, s.a, s.time)
    // Yol, arabanın gittiği en uzak iki noktayı gösterecek kadar uzundur.
    const road = (x) => 60 + ((x - xs[0]) / (xs[1] - xs[0])) * 600
    path([[30, 104], [690, 104]], ink, 3)
    const step = nice(xs[1] - xs[0], 8)
    for (let i = Math.ceil(xs[0] / step); i * step <= xs[1] + 1e-6; i++) {
      path([[road(i * step), 104], [road(i * step), 112]], ink, 2)
      label(fmt(i * step), road(i * step), 126, gray, 16)
    }
    label("m", 700, 126, gray, 16)
    const car = road(now.x)
    rect(car - 27, 68, 54, 22, null, teal)
    path([[car - 15, 68], [car - 9, 52], [car + 11, 52], [car + 17, 68]], teal, 2, teal)
    for (const dx of [-15, 15]) dot(car + dx, 94, 8, ink)
    if (Math.abs(now.v) > 0.05) {
      const length = Math.sign(now.v) * (26 + Math.abs(now.v) * 2)
      arrow([car, 30], [clamp(car + length, 14, 706), 30], red, 4, 13)
    }
    const all = [
      ["Konum (m)", xs, (t) => motion(s.v0, s.a, t).x, teal],
      ["Hız (m/s)", vs, (t) => motion(s.v0, s.a, t).v, red],
      ["İvme (m/s²)", [-4, 4], () => s.a, blue],
    ]
    all.forEach(([title, range, f, color], i) => {
      const at = chart(panels[i], [0, span], range, title, { unit: i === 1 ? "zaman (s)" : "" })
      const done = points.filter((t) => t < s.time).concat(s.time)
      if (i === 1) {
        // Eğrinin altında kalan alan yer değiştirmedir.
        ctx.globalAlpha = 0.16
        path([at(0, 0), ...done.map((t) => at(t, f(t))), at(s.time, 0)], red, 0.01, red)
        ctx.globalAlpha = 1
      }
      path(points.map((t) => at(t, f(t))), color, 2, null, true)
      path(done.map((t) => at(t, f(t))), color, 4)
      dot(...at(s.time, f(s.time)), 7, color)
    })
    return {
      note: "Konum grafiğinin eğimi hızı, hız grafiğinin eğimi ivmeyi verir. Hız grafiğinin altındaki boyalı alan yer değiştirmedir.",
      reading: near(now.v, 0, 0.05) ? "Araç bu anda duruyor." : now.v < 0 ? "Araç geri gidiyor." : "Araç ileri gidiyor.",
      formula: "x = v₀t + ½at² = " + fmt(s.v0) + "·" + fmt(s.time) + " + ½·" + signed(s.a) + "·" + fmt(s.time) + "² = " + fmt(now.x) + " m",
      stats: [
        [fmt(s.time) + " s", "zaman"],
        [fmt(now.x) + " m", "konum"],
        [fmt(now.v) + " m/s", "hız"],
      ],
    }
  },
}

// ---------- Eğik düzlem ve sürtünme ----------
const surfaces = [0, 0.3, 0.7],
  slide = 4
const slideTime = (s) => {
  const { a } = incline(s.angle, s.mu, s.mass)
  return a ? Math.sqrt((2 * slide) / a) : 0
}
export const slope = {
  tasks: [
    (s) => near(s.mu, 0.3) && s.angle === 17,
    (s) => near(s.mu, 0) && s.angle === 30,
    (s) => s.mass !== 2 && s.time > 0,
  ],
  change(s) {
    s.choice = surfaces.findIndex((mu) => near(mu, s.mu))
    s.playing = false
    s.time = 0
  },
  init(s) {
    this.change(s)
  },
  select(s, i) {
    s.mu = surfaces[i]
    this.change(s)
  },
  start(s) {
    if (s.time >= slideTime(s)) s.time = 0
    if (!slideTime(s)) s.playing = false
  },
  tick(s, dt) {
    const end = slideTime(s)
    s.time = Math.min(end, s.time + dt)
    if (s.time >= end) s.playing = false
  },
  draw(s, { path, label, arrow, rect }) {
    const { weight, normal, pull, friction, a, moves, limit } = incline(s.angle, s.mu, s.mass)
    // Dik düzlemler çizim alanına sığsın diye küçültülür.
    const t = s.angle * rad,
      scale = Math.min(84, 285 / (5 * Math.sin(t) + 0.01))
    const foot = [250, 388],
      up = ([along, out]) => [
        foot[0] + along * Math.cos(t) - out * Math.sin(t),
        foot[1] - along * Math.sin(t) - out * Math.cos(t),
      ]
    const top = up([5 * scale, 0])
    path([foot, top, [top[0], foot[1]], foot], ink, 3, "#eef3f4")
    path([[40, 388], [690, 388]], ink, 2)
    path(
      Array.from({ length: 21 }, (_, i) => [foot[0] + 62 * Math.cos((t * i) / 20), foot[1] - 62 * Math.sin((t * i) / 20)]),
      gray,
      2,
    )
    if (s.angle) label(s.angle + "°", foot[0] + 88 * Math.cos(t / 2), foot[1] - 88 * Math.sin(t / 2) - 2, gray, 18)
    const moved = Math.min(slide, (a * s.time ** 2) / 2)
    const along = (4.55 - moved) * scale
    path([[along - 34, 0], [along + 34, 0], [along + 34, 46], [along - 34, 46]].map(up).concat([up([along - 34, 0])]), teal, 3, "#d9efed")
    // Cisim en alttayken de ağırlık oku çizimin içinde kalır.
    const full = Math.min(118, 424 - up([(4.55 - slide) * scale, 23])[1])
    const center = up([along, 23]),
      size = full / weight
    const to = (x, out) => {
      const [px, py] = up([along + x, 23 + out])
      return [px, py]
    }
    // Ağırlığın düzleme paralel ve dik bileşenleri kesikli çizilir.
    const parallel = to(-pull * size, 0),
      straight = to(0, -normal * size)
    const g1 = [center[0], center[1] + full]
    if (s.angle) {
      path([center, parallel], gray, 2, null, true)
      path([center, straight], gray, 2, null, true)
      path([parallel, g1, straight], pale, 2, null, true)
    }
    arrow(center, g1, red, 4, 14)
    label("mg", g1[0] + 26, g1[1] - 4, red, 20)
    const n = to(0, normal * size)
    arrow(center, n, blue, 4, 14)
    label("N", n[0] - 4, n[1] - 16, blue, 20)
    if (friction > 0.01) {
      const f = to(friction * size + 34, 0)
      arrow(to(34, 0), f, teal, 4, 12)
      label("f", f[0] + 20, f[1] - 8, teal, 20)
    }
    // Kuvvetlerin büyüklükleri sağda sütun olarak karşılaştırılır.
    const bars = [
      ["mg·sin θ", pull, gray],
      ["En büyük sürtünme", limit, teal],
    ]
    bars.forEach(([name, value, color], i) => {
      const y = 34 + i * 52
      label(name, 40, y, color, 18, "left")
      rect(40, y + 13, 190, 12, null, "#eef3f4")
      rect(40, y + 13, 190 * Math.min(1, value / weight), 12, null, color)
      label(fmt(value) + " N", 240, y + 19, color, 18, "left")
    })
    return {
      note: moves
        ? "Ağırlığın düzleme paralel bileşeni sürtünmeden büyük. Cisim hızlanarak kayar."
        : s.angle
          ? "Sürtünme, ağırlığın paralel bileşenini dengeliyor. Cisim durur."
          : "Yüzey yatayken ağırlığın yüzeye paralel bileşeni yoktur, sürtünme kuvveti de sıfırdır. Cisim durur.",
      reading: moves ? "" : "Cisim kaymıyor. Açıyı artır ya da sürtünmeyi azalt.",
      measurements: moves ? [
        ["Süre (s)", s.time],
        ["Hız (m/s)", a * s.time],
        ["Yol (m)", moved],
      ] : null,
      formula: moves
        ? "a = g(sin θ − μ·cos θ) = " + fmt(a, 2) + " m/s²"
        : "mg·sin θ = " + fmt(pull) + " N ≤ μN = " + fmt(limit) + " N",
      stats: [
        [fmt(normal) + " N", "normal kuvvet"],
        [fmt(friction) + " N", "sürtünme"],
        [fmt(a, 2) + " m/s²", "ivme"],
      ],
    }
  },
}

// ---------- Düzgün çembersel hareket ----------
const meter = 38
export const orbiting = {
  tasks: [
    (s) => s.choice === 1 && s.flown > 1,
    (s) => near(circular(s.mass, s.speed, s.radius).force, 100, 0.5),
    (s) => near(s.radius, 4) && s.speed === 4 && s.mass === 2,
  ],
  init(s) {
    s.turn = 0.6
    s.flown = 0
  },
  change(s) {
    s.flown = 0
    s.choice = 0
  },
  select(s, i) {
    s.flown = 0
    s.playing = true
    if (!i) s.turn = s.turn % tau
  },
  start(s) {
    if (s.flown * meter > 420) this.change(s)
  },
  tick(s, dt) {
    if (!s.choice) s.turn = (s.turn + (s.speed / s.radius) * dt) % tau
    else {
      s.flown += s.speed * dt
      if (s.flown * meter > 420) s.playing = false
    }
  },
  draw(s, { ctx, path, dot, label, arrow }) {
    const { a, force, period } = circular(s.mass, s.speed, s.radius)
    const [cx, cy] = [360, 224],
      r = s.radius * meter
    const c = Math.cos(s.turn),
      d = Math.sin(s.turn)
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, tau)
    ctx.setLineDash([7, 6])
    ctx.strokeStyle = gray
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.setLineDash([])
    const edge = [cx + r * c, cy - r * d]
    const go = (length) => [edge[0] - length * d, edge[1] - length * c]
    const body = s.choice ? go(s.flown * meter) : edge
    const size = 9 + s.mass * 0.5
    if (s.choice) {
      path([edge, body], teal, 3, null, true)
      path([[cx, cy], [cx + r * 0.45 * c, cy - r * 0.45 * d]], ink, 3)
      dot(...edge, 4, gray)
    } else path([[cx, cy], body], ink, 3)
    dot(cx, cy, 8, ink)
    label("r", cx + (r / 2) * c - 16 * d, cy - (r / 2) * d - 16 * c, ink, 21)
    const v = 34 + s.speed * 9
    const tip = [body[0] - v * d, body[1] - v * c]
    arrow(body, tip, teal, 5, 15)
    label("v", tip[0] - 16 * d, tip[1] - 16 * c, teal, 22)
    if (!s.choice) {
      // Kuvvet oku yarıçapı aşmaz; büyüklüğü sayıyla okunur.
      const f = Math.min(r - 9, size + 18 + 14 * Math.sqrt(force))
      const end = [body[0] - f * c, body[1] + f * d]
      arrow([body[0] - size * c, body[1] + size * d], end, red, 5, Math.min(15, (f - size) * 0.7))
      label("F", (body[0] + end[0]) / 2 + 18 * d, (body[1] + end[1]) / 2 + 18 * c, red, 22)
    }
    dot(...body, size, teal)
    return {
      note: s.choice
        ? "İp kopunca merkezcil kuvvet kalmaz. Cisim çembere teğet doğrultuda sabit hızla gider."
        : "Sürat sabittir ama hızın yönü sürekli değişir. Bu değişimi merkeze yönelen ip gerilmesi sağlar.",
      reading: s.choice ? "Cisme net kuvvet etki etmez, ivmesi sıfırdır." : "Merkezcil ivme " + fmt(a, 2) + " m/s²",
      formula: s.choice
        ? "F = 0 → hız vektörü değişmez"
        : "F = mv²/r = " + fmt(s.mass) + "·" + fmt(s.speed) + "²/" + fmt(s.radius) + " = " + fmt(force) + " N",
      stats: [
        [s.choice ? "—" : fmt(period, 2) + " s", "periyot"],
        [s.choice ? "—" : fmt(1 / period, 2) + " Hz", "frekans"],
        [s.choice ? "0 N" : fmt(force) + " N", "merkezcil kuvvet"],
      ],
    }
  },
}

// ---------- Tork ve denge ----------
const reach = 140,
  ratios = [1, 2, 3]
const netTorque = (s) => torque(s.right, s.farRight) - torque(s.left, s.farLeft)
const tilt = (s) => clamp(netTorque(s) / 40, -11, 11)
export const balance = {
  tasks: [
    (s) => s.left !== s.right && near(netTorque(s), 0),
    (s) => s.right < s.left && netTorque(s) > 1,
    (s) => near(torque(s.left, s.farLeft), 20 * g) && near(netTorque(s), 0),
  ],
  init(s) {
    this.change(s)
    s.lean = tilt(s)
    s.live = false
  },
  change(s) {
    s.choice = ratios.findIndex((ratio) => s.right === ratio * s.left)
    s.live = true
  },
  select(s, i) {
    s.left = 20
    s.right = 20 * ratios[i]
    this.change(s)
  },
  tick(s, dt) {
    const gap = tilt(s) - s.lean
    if (s.calm || Math.abs(gap) < 0.02) {
      s.lean = tilt(s)
      s.live = false
    } else s.lean += gap * Math.min(1, dt * 5)
  },
  pointer(s, x, y, drag, type) {
    if (type === "down") drag.side = x < 360 ? "farLeft" : "farRight"
    s[drag.side] = clamp(Math.round((Math.abs(x - 360) * (x < 360 === (drag.side === "farLeft") ? 1 : 0)) / reach / 0.1) / 10, 0.3, 2)
    this.change(s)
  },
  draw(s, { path, dot, label, arrow, rect }) {
    const t = s.lean * rad,
      pivot = [360, 284]
    const at = (along, out = 0) => [
      pivot[0] + along * Math.cos(t) + out * Math.sin(t),
      pivot[1] + along * Math.sin(t) - out * Math.cos(t),
    ]
    path([[40, 376], [680, 376]], ink, 2)
    path([pivot, [322, 376], [398, 376], pivot], ink, 3, "#eef3f4")
    path([at(-2.2 * reach, 5), at(2.2 * reach, 5)], ink, 11)
    for (let i = -20; i <= 20; i += 5) if (i) path([at((i / 10) * reach, 1), at((i / 10) * reach, 9)], "white", 2)
    dot(...pivot, 7, "white", ink, 3)
    const sides = [
      [-1, s.left, s.farLeft, teal],
      [1, s.right, s.farRight, red],
    ]
    for (const [sign, mass, far, color] of sides) {
      const size = 30 + mass * 0.42,
        x = sign * far * reach
      path(
        [[x - size / 2, 11], [x + size / 2, 11], [x + size / 2, 11 + size], [x - size / 2, 11 + size], [x - size / 2, 11]].map((p) => at(...p)),
        color,
        2,
        color,
      )
      label(fmt(mass) + " kg", ...at(x, 11 + size / 2), "white", Math.min(19, size / 2.9))
      const foot = at(x, -2)
      arrow(foot, [foot[0], foot[1] + 26 + mass * 0.55], color, 4, 12)
      // Kuvvet kolu kalasın altında ölçülür.
      path([[360, 404], [360 + x, 404]], color, 2)
      for (const end of [360, 360 + x]) path([[end, 397], [end, 411]], color, 2)
      // Kısa kolun yazısı dışa alınır, iki taraf birbirine değmez.
      if (far < 0.6) label(fmt(far) + " m", 360 + x + sign * 10, 404, color, 19, sign < 0 ? "right" : "left")
      else label(fmt(far) + " m", 360 + x / 2, 427, color, 19)
    }
    const l = torque(s.left, s.farLeft),
      r = torque(s.right, s.farRight),
      most = Math.max(l, r)
    rect(360 - (240 * l) / most, 34, (240 * l) / most, 16, null, teal)
    rect(360, 34, (240 * r) / most, 16, null, red)
    path([[360, 26], [360, 58]], ink, 3)
    label("Sol tork " + fmt(l, 0) + " N·m", 340, 76, teal, 19, "right")
    label("Sağ tork " + fmt(r, 0) + " N·m", 380, 76, red, 19, "left")
    const even = near(l, r)
    return {
      note: even
        ? "İki tork eşit büyüklükte ve zıt yönlüdür. Kalas dengede kalır."
        : "Torku büyük olan taraf aşağı iner. Ağır cisim desteğe yaklaşınca torku azalır.",
      reading: even ? "Net tork sıfır." : "Kalas " + (r > l ? "saat yönünde" : "saat yönünün tersine") + " döner.",
      formula: "m₁g·d₁ = " + fmt(l, 0) + " N·m " + (even ? "=" : l < r ? "<" : ">") + " m₂g·d₂ = " + fmt(r, 0) + " N·m",
      stats: [
        [fmt(l, 0) + " N·m", "sol tork"],
        [fmt(r, 0) + " N·m", "sağ tork"],
        [fmt(Math.abs(r - l), 0) + " N·m", "net tork"],
      ],
    }
  },
}

// ---------- Momentum ve çarpışmalar ----------
const bounce = [1, 0.5, 0],
  starts = [3.2, 10.6],
  metric = 42
const width = (mass) => 46 + mass * 5
// Öndeki araç uzaklaşırsa görüntü onu izler; çarpışma hep ekranda olur.
const camera = (s, t) => Math.max(0, starts[1] + s.v2 * t - 11.5)
function crash(s) {
  const gap = starts[1] - starts[0] - (width(s.m1) + width(s.m2)) / 2 / metric
  const closing = s.v1 - s.v2
  const after = collide(s.m1, s.v1, s.m2, s.v2, bounce[s.choice])
  const time = closing > 0 ? gap / closing : Infinity
  if (!Number.isFinite(time)) return { time, after, end: Math.min(3, 4 / (s.v2 - s.v1)) }
  // Araçlardan biri kenara gelince hareket biter.
  const leave = [0, 1].map((i) => {
    const half = 1.9, // aracın ve hız yazısının sığdığı pay (m)
      x = starts[i] + [s.v1, s.v2][i] * time - camera(s, time)
    return after[i] > 0 ? (680 / metric - half - x) / after[i] : after[i] < 0 ? (half - x) / after[i] : Infinity
  })
  return { time, after, end: time + Math.max(0.2, Math.min(2.5, ...leave)) }
}
export const collision = {
  tasks: [
    (s) => s.choice === 0 && s.m1 === s.m2 && s.time > crash(s).time,
    (s) => s.choice === 0 && s.v2 === 0 && s.time > crash(s).time && crash(s).after[0] < 0,
    (s) => s.choice === 2 && s.v1 !== 0 && near(s.m1 * s.v1 + s.m2 * s.v2, 0) && s.time > crash(s).time,
  ],
  change(s) {
    s.playing = false
    s.time = 0
  },
  select(s) {
    this.change(s)
  },
  start(s) {
    if (s.time >= crash(s).end) s.time = 0
  },
  tick(s, dt) {
    const { end } = crash(s)
    s.time = Math.min(end, s.time + dt)
    if (s.time >= end) s.playing = false
  },
  draw(s, { ctx, path, dot, label, arrow, rect }) {
    const { time, after } = crash(s)
    const hit = s.time > time
    const v = hit ? after : [s.v1, s.v2]
    const before = Math.min(s.time, time),
      rest = s.time - before
    const view = camera(s, before)
    const xs = [0, 1].map((i) => starts[i] + [s.v1, s.v2][i] * before + (hit ? after[i] * rest : 0) - view)
    path([[20, 170], [700, 170]], ink, 3)
    for (let m = Math.ceil(view); m <= view + 680 / metric; m++) path([[20 + (m - view) * metric, 171], [20 + (m - view) * metric, 178]], gray, 2)
    const masses = [s.m1, s.m2],
      colors = [teal, red]
    ctx.save()
    ctx.beginPath()
    ctx.rect(20, 0, 680, 180)
    ctx.clip()
    // Araçlar yan yanayken hız yazıları birbirinden uzaklaştırılır.
    const apart = Math.max(0, 122 - (xs[1] - xs[0]) * metric) / 2
    xs.forEach((x, i) => {
      const w = width(masses[i]),
        px = 20 + x * metric
      rect(px - w / 2, 108, w, 46, null, colors[i])
      for (const dx of [-w / 2 + 13, w / 2 - 13]) dot(px + dx, 159, 9, ink)
      label(masses[i] + " kg", px, 131, "white", 19)
      if (Math.abs(v[i]) > 0.01) arrow([px, 82], [px + Math.sign(v[i]) * (20 + Math.abs(v[i]) * 11), 82], colors[i], 4, 13)
      label(fmt(v[i], 2) + " m/s", px + (i ? apart : -apart), 58, colors[i], 20)
    })
    ctx.restore()
    label(hit ? "Çarpışmadan sonra" : "Çarpışmadan önce", 360, 20, gray, 19)
    // Gri çerçeveler çarpışmadan önceki değerleri tutar.
    const p = [s.m1 * s.v1, s.m2 * s.v2],
      q = [s.m1 * v[0], s.m2 * v[1]]
    const rows = [
      ["1. araç", p[0], q[0], teal],
      ["2. araç", p[1], q[1], red],
      ["Toplam", p[0] + p[1], q[0] + q[1], ink],
    ]
    const peak = Math.max(1, ...p.map(Math.abs), ...after.map((u, i) => Math.abs(u * masses[i])), Math.abs(p[0] + p[1]))
    label("Momentum (kg·m/s)", 30, 216, ink, 19, "left")
    rows.forEach(([name, old, now, color], i) => {
      const y = 250 + i * 54
      label(name, 30, y + 12, color, 18, "left")
      const bar = (value) => [Math.min(250, 250 + (value / peak) * 130), y, Math.abs(value / peak) * 130, 24]
      if (Math.abs(now) > 1e-6) rect(...bar(now), null, color)
      rect(...bar(old), gray, null, 1.5)
      label(fmt(now), 436, y + 12, color, 18, "right")
    })
    path([[250, 240], [250, 392]], ink, 2)
    const energy = (u) => (s.m1 * u[0] ** 2 + s.m2 * u[1] ** 2) / 2
    const e0 = energy([s.v1, s.v2]),
      e1 = energy(v)
    label("Kinetik enerji (J)", 490, 216, ink, 19, "left")
    for (const [i, value, name] of [[0, e0, "Önce"], [1, e1, "Şimdi"]]) {
      const height = e0 ? (112 * value) / e0 : 0
      rect(510 + i * 96, 378 - height, 60, height, i ? null : gray, i ? blue : "#eef3f4")
      label(fmt(value), 540 + i * 96, 366 - height, i ? blue : gray, 18)
      label(name, 540 + i * 96, 398, gray, 18)
    }
    path([[490, 378], [682, 378]], ink, 2)
    const total = p[0] + p[1]
    return {
      note: !Number.isFinite(time)
        ? "Araçlar birbirine yaklaşmıyor. Momentumları ve kinetik enerjileri değişmez."
        : [
        "Esnek çarpışmada hem momentum hem kinetik enerji korunur.",
        "Momentum korunur. Kinetik enerjinin bir kısmı ısıya ve sese dönüşür.",
        near(s.m1 * s.v1 + s.m2 * s.v2, 0)
          ? "Toplam momentum baştan sıfır olduğu için kenetlenen araçlar durur. Kinetik enerjinin tamamı başka enerjilere dönüşür."
          : "Kenetlenen araçlar birlikte hareket eder. Momentum korunur, kinetik enerji azalır.",
      ][s.choice],
      reading: !Number.isFinite(time) ? "Birinci araç ikinciye yetişemez, çarpışma olmaz." : "",
      formula: "p = m₁v₁ + m₂v₂ = " + fmt(s.m1) + "·" + signed(v[0], 2) + " + " + fmt(s.m2) + "·" + signed(v[1], 2) + " = " + fmt(total) + " kg·m/s",
      stats: [
        [fmt(total) + " kg·m/s", "toplam momentum"],
        [fmt(e1) + " J", "kinetik enerji"],
        [fmt(Math.max(0, e0 - e1)) + " J", "kayıp"],
      ],
    }
  },
}
