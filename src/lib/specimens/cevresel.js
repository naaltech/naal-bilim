import { references } from "./hareket/atlas.js"
import { whole, arm, thigh, orbit } from "./duyu/dallar.js"
import { path, pulse, relief, sides, tau, wave } from "./duyu/form.js"

const skin = 0xf0bca0,
  navy = 0x23577f,
  aqua = 0x108d91,
  red = 0xc0403d,
  gold = 0xf3c574
const center = "Merkezî sinir sistemi",
  nerves = "Çevresel sinirler",
  pathway = "Duyu ve motor bölümler",
  bundle = "Sinirin yapısı"
const upper = "Kol ve el",
  lower = "Bacak ve ayak",
  eye = "Göz çukuru"
function roots(c) {
  const { ball, tube, mesh, pin } = c
  ball(2, [-36, 0, -3], [23, 24, 14], 0xffdfad)
  mesh(
    2,
    relief(
      [
        [-37, 4],
        [-51, 16],
        [-47, 3],
        [-49, -10],
        [-45, -14],
        [-36, -4],
        [-24, -15],
        [-20, -12],
        [-24, 2],
        [-20, 16],
        [-33, 5],
      ],
      3,
      12,
    ),
    0xc98467,
  )
  const sensory = [
    [57, 26, 4],
    [45, 20, 5],
    [31, 3, 5],
    [15, 1.5, 5],
    [3, 11, 6],
    [-9, 16, 8],
    [-26, 11, 13],
  ]
  const motor = [
    [-26, -10, 13],
    [-12, -16, 9],
    [2, -11, 6],
    [15, -2, 5],
    [31, -1, 5],
    [46, -17, 5],
    [57, -19, 5],
  ]
  for (const s of sides) {
    const skinSide = s === 1
    const pts = skinSide ? sensory : motor
    tube(skinSide ? 8 : 10, pts, 1.57, skinSide ? aqua : red)
    for (let j = 1; j <= 3; j++)
      tube(
        skinSide ? 8 : 10,
        [
          [-8, 16 * s, 8],
          [-15, (14 + j * 0.76) * s, 9],
          [-23, (14 - j * 2.2) * s, 12],
        ],
        [0.91, 0.6, 0.37],
        skinSide ? aqua : red,
      )
    pulse(
      c,
      pts.map(([x, y, z]) => [x, y, z + 2.5]),
      skinSide ? 0x3447d9 : 0xf88624,
      1.84,
    )
  }
  ball(9, [-2, 13, 6], [7, 3.8, 3.3], 0x49b4a9, [0, 0, -0.46])
  tube(
    4,
    [
      [11, 0, 1],
      [21, 0, 1],
      [33, 1, 1],
    ],
    4.1,
    gold,
  )
  c.box(11, [55, 26, 0], [21, 11, 7], skin)
  for (let i = -2; i <= 2; i++)
    tube(
      11,
      [
        [47, 20, 5],
        [53 + i, 24, 5],
        [56 + i * 3, 29, 4],
      ],
      [0.54, 0.44, 0.2],
      aqua,
    )
  for (let i = -3; i <= 3; i++)
    tube(
      12,
      [
        [38, -27, 0],
        [52, -21 + i * 1.54, 1],
        [65, -17, 1],
      ],
      [0.71, 1.26, 0.45],
      i % 2 ? 0xd56258 : 0xb84637,
    )
  pin(8, [-16, 15, 10])
  pin(10, [-11, -15, 9])
  pin(4, [22, 0, 7])
}
function nerve(c) {
  const { ball, tube } = c
  tube(
    13,
    [
      [-55, -12, -12],
      [-37, -8, -4],
      [-22, 0, 8],
    ],
    [19, 20, 20],
    0xd58a65,
  )
  for (let j = 0; j < 7; j++) {
    const a = (tau * j) / 6,
      dx = j === 6 ? 0 : 12 * Math.cos(a),
      dy = j === 6 ? 0 : 12 * Math.sin(a)
    const end = j === 6 ? [18, 17, 31] : [-16 + dx, dy, 17 - 0.52 * dx]
    tube(14, [[-28 + dx, -4 + dy, 1 - 0.5 * dx], [-19 + dx, dy, 11 - 0.5 * dx], end], 5.8, 0xeab362)
    for (let i = 0; i < 7; i++) {
      const b = (i * tau) / 6,
        x = i === 6 ? 0 : Math.cos(b) * 3.25,
        y = i === 6 ? 0 : Math.sin(b) * 3.25
      const p = [end[0] + x, end[1] + y, end[2] + 1 - 0.49 * x]
      ball(15, p, 1.49, 0xffe1a6)
      ball(16, [p[0] + 0.24, p[1], p[2] + 1.18], 0.68, navy)
      if (j !== 6) continue
      const line = path(16, (t) => [
        p[0] + 36 * t,
        p[1] + y * 2.6 * t + 3 * wave(t * 0.75),
        p[2] + 8 * t - x * t,
      ])
      tube(16, line, 0.61, navy)
      for (let k = 0; k < 4; k++) tube(15, line.slice(k * 4, k * 4 + 4), 1.22, 0xfad490)
    }
  }
}
export default {
  parts: [
    [
      1,
      "Beyin",
      "Encephalon",
      center,
      "Duyu bilgisini işler ve hareketlerin düzenlenmesine katılır.",
      "Baş bölgesinde beyin ile kafa sinirlerinin bağlantısını bul.",
    ],
    [
      2,
      "Omurilik",
      "Medulla spinalis",
      center,
      "Beyin ile gövde arasında bilgi iletir. Bazı reflekslerin merkezidir.",
      "Gövde boyunca uzanan merkezî kordonu yanlara ayrılan sinirlerle karşılaştır.",
    ],
    [
      3,
      "Kafa sinirleri",
      "Nervi craniales",
      nerves,
      "On iki çift kafa siniri vardır. Baş ve boyunla bağlantı kurarlar. Vagus siniri iç organlara da ulaşır.",
      "Yüzde dağılan örnek dalları incele.",
    ],
    [
      4,
      "Omurilik sinirleri",
      "Nervi spinales",
      nerves,
      "Otuz bir çift omurilik siniri duyu ve motor liflerini birlikte taşır.",
      "Kökler görünümünde iki farklı renkteki yolun aynı sinire katıldığını gör.",
    ],
    [
      5,
      "Kol sinirleri",
      "Nervi membri superioris",
      nerves,
      "Boyun ve üst göğüs bölgesinden gelen lifler omuzda ağ oluşturur. Buradan kola ve ele dallar ayrılır.",
      "Bir kalem tutarken hem dokunma bilgisi hem kaslara giden komutlar taşınır.",
    ],
    [
      6,
      "Kaburgalar arası sinirler",
      "Nervi intercostales",
      nerves,
      "Göğüs duvarı boyunca uzanarak deri ve kaslarla bağlantı kurarlar.",
      "Birbirine paralel dalları omuriliğe kadar izle.",
    ],
    [
      7,
      "Bacak sinirleri",
      "Nervi membri inferioris",
      nerves,
      "Bel ve sağrı bölgelerinden gelen lifler bacaklara ve ayaklara dağılır.",
      "Yürürken ayak tabanından gelen basınç bilgisi bu liflerle taşınır.",
    ],
    [
      8,
      "Duyu bölümü",
      "Via afferens",
      pathway,
      "Duyu nöronları reseptörlerden gelen bilgiyi merkezî sinir sistemine taşır. Omuriliğe arka kökten girerler.",
      "Mavi işaretin deriden omuriliğe ilerleyişini izle.",
    ],
    [
      9,
      "Arka kök gangliyonu",
      "Ganglion spinale",
      pathway,
      "Duyu nöronlarının hücre gövdelerini barındıran genişlemedir.",
      "Motor liflerin ön kökünde böyle bir şişkinlik bulunmaz.",
    ],
    [
      10,
      "Somatik motor bölümü",
      "Via efferens somatica",
      pathway,
      "Omuriliğin ön kökünden çıkan somatik motor lifler iskelet kaslarına emir iletir.",
      "Turuncu işaretin merkezden kasa doğru gidişini izle.",
    ],
    [
      11,
      "Reseptör",
      "Receptor",
      pathway,
      "Uyaranı algılayan hücre ya da sinir ucudur.",
      "Deriye temas eden bir cismin oluşturduğu basıncı düşün.",
    ],
    [
      12,
      "İskelet kası",
      "Musculus skeletalis",
      pathway,
      "Somatik motor nörondan gelen bilgiye kasılarak yanıt verir.",
      "Parmağını bükmek için iskelet kasların çalışır.",
    ],
    [
      13,
      "Dış sinir kılıfı",
      "Epineurium",
      bundle,
      "Sinirin tamamını çevreleyen bağ dokusudur.",
      "Kalın kılıfın birden çok demeti tuttuğuna dikkat et.",
    ],
    [
      14,
      "Sinir demeti",
      "Fasciculus nervosus",
      bundle,
      "Ortak bir bağ dokusu kılıfıyla çevrili sinir lifleri topluluğudur.",
      "Açılmış demette birbirine paralel uzanan ince lifleri gör.",
    ],
    [
      15,
      "Miyelin kılıf",
      "Vagina myelini",
      bundle,
      "Çevresel sinirlerde Schwann hücreleri bazı aksonları sararak iletim hızını artırır.",
      "Kılıf parçaları arasındaki kısa açıklıkları bul.",
    ],
    [
      16,
      "Akson",
      "Axon",
      bundle,
      "Nöronun impulsu taşıyan uzun uzantısıdır.",
      "Bir lifi izlediğinde miyelin aralıklarında aksonun kesintisiz sürdüğünü gör.",
    ],

    [
      17,
      "Kol sinir ağı",
      "Plexus brachialis",
      upper,
      "Alt boyun ve ilk göğüs sinirlerinin ön dalları birleşip ayrılarak üst üyenin sinir ağını kurar.",
      "Omuzdaki ağı döndür. Köprücük kemiğinin arkasında kalan dalları izle.",
    ],
    [
      18,
      "Median sinir",
      "Nervus medianus",
      upper,
      "Ön koldan avuç içine karpal tünel yoluyla geçer. Başparmak, işaret parmağı ve orta parmağın duyusuna katkıda bulunur.",
      "İşareti dirseğin önünden avuç içine kadar izle.",
    ],
    [
      19,
      "Ulnar sinir",
      "Nervus ulnaris",
      upper,
      "Dirseğin iç tarafındaki kemik çıkıntının arkasından geçer. Serçe parmağın ve yüzük parmağının bir bölümünün duyusunu taşır.",
      "Dirseğinin içini çarptığında serçe parmağında hissettiğin karıncalanmayı düşün.",
    ],
    [
      20,
      "Radial sinir",
      "Nervus radialis",
      upper,
      "Pazu kemiğinin arkasından dolaşır. Dirseği ve el bileğini açan kaslara motor lifler götürür.",
      "Modeli arkaya çevir ve mor dalın kemiği nasıl dolandığını incele.",
    ],
    [
      21,
      "Uyluk siniri",
      "Nervus femoralis",
      lower,
      "Bel sinir ağından çıkar. Uyluğun önündeki kasları, özellikle dizi açan dört başlı kası uyarır.",
      "Önden bakarak uyluk boyunca dallanan lifleri bul.",
    ],
    [
      22,
      "Siyatik sinir",
      "Nervus ischiadicus",
      lower,
      "Sağrı sinir ağından doğar. Uyluğun arkasından aşağı ilerler ve iki büyük dala ayrılır.",
      "Kalçadan başlayıp diz arkasına uzanan kalın dalı takip et.",
    ],
    [
      23,
      "Tibial sinir",
      "Nervus tibialis",
      lower,
      "Siyatik sinirin arka bacaktan ayak tabanına uzanan dalıdır. Baldır kaslarına motor lifler taşır.",
      "Parmak uçlarına yükselirken bu sinirin uyardığı kasların çalıştığını düşün.",
    ],
    [
      24,
      "Ortak fibular sinir",
      "Nervus fibularis communis",
      lower,
      "Siyatik sinirin dışa ayrılan dalıdır. Kamış kemiğinin boynunu dolanarak yüzeysel ve derin dallara ayrılır.",
      "Diz altında kemiğin yanından geçen dalı izle.",
    ],
    [
      25,
      "Görme siniri",
      "Nervus opticus",
      eye,
      "İkinci kafa siniridir. Retina gangliyon hücrelerinin aksonları görme bilgisini beyne taşır.",
      "İki gözün arkasındaki sarı demetleri görme sinirlerinin kesiştiği bölgeye kadar izle.",
    ],
    [
      26,
      "Göz hareket siniri",
      "Nervus oculomotorius",
      eye,
      "Üçüncü kafa siniri göz küresini hareket ettiren kasların çoğuna motor lif verir. Göz bebeğini daraltan yola da katılır.",
      "Kaslara giden üst ve alt dalları karşılaştır.",
    ],
    [
      27,
      "Troklear sinir",
      "Nervus trochlearis",
      eye,
      "Dördüncü kafa siniri üst oblik kası uyarır. Gözün özellikle içe baktığı sırada aşağı dönmesini sağlar.",
      "İnce mor lifin göz kaslarına giden yolunu bul.",
    ],
    [
      28,
      "Dış göz kasları",
      "Musculi externi bulbi oculi",
      eye,
      "Göz küresini çevreleyen çizgili kaslar bakış yönünü değiştirir.",
      "Gözün üstüne ve yanlarına tutunan kaslar arasında ilerleyen sinirleri incele.",
    ],
    [
      29,
      "Siliyer gangliyon",
      "Ganglion ciliare",
      eye,
      "Göz çukurunun arkasında parasempatik liflerin bağlantı kurduğu küçük bir düğümdür.",
      "Düğümden göz küresine uzanan kısa siliyer sinirleri yakından incele.",
    ],
  ],
  sources: [
    ...references,
    ["Kol sinirleri · StatPearls", "https://www.ncbi.nlm.nih.gov/books/NBK526056/"],
    ["Uyluk sinirleri · StatPearls", "https://www.ncbi.nlm.nih.gov/books/NBK482225/"],
    "Deri kesiti ve göz çevresi BodyParts3D yüzeylerinden uyarlandı. Kol, bacak ve gövdedeki sinir dalları anatomik konumlarına göre şematik çizildi.",
    "Biyotik 2026 · Föy 4, s. 12–13",
    "Biyotik 2026 · Föy 3, s. 4–5",
    ["Sinir demetleri · NCBI Bookshelf", "https://www.ncbi.nlm.nih.gov/books/NBK570152/"],
  ],
  views: [
    {
      name: "Vücut",
      hash: "vucut",
      hint: "Ön yüzü açılmış gövdede omurilikten ayrılan sinirleri izle. İnce dallar seçilebilmeleri için kalınlaştırılarak şematik gösterildi.",
      labels: [1, 2, 3, 5, 6, 7, 4],
      draw: whole,
    },
    {
      name: "Göz çukuru",
      hash: "goz",
      hint: "Kafa sinirlerinin göz çevresindeki dallarını kaslarla birlikte incele. Sağ ve sol göz çukurlarında aynı örnek dallar gösteriliyor.",
      labels: [3, 25, 26, 27, 28, 29],
      eye: [0.65, 0.85, 1],
      draw: orbit,
    },
    {
      name: "Kol",
      hash: "kol",
      hint: "Köprücük kemiğinin arkasında sinirler bir ağ oluşturur. Yeşil işaret median sinir boyunca avuca ilerler.",
      labels: [4, 5, 17, 18, 19, 20],
      eye: [0.23, 0.03, 1],
      motion: "Avuca iletim",
      seconds: 6,
      draw: arm,
    },
    {
      name: "Bacak",
      hash: "bacak",
      hint: "Siyatik sinir uyluğun arkasında iki dala ayrılır. İşaret tibial dal boyunca ilerler. Ön yüzdeki uyluk sinirini görmek için döndür.",
      labels: [4, 7, 21, 22, 23, 24],
      eye: [0.52, 0.06, -1],
      motion: "Ayağa iletim",
      seconds: 6,
      draw: thigh,
    },
    {
      name: "Kökler",
      hash: "kokler",
      hint: "Duyu lifleri bilgiyi merkeze, motor lifler kasa taşır. İşaretler birbirinden bağımsız iki yönü gösterir.",
      labels: [2, 4, 8, 9, 10, 11, 12],
      motion: "İletim yönü",
      seconds: 5,
      draw: roots,
    },
    {
      name: "Sinir kesiti",
      hash: "sinir",
      hint: "Kesitte, bütün bir sinirden tek bir miyelinli aksona kadar iç içe geçen yapıları keşfet.",
      labels: [13, 14, 15, 16],
      eye: [0.35, 0.23, 1],
      draw: nerve,
    },
  ],
}
