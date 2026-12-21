import { protonRelay as closeup } from "./lab/molecular.js"
import { glass, liquid, bulb, wire, cell, place, palette, seeded, bounce, sin, cos, show, span, num, sci } from "./lab/kit.js"
import { rearrange } from "./lab/react.js"
import { stamp } from "./lab/materials.js"
import * as T from "three"
const { rust, blue, ink, steel, green, red, plum, aqua, copper } = palette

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
// Ka = x² / (C − x). Her iki kapta da 75 asit birimi var.
const Ka = 1.8e-5, concentration = 0.1
const hydronium = (Math.sqrt(Ka ** 2 + 4 * Ka * concentration) - Ka) / 2
const fraction = hydronium / concentration
const powered = (t) => t >= 0.12
function strength(c) {
  const rand = seeded(7)
  for (const [x, ionized] of [[-24, 1], [24, fraction]]) {
    glass(c, 0, [x, -26, 0], 15, 30, blue)
    liquid(c, 0, [x, -26, 0], 14.4, 24, aqua)
    for (const side of [-1, 1]) c.box(8, [x + side * 8, -10, 0], [1.6, 26, 1.6], steel)
    const lamp = bulb(c, 9, [x + 7, 17, 0])
    cell(c, 15, [x - 8, 13, 0], [0, 0, Math.PI / 2], null, 10)
    wire(c, 0, [[x - 8, 3, 0], [x - 8, 8, 0]])
    wire(c, 0, [[x - 8, 19.2, 0], [x - 8, 21, 0], [x - 3, 21, 0]])
    const lever = c.tube(15, [[0, 0, 0], [4, 0, 0]], 0.48, copper)
    lever.position.set(x - 3, 21, 0)
    wire(c, 0, [[x + 1, 21, 0], [x + 1, 11, 0], [x + 5.6, 11, 0], lamp.path[0]])
    wire(c, 0, [lamp.path.at(-1), [x + 8, 3, 0]])
    const count = Math.round(75 * ionized)
    for (let i = 0; i < 75 + count; i++) {
      const acid = i >= 2 * count
      const positive = i % 2 === 0
      const id = acid ? 7 : positive ? 10 : ionized === 1 ? 6 : 16
      const color = acid ? rust : positive ? red : ionized === 1 ? green : plum
      const m = c.ball(id, [0, 0, 0], acid ? 1.03 : 0.91, color)
      const angle = rand() * 2 * Math.PI
      const phase = rand() * 20
      c.animate((t) => {
        const a = angle + t * (positive ? 1 : -1)
        const r = bounce(phase + 24 * t, 12.5)
        m.position.set(x + r * cos(a), -14 + bounce(phase * 7 + 32 * t, 10), r * sin(a))
      })
    }
    c.animate((t) => {
      lever.rotation.z = powered(t) ? 0 : 0.75
      lamp.set(powered(t) ? Math.sqrt(ionized) : 0)
    })
  }
}
// pH ölçeği: evrensel belirteç renkleri ve [H₃O⁺], [OH⁻] karşılaştırması.
const indicator = [0xc0392b, 0xd9472b, 0xe8632b, 0xef8a2f, 0xf4b13a, 0xf2d23f, 0xc8d84a, 0x7cbd52, 0x3f9f5a, 0x2f8a83, 0x2d70a6, 0x3557a8, 0x4b46a0, 0x5d3a91, 0x6b2f84]
const pH = (t) => Math.round(140 * t) / 10
const things = [
  [0, "akü asidi"],
  [1, "mide asidi"],
  [2, "limon suyu"],
  [3, "sirke"],
  [4, "domates"],
  [5, "kahve"],
  [6.6, "süt"],
  [7, "saf su"],
  [7.4, "kan"],
  [8, "deniz suyu"],
  [8.3, "yemek sodası"],
  [10, "sabun"],
  [11, "amonyak"],
  [12, "kireç suyu"],
  [13, "çamaşır suyu"],
  [14, "sud kostik"],
]
function scale(c) {
  indicator.forEach((color, i) => c.box(11, [-49 + i * 7, -10, 0], [6.6, 6, 6], color))
  // Her kutunun önünde kendi pH değeri yazar; açık renkli kutularda koyu, ötekilerde beyaz.
  for (let p = 0; p <= 14; p++) stamp(c, 0, String(p), [-49 + p * 7, -9.6, 3.15], 4.2, null, p > 1 && p < 10 ? "#253348" : "#ffffff")
  // Ölçek etiketi pH 0 kutusunun sol alt köşesinde durur; çizgisi raya, imlece ve sayılara değmez.
  // Hareketli imlecin etiketi yoktur: çizgisi ölçek boyunca giderken öteki çizgiyi keserdi.
  c.pin(11, [-51.6, -12.6, 3])
  const marker = place(c, [0, 0, 0])
  c.mesh(12, new T.ConeGeometry(2, 4, 3), ink, marker).rotation.z = Math.PI
  const h3o = c.box(13, [-20, 0, 0], [10, 1, 6], red)
  const oh = c.box(14, [20, 0, 0], [10, 1, 6], blue)
  c.box(0, [0, -2.2, 0], [100, 0.6, 6], steel)
  c.animate((t) => {
    const p = pH(t)
    marker.position.set(-49 + p * 7, -4, 0)
    // Çubuk boyu derişimin logaritmasıyla doğrusal değişir: −log[H₃O⁺] = pH
    h3o.scale.y = 1.2 + (14 - p) * 2
    h3o.position.y = -1.9 + h3o.scale.y / 2 + 0.1 + 8
    oh.scale.y = 1.2 + p * 2
    oh.position.y = -1.9 + oh.scale.y / 2 + 0.1 + 8
  })
}
// Saf su yalnız tam nötr noktada örnek gösterilir; yoksa "asidik, saf su" gibi çelişkili bir yazı çıkar.
// En yakın günlük örnek. Değer farklıysa örneğin kendi pH'ı da yazılır.
const near = (p) => {
  const [v, name] = things.filter(([v]) => p === 7 || v !== 7).reduce((a, b) => (Math.abs(b[0] - p) < Math.abs(a[0] - p) ? b : a))
  return Math.abs(v - p) < 0.05 ? name : name + " (pH ≈ " + num(v, v % 1 ? 1 : 0) + ")"
}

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
    [7, "Asetik asit molekülleri", "CH₃COOH", "Kuvvetli ve zayıf asit", "Çoğu iyonlaşmadan molekül olarak kalır.", "CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻ (yaklaşık %1,33)"],
    [8, "Elektrotlar", "İletkenlik deneyi", "Kuvvetli ve zayıf asit", "Çözeltideki iyonlar akımı taşır.", "Aynı derişimde kuvvetli asit daha iyi iletir."],
    [9, "Ampuller", "Işık şiddeti", "Kuvvetli ve zayıf asit", "Kuvvetli asitte parlak, zayıf asitte sönük yanar.", "Parlaklık, aynı gerilimde iletkenliği nitel olarak karşılaştırır."],
    [10, "Hidronyum iyonları", "H₃O⁺", "Kuvvetli ve zayıf asit", "Kuvvetli asitte çok, zayıf asitte az sayıdadır.", "Zayıf asitlerin pH'ı aynı derişimdeki kuvvetli asitten büyüktür."],
    [15, "Pil ve anahtar", "Gerilim kaynağı", "Kuvvetli ve zayıf asit", "Özdeş piller elektrotlar arasında gerilim sağlar.", "Anahtar kapanınca devreden akım geçer."],
    [16, "Asetat iyonu", "CH₃COO⁻", "Kuvvetli ve zayıf asit", "Asetik asit suya proton verince oluşur.", "75 asit molekülünden yaklaşık biri iyonlaşır."],
    [11, "pH ölçeği", "Evrensel belirteç", "pH", "25 °C’de pH 7 nötrdür. Daha düşük değerler asidik, yüksek değerler baziktir.", "pH = −log[H₃O⁺]"],
    [12, "İmleç", "Seçilen pH", "pH", "Kaydırıcıyla pH değerini değiştir.", "pH 1 birim azalınca [H₃O⁺] 10 kat artar."],
    [13, "[H₃O⁺] sütunu", "Asitlik", "pH", "pH küçüldükçe uzar.", "Boy log[H₃O⁺] ile doğrusal değişir: her pH birimi aynı boy farkını yapar."],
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
      labels: [6, 7, 8, 9, 10, 15, 16],
      hint: "0,1 M HCl ve 0,1 M CH₃COOH çözeltilerinin iletkenliğini karşılaştır.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.5],
      draw: strength,
      caption: (t) => (powered(t) ? "Anahtarlar kapalı" : "Anahtarlar açık") +
        " · 0,1 M HCl pH 1,0 · 0,1 M CH₃COOH pH ≈ " + num(-Math.log10(hydronium), 1) +
        " · İyonlaşma %" + num(100 * fraction, 2),
    },
    {
      name: "pH",
      hash: "ph",
      labels: [11, 13, 14],
      hint: "pH değerini değiştir.",
      motion: "pH",
      eye: [0, 0.1, 1],
      samples: [0, 1],
      draw: scale,
      caption: (t) => {
        const p = pH(t)
        const tag = p < 7 ? "asidik" : p > 7 ? "bazik" : "nötr"
        return "pH = " + num(p, 1) + " (" + tag + ") · örnek: " + near(p) + " · [H₃O⁺] ≈ " + (p ? sci(10 ** -p, 1) : "1,0") + " M"
      },
    },
  ],
}
