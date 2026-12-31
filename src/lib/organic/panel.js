// Yan panelin içeriği. Bütün metinler content.js ve molekül kitaplığından gelir.
import { families, hybrids, stages, geometries, isomers, lessons, substituents } from "./content.js"
import { bondCount, elements, formula, functionalGroups, mass, number, subscript } from "./chemistry.js"
import { molecules, reactions } from "./library.js"

export const sections = [
  ["molekul", "Moleküller"],
  ["izomer", "İzomerler"],
  ["hibrit", "Hibritleşme"],
  ["vsepr", "VSEPR"],
  ["tepkime", "3B tepkimeler"],
  ["kur", "Molekül kur"],
  ["deney", "Deneyler"],
]
export const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])
const button = (action, value, label, pressed, extra = "") =>
  `<button data-act="${action}" data-value="${value}"${pressed === undefined ? "" : ` aria-pressed="${!!pressed}"`} ${extra}>${label}</button>`
const chips = (label, items) => `<div class="chips" role="group" aria-label="${label}">${items.join("")}</div>`
const rows = (list) => `<dl>${list.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>`
const choice = (action, value, title, detail, pressed) =>
  button(action, value, `<b>${title}</b><span>${detail}</span>`, pressed, 'class="choice"')
export const cover = (m) => `/organik/${m.slug}.webp`
const card = (m, i, pressed) =>
  button(
    "molecule",
    i,
    `<img src="${cover(m)}" width="176" height="120" loading="lazy" alt=""><b>${m.name}</b><span>${subscript(m.formula)}</span>`,
    pressed,
    'class="card-button"',
  )
const fold = (s) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/[₀-₉]/g, (d) => d.charCodeAt(0) - 8320)
    .replace(/ı/g, "i")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
export const search = (query) => {
  const wanted = fold(query.trim()),
    words = wanted.split(/\s+/)
  const found = molecules.flatMap((m, i) => {
    const terms = [m.name, m.alias || "", m.formula].map(fold),
      text = terms.join(" ")
    return words.every((w) => text.includes(w)) ? [[i, terms.includes(wanted)]] : []
  })
  // Tam eşleşen ad ya da formül önce gelir.
  return found.sort((a, b) => b[1] - a[1] || a[0] - b[0]).map(([i]) => i)
}

function selection(state, m) {
  if (state.bond >= 0 && m?.bonds?.[state.bond]) {
    const [a, b, order] = m.bonds[state.bond],
      at = (i) => m.xyz.slice(3 * i, 3 * i + 3),
      length = Math.hypot(...at(a).map((x, k) => x - at(b)[k])) * 100,
      rotor = m.rotors.find((r) => r.bond === state.bond),
      free = rotor && !rotor.stiff
    const kind = {
      1: "Tekli bağ: 1 σ",
      2: "Çift bağ: 1 σ + 1 π",
      3: "Üçlü bağ: 1 σ + 2 π",
      4: "Aromatik bağ: 1 σ + halkaya yayılmış π",
    }[order]
    const reason = rotor?.stiff
      ? "Komşu çift bağla eşlendiği için kısmi çift bağ özelliği taşır, serbestçe dönmez. Bağın çevresi düzlemseldir."
      : order === 2 || order === 3
        ? "π bağı kopmadan bu bağ dönemez."
        : m.ring.has(state.bond)
          ? "Halkanın içinde olduğu için serbestçe dönemez."
          : "Ucunda tek atom olduğu için dönmesi biçimi değiştirmez."
    return `<section class="note"><h3>Seçili bağ: ${m.atoms[a]}${{ 2: "=", 3: "≡" }[order] || "–"}${m.atoms[b]}</h3><p>${kind}. Uzunluk ${number(length, 0)} pm.</p>${
      free
        ? `<label class="slide"><span>Bağı döndür</span><output id="torsion-value">${state.torsion}°</output><input type="range" data-slide="torsion" min="0" max="360" step="5" value="${state.torsion}"></label><p class="quiet">Tekli bağ çevresinde dönme serbesttir; molekül kopmadan biçim (konformasyon) değiştirir.</p>`
        : `<p class="quiet">${reason}</p>`
    }</section>`
  }
  const chosen = state.selected
  if (!chosen.length || !m?.atoms?.[chosen[0]])
    return '<p class="quiet">Molekülü sürükleyerek döndür. Bir atoma dokununca bilgisi, iki atoma dokununca uzaklık, üç atoma dokununca açı görünür. Bir bağa dokunursan onu döndürebilirsin.</p>'
  if (chosen.length > 1)
    return `<section class="note"><h3>Ölçüm</h3><p>${chosen.length === 2 ? "İki atom arası uzaklık görüntünün üstünde yazıyor. Üçüncü atoma dokunursan açı ölçülür." : "Ortadaki, ikinci dokunduğun atomdur. Sıfırlamak için boş yere dokun."}</p></section>`
  const i = chosen[0],
    atom = m.atoms[i],
    code = m.hybrid?.[i],
    hybrid =
      !["F", "Cl", "Br", "I"].includes(atom) &&
      { 3: ["sp³", "109,5°"], 2: ["sp²", "120°"], 1: ["sp", "180°"] }[code],
    q = m.partial?.[i] || 0
  return `<section class="note"><h3>${elements[atom][0]} atomu</h3><p>${m.near[i].length} atoma bağlı.${hybrid ? ` Hibritleşmesi ${hybrid[0]}, ideal açı ${hybrid[1]}.` : ""}${Math.abs(q) > 5 ? ` Kısmi yükü ${q < 0 ? "negatif (δ⁻)" : "pozitif (δ⁺)"}.` : ""}${m.chiral?.includes(i) ? " Dört farklı grup taşıdığı için kiral merkezdir." : ""}</p></section>`
}

export function results(state) {
  const query = state.query.trim(),
    list = query ? search(query) : molecules.map((_, i) => i).filter((i) => molecules[i].family === state.family),
    family = families[state.family]
  return `${chips(
    "Bileşik sınıfı",
    Object.entries(families).map(([id, f]) => button("family", id, f.name, !query && id === state.family)),
  )}${
    query
      ? `<p class="quiet" role="status">${list.length} molekül bulundu.</p>`
      : `${family.general ? `<p class="general">Genel formül: ${family.general}</p>` : ""}<details><summary>${family.name} hakkında</summary><ul>${family.facts.map((f) => `<li>${f}</li>`).join("")}</ul></details>`
  }<div class="cards">${list
    .slice(0, 60)
    .map((i) => card(molecules[i], i, i === state.molecule))
    .join(
      "",
    )}</div>${query ? "" : button("quiz", "", "Bil bakalım: bu hangi molekül?", undefined, 'class="main"')}`
}

function moleculePanel(state, m) {
  const item = molecules[state.molecule]
  if (state.quiz) {
    const { options, done, right, total, answer } = state.quiz
    return `${button("leave", "", "‹ Molekül listesi", undefined, 'class="link"')}<h2>Bu hangi molekül?</h2><p class="quiet">Doğru: ${right} / ${total}</p>${options
      .map((i) =>
        button(
          "answer",
          i,
          molecules[i].name,
          undefined,
          `class="option${done ? (i === state.molecule ? " yes" : i === answer ? " no" : "") : ""}"${done ? " disabled" : ""}`,
        ),
      )
      .join("")}<div role="status">${
      done
        ? `<section class="note"><h3>${answer === state.molecule ? "Doğru" : "Doğru yanıt"}: ${item.name}</h3><p>${item.text}</p></section>`
        : ""
    }</div>${done ? button("quiz", "", "Sıradaki", undefined, 'class="main"') : selection(state, m)}`
  }
  if (!state.detail)
    return `<input id="molecule-search" type="search" autocomplete="off" aria-label="Molekül ara" placeholder="${molecules.length} molekülde ara: aspirin, C6H6, büten…" value="${escape(state.query)}"><div id="results">${results(state)}</div>`
  const { sigma, pi } = bondCount(item),
    hybrid = [
      ["3", "sp³"],
      ["2", "sp²"],
      ["1", "sp"],
    ]
      .map(([code, name]) => [
        item.atoms.filter((a, i) => item.hybrid[i] === code && !["F", "Cl", "Br", "I"].includes(a)).length,
        name,
      ])
      .filter(([n]) => n)
      .map(([n, name]) => n + " " + name)
      .join(", ")
  const point = item.melt ?? item.boil
  return `${button("list", "", "‹ " + families[item.family].name, undefined, 'class="link"')}<h2>${item.name}</h2>${item.alias ? `<p class="quiet">${item.alias}</p>` : ""}<p>${item.text}</p>${
    item.flat.length <= 76
      ? `<canvas id="formula" width="720" height="300" role="img" aria-label="${item.name} molekülünün iki boyutlu yapı formülü"></canvas>`
      : ""
  }${selection(state, m)}${rows([
    ["Formül", subscript(item.formula)],
    ["Mol kütlesi", number(item.mass, 2) + " g/mol"],
    ...(point ? [[item.melt ? "Erime noktası" : "Kaynama noktası", point.replace("-", "−") + " °C"]] : []),
    ["Bağlar", sigma + " σ" + (pi ? `, ${pi} π` : "")],
    ["Hibritleşme", hybrid],
  ])}<div class="row">${button("step", -1, "‹ Önceki")}${button("step", 1, "Sonraki ›")}</div>`
}

const isomerPanel = (state, m) =>
  `<h2>${isomers[state.isomer].title}</h2><p>${isomers[state.isomer].text}</p>${selection(state, m)}<h3>İzomer takımları</h3>${isomers
    .map((set, i) =>
      choice(
        "isomer",
        i,
        set.title,
        set.molecules.map((x) => (x.mirror ? "ayna görüntüsü" : x.name)).join(", "),
        i === state.isomer,
      ),
    )
    .join("")}`

function hybridPanel(state) {
  const h = hybrids[state.hybrid],
    lone = h.ends.includes("")
  const text =
    state.stage === 1 && lone
      ? "Dört orbital de aynı çekirdeğin çevresinde iç içedir. Bu atomda uyarılmaya gerek yoktur, çünkü yeterince tek elektron vardır."
      : stages[state.stage].text
  return `${chips(
    "Örnek",
    Object.entries(hybrids).map(([id, x]) =>
      button("hybrid", id, x.formula + " · " + x.hybrid, id === state.hybrid),
    ),
  )}<h2>${h.name}, ${h.formula}: ${h.hybrid}</h2><p>${h.text}</p><label class="slide"><span>${stages[state.stage].title}</span><output>${state.stage + 1}/5</output><input type="range" data-slide="stage" min="0" max="4" step="1" value="${state.stage}"></label><div class="row">${button("stage", -1, "‹ Geri", undefined, state.stage ? "" : "disabled")}${button("stage", 1, state.stage < 4 ? "Sonraki aşama ›" : "Baştan", undefined, 'class="main"')}</div><p aria-live="polite">${text}</p><canvas id="boxes" width="700" height="250" role="img" aria-label="Elektron dağılımı kutu şeması"></canvas>${rows(
    [
      ["Hibrit", h.hybrid],
      ["Bağ açısı", h.angle],
      ["Karışmayan p", 4 - h.directions.length],
    ],
  )}<h3>Kısa yol</h3><p>Merkez atomun çevresindeki σ bağlarını ve ortaklanmamış çiftleri say: 4 ise sp³, 3 ise sp², 2 ise sp.</p>`
}

function geometryPanel(state) {
  const [bonded, pairs] = state.geometry.split(",").map(Number),
    g = geometries[state.geometry],
    example = g.examples[state.example] || g.examples[0],
    polar = pairs && !["2,3", "4,2"].includes(state.geometry)
  const repulsion = !pairs
    ? bonded === 5
      ? "Ortaklanmamış çift yok. Eksendeki iki bağın üçer, ekvatordaki üç bağın ikişer komşusu 90° uzaktadır. Eksen bağları daha çok itildiği için biraz daha uzundur."
      : "Ortaklanmamış çift yok; bütün çiftler eşit iter."
    : "Mor bulutlar ortaklanmamış çiftlerdir. Bağ çiftlerinden daha çok yer kaplar" +
      (polar
        ? " ve bağları birbirine doğru iter."
        : `. Burada itmeleri birbirini dengeler, bağ açısı ${number(example.angle)}° kalır.`)
  const stepper = (label, kind, n) =>
    `<div class="stepper"><span>${label}</span>${button("count", kind + "-", "−", undefined, `aria-label="${label} azalt"`)}<b>${n}</b>${button("count", kind + "+", "+", undefined, `aria-label="${label} artır"`)}</div>`
  return `<p>Değerlik elektron çiftleri birbirini iter ve en uzak konumlara yerleşir. Çift sayılarını değiştir, molekülün biçim değiştirmesini izle.</p>${stepper("Bağ yapan grup (X)", "b", bonded)}${stepper("Ortaklanmamış çift (E)", "e", pairs)}<p id="count-note" class="bad" role="status"></p><h2>${g.shape}</h2>${rows(
    [
      ["Gösterim", g.code],
      ["Elektron düzeni", g.layout],
      ["Bağ açısı", g.angle],
      ...(g.hybrid ? [["Hibritleşme", g.hybrid]] : []),
      [example.formula, `${polar ? "polar" : "apolar"}, açı ${number(example.angle)}°`],
    ],
  )}<h3>Gerçek örnekler</h3>${chips(
    "Gerçek örnekler",
    g.examples.map((x, i) => button("example", i, x.formula, x === example)),
  )}<p class="quiet">${repulsion}</p><h3>Bütün geometriler</h3><div class="cards">${Object.entries(geometries)
    .map(([id, x]) =>
      button(
        "geometry",
        id,
        `<b>${x.code}</b><span>${x.shape}</span>`,
        id === state.geometry,
        'class="card-button"',
      ),
    )
    .join("")}</div>`
}

function reactionPanel(state) {
  const r = reactions[state.reaction]
  return `<h2>${r.name}</h2><p class="quiet">${r.type}</p><p class="equation">${r.equation}</p><p>${r.text}</p><h3>Tepkimeler</h3>${reactions
    .map((x, i) => choice("reaction", i, x.name, x.type, i === state.reaction))
    .join("")}`
}

function buildPanel(state, m) {
  const ready = state.selected.length && m.atoms[state.selected[0]] === "H",
    known = state.known,
    groups = functionalGroups(m)
  return `<p>Bir hidrojene dokun, sonra yerine bağlamak istediğin grubu seç.</p><p class="quiet">Başlangıç iskeleti</p>${chips(
    "Başlangıç iskeleti",
    ["Metan", "Eten", "Etin", "Benzen", "Siklohekzan"].map((x) => button("skeleton", x, x)),
  )}<h3>${ready ? "Hidrojenin yerine bağla" : "Önce bir hidrojen seç"}</h3>${button("hydrogen", "", "Sıradaki hidrojeni seç", undefined, 'class="link"')}${chips(
    "Bağlanacak grup",
    substituents.map(([label], i) => button("attach", i, "–" + label, undefined, ready ? "" : "disabled")),
  )}<p id="build-note" class="bad" role="status">${state.warning}</p><div class="row">${button("undo", "", "Geri al", undefined, state.history.length ? "" : "disabled")}</div><h2>${formula(m.atoms)}</h2>${
    known
      ? `<p class="general">${known.name}</p><p>${known.text}</p>`
      : '<p class="quiet">Bu molekül kütüphanede yok; yeni bir bileşik kurdun. Adını sınıfça bulmaya çalışın.</p>'
  }${rows([
    ["Mol kütlesi", number(mass(m.atoms), 2) + " g/mol"],
    ...(groups.length ? [["Gruplar", groups.join(", ")]] : []),
  ])}`
}

function lessonPanel(experiments) {
  const known = lessons
    .map((l) => ({ ...l, items: l.ids.map((id) => experiments[id]).filter(Boolean) }))
    .filter((l) => l.items.length)
  const count = new Set(known.flatMap((l) => l.items.map((x) => x.id))).size
  return `<p class="quiet">Organik kimyanın ${count} deneyi. Seçince laboratuvar tezgâhında açılır.</p>${known
    .map(
      (l) =>
        `<h3>${l.title}</h3><div class="lessons">${l.items
          .map(
            (x) =>
              `<a href="/laboratuvar/kimya?deney=${x.id}"><img src="/kimya/${x.id}.webp" width="616" height="396" loading="lazy" alt=""><span><b>${x.name}</b><span>${x.text}</span></span></a>`,
          )
          .join("")}</div>`,
    )
    .join("")}`
}

export function panel(state, m, experiments) {
  return {
    molekul: () => moleculePanel(state, m),
    izomer: () => isomerPanel(state, m),
    hibrit: () => hybridPanel(state),
    vsepr: () => geometryPanel(state),
    tepkime: () => reactionPanel(state),
    kur: () => buildPanel(state, m),
    deney: () => lessonPanel(experiments),
  }[state.section]()
}

export function toolbar(state) {
  const styles = [
    ["ball", "Top-çubuk"],
    ["fill", "Dolu"],
    ["stick", "Çubuk"],
    ["cloud", "Elektron bulutu"],
  ]
  const toggle = (id, label) => button("toggle", id, label, state[id])
  const looks = `<div class="switch looks" role="group" aria-label="Gösterim">${styles
    .slice(0, ["vsepr", "tepkime"].includes(state.section) ? 3 : 4)
    .map(([id, label]) => button("style", id, label, state.style === id))
    .join("")}</div>`
  const set = (...items) => `<div class="chips">${items.join("")}</div>`
  switch (state.section) {
    case "deney":
      return ""
    case "hibrit":
      return set(toggle("dots", "Nokta bulutu"), toggle("angles", "Açı"), toggle("spin", "Dönme"))
    case "vsepr":
      return looks + set(toggle("polyhedron", "Çokyüzlü"), toggle("dipole", "Dipol oku"), toggle("spin", "Dönme"))
    case "tepkime":
      return `<div class="player">${button("play", "", state.playing ? "Durdur" : "Oynat", undefined, 'class="main"')}<input type="range" data-slide="progress" min="0" max="1000" value="${Math.round(Math.min(1, state.progress) * 1000)}" aria-label="Tepkimenin ilerleyişi"></div>${looks}${set(toggle("spin", "Dönme"))}`
  }
  return (
    looks +
    set(
      toggle("labels", "Etiketler"),
      toggle("angles", "Açılar"),
      toggle("pi", "π bulutu"),
      toggle("lone", "Ortaklanmamış çift"),
      ...(state.section === "molekul" && !state.quiz && molecules[state.molecule].functional.length
        ? [toggle("functional", "Fonksiyonel grup")]
        : []),
      toggle("vibrate", "Titreşim"),
      toggle("spin", "Dönme"),
    )
  )
}

export function heading(state, m) {
  if (state.quiz && !state.quiz.done) return ["Bu hangi molekül?", "İncele, sonra seçeneklerden birini işaretle."]
  switch (state.section) {
    case "molekul": {
      const x = molecules[state.molecule]
      return [x.name, subscript(x.formula) + (x.alias ? " · " + x.alias : "")]
    }
    case "izomer":
      return [isomers[state.isomer].title, ""]
    case "hibrit":
      return [hybrids[state.hybrid].name + ", " + hybrids[state.hybrid].formula, stages[state.stage].title]
    case "vsepr": {
      const g = geometries[state.geometry],
        x = g.examples[state.example] || g.examples[0]
      return [x.formula + " · " + g.shape, `${g.code}, açı ${number(x.angle)}°`]
    }
    case "tepkime":
      return [reactions[state.reaction].name, reactions[state.reaction].equation]
    case "kur":
      return [formula(m.atoms), state.known?.name || ""]
  }
  return ["", ""]
}
