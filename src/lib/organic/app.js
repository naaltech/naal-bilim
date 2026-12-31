import { Quaternion } from "three"
import { geometries, hybrids, isomers, substituents } from "./content.js"
import { assemble, clamp, describe, fragment, signature, substitute, vec } from "./chemistry.js"
import { library, molecules, reactions } from "./library.js"
import { createScene } from "./scene.js"
import { createRenderer } from "./render.js"
import { createOverlay } from "./overlay.js"
import { drawBoxes, drawFormula } from "./flat.js"
import { heading, panel, results, sections, toolbar } from "./panel.js"

const $ = (s) => document.querySelector(s)
const root = $("#organic"),
  stage = $("#organic-stage"),
  side = $("#organic-panel"),
  bar = $("#organic-tools"),
  label = $("#organic-labels")
const experiments = JSON.parse($("#organic-lessons").textContent)
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches

const state = {
  section: "molekul",
  family: "alkan",
  molecule: 0,
  detail: false,
  query: "",
  style: "ball",
  labels: false,
  angles: false,
  pi: false,
  lone: false,
  functional: false,
  spin: !calm,
  vibrate: !calm,
  still: calm,
  isomer: 0,
  hybrid: "CH4",
  stage: 0,
  stageNow: 0,
  dots: false,
  geometry: "4,0",
  example: 0,
  polyhedron: true,
  dipole: false,
  reactions,
  reaction: 0,
  progress: 0,
  playing: !calm,
  selected: [],
  bond: -1,
  torsion: 0,
  quiz: null,
  built: null,
  history: [],
  known: null,
  warning: "",
  zoom: 1,
}
// Üç boyutlu biçim ilk bakışta seçilsin diye model hafifçe yandan görünür.
const home = new Quaternion()
  .setFromAxisAngle(vec(1), 0.35)
  .multiply(new Quaternion().setFromAxisAngle(vec(0, 1), -0.35))
const scene = createScene(state)
scene.view.copy(home)

let renderer = null,
  overlay = null,
  model = null,
  list = null,
  clock = 0,
  radius = 0,
  snap = true,
  dirty = true
try {
  renderer = createRenderer($("#organic-view"))
  overlay = createOverlay(label)
  $("#organic-view").addEventListener("webglcontextlost", (event) => {
    event.preventDefault()
    fail()
  })
} catch {
  fail()
}
function fail() {
  renderer = null
  stage.dataset.failed = ""
}

// Aynı yapı kitaplıkta varsa adı gösterilir.
const names = new Map(molecules.map((m) => [signature(m), m]))
const start = (name) => {
  const m = library.get(name)
  state.built = describe({ atoms: m.atoms, xyz: m.xyz, bonds: m.bonds, rings: m.rings, charge: m.charge })
}
start("Metan")

const narrow = () => stage.clientWidth < 560
function load() {
  Object.assign(state, { selected: [], bond: -1, torsion: 0, zoom: 1 })
  snap = dirty = true
  if (state.section === "izomer")
    model = assemble(
      isomers[state.isomer].molecules.map(({ name, mirror }) => ({ molecule: library.get(name), mirror })),
      narrow() && isomers[state.isomer].molecules.length > 3 ? 2 : 1,
    )
  else if (state.section === "kur") {
    model = assemble([{ molecule: state.built }])
    state.known = names.get(signature(state.built)) || null
  } else model = assemble([{ molecule: molecules[state.molecule] }])
}
const current = () => (["vsepr", "tepkime"].includes(state.section) ? list?.model : model)

function save() {
  const query = new URLSearchParams({ bolum: state.section })
  if (state.section === "molekul" && state.detail && !state.quiz)
    query.set("molekul", molecules[state.molecule].slug)
  if (state.section === "izomer") query.set("takim", state.isomer + 1)
  if (state.section === "hibrit") query.set("ornek", state.hybrid)
  if (state.section === "vsepr") query.set("duzen", state.geometry.replace(",", "-"))
  if (state.section === "tepkime") query.set("tepkime", reactions[state.reaction].id)
  history.replaceState(null, "", "?" + query)
}
function restore() {
  const query = new URLSearchParams(location.search),
    index = (name, items) => clamp(Math.trunc(+query.get(name)) - 1 || 0, 0, items.length - 1)
  if (sections.some(([id]) => id === query.get("bolum"))) state.section = query.get("bolum")
  const m = molecules.findIndex((x) => x.slug === query.get("molekul"))
  if (m >= 0) Object.assign(state, { molecule: m, family: molecules[m].family, detail: true })
  state.isomer = index("takim", isomers)
  if (Object.hasOwn(hybrids, query.get("ornek") || "")) state.hybrid = query.get("ornek")
  const layout = (query.get("duzen") || "").replace("-", ",")
  if (Object.hasOwn(geometries, layout)) state.geometry = layout
  state.reaction = Math.max(
    0,
    reactions.findIndex((r) => r.id === query.get("tepkime")),
  )
}

function render({ top = false } = {}) {
  dirty = true
  const focus = document.activeElement?.closest?.("[data-act]"),
    scroll = side.scrollTop
  root.dataset.section = state.section
  document.querySelectorAll("nav [data-section]").forEach((b) => {
    const on = b.dataset.section === state.section
    b.setAttribute("aria-pressed", String(on))
    if (on) b.parentElement.scrollLeft = b.offsetLeft - (b.parentElement.clientWidth - b.offsetWidth) / 2
  })
  const m = current()
  side.innerHTML = panel(state, m, experiments)
  bar.innerHTML = toolbar(state)
  const [title, detail] = heading(state, m)
  $("#organic-title").textContent = title
  $("#organic-detail").textContent = detail
  $("#cloud-key").hidden =
    state.style !== "cloud" || ["hibrit", "vsepr", "tepkime", "deney"].includes(state.section)
  side.scrollTop = top ? 0 : scroll
  if (focus && !focus.isConnected) {
    const { act, value } = focus.dataset
    document
      .querySelector(`[data-act="${act}"][data-value="${CSS.escape(value)}"]:not(:disabled)`)
      ?.focus({ preventScroll: true })
  }
  flat()
}
function flat() {
  const formula = $("#formula"),
    boxes = $("#boxes")
  if (formula) drawFormula(formula, molecules[state.molecule])
  if (boxes) drawBoxes(boxes, hybrids[state.hybrid], state.stage)
}

function ask() {
  const pool = molecules
    .map((_, i) => i)
    .filter((i) => molecules[i].atoms.length < 32 && !["poli", "biyo"].includes(molecules[i].family))
  const pick = (items) => items.splice(Math.floor(Math.random() * items.length), 1)[0]
  state.molecule = pick([...pool])
  const answer = molecules[state.molecule],
    others = pool.filter((i) => i !== state.molecule),
    close = others.filter((i) => molecules[i].family === answer.family || molecules[i].formula === answer.formula),
    options = [state.molecule]
  while (options.length < 4) {
    const next = pick(close.length ? close : others)
    if (!options.includes(next)) options.push(next)
  }
  options.sort(() => Math.random() - 0.5)
  state.quiz = { right: 0, total: 0, ...state.quiz, options, done: false, answer: -1 }
  state.labels = false
}

const actions = {
  section(id) {
    state.section = id
    state.quiz = null
    if (id === "hibrit") state.stage = state.stageNow = 0
    if (["vsepr", "tepkime"].includes(id) && state.style === "cloud") state.style = "ball"
    if (id === "tepkime") state.progress = 0
    scene.view.copy(home)
    load()
  },
  family(id) {
    state.family = id
    state.query = ""
  },
  molecule(i) {
    state.molecule = +i
    state.detail = true
    state.query = ""
    state.family = molecules[i].family
    scene.view.copy(home)
    load()
  },
  list: () => (state.detail = false),
  step(d) {
    const group = molecules
      .map((_, i) => i)
      .filter((i) => molecules[i].family === molecules[state.molecule].family)
    state.molecule = group[(group.indexOf(state.molecule) + +d + group.length) % group.length]
    load()
  },
  style: (id) => (state.style = id),
  toggle: (id) => (state[id] = !state[id]),
  isomer(i) {
    state.isomer = +i
    scene.view.copy(home)
    load()
  },
  hybrid(id) {
    state.hybrid = id
    state.stage = state.stageNow = 0
    scene.view.copy(home)
    snap = true
  },
  stage(d) {
    if (state.stage === 4 && d > 0) state.stage = state.stageNow = 0
    else state.stage = clamp(state.stage + +d, 0, 4)
  },
  geometry(id) {
    Object.assign(state, { geometry: id, example: 0, selected: [] })
  },
  example: (i) => (state.example = +i),
  count(change) {
    const next = state.geometry.split(",").map(Number)
    next[+(change[0] === "e")] += change[1] === "+" ? 1 : -1
    if (geometries[next.join()]) return actions.geometry(next.join())
    return next[0] + next[1] > 6
      ? "En çok altı elektron grubu gösterilir."
      : "Bu birleşim için örnek yok, başka bir sayı dene."
  },
  reaction(i) {
    Object.assign(state, { reaction: +i, progress: 0, playing: !calm })
    scene.view.copy(home)
    snap = true
  },
  play() {
    state.playing = !state.playing
    if (state.playing && state.progress >= 1) state.progress = 0
  },
  skeleton(name) {
    state.history.push(state.built)
    state.warning = ""
    start(name)
    load()
  },
  hydrogen() {
    const all = state.built.atoms.flatMap((a, i) => (a === "H" ? [i] : []))
    if (all.length) state.selected = [all[(all.indexOf(state.selected[0]) + 1) % all.length]]
  },
  attach(i) {
    const zoom = state.zoom
    if (state.built.atoms.length > 90) {
      state.warning = "Molekül çok büyüdü. Daha küçük bir gruptan devam et."
      return
    }
    const next = substitute(state.built, state.selected[0], fragment(substituents[i], library))
    state.warning = next ? "" : "Bu grup buraya sığmıyor. Başka bir hidrojen dene."
    if (!next) return
    state.history.push(state.built)
    state.built = describe(next)
    load()
    state.zoom = zoom
    snap = false
  },
  undo() {
    state.built = state.history.pop()
    state.warning = ""
    load()
  },
  quiz() {
    ask()
    scene.view.copy(home)
    load()
  },
  leave() {
    state.quiz = null
    state.detail = false
    state.family = molecules[state.molecule].family
  },
  answer(i) {
    if (state.quiz.done) return
    Object.assign(state.quiz, { done: true, answer: +i, total: state.quiz.total + 1 })
    if (+i === state.molecule) state.quiz.right++
  },
  zoom: (d) => (state.zoom = clamp(state.zoom * (d > 0 ? 1.25 : 0.8), 0.5, 5)),
  reset() {
    Object.assign(state, { zoom: 1, selected: [], bond: -1, torsion: 0 })
    scene.view.copy(home)
  },
}
root.addEventListener("click", (event) => {
  const b = event.target.closest("[data-act],[data-section]")
  if (!b || b === root || b.disabled) return
  const act = b.dataset.act || "section",
    note = actions[act](b.dataset.act ? b.dataset.value : b.dataset.section)
  // VSEPR ve tepkimede panel, yeni modeli bekleyerek çizilir.
  if (["vsepr", "tepkime"].includes(state.section)) list = scene.build(model, 0, clock)
  render({ top: ["section", "molecule", "list", "isomer", "reaction", "quiz", "leave", "geometry"].includes(act) })
  if (typeof note === "string" && $("#count-note")) $("#count-note").textContent = note
  if (
    [
      "section",
      "molecule",
      "list",
      "step",
      "isomer",
      "hybrid",
      "geometry",
      "count",
      "reaction",
      "quiz",
      "leave",
    ].includes(act)
  )
    save()
  // Dar ekranda liste görüntünün altındadır.
  if (["molecule", "isomer", "reaction", "geometry", "hybrid"].includes(act) && innerWidth <= 940)
    stage.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" })
})
root.addEventListener("input", (event) => {
  const { id, value, dataset } = event.target
  dirty = true
  if (id === "molecule-search") {
    state.query = value
    $("#results").innerHTML = results(state)
  } else if (dataset.slide === "torsion") {
    state.torsion = +value
    $("#torsion-value").textContent = value + "°"
  } else if (dataset.slide === "progress") {
    state.progress = value / 1000
    if (state.playing) {
      state.playing = false
      $('[data-act="play"]').textContent = "Oynat"
    }
  } else if (dataset.slide === "stage") {
    state.stage = +value
    render()
    $('[data-slide="stage"]').focus({ preventScroll: true })
  }
})

// Döndürme, yakınlaştırma ve seçim
const turn = new Quaternion(),
  fingers = new Map()
let drag = null,
  inertia = [0, 0]
function rotate(x, y) {
  scene.view
    .premultiply(turn.setFromAxisAngle(vec(0, 1), x * 0.009))
    .premultiply(turn.setFromAxisAngle(vec(1), y * 0.009))
  scene.view.normalize()
  dirty = true
}
const spread = () => {
  const [a, b] = [...fingers.values()]
  return Math.hypot(a[0] - b[0], a[1] - b[1])
}
const local = (event) => {
  const box = label.getBoundingClientRect()
  return [event.clientX - box.left, event.clientY - box.top]
}
label.addEventListener("pointerdown", (event) => {
  if (event.button) return
  label.setPointerCapture(event.pointerId)
  const at = local(event)
  fingers.set(event.pointerId, at)
  inertia = [0, 0]
  drag = fingers.size === 1 ? { at, moved: 0 } : { pinch: spread(), zoom: state.zoom, moved: 9 }
})
label.addEventListener("pointermove", (event) => {
  if (!drag || !fingers.has(event.pointerId)) return
  const at = local(event)
  fingers.set(event.pointerId, at)
  if (drag.pinch) {
    if (fingers.size > 1) state.zoom = clamp((drag.zoom * spread()) / drag.pinch, 0.5, 5)
    dirty = true
    return
  }
  const d = [at[0] - drag.at[0], at[1] - drag.at[1]]
  drag.moved += Math.hypot(...d)
  if (drag.moved < 8) return
  rotate(...d)
  inertia = d.map((x) => x * 0.5)
  drag.at = at
})
function release(event) {
  if (!fingers.has(event.pointerId)) return
  fingers.delete(event.pointerId)
  if (event.type === "pointerup" && drag && !drag.pinch && drag.moved < 8) select(...local(event))
  if (!fingers.size) drag = null
}
label.addEventListener("pointerup", release)
label.addEventListener("pointercancel", release)
label.addEventListener(
  "wheel",
  (event) => {
    event.preventDefault()
    state.zoom = clamp(state.zoom * Math.exp(-event.deltaY * 0.0012), 0.5, 5)
    dirty = true
  },
  { passive: false },
)
label.addEventListener("keydown", (event) => {
  const step = { ArrowLeft: [-18, 0], ArrowRight: [18, 0], ArrowUp: [0, -18], ArrowDown: [0, 18] }[event.key]
  if (step) rotate(...step)
  else if (event.key === "+" || event.key === "=") actions.zoom(1)
  else if (event.key === "-") actions.zoom(-1)
  else return
  dirty = true
  event.preventDefault()
})

function hit(x, y) {
  const { points, atoms, bonds, locked } = list.model
  let found = -1,
    depth = 9
  const screen = points.map((p) => renderer.project(p))
  screen.forEach((s, i) => {
    const reach = Math.max(16, renderer.pixels(points[i], scene.radiusOf(atoms[i])))
    if (Math.hypot(s[0] - x, s[1] - y) < reach && s[2] < depth) [found, depth] = [i, s[2]]
  })
  if (found >= 0) return { atom: found }
  let bond = -1,
    near = 16
  if (!locked)
    bonds.forEach(([a, b], i) => {
      const p = screen[a],
        dx = screen[b][0] - p[0],
        dy = screen[b][1] - p[1],
        t = clamp(((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1),
        d = Math.hypot(x - p[0] - t * dx, y - p[1] - t * dy)
      if (d < near) [bond, near] = [i, d]
    })
  return { bond }
}
function select(x, y) {
  if (!list || !renderer || ["hibrit", "tepkime"].includes(state.section)) return
  const { atom, bond = -1 } = hit(x, y)
  state.torsion = 0
  if (state.section === "kur") {
    state.selected = atom === undefined ? [] : [atom]
    state.warning = ""
  } else if (atom !== undefined) {
    state.bond = -1
    const i = state.selected.indexOf(atom)
    if (i >= 0) state.selected.splice(i, 1)
    else state.selected = [...(state.selected.length > 2 ? [] : state.selected), atom]
  } else {
    state.selected = []
    state.bond = bond === state.bond ? -1 : bond
  }
  render()
}

let width = 0,
  height = 0,
  quality = 0,
  cost = 16,
  frames = 0
function resize() {
  const box = stage.getBoundingClientRect(),
    before = width && width < 560
  width = Math.round(box.width)
  height = Math.round(box.height)
  if (!renderer || !width || !height) return
  const ratio = Math.min(devicePixelRatio || 1, 2)
  renderer.resize(width, height, [Math.min(ratio, 1.75), 1, 0.7][quality])
  overlay.resize(width, height, ratio)
  if (state.section === "izomer" && width < 560 !== before) load()
  dirty = true
}
new ResizeObserver(resize).observe(stage)

let last = performance.now()
function frame(now) {
  requestAnimationFrame(frame)
  const dt = Math.min(0.05, (now - last) / 1000),
    elapsed = now - last
  last = now
  if (!renderer || !width || state.section === "deney") return
  const free = !["hibrit", "vsepr", "tepkime"].includes(state.section)
  const busy =
    (state.spin && !drag) ||
    (state.vibrate && (state.section === "tepkime" || (free && state.style !== "cloud"))) ||
    (state.section === "tepkime" && state.playing) ||
    (state.section === "hibrit" && state.stage !== state.stageNow) ||
    (state.section === "vsepr" && !list?.model.settled) ||
    inertia[0] ||
    inertia[1]
  if (!busy && !dirty) return
  dirty = false
  clock += dt
  if (state.still && state.section === "hibrit") state.stageNow = state.stage
  if (state.spin && !drag)
    scene.view
      .premultiply(turn.setFromAxisAngle(vec(0, 1), dt * (state.section === "tepkime" ? 0.16 : 0.3)))
      .normalize()
  else if (!drag && (inertia[0] || inertia[1])) {
    rotate(...inertia.map((x) => x * dt * 60))
    inertia = inertia.map((x) => (Math.abs(x) < 0.05 ? 0 : x * 0.94))
  }
  list = scene.build(model, dt, clock)
  const m = list.model,
    roomy = !m.locked && ["fill", "cloud"].includes(state.style) ? 0.8 : 0,
    goal = (m.radius + roomy) / state.zoom
  radius = snap || calm ? goal : radius + (goal - radius) * Math.min(1, dt * 5)
  if (Math.abs(goal - radius) > 0.002) dirty = true
  snap = false
  renderer.frame(radius, m.group && m, (m.group ? m.cell : m.radius) + 2.5)
  renderer.draw(list, scene.view, quality > 0)
  overlay.draw(list, renderer)
  const caption = list.caption || (list.balanced ? "Bağ dipolleri birbirini yok eder: net dipol yok." : "")
  if ($("#organic-caption").textContent !== caption) $("#organic-caption").textContent = caption
  if (state.section === "tepkime" && state.playing)
    $('[data-slide="progress"]').value = Math.min(1, state.progress) * 1000
  // Yavaş aygıtlarda çözünürlük düşer.
  cost = cost * 0.94 + Math.min(200, elapsed) * 0.06
  if (busy && ++frames > 120 && cost > 48 && quality < 2) {
    quality++
    frames = 0
    cost = 16
    resize()
  }
}

root.hidden = false
restore()
load()
if (["vsepr", "tepkime"].includes(state.section)) list = scene.build(model, 0, clock)
render()
resize()
requestAnimationFrame(frame)
document.fonts?.ready.then(() => {
  flat()
  dirty = true
})
addEventListener("popstate", () => {
  restore()
  load()
  render()
})
// Yalnızca geliştirme sunucusunda: kart görselleri bu tutamakla çekilir.
if (import.meta.env.DEV)
  Object.assign(window, { organic: { state, scene, renderer, molecules, assemble, frame: () => list } })
