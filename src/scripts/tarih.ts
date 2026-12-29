import L from "leaflet"
import { periods, dates, type Moment } from "@/lib/tarih"

const el = (id: string) => document.getElementById(id)!
const on = (id: string, action: () => void) => (el(id).onclick = action)
const range = el("time") as HTMLInputElement
const modal = el("modal") as HTMLDialogElement
const layers = Array.from(document.querySelectorAll<HTMLInputElement>("#options input"))
const enabled = (i: number) => layers[i].checked
const small = () => innerWidth <= 720
let grade = 11,
  index = 9,
  speed = 1,
  playing = false,
  timer = 0
const selected = () => periods[grade][index]
const armistice = (m: Moment) => [1699, 1774, 1918].includes(m.year)
const scaleY = 1.28
const latlng = (x: number, y: number): L.LatLngTuple => [y * scaleY, x]
const map = L.map("map", {
  crs: L.CRS.Simple,
  zoomControl: false,
  attributionControl: false,
  zoomSnap: 0,
  zoomDelta: 0.5,
  minZoom: -1,
  maxZoom: 7,
  zoomAnimation: false,
  maxBounds: [latlng(-193, -98), latlng(193, 98)],
  maxBoundsViscosity: 1,
})
const canvas = document.createElement("canvas")
el("map").append(canvas)
const ctx = canvas.getContext("2d")!
const relief = new Image()
relief.src = "/tarih-veri/relief.webp"
let land: Path2D
type Row = [string, number, number, number, string]
type State = { name: string; x: number; y: number; area: number; path: Path2D; color: string }
let states: State[] = []
const cache = new Map<number, Promise<State[]>>()
const palette = [
  "#d1c59d",
  "#d4a98f",
  "#d7bc8a",
  "#adc5af",
  "#d4b6ac",
  "#abbfca",
  "#dec89d",
  "#c1b7cf",
  "#bfd0aa",
  "#dfb691",
]
const paints: Record<string, string> = {
  "Rus İmparatorluğu": "#b3cba9",
  Rusya: "#b3cba9",
  "Osmanlı Devleti": "#edbd7d",
  İran: "#ccb3cd",
  Almanya: "#95b3ba",
  "Avusturya-Macaristan": "#dfad97",
  "Birleşik Krallık": "#e3aca6",
  Fransa: "#a5bcd9",
  İspanya: "#ebd099",
  İtalya: "#b3cb98",
  Mısır: "#c9bb99",
  Cezayir: "#d6b69b",
  Libya: "#bfd0ab",
  Fas: "#d3aeae",
  İsveç: "#e6cc96",
  Norveç: "#d2afab",
  "Britanya Hindistanı": "#dcae9b",
  Çin: "#e5cc94",
  "Bizans İmparatorluğu": "#c4a9c7",
  "Anadolu Selçukluları": "#e3b478",
  "Büyük Selçuklular": "#a0c4ab",
  "Doğu Roma": "#c4a9c7",
  Safeviler: "#aec6b0",
  Memlûkler: "#a2c2ae",
  "Pers İmparatorluğu": "#dcb682",
  Afganistan: "#baced3",
}
async function data(file: string) {
  const r = await fetch("/tarih-veri/" + file + ".json")
  if (!r.ok) throw Error(file)
  return r.json()
}
function load(year: number) {
  if (!cache.has(year))
    cache.set(
      year,
      data(String(year))
        .then((rows: Row[]) =>
          rows.map(([name, x, y, area, d]) => ({
            name,
            x,
            y,
            area,
            path: new Path2D(d),
            color:
              paints[name] ||
              palette[Array.from(name).reduce((a, b) => a + b.charCodeAt(0), 0) % palette.length],
          })),
        )
        .catch((e) => {
          cache.delete(year)
          throw e
        }),
    )
  return cache.get(year)!
}
const base = data("land").then((path) => {
  land = new Path2D(path)
})
const cities: [string, number, number, number][] = [
  ["İstanbul", 28.97, 41.01, 1453],
  ["Londra", -0.12, 51.5, 1000],
  ["Paris", 2.35, 48.85, 600],
  ["Berlin", 13.4, 52.5, 1400],
  ["Moskova", 37.62, 55.75, 1200],
  ["Roma", 12.49, 41.9, -500],
  ["Viyana", 16.37, 48.2, 1200],
  ["Kahire", 31.24, 30.05, 1000],
  ["Bağdat", 44.37, 33.3, 800],
  ["Tahran", 51.39, 35.68, 1800],
  ["Madrid", -3.7, 40.42, 1400],
  ["Lizbon", -9.14, 38.7, 1300],
  ["Atina", 23.73, 37.98, -500],
  ["Şam", 36.3, 33.5, -500],
  ["Mekke", 39.82, 21.42, 600],
  ["Kabil", 69.2, 34.56, 1100],
  ["Delhi", 77.21, 28.61, 1200],
  ["Pekin", 116.4, 39.9, 1400],
  ["Tokyo", 139.69, 35.69, 1878],
  ["Kopenhag", 12.57, 55.68, 1300],
  ["Stockholm", 18.07, 59.32, 1300],
  ["Washington", -77.04, 38.91, 1800],
  ["Rio de Janeiro", -43.17, -22.9, 1600],
  ["Sidney", 151.2, -33.87, 1800],
  ["Konya", 32.49, 37.87, 1100],
  ["Bursa", 29.06, 40.18, 1300],
  ["Kudüs", 35.21, 31.77, -500],
  ["İskenderiye", 29.91, 31.2, -200],
  ["Semerkant", 66.97, 39.65, 600],
  ["Tunus", 10.18, 36.81, 800],
  ["Tiflis", 44.79, 41.69, 600],
  ["Varşova", 21.01, 52.23, 1400],
  ["Kiev", 30.52, 50.45, 1000],
  ["Bakü", 49.87, 40.41, 1200],
  ["Belgrad", 20.45, 44.81, 1100],
]
const seas: [string, number, number, number][] = [
  ["Atlas Okyanusu", -24, 29, 4],
  ["Hint Okyanusu", 76, -14, 4],
  ["Büyük Okyanus", -142, 2, 4],
  ["Akdeniz", 18, 34.9, 8],
  ["Karadeniz", 34.5, 43.3, 12],
  ["Arap Denizi", 64, 15, 8],
  ["Kuzey Denizi", 3.1, 56.5, 12],
  ["Norveç Denizi", -3, 68, 7],
  ["Bengal Körfezi", 88, 13, 10],
  ["Atlas Okyanusu", -19, -20, 4],
  ["Büyük Okyanus", 158, 23, 5],
]
const special: Record<string, [number, number]> = {
  "Rus İmparatorluğu": [53, 57],
  Rusya: [53, 57],
  "Osmanlı Devleti": [34.8, 38.7],
  "Birleşik Krallık": [-3.4, 54.7],
  Fransa: [1.8, 46.1],
  Almanya: [10.2, 51.4],
  İtalya: [12, 43.9],
  Norveç: [8.5, 61.8],
  İsveç: [16.4, 62.6],
  "Avusturya-Macaristan": [15.5, 47.4],
}
let targets: { x: number; y: number; id: number; count: number }[] = []
let tip: L.Tooltip | undefined
let request = 0,
  overview = false
function repaint() {
  if (!request)
    request = requestAnimationFrame(() => {
      request = 0
      draw()
    })
}
function draw() {
  if (!land || !map.getCenter()) return
  const m = selected(),
    w = el("map").clientWidth,
    h = el("map").clientHeight,
    dpr = Math.min(devicePixelRatio, 2)
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = w + "px"
    canvas.style.height = h + "px"
  }
  const center = map.getCenter(),
    sx = 2 ** map.getZoom(),
    sy = sx * scaleY
  const ox = w / 2 - center.lng * sx,
    oy = h / 2 + center.lat * sx
  const xy = (x: number, y: number) => [ox + x * sx, oy - y * sy]
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.fillStyle = enabled(3) ? "#bcd6dc" : "#d3eff6"
  ctx.fillRect(0, 0, w, h)
  ctx.save()
  ctx.translate(ox, oy)
  ctx.scale(sx, sy)
  ctx.fillStyle = "#d3eff6"
  ctx.fillRect(-180, -90, 360, 180)
  ctx.lineJoin = "round"
  ctx.lineWidth = 1 / sx
  ctx.fillStyle = "#e9e2cf"
  ctx.strokeStyle = "#799796"
  ctx.fill(land, "evenodd")
  ctx.stroke(land)
  if (enabled(0)) {
    ctx.lineWidth = 0.8 / sx
    ctx.strokeStyle = "#716352"
    for (const s of states) {
      ctx.fillStyle = s.color
      ctx.fill(s.path, "evenodd")
      ctx.stroke(s.path)
    }
  }
  if (enabled(3) && relief.naturalWidth) {
    ctx.globalCompositeOperation = "multiply"
    ctx.globalAlpha = 0.55
    ctx.drawImage(relief, -180, -90, 360, 180)
    ctx.globalCompositeOperation = "source-over"
    ctx.globalAlpha = 1
  }
  ctx.beginPath()
  const step = sx > 24 ? 5 : sx > 9 ? 10 : 20
  for (let x = -180; x <= 180; x += step) {
    ctx.moveTo(x, -90)
    ctx.lineTo(x, 90)
  }
  for (let y = -80; y <= 80; y += step) {
    ctx.moveTo(-180, y)
    ctx.lineTo(180, y)
  }
  ctx.lineWidth = 0.65 / sx
  ctx.strokeStyle = "#33565032"
  ctx.stroke()
  ctx.restore()
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.lineJoin = "round"
  const used: number[][] = []
  const rect = el("stage").getBoundingClientRect()
  for (const id of ["story", "compass", "key", "layers", "zoom"]) {
    const b = el(id).getBoundingClientRect()
    if (b.width)
      used.push([b.left - rect.left + b.width / 2, b.top - rect.top + b.height / 2, b.width, b.height])
  }
  function reserve(x: number, y: number, width: number, height: number) {
    if (
      x - width / 2 < 1 ||
      x + width / 2 > w - 1 ||
      y - height / 2 < 1 ||
      y + height / 2 > h - 1 ||
      used.some(
        ([a, b, c, d]) => Math.abs(a - x) < (width + c) / 2 + 3 && Math.abs(b - y) < (height + d) / 2 + 3,
      )
    )
      return false
    used.push([x, y, width, height])
    return true
  }
  targets = []
  if (enabled(1))
    m.places.forEach(([, lon, lat, zone], id) => {
      const [x, y] = xy(lon, lat)
      const treaty = armistice(m) && id === 0
      const r = small() ? 12 : 14
      const overlap = targets.find((t) => Math.hypot(t.x - x, t.y - y) < 2 * r + 2)
      if (!treaty) {
        ctx.save()
        ctx.beginPath()
        if (zone) zone.forEach(([a, b]) => ctx.lineTo(ox + a * sx, oy - b * sy))
        else ctx.ellipse(x, y, Math.min(50, sx * 1.9), Math.min(38, sy * 1.1), -0.46, 0, Math.PI * 2)
        ctx.closePath()
        ctx.strokeStyle = "#ba372a"
        ctx.lineWidth = 1.25
        ctx.fillStyle = "#eb5a4559"
        ctx.fill()
        ctx.stroke()
        ctx.clip()
        ctx.beginPath()
        const span = Math.max(65, sx * 8)
        for (let a = -span * 2; a < span * 2; a += 6) {
          ctx.moveTo(x + a, y + span)
          ctx.lineTo(x + a + 2 * span, y - span)
        }
        ctx.strokeStyle = "#c83128d9"
        ctx.lineWidth = 2
        ctx.stroke()
        ctx.restore()
      }
      if (overlap) {
        overlap.count++
        return
      }
      targets.push({ x, y, id, count: 1 })
      used.push([x, y, r * 2 + 2, r * 2 + 2])
    })
  if (enabled(2)) {
    if (enabled(0))
      for (const s of states) {
        const fixed = special[s.name]
        const [lon, lat] = fixed && m.map >= 1911 ? fixed : [s.x, s.y]
        const [x, y] = xy(lon, lat)
        const size = Math.sqrt(s.area) * sx
        if (size < 50 && !(s.name === "Anadolu Selçukluları" && size > 32)) continue
        const font = Math.min(18, Math.max(10.5, 9.4 + size * 0.019))
        const short: Record<string, string> = {
          "Anadolu Selçukluları": "Selçuklular",
          "Kutsal Roma Cermen İmparatorluğu": "Kutsal Roma",
          "Bizans İmparatorluğu": "Bizans",
          "Sırp, Hırvat ve Sloven Krallığı": "SHS Krallığı",
        }
        const text = ((size < 140 && short[s.name]) || s.name).toLocaleUpperCase("tr")
        let lines = [text]
        if (text.length > 12 && /[ -]/.test(text)) {
          const split = Array.from(text.matchAll(/[ -]/g))
            .map((r) => r.index!)
            .sort((a, b) => Math.abs(text.length / 2 - a) - Math.abs(text.length / 2 - b))[0]
          lines = [text.slice(0, split + (text[split] === "-" ? 1 : 0)), text.slice(split + 1)]
        }
        ctx.font = "600 " + font + 'px "Source Serif 4 Variable",serif'
        ctx.letterSpacing = Math.min(4, size / 88) + "px"
        const width = Math.max(...lines.map((line) => ctx.measureText(line).width))
        if (width > size * 1.65 || !reserve(x, y, width, lines.length * font * 1.18)) continue
        ctx.strokeStyle = "#fff9ed98"
        ctx.lineWidth = 2.3
        ctx.fillStyle = "#342e27"
        lines.forEach((line, i) => {
          const yy = y + (i - (lines.length - 1) / 2) * font * 1.16
          ctx.strokeText(line, x, yy)
          ctx.fillText(line, x, yy)
        })
      }
    for (const [name, lon, lat, min] of seas) {
      const [x, y] = xy(lon, lat)
      if (sx < min) continue
      ctx.letterSpacing = (min < 7 ? 3 : 1.4) + "px"
      ctx.font = "italic " + (min < 7 ? 19 : 14) + "px Georgia,serif"
      ctx.fillStyle = "#36667a"
      if (reserve(x, y, ctx.measureText(name).width, 16)) ctx.fillText(name, x, y)
    }
    ctx.letterSpacing = "0px"
    if (sx > 5)
      for (const [name, lon, lat, min] of cities) {
        if (min > m.map) continue
        const [x, y] = xy(lon, lat)
        ctx.font = '500 12px "Geist Variable",sans-serif'
        const width = ctx.measureText(name).width
        if (!reserve(x + width / 2 + 2, y, width + 10, 12)) continue
        ctx.fillStyle = "#272e30"
        ctx.strokeStyle = "#fffdf2"
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(x, y, 3.1, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
        ctx.lineWidth = 3
        ctx.strokeText(name, x + width / 2 + 7, y)
        ctx.fillText(name, x + width / 2 + 7, y)
      }
  }
  for (const { x, y, id, count } of targets) {
    const treaty = armistice(m) && id === 0
    ctx.save()
    ctx.translate(x, y)
    if (small()) ctx.scale(0.86, 0.86)
    ctx.beginPath()
    ctx.arc(0, 0, 14, 0, Math.PI * 2)
    ctx.shadowColor = "#522c2370"
    ctx.shadowBlur = 5
    ctx.shadowOffsetY = 2
    ctx.fillStyle = treaty ? "#086758" : "#bc392b"
    ctx.fill()
    ctx.shadowColor = "transparent"
    ctx.strokeStyle = "white"
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.fillStyle = "white"
    if (count > 1) {
      ctx.font = "bold 16px sans-serif"
      ctx.fillText(String(count), 0, 1)
    } else if (treaty) {
      ctx.font = "bold 16px serif"
      ctx.fillText("⚑", 0, 1)
    } else
      for (const sign of [1, -1]) {
        ctx.scale(sign, 1)
        ctx.fill(new Path2D("M-8 -8L-5 -7L5 3L7 1L8 2L6 4L8 6L6 8L4 6L2 8L1 7L3 5L-7 -5Z"))
      }
    ctx.restore()
  }
}
function focusPoint(id: number) {
  overview = false
  const [name, x, y] = selected().places[id]
  map.setView(latlng(x, y), Math.max(map.getZoom(), 4.95), { animate: false })
  tip?.remove()
  tip = L.tooltip({ direction: "bottom", offset: [0, 18] })
    .setLatLng(latlng(x, y))
    .setContent(name)
    .addTo(map)
}
function fit(reset = false) {
  overview = reset
  const { x: w, y: h } = map.getSize(),
    m = selected()
  const full = Math.min(w / 360, h / (176 * scaleY))
  map.setMinZoom(Math.log2(full))
  if (reset) {
    map.setView(latlng(0, 3), Math.log2(full))
    return
  }
  const [_, lon, lat] = m.places[0]
  const wide = !small()
  const factor = wide ? Math.min(w / 112, h / 50 / scaleY) : Math.min(w / 62, h / 47 / scaleY)
  const xs = m.places.map((p) => p[1]),
    ys = m.places.map((p) => p[2])
  const multi = m.places.length > 1
  const cx = multi ? (Math.min(...xs) + Math.max(...xs)) / 2 : lon
  const cy = multi ? (Math.min(...ys) + Math.max(...ys)) / 2 : lat
  const lon0 = m.year === 1914 ? (wide ? (w < 1150 ? 17 : 21) : 26) : cx - (wide ? 8 : multi ? 0 : 3)
  const lat0 = m.year === 1914 ? 41 : cy - 1 + (wide ? 0 : 4)
  map.setView(latlng(lon0, lat0), Math.log2(factor), { animate: false })
}
map.on("move zoom resize", repaint)
map.on("movestart", () => tip?.remove())
const hit = (pt: L.Point) => targets.find((t) => Math.hypot(t.x - pt.x, t.y - pt.y) < 17)
map.on("mousemove", (e) => {
  const t = hit(e.containerPoint)
  el("map").style.cursor = t ? "pointer" : ""
  el("map").title = t ? (t.count > 1 ? t.count + " konuma yakınlaş" : selected().places[t.id][0]) : ""
})
map.on("click", (e) => {
  const t = hit(e.containerPoint)
  if (t) {
    stop()
    if (t.count > 1) {
      overview = false
      map.setView(e.latlng, Math.max(map.getZoom() + 1, 4.95), { animate: false })
    } else focusPoint(t.id)
    return
  }
  tip?.remove()
  if (!enabled(0)) return
  const { lat, lng } = e.latlng
  ctx.save()
  ctx.resetTransform()
  const s = states.findLast((s) => ctx.isPointInPath(s.path, lng, -lat / scaleY, "evenodd"))
  ctx.restore()
  if (s) tip = L.tooltip({ direction: "top" }).setLatLng(e.latlng).setContent(s.name).addTo(map)
})
on("closer", () => map.zoomIn(0.5))
on("further", () => map.zoomOut(0.5))
on("world", () => {
  if (!small() && !el("story").classList.contains("folded")) el("collapse").click()
  fit(true)
})
function restoreCard() {
  if (el("story").classList.contains("folded")) el("collapse").click()
  overview = false
}
on("home", () => {
  restoreCard()
  fit()
})
function options(show: boolean) {
  el("layers").setAttribute("aria-expanded", String(show))
  el("options").hidden = !show
}
on("layers", () => options(!!el("options").hidden))
document.addEventListener("pointerdown", (e) => {
  if (!(e.target as Element).closest("aside")) options(false)
})
function legend() {
  el("border").hidden = !enabled(0)
  el("vintage").textContent = enabled(0) ? "Harita · " + dates(selected().map) : "Kaynaklar"
  el("battle").hidden = !enabled(1) || [1699, 1774].includes(selected().year)
  el("town").hidden = !enabled(2) || 2 ** map.getZoom() <= 5
  el("peace").hidden = !enabled(1) || !armistice(selected())
}
map.on("zoomend", legend)
layers.forEach(
  (l) =>
    (l.onchange = () => {
      tip?.remove()
      legend()
      repaint()
    }),
)
on("collapse", () => {
  const folded = el("story").classList.toggle("folded")
  repaint()
  el("collapse").setAttribute("aria-expanded", String(!folded))
  el("collapse").setAttribute("aria-label", folded ? "Kartı genişlet" : "Kartı küçült")
})
let token = 0
async function show(next: number, center = true) {
  const id = ++token
  index = next
  const m = selected()
  tip?.remove()
  states = []
  targets = []
  el("event").textContent = m.name
  el("summary").textContent = m.summary
  el("difference").hidden = m.map === m.year
  el("difference").textContent = "Olay " + dates(m.year) + " · Harita " + dates(m.map)
  el("year").textContent = dates(m.year)
  el("year").classList.toggle("bc", m.year < 0)
  el("archive").hidden = m.year !== 1914
  el("status").hidden = true
  range.value = String(index)
  range.setAttribute("aria-valuetext", dates(m.year) + " " + m.name)
  el("rail").style.setProperty("--pos", (100 * index) / Number(range.max) + "%")
  el("ticks")
    .querySelectorAll("button")
    .forEach((btn, i) => {
      btn.classList.toggle("current", i === index)
      btn.classList.toggle("past", i <= index)
      const distance = (Math.abs(index - i) * el("rail").clientWidth) / Number(range.max)
      btn.classList.toggle("near", distance > 0 && distance < (grade === 9 ? 53 : 36))
    })
  ;(el("back") as HTMLButtonElement).disabled = !index
  ;(el("next") as HTMLButtonElement).disabled = index === Number(range.max)
  legend()
  if (center) fit(overview)
  repaint()
  try {
    const [rows] = await Promise.all([load(m.map), base])
    if (id !== token) return
    states = rows
    repaint()
    for (const step of [1, -1]) {
      const nearby = periods[grade][index + step]
      if (nearby) load(nearby.map).catch(() => {})
    }
  } catch {
    if (id !== token) return
    stop()
    el("status").textContent = "Harita yüklenemedi. Sayfayı yenileyin."
    el("status").hidden = false
  }
}
function marks() {
  const ticks = el("ticks")
  ticks.replaceChildren()
  const gap = el("rail").clientWidth / Number(range.max)
  const step = Math.ceil((grade === 9 ? 57 : 40) / gap)
  periods[grade].forEach((m, i) => {
    const button = document.createElement("button")
    button.style.left = (i * 100) / Number(range.max) + "%"
    button.textContent = dates(m.year)
    button.title = m.name
    if (i !== Number(range.max) && (i % step || Number(range.max) - i < step)) button.classList.add("minor")
    button.onclick = () => {
      stop()
      show(i)
    }
    ticks.append(button)
  })
}
function choose(g: number, i: number) {
  stop()
  grade = g
  range.max = String(periods[g].length - 1)
  document
    .querySelectorAll<HTMLElement>("[data-grade]")
    .forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.grade) === grade)))
  marks()
  show(i)
}
document
  .querySelectorAll<HTMLElement>("[data-grade]")
  .forEach((b) => (b.onclick = () => choose(Number(b.dataset.grade), 0)))
function stop() {
  playing = false
  clearTimeout(timer)
  el("play").classList.remove("playing")
  el("play").setAttribute("aria-label", "Oynat")
}
function schedule() {
  clearTimeout(timer)
  timer = window.setTimeout(async () => {
    if (!playing) return
    await show(index + 1)
    if (index === Number(range.max)) stop()
    else if (playing) schedule()
  }, 3600 / speed)
}
on("play", () => {
  if (playing) return stop()
  if (index === Number(range.max)) show(0)
  playing = true
  el("play").classList.add("playing")
  el("play").setAttribute("aria-label", "Duraklat")
  schedule()
})
on("speed", () => {
  speed = speed === 2 ? 0.5 : speed * 2
  el("speed").textContent = String(speed).replace(".", ",") + "×"
  if (playing) schedule()
})
on("back", () => {
  stop()
  show(index - 1)
})
on("next", () => {
  stop()
  show(index + 1)
})
range.oninput = () => {
  stop()
  show(range.valueAsNumber)
}
function open(section: string) {
  stop()
  options(false)
  modal.querySelectorAll("section").forEach((s) => (s.hidden = s.id !== section))
  modal.showModal()
  modal.scrollTop = 0
}
modal.onclick = (e) => {
  if (e.target === modal) modal.close()
}
on("read", () => {
  const m = selected()
  el("more").querySelector("small")!.textContent =
    dates(m.year) + " · " + grade + ". sınıf · Harita " + dates(m.map)
  el("more").querySelector("h2")!.textContent = m.name
  el("more").querySelector("p")!.textContent = m.summary + " " + m.detail
  const list = el("more").querySelector("div")!
  list.replaceChildren()
  m.places.forEach(([name], i) => {
    const b = document.createElement("button")
    b.textContent = name + " ↗"
    b.onclick = () => {
      modal.close()
      layers[1].checked = true
      legend()
      focusPoint(i)
    }
    list.append(b)
  })
  open("more")
})
on("sources", () => open("information"))
on("vintage", () => open("information"))
const fold = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
const search = el("finder").querySelector("input")!
function results() {
  const list = el("finder").querySelector("div")!
  list.replaceChildren()
  for (const [g, events] of Object.entries(periods))
    events.forEach((m, i) => {
      if (
        !fold([dates(m.year), m.name, ...m.places.map((p) => p[0])].join(" ")).includes(
          fold(search.value.trim()),
        )
      )
        return
      const b = document.createElement("button"),
        label = document.createElement("b")
      b.textContent = m.name
      label.textContent = g + ". sınıf · " + dates(m.year)
      b.append(label)
      b.onclick = () => {
        modal.close()
        restoreCard()
        choose(Number(g), i)
      }
      list.append(b)
    })
  if (!list.children.length) list.textContent = "Eşleşen olay bulunamadı."
  list.scrollTop = 0
}
search.oninput = results
on("search", () => {
  search.value = ""
  results()
  open("finder")
  search.focus()
})
document.onkeydown = (e) => {
  if (modal.open) return
  if (e.key === "/") {
    e.preventDefault()
    el("search").click()
  }
  if (e.key === "Escape") options(false)
}
new ResizeObserver(() => {
  map.invalidateSize()
  marks()
  show(index)
}).observe(el("stage"))
relief.onload = repaint
document.fonts.ready.then(repaint)
choose(11, 9)
