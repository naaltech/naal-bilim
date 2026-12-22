import { sheathed, setSheath } from "./data"
import { ease, blend } from "./shapes"

let atlas, panel, scrub, play, output, chart, marker, uniform, animations
let strength = 1,
  position = 0,
  start = null
const labels = ["Uyarı ver", "", "İletimi izle", "Uyarı ver", "İletimi izle"]
const duration = (mode) => [sheathed ? 4700 : 7700, 0, 3500, 5600, 6300][mode]

export function setup(api) {
  atlas = api
  panel = document.createElement("section")
  panel.id = "neural"
  panel.setAttribute("aria-label", "İletim deneyi")
  document.querySelector("footer").before(panel)
  new ResizeObserver(() => {
    document.body.style.setProperty("--neural-height", panel.offsetHeight + "px")
  }).observe(panel)
  uniform = api.meshes[0].material.uniforms
  animations = api.meshes.filter((m) => m.animate)
}

export function changed(mode, focus) {
  painted = -1
  if (mode || focus) setSheath(true)
  uniform.detail.value = mode === 1 ? 1 : 0
  position = 0
  start = null
  panel.hidden = !!focus || mode === 1
  panel.innerHTML = ""
  if (!panel.hidden) {
    panel.innerHTML = `
    ${
      mode === 0
        ? `<div class="stimulus" role="group" aria-label="Akson tipi">
      <button aria-pressed="${sheathed}" value="1">Miyelinli</button>
      <button aria-pressed="${!sheathed}" value="0">Miyelinsiz</button>
    </div>`
        : ""
    }
    ${
      mode === 3
        ? `<div class="stimulus" role="group" aria-label="Uyarı şiddeti">
      ${["Eşik altı", "Eşikte", "Güçlü"].map((s, i) => `<button aria-pressed="${strength === i}" value="${i}">${s}</button>`).join("")}
    </div>`
        : ""
    }
    <div class="flow">
      <button class="trigger">${labels[mode]}</button>
      <input type="range" aria-label="İletim aşaması" min="0" max="1000" value="0">
    ${
      mode === 3
        ? `<svg viewBox="0 0 178 45" role="img" aria-label="Zar potansiyelinin zamana göre değişimi">
        <path d="M2 32 H176" stroke="currentColor" stroke-dasharray="2 3" opacity=".46"/>
        <path class="curve" stroke="currentColor" fill="none"/>
        <circle r="3.6" fill="currentColor"/>
      </svg>`
        : ""
    }
    </div>
    <output></output>`
    scrub = panel.querySelector("input")
    play = panel.querySelector(".trigger")
    output = panel.querySelector("output")
    chart = panel.querySelector(".curve")
    marker = panel.querySelector("circle")
    for (const button of panel.querySelectorAll(".stimulus button"))
      button.onclick = () => {
        if (mode === 0) {
          setSheath(button.value === "1")
          atlas.refresh()
        } else strength = +button.value
        for (const b of panel.querySelectorAll(".stimulus button"))
          b.setAttribute("aria-pressed", String(b === button))
        if (chart) graph()
        position = 0
        run()
      }
    scrub.oninput = () => {
      start = null
      position = +scrub.value / 1000
      atlas.invalidate(true)
    }
    play.onclick = () => {
      if (start !== null) start = null
      else run()
      atlas.invalidate(true)
    }
    function run() {
      painted = -1
      if (position === 1) position = 0
      start = performance.now() - duration(mode) * position
      atlas.invalidate(true)
    }
    if (chart) graph()
  }
  update(mode)
}
export function reset(mode) {
  strength = 1
  setSheath(true)
  changed(mode, 0)
}

function voltage(t) {
  const cycles = strength === 2 ? 3 : 1
  const f = t === 1 ? 1 : (cycles * t) % 1
  const stim = ease(f, 0.035, 0.18)
  if (!strength)
    return {
      value: -70 + 10 * stim * (1 - ease(f, 0.2, 0.6)),
      activity: 0,
      flux: [0, 0],
      phase: stim ? "Eşik aşılmadı. İmpuls oluşmaz." : "Polarizasyon",
    }
  const up = ease(f, 0.18, 0.4),
    down = ease(f, 0.4, 0.72),
    settle = ease(f, 0.73, 0.97)
  const value = -70 + 15 * stim + 95 * up - 119 * down + 9 * settle
  const activity = ease(f, 0.13, 0.23) - 2 * ease(f, 0.37, 0.45) + ease(f, 0.69, 0.82)
  const phase =
    f < 0.18
      ? "Polarizasyon"
      : f < 0.4
        ? "Depolarizasyon · Na⁺ içeri girer"
        : f < 0.72
          ? "Repolarizasyon · K⁺ dışarı çıkar"
          : f < 0.91
            ? "Hiperpolarizasyon"
            : "Dinlenme"
  return { value, phase, activity, flux: [ease(f, 0.17, 0.41), ease(f, 0.41, 0.75)] }
}
function graph() {
  const points = Array.from({ length: 241 }, (_, i) => {
    const t = i / 240
    return [3 + 172 * t, 37 - (voltage(t).value + 70) * 0.29].join(",")
  })
  chart.setAttribute("d", "M" + points.join("L"))
}

function update(mode) {
  const t = position
  const state = { release: 0, flux: [0, 0], activity: 0 }
  let caption = "",
    signal = -400,
    response = 0
  if (mode === 0) {
    // Kılıf seçimi yalnızca akson boyunca geçen süreyi değiştirir.
    const elapsed = t * duration(0)
    const exit = duration(0) - 1200
    if (t > 0) {
      signal =
        elapsed < 1800
          ? blend(-117, -22, elapsed / 1800)
          : elapsed < exit
            ? blend(-22, 65, (elapsed - 1800) / (exit - 1800))
            : blend(65, 125, (elapsed - exit) / 1200)
    }
    if (!t) caption = "Dendritlerden akson uçlarına giden sinyali izle."
    else if (t === 1)
      caption = sheathed
        ? "İmpuls uca ulaştı. Aynı aksonda miyelinsiz iletimi dene."
        : "İmpuls uca ulaştı. Miyelinsiz aksonda iletim daha uzun sürdü."
    else if (signal < -43) caption = "Dendritlerden gelen etkiler gövdede toplanır."
    else if (signal < -19) caption = "Eşik aşılınca aksonun başlangıcında impuls oluşur."
    else if (signal < 65)
      caption = sheathed
        ? "İmpuls, Ranvier boğumlarında yeniden oluşur."
        : "İmpuls, akson boyunca komşu zar bölgelerinde yeniden oluşur."
    else caption = "İmpuls aksonun uç dallarına yayılır."
  }
  if (mode === 2) {
    signal = blend(-100, 100, t)
    caption =
      t < 0.38
        ? "Miyelin aksonu sarar ve elektriksel yalıtım sağlar."
        : t < 0.62
          ? "Boğumda sodyum kanalları açılır. Aksiyon potansiyeli yeniden oluşur."
          : "Yerel akım, miyelinli bölüm boyunca bir sonraki boğuma yayılır."
    state.activity = 1 - ease(Math.abs(t - 0.5), 0.02, 0.1)
  }
  if (mode === 3) {
    const { value, phase, activity, flux } = voltage(t)
    state.activity = activity
    state.flux = flux
    const mv = Math.round(value)
    caption = `${mv > 0 ? "+" : mv < 0 ? "−" : ""}${Math.abs(mv)} mV · ${phase}`
    if (t === 1 && strength) caption += strength === 2 ? " · Üç impuls, aynı genlik" : " · Bir impuls"
    if (!panel.hidden) {
      marker.setAttribute("cx", 3 + t * 172)
      marker.setAttribute("cy", 37 - (value + 70) * 0.29)
    }
  }
  if (mode === 4) {
    state.release = t
    state.activity = ease(t, 0.03, 0.12) * (1 - ease(t, 0.28, 0.36))
    response = ease(t, 0.69, 0.82) * (1 - ease(t, 0.88, 1))
    caption =
      t === 0
        ? "Akson ucundan alıcı hücreye kimyasal iletimi izle."
        : t < 0.14
          ? "İmpuls akson ucuna ulaşır."
          : t < 0.31
            ? "Kalsiyum kanalları açılır ve Ca²⁺ hücreye girer."
            : t < 0.45
              ? "Kesecik zarla kaynaşır. Haberciler ekzositozla salınır."
              : t < 0.73
                ? "Nörotransmitterler sinaps boşluğunda yayılır."
                : t < 0.9
                  ? "Haberciler reseptörlere bağlanır. İyon geçirgenliği değişir."
                  : "Haberciler uzaklaştırılır ve sinyal sona erer."
  }
  uniform.signal.value = signal
  uniform.activity.value = state.activity
  uniform.response.value = response
  for (const m of animations) m.animate(m, state)
  if (panel.hidden) return
  scrub.value = String(Math.round(1000 * t))
  scrub.setAttribute("aria-valuetext", caption)
  if (output.textContent !== caption) output.textContent = caption
  const action = start !== null ? "Duraklat" : t === 1 ? "Tekrar izle" : t ? "Sürdür" : labels[mode]
  if (play.textContent !== action) play.textContent = action
}
let painted = -1
export function tick(time, mode) {
  if (start !== null) {
    position = Math.min(1, Math.max(0, (time - start) / duration(mode)))
    if (position === 1) start = null
  }
  if (painted !== position || (start === null && play?.textContent === "Duraklat")) {
    update(mode)
    painted = position
  }
  return start !== null
}
