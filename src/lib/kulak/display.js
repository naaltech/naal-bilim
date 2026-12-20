import * as T from "three"
import { axisGanglion, leftVestibule, profile } from "./channels.js"
import { parts } from "./data.js"

const view = (name, center, eye, width, height, left, right) => {
  const rows = (arr) => arr.map((_, i) => (arr.length === 1 ? 0.5 : 0.14 + (0.72 * i) / (arr.length - 1)))
  return {
    name,
    center,
    eye,
    width,
    height,
    left,
    right,
    labelWidth: width * 0.47,
    labelHeight: height * 0.45,
    rows: [rows(left), rows(right)],
    hideSlider: true,
  }
}
const overview = view("Kesit", [-5, 0, 0], [-0.12, 0.1, 1], 269, 161, [18, 1, 2, 3], [11, 10, 9, 15])
overview.hideSlider = false
const cells = view("Korti organı", [-5, -3, -15], [0.09, 0.105, 1], 165, 107, [25, 26, 28], [29, 27, 30, 24])
const section = view("Korti organı", [-4, 0, -13], [0.21, 0.17, 1], 175, 131, [21, 30, 28], [31, 22, 24, 23])
const inner = view("Denge", [59, 24, 1], [-0.19, 0.76, 1], 128, 87, [11, 12, 13], [16, 14])
const cup = view("Denge", [0, 1, -8], [0.14, 0.13, 1], 103, 105, [32, 34], [35])
const stones = view("Denge", [0, -6, -8], [0.14, 0.13, 1], 110, 94, [33, 34], [35])
const shell = view("Salyangoz", [67, -8, 4], [-0.28, 0.34, 1], 115, 84, [7, 8, 9], [10])
const axis = view("Salyangoz", [2, 13, 0], [0.045, 0.08, 1], 77, 57, [38, 39, 10], [21, 22, 23])
const ducts = view("Salyangoz", [2, 13, 0], [0.45, 0.49, 1], 77, 62, [21], [22, 23])
ducts.preferLabelSide = true
const cochlea = { axis, ducts, shell }
const axisLabels = [
  [38, 21, 22],
  [39, 10, 23],
]
export const modes = [
  overview,
  view("Kemikçikler", [10, 3, 2], [-0.72, 0.12, 1], 61, 51, [4, 3], [5, 6, 7, 8]),
  view("Sesin yolu", [-8, 0, 0], [-0.09, 0.09, 1], 274, 156, [1, 2, 3], [6, 10, 9]),
  axis,
  cells,
  inner,
]
export const mobile = [
  [
    [1, 4, 11],
    [2, 15, 9],
  ],
  [
    [4, 5, 6],
    [3, 7, 8],
  ],
  [
    [1, 4, 10],
    [2, 3, 9],
  ],
  axisLabels,
  [
    [25, 29],
    [26, 27, 24],
  ],
  [
    [11, 16],
    [12, 13, 14],
  ],
]
export const spiralTargets = {
  21: profile(0.4, 0, 0.53),
  22: [30.5, 1.25, 0],
  23: [27, -4, 0],
  24: [29, -0.9, 0],
  31: [28, 1.7, 0],
  38: parts[38].xyz,
  39: axisGanglion,
  10: [0, -8, 0],
  30: [29, -0.4, 0.4],
}
// Etiket örnekleri bir kez hazırlanır. Ön yarı yalnız tam sarmalda görünür.
export function sampleTarget(mesh, id, target) {
  const data = mesh.userData
  if (data.decorative || data.id !== id) return null
  if (!data.spiral) return target
  return target.set(...(id === 21 && data.spiral === "ducts" ? leftVestibule : spiralTargets[id]))
}
export const s = { mode: 0, cochlea: "axis", section: false, balance: 0 }
export function layout() {
  modes[3] = cochlea[s.cochlea]
  mobile[3] = {
    axis: axisLabels,
    ducts: [[21, 22], [23]],
    shell: [
      [7, 10],
      [8, 9],
    ],
  }[s.cochlea]
  modes[4] = s.section ? section : cells
  mobile[4] = s.section
    ? [
        [21, 31, 22],
        [28, 30, 23],
      ]
    : [
        [25, 29],
        [26, 27, 24],
      ]
  modes[5] = [inner, cup, stones][s.balance]
  mobile[5] = s.balance
    ? [[s.balance === 1 ? 32 : 33], [34, 35]]
    : [
        [11, 16],
        [12, 13, 14],
      ]
}
export function destination(id, mode) {
  if (mode !== 4 && [21, 22, 23].includes(id)) return 3
  if (id === 38 || id === 39) return 3
  if (mode === 3 && s.cochlea !== "shell" && spiralTargets[id] && (id !== 30 || s.cochlea === "axis"))
    return 3
  if (id === 36) return 0
  if (id === 37) return 3
  if (id >= 32) return 5
  if (id >= 21) return 4
  if (id >= 3 && id <= 8) return 1
  if ([11, 12, 13, 14, 16].includes(id)) return 5
  if ([9, 10].includes(id)) return 3
  return 0
}
export function visible(mesh, mode, focus, solo, split) {
  const d = mesh.userData,
    id = d.id
  if (mode === 3 && s.cochlea !== "shell")
    return (d.spiral === "both" || d.spiral === s.cochlea) && (!solo || focus === id)
  if (d.spiral) return false
  if (mode === 4) {
    if (solo && focus === 30) return !!d.corti
    return !!(s.section ? d.section : d.corti) && (!solo || focus === id)
  }
  if (mode === 5 && s.balance)
    return !!d.equilibrium && id !== (s.balance === 1 ? 33 : 32) && (!solo || focus === id)
  if (id >= 21 && id <= 35) return false
  if (d.seat) return mode === 1 && !solo
  if (solo) return id === focus || (focus === 1 && id >= 18 && id <= 20)
  if (!id) return mode === 2
  if (mode === 1) return id >= 3 && id <= 8
  if (mode === 3) return id === 37 || (id >= 7 && id <= 10)
  if (mode === 5) return id === 16 || (id >= 11 && id <= 14)
  return id !== 17 || (!split && mode === 0)
}
export function frame({
  view,
  mode,
  focus,
  solo,
  meshes,
  center,
  dir,
  width,
  height,
  labels,
  small,
  split,
  y,
}) {
  if (focus) {
    if (solo) {
      const box = new T.Box3()
      for (const m of meshes)
        if (visible(m, mode, focus, true)) {
          m.updateMatrixWorld()
          box.expandByObject(m)
        }
      box.getCenter(center)
      const ext = box.getSize(new T.Vector3())
      if ([3, 7, 8].includes(focus)) dir.set(-1, 0.09, 0.5).normalize()
      if (focus === 11) dir.set(-0.35, 0.52, 1).normalize()
      return {
        size: Math.min(
          (0.78 * width) / Math.max(ext.x + 0.28 * ext.z, ext.z, 5),
          (0.73 * height) / Math.max(ext.y + 0.23 * ext.z, 5),
        ),
        y,
      }
    }
    if (mode === 3 && s.cochlea !== "shell") {
      return { size: Math.min(width / view.width, height / view.height), y }
    }
    const point = new T.Vector3(...parts[focus].xyz)
    if (mode === 4 && s.section && [24, 25, 28].includes(focus))
      point.set(...{ 24: [28, -6, 1], 25: [0, 6, 1], 28: [-45, -5, 1] }[focus])
    center.lerp(point, 0.73)
    if ([3, 7, 8].includes(focus)) dir.set(-0.81, 0.13, 1).normalize()
    const widthScale = mode === 0 ? 0.61 : mode === 1 ? 0.85 : 0.74
    return { size: Math.min(width / (view.width * widthScale), height / (view.height * widthScale)), y }
  }
  const side = small || split || !labels ? 24 : Math.min(width * 0.42, 396)
  const vertical = small ? (split ? 157 : labels ? 191 : 98) : split ? 91 : 40
  return {
    size: Math.min((width - side) / (view.width + (split ? 67 : 0)), (height - vertical) / view.height),
    y: split ? y - 21 : y,
  }
}
export function adjust(meshes, value) {
  for (const mesh of meshes) {
    const id = mesh.userData.id
    if (!id || (id >= 21 && id <= 35)) continue
    mesh.position.x =
      value *
      (id < 3 || (id >= 18 && id <= 20) ? -0.38 : id === 36 || id === 15 || (id >= 3 && id <= 6) ? 0 : 0.38)
  }
}
