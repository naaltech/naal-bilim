import { crystals as closeup } from "./lab/bench.js"
import { stamp } from "./lab/materials.js"
import { glass, liquid, cylinder, flame, chart, place, palette, seeded, bounce, ease, span, mix, clamp, sin, cos, tau, loop, show, num, int } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, aqua, white, green, iris, sky, cream, red, plum } = palette

// Çözünürlük (g / 100 g su). KNO₃ ve NaCl ders kitabındaki tablolardan.
const kno3 = [13.3, 20.9, 31.6, 45.8, 63.9, 85.5, 110, 138, 169, 202, 246]
const nacl = [35.7, 35.8, 36, 36.3, 36.6, 37, 37.3, 37.8, 38.4, 39, 39.8]
const at = (table, T) => {
  const x = clamp(T / 10, 0, 10)
  const i = Math.min(9, Math.floor(x))
  return mix(table[i], table[i + 1], x - i)
}
const temp = (t) => 100 * t
const added = 100 // 100 g suya 100 g KNO₃
// Altyazıda bir ondalıkla 0,0 g'a yuvarlanan katı yok sayılır.
const undissolved = (t) => Math.max(0, added - at(kno3, temp(t)))
// 0 °C'deki en büyük yığının yüksekliği (silindirin boy ölçeği): 86,7 g → 8,67 birim.
const pileHeight = (undissolved(0) / added) * 10
function curve(c) {
  glass(c, 3, [-34, -20, 0], 13, 30, blue)
  liquid(c, 3, [-34, -20, 0], 12.4, 22, aqua)
  const pile = cylinder(c, 4, [-34, -20, 2], 9, 1, white, null, 24, 3)
  const fire = flame(c, 5, [-34, -30, 0])
  const g = chart(c, 0, [-10, -22, 0], 58, 44, ink, null, { rows: [50, 100, 150, 200, 250].map((m) => m / 250) })
  g.plot(1, (u) => at(kno3, 100 * u) / 250, rust, 0.5, 100)
  g.plot(2, (u) => at(nacl, 100 * u) / 250, blue, 0.5, 100)
  // NaCl etiketi eğrinin sağ yanına bağlanır; masaüstünde çizgisi eğri boyunca uzanmaz.
  c.pin(2, g.at(0.85, at(nacl, 85) / 250))
  // 100 g çizgisi
  g.plot(0, () => added / 250, ink, 0.2, 2)
  for (const [text, u] of [["0", 0], ["50", 0.5], ["100", 1]]) stamp(c, 0, text, g.at(u, -0.1), 4.6)
  for (const v of [100, 200]) stamp(c, 0, String(v), [-16.5, ...g.at(0, v / 250).slice(1)], 4.6)
  stamp(c, 0, "Sıcaklık (°C)", [36, -31.5, 0], 4.2)
  stamp(c, 0, "g / 100 g su", [-8, 29.5, 0], 4.2)
  const dot = g.dot(1, ink)
  c.animate((t) => {
    // Yığın, altyazının "dipte … g katı" yazdığı sürece görünür. Hacmi kütleyle orantılı
    // küçülür (biçimi korunur); birkaç gramlık katı da seçilebilecek kadar büyük kalır.
    const left = undissolved(t)
    const k = Math.max(0.12, Math.cbrt(left / undissolved(0)))
    show(pile, left >= 0.05, [k, pileHeight * k, k])
    fire.set(0.3 + 0.7 * t)
    dot.move(t, at(kno3, temp(t)) / 250)
  })
}
// Doymamış → doymuş: 20 °C'de 100 g suda en fazla 36 g NaCl çözünür.
const salt = (t) => 60 * t
function saturate(c) {
  glass(c, 0, [0, -20, 0], 16, 34, blue)
  liquid(c, 8, [0, -20, 0], 15.4, 26, aqua)
  const rand = seeded(14)
  // Çözünen tuz katı tane olarak değil, suda dağılmış Na⁺ (küçük, mor) ve Cl⁻ (büyük, yeşil) iyonları olarak görünür.
  // Yarıçap oranı gerçeğe yakındır (Na⁺ 102 pm, Cl⁻ 181 pm).
  const grains = loop(30, (u, i) => ({ x: (rand() - 0.5) * 22, z: (rand() - 0.5) * 8 + 2, y: rand() * 20, k: i, r: i % 2 ? 1.15 : 0.65, m: c.ball(8, [0, 0, 0], 1, i % 2 ? green : iris) }))
  const bottom = cylinder(c, 7, [0, -20, 2], 11, 1, white, null, 24, 4)
  const spoon = place(c, [0, 18, 0])
  c.ball(6, [0, 0, 0], [5, 1.4, 3.4], steel, null, spoon)
  c.ball(6, [0, 1, 0], [3.4, 1.2, 2.3], white, null, spoon)
  c.tube(6, [[4, 0, 0], [22, 8, 0]], 0.7, steel, spoon)
  c.animate((t) => {
    const g = salt(t)
    const dissolved = Math.min(g, 36)
    // Çözünen iyonlar çözeltinin içinde, dipteki tuzun üstünde dolaşır. Her zaman Na⁺–Cl⁻
    // çifti birlikte görünür: çözelti yüksüz kalır.
    const pairs = Math.floor((dissolved / 36) * 15)
    grains.forEach(({ x, z, y, k, r, m }) => {
      show(m, k < 2 * pairs, r)
      m.position.set(bounce(x + 40 * t * cos(k), 13), -5.5 + bounce(y - 10 + 30 * t * sin(k * 1.7), 9.5), z)
    })
    const extra = g - dissolved
    // Altyazı dipteki tuzu tam grama yuvarlar; yığın da 0,5 g'dan itibaren görünür.
    show(bottom, extra >= 0.5, [1, Math.max(0.02, (extra / 24) * 4), 1])
    spoon.rotation.z = 0.3 * sin(tau * 8 * t)
  })
}
// Gazların çözünürlüğü basınçla artar: kapak açılınca CO₂ kabarcıklar hâlinde çıkar.
function soda(c) {
  const bottle = place(c, [0, 0, 0])
  glass(c, 11, [0, -24, 0], 10, 34, green, bottle, 10)
  c.ring(11, [0, 14, 0], 5, 0.6, green, [PI2, 0, 0], bottle)
  c.tube(11, [[0, 10, 0], [0, 15, 0]], 4.6, green, bottle)
  liquid(c, 11, [0, -24, 0], 9.6, 30, plum, bottle)
  const cap = c.box(9, [0, 16.5, 0], [10.5, 3, 10.5], red)
  const rand = seeded(22)
  const bubbles = loop(30, () => ({ x: (rand() - 0.5) * 14, z: rand() * 6 + 1, f: rand(), m: c.ball(10, [0, 0, 0], 0.9, white) }))
  c.animate((t) => {
    const open = ease(span(t, 0.1, 0.25))
    cap.position.set(10 * open, 16.5 + 12 * open, 0)
    cap.rotation.z = -1.2 * open
    for (const { x, z, f, m } of bubbles) {
      const u = (f + 3 * t) % 1
      m.position.set(x * (1 - u * 0.3), -22 + 34 * u, z)
      show(m, open > 0.5 && f < 1.4 - t, 0.6 + 0.8 * u)
    }
  })
}
const PI2 = Math.PI / 2

export default {
  sources: ["Kimya 10 · MEB ders kitabı · 2. tema, 2.1.4–2.1.6. Çözünürlük, Çözünürlüğe Etki Eden Faktörler ve Çözeltilerin Sınıflandırılması, s. 167–190"],
  parts: [
    ...closeup.parts,
    [1, "KNO₃ eğrisi", "Potasyum nitrat", "Çözünürlük eğrisi", "Çözünürlüğü sıcaklıkla hızla artar.", "20 °C'de 31,6 g, 60 °C'de 110 g / 100 g su."],
    [2, "NaCl eğrisi", "Sofra tuzu", "Çözünürlük eğrisi", "Çözünürlüğü sıcaklıkla çok az değişir.", "20 °C'de 36 g / 100 g su."],
    [3, "Beher", "100 g su + 100 g KNO₃", "Çözünürlük eğrisi", "Isıtıldıkça dipteki katı çözünür.", "Yaklaşık 56 °C'de bütün KNO₃ çözünür."],
    [4, "Çözünmemiş katı", "KNO₃(k)", "Çözünürlük eğrisi", "Çözünürlüğü aşan madde dipte kalır.", "Dipte katı varsa çözelti doymuştur."],
    [5, "Isıtıcı", "Bek alevi", "Çözünürlük eğrisi", "Çözeltinin sıcaklığını artırır.", "Katıların çoğunun çözünürlüğü sıcaklıkla artar."],
    [6, "Tuz", "NaCl", "Doymuşluk", "Kaşıkla azar azar eklenir.", "Doymamış çözelti daha fazla çözünen alabilir."],
    [7, "Dipteki tuz", "Çözünmeyen kısım", "Doymuşluk", "36 g'dan fazlası çözünmez ve dibe çöker.", "Doymuş çözeltide çözünme ve çökelme hızları eşittir."],
    [8, "Çözelti", "100 g su, 20 °C", "Doymuşluk", "Çözünen NaCl, Na⁺ ve Cl⁻ iyonları hâlinde suya dağılır.", "Aşırı doymuş çözeltiler kararsızdır."],
    [9, "Kapak", "Basınç", "Gazların çözünürlüğü", "Kapalı şişede CO₂ yüksek basınç altında çözünmüş hâldedir.", "Gazların çözünürlüğü basınçla artar."],
    [10, "CO₂ kabarcıkları", "Çözünmüş gaz", "Gazların çözünürlüğü", "Kapak açılınca basınç düşer; çözünürlük azalır ve gaz kabarcık hâlinde çıkar.", "Sıcak gazoz daha çabuk gazını kaybeder: gazların çözünürlüğü sıcaklıkla azalır."],
    [11, "Gazoz şişesi", "Karbonatlı içecek", "Gazların çözünürlüğü", "İçindeki su–CO₂ çözeltisi.", "Balıklar sıcak yaz günlerinde suda az oksijen bulur."],
  ],
  views: [
    closeup.view,
    {
      name: "Çözünürlük eğrisi",
      hash: "egri",
      labels: [1, 2, 3, 4, 5],
      hint: "Çözeltiyi ısıt.",
      motion: "Sıcaklık",
      eye: [0, 0.1, 1],
      samples: [0.3],
      draw: curve,
      caption: (t) => {
        const S = at(kno3, temp(t))
        const left = undissolved(t)
        return int(temp(t)) + " °C · KNO₃ çözünürlüğü " + num(S, 1) + " g · " + (left >= 0.05 ? "dipte " + num(left, 1) + " g katı var: doymuş." : S - added < 0.05 ? "katının tamamı çözündü: tam doymuş." : "katının tamamı çözündü: doymamış.")
      },
    },
    {
      name: "Doymuşluk",
      hash: "doymusluk",
      labels: [6, 7, 8],
      hint: "100 g suya tuz ekle.",
      motion: "Eklenen tuz",
      eye: [0, 0.2, 1],
      samples: [0.8],
      draw: saturate,
      caption: (t) => {
        // Yazılan gram tam sayıya yuvarlanır; doymuşluk da yazılan değerden okunur.
        const g = Math.round(salt(t))
        if (!g) return "Saf su · henüz tuz eklenmedi"
        return g + " g tuz eklendi · " + (g < 36 ? "doymamış çözelti" : g === 36 ? "doymuş çözelti" : "doymuş çözelti, dipte " + (g - 36) + " g tuz")
      },
    },
    {
      name: "Gazların çözünürlüğü",
      hash: "gaz",
      labels: [9, 10, 11],
      hint: "Gazozun kapağını aç.",
      motion: "Zaman",
      eye: [0, 0.15, 1],
      samples: [0.5],
      draw: soda,
      caption: (t) => (t < 0.2 ? "Kapalı şişede CO₂ çözünmüş hâlde." : "Basınç düştü, CO₂ çözeltiden ayrılıyor."),
    },
  ],
}
