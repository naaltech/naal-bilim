import { TAU, cycle, series, random, grains } from "./hareket/sekil.js"

const tissue = "Doku bileşenleri",
  network = "Kıkırdak çeşitleri"

function cartilage(ctx, kind) {
  const { box, ball, tube, animate } = ctx,
    rand = random(304 + kind)
  const tone = [0x9fced3, 0xedb185, 0xe4a297][kind]
  const g = ctx.group()
  box(kind + 1, [0, 0, 0], [105, 59, 26], tone, null, g)
  // Doku yüzeyinin hemen altında kalan lakünler kesit düzleminde açığa çıkar.
  const dots = []
  function lacuna(x, y, z, size, angle, n, side) {
    const f = ctx.group(g)
    f.position.set(x, y, z)
    f.rotation.z = angle
    f.rotation.y = side
    f.scale.setScalar(size)
    const wide = n * 3.1 + 1.4
    ball(4, [0, 0, 0], [wide, 4.7, 2.4], 0x955e78, null, f)
    ball(4, [0, 0, 0.55], [wide - 0.44, 4.16, 2.27], 0xd3c4df, null, f)
    series(n, (i) => {
      const p = 6.1 * (i - (n - 1) * 0.5)
      ball(5, [p, 0, 1.54], [2.98, 3.67, 2.31], 0x7d96bf, [0, 0, 0.26], f)
      ball(6, [p + 0.15, -0.4, 3.2], [1.43, 1.83, 0.88], 0x594578, null, f)
    })
  }
  if (kind < 2) {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        lacuna(
          -36 + i * 24 + 4 * (rand() - 0.5),
          -21 + j * 13 + 4 * (rand() - 0.5),
          12.15,
          0.8 + rand() * 0.37,
          (rand() - 0.5) * 1.26,
          1 + Math.round(rand() * (kind + 1)),
          0,
        )
      }
    for (const side of [-1, 1]) {
      series(5, (i) =>
        lacuna(51.65 * side, i * 11 - 22, 0, 0.84, rand() * 0.66, 1 + (i % 2), (side * Math.PI) / 2),
      )
      series(5, (i) =>
        tube(
          7,
          series(10, (j, _u) => [-52 + j * 11.55, 29.53 + 0.38 * Math.sin(j + i), -10 + i * 4.9 + rand() * 1.7]),
          1.7,
          0xebc7a1,
          g,
        ),
      )
    }
    box(7, [0, 30.13, 0], [104, 2.5, 25], 0xfad5b1, null, g)
    tube(
      8,
      [
        [-44, 32, 11],
        [-12, 32, 7],
        [6, 32, 11],
        [39, 32, 9],
      ],
      [1.3, 1.1, 0.92, 0.79],
      0xc55247,
      g,
    )
    series(7, (i) => {
      const x = i * 11 - 39
      tube(
        8,
        [
          [x, 32, 9],
          [x + 3, 32, 3],
          [x + 1, 32, -4],
          [x + 5, 32, -11],
        ],
        [0.74, 0.57, 0.41, 0.29],
        0xb05058,
        g,
      )
    })
    series(12, (i) => {
      const dot = ball(9, [0, 0, 0], 0.84, 0xffe59a, null, g)
      animate((t) => {
        const a = (t + i * 0.417) % 1
        dot.position.set(-44 + i * 8 + Math.sin(a * TAU + i) * 2, 31 - a * 39, 13.7 + Math.sin(a * 3 + i) * 0.27)
        dot.scale.setScalar(0.99 * Math.sin(a * Math.PI) + 0.001)
      })
    })
  } else {
    for (const y of [-16, 0, 16])
      series(4, (i) => lacuna(-40 + i * 25 + 6 * rand(), y, 12.7, 0.78 + rand() * 0.15, 0.12, 1 + (i % 2), 0))
  }
  if (kind === 1) {
    series(25, (i) => {
      const a = series(18, (j, _u) => [
        -51 + j * 6,
        -25 + 2 * i + 2.6 * Math.sin(0.92 * j + i) + 2.2 * rand(),
        13.14 + rand() * 0.36,
      ])
      tube(10, a, 0.33, 0x9b553c, g)
      const [x, y, z] = a[3 + (i % 9)]
      tube(
        10,
        [
          [x, y, z],
          [x + 2, y - 2, z],
          [x + 1, y - 4, z],
          [x + 6, y - 5, z],
        ],
        0.2,
        0xb26345,
        g,
      )
    })
  } else if (kind === 2) {
    for (let i = 0; i < 4; i++)
      series(7, (j) => {
        const phase = rand()
        const a = series(21, (k) => [
          -50 + 5 * k,
          i * 15.1 - 26.3 + 1.2 * j + 1.6 * Math.sin(k * 0.76 + phase),
          13.2 + phase,
        ])
        tube(11, a, 0.66, j % 2 ? 0xfac8a5 : 0xc67d71, g)
      })
    animate((t) => {
      const k = 1 + 0.11 * cycle(t)
      g.scale.set(k, 1 / Math.sqrt(k), 1 / Math.sqrt(k))
    })
  }
  series(210, () => dots.push([-49 + rand() * 98, -27 + rand() * 54, 13, 0.2 + rand() * 0.22]))
  grains(ctx, kind + 1, kind ? 0xc7827a : 0x7fb4c8, dots, g, 6)
  series(12, (i) =>
    lacuna((i % 4) * 25 - 37, Math.floor(i / 4) * 17 - 17, -12.5, 0.93, 0.35 * rand(), 1 + (i % 2), Math.PI),
  )
}

export default {
  sources: ["Biyotik 2026 · Föy 5, s. 7–8"],
  parts: [
    [
      1,
      "Hiyalin kıkırdak",
      "Cartilago hyalina",
      network,
      "Camsı görünen ara maddesi ince kollajen lifler içerir. Basınca dayanır.",
      "Soluk borusundaki halkalar hiyalindir. Örnekteki gibi zarlı bölgelerin aksine eklem kıkırdağında zar bulunmaz.",
    ],
    [
      2,
      "Elastik kıkırdak",
      "Cartilago elastica",
      network,
      "Elastik lifleri sayesinde bükülüp eski biçimine dönebilir.",
      "Kulak kepçesi ve gırtlak kapağı bu tür kıkırdak içerir.",
    ],
    [
      3,
      "Fibröz kıkırdak",
      "Fibrocartilago",
      network,
      "Kollajen demetlerinin bolluğu basınca ve çekmeye karşı direnç sağlar.",
      "Diz menisküslerinde ve omurlar arası disklerin dış halkasında bulunur.",
    ],
    [
      4,
      "Lakün",
      "Lacuna cartilaginea",
      tissue,
      "Ara madde içinde kıkırdak hücresinin yerleştiği küçük boşluktur.",
      "Kesitte hücreleri çevreleyen açık halkaları ara.",
    ],
    [
      5,
      "Kondrosit",
      "Chondrocytus",
      tissue,
      "Kondrin adı verilen hücreler arası maddeyi üreten ve koruyan kıkırdak hücresidir.",
      "Birbirine yakın hücre grupları aynı hücrenin bölünmesiyle oluşabilir.",
    ],
    [
      6,
      "Çekirdek",
      "Nucleus",
      tissue,
      "Kondrositin genetik bilgisinin büyük bölümünü taşır.",
      "Her hücrenin içindeki koyu mor bölgeyi bul.",
    ],
    [
      7,
      "Kıkırdak zarı",
      "Perichondrium",
      tissue,
      "Bazı kıkırdakları dışarıdan saran damarlı bağ dokusudur. Fibröz kıkırdakta bulunmaz.",
      "Üst yüzeyde uzanan liflerle içteki kıkırdak dokuyu karşılaştır.",
    ],
    [
      8,
      "Kılcal damar",
      "Vas capillare",
      tissue,
      "Damarlar zar içinde uzanır. Kıkırdak dokunun içinde damar yoktur.",
      "Dokuya yukarıdan bakınca damarların yalnız dış tabakada dallandığını görebilirsin.",
    ],
    [
      9,
      "Difüzyonla beslenme",
      "Diffusio",
      tissue,
      "Oksijen ve besinler hücrelere ara madde içinden difüzyonla ulaşır. Doku yavaş onarılır.",
      "Sarı noktalar net madde geçişinin yönünü gösterir.",
    ],
    [
      10,
      "Elastik lifler",
      "Fibrae elasticae",
      network,
      "Elastik kıkırdağın esnekliğine katkı veren ince, dallanmış liflerdir.",
      "Hücrelerin arasındaki kahverengi ağı takip et.",
    ],
    [
      11,
      "Kollajen demetleri",
      "Fasciculi collageni",
      network,
      "Fibröz kıkırdakta kalın demetler hâlinde düzenlenir. Aralarında az sayıda hücre bulunur.",
      "Paralel demetlerin yönü boyunca uygulanan çekmeyi incele. Şekil değişimi abartılıdır.",
    ],
  ],
  views: ["Hiyalin", "Elastik", "Fibröz"].map((name, k) => ({
    name,
    hash: ["hiyalin", "elastik", "fibroz"][k],
    eye: [0.42, 0.51, 1],
    labels: [
      [1, 4, 5, 6, 7, 8, 9],
      [2, 4, 5, 8, 10],
      [3, 4, 5, 6, 11],
    ][k],
    hint: [
      "Zarlı bir hiyalin kıkırdak kesiti. Damarlar zarın içinde kalır, besinler ara maddeden geçer.",
      "Elastik liflerin kondrositlerin arasında oluşturduğu ince ağı izle.",
      "Sıralar hâlindeki hücreleri ve aralarındaki kalın kollajen demetlerini karşılaştır.",
    ][k],
    motion: k === 2 ? "Çekme" : "Difüzyon",
    seconds: 6,
    draw: (ctx) => cartilage(ctx, k),
  })),
}
