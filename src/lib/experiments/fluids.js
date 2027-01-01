import { buoyancy, narrow } from "./laws.js"
import { ink, gray, pale, teal, red, blue, fmt } from "./pen.js"

// ---------- Kaldırma kuvveti ----------
const liquids = [
  ["Su", 1, "#d8eefa"],
  ["Tuzlu su", 1.1, "#c9e4ef"],
  ["Zeytinyağı", 0.92, "#f5efc4"],
]
const surface = 176,
  floor = 404
const side = (s) => 55 * Math.cbrt(s.volume)
// Cismin alt yüzünün dengedeki yeri.
function rest(s) {
  const liquid = liquids[s.choice][1],
    a = side(s)
  const { part, sinks } = buoyancy(s.density, liquid, s.volume)
  if (sinks) return floor - 2
  return part === 1 ? (surface + floor + a) / 2 : surface + part * a
}
export const floating = {
  tasks: [
    (s) => Math.abs(s.density - liquids[s.choice][1]) < 1e-9,
    (s) => s.choice === 0 && Math.abs(s.density - 0.9) < 1e-9,
    (s) => s.choice === 2 && s.density > 0.92 && s.density < 1,
  ],
  init(s) {
    s.y = rest(s)
  },
  change(s) {
    s.live = true
  },
  select(s) {
    s.live = true
  },
  tick(s, dt) {
    const gap = rest(s) - s.y
    if (s.calm || Math.abs(gap) < 0.4) {
      s.y = rest(s)
      s.live = false
    } else s.y += gap * Math.min(1, dt * 4)
  },
  draw(s, { ctx, path, label, arrow, rect }) {
    const [name, liquid, tint] = liquids[s.choice],
      a = side(s)
    const { part, weight, lift, normal, sinks } = buoyancy(s.density, liquid, s.volume)
    const x = 190,
      y = s.y - a
    rect(40, surface, 300, floor - surface, null, tint)
    path([[40, 120], [40, floor], [340, floor], [340, surface + 14]], ink, 4)
    // Taşan sıvı ölçü kabında toplanır; hacmi cismin batan kısmına eşittir.
    path([[340, surface], [392, surface + 16], [392, surface + 30], [340, surface + 14]], ink, 3, tint)
    path([[340, 120], [340, surface]], ink, 4)
    const spilled = part * s.volume,
      cup = (v) => floor - 18 * v
    rect(380, cup(spilled), 110, floor - cup(spilled), null, tint)
    path([[380, 236], [380, floor], [490, floor], [490, 236]], ink, 3)
    for (let v = 2; v <= 8; v += 2) {
      path([[470, cup(v)], [490, cup(v)]], ink, 2)
      label(v + " L", 500, cup(v), gray, 17, "left")
    }
    label("Taşan sıvı " + fmt(spilled, 2) + " L", 435, 428, ink, 18)
    rect(x - a / 2, y, a, a, ink, "hsl(28 " + (20 + s.density * 8) + "% " + (76 - s.density * 15) + "%)")
    ctx.globalAlpha = 0.4
    if (s.y > surface) rect(x - a / 2, Math.max(y, surface), a, Math.min(a, s.y - surface), null, tint)
    ctx.globalAlpha = 1
    path([[40, surface], [340, surface]], blue, 2)
    label(name + " · " + fmt(liquid, 2) + " g/cm³", 48, 428, blue, 18, "left")
    // Kuvvetler cismin sağındaki serbest cisim diyagramında karşılaştırılır.
    const size = 118 / Math.max(weight, lift),
      c = [620, 214]
    label("Kuvvetler", c[0], 40, ink, 20)
    rect(c[0] - 24, c[1] - 24, 48, 48, ink, "#eef3f4")
    arrow([c[0], c[1] + 24], [c[0], c[1] + 24 + weight * size], red, 5, 15)
    label("Ağırlık", c[0] - 14, c[1] + 24 + weight * size * 0.6, red, 19, "right")
    arrow([c[0] - (normal > 0.01 ? 12 : 0), c[1] - 24], [c[0] - (normal > 0.01 ? 12 : 0), c[1] - 24 - lift * size], teal, 5, 15)
    label("Kaldırma", c[0] - (normal > 0.01 ? 26 : 14), c[1] - 24 - lift * size * 0.6, teal, 19, "right")
    if (normal > 0.01) {
      arrow([c[0] + 12, c[1] - 24], [c[0] + 12, c[1] - 24 - normal * size], blue, 5, Math.min(15, normal * size * 0.7))
      label("Taban", c[0] + 24, c[1] - 24 - normal * size * 0.6, blue, 19, "left")
    }
    return {
      note: sinks
        ? "Cismin özkütlesi sıvınınkinden büyük. Cisim batar, kalan ağırlığı kabın tabanı taşır."
        : part === 1
          ? "Özkütleler eşit. Cisim sıvının içinde askıda kalır."
          : "Cismin özkütlesi sıvınınkinden küçük. Kaldırma kuvveti ağırlığa eşit olana kadar batar ve yüzer.",
      reading: "Batan hacim: %" + fmt(part * 100),
      formula: "Kaldırma = batan hacim · sıvının özkütlesi · g = " + fmt(spilled, 2) + "·" + fmt(liquid, 2) + "·9,81 = " + fmt(lift) + " N",
      stats: [
        [fmt(weight) + " N", "ağırlık"],
        [fmt(lift) + " N", "kaldırma"],
        [sinks ? "batar" : part === 1 ? "askıda" : "yüzer", "durum"],
      ],
    }
  },
}

// ---------- Bernoulli ilkesi ----------
const wide = 62,
  middle = 318,
  ratios = [100, 60, 40]
// Borunun x noktasındaki yarı yüksekliği, geniş kesite oranla.
function bore(x, ratio) {
  const edge = x < 360 ? (x - 230) / 70 : (490 - x) / 70
  const t = Math.max(0, Math.min(1, edge))
  return 1 - (1 - ratio) * t * t * (3 - 2 * t)
}
// Tanecikler boruya eşit hacim aralıklarıyla dağıtılır; dar yerde hızlanırlar.
let volumes
function fill(ratio) {
  if (volumes?.ratio === ratio) return volumes
  const sums = [0]
  for (let i = 1; i <= 180; i++) sums.push(sums[i - 1] + bore(i * 4 - 2, ratio) * 4)
  return (volumes = { ratio, sums })
}
function place(volume, ratio) {
  const { sums } = fill(ratio)
  const v = volume % sums.at(-1)
  let i = sums.findIndex((sum) => sum > v)
  if (i < 1) i = 1
  return 4 * (i - 1 + (v - sums[i - 1]) / (sums[i] - sums[i - 1]))
}
export const pipe = {
  tasks: [
    (s) => s.ratio === 50,
    (s) => s.ratio === 100,
    (s) => narrow(s.speed, s.ratio / 100).height >= 0.5,
  ],
  init(s) {
    s.choice = ratios.indexOf(s.ratio)
  },
  change(s) {
    s.choice = ratios.indexOf(s.ratio)
  },
  select(s, i) {
    s.ratio = ratios[i]
  },
  tick(s, dt) {
    s.time += dt * s.speed
  },
  draw(s, { path, dot, label, arrow, rect }) {
    const ratio = s.ratio / 100,
      { fast, drop, height } = narrow(s.speed, ratio)
    const tint = "#d8eefa"
    const edge = (sign) => Array.from({ length: 73 }, (_, i) => [i * 10, middle + sign * wide * bore(i * 10, ratio)])
    // İnce düşey borulardaki su düzeyi basıncı gösterir. 1 m su yüksekliği 150 birimdir.
    const levels = [
      [130, 74, 1],
      [360, 74 + height * 150, ratio],
      [590, 74, 1],
    ]
    for (const [x, y, r] of levels) {
      const top = middle - wide * r
      rect(x - 13, y, 26, top - y + 4, null, tint)
      path([[x - 13, 40], [x - 13, top]], ink, 3)
      path([[x + 13, 40], [x + 13, top]], ink, 3)
      path([[x - 13, y], [x + 13, y]], blue, 3)
    }
    path([...edge(-1), ...edge(1).reverse()], tint, 1, tint)
    for (const sign of [-1, 1]) {
      const wall = edge(sign)
      if (sign > 0) path(wall, ink, 4)
      else {
        let piece = []
        for (const p of wall) {
          if (levels.some(([x]) => Math.abs(p[0] - x) < 11)) {
            if (piece.length) path(piece, ink, 4)
            piece = []
          } else piece.push(p)
        }
        path(piece, ink, 4)
      }
    }
    for (let i = 0; i < 70; i++) {
      const total = fill(ratio).sums.at(-1)
      const x = place((i * total) / 70 + s.time * 90, ratio)
      dot(x, middle + wide * bore(x, ratio) * (((i * 0.618) % 1) * 1.7 - 0.85), 4, blue, "white", 1)
    }
    path([[143, 74], [347, 74]], gray, 1.5, null, true)
    if (height > 0.02) {
      path([[330, 74], [330, levels[1][1]]], red, 2)
      for (const y of [74, levels[1][1]]) path([[323, y], [337, y]], red, 2)
      label(fmt(height * 100, 0) + " cm", 318, Math.max(98, (74 + levels[1][1]) / 2), red, 19, "right")
    }
    const v = (x, value, text) => {
      arrow([x - 20, 412], [x - 20 + 18 + value * 15, 412], red, 4, 13)
      label(text + " = " + fmt(value, 2) + " m/s", x, 434, red, 18)
    }
    v(130, s.speed, "v₁")
    v(360, fast, "v₂")
    return {
      note:
        ratio === 1
          ? "Kesit her yerde aynı olduğu için sürat ve basınç da aynıdır."
          : "Aynı sürede her kesitten aynı hacimde su geçer. Su dar kesitte hızlanır, orada borunun çeperine uyguladığı basınç düşer.",
      reading: "Basınç farkı " + fmt(drop, 0) + " Pa. İnce borulardaki su düzeyleri bu farkı gösterir.",
      formula: "A₁v₁ = A₂v₂ → v₂ = " + fmt(s.speed) + "/" + fmt(ratio, 2) + " = " + fmt(fast, 2) + " m/s",
      stats: [
        [fmt(s.speed) + " m/s", "geniş kesit"],
        [fmt(fast, 2) + " m/s", "dar kesit"],
        [fmt(drop, 0) + " Pa", "basınç farkı"],
      ],
    }
  },
}
