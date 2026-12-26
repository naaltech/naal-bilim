import { lung } from "../atlas/license.ts"
import { red, blue, ivory, amber, grid, path, PI, sin, cos, tau, travel } from "./organ/shape.js"
import { readAtlas, references } from "./hareket/atlas.js"
import { breathParts, breathViews } from "./organ/soluk.js"

const anatomy = await readAtlas(new URL("./organ/lung.bin", import.meta.url))
const air = "Hava yolları",
  lungs = "Akciğer lopları",
  sacs = "Alveoller",
  exchange = "Gaz alışverişi",
  larynx = "Gırtlak",
  muscle = "Solunum kası"
const tissue = 0xe3ac89
const colors = {
  1: tissue,
  2: 0x96babc,
  3: 0xe18664,
  4: 0xe59865,
  5: 0xebae8a,
  7: 0xb96d60,
  8: 0xe18b72,
  9: 0xf2ae92,
  10: 0xc57968,
  11: 0xe59a7d,
  22: 0xd38886,
  23: 0x80adba,
  24: 0xa8c8c3,
  25: 0xcf7966,
  26: 0x96bcba,
  27: 0xda9979,
  28: 0xd37251,
  49: 0xeeb36d,
}
const branches = [1, 2, 3, 4, 5, 25, 26, 28]
const throat = [22, 23, 24, 27, 49]
const regionNames = {
  7: "Sağ alt lop",
  8: "Sağ orta lop",
  9: "Sağ üst lop",
  10: "Sol alt lop",
  11: "Sol üst lop",
}
// HuBMAP atlasında sol taraftaki birleşik bronş bölgeleri ayrı yüzeylerdir.
const segments = [
  [29, 9, "Ön", "anterius", "Göğüs ön duvarına komşudur."],
  [30, 9, "Arka", "posterius", "Üst lobun arkasında, alt lobun üst segmentine komşudur."],
  [31, 9, "Tepe", "apicale", "Akciğerin köprücük kemiğinin üzerine uzanan tepe bölümünü oluşturur."],
  [32, 7, "Üst", "superius", "Arkada, aynı lobun taban segmentlerinin üzerinde bulunur."],
  [33, 7, "Arka taban", "basale posterius", "Diyaframın arka bölümüne yaslanır."],
  [34, 7, "İç taban", "basale mediale", "Tabanın kalbe bakan iç kenarında bulunur."],
  [35, 7, "Dış taban", "basale laterale", "Kaburgalara bakan yan yüzün alt kısmını oluşturur."],
  [36, 7, "Ön taban", "basale anterius", "Alt lobun öne bakan kısmında, orta lobun arkasına uzanır."],
  [37, 8, "İç", "mediale", "Orta lobun kalbe komşu kısmıdır."],
  [38, 8, "Dış", "laterale", "Orta lobun göğüs duvarına komşu kısmıdır."],
  [39, 10, "Üst", "superius", "Sol alt lobun diğer segmentlerinin üzerinde yer alır."],
  [40, 10, "Arka taban", "basale posterius", "Sol tarafta diyaframın arkasına doğru uzanır."],
  [
    41,
    10,
    "İç taban",
    "basale mediale",
    "Sol alt lobun ön taban segmentiyle ortak bir bronştan hava alabilir.",
  ],
  [42, 10, "Dış taban", "basale laterale", "Alt lobun dış yüzünden diyaframa kadar uzanır."],
  [
    43,
    10,
    "Ön taban",
    "basale anterius",
    "İç taban segmentiyle birlikte tek bir bölge olarak da sınıflandırılır.",
  ],
  [
    44,
    11,
    "Alt dilcik",
    "lingulare inferius",
    "Kalp çentiğinin altında kalan dilciğin alt bölümünü oluşturur.",
  ],
  [45, 11, "Tepe", "apicale", "Sol akciğerin tepesindedir. Arka segmentle ortak bronşu olabilir."],
  [46, 11, "Ön", "anterius", "Üst lobun göğüs ön duvarına bakan kısmıdır."],
  [47, 11, "Arka", "posterius", "Tepe segmentiyle birlikte tek bir bölge olarak da sınıflandırılır."],
  [48, 11, "Üst dilcik", "lingulare superius", "Sol üst lobun dil biçimindeki uzantısının üst bölümüdür."],
]
const regions = segments.map(([id]) => id)
function include(ctx, ids, parent) {
  for (const id of ids) ctx.mesh(id, anatomy.get(id)[0].geometry, colors[id], parent)
}
function airway(ctx) {
  include(ctx, branches)
  for (const [id, p] of [
    [1, [0, 34, 18]],
    [2, [-4, 21, 11]],
    [25, [-2, 1, 2]],
    [3, [-9, -4, -1]],
    [4, [11, -8, -4]],
    [26, [31, 3, 10]],
    [5, [-39, 11, 4]],
    [28, [19, -13, -8]],
  ])
    ctx.pin(id, p)
}
function thorax(ctx) {
  const body = ctx.group(),
    diaphragm = ctx.group()
  include(ctx, [...throat, 1, 2, 3, 4, 25, 28])
  for (const [key, id] of segments) ctx.mesh(id, anatomy.get(key)[0].geometry, colors[id], body)
  function dome(u, v) {
    const a = (u - 0.5) * 2
    const x = a * 58 + 1,
      z = 42 * (v - 0.5) * 2 * Math.sqrt(1 - a * a)
    return [x, -50 - 13 * a * a - 0.011 * z * z + 5 * sin(4 * a) ** 2 - 1 * a, z]
  }
  ctx.mesh(12, grid(84, 40, dome), 0xc67456, diaphragm).userData.fiberAxis = 2
  for (let i = 1; i < 42; i++)
    ctx.tube(
      12,
      path(14, (t) => dome(i / 42, t)),
      0.27,
      0xf7ae8a,
      diaphragm,
    )
  ctx.animate((t) => {
    const f = (1 - cos(tau * t)) * 0.5
    diaphragm.position.y = -5 * f
    body.scale.set(1 + 0.034 * f, 1 + 0.06 * f, 1 + 0.04 * f)
    body.position.y = -1.5 * f
  })
  for (const [id, p] of [
    [1, [-2, 34, 15]],
    [2, [-3, 23, 13]],
    [7, [-36, -49, 2]],
    [8, [-30, -32, 30]],
    [9, [-23, 10, 21]],
    [10, [37, -42, 2]],
    [11, [33, 8, 20]],
    [12, [0, -54, 23]],
  ])
    ctx.pin(id, p)
}
function segmentView(ctx) {
  const palette = [
    0xefaa85, 0xd37a5a, 0xf4ca87, 0x93b5a9, 0x779aa2, 0x9d82a0, 0xb77c71, 0xd89973, 0xe99781, 0xd46e55,
  ]
  include(ctx, branches)
  for (const [id] of segments) {
    const { geometry, center } = anatomy.get(id)[0]
    const surface = ctx.mesh(id, geometry, palette[(id - 29) % 10])
    ctx.animate((t) => {
      const f = 0.085 + 0.45 * (1 - cos(tau * t)) * 0.5
      surface.position.copy(center).multiplyScalar(f)
    })
  }
}
function larynxView(ctx) {
  include(ctx, [...throat, 1, 2])
  ctx.pin(2, [-4, 28, 16])
  ctx.pin(1, [1, 16, 5])
}
function cluster(ctx) {
  const { tube, ball, pin } = ctx
  tube(
    6,
    [
      [0, 54, 0],
      [0, 39, 0],
      [1, 24, 0],
    ],
    [10, 9, 8],
    tissue,
  )
  for (let i = 0; i < 8; i++) ctx.ring(6, [0, 52 - i * 3.4, 0], 9 - i * 0.1, 0.65, 0xf8d1a5, [PI / 2, 0, 0])
  for (const side of [-1, 1]) {
    tube(
      14,
      [
        [0, 25, 0],
        [side * 13, 11, 0],
        [side * 18, -11, 0],
      ],
      [8, 7, 6],
      ivory,
    )
    tube(
      side < 0 ? 15 : 16,
      [
        [side * 20, 52, -4],
        [side * 22, 30, -2],
        [side * 31, 8, 2],
        [side * 38, -7, 0],
      ],
      [5, 4, 3, 2],
      side < 0 ? blue : red,
    )
    const count = 7
    for (let i = 0; i < count; i++) {
      const a = (i * tau) / count
      const p = [side * (20 + 14 * sin(a)), 14 * cos(a) - 8, 6 * sin(3 * a)]
      ball(13, p, [11, 12, 11], i % 2 ? 0xf7b7a4 : 0xe6927a, [0, 0, -a])
      for (let j = 0; j < 3; j++) {
        const d = (j * PI) / 3
        tube(
          17,
          path(28, (t) => {
            const f = t * tau,
              b = d + 0.22 * sin(4 * f)
            return [p[0] + 11.1 * cos(f) * cos(b), p[1] + 11.8 * cos(f) * sin(b), p[2] + 11.1 * sin(f)]
          }),
          0.68,
          i < 3 ? (j === 0 ? blue : 0x975683) : j === 2 ? red : 0xba5160,
        )
      }
    }
    ball(13, [20 * side, -8, 5], 12, 0xf7b098)
  }
  pin(6, [0, 43, 9])
  pin(14, [-9, 17, 5])
  pin(15, [-22, 32, 1])
  pin(16, [22, 31, 2])
  pin(17, [-36, -4, 14])
  pin(13, [21, -11, 16])
}
function diffusion(ctx) {
  const { tube, ball, mesh, pin } = ctx
  const h = (x) => -4 * cos(x / 18)
  mesh(
    18,
    grid(48, 14, (u, v) => [u * 116 - 58, 2 + h(u * 116 - 58), v * 36 - 18]),
    0xf1ad88,
  )
  for (let i = 0; i < 5; i++) {
    const x = i * 24 - 48
    ball(18, [x, h(x) + 2, 0], [10, 2.8, 9], 0xe5a27a)
    ball(18, [x, h(x) + 3, 0], [4, 2.4, 5], 0x995567)
  }
  // Kılcal damar boyuna kesilmiş: ön yarısı kaldırıldı, alyuvarlar içinde görünür.
  for (const s of [-1, 1]) {
    const tone = s < 0 ? 0x89abc4 : 0xe79080
    mesh(
      17,
      grid(22, 16, (u, v) => {
        const x = s * 59 * u
        return [x, h(x) - 13 + 11 * cos(PI * v), -5 - 11 * sin(PI * v)]
      }),
      tone,
    )
    for (const e of [1, -1])
      tube(
        17,
        path(22, (t) => [s * 59 * t, h(s * 59 * t) - 13 + e * 11, -5]),
        1.3,
        tone,
      )
  }
  for (let i = 0; i < 6; i++) {
    const x = -48 + i * 19
    mesh(
      19,
      grid(28, 34, (u, v) => {
        const r = 8 * sin(u * PI)
        return [
          x + r * cos(v * tau),
          h(x) - 13 + 4 * cos(u * PI) * (1.6 - 0.95 * cos(u * PI) ** 2) + r * 0.26 * cos(v * tau),
          -5 + r * sin(v * tau),
        ]
      }),
      i < 3 ? 0x9e485a : red,
    )
  }
  for (const [id, x, c, lane, cell] of [
    [20, -19, 0x2a958e, -12, -10],
    [21, 22, amber, 12, 9],
  ]) {
    for (let i = 0; i < 4; i++) {
      const p = [x + 11 * (i - 1.5), 28 + 5 * cos(4 * i), 7 * sin(3 * i)]
      // Her molekül kendi ekseninde; CO₂'ler komşusuyla tek zincir gibi dizilmesin.
      const a = 0.52 + 1.15 * i
      const d = [3 * cos(a), 3 * sin(a)]
      // Oksijen atomları iki molekülde de aynı boyda; CO₂'de ortadaki karbon biraz büyük.
      ball(id, p, id === 21 ? 2.3 : 1.9, c)
      ball(id, [p[0] + d[0], p[1] + d[1], p[2]], 1.9, c)
      if (id === 21) ball(id, [p[0] - d[0], p[1] - d[1], p[2]], 1.9, c)
    }
    // Noktalar iki epitel hücresinin arasındaki ince duvarı geçer. O₂ bir alyuvarda biter,
    // CO₂ komşu alyuvardan çıkar; iki geçiş aynı bölgede olur.
    const points = [
      [lane, 24, 6],
      [lane, 10, 5],
      [lane, -1, 3],
      [cell + (lane - cell) * 0.4, h(cell) - 11, -1],
      [cell, h(cell) - 13, -3],
    ]
    travel(ctx, id === 20 ? points : points.reverse(), c, 1.6, 5, 0, 2)
    // O₂ işareti soldan ikinci, CO₂ işareti sağdan ikinci molekülde; etiket sütunları ayrışsın.
    const k = id === 20 ? 1 : 2
    pin(id, [x + 11 * (k - 1.5), 28 + 5 * cos(4 * k), 7 * sin(3 * k) + 2])
  }
  pin(18, [-50, h(-50) + 4, 6])
  pin(17, [38, h(38) - 13 + 11 * cos(2.55), -5 - 11 * sin(2.55)])
  pin(19, [-27, h(-27) - 13, 1])
}

export default {
  sources: [
    lung,
    ...references,
    "Akciğerler, bronş ağacı ve gırtlak NLM Visible Human Male verilerinden hazırlanan HuBMAP modelinden uyarlandı. Yüzeyler sadeleştirildi, yeniden ölçeklendi ve renklendirildi. Diyafram, plevra, solunum hareketi ve mikroskobik görünümler şematiktir.",
    "Biyotik 2026 · Föy 8, s. 5–8",
    [
      "OpenStax · Soluk alıp verme",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing",
    ],
    [
      "Akciğer damarları ve segmentlerin sınıflandırılması",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC6039811/",
    ],
    ["NHLBI · Solunum ve gaz alışverişi", "https://www.nhlbi.nih.gov/health/lungs/breathing-benefits"],
    [
      "OpenStax · Solunum yollarının yapısı",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-1-organs-and-structures-of-the-respiratory-system",
    ],
  ],
  parts: [
    [
      1,
      "Soluk borusu",
      "Trachea",
      air,
      "Havayı gırtlaktan iki ana bronşa taşır. İç yüzeyindeki siller mukusu yutağa doğru sürükler.",
      "Soluk borusunun çatallandığı noktayı bul.",
    ],
    [
      2,
      "Kıkırdak halkalar",
      "Cartilagines tracheales",
      air,
      "C biçimli kıkırdaklar soluk borusunun kapanmasını önler.",
      "Modeli çevirip halkaların arkada açık kaldığını gör.",
    ],
    [
      3,
      "Sağ ana bronş",
      "Bronchus principalis dexter",
      air,
      "Sağ akciğere hava taşır. Sol ana bronştan daha dik, kısa ve geniştir.",
      "Önden bakınca sağ akciğer senin solundadır.",
    ],
    [
      4,
      "Sol ana bronş",
      "Bronchus principalis sinister",
      air,
      "Sol akciğere hava taşır. Aort yayının altından geçer.",
      "Sağ ana bronşa göre daha yatay seyreder.",
    ],
    [
      5,
      "Bronş dalları",
      "Bronchi",
      air,
      "Ana bronşlar önce loplara sonra daha küçük akciğer bölgelerine giden dallara ayrılır.",
      "Uçlara doğru ilerledikçe hava yollarının çapı küçülür.",
    ],
    [
      6,
      "Bronşçuk",
      "Bronchiolus",
      air,
      "Duvarında kıkırdak bulunmayan ince hava yoludur. Düz kasları çapını değiştirebilir.",
      "Son dalları izleyerek gaz alışverişinin gerçekleştiği bölgeye ulaş.",
    ],
    [
      7,
      "Sağ alt lop",
      "Lobus inferior dexter",
      lungs,
      "Sağ akciğerin diyaframa yaslanan alt bölümüdür.",
      "Nefes alırken alt kenarın aşağıya ilerleyişini izle.",
    ],
    [
      8,
      "Sağ orta lop",
      "Lobus medius",
      lungs,
      "Sağ akciğerin yatay ve eğik yarıkları arasında yer alır.",
      "Sol akciğerde ayrı bir orta lop bulunmaz.",
    ],
    [
      9,
      "Sağ üst lop",
      "Lobus superior dexter",
      lungs,
      "Sağ akciğerin tepesini oluşturur.",
      "Yatay yarık bu lobu orta loptan ayırır.",
    ],
    [
      10,
      "Sol alt lop",
      "Lobus inferior sinister",
      lungs,
      "Sol akciğerin eğik yarığın altında kalan bölümüdür.",
      "Tabanı diyaframın sol kubbesinin üzerindedir.",
    ],
    [
      11,
      "Sol üst lop",
      "Lobus superior sinister",
      lungs,
      "Sol akciğerin üst bölümüdür. Ön kenarında kalbe yer açan bir çentik vardır.",
      "Akciğerlerin iç kenarlarını karşılaştır.",
    ],
    [
      12,
      "Diyafram",
      "Diaphragma",
      muscle,
      "Göğüs boşluğunu karın boşluğundan ayıran kubbe biçimli kastır. Kasılınca aşağı iner ve göğüs boşluğu genişler.",
      "Akciğerler genişlerken içerideki basınç düşer ve hava içeri girer.",
    ],
    [
      13,
      "Alveol",
      "Alveolus pulmonis",
      sacs,
      "İnce duvarlı hava keseciğidir. Çok sayıda alveol gaz alışverişi için geniş bir yüzey oluşturur.",
      "Alveolü saran ince kılcal damarları bul.",
    ],
    [
      14,
      "Alveol kanalı",
      "Ductus alveolaris",
      sacs,
      "Solunum bronşçuklarının devamındaki kanaldır. Duvarına çok sayıda alveol açılır.",
      "Havanın birden çok keseciğe ulaşabildiğini gör.",
    ],
    [
      15,
      "Akciğer atardamarı dalı",
      "Ramus arteriae pulmonalis",
      sacs,
      "Kalbin sağ karıncığından çıkan, oksijeni az kanı alveol kılcallarına getirir.",
      "Mavi damarın incelerek kılcal ağa ulaştığı yeri bul.",
    ],
    [
      16,
      "Akciğer toplardamarı dalı",
      "Ramus venae pulmonalis",
      sacs,
      "Oksijence zenginleşen kanı sol kulakçığa taşıyan damarlara katılır.",
      "Kırmızı damarı kılcal ağdan yukarı doğru izle.",
    ],
    [
      17,
      "Kılcal damar",
      "Vas capillare",
      exchange,
      "Alveol ile kan arasındaki kısa mesafe gazların hızla yayılmasını sağlar.",
      "Kan hücreleri damar içinde kalırken gazlar duvardan geçer.",
    ],
    [
      18,
      "Alveol epiteli",
      "Epithelium alveolare",
      exchange,
      "Yassı hücreler difüzyon mesafesini kısaltır. Tip II hücrelerin salgıladığı sürfaktan yüzey gerilimini azaltır.",
      "İnce tabakanın üstü hava, altı kılcal damardır.",
    ],
    [
      19,
      "Alyuvar",
      "Erythrocytus",
      exchange,
      "Hemoglobin içerir ve oksijenin büyük kısmını bu proteine bağlı taşır.",
      "Kana geçen oksijen alyuvarlara girer.",
    ],
    [
      20,
      "Oksijen",
      "O₂",
      exchange,
      "Kısmi basıncının yüksek olduğu alveolden kana doğru yayılır.",
      "Turkuaz noktaların kılcala doğru hareketini izle.",
    ],
    [
      21,
      "Karbondioksit",
      "CO₂",
      exchange,
      "Net geçişi kandan alveole doğrudur. Soluk verirken dışarı atılır.",
      "Turuncu noktalar oksijenle ters yönde ilerler.",
    ],
    [
      22,
      "Gırtlak kapağı",
      "Epiglottis",
      larynx,
      "Yutma sırasında gırtlak girişini koruyan yapılardan biridir. Elastik kıkırdak içerir.",
      "Dil köküne komşu yaprak biçimli uzantıyı bul.",
    ],
    [
      23,
      "Kalkan kıkırdak",
      "Cartilago thyroidea",
      larynx,
      "Gırtlağın ön ve yan duvarlarını oluşturur. Ses tellerinin ön uçları bu kıkırdağa tutunur.",
      "Önde birleşen iki levha gırtlak çıkıntısını oluşturur.",
    ],
    [
      24,
      "Halka kıkırdak",
      "Cartilago cricoidea",
      larynx,
      "Gırtlağın alt ucunda tam bir halka oluşturur.",
      "Arkadaki geniş bölümünü soluk borusunun arkası açık kıkırdaklarıyla karşılaştır.",
    ],
    [
      25,
      "Soluk borusu mahmuzu",
      "Carina tracheae",
      air,
      "Soluk borusunun iki ana bronşa ayrıldığı yerdeki çıkıntıdır.",
      "Bu bölgenin uyarılması öksürük refleksini başlatabilir.",
    ],
    [
      26,
      "Bronş kıkırdakları",
      "Cartilagines bronchiales",
      air,
      "Bronş duvarını desteklerler. Hava yolları inceldikçe halkalar yerini küçük kıkırdak plaklara bırakır.",
      "Bronşçuklarda kıkırdak bulunmaz.",
    ],
    [
      27,
      "İbriksi kıkırdaklar",
      "Cartilagines arytenoideae",
      larynx,
      "Ses tellerinin arka uçlarının tutunduğu iki hareketli kıkırdaktır.",
      "Hareketleri ses telleri arasındaki açıklığı değiştirir.",
    ],
    [
      28,
      "Lop bronşları",
      "Bronchi lobares",
      air,
      "Ana bronşlardan ayrılan bu dalların her biri bir akciğer lobuna hava taşır.",
      "Sağda üç, solda iki lop bronşu bulunur.",
    ],
    ...segments.map(([id, lobe, title, latin, description]) => [
      id,
      title +
        (/taban|dilcik|Tepe/.test(title) ? " segmenti" : " segment") +
        (lobe < 10 ? " · Sağ" : " · Sol"),
      "Segmentum " + latin,
      regionNames[lobe] + " segmentleri",
      regionNames[lobe] + " içinde bir bronş dalının havalandırdığı bölgedir.",
      description,
    ]),
    [
      49,
      "Boynuzsu kıkırdaklar",
      "Cartilagines corniculatae",
      larynx,
      "İbriksi kıkırdakların tepesindeki küçük, çift kıkırdaklardır.",
      "Gırtlağın arka yüzündeki iki küçük çıkıntıyı bul.",
    ],
    ...breathParts,
  ],
  views: [
    {
      name: "Akciğerler",
      hash: "akcigerler",
      hint: "Sağda üç, solda iki lop var. Soluk alırken diyaframın inişini ve akciğerlerin genişlemesini izle.",
      labels: [1, 7, 8, 9, 11, 12, 10, 23],
      motion: "Bir soluk",
      samples: [0.5],
      seconds: 5,
      covered: Object.fromEntries([7, 8, 9, 10, 11].map((id) => [id, [7, 8, 9, 10, 11]])),
      // Alt loplar en geniş yüzleriyle arkada durur.
      facing: { 7: [-0.42, 0.1, -0.9], 10: [0.42, 0.1, -0.9] },
      draw: thorax,
    },
    {
      name: "Bronş ağacı",
      hash: "brons",
      hint: "Ana bronşlardan lop bronşlarına, oradan ince segment dallarına ilerle. Kıkırdak plaklar açık mavi renkte.",
      labels: [1, 3, 4, 5, 26, 28, 25, 2],
      draw: airway,
    },
    {
      name: "Segmentler",
      hash: "segment",
      hint: "Bir bronş dalının havalandırdığı bölgeye segment denir. Modelde 20 bölge ayrı gösterildi. Soldaki bazı segmentler birlikte de sınıflandırılır.",
      labels: [29, 31, 37, 44, 45, 46, 38, 43],
      motion: "Segmentleri ayır",
      samples: [0.5],
      // Bir segmenti yalnız aynı akciğerdeki komşuları örter, kalbe bakan yüzler de görülebilsin.
      // Sol iç taban segmentini komşuları her yönden kapatır, o bütün olarak gösterilir.
      covered: Object.fromEntries(regions.filter((id) => id !== 41).map((id) => [id, regions.filter((other) => other < 39 === id < 39)])),
      // Arkada ve yanlarda kalan segmentler önden bakınca yalnız iç yüzlerini gösterir.
      facing: {
        30: [-0.4, 0.34, -0.85],
        32: [0.34, 0.17, -0.93],
        33: [0.26, 0, -0.97],
        34: [0.32, -0.34, 0.88],
        35: [-0.98, 0.05, -0.17],
        36: [-0.95, -0.26, 0.17],
        38: [-0.86, 0.09, 0.5],
        39: [-0.41, 0.26, -0.88],
        40: [-0.5, 0, -0.87],
        42: [0.9, 0.14, -0.42],
        43: [0.96, -0.26, -0.08],
        44: [-0.6, -0.34, 0.72],
        47: [0.38, 0.42, -0.82],
        48: [0.55, -0.26, 0.79],
      },
      draw: segmentView,
    },
    {
      name: "Gırtlak",
      hash: "girtlak",
      hint: "Gırtlağın arkasından bakıyorsun. İbriksi kıkırdakları ve hemen üzerlerindeki küçük boynuzsu kıkırdakları bul.",
      labels: [22, 23, 24, 27, 49, 1, 2],
      draw: larynxView,
      eye: [-0.45, 0.2, -1],
    },
    {
      name: "Alveoller",
      hash: "alveol",
      hint: "Keseciklerin dış yüzeyindeki kılcal ağı incele. Mavi damar oksijeni az, kırmızı damar oksijeni bol kan taşır.",
      labels: [6, 13, 14, 15, 16, 17],
      draw: cluster,
      eye: [0.17, 0.13, 1],
    },
    {
      name: "Gaz geçişi",
      hash: "difuzyon",
      hint: "Üstte alveol havası, altta kan var. Noktalar iki gazın net geçiş yönlerini gösteriyor.",
      labels: [17, 18, 19, 20, 21],
      motion: "Difüzyon",
      draw: diffusion,
      eye: [0, 0.22, 1],
    },
    ...breathViews({ anatomy, segments, colors }),
  ],
}
