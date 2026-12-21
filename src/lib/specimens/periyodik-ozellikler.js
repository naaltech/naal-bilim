import { stamp } from "./lab/materials.js"
import { cylinder, palette, num, int, mix, ease, span, cos, sin, tau } from "./lab/kit.js"
import { table } from "./lab/table.js"
const { rust, blue, gold, ink, steel, jade, plum, iris, aqua, cream, lime, green } = palette

// Tablo yere yatırılır: grup x, periyot z ekseninde. Sütun yüksekliği özelliğin değeri.
const spot = (g, p) => [-51 + 6 * (g - 1), 0, -12 + 8 * (p - 1)]
const family = (g, symbol) => (symbol === "H" ? 0 : g === 1 ? 4 : g === 17 ? 5 : g === 18 ? 6 : 0)
const properties = {
  yaricap: { id: 1, color: blue, k: 0.15, value: (r) => r[4], unit: " pm" },
  iyonlasma: { id: 2, color: rust, k: 0.0125, value: (r) => r[5], unit: " kJ/mol" },
  elektronegatiflik: { id: 3, color: jade, k: 7.5, value: (r) => r[6], unit: "" },
}
const pick = (t) => Math.round(35 * t)
function bars(name) {
  const { id, color, k, value } = properties[name]
  return (c) => {
    c.box(0, [0, -0.8, 0], [112, 1.6, 38], cream)
    const heights = table.map((row) => {
      const [, , g, p] = row
      const h = Math.max(0.4, value(row) * k)
      const fam = family(g, row[0])
      cylinder(c, fam || id, spot(g, p), 2.3, h, fam === 4 ? plum : fam === 5 ? lime : fam === 6 ? aqua : color, null, 16)
      const [x, , z] = spot(g, p)
      const part = fam || id
      c.ring(part, [x, h, z], 2.14, 0.15, ink, [Math.PI / 2, 0, 0])
      stamp(c, part, row[0], [x, h + 0.03, z], 2.8, null, "#142130", [-Math.PI / 2, 0, 0])
      for (let y = 4; y < h - 1; y += 4) c.ring(part, [x, y, z], 2.3, 0.075, cream, [Math.PI / 2, 0, 0])
      return h
    })
    const marker = c.ball(7, [0, 0, 0], 1.8, gold)
    c.animate((t) => {
      const i = pick(t)
      const [x, , z] = spot(table[i][2], table[i][3])
      marker.position.set(x, heights[i] + 3, z)
    })
  }
}
function caption(name) {
  const { value, unit } = properties[name]
  return (t) => {
    const row = table[pick(t)]
    const v = value(row)
    return (
      row[1] +
      " (" +
      row[0] +
      "): " +
      (v ? (name === "elektronegatiflik" ? num(v, 2) : int(v)) + unit : "bileşik oluşturmadığı için elektronegatifliği tanımlanmaz")
    )
  }
}
// Atomdan iyona: Na bir elektron verir ve küçülür, Cl bir elektron alır ve büyür.
function ions(c) {
  const na = c.ball(8, [-22, 0, 0], 1, iris),
    cl = c.ball(9, [22, 0, 0], 1, green)
  const e = c.ball(10, [0, 0, 0], 1.3, gold)
  const shellNa = c.ring(0, [-22, 0, 0], 10, 0.25, steel),
    shellCl = c.ring(0, [22, 0, 0], 10, 0.25, steel)
  c.animate((t) => {
    const k = ease(span(t, 0.2, 0.8))
    // Yarıçaplar (pm ÷ 10): Na 186 → Na⁺ 102, Cl 99 → Cl⁻ 181
    const rNa = mix(18.6, 10.2, k),
      rCl = mix(9.9, 18.1, k)
    na.scale.setScalar(rNa * 0.6)
    cl.scale.setScalar(rCl * 0.6)
    shellNa.scale.set(rNa / 10, rNa / 10, 1)
    shellCl.scale.set(rCl / 10, rCl / 10, 1)
    const a = tau * 0.15
    const from = [-22 + rNa * cos(a), rNa * sin(a), 2],
      to = [22 - rCl * cos(a), rCl * sin(a), 2]
    e.position.set(mix(from[0], to[0], k), mix(from[1], to[1], k) + 6 * sin(Math.PI * k), 2)
  })
}

export default {
  sources: ["Kimya 9 · MEB ders kitabı · 1. tema, 1.2.3–1.2.4. Atomdan İyona ve Periyodik Özellikler, s. 73–87"],
  parts: [
    [1, "Atom yarıçapı", "Kovalent yarıçap", "Atom yarıçapı", "Grupta yukarıdan aşağı artar, periyotta soldan sağa genellikle azalır.", "Katman sayısı arttıkça atom büyür; çekirdek yükü arttıkça elektronlar daha çok çekilir."],
    [2, "İyonlaşma enerjisi", "1. iyonlaşma enerjisi", "İyonlaşma enerjisi", "Gaz hâlindeki atomdan bir elektron koparmak için gereken enerjidir.", "Periyotta soldan sağa genellikle artar, grupta aşağı doğru azalır."],
    [3, "Elektronegatiflik", "Pauling ölçeği", "Elektronegatiflik", "Bağdaki atomun bağ elektronlarını çekme yeteneğidir.", "En elektronegatif element flordur (3,98)."],
    [4, "Alkali metaller", "1A grubu", "Periyodik özellikler", "Periyodunun en büyük yarıçaplı, en düşük iyonlaşma enerjili elementleridir.", "Bir elektron vererek +1 yüklü iyon oluştururlar. Hidrojen ametaldir."],
    [5, "Halojenler", "7A grubu", "Periyodik özellikler", "Elektronegatiflikleri yüksektir; bir elektron alarak −1 yüklü iyon oluştururlar.", "Flor, klor ve brom."],
    [6, "Soy gazlar", "8A grubu", "Periyodik özellikler", "Periyodunun en yüksek iyonlaşma enerjili elementleridir.", "Helyumun iyonlaşma enerjisi en yüksektir: 2372 kJ/mol."],
    [7, "Seçilen element", "İşaretçi", "Periyodik özellikler", "Altyazıda seçilen elementin değeri yazar.", "Kaydırıcıyla atom numarasını değiştir."],
    [8, "Sodyum", "Na → Na⁺", "Atomdan iyona", "Son katmandaki tek elektronunu verince bir katmanı eksilir ve küçülür.", "Katyonlar, atomlarından küçüktür."],
    [9, "Klor", "Cl → Cl⁻", "Atomdan iyona", "Bir elektron alınca elektronlar arası itme artar ve büyür.", "Anyonlar, atomlarından büyüktür."],
    [10, "Elektron", "e⁻", "Atomdan iyona", "Sodyumdan klora aktarılır.", "Her iki iyon da soy gaz elektron dizilimine ulaşır."],
  ],
  views: [
    {
      name: "Atom yarıçapı",
      hash: "yaricap",
      labels: [1, 4, 5, 6, 7],
      hint: "Bir element seç.",
      motion: "Element",
      eye: [0.18, 1.3, 1],
      samples: [18 / 35],
      draw: bars("yaricap"),
      caption: caption("yaricap"),
    },
    {
      name: "İyonlaşma enerjisi",
      hash: "iyonlasma",
      labels: [2, 4, 6, 7],
      hint: "Bir element seç.",
      motion: "Element",
      eye: [0.18, 1.3, 1],
      samples: [1 / 35],
      draw: bars("iyonlasma"),
      caption: caption("iyonlasma"),
    },
    {
      name: "Elektronegatiflik",
      hash: "elektronegatiflik",
      labels: [3, 5, 7],
      hint: "Bir element seç.",
      motion: "Element",
      eye: [0.18, 1.3, 1],
      samples: [8 / 35],
      draw: bars("elektronegatiflik"),
      caption: caption("elektronegatiflik"),
    },
    {
      name: "Atomdan iyona",
      hash: "iyon",
      labels: [8, 9, 10],
      hint: "Sodyum klora bir elektron veriyor.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [1],
      draw: ions,
      caption: (t) => (t < 0.5 ? "Na: 186 pm, Cl: 99 pm." : "Na⁺: 102 pm, Cl⁻: 181 pm. Katyon küçülür, anyon büyür."),
    },
  ],
}
