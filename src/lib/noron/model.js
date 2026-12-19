import * as T from "three"
import { structure, v } from "./shapes"
import { neuron } from "./neuron"
import { myelin, membrane } from "./axon"
import { synapse } from "./synapse"
import { parts, sheathed } from "./data"

export function anatomy(scene, material) {
  const meshes = []
  for (const [view, draw] of [
    [0, neuron],
    [2, myelin],
    [3, membrane],
    [4, synapse],
  ]) {
    draw(structure(scene, material, meshes, view))
  }
  for (const m of meshes) m.finish()
  return meshes
}

const targets = {
  2: { 5: [55, 5, 10], 6: [45, 19, -8], 7: [0, 2, 14], 13: [86, 6, 0], 19: [0, 2, 16] },
  4: { 9: [0, 49, -12], 12: [-24, 25, 0] },
}
export function sampleTarget(mesh, id, aim) {
  if (mesh.userData.id !== id) return null
  const target = targets[mesh.userData.view]?.[id]
  return (target ? v(...target) : aim).sub(mesh.position)
}
export function visible(m, mode, focus, solo) {
  if (!mode && !sheathed && !focus && [6, 7, 15].includes(m.userData.id)) return false
  if (mode === 1 && !solo && (m.userData.distal || [5, 6, 7, 8, 9, 15].includes(m.userData.id))) return false
  if (solo && [6, 7, 14].includes(focus)) {
    const components = { 6: [6], 7: [7, 19], 14: [6, 14, 15] }
    return m.userData.view === 2 && components[focus].includes(m.userData.id)
  }
  if (solo && focus === 9) return m.userData.view === 4 && [9, 21, 22, 23, 24, 12].includes(m.userData.id)
  return m.userData.view === (mode === 1 ? 0 : mode) && (!solo || focus === m.userData.id)
}
export function destination(id, mode) {
  if (mode === 4 && [9, 12].includes(id)) return 4
  if (mode === 2 && [5, 6, 7, 13].includes(id)) return 2
  if (mode === 1 && id <= 4) return 1
  if (id >= 21) return 4
  if (id >= 16) return 3
  if (id >= 14) return 2
  if (id >= 10 || id === 3) return 1
  return 0
}
export function frame({ mode, focus, solo, meshes, center, dir, width, height, labels, small, y }) {
  if (solo) {
    const bounds = new T.Box3()
    for (const m of meshes) if (visible(m, mode, focus, true)) bounds.expandByObject(m)
    bounds.getCenter(center)
    const ext = bounds.getSize(v())
    dir.set([6, 7, 14].includes(focus) ? 0.78 : 0.15, 0.21, 1).normalize()
    return {
      size: Math.min((width * 0.79) / Math.max(ext.x, ext.z), (height * 0.71) / Math.max(ext.y, ext.z), 72),
      y,
    }
  }
  if (focus) {
    center.set(...(targets[mode]?.[focus] ?? parts[focus].xyz))
    const span =
      mode === 0
        ? [1, 5, 8].includes(focus)
          ? 101
          : 54
        : mode === 1
          ? 41
          : mode === 2
            ? 104
            : mode === 3
              ? 95
              : 71
    return { size: (Math.min(width, height) * 0.94) / span, y }
  }
  const span = [231, 56, 178, 156, 110][mode]
  const vertical = [148, 55, 99, 105, 149][mode]
  const inset = small || !labels ? 15 : Math.min(384, width * 0.38)
  return { size: Math.min((width - inset) / span, (height - (small && labels ? 213 : 18)) / vertical), y }
}
