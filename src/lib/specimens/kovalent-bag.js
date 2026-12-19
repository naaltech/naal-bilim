import { tetrahedron as closeup } from "./lab/molecular.js"
import { arrow, chart, compound, atom, place, palette, num, int, ease, span, mix, sin, cos, exp, PI, tau, loop } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, green, sky, red, plum, jade } = palette

// H–H potansiyel enerjisi (Morse eğrisi): denge uzaklığı 74 pm, bağ enerjisi 436 kJ/mol.
const r0 = 74,
  D = 436,
  beta = 0.035
const energy = (r) => D * ((1 - exp(-beta * (r - r0))) ** 2 - 1)
const distance = (t) => mix(260, r0, ease(span(t, 0, 0.8)))
function hydrogen(c) {
  const left = place(c, [0, 0, 0]),
    right = place(c, [0, 0, 0])
  for (const g of [left, right]) {
    atom(c, 1, "H", [0, 0, 0], 1, g)
    c.ball(2, [0, 0, -1], 7, sky, null, g).scale.z = 2
  }
  const g = chart(c, 3, [10, -20, 0], 46, 40, ink, null, { below: true })
  // x: 50–300 pm, y: −436…+200 kJ/mol (ölçekli)
  const U = (u) => energy(50 + 250 * u) / D
  g.plot(3, (u) => Math.max(-1, Math.min(1, U(u))), rust, 0.45, 120, 0.04, 1)
  const dot = g.dot(3, ink)
  c.animate((t) => {
    const r = distance(t) * 0.1
    left.position.set(-26 - r, 0, 0)
    right.position.set(-26 + r, 0, 0)
    dot.move((distance(t) - 50) / 250, Math.max(-1, energy(distance(t)) / D))
  })
}
// Apolar H₂ ve polar HCl: ortaklaşılan elektron çifti daha elektronegatif atoma kayar.
function polarity(c) {
  compound(c, 4, "H2", [-20, 10, 0], 1.4)
  compound(c, 5, "HCl", [-20, -12, 0], 1.4)
  const pairs = [
    [-20, 10],
    [-20, -12],
  ].map(([x, y]) => c.ball(6, [x, y, 6.5], 1.4, gold))
  const dipole = arrow(c, 7, rust, 0.5)
  c.animate((t) => {
    pairs[0].position.x = -20 + 0.8 * sin(tau * 3 * t)
    pairs[1].position.x = -20 + 2.4 + 0.8 * sin(tau * 3 * t)
    dipole.set([-26, -20, 0], [-10, -20, 0])
  })
}
// Molekül geometrisi: doğrusal, açısal, üçgen piramit ve düzgün dört yüzlü.
function geometry(c) {
  const items = [
    [8, "CO2", -45],
    [9, "H2O", -15],
    [10, "NH3", 15],
    [11, "CH4", 45],
  ].map(([id, name, x]) => compound(c, id, name, [x, 0, 0], 1.2))
  // Ortaklanmamış elektron çiftleri: O üzerinde iki, N üzerinde bir.
  const lone = (g, p) => c.ball(12, p, [1.6, 3, 1.6], gold, null, g)
  const w = items[1].group,
    n = items[2].group
  lone(w, [-2.4, 4, 1.5]).rotation.z = 0.5
  lone(w, [2.4, 4, -1.5]).rotation.z = -0.5
  lone(n, [0, 6, 0])
  const dips = [arrow(c, 13, rust, 0.45), arrow(c, 13, rust, 0.45)]
  c.animate((t) => {
    items.forEach(({ group }) => group.rotation.set(0.2, tau * t * 0.5, 0))
    dips[0].set([-15, -9, 0], [-15, -3, 0])
    dips[1].set([15, -9, 0], [15, -3, 0])
  })
}

export default {
  sources: ["Kimya 9 · MEB ders kitabı · 2. tema, 2.1.3–2.1.5. Kovalent Bağ, Lewis Nokta Yapısı, Molekül Polarlığı, s. 125–138"],
  parts: [
    ...closeup.parts,
    [1, "Hidrojen atomları", "H", "Bağ oluşumu", "Her biri bir elektronunu ortaklaşa kullanarak kararlı hâle geçer.", "Kovalent bağ genellikle ametal atomları arasında oluşur."],
    [2, "Elektron bulutları", "1s orbitalleri", "Bağ oluşumu", "Atomlar yaklaşınca orbitaller örtüşür ve ortak bir elektron çifti oluşur.", "Örtüşme ne kadar büyükse bağ o kadar güçlüdür."],
    [3, "Potansiyel enerji grafiği", "Enerji–uzaklık", "Bağ oluşumu", "Atomlar 74 pm uzaklıktayken enerji en düşüktür; bu uzaklık bağ uzunluğudur.", "H–H bağını koparmak için 436 kJ/mol enerji gerekir."],
    [4, "H₂", "Apolar kovalent bağ", "Polarlık", "Aynı atomlar elektron çiftini eşit çeker.", "Elektronegatiflik farkı sıfırdır."],
    [5, "HCl", "Polar kovalent bağ", "Polarlık", "Klor elektron çiftini daha çok çeker; Cl kısmi negatif (δ⁻), H kısmi pozitif (δ⁺) olur.", "Elektronegatiflik farkı 3,16 − 2,20 = 0,96."],
    [6, "Ortaklaşılan elektron çifti", "Bağ elektronları", "Polarlık", "Altın renkli küre elektron çiftinin ortalama konumunu gösterir.", "HCl'de çift klora daha yakındır."],
    [7, "Dipol", "δ⁺ → δ⁻", "Polarlık", "Molekülde pozitif ve negatif uçlar oluşur.", "Ok kısmi negatif uca doğrudur."],
    [8, "CO₂", "Doğrusal, 180°", "Molekül geometrisi", "Bağlar polardır ama simetri nedeniyle dipoller birbirini götürür: apolar molekül.", "Lewis yapısı: O=C=O"],
    [9, "H₂O", "Açısal, 104,5°", "Molekül geometrisi", "İki ortaklanmamış elektron çifti bağları sıkıştırır; molekül polardır.", "Suyun pek çok özelliği polarlığından gelir."],
    [10, "NH₃", "Üçgen piramit, 107°", "Molekül geometrisi", "Azot üzerindeki ortaklanmamış çift molekülü piramit yapar; molekül polardır.", "Amonyak gübre üretiminde kullanılır."],
    [11, "CH₄", "Düzgün dört yüzlü, 109,5°", "Molekül geometrisi", "Simetrik yapısı nedeniyle apolardır.", "Doğal gazın ana bileşenidir."],
    [12, "Ortaklanmamış elektron çiftleri", "Bağ yapmayan çiftler", "Molekül geometrisi", "Bağ çiftlerinden daha çok yer kaplar ve bağ açısını küçültür.", "Lewis yapısında nokta çifti olarak gösterilir."],
    [13, "Dipol momenti", "Polar moleküller", "Molekül geometrisi", "H₂O ve NH₃'ün net dipolü vardır.", "Polar moleküller elektrik alanında yönlenir."],
  ],
  views: [
    closeup.view,
    {
      name: "Bağ oluşumu",
      hash: "olusum",
      labels: [1, 2, 3],
      hint: "İki hidrojen atomunu yaklaştır.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [1],
      draw: hydrogen,
      caption: (t) => "Uzaklık " + int(distance(t)) + " pm · potansiyel enerji " + int(energy(distance(t))) + " kJ/mol.",
    },
    {
      name: "Polarlık",
      hash: "polarlik",
      labels: [4, 5, 6, 7],
      hint: "Elektron çiftinin konumunu karşılaştır.",
      motion: "Zaman",
      eye: [0, 0, 1],
      samples: [0.5],
      draw: polarity,
      caption: () => "H₂ apolar, HCl polar kovalent bağlıdır.",
    },
    {
      name: "Molekül geometrisi",
      hash: "geometri",
      labels: [8, 9, 10, 11, 12, 13],
      hint: "Molekülleri çevirerek incele.",
      motion: "Dönüş",
      eye: [0, 0.2, 1],
      samples: [0.1],
      draw: geometry,
      caption: () => "CO₂ ve CH₄ apolar, H₂O ve NH₃ polar moleküllerdir.",
    },
  ],
}
