import * as T from "three"
import { ball, line, merge, deform } from "./shapes"
const { cos, sin, PI, sqrt } = Math
export function orbit(add) {
  // Dört düz kas, iki eğik kas ve yüzeyler boyunca uzanan lifler.
  for (let k = 0; k < 6; k++) {
    const a = [0, PI, PI / 2, -PI / 2][k],
      fibers = []
    for (let j = -6; j <= 6; j++) {
      const d = j * 2.08,
        r = 79 - (d * d) / 155
      const path =
        k < 4
          ? [
              [-132, 15, -5],
              [-91, 43, d * 0.6],
              [-46, r * 0.92, d * 0.94],
              [0, r, d],
              [35, 68 - (d * d) / 138, d],
            ].map(([x, y, z]) => [x, y * cos(a) - z * sin(a), z * cos(a) + y * sin(a)])
          : k === 4
            ? [
                [-120, 28, -20],
                [5, 75, -47 + d * 0.4],
                [48, 65, -41 + d * 0.35],
                [22, 80, d],
                [-26, 65, 40 + d * 0.65],
              ]
            : [
                [51, -62, -42 + d * 0.65],
                [30, -79, d],
                [0, -70, 43 + d],
                [-30, -35, 61 + d * 0.4],
              ]
      fibers.push(line(path, 1.52, 38))
    }
    add(29 + k, merge(fibers), "muscles", 62 + (k % 3))
  }
  // Kemik çukurunun medial duvarı, tavanı ve tabanı. Dış duvarı açık bırak.
  const socket = new T.PlaneGeometry(1, 1, 80, 36)
  const pos = socket.attributes.position
  function wall(a, t) {
    const edge = 1 + 0.042 * Math.cos(4 * a + 0.4)
    const z = (23 + 87 * t) * sin(a) * edge
    const y = (21 + 78 * t) * cos(a) * edge
    const x = -143 + 178 * t - 13 * Math.sin(a) * t + 4 * Math.cos(3 * a) * t
    const bow = 1 + 0.32 * Math.sin(t * PI)
    return [x, y * bow, z * bow]
  }
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(i, ...wall(-PI * 1.17 + (pos.getX(i) + 0.5) * PI * 1.39, pos.getY(i) + 0.5))
  }
  socket.computeVertexNormals()
  const rim = line(
    Array.from({ length: 97 }, (_, i) => wall((i * PI) / 48, 1)),
    5,
    128,
    12,
  )
  const lips = [-PI * 1.17, PI * 0.22].map((a) =>
    line(
      Array.from({ length: 20 }, (_, i) => wall(a, i / 19)),
      2.6,
      24,
    ),
  )
  add(38, merge([socket, rim, ...lips]), "socket", 65)
  const lobes = []
  for (let j = 0; j < 22; j++)
    lobes.push(ball(42 + 6 * sin(j), 64 + 8 * cos(j * 2), 47 + 13 * sin(j * 0.4), 6, 6, 7))
  add(37, merge(lobes), "lids", 66)
  for (const side of [1, -1]) {
    const lid = new T.PlaneGeometry(2, 1, 78, 28),
      p = lid.attributes.position
    const edge = (u, t = 0) => {
      const z = 75 * u,
        reach = sqrt(Math.max(0, 1 - u * u))
      const y = side * reach * ((side > 0 ? 32 : 25) * (1 - t) + 81 * t)
      return [sqrt(Math.max(0, 86 ** 2 - z * z - y * y)) + 2, y, z]
    }
    for (let i = 0; i < p.count; i++) p.setXYZ(i, ...edge(p.getX(i), p.getY(i) + 0.5))
    lid.computeVertexNormals()
    add(35, lid, "lids", 67)
    const lashes = []
    for (let j = -24; j <= 24; j++) {
      const [x, y, z] = edge(j / 25),
        dy = side * (8 + 2 * sin(j))
      lashes.push(
        line(
          [
            [x, y, z],
            [x + 7, y + dy * 0.2, z + j * 0.13],
            [x + 11, y + dy, z + j * 0.21],
          ],
          0.62,
          7,
        ),
      )
    }
    add(36, merge(lashes), "lids", 55)
  }
  const film = add(39, new T.SphereGeometry(85, 54, 30, -0.52, 1.04, 1.18, 0.77).rotateY(Math.PI), "lids", 68)
  const uniforms = film.material.uniforms
  film.material = film.material.clone()
  film.material.uniforms = uniforms
  film.material.transparent = true
  film.material.depthWrite = false
}
export function pose(meshes, x, y, blink) {
  const rot = new T.Quaternion().setFromEuler(new T.Euler(0, -x * 0.32, y * 0.31))
  for (const m of meshes) {
    const { view, id } = m.userData
    if (view === "outer") m.quaternion.copy(rot)
    if (view === "muscles" && m.gaze !== x + "," + y) {
      m.gaze = x + "," + y
      deform(m, (p) => {
        p.lerp(p.clone().applyQuaternion(rot), T.MathUtils.smoothstep(p.x, -90, 39))
      })
    }
    if (view === "lids" && (id === 35 || id === 36) && m.blink !== blink) {
      m.blink = blink
      deform(m, (p) => {
        const r = p.length()
        p.y *= 1 - blink * (1 - T.MathUtils.smoothstep(Math.abs(p.y), 31, 79))
        p.x = sqrtSafe(r * r - p.y * p.y - p.z * p.z)
      })
    }
    if (id === 39) {
      m.scale.y = 0.02 + 0.98 * (1 - blink)
      m.material.uniforms.film.value = blink
    }
  }
}
function sqrtSafe(n) {
  return sqrt(Math.max(0, n))
}
