import {
  accepts,
  bottles,
  capacity,
  equation,
  duringPour,
  mix,
  reactions,
  type Key,
  type Mixture,
  type Pour,
} from "./chemistry"
import { bottle, drawBench } from "./glass"

const $ = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>("#bench " + selector)!
const all = (selector: string) => Array.from(document.querySelectorAll<HTMLButtonElement>("#bench " + selector))
const number = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 2 })
const label = (id: Key) => bottles[id].formula
function el(tag: string, value = "", className = "") {
  const node = document.createElement(tag)
  node.textContent = value
  node.className = className
  return node
}
function row(left: string, right: string) {
  const div = el("div", "", "row")
  div.append(el("b", left), el("span", right))
  return div
}

type Sample = { pours: Pour[]; indicator: boolean; recipe?: number }
const blank = (): Sample => ({ pours: [], indicator: false })
const tubes = [blank(), blank(), blank()]
let active = 0,
  dose = 75,
  mode = 0,
  net = false,
  frame = 0
const sample = () => tubes[active]
const result = (s = sample()) => mix(s.pours, s.indicator)
const reduced = matchMedia("(prefers-reduced-motion: reduce)")
const canvas = $<HTMLCanvasElement>("#glass")
const ctx = canvas.getContext("2d")!
ctx.scale(canvas.width / 600, canvas.height / 440)
const check = $<HTMLInputElement>("#btb input")
const status = $("#message")

function particles(m: Mixture) {
  const scheme = $("#scheme"),
    list = $("#species")
  scheme.replaceChildren()
  list.replaceChildren()
  if (!m.total) {
    scheme.textContent = "İyonları görmek için bir çözelti ekle."
    return
  }
  const r = m.reaction
  const species = r?.consumes ?? m.ids.flatMap((id) => bottles[id].ions)
  const group = el("div", "", "flex flex-wrap items-center justify-center gap-2")
  for (const [i, ion] of species.entries()) {
    const ball = el("span", ion, "ion")
    ball.style.setProperty("--tint", ion.endsWith("⁺") ? "#8fc7ff" : "#95e0ba")
    group.append(ball)
    if (!reduced.matches)
      ball.animate([{ transform: "translateY(-4px)" }, { transform: "translateY(4px)" }], {
        duration: 1100 + i * 177,
        iterations: Infinity,
        direction: "alternate",
        easing: "ease-in-out",
      })
  }
  scheme.append(el("p", r ? "Net tepkime · Bir adım" : "Çözünmüş iyonlar · Her çözeltiden birer örnek"), group)
  if (r) {
    const product = el("b", "→ " + r.product + (r.solid ? " ↓" : r.product === "CO₂" ? " ↑ + H₂O" : ""))
    product.style.fontSize = "21px"
    scheme.append(product)
    if (!reduced.matches)
      group.animate([{ transform: "scale(1)" }, { transform: "scale(.86)" }, { transform: "scale(1)" }], {
        duration: 1400,
      })
  }
  list.append(el("h3", r ? "İyon miktarı · Önce ve sonra" : "Çözeltideki iyonlar"))
  for (const [ion, n] of Object.entries(m.ions)) {
    const before = m.before[ion]
    const item = row(ion, (r ? number(before) + " → " : "") + number(n) + " mmol")
    if (n < before) {
      const bar = el("div", "", "amount")
      const fill = el("div")
      fill.style.width = (100 * n) / before + "%"
      bar.append(fill)
      item.append(bar)
      if (!reduced.matches)
        fill.animate([{ width: "100%" }, { width: fill.style.width }], { duration: 850, easing: "ease-out" })
    }
    list.append(item)
  }
  if (r) list.append(row("Oluşan " + r.product, number(m.product) + " mmol"))
}

function guide(m: Mixture) {
  if (m.ids.length !== 1) return
  const selected = sample().recipe
  const first = m.ids[0]
  const r = selected === undefined ? reactions.find((r) => r.a === first || r.b === first) : reactions[selected]
  if (!r) return { id: "KI" as Key, ml: Math.min(capacity - m.total, 75) }
  const i = first === r.a ? 0 : 1
  return { id: i === 0 ? r.b : r.a, ml: Math.min(capacity - m.total, (m.total * r.ratio[1 - i]) / r.ratio[i]) }
}
function notes(m: Mixture) {
  const r = m.reaction
  $("#sample").textContent = "Deney " + "ABC"[active]
  const contents = $("#contents")
  contents.replaceChildren()
  for (const id of m.ids) {
    const item = row(label(id), m.ml(id) + " mL")
    item.style.setProperty("--cap", bottles[id].cap)
    item.firstChild!.appendChild(el("small", bottles[id].name))
    contents.append(item)
  }
  if (!m.total) contents.textContent = "Beher boş."
  $("#title").textContent =
    r?.title ?? (m.ids.length === 2 ? "Net tepkime yok" : m.total ? "İlk çözelti" : "Yeni deney")
  const next = guide(m)
  const suggest = $("#suggest")
  suggest.hidden = true
  let detail =
    r?.detail ??
    (m.ids.length === 2
      ? "Bu koşullarda iyonlar çözeltide kalır. Yeni bir çökelek ya da gaz oluşmaz."
      : "Şişeye dokunarak veya şişeyi behere sürükleyerek başla.")
  if (next) {
    detail =
      m.total === capacity
        ? "Beher dolu. Geri alarak hacmi azaltabilirsin."
        : "İkinci çözeltiyi raftan seç ya da aşağıdaki öneriyi dene."
    if (next.ml > 0) {
      const ml = Math.max(25, Math.floor(next.ml / 25) * 25)
      suggest.textContent = ml + " mL " + label(next.id) + " ekle"
      suggest.hidden = false
      suggest.onclick = () => pour(next.id, ml)
    }
  }
  $("#explain").textContent = detail
  $("#btb").hidden = m.ph === null
  check.checked = m.indicator
  const lines = []
  if (r) {
    lines.push(number(m.product) + " mmol " + r.product + " oluştu.")
    const [a, b] = r.ratio
    const excess = m.ml(r.a) * b - m.ml(r.b) * a
    if (excess) {
      const ion = r.consumes.find((ion) => m.ions[ion] > 0)!
      lines.push(number(m.ions[ion]) + " mmol " + ion + " arttı.")
    }
  }
  if (m.ph !== null)
    lines.push(
      "pH ≈ " + number(m.ph) + (m.indicator ? " · " + (m.ph < 6 ? "Sarı" : m.ph > 7.6 ? "Mavi" : "Yeşil") : ""),
    )
  $("#yield").textContent = lines.join("\n")
  $("#equations").hidden = !r
  if (r) {
    $("#equation").textContent = equation(r, net).replace(" → ", "\n→ ")
    $("#toggle").textContent = net ? "Tam denklemi gör" : "Net iyonik denklem"
  }
  const symbols = $("#symbols")
  symbols.replaceChildren()
  $("#atoms").hidden = !m.total
  for (const symbol of new Set(m.ids.join(" ").match(/[A-Z][a-z]?/g))) {
    const link = document.createElement("a")
    link.href = "/periyodik-tablo#" + symbol
    link.target = "_blank"
    link.rel = "noopener"
    link.textContent = symbol
    symbols.append(link)
  }
}
function render(previous?: Mixture, added?: Key) {
  const samples = tubes.map(result)
  const m = samples[active]
  for (const [key, value] of [
    ["tube", active],
    ["ml", dose],
    ["mode", mode],
  ] as const) {
    for (const button of all("[data-" + key + "]"))
      button.setAttribute("aria-pressed", String(Number(button.dataset[key]) === value))
  }
  const next = guide(m)
  for (const btn of all("[data-bottle]")) {
    const id = btn.dataset.bottle as Key
    btn.dataset.state = !accepts(m.ids, id) ? "unavailable" : next?.id === id && next.ml ? "next" : "available"
    btn.title = accepts(m.ids, id) ? bottles[id].name + " · " + dose + " mL ekle" : "Bu karışım modelde yok"
  }
  canvas.hidden = mode === 1
  $("#tubes").hidden = mode === 1
  $("#particles").hidden = mode === 0
  const volume = $("#volume")
  const notebook = $("#notebook")
  const animate = mode === 0 && !!added && !reduced.matches
  notebook.setAttribute("aria-busy", String(animate))
  volume.textContent = "ABC"[active] + " · " + m.total + " mL"
  for (const btn of all("#controls button")) btn.disabled = !m.total
  const summary =
    mode === 1
      ? "Oranlar şematiktir. Çözücü su gösterilmez."
      : m.total === capacity
        ? "Beher dolu. Başka bir tüpe geçebilir veya son eklemeyi geri alabilirsin."
        : m.reaction
          ? m.reaction.title + " · " + number(m.product) + " mmol " + m.reaction.product + " oluştu."
          : m.ids.length === 2
            ? "Net iyonik tepkime yok."
            : next
              ? label(m.ids[0]) + " hazır. " + label(next.id) + " şişesine dokun veya şişeyi behere sürükle."
              : "Şişeye dokun veya şişeyi behere sürükle."
  const pouring = added ? label(added) + " ekleniyor…" : ""
  status.textContent = animate ? pouring : summary
  notes(m)
  cancelAnimationFrame(frame)
  if (mode === 1) {
    particles(m)
    return
  }
  $("#scheme").replaceChildren()
  const start = performance.now()
  const duration = m.reaction?.solid ? 3 : m.reaction?.product === "CO₂" ? 4 : 0.66
  function draw(now: number) {
    const t = animate ? Math.max(0, (now - start) / 1000) : 5
    const fraction = Math.min(1, t / 0.66)
    const current = fraction === 1 ? m : duringPour(sample().pours, sample().indicator, fraction)
    if (fraction < 1) {
      volume.textContent = "ABC"[active] + " · " + Math.round(current.total) + " mL"
    } else if (notebook.getAttribute("aria-busy") === "true") {
      notebook.setAttribute("aria-busy", "false")
      volume.textContent = "ABC"[active] + " · " + m.total + " mL"
      if (status.textContent === pouring) status.textContent = summary
    }
    samples[active] = current
    drawBench(ctx, current, samples, active, t, previous, fraction < 1 ? added : undefined, reduced.matches)
    if (t < duration) frame = requestAnimationFrame(draw)
  }
  draw(start)
}
function pour(id: Key, ml = dose) {
  const m = result()
  if ($("#workspace").getBoundingClientRect().top < -50) {
    $("#workspace").scrollIntoView({ block: "start", behavior: reduced.matches ? "instant" : "smooth" })
  }
  if (!accepts(m.ids, id)) {
    status.textContent =
      m.ids.length === 2
        ? "En fazla iki farklı çözelti ekleyebilirsin. Yeni deney için başka bir tüpe geç."
        : "Bu ikili henüz modellenmedi. Deneyler menüsünden bir öneri seçebilirsin."
    return
  }
  if (m.total + ml > capacity) {
    status.textContent =
      m.total === capacity
        ? "Beher dolu. Geri al veya boşalt."
        : "Beherde " + (capacity - m.total) + " mL yer var. Daha küçük bir miktar seç."
    return
  }
  sample().pours.push({ id, ml })
  render(m, id)
}
function startExperiment(index: number) {
  const r = reactions[index]
  const ml = r?.ratio[1] === 3 ? 50 : 75
  tubes[active] = { pours: [{ id: r?.a ?? "NaCl", ml }], recipe: index, indicator: r?.product === "H₂O" }
  dose = ml
  mode = 0
  render()
}
for (const btn of all("[data-recipe]"))
  btn.onclick = () => {
    startExperiment(Number(btn.dataset.recipe))
    $<HTMLDialogElement>("#experiments").close()
  }
for (const btn of all("[data-open]")) btn.onclick = () => $<HTMLDialogElement>("#" + btn.dataset.open).showModal()
for (const btn of all("[data-tube]"))
  btn.onclick = () => {
    active = Number(btn.dataset.tube)
    render()
  }
for (const btn of all("[data-ml]"))
  btn.onclick = () => {
    dose = Number(btn.dataset.ml)
    render()
  }
for (const btn of all("[data-mode]"))
  btn.onclick = () => {
    mode = Number(btn.dataset.mode)
    render()
  }
$("#empty").onclick = () => {
  tubes[active] = blank()
  render()
}
$("#undo").onclick = () => {
  sample().pours.pop()
  if (!sample().pours.length) tubes[active] = blank()
  render()
}
$("#toggle").onclick = () => {
  net = !net
  notes(result())
}
check.onchange = () => {
  sample().indicator = check.checked
  render()
}
const scene = $("#scene")
for (const btn of all("[data-bottle]")) {
  const id = btn.dataset.bottle as Key
  const source = btn.querySelector("canvas")!
  bottle(source, id)
  let moved = false
  btn.onclick = (e) => {
    if (!moved || !e.detail) pour(id)
  }
  btn.onpointerdown = (event) => {
    if (!event.isPrimary || event.button !== 0) return
    moved = false
    const pid = event.pointerId
    btn.setPointerCapture(pid)
    const ghost = source.cloneNode() as HTMLCanvasElement
    bottle(ghost, id)
    ghost.style.cssText =
      "position:fixed;height:100px;pointer-events:none;z-index:20;transform:translate(-50%,-70%) rotate(18deg)"
    const over = (e: PointerEvent) => {
      const rect = scene.getBoundingClientRect()
      return e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom
    }
    btn.onpointermove = (e) => {
      if (e.pointerId !== pid) return
      if (!moved && Math.hypot(e.clientX - event.clientX, e.clientY - event.clientY) < 7) return
      if (!moved) document.body.append(ghost)
      moved = true
      ghost.style.left = e.clientX + "px"
      ghost.style.top = e.clientY + "px"
      scene.classList.toggle("over", over(e))
    }
    btn.onpointerup =
      btn.onpointercancel =
      btn.onlostpointercapture =
        (e) => {
          if (e.pointerId !== pid) return
          ghost.remove()
          scene.classList.remove("over")
          btn.onpointerup = btn.onpointercancel = btn.onpointermove = btn.onlostpointercapture = null
          if (moved && e.type === "pointerup" && over(e)) {
            const tube = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-tube]")
            if (tube) {
              active = Number(tube.dataset.tube)
              render()
            }
            pour(id)
          }
        }
  }
}
startExperiment(0)
