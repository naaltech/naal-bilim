import { molecule, pubchem } from "./biyoloji/molecule.js"
import { line, loop, tau, sin, cos, PI } from "./biyoloji/forms.js"
import { green, gold, rust, blue, plum, iris, cream, ink, place } from "./biyoloji/atlas.js"

function water(c) {
  function h2o(x, y, a, id) {
    const g = place(c, [x, y, 0], 1, a)
    c.ball(id, [0, 0, 0], 4.6, rust, null, g)
    for (const k of [-1, 1]) {
      const p = [k * 6.3, 4.9, 0]
      c.ball(id, p, 2.8, cream, null, g)
      c.tube(id, [[0, 0, 0], p], 1.3, ink, g)
    }
  }
  loop(6, (t) => h2o(26 + 15 * cos(t * tau), 15 * sin(t * tau), t * tau - PI / 2, 4))
  c.ball(6, [26, 0, 0], 7, plum)
  h2o(-46, 0, -0.66, 4)
  h2o(-21, 0, -0.66, 4)
  loop(4, (_, i) => c.ball(5, [-34 + i * 2.5, 0, 0], 0.78, blue))
}
function polymers(c) {
  const chain = (id, col, pts) => {
    c.tube(id, pts, 1.4, col)
    pts.forEach((p) => c.ball(id, p, 2.4, col))
  }
  chain(
    12,
    gold,
    line(44, (t) => [t * 80 - 40, 23 + 6 * sin(5 * tau * t), 6 * cos(5 * tau * t)]),
  )
  chain(
    13,
    iris,
    line(18, (t) => [t * 81 - 40, 0, 0]),
  )
  for (let j = -3; j <= 3; j++)
    chain(
      13,
      iris,
      line(3, (t) => [j * 10 + 9 * t, 12 * t * (j % 2 ? 1 : -1), 5 * t]),
    )
  for (let j = 0; j < 3; j++)
    chain(
      14,
      green,
      line(18, (t) => [t * 81 - 40, -18 - j * 5, 0]),
    )
}
const element = (n) => ({ 6: 1, 8: 2, 1: 3 })[n]

export default {
  sources: [...pubchem(79025, 445639, 5950, 54670067), "Biyotik 2026 · 9. sınıf · BİKAF 2 ve 3"],
  parts: [
    [1, "Karbon", "C", "Atomlar", "Dört kovalent bağ kurabilir.", "Glikozda altı karbon atomu bulunur."],
    [
      2,
      "Oksijen",
      "O",
      "Atomlar",
      "Su ve birçok organik molekülün yapısına katılır.",
      "Glikozun halkasındaki kırmızı atomu bul.",
    ],
    [
      3,
      "Hidrojen",
      "H",
      "Atomlar",
      "Su molekülünde iki hidrojen oksijene bağlanır.",
      "Küçük açık renkli küreleri incele.",
    ],
    [
      4,
      "Su molekülü",
      "H₂O",
      "Su ve mineraller",
      "Açılı yapısı ve yük dağılımı suya polar özellik kazandırır.",
      "Oksijen tarafı kısmen negatif yüklüdür.",
    ],
    [
      5,
      "Hidrojen bağı",
      "Kohezyon",
      "Su ve mineraller",
      "Su molekülleri arasında geçici çekim oluşabilir.",
      "Kesikli çizgi iki farklı molekülün arasındadır.",
    ],
    [
      6,
      "Sodyum iyonu",
      "Na⁺",
      "Su ve mineraller",
      "Suda çözündüğünde suyun oksijen uçları iyona yönelir.",
      "Pozitif iyonu çevreleyen su moleküllerini döndür.",
    ],
    [
      7,
      "Amino grubu",
      "–NH₂",
      "Organik moleküller",
      "Amino asitlerin azot içeren kısmıdır.",
      "Alanin burada yüksüz biçimiyle gösteriliyor.",
    ],
    [
      8,
      "Karboksil grubu",
      "–COOH",
      "Organik moleküller",
      "Asidik özellik gösteren gruptur.",
      "Alaninde ve oleik asitte ortak olan ucu bul.",
    ],
    [
      9,
      "Yan grup",
      "R grubu",
      "Organik moleküller",
      "Amino asitlerin özelliklerini farklılaştırır.",
      "Alaninin yan grubu metildir.",
    ],
    [
      10,
      "Merkezî karbon",
      "Alfa karbon",
      "Organik moleküller",
      "Amino, karboksil ve yan gruba bağlanır.",
      "Dördüncü bağı hidrojene uzanır.",
    ],
    [
      11,
      "Hidrokarbon zinciri",
      "Oleik asit",
      "Organik moleküller",
      "Zincirdeki cis çift bağ bükülmeye yol açar.",
      "Yağ asidini döndürüp iki paralel bağı bul.",
    ],
    [
      12,
      "Nişasta",
      "Amiloz",
      "Polisakkaritler",
      "Bitkilerde depo polisakkaritidir. Amiloz zinciri sarmal oluşturur.",
      "Her bir küre bir glikoz birimini temsil eder.",
    ],
    [
      13,
      "Glikojen",
      "Hayvanlarda depo",
      "Polisakkaritler",
      "Karaciğer ve kaslarda çok dallanmış zincirler hâlinde depolanır.",
      "Dalların çok sayıda uç oluşturduğuna dikkat et.",
    ],
    [
      14,
      "Selüloz",
      "Yapı polisakkariti",
      "Polisakkaritler",
      "Paralel zincirler bitki çeperine dayanıklılık kazandırır.",
      "Düz zincirleri nişastayla karşılaştır.",
    ],
  ],
  views: [
    {
      name: "Glikoz",
      hash: "glikoz",
      labels: [1, 2, 3],
      hint: "Alfa-D-glikozun beş karbon ve bir oksijenden oluşan halkasını bul. Altıncı karbon halkanın dışındadır.",
      eye: [0.1, 0.35, 1],
      draw: (c) => molecule(c, 79025, element),
    },
    {
      name: "Su",
      hash: "su",
      labels: [4, 5, 6],
      hint: "Solda iki su molekülü arasındaki hidrojen bağını, sağda sodyum iyonunun çevresini incele.",
      draw: water,
    },
    {
      name: "Polisakkarit",
      hash: "zincir",
      labels: [12, 13, 14],
      hint: "Glikoz birimlerinin bağlanma biçimi değiştiğinde zincirin şekli de değişir.",
      draw: polymers,
    },
    {
      name: "Yağ asidi",
      hash: "yag",
      labels: [8, 11],
      hint: "Oleik asidin asidik ucu ile uzun apolar zincirini karşılaştır.",
      draw: (c) => molecule(c, 445639, (_, i) => (i < 2 || i === 19 || i === 53 ? 8 : 11)),
    },
    {
      name: "Amino asit",
      hash: "alanin",
      labels: [7, 8, 9, 10],
      hint: "Alaninde merkezî karbona bağlanan dört farklı grubu incele.",
      draw: (c) => molecule(c, 5950, (_, i) => [8, 8, 7, 10, 9, 8][i]),
    },
    {
      name: "C vitamini",
      hash: "vitamin",
      labels: [1, 2, 3],
      hint: "Suda çözünen askorbik asitteki hidroksil gruplarına yaklaş. Vitaminler enerji kaynağı olarak kullanılmaz.",
      draw: (c) => molecule(c, 54670067, element),
    },
  ],
}
