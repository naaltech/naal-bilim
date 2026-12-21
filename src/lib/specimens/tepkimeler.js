import { line, tau, sin, cos, ease, show } from "./biyoloji/forms.js"
import { jade, rust, blue, iris, cream, ink } from "./biyoloji/atlas.js"

function join(c, reverse, peptide) {
  const l = c.group(),
    r = c.group()
  for (const s of [-1, 1]) {
    const g = s < 0 ? l : r
    if (peptide) {
      c.ball(6, [s * 18, 0, 0], 6, iris, null, g)
      c.tube(
        6,
        [
          [s * 4, 0, 0],
          [s * 18, 0, 0],
        ],
        1.4,
        blue,
        g,
      )
      c.ball(s < 0 ? 8 : 9, [s * 4, 0, 0], 3.7, s < 0 ? ink : blue, null, g)
      for (const k of s < 0 ? [-1, 1] : [0])
        c.tube(
          s < 0 ? 8 : 9,
          [
            [s * 4 + k, 0, 0],
            [s * 4 + k, -9, 0],
          ],
          0.75,
          ink,
          g,
        )
      c.ball(s < 0 ? 8 : 9, [s * 4, -9, 0], s < 0 ? 3.6 : 2, s < 0 ? rust : cream, null, g)
    } else {
      const path = line(6, (t) => [s * (16 + 11 * cos(t * tau)), 11 * sin(t * tau), 2 * cos(3 * t * tau)])
      c.tube(1, path, 1.6, jade, g)
      path.slice(0, 6).forEach((p, i) => c.ball(1, p, 3.7, i === 2 ? rust : jade, null, g))
    }
  }
  const oh = c.group()
  c.ball(2, [0, 0, 0], 3.5, rust, null, oh)
  c.ball(2, [-4, 3, 0], 2, cream, null, oh)
  const h = c.ball(3, [0, 0, 0], 2, cream)
  const bridge = c.tube(
    peptide ? 7 : 5,
    [
      [-6, 0, 0],
      [6, 0, 0],
    ],
    1.5,
    blue,
  )
  const o = peptide ? null : c.ball(5, [0, 0, 0], 3.4, rust)
  const water = c.group()
  c.ball(4, [0, 0, 0], 3.5, rust, null, water)
  for (const k of [-1, 1]) c.ball(4, [4 * k, 3, 0], 2, cream, null, water)
  c.animate((t) => {
    const u = reverse ? 1 - t : t,
      v = ease(2 * u),
      d = 1 - ease(2 * u - 0.7)
    l.position.x = -15 * d
    r.position.x = 15 * d
    const y = 20 * v
    oh.position.set(-12 * (1 - v), y, 0)
    h.position.set((peptide ? 12 : 4) * (1 - v) + 4 * v, y + 3 * v, 0)
    oh.scale.setScalar(u < 0.5 ? 1 : 0.001)
    h.scale.setScalar(u < 0.5 ? 2 : 0.001)
    water.position.y = y
    water.scale.setScalar(u >= 0.5 ? 1 : 0.001)
    for (const [m, on] of [[oh, u < 0.5], [h, u < 0.5], [water, u >= 0.5]]) show(m, on)
    bridge.scale.x = 1 - d + 0.001
    // Bağ oluşmadan önce etiketi de yoktur.
    show(bridge, 1 - d > 0.01)
    if (o) {
      o.scale.setScalar(3.4)
      o.position.x = 10 * d
    }
  })
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 2, s. 7–14", "Biyotik 2026 · 10. sınıf · BİKAF 1, s. 10–14"],
  parts: [
    [
      1,
      "Monosakkarit",
      "Glikoz birimi",
      "Bağ değişimi",
      "Örnekte iki glikoz birleşerek maltoz oluşturur.",
      "Halkalar şematiktir. Oksijen kırmızıdır.",
    ],
    [
      2,
      "Hidroksil",
      "–OH",
      "Bağ değişimi",
      "Birleşmenin net hesabında bir birimden OH, diğerinden H ayrılır.",
      "Ayrılan grupları takip et.",
    ],
    [
      3,
      "Hidrojen",
      "H",
      "Bağ değişimi",
      "Ayrılan hidrojen suyun bileşimine katılır.",
      "Açık renkli küçük küreyi izle.",
    ],
    [
      4,
      "Su",
      "H₂O",
      "Bağ değişimi",
      "Dehidrasyonun net denkleminde oluşur. Hidrolizde harcanır.",
      "Her iki yönde de atom sayısı korunur.",
    ],
    [
      5,
      "Glikozit bağı",
      "C–O–C",
      "Bağ değişimi",
      "İki monosakkariti oksijen üzerinden bağlar.",
      "Hidrolizde bağ kırılır ve iki birim ayrılır.",
    ],
    [
      6,
      "Amino asit",
      "Yapı taşı",
      "Amino asitler",
      "Yan grupları farklı iki amino asit birleşebilir.",
      "Örnekte sadece bağa katılan uçlar ayrıntılıdır.",
    ],
    [
      7,
      "Peptit bağı",
      "–CO–NH–",
      "Amino asitler",
      "Karbonil karbonu ve amino azotu arasında oluşur.",
      "Dipeptit bir peptit bağı taşır.",
    ],
    [
      8,
      "Karbonil",
      "C=O",
      "Amino asitler",
      "Karboksil grubunun karbonu peptit bağında yer alır.",
      "Çift bağı bul.",
    ],
    [
      9,
      "Amino azotu",
      "N",
      "Amino asitler",
      "İkinci amino asidin amino grubundan gelir.",
      "Mavi atomu izle.",
    ],
  ],
  views: [
    {
      name: "Dehidrasyon",
      hash: "birlesme",
      labels: [1, 2, 3, 4, 5],
      hint: "İki glikozun birleşmesinde net su çıkışını izle. Şema atom hesabını gösterir, enzimlerin ara basamakları gösterilmez.",
      motion: "Birleşme",
      samples: [0.5, 1],
      draw: (c) => join(c, false, false),
    },
    {
      name: "Hidroliz",
      hash: "ayrilma",
      labels: [1, 4, 5, 2, 3],
      hint: "Bir su molekülünün katılmasıyla maltozdan iki glikoz oluşur.",
      motion: "Parçalanma",
      samples: [0.5, 1],
      draw: (c) => join(c, true, false),
    },
    {
      name: "Peptit bağı",
      hash: "peptit",
      labels: [6, 7, 8, 9, 4],
      hint: "İki amino asidin net birleşme denkleminde karbonil karbonuyla amino azotu arasında peptit bağı kurulur.",
      motion: "Dipeptit oluşumu",
      samples: [0.5, 1],
      draw: (c) => join(c, false, true),
    },
  ],
}
