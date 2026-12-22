import { show as present } from "./biyoloji/forms.js"
import { atmosphere as closeup } from "./lab/environment.js"
import { arrow, compound, atom, thermometer, place, palette, seeded, mix, ease, sin, tau, PI, loop, show, sheet, num } from "./lab/kit.js"
const { rust, blue, gold, steel, green, cream, red, plum, brown } = palette

// Altı kez aynı klor atomu kullanılır. Her adımda O₃ + O → 2 O₂.
const cycles = 6
function ozoneState(t) {
  const index = Math.min(cycles - 1, Math.floor(t * cycles))
  const phase = t * cycles - index
  return { index, phase, broken: index + Number(phase >= 0.35), bound: phase >= 0.35 && phase < 0.8 }
}
function ozone(c) {
  const x = (i) => -35 + i * 14
  const sites = loop(cycles, (_, i) => {
    const p = x(i)
    compound(c, 1, "O3", [p, 1, 0], 0.6)
    return {
      ozone: compound(c, 1, "O3", [p, 14, 0], 0.6).group,
      oxygen: atom(c, 14, "O", [p, 28, 0], 0.6),
      first: compound(c, 4, "O2", [p, 14, 0], 0.6).group,
      second: compound(c, 4, "O2", [p, 28, 0], 0.6).group,
    }
  })
  const cl = atom(c, 3, "Cl", [0, 0, 0], 0.7)
  const boundO = atom(c, 15, "O", [0, 0, 0], 0.6)
  const uv = loop(4, (u, i) => ({ x: -36 + i * 22, a: arrow(c, 2, plum, 0.5) }))
  c.box(0, [0, -12, 0], [100, 2, 16], green)
  c.animate((t) => {
    const { index, phase, broken, bound } = ozoneState(t)
    sites.forEach(({ ozone, oxygen, first, second }, i) => {
      const done = i < index || (i === index && phase >= 0.8)
      present(ozone, i >= broken)
      present(first, i < broken)
      present(oxygen, !done)
      present(second, done)
    })
    const approach = ease(phase / 0.35)
    const y = 14 + 14 * ease((phase - 0.35) / 0.45)
    const exit = ease((phase - 0.8) / 0.2)
    cl.position.set(x(index) - 7 + 4.8 * approach + 9.2 * exit, y + 7 * (1 - approach - exit), 6)
    boundO.position.set(x(index) + 2.2, y, 6)
    present(boundO, bound)
    uv.forEach(({ x, a }) => a.set([x + 6, 44, -4], [x, mix(38, 1, (t * 3) % 1), -4]))
  })
}
// Sera etkisi: Atmosfer kızılötesi ışınımı soğurur ve her iki yönde yayar.
const ppm = (t) => mix(280, 560, t)
function greenhouse(c) {
  c.mesh(8, sheet(12, 4, (u, v) => [(u - 0.5) * 100, -20 - 4 * sin(u * PI) * 0, (v - 0.5) * 30]), green)
  c.ball(0, [-48, 44, 0], 6, gold)
  const sun = loop(3, (u, i) => arrow(c, 5, gold, 0.5))
  const rand = seeded(13)
  const gases = loop(16, (u, i) => ({ i, g: compound(c, 7, "CO2", [-42 + (i % 8) * 12 + rand() * 4, 14 + Math.floor(i / 8) * 8, (rand() - 0.5) * 8], 0.5).group }))
  const ir = loop(6, (u, i) => ({ x: -30 + i * 12, up: arrow(c, 6, red, 0.45), back: arrow(c, 6, rust, 0.35), emitted: arrow(c, 6, rust, 0.35) }))
  const th = thermometer(c, 9, [46, -18, 6], 30)
  c.animate((t) => {
    const n = Math.round(mix(8, 16, t))
    gases.forEach(({ i, g }) => {
      show(g, i < n, 0.5)
      g.rotation.y = tau * t + i
    })
    sun.forEach((a, i) => a.set([-44 + i * 4, 38, 0], [-20 + i * 14, -18, 0]))
    const trapped = Math.round(mix(2, 5, t))
    ir.forEach(({ x, up, back, emitted }, i) => {
      const caught = i < trapped
      up.set([x, -18, 4], [x + 3, caught ? 10 : 40, 4])
      back.set([x + 4, 13, 4], [x + 9, -16, 4], caught ? 1 : 0)
      emitted.set([x + 4, 15, 4], [x + 9, 40, 4], caught ? 1 : 0)
    })
    th.set(0.4 + 0.25 * t)
  })
}
// Asit yağmuru: Atmosferdeki yükseltgenme ürünleri yağışın asitliğini artırır.
function acidRain(c) {
  c.box(0, [0, -22, 0], [110, 2, 30], brown)
  const factory = place(c, [-38, -21, 0])
  c.box(10, [0, 6, 0], [18, 12, 12], steel, null, factory)
  c.box(10, [6, 20, 0], [4, 18, 4], rust, null, factory)
  const rand = seeded(7)
  const smoke = loop(10, (u, i) => ({ f: u, g: compound(c, 11, "SO2", [0, 0, 0], 0.45).group }))
  const cloud = c.ball(0, [10, 26, 0], [26, 6, 10], 0xc8cdd3)
  const drops = loop(24, () => ({ x: rand() * 36 - 6, f: rand(), m: c.ball(12, [0, 0, 0], [0.6, 1.2, 0.6], blue) }))
  const statue = place(c, [26, -21, 0])
  c.box(13, [0, 2, 0], [10, 4, 10], cream, null, statue)
  const body = c.ball(13, [0, 12, 0], [4, 8, 4], cream, null, statue)
  const head = c.ball(13, [0, 23, 0], 3.2, cream, null, statue)
  c.animate((t) => {
    smoke.forEach(({ f, g }, i) => {
      const u = (f + t * 2) % 1
      g.position.set(-32 + 44 * u, 2 + 22 * u + 2 * sin(i), (i % 3) - 1)
      g.rotation.z = tau * u
    })
    drops.forEach(({ x, f, m }) => {
      const u = (f + t * 4) % 1
      m.position.set(x, 22 - 42 * u, (f - 0.5) * 10)
    })
    const wear = ease(t)
    body.scale.set(4 - 1.4 * wear, 8 - 1.2 * wear, 4 - 1.4 * wear)
    head.scale.setScalar(3.2 - 1 * wear)
    head.position.y = 23 - 2.2 * wear
    cloud.scale.x = 26 + 4 * sin(tau * t)
  })
}

export default {
  sources: [
    "Kimya 10 · MEB ders kitabı · 3. tema, 3.1.2. Atmosferdeki Tepkimeler ve Küresel Sorunlar, s. 243–251",
    ["BM · Paris Anlaşması, madde 2", "https://unfccc.int/sites/default/files/english_paris_agreement.pdf"],
  ],
  parts: [
    ...closeup.parts,
    [1, "Ozon molekülleri", "O₃", "Ozon tabakası", "Stratosferde Güneş'ten gelen zararlı morötesi ışınları soğurur.", "O₃ + UV → O₂ + O"],
    [2, "Morötesi ışınlar", "UV", "Ozon tabakası", "Deri kanseri ve göz hastalıklarına yol açabilir.", "Ozon tabakası UV-B ışınlarının çoğunu tutar."],
    [3, "Klor atomu", "Cl", "Ozon tabakası", "CFC moleküllerinden kopar; ozonu parçalar ve yeniden serbest kalır.", "Cl + O₃ → ClO + O₂; ClO + O → Cl + O₂. Tek bir Cl atomu binlerce ozonu parçalayabilir."],
    [4, "Oksijen molekülleri", "O₂", "Ozon tabakası", "Parçalanan ozondan oluşur.", "Montreal Protokolü (1987) CFC üretim ve tüketiminin aşamalı olarak durdurulmasını öngördü."],
    [14, "Atomik oksijen", "O", "Ozon tabakası", "ClO ile birleşince O₂ oluşur ve klor serbest kalır.", "Klor döngüsünün net tepkimesi O₃ + O → 2 O₂."],
    [15, "Klor monoksit", "ClO", "Ozon tabakası", "Klorun ozondan aldığı oksijenle oluşturduğu ara üründür.", "Yeşil klora bağlı kırmızı atomu izle."],
    [5, "Güneş ışınları", "Görünür ışık", "Sera etkisi", "Atmosferden geçerek yeryüzünü ısıtır.", "Yeryüzünün ortalama sıcaklığı sera etkisi sayesinde yaklaşık 15 °C'dir."],
    [6, "Kızılötesi ışınlar", "Isı ışıması", "Sera etkisi", "Sera gazları yeryüzünden gelen kızılötesi ışınımın bir bölümünü soğurur. Atmosfer hem yere hem uzaya ışınım yayar.", "Sera gazları: CO₂, CH₄, N₂O ve su buharı."],
    [7, "Karbon dioksit", "CO₂", "Sera etkisi", "Fosil yakıtların yanmasıyla atmosferdeki miktarı artar.", "Sanayi devriminden önce 280 ppm olan CO₂ derişimi 420 ppm'i aştı."],
    [8, "Yeryüzü", "Kara ve deniz", "Sera etkisi", "Güneş ışınlarını soğurup ısınır.", "Küresel ısınma buzulları eritir, deniz seviyesini yükseltir."],
    [9, "Termometre", "Ortalama sıcaklık", "Sera etkisi", "Bu örnek hesapta CO₂ iki katına çıktığında denge sıcaklığı 3 °C artar. Oklar yalnız yönleri gösterir.", "Paris Anlaşması küresel ısınmayı sanayi öncesine göre 2 °C'nin oldukça altında tutmayı ve 1,5 °C ile sınırlamaya çalışmayı hedefler."],
    [10, "Fabrika", "Fosil yakıt", "Asit yağmuru", "Kükürt içeren kömür yakıldığında SO₂ açığa çıkar.", "S + O₂ → SO₂"],
    [11, "Kükürt dioksit", "SO₂", "Asit yağmuru", "Havada SO₃'e yükseltgenir ve su ile sülfürik asit oluşturur.", "SO₃ + H₂O → H₂SO₄. Azot oksitler de nitrik asit oluşturur."],
    [12, "Asit yağmuru", "pH < 5,6", "Asit yağmuru", "Ormanlara, göllere ve yapılara zarar verir.", "Normal yağmur suyu da CO₂ nedeniyle hafif asidiktir (pH ≈ 5,6)."],
    [13, "Mermer heykel", "CaCO₃", "Asit yağmuru", "Asit, kireç taşını çözerek aşındırır.", "CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂"],
  ],
  views: [
    closeup.view,
    {
      name: "Ozon tabakası",
      hash: "ozon",
      labels: [1, 2, 3, 4, 14, 15],
      inspectAt: { 4: 0.1, 14: 0, 15: 0.1 },
      hint: "Klor atomunun yolunu izle.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.55],
      draw: ozone,
      caption: (t) => {
        const { phase, broken, bound } = ozoneState(t)
        const step = bound ? "Cl + O₃ → ClO + O₂" : phase >= 0.8 ? "ClO + O → Cl + O₂" : "Cl ozona yaklaşıyor."
        return step + " · Parçalanan O₃ sayısı " + broken + " · Toplam 42 oksijen atomu"
      },
    },
    {
      name: "Sera etkisi",
      hash: "sera",
      labels: [5, 6, 7, 8, 9],
      hint: "Atmosferdeki CO₂ miktarını artır.",
      motion: "CO₂ derişimi",
      eye: [0, 0.15, 1],
      samples: [0.6],
      draw: greenhouse,
      caption: (t) => "CO₂: " + Math.round(ppm(t)) + " ppm · Örnek denge sıcaklığı (iki kat CO₂ için +3 °C) ≈ " + num(13.8 + 3 * Math.log2(ppm(t) / 280), 1) + " °C",
    },
    {
      name: "Asit yağmuru",
      hash: "asit",
      labels: [10, 11, 12, 13],
      hint: "Yıllar geçtikçe heykelin aşınmasını izle.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.6],
      draw: acidRain,
      caption: () => "SO₂ ve azot oksitleri atmosferde yükseltgenerek asit oluşumuna katkıda bulunur. Asitli yağış mermeri aşındırır.",
    },
  ],
}
