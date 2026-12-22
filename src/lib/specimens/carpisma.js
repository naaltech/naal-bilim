import { collision as closeup } from "./lab/gases.js"
import { compound, atom, arrow, chart, dashed, palette, seeded, mix, ease, span, exp, sqrt, PI, sin, loop, num, show, place } from "./lab/kit.js"
import { rearrange, place as at } from "./lab/react.js"
import { energy } from "./lab/energy.js"
const { rust, blue, gold, ink, steel, green, red, plum, sky } = palette

// NO + O₃ → NO₂ + O₂: N atomu ozonun uç oksijenine çarparsa tepkime olur.
function orientation(c) {
  // Üstte etkin çarpışma
  const top = 14,
    bottom = -16
  const good = rearrange(
    c,
    [
      ["N", [-30, top, 0], [-6, top, 0], 1],
      // Üründe NO₂ açısı 134°: iki N–O bağı (6,2) azotun altında 67°'lik açıyla durur.
      ["O", [-36.2, top, 0], [-11.71, top - 2.42, 0], 1],
      ["O", [10, top, 0], [-0.29, top - 2.42, 0], 2],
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
// Enerji E ve ısıl enerji kBT aynı bağıl birimdedir. Eksenin sonu olasılık hesabını sınırlamaz.
const Ea = 0.62
const thermal = (t) => mix(0.16, 0.3, t)
const limit = 1.6
const dist = (kT) => (u) => {
  const energy = u * limit
  return 0.29 * 2 * sqrt(energy / PI) * exp(-energy / kT) / kT ** 1.5
}
// P(E ≥ Ea) = 1 − P(E < Ea). x = √(E/kBT) dönüşümüyle alt alanı Simpson kuralıyla hesapla.
function fraction(kT) {
  const steps = 64
  const dx = sqrt(Ea / kT) / steps
  let sum = 0
  for (let i = 1; i <= steps; i++) {
    const x = i * dx
    const weight = i === steps ? 1 : i % 2 ? 4 : 2
    sum += weight * x ** 2 * exp(-(x ** 2))
  }
  return 1 - 4 * dx * sum / (3 * sqrt(PI))
}
function boltzmann(c) {
  const g = chart(c, 0, [-46, -24, 0], 92, 44, ink, null, { ticks: [] })
  g.plot(7, dist(thermal(0)), blue, 0.5, 200)
  g.plot(8, dist(thermal(1)), red, 0.5, 200)
  const threshold = Ea / limit
  dashed(c, 9, g.at(threshold, 0), g.at(threshold, 1), plum, 0.35)
  const rand = seeded(4)
  const dots = loop(90, () => ({
    u: mix(threshold, 1, rand()), v: rand() * 0.2,
    m: c.ball(10, [0, 0, 0], 0.63, gold),
  }))
  c.animate((t) => {
    const f = dist(thermal(t))
    dots.forEach(({ u, v, m }) => {
      m.position.set(...g.at(u, v))
      show(m, v < f(u), 0.63)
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
    [8, "Yüksek sıcaklık", "Dağılım eğrisi", "Enerji dağılımı", "Eğri sağa kayar ve yayvanlaşır.", "Toplam olasılık 1’dir. Hesaba grafiğin sağında kalan kuyruk da katılır."],
    [9, "Aktifleşme enerjisi", "Ea", "Enerji dağılımı", "Bu değeri aşan tanecikler etkin çarpışma yapabilir.", "Örnekte eşik 0,62 bağıl enerji birimidir. Uygun yönelim de gerekir."],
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
      caption: (t) => "Bağıl enerji · kBT = " + num(thermal(t), 3) + " · E ≥ 0,62 olan tanecikler %" + num(100 * fraction(thermal(t)), 1),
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
