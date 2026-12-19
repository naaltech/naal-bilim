import { line, loop, beads, stream, tau, sin, cos } from "./biyoloji/forms.js"
import {
  jade,
  green,
  lime,
  gold,
  rust,
  pink,
  blue,
  aqua,
  plum,
  iris,
  ink,
  cup,
  coil,
  cycle,
} from "./biyoloji/atlas.js"

function light(c) {
  for (const s of [-1, 1]) {
    beads(
      c,
      1,
      jade,
      loop(100, (_, i) => [(i % 25) * 4 - 48, 6 * s, Math.floor(i / 25) * 4 - 6, 2]),
    )
    c.box(1, [0, 0, 0], [98, 10, 14], lime)
  }
  for (const [x, id] of [
    [-34, 2],
    [8, 3],
  ]) {
    for (let j = -1; j <= 1; j++)
      c.ball(id, [x + j * 5, 0, 0], [5, j ? 11 : 15, 10], j ? green : jade, [0, 0, 0.18 * j])
    stream(
      c,
      4,
      [
        [x - 12, 35, 3],
        [x - 6, 23, 5],
        [x, 9, 9],
      ],
      gold,
      2,
      3,
    )
  }
  c.ball(1, [-13, 0, 0], [8, 12, 10], plum)
  stream(
    c,
    5,
    [
      [-34, -10, 12],
      [-34, 11, 12],
      [-13, 3, 12],
      [8, -3, 12],
      [8, 10, 12],
      [22, 23, 12],
    ],
    rust,
    1.8,
    7,
  )
  c.tube(
    7,
    [
      [36, -10, 0],
      [36, 14, 0],
    ],
    [8, 4],
    blue,
  )
  loop(6, (t) => c.ball(7, [36 + 6 * cos(tau * t), 17, 6 * sin(t * tau)], [5, 7, 5], iris))
  stream(
    c,
    6,
    [
      [-11, 14, 11],
      [-11, -14, 11],
      [7, -22, 11],
      [34, -14, 10],
      [36, 18, 10],
      [44, 30, 10],
    ],
    blue,
    1.75,
    8,
  )
  for (const j of [-1, 1]) c.ball(8, [-36 + j * 3, -20, 0], 3.7, pink)
}
function calvin(c) {
  const at = (t) => [26 * cos(t * tau), 21 * sin(t * tau), 0]
  c.tube(10, line(64, at), 2.5, jade)
  cycle(c, 10, at, 3.8, lime, 6)
  stream(
    c,
    9,
    [
      [-48, 32, 0],
      [-31, 26, 0],
      [-18, 16, 0],
    ],
    ink,
    2.4,
    3,
  )
  for (const i of [-1, 1])
    stream(
      c,
      12,
      [
        [46, i * 22, 0],
        [34, i * 15, 0],
        [21, i * 10, 0],
      ],
      i > 0 ? gold : iris,
      3,
      3,
    )
  for (let j = 0; j < 3; j++)
    stream(
      c,
      11,
      [
        [-17, -14 + j * 3, 0],
        [-31, -22 + j * 3, 0],
        [-50, -32 + j * 3, 0],
      ],
      green,
      1.9,
      2,
    )
}
function chemo(c) {
  cup(c, 13, 41, 25, 19, 2, jade, null, 0.76)
  c.ball(13, [0, 0, -6], [40, 24, 7], aqua)
  coil(c, 13, [-6, 0, 3], 15, 8, 8, 1, plum)
  c.ball(13, [-32, 13, 2], [9, 6, 6], green)
  stream(
    c,
    14,
    [
      [-58, 34, 1],
      [-44, 21, 4],
      [-32, 13, 8],
    ],
    gold,
    2.7,
    3,
  )
  stream(
    c,
    15,
    [
      [-32, 13, 8],
      [-49, 4, 5],
      [-60, -16, 4],
    ],
    rust,
    2.5,
    3,
  )
  stream(
    c,
    9,
    [
      [56, 27, 3],
      [43, 12, 4],
      [20, 5, 4],
    ],
    ink,
    2.35,
    3,
  )
  stream(
    c,
    12,
    [
      [-31, 13, 8],
      [0, 13, 7],
      [21, 6, 5],
    ],
    iris,
    2,
    4,
  )
  c.ball(11, [24, -6, 6], [9, 6, 5], lime)
}
export default {
  sources: ["Biyotik 2026 · 10. sınıf · BİKAF 2", "Biyotik 2026 · 9. sınıf · BİKAF 5 ve 6"],
  parts: [
    [
      1,
      "Tilakoit zarı",
      "Kloroplast",
      "Işığa bağımlı tepkimeler",
      "Fotosistemleri ve elektron taşıyıcılarını bulundurur.",
      "Üst taraf stroma, alt taraf tilakoit boşluğudur.",
    ],
    [
      2,
      "Fotosistem II",
      "PSII",
      "Işığa bağımlı tepkimeler",
      "Işığın etkisiyle elektron verir. Kaybettiği elektronları suyun parçalanmasından alır.",
      "Soldaki yeşil kompleksi bul.",
    ],
    [
      3,
      "Fotosistem I",
      "PSI",
      "Işığa bağımlı tepkimeler",
      "Işıkla uyarılan elektronlar NADPH oluşumuna katkı sağlar.",
      "Elektron yolu üzerinde ikinci ışık girişini bul.",
    ],
    [
      4,
      "Foton",
      "Işık",
      "Işığa bağımlı tepkimeler",
      "Fotosistemlerin pigmentleri ışığı soğurur.",
      "Sarı tanecikler iki fotosisteme ulaşır.",
    ],
    [
      5,
      "Elektron",
      "e⁻",
      "Işığa bağımlı tepkimeler",
      "Taşıyıcılar aracılığıyla aktarılır.",
      "Turuncu taneciklerin yönünü izle.",
    ],
    [
      6,
      "Proton",
      "H⁺",
      "Işığa bağımlı tepkimeler",
      "Tilakoit boşluğunda biriken protonlar ATP sentazdan stromaya geçer.",
      "Mavi taneciklerin geçiş yönüne bak.",
    ],
    [
      7,
      "ATP sentaz",
      "Fotofosforilasyon",
      "Işığa bağımlı tepkimeler",
      "Proton akışıyla ATP üretir.",
      "Enzimin baş kısmı stromaya bakar.",
    ],
    [
      8,
      "Oksijen",
      "O₂",
      "Işığa bağımlı tepkimeler",
      "Fotosentezde açığa çıkan oksijenin kaynağı sudur.",
      "Fotosistem II yakınındaki çift küreleri bul.",
    ],
    [
      9,
      "Karbondioksit",
      "CO₂",
      "Karbonun bağlanması",
      "Karbon atomları organik moleküllere katılır.",
      "Döngüye giriş noktasını izle.",
    ],
    [
      10,
      "Calvin döngüsü",
      "Stroma",
      "Karbonun bağlanması",
      "ATP ve NADPH kullanılarak organik moleküller üretilir.",
      "Beş karbonlu alıcı yeniden oluşturulur.",
    ],
    [
      11,
      "Üç karbonlu ürün",
      "G3P",
      "Karbonun bağlanması",
      "Döngüden çıkan ürün şekerlerin yapımına katılabilir.",
      "Her üç karbondioksit için net bir G3P kazanılır.",
    ],
    [
      12,
      "ATP ve NADPH",
      "Enerji ve indirgeme gücü",
      "Karbonun bağlanması",
      "Işığa bağımlı evreden sağlanır.",
      "Işık doğrudan kullanılmasa da döngü bu ürünlere bağlıdır.",
    ],
    [
      13,
      "Bakteri zarı",
      "Prokaryot hücre",
      "Kemosentez",
      "Bazı prokaryotlar inorganik maddeleri oksitleyerek enerji elde eder.",
      "Kloroplast bulunmaz.",
    ],
    [
      14,
      "Amonyak",
      "NH₃",
      "Kemosentez",
      "Bazı nitrifikasyon bakterilerinde enerji elde etmek için oksitlenir.",
      "Bu örnekte elektron kaynağıdır.",
    ],
    [
      15,
      "Nitrit",
      "NO₂⁻",
      "Kemosentez",
      "Amonyağın oksitlenmesiyle oluşabilir.",
      "Başka mikroorganizmalar nitriti nitrata çevirebilir.",
    ],
  ],
  views: [
    {
      name: "Işık evresi",
      hash: "isik",
      labels: [1, 2, 3, 4, 5, 7, 6, 8],
      hint: "İki fotosisteme gelen ışığı, elektron yolunu ve ATP sentazdan geçen protonları takip et.",
      motion: "Elektron aktarımı",
      eye: [0.12, 0.27, 1],
      samples: [0.5, 1],
      draw: light,
    },
    {
      name: "Calvin döngüsü",
      hash: "calvin",
      labels: [9, 10, 11, 12],
      hint: "Karbondioksit soldan, ATP ve NADPH sağdan gelir. Üç karbonlu ürünün bir bölümü döngüden çıkar.",
      motion: "Karbonun yolu",
      eye: [0.1, 0.26, 1],
      samples: [0.5, 1],
      draw: calvin,
    },
    {
      name: "Kemosentez",
      hash: "kemo",
      labels: [13, 14, 15, 9, 12, 11],
      hint: "Amonyağın oksitlenmesiyle sağlanan enerji ve indirgeme gücü, karbondioksitten besin sentezinde kullanılır.",
      motion: "Kemosentez",
      samples: [0.5, 1],
      draw: chemo,
    },
  ],
}
