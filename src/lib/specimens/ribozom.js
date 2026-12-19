import { readAtlas } from "./hareket/atlas.js"
import { loop, sin, ease } from "./biyoloji/forms.js"
import { jade, lime, gold, rust, pink, blue, aqua, plum } from "./biyoloji/atlas.js"

const data = await readAtlas(new URL("./biyoloji/ribozom.bin", import.meta.url))
function surface(c, split) {
  const colors = [0, aqua, lime, blue, jade, rust, plum]
  for (const [id, items] of data) {
    const g = c.group()
    for (const item of items) c.mesh(id, item.geometry, colors[id], g)
    if (split)
      c.animate(
        (t) =>
          (g.position.y = (id === 1 || id === 3 ? -1 : id === 2 || id === 4 ? 1 : 0) * (4 + 31 * ease(t))),
      )
  }
}
function synthesis(c) {
  c.ball(1, [0, -12, -5], [26, 10, 11], aqua)
  c.ball(2, [1, 8, -5], [29, 16, 13], lime)
  const m = c.group()
  c.tube(
    6,
    [
      [-77, -5, 7],
      [82, -5, 7],
    ],
    1.4,
    plum,
    m,
  )
  loop(16, (_, i) => {
    for (const j of [-1, 0, 1])
      c.ball(8, [10 * i - 75 + j * 2.6, -4, 8], 1.2, [gold, blue, pink][(i + j + 4) % 3], null, m)
  })
  for (const x of [-10, 0, 10])
    c.tube(
      5,
      [
        [x, -2, 10],
        [x, 6, 10],
        [x + 5, 10, 10],
        [x + 3, 16, 10],
      ],
      [1.6, 1.3, 1.4, 1],
      rust,
    )
  c.animate((t) => (m.position.x = 15 - 30 * t))
  loop(9, (_, i) => {
    const a = c.ball(7, [3 + 3 * sin(i), 17 + 3 * i, 10], 2.1, plum)
    c.animate((t) => a.scale.setScalar(i < 6 + Math.floor(t * 3) ? 2.1 : 0.001))
  })
}
export default {
  sources: [
    [
      "RCSB PDB · 4V9D · A ve C ile başlayan ribozom zincirleri, tRNA ve mRNA",
      "https://www.rcsb.org/structure/4V9D",
    ],
    "Biyotik 2026 · 9. sınıf · BİKAF 4, s. 8",
    "Biyotik 2026 · 9. sınıf · BİKAF 3, s. 10–11",
  ],
  parts: [
    [
      1,
      "16S rRNA",
      "30S alt birimi",
      "Bakteri ribozomu",
      "Küçük alt birimin RNA iskeletidir. Kodonların okunmasına katılır.",
      "Açık mavi yüzeyin üzerindeki proteinleri ayır.",
    ],
    [
      2,
      "23S ve 5S rRNA",
      "50S alt birimi",
      "Bakteri ribozomu",
      "Büyük alt birimdeki 23S rRNA peptit bağının kurulmasında katalitik rol oynar.",
      "İki alt birimin temas ettiği yarığa bak.",
    ],
    [
      3,
      "Küçük alt birim proteinleri",
      "30S",
      "Bakteri ribozomu",
      "Ribozomal RNA ile birlikte küçük alt birimi oluşturur.",
      "Yüzeydeki koyu mavi adacıkları bul.",
    ],
    [
      4,
      "Büyük alt birim proteinleri",
      "50S",
      "Bakteri ribozomu",
      "RNA iskeletinin katlanmasına ve işlevine katkı sağlar.",
      "Kıvrımlı RNA yüzeyiyle temaslarını izle.",
    ],
    [
      5,
      "Taşıyıcı RNA",
      "tRNA",
      "Bakteri ribozomu",
      "Bir ucunda amino asit taşır. Diğer ucunda antikodon bulunur.",
      "İki alt birimin arasına uzanan yapıyı bul.",
    ],
    [
      6,
      "Haberci RNA",
      "mRNA",
      "Bakteri ribozomu",
      "Üçlü baz dizileri amino asit sırasını belirler.",
      "Küçük alt birimin yüzeyindeki kısa ipliği incele.",
    ],
    [
      7,
      "Polipeptit",
      "Peptit zinciri",
      "Protein sentezi",
      "Büyük alt birimin çıkış tünelinden uzar.",
      "Bir kodon okundukça zincire bir birim eklenir.",
    ],
    [
      8,
      "Kodon",
      "Üç nükleotit",
      "Protein sentezi",
      "mRNA üzerindeki üçlü okuma birimidir.",
      "Üçer gruplu işaretlerin ilerleyişini izle.",
    ],
  ],
  views: [
    {
      name: "70S",
      hash: "butun",
      labels: [1, 2, 3, 4, 5, 6],
      hint: "Bakteri ribozomunu döndür. 30S ve 50S, çökelme hızını ifade eden değerlerdir. Yüzeyler 4V9D verisinden sadeleştirildi.",
      motion: null,
      eye: [0.5, 0.3, 1],
      draw: (c) => surface(c, false),
    },
    {
      name: "Alt birimler",
      hash: "ayir",
      labels: [1, 2, 3, 4, 5, 6],
      hint: "İki alt birimi ayırarak aradaki RNA’ları bul. Bu hareket iç yapıyı göstermek için hazırlanmıştır.",
      motion: "Alt birimleri ayır",
      eye: [0.4, 0.14, 1],
      samples: [0.5, 1],
      draw: (c) => surface(c, true),
    },
    {
      name: "Okuma",
      hash: "kodon",
      labels: [1, 2, 5, 6, 7, 8],
      hint: "Şematik kesitte mRNA’nın üçer baz ilerleyişini ve polipeptidin uzamasını izle.",
      motion: "Çeviri",
      samples: [0.5, 1],
      draw: synthesis,
    },
  ],
}
