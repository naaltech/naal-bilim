import * as T from "three"
import { ball, line, merge, ring, deform, v } from "./shapes"
const { sin, cos, PI } = Math
export function details(add, revolve) {
  const bands = [],
    radial = [],
    lens = [],
    capillaries = []
  for (let i = 0; i < 90; i++) {
    const a = (i * PI) / 45
    const p = (x, r) => [x, r * cos(a), -r * sin(a)]
    radial.push(line([p(62, 17), p(61.9, 25), p(60, 36)], 0.51, 5))
    if (i < 45)
      lens.push(
        line(
          Array.from({ length: 21 }, (_, j) => p(43 + 14.9 * cos((j * PI) / 20), 28.5 * sin((j * PI) / 20))),
          0.47,
          20,
        ),
      )
    if (i < 48) {
      const branch = Array.from({ length: 20 }, (_, j) => {
        const b = 0.77 + j * 0.118,
          angle = i * 0.65 + 0.09 * sin(j + i) + 0.014 * cos(j * 7)
        return [71.1 * cos(b), 71.1 * sin(b) * cos(angle), 71.1 * sin(b) * sin(angle)]
      })
      capillaries.push(line(branch, 0.37, 45))
    }
  }
  for (let r = 13; r < 17; r += 1) bands.push(ring(62.6, r, 0.57))
  add(18, merge(bands), "iris", 64)
  add(19, merge(radial), "iris", 53)
  add(2, merge(capillaries), "isolated", 18)
  add(22, merge(lens), "cut", 71)
  add(21, ball(43, 0, 0.18, 8.6, 17, 0.48), "cut", 70)
  const rim = Array.from({ length: 65 }, (_, j) => [
    43 + 15.6 * cos((j * PI) / 32),
    29.1 * sin((j * PI) / 32),
    0.55,
  ])
  add(20, line(rim, 0.59, 80), "cut", 72)
  const rings = []
  for (let i = 0; i < 6; i++)
    rings.push(
      line(
        rim.map(([x, y]) => [43 + (x - 43) * (0.61 + i * 0.065), y * (0.61 + i * 0.065), 0.27]),
        0.21,
        70,
      ),
    )
  add(22, merge(rings), "cut", 71)
  add(
    17,
    revolve([
      [58.8, 13],
      [56, 27],
      [55, 38],
      [48, 39],
      [49, 29],
      [55, 17],
      [58.8, 13],
    ]),
    "cut",
    73,
  )
  add(
    16,
    revolve([
      [61, 24],
      [62.5, 12],
      [63, 0],
      [79, 0],
      [74, 21],
      [65, 34],
      [59, 37],
      [61, 24],
    ]),
    "rooms",
    74,
  )
  const dots = []
  for (const d of [-1, 1])
    for (let i = 0; i < 12; i++) {
      const m = add(10, ball(0, 0, 0, 1.12), "flow", 76, true)
      m.flow = new T.CatmullRomCurve3(
        [
          [50, 36],
          [55, 19],
          [60, 7],
          [69, 6],
          [74, 14],
          [65, 33],
          [61, 37],
        ].map(([x, y]) => v(x, d * y, 2)),
      )
      m.phase = i / 12
      dots.push(m)
    }
  for (let i = 0; i < 36; i++) {
    const a = (i * PI) / 18
    add(
      7,
      line(
        [0, 0.5, 1].map((t) => [43 + 15.4 * cos(a + t * 0.1), 29 * sin(a + t * 0.1), 1.9]),
        0.29,
        3,
      ),
      "outline",
      55,
      true,
    )
  }
}
export function accommodate(meshes, near, old) {
  for (const m of meshes) {
    const { id, view } = m.userData
    if (view === "outline") {
      m.scale.x = 0.75 + old * 0.25
      m.scale.y = 1.11 - old * 0.11
      m.position.x = 43 * (1 - m.scale.x)
    }
    if (view !== "cut" || m.near === near) continue
    m.near = near
    if ([7, 20, 21, 22].includes(id)) {
      m.scale.set(0.75 + near * 0.25, 1.11 - near * 0.11, 1.11 - near * 0.11)
      m.position.x = 43 * (1 - m.scale.x)
    }
    if (id === 8 || id === 9 || id === 11)
      deform(m, (p) => {
        const r = Math.hypot(p.y, p.z)
        if (id === 11) {
          if (p.x < 26 || r > 44) return
          const f = (1 - near) * (1 - T.MathUtils.smoothstep(r, 29, 44))
          p.x = 43 + (p.x - 43) * (1 - 0.25 * f)
          p.y *= 1 + 0.11 * f
          p.z *= 1 + 0.11 * f
        } else {
          const slide = id === 8 ? 1 - T.MathUtils.smoothstep(r, 42, 60) : 1
          const q = 1 + (1 - near) * 0.11 * slide
          if (id === 9) p.x -= near * 2.35 * sin(PI * T.MathUtils.clamp((r - 27) / 14, 0, 1))
          p.y *= q
          p.z *= q
        }
      })
  }
}
export function optics(add) {
  // Aynı ağaç geometrisini nesne ve ters görüntü için kullan.
  const layers = [[], [], []]
  for (let j = 0; j < 8; j++) {
    const h = 26.5 - j * 4.95,
      w = 4 + j * 1.82
    layers[j % 2].push(new T.ConeGeometry(w, 15, 13).translate(0, h - 6, 0))
    for (let k = 0; k < 9; k++) {
      const a = (k * 2 * PI) / 9 + j * 0.52
      layers[1 - (j % 2)].push(
        line(
          [
            [0, h - 3, 0],
            [0.6 * w * cos(a), h - 10, 0.6 * w * sin(a)],
            [w * cos(a), h - 12, w * sin(a)],
          ],
          0.81,
          5,
        ),
      )
    }
  }
  layers[2].push(new T.CylinderGeometry(0.9, 2.2, 46).translate(0, -5, 0))
  for (const [i, l] of layers.entries()) {
    const g = merge(l)
    add(0, g, "tree", 80 + i, true)
    add(0, g.clone(), "image", 80 + i, true)
  }
  for (const sign of [-1, 1])
    for (const edge of [-1, 1])
      for (const far of [false, true]) {
        const m = add(0, new T.CylinderGeometry(1, 1, 1, 8), "beam", far ? 85 : sign > 0 ? 83 : 84, true)
        m.ray = { sign, edge, far }
      }
  for (const [i, type] of ["myopia", "hyperopia", "astigmatism"].entries()) {
    const g = new T.CylinderGeometry(1, 1, 1, 48, 32)
    g.rotateZ(PI / 2)
    deform({ geometry: g }, (p) => {
      p.y *= 34
      p.z *= 34
      p.x *=
        i === 0
          ? 2.4 + (5 * (p.y * p.y + p.z * p.z)) / 1156
          : 8 - (5 * (p.y * p.y + (i === 1 ? p.z * p.z : 0))) / 1156
    })
    add(0, g.translate(101, 0, 1), "glasses", 75, true).error = type
  }
}
export function rays(meshes, s) {
  const near = s.near / 100,
    X = 190 - 65 * near,
    H = s.elevation,
    mag = 0.32 + 0.26 * near
  const error = s.corrected ? "normal" : s.error
  for (const m of meshes) {
    const { view } = m.userData
    if (view === "tree") m.position.set(X, H, 3)
    if (view === "image") {
      // Eğri görüntü yüzeyi, ışın uçlarıyla aynı retina yayını izler.
      const g = m.geometry,
        p = g.attributes.position
      m.base ??= p.clone()
      for (let i = 0; i < p.count; i++) {
        const y = -mag * (H + m.base.getY(i))
        p.setXYZ(
          i,
          -Math.sqrt(62 ** 2 - y * y) - m.base.getX(i) * mag * 0.48,
          y,
          3 + m.base.getZ(i) * mag * 0.48,
        )
      }
      p.needsUpdate = true
      g.computeVertexNormals()
      g.computeBoundingSphere()
    }
    if (view !== "beam") continue
    const { sign, edge, far } = m.ray
    const y = H + sign * 28,
      end = -y * mag
    const surface = -Math.sqrt(62 ** 2 - end * end)
    const target = far
      ? surface - 22
      : error === "myopia" || error === "astigmatism"
        ? surface + 24
        : error === "hyperopia"
          ? surface - 22
          : surface
    const inY = edge * (19 - s.light * 0.14) * 0.76
    const cy = inY + ((y - inY) * 20) / (X - 60) + edge * 2.8
    const mid = inY + ((end - inY) * 30) / (61 - target) + edge * 1.8
    const out = end + ((end - mid) * (target - surface)) / (31 - target)
    const path = [
      [X, y],
      [84 - 0.0116 * cy * cy, cy],
      [61, inY],
      [31, mid],
    ]
    if (s.corrected && s.error !== "normal") {
      const k = s.error === "myopia" ? -1 : 1
      path.splice(1, 0, [101, cy + ((y - cy) * 17) / (X - 84) - edge * k * 2.6])
    }
    if (target > surface) path.push([target, end])
    path.push([surface, out])
    const g = merge(
      path.slice(1).map(([x, y], i) =>
        line(
          [
            [...path[i], 2.2],
            [x, y, 2.2],
          ],
          0.45,
          1,
        ),
      ),
    )
    if (target < surface) {
      const segs = [g]
      for (let j = 0; j < 6; j++)
        segs.push(
          line(
            [j, j + 0.55].map((n) => [surface - (22 * n) / 6, out + ((end - out) * n) / 6, 2.2]),
            0.32,
            1,
          ),
        )
      m.geometry.dispose()
      m.geometry = merge(segs)
    } else {
      m.geometry.dispose()
      m.geometry = g
    }
    const count = m.geometry.attributes.position.count
    for (const [name, n] of [
      ["part", 0],
      ["pigment", m.userData.kind],
    ])
      m.geometry.setAttribute(name, new T.BufferAttribute(new Float32Array(count).fill(n), 1))
  }
}
