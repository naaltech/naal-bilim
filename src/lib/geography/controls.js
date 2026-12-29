export function controls(canvas, zoom, move, reset, resetZoom) {
  const $ = (selector) => document.querySelector(selector)
  const pointers = new Map()
  const distance = () => {
    const [a, b] = pointers.values()
    return Math.hypot(a.x - b.x, a.y - b.y)
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, e)
  }
  canvas.onpointermove = (e) => {
    const last = pointers.get(e.pointerId)
    if (!last) return
    const old = pointers.size === 2 ? distance() : 0
    pointers.set(e.pointerId, e)
    if (old) {
      zoom(distance() / old, e.offsetX, e.offsetY)
      move((e.x - last.x) / 2, (e.y - last.y) / 2, true)
    } else move(e.x - last.x, e.y - last.y, e.shiftKey || e.buttons === 2)
  }
  canvas.onlostpointercapture = (e) => pointers.delete(e.pointerId)
  canvas.oncontextmenu = (e) => e.preventDefault()
  canvas.onwheel = (e) => {
    e.preventDefault()
    zoom(Math.exp(-e.deltaY * 0.0015), e.offsetX, e.offsetY)
  }
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || $("dialog").open || e.target.matches("input,select")) return
    if (e.key === "+" || e.key === "=") zoom(1.25)
    else if (e.key === "-") zoom(0.8)
    else if (e.key === "0") reset()
    else if (e.key.startsWith("Arrow")) {
      move(
        e.key === "ArrowLeft" ? -18 : e.key === "ArrowRight" ? 18 : 0,
        e.key === "ArrowUp" ? 18 : e.key === "ArrowDown" ? -18 : 0,
        e.shiftKey,
      )
    } else return
    e.preventDefault()
  })
  $("#plus").onclick = () => zoom(1.25)
  $("#minus").onclick = () => zoom(0.8)
  $("#scale").onclick = resetZoom
  $("#reset").onclick = reset
}
