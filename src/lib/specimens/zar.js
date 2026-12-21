import { Vector3 } from "three"
import { sheet, loop, beads, stream, tau, sin, cos, PI, ease, show } from "./biyoloji/forms.js"
import { jade, green, lime, gold, rust, pink, blue, aqua, plum, iris } from "./biyoloji/atlas.js"

function layer(c, pump) {
  const heads = [],
    tails = []
  for (const s of [-1, 1])
    for (let i = -10; i <= 10; i++)
      for (let j = -2; j <= 2; j++) {
        const x = 5 * i,
          z = 5 * j,
          y = 1.4 * sin(x * 0.13) + s * 10
        if (Math.hypot(x - 12, z) < 10 || (!pump && Math.hypot(x + 27, z) < 7)) continue
        heads.push([x, y, z, 2.45])
        for (const k of [-1, 1]) tails.push([x + k * 1.15, y - s * 5.9, z, 0.87, 4.7, 1.05, k * 0.09])
      }
  beads(c, 1, aqua, heads)
  beads(c, 2, jade, tails)
  for (let i = -4; i <= 4; i++) c.ball(3, [i * 10, -3, 11], [1.7, 4, 1.5], gold, [0, 0, 0.4])
  const channel = pump ? 8 : 5
  loop(7, (u) => {
    const x = 12 + 7 * cos(tau * u),
      z = 7 * sin(tau * u)
    const m = c.tube(
      channel,
      [
        [x, -15, z],
        [x + sin(tau * u), -4, z],
        [x - 2, 8, z],
        [x, 16, z],
      ],
      [4, 3, 3, 4],
      pump ? pink : iris,
    )
    if (pump) c.animate((t) => (m.position.x = 2 * sin(tau * t) * cos(tau * u)))
  })
  if (!pump) {
    c.ball(4, [-27, 4, 0], [8, 12, 7], plum)
    for (const k of [-1, 1]) {
      const path = [
        [-27, 15, 0],
        [-26, 21, 1],
        [-26 + k * 6, 26, 0],
        [-26 + k * 10, 31, 3],
      ]
      c.tube(4, path, 1, green)
      path.forEach((p) => c.ball(4, p, 2.6, lime))
    }
    stream(
      c,
      6,
      [
        [-9, 32, 0],
        [-10, 0, 2],
        [-13, -30, 4],
      ],
      rust,
      1.9,
      4,
    )
  } else {
    c.ball(9, [3, -17, 4], [6, 4, 3], gold)
    for (let j = 0; j < 3; j++) c.ball(9, [-4 - j * 4, -17, 4], 2.3, rust)
  }
  const path = [
    [8, 34, 0],
    [12, 17, 0],
    [12, -14, 0],
    [15, -32, 2],
  ]
  stream(c, 7, pump ? path.reverse() : path, blue, 2.15, 3, 0.14)
  loop(19, (t, i) =>
    c.ball(7, [24 + (24 * (i % 5)) / 4, 18 + 4 * Math.floor(i / 5), 9 * sin(37 * t)], 1.6, blue),
  )
}
function vesicles(c, out) {
  const k = out ? 13 : 12,
    cargo = out ? 14 : 11
  const load = c.group(),
    skin = c.group()
  loop(36, (t) => c.ball(k, [12 * cos(t * tau), 12 * sin(t * tau), 0], 1.25, jade, null, skin))
  c.ball(k, [0, 0, -3], [12, 12, 6], aqua, null, skin)
  loop(9, (t) => c.ball(cargo, [5 * cos(t * tau), 5 * sin(t * tau), 1], 3, out ? gold : rust, null, load))
  c.ball(cargo, [0, 0, 1], 4, out ? gold : rust, null, load)
  for (let i = -32; i <= 32; i++) {
    const x = i * 1.6
    const b = c.ball(10, [x, 5, 0], [1.32, 2.3, 7], i % 2 ? jade : aqua)
    c.animate((t) => {
      const u = out ? 1 - t : t
      b.position.y = 5 - 24 * sin(PI * u) ** 4 * Math.exp(-(x * x) / 210)
    })
  }
  c.animate((t) => {
    const u = out ? 1 - t : t
    load.position.y = 26 - 56 * ease(u)
    skin.position.y = load.position.y
    skin.scale.setScalar(0.001 + ease((u - 0.44) * 4))
    // Kesecik zarı henüz oluşmamışken (ya da zara katılmışken) etiketi de yoktur.
    show(skin, ease((u - 0.44) * 4) > 0.05)
  })
}

// Zarın alanını korurken hipotonik ortamda çukurlukları doldur,
// hipertonik ortamda ise yüzeyi kırıştırıp hücre hacmini azalt.
function erythrocyte(c, side, parent) {
  const geometry = sheet(72, 32, (u, v) => {
    const r = sin(v * PI)
    return [17 * r * cos(u * tau), 17 * r * sin(u * tau), cos(v * PI) * (3 + 12 * r * r)]
  })
  const p = geometry.attributes.position
  const rest = p.clone()
  geometry.setAttribute("rest", rest)
  const cell = c.mesh(15, geometry, rust, parent)
  const a = new Vector3(), b = new Vector3(), d = new Vector3()
  const indices = geometry.index.array
  function area() {
    let total = 0
    for (let i = 0; i < indices.length; i += 3) {
      a.fromBufferAttribute(p, indices[i])
      b.fromBufferAttribute(p, indices[i + 1]).sub(a)
      d.fromBufferAttribute(p, indices[i + 2]).sub(a)
      total += b.cross(d).length() / 2
    }
    return total
  }
  const initialArea = area()
  const target = rest.clone()
  for (let i = 0; i < p.count; i++) {
    const x = rest.getX(i), y = rest.getY(i), z = rest.getZ(i)
    const r = Math.hypot(x, y) / 17
    const wrinkle = 1 + 0.14 * r ** 3 * cos(12 * Math.atan2(y, x))
    if (side < 0) target.setZ(i, 17 * z / (3 + 12 * r * r))
    else target.setXYZ(i, x * wrinkle, y * wrinkle, z * 0.72)
  }
  c.animate((t) => {
    const f = ease(t)
    for (let i = 0; i < p.array.length; i++)
      p.array[i] = rest.array[i] + f * (target.array[i] - rest.array[i])
    cell.scale.setScalar(Math.sqrt(initialArea / area()))
    p.needsUpdate = true
    geometry.computeVertexNormals()
    geometry.computeBoundingBox()
    geometry.computeBoundingSphere()
    geometry.boundsTree?.refit()
  })
}

function osmosis(c) {
  for (const s of [-1, 1]) {
    const g = c.group()
    g.position.x = 28 * s
    erythrocyte(c, s, g)
    const n = s < 0 ? 7 : 29
    loop(n, (t) => c.ball(16, [28 * s + 23 * cos(tau * t), 26 * sin(tau * t), 6 * sin(t * 41)], 1.5, plum))
    for (let j = 0; j < 7; j++) {
      const a = (tau * j) / 7
      const path = [6, 18, 29].map((r) => [28 * s + r * 0.86 * cos(a), r * sin(a), 0])
      stream(c, 17, s > 0 ? path : path.reverse(), blue, 1.22, 2, j / 9)
    }
  }
}

export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 4 ve 5", "Biyotik 2026 · 10. sınıf · BİKAF 1"],
  parts: [
    [
      1,
      "Fosfolipit başı",
      "Hidrofilik uç",
      "Çift tabaka",
      "Su ile etkileşen başlar iki yüzeye bakar.",
      "Dış ortam ve sitoplazma tarafında birer sıra var.",
    ],
    [
      2,
      "Yağ asidi kuyrukları",
      "Hidrofobik bölge",
      "Çift tabaka",
      "Su ile teması sınırlayan kuyruklar zara içte bir engel kazandırır.",
      "Küçük apolar moleküller bu bölgeden geçebilir.",
    ],
    [
      3,
      "Kolesterol",
      "Sterol",
      "Çift tabaka",
      "Hayvan hücrelerinde zar akışkanlığını düzenler.",
      "Kuyrukların arasındaki sarı yapıları bul.",
    ],
    [
      4,
      "Glikoprotein",
      "Karbohidrat zinciri",
      "Çift tabaka",
      "Dışa bakan şeker zincirleri hücrelerin tanınmasına katılır.",
      "Zarın iç ve dış yüzü farklıdır.",
    ],
    [
      5,
      "Kanal proteini",
      "Kolaylaştırılmış difüzyon",
      "Geçişler",
      "Seçici bir geçit oluşturarak iyonların elektrokimyasal gradyan yönünde geçmesini sağlar.",
      "İyonun fosfolipit kuyruklarına değmeden geçtiğini izle.",
    ],
    [
      6,
      "Oksijen",
      "O₂",
      "Geçişler",
      "Zardan basit difüzyonla geçebilir.",
      "Turuncu tanecikler protein kullanmadan geçiyor.",
    ],
    [
      7,
      "İyon",
      "Yüklü tanecik",
      "Geçişler",
      "Yükü nedeniyle çift tabakayı tek başına kolayca aşamaz.",
      "Mavi taneciklerin yolunu izle.",
    ],
    [
      8,
      "Pompa",
      "Aktif taşıma",
      "Geçişler",
      "Enerji kullanarak maddeyi elektrokimyasal gradyana karşı taşır.",
      "Bu örnekte iyonlar seyrek taraftan yoğun tarafa taşınıyor.",
    ],
    [
      9,
      "ATP",
      "Adenozin trifosfat",
      "Geçişler",
      "Bu pompanın biçim değişimi ATP hidrolizi ile eşleşir.",
      "Pompanın sitoplazmaya bakan kısmını bul.",
    ],
    [
      10,
      "Hücre zarı",
      "Plazma zarı",
      "Kesecikler",
      "Büyük maddeleri alırken içeri doğru çökebilir.",
      "Küçük moleküllerin difüzyonuyla karşılaştır.",
    ],
    [
      11,
      "Besin",
      "Büyük tanecik",
      "Kesecikler",
      "Zarın sardığı katı madde hücre içine alınır.",
      "Bu tür endositoza fagositoz denir.",
    ],
    [
      12,
      "Besin kofulu",
      "Fagozom",
      "Kesecikler",
      "Zardan ayrılan kesecik besini çevreler.",
      "Besin doğrudan sitozole karışmaz.",
    ],
    [
      13,
      "Salgı keseciği",
      "Ekzositoz",
      "Kesecikler",
      "Zarla birleşerek içeriğini hücre dışına bırakır.",
      "Kesecik zarı hücre zarına katılır.",
    ],
    [
      14,
      "Salgı",
      "Hücre dışına salınan madde",
      "Kesecikler",
      "Salgı proteinleri kesecik içinde taşınabilir.",
      "Dışa doğru hareket eden sarı tanecikleri izle.",
    ],
    [
      15,
      "Alyuvar",
      "Eritrosit",
      "Ozmoz",
      "Hücre duvarı bulunmaz. Su alışverişiyle hacmi değişebilir.",
      "Su alan hücre küreselleşir, su kaybeden hücre büzüşür. Modelde zar alanı yaklaşık sabittir.",
    ],
    [
      16,
      "Çözünen madde",
      "Zarı geçemeyen tanecik",
      "Ozmoz",
      "Dış ortamlarda zarı geçemeyen taneciklerin derişimi farklıdır.",
      "Mor tanecikler sağdaki ortamda daha yoğundur.",
    ],
    [
      17,
      "Su",
      "H₂O",
      "Ozmoz",
      "Suyun seçici geçirgen zar üzerindeki net hareketi ozmozdur.",
      "Solda su girişi, sağda su çıkışı baskındır.",
    ],
  ],
  views: [
    {
      name: "Difüzyon",
      hash: "pasif",
      labels: [1, 2, 3, 4, 5, 6, 7],
      hint: "Oksijenin zardan, iyonların ise kanaldan geçişini karşılaştır. Burada net geçiş yönleri gösteriliyor.",
      motion: "Pasif geçiş",
      eye: [0.25, 0.32, 1],
      samples: [0.5, 1],
      draw: (c) => layer(c, false),
    },
    {
      name: "Aktif taşıma",
      hash: "aktif",
      labels: [8, 9, 7, 1, 2],
      hint: "İyonların ATP kullanan pompayla üstteki daha derişik ortama taşınmasını izle.",
      motion: "Pompalama",
      eye: [0.15, 0.22, 1],
      samples: [0.5, 1],
      draw: (c) => layer(c, true),
    },
    {
      name: "Endositoz",
      hash: "endo",
      labels: [10, 11, 12],
      hint: "Zarın içeri çöküşünü ve besinin keseciğe alınışını izle.",
      motion: "Fagositoz",
      samples: [0.5, 1],
      draw: (c) => vesicles(c, false),
    },
    {
      name: "Ekzositoz",
      hash: "ekzo",
      labels: [10, 13, 14],
      hint: "Salgı keseciğinin zarla birleşmesini ve içeriğinin dışarı bırakılmasını izle.",
      motion: "Salgılama",
      samples: [0.5, 1],
      draw: (c) => vesicles(c, true),
    },
    {
      name: "Ozmoz",
      hash: "ozmoz",
      labels: [15, 16, 17],
      hint: "Solda hipotonik ortamda su alan, sağda hipertonik ortamda su kaybeden alyuvarı izle. Mavi tanecikler net akışı gösterir.",
      draw: osmosis,
      motion: "Su geçişi",
      samples: [0.5, 1],
      eye: [0.22, 0.26, 1],
    },
  ],
}
