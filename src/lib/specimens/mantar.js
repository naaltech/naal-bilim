import { line, loop, stream, tau, sin, cos, PI, sqrt, ease, sheet } from "./biyoloji/forms.js"
import { jade, gold, rust, plum, iris, cream, brown, place } from "./biyoloji/atlas.js"

function threads(c, y) {
  loop(15, (t, i) => {
    const a = t * tau,
      point = (r, k = 0) => [
        r * cos(a) + k * sin(a),
        y - r * 0.32 + 2 * sin(r * 0.24 + i),
        r * 0.7 * sin(a) - k * cos(a),
      ]
    c.tube(
      4,
      line(20, (u) => point(u * 39)),
      [1.5, 0.8, 0.2],
      brown,
    )
    for (const d of [-1, 1])
      c.tube(
        5,
        line(9, (u) => point(19 + 14 * u, 10 * d * u)),
        [0.8, 0.16],
        gold,
      )
  })
}
function cap(c) {
  threads(c, -25)
  c.tube(
    3,
    [
      [0, -27, 0],
      [-3, -16, 0],
      [1, 6, 0],
      [0, 23, 0],
    ],
    [10, 7, 5, 8],
    cream,
  )
  c.tube(
    3,
    [
      [0, 7, 0],
      [0, 12, 0],
    ],
    [12, 5],
    0xf7e6cb,
  )
  const edge = (a) => 1 + 0.02 * sin(9 * a) + 0.014 * cos(5 * a)
  c.mesh(
    1,
    sheet(120, 36, (u, v) => {
      const a = tau * u,
        r = 43 * edge(a) * sin(v * 1.73)
      return [r * cos(a), 17 + 22 * cos(1.73 * v) + sin(8 * a) * v, r * sin(a)]
    }),
    rust,
  )
  loop(64, (t) =>
    c.mesh(
      2,
      sheet(13, 3, (u, v) => {
        const a = t * tau,
          r = 6 + 36 * u * edge(a)
        return [r * cos(a), 22 - 8 * u - v * 6 * sin(PI * u) + sin(a * 8) * u, r * sin(a)]
      }),
      cream,
    ),
  )
  loop(35, (t, i) => {
    const a = t * 2.4 * 35,
      b = 1.35 * sqrt(t),
      r = 43 * sin(b) * edge(a)
    c.ball(1, [r * cos(a), 17 + 22 * cos(b) + (sin(a * 8) * b) / 1.73, r * sin(a)], 1 + (i % 4) * 0.52, cream)
  })
  // Kutu ortası şapkanın altındaki kesik ete düşüyor. İşareti kırmızı üst yüze koy.
  c.pin(1, [12.2, 26.1, 36.8])
}
function mold(c) {
  threads(c, -21)
  for (const x of [-25, 0, 25]) {
    const y = x ? 13 : 29
    c.tube(
      8,
      [
        [x * 0.4, -25, 0],
        [x * 0.6, -9, 2],
        [x, y, 0],
      ],
      1.35,
      jade,
    )
    c.ball(6, [x, y, 0], 9, plum)
    loop(42, (t) => {
      const a = 42 * t * 2.4,
        z = 1 - 2 * t,
        r = 9 * sqrt(1 - z * z)
      c.ball(7, [x + r * cos(a), y + r * sin(a), 9 * z], 1.45, iris)
    })
    stream(
      c,
      7,
      [
        [x, y, 8],
        [x + 10, y + 6, 7],
        [x + 16, y - 5, 4],
        [x + 24, -25, 7],
      ],
      gold,
      1.35,
      6,
    )
  }
}
function yeast(c) {
  c.ball(9, [-13, 0, 0], [27, 30, 21], gold)
  c.ball(9, [-13, 0, 5], [25, 28, 19], cream)
  c.ball(11, [-17, 0, 21], 7, plum)
  const g = place(c, [12, 0, 0])
  c.ball(10, [13, 0, 0], [17, 17, 15], gold, null, g)
  c.ball(10, [13, 0, 4], [15, 15, 13], cream, null, g)
  const nuc = c.ball(11, [-17, 0, 21], 6, iris)
  c.animate((t) => {
    g.scale.setScalar(0.16 + 0.84 * ease(t * 1.3))
    nuc.position.set(-17 + 42 * ease(t * 1.5 - 0.4), 0, 21 - 6 * t)
  })
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 7", "Biyotik 2026 · 10. sınıf · BİKAF 4 ve 5"],
  parts: [
    [
      1,
      "Şapka",
      "Pileus",
      "Şapkalı mantar",
      "Spor oluşturan yüzeyi taşır.",
      "Altını görmek için modeli yukarı doğru döndür.",
    ],
    [
      2,
      "Lameller",
      "Yaprakçıklar",
      "Şapkalı mantar",
      "Şapkanın altındaki ince kıvrımlar spor oluşum yüzeyini genişletir.",
      "Merkezden kenara yayılan levhaları incele.",
    ],
    [
      3,
      "Sap",
      "Stipe",
      "Şapkalı mantar",
      "Şapkayı zeminin üzerinde tutar.",
      "Şapkanın altındaki halka örtü kalıntısıdır.",
    ],
    [
      4,
      "Miselyum",
      "Hif ağı",
      "Şapkalı mantar",
      "Besin kaynağına yayılan ipliklerin bütünüdür.",
      "Görünen şapka mantarın yalnızca bir bölümüdür.",
    ],
    [
      5,
      "Hif",
      "Hypha",
      "Şapkalı mantar",
      "İpliksi uzantıların uçlarından büyüme gerçekleşebilir.",
      "Dalları tek başına incele.",
    ],
    [
      6,
      "Spor kesesi",
      "Sporangium",
      "Küf",
      "Bazı küflerde sporların oluştuğu yapıdır.",
      "Hif ucundaki koyu renkli keseye yaklaş.",
    ],
    [
      7,
      "Spor",
      "Üreme birimi",
      "Küf",
      "Uygun koşullarda yeni bir hif oluşturabilir.",
      "Keseden ayrılan küçük taneleri izle.",
    ],
    [
      8,
      "Taşıyıcı hif",
      "Sporanjiyofor",
      "Küf",
      "Spor kesesini yukarıda tutar.",
      "Zemine yayılan hiflerden ayırt et.",
    ],
    [
      9,
      "Ana hücre",
      "Tek hücreli mantar",
      "Maya",
      "Maya hücresinde çekirdek ve zarlı organeller bulunur.",
      "Bitki hücresinden farklı olarak kloroplast içermez.",
    ],
    [
      10,
      "Tomurcuk",
      "Eşeysiz üreme",
      "Maya",
      "Ana hücre yüzeyinden gelişen yavru hücredir.",
      "Zaman ilerledikçe büyüklüğünün değişimini izle.",
    ],
    [
      11,
      "Çekirdek",
      "Nükleus",
      "Maya",
      "Tomurcuklanma sırasında çekirdek mitozla bölünür.",
      "Çekirdeklerden biri tomurcuğa geçer.",
    ],
  ],
  views: [
    {
      name: "Şapkalı mantar",
      hash: "sapka",
      labels: [1, 2, 3, 4, 5],
      hint: "Şapkanın altındaki lamellerden toprağa yayılan miselyuma in.",
      eye: [0.21, -0.28, 1],
      draw: cap,
    },
    {
      name: "Küf",
      hash: "kuf",
      labels: [4, 5, 6, 7, 8],
      hint: "Spor keselerini taşıyan hifleri ve çevreye dağılan sporları izle.",
      motion: "Sporların yayılması",
      samples: [0.5, 1],
      draw: mold,
    },
    {
      name: "Maya",
      hash: "maya",
      labels: [9, 10, 11],
      hint: "Tomurcuğun gelişimini izle. Çekirdek bölünmesinin ara evreleri sadeleştirildi.",
      motion: "Tomurcuklanma",
      samples: [0.5, 1],
      draw: yeast,
    },
  ],
}
