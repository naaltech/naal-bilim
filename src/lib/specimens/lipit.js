import { line, loop, tau, sin, cos, PI, ease } from "./biyoloji/forms.js"
import { jade, green, rust, blue, aqua, plum, iris, cream, ink } from "./biyoloji/atlas.js"

function tail(c, id, x, y, kink, g) {
  const p = loop(10, (_, i) => [x + 5 * i, y + (i % 2 ? 2 : -2) - (kink ? Math.max(i - 4, 0) * 3 : 0), i % 2])
  c.tube(id, p, 1.45, jade, g)
  p.forEach((q) => c.ball(id, q, 2.35, id === 5 ? blue : green, null, g))
  if (kink)
    c.tube(
      id,
      p.slice(4, 6).map(([a, b, z]) => [a, b + 2.8, z]),
      0.76,
      rust,
      g,
    )
}
function triglyceride(c) {
  c.tube(
    1,
    [
      [-40, -18, 0],
      [-40, 18, 0],
    ],
    2,
    blue,
  )
  loop(3, (_, i) => {
    const y = (i - 1) * 18
    c.ball(1, [-40, y, 0], 4, blue)
    const g = c.group()
    tail(c, 2, -30, y, false, g)
    c.ball(2, [-30, y, 0], 3.8, ink, null, g)
    const bond = c.ball(3, [-35, y, 0], [4, 2.5, 3], rust)
    const water = c.group()
    c.ball(4, [0, 0, 0], 3, aqua, null, water)
    for (const k of [-1, 1]) c.ball(4, [k * 3, 3, 0], 1.7, cream, null, water)
    c.animate((t) => {
      const u = ease(3 * t - i)
      g.position.x = 23 * (1 - u)
      bond.scale.setScalar(0.01 + 3.3 * u)
      water.position.set(-22 + 45 * u, y + 9 * u, 10)
      water.scale.setScalar(0.01 + u)
    })
  })
}
function lipids(c) {
  tail(c, 5, -26, 15, false)
  tail(c, 6, -26, -3, true)
}
function phospho(c) {
  c.ball(7, [-34, 0, 0], 9, blue)
  c.ball(7, [-39, 4, 4], 5, iris)
  for (const k of [-1, 1]) tail(c, k === 1 ? 5 : 6, -25, k * 4, k < 0)
}
function steroid(c) {
  for (const [x, y, n, a] of [
    [-26, 0, 6, 0],
    [-11, 8.66, 6, 0],
    [4, 0, 6, 0],
    [18.46, 8.35, 5, -PI / 30],
  ]) {
    const p = line(n, (t) => [
      x + (n === 6 ? 10 : 8.5) * cos(t * tau + a),
      y + (n === 6 ? 10 : 8.5) * sin(t * tau + a),
      0,
    ])
    c.tube(8, p, 1.17, plum)
    p.slice(0, -1).forEach((v) => c.ball(8, v, 2.2, iris))
  }
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 2, s. 11–12", "Biyotik 2026 · 10. sınıf · BİKAF 3, s. 12"],
  parts: [
    [
      1,
      "Gliserol",
      "Üç karbonlu alkol",
      "Trigliserit",
      "Üç hidroksil grubu yağ asitleriyle ester bağı oluşturabilir.",
      "Mavi omurgadaki üç bağlantı noktasını bul.",
    ],
    [
      2,
      "Yağ asidi",
      "Hidrokarbon zinciri",
      "Trigliserit",
      "Bir ucunda karboksil grubu bulunur.",
      "Zincirleri gliserole doğru izle.",
    ],
    [
      3,
      "Ester bağı",
      "–COO–",
      "Trigliserit",
      "Gliserol ile yağ asidinin birleştiği bölgedir.",
      "Bir trigliseritte üç ester bağı vardır.",
    ],
    [
      4,
      "Su",
      "Net tepkime",
      "Trigliserit",
      "Gliserol ile üç serbest yağ asidinin esterleşmesinde net üç su oluşur.",
      "Her bağa karşılık bir su say.",
    ],
    [
      5,
      "Doymuş zincir",
      "Tekli bağlar",
      "Yağ çeşitleri",
      "Karbonlar arasında çift bağ yoktur.",
      "Görece düz zincirler sık paketlenebilir.",
    ],
    [
      6,
      "Doymamış zincir",
      "Cis çift bağ",
      "Yağ çeşitleri",
      "Cis yapı zincirde bir bükülmeye yol açar.",
      "İki paralel bağın bulunduğu noktayı bul.",
    ],
    [
      7,
      "Fosfolipit başı",
      "Polar bölge",
      "Yağ çeşitleri",
      "Fosfat içeren baş grubu suyla etkileşir.",
      "İki kuyruğun aynı başa bağlandığına dikkat et.",
    ],
    [
      8,
      "Steroit çekirdeği",
      "Dört kaynaşmış halka",
      "Yağ çeşitleri",
      "Üç altıgen ve bir beşgen halkadan oluşur.",
      "Kolesterolün temel karbon iskeletidir.",
    ],
  ],
  views: [
    {
      name: "Trigliserit",
      hash: "yag",
      labels: [1, 2, 3, 4],
      hint: "Üç yağ asidinin gliserole bağlanmasıyla bir trigliserit ve net üç su oluşur.",
      motion: "Esterleşme",
      eye: [0.2, 0.23, 1],
      samples: [0.5, 1],
      draw: triglyceride,
    },
    {
      name: "Zincirler",
      hash: "zincir",
      labels: [5, 6],
      hint: "Üstte doymuş, altta cis çift bağ içeren doymamış bir zincir var. Karbon sayıları temsilîdir.",
      draw: lipids,
    },
    {
      name: "Fosfolipit",
      hash: "fosfolipit",
      labels: [5, 6, 7],
      hint: "Fosfat içeren başa bağlı iki kuyruğu trigliseritin üç zinciriyle karşılaştır.",
      draw: phospho,
    },
    {
      name: "Steroit",
      hash: "steroit",
      labels: [8],
      hint: "Steroitlerin ortak halka iskeletini incele. Yan gruplar gösterilmedi.",
      draw: steroid,
    },
  ],
}
