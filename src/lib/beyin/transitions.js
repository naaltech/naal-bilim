import * as T from "three"

const ease = T.MathUtils.smootherstep

// Kaymalar, parçalarına ayrılan eğitim maketini model koordinatlarında tanımlar.
// Sırasıyla alın, tepe, şakak, art kafa ve beyincik.
const offsets = [
  [-126, 40, 22, -0.13],
  [32, 113, 37, 0.1],
  [-63, -84, 47, 0.14],
  [89, 12, 25, -0.09],
  [45, -50, 5, -0.12],
]
function hemisphere(meshes, side) {
  const group = new T.Group()
  const cortex = meshes.find((m) => m.userData.kind === "cortex" && m.userData.side === side)
  const pieces = cortex.lobes.map((lobe) => lobe.clone())
  const cerebellum = new T.Group()
  for (const m of meshes) {
    if (m.userData.side === side && ["cerebellum", "cut"].includes(m.userData.kind))
      cerebellum.add(new T.Mesh(m.geometry, m.material))
  }
  pieces.push(cerebellum)
  group.add(...pieces)
  function separate(amount) {
    pieces.forEach((piece, i) => {
      const [x, y, z, angle] = offsets[i]
      piece.position.set(x * amount, y * amount, side * z * amount)
      piece.rotation.set(0, side * (i === 3 ? -0.5 : -angle) * amount, angle * amount)
      if (i < 4) piece.children[1].visible = amount > 0
    })
  }
  separate(0)
  return { group, separate }
}

export function transition(previous, mode, meshes, scale, from, dir) {
  if (previous === mode || previous === 2) return null
  const near = hemisphere(meshes, 1)
  const far = hemisphere(meshes, -1)
  const base = new T.Scene()
  const overlay = new T.Scene()
  base.scale.copy(scale)
  overlay.scale.copy(scale)
  const stem = new T.Group()
  const inner = new T.Group()
  const median = new T.Group()
  for (const m of meshes) {
    const { kind } = m.userData
    if (["cortex", "cerebellum", "cut"].includes(kind)) continue
    const group = kind === "median" ? median : kind === "inner" ? inner : stem
    group.add(new T.Mesh(m.geometry, m.material))
  }
  const toDeep = mode === 2
  const fromSection = previous === 1
  const closing = mode === 0
  const overlook = new T.Vector3(-0.25, 0.31, 1)
  if (toDeep && fromSection) overlook.set(-0.74, 0.18, 0.65)
  else if (toDeep) overlook.set(-0.96, 0.36, 0.12)
  overlook.normalize()
  const rise = new T.Quaternion().setFromUnitVectors(from, overlook)
  const approach = new T.Quaternion().setFromUnitVectors(overlook, dir)
  const rotation = new T.Quaternion()
  const direction = new T.Vector3()
  let opacity = 1
  let baseOpacity = 1
  function orbit(lift, enter) {
    direction.copy(from).applyQuaternion(rotation.identity().slerp(rise, lift))
    direction.applyQuaternion(rotation.identity().slerp(approach, enter))
  }
  // Parçalar birbirinden uzaklaşana kadar derinlik sınamasını koru.
  const shells = new T.Group()
  function place() {
    const parent = opacity === 1 ? base : overlay
    if (shells.parent !== parent) parent.add(shells)
  }
  if (toDeep) {
    base.add(stem, inner)
    shells.add(far.group, fromSection ? median : near.group)
    if (fromSection) overlay.add(shells)
  } else {
    base.add(far.group, median, stem)
    shells.add(near.group)
  }

  function section(progress) {
    const t = closing ? 1 - progress : progress
    const lift = ease(t, 0, 0.45)
    const enter = ease(t, 0.53, 1)
    const arc = lift * (1 - enter)
    if (closing) orbit(1 - enter, 1 - lift)
    else orbit(lift, enter)
    const spread = ease(t, 0.05, 0.52)
    const exit = ease(t, 0.5, 0.92)
    near.separate(spread + 0.89 * exit)
    near.group.position.z = 22 * spread
    opacity = 1 - ease(t, 0.56, 0.88)
    place()
    stem.visible = t < 0.2
    median.visible = !stem.visible
    return { direction, zoom: 1 - 0.54 * arc, x: -6 * arc, y: -9 * arc }
  }

  function deep(t) {
    const lift = ease(t, 0, 0.48)
    const enter = ease(t, 0.42, 1)
    const arc = lift * (1 - enter)
    orbit(lift, enter)
    if (fromSection) {
      const turn = ease(t, 0.05, 0.78)
      far.separate(turn * 0.48)
      shells.position.set(-50 * turn, -19 * turn, -103 * turn)
      shells.rotation.y = 0.38 * turn
      baseOpacity = ease(t, 0.2, 0.42)
      opacity = 1 - ease(t, 0.31, 0.69)
      return { direction, zoom: 1 - 0.26 * arc, x: 34 * arc, y: 0 }
    }
    // Önden, iki yarım kürenin arasındaki boşluktan yaklaş.
    const part = ease(t, 0.06, 0.62)
    const distance = 98 * part + 90 * enter
    near.group.position.z = distance
    far.group.position.z = -distance
    near.group.rotation.y = -0.26 * part
    far.group.rotation.y = 0.26 * part
    opacity = 1 - ease(t, 0.46, 0.78)
    place()
    return { direction, zoom: 1 - 0.38 * arc, x: 0, y: 0 }
  }

  return {
    duration: toDeep ? (fromSection ? 1420 : 1440) : 1840,
    step(progress) {
      return toDeep ? deep(progress) : section(progress)
    },
    render(ink, camera) {
      ink.render(base, camera, overlay, opacity, baseOpacity)
    },
  }
}
