import { loop, ease, show } from "./biyoloji/forms.js"
import { jade, lime, gold, rust, blue, plum, cream, place } from "./biyoloji/atlas.js"

const modes = [
  [5, (t) => Math.exp(-(((t - 0.58) * 3.7) ** 2)), (t) => Math.round(t * 65) + " °C"],
  [6, (t) => Math.exp(-(((t - 0.5) * 5) ** 2)), (t) => "pH " + (t * 14).toFixed(1).replace(".", ",")],
  [3, (t) => t / (t + 0.14), (t) => "Substrat derişimi %" + Math.round(t * 100)],
  [1, (t) => (1 + Math.floor(t * 4)) / 5, (t) => 1 + Math.floor(4 * t) + " enzim"],
  [8, (t) => ease((t - 0.08) * 1.35), (t) => "Su etkinliği " + t.toFixed(2).replace(".", ",")],
]
function speed(c, i) {
  const [id, rate] = modes[i]
  const color = [rust, plum, plum, jade, blue][i]
  if (i !== 2 && i !== 3) {
    c.tube(
      id,
      [
        [-43, -28, 0],
        [-43, 27, 0],
      ],
      2.6,
      cream,
    )
    const bar = c.tube(
      id,
      [
        [-43, 0, 0],
        [-43, 1, 0],
      ],
      2.8,
      color,
    )
    bar.position.y = -28
    c.animate((t) => (bar.scale.y = 1 + 54 * t))
    c.ball(id, [-43, -28, 0], 5, color)
  }
  // İntegral, oynatma ve elle sürükleme sırasında aynı sayıda ürün verir.
  const steps = [0]
  for (let j = 1; j <= 240; j++) steps.push(steps[j - 1] + rate(j / 240) / 28)
  for (let j = 0; j < (i === 3 ? 5 : 3); j++) {
    const g = place(c, [i === 3 ? j * 19 - 38 : j * 25 - 20, 0, 0], i === 3 ? 0.8 : 1)
    const body = [c.ball(1, [0, -6, 0], [11, 8, 8], jade, null, g)]
    for (const s of [-1, 1]) {
      const tip = c.ball(2, [s * 7, 2, 0], [4.5, 8, 6], lime, null, g)
      body.push(tip)
      c.animate((t) => {
        tip.rotation.z = s * (i === 0 ? ease(4 * t - 2.6) : i === 1 ? 1 - rate(t) : 0.04)
      })
    }
    const substrate = c.ball(3, [0, 20, 5], 3.7, plum, null, g)
    const product = c.ball(4, [0, -15, 7], 3.4, gold, null, g)
    c.animate((t) => {
      const f = (steps[Math.floor(t * 240)] + j * 0.32) % 1
      // Henüz eklenmemiş enzim, substratı ve ürünü etiketleriyle birlikte gizlidir.
      const on = i !== 3 || j <= Math.floor(t * 4)
      if (i === 3) g.scale.setScalar(on ? 0.8 : 0.001)
      substrate.position.y = 25 - 21 * Math.min(1, f * 2)
      substrate.scale.setScalar(f < 0.55 ? 3.7 : 0.001)
      product.position.y = 4 - 69 * (f - 0.55)
      product.scale.setScalar(f >= 0.55 ? 3.4 : 0.001)
      for (const m of body) show(m, on)
      show(substrate, on && f < 0.55)
      show(product, on && f >= 0.55)
    })
  }
  if (i === 2)
    loop(18, (u, j) => {
      const b = c.ball(3, [(j % 6) * 13 - 32, 28 + 6 * Math.floor(j / 6), 0], 2.5, plum)
      c.animate((t) => {
        b.scale.setScalar(t >= u ? 2.5 : 0.001)
        show(b, t >= u)
      })
    })
}
function caption(i, t) {
  const [, rate, value] = modes[i]
  return (
    value(t) +
    " · Göreli hız %" +
    Math.round(rate(t) * 100) +
    ". " +
    [
      "Örnek enzimin optimum sıcaklığını bul.",
      "Farklı enzimlerin uygun pH aralıkları değişir.",
      "Doygunluğa yaklaştıkça artış yavaşlar.",
      "Substrat bolken enzim sayısı belirleyicidir.",
      "Su azalınca moleküllerin hareketi kısıtlanır.",
    ][i]
  )
}
function area(c) {
  for (const x of [-1, 1])
    for (const y of [-1, 1])
      for (const z of [-1, 1]) {
        const m = c.box(7, [x * 9, y * 9, z * 9], [18, 18, 18], jade)
        c.animate((t) => m.position.set(x * (9 + 12 * t), y * (9 + 12 * t), z * (9 + 12 * t)))
      }
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 3, s. 5–9"],
  parts: [
    [
      1,
      "Enzim",
      "Katalizör",
      "Tepkime ortamı",
      "Aktif merkeze bağlanan substratın ürüne dönüşmesini hızlandırır.",
      "Model tek bir örnek enzim içindir.",
    ],
    [
      2,
      "Aktif merkez",
      "Bağlanma bölgesi",
      "Tepkime ortamı",
      "Kimyasal çevre ve biçim bağlanmayı etkiler.",
      "Yüksek sıcaklıktaki şekil değişimine bak.",
    ],
    [
      3,
      "Substrat",
      "Tepkimeye giren",
      "Tepkime ortamı",
      "Enzim derişimi sabitken bütün merkezler dolunca hız bir sınıra yaklaşır.",
      "Koyu mor tanecikleri takip et.",
    ],
    [
      4,
      "Ürün",
      "Tepkime sonucu",
      "Tepkime ortamı",
      "Ürün oluşma hızı enzim etkinliğini izlemek için kullanılabilir.",
      "Turuncu taneciklerin çıkış sıklığına bak.",
    ],
    [
      5,
      "Isı göstergesi",
      "Sıcaklık",
      "Koşullar",
      "Isınma bir sınıra kadar etkinliği artırabilir. Aşırı ısı yapıyı bozabilir.",
      "Düşük sıcaklıktaki yavaşlamayla karşılaştır.",
    ],
    [
      6,
      "Asitlik göstergesi",
      "pH",
      "Koşullar",
      "pH aktif merkezdeki yük dağılımını etkiler. Her enzim için uygun aralık farklıdır.",
      "Bu örneğin en yüksek etkinliği nötr çevrededir.",
    ],
    [
      7,
      "Yüzey",
      "Temas alanı",
      "Koşullar",
      "Aynı miktardaki madde küçük parçalara ayrılınca erişilebilir yüzeyi artabilir.",
      "Küpün sekiz parçaya ayrılmasını izle.",
    ],
    [
      8,
      "Su",
      "Çözücü",
      "Koşullar",
      "Su etkinliği ve moleküllerin hareketliliği enzim işlevini etkiler.",
      "Evrensel bir alt su yüzdesi yoktur.",
    ],
  ],
  views: [
    {
      name: "Sıcaklık",
      hash: "sicaklik",
      labels: [1, 2, 3, 4, 5],
      hint: "Temsilî hızları karşılaştır.",
      motion: "Sıcaklık",
      eye: [0.15, 0.16, 1],
      samples: [0.5, 1],
      draw: (c) => speed(c, 0),
      caption: (t) => caption(0, t),
    },
    {
      name: "pH",
      hash: "ph",
      labels: [1, 2, 3, 4, 6],
      hint: "Temsilî hızları karşılaştır.",
      motion: "pH",
      eye: [0.15, 0.16, 1],
      samples: [0.5, 1],
      draw: (c) => speed(c, 1),
      caption: (t) => caption(1, t),
    },
    {
      name: "Substrat",
      hash: "substrat",
      labels: [1, 2, 3, 4],
      hint: "Temsilî hızları karşılaştır.",
      motion: "Substrat",
      eye: [0.15, 0.16, 1],
      samples: [0.5, 1],
      draw: (c) => speed(c, 2),
      caption: (t) => caption(2, t),
    },
    {
      name: "Enzim",
      hash: "enzim",
      labels: [1, 2, 3, 4],
      hint: "Temsilî hızları karşılaştır.",
      motion: "Enzim",
      eye: [0.15, 0.16, 1],
      samples: [0.5, 1],
      draw: (c) => speed(c, 3),
      caption: (t) => caption(3, t),
    },
    {
      name: "Su",
      hash: "su",
      labels: [1, 2, 3, 4, 8],
      hint: "Temsilî hızları karşılaştır.",
      motion: "Su",
      eye: [0.15, 0.16, 1],
      samples: [0.5, 1],
      draw: (c) => speed(c, 4),
      caption: (t) => caption(4, t),
    },
    {
      name: "Yüzey",
      hash: "alan",
      labels: [7],
      hint: "Aynı hacim sekiz eş küpe ayrılınca toplam yüzey iki katına çıkar.",
      motion: "Temas alanı",
      eye: [0.62, 0.51, 1],
      samples: [0.5, 1],
      draw: area,
    },
  ],
}
