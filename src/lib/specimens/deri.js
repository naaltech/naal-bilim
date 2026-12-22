import { cells, grid, path, pulse, series, wave } from "./duyu/form.js"

const tissue = "Deri katmanları",
  appendages = "Kıl ve bezler",
  sense = "Duyu reseptörleri"
const gold = 0xe0a737,
  blood = 0xc84641,
  vein = 0x387fa8,
  hair = 0x734337

function slice({ mesh }, detail = false) {
  const width = detail ? 41 : 59
  const ridge = (x, z) => 20 + 2.6 * wave(x / 12 + z / 90) + 0.9 * wave(z / 13)
  const layers = detail
    ? [
        [4, -7, ridge, 0xf3b4a2],
        [2, ridge, 34, 0xe18e77],
        [1, 34, 39, 0xf5ceaa],
      ]
    : [
        [5, -39, -26, 0xf4cd83],
        [4, -26, ridge, 0xf4b3a3],
        [2, ridge, 28, 0xe18e77],
        [1, 28, 31, 0xf5ceaa],
      ]
  const height = (fn, x, z) => (typeof fn === "function" ? fn(x, z) : fn)
  for (const [id, bottom, top, color] of layers) {
    const pos = (u, v, t) => {
      const x = (2 * u - 1) * width,
        z = (v - 1) * 32
      return [x, height(top, x, z) * t + height(bottom, x, z) * (1 - t), z]
    }
    for (const f of [0, 1]) {
      mesh(
        id,
        grid(100, 24, (u, v) => pos(u, f ? 1 - v : v, f)),
        color,
      )
      mesh(
        id,
        grid(100, 4, (u, t) => pos(f ? u : 1 - u, f, t)),
        color,
      )
      mesh(
        id,
        grid(24, 4, (v, t) => pos(f, f ? 1 - v : v, t)),
        color,
      )
    }
  }
  if (detail) {
    for (let i = 0; i < 5; i++)
      mesh(
        2,
        cells(
          series(20, (j) => {
            const x = -38 + 4 * j + 1.2 * wave(i * 0.5 + j * 0.35),
              a = ridge(x, 0),
              b = (34 - a) / 5
            return [x, a + (i + 0.5) * b, 0.2, 1.95, b * 0.52, 0.9]
          }),
        ),
        i % 2 ? 0xe89a87 : 0xedaa90,
      )
    mesh(
      1,
      cells(
        series(51, (i) => [
          -38 + 4.8 * (i % 17) + wave(i * 0.35),
          34.75 + Math.floor(i / 17) * 1.64,
          0.3,
          2.5,
          0.77,
          0.95,
        ]),
      ),
      0xf9d3b2,
    )
    mesh(
      2,
      cells(
        series(60, (i) => {
          const x = -38 + 4 * (i % 20)
          return [
            x,
            ridge(x, 0) + (34 - ridge(x, 0)) * (0.09 + 0.2 * Math.floor(i / 20)),
            1,
            0.63,
            0.78,
            0.36,
          ]
        }),
      ),
      0xa04d50,
    )
    return
  }
  mesh(
    5,
    cells(
      series(116, (i) => [
        -55 + (i % 15) * 7.85 + wave(i / 8),
        -35.4 + 6 * (i % 2) + wave(i / 12),
        -Math.floor(i / 30) * 9,
        4.1 + 0.8 * wave(i / 11),
        3.55,
        4.2,
      ]),
    ),
    0xffdd8b,
  )
  mesh(
    2,
    cells(
      series(110, (i) => {
        const x = (i % 55) * 2.12 - 57
        return [x, ridge(x, 0) + 1 + Math.floor(i / 55) * 2, 0.2, 1.15, 1.3, 0.65]
      }),
    ),
    0xf5b593,
  )
}
function vessels({ tube }) {
  for (const v of [0, 1]) {
    const color = v ? vein : blood,
      y = v ? -24 : -20
    tube(
      6,
      path(18, (t) => [
        t * 118 - 59,
        y + 2 * wave(1.6 * t + v * 0.5),
        2 + 1.35 * wave(t * 2 + v * 0.5),
      ]),
      v ? 1.85 : 1.52,
      color,
    )
    for (const x of [-50, -24, 9, 40, 55])
      tube(
        6,
        [
          [x + v * 2, y + 2 * wave(1.6 * ((x + v * 2 + 59) / 118) + v * 0.5), 2],
          [x - 2 + v * 2, -10, 0.8],
          [x + 2 + v * 2, 3, 0.75],
          [x + v * 1.6, 14, 0.7],
          [x + 0.8, 16, 0.7],
        ],
        [0.85, 0.62, 0.4, 0.34, 0.28],
        color,
      )
  }
}
function follicle({ tube, ball, mesh, pin }, full) {
  if (full)
    for (const [x, z] of [
      [-44, -17],
      [5, -22],
      [18, -11],
      [49, -21],
    ])
      tube(
        7,
        [
          [x, 29, z],
          [x - 2, 38, z],
          [x - 9, 48, z],
        ],
        [0.93, 0.76, 0.08],
        hair,
      )
  tube(
    8,
    [
      [-11, -12, 1],
      [-14, 1, 1],
      [-21, 18, 1],
      [-26, 31, 1],
    ],
    [6.1, 4.9, 4.4, 3],
    0xbf7167,
  )
  ball(8, [-11, -12, 1], [6.1, 7, 5.8], 0xb85957)
  tube(
    7,
    [
      [-11, -13, 5],
      [-14, 1, 5],
      [-21, 18, 4.7],
      [-26, 31, 3.5],
      [-32, 45, 2],
      [-42, 55, 1],
    ],
    [3.1, 2.5, 2, 1.64, 1.23, 0.12],
    hair,
  )
  for (let i = 0; i < 6; i++)
    tube(
      9,
      [
        [-14, -6 + i * 0.65, 1.8],
        [-21, 3 + i * 0.74, 2],
        [-32, 14 + i * 0.5, 1.4],
      ],
      [0.6, 0.95, 0.38],
      i % 2 ? 0xad4238 : 0xc65545,
    )
  mesh(
    10,
    cells(
      series(11, (i) => [
        -13 + 3.5 * (i % 3),
        14 - Math.floor(i / 3) * 3 + wave(i * 0.2),
        2 + wave(i / 6),
        2.8,
        3.2,
        2.6,
      ]),
      20,
    ),
    0xe2a453,
  )
  tube(
    10,
    [
      [-10, 9, 2],
      [-15, 13, 3],
      [-18, 15, 3],
    ],
    1.6,
    0xe6a361,
  )
  tube(
    16,
    [
      [-20, -27, 4],
      [-19, -16, 5],
      [-16, -10, 5],
    ],
    0.75,
    gold,
  )
  tube(
    16,
    path(80, (t) => [-11 - 4 * t + 5.5 * wave(3 * t), -12 + 15 * t, 2 + 5.7 * wave(3 * t + 0.25)]),
    0.56,
    gold,
  )
  pin(7, [-31, 43, 3])
  pin(8, [-8, -13, 4])
  pin(16, [-13, -7, 7])
}
function gland(ctx, active) {
  const { tube, ring } = ctx
  tube(
    11,
    path(150, (t) => [
      26 + (6 + 2 * wave(9 * t)) * wave(4 * t),
      -10 + 4 * wave(9 * t + 0.25) + 2 * wave(4 * t),
      3 + 4 * wave(4 * t + 0.25),
    ]),
    1.6,
    0xb3516c,
  )
  const duct = path(52, (t) => [
    26 + 1.7 * wave(t * 4),
    -8 + 39 * t,
    1.65 + 0.65 * wave(t * 4 + 0.25) - 2.8 * t ** 26,
  ])
  tube(12, duct, 1.24, 0xd4798d)
  ring(12, [26, 31, -0.5], 1.63, 0.66, 0xb36370, [Math.PI / 2, 0, 0])
  if (active)
    pulse(
      ctx,
      [...duct.map(([x, y, z]) => [x, y, z + 1.4]), [26, 32, -0.5], [26, 35, -0.5]],
      0x46b9d1,
      1.75,
      3,
    )
}
function receptors(ctx, active) {
  const { tube, ball, pin } = ctx
  tube(
    17,
    [
      [-58, -28, 5],
      [-40, -24, 5],
      [8, -27, 5],
      [36, -21, 4],
      [58, -23, 5],
    ],
    1.28,
    gold,
  )
  for (const x of [-44, 2, 47]) {
    const pivot = x === 2 ? -27 : -23
    const branch = [
      [x, pivot, 5],
      [x - 3, -9, 4],
      [x + 1, 1, 3],
      [x - 1, 10, 3],
    ]
    tube(17, branch, 0.8, gold)
    for (let j = -2; j <= 2; j++) {
      const end = [
        x + j * 3,
        x === -44 ? 20 + 2.6 * wave((x + j * 3) / 12) : 24 + 2 * wave(j / 4),
        3,
      ]
      tube(
        x === -44 ? 13 : 15,
        [branch.at(-1), [x + j * 2, 14, 3], [x + j * 2.25, 18, 3], end],
        [0.55, 0.5, 0.35, 0.25],
        x === 47 ? 0xb43f37 : 0x206f89,
      )
      if (x === -44) ball(13, end, [1.38, 0.78, 1], 0x166a8b)
    }
    if (active && x !== 2)
      pulse(
        ctx,
        [[x, 23, 4], ...branch.toReversed().map(([a, b, c]) => [a, b, c + 1]), [x - 8, pivot, 6]],
        x === 47 ? 0xe93527 : 0x0092b8,
        1.5,
      )
  }
  // Dıştan içe, soğan kabuğu gibi sarılan lameller.
  for (let i = 0; i < 7; i++)
    ball(
      14,
      [9, -10, 3 + i * 0.58],
      [8 - i, 11 - i * 1.38, 1.3],
      i % 2 ? 0xe29f5a : 0xffda84,
      [0, 0, -0.42],
    )
  tube(
    17,
    [
      [3, -27, 5],
      [5, -20, 6],
      [9, -10, 8],
    ],
    0.74,
    gold,
  )
  if (active)
    pulse(
      ctx,
      [
        [9, -10, 9],
        [5, -20, 7],
        [3, -27, 6],
        [-24, -26, 6],
        [-58, -28, 6],
      ],
      0x6533af,
      1.62,
      2,
    )
  pin(13, [-44, 22, 4])
  pin(14, [9, -10, 8])
  pin(15, [47, 23, 3])
  pin(17, [32, -22, 5])
}
export default {
  parts: [
    [
      1,
      "Korun tabakası",
      "Stratum corneum",
      tissue,
      "Epidermisin en dışındaki keratinleşmiş ölü hücreler su kaybını sınırlar ve aşınmaya karşı korur.",
      "En dış sıradaki yassı hücreleri canlı katmandakilerle karşılaştır.",
    ],
    [
      2,
      "Malpighi tabakası",
      "Stratum Malpighii",
      tissue,
      "Epidermisin canlı hücreler içeren bölümüdür. Alt sıralardaki hücreler bölünerek üst deriyi yeniler.",
      "Kılcal damarların bu katmana girmediğine dikkat et.",
    ],
    [
      3,
      "Melanosit",
      "Melanocytus",
      tissue,
      "Melanin üretir ve pigmenti uzantılarıyla çevre hücrelere aktarır. Melanin ultraviyole ışığın etkisini azaltır.",
      "Dallanmış koyu hücreleri üst derinin tabanında bul.",
    ],
    [
      4,
      "Alt deri",
      "Dermis",
      tissue,
      "Damarları, sinirleri, kıl köklerini ve bezleri barındıran bağ dokusudur.",
      "Dalgalı sınır, alt deriyle üst derinin temas alanını artırır.",
    ],
    [
      5,
      "Deri altı yağ dokusu",
      "Tela subcutanea",
      tissue,
      "Dermisin altında yer alır. Enerji depolar, ısı kaybını azaltır ve darbeleri yumuşatır.",
      "Kesitin altında kümelenen sarı yağ hücrelerini izle.",
    ],
    [
      6,
      "Kan damarları",
      "Vasa cutanea",
      tissue,
      "Deriye besin ve oksijen taşır. Deriye giden kan miktarı ısı alışverişini etkiler.",
      "İnce kılcal damar halkalarını kalın damarlara kadar izle.",
    ],
    [
      7,
      "Kıl",
      "Pilus",
      appendages,
      "Keratinden oluşan gövdesi derinin dışına uzanır. Hareketi kökteki sinir uçlarını uyarabilir.",
      "Kolundaki kıllar hafif bir esintiyi fark etmene yardım eder.",
    ],
    [
      8,
      "Kıl kökü",
      "Radix pili",
      appendages,
      "Kılın deri içine gömülü kısmıdır. Tabanındaki soğancıkta yeni hücreler oluşur.",
      "Kökün çevresindeki sinir liflerine yaklaş.",
    ],
    [
      9,
      "Kıl dikleştirici kas",
      "Musculus arrector pili",
      appendages,
      "Kıl folikülüne bağlı düz kastır. Kasıldığında kıl dikleşir ve deri yüzeyi kabarır.",
      "Üşüdüğünde oluşan küçük kabartıları düşün.",
    ],
    [
      10,
      "Yağ bezi",
      "Glandula sebacea",
      appendages,
      "Kıl folikülüne sebum salgılar. Sebum derinin ve kılın kurumasını sınırlar.",
      "Bez loblarının kısa bir kanalla foliküle açıldığını gör.",
    ],
    [
      11,
      "Ter bezi",
      "Glandula sudorifera",
      appendages,
      "Kıvrımlı salgı bölümü ter üretir. Yüzeyden buharlaşan ter vücuttan ısı alır.",
      "Kıvrımlar uzun bir tüpün küçük bir alana sığmasını sağlar.",
    ],
    [
      12,
      "Ter kanalı",
      "Ductus sudorifer",
      appendages,
      "Ter bezinin salgısını deri yüzeyindeki gözeneklere taşır.",
      "Mavi işaretin bezden gözenek yönüne hareketini izle.",
    ],
    [
      13,
      "Merkel diski",
      "Discus tactilis",
      sense,
      "Üst derinin tabanına yakın bir hücre ve sinir ucu birlikte çalışır. Sürekli hafif basınca ve kenarlara duyarlıdır.",
      "Bir madeni paranın kabartmasını parmağınla ayırt ederken görev alır.",
    ],
    [
      14,
      "Pasini cisimciği",
      "Corpusculum lamellosum",
      sense,
      "Derin dokuda iç içe katmanlar sinir ucunu sarar. Hızlı basınç değişimleri ve titreşimlere duyarlıdır.",
      "Titreşen bir telefonun hareketini algılamana yardım eder.",
    ],
    [
      15,
      "Serbest sinir uçları",
      "Terminationes nervosae liberae",
      sense,
      "Bazı uçlar sıcaklık değişimlerini, bazıları dokuya zarar verebilecek uyaranları algılar.",
      "Dalları canlı üst deri hücrelerinin arasına kadar izle.",
    ],
    [
      16,
      "Kıl kökü sinir ağı",
      "Plexus radicis pili",
      sense,
      "Kıl hareketiyle folikülün biçimi değiştiğinde buradaki mekanoreseptörler uyarılır.",
      "Sarmal liflerin kökü nasıl çevrelediğini görmek için kesiti döndür.",
    ],
    [
      17,
      "Duyu siniri",
      "Nervus sensorius",
      sense,
      "Duyu lifleri reseptörlerden gelen bilgiyi merkezî sinir sistemine taşır.",
      "Farklı derinliklerdeki uçlardan gelen liflerin aynı demete katılışını izle.",
    ],
  ],
  sources: [
    "Biyotik 2026 · Föy 3, s. 19",
    ["Deri reseptörleri · Neuroscience", "https://www.ncbi.nlm.nih.gov/books/NBK11162/"],
  ],
  views: [
    {
      name: "Deri kesiti",
      hash: "kesit",
      hint: "Üst derinin iki katmanını, damarlarla beslenen alt deriyi ve alttaki yağ dokusunu karşılaştır.",
      eye: [0.32, 0.29, 1],
      labels: [1, 4, 5, 7, 11, 15, 2, 6, 14],
      draw(c) {
        slice(c)
        vessels(c)
        follicle(c, true)
        gland(c, false)
        receptors(c, false)
      },
    },
    {
      name: "Üst deri",
      hash: "epidermis",
      hint: "Epidermiste alttan yüzeye doğru ilerledikçe hücrelerin biçimi değişir.",
      labels: [1, 2, 3, 4, 15],
      eye: [-0.16, 0.12, 1],
      draw(c) {
        slice(c, true)
        for (const x of [-28, 7, 29]) {
          const y = 20 + 2.6 * wave(x / 12)
          c.ball(3, [x, y, 1.4], [2.48, 1.75, 1.4], 0x833c2a)
          for (let i = -2; i <= 2; i++)
            c.tube(
              3,
              [
                [x, y, 2],
                [x + i * 2, y + 2, 2],
                [x + 2.7 * i - 1, y + 5, 2],
                [x + i * 3.8, y + 7, 2],
              ],
              [0.61, 0.42, 0.35, 0.14],
              0x8a4431,
            )
        }
        for (const i of [-1, 0, 1])
          c.tube(
            15,
            [
              [-14, -7, 1],
              [-11, 6, 1],
              [-15, 15, 1],
              [-15 + 3 * i, 20, 1],
              [-17 + 4 * i, 26 + 2 * i, 2],
            ],
            [0.95, 0.76, 0.62, 0.4, 0.18],
            0x277997,
          )
      },
    },
    {
      name: "Reseptörler",
      hash: "reseptor",
      hint: "Mavi işaret dokunmayı, mor işaret titreşimi, kırmızı işaret sıcaklık değişimini temsil eder. Yön, deriden merkeze doğrudur.",
      labels: [13, 14, 15, 17, 2, 4],
      motion: "Duyu iletimi",
      seconds: 4,
      draw(c) {
        slice(c)
        receptors(c, true)
        // Katman işaretleri sinir dallarının arasına, ön yüze düşsün.
        c.pin(2, [54, 25.5, 0.3])
        c.pin(4, [-21, 4, 0.3])
      },
    },
    {
      name: "Kıl ve bezler",
      hash: "bezler",
      hint: "Yağ bezi kıl folikülüne, buradaki ter bezi ise doğrudan deri yüzeyine açılır.",
      eye: [0.24, 0.23, 1],
      labels: [7, 8, 9, 10, 11, 12, 16],
      motion: "Terin ilerleyişi",
      seconds: 6,
      draw(c) {
        follicle(c, false)
        gland(c, true)
      },
    },
  ],
}
