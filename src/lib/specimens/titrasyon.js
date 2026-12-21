import { lathe, stamp, finish } from "./lab/materials.js"
import { glass, liquid, cylinder, chart, dashed, tint, place, palette, clamp, tau, loop, num, show, log10 } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, plum, sky, white } = palette

// 25 mL 0,1 M asit, 0,1 M NaOH ile titre edilir. V: eklenen baz (0–50 mL).
const V = (t) => 50 * t
function strongPH(v) {
  const acid = 2.5 - 0.1 * v
  if (Math.abs(acid) < 1e-9) return 7
  return acid > 0 ? -log10(acid / (25 + v)) : 14 + log10(-acid / (25 + v))
}
const Ka = 1.8e-5
function weakPH(v) {
  // İlk damlalarda tampon yaklaşımı geçerli değil. Elektriksel nötrlük
  // koşulunu bütün eğri boyunca çözerek pH değerini sürekli tut.
  const total = 25 + v
  const sodium = (0.1 * v) / total
  const acetate = 2.5 / total
  let lo = 0,
    hi = 14
  for (let i = 0; i < 36; i++) {
    const ph = (lo + hi) / 2
    const h = 10 ** -ph
    if (h + sodium > 1e-14 / h + (acetate * Ka) / (Ka + h)) lo = ph
    else hi = ph
  }
  return (lo + hi) / 2
}
// Fenolftalein pH 8,2–10 arasında renksizden pembeye döner.
const pinkness = (p) => clamp((p - 8.2) / 1.8)
function rig(c, ph, color, curveId) {
  // Büret
  c.box(0, [-39, -29.3, 0], [34, 2, 25], ink)
  c.box(0, [-34, -28.2, 0], [22, 0.32, 22], white)
  for (const y of [10, 26]) {
    finish(cylinder(c, 1, [-50, y - 1, 0], 1.7, 2, ink), "alloy")
    c.tube(
      1,
      [
        [-50, y, 0],
        [-36, y, 0],
      ],
      0.56,
      steel,
    )
    c.ring(1, [-34, y, 0], 2.4, 0.55, ink, [Math.PI / 2, 0, 0])
    c.tube(
      1,
      [
        [-50, y, 0],
        [-50, y, 3],
      ],
      0.45,
      gold,
    )
    c.ball(1, [-50, y, 3], 0.92, ink)
  }
  c.box(0, [-50, 4, 0], [1.4, 68, 1.4], steel)

  const tube = place(c, [-34, 4, 0])
  glass(c, 1, [0, 0, 0], 2.2, 36, blue, tube, 40, 0.16)
  const base = liquid(c, 2, [0, 0, 0], 2, 36, sky, tube)
  cylinder(c, 1, [0, -6, 0], 0.6, 6, steel, tube, 12)
  c.tube(
    1,
    [
      [-3, -1, 0],
      [3, -1, 0],
    ],
    0.77,
    gold,
    tube,
  )
  c.box(1, [3, -1, 0], [0.8, 3.7, 1.4], rust, null, tube)
  lathe(
    c,
    1,
    [
      [0.2, -8],
      [0.6, -6],
      [0.6, -2],
      [2.2, 0],
    ],
    blue,
    tube,
    "glass",
    0.55,
  )
  for (let j = 0; j <= 5; j++) stamp(c, 1, String(j * 10), [0.65, 36 - (j + 0.5) * 6, 2.23], 1.48, tube)
  const drop = c.ball(2, [-34, -6, 0], 0.7, sky)
  // Erlen: tepeden geniş tabana koni
  const flask = place(c, [-34, -28, 0])
  c.ring(3, [0, 0, 0], 10, 0.5, blue, [Math.PI / 2, 0, 0], flask)
  c.ring(3, [0, 16, 0], 2.6, 0.4, blue, [Math.PI / 2, 0, 0], flask)
  c.ring(3, [0, 22, 0], 2.6, 0.4, blue, [Math.PI / 2, 0, 0], flask)
  loop(2, (u) => {
    const a = u * tau
    c.tube(
      3,
      [
        [10 * Math.cos(a), 0, 10 * Math.sin(a)],
        [2.6 * Math.cos(a), 16, 2.6 * Math.sin(a)],
        [2.6 * Math.cos(a), 22, 2.6 * Math.sin(a)],
      ],
      0.3,
      blue,
      flask,
    )
  })
  lathe(
    c,
    3,
    [
      [0, 0],
      [10, 0],
      [9.9, 0.6],
      [2.6, 16],
      [2.6, 22],
    ],
    sky,
    flask,
  )
  for (let i = 1; i < 7; i++) {
    const y = i * 2,
      r = 10 - 0.45 * y
    c.tube(
      3,
      [
        [-r * 0.6, y, r * 0.82],
        [-r * 0.38, y, r * 0.95],
      ],
      0.1,
      ink,
      flask,
    )
  }
  const sol = finish(cylinder(c, 4, [0, 0.3, 0], 9.5, 1, sky, flask, 64, 9.5), "solution", 0.55)
  const rim = c.ring(4, [0, 0, 0], 1, 0.025, blue, [Math.PI / 2, 0, 0], flask)
  // Erlen ve belirteç etiketleri sol kenara bağlanır; çizgileri grafiğin üstünden geçmez.
  c.pin(3, [-40.6, -21, 3.6])
  c.pin(4, [-40.5, -27.2, 6.4])
  const coords = sol.geometry.attributes.position
  sol.geometry.setAttribute("rest", coords.clone())
  const original = sol.geometry.attributes.rest
  stamp(c, 5, "pH", [-15, 29.5, 0], 4.6)
  stamp(c, 5, "NaOH (mL)", [39, -35, 0], 4.2)
  for (let i = 0; i <= 2; i++) {
    stamp(c, 5, String(i * 25), [-8 + 27 * i, -29.5, 0], 3.6)
    if (i) stamp(c, 5, String(7 * i), [-11.5, -26 + i * 25, 0], 3.6)
  }
  const g = chart(c, 5, [-8, -26, 0], 54, 50)
  // Grafik etiketi hacim ekseninin ucuna, eğri etiketi üst düzlüğe bağlanır: iki çizgi de
  // sağdaki etiketlere kısa yoldan gider, eğriyi ve eksen sayılarını kesmez.
  c.pin(5, g.at(1.04, 0))
  g.plot(curveId, (u) => ph(50 * u) / 14, color, 0.5, 200)
  c.pin(curveId, g.at(0.86, ph(43) / 14))
  dashed(c, 0, g.at(0, 0.5), g.at(1, 0.5), ink, 0.2)
  const dot = g.dot(7, ink, 1.4)
  return (t) => {
    const v = V(t),
      p = ph(v)
    base.level(33 - v * 0.6)
    // Kesik koninin hacmi arttıkça yüzey daralır.
    const radius = Math.cbrt(9.5 ** 3 - ((9.5 ** 3 - 4.1 ** 3) * (25 + v)) / 75)
    const height = (9.5 - radius) / 0.46
    sol.scale.y = height
    for (let i = 0; i < coords.count; i++)
      if (original.getY(i) > 0.5) {
        coords.setX(i, (original.getX(i) * radius) / 9.5)
        coords.setZ(i, (original.getZ(i) * radius) / 9.5)
      }
    coords.needsUpdate = true
    sol.geometry.computeVertexNormals()
    sol.geometry.boundsTree?.refit()
    rim.position.y = height + 0.3
    rim.scale.setScalar(radius)
    drop.position.y = -4 - ((t * 40) % 1) * (23.7 - height)
    show(drop, t > 0.01 && t < 0.99, 0.7)
    tint(sol, 0xd9f1f6, 0xe0528f, pinkness(p))
    dot.move(t, p / 14)
  }
}
const strong = (c) => c.animate(rig(c, strongPH, rust, 6))
const weak = (c) => c.animate(rig(c, weakPH, plum, 8))

const parts = (group) => [
  [1, "Büret", "0,1 M NaOH", group, "Eklenen baz hacmini hassas olarak ölçer.", "Musluk açılarak damla damla baz eklenir."],
  [2, "Sodyum hidroksit", "Titrant", group, "Derişimi bilinen çözeltidir.", "Ayarlı çözelti"],
  [3, "Erlenmayer", "25 mL asit", group, "Derişimi bulunacak asit çözeltisi buradadır.", "Erlen çalkalanarak karıştırılır."],
  [4, "Fenolftalein", "Belirteç", group, "pH 8,2'nin üzerinde pembe renk verir.", "Renk değişiminin olduğu an dönüm noktasıdır."],
  [5, "Titrasyon eğrisi", "pH–hacim", group, "Eşdeğerlik noktası çevresinde pH hızla değişir.", "Eşdeğerlik noktasında asit ve bazın mol sayısı eşittir: M · V (asit) = M · V (baz), 1:1 tepkime"],
  [7, "Ölçüm noktası", "Anlık pH", group, "Kaydırıcı eklenen baz hacmini değiştirir.", "pH metre ile ölçülür."],
]
export default {
  sources: ["Kimya 11 · MEB ders kitabı · 2. tema, 2.2.5–2.2.6. Nötralleşme ve Titrasyon, s. 219–238"],
  parts: [
    ...parts("Kuvvetli asit"),
    [6, "Kuvvetli asit eğrisi", "HCl + NaOH", "Kuvvetli asit", "Eşdeğerlik noktası pH 7'dedir.", "HCl + NaOH → NaCl + H₂O"],
    [8, "Zayıf asit eğrisi", "CH₃COOH + NaOH", "Zayıf asit", "Eşdeğerlik noktası pH 7'nin üzerindedir; yarı yolda pH = pKa olur.", "CH₃COO⁻ iyonu suyla etkileşip ortamı bazik yapar."],
  ],
  views: [
    {
      name: "Kuvvetli asit",
      hash: "kuvvetli",
      labels: [1, 3, 4, 5, 6],
      hint: "25 mL 0,1 M HCl'ye baz ekle.",
      motion: "Eklenen baz",
      eye: [0.09, 0.19, 1],
      samples: [0.5],
      draw: strong,
      caption: (t) =>
        num(V(t), 1) + " mL NaOH · pH = " + num(strongPH(V(t)), 2) + (Math.abs(V(t) - 25) < 1e-6 ? " · eşdeğerlik noktası" : ""),
    },
    {
      name: "Zayıf asit",
      hash: "zayif",
      labels: [1, 2, 3, 7, 8],
      hint: "25 mL 0,1 M CH₃COOH'ye baz ekle.",
      motion: "Eklenen baz",
      eye: [0.09, 0.19, 1],
      samples: [0.5],
      draw: weak,
      caption: (t) =>
        num(V(t), 1) +
        " mL NaOH · pH = " +
        num(weakPH(V(t)), 2) +
        (Math.abs(V(t) - 12.5) < 1e-6
          ? " · yarı yol: pH ≈ pKa = " + num(-Math.log10(Ka), 2)
          : Math.abs(V(t) - 25) < 1e-6
            ? " · eşdeğerlik noktası"
            : ""),
    },
  ],
}
