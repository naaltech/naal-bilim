// Hareket ayarı görünümünün oynatıcısı ve elin bardağa uzanışını gösteren küçük çizim.
import { active, motion, pose, reach, stages } from "./circuit.js"

let ui,
  api,
  progress = 0,
  playing = false,
  last = 0,
  intact = true
export const steps = [
  ["Plan", 0, 2],
  ["Geri bildirim", 2, 3],
  ["Karşılaştırma", 3, 3.5],
  ["Düzeltme", 3.5, 5.5],
  ["Hareket", 5.5, 7],
  ["Öğrenme", 7, 8],
]
const notes = {
  start: "Bardağa uzanırken elin neden tam yerinde yavaşlar? Hareketi başlat ve sarı işareti izle.",
  healthy: [
    "Sol motor korteks sağ ele hareket emri gönderir. Planın bir kopyası ponsta karşıya geçip sağ beyinciğe ulaşır.",
    "Kas ve eklemler elin o andaki yerini bildirir. Bu bilgi omurilikten aynı taraftaki beyinciğe çıkar.",
    "Beyincik planla elin gerçek yerini karşılaştırır. Purkinje hücreleri dişli ve ara çekirdekleri baskılayarak çıkışı ayarlar.",
    "Dişli ve ara çekirdeklerden çıkan bilgi orta beyinde karşıya geçer, talamus üzerinden sol motor kortekse döner.",
    "Düzeltilen emir omurilik soğanında sağa geçer ve ele iner. El bardağın yanında yavaşlar, yeni konumu yine beyinciğe bildirilir.",
    "Alt zeytin çekirdeğinden gelen lifler öğrenmeye katkı sağlar. Hareket tekrarlandıkça daha isabetli olur.",
  ],
  affected: [
    "Bu örnekte sağ beyincik etkilenmiştir. Motor korteks ve kaslar çalışır. Beyincikten kaynaklanan bu sorun tek başına felç oluşturmaz.",
    "Elin yeriyle ilgili bilgi yine yola çıkar.",
    "Etkilenen beyincik plan ile gerçek konum arasındaki farkı yeterince iyi değerlendiremez.",
    "Bu örnekte düzeltme iletisi gönderilmiyor. Gerçekte düzeltme eksik, gecikmiş ya da ölçüsüz olabilir.",
    "Sağ el hedefi aşar, geri gelirken yeniden kaçırır. Bardağa yaklaştıkça titreme artar.",
    "Beyincik etkilendiğinde yeni hareketleri öğrenmek ve hataları azaltmak da zorlaşır.",
  ],
}
export const stageOf = (t) => (t <= 0 ? -1 : steps.findIndex(([, a, b]) => t >= a && (t < b || b === stages)))
export const caption = (t, healthy) => (t <= 0 ? notes.start : (healthy ? notes.healthy : notes.affected)[stageOf(t)])

// Elin çizimdeki yeri. Emir omuriliğe ulaşınca harekete başlar, öğrenme aşamasından önce durur.
export function hand(t, healthy) {
  const k = Math.min(1, Math.max(0, (t - motion[0]) / (motion[1] - motion[0])))
  // Bardağa yaklaştıkça büyüyen titreme.
  const shake = healthy ? 0 : 6 * k ** 3 * Math.sin(k * 47)
  return [26 + 158 * reach(t, healthy), 33 - 8.25 * Math.sin(Math.PI * k * 0.96) + shake]
}
function track(t, healthy) {
  const end = Math.min(motion[1], Math.max(motion[0], t))
  return Array.from({ length: 121 }, (_, i) => hand(motion[0] + ((end - motion[0]) * i) / 120, healthy))
}
function update() {
  const stage = stageOf(progress)
  const note = ui.querySelector("p")
  const text = caption(progress, intact)
  if (note.textContent !== text) note.textContent = text
  ui.querySelectorAll("[data-step]").forEach((b, i) => b.setAttribute("aria-pressed", String(stage === i)))
  ui.querySelector("input").value = progress
  ui.querySelector("#run").textContent = playing
    ? "Duraklat"
    : progress === 0
      ? "Hareketi başlat"
      : progress === stages
        ? "Tekrar izle"
        : "Sürdür"
  const points = track(progress, intact)
  ui.querySelector("#trace").setAttribute("points", points.map((p) => p.map((v) => v.toFixed(1)).join()).join(" "))
  const [x, y] = points.at(-1)
  ui.querySelector("#hand").setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`)
  ui.querySelector("#affect").setAttribute("aria-pressed", String(!intact))
}
function apply() {
  pose(api.meshes, progress, intact)
  const { mode, focus } = api.state()
  const detail = api.meshes.find((m) => m.userData.view === 5)
  if (detail) {
    const [a = -1, b = a] = mode === 5 && !focus ? active(progress, intact) : []
    detail.material.uniforms.stimulated.value.set(a, b)
  }
}
export function setup(ctx) {
  api = ctx
  document.body.classList.add("cerebellar")
  ui = document.createElement("section")
  ui.id = "circuit"
  ui.hidden = true
  ui.innerHTML = `<div><button id="run"></button><input type="range" min="0" max="${stages}" step="0.01" value="0" aria-label="Hareket aşaması"></div>
  <div class="steps">${steps.map(([name], i) => `<button data-step="${i}">${name}</button>`).join("")}</div>
  <div class="reach"><svg viewBox="0 0 224 56" role="img" aria-label="Elin bardağa uzanışı">
    <path d="M8 49H216" stroke="#b9a994" stroke-width="2"/>
    <path d="M190 25h17l-2.4 23h-12.2z" fill="#cfe8f3" stroke="#397a97" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M191.3 33h14.4l-1.7 14h-11z" fill="#7cc0de"/>
    <polyline id="trace" fill="none" stroke="#22947e" stroke-width="1.7" stroke-dasharray="1 3" stroke-linecap="round"/>
    <g id="hand"><path d="M-26 -5C-19 -6 -14 -7 -9 -6C-5 -8 1 -8 5 -5.5C7 -4.5 6.4 -2.6 4.4 -2.8L-1 -3.2C3 -2.4 6.5 -1.6 6.8 .2C7 1.8 5 2.2 3.4 1.8C5.4 3 4.8 5 2.8 4.8C-2 5.4 -6 5.8 -10 4.2C-15 5 -20 5 -26 5Z" fill="#f0b591" stroke="#8d4a2f" stroke-width="1.2" stroke-linejoin="round"/><path d="M-26 -6.4h6v12.8h-6z" fill="#3f8f62" stroke="#275c3f" stroke-width="1.2"/></g>
  </svg><button id="affect" aria-pressed="false">Beyincik etkilenirse</button></div>
  <p aria-live="polite"></p>`
  document.querySelector("footer").before(ui)
  new ResizeObserver(() => document.body.style.setProperty("--circuit-h", ui.offsetHeight + "px")).observe(ui)
  function seek(t, play = false) {
    progress = t
    playing = play
    last = performance.now()
    update()
    ctx.invalidate(true)
  }
  ui.querySelector("input").oninput = (e) => seek(+e.target.value)
  ui.querySelector("#run").onclick = () => {
    // Azaltılmış harekette düğme aşamadan aşamaya geçer.
    if (ctx.reduce.matches) {
      const next = steps.find(([, , end]) => end > progress + 0.01)
      seek(progress === stages ? 0 : next[2] === stages ? stages : next[2] - 0.05)
    } else seek(progress === stages ? 0 : progress, !playing)
  }
  ui.querySelectorAll("[data-step]").forEach((b, i) => (b.onclick = () => seek((steps[i][1] + steps[i][2]) / 2)))
  ui.querySelector("#affect").onclick = () => {
    intact = !intact
    // Fark hareketin sonunda görünür. Başta ya da oynarken konumu değiştirme.
    seek(progress, playing)
  }
}
export function changed(mode, focus) {
  playing = false
  progress = 0
  ui.hidden = mode !== 5 || !!focus
  update()
  apply()
}
export function tick(time, mode, focus) {
  if (mode !== 5 || focus) return false
  if (playing) {
    progress = Math.min(stages, progress + Math.max(0, time - last) / 1500)
    last = time
    if (progress === stages) playing = false
    update()
  }
  apply()
  return playing
}
