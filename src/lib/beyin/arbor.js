// Hayat ağacı: beyinciğin orta kesitinde ak maddenin dallanması. Gövde dördüncü
// karıncığın arkasındaki çekirdekten çıkar, her ana dal bir lopçuğa gider ve kabuğa
// yaklaştıkça incelen yan dallara ayrılır. Lopçuk düzeni şematiktir.
// Noktalar kesit düzlemindedir: x arkaya, y yukarı.
const outline = [
  [27.8, -53.1], [42.4, -50.9], [47.6, -49.1], [54.7, -44.6], [59.2, -40.3], [67.5, -37.5], [70.9, -34.4],
  [72.1, -30.4], [72.1, -27.4], [70.1, -21.6], [63.3, -12.8], [56.7, -7.4], [43.4, -1.6], [37.1, -1.6],
  [32.8, -3.9], [25.8, -9.9], [23.2, -14.1], [23.2, -17.1], [24.3, -19], [26.6, -20], [33.1, -19.7],
  [34.7, -20.6], [35.5, -23.1], [34, -25.1], [29.6, -27], [21.3, -26], [17, -23.7], [15.8, -23.7],
  [14.6, -24.9], [14.1, -28.4], [15.5, -32.3], [17, -32.3], [19.8, -30.5], [22.8, -30.3], [27.7, -32.4],
  [28.2, -34.9], [23.2, -38.9], [21.2, -41.9], [20.9, -47.2], [21.9, -49.7], [23.8, -51.9],
]
const trunks = [
  // Orta hatta ponsa uzanmaz, dördüncü karıncığın tavanında küt biter.
  [[29.5, -28.9], [35, -29], [42, -29], [50, -28]],
  [[41, -30], [43.5, -24], [42.5, -17]],
  [[43, -28], [40, -35], [36.5, -40.5]],
]
const branches = [
  [[42.8, -20], [35, -16.2], [26.5, -14.5]],
  [[42.6, -18], [38, -12], [32.5, -7.5]],
  [[42.5, -18], [43, -11], [42, -4.8]],
  [[44, -25], [49.5, -17], [53, -8.8]],
  [[46, -28], [55, -21], [61.5, -14.8]],
  [[48, -28.2], [59, -25.4], [68, -22.4]],
  [[48, -28.2], [60, -29.8], [69, -31.4]],
  [[42, -29.5], [52, -34], [60.5, -37]],
  [[41, -32], [47, -38.5], [50, -44.5]],
  [[40, -35], [40.5, -42], [39, -48.6]],
  [[37.5, -38.5], [32.5, -44], [26.5, -50]],
  [[38.5, -37], [31.5, -38.2], [24.5, -42.2]],
]
const lerp = (a, b, t) => a + (b - a) * t
const distance = ([a, b], [c, d]) => Math.hypot(a - c, b - d)
// Üç noktadan geçen yumuşak yay.
function curve([a, m, b], count = 24) {
  const c = [0, 1].map((k) => 2 * m[k] - (a[k] + b[k]) / 2)
  return Array.from({ length: count + 1 }, (_, i) => {
    const t = i / count
    return [0, 1].map((k) => lerp(lerp(a[k], c[k], t), lerp(c[k], b[k], t), t))
  })
}
function inside([x, y], margin) {
  let within = false
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [ax, ay] = outline[i],
      [bx, by] = outline[j]
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) within = !within
    const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)))
    if (Math.hypot(x - lerp(ax, bx, t), y - lerp(ay, by, t)) < margin) return false
  }
  return within
}

// Her dal, [x, y, yarıçap] düğümlerinden oluşur.
export function arbor() {
  const limbs = []
  const add = (points, from, to) => {
    const limb = { points, from, to }
    limbs.push(limb)
    return limb
  }
  for (const [i, t] of trunks.entries()) {
    const points = t.length === 4 ? [...curve(t.slice(0, 3)), t[3]] : curve(t)
    add(points, i ? 2.3 : 1.7, i ? 1.3 : 2.3)
  }
  const main = branches.map((b) => add(curve(b), 1.35, 0.42))
  function sprout(parent, spots, angle, longest, gap, from, to) {
    const made = []
    const { points } = parent
    for (const [i, spot] of spots.entries())
      for (const side of [1, -1]) {
        // Karşılıklı dallar aynı noktadan çıkmasın.
        const at = Math.round((spot + (side > 0 ? 0 : 0.05)) * (points.length - 1))
        const p = points[at],
          q = points[at + 1] ?? p,
          o = points[at - 1]
        const heading = Math.atan2(q[1] - o[1], q[0] - o[0])
        const start = heading + side * angle * (1 + 0.12 * Math.sin(i * 2.3 + p[0]))
        const others = limbs.filter((l) => l !== parent)
        for (let length = longest; length >= 1.5; length -= 0.35) {
          const end = start - side * 0.35
          const mid = [p[0] + Math.cos(start) * length * 0.5, p[1] + Math.sin(start) * length * 0.5]
          const tip = [mid[0] + Math.cos(end) * length * 0.5, mid[1] + Math.sin(end) * length * 0.5]
          const path = curve([p, mid, tip], 10)
          const free = path.slice(3).every((x) => inside(x, 1.25) && others.every((l) => l.points.every((y) => distance(x, y) > gap)))
          if (!free) continue
          made.push(add(path, from, to))
          break
        }
      }
    return made
  }
  const twigs = main.flatMap((b) => sprout(b, [0.34, 0.48, 0.62, 0.75, 0.87], 0.8, 8, 1.7, 0.68, 0.3))
  for (const t of twigs) if (distance(t.points[0], t.points.at(-1)) > 3) sprout(t, [0.45, 0.72], 0.75, 2.8, 1.05, 0.4, 0.22)
  return limbs.map(({ points, from, to }) =>
    points.map(([x, y], i) => [x, y, lerp(from, to, i / (points.length - 1))]),
  )
}
