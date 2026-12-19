import { figure, ink, red, tau } from "./figure"
import { experiments } from "./experiments"
const lab = document.querySelector<HTMLElement>("#lab")!
const canvas = lab.querySelector("canvas")!
const { c, fit, line, label, oval } = figure(canvas)
const button = (id: string) => lab.querySelector<HTMLButtonElement>("#" + id)!
const run = button("run"),
  sound = button("sound"),
  expand = button("expand")
const menu = document.querySelector<HTMLSelectElement>("#experiment")!
const tabs = document.querySelectorAll<HTMLButtonElement>("[data-experiment]")
const fields = lab.querySelector<HTMLElement>("#fields")!
const reading = lab.querySelector("#reading")!
const fmt = (v: number, n = 1) => v.toFixed(n).replace(".", ",")
let index = 0,
  values: number[] = [],
  time = 0,
  angle = 0,
  running = false
let population = [0.5]
let audio: AudioContext | undefined, tone: OscillatorNode | undefined
function silence() {
  tone?.stop()
  tone = undefined
  sound.textContent = "Sesi aç"
}
function play(on: boolean) {
  running = on
  run.textContent = on ? "Duraklat" : time ? "Sürdür" : "Başlat"
  if (!on) silence()
}
sound.onclick = () => {
  if (tone) return silence()
  try {
    audio ??= new AudioContext()
    void audio.resume()
    const gain = audio.createGain()
    gain.gain.value = 0.045
    tone = audio.createOscillator()
    tone.connect(gain).connect(audio.destination)
    tone.start()
    sound.textContent = "Sesi kapat"
    play(true)
    draw()
  } catch {
    silence()
    sound.textContent = "Ses kullanılamıyor"
  }
}
function slit(lambda: number, d: number) {
  const color = "hsl(" + Math.max(0, 270 - (lambda - 400) * 1.05) + " 78% 45%)"
  const distance = (2 * lambda) / d
  const gap = d * 0.21
  const spacing = lambda / 16
  c.save()
  c.beginPath()
  c.rect(32, 28, 526, 300)
  c.clip()
  for (let x = 184 - spacing + ((time * 55) % spacing); x > 10; x -= spacing) line(x, 28, x, 328, color, 2)
  c.beginPath()
  c.rect(184, 28, 374, 300)
  c.clip()
  c.globalAlpha = 0.56
  for (const y of [180 - gap / 2, 180 + gap / 2]) {
    for (let r = (time * 55) % spacing; r < 465; r += spacing) oval(184, y, r, "", color, r, 0, 2)
  }
  c.restore()
  for (const [y, Y] of [
    [28, 174 - gap / 2],
    [186 - gap / 2, 174 + gap / 2],
    [186 + gap / 2, 328],
  ])
    line(184, y, 184, Y, ink, 6)
  c.fillStyle = "#111"
  c.fillRect(558, 28, 64, 300)
  for (let y = 28; y < 328; y++) {
    const power = Math.cos((Math.PI * (y - 180)) / (distance * 8)) ** 2
    c.globalAlpha = power
    c.fillStyle = color
    c.fillRect(559, y, 62, 1.5)
    c.globalAlpha = 1
    line(641, y, 641 + power * 85, y, ink, 1)
  }
  label("Yarıklar", 184, 354)
  label("Perde", 590, 354)
  return "Saçak aralığı ≈ " + fmt(distance, 2) + " mm · Perde 2 m"
}
function refraction(a: number, b: number) {
  const n = [1, 1.33, 1.5][b],
    i = (a * tau) / 360,
    r = Math.asin(Math.sin(i) / n)
  c.fillStyle = ["#fafafa", "#def7fb", "#e3f9ec"][b]
  c.fillRect(0, 180, 760, 180)
  line(0, 180, 760, 180)
  c.setLineDash([6, 6])
  line(380, 6, 380, 354)
  c.setLineDash([])
  for (let j = 0; j < 360; j += 5) {
    const t = (j * tau) / 360,
      R = j % 15 ? 132 : 124
    line(380 + R * Math.cos(t), 180 + R * Math.sin(t), 380 + 137 * Math.cos(t), 180 + 137 * Math.sin(t), "#94877c")
  }
  const x = 380 - 155 * Math.sin(i),
    y = 180 - 155 * Math.cos(i)
  line(x, y, 380, 180, red, 4)
  oval(x, y, 9, "white", red, 9, 0, 3)
  line(380, 180, 380 + 176 * Math.sin(r), 180 + 176 * Math.cos(r), red, 4)
  label("Hava", 665, 55)
  label("n ≈ " + fmt(n, 2), 665, 317)
  return "Kırılma açısı " + fmt((r * 360) / tau) + "°"
}
function orbit(radius: number, speed: number) {
  // Bağlı iki cisim yörüngesi. Başlangıç noktası apsislerden biri.
  const e = 1 - (speed / 100) ** 2,
    a = radius / (1 + e),
    b = a * Math.sqrt(1 - e * e)
  let phase = time * (100 / a) ** 1.5
  const mean = phase
  for (let k = 0; k < 6; k++) phase -= (phase + e * Math.sin(phase) - mean) / (1 + e * Math.cos(phase))
  c.save()
  c.translate(380, 180)
  c.rotate(angle)
  for (let j = 0; j < 48; j++) {
    const t = (j * tau) / 48
    line(22 * Math.cos(t), 22 * Math.sin(t), 27 * Math.cos(t), 27 * Math.sin(t), "#b78516")
  }
  oval(0, 0, 18, "#fadb22")
  c.setLineDash([5, 5])
  oval(a * e, 0, a, "", ink, b)
  c.setLineDash([])
  const x = a * (Math.cos(phase) + e),
    y = b * Math.sin(phase)
  line(0, 0, x, y, "#968e83")
  oval(x, y, 11, "#47d7ea")
  c.restore()
  return "Yıldıza uzaklık " + fmt(Math.hypot(x, y)) + " birim"
}
function pendulum(length: number, world: number) {
  const g = [1.62, 9.81, 24.79][world],
    omega = Math.sqrt((g * 100) / length),
    L = length * 1.41
  const theta = 0.17 * Math.cos(omega * time)
  line(280, 27, 480, 27, ink, 3)
  for (let x = 280; x < 480; x += 9) line(x, 26, x + 12, 12)
  c.setLineDash([4, 6])
  line(380, 28, 380, 340)
  c.setLineDash([])
  const x = 380 + L * Math.sin(theta),
    y = 28 + L * Math.cos(theta)
  line(380, 28, x, y, ink, 2)
  oval(380, 28, 4, ink)
  oval(x, y, 17, "#45d77a")
  label("g ≈ " + fmt(g, 2) + " m/s²", 585, 184)
  return "Periyot ≈ " + fmt(tau / omega, 2) + " s"
}
function colors(r: number, g: number, b: number) {
  c.fillStyle = "#131519"
  c.fillRect(0, 0, 760, 360)
  c.globalCompositeOperation = "lighter"
  oval(313, 144, 112, "rgb(" + r + ",0,0)", "")
  oval(447, 144, 112, "rgb(0," + g + ",0)", "")
  oval(380, 243, 112, "rgb(0,0," + b + ")", "")
  c.globalCompositeOperation = "source-over"
  return (
    "Karışım #" +
    values
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  )
}
function doppler(f: number, v: number) {
  const speed = 343
  const x = ((time * v * 1.5 + 60) % 880) - 60
  const dx = 380 - x,
    dy = 65
  // Gözlemciye ulaşan sesin yayıldığı andaki kaynak uzaklığı.
  const delay =
    (dx * v + Math.sqrt(dx * dx * speed * speed + dy * dy * (speed * speed - v * v))) / (speed * speed - v * v)
  const heard = f / (1 - (v * (dx + delay * v)) / (delay * speed * speed))
  tone?.frequency.setTargetAtTime(heard, audio!.currentTime, 0.016)
  const step = (60 * 440) / f
  for (let r = (time * speed * 1.5) % step; r < 1000; r += step) {
    oval(x - (r * v) / speed, 145, r, "", "#77bfc9")
  }
  line(0, 145, 760, 145, "#aaa")
  oval(x, 145, 12, red)
  oval(380, 210, 9, ink)
  label("Gözlemci", 380, 248)
  return "Duyulan frekans " + Math.round(heard) + " Hz"
}
function selection(ground: number, strength: number) {
  while (population.length <= Math.floor(time) + 1 && population.length <= 100) {
    const p = population[population.length - 1],
      s = ((1 - ground) * strength) / 100
    population.push((p * (1 + s)) / (1 + p * s))
  }
  const p = population[population.length - 1]
  c.fillStyle = ["#f0ede1", "#a99d8c", "#53493e"][ground]
  c.fillRect(0, 0, 410, 360)
  for (let j = 0; j < 100; j++) {
    const x = 22 + (j % 10) * 40,
      y = 20 + Math.floor(j / 10) * 35
    const fill = (j * 37) % 100 < Math.round(p * 100) ? "#f5f2e3" : "#372e24"
    for (const sign of [-1, 1]) oval(x + sign * 6, y, 9, fill, "#867662", 5, sign * 0.72)
    line(x, y - 7, x, y + 7, ink, 2)
  }
  label("Açık renkli güveler", 585, 54)
  line(460, 80, 460, 282)
  line(460, 282, 721, 282)
  const length = Math.max(10, population.length - 1)
  population.forEach((q, j) => {
    if (j)
      line(
        460 + (260 * (j - 1)) / length,
        280 - 198 * population[j - 1],
        460 + (260 * j) / length,
        280 - 198 * q,
        red,
        3,
      )
  })
  label("Nesil", 585, 320)
  if (population.length >= 101) {
    play(false)
    run.textContent = "Yeniden başlat"
  }
  return population.length - 1 + ". nesil · %" + Math.round(p * 100) + " açık renkli"
}
function draw() {
  c.clearRect(0, 0, 760, 360)
  const result = [slit, refraction, orbit, pendulum, colors, doppler, selection][index](
    values[0],
    values[1],
    values[2],
  )
  if (reading.textContent !== result) reading.textContent = result
}
function choose(i: number) {
  const experiment = experiments[i]
  if ("href" in experiment) {
    // Geri dönülünce menü, ekrandaki deneyi göstersin.
    menu.selectedIndex = index
    location.href = experiment.href
    return
  }
  silence()
  index = i
  time = angle = 0
  population = [0.5]
  menu.selectedIndex = i
  tabs.forEach((t, j) => t.setAttribute("aria-pressed", String(j === i)))
  lab.querySelector("h2")!.textContent = experiment.name
  lab.querySelector("#hint")!.textContent = experiment.hint
  canvas.setAttribute("aria-label", experiment.name + ". " + experiment.hint)
  canvas.style.touchAction = [1, 2].includes(i) ? "none" : "auto"
  canvas.style.cursor = [1, 2].includes(i) ? "crosshair" : "default"
  run.hidden = [1, 4].includes(i)
  sound.hidden = i !== 5
  fields.replaceChildren()
  values = experiment.fields.map(([name, min, max, initial, unit], j) => {
    const wrapper = document.createElement("label")
    const title = document.createElement("span")
    title.className = "flex justify-between"
    title.textContent = name
    const input = document.createElement(typeof unit === "string" ? "input" : "select")
    if (input instanceof HTMLInputElement) {
      input.type = "range"
      input.min = String(min)
      input.max = String(max)
      input.className = "block h-9 w-full"
      input.style.accentColor = i === 4 ? ["#d43c36", "#169653", "#286fcd"][j] : "#15964c"
      const value = document.createElement("span")
      title.append(value)
      input.value = String(initial)
      input.oninput = () => {
        values[j] = +input.value
        value.textContent = input.value + " " + unit
        if (i === 2) time = 0
        draw()
      }
      value.textContent = initial + " " + unit
    } else if (typeof unit !== "string") {
      unit.forEach((item, k) => input.add(new Option(item, String(k))))
      input.value = String(initial)
      input.className = "block h-9 w-full rounded-md border bg-white px-2"
      input.onchange = () => {
        values[j] = +input.value
        draw()
      }
    }
    wrapper.append(title, input)
    fields.append(wrapper)
    return initial
  })
  play(!run.hidden && i !== 6 && !matchMedia("(prefers-reduced-motion: reduce)").matches)
  draw()
}
tabs.forEach((tab, i) => (tab.onclick = () => choose(i)))
menu.onchange = () => choose(menu.selectedIndex)
run.onclick = () => {
  if (index === 6 && population.length > 100) choose(index)
  play(!running)
}
button("reset").onclick = () => choose(index)
function place(event: PointerEvent) {
  const rect = canvas.getBoundingClientRect(),
    scale = Math.min(rect.width / 760, rect.height / 360)
  const x = (event.clientX - rect.left - rect.width / 2) / scale,
    y = (event.clientY - rect.top - rect.height / 2) / scale
  const input = fields.querySelector("input")!
  if (index === 2) angle = Math.atan2(y, x)
  input.value = String(
    Math.round(index === 2 ? Math.hypot(x, y) : (Math.atan2(Math.abs(x), Math.max(0.01, -y)) * 360) / tau),
  )
  input.dispatchEvent(new Event("input"))
}
canvas.onpointerdown = (e) => {
  if ([1, 2].includes(index)) {
    canvas.setPointerCapture(e.pointerId)
    place(e)
  }
}
canvas.onpointermove = (e) => {
  if (canvas.hasPointerCapture(e.pointerId)) place(e)
}
function full(on: boolean) {
  lab.classList.toggle("full", on)
  document.body.style.overflow = on ? "hidden" : ""
  expand.textContent = on ? "Tam ekrandan çık" : "Tam ekran"
}
expand.onclick = async () => {
  if (document.fullscreenElement) await document.exitFullscreen()
  else if (lab.classList.contains("full")) full(false)
  else {
    full(true)
    try {
      await lab.requestFullscreen()
    } catch {
      /* Tarayıcı desteklemiyorsa pencereyi kapla. */
    }
  }
}
document.addEventListener("fullscreenchange", () => full(!!document.fullscreenElement))
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !document.fullscreenElement) full(false)
})
document.addEventListener("visibilitychange", () => {
  if (document.hidden) silence()
})
new ResizeObserver(() => {
  fit(760, 360)
  draw()
}).observe(canvas)
// Geri dönüldüğünde tarayıcı, menüdeki seçimi bu betikten önce veya sonra geri yükleyebilir.
choose(menu.selectedIndex)
addEventListener("pageshow", () => {
  if (menu.selectedIndex !== index) choose(menu.selectedIndex)
})
let last = performance.now()
function frame(now: number) {
  if (running) {
    time += Math.max(0, Math.min(0.05, (now - last) / 1000))
    draw()
  }
  last = now
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
