import { Vector3 } from "three"
import { molecules } from "./atoms.js"
import { cream, ink, rust, blue, gold } from "./atlas.js"

const colors = { 1: cream, 6: ink, 7: blue, 8: rust, 15: gold }
export function molecule(c, cid, part) {
  const { atoms, bonds } = molecules[cid]
  const points = atoms.map(([, x, y, z]) => new Vector3(x, y, z).multiplyScalar(8))
  const ids = atoms.map(([n], i) => part(n, i))
  for (const [a, b] of bonds) if (atoms[b][0] === 1 && !ids[b]) ids[b] = ids[a]
  atoms.forEach(([n], i) =>
    c.ball(ids[i], points[i].toArray(), n === 1 ? 2.5 : n === 15 ? 4.8 : 3.95, colors[n]),
  )
  for (const [a, b, order] of bonds) {
    const p = points[a],
      q = points[b],
      mid = p.clone().lerp(q, 0.5)
    const axis = q.clone().sub(p).normalize()
    const normal = axis
      .cross(new Vector3(0, 0, Math.abs(axis.z) > 0.95 ? 0 : 1).add(new Vector3(0, 0.3, 0)))
      .normalize()
    for (let i = 0; i < order; i++) {
      const shift = normal.clone().multiplyScalar(2.6 * (i - (order - 1) / 2))
      for (const k of [a, b])
        c.tube(
          ids[k],
          [points[k], mid].map((v) => v.clone().add(shift).toArray()),
          order > 1 ? 0.89 : 1.4,
          colors[atoms[k][0]],
        )
    }
  }
}
export const pubchem = (...cids) =>
  cids.map((id) => ["PubChem · CID " + id, "https://pubchem.ncbi.nlm.nih.gov/compound/" + id])
