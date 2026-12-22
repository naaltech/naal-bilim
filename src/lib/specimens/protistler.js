import { line, loop, tau, sin, cos, PI, sheet } from "./biyoloji/forms.js"
import {
  jade,
  lime,
  gold,
  rust,
  pink,
  blue,
  aqua,
  plum,
  iris,
  cream,
  place,
  cup,
  chloroplast,
  frill,
} from "./biyoloji/atlas.js"

function nucleus(c, id = 2, inner = true) {
  c.ball(id, [-5, 1, 3], [10, 8, 5], iris)
  if (inner) c.ball(id, [-7, 2, 7], 3, plum)
}
function vacuole(c, x, y, phase = 0) {
  loop(9, (t) =>
    c.tube(
      3,
      [
        [x, y, 3],
        [x + 10 * cos(t * tau), y + 10 * sin(t * tau), 2],
      ],
      [1.6, 0.3],
      blue,
    ),
  )
  const sac = c.ball(3, [x, y, 5], 5, aqua)
  c.animate((t) => sac.scale.setScalar(1 + 5 * sin(PI * (t + phase)) ** 2))
}
function interior(c, x, y) {
  nucleus(c)
  vacuole(c, x, y)
}
function euglena(c) {
  cup(c, 1, 48, 20, 15, 1.2, jade)
  c.ball(1, [0, 0, -5], [47, 20, 6], lime)
  interior(c, 25, 1)
  for (const s of [-1, 1])
    for (let j = 0; j < 4; j++)
      chloroplast(c, 6, [j * 16 - 30, s * (10 + 3 * sin(j)), 2], 0.62, s * (1.5 - j) * 0.24)
  c.ball(5, [37, 6, 2], 3.5, rust)
  const g = place(c, [43, 0, 1])
  frill(c, 4, [0, 0, 0], 42, jade, g)
  c.animate((t) => (g.rotation.x = 2 * tau * t))
}
function paramecium(c) {
  cup(c, 1, 44, 23, 19, 1.1, blue)
  c.ball(1, [0, 0, -5], [44, 23, 6], 0xc7e5e6)
  // Tatlı su paramesyumunda iki uçta sırayla çalışan iki kontraktil koful bulunur.
  nucleus(c, 13, false)
  vacuole(c, -27, -7)
  vacuole(c, 25, 6, 0.5)
  c.ball(12, [4, 7, 4], 3, plum)
  c.tube(
    8,
    [
      [29, -17, 1],
      [25, -10, 2],
      [18, -6, 2],
      [12, 0, 1],
    ],
    [6, 5, 3, 1],
    pink,
  )
  // Besin kofulu hücre ağzında (oluğun ucunda) küçük oluşur, sonra sitoplazmada dolaşır.
  for (const [p, r] of [
    [[-12, -14, 3], 4],
    [[0, -15, 3], 4],
    [[8.5, -4.5, 3], 3],
  ])
    c.ball(9, p, r, gold)
  // Etiket çizgileri kofulların ışınsal kanallarını ve ağız oluğunun çizgisini kesmesin.
  c.pin(9, [-12, -17.6, 3])
  c.pin(7, [44 * cos(-0.35), 23 * sin(-0.35), 0])
  loop(100, (t) => {
    const a = t * tau
    const g = place(c, [44 * cos(a), 23 * sin(a), 0], 1, a)
    c.tube(
      7,
      [
        [0, 0, 0],
        [4, -1, 0],
        [7, -3, 0],
      ],
      [0.55, 0.42, 0.13],
      jade,
      g,
    )
    c.animate((u) => (g.rotation.z = a + 0.5 * sin((u * 2 + t * 6) * tau)))
  })
}
function amoeba(c) {
  const outline = (t, z) => {
    const a = t * tau,
      r = 32 + 7 * cos(5 * a) + 4 * cos(7 * a + 0.6)
    return [1.2 * r * cos(a), r * sin(a), z]
  }
  c.mesh(
    1,
    sheet(128, 24, (u, v) => {
      const [x, y] = outline(u)
      return [x * sin(PI * v), y * sin(PI * v), 12 * cos(PI * v) - 11]
    }),
    aqua,
  )
  c.tube(
    10,
    line(128, (t) => outline(t, 0)),
    1.6,
    jade,
  )
  interior(c, -17, 6)
  for (const [x, y] of [
    [10, -14],
    [17, 8],
    [-14, -13],
  ]) {
    c.ball(9, [x, y, 2], 5, cream)
    c.ball(11, [x, y, 6], 2, rust)
  }
  c.ball(11, [37, 17, 1], 4, rust)
  // Yalancı ayak işareti sol alttaki çıkıntının ucunda.
  c.pin(10, [-41.4, -19.9, 0])
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 7", "Biyotik 2026 · 10. sınıf · BİKAF 3"],
  parts: [
    [
      1,
      "Hücre yüzeyi",
      "Dış sınır",
      "Tek hücreli ökaryotlar",
      "Hücre zarı sitoplazmayı çevreden ayırır.",
      "Öglena ve paramesyumda yüzey özel bir örtüyle desteklenir.",
    ],
    [
      2,
      "Çekirdek",
      "Nükleus",
      "Tek hücreli ökaryotlar",
      "Zarla çevrili kalıtsal materyali içerir.",
      "Bakterinin nükleoit bölgesiyle karşılaştır.",
    ],
    [
      3,
      "Kontraktil koful",
      "Vurgan koful",
      "Tek hücreli ökaryotlar",
      "Tatlı suda hücreye giren fazla suyun atılmasına yardım eder.",
      "Yıldız biçimli kanalların ortasındaki keseyi izle.",
    ],
    [
      4,
      "Kamçı",
      "Flagellum",
      "Öglena",
      "Dalga hareketiyle hücrenin yer değiştirmesine yardım eder.",
      "Uzun uzantının gövdeden çıktığı yeri bul.",
    ],
    [
      5,
      "Göz lekesi",
      "Stigma",
      "Öglena",
      "Işığın yönünün algılanmasına yardımcı olan pigmentli bölgedir.",
      "Kamçı dibindeki kırmızı noktaya yaklaş.",
    ],
    [
      6,
      "Kloroplast",
      "Plastit",
      "Öglena",
      "Işıkta organik besin üretimine olanak tanır.",
      "Öglenanın yeşil renginin kaynağıdır.",
    ],
    [
      7,
      "Siller",
      "Cilia",
      "Paramesyum",
      "Yüzeydeki kısa uzantılar birlikte hareket eder.",
      "Öglenanın tek uzun kamçısıyla karşılaştır.",
    ],
    [
      8,
      "Ağız oluğu",
      "Oral oluk",
      "Paramesyum",
      "Besinlerin hücre ağzına yönelmesine yardım eder.",
      "Sillerle kaplı yüzeydeki çöküntüyü izle.",
    ],
    [
      9,
      "Besin kofulu",
      "Sindirim",
      "Paramesyum",
      "Hücre içine alınan besinin parçalandığı kesedir.",
      "Amipte de aynı işlevi görür.",
    ],
    [
      10,
      "Yalancı ayak",
      "Psödopod",
      "Amip",
      "Sitoplazmanın geçici uzantısı harekete ve besin alımına katılır.",
      "Düzensiz dış hattaki uzantıları bul.",
    ],
    [
      11,
      "Besin taneciği",
      "Fagositoz",
      "Amip",
      "Katı besin yalancı ayaklar yardımıyla sarılabilir.",
      "Zar modelinde kesecik oluşumunu izle.",
    ],
    [
      12,
      "Küçük çekirdek",
      "Mikronükleus",
      "Paramesyum",
      "Konjugasyon sırasında kalıtsal çeşitliliğin artmasında görev alır.",
      "Büyük çekirdeğin yanındaki küçük mor küreyi bul.",
    ],
    [
      13,
      "Büyük çekirdek",
      "Makronükleus",
      "Paramesyum",
      "Hücrenin yaşamsal faaliyetlerini ve eşeysiz üremesini yönetir.",
      "Paramesyumda biri büyük, biri küçük iki çekirdek bulunur.",
    ],
  ],
  views: [
    {
      name: "Öglena",
      hash: "oglena",
      labels: [1, 4, 2, 3, 5, 6],
      hint: "Kamçı dibindeki göz lekesini ve hücreye dağılmış kloroplastları bul.",
      motion: "Kamçı ve koful",
      eye: [0.16, 0.28, 1],
      samples: [0.5, 1],
      draw: euglena,
    },
    {
      name: "Paramesyum",
      hash: "paramesyum",
      labels: [7, 8, 9, 3, 13, 12],
      hint: "Sillerin dalga hareketini izle. Hücrenin iki ucundaki kontraktil kofullar sırayla dolup boşalır.",
      motion: "Siller ve koful",
      samples: [0.5, 1],
      draw: paramecium,
    },
    {
      name: "Amip",
      hash: "amip",
      labels: [10, 2, 11, 9, 3],
      hint: "Yalancı ayakların arasındaki besinle koful içindeki besinleri karşılaştır.",
      motion: "Kofulun çalışması",
      samples: [0.5, 1],
      draw: amoeba,
    },
  ],
}
