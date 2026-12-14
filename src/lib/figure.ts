export const ink = "#473931",
  red = "#b43e2c",
  tau = Math.PI * 2
export function figure(canvas: HTMLCanvasElement) {
  const c = canvas.getContext("2d")!
  function fit(w: number, h: number) {
    const scale = Math.min(2, devicePixelRatio) * Math.min(canvas.clientWidth / w, canvas.clientHeight / h)
    canvas.width = Math.round(w * scale)
    canvas.height = Math.round(h * scale)
    c.scale(scale, scale)
    c.lineCap = "round"
    c.lineJoin = "round"
  }
  function line(x: number, y: number, X: number, Y: number, color = ink, width = 1.4) {
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(X, Y)
    c.strokeStyle = color
    c.lineWidth = width
    c.stroke()
  }
  function oval(x: number, y: number, r: number, fill = "", stroke = ink, h = r, rotation = 0, width = 1.4) {
    c.beginPath()
    c.ellipse(x, y, r, h, rotation, 0, tau)
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    if (stroke) {
      c.strokeStyle = stroke
      c.lineWidth = width
      c.stroke()
    }
  }
  function label(value: string, x: number, y: number, color = ink, size = 21) {
    c.fillStyle = color
    c.font = "500 " + size + 'px "Geist Variable", sans-serif'
    c.textAlign = "center"
    c.fillText(value, x, y)
  }
  return { c, fit, line, oval, label }
}
