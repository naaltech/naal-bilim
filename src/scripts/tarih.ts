import { paintTerrain, type Terrain } from "./tarih-zemin"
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
  scrollWheelZoom: false,
  bounceAtZoomLimits: false,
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
const ctx = canvas.getContext("2d", { alpha: false })!
// Her sınırın SVG verisini çizim işçisine yalnızca bir kez gönder.
const shapes: string[] = []
const paths: Path2D[] = []
function pathId(d: string) {
  return shapes.push(d) - 1
}
function shape(id: number) {
  return (paths[id] ??= new Path2D(shapes[id]))
}
let land = -1
type Row<T> = [string, number, number, number, T]
type State = { name: string; x: number; y: number; area: number; path: number; color: string }
let states: State[] = []
const cache = new Map<number, Promise<State[]>>()
const palette = [
  "#dedaa7",
  "#efbba1",
  "#f4d797",
  "#addec5",
  "#f5c3c4",
  "#abd3e5",
  "#ead5ad",
  "#cfbfed",
  "#c9e2a9",
  "#fbc792",
]
const paints: Record<string, string> = {
  "Rus İmparatorluğu": "#b0ddbe",
  Rusya: "#b0ddbe",
  "Osmanlı Devleti": "#ffda7d",
  İran: "#d7beeb",
  Almanya: "#94ccd5",
  "Avusturya-Macaristan": "#f7b49a",
  "Birleşik Krallık": "#f6acbd",
  Fransa: "#a4c9f2",
  İspanya: "#f4d393",
  İtalya: "#b3db9d",
  Mısır: "#e5c6a4",
  Cezayir: "#eec2a4",
  Libya: "#bdd8a3",
  Fas: "#edb2b8",
  İsveç: "#ffe19f",
  Norveç: "#ebb5b0",
  "Britanya Hindistanı": "#f3b79f",
  Çin: "#ffe09a",
  "Bizans İmparatorluğu": "#cbb1de",
  "Anadolu Selçukluları": "#f7c675",
  "Büyük Selçuklular": "#a1dbbb",
  "Doğu Roma": "#cbb1de",
  Safeviler: "#9fceb8",
  Memlûkler: "#90cdb7",
  "Pers İmparatorluğu": "#f2c386",
  Afganistan: "#b7d6e3",
}
async function data(file: string) {
  const r = await fetch("/tarih-veri/" + file + ".json")
  if (!r.ok) throw Error(file)
  return r.json()
}
function state([name, x, y, area, d]: Row<string | number>, paths?: number[]): State {
  return {
    name,
    x,
    y,
    area,
    path: typeof d === "string" ? pathId(d) : paths![d],
    color:
      paints[name] || palette[Array.from(name).reduce((a, b) => a + b.charCodeAt(0), 0) % palette.length],
  }
}
let recent: Promise<Record<number, State[]>> | undefined
async function recentYears() {
  const pack: { paths: string[]; years: Record<number, Row<number>[]> } = await data("1911-1918")
  const paths = pack.paths.map(pathId)
  const years: Record<number, State[]> = {}
  for (const [year, rows] of Object.entries(pack.years))
    years[Number(year)] = rows.map((row) => state(row, paths))
  return years
}
function load(year: number) {
  if (year >= 1911) {
    recent ??= recentYears().catch((e) => {
      recent = undefined
      throw e
    })
    return recent.then((years) => years[year])
  }
  if (!cache.has(year))
    cache.set(
      year,
      data(String(year))
        .then((rows: Row<string>[]) => rows.map((row) => state(row)))
        .catch((e) => {
          cache.delete(year)
          throw e
        }),
    )
  return cache.get(year)!
}
const base = data("land").then((path) => {
  land = pathId(path)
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
// Görünen alanın çevresini de çiz. Sürüklerken aynı yüzeyi taşı ve kenara
// yaklaşıldığında yeni merkez etrafında tekrar çiz.
type Frame = { center: L.LatLng; scale: number; padX: number; padY: number }
let frame: Frame | undefined
let waitingForView = false
let slow = 0
let redrawTimer = 0
let shiftX = 0,
  shiftY = 0,
  ratio = 1
let zooming = false
let moving = false
let loading = true
let scrubbing = false
function repaint() {
  if (!request)
    request = requestAnimationFrame(() => {
      request = 0
      if (!loading && land >= 0) draw()
    })
}
function positionFrame(next: Frame) {
  const { x: w, y: h } = map.getSize()
  const center = map.getCenter(),
    scale = 2 ** map.getZoom()
  const k = scale / next.scale
  if (k !== 1 && moving) zooming = true
  const dx = (next.center.lng - center.lng) * scale
  const dy = (center.lat - next.center.lat) * scale
  const marginX = Math.abs(dx) + ((1 - k) * w) / 2
  const marginY = Math.abs(dy) + ((1 - k) * h) / 2
  const padX = next.padX * k,
    padY = next.padY * k
  if (marginX > padX * 0.6 || marginY > padY * 0.6 || k > 2.1) repaint()
  // Dünya görünümüne geçerken eski haritayı boş kenarlar kalacak kadar küçültme.
  if (marginX > padX || marginY > padY) {
    waitingForView = true
    return false
  }
  waitingForView = false
  ratio = k
  shiftX = ((1 - k) * w) / 2 + dx
  shiftY = ((1 - k) * h) / 2 + dy
  canvas.style.transform =
    "translate3d(" + (shiftX - padX) + "px," + (shiftY - padY) + "px,0) scale(" + k + ")"
  return true
}
function moveFrame() {
  if (frame && !loading) positionFrame(frame)
}
function settle() {
  moving = false
  if (loading) return
  clearTimeout(redrawTimer)
  if (zooming) {
    // Tekerlek ve iki parmakla yakınlaştırma bitince tam çözünürlüğe dön.
    redrawTimer = window.setTimeout(() => {
      zooming = false
      repaint()
    }, 160)
  } else if (shiftX || shiftY) repaint()
}
// Bir sınıfın en fazla 13 küçük önizlemesini tut (toplam yaklaşık 23 MB).
const previews = new Map<Moment, ImageBitmap>()
let previewTimer = 0
let generation = 0
let worker: Worker | undefined
let sent = 0
let present: ((bitmap: ImageBitmap) => void) | undefined
let queued = false
const relief = new Image()
const detail = new Image()
function fallback() {
  worker?.terminate()
  clearPreviews()
  worker = present = undefined
  queued = false
  relief.onload = detail.onload = repaint
  relief.src = "/tarih-veri/relief-4096.webp"
  repaint()
}
try {
  if (typeof OffscreenCanvas === "undefined" || typeof Worker === "undefined") fallback()
  else {
    worker = new Worker(new URL("./tarih-worker.ts", import.meta.url), { type: "module" })
    worker.onerror = fallback
    worker.onmessage = ({ data }: MessageEvent<ImageBitmap | null>) => {
      if (!data) {
        clearPreviews()
        return repaint()
      }
      const ready = present
      present = undefined
      ready?.(data)
      if (queued) repaint()
      else schedulePreview()
      queued = false
    }
  }
} catch {
  fallback()
}

function terrainFor(rows: State[], center: L.LatLng, zoom: number, preview: boolean): Terrain {
  const { x: w, y: h } = map.getSize()
  const padX = preview ? 0 : Math.round(Math.min(214, w * 0.23))
  const padY = preview ? 0 : Math.round(Math.min(140, h * 0.23))
  const width = w + 2 * padX,
    height = h + 2 * padY
  const dpr = Math.min(
    devicePixelRatio,
    preview || zooming ? 1 : 2,
    Math.sqrt((preview ? 450_000 : 4_800_000) / (width * height)),
  )
  const pw = Math.round(width * dpr),
    ph = Math.round(height * dpr)
  const sx = 2 ** zoom,
    sy = sx * scaleY
  const ox = w / 2 - center.lng * sx,
    oy = h / 2 + center.lat * sx
  return {
    width,
    height,
    pw,
    ph,
    padX,
    padY,
    ox,
    oy,
    sx,
    sy,
    land,
    relief: enabled(3),
    detail: sx > 14 && !preview && !zooming && !moving,
    states: enabled(0) ? rows.map(({ path, color }) => ({ path, color })) : [],
  }
}

function render(terrain: Terrain, complete: (bitmap: ImageBitmap) => void) {
  present = complete
  worker!.postMessage({ terrain, shapes: shapes.slice(sent) })
  sent = shapes.length
}

// Yazılar ve cepheler daima seçili olaya göre ayrıca çizilir.
function clearPreviews() {
  generation++
  clearTimeout(previewTimer)
  for (const image of previews.values()) image.close()
  previews.clear()
}
function schedulePreview() {
  clearTimeout(previewTimer)
  if (!worker || overview || previews.size === periods[grade].length) return
  previewTimer = window.setTimeout(preparePreview, 65)
}
function canPrepare() {
  return worker && !overview && !loading && !moving && !zooming && !scrubbing && !present && !request
}
async function preparePreview() {
  if (!canPrepare()) return
  const list = periods[grade]
  const m = list
    .slice(index)
    .concat(list.slice(0, index))
    .find((m) => !previews.has(m))
  if (!m) return
  const epoch = generation
  const rows = await load(m.map).catch(() => undefined)
  if (!rows || generation !== epoch || previews.has(m) || !canPrepare()) return
  const { center, zoom } = view(m, false)
  render(terrainFor(rows, center, zoom, true), (bitmap) => {
    if (epoch !== generation) bitmap.close()
    else previews.set(m, bitmap)
  })
}

function draw(preview = scrubbing) {
  const m = selected()
  const { x: w, y: h } = map.getSize()
  if (!w || !h || !states.length) return
  const center = map.getCenter(),
    zoom = map.getZoom()
  const terrain = terrainFor(states, center, zoom, preview)
  const { width, height, padX, padY, sx } = terrain
  // Küçük önizlemenin üstündeki yazıları ekran çözünürlüğünde tut.
  const surface = preview && worker ? { ...terrain, pw: width, ph: height } : terrain
  const { pw, ph } = surface
  const id = token
  function display(bitmap?: ImageBitmap) {
    if (id !== token || loading || terrain.relief !== enabled(3) || !!terrain.states.length !== enabled(0))
      return
    const next = { center, scale: sx, padX, padY }
    if (!positionFrame(next)) return
    frame = next
    clearTimeout(slow)
    slow = 0
    el("status").hidden = true
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw
      canvas.height = ph
    }
    canvas.style.width = width + "px"
    canvas.style.height = height + "px"
    canvas.hidden = false
    if (bitmap) {
      ctx.resetTransform()
      ctx.drawImage(bitmap, 0, 0, pw, ph)
    } else {
      shape(land)
      for (const s of terrain.states) shape(s.path)
      if (terrain.relief && terrain.detail && !detail.src) detail.src = "/tarih-veri/relief.webp"
      const raster = terrain.detail && detail.naturalWidth ? detail : relief
      paintTerrain(ctx, terrain, paths, raster.naturalWidth ? raster : undefined)
    }
    drawLabels(m, surface)
  }
  if (preview && !overview && previews.has(m)) {
    const target = view(m, false)
    if (zoom === target.zoom && center.equals(target.center)) return display(previews.get(m))
  }
  if (!worker) return display()
  // İşçi meşgulken ara konumları biriktirme. Boşaldığında son görünümü al.
  if (present) {
    queued = true
    return
  }
  render(terrain, (bitmap) => {
    display(bitmap)
    bitmap.close()
  })
}

function drawLabels(m: Moment, { width, height, pw, ph, padX, padY, ox, oy, sx, sy }: Terrain) {
  const w = width - 2 * padX,
    h = height - 2 * padY
  const xy = (x: number, y: number) => [ox + x * sx, oy - y * sy]
  ctx.setTransform(pw / width, 0, 0, ph / height, (padX * pw) / width, (padY * ph) / height)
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
        if (x < 0 || x > w || y < 0 || y > h) continue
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
        ctx.font = "670 " + font + 'px "Geist Variable",sans-serif'
        ctx.letterSpacing = Math.min(3, size / 114) + "px"
        const width = Math.max(...lines.map((line) => ctx.measureText(line).width))
        if (width > size * 1.65 || !reserve(x, y, width, lines.length * font * 1.18)) continue
        ctx.strokeStyle = "#ffffffa8"
        ctx.lineWidth = 2.3
        ctx.fillStyle = "#212421"
        lines.forEach((line, i) => {
          const yy = y + (i - (lines.length - 1) / 2) * font * 1.16
          ctx.strokeText(line, x, yy)
          ctx.fillText(line, x, yy)
        })
      }
    for (const [name, lon, lat, min] of seas) {
      const [x, y] = xy(lon, lat)
      if (sx < min || x < 0 || x > w || y < 0 || y > h) continue
      ctx.letterSpacing = (min < 7 ? 3 : 1.4) + "px"
      ctx.font = "italic " + (min < 7 ? 19 : 14) + 'px "Source Serif 4 Variable",serif'
      ctx.fillStyle = "#457686"
      if (reserve(x, y, ctx.measureText(name).width, 16)) ctx.fillText(name, x, y)
    }
    ctx.letterSpacing = "0px"
    if (sx > 5)
      for (const [name, lon, lat, min] of cities) {
        if (min > m.map) continue
        const [x, y] = xy(lon, lat)
        if (x < 0 || x > w || y < 0 || y > h) continue
        ctx.font = '500 12px "Geist Variable",sans-serif'
        const width = ctx.measureText(name).width
        if (!reserve(x + width / 2 + 2, y, width + 10, 12)) continue
        ctx.fillStyle = "#272e30"
        ctx.strokeStyle = "#ffffff"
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
    ctx.fillStyle = treaty ? "#096933" : "#bc392b"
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
  const { center, zoom, min } = view(selected(), reset)
  if (min !== map.getMinZoom()) map.setMinZoom(min)
  // Leaflet aynı ölçekte pan yaparken merkezi tam piksele yuvarlar.
  // Önizleme ve işaretçilerin kesirli koordinatlarını aynen koru.
  const options = { animate: false, reset: true }
  map.setView(center, zoom, options)
}
function view(m: Moment, reset: boolean) {
  const { x: w, y: h } = map.getSize()
  const min = Math.log2(Math.min(w / 360, h / (176 * scaleY)))
  if (reset) return { center: L.latLng(latlng(0, 3)), zoom: min, min }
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
  return { center: L.latLng(latlng(lon0, lat0)), zoom: Math.max(min, Math.log2(factor)), min }
}
map.on("movestart", () => {
  moving = true
  clearTimeout(redrawTimer)
})
// Leaflet tekerlek olaylarını 40 ms boyunca toplar. Dokunmatik yüzeyde
// ara konumları kaybetmeden her ekran karesinde bir kez ölçekle.
let wheelFrame = 0
let wheelDelta = 0
let wheelPoint: L.Point
function zoomAtPointer() {
  wheelFrame = 0
  const old = map.getZoom()
  const zoom = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), old + wheelDelta))
  wheelDelta = 0
  if (zoom === old) return
  // CRS.Simple için imlecin altındaki koordinatı kesirli piksellerle koru.
  const offset = wheelPoint.subtract(map.getSize().divideBy(2))
  const k = 2 ** -old - 2 ** -zoom
  const center = map.getCenter()
  map.setView([center.lat - offset.y * k, center.lng + offset.x * k], zoom, { animate: false })
}
el("map").addEventListener(
  "wheel",
  (e) => {
    e.preventDefault()
    if (loading || !e.deltaY) return
    const delta =
      e.ctrlKey && e.deltaMode === 0 ? -e.deltaY / (100 * Math.LN2) : L.DomEvent.getWheelDelta(e) / 85
    wheelDelta += Math.max(-0.75, Math.min(0.75, delta))
    wheelPoint = map.mouseEventToContainerPoint(e)
    if (!wheelFrame) wheelFrame = requestAnimationFrame(zoomAtPointer)
  },
  { passive: false },
)
map.on("move", moveFrame)
map.on("moveend", settle)
map.on("movestart", () => tip?.remove())
const hit = (pt: L.Point) =>
  targets.find((t) => Math.hypot(t.x * ratio + shiftX - pt.x, t.y * ratio + shiftY - pt.y) < 17 * ratio)
const frontName = el("front-name")
function clearFrontName() {
  frontName.hidden = true
  el("map").style.cursor = ""
}
map.on("movestart mouseout click", clearFrontName)
map.on("mousemove", (e) => {
  if (moving || waitingForView || !frame) return
  const t = hit(e.containerPoint)
  if (!t) {
    if (!frontName.hidden) clearFrontName()
    return
  }
  if (!frontName.hidden && frontName.dataset.id === String(t.id)) return
  frontName.dataset.id = String(t.id)
  tip?.remove()
  el("map").style.cursor = "pointer"
  frontName.textContent = t.count > 1 ? t.count + " konuma yakınlaş" : selected().places[t.id][0]
  frontName.hidden = false
  const half = frontName.offsetWidth / 2 + 6
  const x = Math.max(half, Math.min(t.x * ratio + shiftX, map.getSize().x - half))
  const ty = t.y * ratio + shiftY
  const y = ty > frontName.offsetHeight + 26 ? ty - 21 : ty + 21 + frontName.offsetHeight
  frontName.style.left = x + "px"
  frontName.style.top = y + "px"
})
map.on("click", (e) => {
  if (waitingForView || !frame) return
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
  const s = states.findLast((s) => ctx.isPointInPath(shape(s.path), lng, -lat / scaleY, "evenodd"))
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
map.on("zoomend", () => {
  const hide = !enabled(2) || 2 ** map.getZoom() <= 5
  if (el("town").hidden !== hide) el("town").hidden = hide
})
layers.forEach(
  (l) =>
    (l.onchange = () => {
      if (l === layers[0] || l === layers[3]) clearPreviews()
      clearFrontName()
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
  clearFrontName()
  cancelAnimationFrame(wheelFrame)
  wheelFrame = wheelDelta = 0
  const id = ++token
  const spacing = el("rail").clientWidth / Number(range.max)
  index = next
  const m = selected()
  tip?.remove()
  loading = true
  frame = undefined
  clearTimeout(redrawTimer)
  zooming = false
  states = []
  targets = []
  el("event").textContent = m.name
  el("summary").textContent = m.summary
  el("difference").hidden = m.map === m.year
  el("difference").textContent = "Olay " + dates(m.year) + " · Harita " + dates(m.map)
  el("year").textContent = dates(m.year)
  el("year").classList.toggle("bc", m.year < 0)
  el("archive").hidden = m.year !== 1914
  if (!slow) {
    el("status").hidden = true
    slow = window.setTimeout(() => {
      canvas.hidden = true
      el("status").textContent = "Harita yükleniyor…"
      el("status").hidden = false
    }, 180)
  }
  range.value = String(index)
  range.setAttribute("aria-valuetext", dates(m.year) + " " + m.name)
  el("rail").style.setProperty("--pos", (100 * index) / Number(range.max) + "%")
  el("ticks")
    .querySelectorAll("button")
    .forEach((btn, i) => {
      btn.classList.toggle("current", i === index)
      btn.classList.toggle("past", i <= index)
      const distance = Math.abs(index - i) * spacing
      btn.classList.toggle("near", distance > 0 && distance < (grade === 9 ? 53 : 36))
    })
  ;(el("back") as HTMLButtonElement).disabled = !index
  ;(el("next") as HTMLButtonElement).disabled = index === Number(range.max)
  legend()
  try {
    const [rows] = await Promise.all([load(m.map), base])
    if (id !== token) return
    states = rows
    if (center) fit(overview)
    loading = false
    if (!worker) repaint()
    else if (!scrubbing && !overview && previews.has(m)) {
      draw(true)
      repaint()
    } else draw()
    for (const step of [1, -1]) {
      const nearby = periods[grade][index + step]
      if (nearby) load(nearby.map).catch(() => {})
    }
  } catch {
    if (id !== token) return
    loading = false
    canvas.hidden = true
    stop()
    clearTimeout(slow)
    slow = 0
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
    button.onclick = () => scrubTo(i)
    ticks.append(button)
  })
}
function choose(g: number, i: number) {
  stop()
  if (grade !== g) clearPreviews()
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
on("back", () => scrubTo(index - 1))
on("next", () => scrubTo(index + 1))
let scrubTimer = 0
function finishScrub() {
  if (!scrubbing) return
  clearTimeout(scrubTimer)
  scrubbing = false
  repaint()
}
function scrubTo(next: number) {
  stop()
  scrubbing = true
  clearTimeout(scrubTimer)
  scrubTimer = window.setTimeout(finishScrub, 140)
  show(next)
}
range.oninput = () => scrubTo(range.valueAsNumber)
// Klavyede her ok tuşu change üretir. Tam çizimi tuş tekrarı bitince yap.
range.onpointerup = finishScrub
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
      repaint()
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
  const size = map.getSize()
  if (size.x === el("map").clientWidth && size.y === el("map").clientHeight) return
  clearPreviews()
  map.invalidateSize({ pan: false })
  marks()
  show(index)
}).observe(el("stage"))
document.fonts.addEventListener("loadingdone", repaint)
document.fonts.ready.then(repaint)
choose(11, 9)
