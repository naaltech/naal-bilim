import * as T from "three"
const { PI, sin, cos, pow } = Math
const bone = 0xffecc7,
  skin = 0xecb08a,
  tendon = 0xf5ddbd

// Değişken yarıçaplı kesitler, kas karnından ince tendona geçiş ve uzun kemiklerin uçları.
function outline(samples) {
  return (t) => {
    const x = t * (samples.length - 1),
      i = Math.min(samples.length - 2, Math.floor(x))
    const s = 0.5 - 0.5 * cos(PI * (x - i))
    return samples[i] * (1 - s) + samples[i + 1] * s
  }
}
function muscle({ tube }, id, points, r, color) {
  const radius = (t) => r * pow(sin(PI * t), 0.65) + 0.16
  const line = tube(id, points, radius, color, 56, 24)
  const { normals, binormals } = line.computeFrenetFrames(30, false)
  for (let j = 0; j < 30; j++) {
    const pts = normals.map((normal, i) => {
      const t = i / 30,
        a = j * ((2 * PI) / 30) + 0.24 * sin(t * 4) + 0.024 * sin(t * 11 + j)
      return line
        .getPointAt(t)
        .addScaledVector(normal, radius(t) * cos(a))
        .addScaledVector(binormals[i], radius(t) * sin(a))
        .toArray()
    })
    tube(id, pts, (t) => 0.06 + 0.23 * sin(PI * t), [0x9f392f, 0xe56b58, 0xf7a47e, 0xcd4937][j % 4], 34, 6)
  }
}
export function leg(pen) {
  const { tube, oval, layer } = pen
  layer(3)
  // Uyluk ve diz eklemi.
  tube(
    0,
    [
      [116, 7, -2],
      [147, 6, -2],
      [179, 4, -2],
    ],
    outline([7, 5, 4, 4, 5, 9]),
    bone,
    43,
    26,
  )
  for (const z of [-5, 4]) oval(0, [179, 4, z], [8, 8, 4.6], bone)
  muscle(
    pen,
    20,
    [
      [112, 0, 0],
      [139, -5, 0],
      [166, -5, 0],
      [179, -2, 0],
    ],
    6.7,
    0xb64634,
  )
  muscle(
    pen,
    20,
    [
      [113, -6, 2],
      [140, -10, 2],
      [162, -8, 3],
      [174, -4, 3],
    ],
    4.8,
    0xd4664c,
  )
  muscle(
    pen,
    19,
    [
      [111, 14, -3],
      [134, 20, -2],
      [162, 19, -2],
      [186, 11, -2],
    ],
    9,
    0xdb5043,
  )
  muscle(
    pen,
    19,
    [
      [108, 13, 4],
      [134, 16, 5],
      [161, 15, 5],
      [185, 11, 3],
    ],
    7.3,
    0xd74837,
  )
  muscle(
    pen,
    19,
    [
      [113, 8, 6],
      [137, 9, 8],
      [165, 8, 7],
      [183, 10, 3],
    ],
    5.7,
    0xcd4533,
  )
  for (let i = -4; i <= 4; i++) {
    tube(
      19,
      [
        [160, 16 + i * 0.45, 9],
        [174, 14 + i * 0.5, 7],
        [184, 11 + i * 0.3, 4],
        [188, 7, i * 0.8],
      ],
      0.54,
      tendon,
    )
    tube(
      20,
      [
        [161, -10 + i * 0.3, 5],
        [172, -6, 5],
        [177, -4, i * 0.94],
      ],
      0.49,
      tendon,
    )
  }
  oval(22, [188, 6, 0], [3.5, 6.1, 5.6], bone, 0.27)
  // Kas iğciğindeki sinir ucu liflerin çevresini sarar.
  oval(18, [145, 20, 13], [8, 2.7, 2.4], 0xf6c161)
  tube(
    18,
    Array.from({ length: 145 }, (_, i) => {
      const angle = (i * PI) / 9
      return [140 + (i * 10) / 144, 20 + 2.58 * sin(angle), 13 + 2.51 * cos(angle)]
    }),
    0.46,
    0x176bbf,
    170,
    7,
  )
  layer(3, "shin")
  tube(
    0,
    [
      [180, 3, 0],
      [180, -14, 0],
      [177, -32, 0],
      [180, -56, 0],
      [181, -68, 0],
    ],
    outline([6, 10, 10.5, 11.6, 10.9, 9, 7, 5.5, 5.6, 5.4, 3.6]),
    skin,
    68,
    30,
  )
  tube(
    0,
    [
      [183, -9, 6],
      [185, -22, 6],
      [182, -48, 4],
      [184, -63, 3],
    ],
    (t) => 0.25 + 1.3 * sin(PI * t),
    0xf5c49a,
  )
  oval(0, [181, -61, 4], [3.4, 4, 2.4], 0xe7ac84)
  oval(0, [181, -68, 0], [6.9, 6.5, 6.4], skin)
  tube(
    0,
    [
      [181, -65, 0],
      [188, -67, 0],
      [195, -70, 0],
      [202, -70, 0],
    ],
    (t) => [6 + t * 1.7, 6.3 - t * 2.7],
    skin,
    27,
    22,
  )
  for (let j = 0; j < 5; j++) {
    const z = 6 - j * 2.95
    oval(0, [203 - j * 0.44, -70, z], [5.6 - j * 0.28, 2.8 - j * 0.22, 2 - j * 0.085], skin)
    oval(0, [206 - j * 0.72, -68 + j * 0.18, z], [1.55, 0.73, 1.13], 0xf9d2b6)
  }
  for (let k = -2; k <= 2; k++)
    tube(
      0,
      [
        [184, -64, k * 1.2],
        [190, -63, k * 1.9],
        [200, -66.6, k * 2.4],
      ],
      0.33,
      0xe6a178,
    )
  layer(3, "ligament")
  for (let j = -5; j <= 5; j++)
    tube(
      21,
      [
        [189, 4, j * 0.75],
        [189.7, 0, j * 0.77],
        [188.5, -7, j * 0.64],
        [187, -12, j * 0.57],
      ],
      1.12,
      tendon,
    )
  layer(3, "hammer")
  tube(
    0,
    [
      [207, -1, 0],
      [215, 32, 0],
      [221, 51, 0],
    ],
    (t) => 1.08 + t * 0.69,
    0x9f6544,
    23,
    16,
  )
  tube(
    0,
    [
      [207, -2, 0],
      [209, 6, 0],
    ],
    2.15,
    0x595464,
  )
  tube(
    0,
    [
      [196, -3, 0],
      [215, -3, 0],
    ],
    outline([2.4, 3.1, 4.4, 4, 3, 3, 4]),
    0x454452,
    30,
    20,
  )
  oval(0, [196, -3, 0], [2.1, 3, 3], 0x7e302a)
  oval(0, [215, -3, 0], [1.2, 4, 4], 0x474154)
}

export function arm(pen) {
  const { layer, tube, oval } = pen
  layer(4)
  tube(
    0,
    [
      [139, 52, -2],
      [139, 22, -2],
      [139, -6, -2],
    ],
    outline([8, 6, 4, 4, 5, 8]),
    bone,
    46,
    26,
  )
  oval(0, [139, -6, 0], [8, 8, 9], bone)
  muscle(
    pen,
    25,
    [
      [133, 54, 0],
      [128, 34, 0],
      [130, 8, 0],
      [134, -10, 0],
    ],
    7.5,
    0xb83a2d,
  )
  muscle(
    pen,
    24,
    [
      [144, 54, 1],
      [149, 33, 3],
      [149, 11, 5],
      [143, -3, 4],
    ],
    7.7,
    0xce4531,
  )
  muscle(
    pen,
    24,
    [
      [139, 54, 3],
      [142, 33, 7],
      [143, 13, 8],
      [144, -3, 6],
    ],
    5.6,
    0xec5b45,
  )
  for (let i = -4; i <= 4; i++)
    tube(
      24,
      [
        [145 + i * 0.52, 14, 10],
        [145 + i * 0.42, 1, 7],
        [148, -6, i * 0.8],
      ],
      0.56,
      tendon,
    )
  layer(4, "forearm")
  tube(
    0,
    [
      [139, -6, 0],
      [152, -7, 0],
      [165, -8, 0],
      [186, -9, 0],
    ],
    outline([7, 9.8, 10.2, 9.7, 8, 6.4, 5.8, 5.3]),
    skin,
    52,
    30,
  )
  oval(0, [139, -7, 0], [8.6, 8, 8.8], skin)
  tube(
    0,
    [
      [180, -9, 0],
      [193, -10, 0],
      [202, -11, 0],
    ],
    (t) => [5.2 + 1.5 * sin(PI * t), 4.4 + 1.8 * sin(PI * t)],
    skin,
    32,
    22,
  )
  oval(0, [196, -10, 0], [10, 6.4, 7.2], skin, -0.09)
  // Parmaklar, eklem kıvrımları ve tırnaklar.
  for (let i = 0; i < 4; i++) {
    const z = 5.3 - i * 3.6,
      x = 225 - [0, -0.4, 3.5, 8.5][i],
      y = -23 + i * 3.55
    tube(
      0,
      [
        [200, -10, z * 0.85],
        [208, -12 + i * 1.52, z],
        [x - 6, y + 4, z * 1.14],
        [x, y, z * 1.27],
      ],
      (t) => 2.39 - 0.48 * t,
      skin,
      32,
      14,
    )
    oval(0, [x, y, z * 1.27], [2, 1.91, 1.93], skin)
    oval(0, [x - 0.66, y + 1.97, z * 1.27], [2.5, 0.58, 1.38], 0xfcd2bc, -0.68)
    for (let j = 0; j < 2; j++)
      tube(
        0,
        [
          [x - 6 - j, y + 6 + j * 0.55, z * 1.14 - 1.2],
          [x - 5 - j, y + 5.8 + j * 0.55, z * 1.14],
          [x - 5 - j, y + 5.3 + j * 0.55, z * 1.14 + 1.5],
        ],
        0.11,
        0xb87958,
        8,
        5,
      )
    tube(
      0,
      [
        [174, -3, z * 0.45],
        [184, -4, z * 0.55],
        [198, -5, z * 0.74],
        [205, -9, z],
      ],
      0.41,
      0xf2c6a2,
    )
  }
  tube(
    0,
    [
      [191, -10, 4],
      [199, -13, 7],
      [204, -17, 9],
      [212, -19, 10],
    ],
    (t) => 4 - 1.36 * t,
    skin,
    26,
    16,
  )
  oval(0, [212, -19, 10], [3, 2.59, 2.46], skin, -0.21)
  oval(0, [212, -18.7, 12], [2.2, 1.62, 0.71], 0xfbd1b7, -0.21)
  for (let i = -1; i <= 1; i++)
    tube(
      23,
      [
        [221, -20, 9],
        [224 + i, -21, 9],
        [225 + i, -23, 8.7],
      ],
      0.49,
      0x12438f,
    )
  oval(23, [225, -23.5, 8.6], [1.68, 1.47, 1.4], 0x2078c8)
  // Sıcak bakır yüzey ve tabanındaki ısıtıcı halka.
  layer(4)
  for (const [y, r, h, c] of [
    [-33, 19, 7, 0x693b35],
    [-30, 17, 2, 0xff4f24],
    [-27, 18, 4, 0xba6034],
    [-25, 18.4, 1, 0xe68043],
  ]) {
    pen.paint(0, new T.CylinderGeometry(r, r, h, 60).translate(225, y, 0), c)
  }
  for (let i = -1; i <= 1; i++)
    tube(
      0,
      Array.from({ length: 14 }, (_, k) => [235 + 5 * i + 1.08 * sin(k * 0.57), -20 + k, 1]),
      (t) => 0.73 * sin(PI * t),
      0xe7633e,
    )
}
