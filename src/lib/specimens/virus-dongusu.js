import { line, loop, tau, sin, cos, ease } from "./biyoloji/forms.js"
import { jade, rust, blue, aqua, plum, iris, place, cup, coil } from "./biyoloji/atlas.js"

function host(c, id = 1, p = [0, 0, 0]) {
  const g = place(c, p)
  cup(c, id, 38, 21, 15, 2, jade, g, 0.75)
  c.ball(id, [0, 0, -6], [37, 21, 7], aqua, null, g)
  coil(c, 2, [0, 0, 3], 21, 10, 9, 1, plum, g)
  return g
}
function phage(c, id, s) {
  const g = place(c, [0, 0, 0], s)
  c.ball(id, [0, 9, 0], [5, 6, 5], iris, null, g)
  c.tube(
    id,
    [
      [0, 4, 0],
      [0, -4, 0],
    ],
    1.5,
    blue,
    g,
  )
  loop(5, (t) =>
    c.tube(
      id,
      [
        [0, -4, 0],
        [4 * cos(tau * t), -2, 4 * sin(tau * t)],
        [6 * cos(tau * t), -8, 6 * sin(tau * t)],
      ],
      0.48,
      plum,
      g,
    ),
  )
  return g
}
function entry(c) {
  host(c)
  const g = phage(c, 3, 1.35)
  const dna = c.tube(
    4,
    line(36, (t) => [2 * sin(12 * t), 5 * t, cos(12 * t)]),
    0.85,
    rust,
  )
  c.animate((t) => {
    const y = 45 - 14 * ease(t * 2)
    g.position.set(0, y, 0)
    dna.position.set(0, y + 9 - 34 * ease(t * 2 - 1), 6)
  })
}
function lytic(c) {
  const h = host(c)
  c.animate((t) => h.scale.setScalar(1 - 0.999 * ease(t * 6 - 3.5)))
  loop(10, (u) => {
    const g = phage(c, 5, 0.55)
    g.rotation.z = tau * u
    c.animate((t) => {
      const f = ease(t * 2.7 - 1.6)
      g.scale.setScalar(0.08 + 0.58 * ease(t * 3 - u))
      g.position.set((24 + 28 * f) * cos(tau * u), (12 + 24 * f) * sin(tau * u), 9 + 8 * f * sin(12 * u))
    })
  })
}
function latent(c) {
  for (const s of [-1, 1]) {
    const g = host(c, s === 1 ? 7 : 1)
    c.tube(
      6,
      [
        [-8, 10, 5],
        [-4, 13, 4],
        [2, 9, 6],
        [9, 10, 4],
      ],
      2.2,
      rust,
      g,
    )
    c.animate((t) => {
      g.position.y = s * (22 * ease(t) + 0.1)
      g.scale.setScalar(s === 1 ? 0.01 + 0.93 * ease(3 * t) : 1)
    })
  }
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 1, s. 22"],
  parts: [
    [
      1,
      "Konak hücre",
      "Bakteri",
      "Faj ve konak",
      "Virüsler protein üretimi için hücrenin ribozomlarına ihtiyaç duyar.",
      "Kesitte sitoplazmayı incele.",
    ],
    [
      2,
      "Bakteri DNA’sı",
      "Kromozom",
      "Faj ve konak",
      "Bakterinin genetik bilgisini taşır.",
      "Uzun mor kıvrımla kısa turuncu bölgeyi karşılaştır.",
    ],
    [
      3,
      "Bakteriyofaj",
      "Faj",
      "Faj ve konak",
      "Bakterileri konak olarak kullanan bir virüstür.",
      "Protein kılıf ve kalıtsal maddeyi ayırt et.",
    ],
    [
      4,
      "Faj DNA’sı",
      "Genom",
      "Faj ve konak",
      "Bu örnekte kalıtsal madde hücreye girerken kılıf dışarıda kalır.",
      "Her virüsün giriş biçimi aynı değildir.",
    ],
    [
      5,
      "Yeni fajlar",
      "Litik döngü",
      "Yaşam döngüsü",
      "Hücre içinde üretilen bileşenlerden yeni fajlar oluşur.",
      "Konak hücre parçalandığında fajlar çevreye dağılır.",
    ],
    [
      6,
      "Profaj",
      "Lizojenik döngü",
      "Yaşam döngüsü",
      "Bazı fajların DNA’sı bakteri kromozomuna katılarak kalabilir.",
      "Kopyalanan bölge yavru hücrelere aktarılabilir.",
    ],
    [
      7,
      "Yavru hücre",
      "İkiye bölünme",
      "Yaşam döngüsü",
      "Bakterinin bölünmesiyle iki hücre oluşur.",
      "Lizojenik durumda iki hücre de profaj taşıyabilir.",
    ],
  ],
  views: [
    {
      name: "Konak",
      hash: "konak",
      labels: [1, 2, 3, 4],
      hint: "Bu DNA fajının kalıtsal maddesi hücreye geçer. Kılıfın konumunu takip et.",
      motion: "Konakla etkileşim",
      samples: [0.5, 1],
      draw: entry,
    },
    {
      name: "Litik döngü",
      hash: "litik",
      labels: [1, 2, 5],
      hint: "Yeni fajların oluşmasını ve konak hücrenin parçalanmasıyla çevreye yayılmasını izle.",
      motion: "Yeni fajlar",
      samples: [0.5, 1],
      draw: lytic,
    },
    {
      name: "Lizojenik döngü",
      hash: "lizojenik",
      labels: [1, 2, 6, 7],
      hint: "Kromozomun turuncu gösterilen profaj bölgesinin bölünmeyle iki hücreye aktarılmasını izle.",
      motion: "Kalıtsal aktarım",
      samples: [0.5, 1],
      draw: latent,
    },
  ],
}
