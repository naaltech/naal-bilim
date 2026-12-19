import * as T from "three"

// Aynı kamerayla çizilen kabuk çekilirken mercek ve retina yerinde kalır.
export function transition(previous, mode, meshes, scale, from, dir) {
  if (previous === mode || previous > 1 || mode > 1) return null
  const cut = new T.Scene(),
    shell = new T.Scene()
  const turn = new T.Quaternion().setFromUnitVectors(from, dir)
  const rotation = new T.Quaternion(),
    direction = new T.Vector3()
  cut.scale.copy(scale)
  shell.scale.copy(scale)
  let opacity = 0
  for (const original of meshes) {
    const { view } = original.userData
    if (!["outer", "cut", "both"].includes(view)) continue
    const mesh = new T.Mesh(original.geometry, original.material)
    mesh.scale.copy(original.scale)
    mesh.position.copy(original.position)
    mesh.quaternion.copy(original.quaternion)
    if (view === "outer") shell.add(mesh)
    else cut.add(mesh)
  }
  return {
    duration: 880,
    step(t) {
      const orbit = T.MathUtils.smootherstep(t, 0, 1)
      direction.copy(from).applyQuaternion(rotation.identity().slerp(turn, orbit))
      const amount = T.MathUtils.smootherstep(t, 0.05, 0.86)
      opacity = mode === 1 ? amount : previous === 1 ? 1 - amount : 0
      shell.position.z = 14 * opacity * (1 - opacity)
      return { direction, zoom: 1, x: 0, y: 0 }
    },
    render(ink, camera) {
      ink.render(cut, camera, shell, opacity)
    },
  }
}
