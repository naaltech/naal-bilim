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
      // Peptit bağı trans'tır: karbonil O aşağıda, amit H yukarıda.
      const side = s < 0 ? -9 : 9
      for (const k of s < 0 ? [-1, 1] : [0])
        c.tube(
          s < 0 ? 8 : 9,
          [
            [s * 4 + k, 0, 0],
            [s * 4 + k, side, 0],
          ],
          0.75,
          ink,
          g,
        )
      c.ball(s < 0 ? 8 : 9, [s * 4, side, 0], s < 0 ? 3.6 : 2, s < 0 ? rust : cream, null, g)
    } else {
      const path = line(6, (t) => [s * (16 + 11 * cos(t * tau)), 11 * sin(t * tau), 2 * cos(3 * t * tau)])
      c.tube(1, path, 1.6, jade, g)
      // İç uçtaki atom solda C1, sağda C4'tür: halka oksijeni solda C1'in, sağda C5'in yanındadır
      // (O5–C1–C2–C3–C4–C5). Maltozda bağ α(1→4)'tür.
      path.slice(0, 6).forEach((p, i) => c.ball(1, p, 3.7, i === (s < 0 ? 2 : 1) ? rust : jade, null, g))
    }
  }
  // Soldaki birimin –OH grubu (C–O–H sırasıyla, H içe bakar) ve sağdakinin H atomu su olarak ayrılır.
  const oh = c.group()
  c.ball(2, [0, 0, 0], 3.5, rust, null, oh)
  c.ball(2, [4, 3, 0], 2, cream, null, oh)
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
  // Sağdaki glikozun oksijeni bağ kurulana kadar monosakkaritin parçasıdır, sonra köprü oksijeni olur.
  const free = peptide ? null : c.ball(1, [0, 0, 0], 3.4, rust)
  const o = peptide ? null : c.ball(5, [0, 0, 0], 3.4, rust)
  const water = c.group()
  c.ball(4, [0, 0, 0], 3.5, rust, null, water)
  for (const k of [-1, 1]) c.ball(4, [4 * k, 3, 0], 2, cream, null, water)
  // Ayrık hâlde iç uçtaki atomlar: soldaki C (glikozda C1, amino asitte karbonil C) ve sağdaki
  // atom (glikozda C4, amino asitte N). OH'nin O'su ve H atomu bu atomların hemen yanında durur.
  // Glikozda sağdaki H, C4'e bağlı oksijenin (x = 15) dış yanındadır; amino asitte doğrudan N'ye bağlıdır.
  const inner = peptide ? 19 : 20
  const start = { oh: [4.5 - inner, 0], h: [peptide ? inner - 4.5 : 10.5, 0] }
  const lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
  // OH grubu suya katılırken döner: H'si birimin yanında içe, suda sola bakar. Böylece sağdan
  // gelen H, OH'nin içinden geçmeden suyun sağ hidrojeni olur.
  const turn = 2 * Math.atan(4 / 3)
  c.animate((t) => {
    let d, ohAt, hAt, waterY, split
    if (!reverse) {
      // Dehidrasyon: OH ve H yukarıda su olur, birimler yaklaşıp bağ kurar.
      const v = ease(2 * t)
      d = 1 - ease(2 * t - 0.7)
      split = t < 0.5
      ohAt = lerp(start.oh, [0, 20], v)
      hAt = lerp(start.h, [4, 23], v)
      oh.rotation.z = turn * v
      waterY = 20
    } else {
      // Hidroliz: su bağın üstüne iner ve ayrışır; ancak ondan sonra bağ kopar ve OH ile H
      // ayrılan birimlere bağlanır.
      const fall = ease(t / 0.42)
      split = t >= 0.45
      d = ease((t - 0.5) / 0.45)
      waterY = 20 - 11 * fall
      ohAt = lerp([0, 9], start.oh, d)
      hAt = lerp([4, 12], start.h, d)
      oh.rotation.z = turn * (1 - d)
    }
    l.position.x = -15 * d
    r.position.x = 15 * d
    oh.position.set(ohAt[0], ohAt[1], 0)
    h.position.set(hAt[0], hAt[1], 0)
    h.scale.setScalar(2)
    water.position.y = waterY
    for (const [m, on] of [[oh, split], [h, split], [water, !split]]) show(m, on)
    // Bağ, iki atom birbirine değdiğinde vardır; çubuk iki atomun arasını tam doldurur.
    const bonded = d < 0.03
    bridge.scale.x = (6 + 15 * d) / 6
    show(bridge, bonded)
    if (o) {
      o.position.x = free.position.x = 15 * d
      show(o, bonded)
      show(free, !bonded)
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
