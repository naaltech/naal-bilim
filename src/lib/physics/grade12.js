import {
  BB,
  BL,
  BR,
  BT,
  C,
  Dalga,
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
  X,
  YL,
  abs,
  alfa,
  atan2,
  ayar,
  clamp,
  cos,
  cubuk,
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
  iz,
  kaydet,
  kos,
  kutu,
  lerp,
  max,
  metre,
  min,
  mix,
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
  ser,
  setInk,
  sin,
  siren,
  sqrt,
  tan,
  top_,
  tutamak,
  yapT,
  yay,
  yenile,
  zaman,
} from "./engine.js"

// 12. sınıf (2026-2027'de yürürlükteki 2018 programı)
{
  let g = 12,
    u = "Çembersel hareket"
  SIM("viraj", {
    g,
    u,
    k: "12.1.1",
    ad: "Viraj: kaç km/sa ile dönülür?",
    bg() {
      setInk("#fff")
      R(BL, BT, BR - BL, BB - BT, "#4b9a5c")
      for (let i = 0; i < 60; i++)
        C(BL + YL[i][0] * (BR - BL), BT + YL[i][1] * (BB - BT), 10 + YL[i][2] * 14, i % 2 ? "#3a8049" : "#5fb070")
    },
    bag: "Karayolları mühendisi yeni bir viraj tasarlıyor. Tabelaya kaç yazacak? Yağmurlu günde hız sınırı neden düşmeli? Virajı neden yana yatırıyorlar?",
    soru: "Arabayı virajda tutan kuvvet nereden gelir?",
    tah: [
      "Yatay virajda aracın kütlesi iki katına çıkarsa güvenli en büyük hız nasıl değişir?",
      ["Değişmez", "Yarıya iner", "√2 katına çıkar", "İki katına çıkar"],
      "Kütle sadeleşir: v² = μ·g·r.",
    ],
    v: () => ({ v: 50, r: 50, mu: 0.7, q: 0, p: 0, go: 0, k: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "Viraja gir"],
      ["s", "v", "Aracın hızı", 20, 140, 5, "km/sa"],
      ["s", "r", "Viraj yarıçapı", 20, 120, 10, "m"],
      ["s", "mu", "Sürtünme katsayısı", 0, 1, 0.1, ""],
      ["s", "q", "Yolun eğimi", 0, 30, 5, "°"],
    ],
    act: {
      go: (s) => {
        s.go = 1
        s.p = 0
        s.k = 0
      },
    },
    vm(s) {
      const t = tan(rad(s.q)),
        n = 9.8 * s.r * (s.mu + t),
        d = 1 - s.mu * t
      return d <= 0 ? 999 : sqrt(n / d) * 3.6
    },
    vk: (s) => sqrt(max(0, (9.8 * s.r * (tan(rad(s.q)) - s.mu)) / (1 + s.mu * tan(rad(s.q))))) * 3.6,
    ol: {
      r: ["Yarıçap", "m", (s) => s.r, 0],
      v: ["Hız", "km/sa", (s) => s.v, 0],
      a: ["Gereken merkezcil ivme", "m/s²", (s) => (s.v / 3.6) ** 2 / s.r, 1],
      vm: ["Güvenli en büyük hız", "km/sa", (s) => SID.viraj.vm(s), 0],
    },
    gr: ["r", "vm"],
    step(s, dt) {
      if (!s.go) return
      const w = (s.v / 3.6 / s.r) * 2.2
      if (s.p < PI * 0.95 && s.k < 130) {
        s.p += w * dt
        const to = s.mu ? 0.5 : 2.6,
          ds = s.v > this.vm(s) + to ? 1 : s.v < this.vk(s) - to ? -1 : 0
        if (ds && s.p > 0.25) s.k += dt * 90
        s.ds = ds
      } else s.bt = 1
    },
    draw(s) {
      const cx = 330,
        cy = 430,
        Rr = 190 + s.r * 1.1
      X.strokeStyle = "#434b63"
      X.lineWidth = 92
      X.beginPath()
      X.arc(cx, cy, Rr, PI, TAU)
      X.stroke()
      L(
        [
          [cx - Rr, cy],
          [cx - Rr, BB],
        ],
        "#434b63",
        92,
      )
      L(
        [
          [cx + Rr, cy],
          [cx + Rr, BB],
        ],
        "#434b63",
        92,
      )
      X.setLineDash([26, 22])
      X.strokeStyle = "#fff"
      X.lineWidth = 4
      X.beginPath()
      X.arc(cx, cy, Rr, PI, TAU)
      X.stroke()
      X.setLineDash([])
      const rr = Rr + (s.ds || 0) * s.k,
        a = PI + s.p,
        x = cx + cos(a) * rr,
        y = cy + sin(a) * rr
      dondur(x, y, a + PI / 2 + (s.k ? s.k * 0.012 * (s.ds || 0) : 0), () => {
        R(-32, -17, 64, 34, K.kir, 11)
        R(-8, -14, 24, 28, "#cfeaff", 5)
        R(-24, -13, 10, 26, "#cfeaff", 4)
        R(26, -14, 6, 8, K.sar)
        R(26, 6, 6, 8, K.sar)
      })
      const g_ = (s.v / 3.6) ** 2 / s.r
      if (!s.k) ok(x, y, x - cos(a) * (28 + g_ * 8), y - sin(a) * (28 + g_ * 8), K.sar, 7, "Fₘ")
      R(640, 30, 240, 170, "#fff", 12)
      T("Güvenli en büyük hız", 658, 56, { c: K.ink })
      T(this.vm(s) >= 999 ? "sınır yok" : N(this.vm(s), 0) + " km/sa", 658, 94, { s: 30, b: 1, c: K.yes })
      T("Senin hızın", 658, 134, { c: K.ink })
      T(N(s.v, 0) + " km/sa", 658, 170, { s: 28, b: 1, c: s.v > this.vm(s) ? K.kir : K.mav })
      R(640, 220, 240, 150, "#fff", 12)
      dondur(700, 340, -rad(s.q), () => {
        R(-50, 0, 200, 10, "#434b63")
        R(10, -38, 60, 28, K.kir, 7)
        C(20, -7, 7, K.ink)
        C(60, -7, 7, K.ink)
        ok(40, -24, 40, -104, K.yes, 5)
      })
      ok(740, 310, 740, 360, K.mav, 5)
      E("önden: eğim " + s.q + "°", 760, 240)
      if (s.k > 20) E(s.ds > 0 ? "Dışa savruldu!" : "İçe kaydı!", cx, cy - 40, "#e8412a", "#fff", 22)
      else if (s.p >= PI * 0.95) E("Güvenle döndü", cx, cy - 40, "#0f8f5a", "#fff", 22)
    },
    gor: [
      yapT("50 km/sa ile kuru yolda dön.", (s) => s.go && s.p >= PI * 0.95 && s.v == 50, { v: 50 }, 9, "go"),
      yapT(
        "Aynı virajda buzlanma (μ = 0,1) olsun, sonucu gör.",
        (s) => s.k > 30 && s.mu <= 0.1,
        { mu: 0.1 },
        6,
        "go",
      ),
      olcT("Beş farklı yarıçapta güvenli hızı kaydet. Veri’de √r’yi dene.", "r", [20, 40, 60, 80, 120]),
      yapT(
        "Meydan okuma: sürtünme sıfırken virajı güvenle dön.",
        (s) => s.go && s.mu == 0 && s.k < 1 && s.p >= PI * 0.95,
        { mu: 0, q: 30, r: 50, v: 60 },
        9,
        "go",
      ),
    ],
    son: "Yatay virajda merkezcil kuvveti statik sürtünme sağlar; güvenli hız yarıçapın ve sürtünme katsayısının kareköküyle artar, kütleye bağlı değildir. Eğimli virajda tepki kuvvetinin yatay bileşeni de merkeze yardım eder. Sürtünmesiz yolda tek bir doğru hız vardır.",
    fm: "v_max = √(μ·g·r),  sürtünmesiz eğimli: tanθ = v²/(r·g)",
    an: [
      [
        "Yağmurda μ yarıya inerse güvenli hız kaç katına iner?",
        ["1/√2 (yaklaşık 0,7)", "1/2", "1/4", "Değişmez"],
        "v ∝ √μ.",
      ],
      [
        "Uçak dönerken neden kanatlarını yana yatırır?",
        [
          "Kaldırma kuvvetinin yatay bileşeni merkezcil kuvveti oluşturur",
          "Hava direncini azaltmak için",
          "Yolcular rahat etsin diye",
          "Ağırlığını azaltmak için",
        ],
        "Havada sürtünmeyle dönüş yapılamaz.",
      ],
    ],
    gun: "Bisiklet pistlerinin (velodrom) 40°’yi aşan eğimi bu hesaptan gelir.",
  })

  SIM("dusey", {
    g,
    u,
    k: "12.1.1",
    ad: "Kova çevirme: su neden dökülmez?",
    bg: "gok",
    bag: "Su dolu kovayı başının üstünden çeviriyorsun ve bir damla bile dökülmüyor. Yavaşlarsan ıslanırsın. Hangi hız sınırdır?",
    soru: "En üst noktada suyu kovada tutan nedir?",
    tah: [
      "Kova en üstteyken su üzerindeki net kuvvetin yönü nasıldır?",
      ["Aşağı, merkeze doğru", "Yukarı", "Sıfırdır", "Teğet yönde"],
      "Ağırlık ve kovanın itmesi aşağıya, merkeze doğrudur.",
    ],
    v: () => ({ r: 1, Tp: 1.4, p: 0, sc: 0, t: 0 }),
    ui: [
      ["s", "r", "Yarıçap", 0.5, 2, 0.1, "m"],
      ["s", "Tp", "Bir turun süresi", 0.8, 3.6, 0.1, "s"],
    ],
    ch: (s) => {
      s.sc = 0
      s.t = 0
      s.dm = []
    },
    ol: {
      r: ["Yarıçap", "m", (s) => s.r, 1],
      v: ["Sürat", "m/s", (s) => (TAU * s.r) / s.Tp],
      vm: ["Üstte en küçük sürat", "m/s", (s) => sqrt(9.8 * s.r)],
      Tu: ["Üstte kovanın itmesi (1 kg su)", "N", (s) => max(0, ((TAU * s.r) / s.Tp) ** 2 / s.r - 9.8), 1],
      Ta: ["Altta kovanın itmesi (1 kg su)", "N", (s) => ((TAU * s.r) / s.Tp) ** 2 / s.r + 9.8, 1],
    },
    gr: ["v", "Tu"],
    step(s, dt) {
      s.p += (TAU / s.Tp) * dt
      s.t += dt
      s.dm ??= []
      const v = (TAU * s.r) / s.Tp
      const tepe = abs((((s.p % TAU) + TAU) % TAU) - PI) < 0.5
      if (tepe && v < sqrt(9.8 * s.r)) {
        s.sc = 1
        const a = s.p
        s.dm.push([330 + sin(a) * s.r * 95, 250 + cos(a) * s.r * 95, v * cos(a) * 40, 20])
      }
      for (const d of s.dm) {
        d[0] += d[2] * dt
        d[3] += 600 * dt
        d[1] += d[3] * dt
      }
      s.dm = s.dm.filter((d) => d[1] < GY)
    },
    draw(s) {
      const cx = 330,
        cy = 250,
        q = 95,
        x = cx + sin(s.p) * s.r * q,
        y = cy + cos(s.p) * s.r * q,
        v = (TAU * s.r) / s.Tp
      C(cx, cy, s.r * q, null, "#ffffffaa", 3)
      insan(cx, GY + 4, GY - cy + 30, K.mav, { kol: 2.9 })
      L(
        [
          [cx, cy],
          [x, y],
        ],
        "#5b3a1a",
        5,
      )
      dondur(x, y, -s.p, () => {
        Pg(
          [
            [-24, -4],
            [24, -4],
            [18, 38],
            [-18, 38],
          ],
          "#c8d2ea",
        )
        if (!s.sc)
          Pg(
            [
              [-22, 8],
              [22, 8],
              [18, 36],
              [-18, 36],
            ],
            "#2f8fe8",
          )
        X.strokeStyle = "#5b688f"
        X.lineWidth = 3
        X.beginPath()
        X.arc(0, -4, 24, PI, TAU)
        X.stroke()
      })
      for (const d of s.dm || []) C(d[0], d[1], 5, "#2f8fe8")
      if (!s.sc) {
        ok(x, y, x, y + 44, K.mor, 5, "mg")
        const n = max(0, (v * v) / s.r + 9.8 * cos(s.p))
        const l = min(110, n * 2.2)
        ok(x, y, x - sin(s.p) * l, y - cos(s.p) * l, K.kir, 5, l > 8 ? "N" : "")
      }
      cubuk(
        610,
        70,
        270,
        300,
        [
          ["v", v, K.mav],
          ["v en az", sqrt(9.8 * s.r), K.kir],
        ],
        13,
        "",
      )
      E(
        s.sc ? "Islandın! Sürat sınırın altında" : "Su kovada kalıyor",
        330,
        30,
        s.sc ? "#e8412a" : "#0f8f5a",
        "#fff",
        19,
      )
    },
    gor: [
      yapT("Yavaşla ve suyun döküldüğü anı bul.", (s) => s.sc, { Tp: 3 }, 4),
      olcT("Dört farklı yarıçapta en küçük sürati kaydet. Veri’de √r’yi dene.", "r", [0.5, 1, 1.5, 2]),
      yapT(
        "Meydan okuma: 2 m yarıçapta suyu dökmeden, olabildiğince yavaş çevir (sınırın en çok %6 üstünde).",
        (s) =>
          s.r == 2 &&
          !s.sc &&
          s.t > 3 &&
          (() => {
            const o = (TAU * s.r) / s.Tp / sqrt(9.8 * s.r)
            return o >= 1 && o <= 1.06
          })(),
        { r: 2, Tp: 2.8 },
        4,
      ),
    ],
    son: "Su düşmediği için değil, düşerken kova da onunla birlikte aşağı kavis çizdiği için dökülmez. En üstte ağırlık tek başına merkezcil kuvveti karşıladığında kovanın itmesi sıfır olur; bu en küçük sürattir. Altta kova suyu ağırlığından büyük kuvvetle iter. (Model sabit süratlidir.)",
    fm: "Üstte: N + mg = m·v²/r,  v_en az = √(g·r)",
    an: [
      [
        "Hız treni çemberinin en üstünde yolcu kendini ağırlıksız hissediyorsa hangisi doğrudur?",
        [
          "Koltuğun itmesi sıfır, merkezcil kuvvet ağırlıktır",
          "Ağırlığı sıfırdır",
          "Merkezcil kuvvet sıfırdır",
          "Hızı sıfırdır",
        ],
        "Ağırlıksızlık hissi tepki kuvvetinin yokluğudur.",
      ],
      [
        "Alt noktadaki ve üst noktadaki tepki kuvvetleri farkı nedir? (sabit sürat, kütle m)",
        ["2mg", "mg", "mv²/r", "0"],
        "(mv²/r + mg) − (mv²/r − mg).",
      ],
    ],
    gun: "Savaş pilotlarının dalıştan çıkarken vücutlarına binen “g kuvveti” alt noktadaki tepki kuvvetidir.",
  })

  const CI = {
    dl: ["Kayan blok (sürtünmesiz)", 0, "#a5adbd"],
    kr: ["Küre", 0.4, K.mav],
    sl: ["Silindir", 0.5, K.tur],
    hl: ["Halka", 1, K.kir],
  }
  SIM("yuvar", {
    g,
    u,
    k: "12.1.2",
    ad: "Yuvarlanma yarışı",
    bg: "lab",
    bag: "Aynı rampadan bir bilye, bir konserve, bir halka ve bir buz kalıbı aynı anda bırakılıyor. Kütleleri aynı. Kim kazanır? Çoğu kişi bilemiyor.",
    soru: "Aynı yükseklikten inen cisimlerin hızları neden farklı olur?",
    tah: [
      "Rampada yarışı hangisi en son bitirir?",
      ["Halka", "Küre", "Silindir", "Kayan blok"],
      "Halkanın eylemsizlik momenti en büyüktür; enerjisinin yarısı dönmeye gider.",
    ],
    v: () => ({ h: 1, q: 20, t: 0, go: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "Bırak"],
      ["s", "h", "Rampanın yüksekliği", 0.4, 1.4, 0.2, "m"],
      ["s", "q", "Eğim açısı", 10, 30, 5, "°"],
      ["c", "c", "Ölçülen cisim", Object.entries(CI).map(([k, v]) => [k, v[0]])],
    ],
    act: {
      go: (s) => {
        s.go = 1
        s.t = 0
      },
    },
    aa: (s, k) => (9.8 * sin(rad(s.q))) / (1 + CI[k][1]),
    tb: (s, k) => sqrt((2 * s.h) / sin(rad(s.q)) / SID.yuvar.aa(s, k)),
    ol: {
      h: ["Yükseklik", "m", (s) => s.h, 1],
      be: ["Eylemsizlik katsayısı I/mr²", "", (s) => CI[s.c || "kr"][1], 1],
      v: ["Alttaki sürat", "m/s", (s) => sqrt((2 * 9.8 * s.h) / (1 + CI[s.c || "kr"][1]))],
      do: [
        "Dönmeye giden enerji",
        "%",
        (s) => {
          const b = CI[s.c || "kr"][1]
          return (b / (1 + b)) * 100
        },
        0,
      ],
      t: ["İniş süresi", "s", (s) => SID.yuvar.tb(s, s.c || "kr")],
    },
    gr: ["h", "v"],
    step(s, dt) {
      if (s.go && s.t < 9) s.t += dt * 0.6
    },
    draw(s) {
      const a = rad(s.q),
        Lr = s.h / sin(a),
        q = min(560 / (Lr * cos(a)), 280 / s.h),
        x0 = 60
      const kz = Object.keys(CI)
      kz.forEach((k, i) => {
        const dy = (i - 1.5) * 26,
          yb = GY - 24 + i * 20,
          W = Lr * cos(a) * q,
          H = s.h * q
        Pg(
          [
            [x0 + i * 12, yb],
            [x0 + i * 12, yb - H],
            [x0 + i * 12 + W, yb],
          ],
          ["#3a57d8", "#3150cc", "#2948bd", "#2341ae"][i],
        )
        L(
          [
            [x0 + i * 12, yb - H],
            [x0 + i * 12 + W, yb],
          ],
          "#dfe6f7",
          3,
        )
        const d = min(Lr, 0.5 * this.aa(s, k) * (s.go ? s.t : 0) ** 2),
          rr = 17,
          x = x0 + i * 12 + d * cos(a) * q + sin(a) * rr,
          y = yb - H + d * sin(a) * q - cos(a) * rr,
          c = CI[k][2]
        if (k == "dl") dondur(x, y, a, () => kutu(-20, -13, 40, 30, "#cfeeff"))
        else
          dondur(x, y, (d * q) / rr, () => {
            if (k == "hl") C(0, 0, rr - 3, null, c, 7)
            else {
              C(0, 0, rr, c, k == "sl" ? "#7a3a00" : null, 3)
              L(
                [
                  [0, 0],
                  [rr - 3, 0],
                ],
                "#fff",
                3,
              )
            }
          })
        if (s.go && s.t >= this.tb(s, k))
          E(CI[k][0].split(" (")[0] + " " + N(this.tb(s, k), 2) + " s", 770, 280 + i * 30, i ? "#fff" : "#ffd24a")
      })
      R(640, 30, 240, 220, "#fff", 12)
      T("Enerji paylaşımı", 656, 52, { b: 1 })
      kz.forEach((k, i) => {
        const b = CI[k][1],
          o = b / (1 + b),
          y = 80 + i * 42
        T(CI[k][0].split(" (")[0], 656, y, { s: 14 })
        R(656, y + 10, 208, 13, K.mav, 3)
        R(656 + 208 * (1 - o), y + 10, 208 * o, 13, K.kir, 3)
      })
      T("mavi: öteleme   kırmızı: dönme", 656, 240, { s: 13 })
    },
    gor: [
      yapT("Dördünü birden bırak, sıralamayı gör.", (s) => s.go && s.t >= SID.yuvar.tb(s, "hl"), {}, 7, "go"),
      [
        "Dört cismin alttaki süratini de kaydet.",
        (s, Q) => new Set(Q.map((r) => r.be)).size >= 4,
        (s) => {
          for (const k in CI) {
            ayar("c", k)
            kaydet()
          }
        },
      ],
      yapT(
        "Meydan okuma: silindirin alttaki sürati 3,5 m/s’yi aşsın ama eğim en çok 15° olsun.",
        (s) => s.c == "sl" && s.q <= 15 && sqrt((2 * 9.8 * s.h) / 1.5) > 3.5,
        { c: "sl", q: 15, h: 1.4 },
      ),
    ],
    son: "Yuvarlanan cisim hem ilerler hem döner; potansiyel enerji ikisi arasında paylaşılır. Kütlesi merkezden uzakta toplanan cismin (halka) dönmeye ayırdığı pay büyüktür, bu yüzden geride kalır. Sonuç kütleye ve yarıçapa bağlı değildir.",
    fm: "mgh = ½mv² + ½Iω²,  v = ω·r",
    an: [
      [
        "İçi dolu ve içi boş iki konserve aynı kütlede. Açmadan hangisinin boş (halka gibi) olduğunu nasıl anlarsın?",
        [
          "Rampadan yuvarla; geç inen, kütlesi kenarda olandır",
          "Tart; hafif olan boştur",
          "Isıt; geç ısınan boştur",
          "Bırak; geç düşen boştur",
        ],
        "I büyükse ivme küçülür.",
      ],
      [
        "Yuvarlanan tekerleğin yere değen noktasının yere göre anlık hızı nedir?",
        ["Sıfır", "v", "2v", "v/2"],
        "Öteleme ve dönme hızları orada zıttır.",
      ],
    ],
    gun: "Yarış bisikletlerinde jantın hafif olması, gövdenin hafif olmasından daha çok kazandırır.",
  })

  SIM("acisalm", {
    g,
    u,
    k: "12.1.3",
    ad: "Buz patencisi",
    bg() {
      setInk("#fff")
      R(BL, BT, BR - BL, BB - BT, gr(0, BT, 0, BB, "#1b1f5e", "#3a2f86"))
      X.fillStyle = "#dff1ff"
      X.beginPath()
      X.ellipse(330, 460, 460, 90, 0, 0, TAU)
      X.fill()
      C(330, 200, 320, rg(330, 200, 320, "#ffffff33", "#ffffff00"))
    },
    bag: "Patenci dönerken kollarını kapatınca bir anda fırıl fırıl dönmeye başlıyor. Kimse onu itmedi. Bu hız nereden geldi?",
    soru: "Kollar kapanınca hangi nicelik sabit kalır, hangileri değişir?",
    tah: [
      "Dış tork yokken eylemsizlik momenti yarıya inerse açısal hız ne olur?",
      ["İki katına çıkar", "Yarıya iner", "Değişmez", "Dört katına çıkar"],
      "L = I·ω sabittir.",
    ],
    v: () => ({ r: 80, w0: 1, m: 2, p: 0, L: null }),
    ui: [
      ["s", "r", "Kolların açıklığı", 20, 80, 5, "cm"],
      ["s", "m", "Her eldeki ağırlık", 0, 5, 1, "kg"],
    ],
    ch(s, k) {
      if (k == "m") s.L = (1.6 + 2 * s.m * 0.64 + 0.9 * 0.8) * TAU * 0.7
    },
    Ii: (s) => 1.6 + 2 * s.m * (s.r / 100) ** 2 + 0.9 * (s.r / 100),
    Lm: (s) => s.L ?? (1.6 + 2 * s.m * 0.64 + 0.9 * 0.8) * TAU * 0.7,
    ol: {
      r: ["Kol açıklığı", "cm", (s) => s.r, 0],
      I: ["Eylemsizlik momenti", "kg·m²", (s) => SID.acisalm.Ii(s)],
      w: ["Açısal hız", "rad/s", (s) => SID.acisalm.Lm(s) / SID.acisalm.Ii(s)],
      Lh: ["Açısal momentum", "kg·m²/s", (s) => SID.acisalm.Lm(s)],
      E: ["Dönme enerjisi", "J", (s) => (0.5 * SID.acisalm.Lm(s) ** 2) / SID.acisalm.Ii(s), 1],
    },
    gr: ["I", "w"],
    step(s, dt) {
      s.p += (this.Lm(s) / this.Ii(s)) * dt
    },
    draw(s) {
      const x = 330,
        y = 450,
        w = this.Lm(s) / this.Ii(s),
        k = cos(s.p),
        a = s.r * 2
      golge(x, y + 4, 70)
      L(
        [
          [x - 12, y - 150],
          [x - 10, y - 8],
        ],
        "#1b2247",
        19,
      )
      L(
        [
          [x + 12, y - 150],
          [x + 10, y - 8],
        ],
        "#1b2247",
        19,
      )
      R(x - 28, y - 10, 34, 6, "#c8d2ea")
      R(x - 6, y - 10, 34, 6, "#c8d2ea")
      Pg(
        [
          [x - 30, y - 250],
          [x + 30, y - 250],
          [x + 22, y - 160],
          [x + 52 * (1 + w * 0.05), y - 128],
          [x - 52 * (1 + w * 0.05), y - 128],
          [x - 22, y - 160],
        ],
        K.kir,
      )
      C(x, y - 282, 25, "#f2bf96")
      X.fillStyle = "#3a2418"
      X.beginPath()
      X.arc(x, y - 287, 26, PI, TAU)
      X.fill()
      C(x - 24 * k, y - 300, 10, "#3a2418")
      for (const d of [-1, 1]) {
        const hx = x + d * a * k * 0.95,
          hy = y - 226 + a * 0.06 * d * sin(s.p)
        L(
          [
            [x + d * 24 * abs(k), y - 238],
            [hx, hy],
          ],
          "#f2bf96",
          13,
        )
        if (s.m) C(hx, hy, 8 + s.m * 2.4, "#7c86a0", "#fff", 2)
      }
      X.strokeStyle = "#ffffffcc"
      X.lineWidth = 4
      for (let i = 0; i < min(6, w); i++) {
        X.beginPath()
        X.ellipse(x, y - 190, 90 + i * 13, 18 + i * 3, 0, s.p + i, s.p + i + 1.4)
        X.stroke()
      }
      const L0 = this.Lm(s)
      cubuk(
        570,
        60,
        310,
        330,
        [
          ["I", this.Ii(s), K.mav],
          ["ω", w, K.kir],
          ["L", L0, K.yes],
        ],
        max(L0, w) * 1.08,
      )
      E(N((w * 60) / TAU, 0) + " devir/dk", x, 40, "#ffd24a", K.ink, 20)
    },
    gor: [
      yapT("Kolları 20 cm’ye kapat ve L çubuğuna bak.", (s) => s.r == 20, { r: 20 }),
      olcT("Beş farklı kol açıklığında kaydet. Veri’de ω ile 1/I grafiğini çiz.", "r", [20, 35, 50, 65, 80]),
      yapT(
        "Meydan okuma: kapanınca dönme hızı, açıkkenkinin en az 3,5 katı olsun.",
        (s) => {
          const o = 1.6 + 2 * s.m * 0.64 + 0.72
          return o / SID.acisalm.Ii(s) >= 3.5 && s.m > 0
        },
        { m: 5, r: 20 },
      ),
    ],
    son: "Dış tork yoksa açısal momentum korunur. Kütle dönme eksenine yaklaşınca eylemsizlik momenti küçülür, açısal hız aynı oranda büyür. Dönme enerjisi ise artar: fazlasını, kollarını içeri çeken patencinin kasları sağlar.",
    fm: "L = I·ω = sabit",
    an: [
      [
        "Kollar kapanınca dönme kinetik enerjisi artıyor. Enerji korunumu bozuldu mu?",
        [
          "Hayır, kaslar kolları içeri çekerken iş yapar",
          "Evet",
          "Hayır, ısı enerjisi dönmeye geçti",
          "Evet, çünkü tork vardır",
        ],
        "L sabitken E = L²/2I büyür.",
      ],
      [
        "Bir yıldız çökerek nötron yıldızına dönüşünce neden çok hızlı döner?",
        [
          "Yarıçapı küçülünce eylemsizlik momenti azaldığı için",
          "Kütlesi arttığı için",
          "Isındığı için",
          "Çekim azaldığı için",
        ],
        "Bazıları saniyede yüzlerce kez döner.",
      ],
    ],
    gun: "Kedilerin havada dönüp ayakları üstüne düşmesi, helikopterin kuyruk pervanesi açısal momentumla ilgilidir.",
  })

  const GK = {
    ay: ["Ay", 7.35e22, 1.737e6, "#b9bfce"],
    dn: ["Dünya", 5.97e24, 6.371e6, "#1d57c9"],
    mr: ["Mars", 6.42e23, 3.39e6, "#c4603a"],
    jp: ["Jüpiter", 1.898e27, 6.99e7, "#d8a878"],
  }
  SIM("cekim", {
    g,
    u,
    k: "12.1.4",
    ad: "Yerin merkezine yolculuk",
    bg: "uzay",
    bag: "Dünya’yı boydan boya delen bir tünel düşün. Merkeze inerken ağırlığın artar mı, azalır mı? Uzaya çıkarken ne olur? Kapsülü sürükle, çekim ivmesini oku.",
    soru: "Çekim ivmesi gezegenin içinde ve dışında uzaklıkla nasıl değişir?",
    tah: [
      "Dünya’nın merkezinde çekim ivmesi kaçtır?",
      ["0", "9,8 m/s²", "Sonsuz", "4,9 m/s²"],
      "Her yandan eşit çekilirsin, net kuvvet sıfırdır.",
    ],
    v: () => ({ c: "dn", r: 2 }),
    ui: [
      ["c", "c", "Gezegen", Object.entries(GK).map(([k, v]) => [k, v[0]])],
      ["s", "r", "Merkezden uzaklık (yarıçap cinsinden)", 0, 5, 0.1, "R"],
    ],
    gg(s, r) {
      const [, M, Rg] = GK[s.c],
        g0 = (6.674e-11 * M) / Rg / Rg
      return r < 1 ? g0 * r : g0 / r / r
    },
    ol: {
      r: ["r / R", "", (s) => s.r, 1],
      km: ["Yüzeyden yükseklik", "km", (s) => ((s.r - 1) * GK[s.c][2]) / 1000, 0],
      g: ["Çekim ivmesi", "m/s²", (s) => SID.cekim.gg(s, s.r)],
      F: ["70 kg kişiye çekim", "N", (s) => 70 * SID.cekim.gg(s, s.r), 0],
    },
    gr: ["r", "g"],
    draw(s) {
      const cx = 150,
        cy = 360,
        Rq = 118,
        x = cx + s.r * Rq,
        G0 = this.gg(s, 1)
      if (s.c == "dn") dunya(cx, cy, Rq)
      else if (gokcisim({ ay: "ay", mr: "mars", jp: "jupiter" }[s.c], cx, cy, Rq)) {
      } else {
        top_(cx, cy, Rq, GK[s.c][3])
        if (s.c == "jp")
          for (let i = 0; i < 5; i++) {
            X.save()
            X.beginPath()
            X.arc(cx, cy, Rq, 0, TAU)
            X.clip()
            R(cx - Rq, cy - 90 + i * 40, 2 * Rq, 13, i % 2 ? "#a86a3a88" : "#fff1d888")
            X.restore()
          }
      }
      R(cx, cy - 13, Rq + 2, 26, "#0a0f2ecc")
      C(cx, cy, 6, K.sar)
      R(x - 17, cy - 15, 34, 30, "#f2f5ff", 9)
      C(x + 3, cy - 1, 8, "#2f8fe8")
      const gv = this.gg(s, s.r)
      if (gv > 0.001) ok(x - 18, cy, x - 18 - min(110, 24 + (gv / G0) * 70), cy, K.kir, 6)
      tutamak(x, cy - 34, 9)
      const w = 5 * Rq + 58
      const P = [...Array(101)].map((_, i) => [i * 0.05, this.gg(s, i * 0.05)])
      R(92, 24, 770, 200, "#fffffff2", 12)
      const fx = (r) => cx + r * Rq,
        fy = (v) => 200 - (v / G0) * 150
      for (const r of [1, 2, 3, 4, 5])
        L(
          [
            [fx(r), 44],
            [fx(r), 200],
          ],
          "#dfe5f6",
          1.5,
        )
      L(
        [
          [cx, 40],
          [cx, 200],
          [fx(5) + 10, 200],
        ],
        K.ink,
        2,
      )
      L(
        P.map((p) => [fx(p[0]), fy(p[1])]),
        K.kir,
        4,
      )
      C(fx(s.r), fy(gv), 8, K.mav, "#fff", 3)
      L(
        [
          [fx(s.r), fy(gv)],
          [x, cy - 50],
        ],
        "#ffffff77",
        2,
        [5, 5],
      )
      T("g (m/s²)", cx + 8, 38, { s: 14, c: K.ink, b: 1 })
      T(N(G0, 1), cx - 6, 50, { a: "right", s: 13, c: K.ink })
      for (const r of [1, 2, 3, 4, 5]) T(r + "R", fx(r), 213, { a: "center", s: 13, c: K.ink })
      E("g = " + N(gv) + " m/s²", x, cy + 44, "#ffd24a", K.ink, 18)
    },
    drag(s, x, y, f) {
      if (f != "u" && y > 230) s.r = clamp(round((x - 150) / 11.8) / 10, 0, 5)
    },
    gor: [
      yapT("Merkeze in.", (s) => s.r == 0, { r: 0 }),
      olcT("Yüzeyin dışında dört farklı uzaklıkta kaydet. Veri’de 1/x² kullan.", "r", [1, 2, 3, 4]),
      yapT(
        "Meydan okuma: g’nin yüzeydekinin yarısı olduğu iki noktadan dıştakini bul.",
        (s) => abs(s.r - 1.4) < 0.051,
        { r: 1.4 },
      ),
    ],
    son: "Kütle çekim kuvveti kütlelerin çarpımıyla doğru, uzaklığın karesiyle ters orantılıdır. Düzgün yoğunluklu bir kürenin içinde ivme merkeze uzaklıkla doğru orantılı artar, dışında 1/r² ile azalır; en büyük değerini yüzeyde alır. (Gerçek Dünya’nın yoğunluğu merkeze doğru arttığı için iç bölüm biraz farklıdır.)",
    fm: "F = G·m₁·m₂/r²,  g = G·M/r²",
    an: [
      [
        "Uluslararası Uzay İstasyonu’nda (≈400 km) g yaklaşık 8,7 m/s². Astronotlar neden süzülür?",
        [
          "İstasyonla birlikte sürekli serbest düştükleri için",
          "Orada çekim olmadığı için",
          "Hava olmadığı için",
          "Ay çektiği için",
        ],
        "Yörünge, yere hiç çarpmayan bir düşüştür.",
      ],
      [
        "Kütlesi 2M, yarıçapı 2R olan gezegenin yüzeyinde g, Dünya’nınkinin kaç katıdır?",
        ["1/2", "1", "2", "4"],
        "2/2² = 1/2.",
      ],
    ],
    gun: "Yer altındaki maden ve boşluklar, g’deki milyonda bir düzeyindeki değişimler ölçülerek aranır.",
  })

  SIM("kepler", {
    g,
    u,
    k: "12.1.5",
    ad: "Uydunu yörüngeye oturt",
    bg: "uzay",
    bag: "TÜRKSAT mühendislerinin yerindesin. Roket uyduyu bıraktı; ona vereceğin hız kaderini belirleyecek: yere düşecek, daire çizecek, elips çizecek ya da sonsuza dek kaybolacak.",
    soru: "Gezegenler Güneş’e yaklaşınca neden hızlanır?",
    tah: [
      "Yörünge yarıçapı 4 katına çıkan uydunun dolanma süresi kaç katına çıkar?",
      ["8", "4", "16", "2"],
      "T² ∝ r³ → T ∝ r^1,5 = 8.",
    ],
    v: () => ({ r0: 150, v: 1, go: 0, x: null, iz: [], al: [], t: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "Uyduyu bırak"],
      ["s", "r0", "Bırakma uzaklığı", 90, 220, 10, "birim"],
      ["s", "v", "Hız (dairesel hızın katı)", 0.5, 1.5, 0.05, "×"],
    ],
    act: {
      go: (s) => {
        const v = sqrt(4e6 / s.r0) * s.v
        Object.assign(s, {
          go: 1,
          x: [s.r0, 0],
          w: [0, -v],
          iz: [],
          al: [],
          t: 0,
          Tt: null,
          cr: 0,
          top: 0,
          ac: 0,
          la: 0,
        })
      },
    },
    ax: (s) => {
      const e = 1 / (2 / s.r0 - (s.v * s.v) / s.r0)
      return e > 0 ? e : Infinity
    },
    ol: {
      r0: ["Bırakma uzaklığı", "br", (s) => s.r0, 0],
      v: ["Hız katı", "×", (s) => s.v],
      a: ["Yarı büyük eksen a", "br", (s) => (isFinite(SID.kepler.ax(s)) ? SID.kepler.ax(s) : null), 0],
      Tt: ["Dolanma süresi T", "s", (s) => s.Tt, 3],
      o: ["T²/a³ (×10⁻⁶)", "", (s) => (s.Tt ? (s.Tt ** 2 / SID.kepler.ax(s) ** 3) * 1e6 : null), 2],
    },
    gr: ["a", "Tt"],
    step(s, dt) {
      if (!s.go || s.cr) return
      const n = 40,
        d = (dt * 1.1) / n
      for (let i = 0; i < n; i++) {
        const r = hypot(...s.x)
        if (r < 46) {
          s.cr = 1
          break
        }
        if (r > 900) {
          s.cr = 2
          break
        }
        const k = -4e6 / r ** 3
        s.w[0] += k * s.x[0] * d
        s.w[1] += k * s.x[1] * d
        const px = s.x[0],
          py = s.x[1]
        s.x[0] += s.w[0] * d
        s.x[1] += s.w[1] * d
        s.t += d
        const da = atan2(px * s.x[1] - py * s.x[0], px * s.x[0] + py * s.x[1])
        const o = s.top
        s.top += abs(da)
        if (o < TAU && s.top >= TAU && !s.Tt) s.Tt = s.t
      }
      s.iz.push([...s.x])
      if (s.iz.length > 900) s.iz.shift()
      const T0 = isFinite(this.ax(s)) ? TAU * sqrt(this.ax(s) ** 3 / 4e6) : 1e9,
        k = floor(s.t / (T0 / 12))
      if (k < 12) (s.al[k] ??= []).push([...s.x])
    },
    draw(s) {
      const cx = 430,
        cy = 265,
        P = (p) => [cx + p[0], cy + p[1]]
      s.al?.forEach((a, i) => {
        if (a && i % 2 == 0 && a.length > 1) Pg([[cx, cy], ...a.map(P)], i % 4 ? "#6fd3ff66" : "#ffd24a66")
      })
      if (s.iz.length) L(s.iz.map(P), "#fff", 2.5)
      dunya(cx, cy, 40)
      const p = s.x ? P(s.x) : [cx + s.r0, cy]
      dondur(...p, zaman, () => {
        R(-9, -8, 18, 16, "#e4e9f5", 3)
        R(-34, -6, 22, 12, "#2f6bff")
        R(12, -6, 22, 12, "#2f6bff")
      })
      const w = s.w || [0, -sqrt(4e6 / s.r0) * s.v]
      if (!s.cr) {
        ok(...p, p[0] + w[0] * 0.35, p[1] + w[1] * 0.35, K.sar, 5, "v")
        if (s.x) {
          const r = hypot(...s.x),
            f = min(90, 9e5 / r / r)
          ok(...p, p[0] - (s.x[0] / r) * f, p[1] - (s.x[1] / r) * f, K.kir, 5)
        }
      }
      const v = hypot(...w)
      R(BL + 16, 20, 214, 110, "#ffffff14", 10)
      T("Sürat: " + N(v, 0) + " br/s", BL + 30, 44)
      T("Uzaklık: " + N(s.x ? hypot(...s.x) : s.r0, 0) + " br", BL + 30, 74)
      T("Süre: " + N(s.t, 2) + " s", BL + 30, 104)
      if (s.cr)
        E(s.cr == 1 ? "Atmosfere girdi ve yandı" : "Dünya’nın çekiminden kurtuldu", 450, 34, "#e8412a", "#fff", 20)
      else if (s.Tt)
        E(
          "Bir tur: " + N(s.Tt, 2) + " s. Boyalı dilimler eşit sürede tarandı, alanları eşit",
          590,
          BB - 26,
          "#0f8f5a",
          "#fff",
          17,
        )
    },
    gor: [
      yapT("Dairesel yörünge oluştur (hız katı 1).", (s) => s.Tt && s.v == 1, { v: 1, r0: 150 }, 7, "go"),
      yapT(
        "Elips çiz: en yakın ve en uzak noktadaki dilimleri karşılaştır.",
        (s) => s.Tt && s.v != 1,
        { v: 0.8 },
        7,
        "go",
      ),
      olcT(
        "Dört farklı uzaklıkta dolanma süresini kaydet. T²/a³ sütunu ne diyor?",
        "r0",
        [90, 120, 160, 200],
        12,
        "go",
      )
        .with(1, (s, Q) => new Set(Q.filter((r) => r.Tt).map((r) => r.r0)).size >= 4)
        .with(2, () => {
          ayar("v", 1)
          for (const r of [90, 120, 160, 200]) {
            ayar("r0", r)
            eylem("go")
            kos(12)
            kaydet()
          }
        }),
      yapT("Meydan okuma: uyduyu Dünya’nın çekiminden tümüyle kurtar.", (s) => s.cr == 2, { v: 1.5 }, 14, "go"),
    ],
    son: "Yörüngeler elipstir ve Dünya odaklardan birindedir. Uydu eşit sürelerde eşit alan tarar; yakınken hızlı, uzakken yavaştır. T²/a³ oranı aynı merkez çevresindeki bütün uydular için sabittir. Kurtulma hızı dairesel hızın √2 (≈1,41) katıdır.",
    fm: "T² / a³ = 4π² / (G·M) = sabit",
    an: [
      [
        "TÜRKSAT uyduları neden hep aynı noktada duruyormuş gibi görünür?",
        [
          "Dolanma süreleri Dünya’nın dönme süresine eşit olduğu için",
          "Hareketsiz oldukları için",
          "Çekim alanı dışında oldukları için",
          "Motorları sürekli çalıştığı için",
        ],
        "Bu, ekvator üstünde yaklaşık 36 000 km yükseklikte olur.",
      ],
      [
        "Bir kuyruklu yıldız Güneş’e en uzak noktadayken hangisi en küçüktür?",
        ["Sürati", "Potansiyel enerjisi", "Açısal momentumu", "Mekanik enerjisi"],
        "L ve E korunur, sürat en küçüktür.",
      ],
    ],
    gun: "Uzay araçları gezegenlerin çekiminden “sapan” gibi yararlanarak yakıtsız hızlanır.",
  })

  u = "Basit harmonik hareket"
  SIM("yaysar", {
    g,
    u,
    k: "12.2.1",
    ad: "Yay sarkacı ve gölgesi",
    bg: "lab",
    bag: "Uzayda tartı çalışmaz. Astronotlar kütlelerini, yaylı bir koltukta sallanarak ölçer. Yayın salınımı ile çember üzerinde dönen bir noktanın gölgesi arasındaki gizli bağı bulacaksın.",
    soru: "Yay sarkacının periyodu genliğe bağlı mıdır?",
    tah: [
      "Yaya bağlı kütle 4 katına çıkarılırsa periyot ne olur?",
      ["2 katına çıkar", "4 katına çıkar", "Yarıya iner", "Değişmez"],
      "T ∝ √m.",
    ],
    v: () => ({ m: 2, k: 40, A: 20, t: 0, h: [[0, 20, 0, 0]] }),
    rs: 1,
    ui: [
      ["s", "m", "Kütle", 0.5, 4, 0.5, "kg"],
      ["s", "k", "Yay sabiti", 10, 100, 10, "N/m"],
      ["s", "A", "Genlik", 5, 30, 5, "cm"],
      [
        "c",
        "g_",
        "Grafik",
        [
          ["x", "Konum"],
          ["v", "Hız"],
          ["a", "İvme"],
          ["e", "Enerji"],
        ],
      ],
    ],
    w: (s) => sqrt(s.k / s.m),
    ol: {
      m: ["Kütle", "kg", (s) => s.m, 1],
      k: ["Yay sabiti", "N/m", (s) => s.k, 0],
      A: ["Genlik", "cm", (s) => s.A, 0],
      Tp: ["Periyot", "s", (s) => TAU / SID.yaysar.w(s), 3],
      vm: ["En büyük hız", "m/s", (s) => (s.A / 100) * SID.yaysar.w(s)],
    },
    gz: "m",
    gr: ["m", "Tp"],
    step(s, dt) {
      s.t += dt
      if (s.t < 60) iz(s, s.t, s.A * cos(this.w(s) * s.t))
    },
    draw(s) {
      const w = this.w(s),
        x = s.A * cos(w * s.t),
        q = 5.2,
        cx = 255,
        y = GY - 6,
        px = cx + x * q
      R(20, y - 90, 16, 96, "#26305a")
      const b = 54 + (G_(s, "m") ? 16 : s.m * 8)
      yay(36, y - b / 2, px - b / 2, y - b / 2, 16, 15)
      kutu(px - b / 2, y - b, b, b, K.kir)
      T(G_(s, "m") ? "? kg" : N(s.m, 1) + " kg", px, y - b / 2, { a: "center", c: "#fff", b: 1 })
      for (const d of [-1, 0, 1])
        L(
          [
            [cx + d * s.A * q, y + 10],
            [cx + d * s.A * q, y + 26],
          ],
          "#fff",
          3,
        )
      T("−A", cx - s.A * q, y + 42, { a: "center", c: "#fff" })
      T("0", cx, y + 42, { a: "center", c: "#fff" })
      T("+A", cx + s.A * q, y + 42, { a: "center", c: "#fff" })
      const cy = 150
      C(cx, cy, s.A * q * 0.75, null, K.mav, 3)
      const ax = cx + x * q * 0.75,
        ay = cy - s.A * q * 0.75 * sin(w * s.t)
      L(
        [
          [cx, cy],
          [ax, ay],
        ],
        K.mav,
        2,
      )
      top_(ax, ay, 11, K.mav)
      L(
        [
          [ax, ay],
          [ax, y - b - 34],
        ],
        K.gri,
        2,
        [5, 5],
      )
      const v = -s.A * w * sin(w * s.t),
        a = -w * w * x
      if (abs(v) > 1) ok(px, y - b - 14, px + v * 0.5, y - b - 14, K.yes, 6, "v")
      if (abs(x) > 1) ok(px, y - b / 2, px - x * 3.4, y - b / 2, K.sar, 7)
      const gm = s.g_ || "x",
        f = {
          x: (t) => s.A * cos(w * t),
          v: (t) => (-s.A / 100) * w * sin(w * t),
          a: (t) => (-s.A / 100) * w * w * cos(w * t),
        }[gm],
        P = (f2) =>
          [...Array(121)]
            .map((_, i) => {
              const t = max(0, s.t - 4) + i / 30
              return t <= s.t ? [t, f2(t)] : null
            })
            .filter(Boolean),
        E0 = 0.5 * s.k * (s.A / 100) ** 2
      const o = { xl: "süre (s)", x0: max(0, s.t - 4), x1: max(4, s.t) }
      if (gm == "e")
        plot(
          470,
          30,
          400,
          300,
          [
            { p: P((t) => E0 * cos(w * t) ** 2), c: K.mav, n: "yay Eₚ" },
            { p: P((t) => E0 * sin(w * t) ** 2), c: K.kir, n: "Eₖ" },
            { p: P(() => E0), c: K.ink, n: "toplam" },
          ],
          { ...o, yl: "J", y1: E0 * 1.2 },
        )
      else {
        const M = { x: s.A, v: (s.A / 100) * w, a: (s.A / 100) * w * w }[gm]
        plot(470, 30, 400, 300, [{ p: P(f), c: { x: K.mav, v: K.yes, a: K.kir }[gm], u: 1 }], {
          ...o,
          yl: { x: "konum (cm)", v: "hız (m/s)", a: "ivme (m/s²)" }[gm],
          y0: -M * 1.1,
          y1: M * 1.1,
        })
      }
      E("T = " + N(TAU / w, 2) + " s", 670, 356, "#ffd24a", K.ink, 20)
    },
    gor: [
      olcT("Yalnızca genliği değiştir, üç ölçüm kaydet: periyot değişti mi?", "A", [10, 20, 30]),
      olcT("Yalnızca kütleyi değiştir, dört ölçüm kaydet. Veri’de √m’yi dene.", "m", [0.5, 1, 2, 4]),
      yapT("Enerji grafiğini aç: toplam nasıl davranıyor?", (s) => s.g_ == "e" && s.t > 2, { g_: "e" }, 2.2),
      yapT("Meydan okuma: periyodu 1 s (±0,03) yap.", (s) => abs(TAU / SID.yaysar.w(s) - 1) <= 0.03, {
        m: 1,
        k: 40,
      }),
    ],
    son: "Yay sarkacının hareketi, düzgün çembersel hareketin bir doğru üzerindeki izdüşümüdür. Periyot kütle ve yay sabitine bağlıdır, genliğe bağlı değildir. Uçlarda ivme en büyük, hız sıfır; denge noktasında tersi geçerlidir.",
    fm: "T = 2π√(m/k),  a = −ω²·x",
    an: [
      [
        "Cisim denge konumundan geçerken hangisi doğrudur?",
        ["Hız en büyük, ivme sıfır", "Hız sıfır, ivme en büyük", "İkisi de en büyük", "İkisi de sıfır"],
        "Net kuvvet sıfırdır, bütün enerji kinetiktir.",
      ],
      ["T²-m grafiğinin eğimi neyi verir?", ["4π²/k", "k", "2π√k", "1/m"], "T² = (4π²/k)·m."],
    ],
    gun: "Uluslararası Uzay İstasyonu’nda kütle ölçümü bu yöntemle yapılır; arabanın amortisörü de salınımı söndürür.",
  })

  const GS = { dn: ["Dünya", 9.8], ay: ["Ay", 1.6], mr: ["Mars", 3.7], vn: ["Venüs", 8.9], jp: ["Jüpiter", 24.8] }
  SIM("basitsar", {
    g,
    u,
    k: "12.2.1",
    ad: "Sarkaçla gezegen tartmak",
    bg: "lab",
    bag: "Galileo’nun katedraldeki avizeyi nabzıyla ölçtüğü anlatılır. Avize küçük de sallansa büyük de, süresi aynıydı. Bir ip ve bir taşla bulunduğun gezegenin çekimini ölçebilirsin.",
    soru: "Sarkacın periyodunu ne belirler, ne belirlemez?",
    tah: [
      "Sarkacın ucundaki kütle iki katına çıkarılırsa periyot ne olur?",
      ["Değişmez", "√2 katına çıkar", "Yarıya iner", "İki katına çıkar"],
      "Kütle bağıntıda yoktur.",
    ],
    v: () => ({ l: 100, m: 1, a0: 10, gz: "dn", t: 0, q: null, w: 0, n: 0, tt: null }),
    rs: 1,
    ui: [
      ["s", "l", "İp uzunluğu", 20, 200, 20, "cm"],
      ["s", "m", "Kütle", 0.5, 4, 0.5, "kg"],
      ["s", "a0", "Bırakma açısı", 5, 60, 5, "°"],
      ["c", "gz", "Gezegen", Object.entries(GS).map(([k, v]) => [k, v[0]])],
    ],
    ol: {
      l: ["İp uzunluğu", "cm", (s) => s.l, 0],
      m: ["Kütle", "kg", (s) => s.m, 1],
      a0: ["Açı", "°", (s) => s.a0, 0],
      Tp: ["Ölçülen periyot", "s", (s) => s.tt, 3],
      Ti: ["Küçük açı bağıntısı", "s", (s) => (G_(s, "g") ? null : TAU * sqrt(s.l / 100 / GS[s.gz][1])), 3],
    },
    gr: ["l", "Tp"],
    step(s, dt) {
      s.q ??= rad(s.a0)
      const G0 = GS[s.gz][1],
        n = 40,
        d = dt / n
      for (let i = 0; i < n; i++) {
        const o = s.q
        s.w -= (G0 / (s.l / 100)) * sin(s.q) * d
        s.q += s.w * d
        s.t += d
        if (o < 0 && s.q >= 0) {
          if (s.g0 != null) {
            s.n++
            s.tt = (s.t - s.g0) / s.n
          } else s.g0 = s.t
        }
      }
    },
    draw(s) {
      const cx = 310,
        cy = 40,
        q = 1.8,
        a = s.q ?? rad(s.a0),
        l = s.l * q
      R(cx - 90, cy - 14, 180, 16, "#3a4570", 4)
      X.strokeStyle = "#ffffffaa"
      X.lineWidth = 3
      X.beginPath()
      X.arc(cx, cy, l, PI / 2 - rad(s.a0), PI / 2 + rad(s.a0))
      X.stroke()
      L(
        [
          [cx, cy],
          [cx, cy + l],
        ],
        K.gri,
        2,
        [6, 6],
      )
      const x = cx + sin(a) * l,
        y = cy + cos(a) * l
      L(
        [
          [cx, cy],
          [x, y],
        ],
        K.ink,
        3,
      )
      top_(x, y, 15 + s.m * 4, K.kir)
      T(N(s.m, 1), x, y + 1, { a: "center", c: "#fff", b: 1, s: 14 })
      R(590, 60, 280, 230, "#fff", 14)
      T("Bir salınımın süresi", 612, 90, { b: 1 })
      T((s.tt ? N(s.tt, 3) : "ölçülüyor…") + (s.tt ? " s" : ""), 612, 132, { s: s.tt ? 34 : 22, b: 1, c: K.mav })
      T(s.n + " salınımın ortalaması", 612, 170, { s: 15 })
      T("Gezegen: " + (G_(s, "g") ? "?" : GS[s.gz][0]), 612, 216)
      T("g = " + (G_(s, "g") ? "?" : N(GS[s.gz][1], 1)) + " m/s²", 612, 246)
      T("g = 4π²·L / T²", 612, 274, { b: 1, c: K.kir })
    },
    gor: [
      olcT("Yalnızca kütleyi değiştir, üç ölçüm kaydet.", "m", [1, 2, 4], 6.5),
      olcT("Yalnızca ip uzunluğunu değiştir, dört ölçüm kaydet. Veri’de √L’yi dene.", "l", [40, 80, 120, 200], 9),
      yapT("Açıyı 60° yap: ölçülen periyot bağıntıdan sapıyor mu?", (s) => s.a0 == 60 && s.tt, { a0: 60 }, 9),
      yapT(
        "Meydan okuma: periyodu 2 s olan “saniye sarkacı”nı Dünya’da kur.",
        (s) => s.gz == "dn" && s.l == 100 && s.tt && s.a0 <= 10,
        { gz: "dn", l: 100, a0: 5 },
        6,
      ),
    ],
    son: "Küçük açılarda periyot yalnızca ip uzunluğuna ve g’ye bağlıdır; kütle etkisizdir. Açı büyüdükçe hareket basit harmonik olmaktan uzaklaşır ve periyot biraz uzar (60°’de yaklaşık %7).",
    fm: "T = 2π√(L/g)",
    an: [
      [
        "Sarkaçlı saat Ay’a götürülürse nasıl çalışır?",
        ["Geri kalır, periyodu yaklaşık 2,5 kat uzar", "İleri gider", "Aynı çalışır", "Durur"],
        "√(9,8/1,6) ≈ 2,5.",
      ],
      [
        "T²-L grafiği iki gezegen için çiziliyor. Dik olan hangi gezegene aittir?",
        ["g’si küçük olana", "g’si büyük olana", "Kütlesi büyük olana", "Eğimler eşittir"],
        "Eğim 4π²/g.",
      ],
    ],
    gun: "Yüksek gökdelenlerde (Taipei 101 gibi) asılı dev sarkaçlar rüzgâr ve deprem salınımını söndürür.",
  })

  u = "Dalga mekaniği"
  const kD = (s) => {
    const w = new Dalga(180, 104)
    w.c.fill(0.22)
    s.w = w
    const d = s.d,
      a = s.a
    if (s.m != "k")
      for (let y = 0; y < 104; y++)
        for (let x = 46; x < 49; x++) {
          const o = abs(y - 52)
          const ac = s.m == "t" ? o <= a / 2 : abs(o - d / 2) <= a / 2
          if (!ac) w.m[y * 180 + x] = 1
        }
  }
  SIM("sugirisim", {
    g,
    u,
    k: "12.3.1",
    ad: "Su dalgaları: kırınım ve girişim",
    bg: "koyu",
    bag: "Limanın dar ağzından giren dalgalar içeride yelpaze gibi yayılıyor. İki ağız olunca bazı yerlerde su hiç kıpırdamıyor. Dalgalar gerçek dalga denklemiyle hesaplanıyor; sen yalnızca aralığı ayarla.",
    soru: "Dalganın engelin arkasına dolanması neye bağlıdır?",
    tah: [
      "Kırınımın belirgin olması için aralık genişliği nasıl olmalı?",
      ["Dalga boyuna yakın ya da ondan küçük", "Dalga boyundan çok büyük", "Fark etmez", "Sıfır"],
      "w ≤ λ iken dalgalar çembersel yayılır.",
    ],
    v: () => ({ m: "t", f: 2, a: 8, d: 36, w: null }),
    ui: [
      [
        "c",
        "m",
        "Düzenek",
        [
          ["t", "Tek aralık (kırınım)"],
          ["c", "İki aralık (girişim)"],
          ["k", "İki noktasal kaynak"],
        ],
      ],
      ["s", "f", "Frekans", 1.2, 3.2, 0.2, "Hz"],
      ["s", "a", "Aralık genişliği", 4, 40, 2, "br"],
      ["s", "d", "Kaynaklar arası", 16, 60, 4, "br"],
    ],
    ch(s, k) {
      if (k != "f") kD(s)
    },
    lm: (s) => 33.2 / s.f,
    ol: {
      l: ["Dalga boyu", "br", (s) => SID.sugirisim.lm(s), 1],
      a: ["Aralık", "br", (s) => s.a, 0],
      o: ["λ / w", "", (s) => SID.sugirisim.lm(s) / s.a, 2],
      d: ["Kaynaklar arası", "br", (s) => s.d, 0],
      n: ["Düğüm çizgisi", "", (s) => (s.m == "t" ? null : 2 * floor(s.d / SID.sugirisim.lm(s) + 0.5)), 0],
    },
    gr: ["d", "n"],
    step(s, dt) {
      if (!s.w) kD(s)
      const w = s.w,
        o = s.f * 0.0888
      for (let i = 0; i < (dt > 0.02 ? 4 : 3); i++)
        w.step((a, t) => {
          const v = sin(t * o) * min(1, t / 60)
          if (s.m == "k") {
            for (const e of [-1, 1]) a[round(52 + (e * s.d) / 2) * 180 + 40] = v * 4
          } else for (let y = 1; y < 103; y++) a[y * 180 + 22] += v * o * 0.85
        })
    },
    draw(s) {
      if (!s.w) kD(s)
      s.w.ciz(50, 14, 800, 462)
      if (s.m != "t") {
        const l = this.lm(s),
          y0 = 14 + 52 * 4.44,
          x0 = 50 + (s.m == "k" ? 40 : 48) * 4.44
        for (let n = 0; n < 4; n++) {
          const f = ((n + 0.5) * l) / s.d
          if (f < 1)
            for (const e of [-1, 1]) {
              const p = []
              const A = (f * s.d) / 2,
                Bq = sqrt((s.d / 2) ** 2 - A * A)
              for (let x = 0; x <= 130; x += 3)
                p.push([x0 + x * 4.44, y0 + e * A * sqrt(1 + (x / Bq) ** 2) * 4.44])
              X.save()
              X.beginPath()
              X.rect(50, 14, 800, 462)
              X.clip()
              L(p, "#ffd24acc", 2.5, [7, 7])
              X.restore()
            }
        }
        E("sarı: düğüm çizgileri", 700, 40, "#ffd24a")
      }
      E(
        s.m == "t" ? (this.lm(s) >= s.a * 0.9 ? "belirgin kırınım" : "dalga az bükülüyor") : "girişim deseni",
        220,
        40,
      )
    },
    gor: [
      yapT(
        "Tek aralığı daralt: arkadaki dalga çembersel olsun.",
        (s) => s.m == "t" && SID.sugirisim.lm(s) > s.a * 1.8 && s.w?.t > 300,
        { m: "t", a: 6, f: 2 },
        4,
      ),
      yapT(
        "Aralığı genişlet ve gölge bölgelerini gör.",
        (s) => s.m == "t" && s.a >= 36 && s.w?.t > 200,
        { a: 40 },
        3,
      ),
      yapT(
        "İki noktasal kaynağa geç, su kıpırdamayan çizgileri bul.",
        (s) => s.m == "k" && s.w?.t > 300,
        { m: "k", d: 40 },
        4,
      ),
      [
        "Üç farklı kaynak aralığında düğüm çizgisi sayısını kaydet.",
        (s, Q) => new Set(Q.filter((r) => r.n != null).map((r) => r.d)).size >= 3,
        (s) => {
          for (const d of [20, 40, 60]) {
            ayar("d", d)
            kos(0.1)
            kaydet()
          }
        },
      ],
    ],
    son: "Dalga boyu aralığa göre büyüdükçe kırınım belirginleşir. İki kaynaktan gelen dalgalar tepe-tepe buluşursa güçlenir (katar), tepe-çukur buluşursa söner (düğüm). Kaynaklar arası açıldıkça ya da dalga boyu küçüldükçe çizgi sayısı artar.",
    fm: "Katar: Δs = n·λ,  düğüm: Δs = (n − ½)·λ",
    an: [
      [
        "Kapının arkasındaki kişiyi duyarsın ama göremezsin. Neden?",
        [
          "Sesin dalga boyu kapı genişliğine yakın, ışığınki çok küçüktür",
          "Ses ışıktan hızlıdır",
          "Işık kapıdan geçmez",
          "Ses enine dalgadır",
        ],
        "Ses kırınıma uğrayıp dolanır.",
      ],
      [
        "Düğüm çizgisi üzerindeki bir noktada enerji yok mu olmuştur?",
        [
          "Hayır, enerji katar bölgelerine dağılmıştır",
          "Evet",
          "Hayır, ısıya dönüşmüştür",
          "Evet, su orada donar",
        ],
        "Girişim enerjiyi yeniden dağıtır.",
      ],
    ],
    gun: "Gürültü önleyici kulaklık, dış sese zıt fazlı ses üretip sönümleyici girişim oluşturur.",
  })

  SIM("young", {
    g,
    u,
    k: "12.3.1",
    ad: "Young deneyi: ışık + ışık = karanlık",
    bg: "koyu",
    bag: "1801’de Thomas Young, ışığı iki ince yarıktan geçirdi ve perdede iki değil, onlarca çizgi gördü. Işığa ışık ekleyince karanlık elde etmek, Newton’un tanecik görüşünü sarstı.",
    soru: "Saçak aralığını hangi değişkenlerle büyütebiliriz?",
    tah: [
      "Kırmızı ışık yerine mavi kullanılırsa saçak aralığı ne olur?",
      ["Daralır", "Genişler", "Değişmez", "Saçaklar kaybolur"],
      "Δx = λL/d; mavinin dalga boyu küçüktür.",
    ],
    v: () => ({ l: 650, d: 0.2, L: 2, y: "c", n: 1 }),
    ui: [
      [
        "c",
        "y",
        "Yarık",
        [
          ["c", "Çift yarık"],
          ["t", "Tek yarık"],
        ],
      ],
      ["s", "l", "Dalga boyu", 400, 700, 10, "nm"],
      ["s", "d", "Yarık aralığı / genişliği", 0.1, 0.6, 0.05, "mm"],
      ["s", "L", "Perde uzaklığı", 1, 4, 0.5, "m"],
    ],
    dx: (s) => (s.l * 1e-6 * s.L * 1000) / s.d,
    ol: {
      l: ["Dalga boyu", "nm", (s) => s.l, 0],
      d: ["d veya w", "mm", (s) => s.d],
      L: ["Perde uzaklığı", "m", (s) => s.L, 1],
      dx: ["Saçak aralığı Δx", "mm", (s) => SID.young.dx(s)],
    },
    gz: "l",
    gr: ["L", "dx"],
    In(s, x) {
      const D = this.dx(s),
        b = (PI * x) / D
      if (s.y == "t") {
        return b ? (sin(b) / b) ** 2 : 1
      }
      const e = b * 0.16
      return cos(b) ** 2 * (e ? (sin(e) / e) ** 2 : 1)
    },
    draw(s) {
      const c = G_(s, "l") ? "#ffd24a" : renk(s.l),
        x0 = 190,
        x1 = x0 + 90 + s.L * 62,
        cy = 215
      R(30, cy - 24, 96, 48, "#c8d2ea", 9)
      T("lazer", 78, cy + 1, { a: "center", c: K.ink, b: 1 })
      L(
        [
          [126, cy],
          [x0, cy],
        ],
        alfa(c, 0.9),
        6,
      )
      const D = min(46, 12 + s.d * 56)
      for (const [a, b] of s.y == "c"
        ? [
            [40, cy - D / 2 - 4],
            [cy - D / 2 + 4, cy + D / 2 - 4],
            [cy + D / 2 + 4, 390],
          ]
        : [
            [40, cy - D / 4],
            [cy + D / 4, 390],
          ])
        R(x0 - 5, a, 10, b - a, "#8a94b3")
      for (let k = 0; k < 14; k++) {
        const r = (zaman * 26 + k * 22) % 310
        if (r > x1 - x0) continue
        for (const e of s.y == "c" ? [-1, 1] : [0]) {
          X.strokeStyle = alfa(c, 0.5 * (1 - r / 310))
          X.lineWidth = 2.5
          X.beginPath()
          X.arc(x0, cy + (e * D) / 2, r, -1.1, 1.1)
          X.stroke()
        }
      }
      R(x1, 40, 12, 350, "#dfe6f7")
      const q = 7.5
      for (let y = -170; y < 170; y += 2) {
        const I = this.In(s, y / q)
        R(x1 - 3, cy + y, 6, 2, alfa(c, I))
      }
      R(560, 40, 320, 150, "#05081c", 8)
      for (let x = 0; x < 320; x++) {
        const I = this.In(s, (x - 160) / q)
        if (I > 0.01) R(560 + x, 40, 1.4, 150, alfa(c, I))
      }
      T("Perdenin önden görünüşü", 720, 206, { a: "center", s: 14 })
      const P = [...Array(161)].map((_, i) => [(i - 80) * 0.266, this.In(s, (i - 80) * 0.266)])
      plot(560, 226, 320, 164, [{ p: P, c: G_(s, "l") ? K.tur : mix(renk(s.l), "#10193d", 0.2), w: 2.5 }], {
        xl: "perdedeki konum (mm)",
        yl: "parlaklık",
        x0: -21.3,
        x1: 21.3,
        y1: 1.05,
      })
      const dx = this.dx(s)
      if (dx * q < 150) {
        L(
          [
            [720, 28],
            [720 + dx * q, 28],
          ],
          "#fff",
          3,
        )
        T("Δx = " + N(dx) + " mm", 720 + (dx * q) / 2, 14, { a: "center", b: 1 })
      }
      E("L = " + N(s.L, 1) + " m", (x0 + x1) / 2, 416)
      E(s.y == "c" ? "Eşit genişlikte saçaklar" : "Merkezi aydınlık saçak iki kat geniş", 720, 416, "#ffd24a")
    },
    gor: [
      olcT("Dört farklı perde uzaklığında Δx’i kaydet.", "L", [1, 2, 3, 4]),
      olcT("Dört farklı yarık aralığında kaydet. Veri’de 1/d’yi dene.", "d", [0.1, 0.2, 0.4, 0.6]),
      yapT("Tek yarığa geç: ortadaki saçağın farkı ne?", (s) => s.y == "t", { y: "t" }),
      yapT(
        "Meydan okuma: yeşil ışıkla (520-560 nm) Δx’i 10 mm’nin üstüne çıkar.",
        (s) => s.l >= 520 && s.l <= 560 && SID.young.dx(s) > 10 && s.y == "c",
        { y: "c", l: 540, d: 0.1, L: 4 },
      ),
    ],
    son: "Çift yarıkta aydınlık ve karanlık saçaklar eşit aralıklıdır; aralık dalga boyu ve perde uzaklığıyla doğru, yarık aralığıyla ters orantılıdır. Tek yarıkta merkezi saçak öbürlerinin iki katı genişliktedir ve en parlaktır.",
    fm: "Δx = λ·L / d  (tek yarık: λ·L / w)",
    an: [
      [
        "Düzenek suya batırılırsa saçak aralığı nasıl değişir?",
        ["Daralır, çünkü suda dalga boyu küçülür", "Genişler", "Değişmez", "Saçaklar kaybolur"],
        "λ_su = λ/1,33.",
      ],
      [
        "Beyaz ışıkla yapılan çift yarık deneyinde merkezdeki saçak ne renktir?",
        ["Beyaz", "Kırmızı", "Mor", "Siyah"],
        "Merkezde yol farkı her renk için sıfırdır.",
      ],
    ],
    gun: "CD’nin arkasındaki ve sabun köpüğündeki renkler, ışığın girişiminden doğar.",
  })

  SIM("doppler", {
    g,
    u,
    k: "12.3.1",
    ad: "Ambulans geçiyor: Doppler",
    bg: "yol",
    bag: "Ambulans yaklaşırken siren tiz, uzaklaşırken pes. Şoför ise hep aynı sesi duyuyor. Sesi aç, dalga çemberlerinin önde nasıl sıkıştığını izle.",
    soru: "Kaynak hareket edince dalga boyu mu değişir, yayılma sürati mi?",
    tah: [
      "Bize yaklaşan sirenin sesi nasıl duyulur?",
      ["Daha tiz (frekansı yüksek)", "Daha pes", "Aynı", "Daha yavaş"],
      "Dalga cepheleri önde sıkışır.",
    ],
    v: () => ({ v: 90, f: 600, vo: 0, x: -60, d: [], t: 0, sn: 0, k: 0 }),
    ui: [
      ["b", "sn", "Sireni dinle / sustur"],
      ["s", "v", "Ambulansın hızı", 0, 180, 10, "km/sa"],
      ["s", "f", "Siren frekansı", 400, 1000, 50, "Hz"],
      ["s", "vo", "Gözlemcinin hızı (ambulansa doğru +)", -50, 50, 10, "km/sa"],
    ],
    act: {
      sn: (s) => {
        s.sn = !s.sn
        if (!s.sn) siren(0)
      },
    },
    ff(s, y) {
      const c = 340,
        vs = s.v / 3.6,
        vo = s.vo / 3.6
      return (s.f * (c + y * vo)) / (c - y * vs)
    },
    ol: {
      v: ["Kaynak hızı", "km/sa", (s) => s.v, 0],
      f0: ["Kaynağın frekansı", "Hz", (s) => s.f, 0],
      fy: ["Yaklaşırken duyulan", "Hz", (s) => SID.doppler.ff(s, 1), 0],
      fu: ["Uzaklaşırken duyulan", "Hz", (s) => SID.doppler.ff(s, -1), 0],
    },
    gr: ["v", "fy"],
    step(s, dt) {
      s.t += dt
      s.x += (s.v / 3.6) * dt * 2.6
      if (s.x > 1000) {
        s.x = -100
        s.d = []
      }
      s.k += dt
      if (s.k > 0.22) {
        s.k = 0
        s.d.push([s.x, 0])
      }
      for (const d of s.d) d[1] += 340 * dt * 0.62
      s.d = s.d.filter((d) => d[1] < 900)
      const y = s.x < 620 ? 1 : -1
      s.fd = this.ff(s, y)
      if (s.sn) siren(s.fd * (1 + 0.12 * Math.sign(sin(s.t * 5))), clamp(1 - abs(s.x - 620) / 900, 0.08, 1))
    },
    draw(s) {
      for (const d of s.d) C(d[0], GY - 50, d[1], null, alfa("#e8412a", clamp(1 - d[1] / 760, 0, 0.85)), 3)
      const x = s.x,
        y = GY + 4
      R(x - 86, y - 92, 120, 78, "#fff", 8)
      Pg(
        [
          [x + 34, y - 74],
          [x + 62, y - 74],
          [x + 82, y - 44],
          [x + 82, y - 14],
          [x + 34, y - 14],
        ],
        "#fff",
      )
      Pg(
        [
          [x + 40, y - 68],
          [x + 59, y - 68],
          [x + 74, y - 45],
          [x + 40, y - 45],
        ],
        "#bfe3ff",
      )
      R(x - 86, y - 44, 168, 9, K.kir)
      R(x - 40, y - 82, 9, 30, K.kir)
      R(x - 51, y - 71, 31, 9, K.kir)
      R(x - 6, y - 102, 26, 10, sin(zaman * 14) > 0 ? K.kir : K.mav, 4)
      for (const q of [-54, 46]) {
        C(x + q, y - 11, 14, K.ink)
        C(x + q, y - 11, 6, "#c8d2ea")
      }
      insan(620, GY + 70, 130, K.mav, { w: s.vo ? zaman * 6 : 0 })
      const yk = s.x < 620
      E(yk ? "yaklaşıyor" : "uzaklaşıyor", 620, GY - 88)
      R(40, 24, 820, 104, "#fffffff2", 12)
      T("Kaynak", 60, 48, { c: K.ink })
      T(N(s.f, 0) + " Hz", 60, 86, { s: 30, b: 1, c: K.ink })
      T("Duyduğun", 250, 48, { c: K.ink })
      T(N(s.fd || s.f, 0) + " Hz", 250, 86, { s: 30, b: 1, c: yk ? K.kir : K.mav })
      const p = []
      const fr = (s.fd || s.f) / 1000
      for (let i = 0; i <= 380; i += 2) p.push([460 + i, 76 + sin(i * fr * 0.16 - zaman * 12) * 28])
      L(p, yk ? K.kir : K.mav, 3)
    },
    gor: [
      yapT("Ambulansın önündeki ve arkasındaki dalga aralığını karşılaştır.", (s) => s.v > 0 && s.t > 4, {}, 4.2),
      olcT("Dört farklı hızda duyulan frekansları kaydet.", "v", [0, 60, 120, 180]),
      yapT(
        "Meydan okuma: yaklaşırken duyulan frekansı kaynağınkine eşitle, ama ambulans dursun demeden.",
        (s) => s.v > 0 && abs(SID.doppler.ff(s, 1) - s.f) < 3,
        { v: 50, vo: -50 },
      ),
    ],
    son: "Kaynak yaklaşırken öndeki dalga cepheleri sıkışır; dalga boyu kısalır, frekans artar. Uzaklaşırken tersi olur. Sesin havadaki sürati değişmez. Kaynak ile gözlemci aynı yönde aynı hızla giderse fark oluşmaz.",
    fm: "f_g = fₖ · (v ± v_g) / (v ∓ v_k)",
    an: [
      [
        "Uzak galaksilerin ışığının kırmızıya kayması neyi gösterir?",
        ["Bizden uzaklaştıklarını", "Bize yaklaştıklarını", "Soğuduklarını", "Işığın yavaşladığını"],
        "Dalga boyu uzamıştır.",
      ],
      [
        "Ambulansla aynı yönde, önünde ve aynı hızda giden sürücü sireni nasıl duyar?",
        ["Kaynağın frekansıyla", "Daha tiz", "Daha pes", "Hiç duymaz"],
        "Aradaki uzaklık değişmez.",
      ],
    ],
    gun: "Hız radarı, kan akışını ölçen Doppler ultrason ve yarasalar aynı olayı kullanır.",
  })

  const EM = [
    [3, 6, "Radyo", "radyo, TV, MR", K.yes],
    [6, 9.5, "", "", K.yes],
    [9.5, 11.5, "Mikrodalga", "Wi-Fi, radar, fırın", K.mav],
    [11.5, 14.6, "Kızılötesi", "termal kamera, kumanda", K.kir],
    [14.6, 14.88, "Görünür", "gözümüz, fotosentez", "#ffffff"],
    [14.88, 16.5, "Morötesi", "bronzluk, sterilizasyon", K.mor],
    [16.5, 19.5, "X ışını", "röntgen, güvenlik", "#3f7dff"],
    [19.5, 22, "Gama", "kanser tedavisi, uzay", "#ff8fb0"],
  ]
  SIM("emdalga", {
    g,
    u,
    k: "12.3.2",
    ad: "Elektromanyetik spektrum gezgini",
    bg: "koyu",
    bag: "Radyo, mikrodalga fırın, gözünün gördüğü ışık, röntgen… Hepsi aynı dalganın farklı tonları. Frekans düğmesini çevirerek hepsini tek tek ziyaret et.",
    soru: "Radyo dalgası ile gama ışını arasında ne aynı, ne farklıdır?",
    tah: [
      "Boşlukta hangisi en hızlıdır?",
      ["Hepsi aynı hızda", "Gama ışını", "Radyo dalgası", "Görünür ışık"],
      "Elektromanyetik dalgalar boşlukta c ile yayılır.",
    ],
    v: () => ({ e: 14.7, t: 0 }),
    ui: [["s", "e", "log₁₀ f (Hz)", 3.5, 21.5, 0.05, ""]],
    bl: (s) => EM.find((b) => s.e >= b[0] && s.e < b[1]) || EM[7],
    ol: {
      f: ["Frekans", "Hz", (s) => 10 ** s.e],
      l: ["Dalga boyu", "m", (s) => 3e8 / 10 ** s.e],
      E: ["Foton enerjisi", "eV", (s) => 4.136e-15 * 10 ** s.e],
    },
    gr: ["f", "E"],
    step(s, dt) {
      s.t += dt
    },
    draw(s) {
      const b = this.bl(s),
        nm = 3e17 / 10 ** s.e,
        c = b[2] == "Görünür" ? renk(nm) : b[4],
        k = 0.012 * 1.22 ** (s.e - 3.5),
        x0 = 60,
        y = 165,
        P = (z, a, m) => [x0 + z, y - a - m * 0.0 + 0, m]
      const eP = [],
        bP = []
      for (let z = 0; z <= 780; z += min(4, 0.5 / k + 0.5)) {
        const v = sin(z * k - s.t * 4)
        eP.push([x0 + z, y - v * 82])
        bP.push([x0 + z + v * 30, y + v * 30])
      }
      for (let z = 0; z <= 780; z += 16) {
        const v = sin(z * k - s.t * 4)
        L(
          [
            [x0 + z, y],
            [x0 + z, y - v * 82],
          ],
          alfa("#ff5a3c", 0.4),
          2,
        )
        L(
          [
            [x0 + z, y],
            [x0 + z + v * 30, y + v * 30],
          ],
          alfa("#6fd3ff", 0.45),
          2,
        )
      }
      ok(x0 - 20, y, x0 + 810, y, "#fff", 3)
      L(eP, K.kir, 4)
      L(bP, K.ac, 4)
      T("E: elektrik alan", x0, y - 104, { c: "#ff9a80", b: 1 })
      T("B: manyetik alan", x0 + 190, y - 104, { c: K.ac, b: 1 })
      T("yayılma: c = 3·10⁸ m/s", x0 + 400, y - 104)
      const X_ = (e) => 50 + ((e - 3) / 19) * 800
      for (const q of EM) {
        const a = X_(q[0]),
          z = X_(q[1])
        if (q[2] == "Görünür") {
          for (let i = 0; i <= z - a; i++) R(a + i, 300, 1.5, 56, renk(700 - (i / (z - a)) * 300))
        } else R(a, 300, z - a + 0.5, 56, alfa(q[4], 0.75))
      }
      EM.forEach((q, i) => {
        if (q[2] && (FS < 1.2 || i % 2 == 0 || q[2] == "Görünür"))
          T(q[2], X_((q[0] + (i == 0 ? 9.5 : q[1])) / 2), i == 4 ? 288 : 329, {
            a: "center",
            s: 14,
            b: 1,
            c: "#fff",
          })
      })
      const sx = X_(s.e)
      Pg(
        [
          [sx - 11, 376],
          [sx + 11, 376],
          [sx, 358],
        ],
        "#fff",
      )
      L(
        [
          [sx, 296],
          [sx, 358],
        ],
        "#fff",
        3,
      )
      R(50, 392, 800, 110, "#ffffff14", 12)
      C(104, 447, 34, c)
      const ad = b[2] || "Radyo",
        ku = b[3] || "radyo, TV, MR, telefon"
      T(ad, 156, 424, { s: 25, b: 1 })
      T("Kullanım: " + ku, 156, 456)
      const l = 3e8 / 10 ** s.e
      T(
        "λ = " +
          (l >= 1000
            ? N(l / 1000, 1) + " km"
            : l >= 1
              ? N(l, 1) + " m"
              : l >= 1e-3
                ? N(l * 1000, 1) + " mm"
                : l >= 1e-6
                  ? N(l * 1e6, 1) + " µm"
                  : l >= 1e-9
                    ? N(l * 1e9, 0) + " nm"
                    : N(l * 1e12, 2) + " pm") +
          "     f = " +
          N(10 ** s.e) +
          " Hz" +
          ((b[2] == "Morötesi" && s.e > 15.4) || s.e > 16.5 ? "     iyonlaştırıcı" : ""),
        156,
        484,
      )
    },
    drag(s, x, y, f) {
      if (f != "u" && y > 270) s.e = clamp(round((3 + ((x - 50) / 800) * 19) * 20) / 20, 3.5, 21.5)
    },
    gor: [
      yapT(
        "Görünür bölgede kırmızıyı bul.",
        (s) => {
          const n = 3e17 / 10 ** s.e
          return n > 625 && n < 720
        },
        { e: 14.65 },
      ),
      yapT(
        "İnsan saçı kalınlığında (yaklaşık 0,1 mm) dalga boyunu bul.",
        (s) => {
          const l = 3e8 / 10 ** s.e
          return l > 6e-5 && l < 1.6e-4
        },
        { e: 12.5 },
      ),
      yapT("Hastane röntgeninin bölgesine git.", (s) => SID.emdalga.bl(s)[2] == "X ışını", { e: 18 }),
      yapT(
        "Meydan okuma: foton enerjisi 1 MeV dolayında (0,8-1,25 MeV) bir ışıma seç.",
        (s) => {
          const E_ = 4.136e-15 * 10 ** s.e
          return E_ > 8e5 && E_ < 1.25e6
        },
        { e: 20.4 },
      ),
    ],
    son: "Elektromanyetik dalgalar birbirine dik değişen elektrik ve manyetik alanlardan oluşur, enine dalgadır, yayılmak için ortam istemez ve boşlukta hepsi c hızındadır. Frekans büyüdükçe dalga boyu küçülür, foton enerjisi artar. İvmeli yükler tarafından üretilir.",
    fm: "c = λ·f,  E = h·f",
    an: [
      [
        "Wi-Fi sinyali ile X ışınının sağlık riski neden aynı değildir?",
        [
          "X ışını fotonları atomları iyonlaştıracak enerjidedir, Wi-Fi fotonları değildir",
          "Wi-Fi daha hızlıdır",
          "X ışını mekanik dalgadır",
          "Wi-Fi’ın genliği yoktur",
        ],
        "Foton enerjileri arasında milyonlarca kat fark vardır.",
      ],
      [
        "Termal kamera karanlıkta insanı nasıl görür?",
        [
          "Vücudun yaydığı kızılötesi ışımayı algılayarak",
          "Ay ışığını yükselterek",
          "X ışını göndererek",
          "Sesi dinleyerek",
        ],
        "37 °C’deki cisim en çok ≈9 µm’de ışır.",
      ],
    ],
    gun: "Türkiye’nin Doğu Anadolu Gözlemevi (DAG) teleskobu hem görünür hem kızılötesi bölgede gözlem için tasarlandı.",
  })

  u = "Atom fiziği ve radyoaktivite"
  SIM("rutherford", {
    g,
    u,
    k: "12.4.1",
    ad: "Altın levha ve bir gülle",
    bg: "koyu",
    bag: "Rutherford sonucu görünce “Kâğıt mendile gülle attınız ve gülle geri döndü” demişti. Önce üzümlü kek modelini dene, sonra çekirdekli atomu. Aynı alfa ışını, bambaşka sonuç.",
    soru: "Alfa taneciklerinin çok azının geri dönmesi atom hakkında ne söyler?",
    tah: [
      "Alfa taneciklerinin çoğunun sapmadan geçmesi neyi gösterir?",
      [
        "Atomun büyük bölümünün boş olduğunu",
        "Atomun dolu olduğunu",
        "Elektronların ağır olduğunu",
        "Alfaların yüksüz olduğunu",
      ],
      "Çekirdek, atomun yaklaşık on binde biri büyüklüğündedir.",
    ],
    v: () => ({ m: "t", Z: 79, E: 5, p: [], n: 0, b: 0, g: 0, k: 0 }),
    rs: 1,
    ui: [
      [
        "c",
        "m",
        "Atom modeli",
        [
          ["t", "Thomson"],
          ["r", "Rutherford"],
        ],
      ],
      ["s", "Z", "Çekirdeğin yükü", 10, 90, 1, "e"],
      ["s", "E", "Alfanın enerjisi", 2, 10, 1, "MeV"],
    ],
    ol: {
      n: ["Gönderilen alfa", "", (s) => s.n, 0],
      g: ["90° üstü sapan", "", (s) => s.g, 0],
      o: ["Geri dönenlerin oranı", "%", (s) => (s.n ? (s.g / s.n) * 100 : 0), 1],
      d: ["En çok yaklaşma", "fm", (s) => (s.m == "r" ? (2 * s.Z * 1.44) / s.E : null), 1],
    },
    gr: ["n", "g"],
    step(s, dt) {
      s.k += dt
      if (s.k > 0.05) {
        s.k = 0
        s.p.push({ x: 30, y: 260 + (rnd() - 0.5) * 330, vx: 260, vy: 0, z: [] })
      }
      const Q = (s.Z / s.E) * 1.6e5 * 0.24
      for (const p of s.p) {
        for (let i = 0; i < 6; i++) {
          const d = dt / 6,
            dx = p.x - 460,
            dy = p.y - 260,
            r2 = dx * dx + dy * dy
          if (s.m == "r") {
            const r = sqrt(r2),
              a = Q / max(30, r2)
            p.vx += ((a * dx) / r) * d * 9
            p.vy += ((a * dy) / r) * d * 9
          } else if (r2 < 170 ** 2) {
            const r = sqrt(r2)
            p.vx += ((dx / 170) * 0.5 * d * s.Z) / 79
            p.vy += ((dy / 170) * 0.8 * d * s.Z) / 79
          }
          p.x += p.vx * d
          p.y += p.vy * d
        }
        p.z.push([p.x, p.y])
        if (p.z.length > 130) p.z.shift()
        if (p.x > 880 || p.x < 10 || p.y < -60 || p.y > 580) {
          p.o = 1
          s.n++
          if (p.vx < 0) s.g++
        }
      }
      s.p = s.p.filter((p) => !p.o)
    },
    draw(s) {
      const cx = 460,
        cy = 260
      if (s.m == "t") {
        C(cx, cy, 170, rg(cx, cy, 170, "#ff8a6066", "#ff8a6033"))
        C(cx, cy, 170, null, "#ff9a80", 2)
        for (let i = 0; i < 26; i++) {
          const a = i * 2.4,
            r = 30 * sqrt(i)
          C(cx + cos(a) * r, cy + sin(a) * r, 7, K.ac)
          T("−", cx + cos(a) * r, cy + sin(a) * r + 1, { a: "center", c: K.ink, s: 13 / max(1, FS * 0.8), b: 1 })
        }
      } else {
        for (let i = 0; i < 3; i++) {
          X.strokeStyle = "#8fb0ff66"
          X.lineWidth = 2
          X.beginPath()
          X.ellipse(cx, cy, 185, 70, (i * PI) / 3, 0, TAU)
          X.stroke()
          const a = zaman * 2 + i * 2,
            u_ = cos(a) * 185,
            v = sin(a) * 70
          C(
            cx + u_ * cos((i * PI) / 3) - v * sin((i * PI) / 3),
            cy + u_ * sin((i * PI) / 3) + v * cos((i * PI) / 3),
            6,
            K.ac,
          )
        }
        C(cx, cy, 34, rg(cx, cy, 34, "#ffd24a", "#ffd24a00"))
        top_(cx, cy, 9, K.kir)
      }
      for (const p of s.p) {
        L(p.z, p.vx < 0 ? "#ff5a3caa" : "#ffd24a66", 2)
        C(p.x, p.y, 4, p.vx < 0 ? K.kir : K.sar)
      }
      R(20, cy - 190, 16, 380, "#5b688f", 4)
      T("α kaynağı", 44, cy - 204)
      E("Gönderilen " + s.n + "  ·  geri dönen " + s.g, 450, 30, "#ffd24a", K.ink, 18)
      E(s.m == "t" ? "Thomson: artı yük yayılmış" : "Rutherford: artı yük çekirdekte (ölçeksiz)", 450, 496)
    },
    gor: [
      yapT(
        "Thomson modeline en az 60 alfa gönder: geri dönen var mı?",
        (s) => s.m == "t" && s.n >= 60,
        { m: "t" },
        9,
      ),
      yapT(
        "Rutherford modeline geç, geri dönen ilk alfayı yakala.",
        (s) => s.m == "r" && s.g >= 1,
        { m: "r" },
        16,
      ),
      yapT(
        "Meydan okuma: alfaların en az %5’ini geri çevir (en az 80 alfa).",
        (s) => s.m == "r" && s.n >= 80 && s.g / s.n >= 0.05,
        { m: "r", Z: 90, E: 2 },
        14,
      ),
    ],
    son: "Thomson modelinde yayılmış artı yük alfaları geri çeviremez. Gözlenen büyük sapmalar, artı yükün ve kütlenin çok küçük bir çekirdekte toplandığını gösterir. Ancak bu model, elektronun ışıyarak çekirdeğe düşmemesini ve çizgi spektrumlarını açıklayamadı; Bohr modeli bu soruyla doğdu.",
    fm: "½mv² = k·(2e)(Ze)/d_en yakın",
    an: [
      [
        "Alfa enerjisi artırılınca geri dönenlerin oranı azalıyor. Neden?",
        [
          "Hızlı alfa çekirdeğe yaklaşsa da daha az sapar",
          "Çekirdek küçülür",
          "Alfanın yükü azalır",
          "Elektronlar alfaları durdurur",
        ],
        "Etkileşim süresi kısalır, itme yolu az değiştirir.",
      ],
      [
        "Bir modelin yerini yenisine bırakması bilim için ne anlatır?",
        [
          "Modeller yeni kanıtlarla sınanır ve geliştirilir",
          "Eski bilim insanları yetersizdi",
          "Bilimsel bilgi değersizdir",
          "Son model kesin gerçektir",
        ],
        "Bilimsel bilgi değişime açıktır.",
      ],
    ],
    gun: "Aynı “çarpıp saçılma” yöntemi, bugün protonun içindeki kuarkları bulmakta da kullanılır.",
  })

  SIM("bohr", {
    g,
    u,
    k: "12.4.1",
    ad: "Atomun parmak izi: Bohr",
    bg: "koyu",
    bag: "Güneş’e hiç gitmeden orada helyum olduğunu nasıl bildik? Işığındaki çizgilerden. Hidrojenin elektronunu katlar arasında zıplat, her zıplayışın kendi rengini bıraktığını gör.",
    soru: "Atom neden her rengi değil, yalnızca belirli renkleri yayar?",
    tah: [
      "Temel hâldeki hidrojeni uyarmak için 10,0 eV’luk foton yeterli midir?",
      [
        "Hayır, tam 10,2 eV’luk olmalı",
        "Evet, fazlası ısıya dönüşür",
        "Evet, her foton uyarır",
        "Hayır, en az 13,6 eV olmalı",
      ],
      "Foton ya tam fark kadar enerji taşır ya da soğurulmaz.",
    ],
    v: () => ({ n: 1, a: 0, f: null, c: [], d: 3, y: 2 }),
    ui: [
      ["s", "d", "Üst düzey", 2, 6, 1, ""],
      ["s", "y", "Alt düzey", 1, 5, 1, ""],
      ["b", "uy", "Uyar (üst düzeye çıkar)"],
      ["b", "in", "Aşağı atla, foton yay"],
    ],
    En: (n) => -13.6 / n / n,
    act: {
      uy: (s) => {
        if (s.d > s.y) {
          s.n = s.d
          s.f = null
        }
      },
      in: (s) => {
        if (s.n > s.y) {
          const E_ = SID.bohr.En(s.n) - SID.bohr.En(s.y)
          s.f = { t: 0, l: 1240 / E_ }
          s.c.push([1240 / E_, s.n, s.y])
          s.sg = [s.n, s.y]
          s.n = s.y
        }
      },
    },
    ol: {
      u: ["Üst düzey", "", (s) => s.d, 0],
      a: ["Alt düzey", "", (s) => s.y, 0],
      E: ["Foton enerjisi", "eV", (s) => (s.d > s.y ? SID.bohr.En(s.d) - SID.bohr.En(s.y) : null)],
      l: ["Dalga boyu", "nm", (s) => (s.d > s.y ? 1240 / (SID.bohr.En(s.d) - SID.bohr.En(s.y)) : null), 0],
    },
    gr: ["E", "l"],
    step(s, dt) {
      s.a += (dt * 5) / s.n
      if (s.f) s.f.t += dt
    },
    draw(s) {
      const cx = 230,
        cy = 250,
        r = (n) => 14 + n * n * 5.4
      for (let n = 1; n <= 6; n++) {
        C(cx, cy, r(n), null, n == s.n ? "#ffd24a" : "#8fb0ff66", n == s.n ? 3 : 1.6)
        if (n > 1) T("n=" + n, cx + r(n) * 0.71 + 4, cy - r(n) * 0.71 - 6, { s: 13 })
      }
      top_(cx, cy, 10, K.kir)
      C(cx + cos(s.a) * r(s.n), cy + sin(s.a) * r(s.n), 9, K.ac, "#fff", 2)
      if (s.f && s.f.t < 2.4) {
        const l = s.f.l,
          c = renk(l),
          x = cx + 40 + s.f.t * 300,
          p = []
        for (let i = 0; i < 70; i++)
          p.push([x + i, cy + 90 + sin(i * 0.35 * clamp(500 / l, 0.4, 3)) * 12 * sin((i / 70) * PI)])
        L(p, c, 4)
      }
      const ex = 530,
        ey = (E_) => 84 - (E_ / 13.6) * 300
      for (let n = 1; n <= 6; n++) {
        const y = ey(this.En(n))
        L(
          [
            [ex, y],
            [ex + 165, y],
          ],
          n == s.n ? K.sar : "#fff",
          n > 3 ? 2 : 3,
        )
        if (n < 4) T("n=" + n + "   " + N(this.En(n), 2) + " eV", ex + 174, y + (n == 3 ? 7 : 0), { s: 14 })
      }
      T("n=4, 5, 6", ex + 174, 92, { s: 14 })
      L(
        [
          [ex, 84],
          [ex + 165, 84],
        ],
        "#8fa2ff",
        1.5,
        [5, 5],
      )
      T("0 eV (iyonlaşma)", ex + 174, 66, { s: 14 })
      if (s.sg) {
        const c = renk(s.f?.l || 500)
        ok(
          ex + 95,
          ey(this.En(s.sg[0])),
          ex + 95,
          ey(this.En(s.sg[1])) - 3,
          c == "#6b2030" || c == "#6a4a9a" ? "#fff" : c,
          5,
        )
      }
      R(50, GY + 20, 800, 46, "#05081c", 5)
      for (const [l] of s.c) {
        if (l >= 380 && l <= 750) R(50 + ((l - 380) / 370) * 800 - 2, GY + 20, 5, 46, renk(l))
      }
      for (const l of [400, 500, 600, 700])
        T(l + " nm", 50 + ((l - 380) / 370) * 800, GY + 80, { a: "center", s: 13 })
      const q = s.c[s.c.length - 1]
      E(
        q
          ? q[1] +
              " → " +
              q[2] +
              ": " +
              N(q[0], 0) +
              " nm " +
              (q[0] < 380 ? "(morötesi)" : q[0] > 750 ? "(kızılötesi)" : "(görünür)")
          : "Önce uyar, sonra aşağı atlat",
        450,
        24,
        "#ffd24a",
        K.ink,
        18,
      )
    },
    gor: [
      [
        "Kırmızı hidrojen çizgisini (656 nm) üret.",
        (s) => s.c.some((c) => abs(c[0] - 656) < 2),
        (s) => {
          ayar("d", 3)
          ayar("y", 2)
          eylem("uy")
          eylem("in")
        },
      ],
      [
        "Balmer serisinden dört görünür çizgiyi de topla (alt düzey 2).",
        (s) => new Set(s.c.filter((c) => c[2] == 2).map((c) => c[1])).size >= 4,
        (s) => {
          for (const d of [3, 4, 5, 6]) {
            ayar("d", d)
            eylem("uy")
            eylem("in")
          }
        },
      ],
      [
        "Meydan okuma: morötesi (Lyman) bir çizgi üret ve enerjisini kaydet.",
        (s, Q) => s.c.some((c) => c[2] == 1) && Q.some((r) => r.E > 10),
        (s) => {
          ayar("d", 2)
          ayar("y", 1)
          eylem("uy")
          eylem("in")
          kaydet()
        },
      ],
    ],
    son: "Elektron yalnızca belirli enerji düzeylerinde bulunur. Üst düzeyden alta inerken aradaki fark kadar enerjili tek bir foton yayar. Her elementin düzeyleri farklı olduğundan çizgi spektrumu onun parmak izidir.",
    fm: "Eₙ = −13,6/n² eV,  hf = E_üst − E_alt",
    an: [
      [
        "n = 4 düzeyindeki çok sayıda hidrojen atomundan en çok kaç farklı çizgi gözlenir?",
        ["6", "3", "4", "12"],
        "4·3/2 = 6 geçiş.",
      ],
      [
        "Güneş spektrumundaki koyu çizgiler nasıl oluşur?",
        [
          "Güneş atmosferindeki atomlar belirli dalga boylarını soğurduğu için",
          "Güneş’in o renkleri üretmemesi nedeniyle",
          "Prizma hatasından",
          "Ay’ın gölgesinden",
        ],
        "Soğurma çizgileri elementleri ele verir.",
      ],
    ],
    gun: "Sokak lambasının sarısı sodyumun, havai fişek renkleri metallerin enerji düzeylerinden gelir.",
  })

  SIM("hubble", {
    g,
    u,
    k: "12.4.2",
    ad: "Genişleyen evren",
    bg: "uzay",
    bag: "Üzümlü kek fırında kabarırken her üzüm öbürlerinin kendinden uzaklaştığını görür. Hangi üzümde otursan aynı. Galaksini seç, ötekilerin nasıl kaçtığını izle.",
    soru: "Bütün galaksiler bizden kaçıyorsa evrenin merkezinde miyiz?",
    tah: [
      "İki kat uzaktaki galaksi bizden hangi hızla uzaklaşır?",
      ["İki kat", "Aynı", "Yarı", "Dört kat"],
      "Hubble-Lemaître Yasası: v = H·d.",
    ],
    v: () => ({
      a: 1,
      H: 70,
      m: 0,
      go: 1,
      g: YL.slice(20, 44)
        .map((p, i) => [(p[0] - 0.5) * 700, (p[1] - 0.5) * 380, p[2], i])
        .map((q, i) => (i ? q : [0, 0, 0.3, 0])),
      s2: 5,
    }),
    rk: ["g"],
    ui: [
      ["b", "go", "Genişlemeyi durdur / sürdür"],
      ["s", "H", "Hubble sabiti", 50, 100, 5, "km/s/Mpc"],
      ["b", "bk", "Bakış galaksisini değiştir"],
      ["b", "bs", "Zamanı başa sar"],
    ],
    act: {
      go: (s) => (s.go = !s.go),
      bk: (s) => {
        s.m = (s.m + 1) % s.g.length
        if (s.m == s.s2) s.m = (s.m + 1) % s.g.length
        s.dg = 1
      },
      bs: (s) => {
        s.a = 0.15
      },
    },
    dd: (s) => hypot(s.g[s.m][0] - s.g[s.s2][0], s.g[s.m][1] - s.g[s.s2][1]) * s.a * 0.5,
    ol: {
      d: ["Seçili galaksinin uzaklığı", "Mpc", (s) => SID.hubble.dd(s), 0],
      v: ["Uzaklaşma hızı", "km/s", (s) => SID.hubble.dd(s) * s.H, 0],
      z: ["Kırmızıya kayma (656 nm çizgisi)", "nm", (s) => 656 * (1 + (SID.hubble.dd(s) * s.H) / 3e5), 1],
      y: ["1/H (yaklaşık yaş)", "milyar yıl", (s) => 978 / s.H, 1],
    },
    gr: ["d", "v"],
    step(s, dt) {
      if (s.go && s.a < 1.5) s.a += ((dt * 0.05 * s.H) / 70) * max(0.4, s.a)
    },
    draw(s) {
      const M = s.g[s.m],
        P = (q) => [450 + (q[0] - M[0]) * s.a, 235 + (q[1] - M[1]) * s.a],
        ko = s.a
      for (let i = -9; i <= 9; i++) {
        L(
          [
            [450 + i * 90 * ko, BT],
            [450 + i * 90 * ko, BB],
          ],
          "#8fa2ff2a",
          1.5,
        )
        L(
          [
            [BL, 235 + i * 90 * ko],
            [BR, 235 + i * 90 * ko],
          ],
          "#8fa2ff2a",
          1.5,
        )
      }
      s.g.forEach((q, i) => {
        const [x, y] = P(q),
          d = hypot(x - 450, y - 235)
        dondur(x, y, q[2] * 6 + zaman * 0.1, () => {
          const c = mix("#9fc8ff", "#ff5a3c", clamp(d / 420, 0, 1))
          C(0, 0, 24, rg(0, 0, 24, alfa(c, 0.7), alfa(c, 0)))
          for (let k = 0; k < 26; k++) {
            const t = (k / 26) * 4,
              b = (k % 2) * PI
            C(cos(t + b) * t * 5, sin(t + b) * t * 2.6, 1.7, c)
          }
          C(0, 0, 4, "#fff")
        })
        if (i != s.m && d > 8) {
          const f = d * 0.16
          ok(x, y, x + ((x - 450) / d) * f, y + ((y - 235) / d) * f, K.sar, 3)
        }
      })
      C(450, 235, 34, null, K.yes, 4)
      E("buradan bakıyorsun", 450, 284, "#0f8f5a", "#fff")
      const [x, y] = P(s.g[s.s2])
      C(x, y, 30, null, K.sar, 4)
      E(N(this.dd(s), 0) + " Mpc, " + N(this.dd(s) * s.H, 0) + " km/s", x, y - 44, "#ffd24a")
      R(50, GY + 18, 800, 52, "#05081c", 6)
      for (let i = 0; i < 800; i += 2) R(50 + i, GY + 18, 2.2, 52, alfa(renk(400 + (i / 800) * 330), 0.6))
      const l = 656 * (1 + (this.dd(s) * s.H) / 3e5)
      const X_ = (n) => 50 + ((n - 400) / 330) * 800
      L(
        [
          [X_(656), GY + 18],
          [X_(656), GY + 44],
        ],
        "#fff",
        3,
      )
      T("laboratuvar", X_(656) - 6, GY + 30, { a: "right", s: 13 })
      L(
        [
          [X_(l), GY + 44],
          [X_(l), GY + 70],
        ],
        K.ink,
        4,
      )
      T("galaksi: " + N(l, 0) + " nm", X_(l) - 8, GY + 58, { a: "right", s: 13, c: "#fff" })
    },
    drag(s, x, y, f) {
      if (f != "d") return
      const M = s.g[s.m]
      let b = 34
      s.g.forEach((q, i) => {
        const d = hypot(450 + (q[0] - M[0]) * s.a - x, 235 + (q[1] - M[1]) * s.a - y)
        if (d < b && i != s.m) {
          b = d
          s.s2 = i
        }
      })
    },
    gor: [
      [
        "Beş farklı galaksiye dokunup uzaklık ve hızı kaydet.",
        (s, Q) => new Set(Q.map((r) => N(r.d, 0))).size >= 5,
        (s) => {
          s.go = 0
          for (const i of [3, 7, 9, 12, 16]) {
            s.s2 = i
            kaydet()
          }
        },
      ],
      yapT("Başka bir galaksiye geç: oradan bakınca da herkes kaçıyor mu?", (s) => s.dg, {}, 0.2, "bk"),
      yapT("Zamanı başa sar ve galaksilerin birbirine yaklaştığını gör.", (s) => s.a < 0.3, {}, 0.1, "bs"),
    ],
    son: "Galaksilerin uzaklaşma hızı uzaklıklarıyla orantılıdır; uzayın kendisi genişler, merkez yoktur. Geriye sarınca evrenin yaklaşık 13,8 milyar yıl önce çok sıcak ve yoğun olduğu görülür: Büyük Patlama. Diğer kanıtlar kozmik mikrodalga artalan ışıması ve hafif elementlerin bolluğudur.",
    fm: "v = H·d",
    an: [
      [
        "Hangisi Büyük Patlama kuramının kanıtı değildir?",
        [
          "Güneş’in sarı görünmesi",
          "Kozmik mikrodalga artalan ışıması",
          "Galaksilerin kırmızıya kayması",
          "Hidrojen ve helyumun evrendeki oranı",
        ],
        "Yıldız rengi sıcaklığıyla ilgilidir.",
      ],
      [
        "v-d grafiğinin eğimi büyük olsaydı evrenin yaşı için hangi sonuca varılırdı?",
        ["Daha genç", "Daha yaşlı", "Aynı", "Belirlenemez"],
        "Yaş yaklaşık 1/H’dir.",
      ],
    ],
    gun: "Eski tüplü televizyonların karıncalanmasının küçük bir bölümü, Büyük Patlama’dan kalan ışımadandı.",
  })

  const IZ = {
    i: ["İyot-131", 8, "gün"],
    c: ["Karbon-14", 5730, "yıl"],
    t: ["Teknesyum-99m", 6, "saat"],
    r: ["Radon-222", 3.8, "gün"],
    co: ["Kobalt-60", 5.3, "yıl"],
    p: ["Fosfor-32", 14.3, "gün"],
    au: ["Altın-198", 2.7, "gün"],
  }
  SIM("yari", {
    g,
    u,
    k: "12.4.3",
    ad: "Yarı ömür: 400 zar",
    bg: "koyu",
    bag: "Göbeklitepe’de bulunan bir kömür parçasının yaşını nasıl biliyoruz? Tek bir çekirdeğin ne zaman bozunacağını kimse bilemez ama 400’ünün davranışı şaşmaz bir eğri çizer.",
    soru: "Rastgele olaylardan nasıl kesin bir saat elde edilir?",
    tah: ["3 yarı ömür sonunda çekirdeklerin kaçta kaçı kalır?", ["1/8", "1/3", "1/6", "0"], "½·½·½."],
    v: () => ({ z: "i", t: 0, go: 0, n: null, h: [[0, 400]] }),
    rs: 1,
    ui: [
      ["b", "go", "Zamanı akıt / durdur"],
      ["c", "z", "İzotop", Object.entries(IZ).map(([k, v]) => [k, v[0]])],
    ],
    act: { go: (s) => (s.go = !s.go) },
    ol: {
      t: ["Geçen süre", "", (s) => s.t * IZ[s.z][1], 1],
      y: ["Geçen yarı ömür", "", (s) => (G_(s, "T") ? null : s.t), 2],
      n: ["Kalan çekirdek", "", (s) => (s.n ? s.n.filter((q) => q).length : 400), 0],
      o: ["Kalan oran", "%", (s) => (s.n ? s.n.filter((q) => q).length : 400) / 4, 1],
    },
    gr: ["t", "n"],
    step(s, dt) {
      s.n ??= Array(400).fill(1)
      if (!s.go || s.t >= 6) return
      const d = dt * 0.35
      s.t += d
      const p = 1 - pow(0.5, d)
      s.n = s.n.map((q) => (q && rnd() > p ? 1 : 0))
      iz(s, s.t * IZ[s.z][1], s.n.filter((q) => q).length)
    },
    draw(s) {
      const n = s.n || []
      for (let i = 0; i < 400; i++) {
        const x = 52 + (i % 20) * 20,
          y = 62 + floor(i / 20) * 20
        C(x, y, 8, n[i] !== 0 ? K.sar : "#3b4386")
        if (n[i] !== 0) C(x - 2, y - 2, 3, "#fff8")
      }
      const [ad, Tm, e] = IZ[s.z],
        k = n.length ? n.filter((q) => q).length : 400
      const P = [...Array(61)].map((_, i) => [(i / 10) * Tm, 400 * pow(0.5, i / 10)])
      plot(
        480,
        40,
        400,
        280,
        [
          ...(G_(s, "T") ? [] : [{ p: P, c: "#8b9bd0", w: 2, k: [6, 5], n: "beklenen" }]),
          ser(s, 1, K.kir, "ölçülen"),
        ],
        { xl: "süre (" + e + ")", yl: "kalan çekirdek", x1: 6 * Tm, y1: 400 },
      )
      E(
        G_(s, "T") ? "Bilinmeyen izotop" : ad + "   T½ = " + N(Tm, Tm < 100 ? 1 : 0) + " " + e,
        680,
        348,
        "#ffd24a",
        K.ink,
        17,
      )
      E("Süre " + N(s.t * Tm, Tm > 100 ? 0 : 1) + " " + e + "  ·  kalan " + k, 680, 386)
      T("sarı: bozunmamış   koyu: bozunmuş", 52, 476, { s: 14 })
    },
    gor: [
      yapT(
        "Zamanı akıt ve çekirdeklerin yarısı bozununca durdur (180-220 arası).",
        (s) => !s.go && s.n && s.t > 0.2 && ((q) => q >= 180 && q <= 220)(s.n.filter((x) => x).length),
        {},
      ).with(2, (s) => {
        yenile()
        s = SS
        eylem("go")
        for (let i = 0; i < 4000 && (!s.n || s.n.filter((x) => x).length > 205); i++) SID.yari.step(s, 0.01)
        eylem("go")
      }),
      [
        "Dört farklı anda kalan çekirdek sayısını kaydet.",
        (s, Q) => new Set(Q.map((r) => N(r.t, 1))).size >= 4,
        (s) => {
          yenile()
          eylem("go")
          for (let i = 0; i < 4; i++) {
            kos(2.5)
            kaydet()
          }
        },
      ],
      yapT(
        "Karbon-14’e geç: %25 kalan bir kömür kaç yaşındadır? Eğriden oku (11 000-12 000 yıl arasında durdur).",
        (s) => s.z == "c" && !s.go && s.t * 5730 > 11000 && s.t * 5730 < 12000,
        { z: "c" },
      ).with(2, (s) => {
        ayar("z", "c")
        s = SS
        eylem("go")
        for (let i = 0; i < 4000 && s.t < 2; i++) SID.yari.step(s, 0.01)
        eylem("go")
      }),
    ],
    son: "Her çekirdeğin belirli bir sürede bozunma olasılığı aynıdır; tek tek öngörülemez ama topluluk düzenli olarak yarılanır. Yarı ömür sıcaklığa, basınca ve miktara bağlı değildir. Az sayıda çekirdek kaldığında ölçülen eğrinin beklenenden sapması artar.",
    fm: "N = N₀ · (½)^(t/T½)",
    an: [
      [
        "Tıpta görüntülemede yarı ömrü 6 saat olan Tc-99m seçilir, 5730 yıl olan C-14 seçilmez. Neden?",
        [
          "Hızla bozunup hastayı uzun süre ışınlamadığı için",
          "Daha ucuz olduğu için",
          "Hiç ışıma yapmadığı için",
          "Daha ağır olduğu için",
        ],
        "Birkaç gün içinde etkinliği yok denecek kadar azalır.",
      ],
      [
        "Dinozor kemiğinin yaşı neden C-14 ile bulunamaz?",
        [
          "66 milyon yılda neredeyse hiç C-14 kalmadığı için",
          "Kemikte karbon olmadığı için",
          "Yarı ömür değiştiği için",
          "Dinozorlar bitki yemediği için",
        ],
        "Yöntem yaklaşık 50 000 yıla kadar kullanılır.",
      ],
    ],
    gun: "Duman algılayıcılarındaki ve tiroit tedavisindeki izotoplar, yarı ömürlerine göre seçilir.",
  })

  const ZR = { al: ["α (alfa)", K.kir], be: ["β (beta)", K.ac], ga: ["γ (gama)", K.sar] },
    MZ = {
      ka: ["Kâğıt", "#f2f5ff", { al: 0, be: 0.95, ga: 1 }],
      am: ["Alüminyum (4 mm)", "#b9c4d8", { al: 0, be: 0.02, ga: 0.93 }],
      ku: ["Kurşun (5 cm)", "#5b688f", { al: 0, be: 0, ga: 0.04 }],
      yk: ["Engel yok", "#000", { al: 1, be: 1, ga: 1 }],
    }
  SIM("zirh", {
    g,
    u,
    k: "12.4.3",
    ad: "Alfa, beta, gama: kim durdurur?",
    bg: "koyu",
    bag: "Nükleer tıp bölümünde üç etiketsiz kaynak karışmış. Elinde kâğıt, alüminyum, kurşun ve bir mıknatıs var. Hangi kaynağın hangi ışımayı yaptığını bul.",
    soru: "Işımaları birbirinden hangi iki deneyle ayırırsın?",
    tah: [
      "Manyetik alanda hiç sapmayan ışıma hangisidir?",
      ["Gama", "Alfa", "Beta", "Hepsi sapar"],
      "Gama yüksüzdür.",
    ],
    v: () => ({
      k: 0,
      o: [
        ["al", "be", "ga"],
        ["ga", "al", "be"],
        ["be", "ga", "al"],
      ][floor(rnd() * 3)],
      e: "yk",
      B: 0,
      p: [],
      c: 0,
      t: 0,
      c0: [0, 0, 0],
    }),
    rk: ["o"],
    ui: [
      [
        "c",
        "k",
        "Kaynak",
        [
          [0, "1. kutu"],
          [1, "2. kutu"],
          [2, "3. kutu"],
        ],
      ],
      ["c", "e", "Engel", Object.entries(MZ).map(([k, v]) => [k, v[0]])],
      [
        "c",
        "B",
        "Manyetik alan",
        [
          [0, "Kapalı"],
          [1, "Açık"],
        ],
      ],
      ["c", "ta", "Tahminin: bu kutu", Object.entries(ZR).map(([k, v]) => [k, v[0]])],
    ],
    ch(s, k) {
      s.p = []
      s.t = 0
      s.c = 0
      if (k == "ta") {
        ;(s.th ??= {})[+s.k] = s.ta
      }
      if (k == "k") s.ta = s.th?.[+s.k]
    },
    ol: {
      k: ["Kutu", "", (s) => +s.k + 1, 0],
      e: ["Engel (0 yok, 1 kâğıt, 2 Al, 3 Pb)", "", (s) => ["yk", "ka", "am", "ku"].indexOf(s.e), 0],
      h: ["Sayaç", "vuru/s", (s) => (s.t > 0.8 ? s.c / (s.t - 0.6) : null), 0],
    },
    gr: ["e", "h"],
    step(s, dt) {
      s.t += dt
      s.q = (s.q || 0) + dt
      while (s.q > 0.02) {
        s.q -= 0.02
        s.p.push({ x: 170, y: 250 + (rnd() - 0.5) * 26, g: rnd() < MZ[s.e][2][s.o[+s.k]], v: 0 })
      }
      const t = s.o[+s.k]
      for (const p of s.p) {
        p.x += dt * 900
        if (+s.B && p.x > 540 && p.x < 680) p.v += dt * { al: -700, be: 3000, ga: 0 }[t]
        p.y += p.v * dt
        if (p.x > 400 && !p.g && p.x < 440) p.o = 1
        if (p.x > 770) {
          p.o = 1
          s.c++
        }
      }
      s.p = s.p.filter((p) => !p.o)
    },
    draw(s) {
      R(40, 180, 130, 140, "#5b688f", 12)
      C(105, 250, 38, K.sar)
      for (let i = 0; i < 3; i++) {
        const a = -PI / 2 + (i * TAU) / 3
        X.fillStyle = K.ink
        X.beginPath()
        X.arc(105, 250, 34, a - 0.52, a + 0.52)
        X.lineTo(105 + cos(a + 0.52) * 11, 250 + sin(a + 0.52) * 11)
        X.arc(105, 250, 11, a + 0.52, a - 0.52, true)
        X.fill()
      }
      C(105, 250, 6, K.ink)
      E(+s.k + 1 + ". kutu", 105, 344)
      if (s.e != "yk") R(410, 110, s.e == "ka" ? 6 : s.e == "am" ? 16 : 46, 280, MZ[s.e][1], 3)
      E(MZ[s.e][0], 425, 416)
      if (+s.B) {
        X.globalAlpha = 0.7
        for (let i = 0; i < 4; i++)
          for (let j = 0; j < 6; j++) {
            const x = 556 + i * 38,
              y = 130 + j * 46
            L(
              [
                [x - 6, y - 6],
                [x + 6, y + 6],
              ],
              "#8fa2ff",
              2.5,
            )
            L(
              [
                [x + 6, y - 6],
                [x - 6, y + 6],
              ],
              "#8fa2ff",
              2.5,
            )
          }
        X.globalAlpha = 1
        E("alan sayfadan içeri", 615, 100)
      }
      for (const p of s.p) C(p.x, p.y, 4, "#fff")
      R(775, 60, 26, 380, "#26305a", 6)
      const n = s.t > 0.8 ? s.c / (s.t - 0.6) : 0
      metre(800, 40 + BT * 0 + 20, N(n, 0), "/s", "sayaç")
      const say_ = s.th ? Object.entries(s.th).filter(([k, v]) => s.o[k] == v).length : 0
      E(
        s.th && Object.keys(s.th).length == 3
          ? say_ == 3
            ? "Üç kaynak da doğru etiketlendi!"
            : say_ + " doğru. Yeniden dene."
          : "Tahminini yandaki düğmelerle işaretle",
        430,
        30,
        say_ == 3 ? "#0f8f5a" : "#ffd24a",
        say_ == 3 ? "#fff" : K.ink,
        18,
      )
    },
    gor: [
      [
        "Her kutuyu en az bir engelle sına ve sayaç değerini kaydet.",
        (s, Q) => new Set(Q.filter((r) => r.e > 0 && r.h != null).map((r) => r.k)).size >= 3,
        (s) => {
          for (const k of [0, 1, 2]) {
            ayar("k", k)
            ayar("e", "ka")
            kos(2)
            kaydet()
          }
        },
      ],
      yapT(
        "Engeli kaldır, mıknatısı aç: hangisi hangi yöne sapıyor?",
        (s) => +s.B && s.e == "yk" && s.t > 1,
        { B: 1, e: "yk" },
        1.5,
      ),
      [
        "Meydan okuma: üç kutuyu da doğru etiketle.",
        (s) => s.th && [0, 1, 2].every((i) => s.th[i] == s.o[i]),
        (s) => {
          for (const k of [0, 1, 2]) {
            ayar("k", k)
            ayar("ta", s.o[k])
          }
        },
      ],
    ],
    son: "Alfa (helyum çekirdeği) kâğıtla, beta (elektron) ince alüminyumla durur, gama (foton) ancak kalın kurşunla büyük ölçüde zayıflar. Alfa ve beta manyetik alanda zıt yönlere sapar; hafif olan beta çok daha fazla sapar. Gama sapmaz.",
    fm: "α: ⁴₂He,  β⁻: ⁰₋₁e,  γ: foton",
    an: [
      [
        "Vücut dışında en az zararlı olan ışıma, yutulursa en tehlikeli olandır. Bu hangisidir?",
        ["Alfa", "Beta", "Gama", "Nötrino"],
        "Çok iyonlaştırır, enerjisini kısa yolda bırakır.",
      ],
      [
        "²³⁸U çekirdeği bir alfa yayınlarsa ürünün kütle ve atom numarası ne olur?",
        ["234 ve 90", "238 ve 93", "234 ve 92", "236 ve 90"],
        "A 4, Z 2 azalır.",
      ],
    ],
    gun: "Radyasyondan korunmanın üç kuralı vardır: süreyi kısalt, uzaklığı artır, zırh kullan.",
  })

  SIM("fisyon", {
    g,
    u,
    k: "12.4.3",
    ad: "Zincirleme tepkime: denge sanatı",
    bg: "koyu",
    bag: "Bir çekirdek bölünüyor, üç nötron fırlıyor; onlar da üç çekirdeği bölüyor… Santral operatörü, kontrol çubuklarıyla bu çığı tam dengede tutar. Ne sönsün, ne aşsın.",
    soru: "Reaktörde tepkime nasıl sabit tutulur?",
    tah: [
      "Kontrol çubuklarının görevi nedir?",
      ["Nötron soğurarak tepkimeyi yavaşlatmak", "Uranyum eklemek", "Suyu ısıtmak", "Nötron üretmek"],
      "Bor ve kadmiyum iyi nötron soğurucudur.",
    ],
    v: () => ({ c: 55, n: [], u: null, f: 0, P: 0, t: 0, h: [[0, 0]], go: 0, dg: 0 }),
    rs: 1,
    rsk: [],
    ui: [
      ["b", "go", "İlk nötronu gönder"],
      ["s", "c", "Kontrol çubukları", 0, 100, 5, "% içeride"],
      ["b", "bs", "Yakıtı yenile, baştan"],
    ],
    act: {
      go: (s) => {
        s.go = 1
        for (let i = 0; i < 4; i++) s.n.push([300, 60, (rnd() - 0.5) * 160, 200])
      },
      bs: (s) => {
        Object.assign(s, SID.fisyon.v(), { c: s.c })
      },
    },
    ol: {
      t: ["Süre", "s", (s) => s.t, 0],
      c: ["Çubuk", "%", (s) => s.c, 0],
      n: ["Nötron sayısı", "", (s) => s.n.length, 0],
      P: ["Güç", "%", (s) => s.P, 0],
      dg: ["Dengede geçen süre", "s", (s) => s.dg, 1],
    },
    gr: ["t", "P"],
    step(s, dt) {
      if (!s.u) {
        s.u = []
        for (let j = 0; j < 9; j++)
          for (let i = 0; i < 13; i++) s.u.push([66 + i * 37 + (j % 2) * 14, 72 + j * 45, 0])
      }
      if (!s.go) return
      s.t += dt
      let fz = 0
      const yeni = []
      for (const p of s.n) {
        p[0] += p[2] * dt
        p[1] += p[3] * dt
        if (p[0] < 46 || p[0] > 566) {
          p[2] *= -1
          p[0] = clamp(p[0], 46, 566)
        }
        if (p[1] < 44 || p[1] > 466) {
          p[3] *= -1
          p[1] = clamp(p[1], 44, 466)
        }
        if (rnd() < dt * 0.22) p.x = 1
        for (let i = 0; i < 5; i++) {
          const cx = 102 + i * 103
          if (abs(p[0] - cx) < 9 && p[1] < 44 + s.c * 4.2 && rnd() < dt * 26) p.x = 1
        }
        if (!p.x && s.n.length < 260)
          for (const q of s.u)
            if (!q[2] && hypot(p[0] - q[0], p[1] - q[1]) < 11 && rnd() < 0.5) {
              q[2] = 2.2
              p.x = 1
              fz++
              for (let k = 0; k < (rnd() < 0.45 ? 3 : 2); k++) {
                const a = rnd() * TAU
                yeni.push([q[0], q[1], cos(a) * 190, sin(a) * 190])
              }
              break
            }
      }
      s.n = s.n.filter((p) => !p.x).concat(yeni)
      for (const q of s.u) if (q[2]) q[2] = max(0, q[2] - dt)
      s.P += ((fz / dt) * 3.2 - s.P) * min(1, dt * 1.2)
      if (s.P > 40 && s.P < 110) s.dg += dt
      iz(s, s.t, s.P)
    },
    draw(s) {
      R(40, 38, 532, 434, "#0b2a6a", 12)
      C(306, 255, 240, rg(306, 255, 240, alfa("#4fb4ff", clamp(s.P / 220, 0, 0.6)), "#4fb4ff00"))
      for (const q of s.u || []) {
        const f = q[2]
        if (f > 1.8) {
          C(q[0], q[1], 26, rg(q[0], q[1], 26, "#fff", "#ffb02e00"))
        }
        if (f) {
          C(q[0] - 6, q[1], 6, "#7a6a9a")
          C(q[0] + 6, q[1] + 2, 7, "#7a6a9a")
        } else top_(q[0], q[1], 10, K.yes)
      }
      for (let i = 0; i < 5; i++) R(97 + i * 103, 38, 12, 6 + s.c * 4.2, "#c8d2ea", 3)
      for (const p of s.n) C(p[0], p[1], 3.4, K.sar)
      plot(596, 40, 290, 210, [ser(s, 1, K.kir)], {
        xl: "süre (s)",
        yl: "güç (%)",
        x0: max(0, s.t - 25),
        x1: max(25, s.t),
        y1: 200,
      })
      const d =
        s.P > 150
          ? ["Güç hızla artıyor: çubukları indir!", "#e8412a"]
          : s.P >= 40 && s.P <= 110
            ? ["Denge: k ≈ 1", "#0f8f5a"]
            : s.go && !s.n.length
              ? ["Tepkime söndü", "#5b688f"]
              : ["Düşük güç", "#5b688f"]
      E(d[0], 741, 282, d[1], "#fff", 17)
      T("Nötron: " + s.n.length, 612, 326, { s: 18 })
      T("Güç: %" + N(s.P, 0), 612, 354, { s: 18 })
      T("Dengede geçen süre: " + N(s.dg, 1) + " s", 612, 382, { s: 18 })
      T("Yakıt modelde zamanla yenilenir.", 612, 418, { s: 14 })
    },
    gor: [
      yapT(
        "Çubuklar %100 içerideyken nötron gönder: tepkime sönüyor mu?",
        (s) => s.c == 100 && s.go && s.t > 6 && s.P < 40,
        { c: 100 },
        7,
        "go",
      ),
      yapT("Çubukları iyice çek ve gücün fırlamasını izle.", (s) => s.P > 150, { c: 0 }).with(2, (s) => {
        ayar("c", 0)
        eylem("bs")
        eylem("go")
        for (let i = 0; i < 900 && s.P <= 155; i++) {
          if (!s.n.length) eylem("go")
          SID.fisyon.step(s, 1 / 60)
        }
      }),
      [
        "Meydan okuma: gücü %40-110 arasında toplam 10 s tut.",
        (s) => s.dg >= 10,
        (s) => {
          for (let k = 0; k < 60 && s.dg < 10; k++) {
            s.c = clamp(s.P > 80 ? 70 : 35, 0, 100)
            if (!s.n.length) eylem("go")
            kos(1)
          }
        },
      ],
    ],
    son: "Her fisyondan ortalama 2-3 nötron çıkar. Bunların tam biri yeni fisyon yaparsa tepkime sabit sürer (k = 1), azı söner, fazlası büyür. Kontrol çubukları bu sayıyı ayarlar. Füzyonda ise hafif çekirdekler birleşir; Güneş’in enerjisi böyle doğar.",
    fm: "E = Δm·c²,  k = 1: kararlı reaktör",
    an: [
      [
        "Fisyonda ürünlerin toplam kütlesi başlangıçtakinden biraz azdır. Eksik kütle ne olmuştur?",
        ["Enerjiye karşılık gelir", "Yok olmuştur", "Nötronlara dönüşmüştür", "Ölçüm hatasıdır"],
        "E = Δm·c².",
      ],
      [
        "Füzyon santrali kurmanın en büyük güçlüğü nedir?",
        [
          "Plazmayı yaklaşık 100 milyon °C’nin üstünde tutup hapsetmek",
          "Hidrojenin az bulunması",
          "Çok fazla karbon salması",
          "Nötronların olmaması",
        ],
        "Çekirdeklerin itmeyi yenmesi için çok yüksek sıcaklık gerekir.",
      ],
    ],
    gun: "Mersin Akkuyu’daki santral, fisyonla suyu ısıtıp buharla türbin döndürmek için kuruldu.",
  })

  u = "Modern fizik"
  const gam = (b) => 1 / sqrt(1 - b * b)
  SIM("gorelilik", {
    g,
    u,
    k: "12.5.1",
    ad: "Işık saati: zaman esnerse",
    bg: "uzay",
    bag: "İkiz kardeşin ışık hızına yakın bir gemide. Sen istasyonda bekliyorsun. İkinizde de aynı “ışık saati” var: iki ayna arasında gidip gelen bir ışık. Geminin saatine bak, neden yavaş?",
    soru: "Işık hızı herkes için aynıysa geriye ne değişmek zorunda kalır?",
    tah: [
      "0,8c ile giden gemide 3 yıl geçerse Dünya’da kaç yıl geçer?",
      ["5", "3", "1,8", "3,75"],
      "γ = 1/√(1−0,64) = 5/3.",
    ],
    v: () => ({ b: 0.6, t: 0, go: 1 }),
    ui: [["s", "b", "Geminin hızı", 0, 0.99, 0.01, "c"]],
    ol: {
      b: ["Hız", "c", (s) => s.b],
      g: ["γ çarpanı", "", (s) => gam(s.b), 3],
      td: ["İstasyonda geçen süre", "s", (s) => s.t, 1],
      tg: ["Gemide geçen süre", "s", (s) => s.t / gam(s.b), 1],
      L: ["100 m’lik geminin boyu", "m", (s) => 100 / gam(s.b), 1],
    },
    gr: ["b", "g"],
    ch: (s) => {
      s.t = 0
    },
    step(s, dt) {
      s.t += dt
    },
    draw(s) {
      const G0 = gam(s.b),
        h = 110,
        c = 110
      const ucgen = (x) => {
        const q = ((x % 2) + 2) % 2
        return q < 1 ? q : 2 - q
      }
      const y0 = GY + 50
      R(60, y0 - h - 8, 90, 10, "#c8d2ea", 3)
      R(60, y0, 90, 10, "#c8d2ea", 3)
      const a = ucgen((s.t * c) / h)
      C(105, y0 - a * (h - 6) - 4, 9, K.sar)
      L(
        [
          [105, y0],
          [105, y0 - a * (h - 6)],
        ],
        alfa("#ffd24a", 0.5),
        4,
      )
      E("istasyon " + N(s.t, 1) + " s", 105, y0 - h - 34)
      T("tık " + floor((s.t * c) / h), 105, y0 + 26, { a: "center" })
      const X_ = ((s.t * s.b * c * 2.0 + 120) % 1000) - 60,
        w = 230 / G0,
        yy = 170
      const tg = s.t / G0,
        b = ucgen((tg * c) / h)
      const n = 60,
        p = []
      for (let i = 0; i <= n; i++) {
        const t = s.t - i * 0.03
        if (t < 0) break
        const x = ((s.t * s.b * c * 2 + 120) % 1000) - 60 - (s.t - t) * s.b * c * 2
        p.push([x + w / 2, yy + h / 2 - ucgen(((t / G0) * c) / h) * (h - 6)])
      }
      L(p, alfa("#ffd24a", 0.75), 3)
      X.fillStyle = "#f2f5ffdd"
      X.beginPath()
      X.moveTo(X_, yy - 70)
      X.lineTo(X_ + w * 0.72, yy - 70)
      X.quadraticCurveTo(X_ + w * 1.12, yy, X_ + w * 0.72, yy + 70)
      X.lineTo(X_, yy + 70)
      X.closePath()
      X.fill()
      Pg(
        [
          [X_, yy - 70],
          [X_ - 34 / G0, yy - 96],
          [X_ - 34 / G0, yy - 40],
          [X_, yy - 30],
        ],
        K.kir,
      )
      Pg(
        [
          [X_, yy + 70],
          [X_ - 34 / G0, yy + 96],
          [X_ - 34 / G0, yy + 40],
          [X_, yy + 30],
        ],
        K.kir,
      )
      R(X_ + w / 2 - 34 / G0, yy - h / 2 - 8, 68 / G0, 8, K.ink)
      R(X_ + w / 2 - 34 / G0, yy + h / 2, 68 / G0, 8, K.ink)
      C(X_ + w / 2, yy + h / 2 - b * (h - 6) - 4, 9, K.kir)
      if (s.b > 0.02)
        for (let i = 0; i < 3; i++)
          L(
            [
              [X_ - 50 - i * 16, yy - 20 + i * 20],
              [X_ - 90 - i * 16 - s.b * 50, yy - 20 + i * 20],
            ],
            "#ffb02e",
            5,
          )
      E("gemi " + N(tg, 1) + " s   tık " + floor((tg * c) / h), clamp(X_ + w / 2, 150, 750), yy - 116, "#ffd24a")
      plot(
        560,
        300,
        320,
        200,
        [
          { p: [...Array(100)].map((_, i) => [i / 100, gam(i / 100)]), c: K.mav },
          { p: [[s.b, G0]], c: K.kir, d: 7 },
        ],
        { xl: "v / c", yl: "γ", x1: 1, y0: 1, y1: 7.5 },
      )
      R(200, 330, 330, 150, "#ffffff14", 12)
      T("γ = " + N(G0, 3), 222, 360, { s: 26, b: 1 })
      T("Gemi boyu: 100 m → " + N(100 / G0, 0) + " m", 222, 400)
      T("Işık yolu istasyona göre daha uzun;", 222, 436, { s: 15 })
      T("hız aynı kaldığı için süre uzar.", 222, 458, { s: 15 })
    },
    gor: [
      yapT("Günlük hızlar: hızı 0,1c yap. Fark görülüyor mu?", (s) => abs(s.b - 0.1) < 0.001, { b: 0.1 }),
      olcT("Beş farklı hızda γ’yı kaydet.", "b", [0.2, 0.4, 0.6, 0.8, 0.95]),
      yapT(
        "Meydan okuma: istasyonda 10 s geçerken gemide en çok 2 s geçsin.",
        (s) => s.t >= 10 && s.t / gam(s.b) <= 2,
        { b: 0.99 },
        10.2,
      ),
    ],
    son: "Işığın boşluktaki hızı bütün eylemsiz gözlemciler için aynıdır. İstasyondan bakınca gemideki ışık çapraz, yani daha uzun yol alır; bu yüzden geminin saati yavaş işler ve gemi hareket doğrultusunda kısalır. Etki ancak c’ye yakın hızlarda belirginleşir.",
    fm: "Δt = γ·Δt₀,  L = L₀/γ,  γ = 1/√(1−v²/c²)",
    an: [
      [
        "Kozmik ışınların atmosferde oluşturduğu müonlar 2,2 µs yaşar ama yere ulaşır. Yere göre açıklama nedir?",
        [
          "Hızlı müonun zamanı bize göre yavaş akar, ömrü uzar",
          "Müonlar ışıktan hızlıdır",
          "Atmosfer müonu itiyor",
          "Müonlar bozunmaz",
        ],
        "Zaman genleşmesinin günlük kanıtıdır.",
      ],
      [
        "Gemideki kişi kendi saatini nasıl görür?",
        ["Normal hızda işlerken", "Yavaş", "Hızlı", "Durmuş"],
        "Kendi eylemsiz sisteminde her şey olağandır.",
      ],
    ],
    gun: "GPS uydularının saatleri görelilik düzeltmesi yapılmasaydı konum hatası günde kilometreleri bulurdu.",
  })

  SIM("karacisim", {
    g,
    u,
    k: "12.5.2",
    ad: "Yıldızın rengi, demirin koru",
    bg: "koyu",
    bag: "Demirci, demirin sıcaklığını rengine bakarak bilir: önce koyu kırmızı, sonra turuncu, sonra beyaz. Gökyüzünde de Betelgeuse kırmızı, Rigel mavi. İkisi de aynı eğriyi izler.",
    soru: "Klasik fizik neden bu eğriyi açıklayamadı?",
    tah: [
      "Hangi yıldızın yüzeyi daha sıcaktır?",
      ["Mavi olanın", "Kırmızı olanın", "Sarı olanın", "Rengin ilgisi yoktur"],
      "Sıcaklık arttıkça tepe dalga boyu kısalır.",
    ],
    v: () => ({ T: 3500, k: 0 }),
    ui: [
      ["s", "T", "Yüzey sıcaklığı", 1000, 12000, 100, "K"],
      [
        "c",
        "k",
        "Klasik öngörü (Rayleigh-Jeans)",
        [
          [0, "Gizle"],
          [1, "Göster"],
        ],
      ],
    ],
    ol: {
      T: ["Sıcaklık", "K", (s) => s.T, 0],
      l: ["Tepe dalga boyu", "nm", (s) => 2.898e6 / s.T, 0],
      w: ["λ·T", "µm·K", (s) => 2898, 0],
      P: ["Birim yüzey gücü", "MW/m²", (s) => (5.67e-8 * s.T ** 4) / 1e6, 2],
    },
    gr: ["T", "l"],
    rk_(T_) {
      let r = 0,
        g = 0,
        b = 0
      for (let l = 400; l <= 700; l += 10) {
        const c = renk(l),
          B = 1 / (l ** 5 * (exp(1.4388e7 / l / T_) - 1))
        r += parseInt(c.slice(1, 3), 16) * B
        g += parseInt(c.slice(3, 5), 16) * B
        b += parseInt(c.slice(5, 7), 16) * B
      }
      g *= 0.92
      b *= 1.25
      const m = max(r, g, b)
      return (
        "#" +
        [r, g, b]
          .map((v) =>
            round(255 * pow(v / m, 0.75))
              .toString(16)
              .padStart(2, "0"),
          )
          .join("")
      )
    },
    draw(s) {
      const c = this.rk_(s.T),
        p = clamp((s.T - 900) / 2600, 0.12, 1),
        cx = 190,
        cy = 230
      C(cx, cy, 250, rg(cx, cy, 250, alfa(c, 0.7 * p), alfa(c, 0)))
      X.save()
      X.beginPath()
      X.arc(cx, cy, 116, 0, TAU)
      X.clip()
      R(cx - 116, cy - 116, 232, 232, mix("#2a0a08", c, p))
      for (let i = 0; i < 40; i++)
        C(
          cx - 116 + YL[i][0] * 232,
          cy - 116 + YL[i][1] * 232,
          6 + YL[i][2] * 20,
          alfa(i % 2 ? "#ffffff" : "#000000", 0.07),
        )
      R(cx - 116, cy - 116, 232, 232, rg(cx - 20, cy - 20, 150, "#ffffff55", "#00000044"))
      X.restore()
      const y =
        s.T < 1200
          ? "kor hâlindeki demir"
          : s.T < 2200
            ? "mum alevi"
            : s.T < 3400
              ? "akkor ampul teli"
              : s.T < 4200
                ? "kırmızı dev (Betelgeuse 3500 K)"
                : s.T < 6500
                  ? "Güneş 5800 K"
                  : s.T < 9000
                    ? "beyaz yıldız"
                    : "mavi-beyaz yıldız (Rigel 12 000 K)"
      E(y, cx, 382, "#ffd24a")
      const f = (l) => 1 / ((l / 1000) ** 5 * (exp(1.4388e4 / (l / 1000) / s.T) - 1)),
        lp = 2.898e6 / s.T,
        m = f(lp),
        L2 = max(2000, min(3000, lp * 2.6)),
        P = [...Array(140)].map((_, i) => {
          const l = 60 + (i * (L2 - 60)) / 139
          return [l, (f(l) / m) * 100]
        })
      const o = { xl: "dalga boyu (nm)", yl: "ışıma (bağıl)", x0: 0, x1: L2, y1: 115 }
      const a = plot(400, 40, 480, 340, [], o)
      for (let l = 400; l < 700; l += 5)
        R(a.fx(l), a.fy((f(l) / m) * 100), a.fx(405) - a.fx(400) + 0.6, a.fy(0) - a.fy((f(l) / m) * 100), renk(l))
      L(
        P.map((q) => [a.fx(q[0]), a.fy(q[1])]),
        K.ink,
        3.5,
      )
      if (+s.k) {
        const k = (l) => (s.T / (1.4388e4 * (l / 1000) ** 4) / m) * 100,
          Q = P.map((q) => [q[0], k(q[0])]).filter((q) => q[1] < 114)
        L(
          Q.map((q) => [a.fx(q[0]), a.fy(q[1])]),
          K.kir,
          3,
          [7, 5],
        )
        T("klasik: morötesi felaketi", a.fx(Q[0]?.[0] || 0) + 12, a.py + 14, { c: K.kir, s: 14, b: 1 })
      }
      L(
        [
          [a.fx(lp), a.fy(100)],
          [a.fx(lp), a.fy(0)],
        ],
        K.mav,
        2,
        [5, 5],
      )
      E("λ_tepe = " + N(lp, 0) + " nm", 640, 404)
    },
    gor: [
      yapT("Güneş’in sıcaklığını kur: tepe hangi renkte?", (s) => s.T == 5800, { T: 5800 }),
      olcT(
        "Beş farklı sıcaklıkta tepe dalga boyunu kaydet. Veri’de 1/T’yi seç.",
        "T",
        [2000, 3500, 5000, 7000, 10000],
      ),
      yapT("Klasik öngörüyü göster: nerede çuvallıyor?", (s) => +s.k == 1, { k: 1 }),
      yapT(
        "Meydan okuma: tepesi tam kırmızı ışıkta (650-700 nm) olan yıldızı bul.",
        (s) => {
          const l = 2.898e6 / s.T
          return l >= 650 && l <= 700
        },
        { T: 4300 },
      ),
    ],
    son: "Sıcaklık arttıkça toplam ışıma hızla (T⁴) büyür ve tepe kısa dalga boyuna kayar. Klasik fizik kısa dalgada sonsuz enerji öngörür (morötesi felaketi). Planck, enerjinin hf büyüklüğünde paketlerle alınıp verildiğini varsayarak eğriyi tam açıkladı; kuantum fiziği böyle doğdu.",
    fm: "λ_tepe·T = 2,898·10⁻³ m·K,  E = n·h·f",
    an: [
      [
        "İnsan vücudu (310 K) neden karanlıkta parlamaz?",
        [
          "Tepe dalga boyu yaklaşık 9,3 µm, yani kızılötesinde olduğu için",
          "Işıma yapmadığı için",
          "Çok sıcak olduğu için",
          "Işığı soğurduğu için",
        ],
        "Termal kamera bu ışımayı görür.",
      ],
      [
        "Akkor ampul neden verimsizdir?",
        [
          "Enerjisinin çoğunu görünmeyen kızılötesi olarak yaydığı için",
          "Işığı yavaş olduğu için",
          "Teli ince olduğu için",
          "Cam ışığı yuttuğu için",
        ],
        "≈2700 K’de tepe 1070 nm’dedir.",
      ],
    ],
    gun: "Temassız ateş ölçerler, alnından yayılan kızılötesi ışımadan sıcaklığını hesaplar.",
  })

  const MF = { cs: ["Sezyum", 2.1], na: ["Sodyum", 2.3], zn: ["Çinko", 4.3], pt: ["Platin", 5.6] }
  SIM("foto", {
    g,
    u,
    k: "12.5.3",
    ad: "Fotoelektrik: Einstein’ın Nobel’i",
    bg: "koyu",
    bag: "Güçlü kırmızı ışık elektron sökemiyor ama cılız mor ışık söküyor. Bu saçmalık, 1905’te genç bir patent memurunun ışığın paketlerden oluştuğunu söylemesiyle çözüldü.",
    soru: "Işığı parlaklaştırmak neyi, rengini değiştirmek neyi etkiler?",
    tah: [
      "Kırmızı ışık elektron sökemiyorsa kırmızı ışığın şiddeti 10 katına çıkarılınca ne olur?",
      ["Yine sökülmez", "Sökülür", "Yavaş elektron çıkar", "Gecikmeli çıkar"],
      "Tek fotonun enerjisi eşiğin altındadır.",
    ],
    v: () => ({ m: "na", l: 400, S: 5, V: 0, e: [], q: 0 }),
    ui: [
      ["c", "m", "Metal", Object.entries(MF).map(([k, v]) => [k, v[0]])],
      ["s", "l", "Işığın dalga boyu", 180, 700, 10, "nm"],
      ["s", "S", "Işık şiddeti", 1, 10, 1, ""],
      ["s", "V", "Gerilim", -4, 4, 0.1, "V"],
    ],
    Kk: (s) => 1240 / s.l - MF[s.m][1],
    ii(s, V = s.V) {
      const k = this.Kk(s)
      if (k <= 0 || V <= -k) return 0
      return s.S * (V >= 0 ? 1 : 1 - (-V / k) ** 1.0) * 10
    },
    ol: {
      f: ["Frekans", "×10¹⁴ Hz", (s) => 3e17 / s.l / 1e14],
      E: ["Foton enerjisi", "eV", (s) => 1240 / s.l],
      K: ["Sökülen en hızlı elektron", "eV", (s) => max(0, SID.foto.Kk(s))],
      i: ["Akım", "nA", (s) => SID.foto.ii(s), 1],
      Vk: ["Kesme gerilimi", "V", (s) => max(0, SID.foto.Kk(s))],
    },
    gz: "fi",
    gr: ["f", "K"],
    step(s, dt) {
      const k = this.Kk(s)
      s.q += dt * s.S * 3
      while (s.q > 1) {
        s.q--
        if (k > 0) s.e.push([156, 150 + rnd() * 160, sqrt(k * (0.35 + 0.65 * rnd())) * 120])
      }
      for (const e of s.e) {
        e[2] += s.V * 60 * dt
        e[0] += e[2] * dt
        if (e[0] > 470 || e[0] < 150) e[3] = 1
      }
      s.e = s.e.filter((e) => !e[3])
    },
    draw(s) {
      const c = s.l < 380 ? "#a06aff" : renk(s.l),
        k = this.Kk(s)
      X.fillStyle = "#bfe3ff18"
      X.strokeStyle = "#bfe3ff"
      X.lineWidth = 3
      X.beginPath()
      X.roundRect(116, 110, 390, 240, 70)
      X.fill()
      X.stroke()
      R(138, 140, 16, 180, G_(s, "fi") ? "#8b7fc0" : "#c8d2ea", 3)
      R(472, 140, 12, 180, "#c8d2ea", 3)
      X.save()
      X.globalAlpha = 0.12 + s.S * 0.045
      Pg(
        [
          [330, 20],
          [400, 40],
          [160, 320],
          [154, 140],
        ],
        c,
      )
      X.restore()
      for (let i = 0; i < s.S + 2; i++) {
        const t = (zaman * 0.9 + i / (s.S + 2)) % 1,
          x = lerp(365, 158, t),
          y = lerp(30, 150 + ((i * 47) % 160), t),
          a = atan2(-120 - ((i * 47) % 160), 207)
        const p = []
        for (let j = 0; j < 24; j++) p.push([x + j * 1.4, y - j * 1.1 + sin(((j * 1.1 * 400) / s.l) * 1.2) * 5])
        L(p, c, 2.5)
      }
      dondur(375, 34, -0.75, () => R(-14, -26, 70, 52, "#5b688f", 9))
      E(N(s.l, 0) + " nm" + (s.l < 380 ? " (morötesi)" : ""), 500, 40)
      for (const e of s.e) C(e[0], e[1], 6, K.ac, "#fff", 1.5)
      L(
        [
          [146, 320],
          [146, GY],
          [250, GY],
        ],
        "#e08a4a",
        5,
      )
      L(
        [
          [478, 320],
          [478, GY],
          [380, GY],
        ],
        "#e08a4a",
        5,
      )
      pil(275, GY - 17, 80, 34, N(s.V, 1) + " V")
      metre(478, GY - 44, N(this.ii(s), 0), "nA", "akım")
      if (k <= 0)
        E("Foton enerjisi " + N(1240 / s.l) + " eV: elektron sökülmüyor", 310, GY + 52, "#e8412a", "#fff")
      else E("Foton " + N(1240 / s.l) + " eV", 310, GY + 52, "#ffd24a")
      const P = [...Array(81)].map((_, i) => {
        const V = -4 + i * 0.1
        return [V, this.ii(s, V)]
      })
      plot(
        590,
        30,
        290,
        200,
        [
          { p: P, c: K.mav },
          { p: [[s.V, this.ii(s)]], c: K.kir, d: 7 },
        ],
        { xl: "gerilim (V)", yl: "akım (nA)", x0: -4, x1: 4, y0: 0, y1: 110 },
      )
      const fi = MF[s.m][1]
      if (!G_(s, "fi"))
        plot(
          590,
          244,
          290,
          200,
          [
            {
              p: [
                [0, -fi],
                [17, 17 * 0.4136 - fi],
              ],
              c: K.mor,
            },
            { p: [[3e3 / s.l, 1240 / s.l - fi]], c: K.kir, d: 7 },
          ],
          { xl: "frekans (10¹⁴ Hz)", yl: "Eₖ (eV)", x0: 0, x1: 17, y0: -6, y1: 5 },
        )
      else {
        R(590, 244, 290, 200, "#fff", 10)
        T("Bilinmeyen metal", 735, 320, { a: "center", c: K.ink, b: 1 })
        T("Ölçüm kaydet, grafiği sen çiz.", 735, 350, { a: "center", c: K.ink })
      }
    },
    gor: [
      yapT(
        "Sodyuma kırmızı ışık gönder, şiddeti en yükseğe çıkar.",
        (s) => s.m == "na" && s.l >= 640 && s.S == 10,
        { m: "na", l: 650, S: 10 },
      ),
      yapT("Dalga boyunu kısaltarak elektron sök.", (s) => SID.foto.Kk(s) > 0, { l: 400 }),
      yapT("Ters gerilim uygula, akımı tam kes.", (s) => SID.foto.Kk(s) > 0 && s.V < 0 && SID.foto.ii(s) == 0, {
        l: 400,
        V: -1,
      }),
      olcT("Dört farklı frekansta elektron enerjisini kaydet. Eğim Planck sabitini verecek.", "f", [1, 2, 3, 4])
        .with(1, (s, Q) => new Set(Q.filter((r) => r.K > 0).map((r) => N(r.f, 1))).size >= 4)
        .with(2, () => {
          for (const l of [250, 300, 350, 450]) {
            ayar("l", l)
            kaydet()
          }
        }),
    ],
    son: "Işık, enerjisi frekansına bağlı fotonlardan oluşur. Foton enerjisi metalin bağlanma enerjisini aşmazsa şiddet ne olursa olsun elektron sökülmez. Şiddet arttıkça sökülen elektron sayısı, frekans arttıkça elektronların enerjisi artar. Eₖ-f grafiğinin eğimi her metalde h’dir.",
    fm: "Eₖ = h·f − E_b",
    an: [
      [
        "Farklı metallerin Eₖ-f grafikleri neden birbirine paraleldir?",
        [
          "Eğim her zaman Planck sabiti olduğu için",
          "Bağlanma enerjileri aynı olduğu için",
          "Şiddetler eşit olduğu için",
          "Işık hızı sabit olduğu için",
        ],
        "Yalnızca yatay ekseni kestikleri eşik frekansı değişir.",
      ],
      [
        "Akım-gerilim grafiğinde kesme gerilimi aynı, doyum akımı iki kat olan iki deney arasındaki fark nedir?",
        ["Işık şiddeti", "Işığın rengi", "Metalin cinsi", "Lambanın frekansı"],
        "Kesme gerilimi enerjiyi, doyum akımı elektron sayısını gösterir.",
      ],
    ],
    gun: "Otomatik kapılar, güneş takip sistemleri ve dijital kamera algılayıcıları ışıkla serbest kalan elektronları kullanır.",
  })

  SIM("compton", {
    g,
    u,
    k: "12.5.4",
    ad: "Compton: ışıkla bilardo",
    bg: "koyu",
    bag: "Foton bir elektrona çarpıyor ve geri sekiyor; üstelik rengi değişiyor. Işık gerçekten tanecik gibi mi çarpışıyor? Compton, bilardo topu hesabını ışığa uyguladı ve tuttu.",
    soru: "Saçılan fotonun dalga boyu neden uzar?",
    tah: [
      "Saçılma açısı arttıkça fotonun dalga boyundaki değişim nasıl olur?",
      ["Artar", "Azalır", "Değişmez", "Önce artar, sonra azalır"],
      "En büyük değişim 180°’de olur.",
    ],
    v: () => ({ q: 90, l: 10, t: 0 }),
    ui: [
      ["s", "q", "Fotonun saçılma açısı", 0, 180, 5, "°"],
      ["s", "l", "Gelen dalga boyu", 5, 70, 5, "pm"],
    ],
    ls: (s) => s.l + 2.426 * (1 - cos(rad(s.q))),
    el(s) {
      const E1 = 1240 / s.l,
        E2 = 1240 / this.ls(s)
      return { E1, E2, K: E1 - E2, f: atan2(E2 * sin(rad(s.q)), E1 - E2 * cos(rad(s.q))) }
    },
    ol: {
      q: ["Açı", "°", (s) => s.q, 0],
      l0: ["Gelen λ", "pm", (s) => s.l, 1],
      l1: ["Saçılan λ", "pm", (s) => SID.compton.ls(s), 2],
      d: ["Δλ", "pm", (s) => SID.compton.ls(s) - s.l, 3],
      K: ["Elektronun enerjisi", "keV", (s) => SID.compton.el(s).K, 1],
    },
    gr: ["q", "d"],
    step(s, dt) {
      s.t = (s.t + dt * 0.55) % 2
    },
    draw(s) {
      const cx = 330,
        cy = 235,
        e = this.el(s),
        a = rad(s.q),
        dal = (x, y, b, l, c) =>
          dondur(x, y, b, () => {
            const p = []
            for (let i = -34; i <= 34; i++)
              p.push([i, sin((i * 3.2) / (2 + l * 0.11)) * 13 * cos(((i / 34) * PI) / 2)])
            L(p, c, 4)
            Pg(
              [
                [48, 0],
                [36, -7],
                [36, 7],
              ],
              c,
            )
          })
      L(
        [
          [BL, cy],
          [cx, cy],
        ],
        "#ffffff44",
        2,
        [6, 6],
      )
      L(
        [
          [cx, cy],
          [cx + cos(a) * 300, cy - sin(a) * 300],
        ],
        "#ffffff44",
        2,
        [6, 6],
      )
      if (s.q)
        L(
          [
            [cx, cy],
            [cx + cos(e.f) * 300, cy + sin(e.f) * 300],
          ],
          "#6fd3ff55",
          2,
          [6, 6],
        )
      X.strokeStyle = K.sar
      X.lineWidth = 3
      X.beginPath()
      X.arc(cx, cy, 60, -a, 0)
      X.stroke()
      E(s.q + "°", cx + cos(a / 2) * 88, cy - sin(a / 2) * 88, "#ffd24a")
      if (s.t < 1) {
        dal(lerp(30, cx, s.t), cy, 0, s.l, "#8f9bff")
        C(cx, cy, 14, K.ac, "#fff", 2)
      } else {
        const d = (s.t - 1) * 290
        dal(
          cx + cos(a) * d,
          cy - sin(a) * d,
          -a,
          this.ls(s),
          mix("#8f9bff", "#ff5a3c", clamp((this.ls(s) - s.l) / 5, 0, 1)),
        )
        const v = sqrt(e.K / 90) * 250 * (s.t - 1)
        C(cx + cos(e.f) * v, cy + sin(e.f) * v, 14, K.ac, "#fff", 2)
        T("e⁻", cx + cos(e.f) * v + 20, cy + sin(e.f) * v, { b: 1 })
      }
      cubuk(
        610,
        40,
        270,
        230,
        [
          ["gelen", e.E1, "#5b6bf0"],
          ["saçılan", e.E2, K.kir],
          ["elektron", e.K, "#2f9fe0"],
        ],
        max(e.E1, 1) * 1.05,
      )
      E("enerji (keV): gelen = saçılan + elektron", 700, 296)
      R(610, 322, 270, 110, "#fff", 12)
      T("Δλ = " + N(this.ls(s) - s.l, 2) + " pm", 630, 354, { s: 24, b: 1, c: K.kir })
      T(N(s.l, 0) + " pm → " + N(this.ls(s), 2) + " pm", 630, 390, { c: K.ink })
      T("Gelen λ’ya bağlı değil", 630, 416, { c: K.ink, s: 14 })
    },
    gor: [
      yapT("Fotonu 180° geri sektir.", (s) => s.q == 180, { q: 180 }),
      olcT("Beş farklı açıda Δλ’yı kaydet.", "q", [30, 60, 90, 120, 180]),
      yapT("Gelen dalga boyunu değiştir: Δλ değişti mi?", (s) => s.l >= 40, { l: 40 }),
      yapT("Meydan okuma: elektrona 100 keV’tan fazla enerji aktar.", (s) => SID.compton.el(s).K > 100, {
        l: 5,
        q: 180,
      }),
    ],
    son: "Foton, enerji ve momentum taşıyan bir tanecik gibi elektrona çarpar. Enerjisinin bir bölümünü verdiği için dalga boyu uzar; hızı yine c’dir. Dalga boyundaki değişim yalnızca saçılma açısına bağlıdır.",
    fm: "Δλ = (h/m_e·c)·(1 − cosθ),  h/m_e·c = 2,43 pm",
    an: [
      [
        "Compton olayı neden görünür ışıkla fark edilmez?",
        [
          "Δλ, 500 nm yanında yok denecek kadar küçüktür",
          "Görünür ışık elektronla etkileşmez",
          "Görünür ışığın momentumu yoktur",
          "Elektronlar görünür ışığı durdurur",
        ],
        "En çok 0,005 nm değişir.",
      ],
      [
        "Fotoelektrik olay ile Compton olayının farkı nedir?",
        [
          "Birincide foton soğurulur, ikincide enerjisi azalarak yoluna devam eder",
          "İkisinde de foton soğurulur",
          "Compton dalga modelini kanıtlar",
          "Fotoelektrik olayda elektron sökülmez",
        ],
        "İkisi de ışığın tanecik özelliğini destekler.",
      ],
    ],
    gun: "Havalimanlarındaki bazı bagaj tarayıcıları geri saçılan X ışınlarını kullanır.",
  })

  SIM("debroglie", {
    g,
    u,
    k: "12.5.4",
    ad: "Elektron tek tek gelir, desen birlikte oluşur",
    bg: "koyu",
    bag: "Elektronları teker teker, aralarında hiç buluşma olmadan çift yarığa yolluyorsun. Her biri perdede tek bir nokta bırakıyor. Beş yüz tanesinden sonra perdeye bak.",
    soru: "Tek başına giden bir elektron neyle girişim yapıyor?",
    tah: [
      "Elektron hızlandırılırsa de Broglie dalga boyu ne olur?",
      ["Kısalır", "Uzar", "Değişmez", "Sıfır olur"],
      "λ = h/p.",
    ],
    v: () => ({ V: 100, n: 0, p: [], go: 1, gz_: 0, f: [] }),
    rs: 1,
    ui: [
      ["s", "V", "Hızlandırma gerilimi", 25, 900, 25, "V"],
      [
        "c",
        "gz_",
        "Hangi yarıktan geçtiğine bak",
        [
          [0, "Bakma"],
          [1, "Bak"],
        ],
      ],
      ["b", "hz", "200 elektron birden gönder"],
      ["b", "go", "Durdur / sürdür"],
    ],
    lm: (s) => 1.226 / sqrt(s.V),
    act: {
      go: (s) => (s.go = !s.go),
      hz: (s) => {
        for (let i = 0; i < 200; i++) SID.debroglie.at(s)
      },
    },
    ol: {
      V: ["Gerilim", "V", (s) => s.V, 0],
      l: ["de Broglie dalga boyu", "pm", (s) => SID.debroglie.lm(s) * 1000, 1],
      D: ["Saçak aralığı", "br", (s) => SID.debroglie.lm(s) * 1000 * 0.45, 1],
      n: ["Elektron sayısı", "", (s) => s.n, 0],
    },
    gr: ["V", "l"],
    I(s, x) {
      const D = this.lm(s) * 1000 * 0.45,
        e = exp(-((x / 110) ** 2))
      return +s.gz_
        ? 0.5 * (exp(-(((x - 30) / 62) ** 2)) + exp(-(((x + 30) / 62) ** 2)))
        : e * cos((PI * x) / D) ** 2
    },
    at(s) {
      let x,
        k = 0
      do x = (rnd() - 0.5) * 300
      while (rnd() > this.I(s, x) && k++ < 200)
      s.p.push([x, rnd()])
      s.n++
      if (s.p.length > 4000) s.p.shift()
    },
    step(s, dt) {
      if (!s.go) return
      s.q = (s.q || 0) + dt * 14
      while (s.q > 1) {
        s.q--
        this.at(s)
        s.f.push(0)
      }
      s.f = s.f.map((f) => f + dt * 2.2).filter((f) => f < 1)
    },
    draw(s) {
      const cy = 230
      R(30, cy - 30, 70, 60, "#5b688f", 9)
      T("e⁻ tabancası", 66, cy + 52, { a: "center", s: 14 })
      const x0 = 240
      for (const [a, b] of [
        [50, cy - 34],
        [cy - 24, cy + 24],
        [cy + 34, 410],
      ])
        R(x0 - 6, a, 12, b - a, "#8a94b3")
      for (const f of s.f) C(100 + f * (f < 1 ? 300 : 0), cy + sin(f * 40) * 3, 5, K.ac)
      if (+s.gz_) {
        goz2(x0 + 44, cy - 70)
        for (const e of [-1, 1]) C(x0, cy + e * 29, 18, rg(x0, cy + e * 29, 18, "#ffd24a", "#ffd24a00"))
      } else
        for (let k = 0; k < 7; k++) {
          const r = (zaman * 50 + k * 26) % 182
          for (const e of [-1, 1]) {
            X.strokeStyle = alfa("#6fd3ff", 0.5 * (1 - r / 182))
            X.lineWidth = 2
            X.beginPath()
            X.arc(x0, cy + e * 29, r, -1.1, 1.1)
            X.stroke()
          }
        }
      R(430, 40, 430, 250, "#05081c", 8)
      X.fillStyle = "#9fffc8"
      for (const [x, y] of s.p) X.fillRect(645 + x * 1.42 - 1.2, 46 + y * 238, 2.6, 2.6)
      T("Perde: " + s.n + " elektron", 645, 306, { a: "center" })
      const bn = Array(60).fill(0)
      for (const [x] of s.p) bn[clamp(floor((x + 150) / 5), 0, 59)]++
      const m = max(5, ...bn)
      R(430, 322, 430, 120, "#fff", 8)
      bn.forEach((b, i) => R(433 + i * 7.07, 438 - (b / m) * 105, 6, (b / m) * 105, K.mav))
      E(
        +s.gz_ ? "Baktın: girişim kayboldu" : "λ = " + N(this.lm(s) * 1000, 0) + " pm",
        240,
        GY + 30,
        +s.gz_ ? "#e8412a" : "#ffd24a",
        +s.gz_ ? "#fff" : K.ink,
        18,
      )
    },
    gor: [
      yapT("En az 500 elektron biriktir, deseni gör.", (s) => s.n >= 500 && !+s.gz_, {}, 1, ["hz", "hz", "hz"]),
      olcT(
        "Dört farklı gerilimde dalga boyunu kaydet. Veri’de 1/√V için x eksenini √, y’yi 1/y seç.",
        "V",
        [25, 100, 400, 900],
      ),
      yapT("Hangi yarıktan geçtiğine bak ve 300 elektron gönder.", (s) => +s.gz_ && s.n >= 300, { gz_: 1 }, 1, [
        "hz",
        "hz",
      ]),
    ],
    son: "Hareketli her taneciğe bir dalga eşlik eder. Tek tek gelen elektronlar rastgele noktalar bırakır ama olasılıkları dalga gibi girişir. Hangi yarıktan geçtiği ölçülürse girişim kaybolur. Hız arttıkça dalga boyu kısalır.",
    fm: "λ = h / (m·v),  elektron: λ ≈ 1226/√V pm",
    an: [
      [
        "Atılan bir futbol topunun dalga özelliğini neden göremeyiz?",
        [
          "Momentumu çok büyük, dalga boyu ölçülemeyecek kadar küçük olduğu için",
          "Topun dalga boyu çok büyük olduğu için",
          "Yalnızca elektronlar dalgadır",
          "Hava dalgayı söndürdüğü için",
        ],
        "λ ≈ 10⁻³⁴ m.",
      ],
      [
        "Elektron mikroskobu ışık mikroskobundan neden çok daha ince ayrıntı gösterir?",
        [
          "Elektronun dalga boyu ışığınkinden binlerce kat kısa olduğu için",
          "Elektronlar daha parlak olduğu için",
          "Merceği daha büyük olduğu için",
          "Elektronlar yüklü olduğu için",
        ],
        "Ayırt etme gücü dalga boyuyla sınırlıdır.",
      ],
    ],
    gun: "Virüslerin ve atom sıralarının görüntüleri elektronların dalga özelliği sayesinde alınır.",
  })
  const goz2 = (x, y) => {
    X.fillStyle = "#fff"
    X.beginPath()
    X.ellipse(x, y, 26, 15, 0, 0, TAU)
    X.fill()
    C(x - 6, y + 2, 9, K.mav)
    C(x - 7, y + 2, 4, "#000")
  }

  u = "Modern fiziğin teknolojideki uygulamaları"
  esle(
    "goruntu",
    {
      g,
      u,
      k: "12.6.1",
      ad: "Doğru cihazı seç: görüntüleme",
      bag: "Hastanenin ve araştırma merkezinin nöbetçi fizikçisisin. Önüne gelen her vaka için fiziksel olaya en uygun görüntüleme cihazını seç. Yanlış cihaz ya görmez ya gereksiz radyasyon verir.",
      soru: "Her görüntüleme cihazı hangi fiziksel olayı kullanır?",
      tah: [
        "İyonlaştırıcı ışıma kullanmayan cihaz hangisidir?",
        ["MR", "Röntgen", "Bilgisayarlı tomografi", "PET"],
        "MR, manyetik alan ve radyo dalgası kullanır.",
      ],
      son: "Röntgen ve BT, X ışınının farklı dokularda farklı soğurulmasını; MR, hidrojen çekirdeklerinin manyetik alandaki davranışını; ultrason, ses yankısını; PET, pozitron-elektron yok oluşundan çıkan gamaları; termal kamera kızılötesi ışımayı kullanır.",
      fm: "Olay → sinyal → görüntü",
      an: [
        [
          "Gebelikte bebeği izlemek için neden ultrason yeğlenir?",
          [
            "Ses dalgası iyonlaştırıcı olmadığı için",
            "Görüntüsü en keskin olduğu için",
            "Manyetik alan ürettiği için",
            "X ışını düşük dozda olduğu için",
          ],
          "Ultrason, işitilemeyen yüksek frekanslı sestir.",
        ],
        [
          "MR odasına metal cisimle girilmesi neden yasaktır?",
          [
            "Çok güçlü manyetik alan metali mermi gibi çekebilir",
            "Metal X ışınını yansıtır",
            "Metal radyoaktif olur",
            "Ses dalgası metali kırar",
          ],
          "Alan 1,5-3 T, Dünya’nınkinin on binlerce katıdır.",
        ],
      ],
      gun: "Sonar ve radar da aynı “gönder, yankıyı dinle” ilkesini denizde ve havada kullanır.",
    },
    ["Röntgen", "Tomografi|(BT)", "MR", "Ultrason", "PET", "Termal|kamera", "Elektron|mikroskobu", "Sonar"],
    [
      [
        "Düşen çocuğun kolunda kırık var mı? Hızlı ve basit bir görüntü gerekli.",
        0,
        "Röntgen: kemik X ışınını çok soğurur.",
      ],
      [
        "Anne karnındaki bebeğin kalp atışı izlenecek. Radyasyon istenmiyor.",
        3,
        "Ultrason: yüksek frekanslı ses yankısı.",
      ],
      [
        "Diz bağlarındaki yırtık, yumuşak dokuyla birlikte ayrıntılı görülecek.",
        2,
        "MR: hidrojen çekirdekleri ve radyo dalgası.",
      ],
      [
        "Kanser hücrelerinin şekeri hızlı tüketmesi izlenecek; işaretli glikoz verildi.",
        4,
        "PET: pozitron yok oluşu, zıt yönlü iki gama.",
      ],
      [
        "Kazazedenin göğsü dakikalar içinde kesit kesit taranacak.",
        1,
        "BT: çok açıdan X ışını, bilgisayarla kesit.",
      ],
      [
        "Bir virüsün yüzeyindeki çıkıntıların biçimi incelenecek.",
        6,
        "Elektron mikroskobu: çok kısa de Broglie dalga boyu.",
      ],
      ["Çatıdaki ısı kaçağı, gece ve dokunmadan saptanacak.", 5, "Termal kamera: kızılötesi ışıma."],
      ["Marmara tabanındaki batığın yeri aranıyor.", 7, "Sonar: suda ses yankısı."],
    ],
  )

  SIM("yariiletken", {
    g,
    u,
    k: "12.6.2",
    ad: "Diyot: elektronun tek yönlü yolu",
    bg: "koyu",
    bag: "Telefonunun içinde milyarlarca minik kapı var. Hepsi, içine bir tutam yabancı atom katılmış silisyumdan. Kapıyı bir yönde açan, öbür yönde kapatan şey ne?",
    soru: "Diyot neden akımı yalnızca bir yönde geçirir?",
    tah: [
      "Silisyuma 5 değerlik elektronlu fosfor katılırsa hangi tip yarı iletken oluşur?",
      ["n tipi", "p tipi", "İletken", "Yalıtkan"],
      "Fazladan elektron serbest kalır.",
    ],
    v: () => ({ V: 0, y: "si", e: null, isk: 0 }),
    ui: [
      ["s", "V", "Uygulanan gerilim", -3, 3, 0.1, "V"],
      [
        "c",
        "y",
        "Diyot",
        [
          ["si", "Silisyum (0,7 V)"],
          ["kl", "Kırmızı LED (1,8 V)"],
          ["ml", "Mavi LED (2,8 V)"],
          ["gp", "Güneş pili"],
        ],
      ],
      ["s", "isk", "Işık (güneş pili)", 0, 10, 1, ""],
    ],
    Ve: { si: 0.7, kl: 1.8, ml: 2.8, gp: 0.6 },
    ii(s, V = s.V) {
      const ve = this.Ve[s.y],
        i = V > 0 ? min(100, 20 * exp((V - ve) * 9)) : 0
      return s.y == "gp" ? i - s.isk * 4 : i
    },
    ol: {
      V: ["Gerilim", "V", (s) => s.V],
      i: ["Akım", "mA", (s) => SID.yariiletken.ii(s), 1],
      Ve: ["Eşik gerilimi", "V", (s) => SID.yariiletken.Ve[s.y], 1],
    },
    gr: ["V", "i"],
    step(s, dt) {
      s.e ??= [...Array(28)].map((_, i) => [i < 14 ? 0 : 1, rnd(), rnd()])
      const i = this.ii(s)
      for (const p of s.e) p[1] = (p[1] + dt * (i > 0.5 ? clamp(i, 3, 60) * 0.012 : 0)) % 1
    },
    draw(s) {
      const x = 70,
        y = 120,
        w = 430,
        h = 150,
        i = this.ii(s),
        dz = clamp(46 - (s.V / this.Ve[s.y]) * 44, 4, 96)
      R(x, y, w / 2, h, "#c0397a", 12)
      R(x + w / 2, y, w / 2, h, "#2f6bff", 12)
      R(x + w / 2 - dz, y, 2 * dz, h, "#dfe6f7dd")
      T("p tipi", x + 16, y + 20, { b: 1, s: 18 })
      T("n tipi", x + w - 16, y + 20, { b: 1, s: 18, a: "right" })
      if (dz > 18) {
        T("boşaltılmış", x + w / 2, y + h / 2 - 10, { a: "center", c: K.ink, s: 14 })
        T("bölge", x + w / 2, y + h / 2 + 10, { a: "center", c: K.ink, s: 14 })
      }
      for (const [t, a, b] of s.e || []) {
        const L0 = w / 2 - dz - 16,
          ak = i > 0.5
        let px
        if (t == 0) px = ak ? x + 10 + a * (w / 2) : x + 12 + a * L0
        else px = ak ? x + w - 10 - a * (w / 2) : x + w - 12 - a * L0
        const py = y + 38 + b * (h - 52)
        if (t == 0) C(px, py, 7, null, "#fff", 2.5)
        else C(px, py, 6, K.ac)
      }
      T("○ boşluk    ● elektron", x + w / 2, y + h + 22, { a: "center", s: 14 })
      if (s.y == "kl" || s.y == "ml") {
        const c = s.y == "kl" ? "#ff3b2a" : "#4f7dff",
          p = clamp(i / 40, 0, 1)
        if (p > 0.02) {
          C(x + w / 2, y + h / 2, 190, rg(x + w / 2, y + h / 2, 190, alfa(c, 0.75 * p), alfa(c, 0)))
          for (let k = 0; k < 6; k++) {
            const f = (zaman + k / 6) % 1,
              q = []
            for (let j = 0; j < 20; j++)
              q.push([x + w / 2 + (k - 2.5) * 24 + j * 1.4, y - 10 - f * 70 - j + sin(j) * 4])
            L(q, alfa(c, 1 - f), 3)
          }
        }
      }
      if (s.y == "gp" && s.isk)
        for (let k = 0; k < s.isk; k++) {
          const f = (zaman * 0.9 + k / s.isk) % 1
          ok(
            x + 60 + k * 34 - 40 * (1 - f),
            y - 90 + f * 70,
            x + 76 + k * 34 - 40 * (1 - f),
            y - 66 + f * 70,
            K.sar,
            4,
          )
        }
      L(
        [
          [x, y + h / 2],
          [x - 34, y + h / 2],
          [x - 34, GY - 10],
          [x + w / 2 - 50, GY - 10],
        ],
        "#e08a4a",
        5,
      )
      L(
        [
          [x + w, y + h / 2],
          [x + w + 34, y + h / 2],
          [x + w + 34, GY - 10],
          [x + w / 2 + 50, GY - 10],
        ],
        "#e08a4a",
        5,
      )
      const v = s.V
      R(x + w / 2 - 50, GY - 30, 100, 40, "#22305f", 7)
      T((v < 0 ? "− " : "+ ") + N(abs(v), 1) + " V " + (v < 0 ? "+" : "−"), x + w / 2, GY - 9, {
        a: "center",
        b: 1,
      })
      metre(x + w - 10, GY - 10, N(i, 1), "mA", "akım")
      E(
        i < -1
          ? "Akımın yönü ters: diyot elektrik üretiyor"
          : v < 0
            ? "Ters besleme: bölge genişledi, akım yok"
            : i > 1
              ? "Doğru besleme: akım geçiyor"
              : "Eşik aşılmadı",
        285,
        56,
        i > 1 || i < -1 ? "#0f8f5a" : "#e8412a",
        "#fff",
        18,
      )
      plot(
        580,
        50,
        300,
        300,
        [
          {
            p: [...Array(121)].map((_, k) => {
              const V = -3 + k * 0.05
              return [V, this.ii(s, V)]
            }),
            c: K.mav,
          },
          { p: [[s.V, i]], c: K.kir, d: 7 },
        ],
        { xl: "gerilim (V)", yl: "akım (mA)", x0: -3, x1: 3, y0: -45, y1: 100 },
      )
    },
    gor: [
      yapT("Ters gerilim uygula: boşaltılmış bölge ne oldu?", (s) => s.V <= -1, { V: -2 }),
      yapT("Silisyum diyodu iletime geçir.", (s) => s.y == "si" && SID.yariiletken.ii(s) > 10, {
        y: "si",
        V: 0.8,
      }),
      [
        "Üç farklı diyotta eşik gerilimini kaydet.",
        (s, Q) => new Set(Q.map((r) => r.Ve)).size >= 3,
        (s) => {
          for (const y of ["si", "kl", "ml"]) {
            ayar("y", y)
            kaydet()
          }
        },
      ],
      yapT(
        "Mavi LED’i yak. Kırmızıdan neden daha yüksek gerilim istedi?",
        (s) => s.y == "ml" && SID.yariiletken.ii(s) > 10,
        { y: "ml", V: 2.9 },
      ),
      yapT(
        "Güneş pilini ışıkla çalıştır, dışarıdan gerilim verme.",
        (s) => s.y == "gp" && s.V == 0 && s.isk >= 5,
        { y: "gp", V: 0, isk: 8 },
      ),
    ],
    son: "n tipinde elektronlar, p tipinde boşluklar yük taşır. İkisinin birleştiği yerde boşaltılmış bölge oluşur. Doğru beslemede bu bölge daralıp akım geçer, ters beslemede genişleyip akımı keser. LED’de birleşen elektron ve boşluk foton yayar; güneş pilinde foton bu çifti ayırıp gerilim üretir.",
    fm: "LED: e·V_eşik ≈ h·f",
    an: [
      [
        "Mavi LED’in eşik geriliminin kırmızıdan büyük olması neyle açıklanır?",
        [
          "Mavi fotonun enerjisinin daha büyük olmasıyla",
          "Mavi ışığın daha hızlı olmasıyla",
          "Kırmızı LED’in daha küçük olmasıyla",
          "Mavi LED’in camının kalın olmasıyla",
        ],
        "E = hf.",
      ],
      [
        "Şarj aletinde diyot köprüsünün görevi nedir?",
        ["Alternatif akımı tek yönlü hâle getirmek", "Gerilimi yükseltmek", "Isı üretmek", "Frekansı artırmak"],
        "Diyot akımı tek yönde geçirir.",
      ],
    ],
    gun: "2014 Nobel Fizik Ödülü, beyaz LED aydınlatmayı mümkün kılan mavi LED’i geliştirenlere verildi.",
  })

  SIM("superilet", {
    g,
    u,
    k: "12.6.3",
    ad: "Havada duran mıknatıs",
    bg: "koyu",
    bag: "Sıvı azotla soğutulan siyah bir tablet ve üstünde havada asılı kalan bir mıknatıs. Ne ip var ne hile. Sıcaklığı düşür ve direncin bir anda yok oluşunu yakala.",
    soru: "Süperiletkenlik azar azar mı, birdenbire mi ortaya çıkar?",
    tah: [
      "Kritik sıcaklığın altında süperiletkenin elektrik direnci nasıldır?",
      ["Sıfır", "Çok küçük ama sıfırdan farklı", "Sonsuz", "Oda sıcaklığındaki kadar"],
      "Başlatılan akım kayıpsız sürer.",
    ],
    v: () => ({ T: 290, m: "yb", y: 0 }),
    ui: [
      ["s", "T", "Sıcaklık", 2, 300, 1, "K"],
      [
        "c",
        "m",
        "Malzeme",
        [
          ["yb", "YBCO seramik (92 K)"],
          ["hg", "Cıva (4,2 K)"],
          ["cu", "Bakır (süperiletken olmaz)"],
        ],
      ],
    ],
    Tc: { yb: 92, hg: 4.2, cu: 0 },
    Rr(s, T_ = s.T) {
      const c = this.Tc[s.m]
      return T_ < c ? 0 : s.m == "cu" ? 0.6 + T_ * 0.0833 : s.m == "hg" ? 0.5 + T_ * 0.17 : 3 + T_ * 0.24
    },
    ol: {
      T: ["Sıcaklık", "K", (s) => s.T, 0],
      C: ["Sıcaklık", "°C", (s) => s.T - 273, 0],
      R: ["Direnç (bağıl)", "", (s) => SID.superilet.Rr(s), 2],
    },
    gr: ["T", "R"],
    step(s, dt) {
      s.y += ((s.T < this.Tc[s.m] ? 1 : 0) - s.y) * min(1, dt * 2.5)
    },
    draw(s) {
      const x = 240,
        y = 360,
        sp = s.T < this.Tc[s.m],
        h = s.y * 92
      R(x - 130, y + 22, 260, 70, "#c8d2ea", 12)
      R(x - 118, y + 10, 236, 64, mix("#2f8fe8", "#e8412a", s.T / 300), 10)
      if (s.T < 120)
        for (let i = 0; i < 14; i++) {
          const f = (zaman * 0.25 + i / 14) % 1
          C(x - 130 + i * 20 + sin(f * 6 + i) * 14, y + 20 + f * 70, 14 + f * 16, alfa("#ffffff", 0.3 * (1 - f)))
        }
      R(x - 86, y - 14, 172, 30, { yb: "#15182a", hg: "#a9b3c8", cu: "#d0763a" }[s.m], 6)
      const my = y - 34 - h
      for (let i = -3; i <= 3; i++) {
        X.strokeStyle = "#8fa2ff"
        X.lineWidth = 2
        X.beginPath()
        const a = i * 26
        if (sp) {
          if (!i) continue
          const g_ = Math.sign(i)
          X.moveTo(x + a * 0.55, my + 14)
          X.bezierCurveTo(
            x + a * 0.7,
            my + h * 0.8 + (3 - abs(i)) * 4,
            x + g_ * (100 + abs(i) * 6),
            y - 30 - abs(i) * 8,
            x + g_ * (136 + abs(i) * 16),
            y + 70,
          )
        } else {
          X.moveTo(x + a * 0.6, my + 14)
          X.bezierCurveTo(x + a, y, x + a * 1.2, y + 30, x + a * 1.4, y + 95)
        }
        X.stroke()
      }
      dondur(x, my, s.y * sin(zaman * 1.6) * 0.05, () => {
        R(-44, -18, 88, 18, K.kir, 4)
        R(-44, 0, 88, 18, K.mav, 4)
        T("N", 0, -8, { a: "center", b: 1 })
        T("S", 0, 10, { a: "center", b: 1 })
      })
      E(sp ? "Süperiletken: mıknatıs havada" : "Olağan iletken", x, 60, sp ? "#0f8f5a" : "#5b688f", "#fff", 20)
      E(N(s.T, 0) + " K  (" + N(s.T - 273, 0) + " °C)", x, y + 118, "#ffd24a")
      plot(
        480,
        50,
        400,
        300,
        [
          { p: [...Array(300)].map((_, i) => [i + 1, this.Rr(s, i + 1)]), c: K.mav },
          { p: [[s.T, this.Rr(s)]], c: K.kir, d: 8 },
        ],
        { xl: "sıcaklık (K)", yl: "direnç (bağıl)", x0: 0, x1: 300, y1: 80 },
      )
      T("77 K: sıvı azot, ucuz soğutma", 500, 386, { s: 15 })
      T("4 K: sıvı helyum, pahalı", 500, 410, { s: 15 })
    },
    gor: [
      yapT(
        "YBCO’yu sıvı azot sıcaklığına (77 K) kadar soğut.",
        (s) => s.m == "yb" && s.T <= 77 && s.y > 0.8,
        { m: "yb", T: 77 },
        1.5,
      ),
      yapT("Bakırı 5 K’e soğut: direnç sıfırlandı mı?", (s) => s.m == "cu" && s.T <= 5, { m: "cu", T: 5 }),
      yapT(
        "Meydan okuma: YBCO’nun kritik sıcaklığını 1 K duyarlıkla sapta (mıknatıs havadayken en yüksek sıcaklık).",
        (s) => s.m == "yb" && s.T == 91,
        { m: "yb", T: 91 },
      ),
    ],
    son: "Bazı maddelerin direnci, kendilerine özgü kritik sıcaklığın altında birdenbire sıfır olur. Süperiletken aynı zamanda manyetik alanı içinden dışlar; mıknatısın havada kalması bundandır. Bakır gibi iyi iletkenler soğutulsa da süperiletken olmaz.",
    fm: "T < T_c → R = 0,  içeride B = 0",
    an: [
      [
        "Sıvı azotla (77 K) çalışan süperiletkenlerin bulunması neden devrim sayıldı?",
        [
          "Azotun helyuma göre çok ucuz ve bol olması nedeniyle",
          "Azotun iletken olması nedeniyle",
          "77 K’in oda sıcaklığı olması nedeniyle",
          "Direncin artması nedeniyle",
        ],
        "Uygulama maliyeti büyük ölçüde düştü.",
      ],
      [
        "MR cihazının bobinlerinde süperiletken kullanılmasının yararı nedir?",
        [
          "Isınma kaybı olmadan çok büyük akım taşıyabilmesi",
          "Cihazın sessiz çalışması",
          "Işık yayması",
          "Hastayı ısıtması",
        ],
        "R = 0 olduğundan I²R kaybı yoktur.",
      ],
    ],
    gun: "Japonya’daki maglev treni 600 km/sa’i aşan hıza süperiletken mıknatıslarla ulaştı.",
  })

  SIM("nano", {
    g,
    u,
    k: "12.6.4",
    ad: "Küpü böl: nanonun gücü",
    bg: "koyu",
    bag: "Altın bilezik sarı ve tepkimesiz; altının 20 nanometrelik parçacıkları ise kırmızı ve etkin. Maddeyi değiştirmedin, yalnızca böldün. Peki ne değişti?",
    soru: "Küçülünce hangi oran büyür?",
    tah: [
      "Kenarı 1 cm olan küp, kenarı 0,1 cm olan küplere bölünürse toplam yüzey alanı kaç katına çıkar?",
      ["10", "100", "1000", "Değişmez"],
      "1000 küp × 0,06 cm² = 60 cm²; başta 6 cm².",
    ],
    v: () => ({ n: 0, k: "y" }),
    ui: [
      ["s", "n", "Kaç kez onda birine böl?", 0, 7, 1, ""],
      [
        "c",
        "k",
        "Uygulama",
        [
          ["y", "Yüzey"],
          ["l", "Nilüfer etkisi"],
          ["a", "Altın rengi"],
        ],
      ],
    ],
    kn: (s) => 1 / 10 ** s.n,
    ol: {
      a: ["Parçanın kenarı", "cm", (s) => SID.nano.kn(s)],
      N: ["Parça sayısı", "", (s) => 10 ** (3 * s.n)],
      A: ["Toplam yüzey", "m²", (s) => 6e-4 * 10 ** s.n],
      o: ["Yüzey / hacim", "1/cm", (s) => 6 * 10 ** s.n],
    },
    gr: ["o", "A"],
    draw(s) {
      const cx = 250,
        cy = 235
      if (s.k == "y") {
        const m = min(s.n ? (s.n == 1 ? 5 : s.n == 2 ? 9 : 14) : 1, 14),
          q = 230 / m,
          D = [0.45, -0.32]
        const c = "#f0b92e"
        for (let i = 0; i < m; i++)
          for (let j = 0; j < m; j++) {
            const g_ = m > 1 ? min(3, q * 0.12) : 0
            R(cx - 150 + i * q, cy - 80 + j * q, q - g_, q - g_, mix(c, "#ffffff", ((i * 7 + j * 3) % 5) * 0.05))
          }
        for (let i = 0; i < m; i++)
          for (let j = 0; j < m; j++) {
            const g_ = m > 1 ? min(3, q * 0.12) : 0,
              a = j / m,
              b = (j + 1) / m,
              x = cx - 150 + i * q
            Pg(
              [
                [x + a * 70, cy - 80 - a * 50 - 1],
                [x + q - g_ + a * 70, cy - 80 - a * 50 - 1],
                [x + q - g_ + b * 70 - 1, cy - 80 - b * 50 + 1],
                [x + b * 70 - 1, cy - 80 - b * 50 + 1],
              ],
              mix(c, "#ffffff", 0.4),
            )
            const y = cy - 80 + i * q
            Pg(
              [
                [cx + 80 + a * 70, y - a * 50],
                [cx + 80 + b * 70 - 1, y - b * 50],
                [cx + 80 + b * 70 - 1, y + q - g_ - b * 50],
                [cx + 80 + a * 70, y + q - g_ - a * 50],
              ],
              mix(c, "#000022", 0.3),
            )
          }
        E(s.n ? "parçalar ölçeksiz gösterildi" : "1 cm kenarlı küp", cx, cy + 186)
      } else if (s.k == "l") {
        R(BL, cy + 90, 540 - BL, BB - cy - 90, "#2f8f4e")
        const p = s.n >= 4
        for (let i = 0; i < 28; i++) {
          const x = 10 + i * 19
          if (p)
            Pg(
              [
                [x, cy + 92],
                [x + 9, cy + 70],
                [x + 18, cy + 92],
              ],
              "#45a862",
            )
        }
        const r = 58
        if (p) {
          const x = cx + sin(zaman) * 100
          C(x, cy + 72 - r, r, rg(x - 18, cy + 50 - r, r * 1.5, "#e6f7ff", "#4fb4f0", "#1f6fc0"))
          C(x - 20, cy + 44 - r, 9, "#fff")
          E("damla yuvarlanıp gider, kiri de alır", cx, cy - 110)
        } else {
          X.fillStyle = "#4fb4f0cc"
          X.beginPath()
          X.ellipse(cx, cy + 92, 130, 30, 0, PI, TAU)
          X.fill()
          E("düz yüzeyde damla yayılır", cx, cy - 110)
        }
        E(p ? "nano pürüzlü yüzey" : "pürüzsüz yüzey: 4 kez ya da daha çok böl", cx, cy + 150)
      } else {
        const nm = 1e7 / 10 ** s.n
        const c = nm <= 1 ? "#c9a0a0" : nm <= 10 ? "#d02a3a" : nm <= 100 ? "#8a3f9a" : "#f0b92e"
        for (const d of [-1, 1])
          L(
            [
              [cx + d * 62, cy - 130],
              [cx + d * 62, cy + 110],
            ],
            "#dff1ff",
            5,
          )
        R(cx - 60, cy - 70, 120, 182, alfa(nm > 1000 ? "#bfe3ff" : c, nm > 1000 ? 0.3 : 0.85), 14)
        if (nm > 1000) for (let i = 0; i < 9; i++) C(cx - 44 + i * 11, cy + 98 - (i % 3) * 8, 7, "#f0b92e")
        E(nm > 1000 ? "altın tozu: sarı, dibe çöker" : "altın parçacıklı sıvı: " + N(nm, 0) + " nm", cx, cy + 150)
      }
      cubuk(
        560,
        60,
        310,
        280,
        [
          ["log yüzey", s.n + 1, K.sar],
          ["log sayı/3", s.n + 1, K.mav],
        ],
        8.5,
      )
      R(560, 356, 310, 96, "#fff", 12)
      T("Toplam yüzey", 580, 380, { c: K.ink })
      const A = 6e-4 * 10 ** s.n
      T(A < 1 ? N(A * 1e4, 0) + " cm²" : N(A, A < 10 ? 1 : 0) + " m²", 580, 420, { s: 30, b: 1, c: K.kir })
      if (A >= 6000) T("yaklaşık bir futbol sahası", 700, 380, { s: 13, c: K.ink })
    },
    gor: [
      olcT("Beş farklı bölmede toplam yüzeyi kaydet.", "n", [0, 1, 2, 4, 7]).with(
        1,
        (s, Q) => new Set(Q.map((r) => N(r.o))).size >= 5,
      ),
      yapT("Toplam yüzey bir futbol sahasına yaklaşsın (≈6000 m²).", (s) => s.n == 7, { n: 7 }),
      yapT("Nilüfer yaprağı etkisini oluştur.", (s) => s.k == "l" && s.n >= 4, { k: "l", n: 5 }),
      yapT("Altını kırmızıya dönüştür.", (s) => s.k == "a" && s.n == 6, { k: "a", n: 6 }),
    ],
    son: "Madde bölündükçe hacim aynı kalır, toplam yüzey bölme oranı kadar büyür. Tepkimeler yüzeyde olduğu için nanoparçacıklar çok etkindir. Boyut, ışığın dalga boyunun altına inince renk gibi optik özellikler de değişir. Nano ölçek 1-100 nm aralığıdır.",
    fm: "yüzey / hacim = 6 / a",
    an: [
      [
        "Odun kütüğü zor, talaş kolay, un tozu ise patlayarak yanar. Ortak neden nedir?",
        ["Yüzey/hacim oranının büyümesi", "Kütlenin azalması", "Sıcaklığın artması", "Maddenin değişmesi"],
        "Oksijenle temas yüzeyi büyür.",
      ],
      [
        "Karıncanın kendi ağırlığının katlarını taşıyıp filin taşıyamaması hangi ilkeyle ilgilidir?",
        [
          "Boyut büyüdükçe kas kesitinin ağırlığa oranının küçülmesi",
          "Karıncanın daha zeki olması",
          "Filin tembel olması",
          "Yer çekiminin karıncayı etkilememesi",
        ],
        "Dayanıklılık a², ağırlık a³ ile büyür.",
      ],
    ],
    gun: "Su tutmayan kumaş, güneş kremi, ilaç taşıyıcılar ve işlemcilerdeki transistörler nanoteknoloji ürünüdür.",
  })

  SIM("lazer", {
    g,
    u,
    k: "12.6.5",
    ad: "Lazer üret: fotonlar kopyalansın",
    bg: "koyu",
    bag: "El feneri dağılır, lazer dağılmaz. Çünkü lazerdeki her foton, bir öncekinin tıpatıp kopyasıdır. Atomları uyar, aynaları yerleştir ve kopyalama çığını başlat.",
    soru: "Işık çığının başlaması için uyarılmış atomların sayısı nasıl olmalı?",
    tah: [
      "Lazer ışığı için hangisi doğrudur?",
      [
        "Fotonları aynı frekansta ve aynı fazdadır",
        "Bütün renkleri içerir",
        "Her yöne yayılır",
        "Fotonları farklı hızlardadır",
      ],
      "Uyarılmış emisyonun sonucudur.",
    ],
    v: () => ({ p: 30, a: 1, A: null, f: [], c: 0, t: 0, h: [[0, 0]], P: 0 }),
    ui: [
      ["s", "p", "Pompalama gücü", 0, 100, 5, "%"],
      [
        "c",
        "a",
        "Aynalar",
        [
          [0, "Yok"],
          [1, "Var"],
        ],
      ],
    ],
    ch: (s) => {
      s.t = 0
      s.c = 0
      s.h = [[0, 0]]
      s.f = []
    },
    ol: {
      p: ["Pompalama", "%", (s) => s.p, 0],
      u: ["Uyarılmış atom", "%", (s) => (s.A ? (s.A.filter((a) => a[2] > 0).length / s.A.length) * 100 : 0), 0],
      P: ["Çıkış demeti", "foton/s", (s) => s.P, 0],
    },
    gr: ["p", "P"],
    step(s, dt) {
      if (!s.A) {
        s.A = []
        for (let j = 0; j < 5; j++)
          for (let i = 0; i < 14; i++) s.A.push([150 + i * 37 + (j % 2) * 18, 170 + j * 32, 0])
      }
      s.t += dt
      let ck = 0
      const yeni = []
      for (const a of s.A) {
        if (a[2] <= 0) {
          if (rnd() < (s.p / 100) * dt * 3.2) a[2] = 1
        } else if (rnd() < dt * 0.45) {
          a[2] = 0
          const q = rnd() < 0.28 ? (rnd() < 0.5 ? 0 : PI) : rnd() * TAU
          yeni.push([a[0], a[1], cos(q) * 620, sin(q) * 620, 0])
        }
      }
      for (const f of s.f) {
        f[0] += f[2] * dt
        f[1] += f[3] * dt
        if (abs(f[3]) < 20 && s.f.length < 280)
          for (const a of s.A)
            if (abs(a[1] - f[1]) < 9 && abs(a[0] - f[0]) < abs(f[2] * dt) / 2 + 1) {
              if (a[2] > 0 && rnd() < 0.75) {
                a[2] = 0
                yeni.push([f[0] - f[2] * 0.012, f[1], f[2], 0, 1])
              } else if (a[2] <= 0 && rnd() < 0.22) {
                a[2] = 1
                f.x = 1
              }
            }
        if (f[1] < 140 || f[1] > 330) f.x = 1
        if (+s.a) {
          if (f[0] < 128) {
            f[0] = 128
            f[2] = abs(f[2])
          }
          if (f[0] > 672 && !f.o) {
            if (rnd() < 0.35) {
              f.o = 1
              ck++
            } else {
              f[0] = 672
              f[2] = -abs(f[2])
            }
          }
        } else if (f[0] < 100) f.x = 1
        if (f[0] > BR + 20) f.x = 1
      }
      s.f = s.f.filter((f) => !f.x).concat(yeni)
      s.P += (ck / dt - s.P) * min(1, dt * 1.2)
      if (floor(s.t * 8) > s.h.length) iz(s, s.t, s.P)
    },
    draw(s) {
      R(118, 138, 566, 196, "#ff5a3c18", 10)
      X.strokeStyle = "#bfe3ff"
      X.lineWidth = 3
      X.beginPath()
      X.roundRect(118, 138, 566, 196, 10)
      X.stroke()
      for (let i = 0; i < 7; i++) {
        const x = 165 + i * 78
        for (const y of [112, 360]) {
          R(x - 30, y - 8, 60, 16, mix("#3b4386", "#fff2a0", s.p / 100), 8)
          if (s.p) C(x, y, 36, rg(x, y, 36, alfa("#fff2a0", s.p / 200), "#fff2a000"))
        }
      }
      if (+s.a) {
        R(106, 128, 14, 216, "#dfe6f7", 3)
        R(682, 128, 8, 216, "#dfe6f799", 3)
        E("tam yansıtan ayna", 150, 376, "#fff", K.ink, 14)
        E("yarı geçirgen ayna", 650, 376, "#fff", K.ink, 14)
      }
      for (const a of s.A || []) {
        C(a[0], a[1], a[2] > 0 ? 9 : 7, a[2] > 0 ? K.sar : "#5b6bd0")
      }
      const b = clamp(s.P / 60, 0, 1)
      if (b > 0.03)
        for (const [w, o] of [
          [34, 0.16],
          [18, 0.3],
          [7, 0.95],
        ])
          L(
            [
              [690, 234],
              [BR, 234],
            ],
            alfa("#ff3b2a", o * b),
            w * (0.4 + 0.6 * b),
          )
      for (const f of s.f)
        L(
          [
            [f[0], f[1]],
            [f[0] - f[2] * 0.04, f[1] - f[3] * 0.04],
          ],
          f[4] ? "#ff5a3c" : "#ffb3a0",
          3,
        )
      const u_ = s.A ? (s.A.filter((a) => a[2] > 0).length / s.A.length) * 100 : 0
      E(
        u_ > 50 ? "Nüfus terslenmesi: %" + N(u_, 0) + " uyarılmış" : "%" + N(u_, 0) + " uyarılmış",
        300,
        70,
        u_ > 50 ? "#0f8f5a" : "#5b688f",
        "#fff",
        18,
      )
      E(
        b > 0.3 ? "Lazer çalışıyor!" : +s.a ? "Çığ henüz başlamadı" : "Aynasız: ışık her yöne kaçıyor",
        600,
        70,
        b > 0.3 ? "#e8412a" : "#ffd24a",
        b > 0.3 ? "#fff" : K.ink,
        18,
      )
      plot(118, 398, 566, 112, [ser(s, 1, K.kir)], {
        xl: "süre (s)",
        yl: "demet",
        x1: max(10, s.t),
        y1: max(60, s.P),
      })
      T("sarı: uyarılmış", 705, 420, { s: 14 })
      T("mavi: temel hâl", 705, 444, { s: 14 })
    },
    gor: [
      yapT(
        "Aynaları kaldır ve pompala: demet oluşuyor mu?",
        (s) => !+s.a && s.p >= 50 && s.t > 4,
        { a: 0, p: 80 },
        4.5,
      ),
      yapT("Aynaları tak, düşük pompada (%10) bekle.", (s) => +s.a && s.p <= 10 && s.t > 4, { a: 1, p: 10 }, 4.5),
      yapT(
        "Pompayı artır: atomların yarısından çoğu uyarılsın ve lazer çalışsın.",
        (s) => +s.a && s.P > 25,
        { p: 100 },
        8,
      ),
      olcT("Dört farklı pompa gücünde çıkışı kaydet, eşiği bul.", "p", [10, 30, 60, 100], 6),
    ],
    son: "Uyarılmış atomun yanından geçen foton, onu kendisiyle aynı frekansta, yönde ve fazda ikinci bir foton yaymaya zorlar: uyarılmış emisyon. Atomların çoğu uyarılmışsa ve aynalar ışığı içeride tutarsa çığ büyür. Bu yüzden lazer tek renkli, eş fazlı ve az dağılan bir demettir.",
    fm: "1 foton + uyarılmış atom → 2 özdeş foton",
    an: [
      [
        "Çıkış-pompalama grafiğinin bir eşikten sonra hızla yükselmesi neyi gösterir?",
        [
          "Kopyalanan fotonların, kaçan ve soğurulanları aşmaya başladığını",
          "Aynaların kırıldığını",
          "Atomların bittiğini",
          "Işık hızının arttığını",
        ],
        "Kazanç kayıpları aşınca lazer çalışır.",
      ],
      [
        "Lazer işaretleyiciye doğrudan bakmak düşük güçte bile neden tehlikelidir?",
        [
          "Bütün enerji retinada çok küçük noktada toplandığı için",
          "Gözü soğuttuğu için",
          "Radyoaktif olduğu için",
          "Sesi olduğu için",
        ],
        "Göz merceği paralel demeti tek noktaya odaklar.",
      ],
    ],
    gun: "Barkod okuyucu, göz ameliyatı, metal kesme, fiber internet ve Ay’ın uzaklığının santimetre duyarlıkla ölçülmesi lazerle yapılır.",
  })
}
