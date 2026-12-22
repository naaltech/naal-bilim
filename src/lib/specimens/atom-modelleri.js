import { finish } from "./lab/materials.js"
import { carbon as closeup } from "./lab/structure.js"
import { place, palette, span, ease, clamp, mix, sin, cos, PI, tau, loop, seeded, show, line } from "./lab/kit.js"
const { rust, gold, ink, steel, red, sky } = palette

// Dalton: içi dolu, bölünemez küreler. Aynı elementin atomları özdeştir.
function dalton(c) {
  loop(7, (u, i) => c.ball(1, [-30 + 10 * i, 8, 0], 4, ink))
  loop(5, (u, i) => c.ball(2, [-20 + 10 * i, -8, 0], 5.4, rust))
  // İki farklı atom sabit oranda birleşerek bileşik oluşturur.
  const pair = place(c, [0, -26, 0])
  for (const x of [-7.3, 7.3]) c.ball(3, [x, -5.7, 0], 4, ink, null, pair)
  c.ball(3, [0, 0, 0], 5.4, rust, null, pair)
  c.animate((t) => {
    pair.position.x = mix(-24, 0, ease(span(t, 0, 0.6)))
    pair.rotation.z = tau * t * 0.25
  })
}
// Thomson: pozitif yüklü küre içine gömülü elektronlar (üzümlü kek).
function thomson(c) {
  finish(c.ball(4, [0, 0, 0], 22, rust), "orbital", 0.35)
  const rand = seeded(11)
  const items = loop(14, () => {
    const a = rand() * tau,
      r = 4 + rand() * 15
    return { a, r, z: (rand() - 0.5) * Math.sqrt(400 - r * r) * 1.6, m: c.ball(5, [0, 0, 0], 2.2, sky) }
  })
  c.animate((t) => {
    items.forEach(({ a, r, z, m }, i) =>
      m.position.set(r * cos(a) + 0.8 * sin(tau * 3 * t + i), r * sin(a) + 0.8 * cos(tau * 3 * t + i), z),
    )
  })
}
// Rutherford: alfa tanecikleri altın levhaya gönderilir; çoğu sapmadan geçer.
function rutherford(c) {
  c.box(6, [0, 0, 0], [1.2, 60, 20], gold)
  c.box(7, [-52, 0, 0], [12, 10, 10], ink)
  c.ring(8, [10, 0, 0], 40, 0.4, steel, [PI / 2, 0, 0])
  // Her tanecik: geliş yüksekliği ve sapma açısı. Çekirdeğe çok yakın olanlar geri döner.
  const rand = seeded(7)
  const paths = loop(16, (u, i) => {
    const b = (u - 0.5) * 22 + (rand() - 0.5) * 2
    const dev = abs(b) < 0.8 ? PI * 0.92 * Math.sign(b || 1) : abs(b) < 2.5 ? (0.7 / b) * 1.4 : 0
    return { b, dev, m: c.ball(9, [0, 0, 0], 1, red), delay: (i % 4) * 0.06 }
  })
  c.animate((t) => {
    for (const { b, dev, m, delay } of paths) {
      const s = clamp((t - delay) / 0.75) * 100 - 50 // x yolu
      if (s < 0) m.position.set(s, b, 0)
      else m.position.set(s * cos(dev), b + s * sin(dev), 0)
    }
  })
}
function abs(x) {
  return Math.abs(x)
}
// Bohr: elektron belirli enerji düzeylerinde döner; üst düzeyden alta inerken ışık yayar.
const radii = [8, 16, 24]
function bohr(c) {
  c.ball(10, [0, 0, 0], 3.4, rust)
  radii.forEach((r) => c.ring(11, [0, 0, 0], r, 0.28, steel))
  const e = c.ball(12, [0, 0, 0], 1.6, sky)
  const photon = place(c, [0, 0, 0])
  c.tube(
    13,
    line(80, (u) => [-10 + 20 * u, 3 * sin(u * 24), 0]),
    0.4,
    red,
    photon,
  )
  c.ball(13, [10, 0, 0], 1, red, null, photon)
  c.animate((t) => {
    // 0–0,4: 3. düzeyde döner; 0,4–0,55: 2. düzeye iner; sonra 2. düzeyde döner ve foton uzaklaşır.
    const r = t < 0.4 ? radii[2] : t < 0.55 ? mix(radii[2], radii[1], ease(span(t, 0.4, 0.55))) : radii[1]
    const a = tau * 2.2 * t
    e.position.set(r * cos(a), r * sin(a), 0)
    const k = clamp((t - 0.5) / 0.5)
    show(photon, k > 0)
    photon.position.set(26 + 30 * k, 12 * k, 0)
  })
}

export default {
  sources: ["Kimya 9 · MEB ders kitabı · 1. tema, 1.2.1. Atom Teorileri ve Atomun Yapısı, s. 46–53"],
  parts: [
    ...closeup.parts,
    [1, "Hidrojen atomları", "Dalton", "Dalton", "Aynı elementin bütün atomları özdeştir.", "Dalton atomu içi dolu, bölünemez bir küre olarak düşündü (1803)."],
    [2, "Oksijen atomları", "Dalton", "Dalton", "Farklı elementlerin atomlarının kütlesi ve boyutu farklıdır.", "Atomlar yoktan var edilemez, var olan atom yok edilemez."],
    [3, "Bileşik", "Sabit oran", "Dalton", "Farklı atomlar belirli oranlarda birleşerek bileşik oluşturur.", "Su molekülünde hidrojen ve oksijen her zaman aynı oranda bulunur."],
    [4, "Pozitif küre", "Thomson", "Thomson", "Atomun pozitif yükü bütün hacme dağılmıştır.", "Thomson elektronu 1897'de katot ışınlarıyla keşfetti."],
    [5, "Elektronlar", "Negatif yük", "Thomson", "Pozitif kürenin içine üzümlü kekteki üzümler gibi gömülüdür.", "Toplam yük sıfırdır."],
    [6, "Altın levha", "İnce folyo", "Rutherford", "Yaklaşık 0,4 µm kalınlığında, yani bini aşkın atom katmanından oluşan altın levha.", "Geiger ve Marsden deneyi (1909)."],
    [7, "Alfa kaynağı", "Radyoaktif madde", "Rutherford", "Pozitif yüklü alfa tanecikleri yayar.", "Alfa taneciği bir helyum çekirdeğidir."],
    [8, "Ekran", "Çinko sülfür", "Rutherford", "Taneciklerin çarptığı yerde ışık parlaması görülür.", "Sapan ve geri dönen tanecikler sayıldı."],
    [9, "Alfa tanecikleri", "He²⁺", "Rutherford", "Çoğu sapmadan geçer: atomun büyük bölümü boşluktur. Çok azı geri döner: pozitif yük küçük bir çekirdekte toplanmıştır.", "Çekirdek, atomdan yaklaşık 100.000 kat küçüktür."],
    [10, "Çekirdek", "Proton ve nötron", "Bohr", "Atomun kütlesinin neredeyse tamamı çekirdektedir.", "Hidrojen çekirdeğinde tek proton vardır."],
    [11, "Enerji düzeyleri", "Yörüngeler", "Bohr", "Elektron yalnızca belirli enerji düzeylerinde bulunabilir.", "Düzeyler n = 1, 2, 3… diye numaralanır."],
    [12, "Elektron", "e⁻", "Bohr", "Üst düzeyden alt düzeye inerken aradaki enerjiyi ışık olarak yayar.", "Her element kendine özgü çizgi spektrumu verir."],
    [13, "Foton", "Işık", "Bohr", "Yayılan ışığın enerjisi iki düzey arasındaki enerji farkına eşittir.", "Hidrojenin n = 3 → 2 geçişi kırmızı ışıktır (656 nm)."],
  ],
  views: [
    closeup.view,
    {
      name: "Dalton",
      hash: "dalton",
      labels: [1, 2, 3],
      hint: "Atomlar birleşerek bileşik oluşturuyor.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [1],
      draw: dalton,
      caption: () => "Dalton (1803): madde bölünemeyen atomlardan oluşur.",
    },
    {
      name: "Thomson",
      hash: "thomson",
      labels: [4, 5],
      hint: "Üzümlü kek modeli.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.5],
      draw: thomson,
      caption: () => "Thomson (1904): pozitif yüklü küre içinde negatif elektronlar.",
    },
    {
      name: "Rutherford",
      hash: "rutherford",
      labels: [6, 7, 8, 9],
      hint: "Alfa taneciklerini altın levhaya gönder.",
      motion: "Zaman",
      eye: [0.2, 0.5, 1],
      samples: [0.9],
      draw: rutherford,
      caption: (t) =>
        t < 0.5
          ? "Alfa tanecikleri levhaya ilerliyor."
          : "Taneciklerin çoğu sapmadan geçti, çok azı geri döndü: atomun merkezinde küçük ve yoğun bir çekirdek var.",
    },
    {
      name: "Bohr",
      hash: "bohr",
      labels: [10, 11, 12, 13],
      hint: "Elektron üst düzeyden alt düzeye iniyor.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.8],
      draw: bohr,
      caption: (t) =>
        t < 0.4
          ? "Elektron n = 3 düzeyinde."
          : t < 0.55
            ? "Elektron n = 3'ten n = 2'ye iniyor."
            : "Elektron n = 2 düzeyinde; aradaki enerji ışık olarak yayıldı.",
    },
  ],
}
