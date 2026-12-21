import { sin, PI, ease, show } from "./biyoloji/forms.js"
import { jade, lime, gold, rust, pink, blue, aqua, plum } from "./biyoloji/atlas.js"

// 1LYZ, A zinciri. Alfa karbonlar ve sistein kükürtleri (Å).
const protein = {
  ca: [
    [2.439, 10.217, 9.791],
    [2.307, 14.172, 7.58],
    [-1.187, 15.293, 7.58],
    [-2.637, 17.468, 4.864],
    [-3.823, 20.764, 5.685],
    [-7.581, 20.105, 4.611],
    [-7.119, 16.414, 6.191],
    [-5.735, 17.534, 9.475],
    [-8.372, 19.907, 9.665],
    [-11.206, 17.205, 9.475],
    [-9.426, 14.963, 11.749],
    [-9.295, 17.534, 14.529],
    [-12.854, 18.062, 14.213],
    [-13.645, 14.502, 14.213],
    [-11.865, 14.898, 17.814],
    [-13.645, 17.996, 19.772],
    [-10.877, 20.764, 18.635],
    [-13.184, 23.071, 16.866],
    [-14.172, 25.708, 19.33],
    [-12.656, 24.258, 21.857],
    [-12.195, 26.697, 24.762],
    [-13.513, 29.136, 22.109],
    [-10.086, 28.609, 19.646],
    [-11.338, 28.147, 16.171],
    [-10.547, 25.379, 13.897],
    [-8.174, 27.224, 12.002],
    [-6.262, 28.279, 15.161],
    [-5.603, 24.588, 15.54],
    [-4.614, 23.731, 11.876],
    [-2.109, 26.697, 11.56],
    [-0.791, 25.84, 14.718],
    [-0.198, 22.478, 14.592],
    [1.384, 23.467, 10.612],
    [3.955, 25.906, 11.749],
    [4.68, 23.796, 14.971],
    [4.878, 20.435, 13.455],
    [4.68, 20.632, 9.665],
    [1.78, 18.062, 9.475],
    [4.021, 15.754, 10.676],
    [2.966, 13.843, 13.771],
    [6.724, 12.063, 14.339],
    [8.569, 15.293, 14.339],
    [10.481, 15.623, 17.751],
    [12.195, 18.787, 19.077],
    [14.766, 19.248, 21.857],
    [15.161, 22.676, 23.499],
    [18.589, 23.071, 26.026],
    [17.007, 21.819, 29.5],
    [16.48, 17.93, 28.805],
    [13.184, 18.787, 27.605],
    [11.931, 17.798, 24.257],
    [8.899, 18.457, 22.109],
    [6.987, 15.623, 20.277],
    [4.087, 15.161, 17.687],
    [1.846, 17.6, 15.413],
    [1.187, 19.775, 18.319],
    [4.746, 19.907, 20.025],
    [3.889, 18.853, 23.373],
    [6.724, 19.248, 25.899],
    [8.042, 16.611, 28.426],
    [8.701, 18.655, 31.332],
    [4.812, 18.787, 32.09],
    [2.703, 16.875, 29.563],
    [4.153, 13.579, 28.805],
    [6.921, 11.47, 30.195],
    [9.954, 10.151, 27.858],
    [12.195, 8.833, 30.321],
    [15.029, 11.404, 30.005],
    [13.843, 14.7, 31.079],
    [14.172, 14.832, 34.869],
    [11.865, 17.666, 35.754],
    [9.229, 15.623, 34.806],
    [5.867, 15.689, 36.259],
    [3.757, 13.711, 33.985],
    [0.725, 16.018, 33.732],
    [-1.187, 14.107, 30.7],
    [-0.066, 10.942, 32.28],
    [0.791, 9.492, 28.679],
    [4.614, 8.569, 27.542],
    [5.933, 11.206, 24.762],
    [5.999, 8.635, 22.299],
    [2.307, 8.108, 22.236],
    [2.439, 11.536, 20.846],
    [4.021, 10.679, 17.624],
    [1.846, 7.91, 16.361],
    [-0.264, 8.503, 13.329],
    [-3.428, 8.899, 15.413],
    [-3.823, 12.261, 17.182],
    [-5.933, 11.008, 19.961],
    [-3.23, 11.668, 22.425],
    [-2.175, 14.766, 21.478],
    [-5.339, 16.348, 20.909],
    [-6.658, 14.766, 24.257],
    [-3.362, 16.084, 25.836],
    [-3.691, 19.446, 23.941],
    [-7.053, 19.71, 25.647],
    [-5.273, 20.303, 29.247],
    [-2.835, 22.742, 27.921],
    [-5.076, 24.851, 26.278],
    [-7.581, 24.851, 29.563],
    [-4.944, 25.313, 32.153],
    [-4.482, 29.004, 31.774],
    [-2.769, 30.454, 28.679],
    [-4.614, 29.334, 25.899],
    [-2.966, 28.674, 22.741],
    [-0.198, 31.311, 24.004],
    [1.318, 28.213, 25.647],
    [2.373, 27.554, 22.109],
    [5.273, 29.861, 21.288],
    [4.482, 29.466, 17.435],
    [0.461, 30.322, 17.182],
    [1.318, 33.289, 19.203],
    [4.219, 34.673, 16.993],
    [2.769, 33.355, 13.455],
    [-1.121, 32.564, 13.771],
    [-2.373, 34.937, 16.677],
    [-4.153, 37.639, 15.224],
    [-4.087, 36.519, 11.37],
    [-7.185, 35.2, 9.475],
    [-6.592, 31.311, 10.676],
    [-9.954, 30.52, 8.591],
    [-7.844, 30.652, 5.306],
    [-6.262, 27.29, 6.759],
    [-9.756, 25.576, 6.57],
    [-10.877, 27.026, 3.411],
    [-11.602, 24.588, 0.695],
    [-12.327, 21.951, 3.411],
    [-15.359, 19.71, 3.601],
    [-15.952, 19.907, 7.264],
  ],
  sg: {
    6: [-8.899, 21.423, 2.843],
    30: [-1.45, 29.465, 11.56],
    64: [4.944, 14.041, 26.405],
    76: [-1.714, 16.15, 28.426],
    80: [7.119, 13.184, 26.531],
    94: [-0.791, 16.15, 26.405],
    115: [-0.857, 29.663, 13.897],
    127: [-9.558, 22.083, 4.675],
  },
}
function lysozyme(c) {
  const { ca, sg } = protein
  c.tube(1, ca, 0.86, aqua)
  for (const [a, b] of [
    [5, 15],
    [25, 35],
    [80, 84],
    [89, 96],
    [1, 3],
    [38, 40],
    [42, 46],
    [50, 54],
    [57, 60],
  ]) {
    const helix = [5, 25, 80, 89].includes(a)
    c.tube(helix ? 2 : 3, ca.slice(a - 1, b), helix ? 1.43 : 1.27, helix ? jade : plum)
  }
  for (const [a, b] of [
    [6, 127],
    [30, 115],
    [64, 80],
    [76, 94],
  ])
    c.tube(6, [ca[a - 1], sg[a], sg[b], ca[b - 1]], 0.68, gold)
  for (const [id, path, col] of [
    [4, [ca[34], [4.09, 23.6, 15.98], [3.76, 23.67, 17.31], [4.68, 24.52, 17.94]], rust],
    [5, [ca[51], [9.1, 19.84, 21.35], [8.97, 20.83, 22.17]], pink],
  ]) {
    c.tube(id, path, 0.92, col)
    c.ball(id, path.at(-1), 1.72, col)
  }
}
function catalysis(c, blocked) {
  for (const s of [-1, 1]) {
    c.ball(7, [s * 18, -9, 0], [13, 20, 13], jade, [0, 0, s * -0.29])
    c.ball(8, [s * 16, 3, 0], [6, 9, 9], lime, [0, 0, s * -0.5])
  }
  c.ball(7, [0, -17, 0], [19, 12, 10], jade)
  c.ball(8, [0, -6, 0], [13, 5, 9], lime)
  if (blocked) c.ball(11, [0, 4, 0], [12, 7, 8], plum)
  else c.ball(12, [0, -4, 8], 3.8, blue)
  for (const s of [-1, 1]) {
    const pair = c.ball(9, [s * 5, 28, 0], 5.7, gold)
    const product = blocked ? null : c.ball(10, [s * 5, 5, 0], 5.7, rust)
    c.animate((t) => {
      const active = blocked || t < 0.55
      pair.position.y = blocked ? 28 - 11 * sin(PI * t) : 28 - 23 * ease(t * 2.5)
      pair.scale.setScalar(active ? 5.7 : 0.001)
      show(pair, active)
      if (product) {
        const u = ease((t - 0.55) / 0.45)
        product.position.set(s * (5 + 19 * u * u), 5 + 23 * u, 0)
        product.scale.setScalar(active ? 0.001 : 5.7)
        show(product, !active)
      }
    })
  }
}
export default {
  sources: [
    ["RCSB PDB · 1LYZ · Diamond, 1974", "https://www.rcsb.org/structure/1LYZ"],
    "Biyotik 2026 · 9. sınıf · BİKAF 3",
    "Biyotik 2026 · 10. sınıf · BİKAF 3",
  ],
  parts: [
    [
      1,
      "Polipeptit",
      "Protein omurgası",
      "Lizozim",
      "Birbirine peptit bağlarıyla bağlı amino asitlerden oluşur.",
      "Modelde 129 amino asidin alfa karbonları izlenebilir.",
    ],
    [
      2,
      "Alfa sarmal",
      "α heliks",
      "Lizozim",
      "Omurgadaki hidrojen bağlarıyla kararlı hâle gelen sarmal bölgedir.",
      "Yeşil kıvrımları bul.",
    ],
    [
      3,
      "Beta tabaka",
      "β tabaka",
      "Lizozim",
      "Aynı zincirin farklı kısımları yan yana gelebilir.",
      "Mor bölümleri sarmallarla karşılaştır.",
    ],
    [
      4,
      "Glu35",
      "Glutamik asit",
      "Lizozim",
      "Lizozimin aktif merkezinde görev alır.",
      "Turuncu yan grubu zincirdeki konumuyla birlikte incele.",
    ],
    [
      5,
      "Asp52",
      "Aspartik asit",
      "Lizozim",
      "Lizozimin katalizine katılan diğer bir amino asittir.",
      "Dizide uzak olan iki amino asit katlanınca yakınlaşır.",
    ],
    [
      6,
      "Disülfit köprüsü",
      "S–S",
      "Lizozim",
      "İki sistein arasında kurulan bağ katlanmış yapıyı destekler.",
      "Sarı bağlantıların uçlarını izle.",
    ],
    [
      7,
      "Enzim",
      "Biyolojik katalizör",
      "Enzim etkinliği",
      "Aktivasyon enerjisini düşürerek tepkimeyi hızlandırır.",
      "Tepkimenin sonunda yeniden kullanılabilir.",
    ],
    [
      8,
      "Aktif merkez",
      "Bağlanma bölgesi",
      "Enzim etkinliği",
      "Substratın bağlandığı ve tepkimenin gerçekleştiği bölgedir.",
      "Ortadaki boşluğa yaklaş.",
    ],
    [
      9,
      "Substrat",
      "Tepkimeye giren madde",
      "Enzim etkinliği",
      "Enzimin etki ettiği moleküldür.",
      "İki bağlı parçanın birlikte yaklaştığını izle.",
    ],
    [
      10,
      "Ürünler",
      "Tepkime sonucu",
      "Enzim etkinliği",
      "Parçalanma sonunda ürünler aktif merkezden ayrılır.",
      "Ayrılan iki parçayı takip et.",
    ],
    [
      11,
      "Yarışmalı inhibitör",
      "Engelleyici",
      "Enzim etkinliği",
      "Substratla aynı bağlanma bölgesi için yarışır.",
      "Aktif merkezi kapladığında substrat bağlanamaz.",
    ],
    [
      12,
      "Kofaktör",
      "Yardımcı bileşen",
      "Enzim etkinliği",
      "Bazı enzimler çalışmak için metal iyonuna ihtiyaç duyar.",
      "Organik yapılı yardımcı moleküllere koenzim denir.",
    ],
  ],
  views: [
    {
      name: "Lizozim",
      hash: "lizozim",
      labels: [1, 2, 3, 4, 5, 6],
      hint: "Yumurta akı lizoziminin katlanmış omurgasını döndür. Glu35 ve Asp52 aktif merkezde birbirine yaklaşır.",
      eye: [0.1, 0.6, 1],
      draw: lysozyme,
    },
    {
      name: "Enzim ve substrat",
      hash: "substrat",
      labels: [7, 8, 9, 10, 12],
      hint: "Şematik bir enzimde substratın bağlanmasını, parçalanmasını ve ürünlerin ayrılmasını izle.",
      motion: "Tepkime",
      samples: [0.5, 1],
      draw: (c) => catalysis(c, false),
    },
    {
      name: "İnhibisyon",
      hash: "engel",
      labels: [7, 8, 9, 11],
      hint: "Mor inhibitör aktif merkezi kaplarken substratın hareketini izle.",
      motion: "Bağlanma engeli",
      samples: [0.5, 1],
      draw: (c) => catalysis(c, true),
    },
  ],
}
