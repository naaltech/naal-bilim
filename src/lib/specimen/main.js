import { atlas } from "@/lib/atlas/main"
import { atlases } from "@/lib/topics"
import { connections, links } from "./connections"
import { engraving } from "./ink"
import { buildView } from "./geometry"
import { frame, measure } from "./framing"
import { Vector3 } from "three"

const section = document.querySelector("#sequence")
const slug = section.dataset.slug
const modules = import.meta.glob("../specimens/*.js")
// Bir yapının görünen parçalarının dünya ölçeğindeki en büyük yarıçapı. Ölçeğin üç ekseninin
// geometrik ortalaması alınır: yassılaşmış bir alev ya da yığın küçük sayılır.
const scale = new Vector3()
function extent(model, id) {
  let size = 0
  for (const m of model.objects) {
    if (m.userData.id !== id || m.userData.absent) continue
    m.updateWorldMatrix(true, false)
    if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere()
    const { x, y, z } = m.getWorldScale(scale)
    size = Math.max(size, m.geometry.boundingSphere.radius * Math.cbrt(Math.abs(x * y * z)))
  }
  return size
}
function controls(models, views) {
  const play = section.querySelector("button"),
    range = section.querySelector("input"),
    out = section.querySelector("output")
  let current = -1,
    time = 0,
    playing = false,
    last = 0
  function pause() {
    playing = false
    play.textContent = time === 1 ? "Tekrar oynat" : "Başlat"
  }
  function position(t) {
    time = t
    models[current].advance(t)
    range.value = Math.round(t * 1000)
    const view = views[current]
    const caption = view.caption?.(t)
    if (caption) section.querySelector("p").textContent = caption
    const value = "%" + Math.round(t * 100)
    out.textContent = value
    range.setAttribute("aria-valuetext", caption || value)
  }
  function changed(mode, focus) {
    section.hidden = !!focus
    pause()
    const tab = document.querySelector('nav [data-mode="' + mode + '"]')
    tab.scrollIntoView({ block: "nearest", inline: "center" })
    const view = views[mode]
    if (current === mode) {
      // Dizin, henüz oluşmamış, çoktan kaybolmuş ya da o an nokta kadar küçük bir yapıyı da
      // açabilir. O zaman kayıtlı ana, kayıt yoksa yapının en büyük boyunun en az yarısına
      // ulaştığı ilk ana gidilir.
      if (!focus) return
      const model = models[mode]
      const sizes = []
      for (let i = 0; i <= 40; i++) {
        model.advance(i / 40)
        sizes.push(extent(model, focus))
      }
      const largest = Math.max(...sizes)
      model.advance(time)
      if (!largest || extent(model, focus) >= 0.35 * largest) return
      position(view.inspectAt?.[focus] ?? sizes.findIndex((s) => s >= 0.5 * largest) / 40)
      return
    }
    current = mode
    section.querySelector("p").textContent = view.hint
    play.parentNode.hidden = !view.motion
    range.setAttribute("aria-label", view.motion || "Hareketin ilerleyişi")
    play.title = view.motion || ""
    position(0)
    pause()
  }
  return {
    setup(ctx) {
      const related = document.querySelector("#related-models")
      related.disabled = false
      related.onclick = () => {
        pause()
        const items = links[slug].map((s) => atlases.find((e) => e.href === "/laboratuvar/" + s))
        ctx.dialog(
          "İlgili modeller",
          items.map((e) => '<a class="spec-link" href="' + e.href + '">' + e.name + " →</a>").join("") +
            '<a class="spec-link" href="' +
            document.querySelector("#back").getAttribute("href") +
            '">Bütün modeller →</a>',
        )
      }
      play.onclick = () => {
        if (playing) return pause()
        if (time === 1) position(0)
        playing = true
        last = performance.now()
        play.textContent = "Durdur"
        ctx.invalidate(true)
      }
      range.oninput = () => {
        position(range.valueAsNumber / 1000)
        pause()
        ctx.invalidate(true)
      }
      new ResizeObserver(() =>
        document.body.style.setProperty("--sequence", section.offsetHeight + "px"),
      ).observe(section)
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) pause()
      })
    },
    changed,
    reset() {
      position(0)
      pause()
    },
    tick(now) {
      if (!playing) return false
      if (document.querySelector("#sheet").open) {
        pause()
        return false
      }
      const elapsed = Math.max(0, Math.min(now - last, 100))
      last = now
      position(Math.min(1, time + elapsed / (1000 * (views[current].seconds || 8))))
      if (time === 1) pause()
      return playing
    },
  }
}

function init({ parts: entries, views, sources }) {
  const parts = {},
    chapters = [],
    order = [],
    mobile = [],
    models = []
  for (const [id, name, latin, group, desc, example] of entries) {
    parts[id] = { id, name, latin, group, desc, example, xyz: [0, 0, 0] }
    order.push(id)
    let chapter = chapters.find((c) => c.title === group)
    if (!chapter) chapters.push((chapter = { title: group, ids: [] }))
    chapter.ids.push(id)
  }
  for (const p of Object.values(parts)) {
    const score = (id) =>
      views.filter((v) => v.labels.includes(p.id) && v.labels.includes(id)).length * 3 +
      Number(parts[id].group === p.group) * 2 -
      0.01 * Math.abs(id - p.id)
    p.related = order
      .filter((id) => id !== p.id)
      .sort((a, b) => score(b) - score(a))
      .slice(0, 3)
  }
  if (views.length > 5) document.querySelector("nav").classList.add("many")
  const modes = views.map((v) => ({ eye: [0, 0, 1], hideSlider: true, ...v }))
  const title = document.querySelector(".model-name").textContent
  const timeline = controls(models, views)
  let current = 0
  atlas({
    title,
    engraving,
    parts,
    chapters,
    order,
    modes,
    mobile,
    frame,
    ...timeline,
    changed(mode, focus) {
      current = mode
      timeline.changed(mode, focus)
    },
    anatomy(scene, material) {
      modes.forEach((v, i) => models.push(buildView(v, i, scene, material, slug)))
      scene.updateMatrixWorld(true)
      modes.forEach((v, i) => measure(v, models[i], mobile))
      return models.flatMap((m) => m.objects)
    },
    visible: (m, mode, focus, solo) =>
      m.userData.mode === mode && !m.userData.absent && (!solo || m.userData.id === focus),
    sampleTarget: (m, id) => (m.userData.id === id ? m.userData.aim : null),
    // Camın arkasındaki katı parçaları seçilebilir tut. Boş alanda kabın kendisini seç.
    intersection(hits, label) {
      return hits.find(({ object: { userData } }) => !userData.alpha || userData.id === label) ?? hits[0]
    },
    regionAt: (pick) => pick.object.userData.id,
    isLandmark: () => false,
    // Tanıma sorusunda yüzeyi komşularıyla tamamlanan yapılar ve en iyi göründükleri yön.
    occludes: (m, id) => !!modes[current].covered?.[id]?.includes(m.userData.id) && !m.userData.alpha,
    facing: (id) => modes[current].facing?.[id],
    matches: (id, target) => id === target,
    destination(id, i) {
      if (modes[i].byPart.has(id)) return i
      const dest = modes.findIndex((v) => v.labels.includes(id))
      return dest >= 0 ? dest : modes.findIndex((v) => v.byPart.has(id))
    },
    describe(p) {
      const target = connections[slug]?.[p.id]
      const [topic, hash] = target?.split("#") ?? []
      let next = modes.findIndex((v, i) => i !== current && v.labels.includes(p.id))
      if (topic === slug && modes[current].hash !== hash) next = modes.findIndex((v) => v.hash === hash)
      let key =
        next < 0
          ? ""
          : '<button class="spec-link" data-mode="' + next + '">' + modes[next].name + " →</button>"
      if (topic && topic !== slug) {
        const linked = atlases.find((e) => e.href === "/laboratuvar/" + topic)
        key += '<a class="spec-link" href="/laboratuvar/' + target + '">' + linked.name + " →</a>"
      }
      return { group: p.group, inspect: "Tek başına incele", back: "Modelde göster", key }
    },
    adjust() {},
    subtitle: (p) => p.latin,
    hashes: views.map((v) => v.hash),
    pictures: [],
    instructions:
      "<p>Bir etikete veya yapıya dokun. <b>Tek başına incele</b> seçeneğiyle çevresindeki dokuları gizleyebilirsin. Yapı dizini bütün görünümleri kapsar. Hareketli görünümlerde <b>Başlat</b> düğmesini kullan veya zaman çubuğunu sürükle.</p>",
    sources:
      "<p>Öğretim amacıyla hazırlanan modelde boyutlar, renkler ve hareket süreleri şematiktir. Yakın planlar farklı ölçeklerdedir.</p>" +
      sources
        .map((s) =>
          typeof s === "string"
            ? "<p>" + s + "</p>"
            : '<a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + "</a>",
        )
        .join(""),
  })
}
modules["../specimens/" + slug + ".js"]()
  .then((m) => init(m.default))
  .catch((error) => {
    console.error(error)
    document.querySelector("#status span").textContent =
      "Model yüklenemedi. Bağlantını kontrol edip sayfayı yenile."
  })
