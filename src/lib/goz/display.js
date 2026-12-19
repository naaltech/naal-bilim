import * as T from "three"
import { parts, modes, mobile } from "./data"

export const defaults = {
  outer: "eye",
  zone: "periphery",
  route: "vision",
  near: 25,
  elevation: 0,
  error: "normal",
  corrected: false,
  light: 65,
  wave: 550,
  colors: false,
  flow: false,
  x: 0,
  y: 0,
}
export const s = { ...defaults }
export const tissueId = (id) => [3, 12, 13, 23, 24, 25, 26, 27, 28, 44].includes(id)
export const tissueView = (mode, focus, solo) => mode === 4 || (solo && [3, 12, 13].includes(focus))
export function destination(id, mode) {
  if (id >= 40 && id <= 43) return 5
  if ((id >= 23 && id <= 28) || id === 44) return 4
  if (id >= 29 || id === 6) return 1
  if (mode === 1 && [1, 4, 5, 14].includes(id)) return 1
  if (mode === 5 && id === 14) return 5
  if (mode === 3 && [7, 8, 9].includes(id)) return 3
  return 0
}
export function visible(m, mode, focus, solo) {
  const { id, view } = m.userData
  if (tissueView(mode, focus, solo)) {
    if (view !== s.zone) return false
    return !solo || [3, 12, 13, 23].includes(focus) || id === focus
  }
  if (mode === 5) {
    if (solo)
      return (
        (view === s.route || view === "path") && (id === focus || (focus === 40 && id === 14)) && !m.track
      )
    return ["brain", "path", "globe", s.route].includes(view)
  }
  if (solo) {
    if (focus === 6) return (id === 5 || id === 6) && view === "isolated"
    if ([18, 19].includes(focus)) return view === "iris" && id === focus
    if (focus === 5) return id === 5 && view === "isolated"
    if (focus === 7) return (id === 7 && view === "isolated") || id === 20 || id === 22
    if (id !== focus) return false
    if ([2, 4, 8, 9].includes(id)) return view === "isolated"
    if (id === 1) return view === "outer"
    return !["flow", "outline", "globe", "path"].includes(view)
  }
  if (mode === 1)
    return ["outer", "both", s.outer].includes(view) || (view === "muscles" && s.outer === "socket")
  if ([18, 19].includes(focus)) return view === "iris" || (view === "isolated" && id === 5)
  if (view === "both") return true
  if (view === "cut")
    return !(id === 10 && (focus === 16 || s.flow)) && !(mode >= 2 && [20, 21, 22].includes(id))
  if (view === "rooms") return focus === 16 || s.flow
  if (view === "flow") return !focus && s.flow && mode === 0
  if (view === "iris") return [18, 19].includes(focus)
  if (mode < 2 || focus) return false
  if (view === "outline") return mode === 3
  if (view === "beam") return !m.ray.far || (s.error === "astigmatism" && !s.corrected)
  if (view === "glasses") return s.corrected && m.error === s.error
  return view === "tree" || (view === "image" && (s.error === "normal" || s.corrected))
}
export function frame({ mode, focus, solo, meshes, center, dir, width, height, labels, small, split, y }) {
  if (solo && !tissueView(mode, focus, solo)) {
    const bounds = new T.Box3()
    for (const m of meshes) if (visible(m, mode, focus, true)) bounds.expandByObject(m)
    bounds.getCenter(center)
    const ext = bounds.getSize(new T.Vector3())
    if ([5, 6, 8, 9, 7, 18, 19, 39].includes(focus)) dir.set(1, 0.18, 0.55).normalize()
    else if (mode !== 5) dir.set(0.38, 0.16, 1).normalize()
    return {
      size: Math.min(
        (width * 0.78) / Math.max(ext.x, ext.z, 9),
        (height * 0.74) / Math.max(ext.y, ext.z, 9),
        19,
      ),
      y,
    }
  }
  if (tissueView(mode, focus, solo)) {
    dir.set(0.14, 0.15, 1).normalize()
    center.set(0, 0, 0)
    if (focus === 44 && solo) {
      center.set(0, -16, 0)
      dir.set(0.15, 0.26, 1).normalize()
      return { size: Math.min(width / 61, height / 82), y }
    }
    if (focus && ![3, 12, 13, 23, 44].includes(focus)) {
      center.set(...parts[focus].xyz)
      if (solo) center.x = 0
      return { size: Math.min(width / (solo ? 172 : 100), height / (solo ? 85 : 88)), y }
    }
    return {
      size: Math.min(
        (width - (small || !labels || focus ? 26 : 354)) / (s.zone === "rod" ? 72 : 174),
        (height - (focus ? 14 : small ? 180 : 26)) / 126,
      ),
      y,
    }
  }
  if (focus) {
    const target = new T.Vector3(...parts[focus].xyz)
    if (mode === 5) {
      if (focus === 14) target.set(68, 0, 37)
      center.lerp(target, 0.86)
      return { size: Math.min(width / 132, height / 109), y }
    }
    if ([18, 19].includes(focus)) {
      center.set(60, 0, 0)
      dir.set(1, 0.08, 0.23).normalize()
      return { size: Math.min(width, height) / 104, y }
    }
    const close = [4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22].includes(focus)
    if (mode === 1) dir.set(focus === 14 ? 0.1 : 1.55, 0.2, focus === 32 ? -1 : 1).normalize()

    if ([12, 13].includes(focus)) dir.set(0.57, 0.07, 1).normalize()
    center.lerp(target, close ? 0.83 : 0.3)
    return { size: Math.min(width, height) * (close ? 0.0086 : mode === 1 ? 0.004 : 0.0051), y }
  }
  if (mode === 1 && s.outer === "lids") dir.set(1, 0.05, 0.2).normalize()
  const span = [210, s.outer === "eye" ? 187 : 254, 343, 343, 174, 260][mode]
  const side = small || split || !labels ? 28 : 376
  const margin = small ? (split ? 164 : labels ? 188 : 103) : split ? 80 : 20
  const size = Math.min(
    (width - side) / span,
    (height - margin) / (mode === 1 && s.outer !== "eye" ? 237 : mode === 5 ? 166 : 165),
  )
  return { size, y: split ? y - 22 : y }
}
export function updateLabels(mode) {
  let left, right, top, bottom
  if (mode === 1) {
    const choices = {
      eye: [
        [1, 14],
        [5, 6, 4],
        [1, 5],
        [14, 6, 4],
      ],
      muscles: [
        [29, 31, 30],
        [33, 5, 34],
        [29, 33],
        [31, 30, 34],
      ],
      socket: [
        [38, 31],
        [29, 30],
        [38, 29],
        [31, 30],
      ],
      lids: [
        [35, 36],
        [37, 6, 39],
        [35, 37],
        [36, 6, 39],
      ],
    }
    ;[left, right, top, bottom] = choices[s.outer]
  } else if (mode === 4) {
    const choices = {
      periphery: [
        [27, 26, 24],
        [25, 28],
        [27, 26],
        [24, 25, 28],
      ],
      fovea: [
        [27, 26, 24],
        [23, 25, 28],
        [27, 26],
        [24, 23, 25],
      ],
      disc: [
        [27, 24],
        [13, 28],
        [27, 13],
        [24, 28],
      ],
      rod: [[24], [44], [24], [44]],
    }
    ;[left, right, top, bottom] = choices[s.zone]
  } else if (mode === 5) {
    left = s.route === "vision" ? [42, 41] : [43]
    right = [14, 40]
    top = [left[0], 14]
    bottom = [...left.slice(1), 40]
  } else if (mode === 0) {
    modes[0].right = s.flow ? [8, 17, 5, 7, 4, 16] : [8, 9, 5, 7, 4, 11]
    mobile[0] = s.flow
      ? [
          [1, 3, 17],
          [14, 7, 16],
        ]
      : [
          [1, 3, 8],
          [14, 11, 7],
        ]
    return
  } else return
  const rows = (list) =>
    list.map((_, i) => (list.length === 1 ? 0.52 : 0.18 + (i * 0.62) / (list.length - 1)))
  Object.assign(modes[mode], { left, right, rows: [rows(left), rows(right)] })
  mobile[mode] = [top, bottom]
}
