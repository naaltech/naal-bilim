import * as T from "three"
import { v, radial, cos, sin, PI, tau, noise, blend, ease, mitochondrion } from "./shapes"

// Kesit düzlemi z=0. Kabuğun ön yarısı açık kalır, kesik kenarlar zarın kesitini gösterir.
function cup(body, skin, profile, color, outline) {
  const curve = new T.CatmullRomCurve3(profile.map(([x, y]) => v(x, y, 0)))
  const path = curve.getPoints(92)
  const at = (t, a, r = 0) => {
    const p = path[Math.round(t * 92)]
    const b = a * 0.5
    const radius = p.x + r + 0.52 * sin(5 * b + t * 8) + 0.35 * sin(9 * b + 3 * t)
    return v(radius * cos(b), p.y + 0.63 * sin(4 * b + 6 * t), -radius * sin(b))
  }
  body.surface(color, 92, 74, (t, a) => at(t, a), 118, 98, false)
  for (const a of [0, tau]) {
    const points = path.map((_, i) => at(i / 92, a))
    skin.thread(outline, points, 1.45, 128, 10)
    skin.thread(
      0xffb572,
      points.map((p) => p.add(v(0, 0, 1.22))),
      0.42,
      116,
      7,
    )
    for (let j = 0; j < 88; j++) skin.oval(outline, curvePoint(points, j / 88), 0.59, 0.54, 0.54, 0, 8)
  }
  function curvePoint(points, t) {
    return points[Math.round(t * (points.length - 1))].clone().add(v(0, 0, 0.34))
  }
}
export function synapse(tissue) {
  const end = tissue(9),
    skin = tissue(21),
    rand = noise(559)
  cup(
    end,
    skin,
    [
      [14, 71],
      [14, 55],
      [17, 45],
      [27, 37],
      [39, 30],
      [45, 21],
      [43, 14],
      [36, 9],
      [24, 6],
      [13, 5],
      [4, 5],
    ],
    0xf29a68,
    0xb95037,
  )
  cup(
    tissue(27),
    tissue(26),
    [
      [0.1, -17],
      [22, -17.5],
      [35, -20],
      [46, -25],
      [49, -32],
      [44, -40],
      [31, -46],
      [22, -55],
      [20, -64],
    ],
    0xec8b5b,
    0xaf3c2e,
  )
  for (const sign of [-1, 1]) {
    const seam = tissue(21, (mesh, { release }) => {
      const fusion = ease(release, 0.33, 0.43) * (1 - ease(release, 0.69, 0.85))
      mesh.scale.x = 1 - 0.96 * fusion
      mesh.position.x = sign * 4.15 * (1 - mesh.scale.x)
    })
    seam.thread(0xb95037, [v(0, 5, 0), v(sign * 4.3, 5, 0)], 1.45, 6, 11)
    seam.thread(0xffb572, [v(0, 5, 1.2), v(sign * 4.3, 5, 1.2)], 0.42, 6, 7)
  }
  for (let i = 0; i < 14; i++) {
    const x = (i - 6.5) * 1.92
    end.thread(
      i % 2 ? 0xc65737 : 0xffae6d,
      [v(x, 70, -4), v(x * 0.89, 51, -6), v(x * 1.33, 42, -8), v(x * 2.37, 35, -8), v(x * 2.9, 24, -8)],
      0.39,
      32,
      6,
    )
    tissue(27).thread(
      i % 2 ? 0xc95738 : 0xffb467,
      [v(x * 2.8, -28, -13), v(x * 2.28, -38, -14), v(x * 1.6, -51, -11), v(x * 1.33, -64, -8)],
      0.43,
      26,
      7,
    )
  }
  for (const side of [-1, 1]) {
    mitochondrion(tissue(12), v(side * 26, 26.4, -1), 3.62, -side * 0.77)
    const channel = tissue(24)
    for (const d of [-1, 1]) {
      const p = v(side * 14 + d * 2, 5, 0)
      channel.oval(0x448468, p, 1.54, 4.12, 2.76, 0.08, 16, 0.12)
    }
    for (let j = 0; j < 4; j++) {
      const ca = tissue(28, (mesh, { release }) => {
        const t = ease(release, 0.12 + j * 0.027, 0.26 + j * 0.027)
        mesh.position.set(side * (14 + sin(2 * j) * 3 * cos(PI * t)), -4 - 1.42 * j + t * (16 + j), 1.04)
      })
      ca.oval(0x7fbd33, v(), 0.94)
    }
  }
  function vesicle(p, r, active) {
    const shell = tissue(
      22,
      active
        ? (mesh, { release }) => {
            mesh.position.y = -8.4 * ease(release, 0.25, 0.41)
            mesh.scale.y = (1 - 0.21 * ease(release, 0.34, 0.43)) * (1 - 0.99 * ease(release, 0.65, 0.87))
            mesh.scale.x = mesh.scale.z = 1 - 0.99 * ease(release, 0.65, 0.87)
            mesh.position.y += p.y * (1 - mesh.scale.y) - 6 * ease(release, 0.65, 0.87)
          }
        : null,
    )
    shell.surface(
      0x47b3b9,
      20,
      28,
      (t, a) => {
        const angle = 0.5 * PI * t
        return radial(r * sin(angle), a, -r * cos(angle)).add(p)
      },
      r,
      4 * r,
    )
    const ring = Array.from({ length: 29 }, (_, j) => radial(r, (j * tau) / 28).add(p))
    shell.thread(0x287491, ring, 0.56, 35, 7)
    for (let j = 0; j < 10; j++) {
      const source = radial((0.2 + 0.56 * rand()) * r, j * 2.39, (rand() - 0.5) * r).add(p)
      const target = ((j % 5) - 2) * 14 + (j < 5 ? -1 : 1)
      const cargo = tissue(
        23,
        active
          ? (mesh, { release }) => {
              const out = ease(release, 0.38, 0.52)
              const travel = ease(release, 0.47 + j * 0.009, 0.78 + j * 0.009)
              const clear = ease(release, 0.88, 1)
              mesh.position.set(
                blend(source.x * (1 - out), target, travel) + sin(PI * travel) * sin(j) * 6,
                blend(source.y - 8.4 * ease(release, 0.25, 0.41), 1, out) -
                  (12.3 + 0.14 * Math.abs(target)) * travel,
                source.z * (1 - out) + cos(j) * sin(PI * travel) * 6 + 1.6 * travel,
              )
              mesh.scale.setScalar(1 - 0.99 * clear)
            }
          : null,
      )
      cargo.oval(0xffcf2f, active ? v() : source, 0.92, 0.92, 0.92, 0, 13)
    }
  }
  for (const [x, y, z, r] of [
    [-32, 16, -1, 4.8],
    [-18, 14, -3, 5.62],
    [-14, 26, -5, 4.15],
    [-4, 35, -4, 5.35],
    [9, 32, -4, 4.3],
    [17, 19, -3, 6.1],
    [29, 14, -5, 4.2],
    [2, 47, -5, 3.53],
  ])
    vesicle(v(x, y, z), r, false)
  vesicle(v(0, 19.6, 0), 7.32, true)
  const receptor = tissue(25)
  for (let i = -2; i <= 2; i++) {
    const x = i * 14,
      y = -17.6 - i * i * 0.51
    for (const d of [-1, 1]) {
      const p = v(x + d * 3.16, y + 5, 1.82)
      receptor.thread(
        0x46599a,
        [v(x + d * 1.98, y - 6, 1), v(x + d * 1.34, y, 1.26), p],
        (t) => 1.42 + 0.49 * cos(t * tau),
        15,
        13,
      )
      receptor.oval(0x6b68aa, p, 2.15, 2.48, 2.1, 0, 16, 0.14)
    }
  }
}
