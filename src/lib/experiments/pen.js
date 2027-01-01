import { clamp } from "./model.js"
export const ink = "#253948",
  teal = "#087874",
  red = "#be492b",
  blue = "#3066a1",
  gray = "#647786",
  pale = "#d2dee2"
export const tau = Math.PI * 2
export const fmt = (v, d = 1) =>
  (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toLocaleString("tr-TR", { maximumFractionDigits: d }).replace("-", "−")
// Verilen aralığı en çok n parçaya bölen 1, 2, 5, 10… adımı.
export function nice(span, n = 5) {
  const p = 10 ** Math.floor(Math.log10(span / n))
  return [1, 2, 5, 10].map((m) => m * p).find((d) => d * n >= span * 0.999)
}
export function pen(ctx) {
  function path(points, color = ink, w = 2, fill = null, dashed = false) {
    ctx.beginPath()
    for (const p of points) ctx.lineTo(...p)
    if (fill) {
      ctx.fillStyle = fill
      ctx.fill()
    }
    if (dashed) ctx.setLineDash([7, 6])
    ctx.strokeStyle = color
    ctx.lineWidth = w
    ctx.stroke()
    if (dashed) ctx.setLineDash([])
  }
  function dot(x, y, r, color, edge = "white", width = 2) {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, tau)
    ctx.fillStyle = color
    ctx.fill()
    ctx.lineWidth = width
    ctx.strokeStyle = edge
    ctx.stroke()
  }
  function label(text, x, y, color = ink, size = 21, align = "center") {
    size = Math.max(size, tools.smallest)
    ctx.font = "550 " + size + "px 'Geist Variable',sans-serif"
    ctx.textAlign = align
    ctx.textBaseline = "middle"
    ctx.fillStyle = color
    ctx.fillText(text, x, y)
  }
  function arrow(a, b, color = teal, w = 3, size = 12) {
    const t = Math.atan2(b[1] - a[1], b[0] - a[0])
    const side = (sign) => [b[0] - size * Math.cos(t + sign * 0.46), b[1] - size * Math.sin(t + sign * 0.46)]
    path([a, b], color, w)
    path([side(-1), b, side(1)], color, 1, color)
  }
  function grid(x, y, w, h, gap) {
    for (let i = 0; i <= w; i += gap)
      path(
        [
          [x + i, y],
          [x + i, y + h],
        ],
        pale,
        1,
      )
    for (let i = 0; i <= h; i += gap)
      path(
        [
          [x, y + i],
          [x + w, y + i],
        ],
        pale,
        1,
      )
  }
  function rect(x, y, w, h, color, fill = null, width = 2) {
    ctx.beginPath()
    ctx.rect(x, y, w, h)
    if (fill) {
      ctx.fillStyle = fill
      ctx.fill()
    }
    if (!color) return
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke()
  }
  // Ölçekli eksenleri çizer, değerleri çizim noktasına çeviren işlevi döndürür.
  function chart([x, y, w, h], [x0, x1], [y0, y1], title, { nx = 4, ny = 4, unit = "" } = {}) {
    const at = (a, b) => [x + ((a - x0) / (x1 - x0)) * w, y + h - ((b - y0) / (y1 - y0)) * h]
    const dx = nice(x1 - x0, nx),
      dy = nice(y1 - y0, ny)
    for (let i = Math.ceil(x0 / dx - 1e-6); i * dx <= x1 + dx * 1e-6; i++) {
      const [px] = at(i * dx, y0)
      path([[px, y], [px, y + h]], pale, 1)
      label(fmt(i * dx, 2), px, y + h + 17, gray, 16)
    }
    for (let i = Math.ceil(y0 / dy - 1e-6); i * dy <= y1 + dy * 1e-6; i++) {
      const [, py] = at(x0, i * dy)
      path([[x, py], [x + w, py]], pale, 1)
      label(fmt(i * dy, 2), x - 8, py, gray, 16, "right")
    }
    path([[x, y], [x, y + h]], ink, 2)
    const zero = at(x0, clamp(0, y0, y1))[1]
    path([[x, zero], [x + w, zero]], ink, 2)
    label(title, x - 4, y - 20, ink, 18, "left")
    if (unit) label(unit, x + w, y + h + 38, gray, 16, "right")
    return at
  }
  const tools = { ctx, path, dot, label, arrow, grid, rect, chart, smallest: 0 }
  return tools
}
