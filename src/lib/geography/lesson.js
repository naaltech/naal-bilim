import * as T from "three"
import { acceleratedRaycast, MeshBVH } from "three-mesh-bvh"
import { controls } from "./controls"
import { globe, texture } from "./globe"
import { landscapes } from "./landscapes"
import { atmosphere } from "./atmosphere"
import { earthProcesses } from "./geology"
import { landforms } from "./landforms"
const lessons = { ...landscapes, ...atmosphere, ...earthProcesses, ...landforms }

const $ = (s) => document.querySelector(s)
const slug = $("#relief").dataset.lesson
const seasons = slug === "mevsimler",
  coords = slug === "koordinatlar",
  fault = slug === "faylar"
const canvas = $("#stage canvas"),
  stage = $("#stage"),
  labels = $("#annotations")
const tabs = [...document.querySelectorAll("nav [data-mode]")]
const practice = $("#practice"),
  answers = $("#answers"),
  adjust = $("#adjust"),
  range = $("#adjust input")
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 100)
const renderer = new T.WebGLRenderer({ canvas, antialias: true })
scene.background = new T.Color(0xffffff)
const clamp = T.MathUtils.clamp
let model,
  mode = 0,
  az,
  elevation,
  zoom = 1,
  dx = 0,
  dy = 0,
  frame
let named = true,
  selected = -1,
  quiz = false,
  solved = false
let latitude = 41,
  longitude = 29,
  fraction = 0.76
let bounds = [],
  value
const hemisphere = $("#hemisphere")
function read(title, note) {
  $("#title").textContent = title
  $("#note").textContent = note
}
function explain(i = -1) {
  selected = i
  if (quiz) read("Kendini dene", model.question[0])
  else if (i < 0) read(...model.caption)
  else read(model.pins[i][0], model.pins[i][2])
  Array.from(labels.children).forEach((node, k) => node.setAttribute("aria-pressed", String(k === i)))
  request()
}
function exercise(enabled) {
  quiz = enabled
  solved = false
  practice.setAttribute("aria-pressed", String(quiz))
  practice.textContent = quiz ? "İncele" : "Kendini dene"
  answers.hidden = !quiz
  $("#labels").disabled = quiz
  range.disabled = quiz
  const [question, a, b, correct, reason] = model.question
  Array.from(answers.children).forEach((button, i) => {
    button.textContent = i ? b : a
    button.className = ""
    button.onclick = () => {
      if (solved) return
      solved = i === correct
      button.className = solved ? "correct" : "wrong"
      if (solved) read("Doğru!", reason)
      else read("Tekrar dene.", question)
    }
  })
  explain()
}
function request() {
  if (!frame) frame = requestAnimationFrame(draw)
}
function resetCamera() {
  ;[az, elevation] = model.home
  zoom = 1
  dx = dy = 0
  request()
}
function build() {
  if (model) {
    scene.remove(model.group)
    model.group.traverse((o) => {
      o.geometry?.dispose()
      o.material?.dispose()
    })
  }
  model =
    seasons || coords
      ? globe(seasons, mode, latitude, longitude)
      : lessons[slug](mode, Number(hemisphere?.value ?? 1))
  // Döndürürken her etiket için yüz binlerce üçgeni tek tek sınama.
  model.solid.traverse((mesh) => {
    if (!mesh.isMesh || mesh.geometry.attributes.position.count < 1000) return
    mesh.geometry.boundsTree = new MeshBVH(mesh.geometry)
    mesh.raycast = acceleratedRaycast
  })
  scene.add(model.group)
  labels.replaceChildren()
  model.pins.forEach(([name], i) => {
    const button = document.createElement("button")
    button.textContent = name
    button.className = "feature"
    button.onclick = () => explain(i === selected ? -1 : i)
    labels.append(button)
  })
  // Kamerayı gerçek yüzeyden örneklenen izdüşüme sığdır.
  bounds = []
  function measure() {
    model.group.updateMatrixWorld()
    model.group.traverse((o) => {
      if (!o.geometry) return
      const positions = o.geometry.attributes.position
      const step = Math.max(1, Math.floor(positions.count / 1800))
      for (let i = 0; i < positions.count; i += step)
        bounds.push(new T.Vector3().fromBufferAttribute(positions, i).applyMatrix4(o.matrixWorld))
    })
  }
  if (fault) {
    model.update(0)
    measure()
    model.update(1)
    measure()
    model.update(fraction)
  } else if (model.control) {
    const { min, max, initial } = model.control
    value ??= initial
    for (const v of [min, max, value]) {
      model.update(v)
      measure()
    }
  } else if (!coords) measure()
}
function setMode(next) {
  mode = next
  tabs.forEach((b, i) => b.setAttribute("aria-pressed", String(i === mode)))
  build()
  const control = model.control
  adjust.hidden = !(seasons || coords || fault || control)
  const lon = coords && mode === 1
  const limit = lon ? 180 : 89
  const label = control?.label ?? (fault ? "Kayma" : lon ? "Boylam" : "Enlem")
  $("label span").textContent = label
  range.setAttribute("aria-label", label)
  range.min = control?.min ?? (fault ? 0 : -limit)
  range.max = control?.max ?? (fault ? 100 : limit)
  range.value = control ? value : fault ? Math.round(fraction * 100) : lon ? longitude : latitude
  output()
  resetCamera()
  exercise(false)
}
function output() {
  const angle = +range.value
  const dir = coords && mode === 1 ? (angle > 0 ? "D" : "B") : angle > 0 ? "K" : "G"
  const text = model.control
    ? model.control.format(angle)
    : fault
      ? "%" + angle
      : Math.abs(angle) + "°" + (angle ? " " + dir : "")
  $("#adjust output").textContent = text
  range.setAttribute("aria-valuetext", text)
}
range.oninput = () => {
  output()
  if (model.control) {
    value = +range.value
    model.update(value)
  } else if (fault) {
    fraction = +range.value / 100
    model.update(fraction)
  } else {
    const lon = coords && mode === 1
    const oldAz = az - model.home[0],
      oldEl = elevation - model.home[1]
    if (lon) longitude = +range.value
    else latitude = +range.value
    model.update(latitude, longitude)
    az = model.home[0] + oldAz
    elevation = clamp(model.home[1] + oldEl, -1.52, 1.52)
  }
  explain()
}
const ray = new T.Raycaster()
ray.firstHitOnly = true
function annotate(w, h, portrait) {
  const svg = $("#leaders")
  const show = named && !quiz
  labels.hidden = !show
  svg.style.display = show ? "" : "none"
  if (!show) return
  const items = []
  const direction = camera.getWorldDirection(new T.Vector3())
  model.pins.forEach(([, pos], i) => {
    const button = labels.children[i]
    const point = new T.Vector3(...pos),
      v = point.clone().project(camera)
    const x = ((1 + v.x) * w) / 2,
      y = ((1 - v.y) * h) / 2
    ray.set(point.addScaledVector(direction, -30), direction)
    ray.far = 29.968
    button.hidden = x < 4 || x > w - 4 || y < 4 || y > h - 4 || ray.intersectObject(model.solid).length > 0
    if (!button.hidden) items.push({ button, x, y, i })
  })
  let html = ""
  const main = portrait ? "y" : "x",
    cross = portrait ? "x" : "y"
  items.sort((a, b) => a[main] - b[main])
  const split =
    items.length === 1 ? Number(items[0][main] < (portrait ? h : w) / 2) : Math.ceil(items.length / 2)
  for (const [side, list] of [items.slice(0, split), items.slice(split)].entries()) {
    list.sort((a, b) => a[cross] - b[cross])
    list.forEach(({ button, x, y, i }, k) => {
      const inset = button.offsetWidth / 2 + 8
      const u = portrait ? clamp(((k + 0.5) * w) / list.length, inset, w - inset) : side ? w - inset : inset
      const v = portrait ? (side ? h - 25 : 25) : (h * (k + 1)) / (list.length + 1)
      button.style.left = u + "px"
      button.style.top = v + "px"
      const line = portrait
        ? `M${u},${v} V${side ? h - 47 : 47} L${x},${y}`
        : `M${u},${v} H${side ? w - 147 : 147} L${x},${y}`
      html += `<g class="${i === selected ? "active" : ""}"><path d="${line}" stroke="white" stroke-width="3"/><path d="${line}" stroke="currentColor"/><circle cx="${x}" cy="${y}" r="4" stroke="white" stroke-width="1.5" fill="currentColor"/></g>`
    })
  }
  svg.innerHTML = html
}
function draw() {
  frame = 0
  const w = stage.clientWidth,
    h = stage.clientHeight
  if (!w || !h) return
  const ratio = Math.min(devicePixelRatio, 2)
  if (canvas.width !== Math.floor(w * ratio) || canvas.height !== Math.floor(h * ratio)) {
    renderer.setPixelRatio(ratio)
    renderer.setSize(w, h, false)
  }
  const portrait = w < 680 && h > 260
  const right = new T.Vector3(Math.cos(az), 0, -Math.sin(az))
  camera.position.setFromSphericalCoords(22, Math.PI / 2 - elevation, az)
  camera.up.crossVectors(camera.position, right).normalize()
  camera.lookAt(0, 0, 0)
  let left = Infinity,
    bottom = Infinity,
    top = -Infinity,
    end = -Infinity
  if (coords) {
    end = top = 2.11
    left = bottom = -end
  } else {
    if (seasons) {
      end = top = 2.12
      left = bottom = -end
    }
    for (const p of bounds) {
      const x = right.dot(p),
        y = camera.up.dot(p)
      left = Math.min(left, x)
      end = Math.max(end, x)
      bottom = Math.min(bottom, y)
      top = Math.max(top, y)
    }
  }
  const padX = portrait ? 24 : Math.min(w * 0.43, 334)
  const padY = portrait ? 122 : h < 300 ? 18 : 54
  const scale = zoom * Math.min((w - padX) / (end - left), (h - padY) / (top - bottom))
  const cx = (end + left) / 2,
    cy = (top + bottom) / 2
  const limitX = Math.max(0, (scale * (end - left)) / 2 - w * 0.25)
  const limitY = Math.max(0, (scale * (top - bottom)) / 2 - h * 0.25)
  dx = clamp(dx, -limitX, limitX)
  dy = clamp(dy, -limitY, limitY)
  camera.left = cx - (w / 2 + dx) / scale
  camera.right = cx + (w / 2 - dx) / scale
  camera.top = cy + (h / 2 + dy) / scale
  camera.bottom = cy - (h / 2 - dy) / scale
  camera.updateProjectionMatrix()
  renderer.render(scene, camera)
  $("#scale").textContent = Math.round(zoom * 100) + "%"
  annotate(w, h, portrait)
  $("#loading").hidden = true
}
function magnify(factor, x = stage.clientWidth / 2, y = stage.clientHeight / 2) {
  const next = clamp(zoom * factor, 1, 4)
  dx = next === 1 ? 0 : (dx * next) / zoom + (x - stage.clientWidth / 2) * (1 - next / zoom)
  dy = next === 1 ? 0 : (dy * next) / zoom + (y - stage.clientHeight / 2) * (1 - next / zoom)
  zoom = next
  request()
}
function move(x, y, pan) {
  if (pan) {
    dx += x
    dy += y
  } else {
    az -= x * 0.008
    elevation = clamp(elevation + y * 0.007, coords || seasons ? -1.51 : 0.015, 1.51)
  }
  request()
}
async function init() {
  if (coords || seasons) await texture()
  setMode(0)
  controls(
    canvas,
    magnify,
    move,
    () => {
      latitude = 41
      longitude = 29
      fraction = 0.76
      value = undefined
      setMode(mode)
    },
    () => magnify(1 / zoom),
  )
  tabs.forEach((button, i) => (button.onclick = () => setMode(i)))
  $("#labels").onclick = () => {
    named = !named
    $("#labels").setAttribute("aria-pressed", String(named))
    explain()
  }
  if (hemisphere) hemisphere.onchange = () => setMode(mode)
  practice.onclick = () => exercise(!quiz)
  new ResizeObserver(request).observe(stage)
}
init().catch((error) => {
  $("#loading").textContent = "Model yüklenemedi. Sayfayı yenileyerek tekrar dene."
  console.error(error)
})
