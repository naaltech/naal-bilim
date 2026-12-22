import { s, layout, spiralTargets } from "./display"
import { canal } from "./outer"
import { hearing } from "./inner"
import { spiral } from "./channels"
import { curve } from "./geometry"

const $ = (id) => document.getElementById(id)
const { sin, cos, PI } = Math
const earPath = curve([
  [-114, 1, 24],
  [-95, -3, 16],
  [-85, -7, 8],
  ...Array.from({ length: 16 }, (_, i) => canal(i / 15)),
])
const chain = curve([
  [-5, -4, 5],
  [-4, 10, 8],
  [0, 17, 9],
  [8, 17, 8],
  [12, 6, 7],
  [16, 3, 7],
  [26, 3, 7],
  [33, -7, 7],
])
const nerve = curve(hearing)
let api,
  panel,
  uniforms,
  playing = false,
  last = 0,
  phase = 0,
  progress = 14,
  frequency = 1000,
  angle = 0,
  force = 0,
  drift = 0
function button(id, title, pressed) {
  return (
    '<button id="' +
    id +
    '" ' +
    (pressed == null ? "" : 'aria-pressed="' + pressed + '"') +
    ">" +
    title +
    "</button>"
  )
}
function range(label, id, min, max, value) {
  return (
    "<label>" +
    label +
    '<input type="range" id="' +
    id +
    '" min="' +
    min +
    '" max="' +
    max +
    '" value="' +
    value +
    '"><output id="reading" for="' +
    id +
    '"></output></label>'
  )
}
function info(text) {
  if ($("ear-note") && $("ear-note").textContent !== text) $("ear-note").textContent = text
}
function bind(id, fn) {
  const el = $(id)
  if (el) el.onclick = fn
}
function controls(mode) {
  const play = button("ear-play", mode === 2 ? "İletimi başlat" : "Titreştir", false)
  const row = [
    "",
    play,
    play + range("İletim", "route", 0, 100, progress),
    button("axis", "Eksen kesiti", s.cochlea === "axis") +
      button("ducts", "Tam sarmal", s.cochlea === "ducts") +
      button("shell", "Dış yüzey", s.cochlea === "shell") +
      '<button data-ear="section">Tek turu büyüt →</button>' +
      (s.cochlea === "axis"
        ? ""
        : range("Frekans", "pitch", 0, 100, Math.round(Math.log2(frequency / 62.5) * 12.5)) +
          button("low", "Kalın ses") +
          button("high", "İnce ses")),
    (s.section ? '<button data-ear="axis">← Eksen kesiti</button>' : "") +
      button("channels", "Üç kanal", s.section) +
      button("cells", "Tüylü hücreler", !s.section) +
      (s.section ? "" : play),
    button("canals", "Kanallar", !s.balance) +
      button("rotation", "Dönme", s.balance === 1) +
      button("tilt", "Eğilme", s.balance === 2) +
      (s.balance ? range(s.balance === 1 ? "Dönüş" : "Eğim", "head", -45, 45, angle) : ""),
  ][mode]
  const focused = panel.contains(document.activeElement) ? document.activeElement.id : null
  panel.innerHTML = row ? "<div>" + row + '</div><p id="ear-note"></p>' : ""
  panel.hidden = !row
  if (focused) $(focused)?.focus({ preventScroll: true })
  bind("ear-play", () => {
    playing = !playing
    if (playing && mode === 2 && progress >= 100) progress = 0
    $("ear-play").setAttribute("aria-pressed", playing)
    $("ear-play").textContent = playing ? "Duraklat" : mode === 2 ? "İletimi başlat" : "Titreştir"
    last = 0
    api.invalidate(true)
  })
  if (mode === 1)
    info("Kulak zarından üzengiye doğru titreşimi izle. Yuvarlak pencere hangi yönde hareket ediyor?")
  if (mode === 2)
    $("route").oninput = (e) => {
      if (playing) $("ear-play").click()
      progress = +e.target.value
      api.invalidate(true)
    }
  if (mode === 3) {
    for (const id of ["shell", "ducts", "axis"])
      bind(id, () => {
        s.cochlea = id
        api.view(3)
      })
    if (s.cochlea === "axis") {
      info(
        "Merkezde kemik eksen (modiolus) bulunur. Her turda üstte vestibüler, altta timpanik kanal vardır. Aralarındaki üçgen kohlear kanal dış duvara doğru genişler.",
      )
      return
    }
    const tune = (n) => {
      $("pitch").value = n
      frequency = Math.round(62.5 * 2 ** (n / 12.5))
      $("reading").textContent = frequency.toLocaleString("tr-TR") + " Hz"
      $("pitch").setAttribute("aria-valuetext", $("reading").textContent)
      const area = n > 65 ? "tabana yakın" : n < 35 ? "tepeye yakın" : "sarmalın ortasında"
      info(
        (s.cochlea === "shell" ? "" : "Üç kanal kemik eksenin çevresinde birlikte kıvrılır. ") +
          "Baziler zarın en çok titreştiği yer " +
          area +
          ". Kırmızı bant bu bölgeyi gösterir.",
      )
      api.invalidate(true)
    }
    $("pitch").oninput = (e) => tune(+e.target.value)
    bind("low", () => tune(13))
    bind("high", () => tune(87))
    tune(+$("pitch").value)
  }
  if (mode === 4) {
    info(
      s.section
        ? "Sinir lifleri kemik eksene doğru uzanır. Karşı tarafta, dış duvara yaslanan yeşil üçgen kohlear kanaldır. Korti organı bu kanalın tabanındadır."
        : "Tek sıradaki iç tüylü hücrelerle üç sıra hâlindeki dış tüylü hücreleri karşılaştır. Titreşim sırasında tüy demetlerini izle.",
    )
    for (const key of ["channels", "cells"])
      bind(key, () => {
        s.section = key === "channels"
        api.view(4)
      })
  }
  if (mode === 5) {
    info(
      [
        "Üç kanalın düzlemlerini karşılaştırmak için modeli döndür. Dönme ve eğilme sırasında farklı reseptörlerin nasıl çalıştığını incele.",
        "Dönüşü başlatıp durdur. Endolenfin hareketi kupulayı kısa süreliğine eğer.",
        "Başın eğimini değiştir. Otolitlerin ağırlığı jel tabakayı kaydırır ve altındaki tüyleri büker.",
      ][s.balance],
    )
    ;["canals", "rotation", "tilt"].forEach((key, i) =>
      bind(key, () => {
        s.balance = i
        api.view(5)
      }),
    )
    if (s.balance) {
      $("reading").textContent = angle + "°"
      $("head").oninput = (e) => {
        const next = +e.target.value
        // Hızlı bileşen kanalın, yavaş bileşen endolenfin hareketini temsil eder.
        const delta = (next - angle) * 0.12
        force = Math.min(1.45, Math.max(-1.45, force - delta))
        drift = Math.min(0.68, Math.max(-0.68, drift + delta * 0.34))
        angle = next
        $("reading").textContent = angle + "°"
        api.invalidate(true)
      }
    }
  }
}
export function setup(ctx) {
  api = ctx
  uniforms = ctx.meshes[0].material.uniforms
  document.body.classList.add("ear-atlas")
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-ear]")?.dataset.ear
    if (target === "axis" || target === "ducts") {
      s.cochlea = target
      api.view(3)
    } else if (target === "section" || target === "cells") {
      s.section = target === "section"
      api.view(4)
    }
  })
  panel = document.createElement("section")
  panel.id = "ear-controls"
  panel.setAttribute("aria-label", "Model ayarları")
  document.querySelector("footer").before(panel)
  new ResizeObserver(() =>
    document.body.style.setProperty("--ear-height", panel.offsetHeight + "px"),
  ).observe(panel)
}

export function changed(mode, focus) {
  playing = false
  last = phase = force = angle = drift = 0
  s.mode = mode
  if (mode !== 3 || focus === 38 || focus === 39) s.cochlea = "axis"
  if (s.cochlea === "ducts" && focus === 10) s.cochlea = "axis"
  if (s.cochlea === "shell" && spiralTargets[focus] && focus !== 10) s.cochlea = "axis"
  if (focus === 9 || focus === 37) s.cochlea = "shell"
  if (mode === 4 && focus)
    s.section = [21, 22, 23, 31].includes(focus) || ([24, 25, 28, 30].includes(focus) && s.section)
  if (mode === 5 && focus) s.balance = focus === 33 ? 2 : focus === 32 ? 1 : focus >= 34 ? s.balance || 1 : 0
  layout()
  for (const mesh of api.meshes) {
    mesh.matrixAutoUpdate = true
    mesh.rotation.set(0, 0, 0)
    mesh.position.set(0, 0, 0)
    mesh.scale.setScalar(1)
  }
  controls(focus ? 0 : mode)
}
export function reset(mode) {
  frequency = 1000
  progress = 14
  s.cochlea = "axis"
  s.section = false
  s.balance = 0
  changed(mode, 0)
}

function transmission() {
  const t = progress / 100
  const steps = [
    [0, "Kulak kepçesi ses dalgalarını dış kulak yoluna yönlendirir."],
    [0.32, "Kulak zarı havadaki basınç değişimleriyle titreşir."],
    [0.4, "Titreşim çekiç, örs ve üzengi üzerinden oval pencereye ulaşır."],
    [0.59, "İç kulak sıvısındaki basınç farkı baziler zarı hareket ettirir."],
    [0.73, "Korti organındaki tüylü hücreler sinir uçlarını uyarır."],
    [0.83, "İşitme siniri impulsları beyin sapına taşır. İletiler talamus üzerinden şakak lobuna ulaşır."],
  ]
  info(steps.findLast(([start]) => t >= start)[1])
  $("route").value = progress
  const reading = "%" + Math.round(progress)
  if ($("reading").textContent !== reading) $("reading").textContent = reading
  for (const mesh of api.meshes) {
    const { wave, pulse } = mesh.userData
    if (wave != null) {
      const f = (t * 3 + wave * 0.167) % 1
      mesh.position.fromArray(canal(f))
      mesh.scale.setScalar(0.68 + 0.23 * cos(f * PI * 2))
      mesh.visible = t < 0.42
    }
    if (pulse) {
      if (t < 0.34) earPath.getPointAt(t / 0.34, mesh.position)
      else if (t < 0.59) chain.getPointAt((t - 0.34) / 0.25, mesh.position)
      else if (t < 0.82) {
        const q = (t - 0.59) / 0.23
        mesh.position.fromArray(spiral(q * 0.85))
        mesh.position.z += 10 - q * 2
      } else if (t < 0.85) {
        const q = (t - 0.82) / 0.03
        mesh.position.fromArray(spiral(0.85))
        mesh.position.z += 8
        mesh.position.lerp(nerve.getPointAt(0), q)
      } else {
        nerve.getPointAt(Math.min(1, (t - 0.85) / 0.15), mesh.position)
      }
    }
  }
}
export function tick(time, mode, focus) {
  const dt = last ? Math.min(0.1, (time - last) * 0.001) : 0
  last = time
  uniforms.place.value =
    mode === 3 && !focus && s.cochlea !== "axis" ? 0.97 - 0.94 * (+$("pitch").value / 100) : -1
  uniforms.excite.value = 0
  if (focus || mode === 0 || mode === 3) return false
  if (playing) phase += dt * 5.6
  if (mode === 2) {
    if (playing) progress = Math.min(100, progress + dt * 10)
    transmission()
    if (progress === 100 && playing) $("ear-play").click()
    if (progress >= 82) uniforms.excite.value = 1
  }
  uniforms.time.value = phase
  const move = mode === 2 ? (progress >= 31 && progress < 75 ? sin(progress * 0.85) : 0) : sin(phase)
  if (mode === 1 || mode === 2) {
    for (const mesh of api.meshes) {
      const id = mesh.userData.id
      if (id === 3) mesh.position.x = move * 1.1
      if (id === 4 || id === 5) {
        const a = move * 0.05
        mesh.rotation.z = a
        mesh.position.set(17 * sin(a) + 4 * (1 - cos(a)), 17 * (1 - cos(a)) - 4 * sin(a), 0)
      }
      if (id === 6 || id === 7) mesh.position.x = 0.7 * move
      if (id === 8) mesh.position.x = -0.84 * move
    }
  }
  if (mode === 4 && !s.section) {
    // Demet en uzun sıraya (+x) eğildiğinde kanallar açılır ve lif uyarılır; ters yönde uyarı azalır.
    uniforms.excite.value = Math.max(0, move)
    for (const mesh of api.meshes) {
      const { corti, id } = mesh.userData
      if (!corti) continue
      mesh.position.y = move * (id === 25 ? 0.72 : 1.56)
      if (id === 25) mesh.position.x = move * 1.7
      if (id === 29) {
        mesh.matrixAutoUpdate = false
        mesh.matrix.makeShear(0, 0, move * 0.23, 0, 0, 0).setPosition(-move * 3, move * 1.56, 0)
        mesh.matrixWorldNeedsUpdate = true
      }
    }
  }
  if (mode === 5 && s.balance) {
    if (s.balance === 1) {
      force *= Math.exp(-dt * 4.7)
      drift *= Math.exp(-dt * 1.46)
      if (Math.abs(drift) < 0.003) drift = 0
      if (Math.abs(force) < 0.003) force = 0
    }
    const tilt = (angle * PI) / 180
    for (const mesh of api.meshes) {
      const { equilibrium, flex, id } = mesh.userData
      if (!equilibrium) continue
      mesh.matrixAutoUpdate = false
      mesh.matrix.makeRotationZ(s.balance === 2 ? -tilt : 0)
      if (s.balance === 1) mesh.matrix.makeRotationY(tilt)
      if (flex) {
        const q = s.balance === 1 ? (force + drift) * 0.48 : sin(tilt) * 0.58
        const shear = mesh.matrix.clone().makeShear(0, 0, q, 0, 0, 0)
        if (id === 33) shear.identity().setPosition(q * 10, 0, 0)
        mesh.matrix.multiply(shear)
      }
      mesh.matrixWorldNeedsUpdate = true
    }
  }
  return playing || (mode === 5 && s.balance === 1 && (force !== 0 || drift !== 0))
}
