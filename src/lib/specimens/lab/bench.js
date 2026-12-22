import { CylinderGeometry } from "three"
import { study } from "./study.js"
import { finish, lathe, stamp } from "./materials.js"
import {
  glass,
  liquid,
  cylinder,
  thermometer,
  compound,
  tint,
  place,
  palette,
  seeded,
  loop,
  tau,
  PI,
  cos,
  sin,
  mix,
  ease,
  span,
  num,
  show,
  line,
} from "./kit.js"
const { ink, blue, sky, rust, copper, gold, plum, green, jade, cream, steel, white, aqua, red } = palette
const flat = [PI / 2, 0, 0]

function base(c, x, y, r, parent) {
  finish(cylinder(c, 0, [x, y - 2.6, 0], r, 2, ink, parent), "enamel")
  finish(cylinder(c, 0, [x, y - 0.6, 0], r - 0.45, 0.6, steel, parent), "alloy")
  loop(12, (u) =>
    c.ball(0, [x + (r - 1) * sin(u * tau), y, (r - 1) * cos(u * tau)], 0.32, gold, null, parent),
  )
}

function bath(c, id, r, h, depth, color = aqua, x = 0, parent) {
  const g = place(c, [x, -h / 2, 0], 1, null, parent)
  base(c, 0, 0, r + 2, g)
  glass(c, id, [0, 0, 0], r, h, blue, g, 16)
  const fluid = liquid(c, id, [0, 0.15, 0], r - 0.48, depth, color, g)
  return { g, fluid }
}

// Kabarcıklar çıkış yerinden yüzeye doğru genişler.
function bubbles(c, id, g, from, to, r, n) {
  const rand = seeded(32)
  const items = loop(n, () => {
    const a = rand() * tau,
      d = r * Math.sqrt(rand())
    const m = finish(c.ball(id, [0, 0, 0], 1, sky, null, g), "glass", 0.42)
    const rim = c.ring(id, [0, 0, 0], 1, 0.085, blue, null, g)
    return { a, d, offset: rand(), s: 0.34 + 0.55 * rand(), m, rim }
  })
  return (t, amount = 1) => {
    items.forEach(({ a, d, offset, s, m, rim }, i) => {
      const u = (offset + t * 3) % 1
      const size = s * (0.45 + u) * Math.min(1, Math.max(0, n * amount - i))
      m.position.set(d * cos(a) + 0.4 * sin(12 * u + a), mix(from, to, u), d * sin(a))
      m.scale.setScalar(Math.max(0.0001, size))
      rim.position.copy(m.position)
      rim.scale.copy(m.scale)
    })
  }
}

export const capillary = study(
  "Menisküs",
  [
    [
      "Su yüzeyi",
      "Kohezyon",
      "Komşu su molekülleri birbirini çeker.",
      "Kabın ortasında yüzey yaklaşık düzdür.",
    ],
    [
      "Kılcal borular",
      "İç yarıçap",
      "Camı ıslatan sıvı, ince boruda daha çok yükselir.",
      "Aynı koşullarda yükseklik yarıçapla ters orantılıdır.",
    ],
    [
      "İçbükey yüzey",
      "Adezyon",
      "Su cama tutunduğu için kenarlarda yükselir.",
      "Hacim okunurken göz, su menisküsünün alt noktasıyla aynı hizada tutulur.",
    ],
  ],
  (c) => {
    const { g } = bath(c, 51, 21, 20, 13)
    const tubes = [1.65, 2.65, 4.2].map((r, i) => {
      const group = place(c, [(i - 1) * 11, 4, 0], 1, null, g)
      glass(c, 52, [0, 0, 0], r, 38, steel, group, 12, 0.2)
      const col = finish(cylinder(c, 53, [0, 0, 0], r - 0.2, 10, 0x479cbe, group), "solution", 0.58)
      const men = place(c, [0, 10, 0], 1, null, group)
      lathe(
        c,
        53,
        line(20, (u) => [(r - 0.19) * u, 1.35 * u ** 5]),
        aqua,
        men,
        "solution",
        1,
      )
      c.ring(53, [0, 1.28, 0], r - 0.18, 0.13, jade, flat, men)
      return { r, col, men }
    })
    c.animate((t) =>
      tubes.forEach(({ r, col, men }) => (men.position.y = col.scale.y = 9.15 + (16 + 22 * ease(t)) / r)),
    )
  },
  () => "Aynı sıvı, farklı iç çaplar. En dar boruda su seviyesi en yükseğe çıkar.",
  "Yükselme",
  [0.25, 0.29, 1],
)

export const crystals = study(
  "Kristallendirme",
  [
    [
      "Ana çözelti",
      "KNO₃ ve su",
      "Sıcak çözeltide soğuk çözeltiye göre daha çok potasyum nitrat çözünebilir.",
      "Su miktarı değişmiyor.",
    ],
    [
      "Kristal yüzleri",
      "KNO₃(k)",
      "Soğuma sırasında doygunluk sınırı düşer. Fazla tuz kristal hâlinde ayrılır.",
      "Yüzler belirli doğrultularda büyür.",
    ],
    [
      "Termometre",
      "60 → 20 °C",
      "Sıcaklık düştükçe çözeltide kalan tuz miktarını izle.",
      "Grafik görünümünde NaCl ile karşılaştır.",
    ],
  ],
  (c) => {
    const { g } = bath(c, 51, 17, 31, 24)
    const th = thermometer(c, 53, [10, 6, -6], 37, red, g)
    const rand = seeded(54)
    const grains = loop(38, (u, i) => {
      const a = u * tau * 7,
        r = rand() * 11
      const crystal = place(
        c,
        [r * cos(a), 0.6, r * sin(a)],
        1,
        [(rand() - 0.5) * 0.85, a, (rand() - 0.5) * 0.85],
        g,
      )
      const h = 5 + rand() * 11
      finish(cylinder(c, 52, [0, 0, 0], 1.28, h, i % 3 ? 0xd7edfd : 0x95c6de, crystal, 6, 1.06), "crystal")
      finish(cylinder(c, 52, [0, h, 0], 1.06, 2.2, white, crystal, 6, 0.1), "crystal")
      return crystal
    })
    c.animate((t) => {
      th.set(0.82 - 0.6 * t)
      // Altyazı kristal kütlesini bir ondalıkla yazar; 0,0 g iken kristal ve etiketi görünmez.
      const solid = 110 - solubility(t)
      grains.forEach((m) => show(m, solid >= 0.05, Math.cbrt(solid / 78.4)))
    })
  },
  (t) =>
    num(60 - 40 * t, 0) +
    " °C · 100 g suda " +
    num(solubility(t)) +
    " g KNO₃ çözünmüş, " +
    num(110 - solubility(t)) +
    " g kristallenmiş.",
  "Soğutma",
)

function solubility(t) {
  const values = [110, 85.5, 63.9, 45.8, 31.6]
  const i = Math.min(3, Math.floor(t * 4))
  return mix(values[i], values[i + 1], t * 4 - i)
}

export const osmosis = study(
  "Ozmoz",
  [
    ["Saf su", "Çözücü", "Başlangıçta solda yalnız su bulunur.", "Su her iki yönde geçebilir."],
    [
      "Şekerli su",
      "Çözelti",
      "Çözünmüş şeker tanecikleri bu zardan geçemez.",
      "Yükselen sıvının oluşturduğu basınç net akışı yavaşlatır.",
    ],
    [
      "Yarı geçirgen zar",
      "Seçici geçiş",
      "Zar suyu geçirir, şekeri tutar.",
      "Ozmotik basınç çözünen tanecik derişimine bağlıdır.",
    ],
    [
      "Net su geçişi",
      "H₂O",
      "Net akış saf sudan çözeltiye doğrudur.",
      "Dengeye gelindiğinde iki yöndeki geçiş hızları eşittir.",
    ],
  ],
  (c) => {
    c.box(0, [0, -16, 0], [53, 2, 23], ink)
    const baths = [-1, 1].map((s, i) => {
      const x = 12 * s
      const g = place(c, [x, -15, 0])
      finish(c.box(i + 51, [0, 17, 0], [24, 34, 20], sky, null, g), "glass", 0.085)
      c.tube(
        i + 51,
        [
          [s * 12, 34, -10],
          [s * 12, 34, 10],
        ],
        0.32,
        blue,
        g,
      )
      for (const z of [-10, 10]) {
        c.tube(
          i + 51,
          [
            [s * 12, 0, z],
            [s * 12, 34, z],
          ],
          0.32,
          blue,
          g,
        )
        c.tube(
          i + 51,
          [
            [-12, 34, z],
            [12, 34, z],
          ],
          0.32,
          blue,
          g,
        )
      }
      const fluid = finish(
        c.box(i + 51, [0, 0, 0], [23.4, 1, 19.6], i ? gold : blue, null, g),
        "solution",
        0.35,
      )
      const rand = seeded(18)
      const grains = i
        ? loop(32, () => c.ball(52, [rand() * 20 - 10, rand() * 14 + 1, rand() * 16 - 8], 1, plum, null, g))
        : []
      return { fluid, grains, s }
    })
    finish(c.box(53, [0, 2, 0], [0.7, 34, 20], jade), "membrane")
    loop(16, (u) =>
      c.tube(
        53,
        [
          [0, -14 + 34 * u, -10],
          [0, -14 + 34 * u, 10],
        ],
        0.17,
        cream,
      ),
    )
    const water = loop(9, (u, i) => compound(c, 54, "H2O", [0, 0, 0], 0.39, null, [u * 2, i, 0]).group)
    c.animate((t) => {
      const k = 1 - (1 - t) ** 2
      baths.forEach(({ fluid, s, grains }) => {
        const h = 18 + s * k * 8
        fluid.scale.y = h
        fluid.position.y = h / 2
        grains.forEach((m, i) => (m.position.y = 1 + (h - 2) * ((i * 0.618) % 1)))
      })
      water.forEach((m, i) =>
        m.position.set(-18 + 35 * ((i / 9 + 0.68 * k) % 1), -12 + (i % 3) * 2.9, -6 + 6 * Math.floor(i / 3)),
      )
    })
  },
  () =>
    "Soldaki saf sudan sağdaki şekerli çözeltiye net su geçişi olur. İki taraftaki yükseklik farkını izle.",
  "Su geçişi",
  [0.37, 0.36, 1],
)

export const calorimeter = study(
  "Kalorimetre",
  [
    [
      "Yalıtım",
      "Çift cidar",
      "Kabın çevreyle ısı alışverişini azaltır.",
      "Ön tarafta yalıtımın bir bölümü kesit olarak gösterildi.",
    ],
    [
      "Çözelti",
      "100 g",
      "Isı alan çözeltinin sıcaklığı yükselir.",
      "Özgül ısıyı yaklaşık 4,18 J/(g·°C) alıyoruz.",
    ],
    [
      "Termometre",
      "Sıcaklık değişimi",
      "Başlangıç ve son sıcaklık arasındaki fark ısı hesabında kullanılır.",
      "q = m · c · ΔT",
    ],
    [
      "Karıştırıcı",
      "Isı dağılımı",
      "Karıştırma, sıcaklığın kabın her yerinde benzer olmasını sağlar.",
      "Kabın ısı kapasitesi ve ısı kaybı ihmal edilmiştir.",
    ],
  ],
  (c) => {
    const { g, fluid } = bath(c, 52, 14, 30, 21)
    for (const r of [15, 17]) {
      const wall = c.mesh(
        51,
        new CylinderGeometry(r, r, 29, 64, 1, true, PI / 2, PI),
        r === 15 ? cream : jade,
        g,
      )
      wall.position.y = 14.5
      finish(wall, "shell")
      for (const s of [-1, 1]) c.box(51, [s * 15.75, 14.5, 0], [2.5, 29, 0.7], cream, null, g)
    }
    cylinder(c, 51, [0, 30, 0], 17.5, 2.2, ink, g)
    c.ring(51, [0, 31, 0], 17.4, 0.4, gold, flat, g)
    const th = thermometer(c, 53, [-7, 11, 2], 41, red, g, 16)
    const rotor = place(c, [2, 3, 0], 1, null, g)
    finish(cylinder(c, 54, [0, 0, 0], 0.78, 36, steel, rotor), "alloy")
    for (const a of [0, PI / 2]) c.box(54, [0, 1, 0], [17, 2.7, 0.8], steel, [0, a, 0.09], rotor)
    c.box(54, [0, 37, 0], [9, 1.8, 2.5], rust, null, rotor)
    c.animate((t) => {
      rotor.rotation.y = t * tau * 4
      th.set(0.6 + 0.33 * ease(t))
      tint(fluid, aqua, 0xf5985a, ease(t))
    })
  },
  (t) =>
    num(20 + 5 * ease(t)) +
    " °C · Çözeltinin aldığı ısı " +
    num(2.09 * ease(t), 2) +
    " kJ. Tepkime aynı miktarda ısı verir.",
  "Isı aktarımı",
  [0.28, 0.32, 1],
)

export const peroxide = study(
  "Gaz çıkışı",
  [
    ["Hidrojen peroksit", "H₂O₂", "Ayrışma sırasında su ve oksijen oluşur.", "2 H₂O₂ → 2 H₂O + O₂"],
    [
      "Katalizör",
      "MnO₂",
      "Mangan dioksit daha düşük enerjili bir tepkime yolu sağlar.",
      "Katalizör tepkime sonunda net olarak tüketilmez.",
    ],
    [
      "Oksijen",
      "O₂",
      "Kabarcıklar çözeltide oluşan oksijenden kaynaklanır.",
      "Zamanla birim sürede çıkan gaz miktarı azalır.",
    ],
  ],
  (c) => {
    const { g } = bath(c, 51, 14, 33, 24)
    const rand = seeded(21)
    loop(29, () => {
      const a = rand() * tau,
        r = rand() * 9
      finish(
        c.box(52, [r * sin(a), 1.3, r * cos(a)], [2 + rand(), 1.4 + rand(), 2], ink, [rand(), a, rand()], g),
        "crystal",
      )
    })
    const gas = bubbles(c, 53, g, 2, 24, 9, 64)
    const molecules = loop(4, (u) => compound(c, 53, "O2", [0, 0, 0], 0.43, g, [u, 0, u * PI]).group)
    c.animate((t) => {
      const left = Math.exp(-2.3 * t)
      gas(t, left)
      molecules.forEach((m, i) => {
        m.position.set(9 * sin(i * 5), 26 + ((t * 2 + i * 0.25) % 1) * 12, 6 * cos(i * 4))
        show(m, i < left * 4, 0.43)
      })
    })
  },
  (t) => num(t * 100, 0) + " s · Kalan H₂O₂ oranı %" + num(100 * Math.exp(-2.3 * t), 1) + ".",
  "Zaman",
)

export const marble = study(
  "Mermerin yüzeyi",
  [
    [
      "Tek parça",
      "CaCO₃",
      "Aynı kütle tek parça hâlindeyken dış yüzey daha küçüktür.",
      "Tepkime asidin temas ettiği yüzeylerde olur.",
    ],
    [
      "Küçük parçalar",
      "27 küp",
      "Kenar uzunluğu üçte bire inerken toplam yüzey üç katına çıkar.",
      "Başlangıçtaki toplam hacim değişmez.",
    ],
    [
      "Karbondioksit",
      "CO₂",
      "Mermerin asitle tepkimesinde gaz çıkar.",
      "Kabarcık sayısı göreli hızı temsil eder.",
    ],
    [
      "Asit çözeltisi",
      "HCl",
      "İki kapta sıcaklık ve başlangıç derişimi aynıdır.",
      "Karşılaştırılan tek etken temas yüzeyidir.",
    ],
  ],
  (c) => {
    for (const [i, x] of [-18, 18].entries()) {
      const { g } = bath(c, 54, 14, 31, 23, sky, x)
      const n = i ? 3 : 1
      const grains = []
      for (let a = 0; a < n; a++)
        for (let b = 0; b < n; b++)
          for (let d = 0; d < n; d++) {
            const q = 12 / n
            grains.push(
              finish(
                c.box(
                  51 + i,
                  [(a - (n - 1) / 2) * (q + 0.65), q / 2 + b * (q + 0.4), (d - (n - 1) / 2) * (q + 0.65)],
                  [q, q, q],
                  cream,
                  null,
                  g,
                ),
                "crystal",
              ),
            )
          }
      const gas = bubbles(c, 53, g, 9, 23, 7, i ? 42 : 14)
      c.animate((t) => {
        const scale = 1 - (i ? 0.68 : 0.22) * t
        grains.forEach((m, j) => {
          m.scale.setScalar(scale)
          // Üst üste küpler arasındaki boşluk korunur; yapışık yüz asitle temas etmez.
          m.position.y = ((12 / n) * (0.5 + (Math.floor(j / n) % n)) + 0.4 * (Math.floor(j / n) % n)) * scale + 0.25
        })
        gas(t, scale ** 2)
      })
    }
  },
  (t) => {
    // Küplerin kenarı soldakinde 1 − 0,22t, sağdakilerde 1 − 0,68t oranında küçülür.
    const left = 1 - 0.22 * t,
      right = 1 - 0.68 * t
    return (
      "Küçük küplerin toplam yüzeyi tek küpünkünün " +
      num(3 * (right / left) ** 2, 1) +
      " katı. Kalan mermer: tek parça %" +
      num(100 * left ** 3, 0) +
      ", küçük parçalar %" +
      num(100 * right ** 3, 0) +
      "."
    )
  },
  "Zaman",
  [0.18, 0.48, 1],
)

export const copperTree = study(
  "Bakır birikimi",
  [
    [
      "Çinko levha",
      "Zn(k)",
      "Levhadaki çinko atomları elektron vererek çözeltiye geçer.",
      "Zn → Zn²⁺ + 2 e⁻",
    ],
    [
      "Bakır iyonları",
      "Cu²⁺",
      "Mavi renkli iyonlar elektron alarak metalik bakıra dönüşür.",
      "Cu²⁺ + 2 e⁻ → Cu",
    ],
    [
      "Bakır kristalleri",
      "Cu(k)",
      "İndirgenen bakır, levhanın üzerinde birikir.",
      "Kızıl kahverengi dallar büyüyen birikintiyi gösterir.",
    ],
    [
      "Çinko iyonları",
      "Zn²⁺",
      "Çözeltideki her indirgenen Cu²⁺ için bir Zn²⁺ oluşur.",
      "Sülfat iyonları net tepkimeye katılmaz.",
    ],
  ],
  (c) => {
    const { g, fluid } = bath(c, 52, 17, 34, 26, 0x388ed4)
    finish(c.box(51, [0, 21, -2], [9, 32, 1.6], steel, [0, 0, 0], g), "alloy")
    stamp(c, 51, "Zn", [0, 32, -1.1], 4, g)
    const rand = seeded(47)
    const ions = loop(38, (u) => {
      const x = (rand() - 0.5) * 8,
        y = 6 + rand() * 18
      const branch = place(c, [x, y, -1.2], 1, [0.6 + rand(), 0, rand() * tau], g)
      const h = 2 + rand() * 5
      finish(
        c.tube(
          53,
          [
            [0, 0, 0],
            [0.3, h / 2, 0.3],
            [0, h, 0.6],
          ],
          [0.68, 0.48, 0.17],
          copper,
          branch,
        ),
        "alloy",
      )
      for (const s of [-1, 1])
        for (let j = 1; j <= 3; j++) {
          const k = (h * j) / 5
          finish(
            c.tube(
              53,
              [
                [0.2, k, 0.3],
                [s * 1.5, k + 1.4, 1],
              ],
              [0.36, 0.14],
              j % 2 ? rust : copper,
              branch,
            ),
            "alloy",
          )
        }
      const a = rand() * tau
      return {
        x,
        y,
        branch,
        pos: [12 * cos(a), 2 + rand() * 21, 12 * sin(a)],
        cu: c.ball(52, [0, 0, 0], 1, blue, null, g),
        zn: c.ball(54, [0, 0, 0], 1, cream, null, g),
        u,
      }
    })
    c.animate((t) => {
      const f = 0.18 + 0.82 * t
      tint(fluid, 0x388ed4, sky, f)
      for (const { x, y, branch, pos, cu, zn, u } of ions) {
        const k = ease(span(f, u - 0.08, u))
        branch.scale.setScalar(Math.max(0.0001, k))
        cu.position.set(mix(pos[0], x, k), mix(pos[1], y, k), mix(pos[2], -1, k))
        show(cu, k < 1)
        zn.position.set(mix(x, pos[0], k), mix(y, pos[1], k), mix(-1, pos[2], k))
        show(zn, k === 1)
      }
    })
  },
  () => "Zn + Cu²⁺ → Zn²⁺ + Cu · Bakır, çinko levhada biriktikçe çözeltinin mavi rengi açılır.",
  "Birikim",
  [0.36, 0.28, 1],
)

export const interfaceStudy = study(
  "Kristal sınırı",
  [
    [
      "Gümüş klorür",
      "AgCl(k)",
      "Kristalden ayrılan iyonlar suya geçer. Çözeltideki iyonlar da yüzeye tutunabilir.",
      "Denge sırasında katının ortalama miktarı sabit kalır.",
    ],
    [
      "Gümüş iyonları",
      "Ag⁺",
      "Açık renkli iyonların yüzeyden ayrılıp geri dönüşünü izle.",
      "AgCl ⇌ Ag⁺ + Cl⁻",
    ],
    [
      "Klorür iyonları",
      "Cl⁻",
      "Yeşil iyonlar, gümüş iyonlarıyla aynı oranda çözünür.",
      "Saf suda bu iki iyonun denge derişimleri eşittir.",
    ],
    [
      "Su molekülleri",
      "H₂O",
      "Çözücü, çözeltideki iyonların çevresini sarar.",
      "İyon sayıları gerçek derişime göre büyütülerek gösterilmiştir.",
    ],
  ],
  (c) => {
    const moving = []
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 3; j++)
        for (let k = 0; k < 4; k++) {
          const cl = (i + j + k) % 2,
            p = [(i - 2.5) * 6, j * 6 - 12, (k - 1.5) * 6]
          const active = j === 2 && (k === 0 || k === 3)
          const m = finish(
            c.ball(active ? (cl ? 53 : 52) : 51, p, cl ? 3.2 : 2.4, cl ? green : steel),
            "crystal",
          )
          if (active) moving.push({ p, m, i, k })
        }
    const rand = seeded(31)
    const waters = loop(
      21,
      (u) =>
        compound(c, 54, "H2O", [32 * (rand() - 0.5), 6 + rand() * 13, 19 * (rand() - 0.5)], 0.45, null, [
          tau * u,
          2 * u,
          13 * u,
        ]).group,
    )
    c.animate((t) => {
      for (const { m, p, i, k } of moving) {
        const f = ease(span(sin(t * tau + Math.floor(i / 2) * 2 + (k ? PI : 0)), -0.12, 0.9))
        m.position.set(p[0] + f * 1.3 * sin(i + 7 * t), p[1] + f * (10 + i), p[2] + f * cos(i + t * 4))
      }
      waters.forEach((m, i) => (m.rotation.z = i + 0.6 * sin(i + tau * t)))
    })
  },
  () => "Doygun çözeltide çözünme ve çökelme sürer. Ortalama hızları birbirine eşittir.",
  "Zaman",
  [0.46, 0.44, 1],
)

export const balance = study(
  "Eşit kollu terazi",
  [
    ["Su", "H₂O", "Bir mol suyun kütlesi yaklaşık 18 gramdır.", "Sol kefede 18 g su var."],
    [
      "Bakır",
      "Cu",
      "Bir mol bakır atomunun kütlesi yaklaşık 63,5 gramdır.",
      "Aynı sayıda taneciğin kütlesi maddeye göre değişir.",
    ],
    [
      "Terazi kolu",
      "Kütle karşılaştırması",
      "Her iki kap için de dara alınmıştır. Kütleler eşitken kol yatay kalır.",
      "Eğim farkı şematik olarak büyütülmüştür.",
    ],
  ],
  (c) => {
    base(c, 0, -20, 10)
    finish(cylinder(c, 53, [0, -20, 0], 2.3, 37, gold, null, 32, 1.2), "alloy")
    for (const y of [-19, -16, 13, 15]) cylinder(c, 53, [0, y, 0], 2.7, 1, ink)
    const beam = place(c, [0, 17, 0])
    c.box(53, [0, 0, 0], [54, 1.6, 2], ink, null, beam)
    c.tube(
      53,
      [
        [0, 0, 0],
        [0, 8, 0],
      ],
      [0.48, 0.12],
      red,
      beam,
    )
    for (let i = -5; i <= 5; i++)
      c.tube(
        53,
        [
          [i * 0.65, 24, -1],
          [i * 0.69, i % 5 ? 25 : 26, -1],
        ],
        0.1,
        ink,
      )
    c.ball(53, [0, 0, 0], 2.3, gold, null, beam)
    const pans = [-1, 1].map((s, i) => {
      const g = place(c, [s * 25, 0, 0], 1, null, beam)
      for (const a of [0, (2 * PI) / 3, (4 * PI) / 3])
        c.tube(
          53,
          [
            [0, 0, 0],
            [11 * sin(a), -24, 11 * cos(a)],
          ],
          0.18,
          copper,
          g,
        )
      finish(cylinder(c, 53, [0, -25, 0], 9, 1, cream, g, 48, 11), "alloy")
      glass(c, 51 + i, [0, -24, 0], 7, 14, blue, g)
      return g
    })
    liquid(c, 51, [0, -24, 0], 6.6, 10, aqua, pans[0])
    const sample = finish(cylinder(c, 52, [0, -24, 0], 5.3, 3, copper, pans[1]), "alloy")
    c.animate((t) => {
      sample.scale.y = mix(2.55, 9, t)
      beam.rotation.z = -0.23 * t
      pans.forEach((p) => (p.rotation.z = -beam.rotation.z))
    })
  },
  (t) =>
    "Su 1 mol · Bakır " +
    num(mix(18, 63.5, t) / 63.5, 2) +
    " mol (" +
    num(mix(18, 63.5, t)) +
    " g). " +
    (t === 0 ? "Kütleler eşit." : "Bakır kefesi ağır basıyor."),
  "Bakır miktarı",
  [0.18, 0.27, 1],
)
