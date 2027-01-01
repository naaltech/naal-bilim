import { rad, clamp, flight, optics, intensity } from "./model.js"
import { ink, gray, pale, teal, red, blue, tau, fmt } from "./pen.js"
const presets = [30, 45, 60]
const ground = 380
export const projectile = {
  tasks: [
    (s) => s.shots.some((a) => a.angle === 30 && s.shots.some((b) => b.angle === 60 && b.speed === a.speed && a.height + b.height === 0)),
    (s) => s.angle === 0 && s.height === 20 && s.time > 0,
    (s) => s.shots.some((a) => a.height === 0 && Math.abs(flight(a.speed, a.angle).range - 50) < 1),
  ],
  init(s) {
    s.shots = []
    this.change(s)
  },
  change(s) {
    s.choice = presets.indexOf(s.angle)
    s.playing = false
    s.time = 0
  },
  select(s, i) {
    s.angle = presets[i]
    this.change(s)
  },
  start(s) {
    if (s.time >= flight(s.speed, s.angle, s.height).duration) s.time = 0
  },
  tick(s, dt) {
    const { duration } = flight(s.speed, s.angle, s.height)
    s.time = Math.min(s.time + dt, duration)
    if (s.time < duration) return
    s.playing = false
    // Son üç atış karşılaştırma için ekranda kalır.
    const { angle, speed, height } = s
    s.shots = s.shots.filter((a) => a.angle !== angle || a.speed !== speed || a.height !== height).slice(-2)
    s.shots.push({ angle, speed, height })
  },
  pointer(s, x, y) {
    s.angle = clamp(Math.round(Math.atan2((s.base ?? ground) - y, x - 68) / rad), 0, 85)
    this.change(s)
  },
  draw(s, { ctx, path, dot, label, arrow, rect }) {
    const now = flight(s.speed, s.angle, s.height)
    const { duration, range, peak, at, rise } = now
    const past = s.shots
      .filter((a) => a.angle !== s.angle || a.speed !== s.speed || a.height !== s.height)
      .map((a) => ({ ...a, ...flight(a.speed, a.angle, a.height) }))
    const span = Math.max(3, ...[now, ...past].flatMap((f) => [f.range, f.peak * 1.84]))
    const step = [1, 2, 5, 10, 20, 25, 50].find((d) => d >= span / 10)
    const k = 600 / (Math.ceil(span / step) * step)
    const on = ([x, y]) => [68 + x * k, ground - y * k]
    for (let i = 0; i * step * k <= 601; i++) {
      const x = 68 + i * step * k
      path([[x, 40], [x, ground]], pale, 1)
      label(i * step, x, 406, gray, 18)
    }
    for (let i = 1; i * step * k <= 340; i++) {
      const y = ground - i * step * k
      path([[68, y], [676, y]], pale, 1)
      label(i * step, 50, y, gray, 18, "right")
    }
    arrow([68, ground], [690, ground], ink, 2)
    arrow([68, ground], [68, 22], ink, 2)
    label("m", 39, 24)
    label("m", 701, 404)
    const curve = (f, to = f.duration) => Array.from({ length: 121 }, (_, i) => on(f.at((i * to) / 120)))
    for (const f of past) {
      path(curve(f), "#9fb0ba", 2)
      const [x, y] = on(f.at(Math.max(f.rise, f.duration * 0.3)))
      label(f.angle + "°", x, y - 14, gray, 18)
    }
    const origin = on([0, s.height])
    s.base = origin[1]
    if (s.height) {
      rect(56, origin[1], 12, ground - origin[1], ink, "#eef3f4")
      path([[56, origin[1]], [68, origin[1]]], ink, 4)
    }
    path(curve(now), teal, 3, null, true)
    if (s.angle) {
      const top = on(at(rise))
      path([top, [top[0], ground]], gray, 1.5, null, true)
      dot(...top, 6, teal)
    }
    path(curve(now, s.time), teal, 5)
    if (s.angle) {
      ctx.beginPath()
      ctx.arc(...origin, 52, -s.angle * rad, 0)
      ctx.strokeStyle = red
      ctx.lineWidth = 2
      ctx.stroke()
    }
    arrow(origin, [origin[0] + 110 * Math.cos(s.angle * rad), origin[1] - 110 * Math.sin(s.angle * rad)], red, 4, 16)
    const [x, y] = at(s.time),
      ball = on([x, y])
    if (s.time > 0) {
      // Hızın yatay bileşeni sabit kalır, düşey bileşeni değişir.
      const size = 70 / s.speed,
        vx = s.speed * Math.cos(s.angle * rad) * size,
        vy = (s.speed * Math.sin(s.angle * rad) - 9.81 * s.time) * size
      arrow(ball, [ball[0] + vx, ball[1]], blue, 3, Math.min(11, vx))
      if (Math.abs(vy) > 4) arrow(ball, [ball[0], ball[1] - vy], blue, 3, Math.min(11, Math.abs(vy)))
    }
    dot(...ball, 11, red)
    return {
      note: past.length
        ? "Gri eğriler önceki atışlarındır. Mavi oklar hızın yatay ve düşey bileşenleridir."
        : "Kesikli çizgi beklenen yörüngeyi, turuncu ok ilk hızın yönünü gösterir. Hava direnci yoktur.",
      measurements: [
        ["Süre (s)", s.time],
        ["x (m)", x],
        ["y (m)", Math.max(0, y)],
      ],
      formula: s.height
        ? "x = v₀·cos θ·t, y = h + v₀·sin θ·t − ½gt²"
        : "Menzil = v₀²·sin 2θ/g = " + fmt(s.speed) + "²·sin " + 2 * s.angle + "°/9,81 = " + fmt(range) + " m",
      stats: [
        [fmt(range) + " m", "menzil"],
        [fmt(peak) + " m", "tepe"],
        [fmt(duration, 2) + " s", "uçuş"],
      ],
    }
  },
}

// Genlik ve faz yalnız kaynaklar değiştiğinde hesaplanır.
let pattern
function waveMap(s) {
  const key = [s.choice, s.wave, s.gap].join("/")
  if (pattern?.key === key) return pattern
  const bitmap = document.createElement("canvas")
  bitmap.width = 306
  bitmap.height = 186
  const ctx = bitmap.getContext("2d"),
    image = ctx.createImageData(306, 186)
  const a = [],
    b = [],
    profile = []
  const k = tau / s.wave
  for (let i = 0; i < image.data.length / 4; i++) {
    const x = (i % 306) * 2 - 90,
      y = Math.floor(i / 306) * 2 - 186
    const r1 = Math.hypot(x, y + s.gap / 2),
      r2 = Math.hypot(x, y - s.gap / 2)
    const single = s.choice === 2
    const phase = x < 0 && s.choice ? k * x : single ? k * Math.hypot(x, y) : (k * (r1 + r2)) / 2
    const amp = (x < 0 && s.choice) || single ? 1 : Math.cos((k * (r1 - r2)) / 2)
    a.push(amp * Math.cos(phase))
    b.push(amp * Math.sin(phase))
    if (i % 306 === 305) profile.push([648 + 55 * (single ? 1 : intensity(r1 - r2, s.wave)), 38 + 186 + y])
  }
  return (pattern = { key, bitmap, ctx, image, a, b, profile })
}
const crest = [16, 119, 124],
  trough = [62, 85, 158]
export const waves = {
  tasks: [
    (s) => s.choice === 2,
    (s) => s.choice === 1 && s.gap / s.wave >= 5,
    (s) => s.choice === 1 && s.gap === 2 * s.wave,
  ],
  locked: (s) => (s.choice === 2 ? ["gap"] : []),
  init(s) {
    s.choice = 1
  },
  tick(s, dt) {
    s.time += dt * 3.6
  },
  draw(s, { ctx, path, dot, label }) {
    const { image, bitmap, ctx: off, a, b, profile } = waveMap(s)
    const c = Math.cos(s.time),
      d = Math.sin(s.time)
    for (let i = 0; i < a.length; i++) {
      const v = a[i] * c + b[i] * d
      const color = v > 0 ? crest : trough
      for (let j = 0; j < 3; j++) image.data[4 * i + j] = 247 - (247 - color[j]) * Math.abs(v)
      image.data[4 * i + 3] = 255
    }
    off.putImageData(image, 0, 0)
    ctx.drawImage(bitmap, 18, 38, 612, 372)
    const holes = s.choice === 2 ? [224] : [224 - s.gap / 2, 224 + s.gap / 2]
    let start = 38
    for (const y of holes) {
      if (s.choice)
        path(
          [
            [108, start],
            [108, y - 11],
          ],
          ink,
          9,
        )
      dot(108, y, 6, red)
      start = y + 11
    }
    if (s.choice)
      path(
        [
          [108, start],
          [108, 410],
        ],
        ink,
        9,
      )
    path(
      [
        [648, 38],
        [648, 410],
      ],
      gray,
      1.5,
    )
    path(profile, red, 3)
    label("Dalga tepesi", 98, 18, teal, 18)
    label("Dalga çukuru", 246, 18, blue, 18)
    label("Şiddet", 670, 18, red, 18)
    if (s.choice) label("→", 60, 224, ink, 28)
    return {
      note:
        s.choice === 2
          ? "Tek açıklık dairesel bir dalga yayar. İkinci yarığı açıp sağdaki deseni karşılaştır."
          : "İki dalganın tepeleri buluştuğunda genlik artar. Tepe ve çukur buluştuğunda dalgalar birbirini söndürür.",
      formula:
        s.choice === 2 ? "" : "Aydınlık: yol farkı = n·λ · Karanlık: yol farkı = (n + ½)·λ, λ = " + fmt(s.wave, 0) + " mm",
      stats: [
        [holes.length, s.choice ? "yarık" : "kaynak"],
        [s.wave + " mm", "dalga boyu"],
        [s.choice === 2 ? "—" : fmt(s.gap / s.wave, 2), "d / λ"],
      ],
    }
  },
}
export const lens = {
  tasks: [
    (s) => s.choice % 2 === 0 && s.distance === 2 * s.focus,
    (s) => s.choice % 2 === 0 && s.distance < s.focus,
    (s) => s.choice % 2 === 1 && s.distance < s.far,
  ],
  // far, seçimden sonra cismin bulunduğu en uzak yerdir; yaklaştırma görevi bununla denetlenir.
  init(s) {
    s.far = s.distance
  },
  select(s) {
    s.far = s.distance
  },
  change(s) {
    s.far = Math.max(s.far, s.distance)
  },
  pointer(s, x) {
    s.distance = clamp(Math.round((360 - x) / 5.4), 5, 60)
    this.change(s)
  },
  draw(s, { ctx, path, label, dot, arrow }) {
    const { f, d, m } = optics(s.distance, s.focus, s.choice)
    const mirror = s.choice >= 2,
      dir = mirror ? -1 : 1
    const real = d > 0,
      finite = Number.isFinite(d)
    const center = 360,
      k = 5.4,
      y = 224,
      object = [center - s.distance * k, y - 57],
      image = [center + dir * d * k, y - 57 * m]
    const visible = finite && Math.abs(d) * k < 344 && Math.abs(m) * 57 < 205
    path(
      [
        [10, y],
        [710, y],
      ],
      gray,
      1.6,
    )
    for (const sign of mirror ? [dir] : [-1, 1]) {
      const x = center + sign * f * k
      dot(x, y, 5, ink)
      label(sign === dir ? "F" : "F′", x, y + 22, ink, 18)
    }
    if (mirror) {
      const pts = Array.from({ length: 61 }, (_, i) => [
        center - Math.sign(f) * 20 * ((i - 30) / 30) ** 2,
        44 + 6 * i,
      ])
      path(pts, ink, 6)
      for (let i = 0; i < 61; i += 3) {
        const [x, y] = pts[i]
        path(
          [
            [x, y],
            [x + 12, y + 8],
          ],
          gray,
          2,
        )
      }
    } else {
      const pts = Array.from({ length: 61 }, (_, i) => [
        f > 0 ? 20 - 17 * ((i - 30) / 30) ** 2 : 5 + 14 * ((i - 30) / 30) ** 2,
        44 + 6 * i,
      ])
      path(
        [...pts.map(([x, y]) => [center + x, y]), ...pts.reverse().map(([x, y]) => [center - x, y])],
        blue,
        2,
        "#def2fa",
      )
    }
    ctx.save()
    ctx.beginPath()
    ctx.rect(8, 8, 704, 432)
    ctx.clip()
    // Bir ışın eksene paralel, öteki merceğin merkezinden veya aynanın tepesinden geçer.
    for (const [h, slope, color] of [
      [-57, 57 / (f * k), red],
      [0, 57 / (s.distance * k), blue],
    ]) {
      const mid = [center, y + h]
      path([object, mid], color, 2.5)
      const ray = (x) => [center + dir * x, y + h + slope * x]
      path([mid, ray(360)], color, 2.5)
      const tip = Math.min(92, 120 / Math.abs(slope))
      arrow(ray(tip * 0.8), ray(tip), color, 2.5, 11)
      if (!real) path([mid, ray(Math.max(-370, d * k))], color, 2, null, true)
    }
    if (visible) arrow([image[0], y], image, red, 5, Math.min(14, 30 * Math.abs(m)))
    arrow([object[0], y], object, teal, 6, 15)
    dot(...object, 7, teal)
    ctx.restore()
    label("Cisim", Math.max(42, object[0]), object[1] - 26, teal, 20)
    if (finite && !visible) label("Görüntü çizim alanının dışında", 360, 426, red, 19)
    return {
      note: "Yeşil ok cismi, turuncu ok görüntüyü gösterir. Kesikli çizgiler ışınların uzantılarıdır.",
      reading: !finite
        ? "Işınlar paralel çıkar. Sonlu uzaklıkta görüntü oluşmaz."
        : (real ? "Gerçek" : "Sanal") +
          " ve " +
          (m < 0 ? "ters" : "düz") +
          " görüntü. " +
          fmt(Math.abs(d)) +
          " cm " +
          (dir * d > 0 ? "sağda." : "solda."),
      formula:
        "1/f = 1/dₒ + 1/dᵢ → 1/" +
        (f < 0 ? "(" + fmt(f) + ")" : fmt(f)) +
        " = 1/" +
        fmt(s.distance, 0) +
        " + 1/" +
        (!finite ? "∞" : d < 0 ? "(" + fmt(d) + ")" : fmt(d)),
      stats: [
        [fmt(f) + " cm", "odak"],
        [finite ? fmt(d) + " cm" : "∞", "görüntü"],
        [finite ? fmt(Math.abs(m), 2) + "×" : "—", "büyütme"],
      ],
    }
  },
}
