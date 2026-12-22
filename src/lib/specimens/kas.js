import { TAU, series, cycle, cylinder, grains } from "./hareket/sekil.js"

const striated = "İskelet kası",
  cardiac = "Kalp kası",
  smooth = "Düz kas"
function nucleus({ ball }, id, x, y, z, g, angle = 0) {
  ball(id, [x, y, z], [5.8, 2.2, 1.6], 0x756093, [0, 0, angle], g)
  ball(id, [x + 1, y, z + 1.1], [1.45, 0.97, 0.76], 0x523660, null, g)
}

function shortening({ animate }, g, amount) {
  animate((t) => {
    const length = 1 - amount * cycle(t)
    g.scale.set(length, 1 / Math.sqrt(length), 1 / Math.sqrt(length))
  })
}

function skeletal(ctx) {
  const { group, ring, tube } = ctx
  const g = group()
  for (const y of [-21, 0, 21]) {
    cylinder(ctx, 1, 0, y, 0, 10, 116, y === 0 ? 0xef9581 : 0xe88575, g)
    for (let i = -8; i <= 8; i++) {
      cylinder(ctx, 2, 6.7 * i, y, 0, 10.075, 3.7, 0xd4695c, g).userData.fiberAxis = 0
      ring(2, [i * 6.7 + 3.35, y, 0], 10, 0.23, 0xa85559, [0, Math.PI / 2, 0], g)
    }
    series(14, (_, u) => {
      const p = (x) => [x, y + 10.03 * Math.sin(TAU * u), 10.03 * Math.cos(TAU * u)]
      tube(1, [p(-58), p(58)], 0.12, 0xf9b095, g)
    })
    const ends = []
    for (const s of [-1, 1]) {
      for (let k = 0; k < 4; k++)
        series(6 * k || 1, (_, u) =>
          ends.push([58 * s, y + 2.68 * k * Math.sin(TAU * u), 2.68 * k * Math.cos(TAU * u), 0.42, 1.21, 1.21]),
        )
    }
    grains(ctx, 4, 0xb95548, ends, g)
    for (const s of [-1, 1]) {
      const a = y * 0.03 + s * 0.36
      nucleus(ctx, 3, s * 32 + y * 0.42, y + 9.8 * Math.sin(a), 9.8 * Math.cos(a), g)
      nucleus(ctx, 3, s * 24 - y * 0.5, y - 3.7, -9, g)
    }
  }
  // Lifin kutu ortası ortadaki lifin içinde kalıyor. İşareti üst lifin iki bandı arasına koy.
  ctx.pin(1, [29, 23.5, 9.7])
  shortening(ctx, g, 0.2)
}

function cardiacTissue(ctx) {
  const { group, tube, ring } = ctx
  const g = group()
  const fibre = (x, y, X, Y) => {
    const f = group(g),
      l = Math.hypot(X - x, Y - y)
    f.position.set((x + X) / 2, (y + Y) / 2, 0)
    f.rotation.z = Math.atan2(Y - y, X - x)
    cylinder(ctx, 5, 0, 0, 0, 6.7, l, 0xcf766f, f)
    for (let i = -l / 2 + 1.5; i < l / 2; i += 3.6) {
      ring(6, [i, 0, 0], 6.57, 0.42, 0xf49b83, [0, Math.PI / 2, 0], f)
    }
    if (l > 32) nucleus(ctx, 7, 0, 0, 6.1, f)
  }
  for (const sign of [-1, 1]) {
    const y = 18 * sign
    fibre(-61, y, -15, y)
    fibre(-15, y, 27, y)
    fibre(27, y, 61, y)
    fibre(-37, y, -16, 0)
    fibre(18, 0, 39, y)
    for (const x of [-15, 27]) {
      cylinder(ctx, 8, x, y, 0, 6.97, 1.45, 0x883947, g)
      const t = series(36, (i, u) => [
        x + (i % 4 < 2 ? 0.9 : -0.9),
        y + 6.95 * Math.sin(u * TAU),
        6.95 * Math.cos(u * TAU),
      ])
      tube(8, [...t, t[0]], 0.58, 0x763748, g)
    }
    for (const s of [-1, 1]) {
      ctx.ball(5, [s * 31, y, 0], [9, 6.9, 6.8], 0xce7064, null, g)
    }
  }
  fibre(-17, 0, 19, 0)
  for (const x of [-16, 18]) ctx.ball(5, [x, 0, 0], [8, 7.3, 6.8], 0xca6c5c, null, g)
  shortening(ctx, g, 0.13)
}

function smoothTissue(ctx) {
  const g = ctx.group()
  for (let row = -2; row <= 2; row++) {
    const y = row * 11
    const angle = 0.08 * Math.cos(row)
    const f = ctx.group(g)
    f.position.set(row % 2 === 0 ? -6 : 7, y, 0)
    f.rotation.z = angle
    ctx.tube(
      9,
      [
        [-54, 1, 0],
        [-31, -1, 0],
        [-5, 0, 0],
        [19, 1, 0],
        [54, -1, 0],
      ],
      [0.15, 3.7, 6.6, 5, 0.15],
      0xe99a85,
      f,
    )
    for (const s of [-1, 1]) {
      series(5, (i) => {
        const a = (i - 2) * 0.63
        ctx.tube(
          11,
          [
            [-51, 0.8, 0.3 * s],
            [-27, -1 + 3.75 * Math.sin(a), s * 3.84 * Math.cos(a)],
            [-5, 6.56 * Math.sin(a), s * 6.56 * Math.cos(a)],
            [21, 1 + 4.87 * Math.sin(a), s * 4.87 * Math.cos(a)],
            [50, -0.8, 0.3 * s],
          ],
          0.18,
          0xc35b55,
          f,
        )
      })
    }
    nucleus(ctx, 10, -5, 0, 6.1, f)
  }
  shortening(ctx, g, 0.24)
}

export default {
  sources: ["Biyotik 2026 · Föy 5, s. 11–13"],
  parts: [
    [
      1,
      "Çizgili kas lifi",
      "Fibra muscularis striata",
      striated,
      "Uzun, silindirik ve çok çekirdekli bir hücredir. Somatik sinir sistemiyle uyarılır.",
      "Aynı doğrultudaki liflerin uçlarına bak. Dallanma görülmez.",
    ],
    [
      2,
      "Enine bantlar",
      "Striae transversae",
      striated,
      "Aktin ve miyozin filamentlerinin düzenli dizilimi açık ve koyu bantlara yol açar.",
      "Kasılmayı başlat. Lif kısalırken komşu çizgiler yakınlaşır.",
    ],
    [
      3,
      "Çevresel çekirdekler",
      "Nuclei peripherici",
      striated,
      "Birçok öncü hücrenin birleşmesiyle oluşan kas lifinin çekirdekleri yüzeye yakın yerleşir.",
      "Mor çekirdeklerin bir lif boyunca farklı yerlerde tekrarlandığını gör.",
    ],
    [
      4,
      "Miyofibril kesitleri",
      "Myofibrillae",
      striated,
      "Kasılmayı sağlayan çok sayıda iplikçik lif boyunca yan yana uzanır.",
      "Uçtan bakınca tek bir kas lifinin içinde onlarca kesit görünür.",
    ],
    [
      5,
      "Dallanmış hücre",
      "Cardiomyocytus",
      cardiac,
      "Kalp kası hücreleri dallanarak bir ağ kurar. Kalbin çalışması istemsizdir.",
      "Dalların üst ve alt sıraları birbirine nasıl bağladığını izle.",
    ],
    [
      6,
      "Enine çizgilenme",
      "Striae transversae",
      cardiac,
      "Kalp kasındaki miyofibriller de sarkomerlere ayrıldığından bantlı görünür.",
      "İnce açık bantlarla kalın ara diskleri karşılaştır.",
    ],
    [
      7,
      "Merkezî çekirdek",
      "Nucleus centralis",
      cardiac,
      "Kalp kası hücresinde genellikle bir, bazen iki çekirdek merkezde yer alır.",
      "Çekirdekler görülebilmeleri için hücre yüzeyine izdüşürülmüştür.",
    ],
    [
      8,
      "İnterkalar disk",
      "Discus intercalaris",
      cardiac,
      "Komşu hücreleri birbirine bağlar. Buradaki kanallar elektriksel uyarının yayılmasına yardım eder.",
      "İki hücrenin birleştiği koyu basamaklı çizgiyi incele.",
    ],
    [
      9,
      "Mekik biçimli hücre",
      "Myocytus levis",
      smooth,
      "İki ucu sivridir. Sindirim kanalı ve kan damarları gibi yapıların duvarında istemsiz çalışır.",
      "Komşu hücrelerin ince uçları birbirinin yanına sokulur.",
    ],
    [
      10,
      "Tek çekirdek",
      "Nucleus",
      smooth,
      "Düz kas hücresinin ortasında uzun, tek bir çekirdek bulunur.",
      "Çekirdek, hücrenin en geniş kısmında gösterilir.",
    ],
    [
      11,
      "Kasılabilir iplikler",
      "Myofilamenta",
      smooth,
      "Aktin ve miyozin sarkomer düzeni kurmaz. Düz kasta enine çizgilenme görülmez.",
      "Temsili iplikleri, çizgili kasın düzenli enine bantlarıyla karşılaştır.",
    ],
  ],
  views: [
    {
      name: "İskelet kası",
      hash: "iskelet",
      labels: [1, 2, 3, 4],
      eye: [0.52, 0.19, 1],
      hint: "Paralel lifleri uçtan incele. Bantlaşma ve çevresel çekirdekler ayırt edicidir.",
      motion: "Liflerin kısalması",
      seconds: 5,
      draw: skeletal,
    },
    {
      name: "Kalp kası",
      hash: "kalp",
      labels: [5, 6, 7, 8],
      eye: [0.11, 0.27, 1],
      hint: "Dallanmış, bantlı hücreler ara disklerle birleşir. Ritmik hareket yavaşlatılmıştır.",
      motion: "Ritmik kasılma",
      seconds: 3,
      draw: cardiacTissue,
    },
    {
      name: "Düz kas",
      hash: "duz",
      labels: [9, 10, 11],
      eye: [0.12, 0.23, 1],
      hint: "İnce uçlu hücrelerin ortasındaki tek çekirdeği bul. Kasılma süreleri temsilîdir.",
      motion: "Yavaş kasılma",
      seconds: 9,
      draw: smoothTissue,
    },
  ],
}
