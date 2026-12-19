import { nitrogen as closeup } from "./lab/molecular.js"
import { compound, arrow, fixedArrow, dashed, elements, palette, mix, ease, span, num, int, show } from "./lab/kit.js"
import { rearrange, place as at } from "./lab/react.js"
const { rust, blue, gold, ink, steel, green, red, plum, sky, cream } = palette

// H₂ + Cl₂ → 2 HCl: önce bağlar kırılır (436 + 243 kJ alınır), sonra yeni bağlar oluşur (2 × 432 kJ verilir).
const scale = 0.045 // kJ → birim
const base = -8
const lv = (E) => base + E * scale
// Üç sütun: tepkenler (solda), serbest atomlar (ortada, en üstte), ürünler (sağda, en altta).
function breaking(c) {
  const y0 = lv(0) + 5,
    y1 = lv(679) + 5,
    y2 = lv(-185) + 5
  const first = rearrange(
    c,
    [
      ["H", [-46, y0, 0], [-15, y1, 0], 1],
      ["H", [-41.6, y0, 0], [-7, y1, 0], 1],
      ["Cl", [-31, y0, 0], [3, y1, 0], 2],
      ["Cl", [-23.8, y0, 0], [13, y1, 0], 2],
    ],
    [[0, 1], [2, 3]],
    [],
    null,
    [3, 0],
  )
  const second = rearrange(
    c,
    [
      ["H", [-15, y1, 0], [22, y2, 0], 1],
      ["H", [-7, y1, 0], [37, y2, 0], 1],
      ["Cl", [3, y1, 0], [28.2, y2, 0], 2],
      ["Cl", [13, y1, 0], [43.2, y2, 0], 2],
    ],
    [],
    [[0, 2], [1, 3]],
    null,
    [0, 4],
  )
  dashed(c, 0, [-50, lv(0), 0], [52, lv(0), 0], ink, 0.22)
  c.box(5, [-35, lv(0), 0], [28, 1.2, 4], steel)
  c.box(5, [-1, lv(679), 0], [36, 1.2, 4], steel)
  c.box(5, [33, lv(-185), 0], [28, 1.2, 4], steel)
  const up = arrow(c, 6, plum, 0.7)
  const down = arrow(c, 7, sky, 0.7)
  const net = arrow(c, 8, rust, 0.7)
  c.animate((t) => {
    const k1 = span(t, 0.05, 0.45),
      k2 = span(t, 0.55, 0.95)
    first.set(k1)
    second.set(k2)
    first.meshes.forEach((m, i) => show(m, t < 0.5, elements[i < 2 ? "H" : "Cl"][1]))
    second.meshes.forEach((m, i) => show(m, t >= 0.5, elements[i < 2 ? "H" : "Cl"][1]))
    up.set([-21, lv(0), 0], [-21, mix(lv(0), lv(679), ease(k1)), 0], k1 > 0.01 ? 1 : 0)
    down.set([19, lv(679), 0], [19, mix(lv(679), lv(-185), ease(k2)), 0], k2 > 0.01 ? 1 : 0)
    net.set([52, lv(0), 0], [52, lv(-185), 0], t > 0.95 ? 1 : 0)
  })
}
// Bağ enerjileri: bağ derecesi arttıkça bağ kısalır ve güçlenir.
const bonds = [
  ["H2", "H–H", 436, 9],
  ["Cl2", "Cl–Cl", 243, 10],
  ["HCl", "H–Cl", 432, 11],
  ["O2", "O=O", 498, 12],
  ["N2", "N≡N", 945, 13],
]
function strength(c) {
  bonds.forEach(([name, , E, id], i) => {
    const x = -44 + i * 22
    compound(c, id, name, [x, -24, 0], 0.7)
    c.box(id, [x, -18 + (E * 0.05) / 2, 0], [8, E * 0.05, 8], [sky, green, plum, red, blue][i])
  })
}

export default {
  sources: ["Kimya 11 · MEB ders kitabı · 1. tema, 1.1.3. Bağ Enerjileri ve Tepkime Entalpisi, s. 28–37"],
  parts: [
    ...closeup.parts,
    [1, "Hidrojen atomları", "H", "Bağ kırılması ve oluşumu", "H–H bağı kırılınca serbest atomlara ayrılır.", "Bağ kırmak her zaman enerji gerektirir."],
    [2, "Klor atomları", "Cl", "Bağ kırılması ve oluşumu", "Cl–Cl bağı kırılınca serbest atomlara ayrılır.", "Cl–Cl bağ enerjisi 243 kJ/mol"],
    [3, "Kırılan bağlar", "H–H ve Cl–Cl", "Bağ kırılması ve oluşumu", "Tepkenlerdeki bağlar kopar.", "Alınan enerji: 436 + 243 = 679 kJ"],
    [4, "Oluşan bağlar", "2 × H–Cl", "Bağ kırılması ve oluşumu", "Yeni bağlar oluşurken enerji açığa çıkar.", "Verilen enerji: 2 × 432 = 864 kJ"],
    [5, "Enerji seviyeleri", "Tepkenler, atomlar, ürünler", "Bağ kırılması ve oluşumu", "Serbest atomlar en yüksek enerjili hâldir.", "ΔH = Σ(kırılan bağ enerjileri) − Σ(oluşan bağ enerjileri)"],
    [6, "Alınan enerji", "+679 kJ", "Bağ kırılması ve oluşumu", "Bağları kırmak için harcanır.", "Endotermik adım"],
    [7, "Verilen enerji", "−864 kJ", "Bağ kırılması ve oluşumu", "Yeni bağlar oluşurken açığa çıkar.", "Ekzotermik adım"],
    [8, "Tepkime entalpisi", "ΔH = −185 kJ", "Bağ kırılması ve oluşumu", "Verilen enerji alınandan fazla olduğundan tepkime ekzotermiktir.", "H₂(g) + Cl₂(g) → 2 HCl(g)"],
    [9, "Hidrojen", "H–H, 436 kJ/mol", "Bağ sağlamlığı", "Tekli bağ.", "Sütun yüksekliği bağ enerjisini gösterir."],
    [10, "Klor", "Cl–Cl, 243 kJ/mol", "Bağ sağlamlığı", "Büyük atomlar arasındaki tekli bağ daha zayıftır.", "Bağ uzadıkça bağ enerjisi azalır."],
    [11, "Hidrojen klorür", "H–Cl, 432 kJ/mol", "Bağ sağlamlığı", "Polar kovalent tekli bağ.", "HCl suda çözünerek hidroklorik asit oluşturur."],
    [12, "Oksijen", "O=O, 498 kJ/mol", "Bağ sağlamlığı", "İkili bağ tekli bağdan güçlüdür.", "Bağ derecesi arttıkça bağ kısalır."],
    [13, "Azot", "N≡N, 945 kJ/mol", "Bağ sağlamlığı", "Üçlü bağ çok güçlüdür; azot gazı bu yüzden tepkimeye zor girer.", "Havanın %78'i tepkimeye isteksiz N₂ gazıdır."],
  ],
  views: [
    closeup.view,
    {
      name: "Bağ kırılması ve oluşumu",
      hash: "kirilma",
      labels: [1, 2, 3, 4, 5, 6, 7, 8],
      hint: "Önce bağları kır, sonra yenilerini oluştur.",
      motion: "Tepkime",
      eye: [0, 0, 1],
      samples: [0.5, 1],
      draw: breaking,
      caption: (t) => (t < 0.5 ? "Bağlar kırılıyor: +436 + 243 = +679 kJ" : t < 0.95 ? "H–Cl bağları oluşuyor: 2 × (−432) = −864 kJ" : "ΔH = 679 − 864 = −185 kJ"),
    },
    {
      name: "Bağ sağlamlığı",
      hash: "saglamlik",
      labels: [9, 10, 11, 12, 13],
      hint: "Bağ enerjilerini karşılaştır.",
      eye: [0, 0.15, 1],
      draw: strength,
      caption: () => "Bağ enerjisi: 1 mol bağı gaz hâlinde kırmak için gereken enerji (kJ/mol)",
    },
  ],
}
