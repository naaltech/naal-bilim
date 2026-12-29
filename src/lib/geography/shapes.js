import * as T from "three"

export function stroke(group, points, color, radius = 0.013) {
  const curve = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
  const tube = new T.Mesh(
    new T.TubeGeometry(curve, Math.max(24, 2 * points.length), radius, 8),
    new T.MeshBasicMaterial({ color }),
  )
  group.add(tube)
  return tube
}
export function arrow(group, points, color, radius = 0.034) {
  const tip = new T.Vector3(...points.at(-1))
  const axis = tip
    .clone()
    .sub(new T.Vector3(...points.at(-2)))
    .normalize()
  const length = radius * 6
  const base = tip.clone().addScaledVector(axis, -length)
  stroke(group, [...points.slice(0, -1), base.toArray()], color, radius)
  const head = new T.Mesh(new T.ConeGeometry(radius * 2.8, length, 24), new T.MeshBasicMaterial({ color }))
  head.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), axis)
  head.position.copy(tip).lerp(base, 0.5)
  group.add(head)
}
