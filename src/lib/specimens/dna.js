import { line, loop, sin, cos, tau, clamp, ease, show } from "./biyoloji/forms.js"

const backbone = 0x378b9e,
  phosphate = 0xdda045,
  rna = 0x50a58e
const colors = [0xd66759, 0xe4b24c, 0x588ece, 0x83a957]
// DNA renk dizisinde A–T ve G–C bitişiktir. RNA’da T yerine U kullanılır.
const rnaColors = [colors[0], 0xf39e6d, colors[2], colors[3]]
const template = (i) => (i % 4) ^ 1
const transcript = (i) => rnaColors[template(i) ^ 1]
const structure = "DNA",
  copy = "Transkripsiyon",
  protein = "Translasyon"

function double(c) {
  const g = c.group()
  const helix = (i, side, r = 15) => [
    i * 4.9 - 54,
    side * r * cos((tau * i) / 10.5),
    side * r * sin((tau * i) / 10.5),
  ]
  for (const s of [1, -1]) {
    c.tube(
      1,
      line(176, (u) => helix(u * 22, s)),
      1.14,
      backbone,
      g,
    )
    loop(23, (_, i) => {
      const k = [0, 3, 2, 1, 3, 0, 2, 1, 1, 3, 0][i % 11]
      const index = s > 0 ? k : k ^ 1
      const angle = (tau * i) / 10.5
      c.ball(2, helix(i, s), [1.78, 2, 1.62], 0x67bbb9, [angle, 0, 0], g)
      if (i < 22) c.ball(3, helix(i + 0.5, s), 1.37, phosphate, null, g)
      const id = index + 4
      c.tube(id, [helix(i, s, 13.8), helix(i, s, 1.3)], 1.39, colors[index], g)
      if (s > 0)
        loop(k < 2 ? 2 : 3, (_, j) => {
          const p = helix(i, 1, 0)
          p[0] += (j - (k < 2 ? 0.5 : 1)) * 0.84
          c.tube(
            8,
            [
              [p[0], 1.6 * cos(angle), 1.6 * sin(angle)],
              [p[0], -1.6 * cos(angle), -1.6 * sin(angle)],
            ],
            0.22,
            0x885646,
            g,
          )
        })
    })
  }
  g.rotation.z = 0.33
  c.animate((t) => (g.rotation.x = tau * t))
}
function basePairs(c) {
  for (const y of [16, -16]) {
    const k = y === 16 ? 0 : 2
    for (const d of [-1, 1]) {
      const a = k + (d === 1 ? 1 : 0)
      c.box(a + 4, [d * 20, y, 0], [30, 13, 6], colors[a])
      c.tube(
        1,
        [
          [d * 48, y - 13, 0],
          [d * 42, y, 0],
          [d * 48, y + 13, 0],
        ],
        2,
        backbone,
      )
      c.ball(2, [d * 41, y, 0], [7, 7, 5], 0x79c4bb)
      c.ball(3, [d * 48, y + 13, 0], 3, phosphate)
    }
    loop(k === 0 ? 2 : 3, (_, i) => {
      const h = y + (i - (k === 0 ? 0.5 : 1)) * 4
      for (let j = 0; j < 3; j++)
        c.tube(
          8,
          [
            [-5 + j * 3.75, h, 0],
            [-2.5 + j * 3.75, h, 0],
          ],
          0.59,
          0x985447,
        )
    })
  }
}
function transcription(c) {
  const g = c.group()
  c.ball(9, [0, 0, -4], [15, 18, 9], 0xad88bd, null, g)
  c.ball(9, [4, 5, -2], [11, 16, 10], 0xbe94c4, null, g)
  c.ball(9, [8, -6, 6], [6, 8, 5], 0x8c71a5, null, g)
  c.animate((t) => (g.position.x = 58 * t - 29))
  for (const side of [-1, 1]) {
    const pts = Array.from({ length: 28 }, (_, i) => i * 4 - 54)
    const strands = pts.slice(1).map(() =>
      c.tube(
        side === 1 ? 1 : 10,
        [
          [-2, 0, 0],
          [2, 0, 0],
        ],
        1.35,
        side === 1 ? backbone : 0x395980,
      ),
    )
    const bases = pts.map((x, i) =>
      c.ball(0, [x, 0, 0], [1.4, 2.65, 1.28], colors[side === 1 ? template(i) ^ 1 : template(i)]),
    )
    c.animate((t) => {
      const y = (x) => side * (6 + 6 * ease(1 - Math.abs(x - (58 * t - 29)) / 20))
      pts.forEach((x, i) => {
        bases[i].position.y = y(x) - side * 3
        if (i === 0) return
        const m = strands[i - 1],
          dy = y(x) - y(x - 4)
        m.rotation.z = Math.atan2(dy, 4)
        m.scale.x = Math.hypot(4, dy) / 4 + 0.09
        m.position.set(x - 2, y(x) - dy / 2, 0)
      })
    })
  }
  // Kopyalanan ilk kalıp bazı x = −38 konumundadır. Polimeraz her 4 birimde bir baz okur.
  for (let i = 4; i <= 20; i++) {
    const m = c.ball(11, [0, 0, 0], 1.85, rna)
    const b = c.ball(11, [0, 0, 0], [1.18, 2, 1.2], transcript(i))
    c.animate((t) => {
      const len = 58 * t - 29 - (4 * i - 54)
      const x = 58 * t - 29 - Math.max(len, 0)
      const y = -8 - 22 * ease((len - 2) / 23) + 1.4 * sin(0.22 * len)
      const f = Math.max(0.001, clamp(len))
      m.position.set(x, y, 10)
      m.scale.setScalar(f * 1.85)
      b.position.set(x, y - 2.65, 10)
      b.scale.set(1.18 * f, 2 * f, 1.2 * f)
    })
  }
}
function translation(c) {
  const g = c.group()
  c.ball(12, [0, -12, 0], [21, 7, 11], 0x679bb8, null, g)
  c.ball(13, [1, 3, -4], [22, 14, 10], 0xa18abb, null, g)
  c.ball(13, [-8, 11, -3], [10, 8, 7], 0xbfa8cf, null, g)
  c.tube(
    11,
    [
      [-69, -5, 5],
      [0, -5, 5],
      [70, -5, 5],
    ],
    1.6,
    rna,
  )
  for (let i = -5; i <= 5; i++) {
    const k = i * 12
    for (let j = 0; j < 3; j++)
      c.box(14, [k + (j - 1) * 3.55, -2.6, 6], [2.7, 3.9, 2.5], transcript(3 * (i + 5) + j + 3))
  }
  const transfer = c.group(g)
  c.tube(
    15,
    [
      [-2, 1, 9],
      [-4, 8, 9],
      [-8, 10, 9],
      [-6, 13, 9],
      [-2, 11, 9],
      [0, 21, 9],
      [4, 17, 9],
      [2, 11, 9],
      [6, 11, 9],
      [7, 8, 9],
      [4, 7, 9],
      [2, 1, 9],
    ],
    1.16,
    0xd9a943,
    transfer,
  )
  for (const x of [-3.5, 0, 3.5]) c.box(16, [x, 0.8, 8], [2.55, 3, 2], 0xab6a49, null, transfer)
  const aa = c.ball(17, [0, 23, 9], 2.9, 0xe26a51, null, transfer)
  const chain = loop(9, (_, i) => c.ball(18, [0, 0, 0], 2.8, colors[i % 4], null, g))
  c.animate((t) => {
    const f = Math.min(4.999, t * 5),
      k = Math.floor(f),
      u = f - k
    g.position.x = -24 + 12 * (k + ease((u - 0.76) / 0.24))
    transfer.position.y = 12 * (1 - ease(u / 0.3) + ease((u - 0.64) / 0.27))
    transfer.position.x = 8 * (1 - ease(u / 0.3)) - 9 * ease((u - 0.64) / 0.27)
    aa.scale.setScalar(0.001 + 2.9 * (1 - ease((u - 0.45) / 0.16)))
    show(aa, ease((u - 0.45) / 0.16) < 0.99)
    chain.forEach((m, i) => {
      const j = 3 + k + ease((u - 0.42) / 0.2) - i
      m.position.set(-3 - 4.7 * j, 23 + 5 * sin(j * 0.63) + 1.45 * j, 9 + 1.8 * cos(0.75 * j))
      m.scale.setScalar(0.001 + 2.88 * clamp(j + 1))
      show(m, j > -0.99)
    })
  })
}
export default {
  sources: [
    ["NHGRI · Transkripsiyon", "https://www.genome.gov/genetics-glossary/Transcription"],
    ["NHGRI · Translasyon", "https://www.genome.gov/genetics-glossary/Translation"],
    "Çubuklar ve renkler, bazları ve bağları simgeler. Moleküllerin atomları, baz dizileri ve ribozomun ara basamakları sadeleştirildi.",
  ],
  parts: [
    [
      1,
      "Şeker-fosfat omurgası",
      "DNA",
      structure,
      "Her zincirde şeker ve fosfatlar birbirini izler. İki zincirin yönü birbirine terstir.",
      "Sarmalı çevirirken turkuaz çizgiyi izle.",
    ],
    [
      2,
      "Deoksiriboz",
      "C₅H₁₀O₄",
      structure,
      "DNA nükleotidinde bulunan beş karbonlu şekerdir.",
      "Her bazın bir şekere bağlı olduğuna dikkat et.",
    ],
    [
      3,
      "Fosfat grubu",
      "Phosphate",
      structure,
      "Komşu nükleotidlerin şekerlerini birbirine bağlar.",
      "Omurgadaki altın renkli küçük küreleri bul.",
    ],
    [
      4,
      "Adenin",
      "A",
      structure,
      "DNA’da timinle eşleşen pürin bazıdır.",
      "Adenin ve timin arasındaki iki bağı say.",
    ],
    [
      5,
      "Timin",
      "T",
      structure,
      "DNA’da adeninin karşısına gelen pirimidin bazıdır.",
      "RNA’da timin yerine genellikle urasil bulunur.",
    ],
    [
      6,
      "Guanin",
      "G",
      structure,
      "Sitozinle eşleşen pürin bazıdır.",
      "Sitozinle arasında üç hidrojen bağı vardır.",
    ],
    [
      7,
      "Sitozin",
      "C",
      structure,
      "Hem DNA hem de RNA’da bulunan bir pirimidin bazıdır.",
      "Mavi guaninin karşısındaki yeşil parçayı bul.",
    ],
    [
      8,
      "Hidrojen bağları",
      "Hydrogen bonds",
      structure,
      "Karşılıklı bazlar arasındaki zayıf etkileşimlerdir.",
      "A–T çiftinde iki, G–C çiftinde üç bağ say.",
    ],
    [
      9,
      "RNA polimeraz",
      "RNA polymerase",
      copy,
      "DNA’nın kalıp zincirini okuyarak RNA sentezler.",
      "Mor enzim ilerledikçe DNA yerel olarak açılıp kapanır.",
    ],
    [
      10,
      "Kalıp zincir",
      "Template DNA",
      copy,
      "Üretilen RNA’ya tamamlayıcı olan DNA zinciridir.",
      "Koyu mavi zincirin kopyalanan bölümünü izle.",
    ],
    [
      11,
      "Haberci RNA",
      "mRNA",
      copy,
      "Protein üretiminde okunan genetik bilgiyi ribozoma taşır.",
      "Kırmızı A, turuncu U, mavi G ve yeşil C’dir. Kalıptaki A’nın karşısına U gelir.",
    ],
    [
      12,
      "Küçük alt birim",
      "Ribosome",
      protein,
      "mRNA’ya bağlanır ve kodonların okunmasına katılır.",
      "Yeşil şeridin altındaki mavi bölümü bul.",
    ],
    [
      13,
      "Büyük alt birim",
      "Ribosome",
      protein,
      "Amino asitler arasındaki peptit bağlarının oluşumunda görev alır.",
      "Uzayan zincirin çıktığı bölgeye bak.",
    ],
    [
      14,
      "Kodon",
      "Codon",
      protein,
      "mRNA üzerinde üç nükleotitten oluşan okuma birimidir.",
      "Her adımda ribozom bir üçlü kadar ilerler.",
    ],
    [
      15,
      "Taşıyıcı RNA",
      "tRNA",
      protein,
      "Uygun amino asidi ribozoma getirir.",
      "Kıvrımlı sarı yapı, tek bir taşıyıcının şematik gösterimidir.",
    ],
    [
      16,
      "Antikodon",
      "Anticodon",
      protein,
      "tRNA üzerinde kodonla eşleşen üçlüdür.",
      "Taşıyıcının mRNA’ya bakan ucundaki üç parçayı bul.",
    ],
    [
      17,
      "Amino asit",
      "Amino acid",
      protein,
      "Proteinlerin yapı taşıdır.",
      "Taşıyıcının diğer ucuna bağlı tanecik zincire katılır.",
    ],
    [
      18,
      "Polipeptit",
      "Polypeptide",
      protein,
      "Peptit bağlarıyla bağlanan amino asit zinciridir.",
      "Her yeni amino asitle zincirin uzunluğu değişir.",
    ],
  ],
  views: [
    {
      name: "Çift sarmal",
      hash: "sarmal",
      hint: "İki omurgayı sırayla izle. Aynı renkteki bazların karşısına hangi renk geliyor?",
      labels: [1, 2, 3, 4, 5, 6, 7, 8],
      eye: [0.16, 0.13, 1],
      motion: "Sarmalı döndür",
      seconds: 12,
      draw: double,
    },
    {
      name: "Baz çiftleri",
      hash: "baz",
      hint: "Üstte adenin ile timin, altta guanin ile sitozin var. Ortadaki kesikli çizgileri say.",
      labels: [4, 5, 6, 7, 8, 2, 3],
      eye: [0.18, 0.12, 1],
      draw: basePairs,
    },
    {
      name: "Transkripsiyon",
      hash: "yazim",
      hint: "RNA polimeraz kalıbı okurken mRNA uzar. RNA bazları kırmızı A, turuncu U, mavi G ve yeşil C’dir.",
      labels: [1, 9, 10, 11],
      samples: [0.5, 1],
      motion: "RNA sentezi",
      seconds: 10,
      draw: transcription,
    },
    {
      name: "Translasyon",
      hash: "ceviri",
      hint: "Ribozom mRNA’yı üçer baz halinde okur. Gelen tRNA’nın taşıdığı amino asit, büyüyen zincire eklenir.",
      labels: [11, 12, 13, 14, 15, 16, 17, 18],
      samples: [0.5, 1],
      motion: "Zincirin uzaması",
      seconds: 13,
      draw: translation,
    },
  ],
}
