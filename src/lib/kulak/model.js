import { builder, tube, ball, path, tau } from "./geometry"
import { exterior } from "./outer"
import { ossicles, labyrinth } from "./inner"
import { section, corti, equilibrium } from "./tissue"

export function anatomy(scene, material) {
  const meshes = []
  const add = builder(scene, material, meshes)
  exterior(add)
  ossicles(add)
  labyrinth(add)
  section(add)
  corti(add)
  equilibrium(add)
  for (let i = 0; i < 5; i++) {
    add(
      0,
      0x087f92,
      tube(
        path(24, (t) => [0, Math.cos(t * tau) * 8, Math.sin(t * tau) * 7]),
        0.49,
        32,
        6,
      ),
      { wave: i },
    )
  }
  // İletim işareti arkadaki sinir lifine geçtiğinde de okunabilsin.
  const marker = material.clone()
  marker.depthTest = false
  marker.depthWrite = false
  for (const [r, color] of [
    [2.44, 0xffffff],
    [1.87, 0xbc2613],
  ]) {
    const bead = add(0, color, ball(0, 0, 0, r), { pulse: true })
    bead.material = marker
    bead.renderOrder = r > 2 ? 1 : 2
  }
  return meshes
}
