import { line, loop, stream, sin, PI, sqrt } from "./biyoloji/forms.js"
import { jade, gold, rust, pink, blue, aqua, plum, iris, cream, ink, petal } from "./biyoloji/atlas.js"

function fish(c) {
  c.ball(0, [0, 0, -7], [44, 21, 9], aqua)
  c.ball(0, [-25, 7, 1], 4, ink)
  c.ball(0, [-26, 8, 4], 1, cream)
  for (const s of [-1, 1]) petal(c, 4, [35, 0, -7], -1.57 + s * 0.5, 30, 10, blue)
  petal(c, 4, [7, 13, -7], -0.85, 21, 9, jade)
  for (let j = 0; j < 3; j++) {
    const p = (t) => [-20 + 4 * j + 7 * sin(t * PI), 15 - 30 * t, 4 + j]
    c.tube(1, line(24, p), 1.25, cream)
    loop(20, (t) => {
      const [x, y, z] = p(t)
      c.tube(
        2,
        [
          [x, y, z],
          [x + 11, y * 1.16, z],
        ],
        [0.85, 0.25],
        j % 2 ? rust : pink,
      )
    })
  }
  for (let j = -1; j <= 1; j++)
    stream(
      c,
      3,
      [
        [-48, 0, 2],
        [-26, 9 * j, 6],
        [-5, 11 * j, 10],
        [17, 11 * j, 15],
      ],
      blue,
      1.3,
      5,
    )
}
function lungs(c) {
  for (const s of [-1, 1]) {
    c.tube(
      7,
      [
        [s * 30, 31, 0],
        [s * 30, 8, 0],
      ],
      3,
      cream,
    )
    for (const k of [-1, 1]) {
      const x = s * 30 + k * 12,
        id = s < 0 ? 5 : 6
      c.tube(
        7,
        [
          [s * 30, 9, 0],
          [x, 0, 0],
        ],
        2.3,
        cream,
      )
      c.ball(id, [x, -12, 0], [11, 20, 9], pink)
      const n = s < 0 ? 4 : 11
      loop(n, (t) => {
        const y = -27 + 30 * t,
          r = 9 * sqrt(1 - ((y + 12) / 20) ** 2)
        c.tube(
          id,
          [
            [x - r, y, 4],
            [x, y + 2, r],
            [x + r, y, 4],
          ],
          0.86,
          rust,
        )
      })
    }
  }
}
function bird(c) {
  const p = [
    [-23, 40, 0],
    [-20, 12, 0],
    [-6, 3, 0],
    [12, -4, 1],
    [22, -21, 1],
    [2, -24, 2],
    [-17, -16, 2],
    [-27, -25, 2],
    [-13, -31, 3],
    [21, -35, 0],
  ]
  c.tube(8, p.slice(0, 3), 3, cream)
  c.ball(8, [-23, 18, 0], [13, 11, 8], gold)
  c.tube(9, p.slice(2, 4), [6, 8], rust)
  c.ball(10, [17, -9, 0], [16, 14, 9], pink)
  c.tube(11, p.slice(4), 3.8, iris)
  stream(
    c,
    0,
    p.map(([x, y]) => [x, y, 10]),
    jade,
    2,
    6,
  )
}
function cow(c) {
  // Yemek borusu yalnız yön gösterir; börkenek sayılmasın.
  c.tube(
    0,
    [
      [-32, 36, 0],
      [-22, 20, 0],
      [5, 9, 0],
    ],
    3,
    cream,
  )
  c.ball(12, [-17, -1, -4], [28, 25, 17], gold)
  c.ball(13, [5, 11, 7], [12, 12, 10], rust)
  c.pin(13, [8, 15, 15.5])
  c.ball(14, [24, 3, 2], [14, 16, 14], iris)
  loop(10, (t) => {
    const x = 21 * t - 10
    c.tube(
      14,
      line(15, (u) => [24 + x, 3 + 12 * sin(PI * (u - 0.5)), 3 + sqrt(196 - x * x) * sin(u * PI)]),
      0.63,
      plum,
    )
  })
  c.tube(
    15,
    [
      [5, -11, 0],
      [16, -21, 0],
      [40, -19, 0],
      [46, -7, 0],
    ],
    [7, 10, 6, 2.5],
    pink,
  )
}
function teeth(c) {
  for (const s of [-1, 1]) {
    c.box(0, [s * 29, -9, 0], [48, 15, 19], pink)
    for (let j = -1; j <= 1; j++) {
      const x = 29 * s + j * 14
      for (const k of [-1, 1])
        c.tube(
          s < 0 ? 16 : 17,
          [
            [x + k * 3, -13, 0],
            [x, 0, 0],
          ],
          [1, 4],
          cream,
        )
      if (s < 0) {
        c.box(16, [x, 3, 0], [13, 11, 14], cream)
        for (const k of [-1, 1]) c.ball(16, [x + k * 3, 8, 0], [3.5, 2, 6], cream)
      } else
        c.tube(
          17,
          [
            [x, 0, 0],
            [x, 8, 0],
            [x - 3, j === 0 ? 25 : 15, 0],
          ],
          [6, 5, 0.3],
          cream,
        )
    }
  }
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 8", "Biyotik 2026 · 10. sınıf · BİKAF 3"],
  parts: [
    [
      1,
      "Solungaç yayı",
      "Destek",
      "Balık",
      "Solungaç ipliklerini taşır.",
      "Kırmızı ipliklerin tabanına bak.",
    ],
    [
      2,
      "Solungaç ipliği",
      "Filament",
      "Balık",
      "İnce lameller gaz alışveriş alanını genişletir.",
      "Yayın dış kenarındaki sıraları izle.",
    ],
    [
      3,
      "Su akışı",
      "Çözünmüş oksijen",
      "Balık",
      "Solungaçların üzerinden geçen su oksijen taşır.",
      "Mavi taneciklerin yönünü takip et.",
    ],
    [
      4,
      "Yüzgeç",
      "Hareket",
      "Balık",
      "Yüzgeçler suda ilerlemeye ve dengeye yardım eder.",
      "Kuyruk yüzgecini bul.",
    ],
    [
      5,
      "Kurbağa akciğeri",
      "Amfibi",
      "İki yaşamlı ve sürüngen",
      "Ergin kurbağa akciğerine ek olarak nemli derisiyle gaz alışverişi yapabilir.",
      "Larvalarda genellikle solungaç bulunur.",
    ],
    [
      6,
      "Sürüngen akciğeri",
      "Reptilia",
      "İki yaşamlı ve sürüngen",
      "İç bölmeler gaz alışveriş yüzeyini genişletir.",
      "Sağdaki kesitte iç bölmeleri incele.",
    ],
    [
      7,
      "Soluk borusu",
      "Trake",
      "İki yaşamlı ve sürüngen",
      "Havayı akciğerlere iletir.",
      "Hava yollarının dallanmasını izle.",
    ],
    [
      8,
      "Kursak",
      "Geçici depo",
      "Kuş",
      "Bazı kuşlarda yemek borusunun genişlemiş kısmıdır.",
      "Besinin mideye ulaşmadan önceki yolunu izle.",
    ],
    [
      9,
      "Bezli mide",
      "Proventrikulus",
      "Kuş",
      "Kimyasal sindirime katkıda bulunan salgıları üretir.",
      "Kaslı mideden önce gelir.",
    ],
    [
      10,
      "Taşlık",
      "Kaslı mide",
      "Kuş",
      "Kasılıp gevşeyerek besinlerin öğütülmesini sağlar.",
      "Dişlerin görevini nasıl desteklediğini düşün.",
    ],
    [
      11,
      "Bağırsak",
      "Sindirim ve emilim",
      "Kuş",
      "Sindirim ürünleri burada emilebilir.",
      "Kıvrımlar kanalın uzunluğunu artırır.",
    ],
    [
      12,
      "İşkembe",
      "Rumen",
      "Memeli",
      "Mikroorganizmalar selülozun parçalanmasına yardım eder.",
      "İneğin midesindeki en geniş bölmeyi bul.",
    ],
    [
      13,
      "Börkenek",
      "Retikulum",
      "Memeli",
      "Geviş getirme sırasında işkembeyle birlikte çalışır.",
      "Yemek borusunun girişine yakın konumunu incele.",
    ],
    [
      14,
      "Kırkbayır",
      "Omasum",
      "Memeli",
      "Çok sayıda yapraksı kıvrım içerir ve su emilimine katılır.",
      "Dıştan görülen çizgiler iç kıvrımları temsil eder.",
    ],
    [
      15,
      "Şirden",
      "Abomasum",
      "Memeli",
      "Asit ve enzim salgılayan mide bölümüdür.",
      "İnsan midesiyle karşılaştır.",
    ],
    [
      16,
      "Öğütücü diş",
      "Azı dişi",
      "Memeli",
      "Geniş çiğneme yüzeyi bitkisel besinleri öğütmeye yardım eder.",
      "Otçulun soldaki yassı dişlerini incele.",
    ],
    [
      17,
      "Köpek dişi",
      "Kanin",
      "Memeli",
      "Sivri taç eti kavramaya ve parçalamaya yardım eder.",
      "Etçilin sağdaki uzun dişine yaklaş.",
    ],
  ],
  views: [
    {
      name: "Balık",
      hash: "balik",
      labels: [1, 2, 3, 4],
      hint: "Solungaç kapağı kaldırılmış balıkta suyun ağızdan solungaçlara doğru hareketini izle.",
      motion: "Su akışı",
      samples: [0.5, 1],
      draw: fish,
    },
    {
      name: "Akciğer",
      hash: "akciger",
      labels: [5, 6, 7],
      hint: "Solda ergin kurbağanın, sağda bir sürüngenin şematik akciğerlerini karşılaştır.",
      draw: lungs,
    },
    {
      name: "Kuş",
      hash: "kus",
      labels: [8, 9, 10, 11],
      hint: "Bir kuşta besinin kursaktan bezli mideye ve taşlığa ilerleyişini izle.",
      motion: "Besin geçişi",
      samples: [0.5, 1],
      draw: bird,
    },
    {
      name: "Geviş getirenler",
      hash: "mide",
      labels: [12, 13, 14, 15],
      hint: "İneğin dört bölmeli midesinde mikrobiyal sindirimle kimyasal sindirimin yoğunlaştığı yerleri bul.",
      eye: [0.2, 0.22, 1],
      draw: cow,
    },
    {
      name: "Dişler",
      hash: "dis",
      labels: [16, 17],
      hint: "Bir otçulun öğütücü azı dişleriyle bir etçilin sivri köpek dişini karşılaştır.",
      eye: [0.24, 0.3, 1],
      draw: teeth,
    },
  ],
}
