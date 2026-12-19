import { protonRelay as closeup } from "./lab/molecular.js"
import { glass, liquid, bulb, wire, compound, molecule, atom, place, palette, seeded, bounce, mix, ease, span, clamp, sin, cos, tau, loop, num, int, power, show, tint } from "./lab/kit.js"
import { rearrange } from "./lab/react.js"
import * as T from "three"
const { rust, blue, gold, ink, steel, green, red, plum, sky, white, aqua, cream, lime, iris, copper } = palette

// Suyun otoiyonlaşması: H₂O + H₂O ⇌ H₃O⁺ + OH⁻
function auto(c) {
  const r = rearrange(
    c,
    [
      ["O", [-9, 0, 0], [-10, 0, 0], 1],
      ["H", [-13.6, -3.6, 0], [-14.6, -3.6, 0], 1],
      ["H", [-13.6, 3.6, 0], [-14.6, 3.6, 0], 1],
      ["O", [9, 0, 0], [12, 0, 0], 2],
      ["H", [3.4, 0, 0], [-4.2, 0, 0], 3],
      ["H", [12.6, -3.6, 0], [15.6, -3.6, 0], 2],
    ],
    [[0, 1], [0, 2], [3, 4], [3, 5]],
    [[0, 1], [0, 2], [0, 4], [3, 5]],
    null,
    [0, 0],
  )
  const plus = c.ring(4, [-10, 9, 0], 1.6, 0.4, red)
  const minus = c.box(5, [13, 9, 0], [3, 0.7, 0.7], blue)
  c.animate((t) => {
    // İleri ve geri: proton gider, sonra geri döner.
    const k = t < 0.5 ? span(t, 0.1, 0.4) : 1 - span(t, 0.6, 0.9)
    r.set(k)
    show(plus, k > 0.65, 1)
    show(minus, k > 0.65, 1)
  })
}
// Kuvvetli asit tamamen, zayıf asit çok az iyonlaşır. Çözeltinin iletkenliği iyon sayısına bağlıdır.
function strength(c) {
  const rand = seeded(7)
  const rigs = [
    [-24, 6, 1],
    [24, 7, 0.12],
  ].map(([x, id, ionized]) => {
    glass(c, 0, [x, -26, 0], 15, 30, blue)
    liquid(c, 0, [x, -26, 0], 14.4, 24, aqua)
    // Elektrotlar ve ampul
    c.box(8, [x - 6, -10, 3], [1.6, 26, 1.6], steel)
    c.box(8, [x + 6, -10, 3], [1.6, 26, 1.6], steel)
    wire(c, 0, [[x - 6, 3, 3], [x - 6, 14, 3], [x - 3, 14, 3]])
    wire(c, 0, [[x + 6, 3, 3], [x + 6, 14, 3], [x + 3, 14, 3]])
    const light = bulb(c, 9, [x, 17, 3])
    const n = 8
    const ions = loop(n, (u, i) => {
      const p = [rand() * 2 - 1, rand() * 2 - 1, rand()]
      const split = i < Math.round(n * ionized) || ionized === 1
      return { p, split, h: c.ball(10, [0, 0, 0], 1.3, red), a: c.ball(id, [0, 0, 0], split ? 2 : 1.5, split ? green : rust), whole: split ? null : molecule(c, 7, [["C", 0, 0, 0], ["C", 3.4, 0, 0], ["O", 5.6, 2.6, 0], ["O", 5.6, -2.6, 0], ["H", 8.4, -2.6, 0]], [[0, 1], [1, 2, 2], [1, 3], [3, 4]], [0, 0, 0], 0.4).group }
    })
    return { x, light, ions, ionized }
  })
  c.animate((t) =>
    rigs.forEach(({ x, light, ions, ionized }) => {
      light.set(ionized * (0.6 + 0.4 * ease(span(t, 0, 0.3))))
      ions.forEach(({ p, split, h, a, whole }, i) => {
        const q = [x + bounce(p[0] * 10 + 30 * t * cos(i), 11), -13 + bounce(p[1] * 9 + 30 * t * sin(i * 1.3), 10), 2 + p[2] * 6]
        if (split) {
          h.position.set(q[0] - 3, q[1] + 2, q[2])
          a.position.set(q[0] + 2, q[1] - 2, q[2])
        } else {
          whole.position.set(...q)
          whole.rotation.z = i + tau * t
          show(h, false)
          show(a, false)
        }
      })
    }),
  )
}
// pH ölçeği: evrensel belirteç renkleri ve [H₃O⁺], [OH⁻] karşılaştırması.
const indicator = [0xc0392b, 0xd9472b, 0xe8632b, 0xef8a2f, 0xf4b13a, 0xf2d23f, 0xc8d84a, 0x7cbd52, 0x3f9f5a, 0x2f8a83, 0x2d70a6, 0x3557a8, 0x4b46a0, 0x5d3a91, 0x6b2f84]
const pH = (t) => 14 * t
const things = [
  [1, "mide asidi"],
  [2, "limon suyu"],
  [3, "sirke"],
  [4, "domates"],
  [5, "kahve"],
  [6, "süt"],
  [7, "saf su"],
  [7.4, "kan"],
  [8, "deniz suyu"],
  [9, "karbonatlı su"],
  [10, "sabun"],
  [11, "amonyak"],
  [12, "kireç suyu"],
  [13, "çamaşır suyu"],
  [14, "sud kostik"],
]
function scale(c) {
  indicator.forEach((color, i) => c.box(11, [-49 + i * 7, -10, 0], [6.6, 6, 6], color))
  const marker = place(c, [0, 0, 0])
  c.mesh(12, new T.ConeGeometry(2, 4, 3), ink, marker).rotation.z = Math.PI
  const h3o = c.box(13, [-20, 0, 0], [10, 1, 6], red)
  const oh = c.box(14, [20, 0, 0], [10, 1, 6], blue)
  c.box(0, [0, -2.2, 0], [100, 0.6, 6], steel)
  c.animate((t) => {
    const p = pH(t)
    marker.position.set(-49 + p * 7, -4, 0)
    // Çubuk boyu derişimin logaritmasıyla orantılı: −log[H₃O⁺] = pH
    h3o.scale.y = 1.2 + (14 - p) * 2
    h3o.position.y = -1.9 + h3o.scale.y / 2 + 0.1 + 8
    oh.scale.y = 1.2 + p * 2
    oh.position.y = -1.9 + oh.scale.y / 2 + 0.1 + 8
  })
}
const near = (p) => things.reduce((a, b) => (Math.abs(b[0] - p) < Math.abs(a[0] - p) ? b : a))[1]

export default {
  sources: ["Kimya 11 · MEB ders kitabı · 2. tema, 2.2.1–2.2.4. Suyun Otoiyonizasyonu, Asit–Baz Tanımları, Kuvvetli ve Zayıf Asit–Bazlar, pH, s. 179–218"],
  parts: [
    ...closeup.parts,
    [1, "Hidronyum iyonu", "H₃O⁺", "Otoiyonizasyon", "Proton alan su molekülü.", "Arrhenius: asitler suda H₃O⁺ derişimini artırır."],
    [2, "Hidroksit iyonu", "OH⁻", "Otoiyonizasyon", "Proton veren su molekülü.", "Bazlar suda OH⁻ derişimini artırır."],
    [3, "Proton", "H⁺", "Otoiyonizasyon", "Bir su molekülünden diğerine aktarılır.", "Brønsted–Lowry: asit proton verir, baz proton alır."],
    [4, "Pozitif yük", "+", "Otoiyonizasyon", "H₃O⁺ iyonunun yükü.", "25 °C'de [H₃O⁺] = [OH⁻] = 1 × 10⁻⁷ M"],
    [5, "Negatif yük", "−", "Otoiyonizasyon", "OH⁻ iyonunun yükü.", "Kw = [H₃O⁺][OH⁻] = 1 × 10⁻¹⁴"],
    [6, "Klorür iyonları", "Cl⁻", "Kuvvetli ve zayıf asit", "HCl suda tamamen iyonlaşır.", "HCl + H₂O → H₃O⁺ + Cl⁻"],
    [7, "Asetik asit molekülleri", "CH₃COOH", "Kuvvetli ve zayıf asit", "Çoğu iyonlaşmadan molekül olarak kalır.", "CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻ (yaklaşık %1)"],
    [8, "Elektrotlar", "İletkenlik deneyi", "Kuvvetli ve zayıf asit", "Çözeltideki iyonlar akımı taşır.", "Aynı derişimde kuvvetli asit daha iyi iletir."],
    [9, "Ampuller", "Işık şiddeti", "Kuvvetli ve zayıf asit", "Kuvvetli asitte parlak, zayıf asitte sönük yanar.", "Işık şiddeti iyon derişimini gösterir."],
    [10, "Hidronyum iyonları", "H₃O⁺", "Kuvvetli ve zayıf asit", "Kuvvetli asitte çok, zayıf asitte az sayıdadır.", "Zayıf asitlerin pH'ı aynı derişimdeki kuvvetli asitten büyüktür."],
    [11, "pH ölçeği", "Evrensel belirteç", "pH", "0–7 asidik, 7 nötr, 7–14 baziktir.", "pH = −log[H₃O⁺]"],
    [12, "Gösterge", "Seçilen pH", "pH", "Kaydırıcıyla pH değerini değiştir.", "pH 1 birim azalınca [H₃O⁺] 10 kat artar."],
    [13, "[H₃O⁺] sütunu", "Asitlik", "pH", "pH küçüldükçe uzar.", "Sütun boyu derişimin logaritmasıyla orantılıdır."],
    [14, "[OH⁻] sütunu", "Bazlık", "pH", "pH büyüdükçe uzar.", "25 °C'de pH + pOH = 14"],
  ],
  views: [
    closeup.view,
    {
      name: "Otoiyonizasyon",
      hash: "otoiyonizasyon",
      labels: [1, 2, 3, 4, 5],
      hint: "Protonun aktarılmasını izle.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.5],
      draw: auto,
      caption: (t) => (t > 0.3 && t < 0.7 ? "H₂O + H₂O ⇌ H₃O⁺ + OH⁻ · Kw = 1 × 10⁻¹⁴ (25 °C)" : "Saf suda moleküllerin çok azı iyonlaşır."),
    },
    {
      name: "Kuvvetli ve zayıf asit",
      hash: "kuvvet",
      labels: [6, 7, 8, 9, 10],
      hint: "0,1 M HCl ve 0,1 M CH₃COOH çözeltilerinin iletkenliğini karşılaştır.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.5],
      draw: strength,
      caption: () => "0,1 M HCl: pH = 1,0 · 0,1 M CH₃COOH: pH ≈ 2,9",
    },
    {
      name: "pH",
      hash: "ph",
      labels: [11, 12, 13, 14],
      hint: "pH değerini değiştir.",
      motion: "pH",
      eye: [0, 0.1, 1],
      samples: [0, 1],
      draw: scale,
      caption: (t) => {
        const p = pH(t)
        const tag = p < 6.95 ? "asidik" : p > 7.05 ? "bazik" : "nötr"
        return "pH = " + num(p, 1) + " (" + tag + ", " + near(p) + ") · [H₃O⁺] = 10" + power(-Math.round(p)) + " M"
      },
    },
  ],
}
