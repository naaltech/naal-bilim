import { constructions } from "./constructions.js"
import { Vector3 } from "three"

const tau = 2 * Math.PI
const number = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 3 })
const fmt = (x) => number.format(x)

export function sponge(step, layers) {
  const size = 3 ** step
  const cells = []
  function divide(x, y, z, side) {
    if (z >= layers) return
    if (side === 1) {
      cells.push([x, y, z])
      return
    }
    const next = side / 3
    for (let a = 0; a < 3; a++)
      for (let b = 0; b < 3; b++)
        for (let c = 0; c < 3; c++) {
          if ((a === 1) + (b === 1) + (c === 1) > 1) continue
          divide(x + a * next, y + b * next, z + c * next, next)
        }
  }
  divide(0, 0, 0, size)
  return {
    cells,
    size,
    layers,
    value: layers + " / " + size,
    note: step
      ? "Her adımda 27 küpten 20’si kalır. " + step + ". adımda toplam " + fmt(20 ** step) + " küp var."
      : "Başlangıç küpünün ayrıtı 1 birim. İlk adımda merkezden ve altı yüzün ortasından birer küp çıkar.",
    stats: [
      [fmt(cells.length), "görünen küp"],
      [size === 1 ? "1" : "1/" + size, "ayrıt"],
      ["%" + fmt((100 * cells.length) / size ** 3), "kalan hacim"],
    ],
  }
}

export function torus(u, v) {
  const r = 1 + 0.48 * Math.cos(v)
  return new Vector3(r * Math.cos(u), r * Math.sin(u), 0.48 * Math.sin(v))
}

export function knot(i, amount) {
  const [p, q] = [
    [2, 3],
    [2, 5],
    [3, 4],
    [2, 2],
  ][i]
  const count = p === 2 && q === 2 ? 2 : 1
  const path = (t, k = 0) => torus((tau * p * t) / count, (tau * q * t) / count + k * Math.PI)
  return {
    path,
    count,
    marker: path(amount / 100),
    value: "%" + amount,
    note:
      count === 1
        ? "İp, simidin merkezi çevresinde " +
          p +
          " tur atarken tüpe " +
          q +
          " kez sarılır. İki sayı aralarında asal, dolayısıyla yol tek parça."
        : "Her halka iki yönde de birer tur atar. İşaretçi turkuaz halkadan turuncuya geçmez.",
    stats: [
      [count, "kapalı yol"],
      [p / count, "tur / merkez"],
      [q / count, "tur / tüp"],
    ],
  }
}

// Profilin iki ucu dönme ekseninde. Açı, x ekseninden z eksenine doğru ölçülür.
export function solid(i, degrees) {
  const profile =
    i === 2
      ? Array.from({ length: 161 }, (_, j) => [Math.sin((Math.PI * j) / 160), -Math.cos((Math.PI * j) / 160)])
      : i === 1
        ? [
            [0, -1],
            [1, -1],
            [0, 1],
          ]
        : [
            [0, -1],
            [1, -1],
            [1, 1],
            [0, 1],
          ]
  const volume = [2, 2 / 3, 4 / 3][i] * Math.PI
  const swept = (volume * degrees) / 360
  return {
    profile,
    angle: (degrees * Math.PI) / 180,
    swept,
    volume,
    value: degrees + "°",
    note: [
      "Dikdörtgen uzun kenarı etrafında dönünce silindir oluşur. V = πr²h",
      "Dik üçgen uzun dik kenarı etrafında dönünce koni oluşur. V = πr²h/3",
      "Yarım daire çapı etrafında dönünce küre oluşur. V = 4πr³/3",
    ][i],
    stats: [
      ["1", "yarıçap"],
      [fmt(swept), "taranan hacim"],
      [fmt(volume), "tam hacim"],
    ],
  }
}

export function quadric(i, amount) {
  const h = amount / 100
  const radius = i === 1 ? Math.sqrt(h) : Math.hypot(0.6, h)
  const circle = (r, t, y) => new Vector3(r * Math.cos(tau * t), y, r * Math.sin(tau * t))
  const surface = (u, v) => {
    const x = 2 * u - 1,
      z = 2 * v - 1
    if (i === 0) return new Vector3(x, x * x - z * z, z)
    if (i === 1) return circle(1.3 * v, u, (1.3 * v) ** 2)
    return circle(Math.hypot(0.6, z), u, z)
  }
  // Eyerin iki kolu h = 0'da iki kesişen doğruya dönüşür.
  const curves = i
    ? [(t) => circle(radius, t, h)]
    : [-1, 1].map((sign) => (t) => {
        const a = (2 * t - 1) * Math.sqrt(1 - Math.abs(h))
        const b = sign * (h === 0 ? a : Math.sqrt(a * a + Math.abs(h)))
        return h < 0 ? new Vector3(a, h, b) : new Vector3(b, h, a)
      })
  const type = i ? (radius ? "Çember" : "Nokta") : h ? "Hiperbol" : "İki doğru"
  return {
    surface,
    curves,
    h,
    radius: i ? radius : null,
    value: "h = " + fmt(h),
    note: [
      "y = x² − z². Yüksekliği sıfırdan geçir. Hiperbolün kolları hangi yönde açılıyor?",
      "y = x² + z². Çemberin yarıçapı √h olur. Düzlemi tepe noktasına indir.",
      "x² + z² − y² = 0,36. Sıfırın iki yanında aynı uzaklıktaki kesitleri karşılaştır.",
    ][i],
    stats: [
      [type, "kesit"],
      i ? [fmt(radius), "yarıçap"] : [h ? (h > 0 ? "x" : "z") : "x = ±z", h ? "açılma ekseni" : "doğrular"],
    ],
  }
}

export const spatialModels = {
  ...constructions,
  "menger-sungeri": { range: (i) => [1, 3 ** i, 3 ** i], calculate: sponge, angles: [0.43, -0.58, 0] },
  "torus-dugumleri": { range: () => [0, 100, 0], calculate: knot, angles: [0.28, -0.13, -0.48] },
  "donel-cisimler": { range: () => [0, 360, 255], calculate: solid, angles: [0.35, -2.05, 0] },
  "ikinci-derece-yuzeyler": {
    range: (i) => (i === 1 ? [0, 160, 72] : [-80, 80, 24]),
    calculate: quadric,
    angles: [0.53, -0.6, 0],
  },
}
