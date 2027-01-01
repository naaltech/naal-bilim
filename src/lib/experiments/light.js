import { rad, clamp } from "./model.js"
import { refraction, photoelectric } from "./laws.js"
import { ink, gray, teal, red, blue, fmt } from "./pen.js"

// ---------- Işığın kırılması ----------
const pairs = [
  [1, 1.33],
  [1, 1.5],
  [1.33, 1],
  [1.5, 1],
]
const names = { 1: "Hava", 1.33: "Su", 1.5: "Cam" }
const same = (a, b) => Math.abs(a - b) < 1e-6
export const bending = {
  tasks: [
    (s) => refraction(s.angle, s.n1, s.n2).out === null,
    (s) => same(s.n1, 1.33) && same(s.n2, 1) && s.angle === 48,
    (s) => s.angle > 0 && same(s.n1, s.n2),
  ],
  init(s) {
    this.change(s)
  },
  change(s) {
    s.choice = pairs.findIndex(([a, b]) => same(a, s.n1) && same(b, s.n2))
  },
  select(s, i) {
    ;[s.n1, s.n2] = pairs[i]
  },
  pointer(s, x, y) {
    s.angle = clamp(Math.round(Math.atan2(Math.abs(360 - x), Math.max(1, 224 - y)) / rad), 0, 89)
  },
  draw(s, { ctx, path, dot, label, arrow, rect }) {
    const { out, critical, reflected } = refraction(s.angle, s.n1, s.n2)
    const o = [360, 224],
      tint = (n) => "hsl(200 62% " + (98 - (n - 1) * 20) + "%)"
    rect(0, 0, 720, 224, null, tint(s.n1))
    rect(0, 224, 720, 224, null, tint(s.n2))
    path([[0, 224], [720, 224]], ink, 2)
    path([[360, 18], [360, 430]], gray, 1.5, null, true)
    label("normal", 372, 24, gray, 17, "left")
    label((names[+s.n1.toFixed(2)] ?? "1. ortam") + " · n₁ = " + fmt(s.n1, 2), 18, 200, ink, 19, "left")
    label((names[+s.n2.toFixed(2)] ?? "2. ortam") + " · n₂ = " + fmt(s.n2, 2), 18, 250, ink, 19, "left")
    const ray = (angle, sign, down, length = 206) => [
      o[0] + sign * length * Math.sin(angle * rad),
      o[1] + (down ? 1 : -1) * length * Math.cos(angle * rad),
    ]
    const arc = (angle, sign, down, color) => {
      if (angle >= 1) path(Array.from({ length: 25 }, (_, i) => ray((angle * i) / 24, sign, down, 62)), color, 2)
    }
    const source = ray(s.angle, -1, false)
    if (reflected > 0.0005) {
      ctx.globalAlpha = Math.max(0.16, Math.min(1, reflected * 1.15))
      path([o, ray(s.angle, 1, false)], red, 4)
      arrow(o, ray(s.angle, 1, false, 130), red, 4, 14)
      ctx.globalAlpha = 1
    }
    path([source, o], red, 5)
    arrow(source, ray(s.angle, -1, false, 92), red, 5, 16)
    if (out !== null) {
      if (s.angle) path([o, ray(s.angle, 1, true)], gray, 1.5, null, true)
      const end = ray(out, 1, true)
      ctx.globalAlpha = Math.max(0.25, 1 - reflected)
      // Kırılan ışığın rengi değişmez, yalnız açısının yazısı mavidir.
      path([o, end], red, 5)
      arrow(o, ray(out, 1, true, 140), red, 5, 16)
      ctx.globalAlpha = 1
      arc(out, 1, true, blue)
      label(fmt(out) + "°", 350, 290, blue, 20, "right")
    }
    arc(s.angle, -1, false, red)
    // Açı küçükken yazı ışının dışına, büyükken yayın içine yazılır.
    label(fmt(s.angle, 0) + "°", ...(s.angle < 45 ? ray(s.angle + 20, -1, false, 96) : ray(s.angle / 2, -1, false, 92)), red, 20)
    dot(...source, 13, ink)
    dot(...source, 5, red, red, 0.01)
    if (out === null) label("Tam yansıma", 540, 262, red, 23)
    return {
      note:
        out === null
          ? "Gelme açısı sınır açısını aştı. Işık ikinci ortama geçemez, tamamı yansır. Fiber optik kablolar böyle çalışır."
          : same(s.n1, s.n2)
            ? "Kırılma indisleri eşit. Işık yolunu değiştirmeden geçer."
            : s.angle === 0
              ? "Işık yüzeye dik gelince doğrultusu değişmez."
              : s.n2 > s.n1
                ? "Işık kırılma indisi büyük ortama geçerken yavaşlar ve normale yaklaşır."
                : "Işık kırılma indisi küçük ortama geçerken hızlanır ve normalden uzaklaşır.",
      reading: critical === null ? "Kırılma indisi küçük ortamdan gelen ışık tam yansımaz." : "Sınır açısı " + fmt(critical) + "°",
      formula:
        "n₁·sin θ₁ = n₂·sin θ₂ → " +
        (out === null
          ? "sin θ₂ = " + fmt((s.n1 * Math.sin(s.angle * rad)) / s.n2, 2) + (critical !== null && s.angle - critical < 0.05 ? " = 1" : " > 1")
          : fmt(s.n1, 2) + "·sin " + fmt(s.angle, 0) + "° = " + fmt(s.n2, 2) + "·sin " + fmt(out) + "°"),
      stats: [
        [fmt(s.angle, 0) + "°", "gelme açısı"],
        [out === null ? "—" : fmt(out) + "°", "kırılma açısı"],
        ["%" + fmt(reflected * 100), "yansıyan ışık"],
      ],
    }
  },
}

// ---------- Fotoelektrik olay ----------
const metals = [
  ["Sezyum", 2.1],
  ["Sodyum", 2.3],
  ["Çinko", 4.3],
]
// Dalga boyunun yaklaşık rengi. Morötesi ışık görünmez, mor tonuyla temsil edilir.
export function tone(wave) {
  const stops = [
    [200, 126, 87, 194],
    [400, 110, 50, 200],
    [450, 40, 80, 220],
    [500, 0, 150, 140],
    [540, 30, 150, 50],
    [580, 205, 165, 0],
    [610, 225, 110, 0],
    [650, 205, 30, 30],
    [700, 160, 15, 15],
  ]
  const i = Math.max(1, stops.findIndex(([w]) => w >= wave))
  const [a, b] = [stops[i - 1], stops[i]],
    t = clamp((wave - a[0]) / (b[0] - a[0]), 0, 1)
  return "rgb(" + [1, 2, 3].map((n) => Math.round(a[n] + (b[n] - a[n]) * t)).join(",") + ")"
}
const light = [
  [400, "morötesi"],
  [450, "mor"],
  [490, "mavi"],
  [570, "yeşil"],
  [590, "sarı"],
  [620, "turuncu"],
  [Infinity, "kırmızı"],
]
const fraction = (v) => v - Math.floor(v)
export const photo = {
  tasks: [
    (s) => s.wave >= 650 && s.power === 100 && s.time > 0,
    (s) => s.time > 0 && s.choice === 2 && photoelectric(s.wave, 4.3).ejects,
    (s) => s.time > 0 && s.choice === 1 && photoelectric(s.wave, 2.3).ejects && !photoelectric(s.wave + 5, 2.3).ejects,
  ],
  tick(s, dt) {
    s.time += dt
  },
  draw(s, { ctx, path, dot, label, arrow, rect, chart }) {
    const [metal, work] = metals[s.choice],
      { energy, kinetic, ejects, threshold } = photoelectric(s.wave, work)
    const color = tone(s.wave)
    rect(28, 60, 332, 330, gray, "#f7fafb", 2)
    rect(46, 130, 20, 220, null, ink)
    label(metal, 46, 371, ink, 19, "left")
    label("vakum", 318, 372, gray, 17)
    const count = s.time ? Math.round(s.power / 5) : 0
    ctx.save()
    ctx.beginPath()
    ctx.rect(28, 60, 332, 330)
    ctx.clip()
    for (let i = 0; i < count; i++) {
      const phase = fraction(0.5698 * i + s.time * 0.42 + 0.05),
        lane = 158 + 164 * fraction(i * 0.7549 + 0.1)
      // Foton dalga paketi sağ üstten metale gelir.
      if (phase < 0.45) {
        const d = (0.45 - phase) * 640,
          t = -0.5
        const wiggle = Array.from({ length: 25 }, (_, j) => {
          const along = d + j * 1.5,
            out = 6 * Math.sin((j / 24) * Math.PI) * Math.sin((j * 260) / s.wave)
          return [66 + along * Math.cos(t) - out * Math.sin(t), lane + along * Math.sin(t) + out * Math.cos(t)]
        })
        path(wiggle, color, 3)
        arrow(wiggle[2], wiggle[0], color, 2, 9)
      } else if (ejects) {
        // Elektronlar farklı enerjilerle çıkar; en hızlısı Kmaks değerindedir.
        const share = i % 3 ? 0.35 + 0.5 * fraction(i * 0.77) : 1
        const v = Math.sqrt(kinetic * share) * 190
        const x = 74 + (phase - 0.45) * 2.38 * (v + 30)
        dot(x, lane + (x - 74) * 0.12 * (fraction(i * 0.53) - 0.5), 8, blue)
        label("−", x, lane + (x - 74) * 0.12 * (fraction(i * 0.53) - 0.5), "white", 16)
      }
    }
    ctx.restore()
    if (!s.time) label("Işık kapalı", 214, 225, gray, 20)
    else if (!ejects) label("Elektron kopmuyor", 232, 348, red, 20)
    label(fmt(s.wave, 0) + " nm · " + light.find(([w]) => s.wave < w)[1], 194, 36, color, 21)
    // Enerji, frekansla doğrusal artar; doğrunun sıfırı kestiği yer eşik frekansıdır.
    const hz = (wave) => 2997.92 / wave
    const at = chart([440, 84, 250, 270], [4, 15.5], [0, 5], "En büyük kinetik enerji (eV)", { nx: 4, ny: 5, unit: "frekans (10¹⁴ Hz)" })
    metals.forEach(([name, w], i) => {
      const f0 = hz(1239.84 / w),
        top = Math.min(15.5, hz(1239.84 / (w + 5)))
      const line = [at(f0, 0), at(top, photoelectric(2997.92 / top, w).kinetic)]
      path(line, i === s.choice ? teal : gray, i === s.choice ? 4 : 1.5, null, i !== s.choice)
      if (i === s.choice) label(name, line[1][0] - 6, line[1][1] - 16, teal, 18, "right")
    })
    dot(...at(hz(s.wave), Math.max(0, kinetic)), 8, ejects ? color : "white", ejects ? "white" : red, 3)
    return {
      note: ejects
        ? "Her foton enerjisini tek bir elektrona verir. Şiddeti artırmak daha çok elektron koparır ama elektronların en büyük enerjisini değiştirmez."
        : "Bir fotonun enerjisi metalin bağlanma enerjisinden küçük. Işık ne kadar şiddetli olursa olsun elektron kopmaz.",
      reading: metal + " için bağlanma enerjisi " + fmt(work) + " eV, eşik dalga boyu " + fmt(threshold, 0) + " nm.",
      formula: ejects
        ? "K = hf − E₀ = " + fmt(energy, 2) + " − " + fmt(work, 2) + " = " + fmt(kinetic, 2) + " eV"
        : "hf = " + fmt(energy, 2) + " eV < E₀ = " + fmt(work, 2) + " eV",
      stats: [
        [fmt(energy, 2) + " eV", "foton enerjisi"],
        [fmt(work, 2) + " eV", "bağlanma enerjisi"],
        [ejects ? fmt(kinetic, 2) + " eV" : "—", "en büyük kinetik"],
      ],
    }
  },
}
