import { pen, fmt } from "./pen.js"
import { experiments } from "./list.js"

const $ = (s) => document.querySelector(s)
const slug = $("#math").dataset.model
const canvas = $("canvas"),
  ctx = canvas.getContext("2d")
const inputs = [...document.querySelectorAll(".settings input")]
const choices = [...document.querySelectorAll("[data-choice]")]
const tasks = [...document.querySelectorAll("[data-task]")]
const motion = $("#motion")
// Her sayfa yalnız kendi deneyinin dosyasını indirir.
const files = {
  physics: () => import("./physics.js"),
  electric: () => import("./electric.js"),
  current: () => import("./current.js"),
  mechanics: () => import("./mechanics.js"),
  energy: () => import("./energy.js"),
  fluids: () => import("./fluids.js"),
  light: () => import("./light.js"),
  math: () => import("./math.js"),
}
const [file, part] = experiments[slug]
const sim = (await files[file]())[part]
const fractal = slug === "mandelbrot"
let state, frame, last, drag, unit, sliding
const tools = pen(ctx)
function request() {
  if (!frame) frame = requestAnimationFrame(render)
}
// Gecikmeli yeniden çizim; aynı anda yalnız bir bekleyen zamanlayıcı olur.
let timer = 0
function later(delay) {
  if (!delay) return request()
  if (timer) return
  timer = setTimeout(() => {
    timer = 0
    request()
  }, delay)
}
function reset() {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
  sliding = false
  state = { choice: 0, playing: false, live: false, time: 0, calm, request: later }
  for (const input of inputs) state[input.id] = +input.defaultValue
  sim.init?.(state)
  request()
}
function write(el, text) {
  if (el.textContent !== text) el.textContent = text
}
function render(now) {
  frame = 0
  if (!canvas.width || !canvas.height) return
  // live, düğmeye basılmadan süren kısa hareketlerdir: cismin yeni yerine yerleşmesi gibi.
  if (state.playing || state.live) {
    sim.tick(state, last ? Math.min(0.05, (now - last) / 1000) : 0)
    last = now
  }
  if (state.playing || state.live) request()
  else last = 0
  unit = Math.min(canvas.width / 720, canvas.height / 448)
  // Telefonda çizim küçülür; yazılar en az 9 piksel kalır.
  tools.smallest = Math.min(19, (9 * canvas.width) / canvas.clientWidth / unit)
  ctx.setTransform(unit, 0, 0, unit, canvas.width / 2 - 360 * unit, canvas.height / 2 - 224 * unit)
  ctx.clearRect(-720, -448, 2160, 1344)
  ctx.lineCap = ctx.lineJoin = "round"
  ctx.save()
  const { note, stats, reading = "", formula = "" } = sim.draw(state, tools)
  ctx.restore()
  write($("#note"), note)
  write($("#reading"), reading)
  write($("#formula"), formula)
  // Ayar sürüklenirken geçilen değerler sayılmaz, bırakılan değer sayılır.
  const busy = sliding || (drag && !sim.handheld)
  tasks.forEach((item, i) => {
    if (busy || item.dataset.done || !sim.tasks[i](state)) return
    item.dataset.done = "true"
    item.querySelector(".state").textContent = "Tamamlandı: "
  })
  if (motion) {
    write($("#action"), state.playing ? "Duraklat" : motion.dataset.action)
    $("#play").hidden = state.playing
    $("#pause").hidden = !state.playing
  }
  if (fractal) {
    write($("#scale"), state.zoom.toLocaleString("tr-TR", { maximumFractionDigits: 1 }) + "×")
    // Bir pikselin genişliğini gösterecek kadar basamak yazılır.
    const digits = Math.min(16, Math.max(8, Math.ceil(Math.log10((state.zoom * 720) / 3.8)) + 1))
    write(
      $("#coordinates"),
      [state.x, state.y]
        .map((n) => (Math.abs(n) < 0.5 * 10 ** -digits ? 0 : n).toFixed(digits).replace(".", ","))
        .join(" · "),
    )
  }
  const locked = sim.locked?.(state) ?? []
  for (const input of inputs) {
    input.value = state[input.id]
    input.disabled = locked.includes(input.id)
    const unit = input.dataset.unit,
      text = fmt(+input.value, 2)
    write($("#" + input.id + "-value"), unit === "%" ? "%" + text : text + unit)
  }
  choices.forEach((b, i) => b.setAttribute("aria-pressed", String(i === state.choice)))
  const bar = $("#stats")
  if (bar.dataset.value !== JSON.stringify(stats)) {
    bar.dataset.value = JSON.stringify(stats)
    bar.replaceChildren(
      ...stats.map(([number, title]) => {
        const cell = document.createElement("span"),
          b = document.createElement("b")
        b.textContent = number
        cell.append(b, title)
        return cell
      }),
    )
  }
}
choices.forEach(
  (button, i) =>
    (button.onclick = () => {
      state.choice = i
      sim.select?.(state, i)
      request()
    }),
)
for (const input of inputs) {
  input.oninput = () => {
    sliding = true
    state[input.id] = +input.value
    sim.change?.(state, input.id)
    request()
  }
  input.onchange = () => {
    sliding = false
    request()
  }
}
if (motion)
  motion.onclick = () => {
    state.playing = !state.playing
    if (state.playing) sim.start?.(state)
    request()
  }
$("#reset").onclick = reset
if (fractal) {
  $("#plus").onclick = () => {
    sim.zoom(state, 2)
    request()
  }
  $("#minus").onclick = () => {
    sim.zoom(state, 0.5)
    request()
  }
  $("#scale").onclick = reset
}
function point(e) {
  const box = canvas.getBoundingClientRect()
  return [
    ((e.clientX - box.left - box.width / 2) * canvas.width) / box.width / unit + 360,
    ((e.clientY - box.top - box.height / 2) * canvas.height) / box.height / unit + 224,
  ]
}
if (sim.pointer) {
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    drag = { id: e.pointerId, start: point(e) }
    sim.pointer(state, ...drag.start, drag, "down")
    request()
  }
  const move = (e, type) => {
    if (drag?.id !== e.pointerId) return
    sim.pointer(state, ...point(e), drag, type)
    request()
  }
  canvas.onpointermove = (e) => move(e, "move")
  canvas.onpointerup = (e) => move(e, "up")
  canvas.onlostpointercapture = () => {
    drag = null
    state.panning = false
    request()
  }
} else {
  canvas.style.touchAction = "pan-y"
  canvas.style.cursor = "default"
}
canvas.onkeydown = (e) => {
  if (e.key === "0") reset()
  else if (e.key === " " && motion) motion.click()
  else if (!sim.key?.(state, e.key)) return
  e.preventDefault()
  request()
}
new ResizeObserver(() => {
  const ratio = Math.min(devicePixelRatio, 2)
  canvas.width = Math.round(canvas.clientWidth * ratio)
  canvas.height = Math.round(canvas.clientHeight * ratio)
  request()
}).observe(canvas)
reset()
