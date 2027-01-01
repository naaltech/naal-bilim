import {
  BB,
  BG,
  BL,
  BR,
  BT,
  C,
  E,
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
  SID,
  SIM,
  SS,
  T,
  TAU,
  UI,
  X,
  abs,
  alfa,
  ampul,
  asin,
  atan2,
  ayar,
  clamp,
  cos,
  cubuk,
  deg,
  dondur,
  dunya,
  eylem,
  floor,
  gokcisim,
  golge,
  gr,
  hypot,
  insan,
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
  ok,
  olcT,
  pil,
  plot,
  rad,
  renk,
  rg,
  rnd,
  round,
  ser,
  sin,
  sqrt,
  top_,
  tutamak,
  yapT,
  zaman,
} from "./engine.js"

// 11. sınıf (Türkiye Yüzyılı Maarif Modeli)
{
  let g = 11,
    u = "Kuvvet ve hareket"
  const GZ = {
    dn: ["Dünya", 9.8, "gok"],
    ay: ["Ay", 1.6, "uzay"],
    mr: ["Mars", 3.7, "uzay"],
    jp: ["Jüpiter (bulut üstü)", 24.8, "uzay"],
  }
  const gez = (s) => {
    BG[GZ[s.gz][2]]()
    if (s.gz != "dn") gokcisim("dunya", 760, 110, 46)
    if (s.gz != "dn") R(BL, GY, BR - BL, BB - GY, { ay: "#b9bfce", mr: "#c4603a", jp: "#d8a878" }[s.gz])
  }
  SIM("dusme", {
    g,
    u,
    k: "FİZ.11.1.1, 11.1.2",
    ad: "Galata’dan düşen iki cisim",
    bg: gez,
    bag: "1971’de bir astronot Ay’da çekiç ile tüyü aynı anda bıraktı, ikisi aynı anda yere değdi. Dünya’da neden böyle olmuyor? Kuleyi, gezegeni ve havayı sen seç.",
    soru: "Hava yokken düşme süresi kütleye bağlı mıdır?",
    tah: [
      "Havasız ortamda aynı yükseklikten bırakılan bilye ve tüy için ne söylenir?",
      ["Aynı anda düşerler", "Bilye önce düşer", "Tüy önce düşer", "Kütlelerine göre değişir"],
      "İvme her ikisi için de g’dir.",
    ],
    v: () => ({ gz: "dn", h: 40, hv: 0, t: 0, go: 0, y: [0, 0], w: [0, 0], ts: [0, 0], iz: [] }),
    rs: 1,
    ui: [
      ["b", "go", "Bırak"],
      ["c", "gz", "Gök cismi", Object.entries(GZ).map(([k, v]) => [k, v[0]])],
      ["s", "h", "Yükseklik", 10, 60, 5, "m"],
      [
        "c",
        "hv",
        "Hava",
        [
          [0, "Yok"],
          [1, "Var"],
        ],
      ],
    ],
    act: {
      go: (s) => {
        Object.assign(s, { go: 1, t: 0, y: [0, 0], w: [0, 0], ts: [0, 0], iz: [] })
      },
    },
    ol: {
      h: ["Yükseklik", "m", (s) => s.h, 0],
      t: ["Bilyenin düşme süresi", "s", (s) => s.ts[0] || null, 2],
      t2: ["Tüyün düşme süresi", "s", (s) => s.ts[1] || null, 2],
      v: ["Bilyenin çarpma sürati", "m/s", (s) => (s.ts[0] ? s.vs : null), 1],
    },
    gr: ["t", "h"],
    step(s, dt) {
      if (!s.go) return
      const G_ = GZ[s.gz][1],
        k = +s.hv && s.gz != "ay" ? (s.gz == "mr" ? [0.00002, 0.06] : [0.002, 2.2]) : [0, 0]
      const n = 8
      for (let j = 0; j < n; j++) {
        const d = dt / n
        s.t += d
        ;[0, 1].forEach((i) => {
          if (s.ts[i]) return
          const a = G_ - k[i] * s.w[i] ** 2
          s.w[i] += a * d
          s.y[i] += s.w[i] * d - 0.5 * a * d * d
          if (s.y[i] >= s.h) {
            s.y[i] = s.h
            s.ts[i] = s.t
            if (!i) s.vs = s.w[0]
          }
        })
      }
      if (floor(s.t / 0.25) > s.iz.length && !s.ts[0]) s.iz.push(s.y[0])
    },
    draw(s) {
      const q = 5.8,
        Y = (y) => GY - (s.h - y) * q - 14,
        h = s.h * q
      const x = 190
      R(x - 55, GY - h, 110, h, "#c9a585")
      for (let i = 0; i * 34 < h - 20; i++) {
        R(x - 24, GY - h + 18 + i * 34, 14, 18, "#5b3a2a", 7)
        R(x + 10, GY - h + 18 + i * 34, 14, 18, "#5b3a2a", 7)
      }
      Pg(
        [
          [x - 60, GY - h],
          [x, GY - h - 60],
          [x + 60, GY - h],
        ],
        "#4a5a8f",
      )
      R(x + 50, GY - h - 4, 150, 8, "#8a5a3a")
      for (let i = 0; i <= s.h; i += 10) {
        L(
          [
            [x + 218, GY - i * q],
            [x + 230, GY - i * q],
          ],
          IN,
          2,
        )
        T(i + " m", x + 236, GY - i * q, { s: 13 })
      }
      for (const y of s.iz) C(x + 100, Y(y), 12, "#ffffff55", "#ffffffaa", 1)
      top_(x + 100, Y(s.y[0]), 15, "#5b688f")
      dondur(x + 165, Y(s.y[1]) + (s.ts[1] ? 8 : 0), s.ts[1] ? 1.5 : +s.hv ? sin(s.t * 3) * 0.6 : 0.2, () => {
        X.fillStyle = "#fff"
        X.beginPath()
        X.ellipse(0, -6, 8, 24, 0, 0, TAU)
        X.fill()
        L(
          [
            [0, -28],
            [0, 26],
          ],
          "#e8412a",
          2,
        )
        for (let i = -3; i < 4; i++)
          L(
            [
              [0, i * 6],
              [7, i * 6 - 5],
            ],
            "#b9c4d8",
            1,
          )
      })
      if (s.go && !s.ts[0]) ok(x + 100, Y(s.y[0]) + 16, x + 100, Y(s.y[0]) + 20 + s.w[0] * 2.6, K.kir, 5, "v")
      R(500, 60, 360, 220, "#fff", 14)
      T("Süreölçer", 524, 92, { b: 1, s: 18, c: K.ink })
      T("Bilye: " + (s.ts[0] ? N(s.ts[0], 2) : N(s.t, 2)) + " s", 524, 132, { s: 26, b: 1, c: K.mav })
      T("Tüy: " + (s.ts[1] ? N(s.ts[1], 2) : N(s.t, 2)) + " s", 524, 172, { s: 26, b: 1, c: K.kir })
      T(
        "g = " +
          (G_(s, "g") ? "?" : N(GZ[s.gz][1], 1) + " m/s²") +
          " · " +
          (+s.hv && s.gz != "ay" ? "hava var" : "havasız"),
        524,
        216,
        { c: K.ink },
      )
      T("Soluk toplar 0,25 s arayla kaydedildi", 524, 248, { s: 14, c: K.ink })
    },
    gor: [
      yapT(
        "Havasız Dünya’da bırak: süreler eşit mi?",
        (s) => s.ts[0] && s.ts[1] && !+s.hv,
        { hv: 0, gz: "dn" },
        4,
        "go",
      ),
      yapT("Hava ekleyip yeniden bırak.", (s) => s.ts[1] && +s.hv && s.gz == "dn", { hv: 1 }, 25, "go"),
      olcT(
        "Havasız ortamda dört farklı yükseklikte süreyi kaydet. Veri’de t²’yi dene, eğimden g’yi bul.",
        "h",
        [10, 20, 40, 60],
        6,
        "go",
      ).with(2, () => {
        ayar("hv", 0)
        for (const h of [10, 20, 40, 60]) {
          ayar("h", h)
          eylem("go")
          kos(5)
          kaydet()
        }
      }),
      yapT(
        "Meydan okuma: düşme süresi 5 s’yi aşsın (hava yokken).",
        (s) => s.ts[0] > 5 && !+s.hv,
        { gz: "ay", h: 45 },
        10,
        "go",
      ),
    ],
    son: "Hava direnci yoksa bütün cisimler aynı g ivmesiyle düşer; süre kütleye bağlı değildir. Yükseklik sürenin karesiyle orantılıdır, h-t² grafiğinin eğimi g/2’dir. Havada tüyün geç düşmesi, ağırlığına göre direncin büyük olmasındandır.",
    fm: "h = ½·g·t²,  v = g·t",
    an: [
      [
        "Serbest düşen cisim 1. saniyede h yol alıyor. 2. saniyede (1-2 s arası) ne kadar yol alır?",
        ["3h", "h", "2h", "4h"],
        "2 s’de toplam 4h; 4h − h = 3h.",
      ],
      [
        "Ay’daki h-t² grafiğinin eğimi Dünya’dakinin yaklaşık kaçta kaçıdır?",
        ["1/6", "6", "1/36", "1"],
        "Eğim g/2; g_Ay ≈ g/6.",
      ],
    ],
    gun: "Bilim insanları düşme kulelerinde birkaç saniyelik ağırlıksızlık ortamı oluşturup deney yapar.",
  })

  const atx = (s) => {
    const a = rad(s.a),
      vx = s.v * cos(a),
      vy = s.v * sin(a),
      G_ = 9.8,
      tu = (vy + sqrt(vy * vy + 2 * G_ * s.h)) / G_
    return { vx, vy, tu, R: vx * tu, H: s.h + (vy * vy) / 2 / G_ }
  }
  SIM("atis", {
    g,
    u,
    k: "FİZ.11.1.3",
    ad: "Mancınıkla hedef: iki boyutta hareket",
    bg: "gok",
    bag: "Bir festival için taş yerine su balonu atan mancınık kuruldu. Hedef tahtası her seferinde başka yerde. Deneme yanılma mı, hesap mı daha çabuk vurur?",
    soru: "Yatay ve düşey hareket birbirini etkiler mi?",
    tah: [
      "Yatay atılan top ile aynı anda, aynı yükseklikten serbest bırakılan top için ne söylenir? (hava yok)",
      ["Aynı anda yere düşerler", "Bırakılan önce düşer", "Atılan önce düşer", "Atılanın hızına bağlıdır"],
      "Düşey hareketleri aynıdır.",
    ],
    v: () => ({ v: 20, a: 45, h: 0, t: 0, go: 0, hd: 30, es: [] }),
    rk: ["hd", "es", "vr"],
    rs: 1,
    ui: [
      ["b", "go", "Fırlat"],
      ["s", "v", "İlk hız", 5, 28, 1, "m/s"],
      ["s", "a", "Atış açısı", 0, 85, 5, "°"],
      ["s", "h", "Atış yüksekliği", 0, 20, 5, "m"],
      ["b", "yh", "Hedefi değiştir"],
    ],
    act: {
      go: (s) => {
        s.t = 0
        s.go = 1
      },
      yh: (s) => {
        s.hd = round(15 + rnd() * 50)
        s.vr = 0
        s.es = []
      },
    },
    ol: {
      v: ["İlk hız", "m/s", (s) => s.v, 0],
      a: ["Açı", "°", (s) => s.a, 0],
      R: ["Menzil", "m", (s) => atx(s).R, 1],
      H: ["En büyük yükseklik", "m", (s) => atx(s).H, 1],
      tu: ["Uçuş süresi", "s", (s) => atx(s).tu, 2],
    },
    gr: ["a", "R"],
    step(s, dt) {
      if (!s.go) return
      const A = atx(s)
      if (s.t < A.tu) {
        s.t = min(A.tu, s.t + dt * 1.4)
        if (s.t >= A.tu) {
          s.es.push([s.v, s.a, s.h])
          if (s.es.length > 5) s.es.shift()
          if (abs(A.R - s.hd) <= 1.5) s.vr = (s.vr || 0) + 1
        }
      }
    },
    draw(s) {
      const q = 9.2,
        x0 = 90,
        P = (x, y) => [x0 + x * q, GY - y * q],
        A = atx(s)
      if (s.h) {
        R(BL, GY - s.h * q, x0 + 26 - BL, s.h * q, "#9a7a5a")
        R(BL, GY - s.h * q, x0 + 26 - BL, 6, "#6fba86")
      }
      for (let i = 0; i <= 80; i += 10) {
        L(
          [
            [x0 + i * q, GY],
            [x0 + i * q, GY + 10],
          ],
          "#fff",
          2,
        )
        T(i + (i == 80 ? " m" : ""), x0 + i * q, GY + 24, { a: "center", c: "#fff", s: 13 })
      }
      const yol = (v, a, h, tm) => {
        const o = atx({ v, a, h }),
          p = []
        for (let i = 0; i <= 50; i++) {
          const t = (min(tm ?? o.tu, o.tu) * i) / 50
          p.push(P(o.vx * t, h + o.vy * t - 4.9 * t * t))
        }
        return p
      }
      for (const e of s.es) L(yol(...e), "#ffffff99", 2, [5, 6])
      const hx = x0 + s.hd * q
      C(hx, GY - 2, 22, K.kir)
      C(hx, GY - 2, 15, "#fff")
      C(hx, GY - 2, 8, K.kir)
      R(hx - 26, GY, 52, 22, "#4fa35f")
      E(s.hd + " m", hx, GY - 38, "#e8412a", "#fff")
      const t = s.go ? s.t : 0,
        p = P(A.vx * t, s.h + A.vy * t - 4.9 * t * t)
      if (s.go) L(yol(s.v, s.a, s.h, s.t), K.ink, 3.5)
      const b = P(0, s.h)
      dondur(b[0], b[1] - 6, -rad(s.a), () => {
        R(-26, -12, 72, 24, "#26305a", 9)
        R(40, -14, 10, 28, "#ffd24a", 3)
      })
      C(b[0] - 6, b[1] - 2, 17, "#7a4a2a", "#4a2a18", 4)
      top_(p[0], p[1] - 6, 11, K.mav)
      if (!s.go || s.t < A.tu) {
        const k = 3.2,
          vy = A.vy - 9.8 * t
        ok(p[0], p[1] - 6, p[0] + A.vx * k, p[1] - 6, K.yes, 5, "vₓ")
        ok(p[0], p[1] - 6, p[0], p[1] - 6 - vy * k, K.kir, 5, "v_y")
      }
      if (s.go && s.t >= A.tu)
        E(
          abs(A.R - s.hd) <= 1.5
            ? "Tam isabet!"
            : A.R < s.hd
              ? N(s.hd - A.R, 1) + " m kısa"
              : N(A.R - s.hd, 1) + " m uzun",
          450,
          BT + 30,
          abs(A.R - s.hd) <= 1.5 ? "#0f8f5a" : "#ffd24a",
          abs(A.R - s.hd) <= 1.5 ? "#fff" : K.ink,
          20,
        )
    },
    gor: [
      yapT(
        "Yerden 45° ile fırlat ve vₓ okunun hiç değişmediğini gör.",
        (s) => s.go && s.t >= atx(s).tu && s.a == 45,
        { a: 45, h: 0 },
        5,
        "go",
      ),
      olcT(
        "Hızı sabit tutup beş farklı açıda menzili kaydet. Eşit menzilli açı çiftini bul.",
        "a",
        [15, 30, 45, 60, 75],
      ),
      [
        "Hedefi vur (±1,5 m).",
        (s) => s.vr >= 1,
        (s) => {
          let b = [1e9]
          for (let v = 5; v <= 28; v++)
            for (let a = 0; a <= 85; a += 5) {
              const e = abs(atx({ v, a, h: 0 }).R - s.hd)
              if (e < b[0]) b = [e, v, a]
            }
          ayar("h", 0)
          ayar("v", b[1])
          ayar("a", b[2])
          eylem("go")
          kos(6)
        },
      ],
      [
        "Meydan okuma: aynı hedefi iki farklı açıyla vur.",
        (s) =>
          s.vr >= 2 &&
          new Set(s.es.filter((e) => abs(atx({ v: e[0], a: e[1], h: e[2] }).R - s.hd) <= 1.5).map((e) => e[1]))
            .size >= 2,
        (s) => {
          for (const a of [15, 75, 20, 70, 25, 65, 30, 60, 45])
            for (let v = 5; v <= 28; v++)
              if (abs(atx({ v, a, h: 0 }).R - s.hd) <= 1.4) {
                ayar("v", v)
                ayar("a", a)
                eylem("go")
                kos(7)
                break
              }
        },
      ],
    ],
    son: "Hareket birbirinden bağımsız iki bileşene ayrılır: yatayda sabit hız, düşeyde sabit ivme. Yerden atışta toplamı 90° olan açılar eşit menzil verir, en büyük menzil 45°’dedir. Yüksekten atışta en iyi açı 45°’den küçüktür.",
    fm: "x = v₀cosθ·t,  y = v₀sinθ·t − ½gt²",
    an: [
      [
        "Eğik atılan cismin en yüksek noktasında hangisi doğrudur?",
        ["Hızı yatay, ivmesi düşeydir", "Hızı ve ivmesi sıfırdır", "İvmesi sıfırdır", "Hızı düşeydir"],
        "v_y = 0 ama vₓ ve g vardır.",
      ],
      [
        "Aynı hızla 30° ve 60° ile atılan iki toptan hangisi havada daha uzun kalır?",
        ["60° ile atılan", "30° ile atılan", "Eşit süre kalırlar", "Kütlesi büyük olan"],
        "Menziller eşit olsa da düşey hız bileşeni 60°’de büyüktür.",
      ],
    ],
    gun: "Basketbolda atış açısı, okçulukta nişangâh ayarı ve yangın hortumunun yönü bu hesaba dayanır.",
  })

  SIM("newton", {
    g,
    u,
    k: "FİZ.11.1.4, 11.1.5",
    ad: "Kargo robotu: Newton’un yasaları",
    bg: "depo",
    bag: "Depoda çalışan robot, kutu yüklendikçe yavaş kalkıyor. Yazılımcı, motora ne kadar kuvvet komutu vereceğini hesaplamak istiyor. Serbest cisim diyagramını çiz, sonra ivmeyi öngör.",
    soru: "Net kuvvet, kütle ve ivme arasında nasıl bir ilişki vardır?",
    tah: [
      "Cisme etki eden net kuvvet sıfırsa cisim ne yapar?",
      ["Duruyorsa durur, gidiyorsa sabit hızla gider", "Mutlaka durur", "Yavaşlayarak durur", "Hızlanır"],
      "Eylemsizlik yasası.",
    ],
    v: () => ({ F: 60, m: 10, Fs: 10, x: 0, v: 0, t: 0, go: 0, h: [[0, 0]] }),
    rs: 1,
    ui: [
      ["b", "go", "Motoru çalıştır"],
      ["s", "F", "Motor kuvveti", 0, 120, 10, "N"],
      ["s", "m", "Toplam kütle", 5, 30, 5, "kg"],
      ["s", "Fs", "Sürtünme (en çok)", 0, 40, 5, "N"],
    ],
    act: { go: (s) => (s.go = 1) },
    aa: (s) => (s.F > s.Fs ? (s.F - s.Fs) / s.m : 0),
    ol: {
      F: ["Motor kuvveti", "N", (s) => s.F, 0],
      Fn: ["Net kuvvet", "N", (s) => max(0, s.F - s.Fs), 0],
      m: ["Kütle", "kg", (s) => s.m, 0],
      a: ["İvme", "m/s²", (s) => SID.newton.aa(s)],
      v: ["Hız", "m/s", (s) => s.v, 1],
    },
    gr: ["Fn", "a"],
    step(s, dt) {
      if (!s.go || s.t >= 5) return
      s.t += dt
      s.v += this.aa(s) * dt
      s.x += s.v * dt
      iz(s, s.t, s.v)
    },
    draw(s) {
      for (let i = 0; i < 14; i++) {
        const x = BL + ((((i * 130 - s.x * 40) % 1820) + 1820) % 1820) - 60
        R(x, GY - 120, 8, 120, "#c08a3a")
        R(x, GY - 70, 110, 6, "#c08a3a")
        kutu(x + 16, GY - 104, 38, 34, "#d8a05a")
        kutu(x + 58, GY - 98, 34, 28, "#c98a4a")
      }
      const x = 300,
        y = GY,
        n = s.m / 5
      golge(x, y + 2, 90)
      R(x - 80, y - 36, 160, 24, K.mav, 10)
      C(x - 50, y - 9, 11, K.ink)
      C(x + 50, y - 9, 11, K.ink)
      R(x + 58, y - 66, 16, 34, "#5b688f", 4)
      C(x + 66, y - 72, 9, K.kir)
      for (let i = 0; i < n; i++) kutu(x - 68 + (i % 3) * 42, y - 36 - (floor(i / 3) + 1) * 36, 38, 34, "#d8a05a")
      E(s.m + " kg", x - 10, y - 60 - floor((n - 1) / 3) * 36 - 40)
      const f = min(s.F, s.Fs)
      ok(x + 80, y - 24, x + 80 + s.F * 1.3, y - 24, K.kir, 8, s.F ? "F " + s.F + " N" : "")
      ok(x - 80, y - 24, x - 80 - f * 1.3, y - 24, K.tur, 8, f ? "f " + f + " N" : "")
      const dx = 590,
        dy = 140
      R(500, 24, 190, 232, "#fff", 12)
      T("Serbest cisim", 595, 44, { a: "center", s: 14, b: 1 })
      R(dx - 15, dy - 15, 30, 30, K.mav, 4)
      ok(dx, dy + 15, dx, dy + 72, K.mor, 5)
      T("G", dx + 12, dy + 66, { b: 1 })
      ok(dx, dy - 15, dx, dy - 72, K.yes, 5)
      T("N", dx + 12, dy - 62, { b: 1 })
      ok(dx + 15, dy, dx + 17 + s.F * 0.5, dy, K.kir, 5)
      T("F", dx + 22 + s.F * 0.4, dy - 16, { b: 1 })
      ok(dx - 15, dy, dx - 17 - f * 0.5, dy, K.tur, 5)
      if (f) T("f", dx - 34, dy - 16, { b: 1 })
      plot(702, 24, 184, 232, [ser(s, 1, K.mav)], {
        xl: "t (s)",
        yl: "v (m/s)",
        x1: 5,
        y1: max(10, this.aa(s) * 5),
      })
      E("a = " + N(this.aa(s)) + " m/s²", x, 40, "#ffd24a", K.ink, 20)
    },
    gor: [
      yapT(
        "Motor kuvvetini sürtünmeye eşitle ya da altında tut: robot kalkıyor mu?",
        (s) => s.F <= s.Fs && s.go,
        { F: 20, Fs: 20 },
        1,
        "go",
      ),
      olcT("Kütleyi sabit tut, dört farklı net kuvvette ivmeyi kaydet.", "Fn", [1, 2, 3, 4]).with(2, () => {
        ayar("Fs", 10)
        for (const F of [30, 50, 70, 110]) {
          ayar("F", F)
          kaydet()
        }
      }),
      olcT("Kuvveti sabit tut, dört farklı kütlede kaydet. Veri’de 1/m’yi dene.", "m", [5, 10, 20, 30]),
      yapT(
        "Meydan okuma: 25 kg yükü tam 2 m/s² ile hızlandır, sürtünme 10 N iken.",
        (s) => s.m == 25 && s.Fs == 10 && abs(SID.newton.aa(s) - 2) < 0.01,
        { m: 25, Fs: 10, F: 60 },
      ),
    ],
    son: "Net kuvvet sıfırsa hız değişmez (1. yasa). İvme net kuvvetle doğru, kütleyle ters orantılıdır (2. yasa). a-F_net grafiğinin eğimi 1/m’dir. Tekerlek yeri geriye iterken yer robotu ileri iter (3. yasa).",
    fm: "F_net = m · a",
    an: [
      [
        "a-F_net grafiğinde K cisminin eğimi L’ninkinin iki katı. Kütleleri nasıldır?",
        ["m_K = m_L / 2", "m_K = 2 m_L", "Eşit", "Karşılaştırılamaz"],
        "Eğim = 1/m.",
      ],
      [
        "Sabit hızla giden bir otomobilde motor kuvveti ile direnç kuvvetleri için ne söylenir?",
        [
          "Büyüklükleri eşittir, net kuvvet sıfırdır",
          "Motor kuvveti daha büyüktür",
          "Direnç yoktur",
          "Net kuvvet hareket yönündedir",
        ],
        "İvme sıfır → net kuvvet sıfır.",
      ],
    ],
    gun: "Elektrikli araçların “kütle azaltma” yarışı aynı motorla daha büyük ivme içindir.",
  })

  SIM("etki", {
    g,
    u,
    k: "FİZ.11.1.5",
    ad: "Uzayda itişen astronotlar",
    bg: "uzay",
    bag: "Uluslararası Uzay İstasyonu’nun dışında iki astronot birbirini itiyor. İkisi de uzaklaşıyor ama biri daha hızlı. Kim daha büyük kuvvet uyguladı?",
    soru: "Etki ve tepki kuvvetleri eşitse cisimler neden farklı hızlanır?",
    tah: [
      "80 kg’lık A, 40 kg’lık B’yi 100 N ile itiyor. B, A’ya kaç N uygular?",
      ["100", "50", "200", "0"],
      "Etki ve tepki her zaman eşit büyüklüktedir.",
    ],
    v: () => ({ m1: 80, m2: 40, F: 100, t: 0, go: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "İtişsinler"],
      ["s", "m1", "A’nın kütlesi", 40, 160, 20, "kg"],
      ["s", "m2", "B’nin kütlesi", 40, 160, 20, "kg"],
      ["s", "F", "İtme kuvveti (0,8 s)", 40, 200, 20, "N"],
    ],
    act: {
      go: (s) => {
        s.go = 1
        s.t = 0
      },
    },
    kin(s, m) {
      const a = s.F / m,
        t = s.go ? s.t : 0,
        d = 0.8
      return t < d ? [0.5 * a * t * t, a * t] : [0.5 * a * d * d + a * d * (t - d), a * d]
    },
    ol: {
      m1: ["A kütlesi", "kg", (s) => s.m1, 0],
      m2: ["B kütlesi", "kg", (s) => s.m2, 0],
      v1: ["A sürati", "m/s", (s) => SID.etki.kin(s, s.m1)[1]],
      v2: ["B sürati", "m/s", (s) => SID.etki.kin(s, s.m2)[1]],
      o: [
        "v_B / v_A",
        "",
        (s) => {
          const a = SID.etki.kin(s, s.m1)[1]
          return a ? SID.etki.kin(s, s.m2)[1] / a : null
        },
      ],
    },
    gr: ["m2", "v2"],
    step(s, dt) {
      if (s.go && s.t < 5) s.t += dt
    },
    draw(s) {
      dunya(760, 560, 230)
      const A = (x, m, c, y) => {
        const k = 0.8 + m / 190
        X.save()
        X.translate(x, 250)
        X.scale(y * k, k)
        R(-34, -46, 24, 74, "#8a94b3", 7)
        R(-22, -48, 46, 72, "#f2f5ff", 14)
        C(2, -70, 29, "#f2f5ff")
        X.fillStyle = "#ffb02e"
        X.beginPath()
        X.ellipse(9, -70, 19, 17, 0, 0, TAU)
        X.fill()
        R(-20, 20, 17, 50, "#dfe6f7", 8)
        R(5, 20, 17, 50, "#dfe6f7", 8)
        L(
          [
            [8, -28],
            [30, -20],
            [48, -24],
          ],
          "#dfe6f7",
          13,
        )
        R(-8, -22, 20, 12, c, 3)
        X.restore()
      }
      const d1 = this.kin(s, s.m1),
        d2 = this.kin(s, s.m2),
        q = 70,
        k1 = 0.8 + s.m1 / 190,
        k2 = 0.8 + s.m2 / 190
      const xa = 400 - 50 * k1 - d1[0] * q,
        xb = 400 + 50 * k2 + d2[0] * q
      A(xa, s.m1, K.kir, 1)
      A(xb, s.m2, K.mav, -1)
      if (s.go && s.t < 0.8) {
        ok(xa - 10, 120, xa - 10 - s.F * 0.7, 120, K.kir, 8, s.F + " N")
        ok(xb + 10, 120, xb + 10 + s.F * 0.7, 120, K.ac, 8, s.F + " N")
      }
      E("A · " + s.m1 + " kg · " + N(d1[1]) + " m/s", max(xa, 130), 380)
      E("B · " + s.m2 + " kg · " + N(d2[1]) + " m/s", min(xb, 770), 410)
      E("Kuvvetler eşit, ivmeler kütleyle ters orantılı", 450, 40, "#ffd24a")
    },
    gor: [
      yapT("İtişmeyi başlat, kuvvet oklarını karşılaştır.", (s) => s.t > 1, {}, 2, "go"),
      olcT("B’nin kütlesini değiştirerek dört ölçüm kaydet.", "m2", [40, 80, 120, 160], 1.5, "go"),
      yapT(
        "Meydan okuma: B, A’dan tam 4 kat hızlı uzaklaşsın.",
        (s) => s.m1 == 160 && s.m2 == 40 && s.t > 1,
        { m1: 160, m2: 40 },
        2,
        "go",
      ),
    ],
    son: "Etki ve tepki kuvvetleri eşit büyüklükte, zıt yönlü ve farklı cisimlere uygulanır; bu yüzden birbirini götürmez. Aynı kuvvet küçük kütleye büyük ivme kazandırır.",
    fm: "F_AB = −F_BA,  a = F/m",
    an: [
      [
        "Roketin havasız uzayda hızlanabilmesinin nedeni nedir?",
        [
          "Dışarı attığı gazın rokete tepki kuvveti uygulaması",
          "Gazın havayı itmesi",
          "Uzayda çekim olmaması",
          "Motorun manyetik olması",
        ],
        "Roket gazı, gaz roketi iter; havaya gerek yoktur.",
      ],
      [
        "Kamyonla otomobil çarpışınca otomobil daha çok zarar görür. Neden?",
        [
          "Kuvvetler eşittir ama otomobilin kütlesi küçük, ivmesi büyüktür",
          "Kamyon daha büyük kuvvet uygular",
          "Otomobil kuvvet uygulamaz",
          "Kamyonun ivmesi büyüktür",
        ],
        "Etki-tepki eşitliği her çarpışmada geçerlidir.",
      ],
    ],
    gun: "Yürürken yeri geriye itersin, yer seni ileri iter; buzda bunu yapamadığın için kayarsın.",
  })

  const YU = {
    ta: ["Tahta-tahta", 0.5, 0.3, "#b9814a"],
    la: ["Lastik-asfalt", 0.9, 0.7, "#5b6070"],
    bu: ["Çelik-buz", 0.1, 0.03, "#cfeeff"],
  }
  SIM("surtunme", {
    g,
    u,
    k: "FİZ.11.1.6, 11.1.7",
    ad: "Dolabı kıpırdatan son newton",
    bg: "ev",
    bag: "Ağır dolabı itiyorsun, itiyorsun, kıpırdamıyor. Derken birden fırlıyor ve sonra daha az kuvvetle kaymaya devam ediyor. O kırılma anını grafikte yakala.",
    soru: "Sürtünme kuvveti uygulanan kuvvete göre nasıl değişir?",
    tah: [
      "Yatay zeminde duran 100 N ağırlıklı kutuyu (μₛ = 0,5) 30 N ile itiyorsun; kıpırdamıyor. Sürtünme kaç N’dur?",
      ["30", "50", "100", "0"],
      "Statik sürtünme uygulanan kuvvete eşitlenir; 50 N yalnızca en büyük değeridir.",
    ],
    v: () => ({ y: "ta", m: 20, F: 0, q: 0, x: 0, v: 0, ot: 0, h: [[0, 0]] }),
    rs: 1,
    ui: [
      ["b", "ot", "Kuvveti yavaşça artır"],
      ["s", "F", "İtme kuvveti", 0, 300, 5, "N"],
      ["s", "m", "Dolabın kütlesi", 10, 40, 5, "kg"],
      ["c", "y", "Yüzey", Object.entries(YU).map(([k, v]) => [k, v[0]])],
      ["s", "q", "Zeminin eğimi", 0, 45, 1, "°"],
    ],
    rsk: ["m", "y", "q"],
    act: {
      ot: (s) => {
        s.F = 0
        s.x = 0
        s.v = 0
        s.h = [[0, 0]]
        s.ot = 1
      },
    },
    hs(s) {
      const G_ = s.m * 9.8,
        a = rad(s.q),
        Nn = G_ * cos(a),
        Gx = G_ * sin(a),
        ms = YU[s.y][1] * Nn,
        mk = YU[s.y][2] * Nn,
        itme = s.F - Gx,
        ky = abs(s.v) > 0.01 || abs(itme) > ms
      const yn = abs(s.v) > 0.01 ? Math.sign(s.v) : Math.sign(itme)
      return { G: G_, Nn, Gx, ms, mk, ky, f: ky ? mk : abs(itme), yn, a: ky ? (itme - yn * mk) / s.m : 0 }
    },
    ol: {
      F: ["İtme kuvveti", "N", (s) => s.F, 0],
      Nn: ["Tepki kuvveti N", "N", (s) => SID.surtunme.hs(s).Nn, 0],
      f: ["Sürtünme", "N", (s) => SID.surtunme.hs(s).f, 0],
      ms: ["En büyük statik", "N", (s) => SID.surtunme.hs(s).ms, 0],
      a: ["İvme", "m/s²", (s) => SID.surtunme.hs(s).a],
    },
    gr: ["Nn", "ms"],
    step(s, dt) {
      if (s.ot) {
        s.F = min(300, s.F + dt * 45)
        if (s.F >= 300 || s.F > this.hs(s).ms * 1.35 + this.hs(s).Gx) s.ot = 0
        UI.sl("F")
      }
      const h = this.hs(s)
      if (h.ky) {
        s.v += h.a * dt
        if (s.v * h.yn < 0) s.v = 0
        s.x += s.v * dt
        if (abs(s.x) > 3.2) {
          s.x = clamp(s.x, -3.2, 3.2)
          s.v = 0
          s.ot = 0
        }
      }
      if (s.F != s.sF) {
        s.sF = s.F
        iz(s, s.F, h.f)
      }
    },
    draw(s) {
      const h = this.hs(s),
        a = rad(s.q),
        x = 250,
        y = GY - 6
      dondur(80, GY, -a, () => {
        R(-400, 0, 1500, 60, YU[s.y][3])
        for (let i = 0; i < 40; i++) R(-400 + i * 40, 0, 20, 5, "#00000022")
        const X_ = 190 + s.x * 42,
          w = 66 + s.m,
          H = 100 + s.m * 2
        kutu(X_ - w / 2, -H, w, H, "#a5683a")
        L(
          [
            [X_, -H + 6],
            [X_, -24],
          ],
          "#5b3a1a",
          2,
        )
        C(X_ - 7, -H / 2, 4, K.sar)
        C(X_ + 7, -H / 2, 4, K.sar)
        const k = 0.42
        ok(X_ - w / 2 - 8 - s.F * k, -H * 0.55, X_ - w / 2 - 8, -H * 0.55, K.kir, 8)
        if (h.f > 0.5) ok(X_ - (h.yn * w) / 2, -7, X_ - h.yn * (w / 2 + h.f * k), -7, K.mor, 8)
        ok(X_, -H, X_, -H - h.Nn * k * 0.7, K.yes, 6)
        dondur(X_, -H / 2, a, () => ok(0, 0, 0, h.G * k * 0.7, K.mav, 6))
      })
      const p = plot(520, 30, 350, 240, [{ p: s.h || [], c: K.mor, w: 4, u: 1 }], {
        xl: "itme kuvveti (N)",
        yl: "sürtünme (N)",
        x1: 300,
        y1: max(100, h.ms * 1.15),
      })
      L(
        [
          [p.px, p.fy(h.ms)],
          [p.px + p.pw, p.fy(h.ms)],
        ],
        K.kir,
        2,
        [6, 5],
      )
      T("en büyük statik", p.px + p.pw - 4, p.fy(h.ms) - 11, { a: "right", s: 13, c: K.kir })
      L(
        [
          [p.px, p.fy(h.mk)],
          [p.px + p.pw, p.fy(h.mk)],
        ],
        K.tur,
        2,
        [6, 5],
      )
      E(
        h.ky ? "Kayıyor: kinetik sürtünme " + N(h.mk, 0) + " N" : "Duruyor: statik sürtünme " + N(h.f, 0) + " N",
        695,
        296,
        h.ky ? "#e8412a" : "#ffd24a",
        h.ky ? "#fff" : K.ink,
        17,
      )
    },
    gor: [
      yapT(
        "“Kuvveti yavaşça artır” düğmesine bas, tepe noktasını yakala.",
        (s) => s.h.length > 20 && abs(s.v) + abs(s.x) > 0.05,
        {},
        5,
        "ot",
      ),
      olcT(
        "Dört farklı kütlede en büyük statik sürtünmeyi kaydet. Veri’deki eğim ne verir?",
        "m",
        [10, 20, 30, 40],
      ).with(1, (s, Q) => new Set(Q.map((r) => N(r.Nn, 0))).size >= 4),
      yapT(
        "Hiç itmeden, yalnızca eğimi artırarak dolabı kaydır.",
        (s) => s.F == 0 && s.q > 0 && SID.surtunme.hs(s).ky,
        { F: 0, q: 30, y: "ta" },
        0.3,
      ),
    ],
    son: "Cisim dururken sürtünme, uygulanan kuvvet kadardır ve en fazla μₛ·N olur. Kayma başlayınca μₖ·N’ye düşer. f-N grafiğinin eğimi sürtünme katsayısıdır. Eğik düzlemde kayma başladığı açının tanjantı μₛ’ye eşittir.",
    fm: "fₛ ≤ μₛ·N,  fₖ = μₖ·N",
    an: [
      [
        "ABS fren, tekerleği kilitlemeden dönmeye devam ettirir. Bunun gerekçesi nedir?",
        [
          "Statik sürtünmenin kinetik sürtünmeden büyük olması",
          "Kinetik sürtünmenin daha büyük olması",
          "Lastiğin ısınması",
          "Aracın kütlesinin azalması",
        ],
        "Kaymayan lastikte daha büyük olan statik sürtünme çalışır.",
      ],
      [
        "Bir cisim 30°’de tam kaymaya başlıyor. μₛ yaklaşık kaçtır?",
        ["0,58", "0,50", "0,87", "1,73"],
        "μₛ = tan 30° ≈ 0,58.",
      ],
    ],
    gun: "Kış lastiği soğukta yumuşak kalan hamuruyla μ’yü, zincir ise buza saplanarak tutunmayı artırır.",
  })

  SIM("limit", {
    g,
    u,
    k: "FİZ.11.1.8",
    ad: "Paraşütçü: limit hız",
    bg: "hava",
    bag: "4000 m’den atlayan paraşütçü bir süre sonra artık hızlanmıyor. Yağmur damlaları da böyle; yoksa yağmurda yürümek tehlikeli olurdu. Sen de atla, hızölçere bak ve paraşütünü zamanında aç.",
    soru: "Hızlanma neden bir süre sonra durur?",
    tah: [
      "Limit hıza ulaşan paraşütçünün ivmesi kaç m/s²’dir?",
      ["0", "9,8", "4,9", "Sürekli artar"],
      "Hava direnci ağırlığa eşitlenmiştir.",
    ],
    v: () => ({ m: 80, A: 0.7, pr: 0, v: 0, z: 0, t: 0, go: 0, h: [[0, 0]] }),
    rs: 1,
    ui: [
      ["b", "go", "Atla"],
      ["b", "pr", "Paraşütü aç"],
      ["s", "m", "Toplam kütle", 50, 120, 10, "kg"],
      ["s", "A", "Vücut kesit alanı", 0.3, 1.2, 0.1, "m²"],
    ],
    act: {
      go: (s) => {
        s.go = 1
      },
      pr: (s) => {
        if (s.go) s.pr = 1
      },
    },
    kk: (s) => 0.61 * (s.pr ? 25 : s.A),
    ol: {
      m: ["Kütle", "kg", (s) => s.m, 0],
      A: ["Kesit alanı", "m²", (s) => (s.pr ? 25 : s.A), 1],
      v: ["Anlık hız", "m/s", (s) => s.v, 1],
      vl: ["Limit hız", "m/s", (s) => sqrt((s.m * 9.8) / SID.limit.kk(s)), 1],
      a: ["İvme", "m/s²", (s) => 9.8 - (SID.limit.kk(s) * s.v * s.v) / s.m, 1],
    },
    gr: ["m", "vl"],
    step(s, dt) {
      if (!s.go) return
      const n = 20
      for (let i = 0; i < n; i++) {
        const d = (dt * 1.6) / n
        s.v += (9.8 - (this.kk(s) * s.v * abs(s.v)) / s.m) * d
        s.z += s.v * d
        s.t += d
      }
      if (s.t < 70) iz(s, s.t, s.v)
    },
    draw(s) {
      R(BL, GY - 60, BR - BL, BB - GY + 60, "#9fd3f5")
      for (let i = 0; i < 9; i++) {
        const y = ((((i * 83 - s.z * 7) % 640) + 640) % 640) - 60,
          x = 60 + ((i * 173) % 420)
        X.fillStyle = "#ffffffd0"
        X.beginPath()
        X.ellipse(x, y, 50 + i * 4, 16, 0, 0, TAU)
        X.ellipse(x + 20, y - 12, 28, 17, 0, 0, TAU)
        X.fill()
      }
      const x = 260,
        y = 260
      if (s.pr) {
        X.fillStyle = K.kir
        X.beginPath()
        X.moveTo(x - 120, y - 110)
        X.quadraticCurveTo(x, y - 260, x + 120, y - 110)
        X.quadraticCurveTo(x + 80, y - 134, x + 40, y - 112)
        X.quadraticCurveTo(x, y - 136, x - 40, y - 112)
        X.quadraticCurveTo(x - 80, y - 134, x - 120, y - 110)
        X.fill()
        for (const d of [-118, -40, 40, 118])
          L(
            [
              [x + d, y - 111],
              [x, y - 26],
            ],
            "#26305a",
            2,
          )
        insan(x, y + 60, 100, K.mav, { kol: 2.6 })
      } else {
        dondur(x, y, sin(zaman * 2) * 0.05, () => {
          R(-48, -13, 72, 26, K.mav, 12)
          C(36, -2, 15, "#f2bf96")
          C(38, -5, 14, K.kir)
          L(
            [
              [10, -8],
              [38, -38],
            ],
            K.mav,
            10,
          )
          L(
            [
              [10, 8],
              [38, 36],
            ],
            K.mav,
            10,
          )
          L(
            [
              [-46, -5],
              [-84, -22],
            ],
            "#27305c",
            11,
          )
          L(
            [
              [-46, 5],
              [-84, 20],
            ],
            "#27305c",
            11,
          )
          R(-26, -26, 40, 15, K.sar, 5)
        })
      }
      const Fd = this.kk(s) * s.v * s.v,
        G_ = s.m * 9.8,
        k = 0.1
      ok(x + 150, y, x + 150, y + G_ * k, K.mav, 7, "G")
      ok(x + 150, y, x + 150, y - min(230, Fd * k), K.kir, 7, "direnç")
      plot(500, 40, 370, 240, [ser(s, 1, K.kir)], { xl: "süre (s)", yl: "hız (m/s)", x1: max(20, s.t), y1: 80 })
      R(500, 300, 370, 66, "#26305a", 10)
      T(N(s.v * 3.6, 0) + " km/sa", 520, 334, { s: 28, b: 1, c: K.sar })
      T(N(max(0, 4000 - s.z), 0) + " m", 850, 334, { a: "right", s: 22, c: "#fff" })
    },
    gor: [
      yapT(
        "Atla ve limit hıza ulaşana kadar bekle.",
        (s) => s.go && !s.pr && s.v > 0.985 * sqrt((s.m * 9.8) / SID.limit.kk(s)),
        {},
        16,
        "go",
      ),
      yapT("Paraşütü aç: hız nasıl değişti?", (s) => s.pr && s.v < 8, {}, 4, "pr"),
      olcT("Dört farklı kütlede limit hızı kaydet. Veri’de √m’yi dene.", "m", [50, 70, 90, 120]),
      yapT(
        "Meydan okuma: paraşütsüz limit hızı 40 m/s’nin altına indir.",
        (s) => !s.pr && sqrt((s.m * 9.8) / SID.limit.kk(s)) < 40,
        { m: 50, A: 1.2 },
      ),
    ],
    son: "Hız arttıkça hava direnci büyür. Direnç ağırlığa eşitlenince net kuvvet ve ivme sıfır olur, hız sabit kalır. Limit hız kütleyle artar, kesit alanıyla azalır. (Hava yoğunluğu 1,2 kg/m³, biçim katsayısı 1 alınmıştır.)",
    fm: "m·g = k·A·v²  →  v_limit = √(mg / kA)",
    an: [
      [
        "Kesit alanı 4 katına çıkarılırsa limit hız ne olur?",
        ["Yarıya iner", "Dörtte bire iner", "Değişmez", "İki katına çıkar"],
        "v ∝ 1/√A.",
      ],
      [
        "Paraşüt açıldığı anda paraşütçünün net kuvveti hangi yöndedir?",
        [
          "Yukarı; bu yüzden yavaşlar ama aşağı inmeyi sürdürür",
          "Aşağı",
          "Sıfırdır",
          "Yukarı; bu yüzden yukarı çıkar",
        ],
        "Direnç ağırlığı aşar, ivme yukarı yönlü olur.",
      ],
    ],
    gun: "İnce yağmur damlasının yavaş, iri damlanın hızlı düşmesi aynı dengeyle açıklanır.",
  })

  SIM("cember", {
    g,
    u,
    k: "FİZ.11.1.9, 11.1.10",
    ad: "Çekiç atma: ip koparsa?",
    bg: "gok",
    bag: "Çekiç atmada sporcu döner, döner ve bırakır. Çekiç hangi yöne gider: dışa doğru mu, yoksa çembere teğet mi? Hakemlerin emniyet ağını nereye koyacağı buna bağlı.",
    soru: "Sürati sabit bir cismin ivmesi olabilir mi?",
    tah: [
      "İp kopunca cisim hangi yönde gider?",
      ["Çembere teğet", "Merkezden dışarı", "Merkeze doğru", "Çembersel devam eder"],
      "Kuvvet kalkınca hızı neyse o doğrultuda gider.",
    ],
    v: () => ({ r: 2, Tp: 2, m: 4, p: 0, kp: 0, x: 0 }),
    rs: 1,
    ui: [
      ["b", "kp", "İpi bırak"],
      ["s", "r", "Yarıçap", 1, 3, 0.5, "m"],
      ["s", "Tp", "Periyot", 1, 4, 0.25, "s"],
      ["s", "m", "Kütle", 1, 8, 1, "kg"],
    ],
    act: {
      kp: (s) => {
        if (!s.kp) {
          s.kp = 1
          s.p0 = s.p
          s.x = 0
        }
      },
    },
    ol: {
      r: ["Yarıçap", "m", (s) => s.r],
      Tp: ["Periyot", "s", (s) => s.Tp],
      v: ["Çizgisel sürat", "m/s", (s) => (TAU * s.r) / s.Tp],
      a: ["Merkezcil ivme", "m/s²", (s) => (4 * PI * PI * s.r) / s.Tp ** 2, 1],
      F: ["Merkezcil kuvvet", "N", (s) => (s.m * 4 * PI * PI * s.r) / s.Tp ** 2, 0],
    },
    gr: ["v", "F"],
    step(s, dt) {
      if (s.kp) s.x += ((TAU * s.r) / s.Tp) * dt
      else s.p += (TAU / s.Tp) * dt
    },
    draw(s) {
      R(BL, BT, BR - BL, BB - BT, "#5fae76")
      for (let i = 0; i < 8; i++) C(320, 265, 60 + i * 62, null, "#ffffff22", 26)
      const q = 68,
        cx = 320,
        cy = 265,
        R_ = s.r * q,
        p = s.kp ? s.p0 : s.p,
        v = (TAU * s.r) / s.Tp
      C(cx, cy, R_, null, "#ffffffcc", 3)
      const x = cx + cos(p) * R_ - sin(p) * s.x * q,
        y = cy + sin(p) * R_ + cos(p) * s.x * q
      C(cx, cy, 26, "#1f4fe0")
      C(cx, cy - 2, 14, "#f2bf96")
      if (!s.kp)
        L(
          [
            [cx, cy],
            [x, y],
          ],
          "#26305a",
          4,
        )
      else {
        L(
          [
            [cx + cos(p) * R_, cy + sin(p) * R_],
            [x, y],
          ],
          "#fff",
          3,
          [7, 6],
        )
        L(
          [
            [cx, cy],
            [cx + cos(p) * R_ * 0.5, cy + sin(p) * R_ * 0.5],
          ],
          "#26305a",
          4,
        )
      }
      top_(x, y, 12 + s.m, "#5b688f")
      const k = min(9, 130 / v)
      ok(x, y, x - sin(p) * v * k, y + cos(p) * v * k, K.sar, 7, "v")
      if (!s.kp) {
        const a = (v * v) / s.r,
          l = min(R_ * 0.72, 14 + a * 1.2)
        ok(x, y, x - cos(p) * l, y - sin(p) * l, K.kir, 7, "a, F")
      }
      R(640, 60, 230, 232, "#fff", 12)
      T("Sürat", 660, 88, { c: K.ink })
      T(N(v, 1) + " m/s", 660, 118, { s: 27, b: 1, c: "#a56f00" })
      T("Merkezcil ivme", 660, 156, { c: K.ink })
      T(N((v * v) / s.r, 1) + " m/s²", 660, 186, { s: 27, b: 1, c: K.kir })
      T("İpteki kuvvet", 660, 224, { c: K.ink })
      T(N((s.m * v * v) / s.r, 0) + " N", 660, 254, { s: 27, b: 1, c: K.mav })
    },
    gor: [
      yapT(
        "Hız ve ivme oklarını izle; ikisinin arasındaki açı kaç derece? Sonra ipi bırak.",
        (s) => s.kp && s.x > 1,
        {},
        1.2,
        "kp",
      ),
      olcT("Dört farklı periyotta ölçüm kaydet. Veri’de F ile v² ilişkisine bak.", "Tp", [1, 1.5, 2, 3]),
      yapT(
        "Meydan okuma: ip en çok 200 N taşıyor. 4 kg’lık çekici 3 m yarıçapla olabildiğince hızlı ama ip kopmadan döndür (150-200 N).",
        (s) => {
          const F = (s.m * 4 * PI * PI * s.r) / s.Tp ** 2
          return s.m == 4 && s.r == 3 && F >= 150 && F <= 200
        },
        { m: 4, r: 3, Tp: 1.75 },
      ),
    ],
    son: "Süratin büyüklüğü sabit olsa da hızın yönü sürekli değişir; bu yüzden merkeze yönelen bir ivme vardır. Kuvvet merkeze doğrudur, hız çembere teğettir. Kuvvet kalkınca cisim teğet doğrultuda gider.",
    fm: "v = 2πr/T,  a = v²/r,  F = m·v²/r",
    an: [
      [
        "Periyot yarıya indirilirse aynı yarıçapta merkezcil kuvvet ne olur?",
        ["4 katına çıkar", "2 katına çıkar", "Yarıya iner", "Değişmez"],
        "F ∝ 1/T².",
      ],
      [
        "Dönmedolapta “dışa savrulma” hissinin en doğru açıklaması nedir?",
        [
          "Vücudun teğet gitme eğilimi varken koltuğun onu merkeze itmesi",
          "Merkezden dışa gerçek bir kuvvetin olması",
          "Yer çekiminin artması",
          "Hava direnci",
        ],
        "Hissedilen, eylemsizliktir; gerçek kuvvet merkeze doğrudur.",
      ],
    ],
    gun: "Çamaşır makinesi sıkarken su, kazanın deliklerinden teğet doğrultuda çıkar.",
  })

  u = "Elektrik ve manyetizma"
  SIM("coulomb", {
    g,
    u,
    k: "FİZ.11.2.1",
    ad: "Coulomb’un burulma terazisi",
    bg: "lab",
    bag: "Coulomb, saç teli kadar ince bir telin burulmasını ölçerek yükler arasındaki kuvveti buldu. Sen de aynı düzenekte iki küreyi yaklaştırıp uzaklaştıracaksın.",
    soru: "Uzaklık yarıya inince kuvvet kaç katına çıkar?",
    tah: [
      "İki yük arasındaki uzaklık 3 katına çıkarılırsa kuvvet ne olur?",
      ["9’da 1’ine iner", "3’te 1’ine iner", "3 katına çıkar", "6’da 1’ine iner"],
      "Kuvvet uzaklığın karesiyle ters orantılıdır.",
    ],
    v: () => ({ q1: 2, q2: 2, d: 30 }),
    ui: [
      ["s", "q1", "1. yük", -5, 5, 1, "µC"],
      ["s", "q2", "2. yük", -5, 5, 1, "µC"],
      ["s", "d", "Uzaklık", 10, 60, 5, "cm"],
    ],
    FF: (s) => (9e9 * abs(s.q1 * s.q2) * 1e-12) / (s.d / 100) ** 2,
    ol: {
      q1: ["q₁", "µC", (s) => s.q1, 0],
      q2: ["q₂", "µC", (s) => s.q2, 0],
      d: ["Uzaklık", "cm", (s) => s.d, 0],
      F: ["Kuvvet", "N", (s) => SID.coulomb.FF(s), 3],
    },
    gr: ["d", "F"],
    draw(s) {
      const q = 8,
        x1 = 450 - (s.d * q) / 2,
        x2 = 450 + (s.d * q) / 2,
        F = this.FF(s),
        l = clamp(12 + 34 * log10(1 + F * 12), 0, 120) * (F ? 1 : 0),
        y = 270,
        z = Math.sign(s.q1 * s.q2)
      for (const [x, v] of [
        [x1, s.q1],
        [x2, s.q2],
      ]) {
        R(x - 6, y + 20, 12, GY - y - 20, "#bfe3ff")
        R(x - 40, GY - 10, 80, 12, "#26305a", 5)
        top_(x, y, 30, v > 0 ? K.kir : v < 0 ? K.mav : "#a5adbd")
        T(v > 0 ? "+" : v < 0 ? "−" : "", x, y + 1, { a: "center", s: 34, c: "#fff", b: 1 })
        E((v > 0 ? "+" : "") + v + " µC", x, y + 52)
      }
      if (z) {
        ok(x1 - z * 32, y, x1 - z * (32 + l), y, K.yes, 9)
        ok(x2 + z * 32, y, x2 + z * (32 + l), y, K.yes, 9)
      }
      for (let i = 0; i < 4 && z < 0; i++) {
        const p = []
        for (let t = 0; t <= 1.01; t += 0.05)
          p.push([lerp(x1 + 30, x2 - 30, t), y + (i - 1.5) * 34 * sin(PI * t) + (rnd() - 0.5) * (F > 4 ? 5 : 0)])
        L(p, alfa("#8b3fc4", 0.35), 2)
      }
      L(
        [
          [x1, y + 92],
          [x2, y + 92],
        ],
        K.ink,
        2,
      )
      L(
        [
          [x1, y + 84],
          [x1, y + 100],
        ],
        K.ink,
        2,
      )
      L(
        [
          [x2, y + 84],
          [x2, y + 100],
        ],
        K.ink,
        2,
      )
      E("d = " + s.d + " cm", 450, y + 92)
      R(320, 50, 260, 86, "#fff", 12)
      T("Kuvvet", 450, 72, { a: "center" })
      T(N(F, F < 1 ? 3 : 2) + " N", 450, 106, { a: "center", s: 32, b: 1, c: K.yes })
      E(z > 0 ? "aynı işaret: iter" : z < 0 ? "zıt işaret: çeker" : "yüksüz", 450, 164, "#ffd24a")
    },
    gor: [
      yapT("Yüklerden birinin işaretini değiştir: oklar nasıl döndü?", (s) => s.q1 * s.q2 < 0, { q2: -2 }),
      olcT("Yükleri sabit tut, beş farklı uzaklıkta kaydet. Veri’de 1/d²’yi seç.", "d", [10, 15, 20, 30, 60]),
      yapT("Meydan okuma: kuvveti tam 1,6 N yap (±0,01).", (s) => abs(SID.coulomb.FF(s) - 1.6) < 0.011, {
        q1: 4,
        q2: 4,
        d: 30,
      }),
    ],
    son: "Elektriksel kuvvet yüklerin çarpımıyla doğru, uzaklığın karesiyle ters orantılıdır. F-1/d² grafiği doğrudur. İki yüke etki eden kuvvetler, yükler farklı olsa bile eşit büyüklüktedir.",
    fm: "F = k·q₁·q₂ / d²,  k = 9·10⁹ N·m²/C²",
    an: [
      [
        "q₁ = 1 µC, q₂ = 5 µC. q₁’e etki eden kuvvet F ise q₂’ye etki eden kuvvet nedir?",
        ["F", "5F", "F/5", "25F"],
        "Etki-tepki çifti.",
      ],
      [
        "Yüklü balonun nötr duvara yapışması nasıl açıklanır?",
        [
          "Balon duvardaki yükleri biraz kaydırır, yakın zıt yükler daha çok çekilir",
          "Duvar da aynı yüklüdür",
          "Balon mıknatıslanır",
          "Hava balonu iter",
        ],
        "1/d² nedeniyle yakındaki zıt yükün etkisi baskındır.",
      ],
    ],
    gun: "Lazer yazıcı, toner tozunu kâğıda bu kuvvetle yapıştırır.",
  })

  const alanE = (Q, x, y) => {
    let a = 0,
      b = 0
    for (const [p, r, q] of Q) {
      const dx = x - p,
        dy = y - r,
        d = max(100, dx * dx + dy * dy),
        e = q / (d * sqrt(d))
      a += e * dx
      b += e * dy
    }
    return [a, b]
  }
  const cizgi = (Q, c = "#ffffffaa", w = 1.8) => {
    const ps = Q.filter((q) => q[2] > 0),
      src = ps.length ? ps : Q,
      yn = ps.length ? 1 : -1
    for (const [x, y, q] of src) {
      const n = round(abs(q) * 12)
      for (let i = 0; i < n; i++) {
        let a = ((i + 0.5) * TAU) / n,
          px = x + cos(a) * 20,
          py = y + sin(a) * 20,
          p = [[px, py]]
        for (let j = 0; j < 420; j++) {
          const [e, f] = alanE(Q, px, py),
            h = hypot(e, f)
          if (!h) break
          px += ((yn * e) / h) * 6
          py += ((yn * f) / h) * 6
          p.push([px, py])
          if (px < BL - 80 || px > BR + 80 || py < BT - 80 || py > BB + 80) break
          if (Q.some((r) => r[2] * yn < 0 && hypot(px - r[0], py - r[1]) < 18)) break
        }
        L(p, c, w)
        const m = p[min(14, p.length - 1)],
          m0 = p[min(12, p.length - 2)]
        if (m0 && m) {
          const t = atan2((m[1] - m0[1]) * yn, (m[0] - m0[0]) * yn)
          Pg(
            [
              [m[0] + cos(t) * 8, m[1] + sin(t) * 8],
              [m[0] + cos(t + 2.5) * 7, m[1] + sin(t + 2.5) * 7],
              [m[0] + cos(t - 2.5) * 7, m[1] + sin(t - 2.5) * 7],
            ],
            c.slice(0, 7),
          )
        }
      }
    }
  }
  SIM("ealan", {
    g,
    u,
    k: "FİZ.11.2.2",
    ad: "Alan çizgileri atölyesi",
    bg: "koyu",
    bag: "Görünmez olanı görünür yapan bir masa: yükleri sürükle, alan çizgileri anında yeniden örülsün. Sarı deneme yükü o noktadaki alanı okuyan sensörün.",
    soru: "Alan çizgilerinin sıklığı ve yönü neyi gösterir?",
    tah: [
      "Alan çizgileri hangi yükten çıkıp hangisine girer?",
      ["Artıdan çıkıp eksiye girer", "Eksiden çıkıp artıya girer", "İkisinden de çıkar", "Yönsüzdür"],
      "Artı deneme yüküne etki eden kuvvetin yönü esas alınır.",
    ],
    v: () => ({
      Q: [
        [320, 260, 1],
        [580, 260, -1],
      ],
      p: [450, 140],
    }),
    ui: [
      ["b", "ar", "+ yük ekle"],
      ["b", "ek", "− yük ekle"],
      ["b", "dz", "Hazır: paralel levhalar"],
      ["b", "bs", "Baştan: bir çift yük"],
    ],
    act: {
      ar: (s) => s.Q.length < 12 && s.Q.push([200 + rnd() * 500, 120 + rnd() * 280, 1]),
      ek: (s) => s.Q.length < 12 && s.Q.push([200 + rnd() * 500, 120 + rnd() * 280, -1]),
      dz: (s) => (s.Q = [...Array(12)].map((_, i) => [i < 6 ? 300 : 600, 110 + (i % 6) * 62, i < 6 ? 0.6 : -0.6])),
      bs: (s) =>
        (s.Q = [
          [320, 260, 1],
          [580, 260, -1],
        ]),
    },
    eo(s) {
      const [a, b] = alanE(s.Q, ...s.p)
      return [a * 9e3 * 10, b * 9e3 * 10]
    },
    ol: {
      n: ["Artı yük sayısı", "", (s) => s.Q.filter((q) => q[2] > 0).length, 0],
      m: ["Eksi yük sayısı", "", (s) => s.Q.filter((q) => q[2] < 0).length, 0],
      d: [
        "En yakın yüke uzaklık",
        "cm",
        (s) => min(999, ...s.Q.map((q) => hypot(q[0] - s.p[0], q[1] - s.p[1]))) / 10,
        1,
      ],
      E: ["Alan büyüklüğü", "kN/C", (s) => hypot(...SID.ealan.eo(s)) * 10, 1],
    },
    gr: ["d", "E"],
    draw(s) {
      cizgi(s.Q)
      for (const [x, y, q] of s.Q) {
        C(x, y, 46, rg(x, y, 46, q > 0 ? "#ff5a3c88" : "#3f7dff88", "#00000000"))
        top_(x, y, abs(q) < 1 ? 13 : 19, q > 0 ? K.kir : "#2f6bff")
        T(q > 0 ? "+" : "−", x, y + 1, { a: "center", s: 24 / max(1, FS * 0.8), b: 1 })
      }
      const e = this.eo(s),
        h = hypot(...e)
      if (h > 0) {
        const l = clamp(16 + 46 * log10(1 + h * 8), 0, 140)
        ok(...s.p, s.p[0] + (e[0] / h) * l, s.p[1] + (e[1] / h) * l, K.sar, 7)
      }
      C(...s.p, 11, K.sar, "#fff", 3)
      E("E = " + N(h * 10, 1) + " kN/C", s.p[0], s.p[1] + 32, "#ffd24a")
      T("Yükleri ve sarı sensörü sürükle", BL + 20, BB - 20, { s: 15 })
    },
    drag(s, x, y, f) {
      if (f == "d") {
        let b = 40
        s.tt = null
        if (hypot(x - s.p[0], y - s.p[1]) < 34) s.tt = -1
        s.Q.forEach((q, i) => {
          const d = hypot(x - q[0], y - q[1])
          if (d < b) {
            b = d
            s.tt = i
          }
        })
        if (s.tt == null) {
          s.tt = -1
        }
      }
      if (s.tt != null && f != "u") {
        x = clamp(x, 30, 870)
        y = clamp(y, 30, 490)
        if (s.tt < 0) s.p = [x, y]
        else {
          s.Q[s.tt][0] = x
          s.Q[s.tt][1] = y
        }
      }
    },
    gor: [
      [
        "Tek yük bırakmak için: “bir çift yük” ile başla, sensörü beş farklı uzaklığa taşıyıp kaydet.",
        (s, Q) => new Set(Q.map((r) => N(r.d, 1))).size >= 5,
        (s) => {
          eylem("bs")
          for (const x of [270, 240, 200, 150, 90]) {
            s.p = [x, 260]
            kaydet()
          }
        },
      ],
      [
        "Alanın sıfır olduğu noktayı bul: iki eşit artı yük kur, sensörü araya koy (E < 0,5).",
        (s) => s.Q.filter((q) => q[2] > 0).length >= 2 && hypot(...SID.ealan.eo(s)) * 10 < 0.5,
        (s) => {
          s.Q = [
            [300, 260, 1],
            [600, 260, 1],
          ]
          s.p = [450, 260]
        },
      ],
      [
        "Paralel levhaları kur ve ortadaki çizgilerin paralelliğini gör.",
        (s) => s.Q.length >= 10 && abs(s.Q[0][2]) < 1,
        (s) => eylem("dz"),
      ],
    ],
    son: "Elektriksel alan, birim artı yüke etki eden kuvvettir. Çizgiler artıdan çıkar, eksiye girer, kesişmez; sık oldukları yerde alan büyüktür. Paralel levhalar arasında alan hemen her yerde aynıdır.",
    fm: "E = F / q = k·Q / d²",
    an: [
      [
        "Alan çizgileri neden kesişmez?",
        [
          "Kesişseydi o noktada kuvvetin iki farklı yönü olurdu",
          "Çizgiler birbirini iter",
          "Yükler çok küçüktür",
          "Çizgiler gerçek teldir",
        ],
        "Her noktada alanın tek bir yönü vardır.",
      ],
      [
        "Artı yük +Q ile eksi yük −Q’nun tam ortasında alan için ne söylenir?",
        ["İki alan aynı yönlüdür, toplanır", "Sıfırdır", "Artı yüke doğrudur", "Yalnızca eksi yük etkiler"],
        "Artı iter, eksi çeker: ikisi de aynı yönde.",
      ],
    ],
    gun: "Dokunmatik ekran, parmağının bozduğu elektrik alanını algılayarak nereye dokunduğunu bulur.",
  })

  SIM("faraday", {
    g,
    u,
    k: "FİZ.11.2.3",
    ad: "Yıldırım altında: Faraday kafesi",
    bg: "gecekir",
    bag: "Fırtınada otomobilin içindesin ve yıldırım arabaya düşüyor. Dışarı mı çıkmalısın, içeride mi kalmalısın? Kafesli deney odasında yanıtı kendin gör.",
    soru: "İletken bir kafesin içinde elektriksel alan neden sıfırdır?",
    tah: [
      "Asansörde telefonun çekmemesinin olası nedeni nedir?",
      [
        "Metal kabinin elektromanyetik dalgaları engellemesi",
        "Asansörün hızlı olması",
        "Kabinin dar olması",
        "Telefonun ağır olması",
      ],
      "Metal kabin Faraday kafesi gibi davranır.",
    ],
    v: () => ({ k: 1, E: 50, a: 20, t: 9 }),
    ui: [
      [
        "c",
        "k",
        "Kabin",
        [
          [0, "Kafes yok"],
          [1, "Metal kafes"],
          [2, "Cam kabin"],
        ],
      ],
      ["s", "E", "Dış alan", 10, 100, 10, "kV/m"],
      ["s", "a", "Kafes aralığı", 5, 120, 5, "mm"],
      ["b", "yi", "Yıldırım düşür"],
    ],
    act: {
      yi: (s) => {
        s.t = 0
        s.yy = 1
      },
    },
    ic: (s) => (+s.k == 1 ? s.E * min(1, (s.a / 160) ** 2) : s.E),
    sin: (s) => (+s.k == 1 ? 20 * log10(max(1, 125 / 2 / s.a)) : 0),
    ol: {
      E: ["Dış alan", "kV/m", (s) => s.E, 0],
      a: ["Kafes aralığı", "mm", (s) => s.a, 0],
      i: ["İçerideki alan", "kV/m", (s) => SID.faraday.ic(s), 2],
      z: ["Telefon sinyalindeki azalma", "dB", (s) => SID.faraday.sin(s), 0],
    },
    gr: ["a", "i"],
    step(s, dt) {
      s.t += dt
    },
    draw(s) {
      const x0 = 300,
        x1 = 600,
        y0 = 180,
        y1 = GY,
        kf = +s.k == 1
      X.globalAlpha = 0.8
      for (let i = 0; i < 11; i++) {
        const y = 50 + i * 36,
          n = 2 + s.E / 25
        if (y > y0 && y < y1 && kf) {
          L(
            [
              [BL, y],
              [x0 - 4, y],
            ],
            K.ac,
            n,
          )
          L(
            [
              [x1 + 4, y],
              [BR, y],
            ],
            K.ac,
            n,
          )
          const e = this.ic(s) / s.E
          if (e > 0.05)
            L(
              [
                [x0, y],
                [x1, y],
              ],
              alfa("#6fd3ff", e),
              n,
            )
        } else {
          const b = kf && y <= y0 ? (y - 50) * 0.12 : 0
          L(
            [
              [BL, y],
              [x0, y + b],
              [x1, y + b],
              [BR, y],
            ],
            K.ac,
            n,
          )
        }
      }
      X.globalAlpha = 1
      if (kf) {
        const g_ = max(6, s.a * 0.75)
        for (let x = x0; x <= x1 + 1; x += (x1 - x0) / round((x1 - x0) / g_))
          L(
            [
              [x, y0],
              [x, y1],
            ],
            "#c8d2ea",
            3,
          )
        for (let y = y0; y <= y1 + 1; y += (y1 - y0) / round((y1 - y0) / g_))
          L(
            [
              [x0, y],
              [x1, y],
            ],
            "#c8d2ea",
            3,
          )
        for (let i = 0; i < 6; i++) {
          T("−", x0 - 13, y0 + 25 + i * 40, { a: "center", b: 1, s: 22, c: "#8fb6ff" })
          T("+", x1 + 13, y0 + 25 + i * 40, { a: "center", b: 1, s: 22, c: "#ff9a80" })
        }
      } else if (+s.k == 2) {
        R(x0, y0, x1 - x0, y1 - y0, "#bfe3ff33", 8)
        X.strokeStyle = "#bfe3ff"
        X.lineWidth = 5
        X.strokeRect(x0, y0, x1 - x0, y1 - y0)
      }
      const et = this.ic(s) / 100
      insan(430, y1, 150, K.kir, { kol: 0.9 })
      if (et > 0.08)
        for (let i = 0; i < 7; i++)
          L(
            [
              [422 + i * 3, y1 - 150],
              [402 + i * 9, y1 - 150 - 24 * min(1, et * 2) - rnd() * 4],
            ],
            "#3a2418",
            2.5,
          )
      R(505, y1 - 120, 46, 80, "#26305a", 8)
      const b = max(0, 4 - round(this.sin(s) / 5))
      for (let i = 0; i < 4; i++) R(512 + i * 9, y1 - 72 - i * 7, 6, 10 + i * 7, i < b ? "#6fffb0" : "#4a5590")
      E(b ? "sinyal var" : "sinyal yok", 528, y1 - 138)
      if (s.t < 0.6) {
        const p = [[450, BT]]
        for (let i = 1; i < 8; i++) p.push([450 + (rnd() - 0.5) * 70, lerp(BT, +s.k == 1 ? y0 : y1 - 150, i / 8)])
        p.push([+s.k == 1 ? 450 : 430, +s.k == 1 ? y0 : y1 - 150])
        L(p, "#fff", 7)
        L(p, "#ffe27a", 3)
        X.fillStyle = alfa("#ffffff", 0.5 * (1 - s.t / 0.6))
        X.fillRect(BL, BT, BR - BL, BB - BT)
        if (+s.k == 1) {
          L(
            [
              [450, y0],
              [x0, y0],
              [x0, y1],
            ],
            "#ffe27a",
            6,
          )
          L(
            [
              [450, y0],
              [x1, y0],
              [x1, y1],
            ],
            "#ffe27a",
            6,
          )
        }
      }
      E(
        +s.k == 1
          ? "İçeride alan " + N(this.ic(s), 1) + " kV/m"
          : +s.k
            ? "Cam yalıtkandır, korumaz"
            : "Koruma yok",
        450,
        152,
        +s.k == 1 && this.ic(s) < 2 ? "#0f8f5a" : "#e8412a",
        "#fff",
        17,
      )
    },
    gor: [
      yapT("Kafessiz ve cam kabinle içerideki alanı oku.", (s) => +s.k == 2, { k: 2 }),
      yapT("Metal kafese geç ve yıldırım düşür. Yük nereden aktı?", (s) => +s.k == 1 && s.yy, { k: 1 }, 0.8, "yi"),
      olcT("Dört farklı kafes aralığında ölçüm kaydet.", "a", [10, 40, 80, 120]),
      yapT(
        "Meydan okuma: telefon sinyalini kesen en geniş aralığı bul (azalma en az 15 dB, aralık en az 10 mm).",
        (s) => SID.faraday.sin(s) >= 15 && s.a >= 10,
        { a: 10 },
      ),
    ],
    son: "Dış alan iletkendeki serbest elektronları kaydırır; oluşan yükler içeride zıt yönlü bir alan doğurur ve toplam alan sıfırlanır. Yıldırımın yükü dış yüzeyden akar. Kafes aralığı, engellenecek dalganın boyundan epey küçük olmalıdır. (Delikli kafes için sayılar yaklaşık modeldir.)",
    fm: "İletken kabuğun içinde E = 0",
    an: [
      [
        "Mikrodalga fırının kapağındaki delikli metal ızgara neden ışığı geçirir ama mikrodalgayı geçirmez?",
        [
          "Delikler mikrodalganın boyundan (≈12 cm) çok küçük, ışığınkinden büyüktür",
          "Işık metalden geçer",
          "Mikrodalga camdan geçemez",
          "Izgara soğuktur",
        ],
        "Kafes, aralığından çok uzun dalgaları durdurur.",
      ],
      [
        "Yıldırımlı havada otomobilde kalmanın güvenli olması neye dayanır?",
        [
          "Metal gövdenin yükü dışından yere iletmesine",
          "Yalnızca lastiklerin yalıtkan olmasına",
          "Aracın alçak olmasına",
          "Camların kapalı olmasına",
        ],
        "Asıl koruyan metal gövdedir.",
      ],
    ],
    gun: "MR odaları, laboratuvar kabinleri ve kredi kartı kılıfları aynı ilkeyle korunur.",
  })

  const mikn = (x, y, a, z = 1) =>
    dondur(x, y, a, () => {
      R(-60, -20, 60, 40, z > 0 ? K.mav : K.kir, 4)
      R(0, -20, 60, 40, z > 0 ? K.kir : K.mav, 4)
      T(z > 0 ? "S" : "N", -32, 1, { a: "center", c: "#fff", b: 1, s: 20 })
      T(z > 0 ? "N" : "S", 32, 1, { a: "center", c: "#fff", b: 1, s: 20 })
    })
  const kutup = (M) =>
    M.flatMap(([x, y, a]) => [
      [x + cos(a) * 52, y + sin(a) * 52, 1],
      [x - cos(a) * 52, y - sin(a) * 52, -1],
    ])
  const pusula = (x, y, a, r = 14) => {
    C(x, y, r, "#fff", "#26305a", 2)
    dondur(x, y, a, () => {
      Pg(
        [
          [r - 3, 0],
          [0, -4],
          [0, 4],
        ],
        K.kir,
      )
      Pg(
        [
          [3 - r, 0],
          [0, -4],
          [0, 4],
        ],
        K.mav,
      )
    })
  }
  SIM("miknatis", {
    g,
    u,
    k: "FİZ.11.2.4",
    ad: "Mıknatıs ve demir tozu",
    bg: "lab",
    bag: "Masanın altına saklanmış mıknatısları hiç dokunmadan bulabilir misin? Demir tozları ve minik pusulalar, görünmeyen alanı senin için çizecek.",
    soru: "Manyetik alan çizgileri nerede başlar, nerede biter?",
    tah: [
      "Bir çubuk mıknatıs ortadan ikiye kesilirse ne elde edilir?",
      [
        "İki küçük mıknatıs, her birinin N ve S kutbu var",
        "Bir N, bir S parçası",
        "Mıknatıslığını yitirmiş iki parça",
        "İki N parçası",
      ],
      "Tek kutuplu mıknatıs elde edilememiştir.",
    ],
    v: () => ({
      M: [
        [300, 250, 0],
        [600, 250, 0],
      ],
      g: "p",
      tt: null,
    }),
    ui: [
      [
        "c",
        "g",
        "Alanı göster",
        [
          ["p", "Pusulalar"],
          ["t", "Demir tozu"],
          ["c", "Çizgiler"],
        ],
      ],
      ["b", "dn", "Sağdaki mıknatısı 45° döndür"],
      ["b", "kr", "Bir mıknatısı kaldır / geri koy"],
    ],
    act: {
      dn: (s) => {
        const m = s.M[1] || s.M[0]
        m[2] += PI / 4
      },
      kr: (s) => (s.M.length > 1 ? (s.sk = s.M.pop()) : s.M.push(s.sk || [600, 250, 0])),
    },
    ku(s) {
      if (s.M.length < 2) return null
      let f = 0
      for (const a of kutup([s.M[0]]))
        for (const b of kutup([s.M[1]])) {
          const d = max(30, hypot(a[0] - b[0], a[1] - b[1]))
          f +=
            (((a[2] * b[2] * 1e4) / d / d) *
              ((b[0] - a[0]) * (s.M[1][0] - s.M[0][0]) + (b[1] - a[1]) * (s.M[1][1] - s.M[0][1]))) /
            d /
            max(1, hypot(s.M[1][0] - s.M[0][0], s.M[1][1] - s.M[0][1]))
        }
      return f
    },
    ol: {
      d: [
        "Mıknatıslar arası",
        "cm",
        (s) => (s.M[1] ? hypot(s.M[0][0] - s.M[1][0], s.M[0][1] - s.M[1][1]) / 10 : null),
        1,
      ],
      F: ["Kuvvet (+ itme)", "br", (s) => SID.miknatis.ku(s), 2],
    },
    gr: ["d", "F"],
    draw(s) {
      R(40, 20, 820, 450, "#fff", 14)
      const Q = kutup(s.M)
      if (s.g == "c") {
        X.save()
        X.beginPath()
        X.rect(40, 20, 820, 450)
        X.clip()
        cizgi(Q, "#5b688f", 2)
        X.restore()
      } else if (s.g == "p") {
        for (let y = 50; y < 460; y += 42)
          for (let x = 70; x < 850; x += 42) {
            if (s.M.some((m) => hypot(x - m[0], y - m[1]) < 66)) continue
            const e = alanE(Q, x, y)
            pusula(x, y, atan2(e[1], e[0]))
          }
      } else {
        for (let i = 0; i < 1500; i++) {
          const h = sin(i * 12.9898) * 43758.5,
            k = sin(i * 78.233) * 24634.6,
            x = 48 + (h - floor(h)) * 804,
            y = 28 + (k - floor(k)) * 434,
            e = alanE(Q, x, y),
            a = atan2(e[1], e[0]),
            b = clamp(hypot(...e) * 3e4, 0.1, 1)
          X.globalAlpha = 0.25 + 0.75 * b
          L(
            [
              [x - cos(a) * 6, y - sin(a) * 6],
              [x + cos(a) * 6, y + sin(a) * 6],
            ],
            "#26305a",
            1.6,
          )
        }
        X.globalAlpha = 1
      }
      for (const m of s.M) mikn(...m)
      const f = this.ku(s)
      if (f != null && abs(f) > 0.02)
        E(
          f > 0 ? "itiyorlar" : "çekiyorlar",
          (s.M[0][0] + s.M[1][0]) / 2,
          (s.M[0][1] + s.M[1][1]) / 2 - 48,
          f > 0 ? "#e8412a" : "#0f8f5a",
          "#fff",
          18,
        )
      E("Mıknatısları sürükle", 450, GY + 66, "#ffd24a")
    },
    drag(s, x, y, f) {
      if (f == "d") s.tt = s.M.find((m) => hypot(x - m[0], y - m[1]) < 72)
      if (s.tt && f != "u") {
        s.tt[0] = clamp(x, 110, 790)
        s.tt[1] = clamp(y, 80, 420)
      }
    },
    gor: [
      yapT("Demir tozu görünümünde kutuplardaki sıklığı gör.", (s) => s.g == "t", { g: "t" }),
      [
        "Sağdaki mıknatısı, birbirlerini itecek biçimde döndür.",
        (s) => SID.miknatis.ku(s) > 0.05,
        (s) => {
          for (let i = 0; i < 4; i++) eylem("dn")
        },
      ],
      [
        "Dört farklı uzaklıkta kuvveti kaydet.",
        (s, Q) => new Set(Q.map((r) => N(r.d, 1))).size >= 4,
        (s) => {
          for (const x of [450, 500, 580, 700]) {
            s.M[1][0] = x
            kaydet()
          }
        },
      ],
      yapT("Çizgi görünümüne geç: çizgiler nereden çıkıp nereye giriyor?", (s) => s.g == "c", { g: "c" }),
    ],
    son: "Çizgiler mıknatısın dışında N’den S’ye gider ve mıknatısın içinden geçerek kapanır; başlangıcı ve sonu yoktur. Kutuplarda sıktır, alan orada güçlüdür. Aynı kutuplar iter, zıt kutuplar çeker; uzaklaştıkça etki hızla azalır.",
    fm: "Dışarıda N → S, içeride S → N",
    an: [
      [
        "Pusulanın N ucu kuzeyi gösterdiğine göre Dünya’nın coğrafi kuzeyi yakınında hangi manyetik kutup vardır?",
        ["S", "N", "İkisi de", "Hiçbiri"],
        "Zıt kutuplar çekiştiği için orada manyetik S kutbu bulunur.",
      ],
      [
        "Elektrik ve manyetik alan çizgileri arasındaki temel fark nedir?",
        [
          "Manyetik çizgiler hep kapalıdır, elektrik çizgileri yüklerde başlar ve biter",
          "Elektrik çizgileri kesişir",
          "Manyetik çizgiler düzdür",
          "Fark yoktur",
        ],
        "Yalıtılmış manyetik kutup gözlenmemiştir.",
      ],
    ],
    gun: "Buzdolabı contası, kulaklık kutusu ve göçmen kuşların yön bulması manyetik alanla ilgilidir.",
  })

  SIM("tel", {
    g,
    u,
    k: "FİZ.11.2.5",
    ad: "Ørsted’in şaşırtan pusulası",
    bg: "lab",
    bag: "1820’de Ørsted ders anlatırken anahtarı kapattı ve masadaki pusulanın iğnesi oynadı. Elektrik ile manyetizmanın akraba olduğu o gün anlaşıldı. Tele yukarıdan bakıyorsun: akım sana doğru ya da senden uzağa.",
    soru: "Tel çevresindeki manyetik alan hangi biçimde ve nelere bağlı?",
    tah: [
      "Akım taşıyan düz telden uzaklık iki katına çıkarsa alan ne olur?",
      ["Yarıya iner", "Dörtte bire iner", "İki katına çıkar", "Değişmez"],
      "Düz telde B, 1/d ile değişir.",
    ],
    v: () => ({ i: 10, d: 10 }),
    ui: [
      ["s", "i", "Akım (+ sana doğru)", -20, 20, 2, "A"],
      ["s", "d", "Sensörün uzaklığı", 4, 20, 1, "cm"],
    ],
    ol: {
      i: ["Akım", "A", (s) => s.i, 0],
      d: ["Uzaklık", "cm", (s) => s.d, 0],
      B: ["Manyetik alan", "µT", (s) => ((2e-7 * abs(s.i)) / (s.d / 100)) * 1e6, 1],
    },
    gr: ["d", "B"],
    draw(s) {
      R(40, 20, 820, 450, "#fff", 14)
      const cx = 330,
        cy = 245,
        q = 10,
        ye = 47
      for (let r = 30; r <= 210; r += 30) {
        C(cx, cy, r, null, alfa("#1f4fe0", clamp(((abs(s.i) / 20) * 40) / r, 0.06, 0.9)), 3)
        if (s.i) {
          const a = -zaman * 0.8 * Math.sign(s.i) + r
          const x = cx + cos(a) * r,
            y = cy + sin(a) * r,
            t = a - (Math.sign(s.i) * PI) / 2
          Pg(
            [
              [x + cos(t) * 11, y + sin(t) * 11],
              [x + cos(t + 2.4) * 9, y + sin(t + 2.4) * 9],
              [x + cos(t - 2.4) * 9, y + sin(t - 2.4) * 9],
            ],
            K.mav,
          )
        }
      }
      for (const r of [75, 135, 195])
        for (let i = 0; i < 8; i++) {
          const a = (i * PI) / 4 + r,
            x = cx + cos(a) * r,
            y = cy + sin(a) * r,
            B = ((2e-7 * s.i) / (r / q / 100)) * 1e6,
            bx = -(-sin(a)) * -B * -1,
            vx = sin(a) * B,
            vy = -cos(a) * B
          pusula(x, y, atan2(vy - ye * 0.6, vx), 15)
        }
      C(cx, cy, 19, K.tur, "#7a4a1a", 4)
      if (s.i > 0) C(cx, cy, 6, K.ink)
      else if (s.i < 0) {
        L(
          [
            [cx - 8, cy - 8],
            [cx + 8, cy + 8],
          ],
          K.ink,
          4,
        )
        L(
          [
            [cx + 8, cy - 8],
            [cx - 8, cy + 8],
          ],
          K.ink,
          4,
        )
      }
      const sx = cx + s.d * q,
        B = ((2e-7 * abs(s.i)) / (s.d / 100)) * 1e6
      L(
        [
          [cx, cy],
          [sx, cy],
        ],
        K.kir,
        2,
        [5, 4],
      )
      C(sx, cy, 10, K.kir, "#fff", 3)
      ok(sx, cy, sx, cy - Math.sign(s.i) * min(150, B * 1.3), K.kir, 7, B ? "B" : "")
      metre(700, 120, N(B, 1), "µT", "sensör")
      T("Pusulalar Dünya’nın alanını da", 600, 206, { s: 15 })
      T("duyar (≈ 47 µT, yukarı yön).", 600, 228, { s: 15 })
      T("Sağ el kuralı", 600, 280, { b: 1, s: 18 })
      T("Başparmak akımı gösterirse", 600, 308, { s: 15 })
      T("kıvrılan parmaklar B’yi gösterir.", 600, 330, { s: 15 })
      E(s.i > 0 ? "akım sayfadan dışarı ⊙" : s.i < 0 ? "akım sayfadan içeri ⊗" : "akım yok", cx, 446, "#ffd24a")
    },
    gor: [
      yapT("Akımı sıfırla: pusulalar nereyi gösteriyor?", (s) => s.i == 0, { i: 0 }),
      yapT("Akımın yönünü ters çevir.", (s) => s.i < 0, { i: -12 }),
      olcT("Akımı sabit tut, beş farklı uzaklıkta kaydet. Veri’de 1/d’yi seç.", "d", [4, 6, 8, 12, 20]),
      yapT(
        "Meydan okuma: sensörde Dünya’nın alanına eşit (47 ± 3 µT) bir alan oluştur.",
        (s) => abs(((2e-7 * abs(s.i)) / (s.d / 100)) * 1e6 - 47) <= 3,
        { i: 14, d: 6 },
      ),
    ],
    son: "Akım taşıyan düz telin çevresinde, tele dik düzlemlerde iç içe çember biçimli manyetik alan oluşur. Alan akımla doğru, uzaklıkla ters orantılıdır; yönü sağ el kuralıyla bulunur.",
    fm: "B = K · 2i / d,  K = 10⁻⁷ N/A²",
    an: [
      [
        "Paralel iki telden aynı yönde eşit akım geçiyor. Tam ortalarında alan nedir?",
        ["Sıfır", "Tek teldekinin iki katı", "Tek teldekinin dört katı", "Akımın yönünde"],
        "Alanlar eşit ve zıt yönlüdür.",
      ],
      [
        "Lamba kablosunda iki tel yan yana ve akımlar zıt yönlüdür. Kablonun dışında alan neden çok zayıftır?",
        [
          "Zıt akımların alanları birbirini neredeyse götürür",
          "Plastik alanı durdurur",
          "Akım çok küçüktür",
          "Teller bakırdır",
        ],
        "Zıt yönlü akımların dış alanları söner.",
      ],
    ],
    gun: "Pense ampermetre, telin çevresindeki alanı ölçerek kabloyu kesmeden akımı bulur.",
  })

  SIM("bobin", {
    g,
    u,
    k: "FİZ.11.2.6, 11.2.7",
    ad: "Hurdalık vinci: elektromıknatıs",
    bg: "depo",
    bag: "Hurdalıkta demiri plastikten ayırman gerekiyor. Vincin ucunda dev bir bobin var. Doğru sarım ve akımla demirleri kaldır, düğmeyi kapatınca bıraksın.",
    soru: "Bobinin gücünü nasıl artırırız?",
    tah: [
      "Elektromıknatısın sıradan mıknatısa göre en önemli üstünlüğü nedir?",
      ["Akımla açılıp kapanabilmesi", "Daha hafif olması", "Isınmaması", "Kutuplarının olmaması"],
      "Akım kesilince demir çekirdek mıknatıslığını büyük ölçüde yitirir.",
    ],
    v: () => ({ N: 200, i: 2, l: 20, c: 0, on: 1, y: 0 }),
    ui: [
      ["b", "on", "Akımı aç / kes"],
      ["s", "N", "Sarım sayısı", 50, 500, 50, ""],
      ["s", "i", "Akım", 0.5, 5, 0.5, "A"],
      ["s", "l", "Bobin boyu", 10, 40, 5, "cm"],
      [
        "c",
        "c",
        "Çekirdek",
        [
          [0, "Hava"],
          [1, "Demir"],
        ],
      ],
    ],
    act: { on: (s) => (s.on = !s.on) },
    Bh: (s) => (s.on ? ((4 * PI * 1e-7 * s.N * s.i) / (s.l / 100)) * 1000 : 0),
    Bt: (s) => min(1800, SID.bobin.Bh(s) * (+s.c ? 150 : 1)),
    ol: {
      N: ["Sarım sayısı", "", (s) => s.N, 0],
      i: ["Akım", "A", (s) => (s.on ? s.i : 0), 1],
      l: ["Boy", "cm", (s) => s.l, 0],
      B: ["Eksendeki alan", "mT", (s) => SID.bobin.Bt(s), 2],
      n: ["Kaldırılan parça", "", (s) => SID.bobin.ka(s), 0],
    },
    gr: ["i", "B"],
    ka: (s) => floor(min(14, SID.bobin.Bt(s) / 120)),
    step(s, dt) {
      s.y += ((s.on && this.ka(s) ? 1 : 0) - s.y) * min(1, dt * 3)
    },
    draw(s) {
      const x = 330,
        y = 120,
        l = 60 + s.l * 3,
        n = min(22, s.N / 22)
      L(
        [
          [BL, 30],
          [x, 30],
          [x, y],
        ],
        "#f0b01e",
        14,
      )
      L(
        [
          [x, 30],
          [x, y],
        ],
        K.ink,
        4,
      )
      const by = y + l
      if (+s.c) R(x - 30, y - 12, 60, l + 28, "#7c86a0", 5)
      else {
        X.strokeStyle = "#8a94b3"
        X.lineWidth = 3
        X.strokeRect(x - 30, y, 60, l)
      }
      for (let i = 0; i < n; i++) {
        const q = y + 8 + (i * (l - 16)) / max(1, n - 1)
        X.strokeStyle = "#d0763a"
        X.lineWidth = 6
        X.beginPath()
        X.ellipse(x, q, 46, 9, 0, 0, PI)
        X.stroke()
      }
      const B = this.Bt(s),
        pw = clamp(log10(1 + B) / 3.2, 0, 1)
      if (B > 0)
        for (const d of [-1, 1])
          for (let k = 1; k < 4; k++) {
            X.strokeStyle = alfa("#1f4fe0", 0.2 + pw * 0.8)
            X.lineWidth = 1.5 + pw * 3
            X.beginPath()
            X.ellipse(x + d * (46 + k * 26), y + l / 2, k * 30, l / 2 + k * 18, 0, 0, TAU)
            X.stroke()
          }
      const nk = this.ka(s)
      for (let i = 0; i < 14; i++) {
        const up = i < nk ? s.y : 0,
          gx = 210 + i * 19,
          gy = GY + 2 - (i % 3) * 13,
          ux = x - 40 + (i % 5) * 19,
          uy = by + (+s.c ? 26 : 12) + floor(i / 5) * 17
        dondur(lerp(gx, ux, up), lerp(gy, uy, up), i, () => {
          i % 2 ? R(-12, -5, 24, 10, "#7c86a0", 2) : C(0, 0, 9, null, "#7c86a0", 5)
        })
      }
      for (let i = 0; i < 6; i++) R(500 + i * 30, GY - 14 - (i % 2) * 10, 24, 16, [K.sar, K.yes, K.pem][i % 3], 4)
      T("plastik", 560, GY + 22, { c: "#fff", s: 14 })
      metre(700, 110, N(B, B < 10 ? 2 : 0), "mT", "alan")
      E(s.on ? "akım açık" : "akım kesik", 700, 170, s.on ? "#0f8f5a" : "#e8412a", "#fff")
      E("kaldırılan: " + nk + " / 14", 700, 206, "#ffd24a")
      T("N", x + 66, by + 8, { b: 1, c: K.kir, s: 20 })
      T("S", x + 66, y - 4, { b: 1, c: K.mav, s: 20 })
    },
    gor: [
      olcT("Hava çekirdekte dört farklı akımda alanı kaydet.", "i", [1, 2, 3, 5]),
      yapT("Demir çekirdek tak: alan kaç kat arttı?", (s) => +s.c == 1 && s.on, { c: 1 }),
      yapT("Akımı kes, parçalar düşsün.", (s) => !s.on, {}, 1, "on"),
      yapT(
        "Meydan okuma: 14 parçanın tümünü kaldır.",
        (s) => SID.bobin.ka(s) >= 14 && s.on,
        { N: 500, i: 5, l: 20, c: 1 },
        1,
        "on",
      ),
    ],
    son: "Bobinin eksenindeki alan sarım sayısı ve akımla doğru, bobin boyuyla ters orantılıdır. Demir çekirdek alanı yüzlerce kat büyütebilir ama doyuma ulaşır. Akımın yönü ters çevrilirse kutuplar yer değiştirir. (Demir için katsayı 150, doyum 1,8 T alınmıştır.)",
    fm: "B = K · 4π·N·i / L",
    an: [
      [
        "Uzun bir bobin, sarım sıklığı bozulmadan ortadan kesilip yarısı aynı akımla kullanılıyor. Merkezdeki alan nasıl değişir?",
        ["Yaklaşık aynı kalır", "Yarıya iner", "İki katına çıkar", "Sıfır olur"],
        "N/L oranı değişmemiştir.",
      ],
      [
        "Kapı zilinde elektromıknatıs kullanılmasının nedeni nedir?",
        [
          "Akım kesilip geldikçe tokmağı çekip bırakabilmesi",
          "Sesin daha ince çıkması",
          "Pilin gerekmemesi",
          "Isı üretmesi",
        ],
        "Devre her çekişte kesilir, tokmak geri döner.",
      ],
    ],
    gun: "Maglev trenler, MR cihazları, röleler ve hoparlörler bobin alanıyla çalışır.",
  })

  SIM("telkuvvet", {
    g,
    u,
    k: "FİZ.11.2.8",
    ad: "Raylı fırlatıcı",
    bg: "koyu",
    bag: "İki ray, aralarında serbestçe kayan bir metal çubuk ve sayfaya dik bir manyetik alan. Anahtarı kapattığında çubuk fırlıyor. Pervanesi, çarkı, motoru yok. Onu iten ne?",
    soru: "Akım taşıyan tele etki eden kuvvetin yönü ve büyüklüğü nelere bağlıdır?",
    tah: [
      "Tel manyetik alan çizgilerine paralel konursa kuvvet ne olur?",
      ["Sıfır", "En büyük", "Yarısı", "Teli ısıtır, iter"],
      "Kuvvet için akımın alana dik bileşeni gerekir.",
    ],
    v: () => ({ B: 0.5, i: 4, l: 20, x: 0, v: 0, go: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "Anahtarı kapat"],
      ["s", "B", "Manyetik alan (+ sayfadan içeri)", -1, 1, 0.1, "T"],
      ["s", "i", "Akım (+ yukarı)", -10, 10, 1, "A"],
      ["s", "l", "Raylar arası (telin boyu)", 10, 30, 5, "cm"],
    ],
    act: { go: (s) => (s.go = 1) },
    FF: (s) => (s.B * s.i * s.l) / 100,
    ol: {
      B: ["Manyetik alan", "T", (s) => s.B, 1],
      i: ["Akım", "A", (s) => s.i, 0],
      l: ["Tel boyu", "cm", (s) => s.l, 0],
      F: ["Kuvvet (+ sola)", "N", (s) => SID.telkuvvet.FF(s), 2],
    },
    gr: ["i", "F"],
    step(s, dt) {
      if (!s.go) return
      s.v -= (this.FF(s) / 0.2) * dt
      s.x += s.v * dt
      if (abs(s.x) > 3.2) {
        s.x = clamp(s.x, -3.2, 3.2)
        s.v = 0
      }
    },
    draw(s) {
      const cy = 250,
        H = s.l * 8,
        x = 450 + s.x * 105
      for (let i = 0; i < 13; i++)
        for (let j = 0; j < 7; j++) {
          const a = 90 + i * 60,
            b = 70 + j * 60
          X.globalAlpha = 0.25 + abs(s.B) * 0.75
          if (s.B > 0) {
            L(
              [
                [a - 7, b - 7],
                [a + 7, b + 7],
              ],
              "#8fa2ff",
              2.5,
            )
            L(
              [
                [a + 7, b - 7],
                [a - 7, b + 7],
              ],
              "#8fa2ff",
              2.5,
            )
          } else if (s.B < 0) {
            C(a, b, 8, null, "#8fa2ff", 2.5)
            C(a, b, 3, "#8fa2ff")
          }
        }
      X.globalAlpha = 1
      R(70, cy - H / 2 - 8, 760, 12, "#c8d2ea", 4)
      R(70, cy + H / 2 - 4, 760, 12, "#c8d2ea", 4)
      R(x - 9, cy - H / 2 - 16, 18, H + 32, gr(x - 9, 0, x + 9, 0, "#ffb36a", "#d0763a", "#8a4a1a"), 8)
      if (s.i) {
        const f = s.i > 0 ? -1 : 1
        for (let k = 0; k < 5; k++) {
          const t = (zaman * abs(s.i) * 0.15 + k / 5) % 1
          C(x, cy - f * (-H / 2 + t * H) * 1, 5, K.ac)
        }
        ok(x + 30, cy - f * 40, x + 30, cy + f * 40, K.sar, 6, "i")
      }
      const F = this.FF(s)
      if (abs(F) > 0.001) ok(x, cy, x - Math.sign(F) * (40 + min(160, abs(F) * 70)), cy, K.kir, 11, "F")
      E(
        "F = " + N(abs(F), 2) + " N " + (F > 0 ? "← sola" : F < 0 ? "sağa →" : ""),
        450,
        cy + H / 2 + 44,
        "#ffd24a",
        K.ink,
        20,
      )
      T(s.B > 0 ? "⊗ alan sayfadan içeri" : s.B < 0 ? "⊙ alan sayfadan dışarı" : "alan yok", 90, 36)
      T("Sağ el: parmaklar B, başparmak i, avuç içi F", 810, 36, { a: "right", s: 15 })
    },
    gor: [
      yapT(
        "Anahtarı kapat ve çubuğun gittiği yönü sağ el kuralıyla doğrula.",
        (s) => s.go && abs(s.x) > 0.5,
        {},
        2,
        "go",
      ),
      yapT("Yalnızca bir niceliğin işaretini değiştirerek kuvvetin yönünü çevir.", (s) => s.B * s.i < 0, {
        i: -4,
      }),
      olcT("Dört farklı akımda kuvveti kaydet.", "i", [2, 4, 6, 10]),
      yapT("Meydan okuma: hem alanı hem akımı ters çevir. Kuvvetin yönü ne oldu?", (s) => s.B < 0 && s.i < 0, {
        B: -0.5,
        i: -4,
      }),
    ],
    son: "Alana dik duran tele, hem akıma hem alana dik bir kuvvet etki eder. Kuvvet; alan, akım ve tel boyuyla doğru orantılıdır. Akım ya da alandan biri ters çevrilirse kuvvetin yönü döner, ikisi birden çevrilirse değişmez.",
    fm: "F = B · i · l  (dik durumda)",
    an: [
      [
        "F-i grafiğinin eğimi 0,1 N/A ve tel boyu 20 cm. Alan kaç T’dır?",
        ["0,5", "2", "0,02", "5"],
        "Eğim = B·l → B = 0,1/0,2.",
      ],
      [
        "Hoparlörün diyaframı neden ileri geri titreşir?",
        [
          "Bobindeki akımın yönü sürekli değiştiği için",
          "Mıknatıs döndüğü için",
          "Hava onu ittiği için",
          "Bobin ısındığı için",
        ],
        "Yön değiştiren akım, yön değiştiren kuvvet doğurur.",
      ],
    ],
    gun: "Kulaklık, elektrikli tren motoru ve gemiler için denenen manyetik itki aynı kuvveti kullanır.",
  })

  SIM("motor", {
    g,
    u,
    k: "FİZ.11.2.9",
    ad: "Kendi motorunu yap",
    bg: "koyu",
    bag: "Drone’un pervanesi, elektrikli süpürge, elektrikli otomobil: hepsinin kalbinde dönen bir çerçeve var. Komütatörü çıkarırsan motor neden dönmek yerine titriyor?",
    soru: "Çerçevenin sürekli aynı yönde dönmesini sağlayan parça hangisidir?",
    tah: [
      "Doğru akım motorunda komütatör (yarık halka) ne yapar?",
      [
        "Her yarım turda çerçevedeki akımın yönünü değiştirir",
        "Akımı artırır",
        "Mıknatısı döndürür",
        "Bobini soğutur",
      ],
      "Böylece dönme etkisi hep aynı yönde kalır.",
    ],
    v: () => ({ i: 3, B: 0.4, N: 50, k: 1, a: 0.5, w: 0, n: 0 }),
    ui: [
      ["s", "i", "Akım", -6, 6, 1, "A"],
      ["s", "B", "Manyetik alan", 0.1, 1, 0.1, "T"],
      ["s", "N", "Sarım sayısı", 10, 100, 10, ""],
      [
        "c",
        "k",
        "Komütatör",
        [
          [1, "Var"],
          [0, "Yok (düz halka)"],
        ],
      ],
    ],
    tk: (s) => {
      const A = 0.0025,
        y = +s.k ? Math.sign(cos(s.a)) || 1 : 1
      return s.N * s.i * s.B * A * cos(s.a) * y
    },
    ol: {
      i: ["Akım", "A", (s) => s.i, 0],
      B: ["Alan", "T", (s) => s.B, 1],
      N: ["Sarım", "", (s) => s.N, 0],
      w: ["Dönme hızı", "devir/dk", (s) => (abs(s.w) * 60) / TAU, 0],
      to: ["En büyük dönme etkisi", "mN·m", (s) => s.N * abs(s.i) * s.B * 2.5, 0],
    },
    gr: ["i", "w"],
    step(s, dt) {
      for (let j = 0; j < 8; j++) {
        const d = dt / 8
        s.w += (this.tk(s) * 900 - s.w * 1.6) * d
        s.a += s.w * d
      }
    },
    draw(s) {
      const cx = 400,
        cy = 235
      R(60, 120, 150, 230, K.kir, 12)
      R(590, 120, 150, 230, K.mav, 12)
      T("N", 135, 235, { a: "center", s: 54, b: 1 })
      T("S", 665, 235, { a: "center", s: 54, b: 1 })
      for (let i = 0; i < 7; i++) ok(218, 142 + i * 31, 582, 142 + i * 31, "#8fa2ff66", 1.5 + s.B * 2)
      const c = cos(s.a),
        d = sin(s.a),
        w = 125,
        h = 100,
        y = +s.k ? Math.sign(cos(s.a)) || 1 : 1,
        ic = Math.sign(s.i) * y
      const X1 = cx - w * d * 0 - w * c * -1 * 0
      const xa = cx + w * sin(s.a + PI / 2) * 0.98,
        xb = cx - w * sin(s.a + PI / 2) * 0.98,
        k1 = 1 + 0.16 * d,
        k2 = 1 - 0.16 * d
      Pg(
        [
          [xa, cy - h * k1],
          [xa, cy + h * k1],
          [xb, cy + h * k2],
          [xb, cy - h * k2],
        ],
        "#d0763a33",
      )
      L(
        [
          [xa, cy + h * k1],
          [xa, cy - h * k1],
          [xb, cy - h * k2],
          [xb, cy + h * k2],
          [cx - 10, cy + h + 26],
        ],
        "#e08a4a",
        9,
      )
      L(
        [
          [xa, cy + h * k1],
          [cx + 10, cy + h + 26],
        ],
        "#e08a4a",
        9,
      )
      if (s.i) {
        const f = 26 + s.B * abs(s.i) * 14
        ok(xa, cy - ic * 25, xa, cy + ic * 35, K.sar, 5)
        ok(xb, cy + ic * 25, xb, cy - ic * 35, K.sar, 5)
        const F = Math.sign(ic)
        C(xa + 24, cy, 14, "#e8412a", "#fff", 2)
        C(xb - 24, cy, 14, "#e8412a", "#fff", 2)
        for (const [x, o] of [
          [xa + 24, F],
          [xb - 24, -F],
        ])
          if (o > 0) C(x, cy, 5, "#fff")
          else {
            L(
              [
                [x - 6, cy - 6],
                [x + 6, cy + 6],
              ],
              "#fff",
              3,
            )
            L(
              [
                [x + 6, cy - 6],
                [x - 6, cy + 6],
              ],
              "#fff",
              3,
            )
          }
      }
      const ky = cy + h + 48
      if (+s.k) {
        X.lineWidth = 12
        for (const [o, q] of [
          [0, "#ffd24a"],
          [PI, "#ffb02e"],
        ]) {
          X.strokeStyle = q
          X.beginPath()
          X.arc(cx, ky, 21, s.a + PI / 2 + o + 0.18, s.a + PI / 2 + o + PI - 0.18)
          X.stroke()
        }
      } else C(cx, ky, 21, null, "#ffd24a", 12)
      R(cx - 48, ky - 8, 18, 16, "#8a94b3", 3)
      R(cx + 30, ky - 8, 18, 16, "#8a94b3", 3)
      L(
        [
          [cx - 48, ky],
          [250, ky],
          [250, ky + 60],
          [330, ky + 60],
        ],
        "#e08a4a",
        5,
      )
      L(
        [
          [cx + 48, ky],
          [550, ky],
          [550, ky + 60],
          [430, ky + 60],
        ],
        "#e08a4a",
        5,
      )
      pil(345, ky + 44, 80, 32, N(abs(s.i), 0) + " A")
      E(+s.k ? "komütatör" : "düz halka", cx + 132, ky)
      dondur(820, 150, s.a, () => {
        for (let i = 0; i < 3; i++)
          dondur(0, 0, (i * TAU) / 3, () => {
            X.fillStyle = K.sar
            X.beginPath()
            X.ellipse(0, -34, 12, 34, 0.2, 0, TAU)
            X.fill()
          })
        C(0, 0, 9, "#fff")
      })
      E(N((abs(s.w) * 60) / TAU, 0) + " devir/dk", 818, 236, "#ffd24a", K.ink, 18)
      T("⊙ kuvvet sana doğru, ⊗ senden uzağa", BL + 20, 40, { s: 15 })
    },
    gor: [
      yapT("Motoru komütatörle hızlandır.", (s) => +s.k && (abs(s.w) * 60) / TAU > 100, { k: 1, i: 3 }, 4),
      yapT("Komütatörü çıkar: ne oluyor?", (s) => !+s.k && abs(s.w) < 3, { k: 0 }, 9),
      olcT("Komütatörü tak, dört farklı akımda kararlı dönme hızını kaydet.", "i", [1, 2, 4, 6], 5).with(2, () => {
        ayar("k", 1)
        SS.a = 0.6
        SS.w = 2
        for (const i of [1, 2, 4, 6]) {
          ayar("i", i)
          kos(5)
          kaydet()
        }
      }),
      yapT("Motoru ters yönde döndür.", (s) => s.w < -5, { k: 1, i: -5 }, 8),
    ],
    son: "Çerçevenin karşılıklı kenarlarındaki zıt akımlara zıt yönlü kuvvetler etki eder ve çerçeve döner. Komütatör her yarım turda akımı ters çevirdiği için dönme etkisi yön değiştirmez. Akım, alan ve sarım arttıkça motor güçlenir.",
    fm: "Dönme etkisi ∝ N · i · B · A",
    an: [
      [
        "Motorun dönme yönünü değiştirmek için hangisi yeterlidir?",
        [
          "Pilin kutuplarını ters bağlamak",
          "Hem pili hem mıknatısı ters çevirmek",
          "Sarımı artırmak",
          "Komütatörü çıkarmak",
        ],
        "İkisi birden çevrilirse yön aynı kalır.",
      ],
      [
        "Elektrikli araç yokuş aşağı inerken motoru ne olarak çalışır?",
        ["Jeneratör; bataryayı doldurur", "Isıtıcı", "Mıknatıs", "Pil"],
        "Dönen bobinde gerilim indüklenir.",
      ],
    ],
    gun: "Yerli elektrikli otomobillerin motorları aynı ilkeyle, elektronik komütasyonla çalışır.",
  })

  SIM("aki", {
    g,
    u,
    k: "FİZ.11.2.10",
    ad: "Manyetik akı: çemberden geçen çizgiler",
    bg: "koyu",
    bag: "Yağmurda bir çemberi yatay tutarsan içinden çok damla geçer, dik tutarsan hiç geçmez. Manyetik alan çizgilerinde de durum aynı.",
    soru: "Bir yüzeyden geçen alan çizgisi sayısı nelere bağlıdır?",
    tah: [
      "Yüzey alan çizgilerine paralel tutulursa manyetik akı ne olur?",
      ["Sıfır", "En büyük", "Yarısı", "Değişmez"],
      "Hiçbir çizgi yüzeyi delip geçmez.",
    ],
    v: () => ({ B: 0.4, r: 15, q: 40 }),
    ui: [
      ["s", "B", "Manyetik alan", 0.1, 1, 0.1, "T"],
      ["s", "r", "Halkanın yarıçapı", 5, 30, 5, "cm"],
      ["s", "q", "Yüzey normali ile alan arasındaki açı", 0, 180, 10, "°"],
    ],
    Fi: (s) => s.B * PI * (s.r / 100) ** 2 * cos(rad(s.q)),
    ol: {
      B: ["Alan", "T", (s) => s.B, 1],
      A: ["Yüzey alanı", "m²", (s) => PI * (s.r / 100) ** 2, 3],
      q: ["Açı", "°", (s) => s.q, 0],
      F: ["Akı", "mWb", (s) => SID.aki.Fi(s) * 1000, 1],
    },
    gr: ["A", "F"],
    draw(s) {
      const cx = 330,
        cy = 250,
        r = s.r * 6,
        a = rad(s.q),
        n = 3 + round(s.B * 14),
        c = cos(a)
      let g_ = 0
      const L1 = []
      for (let i = 0; i < n; i++) L1.push(cy - 200 + (400 * (i + 0.5)) / n)
      for (const y of L1) {
        const ic = abs(y - cy) < r * abs(c) - 1
        if (ic) g_++
        L(
          [
            [60, y],
            [620, y],
          ],
          ic ? K.sar : "#8fa2ff77",
          ic ? 4 : 2,
        )
        Pg(
          [
            [620, y - 7],
            [634, y],
            [620, y + 7],
          ],
          ic ? K.sar : "#8fa2ff",
        )
      }
      dondur(cx, cy, -a, () => {
        X.strokeStyle = "#ff5a3c"
        X.lineWidth = 9
        X.beginPath()
        X.ellipse(0, 0, r * 0.18, r, 0, 0, TAU)
        X.stroke()
        X.fillStyle = "#ff5a3c33"
        X.fill()
        ok(0, 0, 110, 0, "#6fffb0", 6, "n")
      })
      X.strokeStyle = "#fff"
      X.lineWidth = 3
      X.beginPath()
      X.arc(cx, cy, 54, -a, 0)
      X.stroke()
      E(s.q + "°", cx + 84 * cos(a / 2), cy - 84 * sin(a / 2))
      cubuk(690, 90, 180, 320, [["|akı| mWb", abs(this.Fi(s) * 1000), K.sar]], 290)
      E("Halkadan geçen çizgi: " + g_, 330, 484, "#ffd24a")
    },
    gor: [
      olcT("Beş farklı açıda akıyı kaydet.", "q", [0, 30, 60, 90, 150]),
      yapT("Akıyı sıfırla, alanı sıfırlamadan.", (s) => s.q == 90, { q: 90 }),
      yapT("Meydan okuma: akıyı 62,8 mWb yap.", (s) => abs(SID.aki.Fi(s) * 1000 - 62.8) < 0.6, {
        B: 0.5,
        r: 20,
        q: 0,
      }),
    ],
    son: "Manyetik akı, alan ve yüzeyle doğru orantılıdır; yüzeyin yönüne kosinüsle bağlıdır. Yüzey normali alana paralelken en büyük, dikken sıfırdır. İşaret, çizgilerin yüzeye hangi taraftan girdiğini gösterir.",
    fm: "Φ = B · A · cosθ",
    an: [
      ["Yarıçap iki katına çıkarılırsa akı kaç katına çıkar?", ["4", "2", "8", "√2"], "A = πr²."],
      [
        "Bir halkada akıyı değiştirmenin yolu değildir?",
        [
          "Halkayı düzgün alanda kendine paralel ötelemek",
          "Halkayı döndürmek",
          "Alanı güçlendirmek",
          "Halkayı büzmek",
        ],
        "Düzgün alanda öteleme B, A ve θ’yı değiştirmez.",
      ],
    ],
    gun: "Kablosuz şarjda telefonun bobinini şarj aletine ortalamak, yakalanan akıyı büyütür.",
  })

  const akiM = (s, x) => {
    const r = 0.55
    return (s.N * s.B * r ** 3) / (r * r + x * x) ** 1.5
  }
  SIM("induksiyon", {
    g,
    u,
    k: "FİZ.11.2.11",
    ad: "Mıknatısı salla, ışığı yak",
    bg: "lab",
    bag: "Pilsiz el feneri: sallıyorsun, yanıyor. Faraday 1831’de aynı sırrı buldu. Mıknatısı bobinin içinden sürükle. Dur, hızlan, ters çevir ve iğneyi izle.",
    soru: "Bobinde akım oluşması için mıknatısın orada durması yeter mi?",
    tah: [
      "Mıknatıs bobinin içinde hareketsiz dururken lamba yanar mı?",
      ["Hayır, akı değişmiyor", "Evet, alan var", "Evet, ama soluk", "Mıknatıs güçlüyse"],
      "İndüksiyon için akının değişmesi gerekir.",
    ],
    v: () => ({ N: 200, B: 1, x: -3, e: 0, ps: 1, ot: 0, om: 4, t: 0, mx: 0, h: [[0, 0]] }),
    rk: ["x"],
    ui: [
      ["b", "ot", "Otomatik salla / durdur"],
      ["s", "om", "Sallama hızı", 1, 10, 1, "rad/s"],
      ["s", "N", "Sarım sayısı", 50, 400, 50, ""],
      ["s", "B", "Mıknatısın gücü", 0.5, 2, 0.5, ""],
      ["b", "cv", "Mıknatısı ters çevir"],
    ],
    act: {
      ot: (s) => {
        s.ot = !s.ot
        s.f0 = 0
        s.mx = 0
      },
      cv: (s) => (s.ps = -s.ps),
    },
    ch: (s) => (s.mx = 0),
    ol: {
      N: ["Sarım sayısı", "", (s) => s.N, 0],
      om: ["Sallama hızı", "rad/s", (s) => s.om, 0],
      e: ["Anlık gerilim", "V", (s) => s.e, 2],
      m: ["En büyük gerilim", "V", (s) => s.mx, 2],
    },
    gr: ["N", "m"],
    step(s, dt) {
      if (!dt) return
      if (s.ot) {
        s.f0 += s.om * dt
        s.x = -2.2 * cos(s.f0)
      }
      const F = akiM(s, s.x) * s.ps * 0.012
      if (s.F0 != null) {
        const e = -(F - s.F0) / dt
        s.e += (clamp(e, -60, 60) - s.e) * 0.5
        if (abs(s.e) < 0.003) s.e = 0
        s.mx = max(s.mx, abs(s.e))
      }
      s.F0 = F
      s.t += dt
      iz(s, s.t, s.e)
      if (s.h.length > 400) s.h.shift()
    },
    draw(s) {
      const cx = 300,
        cy = 180,
        q = 62,
        n = 8 + round(s.N / 40),
        W = 120
      for (let i = 0; i < n; i++) {
        const x = cx - W / 2 + (i * W) / (n - 1)
        X.strokeStyle = "#8a4a1a"
        X.lineWidth = 5
        X.beginPath()
        X.ellipse(x, cy, 13, 60, 0, PI / 2, PI * 1.5)
        X.stroke()
      }
      const mx = cx + s.x * q
      mikn(mx, cy, 0, s.ps)
      if (!s.ot) tutamak(mx, cy - 46, 9)
      for (let i = 0; i < n; i++) {
        const x = cx - W / 2 + (i * W) / (n - 1)
        X.strokeStyle = "#e08a4a"
        X.lineWidth = 5
        X.beginPath()
        X.ellipse(x, cy, 13, 60, 0, -PI / 2, PI / 2)
        X.stroke()
      }
      L(
        [
          [cx - W / 2, cy + 60],
          [cx - W / 2, cy + 140],
          [cx - 40, cy + 140],
        ],
        "#e08a4a",
        5,
      )
      L(
        [
          [cx + W / 2, cy + 60],
          [cx + W / 2, cy + 140],
          [cx + 40, cy + 140],
        ],
        "#e08a4a",
        5,
      )
      ampul(cx, cy + 160, abs(s.e) / 4, 26)
      const gx = 680,
        gy = 150
      C(gx, gy, 92, "#fff", "#26305a", 7)
      for (let i = -5; i <= 5; i++) {
        const a = -PI / 2 + i * 0.22
        L(
          [
            [gx + cos(a) * 70, gy + sin(a) * 70],
            [gx + cos(a) * 80, gy + sin(a) * 80],
          ],
          K.ink,
          2,
        )
      }
      const a = -PI / 2 + clamp(s.e / 8, -1.15, 1.15)
      L(
        [
          [gx, gy + 14],
          [gx + cos(a) * 70, gy + sin(a) * 70],
        ],
        K.kir,
        5,
      )
      C(gx, gy + 14, 9, K.ink)
      T("0", gx, gy - 56, { a: "center", s: 14 })
      T(N(s.e, 1) + " V", gx, gy + 46, { a: "center", b: 1, s: 20 })
      plot(480, 262, 390, 160, [ser(s, 1, K.kir)], {
        xl: "süre (s)",
        yl: "indüksiyon gerilimi (V)",
        x0: max(0, s.t - 6),
        x1: max(6, s.t),
        y0: -8,
        y1: 8,
      })
      if (!s.ot) E("Mıknatısı sürükle", cx, 66, "#ffd24a")
    },
    drag(s, x, y, f) {
      if (f != "u" && y < 300) {
        s.ot = 0
        s.x = clamp((x - 300) / 62, -3.6, 3.6)
      }
    },
    gor: [
      [
        "Mıknatısı bobine sok, içeride durdur. Gerilim sıfıra dönüyor mu?",
        (s) => s.mx > 0.5 && abs(s.x) < 0.7 && abs(s.e) < 0.05,
        (s) => {
          for (let i = 0; i < 60; i++) {
            s.x = -3 + i * 0.05
            SID.induksiyon.step(s, 1 / 60)
          }
          kos(1)
        },
      ],
      yapT(
        "Otomatik sallamayı aç, kutbu ters çevir ve iğnenin yönünü karşılaştır.",
        (s) => s.ot && s.ps < 0,
        {},
        2,
        ["ot", "cv"],
      ),
      [
        "Dört farklı sarım sayısında en büyük gerilimi kaydet (otomatik sallama açıkken).",
        (s, Q) => new Set(Q.filter((r) => r.m > 0.3).map((r) => r.N)).size >= 4,
        (s) => {
          s.ot = 1
          for (const n of [100, 200, 300, 400]) {
            ayar("N", n)
            kos(4)
            kaydet()
          }
        },
      ],
      yapT("Meydan okuma: en büyük gerilimi 12 V’un üstüne çıkar.", (s) => s.mx > 12, { N: 400, B: 2, om: 8 }, 4),
    ],
    son: "Bobinden geçen manyetik akı değiştikçe gerilim indüklenir. Gerilim, akının değişim hızı ve sarım sayısıyla doğru orantılıdır. Mıknatıs girerken ve çıkarken yön terslenir; oluşan akım, kendini doğuran değişime karşı koyar.",
    fm: "ε = −N · ΔΦ / Δt",
    an: [
      [
        "Bakır borunun içinden bırakılan mıknatıs neden çok yavaş düşer?",
        [
          "Boruda oluşan indüksiyon akımları düşüşe karşı koyar",
          "Bakır mıknatısı çeker",
          "Hava sıkışır",
          "Mıknatıs ısınır",
        ],
        "Lenz Yasası: etki, nedenine karşı koyar.",
      ],
      [
        "Bir halkada akı-zaman grafiği yatay doğru ise gerilim nedir?",
        ["Sıfır", "En büyük", "Sabit ve sıfırdan farklı", "Artıyor"],
        "Gerilim grafiğin eğimiyle ilgilidir.",
      ],
    ],
    gun: "İndüksiyon ocağı, tencerenin tabanında akım oluşturur; ocağın camı bu yüzden az ısınır.",
  })

  SIM("jenerator", {
    g,
    u,
    k: "FİZ.11.2.12",
    ad: "Barajdan prize: alternatif akım",
    bg: "koyu",
    bag: "Prizdeki elektrik saniyede 100 kez yön değiştiriyor ama sen bunu fark etmiyorsun. Türbinin çevirdiği bobini yavaşlatıp o dalgalanmayı gözünle göreceksin.",
    soru: "Dönen bobinde gerilim neden sinüs biçiminde değişir?",
    tah: [
      "Türkiye’de şebeke geriliminin frekansı kaç Hz’dir?",
      ["50", "60", "100", "220"],
      "Saniyede 50 tam salınım, 100 yön değişimi.",
    ],
    v: () => ({ f: 0.5, B: 0.4, N: 100, a: 0, t: 0, h: [[0, 0, 0]] }),
    ui: [
      ["s", "f", "Dönme frekansı", 0.2, 3, 0.1, "Hz"],
      ["s", "B", "Manyetik alan", 0.1, 1, 0.1, "T"],
      ["s", "N", "Sarım sayısı", 50, 300, 50, ""],
    ],
    em: (s) => s.N * s.B * 0.02 * TAU * s.f,
    ol: {
      f: ["Frekans", "Hz", (s) => s.f, 1],
      Tp: ["Periyot", "s", (s) => 1 / s.f],
      e: ["En büyük gerilim", "V", (s) => SID.jenerator.em(s), 2],
      ee: ["Etkin gerilim", "V", (s) => SID.jenerator.em(s) / sqrt(2), 2],
    },
    gr: ["f", "e"],
    step(s, dt) {
      s.a += TAU * s.f * dt
      s.t += dt
      iz(s, s.t, this.em(s) * sin(s.a), cos(s.a))
      while (s.h[0] && s.h[0][0] < s.t - 5) s.h.shift()
    },
    draw(s) {
      const cx = 230,
        cy = 210
      R(40, 110, 86, 200, K.kir, 12)
      R(334, 110, 86, 200, K.mav, 12)
      T("N", 83, 210, { a: "center", b: 1, s: 42 })
      T("S", 377, 210, { a: "center", b: 1, s: 42 })
      for (let i = 0; i < 6; i++)
        L(
          [
            [128, 132 + i * 32],
            [332, 132 + i * 32],
          ],
          "#8fa2ff66",
          2,
        )
      const c = cos(s.a),
        d = sin(s.a),
        w = 80
      L(
        [
          [cx - w * d, cy - w * c * 0.9],
          [cx + w * d, cy + w * c * 0.9],
        ],
        "#e08a4a",
        13,
      )
      C(cx - w * d, cy - w * c * 0.9, 15, "#ffb36a", "#8a4a1a", 3)
      C(cx + w * d, cy + w * c * 0.9, 15, "#ffb36a", "#8a4a1a", 3)
      C(cx, cy, 9, "#fff")
      ok(cx, cy, cx + c * 58, cy - d * 58, "#6fffb0", 5, "n")
      E("Uçtan bakış: bobin dönüyor", cx, 80)
      const e = this.em(s) * sin(s.a)
      ampul(cx, GY + 10, (e / 6) ** 2, 26)
      E("lamba", cx + 66, GY - 8)
      const m = max(1, this.em(s))
      plot(450, 40, 425, 200, [{ p: s.h.map((q) => [q[0], q[1]]), c: K.kir, n: "gerilim (V)", u: 1 }], {
        xl: "süre (s)",
        x0: max(0, s.t - 5),
        x1: max(5, s.t),
        y0: -m,
        y1: m,
      })
      plot(450, 256, 425, 170, [{ p: s.h.map((q) => [q[0], q[2]]), c: K.yes, n: "akı (bağıl)", u: 1 }], {
        xl: "süre (s)",
        x0: max(0, s.t - 5),
        x1: max(5, s.t),
        y0: -1.1,
        y1: 1.1,
      })
    },
    gor: [
      yapT("Akı sıfırken gerilim nasıl? İki grafiği en az 4 s izle.", (s) => s.t > 4, {}, 4.2),
      olcT("Dört farklı frekansta en büyük gerilimi kaydet.", "f", [0.5, 1, 2, 3]),
      yapT(
        "Meydan okuma: periyodu 0,5 s, en büyük gerilimi 10 V’tan büyük yap.",
        (s) => s.f == 2 && SID.jenerator.em(s) > 10,
        { f: 2, B: 0.6, N: 200 },
      ),
    ],
    son: "Bobin döndükçe akı kosinüs, gerilim sinüs biçiminde değişir. Akı sıfırken değişim hızı en büyüktür, gerilim o anda tepe yapar. Dönme hızı artınca hem frekans hem en büyük gerilim artar. Etkin gerilim en büyük değerin √2’ye bölümüdür.",
    fm: "ε = N·B·A·ω·sin(ωt)",
    an: [
      [
        "Etkin değeri 220 V olan şebekenin en büyük gerilimi yaklaşık kaç V’tur?",
        ["311", "220", "156", "440"],
        "220·√2 ≈ 311.",
      ],
      [
        "Barajda türbin yavaşlarsa şebeke için asıl sorun ne olur?",
        [
          "Frekans 50 Hz’den sapar, bütün aletler etkilenir",
          "Akım doğru akıma döner",
          "Direnç sıfırlanır",
          "Mıknatıslar yok olur",
        ],
        "Frekans dönme hızına bağlıdır; şebekede sıkı denetlenir.",
      ],
    ],
    gun: "Bisiklet dinamosu hızlandıkça farın parlaması bu grafiğin küçük bir örneğidir.",
  })

  SIM("trafo", {
    g,
    u,
    k: "FİZ.11.2.13",
    ad: "Keban’dan İstanbul’a: transformatör",
    bg: "gok",
    bag: "Barajda üretilen elektrik neden yüz binlerce volta yükseltilip sonra evinde 220 V’a indiriliyor? Hattın gerilimini sen seç, yolda ne kadar enerjinin ısı olarak kaybolduğunu gör.",
    soru: "Aynı gücü yüksek gerilimle taşımak kaybı neden azaltır?",
    tah: [
      "Transformatör pille (doğru akımla) çalışır mı?",
      ["Hayır, akı değişmez", "Evet", "Yalnızca yükselticiyse", "Yalnızca büyük pille"],
      "Sabit akım değişen akı oluşturmaz.",
    ],
    v: () => ({ Np: 200, Ns: 800, V: 10, P: 10 }),
    ui: [
      ["s", "Np", "Giriş sarımı", 100, 1000, 100, ""],
      ["s", "Ns", "Çıkış sarımı", 100, 4000, 100, ""],
      ["s", "P", "Taşınan güç", 5, 30, 5, "MW"],
      ["s", "V", "Santralin gerilimi", 5, 20, 1, "kV"],
    ],
    hs(s) {
      const V = (s.V * s.Ns) / s.Np,
        I = (s.P * 1000) / V,
        K_ = (I * I * 10) / 1e6
      return { V, I, K: K_, y: min(100, (K_ / s.P) * 100) }
    },
    ol: {
      o: ["Sarım oranı", "", (s) => s.Ns / s.Np, 2],
      V: ["Hat gerilimi", "kV", (s) => SID.trafo.hs(s).V, 0],
      I: ["Hat akımı", "A", (s) => SID.trafo.hs(s).I, 0],
      K: ["Isıya giden güç", "MW", (s) => SID.trafo.hs(s).K, 3],
      y: ["Kayıp", "%", (s) => SID.trafo.hs(s).y, 1],
    },
    gr: ["V", "y"],
    draw(s) {
      const h = this.hs(s)
      Pg(
        [
          [BL, GY - 150],
          [110, GY - 150],
          [150, GY],
          [BL, GY],
        ],
        "#c9ced9",
      )
      X.fillStyle = "#2f8fe8"
      X.fillRect(BL, GY - 140, 56 - BL, 30)
      for (let i = 0; i < 8; i++) {
        const f = (zaman * 1.1 + i / 8) % 1
        C(60 + f * 82 + (i % 3) * 4, GY - 130 + f * 126, 5 + f * 3, "#dff1ff")
      }
      const tx = 230,
        ty = GY - 120
      X.strokeStyle = "#5b688f"
      X.lineWidth = 20
      X.strokeRect(tx - 52, ty - 20, 104, 110)
      const a = round(s.Np / 80) + 2,
        b = min(26, round(s.Ns / 110) + 2)
      for (let i = 0; i < a; i++)
        L(
          [
            [tx - 68, ty - 8 + (i * 86) / a],
            [tx - 36, ty - 4 + (i * 86) / a],
          ],
          K.kir,
          min(6, 60 / a),
        )
      for (let i = 0; i < b; i++)
        L(
          [
            [tx + 36, ty - 8 + (i * 86) / b],
            [tx + 68, ty - 4 + (i * 86) / b],
          ],
          K.mav,
          min(6, 60 / b),
        )
      E(N(s.V, 0) + " kV", tx - 60, ty - 48, "#e8412a", "#fff")
      E(N(h.V, 0) + " kV", tx + 62, ty - 48, "#1f4fe0", "#fff")
      const c = mix("#26305a", "#ff3b1a", clamp(h.y / 30, 0, 1))
      for (const x of [400, 560, 720]) {
        L(
          [
            [x - 26, GY],
            [x, GY - 190],
            [x + 26, GY],
          ],
          "#5b688f",
          5,
        )
        L(
          [
            [x - 44, GY - 150],
            [x + 44, GY - 150],
          ],
          "#5b688f",
          5,
        )
        L(
          [
            [x - 20, GY - 60],
            [x + 17, GY - 90],
          ],
          "#5b688f",
          3,
        )
      }
      for (const d of [-40, 40]) {
        const p = [[tx + 70, ty + 10]]
        for (const [x0, x1] of [
          [400, 560],
          [560, 720],
          [720, 870],
        ])
          for (let i = 0; i <= 8; i++) {
            const t = i / 8
            p.push([lerp(x0, x1, t) + d, GY - 148 + sin(PI * t) * 22])
          }
        L(p, c, 3.5)
      }
      if (h.y > 3)
        for (let i = 0; i < 12; i++) {
          const f = (zaman * 0.8 + i / 12) % 1
          L(
            [
              [380 + i * 42, GY - 160 - f * 30],
              [386 + i * 42, GY - 172 - f * 30],
            ],
            alfa("#ff3b1a", (1 - f) * min(1, h.y / 20)),
            4,
          )
        }
      for (let i = 0; i < 3; i++) {
        const x = 776 + i * 40,
          k = h.y < 30
        R(x, GY - 46, 34, 46, "#d8a274")
        Pg(
          [
            [x - 5, GY - 46],
            [x + 17, GY - 68],
            [x + 39, GY - 46],
          ],
          K.kir,
        )
        R(x + 10, GY - 32, 14, 14, k ? "#ffe27a" : "#26305a")
      }
      R(300, 30, 560, 120, "#fffffff2", 12)
      T("Hattaki akım", 322, 54, { c: K.ink })
      T(N(h.I, 0) + " A", 322, 92, { b: 1, s: 30, c: K.mav })
      T("Yolda ısıya giden", 510, 54, { c: K.ink })
      T("%" + N(h.y, 1), 510, 92, { b: 1, s: 30, c: h.y > 10 ? K.kir : K.yes })
      T(
        h.y < 1
          ? "Kentin ışıkları tam parlak."
          : h.y >= 100
            ? "Bu gerilimle güç taşınamaz."
            : "Teller ısınıyor, enerji havaya karışıyor.",
        322,
        130,
        { s: 15, c: K.ink },
      )
    },
    gor: [
      yapT("Sarımları eşitle (oran 1). Kaybı oku.", (s) => s.Np == s.Ns, { Np: 200, Ns: 200 }),
      olcT("Beş farklı çıkış sarımında kaydet. Veri’de 1/V²’yi dene.", "Ns", [400, 800, 1600, 2400, 4000]).with(
        1,
        (s, Q) => new Set(Q.map((r) => N(r.V, 0))).size >= 5,
      ),
      yapT("Meydan okuma: 30 MW’ı %1’den az kayıpla taşı.", (s) => s.P == 30 && SID.trafo.hs(s).y < 1, {
        P: 30,
        Np: 100,
        Ns: 4000,
      }),
    ],
    son: "Transformatörde gerilimler sarım sayılarıyla orantılıdır; ideal durumda güç korunur, gerilim yükselince akım düşer. Hat kaybı akımın karesiyle orantılı olduğundan yüksek gerilim kaybı çok azaltır. (Hat direnci 10 Ω alınmıştır.)",
    fm: "Vₚ/Vₛ = Nₚ/Nₛ = Iₛ/Iₚ,  P_kayıp = I²·R",
    an: [
      [
        "Hat gerilimi 10 katına çıkarılırsa aynı güçte kayıp ne olur?",
        ["100’de 1’ine iner", "10’da 1’ine iner", "10 katına çıkar", "Değişmez"],
        "Akım 10’da 1, karesi 100’de 1.",
      ],
      [
        "Transformatörün çekirdeği neden ince, birbirinden yalıtılmış levhalardan yapılır?",
        [
          "Çekirdekte oluşan indüksiyon akımlarını ve ısınmayı azaltmak için",
          "Hafif olması için",
          "Akımı doğrultmak için",
          "Ses çıkarmak için",
        ],
        "Girdap akımları küçülür, kayıp azalır.",
      ],
    ],
    gun: "Türkiye’de iletim hatları 154 kV ve 400 kV’tur; mahalledeki trafo bunu kademeyle 220/380 V’a indirir.",
  })

  u = "Optik"
  SIM("aydin", {
    g,
    u,
    k: "FİZ.11.3.1",
    ad: "Sahne ışıkçısı",
    bg: "koyu",
    bag: "Okul tiyatrosunda ışık masası sende. Oyuncunun yüzünde 200 lüks olmalı: az olursa görünmüyor, çok olursa makyaj parlıyor. Lambayı seç, uzaklaştır, eğ.",
    soru: "Yüzeydeki aydınlanma neden uzaklıkla bu kadar hızlı düşer?",
    tah: [
      "Lamba 1 m’den 2 m’ye uzaklaştırılırsa dik aydınlanma ne olur?",
      ["Dörtte birine iner", "Yarıya iner", "Değişmez", "Sekizde birine iner"],
      "Aynı ışık dört kat büyük yüzeye yayılır.",
    ],
    v: () => ({ I: 300, d: 2, q: 0 }),
    ui: [
      ["s", "I", "Işık şiddeti", 100, 1000, 100, "cd"],
      ["s", "d", "Uzaklık", 1, 5, 0.5, "m"],
      ["s", "q", "Işının yüzey normaliyle açısı", 0, 80, 10, "°"],
    ],
    EE: (s) => (s.I * cos(rad(s.q))) / s.d ** 2,
    ol: {
      I: ["Işık şiddeti", "cd", (s) => s.I, 0],
      fi: ["Toplam ışık akısı", "lm", (s) => 4 * PI * s.I, 0],
      d: ["Uzaklık", "m", (s) => s.d, 1],
      q: ["Açı", "°", (s) => s.q, 0],
      E: ["Aydınlanma", "lx", (s) => SID.aydin.EE(s), 0],
    },
    gr: ["d", "E"],
    draw(s) {
      const E_ = this.EE(s),
        px = 700,
        py = 270,
        a = rad(s.q),
        x = px - s.d * 118,
        y = py
      const hx = 90
      X.fillStyle = gr(
        x,
        0,
        px,
        0,
        alfa("#ffe27a", min(0.8, s.I / 900 + 0.1)),
        alfa("#ffe27a", min(0.7, E_ / 900)),
      )
      X.beginPath()
      X.moveTo(x + 14, y)
      X.lineTo(px - sin(a) * hx * 0 + sin(a) * hx, py - cos(a) * hx)
      X.lineTo(px - sin(a) * hx, py + cos(a) * hx)
      X.fill()
      dondur(px, py, a, () => {
        R(0, -hx, 20, hx * 2, "#8a4a8f", 4)
        R(-3, -hx, 6, hx * 2, mix("#1c2768", "#fff8d8", clamp(sqrt(E_ / 500), 0, 1)), 2)
        ok(0, 0, -90, 0, "#6fffb0", 4, "n")
      })
      X.save()
      X.translate(x, y)
      R(-46, -24, 52, 48, "#5b688f", 9)
      Pg(
        [
          [4, -24],
          [24, -36],
          [24, 36],
          [4, 24],
        ],
        "#8a94b3",
      )
      C(22, 0, 30, rg(22, 0, 30, "#fff", "#ffe27a00"))
      R(-26, 24, 8, GY - y - 24, "#5b688f")
      R(-54, GY - y - 6, 64, 8, "#5b688f", 3)
      X.restore()
      insan(px + 70, GY + 4, 190, mix("#241a4a", "#e8412a", clamp(sqrt(E_ / 400), 0, 1)), { y: -1 })
      L(
        [
          [x + 20, GY + 30],
          [px, GY + 30],
        ],
        "#fff",
        2,
      )
      E(N(s.d, 1) + " m", (x + px) / 2, GY + 30)
      R(40, 40, 250, 92, "#fff", 12)
      T("Aydınlanma", 60, 64, { c: K.ink })
      T(N(E_, 0) + " lx", 60, 102, { s: 34, b: 1, c: abs(E_ - 200) <= 15 ? K.yes : K.kir })
      E(
        abs(E_ - 200) <= 15 ? "Sahne hazır!" : E_ < 200 ? "Oyuncu karanlıkta" : "Fazla parlak",
        420,
        62,
        abs(E_ - 200) <= 15 ? "#0f8f5a" : "#ffd24a",
        abs(E_ - 200) <= 15 ? "#fff" : K.ink,
        18,
      )
    },
    gor: [
      olcT(
        "Lambayı ve açıyı sabit tut, beş farklı uzaklıkta kaydet. Veri’de 1/d²’yi seç.",
        "d",
        [1, 1.5, 2, 3, 5],
      ),
      olcT("Uzaklığı sabit tut, üç farklı açıda kaydet.", "q", [0, 40, 60]),
      yapT(
        "Meydan okuma: lamba en az 2 m uzakta ve en az 30° eğikken 200 lüks (±15) sağla.",
        (s) => s.d >= 2 && s.q >= 30 && abs(SID.aydin.EE(s) - 200) <= 15,
        { d: 2, q: 60, I: 1600 },
      ).with(2, (s) => {
        for (let I = 100; I <= 1000; I += 100)
          for (let d = 2; d <= 5; d += 0.5)
            for (let q = 30; q <= 80; q += 10)
              if (abs((I * cos(rad(q))) / d / d - 200) <= 15) {
                ayar("I", I)
                ayar("d", d)
                ayar("q", q)
                return
              }
      }),
    ],
    son: "Işık şiddeti kaynağın bir yöndeki gücünü (kandela), ışık akısı yayılan toplam ışığı (lümen), aydınlanma birim yüzeye düşen akıyı (lüks) anlatır. Aydınlanma uzaklığın karesiyle ters, geliş açısının kosinüsüyle doğru orantılıdır.",
    fm: "E = I·cosθ / d²,  Φ = 4π·I",
    an: [
      [
        "Kış aylarında Güneş ışığının yeri daha az aydınlatmasının (ve ısıtmasının) temel nedeni nedir?",
        [
          "Işınların yüzeye daha eğik gelmesi",
          "Dünya’nın Güneş’ten uzaklaşması",
          "Güneş’in soğuması",
          "Gecenin karanlık olması",
        ],
        "Kosinüs çarpanı küçülür.",
      ],
      [
        "Çalışma masasını daha verimli aydınlatmak için hangisi en az enerji harcar?",
        [
          "Aynı lambayı yaklaştırmak",
          "Lambanın gücünü iki katına çıkarmak",
          "Tavana ikinci lamba takmak",
          "Lambayı eğmek",
        ],
        "Yarı uzaklık, aydınlanmayı dört katına çıkarır.",
      ],
    ],
    gun: "Kitap okumak için yaklaşık 300-500 lüks önerilir; dolunay yalnızca 0,3 lüks kadar aydınlatır.",
  })

  SIM("duzayna", {
    g,
    u,
    k: "FİZ.11.3.2",
    ad: "Aynadaki ikizin",
    bg: "koyu",
    bag: "Mağazadaki boy aynasının ne kadar uzun olması gerekir? Aynadan uzaklaşınca daha çoğunu görür müsün? İddiaya girmeden önce ışınları izle.",
    soru: "Düzlem aynada görüntü nerede ve nasıl oluşur?",
    tah: [
      "Boyu 180 cm olan kişinin kendini tümüyle görmesi için aynanın en az boyu kaç cm olmalı?",
      ["90", "180", "120", "60"],
      "Boyunun yarısı yeter; uzaklık fark etmez.",
    ],
    v: () => ({ x: 240, h: 180, b: 70, a: 60 }),
    ui: [
      ["s", "h", "Kişinin boyu", 120, 200, 10, "cm"],
      ["s", "b", "Aynanın boyu", 30, 200, 5, "cm"],
      ["s", "a", "Aynanın alt kenarı yerden", 0, 140, 5, "cm"],
    ],
    hs(s) {
      const g_ = s.h - 10,
        ust = s.a + s.b,
        gu = 2 * ust - g_,
        ga = 2 * s.a - g_
      return { g_, gu: min(s.h, gu), ga: max(0, ga), y: clamp((min(s.h, gu) - max(0, ga)) / s.h, 0, 1) }
    },
    ol: {
      d: ["Kişi-ayna uzaklığı", "cm", (s) => (500 - s.x) / 1.6, 0],
      D: ["Görüntü-ayna uzaklığı", "cm", (s) => (500 - s.x) / 1.6, 0],
      b: ["Aynanın boyu", "cm", (s) => s.b, 0],
      h: ["Kişinin boyu", "cm", (s) => s.h, 0],
      y: ["Görülen bölüm", "%", (s) => SID.duzayna.hs(s).y * 100, 0],
    },
    gr: ["d", "D"],
    draw(s) {
      const q = 1.6,
        yer = 430,
        mx = 500,
        X2 = 2 * mx - s.x,
        h = this.hs(s),
        Y = (c) => yer - c * q
      R(BL, yer, BR - BL, BB - yer, "#26337a")
      R(mx, BT, BR - mx, yer - BT, "#ffffff0d")
      insan(s.x, yer, s.h * q, K.kir, { y: 1 })
      X.globalAlpha = 0.55
      insan(X2, yer, s.h * q, K.kir, { y: -1 })
      X.globalAlpha = 1
      R(mx, Y(s.a + s.b), 12, s.b * q, gr(mx, 0, mx + 12, 0, "#dff1ff", "#8fb6e0"), 3)
      const e = [s.x + 6, Y(h.g_)]
      for (const [c, k] of [
        [h.gu, K.sar],
        [h.ga, "#6fffb0"],
      ]) {
        if (h.y <= 0) break
        const m = (h.g_ + c) / 2
        L(
          [
            [s.x + 6, Y(c)],
            [mx, Y(m)],
          ],
          k,
          3.5,
        )
        ok(mx, Y(m), ...e, k, 3.5)
        L(
          [
            [mx, Y(m)],
            [X2, Y(c)],
          ],
          k,
          2,
          [6, 6],
        )
      }
      if (h.y < 1) {
        X.fillStyle = "#0d1233aa"
        if (h.ga > 0) X.fillRect(X2 - 46, Y(h.ga), 92, h.ga * q)
        if (h.gu < s.h) X.fillRect(X2 - 46, Y(s.h) - 4, 92, (s.h - h.gu) * q + 4)
      }
      tutamak(s.x, yer + 18, 10)
      E("cisim", s.x, yer + 52)
      E("görüntü (sanal)", X2, yer + 52)
      const c = N((mx - s.x) / q, 0) + " cm"
      E(c, (s.x + mx) / 2, yer + 22, "#ffd24a")
      E(c, (X2 + mx) / 2, yer + 22, "#ffd24a")
      E(
        "Kendinin %" + N(h.y * 100, 0) + "’ini görüyorsun",
        450,
        34,
        h.y >= 0.999 ? "#0f8f5a" : "#e8412a",
        "#fff",
        19,
      )
    },
    drag(s, x, y, f) {
      if (f != "u") s.x = clamp(x, 70, 440)
    },
    gor: [
      [
        "Kişiyi sürükleyerek dört farklı uzaklıkta ölçüm kaydet.",
        (s, Q) => new Set(Q.map((r) => N(r.d, 0))).size >= 4,
        (s) => {
          for (const x of [100, 200, 300, 400]) {
            s.x = x
            kaydet()
          }
        },
      ],
      yapT(
        "Aynanın yalnızca konumunu değiştirerek görülen bölümü %60’ın altına düşür.",
        (s) => SID.duzayna.hs(s).y < 0.6,
        { a: 140 },
      ),
      yapT(
        "Meydan okuma: 180 cm’lik kişinin kendini tümüyle gördüğü en kısa aynayı as.",
        (s) => s.h == 180 && s.b <= 90 && SID.duzayna.hs(s).y >= 0.999,
        { h: 180, b: 90, a: 85 },
      ),
    ],
    son: "Düzlem aynada görüntü sanaldır, düzdür, cisimle aynı boydadır ve aynanın arkasında eşit uzaklıktadır. Kendini tümüyle görmek için boyunun yarısı kadar, doğru yükseklikte asılmış ayna yeter; uzaklaşmak bunu değiştirmez.",
    fm: "gelme açısı = yansıma açısı,  d_c = d_g",
    an: [
      [
        "Aynaya 1 m/s ile yaklaşan kişi, görüntüsüne hangi süratle yaklaşır?",
        ["2 m/s", "1 m/s", "0,5 m/s", "0"],
        "Görüntü de aynaya 1 m/s ile yaklaşır.",
      ],
      [
        "Ambulansın önünde yazının ters yazılmasının nedeni nedir?",
        [
          "Öndeki sürücünün dikiz aynasında düz okunması",
          "Uzaktan okunması",
          "Işığı daha iyi yansıtması",
          "Estetik",
        ],
        "Düzlem ayna ön-arka yönünü çevirdiği için yazı ters görünür.",
      ],
    ],
    gun: "Periskop, kuaförde ense gösteren çift ayna ve bale salonları düzlem aynadan yararlanır.",
  })

  const goz = (x, y) => {
    X.fillStyle = "#fff"
    X.beginPath()
    X.ellipse(x, y, 20, 12, 0, 0, TAU)
    X.fill()
    C(x - 4, y, 7, K.mav)
    C(x - 5, y, 3, "#000")
  }
  const okC = (x, y0, h, c, o = 1) => {
    X.globalAlpha = o
    ok(x, y0, x, y0 - h, c, 8)
    X.globalAlpha = 1
  }
  // ince mercek ve küresel ayna ortak çizimi
  const gorunt = (s, ay) => {
    const f = s.f * (s.t == "c" ? -1 : 1),
      d = s.d
    if (abs(d - f) < 0.01) return { f, di: Infinity, m: Infinity }
    const di = 1 / (1 / f - 1 / d)
    return { f, di, m: -di / d }
  }
  const isinlar = (s, ay) => {
    const q = 5,
      cx = ay ? 600 : 450,
      cy = 250,
      G_ = gorunt(s),
      h = s.h * 4,
      ox = cx - s.d * q,
      yy = cy - h,
      F = G_.f * q,
      sg = ay ? -1 : 1
    X.save()
    L(
      [
        [BL, cy],
        [BR, cy],
      ],
      "#ffffff88",
      2,
      [10, 6],
    )
    const nk = ay
      ? [
          [-F, "F"],
          [-2 * F, "M"],
        ]
      : [
          [F, "F′"],
          [-F, "F"],
          [2 * F, "2F′"],
          [-2 * F, "2F"],
        ]
    for (const [x, t] of nk) {
      C(cx + x, cy, 5, K.sar)
      T(t, cx + x, cy + 20, { a: "center", c: K.sar, b: 1 })
    }
    // 1: eksene paralel, 2: merkezden (mercek) / tepeden (ayna)
    const uz = (x, y, e, b) => [x + b, y + e * b],
      B = 1200
    const e1 = (-(0 - h) / F) * 1 * -1
    const isn = (y1, eg, c) => {
      ok(ox, yy, lerp(ox, cx, 0.55), lerp(yy, y1, 0.55), c, 3)
      L(
        [
          [ox, yy],
          [cx, y1],
        ],
        c,
        3,
      )
      L(
        [
          [cx, y1],
          [cx + sg * B, y1 + eg * B],
        ],
        c,
        3,
      )
      if (G_.di < 0)
        L(
          [
            [cx, y1],
            [cx - sg * B, y1 - eg * B],
          ],
          alfa(c, 0.6),
          2,
          [6, 6],
        )
    }
    isn(yy, h / F, K.sar)
    isn(cy, h / (s.d * q), "#6fffb0")
    if ((!ay && abs(s.d - G_.f) > 0.5) || (ay && abs(s.d - G_.f) > 0.5)) {
      const k = cy - -1 * 0 - (h * (G_.f * q)) / (G_.f * q - s.d * q)
      if (abs(k - cy) < 190) isn(k, 0, K.pem)
    }
    okC(ox, cy, h, "#ff5a3c")
    tutamak(ox, cy + 4, 9)
    E("cisim", ox, cy + 44)
    if (isFinite(G_.di) && abs(G_.di) < 260) {
      const ix = cx + sg * G_.di * q,
        hi = h * G_.m
      okC(ix, cy, hi, K.ac, G_.di < 0 ? 0.6 : 1)
      if (ix > BL && ix < BR)
        E(G_.di < 0 ? "sanal görüntü" : "gerçek görüntü", ix, cy + (hi < 0 ? -26 : 44) + 0, K.ac)
    }
    X.restore()
    return G_
  }
  const gorYaz = (G_) =>
    !isFinite(G_.di)
      ? "Görüntü sonsuzda"
      : (G_.di > 0 ? "Gerçek, ters" : "Sanal, düz") +
        (abs(abs(G_.m) - 1) < 0.03 ? ", eşit boy" : abs(G_.m) > 1 ? ", büyük" : ", küçük")
  const olO = {
    d: ["Cisim uzaklığı", "cm", (s) => s.d, 0],
    f: ["Odak uzaklığı", "cm", (s) => s.f * (s.t == "c" ? -1 : 1), 0],
    di: ["Görüntü uzaklığı", "cm", (s) => gorunt(s).di, 1],
    m: ["Büyütme", "", (s) => gorunt(s).m, 2],
  }
  SIM("kureayna", {
    g,
    u,
    k: "FİZ.11.3.3, 11.3.4",
    ad: "Kaşığın iki yüzü: küresel aynalar",
    bg: "koyu",
    bag: "Kaşığın iç yüzünde baş aşağı, dış yüzünde minik ve düz görünüyorsun. Kaşığı gözüne iyice yaklaştırınca iç yüzdeki görüntü bir anda düzeliyor. O sınır neresi?",
    soru: "Çukur aynada görüntü hangi noktada ters-düz değişir?",
    tah: [
      "Araçların yan aynalarında neden tümsek ayna kullanılır?",
      ["Görüş alanı geniş olduğu için", "Görüntüyü büyüttüğü için", "Ters gösterdiği için", "Ucuz olduğu için"],
      "Görüntü küçülür ama daha geniş alan görünür.",
    ],
    v: () => ({ t: "k", f: 20, d: 60, h: 14 }),
    ui: [
      [
        "c",
        "t",
        "Ayna",
        [
          ["k", "Çukur"],
          ["c", "Tümsek"],
        ],
      ],
      ["s", "f", "Odak uzaklığı", 10, 40, 5, "cm"],
      ["s", "d", "Cismin uzaklığı", 5, 110, 1, "cm"],
    ],
    ol: olO,
    gr: ["d", "di"],
    draw(s) {
      const G_ = isinlar(s, 1),
        b = s.t == "k" ? 1 : -1
      X.strokeStyle = "#dff1ff"
      X.lineWidth = 10
      X.beginPath()
      for (let i = -20; i <= 20; i++) {
        const y = i * 8.5,
          x = 600 - (b * y * y) / (s.f * 22)
        i == -20 ? X.moveTo(x, 250 + y) : X.lineTo(x, 250 + y)
      }
      X.stroke()
      E(gorYaz(G_), 450, 34, "#ffd24a", K.ink, 19)
      T("Cismi sürükle", BL + 20, BB - 20, { s: 15 })
    },
    drag(s, x, y, f) {
      if (f != "u") s.d = clamp(round((600 - x) / 5), 5, 110)
    },
    gor: [
      yapT("Çukur aynada cismi odağın içine getir: görüntü ne oldu?", (s) => s.t == "k" && s.d < s.f, {
        t: "k",
        f: 20,
        d: 10,
      }),
      yapT("Görüntünün cisimle aynı boyda olduğu yeri bul.", (s) => s.t == "k" && abs(s.d - 2 * s.f) < 1, {
        d: 40,
      }),
      olcT(
        "Çukur aynada odağın dışında beş farklı uzaklık kaydet. Veri’de iki eksende de 1/x’i seç.",
        "d",
        [25, 30, 40, 60, 100],
      ),
      yapT("Tümsek aynaya geç: görüntü hiç ters oluyor mu?", (s) => s.t == "c", { t: "c" }),
    ],
    son: "Çukur aynada cisim odağın dışındaysa görüntü gerçek ve ters, odağın içindeyse sanal, düz ve büyüktür. Merkezde görüntü cisimle aynı boydadır. Tümsek ayna her zaman sanal, düz ve küçük görüntü verir.",
    fm: "1/f = 1/d_c + 1/d_g,  f = R/2",
    an: [
      [
        "1/d_g - 1/d_c grafiği eğimi −1 olan bir doğru çıkıyor. Düşey ekseni kestiği nokta neyi verir?",
        ["1/f", "f", "2f", "R"],
        "1/d_g = 1/f − 1/d_c.",
      ],
      [
        "Diş hekimi dişi büyük ve düz görmek için aynayı nasıl kullanır?",
        [
          "Çukur aynayı dişe odak uzaklığından yakın tutar",
          "Tümsek aynayı uzak tutar",
          "Çukur aynayı merkeze koyar",
          "Düzlem aynayı eğer",
        ],
        "d < f iken sanal, düz, büyük görüntü.",
      ],
    ],
    gun: "Güneş fırını, el feneri reflektörü ve teleskopların ana aynası çukurdur.",
  })

  const OR = { hv: ["Hava", 1], su: ["Su", 1.33], cm: ["Cam", 1.5], el: ["Elmas", 2.42] }
  SIM("kirilma", {
    g,
    u,
    k: "FİZ.11.3.5",
    ad: "Işığın viraja girişi",
    bg: "koyu",
    bag: "Yarısı suda duran kaşık kırık görünüyor. Elmas ise ışığı içine hapsedip parıldıyor. İkisinin sırrı aynı: ışık ortam değiştirirken yavaşlıyor ya da hızlanıyor.",
    soru: "Işık hangi durumda ikinci ortama hiç geçemez?",
    tah: [
      "Havadan suya eğik giren ışın hangi yöne kırılır?",
      ["Normale yaklaşır", "Normalden uzaklaşır", "Doğrultusu değişmez", "Geri döner"],
      "Su daha kırıcıdır, ışık orada yavaşlar.",
    ],
    v: () => ({ a: "hv", b: "su", q: 40 }),
    ui: [
      ["c", "a", "Üst ortam (ışın buradan gelir)", Object.entries(OR).map(([k, v]) => [k, v[0]])],
      ["c", "b", "Alt ortam", Object.entries(OR).map(([k, v]) => [k, v[0]])],
      ["s", "q", "Gelme açısı", 0, 89, 1, "°"],
    ],
    r: (s) => {
      const v = (OR[s.a][1] * sin(rad(s.q))) / OR[s.b][1]
      return v <= 1 ? deg(asin(v)) : null
    },
    ol: {
      q: ["Gelme açısı", "°", (s) => s.q, 0],
      r: ["Kırılma açısı", "°", (s) => SID.kirilma.r(s), 1],
      s1: ["sin(gelme)", "", (s) => sin(rad(s.q)), 3],
      s2: [
        "sin(kırılma)",
        "",
        (s) => {
          const r = SID.kirilma.r(s)
          return r == null ? null : sin(rad(r))
        },
        3,
      ],
      sn: ["Sınır açısı", "°", (s) => (OR[s.a][1] > OR[s.b][1] ? deg(asin(OR[s.b][1] / OR[s.a][1])) : null), 1],
    },
    gz: "n",
    gr: ["s2", "s1"],
    draw(s) {
      const cx = 400,
        cy = 260,
        n1 = OR[s.a][1],
        n2 = OR[s.b][1],
        a = rad(s.q),
        r = this.r(s),
        l = 250,
        cl = (n) => alfa("#5fb0ff", 0.06 + (n - 1) * 0.36)
      R(BL, BT, BR - BL, cy - BT, cl(n1))
      R(BL, cy, BR - BL, BB - cy, G_(s, "n") ? "#8b3fc455" : cl(n2))
      L(
        [
          [BL, cy],
          [BR, cy],
        ],
        "#fff",
        3,
      )
      L(
        [
          [cx, cy - 230],
          [cx, cy + 230],
        ],
        "#ffffffaa",
        2,
        [8, 7],
      )
      const x1 = cx - sin(a) * l,
        y1 = cy - cos(a) * l,
        c = "#ff4a3c"
      const Rf =
        r == null
          ? 1
          : (() => {
              const b = rad(r)
              const p = ((n1 * cos(a) - n2 * cos(b)) / (n1 * cos(a) + n2 * cos(b))) ** 2,
                q = ((n1 * cos(b) - n2 * cos(a)) / (n1 * cos(b) + n2 * cos(a))) ** 2
              return (p + q) / 2
            })()
      for (const [w, o] of [
        [16, 0.18],
        [9, 0.35],
        [4, 1],
      ]) {
        L(
          [
            [x1, y1],
            [cx, cy],
          ],
          alfa(c, o),
          w,
        )
        L(
          [
            [cx, cy],
            [cx + sin(a) * l, cy - cos(a) * l],
          ],
          alfa(c, o * max(0.12, Rf)),
          w,
        )
        if (r != null) {
          const b = rad(r)
          L(
            [
              [cx, cy],
              [cx + sin(b) * l, cy + cos(b) * l],
            ],
            alfa(c, o * max(0.1, 1 - Rf)),
            w,
          )
        }
      }
      dondur(x1, y1, PI / 2 - a, () => {
        R(-64, -15, 64, 30, "#c8d2ea", 6)
        R(-50, -15, 8, 30, K.kir)
      })
      tutamak(x1, y1, 8)
      X.strokeStyle = K.sar
      X.lineWidth = 4
      X.beginPath()
      X.arc(cx, cy, 70, -PI / 2 - a, -PI / 2)
      X.stroke()
      E(s.q + "°", cx - sin(a / 2) * 98, cy - cos(a / 2) * 98, "#ffd24a")
      if (r != null) {
        X.strokeStyle = "#6fffb0"
        X.beginPath()
        X.arc(cx, cy, 70, PI / 2 - rad(r), PI / 2)
        X.stroke()
        E(N(r, 1) + "°", cx + sin(rad(r / 2)) * 100, cy + cos(rad(r / 2)) * 100, "#6fffb0")
      }
      T(OR[s.a][0] + "  n = " + N(n1, 2), 650, cy - 34, { b: 1, s: 18 })
      T(G_(s, "n") ? "Bilinmeyen sıvı  n = ?" : OR[s.b][0] + "  n = " + N(n2, 2), 650, cy + 36, { b: 1, s: 18 })
      if (r == null) E("Tam yansıma! Alt ortama ışık geçmez.", 400, 34, "#e8412a", "#fff", 20)
    },
    drag(s, x, y, f) {
      if (f != "u" && y < 262) s.q = clamp(round(deg(atan2(400 - x, 260 - y))), 0, 89)
    },
    gor: [
      olcT("Havadan suya beş farklı açıda kaydet. Sinüslerin grafiğini çiz.", "q", [10, 25, 40, 55, 70]),
      yapT("Camdan havaya geç ve tam yansımayı bul.", (s) => SID.kirilma.r(s) == null, {
        a: "cm",
        b: "hv",
        q: 50,
      }),
      yapT(
        "Meydan okuma: sudan havaya sınır açısını 1° duyarlıkla yakala (ışık henüz geçerken).",
        (s) => s.a == "su" && s.b == "hv" && s.q == 48,
        { a: "su", b: "hv", q: 48 },
      ),
    ],
    son: "Gelme ve kırılma açılarının sinüsleri oranı sabittir ve ortamların kırıcılık indislerinden gelir. Işık daha kırıcı ortama girerken normale yaklaşır. Çok kırıcı ortamdan az kırıcıya, sınır açısından büyük açıyla gelirse tümüyle geri yansır.",
    fm: "n₁·sinθ₁ = n₂·sinθ₂,  sinθ_sınır = n₂/n₁",
    an: [
      [
        "sinθ₁-sinθ₂ grafiğinin eğimi 1,5 ise ve ışık havadan geliyorsa ne bulunur?",
        [
          "Alt ortamın kırıcılık indisi 1,5’tir",
          "Işığın sürati 1,5 katına çıkmıştır",
          "Sınır açısı 1,5°’dir",
          "Alt ortam havadır",
        ],
        "n₂/n₁ = eğim.",
      ],
      [
        "Elmasın bu kadar parlamasının en önemli nedeni nedir?",
        [
          "Sınır açısının küçük (≈24°) olması nedeniyle ışığın içeride defalarca tam yansıması",
          "Işık üretmesi",
          "Renksiz olması",
          "Yüzeyinin düz olması",
        ],
        "sinθ = 1/2,42.",
      ],
    ],
    gun: "Çölde ve sıcak asfaltta görülen serap, farklı sıcaklıktaki hava katmanlarında ışığın kıvrılmasıdır.",
  })

  SIM("derinlik", {
    g,
    u,
    k: "FİZ.11.3.6",
    ad: "Zıpkıncının yanılgısı",
    bg: "gok",
    bag: "Balıkçı, balığı gördüğü yere zıpkın atıyor ve hep ıskalıyor. Havuz da olduğundan sığ göründüğü için her yaz kazalar oluyor. Balık gerçekte nerede?",
    soru: "Görünür derinlik gerçek derinliğe ve kırıcılık indisine nasıl bağlıdır?",
    tah: [
      "Suya yukarıdan bakan biri balığı nerede görür?",
      ["Olduğundan yakında (sığda)", "Olduğundan derinde", "Tam yerinde", "Hiç göremez"],
      "Işın sudan havaya çıkarken normalden uzaklaşır.",
    ],
    v: () => ({ h: 120, n: "su", t: 0 }),
    ui: [
      ["s", "h", "Balığın gerçek derinliği", 40, 200, 10, "cm"],
      [
        "c",
        "n",
        "Sıvı",
        [
          ["su", "Su (1,33)"],
          ["ya", "Yağ (1,47)"],
          ["ck", "Karbon sülfür (1,63)"],
        ],
      ],
      ["b", "zp", "Zıpkını görünen yere at"],
    ],
    nn: { su: 1.33, ya: 1.47, ck: 1.63 },
    act: {
      zp: (s) => {
        s.zz = 1
        s.zt = 0
      },
    },
    ol: {
      h: ["Gerçek derinlik", "cm", (s) => s.h, 0],
      n: ["Kırıcılık indisi", "", (s) => SID.derinlik.nn[s.n], 2],
      g: ["Görünür derinlik", "cm", (s) => s.h / SID.derinlik.nn[s.n], 1],
      f: ["Yanılma", "cm", (s) => s.h - s.h / SID.derinlik.nn[s.n], 1],
    },
    gr: ["h", "g"],
    step(s, dt) {
      if (s.zz) s.zt = min(1, s.zt + dt * 1.5)
    },
    draw(s) {
      const y0 = 210,
        q = 1.45,
        x = 430,
        n = this.nn[s.n],
        h = s.h * q,
        g_ = h / n
      R(BL, y0, BR - BL, BB - y0, gr(0, y0, 0, BB, "#4fb4f0", "#0f4a9a"))
      R(BL, y0 + 300, BR - BL, BB - y0 - 300, "#d8b878")
      L(
        [...Array(60)].map((_, i) => [BL + (i * (BR - BL)) / 59, y0 + sin(i * 0.9 + zaman * 2) * 2.5]),
        "#fff",
        3,
      )
      Pg(
        [
          [330, y0 - 8],
          [530, y0 - 8],
          [505, y0 + 22],
          [355, y0 + 22],
        ],
        "#8a4a2a",
      )
      insan(430, y0 - 4, 130, K.mav, { kol: 1.2 })
      const bal = (y, o) => {
        X.globalAlpha = o
        const d = sin(zaman * 6) * 5
        X.fillStyle = K.tur
        X.beginPath()
        X.ellipse(x, y, 36, 17, 0, 0, TAU)
        X.fill()
        Pg(
          [
            [x - 30, y],
            [x - 58, y - 15 + d],
            [x - 58, y + 15 + d],
          ],
          K.tur,
        )
        C(x + 20, y - 4, 4, "#fff")
        C(x + 21, y - 4, 2, "#000")
        X.globalAlpha = 1
      }
      for (const e of [-1, 1]) {
        const a = 0.13 * e,
          b = asin(sin(a) * n) * 1,
          xy = x + Math.tan(a) * h
        L(
          [
            [x, y0 + h],
            [xy, y0],
          ],
          "#ffe27a",
          2.5,
        )
        L(
          [
            [xy, y0],
            [xy + Math.tan(b) * 170, y0 - 170],
          ],
          "#ffe27a",
          2.5,
        )
        L(
          [
            [xy, y0],
            [x, y0 + g_],
          ],
          "#ffffff99",
          2,
          [6, 5],
        )
      }
      bal(y0 + h, 1)
      bal(y0 + g_, 0.42)
      L(
        [
          [560, y0],
          [560, y0 + h],
        ],
        "#fff",
        2,
      )
      L(
        [
          [550, y0 + h],
          [570, y0 + h],
        ],
        "#fff",
        2,
      )
      E("gerçek " + s.h + " cm", 560, y0 + h - 16)
      L(
        [
          [740, y0],
          [740, y0 + g_],
        ],
        K.sar,
        3,
      )
      L(
        [
          [730, y0 + g_],
          [750, y0 + g_],
        ],
        K.sar,
        3,
      )
      E("görünen " + N(s.h / n, 0) + " cm", 740, y0 + g_ + 16, "#ffd24a")
      if (s.zz) {
        const yy = lerp(y0 - 120, y0 + g_, s.zt)
        L(
          [
            [x + 10, yy - 150],
            [x + 4, yy],
          ],
          K.ink,
          5,
        )
        Pg(
          [
            [x - 5, yy - 8],
            [x + 4, yy + 10],
            [x + 13, yy - 8],
          ],
          K.kir,
        )
        if (s.zt >= 1) E("Iska! Balık " + N(s.h - s.h / n, 0) + " cm daha aşağıda", 450, 60, "#e8412a", "#fff", 20)
      }
    },
    gor: [
      yapT("Zıpkını görünen yere at.", (s) => s.zz && s.zt >= 1, {}, 1, "zp"),
      olcT("Dört farklı derinlikte ölçüm kaydet, eğimi bul.", "h", [60, 100, 140, 200]),
      yapT("Meydan okuma: yanılma tam 50 cm olsun (±1).", (s) => abs(s.h - s.h / SID.derinlik.nn[s.n] - 50) <= 1, {
        h: 200,
        n: "su",
      }),
    ],
    son: "Dike yakın bakışta görünür derinlik, gerçek derinliğin kırıcılık indisine oranıdır. Görünür-gerçek derinlik grafiğinin eğimi 1/n’dir. Su yaklaşık dörtte bir oranında sığ görünür: suya atlamadan önce derinliği gözle değil, ölçerek öğren.",
    fm: "h′ = h · (n_hava / n_sıvı)",
    an: [
      [
        "Sudaki dalgıç, havadaki martıyı nerede görür?",
        ["Olduğundan uzakta", "Olduğundan yakında", "Tam yerinde", "Göremez"],
        "Bu kez ışık az kırıcıdan çok kırıcıya geçer.",
      ],
      [
        "Görünür-gerçek derinlik grafiğinin eğimi 0,75 ise sıvının kırıcılık indisi kaçtır?",
        ["1,33", "0,75", "1,75", "0,25"],
        "n = 1/eğim.",
      ],
    ],
    gun: "Havuz kenarındaki “derinlik 2 m” yazıları bu yanılgının yol açtığı kazaları önlemek içindir.",
  })

  SIM("fiber", {
    g,
    u,
    k: "FİZ.11.3.7",
    ad: "İnternet ışıkla gelir: fiber optik",
    bg: "koyu",
    bag: "Şu anda okuduğun sayfa, büyük olasılıkla saç teli inceliğindeki cam liflerden ışık olarak geçti. Işığı kablonun içinde tutmayı başarabilir misin?",
    soru: "Işık kıvrılan bir camın içinden neden dışarı kaçmaz?",
    tah: [
      "Fiber kablonun özü ile kılıfı için hangisi doğrudur?",
      ["Özün kırıcılık indisi daha büyüktür", "Kılıfınki daha büyüktür", "İkisi eşittir", "Kılıf metaldir"],
      "Tam yansıma için ışık çok kırıcıdan az kırıcıya gelmelidir.",
    ],
    v: () => ({ q: 20, n2: 1.4, t: 0 }),
    ui: [
      ["s", "q", "Uçtan giriş açısı", 0, 60, 1, "°"],
      ["s", "n2", "Kılıfın kırıcılık indisi", 1, 1.49, 0.01, ""],
    ],
    n1: 1.5,
    hs(s) {
      const a = asin(sin(rad(s.q)) / 1.5),
        i = 90 - deg(a),
        sn = deg(asin(s.n2 / 1.5))
      return { a, i, sn, ok: i > sn, mk: deg(asin(min(1, sqrt(2.25 - s.n2 ** 2)))) }
    },
    ol: {
      q: ["Giriş açısı", "°", (s) => s.q, 0],
      i: ["Yan yüzeye geliş açısı", "°", (s) => SID.fiber.hs(s).i, 1],
      sn: ["Sınır açısı", "°", (s) => SID.fiber.hs(s).sn, 1],
      mk: ["Kabul edilen en büyük giriş", "°", (s) => SID.fiber.hs(s).mk, 1],
      n2: ["Kılıf indisi", "", (s) => s.n2, 2],
    },
    gr: ["n2", "mk"],
    step(s, dt) {
      s.t += dt
    },
    draw(s) {
      const h = this.hs(s),
        x0 = 190,
        x1 = 880,
        cy = 230,
        r = 62
      R(x0, cy - r - 26, BR - x0, 2 * r + 52, "#3f5ad0")
      R(x0, cy - r, BR - x0, 2 * r, "#bfe3ff55")
      L(
        [
          [x0, cy - r],
          [BR, cy - r],
        ],
        "#fff",
        2,
      )
      L(
        [
          [x0, cy + r],
          [BR, cy + r],
        ],
        "#fff",
        2,
      )
      T("kılıf  n = " + N(s.n2, 2), 620, cy - r - 13, { s: 14 })
      T("öz  n = 1,50", 620, cy + r - 14, { s: 14 })
      const a = rad(s.q),
        p = [
          [x0 - 150 * cos(a), cy + 150 * sin(a)],
          [x0, cy],
        ]
      let x = x0,
        y = cy,
        e = -Math.tan(h.a)
      const kac = []
      let gu = 1
      const seg = []
      if (e)
        while (x < BR) {
          const ty = e < 0 ? cy - r : cy + r,
            dx = (ty - y) / e
          seg.push([[x, y], [x + dx, ty], gu])
          x += dx
          y = ty
          if (!h.ok) {
            const b = asin(min(1, (sin(rad(h.i)) * 1.5) / s.n2))
            kac.push([x, y, e < 0 ? -1 : 1, b, gu])
            gu *= 0.4
          }
          e = -e
          if (gu < 0.03 || seg.length > 40) break
        }
      else seg.push([[x0, cy], [BR, cy], 1])
      for (const [w, o] of [
        [12, 0.25],
        [4, 1],
      ]) {
        L(p, alfa("#ff4a3c", o), w)
        for (const [A, B, g_] of seg) L([A, B], alfa("#ff4a3c", o * g_), w)
        for (const [X_, Y_, yn, b, g_] of kac)
          L(
            [
              [X_, Y_],
              [X_ + sin(b) * 90, Y_ + yn * cos(b) * 90],
            ],
            alfa("#ff4a3c", o * g_ * 0.8),
            w,
          )
      }
      dondur(...p[0], -a, () => {
        R(-56, -14, 56, 28, "#c8d2ea", 6)
      })
      L(
        [
          [x0 - 160, cy],
          [x0, cy],
        ],
        "#ffffff88",
        2,
        [6, 6],
      )
      E(s.q + "°", x0 - 90, cy + (s.q > 12 ? -20 : -28), "#ffd24a")
      const ly = GY - 10
      insan(800, GY + 40, 110, K.mav, { y: -1 })
      const pk = h.ok ? 1 : 0
      R(700, GY - 40, 56, 70, "#26305a", 8)
      R(705, GY - 34, 46, 56, pk ? "#6fffb0" : "#3b4386", 4)
      T(pk ? "▶" : "×", 728, GY - 5, { a: "center", c: K.ink, b: 1, s: 24 })
      E(
        h.ok ? "Işık fiberde kaldı: bağlantı var" : "Işık kılıfa kaçıyor: bağlantı koptu",
        380,
        GY + 4,
        h.ok ? "#0f8f5a" : "#e8412a",
        "#fff",
        19,
      )
      T("Yan yüzeye geliş " + N(h.i, 1) + "°,  sınır açısı " + N(h.sn, 1) + "°", 380, GY + 48, { a: "center" })
      T("Işık bu camda saniyede 200 000 km yol alır.", 380, 40, { a: "center", s: 16 })
    },
    gor: [
      yapT("Giriş açısını, ışık kaçana kadar büyüt.", (s) => !SID.fiber.hs(s).ok, { q: 50 }),
      olcT("Dört farklı kılıf indisinde kabul edilen en büyük açıyı kaydet.", "n2", [1.2, 1.3, 1.4, 1.45]),
      yapT(
        "Meydan okuma: kılıf indisi 1,45 iken bağlantıyı koruyan en büyük giriş açısını bul.",
        (s) => s.n2 == 1.45 && SID.fiber.hs(s).ok && SID.fiber.hs(s).mk - s.q < 1,
        { n2: 1.45, q: 22 },
      ).with(2, (s) => {
        ayar("n2", 1.45)
        ayar("q", floor(SID.fiber.hs(s).mk))
      }),
    ],
    son: "Özün kırıcılık indisi kılıfınkinden büyüktür; yan yüzeye sınır açısından büyük açıyla gelen ışık her seferinde tam yansır. İndisler arasındaki fark büyüdükçe daha geniş açıyla giren ışık yakalanır.",
    fm: "sinθ_sınır = n_kılıf / n_öz",
    an: [
      [
        "Fiber kablonun bakıra üstünlüğü olmayan seçenek hangisidir?",
        [
          "Elektrik gücü taşıyabilmesi",
          "Elektromanyetik parazitten etkilenmemesi",
          "Çok yüksek veri hızı",
          "Kaybının az olması",
        ],
        "Fiber ışık taşır; aletleri beslemez.",
      ],
      [
        "Endoskopide görüntünün kıvrımlı bağırsaktan dışarı taşınabilmesi neye dayanır?",
        ["Lif demetlerindeki tam yansımaya", "Düzlem aynalara", "X ışınlarına", "Sesin yansımasına"],
        "Her lif görüntünün bir noktasını taşır.",
      ],
    ],
    gun: "Kıtaları bağlayan deniz altı kablolarının içinde yalnızca birkaç düzine fiber lif bulunur.",
  })

  const cauchy = (l) => 1.5046 + (4200 / l / l) * 1.6
  const pri = (A, i, n) => {
    const r1 = asin(sin(i) / n),
      r2 = A - r1,
      s_ = n * sin(r2)
    return { r1, r2, c: abs(s_) <= 1 ? asin(s_) : null }
  }
  SIM("prizma", {
    g,
    u,
    k: "FİZ.11.3.8",
    ad: "Newton’un gökkuşağı",
    bg: "koyu",
    bag: "Newton karanlık odada küçük bir delikten giren gün ışığını prizmadan geçirdi ve duvarda yedi renk gördü. “Prizma boyuyor” diyenlere karşı ikinci bir deney yaptı. Sen hangi tarafı tutuyorsun?",
    soru: "Prizma ışığı boyar mı, yoksa içinde zaten var olanı mı ayırır?",
    tah: [
      "Beyaz ışık prizmadan geçince en çok hangi renk sapar?",
      ["Mor", "Kırmızı", "Sarı", "Hepsi eşit"],
      "Camın kırıcılık indisi mor için en büyüktür.",
    ],
    v: () => ({ i: 50, A: 60, k: "t", l: 650 }),
    ui: [
      [
        "c",
        "k",
        "Işık",
        [
          ["b", "Beyaz"],
          ["t", "Tek renkli"],
        ],
      ],
      ["s", "l", "Dalga boyu (tek renkli)", 400, 700, 10, "nm"],
      ["s", "i", "Gelme açısı", 10, 80, 1, "°"],
      ["s", "A", "Prizmanın tepe açısı", 30, 90, 5, "°"],
    ],
    sp(s, l) {
      const p = pri(rad(s.A), rad(s.i), cauchy(l))
      return p.c == null ? null : s.i + deg(p.c) - s.A
    },
    ol: {
      i: ["Gelme açısı", "°", (s) => s.i, 0],
      l: ["Dalga boyu", "nm", (s) => (s.k == "t" ? s.l : null), 0],
      n: ["Kırıcılık indisi", "", (s) => (s.k == "t" ? cauchy(s.l) : null), 4],
      D: ["Sapma açısı", "°", (s) => SID.prizma.sp(s, s.k == "t" ? s.l : 580), 2],
      ay: [
        "Mor-kırmızı ayrılması",
        "°",
        (s) => {
          const a = SID.prizma.sp(s, 400),
            b = SID.prizma.sp(s, 700)
          return a == null || b == null ? null : a - b
        },
        2,
      ],
    },
    gr: ["i", "D"],
    draw(s) {
      const A = rad(s.A),
        tx = 360,
        ty = 90,
        Lk = 300 / max(cos(A / 2), 0.7),
        L_ = [tx - sin(A / 2) * Lk, ty + cos(A / 2) * Lk],
        R_ = [tx + sin(A / 2) * Lk, ty + cos(A / 2) * Lk]
      const g_ = 0.52,
        P = [lerp(tx, L_[0], g_), lerp(ty, L_[1], g_)],
        i = rad(s.i)
      const nx = -cos(A / 2),
        ny = -sin(A / 2)
      const tnx = -sin(A / 2),
        tny = cos(A / 2)
      const gir = [nx * cos(i) + tnx * sin(i), ny * cos(i) + tny * sin(i)]
      const bas = [P[0] + gir[0] * 300, P[1] + gir[1] * 300]
      Pg([[tx, ty], R_, L_], "#bfe3ff33", "#dff1ff", 4)
      for (const [w, o] of [
        [14, 0.2],
        [5, 1],
      ])
        L([bas, P], alfa(s.k == "b" ? "#ffffff" : renk(s.l), o), w)
      dondur(...bas, atan2(P[1] - bas[1], P[0] - bas[0]), () => R(-50, -15, 54, 30, "#c8d2ea", 6))
      const ls = s.k == "b" ? [...Array(31)].map((_, j) => 700 - j * 10) : [s.l]
      let tir = 0
      for (const l of ls) {
        const n = cauchy(580) + (cauchy(l) - cauchy(580)) * (s.k == "b" ? 3 : 1),
          p = pri(A, i, n)
        const d = [-nx * cos(p.r1) - tnx * sin(p.r1), -ny * cos(p.r1) - tny * sin(p.r1)]
        const ex = R_[0] - tx,
          ey = R_[1] - ty,
          det = d[0] * -ey + ex * d[1]
        const t = ((tx - P[0]) * -ey + ex * (ty - P[1])) / det,
          Q = [P[0] + d[0] * t, P[1] + d[1] * t]
        const u2 = ((Q[0] - tx) * ex + (Q[1] - ty) * ey) / (ex * ex + ey * ey)
        L([P, Q], alfa(renk(l), s.k == "b" ? 0.5 : 1), s.k == "b" ? 2.5 : 4)
        if (p.c == null || u2 > 1) {
          tir++
          continue
        }
        const mx = cos(A / 2),
          my = -sin(A / 2),
          tx2 = sin(A / 2),
          ty2 = cos(A / 2)
        const kk = l < 0 ? 0 : 1,
          e = [mx * cos(p.c) + tx2 * sin(p.c), my * cos(p.c) + ty2 * sin(p.c)]
        const uz = (BR - 14 - Q[0]) / max(0.05, e[0]),
          S = min(900, uz)
        L([Q, [Q[0] + e[0] * S, Q[1] + e[1] * S]], renk(l), s.k == "b" ? 6 : 5)
      }
      if (s.k == "b") T("Renklerin ayrılması 3 kat büyütülerek çizildi", 360, 512, { a: "center", s: 14 })
      R(BR - 14, BT, 14, BB - BT, "#ffffff33")
      E(
        tir == ls.length
          ? "Işık ikinci yüzeyde tam yansıdı"
          : s.k == "b"
            ? "Mor en çok, kırmızı en az saptı"
            : "Tek renk: ayrışma yok",
        450,
        34,
        "#ffd24a",
        K.ink,
        18,
      )
      E("sapma " + N(this.sp(s, s.k == "t" ? s.l : 580), 1) + "°", 360, 482)
    },
    gor: [
      yapT("Beyaz ışıkla gökkuşağını elde et.", (s) => s.k == "b" && SID.prizma.sp(s, 550) != null, {
        k: "b",
        i: 50,
        A: 60,
      }),
      yapT("Newton’un denetimi: tek renge geç. Prizma yeni renk üretiyor mu?", (s) => s.k == "t", { k: "t" }),
      olcT("Beş farklı gelme açısında sapmayı kaydet, en küçük sapmayı bul.", "i", [35, 42, 49, 60, 75]),
      yapT(
        "Meydan okuma: 45-90 gibi davran. Tepe açısını 90° yapıp ışığı ikinci yüzeyde tam yansıt.",
        (s) => s.A == 90 && SID.prizma.sp(s, 550) == null,
        { A: 90, i: 50 },
      ),
    ],
    son: "Beyaz ışık bütün renklerin karışımıdır. Camın kırıcılık indisi dalga boyuna göre biraz değiştiği için renkler farklı sapar ve ayrılır. Tam yansımalı prizmalar ise ışığı ayna gibi, daha az kayıpla döndürür.",
    fm: "n_mor > n_kırmızı  →  sapma_mor > sapma_kırmızı",
    an: [
      [
        "Birinci prizmanın ayırdığı renkler ters konmuş ikinci prizmadan geçirilirse ne olur?",
        ["Yeniden beyaz ışık elde edilir", "Renkler daha da ayrılır", "Işık söner", "Yalnızca yeşil kalır"],
        "Newton’un belirleyici deneyi budur.",
      ],
      [
        "Dürbünlerde ayna yerine tam yansımalı prizma kullanılmasının nedeni nedir?",
        [
          "Tam yansımada ışık kaybının çok az olması",
          "Prizmanın renk ayırması",
          "Prizmanın hafif olması",
          "Görüntüyü büyütmesi",
        ],
        "Sınır açısı aşıldığında ışığın neredeyse tümü yansır.",
      ],
    ],
    gun: "Gökkuşağında prizmanın işini milyonlarca su damlası yapar.",
  })

  SIM("mercek", {
    g,
    u,
    k: "FİZ.11.3.9, 11.3.10",
    ad: "Mercek tezgâhı: gözlükten teleskoba",
    bg: "koyu",
    bag: "Dedenin yakın gözlüğü güneş ışığını bir noktada toplayabiliyor, senin miyop gözlüğün toplayamıyor. İki gözlüğü tezgâha koy, farkı ışınlardan oku.",
    soru: "Görüntünün gerçek mi sanal mı olacağını ne belirler?",
    tah: [
      "Projeksiyon cihazı perdede büyük görüntü oluşturmak için cismi (filmi) nereye koyar?",
      ["F ile 2F arasına", "Tam F’ye", "2F’nin dışına", "F’nin içine"],
      "F-2F arasında görüntü gerçek, ters ve büyüktür.",
    ],
    v: () => ({ t: "k", f: 20, d: 35, h: 14 }),
    ui: [
      [
        "c",
        "t",
        "Mercek",
        [
          ["k", "İnce kenarlı (yakınsak)"],
          ["c", "Kalın kenarlı (ıraksak)"],
        ],
      ],
      ["s", "f", "Odak uzaklığı", 10, 40, 5, "cm"],
      ["s", "d", "Cismin uzaklığı", 5, 85, 1, "cm"],
    ],
    ol: olO,
    gr: ["d", "di"],
    draw(s) {
      const G_ = isinlar(s, 0),
        w = min(34, 520 / s.f)
      X.fillStyle = "#bfe3ff66"
      X.strokeStyle = "#dff1ff"
      X.lineWidth = 4
      X.beginPath()
      if (s.t == "k") {
        X.moveTo(450, 85)
        X.quadraticCurveTo(450 + w * 2, 250, 450, 415)
        X.quadraticCurveTo(450 - w * 2, 250, 450, 85)
      } else {
        X.moveTo(450 - w, 85)
        X.lineTo(450 + w, 85)
        X.quadraticCurveTo(450 - w * 0.6, 250, 450 + w, 415)
        X.lineTo(450 - w, 415)
        X.quadraticCurveTo(450 + w * 0.6, 250, 450 - w, 85)
      }
      X.fill()
      X.stroke()
      E(gorYaz(G_), 450, 34, "#ffd24a", K.ink, 19)
      T("Cismi sürükle", BL + 20, BB - 20, { s: 15 })
    },
    drag(s, x, y, f) {
      if (f != "u") s.d = clamp(round((450 - x) / 5), 5, 85)
    },
    gor: [
      yapT("Yakınsak merceği büyüteç gibi kullan.", (s) => s.t == "k" && s.d < s.f, { t: "k", f: 20, d: 12 }),
      yapT("Fotoğraf makinesi gibi: gerçek, ters ve küçük görüntü elde et.", (s) => s.t == "k" && s.d > 2 * s.f, {
        d: 60,
      }),
      olcT(
        "Odağın dışında beş farklı uzaklık kaydet. Veri’de iki eksende 1/x’i seç, kesim noktasından f’yi bul.",
        "d",
        [25, 30, 40, 55, 80],
      ),
      yapT("Iraksak mercekte cismi gezdir: görüntü hiç gerçek oluyor mu?", (s) => s.t == "c", { t: "c", d: 30 }),
      yapT("Meydan okuma: tam 3 kat büyük ve gerçek görüntü oluştur (±0,1).", (s) => abs(gorunt(s).m + 3) <= 0.1, {
        t: "k",
        f: 30,
        d: 40,
      }),
    ],
    son: "Yakınsak mercekte cisim odağın dışındaysa görüntü gerçek ve ters, odağın içindeyse sanal, düz ve büyüktür. Iraksak mercek her zaman sanal, düz ve küçük görüntü verir. Miyop için ıraksak, hipermetrop için yakınsak mercek kullanılır.",
    fm: "1/f = 1/d_c + 1/d_g,  m = −d_g/d_c",
    an: [
      [
        "Merceğin üst yarısı kartonla kapatılırsa perdedeki görüntü nasıl değişir?",
        [
          "Tamamı oluşur ama daha soluk olur",
          "Yalnızca alt yarısı oluşur",
          "Yalnızca üst yarısı oluşur",
          "Görüntü kaybolur",
        ],
        "Cismin her noktasından gelen ışınlar merceğin her bölgesinden geçer.",
      ],
      [
        "Yakınsak cam mercek suya konursa odak uzaklığı nasıl değişir?",
        ["Uzar", "Kısalır", "Değişmez", "Sıfır olur"],
        "Cam ile çevre arasındaki kırıcılık farkı azalır, ışık daha az kırılır.",
      ],
    ],
    gun: "Gözün, merceğinin eğriliğini değiştirerek uzağa ve yakına odaklanır; telefon kamerası ise merceği hareket ettirir.",
  })
}
