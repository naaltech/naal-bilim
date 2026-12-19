import { grid, path, pulse, sides, tau, wave, series, cells } from "./duyu/form.js"
import { brain, field, levels } from "./duyu/anatomi.js"
import { readAtlas, references } from "./hareket/atlas.js"

const viscera = await readAtlas(new URL("./duyu/otonom.bin", import.meta.url))
const central = "Merkezler ve sinir yolları",
  effect = "Hedef organlar",
  branch = "Organlara giden dallar"
const sympathetic = 0xba472b,
  parasympathetic = 0x087d7f,
  ganglion = 0xde983c

function mount(c, x, y, z, s, origin) {
  const group = c.group()
  group.position.set(x, y, z)
  return { g: group, a: field(c, s, origin, group) }
}
function heart(a) {
  for (const [key, id, color] of [
    [80, 9, 0xcb6254],
    [81, 9, 0xd17b68],
    [82, 15, 0xab352e],
    [83, 9, 0x39799b],
    [84, 16, 0xc74339],
    [85, 9, 0x578ba4],
    [90, 9, 0x497f9a],
    [92, 16, 0xb9483d],
  ])
    a.part(id, viscera, key, color)
}
function lungs(a) {
  a.part(13, viscera, 86, 0xedb184)
  a.part(10, viscera, 87, 0xd78660)
  a.part(14, viscera, 88, 0xc56045)
}
function stomach(a) {
  a.part(11, viscera, 89, 0xe98f79)
  a.part(11, viscera, 95, 0xab3a36)
  a.part(11, viscera, 96, 0x3f7998)
}
function cord(c) {
  const { a, g } = mount(c, 0, 38, 0, 0.147, [0, 1466, 63])
  g.rotation.y = -0.67
  for (const [key, id, color] of [
    [1, 0, 0xe6917c],
    [2, 0, 0xd77655],
    [3, 1, 0xdaa362],
    [4, 0, 0xb8644a],
  ])
    a.part(id, brain, key, color)
  const pts = levels.map(([y, z]) => [0, 38 + (y - 1465) * 0.159, (z - 63) * 0.115])
  c.tube(2, pts, [1.65, 1.43, 1.41, 1.77, 1.34, 1.02, 0.23], 0xe4a94b)
  for (const s of sides) {
    pts.slice(1).forEach(([x, y, z]) => {
      for (const k of [-1, 1])
        c.tube(
          21,
          [
            [x + 0.65 * s, y + k * 0.5, z],
            [2 * s, y - 0.36, z],
            [3.55 * s, y - 0.96, z + 0.15],
            [4.75 * s, y - 1.45, z - 0.08],
          ],
          [0.29, 0.26, 0.31, 0.14],
          0xc88a4e,
        )
      c.ball(21, [2.89 * s, y - 0.71, z], [0.61, 0.47, 0.41], 0xe6aa51)
    })
    for (let j = 0; j < 6; j++)
      c.tube(
        21,
        [
          [s * 0.5, -28, -0.4],
          [s * (0.7 + j * 0.16), -34, 0],
          [s * (1.7 + j * 0.42), -42 + j * 0.3, 0],
          [s * (2.5 + j * 0.67), -50 + j * 1.8, 1],
        ],
        [0.19, 0.24, 0.21, 0.12],
        0xc88e4f,
      )
  }
}
function pupil(c, x, y, active = 0) {
  const g = c.group()
  g.position.set(x, y, 0)
  const ball = (id, pos, r, color) => c.ball(id, pos, r, color, null, g)
  const tube = (id, pts, r, color) => c.tube(id, pts, r, color, g)
  ball(0, [0, 0, 0], [10.2, 10, 10], 0xfff3d7)
  ball(7, [0, 0, 7.6], [6.89, 6.89, 2.94], 0x247379)
  for (let j = 0; j < 54; j++) {
    const a = (j * tau) / 54
    tube(
      7,
      path(8, (t) => {
        const r = 1.9 + 4.74 * t,
          b = a + 0.023 * wave(1.25 * t + 0.11 * j)
        return [r * Math.cos(b), r * Math.sin(b), 7.62 + 2.96 * Math.sqrt(1 - (r * r) / 47.5)]
      }),
      [0.066, 0.135, 0.072],
      [0x7abda1, 0x398b86, 0x1c605a][j % 3],
    )
  }
  c.ring(7, [0, 0, 8.4], 6.64, 0.33, 0x17495b, null, g)
  for (let j = 0; j < 13; j++) {
    const a = (tau * j) / 13
    const point = (d, t) => [
      10.05 * Math.cos(d) * Math.cos(t),
      9.95 * Math.sin(d) * Math.cos(t),
      10.06 * Math.sin(t),
    ]
    tube(
      0,
      path(7, (t) => point(a + 0.05 * wave(t + j), t * 0.62)),
      [0.16, 0.12, 0.04],
      0xd58470,
    )
    tube(
      0,
      path(4, (t) => point(a + 0.05 * wave(0.31 + j) - t * 0.13, 0.31 + 0.22 * t)),
      [0.09, 0.04],
      0xd58470,
    )
  }
  const opening = ball(8, [0, 0, 10.52], [3, 3, 0.55], 0x192b39)
  ball(7, [-1.5, 1.54, 11], [0.74, 0.74, 0.19], 0xfffcea)
  if (active)
    c.animate((t) => {
      const r = 3 + active * (1 + Math.cos(t * tau)) * 0.89
      opening.scale.set(r, r, 0.55)
    })
}
function diagram(c) {
  const { tube, ball, pin } = c
  cord(c)
  pupil(c, -40, 45)
  heart(mount(c, -40, 11, 0, 0.171, [19, 1238, 116]).a)
  stomach(mount(c, -42, -29, 0, 0.175, [32, 1096, 139]).a)
  lungs(mount(c, 43, 23, 0, 0.15, [0, 1250, 90]).a)
  const { a } = mount(c, 42, -29, 0, 0.28, [0, 808, 88])
  a.part(12, viscera, 93, 0xe49675)
  a.part(20, viscera, 91, 0xdfa56d)
  a.tube(
    12,
    [
      [0, 793, 114],
      [0, 784, 114],
      [0, 776, 114],
    ],
    [4, 3.4, 3],
    0xc0735d,
  )
  for (const s of sides) {
    const chain = path(23, (t) => [s * (9 + 3 * wave(t * 0.65)), 39 - 83 * t, 3 * wave(0.8 * t)])
    tube(3, chain, 0.57, sympathetic)
    chain.forEach((p, j) => {
      ball(4, p, [0.98, 1.48, 0.93], ganglion)
      if (j >= 5 && j <= 18)
        tube(
          3,
          [
            [s * 1.1, p[1] + 0.7, -6.6 * Math.sin(((p[1] + 32) / 70) * Math.PI)],
            [s * 5, p[1] - 0.74, p[2]],
            [s * 7, p[1] + 0.04, p[2]],
            p,
          ],
          0.36,
          sympathetic,
        )
    })
  }
  const vagus = [
    [-1, 42, 2],
    [-6, 38, 3],
    [-14, 34, 5],
    [-18, 25, 6],
    [-17, 14, 6],
    [-20, 1, 4],
    [-21, -19, 5],
    [-30, -25, 5],
    [-39, -27, 6],
  ]
  tube(6, vagus, [0.71, 0.83, 0.75, 0.52], parasympathetic)
  const branches = [
    [
      3,
      [
        [-9, 39, 0],
        [-18, 40, 1],
        [-26, 43, 3],
        [-34, 43, 4],
      ],
    ],
    [
      5,
      [
        [-1, 48, 4],
        [-14, 45, 3],
        [-24, 46, 2],
        [-33, 47, 4],
      ],
    ],
    [
      3,
      [
        [-11, 18, 3],
        [-22, 17, 4],
        [-29, 13, 4],
        [-35, 9, 7],
      ],
    ],
    [
      17,
      [
        [-18, 25, 6],
        [-23, 21, 6],
        [-30, 19, 4],
        [-37, 15, 5],
      ],
    ],
    [
      3,
      [
        [-11, -13, 0],
        [-20, -13, 2],
        [-24, -19, 3],
        [-35, -22, 5],
      ],
    ],
    [
      3,
      [
        [12, 13, 2],
        [20, 15, 3],
        [32, 21, 3],
        [43, 25, 3],
      ],
    ],
    [
      6,
      [
        [2, 42, 3],
        [8, 38, 4],
        [19, 35, 5],
        [24, 29, 5],
      ],
    ],
    [
      18,
      [
        [24, 29, 5],
        [32, 26, 4],
        [41, 26, 4],
        [52, 25, 2],
      ],
    ],
    [
      3,
      [
        [10, -20, -1],
        [23, -19, 2],
        [29, -25, 3],
        [37, -27, 4],
      ],
    ],
    [
      5,
      [
        [3, -43, 1],
        [16, -42, 2],
        [28, -36, 4],
        [37, -31, 5],
      ],
    ],
  ]
  for (const [id, pts] of branches) {
    const color = id === 3 ? sympathetic : parasympathetic
    tube(id, pts, 0.59, color)
    if (id !== 3) ball(4, pts[2], 1.12, ganglion)
    if (id !== 6) {
      const [x, y, z] = pts.at(-1)
      for (const k of [-1, 1])
        tube(
          id,
          [
            pts[2],
            [x - Math.sign(x) * 1.4, y + k, z + 0.7],
            [x + Math.sign(x) * 2, y + k * 2.5, z + 0.3],
          ],
          [0.32, 0.22, 0.09],
          color,
        )
    }
    pulse(c, pts, id === 3 ? 0xfc701d : 0x15cbb0, 0.93)
  }
  pulse(c, vagus, 0x1bcaae, 1.08, 2)
  pin(1, [-1, 42, 3])
  pin(2, [0, 2, -4])
  pin(3, [10, -20, 1])
  pin(4, [9, 39, 1])
  pin(5, [16, -42, 2])
  pin(6, [-18, 25, 6])
}
function chest(c) {
  const a = field(c, 0.41, [0, 1260, 110])
  lungs(a)
  heart(a)
  a.part(19, viscera, 94, 0xbd7161)
  for (const s of sides) {
    const neck = [
      [s * 23, 1390, 96],
      [s * 28, 1341, 89],
      [s * 28, 1303, 86],
      [s * 22, 1260, 58],
      [s * 15, 1229, 63],
      [s * 4, 1180, 88],
      [s * 3, 1138, 106],
    ]
    a.tube(6, neck, [3.1, 2.8, 2.4, 2], parasympathetic)
    for (let j = 0; j < 4; j++) {
      const target = [
        [s * 28, 1341, 89],
        [s * 19, 1319 - j * 4, 113],
        [s * 10, 1290 - j * 4, 143],
        [s * 16, 1269 - j * 6, 154],
      ]
      a.tube(17, target, [1.76, 1.52, 1.18, 0.57], parasympathetic)
      a.tube(
        18,
        [
          [s * 28, 1303, 86],
          [s * 43, 1278, 81],
          [s * 57, 1271 - j * 9, 91],
          [s * (64 + j * 5), 1267 - j * 13, 102],
        ],
        [1.48, 1.38, 1.15, 0.67],
        0x458d59,
      )
      a.tube(
        6,
        [
          [s * 22, 1260, 58],
          [s * 8, 1247 - j * 14, 58],
          [-s * 4, 1229 - j * 14, 66],
          [-s * 2, 1211 - j * 14, 80],
        ],
        [1.2, 1.08, 0.96, 0.62],
        parasympathetic,
      )
      if (j === 1) pulse(c, target.map(a.world), 0x00e1b1, 1.46)
    }
  }
  a.pin(9, [23, 1212, 174])
  a.pin(10, [-21, 1280, 96])
  a.pin(13, [0, 1366, 105])
  a.pin(15, [29, 1228, 174])
  a.pin(17, [-17, 1299, 140])
  a.pin(18, [52, 1253, 89])
  a.pin(14, [98, 1205, 147])
  a.pin(6, [-24, 1334, 93])
  a.pin(19, [4, 1150, 109])
}
function response(c, rapid) {
  const side = rapid ? 3 : 5,
    color = rapid ? sympathetic : parasympathetic
  pupil(c, -37, 19, rapid ? 1 : -1)
  const { a, g } = mount(c, 37, 16, 0, 0.188, [19, 1238, 116])
  heart(a)
  const head = mount(c, 0, 18, 0, 0.147, [0, 1490, 70])
  head.a.part(1, brain, 3, 0xd79c69)
  head.a.part(0, brain, 2, 0xc47e67)
  head.a.part(0, brain, 1, 0xe69583)
  c.tube(
    2,
    [
      [0, 15, 0],
      [0, 10, 0],
      [0, 4, 0],
      [0, -2, 0],
    ],
    [1.84, 1.72, 1.56, 0.89],
    0xe5ad68,
  )
  for (const s of sides)
    for (let j = 0; j < 7; j++)
      c.tube(
        2,
        [
          [0, 14 - 2 * j, 0],
          [2 * s, 13 - 2 * j, 0.3],
          [5 * s, 12 - 2 * j, 1],
        ],
        [0.5, 0.44, 0.13],
        0xc88d4d,
      )
  const routes = [
    [
      [0, rapid ? 10 : 21, 3],
      [-11, 14, 4],
      [-20, 18, 4],
      [-31, 19, 4],
    ],
    [
      [0, rapid ? 7 : 17, 3],
      [11, 11, 4],
      [21, 15, 5],
      [32, 17, 9],
    ],
    [
      [0, rapid ? 4 : 16, 3],
      [8, 2, 4],
      [17, -3, 6],
      [17, -15, 4],
    ],
  ]
  for (const p of routes) {
    c.tube(side, p, 0.76, color)
    c.ball(4, p[rapid ? 1 : 2], 1.45, ganglion)
  }
  // Solunum yolunun ön kesitinde mukoza kıvrımları açıklığı çevreler.
  const branch = c.group()
  branch.position.set(0, -21, 0)
  const radius = (v) => 9.7 + 0.65 * wave(9 * v)
  c.mesh(
    10,
    grid(16, 150, (u, v) => {
      const r = radius(v)
      return [r * Math.cos(v * tau), r * wave(v), -14 + 23 * u]
    }),
    0x9a4d47,
    branch,
  )
  c.mesh(
    10,
    grid(12, 150, (u, v) => {
      const r = radius(v) * (1 - u) + u * 15.7
      return [r * Math.cos(v * tau), r * wave(v), 9 + Math.sin(Math.PI * u) * 1.45]
    }),
    0xebaa79,
    branch,
  )
  c.mesh(
    22,
    grid(45, 120, (u, v) => {
      const r = 15.66 + 0.28 * wave(u * 8 + 0.15 * wave(4 * v))
      return [r * Math.cos(v * tau), r * wave(v), -14 + 23 * u]
    }),
    0xbc5950,
    branch,
  )
  c.mesh(
    10,
    cells(
      series(68, (i) => [
        12.5 * Math.cos((tau * i) / 68),
        12.5 * wave(i / 68),
        10.4,
        0.39,
        0.38,
        0.35,
      ]),
    ),
    0xa4684a,
    branch,
  )
  for (let j = 0; j < 5; j++) {
    const pts = path(38, (t) => {
      const theta = t * 0.72 + j * 0.13
      return [16.4 * Math.cos(tau * theta), 16.4 * wave(theta), -12 + 4.4 * j]
    })
    c.tube(10, pts, 1.44, 0xd8ba82, branch)
  }
  c.ring(22, [0, 0, 9.36], 15.51, 1.13, 0xb44938, null, branch)
  branch.rotation.set(0.26, -0.37, 0)
  c.animate((t) => {
    const beat = Math.max(0, wave(t * (rapid ? 10 : 5))) ** 2
    g.scale.set(1 - 0.099 * beat, 1 - 0.086 * beat, 1 - 0.117 * beat)
    const r = 1 + (rapid ? 1 : -1) * (1 + Math.cos(t * tau)) * 0.088
    branch.scale.set(r, r, 1)
  })
  c.pin(10, [0, -11, 10])
  c.pin(22, [12, -20, 10])
  c.pin(9, [37, 13, 10])
}
export default {
  parts: [
    [
      1,
      "Beyin sapı",
      "Truncus encephali",
      central,
      "Kalp hızı gibi yaşamsal işlevleri düzenleyen merkezleri içerir. Bazı parasempatik lifler buradan çıkar.",
      "Yeşil yolların üstteki başlangıçlarına bak.",
    ],
    [
      2,
      "Omurilik",
      "Medulla spinalis",
      central,
      "Sempatik lifler omuriliğin göğüs ve üst bel bölümlerinden çıkar. Parasempatik liflerin bir bölümü sağrı düzeyinden çıkar.",
      "Mesaneye giden alt yeşil dalı bul.",
    ],
    [
      3,
      "Sempatik bölüm",
      "Pars sympathica",
      central,
      "Efor sırasında kalp hızını artırır, göz bebeğinin ve hava yollarının genişlemesine yardım eder.",
      "Koşarken artan oksijen gereksinimini düşün.",
    ],
    [
      4,
      "Otonom gangliyon",
      "Ganglion autonomicum",
      central,
      "Merkezden çıkan nöron ile hedefe giden nöronun bağlantı kurduğu hücre gövdesi topluluğudur.",
      "Sarı düğümlerin bir bölümü omurilik yanında, bir bölümü organlara yakın yer alır.",
    ],
    [
      5,
      "Parasempatik bölüm",
      "Pars parasympathica",
      central,
      "Kalp hızını azaltabilir ve sindirim kanalı hareketlerini artırır. Beyin sapı ve sağrı düzeyinden çıkar.",
      "Yemekten sonra sindirim hareketlerinin sürmesini düşün.",
    ],
    [
      6,
      "Vagus siniri",
      "Nervus vagus",
      central,
      "Beyin sapı ile göğüs ve karın organları arasında uzanır. Parasempatik lifler taşır.",
      "Kalbe ve mideye dallanan uzun yeşil yolu izle.",
    ],
    [
      7,
      "İris",
      "Iris",
      effect,
      "Düz kasları kasılarak göz bebeğinin çapını ayarlar.",
      "Renkli halkanın ortasındaki açıklığı iki görünümde karşılaştır.",
    ],
    [
      8,
      "Göz bebeği",
      "Pupilla",
      effect,
      "Sempatik etkiyle genişler. Parasempatik etkiyle daralır.",
      "Değişen siyah alan göze ışığın girdiği açıklıktır.",
    ],
    [
      9,
      "Kalp",
      "Cor",
      effect,
      "Kendi ritmini oluşturur. Sempatik uyarı kalp hızını artırır, parasempatik uyarı düşürür.",
      "İki görünümde eşit sürede kaç kez kasıldığını karşılaştır.",
    ],
    [
      10,
      "Bronşlar",
      "Bronchi",
      effect,
      "Duvarındaki düz kaslar gevşediğinde hava yolu genişler. Parasempatik uyarı bu kasların kasılmasını destekler.",
      "İki dalın uçlarındaki açıklığın çapına bak.",
    ],
    [
      11,
      "Mide",
      "Gaster",
      effect,
      "Parasempatik etkinlik genellikle mide hareketlerini ve salgısını artırır. Sempatik etkinlik sindirimi yavaşlatır.",
      "Vagus sinirinin mideye uzanan dalını bul.",
    ],
    [
      12,
      "İdrar kesesi",
      "Vesica urinaria",
      effect,
      "Sempatik etki idrarın depolanmasına, parasempatik etki kesenin kasılarak boşalmasına yardım eder.",
      "Aynı organa farklı merkezlerden gelen iki yolu karşılaştır.",
    ],

    [
      13,
      "Soluk borusu",
      "Trachea",
      effect,
      "Havayı gırtlaktan ana bronşlara taşır. Duvarındaki kıkırdaklar hava yolunu açık tutar.",
      "Alt ucunda iki ana bronşun ayrıldığı yeri bul.",
    ],
    [
      14,
      "Bronş ağacı",
      "Arbor bronchialis",
      effect,
      "Ana bronşlar akciğerlerde daha ince dallara ayrılır. Küçük hava yollarının çapı hava akımını etkiler.",
      "Kalbin arkasında kalan dalları görmek için modeli çevir.",
    ],
    [
      15,
      "Koroner atardamarlar",
      "Arteriae coronariae",
      effect,
      "Kalp kasını besleyen damarlardır. Aortun başlangıcından ayrılırlar.",
      "Kalbin yüzeyinde ince kırmızı dalları izle.",
    ],
    [
      16,
      "Aort",
      "Aorta",
      effect,
      "Sol karıncıktan çıkan kanı vücuda taşıyan en büyük atardamardır.",
      "Yay gibi kıvrılan bölümü soluk borusuyla birlikte incele.",
    ],
    [
      17,
      "Kalp dalları",
      "Rami cardiaci",
      branch,
      "Vagus sinirinin kalp dalları kalp çevresindeki sinir ağına katılır. Parasempatik etkinin artması kalp hızını düşürür.",
      "Boyundan gelen yeşil lifleri kalbe doğru izle.",
    ],
    [
      18,
      "Akciğer dalları",
      "Rami bronchiales",
      branch,
      "Vagus sinirinden ayrılan bu dallar bronşların çevresindeki sinir ağlarına katılır.",
      "Ana bronşların akciğere girdiği yerlere yaklaş.",
    ],
    [
      19,
      "Yemek borusu",
      "Oesophagus",
      effect,
      "Lokmaları mideye ileten kaslı kanaldır. Vagus sinirleri çevresinde bir ağ oluşturur.",
      "Modeli arkadan inceleyerek kanalı soluk borusundan ayır.",
    ],
    [
      20,
      "İdrar boruları",
      "Ureteres",
      effect,
      "İdrarı böbreklerden mesaneye iletir. Burada yalnız mesaneye açılan son bölümleri gösterilmiştir.",
      "Mesaneye iki yandan ulaşan boruları sinir dallarıyla karşılaştır.",
    ],
    [
      21,
      "Omurilik sinir kökleri",
      "Radices nervorum spinalium",
      central,
      "Otonom motor liflerin bir bölümü omuriliği ön kökler yoluyla terk eder.",
      "Omuriliğin alt ucundan sonra aşağı uzanan uzun kökleri izle.",
    ],
    [
      22,
      "Bronş düz kası",
      "Musculus bronchialis",
      effect,
      "Bronş duvarındaki düz kaslar kasıldığında iç açıklık daralır. Gevşediklerinde hava daha kolay geçer.",
      "Sempatik ve parasempatik görünümlerde kesitin ortasındaki boşluğu karşılaştır.",
    ],
  ],
  sources: [
    ...references,
    ["Vagus sinirinin dalları · StatPearls", "https://www.ncbi.nlm.nih.gov/books/NBK537171/"],
    "Sinir yolları ve bronş kesiti şematiktir. Organların konumları ile boyutları karşılaştırma için değiştirilmiştir.",
    "Biyotik 2026 · Föy 4, s. 13–14",
    [
      "Otonom sinir sisteminin işlevleri · StatPearls",
      "https://www.ncbi.nlm.nih.gov/books/NBK538516/",
    ],
  ],
  views: [
    {
      name: "Sinir yolları",
      hash: "yollar",
      hint: "Organlar iki yana açılmıştır. Kiremit renkli sempatik ve yeşil parasempatik yolların aynı organlara ulaşmasını izle.",
      labels: [3, 5, 8, 9, 11, 14, 1, 2, 6, 12],
      motion: "İletim",
      seconds: 4,
      draw: diagram,
    },
    {
      name: "Göğüs",
      hash: "gogus",
      hint: "Kalbin bronş ağacıyla konumunu incele. Vagus sinirinin kalbe, akciğerlere ve yemek borusuna ulaşan örnek dallarını izle.",
      labels: [6, 9, 10, 13, 14, 17, 18, 15, 16, 19],
      motion: "Kalbe iletim",
      seconds: 4,
      eye: [0.21, 0.15, 1],
      draw: chest,
    },
    {
      name: "Sempatik",
      hash: "sempatik",
      hint: "Kalp daha hızlı atar. Göz bebeği ve bronşlar genişler. Organların tepkileri temsili hızda gösterilir.",
      labels: [3, 4, 7, 8, 9, 10, 15, 22],
      motion: "Efor",
      seconds: 7,
      draw: (c) => response(c, true),
    },
    {
      name: "Parasempatik",
      hash: "parasempatik",
      hint: "Kalbin ritmi yavaşlar. Göz bebeği ve bronşlar daralır. Aynı süreyi sempatik görünümle karşılaştır.",
      labels: [5, 4, 7, 8, 9, 10, 15, 22],
      motion: "Dinlenme",
      seconds: 7,
      draw: (c) => response(c, false),
    },
  ],
}
