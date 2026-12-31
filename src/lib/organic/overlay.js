// Üç boyutlu görüntünün üstündeki simge, açı, uzaklık ve ad etiketleri
import { clamp, vec } from "./chemistry.js"

const INK = "#22333d",
  LINE = "#a26a12",
  FONT = '"Geist Variable",system-ui,sans-serif'
const light = new Set(["H", "F", "S", "Be", "B", "P", "Si"])

export function createOverlay(canvas) {
  const c = canvas.getContext("2d")
  let width = 1,
    height = 1,
    ratio = 1
  function write(text, x, y, size, { weight = 600, color = INK, alpha = 1, fit = Infinity } = {}) {
    c.font = `${weight} ${size}px ${FONT}`
    const wide = c.measureText(text).width
    if (wide > fit) c.font = `${weight} ${(size * fit) / wide}px ${FONT}`
    c.globalAlpha = alpha
    c.lineJoin = "round"
    c.lineWidth = 5
    c.strokeStyle = "rgba(255,255,255,.92)"
    c.strokeText(text, x, y)
    c.fillStyle = color
    c.fillText(text, x, y)
    c.globalAlpha = 1
  }
  function path(points, dash = []) {
    c.beginPath()
    points.forEach(([x, y]) => c.lineTo(x, y))
    c.setLineDash(dash)
    c.lineCap = "round"
    for (const [color, w] of [
      ["rgba(255,255,255,.8)", 6],
      [LINE, 2.6],
    ]) {
      c.strokeStyle = color
      c.lineWidth = w
      c.stroke()
    }
    c.setLineDash([])
  }
  return {
    resize(w, h, r) {
      width = w
      height = h
      ratio = r
      canvas.width = Math.round(w * r)
      canvas.height = Math.round(h * r)
    },
    draw(list, view) {
      const { project, pixels } = view
      c.setTransform(ratio, 0, 0, ratio, 0, 0)
      c.clearRect(0, 0, width, height)
      c.textAlign = "center"
      c.textBaseline = "middle"
      const size = clamp(height / 36, 13, 21)
      const symbols = list.symbols.map((s) => ({ ...s, at: project(s.p), wide: pixels(s.p, s.r) }))
      for (const s of symbols) {
        // Öndeki atomun örttüğü simge yazılmaz.
        const hidden = symbols.some(
          (o) =>
            o !== s &&
            o.at[2] < s.at[2] - 1e-5 &&
            Math.hypot(o.at[0] - s.at[0], o.at[1] - s.at[1]) < o.wide * 0.75,
        )
        if (hidden || s.wide < 5) continue
        c.font = `650 ${clamp(s.wide * 0.95, 10, 34)}px ${FONT}`
        c.fillStyle = light.has(s.text) ? INK : "#fff"
        c.fillText(s.text, s.at[0], s.at[1])
      }
      const taken = []
      for (const { points, text, wide } of list.arcs) {
        const [a, center, b] = points,
          from = a.clone().sub(center),
          to = b.clone().sub(center),
          r = Math.min(from.length(), to.length()) * 0.55
        from.normalize()
        to.normalize()
        const angle = from.angleTo(to),
          axis = from.clone().cross(to)
        if (axis.length() < 0.02) axis.copy(Math.abs(from.y) < 0.9 ? vec(0, 1) : vec(1)).cross(from)
        axis.normalize()
        const at = (t, d) =>
          project(
            from
              .clone()
              .applyAxisAngle(axis, angle * t)
              .multiplyScalar(d)
              .add(center),
          )
        const label = at(0.5, r * (wide ? 2.1 : 1.55))
        if (taken.some((q) => Math.hypot(q[0] - label[0], q[1] - label[1]) < size * 2.2)) continue
        path(Array.from({ length: 21 }, (_, i) => at(i / 20, r)))
        taken.push(label)
        write(text, clamp(label[0], 26, width - 26), clamp(label[1], size, height - size), size * 1.05)
      }
      if (list.ruler) {
        const a = project(list.ruler.a),
          b = project(list.ruler.b)
        path([a, b], [7, 6])
        write(list.ruler.text, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - size, size)
      }
      for (const { p, text } of list.charges) {
        const at = project(p),
          d = pixels(p, 0.5)
        write(text, at[0] + d, at[1] - d, size * 1.6)
      }
      if (list.arrow) {
        const o = project(vec()),
          tip = project(list.arrow),
          angle = Math.atan2(tip[1] - o[1], tip[0] - o[0]),
          across = [-Math.sin(angle), Math.cos(angle)],
          // Ok, atomların ve çiftlerin dışında kalan boş yandan geçer.
          reach = [1, -1].map((s) =>
            Math.max(
              ...list.model.points.map((p) => {
                const q = project(p)
                return s * ((q[0] - o[0]) * across[0] + (q[1] - o[1]) * across[1]) + pixels(p, 0.55)
              }),
            ),
          ),
          s = reach[0] <= reach[1] ? 1 : -1,
          far = Math.min(...reach) + 16,
          side = across.map((x) => x * s * far),
          shift = across.map((x) => x * s * 20),
          inside = ([x, y]) => [clamp(x, 14, width - 14), clamp(y, 14, height - 14)],
          half = [(tip[0] - o[0]) * 0.5, (tip[1] - o[1]) * 0.5],
          head = inside([o[0] + half[0] + side[0], o[1] + half[1] + side[1]]),
          tail = inside([o[0] - half[0] + side[0], o[1] - half[1] + side[1]])
        path([tail, head])
        c.fillStyle = LINE
        c.beginPath()
        c.lineTo(head[0] + Math.cos(angle) * 14, head[1] + Math.sin(angle) * 14)
        for (const t of [2.4, -2.4])
          c.lineTo(head[0] + Math.cos(angle + t) * 11, head[1] + Math.sin(angle + t) * 11)
        c.fill()
        write("δ⁻", head[0] + shift[0], head[1] + shift[1], size)
        write("δ⁺", tail[0] + shift[0], tail[1] + shift[1], size)
      }
      for (const l of list.labels) {
        const [x, y] = project(l.at)
        if (!l.span) {
          write(l.text, x, y, size, { alpha: l.alpha })
          continue
        }
        const fit = (width / l.span) * 0.94,
          at = clamp(x, fit / 2, width - fit / 2),
          base = Math.min(y, height - size * (l.detail ? 2.7 : 1.6))
        write(l.text, at, base, size, { fit })
        if (l.detail) write(l.detail, at, base + size * 1.2, size * 0.82, { weight: 500, fit })
      }
    },
  }
}
