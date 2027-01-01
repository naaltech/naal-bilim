// Fizik deneylerinin hesapları. Çizimden bağımsızdır, tests/fizik.test.mjs içinde denetlenir.
import { rad, clamp } from "./model.js"

export const g = 9.81

export const motion = (v0, a, t) => ({ x: v0 * t + (a * t * t) / 2, v: v0 + a * t })

export const resultant = (a, b, angle) => Math.hypot(a + b * Math.cos(angle * rad), b * Math.sin(angle * rad))

// Statik ve kinetik sürtünme katsayısı eşit alınır.
export function incline(angle, mu, mass) {
  const weight = mass * g,
    normal = weight * Math.cos(angle * rad),
    pull = weight * Math.sin(angle * rad),
    limit = mu * normal
  const moves = pull > limit + 1e-9
  return { weight, normal, pull, limit, moves, friction: moves ? limit : pull, a: moves ? (pull - limit) / mass : 0 }
}

// e = 1 tam esnek, e = 0 kenetlenen çarpışma.
export function collide(m1, v1, m2, v2, e) {
  const total = m1 + m2,
    center = (m1 * v1 + m2 * v2) / total
  return [center + (m2 * e * (v2 - v1)) / total, center + (m1 * e * (v1 - v2)) / total]
}

export const torque = (mass, distance) => mass * g * distance

// Özkütleler g/cm³ (kg/L), hacim L, kuvvetler N.
export function buoyancy(body, liquid, volume) {
  const part = Math.min(1, body / liquid)
  const weight = body * volume * g,
    lift = liquid * volume * part * g
  return { part, weight, lift, normal: Math.max(0, weight - lift), sinks: body > liquid + 1e-9 }
}

// Yatay boruda suyun dar kesitteki sürati ve iki kesit arasındaki basınç farkı (Pa).
export function narrow(speed, ratio) {
  const fast = speed / ratio,
    drop = 500 * (fast ** 2 - speed ** 2)
  return { fast, drop, height: drop / (1000 * g) }
}

// Su: [başlangıç °C, bitiş °C, öz ısı J/g°C ya da hâl değişim ısısı J/g]
export const phases = [
  { name: "Buz ısınıyor", from: -20, to: 0, c: 2.1 },
  { name: "Buz eriyor", from: 0, to: 0, l: 334 },
  { name: "Su ısınıyor", from: 0, to: 100, c: 4.18 },
  { name: "Su kaynıyor", from: 100, to: 100, l: 2260 },
  { name: "Su buharı ısınıyor", from: 100, to: 120, c: 2 },
].map((p) => ({ ...p, heat: p.l ?? p.c * (p.to - p.from) }))
export const fullHeat = phases.reduce((sum, p) => sum + p.heat, 0)
// −20 °C buzdan başlayarak gram başına verilen ısıya karşılık gelen durum.
export function heated(perGram) {
  let left = clamp(perGram, 0, fullHeat)
  for (let stage = 0; stage < phases.length; stage++) {
    const { from, to, heat } = phases[stage]
    if (left <= heat || stage === phases.length - 1)
      return { stage, part: left / heat, temperature: from + ((to - from) * left) / heat }
    left -= heat
  }
}

export const springPeriod = (mass, k) => 2 * Math.PI * Math.sqrt(mass / k)
export const pendulumPeriod = (length) => 2 * Math.PI * Math.sqrt(length / g)

export function circular(mass, speed, radius) {
  return { a: speed ** 2 / radius, force: (mass * speed ** 2) / radius, period: (2 * Math.PI * radius) / speed }
}

// choice: 0 yalnız R₁, 1 seri, 2 paralel
export function resistors(choice, volts, r1, r2) {
  const total = [r1, r1 + r2, (r1 * r2) / (r1 + r2)][choice]
  const current = volts / total
  const i1 = choice === 2 ? volts / r1 : current,
    i2 = [0, current, volts / r2][choice]
  return { total, current, i1, i2, u1: i1 * r1, u2: i2 * r2, power: volts * current }
}

// Mıknatıs bobinin ekseninde x metre uzaktayken bir sarımdan geçen akı (Wb).
export const flux = (x) => 5e-4 / (1 + (x / 0.035) ** 2) ** 1.5
export const fluxSlope = (x) => (-5e-4 * 3 * x) / 0.035 ** 2 / (1 + (x / 0.035) ** 2) ** 2.5
export const induced = (turns, x, speed) => -turns * fluxSlope(x) * speed

// out null ise ışık tam yansır. reflected kutuplanmamış ışığın yansıyan oranıdır.
export function refraction(angle, n1, n2) {
  const critical = n1 > n2 ? Math.asin(n2 / n1) / rad : null
  const sine = (n1 * Math.sin(angle * rad)) / n2
  if (sine >= 1) return { out: null, critical, reflected: 1 }
  const a = Math.cos(angle * rad),
    b = Math.sqrt(1 - sine ** 2)
  const s = ((n1 * a - n2 * b) / (n1 * a + n2 * b)) ** 2,
    p = ((n1 * b - n2 * a) / (n1 * b + n2 * a)) ** 2
  return { out: Math.asin(sine) / rad, critical, reflected: (s + p) / 2 }
}

// Dalga boyu nm, enerjiler eV.
export function photoelectric(wave, work) {
  const energy = 1239.84 / wave
  return { energy, kinetic: energy - work, ejects: energy > work, threshold: 1239.84 / work }
}
