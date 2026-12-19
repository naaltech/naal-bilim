import { collision as closeup } from "./lab/gases.js"
import { compound, atom, arrow, chart, dashed, palette, seeded, mix, ease, span, clamp, exp, sqrt, PI, sin, cos, tau, loop, num, int, show, place } from "./lab/kit.js"
import { rearrange, place as at } from "./lab/react.js"
import { energy } from "./lab/energy.js"
const { rust, blue, gold, ink, steel, green, red, plum, sky, white } = palette

// NO + O₃ → NO₂ + O₂: N atomu ozonun uç oksijenine çarparsa tepkime olur.
function orientation(c) {
  // Üstte etkin çarpışma
  const top = 14,
    bottom = -16
  const good = rearrange(
    c,
    [
      ["N", [-30, top, 0], [-6, top, 0], 1],
      ["O", [-36.2, top, 0], [-12.2, top, 0], 1],
      ["O", [10, top, 0], [-0.8, top + 2.4, 0], 2],
      ["O", [15.4, top + 3.3, 0], [22, top + 3, 0], 2],
      ["O", [20.8, top, 0], [28.2, top + 3, 0], 2],
    ],
    [[0, 1, 2], [2, 3], [3, 4, 2]],
    [[0, 1, 2], [0, 2], [3, 4, 2]],
    null,
    [0, 3],
  )
  // Altta etkisiz çarpışma: yanlış uçlar çarpışır ve geri seker.
  const g1 = place(c, [-30, bottom, 0])
  atom(c, 4, "O", [4, 0, 0], 1, g1)
  atom(c, 4, "N", [-2.2, 0, 0], 1, g1)
  c.tube(4, [[-2.2, 0, 0], [4, 0, 0]], 0.6, steel, g1)
  const g2 = place(c, [16, bottom, 0])
  const o3 = compound(c, 5, "O3", [0, 0, 0], 1, g2, [0, 0, PI])
  const flash = c.ball(6, [-3, top + 1, -4], 1, gold)
  c.animate((t) => {
    // Etkin: yaklaşma, çarpışma, ürünlerin ayrılması
    good.set(span(t, 0.3, 0.55))
    const apart = span(t, 0.55, 1) * 16
    good.meshes.forEach((m, i) => {
      if (t > 0.55) m.position.x += i < 3 ? -apart : apart
    })
    show(flash, t > 0.45 && t < 0.6, 1.5 + 2.5 * Math.sin(PI * span(t, 0.45, 0.6)))
    // Etkisiz: yaklaş ve geri sek
    const d = t < 0.5 ? ease(t / 0.5) : 1 - ease((t - 0.5) / 0.5)
    g1.position.x = -30 + 15 * d
    g2.position.x = 16 - 13 * d
    g1.rotation.z = t > 0.5 ? (t - 0.5) * 2 : 0
  })
}
// Maxwell–Boltzmann dağılımı: sıcaklık arttıkça aktifleşme enerjisini aşan tanecik oranı artar.
const Ea = 0.62
const T = (t) => mix(0.16, 0.3, t)
const dist = (T) => (u) => (4 / sqrt(PI)) * (u ** 2 / T ** 1.5) * exp(-(u ** 2) / T) * 0.43
function fraction(T) {
  let a = 0,
    b = 0
  for (let i = 0; i < 400; i++) {
    const u = (i + 0.5) / 400,
      f = dist(T)(u)
    a += f
    if (u > Ea) b += f
  }
  return b / a
}
function boltzmann(c) {
  const g = chart(c, 0, [-46, -24, 0], 92, 44, ink, null, { ticks: [] })
  g.plot(7, dist(0.16), blue, 0.5, 120)
  g.plot(8, dist(0.3), red, 0.5, 120)
  dashed(c, 9, g.at(Ea, 0), g.at(Ea, 1), plum, 0.35)
  // Eşik üstünde kalan tanecikler
  const rand = seeded(4)
  const dots = loop(60, () => ({ u: Ea + rand() * (1 - Ea), v: rand(), m: c.ball(10, [0, 0, 0], 0.9, gold) }))
  c.animate((t) => {
    const f = dist(T(t))
    const n = Math.round(60 * fraction(T(t)) / fraction(0.3))
    dots.forEach(({ u, v, m }, i) => {
      m.position.set(...g.at(u, f(u) * v))
      show(m, i < n, 0.9)
    })
  })
}
// Aktifleşmiş kompleks: A–B + C → A + B–C; enerjisi yetmeyen çarpışma geri döner.
function complex(c) {
  const g = energy(c, 11, [-46, -24, 0], 92, 44)
  const { E } = g.curve(12, 0.35, 0.18, 0.9, rust)
  g.level(0, 0.35, 0, 0.5)
  arrow(c, 13, plum, 0.45).set(g.at(0.2, 0.35), g.at(0.2, 0.9))
  const ok = g.dot(14, gold, 2)
  const fail = g.dot(15, sky, 2)
  // Tepede A···B···C yapısı
  const mol = place(c, [0, 30, 0], 0.6)
  c.ball(16, [-9, 0, 0], 3.2, blue, null, mol)
  c.ball(16, [0, 0, 0], 3.4, green, null, mol)
  c.ball(16, [9, 0, 0], 3.2, red, null, mol)
  dashed(c, 16, [-6, 0, 0], [-3, 0, 0], ink, 0.4, 1, mol)
  dashed(c, 16, [3, 0, 0], [6, 0, 0], ink, 0.4, 1, mol)
  c.animate((t) => {
    ok.move(t, E(t))
    // Yetersiz enerjili tanecik engelin yarısına çıkıp geri döner.
    const u = t < 0.5 ? 0.42 * ease(t / 0.5) : 0.42 * (1 - ease((t - 0.5) / 0.5))
    fail.move(u, E(u))
    show(mol, t > 0.42 && t < 0.58, 0.6)
  })
}

export default {
  sources: ["Kimya 11 · MEB ders kitabı · 1. tema, 1.2.1. Çarpışma Teorisi, s. 48–59"],
  parts: [
    ...closeup.parts,
    [1, "Azot monoksit", "NO", "Çarpışma yönelimi", "N ucuyla ozona çarptığında tepkime gerçekleşir.", "NO + O₃ → NO₂ + O₂"],
    [2, "Ozon", "O₃", "Çarpışma yönelimi", "Uç oksijen atomunu NO'ya aktarır.", "Tepkime hava kirliliğinde ozonun azalmasında rol oynar."],
    [3, "Yeni bağ", "N–O", "Çarpışma yönelimi", "Uygun yönelimli çarpışmada eski bağ kopar, yeni bağ oluşur.", "Etkin çarpışma: ürün oluşturan çarpışma."],
    [4, "Yanlış yönelim", "O ucu çarpıyor", "Çarpışma yönelimi", "O ucu ozona çarparsa tanecikler geri seker.", "Çarpışmaların ancak çok küçük bir kısmı etkindir."],
    [5, "Etkisiz çarpışma", "Ürün yok", "Çarpışma yönelimi", "Enerji yeterli olsa da yönelim uygun değilse tepkime olmaz.", "Etkin çarpışma için hem enerji hem uygun yönelim gerekir."],
    [6, "Çarpışma anı", "Aktifleşmiş kompleks", "Çarpışma yönelimi", "Eski bağların koptuğu ve yenilerinin oluştuğu anlık yapı.", "Kararsızdır ve çok kısa sürer."],
    [7, "Düşük sıcaklık", "Dağılım eğrisi", "Enerji dağılımı", "Taneciklerin çoğunun kinetik enerjisi düşüktür.", "Maxwell–Boltzmann dağılımı"],
    [8, "Yüksek sıcaklık", "Dağılım eğrisi", "Enerji dağılımı", "Eğri sağa kayar ve yayvanlaşır.", "Eğrinin altındaki alan (tanecik sayısı) değişmez."],
    [9, "Aktifleşme enerjisi", "Ea", "Enerji dağılımı", "Bu değeri aşan tanecikler etkin çarpışma yapabilir.", "Sıcaklık 10 °C artınca hız yaklaşık iki katına çıkar."],
    [10, "Yeterli enerjili tanecikler", "E ≥ Ea", "Enerji dağılımı", "Sıcaklık arttıkça sayıları hızla artar.", "Bu yüzden sıcaklık tepkime hızını artırır."],
    [11, "Enerji diyagramı", "Potansiyel enerji", "Aktifleşmiş kompleks", "Tepkimenin enerji engelini gösterir.", "Engel ne kadar yüksekse tepkime o kadar yavaştır."],
    [12, "Tepkime yolu", "A–B + C → A + B–C", "Aktifleşmiş kompleks", "Tanecikler engeli aşarak ürüne dönüşür.", "Ekzotermik bir tepkime."],
    [13, "Aktifleşme enerjisi", "Ea", "Aktifleşmiş kompleks", "Tepkenlerle aktifleşmiş kompleks arasındaki enerji farkıdır.", "Katalizör bu engeli düşürür."],
    [14, "Etkin çarpışma", "Enerji yeterli", "Aktifleşmiş kompleks", "Engeli aşan tanecik ürüne dönüşür.", "Ürünlerin enerjisi tepkenlerinkinden düşük: ΔH < 0"],
    [15, "Etkisiz çarpışma", "Enerji yetersiz", "Aktifleşmiş kompleks", "Engeli aşamayan tanecik tepken olarak geri döner.", "Tanecikler sadece çarpışıp ayrılır."],
    [16, "Aktifleşmiş kompleks", "A···B···C", "Aktifleşmiş kompleks", "Eski bağ yarı kopmuş, yeni bağ yarı oluşmuştur.", "En yüksek enerjili, kararsız ara yapıdır."],
  ],
  views: [
    closeup.view,
    {
      name: "Çarpışma yönelimi",
      hash: "yonelim",
      labels: [1, 2, 3, 4, 5, 6],
      hint: "İki çarpışmayı karşılaştır.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.5, 1],
      draw: orientation,
      caption: (t) => (t < 0.5 ? "Tanecikler birbirine yaklaşıyor." : "Üstte etkin çarpışma: NO₂ + O₂ oluştu. Altta yönelim uygun değil, tanecikler geri sekti."),
    },
    {
      name: "Enerji dağılımı",
      hash: "dagilim",
      labels: [7, 8, 9, 10],
      hint: "Sıcaklığı artır.",
      motion: "Sıcaklık",
      eye: [0, 0, 1],
      samples: [0.5],
      draw: boltzmann,
      caption: (t) => "Aktifleşme enerjisini aşan taneciklerin oranı: %" + num(100 * fraction(T(t)), 1),
    },
    {
      name: "Aktifleşmiş kompleks",
      hash: "kompleks",
      labels: [11, 12, 13, 14, 15, 16],
      hint: "İki taneciğin engeli aşmasını izle.",
      motion: "Tepkime",
      eye: [0, 0, 1],
      samples: [0.5],
      draw: complex,
      caption: (t) => (t < 0.42 ? "İki tanecik de engele tırmanıyor." : t < 0.58 ? "Sarı tanecik tepede: aktifleşmiş kompleks oluştu." : "Sarı tanecik ürüne dönüştü; mavi tanecik geri döndü."),
    },
  ],
}
