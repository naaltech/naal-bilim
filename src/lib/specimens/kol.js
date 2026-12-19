import * as T from "three"
import { references, readAtlas } from "./hareket/atlas.js"
import { cycle } from "./hareket/sekil.js"
const [skeleton, muscles] = await Promise.all([
  readAtlas(new URL("./hareket/kemikler.bin", import.meta.url)),
  readAtlas(new URL("./hareket/kaslar.bin", import.meta.url)),
])
const bones = "Omuz ve ön kol",
  movement = "Dirseğin hareketi",
  attachments = "Tendonlar ve bağlar"
const elbow = new T.Vector3(216, 186, 69)

function muscleBody(ctx, index, id, distal, parent) {
  const data = muscles.get(index)[0].geometry
  const geom = data.clone()
  const original = data.attributes.position
  const p = geom.attributes.position
  const origin = new T.Vector3(),
    rotated = new T.Vector3(),
    axis = new T.Vector3(1, 0, 0)
  const triceps = id === 7
  const lateral = index === 31
  // İki tutunma noktası arasındaki kas karnını hareketli ön kola yumuşakça bağla.
  const shade = { 28: 0xd54f44, 29: 0xe26851, 30: 0x943b46, 31: 0xc34c4b, 32: 0xba464a, 33: 0xcd7952 }
  const triangles = [[], []]
  const ids = data.index.array
  for (let i = 0; i < ids.length; i += 3) {
    const y = (original.getY(ids[i]) + original.getY(ids[i + 1]) + original.getY(ids[i + 2])) / 3 - 186
    const tendon = y < (triceps ? 47 : id === 8 ? -15 : 37)
    triangles[Number(tendon)].push(ids[i], ids[i + 1], ids[i + 2])
  }
  const segments = []
  geom.translate(-elbow.x, -elbow.y, -elbow.z)
  const rest = p.clone()
  for (const [i, faces] of triangles.entries()) {
    if (!faces.length) continue
    const part = new T.BufferGeometry()
    part.setAttribute("position", p)
    part.setAttribute("rest", rest)
    part.boundingBox = new T.Box3()
    for (const v of faces) part.boundingBox.expandByPoint(origin.fromBufferAttribute(p, v))
    part.setIndex(faces)
    part.computeVertexNormals()
    const m = ctx.mesh(i ? distal : id, part, i ? 0xf2d4b6 : shade[index], parent)
    m.frustumCulled = false
    segments.push(part)
  }
  return (amount) => {
    for (let i = 0; i < p.count; i++) {
      origin.fromBufferAttribute(original, i).sub(elbow)
      const y = origin.y
      const weight = 1 - T.MathUtils.smoothstep(y, triceps ? -5 : -17, triceps ? 45 : 82)
      rotated.copy(origin).applyAxisAngle(axis, -amount)
      origin.lerp(rotated, weight)
      const belly = Math.sin(Math.PI * T.MathUtils.clamp((y - 14) / 246, 0, 1))
      const shift = amount * belly * belly
      const gain = triceps ? -2 : id === 8 ? 3 : 9.4
      origin.z += shift * gain
      origin.x += (origin.x + Math.min(y, 245) * 0.186 - (lateral ? 15 : 0)) * shift * (triceps ? -0.064 : 0.106)
      p.setXYZ(i, origin.x, origin.y, origin.z)
    }
    p.needsUpdate = true
    for (const part of segments) {
      part.computeVertexNormals()
      part.boundingSphere = null
      part.boundingBox.makeEmpty()
      for (const v of part.index.array) part.boundingBox.expandByPoint(origin.fromBufferAttribute(p, v))
    }
  }
}

function arm(ctx, style) {
  const { group, mesh, tube, animate } = ctx
  const base = group(),
    forearm = group(base)
  base.scale.setScalar(style === 0 ? 0.188 : 0.211)
  const map = [
    [13, 1],
    [14, 2],
    [15, 3],
    [16, 4],
  ]
  if (!style) map.push([17, 5], [18, 5], [19, 5])
  for (const [idx, id] of map) {
    for (const { geometry, center } of skeleton.get(idx)) {
      if (center.x < 0) continue
      const bone = mesh(id, geometry, id === 3 ? 0xefbe8c : 0xf4cf9c, id >= 3 ? forearm : base)
      bone.position.copy(elbow).negate()
    }
  }
  const deform = []
  if (style !== 2) for (const index of [28, 29]) deform.push(muscleBody(ctx, index, 6, 9, base))
  if (style !== 1) for (const index of [30, 31, 32]) deform.push(muscleBody(ctx, index, 7, 10, base))
  if (style === 1) deform.push(muscleBody(ctx, 33, 8, 8, base))
  tube(
    11,
    [
      [4, -5, 3],
      [12, -3, 13],
      [21, -5, 10],
      [25, -6, 1],
      [18, -6, -4],
      [8, -5, -3],
      [4, -5, 3],
    ],
    2.8,
    0xb7815f,
    forearm,
  )

  animate((t) => {
    const angle = style === 2 ? 1.53 * (1 - cycle(t)) : 0.04 + 1.53 * cycle(t)
    forearm.rotation.x = -angle
    for (const change of deform) change(angle)
  })
}
export default {
  sources: [
    "Biyotik 2026 · Föy 5, s. 13–15",
    ...references,
    "Dirsek açısı ve kasların biçim değişimi öğretim amacıyla şematik olarak canlandırılmıştır.",
  ],
  parts: [
    [
      1,
      "Kürek kemiği",
      "Scapula",
      bones,
      "Omuz kemerinin arka bölümünde yer alır. Pazu kasının iki başı bu kemikten başlar.",
      "Bükücü kası yukarıya doğru izleyerek tutunduğu noktaları bul.",
    ],
    [
      2,
      "Pazu kemiği",
      "Humerus",
      bones,
      "Üst kolun tek kemiğidir. Alt ucunda dirsek eklemine katılır.",
      "Hareket sırasında üst kol sabit kalırken ön kol döner.",
    ],
    [
      3,
      "Ön kol kemiği",
      "Radius",
      bones,
      "Başparmak tarafında uzanan kemiktir. Pazu kasının tendonu dirseğe yakın bölümüne tutunur.",
      "Hareketi başlatıp açık renkli tendonun çektiği noktayı izle.",
    ],
    [
      4,
      "Dirsek kemiği",
      "Ulna",
      bones,
      "Dirseğin arkasındaki çıkıntı bu kemiğin parçasıdır. Açıcı kas burayı çeker.",
      "Ön kol düzleşirken üstteki çıkıntı eklem çevresinde döner.",
    ],
    [
      5,
      "El kemikleri",
      "Ossa manus",
      bones,
      "Elin yükü ön kol aracılığıyla dirseğe iletilir.",
      "Aynı açısal harekette elin izlediği yay, tendonun tutunduğu noktanın izlediğinden daha uzundur.",
    ],
    [
      6,
      "Bükücü kas",
      "Musculus biceps brachii",
      movement,
      "İki başlı pazu kası ön kolu büker. Bu harekette agonist, açılmada antagonist görev üstlenir.",
      "Kol bükülürken kasın ön yüzündeki kabarıklığı izle.",
    ],
    [
      7,
      "Açıcı kas",
      "Musculus triceps brachii",
      movement,
      "Üç başlı arka kol kası dirseği açar. Açılma sırasında agonisttir.",
      "Kasın arkasındaki tendon dirsek kemiğinin çıkıntısına tutunur.",
    ],
    [
      8,
      "Yardımcı bükücü",
      "Musculus brachialis",
      movement,
      "Pazu kasının altında bulunur. Dirseği bükmede onunla aynı yönde, sinerjist olarak çalışır.",
      "Pazu kemiğini dirsek kemiğine bağlayan kası tek başına incele.",
    ],
    [
      9,
      "Bükücü kas tendonu",
      "Tendo musculi bicipitis brachii",
      attachments,
      "Pazu kasının çekme kuvvetini radiusa taşır.",
      "Destek noktası dirsektir. Kuvvet bu noktaya elden daha yakın bir yere uygulanır.",
    ],
    [
      10,
      "Açıcı kas tendonu",
      "Tendo musculi tricipitis brachii",
      attachments,
      "Üç başlı kası dirsek kemiğinin arka çıkıntısına bağlar.",
      "Kol açılırken tendonun dirsek kemiğini arkadan nasıl çektiğini izle.",
    ],
    [
      11,
      "Halka bağ",
      "Ligamentum anulare radii",
      attachments,
      "Radius başını çevreleyip ulnaya bağlar. Kemikler arasındaki ilişkiyi korur.",
      "Kası kemiğe bağlayan tendon ile kemikleri bir arada tutan bağı karşılaştır.",
    ],
  ],
  views: [
    {
      name: "Karşıt kaslar",
      hash: "antagonist",
      eye: [1, 0.12, 0.36],
      labels: [1, 2, 3, 4, 5, 6, 7],
      hint: "Bükülmede pazu kası, açılmada arka kol kası ön kolu çeker. Dirsek dönme noktasıdır.",
      motion: "Bükülme ve açılma",
      seconds: 8,
      samples: [0.5],
      draw: (ctx) => arm(ctx, 0),
    },
    {
      name: "Bükülme",
      hash: "bukulme",
      eye: [1, 0.08, 0.55],
      labels: [1, 2, 3, 6, 8, 9, 11],
      hint: "Açıcı kas kaldırıldı. İki bükücü kasın farklı kemiklere tutunup aynı harekete katıldığını gör.",
      motion: "Sinerjist kaslar",
      seconds: 7,
      samples: [0.5],
      draw: (ctx) => arm(ctx, 1),
    },
    {
      name: "Açılma",
      hash: "acilma",
      eye: [1, 0.06, -0.41],
      labels: [1, 2, 4, 7, 10],
      hint: "Arka taraftan açıcı kasın dirsek kemiğini nasıl çektiğini izle.",
      motion: "Dirseği aç",
      seconds: 7,
      samples: [0.5],
      draw: (ctx) => arm(ctx, 2),
    },
  ],
}
