import * as T from "three"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"
import { pointers } from "./labels.js"
import { icons } from "./icons.js"
const $ = (s) => document.querySelector(s)
const closeBtn = `<button class="ico close" aria-label="Kapat">${icons.close}</button>`

export function atlas(config) {
  const {
    anatomy,
    engraving,
    parts,
    modes,
    order,
    chapters,
    subtitle,
    transition,
    isLandmark,
    hashes,
    pictures,
  } = config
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
    separation = config.neutral ?? 0
  let frame = 0,
    flight = null,
    ready = false,
    needPins = true,
    lastTime = 0,
    down = null
  let renderer, ink, u, meshes, pins, ctrl, quiz, savedView
  let pixelRatio = 0
  const press = (selector, v) => $(selector)?.setAttribute("aria-pressed", String(v))
  $("nav").innerHTML = modes
    .map(
      (m, i) =>
        `<button data-mode="${i}" aria-pressed="${i === 0}">${pictures[i] ? `<img src="${pictures[i]}" alt="">` : ""}${m.name}</button>`,
    )
    .join("")
  async function start() {
    renderer = new T.WebGLRenderer({ canvas, alpha: true, powerPreference: "high-performance" })
    ink = engraving(renderer)
    u = ink.u
    const [model] = await Promise.all([anatomy(scene, ink.material), ink.ready])
    meshes = model
    scene.scale.x = config.scaleX ?? 1
    scene.updateMatrixWorld(true)
    pins = pointers(meshes, camera, select, hover, config)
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
    config.setup?.({
      scene,
      camera,
      meshes,
      view,
      select,
      dialog,
      invalidate,
      reduce,
      ctrl,
      arrange,
      refresh() {
        settle()
        invalidate(true)
      },
      state: () => ({ mode, focus, solo, split, labels, flight }),
    })
    ready = true
    updateTools()
    config.changed?.(mode, focus)
    $("#status").hidden = true
    resize()
    const hash = location.hash.slice(1)
    if (hashes.indexOf(hash) > 0) {
      view(hashes.indexOf(hash))
      arrange(false)
    } else if (parts[+hash]) select(+hash)
    const trigger = $("#recognize")
    if (trigger) {
      trigger.disabled = false
      trigger.onclick = async () => {
        if (savedView) return quiz.close()
        trigger.disabled = true
        try {
          const { recognition } = await import("../anatomy/main.js")
          quiz ??= recognition({
            trigger,
            order,
            parts,
            stage,
            canvas,
            resize,
            zoom,
            stopSpin,
            enter() {
              interruptFlight()
              savedView = {
                mode,
                focus,
                labels,
                split,
                tint,
                spin,
                solo,
                hash: location.hash,
                camera: camera.position.clone(),
                target: ctrl.target.clone(),
                zoom: camera.zoom,
              }
              labels = false
              u.tint.value = 0
              hideTip()
            },
            leave(id) {
              const saved = savedView
              savedView = null
              labels = saved.labels
              u.tint.value = Number(saved.tint)
              stopSpin()
              resize()
              view(saved.mode, false)
              if (id) return select(id)
              if (saved.focus) {
                select(saved.focus)
                if (saved.solo) $("#solo").click()
              } else if (saved.split) $("#split").click()
              interruptFlight()
              arrange(false)
              camera.position.copy(saved.camera)
              ctrl.target.copy(saved.target)
              camera.zoom = saved.zoom
              camera.updateProjectionMatrix()
              ctrl.update()
              if (saved.spin) $("#spin").click()
              history.replaceState(null, "", location.pathname + location.search + saved.hash)
            },
            rotate() {
              $("#spin").click()
            },
            prepare(id) {
              // Önce dizindeki kesiti ve hareketli modelde yapının göründüğü anı aç.
              const index = config.destination(id, 0)
              const keep = mode === index && savedView.id
              savedView.id = id
              savedView.box = null
              view(index, false, !!keep)
              scene.updateMatrixWorld(true)
              const targets = meshes.filter((m) => m.visible && isTarget(m, id))
              const box = quiz.targetBounds(targets, id)
              if (box.isEmpty()) return false
              savedView.box = box
              arrange(true)
              return true
            },
          })
          quiz.open()
        } finally {
          trigger.disabled = false
        }
      }
    }
    new ResizeObserver(resize).observe(stage)
    window.addEventListener("resize", resize)
  }
  function resize() {
    const W = stage.clientWidth,
      H = savedView ? canvas.clientHeight : stage.clientHeight
    if (!W || !H) return
    if (W === w && H === h && pixelRatio === devicePixelRatio) return
    w = W
    h = H
    pixelRatio = devicePixelRatio
    // Yüksek yoğunluklu ekranlarda ince taramaları koru. Renk ve derinlik
    // dokuları için ayrılan alanı en fazla bir 4K kareyle sınırla.
    const ratio = Math.min(3, Math.max(1.35, pixelRatio), Math.sqrt((3840 * 2160) / (w * h)))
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
  function setGap(amount) {
    separation = amount
    config.adjust(meshes, amount)
  }
  function toggleSplit(enabled) {
    split = enabled
    press("#split", split)
    $("#slider").hidden = !split
    if (!enabled) setGap(config.neutral ?? 0)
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
    for (const m of meshes) m.visible = config.visible(m, mode, savedView?.id || focus, solo, split)
    u.strength.value = focus ? 1 : 0
  }
  function interruptFlight() {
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
    if (focus) {
      if (small) {
        height = h * 0.565
        y = -h * 0.217 + (h > 510 ? 37 : 12)
        if (h > 510) height -= 71
      } else {
        width -= detail.offsetWidth + parseFloat(getComputedStyle(detail).right) + 20
        x = (width - w) * 0.5
      }
    }
    const framing = config.frame({
      mode,
      view,
      focus: savedView?.box && !view.byPart ? savedView.id : focus,
      solo,
      meshes,
      center,
      dir,
      width,
      height,
      w,
      h,
      labels,
      small,
      split,
      y,
    })
    let size = framing.size
    y = framing.y
    const aiming = savedView?.box
    if (aiming) {
      const facing = config.facing?.(savedView.id)
      if (facing) dir.fromArray(facing).normalize()
      size = quiz.targetFrame(aiming, center, dir, width, height, size)
      y = 0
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
    const passage = motion && !aiming ? transition?.(previous, mode, meshes, scene.scale, from, dir) : null
    const next = {
      passage,
      time: performance.now(),
      duration: motion ? (aiming ? 950 : (passage?.duration ?? 470)) : 0,
      step(progress) {
        const t = aiming
          ? T.MathUtils.smootherstep(progress, 0, 1)
          : passage
            ? T.MathUtils.smootherstep(progress, 0, mode === 2 ? 1 : 0.48)
            : 1 - Math.pow(1 - progress, 3.3)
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
        if (aiming && motion) {
          // Kısa bir yay çizerek yaklaş, sonunda kesitin doğru yönünde dur.
          const arc = Math.sin(Math.PI * t)
          camera.position.applyAxisAngle(camera.up, 0.38 * arc)
          scale *= 1 - 0.13 * arc
        }
        projection()
        camera.position.multiplyScalar(450).add(ctrl.target)
        ctrl.update()
        if (split) setGap(T.MathUtils.lerp(gapStart, +$("#spread").value, t))
        if (focus) u.strength.value = t
      },
    }
    // İlk dokunuş veya yeniden boyutlandırma ile çizim arasına giren bir sürükleme
    // kamerayı eski en-boy oranında bırakmasın.
    flight = motion ? next : null
    if (!motion) next.step(1)
    invalidate(true)
  }
  function invalidate(update = false) {
    if (!ready) return
    needPins ||= update
    if (!frame) frame = requestAnimationFrame(draw)
  }
  const scaleLabel = $("#scale")
  function isTarget(mesh, id) {
    const data = mesh.userData
    if (data.kind === "cortex" && (id < 5 || isLandmark(id))) return true
    return config.matches(data.id, id)
  }
  function drawQuestion(id) {
    // Saydam çevreyi ve renkli yapıyı ayrı çiz. Öndeki bir doku içteki hedefi örtmez,
    // yalnız modelin belirttiği komşular örter.
    ink.render(scene, camera, null, 0, 0.27)
    const others = meshes.filter((m) => m.visible && !isTarget(m, id))
    const context = others.filter((m) => !config.occludes?.(m, id))
    for (const m of context) m.visible = false
    u.focus.value = id
    u.solo.value = context.length < others.length ? 2 : 1
    try {
      ink.render(scene, camera, null, 0, 1, false)
    } finally {
      u.focus.value = -1
      u.solo.value = 0
      for (const m of context) m.visible = true
    }
  }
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
    const moving = !savedView && config.tick?.(time, mode, focus, solo, flight)
    lastTime = time
    if (flight?.passage) flight.passage.render(ink, camera)
    else if (savedView?.id) drawQuestion(savedView.id)
    else ink.render(scene, camera)
    if (needPins) {
      pins.update(mode, w, h, scale * camera.zoom, labels && !focus && !flight && !split)
      const percent = Math.round(camera.zoom * 100) + "%"
      if (scaleLabel.textContent !== percent) scaleLabel.textContent = percent
      needPins = false
    }
    frame = 0
    if (flight || spin || moving) invalidate(true)
  }
  function stopSpin() {
    spin = false
    press("#spin", false)
    if (savedView) press("#quiz-spin", false)
  }
  function updateTools() {
    $("#color").hidden = modes[mode].hideColor ?? false
    $("#split").hidden = modes[mode].hideSlider ?? false
  }
  function view(i, animate = true, keepCamera = false) {
    if (!ready) return
    if (!savedView) history.replaceState(null, "", "#" + hashes[i])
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
    for (let j = 0; j < modes.length; j++) press('nav [data-mode="' + j + '"]', i === j)

    updateTools()
    config.changed?.(i, 0)
    if (savedView?.id && (!modes[i].byPart || modes[i].motion)) config.changed?.(i, savedView.id)
    if (keepCamera) settle()
    else arrange(animate, prev)
  }
  function select(id) {
    if (!ready) return
    if (sheet.open) sheet.close()
    const p = parts[id]
    if (!p) return
    const dest = config.destination(id, mode)
    if (dest !== mode) view(dest)
    history.replaceState(null, "", "#" + id)
    toggleSplit(false)
    stopSpin()
    focus = id
    solo = false
    document.body.classList.add("detail")
    u.focus.value = id
    u.solo.value = 0
    const { inspect, group, back, key = "" } = config.describe(p)
    detail.innerHTML =
      closeBtn +
      `<div class="cap">${group}</div><h2>${p.name}</h2><em>${subtitle(p)}</em>
 ${key}
    <p>${p.desc}</p><p class="example">${p.example}</p>
    <button class="action" id="solo" aria-pressed="false">${icons.solo}<span>${inspect}</span></button>
    <div class="cap related">İlgili yapılar</div>${p.related.map((r) => `<button class="link" data-part="${r}">${parts[r].name}${icons.go}</button>`).join("")}`
    detail.hidden = false
    config.changed?.(mode, id)
    detail.scrollTop = 0
    $("#solo").onclick = () => {
      stopSpin()
      solo = !solo
      press("#solo", solo)
      $("#solo span").textContent = solo ? back : inspect
      u.solo.value = solo && !isLandmark(id) ? 1 : 0
      config.changed?.(mode, id, solo)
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
      document
        .querySelectorAll("#pins [data-id]")
        .forEach((p) => p.classList.toggle("hot", +p.dataset.id === id))
    }
  }
  function hideTip() {
    hover(-1)
    $("#tooltip").style.display = "none"
    canvas.style.cursor = ""
  }
  function pick(ev) {
    const rect = canvas.getBoundingClientRect()
    if (savedView || (solo && !isLandmark(focus)) || !pins) return
    return pins.hit(((ev.clientX - rect.left) * 2) / w - 1, 1 - ((ev.clientY - rect.top) * 2) / h)?.id
  }
  canvas.onpointerdown = (e) => {
    if (e.isPrimary && e.button === 0) down = e
    else down = null
  }
  canvas.onpointercancel = () => (down = null)
  canvas.onpointerup = (e) => {
    if (!savedView && down && Math.hypot(e.clientX - down.clientX, e.clientY - down.clientY) < 5) {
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
      tip.style.cssText =
        "display:block;top:" + (e.clientY + 16) + "px;left:" + Math.min(w - 160, e.clientX + 16) + "px"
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
    if (!focus) config.reset?.(mode)
    arrange()
  }
  $("#spin").onclick = () => {
    spin = !spin
    press("#spin", spin)
    if (savedView) press("#quiz-spin", spin)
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
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        sheet.close()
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
      if (e.key !== "Enter" || e.isComposing) return
      e.preventDefault()
      const term = normalize(inp.value.trim())
      const exact = order.find((id) =>
        [parts[id].name, parts[id].latin].some((name) => normalize(name) === term),
      )
      if (exact) select(exact)
      else $("#results button")?.click()
    }
    inp.oninput()
    inp.focus()
  }
  $("#info").onclick = () => {
    dialog(
      "Kullanım ve kaynaklar",
      `<div class="info-heading">
  <div class="cap">${config.title} · ${order.length} yapı</div>
  <button id="show-license" aria-controls="license-title">Lisans ve Atıf ↓</button>
</div>
<p>Modeli döndürmek için sürükle. Tekerlekle veya iki parmağınla yakınlaştır. Sağ tuşla ya da iki parmakla sürükleyerek kaydır.</p>
${config.instructions}
<p><b>1–${modes.length}</b> görünümü değiştirir. <b>Yön tuşları</b> döndürür. <b>+ / −</b> yakınlaştırır ve uzaklaştırır. <b>0</b> kamerayı sıfırlar. <b>Esc</b> seçimi kapatır.</p>
${$("#model-license").innerHTML}
<div class="cap">Model ve kaynaklar</div>
${config.sources}`,
    )
    $("#show-license").onclick = () => {
      const heading = $("#license-title")
      heading.focus({ preventScroll: true })
      heading.scrollIntoView({ block: "start" })
    }
    const citation = $("#citation")
    const status = $("#copy-status")
    $("#copy-citation").onclick = async () => {
      status.textContent = ""
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(citation.textContent)
        } else {
          // Yerel HTTP önizlemesinde Pano API’si kullanılamaz.
          window.getSelection().selectAllChildren(citation)
          if (!document.execCommand("copy")) throw new Error()
          window.getSelection().removeAllRanges()
        }
        status.textContent = "Atıf kopyalandı."
      } catch {
        if (!citation.isConnected || !sheet.open) return
        window.getSelection().selectAllChildren(citation)
        status.textContent = "Panoya erişilemedi. Seçili metni kopyalayabilirsin."
      }
    }
  }
  window.addEventListener("keydown", (e) => {
    if (sheet.open || !ready || e.altKey || e.ctrlKey || e.metaKey) return
    if (savedView) {
      if (e.key === "Escape") return quiz.close()
      if (e.target !== canvas && !["+", "-"].includes(e.key)) return
      if (/^[0-9]$/.test(e.key)) return
    }
    if (e.key === "Escape" && (focus || split)) view(mode)
    if (["INPUT", "SELECT"].includes(e.target.tagName) || e.defaultPrevented) return
    if (/^[1-9]$/.test(e.key) && +e.key <= modes.length) view(+e.key - 1)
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
    $("#status span").textContent =
      "Model yüklenemedi. WebGL 2 desteğini ve bağlantını kontrol edip sayfayı yenile."
  })
}
