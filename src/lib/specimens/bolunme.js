import { sin, cos, tau, loop, line, sheet, ease } from "./biyoloji/forms.js"
const blue = 0x337da4,
  red = 0xd35955,
  amber = 0xf8be4d,
  sea = 0x58a99d
const body = "Bölünen hücre",
  dna = "Kromozomlar",
  result = "Bölünme ürünleri"

// Gösterimde 2n = 2. Eşlenmiş bir kromozom iki ayrı kardeşten oluşur.
// Parça değişiminden sonra yalnız değişime katılan kardeşlerin uçları farklı renktedir.
function strand(c, g, s, color, endColor, h, id, exchange = false) {
  const p = (t) => [s * (1.35 + 4.9 * t * t), t * h, 1.4 * sin(t * 3) * s]
  c.tube(
    id,
    line(24, (u) => p(-1 + 1.53 * u)),
    1.72,
    color,
    g,
  )
  c.tube(
    exchange ? 8 : id,
    line(8, (u) => p(0.53 + 0.47 * u)),
    1.73,
    endColor,
    g,
  )
  for (const d of [-1, 1])
    c.ball(exchange && d > 0 ? 8 : id, p(d), 1.72, d < 0 ? color : endColor, null, g)
  loop(14, (_, j) => {
    const t = j / 7 - 1
    const [x, y, z] = p(t)
    c.ball(
      exchange && t > 0.53 ? 8 : id,
      [x, y, z],
      [1.85, 0.69, 1.87],
      t > 0.53 ? endColor : color,
      [0, 0, -s * t * 0.42],
      g,
    )
  })
  c.ball(5, [s * 1.12, 0, 0.55], 2.02, amber, null, g)
}
function membrane(c, x, y, w, h, id = 1) {
  const g = c.group()
  g.position.set(x, y, -5)
  const point = (u, v) => {
    const a = tau * u,
      r = sin(v * 1.571) * (1 + 0.016 * cos(7 * a) + 0.01 * sin(11 * a))
    return [w * cos(a) * r, h * sin(a) * r, -h * 0.55 * cos(v * 1.571)]
  }
  c.mesh(id, sheet(90, 24, point), 0xe4efda, g)
  c.tube(
    id,
    line(90, (t) => point(t, 1)),
    1.08,
    sea,
    g,
  )
  c.tube(
    id,
    line(90, (t) => {
      const [a, b] = point(t, 1)
      return [0.977 * a, 0.977 * b, 0.38]
    }),
    0.48,
    0x9dc9b0,
    g,
  )
  return g
}
function spindle(c, x, y, target) {
  const p = [x, y, 1]
  for (let k = 0; k < 12; k++) {
    const a = (k * tau) / 12
    c.tube(2, [p, [x + 6.3 * cos(a), y + 6.3 * sin(a), 0]], 0.27, 0xaf8051)
  }
  c.ball(2, p, 2.57, 0xe19439)
  for (let j = -2; j <= 2; j++) {
    const g = c.group()
    g.position.set(...p)
    c.tube(
      3,
      line(16, (t) => [50 * t, j * 3.8 * sin(t * Math.PI), -1.7 * sin(Math.PI * t)]),
      0.29,
      0x578d86,
      g,
    )
    c.animate((t) => {
      const [a, b] = target(t)
      g.scale.x = Math.max(0.1, Math.hypot(a - x, b - y)) / 50
      g.rotation.z = Math.atan2(b - y, a - x)
    })
  }
}
const move = (t) => ease((t - 0.17) / 0.65)
function division(c, kind) {
  const first = kind === 1,
    second = kind === 2
  for (const y of second ? [-26, 26] : [0]) {
    const w = second ? 51 : 65,
      h = second ? 22 : 45
    membrane(c, 0, y, w, h)
    for (const s of [-1, 1]) {
      const pole = s * (w - 10)
      if (first) {
        const g = c.group()
        const col = s < 0 ? blue : red
        for (const a of [-1, 1])
          strand(c, g, a, col, a === -s ? (s < 0 ? red : blue) : col, 21, s < 0 ? 4 : 6, a === -s)
        const x = (t) => s * (7 + 31 * move(t))
        c.animate((t) => (g.position.x = x(t)))
        spindle(c, pole, 0, (t) => [x(t), 0])
      } else {
        for (const row of second ? [Math.sign(y)] : [-1, 1]) {
          const mid = second ? y : row * 17,
            col = row < 0 ? blue : red
          const exchanged = second && s === -row
          const g = c.group()
          strand(
            c,
            g,
            s,
            col,
            exchanged ? (row < 0 ? red : blue) : col,
            second ? 12 : 13,
            row < 0 ? 4 : 6,
            exchanged,
          )
          const x = (t) => s * (second ? 28 : 36) * move(t)
          c.animate((t) => {
            g.position.set(x(t), mid, 2)
          })
          spindle(c, pole, y, (t) => [x(t) + s, mid])
        }
      }
    }
  }
}
function paired(c) {
  membrane(c, 0, 0, 50, 39)
  for (const s of [-1, 1]) {
    const col = s < 0 ? blue : red
    const g = c.group()
    g.position.x = s * 7.4
    strand(c, g, s, col, col, 25, s < 0 ? 4 : 6)
    const f = (t) => [
      -s * (1.4 + 5.6 * t * t + 4.1 * ease((t - 0.1) / 0.45)),
      25 * t,
      2 * s * sin(5 * t),
    ]
    c.tube(
      7,
      line(34, (t) => f(-1 + t * 1.53)),
      1.76,
      col,
      g,
    )
    c.tube(
      8,
      line(15, (t) => f(0.53 + t * 0.47)),
      1.76,
      col,
      g,
    )
    c.ball(5, [-s, 0, 1], 2.25, amber, null, g)
  }
  c.ring(9, [0, 13.25, 3.4], 5.5, 0.56, 0xc8933e)
}
function outcomes(c) {
  for (const x of [-31, 31]) {
    membrane(c, x, 24, 21, 19, 10)
    for (const s of [-1, 1]) {
      const g = c.group()
      g.position.set(x + 3.1 * s, 24, 2)
      g.scale.setScalar(0.69)
      strand(c, g, s, s === -1 ? blue : red, s === -1 ? blue : red, 14, s === -1 ? 4 : 6)
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 33,
      s = i < 2 ? -1 : 1,
      col = s < 0 ? blue : red
    membrane(c, x, -23, 14, 17, 11)
    const g = c.group()
    g.position.set(x - 1.8 * s, -23, 1)
    g.scale.setScalar(0.72)
    strand(c, g, s, col, i === 1 ? red : i === 2 ? blue : col, 15, s < 0 ? 4 : 6, i === 1 || i === 2)
  }
}
export default {
  sources: [
    ["NHGRI · Mitoz", "https://www.genome.gov/genetics-glossary/Mitosis"],
    ["NHGRI · Mayoz", "https://www.genome.gov/genetics-glossary/Meiosis"],
    ["NHGRI · Parça değişimi", "https://www.genome.gov/genetics-glossary/Crossing-Over"],
    "Tek çift kromozomlu örnekte (2n = 2) renkler homologları ayırır. Hareketler metafazdan anafaza geçişi gösterir. Çekirdek zarfının yeniden kurulması ve sitokinez sonuç görünümünde özetlenir.",
  ],
  parts: [
    [
      1,
      "Hücre sınırı",
      "Membrana cellularis",
      body,
      "Kesit boyunca hücrenin çevresini gösterir.",
      "Mayoz II’ye geçildiğinde iki ayrı hücre görürsün.",
    ],
    [
      2,
      "İğ kutbu",
      "Polus",
      body,
      "İğ ipliklerinin toplandığı bölgedir. Burada hayvan hücresindeki sentrozomla birlikte gösterildi.",
      "İğ ipliklerini izleyerek karşılıklı kutupları bul.",
    ],
    [
      3,
      "İğ iplikleri",
      "Microtubuli",
      body,
      "Kromozomların hareketini sağlayan mikrotübülleri içerir. Bazıları kinetokorlara bağlanır.",
      "Hareket boyunca kutupla kromozom arasındaki mesafe azalır.",
    ],
    [
      4,
      "Mavi homolog",
      "Chromosoma",
      dna,
      "Bir ebeveynden gelen kromozomu temsil eder.",
      "Mitozda her iki kutba da mavi bir kopya ulaşır.",
    ],
    [
      5,
      "Sentromer bölgesi",
      "Centromerum",
      dna,
      "Kinetokorların kurulduğu bölgedir. Eşlenmiş kromozomda kardeşlerin bağlantısı burada korunur.",
      "Mayoz I sırasında kardeş sentromerlerin birlikte kaldığını izle.",
    ],
    [
      6,
      "Kırmızı homolog",
      "Chromosoma",
      dna,
      "Diğer ebeveynden gelen, aynı genleri aynı konumlarda taşıyan kromozomdur.",
      "Mavi homologla farklı aleller taşıyabilir.",
    ],
    [
      7,
      "Kardeş olmayan kromatitler",
      "Chromatides",
      dna,
      "Eşleşen iki ayrı homologun birer kromatididir.",
      "Tetradın iç tarafında karşılaşan iki ipliği incele.",
    ],
    [
      8,
      "Değişen parça",
      "Crossing over",
      dna,
      "Profaz I’de kardeş olmayan kromatitler arasında karşılıklı DNA parçası değişimi olabilir.",
      "Mayoz I’de kırmızı bir kolun mavi ucunu ara.",
    ],
    [
      9,
      "Kiyazma",
      "Chiasma",
      dna,
      "Homologlar arasında gerçekleşmiş parça değişiminin görünür bağlantı noktasıdır.",
      "Altın halka bir işaretçidir. Ortadaki iki kromatidi izle.",
    ],
    [
      10,
      "Mitoz ürünleri",
      "2n",
      result,
      "Bu örnekte oluşan iki hücre de başlangıçtaki kromozom sayısını korur.",
      "Üst sıradaki iki hücrenin her birinde iki kromozom say.",
    ],
    [
      11,
      "Mayoz ürünleri",
      "n",
      result,
      "İki bölünmenin sonunda kromozom sayısı yarıya inmiş dört hücre gösterilir.",
      "Alt sırada her hücrede bir kromozom vardır. İkisi parça değişiminin izini taşır.",
    ],
  ],
  views: [
    {
      name: "Mitoz",
      hash: "mitoz",
      labels: [1, 2, 3, 4, 5, 6],
      motion: "Kardeşlerin ayrılması",
      seconds: 6,
      hint: "2n = 2 olan örnekte iki eşlenmiş kromozom var. Kardeş kromatitler ayrılınca her kutba bir kırmızı ve bir mavi kromozom ulaşır.",
      draw: (c) => division(c, 0),
    },
    {
      name: "Profaz I",
      hash: "eslesme",
      labels: [1, 4, 5, 6, 7, 8, 9],
      hint: "Bir homolog çifti yan yana geldiğinde dört kromatit bir tetrat oluşturur. İşaretli yerde kardeş olmayan kromatitlerin yollarını izle.",
      draw: paired,
    },
    {
      name: "Mayoz I",
      hash: "bir",
      labels: [1, 2, 3, 4, 5, 6, 8],
      motion: "Homologların ayrılması",
      seconds: 6,
      hint: "Parça değişiminin ardından homologlar ayrılır. Her kromozomun iki kardeş kromatidi birlikte hareket eder.",
      draw: (c) => division(c, 1),
    },
    {
      name: "Mayoz II",
      hash: "iki",
      labels: [1, 2, 3, 4, 5, 6, 8],
      motion: "Kardeşlerin ayrılması",
      seconds: 6,
      hint: "Arada yeni bir DNA eşlenmesi gerçekleşmez. İki hücrede de bu kez kardeş kromatitler karşı kutuplara çekilir.",
      draw: (c) => division(c, 2),
    },
    {
      name: "Sonuçlar",
      hash: "sonuc",
      labels: [10, 11, 4, 6, 8],
      hint: "Üstte mitozun iki diploit hücresi, altta mayozun dört haploit hücresi var. Her hücredeki kromozomları say.",
      draw: outcomes,
    },
  ],
}
