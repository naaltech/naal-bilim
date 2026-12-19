import { PI } from "./biyoloji/forms.js"
import { gold, rust, blue, aqua, plum } from "./biyoloji/atlas.js"

function compare(c, a, b) {
  for (const [j, id] of [1, a, b].entries()) {
    const x = (j - 1) * 30
    for (const y of [-17, 30]) c.ring(0, [x, y, 0], 10, 0.7, blue, [PI / 2, 0, 0])
    for (const s of [-1, 1])
      c.tube(
        0,
        [
          [x + s * 10, -17, 0],
          [x + s * 10, 30, 0],
        ],
        0.57,
        blue,
      )
    const col = [0, a === 2 ? gold : aqua, 0x41327a, rust, plum, aqua][id]
    c.ball(id, [x, -17, 0], 9.6, col)
    c.tube(
      id,
      [
        [x, -17, 0],
        [x, 9, 0],
      ],
      9.6,
      col,
    )
    if (id === 5)
      c.tube(
        id,
        [
          [x, 9, 0],
          [x, 16, 0],
        ],
        9.6,
        rust,
      )
  }
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 3, s. 16"],
  parts: [
    [
      1,
      "Kontrol",
      "Negatif örnek",
      "Renk karşılaştırması",
      "Aranan bileşenin bulunmadığı örnek karşılaştırma sağlar.",
      "Soldaki tüpü izle.",
    ],
    [
      2,
      "Nişasta",
      "Lugol",
      "Renk karşılaştırması",
      "İyotla koyu mavi veya mor renk oluşabilir.",
      "Glikojenin kırmızımsı kahverengi tepkisi farklıdır.",
    ],
    [
      3,
      "İndirgen şeker",
      "Benedict",
      "Renk karşılaştırması",
      "Glikoz gibi indirgen şekerler uygun koşullarda renkli çökelti oluşturabilir.",
      "Renk miktara göre değişir ve yalnız glikoza özgü değildir.",
    ],
    [
      4,
      "Protein",
      "Biüret",
      "Renk karşılaştırması",
      "Peptit bağları bulunan örnekte mor renk görülebilir.",
      "Serbest amino asit aynı tepkiyi vermez.",
    ],
    [
      5,
      "Yağ",
      "Sudan III",
      "Renk karşılaştırması",
      "Yağda çözünen boya lipit katmanını belirginleştirir.",
      "Turuncu kırmızı üst faza bak.",
    ],
  ],
  views: [
    {
      name: "Karbohidrat",
      hash: "seker",
      labels: [1, 2, 3],
      hint: "Solda iyot kontrolü, ortada nişasta ile Lugol, sağda indirgen şeker ile Benedict tepkisinin örnek son rengi görülüyor.",
      motion: null,
      eye: [0.22, 0.25, 1],
      draw: (c) => compare(c, 2, 3),
    },
    {
      name: "Protein ve yağ",
      hash: "protein",
      labels: [1, 4, 5],
      hint: "Solda Biüret kontrolü, ortada proteinle renk değişimi, sağda Sudan III ile boyanan yağ katmanı var.",
      motion: null,
      eye: [0.22, 0.25, 1],
      draw: (c) => compare(c, 4, 5),
    },
  ],
}
