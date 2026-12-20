import * as T from "three"
const v = () => new T.Vector3()
const byX = (a, b) => a.x - b.x,
  byY = (a, b) => b.y - a.y
function distribute(points, sort, axis) {
  const ordered = [...points].sort(sort)
  return [
    ordered.slice(0, Math.ceil(ordered.length / 2)),
    ordered.slice(Math.ceil(ordered.length / 2)),
  ].map((row) => row.sort(axis).map((p) => p.id))
}
const rows = (lists) => lists.map((ids) => ids.map((_, i) => 0.09 + (0.78 * (i + 0.5)) / ids.length))

// Boyutları bakış eksenlerine göre ölç. Kesitler tek bir koordinat
// ölçeğini paylaşmadığı için etiket, kamera ve odak hesabı birlikte yapılır.
export function measure(view, model, mobile) {
  const dir = v().fromArray(view.eye).normalize()
  view.labelAxis = dir
  const right = v()
    .crossVectors(new T.Vector3(0, 1, 0), dir)
    .normalize()
  const up = v().crossVectors(dir, right)
  const project = (p) => new T.Vector3(p.dot(right), p.dot(up), p.dot(dir))
  const bounds = new T.Box3()
  const byPart = new Map()
  for (const m of model.objects) {
    const id = m.userData.id
    const area = m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)
    const center = area.getCenter(v())
    const size = area.getSize(v())
    const item = byPart.get(id) ?? { meshes: [], box: new T.Box3() }
    item.meshes.push({ m, center, weight: size.length() })
    item.box.union(area)
    byPart.set(id, item)
    const p = v(),
      coords = m.geometry.attributes.position
    const step = Math.max(1, Math.floor(coords.count / 1400))
    for (let i = 0; i < coords.count; i += step)
      bounds.expandByPoint(project(p.fromBufferAttribute(coords, i).applyMatrix4(m.matrixWorld)))
  }
  if (view.samples?.length) {
    const point = v()
    for (const t of view.samples) {
      model.advance(t)
      for (const m of model.objects) {
        m.updateWorldMatrix(true, false)
        const coords = m.geometry.attributes.position
        const step = Math.max(1, Math.floor(coords.count / 1100))
        for (let i = 0; i < coords.count; i += step)
          bounds.expandByPoint(project(point.fromBufferAttribute(coords, i).applyMatrix4(m.matrixWorld)))
      }
    }
    model.advance(0)
    for (const m of model.objects) m.updateWorldMatrix(true, false)
  }
  const mid = bounds.getCenter(v()),
    ext = bounds.getSize(v())
  view.center = right
    .clone()
    .multiplyScalar(mid.x)
    .addScaledVector(up, mid.y)
    .addScaledVector(dir, mid.z)
    .toArray()
  view.labelWidth = ext.x / 2
  view.labelHeight = ext.y / 2
  view.byPart = byPart
  for (const [id, item] of byPart) {
    const prefer = model.pins.get(id)
    item.meshes.sort((a, b) =>
      prefer
        ? a.center.distanceToSquared(prefer) - b.center.distanceToSquared(prefer)
        : b.weight - a.weight,
    )
    item.anchor = prefer ?? item.meshes[0].center
    for (const { m } of item.meshes.slice(0, 5)) {
      m.userData.aim = m.worldToLocal(item.anchor.clone())
    }
  }
  const points = view.labels.map((id) => ({ id, ...project(byPart.get(id).anchor) }))
  ;[view.left, view.right] = distribute(points, byX, byY)
  view.rows = rows([view.left, view.right])
  view.compact = distribute(points.slice(0, 6), byX, byY)
  view.compactRows = rows(view.compact)
  mobile.push(distribute(points.slice(0, 6), byY, byX))
}

export function frame({ view, focus, solo, center, width, height, labels, small, y }) {
  if (focus) {
    const item = view.byPart.get(focus)
    const box = new T.Box3()
    for (const { m } of item.meshes) {
      if (m.userData.absent) continue
      m.updateWorldMatrix(true, false)
      box.expandByObject(m)
    }
    box.getCenter(center)
    const d = box.getSize(v()).length()
    const context = solo ? 0 : Math.min(2 * view.labelWidth, 2 * view.labelHeight) * 0.56
    if (!solo && !view.trackMotion) center.lerp(item.anchor, 0.55)
    return { size: Math.min(92, (Math.min(width, height) * 0.86) / Math.max(1, d, context)), y }
  }
  const inset = small || !labels ? 18 : Math.min(width * 0.42, width > 1150 ? 438 : 354)
  const clearance = small && labels ? Math.min(height * 0.56, 226) : small ? 91 : 30
  return {
    size: Math.min(
      (width - inset) / (2.06 * view.labelWidth),
      (height - clearance) / (2.1 * view.labelHeight),
    ),
    y,
  }
}
