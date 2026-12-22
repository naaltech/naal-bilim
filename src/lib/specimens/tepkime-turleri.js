import { copperTree as closeup } from "./lab/bench.js"
import { glass, liquid, compound, flame, place, palette, seeded, bounce, span, ease, mix, clamp, sin, cos, tau, loop, show, tint, arrow } from "./lab/kit.js"
import { rearrange } from "./lab/react.js"
const { rust, blue, gold, ink, steel, aqua, white, green, iris, copper, sky, cream, lime, red } = palette

// Beherde rastgele dolaşan iyonlar: konum zamanla yansıyarak değişir.
function wander(rand, W = 13, H = 11, D = 5) {
  const p = [rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1],
    a = rand() * tau,
    b = rand() * tau
  return (t) => [bounce(p[0] * W + 60 * t * cos(a), W), bounce(p[1] * H + 60 * t * sin(a), H), 1 + bounce(p[2] * D + 30 * t * cos(b), D)]
}
function beakerScene(c, color, id = 0) {
  glass(c, 0, [0, -16, 0], 17, 34, blue)
  return liquid(c, id, [0, -16, 0], 16.4, 28, color)
}
// Çökelme: AgNO₃ + NaCl → AgCl(k) + NaNO₃
function precipitation(c) {
  beakerScene(c, sky, 5)
  const rand = seeded(12)
  const pairs = loop(8, (u, i) => ({
    at: 0.15 + 0.6 * u,
    bottom: [-9 + (i % 4) * 6, -14 + Math.floor(i / 4) * 3.4, 2],
    ag: { go: wander(rand), m: c.ball(1, [0, 0, 0], 1.6, steel) },
    cl: { go: wander(rand), m: c.ball(2, [0, 0, 0], 2.2, green) },
  }))
  const spectators = loop(14, (u, i) => ({ go: wander(rand), m: c.ball(4, [0, 0, 0], i % 2 ? 1.8 : 1.4, i % 2 ? blue : iris) }))
  const solid = pairs.map(({ bottom }) => c.box(3, bottom, [5.6, 3, 4], white))
  c.animate((t) => {
    pairs.forEach(({ at, bottom, ag, cl }, i) => {
      const k = ease(span(t, at, at + 0.12))
      const a = ag.go(t),
        b = cl.go(t)
      ag.m.position.set(mix(a[0], bottom[0] - 1.6, k), mix(a[1], bottom[1], k), mix(a[2], bottom[2], k))
      cl.m.position.set(mix(b[0], bottom[0] + 1.8, k), mix(b[1], bottom[1], k), mix(b[2], bottom[2], k))
      show(ag.m, k < 1, 1.6)
      show(cl.m, k < 1, 2.2)
      show(solid[i], k >= 1)
    })
    spectators.forEach(({ go, m }) => m.position.set(...go(t)))
  })
}
// Yükseltgenme–indirgenme: Zn(k) + Cu²⁺ → Zn²⁺ + Cu(k)
function redox(c) {
  const sol = beakerScene(c, blue, 8)
  const strip = c.box(6, [0, -2, 2], [5, 40, 1.6], steel)
  const rand = seeded(3)
  const deposits = loop(26, (u) => ({ at: 0.1 + 0.8 * u, m: c.ball(7, [(rand() - 0.5) * 5, -15 + rand() * 24, 3 + rand() * 0.4], 0.9 + rand() * 0.6, copper) }))
  c.animate((t) => {
    tint(sol, blue, 0xc9dde6, ease(t))
    strip.scale.x = 1 - 0.3 * t
    deposits.forEach(({ at, m }) => show(m, t > at, 0.9 + 0.6 * ((at * 7) % 1)))
  })
}
// Asit–baz: H₃O⁺ + OH⁻ → 2 H₂O. Belirteç (bromtimol mavisi) sarıdan yeşile döner.
function neutral(c) {
  const sol = beakerScene(c, lime)
  const rand = seeded(21)
  const pairs = loop(8, (u, i) => {
    const water = compound(c, 12, "H2O", [0, 0, 0], 0.45)
    return { at: 0.1 + 0.7 * u, h: wander(rand), oh: wander(rand), mh: c.ball(10, [0, 0, 0], 1.5, red), mo: c.ball(11, [0, 0, 0], 1.7, blue), water: water.group }
  })
  c.animate((t) => {
    let left = 0
    pairs.forEach(({ at, h, oh, mh, mo, water }) => {
      const k = ease(span(t, at, at + 0.1))
      const a = h(t),
        b = oh(t)
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]
      mh.position.set(mix(a[0], m[0], k), mix(a[1], m[1], k), mix(a[2], m[2], k))
      mo.position.set(mix(b[0], m[0], k), mix(b[1], m[1], k), mix(b[2], m[2], k))
      show(mh, k < 1, 1.5)
      show(mo, k < 1, 1.7)
      water.position.set(...m)
      show(water, k >= 1, 0.45)
      if (k < 1) left++
    })
    tint(sol, gold, 0x6fbf73, 1 - left / 8)
  })
}
// Yanma: CH₄ + 2 O₂ → CO₂ + 2 H₂O
function combustion(c) {
  const atoms = [
    ["C", [-34, 0, 0], [22, 0, 0], 13],
    ["H", [-34, 6, 0], [17.4, 12.4, 0], 13],
    ["H", [-28.3, -2, 0], [26.6, 12.4, 0], 13],
    ["H", [-36.8, -2, 4.9], [17.4, -15.6, 0], 13],
    ["H", [-36.8, -2, -4.9], [26.6, -15.6, 0], 13],
    ["O", [-17.1, 9, 0], [15.4, 0, 0], 14],
    ["O", [-10.9, 9, 0], [22, 16, 0], 14],
    ["O", [-17.1, -9, 0], [28.6, 0, 0], 14],
    ["O", [-10.9, -9, 0], [22, -12, 0], 14],
  ]
  const r = rearrange(c, atoms, [[0, 1], [0, 2], [0, 3], [0, 4], [5, 6, 2], [7, 8, 2]], [[0, 5, 2], [0, 7, 2], [6, 1], [6, 2], [8, 3], [8, 4]], null, [0, 15])
  const fire = flame(c, 16, [0, -26, 0])
  arrow(c, 0, ink, 0.5).set([-8, -30, 0], [8, -30, 0])
  c.animate((t) => {
    r.set(span(t, 0.2, 0.8))
    fire.set(0.9 + 0.2 * sin(tau * 6 * t))
  })
}

export default {
  sources: ["Kimya 10 · MEB ders kitabı · 1. tema, 1.1.1–1.1.2. Kimyasal Değişimin Göstergeleri ve Kimyasal Tepkime Türleri, s. 21–46"],
  parts: [
    ...closeup.parts,
    [1, "Gümüş iyonları", "Ag⁺", "Çökelme", "AgNO₃ çözeltisinden gelir.", "Çökelti oluşumu kimyasal değişimin göstergesidir."],
    [2, "Klorür iyonları", "Cl⁻", "Çökelme", "NaCl çözeltisinden gelir.", "Ag⁺ ile birleşerek suda çözünmeyen AgCl oluşturur."],
    [3, "Gümüş klorür", "AgCl(k)", "Çökelme", "Beyaz katı olarak kabın dibine çöker.", "Ag⁺(suda) + Cl⁻(suda) → AgCl(k)"],
    [4, "Seyirci iyonlar", "Na⁺ ve NO₃⁻", "Çökelme", "Tepkimeye katılmaz, çözeltide kalır.", "Net iyon denkleminde yazılmaz."],
    [5, "Çözelti", "Su", "Çökelme", "İki çözelti karıştırıldı.", "Çökelme tepkimeleri suyun arıtılmasında da kullanılır."],
    [6, "Çinko levha", "Zn", "Yükseltgenme–indirgenme", "Elektron vererek Zn²⁺ iyonu olarak çözünür: yükseltgenir.", "Zn → Zn²⁺ + 2e⁻"],
    [7, "Bakır", "Cu", "Yükseltgenme–indirgenme", "Cu²⁺ iyonları elektron alıp levha üzerinde bakır olarak birikir: indirgenir.", "Cu²⁺ + 2e⁻ → Cu"],
    [8, "Bakır(II) sülfat çözeltisi", "CuSO₄", "Yükseltgenme–indirgenme", "Cu²⁺ iyonları azaldıkça mavi renk açılır.", "Renk değişimi kimyasal değişimin göstergesidir."],
    [10, "Hidronyum iyonları", "H₃O⁺", "Asit–baz", "Asidin suda oluşturduğu iyonlardır.", "HCl + H₂O → H₃O⁺ + Cl⁻"],
    [11, "Hidroksit iyonları", "OH⁻", "Asit–baz", "Bazın suda oluşturduğu iyonlardır.", "NaOH(suda) → Na⁺ + OH⁻"],
    [12, "Su molekülleri", "H₂O", "Asit–baz", "H₃O⁺ ve OH⁻ birleşerek su oluşturur: nötrleşme.", "Belirteç rengi sarıdan yeşile döner; ortam nötr olur."],
    [13, "Metan", "CH₄", "Yanma", "Doğal gazın ana bileşenidir.", "Yanma tepkimeleri ısı ve ışık verir."],
    [14, "Oksijen", "O₂", "Yanma", "Yanmanın gerçekleşmesi için gereklidir.", "Oksijen yetersizse zehirli CO oluşur."],
    [15, "Ürünler", "CO₂ ve H₂O", "Yanma", "Karbon CO₂'ye, hidrojen suya dönüşür.", "CH₄ + 2 O₂ → CO₂ + 2 H₂O"],
    [16, "Alev", "Isı ve ışık", "Yanma", "Tepkime için gereken başlangıç enerjisini sağlar.", "Bir kez başlayan yanma kendi ısısıyla sürer."],
  ],
  views: [
    closeup.view,
    {
      name: "Çökelme",
      hash: "cokelme",
      labels: [1, 2, 3, 4, 5],
      hint: "İki çözeltiyi karıştır.",
      motion: "Zaman",
      eye: [0, 0.2, 1],
      samples: [0.6],
      draw: precipitation,
      caption: () => "AgNO₃(suda) + NaCl(suda) → AgCl(k) + Na⁺(suda) + NO₃⁻(suda)",
    },
    {
      name: "Yükseltgenme–indirgenme",
      hash: "redoks",
      labels: [6, 7, 8],
      hint: "Çinko levhayı bakır(II) sülfat çözeltisine daldır.",
      motion: "Zaman",
      eye: [0, 0.2, 1],
      samples: [0.7],
      draw: redox,
      caption: () => "Zn(k) + CuSO₄(suda) → ZnSO₄(suda) + Cu(k)",
    },
    {
      name: "Asit–baz",
      hash: "asit-baz",
      labels: [10, 11, 12],
      hint: "Asit çözeltisine baz ekle.",
      motion: "Zaman",
      eye: [0, 0.2, 1],
      samples: [0.5],
      draw: neutral,
      caption: () => "HCl(suda) + NaOH(suda) → NaCl(suda) + H₂O(s)",
    },
    {
      name: "Yanma",
      hash: "yanma",
      labels: [13, 14, 15, 16],
      hint: "Metanı yak.",
      motion: "Tepkime",
      eye: [0, 0, 1],
      samples: [1],
      draw: combustion,
      caption: (t) => (span(t, 0.2, 0.8) < 0.5 ? "CH₄ + 2 O₂" : "CO₂ + 2 H₂O + ısı"),
    },
  ],
}
