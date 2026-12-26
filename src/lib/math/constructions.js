import { Vector3 } from "three"

const pi = Math.PI,
  tau = 2 * pi
const { sin, cos, sqrt, hypot } = Math
const point = (...xyz) => new Vector3(...xyz)
const list = (n, fn) => Array.from({ length: n }, (_, j) => fn(j))
const fmt = (x) => x.toLocaleString("tr-TR", { maximumFractionDigits: Math.abs(x) < 0.001 ? 8 : 4 })
const area = (n) => (n * sin(tau / n)) / 2

export function tetrahedron(i, amount) {
  const vertices = [
    [1, 1, 1],
    [1, -1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
  ].map((xyz) => point(...xyz).normalize())
  let pieces = [{ center: point(), corner: 0 }]
  for (let k = 1; k <= i; k++) {
    const scale = 1 / 2 ** k + (k === 1 ? amount / 500 : 0)
    pieces = pieces.flatMap(({ center, corner }) =>
      vertices.map((v, j) => ({
        center: center.clone().addScaledVector(v, scale),
        corner: k === 1 ? j : corner,
      })),
    )
  }
  const size = 1 / 2 ** i
  return {
    pieces,
    size,
    value: "%" + amount,
    note: "Her adımda parça sayısı dört katına çıkar. Her parçanın ayrıtı yarıya iner.",
    stats: [
      [pieces.length, "parça"],
      ["1/" + 2 ** i, "ayrıt oranı"],
      ["%" + fmt(100 * pieces.length * size ** 3), "hacim oranı"],
    ],
  }
}

export function helix(i, amount) {
  const turns = [2, 3, 5][i],
    pitch = amount / 100,
    height = pitch * turns
  const path = (t) => point(cos(turns * tau * t), height * (t - 0.5), sin(turns * tau * t))
  return {
    path,
    height,
    value: fmt(pitch),
    note: "Yarıçap sabit. İki ardışık sarım arasındaki dik uzaklık helisin adımıdır.",
    stats: [
      [turns, "tur"],
      [fmt(height), "yükseklik"],
      [fmt(turns * hypot(tau, pitch)), "uzunluk"],
    ],
  }
}

export function lissajous(i, amount) {
  const [a, b, c] = [
    [1, 2, 3],
    [2, 3, 5],
    [3, 4, 7],
  ][i]
  const path = (t) => point(sin(a * tau * t + (amount * pi) / 180), sin(b * tau * t), cos(c * tau * t))
  return {
    path,
    value: amount + "°",
    note: "Faz farkı x yönündeki hareketin başlangıcını değiştirir. Çizimi yandan incele.",
    stats: [
      [a, "x salınımı"],
      [b, "y salınımı"],
      [c, "z salınımı"],
    ],
  }
}

export function bezier(i, amount) {
  const controls = [
    [
      [-1.4, -0.8, 0.15],
      [0, 1.65, -0.6],
      [1.4, -0.6, 0.4],
    ],
    [
      [-1.4, -0.85, 0],
      [-0.8, 1.35, 0.85],
      [0.9, -1.25, -0.8],
      [1.4, 0.9, 0.3],
    ],
    [
      [-1.35, -0.75, 0],
      [-1.2, 1, 0.85],
      [0, 1.4, -1],
      [1.2, 1, 0.85],
      [1.35, -0.75, 0],
    ],
  ][i].map((v) => point(...v))
  function levels(t) {
    const rows = [controls]
    while (rows.at(-1).length > 1) {
      const row = rows.at(-1)
      rows.push(row.slice(1).map((p, j) => row[j].clone().lerp(p, t)))
    }
    return rows
  }
  const rows = levels(amount / 100)
  return {
    rows,
    path: (t) => levels(t).at(-1)[0],
    value: "t = " + fmt(amount / 100),
    note: "Her aşamada komşu noktaları birleştir. Kırmızı noktanın eğri boyunca ilerleyişini izle.",
    stats: [
      [controls.length, "kontrol noktası"],
      [i + 2, "derece"],
    ],
  }
}

export function prism(i, amount) {
  const sides = [3, 4, 6, 8][i],
    height = amount / 100,
    base = area(sides)
  const total = 2 * base + height * 2 * sides * sin(pi / sides)
  return {
    sides,
    height,
    value: fmt(height),
    note: "Taban alanı sabitken yüksekliği iki katına çıkar. Hacim ve yüzey alanı nasıl değişiyor?",
    stats: [
      [fmt(base), "taban alanı"],
      [fmt(total), "yüzey alanı"],
      [fmt(base * height), "hacim"],
    ],
  }
}

export function frustum(i, amount) {
  const sides = [3, 4, 6][i],
    height = amount / 100,
    scale = 1 - height / 2
  const base = area(sides),
    top = base * scale ** 2
  return {
    sides,
    height,
    scale,
    value: fmt(height),
    note:
      scale === 0
        ? "Kesit tepe noktasına ulaştı. Üst alan sıfır oldu ve tam piramit kaldı."
        : "Üstteki küçük piramit ile bütün piramit benzerdir. Kesiti tepeye doğru taşı.",
    stats: [
      [fmt(base), "alt alan"],
      [fmt(top), "üst alan"],
      [fmt(((base * 2) / 3) * (1 - scale ** 3)), "hacim"],
    ],
  }
}

export function cavalieri(i, amount) {
  const sides = [4, 6, 128][i],
    shift = amount / 100
  const base = 0.7 ** 2 * (i === 2 ? pi : area(sides))
  return {
    sides,
    shift,
    value: fmt(shift),
    note: "Sağdaki cismin üst tabanını kaydır. Aynı yükseklikteki kesitlerin alanları eşit kalır.",
    stats: [
      [fmt(base), "kesit alanı"],
      [fmt(2 * base), "sol hacim"],
      [fmt(2 * base), "sağ hacim"],
    ],
  }
}

export function spherical(i, amount) {
  const angle = (amount * pi) / 180
  const surface = (u, v) => {
    const lon = angle * (u - 0.5),
      lat = ((i ? -1 : 1) * v * pi) / 2
    return point(sin(lon) * cos(lat), sin(lat), cos(lon) * cos(lat))
  }
  return {
    surface,
    value: amount + "°",
    note: "İki açı da 90°. Kutup açısını değiştirince açı toplamının 180°’yi ne kadar aştığına bak.",
    stats: [
      [180 + amount + "°", "açı toplamı"],
      [fmt(angle), "alan"],
    ],
  }
}

// Her yüz kendi yerel eksenlerini bir önceki yüzün menteşesi etrafında döndürür.
export function net(i, amount) {
  const a = (amount * pi) / 180
  const hinges = []
  const faces = [{ center: point(), x: point(1, 0, 0), y: point(0, 1, 0), n: point(0, 0, 1) }]
  function attach(parent, axis, sign) {
    const f = faces[parent],
      dir = f[axis]
    const edge = f[axis === "x" ? "y" : "x"]
    const mid = f.center.clone().addScaledVector(dir, sign / 2)
    hinges.push([mid.clone().addScaledVector(edge, -0.5), mid.clone().addScaledVector(edge, 0.5)])
    const next = dir
      .clone()
      .multiplyScalar(cos(a))
      .addScaledVector(f.n, sign * sin(a))
    const n = f.n
      .clone()
      .multiplyScalar(cos(a))
      .addScaledVector(dir, -sign * sin(a))
    const center = f.center
      .clone()
      .addScaledVector(dir, sign / 2)
      .addScaledVector(next, sign / 2)
    faces.push({ ...f, center, n, [axis]: next })
  }
  attach(0, "x", -1)
  attach(0, "x", 1)
  attach(2, "x", 1)
  attach([0, 1, 1][i], "y", 1)
  attach([0, 1, 2][i], "y", -1)
  for (const f of faces)
    f.corners = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([x, y]) =>
      f.center
        .clone()
        .addScaledVector(f.x, x / 2)
        .addScaledVector(f.y, y / 2),
    )
  return {
    faces,
    hinges,
    value: amount + "°",
    note:
      amount === 90
        ? "Altı yüz kapandı. Aynı ayrıtı paylaşan kareleri bul."
        : "Renkli kareleri ortak ayrıtlarından katla. Hangi yüzler karşı karşıya gelecek?",
    stats: [
      [6, "kare"],
      [5, "menteşe"],
      [6, "yüzey alanı"],
    ],
  }
}

export function vectors(i, amount) {
  const angle = (amount * pi) / 180
  const a = point(1, 0, 0),
    b = point(cos(angle), 0, amount === 180 ? 0 : -sin(angle))
  const result = i === 0 ? a.clone().add(b) : i === 1 ? a.clone().sub(b) : a.clone().cross(b)
  const offset = b.z === 0 && result.length() > 0 ? point(0, 0.24, 0) : point()
  return {
    a,
    b,
    result,
    offset,
    value: amount + "°",
    note: offset.y
      ? "Oklar aynı doğrultuda. Sonucu görebilmen için turuncu oku paralel taşıdık."
      : result.length() === 0
        ? "Sonuç sıfır vektörü. Uzunluğu sıfır olduğu için turuncu ok görünmez."
        : [
            "Turuncu köşegen iki birim vektörün toplamıdır.",
            "Turuncu ok b’nin ucundan a’nın ucuna gider.",
            "Turuncu ok düzleme diktir. Uzunluğu, aradaki açının sinüsüdür.",
          ][i],
    stats: [
      [fmt(result.length()), "sonuç uzunluğu"],
      [fmt(a.dot(b)), "a · b"],
    ],
  }
}

export function determinant(i, amount) {
  const height = amount / 100,
    shift = [0, 0.65, -0.65][i]
  const a = point(1, 0, 0),
    b = point(0, 0, -1),
    c = point(shift, height, 0)
  const det = a.clone().cross(b).dot(c)
  return {
    a,
    b,
    c,
    value: fmt(height),
    note: "Üst yüzü tabanın altına indir. Determinant işaret değiştirirken hacim nasıl değişiyor?",
    stats: [
      [fmt(det), "determinant"],
      [fmt(Math.abs(det)), "hacim"],
    ],
  }
}

export function dice(i, amount) {
  const outcomes = list(36, (j) => {
    const a = (j % 6) + 1,
      b = Math.floor(j / 6) + 1
    return { a, b, hit: [a + b === amount, a + b <= amount, a + b >= amount][i] }
  })
  const hits = outcomes.filter((o) => o.hit).length
  return {
    outcomes,
    hits,
    value: String(amount),
    note: "İki adil zarın her sıralı sonucu bir sütun. Yükseklik, zarların toplamını gösterir.",
    stats: [
      [hits + "/36", "uygun sonuç"],
      ["%" + fmt((100 * hits) / 36), "olasılık"],
    ],
  }
}

export function riemann(i, n) {
  const bars = list(n, (j) => ((j + i / 2) / n) ** 2)
  const sum = bars.reduce((a, b) => a + b, 0) / n
  return {
    bars,
    sum,
    value: String(n),
    note: "y = x² eğrisinin altında 0 ile 1 arasındaki gerçek alan 1/3. Dilimleri incelt ve farkı izle.",
    stats: [
      [fmt(sum), "toplam"],
      [fmt(Math.abs(sum - 1 / 3)), "mutlak hata"],
    ],
  }
}

export function minimal(i, amount) {
  const a = (amount * pi) / 180,
    span = (i + 1) * pi
  // Eşlenik minimal yüzeyler aynı birinci temel biçime sahiptir.
  const surface = (s, t) => {
    const u = (s - 0.5) * span,
      v = 2 * t - 1
    const r = cos(a) * Math.cosh(v),
      w = sin(a) * Math.sinh(v)
    return point(r * cos(u) + w * sin(u), cos(a) * v + sin(a) * u, r * sin(u) - w * cos(u))
  }
  return {
    surface,
    value: amount + "°",
    note: "Ortadaki turuncu yolun iki ucunu izle. Yolun uzunluğu sabitken uçlar arasındaki uzaklık değişir.",
    stats: [
      [fmt(span), "yol uzunluğu"],
      [fmt(surface(0, 0.5).distanceTo(surface(1, 0.5))), "uç uzaklığı"],
    ],
  }
}

export function packing(i, amount) {
  const distance = amount / 100,
    centers = []
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++) {
        const v = point(x, y, z)
        if (v.lengthSq() === [1, 3, 2][i]) centers.push(v.setLength(distance))
      }
  return {
    centers,
    value: fmt(distance),
    note: "Yarıçap 1 birim. Dizilimi genişletip merkezdeki küreye değen komşuları say.",
    stats: [
      [centers.length, "komşu"],
      [distance === 2 ? centers.length : 0, "merkeze temas"],
    ],
  }
}

export function golden(i, n) {
  const degrees = [180 * (3 - sqrt(5)), 120, 144][i]
  const points = list(n, (j) => {
    const y = 1 - (2 * j + 1) / n,
      r = sqrt(1 - y * y),
      a = (j * degrees * pi) / 180
    return point(r * cos(a), y, r * sin(a))
  })
  return {
    points,
    value: String(n),
    note: "Her yeni noktada aynı açıyla dön ve bir kuşak aşağı in. Küreyi üstten incele.",
    stats: [
      [fmt(degrees) + "°", "adım"],
      [[n, 3, 5][i], "farklı boylam"],
    ],
  }
}

function model(calculate, min, max, initial, angles = [0.4, -0.55, 0]) {
  return { calculate, range: () => [min, max, initial], angles }
}
export const constructions = {
  "sierpinski-dortyuzlusu": {
    ...model(tetrahedron, 0, 100, 0, [0.43, -0.32, -0.1]),
    range: (i) => [0, i ? 100 : 0, 0],
  },
  helis: model(helix, 20, 80, 58, [0.36, -0.3, -0.24]),
  "lissajous-egrileri": model(lissajous, 0, 360, 32, [0.24, -0.38, 0]),
  "bezier-egrisi": model(bezier, 0, 100, 42, [0.16, 0.32, 0]),
  "dik-prizmalar": model(prism, 20, 240, 165),
  "kesik-piramit": model(frustum, 10, 200, 115),
  "cavalieri-ilkesi": model(cavalieri, 0, 120, 85, [0.35, -0.36, 0]),
  "kuresel-ucgen": model(spherical, 10, 170, 82, [0.28, -0.35, 0]),
  "kup-acinimlari": model(net, 0, 90, 42, [0.45, -0.48, 0.12]),
  "uzayda-vektorler": model(vectors, 0, 180, 65, [0.6, -0.52, 0]),
  determinant: model(determinant, -150, 150, 120),
  "iki-zar": model(dice, 2, 12, 7, [0.56, -0.62, 0]),
  "riemann-toplami": model(riemann, 2, 64, 9, [0.27, -0.52, 0]),
  "minimal-yuzeyler": model(minimal, 0, 90, 28, [0.32, -0.45, 0.08]),
  "kure-paketleme": model(packing, 200, 320, 200, [0.24, -0.46, 0.08]),
  "altin-aci": model(golden, 12, 480, 185),
}
