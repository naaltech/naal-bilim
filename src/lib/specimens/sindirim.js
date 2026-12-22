import { readAtlas, references } from "./hareket/atlas.js"
import { red, blue, ivory, amber, rose, lobe, loft, sin, cos, PI, travel } from "./organ/shape.js"
const digestive = "Sindirim kanalı",
  glands = "Yardımcı organlar",
  micro = "Emilim yüzeyi"
const pink = 0xe88f83,
  peach = 0xf3b38a,
  olive = 0x73a458

function abdomen(ctx, detailed = false) {
  const { tube, ball, pin } = ctx
  const liver = [
    [-43, 8],
    [-41, 27],
    [-23, 34],
    [6, 31],
    [21, 25],
    [11, 19],
    [-5, 14],
    [-19, 8],
    [-32, 2],
  ]
  function organ(id, c, outline, p, d) {
    if (detailed) lobe(ctx, id, c, outline, p, d)
    else
      lobe(
        ctx,
        id,
        c,
        outline.map(([x, y]) => [x * 0.72, y * 0.72 + 6]),
        [p[0] * 0.72, p[1] * 0.72 + 6, p[2] * 0.72],
        d * 0.72,
      )
  }
  organ(13, 0xa8473c, liver, [-20, 21, detailed ? 0 : 8], 8)
  organ(
    14,
    olive,
    [
      [-24, 10],
      [-18, 12],
      [-15, 7],
      [-16, 1],
      [-21, -1],
      [-25, 3],
    ],
    [-20, 6, 7],
    5,
  )
  organ(
    15,
    amber,
    [
      [-14, -14],
      [-8, -9],
      [10, -8],
      [34, -5],
      [38, -10],
      [21, -16],
      [6, -17],
      [-5, -24],
      [-14, -22],
    ],
    [-2, -14, 1],
    5,
  )
  const duodenum = [
    [-4, -7, -1],
    [-18, -11, -2],
    [-18, -25, -2],
    [-5, -30, -3],
    [8, -27, -2],
    [11, -22, -1],
  ]
  tube(
    6,
    detailed ? duodenum : duodenum.map(([x, y, z]) => [x * 0.72, y * 0.72 + 6, z]),
    detailed ? 5.6 : 3.9,
    peach,
  )
  if (!detailed) return
  for (let i = 0; i < 24; i++) {
    const x = i * 1.88 - 10,
      y = -16 + 0.17 * x
    ball(15, [x, y + sin(i * 4) * 2, 4], [3.7, 3.7, 2.2], i % 2 ? 0xf3b965 : amber)
  }
  tube(
    16,
    [
      [-19, 10, 11],
      [-12, 8, 11],
      [-7, 4, 11],
    ],
    1.55,
    olive,
  )
  tube(
    16,
    [
      [-17, 22, 7],
      [-6, 16, 8],
      [-6, 6, 10],
      [-9, -2, 9],
      [-16, -15, 4],
    ],
    1.56,
    olive,
  )
  tube(
    16,
    [
      [4, 22, 6],
      [-2, 18, 7],
      [-6, 16, 8],
    ],
    1.5,
    olive,
  )
  tube(
    17,
    [
      [34, -10, 5],
      [12, -13, 7],
      [-5, -15, 7],
      [-16, -15, 4],
    ],
    [0.67, 1, 1.32, 1.38],
    ivory,
  )
  for (let i = 0; i < 8; i++) {
    const x = -7 + 5 * i,
      y = -15 + (x + 5) * 0.12
    for (const s of [-1, 1])
      tube(
        17,
        [
          [x, y, 7],
          [x + s * 2, y + s * 3, 6],
        ],
        0.52,
        ivory,
      )
  }
  pin(13, [-27, 23, 7])
  pin(16, [-6, 6, 11])
  pin(15, [15, -11, 6])
  pin(6, [-19, -20, 3])
  pin(17, [4, -14, 8])
}
function system(ctx) {
  const { tube, ball, pin } = ctx
  lobe(
    ctx,
    1,
    pink,
    [
      [-17, 58],
      [-12, 62],
      [1, 62],
      [7, 56],
      [4, 50],
      [-9, 50],
      [-17, 53],
    ],
    [-7, 56, 0],
    5,
  )
  ball(1, [-10, 55, 4], [8, 2.4, 2.2], red)
  for (let i = 0; i < 7; i++) ball(1, [i * 1.8 - 16, 58.5, 4], [1.13, 1.4, 1.25], ivory)
  tube(
    2,
    [
      [1, 58, 0],
      [6, 54, 0],
      [5, 47, -1],
    ],
    [5, 4.6, 3.3],
    rose,
  )
  tube(
    3,
    [
      [5, 47, -1],
      [4, 34, -1],
      [7, 24, 0],
    ],
    3.42,
    pink,
  )
  for (let i = 0; i < 7; i++)
    ball(18, [10 + 2 * cos(i * 2), 55 + 4 * sin(i * 2), 3], [2.65, 2.83, 2.34], amber)
  tube(
    18,
    [
      [10, 54, 4],
      [4, 56, 5],
      [-1, 56, 4],
    ],
    0.66,
    amber,
  )
  lobe(
    ctx,
    4,
    pink,
    [
      [6, 25],
      [11, 24],
      [19, 29],
      [27, 23],
      [28, 12],
      [18, 1],
      [3, -3],
      [-4, 2],
      [0, 8],
      [8, 12],
    ],
    [16, 13, 0],
    9,
  )
  abdomen(ctx)
  const small = [
    [8, -10, 0],
    [16, -14, -2],
    [17, -21, -5],
    [-12, -19, -6],
    [-18, -24, -7],
    [-13, -28, -6],
    [14, -28, -5],
    [17, -34, -1],
    [8, -37, 1],
    [3, -28, 2],
    [6, -15, 2],
    [-4, -15, 1],
    [-6, -30, 1],
    [-12, -35, 0],
    [-17, -30, 0],
    [-16, -17, 0],
    [-10, -16, 0],
    [-11, -25, 3],
    [-18, -36, 3],
    [-24, -37, 2],
  ]
  tube(7, small, 3.55, peach)
  const colon = [
    [-25, -40, 2],
    [-26, -23, 3],
    [-25, -9, 4],
    [-22, -4, 6],
    [-5, -7, 7],
    [12, -7, 8],
    [26, -3, 6],
    [27, -22, 5],
    [26, -37, 4],
    [21, -43, 4],
    [12, -44, 3],
    [8, -40, 3],
    [1, -43, 3],
    [0, -50, 3],
  ]
  tube(10, colon, 4.35, rose)
  for (let i = 1; i < colon.length; i++) {
    const p = colon[i - 1],
      q = colon[i]
    const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 4.5)
    for (let j = 0; j < n; j++)
      ball(
        10,
        p.map((v, k) => v + ((q[k] - v) * j) / n),
        4.94,
        pink,
      )
  }
  tube(
    10,
    colon.map(([x, y, z]) => [x, y, z + 4.52]),
    0.65,
    0xf2b494,
  )
  ball(8, [-25, -40, 4], [5.2, 6.8, 5.1], rose)
  tube(
    9,
    [
      [-24, -45, 4],
      [-22, -49, 4],
      [-17, -51, 5],
      [-17, -55, 3],
    ],
    [1.5, 1.2, 1.1, 0.55],
    rose,
  )
  tube(
    11,
    [
      [0, -48, 3],
      [-1, -55, 2],
      [1, -61, 2],
    ],
    [4, 5, 3],
    rose,
  )
  ctx.ring(12, [1, -61, 2], 2.85, 0.92, 0xa64943, [PI / 2, 0, 0])
  pin(3, [4.6, 44, 1.5])
  pin(4, [23, 9, 8])
  pin(7, [-6, -21, 5])
  pin(10, [27, -22, 9])
  pin(13, [-18, 22, 12])
  pin(14, [-14, 7, 8])
  pin(18, [11, 54, 7])
}

function stomach(ctx) {
  const { tube, pin } = ctx
  const outer = [
    [-6, 31],
    [4, 31],
    [21, 42],
    [40, 33],
    [43, 7],
    [33, -18],
    [7, -33],
    [-25, -28],
    [-38, -11],
    [-27, -3],
    [-11, -9],
    [1, -1],
  ]
  const center = [15, 3, 0]
  tube(
    3,
    [
      [-7, 57, -3],
      [-6, 40, -3],
      [-1, 24, -3],
    ],
    7.7,
    pink,
  )
  tube(
    6,
    [
      [-33, -9, -3],
      [-48, -13, -3],
      [-49, -32, -3],
      [-29, -44, -3],
      [-7, -42, -3],
    ],
    8,
    peach,
  )
  lobe(ctx, 4, rose, outer, center, [23, 1])
  lobe(
    ctx,
    19,
    0xd2655b,
    outer.map(([x, y]) => [0.86 * x + 2, 0.86 * y]),
    [15, 3, 7],
    [6, -5],
  )
  for (let i = 0; i < 8; i++) {
    const d = i * 3.15
    tube(
      19,
      [
        [7 + 0.95 * d, 23 + 5 * sin(i * 0.5), 6],
        [7 + 1.23 * d, 11, 6],
        [5 + 1.22 * d, -1, 6],
        [-3 + d, -11 - 0.45 * d, 7],
        [-16, -10 - 0.58 * d, 7],
        [-26, -10 - 0.29 * d, 7],
      ],
      [0.42, 1.02, 1.25, 1.15, 1, 0.37],
      0xf19a80,
    )
  }
  tube(
    5,
    [
      [-29, -5, 6],
      [-29, -11, 8],
      [-34, -18, 4],
    ],
    2.74,
    ivory,
  )
  pin(19, [23, 8, 7])
  pin(4, [38, 23, 1])
  pin(5, [-29, -12, 10])
  travel(
    ctx,
    [
      [-7, 56, 6],
      [-5, 34, 8],
      [17, 18, 10],
      [22, -5, 10],
      [4, -18, 11],
      [-17, -16, 10],
      [-34, -11, 9],
      [-46, -20, 7],
      [-40, -37, 6],
      [-12, -42, 6],
    ],
    amber,
    2.45,
    3,
  )
}

function villus(ctx) {
  const { tube, ball, pin } = ctx
  ctx.box(20, [0, -40, -3], [108, 15, 32], peach)
  for (const side of [-1, 1]) {
    loft(ctx, 20, peach, [
      [side * 37, -37, 13, 12],
      [side * 37, -26, 12, 12],
      [side * 40, 4, 10, 10],
      [side * 38, 18, 7, 7],
      [side * 38, 23, 0, 0],
    ])
  }
  lobe(
    ctx,
    20,
    0xf5c092,
    [
      [-20, -35],
      [-16, 22],
      [-12, 36],
      [0, 44],
      [13, 36],
      [17, 20],
      [21, -35],
    ],
    [0, 3, -2],
    [17, 2],
  )
  tube(
    22,
    [
      [0, -53, 2],
      [-1, -27, 3],
      [1, 6, 4],
      [0, 26, 3],
    ],
    [4, 4, 3.2, 2.5],
    olive,
  )
  ball(22, [0, 26, 3], 2.55, olive)
  for (const s of [-1, 1]) {
    const c = s < 0 ? red : blue
    tube(
      21,
      [
        [s * 12, -53, 4],
        [s * 10, -20, 5],
        [s * 11, 6, 6],
        [s * 9, 24, 5],
        [s * 6, 32, 4],
        [0, 35, 4],
      ],
      [2.55, 2.1, 1.85, 1.5, 1.18, 1.05],
      c,
    )
    for (let j = 0; j < 8; j++) {
      const y = -28 + j * 7.75
      tube(
        21,
        [
          [10 * s, y, 6],
          [s * 5, y + 3, 8],
          [0, y + 1, 8],
        ],
        0.89,
        c,
      )
    }
  }
  const epithelial = (x, y, a) => {
    const c = cos(a),
      s = sin(a)
    ball(23, [x, y, 3], [4.45, 2.42, 4.3], 0xf19976, [0, 0, a])
    ball(23, [x - c, y - s, 6.82], [1.6, 1.12, 0.75], 0xaa5360, [0, 0, a])
    for (const d of [-1, 0, 1])
      tube(
        24,
        [
          [x + 3 * c - d * s, y + 3 * s + d * c, 4],
          [x + 5.6 * c - d * s, y + 5.6 * s + d * c, 4],
        ],
        0.38,
        ivory,
      )
  }
  for (let j = 0; j < 14; j++)
    for (const s of [-1, 1]) epithelial(s * (20 - 0.26 * j), -31 + 4.22 * j, s === 1 ? 0.05 : PI - 0.05)
  for (let j = 1; j <= 12; j++) {
    const a = (j * PI) / 13
    epithelial(16.6 * cos(a), 24 + 17 * sin(a), a)
  }
  pin(20, [37, -5, 9])
  pin(21, [10, 2, 8])
  pin(22, [0, -20, 7])
  pin(23, [-18, 10, 6])
  pin(24, [20.85, 18.9, 4])
  travel(
    ctx,
    [
      [30, 19, 7.5],
      [17, 21, 7.5],
      [10, 20, 7],
      [10, -15, 6.5],
      [12, -47, 6.5],
    ],
    0x37cbd2,
    1.37,
    6,
  )
  travel(
    ctx,
    [
      [-29, 30, 7.5],
      [-13, 32, 7.5],
      [0, 24, 6.5],
      [0, -46, 6.5],
    ],
    0xffd337,
    1.52,
    6,
  )
}

const atlas = await readAtlas(new URL("./organ/karin.bin", import.meta.url))

function organs(c) {
  const colors = {
    3: 0xd58776,
    4: 0xe09480,
    6: 0xe0a272,
    7: 0xf1b98f,
    9: 0xb26868,
    10: 0xc87d74,
    11: 0xc47878,
    13: 0xa5493c,
    14: olive,
    15: 0xe6a753,
    16: 0x839352,
    25: 0x98546a,
    26: 0xe8ac8a,
  }
  const root = c.group()
  root.scale.setScalar(0.28)
  root.position.set(0, -45, -32)
  for (const [id, items] of atlas)
    for (const { geometry } of items) {
      const organ = c.mesh(id, geometry, colors[id], root)
      if (id === 13 || id === 4)
        c.animate((t) => {
          organ.position.y = (id === 13 ? 65 : 35) * t
          organ.position.x = (id === 13 ? -118 : 106) * t
        })
    }
  // Kutunun ortası ince bağırsak kıvrımlarına düşer. İşareti enine kolonun ön yüzüne koy.
  c.pin(10, [8, 1, 22.5])
}

export default {
  sources: [
    ...references,
    [
      "NIDDK · Sindirim sisteminin işleyişi",
      "https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works",
    ],
    [
      "OpenStax · İnce ve kalın bağırsak",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines",
    ],
  ],
  parts: [
    [
      1,
      "Ağız",
      "Cavitas oris",
      digestive,
      "Dişler besinleri parçalar. Dil, besinleri tükürükle karıştırıp lokma hâline getirir.",
      "Nişastanın kimyasal sindirimi ağızda başlar.",
    ],
    [
      2,
      "Yutak",
      "Pharynx",
      digestive,
      "Yutma sırasında lokmayı ağızdan yemek borusuna iletir.",
      "Solunum ve sindirim yolları burada kesişir.",
    ],
    [
      3,
      "Yemek borusu",
      "Oesophagus",
      digestive,
      "Duvarındaki kasların art arda kasılması lokmayı mideye iter.",
      "Bu dalga benzeri harekete peristaltizm denir.",
    ],
    [
      4,
      "Mide",
      "Gaster",
      digestive,
      "Besinleri çalkalayarak mide öz suyuyla karıştırır. Asitli ortamda pepsin proteinleri parçalamaya başlar.",
      "Mide çıkışında oluşan yarı akışkan karışıma kimus denir.",
    ],
    [
      5,
      "Mide çıkış kapısı",
      "Pylorus",
      digestive,
      "Halkasal kaslar mide içeriğinin onikiparmak bağırsağına geçişini düzenler.",
      "Kimus ince bağırsağa küçük miktarlarda geçer.",
    ],
    [
      6,
      "Onikiparmak bağırsağı",
      "Duodenum",
      digestive,
      "İnce bağırsağın ilk bölümüdür. Mideden gelen kimus burada safra ve pankreas salgısıyla karışır.",
      "C biçimli kıvrımın içinde pankreasın başı bulunur.",
    ],
    [
      7,
      "İnce bağırsak",
      "Intestinum tenue",
      digestive,
      "Kimyasal sindirimin büyük bölümü ve besinlerin çoğunun emilimi burada gerçekleşir.",
      "İç yüzeyindeki villuslar emilim alanını artırır.",
    ],
    [
      8,
      "Kör bağırsak",
      "Caecum",
      digestive,
      "İnce bağırsağın kalın bağırsağa açıldığı yerdeki kese biçimli bölümdür.",
      "Kesenin alt ucuna bağlı ince uzantıyı bul.",
    ],
    [
      9,
      "Apendiks",
      "Appendix vermiformis",
      digestive,
      "Kör bağırsaktan uzanan, lenf dokusunca zengin dar bir tüptür.",
      "Kör bağırsaktan daha ince olan uç kısmı kapalıdır.",
    ],
    [
      10,
      "Kalın bağırsak",
      "Intestinum crassum",
      digestive,
      "Kalan su ve elektrolitlerin bir bölümü burada emilir. Bakteriler bazı lifleri parçalar.",
      "İnce bağırsak kıvrımlarını dıştan çevreleyen kalın kanalı izle.",
    ],
    [
      11,
      "Rektum",
      "Rectum",
      digestive,
      "Dışkının atılmadan önce biriktiği son bölümdür.",
      "Kalın bağırsağın son kıvrımının devamını bul.",
    ],
    [
      12,
      "Anüs",
      "Anus",
      digestive,
      "Sindirim kanalının dışarı açıldığı, kaslarla çevrili açıklıktır.",
      "İç ve dış kapatıcı kaslar dışkılamayı düzenler.",
    ],
    [
      13,
      "Karaciğer",
      "Hepar",
      glands,
      "Ürettiği safra yağların küçük damlacıklara ayrılmasına yardım eder.",
      "Safra sindirim enzimi içermez. Yağ damlacıklarının toplam yüzeyini artırır.",
    ],
    [
      14,
      "Safra kesesi",
      "Vesica biliaris",
      glands,
      "Karaciğerin ürettiği safrayı depolar ve yoğunlaştırır.",
      "Yağlı bir öğünden sonra kasılarak safrayı kanala aktarır.",
    ],
    [
      15,
      "Pankreas",
      "Pancreas",
      glands,
      "Sindirim enzimleri ve bikarbonat içeren öz su üretir.",
      "Bikarbonat mideden gelen asidik içeriğin nötrleşmesine yardım eder.",
    ],
    [
      16,
      "Ana safra kanalı",
      "Ductus choledochus",
      glands,
      "Safrayı onikiparmak bağırsağına taşır.",
      "Karaciğer ve safra kesesinden gelen yeşil yolların birleştiği noktayı bul.",
    ],
    [
      17,
      "Pankreas kanalı",
      "Ductus pancreaticus",
      glands,
      "Pankreas öz suyunu onikiparmak bağırsağına taşır.",
      "Çoğu insanda ana safra kanalıyla birleşerek bağırsağa açılır.",
    ],
    [
      18,
      "Tükürük bezi",
      "Glandula salivaria",
      glands,
      "Ağzı nemlendiren tükürüğü salgılar. Tükürük amilazı nişastayı parçalamaya başlar.",
      "Salgı bir kanalla ağız boşluğuna ulaşır.",
    ],
    [
      19,
      "Mide kıvrımları",
      "Plicae gastricae",
      digestive,
      "Boş midenin iç yüzeyindeki bu kıvrımlar mide doldukça düzleşir.",
      "Mide duvarının esneyebilmesini kolaylaştırırlar.",
    ],
    [
      20,
      "Villus",
      "Villus intestinalis",
      micro,
      "İnce bağırsağın iç yüzeyinden boşluğa uzanan parmak biçimli çıkıntıdır.",
      "Kesitteki villusu yanındaki iki sağlam villusla karşılaştır.",
    ],
    [
      21,
      "Kan kılcalları",
      "Vasa capillaria",
      micro,
      "Emilen glikoz ve amino asitler bu ağa geçer. Kan, kapı toplardamarıyla karaciğere ulaşır.",
      "Turkuaz noktalar glikozun izlediği yolu temsil eder.",
    ],
    [
      22,
      "Lenf kılcalı",
      "Vas lacteum",
      micro,
      "Uzun zincirli yağların sindirim ürünleri epitelde yeniden birleştirilir ve şilomikronlar hâlinde lenfe taşınır.",
      "Sarı noktalar yağların lenfe geçişini gösterir.",
    ],
    [
      23,
      "Emici epitel hücresi",
      "Enterocytus",
      micro,
      "Bağırsak boşluğundaki sindirim ürünlerini alıp alttaki dokuya aktarır.",
      "Her hücrenin dış ucunda çok sayıda mikrovillus bulunur.",
    ],
    [
      24,
      "Mikrovillus",
      "Microvillus",
      micro,
      "Epitel hücresinin zarındaki çok küçük çıkıntıdır. Emilim alanını daha da genişletir.",
      "Bir villusun üzerinde binlerce hücre, bir hücrenin üzerinde çok sayıda mikrovillus vardır.",
    ],

    [
      25,
      "Dalak",
      "Splen",
      glands,
      "Midenin komşusu olan lenf organıdır. Kanı süzer ve bağışıklıkta görev alır.",
      "Sindirim salgısı üretmez. Midenin sol arkasındaki konumunu incele.",
    ],
    [
      26,
      "Boyuna kas şeritleri",
      "Taeniae coli",
      digestive,
      "Kalın bağırsağın boyuna kas tabakasının kalınlaştığı üç şerittir.",
      "Kalın bağırsak yüzeyinde uzanan açık renkli şeritleri takip et.",
    ],
  ],
  views: [
    {
      name: "Organlar",
      hash: "organlar",
      labels: [13, 4, 10, 7, 3, 11, 14, 25, 26],
      hint: "Önden bakıyorsun. Arkada kalan pankreası ve onikiparmak bağırsağını bulmak için mide ve karaciğeri iki yana ayır.",
      motion: "Organları ayır",
      seconds: 6,
      samples: [1],
      eye: [0.12, 0.09, 1],
      draw: organs,
    },
    {
      name: "Sindirim yolu",
      hash: "kanal",
      hint: "Besinin ağızdan kalın bağırsağa izlediği yolu bul. Ağız bölgesi büyütüldü ve bağırsak kıvrımları sadeleştirildi.",
      labels: [1, 3, 4, 7, 10, 13, 14, 18],
      draw: system,
    },
    {
      name: "Mide",
      hash: "mide",
      hint: "Turuncu noktalar besinin girişini ve kimusun bağırsağa geçişini gösterir. Midede karışma ve bekleme süresi kısaltıldı.",
      labels: [3, 4, 5, 6, 19],
      motion: "Besinin yolu",
      draw: stomach,
    },
    {
      name: "Salgı kanalları",
      hash: "salgi",
      hint: "Mideyi kaldırınca pankreas görünür. Safra ile pankreas öz suyunun ince bağırsağa ulaştığı kanalları bul.",
      labels: [6, 13, 14, 15, 16, 17],
      draw: (ctx) => abdomen(ctx, true),
    },
    {
      name: "Villus",
      hash: "villus",
      hint: "Turkuaz noktalar glikozun kana, sarı noktalar uzun zincirli yağların sindirim ürünlerinin lenfe geçişini temsil eder.",
      labels: [20, 21, 22, 23, 24],
      motion: "Emilim",
      draw: villus,
    },
  ],
}
