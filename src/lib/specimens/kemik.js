import { references, readAtlas } from "./hareket/atlas.js"
import { grains, random, series } from "./hareket/sekil.js"

const model = await readAtlas(new URL("./hareket/uyluk.bin", import.meta.url))
const outside = "Dış yapı",
  inside = "Boyuna kesit",
  growth = "Büyüme ve beslenme"

function femur(ctx, view) {
  const { group, ball, tube, animate, pin } = ctx
  const root = group()
  const scale = view === 2 ? 1 : 0.316
  root.scale.setScalar(scale)
  const place = (key, id, tone) => {
    for (const { geometry, center } of model.get(key)) {
      if (view === 2 && center.y < 0) continue
      ctx.mesh(id, geometry, tone, root)
    }
  }
  if (view === 0) {
    place(1, 1, 0xf0c890)
    place(2, 2, 0xf6d9ac)
    place(3, 3, 0xf0c890)
    place(11, 4, 0x8cbfcc)
    place(12, 4, 0x8cbfcc)
    const coat = group(root)
    tube(
      5,
      [
        [-18, -156, 0],
        [-13, -126, 0],
        [-7, -82, 0],
        [0, -34, 0],
        [6, 14, 0],
        [10, 60, 0],
        [16, 112, 0],
      ],
      [18.9, 18.1, 16.7, 15.6, 15, 15.33, 16.34],
      0xe6b28c,
      coat,
    )
    series(9, (i) =>
      tube(
        5,
        [
          [i - 20, -121, 15],
          [i - 11, -61, 14],
          [i - 4, -19, 14],
          [i + 4, 23, 13],
          [i + 8, 86, 13.97],
        ],
        [0.3, 0.61, 0.52, 0.34, 0.31],
        0xf1cc9d,
        coat,
      ),
    )
    for (const s of [-1, 1]) {
      const c = s === 1 ? 0xbe493b : 0x4c86a0
      const path = (y, offset) => {
        const r = 15.5 - y * 0.009
        const a = s * (0.57 + 0.09 * Math.cos(y * 0.046) - offset)
        return [3.4 + 0.133 * y + r * Math.sin(a), y, r * Math.cos(a)]
      }
      tube(
        11,
        series(28, (i) => path(-134 + i * 9, 0)),
        1.19,
        c,
        root,
      )
      for (const y of [-100, -54, -18, 31, 66])
        tube(11, [path(y, 0), path(y + 8, 0.23), path(y + 22, 0.48)], [0.95, 0.69, 0.19], c, root)
    }
    pin(2, [4.4, 36, 4])
    return
  }
  place(view === 1 ? 4 : 9, 6, 0xf7d4a4)
  place(5, 7, 0xb4453a)
  place(6, 8, 0xf4c287)
  if (view === 1) {
    place(7, 9, 0xad7038)
    place(8, 10, 0xf3bd4a)
    const rand = random(45)
    grains(
      ctx,
      10,
      0xffd87e,
      series(200, () => {
        const y = rand() * 269 - 151
        return [y * 0.135 + 3 + 9 * (rand() - 0.5), y, 1.1, 1 + rand() * 0.54, 1.62, 0.69]
      }),
      root,
    )
    for (const s of [-1, 1]) {
      const pigment = s === 1 ? 0xc13c39 : 0x5684a4
      tube(
        11,
        [
          [s * 12 - 27, -186, 2],
          [s * 4 - 19, -146, 2],
          [s * 3 - 10, -95, 2],
          [s * 2.5 - 4, -52, 2],
          [s * 2.5 + 6, 23, 2],
          [s * 3 + 13, 77, 2],
          [s * 5 + 18, 138, 2],
          [s * 13 + 22, 170, 2],
        ],
        1.53,
        pigment,
        root,
      )
      series(6, (i) => {
        const y = -135 + i * 51
        tube(
          11,
          [
            [s * 3 + 3 + y * 0.133, y, 2],
            [s * 6 + 4 + y * 0.133, y + 9, 2],
            [s * 10 + 6 + y * 0.133, y + 14, 2],
          ],
          [1.2, 0.91, 0.14],
          pigment,
          root,
        )
      })
      const dot = ball(11, [0, 0, 0], 1.42, s === 1 ? 0xff956a : 0x98d0e6, null, root)
      animate((t) => {
        const y = s * (t * 256 - 128)
        dot.position.set(s * 2.6 + 3 + y * 0.134, y, 3)
      })
    }
    pin(10, [0.11, -2, 0.4])
    pin(9, [-5.9, -22, 0.35])
    pin(8, [-3, 67, 0.5])
    pin(7, [11, 59, 0.3])
  } else {
    const plate = [
      [-25, 193, 1.7],
      [-18, 195, 1.7],
      [-12, 199, 1.7],
      [-4, 204, 1.7],
      [1, 211, 1.7],
      [6, 217, 1.7],
      [9, 222, 1.7],
    ]
    tube(12, plate, 1.83, 0x80bbc3, root)
    const path = series(22, (_i, u) => {
      const a = 1 + 2.69 * u
      return [-10 + 24 * Math.cos(a), 211 + 23.6 * Math.sin(a), 0.42]
    })
    tube(4, path, 2.47, 0x9fcad4, root)
    const rand = random(24)
    const cells = series(35, (_i, u) => {
      const a = u * (plate.length - 1),
        j = Math.floor(a),
        w = a - j
      const point = plate[j].map((v, i) => v + (plate[j + 1][i] - v) * w)
      return [point[0], point[1], 3.32, 0.56, 0.84, 0.54, rand() * 0.3]
    })
    grains(ctx, 12, 0x548a9b, cells, root)
    pin(12, [-9, 201, 2])
    pin(7, [32, 176, 1])
    pin(8, [-11, 214, 1])
  }
}

export default {
  sources: [
    "Biyotik 2026 · Föy 5, s. 3–5",
    ...references,
    "Uyluk kemiğinin eğriliği boyuna kesiti gösterecek şekilde düzeltildi. İlik, trabeküller, damarlar ve büyüme plağı temsilîdir.",
  ],
  parts: [
    [
      1,
      "Üst uç",
      "Epiphysis proximalis",
      outside,
      "Uyluk kemiğinin kalça eklemine katılan yuvarlak başını taşır. İçinde süngerimsi doku bulunur.",
      "Gövdeye göre eğik uzanan boynun ucundaki başı bul.",
    ],
    [
      2,
      "Gövde",
      "Diaphysis",
      outside,
      "Uzun kemiğin esas olarak sıkı kemikten oluşan orta bölümüdür.",
      "Gövdeyi besleyen damarları takip et.",
    ],
    [
      3,
      "Alt uç",
      "Epiphysis distalis",
      outside,
      "Kaval kemiği ve diz kapağıyla eklem yapan geniş uçtur.",
      "Alttaki iki yuvarlak çıkıntıyı arkadan incele.",
    ],
    [
      4,
      "Eklem kıkırdağı",
      "Cartilago articularis",
      outside,
      "Eklem yüzeyindeki hiyalin kıkırdak sürtünmeyi azaltır ve basıncı dağıtır.",
      "Mavi örtünün kemiğin tamamını kaplamadığına dikkat et.",
    ],
    [
      5,
      "Periost",
      "Periosteum",
      outside,
      "Eklem yüzleri dışındaki kemiği saran bağ dokusu zarıdır. Enine büyümeye ve onarıma katılır.",
      "Burada zarın yalnızca gövde çevresindeki bölümü renklendirildi.",
    ],
    [
      6,
      "Sıkı kemik",
      "Substantia compacta",
      inside,
      "Sert ve yoğun bir dış tabaka oluşturur. Gövde boyunca içteki ilik boşluğunu kuşatır.",
      "Kesitte duvarın uçlara doğru incelmesini izle.",
    ],
    [
      7,
      "Kırmızı kemik iliği",
      "Medulla ossium rubra",
      inside,
      "Süngerimsi kemik boşluklarında yer alır. Kan hücrelerinin üretildiği dokudur.",
      "Kırmızı alanlar ince kemik kirişleri arasında kalır.",
    ],
    [
      8,
      "Süngerimsi kemik",
      "Substantia spongiosa",
      inside,
      "Trabekül adı verilen ince kemik kirişlerinden oluşur. Az kütleyle dayanıklılık sağlar.",
      "Uç kısmı büyütüp kirişler arasındaki boşlukları gör.",
    ],
    [
      9,
      "Medüller boşluk",
      "Cavitas medullaris",
      inside,
      "Kemiğin gövdesindeki ilik kanalıdır. Sıkı kemik duvarıyla çevrilidir.",
      "Sarı iliğin kenarındaki koyu şerit kanalın sınırını gösterir.",
    ],
    [
      10,
      "Sarı kemik iliği",
      "Medulla ossium flava",
      inside,
      "Yağ bakımından zengindir. Erişkinde uzun kemiklerin ilik boşluğunda yaygındır.",
      "Gövde boyunca uzanır ve uçlardaki kırmızı ilikten farklı görünür.",
    ],
    [
      11,
      "Kan damarları",
      "Vasa sanguinea",
      growth,
      "Oksijen ve besinleri kemik hücrelerine taşır, atıkların uzaklaştırılmasına aracılık eder.",
      "Kesitte damarların ilik kanalından uçlara kadar nasıl dallandığını incele.",
    ],
    [
      12,
      "Epifiz plağı",
      "Cartilago epiphysialis",
      growth,
      "Büyüme döneminde kıkırdak hücrelerinin çoğalıp yerlerini kemik dokusuna bırakması boyuna uzama sağlar.",
      "Büyüme sonunda plak kemikleşir. Dıştaki eklem kıkırdağı ise kalır.",
    ],
  ],
  views: [
    {
      name: "Uyluk kemiği",
      hash: "uyluk",
      eye: [0.21, 0.1, 1],
      labels: [1, 2, 3, 4, 5, 11],
      hint: "Bir uzun kemiğin iki ucunu ve dar gövdesini karşılaştır. Mavi yüzler eklemlere katılır.",
      draw: (ctx) => femur(ctx, 0),
    },
    {
      name: "Boyuna kesit",
      hash: "kesit",
      eye: [0.12, 0.03, 1],
      labels: [6, 7, 8, 9, 10, 11],
      motion: "Kan akışı",
      hint: "Sarı ilik gövdedeki kanalda, kırmızı ilik ise trabeküllerin arasındadır.",
      draw: (ctx) => femur(ctx, 1),
    },
    {
      name: "Büyüme plağı",
      hash: "epifiz",
      eye: [0.19, 0.24, 1],
      labels: [4, 6, 7, 8, 12],
      hint: "Büyüme dönemini temsil eden kesitte içerideki epifiz plağı ile dıştaki eklem kıkırdağını ayırt et.",
      draw: (ctx) => femur(ctx, 2),
    },
  ],
}
