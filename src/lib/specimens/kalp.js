import { red, blue, ivory, grid, lobe, path, sin, cos, tau, travel } from "./organ/shape.js"
import { BufferGeometry, Float32BufferAttribute } from "three"
import { readAtlas, references } from "./hareket/atlas.js"

const anatomy = await readAtlas(new URL("./organ/heart.bin", import.meta.url))
const vessels = "Büyük damarlar",
  chambers = "Kalbin içi",
  muscle = "Kalp duvarı",
  valves = "Kapakçıklar",
  circulation = "İki dolaşım",
  coronaries = "Koroner dolaşım"
const artery = 0xc73432,
  vein = 0x326795
const colors = {
  1: blue,
  2: blue,
  3: red,
  4: blue,
  5: red,
  6: 0xcc7668,
  7: 0xdd8e70,
  10: 0xc5654e,
  11: artery,
  12: vein,
  21: red,
  22: red,
  23: red,
  24: artery,
  25: artery,
  26: artery,
  27: vein,
  28: vein,
  29: vein,
  31: blue,
  32: blue,
  33: red,
  34: 0xc5654e,
  35: red,
  36: 0xe2c794,
  37: 0xd6c6a1,
  106: 0x819eb2,
  107: 0xd7826c,
  108: 0x587e99,
  109: 0xc55a57,
  110: 0xeb9b74,
  113: 0xd77a5b,
  114: 0xffe7b0,
  115: 0xf8d79e,
  116: 0xfff0cc,
  130: 0xdb7863,
  131: 0x517fa6,
  132: 0xd14641,
  206: 0x7fb1c5,
  207: 0xed876e,
  208: 0x5189ac,
  209: 0xc85444,
}
const body = [6, 7, 10, 34],
  arteries = [11, 24, 25, 26],
  veins = [12, 27, 28, 29]
const great = [1, 2, 3, 4, 5, 21, 22, 23, 31, 32, 33, 35]
const outer = [...body, ...great, ...arteries, ...veins]
const cut = [106, 107, 108, 109, 110, 113, 114, 115, 116, 130]

// Kaynak ağda iplikler yarı yola kadar kapakla tek parça. Yaprağın serbest kenarından
// aşağısını ipliklere ver. Kenar, ipliklerin birbirinden ayrıldığı yüksekliği izler ve
// sınırdaki üçgenler o çizgide bölünür.
const margins = {
  114: [[-43, 1.5], [-36, -0.5], [-29, 0.2], [-23, 1], [-19.5, 4], [-16, 5], [-12, 3.5], [-8, 2.5]],
  115: [[4, 0.5], [9, -0.5], [15, 0.5], [21, 2.5], [27, 4], [32, 3], [38, 2]],
}
function splitBelow(geometry, margin) {
  const level = (x) => {
    const i = Math.max(1, margin.findIndex(([end]) => end >= x))
    const [ax, ay] = margin[i - 1],
      [bx, by] = margin[i]
    return ay + ((by - ay) * (x - ax)) / (bx - ax)
  }
  const names = ["position", "normal"]
  const { index, attributes } = geometry
  const read = (i) => names.flatMap((name) => [0, 1, 2].map((k) => attributes[name].getComponent(i, k)))
  const sides = [[], []]
  for (let t = 0; t < index.count; t += 3) {
    const corners = [0, 1, 2].map((k) => read(index.getX(t + k)))
    for (const [side, sign] of [1, -1].entries()) {
      const kept = []
      corners.forEach((a, i) => {
        const b = corners[(i + 1) % 3]
        const da = (a[1] - level(a[0])) * sign,
          db = (b[1] - level(b[0])) * sign
        if (da >= 0) kept.push(a)
        if (da * db < 0) kept.push(a.map((v, k) => v + ((b[k] - v) * da) / (da - db)))
      })
      for (let k = 2; k < kept.length; k++) sides[side].push(kept[0], kept[k - 1], kept[k])
    }
  }
  return sides.map((points) => {
    const g = new BufferGeometry()
    names.forEach((name, n) =>
      g.setAttribute(name, new Float32BufferAttribute(points.flatMap((p) => p.slice(n * 3, n * 3 + 3)), 3)),
    )
    g.setIndex(points.map((_, i) => i))
    return g
  })
}
const leaflets = new Map(
  [114, 115].map((key) => [key, anatomy.get(key).map(({ geometry }) => splitBelow(geometry, margins[key]))]),
)

function add(ctx, ids, scale = 1, center = [0, 0, 0]) {
  const group = ctx.group()
  group.scale.setScalar(scale)
  group.position.set(...center)
  for (const key of ids) {
    const id = key === 131 ? 4 : key === 132 ? 5 : key % 100
    if (leaflets.has(key)) {
      for (const [leaflet, cords] of leaflets.get(key)) {
        ctx.mesh(id, leaflet, colors[key], group)
        ctx.mesh(16, cords, colors[116], group)
      }
      continue
    }
    for (const { geometry } of anatomy.get(key)) ctx.mesh(id, geometry, colors[key], group)
  }
  return group
}
function pins({ pin }, points) {
  for (const [id, p] of Object.entries(points)) pin(Number(id), p)
}
function surface(ctx) {
  add(ctx, great)
  const g = add(ctx, [10, 34, ...arteries, ...veins])
  const atria = add(ctx, [6, 7])
  pins(ctx, {
    1: [-34, 49, 4],
    2: [-36, -78, 3],
    3: [-15, 23, 16],
    4: [13, 29, 34],
    6: [-44, -10, 17],
    7: [38, 4, 17],
    10: [-1, -13, 48],
    11: [0, -46, 47],
    12: [10, -27, 55],
    24: [-23, -23, 43],
    26: [19, -34, 53],
    33: [-8, 55, 10],
    34: [54, -57, 22],
  })
  ctx.animate((t) => {
    const f = Math.max(0, sin(tau * (t - 0.05))) ** 2
    g.scale.set(1 - 0.055 * f, 1 - 0.038 * f, 1 - 0.062 * f)
    g.rotation.y = 0.044 * f
    g.position.y = 0.5 * f
    const filling = Math.max(0, sin(tau * (t + 0.21))) ** 4
    atria.scale.set(1 - 0.029 * filling, 1 - 0.015 * filling, 1 - 0.026 * filling)
  })
}

function coronary(ctx) {
  add(ctx, [3, ...arteries, ...veins])
  pins(ctx, {
    11: [2, -46, 47],
    12: [-5, -34, 48],
    24: [-23, -23, 43],
    25: [48, -18, 1],
    26: [19, -34, 44],
    27: [-2, -39, -26],
    28: [23, -12, -28],
    29: [13, -66, 0],
  })
}
function section(ctx) {
  add(ctx, cut)
  pins(ctx, {
    6: [-30, 30, -3],
    7: [27, 29, -9],
    8: [-33, -21, -6],
    9: [23, -35, -4],
    13: [-3, -42, 5],
    14: [-28, 4, 2],
    15: [18, 4, 2],
    16: [-26, -29, 0],
    30: [28, -39, 3],
    10: [-33, -53, 6],
  })
}
function chest(ctx) {
  add(ctx, [...outer, 36, 37, 131, 132], 0.54)
  pins(ctx, {
    1: [-18, 27, 3],
    3: [-8, 12, 8],
    4: [7, 17, 17],
    5: [30, -9, -6],
    10: [7, -22, 23],
    31: [-33, 14, -13],
    32: [23, 20, -17],
    36: [-10, 57, -15],
    37: [-55, 4, -5],
  })
}

function casts(ctx) {
  add(ctx, [...great, 206, 207, 208, 209])
  pins(ctx, {
    1: [-33, 47, 3],
    2: [-34, -79, -4],
    5: [43, -16, -28],
    6: [-43, -17, -17],
    7: [-2, -8, -38],
    8: [-15, -47, 35],
    9: [36, -42, -11],
    21: [-25, 76, -6],
    22: [-5, 78, -13],
    23: [3, 81, -24],
    35: [-4, -22, -57],
  })
}
// Kapak yaprağının dış kenarı halkada kalır. Serbest kenar, kapalı
// konumdaki birleşme çizgisinden kanın akış yönünde açılır.
function valvePlate(ctx) {
  const { tube, mesh, pin } = ctx
  lobe(
    ctx,
    10,
    0xbd6957,
    [
      [-57, -8],
      [-48, 16],
      [-14, 25],
      [6, 43],
      [25, 45],
      [39, 24],
      [54, 5],
      [58, -17],
      [40, -34],
      [4, -32],
      [-25, -37],
      [-47, -31],
    ],
    [2, -3, -10],
    [21, 1],
  )
  const track = path(32, (t) => [-38 + 75 * t, -28 - 3 * sin(7 * t), -9])
  tube(11, track, 1.35, artery)
  for (let i = 1; i < 16; i++) {
    const [x, y, z] = track[i * 2]
    tube(
      11,
      [
        [x, y, z],
        [x + 3, y + 3, z],
        [x + 6, y + 9, z - 1],
      ],
      [0.8, 0.65, 0.19],
      artery,
    )
  }
  function curve(u) {
    const v = Math.min(1, Math.max(0, u))
    return v * v * (3 - 2 * v)
  }
  for (const [id, x, y, r, n, c, angle] of [
    [14, -31, -12, 18.75, 3, 0x536e86, 0.26],
    [15, 29, -11, 18.8, 2, 0x98433d, 0.91],
    [17, 13, 28, 11.7, 3, 0x536e86, -0.43],
    [18, -2, 6, 10.8, 3, 0x98433d, 0.52],
  ]) {
    const semilunar = id >= 17
    const rim = (a, k = 1, z = 0) => {
      const radius = r * k * (1 + 0.035 * sin(3 * a) + 0.018 * cos(5 * a))
      return [x + radius * cos(a), y + radius * sin(a) * (semilunar ? 1 : 0.91), z + 0.7 * sin(a * 2) * k]
    }
    mesh(
      id,
      grid(24, 64, (u, v) => rim(tau * v, 1.05 * Math.pow(u, 0.19), -8.1 + 10.3 * u)),
      c,
    )
    mesh(
      id,
      grid(24, 64, (u, v) => rim(tau * v, 1.15 + 0.09 * sin(Math.PI * u), -12 + 14 * u)),
      semilunar ? red : 0xd67964,
    )
    for (const [offset, k, width, color] of [
      [0.7, 1.12, 1.85, 0xe09278],
      [2, 1, 0.89, 0xffd7a1],
      [2.1, 1.06, 0.37, 0xbc634e],
    ]) {
      tube(
        id,
        path(36, (t) => rim(t * tau, k, offset)),
        width,
        color,
      )
    }
    for (let j = 0; j < n; j++) {
      const start = angle + (tau * j) / n,
        end = start + tau / n
      function cusp(u, v, open) {
        const a = start + (end - start) * v
        const outer = rim(a, 1, 2.2)
        const distance = Math.abs(v - 0.5) * 2
        const edge = rim(v < 0.5 ? start : end, distance ** 1.18, 2.5)
        const t = sin(v * Math.PI)
        edge[0] += 0.66 * sin(distance * tau) * t
        const free = rim(a, 1 - 0.31 * t, 2.5 + (semilunar ? 1 : -1) * r * 0.4 * t)
        return outer.map((q, i) => {
          const target = edge[i] * (1 - open) + free[i] * open
          const fold = i === 2 ? sin(Math.PI * u) * t * (3.5 + 0.2 * sin(47 * v)) : 0
          return q + u * (target - q) + fold
        })
      }
      const g = grid(16, 36, (u, v) => cusp(u, v, 0))
      const position = g.attributes.position
      g.setAttribute("rest", position.clone())
      const closed = g.attributes.rest.array,
        delta = closed.slice()
      for (let i = 0; i < position.count; i++) {
        const point = cusp(Math.floor(i / 37) / 16, (i % 37) / 36, 1)
        for (let a = 0; a < 3; a++) delta[i * 3 + a] = point[a] - closed[i * 3 + a]
      }
      mesh(id, g, [ivory, 0xffd59c, 0xf6e1b7][j])
      let last = -1
      ctx.animate((t) => {
        const open = semilunar
          ? curve((t - 0.33) / 0.08) - curve((t - 0.62) / 0.08)
          : 1 - curve((t - 0.21) / 0.08) + curve((t - 0.75) / 0.1)
        if (last === open) return
        last = open
        for (let i = 0; i < closed.length; i++) position.array[i] = closed[i] + delta[i] * open
        position.needsUpdate = true
        g.computeVertexNormals()
        g.computeBoundingBox()
        g.computeBoundingSphere()
        g.boundsTree?.refit()
      })
    }
    pin(id, rim(angle + 0.72, 0.88, 2))
  }
}

function circuit(ctx) {
  const { tube, pin } = ctx
  add(ctx, cut, 0.354, [0, 3, 0])
  const routes = [
    [
      4,
      blue,
      [
        [-14, -7, -11],
        [-25, -7, 0],
        [-32, -4, 0],
        [-33, 22, 0],
        [-32, 38, 0],
        [-26, 42, 0],
        [-19, 42, 0],
      ],
    ],
    [
      5,
      red,
      [
        [19, 42, 0],
        [27, 42, 0],
        [33, 39, 0],
        [34, 25, 0],
        [31, 17, 0],
        [26, 14, 0],
        [12, 14, -10],
      ],
    ],
    [
      3,
      red,
      [
        [15, -7, -9],
        [32, -9, 0],
        [41, -15, 0],
        [43, -25, 0],
        [41, -38, 0],
        [34, -42, 0],
        [23, -42, 0],
      ],
    ],
    [
      2,
      blue,
      [
        [-23, -42, 0],
        [-36, -42, 0],
        [-43, -39, 0],
        [-45, -20, 0],
        [-43, 6, 0],
        [-39, 10, -4],
        [-13, 12, -9],
      ],
    ],
  ]
  for (const [id, c, p] of routes) {
    tube(id, p, 3.1, c)
    travel(
      ctx,
      p.map(([x, y]) => [x, y, 3.2]),
      ivory,
      1.28,
      3,
      0,
      2,
    )
    pin(id, p[3])
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 11; i++) {
      const x = sin(i * 2.4) * Math.sqrt(i) * 2.85 + 8,
        y = cos(i * 2.4) * Math.sqrt(i) * 3.18 + 42
      ctx.ball(19, [x * s, y, -1.2], [5.1, 5.43, 5.7], i % 2 ? 0xe79b80 : 0xf4b695)
    }
    for (let i = -3; i <= 3; i++) {
      const y = i * 3.4
      const p = path(24, (t) => [
        s * (19 - 19 * t),
        42 + (y + 0.75 * sin(18 * t + i)) * sin(Math.PI * t) ** 0.43,
        6.75 + 0.7 * sin(7 * t + i),
      ])
      tube(19, p, 0.62, s < 0 ? blue : red)
      if (i % 2 === 0)
        tube(
          19,
          path(12, (t) => [s * (8 + sin(i + t * 6)), y + 42 + t * 3.5, 6.9]),
          0.47,
          s < 0 ? blue : red,
        )
    }
  }
  // Kas lifleri boyunca uzanan sistemik kılcal yatak.
  for (let i = -3; i <= 3; i++) {
    const y = -42 + i * 3.2
    tube(
      20,
      [
        [-20, y - 0.7, -1],
        [-5, y, 0],
        [19, y + 2, -2],
      ],
      [1.7, 2.4, 1.7],
      0xe39173,
    )
    const p = path(30, (t) => [
      46 * t - 23,
      -42 + (3.1 * i + 1.1 * sin(17 * t + i)) * Math.pow(sin(Math.PI * t), 0.49),
      3 + 0.36 * sin(8 * t),
    ])
    tube(20, p.slice(0, 16), 0.7, blue)
    tube(20, p.slice(15), 0.7, red)
    for (let j = -2; j <= 2 && i < 3; j++) {
      const [x, y, z] = p[15 + j * 4]
      tube(
        20,
        [
          [x, y, z],
          [x - 0.8, y + 1, z],
          [x, y + 3, z],
        ],
        0.42,
        j < 0 ? blue : red,
      )
    }
  }
  pin(19, [9, 43, 7])
  pin(20, [-12, -43, 4])
}
export default {
  sources: [
    ...references,
    "Kalp duvarı, odacıklar, kapak yaprakları, büyük damarlar ve akciğer içindeki dallar BodyParts3D verilerinden uyarlandı. Dört odacık görünümü bu modelin eğik kesitidir. Kapak hareketleri ve iki dolaşım şematiktir.",
    [
      "OpenStax · Dolaşım yolları",
      "https://openstax.org/books/anatomy-and-physiology/pages/20-5-circulatory-pathways",
    ],
    ["NHLBI · Kalpte kanın izlediği yol", "https://www.nhlbi.nih.gov/health/heart/blood-flow"],
    [
      "OpenStax · Kalbin anatomisi",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy",
    ],
  ],
  parts: [
    [
      1,
      "Üst ana toplardamar",
      "Vena cava superior",
      vessels,
      "Baş, boyun, kollar ve göğsün büyük bölümünden gelen kanı sağ kulakçığa taşır.",
      "Kalbe üstten giren mavi damarı izle.",
    ],
    [
      2,
      "Alt ana toplardamar",
      "Vena cava inferior",
      vessels,
      "Diyaframın altındaki bölgelerden gelen kanı sağ kulakçığa taşır.",
      "İki ana toplardamar aynı odacığa açılır.",
    ],
    [
      3,
      "Aort",
      "Aorta",
      vessels,
      "Sol karıncıktan çıkan kanı büyük dolaşıma dağıtan en geniş atardamardır.",
      "Yayından ayrılan üç büyük dalı bul.",
    ],
    [
      4,
      "Akciğer atardamarı",
      "Truncus pulmonalis",
      vessels,
      "Sağ karıncıktan çıkan ana gövde ikiye ayrılır. Dalları oksijeni az kanı akciğerlere götürür.",
      "Atardamarlar kanı kalpten uzaklaştırır. Bu damarda oksijen azdır.",
    ],
    [
      5,
      "Akciğer toplardamarları",
      "Venae pulmonales",
      vessels,
      "Akciğerlerden dönen oksijence zengin kanı sol kulakçığa getirir.",
      "Modeli arkaya çevirip her iki yandan gelen damarları bul.",
    ],
    [
      6,
      "Sağ kulakçık",
      "Atrium dextrum",
      chambers,
      "Ana toplardamarlarla gelen kan burada toplanır ve sağ karıncığa geçer.",
      "Önden bakarken kişinin sağı senin solunda kalır.",
    ],
    [
      7,
      "Sol kulakçık",
      "Atrium sinistrum",
      chambers,
      "Akciğer toplardamarlarından gelen kanı mitral kapaktan sol karıncığa iletir.",
      "Kesitte sol karıncığın üstündeki küçük boşluğu bul.",
    ],
    [
      8,
      "Sağ karıncık",
      "Ventriculus dexter",
      chambers,
      "Kasıldığında kanı akciğerlere pompalar.",
      "Sol karıncığa göre daha düşük basınç oluşturur.",
    ],
    [
      9,
      "Sol karıncık",
      "Ventriculus sinister",
      chambers,
      "Kanı yüksek basınçla aorta pompalar. Kas duvarı sağ karıncığınkinden kalındır.",
      "Kesitte iki karıncığın dış duvarlarını karşılaştır.",
    ],
    [
      10,
      "Kalp kası",
      "Myocardium",
      muscle,
      "Odacıkları çevreleyen kas tabakası ritmik olarak kasılıp gevşer.",
      "Karıncıklar kasılırken kalbin alt bölümü daralır.",
    ],
    [
      11,
      "Koroner atardamar dalları",
      "Arteriae coronariae",
      coronaries,
      "Aortun başlangıcından ayrılan koroner atardamarların dalları kalp kasına oksijenle besin taşır.",
      "Yüzey boyunca incelerek dallanan kırmızı damarları izle.",
    ],
    [
      12,
      "Kalp toplardamarları",
      "Venae cardiacae",
      coronaries,
      "Kalp kasından dönen kanın büyük bölümünü koroner sinüs yoluyla sağ kulakçığa taşır.",
      "Mavi dalların yüzeydeki kırmızı damarlara nasıl eşlik ettiğini incele.",
    ],
    [
      13,
      "Karıncıklar arası bölme",
      "Septum interventriculare",
      chambers,
      "Sağ ve sol karıncıklardaki kanın birbirine karışmasını önler.",
      "Kalbin ucuna doğru kıvrılan kalın duvarı izle.",
    ],
    [
      14,
      "Üçlü kapakçık",
      "Valva tricuspidalis",
      valves,
      "Sağ karıncık kasılırken kapanır ve kanın sağ kulakçığa dönmesini engeller.",
      "Üç yaprağı birden görmek için kapakçıklara üstten bak.",
    ],
    [
      15,
      "İkili kapakçık",
      "Valva mitralis",
      valves,
      "Sol kulakçık ile sol karıncık arasındaki iki yapraklı kapaktır.",
      "Mitral kapak sol karıncık kasılırken kapanır.",
    ],
    [
      16,
      "Kapakçık iplikleri",
      "Chordae tendineae",
      valves,
      "Kulakçık ile karıncık arasındaki kapakları karıncık içindeki kas çıkıntılarına bağlar.",
      "Kasılma sırasında gerilerek kapak yapraklarının kulakçığa doğru ters dönmesini önler.",
    ],
    [
      17,
      "Akciğer atardamarı kapağı",
      "Valva trunci pulmonalis",
      valves,
      "Sağ karıncık gevşerken kanın akciğer atardamarından geri dönmesini engeller.",
      "Bu yarım ay kapakçığında iplik bulunmaz.",
    ],
    [
      18,
      "Aort kapağı",
      "Valva aortae",
      valves,
      "Sol karıncık gevşerken aorttan karıncığa kan kaçmasını önler.",
      "İki yarım ay kapağının konumunu karşılaştır.",
    ],
    [
      19,
      "Akciğer kılcalları",
      "Vasa capillaria pulmonis",
      circulation,
      "Alveollerin çevresinde kan oksijen alır ve karbondioksit verir.",
      "Akciğerlerden dönen kan daha fazla oksijen taşır.",
    ],
    [
      20,
      "Doku kılcalları",
      "Vasa capillaria",
      circulation,
      "Kan ile dokular arasında gaz, besin ve atık alışverişi gerçekleşir.",
      "Alt ağda oksijen dokulara geçtikçe kanın oksijen içeriği azalır.",
    ],
    [
      21,
      "Kol ve baş atardamarı",
      "Truncus brachiocephalicus",
      vessels,
      "Aort yayından ayrılan ilk büyük daldır. Sağ ortak şah damarı ve sağ köprücük altı atardamarına ayrılır.",
      "Başın sağ yarısına ve sağ kola giden kan aynı kökten çıkar.",
    ],
    [
      22,
      "Sol ortak şah damarı",
      "Arteria carotis communis sinistra",
      vessels,
      "Baş ve boynun sol tarafına kan taşır. Boyunda iç ve dış şah damarlarına ayrılır.",
      "Aort yayındaki üç büyük dalın ortasında yer alır.",
    ],
    [
      23,
      "Sol köprücük altı atardamarı",
      "Arteria subclavia sinistra",
      vessels,
      "Aort yayının üçüncü büyük dalıdır. Sol kola kan götürür. Dalları boyun ve beynin beslenmesine de katılır.",
      "Modeli döndürüp bu damarın yaydan çıktığı yeri bul.",
    ],
    [
      24,
      "Sağ koroner atardamar",
      "Arteria coronaria dextra",
      coronaries,
      "Aortun kökünden çıkar. Sağ kulakçık ile sağ karıncık arasındaki olukta seyreder.",
      "Sağ karıncığa ve kalbin alt yüzüne giden dalları izle.",
    ],
    [
      25,
      "Sirkumfleks dal",
      "Ramus circumflexus",
      coronaries,
      "Sol koroner atardamarın bu dalı sol kulakçık ile sol karıncık arasından arkaya doğru kıvrılır.",
      "Kalbi döndür. Damarın sol kenarı dolaşarak arka yüze ulaştığını görebilirsin.",
    ],
    [
      26,
      "Ön karıncıklar arası dal",
      "Ramus interventricularis anterior",
      coronaries,
      "Sol koroner atardamarın ön yüzde kalbin ucuna doğru uzanan dalıdır. İki karıncığı ayıran bölmenin büyük kısmını besler.",
      "LAD kısaltmasıyla da bilinir. Ön yüzde iki karıncık arasındaki oluğu izle.",
    ],
    [
      27,
      "Koroner sinüs",
      "Sinus coronarius",
      coronaries,
      "Kalp kasından gelen toplardamarların çoğu kalbin arka yüzündeki bu geniş kanalda birleşir. Kanal sağ kulakçığa açılır.",
      "Geniş mavi kanalın iki ucunu takip et.",
    ],
    [
      28,
      "Büyük kalp toplardamarı",
      "Vena cardiaca magna",
      coronaries,
      "Kalbin önünden gelen kanı sol kenarı dolaşarak koroner sinüse iletir.",
      "Sol koroner atardamarın dallarına komşu mavi damarı bul.",
    ],
    [
      29,
      "Orta kalp toplardamarı",
      "Vena cardiaca media",
      coronaries,
      "Kalbin alt yüzünde karıncıklar arasındaki oluk boyunca ilerleyip koroner sinüse açılır.",
      "Kalbin ucuna yakın bölgeden gelen mavi dalları izle.",
    ],
    [
      30,
      "Papiller kaslar",
      "Musculi papillares",
      valves,
      "Karıncık duvarından boşluğa uzanan bu kaslar kasıldıklarında kapakçık ipliklerini gerer.",
      "İpliklerin bir ucunda kapak yaprağını, diğer ucunda papiller kası bul.",
    ],
    [
      31,
      "Sağ akciğer atardamarı",
      "Arteria pulmonalis dextra",
      vessels,
      "Ana gövdeden ayrılıp aortun ve üst ana toplardamarın arkasından sağ akciğere gider.",
      "İki akciğer atardamarının uzunluğunu karşılaştır.",
    ],
    [
      32,
      "Sol akciğer atardamarı",
      "Arteria pulmonalis sinistra",
      vessels,
      "Aort yayının altından sol akciğere doğru ilerler ve daha küçük dallara ayrılır.",
      "Akciğer görünümünde uç dallara kadar takip et.",
    ],
    [
      33,
      "Aort yayı",
      "Arcus aortae",
      vessels,
      "Çıkan aort yukarı, geriye ve sola kıvrılarak inen aortla devam eder.",
      "Yaydan baş, boyun ve kollara uzanan üç ana dal çıkar.",
    ],
    [
      34,
      "Kalbin ucu",
      "Apex cordis",
      muscle,
      "Kalbin öne, aşağıya ve sola yönelen sivri ucunu sol karıncık oluşturur.",
      "Ön karıncıklar arası dalın kalbin ucuna doğru uzandığını gör.",
    ],
    [
      35,
      "İnen aort",
      "Aorta descendens",
      vessels,
      "Aort yayının devamında omurganın önünden aşağı iner. Göğüs ve karın organlarıyla bacaklara giden dalları verir.",
      "Modelde aortun göğüs boşluğundaki bölümü görülüyor.",
    ],
    [
      36,
      "Soluk borusu",
      "Trachea",
      circulation,
      "Havanın akciğerlere ilerlediği kıkırdak destekli kanaldır. Kalbin büyük damarlarının arkasında iki ana bronşa ayrılır.",
      "Soluk borusunun ikiye ayrıldığı yeri bul.",
    ],
    [
      37,
      "Bronş ağacı",
      "Arbor bronchialis",
      circulation,
      "İki ana bronş akciğerlerde giderek incelen hava yollarına ayrılır.",
      "Açık renkli hava yollarıyla yanlarındaki mavi damarların dallanmasını karşılaştır.",
    ],
  ],
  views: [
    {
      name: "Dış yüz",
      hash: "yuzey",
      hint: "Kalbin önünde koroner damarları, üstünde aort yayının üç dalını bul. Atım hareketi yavaşlatıldı.",
      labels: [1, 4, 10, 24, 26, 33, 6, 34, 31, 32],
      eye: [0.11, 0.2, 1],
      motion: "Kalp atışı",
      seconds: 3,
      draw: surface,
    },
    {
      name: "Dört odacık",
      hash: "kesit",
      hint: "Eğik kesitte mavi renk kalbin sağındaki, kırmızı solundaki odacıkları işaretler. Kapak yapraklarını papiller kaslara bağlayan ince iplikleri bul.",
      labels: [6, 7, 8, 9, 14, 15, 13, 16, 30, 10],
      covered: {
        8: [9, 10, 13],
        9: [8, 10, 13],
        13: [8, 9, 10],
        14: [16],
        15: [16],
        16: [14, 15, 30],
        30: [8, 9, 10, 13],
      },
      draw: section,
    },
    {
      name: "Koroner ağ",
      hash: "koroner",
      hint: "Kalp kası kaldırıldığında damarların kalbi nasıl sardığı görülür. Mavi toplardamarları arkadaki koroner sinüse kadar izle.",
      labels: [3, 24, 25, 26, 27, 29, 28, 11],
      draw: coronary,
      eye: [0.57, -0.32, -1],
    },
    {
      name: "Kapakçıklar",
      hash: "kapaklar",
      hint: "Karıncıklar dolarken ikili ve üçlü kapaklar açıktır. Kasılma başlayınca kapanırlar. Basınç yeterince yükseldiğinde yarım ay kapakları açılır.",
      labels: [14, 15, 17, 18],
      draw: valvePlate,
      motion: "Kapak döngüsü",
      seconds: 6,
      eye: [0.08, 0.25, 1],
    },
    {
      name: "Akciğerler",
      hash: "akcigerler",
      hint: "Akciğer dokusu kaldırıldı. Mavi dallar kanı akciğere götürür, kırmızılar kalbe geri getirir. Açık renkli dallar hava taşır.",
      labels: [4, 5, 10, 31, 32, 36, 37, 1],
      draw: chest,
      eye: [-0.14, 0.1, 1],
    },
    {
      name: "Büyük damarlar",
      hash: "damarlar",
      hint: "Kalbe arkadan bakıyorsun. Kas duvarı kaldırıldı. Odacıkların içini dolduran kanın biçimini ve aort yayının üç dalını incele.",
      labels: [1, 2, 5, 6, 7, 9, 21, 22, 23, 35],
      draw: casts,
      eye: [-0.19, 0.06, -1],
    },
    {
      name: "İki dolaşım",
      hash: "dolasim",
      hint: "Üstte akciğer, altta vücut kılcalları var. Şemada noktalar kanın yönünü gösterir. Mavi oksijeni az, kırmızı oksijeni bol kanı temsil eder.",
      labels: [4, 5, 19, 20, 3, 2],
      draw: circuit,
      motion: "Kan akışı",
    },
  ],
}
