import { study, cloud } from "./study.js"
import { finish, stamp } from "./materials.js"
import {
  glass,
  cylinder,
  compound,
  palette,
  loop,
  tau,
  PI,
  sin,
  cos,
  ease,
  span,
  gas,
  arrow,
  place,
  show,
  bar,
} from "./kit.js"
const { ink, blue, rust, copper, gold, jade, steel, white } = palette

// İki sıcaklıktaki gazı karşılaştırırken aynı başlangıç konumlarını kullan.
function chamber(c, id, x, r, h) {
  const g = place(c, [x, 0, 0])
  glass(c, id, [0, -h / 2, 0], r, h, blue, g)
  for (const s of [-1, 1]) {
    const y = (s * h) / 2
    finish(cylinder(c, id, [0, y - 1, 0], r + 1.5, 2, steel, g), "alloy")
    c.ring(id, [0, y, 0], r + 1.5, 0.25, ink, [PI / 2, 0, 0], g)
    loop(8, (u) =>
      cylinder(c, id, [(r + 0.5) * sin(u * tau), y + 1, (r + 0.5) * cos(u * tau)], 0.54, 0.56, ink, g, 6),
    )
  }
  return g
}
export const kinetic = study(
  "Hız vektörleri",
  [
    [
      "Gaz tanecikleri",
      "200 K",
      "Eşit sıcaklıkta bile gaz taneciklerinin hızları birbirinden farklıdır.",
      "Enerji, tek tek tanecikler üzerinden değil ortalama alınarak karşılaştırılır.",
    ],
    [
      "Hızlı tanecikler",
      "800 K",
      "Aynı gazda mutlak sıcaklık dört katına çıkınca ortalama sürat iki katına çıkar.",
      "İki kapta tanecik sayısı ve hacim aynı.",
    ],
    [
      "Kap duvarı",
      "Esnek çarpışma",
      "Duvara çarpan tanecik yön değiştirerek momentumu duvara aktarır.",
      "Gaz basıncı bu çarpışmalardan doğar.",
    ],
    [
      "Hız okları",
      "Yön ve büyüklük",
      "Uzun ok daha büyük sürati gösterir.",
      "Okun yönü çarpışmayla değişir.",
    ],
  ],
  (c) => {
    for (let i = 0; i < 2; i++) {
      const g = chamber(c, 53, i ? 17 : -17, 14, 29)
      stamp(c, 53, i ? "800 K" : "200 K", [0, 15.58, 0], 5, g, "#182537", [-PI / 2, 0, 0])
      const group = gas(c, i + 51, 28, [8.4, 12.6, 8.4], 1.4, i ? rust : blue, (t) => 70 * t * (1 + i), g, 27)
      const tracks = group.items
        .slice(0, 9)
        .map(({ m }) => ({ m, vec: arrow(c, 54, i ? gold : jade, 0.22, g), next: m.position.clone() }))
      c.animate((t) => {
        group.move(t + 0.0001)
        tracks.forEach(({ m, next }) => next.copy(m.position))
        group.move(t)
        tracks.forEach(({ m, vec, next }) =>
          vec.set(m.position, next.sub(m.position).multiplyScalar(345).add(m.position)),
        )
      })
    }
  },
  () => "Aynı gazın sıcaklığı 200 K’den 800 K’ye çıktığında ortalama sürati iki katına çıkar.",
  "Zaman",
  [0.27, 0.46, 1],
)

export const compression = study(
  "Amonyak dengesi",
  [
    [
      "Piston",
      "Hacim etkisi",
      "Sıcaklık sabitken hacmin azalması gaz basıncını artırır.",
      "Sistem daha az gaz taneciği bulunan yöne kayar.",
    ],
    ["Azot", "N₂", "Mavi atom çiftleri azot moleküllerini gösterir.", "Bir N₂ için üç H₂ harcanır."],
    ["Hidrojen", "H₂", "Beyaz atom çiftleri hidrojen molekülleridir.", "Birleşirken atom sayısı korunur."],
    [
      "Amonyak",
      "NH₃",
      "Dört molekül gazdan iki molekül gaz oluşur.",
      "Sıcaklık sabit kaldığından denge sabiti değişmez.",
    ],
  ],
  (c) => {
    const g = chamber(c, 51, 0, 19, 39)
    const piston = place(c, [0, 0, 0], 1, null, g)
    finish(cylinder(c, 51, [0, 0, 0], 18.65, 1.8, steel, piston), "alloy")
    c.ring(51, [0, 0.95, 0], 18.6, 0.38, ink, [PI / 2, 0, 0], piston)
    cylinder(c, 51, [0, 1.8, 0], 1.8, 20, copper, piston)
    cylinder(c, 51, [0, 21, 0], 8, 1.6, rust, piston)
    const groups = []
    for (const [name, id, n] of [
      ["N2", 52, 4],
      ["H2", 53, 12],
      ["NH3", 54, 8],
    ]) {
      loop(n, (_, i) => {
        const index = id === 52 ? i * 4 : id === 53 ? i + 1 + Math.floor(i / 3) : i + 16
        const a = index * 2.4
        const m = compound(c, id, name, [0, 0, 0], 0.68, g).group
        groups.push({ m, i, id, a, index })
      })
    }
    c.animate((t) => {
      const h = 34 - 13 * ease(span(t, 0, 0.45))
      piston.position.y = -18 + h
      const count = t < 0.55 ? 0 : t < 0.8 ? 1 : 2
      groups.forEach(({ m, id, i, a, index }) => {
        show(m, id === 52 ? i >= count : id === 53 ? i >= 3 * count : i < 4 + 2 * count, 0.68)
        const r = index % 4 === 0 ? 5 : 13
        m.position.set(
          r * sin(a + 0.6 * t),
          -14 + (h - 8) * ((index % 6) / 5) + sin(a + 6 * t),
          r * cos(a + 0.6 * t),
        )
        m.rotation.set(a + t, t * 2 + a, a)
      })
    })
  },
  (t) =>
    t < 0.45
      ? "N₂ + 3 H₂ ⇌ 2 NH₃ · Pistonu indirerek hacmi azalt."
      : "Denge, daha az gaz molekülü bulunan amonyak yönüne kayar. Tanecik sayıları temsilîdir.",
  "Sıkıştırma",
  [0.31, 0.28, 1],
)

export const collision = study(
  "Geçiş durumu",
  [
    [
      "Yaklaşan atom",
      "H",
      "Serbest hidrojen atomu H₂ molekülüne bağ ekseni boyunca yaklaşır.",
      "Kırmızı işaret, izlenen hidrojen atomunu ayırt eder.",
    ],
    [
      "Hidrojen molekülü",
      "H₂",
      "Başlangıçta sağdaki iki atom arasında bağ vardır.",
      "Tepkime sonunda sağ uçtaki atom ayrılır.",
    ],
    [
      "Zayıflayan bağ",
      "H ⋯ H",
      "Merkezdeki atom ile sağdaki atomun arasındaki bağ uzayıp zayıflar.",
      "Bağ bölgeleri şematik gösterilmiştir.",
    ],
    [
      "Yeni bağ",
      "H–H",
      "Soldaki hidrojen ile ortadaki hidrojen birleşir.",
      "Geçiş durumunda iki bağ da kısmen oluşmuştur.",
    ],
  ],
  (c) => {
    const left = c.ball(51, [-17, 0, 0], 3.7, rust)
    c.ball(52, [0, 0, 0], 3.7, white)
    const right = c.ball(52, [11, 0, 0], 3.7, white)
    const zones = [54, 53].map((id, i) => {
      const color = i ? blue : jade
      const g = place(c)
      cloud(c, id, [0, 0, 0], [7.6, 5.2, 5.2], color, g, 1150)
      const rod = bar(c, id, color, 0.83)
      return { g, rod }
    })
    c.animate((t) => {
      const k = ease(t)
      left.position.x = -10 - 12 * (1 - k) ** 2
      right.position.x = 10 + 12 * k * k
      zones.forEach(({ g, rod }, i) => {
        const strength = i ? 1 - k : k
        const x = i ? right.position.x : left.position.x
        g.position.x = x / 2
        const radius = Math.max(0.001, Math.sqrt(strength))
        g.scale.set((Math.abs(x) / 11) * radius, radius, radius)
        rod.set([0, 0, 0], [x * Math.sqrt(strength), 0, 0])
      })
    })
  },
  (t) =>
    t < 0.42
      ? "H + H₂ · İşaretli atom bağ ekseninde yaklaşıyor."
      : t < 0.58
        ? "Geçiş durumu · Eski bağ zayıflarken yeni bağ oluşuyor."
        : "H₂ + H · Sağdaki atom ayrıldı, işaretli atom bağlandı.",
  "Tepkime ilerleyişi",
  [0.3, 0.24, 1],
)
