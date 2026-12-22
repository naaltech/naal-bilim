import { loop, stream, tau, sin, cos, ease, show, sheet } from "./biyoloji/forms.js"
import {
  brown,
  aqua,
  petal,
  ink,
  jade,
  green,
  lime,
  gold,
  rust,
  pink,
  iris,
  cream,
} from "./biyoloji/atlas.js"

import { valley, grove, tree, height, school, bird } from "./biyoloji/land.js"
function shore(c) {
  valley(c, 1, 2)
  grove(c, 3, 15)
  const predator = bird(c, 5, [32, 20, -14], 1.35)
  c.animate((t) => (predator.position.x = 44 - 32 * t))
  loop(7, (t) => {
    const fish = school(c, 4, [34 + 10 * sin(25 * t), -2.5, 22 * cos(t * tau)], 0.62)
    c.animate((u) => (fish.position.x = 34 + 10 * sin(25 * t) - 4 * u))
  })
  for (let j = 0; j < 7; j++) {
    const x = -15 + 3 * j,
      z = 18 + 5 * sin(j),
      y = height(x, z)
    c.tube(
      6,
      [
        [x, y, z],
        [x, y + 4, z],
      ],
      0.6,
      cream,
    )
    c.ball(6, [x, y + 4, z], [2.4, 1.4, 2.4], rust)
  }
}
function web(c) {
  loop(15, (t) => c.ball(7, [19 * cos(t * tau), -29 + 3 * sin(5 * t * tau), 6 * sin(t * tau)], 1.9, green))
  for (const s of [-1, 1]) {
    loop(4, (t) => c.ball(8, [28 * s + 4 * cos(tau * t), -9, 4 * sin(tau * t)], [2, 3, 1], iris))
    school(c, 4, [s * 22, 12, 0], 1.3)
    for (const path of [
      [
        [0, -27, 0],
        [s * 26, -10, 0],
      ],
      [
        [s * 26, -8, 0],
        [s * 22, 12, 0],
      ],
      [
        [s * 22, 13, 0],
        [0, 32, 0],
      ],
      [
        [s * 26, -8, 0],
        [-s * 22, 12, 0],
      ],
    ]) {
      c.tube(9, path, 0.31, jade)
      stream(c, 9, path, gold, 1.15, 3)
    }
  }
  bird(c, 5, [0, 32, 0], 1.4)
}
function succession(c) {
  // Birincil süksesyon topraksız kayada başlar: yüzey ve kesit ana kayadır. Likenlerden sonra
  // kayanın üstünde ince bir toprak tabakası belirir; otlar, çalılar ve ağaçlar onun üstünde gelişir.
  valley(c, 18, 2, 18, 0xbdae8f, [0xa49d90, 0x8f897e, 0x7b766d])
  const soil = c.mesh(
    1,
    sheet(60, 54, (u, v) => {
      const x = 65 * u - 52,
        z = v * 62 - 31
      return [x, height(x, z) + 0.35, z]
    }),
    0x8a6a48,
  )
  c.animate((u) => show(soil, u >= 0.22))
  loop(16, (t, i) => {
    const x = -46 + 54 * t,
      z = 22 * sin(i * 4),
      y = height(x, z)
    const moss = c.ball(10, [x, y, z], [4, 1.6, 4], gold)
    const shrub = c.ball(11, [x, y, z], 4, green)
    const g = tree(c, 3, x, z, 1, i % 3 !== 0)
    c.animate((u) => {
      // Likenler kayaya yapışık, yassı lekeler hâlinde yayılır.
      const k = 1 + 3 * ease(u * 4)
      moss.scale.set(k, 0.4 * k, k)
      // Ağaçlar büyüdükçe gölgede kalan çalılar geriler: türler birbirinin yerini alır.
      shrub.scale.setScalar(0.002 + 5 * ease(u * 3 - 0.65) * (1 - 0.65 * ease(u * 3 - 1.8)))
      g.scale.setScalar(0.001 + (0.6 + t * 0.4) * ease(u * 3 - 1.8))
      // Henüz çıkmamış çalı ve ağacın etiketi boş zemini göstermesin.
      show(shrub, ease(u * 3 - 0.65) > 0.05)
      show(g, ease(u * 3 - 1.8) > 0.08)
    })
  })
}
function pyramid(c) {
  for (let j = 0; j < 4; j++) {
    const w = 90 - 20 * j
    c.box(j ? 13 : 12, [0, j * 13, 0], [w, 12, w * 0.62], [green, lime, gold, pink][j])
    loop(7 + j * 3, (t) => c.ball(14, [(t - 0.46) * w, 13 * j + 2 * sin(t * 25), w * 0.31], 0.85, rust))
  }
}

function symbiosis(c) {
  for (const x of [-26, 26]) {
    c.tube(
      15,
      [
        [x, -26, 0],
        [x - 1, -4, 0],
        [x, 25, 0],
      ],
      [2.2, 1.6, 0.7],
      jade,
    )
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) petal(c, 15, [x, 4 * i, 0], s * 1.28, 18, 4, green)
  }
  loop(10, (t) => petal(c, 15, [-26, 25, 0], tau * t, 12, 4, pink))
  c.ball(15, [-26, 25, 1], 5, gold)
  const bee = c.group()
  c.ball(16, [0, 0, 0], [6, 3, 3], gold, null, bee)
  for (let i = -1; i <= 1; i++) c.ball(16, [i * 3, 0, 0], [1, 3.1, 3.2], ink, null, bee)
  for (const s of [-1, 1]) c.ball(16, [s * 2, 4, 0], [3, 5, 1], aqua, [0, 0, -s * 0.7], bee)
  c.animate((t) => bee.position.set(-18 + 16 * cos(t * tau), 27 + 8 * sin(t * tau), 7))
  for (let j = 0; j < 5; j++) {
    const x = 26 + 3 * sin(4 * j),
      y = 8 + 4 * j
    c.ball(17, [x, y, 2], [2.6, 3.3, 2], lime)
    for (const s of [-1, 1])
      for (const k of [-1, 0, 1])
        c.tube(
          17,
          [
            [x, y, 2],
            [x + 4 * s, y + 2 * k, 0],
          ],
          0.25,
          brown,
        )
  }
}

export default {
  sources: ["Biyotik 2026 · 10. sınıf · BİKAF 5 ve 6", "Biyotik 2026 · 9. sınıf · BİKAF 8"],
  parts: [
    [
      1,
      "Toprak",
      "Abiyotik bileşen",
      "Göl kıyısı",
      "Mineraller ve su bitki köklerine topraktan ulaşır.",
      "Kıyı kesitindeki tabakalara bak.",
    ],
    [
      2,
      "Göl",
      "Su ortamı",
      "Göl kıyısı",
      "Işık, sıcaklık ve çözünmüş oksijen sucul yaşamı etkiler.",
      "Kıyı ile açık suyu karşılaştır.",
    ],
    [
      3,
      "Ağaç topluluğu",
      "Üreticiler",
      "Göl kıyısı",
      "Fotosentez yoluyla organik madde üretir.",
      "Farklı türler aynı ortamda yaşayabilir.",
    ],
    [
      4,
      "Balık popülasyonu",
      "Aynı tür",
      "Göl kıyısı",
      "Belirli bir alanda yaşayan aynı türe ait bireylerin tümüdür.",
      "Sarı balıkların dağılımını incele.",
    ],
    [
      5,
      "Balıkçıl kuş",
      "Avcı",
      "Göl kıyısı",
      "Balıklarla beslenebilir ve av popülasyonunu etkileyebilir.",
      "İki tür arasındaki av ve avcı ilişkisini düşün.",
    ],
    [
      6,
      "Mantar",
      "Ayrıştırıcı",
      "Göl kıyısı",
      "Bazı mantarlar ölü organik maddeleri parçalayarak mineral döngüsüne katılır.",
      "Toprağın üzerindeki şapkaları bul.",
    ],
    [
      7,
      "Fitoplankton",
      "Birinci trofik düzey",
      "Besin ağı",
      "Sudaki üreticilerdendir.",
      "Ağın başlangıcını oluşturan yeşil hücrelerdir.",
    ],
    [
      8,
      "Zooplankton",
      "Birincil tüketici örneği",
      "Besin ağı",
      "Bu örnekte fitoplanktonla beslenir.",
      "Enerji akışını küçük balıklara kadar izle.",
    ],
    [
      9,
      "Enerji aktarımı",
      "Beslenme",
      "Besin ağı",
      "Organik maddelerdeki kimyasal enerjinin bir kısmı sonraki düzeye aktarılır.",
      "Hareketin yönü besinden tüketiciye doğrudur.",
    ],
    [
      18,
      "Kaya yüzeyi",
      "Topraksız başlangıç",
      "Süksesyon",
      "Birincil süksesyon daha önce canlı yaşamamış, topraksız çıplak kayada başlar.",
      "Likenler ve ayrışma kayayı zamanla parçalar; ölen canlıların kalıntılarıyla ince bir toprak tabakası oluşur.",
    ],
    [
      10,
      "Öncü türler",
      "Likenler",
      "Süksesyon",
      "Çıplak kayalarda toprak oluşumuna katkıda bulunabilir.",
      "Kayaya yapışık sarı lekelerin yayılışını izle.",
    ],
    [
      11,
      "Ot ve çalılar",
      "Topluluk değişimi",
      "Süksesyon",
      "Toprak geliştikçe farklı bitkiler yerleşebilir.",
      "Her ortamda aynı tür dizisi oluşmaz.",
    ],
    [
      12,
      "Üretici düzeyi",
      "Taban",
      "Enerji piramidi",
      "Ekosisteme giren enerjinin bir kısmını organik maddede tutar.",
      "En geniş katmanı bul.",
    ],
    [
      13,
      "Tüketici düzeyleri",
      "Trofik basamaklar",
      "Enerji piramidi",
      "Yukarı çıkıldıkça aktarılan enerji azalır.",
      "Katmanlar sayısal ölçekte çizilmedi.",
    ],
    [
      14,
      "Kirletici",
      "Biyolojik büyütme",
      "Enerji piramidi",
      "Bazı kalıcı maddelerin derişimi üst beslenme düzeylerinde artabilir.",
      "Kırmızı noktaların birim hacimdeki yoğunluğunu karşılaştır.",
    ],
    [
      15,
      "Çiçekli bitki",
      "Üretici",
      "Türler arası ilişkiler",
      "Bitki, farklı türlerle farklı ilişkiler kurabilir.",
      "Arıyla yaprak bitinin bitkiye etkisini karşılaştır.",
    ],
    [
      16,
      "Arı",
      "Mutualizm",
      "Türler arası ilişkiler",
      "Nektar alan arı çiçekler arasında polen taşıdığında iki tür de yarar sağlar.",
      "Polenin taşınması bitkide üremeyi destekler.",
    ],
    [
      17,
      "Yaprak biti",
      "Bitki öz suyuyla beslenme",
      "Türler arası ilişkiler",
      "Bitkinin iletim dokusundan öz su emerek beslenir.",
      "Bu etkileşimde bitki zarar görür.",
    ],
  ],
  views: [
    {
      name: "Göl kıyısı",
      hash: "gol",
      labels: [1, 2, 3, 4, 5, 6],
      hint: "Göl kıyısındaki komüniteyi oluşturan canlılarla cansız çevreyi birlikte incele.",
      motion: "Av ve avcı",
      eye: [0.42, 0.63, 1],
      samples: [0.5, 1],
      draw: shore,
    },
    {
      name: "Besin ağı",
      hash: "ag",
      labels: [7, 8, 4, 5, 9],
      hint: "Sarı taneciklerle enerji aktarımını izle. Balıklar birden fazla kaynaktan beslenebilir.",
      motion: "Enerji akışı",
      eye: [0.16, 0.22, 1],
      samples: [0.5, 1],
      draw: web,
    },
    {
      name: "Süksesyon",
      hash: "suksesyon",
      labels: [18, 10, 1, 11, 3],
      hint: "Birincil süksesyon örneğinde öncü türlerden ağaçlara geçişi izle. Uzun zaman aralıkları sıkıştırıldı.",
      motion: "Komünitenin değişimi",
      eye: [0.4, 0.64, 1],
      samples: [0.5, 1],
      draw: succession,
    },
    {
      name: "Piramit",
      hash: "piramit",
      labels: [12, 13, 14],
      hint: "Üste çıktıkça enerji azalır. Kırmızı noktalar kalıcı bir kirleticinin artan derişimini temsil eder.",
      eye: [0.44, 0.48, 1],
      draw: pyramid,
    },
    {
      name: "Etkileşimler",
      hash: "iliski",
      labels: [15, 16, 17],
      hint: "Solda tozlaşmaya yardım eden arıyı, sağda bitki öz suyuyla beslenen yaprak bitlerini incele.",
      draw: symbiosis,
      motion: "Arının hareketi",
      samples: [0.25, 0.5, 0.75],
    },
  ],
}
