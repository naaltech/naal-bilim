import * as T from "three"
import { arm, leg } from "./limbs"
const { sin, cos, PI } = Math
const blue = 0x116ac0,
  red = 0xc3261c,
  green = 0x259555
const tracks = { 3: [], 4: [] }

function neuron({ tube, oval }, id, center, color, r) {
  const [x, y, z] = center
  oval(id, center, [r, r * 0.95, r * 0.72], color)
  oval(id, [x - 0.1, y + 0.17, z + r * 0.64], [r * 0.38, r * 0.38, r * 0.19], 0x702843)
  for (let i = 0; i < 7; i++) {
    const a = (i * 2 * PI) / 7 + 0.23
    const point = (l, b = 0) => [x + l * r * cos(a + b), y + l * r * sin(a + b), z + 0.35 * sin(a * l)]
    const fork = point(1.53, 0.15)
    tube(
      id,
      [center, point(0.92), fork, point(2.2, 0.06), point(2.68, 0.21)],
      (t) => 0.74 * (1 - t) + 0.08,
      color,
      16,
      7,
    )
    tube(id, [fork, point(1.98, 0.28), point(2.31, 0.49)], (t) => 0.25 * (1 - t) + 0.09, color, 10, 5)
  }
}

export function reflexes(pen) {
  const { layer, oval, tube } = pen
  leg(pen)
  arm(pen)
  for (const mode of [3, 4]) {
    const knee = mode === 3
    let pulse = 0
    function route(id, pts, col, t0, t1, joint = "", radius = 1.02) {
      layer(mode, joint)
      const curve = tube(id, pts, radius, col, Math.max(24, pts.length * 8), 11)
      const tag = "pulse" + pulse++
      tracks[mode].push({ curve, tag, t0, t1 })
      layer(mode, tag)
      oval(0, [0, 0, 0], [2.29, 2.29, 2.29], 0xffde09)
      layer(mode)
    }
    layer(mode)
    neuron(pen, 16, [17, -13, 4], red, 2.95)
    neuron(pen, 17, [knee ? 11 : 17, 4, 4], green, 2.28)
    oval(15, [66, 27, 4], [3.3, 3, 2.48], blue)
    oval(15, [66, 27, 6.12], [1.18, 1.18, 0.55], 0x293367)
    tube(
      15,
      [
        [66, 27, 4],
        [65, 25, 4],
        [63, 23, 4.5],
      ],
      0.8,
      blue,
    )
    const joint = [139, -5, 14]
    if (!knee)
      route(
        15,
        [[225, -23.4, 9], [217, -17, 12], [204, -8, 14], [187, -7, 14], [162, -3, 14], joint],
        blue,
        1,
        1.48,
        "forearm",
      )
    const first = knee
      ? [
          [145, 20, 16],
          [137, 22, 16],
          [121, 17, 14],
          [113, 9, 11],
        ]
      : [joint, [129, 3, 13], [119, 5, 10]]
    route(
      15,
      [
        ...first,
        [106, 3, 3],
        [89, 3, 2],
        [73, 16, 3],
        [63, 23, 4.5],
        [50, 30, 2],
        [35, 30, 2],
        [26, 25, 3],
        [18, 15, 4],
      ],
      blue,
      knee ? 1 : 1.48,
      2,
    )
    route(
      15,
      knee
        ? [
            [18, 15, 4],
            [21, 9, 4],
            [22, 0, 4],
            [20, -5, 4],
            [18, -9.8, 4],
          ]
        : [
            [18, 15, 4],
            [17, 11, 4],
            [17, 6.7, 4],
          ],
      blue,
      2,
      knee ? 2.82 : 2.34,
    )
    if (knee) {
      route(
        15,
        [
          [18, 15, 4],
          [15, 12, 4],
          [12, 7, 4],
        ],
        blue,
        2,
        2.35,
      )
      neuron(pen, 26, [9, -10, 4], 0x913957, 2.41)
      route(
        17,
        [
          [11, 4, 4],
          [10, 1, 4],
          [9, -6.8, 4],
        ],
        green,
        2.35,
        2.91,
      )
      tube(
        17,
        [
          [6.8, -6.8, 4],
          [11.2, -6.8, 4],
        ],
        0.75,
        green,
      )
      tube(
        26,
        [
          [9, -10, 4],
          [18, -24, 4],
          [34, -34, 3],
          [53, -32, 3],
          [74, -21, 3],
          [90, -5, 3],
          [105, -4, 4],
          [125, -11, 11],
          [146, -11, 11],
        ],
        0.89,
        0x973a56,
        84,
        10,
      )
    } else
      route(
        17,
        [
          [17, 4, 4],
          [15, -1, 4],
          [16, -6, 4],
          [17, -9.8, 4],
        ],
        green,
        2.34,
        2.87,
      )
    const motor = knee
      ? [
          [117, 2, 12],
          [136, 9, 15],
          [155, 10, 15],
        ]
      : [
          [119, 10, 12],
          [133, 20, 15],
          [145, 28, 15],
        ]
    route(
      16,
      [
        [17, -13, 4],
        [23, -22, 4],
        [34, -29, 3],
        [50, -28, 3],
        [64, -23, 3],
        [77, -12, 3],
        [91, -1.6, 3],
        [104, -1.6, 4],
        ...motor,
      ],
      red,
      3,
      4,
    )
    const [x, y, z] = motor.at(-1)
    for (let i = -2; i <= 2; i++) {
      const end = [x + 4 + 0.3 * i, y + i * 1.5, z - 3.8]
      tube(16, [motor.at(-1), [x + 3, y + i, z], end], 0.46, red)
      oval(16, end, [0.92, 0.72, 0.7], red)
    }
    for (const [a, b] of knee
      ? [
          [17, -10],
          [19, -10],
          [12, 7],
        ]
      : [[17, 7]])
      oval(15, [a, b, 4], [1.08, 1, 1], blue)
  }
}
const clamp = (t) => Math.min(1, Math.max(0, t))
const ease = (t) => T.MathUtils.smootherstep(t, 0, 1)
function turn(m, x, y, a) {
  m.rotation.z = a
  m.position.set(x - x * cos(a) + y * sin(a), y - x * sin(a) - y * cos(a), 0)
}
export function pose(meshes, mode, t) {
  const flex = ease((t - 4) * 1.8)
  const tracksNow = tracks[mode]
  for (const mesh of meshes) {
    const { view, motion, id } = mesh.userData
    if (view !== mode) continue
    // Kısalan kasın karnı kalınlaşır. Tendonun eklemdeki ucu yerini korur.
    if (id === 19 || id === 24) {
      const thick = 1 + 0.105 * flex
      const short = 1 - 0.065 * flex
      const quad = id === 19
      mesh.scale.set(quad ? short : thick, quad ? thick : short, thick)
      mesh.position.set((quad ? 188 : 147) * (1 - mesh.scale.x), (quad ? 8 : -3) * (1 - mesh.scale.y), 0)
    }
    switch (motion) {
      case "shin":
        turn(mesh, 180, 3, 0.74 * flex)
        break
      case "ligament":
        turn(mesh, 189, 4, 0.59 * flex)
        break
      case "forearm":
        turn(mesh, 139, -5, 0.67 * flex)
        break
      case "hammer":
        turn(mesh, 221, 51, -0.083 * ease(t * 2.6) + 0.52 * ease((t - 0.4) * 1.8))
        break
      default:
        if (motion.startsWith("pulse")) {
          const { curve, t0, t1 } = tracksNow.find((track) => track.tag === motion)
          mesh.visible = t >= t0 && t < t1
          if (mesh.visible) curve.getPointAt(clamp((t - t0) / (t1 - t0)), mesh.position)
        }
    }
  }
  const u = meshes[0].material.uniforms
  u.stimulated.value =
    t === 0
      ? -1
      : t < 1
        ? mode === 3
          ? 18
          : 23
        : t < 2
          ? 15
          : t < 3
            ? 17
            : t < 4
              ? 16
              : mode === 3
                ? 19
                : 24
  u.flex.value = flex
}
