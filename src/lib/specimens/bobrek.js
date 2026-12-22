import { readAtlas, references } from "./hareket/atlas.js"
import { red, blue, ivory, lobe, grid, path, tau, sin, cos, PI, travel } from "./organ/shape.js"
import { transportParts, transportViews } from "./organ/nefron.js"

const organ = "Böbrek",
  collecting = "İdrar yolları",
  unit = "Böbrek cisimciği",
  loop = "Nefron kanalları"
const gold = 0xf3c267
function section(ctx) {
  const { tube, pin } = ctx
  const outline = [
    [-12, 54],
    [9, 53],
    [23, 40],
    [22, 24],
    [14, 12],
    [13, -8],
    [20, -26],
    [15, -43],
    [-3, -52],
    [-28, -48],
    [-42, -27],
    [-46, 4],
    [-40, 31],
    [-30, 46],
  ]
  lobe(ctx, 1, 0x963e39, outline, [-14, 0, -1], [25, 1])
  lobe(
    ctx,
    2,
    0xeb9f79,
    outline.map(([x, y]) => [0.94 * x - 1, y * 0.95]),
    [-14, 0, 0],
    [21, 0.6],
  )
  for (let i = 0; i < 9; i++) {
    const a = 1.98 - i * 0.504
    const point = (r, j = 0, z = 3) => [-5 - 39 * r * cos(a + j), 48 * r * sin(a + j), z]
    const center = point(0.62)
    lobe(
      ctx,
      3,
      i % 2 ? 0xbb5546 : 0xc6614d,
      [
        point(0.34, -0.035),
        point(0.66, -0.21),
        point(0.78, -0.172),
        point(0.79, 0.14),
        point(0.66, 0.21),
        point(0.34, 0.035),
      ],
      center,
      [3, 1.4],
    )
    for (let j = -4; j <= 4; j++)
      tube(
        3,
        [point(0.35, j * 0.007, 3.15), point(0.59, j * 0.033, 4.38), point(0.76, j * 0.038, 3.8)],
        0.24,
        0xf39d71,
      )
    tube(
      4,
      [point(0.34, 0, 3), point(0.284, 0, 4), [-4, 16 * sin(a), 5], [7, 0, 5]],
      [4.1, 2.8, 3, 4],
      ivory,
    )
    for (const [id, c, d] of [
      [7, red, 0.219],
      [8, blue, 0.257],
    ]) {
      tube(
        id,
        [
          [18, id === 7 ? 9 : -1, 5],
          [-4, 14 * sin(a), 4],
          point(0.5, d, 4),
          point(0.75, d, 4),
          point(0.81, 0.05, 3),
        ],
        [2, 0.96, 0.76, 0.64, 0.3],
        c,
      )
      for (let j = 0; j < 3; j++) {
        const ang = 0.214 - j * 0.07
        tube(
          id,
          [point(0.79, ang, 3), point(0.88, ang + 0.04, 2), point(0.94, ang, 1)],
          [0.42, 0.32, 0.12],
          c,
        )
      }
    }
  }
  lobe(
    ctx,
    5,
    0xffdc94,
    [
      [-7, 13],
      [3, 9],
      [16, 3],
      [23, -14],
      [16, -18],
      [8, -10],
      [-8, -12],
      [-14, 0],
    ],
    [3, -1, 5],
    3,
  )
  tube(
    6,
    [
      [17, -11, 5],
      [25, -24, 2],
      [29, -45, 1],
      [33, -56, 1],
    ],
    [5, 3.6, 3.3, 3],
    ivory,
  )
  tube(
    7,
    [
      [-2, 10, 6],
      [19, 12, 9],
      [41, 21, 12],
      [54, 21, 12],
    ],
    [3, 5, 5, 5],
    red,
  )
  tube(
    8,
    [
      [-3, -2, 7],
      [22, 1, 11],
      [40, 4, 15],
      [54, 3, 15],
    ],
    [3, 5.5, 6, 6],
    blue,
  )
  pin(1, [-29, 46, -1])
  pin(2, [-39, 18, 1])
  pin(3, [-30, -13, 5])
  pin(4, [-8, -15, 6])
  pin(5, [6, -7, 8])
  pin(6, [30, -42, 4])
  pin(7, [45, 21, 16])
  pin(8, [44, 4, 20])
}

function corpuscle(ctx, close) {
  const { tube, pin, mesh } = ctx
  const k = close ? 2.65 : 1
  const p = (x, y, z = 0) => [k * x + (close ? 0 : -30), k * y + (close ? 0 : 29), k * z]
  mesh(
    9,
    grid(42, 75, (u, v) => {
      const a = 0.19 + u * PI * 0.55,
        b = tau * v
      return p(13 * sin(a) * cos(b), 13 * sin(a) * sin(b), -12 * cos(a))
    }),
    gold,
  )
  tube(
    9,
    path(36, (t) => p(12.22 * cos(t * tau), 12.22 * sin(t * tau), 4.47)),
    0.78 * k,
    ivory,
  )
  const incoming = [p(-21, 15, 1), p(-15, 11, 2), p(-9, 6, 2), p(-5, 4, 1)]
  const outgoing = [p(-4, 2, 0), p(-11, 1, 1), p(-15, 4, 2), p(-20, 5, 1)]
  tube(10, incoming, 2.5 * k, red)
  tube(11, outgoing, 1.65 * k, red)
  ctx.ball(11, outgoing[0], 1.8 * k, red)
  for (let j = 0; j < 6; j++) {
    const a = (j * tau) / 6
    const knot = path(24, (t) => {
      const b = t * tau,
        r = 5 + 3.6 * cos(b)
      return p(
        r * cos(a) + 2.75 * sin(b) * sin(a),
        r * sin(a) - 2.75 * sin(b) * cos(a),
        3 * sin(2 * b + j) + 1,
      )
    })
    tube(12, [p(-5, 4), ...knot, p(-4, 2)], 1.37 * k, j % 2 ? red : 0xdd6559)
    if (close) {
      for (let i = 0; i < 5; i++) {
        const pos = knot[2 + i * 4]
        ctx.ball(18, [pos[0], pos[1], pos[2] + 2.8], [3.9, 2.3, 1.5], 0xdaa593, [0, 0, a])
        for (let f = -1; f <= 1; f++)
          tube(
            18,
            [
              [pos[0] + f * 2, pos[1], pos[2] + 3.4],
              [pos[0] + f * 2.7, pos[1] + 4, pos[2] + 1.35],
            ],
            0.62,
            ivory,
          )
      }
    }
  }
  if (close) {
    tube(13, [p(9, -7, 1), p(14, -11, 2), p(19, -17, 2)], [9, 7, 7], gold)
    for (const a of [-1.2, -0.4, 0.45, 1.5]) {
      travel(
        ctx,
        [
          p(6 * cos(a), 6 * sin(a), 5),
          p(11 * cos(a), 11 * sin(a), 6),
          p(11 * cos(a * 0.6), 11 * sin(a * 0.6), 6),
          p(10, -6, 5),
          p(18, -16, 4.8),
        ],
        0x5bdbd0,
        1.52,
        3,
        0.5 + a * 0.1,
      )
    }
    pin(18, p(0, 7, 4))
  }
  pin(9, p(4, 11, 4))
  pin(12, p(3, 1, 4))
  pin(10, p(-17, 12, 3))
  pin(11, p(-18, 5, 2))
}

function nephron(ctx) {
  const { tube, pin } = ctx
  corpuscle(ctx, false)
  const proximal = [
    [-22, 21, 1],
    [-18, 13, 3],
    [-24, 8, 5],
    [-32, 13, 3],
    [-42, 9, 1],
    [-39, 0, 0],
    [-25, -1, 0],
    [-15, 6, 1],
    [-11, -2, 0],
  ]
  const descending = [
    [-11, -2, 0],
    [-10, -15, 0],
    [-9, -36, 1],
    [-8, -48, 2],
    [-3, -51, 2],
  ]
  const ascending = [
    [-3, -51, 2],
    [2, -48, 2],
    [4, -31, 1],
    [4, 0, 1],
    [2, 20, -2],
    [-6, 26, -4],
    [-15, 31, -4],
  ]
  const distal = [
    [-15, 31, -4],
    [-10, 40, -4],
    [3, 41, 1],
    [14, 31, 3],
    [10, 20, 2],
    [16, 13, 1],
    [26, 17, 3],
    [25, 28, 4],
    [32, 33, 4],
    [43, 23, 0],
  ]
  const duct = [
    [43, 41, 0],
    [43, 23, 0],
    [43, -15, 1],
    [44, -53, 2],
  ]
  for (const [id, points, r] of [
    [13, proximal, 3.22],
    [14, descending, 1.94],
    [15, ascending, 2.27],
    [16, distal, 2.96],
    [17, duct, 4],
  ]) {
    tube(id, points, r, id === 17 ? 0xd98940 : gold)
    travel(
      ctx,
      points.map(([x, y, z]) => [x, y, z + r]),
      ivory,
      0.96,
      3,
      0,
      2,
    )
  }
  ctx.ball(13, descending[0], 3.2, gold)
  ctx.ball(15, ascending[0], 2.26, gold)
  ctx.ball(16, distal[0], 3, gold)
  ctx.ball(11, [-50, 34, 1], 1.68, red)
  ctx.ball(19, [34, 7, 3], 1.46, blue)
  tube(
    17,
    [
      [54, 15, -1],
      [49, 10, -1],
      [43, 5, 0],
    ],
    2.6,
    0xd98940,
  )
  tube(
    19,
    [
      [-50, 34, 1],
      [-54, 21, -3],
      [-50, 3, -4],
      [-42, -6, -3],
      [-19, -10, -2],
      [-14, -43, 0],
      [-7, -56, 1],
      [6, -54, 2],
      [10, -38, 3],
      [9, -13, 3],
      [18, 5, 3],
      [34, 7, 3],
    ],
    1.14,
    0xaf5361,
  )
  for (let i = 0; i < 6; i++) {
    const y = -13 - i * 6
    tube(
      19,
      [
        [-16, y, 0],
        [-6, y - 2, 3],
        [9, y, 3],
      ],
      0.56,
      0xb46470,
    )
  }
  tube(
    19,
    [
      [34, 7, 3],
      [35, -13, 3],
      [29, -31, 1],
      [31, -51, 0],
    ],
    1.44,
    blue,
  )
  pin(13, [-35, 10, 5])
  pin(14, [-9, -31, 3])
  pin(15, [4, -16, 3])
  pin(16, [25, 23, 6])
  pin(17, [44, -32, 5])
  pin(19, [28, -37, 2])
}
const atlas = await readAtlas(new URL("./organ/idrar.bin", import.meta.url))

function tract(c) {
  const colors = {
    6: 0xe9bd7d,
    7: red,
    8: blue,
    20: 0xac5143,
    21: 0xe2a485,
    22: red,
    23: blue,
    24: 0xe7b14f,
    25: 0xc75c4b,
    26: 0x538ba3,
  }
  const root = c.group()
  root.scale.setScalar(0.32)
  root.position.set(0, -44, -32)
  for (const [id, items] of atlas)
    for (const { geometry } of items) c.mesh(id, geometry, colors[id], root)
  c.pin(20, [-20, 7, -5])
  c.pin(24, [15, 29, -9])
}

export default {
  sources: [
    ...references,
    [
      "NIDDK · Böbrekler nasıl çalışır?",
      "https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work",
    ],
    [
      "OpenStax · Böbreğin yapısı",
      "https://openstax.org/books/anatomy-and-physiology/pages/25-3-gross-anatomy-of-the-kidney",
    ],
    [
      "OpenStax · Tüplerde geri emilim ve salgılama",
      "https://openstax.org/books/anatomy-and-physiology/pages/25-6-tubular-reabsorption",
    ],
    "Biyotik 2026 · Föy 8, s. 9–12, 15",
  ],
  parts: [
    [
      1,
      "Böbrek kapsülü",
      "Capsula fibrosa",
      organ,
      "Bağ dokusundan oluşan dayanıklı kılıftır. Böbreği dıştan sarar.",
      "Modeli döndürerek kapsülün dış yüzeyini incele.",
    ],
    [
      2,
      "Kabuk bölgesi",
      "Cortex renalis",
      organ,
      "Böbrek cisimciklerini ve kıvrımlı kanalları barındırır.",
      "Kabuk dokusunun piramitler arasına uzanan bölümlerine böbrek sütunu denir.",
    ],
    [
      3,
      "Öz bölgesi ve piramitler",
      "Medulla renalis",
      organ,
      "Böbreğin iç bölgesindeki piramitlerde Henle kulpları ve idrar toplama kanalları bulunur.",
      "Piramitlerin çizgili görünümü paralel kanallardan kaynaklanır.",
    ],
    [
      4,
      "Böbrek çanakları",
      "Calices renales",
      collecting,
      "Piramitlerin uçlarından gelen idrarı alır ve havuzcuğa iletir.",
      "Her piramidin ucunu saran küçük çanağı bul.",
    ],
    [
      5,
      "Havuzcuk",
      "Pelvis renalis",
      collecting,
      "Böbrek çanaklarından gelen idrarın üretere aktığı huni biçimli boşluktur.",
      "Çanakların tek bir çıkışta birleşmesini izle.",
    ],
    [
      6,
      "İdrar borusu",
      "Ureter",
      collecting,
      "Kas duvarının dalga biçimli hareketleriyle idrarı mesaneye taşır.",
      "Her böbrekten ayrı bir üreter çıkar.",
    ],
    [
      7,
      "Böbrek atardamarı",
      "Arteria renalis",
      organ,
      "Aorttan ayrılır, böbreğe kan getirir ve böbrek içinde dallanır.",
      "Kırmızı dalların piramitlerin arasından kabuğa uzandığını gör.",
    ],
    [
      8,
      "Böbrek toplardamarı",
      "Vena renalis",
      organ,
      "Böbrekten çıkan kanı alt ana toplardamara taşır.",
      "Mavi damarla açık sarı üreterin izlediği yolları karşılaştır.",
    ],
    [
      9,
      "Bowman kapsülü",
      "Capsula glomeruli",
      unit,
      "Glomerulusu saran çift katlı kapsüldür. Süzüntü iki kat arasındaki boşluğa geçer.",
      "Kapsül boşluğu proksimal tüple devam eder.",
    ],
    [
      10,
      "Getirici atardamarcık",
      "Arteriola afferens",
      unit,
      "Kanı glomerulus kılcallarına getirir.",
      "İki damarcıktan daha geniş çizilmiş olanı izle.",
    ],
    [
      11,
      "Götürücü atardamarcık",
      "Arteriola efferens",
      unit,
      "Glomerulustan çıkan kanı nefron kanallarını çevreleyen kılcallara taşır.",
      "Kan arka arkaya iki kılcal ağdan geçer.",
    ],
    [
      12,
      "Glomerulus",
      "Glomerulus",
      unit,
      "Kan basıncının etkisiyle suyun ve küçük çözünmüş maddelerin süzüldüğü kılcal damar yumağıdır.",
      "Kan hücreleri ve büyük proteinlerin çoğu damarda kalır.",
    ],
    [
      13,
      "Proksimal tüp",
      "Tubulus proximalis",
      loop,
      "Süzüntüdeki suyun büyük kısmı ile normal koşullarda glikoz ve amino asitlerin hemen hepsi burada geri emilir.",
      "Bowman kapsülünden sonraki ilk kıvrımlı bölümü izle.",
    ],
    [
      14,
      "Henle kulpunun inen kolu",
      "Crus descendens",
      loop,
      "İnce inen kol suya geçirgendir. Su, yoğunluğu yüksek çevre dokuya osmozla geçer.",
      "Süzüntü öze doğru ilerlerken yoğunlaşır.",
    ],
    [
      15,
      "Henle kulpunun çıkan kolu",
      "Crus ascendens",
      loop,
      "Suyu geçirmez. Tuzların dışarı taşınması öz bölgesindeki yoğunluk farkına katkı sağlar.",
      "Süzüntü kabuğa dönerken seyreltik hâle gelir.",
    ],
    [
      16,
      "Distal tüp",
      "Tubulus distalis",
      loop,
      "İyonların geri emilimi ve salgılanmasıyla vücut sıvılarının dengesine katkıda bulunur.",
      "Henle kulpundan sonra kanal yeniden kıvrılır.",
    ],
    [
      17,
      "İdrar toplama kanalı",
      "Ductus colligens",
      loop,
      "Birden çok nefrondan sıvı alır. ADH etkisiyle suya geçirgenliği artabilir.",
      "Su geri emildikçe geride kalan idrar yoğunlaşır.",
    ],
    [
      18,
      "Podosit",
      "Podocytus",
      unit,
      "Glomerulus kılcallarına sarılan özelleşmiş hücredir. Ayaksı uzantıları arasındaki dar aralıklar süzme engelinin bir parçasıdır.",
      "Açık renkli uzantıların damar yüzeyini nasıl sardığını incele.",
    ],
    [
      19,
      "Tüp çevresi kılcalları",
      "Vasa peritubularia",
      loop,
      "Geri emilen maddeleri kana alır. Bazı maddeler kandan tüpe salgılanır.",
      "Öz bölgesinde Henle kulpuna ve toplama kanalına eşlik eden düz bölümlerine vasa recta denir.",
    ],

    [
      20,
      "Böbrekler",
      "Renes",
      organ,
      "Karın boşluğunun arka duvarında, omurganın iki yanında yer alırlar.",
      "Önden bakarken solda gördüğün sağ böbreğin biraz daha aşağıda olduğuna dikkat et.",
    ],
    [
      21,
      "İdrar kesesi",
      "Vesica urinaria",
      collecting,
      "İki üreterin getirdiği idrarı depolayan kaslı organdır.",
      "Üreterlerin arkadan girişlerini görmek için modeli çevir.",
    ],
    [
      22,
      "Karın aortu",
      "Aorta abdominalis",
      organ,
      "Böbrek atardamarlarının çıktığı ana damardır.",
      "Sağ ve sol böbreğe ayrılan kırmızı dalları izle.",
    ],
    [
      23,
      "Alt ana toplardamar",
      "Vena cava inferior",
      organ,
      "Böbreklerden dönen kanı sağ kulakçığa taşır.",
      "Sol böbrek toplardamarı aortun önünden geçer.",
    ],
    [
      24,
      "Böbrek üstü bezleri",
      "Glandulae suprarenales",
      organ,
      "Böbreğin üstünde yer alan iç salgı bezleridir. İdrar üretimine katılmazlar.",
      "İki bezin biçimini karşılaştırıp endokrin sistemde kesitini aç.",
    ],
    [
      25,
      "Ana kalça atardamarları",
      "Arteriae iliacae communes",
      organ,
      "Karın aortunun alt uçta ayrıldığı iki ana daldır.",
      "İdrar borularının bu damarları nerede çaprazladığına bak.",
    ],
    [
      26,
      "Ana kalça toplardamarları",
      "Venae iliacae communes",
      organ,
      "Birleşerek alt ana toplardamarı oluştururlar.",
      "Mavi damarların birleşme noktasını arkadan izle.",
    ],
    ...transportParts,
  ],
  views: [
    {
      name: "İdrar yolları",
      hash: "yollar",
      labels: [20, 21, 6, 22, 23, 24, 7, 8, 25, 26],
      hint: "Böbrekleri besleyen damarlarla idrarı keseye taşıyan iki üreteri ayırt et. Üreterleri izlemek için modeli arkaya çevir.",
      eye: [0.12, 0.04, 1],
      draw: tract,
    },
    {
      name: "Böbrek kesiti",
      hash: "kesit",
      hint: "Piramitlerin uçlarından çıkan idrarı çanaklardan havuzcuğa ve üretere kadar izle.",
      labels: [1, 2, 3, 4, 5, 6, 7, 8],
      draw: section,
      eye: [0.12, 0.05, 1],
    },
    {
      name: "Nefron",
      hash: "nefron",
      hint: "Açık renkli noktalar süzüntünün yönünü gösterir. Kırmızı ve mavi damarlar kan taşır. Kanal uzunlukları şematiktir.",
      labels: [9, 12, 13, 14, 15, 16, 17, 19],
      motion: "Süzüntü akışı",
      draw: nephron,
    },
    {
      name: "Süzülme",
      hash: "suzulme",
      hint: "Turkuaz noktalar süzülebilen küçük maddeleri temsil eder. Damar yumağından kapsül boşluğuna geçişi izle.",
      labels: [9, 10, 11, 12, 13, 18],
      motion: "Süzülme",
      draw: (ctx) => corpuscle(ctx, true),
    },
    ...transportViews(corpuscle),
  ],
}
