import { molecule, pubchem } from "./biyoloji/molecule.js"
import { loop, stream, tau, sin, cos, ease } from "./biyoloji/forms.js"
import { jade, gold, rust, aqua, plum, iris } from "./biyoloji/atlas.js"

function energy(c, synthesis) {
  // Şemada adenozinin halkalarını ve fosfatları ayrı tut.
  for (const [x, y, n, col] of [
    [-35, 4, 6, plum],
    [-24, 4, 5, iris],
    [-13, -4, 5, aqua],
  ]) {
    const points = loop(n, (u) => [x + 7 * cos(tau * u), y + 7 * sin(tau * u), 0])
    points.forEach((point) => c.ball(6, point, 2.35, col))
    c.tube(6, [...points, points[0]], 1.2, col)
  }
  c.tube(
    6,
    [
      [-6, -4, 0],
      [1, 0, 0],
      [15, 0, 0],
    ],
    1.5,
    plum,
  )
  const phosphate = (id, x, col) => {
    const g = c.group()
    g.position.x = x
    c.ball(id, [0, 0, 0], 4.2, col, null, g)
    loop(3, (u) => c.ball(id, [1.6, 5 * cos(tau * u), 5 * sin(tau * u)], 2.2, rust, null, g))
    return g
  }
  phosphate(6, 2, gold)
  phosphate(6, 15, gold)
  const p = phosphate(7, 28, gold)
  const bond = c.ball(7, [21, 0, 0], [5, 1.5, 1.5], plum)
  c.animate((t) => {
    const u = ease(synthesis ? 1 - t : t)
    p.position.set(28 + 15 * u, 16 * u, 0)
    bond.scale.set(5, 1.5, 1.5).multiplyScalar(Math.max(0.001, 1 - 4 * u))
  })
}
function motor(c) {
  for (const s of [-1, 1]) c.box(10, [s * 24, 4, 0], [30, 10, 15], aqua)
  c.tube(
    8,
    [
      [0, 13, 0],
      [0, -16, 0],
    ],
    [9, 4],
    jade,
  )
  const rotor = c.group()
  loop(9, (t) => c.ball(8, [6 * cos(t * tau), 6, 6 * sin(t * tau)], [2.6, 7, 2.6], gold, null, rotor))
  loop(6, (t) => c.ball(8, [10 * cos(t * tau), -19, 10 * sin(t * tau)], [6, 9, 6], (t * 6) % 2 ? iris : plum))
  c.animate((t) => (rotor.rotation.y = t * tau))
  loop(17, (t) => c.ball(9, [60 * t - 30, 22 + 6 * sin(29 * t), 7 * cos(t * 38)], 1.9, rust))
  stream(
    c,
    9,
    [
      [-14, 26, 0],
      [-4, 12, 7],
      [4, 0, 7],
      [23, -10, 7],
    ],
    rust,
    2.2,
    5,
  )
}
export default {
  sources: [...pubchem(5957), "Biyotik 2026 · 10. sınıf · BİKAF 1 ve 4", "Biyotik 2026 · 9. sınıf · BİKAF 3"],
  parts: [
    [
      1,
      "Adenin",
      "Azotlu baz",
      "ATP molekülü",
      "Çift halkalı adenin riboza bağlıdır.",
      "Mavi azot atomları iki halkaya da dağılmıştır.",
    ],
    [
      2,
      "Riboz",
      "Beş karbonlu şeker",
      "ATP molekülü",
      "Riboz ve adenin birlikte adenozini oluşturur.",
      "Şekerin fosfatlara uzanan karbonunu bul.",
    ],
    [
      3,
      "İlk fosfat",
      "Alfa",
      "ATP molekülü",
      "Riboza en yakın fosfattır.",
      "ADP oluşurken adenozine bağlı kalır.",
    ],
    [4, "İkinci fosfat", "Beta", "ATP molekülü", "Ortadaki fosfat grubudur.", "ADP’de uçta kalan fosfattır."],
    [
      5,
      "Uç fosfat",
      "Gama",
      "ATP molekülü",
      "ATP hidrolizinde inorganik fosfat olarak ayrılabilir.",
      "Sarı fosfor atomlarından riboza en uzak olanını bul.",
    ],
    [
      6,
      "ADP",
      "Adenozin difosfat",
      "Enerji aktarımı",
      "İki fosfat içeren nükleotittir.",
      "Fosforilasyonla ATP’ye dönüşebilir.",
    ],
    [
      7,
      "İnorganik fosfat",
      "Pᵢ",
      "Enerji aktarımı",
      "ATP sentezi sırasında ADP’ye eklenir.",
      "Hidroliz ve sentezde yönler terstir.",
    ],
    [
      8,
      "ATP sentaz",
      "Zar enzimi",
      "Enerji aktarımı",
      "Protonların akışından yararlanarak ATP sentezler.",
      "Baş bölümünü zara bağlı kısımla karşılaştır.",
    ],
    [
      9,
      "Proton",
      "H⁺",
      "Enerji aktarımı",
      "Elektrokimyasal fark doğrultusunda enzimden geçebilir.",
      "Zarın iki tarafındaki yoğunluk farkına bak.",
    ],
    [
      10,
      "İç zar",
      "Mitokondri",
      "Enerji aktarımı",
      "Proton farkının korunmasını sağlar.",
      "ATP sentazın başı matrikse bakar.",
    ],
  ],
  views: [
    {
      name: "Molekül",
      hash: "yapi",
      labels: [1, 2, 3, 4, 5],
      hint: "Adeninden riboza ve üç fosfata ilerle. Atomlar PubChem’deki örnek bir ATP biçimine göre yerleştirildi.",
      eye: [0.22, 0.13, 1],
      draw: (c) =>
        molecule(
          c,
          5957,
          (_, i) =>
            [3, 4, 5, 2, 2, 2, 3, 4, 3, 3, 5, 4, 4, 5, 5, 5, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1][i],
        ),
    },
    {
      name: "Hidroliz",
      hash: "hidroliz",
      labels: [6, 7],
      hint: "ATP suyla tepkimeye girince ADP ve inorganik fosfat oluşur. Tepkimenin toplamında açığa çıkan enerji hücresel işlere aktarılabilir.",
      motion: "ATP hidrolizi",
      samples: [0.5, 1],
      draw: (c) => energy(c, false),
    },
    {
      name: "Sentez",
      hash: "sentez",
      labels: [6, 7],
      hint: "ADP’ye fosfat eklenerek ATP sentezlenmesi için enerji gerekir. Su molekülleri gösterilmedi.",
      motion: "Fosforilasyon",
      samples: [0.5, 1],
      draw: (c) => energy(c, true),
    },
    {
      name: "ATP sentaz",
      hash: "motor",
      labels: [8, 9, 10],
      hint: "Protonların zarlar arası bölgeden matrikse geçişiyle eşleşen dönme hareketini izle.",
      motion: "Proton akışı",
      eye: [0.25, 0.3, 1],
      samples: [0.5, 1],
      draw: motor,
    },
  ],
}
