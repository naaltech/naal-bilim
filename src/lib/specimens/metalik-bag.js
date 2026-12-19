import { metal as closeup } from "./lab/structure.js"
import { cell, wire, place, palette, bounce, seeded, ease, span, mix, sin, cos, PI, tau, loop } from "./lab/kit.js"
const { rust, blue, gold, ink, steel, copper, sky, brown, cream } = palette

// Katyonlar düzgün bir örgü oluşturur; değerlik elektronları aralarında serbestçe dolaşır.
const cols = 7,
  rows = 4,
  gap = 11
const W = ((cols - 1) * gap) / 2 + 6,
  H = ((rows - 1) * gap) / 2 + 6
function lattice(c, parent, id = 1) {
  return loop(rows, (v, j) => loop(cols, (u, i) => c.ball(id, [(i - (cols - 1) / 2) * gap, (j - (rows - 1) / 2) * gap, 0], 4.2, copper, null, parent)))
}
function electrons(c, n, drift, parent) {
  const rand = seeded(9)
  const items = loop(n, () => ({ p: [rand() * 2 - 1, rand() * 2 - 1], a: rand() * tau, k: 0.6 + rand() * 0.8, m: c.ball(2, [0, 0, 0], 1.1, sky, null, parent) }))
  return (t) => {
    for (const { p, a, k, m } of items) {
      const s = 160 * t * k
      const x = p[0] * W + cos(a) * s + drift(t)
      // Yatayda sarmal sınır (devreden çıkan elektronun yerine yenisi girer), düşeyde yansıma.
      const wrapped = ((((x + W) % (2 * W)) + 2 * W) % (2 * W)) - W
      m.position.set(wrapped, bounce(p[1] * H + sin(a) * s, H), 4.6)
    }
  }
}
function sea(c) {
  lattice(c)
  const move = electrons(c, 34, () => 0)
  c.animate(move)
}
function conduction(c) {
  lattice(c)
  cell(c, 3, [0, -H - 16, 0])
  wire(c, 0, [[6.5, -H - 16, 0], [W + 8, -H - 16, 0], [W + 8, 0, 0], [W, 0, 0]])
  wire(c, 0, [[-6.5, -H - 16, 0], [-W - 8, -H - 16, 0], [-W - 8, 0, 0], [-W, 0, 0]])
  // Elektronlar negatif uçtan (sol) pozitif uca (sağ) doğru sürüklenir.
  const move = electrons(c, 34, (t) => 90 * t)
  c.animate(move)
}
// Çekiçle vurulan metalde katman kayar ama bağ kopmaz: elektron denizi katmanları bir arada tutar.
function malleable(c) {
  const layers = loop(rows, (v, j) => {
    const g = place(c, [0, 0, 0])
    loop(cols, (u, i) => c.ball(1, [(i - (cols - 1) / 2) * gap, (j - (rows - 1) / 2) * gap, 0], 4.2, copper, null, g))
    return g
  })
  const move = electrons(c, 30, () => 0)
  const hammer = place(c, [-W - 14, 0, 0])
  c.box(4, [0, 0, 0], [10, 14, 10], ink, null, hammer)
  c.tube(4, [[-5, 0, 0], [-30, 0, 0]], 1.4, brown, hammer)
  c.animate((t) => {
    const hit = ease(span(t, 0.1, 0.35))
    const slide = gap * ease(span(t, 0.35, 0.8))
    // Çekiç üst iki katmana vurur ve onları sağa iter.
    hammer.position.set(mix(-W - 30, -W - 6, hit) + slide, gap, 0)
    layers.forEach((g, j) => (g.position.x = j >= 2 ? slide : 0))
    move(t)
  })
}

export default {
  sources: ["Kimya 9 · MEB ders kitabı · 2. tema, 2.1.1. Metalik Bağ, s. 108–113"],
  parts: [
    ...closeup.parts,
    [1, "Metal katyonları", "Cu⁺ örgüsü", "Elektron denizi", "Değerlik elektronlarını ortaklaşa kullanan atomlar düzenli bir örgüde dizilir.", "Bakır, demir ve alüminyum metalik bağlıdır."],
    [2, "Serbest elektronlar", "Elektron denizi", "Elektron denizi", "Değerlik elektronları tek bir atoma bağlı değildir; bütün örgüde dolaşır.", "Metalik bağ, katyonlarla elektron denizi arasındaki çekim kuvvetidir."],
    [3, "Pil", "Gerilim kaynağı", "Elektrik iletkenliği", "Uçlarına bağlanan metal telde elektronlar negatif uçtan pozitif uca sürüklenir.", "Metaller iyi elektrik iletkenidir."],
    [4, "Çekiç", "Dış kuvvet", "Dövülebilirlik", "Vurulan metalin katmanları birbiri üzerinden kayar ama elektron denizi bağı korur.", "Metaller tel ve levha hâline getirilebilir."],
  ],
  views: [
    closeup.view,
    {
      name: "Elektron denizi",
      hash: "deniz",
      labels: [1, 2],
      hint: "Serbest elektronların hareketini izle.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.3],
      draw: sea,
      caption: () => "Katyonlar ile serbest elektronlar arasındaki çekim metalik bağı oluşturur.",
    },
    {
      name: "Elektrik iletkenliği",
      hash: "iletkenlik",
      labels: [1, 2, 3],
      hint: "Metal teli pile bağla.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [0.3],
      draw: conduction,
      caption: () => "Elektronlar rastgele hareket ederken pilin etkisiyle bir yöne doğru sürüklenir: elektrik akımı.",
    },
    {
      name: "Dövülebilirlik",
      hash: "dovulebilirlik",
      labels: [1, 2, 4],
      hint: "Metale çekiçle vur.",
      motion: "Zaman",
      eye: [0, 0.1, 1],
      samples: [1],
      draw: malleable,
      caption: (t) => (t < 0.35 ? "Çekiç metale yaklaşıyor." : "Üst katmanlar kaydı; katyonlar yine elektron denizi içinde, metal kırılmadı."),
    },
  ],
}
