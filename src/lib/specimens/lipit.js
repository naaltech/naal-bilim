import { loop, tau, sin, cos, PI, ease, show } from "./biyoloji/forms.js"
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
      // Ester bağı ve su, tepkime başlamadan önce yoktur.
      show(bond, u > 0.05)
      show(water, u > 0.05)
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
// Halkalar kenar paylaşarak kaynaşır: üç altıgen ve C halkasının sağ üst kenarına
// oturan beşgen D halkası, toplam 17 karbon. Bütün kenarlar 10 birimdir.
const pentagon = 5 / sin(PI / 5),
  apothem = 5 / Math.tan(PI / 5)
function steroid(c) {
  // Ortak bağ tek ve düz çizilir; her köşede bir karbon atomu bulunur.
  const atoms = new Map(),
    bonds = new Set()
  const at = (v) => {
    const key = v.map((n) => (Math.round(n * 100) / 100 + 0).toFixed(2)).join()
    if (!atoms.has(key)) atoms.set(key, v)
    return key
  }
  // Ders kitaplarındaki yönelim: A ve B altta yan yana, C sağ üstte, D beşgeni C'nin sağında.
  const h = 5 * Math.sqrt(3),
    dx = (3 * h + apothem + pentagon) / 2,
    dy = 7.5
  for (const [x, y, n, a] of [
    [0, 0, 6, PI / 6],
    [2 * h, 0, 6, PI / 6],
    [3 * h, 15, 6, PI / 6],
    // C halkasının sağ dikey kenarını (C13–C14) paylaşır.
    [4 * h + apothem, 15, 5, 0],
  ]) {
    const r = n === 6 ? 10 : pentagon
    const ring = Array.from({ length: n }, (_, k) => at([x - dx + r * cos((k * tau) / n + a), y - dy + r * sin((k * tau) / n + a), 0]))
    ring.forEach((key, k) => {
      const next = ring[(k + 1) % n]
      const bond = [key, next].sort().join("|")
      if (bonds.has(bond)) return
      bonds.add(bond)
      c.tube(8, [atoms.get(key), atoms.get(next)], 1.17, plum)
    })
  }
  atoms.forEach((v) => c.ball(8, v, 2.2, iris))
  // Etiket, çizgisi halkaları kesmesin diye A halkasının tepe karbonuna (C1) bağlanır.
  c.pin(8, [-dx, 10 - dy, 0])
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
