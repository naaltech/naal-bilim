import { combustion as closeup } from "./lab/molecular.js"
import { arrow, glass, liquid, place, palette, seeded, span, ease, sin, tau, loop, show } from "./lab/kit.js"
import { rearrange } from "./lab/react.js"
const { rust, blue, gold, ink, steel, aqua, white, brown, cream } = palette

const k = (t) => span(t, 0.2, 0.8)
// 2 H₂ + O₂ → 2 H₂O
function water(c) {
  const atoms = [
    ["H", [-36.2, 9, 0], [17.4, 4.4, 0], 1],
    ["H", [-31.8, 9, 0], [26.6, 4.4, 0], 1],
    ["H", [-36.2, -9, 0], [17.4, -13.6, 0], 1],
    ["H", [-31.8, -9, 0], [26.6, -13.6, 0], 1],
    ["O", [-17.1, 0, 0], [22, 8, 0], 2],
    ["O", [-10.9, 0, 0], [22, -10, 0], 2],
  ]
  const r = rearrange(c, atoms, [[0, 1], [2, 3], [4, 5, 2]], [[4, 0], [4, 1], [5, 2], [5, 3]], null, [3, 3])
  arrow(c, 0, ink, 0.5).set([-8, -24, 0], [8, -24, 0])
  c.animate((t) => r.set(k(t)))
}
// Kütlenin korunumu: kapalı kapta tepkime olurken terazi dengede kalır.
function balance(c) {
  c.box(10, [0, -26, 0], [20, 2, 12], ink)
  c.box(10, [0, -12, 0], [2, 28, 2], steel)
  c.box(10, [0, 2, 0], [70, 1.6, 3], steel)
  for (const x of [-30, 30]) {
    c.tube(10, [[x, 2, 0], [x - 8, -10, 0]], 0.2, ink)
    c.tube(10, [[x, 2, 0], [x + 8, -10, 0]], 0.2, ink)
    c.box(10, [x, -10.5, 0], [20, 1, 12], steel)
  }
  glass(c, 4, [-30, -10, 0], 6, 16, steel, null, 8)
  c.ball(4, [-30, 9, 0], [3, 3, 3], ink)
  liquid(c, 4, [-30, -10, 0], 5.6, 8, aqua)
  loop(3, (u, i) => c.box(0, [27 + i * 3, -7 - i * 0.2, 0], [4, 6 - i, 4], brown))
  const rand = seeded(5)
  const bubbles = loop(10, () => ({ x: (rand() - 0.5) * 8, f: rand(), m: c.ball(5, [0, 0, 0], 0.8, white) }))
  c.animate((t) => {
    for (const { x, f, m } of bubbles) {
      const u = (f + t * 4) % 1
      m.position.set(-30 + x, -9 + 16 * u, 2)
      show(m, t > 0.1, 0.8)
    }
  })
}
// Sınırlayıcı bileşen: 3 H₂ + 2 Cl₂ → 4 HCl, 1 H₂ artar.
function limiting(c) {
  const atoms = [
    ["H", [-36.2, 16, 0], [16.4, 18, 0], 6],
    ["H", [-31.8, 16, 0], [16.4, 6, 0], 6],
    ["H", [-36.2, 0, 0], [16.4, -6, 0], 6],
    ["H", [-31.8, 0, 0], [16.4, -18, 0], 6],
    ["H", [-36.2, -16, 0], [40.8, 0, 0], 9],
    ["H", [-31.8, -16, 0], [45.2, 0, 0], 9],
    ["Cl", [-17.6, 8, 0], [22.6, 18, 0], 7],
    ["Cl", [-10.4, 8, 0], [22.6, 6, 0], 7],
    ["Cl", [-17.6, -8, 0], [22.6, -6, 0], 7],
    ["Cl", [-10.4, -8, 0], [22.6, -18, 0], 7],
  ]
  const r = rearrange(
    c,
    atoms,
    [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9]],
    [[0, 6], [1, 7], [2, 8], [3, 9], [4, 5]],
    null,
    [0, 8],
  )
  arrow(c, 0, ink, 0.5).set([-8, -28, 0], [8, -28, 0])
  c.animate((t) => r.set(k(t)))
}

export default {
  sources: ["Kimya 10 · MEB ders kitabı · 1. tema, 1.1.4–1.1.5. Tepkime Denklemlerinin Denkleştirilmesi ve Kimyasal Hesaplamalar, s. 61–76"],
  parts: [
    ...closeup.parts,
    [1, "Hidrojen atomları", "4 H", "Denkleştirme", "Tepkimeden önce de sonra da dört hidrojen atomu vardır.", "2 H₂ + O₂ → 2 H₂O"],
    [2, "Oksijen atomları", "2 O", "Denkleştirme", "O₂ molekülünün iki atomu iki ayrı su molekülüne dağılır.", "Bu yüzden suyun önüne 2 katsayısı gelir."],
    [3, "Bağlar", "Kopan ve oluşan bağlar", "Denkleştirme", "Tepkimede atomlar arasındaki bağlar kopar ve yeni bağlar oluşur; atomlar korunur.", "Katsayılar molekül sayılarının oranını gösterir."],
    [4, "Kapalı kap", "Sirke ve karbonat", "Kütlenin korunumu", "Tepkimede oluşan gaz kaptan çıkamaz.", "Kap açık olsaydı CO₂ kaçar ve kütle azalırdı."],
    [5, "Gaz kabarcıkları", "CO₂", "Kütlenin korunumu", "Tepkimenin gerçekleştiğini gösterir.", "Lavoisier: tepkimeye girenlerin kütlesi ürünlerin kütlesine eşittir."],
    [6, "Hidrojen", "3 H₂", "Sınırlayıcı bileşen", "Gereğinden fazla alındığı için bir kısmı artar.", "Artan madde, aşırı alınan maddedir."],
    [7, "Klor", "2 Cl₂", "Sınırlayıcı bileşen", "Tamamı harcanır ve tepkimeyi durdurur: sınırlayıcı bileşen.", "Ürün miktarı sınırlayıcı bileşene göre hesaplanır."],
    [8, "Hidrojen klorür", "4 HCl", "Sınırlayıcı bileşen", "Her Cl₂ molekülünden iki HCl oluşur.", "H₂ + Cl₂ → 2 HCl"],
    [9, "Artan hidrojen", "1 H₂", "Sınırlayıcı bileşen", "Tepkimeye girmeden kalır.", "3 − 2 = 1 mol H₂ artar."],
    [10, "Terazi", "Eşit kollu", "Kütlenin korunumu", "Tepkime boyunca dengede kalır.", "Kapalı sistemde toplam kütle değişmez."],
  ],
  views: [
    closeup.view,
    {
      name: "Denkleştirme",
      hash: "denklestirme",
      labels: [1, 2, 3],
      hint: "Tepkimeyi başlat.",
      motion: "Tepkime",
      eye: [0, 0, 1],
      samples: [1],
      draw: water,
      caption: (t) => (k(t) < 0.5 ? "Tepkenler: 2 H₂ + O₂ · 4 H, 2 O" : "Ürünler: 2 H₂O · 4 H, 2 O"),
    },
    {
      name: "Kütlenin korunumu",
      hash: "korunum",
      labels: [10, 4, 5],
      hint: "Kapalı kapta tepkime gerçekleşiyor.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.5],
      draw: balance,
      caption: (t) => (t < 0.1 ? "Kap ve içindekiler: 150,0 g" : "Tepkime sürüyor. Kütle yine 150,0 g."),
    },
    {
      name: "Sınırlayıcı bileşen",
      hash: "sinirlayici",
      labels: [6, 7, 8, 9],
      hint: "3 H₂ ile 2 Cl₂ tepkimeye giriyor.",
      motion: "Tepkime",
      eye: [0, 0, 1],
      samples: [1],
      draw: limiting,
      caption: (t) => (k(t) < 0.5 ? "3 H₂ + 2 Cl₂" : "4 HCl oluştu, 1 H₂ arttı. Sınırlayıcı bileşen: Cl₂"),
    },
  ],
}
