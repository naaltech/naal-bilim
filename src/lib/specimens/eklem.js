import * as T from "three"
import { readAtlas, references } from "./hareket/atlas.js"
import { cycle, series, TAU } from "./hareket/sekil.js"

const [kneeBones, skeleton] = await Promise.all([
  readAtlas(new URL("./hareket/diz.bin", import.meta.url)),
  readAtlas(new URL("./hareket/kemikler.bin", import.meta.url)),
])
const bones = "Diz eklemi",
  soft = "Bağlar ve kıkırdaklar",
  synovium = "Oynar eklem kesiti",
  other = "Diğer eklem çeşitleri"

function meniscus(ctx, parent, sign) {
  const x = sign * 20,
    y = sign > 0 ? -25 : -28
  const shape = new T.Shape()
  shape.absellipse(0, 0, 17, 23, -2.08, 2.08, false)
  shape.absellipse(-2.4, 0, 11, 17, 2.08, -2.08, true)
  shape.closePath()
  const geom = new T.ExtrudeGeometry(shape, {
    depth: 3.1,
    bevelThickness: 0.95,
    bevelSize: 0.96,
    bevelSegments: 3,
    curveSegments: 48,
  })
  geom
    .rotateX(-Math.PI / 2)
    .rotateY(sign === 1 ? 0 : Math.PI)
    .translate(x, y, 5)
  ctx.mesh(6, geom, 0x6798a8, parent)
}

function knee(ctx, exposed) {
  const { group, mesh, tube, animate } = ctx
  const shank = group(),
    patella = group()
  for (let id = 1; id <= (exposed ? 3 : 4); id++) {
    mesh(
      id,
      kneeBones.get(id)[0].geometry,
      id === 3 ? 0xe3b788 : 0xf2ce97,
      id === 1 ? null : id === 4 ? patella : shank,
    )
  }
  mesh(5, kneeBones.get(5)[0].geometry, 0x9ecbd3)
  mesh(5, kneeBones.get(6)[0].geometry, 0x9ecbd3, shank)
  for (const s of [-1, 1]) meniscus(ctx, shank, s)
  const attachments = []
  function band(id, a, b, r, tone, anchor, from = null) {
    const f = group()
    tube(
      id,
      [
        [0, 0, 0],
        [0, 0.5, 0],
        [0, 1, 0],
      ],
      [r, r * 0.76, r],
      tone,
      f,
    )
    attachments.push({ f, a: new T.Vector3(...a), b: new T.Vector3(...b), anchor, from })
  }
  for (let j = -2; j <= 2; j++) {
    band(7, [10 + j * 1.45, -8, -9], [-5 + j * 1.31, -30, 14], 1.41, 0xf5d58a, shank)
    band(8, [-9 + j * 1.56, -7, 11], [6 + j * 1.32, -32, -10], 1.54, 0xd4ae6f, shank)
    for (const s of [-1, 1])
      band(
        9,
        [s * 37, -1, j * 2],
        [s * (s > 0 ? 34 : 24), -51, s > 0 ? j * 1.52 - 12 : j * 2 + 6],
        1.8,
        0xeed597,
        shank,
      )
    if (!exposed) {
      band(10, [6 + j * 3, -22, 41], [6 + j * 2.45, -62, 35], 2.1, 0xe7c086, shank, patella)
      band(11, [6 + j * 4, 71, 31], [7 + j * 3.4, 3, 39], 2.55, 0xf4dcb4, patella)
    }
  }
  const base = new T.Vector3(),
    tip = new T.Vector3(),
    v = new T.Vector3(),
    up = new T.Vector3(0, 1, 0)
  animate((t) => {
    const k = cycle(t)
    const angle = exposed ? 0 : 1.05 * k
    shank.rotation.x = angle
    shank.position.set(0, exposed ? -17 - 17 * k : -4, -2 * k)
    patella.rotation.x = angle * 0.47
    patella.position.set(0, -9 * k, 3 - 5 * k)
    for (const { f, a, b, anchor, from } of attachments) {
      base.copy(a)
      if (from) base.applyQuaternion(from.quaternion).add(from.position)
      tip.copy(b).applyQuaternion(anchor.quaternion).add(anchor.position)
      v.subVectors(tip, base)
      f.position.copy(base)
      f.scale.y = v.length()
      f.quaternion.setFromUnitVectors(up, v.normalize())
    }
  })
}

function capsule(ctx) {
  const { tube, ball, mesh } = ctx
  for (const s of [-1, 1]) {
    const y = s * 29
    tube(
      s === 1 ? 1 : 2,
      [
        [0, s * 66, 0],
        [0, s * 51, 0],
        [0, s * 37, 0],
        [0, y, 0],
      ],
      [16, 16.6, 23, 25],
      0xefca98,
    )
    ball(s === 1 ? 1 : 2, [0, y, 0], [25, 21, 23], 0xf2cd98)
    ball(5, [0, 19 * s, 0], [25, 14.12, 23.3], 0x8cc5d3)
  }
  ball(14, [0, 0, 0], [29, 6.8, 24], 0x6baec9)
  for (const [id, r, c] of [
    [12, 33, 0xd28c65],
    [13, 30, 0xc55f5a],
  ]) {
    const profile = [
      [15.8, -51],
      [r * 0.65, -42],
      [r * 0.9, -27],
      [r, -9],
      [r, 9],
      [r * 0.9, 27],
      [r * 0.65, 42],
      [15.8, 51],
    ]
    const points = [
      ...profile,
      ...profile
        .slice()
        .reverse()
        .map(([x, y]) => [x - 1.75, y]),
      profile[0],
    ]
    mesh(
      id,
      new T.LatheGeometry(
        points.map((p) => new T.Vector2(...p)),
        80,
        1.1,
        TAU - 2.2,
      ),
      c,
    )
  }
  for (const s of [-1, 1])
    series(6, (i) => {
      const z = 2 * i - 5
      tube(
        9,
        [
          [s * 17, 46, z],
          [s * 30, 29, z],
          [s * 34.1, 0, z],
          [s * 30, -29, z],
          [s * 17, -46, z],
        ],
        [1.6, 1.33, 1.22, 1.41, 1.65],
        0xeec891,
      )
    })
  series(10, (i) => {
    const a = 1.13 + (i * (TAU - 2.26)) / 9
    const p = (y, r) => [r * Math.sin(a), y, r * Math.cos(a)]
    tube(12, [p(-40, 22), p(-24, 30), p(0, 33), p(24, 30), p(40, 22)], 0.62, 0xe9ad86)
  })
}

function connections(ctx, head) {
  const g = ctx.group()
  g.scale.setScalar(head ? 0.56 : 0.97)
  if (head) {
    for (const id of [1, 2, 3])
      for (const { geometry, center } of skeleton.get(id)) {
        const bone = id === 2 ? 18 : 17
        const m = ctx.mesh(
          bone,
          geometry,
          id === 2 ? 0xe2a576 : id === 3 ? 0xeebd90 : center.y > 700 ? 0xf1d5a0 : 0xe8b889,
          g,
        )
        m.position.set(0, -680, -78)
      }
  } else {
    const vert = skeleton
      .get(6)
      .slice()
      .sort((a, b) => a.center.y - b.center.y)
    const low = vert[1].center.y,
      high = vert[3].center.y
    for (const id of [6, 7])
      for (const { geometry, center } of skeleton.get(id)) {
        if (center.y < low || center.y > high) continue
        const m = ctx.mesh(id === 6 ? 15 : 16, geometry, id === 6 ? 0xf0c891 : 0x78aebc, g)
        m.position.set(0, -(low + high) / 2, -61)
      }
  }
}

export default {
  sources: [
    "Biyotik 2026 · Föy 5, s. 9–10",
    ...references,
    "Diz çevresindeki bağlar, kıkırdaklar ve dönme hareketi şematiktir. Kapsül görünümü genel bir oynar eklem kesitidir.",
  ],
  parts: [
    [
      1,
      "Uyluk kemiği",
      "Femur",
      bones,
      "Alt ucundaki iki yuvarlak çıkıntı kaval kemiğiyle eklem yapar.",
      "Sabit tuttuğumuz uyluk kemiğinin altındaki hareketi izle.",
    ],
    [
      2,
      "Kaval kemiği",
      "Tibia",
      bones,
      "Dizde uyluktan gelen yükü taşıyan geniş eklem yüzünü oluşturur.",
      "Diz bükülürken kaval kemiğinin gövdesi arkaya doğru döner.",
    ],
    [
      3,
      "Baldır kemiği",
      "Fibula",
      bones,
      "Kaval kemiğinin dış yanında yer alır. Uyluk kemiğiyle doğrudan eklem yapmaz.",
      "Üst ucunda dış yan bağın tutunduğu çıkıntıya bak.",
    ],
    [
      4,
      "Diz kapağı",
      "Patella",
      bones,
      "Dizin önünde, uyluk kasının tendonu içinde gelişen kemiktir.",
      "Diz bükülürken uyluk kemiğinin önünde kayar.",
    ],
    [
      5,
      "Eklem kıkırdağı",
      "Cartilago articularis",
      soft,
      "Kemiklerin temas yüzünü kaplayan hiyalin kıkırdak sürtünmeyi azaltır.",
      "Açık mavi örtüyü daha koyu renkli menisküsten ayırt et.",
    ],
    [
      6,
      "Menisküs",
      "Meniscus",
      soft,
      "Fibröz kıkırdaktan oluşan yarımay biçimli yastıktır. Yükü dağıtır ve yüzeylerin uyumuna katkıda bulunur.",
      "İç görünümü yukarıdan inceleyerek iki menisküsü karşılaştır.",
    ],
    [
      7,
      "Ön çapraz bağ",
      "Ligamentum cruciatum anterius",
      soft,
      "Kaval kemiğinin uyluğa göre öne doğru aşırı kaymasını sınırlar.",
      "Kaval kemiği üzerindeki ön tutunma noktasından yukarı ve arkaya uzanır.",
    ],
    [
      8,
      "Arka çapraz bağ",
      "Ligamentum cruciatum posterius",
      soft,
      "Kaval kemiğinin uyluğa göre arkaya doğru aşırı kaymasını sınırlar.",
      "Ön çapraz bağla kesiştiği bölgeyi arka taraftan incele.",
    ],
    [
      9,
      "Yan bağlar",
      "Ligamenta collateralia",
      soft,
      "Kemikleri bağlayarak dizin yana doğru aşırı hareketine karşı koyar.",
      "Çapraz bağların aksine eklemin iki yanında uzanırlar.",
    ],
    [
      10,
      "Diz kapağı bağı",
      "Ligamentum patellae",
      soft,
      "Diz kapağını kaval kemiğinin önündeki çıkıntıya bağlar.",
      "Kasın çekme kuvvetinin diz kapağından kaval kemiğine aktarılmasını izle.",
    ],
    [
      11,
      "Kas tendonu",
      "Tendo musculi quadricipitis femoris",
      soft,
      "Dizi açan dört başlı uyluk kasını diz kapağına bağlar.",
      "Diz kapağının üstünde tendon, altında bağ yer alır.",
    ],
    [
      12,
      "Eklem kapsülü",
      "Capsula articularis",
      synovium,
      "Kemik uçlarını çevreleyen dayanıklı bağ dokusu kılıfıdır.",
      "Ön yüzü açılmış kapsülün dış katmanını takip et.",
    ],
    [
      13,
      "Sinoviyal zar",
      "Membrana synovialis",
      synovium,
      "Kapsülün içini döşeyen zar sinoviyal sıvıyı üretir.",
      "Kapsülün iç kenarındaki kırmızı katmanı bul.",
    ],
    [
      14,
      "Sinoviyal sıvı",
      "Synovia",
      synovium,
      "Eklem boşluğunda kayganlık sağlar. Damarsız eklem kıkırdağının beslenmesine katkıda bulunur.",
      "Görülebilmesi için sıvı tabakası kalın gösterilmiştir.",
    ],
    [
      15,
      "Bel omurları",
      "Vertebrae lumbales",
      other,
      "Komşu omur gövdeleri diskler aracılığıyla yarı oynar bağlantılar kurar.",
      "Çok sayıda küçük hareket omurganın öne eğilmesini sağlar.",
    ],
    [
      16,
      "Omurlar arası disk",
      "Discus intervertebralis",
      other,
      "Dışında dayanıklı lifli bir halka, içinde daha yumuşak bir çekirdek bulunur. Basıncı dağıtır.",
      "İki omur gövdesinin arasındaki mavi yapıyı incele.",
    ],
    [
      17,
      "Kafatası kemikleri",
      "Ossa cranii",
      other,
      "Kafatasındaki dikişler oynamaz eklem örnekleridir. Bu bağlantılar beynin çevresinde sağlam bir koruyucu yapı oluşturur.",
      "Tepe ile alın kemiği arasındaki sınırı takip et.",
    ],
    [
      18,
      "Alt çene",
      "Mandibula",
      other,
      "Şakak kemiğiyle oynar eklem yapar. Çiğneme ve konuşma sırasında hareket eder.",
      "Alt çenenin arka bölümünde eklem yapan yuvarlak ucu bul.",
    ],
  ],
  views: [
    {
      name: "Diz",
      hash: "diz",
      labels: [1, 2, 3, 4, 6, 9, 10, 11],
      hint: "Kaval kemiği hareket ederken diz kapağının konumunu izle. Çevre kasları kaldırıldı.",
      eye: [0.84, 0.21, 1],
      motion: "Dizi bük",
      samples: [0.5],
      draw: (ctx) => knee(ctx, false),
    },
    {
      name: "İç bağlar",
      hash: "baglar",
      labels: [1, 2, 5, 6, 7, 8, 9],
      hint: "Kapağı kaldırılmış dizin iki yüzü inceleme için ayrıldı. Açılma mesafesi temsilîdir.",
      eye: [0.15, 0.42, 1],
      motion: "Yüzeyleri ayır",
      samples: [0.5],
      draw: (ctx) => knee(ctx, true),
    },
    {
      name: "Kapsül",
      hash: "kapsul",
      labels: [5, 9, 12, 13, 14],
      hint: "Genel bir oynar eklem kesitinde kapsül, zar ve eklem sıvısını dıştan içe incele.",
      eye: [0.36, 0.18, 1],
      draw: capsule,
    },
    {
      name: "Yarı oynar",
      hash: "yari",
      labels: [15, 16],
      hint: "Komşu omur gövdelerinin arasında bulunan diskler sınırlı harekete izin verir.",
      eye: [0.89, 0.4, 1],
      draw: (ctx) => connections(ctx, false),
    },
    {
      name: "Oynamaz",
      hash: "sutur",
      labels: [17, 18],
      hint: "Kafatasındaki dikişler oynamaz eklemdir. Alt çenenin şakak kemiğiyle yaptığı eklem hareketlidir.",
      eye: [1, 0.43, 0.57],
      draw: (ctx) => connections(ctx, true),
    },
  ],
}
