import { sprout, sun } from "./biyoloji/botany.js"
import { loop, sin, ease, clamp, show } from "./biyoloji/forms.js"
import { jade, green, lime, gold, rust, blue, aqua, plum, iris, ink } from "./biyoloji/atlas.js"

const colors = [plum, blue, aqua, green, lime, gold, rust]
const peak = (x, w) => Math.exp(-((x / w) ** 2))
const conditions = [
  [3, "Işık şiddeti", (t) => Math.min(0.83, 1.32 * t)],
  [4, "CO₂ düzeyi", (t) => t / (t + 0.22)],
  [5, "Sıcaklık", (t) => peak(t - 0.52, 0.32)],
  [6, "Su düzeyi", (t) => 0.73 * ease(t * 1.5)],
  [7, "Magnezyum düzeyi", (t) => 0.69 * ease(t * 1.8)],
  [8, "pH", (t) => peak(t - 0.48, 0.23)],
  [9, "Dalga boyu", (t) => 0.14 + 0.78 * peak(t - 0.15, 0.17) + 0.72 * peak(t - 0.87, 0.14)],
]
function caption(i, t) {
  const [, label, rate] = conditions[i]
  const unit =
    i === 2
      ? Math.round(55 * t) + " °C"
      : i === 5
        ? (t * 14).toFixed(1).replace(".", ",")
        : i === 6
          ? Math.round(400 + 300 * t) + " nm"
          : "%" + Math.round(t * 100)
  return (
    label +
    " " +
    unit +
    " · Örnek bağıl hız %" +
    Math.round(100 * rate(t)) +
    ". " +
    (i === 6 ? "Mavi, yeşil ve kırmızı bölgeleri karşılaştır." : "Diğer koşullar sabit. Değerler temsilîdir.")
  )
}
function response(c, i) {
  const [id, , rate] = conditions[i]
  sprout(c, 1, [0, -30, 0], 1.3, true)
  if (i === 0) sun(c, 3, -32, 28)
  const color = [gold, ink, rust, blue, jade, plum, iris][i]
  for (let j = 0; j < 7; j++) {
    const x = -44 + 4 * j
    const ray = c.tube(
      id,
      [
        [x, -22, 0],
        [x, 6, 0],
      ],
      1.5,
      i === 6 ? colors[j] : color,
    )
    c.animate((t) => (ray.position.y = (i === 6 ? Math.floor(t * 6.99) === j : 7 * t > j) ? 9 : 0))
  }
  c.tube(
    id,
    [
      [-44, -24, 0],
      [-20, -24, 0],
    ],
    0.4,
    ink,
  )
  const meter = c.ball(id, [-44, -24, 0], 2.8, color)
  c.animate((t) => (meter.position.x = -44 + 24 * t))
  loop(28, (u, j) => {
    const b = c.ball(2, [25 + 5 * (j % 4), -26 + 8 * Math.floor(j / 4), 2 * sin(j)], 2.25, aqua)
    c.animate((t) => {
      b.scale.setScalar(0.001 + 2.25 * clamp((rate(t) - u) * 28))
      show(b, rate(t) > u)
    })
  })
}
export default {
  sources: ["Biyotik 2026 · 10. sınıf · BİKAF 2, s. 8–10 ve 22"],
  parts: [
    [
      1,
      "Yeşil bitki",
      "Üretici",
      "Örnek su bitkisi",
      "Kloroplastları ışık enerjisini kimyasal enerjiye dönüştürür.",
      "Diğer koşullar sabitken tek bir değişkeni izle.",
    ],
    [
      2,
      "Oksijen",
      "Göreli hız",
      "Örnek su bitkisi",
      "Çıkan oksijen miktarı fotosentezin hızına ilişkin bilgi verir.",
      "Kabarcık sayısı burada yalnızca göreli bir göstergedir.",
    ],
    [
      3,
      "Işık",
      "Foton akısı",
      "Örnek su bitkisi",
      "Işık artarken başka bir koşul sınırlayıcı hâle gelebilir.",
      "Işığın artmasına rağmen hızın az değiştiği bölgeyi bul.",
    ],
    [
      4,
      "Karbondioksit",
      "CO₂",
      "Örnek su bitkisi",
      "Organik moleküller için karbon kaynağıdır.",
      "Karbondioksit derişimi arttıkça artış yavaşlar.",
    ],
    [
      5,
      "Sıcaklık",
      "Enzimler",
      "Örnek su bitkisi",
      "Düşük ve aşırı yüksek sıcaklıklar tepkimeleri sınırlar.",
      "En uygun aralık türe göre değişir.",
    ],
    [
      6,
      "Su",
      "H₂O",
      "Örnek su bitkisi",
      "Su hem tepkimelerde kullanılır hem stomaların açılmasını etkiler.",
      "Su eksikliği gaz alışverişini sınırlayabilir.",
    ],
    [
      7,
      "Mineral",
      "Magnezyum örneği",
      "Örnek su bitkisi",
      "Klorofilin merkezinde magnezyum bulunur.",
      "Eksik olan mineral gelişimi sınırlayabilir.",
    ],
    [
      8,
      "Ortam pH’si",
      "Asitlik",
      "Örnek su bitkisi",
      "Enzimlerin çalışma koşulları ve çözünmüş karbon biçimleri etkilenebilir.",
      "Bağıl değişim örnek bir ortam içindir.",
    ],
    [
      9,
      "Dalga boyu",
      "Görünür ışık",
      "Örnek su bitkisi",
      "Klorofiller mavi ve kırmızı ışığı güçlü soğurur.",
      "Yeşil bölgede de fotosentez gerçekleşebilir.",
    ],
  ],
  views: [
    {
      name: "Işık",
      hash: "isik",
      labels: [1, 2, 3],
      hint: "Koşulların etkisini incele.",
      motion: "Işık",
      eye: [0.14, 0.1, 1],
      samples: [0.5, 1],
      draw: (c) => response(c, 0),
      caption: (t) => caption(0, t),
    },
    {
      name: "CO₂",
      hash: "co2",
      labels: [1, 2, 4],
      hint: "Koşulların etkisini incele.",
      motion: "CO₂",
      eye: [0.14, 0.1, 1],
      samples: [0.5, 1],
      draw: (c) => response(c, 1),
      caption: (t) => caption(1, t),
    },
    {
      name: "Sıcaklık",
      hash: "sicaklik",
      labels: [1, 2, 5],
      hint: "Koşulların etkisini incele.",
      motion: "Sıcaklık",
      eye: [0.14, 0.1, 1],
      samples: [0.5, 1],
      draw: (c) => response(c, 2),
      caption: (t) => caption(2, t),
    },
    {
      name: "Su",
      hash: "su",
      labels: [1, 2, 6],
      hint: "Koşulların etkisini incele.",
      motion: "Su",
      eye: [0.14, 0.1, 1],
      samples: [0.5, 1],
      draw: (c) => response(c, 3),
      caption: (t) => caption(3, t),
    },
    {
      name: "Mineral",
      hash: "mineral",
      labels: [1, 2, 7],
      hint: "Koşulların etkisini incele.",
      motion: "Mineral",
      eye: [0.14, 0.1, 1],
      samples: [0.5, 1],
      draw: (c) => response(c, 4),
      caption: (t) => caption(4, t),
    },
    {
      name: "pH",
      hash: "ph",
      labels: [1, 2, 8],
      hint: "Koşulların etkisini incele.",
      motion: "pH",
      eye: [0.14, 0.1, 1],
      samples: [0.5, 1],
      draw: (c) => response(c, 5),
      caption: (t) => caption(5, t),
    },
    {
      name: "Dalga boyu",
      hash: "renk",
      labels: [1, 2, 9],
      hint: "Koşulların etkisini incele.",
      motion: "Dalga boyu",
      eye: [0.14, 0.1, 1],
      samples: [0.5, 1],
      draw: (c) => response(c, 6),
      caption: (t) => caption(6, t),
    },
  ],
}
