import { pose } from "./reflexes"
let ui,
  api,
  progress = 0,
  playing = false,
  last = 0
const phases = [
  [
    "Diz kapağının altındaki bağa vurulduğunda ne olur?",
    "Bağa vurulunca kuadriseps gerilir. Kas iğciği bu değişimi algılar.",
    "Duyu nöronu impulsu dorsal kökten omuriliğe taşır.",
    "Duyu nöronu, kuadrisepsin motor nöronunu doğrudan uyarır. Ara nöron karşı kasın motor nöronunu baskılar.",
    "İmpuls, motor nöronun aksonuyla ventral kökten kuadrisepse ulaşır.",
    "Kuadriseps kasılır, hamstring kasları gevşer. Alt bacak öne doğru hareket eder.",
  ],
  [
    "Parmak sıcak yüzeye değdiğinde el nasıl geri çekilir?",
    "Derideki ağrı reseptörleri zararlı sıcaklığa yanıt verir.",
    "Duyu nöronu impulsu dorsal kökten omuriliğe taşır.",
    "Boz maddedeki ara nöron, duyu nöronundan aldığı bilgiyi motor nörona aktarır.",
    "Motor nöronun taşıdığı impuls ventral kökten çıkar ve kolun bükücü kaslarına ulaşır.",
    "Dirsek bükülür, el uzaklaşır. Omurilikteki bu yanıt, ağrının bilinçli olarak algılanmasını beklemez.",
  ],
]
const labels = ["Uyarı", "Duyu", "Omurilik", "Motor", "Tepki"]
function update(mode) {
  const stage = progress === 0 ? 0 : Math.min(5, Math.floor(progress) + 1)
  const note = ui.querySelector("p")
  const text = phases[mode - 3][stage]
  if (note.textContent !== text) note.textContent = text
  ui.querySelectorAll("[data-step]").forEach((b, i) => b.setAttribute("aria-pressed", stage === i + 1))
  ui.querySelector("input").value = progress
  const play = ui.querySelector("#trigger")
  play.textContent = playing
    ? "Duraklat"
    : progress === 0
      ? mode === 3
        ? "Bağa vur"
        : "Isıyı uygula"
      : progress === 5
        ? api.reduce.matches
          ? "Başa dön"
          : "Tekrar izle"
        : "Sürdür"
}
export function setup(ctx) {
  api = ctx
  document.body.classList.add("spinal")
  ui = document.createElement("section")
  ui.id = "reflex"
  ui.innerHTML =
    '<div><button id="trigger"></button><input type="range" min="0" max="5" step="0.01" value="0" aria-label="Refleks aşaması"></div><div>' +
    labels.map((name, i) => '<button data-step="' + i + '">' + name + "</button>").join("") +
    '</div><p aria-live="polite"></p>'
  document.querySelector("footer").before(ui)
  new ResizeObserver(() => document.body.style.setProperty("--reflex-h", ui.offsetHeight + "px")).observe(ui)
  function seek(t, play = false) {
    progress = t
    playing = play
    last = performance.now()
    update(ctx.state().mode)
    ctx.invalidate(true)
  }
  ui.querySelector("input").oninput = (e) => seek(+e.target.value)
  ui.querySelector("#trigger").onclick = () => {
    if (ctx.reduce.matches) seek(progress === 5 ? 0 : 5)
    else seek(progress === 5 ? 0 : progress, !playing)
  }
  ui.querySelectorAll("[data-step]").forEach((b, i) => (b.onclick = () => seek(i === 4 ? 5 : i + 0.57)))
}
export function changed(mode, focus) {
  playing = false
  progress = 0
  ui.hidden = mode < 3 || !!focus
  if (!ui.hidden) update(mode)
  for (const i of [3, 4]) pose(api.meshes, i, 0)
}
export function tick(time, mode, focus) {
  if (mode < 3 || focus) return false
  if (playing) {
    progress = Math.min(5, progress + Math.max(0, time - last) / 1350)
    last = time
    if (progress === 5) playing = false
    update(mode)
  }
  pose(api.meshes, mode, progress)
  return playing
}
