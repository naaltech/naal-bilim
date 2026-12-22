import { TAU, series, cycle, cylinder, grains } from "./hareket/sekil.js"
import { excitationParts, excitationViews } from "./hareket/uyari.js"

const anatomy = "Kasın yapısı",
  cell = "Kas hücresi",
  unit = "Sarkomer"

function bundle(ctx) {
  const { tube, ring, pin } = ctx
  tube(
    1,
    [
      [-73, 0, 0],
      [-70, 0, 0],
      [-61, 0, 0],
      [-50, 0, 0],
    ],
    [8, 9, 8, 12],
    0xefd7b6,
  )
  tube(
    2,
    [
      [-53, 0, 0],
      [-45, 0, 0],
      [-30, 0, 0],
      [-9, 0, 0],
    ],
    [11, 19, 25, 26],
    0xd98975,
  )
  series(44, (_, u) => {
    const p = (x, r, a) => [x, r * Math.cos(TAU * u + a), r * Math.sin(TAU * u + a)]
    tube(
      2,
      [p(-51, 11, 0), p(-44, 19, 0), p(-29, 24.7, 0.09), p(-9, 25.3, 0.13)],
      [0.5, 1.3, 1.6, 1.5],
      (u * 44) % 2 ? 0xde8673 : 0xc86453,
    )
    tube(1, [p(-72, 8, 0), p(-56, 9, 0), p(-44, 19.3, 0)], [0.48, 0.62, 0.14], 0xf8e7ce)
  })
  const fibres = []
  for (const [y, z] of [[0, 0], ...series(6, (_, u) => [16.5 * Math.cos(u * TAU), 16.5 * Math.sin(u * TAU)])]) {
    const end = y === 0 ? 23 : -8
    cylinder(ctx, 3, (end - 11) / 2, y, z, 8.15, end + 11, 0xecaf95)
    ring(3, [end, y, z], 7.7, 0.45, 0xf8d2b0, [0, Math.PI / 2, 0])
    for (let k = 0; k < 3; k++)
      series(k * 6 || 1, (_, u) => {
        const fy = y + 2.88 * k * Math.cos(u * TAU),
          fz = z + 2.88 * k * Math.sin(u * TAU)
        if (!y && !k) {
          cylinder(ctx, 4, 37, fy, fz, 1.58, 31, 0xdf7367)
          series(18, (i) => ring(4, [24 + i * 1.62, fy, fz], 1.5, 0.13, 0xb75249, [0, Math.PI / 2, 0]))
          cylinder(ctx, 7, 62, fy, fz, 0.76, 21, 0xbb5649)
        } else fibres.push([end + 0.12, fy, fz, 0.6, 1.31, 1.31])
      })
  }
  grains(ctx, 4, 0xbe534b, fibres)
  pin(3, [11, 7, 0])
  pin(4, [40, 1, 0])
}

function fibre(ctx) {
  const { ring, tube, ball, pin } = ctx
  cylinder(ctx, 5, -24, 0, 0, 21, 72, 0xf3c2a0)
  cylinder(ctx, 6, -23, 0, 0, 20.4, 73, 0xeea88a)
  for (let x = -60; x <= 12; x += 4) ring(5, [x, 0, 0], 20.9, 0.31, 0xd98677, [0, Math.PI / 2, 0])
  for (let k = 0; k < 4; k++)
    series(k * 6 || 1, (_, u) => {
      const y = 5.55 * k * Math.sin(TAU * u),
        z = 5.55 * k * Math.cos(TAU * u),
        end = k ? 15 : 60
      cylinder(ctx, 7, (end + 12) / 2, y, z, 2.55, end - 12, 0xd9695a)
      if (k === 0)
        series(5, (i) => {
          const x = 17 + 9.5 * i
          cylinder(ctx, 11, x, 0, 0, 2.69, 6, 0xa74946)
          ring(10, [x + 4.75, 0, 0], 2.52, 0.29, 0x80507e, [0, Math.PI / 2, 0])
        })
    })
  series(6, (i, u) => {
    const a = u * TAU + 0.42
    ball(8, [-47 + (i % 3) * 18, 21 * Math.sin(a), 21 * Math.cos(a)], [6, 1.6, 1.6], 0x755479)
  })
  series(4, (i) => {
    const path = series(24, (j, u) => [
      17 + j * 0.64,
      (3.3 + i * 0.45) * Math.cos(TAU * u * 3 + i),
      (3.3 + i * 0.45) * Math.sin(TAU * u * 3 + i),
    ])
    tube(9, path, 0.42, 0x72a59e)
  })
  pin(6, [13.5, 12, 13])
  pin(7, [38, 0, 2])
}

function filaments(ctx) {
  const { group, box, tube, animate } = ctx
  for (const s of [-1, 1]) {
    const g = group()
    box(10, [0, 0, 0], [2.2, 48, 15], 0x79517f, null, g)
    series(8, (i) =>
      tube(
        10,
        [
          [0, -23 + 6 * i, 7],
          [s * 1.4, -20 + 6 * i, 7],
          [0, -17 + 6 * i, 7],
        ],
        0.69,
        0xba7b99,
        g,
      ),
    )
    const beads = []
    for (const y of [-20, 0, 20])
      for (const z of [-5, 5]) {
        for (const offset of [-1, 1]) {
          series(22, (i, u) => {
            const a = TAU * 3 * u
            beads.push([
              -s * (1 + i * 1.97),
              y + offset * 0.84 * Math.sin(a),
              z + offset * 0.84 * Math.cos(a),
              1.26,
            ])
          })
        }
        tube(
          12,
          series(38, (_, u) => [
            -s * (0.8 + 43 * u),
            y + 1.58 * Math.cos(u * TAU * 3),
            z + 1.58 * Math.sin(u * TAU * 3),
          ]),
          0.29,
          0x48698a,
          g,
        )
      }
    grains(ctx, 12, 0x66aab8, beads, g)
    const ivory = box(14, [0, 28, 0], [1, 1.8, 4], 0xeeb782)
    animate((t) => {
      const x = 59 - 11 * cycle(t)
      g.position.x = s * x
      ivory.scale.x = x - 35
      ivory.position.x = (s * (x + 35)) / 2
    })
  }
  const h = box(15, [0, -28, 0], [1, 1.8, 4], 0x966483)
  animate((t) => (h.scale.x = 33 - 22 * cycle(t)))
  box(16, [0, 28, 0], [70, 1.8, 4], 0xc56a50)
  box(17, [0, 0, 0], [1.2, 29, 13], 0xe3b98a)
  const heads = []
  for (const y of [-10, 10])
    for (const z of [-5, 5]) {
      cylinder(ctx, 11, 0, y, z, 2.5, 70, 0xcb6855)
      for (const s of [-1, 1])
        for (const d of [-1, 1]) {
          series(7, (i) => {
            const x = (8 + i * 4) * s
            const g = group()
            g.position.set(x, y + d * 2, z)
            tube(
              13,
              [
                [0, 0, 0],
                [s * 0.4, d * 3, 0],
                [s * 1.7, d * 5, 0],
              ],
              0.76,
              0xc66a50,
              g,
            )
            heads.push(g)
          })
        }
    }
  for (const g of heads)
    ctx.ball(
      13,
      [g.position.x > 0 ? 1.7 : -1.7, Math.sign(g.position.y - Math.sign(g.position.y) * 10) * 5.1, 0],
      [1.35, 1.82, 1.2],
      0xe89854,
      null,
      g,
    )
  animate((t) => {
    for (const g of heads) {
      const s = Math.sign(g.position.x),
        d = Math.sign(Math.abs(g.position.y) - 10) * Math.sign(g.position.y)
      g.rotation.z =
        s * d * (Math.abs(g.position.x) > 16 - 11 * cycle(t) ? 0.3 + 0.5 * Math.sin(TAU * 3 * t) : -0.53)
    }
  })
}
export default {
  sources: [
    "Biyotik 2026 · Föy 5, s. 11–13 · Föy 6, s. 2–6",
    [
      "OpenStax · Kas lifinin kasılması ve gevşemesi",
      "https://openstax.org/books/anatomy-and-physiology/pages/10-3-muscle-fiber-contraction-and-relaxation",
    ],
    [
      "OpenStax · Kas geriliminin sinirsel denetimi",
      "https://openstax.org/books/anatomy-and-physiology/pages/10-4-nervous-system-control-of-muscle-tension",
    ],
  ],
  parts: [
    [
      1,
      "Tendon",
      "Tendo",
      anatomy,
      "Kasın çekme kuvvetini kemiğe ileten bağ dokusudur.",
      "Açık renkli liflerin kasın ucunda bir araya gelişini izle.",
    ],
    [
      2,
      "İskelet kası",
      "Musculus skeletalis",
      anatomy,
      "Bağ dokusuyla sarılı kas demetlerinden oluşan organdır.",
      "Kesitte yan yana duran demetleri say.",
    ],
    [
      3,
      "Kas demeti",
      "Fasciculus muscularis",
      anatomy,
      "Birçok kas lifini aynı kılıf içinde toplar.",
      "Dışarı uzatılan demetin kesitindeki her küçük daire bir kas lifidir.",
    ],
    [
      4,
      "Kas lifi",
      "Fibra muscularis",
      anatomy,
      "Tek bir uzun, çok çekirdekli iskelet kası hücresidir.",
      "İçinden çıkan ince miyofibrili takip et.",
    ],
    [
      5,
      "Sarkolemma",
      "Sarcolemma",
      cell,
      "Kas hücresinin zarıdır. Elektriksel uyarı zar boyunca yayılır.",
      "Zarı, hemen altında uzanan çekirdeklerden ayırt et.",
    ],
    [
      6,
      "Sarkoplazma",
      "Sarcoplasma",
      cell,
      "Kas hücresinin sitoplazmasıdır. Miyofibrillerin arasını doldurur.",
      "Kesitte küçük demetler arasındaki açık renkli alanları ara.",
    ],
    [
      7,
      "Miyofibril",
      "Myofibrilla",
      cell,
      "İçinde uç uca dizilmiş sarkomerler bulunan kasılabilir iplikçiktir.",
      "İki komşu mor Z çizgisi arasında bir sarkomer bulunur.",
    ],
    [
      8,
      "Çekirdek",
      "Nucleus",
      cell,
      "İskelet kası lifinde çok sayıda çekirdek zarın hemen altında yer alır.",
      "Lifi döndürerek çevresine dağılmış mor çekirdekleri bul.",
    ],
    [
      9,
      "Sarkoplazmik retikulum",
      "Reticulum sarcoplasmaticum",
      cell,
      "Kalsiyum iyonlarını depolar. Uyarıyla salınan kalsiyum kasılmayı başlatır.",
      "Yeşil ağ, miyofibrili çevreleyen zar sisteminin küçük bir bölümünü gösterir.",
    ],
    [
      10,
      "Z çizgisi",
      "Discus Z",
      unit,
      "Sarkomerin sınırıdır. İnce filamentler bu diske tutunur.",
      "Kasılmada karşılıklı iki mor disk birbirine yaklaşır.",
    ],
    [
      11,
      "Miyozin",
      "Myosinum",
      unit,
      "Kalın filamentin temel proteinidir. Başları aktinle etkileşerek kuvvet üretir.",
      "Kasılma boyunca kalın filamentin boyu değişmez.",
    ],
    [
      12,
      "Aktin",
      "Actinum",
      unit,
      "İnce filamentin ana proteinidir. Z çizgisinden sarkomerin ortasına uzanır.",
      "Mavi ipliklerin boyunu koruyarak merkeze kaymasını izle.",
    ],
    [
      13,
      "Miyozin başı",
      "Caput myosini",
      unit,
      "Aktine tutunup eğilerek ince filamenti çeker. ATP bağlanınca aktini bırakır.",
      "Sarı uçların temsili hareketi birçok çapraz köprünün etkisini gösterir.",
    ],
    [
      14,
      "I bandı",
      "Stria isotropica",
      unit,
      "Yalnız ince filamentlerin bulunduğu açık banttır. Ortasından Z çizgisi geçer.",
      "Üstteki açık renkli çubuklar iki komşu I bandının birer yarısını gösterir.",
    ],
    [
      15,
      "H bölgesi",
      "Zona H",
      unit,
      "A bandının ortasında ince filamentlerin ulaşmadığı alandır.",
      "Alttaki mor çubuk daralırken aktinler merkeze yaklaşır.",
    ],
    [
      16,
      "A bandı",
      "Stria anisotropica",
      unit,
      "Kalın filamentlerin tüm boyuna karşılık gelir. İnce filamentlerle örtüşen kısımları da içerir.",
      "Üstteki kırmızı çubuğun uzunluğu kasılma boyunca sabittir.",
    ],
    [
      17,
      "M çizgisi",
      "Linea M",
      unit,
      "Sarkomerin ortasında kalın filamentlerin düzenini koruyan bağlantı bölgesidir.",
      "İki taraftan yaklaşan aktinlerin uçları arasında kalır.",
    ],
    ...excitationParts,
  ],
  views: [
    {
      name: "Kas demeti",
      hash: "demet",
      hint: "Kası kesit yüzünden incele. Ortadan uzanan demetten tek bir kas lifi, ondan da bir miyofibril çıkarıldı.",
      labels: [1, 2, 3, 4, 7],
      eye: [0.65, 0.21, 1],
      draw: bundle,
    },
    {
      name: "Kas lifi",
      hash: "lif",
      hint: "Tek bir hücre büyütüldü. Dışarı uzanan miyofibrilde iki mor çizgi arasını izle.",
      labels: [5, 6, 7, 8, 9, 10],
      eye: [0.67, 0.18, 1],
      draw: fibre,
    },
    {
      name: "Sarkomer",
      hash: "sarkomer",
      hint: "İki Z çizgisi arasındaki birim kısalırken aktin ve miyozin kendi boyunu korur. Renkli çubuklar bant genişliklerini gösterir.",
      labels: [10, 11, 12, 13, 14, 15, 16, 17],
      eye: [0.11, 0.16, 1],
      motion: "Kasılma ve gevşeme",
      seconds: 7,
      draw: filaments,
    },
    ...excitationViews,
  ],
}
