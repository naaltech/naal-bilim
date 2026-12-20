import { line, loop, tau, sin, cos, ease, show } from "./biyoloji/forms.js"
import { jade, rust } from "./biyoloji/atlas.js"
import { bacterium, radius } from "./biyoloji/bakteri.js"
import { phage, phageSource } from "./biyoloji/faj.js"

const contact = radius + 11.6
const stroke = 4.6
const entryPoint = contact - 11.8 - stroke

// Konak görünümünün son karesi ile litik döngünün ilk karesi aynı ipliği gösterir.
function payload(c) {
  const received = c.group()
  c.tube(
    4,
    [
      [0, 0, 0],
      [0, -1.3, 2],
      [0, -2.7, 5.8],
      ...line(64, (t) => [5.6 * sin(t * 13), -3.6 - 5.4 * t, 7.6 + 1.5 * cos(t * 13)]),
    ],
    0.46,
    rust,
    received,
  )
  return received
}

function entry(c) {
  bacterium(c, { host: 1 })
  const { g, genome, head, sheath, shaft } = phage(c, {
    id: 3,
    dna: 4,
    cut: true,
    surface: (z) => Math.sqrt(radius ** 2 - z ** 2) - contact,
  })
  // Başta, tüpte ve sitoplazmada görülen bölümler aynı eksende birleşir.
  const channel = c.tube(
    4,
    [
      [0, 0, 0],
      [0, -1, 0],
    ],
    0.32,
    rust,
    head,
  )
  const received = payload(c)
  received.position.y = entryPoint
  c.pin(1, [24, 7, 8])
  c.pin(2, [-13, -4, 6])
  c.pin(3, [-5, contact + 15, 2])
  c.pin(4, [3, contact + 15, 2])
  c.animate((t) => {
    g.position.y = contact + 7 * (1 - ease(t / 0.28))
    // Taban ve lifler yüzeyde kalır. Baş ile tüp aynı mesafeyi ilerler.
    const contraction = ease((t - 0.28) / 0.12)
    const travel = stroke * contraction
    head.position.y = shaft.position.y = -travel
    sheath.scale.set(1 + 0.36 * contraction, 1 - travel / 8.7, 1 + 0.36 * contraction)
    sheath.position.y = -8.15 * (1 - sheath.scale.y)
    const out = ease((t - 0.4) / 0.48)
    show(genome, out < 0.99)
    show(received, t > 0.56)
    show(channel, t > 0.4 && t < 1)
    genome.scale.setScalar(Math.max(0.001, 1 - out))
    const distance = contact - stroke + 1.8 - entryPoint
    const start = 1.8 - distance * ease((t - 0.88) / 0.12)
    channel.position.y = start
    channel.scale.y = Math.max(0.001, start - 1.8 + distance * ease((t - 0.4) / 0.16))
    received.scale.setScalar(Math.max(0.001, ease((t - 0.56) / 0.44)))
  })
}

function lytic(c) {
  const { halves, contents, dna } = bacterium(c, { host: 1, breakApart: true })
  c.pin(1, [-25, 6, 8])
  c.pin(2, [-8, -3, 6])
  c.pin(4, [1, 6, 4.6])
  c.pin(5, [15, 4, 7])
  c.animate((t) => {
    const burst = ease((t - 0.63) / 0.37)
    show(dna, t < 0.23)
    show(contents, t < 0.68)
    dna.scale.setScalar(1 - 0.999 * ease(t * 4))
    contents.scale.setScalar(1 - 0.999 * ease((t - 0.61) / 0.09))
    halves.forEach((half, i) => {
      const s = 2 * i - 1
      half.position.set(s * 18 * burst, -4 * burst, -6 * burst)
      half.rotation.z = -s * 0.7 * burst
      half.scale.setScalar(1 - 0.74 * burst)
    })
  })
  loop(8, (u, i) => {
    const copy = payload(c)
    const { g, head } = phage(c, { id: 5, small: true })
    const a = (tau * ((i < 4 ? 3 - i : i) + 0.5)) / 8
    c.animate((t) => {
      const x = ((i % 4) - 1.5) * 10
      const y = i < 4 ? 4.4 : -4.4
      const spread = ease(t / 0.22)
      const pack = ease((t - 0.26 - 0.08 * u) / 0.14)
      const amount = i === 3 ? 1 : ease((t - 0.1 * u) / 0.13)
      const scale = (1 - spread * 0.48) * amount * (1 - pack)
      show(copy, scale > 0.025)
      copy.scale.setScalar(Math.max(0.001, scale))
      copy.position.set(
        x * spread + 2.7 * pack * cos(a + 0.63),
        (entryPoint - 6) * (1 - spread) + y * spread + 6 * scale + 2.7 * pack * sin(a + 0.63),
        7 * (1 - scale),
      )
      const f = ease((t - 0.65) / 0.35)
      const size = ease((t - 0.19 - 0.1 * u) / 0.18)
      const apart = 1 - ease((t - 0.39 - 0.08 * u) / 0.15)
      head.position.set(6 * apart, 3 * apart, 0)
      head.rotation.z = -0.56 * apart
      show(g, size > 0.08)
      g.rotation.z = a + f
      g.scale.setScalar(0.001 + (0.29 - 0.07 * apart) * size + 0.24 * f)
      g.position.set(
        x * (1 - f) + 40 * f * cos(a),
        y * (1 - f) + 27 * f * sin(a),
        7 + 8 * f * sin(12 * u),
      )
    })
  })
}
function latent(c) {
  const first = bacterium(c, { host: 1, prophage: 6 })
  const second = bacterium(c, { host: 7, prophage: 6 })
  c.pin(1, [-24, 6, 7])
  c.pin(2, [-10, -4, 6])
  c.pin(6, [2, 3, 6])
  c.pin(7, [20, -8, 7])
  const septum = c.ring(1, [0, 0, 0], radius, 0.58, jade, [0, Math.PI / 2, 0])
  // İki kromozom uzun eksen boyunca ayrılır. Yeni kutuplar orta hatta
  // karşılaşırken kamçılar iki hücrenin dış uçlarında kalır.
  c.animate((t) => {
    const copy = ease(t / 0.44)
    const divide = ease((t - 0.44) / 0.3)
    const gap = ease((t - 0.78) / 0.22)
    const split = t >= 0.74
    const width = split ? 0.59 : 1 + 0.18 * copy
    show(septum, t > 0.44 && !split)
    septum.scale.setScalar(1 - 0.94 * divide)
    const offset = split ? 32 * width + 3 * gap : 0
    show(second.dna, copy > 0.05)
    show(second.halves[0], split)
    show(second.contents, split)
    for (const [cell, sign] of [
      [first, -1],
      [second, 1],
    ]) {
      const shell = cell.halves[0]
      shell.scale.set(sign * width, 1 - 0.18 * divide, 1 - 0.18 * divide)
      shell.position.x = sign * offset
      cell.contents.scale.copy(shell.scale)
      cell.contents.position.copy(shell.position)
      cell.dna.position.x = sign * (15.5 * copy + 3.38 * divide + 3 * gap)
      const amount = sign === 1 ? Math.max(0.001, copy) : 1
      cell.dna.scale.set((1 - 0.3 * copy - 0.11 * divide) * amount, amount * (1 - 0.18 * divide), amount)
    }
  })
}
export default {
  sources: [
    "Biyotik 2026 · 9. sınıf · BİKAF 1, s. 22",
    phageSource,
    ["T4 · Kuyruk kılıfının yapısı", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2670864/"],
    [
      "OpenStax · Virüslerin yaşam döngüsü",
      "https://openstax.org/books/microbiology/pages/6-2-the-viral-life-cycle",
    ],
    "Konak ve litik döngü T4 tipi bir fajı, lizojenik döngü ise kromozoma katılabilen farklı bir fajı örnekler.",
  ],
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
      "Mor iplik, bakterinin halkasal kromozomunu gösterir.",
    ],
    [
      3,
      "Bakteriyofaj",
      "Faj",
      "Faj ve konak",
      "Bakterileri konak olarak kullanan bir virüstür.",
      "Çok yüzlü başı, kuyruk kılıfını ve hücreye tutunan lifleri ayırt et.",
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
      eye: [-0.26, 0.14, 1],
      caption: (t) =>
        t < 0.28
          ? "Bakteriyofajın lifleri bakterinin yüzeyine tutunur."
          : t < 0.44
            ? "Kuyruk kılıfı kısalır ve iç tüpü hücre örtüsünden geçirir. Baş dışarıda kalır."
            : "Turuncu faj DNA’sı kuyruk tüpünden bakterinin içine geçer.",
      trackMotion: true,
      draw: entry,
    },
    {
      name: "Litik döngü",
      hash: "litik",
      labels: [1, 2, 4, 5],
      hint: "Yeni fajların oluşmasını ve konak hücrenin parçalanmasıyla çevreye yayılmasını izle.",
      motion: "Yeni fajlar",
      samples: [0.5, 1],
      eye: [-0.16, 0.12, 1],
      caption: (t) =>
        t < 0.25
          ? "Faj DNA’sı kopyalanır, bakteri ribozomlarında faj proteinleri üretilir."
          : t < 0.65
            ? "DNA kopyaları başlara yerleşir. Baş ve kuyruk birleşerek yeni fajları oluşturur."
            : "Bakteri parçalanır ve yeni fajlar serbest kalır.",
      inspectAt: { 2: 0, 4: 0.18, 5: 0.56 },
      trackMotion: true,
      draw: lytic,
    },
    {
      name: "Lizojenik döngü",
      hash: "lizojenik",
      labels: [1, 2, 6, 7],
      hint: "Kromozomun turuncu gösterilen profaj bölgesinin bölünmeyle iki hücreye aktarılmasını izle.",
      motion: "Kalıtsal aktarım",
      samples: [0.5, 1],
      eye: [0, 0.2, 1],
      caption: (t) =>
        t < 0.42
          ? "Bu örnekte turuncu profaj, bakteri kromozomuyla birlikte kopyalanır."
          : "Bölünme sonucunda iki yavru hücre de profajı taşır.",
      inspectAt: { 7: 1 },
      trackMotion: true,
      draw: latent,
    },
  ],
}
