import { Euler, Quaternion } from "three"
import { spatialModels } from "./spatial.js"
import { draw, view } from "./draw.js"
import { solids, stripPosition } from "./geometry.js"

const $ = (selector) => document.querySelector(selector)
const canvas = $("canvas")
const slug = $("#math").dataset.model
const spatial = spatialModels[slug]
const ctx = spatial ? null : canvas.getContext("2d")
let drawSpatial
if (spatial) {
  import("./spatial-draw.js").then(({ spatialRenderer }) => {
    drawSpatial = spatialRenderer(canvas, slug)
    request()
  }).catch(() => {
    $("#loading").textContent = "3B görünüm açılamadı. WebGL desteğini kontrol edip sayfayı yenile."
  })
}
const cube = slug === "tesseract",
  ribbon = slug === "mobius-seridi",
  klein = slug === "klein-sisesi"
const [upper, lower] = document.querySelectorAll("#flat-strip .edge")
const marker = $("#marker")
const choices = [...document.querySelectorAll("[data-choice]")]
const planes = [...document.querySelectorAll("[data-plane]")]
const reduced = matchMedia("(prefers-reduced-motion: reduce)")
const start = spatial ? Number($("#math").dataset.start) : cube ? 4 : ribbon || klein ? 0 : 3
const state = { slug }
const tracing = () => ribbon || (klein && state.choice === 0)
let playing, plane, frame, last, transition
function reset() {
  Object.assign(state, {
    choice: start,
    rotation: spatial ? new Quaternion().setFromEuler(new Euler(...spatial.angles, "ZXY")) : view(slug),
    zoom: 1,
    perspective: 80,
    angles: [0, 0, 0],
    dimension: 4,
    progress: 0,
    fold: 100,
    assembling: false,
    w: 0,
    wire: false,
    spin: false,
    cut: false,
    gap: 65,
  })
  plane = 0
  transition = null
  playing = false
  for (const input of document.querySelectorAll("input")) {
    input.value = input.defaultValue
    input.checked = false
  }
  if (spatial) {
    state.detail = $("#detail").checked = slug !== "menger-sungeri"
    initRange()
  }
  update()
}
function initRange() {
  const [min, max, value] = spatial.range(state.choice)
  Object.assign($("#amount"), { min, max, value, disabled: min === max })
  state.amount = value
}
function stats(items) {
  $("#stats").replaceChildren(
    ...items.map(([value, title]) => {
      const cell = document.createElement("span"),
        number = document.createElement("b")
      number.textContent = value
      cell.append(number, title)
      return cell
    }),
  )
}
function update() {
  const i = state.choice
  choices.forEach((button, n) => button.setAttribute("aria-pressed", i === n))
  if (spatial) {
    if (state.dataChoice !== i || state.dataAmount !== state.amount) {
      state.data = spatial.calculate(i, state.amount)
      state.dataChoice = i
      state.dataAmount = state.amount
      $("#note").textContent = state.data.note
      $("#amount-value").textContent = state.data.value
      stats(state.data.stats)
    }
  } else if (cube) {
    $("#higher").hidden = i !== 4
    $("#slicing").hidden = !state.cut
    planes.forEach((button, n) => button.setAttribute("aria-pressed", plane === n))
    $("#pers").textContent = "%" + state.perspective
    $("#position").textContent = (state.w <= -0.005 ? "−" : "") + Math.abs(state.w).toFixed(2).replace(".", ",")
    $("#note").textContent = [
      "Noktanın boyutu yoktur. 1D’yi seçerek noktayı bir doğrultuda uzat.",
      "Noktanın iki konumunu birleştiren doğru parçası tek boyutludur.",
      "Doğru parçasını kendine dik bir yönde kendi uzunluğu kadar öteleyince bir kare oluşur.",
      "Kareyi düzlemine dik bir yönde öteleyince bir küp oluşur. Bir sonraki eksen W.",
      state.cut
        ? "Kırmızı çizgiler üç boyutlu kesiti gösterir. W konumunu değiştirerek kesiti tara."
        : "W ekseni boyunca iki küpü birleştiren ayrıtlar yeşil. Dönüş açısını değiştirerek izdüşümü incele.",
    ][i]
    const counts = [[1], [2, 1], [4, 4, 1], [8, 12, 6, 1], [16, 32, 24, 8]][i]
    stats(counts.map((v, j) => [v, ["köşe", "ayrıt", "kare yüz", "kübik hücre"][j]]))
  } else if (ribbon) {
    $("#note").textContent = i
      ? "Şeridi bükmeden birleştirince iki ayrı sınır oluşur. Kırmızı nokta bir turda A’ya döner."
      : "Şeridin bir ucunu yarım tur çevirip aynı harfleri birleştir. İki uzun kenar tek bir sınır oluşturur."
    $(".paper").classList.toggle("straight", Boolean(i))
    upper.dataset.end = i ? "A" : "B"
    lower.dataset.end = i ? "B" : "A"
    lower.querySelector("span").hidden = Boolean(i)
    stats([
      [i ? 0 : 180, "derece büküm"],
      [i ? 2 : 1, "sınır eğrisi"],
      [i ? 1 : 2, "tur"],
    ])
  } else if (klein) {
    $("#separation").hidden = i !== 1
    $("#flat-strip").hidden = $("#travel").hidden = $("#spin").hidden = !tracing()
    $("#spin").setAttribute("aria-pressed", state.spin)
    $("#spin").textContent = state.spin ? "Durdur" : "Döndür"
    $("#note").textContent = [
      "Bu 2B yüzeyin boynu 3B modelde gövdeyi keser. 4B uzayda kesişmeden geçebilir. Şemada aynı harfler birleşir.",
      "Yüzeyi boyuna ikiye ayırınca iki Möbius şeridi oluşur. Aralığı artırıp modeli yana çevir.",
      "Parçalardan birini incele. İki kesik kenar, birleşme yerinde tek bir sınır eğrisi oluşturur.",
    ][i]
    stats([
      [i === 1 ? 2 : 1, "parça"],
      [i === 0 ? 0 : i === 1 ? 2 : 1, "sınır eğrisi"],
      [0, "Euler karakteristiği"],
    ])
  } else {
    const { vertices, edges, faces } = solids[i]
    $("#note").textContent = "Euler bağıntısı · Köşe − ayrıt + yüz = 2"
    stats([
      [vertices.length, "köşe"],
      [edges.length, "ayrıt"],
      [faces.length, "yüz"],
      [["Üçgen", "Kare", "Üçgen", "Beşgen", "Üçgen"][i], "yüz tipi"],
    ])
  }
  if (ribbon || klein) {
    $("#folding").hidden = !tracing()
    $("#assemble").textContent = state.assembling
      ? "Duraklat"
      : state.fold === 100
        ? "Katlamayı izle"
        : "Katla"
    $("#progress").disabled = state.fold < 100
    $("#marker").hidden = state.fold < 100
    if (state.fold < 100)
      stats([[klein ? "Kare → tüp → şişe" : i ? "Şerit → silindir" : "Şerit → yarım tur → Möbius", ""]])
  }
  const label = ribbon ? "Sınırı izle" : tracing() ? "Yolu izle" : cube && i === 4 ? "4D döndür" : "Döndür"
  $("#action").textContent = playing ? "Duraklat" : label
  $("#motion").disabled = (cube && i === 0) || state.fold < 100
  $("#play").hidden = playing
  $("#pause").hidden = !playing
  $("#scale").textContent = Math.round(state.zoom * 100) + "%"
  request()
}
function request() {
  if (!frame) frame = requestAnimationFrame(render)
}
function rotate(x, y) {
  state.rotation.premultiply(new Quaternion().setFromEuler(new Euler(x, y, 0))).normalize()
  request()
}
function render(now) {
  frame = 0
  const dt = Math.max(0, Math.min(0.05, (now - last) / 1000 || 0))
  last = now
  if (transition) {
    const t = Math.max(0, Math.min(1, (now - transition.start) / transition.duration))
    state.dimension = transition.from + (state.choice - transition.from) * t
    if (t >= 1) {
      state.dimension = state.choice
      transition = null
    } else request()
  }
  if (state.assembling) {
    state.fold = Math.min(100, state.fold + dt * (ribbon ? 18 : 12))
    if (state.fold === 100) {
      state.assembling = false
      update()
    } else request()
  }
  if (state.spin) rotate(0, dt * 0.4)
  if (playing) {
    if (tracing()) {
      state.progress = Math.min(100, state.progress + dt * (state.choice ? 25 : 12.5))
      if (state.progress === 100) {
        playing = false
        update()
      }
    } else if (cube && state.choice === 4) {
      state.angles[plane] = (state.angles[plane] + dt * 19) % 360
    } else rotate(0, dt * 0.4)
    request()
  }
  if (cube) {
    $("#angle").value = Math.round(state.angles[plane])
    $("#degrees").textContent = $("#angle").value + "°"
  }
  if (tracing()) {
    $("#fold").value = state.fold
    $("#stage").textContent =
      state.fold === 100
        ? "Birleşti"
        : state.fold === 0
          ? "Düz"
          : klein
            ? state.fold <= 40
              ? "Tüp"
              : "Boyun"
            : state.choice
              ? "Kıvrılma"
              : "Bükülme"
    $("#progress").value = state.progress
    const { turns, u, v } = stripPosition(state.progress, !state.choice)
    $("#turns").textContent = turns.toFixed(2).replace(".", ",") + " tur"
    upper.style.setProperty("--length", Math.min(1, turns) * 100 + "%")
    lower.style.setProperty("--length", Math.max(0, turns - 1) * 100 + "%")
    marker.style.left = u * 100 + "%"
    marker.style.top = klein ? (v ? "25%" : "75%") : v ? "0%" : "100%"
    const route = state.choice ? "A → A" : v ? "A → B" : "B → A"
    const caption = state.progress === 100 ? "A’ya dönüş" : route
    if ($("#route").textContent !== caption) $("#route").textContent = caption
  }
  if (klein) $("#distance").textContent = "%" + state.gap
  state.moving = state.dragging || state.spin || state.assembling || (playing && !tracing())
  if (spatial) {
    if (drawSpatial) {
      drawSpatial(state)
      $("#loading").hidden = true
    }
    return
  }
  const hits = draw(ctx, state)
  if (hits != null) $("#slice-info").textContent = hits ? hits + " kesit köşesi" : "Bu konumda kesit yok."
}
choices.forEach(
  (button, i) =>
    (button.onclick = () => {
      playing = false
      state.assembling = false
      state.fold = 100
      state.spin = false
      state.progress = 0
      if (cube) {
        const from = state.dimension
        transition = null
        if (i !== from && !reduced.matches)
          transition = { from, start: performance.now(), duration: Math.abs(i - from) * 620 }
        else state.dimension = i
        if (i !== 4) state.cut = $("#cut").checked = false
      }
      const old = state.choice
      state.choice = i
      if (spatial && old !== i) {
        const [min, max] = spatial.range(i)
        if (+$("#amount").min !== min || +$("#amount").max !== max) initRange()
      }
      update()
    }),
)
planes.forEach(
  (btn, i) =>
    (btn.onclick = () => {
      plane = i
      update()
    }),
)
for (const input of document.querySelectorAll(".settings input")) {
  input.oninput = () => {
    const key = input.id
    if (key === "fold") {
      playing = state.assembling = state.spin = false
      state.progress = 0
    }
    if (key === "angle" || key === "progress") playing = false
    if (key === "angle") state.angles[plane] = +input.value
    else state[key] = input.type === "checkbox" ? input.checked : +input.value
    update()
  }
}
if (ribbon || klein) {
  $("#assemble").onclick = () => {
    playing = state.spin = false
    state.progress = 0
    if (state.fold === 100) state.fold = 0
    state.assembling = !state.assembling
    last = performance.now()
    update()
  }
}
if (klein) {
  $("#spin").onclick = () => {
    state.spin = !state.spin
    last = performance.now()
    update()
  }
}
$("#motion").onclick = () => {
  if (tracing() && state.progress >= 100) state.progress = 0
  playing = !playing
  last = performance.now()
  update()
}
function zoom(delta) {
  state.zoom = delta ? Math.min(3, Math.max(0.5, state.zoom + delta)) : 1
  $("#scale").textContent = Math.round(state.zoom * 100) + "%"
  request()
}
$("#plus").onclick = () => zoom(0.1)
$("#minus").onclick = () => zoom(-0.1)
$("#scale").onclick = () => zoom(0)
$("#reset").onclick = reset
let drag, press
canvas.onpointerdown = (event) => {
  if (!event.isPrimary) return
  canvas.setPointerCapture(event.pointerId)
  drag = press = event
}
canvas.onpointermove = (event) => {
  if (!drag || event.pointerId !== drag.pointerId) return
  // Kısa, titrek dokunuşlar seyrek çizime geçirmez.
  if (Math.hypot(event.clientX - press.clientX, event.clientY - press.clientY) > 4) state.dragging = true
  rotate((event.clientY - drag.clientY) * 0.009, (event.clientX - drag.clientX) * 0.009)
  drag = event
}
canvas.onlostpointercapture = () => {
  drag = null
  if (state.dragging) {
    state.dragging = false
    request()
  }
}
canvas.onkeydown = (event) => {
  const keys = {
    ArrowLeft: () => rotate(0, -0.1),
    ArrowRight: () => rotate(0, 0.1),
    ArrowUp: () => rotate(-0.1, 0),
    ArrowDown: () => rotate(0.1, 0),
    "+": () => zoom(0.1),
    "-": () => zoom(-0.1),
    0: reset,
  }
  if (Object.hasOwn(keys, event.key)) {
    event.preventDefault()
    keys[event.key]()
  }
}
if (spatial) {
  document.addEventListener("keydown", (event) => {
    if (event.target === document.body && ["+", "-", "0"].includes(event.key)) canvas.onkeydown(event)
  })
}
new ResizeObserver(() => {
  const ratio = Math.min(devicePixelRatio, 2)
  canvas.width = Math.round(canvas.clientWidth * ratio)
  canvas.height = Math.round(canvas.clientHeight * ratio)
  request()
}).observe(canvas)
reset()
