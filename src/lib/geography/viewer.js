import * as T from "three"
import { createTerrain, features, cell, east, south, passZ, exaggeration } from "./terrain"
import { landscape } from "./landscape"

const $ = (s) => document.querySelector(s)
const canvas = $("canvas"),
  stage = $("#stage"),
  labels = $("#annotations")
const buttons = [...document.querySelectorAll("[data-mode]")]
const terrain = createTerrain(),
  places = features(terrain)
const closest = Math.min(
  ...places.flatMap((p, i) => places.slice(i + 1).map((q) => Math.hypot(q.x - p.x, q.z - p.z))),
)
const renderer = new T.WebGLRenderer({ canvas, antialias: true })
const scene = new T.Scene()
scene.background = new T.Color(0xffffff)
const camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 30000)
const { land, wall, uniforms } = landscape(terrain)
scene.add(land, wall)
const range = $("#cross input")
range.max = (2 * south) / cell
const sectionZ = () => +range.value * cell - south
const clamp = (x, min, max) => Math.min(max, Math.max(min, x))
const initial = { az: -0.33, tilt: 0.68, zoom: 1, dx: 0, dy: 0 }
let view = { ...initial },
  mode = 0,
  named = true,
  selected = -1
let width, height, scale, frame
const quiz = { order: [], pending: [], missed: new Set(), solved: false, count: 0 }
const nodes = places.map((_, i) => {
  const button = document.createElement("button")
  labels.append(button)
  button.onclick = () => (mode === 3 ? answer(i) : choose(i === selected ? -1 : i))
  return button
})
const ends = ["A", "B"].map((name) => {
  const node = document.createElement("b")
  node.textContent = name
  labels.append(node)
  return node
})
function read(title, note) {
  $("#title").textContent = title
  $("#note").textContent = note
}
function choose(index) {
  selected = index
  const place = places[index]
  if (mode === 2)
    read("A–B profili", "Çizgiyi kaydır ve izohipslerin sıklaştığı yerlerde profilin eğimine bak.")
  else if (place) read(place.name + " · " + Math.round(place.h) + " m", place.note)
  else if (mode === 0)
    read("Araziyi döndür, bir yer şekli seç.", "İzohipsler aynı yükseltideki noktaları birleştirir.")
  else read("Haritayı oku.", "Eğrilerin sıklaştığı ve seyrekleştiği yamaçları karşılaştır.")
  nodes.forEach((node, i) => node.setAttribute("aria-pressed", String(i === selected)))
  request()
}

function shuffle() {
  const ids = places.map((_, i) => i)
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[ids[i], ids[j]] = [ids[j], ids[i]]
  }
  return ids
}
function startQuiz() {
  quiz.order = shuffle()
  quiz.pending = shuffle()
  quiz.missed.clear()
  quiz.count = 0
  question()
}
function question() {
  view = { ...initial }
  quiz.solved = false
  $("#next").hidden = true
  nodes.forEach((node, i) => {
    node.className = "letter"
    node.textContent = "ABCDEFG"[quiz.order.indexOf(i)]
    node.removeAttribute("aria-pressed")
    node.disabled = false
  })
  const target = places[quiz.pending[0]]
  read(
    quiz.count < places.length ? "Soru " + (quiz.count + 1) + " / " + places.length : "Tekrar",
    target.name + " hangi harfle gösteriliyor?",
  )
  request()
}
function answer(i) {
  if (quiz.solved || !quiz.pending.length) return
  const target = quiz.pending[0],
    place = places[target]
  if (i !== target) {
    if (!quiz.pending.slice(1).includes(target)) quiz.pending.push(target)
    quiz.missed.add(target)
    nodes[i].classList.add("wrong")
    read(place.name + " için tekrar dene.", place.note)
    return
  }
  quiz.solved = true
  nodes[i].classList.add("correct")
  read("Doğru! " + place.name + " · " + Math.round(place.h) + " m", place.note)
  $("#next").hidden = false
  $("#next").textContent = quiz.pending.length === 1 ? "Sonuç" : "Sonraki"
}
$("#next").onclick = () => {
  if (!quiz.pending.length) return startQuiz()
  quiz.pending.shift()
  quiz.count++
  if (quiz.pending.length) return question()
  read(
    "Tüm yer şekillerini buldun.",
    "İlk denemede doğru sayısı " + (places.length - quiz.missed.size) + " / " + places.length + ".",
  )
  $("#next").textContent = "Yeniden dene"
}

const levels = []
function rebuildLevels() {
  levels.splice(0).forEach(({ node }) => node.remove())
  const step = (uniforms.interval.value = Number($("#spacing").value))
  for (const z of [-425, 625, -1125, 175, 975, -725, -1475]) {
    for (const hit of terrain.crossings(z, step)) {
      if (!hit.h) continue
      const node = document.createElement("span")
      node.className = "level"
      node.textContent = hit.h
      labels.append(node)
      levels.push({ ...hit, node })
    }
  }
  request()
}
function setMode(index) {
  mode = index
  stage.classList.toggle("quiz", mode === 3)
  buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === mode)))
  wall.visible = mode === 0
  uniforms.plan.value = mode !== 0
  $("#labels").hidden = mode >= 2
  $("#chart").hidden = $("#cross").hidden = mode !== 2
  $("#distance").hidden = mode === 0
  $("#next").hidden = true
  canvas.setAttribute(
    "aria-label",
    mode === 0
      ? "Araziyi yön tuşlarıyla döndür. Artı ve eksi ile yakınlığı değiştir."
      : "Kuzey üstte. Haritayı artı ve eksi ile yakınlaştır, yön tuşlarıyla kaydır.",
  )
  nodes.forEach((node, i) => {
    node.className = "landmark"
    node.innerHTML = places[i].name + "<small>" + Math.round(places[i].h) + " m</small>"
  })
  reset()
  if (mode === 3) startQuiz()
  else choose(-1)
}
function reset() {
  view = { ...initial }
  range.value = (passZ + south) / cell
  request()
}
function drawProfile() {
  const svg = $("#chart svg")
  const w = svg.clientWidth,
    h = svg.clientHeight
  const span = Math.min(w - 108, (2 * east * scale) / view.zoom)
  const base = h - 23,
    right = (w + span) / 2,
    left = (w - span) / 2
  const x = (t) => left + t * (right - left)
  const y = (v) => base - ((base - 14) * v) / 1250
  const path = terrain
    .profile(sectionZ())
    .map((v, i, arr) => x(i / (arr.length - 1)) + "," + y(v))
    .join(" ")
  let html =
    '<polygon fill="#cae8cf" points="' + left + "," + base + " " + path + " " + right + "," + base + '"/>'
  for (const v of [0, 500, 1000]) {
    html +=
      '<path stroke="#0003" stroke-dasharray="4 3" d="M' +
      left +
      " " +
      y(v) +
      "H" +
      right +
      '"/><text x="' +
      (left - 5) +
      '" text-anchor="end" y="' +
      (y(v) + 4) +
      '">' +
      v +
      " m</text>"
  }
  for (let km = 0; km <= 5; km++)
    html +=
      '<text text-anchor="middle" x="' +
      x(km / 5) +
      '" y="' +
      (h - 5) +
      '">' +
      (km === 0 ? "A · 0" : km === 5 ? "5 km · B" : km) +
      "</text>"
  svg.innerHTML = html + '<polyline stroke="#165638" stroke-width="2" fill="none" points="' + path + '"/>'
}
// Eğik bakışta, başka bir yamacın arkasına düşen yazıları gizle.
function obscured(p) {
  if (mode) return false
  const { az, tilt } = view
  for (let d = 25; d < 2300; d += 25) {
    const x = p.x + d * Math.sin(az),
      z = p.z + d * Math.cos(az)
    if (Math.abs(x) > east || Math.abs(z) > south) break
    if (terrain.height(x, z) > p.h + (d * Math.tan(tilt)) / exaggeration + 4) return true
  }
  return false
}
function position(node, x, y) {
  node.style.left = x + "px"
  node.style.top = y + "px"
}
function annotate() {
  const small = width <= 760 || innerHeight <= 605
  const used = []
  if (mode && mode !== 2) used.push({ x: 60, cy: height - 12, w: 110, h: 22 })
  const v = new T.Vector3()
  function place(node, p, w, h, lift = 0, gap = 0) {
    v.set(p.x, mode ? 0 : p.h * exaggeration, p.z).project(camera)
    // Yatay telefonda yazıyı yana al, işaretin ucu gerçek koordinatta kalsın.
    const shift =
      height < 245 && width > 600 && lift
        ? ({ "Dik yamaç": -26, "Az eğimli yamaç": 34, Boyun: -14, Vadi: 14 }[p.name] ?? 0)
        : 0
    if (lift) node.style.setProperty("--shift", shift + "px")
    const x = ((v.x + 1) * width) / 2 + shift,
      y = ((1 - v.y) * height) / 2
    const cy = y - lift
    node.hidden =
      x < w / 2 ||
      x > width - w / 2 ||
      cy < h / 2 ||
      cy > height - h / 2 ||
      ((mode !== 3 || node.tagName !== "BUTTON") &&
        used.some(
          (box) =>
            Math.abs(x - box.x) < (box.w + w) / 2 + gap && Math.abs(cy - box.cy) < (box.h + h) / 2 + gap,
        )) ||
      obscured(p)
    if (!node.hidden) {
      used.push({ x, cy, w, h })
      position(node, x, y)
    }
  }
  ends.forEach((node, i) => {
    node.hidden = mode !== 2
    if (mode === 2) place(node, { x: i ? east : -east, z: sectionZ() }, 26, 26)
  })
  const diameter = Math.min(34, Math.floor(scale * closest * 0.92))
  if (mode === 3) labels.style.setProperty("--diameter", diameter + "px")
  nodes.forEach((node, i) => {
    if (mode === 3) place(node, places[i], diameter, diameter)
    else if (!named || mode === 2) node.hidden = true
    else
      place(
        node,
        places[i],
        small ? 6.15 * places[i].name.length + 6 : 8.3 * places[i].name.length + 12,
        small ? 30 : 62,
        small ? 15 : 29,
      )
  })
  for (const p of levels) {
    if (mode === 0 || (mode === 2 && Math.abs(p.z - sectionZ()) * scale < 14)) p.node.hidden = true
    else place(p.node, p, small ? 24 : 32, 15, 0, small ? 14 : 34)
  }
}

function request() {
  if (!frame) frame = requestAnimationFrame(draw)
}
function draw() {
  frame = 0
  width = stage.clientWidth
  height = stage.clientHeight
  const ratio = Math.min(window.devicePixelRatio, 2)
  if (canvas.width !== Math.floor(width * ratio) || canvas.height !== Math.floor(height * ratio)) {
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
  }
  uniforms.ratio.value = ratio
  uniforms.section.value = mode === 2 ? sectionZ() : -10000
  const az = mode ? 0 : view.az,
    tilt = mode ? Math.PI / 2 : view.tilt
  const s = Math.sin(az),
    c = Math.cos(az),
    t = Math.sin(tilt),
    r = Math.cos(tilt)
  camera.position.set(s * r, t, c * r).multiplyScalar(15000)
  camera.up.set(-s * t, r, -c * t)
  camera.lookAt(0, 0, 0)
  const spanX = east * Math.abs(c) + south * Math.abs(s)
  const spanY = (east * Math.abs(s) + south * Math.abs(c)) * t
  const low = -spanY - 225 * exaggeration * r
  let high = spanY
  if (!mode) {
    for (let z = -south; z <= south; z += 100) {
      for (let x = -east; x <= east; x += 100) {
        high = Math.max(high, r * exaggeration * terrain.height(x, z) - (s * x + c * z) * t)
      }
    }
  }
  const margin = mode ? 36 : width < 760 ? 24 : 60
  scale =
    view.zoom *
    Math.min((width - margin) / (2 * spanX), (height - (mode ? 38 : height < 300 ? 35 : 90)) / (high - low))
  const mid = (low + high) / 2 + (mode ? 0 : height < 300 ? 10 : 24) / scale
  const halfW = width / 2 / scale,
    halfH = height / 2 / scale
  view.dx = clamp(view.dx, -Math.max(0, spanX - halfW * 0.75), Math.max(0, spanX - halfW * 0.75))
  const limitY = Math.max(0, (high - low) / 2 - halfH * 0.75)
  view.dy = clamp(view.dy, -limitY, limitY)
  if (mode === 2) {
    // Yakın planda bile kesit çizgisi görünsün.
    const room = halfH - 19 / scale
    view.dy = clamp(view.dy, -sectionZ() - room, -sectionZ() + room)
  }
  camera.left = -halfW - view.dx
  camera.right = halfW - view.dx
  camera.top = mid + halfH + view.dy
  camera.bottom = mid - halfH + view.dy
  camera.updateProjectionMatrix()
  renderer.render(scene, camera)
  $("#scale").textContent = Math.round(view.zoom * 100) + "%"
  $("#compass").style.transform = "rotate(" + Math.atan2(s, c * t) + "rad)"
  const meters = scale > 0.15 ? 500 : 1000
  $("#distance").style.width = scale * meters + "px"
  $("#distance").textContent = meters === 500 ? "500 m" : "1 km"
  if (mode === 2) drawProfile()
  annotate()
  $("#loading").hidden = true
}
function zoom(factor, x = width / 2, y = height / 2) {
  const next = clamp(view.zoom * factor, 1, 4)
  const diff = (1 - view.zoom / next) / scale
  view.dx -= (x - width / 2) * diff
  view.dy -= (y - height / 2) * diff
  view.zoom = next
  if (next === 1) view.dx = view.dy = 0
  request()
}
function move(dx, dy, pan = false) {
  if (mode || pan) {
    view.dx += dx / scale
    view.dy += dy / scale
  } else {
    view.az -= dx * 0.008
    view.tilt = clamp(view.tilt + dy * 0.006, 0.29, 1.56)
  }
  request()
}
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
buttons.forEach((button, i) => (button.onclick = () => setMode(i)))
$("#plus").onclick = () => zoom(1.25)
$("#minus").onclick = () => zoom(0.8)
$("#scale").onclick = () => zoom(1 / view.zoom)
$("#reset").onclick = reset
$("#labels").onclick = () => {
  named = !named
  $("#labels").setAttribute("aria-pressed", String(named))
  choose(-1)
}
$("#spacing").onchange = rebuildLevels
range.oninput = request
new ResizeObserver(request).observe(stage)
rebuildLevels()
setMode(0)
