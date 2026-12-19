import * as T from "three"
import { s, defaults, updateLabels } from "./display"
import { rays, accommodate } from "./optics"
import { adjust } from "./model"
import { pose } from "./orbit"
import { loadBrain } from "./pathway"
import { slider, compare, blind, depth, flower } from "./experiments"

const $ = (id) => document.getElementById(id)
let api,
  lab,
  tree,
  brain,
  trace = 0,
  blink = 0,
  lastNear = 0,
  adaptStart = 0,
  adaptFrom = 0,
  adaptTo = 0,
  travel = 0,
  zooming = false
const action = (id, text, on) =>
  `<button id="${id}" ${on == null ? "" : 'aria-pressed="' + on + '"'}>${text}</button>`
const choices = (key, items) =>
  `<div class="choices">${Object.entries(items)
    .map(
      ([value, label]) =>
        `<button data-set="${key}" value="${value}" aria-pressed="${value === s[key]}">${label}</button>`,
    )
    .join("")}</div>`
const bind = (id, fn) => {
  if ($(id)) $(id).onclick = fn
}
const clamp = T.MathUtils.clamp
const text = (t) => {
  if ($("observation")) $("observation").textContent = t
}
const uniforms = () => api.meshes[0].material.uniforms
const project = (p) => {
  p.project(api.camera)
  return new T.Vector2(((p.x + 1) * $("stage").clientWidth) / 2, ((1 - p.y) * $("stage").clientHeight) / 2)
}
const optical = (mode) => mode === 2 || mode === 3

export function setup(ctx) {
  api = ctx
  api.ctrl.addEventListener("start", () => {
    travel = 0
  })
  lab = document.createElement("section")
  lab.id = "study"
  lab.setAttribute("aria-label", "Model ayarları")
  document.querySelector("footer").before(lab)
  new ResizeObserver(() => document.body.style.setProperty("--controls", lab.offsetHeight + "px")).observe(
    lab,
  )
  tree = document.createElement("button")
  tree.id = "dragTree"
  tree.setAttribute("aria-label", "Ağacı sürükle veya ok tuşlarıyla taşı")
  tree.title = "Ağacı taşı"
  tree.hidden = true
  $("stage").append(tree)
  let down
  tree.onpointerdown = (e) => {
    tree.setPointerCapture(e.pointerId)
    const pos = project(new T.Vector3(0, 0, 0))
    const x = project(new T.Vector3(1, 0, 0)).sub(pos),
      y = project(new T.Vector3(0, 1, 0)).sub(pos)
    down = { x, y, start: new T.Vector2(e.clientX, e.clientY), near: s.near, h: s.elevation }
  }
  tree.onpointermove = (e) => {
    if (!down) return
    const d = new T.Vector2(e.clientX, e.clientY).sub(down.start)
    move(
      down.near - d.dot(down.x) / Math.max(0.18, down.x.lengthSq()) / 0.65,
      down.h + d.dot(down.y) / Math.max(0.18, down.y.lengthSq()),
    )
  }
  tree.onlostpointercapture = () => {
    down = null
  }
  tree.onkeydown = (e) => {
    if (!e.key.startsWith("Arrow")) return
    e.preventDefault()
    move(
      s.near + (e.key === "ArrowLeft" ? 7 : e.key === "ArrowRight" ? -7 : 0),
      s.elevation + (e.key === "ArrowUp" ? 4 : e.key === "ArrowDown" ? -4 : 0),
    )
  }
  function move(n, h) {
    trace = 0
    s.near = Math.round(clamp(n, 0, 100))
    s.elevation = Math.round(clamp(h, -35, 35))
    updateOptics()
  }
  lab.onclick = (e) => {
    const b = e.target.closest("[data-set]")
    if (!b) return
    s[b.dataset.set] = b.value
    if (b.dataset.set === "error") s.corrected = false
    if (b.dataset.set === "outer") {
      s.x = 0
      s.y = 0
    }
    rebuild()
  }
}
function rebuild() {
  const { mode, focus } = api.state()
  changed(mode, focus)
  api.arrange(false)
}
export function reset(mode) {
  Object.assign(s, defaults)
  $("spread").value = 50
  changed(mode, 0)
}
function layout(content, note) {
  lab.innerHTML = `<div class="tools">${content}</div><p id="observation" aria-live="polite">${note}</p>`
}
function updateOptics() {
  const { mode } = api.state()
  adjust(api.meshes, s.light)
  accommodate(api.meshes, s.near / 100, lastNear)
  rays(api.meshes, s)
  if ($("near")) $("near").value = s.near
  if ($("lux")) $("lux").value = s.light
  if (mode === 3) {
    text(
      s.near > 55
        ? "Yakın · Kirpiksi kas kasılır, bağlar gevşer ve mercek kalınlaşır."
        : s.near < 45
          ? "Uzak · Kirpiksi kas gevşer, bağlar gerilir ve mercek yassılaşır."
          : "Ara uzaklık · Kesikli çizgi önceki mercek profilini gösterir.",
    )
  } else {
    const description = {
      normal: "Ağacı sürükle. Tepe ve kökten gelen ışınlar retinada küçük, ters bir görüntü oluşturur.",
      myopia: "Odak retinanın önünde. Kalın kenarlı mercek ışığı dağıtarak odağı geriye taşır.",
      hyperopia:
        "Odak retinanın arkasında. Kesikli çizgiler ışınların uzantısıdır. İnce kenarlı mercek odağı öne taşır.",
      astigmatism:
        "İki ana meridyende odaklar ayrılır. Mor çizgi ikinci meridyeni temsil eder. Silindirik mercek farkı giderir.",
    }
    text(s.corrected ? "Düzeltme açık · Işınlar yeniden retina üzerinde odaklanıyor." : description[s.error])
  }
  api.refresh()
}
function opticalTools(mode) {
  lastNear = s.near > 50 ? 0 : 1
  const control =
    mode === 2
      ? choices("error", {
          normal: "Normal",
          myopia: "Miyop",
          hyperopia: "Hipermetrop",
          astigmatism: "Astigmatizma",
        }) + (s.error === "normal" ? "" : action("correct", "Mercekle düzelt", s.corrected))
      : action("far", "Uzak") + action("closeUp", "Yakın")
  layout(
    control +
      slider("near", "Yakınlık", s.near) +
      (mode === 3 ? slider("lux", "Işık", s.light) : "") +
      action("compare", "Kamerayla karşılaştır"),
    "",
  )
  $("near").onpointerdown = () => {
    lastNear = s.near / 100
  }
  $("near").oninput = (e) => {
    s.near = +e.target.value
    updateOptics()
  }
  if ($("lux"))
    $("lux").oninput = (e) => {
      s.light = +e.target.value
      updateOptics()
    }
  for (const [id, n] of [
    ["far", 0],
    ["closeUp", 100],
  ])
    bind(id, () => {
      lastNear = s.near / 100
      s.near = n
      updateOptics()
    })
  bind("correct", () => {
    s.corrected = !s.corrected
    $("correct").setAttribute("aria-pressed", s.corrected)
    updateOptics()
  })
  bind("compare", () => compare(api, s, updateOptics))
  updateOptics()
}
function outerTools() {
  const layers = choices("outer", {
    eye: "Göz küresi",
    muscles: "Kaslar",
    socket: "Göz çukuru",
    lids: "Kapaklar",
  })
  const move = s.outer === "muscles" || s.outer === "socket"
  layout(
    layers +
      (move
        ? slider("azimuth", "İçe → dışa", s.x * 100, -100) +
          slider("vertical", "Aşağı → yukarı", s.y * 100, -100)
        : s.outer === "lids"
          ? action("blink", "Göz kırp")
          : "") +
      action("depth", "İki gözle derinlik"),
    s.outer === "lids"
      ? "Göz kırptığında gözyaşı korneanın üzerine yayılır."
      : move
        ? "Bakış yönünü değiştir veya bir kası seç."
        : "Güneş düğmesiyle ışığı değiştir. İrisin ortasındaki açıklığı izle.",
  )
  if (move) {
    $("azimuth").oninput = $("vertical").oninput = () => {
      s.x = +$("azimuth").value / 100
      s.y = +$("vertical").value / 100
      pose(api.meshes, s.x, s.y, 0)
      const muscles = [
        s.x > 0.1 ? "Dış düz kas" : s.x < -0.1 ? "İç düz kas" : "",
        s.y > 0.1 ? "Üst düz ve alt eğik kaslar" : s.y < -0.1 ? "Alt düz ve üst eğik kaslar" : "",
      ].filter(Boolean)
      text(muscles.length ? "Bu yönde etkili kaslar · " + muscles.join(" · ") : "Bakış karşıya yöneldi.")
      api.refresh()
    }
  }
  bind("blink", () => {
    blink = performance.now()
    api.invalidate()
  })
  bind("depth", () => depth(api))
}
function lightChange() {
  const u = uniforms(),
    lum = s.light / 100
  const values = [565, 535, 440].map(
    (center, i) => Math.exp(-0.5 * ((s.wave - center) / [49, 41, 30][i]) ** 2) * lum,
  )
  u.cones.value.set(...values)
  for (let i = 0; i < 3; i++) $("cone" + i).style.width = values[i] * 100 + "%"
  $("nm").textContent = s.wave + " nm"
  $("aperture").setAttribute("r", 17 - 12 * lum)
  $("sky").setAttribute("fill", `hsl(204,45%,${12 + 80 * lum}%)`)
  const filter = ["", "url(#protan)", "url(#tritan)", "grayscale(1)"][$("difference").selectedIndex]
  $("bloom").style.filter = filter + ` saturate(${Math.min(1, lum * 2)}) brightness(${0.38 + lum * 0.8})`
  if (adaptTo !== 1 - lum) {
    adaptStart = performance.now()
    adaptFrom = u.adapt.value
    adaptTo = 1 - lum
  }
  api.invalidate()
}
function retinaTools() {
  const tabs = choices("zone", {
    periphery: "Çevre",
    fovea: "Sarı benek",
    disc: "Kör nokta",
    rod: "Çubuk diskleri",
  })
  const notes = {
    periphery:
      "Işık yukarıdan çubuk ve konilere ulaşır. Sinyal bipolar hücrelerden gangliyon hücrelerine ilerler.",
    fovea: "Merkezî çukurda koniler sıklaşır. İç katmanlar kenara çekilir.",
    disc: "Sinir lifleri bu açıklıktan çıkar. Burada çubuk ve koni bulunmaz.",
    rod: "Karanlıkta A vitamini türevi retinal ile opsin birleşir. Rodopsin yenilenir ve duyarlılık artar.",
  }
  const controls =
    flower() +
    slider("ambient", "Işık", s.light) +
    slider("wave", '<span id="nm"></span>', s.wave, 390, 710) +
    `<div class="responses" title="Uzun, orta ve kısa dalga boylarına duyarlı konilerin göreli yanıtı">${["L", "M", "S"].map((l, i) => `<div>${l}<b><i id="cone${i}"></i></b></div>`).join("")}</div><select id="difference" aria-label="Renk görme örneği"><option>Renkli görme</option><option>Kırmızı–yeşil</option><option>Mavi–sarı</option><option>Renksiz</option></select><span id="adaptation"></span>`
  layout(
    tabs +
      action("colorStudy", "Renk ve ışık", !!s.colors) +
      action("blind", "Kör noktanı bul") +
      (s.colors ? '<div class="tools colorTools">' + controls + "</div>" : ""),
    s.colors
      ? "Çiçek, renk ayrımının temsili örneğidir. L, M ve S çizgileri seçilen dalga boyuna verilen göreli koni yanıtlarını gösterir."
      : notes[s.zone],
  )
  bind("colorStudy", () => {
    s.colors = !s.colors
    rebuild()
  })
  bind("blind", () => blind(api))
  if (s.colors) {
    $("ambient").oninput = () => {
      s.light = +$("ambient").value
      lightChange()
    }
    $("wave").oninput = () => {
      s.wave = +$("wave").value
      lightChange()
    }
    $("difference").onchange = lightChange
    lightChange()
  }
}
function routeTools() {
  const visual = s.route === "vision"
  layout(
    (visual ? "" : '<div id="reflexEyes" aria-label="Sol ve sağ göz bebeği"><i></i><i></i></div>') +
      choices("route", { vision: "Görme", reflex: "Işık refleksi" }) +
      action("playPath", "Sinyali izle") +
      `<a href="/laboratuvar/beyin#${visual ? 4 : 15}">Beyin atlasında aç →</a>`,
    visual
      ? "Retina → Görme siniri → Optik kiyazma → Talamus → Ense lobu"
      : "Retina → Görme siniri → Orta beyin → İris · Her iki göz bebeği daralır.",
  )
  bind("playPath", () => {
    if (api.reduce.matches) {
      text(
        visual
          ? "Kiyazmada burun tarafındaki lifler çaprazlanır. Sinyaller talamus üzerinden ense lobuna ulaşır."
          : "İki göze de yanıt gider. İrisin halkasal kasları kasılır ve iki göz bebeği de daralır.",
      )
      return
    }
    travel = performance.now()
    api.arrange(false)
    api.invalidate()
  })
}
export function changed(mode, focus) {
  blink = 0
  travel = 0
  zooming = false
  trace = optical(mode) && !focus && !api.reduce.matches ? performance.now() : 0
  tree.hidden = true
  lab.hidden = !!focus
  lab.dataset.mode = mode
  const u = uniforms()
  u.cones.value.set(1, 1, 1)
  u.adapt.value = 0
  adaptTo = 0
  adaptStart = 0
  if (focus) {
    lab.innerHTML = ""
    if (focus === 12 || focus === 23) s.zone = "fovea"
    if (focus === 13) s.zone = "disc"
    if ([3, 24, 25, 26, 27, 28].includes(focus)) s.zone = "periphery"
    if (focus === 44) s.zone = "rod"
    if (focus >= 29 && focus <= 34) s.outer = "muscles"
    if (focus === 38) s.outer = "socket"
    if ([35, 36, 37, 39].includes(focus)) s.outer = "lids"
    if (focus === 43) s.route = "reflex"
    if ([41, 42].includes(focus)) s.route = "vision"
  }
  if (mode !== 2) {
    s.error = "normal"
    s.corrected = false
  }
  if (mode !== 0 || focus) s.flow = false
  if (mode === 5 && !brain) {
    brain = loadBrain(api).catch((e) => {
      console.error(e)
      brain = null
      text("Beyin verisi yüklenemedi. Görünümü yeniden aç.")
    })
  }
  pose(api.meshes, mode === 1 && !focus ? s.x : 0, mode === 1 && !focus ? s.y : 0, 0)
  if (!optical(mode) || focus) accommodate(api.meshes, 1, 0)
  if (!focus) {
    if (mode === 0) {
      layout(
        action("water", "Aköz sıvının yolu", s.flow) +
          action("layers", "İris kasları") +
          action("tissue", "Retinaya yaklaş"),
        s.flow ? "Kirpiksi cisim → Arka oda → Göz bebeği → Ön oda → Drenaj kanalları" : "",
      )
      bind("water", () => {
        s.flow = !s.flow
        rebuild()
      })
      bind("layers", () => api.select(18))
      bind("tissue", () => api.view(4))
    }
    if (mode === 1) outerTools()
    if (optical(mode)) opticalTools(mode)
    if (mode === 4) retinaTools()
    if (mode === 5) routeTools()
  }
  updateLabels(mode)
}
export function tick(time, mode, focus, solo, flight) {
  const { camera, meshes, reduce } = api
  let moving = false
  if (trace) {
    const t = T.MathUtils.smoothstep(time - trace, 190, 1050)
    uniforms().beamEnd.value = 211 - 311 * t
    if (t === 1) trace = 0
    moving = true
  } else uniforms().beamEnd.value = -100
  if (!flight && !zooming && camera.zoom > 2.05) {
    if ([3, 12, 13].includes(focus) && !solo) {
      zooming = true
      requestAnimationFrame(() => $("solo")?.click())
    } else if (mode === 4 && ((!focus && s.zone === "periphery") || focus === 24)) {
      zooming = true
      requestAnimationFrame(() => {
        s.zone = "rod"
        api.view(4)
      })
    }
  }
  tree.hidden = !!focus || !optical(mode) || !!flight
  if (!tree.hidden) {
    const pos = project(new T.Vector3(190 - 0.65 * s.near, s.elevation, 3))
    const size = (60 * camera.zoom * $("stage").clientHeight) / (camera.top - camera.bottom)
    tree.style.cssText = `left:${pos.x}px;top:${pos.y}px;width:${Math.max(43, size * 0.7)}px;height:${Math.max(48, size)}px`
  }
  if (mode === 0 && s.flow) {
    for (const m of meshes)
      if (m.flow) m.position.copy(m.flow.getPointAt(((reduce.matches ? 0 : time / 3400) + m.phase) % 1))
    moving = !reduce.matches
  }
  if (blink) {
    const t = clamp((time - blink) / (reduce.matches ? 140 : 750), 0, 1)
    pose(meshes, 0, 0, reduce.matches ? (t === 1 ? 0 : 0.75) : Math.sin(Math.PI * t))
    if (t === 1) blink = 0
    moving = true
  }
  if (mode === 4 && $("adaptation")) {
    const t = reduce.matches ? 1 : clamp((time - adaptStart) / 3200, 0, 1)
    uniforms().adapt.value = T.MathUtils.lerp(adaptFrom, adaptTo, t)
    $("adaptation").textContent = t < 1 ? "Uyum sürüyor…" : s.light < 36 ? "Çubuklar baskın" : "Koniler etkin"
    moving = t < 1
  }
  if (mode === 5) {
    const t = travel && !reduce.matches ? clamp((time - travel) / 5800, 0, 1) : 1
    for (const m of meshes) {
      if (m.track) {
        m.position.copy(m.track.getPointAt(t))
        m.position.y += 6
        m.scale.setScalar(t < 1 ? 1.36 : 0)
      }
      if (m.userData.view === "globe" && m.userData.id === 6) {
        const size = s.route === "reflex" ? 1 - 0.54 * T.MathUtils.smoothstep(t, 0.8, 1) : 1
        m.scale.y = m.scale.z = 0.29 * size
        m.position.y = 0
        if ($("reflexEyes")) $("reflexEyes").style.setProperty("--pupil", 15 * size + "px")
      }
    }
    if (travel) {
      if (t < 1) {
        const stops =
          s.route === "vision"
            ? [
                "Retina · Işık hücrelerde elektriksel sinyale dönüştü.",
                "Görme siniri · Gangliyon hücrelerinin aksonları impuls taşıyor.",
                "Optik kiyazma · Burun tarafındaki lifler çaprazlanıyor.",
                "Talamus · Sinyaller görme korteksine aktarılıyor.",
                "Ense lobu · Görsel bilgi işleniyor.",
              ]
            : [
                "Retina · Işık algılandı.",
                "Görme siniri · Sinyal orta beyne iletiliyor.",
                "Orta beyin · İki tarafa da yanıt gönderiliyor.",
                "Yanıt iris kaslarına ulaşıyor.",
                "Halkasal kaslar kasılıyor ve iki göz bebeği daralıyor.",
              ]
        const note = stops[Math.min(4, Math.floor(t * 5))]
        if ($("observation")?.textContent !== note) text(note)
        const point = meshes.find((m) => m.track && m.visible)?.position
        if (point) {
          const gain = Math.sin(t * Math.PI)
          const offset = point
            .clone()
            .sub(new T.Vector3(-9, 0, 0))
            .multiplyScalar(0.78 * gain)
          const delta = offset.add(new T.Vector3(-9, 0, 0)).sub(api.ctrl.target)
          camera.position.add(delta)
          api.ctrl.target.add(delta)
          camera.zoom = 1 + gain * 0.9
          camera.updateProjectionMatrix()
        }
        moving = true
      } else {
        travel = 0
        text(
          s.route === "vision"
            ? "Görsel bilgi ense lobundaki görme korteksine ulaştı."
            : "Her iki göz bebeği de daraldı.",
        )
        requestAnimationFrame(() => api.arrange(false))
      }
    }
  }
  return moving
}
