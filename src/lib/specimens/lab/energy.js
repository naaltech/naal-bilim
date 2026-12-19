// Potansiyel enerji diyagramı: tepkime koordinatı boyunca tepkenler, aktifleşmiş kompleks ve ürünler.
import { chart, palette, exp, mix, clamp, dashed } from "./kit.js"

const smooth = (u) => {
  const x = clamp((u - 0.22) / 0.56)
  return x * x * (3 - 2 * x)
}
// a: tepkenler, b: ürünler, p: tepe (0–1 arası grafik yüksekliği).
export const profile = (a, b, p) => (u) => mix(a, b, smooth(u)) + (p - mix(a, b, 0.5)) * exp(-(((u - 0.5) / 0.14) ** 2))

export function energy(c, id, origin, w, h, parent) {
  const g = chart(c, id, origin, w, h, palette.ink, parent, { ticks: [] })
  return {
    ...g,
    curve(cid, a, b, p, color, r = 0.55) {
      const E = profile(a, b, p)
      return { E, trace: g.plot(cid, E, color, r, 120) }
    },
    level(lid, v, from = 0, to = 1, color = palette.ink) {
      dashed(c, lid, g.at(from, v), g.at(to, v), color, 0.25, 2, parent)
    },
  }
}
