import { parts, isLandmark } from "./data.js"
export function regionAt(pick, label) {
  const m = pick.object,
    id = m.userData.id
  let region = id
  // Hayat ağacı ile onu saran kabuk aynı kesit yüzündedir.
  if (id === 19 && m.userData.kind) {
    const { region: ids } = m.geometry.attributes
    return ids.getX(pick.face[["a", "b", "c"][pick.barycoord.toArray().indexOf(Math.max(...pick.barycoord))]])
  }
  if (!id) {
    const { region: ids, landmark } = m.geometry.attributes
    const { a, b, c } = pick.face
    region = ids.getX(b) === ids.getX(c) ? ids.getX(b) : ids.getX(a)
    if (!parts[region]) region = 20
    // Bir kıvrım aynı zamanda bir lobun parçasıdır. Lobu kendi etiketi için sakla.
    if (!label || isLandmark(label)) {
      // Gölgelendiriciyle aynı maskeleri kullan. Çizgiler çakışırsa oluk öne geçer.
      const weights = pick.barycoord
      for (let i = 0; i < 4; i++) {
        const coverage =
          weights.x * landmark.getComponent(a, i) +
          weights.y * landmark.getComponent(b, i) +
          weights.z * landmark.getComponent(c, i)
        if (coverage >= 0.5) {
          region = 22 + i
          break
        }
      }
    }
  }
  return region
}
export function matches(id, want) {
  return want === 21 ? id >= 15 && id <= 17 : want === 20 ? id === 0 || id === 20 : id === want
}
export function sampleTarget(m, id, target) {
  const { side, kind } = m.userData
  if (!(matches(m.userData.id, id) || (kind === "cortex" && (id < 5 || isLandmark(id))))) return null
  if (side < 0) target.z *= -1
  const landmarks = {
    12: [-21, 26, 10],
    13: [-19, -7, 10],
    14: [-30, -33, 9],
    15: [7, -10, 9],
    16: [3, -33, 19],
    17: [13, -57, 12],
    19: [43, -28, 0],
  }
  // Açılmış beyincikte ağacın çekirdeklerden uzak, açıkta kalan dalını göster.
  if (m.userData.view === 3 && id === 19) target.set(50, -15, 0)
  if (kind === "median" && landmarks[id]) target.set(...landmarks[id])
  return target
}
