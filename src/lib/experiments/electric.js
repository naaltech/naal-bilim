import { clamp, circuit, field } from "./model.js"
import { ink, red, teal, blue, gray, tau, fmt } from "./pen.js"

const terminals = [
  [108, 152],
  [108, 296],
  [268, 84],
  [452, 84],
  [612, 152],
  [612, 296],
]
function connect(s, i) {
  const used = s.wires.findIndex((w) => w.includes(i))
  if (used !== -1) {
    s.wires.splice(used, 1)
    s.pin = null
  } else if (s.pin === null) s.pin = i
  else {
    if (s.pin !== i) s.wires.push([s.pin, i])
    s.pin = null
  }
  s.choice = -1
}
function route(i, j) {
  const a = terminals[i],
    b = terminals[j]
  if (i === 2 && j === 3) return [a, [268, 54], [452, 54], b]
  if ((i >= 2 && i <= 3) || (j >= 2 && j <= 3)) {
    const [r, p] = i >= 2 ? [a, b] : [b, a]
    const near = r[0] < 360 === p[0] < 360
    if (near && p[1] < 224) return [r, [p[0], 84], p]
    const bend = near ? 374 : 32
    const side = p[1] > 224 && !near ? p[0] + (p[0] < 360 ? -62 : 62) : p[0]
    return [r, [r[0], bend], [side, bend], [side, p[1]], p]
  }
  if (a[0] === b[0]) {
    const x = i === 0 ? 46 : 674
    return [a, [x, a[1]], [x, b[1]], b]
  }
  if (i === 1 && j === 5) return [a, [108, 380], [612, 380], b]
  if (i === 0 && j === 4) return [a, [108, 30], [612, 30], b]
  return [a, [214, a[1]], [214, 320], [505, 320], [505, b[1]], b]
}
export const electric = {
  tasks: [
    (s) => circuit(s.wires, s.volts, s.resistance).power > 0,
    (s) => circuit(s.wires, s.volts, s.resistance).power > 10,
    (s) => circuit(s.wires, s.volts, s.resistance).short,
  ],
  init(s) {
    s.wires = []
    s.pin = null
    s.choice = -1
  },
  select(s, i) {
    s.pin = null
    if (!i) s.wires.pop()
    else
      s.wires =
        i === 1
          ? []
          : [
              [0, 2],
              [3, 4],
              [1, 5],
            ]
    s.choice = -1
  },
  pointer(s, x, y, drag, type) {
    if (type === "move") return
    const i = terminals.findIndex(([a, b]) => Math.hypot(a - x, b - y) < 34)
    if (i < 0) return
    if (type === "down") drag.from = i
    if (type === "down" || drag.from !== i) connect(s, i)
  },
  key(s, key) {
    if (!/^[1-6]$/.test(key)) return false
    connect(s, +key - 1)
    return true
  },
  draw(s, { ctx, path, label, dot }) {
    const { current, power, short, active } = circuit(s.wires, s.volts, s.resistance)
    for (const wire of s.wires) {
      const [a, b] = wire
      const points = route(Math.min(a, b), Math.max(a, b))
      path(points, "white", 13)
      path(points, ink, 8)
      path(points, active.has(wire) ? (short ? red : teal) : gray, 4)
    }
    path(
      [
        [108, 152],
        [108, 212],
      ],
      ink,
      5,
    )
    path(
      [
        [108, 236],
        [108, 296],
      ],
      ink,
      5,
    )
    path(
      [
        [71, 212],
        [145, 212],
      ],
      ink,
      6,
    )
    path(
      [
        [88, 236],
        [128, 236],
      ],
      ink,
      8,
    )
    label("+", 70, 189, red, 26)
    label("−", 70, 251, blue, 26)
    label(s.volts + " V", 178, 224)
    path(
      [
        [268, 84],
        [306, 84],
        ...Array.from({ length: 10 }, (_, i) => [311 + i * 11, 84 + (i % 2 ? 19 : -19)]),
        [414, 84],
        [452, 84],
      ],
      ink,
      4,
    )
    label(s.resistance + " Ω", 360, 138)
    path(
      [
        [612, 152],
        [612, 296],
      ],
      ink,
      4,
    )
    const light = 1 - Math.exp(-power / 2)
    if (light) {
      const glow = ctx.createRadialGradient(612, 224, 30, 612, 224, 94)
      glow.addColorStop(0, "rgba(255,181,0," + light + ")")
      glow.addColorStop(1, "#ffcf0000")
      ctx.fillStyle = glow
      ctx.fillRect(516, 128, 192, 192)
    }
    dot(612, 224, 39, "hsl(46 100% " + (100 - 46 * light) + "%)", ink, 4)
    for (const i of [-1, 1])
      path(
        [
          [585, 224 - 27 * i],
          [639, 224 + 27 * i],
        ],
        ink,
        4,
      )
    label("10 Ω", 531, 224)
    terminals.forEach(([x, y], i) => {
      dot(x, y, 18, s.pin === i ? red : s.wires.some((w) => w.includes(i)) ? teal : ink)
      label(i + 1, x, y, "white", 19)
    })
    const status = short
      ? "Kısa devre"
      : power
        ? "Ampul yanıyor"
        : current
          ? "Ampul devre dışı"
          : "Açık devre"
    label(status, 360, 242, short ? red : power ? teal : ink, 25)
    return {
      note: "Tel bağlamak için iki numaralı uca sırayla dokun veya klavyeden numaralarını gir. Pilin iki kutbu arasında kesintisiz bir yol kur.",
      reading: short
        ? "Pilin kutupları doğrudan bağlı. İdeal modelde akım hesaplanamaz."
        : s.pin !== null
          ? s.pin + 1 + ". uç seçildi. Diğer ucu seç."
          : "Ampulün direnci sabit kabul edilir.",
      formula: current
        ? "I = V/R = " + s.volts + "/" + fmt(s.volts / current, 0) + " = " + fmt(current, 2) + " A"
        : short
          ? "R ≈ 0 → akım çok büyür, pil ve teller ısınır"
          : "I = V/R",
      stats: [
        [s.wires.length, "tel"],
        [short ? "—" : fmt(current, 2) + " A", "akım"],
        [fmt(power, 2) + " W", "ampul gücü"],
      ],
    }
  },
}

function move(s, i, x, y) {
  const other = s.points[1 - i]
  x = clamp(x, 72, 648)
  y = clamp(y, 56, 392)
  if (Math.hypot(x - other[0], y - other[1]) >= 73) s.points[i] = [x, y]
  s.left = s.points[0][0] / 7.2
  s.right = s.points[1][0] / 7.2
}
export const charges = {
  tasks: [
    (s) => s.choice === 1,
    (s) => s.choice === 0 && Math.hypot(s.points[0][0] - s.points[1][0], s.points[0][1] - s.points[1][1]) < 150,
    (s) => Math.abs(s.points[0][0] - s.points[1][0]) < 30,
  ],
  init(s) {
    s.points = [
      [s.left * 7.2, 224],
      [s.right * 7.2, 224],
    ]
  },
  change(s, id) {
    const i = id === "left" ? 0 : 1
    move(s, i, s[id] * 7.2, s.points[i][1])
  },
  pointer(s, x, y, drag, type) {
    if (type === "down") drag.i = s.points.findIndex(([a, b]) => Math.hypot(x - a, y - b) < 52)
    if (drag.i >= 0) move(s, drag.i, x, y)
  },
  draw(s, { ctx, path, dot, label, arrow, grid }) {
    const sources = s.points.map(([x, y], i) => [x, y, s.choice === 2 || (!s.choice && i) ? -1 : 1])
    grid(0, 0, 720, 448, 32)
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, 720, 448)
    ctx.clip()
    const opposite = s.choice === 0
    for (const [cx, cy, q] of sources) {
      for (let j = 0; j < 24; j++) {
        const a = (tau * j) / 24
        let x = cx + 29 * Math.cos(a),
          y = cy + 29 * Math.sin(a)
        const points = [[x, y]]
        let connected = false
        for (let step = 0; step < 600; step++) {
          const [ex, ey] = field(sources, x, y),
            norm = Math.hypot(ex, ey)
          if (
            norm < 1e-10 ||
            (!opposite &&
              Math.hypot(x - (sources[0][0] + sources[1][0]) / 2, y - (sources[0][1] + sources[1][1]) / 2) <
                2)
          )
            break
          x += (q * ex * 3) / norm
          y += (q * ey * 3) / norm
          points.push([x, y])
          if (sources.some(([a, b]) => Math.hypot(a - x, b - y) < 28)) {
            connected = true
            break
          }
          if (x < 0 || x > 720 || y < 0 || y > 448) break
        }
        if (opposite && q < 0 && connected) continue
        path(points, teal, 1.8)
        for (let i = 15; i < points.length; i += 48) {
          const pair = [points[i - 3], points[i]]
          arrow(pair[q < 0 ? 1 : 0], pair[q < 0 ? 0 : 1], teal, 2, 10)
        }
      }
    }
    ctx.restore()
    sources.forEach(([x, y, q], i) => {
      dot(x, y, 29, q > 0 ? red : blue, "white", 3)
      label(q > 0 ? "+" : "−", x, y, "white", 37)
      dot(x + 24, y - 24, 13, ink)
      label(i ? "B" : "A", x + 24, y - 24, "white", 15)
    })
    return {
      note: "Oklar pozitif deneme yükünün itileceği yönü gösterir. Aynı işaretli yüklerin ortasında net alan sıfırdır.",
      formula: "E = k·q/r² · iki yükün alanı vektörel olarak toplanır",
      stats: sources.map(([, , q], i) => [q > 0 ? "+q" : "−q", i ? "B yükü" : "A yükü"]),
    }
  },
}
