import * as T from "three"
import { study, cloud } from "./study.js"
import { finish } from "./materials.js"
import {
  atom,
  bond,
  compound,
  place,
  palette,
  loop,
  tau,
  PI,
  cos,
  sin,
  mix,
  ease,
  span,
  dashed,
  dashes,
  bar,
} from "./kit.js"
import { show as present } from "../biyoloji/forms.js"
const { ink, blue, rust, gold, iris, plum, jade, cream, steel, red } = palette
const origin = [0, 0, 0]
const down = new T.Vector3(0, -1, 0)
const unit = (v) => new T.Vector3(...v).normalize()
const shift = (v, k) => v.map((a) => a * k)

function water(c, id, p, scale, facing, parent) {
  const g = compound(c, id, "H2O", p, scale, parent).group
  g.quaternion.setFromUnitVectors(down, unit(facing))
  return g
}

export const tetrahedron = study(
  "Metanın geometrisi",
  [
    [
      "Karbon",
      "C",
      "Dört bağın merkezindeki karbon atomu dört değerlik elektronu taşır.",
      "Metanda karbonun ortaklanmamış elektron çifti yoktur.",
    ],
    [
      "Hidrojenler",
      "4 H",
      "Dört eşdeğer hidrojen, düzgün dört yüzlünün köşelerindedir.",
      "Dört C–H bağının uzunluğu aynıdır.",
    ],
    [
      "Bağ bölgeleri",
      "4 σ bağı",
      "Her C–H bağı ortaklaşa kullanılan iki elektron içerir.",
      "Bağlar arasındaki açı yaklaşık 109,5° olur.",
    ],
    [
      "Yardımcı yüzler",
      "Dört yüzlü",
      "Kesikli kenarlar hidrojenlerin uzaydaki yerleşimini gösterir.",
      "Hidrojenler arasında doğrudan bağ yoktur.",
    ],
  ],
  (c) => {
    const g = place(c)
    atom(c, 51, "C", origin, 1.65, g)
    const corners = [
      [1, 1, 1],
      [1, -1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
    ].map((v) => shift(v, 10))
    corners.forEach((p, i) => {
      atom(c, 52, "H", p, 1.94, g)
      bond(c, 53, origin, p, 1, 1.25, [ink, steel], g)
      const region = place(c, shift(p, 0.5), 1, null, g)
      region.quaternion.setFromUnitVectors(down, unit(p))
      cloud(c, 53, origin, [3.6, 8.8, 3.6], jade, region, 380)
      corners.slice(i + 1).forEach((q) => dashed(c, 54, p, q, plum, 0.16, 1, g))
      const face = corners.filter((v) => v !== p)
      const geo = new T.BufferGeometry().setFromPoints(face.map((v) => new T.Vector3(...v)))
      finish(c.mesh(54, geo, iris, g), "glass", 0.075)
    })
    c.animate((t) => (g.rotation.y = 0.2 + PI * t))
  },
  () => "CH₄ · Dört eşdeğer C–H bağı, yaklaşık 109,5° açıyla birbirinden uzaklaşır.",
  "Dönüş",
  [0.14, 0.15, 1],
)

export const hydrogenNetwork = study(
  "Su ağı",
  [
    [
      "Merkez molekül",
      "H₂O",
      "Oksijen tarafı kısmen negatif, hidrojen tarafı kısmen pozitiftir.",
      "Molekülün toplam yükü sıfırdır.",
    ],
    [
      "Bağ alıcıları",
      "Oksijen ucu",
      "Merkezdeki iki hidrojen, komşuların oksijenine yönelir.",
      "Bir hidrojen bağı iki ayrı molekülü yaklaştırır.",
    ],
    [
      "Bağ vericileri",
      "Hidrojen ucu",
      "İki komşu da merkezin oksijenine birer hidrojen yöneltir.",
      "Sudaki ağ sürekli değişir.",
    ],
    [
      "Hidrojen bağı",
      "O–H ⋯ O",
      "Kesikli çizgiler moleküller arasındaki çekimi gösterir.",
      "Çekim zayıflarken molekül içindeki O–H bağları korunur.",
    ],
  ],
  (c) => {
    const g = place(c)
    compound(c, 51, "H2O", origin, 1, g)
    const dirs = [
      [-4.6, -3.6, 0],
      [4.6, -3.6, 0],
      [0, 3.6, -4.6],
      [0, 3.6, 4.6],
    ]
    const items = dirs.map((v, i) => {
      const d = unit(v),
        donor = i > 1
      const m = water(c, donor ? 53 : 52, origin, 1, v, g)
      if (donor) m.quaternion.setFromUnitVectors(unit([4.6, -3.6, 0]), d.clone().negate())
      const link = dashes(c, 54, jade, 6, 0.24, g)
      return { d, m, link, donor }
    })
    c.animate((t) => {
      items.forEach(({ d, m, link, donor }, i) => {
        const r = 15 + 5 * ease(t) + 0.8 * sin(i + tau * t)
        m.position.copy(d).multiplyScalar(r)
        link.set(d.clone().multiplyScalar(donor ? 3 : 7.9), d.clone().multiplyScalar(r - (donor ? 7.9 : 3)))
      })
      g.rotation.y = 0.51 + 0.4 * t
    })
  },
  () =>
    "Beyaz hidrojenler komşu molekülün kırmızı oksijenine yönelir. Molekülleri uzaklaştırıp bağları karşılaştır.",
  "Moleküller arası uzaklık",
  [0.12, 0.54, 1],
)

export const hydration = study(
  "Hidratasyon",
  [
    [
      "Sodyum iyonu",
      "Na⁺",
      "Pozitif iyon, suyun kısmen negatif oksijen ucunu çeker.",
      "Çözücü su olduğunda iyonların sarılmasına hidratasyon denir.",
    ],
    [
      "İç su tabakası",
      "H₂O",
      "İlk tabakadaki moleküllerin oksijenleri merkeze bakar.",
      "Altı komşu su, olası bir anlık düzeni gösterir.",
    ],
    [
      "İyon–dipol çekimi",
      "Na⁺ ⋯ O",
      "Kesikli çizgiler iyonun su molekülleriyle etkileşimini gösterir.",
      "Su molekülünün kendi bağları kopmaz.",
    ],
    [
      "Çevredeki su",
      "Çözücü",
      "Daha uzaktaki moleküller farklı yönlere bakabilir.",
      "Çözeltide su molekülleri sürekli yer değiştirir.",
    ],
  ],
  (c) => {
    const g = place(c)
    atom(c, 51, "Na", origin, 1.05, g)
    for (let i = 0; i < 3; i++)
      for (const s of [-1, 1]) {
        const d = [0, 0, 0]
        d[i] = s
        water(c, 52, shift(d, 12), 0.84, d, g)
        dashed(c, 53, shift(d, 4.6), shift(d, 10), jade, 0.21, 0.55, g)
      }
    const outer = place(c)
    loop(15, (u, i) => {
      const z = 2 * (u + 1 / 30) - 1,
        r = Math.sqrt(1 - z * z),
        a = i * 2.4
      compound(c, 54, "H2O", [r * cos(a) * 24, 24 * z, r * sin(a) * 24], 0.51, outer, [a, 0.8 * i, 0.45 * i])
    })
    c.animate((t) => {
      g.rotation.y = 0.61 + 0.63 * t
      outer.rotation.y = -0.8 * t
    })
  },
  () => "Na⁺ çevresindeki su moleküllerinde kırmızı oksijen ucu içe, beyaz hidrojenler dışa bakar.",
  "Dönüş",
  [0.17, 0.62, 1],
)

export const protonRelay = study(
  "Proton aktarımı",
  [
    [
      "Verici su",
      "Asit",
      "Bir su molekülü proton verdiğinde OH⁻ iyonuna dönüşür.",
      "Brønsted–Lowry tanımına göre proton veren madde asittir.",
    ],
    [
      "Alıcı su",
      "Baz",
      "Başka bir su molekülü bu protonu alarak H₃O⁺ oluşturur.",
      "Proton alan madde bazdır.",
    ],
    [
      "Aktarılan proton",
      "H⁺",
      "Proton iki oksijen arasındaki hidrojen bağı boyunca yer değiştirir.",
      "Sudaki serbest H⁺ gösterimi bir kısaltmadır.",
    ],
    [
      "Su çevresi",
      "Hidrojen bağları",
      "Çevredeki su molekülleri oluşan iyonlarla etkileşir.",
      "Saf suda yalnızca çok küçük bir bölüm bu şekilde iyonlaşır.",
    ],
  ],
  (c) => {
    const a = [-8, 0, 0],
      b = [8, 0, 0]
    atom(c, 51, "O", a, 1.2)
    atom(c, 52, "O", b, 1.2)
    for (const [id, p, q] of [
      [51, a, [-10, 7, 0]],
      [52, b, [10, 5, 5]],
      [52, b, [10, -6, 2]],
    ]) {
      atom(c, id, "H", q, 1.15)
      bond(c, id, p, q)
    }
    const proton = atom(c, 53, "H", [-2, 0, 0], 1.1)
    const left = bar(c, 53, rust, 0.78),
      right = bar(c, 53, rust, 0.78)
    dashed(c, 53, a, b, jade, 0.22, 0.7)
    for (const [p, v] of [
      [a, [-1, -0.6, 0]],
      [a, [-1, 0.4, -1]],
      [b, [1, -0.1, -0.8]],
      [b, [1, 0.6, 1]],
    ]) {
      const d = unit(v),
        q = new T.Vector3(...p).addScaledVector(d, 16)
      const m = water(c, 54, q.toArray(), 0.83, v)
      m.quaternion.setFromUnitVectors(unit([-4.6, -3.6, 0]), d.negate())
      dashed(c, 54, p, q, blue, 0.2, 1)
    }
    c.animate((t) => {
      const f = ease(span(t, 0.18, 0.82))
      proton.position.x = mix(-2, 2, f)
      left.set(a, [mix(-2, -8, f), 0, 0])
      right.set(b, [mix(8, 2, f), 0, 0])
    })
  },
  (t) =>
    t < 0.4
      ? "İki su molekülünden soldaki proton verecek."
      : t < 0.6
        ? "Proton iki oksijen arasında yer değiştiriyor."
        : "2 H₂O ⇌ OH⁻ + H₃O⁺ · Solda hidroksit, sağda hidronyum oluştu.",
  "Proton aktarımı",
  [0.26, 0.32, 1],
)

export const nitrogen = study(
  "Üçlü bağ",
  [
    [
      "Azot çekirdekleri",
      "N₂",
      "Her azotun beş değerlik elektronu vardır.",
      "İki azot üç elektron çiftini paylaşır.",
    ],
    [
      "Sigma bağı",
      "σ",
      "Çekirdekler arasındaki eksen boyunca örtüşme olur.",
      "Üçlü bağın yalnızca biri sigma bağıdır.",
    ],
    [
      "Pi bağları",
      "2 π",
      "İki farklı doğrultudaki p orbitalleri yandan örtüşür.",
      "Her renk çifti bir pi bağının iki tarafını gösterir.",
    ],
    [
      "Yalnız çiftler",
      "2 × 2 e⁻",
      "Her azot bir ortaklanmamış elektron çifti taşır.",
      "Bağ elektronlarıyla birlikte her azotun okteti tamamlanır.",
    ],
  ],
  (c) => {
    const g = place(c)
    for (const s of [-1, 1]) {
      atom(c, 51, "N", [s * 9, 0, 0], 1.28, g)
      for (const y of [-1.2, 1.2]) c.ball(54, [s * 15, y, 0], 0.92, gold, null, g)
      cloud(c, 53, [0, 7 * s, 0], [12, 3.9, 3.9], rust, g)
      cloud(c, 53, [0, 0, 7 * s], [12, 3.9, 3.9], jade, g)
    }
    c.tube(
      52,
      [
        [-9, 0, 0],
        [9, 0, 0],
      ],
      1.24,
      cream,
      g,
    )
    cloud(c, 52, origin, [9, 2.85, 2.85], blue, g)
    c.animate((t) => (g.rotation.x = 0.55 + PI * t))
  },
  () => "N≡N · Bir σ bağı ve birbirine dik iki π bağı. Benekler bağ bölgelerini şematik olarak gösterir.",
  "Bağ ekseninde dönüş",
  [0.27, 0.15, 1],
)

// N–N bağı, azotlar arası uzaklık belli bir sınırı aşınca kopar.
const split = (t) => Math.sin(t * Math.PI) ** 2 >= 0.28
export const dimer = study(
  "Dimerleşme",
  [
    [
      "Azot dioksit",
      "NO₂",
      "İki kahverengi NO₂ molekülü bir araya gelebilir.",
      "Her birinde bir azot ve iki oksijen bulunur.",
    ],
    ["Azotlar arası bağ", "N–N", "İki azot arasında bağ kurulunca N₂O₄ oluşur.", "Ters yönde bu bağ kopar."],
    [
      "Oksijenler",
      "4 O",
      "Bağ kurulup koparken toplam oksijen sayısı korunur.",
      "Birleşme gaz taneciği sayısını azaltır.",
    ],
  ],
  (c) => {
    // NO₂'de O–N–O açısı 134°; N₂O₄'te N–N bağı (178 pm) N–O bağından (119 pm) yaklaşık 1,5 kat uzundur.
    const NO = 8.77,
      half = (67 * PI) / 180,
      NN = (NO * 1.5) / 2
    const halves = [-1, 1].map((s) => {
      const g = place(c)
      atom(c, 51, "N", origin, 1.08, g)
      for (const sign of [-1, 1]) {
        const q = [s * NO * cos(half), sign * NO * sin(half), 0]
        atom(c, 53, "O", q, 1.1, g)
        bond(c, 53, origin, q, 1, 0.7, [blue, red], g)
        dashed(c, 53, [0, 0, 1.75], [...q.slice(0, 2), 1.75], steel, 0.34, 0.5, g)
      }
      return g
    })
    const bridge = c.tube(
      52,
      [
        [-NN, 0, 0],
        [NN, 0, 0],
      ],
      0.94,
      plum,
    )
    c.animate((t) => {
      const k = sin(t * PI) ** 2
      halves.forEach((g, i) => {
        g.position.x = (i ? 1 : -1) * (NN + 8 * k)
        g.rotation.x = (i ? 1 : -1) * k * 0.72
      })
      // Bağ iki azotun arasında gerilir, altyazıyla aynı eşikte kopar.
      bridge.scale.x = (NN + 8 * k) / NN
      present(bridge, !split(t))
    })
  },
  (t) =>
    split(t)
      ? "İki NO₂ molekülü ayrıldı. Toplam atom sayısı değişmedi."
      : "N₂O₄ ⇌ 2 NO₂ · Dengede iki yönlü dönüşüm sürer.",
  "Ayrışma ve birleşme",
)

// Atomları renklerine göre izlemek için tepken ve ürünlerde aynı nesneleri kullan.
export const combustion = study(
  "Metan ve oksijen",
  [
    [
      "Karbon",
      "1 C",
      "Metanın karbonu karbondioksit molekülüne katılır.",
      "Bir karbon atomu her iki tarafta da korunur.",
    ],
    [
      "Hidrojen",
      "4 H",
      "Dört hidrojen iki su molekülüne dağılır.",
      "Su molekülü başına iki hidrojen bulunur.",
    ],
    [
      "Oksijen",
      "4 O",
      "İki oksijen molekülü toplam dört oksijen atomu sağlar.",
      "İkisi CO₂’ye, ikisi H₂O’ya katılır.",
    ],
    [
      "Bağlar",
      "Atomların dağılımı",
      "Bağlar değişirken atom sayısı korunur.",
      "Bu eşleştirme tepkimenin ara basamaklarını göstermez.",
    ],
  ],
  (c) => {
    const from = [
      origin,
      [5, 5, 5],
      [-5, 5, -5],
      [5, -5, -5],
      [-5, -5, 5],
      [-19, 4, 0],
      [-19, -4, 0],
      [19, 4, 0],
      [19, -4, 0],
    ]
    const to = [
      origin,
      [-12, 13, 2],
      [-24, 13, 2],
      [24, -13, 2],
      [12, -13, 2],
      [-18, 8.35, 2],
      [-8, 0, 0],
      [8, 0, 0],
      [18, -8.35, 2],
    ]
    const items = from.map((v, i) =>
      atom(c, i === 0 ? 51 : i < 5 ? 52 : 53, i === 0 ? "C" : i < 5 ? "H" : "O", v, 1.2),
    )
    const sets = [
      [
        [0, 1],
        [0, 2],
        [0, 3],
        [0, 4],
        [5, 6, 2],
        [7, 8, 2],
      ],
      [
        [0, 6, 2],
        [0, 7, 2],
        [5, 1],
        [5, 2],
        [8, 3],
        [8, 4],
      ],
    ]
    const bonds = sets.map((links, j) => {
      const g = place(c)
      const coords = j ? to : from
      links.forEach(([a, b, n]) => bond(c, 54, coords[a], coords[b], n, 0.76, null, g))
      return g
    })
    c.animate((t) => {
      const k = ease(span(t, 0.22, 0.78))
      items.forEach((m, i) => m.position.fromArray(from[i]).lerp(new T.Vector3(...to[i]), k))
      bonds[0].scale.setScalar(t <= 0.22 ? 1 : 0.0001)
      bonds[1].scale.setScalar(t >= 0.78 ? 1 : 0.0001)
      present(bonds[0], t <= 0.22)
      present(bonds[1], t >= 0.78)
    })
  },
  (t) =>
    t < 0.22
      ? "CH₄ + 2 O₂ · Bir karbon, dört hidrojen ve dört oksijen atomunu takip et."
      : t < 0.78
        ? "Atomlar yeni moleküllere dağılıyor."
        : "CO₂ + 2 H₂O · Denklemin iki tarafında da dokuz atom var.",
  "Atomları izle",
  [0.22, 0.36, 1],
)
