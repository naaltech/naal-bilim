import { hydrogenNetwork as closeup } from "./lab/molecular.js"
import { compound, dashes, dashed, place, palette, sin, cos, PI, tau, loop } from "./lab/kit.js"
const atan2 = Math.atan2
const { rust, blue, gold, ink, steel, green, sky, iris, plum, aqua } = palette

// Dipol–dipol: HCl molekülleri δ⁺ ucu komşunun δ⁻ ucuna dönük dizilir.
function dipoles(c) {
  const s = 1.2
  const rows = [-13, 0, 13]
  const mols = []
  rows.forEach((y, j) =>
    loop(4, (u, i) => {
      const x = -27 + 18 * i + (j % 2 ? 9 : 0)
      mols.push({ x, y, m: compound(c, 1, "HCl", [x, y, 0], s).group })
    }),
  )
  const links = loop(9, () => dashes(c, 2, gold, 5, 0.3))
  c.animate((t) => {
    mols.forEach(({ x, y, m }, k) => m.position.set(x + 0.7 * sin(tau * 2 * t + k), y + 0.7 * cos(tau * 2 * t + k * 1.7), 0))
    // Her satırda Cl (sağ uç) ile sağdaki komşunun H'si (sol uç) arasında etkileşim.
    let n = 0
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 3; i++) {
        const a = mols[j * 4 + i].m.position,
          b = mols[j * 4 + i + 1].m.position
        links[n++].set([a.x + 3.1 * s + 4, a.y, 0], [b.x - 3.6 * s - 2.6, b.y, 0])
      }
  })
}
// Hidrojen bağı: merkezdeki su molekülü iki H'siyle iki komşuya, iki ortaklanmamış çiftiyle iki komşudan H bağı kurar.
const OH = Math.hypot(4.6, 3.6),
  hAngle = atan2(-3.6, -4.6) // su şeklinde O→H yönü (sol H)
function water(c, id, center, toward, parent) {
  // Sol H'si "toward" yönüne bakacak biçimde döndür.
  const rot = toward - hAngle
  return compound(c, id, "H2O", center, 1, parent, [0, 0, rot])
}
function hbonds(c) {
  const g = place(c, [0, 0, 0])
  compound(c, 3, "H2O", [0, 0, 0], 1, g)
  const L = 11 // H···O uzaklığı (şematik olarak uzatıldı)
  // Merkezin H'leri iki komşunun O atomuna bağ verir.
  for (const h of [
    [-4.6, -3.6],
    [4.6, -3.6],
  ]) {
    const d = [h[0] / OH, h[1] / OH]
    const o = [h[0] + L * d[0], h[1] + L * d[1], 0]
    // Alıcı molekülün ortaklanmamış çiftleri (şekilde +y) merkeze bakar.
    compound(c, 3, "H2O", o, 1, g, [0, 0, atan2(d[0], -d[1])])
    dashed(c, 4, [h[0] + 2.2 * d[0], h[1] + 2.2 * d[1], 0], [o[0] - 3 * d[0], o[1] - 3 * d[1], 0], gold, 0.35, 1.2, g)
  }
  // İki komşunun H'si merkezdeki O'nun ortaklanmamış çiftlerine yönelir.
  for (const d of [
    [-0.6, 0.8],
    [0.6, 0.8],
  ]) {
    const hpos = [L * d[0], L * d[1]]
    const o = [hpos[0] + OH * d[0], hpos[1] + OH * d[1], 0]
    water(c, 3, o, atan2(-d[1], -d[0]), g)
    dashed(c, 4, [3.2 * d[0], 3.2 * d[1], 0], [hpos[0] - 2.2 * d[0], hpos[1] - 2.2 * d[1], 0], gold, 0.35, 1.2, g)
  }
  c.animate((t) => g.rotation.set(0, 0.6 * sin(tau * t), 0))
}
// London kuvvetleri: anlık dipol komşu atomda dipol oluşturur.
function london(c) {
  const clouds = [-11, 11].map((x, i) => {
    c.ball(7, [x, 0, 0], 2, ink)
    const cloud = c.ball(i ? 6 : 5, [x, 0, -2], 8, i ? plum : sky)
    cloud.scale.z = 3
    return { x, cloud }
  })
  c.animate((t) => {
    const s = 3 * sin(tau * 3 * t)
    // Sol bulut sola kayınca sağ atomun bulutu da sola çekilir: iki dipol aynı yönde.
    clouds.forEach(({ x, cloud }, i) => cloud.position.set(x + s * (i ? 0.8 : 1), 0, -2))
  })
}
// İyon–dipol: Na⁺ çevresinde O uçları, Cl⁻ çevresinde H uçları iyona yönelir.
function hydration(c) {
  const g = place(c, [0, 0, 0])
  const ions = [
    [8, -24, 2.4, iris, 1],
    [9, 24, 4, green, -1],
  ]
  for (const [id, x, r, color, sign] of ions) {
    c.ball(id, [x, 0, 0], r, color, null, g)
    loop(6, (u) => {
      const a = u * tau
      const d = [cos(a), sin(a)]
      const R = sign > 0 ? 9.5 : 11
      // Su molekülünün dipolü (O → H'lerin ortası) şekilde −y yönündedir.
      const rot = sign > 0 ? a + PI / 2 : a - PI / 2
      compound(c, 10, "H2O", [x + R * d[0], R * d[1], 0], 0.8, g, [0, 0, rot])
    })
  }
  c.animate((t) => g.rotation.set(0, 0.5 * sin(tau * t), 0))
}

export default {
  sources: ["Kimya 9 · MEB ders kitabı · 2. tema, 2.2.1. Moleküller Arası Etkileşimler, s. 147–158"],
  parts: [
    ...closeup.parts,
    [1, "HCl molekülleri", "Polar moleküller", "Dipol–dipol", "Kalıcı dipolleri vardır.", "Hidrojen klorür oda koşullarında gazdır."],
    [2, "Dipol–dipol etkileşimi", "δ⁺ ··· δ⁻", "Dipol–dipol", "Bir molekülün pozitif ucu komşusunun negatif ucunu çeker.", "Kovalent bağdan çok daha zayıftır."],
    [3, "Su molekülleri", "H₂O", "Hidrojen bağı", "Her su molekülü dört komşusuyla hidrojen bağı kurabilir.", "Buzun açık yapısı ve suyun yüksek kaynama noktası hidrojen bağlarından gelir."],
    [4, "Hidrojen bağı", "O–H ··· O", "Hidrojen bağı", "F, O veya N'ye bağlı H atomu ile komşu moleküldeki F, O veya N'nin ortaklanmamış çifti arasındaki etkileşimdir.", "Nötr moleküller arasındaki etkileşimlerin en güçlüsüdür."],
    [5, "Anlık dipol", "Elektron bulutu", "London kuvvetleri", "Elektronların hareketiyle bulut bir an bir yana kayar.", "Bütün moleküller arasında vardır."],
    [6, "İndüklenmiş dipol", "Komşu atom", "London kuvvetleri", "Anlık dipol komşu atomun bulutunu da kaydırır; iki dipol birbirini çeker.", "Molekül büyüdükçe London kuvvetleri güçlenir."],
    [7, "Çekirdekler", "Soy gaz atomları", "London kuvvetleri", "Apolar atomlar arasında yalnızca London kuvvetleri etkindir.", "Argonun −186 °C'de sıvılaşması bu kuvvetlerle olur."],
    [8, "Na⁺ iyonu", "Katyon", "İyon–dipol", "Su moleküllerinin kısmi negatif O uçları katyona yönelir.", "Tuz suda çözünürken iyonlar böyle sarılır."],
    [9, "Cl⁻ iyonu", "Anyon", "İyon–dipol", "Su moleküllerinin kısmi pozitif H uçları anyona yönelir.", "Bu olaya hidratasyon denir."],
    [10, "Hidratasyon kabuğu", "Su molekülleri", "İyon–dipol", "İyonu saran su molekülleri iyonu çözeltide kararlı tutar.", "İyon–dipol etkileşimi hidrojen bağından güçlüdür."],
  ],
  views: [
    closeup.view,
    {
      name: "Dipol–dipol",
      hash: "dipol",
      labels: [1, 2],
      hint: "Polar moleküllerin dizilişini incele.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.3],
      draw: dipoles,
      caption: () => "Polar moleküller zıt uçlarıyla birbirine yönelir.",
    },
    {
      name: "Hidrojen bağı",
      hash: "hidrojen",
      labels: [3, 4],
      hint: "Su molekülleri arasındaki bağları incele.",
      motion: "Dönüş",
      eye: [0, 0, 1],
      samples: [0],
      draw: hbonds,
      caption: () => "Hidrojen bağı (kesikli çizgiler) kovalent O–H bağından uzun ve zayıftır.",
    },
    {
      name: "London kuvvetleri",
      hash: "london",
      labels: [5, 6, 7],
      hint: "Elektron bulutlarının hareketini izle.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.08],
      draw: london,
      caption: () => "Anlık ve indüklenmiş dipoller arasındaki kısa ömürlü çekim.",
    },
    {
      name: "İyon–dipol",
      hash: "iyon",
      labels: [8, 9, 10],
      hint: "İyonların çevresindeki su moleküllerini incele.",
      motion: "Dönüş",
      eye: [0, 0, 1],
      samples: [0],
      draw: hydration,
      caption: () => "Na⁺ iyonuna O uçları, Cl⁻ iyonuna H uçları yönelir.",
    },
  ],
}
