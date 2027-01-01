import * as Three from "three"
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js"
import { BOLUM, ARAC } from "./equipment.js"
import { GH, FT } from "./scenarios.js"
const RES = {
  b_dag: "/fizik/sahne/b_dag.jpeg",
  b_deniz: "/fizik/sahne/b_deniz.jpeg",
  b_depo: "/fizik/sahne/b_depo.jpeg",
  b_ev: "/fizik/sahne/b_ev.jpeg",
  b_gecekir: "/fizik/sahne/b_gecekir.jpeg",
  b_lab: "/fizik/sahne/b_lab.jpeg",
  b_ocak: "/fizik/sahne/b_ocak.jpeg",
  b_orman: "/fizik/sahne/b_orman.jpeg",
  b_park: "/fizik/sahne/b_park.jpeg",
  b_pilon: "/fizik/sahne/b_pilon.jpeg",
  b_salon: "/fizik/sahne/b_salon.jpeg",
  b_sehir: "/fizik/sahne/b_sehir.jpeg",
  b_sokak: "/fizik/sahne/b_sokak.jpeg",
  env: "/fizik/sahne/env.jpeg",
  k_agac: "/fizik/sahne/k_agac.jpeg",
  k_akdeniz: "/fizik/sahne/k_akdeniz.jpeg",
  k_ay: "/fizik/sahne/k_ay.jpeg",
  k_binalar: "/fizik/sahne/k_binalar.jpeg",
  k_dagk: "/fizik/sahne/k_dagk.jpeg",
  k_denizk: "/fizik/sahne/k_denizk.jpeg",
  k_depok: "/fizik/sahne/k_depok.jpeg",
  k_evk: "/fizik/sahne/k_evk.jpeg",
  k_gece: "/fizik/sahne/k_gece.jpeg",
  k_gokk: "/fizik/sahne/k_gokk.jpeg",
  k_hubble: "/fizik/sahne/k_hubble.jpeg",
  k_kahve: "/fizik/sahne/k_kahve.jpeg",
  k_kanal: "/fizik/sahne/k_kanal.jpeg",
  k_kopru: "/fizik/sahne/k_kopru.jpeg",
  k_motor: "/fizik/sahne/k_motor.jpeg",
  k_otoyol: "/fizik/sahne/k_otoyol.jpeg",
  k_para: "/fizik/sahne/k_para.jpeg",
  k_parkk: "/fizik/sahne/k_parkk.jpeg",
  k_pilonk: "/fizik/sahne/k_pilonk.jpeg",
  k_retina: "/fizik/sahne/k_retina.jpeg",
  k_roket: "/fizik/sahne/k_roket.jpeg",
  k_salonk: "/fizik/sahne/k_salonk.jpeg",
  k_sehirk: "/fizik/sahne/k_sehirk.jpeg",
  k_tugla: "/fizik/sahne/k_tugla.jpeg",
  k_yol: "/fizik/sahne/k_yol.jpeg",
  p_ay: "/fizik/sahne/p_ay.webp",
  p_dunya: "/fizik/sahne/p_dunya.webp",
  p_gunes: "/fizik/sahne/p_gunes.webp",
  p_jupiter: "/fizik/sahne/p_jupiter.webp",
  p_mars: "/fizik/sahne/p_mars.webp",
  p_saturn: "/fizik/sahne/p_saturn.webp",
  p_venus: "/fizik/sahne/p_venus.webp",
  pencere: "/fizik/sahne/pencere.jpeg",
}
// ==== motor.js ====
// Motor: çizim yardımcıları, arka planlar, deney kaydı
// Sahne 900×520 birimlik bir kutudur; BL,BT,BR,BB görünen alanın gerçek sınırlarıdır.
let cv
const TAU = Math.PI * 2,
  GY = 430
let X,
  FS = 1,
  BL = 0,
  BT = 0,
  BR = 900,
  BB = 520,
  IN = "#10193d",
  zaman = 0
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
  lerp = (a, b, t) => a + (b - a) * t,
  rad = (d) => (d * Math.PI) / 180,
  deg = (r) => (r * 180) / Math.PI,
  {
    sin,
    cos,
    sqrt,
    PI,
    abs,
    hypot,
    atan2,
    exp,
    log10,
    pow,
    random: rnd,
    min,
    max,
    floor,
    round,
    asin,
    tan,
    sign,
  } = Math
const K = {
  ink: "#10193d",
  mav: "#1f4fe0",
  kir: "#e8412a",
  sar: "#ffd24a",
  yes: "#0f8f5a",
  bey: "#fff",
  gri: "#7f8bad",
  mor: "#8b3fc4",
  tur: "#f0861c",
  cam: "#bfe3ff",
  ac: "#6fd3ff",
  pem: "#ff8fb0",
}
const N = (v, d) => {
  if (v == null || isNaN(v)) return "—"
  if (!isFinite(v)) return "∞"
  const a = abs(v)
  if (d == null) d = a >= 100 ? 0 : a >= 10 ? 1 : a >= 0.1 || a == 0 ? 2 : 3
  if (a >= 1e6 || (a > 0 && a < 1e-3 && d < 4)) {
    const e = floor(log10(a))
    return N(v / 10 ** e, 2) + "×10" + ust(e)
  }
  return v
    .toFixed(d)
    .replace(/^-0([.,]0*)?$/, (m, g) => "0" + (g || ""))
    .replace(".", ",")
}
const ust = (n) => String(n).replace(/[-0-9]/g, (c) => (c == "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]))

// ---- çizim ----
const R = (x, y, w, h, c, r = 0) => {
  X.fillStyle = c
  X.beginPath()
  r ? X.roundRect(x, y, w, h, r) : X.rect(x, y, w, h)
  X.fill()
}
const C = (x, y, r, c, s, w = 2) => {
  X.beginPath()
  X.arc(x, y, max(0, r), 0, TAU)
  if (c) {
    X.fillStyle = c
    X.fill()
  }
  if (s) {
    X.strokeStyle = s
    X.lineWidth = w
    X.stroke()
  }
}
const L = (p, c, w = 2, d) => {
  if (p.length < 2) return
  X.strokeStyle = c
  X.lineWidth = w
  X.lineCap = X.lineJoin = "round"
  X.setLineDash(d || [])
  X.beginPath()
  p.forEach((q, i) => (i ? X.lineTo(q[0], q[1]) : X.moveTo(q[0], q[1])))
  X.stroke()
  X.setLineDash([])
}
const Pg = (p, c, s, w = 2) => {
  X.beginPath()
  p.forEach((q, i) => (i ? X.lineTo(q[0], q[1]) : X.moveTo(q[0], q[1])))
  X.closePath()
  if (c) {
    X.fillStyle = c
    X.fill()
  }
  if (s) {
    X.strokeStyle = s
    X.lineWidth = w
    X.lineJoin = "round"
    X.stroke()
  }
}
let HL = 0
const T = (s, x, y, o = {}) => {
  const z = (o.s || 16) * FS
  X.font = `${o.b ? 700 : 600} ${z}px "Geist Variable",system-ui,sans-serif`
  X.textAlign = o.a || "left"
  X.textBaseline = "middle"
  const ew = o.w || (FS > 1 && !o.a && x > BL + 20 ? max(60, BR - 4 - x) : 0)
  if (ew) {
    const m = X.measureText(s).width
    if (m > ew) {
      const q = max(o.w ? 0.6 : 0.72, ew / m)
      X.font = `${o.b ? 700 : 600} ${z * q}px "Geist Variable",system-ui,sans-serif`
      if (!o.w && m * q > ew) x -= m * q - ew
    }
  }
  const c = o.c || IN
  if (HL && (c == "#fff" || c == IN)) {
    X.lineJoin = "round"
    X.lineWidth = 3.5 * FS
    X.strokeStyle = c == "#fff" ? "#10193dd0" : IN == "#fff" ? "#10193dd0" : "#ffffffd0"
    X.strokeText(s, x, y)
  }
  X.fillStyle = c
  X.fillText(s, x, y)
}
const TW = (s, z = 16) => {
  X.font = `600 ${z * FS}px "Geist Variable",system-ui,sans-serif`
  return X.measureText(s).width
}
// beyaz etiket
const E = (s, x, y, c = "#fff", t = K.ink, z = 16) => {
  const hl = HL
  HL = 0
  const w = TW(s, z) + 16 * FS,
    h = (z + 9) * FS
  x = clamp(x, BL + w / 2 + 4, BR - w / 2 - 4)
  R(x - w / 2, y - h / 2, w, h, c, 7)
  T(s, x, y + 1, { a: "center", c: t, s: z })
  HL = hl
}
// ok (vektör)
const ok = (x1, y1, x2, y2, c, w = 5, et) => {
  const l = hypot(x2 - x1, y2 - y1)
  if (l < 3) return
  const a = atan2(y2 - y1, x2 - x1),
    h = min(l * 0.6, w * 3.1)
  L(
    [
      [x1, y1],
      [x2 - cos(a) * h * 0.8, y2 - sin(a) * h * 0.8],
    ],
    c,
    w,
  )
  Pg(
    [
      [x2, y2],
      [x2 - cos(a - 0.45) * h, y2 - sin(a - 0.45) * h],
      [x2 - cos(a + 0.45) * h, y2 - sin(a + 0.45) * h],
    ],
    c,
  )
  if (et) E(et, x2 + cos(a) * (16 + TW(et) * 0.5 * abs(cos(a))), y2 + sin(a) * 20)
}
const gr = (x1, y1, x2, y2, ...c) => {
  const g = X.createLinearGradient(x1, y1, x2, y2)
  c.forEach((k, i) => g.addColorStop(i / (c.length - 1), k))
  return g
}
const rg = (x, y, r, ...c) => {
  const g = X.createRadialGradient(x, y, 0, x, y, r)
  c.forEach((k, i) => g.addColorStop(i / (c.length - 1), k))
  return g
}
const mix = (a, b, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
    u = p(a),
    v = p(b)
  return (
    "#" +
    u
      .map((q, i) =>
        round(lerp(q, v[i], clamp(t, 0, 1)))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  )
}
const alfa = (c, a) =>
  c +
  round(clamp(a, 0, 1) * 255)
    .toString(16)
    .padStart(2, "0")
// küre
const top_ = (x, y, r, c) => {
  X.beginPath()
  X.arc(x, y, r, 0, TAU)
  const g = X.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r)
  g.addColorStop(0, mix(c, "#ffffff", 0.75))
  g.addColorStop(0.35, c)
  g.addColorStop(1, mix(c, "#000022", 0.5))
  X.fillStyle = g
  X.fill()
}
const golge = (x, y, r) => {
  X.fillStyle = "#10193d2e"
  X.beginPath()
  X.ellipse(x, y, r, r * 0.18, 0, 0, TAU)
  X.fill()
}
const kutu = (x, y, w, h, c) => {
  R(x, y, w, h, c, 4)
  R(x, y + h * 0.78, w, h * 0.22, "#0000221f", 4)
  R(x + 3, y + 3, w - 6, 4, "#ffffff66", 2)
}
const tutamak = (x, y, r = 15) => {
  const p = sin(zaman * 4) * 2
  C(x, y, r + 5 + p, "#ffffff44")
  C(x, y, r, null, "#fff", 4)
  C(x, y, r - 4, null, K.kir, 3)
}
const dondur = (x, y, a, f) => {
  X.save()
  X.translate(x, y)
  X.rotate(a)
  f()
  X.restore()
}
const araba = (x, y, c = K.kir, yon = 1, o = 1) => {
  X.save()
  X.translate(x, y)
  X.scale(yon * o, o)
  golge(0, 2, 62)
  X.beginPath()
  X.moveTo(-58, -10)
  X.lineTo(-58, -26)
  X.quadraticCurveTo(-54, -34, -40, -35)
  X.quadraticCurveTo(-22, -58, -4, -58)
  X.lineTo(14, -57)
  X.quadraticCurveTo(30, -50, 38, -35)
  X.quadraticCurveTo(60, -31, 60, -16)
  X.lineTo(58, -10)
  X.closePath()
  X.fillStyle = gr(0, -58, 0, -8, mix(c, "#ffffff", 0.25), c, mix(c, "#000022", 0.35))
  X.fill()
  Pg(
    [
      [-32, -36],
      [-17, -52],
      [-3, -52],
      [-3, -36],
    ],
    "#cfeaff",
  )
  Pg(
    [
      [2, -36],
      [2, -52],
      [13, -51],
      [27, -36],
    ],
    "#cfeaff",
  )
  R(52, -28, 8, 7, K.sar, 3)
  R(-59, -27, 5, 8, "#a01020", 2)
  for (const q of [-34, 34]) {
    C(q, -9, 12, "#141a2e")
    C(q, -9, 6, "#c8d2ea")
  }
  X.restore()
}
const insan = (x, y, h = 90, c = K.mav, o = {}) => {
  const k = h / 90
  X.save()
  X.translate(x, y)
  X.scale(k * (o.y || 1), k)
  const a = o.w ? sin(o.w) * 0.6 : 0.12
  L(
    [
      [0, -38],
      [sin(a) * 22, -20],
      [sin(a) * 26 - (o.w ? 3 : 0), 0],
    ],
    "#27305c",
    9,
  )
  L(
    [
      [0, -38],
      [-sin(a) * 22, -20],
      [-sin(a) * 26, 0],
    ],
    "#1b2247",
    9,
  )
  L(
    [
      [0, -66],
      [0, -40],
    ],
    c,
    19,
  )
  const kol = o.kol ?? (o.w ? -a * 0.9 : 0.25)
  L(
    [
      [0, -68],
      [sin(kol) * 17 + 4, -52],
      [sin(kol) * 30 + 9, -40],
    ],
    mix(c, "#000022", 0.25),
    7,
  )
  C(sin(kol) * 30 + 9, -39, 4, "#f2bf96")
  C(0, -83, 10, "#f2bf96")
  X.fillStyle = "#3a2418"
  X.beginPath()
  X.arc(0, -85, 10.5, PI * 0.95, TAU * 1.02)
  X.fill()
  X.restore()
}
const agac = (x, y, k = 1) => {
  R(x - 4 * k, y - 30 * k, 8 * k, 30 * k, "#7a4a2a")
  C(x, y - 48 * k, 24 * k, "#2f8f4e")
  C(x - 14 * k, y - 38 * k, 16 * k, "#267a41")
  C(x + 13 * k, y - 40 * k, 15 * k, "#45a862")
}
const yay = (x1, y1, x2, y2, n = 12, w = 12, c = "#5b688f") => {
  const l = hypot(x2 - x1, y2 - y1),
    a = atan2(y2 - y1, x2 - x1),
    p = [[x1, y1]]
  for (let i = 0; i <= n; i++) {
    const t = 0.08 + (0.84 * i) / n,
      q = i % 2 ? w : -w
    p.push([x1 + cos(a) * l * t - sin(a) * q, y1 + sin(a) * l * t + cos(a) * q])
  }
  p.push([x2, y2])
  L(p, c, 3.5)
}
const pil = (x, y, w = 70, h = 34, t = "") => {
  R(x, y, w, h, "#22305f", 5)
  R(x + w * 0.68, y, w * 0.32, h, K.tur, 5)
  R(x + w, y + h * 0.3, 6, h * 0.4, "#c8d2ea", 2)
  T("+", x + w * 0.84, y + h / 2 + 1, { a: "center", s: 18, c: "#fff", b: 1 })
  if (t) T(t, x + w * 0.34, y + h / 2 + 1, { a: "center", s: 15, c: "#fff" })
}
const ampul = (x, y, p, r = 22) => {
  p = clamp(p, 0, 1)
  if (p > 0.01)
    C(x, y - r, r * (1.6 + p * 3), rg(x, y - r, r * (1.6 + p * 3), alfa("#ffe27a", 0.25 + 0.65 * p), "#ffe27a00"))
  C(x, y - r, r, mix("#dfe7f7", "#ffe27a", p * 1.6), "#5b688f", 2)
  L(
    [
      [x - 7, y - 2],
      [x - 5, y - r],
      [x + 5, y - r],
      [x + 7, y - 2],
    ],
    mix("#777777", "#ff8a00", p * 2),
    2.5,
  )
  R(x - 8, y - 2, 16, 14, "#8a94b3", 3)
}
const metre = (x, y, v, e, b, c = "#fff") => {
  R(x - 52, y - 32, 104, 64, "#26305a", 9)
  R(x - 44, y - 25, 88, 33, "#d8f2c9", 4)
  T(v + " " + e, x, y - 8, { a: "center", c: "#12301a", s: 19, b: 1 })
  T(b, x, y + 20, { a: "center", c, s: 14 })
}
const cetvel = (x, y, w, b, a, n, yon = 0, e = "") => {
  if (yon) {
    R(x - 25, y - 1, 26, w + 2, "#8a6a2a", 2)
    R(x - 24, y, 24, w, "#fff6d8", 2)
    for (let i = 0; i <= n; i++) {
      const q = y + (w * i) / n
      L(
        [
          [x - 24, q],
          [x - (i % 5 ? 16 : 9), q],
        ],
        K.ink,
        1.4,
      )
      if (i % 5 == 0) T(N(b + ((a - b) * i) / n, (a - b) % n ? 1 : 0), x - 28, q, { a: "right", s: 13 })
    }
  } else {
    R(x - 1, y - 1, w + 2, 26, "#8a6a2a", 2)
    R(x, y, w, 24, "#fff6d8", 2)
    for (let i = 0; i <= n; i++) {
      const q = x + (w * i) / n
      L(
        [
          [q, y],
          [q, y + (i % 5 ? 8 : 14)],
        ],
        K.ink,
        1.4,
      )
      if (i % 5 == 0) T(N(b + ((a - b) * i) / n, 0) + (i == n ? " " + e : ""), q, y + 36, { a: "center", s: 13 })
    }
  }
}

// Zaman grafiği: ser=[{p:[[x,y]…],c,n}]
function plot(x, y, w, h, ser, o = {}) {
  R(x, y, w, h, "#fffffff2", 10)
  const a = ser.flatMap((s) => s.p),
    xs = a.map((p) => p[0]),
    ys = a.map((p) => p[1])
  let x0 = o.x0 ?? min(0, ...xs),
    x1 = o.x1 ?? max(...xs, x0 + 1e-6),
    y0 = o.y0 ?? min(0, ...ys),
    y1 = o.y1 ?? max(...ys, y0 + 1e-6)
  if (o.y1 == null && y1 > 0) y1 *= 1.1
  if (o.y0 == null && y0 < 0) y0 *= 1.1
  if (x1 <= x0) x1 = x0 + 1
  if (y1 <= y0) y1 = y0 + 1
  const f = FS,
    px = x + 46 * f,
    pw = w - 58 * f,
    py = y + 24 * f,
    ph = h - 46 * f,
    fx = (v) => px + ((v - x0) / (x1 - x0)) * pw,
    fy = (v) => py + ph - ((v - y0) / (y1 - y0)) * ph
  for (let i = 0; i < 5; i++)
    L(
      [
        [px, py + (ph * i) / 4],
        [px + pw, py + (ph * i) / 4],
      ],
      "#dfe5f6",
      1,
    )
  L(
    [
      [px, py],
      [px, py + ph],
      [px + pw, py + ph],
    ],
    K.ink,
    2,
  )
  if (y0 < 0)
    L(
      [
        [px, fy(0)],
        [px + pw, fy(0)],
      ],
      K.gri,
      1.5,
    )
  T(N(y1), px - 5, py + 3, { a: "right", s: 12, c: K.ink })
  T(N(y0), px - 5, py + ph - 3, { a: "right", s: 12, c: K.ink })
  T(N(x1), px + pw, py + ph + 12 * f, { a: "right", s: 12, c: K.ink })
  T(o.xl || "", px + pw / 2, py + ph + 12 * f, { a: "center", s: 13, c: K.ink })
  T(o.yl || "", x + 10, y + 13 * f, { s: 13, c: K.ink, b: 1 })
  let lx = x + w - 10
  for (const s of [...ser].reverse())
    if (s.n) {
      T(s.n, lx, y + 13 * f, { a: "right", s: 13, c: s.c, b: 1 })
      lx -= TW(s.n, 13) + 12
    }
  X.save()
  X.beginPath()
  X.rect(px - 2, py - 3, pw + 8, ph + 6)
  X.clip()
  for (const s of ser) {
    if (s.d) s.p.forEach((p) => C(fx(p[0]), fy(p[1]), s.d, s.c))
    else
      L(
        s.p.map((p) => [fx(p[0]), fy(p[1])]),
        s.c,
        s.w || 3,
        s.k,
      )
    if (s.u && s.p.length) {
      const p = s.p[s.p.length - 1]
      C(fx(p[0]), fy(p[1]), 5, s.c, "#fff", 2)
    }
  }
  X.restore()
  return { fx, fy, px, py, pw, ph }
}
// eksen çubukları: L=[[ad,değer,renk]]
function cubuk(x, y, w, h, A, mx, e = "") {
  R(x, y, w, h, "#fffffff0", 10)
  const n = A.length,
    g = w / n
  A.forEach(([a, v, c], i) => {
    const H = clamp(v / mx, 0, 1) * (h - 62),
      q = x + g * i + g * 0.22
    R(q, y + h - 30 - H, g * 0.56, H, c, 4)
    T(a, x + g * (i + 0.5), y + h - 15, { a: "center", s: 14, c: K.ink })
    T(N(v) + e, x + g * (i + 0.5), y + h - 42 - H, { a: "center", s: 14, c: K.ink })
  })
}
const iz = (s, ...v) => {
  ;(s.h ??= []).push(v)
  if (s.h.length > 1500) s.h.splice(0, s.h.length, ...s.h.filter((_, i) => i % 2))
}
const ser = (s, i, c, n, o) => ({ p: (s.h || []).map((q) => [q[0], q[i]]), c, n, u: 1, ...o })

// görünür dalga boyu → renk (nm)
const renk = (l) => {
  let r = 0,
    g = 0,
    b = 0
  if (l < 380 || l > 750) return l < 380 ? "#6a4a9a" : "#6b2030"
  if (l < 440) {
    r = (440 - l) / 60
    b = 1
  } else if (l < 490) {
    g = (l - 440) / 50
    b = 1
  } else if (l < 510) {
    g = 1
    b = (510 - l) / 20
  } else if (l < 580) {
    r = (l - 510) / 70
    g = 1
  } else if (l < 645) {
    r = 1
    g = (645 - l) / 65
  } else r = 1
  const k = l < 420 ? 0.4 + (0.6 * (l - 380)) / 40 : l > 700 ? 0.4 + (0.6 * (750 - l)) / 50 : 1
  return (
    "#" +
    [r, g, b]
      .map((v) =>
        round(255 * pow(v * k, 0.8))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  )
}
const isil = (t) =>
  t < 0.25
    ? mix("#2b1a8f", "#a01f9c", t * 4)
    : t < 0.5
      ? mix("#a01f9c", "#ef4a35", t * 4 - 1)
      : t < 0.75
        ? mix("#ef4a35", "#ffb02e", t * 4 - 2)
        : mix("#ffb02e", "#fff8c8", t * 4 - 3)

// ---- arka planlar ----
const YL = [...Array(150)].map((_, i) => {
  const h = (q) => {
    const v = sin(i * q + q * 3.1) * 43758.5453
    return v - floor(v)
  }
  return [h(12.9898), h(78.233), h(37.719)]
})
const YB = (h, y, c) => {
  X.fillStyle = c
  X.beginPath()
  X.moveTo(BL, BB)
  for (let x = BL; x <= BR + 20; x += 20)
    X.lineTo(x, y - h * (0.5 + 0.5 * sin(x * 0.0063 + h) + 0.22 * sin(x * 0.017 + h * 2)))
  X.lineTo(BR + 20, BB)
  X.fill()
}
const BG = {
  lab() {
    IN = K.ink
    R(BL, BT, BR - BL, BB - BT, gr(0, BT, 0, GY, "#ffdc8c", "#ffefc9"))
    X.globalAlpha = 0.5
    for (let x = floor(BL / 150) * 150; x < BR; x += 150)
      L(
        [
          [x, BT],
          [x, GY],
        ],
        "#f6c768",
        2,
      )
    X.globalAlpha = 1
    const wx = BR - 150
    R(wx, BT + 20, 120, 78, "#e6b956", 6)
    R(wx + 6, BT + 26, 51, 66, "#bfe6ff", 3)
    R(wx + 63, BT + 26, 51, 66, "#bfe6ff", 3)
    Pg(
      [
        [wx + 6, BT + 92],
        [wx + 30, BT + 62],
        [wx + 57, BT + 92],
      ],
      "#7cc08a",
    )
    Pg(
      [
        [wx + 63, BT + 92],
        [wx + 92, BT + 54],
        [wx + 114, BT + 92],
      ],
      "#5fae76",
    )
    R(BL, GY, BR - BL, BB - GY, gr(0, GY, 0, BB, "#2f5cf0", "#1a3bb8"))
    R(BL, GY, BR - BL, 7, "#7fa0ff")
  },
  gok() {
    IN = K.ink
    R(BL, BT, BR - BL, BB - BT, gr(0, BT, 0, GY, "#58b2ff", "#d9f1ff"))
    C(BR - 110, BT + 80, 95, rg(BR - 110, BT + 80, 95, "#fff6c8", "#fff6c800"))
    C(BR - 110, BT + 80, 34, "#ffe06a")
    for (const [a, b, k] of [
      [0.12, 0.14, 1],
      [0.5, 0.08, 0.8],
      [0.72, 0.2, 1.2],
    ]) {
      const x = BL + ((a * (BR - BL) + zaman * 4 * k) % (BR - BL + 200)) - 60,
        y = BT + b * 300 + 20
      X.fillStyle = "#ffffffd9"
      X.beginPath()
      X.ellipse(x, y, 46 * k, 14 * k, 0, 0, TAU)
      X.ellipse(x - 14 * k, y - 10 * k, 20 * k, 14 * k, 0, 0, TAU)
      X.ellipse(x + 14 * k, y - 13 * k, 24 * k, 17 * k, 0, 0, TAU)
      X.fill()
    }
    YB(90, GY - 20, "#9fd3c0")
    YB(46, GY - 4, "#6fba86")
    R(BL, GY, BR - BL, BB - GY, gr(0, GY, 0, BB, "#4fa35f", "#2f7a47"))
    R(BL, GY, BR - BL, 5, "#8bd08e")
  },
  yol() {
    BG.gok()
    for (let i = 0; i < 26; i++) {
      const w = 34 + YL[i][0] * 30,
        h = 50 + YL[i][1] * 120,
        x = BL + i * 50
      R(x, GY - h, w, h, i % 2 ? "#8fb2e0" : "#a5c4ea")
      for (let a = 0; a < h - 16; a += 16)
        for (let b = 7; b < w - 9; b += 12) R(x + b, GY - h + 8 + a, 6, 8, "#e4f1ff")
    }
    R(BL, GY, BR - BL, BB - GY, "#434b63")
    R(BL, GY, BR - BL, 6, "#d5dbea")
    for (let x = floor(BL / 80) * 80; x < BR; x += 80) R(x, GY + 50, 44, 5, "#fff")
  },
  gece() {
    IN = "#ffffff"
    R(BL, BT, BR - BL, BB - BT, gr(0, BT, 0, GY, "#101a4a", "#3d3a86", "#c65f7c"))
    yildiz(0.6)
    for (let i = 0; i < 26; i++) {
      const w = 34 + YL[i][0] * 30,
        h = 40 + YL[i][1] * 130,
        x = BL + i * 50
      R(x, GY - h, w, h, i % 2 ? "#1b2050" : "#232a63")
      for (let a = 0; a < h - 16; a += 16)
        for (let b = 7; b < w - 9; b += 12)
          if ((i * 7 + a + b) % 3) R(x + b, GY - h + 8 + a, 6, 8, (i + a + b) % 4 ? "#ffd97a" : "#3b4386")
    }
    R(BL, GY, BR - BL, BB - GY, "#171c45")
    R(BL, GY, BR - BL, 4, "#5a62a8")
  },
  uzay() {
    IN = "#ffffff"
    R(BL, BT, BR - BL, BB - BT, gr(0, BT, 0, BB, "#070a22", "#121a4d"))
    C(700, 120, 360, rg(700, 120, 360, "#4a2f8f55", "#4a2f8f00"))
    C(120, 470, 320, rg(120, 470, 320, "#1f6fb044", "#1f6fb000"))
    yildiz(1)
  },
  koyu() {
    IN = "#ffffff"
    R(BL, BT, BR - BL, BB - BT, gr(0, BT, 0, BB, "#141b4a", "#0d1233"))
    X.globalAlpha = 0.16
    for (let x = floor(BL / 45) * 45; x < BR; x += 45)
      L(
        [
          [x, BT],
          [x, BB],
        ],
        "#6f86ff",
        1,
      )
    for (let y = floor(BT / 45) * 45; y < BB; y += 45)
      L(
        [
          [BL, y],
          [BR, y],
        ],
        "#6f86ff",
        1,
      )
    X.globalAlpha = 1
  },
  su() {
    IN = "#ffffff"
    R(BL, BT, BR - BL, BB - BT, gr(0, BT, 0, BB, "#2fa7e6", "#0b3f9a", "#071d58"))
    X.globalAlpha = 0.1
    for (let i = 0; i < 6; i++) {
      const x = BL + i * 190 + sin(zaman * 0.3 + i) * 30
      Pg(
        [
          [x, BT],
          [x + 50, BT],
          [x - 60, BB],
          [x - 190, BB],
        ],
        "#fff",
      )
    }
    X.globalAlpha = 1
  },
  kar() {
    IN = K.ink
    R(BL, BT, BR - BL, BB - BT, gr(0, BT, 0, GY, "#5aa2ee", "#e3f1ff"))
    for (const [x, h, c] of [
      [120, 230, "#a9c6ea"],
      [430, 290, "#93b5e2"],
      [760, 240, "#a9c6ea"],
    ]) {
      Pg(
        [
          [x - 260, GY],
          [x, GY - h],
          [x + 260, GY],
        ],
        c,
      )
      Pg(
        [
          [x - 68, GY - h * 0.74],
          [x, GY - h],
          [x + 68, GY - h * 0.74],
          [x + 28, GY - h * 0.68],
          [x, GY - h * 0.76],
          [x - 30, GY - h * 0.66],
        ],
        "#fff",
      )
    }
    R(BL, GY, BR - BL, BB - GY, gr(0, GY, 0, BB, "#ffffff", "#cfe0f7"))
  },
}
function yildiz(a) {
  for (const [p, q, r] of YL) {
    X.globalAlpha = a * (0.35 + 0.65 * abs(sin(zaman * 0.6 * r + p * 9)))
    C(BL + p * (BR - BL), BT + q * (BB - BT) * 0.95, 0.7 + r * 1.3, "#fff")
  }
  X.globalAlpha = 1
}
const dunya = (x, y, r) => {
  C(x, y, r * 1.12, rg(x, y, r * 1.12, "#6fc4ff", "#6fc4ffcc", "#6fc4ff00"))
  if (gokcisim("dunya", x, y, r)) return
  C(x, y, r, rg(x - r * 0.4, y - r * 0.4, r * 1.9, "#58b8ff", "#1d57c9", "#061a4a"))
  X.save()
  X.beginPath()
  X.arc(x, y, r, 0, TAU)
  X.clip()
  X.fillStyle = "#3fae63"
  for (const [a, b, c, d] of [
    [-0.45, -0.3, 0.42, 0.26],
    [-0.2, 0.35, 0.24, 0.4],
    [0.45, -0.1, 0.35, 0.34],
    [0.5, 0.55, 0.26, 0.16],
  ]) {
    X.beginPath()
    X.ellipse(x + a * r, y + b * r, c * r, d * r, 0.5, 0, TAU)
    X.fill()
  }
  R(x - r, y - r, 2 * r, 2 * r, gr(x - r * 0.3, y - r * 0.3, x + r, y + r, "#00000000", "#040a2a99"))
  X.restore()
}

// ---- gerçek fotoğraflar ----
const FO = {}
function loadImages() {
  for (const k in RES)
    if (/^[bp]_/.test(k)) {
      const i = new Image()
      i.src = RES[k]
      FO[k] = i
    }
}
const foto = (k, u = 0.755) => {
  const i = FO["b_" + k]
  if (!i?.complete || !i.naturalWidth) return false
  const w = 1120,
    h = 720,
    s = max((BR - BL) / w, (GY - BT) / (u * h), (BB - GY) / ((1 - u) * h))
  HL = 1
  X.drawImage(i, 450 - (w * s) / 2, GY - u * h * s, w * s, h * s)
  return true
}
{
  const V = { ...BG },
    F = (k, u, o) => () => {
      IN = K.ink
      if (!foto(k, u)) V.gok()
      o?.()
    }
  BG.gok = BG.park = F("park")
  BG.yol = F("sehir")
  BG.sehir = F("sehir")
  BG.deniz = () => {
    IN = K.ink
    if (!foto("deniz", 0.6)) V.gok()
  }
  BG.dag = F("dag")
  BG.pilon = F("pilon")
  BG.ocak = F("ocak")
  BG.sokak = F("sokak")
  BG.orman = F("orman")
  BG.depo = F("depo")
  BG.ev = () => {
    IN = K.ink
    if (foto("ev", 0.8)) {
      R(BL, GY, BR - BL, BB - GY, gr(0, GY, 0, BB, "#a9723f", "#6b431f"))
      R(BL, GY, BR - BL, 4, "#d9a66c")
    } else V.lab()
  }
  BG.salon = F("salon")
  BG.gecekir = () => {
    IN = "#fff"
    if (!foto("gecekir")) V.gece()
  }
  BG.lab = () => {
    IN = K.ink
    if (foto("lab", 0.8)) {
      R(BL, BT, BR - BL, GY - BT, "#ffffff70")
      R(BL, GY, BR - BL, BB - GY, gr(0, GY, 0, BB, "#3a414d", "#1f242c"))
      R(BL, GY, BR - BL, 5, "#8f9aab")
    } else V.lab()
  }
}
BG.hava = () => {
  IN = K.ink
  R(BL, BT, BR - BL, BB - BT, gr(0, BT, 0, BB, "#4fa0e6", "#a8d8f8"))
}
const gokcisim = (k, x, y, r) => {
  const i = FO["p_" + k]
  if (!i?.complete || !i.naturalWidth) return false
  X.drawImage(i, x - r * 1.024, y - r * 1.024, r * 2.048, r * 2.048)
  return true
}
// ---- 2B dalga çözücü (su dalgaları) ----
class Dalga {
  constructor(w = 180, h = 104) {
    Object.assign(this, {
      w,
      h,
      a: new Float32Array(w * h),
      b: new Float32Array(w * h),
      c: new Float32Array(w * h).fill(0.2),
      m: new Uint8Array(w * h),
      t: 0,
    })
    this.o = document.createElement("canvas")
    this.o.width = w
    this.o.height = h
    this.g = this.o.getContext("2d")
    this.im = this.g.createImageData(w, h)
  }
  step(src) {
    const { w, h, a, b, c, m } = this,
      n = b
    for (let y = 1; y < h - 1; y++)
      for (let x = 1, i = y * w + 1; x < w - 1; x++, i++)
        if (!m[i])
          n[i] = (2 * a[i] - b[i] + c[i] * (a[i - 1] + a[i + 1] + a[i - w] + a[i + w] - 4 * a[i])) * 0.9995
    const D = Dalga.S
    for (let y = 0; y < h; y++)
      for (let k = 0; k < 20; k++) {
        const q = D[k]
        n[y * w + k] *= q
        n[y * w + w - 1 - k] *= q
        a[y * w + k] *= q
        a[y * w + w - 1 - k] *= q
      }
    for (let x = 0; x < w; x++)
      for (let k = 0; k < 12; k++) {
        const q = D[k + 8]
        n[k * w + x] *= q
        n[(h - 1 - k) * w + x] *= q
        a[k * w + x] *= q
        a[(h - 1 - k) * w + x] *= q
      }
    for (let i = 0; i < m.length; i++) if (m[i]) n[i] = 0
    this.b = a
    this.a = n
    this.t++
    src(this.a, this.t)
  }
  ciz(x, y, W, H, sig) {
    const d = this.im.data,
      { a, m, w, h } = this
    for (let i = 0, j = 0; i < a.length; i++, j += 4) {
      if (m[i]) {
        d[j] = 255
        d[j + 1] = 210
        d[j + 2] = 74
      } else {
        const v = clamp(a[i] * 0.8, -1, 1),
          s = sig?.(i % w, floor(i / w)) ? 28 : 0
        d[j] = 24 + s + max(0, v) * 225 + min(0, v) * 18
        d[j + 1] = 104 + s + max(0, v) * 145 + min(0, v) * 82
        d[j + 2] = 205 + s / 2 + max(0, v) * 48 + min(0, v) * 110
      }
      d[j + 3] = 255
    }
    this.g.putImageData(this.im, 0, 0)
    X.imageSmoothingEnabled = true
    X.drawImage(this.o, x, y, W, H)
  }
}

Dalga.S = [...Array(20)].map((_, k) => 1 - 0.13 * (1 - k / 20) ** 2)
// ---- deney kaydı ----
const SM = [],
  SID = {}
const SIM = (id, o) => {
  o.id = id
  o.ui ??= []
  o.ol ??= {}
  o.act ??= {}
  SM.push(o)
  SID[id] = o
}
// "n farklı değer için ölçüm kaydet" görevi: metin, değişken, denenecek değerler, süre, düğme
const olcT = (t, k, vals, sure = 0.1, ac) => [
  t,
  (s, Q) => new Set(Q.map((r) => N(r[k], 2))).size >= vals.length,
  (s) => {
    for (const v of vals) {
      ayar(k, v)
      if (ac) eylem(ac)
      kos(sure)
      kaydet()
    }
  },
]
// ayar görevi: metin, koşul, {ayarlar}, süre, düğme
const yapT = (t, f, a = {}, sure = 0.1, ac) => [
  t,
  f,
  (s) => {
    for (const k in a) ayar(k, a[k])
    for (const q of [].concat(ac || [])) eylem(q)
    kos(sure)
  },
]

// eşleştirme sahnesi: hedef yapılar ve vaka kartları (9.1 ve 12.6)
function esle(id, o, H, V) {
  SIM(id, {
    bg: "gece",
    ...o,
    v: () => ({ i: 0, d: 0, y: 0, hz: [], m: "", mt: 0 }),
    ol: { d: ["Doğru eşleşme", "", (s) => s.d, 0], y: ["Yanlış deneme", "", (s) => s.y, 0] },
    ui: [],
    gor: [
      yapT(`Vakayı oku, ilgili yapıya dokun. ${ceil2(V.length)} vakayı çöz.`, (s) => s.d >= ceil2(V.length)),
      yapT(`${V.length} vakanın tamamını çöz.`, (s) => s.d >= V.length),
    ].map((g, i) => {
      g[2] = (s) => {
        const n = i ? V.length : ceil2(V.length)
        while (s.d < n) {
          s.hz[V[s.i][1]] = 1
          s.i++
          s.d++
        }
      }
      return g
    }),
    step(s, dt) {
      s.mt = max(0, s.mt - dt)
    },
    draw(s) {
      const n = H.length,
        k = n / 2
      H.forEach((h, i) => {
        const w = 196,
          x = 36 + (i % k) * ((900 - 72 - w) / (k - 1)),
          y = i < k ? 318 : 478,
          hh = i < k ? 128 : 124,
          on = s.hz[i]
        if (i < k) R(x, y - hh, w, hh, on ? "#ffb03a" : "#4454b8", 8)
        else R(x, y - hh, w, hh, on ? "#ff7d4a" : "#5566d2", 8)
        Pg(
          [
            [x - 6, y - hh],
            [x + w / 2, y - hh - 22],
            [x + w + 6, y - hh],
          ],
          on ? "#ffd24a" : "#7e8df0",
        )
        for (let a = 0; a < 6; a++) R(x + 14 + a * 29, y - hh + 62, 18, 22, on ? "#fff3b8" : "#27307a", 3)
        R(x + w / 2 - 13, y - 30, 26, 30, on ? "#7a3a10" : "#1a2260", 3)
        const L2 = h.split("|")
        L2.forEach((q, j) =>
          T(q, x + w / 2, y - hh + (L2.length > 1 ? 17 : 27) + j * 21 * min(FS, 1.15), {
            a: "center",
            s: 17 / max(1, FS * 0.8),
            c: on ? K.ink : "#fff",
            b: 1,
          }),
        )
      })
      const c = V[s.i]
      R(40, 8, 820, 92, "#fff", 12)
      if (c) {
        const w = sar(c[0], FS > 1.2 ? 62 : 88)
        w.forEach((q, j) => T(q, 60, 54 + (j - (w.length - 1) / 2) * 27, { s: FS > 1.2 ? 17 : 20, c: K.ink }))
      } else T("Bütün vakalar çözüldü. Şehrin ışıkları yandı.", 450, 54, { a: "center", s: 23, c: K.ink, b: 1 })
      if (s.mt > 0) E(s.m, 450, 122, s.mk ? "#0f8f5a" : "#e8412a", "#fff", 17)
    },
    drag(s, x, y, f) {
      if (f != "d" || !V[s.i]) return
      const n = H.length,
        k = n / 2
      for (let i = 0; i < n; i++) {
        const X0 = 36 + (i % k) * ((900 - 72 - 196) / (k - 1)),
          Y = i < k ? 318 : 478
        if (x > X0 && x < X0 + 196 && y > Y - 150 && y < Y) {
          if (V[s.i][1] == i) {
            s.hz[i] = 1
            s.d++
            s.m = V[s.i][2]
            s.mk = 1
            s.i++
            ses(1)
          } else {
            s.y++
            s.m = "Olmadı. Vakadaki temel olaya yeniden bak."
            s.mk = 0
            ses(0)
          }
          s.mt = 5
          return
        }
      }
    },
  })
}
const ceil2 = (n) => Math.ceil(n / 2)
const sar = (t, n) => {
  const o = [""]
  for (const w of t.split(" ")) {
    if ((o[o.length - 1] + w).length > n) o.push("")
    o[o.length - 1] += (o[o.length - 1] ? " " : "") + w
  }
  return o
}

// ==== lab3d.js ====
// 3B laboratuvar: gezilebilen salon ve tek tek incelenen araçlar (three.js)
const LB = {
  hz: 0,
  mod: "salon",
  sec: null,
  ist: 0,
  ok: null,
  kur() {
    if (this.ok !== null) return this.ok
    try {
      const T = Three,
        cv = document.getElementById("cv3")
      this.R = new T.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true })
      this.R.toneMapping = T.ACESFilmicToneMapping
      this.R.toneMappingExposure = 1.02
      this.R.shadowMap.enabled = true
      this.R.shadowMap.type = T.PCFShadowMap
      this.malzeme()
      this.salon()
      this.sahne2()
      this.cam = new T.PerspectiveCamera(46, 1, 0.05, 60)
      this.g = { yaw: 0.55, pi: 0.3, d: 6.2, t: new T.Vector3(0, 1, 0) }
      this.h = { yaw: 0.55, pi: 0.3, d: 6.2, t: new T.Vector3(0, 1, 0) }
      this.olay(cv)
      this.ok = true
    } catch (e) {
      console.warn("3B açılamadı", e)
      this.ok = false
    }
    return this.ok
  },
  malzeme() {
    const T = Three,
      tx = (w, h, f, rx, ry) => {
        const c = document.createElement("canvas")
        c.width = w
        c.height = h
        f(c.getContext("2d"), w, h)
        const t = new T.CanvasTexture(c)
        t.colorSpace = T.SRGBColorSpace
        t.anisotropy = 8
        if (rx) {
          t.wrapS = t.wrapT = T.RepeatWrapping
          t.repeat.set(rx, ry)
        }
        return t
      }
    this.tx = tx
    const S = (c, r = 0.5, m = 0, o = {}) =>
        new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...o }),
      cam = (c, o, r = 0.06) =>
        S(c, r, 0, { transparent: true, opacity: o, depthWrite: false, side: T.DoubleSide, envMapIntensity: 1.6 })
    const ahsap = (a, b) => (X, w, h) => {
      X.fillStyle = a
      X.fillRect(0, 0, w, h)
      for (let i = 0; i < 90; i++) {
        X.strokeStyle = b
        X.globalAlpha = 0.06 + Math.random() * 0.16
        X.lineWidth = 0.6 + Math.random() * 2.4
        const y = Math.random() * h
        X.beginPath()
        X.moveTo(0, y)
        for (let x = 0; x <= w; x += 20)
          X.lineTo(x, y + Math.sin(x * 0.014 + i) * 5 + Math.sin(x * 0.04 + i * 3) * 1.6)
        X.stroke()
      }
      X.globalAlpha = 1
    }
    this.M = {
      metal: S("#c3c8cf", 0.32, 0.95),
      krom: S("#e8ecf0", 0.08, 1),
      pirinc: S("#d8a83c", 0.24, 1),
      bakir: S("#c8703a", 0.3, 1),
      siyah: S("#1b1e24", 0.48),
      beyaz: S("#eef0f2", 0.42),
      krem: S("#e2dcc8", 0.5),
      kirmizi: S("#c8281c", 0.36),
      mavi: S("#1f4fc8", 0.36),
      yesil: S("#1a8a4a", 0.4),
      sari: S("#f0b414", 0.4),
      mor: S("#7a35c0", 0.36),
      pembe: S("#ee5a8c", 0.36),
      turuncu: S("#ee7a1a", 0.5),
      kaucuk: S("#26282c", 0.9),
      seramik: S("#e8e2d6", 0.6),
      kursun: S("#5a5e68", 0.55, 0.7),
      ayna: S("#ffffff", 0.02, 1),
      cam: cam("#dff2ff", 0.24),
      koyucam: cam("#1a2030", 0.72),
      su: cam("#2f8fe8", 0.62),
      yag: cam("#d89a1a", 0.75),
      buhar: cam("#ffffff", 0.6, 0.9),
      isik: new T.MeshBasicMaterial({ color: "#fff2b8" }),
      yesilisik: new T.MeshBasicMaterial({ color: "#1c6a4a" }),
      gokkus: new T.MeshStandardMaterial({
        roughness: 0.1,
        metalness: 0.6,
        map: tx(64, 64, (X, w, h) => {
          const g = X.createLinearGradient(0, 0, w, h)
          ;["#f44", "#fb3", "#4d6", "#3af", "#84f"].forEach((c, i) => g.addColorStop(i / 4, c))
          X.fillStyle = g
          X.fillRect(0, 0, w, h)
        }),
      }),
      ahsap: new T.MeshStandardMaterial({ roughness: 0.55, map: tx(512, 512, ahsap("#b57d47", "#5a3212")) }),
    }
    this.masaM = new T.MeshStandardMaterial({
      roughness: 0.28,
      map: tx(
        1024,
        512,
        (X, w, h) => {
          X.fillStyle = "#2b3038"
          X.fillRect(0, 0, w, h)
          for (let i = 0; i < 9000; i++) {
            X.fillStyle = Math.random() > 0.5 ? "#39404b" : "#1f232a"
            X.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5)
          }
        },
        3,
        1,
      ),
    })
    this.dolapM = new T.MeshStandardMaterial({ roughness: 0.5, map: tx(512, 512, ahsap("#d9b88c", "#9a7040")) })
    this.zeminM = new T.MeshStandardMaterial({
      roughness: 0.3,
      map: tx(
        1024,
        1024,
        (X, w, h) => {
          for (let i = 0; i < 4; i++)
            for (let j = 0; j < 4; j++) {
              const v = 206 + Math.random() * 14
              X.fillStyle = `rgb(${v},${v - 2},${v - 8})`
              X.fillRect((i * w) / 4, (j * h) / 4, w / 4, h / 4)
              for (let k = 0; k < 700; k++) {
                X.fillStyle = `rgba(${Math.random() > 0.5 ? "90,90,96" : "255,255,255"},.14)`
                X.fillRect((i * w) / 4 + (Math.random() * w) / 4, (j * h) / 4 + (Math.random() * h) / 4, 2.4, 1.8)
              }
            }
          X.strokeStyle = "#9a9a94"
          X.lineWidth = 3
          for (let i = 0; i <= 4; i++) {
            X.strokeRect((i * w) / 4, -9, 0, h + 18)
            X.strokeRect(-9, (i * h) / 4, w + 18, 0)
          }
        },
        5,
        6,
      ),
    })
    const pm = new T.PMREMGenerator(this.R)
    const im = new Image()
    im.onload = () => {
      const t = new T.Texture(im)
      t.colorSpace = T.SRGBColorSpace
      t.mapping = T.EquirectangularReflectionMapping
      t.needsUpdate = true
      this.env = pm.fromEquirectangular(t).texture
      for (const s of [this.S1, this.S2]) {
        s.environment = this.env
      }
      this.S1.environmentIntensity = 0.5
      this.S2.environmentIntensity = 1
      this.golge = 1
      this.tc = {}
      kirli = 1
    }
    im.src = RES.env
  },
  // çizim yardımcısı: birim cm
  yap(a) {
    const T = Three,
      g = new T.Group(),
      M = this.M,
      ek = (G, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
        const q = new T.Mesh(G, typeof m == "string" ? M[m] || M.beyaz : m)
        q.position.set(x, y, z)
        q.rotation.set(rx, ry, rz)
        q.castShadow = !q.material.transparent
        q.receiveShadow = true
        g.add(q)
        return q
      }
    const V = (p) => new T.Vector3(...p)
    const h = {
      b: (w, H, d, m, x, y, z, rx, ry, rz) => ek(new T.BoxGeometry(w, H, d), m, x, y, z, rx, ry, rz),
      c: (r, H, m, x, y, z, rx = 0, rz = 0, r2) =>
        ek(new T.CylinderGeometry(r2 ?? r, r, H, r > 2 ? 40 : 18), m, x, y, z, rx, 0, rz),
      s: (r, m, x, y, z, sy = 1, sz = 1) => {
        const q = ek(new T.SphereGeometry(r, r > 2 ? 36 : 20, r > 2 ? 26 : 14), m, x, y, z)
        q.scale.set(1, sy, sz)
        return q
      },
      t: (R, r, m, x, y, z, rx = 0, ry = 0, yay = Math.PI * 2) =>
        ek(new T.TorusGeometry(R, r, 12, R > 4 ? 48 : 26, yay), m, x, y, z, rx, ry, 0),
      k: (p, r, m, n) =>
        ek(
          new T.TubeGeometry(
            p.length == 2
              ? new T.CatmullRomCurve3([V(p[0]), V(p[0]).lerp(V(p[1]), 0.5), V(p[1])])
              : new T.CatmullRomCurve3(p.map(V)),
            n || (p.length == 2 ? 2 : p.length * 8),
            r,
            n ? 6 : 8,
          ),
          m,
        ),
      l: (p, m, x, y, z, rx = 0) => {
        const q = ek(
          new T.LatheGeometry(
            p.map((a) => new T.Vector2(a[0], a[1])),
            40,
          ),
          m,
          x,
          y,
          z,
          rx,
        )
        q.material = q.material.clone()
        q.material.side = T.DoubleSide
        return q
      },
      p: (p, d, m, x, y, z) => {
        const s = new T.Shape(p.map((a) => new T.Vector2(...a)))
        return ek(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), m, x, y, z)
      },
      e: (w, H, f, x, y, z, rx = 0, ry = 0, c) => {
        const o = max(w, H),
          k = typeof f == "string" ? 384 : 512,
          W = max(32, round((k * w) / o)),
          HH = max(24, round((k * H) / o))
        const t = this.tx(
          W,
          HH,
          typeof f == "string"
            ? (X, a, b) => {
                X.fillStyle = c && c != "isikli" ? c : "#fff"
                X.font = `700 ${b * 0.7}px "Geist Variable",sans-serif`
                X.textAlign = "center"
                X.textBaseline = "middle"
                X.fillText(f, a / 2, b * 0.54)
              }
            : f,
        )
        const m = new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, color: "#e4e4e4" })
        const q = ek(new T.PlaneGeometry(w, H), m, x, y, z, rx, ry)
        q.castShadow = false
        q.receiveShadow = false
        return q
      },
    }
    a.ciz(h)
    g.scale.setScalar(0.01)
    return g
  },
  salon() {
    const T = Three,
      S = (this.S1 = new T.Scene())
    S.background = new T.Color("#e9edf0")
    const W = 11,
      D = 12.5,
      H = 3.3,
      ek = (G, m, x, y, z, o = {}) => {
        const q = new T.Mesh(G, m)
        q.position.set(x, y, z)
        if (o.ry) q.rotation.y = o.ry
        if (o.rx) q.rotation.x = o.rx
        q.receiveShadow = true
        q.castShadow = !!o.g
        S.add(q)
        return q
      },
      duv = new T.MeshStandardMaterial({ color: "#eef0ea", roughness: 0.9 }),
      duv2 = new T.MeshStandardMaterial({ color: "#1c43b8", roughness: 0.8 })
    ek(new T.PlaneGeometry(W, D), this.zeminM, 0, 0, 0, { rx: -PI / 2 })
    const tav = ek(
      new T.PlaneGeometry(W, D),
      new T.MeshStandardMaterial({ color: "#f4f5f3", roughness: 1 }),
      0,
      H,
      0,
      { rx: PI / 2 },
    )
    tav.receiveShadow = false
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) {
        const l = ek(
          new T.PlaneGeometry(1.5, 0.34),
          new T.MeshBasicMaterial({ color: "#ffffff" }),
          -3.4 + i * 3.4,
          H - 0.01,
          -4 + j * 4,
          { rx: PI / 2 },
        )
        l.receiveShadow = false
      }
    ek(new T.PlaneGeometry(W, H), duv2, 0, H / 2, -D / 2)
    ek(new T.PlaneGeometry(W, H), duv, 0, H / 2, D / 2, { ry: PI })
    ek(new T.PlaneGeometry(D, H), duv, W / 2, H / 2, 0, { ry: -PI / 2 })
    // pencereli duvar ve gerçek manzara
    const yk = (src) => {
      const t = new T.TextureLoader().load(src, () => {
        kirli = 1
      })
      t.colorSpace = T.SRGBColorSpace
      return t
    }
    const man = new T.Mesh(
      new T.PlaneGeometry(20, 9),
      new T.MeshBasicMaterial({ map: yk(RES.pencere), toneMapped: false }),
    )
    man.position.set(-W / 2 - 2.6, 1.9, 0)
    man.rotation.y = PI / 2
    S.add(man)
    ek(new T.BoxGeometry(0.2, 0.95, D), duv, -W / 2, 0.475, 0)
    ek(new T.BoxGeometry(0.2, 0.55, D), duv, -W / 2, H - 0.275, 0)
    for (let i = 0; i < 5; i++) ek(new T.BoxGeometry(0.2, 1.8, 0.5), duv, -W / 2, 1.85, -6 + i * 3)
    const cer = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 0.4 })
    for (let i = 0; i < 4; i++) {
      ek(new T.BoxGeometry(0.08, 1.8, 0.05), cer, -W / 2, 1.85, -4.5 + i * 3)
      ek(new T.BoxGeometry(0.08, 0.05, 2.5), cer, -W / 2, 1.85, -4.5 + i * 3)
    }
    ek(new T.BoxGeometry(0.4, 0.05, D), cer, -W / 2 + 0.12, 0.97, 0)
    // tahta ve posterler
    const TB = this.tx(1536, 640, (X, w, h) => {
      X.fillStyle = "#fbfcfd"
      X.fillRect(0, 0, w, h)
      X.fillStyle = "#1637a8"
      X.font = '700 66px "Geist Variable",sans-serif'
      X.fillText("Bugünün sorusu", 60, 100)
      X.fillStyle = "#d2331c"
      X.font = '600 52px "Geist Variable",sans-serif'
      X.fillText("Ölçmeden bilebilir miyiz?", 60, 180)
      X.fillStyle = "#10193d"
      ;["F = m·a", "v = v₀ + a·t", "V = I·R", "λ·f = v", "E = m·c²", "P = h·d·g"].forEach((t, i) =>
        X.fillText(t, 70 + (i % 2) * 330, 290 + (i >> 1) * 96),
      )
      X.strokeStyle = "#10193d"
      X.lineWidth = 5
      X.beginPath()
      X.moveTo(860, 120)
      X.lineTo(860, 540)
      X.lineTo(1450, 540)
      X.stroke()
      X.strokeStyle = "#d2331c"
      X.beginPath()
      for (let i = 0; i <= 100; i++) X.lineTo(860 + i * 5.4, 540 - i * i * 0.039)
      X.stroke()
      X.fillStyle = "#1637a8"
      for (let i = 1; i < 9; i++) {
        X.beginPath()
        X.arc(860 + i * 64, 540 - (i * 11.85) ** 2 * 0.039 + (i % 2 ? 12 : -12), 11, 0, 7)
        X.fill()
      }
      X.font = '600 40px "Geist Variable",sans-serif'
      X.fillText("t (s)", 1370, 595)
      X.fillText("x (m)", 880, 150)
    })
    ek(
      new T.PlaneGeometry(3.6, 1.5),
      new T.MeshStandardMaterial({ map: TB, roughness: 0.25 }),
      0,
      1.75,
      -D / 2 + 0.03,
    )
    ek(new T.BoxGeometry(3.72, 0.06, 0.06), this.M.metal, 0, 2.53, -D / 2 + 0.04)
    ek(new T.BoxGeometry(3.72, 0.06, 0.12), this.M.metal, 0, 0.97, -D / 2 + 0.07)
    ;[
      ["k_hubble", -3.6],
      ["k_roket", 3.6],
    ].forEach(([r, x]) => {
      ek(
        new T.PlaneGeometry(1.7, 0.8),
        new T.MeshStandardMaterial({ map: yk(RES[r]), roughness: 0.4 }),
        x,
        1.95,
        -D / 2 + 0.03,
      )
    })
    ;[
      ["k_gece", -3.9],
      ["k_ay", -1.3],
      ["k_akdeniz", 1.3],
      ["k_pilonk", 3.9],
    ].forEach(([r, z]) => {
      ek(
        new T.PlaneGeometry(1.9, 0.89),
        new T.MeshStandardMaterial({ map: yk(RES[r]), roughness: 0.4 }),
        W / 2 - 0.03,
        2.15,
        z,
        { ry: -PI / 2 },
      )
    })
    // sağ duvar dolapları
    for (let i = 0; i < 5; i++) {
      const z = -5 + i * 2.5
      ek(new T.BoxGeometry(0.5, 0.88, 2.3), this.dolapM, W / 2 - 0.26, 0.44, z, { g: 1 })
      ek(new T.BoxGeometry(0.56, 0.04, 2.4), this.masaM, W / 2 - 0.27, 0.9, z)
      for (const d of [-0.38, 0.38])
        ek(new T.BoxGeometry(0.03, 0.16, 0.02), this.M.metal, W / 2 - 0.53, 0.55, z + d)
    }
    // masalar ve araçlar
    this.kutu = []
    this.yer = []
    const birik = {}
    const topla = (g) => {
      g.updateMatrixWorld(true)
      g.traverse((q) => {
        if (!q.isMesh) return
        const m = q.material,
          k = m.uuid
        if (m.map && m.isMeshBasicMaterial) {
          const c = q.clone()
          c.geometry = q.geometry.clone().applyMatrix4(q.matrixWorld)
          c.position.set(0, 0, 0)
          c.rotation.set(0, 0, 0)
          c.scale.set(1, 1, 1)
          S.add(c)
          return
        }
        const G = (q.geometry.index ? q.geometry.toNonIndexed() : q.geometry.clone()).applyMatrix4(q.matrixWorld)
        for (const a of Object.keys(G.attributes))
          if (!["position", "normal", "uv"].includes(a)) G.deleteAttribute(a)
        ;(birik[k] ??= [m, []])[1].push(G)
      })
    }
    BOLUM.forEach(([k, ad], bi) => {
      const z = -4.45 + bi * 2.12,
        L = ARAC.filter((a) => a.b == k),
        n = Math.ceil(L.length / 2),
        en = max(5.2, n * 0.6)
      this.yer.push([0, z, en])
      ek(new T.BoxGeometry(en + 0.2, 0.05, 1.36), this.masaM, 0, 0.9, z, { g: 1 })
      ek(new T.BoxGeometry(en - 0.3, 0.86, 1), this.dolapM, 0, 0.44, z, { g: 1 })
      for (let i = 0; i < Math.floor(en / 0.75); i++)
        for (const s of [-1, 1])
          ek(new T.BoxGeometry(0.18, 0.03, 0.02), this.M.metal, -en / 2 + 0.55 + i * 0.75, 0.72, z + s * 0.51)
      L.forEach((a, i) => {
        const on = i < n ? 1 : -1,
          j = i < n ? i : i - n,
          x = (j - (n - 1) / 2) * (en / n) * on,
          g = this.yap(a)
        g.position.set(x, 0.925, z + on * 0.34)
        if (on < 0) g.rotation.y = PI
        topla(g)
        const b = new T.Box3().setFromObject(g),
          q = new T.Mesh(
            new T.BoxGeometry((en / n) * 0.96, max(0.16, b.max.y - 0.92), 0.6),
            new T.MeshBasicMaterial({ visible: false }),
          )
        q.position.set(x, 0.92 + max(0.16, b.max.y - 0.92) / 2, z + on * 0.34)
        q.userData.id = a.id
        S.add(q)
        this.kutu.push(q)
        a.yer = [x, z + on * 0.34, on]
        const t = this.tx(384, 64, (X, w, h) => {
            X.fillStyle = "#fff"
            X.fillRect(0, 0, w, h)
            X.fillStyle = "#10193d"
            let z2 = 34
            do {
              X.font = `600 ${z2}px "Geist Variable",sans-serif`
              z2 -= 2
            } while (X.measureText(a.ad).width > w - 20)
            X.textAlign = "center"
            X.textBaseline = "middle"
            X.fillText(a.ad, w / 2, h * 0.54)
          }),
          e = new T.Mesh(
            new T.PlaneGeometry(min(0.42, (en / n) * 0.86), 0.066),
            new T.MeshBasicMaterial({ map: t, color: "#dcdcdc", toneMapped: false }),
          )
        e.position.set(x, 0.965, z + on * 0.665)
        e.rotation.set(on > 0 ? -0.5 : -0.5, 0, 0)
        if (on < 0) {
          e.rotation.set(0.5, PI, 0)
        }
        S.add(e)
      })
      const lv = this.tx(768, 128, (X, w, h) => {
        X.fillStyle = "#1637a8"
        X.fillRect(0, 0, w, h)
        X.fillStyle = "#fff"
        X.font = '700 74px "Geist Variable",sans-serif'
        X.textAlign = "center"
        X.textBaseline = "middle"
        X.fillText(ad, w / 2, h * 0.54)
      })
      for (const s of [0, PI]) {
        const e = new T.Mesh(
          new T.PlaneGeometry(1.8, 0.3),
          new T.MeshBasicMaterial({ map: lv, toneMapped: false }),
        )
        e.position.set(0, 2.55, z + (s ? -0.011 : 0.011))
        e.rotation.y = s
        S.add(e)
      }
      for (const x of [-0.8, 0.8]) ek(new T.CylinderGeometry(0.006, 0.006, 0.62), this.M.metal, x, 3, z)
    })
    for (const k in birik) {
      const [m, G] = birik[k],
        q = new T.Mesh(mergeGeometries(G), m)
      q.castShadow = !m.transparent
      q.receiveShadow = true
      S.add(q)
    }
    S.add(new T.HemisphereLight("#ffffff", "#b8b4a8", 0.75))
    const gu = new T.DirectionalLight("#fff3dc", 2.5)
    gu.position.set(-8, 6.5, 2.5)
    gu.castShadow = true
    gu.shadow.mapSize.set(2048, 2048)
    Object.assign(gu.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 22 })
    gu.shadow.bias = -0.0006
    gu.shadow.normalBias = 0.02
    S.add(gu)
    const d2 = new T.DirectionalLight("#ffffff", 0.7)
    d2.position.set(2, 8, -3)
    S.add(d2)
    this.R.shadowMap.autoUpdate = false
    this.golge = 1
  },
  sahne2() {
    const T = Three,
      S = (this.S2 = new T.Scene())
    S.background = new T.Color("#dfe4ea")
    const z = new T.Mesh(
      new T.CylinderGeometry(0.42, 0.44, 0.03, 72),
      new T.MeshStandardMaterial({ color: "#f7f8fa", roughness: 0.35 }),
    )
    z.position.y = -0.015
    z.receiveShadow = true
    S.add(z)
    const y = new T.Mesh(
      new T.PlaneGeometry(9, 9),
      new T.MeshStandardMaterial({ color: "#cfd6df", roughness: 0.8 }),
    )
    y.rotation.x = -PI / 2
    y.position.y = -0.03
    y.receiveShadow = true
    S.add(y)
    const l = new T.SpotLight("#ffffff", 9, 6, 0.6, 0.7)
    l.position.set(-1, 1.9, 1.3)
    l.castShadow = true
    l.shadow.mapSize.set(1024, 1024)
    l.shadow.bias = -0.0005
    l.shadow.normalBias = 0.01
    S.add(l)
    S.add(new T.HemisphereLight("#ffffff", "#aab0ba", 0.5))
    this.S2l = l
  },
  sece(id) {
    const a = ARAC.find((a) => a.id == id)
    if (!a) return
    if (this.obj) this.S2.remove(this.obj)
    this.obj = this.yap(a)
    const b = new Three.Box3().setFromObject(this.obj),
      c = b.getCenter(new Three.Vector3()),
      s = b.getSize(new Three.Vector3())
    this.obj.position.set(-c.x, -b.min.y, -c.z)
    this.S2.add(this.obj)
    this.obj.my = s.y / 2
    this.obj.r = s.length() / 2
    this.golge = 1
  },
  incele(id) {
    this.sec = id
    this.mod = "incele"
    this.sece(id)
    const r = this.obj.r
    Object.assign(this.h, { yaw: 0.5, pi: 0.32, d: (r / sin(rad(23))) * 1.12 })
    this.h.t.set(0, this.obj.my, 0)
    Object.assign(this.g, { yaw: 1.3, pi: 0.5, d: this.h.d * 1.7 })
    this.g.t.copy(this.h.t)
    kirli = 1
  },
  salona(i) {
    this.mod = "salon"
    this.sec = null
    if (i != null) this.ist = i
    const y = this.yer[this.ist]
    if (this.ist < 0 || !y) {
      Object.assign(this.h, { yaw: 0.62, pi: 0.34, d: 7.4 })
      this.h.t.set(0, 0.9, 0)
    } else {
      Object.assign(this.h, {
        yaw: this.ist == 4 ? 0.3 : 0.55,
        pi: this.ist == 4 ? 0.62 : 0.42,
        d: this.ist == 4 ? 2.5 : 3,
      })
      this.h.t.set(0, 1, y[1])
    }
    kirli = 1
  },
  olay(cv) {
    let p = null,
      m = 0
    const pt = new Map()
    let ar = 0
    const tk = (e) => {
      const r = cv.getBoundingClientRect(),
        v = new Three.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2),
        R = new Three.Raycaster()
      R.setFromCamera(v, this.cam)
      return R.intersectObjects(this.kutu)[0]?.object.userData.id
    }
    cv.addEventListener("pointerdown", (e) => {
      cv.setPointerCapture(e.pointerId)
      pt.set(e.pointerId, [e.clientX, e.clientY])
      p = [e.clientX, e.clientY]
      m = 0
    })
    cv.addEventListener("pointermove", (e) => {
      if (!pt.has(e.pointerId)) {
        return
      }
      const q = pt.get(e.pointerId),
        dx = e.clientX - q[0],
        dy = e.clientY - q[1]
      pt.set(e.pointerId, [e.clientX, e.clientY])
      m += abs(dx) + abs(dy)
      const h = this.h
      if (pt.size == 2) {
        const [a, b] = [...pt.values()],
          u = hypot(a[0] - b[0], a[1] - b[1])
        if (ar) h.d = clamp((h.d * ar) / u, this.mod == "incele" ? 0.2 : 1.2, 8.5)
        ar = u
        return
      }
      h.yaw -= dx * 0.007
      h.pi = clamp(h.pi + dy * 0.005, this.mod == "incele" ? -0.1 : 0.06, 1.35)
    })
    const bit = (e) => {
      pt.delete(e.pointerId)
      ar = 0
      if (m < 8 && e.type == "pointerup" && this.mod == "salon") {
        const id = tk(e)
        if (id) {
          this.incele(id)
          ses(2)
          ciz()
        }
      }
    }
    cv.addEventListener("pointerup", bit)
    cv.addEventListener("pointercancel", bit)
    cv.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault()
        this.h.d = clamp(this.h.d * exp(e.deltaY * 0.001), this.mod == "incele" ? 0.2 : 1.2, 8.5)
      },
      { passive: false },
    )
  },
  boyut() {
    const c = this.R.domElement.parentElement.getBoundingClientRect()
    const d = min(innerWidth < 860 ? 1.6 : 2, devicePixelRatio || 1)
    if (this.bw != c.width || this.bh != c.height || this.bd != d) {
      this.bw = c.width
      this.bh = c.height
      this.bd = d
      this.R.setPixelRatio(d)
      this.R.setSize(max(1, c.width), max(1, c.height), false)
      this.cam.aspect = c.width / max(1, c.height)
      this.cam.updateProjectionMatrix()
    }
  },
  kare(dt) {
    this.boyut()
    const g = this.g,
      h = this.h,
      k = min(1, dt * 6)
    if (this.mod == "incele" && !matchMedia("(prefers-reduced-motion:reduce)").matches) h.yaw += dt * 0.12
    for (const q of ["yaw", "pi", "d"]) g[q] += (h[q] - g[q]) * k
    g.t.lerp(h.t, k)
    const dar = this.cam.aspect < 1.25 ? 1.25 / this.cam.aspect : 1,
      d = g.d * (this.mod == "incele" ? dar : 1)
    const c = this.cam
    c.position.set(g.t.x + sin(g.yaw) * cos(g.pi) * d, g.t.y + sin(g.pi) * d, g.t.z + cos(g.yaw) * cos(g.pi) * d)
    if (this.mod == "salon") {
      c.position.x = clamp(c.position.x, -5.1, 5.1)
      c.position.y = clamp(c.position.y, 1.1, 3.05)
      c.position.z = clamp(c.position.z, -5.95, 5.95)
    }
    c.lookAt(g.t)
    if (this.golge) {
      this.R.shadowMap.needsUpdate = true
      this.golge = 0
    }
    this.R.render(this.mod == "incele" ? this.S2 : this.S1, c)
  },
  // araç küçük resimleri
  tc: {},
  kucuk(id) {
    if (!this.ok || !this.env) return null
    if (this.tc[id]) return this.tc[id]
    const T = Three,
      sv = [this.obj, this.mod],
      R = this.R
    const a = ARAC.find((a) => a.id == id),
      o = this.yap(a),
      b = new T.Box3().setFromObject(o),
      c = b.getCenter(new T.Vector3()),
      s = b.getSize(new T.Vector3())
    o.position.set(-c.x, -b.min.y, -c.z)
    if (sv[0]) this.S2.remove(sv[0])
    this.S2.add(o)
    const k = new T.PerspectiveCamera(30, 312 / 180, 0.02, 20),
      r = s.length() / 2,
      d = (r / sin(rad(15))) * 0.98
    k.position.set(sin(0.5) * d * 0.94, s.y / 2 + d * 0.32, cos(0.5) * d * 0.94)
    k.lookAt(0, s.y / 2, 0)
    R.setPixelRatio(1)
    R.setSize(312, 180, false)
    R.shadowMap.needsUpdate = true
    R.render(this.S2, k)
    const q = document.createElement("canvas")
    q.width = 312
    q.height = 180
    q.getContext("2d").drawImage(R.domElement, 0, 0)
    this.S2.remove(o)
    if (sv[0]) this.S2.add(sv[0])
    this.bw = 0
    this.golge = 1
    return (this.tc[id] = q)
  },
}
// ==== ui.js ====
// Arayüz
const $ = (s) => document.querySelector(s),
  esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])
const depo = (k, v) => {
  try {
    if (v === undefined) return JSON.parse(localStorage.getItem("fizlab_" + k))
    localStorage.setItem("fizlab_" + k, JSON.stringify(v))
  } catch {
    return null
  }
}
let cur = null,
  SS = null,
  Rk = [],
  gd = 0,
  vw = "bag",
  tab = "den",
  sinif = depo("sinif") || 9,
  ara = "",
  calis = true,
  hiz = 1,
  kirli = 1,
  basili = 0,
  GZM = null,
  ans = {},
  mdl = 0,
  yaz = "",
  ek = { x: null, y: null, fx: 0, fy: 0 },
  done = depo("done") || {}
const G_ = (s, k) => !!GZM && SS == s && GZM.h.includes(k)
// ---- ses ----
let yrd = 0,
  AC = null,
  sesAc = true,
  SR = null
const ctxA = () => {
  if (!AC)
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)()
    } catch {}
  if (AC?.state == "suspended") AC.resume()
  return AC
}
function nota(f, t, d = 0.14, tip = "triangle", v = 0.12) {
  const a = AC
  if (!a || !sesAc) return
  const o = a.createOscillator(),
    g = a.createGain()
  o.type = tip
  o.frequency.value = f
  g.gain.setValueAtTime(0, a.currentTime + t)
  g.gain.linearRampToValueAtTime(v, a.currentTime + t + 0.01)
  g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + t + d)
  o.connect(g).connect(a.destination)
  o.start(a.currentTime + t)
  o.stop(a.currentTime + t + d + 0.02)
}
const ses = (k) => {
  if (k == 1) {
    nota(523, 0)
    nota(659, 0.09)
    nota(784, 0.18, 0.25)
  } else if (k == 0) nota(170, 0, 0.28, "sawtooth", 0.06)
  else if (k == 3) {
    ;[523, 659, 784, 1047].forEach((f, i) => nota(f, i * 0.11, 0.35))
  } else nota(900, 0, 0.04, "square", 0.03)
}
function siren(f, v = 0) {
  if (!f || !sesAc || !AC) {
    if (SR) {
      SR.g.gain.value = 0
    }
    return
  }
  if (!SR) {
    const o = AC.createOscillator(),
      g = AC.createGain()
    o.type = "triangle"
    g.gain.value = 0
    o.connect(g).connect(AC.destination)
    o.start()
    SR = { o, g }
  }
  SR.o.frequency.value = f
  SR.g.gain.value = v * 0.13
}
// ---- deney çekirdeği ----
const UI = {
  sl(k) {
    const e = $("#c_" + k)
    if (e && cur) {
      const u = cur.ui.find((u) => u[1] == k)
      e.value = SS[k]
      $("#o_" + k).textContent = fm(SS[k], u)
    }
  },
}
const fm = (v, u) => N(+v, String(u[5]).split(".")[1]?.length || 0) + (u[6] ? " " + u[6] : "")
const vars = (o, s) => {
  for (const u of o.ui)
    if (u[0] != "b" && s[u[1]] === undefined && u[1] != "ta")
      s[u[1]] = u[0] == "c" ? u[3][0][0] : round((u[3] + u[4]) / 2 / u[5]) * u[5]
  return s
}
function yenile() {
  const o = cur,
    t = {}
  for (const k of [...o.ui.filter((u) => u[0] != "b").map((u) => u[1]), ...(o.rk || [])]) t[k] = SS[k]
  for (const k in SS) delete SS[k]
  vars(o, Object.assign(SS, o.v(), t))
}
function ayar(k, v) {
  const u = cur.ui.find((u) => u[1] == k && u[0] != "b")
  if (u?.[0] == "c") {
    const o = u[3].find((o) => String(o[0]) == String(v))
    if (o) v = o[0]
  } else if (u) v = +v
  SS[k] = v
  if (cur.rs && (!cur.rsk || cur.rsk.includes(k))) yenile()
  cur.ch?.(SS, k)
}
const eylem = (k) => {
  calis = true
  cur.act[k]?.(SS)
}
const adim = (dt) => {
  cur.step?.(SS, dt)
  cur.iz_?.(SS)
}
const kos = (t) => {
  for (let i = 0, n = max(1, round(t * 60)); i < n; i++) adim(1 / 60)
}
const olK = () => Object.keys(cur.ol).filter((k) => !GZM || !GZM.h.includes(k))
const deger = (k) => {
  const v = cur.ol[k][2](SS)
  return v == null || isNaN(v) ? null : v
}
function kaydet() {
  const r = {}
  for (const k of olK()) r[k] = deger(k)
  Rk.push(r)
  if (Rk.length > 60) Rk.shift()
  kirli = 1
}
function ac(id, g) {
  cur = SID[id]
  sinif = cur.g || sinif
  document.title = cur.ad + " | NAAL Bilim"
  GZM = g || null
  SS = vars(cur, cur.v())
  Rk = []
  gd = 0
  yrd = 0
  ghN = null
  ans = {}
  mdl = 0
  tab = g ? "giz" : "den"
  vw = g ? "den" : "bag"
  calis = true
  yaz = g ? "" : (depo("yaz") || {})[id] || ""
  const k = olK()
  ek = {
    x: cur.gr?.[0] && k.includes(cur.gr[0]) ? cur.gr[0] : k[0],
    y: cur.gr?.[1] && k.includes(cur.gr[1]) ? cur.gr[1] : k[1] || k[0],
    fx: 0,
    fy: 0,
  }
  if (g) for (const q in g.s) ayar(q, g.s[q])
  hashle(g ? "giz" : id)
  siren(0)
  kirli = 1
  $("#pan").scrollTop = 0
}
const hashle = (h) => {
  try {
    history.replaceState(null, "", h ? "#" + h : location.pathname + location.search)
  } catch {}
}
function kapat() {
  document.title = "Fizik Laboratuvarı | NAAL Bilim"
  cur = null
  SS = null
  GZM = null
  siren(0)
  hashle("")
  kirli = 1
  $("#pan").scrollTop = 0
}
const puan = (id) => {
  const d = done[id] || {}
  return (d.t ? 1 : 0) + (d.g ? 1 : 0) + (d.a ? 1 : 0)
}
const isle = (id, k) => {
  ;(done[id] ??= {})[k] = 1
  depo("done", done)
}
function toast(m, k) {
  const e = $("#toast")
  e.textContent = m
  e.className = "on" + (k ? " " + k : "")
  clearTimeout(toast.t)
  toast.t = setTimeout(() => (e.className = ""), 3600)
}
// ---- seçenekleri karıştır (doğru yanıt kaynakta hep ilk) ----
const kar = (q, n) => {
  let h = n * 7919
  for (const c of q[0]) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const o = q[1].map((t, i) => [t, i])
  for (let i = o.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0
    const j = (h >>> 8) % (i + 1)
    ;[o[i], o[j]] = [o[j], o[i]]
  }
  return o
}
const soruH = (q, key) => {
  const a = ans[key]
  return `<p class="q">${esc(q[0])}</p>${kar(q, 1)
    .map(
      ([t, i]) =>
        `<button class="opt ${a != null ? (i == 0 ? "yes" : i == a ? "no" : "") : ""}" data-a="ans" data-k="${key}" data-i="${i}">${esc(t)}</button>`,
    )
    .join("")}${a != null ? `<p class="ac"><b>${a == 0 ? "Doğru." : "Bu kez olmadı."}</b> ${esc(q[2])}</p>` : ""}`
}
// ---- gizem dosyaları ----
const sec = (a) => a[floor(rnd() * a.length)]
const GZD = [
  {
    id: "olcum",
    ad: "Sahte külçe",
    o: "Gümrükte ele geçirilen parlak küplerin metali bilinmiyor. Kesmek yasak. Tart, ölç, oranı bul.",
    h: ["mt", "d"],
    k: "mt",
    c: [
      ["al", "Alüminyum (2,7 g/cm³)"],
      ["fe", "Demir (7,87 g/cm³)"],
      ["ag", "Gümüş (10,5 g/cm³)"],
      ["au", "Altın (19,3 g/cm³)"],
    ],
    i: "Kütle-hacim grafiğinin eğimi",
  },
  {
    id: "sivibas",
    ad: "Tankerdeki sıvı",
    o: "Etiketi düşmüş bir tankın içine yalnızca basınçölçer indirebiliyorsun. İçinde ne var?",
    h: ["sv", "d"],
    k: "sv",
    c: [
      ["tt", "Tatlı su (1000 kg/m³)"],
      ["yg", "Zeytinyağı (920 kg/m³)"],
      ["gl", "Gliserin (1260 kg/m³)"],
      ["dz", "Deniz suyu (1025 kg/m³)"],
    ],
    i: "Basınç-derinlik eğimi = d·g",
  },
  {
    id: "ozisi",
    ad: "Yanmayan tava",
    o: "Bir tencere firması malzemesini gizliyor. Bir parçasını ısıtıp ne olduğunu ortaya çıkar.",
    h: ["k", "c"],
    k: "k",
    c: [
      ["al", "Alüminyum (900 J/kg°C)"],
      ["fe", "Demir (450 J/kg°C)"],
      ["cu", "Bakır (385 J/kg°C)"],
      ["ku", "Kum (800 J/kg°C)"],
    ],
    i: "c = Q / (m·ΔT)",
  },
  {
    id: "ohm",
    ad: "Kara kutu",
    o: "Kapağı açılmayan kutunun içinde tek bir direnç var. İki ucuna gerilim uygulayıp değerini bul.",
    h: ["R"],
    k: "R",
    c: [
      [15, "15 Ω"],
      [25, "25 Ω"],
      [40, "40 Ω"],
      [55, "55 Ω"],
    ],
    i: "V-I grafiğinin eğimi (mA’e dikkat)",
  },
  {
    id: "kirilma",
    ad: "Şişedeki sır",
    o: "Bir şişede saydam bir madde var. Lazerin nasıl kırıldığına bakarak adını koy.",
    h: ["b", "n", "sn"],
    k: "b",
    c: [
      ["su", "Su (1,33)"],
      ["cm", "Cam (1,50)"],
      ["el", "Elmas (2,42)"],
    ],
    i: "sinθ₁ / sinθ₂",
  },
  {
    id: "basitsar",
    ad: "Kayıp astronot",
    o: "Astronotun konum sistemi bozuldu; nerede olduğunu bilmiyor. Elinde bir ip, bir taş ve kronometre var. Hangi gök cisminde?",
    h: ["gz", "g", "Ti"],
    k: "gz",
    c: [
      ["ay", "Ay (1,6 m/s²)"],
      ["mr", "Mars (3,7 m/s²)"],
      ["vn", "Venüs (8,9 m/s²)"],
      ["jp", "Jüpiter (24,8 m/s²)"],
    ],
    i: "g = 4π²L / T²",
  },
  {
    id: "yaysar",
    ad: "Uzayda tartı",
    o: "Uzay istasyonunda terazi çalışmıyor. Örnek kutusunu yaya bağla, salınımından kütlesini bul.",
    h: ["m"],
    k: "m",
    c: [
      [0.5, "0,5 kg"],
      [1.5, "1,5 kg"],
      [2.5, "2,5 kg"],
      [4, "4 kg"],
    ],
    i: "m = k·T² / 4π²",
  },
  {
    id: "young",
    ad: "Etiketsiz lazer",
    o: "Depodaki lazerin üstünde dalga boyu yazmıyor. Saçakları ölçüp hesapla.",
    h: ["l"],
    k: "l",
    c: [
      [450, "450 nm"],
      [530, "530 nm"],
      [590, "590 nm"],
      [650, "650 nm"],
    ],
    i: "λ = Δx·d / L",
  },
  {
    id: "yari",
    ad: "Kurşun kutudaki izotop",
    o: "Hastanede etiketi silinmiş bir kaynak bulundu. Bozunmasını izle, yarı ömründen kimliğini çıkar.",
    h: ["z", "T", "y"],
    k: "z",
    c: [
      ["i", "İyot-131 (8 gün)"],
      ["r", "Radon-222 (3,8 gün)"],
      ["p", "Fosfor-32 (14,3 gün)"],
      ["au", "Altın-198 (2,7 gün)"],
    ],
    i: "200 çekirdek kaldığı an",
  },
  {
    id: "foto",
    ad: "Hangi metal?",
    o: "Fotoselin katodu bilinmeyen bir metalle kaplı. Işığın frekansını değiştir, elektronların enerjisini ölç.",
    h: ["m", "fi"],
    k: "m",
    c: [
      ["cs", "Sezyum (2,1 eV)"],
      ["na", "Sodyum (2,3 eV)"],
      ["zn", "Çinko (4,3 eV)"],
      ["pt", "Platin (5,6 eV)"],
    ],
    i: "E_b = E_foton − E_k",
  },
]
function gizAc(i) {
  const d = GZD[i],
    c = sec(d.c)[0]
  ac(d.id, { i, c, h: d.h, s: { [d.k]: c } })
}
// ---- panel ----
const TABS = [
    ["den", "Deneyler"],
    ["lab", "Laboratuvar"],
    ["giz", "Gizem"],
    ["yar", "Yarışma"],
    ["kar", "Karnem"],
    ["ogr", "Öğretmen"],
  ],
  SNF = [9, 10, 11, 12]
const kucuk = (id) =>
  `<img class="th" src="/fizik/kart/${id}.webp" alt="" loading="lazy" width="312" height="180">`
const VW = [
  ["bag", "Bağlam"],
  ["tah", "Tahmin"],
  ["den", "Deney"],
  ["ver", "Veri"],
  ["son", "Sonuç"],
]
const kontrol = () =>
  `<div class="ctl">${cur.ui
    .map((u) => {
      if (GZM && GZM.h.includes(u[1])) return ""
      if (cur.reading && u[0] === "s")
        return `<label for="c_${u[1]}"><span>${u[2]} (${u[6]})</span><output id="o_${u[1]}"></output><input id="c_${u[1]}" type="number" required inputmode="decimal" data-s="${u[1]}" min="${u[3]}" max="${u[4]}" step="${u[5]}" value="${SS[u[1]]}"></label>`
      if (u[0] == "s")
        return `<label for="c_${u[1]}"><span>${u[2]}</span><output id="o_${u[1]}">${fm(SS[u[1]], u)}</output><input id="c_${u[1]}" type="range" data-s="${u[1]}" min="${u[3]}" max="${u[4]}" step="${u[5]}" value="${SS[u[1]]}"></label>`
      if (u[0] == "c")
        return `<div class="grp"><span>${u[2]}</span><div class="chips">${u[3].map((o) => `<button data-a="set" data-k="${u[1]}" data-i="${o[0]}" aria-pressed="${SS[u[1]] === o[0]}">${o[1]}</button>`).join("")}</div></div>`
      return ""
    })
    .join("")}</div><dl id="inf"></dl>`
function pVeri() {
  const k = olK(),
    D = ["x", "x²", "1/x", "1/x²", "√x"],
    S = (id, a) =>
      `<select id="${id}" data-e="${a}">${k.map((q) => `<option value="${q}" ${ek[a] == q ? "selected" : ""}>${cur.ol[q][0]}</option>`).join("")}</select>`,
    F = (a) =>
      `<div class="chips dn">${D.map((d, i) => `<button data-a="fx" data-k="${a}" data-i="${i}" aria-pressed="${ek[a] == i}">${a == "fy" ? d.replace("x", "y") : d}</button>`).join("")}</div>`
  return `<button class="b1 go" data-a="kay">Şu anki ölçümü kaydet</button>${Rk.length ? `<div class="scroll"><table><thead><tr><th>#</th>${k.map((q) => `<th>${cur.ol[q][0]}${cur.ol[q][1] ? `<br><small>${cur.ol[q][1]}</small>` : ""}</th>`).join("")}<th></th></tr></thead><tbody>${Rk.map((r, i) => `<tr><td>${i + 1}</td>${k.map((q) => `<td>${N(r[q], cur.ol[q][3])}</td>`).join("")}<td><button class="x" data-a="sil" data-i="${i}" aria-label="${i + 1}. ölçümü sil">×</button></td></tr>`).join("")}</tbody></table></div><h3>Grafiğini kur</h3><div class="eks"><label for="ex">Yatay</label>${S("ex", "x")}<label for="ey">Düşey</label>${S("ey", "y")}</div><p class="mut">Noktalar eğri mi çiziyor? Ekseni dönüştür, doğruyu ara.</p><div class="eks"><span>Yatay</span>${F("fx")}<span>Düşey</span>${F("fy")}</div><canvas id="gr" width="900" height="560" role="img" aria-label="Ölçüm grafiği"></canvas><p id="fit" class="fit"></p><button class="b2" data-a="temiz">Tabloyu temizle</button>` : `<p>Henüz ölçüm yok. “Deney” bölümünde bir değişkeni değiştir, sonra kaydet. En az üç farklı değer, bir ilişkiyi görmeye başlamak için yeterlidir.</p>`}`
}
const DN = [
    (v) => v,
    (v) => v * v,
    (v) => (v ? 1 / v : null),
    (v) => (v ? 1 / v / v : null),
    (v) => (v >= 0 ? sqrt(v) : null),
  ],
  DA = [(a) => a, (a) => "(" + a + ")²", (a) => "1/(" + a + ")", (a) => "1/(" + a + ")²", (a) => "√(" + a + ")"]
function grafik() {
  const e = $("#gr")
  if (!e || !cur) return
  const P = Rk.map((r) => [
    r[ek.x] == null ? null : DN[ek.fx](r[ek.x]),
    r[ek.y] == null ? null : DN[ek.fy](r[ek.y]),
  ]).filter((p) => p[0] != null && p[1] != null && isFinite(p[0]) && isFinite(p[1]))
  const S0 = [X, FS]
  X = e.getContext("2d")
  FS = 1
  X.setTransform(2, 0, 0, 2, 0, 0)
  X.clearRect(0, 0, 450, 280)
  const nx = DA[ek.fx](cur.ol[ek.x][0]),
    ny = DA[ek.fy](cur.ol[ek.y][0])
  const n = P.length,
    mx = P.reduce((a, p) => a + p[0], 0) / n,
    my = P.reduce((a, p) => a + p[1], 0) / n
  let sx = 0,
    sy = 0,
    sxy = 0
  for (const p of P) {
    sx += (p[0] - mx) ** 2
    sy += (p[1] - my) ** 2
    sxy += (p[0] - mx) * (p[1] - my)
  }
  const ser = [],
    f = $("#fit")
  if (n >= 2 && sx > 1e-20 * max(1e-9, mx * mx)) {
    const m = sxy / sx,
      b = abs(my - m * mx) < 1e-6 * max(...P.map((p) => abs(p[1]))) ? 0 : my - m * mx,
      r2 = sy > 0 ? (sxy * sxy) / sx / sy : null,
      x1 = max(0, ...P.map((p) => p[0])) * 1.05,
      x0 = min(0, ...P.map((p) => p[0]))
    ser.push({
      p: [
        [x0, m * x0 + b],
        [x1, m * x1 + b],
      ],
      c: "#8fa8ff",
      w: 3,
    })
    f.textContent = `Eğim ${N(m)}, düşey kesim ${N(b)}. `
    if (n < 3) f.textContent += "Karar vermek için en az üç nokta gerekir."
    else if (r2 === null || sy < 1e-12 * my * my)
      f.textContent += "Düşey nicelik bu ölçümlerde sabit. R² tanımsız."
    else {
      f.textContent += `R² = ${r2.toFixed(4).replace(".", ",")}. `
      f.textContent +=
        r2 > 0.9995
          ? "Noktalar bu eksenlerde bir doğruya çok yakın."
          : "Farklı eksen dönüşümleriyle uyumu karşılaştır."
    }
  } else f.textContent = "Doğru çizmek için farklı değerlerde en az iki ölçüm gerekir."
  ser.push({ p: P, c: K.kir, d: 7 })
  plot(0, 0, 450, 280, ser, { xl: nx, yl: ny })
  ;[X, FS] = S0
}
const fotoH = (id) => {
  const k = "k_" + String(FT[id] || "").replace(/^k_/, "")
  return RES?.[k] ? `<img class="ft" src="${RES[k]}" alt="" width="640" height="300">` : ""
}
let ghN = null
const ghH = (o) => {
  const L = GH[o.id]
  return L
    ? `<h3>Gerçek durumlar</h3><div class="chips">${L.map((g, i) => `<button data-a="gh" data-i="${i}" aria-pressed="${ghN === i}">${esc(g[0])}</button>`).join("")}</div>${ghN != null && L[ghN] ? `<p class="ghn">${esc(L[ghN][2])}</p>` : ""}`
    : ""
}
function pDeney() {
  const o = cur,
    n = o.gor.length,
    d = done[o.id] || {}
  let h = `<button class="lnk" data-a="geri">‹ Deney listesi</button><h2>${esc(o.ad)}</h2><p class="mut">${o.g ? o.g + ". sınıf · " : ""}${o.u} · ${o.k}</p><div class="chips sg" role="group" aria-label="Deney aşamaları">${VW.map((v) => `<button data-a="vw" data-i="${v[0]}" aria-pressed="${vw == v[0]}">${v[1]}${v[0] == "den" ? ` ${gd}/${n}` : v[0] == "ver" && Rk.length ? ` (${Rk.length})` : ""}</button>`).join("")}</div>`
  if (vw == "bag")
    h += `${fotoH(o.id)}<p class="am">${esc(o.bag)}</p><div class="arq"><b>Araştırma sorusu</b><p>${esc(o.soru)}</p></div><button class="b1 go" data-a="vw" data-i="tah">Önce tahmin et</button>`
  if (vw == "tah")
    h += `<h3>Deneye geçmeden önce ne düşünüyorsun?</h3>${
      kar(o.tah, 1).length
        ? `<p class="q">${esc(o.tah[0])}</p>${kar(o.tah, 1)
            .map(
              ([t, i]) =>
                `<button class="opt ${ans.t === i ? "sc" : ""}" data-a="ans" data-k="t" data-i="${i}">${esc(t)}</button>`,
            )
            .join("")}`
        : ""
    }${ans.t != null ? `<p class="ac"><b>Tahminin kaydedildi.</b> Doğru mu? Bunu deney söyleyecek.</p><button class="b1 go" data-a="vw" data-i="den">Deneyde sına</button>` : '<p class="mut">Yanılmak puan kaybettirmez. Deneyden sonra tahminini gözden geçireceksin.</p>'}`
  if (vw == "den")
    h += `<ol class="st">${o.gor.map((g, i) => (i > gd && i > gd + 1 ? "" : `<li class="${i < gd ? "ok" : i == gd ? "now" : ""}"><span>${esc(g[0])}</span>${i == gd ? `<span class="row"><button class="b2" data-a="yap">Nasıl yapıldığını göster</button></span>` : ""}</li>`)).join("")}</ol>${gd >= n ? `<div class="res"><b>Görevler tamam.</b><p>${yrd && !d.g ? "Bazı adımları laboratuvar gösterdi. Görev yıldızı için bir kez de kendin yap." : "Şimdi verini incele ya da sonucunu yaz."}</p><div class="row"><button class="b1" data-a="vw" data-i="son">Sonucu yaz</button><button class="b2" data-a="vw" data-i="ver">Verime bak</button>${yrd && !d.g ? '<button class="b2" data-a="yeni">Baştan kendim yapayım</button>' : ""}</div></div>` : ""}${ghH(o)}${kontrol()}`
  if (vw == "ver") h += pVeri()
  if (vw == "son") {
    const sg = ans.a0 === 0 && ans.a1 === 0
    h += `<h3>Sonucunu kendi cümlenle yaz</h3><label class="mut" for="yaz">İddian ne, kanıtın hangi ölçüm, ikisini hangi fizik ilkesi bağlıyor?</label><textarea id="yaz" rows="4" placeholder="Ölçümlerime göre… çünkü…">${esc(yaz)}</textarea>${mdl ? `<div class="arq"><b>Bilimsel model</b><p class="fml">${esc(o.fm)}</p><p>${esc(o.son)}</p></div>${ans.t != null ? `<p>Başlangıçtaki tahminin: <b>${esc(o.tah[1][ans.t])}</b>. ${ans.t == 0 ? "Doğruydu." : `Doğrusu: <b>${esc(o.tah[1][0])}</b>. Düşünceni hangi ölçüm değiştirdi?`} ${esc(o.tah[2])}</p>` : ""}<h3>Çözümle</h3>${soruH(o.an[0], "a0")}${soruH(o.an[1], "a1")}${ans.a0 != null && ans.a1 != null ? `<p class="ac">${sg ? "İki soruyu da çözdün." : "Açıklamayı okuyup deneye dönebilir, sonra yeniden deneyebilirsin."} ${sg ? "" : '<button class="lnk" data-a="tekrar">Soruları yeniden dene</button>'}</p>` : ""}<h3>Yaşamda</h3><p>${esc(o.gun)}</p><div class="row"><button class="b1" data-a="sonraki">Sonraki deney</button><button class="b2" data-a="rapor">Raporumu kopyala</button></div>` : `<button class="b1 go" data-a="model">Bilimsel modelle karşılaştır</button>`}`
  }
  return (
    h +
    (vw == "den"
      ? `<p class="mut">Bu deneyde ${puan(o.id)}/3 yıldızın var: tahmin, görevler ve çözümleme birer yıldız.</p>`
      : "")
  )
}
function pListe() {
  const L = SM.filter((o) =>
    ara
      ? (o.ad + " " + o.u + " " + o.bag + " " + o.son + " " + o.k).toLocaleLowerCase("tr").includes(ara)
      : o.g == sinif,
  )
  return `<label class="sr" for="ara">Deney ara</label><input id="ara" type="search" placeholder="Konu ya da deney ara: basınç, fren, mercek" value="${esc(ara)}"><div class="chips sg" role="group" aria-label="Sınıf">${SNF.map((g) => `<button data-a="snf" data-i="${g}" aria-pressed="${sinif == g && !ara}">${g}. sınıf</button>`).join("")}</div><p class="mut">${ara ? `${L.length} deney bulundu.` : `${L.length} deney, ${L.filter((o) => puan(o.id) == 3).length} tanesi üç yıldızla tamamlandı.`}</p>${
    [...new Set(L.map((o) => o.g + "|" + o.u))]
      .map((q) => {
        const [g, u] = q.split("|")
        return `<h3>${ara && +g ? g + ". sınıf: " : ""}${u}</h3><div class="exs">${L.filter(
          (o) => o.g == g && o.u == u,
        )
          .map(
            (o) =>
              `<button class="ex" data-a="ac" data-i="${o.id}">${kucuk(o.id)}<span class="tx"><b>${esc(o.ad)}</b><span>${esc(o.soru)}</span><i>${yil(puan(o.id))}</i></span></button>`,
          )
          .join("")}</div>`
      })
      .join("") || "<p>Bu aramayla eşleşen deney yok. Daha kısa bir sözcük dene.</p>"
  }`
}
const yil = (n) =>
  `<span class="yl" aria-label="${n} / 3 yıldız">${"★".repeat(n)}<s>${"★".repeat(3 - n)}</s></span>`
function pGizem() {
  if (cur && GZM) {
    const d = GZD[GZM.i],
      a = GZM.y
    return `<button class="lnk" data-a="geri">‹ Gizem dosyaları</button><h2>${d.ad}</h2><p>${d.o}</p><div class="chips sg"><button data-a="vw" data-i="den" aria-pressed="${vw == "den"}">Deney</button><button data-a="vw" data-i="ver" aria-pressed="${vw == "ver"}">Veri${Rk.length ? ` (${Rk.length})` : ""}</button></div>${vw == "ver" ? pVeri() : `${kontrol()}<div class="arq"><b>Kararın ne?</b><p class="mut">${Rk.length < 3 ? `Suçlamadan önce kanıt gerek: en az 3 ölçüm kaydet (${Rk.length}/3).` : "Kanıtın hazır. Hesapla ve seç."}</p>${d.c.map(([k, t]) => `<button class="opt ${a != null ? (k === GZM.c ? "yes" : k === a ? "no" : "") : ""}" data-a="giz" data-i="${k}" ${Rk.length < 3 ? "disabled" : ""}>${t}</button>`).join("")}${a != null ? `<p class="ac"><b>${a === GZM.c ? "Dosya kapandı." : "Yanlış iz."}</b> Anahtar: ${esc(d.i)}.</p><button class="b1" data-a="gizac" data-i="${GZM.i}">Yeni örnekle dene</button>` : `<details><summary>İpucu</summary><p>${esc(d.i)}</p></details>`}</div>`}`
  }
  return `<h2>Gizem dosyaları</h2><p>Deneylerin bir değişkeni gizlendi. Ölç, grafiğini çiz, hesapla ve bilinmeyeni kanıtla. Örnekler her açılışta değişir.</p><div class="exs">${GZD.map((d, i) => `<button class="ex" data-a="gizac" data-i="${i}">${kucuk(d.id)}<span class="tx"><b>${d.ad}</b><span>${d.o}</span><i>${done["g_" + d.id] ? "Çözüldü" : SID[d.id].g + ". sınıf"}</i></span></button>`).join("")}</div>`
}
const UNV = [
  [0, "Meraklı"],
  [20, "Gözlemci"],
  [65, "Deneyci"],
  [135, "Araştırmacı"],
  [225, "Kâşif"],
  [315, "Laboratuvar ustası"],
]
function pKarne() {
  const t = SM.reduce((a, o) => a + puan(o.id), 0),
    u = UNV.filter((q) => t >= q[0]).pop(),
    s = UNV.find((q) => t < q[0]),
    gz = GZD.filter((d) => done["g_" + d.id]).length
  return `<h2>Karnem</h2><p class="buyuk">${u[1]}</p><p>${t} yıldız topladın${s ? `; “${s[1]}” unvanına ${s[0] - t} yıldız kaldı` : ""}. ${gz}/${GZD.length} gizem dosyası çözüldü.</p>${SNF.map(
    (g) =>
      `<h3>${g}. sınıf</h3>${[...new Set(SM.filter((o) => o.g == g).map((o) => o.u))]
        .map((q) => {
          const L = SM.filter((o) => o.g == g && o.u == q),
            p = L.reduce((a, o) => a + puan(o.id), 0),
            m = L.length * 3
          return `<div class="pr"><span>${q}</span><span>${p}/${m}</span><div><i style="width:${(p / m) * 100}%"></i></div></div>`
        })
        .join("")}`,
  ).join("")}<p class="mut">İlerlemen yalnızca bu cihazdaki tarayıcıda saklanır.</p>`
}
let oS = 9
function pOgr() {
  return `<h2>Öğretmen köşesi</h2><p>9, 10 ve 11. sınıf deneyleri Türkiye Yüzyılı Maarif Modeli öğrenme çıktılarına, 12. sınıf deneyleri bu yıl okutulan programın ünitelerine göre düzenlendi. Çıktı ifadeleri özetlenmiştir.</p><h3>40 dakikalık akış</h3><ol class="ak"><li><b>5 dk, bağlam:</b> Sahneyi tahtaya yansıt, araştırma sorusunu oku.</li><li><b>5 dk, tahmin:</b> Sınıf oylasın, gerekçeleri tahtaya yaz.</li><li><b>15 dk, deney:</b> Gruplar görevleri yapar, tek değişken kuralını uygular.</li><li><b>8 dk, veri:</b> Tabloyu grafiğe çevirir, eksen dönüşümüyle doğruyu arar.</li><li><b>7 dk, sonuç:</b> İddia, kanıt, gerekçe yazılır; iki çözümleme sorusu tartışılır.</li></ol><p><b>Tahta modu:</b> Üstteki “Tahta” düğmesi yan paneli gizler, sahneyi büyütür.</p><p><b>Bağlantı verme:</b> Bir deney açıkken sayfanın adresi o deneyi gösterir; öğrenciye o bağlantıyı gönderebilirsin.</p><h3>Program haritası</h3><div class="chips sg">${SNF.map((g) => `<button data-a="os" data-i="${g}" aria-pressed="${oS == g}">${g}. sınıf</button>`).join("")}</div>${[
    ...new Set(SM.filter((o) => o.g == oS).map((o) => o.u)),
  ]
    .map(
      (q) =>
        `<h4>${q}</h4>${SM.filter((o) => o.g == oS && o.u == q)
          .map(
            (o) =>
              `<button class="hr" data-a="ac" data-i="${o.id}"><b>${o.k}</b><span>${esc(o.ad)}</span></button>`,
          )
          .join("")}`,
    )
    .join(
      "",
    )}<h3>Fotoğraf ve kaynaklar</h3><p class="mut">Çevre fotoğrafları: Poly Haven (CC0), Potsdamer Platz, Venedik, Güney Afrika ve başka yerlerden gerçek çekimler. Dünya, gece ışıkları ve Hubble derin alanı: NASA. Gezegen görünümleri: Wakusei Planets (MIT). Kahve, motosiklet, roket ve Ay yüzeyi: scikit-image örnek verileri. Sahnelerdeki cisimler ve 3B aletler çizimdir.</p><h3>Değerlendirme ölçütleri</h3><table class="rb"><thead><tr><th>Beceri</th><th>Gelişiyor</th><th>Yeterli</th><th>İleri</th></tr></thead><tbody><tr><td>Değişken kontrolü</td><td>Birkaç değişkeni birden değiştirir</td><td>Tek değişkeni değiştirir</td><td>Gerekçesini açıklar</td></tr><tr><td>Veriden model</td><td>Ölçümleri sıralar</td><td>Grafikten ilişkiyi okur</td><td>Dönüşümle bağıntıyı ve eğimin anlamını bulur</td></tr><tr><td>Kanıta dayalı sonuç</td><td>Görüş bildirir</td><td>Ölçüme dayanır</td><td>Kanıtı ilkeyle bağlar, sınırlılığı belirtir</td></tr></tbody></table>`
}
function pYar() {
  return `<h2>Takım yarışması</h2><p>Sorular deneylerin tahmin ve çözümleme bölümlerinden gelir. İki takım sırayla yanıtlar; yanlışta hak öbür takıma geçer.</p><h3>Konular</h3><div class="chips sg">${[...SNF, 0].map((g) => `<button data-a="yg" data-i="${g}" aria-pressed="${YR.g == g}">${g ? g + ". sınıf" : "Karışık"}</button>`).join("")}</div><h3>Soru sayısı</h3><div class="chips">${[6, 10, 16].map((n) => `<button data-a="yn" data-i="${n}" aria-pressed="${YR.n == n}">${n}</button>`).join("")}</div><label for="t0">1. takım</label><input id="t0" type="text" maxlength="18" value="${esc(YR.t[0])}"><label for="t1">2. takım</label><input id="t1" type="text" maxlength="18" value="${esc(YR.t[1])}"><button class="b1 go" data-a="ybas">${YR.q ? "Yeni yarışma" : "Yarışmayı başlat"}</button><p class="mut">Soru sahnede büyük yazıyla görünür, akıllı tahtaya uygundur.</p>`
}
// ---- laboratuvar ----
function pLab() {
  const a = LB.sec && ARAC.find((a) => a.id == LB.sec),
    q = lAra
  if (a) {
    const D = a.dn.filter((i) => SID[i]),
      L = ARAC.filter((b) => b.b == a.b),
      i = L.indexOf(a)
    return `<button class="lnk" data-a="lab" data-i="geri">‹ Laboratuvara dön</button><h2>${esc(a.ad)}</h2><p class="mut">${BOLUM.find((b) => b[0] == a.b)[1]}</p><p class="am">${esc(a.is)}</p><h3>Nasıl kullanılır?</h3><p>${esc(a.ku)}</p><h3>Aralık ve duyarlık</h3><p>${esc(a.oz)}</p><div class="arq"><b>Dikkat</b><p>${esc(a.dk)}</p></div>${D.length ? `<h3>Bu aletle yapılan deneyler</h3><div class="exs">${D.map((i) => `<button class="ex" data-a="ac" data-i="${i}">${kucuk(i)}<span class="tx"><b>${esc(SID[i].ad)}</b><span>${SID[i].g ? SID[i].g + ". sınıf · " : ""}${SID[i].u}</span></span></button>`).join("")}</div>` : ""}<div class="row"><button class="b2" data-a="arac" data-i="${L[(i + L.length - 1) % L.length].id}">Önceki alet</button><button class="b2" data-a="arac" data-i="${L[(i + 1) % L.length].id}">Sonraki alet</button></div>`
  }
  const L = ARAC.filter((a) =>
    q ? (a.ad + " " + a.is).toLocaleLowerCase("tr").includes(q) : LB.ist < 0 || a.b == BOLUM[LB.ist][0],
  )
  return `<h2>Fizik laboratuvarı</h2><p>${ARAC.length} araç gereç, beş çalışma masası. Salonu sürükleyerek gez, bir alete dokun, eline al.</p>${LB.ok === false ? '<p class="arq">Bu cihaz 3B görüntüyü açamadı. Aletlerin bilgilerine ve deneylere listeden ulaşabilirsin.</p>' : ""}<button class="b1 go" data-a="ac" data-i="tezgah">Serbest mekanik tezgâhını aç</button><button class="b2 go" data-a="ac" data-i="devre">Devre atölyesini aç</button><label class="sr" for="lara">Alet ara</label><input id="lara" type="search" placeholder="Alet ara: kumpas, osiloskop, ayna" value="${esc(q)}">${
    BOLUM.map((b) => {
      const M = L.filter((a) => a.b == b[0])
      return M.length
        ? `<h3>${b[1]}</h3><div class="al">${M.map((a) => `<button data-a="arac" data-i="${a.id}"><canvas class="th" data-t="a" data-i="${a.id}" width="312" height="180"></canvas><b>${esc(a.ad)}</b></button>`).join("")}</div>`
        : ""
    }).join("") || "<p>Bu adla alet yok.</p>"
  }<p class="mut">Aletlerin boyutları masaya sığacak biçimde uyarlanmıştır.</p>`
}
let lAra = ""
// ---- yarışma ----
const YR = {
  g: 9,
  n: 10,
  t: ["Newton takımı", "Curie takımı"],
  p: [0, 0],
  q: null,
  i: 0,
  s: 0,
  y: null,
  ac: null,
  sure: 30,
}
function yBas() {
  let H = SM.filter((o) => (YR.g ? o.g == YR.g : o.g)).flatMap((o) => [o.tah, ...o.an].map((q) => [q, o]))
  for (let i = H.length - 1; i > 0; i--) {
    const j = floor(rnd() * (i + 1))
    ;[H[i], H[j]] = [H[j], H[i]]
  }
  YR.q = H.slice(0, YR.n)
  YR.i = 0
  YR.s = 0
  YR.p = [0, 0]
  YR.y = []
  YR.ac = 0
  YR.sure = 30
  if (cur) kapat()
  tab = "yar"
}
function ySec(i) {
  if (YR.ac) return
  if (i == 0) {
    YR.p[YR.s] += YR.y.length ? 5 : 10
    YR.ac = 1
    ses(1)
  } else {
    YR.y.push(i)
    ses(0)
    if (YR.y.length > 1) YR.ac = 1
    else {
      YR.s = 1 - YR.s
      YR.sure = 20
    }
  }
  yCiz()
}
function yCiz() {
  const e = $("#sx")
  if (!YR.q || tab != "yar") {
    e.hidden = true
    return
  }
  e.hidden = false
  const T_ = [0, 1].map(
    (k) =>
      `<div class="yt t${k} ${YR.s == k && YR.i < YR.q.length ? "ak" : ""}"><span>${esc(YR.t[k])}</span><b>${YR.p[k]}</b></div>`,
  )
  if (YR.i >= YR.q.length) {
    const f = YR.p[0] - YR.p[1]
    e.innerHTML = `<div class="yu">${T_.join("")}</div><div class="sxk"><h2>${f ? esc(YR.t[f > 0 ? 0 : 1]) + " kazandı" : "Berabere"}</h2><p>${YR.q.length} soru tamamlandı.</p><div class="row"><button class="b1" data-a="ybas">Rövanş</button><button class="b2" data-a="ycik">Kapat</button></div></div>`
    return
  }
  const [q, o] = YR.q[YR.i]
  e.innerHTML = `<div class="yu">${T_[0]}<div class="yo"><span>${YR.i + 1}/${YR.q.length}</span><b id="yt">${YR.ac ? "" : ceil(YR.sure)}</b></div>${T_[1]}</div><p class="sxs">${esc(q[0])}</p><div class="sxo">${kar(
    q,
    YR.i + 3,
  )
    .map(
      ([t, i], k) =>
        `<button data-a="ys" data-i="${i}" class="${YR.ac && i == 0 ? "yes" : YR.y.includes(i) ? "no" : YR.ac ? "sol" : ""}" ${YR.ac || YR.y.includes(i) ? "disabled" : ""}><b>${"ABCD"[k]}</b>${esc(t)}</button>`,
    )
    .join(
      "",
    )}</div>${YR.ac ? `<div class="sxa"><p>${esc(q[2])} <span>Deney: ${esc(o.ad)}</span></p><button class="b1" data-a="yson">Sıradaki</button></div>` : YR.y.length ? `<p class="ym">Hak ${esc(YR.t[YR.s])} tarafında (5 puan)</p>` : '<button class="lnk" data-a="ycik">Yarışmadan çık</button>'}`
}
const ceil = Math.ceil
// ---- çizim (panel) ----
function ciz() {
  kirli = 0
  const f = document.activeElement?.id,
    ps = document.activeElement?.selectionStart,
    sc = $("#pan").scrollTop
  $("#tabs").innerHTML = TABS.map(
    (t) => `<button role="tab" data-a="tab" data-i="${t[0]}" aria-selected="${tab == t[0]}">${t[1]}</button>`,
  ).join("")
  $("#pan").innerHTML =
    tab == "den"
      ? cur && !GZM
        ? pDeney()
        : pListe()
      : { lab: pLab, giz: pGizem, yar: pYar, kar: pKarne, ogr: pOgr }[tab]()
  $("#pan").scrollTop = sc
  if (f && $("#" + f)) {
    $("#" + f).focus({ preventScroll: true })
    try {
      $("#" + f).setSelectionRange(ps, ps)
    } catch {}
  }
  cubukB()
  bilgi()
  grafik()
  kSira()
  yCiz()
}
function cubukB() {
  const b = $("#bar")
  if (tab == "lab") {
    b.innerHTML =
      LB.mod == "incele"
        ? '<button class="kd" data-a="lab" data-i="geri">Salona dön</button><span>Sürükle: çevir. İki parmak ya da tekerlek: yaklaş.</span>'
        : `<button data-a="lab" data-i="-1" aria-pressed="${LB.ist < 0}">Genel görünüm</button>${["Mekanik", "Akışkan ve ısı", "Elektrik", "Dalga ve optik", "Modern"].map((x, i) => `<button data-a="lab" data-i="${i}" aria-pressed="${LB.ist == i}">${x}</button>`).join("")}`
    return
  }
  if (!cur) {
    b.innerHTML =
      YR.q && tab == "yar"
        ? "<span>Yanıtı sahneden seç.</span>"
        : "<span>Bir topu çekip bırak. Sonra listeden bir deney seç.</span>"
    return
  }
  const uu = cur.ui.filter((u) => u[0] == "b" && !(GZM && GZM.h.includes(u[1])))
  b.innerHTML = `${uu.map((u) => `<button class="an" data-a="ey" data-i="${u[1]}">${u[2]}</button>`).join("")}<button data-a="kay" class="kd">Ölçümü kaydet${Rk.length ? " (" + Rk.length + ")" : ""}</button><button data-a="dur">${calis ? "Duraklat" : "Sürdür"}</button><button data-a="bas">Baştan</button>`
}
function bilgi() {
  const e = $("#inf")
  if (!e || !cur) return
  const h = olK()
    .map(
      (k) =>
        `<div><dt>${cur.ol[k][0]}</dt><dd>${N(deger(k), cur.ol[k][3])}${cur.ol[k][1] ? " <small>" + cur.ol[k][1] + "</small>" : ""}</dd></div>`,
    )
    .join("")
  if (e.innerHTML != h) e.innerHTML = h
}
// Deney kartları dizinle ortak. Yalnız 3B araçların önizlemelerini sırayla çiz.
let kuyruk = []
function kSira() {
  kuyruk = [...document.querySelectorAll('canvas.th[data-t="a"]')]
}
// ---- giriş sahnesi: Newton beşiği ----
const VT = {
  q: [-0.95, 0, 0, 0, 0],
  w: [0, 0, 0, 0, 0],
  tt: null,
  step(dt) {
    for (let n = 0; n < 8; n++) {
      const d = dt / 8
      for (let i = 0; i < 5; i++)
        if (i !== this.tt) {
          this.w[i] -= 17 * sin(this.q[i]) * d
          this.w[i] *= 0.99995
          this.q[i] += this.w[i] * d
        }
      for (let k = 0; k < 5; k++)
        for (let i = 0; i < 4; i++)
          if (this.q[i] > this.q[i + 1]) {
            const a = this.w[i],
              b = this.w[i + 1]
            if (a > b) {
              this.w[i] = b
              this.w[i + 1] = a
              if (a - b > 0.5 && k == 0 && AC) nota(2100, 0, 0.05, "sine", min(0.05, (a - b) * 0.012))
            }
            const m = (this.q[i] + this.q[i + 1]) / 2
            if (this.tt == i) this.q[i + 1] = this.q[i]
            else if (this.tt == i + 1) this.q[i] = this.q[i + 1]
            else this.q[i] = this.q[i + 1] = m
          }
    }
  },
  draw() {
    IN = "#fff"
    R(BL, BT, BR - BL, BB - BT, "#1f4fe0")
    C(450, 250, 330, "#2a5cf2")
    C(450, 250, 230, "#3668ff")
    Pg(
      [
        [BL, 430],
        [BR, 430],
        [BR, BB],
        [BL, BB],
      ],
      "#1637a8",
    )
    R(BL, 430, BR - BL, 6, "#7fa0ff")
    const y0 = 92,
      l = 250,
      r = 33
    for (const x of [230, 670]) {
      L(
        [
          [x, y0],
          [x - 34, 430],
        ],
        "#0d1d5c",
        13,
      )
      L(
        [
          [x, y0],
          [x + 34, 430],
        ],
        "#0d1d5c",
        13,
      )
    }
    R(205, 436, 490, 26, "#0d1d5c", 8)
    R(205, 436, 490, 6, "#2f49b0", 4)
    this.q.forEach((q, i) => {
      const x0 = 450 + (i - 2) * 2 * r,
        x = x0 + sin(q) * l,
        y = y0 + cos(q) * l
      X.fillStyle = "#0d1d5c55"
      X.beginPath()
      X.ellipse(x, 440, r * (0.9 - abs(q) * 0.3), 6, 0, 0, TAU)
      X.fill()
    })
    this.q.forEach((q, i) => {
      const x0 = 450 + (i - 2) * 2 * r,
        x = x0 + sin(q) * l,
        y = y0 + cos(q) * l
      L(
        [
          [x0 - 15, y0],
          [x, y - r + 3],
        ],
        "#cfdcff",
        1.8,
      )
      L(
        [
          [x0 + 15, y0],
          [x, y - r + 3],
        ],
        "#cfdcff",
        1.8,
      )
      const g = X.createRadialGradient(x - r * 0.35, y - r * 0.45, 2, x, y, r * 1.05),
        c = i == 0 || i == 4 ? ["#fff", "#ffd24a", "#a06800"] : ["#fff", "#c3cfee", "#4a5a94"]
      g.addColorStop(0, c[0])
      g.addColorStop(0.4, c[1])
      g.addColorStop(1, c[2])
      C(x, y, r, g)
      X.fillStyle = "#ffffff88"
      X.beginPath()
      X.ellipse(x - 9, y - 13, 9, 5, -0.6, 0, TAU)
      X.fill()
    })
    R(212, y0 - 12, 476, 17, "#ff5a3c", 8)
    R(212, y0 - 12, 476, 5, "#ff9a80", 4)
  },
  drag(x, y, f) {
    if (f == "d") {
      let b = 60
      this.tt = null
      this.q.forEach((q, i) => {
        const d = hypot(x - (450 + (i - 2) * 66 + sin(q) * 250), y - (92 + cos(q) * 250))
        if (d < b) {
          b = d
          this.tt = i
        }
      })
    }
    if (this.tt != null && f != "u") {
      this.q[this.tt] = clamp(atan2(x - (450 + (this.tt - 2) * 66), max(20, y - 92)), -1.2, 1.2)
      this.w[this.tt] = 0
    }
    if (f == "u") this.tt = null
  },
}
// ---- olaylar ----
const A = {
  gh: (e) => {
    ghN = +e.dataset.i
    const g = GH[cur.id][ghN][1]
    for (const k in g) ayar(k, g[k])
    calis = true
  },
  lab: (e) => {
    const i = e.dataset.i
    if (!LB.ok) return
    if (i == "geri") LB.salona()
    else LB.salona(+i)
    $("#pan").scrollTop = 0
  },
  arac: (e) => {
    const i = e.dataset.i
    if (cur) kapat()
    tab = "lab"
    hashle("lab")
    if (LB.ok) LB.incele(i)
    else LB.sec = i
    $("#pan").scrollTop = 0
  },
  tab: (e) => {
    const i = e.dataset.i
    if (cur && (i == "giz" ? !GZM : i == "den" ? GZM : 0)) kapat()
    else if (cur && i == tab) kapat()
    tab = i
    hashle(tab === "den" ? cur?.id || "" : tab)
    $("#pan").scrollTop = 0
  },
  snf: (e) => {
    sinif = +e.dataset.i
    ara = ""
    depo("sinif", sinif)
    $("#pan").scrollTop = 0
  },
  ac: (e) => ac(e.dataset.i),
  geri: () => {
    const g = GZM
    kapat()
    if (!g) tab = "den"
    else hashle("giz")
  },
  vw: (e) => {
    vw = e.dataset.i
    $("#pan").scrollTop = 0
  },
  set: (e) => ayar(e.dataset.k, e.dataset.i),
  ey: (e) => {
    eylem(e.dataset.i)
    if (innerWidth < 860) $("#pan").scrollTop = 0
  },
  kay: () => {
    kaydet()
    ses(2)
    toast("Ölçüm " + Rk.length + " kaydedildi")
  },
  dur: () => (calis = !calis),
  bas: () => {
    yenile()
    cur.ch?.(SS, "")
    calis = true
  },
  sil: (e) => Rk.splice(+e.dataset.i, 1),
  temiz: () => (Rk = []),
  fx: (e) => (ek[e.dataset.k] = +e.dataset.i),
  yap: () => {
    const g = cur.gor[gd]
    if (g) {
      g[2](SS)
      yrd = 1
      calis = true
      toast("Ayarlar yapıldı. Sahnede ne değişti?")
    }
  },
  ans: (e) => {
    const k = e.dataset.k,
      i = +e.dataset.i
    if (k != "t" && ans[k] != null) return
    ans[k] = i
    if (k == "t") {
      isle(cur.id, "t")
      ses(2)
    } else ses(i == 0 ? 1 : 0)
    if (ans.a0 === 0 && ans.a1 === 0) {
      isle(cur.id, "a")
    }
  },
  yeni: () => {
    ac(cur.id)
    vw = "den"
  },
  tekrar: () => {
    delete ans.a0
    delete ans.a1
  },
  model: () => {
    mdl = 1
  },
  sonraki: () => {
    const i = SM.indexOf(cur),
      o = SM[(i + 1) % SM.length]
    sinif = o.g || 9
    ac(o.id)
  },
  rapor: async () => {
    const k = olK(),
      t = `FİZİK LABORATUVARI RAPORU\n${cur.ad} (${cur.g}. sınıf, ${cur.k})\nTarih: ${new Date().toLocaleDateString("tr")}\n\nAraştırma sorusu: ${cur.soru}\nTahminim: ${ans.t != null ? cur.tah[1][ans.t] : "-"}\n\nÖlçümler:\n${["#", ...k.map((q) => cur.ol[q][0] + (cur.ol[q][1] ? ` (${cur.ol[q][1]})` : ""))].join("\t")}\n${Rk.map((r, i) => [i + 1, ...k.map((q) => N(r[q], cur.ol[q][3]))].join("\t")).join("\n") || "-"}\n\nSonucum: ${yaz || "-"}\nModel: ${cur.fm}`
    try {
      await navigator.clipboard.writeText(t)
      toast("Rapor kopyalandı. İstediğin yere yapıştır.")
    } catch {
      toast("Kopyalanamadı. Tarayıcın izin vermiyor.", "bad")
    }
  },
  gizac: (e) => gizAc(+e.dataset.i),
  giz: (e) => {
    if (GZM.y != null) return
    const c = GZD[GZM.i].c.find((c) => String(c[0]) == e.dataset.i)[0]
    GZM.y = c
    if (c === GZM.c) {
      isle("g_" + cur.id, "g")
      ses(3)
    } else ses(0)
  },
  os: (e) => (oS = +e.dataset.i),
  yg: (e) => (YR.g = +e.dataset.i),
  yn: (e) => (YR.n = +e.dataset.i),
  ybas: yBas,
  ys: (e) => ySec(+e.dataset.i),
  yson: () => {
    YR.i++
    YR.s = YR.i % 2
    YR.y = []
    YR.ac = 0
    YR.sure = 30
    if (YR.i >= YR.q.length) ses(3)
  },
  ycik: () => {
    YR.q = null
  },
}
let tut = 0
function bindControls() {
  document.addEventListener("click", (ev) => {
    ctxA()
    const e = ev.target.closest("[data-a]")
    if (!e || e.disabled) return
    if (e.dataset.a === "ey" && e.dataset.i === "den" && cur?.reading) {
      const input = $("#c_c")
      if (!input) {
        vw = "den"
        ciz()
        $("#c_c")?.focus()
        return
      }
      if (!input.reportValidity()) return
    }
    A[e.dataset.a]?.(e)
    ciz()
  })
  document.addEventListener("input", (ev) => {
    const e = ev.target
    if (e.dataset.s) {
      if (e.type === "number" && !Number.isFinite(e.valueAsNumber)) return
      basili = 1
      ayar(e.dataset.s, e.value)
      const u = cur.ui.find((u) => u[1] == e.dataset.s)
      $("#o_" + u[1]).textContent = fm(SS[u[1]], u)
      bilgi()
    } else if (e.id == "ara") {
      ara = e.value.toLocaleLowerCase("tr").trim()
      const v = e.value
      ciz()
      $("#ara").value = v
    } else if (e.id == "lara") {
      lAra = e.value.toLocaleLowerCase("tr").trim()
      const v = e.value
      ciz()
      $("#lara").value = v
    } else if (e.id == "yaz") {
      yaz = e.value
      const d = depo("yaz") || {}
      d[cur.id] = yaz
      depo("yaz", d)
    } else if (e.id == "t0" || e.id == "t1") YR.t[+e.id[1]] = e.value || "Takım"
  })
  document.addEventListener("change", (ev) => {
    const e = ev.target
    if (e.dataset.s) {
      basili = 0
      kirli = 1
    }
    if (e.dataset.e) {
      ek[e.dataset.e] = e.value
      ek["f" + e.dataset.e] = 0
      ciz()
    }
  })
  addEventListener("pointerup", () => {
    if (basili)
      setTimeout(() => {
        basili = 0
      }, 60)
  })
  $("#sp").addEventListener("click", (e) => {
    const b = e.target.closest("button")
    if (!b) return
    hiz = +b.dataset.x
    for (const q of $("#sp").children) q.setAttribute("aria-pressed", q == b)
  })
  $("#snd").addEventListener("click", () => {
    sesAc = !sesAc
    ctxA()
    if (!sesAc) siren(0)
    $("#snd").textContent = sesAc ? "Ses açık" : "Ses kapalı"
  })
  $("#tah").addEventListener("click", () => {
    const b = document.body.classList.toggle("tahta")
    $("#tah").textContent = b ? "Panel" : "Tahta"
    $("#tah").setAttribute("aria-pressed", b)
  })
  const nk = (e) => {
    const r = cv.getBoundingClientRect()
    return [(e.clientX - r.left - OX) / SC, (e.clientY - r.top - OY) / SC]
  }
  cv.addEventListener("pointerdown", (e) => {
    ctxA()
    cv.setPointerCapture(e.pointerId)
    tut = 1
    const p = nk(e)
    cur ? cur.drag?.(SS, ...p, "d") : VT.drag(...p, "d")
  })
  cv.addEventListener("pointermove", (e) => {
    if (!tut) return
    const p = nk(e)
    cur ? cur.drag?.(SS, ...p, "m") : VT.drag(...p, "m")
  })
  const birak = (e) => {
    if (!tut) return
    tut = 0
    const p = nk(e)
    if (cur) {
      cur.drag?.(SS, ...p, "u")
      for (const u of cur.ui) if (u[0] == "s") UI.sl(u[1])
    } else VT.drag(...p, "u")
  }
  cv.addEventListener("pointerup", birak)
  cv.addEventListener("pointercancel", birak)
  addEventListener("hashchange", openLocation)
}

function openLocation() {
  const id = location.hash.slice(1)
  if (Object.hasOwn(SID, id)) {
    if (cur?.id !== id || GZM) ac(id)
    tab = "den"
  } else {
    tab = TABS.find(([key]) => key === id)?.[0] ?? "den"
    if (cur && (tab === "den" || tab === "giz")) {
      kapat()
      if (tab === "giz") hashle(tab)
    }
  }
  $("#pan").scrollTop = 0
  ciz()
}
// ---- döngü ----
let SC = 1,
  OX = 0,
  OY = 0,
  DPR = 1
function boyut() {
  const r = cv.parentElement.getBoundingClientRect()
  DPR = min(2, devicePixelRatio || 1)
  cv.width = max(1, r.width * DPR)
  cv.height = max(1, r.height * DPR)
  SC = min(r.width / 900, r.height / 520) || 1
  OX = (r.width - 900 * SC) / 2
  OY = (r.height - 520 * SC) / 2
  FS = clamp(11.5 / (16 * SC), 1, 1.5)
}

function sahne() {
  if (tab == "lab") return
  BL = -OX / SC
  BR = 900 + OX / SC
  BT = -OY / SC
  BB = 520 + OY / SC
  X = cv.getContext("2d")
  const d = DPR * SC
  X.setTransform(d, 0, 0, d, OX * DPR, OY * DPR)
  X.globalAlpha = 1
  HL = 0
  X.save()
  if (cur) {
    typeof cur.bg == "string" ? BG[cur.bg]() : cur.bg.call(cur, SS)
    cur.draw(SS)
  } else VT.draw()
  X.restore()
}
function gorevBak() {
  if (!cur || GZM || gd >= cur.gor.length) return
  let ok_ = false
  try {
    ok_ = cur.gor[gd][1](SS, Rk)
  } catch {}
  if (ok_) {
    gd++
    ses(1)
    if (gd >= cur.gor.length) {
      if (!yrd) isle(cur.id, "g")
      ses(3)
      toast("Bütün görevler tamam!", "iyi")
    } else toast("Görev " + gd + " tamam", "iyi")
    kirli = 1
  }
}
let son = 0,
  sb = 0,
  gb = 0
function kare(t) {
  const dt = clamp((t - son) / 1000 || 0.016, 0, 0.05)
  son = t
  zaman += dt
  const L3 = tab == "lab"
  if ($("#cv3").hidden == L3) {
    $("#cv3").hidden = !L3
    if (L3) {
      if (!LB.kur()) kirli = 1
      if (LB.ok && !LB.gor) {
        LB.gor = 1
        LB.salona(-1)
      }
    }
  }
  if (L3) {
    if (LB.ok) LB.kare(dt)
  } else {
    if (cur) {
      if (calis) adim(dt * hiz)
    } else VT.step(dt)
    sahne()
  }
  if ((gb += dt) > 0.25) {
    gb = 0
    gorevBak()
  }
  if ((sb += dt) > 0.15) {
    sb = 0
    bilgi()
    if (YR.q && tab == "yar" && !YR.ac && YR.i < YR.q.length) {
      YR.sure -= 0.15
      const e = $("#yt")
      if (e) e.textContent = max(0, ceil(YR.sure))
      if (YR.sure <= 0) ySec(-1 - YR.y.length)
    }
  }
  if (kuyruk.length) {
    const e = kuyruk.shift()
    if (e.isConnected) {
      const i = e.dataset.i
      const q = LB.ok && LB.env ? LB.kucuk(i) : null
      if (q) {
        e.getContext("2d").drawImage(q, 0, 0)
        LB.kare(0)
      } else if (LB.ok !== false) kuyruk.push(e)
    }
  }
  if (kirli && !basili && !tut && document.activeElement?.id != "yaz" && document.activeElement?.type !== "number")
    ciz()
  requestAnimationFrame(kare)
}

function setInk(color) {
  IN = color
}
export {
  BB,
  BG,
  BL,
  BR,
  BT,
  C,
  Dalga,
  E,
  FO,
  FS,
  GY,
  G_,
  IN,
  K,
  L,
  N,
  PI,
  Pg,
  R,
  Rk,
  SID,
  SIM,
  SS,
  T,
  TAU,
  UI,
  X,
  YL,
  abs,
  alfa,
  ampul,
  araba,
  asin,
  atan2,
  ayar,
  ceil2,
  cetvel,
  clamp,
  cos,
  cubuk,
  deg,
  dondur,
  dunya,
  esle,
  exp,
  eylem,
  floor,
  gokcisim,
  golge,
  gr,
  hypot,
  insan,
  isil,
  iz,
  kaydet,
  kos,
  kutu,
  lerp,
  log10,
  max,
  metre,
  min,
  mix,
  nota,
  ok,
  olcT,
  pil,
  plot,
  pow,
  rad,
  renk,
  rg,
  rnd,
  round,
  sar,
  ser,
  ses,
  setInk,
  sign,
  sin,
  siren,
  sqrt,
  tan,
  top_,
  tutamak,
  ust,
  yapT,
  yay,
  yenile,
  yildiz,
  zaman,
  SM,
}
export function start() {
  cv = document.getElementById("cv")
  X = cv.getContext("2d")
  loadImages()
  bindControls()
  const observer = new ResizeObserver(boyut)
  observer.observe(cv.parentElement)
  boyut()
  openLocation()
  requestAnimationFrame(kare)
  document.fonts?.ready.then(() => {
    kirli = 1
  })
}
