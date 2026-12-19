import { v, radial, cos, sin, PI, tau, blend, ease, noise, mitochondrion } from "./shapes"

// Dalların tüm uçları kendi gövdelerinden türetilir. Yükseklik farkı arka yüzde de sürer.
export function neuron(tissue) {
  const rand = noise(8431)
  const center = v(-48, 15, 0)
  const pt = (x, y, z) => v(x, y, z).add(center)
  const dendrite = tissue(1),
    soma = tissue(2),
    nucleus = tissue(3)
  const stems = [
    [0.33, -0.18, 48],
    [1.09, 0.37, 43],
    [1.79, -0.28, 46],
    [2.48, 0.26, 51],
    [3.12, -0.25, 47],
    [3.69, 0.43, 56],
    [4.41, -0.1, 57],
    [5.03, -0.46, 51],
  ]
  const tips = tissue(8),
    bulbs = tissue(9)
  const distal = tissue(1, null, true)
  distal.mesh.userData.distal = true
  function twig(start, a, slope, len, r, depth, terminal = false) {
    const branch = terminal ? tips : distal
    const end = start.clone(),
      path = [start]
    for (let j = 1; j <= 5; j++) {
      a += (rand() - 0.5) * 0.53
      slope += (rand() - 0.5) * 0.32
      end.add(radial(len / 5, a, (slope * len) / 5))
      path.push(end.clone())
    }
    const color = terminal ? 0xd57744 : [0xba6539, 0xd7844b, 0xcb7740, 0xd08154][Math.floor(4 * rand())]
    branch.thread(
      color,
      path,
      (t) =>
        r * (1 + 0.057 * sin(t * 14)) * (1 - 0.44 * t + 0.17 * ease(t, 0.7, 1)) * (depth ? 1 : 1 - 0.78 * t),
      13,
      8,
    )
    if (depth) {
      const bend = 0.24 + rand() * 0.35
      twig(end, a + bend, slope + rand() * 0.51, len * (0.61 + rand() * 0.29), r * 0.69, depth - 1, terminal)
      twig(
        end,
        a - bend * 1.21,
        slope - rand() * 0.52,
        len * (0.59 + rand() * 0.26),
        r * 0.63,
        depth - 1,
        terminal,
      )
    } else if (terminal) {
      bulbs.oval(0xbf5139, end, 1.84, 1.38, 1.42, a, 16, 0.15)
      bulbs.oval(0xef9855, end.clone().add(v(0, 0, 0.35)), 1.55, 1.1, 1.15, a)
    } else {
      const index = 1 + Math.floor(rand() * 3)
      const base = path[index],
        spine = base.clone().add(radial(1 + rand(), a + (rand() < 0.5 ? 1.36 : -1.36), rand() - 0.5))
      branch.thread(0xbd6133, [base, spine], 0.15, 3, 5)
      branch.oval(0xbf6334, spine, 0.29, 0.25, 0.29, a, 7)
    }
  }
  for (const [a, slope, length] of stems) {
    const at = (r, da = 0) => radial(r, a + da, blend(-3.8, r * slope, ease(r, 11, 26))).add(center)
    const root = at(24)
    dendrite.thread(
      0xd0804a,
      [at(7), at(13), at(18, (rand() - 0.5) * 0.18), root],
      (t, a) => 1.56 + 4.3 * (1 - t) ** 2 + 0.12 * sin(a * 5 + t * 7),
      24,
      26,
    )
    dendrite.oval(0xd0804a, root, 1.92, 1.92, 1.92, a, 16)
    for (const sign of [-1, 1]) twig(root, a + sign * 0.45, slope, (length - 19) * 0.34, 1.26, 4)
  }
  const shape = (a) =>
    15 + 0.77 * sin(3 * a + 0.7) + 0.53 * cos(5 * a) + stems.reduce((r, [b]) => r + 3.5 * powLobe(a - b), 0)
  function powLobe(a) {
    return Math.pow(0.5 + 0.5 * cos(a), 58)
  }
  const edge = (a) => radial(shape(a) * sin(1.23), a, 12.93 * cos(1.23) + 0.32 * sin(a * 5) * sin(1.23))
  soma.surface(
    0xcd7746,
    48,
    160,
    (t, a) => {
      const angle = t * (PI - 1.23) + 1.23
      return radial(shape(a) * sin(angle), a, 12.93 * cos(angle) + 0.32 * sin(a * 5) * sin(angle)).add(center)
    },
    42,
    99,
  )
  // Oyuk sitoplazma, hücre zarının kesilen kenarına kadar uzanır.
  soma.surface(
    0xffc788,
    26,
    160,
    (t, a) => {
      const p = edge(a).multiplyScalar(t)
      p.z = 3 + 0.92 * t + 0.41 * sin(a * 5) * t * t + 0.1 * sin(13 * a) * t
      return p.add(center)
    },
    17,
    74,
  )
  const border = Array.from({ length: 97 }, (_, i) => edge((i * tau) / 96).add(center))
  soma.thread(0xb65330, border, 0.43, 160, 7)
  soma.thread(
    0xffbc77,
    border.map((p) => p.add(v(0, 0, 0.29))),
    0.19,
    160,
    6,
  )
  const nc = pt(-1, 0.2, 4.3)
  nucleus.oval(0x734169, nc, 7.53, 7.13, 5.24, 0.1, 68, 0.042)
  nucleus.oval(0xc18fc1, nc.clone().add(v(0, 0, 0.57)), 7.21, 6.97, 5.13, 0.1, 64, 0.034)
  tissue(10).oval(0x592952, pt(-1.95, 0.53, 9.32), 2.64, 2.35, 1.63, -0.2, 36, 0.08)
  for (let i = 0; i < 91; i++) {
    const a = rand() * tau,
      r = 2.1 + rand() * 4.6
    const p = radial(r, a, 0.62 + 5.13 * Math.sqrt(1 - (r * r) / 50)).add(nc)
    nucleus.oval(i % 3 ? 0x95659b : 0xf6c0d0, p, 0.09 + rand() * 0.16, 0.115, 0.15, a, 7)
  }
  for (const a of [0.64, 1.5, 2.52, 3.06, 3.93, 4.72, 5.25]) {
    const nissl = tissue(11)
    for (let j = 0; j < 4; j++) {
      const r = 9 + j * 0.8
      const slice = (t) => radial(r + 0.31 * sin(2 * t + j), a + t * 0.186, 4.13 + 0.09 * t).add(center)
      nissl.thread(j % 2 ? 0x53528a : 0x745b8d, [-1, -0.5, 0, 0.5, 1].map(slice), 0.24, 14, 7)
      for (let k = 0; k < 6; k++)
        nissl.oval(0x3a4562, slice(rand() * 2 - 1).add(v(0, 0, 0.22)), 0.143, 0.147, 0.13, 0, 7)
    }
  }
  for (const [a, r] of [
    [0.19, 9.2],
    [1.97, 11],
    [3.48, 12.5],
    [4.33, 10.75],
    [5.64, 11.1],
  ]) {
    mitochondrion(tissue(12), radial(r, a, 4.14).add(center), 0.97, a + 1.75)
  }
  const fibers = tissue(13)
  for (let j = 0; j < 14; j++) {
    const sign = j % 2 ? 1 : -1
    const r = 7.6 + rand() * 5.65
    const path = [pt(-10, sign * (7 + rand() * 2), 3)]
    for (let k = 0; k <= 18; k++) {
      const a = sign * blend(2.36, 0.36, k / 18)
      path.push(radial(r + sin(3 * a + j) * 0.44, a, 4.24 + rand() * 0.17).add(center))
    }
    path.push(pt(15, sign * 2, 3), pt(20, 0, 1.86), pt(26, -1.8, 1.3))
    fibers.thread(j % 2 ? 0xcc6231 : 0xf39743, path, 0.102, 45, 5)
  }
  const speckle = noise(901)
  for (let i = 0; i < 325; i++) {
    const a = speckle() * tau,
      r = 7.74 + speckle() * (shape(a) * 0.88 - 7.74)
    const p = radial(r, a, 4.17 + 0.15 * sin(a * 5)).add(center)
    const size = 0.043 + 0.115 * speckle()
    soma.oval(i % 3 ? 0xdc8b42 : 0xffda94, p, size * 1.6, size, size, a, 7)
  }
  tissue(4).thread(
    0xe98f4b,
    [pt(8, 0, -4), pt(16, -0.18, -1), pt(21, -0.68, 0), pt(26, -1.8, 0)],
    (t) => 1.95 + 5.9 * (1 - t) ** 2,
    26,
    32,
  )
  axon(tissue)
  const fork = v(65, -17, 0)
  for (const [a, z, l] of [
    [0.95, 0.22, 14],
    [0.19, -0.55, 15],
    [-0.4, 0.26, 14],
    [-1.13, -0.22, 13],
  ]) {
    twig(fork, a, z, l, 1.3, 3, true)
  }
}

export function axonPoint(t) {
  return v(-22 + 87 * t, 13.2 - 30.2 * t + 3.3 * sin(t * tau), -9 * sin(t * tau))
}
function axon(tissue) {
  const path = (a, b) => Array.from({ length: 13 }, (_, i) => axonPoint(blend(a, b, i / 12)))
  tissue(5).thread(0xe79a4d, path(-0.02, 1.01), 1.92, 92, 26)
  for (let j = 0; j < 4; j++) {
    const a = 0.1 + j * 0.224,
      b = a + 0.182
    const wrap = tissue(6)
    const coat = (t, u) => 2 + 2.39 * Math.pow(sin(t * PI), 0.37) + 0.14 * sin(6 * u + 2 * t) * sin(PI * t)
    wrap.thread(0x75bada, path(a, b), coat, 42, 38)
    for (const t of [a + 0.004, b - 0.004]) wrap.thread(0x427aa6, path(t - 0.003, t + 0.003), 2.91, 4, 20)
    const p = axonPoint((a + b) / 2)
    const angle = -0.39 + 0.22 * cos(tau * (a + b) * 0.5)
    tissue(15).oval(0x625487, p.clone().add(v(0, 1.72, 3.6)), 3.56, 1.56, 1.02, angle, 24, 0.14)
    if (j < 3) tissue(7).thread(0xc66638, path(b, a + 0.224), 2.04, 9, 24)
  }
}
