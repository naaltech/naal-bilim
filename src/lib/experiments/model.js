export const rad = Math.PI / 180
export const clamp = (n, a, b) => Math.max(a, Math.min(n, b))
export function flight(speed, angle) {
  const vx = speed * Math.cos(angle * rad),
    vy = speed * Math.sin(angle * rad),
    g = 9.81
  const duration = (2 * vy) / g
  return {
    duration,
    range: vx * duration,
    peak: (vy * vy) / (2 * g),
    at: (t) => [vx * t, t * (vy - (g * t) / 2)],
  }
}

export function optics(distance, focus, choice) {
  const f = choice % 2 ? -focus : focus
  const d = (distance * f) / (distance - f)
  return { f, d, m: -d / distance }
}

export function intensity(delta, wave) {
  return Math.cos((Math.PI * delta) / wave) ** 2
}

// Her uca en çok bir tel bağlanır. Pilin artı ucundan başlayıp seri yolu izle.
export function circuit(wires, volts, resistance) {
  let pin = 0,
    lamp = false,
    resistor = false
  const seen = new Set()
  const active = new Set()
  while (!seen.has(pin)) {
    seen.add(pin)
    const wire = wires.find((w) => w.includes(pin))
    if (!wire) break
    active.add(wire)
    const to = wire.find((p) => p !== pin)
    if (to === 1) {
      const total = (lamp ? 10 : 0) + (resistor ? resistance : 0)
      const current = total ? volts / total : 0
      return { active, short: !total, current, power: lamp ? 10 * current ** 2 : 0 }
    }
    if (to >= 4) lamp = true
    else resistor = true
    pin = to ^ 1
  }
  return { active: new Set(), short: false, current: 0, power: 0 }
}

export function field(charges, x, y) {
  let ex = 0,
    ey = 0
  for (const [cx, cy, q] of charges) {
    const a = x - cx,
      b = y - cy
    const r = Math.max(1, Math.hypot(a, b))
    ex += (q * a) / r ** 3
    ey += (q * b) / r ** 3
  }
  return [ex, ey]
}

export const sectionIndex = (degrees) => (degrees === 0 ? 0 : degrees < 45 ? 1 : degrees === 45 ? 2 : 3)
// z² = x² + y² ve z cos α − x sin α = h düzleminin ortak noktaları.
export function conic(degrees, t, h = 0.38) {
  const a = degrees * rad
  const z = h / (Math.cos(a) - Math.sin(a) * Math.cos(t))
  return [z * Math.cos(t), z * Math.sin(t), z]
}

export function escape(x, y, limit) {
  // Ana kardiyoid ve ikinci periyodun dairesi içindeki noktalar kaçmaz.
  const q = (x - 0.25) ** 2 + y * y
  if (q * (q + x - 0.25) <= 0.25 * y * y || (x + 1) ** 2 + y * y <= 0.0625) return -1
  let a = 0,
    b = 0
  for (let i = 0; i < limit; i++) {
    const next = a * a - b * b + x
    b = 2 * a * b + y
    a = next
    const r = a * a + b * b
    // −1 yalnızca kaçışı gözlenmeyen noktalara ayrılmıştır.
    if (r > 4) return Math.max(0, i + 1 - Math.log2(Math.log2(r) / 2))
  }
  return -1
}
