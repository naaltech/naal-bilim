// Beyincik görünümlerinin kadrajı ve etiketleri.
import { Box3, Vector3 } from "three"

const even = (ids, from = 0.13, to = 0.8) => ids.map((_, i) => from + ((to - from) * i) / (ids.length - 1))
function view(name, options) {
  const { left, right, compact, eye } = options
  return {
    hideSlider: true,
    hideColor: true,
    labelAxis: new Vector3(...eye).normalize(),
    rows: [even(left), even(right)],
    compactRows: compact.map((ids) => even(ids, 0.28, 0.76)),
    name,
    ...options,
  }
}
export const views = [
  view("Beyincik", {
    left: [19, 29, 28, 30, 27],
    right: [36, 35, 34, 33, 32, 31],
    compact: [
      [19, 30, 27],
      [35, 33, 31],
    ],
    eye: [0.66, 0.72, -0.4],
    center: [44, -30, -2],
    size: [116, 92],
    height: 100,
    labelWidth: 70,
    labelHeight: 52,
  }),
  view("Kabuk hücreleri", {
    left: [46, 49, 40, 47, 57, 42],
    right: [44, 41, 43, 45, 50, 32],
    compact: [
      [40, 57, 42],
      [44, 41, 50],
    ],
    eye: [0.36, 0.3, 1],
    center: [0, 2, -14],
    size: [134, 124],
    height: 124,
    labelWidth: 70,
    labelHeight: 58,
  }),
  view("Hareket ayarı", {
    left: [54, 33, 31, 53],
    right: [51, 55, 8, 52, 58, 59],
    compact: [
      [54, 33, 53],
      [51, 55, 52],
    ],
    eye: [-1, 0.3, -0.16],
    center: [6, -6, -8],
    size: [136, 160],
    height: 160,
    labelWidth: 78,
    labelHeight: 92,
  }),
]
export const mobile = [
  [
    [19, 36, 33],
    [27, 28, 31],
  ],
  [
    [40, 41, 44],
    [42, 50, 45],
  ],
  [
    [54, 8, 51],
    [33, 53, 55],
  ],
]
// Yeni görünümlerde hangi yapı nerede gösterilir? Ortak yapılar açık olan görünümde kalır.
const homes = [
  [3, [19, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 15, 16, 17, 18]],
  [4, [32, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 57]],
  [5, [51, 52, 53, 54, 55, 56, 58, 59, 8, 15, 16, 17, 18, 27, 28, 31, 32, 33, 34, 35, 50]],
]
export function destination(id, mode) {
  if (mode > 2 && homes[mode - 3][1].includes(id)) return mode
  if (id < 27) return null
  return homes.find(([, ids]) => ids.includes(id))[0]
}
export const isDetail = (m) => m.userData.view > 2
export function visible(m, mode, focus, solo) {
  const { view, id, motion } = m.userData
  if (view !== mode) return false
  // İletim noktalarını yalnız devrenin kendi zamanlayıcısı gösterir.
  if (motion) return false
  return !solo || id === focus
}
const facing = {
  29: [0.31, 0.78, 0.55],
  36: [0.1, 1, -0.5],
  37: [-0.3, 0.55, -1],
  38: [-0.62, -0.74, -0.3],
  44: [0.95, 0.5, 0.55],
}
export const eyeOf = (id, mode) => facing[id] ?? views[mode - 3].eye

export function frame({ mode, focus, solo, center, dir, meshes, parts, width, height, w, h, small, labels, y }) {
  const view = views[mode - 3]
  if (focus) {
    const box = new Box3()
    for (const m of meshes)
      if (m.userData.view === mode && m.userData.id === focus && !m.userData.motion) box.expandByObject(m)
    const extent = box.getSize(new Vector3())
    if (facing[focus]) dir.set(...facing[focus]).normalize()
    const reach = Math.max(extent.x, extent.y, extent.z)
    if (solo) {
      box.getCenter(center)
      return { size: Math.min((width * 0.8) / Math.max(7, reach), (height * 0.76) / Math.max(7, reach), 26), y }
    }
    // Küçük yapıda yakına gel, büyük yapıda genel kadraja yakın kal.
    const target = new Vector3()
    box.getCenter(target)
    const local = Math.min(1, reach / view.size[1])
    if (local < 0.5) center.copy(target)
    else center.lerp(target, 0.35)
    const span = Math.max(38, Math.min(view.size[1], reach * 1.9))
    return { size: Math.min(width / (span * 1.12), (height * 0.9) / span), y }
  }
  const side = small || !labels ? 24 : w > 1150 ? 440 : w < 761 ? 300 : 360
  const edge = small ? (labels ? 205 : 100) : 30
  return { size: Math.min((w - side) / view.size[0], (h - edge) / view.size[1]), y }
}
