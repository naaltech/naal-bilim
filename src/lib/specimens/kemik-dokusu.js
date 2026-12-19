import * as T from "three"
import { TAU, series, grains, random } from "./hareket/sekil.js"

const tissue = "Sıkı kemik doku",
  vessels = "Damar ağı",
  cells = "Kemik hücreleri"
const tones = [0xf1cd9e, 0xe9b483, 0xeac092, 0xd9a373]
function shell(ctx, id, x, z, inner, outer, bottom, top, start, sweep, color, parent) {
  const s = new T.Shape()
  s.absarc(0, 0, outer, start, start + sweep, false)
  s.absarc(0, 0, inner, start + sweep, start, true)
  s.closePath()
  const geom = new T.ExtrudeGeometry(s, { depth: top - bottom, bevelEnabled: false, curveSegments: 48 })
  return ctx.mesh(id, geom.rotateX(-Math.PI / 2).translate(x, bottom, z), color, parent)
}

function osteons(ctx, single = false) {
  const { ball, tube, animate, pin } = ctx
  const centers = single ? [0] : [-29, 0, 29]
  for (const x of centers) {
    const f = single ? 2.55 : 1
    const base = x === 0 ? -37 : -39
    const sweep = x === 0 ? TAU * 0.74 : TAU * 0.99995
    const start = -0.56
    for (let k = 0; k < 6; k++) {
      const r = (3.2 + k * 1.81) * f,
        h = 29 - (x ? 0 : k * 2.8)
      shell(ctx, x === 0 ? 2 : 1, x, 0, r, r + 1.81 * f, base, h, start, sweep, tones[k % 4])
      const n = Math.ceil(((r / f) * sweep) / 2.7)
      grains(
        ctx,
        9,
        0x704c59,
        series(n, (_, u) => {
          const a = start + (u + 0.04) * sweep
          return [
            x + (r + 0.84 * f) * Math.cos(a),
            h,
            -(r + 0.84 * f) * Math.sin(a),
            0.51 * f,
            0.18 * f,
            0.37 * f,
          ]
        }),
      )
      if (x === 0)
        for (const a of [start, start + sweep]) {
          const cells = series(5, (i) => [
            (r + 0.84 * f) * Math.cos(a),
            h - 5 - i * 9,
            -(r + 0.84 * f) * Math.sin(a),
            0.58 * f,
            0.91 * f,
            0.58 * f,
          ])
          grains(ctx, 9, 0x774f62, cells)
        }
    }
    shell(ctx, 3, x, 0, 2.81 * f, 3.18 * f, base, 32, start, sweep, 0xc48865)
    for (const [id, dx, color] of [
      [5, -1.13, 0xc34542],
      [6, 1.13, 0x517cab],
      [7, 0, 0xecc050],
    ]) {
      const px = x + dx * f,
        pz = (id === 7 ? -1.56 : 0.4) * f
      tube(
        id,
        [
          [px, base - 2, pz],
          [px, 34, pz],
          [px + dx * 1.2, 41, pz + 1],
        ],
        (id === 7 ? 0.56 : 0.96) * f,
        color,
      )
      if (single && id !== 7)
        series(4, (i) => {
          const dot = ball(id, [px, 0, pz], f * 0.42, id === 5 ? 0xf49470 : 0x9cd0e5)
          animate((t) => {
            dot.position.set(px, (id === 5 ? 1 : -1) * (78 * ((t + i / 4) % 1) - 40), pz + 0.93 * f)
          })
        })
    }
  }
  if (!single) {
    const bridge = [
      [-29, -8, 0],
      [-21, -8, 10],
      [-14, -11, 14],
      [0, -10, 2],
      [14, -6, 14],
      [29, -8, 9],
      [29, -8, 0],
    ]
    for (const s of [-1, 1])
      tube(
        4,
        bridge.map(([x, y, z]) => [x, y + 2.3 * s, z]),
        1.51,
        0xe9bc88,
      )
    tube(
      5,
      bridge.map(([x, y, z]) => [x - 1, y + 0.9, z + 0.83]),
      0.9,
      0xbf4845,
    )
    tube(
      6,
      bridge.map(([x, y, z]) => [x + 1, y - 0.88, z + 0.84]),
      0.8,
      0x517eb2,
    )
    ctx.box(8, [0, -5, -15], [87, 68, 3], 0xeac5b1)
    for (let i = 0; i < 14; i++)
      tube(
        8,
        [
          [-42, -35 + 4.6 * i, -16.64],
          [42, -34 + 4.6 * i, -16.64],
        ],
        0.29,
        0xc88b72,
      )
    pin(4, [12, -6, 14])
  }
  pin(3, [0, 31, -2.9])
  pin(2, [0, 15, 11])
}

function section(ctx) {
  const { tube, ball, pin } = ctx
  const rand = random(16)
  // Eş merkezli lameller ve komşu lakünleri birleştiren ince kanalcıklar.
  const cells = []
  for (let k = 0; k < 4; k++) {
    const radius = 11 + k * 10
    shell(ctx, 12, 0, 0, radius, radius + 9.96, -8, 0, 0, TAU * 0.99998, tones[k])
    const n = k * 5 + 8
    const row = []
    series(n, (_i, u) => {
      const a = (u + 0.04 * rand()) * TAU
      const x = (radius + 5) * Math.cos(a),
        z = (radius + 5) * Math.sin(a)
      row.push([x, 0.36, z])
      ball(13, [x, 0.1, z], [2.15, 0.68, 4.25], 0x954e45, [0, -a, 0])
      ball(9, [x, 0.72, z], [1.67, 1.04, 3.71], 0x7ab2c2, [0, -a, 0])
      ball(14, [x, 1.46, z], [0.92, 0.79, 1.76], 0x555b88, [0, -a, 0])
      if (k) {
        const target = cells[k - 1][Math.round(u * (n - 5)) % (n - 5)]
        const path = [[x, 0.36, z], [(x + target[0]) * 0.5 + 0.7, 0.38, (z + target[2]) * 0.5 - 0.68], target]
        tube(15, path, 0.36, 0x6390a7)
      } else
        tube(
          15,
          [
            [x, 0.34, z],
            [x * 0.64, 0.19, z * 0.64],
          ],
          0.38,
          0x6892a6,
        )
    })
    cells.push(row)
    row.forEach((p, i) => tube(15, [p, row[(i + 1) % n]], 0.26, 0xa4887c))
  }
  for (const [id, x, z, r, c] of [
    [5, -4, 1, 4, 0xc74746],
    [6, 4, 1, 3.7, 0x476993],
    [7, 0, -6, 2.8, 0xf0bc49],
  ]) {
    tube(
      id,
      [
        [x, -13, z],
        [x, 4, z],
      ],
      r,
      c,
    )
  }
  series(24, (_, u) => {
    const a = u * TAU
    if (Math.abs(a - 1.5) < 0.35) return
    const p = [52.3 * Math.cos(a), -0.56, 52.3 * Math.sin(a)]
    ball(10, p, [3, 4.4, 6.42], 0x80bbce, [0, -a, 0])
    ball(10, [p[0], 3.25, p[2]], [1.47, 0.81, 2.6], 0x556789, [0, -a, 0])
  })
  const clast = ctx.group()
  ball(11, [5, 1, 51], [15, 5, 5.2], 0xcd7551, null, clast)
  for (let i = 0; i < 5; i++)
    ball(11, [5 * i - 5, 5 - Math.abs(i - 2) * 0.66, 51], [1.92, 1.56, 2.24], 0x893e54, null, clast)
  series(15, (i) => ball(11, [1.45 * i - 5, -2, 47.18], [0.77, 3.4, 1.9], 0xca6d49, null, clast))
  pin(9, [16, 0.6, 0])
  pin(14, [-16, 2, 0])
  pin(13, [0, 0, -16])
}
export default {
  sources: ["Biyotik 2026 · Föy 5, s. 2–3"],
  parts: [
    [
      1,
      "Osteon",
      "Osteon",
      tissue,
      "Sıkı kemikte bir merkez kanalını kuşatan halkalı yapısal birimdir.",
      "Yan yana uzanan silindirleri üstten incele.",
    ],
    [
      2,
      "Kemik lamelleri",
      "Lamellae osseae",
      tissue,
      "Mineralleşmiş ara maddenin iç içe geçmiş tabakalarıdır.",
      "Ortadaki osteonun katları ayırt edilebilmeleri için kademeli kesildi.",
    ],
    [
      3,
      "Havers kanalı",
      "Canalis centralis",
      vessels,
      "Osteonun merkezinde damar ve sinir taşıyan uzunlamasına kanaldır.",
      "En içteki ince kahverengi duvarı takip et.",
    ],
    [
      4,
      "Volkmann kanalı",
      "Canalis perforans",
      vessels,
      "Komşu Havers kanallarını enine ya da eğik bir yolla birbirine bağlar.",
      "Önde açılmış kanalı izleyerek bir osteondan diğerine geç.",
    ],
    [
      5,
      "Atardamar dalı",
      "Arteriola",
      vessels,
      "Kemik dokusuna oksijen ve besin sağlayan küçük damardır.",
      "Kırmızı damarın merkez kanalından geçtiğini gör.",
    ],
    [
      6,
      "Toplardamar dalı",
      "Venula",
      vessels,
      "Kılcal damarlardan gelen kanı toplar ve dokudan uzaklaştırır.",
      "Mavi ve kırmızı damarlarda net akış yönlerini karşılaştır.",
    ],
    [
      7,
      "Sinir lifi",
      "Fibra nervosa",
      vessels,
      "Kemik içindeki kanallarda damarlarla birlikte sinir lifleri de ilerler.",
      "Damarlar arasındaki ince sarı lifi bul.",
    ],
    [
      8,
      "Periost",
      "Periosteum",
      tissue,
      "Kemiğin enine büyümesine ve onarımına katılan damarlı bağ dokusu zarıdır.",
      "Modeli arkaya çevirerek dokunun dış yüzünü incele.",
    ],
    [
      9,
      "Osteosit",
      "Osteocytus",
      cells,
      "Kemik ara maddesi içinde yaşayan olgun kemik hücresidir.",
      "Enine kesitte uzantıları aracılığıyla kurduğu bağlantıları izle.",
    ],
    [
      10,
      "Osteoblast",
      "Osteoblastus",
      cells,
      "Kemik yüzeyinde yeni organik ara madde üretir.",
      "Çevre boyunca sıralanmış açık mavi hücrelerdir.",
    ],
    [
      11,
      "Osteoklast",
      "Osteoclastus",
      cells,
      "Kemik ara maddesini parçalayan çok çekirdekli hücredir. Kemik yenilenmesine katılır.",
      "Turuncu hücrenin yüzeyindeki çok sayıda çekirdeği bul.",
    ],
    [
      12,
      "Osein",
      "Matrix ossea",
      tissue,
      "Kemiğin hücreler arası maddesidir. Kollajen lifler esnekliğe, mineral tuzlar sertliğe katkı sağlar.",
      "Osteositlerin arasını dolduran halkalı zemini incele.",
    ],
    [
      13,
      "Lakün",
      "Lacuna ossea",
      cells,
      "Sert ara maddede osteositin bulunduğu küçük boşluktur.",
      "Mavi hücrenin çevresindeki koyu sınır lakünü gösterir.",
    ],
    [
      14,
      "Çekirdek",
      "Nucleus",
      cells,
      "Osteositin genetik bilgisinin büyük bölümünü barındırır.",
      "Osteositlerin içinde koyu mor görünür.",
    ],
    [
      15,
      "Kanalcık",
      "Canaliculus osseus",
      cells,
      "İnce kanalcıklar içinde uzanan osteosit çıkıntıları madde alışverişine yardım eder.",
      "Komşu iki lakün arasındaki çizgiyi izle.",
    ],
  ],
  views: [
    {
      name: "Sıkı kemik",
      hash: "siki",
      labels: [1, 2, 3, 4, 5, 6, 8],
      eye: [0.39, 0.5, 1],
      hint: "Üç osteonun birbiriyle bağlantısını izle. Öndeki açık geçit Volkmann kanalını gösterir.",
      draw: (ctx) => osteons(ctx),
    },
    {
      name: "Osteon",
      hash: "osteon",
      labels: [2, 3, 5, 6, 7, 9],
      eye: [0.26, 0.79, 1],
      hint: "Açılan katmanların merkezinde damarlar ve bir sinir lifi uzanır.",
      motion: "Kan akışı",
      seconds: 6,
      draw: (ctx) => osteons(ctx, true),
    },
    {
      name: "Hücreler",
      hash: "hucreler",
      labels: [9, 10, 11, 12, 13, 14, 15],
      eye: [0.14, 3.7, 1],
      hint: "Enine kesitte yüzeydeki hücreleri, derindeki osteositleri ve ince kanalcıkları bul.",
      draw: section,
    },
  ],
}
