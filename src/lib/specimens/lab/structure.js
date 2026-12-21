import { study, cloud, nucleus, stipple, direction } from "./study.js"
import { finish } from "./materials.js"
import { place, palette, loop, tau, PI, cos, sin, line, ease, span, dashed } from "./kit.js"
import { show as present } from "../biyoloji/forms.js"
const { ink, blue, sky, rust, copper, gold, iris, plum, green, jade, steel } = palette
const origin = [0, 0, 0]

export const carbon = study(
  "Karbon-12",
  [
    [
      "Protonlar",
      "6 p⁺",
      "Karbonun atom numarasını altı proton belirler.",
      "Proton sayısı değişirse element de değişir.",
    ],
    [
      "Nötronlar",
      "6 n⁰",
      "Bu izotopun kütle numarası 6 + 6 = 12 olur.",
      "Karbon-13 çekirdeğinde bir nötron daha bulunur.",
    ],
    [
      "İç katman",
      "1s²",
      "Çekirdeğe en yakın katmanda iki elektron bulunur.",
      "Katman çizgisi bir enerji düzeyini temsil eder.",
    ],
    [
      "Değerlik elektronları",
      "2s² 2p²",
      "Dış katmandaki dört elektron bağ oluşumuna katılabilir.",
      "Nötr karbonda elektron ve proton sayıları eşittir.",
    ],
  ],
  (c) => {
    const core = place(c)
    nucleus(c, 51, 52, 6, 6, core, 3.6)
    const shells = [15, 25].map((r, i) => {
      const id = 53 + i,
        color = i ? jade : blue
      const g = place(c, origin, 1, [i ? -0.64 : 0.92, 0.23, i * 0.5])
      c.ring(id, origin, r, 0.21, color, null, g)
      loop(i ? 4 : 2, (u) => {
        const a = u * tau + (i ? 0.55 : 0)
        c.ball(id, [r * cos(a), r * sin(a), 0], 1.95, color, null, g)
        c.tube(
          id,
          line(20, (v) => [r * cos(a - 0.5 * v), r * sin(a - 0.5 * v), 0]),
          [0.63, 0.15],
          sky,
          g,
        )
      })
      stipple(
        c,
        id,
        1200,
        color,
        0.175,
        (rand) => direction(rand).map((v) => v * r * (0.88 + 0.2 * rand())),
        g,
      )
      return g
    })
    c.animate((t) => {
      core.rotation.y = t * PI
      shells.forEach((g, i) => (g.rotation.z = 0.4 + (t * tau) / (i + 1)))
    })
  },
  () => "Karbon-12 · 6 proton, 6 nötron, 6 elektron. Katmanlar şematiktir, elektronlar sabit yollar izlemez.",
  "Dönüş",
  [0.16, 0.14, 1],
)

export const orbit = study(
  "2p orbitali",
  [
    [
      "Pozitif faz",
      "ψ > 0",
      "Dalga fonksiyonunun işareti bu lobun içinde pozitiftir.",
      "Renk, elektrik yükünü göstermez.",
    ],
    [
      "Negatif faz",
      "ψ < 0",
      "Diğer lobda dalga fonksiyonunun işareti terstir.",
      "İki lob tek bir orbitale aittir.",
    ],
    [
      "Düğüm düzlemi",
      "ψ = 0",
      "Bu düzlemde elektrona rastlama olasılığı sıfırdır.",
      "Düzlem çekirdekten geçer.",
    ],
    [
      "Çekirdek",
      "Merkez",
      "İki lob çekirdeğin karşılıklı iki yanında uzanır.",
      "Benekler olasılığı temsil eder, ayrı elektronlar değildir.",
    ],
  ],
  (c) => {
    const g = place(c)
    for (const s of [-1, 1]) {
      const id = s < 0 ? 51 : 52,
        col = s < 0 ? rust : blue
      cloud(c, id, [13 * s, 0, 0], [12.7, 8.9, 8.9], col, g, 1450)
      for (const f of [0.78, 1]) {
        const curve = line(72, (u) => [s * (13 + 12.7 * f * cos(tau * u)), 8.9 * f * sin(tau * u), 0])
        for (const a of [0, PI / 2]) c.tube(id, curve, 0.093, col, g).rotation.x = a
      }
    }
    finish(c.box(53, origin, [0.09, 26, 26], sky, null, g), "glass", 0.22)
    for (let k = -12; k <= 12; k += 4) {
      c.tube(
        53,
        [
          [0, k, -13],
          [0, k, 13],
        ],
        0.08,
        jade,
        g,
      )
      c.tube(
        53,
        [
          [0, -13, k],
          [0, 13, k],
        ],
        0.08,
        jade,
        g,
      )
    }
    c.ball(54, origin, 1.6, gold, null, g)
    c.animate((t) => (g.rotation.y = 0.22 + 0.72 * sin(t * tau)))
  },
  () => "İki renk, aynı orbitalin zıt fazlarını gösterir. Düğüm düzleminde olasılık yoğunluğu sıfırdır.",
  "Dönüş",
  [-0.2, 0.24, 1],
)

export const metal = study(
  "Bakır örgüsü",
  [
    [
      "Köşe atomları",
      "8 × ⅛",
      "Bir küpün her köşesi sekiz komşu hücre arasında paylaşılır.",
      "Köşelerden hücre başına bir atom düşer.",
    ],
    [
      "Yüz merkezleri",
      "6 × ½",
      "Bakırın kübik hücresinin her yüzünde bir atom merkezi daha vardır.",
      "Altı yüz, hücre başına üç atom daha verir.",
    ],
    [
      "Elektron denizi",
      "Hareketli yük",
      "Değerlik elektronları örgü boyunca yayılır.",
      "Mavi noktalar ortak elektronları simgeler.",
    ],
    [
      "Birim hücre",
      "Yüzey merkezli küp",
      "Örgünün tekrarlanan hücresinde toplam dört atomluk pay vardır.",
      "1 + 3 = 4",
    ],
  ],
  (c) => {
    const g = place(c)
    for (const x of [-1, 0, 1])
      for (const y of [-1, 0, 1])
        for (const z of [-1, 0, 1]) {
          const v = [x, y, z],
            n = x * x + y * y + z * z
          if (n !== 1 && n !== 3) continue
          const p = v.map((a) => a * 13)
          finish(c.ball(n === 3 ? 51 : 52, p, 6.2, n === 3 ? copper : gold, null, g), "alloy")
          if (n === 3)
            for (let i = 0; i < 3; i++)
              if (p[i] < 0) {
                const b = [...p]
                b[i] = 13
                c.tube(54, [p, b], 0.32, ink, g)
              }
        }
    const sea = place(c, origin, 1, null, g)
    stipple(c, 53, 1250, blue, 0.23, (r) => [r() - 0.5, r() - 0.5, r() - 0.5].map((x) => x * 32), sea)
    const electrons = loop(28, () => c.ball(53, origin, 0.89, sky, null, g))
    c.animate((t) => {
      sea.position.x = 1.2 * sin(t * tau)
      electrons.forEach((m, i) =>
        m.position.set(15 * sin(10 * t + i), 15 * cos(t * 8 + i * 7), 15 * sin(t * 9 + i * 3)),
      )
      g.rotation.y = 0.32 * t
    })
  },
  () => "Bakırın birim hücresini döndür. Sekiz köşeye ek olarak altı yüzün de merkezinde atom bulunur.",
)

export const salt = study(
  "Koordinasyon",
  [
    [
      "Merkez iyon",
      "Na⁺",
      "Bir sodyum iyonuna en yakın altı iyonun tümü klorürdür.",
      "Birbirine dik üç eksen boyunca iki komşu bulunur.",
    ],
    [
      "İlk komşular",
      "6 Cl⁻",
      "Klorürlerin merkezleri bir oktahedronun köşelerindedir.",
      "Karşılıklı çiftlerin arasındaki açı 180° olur.",
    ],
    [
      "Çevre örgü",
      "NaCl",
      "Örgüde bir sonraki sıra yeniden sodyum iyonlarıyla başlar.",
      "Bu kesit tek bir NaCl molekülü değildir.",
    ],
    [
      "Komşu uzaklığı",
      "Na⁺ ⋯ Cl⁻",
      "Çizgiler en yakın komşuları gösterir.",
      "İyonik çekim her yöne etki eder.",
    ],
  ],
  (c) => {
    const shell = place(c)
    c.ball(51, origin, 4.3, plum)
    for (let x = -1; x <= 1; x++)
      for (let y = -1; y <= 1; y++)
        for (let z = -1; z <= 1; z++) {
          const n = x * x + y * y + z * z
          if (!n) continue
          const p = [x * 13, y * 13, z * 13]
          const m = c.ball(
            n === 1 ? 52 : 53,
            p,
            n === 1 ? 5.2 : n === 2 ? 3.3 : 4.2,
            n === 1 ? green : n === 2 ? iris : 0xc3d978,
            null,
            n === 1 ? null : shell,
          )
          if (n === 1) c.tube(54, [origin, p], 0.38, blue)
          else finish(m, "crystal")
          if (n > 1)
            for (let i = 0; i < 3; i++)
              if (p[i]) {
                const q = [...p]
                q[i] = 0
                c.tube(53, [p, q], 0.13, steel, shell)
              }
        }
    // Dış iyonlar yerlerinde küçülür, iç iyonların içinden geçmez.
    const scales = shell.children.map((m) => m.scale.clone())
    c.animate((t) =>
      shell.children.forEach((m, i) => {
        m.scale.copy(scales[i]).multiplyScalar(1 - 0.9999 * ease(span(t, 0.08, 0.8)))
        present(m, ease(span(t, 0.08, 0.8)) < 0.95)
      }),
    )
  },
  (t) =>
    t < 0.5
      ? "Örgünün dış tabakasını kaldırarak merkezdeki Na⁺ iyonunu incele."
      : "Her Na⁺ iyonunun altı Cl⁻ komşusu vardır. Koordinasyon sayısı 6’dır.",
  "Dış katman",
  [0.39, 0.6, 1],
)

export const diamond = study(
  "Elmas örgüsü",
  [
    [
      "Karbon",
      "C",
      "Elmas kristalinde her karbonun çevresinde dört komşusu vardır.",
      "Modelin kenarlarındaki bağlar kristalde devam eder.",
    ],
    [
      "Kovalent bağ",
      "C–C",
      "Bağlar düzlemsel değil, üç boyutlu bir ağ oluşturur.",
      "Bu güçlü ağ elmasın sertliğini açıklar.",
    ],
    [
      "Dört yüzlü",
      "109,5°",
      "Merkezin dört komşusunu birleştiren yardımcı çizgiler bir dört yüzlü oluşturur.",
      "İnce çizgiler ek bağları temsil etmez.",
    ],
  ],
  (c) => {
    const g = place(c)
    const corners = [
      [1, 1, 1],
      [1, -1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
    ]
    const nodes = new Set()
    function grow(v, level) {
      const key = v.join()
      if (nodes.has(key)) return
      const p = v.map((x) => x * 5)
      nodes.add(key)
      finish(
        c.ball(51, p, level === 0 ? 3.3 : 2.6, level === 0 ? rust : level === 1 ? jade : ink, null, g),
        "crystal",
      )
      if (level === 3) return
      for (const d of corners) {
        const q = v.map((x, i) => x + d[i] * (level % 2 ? -1 : 1))
        if (level === 0 || q.some((x) => Math.abs(x) > level - 1)) {
          c.tube(52, [p, q.map((x) => x * 5)], 0.67, steel, g)
          grow(q, level + 1)
        }
      }
    }
    grow(origin, 0)
    corners.forEach((a, i) =>
      corners.slice(i + 1).forEach((b) =>
        dashed(
          c,
          53,
          a.map((x) => x * 5),
          b.map((x) => x * 5),
          gold,
          0.25,
          0.85,
          g,
        ),
      ),
    )
    c.animate((t) => (g.rotation.y = (t * PI) / 2))
  },
  () => "Turuncu karbonun dört komşusu yeşil renkte. Altın çizgiler aralarındaki dört yüzlüyü gösterir.",
  "Dönüş",
  [0.38, 0.21, 1],
)

export const goldParticle = study(
  "Altın kesiti",
  [
    [
      "Yüzey atomları",
      "Au",
      "Yüzeydeki atomların çevresinde daha az komşu bulunur.",
      "Tepkimeye açık olan atomların oranı boyut küçüldükçe artar.",
    ],
    [
      "İç atomlar",
      "Çekirdek",
      "İç katmanlardaki atomlar diğer atomlarla çevrilidir.",
      "Koyu renk, aynı elementin iç katmanlarını belirtir.",
    ],
    [
      "Kesit yüzü",
      "Kristal düzen",
      "Bir dilim çıkarıldığında atom sıraları görünür.",
      "Boyutlar ve atom sayısı şematiktir.",
    ],
  ],
  (c) => {
    const shell = place(c)
    for (let x = -4; x <= 4; x++)
      for (let y = -4; y <= 4; y++)
        for (let z = -4; z <= 4; z++) {
          const d = x * x + y * y + z * z
          if (d > 18 || (x + y + z) % 2 || (x > 0 && z > 0)) continue
          const cut = (x === 0 && z >= 0) || (z === 0 && x >= 0)
          const id = cut ? 53 : d >= 12 ? 51 : 52
          finish(
            c.ball(
              id,
              [4 * x, 4 * y, 4 * z],
              2.72,
              cut ? 0xf1cd81 : id === 51 ? gold : 0x9c552c,
              null,
              id === 51 ? shell : null,
            ),
            "alloy",
          )
        }
    c.animate((t) => shell.scale.setScalar(1 + 0.28 * ease(t)))
  },
  () => "Yüzeydeki altın atomlarını iç katmanlardan ayırarak karşılaştır.",
  "Katman aralığı",
  [0.7, 0.35, 1],
)
