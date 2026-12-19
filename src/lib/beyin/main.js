import * as T from "three"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"
import { anatomy } from "./model.js"
import { engraving } from "./ink.js"
import { parts, order, modes, isLandmark, chapters, subtitle } from "./data.js"
import { pointers } from "./labels.js"
import { transition } from "./transitions.js"
import { icons } from "./icons.js"
import view0 from "@/assets/beyin/view0.webp?url"
import view1 from "@/assets/beyin/view1.webp?url"
import view2 from "@/assets/beyin/view2.webp?url"
import median from "@/assets/beyin/orta-kesit.webp?url"
import calfBrain from "@/assets/beyin/dana-beyni.webp?url"
import calfCerebellum from "@/assets/beyin/dana-beyincigi.webp?url"
const $ = (s) => document.querySelector(s)
const closeBtn = `<button class="ico close" aria-label="Kapat">${icons.close}</button>`
const canvas = $("#view"),
  detail = $("#detail"),
  sheet = $("#sheet"),
  stage = $("#stage")
const reduce = matchMedia("(prefers-reduced-motion: reduce)")
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-150, 150, 100, -100, 1, 1000)
camera.position.z = 450
const vec = (a) => new T.Vector3(...a)
let mode = 0,
  focus = 0,
  solo = false,
  labels = true,
  spin = false,
  tint = false,
  w,
  h,
  scale = 1,
  ox = 0,
  oy = 0
let split = false,
  separation = 0
let frame = 0,
  flight = null,
  ready = false,
  needPins = true,
  lastTime = 0,
  down = null
let renderer, ink, u, meshes, pins, ctrl
const press = (selector, v) => $(selector)?.setAttribute("aria-pressed", String(v))
$("nav").innerHTML = modes
  .map(
    (m, i) =>
      `<button data-mode="${i}" aria-pressed="${i === 0}"><img src="${[view0, view1, view2][i]}" alt="">${m.name}</button>`,
  )
  .join("")
async function start() {
  renderer = new T.WebGLRenderer({ canvas, alpha: true, powerPreference: "high-performance" })
  ink = engraving(renderer)
  u = ink.u
  const [model] = await Promise.all([anatomy(scene, ink.material), ink.ready])
  meshes = model
  scene.scale.x = 1.078
  scene.updateMatrixWorld(true)
  pins = pointers(meshes, camera, select, hover)
  ctrl = new OrbitControls(camera, canvas)
  ctrl.enableDamping = false
  ctrl.rotateSpeed = 0.74
  ctrl.zoomSpeed = 1.18
  ctrl.minZoom = 0.52
  ctrl.maxZoom = 6
  ctrl.zoomToCursor = true
  ctrl.addEventListener("change", () => invalidate(true))
  ctrl.addEventListener("start", () => {
    interruptFlight()
    stopSpin()
    hideTip()
  })
  ready = true
  $("#status").hidden = true
  resize()
  const hash = location.hash.slice(1)
  if (hash === "kesit" || hash === "derin") {
    view(hash === "kesit" ? 1 : 2)
    arrange(false)
  } else if (parts[+hash]) select(+hash)
  new ResizeObserver(resize).observe(stage)
}
function resize() {
  const W = stage.clientWidth,
    H = stage.clientHeight
  if (W === w && H === h) return
  w = W
  h = H
  const ratio = Math.min(2, Math.max(1.35, devicePixelRatio), Math.sqrt(4400000 / (w * h)))
  renderer.setDrawingBufferSize(w, h, ratio)
  arrange(false)
}
function projection() {
  camera.left = (-w / 2 - ox) / scale
  camera.right = (w / 2 - ox) / scale
  camera.top = (h / 2 + oy) / scale
  camera.bottom = (-h / 2 + oy) / scale
  camera.updateProjectionMatrix()
}
function visible(m) {
  const { side, kind, id } = m.userData
  if (kind === "median") return mode === 1 && (!solo || focus === id)
  if (mode === 1 && solo && focus === id && kind !== "median") return false
  if (solo && !isLandmark(focus)) {
    if (focus === 21) return id >= 15 && id <= 17
    if (focus === 20 || focus < 5) return kind === "cortex"
    if (focus === 7) return kind === "cerebellum"
    return id === focus
  }
  if (kind === "cut") return mode === 1 && side !== 1
  if (kind === "cortex" || kind === "cerebellum") return mode !== 2 && (mode === 0 || side !== 1)
  if (mode === 1) return false
  if (kind === "inner") return split || mode === 2
  return true
}
function setGap(amount) {
  separation = amount
  for (const m of meshes)
    if (m.userData.kind === "cortex") {
      m.position.z = m.userData.side * amount
      m.rotation.y = -m.userData.side * amount * 0.0027
    }
}
function toggleSplit(enabled) {
  split = enabled
  press("#split", split)
  $("#slider").hidden = !split
  if (!enabled) setGap(0)
}
$("#split").onclick = () => {
  if (!ready) return
  stopSpin()
  toggleSplit(!split)
  arrange()
}
$("#join").onclick = () => $("#split").click()
$("#spread").oninput = () => {
  if (!ready) return
  if (flight) {
    flight.step(1)
    flight = null
    settle()
  }
  setGap(+$("#spread").value)
  invalidate(true)
}
function settle() {
  for (const m of meshes) m.visible = visible(m)
  u.strength.value = focus ? 1 : 0
}
function interruptFlight() {
  // Açılış sırasında kamerayı geçici olarak kaydır ki iki yarım küre de kadraja sığsın.
  if (flight?.passage) {
    flight.step(1)
    invalidate(true)
  }
  flight = null
  settle()
}
function arrange(animate = true, previous = mode) {
  if (!ready) return
  hideTip()
  const small = matchMedia(
      "(max-width:760px) and (min-height:511px),(max-width:940px) and (orientation:portrait),(max-width:560px)",
    ).matches,
    view = modes[mode]
  const center = vec(view.center),
    dir = vec(view.eye).normalize()
  let width = w,
    height = h,
    x = 0,
    y = small && h > 510 ? 17 : 0
  let size
  if (focus) {
    if (small) {
      height = h * 0.565
      y = -h * 0.217 + (h > 510 ? 37 : 12)
      if (h > 510) height -= 71
    } else {
      width -= detail.offsetWidth + parseFloat(getComputedStyle(detail).right) + 20
      x = (width - w) * 0.5
    }
    const target = vec(parts[focus].xyz)
    if (mode === 1 && focus === 19) target.set(40, -29, 0)
    if (focus === 20) target.set(0, 11, 0)
    if (focus === 21) target.set(17, -29, 0)
    if (focus === 22 && !solo) {
      // Kitapçıktaki gibi üstten bakış, alın kutbu yukarıda.
      dir.set(1, 12, 0).normalize()
      center.set(0, 12, 0)
      size = Math.min((width * 0.9) / 145, (height * 0.92) / 196)
    } else if (isLandmark(focus)) {
      dir.set(0, 0.12, 1).normalize()
      if (solo && focus !== 22) {
        center.copy(target)
        size = Math.min(width / 120, height / 110)
      } else {
        center.set(0, -2, 0)
        size = Math.min(width / 205, height / 182)
      }
    } else if (solo) {
      const box = new T.Box3()
      for (const m of meshes)
        if (visible(m)) {
          if (focus > 4) {
            box.expandByObject(m)
            continue
          }
          const { position, region } = m.geometry.attributes
          for (let j = 0; j < position.count; j += 4)
            if (region.getX(j) === focus) box.expandByPoint(new T.Vector3().fromBufferAttribute(position, j))
        }
      if (focus < 5) {
        box.min.x *= scene.scale.x
        box.max.x *= scene.scale.x
      }
      box.getCenter(center)
      const bounds = box.getSize(new T.Vector3())
      size = Math.min(
        (height * 0.77) / Math.max(14, bounds.y, bounds.z * 0.67),
        (width * 0.77) / Math.max(18, bounds.x, bounds.z * 0.6),
        28,
      )
      if (focus !== 19) dir.set(-0.29, 0.16, 1).normalize()
    } else {
      const span =
        focus === 19 ? 78 : [13, 14, 15, 16, 17, 18, 10, 8].includes(focus) ? 107 : focus === 21 ? 134 : view.height
      size = Math.min((width * 0.87) / (span * 1.17), (height * 0.86) / span)
      center.lerp(target, span === view.height ? 0.21 : 0.79)
      if (focus === 7) dir.set(0.34, -0.25, 1).normalize()
      if (focus === 11) dir.set(-0.52, 0.1, 1).normalize()
    }
  } else {
    const spread = mode === 2 ? 129 : 193
    size = small
      ? Math.min((w - 34) / spread, (h - (h > 510 ? 235 : 164)) / view.height)
      : Math.min((w - (w < 760 ? 270 : 330)) / (spread + 38), (h * 0.896) / view.height)
    if (!labels) size = Math.min((w - 46) / spread, (h - (small ? 140 : 12)) / view.height)
  }
  if (split) {
    dir.set(-1, 0.35, 0.085).normalize()
    center.set(0, -3, 0)
    size = Math.min((w - (small ? 24 : 130)) / 362, (h - (small ? 118 : 78)) / 195)
    y = small ? 0 : -22
  }
  const gapStart = separation
  size = Math.max(0.55, size)
  const from = camera.position.clone().sub(ctrl.target).normalize()
  const rot = new T.Quaternion().setFromUnitVectors(from, dir)
  const rotation = new T.Quaternion()
  const t0 = ctrl.target.clone(),
    s0 = scale * camera.zoom,
    x0 = ox,
    y0 = oy
  camera.zoom = 1
  settle()
  const motion = animate && !reduce.matches
  const passage = motion ? transition(previous, mode, meshes, scene.scale, from, dir) : null
  flight = {
    passage,
    time: performance.now(),
    duration: motion ? (passage?.duration ?? 470) : 0,
    step(progress) {
      const t = passage ? T.MathUtils.smootherstep(progress, 0, mode === 2 ? 1 : 0.48) : 1 - Math.pow(1 - progress, 3.3)
      scale = T.MathUtils.lerp(s0, size, t)
      ox = T.MathUtils.lerp(x0, x, t)
      oy = T.MathUtils.lerp(y0, y, t)
      ctrl.target.lerpVectors(t0, center, t)
      if (passage) {
        const pose = passage.step(progress)
        camera.position.copy(pose.direction)
        scale *= pose.zoom
        ox += pose.x * scale
        oy += pose.y * scale
      } else camera.position.copy(from).applyQuaternion(rotation.identity().slerp(rot, t))
      projection()
      camera.position.multiplyScalar(450).add(ctrl.target)
      ctrl.update()
      if (split) setGap(T.MathUtils.lerp(gapStart, +$("#spread").value, t))
      if (focus) u.strength.value = t
    },
  }
  invalidate(true)
}
function invalidate(update = false) {
  if (!ready) return
  needPins ||= update
  if (!frame) frame = requestAnimationFrame(draw)
}
const scaleLabel = $("#scale")
function draw(time) {
  // OrbitControls bu güncelleme sırasında change olayını hemen tetikleyebilir. Yeni duruş
  // aşağıda zaten çiziliyor.
  if (flight) {
    const t = flight.duration ? T.MathUtils.clamp((time - flight.time) / flight.duration, 0, 1) : 1
    flight.step(t)
    if (t === 1) {
      flight = null
      settle()
      needPins = true
    }
  } else if (spin) {
    ctrl.autoRotate = true
    ctrl.autoRotateSpeed = 1.4
    ctrl.update(Math.min(0.05, (time - lastTime) / 1000))
    ctrl.autoRotate = false
  }
  lastTime = time
  if (flight?.passage) flight.passage.render(ink, camera)
  else ink.render(scene, camera)
  if (needPins) {
    pins.update(mode, w, h, scale * camera.zoom, labels && !focus && !flight && !split)
    const percent = Math.round(camera.zoom * 100) + "%"
    if (scaleLabel.textContent !== percent) scaleLabel.textContent = percent
    needPins = false
  }
  frame = 0
  if (flight || spin) invalidate(true)
}
function stopSpin() {
  spin = false
  press("#spin", false)
}
function view(i) {
  if (!ready) return
  history.replaceState(null, "", ["#dis", "#kesit", "#derin"][i])
  toggleSplit(false)
  const prev = mode
  mode = i
  focus = 0
  solo = false
  detail.hidden = true
  document.body.classList.remove("detail")
  stopSpin()
  u.focus.value = -1
  u.solo.value = 0
  for (let j = 0; j < 3; j++) press('[data-mode="' + j + '"]', i === j)
  $("#color").hidden = i === 2
  $("#split").hidden = i !== 0
  arrange(true, prev)
}
function select(id) {
  if (!ready) return
  if (sheet.open) sheet.close()
  const p = parts[id]
  if (!p) return
  let dest = mode
  if (isLandmark(id) || id <= 4 || id === 20 || id === 7 || id === 18 || id === 21) dest = 0
  else if ([9, 10, 11].includes(id)) dest = 2
  else if ([19, 15, 13].includes(id) || (!mode && [8, 12, 14, 16].includes(id))) dest = 1
  if (dest !== mode) view(dest)
  history.replaceState(null, "", "#" + id)
  toggleSplit(false)
  stopSpin()
  focus = id
  solo = false
  document.body.classList.add("detail")
  u.focus.value = id
  u.solo.value = 0
  const inspect = id === 22 ? "Yandan incele" : isLandmark(id) ? "Yakından incele" : "Tek başına incele"
  const group = ["Uç beyin", "Ara beyin"].includes(p.group)
    ? "Ön beyin · " + p.group
    : id === 15
      ? "Beyin sapı"
      : id === 16 || id === 17
        ? "Arka beyin · Beyin sapı"
        : p.group
  detail.innerHTML =
    closeBtn +
    `<div class="cap">${group}</div><h2>${p.name}</h2><em>${subtitle(p)}</em>
    ${id === 22 ? '<div class="key"><span>Alın lobu</span><span>Rolando yarığı</span><span>Tepe lobu</span></div>' : ""}
    <p>${p.desc}</p><p class="example">${p.example}</p>
    <button class="action" id="solo" aria-pressed="false">${icons.solo}<span>${inspect}</span></button>
    <div class="cap related">İlgili yapılar</div>${p.related.map((r) => `<button class="link" data-part="${r}">${parts[r].name}${icons.go}</button>`).join("")}`
  detail.hidden = false
  detail.scrollTop = 0
  $("#solo").onclick = () => {
    stopSpin()
    solo = !solo
    press("#solo", solo)
    $("#solo span").textContent = solo ? (id === 22 ? "Üstten incele" : "Modelde göster") : inspect
    u.solo.value = solo && !isLandmark(id) ? 1 : 0
    arrange()
  }
  $("#detail .close").onclick = () => view(mode)
  arrange()
}
function hover(id) {
  if (!ready) return
  if (u.hover.value !== id) {
    u.hover.value = id
    invalidate()
    document.querySelectorAll("#pins [data-id]").forEach((p) => p.classList.toggle("hot", +p.dataset.id === id))
  }
}
function hideTip() {
  hover(-1)
  $("#tooltip").style.display = "none"
  canvas.style.cursor = ""
}
function pick(ev) {
  const rect = canvas.getBoundingClientRect()
  if ((solo && !isLandmark(focus)) || !pins) return
  return pins.hit(((ev.clientX - rect.left) * 2) / w - 1, 1 - ((ev.clientY - rect.top) * 2) / h)?.id
}
canvas.onpointerdown = (e) => {
  if (e.isPrimary && e.button === 0) down = e
  else down = null
}
canvas.onpointercancel = () => (down = null)
canvas.onpointerup = (e) => {
  if (down && Math.hypot(e.clientX - down.clientX, e.clientY - down.clientY) < 5) {
    const id = pick(e)
    if (id) select(id)
    else if (focus && !solo) view(mode)
  }
  down = null
}
canvas.onpointerleave = hideTip
canvas.onpointermove = (e) => {
  // Sürükleme başladığı piksele dönerse seçim sayılmasın.
  if (down && Math.hypot(e.clientX - down.clientX, e.clientY - down.clientY) >= 5) down = null
  if (e.buttons || flight || spin || e.pointerType !== "mouse") return
  const id = pick(e)
  if (id) {
    hover(id)
    canvas.style.cursor = "pointer"
    const tip = $("#tooltip")
    tip.textContent = parts[id].name
    tip.style.cssText = "display:block;top:" + (e.clientY + 16) + "px;left:" + Math.min(w - 160, e.clientX + 16) + "px"
  } else hideTip()
}
function zoom(ratio) {
  if (!ready) return
  interruptFlight()
  camera.zoom = T.MathUtils.clamp(camera.zoom * ratio, ctrl.minZoom, ctrl.maxZoom)
  camera.updateProjectionMatrix()
  invalidate(true)
}
$("#plus").onclick = () => zoom(1.23)
$("#minus").onclick = () => zoom(1 / 1.23)
$("#scale").onclick = () => arrange()
$("#reset").onclick = () => {
  stopSpin()
  arrange()
}
$("#spin").onclick = () => {
  spin = !spin
  press("#spin", spin)
  hideTip()
  invalidate(true)
}
$("#color").onclick = () => {
  if (!ready) return
  tint = !tint
  press("#color", tint)
  u.tint.value = tint ? 1 : 0
  invalidate()
}
$("#labels").onclick = () => {
  labels = !labels
  press("#labels", labels)
  if (focus || split) view(mode)
  else arrange()
}
const full = $("#full")
full.hidden = !document.fullscreenEnabled
full.onclick = () =>
  document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
document.addEventListener("fullscreenchange", () => {
  const active = !!document.fullscreenElement
  const label = active ? "Tam ekrandan çık" : "Tam ekran"
  full.title = label
  full.setAttribute("aria-label", label)
  full.innerHTML = `${active ? icons.exitFull : icons.full}<span>${label}</span>`
})
document.addEventListener("click", (e) => {
  const b = e.target.closest("button")
  if (!b) return
  if (b.hasAttribute("data-mode")) view(+b.dataset.mode)
  if (b.dataset.part) select(+b.dataset.part)
})
function dialog(title, body, cls = "") {
  stopSpin()
  hideTip()
  sheet.className = cls
  sheet.innerHTML = closeBtn + '<h2 id="dialogtitle">' + title + "</h2>" + body
  $("#sheet .close").onclick = () => sheet.close()
  if (!sheet.open) sheet.showModal()
  sheet.scrollTop = 0
}
sheet.onclick = (e) => {
  if (e.target === sheet) {
    const r = sheet.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) sheet.close()
  }
}
const normalize = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("ı", "i")
$("#index").onclick = () => {
  dialog(
    "Yapı dizini",
    `<label class="search">${icons.search}<input type="search" aria-label="Yapı ara" placeholder="Türkçe veya Latince ara" autocomplete="off"></label><div id="results"></div>`,
  )
  const inp = $("#sheet input")
  inp.oninput = () => {
    const term = normalize(inp.value.trim())
    const entries = chapters.map(({ title, section, ids, pages }) => {
      const heading = section ? title + " · " + section : title
      const matches = ids
        .map((id) => parts[id])
        .filter((p) => normalize([p.name, p.latin, p.group, p.alias, heading].join(" ")).includes(term))
      if (!matches.length) return ""
      const source = pages ? `<small>Biyotik · s. ${pages}</small>` : ""
      return `<section><h3>${heading}${source}</h3>${matches
        .map((p) => `<button data-part="${p.id}">${p.name}<em>${subtitle(p)}</em></button>`)
        .join("")}</section>`
    })
    $("#results").innerHTML = entries.join("") || "<p>Eşleşen yapı yok.</p>"
    $("#results").scrollTop = 0
  }
  inp.onkeydown = (e) => {
    if (e.key === "Enter") $("#results button")?.click()
  }
  inp.oninput()
  inp.focus()
}
function plates(i) {
  const [title, image, id] = [
    ["İnsan beyni · Orta kesit", median, 12],
    ["Dana beyni · Yandan görünüm", calfBrain, 7],
    ["Dana beyinciği · Hayat ağacı", calfCerebellum, 19],
  ][i]
  dialog(
    "Kitap çizimleri",
    `<div class="cap">Biyoloji 11 · ${i + 1} / 3</div><p>${title}</p>
    <img alt="${title}" id="plate" src="${image}">
    <div class="row"><button class="ico" id="prev" aria-label="Önceki">${icons.previous}</button>
    <button class="action" data-part="${id}">İnsanda incele${icons.go}</button>
    <button class="ico" id="next" aria-label="Sonraki">${icons.next}</button></div>`,
    "plates",
  )
  $("#next").onclick = () => plates((i + 1) % 3)
  $("#prev").onclick = () => plates((i + 2) % 3)
}
$("#plates").onclick = () => plates(0)
$("#info").onclick = () =>
  dialog(
    "Kullanım ve kaynaklar",
    `<div class="cap">İnsan beyni · ${order.length} yapı</div>
<p>Modeli döndürmek için sürükle. Tekerlekle veya iki parmağınla yakınlaştır. Sağ tuşla ya da iki parmakla sürükleyerek kaydır.</p>
<p>Bir bölgeyi veya adını seç. <b>Tek başına incele</b> ile yapıyı çevresinden ayır. Renk paleti dört lobu farklı renklerle gösterir. Rolando yarığında üstten ve yandan görünüm arasında geçiş yapabilirsin. Dış görünümde çift ok düğmesiyle yarım küreleri ayırıp aralığı değiştirebilirsin.</p>
<p><b>1, 2, 3</b> görünümü değiştirir. <b>Yön tuşları</b> döndürür. <b>+ / −</b> yakınlaştırır ve uzaklaştırır. <b>0</b> kamerayı sıfırlar. <b>Esc</b> seçimi kapatır.</p>
<div class="cap">Model ve kaynaklar</div>
<p>Korteks ve bazı iç yapılar, FreeSurfer fsaverage verilerinden uyarlanmıştır. Küçük kıvrımlar ve doku ayrıntıları, çizim üslubunu yansıtmak için modellendi. Lob sınırları yaklaşık, renkler temsilîdir. Orta kesitteki iç yapılar, kitaptaki çizimin hatlarına göre modellenmiştir. Komşu dokular birlikte gösterildiği için derin yapıların biçimi ve oranları görünümler arasında farklılık gösterebilir. Beyin sapı, nasırlı cisim, hipotalamus, hipofiz ve hayat ağacı şematiktir. Eğitim amaçlıdır.</p>
<p>Çizimler Biyoloji 11 soru bankasından, kavram sırası Biyotik Sinir Sistemi fasikülünden (s. 7–12) uyarlanmıştır. Oluk ve kıvrımlar Destrieux atlasına dayanır. Olukların yüzeydeki renkli izleri şematiktir.</p>
<p><a href="/beyin/FreeSurfer.txt" target="_blank">FreeSurfer lisansı</a> <a target="_blank" href="https://www.templateflow.org/templates/fsaverage/">fsaverage</a> <a href="https://fipat.library.dal.ca/wp-content/uploads/2021/08/FIPAT-TA2-Part-5.pdf" target="_blank">FIPAT</a> <a href="https://www.hopkinsmedicine.org/health/conditions-and-diseases/anatomy-of-the-brain" target="_blank">Johns Hopkins</a> <a href="https://www.kenhub.com/en/library/anatomy/cerebellum-and-brainstem" target="_blank">Kenhub</a></p>`,
  )
window.addEventListener("keydown", (e) => {
  if (sheet.open || !ready || e.altKey || e.ctrlKey || e.metaKey) return
  if (e.key === "Escape" && (focus || split)) view(mode)
  if (e.target.tagName === "INPUT") return
  if ("123".includes(e.key)) view(+e.key - 1)
  if (e.key === "0") $("#reset").click()
  if (e.key === "+" || e.key === "=") zoom(1.23)
  if (e.key === "-") zoom(1 / 1.23)
  if (e.key.startsWith("Arrow")) {
    e.preventDefault()
    interruptFlight()
    stopSpin()
    const delta = camera.position.clone().sub(ctrl.target)
    const a = new T.Spherical().setFromVector3(delta)
    if (e.key === "ArrowUp") a.phi -= 0.155
    if (e.key === "ArrowDown") a.phi += 0.155
    if (e.key === "ArrowRight") a.theta += 0.155
    if (e.key === "ArrowLeft") a.theta -= 0.155
    a.makeSafe()
    camera.position.setFromSpherical(a).add(ctrl.target)
    ctrl.update()
  }
})
start().catch((e) => {
  console.error(e)
  $("#status span").textContent = "Model yüklenemedi. WebGL 2 desteğini ve bağlantını kontrol edip sayfayı yenile."
})
