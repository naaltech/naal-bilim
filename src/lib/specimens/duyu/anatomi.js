import { readAtlas } from "../hareket/atlas.js"

export const brain = await readAtlas(new URL("./merkez.bin", import.meta.url))

// BodyParts3D, milimetre. Okuyucu yüksekliği 850 mm çevresinde saklar.
export function field(c, scale, origin, parent) {
  const group = c.group(parent)
  group.scale.setScalar(scale)
  group.position.set(-origin[0] * scale, (850 - origin[1]) * scale, -origin[2] * scale)
  function point([x, y, z]) {
    return [x, y - 850, z]
  }
  function part(id, src, key, color, where = () => true) {
    for (const { geometry, center } of src.get(key))
      if (where(center)) c.mesh(id, geometry, color, group)
  }
  function tube(id, pts, r, color) {
    return c.tube(id, pts.map(point), r, color, group)
  }
  function ball(id, p, r, color, rot) {
    return c.ball(id, point(p), r, color, rot, group)
  }
  function world(p) {
    return p.map((a, i) => (a - origin[i]) * scale)
  }
  return { group, part, tube, ball, world, pin: (id, p) => c.pin(id, world(p)) }
}
export const levels = [
  [1465, 63],
  [1444, 62],
  [1427, 63],
  [1413, 65],
  [1399, 63],
  [1385, 60],
  [1369, 55],
  [1353, 50],
  [1333, 43],
  [1311, 34],
  [1287, 26],
  [1260, 22],
  [1232, 23],
  [1204, 25],
  [1177, 31],
  [1149, 37],
  [1121, 45],
  [1094, 53],
  [1065, 60],
  [1035, 65],
  [1004, 67],
]
export function spinal(a, id, color) {
  a.tube(
    id,
    levels.map(([y, z]) => [0, y, z]),
    [6, 6, 8, 7, 6, 6, 6, 7, 7.8, 5, 1.2],
    color,
  )
}
