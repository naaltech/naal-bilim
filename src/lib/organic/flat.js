// İki boyutlu iskelet formülü ve elektron kutu şeması
import { subscript } from "./chemistry.js"

const INK = "#22333d",
  FONT = '"Geist Variable",system-ui,sans-serif'
const colors = {
  O: "#b8362a",
  N: "#2f57bd",
  Cl: "#21752f",
  F: "#48801c",
  Br: "#8c4024",
  S: "#80680c",
  I: "#6a3d99",
}

export function drawFormula(canvas, m) {
  const c = canvas.getContext("2d"),
    count = m.flat.length / 2
  const bonds = m.kekule || m.bonds.filter(([a, b]) => a < count && b < count)
  const points = Array.from({ length: count }, (_, i) => [m.flat[2 * i], -m.flat[2 * i + 1]])
  const range = (k) => [Math.min(...points.map((p) => p[k])), Math.max(...points.map((p) => p[k]))]
  const [left, right] = range(0),
    [top, bottom] = range(1)
  const scale = Math.min(620 / (right - left || 1), 210 / (bottom - top || 1), 2.1),
    size = Math.max(15, Math.min(32, scale * 17))
  const at = ([x, y]) => [360 + (x - (left + right) / 2) * scale, 150 + (y - (top + bottom) / 2) * scale]
  const hydrogens = (i) =>
    m.bonds.filter(([a, b]) => (a === i && m.atoms[b] === "H") || (b === i && m.atoms[a] === "H")).length
  // Küçük moleküllerde karbonlar da yazılır.
  const open = count <= 7 && !m.kekule && m.family !== "siklo"
  const suffix = (n) => (n ? "H" + (n > 1 ? subscript(n) : "") : "")
  const label = (i) => {
    if (m.atoms[i] === "C" && !open && count > 1) return ""
    const q = m.charge[i]
    return m.atoms[i] + suffix(hydrogens(i)) + (q ? (q > 0 ? "⁺" : "⁻") : "")
  }
  c.clearRect(0, 0, canvas.width, canvas.height)
  c.strokeStyle = INK
  c.lineWidth = 3.2
  c.lineCap = "round"
  const clear = (i, x) =>
    label(i) ? size * 0.72 + (Math.abs(x) > 0.6 ? (label(i).length - 1) * size * 0.16 : 0) : 0
  for (const [a, b, order] of bonds) {
    let p = at(points[a]),
      q = at(points[b])
    const length = Math.hypot(q[0] - p[0], q[1] - p[1]),
      x = (q[0] - p[0]) / length,
      y = (q[1] - p[1]) / length
    p = [p[0] + x * clear(a, x), p[1] + y * clear(a, x)]
    q = [q[0] - x * clear(b, x), q[1] - y * clear(b, x)]
    // Çift bağın ikinci çizgisi komşuların çok olduğu tarafa düşer.
    let side = 0
    if (order === 2)
      for (const [s, t] of bonds)
        for (const [i, j] of [
          [s, t],
          [t, s],
        ])
          if ((i === a || i === b) && j !== a && j !== b)
            side += Math.sign(
              (points[j][0] - points[a][0]) * (points[a][1] - points[b][1]) +
                (points[j][1] - points[a][1]) * (points[b][0] - points[a][0]),
            )
    const inside = side && !open
    const shifts = order === 1 ? [0] : order === 3 ? [-7, 0, 7] : inside ? [0, Math.sign(side) * 8] : [-4, 4]
    for (const s of shifts) {
      const trim = inside && s ? 6 : 0
      c.beginPath()
      c.moveTo(p[0] - y * s + x * trim, p[1] + x * s + y * trim)
      c.lineTo(q[0] - y * s - x * trim, q[1] + x * s - y * trim)
      c.stroke()
    }
  }
  c.textAlign = "center"
  c.textBaseline = "middle"
  points.forEach((point, i) => {
    let text = label(i)
    if (!text) return
    const atom = m.atoms[i],
      [x, y] = at(point),
      near = bonds.filter(([a, b]) => a === i || b === i).map(([a, b]) => points[a === i ? b : a][0] - point[0])
    const reverse = hydrogens(i) && near.some((d) => d > 5) && !near.some((d) => d < -5)
    if (reverse) text = suffix(hydrogens(i)) + atom
    c.fillStyle = colors[atom] || INK
    c.font = `600 ${size}px ${FONT}`
    const shift = (c.measureText(text).width - c.measureText(atom).width) / 2
    c.fillText(text, x + (reverse ? -shift : shift), y)
  })
}

export function drawBoxes(canvas, h, stage) {
  const c = canvas.getContext("2d")
  c.clearRect(0, 0, canvas.width, canvas.height)
  c.textBaseline = "middle"
  const text = (value, x, y) => {
    c.font = `550 25px ${FONT}`
    c.fillStyle = INK
    c.textAlign = "left"
    c.fillText(value, x, y)
  }
  const arrow = (x, y, up) => {
    const s = up ? -1 : 1
    c.beginPath()
    c.moveTo(x, y - s * 20)
    c.lineTo(x, y + s * 20)
    c.moveTo(x - 7, y + s * 11)
    c.lineTo(x, y + s * 20)
    c.lineTo(x + 7, y + s * 11)
    c.stroke()
  }
  const box = (x, y, electrons, fill) => {
    c.fillStyle = fill
    c.strokeStyle = INK
    c.lineWidth = 2.6
    c.lineCap = c.lineJoin = "round"
    c.beginPath()
    c.roundRect(x, y, 62, 62, 6)
    c.fill()
    c.stroke()
    if (electrons) arrow(x + (electrons > 1 ? 21 : 31), y + 31, true)
    if (electrons > 1) arrow(x + 42, y + 31, false)
  }
  const lone = h.ends.filter((e) => e === "").length,
    count = h.directions.length
  if (stage < 2) {
    let s = 2
    const p = [...h.p]
    if (stage === 1 && !lone) {
      s = 1
      p[p.indexOf(0)] = 1
    }
    box(150, 160, s, "#fbe7b0")
    text("2s", 100, 191)
    p.forEach((n, i) => box(300 + i * 74, 50, n, "#cfe0f7"))
    text("2p", 250, 81)
    text(!stage ? "Temel hâl" : lone ? "Değerlik elektronları" : "Uyarılmış hâl", 300, 190)
    return
  }
  for (let i = 0; i < count; i++) box(120 + i * 74, 120, i < lone ? 2 : 1, i < lone ? "#e2d6f8" : "#c4e8d8")
  text(h.hybrid, 62, 151)
  const empty = h.p.reduce((a, b) => a + b, 0) + 2 <= count
  for (let i = 0; i < 4 - count; i++) box(150 + (count + i) * 74, 40, empty ? 0 : 1, "#cfe0f7")
  if (count < 4) text("2p", 158 + 4 * 74, 71)
  text(`${count} eş enerjili ${h.hybrid} orbitali`, 120, 216)
}
