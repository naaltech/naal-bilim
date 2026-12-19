import * as T from "three"
import { parts } from "./data"
function mode(name, center, eye, left, right, labelWidth, labelHeight, hideSlider = false) {
  const rows = (ids) => ids.map((_, i) => 0.13 + (0.66 * i) / (ids.length - 1))
  return {
    name,
    center,
    eye,
    left,
    right,
    labelWidth,
    labelHeight,
    rows: [rows(left), rows(right)],
    hideSlider,
    compact: [left.slice(0, 4), right.slice(0, 4)],
  }
}
export const modes = [
  mode("Omurilik", [0, 0, -45], [0.12, -1, 0.85], [1, 2, 9, 13, 12], [6, 8, 7, 10, 11], 127, 70),
  mode("Enine kesit", [0, 0, -3], [0, 0, 1], [4, 1, 3, 2, 5], [6, 8, 9, 7], 120, 45, true),
  mode("Zarlar", [0, 0, -45], [0.02, -1, 0.38], [13, 14, 12], [10, 11], 56, 66),
  mode("Diz refleksi", [106, -9, 0], [0, 0, 1], [15, 17, 16, 7], [18, 19, 21, 20], 160, 82, true),
  mode("El çekme", [102, 6, 0], [0.005, 0.26, 1], [15, 17, 16, 7], [25, 24, 23], 153, 66, true),
]
modes[0].rows[1] = [0.12, 0.27, 0.42, 0.64, 0.8]
modes[3].rows[1] = [0.08, 0.24, 0.48, 0.71]
modes[4].rows[1] = [0.13, 0.43, 0.74]
modes[0].compact = [
  [1, 2, 9],
  [6, 8, 7],
]
modes[1].compact = [
  [4, 1, 5],
  [6, 8, 7],
]
modes[3].compact = [
  [15, 17, 16],
  [18, 19, 21],
]
modes[4].compact = [
  [15, 17, 16],
  [25, 24, 23],
]
for (const view of modes) {
  const rows = (ids) => ids.map((_, i) => 0.31 + (0.43 * i) / (ids.length - 1))
  view.compactRows = view.compact.map(rows)
}
modes[3].compactRows[1] = [0.36, 0.56, 0.76]
modes[4].compactRows[1] = [0.36, 0.56, 0.76]
export const mobile = [
  [
    [1, 2, 8],
    [9, 13, 7],
  ],
  [
    [4, 3, 6],
    [2, 5, 7],
  ],
  [
    [10, 13],
    [12, 14, 11],
  ],
  [
    [15, 18, 19],
    [16, 20, 21],
  ],
  [
    [15, 24],
    [16, 17, 23],
  ],
]
export function visible(m, mode, focus, solo) {
  const { view, id, motion } = m.userData
  if (solo && focus >= 6 && focus <= 9) return view === "slice" && id === focus
  if (solo && !(focus === id || (focus === 2 && [4, 5].includes(id)))) return false
  if (mode === 0 || mode === 2) return view === "full" && (mode === 0 || id < 6 || id > 9)
  if (view === "slice") return true
  if (mode === 1) return view === "left"
  return view === mode && !motion.startsWith("pulse")
}
export function destination(id, mode) {
  if (id <= 9) return mode === 2 && id >= 6 ? 1 : mode
  if (id <= 14) return mode === 0 ? 0 : 2
  if (id <= 17) return mode === 4 ? 4 : 3
  return id >= 23 && id <= 25 ? 4 : 3
}
export function frame({ mode, focus, solo, center, dir, meshes, width, height, small, labels, y, split }) {
  if (solo) {
    const b = new T.Box3()
    for (const m of meshes) if (visible(m, mode, focus, true)) b.expandByObject(m)
    const size = b.getSize(new T.Vector3())
    b.getCenter(center)
    dir.set(0.16, -0.32, 1).normalize()
    if (([0, 2].includes(mode) && focus >= 10) || focus === 3) dir.set(0.16, -1, 0.56).normalize()
    return {
      size: Math.min(
        (width * 0.81) / (size.x + size.z * 0.19),
        (height * 0.77) / (size.z + size.y * 0.83),
        27,
      ),
      y,
    }
  }
  if (focus) {
    const target = new T.Vector3(...parts[focus].xyz)
    if (mode >= 3 && focus <= 5) target.x = Math.abs(target.x)
    if (mode === 4 && focus === 17) target.x = 17
    if (mode === 0 && focus === 9) target.x = -104
    if (mode === 0 && focus >= 6 && focus <= 9) target.z = -21
    center.copy(target)
    if (focus <= 5) dir.set(0.03, -0.15, 1).normalize()
    if (focus >= 10 && focus <= 14) dir.set(target.x / 63, -1, 0.27).normalize()
    const close = [3, 15, 16, 17, 18, 21, 22, 23, 26].includes(focus)
    return { size: Math.min(width, height) / (close ? 61 : focus >= 10 && focus <= 14 ? 118 : 103), y }
  }
  const gap = small || !labels || split ? 22 : width > 1150 ? 445 : width < 761 ? 348 : 371
  const margin = small ? (split ? 161 : labels ? 206 : 108) : split ? 89 : 32
  const span = split ? (mode === 2 ? 205 : 245) : [268, 257, 135, 322, 312][mode]
  return {
    size: Math.min((width - gap) / span, (height - margin) / [144, 110, 141, 164, 128][mode]),
    y: split ? y - 24 : y,
  }
}
