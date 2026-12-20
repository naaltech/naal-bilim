import { show as present } from "./biyoloji/forms.js"
import { interfaceStudy as closeup } from "./lab/bench.js"
import { glass, liquid, chart, palette, seeded, bounce, mix, span, sin, cos, tau, loop, sci, show } from "./lab/kit.js"
const { rust, blue, ink, green, white, aqua, iris } = palette

// AgCl(k) ⇌ Ag⁺(suda) + Cl⁻(suda), Ksp = 1,8 × 10⁻¹⁰ (25 °C)
const Ksp = 1.8e-10
const s = (cl) => (-cl + Math.sqrt(cl * cl + 4 * Ksp)) / 2
// Kristalin komşu yerlerinde zıt yüklü iyonlar bulunur.
function latticeIon(c, id, x, i) {
  const row = Math.floor(i / 6), column = i % 6
  const chloride = (row + column) % 2
  return c.ball(id, [x - 10 + column * 4, -21.6 + row * 3.6, 3], chloride ? 1.9 : 1.4, chloride ? green : white)
}
function scene(c, x) {
  glass(c, 0, [x, -24, 0], 17, 40, blue)
  liquid(c, 0, [x, -24, 0], 16.4, 34, aqua)
  loop(12, (_, i) => latticeIon(c, 1, x, i))
}
// Doygun çözelti: iyonlar katıdan ayrılır, başka iyonlar katıya katılır; sayıları sabit kalır.
function saturated(c) {
  scene(c, 0)
  const rand = seeded(5)
  const ions = loop(8, (u, i) => {
    const ag = i % 2 === 0
    return { ag, p: [rand() * 2 - 1, rand(), rand()], a: rand() * tau, ph: rand(), m: c.ball(ag ? 2 : 3, [0, 0, 0], ag ? 1.4 : 1.9, ag ? white : green) }
  })
  c.animate((t) =>
    ions.forEach(({ p, a, ph, m }, i) => {
      // Her iyon bir süre çözeltide dolaşır, sonra katıya iner; yerine başka biri çıkar.
      const cycle = (t * 2 + ph) % 1
      const down = span(cycle, 0.8, 1)
      const up = 1 - span(cycle, 0, 0.2)
      const free = [bounce(p[0] * 13 + 40 * t * cos(a), 13), -10 + bounce(p[1] * 14 + 40 * t * sin(a), 12), 2 + p[2] * 8]
      const bottom = [-10 + (i % 6) * 4, -18, 3]
      const k = Math.max(down, up)
      m.position.set(mix(free[0], bottom[0], k), mix(free[1], bottom[1], k), mix(free[2], bottom[2], k))
    }),
  )
}
// Ortak iyon etkisi: NaCl eklenince Cl⁻ artar, AgCl çözünürlüğü azalır.
const added = (t) => 1e-4 * t
// Sekiz çift saf sudaki çözünürlüğü temsil eder. Eklenen tuzu da aynı ölçekte say.
const maxSalt = Math.round(8 * added(1) / s(0))
function common(c) {
  scene(c, -26)
  const rand = seeded(9)
  const ag = loop(8, () => ({ p: [rand() * 2 - 1, rand(), rand()], a: rand() * tau, m: c.ball(2, [0, 0, 0], 1.4, white) }))
  const cl = loop(8 + maxSalt, () => ({ p: [rand() * 2 - 1, rand(), rand()], a: rand() * tau, m: c.ball(3, [0, 0, 0], 1.9, green) }))
  const na = loop(maxSalt, () => ({ p: [rand() * 2 - 1, rand(), rand()], a: rand() * tau, m: c.ball(4, [0, 0, 0], 1.6, iris) }))
  const precipitate = loop(16, (_, i) => latticeIon(c, 5, -26, 12 + i))
  const g = chart(c, 6, [2, -22, 0], 46, 40)
  g.plot(7, (u) => s(1e-4 * u) / s(0), rust, 0.5, 100)
  const dot = g.dot(7, ink, 1.4)
  const move = (list, t, n, r) =>
    list.forEach(({ p, a, m }, i) => {
      m.position.set(-26 + bounce(p[0] * 13 + 40 * t * cos(a), 13), 2 + bounce(p[1] * 6 + 40 * t * sin(a), 5.5), (p[2] - 0.5) * 12)
      show(m, i < n, r * 0.55)
    })
  c.animate((t) => {
    const k = s(added(t)) / s(0)
    const dissolved = Math.round(8 * k)
    const salt = Math.round(8 * added(t) / s(0))
    move(ag, t, dissolved, 1.4)
    move(cl, t, dissolved + salt, 1.9)
    move(na, t, salt, 1.6)
    precipitate.forEach((m, i) => present(m, i < 2 * (8 - dissolved)))
    dot.move(t, k)
  })
}

export default {
  sources: ["Kimya 11 · MEB ders kitabı · 2. tema, 2.3. Sulu Çözelti Dengeleri: Çözünürlük Çarpımı ve Ortak İyon Etkisi, s. 246–261"],
  parts: [
    ...closeup.parts,
    [1, "Gümüş klorür katısı", "AgCl(k)", "Doygun çözelti", "Suda çok az çözünen bir tuzdur.", "Katı maddenin derişimi denge bağıntısına yazılmaz."],
    [2, "Gümüş iyonları", "Ag⁺(suda)", "Doygun çözelti", "Katıdan ayrılan ve katıya geri dönen iyonlar.", "Ksp = [Ag⁺][Cl⁻] = 1,8 × 10⁻¹⁰"],
    [3, "Klorür iyonları", "Cl⁻(suda)", "Doygun çözelti", "Çözünme ve çökelme hızları eşittir.", "Çözünürlük s = √Ksp = 1,34 × 10⁻⁵ M"],
    [4, "Sodyum iyonları", "Na⁺", "Ortak iyon etkisi", "Eklenen NaCl'den gelir; dengeyi etkilemez.", "Seyirci iyon"],
    [5, "Çöken AgCl", "Yeni katı", "Ortak iyon etkisi", "Cl⁻ derişimi artınca denge sola kayar, AgCl çöker.", "Le Chatelier ilkesi"],
    [6, "Çözünürlük grafiği", "s – [NaCl]", "Ortak iyon etkisi", "Eklenen ortak iyon arttıkça çözünürlük azalır.", "s = Ksp / [Cl⁻] (ortak iyon fazlaysa)"],
    [7, "Bağıl çözünürlük", "s / s₀", "Ortak iyon etkisi", "Saf sudaki çözünürlüğe oranıdır.", "Ortak iyon içeren çözeltide tuz daha az çözünür."],
  ],
  views: [
    closeup.view,
    {
      name: "Doygun çözelti",
      hash: "doygun",
      labels: [1, 2, 3],
      hint: "Dinamik dengeyi izle.",
      motion: "Zaman",
      eye: [0, 0.15, 1],
      samples: [0.5],
      draw: saturated,
      caption: () => "AgCl(k) ⇌ Ag⁺(suda) + Cl⁻(suda) · s = 1,34 × 10⁻⁵ mol/L",
    },
    {
      name: "Ortak iyon etkisi",
      hash: "ortak-iyon",
      inspectAt: { 5: 1 },
      labels: [4, 5, 6, 7, 2, 3],
      hint: "Doygun AgCl çözeltisine NaCl ekle.",
      motion: "Eklenen NaCl",
      eye: [0, 0.1, 1],
      samples: [0.5],
      draw: common,
      caption: (t) => "[NaCl] = " + (t ? sci(added(t)) : "0") + " M · s = " + sci(s(added(t))) + " mol/L",
    },
  ],
}
