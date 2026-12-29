import { rad, sunLatitudes } from "./science.js"
const { cos, sin, exp, hypot, abs, max, min, PI } = Math
export const bell = (x) => exp(-x * x)
export function noon(mode, lat) {
  const altitude = 90 - abs(lat - sunLatitudes[mode])
  return { altitude, length: 1 / Math.tan(altitude * rad) }
}
// Üstten bakıldığında +x sağa, +z aşağıya yönelir.
export function spiral(high, hemisphere, start, t) {
  const sign = high ? 1 : -1
  const theta = start + sign * hemisphere * t * 1.64
  const r = 1.5 + sign * 1.9 * (t - 0.5)
  return [r * cos(theta), 0.24, r * sin(theta)]
}
export function breezeNight(night) {
  const side = night ? -1 : 1
  return { rising: side * 1.98, sinking: -side * 1.98 }
}
export const depths = [6, 15]
export const station = 12
export const speeds = [6, 3.5]
export function arrivals(mode) {
  return speeds.map((speed) => hypot(depths[mode], station) / speed)
}
export const arrivalText = (seconds) => seconds.toFixed(3).replace(".", ",")
export const arrivedCount = (times, elapsed) => times.filter((t) => elapsed >= t).length
export function fold(x, z) {
  return 0.66 * cos((PI * (x + 1.35 + 0.11 * sin(z * 1.7))) / 2.7)
}
export const trench = -1.05
export const slab = (x) => (x < trench ? -0.37 - 0.35 * bell((x - trench) / 0.26) : -0.72 - 0.68 * (x - trench))
export const seaFloor = (mode, x, z) => {
  const rough = 0.033 * sin(11 * x + 2 * sin(z * 4)) + 0.02 * sin(18 * z + 9 * x)
  if (mode === 1) return -0.46 + 0.67 * bell(x / 0.88) - 0.23 * bell(x / 0.15) + rough
  return (
    -0.37 -
    0.35 * bell((x - trench) / 0.26) +
    (0.62 * (1 + Math.tanh(3 * (x + 0.31)))) / 2 +
    1.07 * bell((x - 1.17) / 0.52) * (0.86 + 0.17 * cos(4 * z)) +
    0.09 * sin(z * 5) * bell((x - 1.17) / 0.52) +
    rough
  )
}

// Aynı kaya yatağını buz örtüsüyle ve buz çekildikten sonra örnekle.
export function trough(x, z) {
  const d = abs(x - 0.24 * sin(1.3 * z))
  const side = 1 - bell((d / 1.64) ** 2)
  const noise =
    0.16 * sin(3 * x + sin(5 * z)) +
    0.11 * sin(8 * z + 4 * x) +
    0.05 * cos(12 * x - 9 * z) +
    0.024 * sin(26 * x + 22 * z)
  const base = 0.185 * (2.5 - z)
  const rubble =
    0.125 * bell((d - 0.94) / 0.16) * (0.72 + 0.25 * sin(z * 26 + x * 12) + 0.1 * cos(62 * x - z * 17))
  const bed = base + side * (1.83 + noise) + rubble
  const ice = base + 0.78 - 0.29 * max(0, z + 0.6) - 0.58 * (d / 1.2) ** 2 - 0.12 * max(0, z - 1) ** 2
  return { bed, ice, rubble, side }
}
export const hollow = (x, z) => hypot((x + 0.86) / 1.12, (z + 0.52) / 0.98)
export function limestone(x, z) {
  const bowl = 0.84 * bell(hollow(x, z) * 1.47)
  const grooves =
    (0.081 + 0.056 * sin(4 * x - 2 * z)) *
    (0.5 + 0.5 * cos(15 * x + 1.65 * sin(2 * z) + 0.48 * sin(7 * z + x) + 1.78 * sin(3 * x))) ** 3
  return 1.58 - bowl + 0.062 * cos(5 * x) * cos(4 * z) + 0.018 * sin(13 * x + 11 * z) - grooves
}
export const floor = -1.46
export function ceiling(x, z) {
  const radius = (x / 2.83) ** 2 + (z / 2.13) ** 2
  return (
    floor +
    max(0, 1 - radius ** 2) *
      (1.95 + 0.16 * sin(4 * x + z) + 0.09 * cos(9 * x + 5 * z) + 0.043 * sin(26 * x - 8 * z))
  )
}

// Ön plandaki üç damlataş çifti, boyları ve köklerin kayaya gömülme payı.
export const anchorDepth = 0.08
export const caveZ = -0.34
const span = ceiling(1.5, caveZ) - floor
export const deposits = [
  { x: -1.34, upper: 1.15, lower: 0.51, upperRadius: 0.21, lowerRadius: 0.17 },
  { x: 0.19, upper: 0.49, lower: 1.06, upperRadius: 0.12, lowerRadius: 0.23 },
  { x: 1.5, upper: span * 0.61, lower: span * 0.68, upperRadius: 0.29, lowerRadius: 0.28 },
]
export const spitZ = (x) => 0.58 - 0.19 * cos(x * 1.6) + 0.04 * sin(6 * x)
export const bridgeX = (z) => 0.32 + 0.13 * sin(2.6 * z)
export function coast(mode, x, z) {
  const headlands = 1.91 * bell((abs(x) - 2.68) / 0.78)
  const land = -1.02 - z + 0.12 * cos(2 * x) + 0.05 * sin(7 * x) + (mode === 2 ? 0 : headlands)
  let sand,
    island = -5
  if (mode === 2) {
    island = 0.79 - hypot(x - 0.35, (z - 1.32) * 1.27)
    sand = min(0.19 + 0.045 * cos(z * 4) - abs(x - bridgeX(z)), 1.36 - z, z + 1.45)
  } else sand = min(0.156 + 0.025 * cos(x * 3) - abs(z - spitZ(x)), x + 2.66, (mode === 0 ? 0.55 : 2.69) - x)
  const shore = max(land, sand, island)
  const rough = 0.05 * sin(x * 7 + z * 3) + 0.027 * cos(z * 12 - x * 4) + 0.014 * sin(z * 21 + x * 24)
  const h = max(
    0,
    Math.tanh(land * 2) * (0.52 + rough + 0.12 * cos(4 * x + z)),
    Math.tanh(island * 2) * (0.98 + rough),
    sand * 0.75,
  )
  return [h, shore, 1 - Math.min(1, max(land, island, 0) * 2.85)]
}
