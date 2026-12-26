import { Box3, Vector3 } from "three"

// Beyinde bir yarım kürenin tamamı aynı ağda. Çizimdeki bölge maskesini
// kadrajda da uygula, böylece küçük bir kıvrımın merkezi kaymaz.
export function targetBounds(meshes, id) {
  const box = new Box3()
  const point = new Vector3()
  for (const mesh of meshes) {
    const { position, region, landmark } = mesh.geometry.attributes
    if (mesh.userData.kind === "cortex" && id !== 20) {
      for (let i = 0; i < position.count; i++) {
        if (id < 5 ? region.getX(i) !== id : landmark.getComponent(i, id - 22) < 0.5) continue
        box.expandByPoint(point.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld))
      }
    } else {
      box.expandByObject(mesh, true)
    }
  }
  return box
}

export function targetFrame(box, center, dir, width, height, overview) {
  box.getCenter(center)
  const extent = box.getSize(new Vector3())
  const right = new Vector3(dir.z, 0, -dir.x).normalize()
  const up = new Vector3().crossVectors(dir, right)
  const span = (v) => Math.abs(v.x) * extent.x + Math.abs(v.y) * extent.y + Math.abs(v.z) * extent.z
  // Büyük yapılar bütünüyle sığsın, küçüklerin komşuları da tanınabilsin.
  return Math.min(overview * 3.4, (width * 0.72) / span(right), (height * 0.72) / span(up))
}
