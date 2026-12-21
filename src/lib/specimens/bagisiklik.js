import * as T from "three"
import { grid, path, tau, sin, cos, PI } from "./organ/shape.js"
import { seeded, power } from "./lab/kit.js"
import { show } from "./biyoloji/forms.js"
import { finish, stamp } from "./lab/materials.js"
import { oxygen, shell, redCell, tissueCells, stream } from "./dolasim/doku.js"
import {
  ige,
  phase,
  ease,
  bacterium,
  virus,
  cell,
  nucleusBall,
  antibody,
  antigenTip,
  granules,
} from "./dolasim/savunma.js"

const outer = "Dış savunma",
  innate = "Doğal bağışıklık",
  proteins = "Savunma proteinleri",
  acquired = "Kazanılmış bağışıklık",
  allergy = "Alerjik yanıt"
const skinTop = 0xf3c9a6,
  histamine = 0xe2b33a,
  cytokine = 0x3aa0a0,
  interferon = 0x2f8fbf,
  complement = 0xd06a3a

// 1. Dış savunma: deri ve solunum yolu mukozası.
function barriers(ctx) {
  const rand = seeded(3)
  // Deri bloğu: korun tabakası, canlı üst deri ve alt deri. Ortada küçük bir kesik.
  const cut = (x) => 9 * Math.exp(-((x + 30) ** 2) / 6)
  // Ortak sınırlar katmanlar arasındaki açıklıkları ve kesikte ters dönen yüzleri önler.
  const level = (y, x, z) => y + 0.65 * sin(x / 4 + z / 6) - cut(x) * (y === 8 ? 1.35 : y === 6 ? 1.22 : y === -2 ? 0.4 : 0)
  const layer = (id, y0, y1, color) => {
    const face = (y, sign) => ctx.mesh(id, grid(90, 20, (u, v) => {
      const x = -60 + 56 * u, z = sign * (-14 + 28 * v)
      return [x, level(y, x, z), z]
    }), color)
    face(y1, 1)
    if (id === 3) face(y0, -1)
    for (const side of [-1, 1]) {
      const edge = (x, z, v) => [x, T.MathUtils.lerp(level(y0, x, z), level(y1, x, z), v), z]
      ctx.mesh(id, grid(90, 4, (u, v) => edge(-32 - side * (56 * u - 28), side * 14, v)), color)
      ctx.mesh(id, grid(20, 4, (u, v) => edge(-32 + side * 28, side * (28 * u - 14), v)), color)
    }
  }
  layer(1, 6, 8, 0xf1d3b0)
  layer(2, -2, 6, 0xeeb39d)
  layer(3, -22, -2, 0xe79d8c)
  // Kesiğin tabanında sızan kan ve yara kenarları.
  ctx.tube(5, path(12, (t) => [-30 + 0.35 * sin(t * 9), -3.8, -14 + 28 * t]), 0.9, 0xa8322e)
  for (const s of [-1, 1]) ctx.tube(5, path(12, (t) => [-30 + s * 2.6, 3.2 + 0.4 * sin(t * 7), -14 + 28 * t]), 0.35, 0xc2564a)
  // Canlı üst deri hücreleri ön yüzde.
  for (let x = -58; x < -6; x += 2.4) if (Math.abs(x + 30) > 3) ctx.ball(2, [x, 2 + 2 * rand(), 14.1], [1, 0.9, 0.2], 0xd98f82)
  // Yağ ve ter salgısı yüzeyde ince bir film; ter gözeneği.
  for (let i = 0; i < 14; i++) {
    const x = -56 + 4 * i
    if (Math.abs(x + 30) < 4) continue
    const px = x + rand(), z = -10 + 20 * rand()
    ctx.ball(4, [px, level(8, px, z) + 0.17, z], [1.2, 0.35, 1], 0xf2df8f)
  }
  ctx.tube(4, path(12, (t) => [-48 + 1.5 * sin(t * 12), -20 + 28 * t, 13.8]), 0.7, 0x9fc9dc)
  // Kesikten giren bakteriler, sağlam yüzeyde tutunamayanlar.
  for (let i = 0; i < 6; i++) bacterium(ctx, 9, [-30 + 1.4 * (rand() - 0.5), 4 - 2.5 * i, 13.8], 2.4, 0.7, [0, rand() * 3, rand() * 3], undefined, false)
  for (let i = 0; i < 5; i++) bacterium(ctx, 9, [-55 + 10 * i, 9.9, -6 + 12 * rand()], 2.4, 0.7, [0, rand() * 3, 0], undefined, false)
  ctx.pin(1, [-50, 8.3, 0])
  ctx.pin(2, [-14, 4, 14])
  ctx.pin(3, [-16, -12, 14])
  ctx.pin(4, [-40, 9, 2])
  ctx.pin(5, [-30, 0, 0])
  ctx.pin(9, [-30, -4, 14])

  // Solunum yolu mukozası: silli hücreler, kadeh hücreleri ve üstte mukus.
  const x0 = 6,
    x1 = 60
  for (let i = 0; i < 18; i++) {
    const x = x0 + 1.5 + i * 3
    const goblet = i % 5 === 2
    ctx.mesh(
      goblet ? 8 : 7,
      grid(14, 18, (u, v) => {
        const y = -20 + 24 * u,
          a = v * tau
        const w = (goblet ? 0.9 + 0.65 * sin(u ** 2 * PI * 0.8) : 1.48) * Math.min(1, 28 * u, 28 * (1 - u))
        return [x + w * cos(a), y, 2.4 * w * sin(a)]
      }),
      goblet ? 0xf2ede2 : 0xe9a6a0,
    )
    ctx.ball(goblet ? 8 : 7, [x, goblet ? -15 : -12 + sin(i * 3), goblet ? 1.95 : 3.25], [0.78, 1.65, 0.45], 0x7d4b78)
    if (!goblet)
      for (let j = 0; j < 7; j++) {
        const z = -3 + j
        const hair = ctx.group()
        hair.position.set(x - 0.9 + 0.30 * j, 3.45, z * 0.65)
        ctx.tube(7, [[0, 0, 0], [-0.4, 2.5, 0], [-1, 4.8, 0]], [0.12, 0.09, 0.05], 0xd27b74, hair)
        ctx.animate((t) => {
          hair.rotation.z = -0.5 * sin(tau * (t * 6 - i * 0.12 - j * 0.03))
        })
      }
  }
  const mucus = ctx.box(6, [(x0 + x1) / 2, 9.5, 0], [x1 - x0, 3.6, 14], 0xe9e0a0)
  finish(mucus, "solution", 0.45)
  // Mukusa takılan parçacıklar silli hareketle yutağa doğru (sola) taşınır. Lizozim bakterilerin duvarını bozar.
  const rand2 = seeded(8)
  for (let i = 0; i < 6; i++) {
    const g = bacterium(ctx, 9, [0, 0, 0], 2, 0.6, [0, 0, rand2() * 3], undefined, false)
    const z = -5 + 10 * rand2(),
      y = 9 + rand2()
    ctx.animate((t) => g.position.set(x1 - 3 - ((t * 40 + i * 9) % (x1 - x0 - 6)), y, z))
  }
  for (let i = 0; i < 10; i++) ctx.ball(10, [x0 + 4 + 5 * i, 8.6 + 1.6 * rand2(), -5 + 10 * rand2()], 0.4, 0x6b8fd1)
  ctx.pin(6, [50, 11, 6])
  ctx.pin(7, [30, -6, 1.4])
  ctx.pin(8, [x0 + 1.5 + 7 * 3, -4, 1.3])
  ctx.pin(10, [x0 + 9, 9.4, 3])
}

// 2. Yangısal tepki: kıymık, bakteriler, mast hücresi, toplardamarcık ve göç eden akyuvarlar.
const steps = [
  [0, "1. Doku bütünlüğü bozulur, patojenler içeri girer."],
  [0.15, "2. Mast hücrelerinden histamin, makrofajlardan sitokin salgılanır."],
  [0.32, "3. Kan akışı ve damar geçirgenliği artar. Dokuya geçen sıvı ödeme yol açar."],
  [0.5, "4. Nötrofiller damar duvarını geçerek hasarlı bölgeye gider."],
  [0.66, "5. Pıhtı oluşur, mikroorganizmaların yayılması sınırlanır."],
  [0.82, "6. Patojenler fagositozla yok edilir, doku onarımı başlar."],
]
function inflammation(ctx) {
  const rand = seeded(11)
  // Yüzey ve kıymık.
  ctx.mesh(3, grid(60, 16, (u, v) => [-60 + 120 * u, 24 + 0.8 * sin(u * 17) - 6 * Math.exp(-((u - 0.45) ** 2) / 0.004), -14 + 28 * v]), skinTop)
  const splinter = ctx.mesh(19, new T.ConeGeometry(2.2, 30, 10), 0x9a7148)
  splinter.position.set(-6, 18, 0)
  splinter.rotation.set(0, 0, PI + 0.35)
  // Yangı bölgesindeki kılcal sonrası toplardamarcık.
  const vessel = ctx.group()
  vessel.position.set(0, -14, -2)
  shell(ctx, 13, 0xe5a9a0, { x0: -60, x1: 60, r0: 5.2, r1: 5.9, a0: PI, a1: tau, rough: (x, a) => 0.15 * sin(a * 7 + x * 0.4) }, vessel)
  for (let i = 0; i < 6; i++) redCell(ctx, 20, [-50 + 20 * i, 0, -2.1], 0.7, [0, PI / 2, 0.3 * i], oxygen(1), vessel)
  ctx.animate((t) => {
    const k = ease(phase(t, 0.3, 0.45))
    vessel.scale.set(1, 1 + 0.35 * k, 1 + 0.35 * k)
  })
  tissueCells(ctx, 0, { x0: -58, x1: 58, y0: -2, y1: 18, z0: -12, z1: -6, n: 14, seed: 4, size: 5, keep: (p) => Math.abs(p[0] + 4) > 10 })
  // Bakteriler kıymığın ucundan nötrofillere geçer.
  const targets = [[-10, 5, 0], [-5, 8, 0], [0, 11, 0], [-5, 14, -2]]
  for (let i = 0; i < 9; i++) {
    const g = bacterium(ctx, 9, [-6 + 9 * (rand() - 0.5), 6 + 6 * rand(), -3 + 6 * rand()], 2.2, 0.65, [rand() * 3, rand() * 3, rand() * 3], undefined, false)
    const at = 0.82 + 0.015 * i
    const start = g.position.clone(), target = new T.Vector3(...targets[i % 4])
    ctx.animate((t) => {
      g.position.lerpVectors(start, target, ease(phase(t, at - 0.06, at + 0.02)))
      show(g, t < at + 0.05)
      g.scale.setScalar(Math.max(0.001, 1 - phase(t, at, at + 0.05)))
    })
  }
  // Mast hücresi histamin granüllerini boşaltır.
  const mast = [26, 6, -2]
  cell(ctx, 11, mast, 5.5, 0xe8c6d8, { alpha: 0.38, seed: 3 })
  nucleusBall(ctx, 11, [mast[0] - 1, mast[1], mast[2]], 2, 0x6a3f8a)
  const grains = granules(ctx, 12, mast, 4.6, 34, 0.5, histamine, 9)
  grains.forEach((m, i) => {
    const home = m.position.clone(),
      dir = home.clone().sub(new T.Vector3(...mast)).normalize()
    ctx.animate((t) => {
      const k = ease(phase(t, 0.15 + 0.003 * i, 0.32 + 0.003 * i))
      m.position.copy(home).addScaledVector(dir, 9 * k).add(new T.Vector3(-14 * k, -6 * k, 0))
    })
  })
  // Makrofaj sitokin salgılar.
  const mac = [-30, 8, -1]
  cell(ctx, 15, mac, 5.2, 0xd8b7a8, { alpha: 0.4, ruffle: 0.12, seed: 7 })
  nucleusBall(ctx, 15, [mac[0], mac[1] + 0.5, mac[2]], 1.9, 0x6b4a86)
  for (let i = 0; i < 6; i++) {
    const signals = stream(ctx, [mac, [mac[0] + 4, mac[1] - 6, 0], [mac[0] + 8 + 4 * i, -7, -3]], cytokine, 0.45, 2, 0.1 * i, 1, 16)
    ctx.animate((t) => signals.forEach((m) => show(m, t >= 0.15)))
  }
  // Ödem: sıvı genişleyen damardan dokuya geçer.
  for (let i = 0; i < 6; i++) {
    const x = -40 + 15 * i
    const drops = stream(ctx, [[x, -11, -4], [x + 1, -4, -4], [x + 2, 4, -3]], 0x7fb7d3, 0.5, 3, i * 0.13, 1, 18)
    ctx.animate((t) => drops.forEach((d) => show(d, t > 0.32)))
  }
  // Nötrofiller damar duvarından sıyrılarak çıkar ve bakterilere gider.
  for (let i = 0; i < 4; i++) {
    const g = ctx.group()
    cell(ctx, 14, [0, 0, 0], 2.6, 0xf1d6de, { alpha: 0.45, seed: i, parent: g })
    for (const [a, b] of [[-0.9, 0.5], [0.1, 0.9], [0.9, 0.1]]) ctx.ball(14, [a, b, 0], [0.8, 0.6, 0.55], 0x6a3f8a, null, g)
    const start = new T.Vector3(-43 + 10 * i, -14, -4.5),
      exit = new T.Vector3(-22 + 6 * i, -7, -4),
      target = new T.Vector3(...targets[i])
    ctx.animate((t) => {
      const a = phase(t, 0.45 + 0.02 * i, 0.6 + 0.02 * i),
        b = ease(phase(t, 0.6 + 0.02 * i, 0.8 + 0.02 * i))
      if (b > 0) g.position.lerpVectors(exit, target, b)
      else g.position.lerpVectors(start, exit, a)
      const crossing = sin(PI * (a + b) / 2)
      g.scale.set(1 - 0.35 * crossing, 1 + 0.4 * crossing, 1 - 0.3 * crossing)
    })
  }
  // Pıhtı yaranın ağzını kapatır.
  for (let i = 0; i < 16; i++) {
    const p0 = [-6 + 10 * (rand() - 0.5), 19 + 2 * rand(), -4 + 8 * rand()]
    const g = ctx.group()
    g.position.set(...p0)
    ctx.tube(17, [[0, 0, 0], [3 * (rand() - 0.5), -1, 3 * (rand() - 0.5)], [6 * (rand() - 0.5), -2, 6 * (rand() - 0.5)]], 0.13, 0xf2e2a2, g)
    ctx.animate((t) => {
      show(g, t > 0.66)
      g.scale.setScalar(Math.max(0.001, ease(phase(t, 0.66, 0.8))))
    })
  }
  ctx.pin(19, [-4, 16, 1])
  ctx.pin(9, [-5, 9, 2])
  ctx.pin(11, [mast[0] + 2, mast[1] + 2, 3])
  ctx.pin(12, [mast[0] + 4, mast[1] - 3, 2])
  ctx.pin(15, [mac[0] - 2, mac[1] + 2, 3])
  ctx.pin(16, [mac[0] + 6, -4, 2])
  ctx.pin(13, [40, -9, -3])
  ctx.pin(14, [-50, -14, -1])
  ctx.pin(17, [-4, 23, 0])
  ctx.pin(18, [10, 0, 0])
  ctx.pin(20, [-30, -14, -2.4])
  ctx.pin(3, [44, 24.5, 6])
}

// 3. Fagositoz ve doğal katil hücre.
function phagocytosis(ctx) {
  const M = [-20, 0, 0]
  cell(ctx, 15, M, 13, 0xd8b7a8, { alpha: 0.3, ruffle: 0.035, seed: 4 })
  nucleusBall(ctx, 15, [M[0] - 5, M[1] - 3, M[2]], 4.4, 0x6b4a86)
  // Yalancı ayaklar bakteriyi sarar.
  const arms = []
  for (const s of [1, -1]) {
    const g = ctx.group()
    g.position.set(M[0] + 11, M[1] + s * 4, 0)
    ctx.mesh(
      21,
      grid(20, 24, (u, v) => {
        const a = u * PI * 0.49
        const width = 1.3 - 0.68 * u
        return [8.8 * sin(a) + width * sin(a) * cos(v * tau), s * ((4 + width * cos(v * tau)) * cos(a) - 4), 1.5 * width * sin(v * tau)]
      }),
      0xd8b7a8,
      g,
    )
    arms.push(g)
  }
  const germ1 = bacterium(ctx, 9, [M[0] + 30, 6, 0], 3.6, 1.2, [0, 0, 0.4], undefined, false)
  // Fagozom zarı, lizozomlar ve fagolizozom.
  const phago = ctx.ball(22, [0, 0, 0], 3.6, 0xd7c3a6)
  finish(phago, "membrane", 0.35)
  const homes = [[-4, 7], [0, 6], [4, 6]].map(([x, y]) => new T.Vector3(M[0] + x, M[1] + y, 2))
  const lyso = homes.map((home) => ctx.ball(23, home.toArray(), 1.3, 0x8a4f9a))
  const fused = ctx.ball(24, [0, 0, 0], 3.8, 0xb07fb8)
  finish(fused, "membrane", 0.5)
  const inside = new T.Vector3(M[0] + 3.5, M[1] + 1, 0)
  ctx.animate((t) => {
    const approach = ease(phase(t, 0, 0.22)),
      wrap = ease(phase(t, 0.2, 0.42)),
      pull = ease(phase(t, 0.42, 0.58)),
      fuse = ease(phase(t, 0.6, 0.78)),
      digest = phase(t, 0.8, 1)
    germ1.position.set(M[0] + 30 - 14 * approach - 12.5 * pull, 6 - 6 * approach + 1 * pull, 0)
    germ1.rotation.z = 0.4 * (1 - approach)
    germ1.scale.setScalar(Math.max(0.001, 1 - digest))
    show(germ1, digest < 0.95)
    for (const g of arms) {
      const reach = wrap * (1 - pull)
      show(g, reach > 0.02)
      g.scale.setScalar(Math.max(0.001, reach))
    }
    phago.position.copy(germ1.position)
    show(phago, t >= 0.42 && fuse < 0.5)
    lyso.forEach((m, i) => {
      m.position.lerpVectors(homes[i], inside, fuse)
      m.scale.setScalar(1.3 * (1 - fuse * 0.9))
      show(m, fuse < 0.92)
    })
    fused.position.copy(inside)
    show(fused, fuse >= 0.5)
    fused.scale.setScalar(3.6 + 0.2 * fuse)
  })
  // Doğal katil hücre virüs bulaşmış hücreye tutunur, granüllerini boşaltır.
  const I = [30, -2, 0],
    N = [37, 11, 0]
  const infected = ctx.group()
  cell(ctx, 26, I, 9, 0xe7b8a2, { alpha: 0.4, seed: 9, parent: infected })
  nucleusBall(ctx, 26, [I[0] - 1, I[1] - 1, 0], 3.4, 0x7d4b78, infected)
  for (let i = 0; i < 7; i++) virus(ctx, 27, [I[0] + 4 * cos(i * 0.9), I[1] + 4 * sin(i * 0.9), 1.5 * sin(i)], 0.75, infected)
  for (let i = 0; i < 3; i++) virus(ctx, 27, [I[0] - 4 + 3 * i, I[1] - 9.4, 0], 0.75, infected)
  cell(ctx, 25, N, 5.5, 0xcfd9ec, { alpha: 0.45, seed: 2 })
  nucleusBall(ctx, 25, [N[0] + 1, N[1] + 1, 0], 3.2, 0x463c8c)
  const toxic = granules(ctx, 25, [N[0] - 2, N[1] - 2.5, 0], 1.8, 10, 0.45, 0xc04a6a, 3)
  toxic.forEach((m, i) => {
    const home = m.position.clone(),
      target = new T.Vector3(I[0] + 5 + 0.6 * (i % 4), I[1] + 5 - 0.6 * i, 0.5 * (i % 3))
    ctx.animate((t) => m.position.lerpVectors(home, target, ease(phase(t, 0.3 + 0.02 * i, 0.6 + 0.02 * i))))
  })
  ctx.animate((t) => {
    const k = phase(t, 0.7, 1)
    for (const m of toxic) show(m, k < 0.45)
    infected.scale.set(1 - 0.25 * k, 1 - 0.32 * k, 1 - 0.25 * k)
    infected.position.set(I[0] * 0.25 * k, I[1] * 0.32 * k, 0)
  })
  ctx.pin(15, [M[0] - 9, M[1] + 7, 6])
  ctx.pin(21, [M[0] + 15, M[1] + 5, 1])
  ctx.pin(9, [M[0] + 30, 6, 1])
  ctx.pin(22, [M[0] + 2, 1, 3])
  ctx.pin(23, homes[0].toArray())
  ctx.pin(24, [M[0] + 2, M[1] + 1, 3])
  ctx.pin(25, [N[0] + 3, N[1] + 3, 4])
  ctx.pin(26, [I[0] - 5, I[1] - 4, 5])
  ctx.pin(27, [I[0] - 1, I[1] - 9.4, 1.2])
}

// 4. İnterferon ve kompleman.
function defenceProteins(ctx) {
  const rand = seeded(5)
  const A = [-40, 4, 0],
    B = [-12, 4, 0]
  cell(ctx, 26, A, 11, 0xe7b8a2, { alpha: 0.38, seed: 5 })
  nucleusBall(ctx, 26, [A[0] - 2, A[1] - 2, 0], 3.6, 0x7d4b78)
  for (let i = 0; i < 6; i++) virus(ctx, 27, [A[0] + 4 * cos(i), A[1] + 5 * sin(i), 2 * sin(i * 2)], 0.75)
  cell(ctx, 0, B, 10, 0xeec2ad, { alpha: 0.38, seed: 6 })
  nucleusBall(ctx, 0, [B[0] + 1, B[1] - 1, 0], 3.4, 0x7d4b78)
  // Komşu hücre zarındaki reseptörler.
  const receptors = []
  for (let i = 0; i < 5; i++) {
    const a = PI - 0.9 + 0.45 * i
    const p = [B[0] + 10.1 * cos(a), B[1] + 10.1 * sin(a), 0]
    ctx.tube(29, [p, [p[0] + 1.6 * cos(a), p[1] + 1.6 * sin(a), 0.4], [p[0] + 2 * cos(a + 0.3), p[1] + 2 * sin(a + 0.3), 0]], 0.25, 0x5577aa)
    ctx.tube(29, [p, [p[0] + 1.6 * cos(a), p[1] + 1.6 * sin(a), -0.4], [p[0] + 2 * cos(a - 0.3), p[1] + 2 * sin(a - 0.3), 0]], 0.25, 0x5577aa)
    receptors.push([p[0] + 2.6 * cos(a), p[1] + 2.6 * sin(a), 0])
  }
  // İnterferon: dört sarmallı küçük bir protein.
  receptors.forEach((r, i) => {
    const g = ctx.group()
    for (let k = 0; k < 4; k++) ctx.tube(28, path(10, (t) => [0.5 * cos(k * 1.57) + 0.15 * sin(t * 20), -1 + 2 * t, 0.5 * sin(k * 1.57)]), 0.22, interferon, g)
    const start = new T.Vector3(A[0] + 9, A[1] + 3 - 2 * i, 0)
    ctx.animate((t) => {
      g.position.lerpVectors(start, new T.Vector3(...r), ease(phase(t, 0.05 + 0.04 * i, 0.4 + 0.04 * i)))
      g.rotation.z = t * 3 + i
    })
  })
  // Uyarılan komşu hücre antiviral proteinler üretir.
  const made = granules(ctx, 30, B, 6, 26, 0.45, 0x2f8f6f, 14)
  made.forEach((m, i) => ctx.animate((t) => {
    const amount = ease(phase(t, 0.5 + 0.01 * i, 0.7 + 0.01 * i))
    show(m, amount > 0.02)
    m.scale.setScalar(Math.max(0.001, 0.45 * amount))
  }))
  // Kompleman: bakteri zarında halka biçimli gözenek (zar saldırı kompleksi).
  const C = [32, 0, 0]
  // Zarın iki yaprağında ortak bir açıklık bırak. Halka tamamlanana kadar ortayı lipitler örter.
  const pore = 3.6
  const opensAt = 0.8
  const patch = ctx.group()
  for (const side of [-1, 1]) {
    const surface = (a, r) => {
      const x = C[0] + r * cos(a), z = r * sin(a)
      return [x, side * 1.4 + 0.22 * sin(x * 2) * sin(z * 2), z]
    }
    for (let j = 0; j < 4; j++) {
      const corner = Math.atan2(18, 22)
      const angles = [-corner, corner, PI - corner, PI + corner, tau - corner]
      ctx.mesh(33, grid(28, 30, (u, v) => {
        const a = T.MathUtils.lerp(angles[j], angles[j + 1], side > 0 ? v : 1 - v)
        const border = Math.min(22 / Math.abs(cos(a)), 18 / Math.abs(sin(a)))
        return surface(a, T.MathUtils.lerp(pore, border, u))
      }), 0xc7dba1)
    }
    ctx.mesh(33, grid(12, 120, (u, v) => surface(side * tau * v, u * pore)), 0xc7dba1, patch)
    ctx.mesh(33, grid(50, 6, (u, v) => [C[0] - 22 + 44 * u, -1.4 + 2.8 * v, side * 18]), 0xe9d58a)
    ctx.mesh(33, grid(40, 6, (u, v) => [C[0] + side * 22, -1.4 + 2.8 * v, -18 + 36 * u]), 0xe9d58a)
  }
  ctx.animate((t) => show(patch, t < opensAt))
  // Lipit başları ön kesit yüzünde.
  for (let x = -21.5; x < 22; x += 0.9) for (const y of [1.4, -1.4]) ctx.ball(33, [C[0] + x, C[1] + y, 18.1], 0.42, 0x9fbf6a)
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * tau
    const g = ctx.group()
    ctx.tube(32, [[0, 4, 0], [0, 1.5, 0.3], [0, -3, 0]], [0.76, 0.78, 0.75], complement, g)
    ctx.ball(32, [0, 4.4, 0], [0.9, 0.7, 0.9], 0xe0884f, null, g)
    const home = new T.Vector3(C[0] + pore * cos(a), C[1], pore * sin(a))
    const far = new T.Vector3(C[0] + 12 * cos(a), C[1] + 10, 12 * sin(a))
    ctx.animate((t) => {
      const k = ease(phase(t, 0.15 + 0.02 * i, opensAt - 0.02 * (15 - i)))
      g.position.lerpVectors(far, home, k)
      g.rotation.y = -a
    })
  }
  // Yüzeye tutunan kompleman işaretleri.
  for (let i = 0; i < 10; i++) ctx.ball(31, [C[0] - 18 + 36 * rand(), C[1] + 2.2, -14 + 28 * rand()], 0.8, complement)
  // Akış ancak halka tamamlandıktan sonra başlar.
  for (let i = 0; i < 6; i++) {
    const dot = ctx.ball(0, C, 0.45, 0x5fa9cf)
    ctx.animate((t) => {
      const u = phase(t, opensAt + 0.018 * i, opensAt + 0.14 + 0.018 * i)
      show(dot, u > 0 && u < 1)
      dot.position.set(C[0] + 1.2 * cos(i * 2), 10 - 20 * u, 1.2 * sin(i * 2))
    })
  }
  ctx.pin(26, [A[0] - 6, A[1] + 6, 6])
  ctx.pin(27, [A[0] + 4, A[1], 2])
  ctx.pin(28, receptors[2])
  ctx.pin(29, [B[0] + 10.5 * cos(PI), B[1], 0.4])
  ctx.pin(30, [B[0] + 3, B[1] + 3, 2])
  ctx.pin(31, [C[0] - 14, C[1] + 2.2, 6])
  ctx.pin(32, [C[0] + 3.6, C[1] + 4, 0])
  ctx.pin(33, [C[0] + 16, C[1], 18])
}

// 5. B ve T lenfositleri, klonal seçilim ve çoğalma.
function lymphocytes(ctx) {
  // B hücresi antijeni doğrudan tanır.
  const B = [-42, 10, 0]
  cell(ctx, 34, B, 6, 0xc9d9ee, { alpha: 0.42, seed: 3 })
  nucleusBall(ctx, 34, B, 4.8, 0x463c8c)
  let bound
  for (let i = 0; i < 7; i++) {
    const a = 0.25 + (i / 6) * (PI - 0.5)
    const p = [B[0] + 6 * cos(a), B[1] + 6 * sin(a), 0]
    const receptor = antibody(ctx, 37, p, [cos(a), sin(a), 0], 0.55)
    if (i === 3) bound = new T.Vector3(...antigenTip(0.55)[1]).applyQuaternion(receptor.quaternion).add(receptor.position)
  }
  const ag = virus(ctx, 36, [B[0], B[1] + 22, 0], 1.3)
  const start = new T.Vector3(B[0] + 8, B[1] + 22, 0)
  const contact = bound.clone().add(new T.Vector3(0, 1.35, 0))
  ctx.animate((t) => ag.position.lerpVectors(start, contact, ease(phase(t, 0, 0.25))))
  // Dendritik hücre parçalanmış antijeni MHC üzerinde yardımcı T hücresine sunar.
  const D = [-30, -14, 0],
    Th = [-14, -14, 0]
  const dend = ctx.group()
  cell(ctx, 39, D, 6, 0xe2c7a0, { alpha: 0.5, seed: 8, ruffle: 0.1, parent: dend })
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * tau + 0.4
    if (Math.abs(a) < 0.5 || Math.abs(a - tau) < 0.5) continue
    ctx.tube(39, path(8, (t) => [D[0] + (5 + 9 * t) * cos(a + 0.3 * sin(t * 4)), D[1] + (5 + 9 * t) * sin(a + 0.3 * sin(t * 4)), 2 * sin(t * 5 + i)]), [1.5, 1.1, 0.8, 0.5, 0.3, 0.2, 0.15, 0.1, 0.05], 0xe2c7a0)
  }
  nucleusBall(ctx, 39, [D[0] - 1, D[1], 0], 2.4, 0x7d5a3a)
  cell(ctx, 35, Th, 5.6, 0xcfe3d4, { alpha: 0.42, seed: 12 })
  nucleusBall(ctx, 35, Th, 4.4, 0x2f6b55)
  for (const dy of [-1.8, 0, 1.8]) {
    const y = D[1] + dy
    ctx.tube(40, [[D[0] + 5.8, y, 0], [D[0] + 7.6, y, 0]], 0.5, 0xb0703c)
    ctx.ball(36, [D[0] + 7.9, y, 0], 0.45, 0xf0b25a)
    ctx.tube(38, [[Th[0] - 5.4, y, 0], [Th[0] - 7.6, y + 0.3, 0.3], [D[0] + 8.4, y, 0]], 0.42, 0x3c8f6a)
  }
  // Klonal çoğalma: seçilen B hücresi bölünür, plazma ve hafıza hücrelerine farklılaşır.
  for (let i = 0; i < 6; i++) {
    const p = [-10 + 8 * (i % 3), 18 - 9 * Math.floor(i / 3), 0]
    const g = ctx.group()
    g.position.set(...p)
    cell(ctx, 34, [0, 0, 0], 3.4, 0xc9d9ee, { alpha: 0.42, seed: i, parent: g })
    nucleusBall(ctx, 34, [0, 0, 0], 2.6, 0x463c8c, g)
    ctx.animate((t) => {
      const k = ease(phase(t, 0.25 + 0.04 * i, 0.4 + 0.04 * i)) * (1 - phase(t, 0.6, 0.7))
      show(g, k > 0.03)
      g.scale.setScalar(Math.max(0.001, k))
    })
  }
  // Plazma hücresi: geniş sitoplazmada katmanlı granüllü endoplazmik retikulum, kenarda çekirdek.
  for (let i = 0; i < 3; i++) {
    const P = [22, 20 - 13 * i, 0]
    const g = ctx.group()
    g.position.set(...P)
    cell(ctx, 41, [0, 0, 0], 5.6, 0xd6c4e6, { alpha: 0.4, squash: [1.25, 0.9, 1], seed: 20 + i, parent: g })
    nucleusBall(ctx, 41, [-4, 0, 0], 2.2, 0x463c8c, g)
    for (let k = 0; k < 5; k++)
      ctx.mesh(41, grid(16, 6, (u, v) => [-1 + 6 * u, -3 + 1.4 * k + 0.25 * sin(u * 9), -2.5 + 5 * v]), 0x9a6fb8, g)
    ctx.animate((t) => {
      const size = ease(phase(t, 0.62 + 0.05 * i, 0.78 + 0.05 * i))
      show(g, size > 0.03)
      g.scale.setScalar(Math.max(0.001, size))
    })
    for (let k = 0; k < 4; k++) {
      const ab = antibody(ctx, 43, P, [1, 0.2 * (k - 1.5), 0], 0.5)
      ctx.animate((t) => {
        const u = (t * 3 + k / 4) % 1
        ab.position.set(P[0] + 6 + 7 * u, P[1] + 2 * (k - 1.5), 0)
        const size = 0.5 * Math.min(1, u * 8, (1 - u) * 8)
        show(ab, t > 0.78 + 0.05 * i && size > 0.02)
        ab.scale.setScalar(Math.max(0.001, size))
      })
    }
  }
  for (let i = 0; i < 2; i++) {
    const g = ctx.group()
    g.position.set(8, -22 + 8 * i, 0)
    cell(ctx, 42, [0, 0, 0], 3.2, 0xbcd0ea, { alpha: 0.45, seed: 30 + i, parent: g })
    nucleusBall(ctx, 42, [0, 0, 0], 2.6, 0x3a3080, g)
    ctx.animate((t) => {
      const k = ease(phase(t, 0.68 + 0.05 * i, 0.85))
      show(g, k > 0.03)
      g.scale.setScalar(Math.max(0.001, k))
    })
  }
  ctx.pin(34, [B[0] - 4, B[1] - 3, 4])
  ctx.pin(37, [B[0] - 5.5, B[1] + 5, 0.5])
  ctx.pin(36, [B[0] + 8, B[1] + 22, 1])
  ctx.pin(39, [D[0] - 8, D[1] + 6, 1])
  ctx.pin(40, [D[0] + 6.8, D[1] + 1.8, 0.6])
  ctx.pin(35, [Th[0] + 2, Th[1] + 3, 4])
  ctx.pin(38, [Th[0] - 6.4, Th[1] - 1.8, 0.6])
  ctx.pin(41, [22, 20, 3])
  ctx.pin(42, [8, -22, 2.5])
  ctx.pin(43, [32, 20, 0])
}

// 6. Birincil ve ikincil yanıt: kanda antikor düzeyi (logaritmik), föydeki grafikle aynı düzen.
const g3 = (x, peak, k = 3) => (x <= 0 ? 0 : (x / peak) ** k * Math.exp(k * (1 - x / peak)))
// Yükseliş gama eğrisiyle, düşüş üstel: ikincil yanıtta antikor düzeyi daha uzun süre yüksek kalır.
const wave = (x, peak, top, fall) => (x <= 0 ? 0 : x < peak ? top * g3(x, peak) : top * Math.exp(-(x - peak) / fall))
const levelA = (d) => Math.max(wave(d - 4, 10, 2, 12), wave(d - 29, 8, 4, 26))
const levelB = (d) => wave(d - 32, 10, 2, 12)
const levelPassive = (d) => Math.max(0, 2.6 - 0.065 * d)
const X = (d) => -50 + d * 1.65,
  Y = (l) => -22 + l * 10.5
function memory(ctx) {
  const axis = 0x4a4a4a
  ctx.tube(0, [[X(0), Y(0), 0], [X(58), Y(0), 0]], 0.25, axis)
  ctx.tube(0, [[X(0), Y(0), 0], [X(0), Y(4.3), 0]], 0.25, axis)
  for (let d = 0; d <= 56; d += 7) ctx.tube(0, [[X(d), Y(0) - 1.2, 0], [X(d), Y(0), 0]], 0.15, axis)
  for (let l = 0; l <= 4; l++) ctx.tube(0, [[X(0) - 1.2, Y(l), 0], [X(0), Y(l), 0]], 0.15, axis)
  for (let d = 0; d <= 56; d += 7) stamp(ctx, 0, String(d), [X(d), Y(0) - 3.2, 0], 3.6)
  for (let l = 0; l <= 4; l++) stamp(ctx, 0, "10" + power(l), [X(0) - 5, Y(l), 0], 3.6)
  stamp(ctx, 0, "Gün", [X(56), Y(0) - 7, 0], 3.6)
  stamp(ctx, 0, "Antikor (birim)", [X(2), Y(4.6), 0], 3.6)
  // Yatay ızgara çizgileri: 10⁰ … 10⁴.
  for (let l = 1; l <= 4; l++) ctx.tube(0, [[X(0), Y(l), -0.6], [X(56), Y(l), -0.6]], 0.05, 0xc9c2b8)
  const curve = (id, fn, color, from = 0, to = 56) =>
    ctx.tube(id, path(160, (t) => {
      const d = from + (to - from) * t
      return [X(d), Y(fn(d)) + 0.01 * t, 0]
    }), 0.55, color)
  curve(45, levelA, 0x3f78b5)
  curve(46, levelB, 0xe07a2f, 28)
  curve(47, levelPassive, 0x8a8a8a, 0, 40)
  // Antijenle karşılaşma okları: 0. gün A, 28. gün A ve B.
  for (const [d, text] of [[0, "A"], [28, "A + B"]]) {
    const cone = ctx.mesh(36, new T.ConeGeometry(0.85, 2.5, 12), axis)
    cone.position.set(X(d), Y(0) - 6.4, 0)
    stamp(ctx, 0, text, [X(d), Y(0) - 9.5, 0], 3.6)
  }
  // Hafıza hücreleri: A'ya karşı birincil yanıttan sonra kalır, hazır antikorda oluşmaz.
  const cells = []
  for (let i = 0; i < 8; i++) {
    const g = ctx.group()
    g.position.set(X(14) + 3 * i, Y(4.6), 0)
    ctx.ball(42, [0, 0, 0], 1.2, 0xbcd0ea, null, g)
    ctx.ball(42, [0, 0, 0.6], 0.85, 0x3a3080, null, g)
    cells.push(g)
  }
  const cursor = ctx.group()
  ctx.tube(0, [[0, Y(0), 0.8], [0, Y(4.2), 0.8]], 0.12, 0x2f4a5a, cursor)
  const dots = [0x3f78b5, 0xe07a2f, 0x8a8a8a].map((c) => ctx.ball(0, [0, 0, 1], 0.9, c))
  ctx.animate((t) => {
    const d = 56 * t
    cursor.position.x = X(d)
    dots[0].position.set(X(d), Y(levelA(d)), 1)
    dots[1].position.set(X(d), Y(levelB(d)), 1)
    dots[2].position.set(X(d), Y(levelPassive(d)), 1)
    show(dots[1], d >= 28)
    show(dots[2], d <= 40)
    cells.forEach((g, i) => {
      const onset = (i < 4 ? 10 : 34) + (i % 4) * 1.5
      const k = phase(d, onset, onset + 2)
      show(g, k > 0.05)
      g.scale.setScalar(Math.max(0.001, k))
    })
  })
  ctx.pin(45, [X(36), Y(levelA(36)), 0])
  ctx.pin(46, [X(44), Y(levelB(44)), 0])
  ctx.pin(47, [X(8), Y(levelPassive(8)), 0])
  ctx.pin(36, [X(28), Y(0) - 6.4, 0])
  ctx.pin(42, [X(14), Y(4.6), 0])
}

// 7. Alerjik yanıt: IgE ile duyarlanma, ikinci karşılaşmada histamin ve etkileri.
function allergic(ctx) {
  const Mc = [-18, 2, 0]
  cell(ctx, 11, Mc, 10, 0xe8c6d8, { alpha: 0.35, seed: 2 })
  nucleusBall(ctx, 11, [Mc[0] - 2, Mc[1] - 1, 0], 3.2, 0x6a3f8a)
  const grains = granules(ctx, 12, Mc, 8.5, 60, 0.75, 0x8a4c9e, 23)
  // Plazma hücresi IgE salgılar, IgE'ler mast hücresi zarındaki reseptörlere kuyruklarından bağlanır.
  const P = [-48, 14, 0]
  cell(ctx, 41, P, 5, 0xd6c4e6, { alpha: 0.4, squash: [1.2, 0.9, 1], seed: 4 })
  nucleusBall(ctx, 41, [P[0] - 3, P[1], 0], 1.9, 0x463c8c)
  const sites = []
  for (let i = 0; i < 6; i++) {
    const a = 0.35 + (i / 5) * (PI - 0.7)
    sites.push([a, [Mc[0] + 10 * cos(a), Mc[1] + 10 * sin(a), 0]])
  }
  const tips = []
  sites.forEach(([a, p], i) => {
    const ab = antibody(ctx, 51, [0, 0, 0], [cos(a), sin(a), 0], 0.6, { color: ige, chain: 0xe7a7cf })
    const start = new T.Vector3(P[0] + 5, P[1], 0)
    const tip = antigenTip(0.6)[i % 2]
    const end = new T.Vector3(...p)
    tips.push(new T.Vector3(...tip).applyQuaternion(ab.quaternion).add(end))
    ctx.animate((t) => {
      const k = ease(phase(t, 0.02 + 0.025 * i, 0.27 + 0.025 * i))
      show(ab, k > 0)
      ab.position.lerpVectors(start, end, k)
      ab.position.y += 9 * sin(PI * k)
    })
  })
  // İkinci karşılaşma: polen taneleri iki komşu IgE'yi köprüler.
  for (let i = 0; i < 3; i++) {
    const g = ctx.group()
    ctx.ball(50, [0, 0, 0], 2, 0xe9c13a, null, g)
    for (let k = 0; k < 20; k++) {
      const y = 1 - (2 * (k + 0.5)) / 20,
        a = k * 2.4,
        q = Math.sqrt(1 - y * y)
      ctx.tube(50, [[q * cos(a) * 1.9, y * 1.9, q * sin(a) * 1.9], [q * cos(a) * 2.7, y * 2.7, q * sin(a) * 2.7]], [0.22, 0.04], 0xd4a52a, g)
    }
    const [a1] = sites[i * 2],
      [a2] = sites[i * 2 + 1]
    const mid = (a1 + a2) / 2
    const left = tips[2 * i], right = tips[2 * i + 1]
    const radial = new T.Vector3(cos(mid), sin(mid), 0)
    const height = Math.sqrt(2 ** 2 - left.distanceToSquared(right) / 4)
    const target = left.clone().lerp(right, 0.5).addScaledVector(radial, height)
    const from = target.clone().addScaledVector(radial, 15)
    ctx.animate((t) => {
      g.position.lerpVectors(from, target, ease(phase(t, 0.45 + 0.03 * i, 0.6 + 0.03 * i)))
      show(g, t > 0.42)
      g.scale.setScalar(Math.max(0.001, phase(t, 0.42, 0.46)))
    })
  }
  // Granüller boşalır, histamin dokuya yayılır.
  grains.forEach((m, i) => {
    const home = m.position.clone()
    const dir = home.clone().sub(new T.Vector3(...Mc)).normalize()
    ctx.animate((t) => {
      const k = ease(phase(t, 0.66 + 0.001 * i, 0.82 + 0.001 * i))
      m.position.copy(home).addScaledVector(dir, 10 * k)
      m.userData.pigment.setRGB(0.54 + 0.35 * k, 0.3 + 0.4 * k, 0.62 - 0.45 * k).convertLinearToSRGB()
    })
  })
  // Hedef dokular: toplardamarcığın geçirgenliği artar, bronş düz kası kasılır.
  const vessel = ctx.group()
  vessel.position.set(22, 16, 0)
  shell(ctx, 13, 0xe5a9a0, { x0: -10, x1: 30, r0: 3.4, r1: 4, a0: PI, a1: tau }, vessel)
  for (let i = 0; i < 3; i++) redCell(ctx, 20, [-4 + 12 * i, 0, -1.4], 0.48, [0, PI / 2, i], oxygen(1), vessel)
  const Br = [36, -14, 0]
  const bronchus = ctx.group()
  bronchus.position.set(...Br)
  shell(ctx, 52, 0xd58a7c, { x0: -4, x1: 4, r0: 8.2, r1: 10.4, rough: (_, a, r) => r > 9 ? 0.3 * sin(a * 14) : 0 }, bronchus)
  shell(ctx, 53, 0xeab0a6, { x0: -4.4, x1: 4.4, r0: 6.2, r1: 8.2, rough: (_, a, r) => r < 7 ? 0.8 * Math.max(0, sin(a * 9)) : 0 }, bronchus)
  bronchus.rotation.y = PI / 2
  const plug = ctx.ball(53, [Br[0], Br[1], 0], 4.5, 0xe9e0a0)
  finish(plug, "solution", 0.5)
  ctx.animate((t) => {
    const k = ease(phase(t, 0.75, 0.95))
    vessel.scale.set(1, 1 + 0.4 * k, 1 + 0.4 * k)
    bronchus.scale.set(1, 1 - 0.32 * k, 1 - 0.32 * k)
    show(plug, k > 0)
    plug.scale.setScalar(Math.max(0.001, 3.7 * k))
  })
  for (let i = 0; i < 5; i++) {
    const drops = stream(ctx, [[18 + 6 * i, 14, -1], [19 + 6 * i, 8, -1], [20 + 6 * i, 3, -1]], 0x7fb7d3, 0.45, 2, i * 0.2, 1, 0)
    ctx.animate((t) => drops.forEach((d) => show(d, t > 0.78)))
  }
  ctx.pin(41, [P[0] - 1, P[1] + 3, 3])
  ctx.pin(51, sites[2][1].map((v, k) => v + [cos(sites[2][0]), sin(sites[2][0]), 0][k] * 2))
  ctx.pin(11, [Mc[0] - 6, Mc[1] - 6, 5])
  ctx.pin(12, [Mc[0] + 3, Mc[1] - 3, 2])
  ctx.pin(50, [Mc[0] + 16.5 * cos(sites[0][0]), Mc[1] + 16.5 * sin(sites[0][0]) + 3, 0])
  ctx.pin(13, [30, 16 + 4, -1])
  ctx.pin(52, [Br[0], Br[1] + 9.5, 0])
  ctx.pin(53, [Br[0], Br[1] - 7, 0])
}

export default {
  parts: [
    [1, "Korun tabakası", "Stratum corneum", outer, "Derinin en dışındaki ölü, keratinli hücre katmanıdır. Mikroorganizmaların içeri geçmesini engelleyen dayanıklı bir fiziksel örtüdür.", "Sağlam deriden bakteri geçemez, kesikten geçebilir."],
    [2, "Üst deri", "Epidermis", outer, "Canlı hücreleri sürekli bölünerek yüzeyi yeniler.", "Yaranın kenarındaki hücreler bölünerek açığı kapatır."],
    [3, "Alt deri", "Dermis", outer, "Damarları ve savunma hücrelerini taşıyan bağ dokusudur.", "Kesikten giren bakteriler iç savunmayla burada karşılaşır."],
    [4, "Yağ ve ter salgısı", "Sebum et sudor", outer, "Deri yüzeyinin pH'ını düşürür, birçok mikroorganizmanın tutunmasını ve çoğalmasını zorlaştırır.", "Ter gözeneğinden yüzeye çıkan kanalı bul."],
    [5, "Kesik", "Vulnus", outer, "Deri bütünlüğü bozulunca patojenler iç dokulara ulaşabilir ve enfeksiyon riski artar.", "Föydeki K ve L deney hayvanlarını hatırla."],
    [6, "Mukus", "Mucus", outer, "Solunum, sindirim, boşaltım ve üreme kanallarının iç yüzeyini örter. Yabancı parçacıkları yakalar.", "Yakalanan parçacıklar öksürme ve hapşırmayla da atılabilir."],
    [7, "Silli epitel", "Epithelium ciliatum", outer, "Sillerin düzenli çırpması mukusu ve yakalanan parçacıkları yutağa doğru taşır.", "Sillerin aynı yönde dalgalandığını izle."],
    [8, "Kadeh hücresi", "Exocrinocytus caliciformis", outer, "Silli hücrelerin arasında mukus salgılar.", "Kadeh biçimini silli hücrelerle karşılaştır."],
    [9, "Bakteri", "Bacterium", innate, "Bakterilerin yalnızca bir bölümü hastalık yapar. Burada dokuya giren patojen bir bakteri gösteriliyor.", "Kamçılarıyla hareket edebilen çubuk biçimli bakteriler."],
    [10, "Lizozim", "Lysozymum", outer, "Gözyaşı, tükürük ve mukustaki bu enzim bazı bakterilerin hücre duvarını parçalar.", "Mavi tanecikleri mukusun içinde bul."],
    [11, "Mast hücresi", "Mastocytus", innate, "Bağ dokusunda bulunur. Granüllerinde histamin depolar.", "Yangı ve alerjide aynı hücre rol alır."],
    [12, "Histamin", "Histaminum", innate, "Küçük atardamarları genişletir ve kılcal damarların hemen sonrasındaki toplardamarcıkların geçirgenliğini artırır. Kızarıklık, sıcaklık ve şişlik bu yüzden oluşur.", "Antihistaminik ilaçlar histaminin reseptörlerine bağlanmasını engeller."],
    [13, "Toplardamarcık", "Venula postcapillaris", innate, "Kılcal ağdan kanı toplar. Yangıda duvarının geçirgenliği artar. Sıvı ve bazı proteinler dokuya sızar. Nötrofiller endotel hücreleri arasından geçer.", "Çapın zaman çubuğuyla değiştiğini izle."],
    [14, "Nötrofil", "Granulocytus neutrophilus", innate, "Yangı bölgesine ilk ulaşan akyuvardır. Damar duvarından sıyrılarak dokuya geçer ve bakterileri fagositozla yok eder.", "Çok loblu çekirdeğinden tanı."],
    [15, "Makrofaj", "Macrophagus", innate, "Dokularda bulunan büyük bir fagosittir. Kandan dokuya geçen monositler de makrofaja dönüşebilir. Sitokin salgılayarak diğer savunma hücrelerini çağırır.", "Yalancı ayaklarıyla bakteriyi sardığını izle."],
    [16, "Sitokinler", "Cytokina", innate, "Bağışıklık hücreleri arasında haberleşmeyi sağlayan sinyal molekülleridir. Bazıları kan yoluyla beyne ulaşarak ateşe neden olur.", "Makrofajdan çıkan turkuaz işaretleri izle."],
    [17, "Pıhtı", "Thrombus", innate, "Fibrin ağı kan kaybını azaltır ve mikroorganizmaların sağlam dokulara yayılmasını sınırlar.", "Fibrinojeni az olan deney hayvanında enfeksiyonun daha kolay yayıldığını hatırla."],
    [18, "Ödem sıvısı", "Oedema", innate, "Geçirgenliği artan damardan dokuya geçen sıvıdır. Şişliğe neden olur.", "Mavi damlaların damardan dokuya geçtiğini gör."],
    [19, "Kıymık", "Corpus alienum", innate, "Dokuyu zedeleyen ve mikropları içeri taşıyan yabancı cisim.", "Yangı, doku hasarına karşı verilen bir doğal savunma tepkisidir."],
    [20, "Alyuvar", "Erythrocytus", innate, "Yangı bölgesine gelen kanın artması kızarıklığa ve sıcaklık artışına yol açar.", "Kan dolaşımı modelinde alyuvarın yapısını incele."],
    [21, "Yalancı ayak", "Pseudopodium", innate, "Makrofaj zarının uzantılarıdır. Bakteriyi sararak hücre içine alır.", "Uzantıların bakterinin çevresinde birleştiğini izle."],
    [22, "Fagozom", "Phagosoma", innate, "İçine alınan bakteriyi saran zarlı kesedir.", "Zarın hücre zarından koptuğuna dikkat et."],
    [23, "Lizozom", "Lysosoma", innate, "Sindirim enzimleri taşıyan kesedir. Fagozomla kaynaşır.", "Lizozom modelinde zarlı keseleri daha yakından incele."],
    [24, "Fagolizozom", "Phagolysosoma", innate, "Lizozom ile fagozomun kaynaşmasıyla oluşur. Bakteri burada enzimlerle parçalanır.", "Bakterinin küçüldüğü anı bul."],
    [25, "Doğal katil hücre", "Lymphocytus NK", innate, "Fagositoz yapmaz. Salgıladığı maddelerle virüs bulaşmış ve anormal çoğalan hücreleri yok eder.", "Kırmızı granüllerin hedef hücreye aktarıldığını izle."],
    [26, "Virüs bulaşmış hücre", "Cellula infecta", innate, "İçinde virüs çoğalan vücut hücresidir. İnterferon salgılayarak komşu hücreleri uyarır.", "Hücrenin içindeki turuncu virüsleri bul."],
    [27, "Virüs", "Virus", innate, "Yalnızca canlı hücre içinde çoğalabilen patojendir. Yüzey proteinleri antijen olarak tanınır.", "Turuncu yüzey çıkıntıları antijendir."],
    [28, "İnterferon", "Interferonum", proteins, "Virüs bulaşmış hücrenin salgıladığı antimikrobiyal proteindir. Komşu hücrelerin zarındaki reseptörlere bağlanır.", "Küçük sarmal proteinleri reseptörlere kadar izle."],
    [29, "İnterferon reseptörü", "Receptor interferoni", proteins, "Komşu hücrenin zarında interferonu bağlayan proteindir.", "Reseptörün iki zincirli olduğuna dikkat et."],
    [30, "Antiviral proteinler", "Proteina antiviralia", proteins, "İnterferonla uyarılan hücrede üretilir. Virüslerin bu hücrede çoğalmasını sınırlar.", "Yeşil taneciklerin zamanla arttığını gör."],
    [31, "Kompleman işaretleri", "Complementum", proteins, "Kanda ve doku sıvısında bulunan kompleman proteinlerinin bazıları mikrop yüzeyine tutunur. Böylece fagositler mikrobu kolay tanır.", "Bakteri zarındaki turuncu işaretleri bul."],
    [32, "Zar saldırı kompleksi", "Complexus membranam aggrediens", proteins, "Kompleman proteinlerinin mikrop zarında oluşturduğu halka biçimli gözenektir. Zarın seçici geçirgenliği bozulur. Bu durum bazı bakterilerin ölümüne yol açabilir.", "Halkanın sırayla tamamlandığını izle."],
    [33, "Bakteri hücre zarı", "Membrana bacterialis", proteins, "Çift katlı lipit zardır. Ön kesitte lipit başları görülür.", "Gözenek iki lipit katmanını da delip geçer."],
    [34, "B lenfositi", "Lymphocytus B", acquired, "Kemik iliğinde olgunlaşır. Zarındaki reseptörler antijenin doğal yapısına doğrudan bağlanır.", "Reseptörlerin antikorla aynı Y biçiminde olduğuna bak."],
    [35, "Yardımcı T lenfositi", "Lymphocytus T auxiliarius", acquired, "Timüste olgunlaşır. Yalnız başka bir hücrenin yüzeyinde sunulan antijen parçasını tanır, sitokinlerle B lenfositlerini ve makrofajları uyarır.", "B hücresinden farklı olarak serbest antijene bağlanmaz."],
    [36, "Antijen", "Antigenum", acquired, "Bağışıklık yanıtı başlatabilen yabancı moleküldür. Mikrop yüzey proteinleri, toksinler ve polenler örnektir.", "B hücresi bütün virüse, T hücresi sunulan parçaya bağlanır."],
    [37, "B hücresi reseptörü", "Receptor lymphocyti B", acquired, "Zara bağlı antikordur. Her B lenfositi yalnız bir antijene uyan reseptörler taşır.", "Antijenin reseptörün iki ucundan hangisine bağlandığını bul."],
    [38, "T hücresi reseptörü", "Receptor lymphocyti T", acquired, "MHC molekülü üzerinde sunulan antijen parçasını tanır.", "Reseptörün MHC ile antijene birlikte dokunduğunu gör."],
    [39, "Dendritik hücre", "Cellula dendritica", acquired, "Deri ve mukozalarda bulunur. Patojeni fagositozla alır, parçalarını yüzeyinde lenf düğümündeki T hücrelerine sunar.", "Doğal ve kazanılmış bağışıklık arasında köprü kurar."],
    [40, "MHC molekülü", "Complexus histocompatibilitatis major", acquired, "Antijen parçasını hücre yüzeyinde T lenfositine gösteren proteindir.", "Turuncu antijen parçası MHC'nin ucunda tutulur."],
    [41, "Plazma hücresi", "Plasmocytus", acquired, "B lenfositinden farklılaşır. Geniş granüllü endoplazmik retikulumuyla saniyede binlerce antikor üretip salgılar.", "Kenara itilmiş çekirdeği ve katmanlı retikulumu bul."],
    [42, "Hafıza hücresi", "Lymphocytus memoriae", acquired, "Uzun süre yaşayan lenfositlerdir. Aynı antijenle yeniden karşılaşınca hızla etkinleşir.", "Aşılar bu hücrelerin oluşmasını sağlar."],
    [43, "Antikor", "Immunoglobulinum", acquired, "İki ağır ve iki hafif zincirden oluşan Y biçimli proteindir. Uçlarındaki değişken bölgeler belirli bir antijene bağlanır.", "Ağır zincir koyu, hafif zincir açık mavi."],
    [45, "A antijenine karşı antikorlar", "Anticorpora anti-A", acquired, "İlk karşılaşmada birkaç gün gecikmeyle yavaş yükselir. 28. gündeki ikinci karşılaşmada hafıza hücreleri sayesinde çok daha hızlı ve yüksek bir ikincil yanıt oluşur.", "Dikey eksen logaritmiktir: her çizgi on kat artış demek."],
    [46, "B antijenine karşı antikorlar", "Anticorpora anti-B", acquired, "B ile ilk kez 28. günde karşılaşılır. Bu yüzden aynı anda verilen A yanıtından yavaştır: birincil yanıttır.", "Aynı gün başlayan iki eğrinin farkı hafızadan gelir."],
    [47, "Hazır antikor", "Immunitas passiva", acquired, "Serum, plasenta ya da anne sütüyle gelen antikorlar hemen korur ama zamanla yıkılır. Alıcıda hafıza hücresi oluşmaz.", "Gri eğri, hazır antikor miktarı grafiğin alt sınırına inene kadar azalır."],
    [50, "Alerjen", "Allergenum", allergy, "Polen, toz ve küf gibi çoğu kişide zararsız olan ama bazı kişilerde aşırı yanıt başlatan antijendir.", "Polen tanesinin iki komşu IgE'yi birbirine bağladığını gör."],
    [51, "IgE antikoru", "Immunoglobulinum E", allergy, "Duyarlanma sırasında üretilir ve kuyruk kısmıyla mast hücresi zarındaki reseptörlere bağlanır. Kişi artık duyarlıdır.", "Modelde ilk karşılaşma duyarlanma evresini gösteriyor."],
    [52, "Bronş düz kası", "Musculus levis bronchi", allergy, "Histamin etkisiyle kasılır, hava yolu daralır ve nefes almak güçleşir.", "Alerjik astımda hava yolunun daralmasına katkıda bulunur."],
    [53, "Bronş mukozası", "Tunica mucosa bronchi", allergy, "Alerjik yanıtta şişer ve fazla mukus salgılar.", "Daralan halkanın ortasındaki mukus tıkacını bul."],
  ],
  sources: [
    "Biyotik 2026 · 11. sınıf Föy 6, s. 7–15",
    ["OpenStax · Doğal bağışıklık", "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-2-barrier-defenses-and-the-innate-immune-response"],
    ["OpenStax · B lenfositleri ve antikorlar", "https://openstax.org/books/microbiology/pages/18-4-b-lymphocytes-and-humoral-immunity"],
    ["NCBI · Yangıda damar geçirgenliği", "https://www.ncbi.nlm.nih.gov/books/NBK53374/"],
    ["OpenStax · T lenfositleri", "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-3-the-adaptive-immune-response-t-lymphocytes-and-their-functional-types"],
    ["Janeway's Immunobiology · Kompleman ve zar saldırı kompleksi", "https://www.ncbi.nlm.nih.gov/books/NBK27100/"],
    ["NIAID · Alerjik yanıt", "https://www.niaid.nih.gov/diseases-conditions/allergic-diseases"],
  ],
  views: [
    {
      name: "Dış savunma",
      hash: "engeller",
      hint: "Solda deri: kesikten giren bakteriler iç dokulara ulaşır. Sağda solunum yolu: mukusa takılan parçacıkları siller yutağa doğru taşır.",
      eye: [0.15, 0.3, 1],
      labels: [1, 2, 3, 4, 5, 9, 6, 7, 8, 10],
      motion: "Sillerin çırpması",
      seconds: 8,
      draw: barriers,
    },
    {
      name: "Yangısal tepki",
      hash: "yangi",
      hint: "Kıymık dokuyu zedeler ve bakterileri içeri taşır. Zaman çubuğunu ilerleterek föydeki altı aşamayı sırayla izle.",
      eye: [0.12, 0.2, 1],
      labels: [19, 9, 11, 12, 15, 16, 13, 14, 18, 17],
      motion: "Yangısal tepki",
      seconds: 14,
      trackMotion: true,
      inspectAt: { 9: 0.3, 12: 0.25, 14: 0.75, 17: 0.9, 18: 0.45, 16: 0.2 },
      caption: (t) => steps.filter(([at]) => t >= at).pop()[1],
      draw: inflammation,
    },
    {
      name: "Fagositoz",
      hash: "fagositoz",
      hint: "Solda makrofaj bakteriyi yalancı ayaklarıyla sararak içine alır ve lizozomlarla sindirir. Sağda doğal katil hücre virüs bulaşmış hücreyi yok eder.",
      eye: [0, 0.15, 1],
      labels: [15, 21, 9, 22, 23, 24, 25, 26, 27],
      motion: "Fagositoz",
      seconds: 10,
      trackMotion: true,
      inspectAt: { 9: 0.5, 23: 0.4, 21: 0.32, 22: 0.5, 24: 0.85 },
      caption: (t) =>
        t < 0.2
          ? "Makrofaj bakteriyi tanır."
          : t < 0.42
            ? "Yalancı ayaklar bakteriyi sarar."
            : t < 0.6
              ? "Bakteri fagozom içinde hücreye alınır."
              : t < 0.8
                ? "Lizozomlar fagozomla kaynaşır: fagolizozom."
                : "Enzimler bakteriyi parçalar. Doğal katil hücrenin hedefi büzülüp ölür.",
      draw: phagocytosis,
    },
    {
      name: "Savunma proteinleri",
      hash: "proteinler",
      hint: "Solda interferon virüs bulaşmış hücreden komşu hücrenin reseptörlerine ulaşır. Sağda kompleman proteinleri bakteri zarında gözenek açar.",
      eye: [0.1, 0.64, 1],
      labels: [26, 27, 28, 29, 30, 31, 32, 33],
      motion: "Proteinlerin etkisi",
      seconds: 10,
      trackMotion: true,
      inspectAt: { 30: 0.9, 32: 0.9, 28: 0.5 },
      draw: defenceProteins,
    },
    {
      name: "B ve T lenfositleri",
      hash: "lenfositler",
      hint: "B lenfositi antijene doğrudan bağlanır. T lenfositi dendritik hücrenin MHC üzerinde sunduğu parçayı tanır. Seçilen B hücresi çoğalır, plazma ve hafıza hücrelerine farklılaşır.",
      eye: [0, 0.1, 1],
      labels: [34, 37, 36, 39, 40, 35, 38, 41, 42, 43],
      motion: "Klonal seçilim ve çoğalma",
      seconds: 12,
      samples: [0.5, 0.9, 1],
      trackMotion: true,
      inspectAt: { 41: 0.9, 42: 0.9, 43: 0.92 },
      caption: (t) =>
        t < 0.25 ? "Tanıma: antijen uygun reseptöre bağlanır." : t < 0.6 ? "Yardımcı T hücresinden de sinyal alan B hücresi çoğalır." : "Farklılaşma: plazma hücreleri antikor salgılar, hafıza hücreleri uzun süre kalır.",
      draw: lymphocytes,
    },
    {
      name: "Birincil ve ikincil yanıt",
      hash: "hafiza",
      hint: "Kanda antikor düzeyi, logaritmik ölçek. 0. gün A antijeni, 28. gün A ve B antijenleri verildi. Gri eğri, 0. gün hazır antikor alan bir kişiyi gösterir.",
      eye: [0, 0, 1],
      labels: [45, 46, 47, 36, 42],
      motion: "Günler",
      seconds: 12,
      inspectAt: { 42: 0.5, 46: 0.85 },
      caption: (t) => {
        const d = 56 * t
        const f = (l) => l < 0.001 ? "≤1" : Math.round(10 ** l).toLocaleString("tr-TR")
        const b = d < 28 ? "B antijeni henüz verilmedi" : "Anti-B " + f(levelB(d))
        return Math.floor(d) + ". gün · Anti-A " + f(levelA(d)) + " · " + b +
          " · Hazır antikor " + f(levelPassive(d)) + " · Şematik değerler, logaritmik ölçek (birim)"
      },
      draw: memory,
    },
    {
      name: "Alerjik yanıt",
      hash: "alerji",
      hint: "İlk karşılaşmada plazma hücrelerinin ürettiği IgE mast hücrelerine bağlanır. Aynı alerjenle yeniden karşılaşınca mast hücresi histamin boşaltır. Damar genişler, bronş daralır.",
      eye: [0, 0.12, 1],
      labels: [41, 51, 11, 12, 50, 13, 52, 53],
      motion: "Alerjik yanıt",
      seconds: 12,
      samples: [0.32, 0.46, 0.85, 1],
      trackMotion: true,
      inspectAt: { 51: 0.4, 50: 0.7, 52: 1, 53: 1 },
      caption: (t) =>
        t < 0.4
          ? "İlk karşılaşma: IgE üretilir ve mast hücrelerine bağlanır (duyarlanma)."
          : t < 0.66
            ? "Yeniden karşılaşma sırasında alerjen komşu IgE'leri birbirine bağlar."
            : t < 0.78
              ? "Mast hücresi granüllerini boşaltır, histamin yayılır."
              : "Damar geçirgenliği artar, bronş düz kası kasılır ve mukus artar.",
      draw: allergic,
    },
  ],
}
