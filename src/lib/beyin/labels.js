import * as T from "three"
import { acceleratedRaycast, MeshBVH } from "three-mesh-bvh"
import { modes, parts, order, isLandmark, subtitle } from "./data.js"

export function pointers(meshes, camera, select, hover) {
  const pins = document.querySelector("#pins")
  const rail = document.querySelector("#rail")
  const ray = new T.Raycaster()
  ray.firstHitOnly = true
  const objects = meshes.map((mesh) => {
    mesh.geometry.boundsTree = new MeshBVH(mesh.geometry)
    mesh.raycast = acceleratedRaycast
    return { mesh, bounds: new T.Box3() }
  })
  const visible = []
  const targets = []
  const intersections = []
  // Bir karedeki bütün bağlantı noktaları aynı dönüşümü kullanır. Kutular yalnız
  // kesin ıskaları eler, kesişime yine BVH karar verir.
  function prepareTargets() {
    visible.length = 0
    for (const entry of objects) {
      const { mesh, bounds } = entry
      if (!mesh.visible) continue
      bounds.copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld).expandByScalar(1e-5)
      visible.push(entry)
    }
  }
  function hit(x, y, label = 0) {
    ray.setFromCamera({ x, y }, camera)
    targets.length = 0
    for (const { mesh, bounds } of visible) {
      if (ray.ray.intersectsBox(bounds)) targets.push(mesh)
    }
    if (!targets.length) return null
    intersections.length = 0
    const pick = ray.intersectObjects(targets, false, intersections)[0]
    if (!pick) return null
    const m = pick.object,
      id = m.userData.id
    let region = id
    if (!id) {
      const { region: ids, landmark } = m.geometry.attributes
      const { a, b, c } = pick.face
      region = ids.getX(b) === ids.getX(c) ? ids.getX(b) : ids.getX(a)
      if (!parts[region]) region = 20
      // Bir kıvrım aynı zamanda bir lobun parçasıdır. Lobu kendi etiketi için sakla.
      if (!label || isLandmark(label)) {
        // Gölgelendiriciyle aynı maskeleri kullan. Çizgiler çakışırsa oluk öne geçer.
        const weights = pick.barycoord
        for (let i = 0; i < 4; i++) {
          const coverage =
            weights.x * landmark.getComponent(a, i) +
            weights.y * landmark.getComponent(b, i) +
            weights.z * landmark.getComponent(c, i)
          if (coverage >= 0.5) {
            region = 22 + i
            break
          }
        }
      }
    }
    return { id: region, point: pick.point }
  }
  function matches(id, want) {
    return want === 21 ? id >= 15 && id <= 17 : want === 20 ? id === 0 || id === 20 : id === want
  }
  // Gerçek köşe noktalarını kullan ve kameraya en yakın kesişimi sına. Böylece çizgi,
  // gizli bir loba başka bir lobun içinden uzanmaz.
  const samples = {}
  for (const id of order) {
    const aim = new T.Vector3(...parts[id].xyz)
    samples[id] = []
    for (const m of meshes) {
      const { side, kind } = m.userData
      if (!(matches(m.userData.id, id) || (kind === "cortex" && (id < 5 || isLandmark(id))))) continue
      const target = aim.clone()
      if (side < 0) target.z *= -1
      const landmarks = {
        12: [-21, 26, 10],
        13: [-19, -7, 10],
        14: [-30, -33, 9],
        15: [7, -10, 9],
        16: [3, -33, 19],
        17: [13, -57, 12],
        19: [40, -30, 6],
      }
      if (kind === "median" && landmarks[id]) target.set(...landmarks[id])
      const { position, region, landmark } = m.geometry.attributes
      const chosen = [],
        v = new T.Vector3()
      for (let i = 0; i < position.count; i += 3) {
        if (id < 5 && region.getX(i) !== id) continue
        if (isLandmark(id) && landmark.getComponent(i, id - 22) < 0.6) continue
        v.fromBufferAttribute(position, i)
        chosen.push([v.distanceToSquared(target), i])
      }
      chosen.sort((a, b) => a[0] - b[0])
      const arr = [target.clone()]
      for (const [, i] of chosen) {
        v.fromBufferAttribute(position, i)
        if (arr.every((p) => p.distanceToSquared(v) > (id < 5 ? 125 : 12))) arr.push(v.clone())
        if (arr.length >= (isLandmark(id) ? 60 : 12)) break
      }
      // Eğik açılarda en yakın örneklerin hepsi tek bir kıvrımın arkasında kalabilir.
      // İkinci kümeyi yapının geri kalanına yay.
      const stride = Math.max(1, Math.floor(chosen.length / 32))
      for (let i = stride - 1; i < chosen.length; i += stride) {
        v.fromBufferAttribute(position, chosen[i][1])
        if (arr.every((p) => p.distanceToSquared(v) > 4)) arr.push(v.clone())
      }
      samples[id].push({ m, arr })
    }
  }
  const projected = new T.Vector3()
  const reduced = matchMedia("(prefers-reduced-motion: reduce)")
  function anchor(id, previous, w, h) {
    let x = 0,
      y = 0
    if (previous) {
      // İzdüşümü bu yapıya düştüğü sürece aynı 3B noktayı koru.
      projected.copy(previous).project(camera)
      x = projected.x
      y = projected.y
      if (Math.abs(x) < 1 && Math.abs(y) < 1) {
        const best = hit(x, y, id)
        if (best && matches(best.id, id)) return previous
        // Uzak noktalara geçmeden önce kıvrımın çevresini tara.
        for (const radius of [4, 12]) {
          for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4
            const u = x + (2 * radius * Math.cos(a)) / w
            const v = y + (2 * radius * Math.sin(a)) / h
            if (Math.abs(u) >= 1 || Math.abs(v) >= 1) continue
            const nearby = hit(u, v, id)
            if (nearby && matches(nearby.id, id)) return nearby.point
          }
        }
      }
    }
    let nearest = Infinity
    let candidate
    const candidates = !previous && !front ? [...samples[id]].reverse() : samples[id]
    for (const { m, arr } of candidates) {
      if (!m.visible) continue
      for (const vertex of arr) {
        projected.copy(vertex).applyMatrix4(m.matrixWorld).project(camera)
        if (Math.abs(projected.x) > 0.973 || Math.abs(projected.y) > 0.97) continue
        const dx = projected.x - x
        const dy = projected.y - y
        const distance = previous ? (dx * w) ** 2 + (dy * h) ** 2 : 0
        if (distance >= nearest) continue
        const best = hit(projected.x, projected.y, id)
        if (!best || !matches(best.id, id)) continue
        nearest = distance
        candidate = best.point
        if (distance < 64) break
      }
      if (nearest < 64) break
    }
    return candidate
  }

  // Kısa süreli örtülmeler işareti yakıp söndürmesin. Zamanlayıcı, döndürme durduktan
  // sonraki son kareyi de tamamlar.
  function visibility(state, visible, immediate) {
    if (!immediate && state.pending === visible) return
    clearTimeout(state.timer)
    state.pending = visible
    const apply = () => {
      state.shown = visible
      state.b.inert = !visible
      for (const el of [state.b, state.g]) el.classList.toggle("occluded", !visible)
    }
    if (immediate) apply()
    else if (state.shown !== visible) state.timer = setTimeout(apply, visible ? 70 : 130)
  }

  function drawLine(g, layout, ax, ay) {
    const { x, y, side, small, gap, w, id } = layout
    let path
    if (small) {
      const end = y - side * 21
      const bend = end - side * 14
      path = id === 13 ? `M${ax},${ay} L${x + w * 0.075},${bend} L${x},${end}` : `M${ax},${ay} L${x},${bend} V${end}`
    } else {
      const end = x - side * gap
      const elbow = end - side * Math.min(105, Math.abs(ax - end) * 0.52)
      path = `M${ax},${ay} L${elbow},${y} H${end}`
    }
    g.children[0].setAttribute("d", path)
    g.children[1].setAttribute("d", path)
  }

  // Yarım küreler arası geçişte çizgi ilgisiz dokuların üzerinden kaymasın. İki çizgi kendi
  // noktasını izlerken biri solsun, diğeri belirsin. Yazılar yalnız yön değişirse yenilenir.
  function crossfade(state, swap, distant) {
    state.outgoing?.remove()
    const { b, g, layout } = state
    const old = { layout, g: g.cloneNode(true), point: distant ? state.display.clone() : null }
    if (swap) old.b = b.cloneNode(true)
    if (!distant) old.g.lastElementChild.remove()
    const layers = [[g, old.g]]
    if (swap) layers.push([b, old.b])
    let fade
    for (const [current, copy] of layers) {
      copy.removeAttribute("data-id")
      copy.setAttribute("aria-hidden", "true")
      copy.inert = true
      copy.classList.remove("arrive")
      copy.style.pointerEvents = "none"
      current.after(copy)
      fade = copy.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 185, fill: "forwards" })
      current.animate([{ opacity: 0 }, {}], 185)
    }
    state.outgoing = old
    old.remove = () => {
      old.b?.remove()
      old.g.remove()
      if (state.outgoing === old) state.outgoing = null
    }
    fade.onfinish = old.remove
  }

  function projectLine(g, layout, point) {
    projected.copy(point).project(camera)
    const ax = ((projected.x + 1) * layout.w) / 2
    const ay = ((1 - projected.y) * layout.h) / 2
    drawLine(g, layout, ax, ay)
    const dot = g.children[2]
    if (dot) {
      dot.setAttribute("cx", ax)
      dot.setAttribute("cy", ay)
    }
  }

  // Yalnız bağlantı noktası değişimini yumuşat. Kamera hareketi birebir izlenir, çizgi
  // modelin gerisinde kalmaz.
  let followFrame = 0
  function paint() {
    cancelAnimationFrame(followFrame)
    followFrame = 0
    const now = performance.now()
    let moving = false
    for (const state of Object.values(nodes)) {
      const { g, layout, point, display, outgoing } = state
      if (!point) continue
      if (reduced.matches) display.copy(point)
      if (!display.equals(point)) {
        const dt = Math.min(32, now - state.lastPaint)
        const amount = 1 - Math.exp(-dt / 50)
        display.lerp(point, amount)
        if (display.distanceToSquared(point) < 0.0004) display.copy(point)
        else moving = true
      }
      state.lastPaint = now
      projectLine(g, layout, display)
      if (outgoing) projectLine(outgoing.g, outgoing.layout, outgoing.point || display)
    }
    if (moving) followFrame = requestAnimationFrame(paint)
  }

  pins.hidden = true
  let front = true,
    previous = "",
    nodes = {}
  function populate(key, ids) {
    for (const state of Object.values(nodes)) {
      clearTimeout(state.timer)
      state.outgoing?.remove()
    }
    previous = key
    pins.innerHTML =
      '<svg aria-hidden="true">' +
      ids
        .map(
          (id) =>
            `<g data-id="${id}"><path pathLength="1" fill="none" stroke="white" stroke-width="2.6" opacity=".66"/><path pathLength="1" fill="none" stroke="currentColor" stroke-width="1"/><circle r="4.4" fill="currentColor" stroke="white" stroke-width="1.6"/></g>`,
        )
        .join("") +
      "</svg>"
    nodes = {}
    for (const id of ids) {
      const b = document.createElement("button"),
        p = parts[id]
      b.className = "pin"
      b.dataset.id = id
      b.innerHTML = `<strong>${p.name}</strong><em>${subtitle(p)}</em>`
      b.onclick = () => select(id)
      b.onpointerenter = () => hover(id)
      b.onfocus = () => hover(id)
      b.onblur = () => hover(-1)
      b.onpointerleave = () => hover(-1)
      pins.append(b)
      const g = pins.querySelector('g[data-id="' + id + '"]')
      nodes[id] = { b, g }
    }
  }
  function update(mode, w, h, scale, enabled) {
    if (!enabled && pins.hidden) return
    const reveal = pins.hidden && enabled
    if (reveal || !enabled) pins.hidden = !enabled
    if (!enabled) {
      for (const state of Object.values(nodes)) {
        clearTimeout(state.timer)
        state.outgoing?.remove()
      }
      cancelAnimationFrame(followFrame)
      followFrame = 0
      return
    }
    prepareTargets()
    const small = matchMedia(
      "(max-width:760px) and (min-height:511px),(max-width:940px) and (orientation:portrait),(max-width:560px)",
    ).matches
    // Yandan bakış sınırı belirgin biçimde geçilince yön değiştir.
    const facing = camera.matrixWorld.elements[10]
    const oldFront = front
    if (reveal || Math.abs(facing) > 0.13) front = facing > 0
    let { left, right } = modes[mode]
    if (small) {
      ;[left, right] = [
        [
          [1, 22, 2, 4],
          [3, 23, 16, 7],
        ],
        [
          [12, 13, 8, 15],
          [14, 16, 17, 19],
        ],
        [
          [12, 11, 8],
          [14, 10, 9],
        ],
      ][mode]
      if (!front) {
        left = [...left].reverse()
        right = [...right].reverse()
      }
    } else if (!front) {
      ;[left, right] = [right, left]
    }
    const key = [mode, small].join("-")
    const rebuild = key !== previous
    if (rebuild) populate(key, [...left, ...right])
    const wide = Math.min(w * 0.5 - (w > 1150 ? 200 : 158), scale * (mode === 2 ? 69 : 111) + 24)
    const gap = w < 940 ? 8 : 13
    pins.classList.toggle("zoomed", camera.zoom > 1.23)
    // Yazıları taşımadan önce ölç. Araç çubuğunun boyutu görünüme göre değişir.
    if (!small) {
      const top = rail.offsetTop
      const bottom = top + rail.offsetHeight
      for (const id of right) {
        const state = nodes[id]
        const margin = state.b.offsetHeight / 2 + gap
        state.railLimit = {
          top: top - margin,
          bottom: bottom + margin,
          x: rail.offsetLeft - state.b.offsetWidth - gap,
        }
      }
    }
    for (const [side, list] of [
      [-1, left],
      [1, right],
    ]) {
      for (const [i, id] of list.entries()) {
        const state = nodes[id]
        const { b, g } = state
        if (reveal) {
          state.point = null
          state.home = null
          state.edgeOn = false
          b.classList.remove("arrive")
          g.classList.remove("arrive")
        }
        // Yandan bakıştan dönünce ilk noktalara geri dön. Çizgiler kenarda sıkışıp kalmasın.
        if (Math.abs(facing) < 0.55 || oldFront !== front) state.edgeOn = true
        const recenter = state.edgeOn && Math.abs(facing) > 0.84
        if (recenter) state.edgeOn = false
        const home = front ? state.home : null
        const next = anchor(id, recenter ? home : state.point, w, h)
        if (reveal && front) state.home = next
        const smooth = !reveal && !rebuild && state.shown && !reduced.matches
        const swap = smooth && oldFront !== front
        let distant = false
        if (smooth && next && next !== state.point) {
          // Ekran uzaklığını kullan. Dar bir oluğun karşı duvarına geçmek 3B'de büyük, ekranda
          // küçük bir harekettir.
          projected.copy(state.display).project(camera)
          const x = projected.x,
            y = projected.y
          projected.copy(next).project(camera)
          distant = Math.hypot(((x - projected.x) * w) / 2, ((y - projected.y) * h) / 2) > 48
        }
        if (swap || distant) crossfade(state, swap, distant)
        if (next) {
          if (next !== state.point && (!smooth || distant)) state.display = next.clone()
          state.point = next
        }
        visibility(state, !!next, reveal || rebuild)
        if (!state.point) continue
        if (reveal) {
          const delay = i * 61 + (side > 0 ? 30 : 0)
          for (const node of [b, g]) {
            node.style.setProperty("--delay", delay + "ms")
            node.classList.add("arrive")
          }
        }
        let x, y
        b.classList.toggle("left", side < 0)
        b.classList.toggle("compact", small && list.length === 4)
        if (small) {
          const center = h / 2 + (h > 510 ? 17 : 0)
          x = w * (list.length === 4 ? (i + 0.5) / 4 : [0.185, 0.5, 0.815][i])
          // Model ortanın altında kalsa da iki kenardaki düğmelere yer ayır.
          y = center + side * Math.min((side > 0 ? h - center : center) - 80, scale * (mode === 2 ? 60 : 86) + 33)
        } else {
          const positions = side < 0 ? [0.292, 0.472, 0.646, 0.827] : [0.192, 0.391, 0.587, 0.806]
          x = w / 2 + wide * side
          y = h * positions[i]
          const limit = state.railLimit
          if (side > 0 && y > limit.top && y < limit.bottom) x = Math.min(x, limit.x)
        }
        const layout = state.layout
        if (layout?.x !== x) b.style.left = x + "px"
        if (layout?.y !== y) b.style.top = y + "px"
        if (layout?.x !== x || layout.y !== y || layout.side !== side || layout.w !== w || layout.h !== h)
          state.layout = { id, side, x, y, small, gap, w, h }
      }
    }
    paint()
  }
  return {
    update,
    hit(x, y) {
      // Etiketler kapalıyken ve model ayrıkken de seçim çalışır.
      prepareTargets()
      return hit(x, y)
    },
  }
}
