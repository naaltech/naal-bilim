import { calorimeter as closeup } from "./lab/bench.js"
import { glass, liquid, flame, thermometer, compound, fixedArrow, arrow, place, palette, seeded, bounce, loop, mix, ease, span, clamp, sin, cos, tau, num, int, show } from "./lab/kit.js"
import { energy } from "./lab/energy.js"
const { rust, blue, gold, ink, steel, aqua, white, green, sky, cream, red, plum, iris, jade } = palette

// Sol tarafta deney düzeneği, sağda enerji diyagramı.
function diagram(c, a, b, p, color) {
  const g = energy(c, 4, [2, -22, 0], 48, 44)
  const { E } = g.curve(5, a, b, p, color)
  g.level(0, a, 0, 0.3)
  g.level(0, b, 0.7, 1)
  fixedArrow(c, 6, g.at(0.92, a), g.at(0.92, b), rust, 0.45)
  fixedArrow(c, 7, g.at(0.3, a), g.at(0.3, p), plum, 0.4)
  g.level(0, p, 0.3, 0.5)
  const dot = g.dot(8, ink, 1.8)
  return (t) => dot.move(t, E(t))
}
// Ekzotermik: metan yanarken açığa çıkan ısı suyu ısıtır.
function exo(c) {
  const move = diagram(c, 0.68, 0.18, 0.92, red)
  glass(c, 1, [-28, -6, 0], 9, 20, blue)
  liquid(c, 1, [-28, -6, 0], 8.6, 15, aqua)
  c.box(0, [-28, -7, 0], [22, 1, 22], steel)
  const fire = flame(c, 2, [-28, -20, 0])
  c.tube(0, [[-28, -22, 0], [-28, -26, 0]], 1, steel)
  const th = thermometer(c, 3, [-22, -4, 4], 26)
  c.animate((t) => {
    move(t)
    fire.set(0.9 + 0.15 * sin(tau * 8 * t))
    th.set(0.25 + 0.6 * ease(t))
  })
}
// Endotermik: amonyum nitrat suda çözünürken ortamdan ısı alır (soğuk kompres).
function endo(c) {
  const move = diagram(c, 0.22, 0.58, 0.85, blue)
  glass(c, 1, [-28, -22, 0], 10, 24, blue)
  liquid(c, 1, [-28, -22, 0], 9.6, 18, aqua)
  const rand = seeded(6)
  const grains = loop(20, () => ({ p: [rand() * 2 - 1, rand(), rand()], m: c.box(14, [0, 0, 0], [1.6, 1.6, 1.6], white, [rand(), rand(), 0]) }))
  const th = thermometer(c, 3, [-22, -18, 4], 26)
  c.animate((t) => {
    move(t)
    grains.forEach(({ p, m }, i) => {
      const k = span(t, (i / 20) * 0.6, (i / 20) * 0.6 + 0.3)
      m.position.set(-28 + p[0] * 7, -21 + p[1] * 14 * k + 0.8, 2 + p[2] * 5)
      show(m, k < 1, 1 - 0.6 * k)
    })
    th.set(0.55 - 0.35 * ease(t))
  })
}
// Hess yasası: C + O₂ → CO₂ tek adımda veya CO üzerinden iki adımda; toplam ΔH aynıdır.
const levels = [
  [0, "C + O₂"],
  [-110.5, "CO + ½O₂"],
  [-393.5, "CO₂"],
]
const y = (H) => 20 + (H / 393.5) * 44
function hess(c) {
  levels.forEach(([H], i) => c.box(9 + i, [0, y(H), 0], [i === 1 ? 26 : 60, 1.4, 4], i === 1 ? gold : steel, null, null))
  // Konumlar: tek adım solda, iki adım sağda.
  const direct = arrow(c, 12, rust, 0.6)
  const one = arrow(c, 13, gold, 0.55)
  const two = arrow(c, 13, gold, 0.55)
  // Seviyelerdeki moleküller
  compound(c, 9, "O2", [-14, y(0) + 6, 0], 0.5)
  c.ball(9, [-22, y(0) + 6, 0], 1.7, 0x4a505e)
  compound(c, 11, "CO2", [0, y(-393.5) - 6, 0], 0.5)
  const co = place(c, [4, y(-110.5) + 5, 0], 0.5)
  c.ball(10, [-2.9, 0, 0], 3.4, 0x4a505e, null, co)
  c.ball(10, [2.9, 0, 0], 3.2, red, null, co)
  c.animate((t) => {
    direct.set([-22, y(0) - 1, 0], [-22, mix(y(0) - 1, y(-393.5) + 1, ease(span(t, 0, 0.4))), 0], t > 0.01 ? 1 : 0)
    one.set([18, y(0) - 1, 0], [18, mix(y(0) - 1, y(-110.5) + 1, ease(span(t, 0.4, 0.65))), 0], t > 0.41 ? 1 : 0)
    two.set([18, y(-110.5) - 1, 0], [18, mix(y(-110.5) - 1, y(-393.5) + 1, ease(span(t, 0.65, 0.95))), 0], t > 0.66 ? 1 : 0)
  })
}

export default {
  sources: ["Kimya 11 · MEB ders kitabı · 1. tema, 1.1.1–1.1.4. Tepkimelerde Isı Değişimi, Oluşum Entalpisi, Bağ Enerjileri ve Hess Yasası, s. 15–47"],
  parts: [
    ...closeup.parts,
    [1, "Beher", "Su", "Ekzotermik tepkime", "Tepkimenin ortamla alışverişi yaptığı ısıyı gösterir.", "Isı, sıcaklık farkı nedeniyle aktarılan enerjidir."],
    [2, "Bek alevi", "CH₄ yanması", "Ekzotermik tepkime", "Metan yanarken ısı açığa çıkar.", "CH₄ + 2 O₂ → CO₂ + 2 H₂O  ΔH = −890 kJ"],
    [3, "Termometre", "Ortam sıcaklığı", "Ekzotermik tepkime", "Ekzotermik tepkimede ortamın sıcaklığı artar, endotermikte azalır.", "Kalorimetre kabı tepkime ısısını ölçer."],
    [4, "Enerji diyagramı", "Potansiyel enerji", "Ekzotermik tepkime", "Yatay eksen tepkimenin ilerleyişini, dikey eksen potansiyel enerjiyi gösterir.", "Tepe noktası aktifleşmiş komplekstir."],
    [5, "Ekzotermik eğri", "ΔH < 0", "Ekzotermik tepkime", "Ürünlerin enerjisi tepkenlerinkinden düşüktür.", "Yanma, nötrleşme ve donma ekzotermiktir."],
    [6, "Entalpi değişimi", "ΔH = H(ürünler) − H(tepkenler)", "Ekzotermik tepkime", "Ok aşağıyı gösteriyorsa ısı açığa çıkar.", "ΔH tepkimenin yönüne ve madde miktarına bağlıdır."],
    [7, "Aktifleşme enerjisi", "Ea", "Ekzotermik tepkime", "Tepkimenin başlaması için aşılması gereken enerji engelidir.", "Ekzotermik tepkimeler de başlamak için enerji ister: kibrit çakmak gibi."],
    [8, "Tepkime ilerleyişi", "Konum", "Ekzotermik tepkime", "Kaydırıcı tepkimenin hangi aşamada olduğunu gösterir.", "Tepkenler → aktifleşmiş kompleks → ürünler"],
    [14, "Amonyum nitrat", "NH₄NO₃", "Endotermik tepkime", "Suda çözünürken ortamdan ısı alır.", "NH₄NO₃(k) → NH₄⁺(suda) + NO₃⁻(suda)  ΔH = +25,7 kJ"],
    [9, "Tepkenler", "C(k) + O₂(g)", "Hess yasası", "Elementlerin standart oluşum entalpisi sıfır kabul edilir.", "ΔH°ol(element) = 0"],
    [10, "Ara ürün", "CO(g)", "Hess yasası", "Karbon önce karbon monoksite yanabilir.", "C + ½O₂ → CO  ΔH = −110,5 kJ"],
    [11, "Ürün", "CO₂(g)", "Hess yasası", "Her iki yolun sonunda da aynı ürün oluşur.", "CO + ½O₂ → CO₂  ΔH = −283 kJ"],
    [12, "Tek adım", "ΔH = −393,5 kJ", "Hess yasası", "Karbon doğrudan CO₂'ye yanar.", "C + O₂ → CO₂"],
    [13, "İki adım", "−110,5 + (−283)", "Hess yasası", "Adımların entalpileri toplanınca aynı sonuç bulunur.", "Entalpi hâl fonksiyonudur: yoldan bağımsızdır."],
  ],
  views: [
    closeup.view,
    {
      name: "Ekzotermik tepkime",
      hash: "ekzotermik",
      labels: [1, 2, 3, 5, 6, 7, 8],
      hint: "Tepkimeyi ilerlet.",
      motion: "Tepkime",
      eye: [0, 0.05, 1],
      samples: [0.5],
      draw: exo,
      caption: (t) => (t < 0.5 ? "Tepkenler aktifleşme enerjisi engelini aşıyor." : "Isı açığa çıktı: ΔH = −890 kJ/mol. Ortam ısındı."),
    },
    {
      name: "Endotermik tepkime",
      hash: "endotermik",
      labels: [14, 1, 3, 4, 6, 7],
      hint: "Amonyum nitratı suda çöz.",
      motion: "Tepkime",
      eye: [0, 0.05, 1],
      samples: [0.5],
      draw: endo,
      caption: (t) => (t < 0.5 ? "Çözünme başlıyor." : "Isı ortamdan alındı: ΔH = +25,7 kJ/mol. Su soğudu."),
    },
    {
      name: "Hess yasası",
      hash: "hess",
      labels: [9, 10, 11, 12, 13],
      hint: "İki yolu karşılaştır.",
      motion: "Adımlar",
      eye: [0, 0, 1],
      samples: [1],
      draw: hess,
      caption: (t) => (t < 0.4 ? "Tek adım: ΔH = −393,5 kJ" : t < 0.65 ? "1. adım: ΔH₁ = −110,5 kJ" : "ΔH₁ + ΔH₂ = −110,5 + (−283) = −393,5 kJ"),
    },
  ],
}
