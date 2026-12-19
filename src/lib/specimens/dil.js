import {
  cells,
  cerebrum,
  grid,
  path,
  pulse,
  relief,
  sides,
  tau,
  wave,
} from "./duyu/form.js"

const surface = "Dil yüzeyi",
  bud = "Tat tomurcuğu",
  taste = "Tat yolu"
const flesh = 0xd96e6f,
  petal = 0xf39b81,
  nerve = 0xc08828
function tongue({ mesh, tube, ball, ring, pin }) {
  function form(u, a) {
    const y = -53 + 98 * u,
      m = Math.pow(Math.max(0, Math.sin(u * Math.PI)), 0.36)
    const x = 31 * (1 + 0.15 * u) * m * Math.cos(a)
    const z = m * (16 * Math.sin(a) + 4 * u) - Math.exp((-x * x) / 4) * 2 * m
    return [x, y, z]
  }
  mesh(
    1,
    grid(120, 100, (u, v) => form(u, tau * v)),
    flesh,
  )
  tube(
    2,
    path(32, (t) => form(0.045 + 0.66 * t, Math.PI / 2)),
    0.45,
    0xb54a53,
  )
  const bumps = [],
    tiny = [],
    rear = []
  for (let i = 0; i < 35; i++) {
    const u = 0.02 + (0.96 * i) / 35
    for (let j = 0; j < 30; j++) {
      const [x, y, z] = form(u, Math.acos((j + 0.5) / 15 - 1 + 0.026 * wave(i * 0.34 + j * 0.11)))
      if (y > 15 - 0.48 * Math.abs(x)) {
        if (i % 2 === 0 && j % 2 === 0) rear.push([x, y, z, 2.6, 2.8, 2.1])
      } else if (y < 7 - 0.48 * Math.abs(x)) {
        if ((i + 7 * j) % 13 === 0 || (i < 7 && (i + j) % 5 === 0))
          bumps.push([x, y, z, 1.4, 1.5, 1.35])
        else tiny.push([x, y, z, 0.74, 1.15, 0.97])
      }
    }
  }
  mesh(3, cells(tiny, 10), 0xee9488)
  mesh(4, cells(bumps, 16), 0xbc3847)
  mesh(7, cells(rear, 16), 0xc95f63)
  for (let i = -4; i <= 4; i++) {
    const x = i * 5.9,
      y = 11 - 2.72 * Math.abs(i)
    const u = (53 + y) / 98
    const z = form(u, Math.acos(x / form(u, 0)[0]))[2]
    ring(5, [x, y, z + 0.9], 2.85, 0.68, 0xfaab8a, [0, x * 0.023, 0])
    ball(5, [x, y, z + 1], [2.2, 2.2, 1.8], 0xbf4851)
  }
  for (const s of sides)
    for (let j = 0; j < 6; j++) {
      const u = 0.52 + j * 0.027
      const line = path(8, (t) =>
        form(u - 0.035 * t, (s === 1 ? 0 : Math.PI) + s * (0.08 + t * 0.52)),
      )
      tube(6, line, [0.5, 1.4, 0.38], petal)
    }
  pin(4, [7, -44, 9])
  pin(3, [-17, -23, 13])
  pin(5, [12, 6, 17])
  pin(6, [-31, 8, 7])
  pin(7, [6, 25, 14])
}
function papilla({ mesh, ball, tube }) {
  mesh(
    5,
    relief(
      [
        [-51, -33],
        [-51, 14],
        [-39, 18],
        [-33, 13],
        [-30, -14],
        [-26, -16],
        [-23, 4],
        [-28, 22],
        [-20, 28],
        [0, 31],
        [20, 28],
        [28, 22],
        [23, 4],
        [26, -16],
        [30, -14],
        [33, 13],
        [39, 18],
        [51, 14],
        [51, -33],
      ],
      22,
      0,
    ),
    petal,
  )
  mesh(
    1,
    relief(
      [
        [-50, -34],
        [-50, 9],
        [-40, 8],
        [-35, -17],
        [-24, -22],
        [-15, -14],
        [-15, 11],
        [-17, 19],
        [0, 24],
        [17, 19],
        [15, 11],
        [15, -14],
        [24, -22],
        [35, -17],
        [40, 8],
        [50, 9],
        [50, -34],
      ],
      1,
      1,
    ),
    flesh,
  )
  for (const s of sides) {
    tube(
      8,
      [
        [s * 31, 23, 2],
        [s * 29, 7, 2],
        [s * 28, -12, 2],
      ],
      1.53,
      0x69bbb8,
    )
    for (let i = 0; i < 6; i++) {
      const y = 14 - 5.2 * i,
        x = (20 + (i === 0 ? 1.6 : 0)) * s
      ball(9, [x, y, 2], [4.2, 2.35, 2.2], 0xffcf7b)
      for (const k of [-1, 0, 1])
        tube(
          9,
          [
            [x - s * 3.8, y, 3],
            [x, y + 1.5 * k, 4],
            [x + s * 4, y, 3],
          ],
          [0.21, 0.4, 0.22],
          k === 0 ? 0xd26a4a : 0xf69766,
        )
      tube(
        13,
        [
          [x - s * 3.3, y, 3],
          [s * (12 - i), y - 4, 3],
          [s * (10 - i), -19, 3],
          [6 * s, -34, 2],
        ],
        [0.38, 0.6, 0.77, 0.72],
        nerve,
      )
    }
  }
}
function tasteBud(c) {
  const { mesh, tube, ball } = c
  for (const s of sides) {
    mesh(
      1,
      relief(
        [
          [s * 46, -25],
          [s * 46, 29],
          [s * 8, 29],
          [s * 9, 21],
          [s * 23, 4],
          [s * 21, -13],
          [s * 9, -25],
        ],
        14,
        -1,
      ),
      0xf2a08c,
    )
    for (let i = 0; i < 8; i++)
      ball(1, [s * (33 + 6 * wave(i * 0.23)), -19 + 6.25 * i, 0], [5.8, 2.2, 1.28], 0xcc6b65)
    tube(
      10,
      [
        [s * 7, 29, 1],
        [s * 8, 24, 1],
        [s * 10, 21, 1],
      ],
      1.25,
      0xba5863,
    )
  }
  c.box(8, [0, 33, -2], [92, 8, 5], 0xaddbd6)
  for (let i = 0; i < 15; i++) {
    const a = (i * tau) / 15,
      dx = Math.cos(a),
      dz = Math.sin(a)
    const line = path(24, (t) => [
      (4 + 17 * Math.sin(t * Math.PI) ** 0.84) * dx,
      25 - 51 * t,
      (4 + 13 * Math.sin(t * Math.PI)) * dz,
    ])
    tube(
      i % 3 === 0 ? 9 : 11,
      line,
      [1.25, 3.45, 4.25, 3.6, 1.2],
      i % 3 === 0 ? 0xf9c054 : i % 2 ? 0xeb8565 : 0xdd5f54,
    )
    const [x, y, z] = line[10 + (i % 6)]
    ball(
      i % 3 === 0 ? 9 : 11,
      [x + dx * 2, y, z + dz * 2],
      [2.15, 4.6, 2.15],
      i % 3 === 0 ? 0xc68541 : 0xa13f4f,
    )
    tube(
      12,
      [
        [4 * dx, 25, 4 * dz],
        [4.4 * dx, 30, 5 * dz],
        [6 * dx, 34, 5 * dz],
      ],
      [0.56, 0.45, 0.21],
      0x724466,
    )
    if (i % 2 === 1)
      tube(
        13,
        [
          [9 * dx, -22, 8 * dz],
          [6 * dx, -31, 9 * dz],
          [2 * dx, -42, 2 * dz],
        ],
        [0.62, 0.95, 1.12],
        nerve,
      )
  }
  for (let i = 0; i < 16; i++) ball(14, [-28 + i * 3.7, 36 + 3 * wave(i * 0.22), 4], 1.34, 0x1b9a92)
  pulse(
    c,
    [
      [-15, 43, 7],
      [-3, 38, 6],
      [2, 32, 6],
    ],
    0x16857c,
    1.6,
    3,
  )
  pulse(
    c,
    [
      [4, 28, 6],
      [6, 15, 17],
      [6, 1, 20],
      [6, -19, 15],
      [5, -29, 9],
      [1, -42, 3],
    ],
    0xa52943,
    1.65,
  )
}
function pathway(c) {
  const { ball, tube } = c
  cerebrum(c, 0, 9, 20, -5, 45, 29, 20)
  tube(
    15,
    [
      [12, -39, 0],
      [10, -17, 0],
      [17, -2, 0],
      [9, 16, 0],
    ],
    [4, 6, 9, 8],
    0xd6a573,
  )
  ball(16, [7, 17, 15], [9, 6, 4], 0xc6913f)
  ball(17, [-19, 14, 12], [9, 5, 3], 0x9d5b94, [0, 0, 0.45])
  ball(1, [-34, -33, 1], [25, 10, 9], flesh, [0, 0, 0.23])
  for (let i = 0; i < 7; i++)
    ball(9, [-51 + i * 5, -30 + i * 0.92 + 2 * wave(i / 14), 7], 1.8, petal)
  const road = [
    [-50, -30, 9],
    [-34, -34, 9],
    [-13, -30, 6],
    [10, -16, 7],
    [13, 2, 13],
    [7, 17, 20],
    [-5, 18, 17],
    [-19, 14, 16],
  ]
  tube(13, road.slice(0, 4), 1.5, nerve)
  tube(15, road.slice(3, 6), 1.4, 0x317f96)
  tube(16, road.slice(5), 1.42, 0x926396)
  pulse(c, road, 0x8f1540, 2.35)
}
export default {
  parts: [
    [
      1,
      "Dil",
      "Lingua",
      surface,
      "Çizgili kaslardan oluşan hareketli bir organdır. Lokmayı biçimlendirir, konuşmaya ve tat almaya katkıda bulunur.",
      "Dilin önündeki serbest ucu ve arkadaki geniş kökü karşılaştır.",
    ],
    [
      2,
      "Orta oluk",
      "Sulcus medianus linguae",
      surface,
      "Dil sırtının ortasındaki sığ çukurluktur.",
      "Oluğu uçtan arkadaki büyük papillalara doğru izle.",
    ],
    [
      3,
      "İpliksi papilla",
      "Papilla filiformis",
      surface,
      "Dilin pürüzlü dokusuna katkı sağlar. Tat tomurcuğu içermez.",
      "Küçük çıkıntılar besinin dil üzerinde tutulmasını kolaylaştırır.",
    ],
    [
      4,
      "Mantarsı papilla",
      "Papilla fungiformis",
      surface,
      "Özellikle dil ucunda ve kenarlarında görülen, tat tomurcukları taşıyan çıkıntıdır.",
      "Küçük kırmızı noktaları ipliksi papillalardan ayır.",
    ],
    [
      5,
      "Çanak papilla",
      "Papilla vallata",
      surface,
      "Dilin arkasına yakın V biçiminde sıralanan büyük papillalardandır. Yan duvarlarında tat tomurcukları bulunur.",
      "Papilla kesitinde çevresindeki hendeğe açılan tomurcukları gör.",
    ],
    [
      6,
      "Yapraksı papilla",
      "Papilla foliata",
      surface,
      "Dilin arka yan kenarlarında birbirine paralel kıvrımlar oluşturur.",
      "Dili yandan çevirerek bu kısa kıvrımlara bak.",
    ],
    [
      7,
      "Dil bademciği",
      "Tonsilla lingualis",
      surface,
      "Dilin kök kısmındaki lenf dokusudur. Bağışıklık savunmasına katılır.",
      "Büyük papillaların arkasındaki kabartıları bul.",
    ],
    [
      8,
      "Tükürük",
      "Saliva",
      bud,
      "Tat veren maddeleri çözer ve tat gözeneklerine taşır.",
      "Kuru bir lokmanın ağızda ıslandıkça tadının belirginleşmesini düşün.",
    ],
    [
      9,
      "Tat tomurcuğu",
      "Caliculus gustatorius",
      bud,
      "Duyu ve destek hücrelerini bir arada tutan soğan biçimli yapıdır.",
      "Bir papilla üzerinde birden fazla tat tomurcuğu bulunabilir.",
    ],
    [
      10,
      "Tat gözeneği",
      "Porus gustatorius",
      bud,
      "Tomurcuğun ağız ortamına açıldığı küçük açıklıktır.",
      "Mikrovillusların aralıktan dışarı uzanışını incele.",
    ],
    [
      11,
      "Tat reseptörü",
      "Cellula gustatoria",
      bud,
      "Özelleşmiş epitel hücresidir. Uyarılınca duyu siniri lifine haberci madde aracılığıyla bilgi iletir.",
      "Tatlı, tuzlu, ekşi, acı ve umami tatları dilde tek tek bölgelere ayrılmaz.",
    ],
    [
      12,
      "Mikrovillus",
      "Microvillus",
      bud,
      "Tat hücresinin tepesindeki küçük uzantıdır. Çözünmüş maddeler burada algılanır.",
      "İnce uzantıların tükürükle temasına bak.",
    ],
    [
      13,
      "Tat sinirleri",
      "Fibrae gustatoriae",
      taste,
      "Tat bilgisini beyin sapına ileten duyu lifleri farklı kafa sinirlerine katılır.",
      "Tomurcuğun altındaki dalların birleşmesini izle.",
    ],
    [
      14,
      "Tat molekülleri",
      "Substantiae sapidae",
      bud,
      "Besinden tükürüğe geçen çözünmüş maddeler tat hücrelerini uyarır.",
      "Örneğin glutamat umami tadını uyandırır.",
    ],
    [
      15,
      "Beyin sapı",
      "Truncus encephali",
      taste,
      "Tat bilgisinin merkezî sinir sistemindeki ilk aktarım noktası buradadır.",
      "Dilden gelen sarı yolu mavi yolun başlangıcına kadar izle.",
    ],
    [
      16,
      "Talamus",
      "Thalamus",
      taste,
      "Beyin sapından aldığı tat bilgisini uç beyindeki ilgili alanlara aktarır.",
      "Kokunun ilk kortikal iletimiyle tat yolunu karşılaştır.",
    ],
    [
      17,
      "Tat alma merkezi",
      "Cortex gustatorius",
      taste,
      "Uç beyinde tat bilgisinin işlendiği korteks alanıdır. Koku ve doku da lezzet algısına katılır.",
      "Burun tıkalıyken bile bir içeceğin tatlı olduğunu ayırt edebilirsin.",
    ],
  ],
  sources: [
    "Biyotik 2026 · Föy 3, s. 18",
    [
      "Papilla türleri ve sinirler · PubMed Central",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC5033705/",
    ],
    ["Tat yolu · Basic Neurochemistry", "https://www.ncbi.nlm.nih.gov/books/NBK27946/"],
  ],
  views: [
    {
      name: "Dil sırtı",
      hash: "dil",
      hint: "Dil sırtındaki dört papilla biçimini bul. Renkler yapı farklarını gösterir. Beş temel tat dilin birçok bölgesinde algılanabilir.",
      eye: [0.25, -0.32, 1],
      labels: [1, 2, 3, 4, 5, 6, 7],
      draw: tongue,
    },
    {
      name: "Papilla",
      hash: "papilla",
      hint: "Çanak papillanın iki yanındaki hendek, tükürüğün tat tomurcuklarına ulaşmasını sağlar.",
      eye: [-0.2, 0.21, 1],
      labels: [1, 5, 8, 9, 13],
      draw: papilla,
    },
    {
      name: "Tat tomurcuğu",
      hash: "tomurcuk",
      hint: "Yeşil işaretler çözünmüş maddeleri gösterir. Kırmızı işaret tat hücresinden sinir lifine bilgi aktarımını temsil eder.",
      labels: [8, 9, 10, 11, 12, 13, 14],
      motion: "Tat algısı",
      seconds: 5,
      draw: tasteBud,
    },
    {
      name: "Tat yolu",
      hash: "iletim",
      hint: "İşaret dilden beyin sapına, talamusa ve uç beyindeki tat alma merkezine ilerler. Derindeki duraklar yüzeye yansıtılmıştır.",
      labels: [1, 9, 13, 15, 16, 17],
      motion: "İletim",
      seconds: 6,
      draw: pathway,
    },
  ],
}
