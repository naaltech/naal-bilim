import { line, loop, stream, tau, sin, cos, PI, ease } from "./biyoloji/forms.js"
import { jade, green, gold, rust, blue, plum, iris, place, cup } from "./biyoloji/atlas.js"

function sac(c) {
  cup(c, 1, 27, 27, 23, 2.1, iris)
  c.ball(1, [0, 0, -10], [26, 26, 12], 0xdbcbea)
  loop(8, (t) => {
    const g = place(c, [17 * cos(t * tau), 17 * sin(t * tau), 4], 1, t * tau)
    for (const k of [-1, 1]) c.ball(4, [0, k * 1.9, 0], [4, 2, 2], jade, [0, 0, k * 0.46], g)
  })
}
function pump(c) {
  sac(c)
  for (const i of [-1, 1]) c.ball(2, [i * 3, 27, 1], [3, 8, 4], plum)
  stream(
    c,
    3,
    [
      [0, 45, 3],
      [0, 26, 3],
      [0, 0, 4],
    ],
    blue,
    1.47,
    6,
  )
  loop(13, (t) => c.ball(3, [9 * cos(t * tau), 10 * sin(t * tau), 4], 1.34, blue))
}
function recycle(c, auto) {
  sac(c)
  const g = c.group()
  const id = auto ? 7 : 5
  c.ring(id, [0, 0, 0], 14, 1.5, jade, null, g)
  if (auto) {
    c.ring(7, [0, 0, 0], 11.5, 1, green, null, g)
    c.ball(8, [0, 0, 0], [10, 5, 4], rust, null, g)
    c.tube(
      8,
      line(32, (t) => [14 * t - 7, 3 * sin(8 * PI * t), 3.7]),
      0.66,
      gold,
      g,
    )
  } else loop(10, (t) => c.ball(5, [7 * cos(t * tau), 6 * sin(t * tau), 0], 3, rust, null, g))
  c.animate((t) => {
    g.position.set(-47 + 47 * ease(t * 1.65), 0, 7)
    g.scale.setScalar(1 - 0.999 * ease((t - 0.5) * 3))
  })
  loop(12, (t) => {
    const m = c.ball(6, [0, 0, 10], 1.8, gold)
    c.animate((u) => {
      const v = ease((u - 0.55) * 2.3)
      m.position.set(9 * cos(t * tau) + 39 * v, 10 * sin(t * tau) + 8 * sin(t * 22) * v, 9)
      m.scale.setScalar(0.001 + 2 * ease((u - 0.49) * 5))
    })
  })
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 4, s. 11–13", "Biyotik 2026 · 10. sınıf · BİKAF 3, s. 2"],
  parts: [
    [
      1,
      "Lizozom zarı",
      "Tek katlı zar",
      "Hücre içi sindirim",
      "Sindirim enzimlerini sitozolden ayırır.",
      "Zara gömülü pompayı bul.",
    ],
    [
      2,
      "Proton pompası",
      "V tipi ATPaz",
      "Hücre içi sindirim",
      "ATP kullanarak lümene proton taşır.",
      "İç ortamın asidik kalmasına yardım eder.",
    ],
    [
      3,
      "Proton",
      "H⁺",
      "Hücre içi sindirim",
      "Lümende birikmesi pH’ı düşürür.",
      "Mavi taneciklerin yönüne bak.",
    ],
    [
      4,
      "Hidrolaz",
      "Sindirim enzimi",
      "Hücre içi sindirim",
      "Asidik ortamda büyük molekülleri hidrolizle parçalar.",
      "Yeşil enzimlerin girintilerine yaklaş.",
    ],
    [
      5,
      "Besin kofulu",
      "Fagozom",
      "Geri kazanım",
      "Hücreye alınan büyük parçacıkları taşır.",
      "Lizozomla birleştiğinde içerik enzimlere ulaşır.",
    ],
    [
      6,
      "Küçük moleküller",
      "Yapı taşları",
      "Geri kazanım",
      "Sindirim ürünleri taşıyıcılarla sitozole geçebilir.",
      "Sarı birimlerin dışa hareketini izle.",
    ],
    [
      7,
      "Otofagozom",
      "Çift zar",
      "Geri kazanım",
      "Eskimiş hücresel bileşenleri sararak lizozoma taşır.",
      "İki zar halkası besin kofulundan ayırt edilmesini sağlar.",
    ],
    [
      8,
      "Mitokondri",
      "Otofaji örneği",
      "Geri kazanım",
      "İşlevi bozulan mitokondri geri dönüşüme alınabilir.",
      "İç kıvrımlarıyla tanınır.",
    ],
  ],
  views: [
    {
      name: "Asitlik",
      hash: "asit",
      labels: [1, 2, 3, 4],
      hint: "Proton pompalarının ATP kullanarak iç ortamı nasıl asidik tuttuğunu izle.",
      motion: "Proton taşınması",
      eye: [0.24, 0.21, 1],
      samples: [0.5, 1],
      draw: pump,
    },
    {
      name: "Sindirim",
      hash: "besin",
      labels: [5, 1, 4, 6],
      hint: "Besin kofulunun lizozomla birleşmesinden sonra yapı taşlarının sitozole dönüşünü izle.",
      motion: "Hücre içi sindirim",
      samples: [0.5, 1],
      draw: (c) => recycle(c, false),
    },
    {
      name: "Otofaji",
      hash: "otofaji",
      labels: [7, 8, 1, 4, 6],
      hint: "Çift zarla çevrilen mitokondrinin lizozomda parçalanmasını ve yapı taşlarının geri kazanılmasını izle.",
      motion: "Otofaji",
      samples: [0.5, 1],
      draw: (c) => recycle(c, true),
    },
  ],
}
