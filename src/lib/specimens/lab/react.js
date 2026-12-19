// Tepkimede atomların yeniden düzenlenmesi: atomlar tepken konumlarından ürün konumlarına
// kayar; eski bağlar kopar, yeni bağlar oluşur. Atom sayısı ve türü değişmez.
import * as T from "three"
import { atom, bar, palette, ease, clamp, mix } from "./kit.js"

const v = new T.Vector3(),
  w = new T.Vector3(),
  side = new T.Vector3(),
  z = new T.Vector3(0, 0, 1)
// atoms: [element, başlangıç, bitiş, parça no]; bonds: [i, j, derece].
export function rearrange(c, atoms, before, after, parent, bondIds = [0, 0]) {
  const meshes = atoms.map(([el, p, , id]) => atom(c, id, el, p, 1, parent))
  const lines = (list, id) =>
    list.map(([i, j, order = 1]) => ({ i, j, order, rods: Array.from({ length: order }, () => bar(c, id, palette.steel, order > 1 ? 0.55 : 0.75, parent)) }))
  const old = lines(before, bondIds[0]),
    fresh = lines(after, bondIds[1])
  function draw(bonds, on) {
    for (const { i, j, order, rods } of bonds) {
      v.copy(meshes[i].position)
      w.copy(meshes[j].position)
      side.subVectors(w, v).cross(z).normalize()
      rods.forEach((rod, k) => {
        const shift = (k - (order - 1) / 2) * 1.6
        if (!on) return rod.set([0, 0, 0], [0, 0, 0])
        rod.set(v.clone().addScaledVector(side, shift), w.clone().addScaledVector(side, shift))
      })
    }
  }
  // k: 0 tepkenler, 1 ürünler.
  function set(k) {
    const e = ease(clamp(k))
    atoms.forEach(([, a, b], n) => meshes[n].position.set(mix(a[0], b[0], e), mix(a[1], b[1], e), mix(a[2] ?? 0, b[2] ?? 0, e)))
    draw(old, k < 0.35)
    draw(fresh, k > 0.65)
  }
  set(0)
  return { meshes, set }
}
// Molekül şablonunu (kit.shapes biçiminde) bir konuma taşıyıp atom listesine çevirir.
export function place(shape, at, s = 1) {
  return shape[0].map(([el, x, y, zz]) => [el, [at[0] + x * s, at[1] + y * s, (at[2] ?? 0) + zz * s]])
}
