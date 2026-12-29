const { sin, cos, tan, acos, PI, exp, abs, hypot } = Math
export const rad = PI / 180
export const tilt = 23.44
export const sunLatitudes = [tilt, 0, -tilt]
export function spherePoint(lat, lon, radius = 1) {
  const r = radius * cos(lat * rad)
  return [r * sin(lon * rad), radius * sin(lat * rad), r * cos(lon * rad)]
}
export function daylight(lat, declination) {
  const limit = -tan(lat * rad) * tan(declination * rad)
  return (24 * acos(Math.max(-1, Math.min(1, limit)))) / PI
}
export const solarMinutes = (lon) => 4 * lon

// Fayın eğimi dx/dy. Hareket vektörü iki blok arasındaki düzleme paraleldir.
export const faultSlope = (mode) => (mode === 2 ? 0 : -0.55)
export function slip(mode, fraction) {
  const dy = [-1, 1, 0][mode] * fraction
  return [faultSlope(mode) * dy, dy, mode === 2 ? 1.6 * fraction : 0]
}

const bell = (x) => exp(-x * x)
export function ridge(x, z) {
  const crest = 0.18 * sin(3 * z) + 0.1 * sin(6 * z)
  return (
    0.12 +
    (2.05 + 0.19 * sin(4 * z) + 0.09 * cos(9 * z)) * bell((x - crest) * 0.75) +
    (0.072 * sin(11 * z + 2 * x) + 0.037 * sin(15 * x - 6 * z) + 0.018 * cos(29 * x + 33 * z)) * bell(x * 0.52)
  )
}
export const bend = (z) => 1.23 * sin(2.12 * z)
export const valley = (z) => 0.4 * sin(2 * z) + 0.14 * sin(z * 4)
export const delta = (z) => 0.36 * sin(2.2 * z) * (1 - Math.min(1, Math.max(0, z)))
export function river(mode, x, z) {
  const center = [valley, bend, delta][mode](z)
  const d = x - center
  const relief =
    0.5 * sin(4 * x + z) * sin(3 * z) +
    0.24 * sin(8 * z - 13 * x) +
    0.16 * cos(27 * x + 21 * z) +
    0.06 * sin(53 * x - 37 * z)
  if (mode === 0) {
    const water = 0.22 * (2.5 - z)
    const bank = Math.max(0, abs(d) - 0.1)
    return [
      water +
        Math.min(1.64, 0.95 * bank) *
          (1 +
            0.036 * relief +
            0.12 * sin(3 * z + 1.8 * x + 0.5 * sin(6 * x - z)) +
            0.06 * cos(6 * z + sin(2 * x))),
      abs(d) - 0.1,
      0,
    ]
  }
  if (mode === 1) {
    const width = 0.21 * hypot(1, 1.23 * 2.12 * cos(2.12 * z))
    const shore = abs(d) - width
    const outside = 0.5 + 0.5 * Math.tanh(d * center * 3)
    const rise = 0.075 + 0.15 * outside
    const bank = Math.min(1, Math.max(0, shore * (1.8 + 7 * outside)))
    return [0.04 * (2.5 - z) + bank * rise * (1 + 0.3 * relief), shore, (1 - outside) * (1 - bank)]
  }
  const branch = Math.max(0, z + 0.96)
  const channel = Math.min(abs(d) - (branch ? 0.105 : 0.15), abs(abs(d) - branch * 0.57) - 0.119)
  const shore = 1.85 - 0.54 * abs(x) + 0.16 * cos(7 * x) + 0.09 * relief - z
  const water = 0.046 * Math.max(0, -z)
  const land = Math.min(1, Math.max(0, shore * 4), Math.max(0, channel * 9))
  return [water + land * (0.11 + 0.05 * relief), Math.min(channel, shore), Math.max(0, 1 - abs(shore) * 2.6)]
}
export const lavaZ = (x) => -0.11 * sin(x * 5) - 0.17 * x
export function volcanoField(x, z) {
  const r = hypot(x, z),
    a = Math.atan2(z, x)
  const crags =
    0.052 * sin(13 * a + 2 * r) +
    0.034 * cos(24 * a - 3 * r) +
    0.02 * sin(45 * a + 8 * r) +
    0.015 * cos(x * 23 + z * 21)
  const surface =
    0.09 +
    2.68 * bell(r / 1.39) -
    0.86 * bell(r / 0.313) +
    Math.min(1, 2 * r) * crags * bell(r / 2.25) +
    0.05 * sin(6 * x + 2 * z) * cos(5 * z)
  // Lav gölü ve taşma oluğu aynı yükseklik ve renk alanını kullanır.
  const shore = r - 0.185
  const bank = Math.max(abs(z - lavaZ(x)) - 0.085, -0.02 - x, x - 2.56)
  const distance = Math.min(shore, bank)
  const path = 0.09 + 2.1 * bell(Math.max(0, x - 0.16) / 1.34)
  const weight = bell(Math.max(0, distance) / 0.083)
  return [surface + (path - surface) * weight, 10, distance]
}
export const cone = (x, z) => volcanoField(x, z)[0]
