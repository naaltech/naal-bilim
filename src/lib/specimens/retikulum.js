import { sac, cargo } from "./biyoloji/cistern.js"
import { line, loop, stream, tau, sin, cos, ease } from "./biyoloji/forms.js"
import { jade, gold, blue, aqua, plum, iris, cream } from "./biyoloji/atlas.js"

function network(c) {
  c.ball(1, [-34, 0, -8], [22, 31, 18], iris)
  c.ball(1, [-36, 1, -1], [19, 28, 14], plum)
  loop(13, (t) => c.ring(1, [-34 + 18 * cos(t * tau), 25 * sin(t * tau), 6], 1.6, 0.56, cream))
  for (let i = -2; i <= 2; i++) sac(c, 2, 3, 10 * i, 26, 4, blue, null, 4)
  loop(6, (_, i) =>
    c.tube(
      5,
      line(28, (t) => [22 + 29 * t, 9 * i - 21 + 5 * sin(9 * t + i), -5 + 5 * cos(8 * t + i)]),
      2.5,
      jade,
    ),
  )
  for (const x of [33, 45])
    c.tube(
      5,
      line(24, (t) => [x + 3 * sin(t * 12), -21 + 46 * t, -5]),
      2.25,
      jade,
    )
  cargo(c, 6, [30, 29, 10])
}
function exportChain(c) {
  for (const s of [-1, 1]) c.box(2, [s * 26, 0, 0], [39, 9, 25], aqua)
  c.box(3, [0, -17, -10], [90, 24, 3], cream)
  for (const k of [-1, 1]) c.ball(7, [k * 6, 0, 0], [4.2, 9, 6], jade)
  c.ball(4, [0, 17, 0], [18, 12, 13], plum)
  c.ball(4, [0, 30, 0], [13, 7, 10], iris)
  loop(17, (u, i) => {
    const m = c.ball(8, [u < 0.6 ? 0 : 5 * sin(i * 1.6), 12 - i * 2.7, 2], 1.85, gold)
    c.animate((t) => m.scale.setScalar(0.001 + 1.85 * ease(16 * t + 4 - i)))
  })
}
function smooth(c) {
  loop(5, (_, i) =>
    c.tube(
      5,
      line(40, (t) => [t * 90 - 45, i * 10 - 20 + 3 * cos(t * 14 + i), 4 * sin(t * 12)]),
      3.35,
      jade,
    ),
  )
  for (let x = -36; x <= 36; x += 12)
    c.tube(
      5,
      [
        [x, -20, 0],
        [x + 3, 0, 1],
        [x, 20, 0],
      ],
      2.8,
      jade,
    )
  for (const x of [-27, 0, 27])
    stream(
      c,
      9,
      [
        [x, 2, 4],
        [x + 4, -10, 8],
        [x, -38, 10],
      ],
      gold,
      1.8,
      4,
    )
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 4, s. 8–10"],
  parts: [
    [
      1,
      "Çekirdek zarfı",
      "Dış zar",
      "Zar ağı",
      "Dış zar granüllü endoplazmik retikulumla süreklidir.",
      "Zarfın iki katmanı arasındaki aralık ER boşluğuna açılır.",
    ],
    [
      2,
      "Granüllü ER",
      "RER",
      "Zar ağı",
      "Yüzeyinde ribozom taşıyan yassı zar keseleridir.",
      "Çekirdek yakınındaki mavi kıvrımları bul.",
    ],
    [
      3,
      "Lümen",
      "Kese içi",
      "Zar ağı",
      "Yeni yapılan bazı proteinler bu boşluğa geçerek katlanır.",
      "Açık renkli kesiti takip et.",
    ],
    [
      4,
      "Ribozom",
      "Zara bağlı",
      "Zar ağı",
      "Salgı ve zar proteinlerinin bir kısmını sentezler.",
      "Ribozomlar sitozole bakan yüzdedir.",
    ],
    [
      5,
      "Düz ER",
      "SER",
      "Zar ağı",
      "Tüp ağı lipit sentezi ve bazı hücrelerde kalsiyum depolanmasıyla ilişkilidir.",
      "Üzerinde bağlı ribozom bulunmaz.",
    ],
    [
      6,
      "Çıkış keseciği",
      "Vezikül",
      "Zar ağı",
      "ER’den ayrılan yükü Golgi yönünde taşır.",
      "Kesenin kenarındaki yuvarlak yapıyı bul.",
    ],
    [
      7,
      "Geçiş kanalı",
      "Translokon",
      "Protein geçişi",
      "Yeni oluşan zincirin zarı aşabildiği protein kompleksidir.",
      "Ribozomun altında, zarı baştan başa geçer.",
    ],
    [
      8,
      "Yeni zincir",
      "Polipeptit",
      "Protein geçişi",
      "Bazı proteinler sentez sürerken lümene aktarılır.",
      "Zincirin lümen tarafında uzamasını izle.",
    ],
    [
      9,
      "Kalsiyum",
      "Ca²⁺",
      "Protein geçişi",
      "Kas hücresinin özelleşmiş düz ER’sinden salındığında kasılmaya katılır.",
      "Kasılma modelindeki filamentlere geç.",
    ],
  ],
  views: [
    {
      name: "Zar ağı",
      hash: "ag",
      labels: [1, 2, 3, 4, 5, 6],
      hint: "Çekirdek zarfından uzanan yassı keseleri ve düz ER’nin dallanan tüplerini karşılaştır.",
      motion: null,
      eye: [0.22, 0.43, 1],
      draw: network,
    },
    {
      name: "Protein geçişi",
      hash: "kanal",
      labels: [2, 3, 4, 7, 8],
      hint: "Ribozomda üretilen polipeptidin kanaldan ER lümenine geçişini izle.",
      motion: "Zincir uzaması",
      samples: [0.5, 1],
      draw: exportChain,
    },
    {
      name: "Düz ER",
      hash: "duz",
      labels: [5, 9],
      hint: "Kas hücresindeki sarkoplazmik retikulumdan sitozole kalsiyum salınmasını izle.",
      motion: "Kalsiyum geçişi",
      eye: [0.35, 0.29, 1],
      samples: [0.5, 1],
      draw: smooth,
    },
  ],
}
