export const rad = Math.PI / 180
export const clamp = (n, a, b) => Math.max(a, Math.min(n, b))
// Cisim yerden height metre yukarıdan atılır. rise, tepe noktasına çıkış süresidir.
export function flight(speed, angle, height = 0) {
  const vx = speed * Math.cos(angle * rad),
    vy = speed * Math.sin(angle * rad),
    g = 9.81
  const duration = (vy + Math.sqrt(vy * vy + 2 * g * height)) / g
  return {
    duration,
    rise: vy / g,
    range: vx * duration,
    peak: height + (vy * vy) / (2 * g),
    at: (t) => [vx * t, height + t * (vy - (g * t) / 2)],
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
    // |z| > 2 olan nokta kaçar. Renk geçişi kesintisiz olsun diye kaçış
    // |z| > 256 iken sayılır; n + 1 − log₂(log₂|z|) bu eşikten bağımsızdır.
    // −1 yalnızca kaçışı gözlenmeyen noktalara ayrılmıştır.
    if (r > 65536) return Math.max(0, i + 1 - Math.log2(Math.log2(r) / 2))
  }
  return -1
}

// Görünüm merkezindeki c₀ noktasının yörüngesi (Z₀ = 0, Zₙ₊₁ = Zₙ² + c₀).
// Her değer iki 32 bitlik sayıya (yüksek ve düşük parça) bölünür; böylece
// ekran kartı 64 bitlik değeri yaklaşık olarak geri kurabilir.
// Dizi kaçışta (|Z| > 2) ya da adım sınırında biter.
export function orbit(x, y, limit) {
  const data = new Float32Array(4 * (limit + 2))
  let a = 0,
    b = 0,
    count = 1
  const put = (n) => {
    const ah = Math.fround(a),
      bh = Math.fround(b)
    data.set([ah, bh, a - ah, b - bh], 4 * n)
  }
  for (; count <= limit + 1; count++) {
    const next = a * a - b * b + x
    b = 2 * a * b + y
    a = next
    put(count)
    if (a * a + b * b > 4) {
      count++
      break
    }
  }
  return { data, count: Math.min(count, limit + 2) }
}

// Bir noktanın en çok kaç adım izleneceği. Tarama da çizim de bu sınırı kullanır.
export const ceiling = 20000

// Görünümü seyrek bir ızgarayla tarar. Derinlere inildikçe en erken kaçan
// nokta bile binlerce adım sürebilir; sabit bir sınır bütün ekranı kümenin
// içiymiş gibi boyar. Sınır bu yüzden görünüme göre seçilir.
export function survey(x, y, zoom, columns = 16, rows = 10) {
  const floor = 100 + Math.ceil(Math.log2(Math.max(1, zoom))) * 24
  const size = 3.8 / zoom / columns,
    found = []
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < columns; i++) {
      const a = escape(x + (i + 0.5 - columns / 2) * size, y + (rows / 2 - j - 0.5) * size * (448 / 720) * (columns / rows), ceiling)
      if (a >= 0) found.push(a)
    }
  found.sort((p, q) => p - q)
  const inside = found.length === 0
  // Örneklerin %99'u kaçana kadar izlenir; yanlışlıkla koyu kalan alan %1–2'yi geçmez.
  const late = found[Math.min(found.length - 1, Math.floor(found.length * 0.99))]
  return {
    limit: inside ? floor : Math.min(ceiling, Math.max(floor, Math.ceil(late * 1.25 + 500))),
    inside,
    flat: found.length === columns * rows && found.at(-1) - found[0] < 1.5,
  }
}

// Kaçış sayısını paletteki konuma çevirir. İlk 64 adımda logaritmik, sonra
// doğrusal ilerler: derinde binlerce adım süren pikseller de ayrı renk alır,
// renkler görünümden bağımsız olduğu için kaydırınca ya da yaklaşınca zıplamaz.
export function hue(a) {
  return a < 64 ? 1.48 * Math.log2(1 + a) : 1.48 * (Math.log2(65) + (a - 64) / (65 * Math.LN2))
}
