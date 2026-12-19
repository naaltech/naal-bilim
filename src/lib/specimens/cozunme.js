import { hydration as closeup } from "./lab/molecular.js"
import { glass, liquid, compound, molecule, place, palette, seeded, bounce, ease, span, mix, sin, cos, tau, PI, loop, show } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, aqua, white, green, iris, sky, cream, lime } = palette

function beakerScene(c, id = 0, color = aqua) {
  glass(c, 0, [0, -18, 0], 20, 38, blue)
  return liquid(c, id, [0, -18, 0], 19.4, 32, color)
}
// NaCl kristali suda çözünürken iyonlar sırayla kristalden kopar ve su molekülleriyle sarılır.
function ionic(c) {
  beakerScene(c, 4)
  const rand = seeded(31)
  const a = 3.6
  const ions = []
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 2; k++) {
        const na = (i + j + k) % 2 === 0
        const home = [(i - 1) * a, -15 + j * a, 3 + k * a]
        const g = place(c, home)
        c.ball(1, [0, 0, 0], na ? 1.3 : 2.1, na ? iris : green, null, g)
        // Hidratasyon: dört küçük su molekülü (Na⁺'ya O, Cl⁻'ye H ucu dönük).
        const shell = place(c, [0, 0, 0], 0.32, null, g)
        loop(4, (u) => {
          const ang = u * tau
          const R = na ? 9 : 11
          compound(c, na ? 2 : 3, "H2O", [R * cos(ang), R * sin(ang), 0], 1, shell, [0, 0, ang + (na ? PI / 2 : -PI / 2)])
        })
        const dist = Math.hypot(home[0], home[1] + 11.4, home[2] - 4.8)
        ions.push({ home, g, shell, dist, dir: [rand() * 2 - 1, rand() * 0.8 + 0.4, rand() * 0.6 - 0.3], ph: rand() * tau })
      }
  // Dıştaki iyonlar önce kopar.
  ions.sort((p, q) => q.dist - p.dist).forEach((ion, i) => (ion.at = 0.08 + (0.75 * i) / ions.length))
  c.animate((t) => {
    for (const { home, g, shell, dir, ph, at } of ions) {
      const s = Math.max(0, t - at)
      const k = ease(span(t, at, at + 0.08))
      g.position.set(bounce(home[0] + dir[0] * 90 * s, 15), -2 + bounce(home[1] + 2 + dir[1] * 90 * s, 14), home[2] + dir[2] * 30 * s * 0.2)
      if (s === 0) g.position.set(...home)
      show(shell, k > 0, 0.32 * k)
      g.rotation.z = sin(tau * t + ph) * 0.4
    }
  })
}
// Şeker (glukoz halkası, şematik) moleküler olarak çözünür: moleküller bozulmadan ayrılır.
const ring = [
  [
    ["C", 0, 4, 0],
    ["C", 3.5, 2, 0],
    ["C", 3.5, -2, 0],
    ["C", 0, -4, 0],
    ["C", -3.5, -2, 0],
    ["O", -3.5, 2, 0],
    ["O", 6.6, 3.8, 0],
    ["O", -6.6, -3.8, 0],
  ],
  [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 6], [4, 7]],
]
function molecular(c) {
  beakerScene(c, 4)
  const rand = seeded(8)
  const mols = loop(8, (u, i) => {
    const home = [(i % 4 - 1.5) * 5, -14 + Math.floor(i / 4) * 4.4, 2]
    const m = molecule(c, 5, ring[0], ring[1], home, 0.55)
    return { home, m: m.group, at: 0.1 + 0.08 * (7 - i), dir: [rand() * 2 - 1, rand() * 0.6 + 0.4], spin: rand() * 2 }
  })
  c.animate((t) => {
    for (const { home, m, at, dir, spin } of mols) {
      const s = Math.max(0, t - at)
      m.position.set(bounce(home[0] + dir[0] * 80 * s, 14), -2 + bounce(home[1] + 2 + dir[1] * 80 * s, 13), home[2])
      m.rotation.set(0.3, 0, spin * s * 6)
    }
  })
}
// Benzer benzeri çözer: su–yağ ayrışır, su–etil alkol karışır.
function like(c) {
  const rand = seeded(5)
  const pairs = [
    [-24, 7, gold, false],
    [24, 9, lime, true],
  ].map(([x, id, color, mixes]) => {
    glass(c, 0, [x, -18, 0], 14, 36, blue)
    const items = loop(36, (u, i) => {
      const polar = i % 2 === 0
      const mixed = [x + (rand() - 0.5) * 22, -16 + rand() * 26, (rand() - 0.5) * 16]
      const layer = [x + (rand() - 0.5) * 22, polar ? -16 + rand() * 12 : -2 + rand() * 12, (rand() - 0.5) * 16]
      return { from: mixes ? layer : mixed, to: mixes ? mixed : layer, m: c.ball(polar ? 6 : id, [0, 0, 0], 1.6, polar ? sky : color) }
    })
    return items
  })
  c.animate((t) => {
    const k = ease(span(t, 0.1, 0.9))
    for (const list of pairs)
      for (const { from, to, m } of list) m.position.set(mix(from[0], to[0], k), mix(from[1], to[1], k), mix(from[2], to[2], k))
  })
}

export default {
  sources: ["Kimya 10 · MEB ders kitabı · 2. tema, 2.1.1–2.1.3. Çözünme Süreci, Çözünebilirlik ve Çözünme Olayının Sınıflandırılması, s. 147–166"],
  parts: [
    ...closeup.parts,
    [1, "Tuz kristali", "NaCl(k)", "İyonik çözünme", "Su molekülleri kristalin yüzeyindeki iyonları çekerek koparır.", "Önce köşe ve kenardaki iyonlar ayrılır."],
    [2, "Hidratlanmış Na⁺", "Na⁺(suda)", "İyonik çözünme", "Su moleküllerinin O uçları katyona yönelir.", "İyonik çözünmede çözelti elektriği iletir."],
    [3, "Hidratlanmış Cl⁻", "Cl⁻(suda)", "İyonik çözünme", "Su moleküllerinin H uçları anyona yönelir.", "NaCl(k) → Na⁺(suda) + Cl⁻(suda)"],
    [4, "Su", "Çözücü", "İyonik çözünme", "Polar bir çözücüdür.", "Çözücü–çözünen etkileşimi, çözünen tanecikleri arasındaki etkileşimi yenmelidir."],
    [5, "Şeker molekülleri", "Moleküler çözünme", "Moleküler çözünme", "Moleküller birbirinden ayrılır ama bozulmaz; iyon oluşmaz.", "Şekerli su elektriği iletmez."],
    [6, "Su molekülleri", "Polar", "Benzer benzeri çözer", "Polar maddeler polar çözücülerde çözünür.", "Benzer benzeri çözer."],
    [7, "Yağ molekülleri", "Apolar", "Benzer benzeri çözer", "Su ile karışmaz; yoğunluğu küçük olduğundan üste çıkar.", "Su–yağ karışımı heterojendir."],
    [9, "Etil alkol molekülleri", "Polar, hidrojen bağı yapar", "Benzer benzeri çözer", "Su ile her oranda karışır ve homojen çözelti oluşturur.", "Kolonya su–alkol çözeltisidir."],
  ],
  views: [
    closeup.view,
    {
      name: "İyonik çözünme",
      hash: "iyonik",
      labels: [1, 2, 3, 4],
      hint: "Tuzu suya at.",
      motion: "Zaman",
      eye: [0, 0.2, 1],
      samples: [0.5],
      draw: ionic,
      caption: (t) => (t < 0.85 ? "İyonlar kristalden koparak su molekülleriyle sarılıyor." : "Tuz tamamen çözündü: NaCl(k) → Na⁺(suda) + Cl⁻(suda)"),
    },
    {
      name: "Moleküler çözünme",
      hash: "molekuler",
      labels: [5, 4],
      hint: "Şekeri suya at.",
      motion: "Zaman",
      eye: [0, 0.2, 1],
      samples: [0.6],
      draw: molecular,
      caption: () => "C₆H₁₂O₆(k) → C₆H₁₂O₆(suda): moleküller ayrılır, bozulmaz.",
    },
    {
      name: "Benzer benzeri çözer",
      hash: "benzer",
      labels: [6, 7, 9],
      hint: "Kapları çalkala ve beklet.",
      motion: "Zaman",
      eye: [0, 0.15, 1],
      samples: [1],
      draw: like,
      caption: (t) => (t < 0.5 ? "Karışımlar bekletiliyor." : "Solda su ve yağ iki faza ayrıldı; sağda su ve alkol tek fazlı çözelti oluşturdu."),
    },
  ],
}
