import { salt as closeup } from "./lab/structure.js"
import { arrow, place, palette, ease, span, mix, sin, cos, PI, tau, loop } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, green, iris, sky, red } = palette

// Bohr çizimi: çekirdek, katmanlar ve elektronlar. Son katmandaki elektronlar ayrıca döndürülür.
function bohrAtom(c, id, p, shells, color, parent) {
  const g = place(c, p, 1, null, parent)
  c.ball(id, [0, 0, 0], 3.2, color, null, g)
  shells.forEach((n, k) => {
    const r = 7 + 6 * k
    c.ring(0, [0, 0, 0], r, 0.22, steel, null, g)
    loop(n, (u) => c.ball(0, [r * cos(u * tau + k), r * sin(u * tau + k), 0], 1, sky, null, g))
  })
  return g
}
function transfer(c) {
  const na = bohrAtom(c, 1, [-28, 0, 0], [2, 8], iris)
  const cl = bohrAtom(c, 2, [28, 0, 0], [2, 8, 7], green)
  // Sodyumun 3. katmandaki tek elektronu klorun 3. katmanına geçer.
  const naShell = c.ring(0, [0, 0, 0], 19, 0.22, steel, null, na)
  const e = c.ball(3, [0, 0, 0], 1.3, gold)
  const pull = arrow(c, 4, rust, 0.6)
  c.animate((t) => {
    const k = ease(span(t, 0.1, 0.5))
    const close = ease(span(t, 0.55, 0.9))
    na.position.x = mix(-28, -21, close)
    cl.position.x = mix(28, 21, close)
    naShell.scale.setScalar(Math.max(0.0001, 1 - k))
    const from = [na.position.x + 19, 0, 1],
      to = [cl.position.x - 19, 0, 1]
    e.position.set(mix(from[0], to[0], k), 8 * sin(PI * k), 1)
    pull.set([-4, -24, 0], [4, -24, 0], close > 0.02 ? 1 : 0)
  })
}
// NaCl kristali: her iyonu zıt yüklü altı iyon sarar.
const n = 4,
  a = 7
function crystal(c) {
  const g = place(c, [0, 0, 0])
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      for (let k = 0; k < n; k++) {
        const na = (i + j + k) % 2 === 0
        c.ball(na ? 5 : 6, [(i - 1.5) * a, (j - 1.5) * a, (k - 1.5) * a], na ? 2.2 : 3.8, na ? iris : green, null, g)
      }
  c.animate((t) => g.rotation.set(0.4, tau * t * 0.5 + 0.6, 0))
}
// Kırılganlık: katman yarım aralık kayınca aynı yüklü iyonlar karşılaşır ve birbirini iter.
function brittle(c) {
  const top = place(c, [0, 0, 0]),
    bottom = place(c, [0, 0, 0])
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 4; j++) {
      const na = (i + j) % 2 === 0
      c.ball(na ? 5 : 6, [(i - 2.5) * a * 1.3, (j - 1.5) * a * 1.3, 0], na ? 2.2 : 3.8, na ? iris : green, null, j >= 2 ? top : bottom)
    }
  const push = arrow(c, 7, rust, 0.7),
    apart = arrow(c, 8, red, 0.7)
  c.animate((t) => {
    const shift = ease(span(t, 0.1, 0.5)) * a * 1.3
    const lift = ease(span(t, 0.55, 0.9)) * 12
    top.position.set(shift + lift * 0.3, lift, 0)
    push.set([-40, 10, 0], [-26 + shift, 10, 0], t < 0.55 ? 1 : 0)
    apart.set([0, 2 + lift * 0.5, 4], [0, 8 + lift, 4], t > 0.5 ? 1 : 0)
  })
}

export default {
  sources: ["Kimya 9 · MEB ders kitabı · 2. tema, 2.1.2. İyonik Bağ, s. 114–124"],
  parts: [
    ...closeup.parts,
    [1, "Sodyum atomu", "Na: 2, 8, 1", "Elektron aktarımı", "Son katmandaki tek elektronunu vererek Na⁺ iyonu olur.", "Neon gibi 2, 8 dizilimine ulaşır."],
    [2, "Klor atomu", "Cl: 2, 8, 7", "Elektron aktarımı", "Bir elektron alarak Cl⁻ iyonu olur.", "Argon gibi 2, 8, 8 dizilimine ulaşır."],
    [3, "Değerlik elektronu", "e⁻", "Elektron aktarımı", "Metalden ametale aktarılır.", "İyonik bağ genellikle metal ile ametal arasında oluşur."],
    [4, "Elektrostatik çekim", "İyonik bağ", "Elektron aktarımı", "Zıt yüklü iyonlar birbirini çeker.", "İyonik bağ, katyon ile anyon arasındaki çekimdir."],
    [5, "Sodyum iyonları", "Na⁺", "Kristal örgü", "Her Na⁺ iyonunu altı Cl⁻ iyonu sarar.", "Katyonlar küçüktür."],
    [6, "Klorür iyonları", "Cl⁻", "Kristal örgü", "Her Cl⁻ iyonunu altı Na⁺ iyonu sarar.", "Sofra tuzunun kübik kristalleri bu düzenden gelir."],
    [7, "Dış kuvvet", "Darbe", "Kırılganlık", "İyon katmanlarını birbirine göre kaydırır.", "Tuz kristali çekiçle vurulunca dağılır."],
    [8, "İtme", "Aynı yüklü iyonlar", "Kırılganlık", "Aynı yüklü iyonlar karşı karşıya gelince birbirini iter; kristal kırılır.", "İyonik katılar sert ama kırılgandır."],
  ],
  views: [
    closeup.view,
    {
      name: "Elektron aktarımı",
      hash: "aktarim",
      labels: [1, 2, 3, 4],
      hint: "Sodyum klora elektron veriyor.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.3, 1],
      draw: transfer,
      caption: (t) => (t < 0.1 ? "Na ve Cl atomları nötr." : t < 0.55 ? "Na → Na⁺ + e⁻ ve Cl + e⁻ → Cl⁻" : "Zıt yüklü iyonlar birbirini çekiyor: NaCl."),
    },
    {
      name: "Kristal örgü",
      hash: "kristal",
      labels: [5, 6],
      hint: "Kristali çevir.",
      motion: "Dönüş",
      eye: [0, 0.2, 1],
      samples: [0],
      draw: crystal,
      caption: () => "NaCl kristalinde iyonlar üç boyutta düzenli ve tekrarlanan bir örgü oluşturur.",
    },
    {
      name: "Kırılganlık",
      hash: "kirilganlik",
      labels: [5, 6, 7, 8],
      hint: "Üst katmanı it.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [1],
      draw: brittle,
      caption: (t) => (t < 0.5 ? "Katman kayıyor." : "Aynı yüklü iyonlar karşılaştı ve birbirini itti: kristal kırıldı."),
    },
  ],
}
