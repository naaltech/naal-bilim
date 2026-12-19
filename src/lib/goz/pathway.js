import * as T from "three"
import { ball, line, merge, v } from "./shapes"
export function pathway(add, meshes) {
  const globe = meshes.filter((m) => m.userData.view === "outer")
  for (const d of [-1, 1]) {
    const z = 41 * d
    for (const m of globe) {
      const { id, kind } = m.userData
      const copy = add(id, m.geometry.clone(), "globe", kind, true)
      copy.scale.setScalar(0.29)
      copy.position.set(102, 0, z)
    }
    const nerve = [
      [84, 0, z],
      [68, 0, z * 0.88],
      [46, 0, z * 0.34],
      [24, 0, 0],
    ]
    add(14, line(nerve, 4, 30), "path", 20)
    if (d === 1) add(40, ball(24, 0, 0, 8, 4, 7), "path", 61)
    add(41, ball(-34, 6, 16 * d, 9, 7, 6), "vision", 58)
    add(42, ball(-100, 9, 19 * d, 5, 6, 12), "vision", 50)
    for (const side of [-1, 1]) {
      const u = d * side
      const tract = [
        [-4, 5, u * 16],
        [-23, 6, u * 19],
        [-34, 6, u * 16],
      ]
      const retina = nerve.map(([x, , z], i) => [x, 4.1, z + (i === 3 ? 0 : side * d * 2)])
      const bundle = [...retina, ...tract, [-57, 8, u * 36], [-80, 9, u * 32], [-100, 9, u * 19]]
      const reflection = [
        ...retina,
        [-8, 5, u * 12],
        [-44, 4, 0],
        [-28, 3, u * 11],
        [28, 1, u * 13],
        [68, 1, u * 29],
        [101, 2, u * 32],
        [125, 3, z * side],
      ]
      for (const [name, path] of [
        ["vision", bundle],
        ["reflex", reflection],
      ]) {
        const hue = u > 0 ? 83 : 84
        add(40, line(path, 1.12, 80), name, hue, true)
        const spark = add(40, ball(0, 0, 0, 2.7), name, 90, true)
        spark.track = new T.CatmullRomCurve3(path.map((p) => v(...p)))
      }
      const fan = []
      for (const height of [-9, -5, 4, 8])
        fan.push(line([tract[2], [-57, height, u * 36], [-80, height, u * 32], [-100, 9, u * 19]], 0.52, 32))
      add(42, merge(fan), "vision", u > 0 ? 50 : 52, true)
    }
  }
  add(43, ball(-44, -7, 0, 10, 14, 11), "reflex", 59)
}
// Beyin atlasının korteksini ve beyinciğini isteğe bağlı olarak yükle.
export async function loadBrain(api) {
  const { anatomy } = await import("../beyin/model.js")
  const material = api.meshes[0].material
  const parts = await anatomy(new T.Scene(), material)
  for (const m of parts) {
    const g = m.geometry
    if (!["cortex", "cerebellum"].includes(m.userData.kind)) continue
    const count = g.attributes.position.count
    g.scale(-0.84, 0.84, 0.84).translate(-34, -18, 0)
    g.setAttribute("part", new T.BufferAttribute(new Float32Array(count).fill(99), 1))
    g.setAttribute(
      "pigment",
      new T.BufferAttribute(new Float32Array(count).fill(m.userData.kind === "cortex" ? 91 : 92), 1),
    )
    delete m.lobes
    m.userData = { view: "brain", decorative: true, id: 99 }
    api.scene.add(m)
    api.meshes.push(m)
  }
  api.refresh()
}
