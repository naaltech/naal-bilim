import { polymer as closeup } from "./lab/environment.js"
import { cylinder, cone, surface, place, palette, seeded, mix, ease, span, clamp, sin, cos, tau, PI, loop, num, show } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, green, red, plum, sky, white, aqua, cream, jade, brown, lime } = palette

// Plastik atık güneş ışığı ve dalgalarla parçalanır: makro → mikro (< 5 mm) → nano (< 100 nm).
const stages = [
  [1, 1, 0],
  [2, 10, 0.25],
  [3, 50, 0.5],
  [4, 180, 0.75],
]
function breakdown(c) {
  const sea = surface(c, 5, 40, 14, 110, 40, (x, z, t) => 1.2 * sin(x * 0.15 + tau * 2 * t) * cos(z * 0.2), aqua)
  const rand = seeded(8)
  const bottle = place(c, [0, 6, 0], 1, [0, 0, PI / 2.3])
  cylinder(c, 1, [0, -10, 0], 4.6, 16, sky, bottle, 30)
  cylinder(c, 1, [0, 6, 0], 4.6, 5, sky, bottle, 30, 1.8)
  cylinder(c, 1, [0, 11, 0], 1.9, 2.4, red, bottle, 20)
  const groups = stages.slice(1).map(([id, n, at], k) => {
    const size = [4, 1.4, 0.45][k]
    return {
      at,
      next: stages[k + 2]?.[2] ?? 2,
      items: loop(n, () => ({ p: [(rand() - 0.5) * 90 * Math.min(1, 0.3 + k * 0.35), 1.6 + rand() * 2, (rand() - 0.5) * 30], m: c.box(id, [0, 0, 0], [size, size * 0.4, size * 0.8], k === 2 ? white : sky, [rand() * 3, rand() * 3, rand() * 3]) })),
    }
  })
  c.animate((t) => {
    sea.wave(t)
    show(bottle, t < 0.25, 1)
    bottle.position.y = 6 + sin(tau * 2 * t)
    for (const { at, next, items } of groups)
      items.forEach(({ p, m }, i) => {
        m.position.set(p[0], p[1] + 0.8 * sin(tau * 2 * t + i), p[2])
        show(m, t >= at && t < next, 1)
      })
  })
}
// Biyobirikim: plankton → küçük balık → büyük balık; besin zincirinde yukarı çıktıkça mikroplastik birikir.
function fish(c, id, p, s, color) {
  const g = place(c, p, s)
  c.ball(id, [0, 0, 0], [8, 4, 3], color, null, g)
  cone(c, id, [-9, 0, 0], 3, 4, color, [0, 0, PI / 2], g)
  c.ball(0, [5, 1.2, 2.4], 0.7, ink, null, g)
  return g
}
const chain = [
  [6, -40, 0.25, 2],
  [7, -8, 0.9, 6],
  [8, 30, 1.6, 18],
]
function food(c) {
  const rand = seeded(2)
  const plankton = loop(10, () => c.ball(6, [-46 + rand() * 14, (rand() - 0.5) * 16, (rand() - 0.5) * 8], 1.6, lime))
  const hosts = [null, fish(c, 7, [-8, 0, 0], 0.9, steel), fish(c, 8, [30, 0, 0], 1.6, plum)]
  const dots = chain.map(([, x, s, n], k) =>
    loop(n, () => {
      const p = k === 0 ? [-46 + rand() * 14, (rand() - 0.5) * 16, 5] : [x + (rand() - 0.5) * 10 * s, (rand() - 0.5) * 4 * s, 3.2 * s]
      return c.ball(9, p, 0.6, red)
    }),
  )
  c.animate((t) => {
    dots.forEach((list, k) => {
      const shown = Math.round(list.length * ease(span(t, k * 0.3, k * 0.3 + 0.4)))
      list.forEach((m, i) => show(m, i < shown, 0.6))
    })
    hosts.forEach((g, k) => g && (g.rotation.z = 0.1 * sin(tau * 2 * t + k)))
  })
}
// Lotus etkisi: nano yapılı yüzeyde su damlası küreleşir ve kirleri alıp yuvarlanır.
function lotus(c) {
  c.box(10, [-28, -4, 0], [40, 2, 16], green)
  c.box(11, [28, -4, 0], [40, 2, 16], jade)
  loop(10, (u) => loop(4, (v) => cylinder(c, 12, [-46 + u * 40 + 1.8, -3, -6 + v * 4], 0.6, 1.6, green, null, 10)))
  const drop = c.ball(13, [-40, 2.4, 0], 4, sky)
  const flat = c.ball(14, [28, -2.4, 0], [10, 1.2, 6], sky)
  const rand = seeded(4)
  const dirt = loop(8, (u) => ({ x: -40 + u * 30 + rand() * 2, m: c.ball(15, [-40 + u * 30, -1.8, (rand() - 0.5) * 6], 0.7, brown) }))
  loop(6, (u) => c.ball(15, [20 + u * 3, -2.6, (rand() - 0.5) * 6], 0.7, brown))
  c.animate((t) => {
    const x = -40 + 28 * ease(t)
    drop.position.x = x
    drop.rotation.z = -(x + 40) / 4
    dirt.forEach(({ x: dx, m }) => {
      const picked = x + 3 > dx
      m.position.x = picked ? x + (dx % 2) : dx
      m.position.y = picked ? 2.4 + (dx % 3) - 1.5 : -1.8
      m.position.z = picked ? 3.6 : m.position.z
    })
    flat.scale.x = 10 + 2 * ease(t)
  })
}

export default {
  sources: ["Kimya 11 · MEB ders kitabı · 3. tema, 3.1.2–3.1.3. Nanoteknoloji Ürünleri, Mikroplastikler ve Nanoplastikler, s. 296–311"],
  parts: [
    ...closeup.parts,
    [1, "Plastik şişe", "Makroplastik", "Parçalanma", "Denize ulaşan plastik atık yüzyıllarca yok olmaz.", "Pek çok plastik doğada çok yavaş bozunur. Küçük parçalara ayrıldığında da ortamda kalabilir."],
    [2, "Plastik parçalar", "Santimetre boyutu", "Parçalanma", "Güneşin morötesi ışınları ve dalgalar plastiği kırılganlaştırır.", "Fotobozunma"],
    [3, "Mikroplastikler", "< 5 mm", "Parçalanma", "Gözle zor görülen plastik tanecikler.", "Kozmetik ürünlerdeki mikro boncuklar ve sentetik lifler de kaynaktır."],
    [4, "Nanoplastikler", "< 100 nm", "Parçalanma", "Hücre zarından geçebilecek kadar küçüktür.", "Su arıtma tesislerinde tutulmaları çok zordur."],
    [5, "Deniz", "Okyanus", "Parçalanma", "Plastik atıkların büyük kısmı denizlerde birikir.", "Atıkları azaltmak, yeniden kullanmak ve geri dönüştürmek gerekir."],
    [6, "Planktonlar", "Besin zincirinin başı", "Biyobirikim", "Mikroplastikleri besin sanarak yutar.", "Mikroplastikler zararlı kimyasalları yüzeylerinde toplar."],
    [7, "Küçük balık", "Birincil tüketici", "Biyobirikim", "Çok sayıda plankton yer.", "Alınan ve atılan miktarlar, birikimi birlikte belirler."],
    [8, "Büyük balık", "Üst tüketici", "Biyobirikim", "Çok sayıda küçük balık yer; en çok mikroplastik onda birikir.", "İnsan da besin zincirinin ucundadır."],
    [9, "Mikroplastik tanecikleri", "Birikim", "Biyobirikim", "Bazı parçalar vücuttan atılırken bazıları dokularda kalabilir.", "Biyobirikim, bir maddenin zamanla bir canlıda birikmesidir."],
    [10, "Nano yapılı yüzey", "Lotus yaprağı", "Lotus etkisi", "Yüzeydeki nano çıkıntılar suyun tutunmasını engeller.", "Süper hidrofobik yüzey"],
    [11, "Düz yüzey", "Sıradan yüzey", "Lotus etkisi", "Su damlası yayılır ve kiri bırakmaz.", "Temas açısı küçüktür."],
    [12, "Nano çıkıntılar", "Yüzey dokusu", "Lotus etkisi", "Damla yalnızca uçlara değer; altında hava kalır.", "Kendi kendini temizleyen camlar ve kumaşlar bu ilkeyle üretilir."],
    [13, "Küresel damla", "Yüksek temas açısı", "Lotus etkisi", "Yuvarlanırken kir taneciklerini toplar.", "Temas açısı 150°'den büyüktür."],
    [14, "Yayılan damla", "Düşük temas açısı", "Lotus etkisi", "Yüzeye yapışır, yuvarlanmaz.", "Nanoteknoloji: 1–100 nm boyutundaki yapılarla çalışma."],
    [15, "Kir tanecikleri", "Toz", "Lotus etkisi", "Nano yüzeyde damlayla birlikte uzaklaşır.", "Gümüş nanoparçacıklar da kumaşlarda mikrop öldürücü olarak kullanılır."],
  ],
  views: [
    closeup.view,
    {
      name: "Parçalanma",
      hash: "parcalanma",
      labels: [1, 2, 3, 4, 5],
      hint: "Yılların geçmesini izle.",
      motion: "Zaman",
      eye: [0, 0.5, 1],
      samples: [0.1, 0.9],
      draw: breakdown,
      caption: (t) => (t < 0.25 ? "Denizde plastik şişe" : t < 0.5 ? "Onlarca yıl sonra: plastik parçalar" : t < 0.75 ? "Mikroplastikler (< 5 mm)" : "Nanoplastikler (< 100 nm): yüzlerce yıl sonra bile plastik yok olmadı."),
    },
    {
      name: "Biyobirikim",
      hash: "biyobirikim",
      labels: [6, 7, 8, 9],
      hint: "Mikroplastiğin besin zincirinde birikmesini izle.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [1],
      draw: food,
      caption: () => "Plankton → küçük balık → büyük balık: her basamakta daha çok mikroplastik birikir.",
    },
    {
      name: "Lotus etkisi",
      hash: "lotus",
      labels: [10, 11, 12, 13, 14, 15],
      hint: "Damlayı yuvarla.",
      motion: "Zaman",
      eye: [0, 0.5, 1],
      samples: [1],
      draw: lotus,
      caption: () => "Nano yapılı yüzeyde damla küreleşir ve kiri toplar; düz yüzeyde yayılır.",
    },
  ],
}
