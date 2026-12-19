import { study, stipple } from "./study.js"
import { finish } from "./materials.js"
import {
  sheet,
  atom,
  bond,
  compound,
  arrow,
  cylinder,
  place,
  palette,
  seeded,
  loop,
  tau,
  PI,
  cos,
  sin,
  ease,
  line,
} from "./kit.js"
const { ink, blue, sky, rust, copper, gold, iris, plum, green, jade, cream, steel, white, aqua, brown } =
  palette

export const atmosphere = study(
  "Atmosfer kesiti",
  [
    [
      "Yeryüzü",
      "Kara ve deniz",
      "Güneş’ten gelen enerjinin bir kısmı yüzeyde soğurulur.",
      "Yüzey de kızılötesi ışınım yayar.",
    ],
    [
      "Troposfer",
      "Alt katman",
      "Hava olaylarının çoğu bu katmanda gerçekleşir.",
      "Su buharı ve karbon dioksit gibi gazlar kızılötesi ışınımı soğurabilir.",
    ],
    [
      "Stratosfer",
      "Ozon tabakası",
      "Atmosferdeki ozonun büyük bölümü stratosferdedir.",
      "Ozon molekülü üç oksijen atomundan oluşur.",
    ],
    [
      "Morötesi ışık",
      "UV",
      "Ozon, morötesi ışığın önemli bir bölümünü soğurur.",
      "Model yalnızca soğurulan ışınları izler.",
    ],
  ],
  (c) => {
    // Katman kalınlıkları ve O₃ molekülleri görünürlük için büyütülür.
    const point = (a, h, z) => [(66 + h) * sin(a), (66 + h) * cos(a) - 72, z]
    const layer = (id, h, color, alpha) => {
      const m = c.mesh(
        id,
        sheet(80, 12, (u, v) => point((u - 0.5) * 1.08, h, 25 * v - 12.5)),
        color,
      )
      finish(m, alpha === 1 ? "water" : "glass", alpha)
      for (const z of [-12.5, 12.5])
        c.tube(
          id,
          line(56, (u) => point((u - 0.5) * 1.08, h, z)),
          0.18,
          color,
        )
      for (const a of [-0.54, 0.54]) c.tube(id, [point(a, h, -12.5), point(a, h, 12.5)], 0.18, color)
    }
    layer(51, 0, 0x389eaf, 1)
    layer(52, 12, blue, 0.16)
    layer(53, 26, iris, 0.1)
    const rand = seeded(3)
    for (const z of [-12.5, 12.5]) {
      const face = c.mesh(
        51,
        sheet(80, 4, (u, v) => point((u - 0.5) * 1.08, -7 * v, z)),
        brown,
      )
      finish(face, "soil")
      for (const h of [-1.4, -3.3, -5.8])
        c.tube(
          51,
          line(60, (u) => point((u - 0.5) * 1.08, h + 0.35 * sin(20 * u + h), z)),
          0.18,
          copper,
        )
    }
    for (const a of [-0.54, 0.54])
      finish(
        c.mesh(
          51,
          sheet(4, 4, (u, v) => point(a, -7 * u, 25 * v - 12.5)),
          brown,
        ),
        "soil",
      )
    finish(
      c.mesh(
        51,
        sheet(80, 4, (u, v) => point((u - 0.5) * 1.08, -7, 25 * v - 12.5)),
        brown,
      ),
      "soil",
    )
    for (const [a, z, r] of [
      [-0.29, 2, 14],
      [0.22, -3, 11],
      [0.38, 7, 5],
    ]) {
      const island = place(c, point(a, 0, z), 1, [0, 0, -a])
      finish(c.ball(51, [0, 0, 0], [r, 2.3, r * 0.58], green, null, island), "leaf")
      loop(17, (u) => {
        const h = 2 + rand() * 5
        const x = (rand() - 0.5) * r * 1.3
        const p = [x, 1, rand() * r * 0.5 - r * 0.25]
        finish(cylinder(c, 51, p, 2 + rand(), h, u < 0.5 ? jade : green, island, 7, 0.08), "soil")
        if (h > 5.5) cylinder(c, 51, [x, h - 0.5, p[2]], 0.68, 1.6, white, island, 7, 0.06)
      })
    }
    loop(7, (u) => {
      const a = (u - 0.43) * 0.96
      const g = place(c, point(a, 9, rand() * 17 - 8), 1, [0, 0, -a])
      loop(8, () => c.ball(52, [rand() * 7 - 3, rand() * 1.6, rand() * 2], [1.8, 1.2, 1.9], white, null, g))
    })
    const paths = loop(6, (u) => {
      const a = (u - 0.42) * 0.98
      const ozone = compound(c, 53, "O3", point(a, 20, 1), 0.71, null, [0.3, 0.2, -a])
      const uv = arrow(c, 54, plum, 0.46)
      return { ozone, uv, a }
    })
    c.animate((t) =>
      paths.forEach(({ ozone, uv, a }, i) => {
        const k = (2 * t + i * 0.13) % 1
        uv.set(point(a, 36 - 9 * k, 1), point(a, 30 - 9 * k, 1))
        ozone.group.rotation.z = -a + 0.28 * sin(i + tau * t)
      }),
    )
  },
  () => "Kırmızı üçlüler stratosferdeki O₃ molekülleridir. Mor ışınların nerede soğurulduğunu izle.",
  "Işınım",
  [0.26, 0.34, 1],
)

export const polymer = study(
  "Polietilen lifi",
  [
    [
      "Karbon iskeleti",
      "–C–C–",
      "Etilen birimlerinin art arda bağlanmasıyla uzun zincirler oluşur.",
      "Koyu atomlar, zincirin küçük bir kesitindeki karbonlardır.",
    ],
    [
      "Hidrojen",
      "–CH₂–",
      "Zincirin iç kısmında her karbona iki hidrojen bağlıdır.",
      "Her tekrarlanan birimde iki karbon ve dört hidrojen vardır.",
    ],
    [
      "Polimer zincirleri",
      "(C₂H₄)ₙ",
      "Bir lifte çok sayıda uzun zincir yan yana bulunur.",
      "Lif parçalandığında parçalar hâlâ çok sayıda zincir içerebilir.",
    ],
    [
      "Lif yüzeyi",
      "Mikroplastik",
      "Fiziksel parçalanma, polimerin tümüyle ayrıştığı anlamına gelmez.",
      "Lif ve molekül farklı büyütme oranlarında gösterilmiştir.",
    ],
  ],
  (c) => {
    const fiber = place(c, [0, -9, 0], 1, [0, -0.16, 0])
    const rand = seeded(23)
    const threads = loop(44, (u, i) => {
      const r = Math.sqrt(u) * 7.6,
        a = i * 2.4,
        dx = rand() * 3
      const g = place(c, [0, 0, 0], 1, null, fiber)
      const curve = line(42, (k) => [
        k * (50 + dx) - 26,
        r * sin(a + 6 * k) + 0.5 * sin(k * 22 + a),
        r * cos(a + 6 * k),
      ])
      finish(c.tube(53, curve, 0.85, [jade, aqua, blue, sky][i % 4], g), "tendon")
      return { g, a }
    })
    const shell = finish(cylinder(c, 54, [0, 0, 0], 8.85, 34, sky, fiber), "glass", 0.25)
    shell.rotation.z = -PI / 2
    shell.position.x = -25
    for (const x of [-25, 9]) c.ring(54, [x, 0, 0], 8.85, 0.24, blue, [0, PI / 2, 0], fiber)
    const chain = place(c, [0, 11, 0], 0.84)
    let prev
    loop(10, (_, i) => {
      const s = i % 2 ? 1 : -1,
        x = (i - 4.5) * 6.3
      const p = [x, 2.18 * s, 0]
      atom(c, 51, "C", p, 0.92, chain)
      if (prev) bond(c, 51, prev, p, 1, 0.86, null, chain)
      for (const sign of [-1, 1]) {
        const h = [x, 5.85 * s, sign * 5.18]
        atom(c, 52, "H", h, 0.89, chain)
        bond(c, 52, p, h, 1, 0.63, [ink, steel], chain)
      }
      prev = p
    })
    c.animate((t) => {
      chain.rotation.x = 0.28 + t * PI
      threads.forEach(({ g, a }) => (g.rotation.y = 0.09 * ease(t) * cos(a)))
    })
  },
  () => "Altta çok sayıda zincirin oluşturduğu lif, üstte tek bir zincirin büyütülmüş kesiti var.",
  "Zinciri döndür",
  [0.21, 0.27, 1],
)

export const fuel = study(
  "Hücre kesiti",
  [
    [
      "Akış plakaları",
      "Gaz kanalları",
      "Kıvrımlı kanallar hidrojen ve oksijeni elektrot yüzeylerine dağıtır.",
      "İki gaz ayrı kanallardan beslenir.",
    ],
    [
      "Gözenekli elektrot",
      "Gaz difüzyonu",
      "Gözenekler, gazların katalizör tabakasına ulaşmasına olanak tanır.",
      "Elektronlar iletken katmanlardan dış devreye geçer.",
    ],
    [
      "Katalizör",
      "Platin",
      "İnce dağılmış parçacıklar tepkimeleri hızlandırır.",
      "Anotta hidrojen, proton ve elektronlara ayrılır.",
    ],
    [
      "Proton zarı",
      "PEM",
      "İki elektrot arasındaki zar protonları geçirir.",
      "Katotta oksijen, proton ve elektronlar su oluşturur.",
    ],
  ],
  (c) => {
    finish(c.box(54, [0, 0, 0], [1, 32, 28], cream), "membrane")
    for (let y = -14; y <= 14; y += 2)
      c.tube(
        54,
        [
          [0.51, y, -13],
          [0.51, y, 13],
        ],
        0.09,
        copper,
      )
    const sides = [-1, 1].map((s) => {
      const plate = place(c)
      finish(c.box(51, [0, 0, 0], [2.8, 36, 32], ink, null, plate), "alloy")
      for (const side of [-1, 1]) {
        for (let i = -3; i <= 3; i++) {
          const y = i * 4,
            z = i % 2 ? 11 : -11
          c.tube(
            51,
            [
              [side * 1.4, y, -11],
              [side * 1.4, y, 11],
            ],
            0.72,
            s < 0 ? blue : rust,
            plate,
          )
          if (i < 3)
            c.tube(
              51,
              [
                [side * 1.4, y, z],
                [side * 1.4, y + 4, z],
              ],
              0.72,
              s < 0 ? blue : rust,
              plate,
            )
        }
      }
      for (const y of [-15, 15])
        for (const z of [-13, 13]) {
          const bolt = finish(cylinder(c, 51, [-2.3, y, z], 1.14, 4.6, steel, plate, 6), "alloy")
          bolt.rotation.z = -PI / 2
        }
      const electrode = place(c)
      finish(c.box(52, [0, 0, 0], [2, 32, 28], 0x65777e, null, electrode), "soil")
      stipple(
        c,
        52,
        1700,
        ink,
        0.33,
        (r) => [r() < 0.5 ? 1 : -1, 31 * (r() - 0.5), 27 * (r() - 0.5)],
        electrode,
      )
      const catalyst = place(c)
      finish(c.box(53, [0, 0, 0], [0.48, 31, 27], copper, null, catalyst), "alloy")
      stipple(
        c,
        53,
        880,
        gold,
        0.52,
        (r) => [r() < 0.5 ? 0.26 : -0.26, 30 * (r() - 0.5), 26 * (r() - 0.5)],
        catalyst,
      )
      return { plate, electrode, catalyst, s }
    })
    c.animate((t) =>
      sides.forEach(({ plate, electrode, catalyst, s }) => {
        const k = 1 - ease(t)
        plate.position.x = s * (4.5 + 22 * k)
        electrode.position.x = s * (2.04 + 13 * k)
        catalyst.position.x = s * (0.76 + 5.4 * k)
      }),
    )
  },
  () => "Akış plakalarını, elektrotları ve katalizörleri ortadaki proton zarının iki yanında birleştir.",
  "Katmanları birleştir",
  [0.48, 0.35, 1],
)
