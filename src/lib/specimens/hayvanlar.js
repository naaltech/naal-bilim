import { cells, grid, loft, path, pulse, sides, tau, wave } from "./duyu/form.js"

const aqua = 0x237891,
  navy = 0x234d7a,
  gold = 0xf4b437,
  ink = 0x1e303d
const diffuse = "Hidra · Ağsı sistem",
  radial = "Denizyıldızı · Işınsal sistem",
  ladder = "Planarya · İp merdiven",
  leech = "Sülük · Gangliyon zinciri",
  newt = "Semender · Merkezî sistem"

function hydra(c) {
  const { tube, mesh, ball, ring, pin } = c
  const shape = (u, v, r = 0) => {
    const w = 9 + 2 * wave(u * 0.74) + 1.1 * wave(u * 2.5) + r
    return [w * Math.cos(tau * v) + 3 * wave(u), -50 + 68 * u, w * wave(v)]
  }
  mesh(
    1,
    grid(50, 48, (u, v) => shape(u, v)),
    0xc1ce85,
  )
  ball(1, [0, -50, 0], [12, 3.4, 11], 0x96ab72)
  ball(2, [0, 18, 0], [8.6, 4, 8], 0xc2c470)
  ring(2, [0, 21.5, 0], 3.74, 1.2, 0x9e8348, [Math.PI / 2, 0, 0])
  for (let i = 0; i < 8; i++) {
    const a = (tau * i) / 8
    const tentacle = path(22, (t) => {
      const r = 6 + t * 38 + 4 * wave(t)
      return [
        r * Math.cos(a) + 5 * wave(t * 0.9),
        17 + 11 * wave(t * 0.55) + 11 * wave(t * 0.94 + i * 0.1) * t + t * (i % 3) * 9,
        r * Math.sin(a),
      ]
    })
    tube(3, tentacle, [3.3, 2.57, 2.21, 1.1, 0.25], 0xacc681)
    tube(
      4,
      tentacle.map(([x, y, z], j) => [x, y + (1 - j / 22) * 3 + 0.3, z]),
      [0.48, 0.41, 0.32, 0.13],
      aqua,
    )
  }
  const nodes = []
  for (let i = 0; i < 11; i++)
    for (const s of sides) {
      const nerve = path(60, (t) =>
        shape(t, (i + 2.5 * t * s + 0.12 * wave(t * 5.5 + i * 0.27)) / 11, 0.37),
      )
      tube(4, nerve, 0.37, aqua)
      for (let k = 0; k < 6; k++) nodes.push([...nerve[k * 10], 0.85, 0.93, 0.84])
      if (i === 1 || i === 4) pulse(c, nerve, 0xcf4335, 1.15)
    }
  mesh(4, cells(nodes), navy)
  pin(2, [0, 21, 4])
  pin(3, [28, 25, 27])
  pin(4, [4, -6, 11])
  pin(1, [-4, -45, 5])
}

function star(c) {
  const { ball, ring, tube, mesh, pin } = c
  ball(5, [0, 0, 0], [20, 20, 9.5], 0xe6a167)
  ring(6, [0, 0, 9], 8.5, 1.25, navy)
  ring(7, [0, 0, 9.48], 3.6, 1.04, 0x98392e)
  ball(7, [0, 0, 9.5], [3.3, 3.3, 1], 0x833831)
  for (let i = 0; i < 5; i++) {
    const a = (tau * i) / 5
    const pos = (r, d = 0, z = 0) => [
      r * Math.sin(a) + d * Math.cos(a),
      r * Math.cos(a) - d * Math.sin(a),
      z,
    ]
    const radius = (t) => 15 * (1 - t) ** 1.2 + 1.1
    const arm = path(30, (t) => pos(10 + 49 * t, 2.2 * wave(t * 0.5), -2 * t))
    tube(5, arm, path(30, radius), 0xe3915a).scale.z = 0.62
    const cord = path(26, (t) =>
      pos(8.5 + 49 * t, 2.2 * wave(t * 0.5), radius(t) * 0.62 + 0.74 - t),
    )
    tube(8, cord, [1.19, 0.95, 0.56], aqua)
    pulse(c, cord, 0x9e2c37, 1.51)
    const feet = []
    for (const s of sides)
      for (let j = 0; j < 9; j++) {
        const t = j / 10 + 0.09,
          r = radius(t),
          x = 2.2 * wave(t * 0.5)
        const base = pos(10 + 49 * t, x + s * r * 0.5, 0.52 * r + 0.28 - t)
        feet.push([...base, r * 0.11 + 0.58, r * 0.11 + 0.58, 2.22 - t])
        tube(8, [pos(10 + 49 * t, x, 0.65 * r + 0.5 - t), base], 0.39, aqua)
      }
    mesh(9, cells(feet, 14), 0xffd89c)
  }
  pin(5, [37, 18, 3])
  pin(8, [1, 40, 5])
  pin(9, [-24, -28, 6])
}

function flatworm(c) {
  const { mesh, tube, ball, pin } = c
  mesh(
    10,
    loft([
      [-54, 0, 0, 1],
      [-50, 7, 3, 2],
      [-41, 12, 4, 3],
      [-20, 15, 5, 4],
      [0, 17, 5.4, 1],
      [19, 17, 5.5, -3],
      [31, 16, 5.4, -4],
      [36, 23, 5, -4],
      [40, 22, 5, -4],
      [47, 14, 5, -3],
      [51, 7, 3.5, -3],
      [52, 0, 0, -3],
    ]),
    0xe7bf88,
  )
  const mid = (y) => -4 * wave(y / 108)
  for (const s of sides) {
    ball(11, [-3 + 8 * s, 43, 4], [4.2, 4.4, 2], 0xfff7d0)
    ball(11, [-3 + 7 * s, 43, 6], [1.86, 2.3, 1], ink)
    ball(12, [-4 + 5 * s, 33, 6], [4.1, 6, 2.1], navy, [0, 0, -s * 0.3])
    tube(
      12,
      [
        [-4 + 5 * s, 33, 6],
        [-3 + 7 * s, 43, 6],
      ],
      0.78,
      navy,
    )
    for (let j = 0; j < 4; j++)
      tube(
        12,
        [
          [-4 + 5 * s, 33, 6],
          [-4 + 12 * s, 33 + j, 5],
          [-4 + s * (15 + j), 31 + j * 2, 3],
        ],
        [0.63, 0.37, 0.16],
        navy,
      )
    const cord = path(28, (t) => {
      const y = 30 - t * 78
      return [mid(y) + s * (7 - 4 * t ** 5), y, 6 - 2.38 * t ** 4]
    })
    tube(13, cord, [1.26, 0.94, 0.6], aqua)
    pulse(c, cord, 0xcc4334, 1.34)
  }
  tube(
    12,
    [
      [-8, 34, 6],
      [0, 34, 6],
    ],
    1.62,
    navy,
  )
  for (let j = 0; j < 14; j++) {
    const y = 26 - 5.3 * j,
      w = 7 - 4 * ((30 - y) / 78) ** 5,
      z = 6 - 2.38 * ((30 - y) / 78) ** 4
    tube(
      14,
      [
        [mid(y) - w, y, z],
        [mid(y), y - 1, z + 0.1],
        [mid(y) + w, y, z],
      ],
      0.66,
      navy,
    )
    for (const s of sides)
      tube(
        14,
        [
          [mid(y) + s * w, y, z],
          [mid(y) + s * (w + 3), y - 0.8, z - 1],
          [mid(y) + s * (w + 7), y - 2, z - 3],
        ],
        [0.43, 0.29, 0.12],
        aqua,
      )
  }
  pin(12, [-8, 34, 8])
  pin(13, [9, -18, 6])
  pin(14, [-4, 10, 6])
}

function annelid(c) {
  const { mesh, tube, ball, pin } = c
  const pos = (t, x = 0, z = 0) => [x + 6 * wave(0.83 * t + 0.3), 50 - 98 * t, z]
  const radius = (t) => 8 + 7 * Math.sin(Math.PI * t) ** 0.64
  mesh(
    15,
    grid(256, 44, (t, v) => {
      const r = radius(t) + 0.55 * wave(49 * t)
      return pos(t, r * Math.cos(v * tau), r * 0.62 * wave(v))
    }),
    0xb5a875,
  )
  for (const t of [0, 1]) {
    ball(16, pos(t), [10, 4, 6], 0x85774e)
    ball(16, pos(t, 0, 4.7), [6, 2.7, 1.7], 0x583e35)
  }
  const cord = path(55, (t) => pos(t, 0, radius(t) * 0.62 + 1))
  tube(17, cord, 1.07, navy)
  pulse(
    c,
    cord.map(([x, y, z]) => [x, y, z + 2]),
    0xf49b17,
    1.59,
    2,
  )
  for (let i = 0; i < 21; i++) {
    const t = (i + 1) / 22,
      r = radius(t)
    ball(18, pos(t, 0, r * 0.62 + 1), [1.93, 1.37, 1.5], aqua)
    for (const s of sides)
      for (const d of sides) {
        const branch = path(8, (u) =>
          pos(t + d * u * 0.018, r * s * u * 0.94, Math.sqrt(1 - u * u * 0.88) * r * 0.62 + 0.68),
        )
        tube(19, branch, [0.53, 0.42, 0.22], navy)
      }
  }
  pin(15, pos(0.6, 10, 7))
  pin(16, pos(0, 0, 6))
  pin(17, pos(0.3, 0, 11))
  pin(18, pos(0.5, 0, 11))
  pin(19, pos(0.72, -9, 7))
}

function salamander(c) {
  const { ball, tube, mesh, pin } = c,
    skin = 0x83aa87
  mesh(
    20,
    loft([
      [-27, 0, 0],
      [-23, 6, 5],
      [-16, 9, 7],
      [6, 10, 7.5],
      [22, 8.5, 6.4],
      [30, 7.3, 6],
      [38, 11, 7.2],
      [45, 10, 6.6],
      [50, 7, 4.4],
      [52, 0, 0],
    ]),
    skin,
  )
  const tail = [
    [0, -20, 0],
    [1, -30, 0],
    [8, -41, 0],
    [22, -46, 0],
    [40, -41, 0],
    [53, -40, 0],
  ]
  tube(20, tail, [7.6, 6, 5, 3.5, 2, 0.1], skin)
  const axis = [
    [0, 34, 7.4],
    [0, 21, 7.2],
    [0, 5, 8.4],
    [0, -17, 7.77],
    ...tail.slice(1).map(([x, y], i) => [x, y, [6.8, 5.6, 4.2, 2.5, 0.2][i]]),
  ]
  tube(22, axis, [1.65, 1.4, 1, 0.25], navy)
  for (const s of sides) {
    ball(20, [8 * s, 42, 3], [3.65, 4.1, 3.6], 0x76967b)
    ball(20, [8 * s, 42, 6], [2.58, 2.92, 1.9], gold)
    ball(20, [8 * s, 42, 7.7], [2, 1.04, 0.75], ink)
    ball(21, [s * 2.2, 38, 7.4], [2.7, 5.36, 1.77], navy)
    tube(
      21,
      [
        [s * 2.2, 38, 7.5],
        [s * 1.55, 46, 6],
      ],
      0.87,
      aqua,
    )
    tube(
      23,
      [
        [s * 2.2, 38, 7.5],
        [s * 7.5, 41, 7],
      ],
      0.59,
      navy,
    )
    for (const [y, d, n] of [
      [21, 1, 4],
      [-15, -1, 5],
    ]) {
      const limb = [
        [5 * s, y, 0],
        [16 * s, y - 5 * d, 0],
        [23 * s, y + 5 * d, 0],
        [25 * s, y + 8 * d, 0],
      ]
      tube(20, limb, [4.52, 3.42, 2.32, 2.82], skin)
      const nerve = [
        [0, y, 8],
        [6 * s, y, 5.8],
        ...limb.slice(1).map(([x, b], j) => [x, b, 3.95 - 0.47 * j]),
      ]
      tube(23, nerve, [0.94, 0.7, 0.4], aqua)
      if (y === 21) pulse(c, nerve, 0xe6a831, 1.12)
      for (let j = 0; j < n; j++) {
        const f = (j - (n - 1) / 2) * 0.63
        const digit = [
          limb[3],
          [(25 + 4 * Math.sin(f)) * s, y + d * (8 + 4 * Math.cos(f)), 0],
          [(25 + 8 * Math.sin(f)) * s, y + d * (8 + 8 * Math.cos(f)), 0],
        ]
        tube(20, digit, [1.24, 0.86, 0.4], skin)
        tube(
          23,
          digit.map(([x, b], k) => [x, b, [3, 1, 0.51][k]]),
          [0.44, 0.24, 0.13],
          aqua,
        )
      }
    }
    for (let j = 0; j < 12; j++) {
      const y = 17 - j * 2.7
      tube(
        23,
        [
          [0, y, 8],
          [4 * s, y - 0.6, 7],
          [8 * s, y - 1.65, 5],
        ],
        [0.53, 0.47, 0.21],
        aqua,
      )
    }
  }
  ball(21, [0, 32, 7.7], [3.6, 3.4, 1.7], navy)
  pin(20, [28, -44, 3])
  pin(21, [0, 35, 8])
  pin(22, [0, 3, 9])
  pin(23, [-19, 22, 4])
}

export default {
  parts: [
    [
      1,
      "Gövde",
      "Hydra",
      diffuse,
      "Hidranın tüp biçimindeki gövdesi taban diskiyle yüzeye tutunur.",
      "Sinir ağının tüm gövdeyi sardığını görmek için döndür.",
    ],
    [
      2,
      "Ağız",
      "Os",
      diffuse,
      "Dokunaçların ortasındaki açıklıktır. Besin buradan alınır.",
      "Açıklığı üstten incele.",
    ],
    [
      3,
      "Dokunaçlar",
      "Tentacula",
      diffuse,
      "Ağız çevresindeki esnek uzantılar avı yakalamaya yardım eder.",
      "Sinir ağının dokunaçlara kadar uzandığını gör.",
    ],
    [
      4,
      "Ağsı sinir sistemi",
      "Plexus nervosus",
      diffuse,
      "Nöronlar vücuda dağılmış bağlantılar kurar. Belirgin bir beyin bulunmaz. Bu düzene diffüz sinir sistemi de denir.",
      "Bir uyarının birden fazla yönde yayılabildiğini düşün.",
    ],
    [
      5,
      "Merkezî disk ve kollar",
      "Asteroidea",
      radial,
      "Denizyıldızının kolları merkezî diskten dışarı uzanır.",
      "Kolların merkez etrafında tekrarlanan düzenine bak.",
    ],
    [
      6,
      "Sinir halkası",
      "Anulus nervosus",
      radial,
      "Ağzı çevreleyen halka kolların sinirlerini birbirine bağlar. Belirgin bir beyin yoktur.",
      "Halkanın her kola nasıl bir dal verdiğini izle.",
    ],
    [
      7,
      "Ağız",
      "Os",
      radial,
      "Denizyıldızının alt yüzünün ortasında bulunur.",
      "Sinir halkasının merkezinde ağız açıklığını bul.",
    ],
    [
      8,
      "Radyal sinirler",
      "Nervi radiales",
      radial,
      "Her kol boyunca bir ana sinir uzanır. Bu düzen ışınsal sinir sistemi adını alır.",
      "Ana sinirlerden tüp ayaklara ayrılan küçük dallara bak.",
    ],
    [
      9,
      "Tüp ayaklar",
      "Podia",
      radial,
      "Alt yüzdeki küçük hareketli çıkıntılardır. Tutunma ve yer değiştirmede görev alırlar.",
      "Bir kolun iki yanındaki sıraları izle.",
    ],
    [
      10,
      "Yassı gövde",
      "Planaria",
      ladder,
      "Planaryanın sağ ve sol yarıları benzer yapıdadır. Başta duyu ve sinir hücreleri yoğunlaşır.",
      "Modeli çevirerek gövdenin inceliğine bak.",
    ],
    [
      11,
      "Göz lekeleri",
      "Ocelli",
      ladder,
      "Işığın şiddeti ve yönü hakkında bilgi sağlayan basit duyu yapılarıdır.",
      "Öndeki iki lekenin baş gangliyonlarına yakınlığına bak.",
    ],
    [
      12,
      "Baş gangliyonları",
      "Ganglia cerebralia",
      ladder,
      "Başta kümelenen nöron gövdeleri basit bir sinir merkezi oluşturur.",
      "Hidranın gövde boyunca yayılan ağıyla karşılaştır.",
    ],
    [
      13,
      "Boyuna sinir kordonları",
      "Trunci nervosi longitudinales",
      ladder,
      "Baş gangliyonlarından gövde boyunca uzanan çift sinir kordonudur.",
      "İki kordon merdivenin kenarlarına benzer.",
    ],
    [
      14,
      "Enine bağlantılar",
      "Commissurae transversae",
      ladder,
      "İki kordon arasında bağlantı kuran lif gruplarıdır. Bu düzen ip merdiven görünümü oluşturur.",
      "Basamak benzeri bağlantıları gövde boyunca izle.",
    ],
    [
      15,
      "Halkalı gövde",
      "Hirudinea",
      leech,
      "Sülük halkalı solucanlardandır. Dışarıdan görülen ince halkalar gerçek vücut bölütlerinden daha çoktur.",
      "Yüzeydeki her halkanın altında ayrı bir gangliyon bulunmadığına dikkat et.",
    ],
    [
      16,
      "Çekmen",
      "Acetabulum",
      leech,
      "Gövdenin iki ucunda tutunmaya yardımcı olan yapıdır.",
      "Uçlardaki koyu renkli diskleri bul.",
    ],
    [
      17,
      "Karın sinir kordonu",
      "Truncus nervosus ventralis",
      leech,
      "Karın tarafında uzanır ve bölütlerin gangliyonlarını birbirine bağlar.",
      "Semenderdeki omuriliğin sırt tarafında bulunmasıyla karşılaştır.",
    ],
    [
      18,
      "Bölüt gangliyonları",
      "Ganglia segmentalia",
      leech,
      "Bölütlerdeki nöron gövdeleri yerel bilgileri işler ve hareketin düzenlenmesine katılır.",
      "Kordon boyunca tekrarlanan düğümleri bul.",
    ],
    [
      19,
      "Yan sinirler",
      "Nervi segmentales",
      leech,
      "Gangliyonları gövde duvarındaki kaslara ve reseptörlere bağlar.",
      "Her düğümden iki yana uzanan lifleri izle.",
    ],
    [
      20,
      "Semender",
      "Caudata",
      newt,
      "Bir omurgalı olan semenderde beyin ve omurilik merkezî sinir sistemini oluşturur.",
      "Sırt boyunca uzanan kordonla bacaklara dağılan dalları ayır.",
    ],
    [
      21,
      "Beyin",
      "Encephalon",
      newt,
      "Başta, kafatası içinde bulunan sinir merkezidir. Duyulardan gelen bilgiyi işler ve yanıtları düzenler.",
      "Başta yoğunlaşan sinir dokusunu planaryanın gangliyonlarıyla karşılaştır.",
    ],
    [
      22,
      "Omurilik",
      "Medulla spinalis",
      newt,
      "Omurga kanalında sırt boyunca uzanır. Beyin ile gövde arasında iletişim sağlar.",
      "Kuyruğa doğru incelen ana kordonu izle.",
    ],
    [
      23,
      "Çevresel sinirler",
      "Nervi peripherici",
      newt,
      "Merkezî sinir sistemini duyu yapıları, kaslar ve diğer organlara bağlar.",
      "Omurilikten bacak ve parmaklara ayrılan dalları bul.",
    ],
  ],
  sources: ["Biyotik 2026 · Föy 4, s. 2, 16"],
  views: [
    {
      name: "Hidra",
      hash: "hidra",
      hint: "Belirgin bir merkez olmadan gövdeyi saran sinir ağını izle. İşaretler farklı kollara yayılmayı temsil eder.",
      eye: [0.55, 0.51, 1],
      labels: [1, 2, 3, 4],
      motion: "Ağda iletim",
      seconds: 5,
      draw: hydra,
    },
    {
      name: "Denizyıldızı",
      hash: "yildiz",
      hint: "Alt yüzden bakarken merkezdeki halkadan beş kola ayrılan radyal sinirleri izle.",
      labels: [5, 6, 7, 8, 9],
      motion: "Işınsal iletim",
      seconds: 4,
      draw: star,
    },
    {
      name: "Planarya",
      hash: "planarya",
      hint: "İki boyuna kordon ile enine bağlantılar ip merdiven biçimi oluşturur. Sinirler gövde yüzeyine yansıtılmıştır.",
      labels: [10, 11, 12, 13, 14],
      motion: "Boyuna iletim",
      seconds: 5,
      draw: flatworm,
    },
    {
      name: "Sülük",
      hash: "suluk",
      hint: "Karın yüzünden bak. Sinir kordonu üzerindeki düğümlerden yanlara uzanan dallar her bölütte tekrarlanır.",
      labels: [15, 16, 17, 18, 19],
      motion: "Kordonda iletim",
      seconds: 6,
      draw: annelid,
    },
    {
      name: "Semender",
      hash: "semender",
      hint: "Sırt yüzüne yansıtılan beyin ve omuriliği, bacaklara dağılan çevresel sinirlerden ayır.",
      labels: [20, 21, 22, 23],
      motion: "Bacaklara iletim",
      seconds: 3,
      draw: salamander,
    },
  ],
}
