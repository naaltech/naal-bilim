import { beads, line, loop, stream, sheet, tau, sin, cos, PI, ease, show } from "./biyoloji/forms.js"
import { jade, green, gold, rust, blue, plum, iris, place } from "./biyoloji/atlas.js"

// Küresel kesitte ön pencerenin sınırı iki yaprakçıkta da aynı açıyı izler.
// Kenardaki fosfolipit başları ve kuyrukları tek bir zarın kalınlığını gösterir.
function membrane(c, id, radius, color, inner, parent, detail = false) {
  const wall = place(c, [0, 0, 0], radius, 0, parent)
  wall.rotation.set(-0.22, 0.38, 0)
  function point(a, v, r) {
    const start = 1.02 + 0.09 * cos(3 * a + 1.3) + 0.08 * sin(2 * a)
    const b = start + (PI - start) * v
    const s = sin(b)
    const d = r * (1 + 0.035 * sin(3 * a + b) * s ** 2 + 0.03 * cos(b * 5) * s)
    return [d * s * cos(a), d * s * sin(a), d * cos(b)]
  }
  for (const [r, tint] of [
    [1, color],
    [0.915, inner],
  ]) {
    c.mesh(
      id,
      sheet(96, 40, (u, v) => point(tau * u, v, r)),
      tint,
      wall,
    )
  }
  c.mesh(
    id,
    sheet(96, 2, (u, v) => point(tau * u, 0, 0.915 + 0.085 * v)),
    0xf2c7aa,
    wall,
  )
  if (!detail) return
  const lipids = loop(112, (t) => tau * t)
  for (const r of [1, 0.915]) {
    beads(
      c,
      id,
      r === 1 ? 0xb797d0 : 0xe3b5d3,
      lipids.map((a) => [...point(a, 0, r), 0.022]),
      wall,
      8,
    )
  }
  // Kesit boyunca fosfolipitlerin arasındaki küçük oluklar.
  c.mesh(
    id,
    sheet(224, 4, (u, v) => point(tau * u, -0.006 * sin(112 * PI * u) ** 2, 0.93 + 0.055 * v)),
    0xe4a68d,
    wall,
  )
  const patches = loop(230, (t, i) => {
    const a = i * 2.4,
      v = (0.015 + 0.87 * t) ** 1.5
    const p = point(a, v, 0.997)
    return [...p, 0.013 + 0.011 * sin(i * 13) ** 2]
  })
  beads(c, id, 0xa58bc3, patches, wall, 8)
}

function sac(c) {
  membrane(c, 1, 27, iris, 0xdec3df, null, true)
  // Her enzimin iki lobu arasında bir oyuk bırak. Dizilimi lümenin
  // derinliğine yay, merkezde kofulun içeriği için yer kalsın.
  const sites = [
    [-11, 11, 4],
    [3, 15, -3],
    [13, 10, 8],
    [17, -1, -2],
    [9, -13, 5],
    [-3, -16, 1],
    [-13, -9, -7],
    [-6, 1, -14],
    [6, -5, -15],
    [0, 6, 8],
    [-17, 2, 3],
    [16, -10, -4],
  ]
  sites.forEach((p, i) => {
    const g = place(c, p, 0.78 + 0.26 * sin(7 * i) ** 2, 2.4 * i)
    g.rotation.x = 0.55 * sin(3.6 * i)
    c.ball(4, [-1.3, 0, 0], [2.25, 3.45, 2.6], jade, [0, 0, 0.24], g)
    c.ball(4, [1.45, -0.7, 0.15], [1.84, 2.8, 1.8], 0x54af96, [0, 0, -0.53], g)
    c.ball(4, [-0.2, -2.1, 0.35], [2.2, 1.82, 2.1], jade, null, g)
    c.ball(4, [-1.8, 0.49, 1.97], [1.36, 1.68, 1.1], 0x4da589, null, g)
  })
  c.pin(1, [-20, -11, 14])
  c.pin(4, [9, -13, 5])
}
function pump(c) {
  sac(c)
  const channel = place(c, [-8, 23.5, 9], 1, 0.31)
  loop(7, (t) => {
    const x = cos(t * tau),
      z = sin(t * tau)
    c.ball(2, [3.1 * x, 0, 3.1 * z], [1.48, 4.2, 1.48], plum, null, channel)
    c.ball(2, [3.76 * x, 7, 3.76 * z], [2, 3.3, 2], t < 0.5 ? 0xa66389 : 0xc78291, null, channel)
  })
  for (const y of [2.7, 4.3]) c.ring(2, [0, y, 0], 3.5, 0.62, gold, [PI / 2, 0, 0], channel)
  c.pin(2, [-12, 32, 5])
  c.pin(3, [11, 11, 2])
  stream(
    c,
    3,
    [
      [-13, 39, 9],
      [-9, 27, 9],
      [-6.3, 19, 9],
      [-2, 13, 7],
      [6, 8, 4],
      [10, 3, 2],
    ],
    blue,
    1.22,
    7,
  )
  const ions = loop(27, (t, i) => {
    const r = 5 + 15 * sin(i * 7.9) ** 2
    return [r * cos(i * 2.4), r * sin(i * 2.4), 10 * sin(i * 4.2), 0.72 + 0.38 * cos(23 * t) ** 2]
  })
  beads(c, 3, blue, ions)
}
function recycle(c, auto) {
  sac(c)
  const g = c.group()
  const id = auto ? 7 : 5
  membrane(c, id, 14, jade, 0x86cbad, g)
  c.pin(id, [-57, 6, 17])
  c.pin(6, [37, 5, 8])
  if (auto) {
    membrane(c, 7, 11.5, green, 0xc6df93, g)
    c.ball(8, [0, 0, 0], [10, 5, 4], rust, null, g)
    c.tube(
      8,
      line(32, (t) => [14 * t - 7, 3 * sin(8 * PI * t), 3.7]),
      0.66,
      gold,
      g,
    )
  } else
    loop(10, (t, i) => c.ball(5, [6 * cos(t * tau), 5 * sin(t * tau), 5 * sin(i * 4)], 2.7, rust, null, g))
  c.animate((t) => {
    show(g, t < 0.81)
    g.position.set(-47 + 47 * ease(t * 1.65), 0, 10)
    g.scale.setScalar(1 - 0.999 * ease((t - 0.5) * 3))
  })
  const products = c.group()
  c.animate((t) => show(products, t > 0.5))
  loop(12, (t) => {
    const m = c.ball(6, [0, 0, 10], 1.8, gold, null, products)
    c.animate((u) => {
      const v = ease((u - 0.55) * 2.3)
      m.position.set(
        7 * cos(t * tau) + 39 * v,
        (1 - v) * 7 * sin(t * tau) + 6 * sin(t * 22) * v,
        8 + 6 * cos(19 * t),
      )
      m.scale.setScalar(0.001 + 1.22 * ease((u - 0.49) * 5))
    })
  })
}
export default {
  sources: [
    ["NCBI · Lizozomlar", "https://www.ncbi.nlm.nih.gov/books/NBK9953/"],
    "Biyotik 2026 · 9. sınıf · BİKAF 4, s. 11–13",
    "Biyotik 2026 · 10. sınıf · BİKAF 3, s. 2",
  ],
  parts: [
    [
      1,
      "Lizozom zarı",
      "Tek katlı zar",
      "Hücre içi sindirim",
      "Sindirim enzimlerini sitozolden ayırır.",
      "Zara gömülü pompayı bul.",
    ],
    [
      2,
      "Proton pompası",
      "V tipi ATPaz",
      "Hücre içi sindirim",
      "ATP kullanarak lümene proton taşır.",
      "İç ortamın asidik kalmasına yardım eder.",
    ],
    [
      3,
      "Proton",
      "H⁺",
      "Hücre içi sindirim",
      "Lümende birikmesi pH’ı düşürür.",
      "Mavi taneciklerin yönüne bak.",
    ],
    [
      4,
      "Hidrolaz",
      "Sindirim enzimi",
      "Hücre içi sindirim",
      "Asidik ortamda büyük molekülleri hidrolizle parçalar.",
      "Yeşil enzimlerin girintilerine yaklaş.",
    ],
    [
      5,
      "Besin kofulu",
      "Fagozom",
      "Geri kazanım",
      "Hücreye alınan büyük parçacıkları taşır.",
      "Lizozomla birleştiğinde içerik enzimlere ulaşır.",
    ],
    [
      6,
      "Küçük moleküller",
      "Yapı taşları",
      "Geri kazanım",
      "Sindirim ürünleri taşıyıcılarla sitozole geçebilir.",
      "Sarı birimlerin dışa hareketini izle.",
    ],
    [
      7,
      "Otofagozom",
      "Çift zar",
      "Geri kazanım",
      "Eskimiş hücresel bileşenleri sararak lizozoma taşır.",
      "İç içe iki zar besin kofulundan ayırt edilmesini sağlar.",
    ],
    [
      8,
      "Mitokondri",
      "Otofaji örneği",
      "Geri kazanım",
      "İşlevi bozulan mitokondri geri dönüşüme alınabilir.",
      "İç kıvrımlarıyla tanınır.",
    ],
  ],
  views: [
    {
      name: "Asitlik",
      hash: "asit",
      labels: [1, 2, 3, 4],
      hint: "Mavi protonların zar pompasından geçerek lizozomun içine girişini izle.",
      motion: "Proton taşınması",
      eye: [-0.11, -0.09, 1],
      samples: [0.5, 1],
      draw: pump,
    },
    {
      name: "Sindirim",
      hash: "besin",
      labels: [5, 1, 4, 6],
      hint: "Besin kofulunun lizozomla birleşmesinden sonra yapı taşlarının sitozole dönüşünü izle.",
      motion: "Hücre içi sindirim",
      samples: [0.5, 1],
      inspectAt: { 5: 0, 6: 0.86 },
      trackMotion: true,
      draw: (c) => recycle(c, false),
    },
    {
      name: "Otofaji",
      hash: "otofaji",
      labels: [7, 8, 1, 4, 6],
      hint: "Çift zarla çevrilen mitokondrinin lizozomda parçalanmasını ve yapı taşlarının geri kazanılmasını izle.",
      motion: "Otofaji",
      samples: [0.5, 1],
      inspectAt: { 7: 0, 8: 0, 6: 0.86 },
      trackMotion: true,
      draw: (c) => recycle(c, true),
    },
  ],
}
