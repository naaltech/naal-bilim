export const ink = "#253948",
  teal = "#087874",
  red = "#be492b",
  blue = "#3066a1",
  gray = "#647786",
  pale = "#d2dee2"
export const tau = Math.PI * 2
export const fmt = (v, d = 1) => v.toLocaleString("tr-TR", { maximumFractionDigits: d })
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
  return { ctx, path, dot, label, arrow, grid }
}
