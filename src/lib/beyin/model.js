import * as T from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"
import { arbor } from "./arbor.js"
import brainMeta from "@/assets/beyin/brain.json"
import sectionMeta from "@/assets/beyin/section.json"
import brain from "@/assets/beyin/brain.bin?url"
import section from "@/assets/beyin/section.bin?url"
import landmarkMasks from "@/assets/beyin/landmarks.bin?url"
import lobeParts from "@/assets/beyin/lobes.bin?url"

const vec = (...p) => new T.Vector3(...p)
// Gölgelendiriciye giden tek bileşenli öznitelikler 32 bitlik sayıdır (önlem):
// iOS'ta WebGL Metal üzerinde çalışır ve 4 bayta hizalanmamış, bir baytlık köşe
// verisini dönüştürmek zorunda kalır. Diğer atlaslar da aynı veriyi 32 bitle verir.
const attr = (a, n = 1) => new T.BufferAttribute(a, n)

function coordinates(buffer, offset, count) {
  const packed = new Int16Array(buffer, offset, count * 3)
  const positions = new Float32Array(packed.length)
  for (let i = 0; i < packed.length; i++) positions[i] = packed[i] / 250
  return attr(positions, 3)
}

// Orta hat boyunca eliptik bir kesit süpür. Her düğüm x, y, düzlem içi yarıçap ve yarı
// genişliği verir. Ayrı genişlik ponsu geniş tutar.
function bundle(knots, steps = 64, n = 40) {
  const spline = new T.CatmullRomCurve3(
    knots.map(([x, y]) => vec(x, y, 0)),
    false,
    "catmullrom",
    0.45,
  )
  const radii = new T.CatmullRomCurve3(
    knots.map(([, , r, w = r]) => vec(r, w, 0)),
    false,
    "catmullrom",
    0.45,
  )
  const v = [],
    idx = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps,
      p = spline.getPoint(t),
      d = spline.getTangent(t),
      r = radii.getPoint(t)
    for (let j = 0; j < n; j++) {
      const a = (2 * Math.PI * j) / n,
        b = Math.cos(a) * r.x
      v.push(p.x - d.y * b, p.y + d.x * b, Math.sin(a) * r.y)
      if (i) {
        let k = i * n + j,
          l = i * n + ((j + 1) % n)
        idx.push(k - n, l - n, k, l - n, l, k)
      }
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute("position", attr(new Float32Array(v), 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

// Seçim için kurulan BVH sırayı değiştirmeden önce dizini böl. Hareketli parçalar,
// bütün korteksle aynı köşe verisini paylaşır.
function prepareLobes(meshes, buffer) {
  let offset = 0
  const data = new DataView(buffer)
  for (const m of meshes) {
    if (m.userData.kind !== "cortex") continue
    const { index, attributes } = m.geometry
    const ids = new Uint8Array(buffer, offset, index.count / 3)
    offset += ids.length
    // Bir milyondan fazla dizini geçici dizilerde büyütmek yerine son arabellekleri baştan ayır.
    const counts = [0, 0, 0, 0]
    for (const id of ids) counts[id] += 3
    const faces = counts.map((count) => new Uint32Array(count))
    const cursor = [0, 0, 0, 0]
    for (let i = 0, j = 0; i < ids.length; i++) {
      const id = ids[i]
      const out = faces[id]
      out[cursor[id]++] = index.array[j++]
      out[cursor[id]++] = index.array[j++]
      out[cursor[id]++] = index.array[j++]
    }
    m.lobes = faces.map((indices) => {
      const outer = new T.BufferGeometry()
      for (const [name, attribute] of Object.entries(attributes)) outer.setAttribute(name, attribute)
      outer.setIndex(attr(indices))
      const count = data.getUint32(offset, true)
      const triangles = data.getUint32(offset + 4, true)
      offset += 8
      const cap = new T.BufferGeometry()
      cap.setAttribute("position", coordinates(buffer, offset, count))
      offset += count * 6
      cap.setIndex(new T.BufferAttribute(new Uint16Array(buffer, offset, triangles * 3), 1))
      offset += triangles * 6
      cap.setAttribute("medium", attr(new Float32Array(count)))
      cap.setAttribute("region", attr(new Float32Array(count).fill(26)))
      cap.setAttribute("ao", attr(new Float32Array(count).fill(0.95)))
      cap.computeVertexNormals()
      const lobe = new T.Group()
      lobe.add(new T.Mesh(outer, m.material), new T.Mesh(cap, m.material))
      return lobe
    })
  }
}

export async function anatomy(scene, material) {
  const meshes = []
  function add(g, id, kind = "stem", side = 0) {
    const n = g.attributes.position.count
    if (!g.attributes.region) g.setAttribute("region", attr(new Float32Array(n).fill(id)))
    if (!g.attributes.ao) g.setAttribute("ao", attr(new Float32Array(n).fill(1)))
    g.setAttribute("medium", attr(new Float32Array(n).fill(kind === "median" ? 1 : 0)))
    const m = new T.Mesh(g, material)
    m.userData = { id, kind, side }
    scene.add(m)
    meshes.push(m)
    return m
  }
  async function unpack(url) {
    const response = await fetch(url)
    if (!response.ok) throw new Error(url + ": " + response.status)
    return new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()
  }
  async function loadGeometry(meta, url, masks) {
    const [buf, landmarks] = await Promise.all([unpack(url), masks && unpack(masks)])
    let off = 0,
      maskOffset = 0
    for (const [kind, side, n, faces] of meta) {
      const g = new T.BufferGeometry()
      g.setAttribute("position", coordinates(buf, off, n))
      off += n * 6
      const data = new Uint8Array(buf, off, n * 2),
        reg = new Float32Array(n),
        ao = new Float32Array(n)
      off += n * 2
      for (let i = 0; i < n; i++) {
        reg[i] = data[2 * i]
        ao[i] = data[2 * i + 1] / 255
      }
      const index = new (n >= 65536 ? Uint32Array : Uint16Array)(buf, off, faces * 3)
      off += index.byteLength
      off += off % 4 ? 2 : 0
      if (kind === "cortex") {
        g.setAttribute("landmark", new T.BufferAttribute(new Uint8Array(landmarks, maskOffset, n * 4), 4, true))
        maskOffset += n * 4
      }
      g.setAttribute("region", attr(reg))
      g.setAttribute("ao", attr(ao))
      g.setIndex(new T.BufferAttribute(index, 1))
      if (kind === "median" && reg[0] === 19) {
        // Kesit yüzeyi beyincik kabuğudur, üstündeki ak madde ağacı ayrı parça.
        reg.fill(7)
        g.scale(1, 1, 0.3)
      }
      g.computeVertexNormals()
      add(g, kind === "cortex" ? 0 : reg[0], kind, side)
    }
  }
  const [lobes] = await Promise.all([
    unpack(lobeParts),
    loadGeometry(brainMeta, brain, landmarkMasks),
    loadGeometry(sectionMeta, section),
  ])
  prepareLobes(meshes, lobes)
  const tree = mergeGeometries(
    arbor().map((limb) => {
      const [x, y] = limb[0],
        [ex, ey] = limb.at(-1)
      return bundle([[x, y, 0], ...limb.map(([a, b, r]) => [a, b, r, r * 0.8]), [ex, ey, 0]], limb.length + 1, 10)
    }),
  ).translate(0, 0, 1.9)
  add(tree, 19, "median")
  tree.attributes.medium.array.fill(0)
  add(
    bundle(
      [
        [-32, 2, 0, 0],
        [-36, 2, 2.7, 6],
        [-43, 4, 5.6, 9],
        [-45, 11, 6.3, 10],
        [-39, 18, 5.7, 11],
        [-28, 22, 4.5, 11],
        [-14, 24, 3.6, 12],
        [0, 23, 3.3, 11],
        [12, 21, 4.3, 12],
        [19, 17, 6.3, 11],
        [20, 13, 5.9, 9],
        [17, 10, 4, 6],
        [14, 10, 0, 0],
      ],
      100,
    ),
    12,
    "callosum",
  )
  add(
    bundle([
      [-22, -15, 0],
      [-17, -11, 3.7, 5],
      [-12, -8, 6.2, 8],
      [-4, -6, 6.8, 10],
      [3, -6, 4.6, 8],
      [9, -5, 0],
    ]),
    13,
  )
  add(
    bundle([
      [-16, -12, 0],
      [-16, -14, 1.8],
      [-18, -20, 1.25],
      [-18, -23, 2.3],
      [-18, -25, 0],
    ]),
    14,
  )
  add(new T.SphereGeometry(1, 44, 32).scale(5.4, 4.1, 7).translate(-19, -24, 0).rotateZ(0), 14)
  add(
    bundle([
      [7, 5, 0],
      [9, 0, 7, 9],
      [11, -7, 9, 15],
      [13, -15, 8.3, 14],
      [13, -21, 8, 13],
      [14, -25, 0],
    ]),
    15,
  )
  add(
    bundle([
      [13, -14, 0],
      [12, -18, 7.9, 12],
      [11, -22, 12.8, 16],
      [12, -30, 15.3, 18],
      [14, -37, 14.3, 17],
      [16, -42, 11.2, 14],
      [18, -44, 9, 12],
      [19, -47, 0],
    ]),
    16,
  )
  add(
    bundle([
      [15, -36, 0],
      [16, -39, 9, 13],
      [18, -44, 11.4, 13],
      [21, -49, 9, 10],
      [24, -57, 7, 8],
      [25, -65, 5.8, 7],
      [25, -70, 5.6, 6],
      [25, -72, 0],
    ]),
    17,
  )
  add(
    bundle([
      [25, -65, 0],
      [25, -68, 5.45, 6],
      [25, -76, 5.45, 6],
      [25, -84, 5.4, 6],
      [25, -84.4, 0],
    ]),
    18,
  )
  return meshes
}
