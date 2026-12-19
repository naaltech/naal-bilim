import { kinetic as closeup } from "./lab/gases.js"
import { gas, crate, glass, place, palette, seeded, num, int, clamp, sqrt, sin, cos, tau, PI, loop, show } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, sky, red, green, white } = palette

// Tanecikler sıcaklığın kareköküyle orantılı ortalama hızla hareket eder.
function temperature(c) {
  const boxes = [
    [1, -22, 200, sky],
    [2, 22, 800, red],
  ].map(([id, x, T, color]) => {
    const g = place(c, [x, 0, 0])
    crate(c, 3, [0, 0, 0], [36, 36, 16], 0.4, steel, g, false)
    const parts = gas(c, id, 20, [16, 16, 6], 1.4, color, (t) => 26 * sqrt(T / 100) * t, g, id * 5)
    return parts
  })
  c.animate((t) => boxes.forEach((b) => b.move(t)))
}
// Graham yasası: NH₃ (17 g/mol) HCl'den (36,5 g/mol) √(36,5/17) ≈ 1,47 kat hızlı yayılır.
const ratio = Math.sqrt(36.5 / 17)
const share = ratio / (1 + ratio) // NH₃'ün kat ettiği yol payı ≈ 0,595
const L = 96
const meet = 0.7
function diffusion(c) {
  const tube = place(c, [-50, 0, 0], 1, [0, 0, -PI / 2])
  glass(c, 7, [0, 0, 0], 4.4, 100, steel, tube, 8, 0.2)
  c.ball(8, [-49, 0, 0], 3.8, white)
  c.ball(8, [49, 0, 0], 3.8, white)
  const rand = seeded(17)
  const make = (id, color, sign) =>
    loop(26, () => ({ f: rand(), y: (rand() - 0.5) * 5, z: (rand() - 0.5) * 5, ph: rand() * tau, m: c.ball(id, [0, 0, 0], 0.9, color) }))
  const nh3 = make(4, blue),
    hcl = make(5, green)
  const ring = c.ring(6, [-48 + L * share, 0, 0], 3.6, 1.2, white, [0, PI / 2, 0])
  c.animate((t) => {
    const k = clamp(t / meet)
    const a = L * share * k,
      b = L * (1 - share) * k
    nh3.forEach(({ f, y, z, ph, m }) => m.position.set(-48 + f * a + 0.6 * sin(tau * 4 * t + ph), y, z))
    hcl.forEach(({ f, y, z, ph, m }) => m.position.set(48 - f * b + 0.6 * sin(tau * 4 * t + ph), y, z))
    show(ring, t >= meet)
  })
}

export default {
  sources: ["Kimya 10 · MEB ders kitabı · 1. tema, 1.2.1 ve 1.2.4. Kinetik Moleküler Teori, Graham Difüzyon ve Efüzyon Yasası, s. 77–87 ve 102–111"],
  parts: [
    ...closeup.parts,
    [1, "Soğuk gaz", "200 K", "Sıcaklık", "Taneciklerin ortalama kinetik enerjisi düşüktür.", "Gaz tanecikleri sürekli, gelişigüzel ve doğrusal hareket eder."],
    [2, "Sıcak gaz", "800 K", "Sıcaklık", "Mutlak sıcaklık dört katına çıkınca ortalama hız iki katına çıkar.", "Ortalama kinetik enerji mutlak sıcaklıkla doğru orantılıdır."],
    [3, "Kap", "Kapalı kutu", "Sıcaklık", "Taneciklerin çeperlere çarpması gaz basıncını oluşturur.", "Çarpışmalar esnektir; enerji kaybolmaz."],
    [4, "Amonyak", "NH₃, 17 g/mol", "Difüzyon", "Hafif olduğu için daha hızlı yayılır.", "Graham: v₁ / v₂ = √(M₂ / M₁)"],
    [5, "Hidrojen klorür", "HCl, 36,5 g/mol", "Difüzyon", "Ağır olduğu için daha yavaş yayılır.", "Derişik HCl çözeltisine batırılmış pamuktan buharlaşır."],
    [6, "Amonyum klorür halkası", "NH₄Cl(k)", "Difüzyon", "İki gaz karşılaştığı yerde beyaz katı oluşturur.", "Halka HCl ucuna daha yakındır."],
    [7, "Cam boru", "1 m", "Difüzyon", "Gazların yayılma yolunu gösterir.", "Difüzyon: gazların birbiri içinde yayılması."],
    [8, "Pamuklar", "Gaz kaynakları", "Difüzyon", "Uçlardaki pamuklardan gazlar aynı anda yayılmaya başlar.", "Boru iki ucundan tıkalıdır."],
  ],
  views: [
    closeup.view,
    {
      name: "Sıcaklık",
      hash: "sicaklik",
      labels: [1, 2, 3],
      hint: "İki gazın taneciklerini karşılaştır.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.3],
      draw: temperature,
      caption: () => "Ortalama hızlar oranı √(800 / 200) = 2",
    },
    {
      name: "Difüzyon",
      hash: "difuzyon",
      labels: [4, 5, 6, 7, 8],
      hint: "Gazları borunun iki ucundan aynı anda serbest bırak.",
      motion: "Zaman",
      eye: [0, 0.2, 1],
      samples: [1],
      draw: diffusion,
      caption: (t) =>
        t < meet
          ? "NH₃ " + int(100 * share * clamp(t / meet)) + " cm, HCl " + int(100 * (1 - share) * clamp(t / meet)) + " cm yol aldı."
          : "Gazlar NH₃ ucundan " + int(100 * share) + " cm uzakta karşılaştı: NH₃(g) + HCl(g) → NH₄Cl(k). Hız oranı " + num(ratio, 2) + ".",
    },
  ],
}
