import Matter from "matter-js"
import {
  BB,
  BL,
  BR,
  BT,
  C,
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
  exp,
  eylem,
  floor,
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
  min,
  mix,
  nota,
  ok,
  olcT,
  plot,
  pow,
  rad,
  renk,
  rg,
  rnd,
  round,
  ser,
  ses,
  setInk,
  sign,
  sin,
  siren,
  sqrt,
  tan,
  top_,
  yapT,
  yay,
  yenile,
  yildiz,
  zaman,
} from "./engine.js"

// Alt başlıklar için ek deneyler: ölçü aletleri ve günlük hayat
{
  const kart = (x, y, w, h, B) => {
    R(x, y, w, h, "#fffffff2", 12)
    B.forEach(([a, b, c], i) => {
      const g = h / B.length
      T(a, x + 16, y + g * i + g * 0.26, { s: 15, c: K.ink, w: w - 24 })
      T(b, x + 16, y + g * i + g * 0.72, { s: 25, b: 1, w: w - 24, c: c || K.mav })
    })
  }
  // Ölçü okuma alıştırması
  const okuma = (id, o, yeni, uiS, tol, ciz, ek = {}) =>
    SIM(id, {
      ...o,
      reading: true,
      v: () => ({ ...yeni(), c: uiS[3], n: 0, y: 0, m: "" }),
      ui: [uiS, ["b", "den", "Okumamı denetle"], ["b", "yn", "Yeni ölçüm"]],
      act: {
        den: (s) => {
          if (s.ok) return
          const h = abs(s.c - s.d)
          if (h <= tol(s)) {
            s.ok = 1
            s.n++
            s.m = "Doğru okudun: " + N(s.d, ek.b ?? 2) + " " + uiS[6]
            ses(1)
          } else {
            s.y++
            s.m = s.c > s.d ? "Okuman büyük. Çizgilere yeniden bak." : "Okuman küçük. Çizgilere yeniden bak."
            ses(0)
          }
        },
        yn: (s) => {
          Object.assign(s, yeni(s))
          s.ok = 0
          s.m = ""
        },
      },
      ol: {
        n: ["Doğru okuma", "", (s) => s.n, 0],
        y: ["Yanlış okuma", "", (s) => s.y, 0],
        c: ["Senin okuman", uiS[6], (s) => s.c, ek.b ?? 2],
      },
      gr: ["n", "y"],
      gor: [1, 3, 5].map((k, i) => [
        [
          "Aleti bir kez doğru oku.",
          "Üç farklı ölçümü doğru oku.",
          "Meydan okuma: en çok iki yanlışla beş doğru okuma yap.",
        ][i],
        (s) => s.n >= k && (k < 5 || s.y <= 2),
        (s) => {
          while (s.n < k) {
            if (s.ok) eylem("yn")
            s.c = s.d
            eylem("den")
          }
        },
      ]),
      draw(s) {
        ciz(s)
        if (s.m) E(s.m, 450, BT + 26, s.ok ? "#0f8f5a" : "#e8412a", "#fff", 18)
      },
    })
  let g = 9,
    u = "Kuvvet ve hareket"
  okuma(
    "kumpas",
    {
      g,
      u,
      k: "FİZ.9.2.1",
      ad: "Kumpasla cıvata ölç",
      bg: "lab",
      bag: "Bisikletinin selesini tutan cıvata kaybolmuş. Nalburdaki usta “kaçlık?” diye soruyor. Cetvel “6 ile 7 arası” diyor, kumpas ise 0,05 mm’lik farkı gösterebiliyor.",
      soru: "Verniyer, ana cetvelin göremediği kesri nasıl gösterir?",
      tah: [
        "Kumpasta ölçümün milimetre bölümü nereden okunur?",
        [
          "Sürgünün sıfır çizgisinin ana cetvelde geçtiği son çizgiden",
          "Çenelerin ucundan",
          "Verniyerin son çizgisinden",
          "Cetvelin sonundan",
        ],
        "Kesirli bölüm ise ana cetvelle çakışan verniyer çizgisinden okunur.",
      ],
      son: "Verniyerin 20 aralığı 19 mm’ye sığdırılmıştır; her aralık 0,05 mm eksiktir. Bu yüzden çakışan çizginin numarası doğrudan 0,05 mm’lik adımları sayar.",
      fm: "Okuma = ana cetvel (mm) + çakışan çizgi × 0,05 mm",
      an: [
        [
          "Aynı bilyeyi beş kez ölçüp 12,05 - 12,10 - 12,05 - 12,00 - 12,05 mm bulan öğrenci için en iyi sonuç hangisidir?",
          ["12,05 ± 0,05 mm", "12,10 mm", "12,0000 mm", "12 mm"],
          "Ortalama ve alet duyarlığı birlikte yazılır.",
        ],
        [
          "Kumpas boşken 0,10 mm gösteriyor. Okunan 8,40 mm’nin gerçek değeri nedir?",
          ["8,30 mm", "8,50 mm", "8,40 mm", "0,84 mm"],
          "Sıfır hatası okumadan çıkarılır.",
        ],
      ],
      gun: "Torna ustası, diş teknisyeni ve 3B yazıcı kullananlar kumpası her gün eline alır.",
    },
    () => {
      const cs = floor(rnd() * 3)
      return { d: round((4 + rnd() * (cs === 1 ? 1 : 22)) * 20) / 20, cs }
    },
    ["s", "c", "Okuman", 0, 30, 0.05, "mm"],
    () => 0.025,
    (s) => {
      const q = 16,
        x0 = 90,
        y = 190,
        dx = s.d * q
      R(x0 - 60, y, 790, 64, gr(0, y, 0, y + 64, "#eef1f5", "#b9c1cc"), 4)
      R(x0 - 60, y - 70, 58, 70, "#c3cad5", 4)
      Pg(
        [
          [x0 - 60, y + 60],
          [x0, y + 60],
          [x0, y + 190],
          [x0 - 16, y + 190],
          [x0 - 60, y + 110],
        ],
        "#c3cad5",
        "#7b8494",
        2,
      )
      for (let i = 0; i <= 45; i++) {
        const x = x0 + 20 + i * q
        L(
          [
            [x, y + 64],
            [x, y + 64 - (i % 10 ? (i % 5 ? 14 : 22) : 32)],
          ],
          K.ink,
          1.6,
        )
        if (i % 10 == 0) T(i / 10 + "", x, y + 20, { a: "center", s: 18, b: 1 })
      }
      T("cm", x0 + 20 + 45 * q + 8, y + 20, { s: 14 })
      const vx = x0 + 20 + dx
      R(vx - 20, y + 64, 20 * 0.95 * q + 50, 54, "#dfe4ec", 4)
      Pg(
        [
          [x0 + dx, y + 60],
          [x0 + dx + 62, y + 60],
          [x0 + dx + 62, y + 110],
          [x0 + dx + 16, y + 190],
          [x0 + dx, y + 190],
        ],
        "#b5bdc9",
        "#7b8494",
        2,
      )
      for (let i = 0; i <= 20; i++) {
        const x = vx + i * 0.95 * q
        const aligned = i === round(s.d * 20) % 20
        L(
          [
            [x, y + 64],
            [x, y + 64 + (i % 2 ? 14 : 24)],
          ],
          aligned ? K.kir : K.ink,
          aligned ? 3 : 1.8,
        )
        if (i % 5 == 0) T(String(i), x, y + 100, { a: "center", s: 13 })
      }
      T("0,05 mm", vx + 260, y + 136, { a: "right", s: 14 })
      const w = dx
      if (s.cs == 0) {
        R(x0, y + 118, w, 64, gr(0, y + 118, 0, y + 182, "#f7d774", "#b57d10"), 2)
        for (let i = 6; i < w; i += 7)
          L(
            [
              [x0 + i, y + 118],
              [x0 + i - 4, y + 182],
            ],
            "#8a5a08",
            1.4,
          )
      } else if (s.cs == 1) top_(x0 + w / 2, y + 150, w / 2, "#a9b3c8")
      else R(x0, y + 116, w, 70, "#8a5a3a", 3)
      T(["pirinç cıvata", "çelik bilye", "ahşap çubuk"][s.cs] + " ölçülüyor", x0, y + 222, { s: 15 })
      T(
        "Sürgünün sıfırına kadar tam milimetreleri say. Kırmızı çizginin numarasını 0,05 mm ile çarp.",
        60,
        GY + 44,
        { s: 15, c: "#fff" },
      )
    },
  )

  okuma(
    "mikrometre",
    {
      g,
      u,
      k: "FİZ.9.2.1",
      ad: "Saç telin kaç mikron?",
      bg: "lab",
      bag: "Bir saç teli mi daha kalın, bir kâğıt mı? Çıplak gözle karar veremezsin. Mikrometrenin vidası, milimetrenin yüzde birini parmağının ucunda hissettirir.",
      soru: "Bir vida, çok küçük uzunlukları nasıl büyütür?",
      tah: [
        "Tamburun bir tam turunda mil 0,5 mm ilerliyor ve tambur 50 bölmeliyse duyarlık nedir?",
        ["0,01 mm", "0,05 mm", "0,1 mm", "0,5 mm"],
        "0,5 / 50 = 0,01 mm.",
      ],
      son: "Vidanın bir turda ilerlediği küçük yol, tambur çevresindeki 50 bölmeye yayılır. Kovandaki çizgi 0,5 mm’lik adımları, tambur yüzde birleri verir. Tipik saç 0,05-0,09 mm, fotokopi kâğıdı yaklaşık 0,1 mm’dir.",
      fm: "Okuma = kovan (0,5 mm adım) + tambur × 0,01 mm",
      an: [
        [
          "Tek kâğıdın kalınlığını cetvelle bulmanın en akıllıca yolu nedir?",
          [
            "500 yaprağı ölçüp 500’e bölmek",
            "Kâğıdı büyüteçle ölçmek",
            "Kâğıdı katlamamak",
            "Cetveli eğik tutmak",
          ],
          "Hata da 500’e bölünür.",
        ],
        [
          "Mikrometre cırcırından çevrilmezse ne olur?",
          ["Cisim ezilir, okuma küçük çıkar", "Okuma büyük çıkar", "Tambur bölmeleri değişir", "Hiçbir şey"],
          "Cırcır her ölçümde aynı sıkma kuvvetini sağlar.",
        ],
      ],
      gun: "Motor pistonları, saat parçaları ve telefon ekran camları mikrometreyle denetlenir.",
    },
    () => {
      const L_ = [
          ["saç teli", 0.06, 0.09],
          ["kâğıt", 0.09, 0.12],
          ["tel", 0.4, 2.2],
          ["yaprak", 0.2, 0.5],
          ["madenî para", 1.6, 2.2],
          ["bilye", 3, 7],
        ],
        a = L_[floor(rnd() * 6)]
      return { d: round((a[1] + rnd() * (a[2] - a[1])) * 100) / 100, ne: a[0] }
    },
    ["s", "c", "Okuman", 0, 8, 0.01, "mm"],
    () => 0.005,
    (s) => {
      const y = 230,
        q = 44,
        x0 = 250,
        kv = s.d * q,
        tx_ = x0 + kv
      R(70, y - 40, x0 - 70 + 420, 80, gr(0, y - 40, 0, y + 40, "#f3f5f8", "#9aa4b3"), 6)
      L(
        [
          [x0 - 10, y],
          [x0 + 420, y],
        ],
        K.ink,
        2,
      )
      for (let i = 0; i <= 8; i++) {
        L(
          [
            [x0 + i * q, y],
            [x0 + i * q, y - 22],
          ],
          K.ink,
          2,
        )
        T(i + "", x0 + i * q, y - 32, { a: "center", s: 13 })
        if (i < 8)
          L(
            [
              [x0 + (i + 0.5) * q, y],
              [x0 + (i + 0.5) * q, y + 18],
            ],
            K.ink,
            2,
          )
      }
      R(tx_, y - 92, 330, 184, gr(0, y - 92, 0, y + 92, "#dfe4ea", "#fbfcfd", "#8d97a6"), 8)
      const t = round(s.d * 100) % 50
      for (let i = -9; i <= 9; i++) {
        const n = (((round(t) + i) % 50) + 50) % 50,
          yy = y - (round(t) + i - t) * 13
        if (abs(yy - y) < 88) {
          L(
            [
              [tx_, yy],
              [tx_ + (n % 5 ? 18 : 34), yy],
            ],
            K.ink,
            2,
          )
          if (n % 5 == 0) T(n + "", tx_ + 42, yy, { s: 16, b: 1 })
        }
      }
      for (let i = 0; i < 18; i++)
        L(
          [
            [tx_ + 100 + i * 12, y - 90],
            [tx_ + 100 + i * 12, y + 90],
          ],
          "#0000001f",
          3,
        )
      kart(60, 370, 300, 70, [["Çenelerin arasında", s.ne]])
      T("Çizgi üstte 1 mm, altta yarım milimetre gösterir.", 450, GY + 30, { s: 15, c: "#fff" })
      T("Tamburda orta çizginin karşısındaki sayıyı ekle.", 450, GY + 54, { s: 15, c: "#fff" })
    },
  )

  okuma(
    "mezur",
    {
      g,
      u,
      k: "FİZ.9.2.1",
      ad: "Şurup ölçeği: menisküs",
      bg: "lab",
      bag: "Mutfak ölçü kabında 40 mL mi 42 mL mi var, bakış açına göre değişiyor. Laboratuvarda bu yanılgının adı paralaks. Gözünü doğru yere koy.",
      soru: "Sıvı düzeyi hangi noktadan ve nereden bakarak okunur?",
      tah: [
        "Suyun camdaki eğri yüzeyi (menisküs) hangi noktasından okunur?",
        ["En alt noktasından", "Kenarlarından", "Ortalamasından", "Cam üst kenarından"],
        "Su cama tırmanır, gerçek düzey ortadaki alt noktadır.",
      ],
      son: "Düzey, göz hizasında ve menisküsün alt noktasından okunur. İki çizgi arasında kalan bölüm yarım bölmeye kadar kestirilir. Cisim tamamen suya batırıldığında su seviyesindeki artıştan cismin hacmi bulunur. Kap başlangıçta ağzına kadar doluysa taşan suyun hacmi cismin hacmine eşittir.",
      fm: "V_cisim = V_son − V_ilk",
      an: [
        [
          "Suya atılan taş düzeyi 38 mL’den 53 mL’ye çıkarıyor. Taşın kütlesi 39 g ise öz kütlesi kaç g/cm³’tür?",
          ["2,6", "0,74", "1,5", "39"],
          "39 / 15 = 2,6.",
        ],
        [
          "Yukarıdan bakarak okuyan biri hangi yanılgıya düşer?",
          [
            "Düzeyi olduğundan büyük okur",
            "Olduğundan küçük okur",
            "Doğru okur",
            "Yalnızca renkli sıvıda yanılır",
          ],
          "Bakış doğrusu ön yüzdeki daha yüksek çizgiyi keser.",
        ],
      ],
      gun: "Şurup kaşığı, bebek biberonu ve yağ çubuğu aynı dikkatle okunur.",
    },
    () => ({ d: round((12 + rnd() * 80) * 2) / 2 }),
    ["s", "c", "Okuman", 0, 100, 0.5, "mL"],
    () => 0.25,
    (s) => {
      const x = 300,
        y1 = GY - 14,
        H = 350,
        f = (v) => y1 - 14 - v * 3.2
      R(x - 90, y1, 180, 14, "#c8e0ef", 4)
      R(x - 52, 60, 104, y1 - 60, "#ffffff66", 8)
      const y = f(s.d)
      X.fillStyle = "#2f8fe8cc"
      X.beginPath()
      X.moveTo(x - 48, y - 10)
      X.quadraticCurveTo(x - 40, y, x - 14, y)
      X.lineTo(x + 14, y)
      X.quadraticCurveTo(x + 40, y, x + 48, y - 10)
      X.lineTo(x + 48, y1)
      X.lineTo(x - 48, y1)
      X.fill()
      L(
        [
          [x - 52, 56],
          [x - 52, y1],
          [x + 52, y1],
          [x + 52, 56],
        ],
        "#8fb6cf",
        4,
      )
      for (let i = 0; i <= 100; i += 1) {
        if (FS > 1.3 && i % 2) continue
        L(
          [
            [x - 52, f(i)],
            [x - 52 + (i % 10 ? (i % 5 ? 16 : 24) : 40), f(i)],
          ],
          "#103a8a",
          i % 10 ? 1.3 : 2.4,
        )
        if (i % 10 == 0) T(i + "", x + 2, f(i), { s: 14, c: "#103a8a", b: 1 })
      }
      // büyüteç
      const mx = 640,
        my = 210,
        rr = 140
      X.save()
      X.beginPath()
      X.arc(mx, my, rr, 0, TAU)
      X.clip()
      R(mx - rr, my - rr, 2 * rr, 2 * rr, "#f5faff")
      const F = (v) => my - (v - s.d) * 24
      X.fillStyle = "#2f8fe8cc"
      X.beginPath()
      X.moveTo(mx - 90, my - 34)
      X.quadraticCurveTo(mx - 70, my, mx - 10, my)
      X.quadraticCurveTo(mx + 90, my, mx + 110, my - 34)
      X.lineTo(mx + 110, my + rr)
      X.lineTo(mx - 90, my + rr)
      X.fill()
      L(
        [
          [mx - 90, my - rr],
          [mx - 90, my + rr],
        ],
        "#8fb6cf",
        7,
      )
      for (let i = floor(s.d) - 7; i < s.d + 8; i++) {
        L(
          [
            [mx - 88, F(i)],
            [mx - 88 + (i % 10 ? (i % 5 ? 46 : 66) : 92), F(i)],
          ],
          "#103a8a",
          i % 5 ? 2 : 4,
        )
        if (i % 5 == 0) T(i + "", mx + 16, F(i), { s: 20, b: 1, c: "#103a8a" })
      }
      X.restore()
      C(mx, my, rr, null, K.ink, 9)
      L(
        [
          [mx + 100, my + 100],
          [mx + 170, my + 170],
        ],
        K.ink,
        18,
      )
      E("mL", mx, my + rr + 26)
    },
    { b: 1 },
  )

  u = "Akışkanlar"
  SIM("hidrolik", {
    g,
    u,
    k: "FİZ.9.3.2, 9.3.3",
    ad: "Tek parmakla araba kaldır",
    bg: "depo",
    bag: "Oto tamircisi küçük bir pedala basıyor, 1,2 tonluk otomobil yükseliyor. Hile yok: kapalı sıvıdaki basınç her yere aynı iletiliyor. Peki bedeli ne?",
    soru: "Küçük kuvvet büyük yükü kaldırıyorsa kazanç nereden geliyor?",
    tah: [
      "Büyük pistonun alanı küçüğün 50 katıysa kuvvet kaç kat büyür?",
      ["50", "25", "2500", "Değişmez"],
      "Basınç her yerde aynı: F/A sabit.",
    ],
    v: () => ({ F: 150, a: 8, A: 200, m: 1200, h: 0, t: 0 }),
    ui: [
      ["s", "F", "Pedala uygulanan kuvvet", 50, 800, 10, "N"],
      ["s", "a", "Küçük piston alanı", 4, 40, 2, "cm²"],
      ["s", "A", "Büyük piston alanı", 100, 800, 50, "cm²"],
      ["s", "m", "Araç kütlesi", 600, 2400, 100, "kg"],
    ],
    G2: (s) => (s.F * s.A) / s.a,
    ol: {
      F: ["Küçük kuvvet", "N", (s) => s.F, 0],
      o: ["Alan oranı", "", (s) => s.A / s.a, 1],
      P: ["Sıvı basıncı", "kPa", (s) => (s.F / s.a) * 10, 0],
      F2: ["Büyük pistondaki kuvvet", "N", (s) => SID.hidrolik.G2(s), 0],
      G: ["Aracın ağırlığı", "N", (s) => s.m * 9.8, 0],
    },
    gr: ["o", "F2"],
    step(s, dt) {
      const k = this.G2(s) >= s.m * 9.8
      s.h = clamp(s.h + (k ? 0.5 : -0.8) * dt * min(1, abs(this.G2(s) / s.m / 9.8 - 1) * 3 + 0.3), 0, 1)
    },
    draw(s) {
      const y0 = GY - 6,
        k = 26 + sqrt(s.a) * 3.4,
        b = 60 + sqrt(s.A) * 4,
        x1 = 190,
        x2 = 580,
        yk = y0 - 70 - (1 - s.h) * 0 + s.h * 44 - 60,
        yb = y0 - 60 - s.h * 70
      R(x1 - k / 2 - 10, y0 - 190, k + 20, 196, "#4a5568", 6)
      R(x2 - b / 2 - 10, y0 - 150, b + 20, 156, "#4a5568", 6)
      R(x1, y0 - 14, x2 - x1, 34, "#4a5568")
      R(x1 - k / 2, yk + 14, k, y0 + 6 - yk - 14, "#e0982a")
      R(x2 - b / 2, yb + 12, b, y0 + 6 - yb - 12, "#e0982a")
      R(x1, y0 - 4, x2 - x1, 14, "#e0982a")
      R(x1 - k / 2, yk, k, 16, "#dfe5ee", 3)
      R(x1 - 5, yk - 120, 10, 122, "#dfe5ee")
      ok(x1, yk - 190, x1, yk - 126, K.kir, 9)
      E(s.F + " N", x1, yk - 206, "#e8412a", "#fff", 18)
      R(x2 - b / 2, yb, b, 16, "#dfe5ee", 3)
      R(x2 - 12, yb - 70, 24, 72, "#dfe5ee")
      R(x2 - 120, yb - 80, 240, 12, "#f0b414", 3)
      araba(x2, yb - 80, K.mav, 1, 1.45)
      const f = this.G2(s),
        w = s.m * 9.8
      E(N(f, 0) + " N ↑", x2 + 190, yb - 60, "#0f8f5a", "#fff", 18)
      E("ağırlık " + N(w, 0) + " N", x2 + 190, yb - 28)
      for (let i = 0; i < 9; i++) {
        const t = (zaman * 0.2 * (f >= w) + i / 9) % 1
        C(lerp(x1, x2, t), y0 + 3, 3, "#fff8")
      }
      kart(300, 60, 250, 92, [["Sıvı basıncı (her yerde aynı)", N((s.F / s.a) * 10, 0) + " kPa", K.tur]])
      E(f >= w ? "Araç yükseliyor" : "Kuvvet yetmiyor", 450, BT + 26, f >= w ? "#0f8f5a" : "#e8412a", "#fff", 18)
    },
    gor: [
      yapT("Aracı yerden kaldır.", (s) => s.h > 0.6, { F: 500 }, 4),
      olcT("Dört farklı büyük piston alanında kuvveti kaydet.", "o", [1, 2, 3, 4]).with(2, () => {
        for (const A of [100, 200, 400, 800]) {
          ayar("A", A)
          kaydet()
        }
      }),
      yapT(
        "Meydan okuma: 2400 kg’lık minibüsü en çok 150 N ile kaldır.",
        (s) => s.m == 2400 && s.F <= 150 && s.h > 0.6,
        { m: 2400, F: 150, a: 4, A: 800 },
        5,
      ),
    ],
    son: "Kapalı sıvıya uygulanan basınç her noktaya aynen iletilir (Pascal İlkesi). Alan kaç kat büyükse kuvvet o kadar büyür. Bedeli yoldur: küçük piston çok, büyük piston az hareket eder; iş kazancı yoktur.",
    fm: "F₁/A₁ = F₂/A₂,  F₁·h₁ = F₂·h₂",
    an: [
      [
        "Oranı 100 olan krikoyla aracı 10 cm kaldırmak için küçük piston toplam kaç m basılır?",
        ["10", "0,1", "1", "100"],
        "h₁ = 100 × 0,10 m.",
      ],
      [
        "Fren hidroliğine hava kaçarsa pedal neden boşa gider?",
        ["Hava sıkışır, basınç balatalara iletilmez", "Hava yağdan ağırdır", "Yağ donar", "Pedal ağırlaşır"],
        "Sıvılar neredeyse sıkışmaz, gazlar sıkışır.",
      ],
    ],
    gun: "Motosikletin ön freni, iş makinesinin kepçesi ve berber koltuğu aynı ilkeyle çalışır.",
  })

  SIM("gemi", {
    g,
    u,
    k: "FİZ.9.3.5, 9.3.6",
    ad: "Gemiyi batırmadan yükle",
    bg: "deniz",
    bag: "İzmir Limanı’nda yük amirisin. Geminin yan tarafındaki yükleme çizgisi suya girerse sefer izni yok. Üstelik gemi önce denizden, sonra tatlı su nehrinden geçecek.",
    soru: "Çelik suda batarken çelik gemi neden yüzer?",
    tah: [
      "Gemi yüklendikçe kaldırma kuvveti nasıl değişir?",
      ["Artar, çünkü daha çok hacim batar", "Azalır", "Değişmez", "Sıfırlanır"],
      "Yüzen cisimde kaldırma kuvveti hep ağırlığa eşittir.",
    ],
    v: () => ({ y: 4000, su: "d", b: 20, bat: 0 }),
    ui: [
      ["s", "y", "Yük", 0, 16000, 500, "ton"],
      [
        "c",
        "su",
        "Su",
        [
          ["d", "Deniz (1025)"],
          ["t", "Tatlı su (1000)"],
          ["o", "Tuz Gölü (1200)"],
        ],
      ],
      ["s", "b", "Geminin genişliği", 14, 26, 2, "m"],
    ],
    d: { d: 1025, t: 1000, o: 1200 },
    hs(s) {
      const m = 6000 + s.y,
        A = 120 * s.b * 0.8,
        h = (m * 1000) / this.d[s.su] / A
      return { m, h, bt: h > 11 }
    },
    ol: {
      m: ["Toplam kütle", "ton", (s) => SID.gemi.hs(s).m, 0],
      V: ["Batan hacim", "m³", (s) => (SID.gemi.hs(s).m * 1000) / SID.gemi.d[s.su], 0],
      h: ["Batma derinliği", "m", (s) => SID.gemi.hs(s).h],
      F: ["Kaldırma kuvveti", "MN", (s) => (SID.gemi.hs(s).m * 9.8) / 1000, 1],
    },
    gr: ["m", "h"],
    step(s, dt) {
      const h = min(this.hs(s).h, 16)
      s.bat += (h - s.bat) * min(1, dt * 2)
    },
    draw(s) {
      const y0 = 300,
        q = 13,
        h = s.bat,
        w = s.b * 13 + 60,
        x = 330,
        H = 11 * q,
        yt = y0 + h * q - H + sin(zaman * 1.3) * 3
      X.save()
      X.beginPath()
      X.rect(BL, BT, BR - BL, BB - BT)
      X.clip()
      Pg(
        [
          [x - w / 2 - 20, yt],
          [x + w / 2 + 20, yt],
          [x + w / 2 - 14, yt + H],
          [x - w / 2 + 14, yt + H],
        ],
        "#26305a",
      )
      Pg(
        [
          [x - w / 2 + 2, yt + H * 0.55],
          [x + w / 2 - 2, yt + H * 0.55],
          [x + w / 2 - 14, yt + H],
          [x - w / 2 + 14, yt + H],
        ],
        "#b5281c",
      )
      R(x - w / 2 + 20, yt - 70, 70, 70, "#fff", 4)
      for (let i = 0; i < 3; i++) R(x - w / 2 + 28 + i * 20, yt - 58, 14, 12, "#8fc4e8", 2)
      const n = round(s.y / 800)
      for (let i = 0; i < n; i++)
        R(
          x - w / 2 + 104 + (i % 5) * ((w - 120) / 5),
          yt - 20 - floor(i / 5) * 20,
          (w - 120) / 5 - 3,
          18,
          [K.kir, K.mav, K.tur, K.yes, K.sar][i % 5],
          2,
        )
      const yc = yt + H - 8.6 * q
      C(x + w / 2 - 60, yc, 15, null, "#fff", 3)
      L(
        [
          [x + w / 2 - 84, yc],
          [x + w / 2 - 36, yc],
        ],
        "#fff",
        3,
      )
      X.restore()
      X.fillStyle = s.su == "t" ? "#3f9a8acc" : s.su == "o" ? "#d88a9acc" : "#1c6fb0cc"
      X.beginPath()
      X.moveTo(BL, BB)
      for (let a = BL; a <= BR + 20; a += 20) X.lineTo(a, y0 + sin(a * 0.03 + zaman * 1.6) * 4)
      X.lineTo(BR + 20, BB)
      X.fill()
      const H_ = this.hs(s)
      const G_ = min(120, H_.m * 0.006)
      ok(x, yt + H * 0.5, x, yt + H * 0.5 + G_, K.sar, 8, "G")
      ok(x + 30, yt + H * 0.5 + 4, x + 30, yt + H * 0.5 + 4 - G_, "#ff6a4a", 8, "Fₖ")
      kart(620, 60, 250, 140, [
        ["Batma derinliği", N(H_.h) + " m", H_.h > 8.6 ? K.kir : K.yes],
        ["İzin verilen en çok", "8,60 m", K.ink],
      ])
      E(
        H_.bt ? "Su güverteyi aştı!" : H_.h > 8.6 ? "Yükleme çizgisi battı: sefere izin yok" : "Sefere uygun",
        330,
        BT + 28,
        H_.h > 8.6 ? "#e8412a" : "#0f8f5a",
        "#fff",
        19,
      )
    },
    gor: [
      olcT("Dört farklı yükte batma derinliğini kaydet.", "m", [1, 2, 3, 4]).with(2, () => {
        for (const y of [0, 4000, 8000, 12000]) {
          ayar("y", y)
          kaydet()
        }
      }),
      yapT("Yükü değiştirmeden denizden tatlı suya geç. Gemi ne yaptı?", (s) => s.su == "t", { su: "t" }),
      yapT(
        "Meydan okuma: tatlı suda izin verilen en büyük yükü taşı (genişlik 20 m, çizgiye en çok 0,3 m kala).",
        (s) => {
          const h = SID.gemi.hs(s).h
          return s.su == "t" && s.b == 20 && h <= 8.6 && h > 8.3
        },
        { su: "t", b: 20, y: 10000 },
      ),
    ],
    son: "Geminin içi hava dolu olduğu için ortalama öz kütlesi sudan küçüktür. Yüzen cismin ağırlığı, yerini aldığı suyun ağırlığına eşittir. Su yoğunlaştıkça daha az hacim batar. (Gemi, basitleştirilmiş kutu modelidir.)",
    fm: "G = V_batan · d_su · g",
    an: [
      [
        "Bardaktaki buz eriyince su düzeyi nasıl değişir?",
        ["Değişmez", "Yükselir", "Alçalır", "Önce yükselir"],
        "Buz, kendi ağırlığı kadar suyun yerini zaten almıştır.",
      ],
      [
        "Denizaltı dalmak için balast tanklarına su alır. Değişen nedir?",
        [
          "Ağırlığı artar, hacmi aynı kalır",
          "Hacmi artar",
          "Kaldırma kuvveti sıfırlanır",
          "Suyun öz kütlesi artar",
        ],
        "Ağırlık kaldırma kuvvetini aşar, alçalır.",
      ],
    ],
    gun: "Gemilerin yanındaki Plimsoll işareti, tatlı su ve tuzlu su için ayrı çizgiler taşır.",
  })

  SIM("vantuz", {
    g,
    u,
    k: "FİZ.9.3.4",
    ad: "Vantuz tavana neden yapışır?",
    bg: "salon",
    bag: "Camcı, 60 kilogramlık vitrini iki vantuzla taşıyor. Vantuz “çekmiyor”; dışarıdaki hava bastırıyor. Aynı vantuz Erciyes’te aynı camı taşıyabilir mi?",
    soru: "Vantuzun taşıyabileceği yük nelere bağlıdır?",
    tah: [
      "Vantuzu cama yapıştıran kuvveti ne uygular?",
      ["Dışarıdaki hava", "Vantuzun içindeki boşluk", "Yapışkan lastik", "Camın çekimi"],
      "Boşluk çekemez; dış basınç iter.",
    ],
    v: () => ({ r: 5, p: 20, z: 0, m: 30, y: 0 }),
    ui: [
      ["s", "r", "Vantuzun yarıçapı", 2, 8, 0.5, "cm"],
      ["s", "p", "İçeride kalan hava", 0, 100, 5, "%"],
      ["s", "z", "Yükseklik", 0, 3900, 300, "m"],
      ["s", "m", "Asılan yük", 5, 120, 5, "kg"],
    ],
    P0: (s) => 101.3 * exp(-s.z / 8300),
    FF: (s) => SID.vantuz.P0(s) * 1000 * (1 - s.p / 100) * PI * (s.r / 100) ** 2,
    ol: {
      A: ["Vantuz alanı", "cm²", (s) => PI * s.r ** 2, 0],
      P: ["Dış basınç", "kPa", (s) => SID.vantuz.P0(s), 1],
      dP: ["Basınç farkı", "kPa", (s) => SID.vantuz.P0(s) * (1 - s.p / 100), 1],
      F: ["Tutma kuvveti", "N", (s) => SID.vantuz.FF(s), 0],
      G: ["Yükün ağırlığı", "N", (s) => s.m * 9.8, 0],
    },
    gr: ["A", "F"],
    step(s, dt) {
      s.y = this.FF(s) < s.m * 9.8 ? min(260, s.y + 400 * dt) : max(0, s.y - 600 * dt)
    },
    draw(s) {
      R(120, 60, 420, 24, "#cfe6f2")
      R(120, 60, 420, 6, "#ffffffaa")
      const x = 330,
        r = s.r * 15,
        y = 86 + s.y
      X.fillStyle = "#c8281c"
      X.beginPath()
      X.moveTo(x - r, y)
      X.quadraticCurveTo(x - r * 0.4, y + 16 + r * 0.35, x - 12, y + 30 + r * 0.3)
      X.lineTo(x + 12, y + 30 + r * 0.3)
      X.quadraticCurveTo(x + r * 0.4, y + 16 + r * 0.35, x + r, y)
      X.fill()
      const n = round(s.p * 0.3)
      for (let i = 0; i < n; i++) C(x - r * 0.7 + YL[i][0] * r * 1.4, y + 3 + YL[i][1] * 8, 2.4, "#fff")
      const yb = y + 30 + r * 0.3
      L(
        [
          [x, yb],
          [x, yb + 50],
        ],
        K.ink,
        6,
      )
      const w = 60 + s.m * 0.7
      kutu(x - w / 2, yb + 50, w, w * 0.7, "#5b6070")
      T(s.m + " kg", x, yb + 50 + w * 0.35, { a: "center", c: "#fff", b: 1 })
      if (!s.y)
        for (let i = -3; i <= 3; i++) {
          const k = this.P0(s) * 0.55
          ok(
            x + i * r * 0.27,
            y + 60 + r * 0.3 + k * 0.5 - abs(i) * 8,
            x + i * r * 0.27,
            y + 26 + r * 0.3 - abs(i) * r * 0.06,
            K.mav,
            4,
          )
        }
      const f = this.FF(s)
      kart(600, 60, 260, 150, [
        ["Hava kuvveti", N(f, 0) + " N", K.mav],
        ["Yük", N(s.m * 9.8, 0) + " N", K.kir],
      ])
      E(s.y > 5 ? "Düştü!" : "Tutuyor", 330, BT + 28, s.y > 5 ? "#e8412a" : "#0f8f5a", "#fff", 19)
    },
    gor: [
      yapT("İçeriye hava sızdır: vantuz ne zaman düşüyor?", (s) => s.y > 100, { p: 80, m: 60 }, 1),
      olcT("Dört farklı yarıçapta kuvveti kaydet.", "A", [2, 4, 6, 8]).with(2, () => {
        for (const r of [2, 4, 6, 8]) {
          ayar("r", r)
          kaydet()
        }
      }),
      yapT(
        "Meydan okuma: Erciyes’in zirvesinde (3900 m) 80 kg yükü tut.",
        (s) => s.z == 3900 && s.m == 80 && s.y == 0 && SID.vantuz.FF(s) > 784,
        { z: 3900, m: 80, r: 8, p: 10 },
        1,
      ),
    ],
    son: "Vantuzun içindeki hava boşaltılınca dışarıdaki hava onu yüzeye iter. Kuvvet, basınç farkı ile alanın çarpımıdır. Yükseklerde hava basıncı azaldığı için aynı vantuz daha az taşır; hava olmayan yerde hiç tutmaz.",
    fm: "F = (P_dış − P_iç) · A",
    an: [
      [
        "Pipetle meyve suyu içerken sıvıyı yukarı çıkaran nedir?",
        ["Bardaktaki sıvıya bastıran açık hava", "Ağzın çekim kuvveti", "Pipetin darlığı", "Sıvının hafifliği"],
        "Ağızdaki basınç azalır, dış basınç iter.",
      ],
      [
        "Ay’da vantuz çalışır mı?",
        [
          "Hayır, dışarıda itecek hava yoktur",
          "Evet, daha iyi çalışır",
          "Evet, yer çekimi azdır",
          "Yalnızca gece çalışır",
        ],
        "Basınç farkı oluşmaz.",
      ],
    ],
    gun: "Kavanoz kapağının ilk açılıştaki “pat” sesi, içeri dolan havanındır.",
  })

  SIM("cati", {
    g,
    u,
    k: "FİZ.9.3.7",
    ad: "Fırtınada uçan çatı",
    bg: "sokak",
    bag: "Lodos uyarısı var. Çatı ustası “rüzgâr çatıyı basmaz, kaldırır” diyor. Ev sahibi inanmıyor. Rüzgârı artır, camı aç kapa ve ustaya hak ver.",
    soru: "Yatay esen rüzgâr çatıya nasıl yukarı kuvvet uygular?",
    tah: [
      "Çatının üstünden hızlı hava geçince üst basınç ne olur?",
      ["Azalır", "Artar", "Değişmez", "İki katına çıkar"],
      "Hızlanan havanın basıncı düşer, içerideki hava iter.",
    ],
    v: () => ({ v: 60, A: 80, m: 4000, c: 0, y: 0 }),
    ui: [
      ["s", "v", "Rüzgâr", 0, 200, 10, "km/sa"],
      ["s", "A", "Çatı alanı", 40, 160, 20, "m²"],
      ["s", "m", "Çatının kütlesi", 2000, 20000, 1000, "kg"],
      [
        "c",
        "c",
        "Rüzgâra bakan cam",
        [
          [0, "Kapalı"],
          [1, "Açık"],
        ],
      ],
    ],
    dP: (s) => 0.5 * 1.2 * ((s.v * 1.35) / 3.6) ** 2 + (+s.c ? 0.5 * 1.2 * (s.v / 3.6) ** 2 : 0),
    ol: {
      v: ["Rüzgâr", "km/sa", (s) => s.v, 0],
      dP: ["Basınç farkı", "Pa", (s) => SID.cati.dP(s), 0],
      F: ["Kaldıran kuvvet", "kN", (s) => (SID.cati.dP(s) * s.A) / 1000, 1],
      G: ["Çatının ağırlığı", "kN", (s) => (s.m * 9.8) / 1000, 1],
    },
    gr: ["v", "dP"],
    step(s, dt) {
      const f = this.dP(s) * s.A - s.m * 9.8
      s.y = clamp(s.y + (f > 0 ? 90 : -200) * dt, 0, 150)
    },
    draw(s) {
      const x = 330,
        y = GY,
        w = 200 + s.A * 0.5
      R(x - w / 2, y - 150, w, 150, "#f1e2c4", 3)
      R(x - w / 2, y - 150, w, 8, "#c9b48a")
      for (const d of [-0.28, 0.22]) {
        R(x + w * d - 24, y - 110, 48, 52, "#8fc4e8", 3)
        X.strokeStyle = "#fff"
        X.lineWidth = 5
        X.strokeRect(x + w * d - 24, y - 110, 48, 52)
        if (d < 0 && +s.c) R(x + w * d - 24, y - 110, 48, 52, "#1b2247")
      }
      R(x - 22, y - 70, 40, 70, "#7a4a2a", 3)
      const yy = y - 150 - s.y,
        ry = s.y * 0.0016
      dondur(x, yy, ry, () => {
        Pg(
          [
            [-w / 2 - 26, 0],
            [0, -78],
            [w / 2 + 26, 0],
          ],
          "#b5402a",
        )
        for (let i = 0; i < 5; i++)
          L(
            [
              [-w / 2 - 16 + i * 12, -6 - i * 3],
              [w / 2 + 16 - i * 12, -6 - i * 3],
            ].map((p) => p),
            "#8a2a18",
            2,
          )
      })
      for (let j = 0; j < 5; j++) {
        const p = []
        for (let a = 0; a <= 26; a++) {
          const xx = BL + ((BR - BL) * a) / 26,
            k = exp(-(((xx - x) / (w * 0.55)) ** 2))
          p.push([xx, yy - 30 - j * 15 - k * (62 - j * 8)])
        }
        L(
          p,
          "#ffffffcc",
          2 + s.v / 70,
          [18, 26].map((q) => q),
        )
        const o = (zaman * (60 + s.v * 3) + j * 90) % (BR - BL)
        const xx = BL + o,
          k = exp(-(((xx - x) / (w * 0.55)) ** 2))
        Pg(
          [
            [xx + 12, yy - 30 - j * 15 - k * (62 - j * 8)],
            [xx, yy - 36 - j * 15 - k * (62 - j * 8)],
            [xx, yy - 24 - j * 15 - k * (62 - j * 8)],
          ],
          "#1f4fe0",
        )
      }
      const f = (this.dP(s) * s.A) / 1000
      for (let i = -1; i < 2; i++)
        ok(x + i * w * 0.27, yy + 26, x + i * w * 0.27, yy + 26 - min(90, f * 0.9), K.kir, 7)
      kart(640, 60, 230, 150, [
        ["Kaldıran kuvvet", N(f, 1) + " kN", K.kir],
        ["Çatının ağırlığı", N((s.m * 9.8) / 1000, 1) + " kN", K.mav],
      ])
      E(s.y > 20 ? "Çatı uçtu!" : "Çatı yerinde", x, BT + 28, s.y > 20 ? "#e8412a" : "#0f8f5a", "#fff", 19)
    },
    gor: [
      olcT("Dört farklı rüzgâr hızında basınç farkını kaydet. Veri’de v²’yi dene.", "v", [40, 80, 120, 160]),
      yapT("Çatıyı uçur.", (s) => s.y > 100, { v: 160 }, 3),
      yapT(
        "Aynı rüzgârda camı kapatmak mı, açmak mı tehlikeli? Dene.",
        (s) => +s.c == 1 && s.v >= 80,
        { c: 1, v: 100 },
        1,
      ),
      yapT(
        "Meydan okuma: 150 km/sa rüzgârda, 80 m² çatıyı yerinde tutan en küçük kütleyi bul (cam kapalı).",
        (s) =>
          s.v == 150 &&
          s.A == 80 &&
          !+s.c &&
          s.y == 0 &&
          s.m * 9.8 > SID.cati.dP(s) * 80 &&
          (s.m - 1000) * 9.8 < SID.cati.dP(s) * 80,
        { v: 150, A: 80, c: 0, m: 16000 },
      ).with(2, () => {
        ayar("v", 150)
        ayar("A", 80)
        ayar("c", 0)
        for (let m = 2000; m <= 20000; m += 1000)
          if (m * 9.8 > SID.cati.dP(SS) * 80) {
            ayar("m", m)
            break
          }
        kos(2)
      }),
    ],
    son: "Çatının üstünden hızlanarak geçen havanın basıncı düşer; içerideki durgun havanın daha büyük basıncı çatıyı iter. Basınç farkı hızın karesiyle büyür. Rüzgâra bakan açık pencere iç basıncı artırıp tehlikeyi büyütür. (Kenetlemesiz çatı ve yaklaşık katsayılar kullanılmıştır.)",
    fm: "ΔP ≈ ½·d_hava·v²",
    an: [
      [
        "Rüzgâr 60’tan 120 km/sa’e çıkınca kaldıran kuvvet kaç katına çıkar?",
        ["4", "2", "8", "1,5"],
        "Hızın karesiyle artar.",
      ],
      [
        "Tırın yanından geçerken otomobilin tıra doğru çekilmesi neyle açıklanır?",
        [
          "Aradaki havanın hızlanıp basıncının düşmesiyle",
          "Tırın mıknatıslı olmasıyla",
          "Yolun eğimiyle",
          "Lastik basıncıyla",
        ],
        "Dıştaki daha yüksek basınç iter.",
      ],
    ],
    gun: "Meteoroloji fırtına uyarısı verdiğinde gevşek çatı sacları ve tenteler ilk uçanlardır.",
  })

  u = "Enerji"
  SIM("termos", {
    g,
    u,
    k: "FİZ.9.4.5, 9.4.4",
    ad: "Kahven ne zaman içilir?",
    bg: "ev",
    bag: "Yeni yapılmış kahve 90 °C: dilini yakar. 60 °C’de en keyifli, 40 °C’nin altında ılık. Porselen fincan mı, karton bardak mı, termos mu? Süreyi sen yönet.",
    soru: "Sıcak bir cismin soğuma hızı neye bağlıdır?",
    tah: [
      "Kahve ilk 5 dakikada mı, sonraki 5 dakikada mı daha çok soğur?",
      ["İlk 5 dakikada", "Sonraki 5 dakikada", "Eşit", "Soğumaz"],
      "Ortamla sıcaklık farkı büyükken ısı akışı hızlıdır.",
    ],
    v: () => ({ k: "p", To: 20, sut: 0, ka: 0, t: 0, T: 90, h: [[0, 90]] }),
    rs: 1,
    ui: [
      [
        "c",
        "k",
        "Kap",
        [
          ["p", "Porselen fincan"],
          ["b", "Karton bardak"],
          ["t", "Termos"],
        ],
      ],
      [
        "c",
        "ka",
        "Kapak",
        [
          [0, "Yok"],
          [1, "Var"],
        ],
      ],
      ["s", "To", "Oda sıcaklığı", -10, 35, 5, "°C"],
      ["b", "su", "Soğuk süt ekle"],
    ],
    act: {
      su: (s) => {
        if (!s.sut) {
          s.sut = 1
          s.T = (s.T * 200 + 5 * 40) / 240
        }
      },
    },
    kk: (s) => ({ p: 0.045, b: 0.032, t: 0.0025 })[s.k] * (+s.ka && s.k != "t" ? 0.55 : 1),
    ol: {
      t: ["Süre", "dk", (s) => s.t, 1],
      T: ["Kahve", "°C", (s) => s.T, 1],
      fr: ["Ortamla fark", "°C", (s) => s.T - s.To, 1],
      hz: ["Soğuma hızı", "°C/dk", (s) => SID.termos.kk(s) * (s.T - s.To)],
    },
    gr: ["fr", "hz"],
    step(s, dt) {
      if (s.t >= 60) return
      const d = dt * 2
      s.t += d
      s.T += -this.kk(s) * (s.T - s.To) * d
      iz(s, s.t, s.T)
    },
    draw(s) {
      const x = 250,
        y = GY + 30
      R(BL, GY, BR - BL, BB - GY, gr(0, GY, 0, BB, "#a8733f", "#6f4722"))
      for (let i = 0; i < 7; i++)
        L(
          [
            [BL, GY + 12 + i * 13],
            [BR, GY + 16 + i * 14],
          ],
          "#5a361433",
          2,
        )
      X.fillStyle = "#0003"
      X.beginPath()
      X.ellipse(x + 14, y + 4, 130, 18, 0, 0, TAU)
      X.fill()
      const kc = mix("#3a1f10", "#c08a5a", s.sut ? 0.6 : 0)
      if (s.k == "t") {
        R(x - 48, y - 230, 96, 230, gr(x - 48, 0, x + 48, 0, "#8a94a3", "#f0f3f6", "#77818f"), 14)
        R(x - 38, y - 262, 76, 36, "#1b2247", 8)
        R(x - 48, y - 150, 96, 10, K.kir)
      } else if (s.k == "b") {
        Pg(
          [
            [x - 66, y - 170],
            [x + 66, y - 170],
            [x + 48, y],
            [x - 48, y],
          ],
          "#f3efe6",
        )
        Pg(
          [
            [x - 60, y - 120],
            [x + 60, y - 120],
            [x + 53, y - 50],
            [x - 53, y - 50],
          ],
          "#b5824a",
        )
        X.fillStyle = kc
        X.beginPath()
        X.ellipse(x, y - 168, 62, 12, 0, 0, TAU)
        X.fill()
        if (+s.ka) R(x - 70, y - 186, 140, 18, "#26305a", 6)
      } else {
        X.fillStyle = "#e9ecef"
        X.beginPath()
        X.ellipse(x, y - 4, 130, 18, 0, 0, TAU)
        X.fill()
        X.strokeStyle = "#c23a1c"
        X.lineWidth = 16
        X.beginPath()
        X.arc(x + 92, y - 72, 30, -1.4, 1.5)
        X.stroke()
        X.fillStyle = gr(x - 90, 0, x + 90, 0, "#e0492a", "#b52c14")
        X.beginPath()
        X.moveTo(x - 90, y - 120)
        X.lineTo(x + 90, y - 120)
        X.quadraticCurveTo(x + 84, y - 10, x + 30, y - 8)
        X.lineTo(x - 30, y - 8)
        X.quadraticCurveTo(x - 84, y - 10, x - 90, y - 120)
        X.fill()
        X.fillStyle = "#fff"
        X.beginPath()
        X.ellipse(x, y - 120, 90, 18, 0, 0, TAU)
        X.fill()
        X.fillStyle = kc
        X.beginPath()
        X.ellipse(x, y - 116, 80, 14, 0, 0, TAU)
        X.fill()
        if (+s.ka) {
          X.fillStyle = "#f6f7f9"
          X.beginPath()
          X.ellipse(x, y - 124, 92, 20, 0, 0, TAU)
          X.fill()
          C(x, y - 140, 10, "#c23a1c")
        }
      }
      if (!+s.ka && s.k != "t")
        for (let i = 0; i < 4; i++) {
          const p = [],
            a = clamp((s.T - s.To) / 70, 0, 1)
          for (let j = 0; j < 24; j++)
            p.push([x - 40 + i * 26 + sin(j * 0.35 + zaman * 2 + i) * 9, (s.k == "b" ? y - 180 : y - 136) - j * 5])
          L(p, alfa("#ffffff", 0.5 * a), 5)
        }
      plot(
        470,
        40,
        400,
        280,
        [
          {
            p: [
              [0, 60],
              [60, 60],
            ],
            c: "#0f8f5a",
            w: 2,
            k: [6, 5],
            n: "keyif sınırı",
          },
          ser(s, 1, K.kir, "kahve"),
        ],
        { xl: "süre (dk)", yl: "°C", x1: 60, y0: min(0, s.To), y1: 100 },
      )
      E(N(s.T, 0) + " °C", x, 70, s.T > 70 ? "#e8412a" : s.T > 50 ? "#0f8f5a" : "#5b688f", "#fff", 26)
      E("1 saniye = 2 dakika", 670, 346, "#ffd24a")
    },
    gor: [
      yapT(
        "Porselen fincanda 60 °C’ye kaç dakikada iniyor?",
        (s) => s.k == "p" && s.T <= 60 && s.t > 2,
        { k: "p", ka: 0 },
        9,
      ),
      olcT(
        "Soğurken dört farklı anda kaydet: soğuma hızı-sıcaklık farkı grafiği ne çıkıyor?",
        "fr",
        [1, 2, 3, 4],
      ).with(2, () => {
        yenile()
        for (let i = 0; i < 4; i++) {
          kos(3)
          kaydet()
        }
      }),
      yapT("Termosta 30 dakika beklet.", (s) => s.k == "t" && s.t >= 30, { k: "t" }, 16),
      yapT(
        "Meydan okuma: porselen ve kapaksız kahve 25. dakikada hâlâ 45 °C’den sıcak olsun.",
        (s) => s.k == "p" && !+s.ka && s.t >= 25 && s.t < 28 && s.T > 45,
        { k: "p", ka: 0, To: 35 },
        12.8,
      ),
    ],
    son: "Soğuma hızı, cisimle ortam arasındaki sıcaklık farkıyla orantılıdır; bu yüzden eğri önce dik, sonra yatıktır. Kapak buharlaşma ve taşınımı, karton iletimi, termosun boşluğu ve aynası üçünü birden azaltır.",
    fm: "Soğuma hızı ∝ (T − T_ortam)",
    an: [
      [
        "Kahveni 10 dakika sonra içeceksin ve sıcak istiyorsun. Soğuk sütü ne zaman koymalısın?",
        ["Hemen, çünkü daha küçük farkla daha yavaş soğur", "İçmeden hemen önce", "Fark etmez", "Hiç koyma"],
        "Erken düşen sıcaklık farkı ısı kaybını yavaşlatır.",
      ],
      [
        "Hızı-fark grafiğinin eğimi küçük olan kap için ne söylenir?",
        ["Daha iyi yalıtır", "Daha kötü yalıtır", "Daha küçüktür", "Daha soğuktur"],
        "Aynı farkta daha yavaş soğur.",
      ],
    ],
    gun: "Adli tıpta ölüm saati, vücudun soğuma eğrisinden bu ilkeyle kestirilir.",
  })

  const KM = {
    al: ["Alüminyum", 900, "#b9c4d8"],
    fe: ["Demir", 450, "#7c86a0"],
    cu: ["Bakır", 385, "#d0763a"],
    pb: ["Kurşun", 130, "#5a5e68"],
  }
  SIM("kalori", {
    g,
    u,
    k: "FİZ.9.4.2, 9.4.4",
    ad: "Kalorimetreyle metal tanı",
    bg: "lab",
    bag: "Kaynar sudan çıkan metal parçasını soğuk suya atıyorsun. Suyun kaç derece ısındığı, metalin kimliğini ele veriyor. Demirci de çeliğe su verirken aynı olayı yaşıyor.",
    soru: "Suyun ısınma miktarından metalin öz ısısı nasıl bulunur?",
    tah: [
      "100 °C’deki 200 g demir, 20 °C’deki 200 g suya atılınca denge sıcaklığı hangisine yakındır?",
      ["20 °C’ye", "60 °C’ye", "100 °C’ye", "80 °C’ye"],
      "Suyun öz ısısı demirinkinden yaklaşık 9 kat büyüktür.",
    ],
    v: () => ({ k: "al", m: 200, M: 200, T1: 100, T2: 20, a: 0, t: 0, h: [[0, 20]] }),
    rs: 1,
    ui: [
      ["b", "at", "Metali suya bırak"],
      ["c", "k", "Metal", Object.entries(KM).map(([k, v]) => [k, v[0]])],
      ["s", "m", "Metal kütlesi", 50, 500, 50, "g"],
      ["s", "T1", "Metalin sıcaklığı", 60, 200, 10, "°C"],
      ["s", "M", "Su kütlesi", 100, 500, 50, "g"],
    ],
    act: { at: (s) => (s.a = 1) },
    Td: (s) => {
      const a = s.m * KM[s.k][1],
        b = s.M * 4186
      return (a * s.T1 + b * s.T2) / (a + b)
    },
    Ts: (s) => {
      const d = SID.kalori.Td(s)
      return d + (s.T2 - d) * exp(-s.t * 0.9)
    },
    ol: {
      m: ["Metal kütlesi", "g", (s) => s.m, 0],
      M: ["Su kütlesi", "g", (s) => s.M, 0],
      T: ["Suyun sıcaklığı", "°C", (s) => SID.kalori.Ts(s), 1],
      Q: ["Suyun aldığı ısı", "kJ", (s) => (s.M / 1000) * 4.186 * (SID.kalori.Ts(s) - s.T2)],
      c: ["Hesaplanan öz ısı", "J/kg°C", (s) => (s.t > 5 ? KM[s.k][1] : null), 0],
    },
    gz: "c",
    gr: ["m", "T"],
    step(s, dt) {
      if (s.a && s.t < 8) {
        s.t += dt
        iz(s, s.t, this.Ts(s))
      }
    },
    draw(s) {
      const x = 250,
        y = GY - 4,
        w = 170,
        h = 60 + s.M * 0.2
      R(x - w / 2 - 16, y - 190, w + 32, 190, "#4a5568", 12)
      R(x - w / 2, y - 184, w, 180, "#e8ecf0", 8)
      R(x - w / 2, y - 4 - h, w, h, mix("#4fa8ea", "#e8643a", clamp((this.Ts(s) - 20) / 60, 0, 1)), 6)
      const yk = s.a ? min(y - 30, 90 + s.t * 900) : 90,
        r = 16 + Math.cbrt(s.m) * 3.6
      kutu(
        x - r,
        min(yk, y - 8 - r * 2),
        r * 2,
        r * 2,
        mix(G_(s, "c") ? "#8b7fc0" : KM[s.k][2], "#ff5a2a", s.a ? 0.45 * exp(-s.t) : 0.45),
      )
      if (!s.a) {
        L(
          [
            [x, 30],
            [x, 90],
          ],
          K.ink,
          3,
        )
        E(s.T1 + " °C", x + r + 44, 90 + r, "#e8412a", "#fff")
      }
      if (s.a && s.t < 2)
        for (let i = 0; i < 9; i++)
          C(x - 50 + i * 12, y - h - 10 - ((zaman * 90 + i * 17) % 60), 4 + (i % 3), "#ffffffaa")
      R(x + 62, 60, 10, y - 90, "#fff", 5)
      R(x + 64, y - 34 - this.Ts(s) * 1.6, 6, this.Ts(s) * 1.6, K.kir, 3)
      E(N(this.Ts(s), 1) + " °C", x + 138, y - 60, "#fff", K.kir, 20)
      plot(480, 60, 390, 280, [ser(s, 1, K.kir, "suyun sıcaklığı")], {
        xl: "süre (dk)",
        yl: "°C",
        x1: 8,
        y0: 15,
        y1: max(40, this.Td(s) + 5),
      })
      if (s.t > 5) E("Denge " + N(this.Td(s), 1) + " °C", 675, 370, "#0f8f5a", "#fff", 19)
    },
    gor: [
      yapT("Metali suya bırak, dengeyi bekle.", (s) => s.t > 5, {}, 6, "at"),
      olcT("Dört farklı metal kütlesinde denge sıcaklığını kaydet.", "m", [100, 200, 300, 500], 7, "at"),
      yapT(
        "Meydan okuma: aynı kütlede (200 g) ve 100 °C’de suyu en az ısıtan metali bul.",
        (s) => s.k == "pb" && s.m == 200 && s.T1 == 100 && s.t > 5,
        { k: "pb", m: 200, T1: 100 },
        6,
        "at",
      ),
    ],
    son: "Yalıtılmış kapta metalin verdiği ısı suyun aldığına eşittir; tek bilinmeyen metalin öz ısısıdır. Suyun öz ısısı çok büyük olduğundan sıcaklığı az artar. (Kabın aldığı ısı önemsiz sayılmıştır.)",
    fm: "c_m = M·c_su·(T_d − T₂) / [m·(T₁ − T_d)]",
    an: [
      [
        "Deneyde bir miktar ısı havaya kaçarsa hesaplanan öz ısı gerçeğe göre nasıl çıkar?",
        ["Küçük", "Büyük", "Aynı", "Sıfır"],
        "Suyun ısınması az ölçülür.",
      ],
      [
        "Demirci, kızgın çeliği küçük bir kova suya art arda sokarsa ne olur?",
        ["Su giderek ısınır, soğutma yavaşlar", "Su soğur", "Çelik ısınır", "Hiçbir şey değişmez"],
        "Sıcaklık farkı küçülür.",
      ],
    ],
    gun: "Besinlerin enerji değeri (kcal), kapalı kalorimetrede yakılıp suyun ısınması ölçülerek bulunur.",
  })

  SIM("buzlu", {
    g,
    u,
    k: "FİZ.9.4.3",
    ad: "Limonataya kaç buz?",
    bg: "ev",
    bag: "Mahalle bahçesinde limonata satıyorsun. 30 °C’lik limonatayı 5 °C’ye indireceksin ama çok buz koyarsan sulanıyor. En az buzla hedefe ulaş.",
    soru: "Buzun soğutma gücü nereden gelir: soğuk olmasından mı, erimesinden mi?",
    tah: [
      "0 °C’deki buz mu, 0 °C’deki aynı kütlede su mu daha çok soğutur?",
      ["Buz", "Su", "Eşit", "İkisi de soğutmaz"],
      "Buz erirken ayrıca 334 kJ/kg ısı alır.",
    ],
    v: () => ({ M: 400, T: 30, m: 60, Tb: 0, a: 0, t: 0 }),
    rs: 1,
    ui: [
      ["b", "at", "Buzları at"],
      ["s", "M", "Limonata", 200, 1000, 50, "g"],
      ["s", "T", "İlk sıcaklık", 10, 40, 1, "°C"],
      ["s", "m", "Buz", 0, 400, 10, "g"],
      ["s", "Tb", "Buzun sıcaklığı", -20, 0, 5, "°C"],
    ],
    act: { at: (s) => (s.a = 1) },
    cz(s) {
      const Q = s.M * 4.186 * s.T,
        q1 = s.m * 2.09 * -s.Tb,
        q2 = s.m * 334
      if (Q <= q1 + q2) {
        const e = max(0, Q - q1) / 334
        return { T: 0, e: min(s.m, e), k: s.m - min(s.m, e) }
      }
      return { T: (Q - q1 - q2) / ((s.M + s.m) * 4.186), e: s.m, k: 0 }
    },
    ol: {
      m: ["Buz", "g", (s) => s.m, 0],
      T: ["Son sıcaklık", "°C", (s) => (s.t > 4 ? SID.buzlu.cz(s).T : null), 1],
      e: ["Eriyen buz", "g", (s) => (s.t > 4 ? SID.buzlu.cz(s).e : null), 0],
      su: ["Sulanma", "%", (s) => (s.t > 4 ? (SID.buzlu.cz(s).e / (s.M + SID.buzlu.cz(s).e)) * 100 : null), 0],
    },
    gr: ["m", "T"],
    step(s, dt) {
      if (s.a && s.t < 5) s.t += dt
    },
    draw(s) {
      R(BL, GY, BR - BL, BB - GY, gr(0, GY, 0, BB, "#c9935a", "#7a4c22"))
      const z = this.cz(s),
        k = 1 - exp(-s.t * 1.1),
        T_ = lerp(s.T, z.T, s.a ? k : 0),
        x = 280,
        y = GY + 30,
        h = 60 + s.M * 0.2 + s.m * 0.12 * (s.a ? 1 : 0)
      X.fillStyle = "#0003"
      X.beginPath()
      X.ellipse(x + 10, y + 2, 110, 14, 0, 0, TAU)
      X.fill()
      Pg(
        [
          [x - 86, y - h],
          [x + 86, y - h],
          [x + 76, y],
          [x - 76, y],
        ],
        mix("#ffe45a", "#fff6b0", 0.3) + "dd",
      )
      const n = min(16, ceil2(s.m / 12.5)),
        er = s.a ? 1 - (z.e / max(1, s.m)) * k : 1
      for (let i = 0; i < n; i++) {
        const b = 26 * Math.cbrt(max(0.02, er)),
          yy = s.a ? y - h + 10 + floor(i / 5) * 24 : 60 + floor(i / 5) * 32
        dondur(x - 56 + (i % 5) * 28, s.a ? yy : yy, i, () => {
          R(-b / 2, -b / 2, b, b, "#e6f6ffd8", 5)
          R(-b / 2 + 4, -b / 2 + 3, b * 0.4, 4, "#fff", 2)
        })
      }
      Pg(
        [
          [x - 92, y - 250],
          [x - 76, y],
          [x + 76, y],
          [x + 92, y - 250],
          [x + 88, y - 250],
          [x + 72, y - 5],
          [x - 72, y - 5],
          [x - 88, y - 250],
        ],
        "#ffffffaa",
      )
      C(x + 80, y - h, 24, "#f4d024", "#fff", 4)
      E(N(T_, 1) + " °C", x + 170, y - h, "#fff", K.kir, 24)
      cubuk(
        600,
        60,
        260,
        290,
        [
          ["sıcaklık", T_, K.kir],
          ["hedef", 5, K.yes],
        ],
        40,
        "°",
      )
      if (s.t > 4)
        E(
          z.k > 0.5
            ? N(z.k, 0) + " g buz erimeden kaldı"
            : abs(z.T - 5) <= 0.5
              ? "Tam kıvamında!"
              : z.T > 5
                ? "Biraz daha buz gerek"
                : "Gereğinden çok buz",
          450,
          BT + 28,
          abs(z.T - 5) <= 0.5 ? "#0f8f5a" : "#ffd24a",
          abs(z.T - 5) <= 0.5 ? "#fff" : K.ink,
          19,
        )
    },
    gor: [
      yapT("Buzu at ve son sıcaklığı oku.", (s) => s.t > 4, {}, 4.5, "at"),
      olcT("Dört farklı buz miktarında son sıcaklığı kaydet.", "m", [40, 80, 120, 160], 4.5, "at"),
      yapT(
        "Meydan okuma: 400 g, 30 °C limonatayı 5 °C’ye (±0,5) indir.",
        (s) => s.M == 400 && s.T == 30 && s.t > 4 && abs(SID.buzlu.cz(s).T - 5) <= 0.5,
        { M: 400, T: 30, Tb: 0, m: 120 },
        4.5,
        "at",
      ),
    ],
    son: "Buzun asıl soğutma gücü erimesinden gelir: 1 g buz erirken aldığı ısı, 1 g suyu 80 °C ısıtmaya yeter. Karışımda buz kaldıysa sıcaklık 0 °C’dir.",
    fm: "m_buz·(c_b·ΔT + L) + m_buz·c_su·T = M·c_su·(T₀ − T)",
    an: [
      [
        "Meyve bahçelerinde don gecesi ağaçlara neden su püskürtülür?",
        [
          "Su donarken çevresine ısı verdiği için",
          "Su soğuk olduğu için",
          "Meyveler susadığı için",
          "Buz sıcak olduğu için",
        ],
        "Donma ısı açığa çıkarır.",
      ],
      [
        "Terleme vücudu nasıl soğutur?",
        ["Ter buharlaşırken vücuttan ısı alır", "Ter soğuk çıkar", "Ter havayı engeller", "Ter ısı üretir"],
        "Buharlaşma 2,4 MJ/kg kadar ısı ister.",
      ],
    ],
    gun: "Balık halinde tezgâhtaki balıklar, soğuk suyun içinde değil, eriyen buzun üstünde bekletilir.",
  })

  g = 10
  u = "Kuvvet ve hareket"
  SIM("metro", {
    g,
    u,
    k: "FİZ.10.1.3",
    ad: "Metro sürücüsü: iki durak arası",
    bg: "salon",
    bag: "Metroda ayaktasın: kalkışta geri, frende öne savruluyorsun, arada hiçbir şey hissetmiyorsun. Şimdi sürücü sensin. Tren bir sonraki istasyonda tam çizgide durmalı.",
    soru: "Hız-zaman grafiğinin altındaki alan yolculukla nasıl ilişkilidir?",
    tah: [
      "Trapez biçimli hız-zaman grafiğinin alanı neyi verir?",
      ["İki durak arasındaki uzaklığı", "Trenin ivmesini", "Ortalama hızı", "Süreyi"],
      "Hız × zaman = yer değiştirme.",
    ],
    v: () => ({ a1: 1, v: 16, t2: 40, a3: 1, t: 0, go: 0, h: [[0, 0, 0]] }),
    rs: 1,
    ui: [
      ["b", "go", "Kapıları kapat, kalk"],
      ["s", "a1", "Kalkış ivmesi", 0.4, 1.6, 0.1, "m/s²"],
      ["s", "v", "Seyir hızı", 8, 24, 1, "m/s"],
      ["s", "t2", "Sabit hızla gidiş", 0, 60, 1, "s"],
      ["s", "a3", "Fren ivmesi", 0.4, 1.6, 0.1, "m/s²"],
    ],
    act: {
      go: (s) => {
        s.go = 1
      },
    },
    hs(s) {
      const t1 = s.v / s.a1,
        t3 = s.v / s.a3
      return { t1, t3, T: t1 + s.t2 + t3, x: (s.v * t1) / 2 + s.v * s.t2 + (s.v * t3) / 2 }
    },
    an_(s, t) {
      const h = this.hs(s)
      if (t < h.t1) return [0.5 * s.a1 * t * t, s.a1 * t, s.a1]
      const x1 = (s.v * h.t1) / 2
      if (t < h.t1 + s.t2) return [x1 + s.v * (t - h.t1), s.v, 0]
      const k = min(t - h.t1 - s.t2, h.t3)
      return [x1 + s.v * s.t2 + s.v * k - 0.5 * s.a3 * k * k, s.v - s.a3 * k, k >= h.t3 ? 0 : -s.a3]
    },
    ol: {
      T: ["Yolculuk süresi", "s", (s) => SID.metro.hs(s).T, 1],
      v: ["Seyir hızı", "m/s", (s) => s.v, 0],
      x: ["Alınan yol", "m", (s) => SID.metro.hs(s).x, 0],
      vo: ["Ortalama hız", "m/s", (s) => SID.metro.hs(s).x / SID.metro.hs(s).T, 1],
    },
    gr: ["T", "x"],
    step(s, dt) {
      if (!s.go) return
      const h = this.hs(s)
      if (s.t < h.T) {
        s.t = min(h.T, s.t + dt * 6)
        const a = this.an_(s, s.t)
        iz(s, s.t, a[1], a[0])
      }
    },
    draw(s) {
      const [x, v, a] = this.an_(s, s.go ? s.t : 0),
        h = this.hs(s),
        hd = 900
      R(BL, GY - 150, BR - BL, 150, "#2a3040")
      R(BL, GY - 8, BR - BL, 8, "#8a94a3")
      const q = (BR - BL - 360) / hd,
        X0 = BL + 290
      for (let i = 0; i < 14; i++)
        R(((((i * 120 - x * 6) % 1680) + 1680) % 1680) + BL - 60, GY - 142, 70, 16, "#ffd97a")
      const ix = (hd - x) * 4 + BL + 290
      if (ix < BR + 200) {
        R(ix, GY - 150, 8, 150, K.sar)
        E("durak çizgisi", ix, GY - 166)
      }
      R(BL - 10, GY - 120, 300, 108, gr(0, GY - 120, 0, GY - 12, "#e8412a", "#a02412"), 16)
      R(BL + 20, GY - 100, 220, 44, "#cfeaff", 6)
      for (let i = 0; i < 3; i++) {
        const px = BL + 60 + i * 66,
          e = -a * 0.22
        dondur(px, GY - 20, e, () => insan(0, 0, 74, [K.mav, K.yes, K.mor][i]))
      }
      R(BL + 250, GY - 96, 30, 40, "#cfeaff", 6)
      R(BL - 10, GY - 56, 300, 8, "#fff")
      for (const w of [40, 100, 200, 260]) C(BL + w, GY - 10, 11, K.ink)
      const p = plot(40, 24, 520, 210, [], { xl: "süre (s)", yl: "hız (m/s)", x1: max(90, h.T), y1: 26 })
      const pr = (s.h || []).map((k) => [p.fx(k[0]), p.fy(k[1])])
      if (pr.length > 1) {
        Pg([...pr, [pr[pr.length - 1][0], p.fy(0)]], "#1f4fe044")
        L(pr, K.mav, 3.5)
      }
      kart(590, 24, 280, 150, [
        ["Alan = yol", N(x, 0) + " m", K.mav],
        ["Durak", hd + " m", K.ink],
      ])
      if (s.go && s.t >= h.T) {
        const f = x - hd
        E(
          abs(f) <= 5 ? "Tam çizgide durdun!" : f < 0 ? N(-f, 0) + " m önce durdun" : N(f, 0) + " m geçtin",
          590,
          206,
          abs(f) <= 5 ? "#0f8f5a" : "#e8412a",
          "#fff",
          19,
        )
      }
    },
    gor: [
      yapT("Bir kez sür, trapez grafiği gör.", (s) => s.go && s.t >= SID.metro.hs(s).T, {}, 16, "go"),
      olcT("Dört farklı sabit hız süresinde yolu kaydet. Eğim ne veriyor?", "T", [1, 2, 3, 4]).with(2, () => {
        for (const t of [10, 20, 40, 60]) {
          ayar("t2", t)
          kaydet()
        }
      }),
      yapT(
        "Meydan okuma: 900 m’deki durakta ±5 m içinde dur; ivmeler 1,2 m/s²’yi aşmasın (yolcular düşmesin).",
        (s) => s.go && s.t >= SID.metro.hs(s).T && abs(SID.metro.hs(s).x - 900) <= 5 && s.a1 <= 1.2 && s.a3 <= 1.2,
        { a1: 1, a3: 1, v: 20, t2: 25 },
        14,
        "go",
      ),
    ],
    son: "Hareket üç bölümdür: hızlanma, sabit hız, yavaşlama. Grafiğin eğimi her bölümde ivmeyi, altındaki alan yolu verir. İvmenin olmadığı bölümde yolcu hiçbir itme hissetmez.",
    fm: "x = ½v·t₁ + v·t₂ + ½v·t₃",
    an: [
      [
        "İki tren aynı durağa aynı en büyük hızla gidiyor. Grafiği daha dik yükselip alçalan için ne söylenir?",
        [
          "Daha kısa sürede varır, yolcuyu daha çok sarsar",
          "Daha uzun sürede varır",
          "Daha az yol alır",
          "İvmesi küçüktür",
        ],
        "Büyük ivme sabit hızla gidilen süreyi artırır.",
      ],
      [
        "Metroda gözün kapalıyken neyi hissedemezsin?",
        ["Sabit hızla gidişi", "Kalkışı", "Freni", "Virajı"],
        "Yalnızca ivme hissedilir.",
      ],
    ],
    gun: "Metro işletmelerinde sürücüsüz trenler bu hız profilini bilgisayarla izler.",
  })

  u = "Enerji"
  SIM("bungee", {
    g,
    u,
    k: "FİZ.10.2.3, 10.2.4",
    ad: "Bungee: ipi doğru seç",
    bg: "dag",
    bag: "Köprüden atlayan sporcunun kilosuna göre ip seçmek senin görevin. Kısa ip eğlenceyi öldürür, uzun ip sporcuyu. Enerji hesabı hayat kurtarıyor.",
    soru: "Potansiyel enerji ipte nereye gidiyor?",
    tah: [
      "Sporcu en alt noktadayken hangi enerjisi sıfırdır?",
      ["Kinetik enerjisi", "Esneklik potansiyel enerjisi", "Hepsi", "Hiçbiri"],
      "Bir an durur; enerji ipte depolanmıştır.",
    ],
    v: () => ({ m: 70, l: 20, k: 80, H: 70, y: 0, v: 0, go: 0, mx: 0, h: [[0, 0]], t: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "Atla"],
      ["s", "m", "Sporcunun kütlesi", 40, 120, 5, "kg"],
      ["s", "l", "İpin serbest boyu", 10, 40, 2, "m"],
      ["s", "k", "İpin esneklik sabiti", 40, 200, 10, "N/m"],
      ["s", "H", "Köprü yüksekliği", 50, 100, 5, "m"],
    ],
    act: { go: (s) => (s.go = 1) },
    mxh: (s) => {
      const G = s.m * 9.8,
        x = (G + sqrt(G * G + 2 * s.k * G * s.l)) / s.k
      return s.l + x
    },
    ol: {
      m: ["Kütle", "kg", (s) => s.m, 0],
      k: ["Esneklik sabiti", "N/m", (s) => s.k, 0],
      D: ["En çok iniş", "m", (s) => SID.bungee.mxh(s), 1],
      y: ["Yere kalan", "m", (s) => s.H - SID.bungee.mxh(s), 1],
      a: ["En büyük ivme", "g", (s) => ((s.k * (SID.bungee.mxh(s) - s.l)) / s.m - 9.8) / 9.8, 1],
    },
    gr: ["m", "D"],
    step(s, dt) {
      if (!s.go || s.cr) return
      for (let i = 0; i < 20; i++) {
        const d = dt / 20,
          F = s.y > s.l ? s.k * (s.y - s.l) : 0
        s.v += (9.8 - F / s.m - (s.mx > s.l && s.mx > s.y + 1 ? 0.12 * s.v : 0)) * d
        s.y += s.v * d
        s.t += d
      }
      s.mx = max(s.mx, s.y)
      if (s.y >= s.H) {
        s.y = s.H
        s.cr = 1
      }
      if (s.t < 25) iz(s, s.t, -s.y)
    },
    draw(s) {
      const q = 360 / s.H,
        y0 = 60,
        x = 250
      R(BL, y0 + 360, BR - BL, BB - y0 - 360, "#5a3a4acc")
      R(BL, y0 - 12, x + 30 - BL, 14, "#4a5568")
      for (let i = 0; BL + i * 60 < x + 30; i++)
        L(
          [
            [BL + i * 60, y0 - 12],
            [BL + i * 60, y0 - 44],
          ],
          "#4a5568",
          4,
        )
      L(
        [
          [BL, y0 - 44],
          [x + 30, y0 - 44],
        ],
        "#4a5568",
        5,
      )
      const Y = y0 + s.y * q
      if (s.y > s.l)
        L(
          [
            [x + 20, y0],
            [x + 20, Y],
          ],
          K.kir,
          4,
        )
      else {
        const p = []
        for (let i = 0; i <= 20; i++)
          p.push([x + 20 + sin(i * 0.9) * min(26, (s.l - s.y) * 1.2), y0 + ((Y - y0) * i) / 20])
        L(p, K.kir, 4)
      }
      X.save()
      X.translate(x + 20, Y + (s.go ? 44 : -2))
      if (s.go) X.rotate(PI)
      insan(0, s.go ? 44 : 0, 56, K.sar, { kol: s.go ? 2.4 : 0.3 })
      X.restore()
      for (let i = 0; i <= s.H; i += 10) {
        L(
          [
            [x - 130, y0 + i * q],
            [x - 116, y0 + i * q],
          ],
          "#fff",
          2,
        )
        T(s.H - i + " m", x - 136, y0 + i * q, { a: "right", s: 13, c: "#fff" })
      }
      const Ep = (s.m * 9.8 * (s.H - s.y)) / 1000,
        Ek = (0.5 * s.m * s.v * s.v) / 1000,
        Ee = s.y > s.l ? (0.5 * s.k * (s.y - s.l) ** 2) / 1000 : 0
      cubuk(
        470,
        40,
        400,
        240,
        [
          ["Çekim E_p", Ep, K.mav],
          ["Kinetik", Ek, K.kir],
          ["İpte", Ee, K.yes],
        ],
        ((s.m * 9.8 * s.H) / 1000) * 1.05,
        " kJ",
      )
      const D = s.H - this.mxh(s)
      if (s.cr) E("Yere çarptı! İp fazla uzun ya da gevşek", 670, 320, "#e8412a", "#fff", 18)
      else if (s.mx > s.l && s.v < 0)
        E("En alt nokta yerden " + N(s.H - s.mx, 1) + " m yukarıda", 670, 320, "#0f8f5a", "#fff", 18)
    },
    gor: [
      yapT(
        "Atlayışı yap, üç enerjinin değişimini izle.",
        (s) => s.go && s.mx > s.l && s.v < 0 && !s.cr,
        {},
        6,
        "go",
      ),
      olcT("Dört farklı kütlede en çok inişi kaydet.", "m", [50, 70, 90, 110]),
      yapT(
        "Meydan okuma: 100 kg’lık sporcu yere 3-8 m kala dursun, ivme 3g’yi aşmasın.",
        (s) => {
          const D = s.H - SID.bungee.mxh(s),
            a = ((s.k * (SID.bungee.mxh(s) - s.l)) / s.m - 9.8) / 9.8
          return s.m == 100 && D >= 3 && D <= 8 && a <= 3
        },
        {},
      ).with(2, () => {
        ayar("m", 100)
        for (let H = 50; H <= 100; H += 5)
          for (let l = 10; l <= 40; l += 2)
            for (let k = 40; k <= 200; k += 10) {
              ayar("H", H)
              ayar("l", l)
              ayar("k", k)
              if (SID.bungee.gor[2][1](SS)) return
            }
      }),
    ],
    son: "Çekim potansiyel enerjisi önce kinetiğe, ip gerilince esneklik potansiyel enerjisine dönüşür. En alt noktada hız sıfır, ipteki enerji en büyüktür. Kütle arttıkça iniş uzar; bu yüzden ip kiloya göre seçilir. (Hava direnci küçük alınmıştır; gerçek atlayış yalnızca yetkili ekiple yapılır.)",
    fm: "m·g·h = ½·k·x²",
    an: [
      ["Uzaması iki katına çıkan yayda depolanan enerji kaç katına çıkar?", ["4", "2", "8", "√2"], "E = ½kx²."],
      [
        "Aynı ipi daha hafif biri kullanırsa ne olur?",
        ["Daha az iner, daha büyük ivmeyle geri çekilir", "Daha çok iner", "Aynı yerde durur", "İp uzamaz"],
        "Yay kuvveti küçük kütleye büyük ivme verir.",
      ],
    ],
    gun: "Trambolin, sırıkla atlama sırığı ve ok yayı enerjiyi aynı biçimde depolar.",
  })

  const CH_ = [
    ["Buzdolabı", 35, 24],
    ["Çamaşır mak.", 500, 1],
    ["Ütü", 2200, 0.5],
    ["TV", 100, 4],
    ["Klima", 1000, 6],
    ["Kettle", 2000, 0.3],
    ["LED lamba ×6", 54, 5],
    ["Bilgisayar", 120, 4],
  ]
  SIM("fatura", {
    g,
    u,
    k: "FİZ.10.2.2",
    ad: "Elektrik faturası dedektifi",
    bg: "ev",
    bag: "Bu ay fatura kabarık geldi. Kardeşin “ampuldendir” diyor, annen “ütüden”, baban “klimadan”. Suçluyu bulmak için gücü ve süreyi birlikte düşün.",
    soru: "Yüksek güçlü alet mi, uzun süre çalışan alet mi daha çok enerji harcar?",
    tah: [
      "2000 W’lık su ısıtıcı 6 dakika, 100 W’lık televizyon 4 saat çalışıyor. Hangisi çok harcar?",
      ["Televizyon", "Su ısıtıcı", "Eşit", "Belirlenemez"],
      "0,2 kWh’e karşı 0,4 kWh.",
    ],
    v: () => ({ kl: 6, ut: 0.5, ke: 0.3, tv: 4, be: 0, ti: 4 }),
    ui: [
      ["s", "kl", "Klima (1000 W)", 0, 12, 0.5, "sa/gün"],
      ["s", "ut", "Ütü (2200 W)", 0, 2, 0.1, "sa/gün"],
      ["s", "ke", "Su ısıtıcı (2000 W)", 0, 1, 0.05, "sa/gün"],
      ["s", "tv", "TV + bilgisayar (220 W)", 0, 10, 0.5, "sa/gün"],
      [
        "c",
        "be",
        "Aydınlatma (6 lamba, 5 sa)",
        [
          [0, "LED (9 W)"],
          [1, "Akkor (60 W)"],
        ],
      ],
      ["s", "ti", "Birim fiyat", 1, 8, 0.1, "TL/kWh"],
    ],
    hs: (s) => [
      ["Klima", s.kl * 1],
      ["Ütü", s.ut * 2.2],
      ["Isıtıcı", s.ke * 2],
      ["TV+PC", s.tv * 0.22],
      ["Lamba", (+s.be ? 0.36 : 0.054) * 5],
      ["Buzdol.", 0.84],
    ],
    top: (s) => SID.fatura.hs(s).reduce((a, b) => a + b[1], 0),
    ol: {
      g: ["Günlük enerji", "kWh", (s) => SID.fatura.top(s)],
      a: ["Aylık enerji", "kWh", (s) => SID.fatura.top(s) * 30, 0],
      p: ["Aylık tutar", "TL", (s) => SID.fatura.top(s) * 30 * s.ti, 0],
      kl: ["Klima süresi", "sa/gün", (s) => s.kl, 1],
    },
    gr: ["kl", "a"],
    step(s, dt) {
      s.d = (s.d || 0) + dt * this.top(s)
    },
    draw(s) {
      const L_ = this.hs(s),
        tp = this.top(s),
        mx = max(...L_.map((a) => a[1]), 2)
      R(30, 30, 560, 330, "#fffffff2", 12)
      T("Bir günde harcanan enerji (kWh)", 50, 56, { b: 1, s: 17, c: K.ink })
      const en = [...L_].sort((a, b) => b[1] - a[1])[0][0]
      L_.forEach(([a, v], i) => {
        const y = 90 + i * 44
        T(a, 50, y + 10, { s: 16, c: K.ink })
        R(150, y, (330 * v) / mx, 24, a == en ? K.kir : K.mav, 4)
        T(N(v), 160 + (330 * v) / mx, y + 12, { s: 16, b: 1, c: K.ink })
      })
      R(630, 40, 220, 250, "#e9ecf0", 16)
      R(650, 66, 180, 60, "#1b2a18", 6)
      T(N(412 + (s.d || 0) * 0.05, 1), 815, 97, { a: "right", s: 30, b: 1, c: "#b9f0a0" })
      T("kWh", 740, 142, { a: "center", c: K.ink, s: 14 })
      C(740, 210, 46, "#fff", "#8a94a3", 5)
      const a = (s.d || 0) * 1.6
      L(
        [
          [740, 210],
          [740 + cos(a) * 40, 210 + sin(a) * 40],
        ],
        K.kir,
        6,
      )
      T("sayaç", 740, 276, { a: "center", c: K.ink })
      kart(630, 310, 220, 74, [["Aylık tutar", N(tp * 30 * s.ti, 0) + " TL", K.kir]])
      E("En çok harcayan: " + en, 310, 388, "#ffd24a", K.ink, 18)
    },
    gor: [
      yapT("Klimayı kapatıp faturadaki değişimi gör.", (s) => s.kl == 0, { kl: 0 }),
      olcT("Dört farklı klima süresinde aylık enerjiyi kaydet.", "kl", [0, 3, 6, 12]),
      yapT("Lambaları akkor yap: tutar ne kadar arttı?", (s) => +s.be == 1, { be: 1 }),
      yapT(
        "Meydan okuma: klimayı en az 3 saat, TV’yi en az 4 saat kullanarak ayı 180 kWh’in altında kapat.",
        (s) => s.kl >= 3 && s.tv >= 4 && SID.fatura.top(s) * 30 < 180,
        { kl: 3, tv: 4, ut: 0.2, ke: 0.1, be: 0 },
      ),
    ],
    son: "Harcanan enerji, güç ile sürenin çarpımıdır. Kısa süre çalışan güçlü aletten çok, uzun süre çalışan orta güçlü alet faturayı büyütür. Birim fiyat değiştiği için kendi faturandaki değeri girebilirsin.",
    fm: "E (kWh) = P (kW) × t (saat)",
    an: [
      [
        "60 W akkor yerine 9 W LED kullanmak, günde 5 saatte yılda kaç kWh kazandırır?",
        ["≈93", "≈18", "≈280", "≈51"],
        "0,051 × 5 × 365 = 93.",
      ],
      [
        "Etiketinde 7 kW yazan elektrikli araç şarjı 35 kWh’i kaç saatte doldurur? (kayıpsız)",
        ["5", "35", "245", "0,2"],
        "t = E/P.",
      ],
    ],
    gun: "Beyaz eşyadaki enerji etiketi, bir yıllık ya da 100 kullanımlık tüketimi kWh olarak verir.",
  })

  SIM("merdiven", {
    g,
    u,
    k: "FİZ.10.2.2",
    ad: "Kaç beygirsin? Merdiven testi",
    bg: "salon",
    bag: "Asansör bozuk. Arkadaşınla dördüncü kata yarışıyorsunuz: o 12 saniyede, sen çantanla 16 saniyede çıktın. Kim daha güçlü? Bir insanın gücü bir ampulü yakar mı, bir arabayı iter mi?",
    soru: "Yarışı kazanan her zaman daha güçlü müdür?",
    tah: [
      "60 kg’lık biri 10 m’yi 12 s’de çıkarsa ortalama gücü yaklaşık kaç W’tır? (g = 10)",
      ["500", "50", "6000", "720"],
      "60·10·10 / 12 = 500.",
    ],
    v: () => ({ m: 60, c: 0, h: 10, hz: 1, t: 0, go: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "Koş"],
      ["s", "m", "Kişinin kütlesi", 40, 100, 5, "kg"],
      ["s", "c", "Çanta", 0, 20, 1, "kg"],
      ["s", "h", "Yükseklik", 3, 20, 1, "m"],
      ["s", "hz", "Tırmanma hızı", 0.2, 1.6, 0.1, "m/s"],
    ],
    act: { go: (s) => (s.go = 1) },
    ol: {
      m: ["Toplam kütle", "kg", (s) => s.m + s.c, 0],
      t: ["Süre", "s", (s) => s.h / s.hz, 1],
      W: ["Yapılan iş", "J", (s) => (s.m + s.c) * 9.8 * s.h, 0],
      P: ["Güç", "W", (s) => (s.m + s.c) * 9.8 * s.hz, 0],
      bg: ["Beygir gücü", "BG", (s) => ((s.m + s.c) * 9.8 * s.hz) / 735.5],
    },
    gr: ["t", "P"],
    step(s, dt) {
      if (s.go) s.t = min(s.h / s.hz, s.t + dt * 2)
    },
    draw(s) {
      const n = 12,
        q = 280 / n,
        x0 = 120,
        f = s.go ? (s.t * s.hz) / s.h : 0
      for (let i = 0; i < n; i++)
        R(x0 + i * 30, GY - (i + 1) * q, BR > 0 ? 400 - i * 30 : 0, q + 1, i % 2 ? "#c9b08a" : "#b99c72")
      const i = f * n,
        x = x0 + i * 30 - 6,
        y = GY - floor(i) * q
      insan(x, y, 100, K.kir, { w: s.go && f < 1 ? zaman * 12 : 0 })
      if (s.c) R(x - 26, y - 80, 18, 34 + s.c, "#1b3b8f", 6)
      L(
        [
          [x0 + n * 30 + 60, GY],
          [x0 + n * 30 + 60, GY - n * q],
        ],
        K.ink,
        2,
      )
      E(s.h + " m", x0 + n * 30 + 60, GY - (n * q) / 2)
      const P = (s.m + s.c) * 9.8 * s.hz
      kart(600, 50, 270, 170, [
        ["Güç", N(P, 0) + " W", K.kir],
        ["Süre", N(s.go ? s.t : 0, 1) + " s", K.mav],
      ])
      const L_ = [
        ["LED lamba", 9],
        ["Bisikletçi", 200],
        ["Sen", P],
        ["Bir at", 735],
      ].sort((a, b) => a[1] - b[1])
      L_.forEach(([a, v], j) => {
        const yy = 250 + j * 34
        T(a, 600, yy + 10, { s: 15, w: 86 })
        R(690, yy, min(175, v / 8), 20, a == "Sen" ? K.kir : "#8fa0d8", 3)
      })
    },
    gor: [
      yapT("Koş ve gücünü oku.", (s) => s.go && s.t >= s.h / s.hz, {}, 8, "go"),
      olcT("Aynı kişi için dört farklı hızda süre ve gücü kaydet. Veri’de 1/x’i dene.", "t", [1, 2, 3, 4]).with(
        2,
        () => {
          for (const h of [0.4, 0.7, 1, 1.5]) {
            ayar("hz", h)
            kaydet()
          }
        },
      ),
      yapT("Meydan okuma: bir beygir gücünü (735 W) aş.", (s) => (s.m + s.c) * 9.8 * s.hz > 735, { m: 80, hz: 1 }),
    ],
    son: "İş yalnızca ağırlık ve yüksekliğe bağlıdır; güç, bu işin ne kadar çabuk yapıldığıdır. Ağır biri yavaş çıkarken hafif birinden daha güçlü olabilir. İnsan kısa süre 700 W’ı aşabilir ama saatlerce yaklaşık 100 W sürdürebilir.",
    fm: "P = m·g·h / t",
    an: [
      [
        "Aynı kişi merdiveni yürüyerek ve koşarak çıkıyor. Hangisi değişir?",
        ["Güç", "İş", "Ağırlık", "Yükseklik"],
        "Süre değişir.",
      ],
      [
        "Bir çikolata (1000 kJ) 60 kg’lık birini kuramsal olarak yaklaşık kaç m yükseltmeye yeter?",
        ["1700", "17", "170", "60"],
        "10⁶ / 588; gerçekte kaslar yaklaşık %25 verimlidir.",
      ],
    ],
    gun: "Akıllı bisiklet ve koşu bantlarının gösterdiği “watt” bu niceliktir.",
  })

  u = "Elektrik"
  const TLr = {
    cu: ["Bakır", 0.017, "#d0763a"],
    al: ["Alüminyum", 0.028, "#b9c4d8"],
    kr: ["Krom-nikel", 1.1, "#8a94a3"],
  }
  SIM("reosta", {
    g,
    u,
    k: "FİZ.10.3.2, 10.3.3",
    ad: "Uzatma kablosu neden ısındı?",
    bg: "depo",
    bag: "Düğün salonunda ince ve 40 metrelik uzatma kablosuna ısıtıcı takılmış. Kablo sıcak, ısıtıcı ılık. Aynı akım, farklı telde farklı davranıyor.",
    soru: "Bir telin direncini uzunluğu, kalınlığı ve cinsi nasıl belirler?",
    tah: [
      "Telin boyu iki katına, kesit alanı da iki katına çıkarılırsa direnci ne olur?",
      ["Değişmez", "İki katına çıkar", "Dört katına çıkar", "Yarıya iner"],
      "R = ρL/A.",
    ],
    v: () => ({ k: "cu", L: 40, A: 0.75, P: 2000 }),
    ui: [
      ["c", "k", "Telin cinsi", Object.entries(TLr).map(([k, v]) => [k, v[0]])],
      ["s", "L", "Kablo boyu", 5, 100, 5, "m"],
      ["s", "A", "Tel kesiti", 0.5, 6, 0.25, "mm²"],
      ["s", "P", "Aletin gücü", 500, 3500, 250, "W"],
    ],
    hs(s) {
      const r = (TLr[s.k][1] * 2 * s.L) / s.A,
        Ra = (220 * 220) / s.P,
        I = 220 / (r + Ra)
      return { r, I, k: I * I * r, V: I * Ra, m: (I * I * r) / (2 * s.L) }
    },
    ol: {
      L: ["Boy", "m", (s) => s.L, 0],
      A: ["Kesit", "mm²", (s) => s.A],
      r: ["Kablonun direnci", "Ω", (s) => SID.reosta.hs(s).r],
      I: ["Akım", "A", (s) => SID.reosta.hs(s).I, 1],
      k: ["Kabloda ısıya giden", "W", (s) => SID.reosta.hs(s).k, 0],
    },
    gr: ["L", "r"],
    draw(s) {
      const h = this.hs(s),
        c = isil(clamp(0.05 + h.m * 0.11, 0, 1)),
        w = 5 + s.A * 3
      R(BL + 10, 200, 90, 130, "#f3f5f8", 10)
      C(BL + 40, 250, 8, K.ink)
      C(BL + 70, 250, 8, K.ink)
      T("220 V", BL + 55, 300, { a: "center", c: K.ink, b: 1 })
      const p = [[BL + 100, 250]],
        n = round(s.L / 8) + 1
      for (let i = 0; i < n; i++) {
        const x = 180 + i * (320 / n)
        for (let a = 0; a <= 12; a++)
          p.push([x + (a / 12) * (320 / n), 330 + sin((a / 12) * TAU) * 60 * (i % 2 ? 1 : -1) * 0.8])
      }
      p.push([560, 300], [600, 300])
      L(p, "#0005", w + 8)
      L(p, c, w)
      for (let i = 0; i < 10 && h.m > 1.5; i++) {
        const j = floor((i / 10) * (p.length - 4)) + 2,
          f = (zaman * 0.7 + i * 0.13) % 1
        L(
          [
            [p[j][0], p[j][1] - 12 - f * 40],
            [p[j][0] + 5, p[j][1] - 24 - f * 40],
          ],
          alfa("#ff3b1a", 1 - f),
          4,
        )
      }
      R(600, 180, 150, 190, "#5b6070", 12)
      for (let i = 0; i < 5; i++)
        R(616, 200 + i * 32, 118, 14, mix("#5a2a1a", "#ff7a2a", clamp((h.V / 220) ** 4, 0, 1)), 6)
      T(N(h.V, 0) + " V ulaşıyor", 675, 392, { a: "center", c: K.ink, b: 1 })
      kart(40, 28, 250, 140, [
        ["Kablonun direnci", N(h.r) + " Ω", K.mav],
        ["Kabloda ısıya giden", N(h.k, 0) + " W", h.m > 2.5 ? K.kir : K.yes],
      ])
      E(
        h.m > 5 ? "Yangın tehlikesi!" : h.m > 2.5 ? "Kablo aşırı ısınıyor" : "Kablo güvenli",
        560,
        60,
        h.m > 2.5 ? "#e8412a" : "#0f8f5a",
        "#fff",
        20,
      )
      T("Metre başına " + N(h.m, 1) + " W", 560, 92, { a: "center", c: K.ink, b: 1 })
    },
    gor: [
      olcT("Dört farklı boyda direnci kaydet.", "L", [10, 20, 40, 80]),
      olcT("Dört farklı kesitte kaydet. Veri’de 1/x’i dene.", "A", [0.5, 1, 2, 4]),
      yapT(
        "Meydan okuma: 50 m kabloyla 3000 W’lık aleti çalıştır, kabloda en çok 60 W ısıya gitsin.",
        (s) => s.L == 50 && s.P == 3000 && SID.reosta.hs(s).k <= 60,
        { L: 50, P: 3000, k: "cu", A: 6 },
      ).with(1, (s) => s.L == 50 && s.P == 3000 && SID.reosta.hs(s).k <= 60),
    ],
    son: "Direnç boyla doğru, kesit alanıyla ters orantılıdır ve maddenin öz direncine bağlıdır. İnce ve uzun kablo hem gerilimi düşürür hem ısınır; sarılı makarada ısı dağılamadığı için tehlike büyür.",
    fm: "R = ρ·L / A,  P_ısı = I²·R",
    an: [
      [
        "Ütünün teli kızarırken fişe giden kablo neden ısınmaz?",
        [
          "Kablonun direnci çok küçüktür, aynı akımda az ısınır",
          "Kablodan akım geçmez",
          "Kablo plastiktir",
          "Kabloda gerilim yoktur",
        ],
        "Seri bağlılar: ısı dirence göre paylaşılır.",
      ],
      ["R-1/A grafiğinin eğimi neye eşittir?", ["ρ·L", "ρ/L", "A·L", "1/ρ"], "R = ρL·(1/A)."],
    ],
    gun: "Elektrikçilerin 1,5 - 2,5 - 4 - 6 mm² diye saydığı kablolar, bu hesapla lamba, priz ve fırına ayrılır.",
  })

  const OR_ = [
    ["Hava 20 °C", 343],
    ["Hava 0 °C", 331],
    ["Su", 1480],
    ["Çelik", 5960],
    ["Helyum", 1005],
  ]
  okuma(
    "multi",
    {
      g,
      u,
      k: "FİZ.10.3.3, 10.3.4",
      ad: "Multimetreyi doğru oku",
      bg: "lab",
      bag: "Kumandanın pili bitmiş mi, televizyon mu bozuk? Multimetre bir saniyede söyler. Ama ibreyi hangi ölçekten okuyacağını bilmezsen sağlam pili çöpe atarsın.",
      soru: "Aynı ibre, farklı kademede neden farklı değer gösterir?",
      tah: [
        "Voltmetre ve ampermetre devreye nasıl bağlanır?",
        [
          "Voltmetre paralel, ampermetre seri",
          "İkisi de seri",
          "İkisi de paralel",
          "Voltmetre seri, ampermetre paralel",
        ],
        "Ampermetrenin direnci çok küçük olduğundan paralel bağlanırsa kısa devre olur.",
      ],
      son: "Önce kademeyi, sonra ona uyan ölçeği seç, bir küçük bölmenin değerini hesapla ve ibreye tam karşıdan bak. Kademe en büyük değeri belirler; ibre ortalarda ya da sağda iken okuma daha duyarlıdır.",
      fm: "Bir bölme = kademe / bölme sayısı",
      an: [
        [
          "10 V kademesinde 50 bölmeli gösterge 37. bölmeyi gösteriyor. Gerilim kaç V’tur?",
          ["7,4", "3,7", "37", "18,5"],
          "Bir bölme 0,2 V.",
        ],
        [
          "Bilinmeyen gerilimi ölçmeye neden en büyük kademeden başlanır?",
          [
            "İbrenin ve devrenin zarar görmemesi için",
            "Daha doğru olduğu için",
            "Pili bitirmemek için",
            "Direnci azaltmak için",
          ],
          "Sonra uygun kademeye inilir.",
        ],
      ],
      gun: "Araç aküsü dinlenirken yaklaşık 12,6 V, motor çalışırken 14 V dolayında ölçülür.",
    },
    () => {
      const m = [3, 10, 30, 300][floor(rnd() * 4)]
      return { mx: m, d: (round((0.12 + rnd() * 0.84) * 50) * m) / 50 }
    },
    ["s", "c", "Okuman", 0, 300, 0.02, "V"],
    (s) => (s.mx / 50) * 0.6,
    (s) => {
      const cx = 330,
        cy = 330,
        Rr = 230
      R(60, 40, 540, 350, "#1b1e24", 18)
      R(84, 60, 492, 250, "#fdfdf4", 8)
      const A = (f) => -PI * 0.86 + PI * 0.72 * f
      X.save()
      X.beginPath()
      X.rect(84, 60, 492, 250)
      X.clip()
      for (let i = 0; i <= 50; i++) {
        const a = A(i / 50),
          u_ = i % 5 ? (i % 5 == 0 ? 0.1 : 0.05) : 0.1
        L(
          [
            [cx + cos(a) * Rr, cy + sin(a) * Rr],
            [cx + cos(a) * Rr * (1 - u_), cy + sin(a) * Rr * (1 - u_)],
          ],
          K.ink,
          i % 5 ? 1.5 : 3,
        )
        if (i % 10 == 0) {
          T(N((10 * i) / 50, 0), cx + cos(a) * Rr * 1.08, cy + sin(a) * Rr * 1.08, {
            a: "center",
            s: 16,
            b: 1,
            c: K.ink,
          })
          T(N((30 * i) / 50, 0), cx + cos(a) * Rr * 0.83, cy + sin(a) * Rr * 0.83, {
            a: "center",
            s: 14,
            c: K.kir,
          })
        }
      }
      const a = A(s.d / s.mx + sin(zaman * 3) * 0.0008)
      L(
        [
          [cx, cy],
          [cx + cos(a) * Rr * 0.97, cy + sin(a) * Rr * 0.97],
        ],
        K.kir,
        3,
      )
      X.restore()
      T("siyah ölçek 0-10,  kırmızı ölçek 0-30", cx, 298, { a: "center", s: 13, c: K.ink })
      C(cx, 350, 30, "#e8ecf0")
      L(
        [
          [cx, 350],
          [cx + 20, 332],
        ],
        K.ink,
        5,
      )
      kart(640, 60, 220, 150, [
        ["Seçili kademe", s.mx + " V", K.kir],
        ["Bir küçük bölme", N(s.mx / 50, 2) + " V", K.mav],
      ])
      T("Kademe 3 V ise 30’luk,", 640, 240, { s: 15 })
      T("300 V ise 30’luk ölçeği uyarla.", 640, 262, { s: 15 })
    },
  )

  u = "Dalgalar"
  SIM("ses", {
    g,
    u,
    k: "FİZ.10.4.3, 10.4.4",
    ad: "Şimşek kaç kilometre ötede?",
    bg: "gecekir",
    bag: "Şimşeği gördün, saymaya başladın: bir, iki, üç… Gök gürültüsü altıncı saniyede geldi. Fırtına sana doğru mu geliyor, uzaklaşıyor mu? Balıkçı teknesindeki sonar da aynı hesabı suda yapıyor.",
    soru: "Ses hangi ortamda daha hızlı yayılır ve bunu uzaklık ölçmek için nasıl kullanırız?",
    tah: [
      "Şimşekten 6 s sonra gök gürültüsü duyuluyorsa fırtına yaklaşık kaç km uzaktadır?",
      ["2", "6", "20", "0,6"],
      "340 m/s × 6 s ≈ 2 km.",
    ],
    v: () => ({ o: 0, d: 2000, m: "s", t: 0, go: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "Sesi başlat"],
      [
        "c",
        "m",
        "Durum",
        [
          ["s", "Şimşek"],
          ["y", "Yankı / sonar"],
        ],
      ],
      ["c", "o", "Ortam", OR_.map((a, i) => [i, a[0]])],
      ["s", "d", "Uzaklık", 200, 5000, 100, "m"],
    ],
    act: {
      go: (s) => {
        s.t = 0
        s.go = 1
        ses(2)
      },
    },
    Tt: (s) => (s.d * (s.m == "y" ? 2 : 1)) / OR_[s.o][1],
    ol: {
      d: ["Uzaklık", "m", (s) => s.d, 0],
      v: ["Sesin sürati", "m/s", (s) => OR_[s.o][1], 0],
      t: ["Geçen süre", "s", (s) => (s.go && s.t >= SID.ses.Tt(s) ? SID.ses.Tt(s) : null)],
    },
    gr: ["t", "d"],
    step(s, dt) {
      if (s.go && s.t < this.Tt(s)) {
        s.t = min(this.Tt(s), s.t + dt * max(1, this.Tt(s) / 6))
        if (s.t >= this.Tt(s)) nota(90, 0, 0.7, "sawtooth", 0.08)
      }
    },
    draw(s) {
      const x1 = 150,
        x2 = 760,
        v = OR_[s.o][1],
        tek = s.d / v
      if (s.m == "s") {
        if (s.go && s.t < 0.35 * max(1, this.Tt(s) / 6)) {
          X.fillStyle = "#ffffff55"
          X.fillRect(BL, BT, BR - BL, BB - BT)
        }
        const p = [[x2, BT]]
        for (let i = 1; i < 8; i++) p.push([x2 + (YL[i][0] - 0.5) * 70, lerp(BT, GY - 30, i / 8)])
        p.push([x2 - 10, GY - 30])
        if (s.go) L(p, s.t < 0.6 ? "#fff" : "#ffe27a88", s.t < 0.6 ? 6 : 3)
        R(x2 - 90, BT, 180, 46, "#2a3050cc", 22)
        insan(x1, GY + 30, 150, K.kir, { kol: 2.4 })
      } else {
        if (s.o == 2) {
          R(BL, 150, BR - BL, BB - 150, "#0f4a8acc")
          Pg(
            [
              [x1 - 80, 140],
              [x1 + 80, 140],
              [x1 + 56, 170],
              [x1 - 56, 170],
            ],
            "#c8281c",
          )
          R(x1 - 20, 110, 50, 30, "#fff")
        } else insan(x1, GY + 30, 150, K.kir)
        R(x2, s.o == 2 ? 200 : 80, 60, 320, s.o == 2 ? "#6b5a3a" : "#7a6a5a", 10)
      }
      const y = s.m == "y" && s.o == 2 ? 300 : GY - 80
      if (s.go) {
        const f = min(1, s.t / tek),
          geri = s.m == "y" && s.t > tek
        const xx = s.m == "s" ? lerp(x2, x1, f) : geri ? lerp(x2, x1, (s.t - tek) / tek) : lerp(x1, x2, f)
        const yn = s.m == "s" || geri ? PI : 0
        for (let i = 0; i < 5; i++) {
          X.strokeStyle = alfa("#ffd24a", 1 - i * 0.18)
          X.lineWidth = 5
          X.beginPath()
          X.arc(xx - cos(yn) * i * 15 - cos(yn) * 50, y, 60, yn - 0.6, yn + 0.6)
          X.stroke()
        }
      }
      L(
        [
          [x1, GY + 44],
          [x2, GY + 44],
        ],
        "#fff",
        2,
      )
      E(N(s.d, 0) + " m", (x1 + x2) / 2, GY + 44)
      kart(300, 30, 300, 140, [
        ["Kronometre", N(s.t) + " s", K.kir],
        ["Ortam: " + OR_[s.o][0], N(v, 0) + " m/s", K.mav],
      ])
    },
    gor: [
      yapT("Şimşeği çaktır, gürültüyü bekle.", (s) => s.go && s.t >= SID.ses.Tt(s), {}, 7, "go"),
      olcT("Havada dört farklı uzaklıkta süreyi kaydet: eğim ne veriyor?", "d", [1000, 2000, 3000, 4000], 7, "go"),
      yapT(
        "Aynı uzaklığı çelikte dene: ray neden trenden önce ses verir?",
        (s) => s.o == 3 && s.t >= SID.ses.Tt(s) && s.go,
        { o: 3 },
        7,
        "go",
      ),
      yapT(
        "Meydan okuma: sonarla 740 m derinliğindeki (±50) deniz tabanını bul; yankı 1 s sürsün.",
        (s) => s.m == "y" && s.o == 2 && abs(SID.ses.Tt(s) - 1) <= 0.06 && s.go,
        { m: "y", o: 2, d: 700 },
        7,
        "go",
      ),
    ],
    son: "Ses boyuna mekanik dalgadır, ortam ister. Tanecikleri sıkı bağlı ortamda daha hızlı ilerler: katı > sıvı > gaz. Havada sıcaklık arttıkça hızlanır. Yankıda ses yolu iki kez alır, uzaklık için süre ikiye bölünür.",
    fm: "d = v·t  (yankı: d = v·t/2)",
    an: [
      [
        "Şimşek-gürültü aralığı 9 s’den 5 s’ye iniyor. Ne yapmalısın?",
        [
          "Fırtına yaklaşıyor, kapalı yere girmelisin",
          "Fırtına uzaklaşıyor, beklemelisin",
          "Ağaç altına sığınmalısın",
          "Hiçbir şey",
        ],
        "Aralık kısaldıkça fırtına yakındır; ağaç altı tehlikelidir.",
      ],
      [
        "Yarasa saniyede kaç kez ses gönderirse göndersin, hangi bilgi avının uzaklığını verir?",
        ["Yankının dönüş süresi", "Sesin şiddeti", "Avın rengi", "Sesin yönü"],
        "d = v·t/2.",
      ],
    ],
    gun: "Park sensörü, ultrasonla metre ölçer ve balıkçı sonarı yankı süresini ölçer.",
  })

  SIM("tsunami", {
    g,
    u,
    k: "FİZ.10.4.4, 10.4.5",
    ad: "Tsunami kıyıya yaklaşırken",
    bg: "deniz",
    bag: "Açık denizdeki gemi, altından geçen tsunamiyi fark etmiyor bile. Aynı dalga kıyıda metrelerce yükseliyor. Uyarı merkezinde, tahliye için kaç dakika olduğunu hesaplaman gerekiyor.",
    soru: "Derinlik azalınca dalganın sürati ve yüksekliği nasıl değişir?",
    tah: [
      "Dalga kıyıya yaklaşırken neden yükselir?",
      ["Yavaşlayıp sıkıştığı için", "Hızlandığı için", "Rüzgâr arttığı için", "Su ısındığı için"],
      "Enerjisi daha kısa bir bölgeye toplanır.",
    ],
    v: () => ({ h: 4000, d: 200, A: 0.5, t: 0, go: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "Dalgayı başlat"],
      ["s", "h", "Açık deniz derinliği", 500, 5000, 250, "m"],
      ["s", "d", "Kıyıya uzaklık", 50, 500, 25, "km"],
      ["s", "A", "Açıktaki dalga yüksekliği", 0.2, 1.5, 0.1, "m"],
    ],
    act: { go: (s) => (s.go = 1) },
    v0: (h) => sqrt(9.8 * h),
    der: (s, f) => (f < 0.7 ? s.h : max(8, s.h * (1 - (f - 0.7) / 0.3))),
    sr(s) {
      let t = 0
      for (let i = 0; i < 100; i++) t += (s.d * 10) / this.v0(this.der(s, (i + 0.5) / 100))
      return t / 60
    },
    ol: {
      h: ["Derinlik", "m", (s) => s.h, 0],
      v: ["Açıktaki sürat", "km/sa", (s) => SID.tsunami.v0(s.h) * 3.6, 0],
      t: ["Kıyıya varış", "dk", (s) => SID.tsunami.sr(s), 1],
      y: ["Kıyıdaki yükseklik", "m", (s) => s.A * (s.h / 8) ** 0.25, 1],
    },
    gr: ["h", "v"],
    step(s, dt) {
      if (s.go && (s.f || 0) < 1) {
        const v = this.v0(this.der(s, s.f || 0))
        s.f = (s.f || 0) + (v * dt * 60 * this.sr(s)) / 9 / (s.d * 1000)
      }
    },
    draw(s) {
      const f = s.f || 0,
        yb = (x) => {
          const a = clamp((x - BL) / (780 - BL), 0, 1),
            D = this.der(s, a)
          return 250 + 16 + (D / 5000) * 190
        },
        x = BL + f * (790 - BL),
        D = this.der(s, f),
        Y = s.A * (s.h / D) ** 0.25,
        w = max(26, 150 * sqrt(D / s.h))
      const p = [[BL, BB]]
      for (let a = BL; a <= 800; a += 6)
        p.push([
          a,
          250 - (s.go ? exp(-(((a - x) / w) ** 2)) * (10 + Y * 20) : 0) + sin(a * 0.05 + zaman * 2) * 1.6,
        ])
      Pg([...p, [800, BB]], "#1c6fb0e6")
      const t = [[BL, BB]]
      for (let a = BL; a <= 800; a += 10) t.push([a, yb(a)])
      Pg([...t, [806, 240], [BR + 20, 226], [BR + 20, BB]], "#a8875a")
      for (let i = 0; i < 3; i++) {
        R(824 + i * 30, 196 - i * 4, 24, 34, "#f1e2c4")
        Pg(
          [
            [820 + i * 30, 196 - i * 4],
            [836 + i * 30, 180 - i * 4],
            [852 + i * 30, 196 - i * 4],
          ],
          K.kir,
        )
      }
      Pg(
        [
          [250, 236],
          [320, 236],
          [308, 252],
          [262, 252],
        ],
        "#fff",
      )
      if (s.go) ok(x, 170, x + min(120, this.v0(D) * 0.6), 170, K.kir, 7)
      kart(30, 24, 250, 140, [
        ["Şu anki sürat", N(this.v0(D) * 3.6, 0) + " km/sa", K.kir],
        ["Dalga yüksekliği", N(Y, 1) + " m", K.mav],
      ])
      kart(300, 24, 230, 70, [["Tahliye süresi", N(this.sr(s), 0) + " dk", K.yes]])
      if (f >= 1) E("Dalga kıyıya ulaştı: " + N(Y, 1) + " m", 560, 140, "#e8412a", "#fff", 19)
    },
    gor: [
      yapT("Dalgayı başlat, kıyıya kadar izle.", (s) => s.f >= 1, {}, 12, "go"),
      olcT("Dört farklı derinlikte sürati kaydet. Veri’de √x’i dene.", "h", [1000, 2000, 3000, 5000]),
      yapT(
        "Meydan okuma: tahliye için 30 dakikadan uzun süre bırakan en yakın merkez üssünü (derinlik 4000 m) bul.",
        (s) =>
          s.h == 4000 &&
          SID.tsunami.sr(s) > 30 &&
          (() => {
            const o = s.d
            s.d -= 25
            const k = SID.tsunami.sr(s) <= 30
            s.d = o
            return k
          })(),
        { h: 4000 },
      ).with(2, () => {
        ayar("h", 4000)
        for (let d = 50; d <= 500; d += 25) {
          ayar("d", d)
          if (SID.tsunami.sr(SS) > 30) return
        }
      }),
    ],
    son: "Dalga boyu derinlikten çok büyük olan dalgalarda sürat √(g·h)’dir: 4000 m’de yaklaşık 700 km/sa. Sığda yavaşlayan dalga sıkışır, yüksekliği artar. (Kıyıdaki yükseklik yaklaşık bir modelle hesaplanır; körfez biçimi onu çok büyütebilir.)",
    fm: "v = √(g·h)",
    an: [
      [
        "Kıyıda deniz birden çekilirse ne yapılmalıdır?",
        [
          "Hemen yüksek yere kaçılmalı, bu bir tsunami belirtisidir",
          "Balık toplanmalı",
          "Beklenmeli",
          "Fotoğraf çekilmeli",
        ],
        "Dalganın çukur bölümü önce gelmiş olabilir.",
      ],
      ["v-h grafiği eğri, v-√h grafiği doğru. Eğim neye eşittir?", ["√g", "g", "2g", "1/g"], "v = √g·√h."],
    ],
    gun: "AFAD ve Kandilli, Ege ve Akdeniz için tsunami uyarı sistemini bu hesaplarla işletir.",
  })

  SIM("buyukluk", {
    g,
    u,
    k: "FİZ.10.4.6, 10.4.7",
    ad: "6 ile 7 arasındaki uçurum",
    bg: "dag",
    bag: "Haberlerde “6,0” ve “7,0” yan yana yazılınca küçük bir fark sanılıyor. Oysa arada 32 kat enerji var. Ölçeği kendin kaydır, zemini değiştir, farkı hisset.",
    soru: "Büyüklük bir birim artınca açığa çıkan enerji ne kadar artar?",
    tah: [
      "7,0 büyüklüğündeki deprem, 5,0’dakinin yaklaşık kaç katı enerji açığa çıkarır?",
      ["1000", "2", "20", "100"],
      "Her birimde ≈32 kat: 32 × 32 ≈ 1000.",
    ],
    v: () => ({ M: 6, d: 30, z: 0, t: 0 }),
    ui: [
      ["s", "M", "Büyüklük", 3, 8, 0.1, ""],
      ["s", "d", "Merkeze uzaklık", 10, 300, 10, "km"],
      [
        "c",
        "z",
        "Zemin",
        [
          [0, "Kaya"],
          [1, "Sıkı toprak"],
          [2, "Dolgu / alüvyon"],
        ],
      ],
    ],
    En: (s) => 10 ** (1.5 * s.M + 4.8),
    sd: (s) => clamp(1.5 * s.M - 3.2 * log10(sqrt(s.d ** 2 + 100)) + 2.6 + [0, 0.7, 1.5][s.z], 1, 12),
    ol: {
      M: ["Büyüklük", "", (s) => s.M, 1],
      E: ["Açığa çıkan enerji", "J", (s) => SID.buyukluk.En(s)],
      k: ["5,0’a göre kaç kat", "", (s) => 10 ** (1.5 * (s.M - 5)), 2],
      S: ["Şiddet (yaklaşık)", "", (s) => SID.buyukluk.sd(s), 0],
    },
    gr: ["M", "E"],
    step(s, dt) {
      s.t += dt
    },
    draw(s) {
      const S = round(this.sd(s)),
        a = max(0, S - 3) ** 1.6 * 0.55,
        q = sin(s.t * 17) * a,
        q2 = sin(s.t * 13 + 1) * a * 0.6
      R(BL, GY - 10 + q2 * 0.4, BR - BL, BB - GY + 20, ["#7d7f86", "#a58a62", "#c9b489"][s.z])
      for (let i = 0; i < 4; i++) {
        const x = 90 + i * 110,
          h = 70 + i * 36,
          yk = S >= 9 && i % 2 == 0
        const n = 2 + i
        X.save()
        X.translate(x + q, GY - 8)
        if (yk) X.rotate(0.18 + i * 0.05)
        for (let k = 0; k < n; k++) {
          const e = ((q * (k + 1)) / n) * 0.5
          R(e - 34, (-(k + 1) * h) / n, 68, h / n - 2, [K.tur, K.kir, K.mor, K.mav][i])
          R(e - 22, (-(k + 1) * h) / n + 6, 14, 12, "#ffefc9")
          R(e + 8, (-(k + 1) * h) / n + 6, 14, 12, "#ffefc9")
        }
        if (S >= 7)
          L(
            [
              [-20, -10],
              [-6, -h * 0.4],
              [-18, -h * 0.7],
            ],
            K.ink,
            3,
          )
        X.restore()
      }
      kart(560, 36, 310, 150, [
        ["Enerji", N(this.En(s), 1) + " J", K.kir],
        [
          "TNT karşılığı",
          ((v) =>
            v >= 1e6 ? N(v / 1e6, 1) + " milyon ton" : v >= 1000 ? N(v / 1000, 1) + " bin ton" : N(v, 0) + " ton")(
            this.En(s) / 4.184e9,
          ),
          K.mav,
        ],
      ])
      const L_ = [5, 6, 7, 8],
        mx = log10(1e17)
      R(560, 200, 310, 150, "#fffffff2", 12)
      T("Enerji karşılaştırması (alan)", 576, 220, { s: 15, c: K.ink, b: 1 })
      L_.forEach((m, i) => {
        const r = min(60, 0.62 * 10 ** (0.75 * (m - 5)) * 1.6)
        if (i < 3) C([590, 622, 690][i], 290, min(r, 56), m == round(s.M) ? K.kir : "#8fa0d8")
        if (i < 3) T(m + ",0", [590, 622, 690][i], 342, { a: "center", s: 13, c: K.ink })
      })
      T("8,0 → 31 kat büyük", 860, 342, { a: "right", s: 13, c: K.ink })
      E(
        "Bu noktada şiddet ≈ " + ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][S],
        260,
        BT + 30,
        S >= 8 ? "#e8412a" : "#ffd24a",
        S >= 8 ? "#fff" : K.ink,
        20,
      )
    },
    gor: [
      olcT("Dört farklı büyüklükte enerjiyi kaydet.", "M", [4, 5, 6, 7]),
      yapT("Aynı büyüklük ve uzaklıkta zemini dolgu yap: şiddet kaç arttı?", (s) => +s.z == 2, { z: 2 }),
      yapT(
        "Meydan okuma: büyüklük 7,0 iken şiddeti VI’nın altına düşür.",
        (s) => s.M == 7 && round(SID.buyukluk.sd(s)) < 6,
        { M: 7, d: 300, z: 0 },
      ),
    ],
    son: "Büyüklük logaritmik bir ölçektir: bir birim artış yaklaşık 32 kat enerji demektir. Şiddet ise bulunduğun yerdeki etkidir; uzaklıkla azalır, gevşek zeminde artar. Zarar, şiddet kadar yapının niteliğine de bağlıdır. (Şiddet, eğitim amaçlı yaklaşık bir bağıntıyla hesaplanır.)",
    fm: "log E = 1,5·M + 4,8",
    an: [
      [
        "Aynı depremde dere yatağındaki mahalle yıkılıp tepedeki sağlam kaldı. En olası neden?",
        [
          "Alüvyon zeminin sarsıntıyı büyütmesi",
          "Büyüklüğün farklı olması",
          "Tepenin merkeze uzak olması",
          "Rüzgâr",
        ],
        "Büyüklük tektir, şiddet yere göre değişir.",
      ],
      [
        "log E - M grafiğinin doğru çıkması neyi gösterir?",
        [
          "E’nin M’ye üstel bağlı olduğunu",
          "E’nin M ile doğru orantılı olduğunu",
          "E’nin sabit olduğunu",
          "M’nin enerji birimi olduğunu",
        ],
        "M her bir artışta aynı katsayıyla çarpılır.",
      ],
    ],
    gun: "Deprem çantası, sabitlenmiş dolaplar ve “çök-kapan-tutun” şiddeti değil, zararı azaltır.",
  })

  okuma(
    "osilo",
    {
      g,
      u,
      k: "FİZ.10.4.2",
      ad: "Osiloskop ekranını oku",
      bg: "koyu",
      bag: "Hastanedeki kalp monitörü, gitaristin akort aleti ve elektronikçinin osiloskobu aynı dili konuşuyor: yatayda zaman, düşeyde gerilim. Kareleri say, frekansı söyle.",
      soru: "Ekrandaki kare sayısından frekans nasıl bulunur?",
      tah: [
        "Bir tam dalga 4 kare sürüyor ve ayar 5 ms/kare ise frekans kaç Hz’dir?",
        ["50", "20", "200", "4"],
        "T = 20 ms, f = 1/0,020 = 50 Hz.",
      ],
      son: "Periyot, bir tam dalganın kapladığı kare sayısı ile zaman ayarının çarpımıdır; frekans onun tersidir. Birden çok dalgayı sayıp bölmek okuma hatasını küçültür.",
      fm: "T = kare × (s/kare),  f = 1/T",
      an: [
        [
          "Aynı işaret için zaman ayarı 2 ms’den 1 ms’ye alınırsa ekranda ne görülür?",
          [
            "Dalgalar genişler, frekans aynı kalır",
            "Frekans iki katına çıkar",
            "Dalgalar daralır",
            "Genlik büyür",
          ],
          "Yalnızca görüntünün ölçeği değişir.",
        ],
        ["EKG’de iki tepe arası 0,75 s ise nabız dakikada kaçtır?", ["80", "75", "45", "133"], "60 / 0,75."],
      ],
      gun: "Cihaz tamircileri, şarj aletinin çıkışındaki dalgalanmayı osiloskopla görür.",
    },
    () => {
      const tb = [1, 2, 5, 10][floor(rnd() * 4)],
        kr_ = [2, 2.5, 4, 5][floor(rnd() * 4)]
      return { tb, kr: kr_, d: round((1000 / (tb * kr_)) * 10) / 10, A: 1 + rnd() * 2 }
    },
    ["s", "c", "Frekans okuman", 0, 500, 2.5, "Hz"],
    (s) => s.d * 0.03 + 1.3,
    (s) => {
      const x = 60,
        y = 40,
        q = 56,
        W = 560,
        H = q * 7
      R(x - 20, y - 20, W + 40, H + 40, "#c8ccd4", 16)
      R(x, y, W, H, "#04140f", 4)
      for (let i = 0; i <= 10; i++)
        L(
          [
            [x + i * q, y],
            [x + i * q, y + H],
          ],
          "#2a6a52",
          i == 5 ? 2 : 1,
        )
      for (let i = 0; i <= 7; i++)
        L(
          [
            [x, y + i * q],
            [x + W, y + i * q],
          ],
          "#2a6a52",
          1,
        )
      const p = []
      for (let i = 0; i <= W; i += 2) p.push([x + i, y + H / 2 - sin((i / q / s.kr) * TAU) * s.A * q])
      L(p, "#ffe04a", 4)
      kart(670, 40, 200, 150, [
        ["Zaman ayarı", s.tb + " ms/kare", K.kir],
        ["Gerilim ayarı", "1 V/kare", K.mav],
      ])
      T("1. Bir tam dalgayı bul", 670, 226, { s: 15 })
      T("2. Kareleri say", 670, 250, { s: 15 })
      T("3. T = kare × ayar", 670, 274, { s: 15 })
      T("4. f = 1 / T", 670, 298, { s: 15 })
    },
    { b: 1 },
  )

  g = 11
  u = "Kuvvet ve hareket"
  SIM("asansor", {
    g,
    u,
    k: "FİZ.11.1.4, 11.1.5",
    ad: "Asansörde baskül",
    bg: "salon",
    bag: "Baskülü asansöre koyup üstüne çıktın. 40. kattan inmeye başladığında birkaç saniyeliğine 8 kilo verdin. Diyet mi bu, fizik mi?",
    soru: "Baskül ağırlığı mı ölçer, yoksa başka bir kuvveti mi?",
    tah: [
      "Asansör sabit hızla yukarı çıkarken 60 kg’lık kişi baskülde kaç kg görür?",
      ["60", "60’tan çok", "60’tan az", "0"],
      "İvme sıfır: tepki kuvveti ağırlığa eşit.",
    ],
    v: () => ({ m: 60, a: 1.2, y: 1, t: 0, go: 0, h: [[0, 60]] }),
    rs: 1,
    ui: [
      ["b", "go", "Kata bas"],
      [
        "c",
        "y",
        "Yön",
        [
          [1, "Yukarı"],
          [-1, "Aşağı"],
        ],
      ],
      ["s", "m", "Kişinin kütlesi", 40, 100, 5, "kg"],
      ["s", "a", "İvme", 0.4, 9.8, 0.2, "m/s²"],
      ["b", "ip", "Halatı kes (düşünce deneyi)"],
    ],
    act: {
      go: (s) => {
        s.go = 1
        s.ip = 0
      },
      ip: (s) => {
        s.go = 1
        s.ip = 1
        s.t = 0
        s.h = []
      },
    },
    iv(s) {
      if (!s.go) return 0
      if (s.ip) return -9.8
      return s.t < 2.5 ? s.a * s.y : s.t < 5.5 ? 0 : s.t < 8 ? -s.a * s.y : 0
    },
    ol: {
      m: ["Kütle", "kg", (s) => s.m, 0],
      a: ["Anlık ivme (yukarı +)", "m/s²", (s) => SID.asansor.iv(s)],
      N_: ["Baskülün itmesi", "N", (s) => s.m * max(0, 9.8 + SID.asansor.iv(s)), 0],
      g_: ["Baskül göstergesi", "kg", (s) => (s.m * max(0, 9.8 + SID.asansor.iv(s))) / 9.8, 1],
    },
    gr: ["a", "N_"],
    step(s, dt) {
      if (!s.go || s.t >= (s.ip ? 3 : 9)) return
      s.t += dt
      const a = this.iv(s)
      s.v = (s.v || 0) + a * dt
      s.x = (s.x || 0) + s.v * dt
      iz(s, s.t, (s.m * max(0, 9.8 + a)) / 9.8)
    },
    draw(s) {
      const x = 250,
        k = (s.x || 0) * 30
      R(x - 130, BT, 260, BB - BT, "#3a4256")
      for (let i = -3; i < 9; i++) {
        const y = ((((i * 130 + k) % 1040) + 1040) % 1040) - 200 + BT
        R(x - 130, y, 260, 8, "#5b657d")
      }
      L(
        [
          [x - 20, BT],
          [x - 20, 110],
        ],
        s.ip ? "#0000" : "#c8ccd4",
        5,
      )
      L(
        [
          [x + 20, BT],
          [x + 20, 110],
        ],
        s.ip ? "#0000" : "#c8ccd4",
        5,
      )
      R(x - 104, 110, 208, 300, "#dfe4ea", 8)
      R(x - 92, 124, 184, 274, gr(0, 124, 0, 398, "#f7f8fa", "#c5cbd4"), 6)
      const a = this.iv(s),
        f = s.ip ? min(30, (s.t || 0) * 30) : 0
      insan(x, 378 - f, 170, K.kir)
      R(x - 46, 380, 92, 16, "#26305a", 5)
      const gk = (s.m * max(0, 9.8 + a)) / 9.8
      ok(x - 60, 250, x - 60, 250 + s.m * 0.9, K.mav, 7, "G")
      ok(x + 60, 250, x + 60, 250 - gk * 0.9, K.kir, 7, "N")
      R(x - 52, 398, 104, 36, "#1b2a18", 6)
      T(N(gk, 1) + " kg", x, 417, { a: "center", s: 22, b: 1, c: "#b9f0a0" })
      if (abs(a) > 0.01) ok(x + 150, 260, x + 150, 260 - a * 14, K.sar, 8, "a")
      plot(
        470,
        40,
        400,
        250,
        [
          {
            p: [
              [0, s.m],
              [9, s.m],
            ],
            c: "#8b9bd0",
            w: 2,
            k: [6, 5],
            n: "gerçek kütle",
          },
          ser(s, 1, K.kir, "baskül"),
        ],
        { xl: "süre (s)", yl: "kg", x1: 9, y0: 0, y1: s.m * 2 },
      )
      E(
        s.ip
          ? "Serbest düşme: ağırlıksızlık"
          : abs(a) < 0.01
            ? "İvme yok: gösterge doğru"
            : a > 0
              ? "İvme yukarı: ağırlaştın"
              : "İvme aşağı: hafifledin",
        670,
        330,
        "#ffd24a",
        K.ink,
        18,
      )
    },
    gor: [
      yapT(
        "Yukarı çık: kalkış, seyir ve duruşta göstergeyi izle.",
        (s) => s.t >= 8.5 && s.y == 1,
        { y: 1 },
        9.2,
        "go",
      ),
      [
        "Üç farklı ivme anında kaydet.",
        (s, Q) => new Set(Q.map((r) => N(r.a, 1))).size >= 3,
        (s) => {
          ayar("y", 1)
          eylem("go")
          kos(1)
          kaydet()
          kos(3)
          kaydet()
          kos(3)
          kaydet()
        },
      ],
      yapT(
        "Halatı kes ve ağırlıksızlığı gör (gerçek asansörlerde yedek fren sistemi vardır).",
        (s) => s.ip && s.t > 1,
        {},
        1.5,
        "ip",
      ),
      yapT(
        "Meydan okuma: 60 kg’lık kişi 75 kg görsün (±0,7).",
        (s) => s.m == 60 && s.go && !s.ip && abs((s.m * (9.8 + SID.asansor.iv(s))) / 9.8 - 75) <= 0.7,
        { m: 60, a: 2.4, y: 1 },
        1,
        "go",
      ),
    ],
    son: "Baskül ağırlığını değil, sana uyguladığı tepki kuvvetini ölçer. İvme yukarı yönlüyse tepki ağırlıktan büyük, aşağı yönlüyse küçüktür. Serbest düşmede sıfırdır; astronotların yaşadığı da budur.",
    fm: "N − m·g = m·a",
    an: [
      [
        "Asansör yukarı çıkarken yavaşlıyor. Baskül ne gösterir?",
        ["Gerçek kütleden az", "Gerçek kütleden çok", "Gerçek kütleyi", "Sıfır"],
        "Hareket yukarı ama ivme aşağıdır.",
      ],
      [
        "N-a grafiğinin eğimi ve düşey kesim noktası neyi verir?",
        ["m ve m·g", "g ve m", "m·g ve m", "a ve g"],
        "N = m·a + m·g.",
      ],
    ],
    gun: "Uçak kalkarken koltuğa gömülmek ve lunaparktaki serbest düşme kulesi aynı olaydır.",
  })

  SIM("yardim", {
    g,
    u,
    k: "FİZ.11.1.3",
    ad: "Yardım uçağı: ne zaman bırakmalı?",
    bg: "pilon",
    bag: "Sel bölgesinde mahsur kalanlara yardım kolisi atılacak. Pilot hedefin tam üstünde bırakırsa koli yüzlerce metre öteye düşer. Bırakma noktasını sen hesapla.",
    soru: "Uçaktan bırakılan koli, yerden ve uçaktan bakınca nasıl bir yol izler?",
    tah: [
      "Hava direnci yoksa, sabit hızla uçan uçaktan bırakılan koli uçağa göre nerede kalır?",
      ["Tam altında", "Arkasında", "Önünde", "Yanında"],
      "Yatay hızları aynıdır.",
    ],
    v: () => ({ v: 60, h: 125, b: 200, x: -60, go: 0, t: 0, iz: [] }),
    rs: 1,
    ui: [
      ["b", "go", "Uçağı gönder"],
      ["s", "v", "Uçağın hızı", 30, 100, 5, "m/s"],
      ["s", "h", "Yükseklik", 45, 245, 20, "m"],
      ["s", "b", "Hedeften ne kadar önce bırak", 0, 800, 10, "m"],
    ],
    act: {
      go: (s) => {
        s.go = 1
      },
    },
    tf: (s) => sqrt((2 * s.h) / 9.8),
    ol: {
      v: ["Hız", "m/s", (s) => s.v, 0],
      h: ["Yükseklik", "m", (s) => s.h, 0],
      t: ["Düşme süresi", "s", (s) => SID.yardim.tf(s)],
      R: ["Yatay yol", "m", (s) => s.v * SID.yardim.tf(s), 0],
      e: ["Hedeften sapma", "m", (s) => (s.yr != null ? s.yr : null), 0],
    },
    gr: ["v", "R"],
    step(s, dt) {
      if (!s.go) return
      const HD = 800
      s.x += s.v * dt * 2
      if (s.x >= HD - s.b && s.k == null) {
        s.k = [HD - s.b, 0, 0]
      }
      if (s.k && s.yr == null) {
        s.t += dt * 2
        s.k[0] = HD - s.b + s.v * s.t
        s.k[1] = 4.9 * s.t * s.t
        s.iz.push([s.k[0], s.k[1]])
        if (s.k[1] >= s.h) {
          s.k[1] = s.h
          s.yr = HD - s.b + s.v * this.tf(s) - HD
        }
      }
    },
    draw(s) {
      const q = 0.78,
        X_ = (x) => BL + 30 + (x * q * (BR - BL - 40)) / 800,
        Y = (y) => GY - (s.h - y) * 1.25,
        hx = X_(800)
      C(hx, GY + 4, 20, "#e8412a")
      C(hx, GY + 4, 13, "#fff")
      C(hx, GY + 4, 6, "#e8412a")
      insan(hx + 44, GY + 6, 56, K.tur, { kol: 2.6 })
      L(
        [
          [X_(800 - s.b), Y(0)],
          [X_(800 - s.b), GY],
        ],
        "#1637a8",
        2,
        [7, 7],
      )
      E("bırakma", X_(800 - s.b), GY + 34)
      for (let i = 0; i < s.iz.length; i += 5) C(X_(s.iz[i][0]), Y(s.iz[i][1]), 3.4, K.ink)
      const x = X_(s.x),
        y = Y(0) - 10
      X.save()
      X.translate(x, y)
      X.fillStyle = "#fff"
      X.beginPath()
      X.ellipse(0, 0, 58, 13, 0, 0, TAU)
      X.fill()
      Pg(
        [
          [-52, -4],
          [-72, -32],
          [-56, -32],
          [-34, -8],
        ],
        K.kir,
      )
      Pg(
        [
          [-12, 4],
          [-34, 24],
          [-14, 24],
          [14, 5],
        ],
        "#c8ccd4",
      )
      for (let i = 0; i < 5; i++) C(-20 + i * 13, -3, 3, K.mav)
      X.restore()
      if (s.k) {
        const kx = X_(s.k[0]),
          ky = Y(s.k[1])
        R(kx - 9, ky - 9, 18, 18, "#b9814a", 3)
        R(kx - 9, ky - 2, 18, 4, K.kir)
        if (s.yr == null) {
          ok(kx, ky, kx + s.v * 0.7, ky, K.yes, 5)
          ok(kx, ky, kx, ky + 9.8 * s.t * 1.1, K.kir, 5)
        }
      }
      if (s.yr != null)
        E(
          abs(s.yr) <= 20
            ? "Koli hedefte!"
            : s.yr < 0
              ? N(-s.yr, 0) + " m kısa düştü"
              : N(s.yr, 0) + " m uzağa düştü",
          450,
          BT + 30,
          abs(s.yr) <= 20 ? "#0f8f5a" : "#e8412a",
          "#fff",
          20,
        )
    },
    gor: [
      yapT("Bir deneme atışı yap; koli uçağın neresinde kalıyor?", (s) => s.yr != null, {}, 12, "go"),
      olcT("Dört farklı hızda yatay yolu kaydet.", "v", [30, 50, 70, 100]),
      yapT(
        "Meydan okuma: 80 m/s ve 125 m’den koliyi hedefe düşür (±20 m).",
        (s) => s.v == 80 && s.h == 125 && s.yr != null && abs(s.yr) <= 20,
        { v: 80, h: 125, b: 400 },
        12,
        "go",
      ),
    ],
    son: "Koli yatayda uçağın hızını korur, düşeyde serbest düşer. Yerden bakan parabol, uçaktan bakan düz aşağı iniş görür. Düşme süresi yalnızca yüksekliğe, yatay yol hem hıza hem süreye bağlıdır.",
    fm: "x = v·√(2h/g)",
    an: [
      ["Yükseklik 4 katına çıkarsa yatay yol kaç katına çıkar?", ["2", "4", "16", "√2"], "Süre √h ile artar."],
      [
        "Gerçekte hava direnci olduğundan koli nereye düşer?",
        ["Hesaplanandan daha yakına", "Daha uzağa", "Aynı yere", "Uçağın önüne"],
        "Yatay hız azalır.",
      ],
    ],
    gun: "Yangın söndürme uçakları suyu, alevlerin üstüne gelmeden bırakır.",
  })

  SIM("kayak", {
    g,
    u,
    k: "FİZ.11.1.6, 11.1.7",
    ad: "Kargo rampası ve kayak pisti",
    bg: "dag",
    bag: "Kargo merkezinde rampadan kayan koliler ya takılıp kalıyor ya da çok hızlı inip parçalanıyor. Mühendis olarak eğimi öyle seç ki koli kaysın ama 3 m/s’yi aşmasın.",
    soru: "Eğik düzlemde ivmeyi ne belirler? Kütle önemli mi?",
    tah: [
      "Sürtünmesiz eğik düzlemde kütle iki katına çıkarsa ivme ne olur?",
      ["Değişmez", "İki katına çıkar", "Yarıya iner", "Dört katına çıkar"],
      "a = g·sinθ.",
    ],
    v: () => ({ q: 25, mu: 0.3, m: 10, L: 4, x: 0, v: 0, go: 0, t: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "Koliyi bırak"],
      ["s", "q", "Rampa eğimi", 5, 50, 1, "°"],
      ["s", "mu", "Sürtünme katsayısı", 0, 0.8, 0.05, ""],
      ["s", "m", "Koli", 2, 40, 2, "kg"],
      ["s", "L", "Rampa boyu", 2, 8, 1, "m"],
    ],
    act: {
      go: (s) => {
        s.go = 1
      },
    },
    aa: (s) => max(0, 9.8 * (sin(rad(s.q)) - s.mu * cos(rad(s.q)))),
    ol: {
      q: ["Eğim", "°", (s) => s.q, 0],
      a: ["İvme", "m/s²", (s) => SID.kayak.aa(s)],
      v: ["Alttaki sürat", "m/s", (s) => sqrt(2 * SID.kayak.aa(s) * s.L)],
      m: ["Kütle", "kg", (s) => s.m, 0],
      Q: ["Isıya dönüşen", "J", (s) => (SID.kayak.aa(s) ? s.mu * s.m * 9.8 * cos(rad(s.q)) * s.L : 0), 0],
    },
    gr: ["q", "a"],
    step(s, dt) {
      if (!s.go || s.x >= s.L) return
      const a = this.aa(s)
      s.t += dt
      s.v += a * dt
      s.x = min(s.L, s.x + s.v * dt)
    },
    draw(s) {
      const a = rad(s.q),
        q = min(540 / (s.L * cos(a)), 270 / (s.L * sin(a)), 110),
        W = s.L * q * cos(a),
        H = s.L * q * sin(a),
        x0 = 70,
        y0 = GY
      R(BL, y0, BR - BL, BB - y0, "#4a3a5acc")
      Pg(
        [
          [x0, y0],
          [x0, y0 - H],
          [x0 + W, y0],
        ],
        "#f0b414",
        "#8a6200",
        3,
      )
      L(
        [
          [x0, y0 - H],
          [x0 + W, y0],
        ],
        "#5b657d",
        9,
      )
      const d = s.x * q,
        bx = x0 + d * cos(a),
        by = y0 - H + d * sin(a)
      dondur(bx, by, a, () => {
        const b = 30 + s.m * 0.7
        kutu(-b * 0.1, -b - 5, b * 1.2, b, "#b9814a")
        R(b * 0.35, -b - 5, 8, b, "#e8412a55")
        const G = s.m * 9.8,
          k = 0.32
        ok(b * 0.5, -b / 2, b * 0.5 + G * sin(a) * k, -b / 2, K.yes, 6)
        if (s.mu) ok(b * 0.5, -6, b * 0.5 - min(G * sin(a), s.mu * G * cos(a)) * k, -6, K.kir, 6)
        ok(b * 0.5, -b / 2, b * 0.5, -b / 2 - G * cos(a) * k, K.mav, 5)
      })
      E(s.q + "°", x0 + W - 60, y0 - 14)
      const v = sqrt(2 * this.aa(s) * s.L)
      kart(620, 50, 250, 150, [
        ["İvme", N(this.aa(s)) + " m/s²", K.yes],
        ["Alttaki sürat", N(v) + " m/s", v > 3 ? K.kir : K.mav],
      ])
      E(
        this.aa(s) <= 0
          ? "Koli takıldı: sürtünme yeterli"
          : s.x >= s.L
            ? v > 3
              ? "Koli hasar gördü (v > 3 m/s)"
              : "Koli güvenle indi"
            : "Bırakmaya hazır",
        330,
        BT + 30,
        s.x >= s.L && v <= 3 ? "#0f8f5a" : this.aa(s) <= 0 || s.x >= s.L ? "#e8412a" : "#ffd24a",
        s.x >= s.L || this.aa(s) <= 0 ? "#fff" : K.ink,
        19,
      )
    },
    gor: [
      olcT("Yalnızca kütleyi değiştir, üç ölçüm kaydet: ivme değişti mi?", "m", [4, 16, 40]),
      olcT("Dört farklı eğimde ivmeyi kaydet.", "q", [20, 30, 40, 50]),
      yapT(
        "Meydan okuma: 4 m rampada, μ = 0,3 iken koli kaysın ama 3 m/s’yi aşmasın.",
        (s) =>
          s.L == 4 &&
          abs(s.mu - 0.3) < 0.001 &&
          SID.kayak.aa(s) > 0 &&
          sqrt(2 * SID.kayak.aa(s) * 4) <= 3 &&
          s.x >= 4,
        { L: 4, mu: 0.3, q: 22 },
        8,
        "go",
      ).with(2, () => {
        ayar("L", 4)
        ayar("mu", 0.3)
        for (let q = 17; q < 40; q++) {
          ayar("q", q)
          if (SID.kayak.aa(SS) > 0.4) break
        }
        eylem("go")
        kos(8)
      }),
    ],
    son: "Ağırlığın eğim boyunca bileşeni cismi çeker, sürtünme karşı koyar. Kütle sadeleştiği için ivmeyi etkilemez. tanθ < μ ise cisim hiç kaymaz.",
    fm: "a = g·(sinθ − μ·cosθ)",
    an: [
      [
        "Kayakçının mum sürmesi hangi niceliği değiştirir?",
        ["μ’yü küçültür", "Ağırlığı artırır", "Eğimi artırır", "g’yi değiştirir"],
        "İvme büyür.",
      ],
      [
        "Eğim 45°, μ = 1 olan yüzeyde bırakılan cisim ne yapar?",
        ["Kaymaz", "Sabit hızlanır", "Serbest düşer", "Geri çıkar"],
        "sinθ = μcosθ.",
      ],
    ],
    gun: "Uçaklardaki tahliye kaydırağı, binadaki çöp şutu ve çocuk kaydırağı bu hesapla tasarlanır.",
  })

  SIM("yagmur", {
    g,
    u,
    k: "FİZ.11.1.8",
    ad: "Yağmur damlası neden can yakmaz?",
    bg: "orman",
    bag: "2000 metreden düşen damla havasız ortamda 700 km/sa’yi bulurdu. Oysa yüzüne değen damla en çok 30 km/sa hızında. Çiseleme, yağmur, dolu… Boyutu değiştir, farkı gör.",
    soru: "Limit hız damlanın boyutuyla nasıl değişir?",
    tah: [
      "Çapı büyük damla mı, küçük damla mı daha hızlı düşer?",
      ["Büyük damla", "Küçük damla", "Eşit", "Rüzgâra bağlı"],
      "Ağırlık r³, kesit r² ile büyür.",
    ],
    v: () => ({ r: 1.5, d: "s", v: 0, go: 1, t: 0, h: [[0, 0]] }),
    rs: 1,
    ui: [
      ["s", "r", "Yarıçap", 0.1, 25, 0.1, "mm"],
      [
        "c",
        "d",
        "Tür",
        [
          ["s", "Su damlası"],
          ["b", "Dolu (buz)"],
          ["k", "Kar tanesi (yaklaşık)"],
        ],
      ],
    ],
    yo: { s: 1000, b: 900, k: 60 },
    vl(s) {
      const c = { s: 0.5, b: 0.55, k: 1.3 }[s.d]
      return sqrt((((8 * s.r) / 1000) * this.yo[s.d] * 9.8) / (3 * c * 1.2))
    },
    ol: {
      r: ["Yarıçap", "mm", (s) => s.r, 1],
      m: ["Kütle", "g", (s) => ((4 / 3) * PI * (s.r / 10) ** 3 * SID.yagmur.yo[s.d]) / 1000],
      vl: ["Limit hız", "m/s", (s) => SID.yagmur.vl(s), 1],
      E: [
        "Çarpma enerjisi",
        "J",
        (s) => ((0.5 * 4) / 3) * PI * (s.r / 1000) ** 3 * SID.yagmur.yo[s.d] * SID.yagmur.vl(s) ** 2,
      ],
    },
    gr: ["r", "vl"],
    step(s, dt) {
      const V = this.vl(s)
      for (let i = 0; i < 8; i++) {
        s.v += (9.8 * (1 - (s.v / V) ** 2) * dt) / 8
        s.t += dt / 8
      }
      if (s.t < 8) iz(s, s.t, s.v)
    },
    draw(s) {
      const V = this.vl(s)
      X.fillStyle = "#24344aaa"
      X.fillRect(BL, BT, BR - BL, BB - BT)
      for (let i = 0; i < 90; i++) {
        const x = BL + YL[i][0] * (BR - BL),
          y = ((YL[i][1] * 700 + zaman * (60 + s.v * 46)) % (BB - BT + 40)) + BT - 20
        if (s.d == "s")
          L(
            [
              [x, y],
              [x, y + 4 + s.v * 2.4],
            ],
            "#cfe6ffaa",
            1 + min(3, s.r * 0.5),
          )
        else C(x, y, 1.5 + min(6, s.r * 0.4), "#ffffffcc")
      }
      insan(130, GY + 40, 170, K.kir)
      Pg(
        [
          [50, GY - 120],
          [130, GY - 176],
          [210, GY - 120],
        ],
        K.mav,
      )
      L(
        [
          [130, GY - 170],
          [130, GY - 60],
        ],
        K.ink,
        4,
      )
      const cx = 350,
        cy = 220,
        rr = min(70, 18 + s.r * 3.4)
      if (s.d == "k")
        for (let i = 0; i < 6; i++)
          dondur(cx, cy, (i * PI) / 3 + zaman * 0.2, () => {
            L(
              [
                [0, 0],
                [0, -rr],
              ],
              "#fff",
              5,
            )
            L(
              [
                [0, -rr * 0.6],
                [-12, -rr * 0.8],
              ],
              "#fff",
              4,
            )
            L(
              [
                [0, -rr * 0.6],
                [12, -rr * 0.8],
              ],
              "#fff",
              4,
            )
          })
      else {
        X.fillStyle =
          s.d == "s"
            ? rg(cx - rr * 0.3, cy - rr * 0.3, rr * 1.4, "#fff", "#4fa8ea", "#1a5aa8")
            : rg(cx - rr * 0.3, cy - rr * 0.3, rr * 1.4, "#fff", "#cfe2f0", "#8aa8c0")
        X.beginPath()
        X.ellipse(cx, cy, rr, s.d == "s" && s.r > 1 ? rr * 0.78 : rr, 0, 0, TAU)
        X.fill()
      }
      const f = (s.v / V) ** 2
      ok(cx, cy, cx, cy + 80, K.sar, 7, "G")
      ok(cx, cy, cx, cy - 80 * f, "#ff6a4a", 7, f > 0.1 ? "direnç" : "")
      plot(490, 40, 380, 240, [ser(s, 1, K.kir)], {
        xl: "süre (s)",
        yl: "hız (m/s)",
        x1: 8,
        y1: max(12, V * 1.15),
      })
      kart(490, 296, 380, 74, [["Limit hız", N(V, 1) + " m/s = " + N(V * 3.6, 0) + " km/sa", K.kir]])
    },
    gor: [
      yapT(
        "Çiseleme (0,2 mm) ile sağanak (2,5 mm) damlasını karşılaştır.",
        (s) => s.r >= 2.4 && s.d == "s" && s.r <= 3,
        { r: 2.5, d: "s" },
        1,
      ),
      olcT("Dört farklı yarıçapta limit hızı kaydet. Veri’de √x’i dene.", "r", [0.5, 1, 2, 4]),
      yapT(
        "Meydan okuma: araba camını kıracak doluyu bul (çarpma enerjisi 10 J’yi aşsın).",
        (s) => s.d == "b" && ((0.5 * 4) / 3) * PI * (s.r / 1000) ** 3 * 900 * SID.yagmur.vl(s) ** 2 > 10,
        { d: "b", r: 25 },
      ),
    ],
    son: "Limit hız yarıçapın kareköküyle artar: büyük damla hızlı, çiseleme yavaştır. Çarpma enerjisi ise yarıçapın dördüncü kuvvetiyle büyür; ceviz büyüklüğünde dolunun yıkıcılığı bundandır. (Damla küre sayılmıştır; 5 mm’den büyük su damlaları gerçekte parçalanır.)",
    fm: "v_limit = √(8·r·d_c·g / (3·C·d_h))",
    an: [
      ["Yarıçapı 4 katına çıkan dolunun limit hızı kaç katına çıkar?", ["2", "4", "8", "16"], "√4."],
      [
        "Bulutlar neden düşmez?",
        [
          "Damlacıkları o kadar küçüktür ki limit hızları çok azdır, yükselen hava onları taşır",
          "Sudan hafiftirler",
          "Yer çekimi etkilemez",
          "Soğuk oldukları için",
        ],
        "0,01 mm damlacık saniyede yaklaşık 1 cm düşer.",
      ],
    ],
    gun: "Sigorta şirketleri ve meteoroloji dolu çapını ölçerek hasarı öngörür.",
  })

  SIM("camasir", {
    g,
    u,
    k: "FİZ.11.1.10",
    ad: "Çamaşır makinesi 1200 devirde",
    bg: "ev",
    bag: "Makinenin düğmesinde “1200” yazıyor. Sıkma bitince çamaşır neredeyse kuru. Suyu dışarı iten gizemli bir kuvvet mi var, yoksa onu tutacak kuvvet mi yok?",
    soru: "Dakikadaki devir sayısı iki katına çıkınca merkezcil ivme kaç katına çıkar?",
    tah: [
      "Su, tamburdaki delikten hangi yönde çıkar?",
      ["Teğet yönde", "Merkezden dışarı ışınsal", "Merkeze doğru", "Aşağı"],
      "Onu içeri çekecek kuvvet kalmamıştır.",
    ],
    v: () => ({ n: 400, r: 25, p: 0, d: [], su: 100 }),
    ui: [
      ["s", "n", "Sıkma hızı", 100, 1600, 50, "devir/dk"],
      ["s", "r", "Tambur yarıçapı", 15, 30, 1, "cm"],
      ["b", "ys", "Islak çamaşır koy"],
    ],
    act: { ys: (s) => (s.su = 100) },
    hs(s) {
      const w = (s.n * TAU) / 60
      return { w, v: (w * s.r) / 100, a: (w * w * s.r) / 100 }
    },
    kl: (s) => max(12, 100 - 22 * log10(1 + (SID.camasir.hs(s).a / 9.8) * 4) * 1.3),
    ol: {
      n: ["Devir", "devir/dk", (s) => s.n, 0],
      f: ["Frekans", "Hz", (s) => s.n / 60, 1],
      v: ["Çizgisel sürat", "m/s", (s) => SID.camasir.hs(s).v, 1],
      a: ["Merkezcil ivme", "g", (s) => SID.camasir.hs(s).a / 9.8, 0],
      s: ["Çamaşırda kalan su", "%", (s) => s.su, 0],
    },
    gr: ["n", "a"],
    step(s, dt) {
      const h = this.hs(s)
      s.p += min(h.w * 0.12, 14) * dt
      const k = this.kl(s)
      if (s.su > k) {
        s.su = max(k, s.su - dt * (4 + (h.a / 9.8) * 0.12))
        if (rnd() < 0.7) {
          const a = rnd() * TAU,
            q = 5
          s.d.push([330 + cos(a) * s.r * q, 240 + sin(a) * s.r * q, -sin(a) * h.v * 14, cos(a) * h.v * 14])
        }
      }
      for (const d of s.d) {
        d[0] += d[2] * dt
        d[1] += d[3] * dt
      }
      s.d = s.d.filter((d) => hypot(d[0] - 330, d[1] - 240) < 178)
    },
    draw(s) {
      R(110, 30, 440, 430, "#f6f7f9", 18)
      R(110, 30, 440, 60, "#e3e7ec", 18)
      C(480, 60, 16, "#c8ccd4")
      R(140, 46, 120, 28, "#1b2a18", 5)
      T(s.n + "", 200, 61, { a: "center", s: 20, b: 1, c: "#b9f0a0" })
      C(330, 240, 184, "#c8ccd4")
      C(330, 240, 170, "#2a3040")
      const q = 5,
        rr = s.r * q
      C(330, 240, rr, "#8a94a3")
      for (let i = 0; i < 20; i++) {
        const a = s.p + (i * TAU) / 20
        C(330 + cos(a) * rr * 0.97, 240 + sin(a) * rr * 0.97, 4, "#2a3040")
      }
      for (let i = 0; i < 7; i++) {
        const a = s.p + (i * TAU) / 7,
          k = min(1, s.n / 300)
        C(
          330 + cos(a) * rr * (0.45 + 0.25 * k),
          240 + sin(a) * rr * (0.45 + 0.25 * k),
          rr * 0.24,
          [K.kir, K.mav, K.sar, K.yes, "#fff", K.mor, K.tur][i],
        )
      }
      for (const d of s.d) C(d[0], d[1], 3, "#6fc4ff")
      C(330, 240, 178, null, "#fff8", 10)
      const h = this.hs(s)
      kart(600, 40, 270, 150, [
        ["Merkezcil ivme", N(h.a / 9.8, 0) + " g", K.kir],
        ["Kalan su", "%" + N(s.su, 0), K.mav],
      ])
      T("Karşılaştır", 600, 222, { b: 1, s: 17 })
      ;[
        ["Hız treni", 4],
        ["Savaş pilotu", 9],
        ["Bu makine", h.a / 9.8],
        ["Tıp santrifüjü", 2000],
      ].forEach(([a, v], i) => {
        T(a, 600, 250 + i * 30, { s: 15, w: 116 })
        R(720, 242 + i * 30, min(150, 12 + log10(v + 1) * 42), 16, i == 2 ? K.kir : "#8fa0d8", 3)
      })
    },
    gor: [
      olcT("Dört farklı devirde ivmeyi kaydet. Veri’de x²’yi dene.", "n", [200, 400, 800, 1200]),
      yapT(
        "Islak çamaşırı 400 devirde sık, kalan suyu oku.",
        (s) => s.n == 400 && s.su <= SID.camasir.kl(s) + 1,
        { n: 400 },
        14,
        "ys",
      ),
      yapT("Meydan okuma: ivmeyi 500 g’nin üstüne çıkar.", (s) => SID.camasir.hs(s).a / 9.8 > 500, {
        n: 1400,
        r: 28,
      }),
    ],
    son: "Çamaşırı çemberde tutan, tambur duvarının merkeze doğru itmesidir. Delikteki suya bu kuvvet uygulanamaz; su teğet doğrultuda çıkar gider. İvme devrin karesiyle artar. (Kalan su oranı gösterim amaçlı yaklaşık bir modeldir.)",
    fm: "a = 4π²·f²·r",
    an: [
      ["600 devirden 1200 devire çıkınca ivme kaç katına çıkar?", ["4", "2", "8", "1,4"], "f² ile artar."],
      [
        "Kan tahlilinde santrifüj hücreleri nasıl ayırır?",
        [
          "Yoğun hücreler dibe toplanır, çünkü onları çembersel yörüngede tutacak kuvvet yetmez",
          "Hücreleri mıknatısla çeker",
          "Kanı ısıtır",
          "Hücreleri parçalar",
        ],
        "Yoğun olan dışa, dibe çöker.",
      ],
    ],
    gun: "Salata kurutucu, süt separatörü ve lunaparktaki “dönen duvar” aynı ilkeyle çalışır.",
  })

  u = "Elektrik ve manyetizma"
  SIM("filtre", {
    g,
    u,
    k: "FİZ.11.2.1, 11.2.2",
    ad: "Fabrika bacasını temizle",
    bg: "ocak",
    bag: "Çimento fabrikasının bacasından gri duman çıkıyor. Elektrostatik filtre takınca toz bacada kalıyor, gökyüzü maviye dönüyor. Toza yük ver, levhaların arasından geçir.",
    soru: "Elektrik alanda yüklü tanecik neden sapar?",
    tah: [
      "Levhalar arası gerilim iki katına çıkarsa alan ne olur?",
      ["İki katına çıkar", "Yarıya iner", "Dört katına çıkar", "Değişmez"],
      "E = V/d.",
    ],
    v: () => ({ V: 20, d: 20, q: 4, v: 2, p: [], c: 0, k: 0, z: 0 }),
    ui: [
      ["s", "V", "Levhalar arası gerilim", 0, 60, 5, "kV"],
      ["s", "d", "Levha aralığı", 10, 40, 5, "cm"],
      ["s", "q", "Toz taneciğinin yükü", 0, 10, 1, "br"],
      ["s", "v", "Dumanın hızı", 1, 5, 0.5, "m/s"],
    ],
    EE: (s) => s.V / (s.d / 100),
    ver(s) {
      const a = this.EE(s) * s.q * 0.012,
        t = 4 / s.v,
        y = 0.5 * a * t * t
      return clamp((y / (s.d / 100)) * 100, 0, 100)
    },
    ch: (s) => {
      s.c = 0
      s.k = 0
    },
    ol: {
      V: ["Gerilim", "kV", (s) => s.V, 0],
      E: ["Elektrik alan", "kV/m", (s) => SID.filtre.EE(s), 0],
      y: ["Tutulan toz", "%", (s) => SID.filtre.ver(s), 0],
    },
    gr: ["E", "y"],
    step(s, dt) {
      s.z += dt
      while (s.z > 0.035) {
        s.z -= 0.035
        s.p.push({ x: 300 + (rnd() - 0.5) * (s.d * 7 - 14), y: GY - 20, vx: 0, y0: rnd() })
      }
      const a = this.EE(s) * s.q * 0.012
      for (const p of s.p) {
        if (p.y < GY - 60 && p.y > 110 && !p.t) p.vx += a * dt * 70 * s.v * s.v * 0.33 * 0.9
        p.x += p.vx * dt * (p.t ? 0 : 1) * 2.2
        p.y -= p.t ? 0 : s.v * 62 * dt
        const w = s.d * 3.5 - 3
        if (!p.t && p.x > 300 + w && p.y > 110) {
          p.x = 300 + w
          p.t = 0.01
          s.k++
        }
        if (p.t) p.t += dt
        if (p.y < BT - 40) {
          p.o = 1
          s.c++
        }
        if (p.t > 3) p.o = 1
      }
      s.p = s.p.filter((p) => !p.o)
    },
    draw(s) {
      const w = s.d * 3.5,
        x = 300
      R(x - w - 34, 90, 2 * w + 68, GY - 80, "#9a8a7a", 4)
      R(x - w - 14, 90, 2 * w + 28, GY - 80, "#e9e4da")
      R(x - w - 14, 110, 12, GY - 170, K.mav, 3)
      R(x + w + 2, 110, 12, GY - 170, K.kir, 3)
      T("−", x - w - 26, 250, { a: "center", b: 1, s: 26, c: "#fff" })
      T("+", x + w + 25, 250, { a: "center", b: 1, s: 26, c: "#fff" })
      for (let i = 0; i < 6; i++)
        if (s.V) ok(x + w - 4, 140 + i * 42, x - w + 6, 140 + i * 42, alfa("#8b3fc4", 0.2 + s.V / 90), 2)
      const y = this.ver(s)
      for (const p of s.p) C(p.x, p.y, 4, "#5b5048")
      for (let i = 0; i < 10; i++) {
        const f = (zaman * 0.14 + i / 10) % 1
        C(
          x + sin(i * 2 + f * 5) * (20 + f * 60),
          84 - f * (84 - BT + 40),
          14 + f * 40,
          alfa("#4a4038", (1 - y / 100) * 0.55 * (1 - f)),
        )
      }
      kart(600, 50, 260, 150, [
        ["Elektrik alan", N(this.EE(s), 0) + " kV/m", K.mor],
        ["Tutulan toz", "%" + N(y, 0), y > 95 ? K.yes : K.kir],
      ])
      T("Eksi yüklü toz, artı levhaya çekilir.", 600, 232, { s: 15 })
      T("Levhalar silkelenir, toz torbada birikir.", 600, 256, { s: 15 })
      E(
        y > 95 ? "Bacadan temiz hava çıkıyor" : "Duman hâlâ kirli",
        730,
        300,
        y > 95 ? "#0f8f5a" : "#e8412a",
        "#fff",
        18,
      )
    },
    gor: [
      yapT("Gerilimi sıfırla: duman nasıl?", (s) => s.V == 0, { V: 0 }, 2),
      olcT("Dört farklı gerilimde tutulan tozu kaydet.", "V", [10, 20, 30, 40]),
      yapT(
        "Meydan okuma: 4 m/s hızla akan dumanın %95’inden çoğunu tut.",
        (s) => s.v == 4 && SID.filtre.ver(s) > 95,
        { v: 4, V: 60, d: 10, q: 10 },
      ),
    ],
    son: "Paralel levhalar arasında düzgün bir elektrik alan oluşur. Yüklü taneciğe sabit kuvvet etki eder, tanecik yatay atış gibi sapar ve levhaya yapışır. Alan ve yük büyüdükçe, duman yavaşladıkça daha çok toz tutulur.",
    fm: "F = q·E,  E = V/d",
    an: [
      [
        "Yüksüz toz bu filtrede tutulabilir mi?",
        ["Hayır, önce yüklenmesi gerekir", "Evet", "Yalnızca büyükse", "Yalnızca sıcaksa"],
        "F = qE = 0.",
      ],
      [
        "Mürekkep püskürtmeli yazıcıda damla yere değil harfin yerine nasıl düşer?",
        ["Yüklü damla, levhalar arasındaki alanla saptırılır", "Kâğıt çeker", "Rüzgârla", "Mıknatısla"],
        "Aynı ilke.",
      ],
    ],
    gun: "Araba boyahaneleri de boyayı yükleyip kaportaya çeker; boya israfı büyük ölçüde azalır.",
  })

  SIM("hoparlor", {
    g,
    u,
    k: "FİZ.11.2.8",
    ad: "Hoparlör: elektrikten sese",
    bg: "koyu",
    bag: "Kulaklığının içinde bir mıknatıs, bir bobin ve bir kâğıt var. Telefonun gönderdiği akım bobini saniyede yüzlerce kez ileri geri itiyor. Düğmeyi çevir, sesi hem gör hem duy.",
    soru: "Sesin inceliğini ve şiddetini akımın hangi özellikleri belirler?",
    tah: [
      "Akımın frekansı artırılırsa ses nasıl değişir?",
      ["İncelir (tizleşir)", "Kalınlaşır", "Yükselir ama incelmez", "Kesilir"],
      "Diyafram aynı frekansta titreşir.",
    ],
    v: () => ({ i: 0.5, f: 220, B: 0.8, t: 0, s: 0 }),
    ui: [
      ["b", "du", "Sesi duy / kes"],
      ["s", "i", "Akımın genliği", 0, 2, 0.1, "A"],
      ["s", "f", "Frekans", 60, 1000, 20, "Hz"],
      ["s", "B", "Mıknatıs alanı", 0.2, 1.5, 0.1, "T"],
    ],
    act: {
      du: (s) => {
        s.s = !s.s
        if (!s.s) siren(0)
      },
    },
    FF: (s) => s.B * s.i * 6,
    ol: {
      i: ["Akım genliği", "A", (s) => s.i, 1],
      B: ["Alan", "T", (s) => s.B, 1],
      F: ["En büyük kuvvet", "N", (s) => SID.hoparlor.FF(s)],
      f: ["Frekans", "Hz", (s) => s.f, 0],
    },
    gr: ["i", "F"],
    step(s, dt) {
      s.t += dt
      if (s.s) siren(s.f, min(1, this.FF(s) / 8))
    },
    draw(s) {
      const w = (s.f / 60) * 3,
        F = this.FF(s),
        d = sin(s.t * w) * min(26, F * 3.4),
        x = 230,
        y = 240
      R(x - 120, y - 110, 60, 220, "#3a4256", 8)
      R(x - 120, y - 110, 150, 30, "#3a4256", 6)
      R(x - 120, y + 80, 150, 30, "#3a4256", 6)
      R(x - 62, y - 32, 96, 64, K.kir, 4)
      T("N", x - 14, y, { a: "center", b: 1, s: 26 })
      T("S", x - 40, y - 95, { a: "center", b: 1 })
      T("S", x - 40, y + 96, { a: "center", b: 1 })
      for (let i = 0; i < 6; i++) {
        R(x - 34 + d + i * 11, y - 56, 8, 14, "#e08a4a", 2)
        R(x - 34 + d + i * 11, y + 42, 8, 14, "#e08a4a", 2)
      }
      Pg(
        [
          [x + 36 + d, y - 50],
          [x + 130 + d * 0.9, y - 140],
          [x + 138 + d * 0.9, y - 140],
          [x + 44 + d, y - 44],
          [x + 44 + d, y + 44],
          [x + 138 + d * 0.9, y + 140],
          [x + 130 + d * 0.9, y + 140],
          [x + 36 + d, y + 50],
        ],
        "#5b657d",
      )
      C(x + 48 + d, y, 34, "#8a94a3")
      for (let k = 0; k < 14; k++) {
        const r = (zaman * 170 + k * (17000 / s.f)) % 430
        X.strokeStyle = alfa("#6fd3ff", (1 - r / 430) * min(0.9, F / 5))
        X.lineWidth = 5
        X.beginPath()
        X.arc(x + 110, y, 60 + r, -0.55, 0.55)
        X.stroke()
      }
      const Fx = cos(s.t * w) * 0 + sin(s.t * w) * F * 9
      ok(x - 4, y + 150, x - 4 + Fx, y + 150, K.sar, 7)
      T("bobine etki eden kuvvet", x - 4, y + 176, { a: "center", s: 14 })
      const p = []
      for (let i = 0; i <= 300; i += 2) p.push([(i / 300) * 0.03, s.i * sin((i / 300) * 0.03 * s.f * TAU)])
      plot(560, 40, 310, 190, [{ p, c: K.tur }], { xl: "süre (s)", yl: "akım (A)", x1: 0.03, y0: -2, y1: 2 })
      kart(560, 250, 310, 120, [["En büyük kuvvet", N(F) + " N", K.kir]])
      E("Hareket yavaşlatılarak gösteriliyor", 715, 400, "#ffd24a")
    },
    gor: [
      yapT("Sesi aç ve frekansı 440 Hz’e (la notası) getir.", (s) => s.f == 440, { f: 440 }),
      olcT("Dört farklı akım genliğinde kuvveti kaydet.", "i", [0.5, 1, 1.5, 2]),
      yapT(
        "Meydan okuma: mıknatısı zayıf (0,4 T) hoparlörden 4 N’tan büyük kuvvet al.",
        (s) => abs(s.B - 0.4) < 0.001 && SID.hoparlor.FF(s) > 4,
        { B: 0.4, i: 1.8 },
      ),
    ],
    son: "Bobinden geçen değişken akım, manyetik alanda yönü sürekli değişen bir kuvvet doğurur. Diyafram akımın frekansında titreşir; frekans sesin inceliğini, akımın genliği şiddetini belirler. Mikrofon aynı düzeneğin tersine çalışmasıdır.",
    fm: "F = B · i · l",
    an: [
      [
        "Hoparlöre pil (doğru akım) bağlanırsa ne duyulur?",
        ["Yalnızca bağlarken ve ayırırken “tık”", "Sürekli tiz ses", "Sürekli bas ses", "Müzik"],
        "Kuvvet sabit kalır, titreşim olmaz.",
      ],
      [
        "Kulaklık mikrofon girişine takılırsa çok hafif de olsa ses alabilir. Neden?",
        [
          "Ses bobini hareket ettirir, indüksiyonla gerilim oluşur",
          "Kulaklıkta gizli mikrofon vardır",
          "Kablo sesi iletir",
          "Mıknatıs sesi saklar",
        ],
        "Enerji dönüşümü iki yönlüdür.",
      ],
    ],
    gun: "Telefonun titreşim motoru ve sabit diskin okuma kolu aynı kuvvetle hareket eder.",
  })

  SIM("kablosuz", {
    g,
    u,
    k: "FİZ.11.2.10, 11.2.11",
    ad: "Kablosuz şarj ve indüksiyon ocağı",
    bg: "ev",
    bag: "Telefonu masaya bırakıyorsun, şarj oluyor; arada kablo yok. Mutfaktaki indüksiyon ocağında tencere kaynıyor, ocağın camı ılık. İkisi aynı buluşun iki yüzü.",
    soru: "Enerji, arada tel yokken bir bobinden ötekine nasıl geçer?",
    tah: [
      "İndüksiyon ocağında cam tencere neden ısınmaz?",
      [
        "Cam iletken olmadığı için içinde akım oluşmaz",
        "Cam çok kalın olduğu için",
        "Cam ısıyı geri yansıttığı için",
        "Ocak camı tanıdığı için",
      ],
      "Isınma, tabandaki indüksiyon akımından gelir.",
    ],
    v: () => ({ m: "t", f: 120, d: 5, x: 0, N: 20, t: 0 }),
    ui: [
      [
        "c",
        "m",
        "Cihaz",
        [
          ["t", "Telefon şarjı"],
          ["o", "Ocak + çelik tencere"],
          ["c", "Ocak + cam tencere"],
          ["a", "Alıcı yok, pil var (DC)"],
        ],
      ],
      ["s", "f", "Akımın frekansı", 0, 200, 10, "kHz"],
      ["s", "d", "Aradaki uzaklık", 2, 40, 1, "mm"],
      ["s", "x", "Kayma (merkezden)", 0, 40, 2, "mm"],
      ["s", "N", "Alıcı sarım sayısı", 5, 40, 5, ""],
    ],
    hs(s) {
      if (s.m == "c" || s.m == "a") return { e: 0, P: 0 }
      const k = exp(-s.d / 14) * exp(-((s.x / 22) ** 2)),
        n = s.m == "t" ? s.N : 1,
        e = 0.0075 * s.f * n * k * (s.m == "t" ? 1 : 9),
        P = s.m == "t" ? min(15, (e * e) / 22) : min(2000, e ** 2 * 32)
      return { e, P, k }
    },
    ol: {
      f: ["Frekans", "kHz", (s) => s.f, 0],
      d: ["Uzaklık", "mm", (s) => s.d, 0],
      x: ["Kayma", "mm", (s) => s.x, 0],
      e: ["İndüklenen gerilim", "V", (s) => SID.kablosuz.hs(s).e],
      P: ["Aktarılan güç", "W", (s) => SID.kablosuz.hs(s).P, 1],
    },
    gr: ["f", "e"],
    step(s, dt) {
      s.t += dt
    },
    draw(s) {
      R(BL, GY - 40, BR - BL, BB - GY + 40, gr(0, GY - 40, 0, BB, "#e9ecef", "#b9c1cb"))
      const x = 300,
        y = GY - 60,
        h = this.hs(s),
        a = s.m == "a" ? 1 : sin(s.t * 7),
        vr = s.f > 0 || s.m == "a"
      R(x - 150, y, 300, 26, "#1b1e24", 10)
      for (let i = 0; i < 6; i++) {
        R(x - 120 + i * 18, y + 7, 11, 11, "#e08a4a", 5)
        R(x + 18 + i * 18, y + 7, 11, 11, "#e08a4a", 5)
      }
      const top = y - 12 - s.d * 2.6,
        dx = s.x * 2.6
      if (vr)
        for (let i = 1; i < 6; i++) {
          X.strokeStyle = alfa(a > 0 ? "#1f4fe0" : "#e8412a", 0.16 + 0.5 * abs(a) * (s.f / 200 + 0.2))
          X.lineWidth = 3
          for (const e of [-1, 1]) {
            X.beginPath()
            X.ellipse(x + e * 62, y + 10, 16 + i * 17, 22 + i * 26, 0, PI, TAU)
            X.stroke()
          }
        }
      if (s.m == "t") {
        R(x - 120 + dx, top - 22, 240, 24, "#26305a", 9)
        R(x - 112 + dx, top - 26, 224, 6, "#8fc4e8", 3)
        const n = round(s.N / 4)
        for (let i = 0; i < n; i++) {
          R(x - 20 - i * 9 + dx, top - 14, 6, 9, "#ffb36a", 2)
          R(x + 14 + i * 9 + dx, top - 14, 6, 9, "#ffb36a", 2)
        }
        R(x - 40 + dx, top - 96, 80, 44, "#fff", 8)
        R(x - 32 + dx, top - 86, 64 * clamp(h.P / 15, 0, 1), 24, h.P > 5 ? K.yes : K.sar, 4)
        R(x + 40 + dx, top - 82, 6, 16, "#fff", 2)
      } else if (s.m == "o" || s.m == "c") {
        const c = s.m == "o"
        R(
          x - 130 + dx,
          top - 120,
          260,
          122,
          c ? gr(x - 130, 0, x + 130, 0, "#8a94a3", "#f0f3f6", "#77818f") : "#bfe3ff66",
          10,
        )
        R(x - 150 + dx, top - 96, 24, 12, "#1b1e24", 4)
        R(x + 126 + dx, top - 96, 24, 12, "#1b1e24", 4)
        R(x - 130 + dx, top - 8, 260, 10, c ? isil(clamp(h.P / 1700, 0, 0.9)) : "#bfe3ff99", 3)
        if (c && h.P > 300)
          for (let i = 0; i < 8; i++) {
            const f = (zaman * 0.4 + i / 8) % 1
            C(x - 90 + i * 25 + dx, top - 126 - f * 90, 8 + f * 16, alfa("#ffffff", 0.7 * (1 - f)))
          }
      } else {
        ampul(x, top - 20, 0, 24)
      }
      kart(590, 60, 280, 150, [
        ["İndüklenen gerilim", N(h.e) + " V", K.mor],
        ["Aktarılan güç", N(h.P, h.P < 100 ? 1 : 0) + " W", h.P > 5 ? K.yes : K.kir],
      ])
      E(
        s.m == "a"
          ? "Sabit akım: alan var, değişim yok"
          : s.m == "c"
            ? "Camda akım oluşmaz"
            : s.f == 0
              ? "Frekans sıfır: akı değişmiyor"
              : h.P > 5
                ? "Enerji aktarılıyor"
                : "Bağlantı zayıf: hizala ya da yaklaştır",
        300,
        BT + 30,
        h.P > 5 ? "#0f8f5a" : "#e8412a",
        "#fff",
        18,
      )
    },
    gor: [
      yapT("Pil (DC) ile dene: gerilim oluşuyor mu?", (s) => s.m == "a", { m: "a" }),
      olcT("Telefonda dört farklı frekansta gerilimi kaydet.", "f", [50, 100, 150, 200]).with(2, () => {
        ayar("m", "t")
        for (const f of [50, 100, 150, 200]) {
          ayar("f", f)
          kaydet()
        }
      }),
      olcT("Telefonu kaydır: üç farklı kaymada gücü kaydet.", "x", [0, 16, 32]),
      yapT(
        "Meydan okuma: 8 mm’lik kılıf varken (d ≥ 13 mm) telefona 10 W’tan çok aktar.",
        (s) => s.m == "t" && s.d >= 13 && SID.kablosuz.hs(s).P > 10,
        { m: "t", d: 13, x: 0, f: 200, N: 40 },
      ),
    ],
    son: "Verici bobindeki değişken akım değişken akı, o da alıcıda gerilim oluşturur. Frekans, sarım sayısı ve hizalama arttıkça gerilim büyür. Ocakta alıcı, tencerenin iletken tabanıdır ve kendi içinde ısınır. (Güç değerleri yaklaşık modeldir.)",
    fm: "ε = −N · ΔΦ/Δt",
    an: [
      [
        "Kablosuz şarjda telefonun ısınması enerji açısından ne anlatır?",
        [
          "Aktarılan enerjinin bir bölümü ısıya dönüşür, verim kablodan düşüktür",
          "Şarj hızlıdır",
          "Batarya bozuktur",
          "Akı sıfırdır",
        ],
        "Hizalama bozuldukça kayıp artar.",
      ],
      [
        "Temassız banka kartının pili yoktur. Çip enerjisini nereden alır?",
        [
          "Okuyucunun değişken alanının kart içindeki bobinde oluşturduğu gerilimden",
          "Güneş ışığından",
          "Elin ısısından",
          "Kartın mıknatısından",
        ],
        "Kart, küçük bir alıcı bobindir.",
      ],
    ],
    gun: "Elektrikli diş fırçası, HGS etiketi ve İstanbulkart aynı ilkeyle çalışır.",
  })

  u = "Optik"
  SIM("aciayna", {
    g,
    u,
    k: "FİZ.11.3.2",
    ad: "Kuaför aynası: kaç tane sen var?",
    bg: "koyu",
    bag: "Kuaförde iki aynanın arasında oturunca sonsuza kadar uzanan bir sen dizisi görüyorsun. Aynaları kapı gibi aç kapa: kaç görüntü oluştuğunu bir kuralla öngörebilir misin?",
    soru: "Aralarında açı olan iki aynada kaç görüntü oluşur?",
    tah: [
      "Aralarında 90° açı olan iki düzlem ayna kaç görüntü verir?",
      ["3", "2", "4", "Sonsuz"],
      "360/90 − 1 = 3.",
    ],
    v: () => ({ q: 72, p: 0.5 }),
    ui: [
      ["s", "q", "Aynalar arasındaki açı", 30, 180, 1, "°"],
      ["s", "p", "Cismin konumu", 0.15, 0.85, 0.05, ""],
    ],
    gl(s) {
      const q = rad(s.q),
        a = q * s.p,
        L_ = []
      const seen = []
      const ek = (t) => {
        t = ((t % TAU) + TAU) % TAU
        if (
          abs(t - a) < 0.02 ||
          abs(t - a - TAU) < 0.02 ||
          seen.some((b) => min(abs(b - t), TAU - abs(b - t)) < 0.02)
        )
          return false
        seen.push(t)
        return true
      }
      for (const s0 of [0, 1]) {
        let t = a,
          w = s0
        for (let i = 0; i < 12; i++) {
          const onde = w ? (((q - t) % TAU) + TAU) % TAU < PI : ((t % TAU) + TAU) % TAU < PI
          if (!onde && i) break
          t = w ? 2 * q - t : -t
          if (!ek(t)) break
          w = 1 - w
        }
      }
      return seen
    },
    ol: {
      q: ["Açı", "°", (s) => s.q, 0],
      n: ["Görüntü sayısı", "", (s) => SID.aciayna.gl(s).length, 0],
      k: ["360/açı", "", (s) => 360 / s.q],
    },
    gr: ["k", "n"],
    draw(s) {
      const cx = 450,
        cy = 270,
        r = 215,
        q = rad(s.q),
        o = -PI / 2 - q / 2
      X.strokeStyle = "#ffffff22"
      X.lineWidth = 1.5
      X.beginPath()
      X.arc(cx, cy, r * 0.62, 0, TAU)
      X.stroke()
      for (const t of [0, q]) {
        L(
          [
            [cx, cy],
            [cx + cos(o + t) * r, cy + sin(o + t) * r],
          ],
          "#dff1ff",
          9,
        )
        L(
          [
            [cx, cy],
            [cx + cos(o + t) * r, cy + sin(o + t) * r],
          ],
          "#8fb6e0",
          3,
        )
      }
      const ci = (t, al) => {
        const x = cx + cos(o + t) * r * 0.62,
          y = cy + sin(o + t) * r * 0.62
        X.globalAlpha = al
        C(x, y, 24, "#f2bf96")
        X.fillStyle = "#3a2418"
        X.beginPath()
        X.arc(x, y - 3, 25, PI, TAU)
        X.fill()
        C(x - 8, y + 2, 3, K.ink)
        C(x + 8, y + 2, 3, K.ink)
        X.strokeStyle = K.ink
        X.lineWidth = 2.5
        X.beginPath()
        X.arc(x, y + 6, 9, 0.2, PI - 0.2)
        X.stroke()
        R(x - 20, y + 24, 40, 16, al == 1 ? K.kir : "#8a94c8", 6)
        X.globalAlpha = 1
      }
      const G = this.gl(s)
      for (const t of G) ci(t, 0.5)
      ci(q * s.p, 1)
      E("sen", cx + cos(o + q * s.p) * r * 0.62, cy + sin(o + q * s.p) * r * 0.62 - 44, "#ffd24a")
      E(s.q + "°", cx, cy + 30)
      kart(40, 40, 220, 150, [
        ["Görüntü sayısı", G.length + "", K.kir],
        ["360/açı − 1", N(360 / s.q - 1), K.mav],
      ])
    },
    gor: [
      yapT("Aynaları 90° yap ve say.", (s) => s.q == 90, { q: 90 }),
      [
        "360’ı tam bölen dört farklı açıda kaydet.",
        (s, Q) => new Set(Q.filter((r) => 360 % r.q == 0).map((r) => r.q)).size >= 4,
        (s) => {
          for (const q of [40, 60, 90, 120]) {
            ayar("q", q)
            kaydet()
          }
        },
      ],
      yapT("Meydan okuma: tam 7 görüntü oluştur.", (s) => SID.aciayna.gl(s).length == 7, { q: 45 }),
    ],
    son: "İki ayna arasındaki açı küçüldükçe görüntü sayısı artar. 360° açıya tam bölünüyorsa sayı (360/açı) − 1’dir. Aynalar paralelleşince sayı sonsuza gider; ama her yansımada ışık biraz azaldığı için görüntüler kararır.",
    fm: "n = 360°/θ − 1",
    an: [
      [
        "Kaleydoskopta (çiçek dürbünü) aynalar 60° ise her parça kaç kez görülür?",
        ["6", "5", "3", "12"],
        "5 görüntü + kendisi.",
      ],
      [
        "Paralel iki aynada uzaktaki görüntüler neden soluktur?",
        [
          "Her yansımada ışığın bir bölümü soğurulduğu için",
          "Uzakta oldukları için küçüldüğünden",
          "Aynalar kirli olduğu için",
          "Işık yavaşladığı için",
        ],
        "Soluklaşma yansıma kaybındandır.",
      ],
    ],
    gun: "Bisiklet reflektörünün içi birbirine dik küçük aynalardır; ışığı geldiği yöne geri gönderir.",
  })

  SIM("gozluk", {
    g,
    u,
    k: "FİZ.11.3.9, 11.3.10",
    ad: "Göz muayenesi",
    bg: "salon",
    bag: "Tahtadaki yazı bulanık ama elindeki kitap net. Deden ise tam tersi. Göz doktorunun koltuğuna geç, retinadaki noktayı keskinleştiren camı bul. −2,50 ne demekmiş, öğren.",
    soru: "Miyop ve hipermetrop göze neden farklı mercekler takılır?",
    tah: [
      "Uzağı göremeyen (miyop) göze hangi mercek takılır?",
      ["Kalın kenarlı (ıraksak)", "İnce kenarlı (yakınsak)", "Düz cam", "Silindirik"],
      "Görüntü retinanın önünde oluşur; ışınları önce biraz dağıtmak gerekir.",
    ],
    v: () => ({ k: "m", ku: -2.5, D: 0, u: 0 }),
    ui: [
      [
        "c",
        "k",
        "Hasta",
        [
          ["m", "Miyop (−2,5)"],
          ["h", "Hipermetrop (+3)"],
          ["y", "Miyop (−5)"],
          ["n", "Kusursuz göz"],
        ],
      ],
      ["s", "D", "Gözlük camı", -7, 7, 0.25, "D"],
    ],
    kz: { m: -2.5, h: 3, y: -5, n: 0 },
    ht: (s) => s.D - SID.gozluk.kz[s.k],
    ol: {
      D: ["Camın gücü", "D", (s) => s.D],
      f: ["Odak uzaklığı", "cm", (s) => (s.D ? 100 / s.D : null), 0],
      h: ["Kalan kusur", "D", (s) => SID.gozluk.ht(s)],
    },
    gr: ["D", "h"],
    draw(s) {
      const h = this.ht(s),
        cx = 560,
        cy = 250,
        r = 120
      R(BL, BT, BR - BL, BB - BT, "#0d1233c8")
      C(cx, cy, r, "#fff4ec", "#e0b8a0", 5)
      X.save()
      X.beginPath()
      X.arc(cx, cy, r - 3, 0, TAU)
      X.clip()
      R(cx + r - 24, cy - r, 26, 2 * r, "#c0392b")
      X.restore()
      C(cx - r + 4, cy, 46, "#cfeaff88")
      X.fillStyle = "#8fc4e8cc"
      X.beginPath()
      X.ellipse(cx - r + 42, cy, 16, 46, 0, 0, TAU)
      X.fill()
      const xr = cx + r - 24,
        xf = xr + h * -9
      const xg = 250
      if (s.D) {
        X.fillStyle = "#bfe3ff77"
        X.strokeStyle = "#dff1ff"
        X.lineWidth = 3
        const w = min(26, 6 + abs(s.D) * 3)
        X.beginPath()
        if (s.D > 0) X.ellipse(xg, cy, w, 86, 0, 0, TAU)
        else {
          X.moveTo(xg - w, cy - 86)
          X.lineTo(xg + w, cy - 86)
          X.quadraticCurveTo(xg - w * 0.3, cy, xg + w, cy + 86)
          X.lineTo(xg - w, cy + 86)
          X.quadraticCurveTo(xg + w * 0.3, cy, xg - w, cy - 86)
        }
        X.fill()
        X.stroke()
      }
      for (const y of [-34, -17, 0, 17, 34]) {
        const y2 = y * (1 - s.D * 0.035),
          xl = cx - r + 42
        const e = (cy - (cy + y2)) / (xf - xl)
        L(
          [
            [BL, cy + y],
            [xg, cy + y],
            [xl, cy + y2],
            [min(xr, xf), cy + y2 + e * (min(xr, xf) - xl)],
          ],
          K.sar,
          2.5,
        )
        if (xf < xr)
          L(
            [
              [xf, cy],
              [xr, cy + e * (xr - xf)],
            ],
            K.sar,
            2.5,
          )
      }
      C(xf < xr ? xf : xr, cy, 5, K.kir)
      E(
        abs(h) < 0.13 ? "odak tam retinada" : h < 0 ? "odak retinanın arkasında" : "odak retinanın önünde",
        cx,
        cy + r + 28,
      )
      R(40, 30, 210, 130, "#fff", 8)
      X.save()
      X.beginPath()
      X.rect(40, 30, 210, 130)
      X.clip()
      X.filter = `blur(${min(12, abs(h) * 2.2)}px)`
      T("E", 145, 62, { a: "center", s: 48 / FS, b: 1, c: K.ink })
      T("F Z K", 145, 108, { a: "center", s: 26 / FS, b: 1, c: K.ink })
      T("O L P E D", 145, 140, { a: "center", s: 16 / FS, b: 1, c: K.ink })
      X.restore()
      X.filter = "none"
      E("hastanın gördüğü", 145, 176)
      kart(660, 30, 220, 74, [["Takılan cam", (s.D > 0 ? "+" : "") + N(s.D) + " D", K.mav]])
      if (abs(h) < 0.13) E("Reçete doğru!", 330, GY + 40, "#0f8f5a", "#fff", 20)
    },
    gor: [
      yapT("Miyop hastaya (−2,5) doğru camı bul.", (s) => s.k == "m" && abs(SID.gozluk.ht(s)) < 0.13, {
        k: "m",
        D: -2.5,
      }),
      yapT("Hipermetrop hastayı düzelt.", (s) => s.k == "h" && abs(SID.gozluk.ht(s)) < 0.13, { k: "h", D: 3 }),
      yapT(
        "Meydan okuma: odak uzaklığı −20 cm olan camın hangi hastaya ait olduğunu göster.",
        (s) => s.k == "y" && s.D == -5,
        { k: "y", D: -5 },
      ),
    ],
    son: "Miyop gözde görüntü retinanın önünde oluşur, ıraksak mercek odağı geriye taşır. Hipermetropta tersi geçerlidir, yakınsak mercek kullanılır. Diyoptri, metre cinsinden odak uzaklığının tersidir. (Göz çizimi ölçeksizdir; gerçek muayeneyi göz hekimi yapar.)",
    fm: "D = 1/f (metre)",
    an: [
      [
        "−4 diyoptrilik camın odak uzaklığı kaç cm’dir ve cam hangi türdür?",
        ["25 cm, ıraksak", "25 cm, yakınsak", "4 cm, ıraksak", "400 cm, yakınsak"],
        "1/4 m.",
      ],
      [
        "Issız adada ateş yakmak için hangi arkadaşının gözlüğünü istersin?",
        ["Hipermetrop olanın", "Miyop olanın", "Güneş gözlüklü olanın", "Fark etmez"],
        "Yalnızca yakınsak mercek ışığı toplar.",
      ],
    ],
    gun: "Lazerle göz ameliyatında gözlük takmak yerine korneanın eğriliği değiştirilir.",
  })

  SIM("teleskop", {
    g,
    u,
    k: "FİZ.11.3.10",
    ad: "Galileo gibi bak: teleskop",
    bg: "uzay",
    bag: "1609’da Galileo, iki merceği bir boruya koyup Ay’a baktı ve pürüzsüz sanılan yüzeyde dağlar gördü. Mercekleri sen seç; Ay’ı, Jüpiter’i, Satürn’ü yaklaştır.",
    soru: "Teleskobun büyütmesini hangi mercek belirler?",
    tah: [
      "Büyütmeyi artırmak için ne yapılmalı?",
      [
        "Objektifin odağını uzun, okülerinkini kısa seçmek",
        "İkisini de kısa seçmek",
        "İkisini de uzun seçmek",
        "Objektifi küçültmek",
      ],
      "M = f_ob / f_ok.",
    ],
    v: () => ({ F: 1000, f: 25, D: 100, c: "ay", a: 1080 }),
    ui: [
      [
        "c",
        "c",
        "Hedef",
        [
          ["ay", "Ay"],
          ["jupiter", "Jüpiter"],
          ["saturn", "Satürn"],
          ["mars", "Mars"],
        ],
      ],
      ["s", "F", "Objektif odak uzaklığı", 400, 2000, 100, "mm"],
      ["s", "f", "Oküler odak uzaklığı", 5, 50, 5, "mm"],
      ["s", "D", "Objektif çapı", 40, 250, 10, "mm"],
      ["s", "a", "İki mercek arası", 400, 2060, 5, "mm"],
    ],
    M: (s) => s.F / s.f,
    ol: {
      F: ["Objektif odağı", "mm", (s) => s.F, 0],
      f: ["Oküler odağı", "mm", (s) => s.f, 0],
      M: ["Büyütme", "×", (s) => SID.teleskop.M(s), 0],
      n: ["Netlik hatası", "mm", (s) => abs(s.a - s.F - s.f), 0],
      Mx: ["Yararlı en büyük büyütme", "×", (s) => 2 * s.D, 0],
    },
    gr: ["f", "M"],
    draw(s) {
      const M_ = this.M(s),
        h = abs(s.a - s.F - s.f),
        ac = ({ ay: 31, jupiter: 0.75, saturn: 0.32, mars: 0.3 }[s.c] * M_) / 60
      const cx = 640,
        cy = 220,
        r = 190
      C(cx, cy, r + 12, "#0a0f2e", "#5b688f", 10)
      X.save()
      X.beginPath()
      X.arc(cx, cy, r, 0, TAU)
      X.clip()
      R(cx - r, cy - r, 2 * r, 2 * r, "#04060f")
      yildiz(0.5)
      const w = min(1500, ac * 8.4),
        bl = min(18, h * 0.28 + max(0, M_ / (2 * s.D) - 1) * 7)
      X.filter = bl > 0.4 ? `blur(${bl}px)` : "none"
      X.globalAlpha = clamp((s.D * 1.2) / M_, 0.25, 1)
      if (FO["p_" + s.c]?.complete) X.drawImage(FO["p_" + s.c], cx - w / 2, cy - w / 2, w, w)
      if (s.c == "saturn") {
        X.strokeStyle = "#d8c08acc"
        X.lineWidth = max(1, w * 0.09)
        X.beginPath()
        X.ellipse(cx, cy, w * 0.95, w * 0.26, -0.2, -0.3, PI + 0.3)
        X.stroke()
      }
      X.filter = "none"
      X.globalAlpha = 1
      X.restore()
      E(N(M_, 0) + "× büyütme", cx, cy + r + 34, "#ffd24a", K.ink, 19)
      E(
        h <= 6 ? "Odak net" : "Bulanık: mercek aralığını F + f yap",
        cx,
        BT + 30,
        h <= 6 ? "#0f8f5a" : "#e8412a",
        "#fff",
        17,
      )
      const y = 330,
        q = 330 / 2060,
        x0 = 50
      R(x0, y - s.D * 0.22 - 8, s.a * q, s.D * 0.44 + 16, "#ffffff18", 5)
      X.fillStyle = "#bfe3ff99"
      X.beginPath()
      X.ellipse(x0, y, 6 + (400 / s.F) * 5, s.D * 0.24, 0, 0, TAU)
      X.fill()
      X.beginPath()
      X.ellipse(x0 + s.a * q, y, 3 + (30 / s.f) * 2, 16, 0, 0, TAU)
      X.fill()
      const xf = x0 + s.F * q
      for (const e of [-1, 1]) {
        L(
          [
            [BL, y + e * s.D * 0.2],
            [x0, y + e * s.D * 0.2],
            [xf, y],
          ],
          K.sar,
          2,
        )
        L(
          [
            [xf, y],
            [x0 + s.a * q, y - (e * s.D * 0.2 * (s.a - s.F)) / s.F],
          ],
          K.sar,
          2,
        )
      }
      C(xf, y, 4, K.kir)
      T("objektif", x0, y + s.D * 0.24 + 22, { a: "center", s: 14 })
      T("oküler", x0 + s.a * q, y + 44, { a: "center", s: 14 })
      insan(x0 + s.a * q + 46, y + 110, 130, K.kir, { y: -1 })
    },
    gor: [
      yapT("Ay’ı netleştir (aralık = F + f).", (s) => abs(s.a - s.F - s.f) <= 5, { F: 1000, f: 25, a: 1025 }),
      olcT("Dört farklı okülerde büyütmeyi kaydet. Veri’de 1/x’i dene.", "f", [10, 20, 25, 50]),
      yapT(
        "Meydan okuma: Satürn’ün halkasını en az 150× ve net gör.",
        (s) =>
          s.c == "saturn" && SID.teleskop.M(s) >= 150 && abs(s.a - s.F - s.f) <= 5 && SID.teleskop.M(s) <= 2 * s.D,
        { c: "saturn", F: 1500, f: 10, a: 1510, D: 150 },
      ),
    ],
    son: "Objektif uzaktaki cismin gerçek görüntüsünü odağında oluşturur, oküler bu görüntüye büyüteç gibi bakar. Büyütme odak uzaklıkları oranıdır. Ama ayrıntıyı objektifin çapı belirler: çapın kaldırabileceğinden fazla büyütme yalnızca bulanıklığı büyütür.",
    fm: "M = f_ob / f_ok,  boy = f_ob + f_ok",
    an: [
      [
        "Doğu Anadolu Gözlemevi’nin aynası 4 m. Büyük çapın asıl yararı nedir?",
        [
          "Daha çok ışık toplaması ve ayrıntıyı ayırması",
          "Yalnızca büyütmesi",
          "Hafif olması",
          "Görüntüyü düz çevirmesi",
        ],
        "Sönük cisimler böyle görülür.",
      ],
      [
        "Bu teleskopta görüntü neden terstir?",
        [
          "Objektifin verdiği gerçek görüntü ters olduğu ve oküler onu çevirmediği için",
          "Gökyüzü ters olduğu için",
          "Oküler ters takıldığı için",
          "Göz ters gördüğü için",
        ],
        "Dürbünlerde prizmalarla düzeltilir.",
      ],
    ],
    gun: "Galileo’nun gördüğü Jüpiter’in dört uydusunu bugün sıradan bir dürbünle sen de görebilirsin.",
  })

  SIM("gokkusagi", {
    g,
    u,
    k: "FİZ.11.3.5, 11.3.8",
    ad: "Gökkuşağı avcısı",
    bg: "park",
    bag: "Yağmur dindi, güneş arkanda. Gökkuşağını yakalamak için nereye bakmalısın? Neden öğle vakti hiç görünmüyor? Bir damlanın içine girip ışığın yolunu izle.",
    soru: "Gökkuşağı neden hep yaklaşık 42°’lik bir yay çizer?",
    tah: [
      "Gökkuşağını görmek için Güneş nerede olmalıdır?",
      ["Arkanda ve alçakta", "Tam karşında", "Tepende", "Bulut arkasında"],
      "Işık damladan bize geri döner.",
    ],
    v: () => ({ b: 0.4, h: 20, k: "d" }),
    ui: [
      [
        "c",
        "k",
        "Görünüm",
        [
          ["d", "Damlanın içi"],
          ["m", "Manzara"],
        ],
      ],
      ["s", "b", "Işının damlaya giriş yeri", 0, 0.99, 0.01, ""],
      ["s", "h", "Güneş’in yüksekliği", 0, 60, 2, "°"],
    ],
    sap: (b, n) => {
      const i = asin(b),
        r = asin(b / n)
      return deg(4 * r - 2 * i)
    },
    ol: {
      b: ["Giriş yeri (b/r)", "", (s) => s.b],
      K_: ["Kırmızının dönüş açısı", "°", (s) => SID.gokkusagi.sap(s.b, 1.331), 1],
      M_: ["Morun dönüş açısı", "°", (s) => SID.gokkusagi.sap(s.b, 1.343), 1],
      h: ["Yayın tepesi (ufuktan)", "°", (s) => max(0, 42 - s.h), 0],
    },
    gr: ["b", "K_"],
    draw(s) {
      if (s.k == "d") {
        R(BL, BT, BR - BL, BB - BT, "#0d1233e6")
        setInk("#fff")
        const cx = 430,
          cy = 250,
          r = 170
        C(cx, cy, r, rg(cx - 50, cy - 60, r * 1.5, "#bfe3ff55", "#4fa8ea33"), "#bfe3ff", 3)
        const y0 = -s.b * r,
          x0 = -sqrt(r * r - y0 * y0)
        L(
          [
            [BL, cy + y0],
            [cx + x0, cy + y0],
          ],
          "#fff",
          5,
        )
        const ls = [...Array(16)].map((_, i) => 700 - i * 20)
        for (const l of ls) {
          const n = 1.331 + ((700 - l) / 300) * 0.012 * 3,
            i = asin(s.b),
            q = asin(s.b / n)
          let a = atan2(y0, x0)
          const don = PI - 2 * q
          const P = [[x0, y0]]
          for (let k = 0; k < 2; k++) {
            a += don
            P.push([cos(a) * r, sin(a) * r])
          }
          L(
            P.map((p) => [cx + p[0], cy + p[1]]),
            alfa(renk(l), 0.7),
            2.5,
          )
          const D = PI + 2 * i - 4 * q
          const yo = PI - (4 * q - 2 * i)
          const e = P[2],
            ux = -cos(4 * q - 2 * i),
            uy = sin(4 * q - 2 * i)
          L(
            [
              [cx + e[0], cy + e[1]],
              [cx + e[0] + ux * 420, cy + e[1] + uy * 420],
            ],
            renk(l),
            3,
          )
        }
        const P = plot(
          630,
          30,
          250,
          210,
          [
            { p: [...Array(60)].map((_, i) => [i / 60, this.sap(i / 60, 1.331)]), c: K.kir, n: "kırmızı" },
            { p: [...Array(60)].map((_, i) => [i / 60, this.sap(i / 60, 1.343)]), c: K.mor, n: "mor" },
            { p: [[s.b, this.sap(s.b, 1.331)]], c: K.ink, d: 6 },
          ],
          { xl: "giriş yeri b/r", yl: "dönüş açısı (°)", x1: 1, y1: 46 },
        )
        E("dönüş açısı " + N(this.sap(s.b, 1.331), 1) + "°", 250, 470, "#ffd24a", K.ink, 18)
        T("Renk ayrımı 3 kat büyütüldü", 250, 502, { a: "center", s: 14 })
      } else {
        setInk(K.ink)
        const uf = GY - 80,
          q = 6.4,
          cy = uf + s.h * q,
          cx = 450
        X.save()
        X.beginPath()
        X.rect(BL, BT, BR - BL, uf - BT)
        X.clip()
        for (let l = 400; l <= 700; l += 6) {
          const a = 40.6 + ((l - 400) / 300) * 1.8
          X.strokeStyle = alfa(renk(l), 0.62)
          X.lineWidth = 3.4
          X.beginPath()
          X.arc(cx, cy, a * q * 1.0 + ((l - 550) / 300) * 20, PI, TAU)
          X.stroke()
        }
        X.restore()
        insan(450, GY + 40, 130, K.kir)
        E(
          s.h >= 42
            ? "Güneş çok yüksek: yay ufkun altında kaldı"
            : "Yayın tepesi ufuktan " + N(42 - s.h, 0) + "° yukarıda",
          450,
          BT + 30,
          s.h >= 42 ? "#e8412a" : "#0f8f5a",
          "#fff",
          18,
        )
        T("Güneş arkanda, " + s.h + "° yüksekte", 450, GY + 70, { a: "center", c: "#fff", b: 1 })
      }
    },
    gor: [
      yapT(
        "Işının giriş yerini değiştir: dönüş açısının en büyük olduğu yeri bul.",
        (s) => s.k == "d" && abs(s.b - 0.86) <= 0.02,
        { k: "d", b: 0.86 },
      ),
      olcT("Beş farklı giriş yerinde açıları kaydet.", "b", [0.3, 0.6, 0.8, 0.86, 0.95]),
      yapT("Manzaraya geç, Güneş’i gökkuşağı kayboluncaya kadar yükselt.", (s) => s.k == "m" && s.h >= 42, {
        k: "m",
        h: 44,
      }),
    ],
    son: "Işık damlaya girerken kırılır, arkada yansır, çıkarken yeniden kırılır. Dönüş açısı kırmızıda en çok yaklaşık 42°, morda 40°’dir; ışınlar bu açıların yakınında yığıldığı için orada parlak yay görülür. Güneş 42°’den yüksekse yay ufkun altında kalır.",
    fm: "dönüş açısı = 4r − 2i,  sin i = n·sin r",
    an: [
      [
        "Yayın dış kenarı neden kırmızıdır?",
        [
          "Kırmızı ışık daha büyük açıyla döndüğü için",
          "Kırmızı daha hızlı olduğu için",
          "Kırmızı daha parlak olduğu için",
          "Mor soğurulduğu için",
        ],
        "42° > 40°.",
      ],
      [
        "Uçaktan bakan biri gökkuşağını nasıl görebilir?",
        ["Tam çember olarak", "Hiç göremez", "Düz çizgi olarak", "Ters olarak"],
        "Ufuk alt yarıyı kesmez.",
      ],
    ],
    gun: "Bahçe hortumuyla ince su püskürtüp güneşi arkana alırsan kendi gökkuşağını yaparsın.",
  })

  g = 12
  u = "Çembersel hareket"
  SIM("tork", {
    g,
    u,
    k: "12.1.2, 12.1.3",
    ad: "Sıkışmış bijon ve döner kapı",
    bg: "depo",
    bag: "Lastik patladı, bijon somunu kıpırdamıyor. Usta anahtarın sapına bir boru geçirip kolayca açıyor. Döner kapıyı da menteşeye yakın değil, kenarından itiyorsun.",
    soru: "Aynı kuvvet neden bazen döndürür, bazen döndüremez?",
    tah: [
      "Kuvvet anahtarın sapına paralel uygulanırsa tork ne olur?",
      ["Sıfır", "En büyük", "Yarısı", "Değişmez"],
      "Kuvvetin dik bileşeni yoktur.",
    ],
    v: () => ({ F: 200, d: 25, q: 90, k: 100, p: 0 }),
    ui: [
      ["s", "F", "Kuvvet", 50, 600, 10, "N"],
      ["s", "d", "Kol uzunluğu", 10, 80, 5, "cm"],
      ["s", "q", "Kuvvetin kolla açısı", 0, 90, 5, "°"],
      ["s", "k", "Somunu açan tork", 40, 250, 10, "N·m"],
    ],
    to: (s) => ((s.F * s.d) / 100) * sin(rad(s.q)),
    ol: {
      F: ["Kuvvet", "N", (s) => s.F, 0],
      d: ["Kol", "cm", (s) => s.d, 0],
      q: ["Açı", "°", (s) => s.q, 0],
      t: ["Tork", "N·m", (s) => SID.tork.to(s), 1],
    },
    gr: ["d", "t"],
    step(s, dt) {
      if (this.to(s) >= s.k) s.p += dt * min(3, (this.to(s) / s.k - 1) * 4 + 0.5)
    },
    draw(s) {
      const cx = 220,
        cy = 250
      C(cx, cy, 130, "#26282c")
      C(cx, cy, 92, "#c8ccd4")
      for (let i = 0; i < 5; i++) {
        const a = (i * TAU) / 5 - PI / 2
        C(cx + cos(a) * 46, cy + sin(a) * 46, 11, "#8a94a3")
      }
      C(cx, cy, 20, "#77818f")
      const sx = cx,
        sy = cy - 46,
        a = -0.12 + s.p * 0.4
      dondur(sx, sy, a, () => {
        const l = s.d * 6
        R(0, -10, l, 20, gr(0, -10, 0, 10, "#eef1f5", "#8a94a3"), 8)
        if (s.d > 40) R(l * 0.4, -14, l * 0.6, 28, "#f0b414", 6)
        Pg(
          [...Array(6)].map((_, i) => [cos((i * PI) / 3) * 20, sin((i * PI) / 3) * 20]),
          "#5b657d",
        )
        const q = rad(s.q),
          f = 30 + s.F * 0.2
        ok(l, 0, l + cos(q) * f, sin(q) * f, K.kir, 9, "F")
        if (s.q < 90 && s.q > 0) ok(l, 0, l, sin(q) * f, K.yes, 5)
        X.setTransform(X.getTransform())
      })
      kart(620, 40, 250, 150, [
        ["Uyguladığın tork", N(this.to(s), 0) + " N·m", K.kir],
        ["Somunun direnci", s.k + " N·m", K.ink],
      ])
      E(
        this.to(s) >= s.k ? "Somun açılıyor" : "Kıpırdamıyor",
        450,
        BT + 30,
        this.to(s) >= s.k ? "#0f8f5a" : "#e8412a",
        "#fff",
        20,
      )
      T("Kırmızı: kuvvet, yeşil: döndüren dik bileşen", 330, GY + 50, { s: 15, a: "center" })
    },
    gor: [
      yapT("Somunu aç.", (s) => s.p > 0.3, { d: 60 }, 2),
      olcT("Dört farklı kol uzunluğunda torku kaydet.", "d", [20, 40, 60, 80]),
      olcT("Dört farklı açıda kaydet.", "q", [15, 30, 60, 90]),
      yapT(
        "Meydan okuma: 250 N·m’lik somunu en çok 320 N ile aç.",
        (s) => s.k == 250 && s.F <= 320 && SID.tork.to(s) >= 250,
        { k: 250, F: 320, d: 80, q: 90 },
      ),
    ],
    son: "Döndürme etkisi (tork) kuvvete, dönme eksenine uzaklığa ve açıya bağlıdır. Kol uzadıkça aynı kuvvet daha çok döndürür. Dönmeye başlayan cismin açısal ivmesi ise eylemsizlik momentiyle ters orantılıdır.",
    fm: "τ = F·d·sinθ,  τ = I·α",
    an: [
      [
        "Kapı kolunun menteşeden uzağa konmasının nedeni nedir?",
        [
          "Aynı torku küçük kuvvetle elde etmek",
          "Güzel görünmesi",
          "Kapının ağırlığını azaltmak",
          "Sürtünmeyi yok etmek",
        ],
        "Kol uzunluğu büyüktür.",
      ],
      [
        "Torkmetre bijonu neden belirli bir değerde “tık” der?",
        [
          "Fazla sıkılıp cıvatanın kopmasını önlemek için",
          "Kuvveti artırmak için",
          "Süreyi ölçmek için",
          "Ses çıkarmak için",
        ],
        "Üreticinin verdiği tork değeri aşılmamalıdır.",
      ],
    ],
    gun: "Bisiklet pedalı, kaldıraç, vana ve tornavida sapı torkla çalışır.",
  })

  SIM("gps", {
    g,
    u,
    k: "12.1.4, 12.1.5",
    ad: "Uydular hangi yükseklikte?",
    bg: "uzay",
    bag: "Navigasyonun 20 200 km’den, televizyon yayının 35 786 km’den, Uluslararası Uzay İstasyonu 400 km’den dönüyor. Mühendisler bu yükseklikleri rastgele seçmedi.",
    soru: "Yörünge yüksekliği dolanma süresini nasıl belirler?",
    tah: [
      "Uydu yükseldikçe yörünge hızı nasıl değişir?",
      ["Azalır", "Artar", "Değişmez", "Önce artar"],
      "v = √(GM/r).",
    ],
    v: () => ({ h: 400, p: 0 }),
    ui: [
      ["s", "h", "Yörünge yüksekliği", 200, 40000, 100, "km"],
      ["b", "iss", "Uzay istasyonu"],
      ["b", "gp", "GPS"],
      ["b", "ts", "TÜRKSAT"],
    ],
    act: { iss: (s) => (s.h = 400), gp: (s) => (s.h = 20200), ts: (s) => (s.h = 35800) },
    v0: (s) => sqrt(3.986e14 / ((6371 + s.h) * 1000)),
    Tt: (s) => (TAU * (6371 + s.h) * 1000) / SID.gps.v0(s),
    ol: {
      r: ["Yörünge yarıçapı", "×10³ km", (s) => (6371 + s.h) / 1000, 2],
      v: ["Hız", "km/s", (s) => SID.gps.v0(s) / 1000, 2],
      T: ["Dolanma süresi", "saat", (s) => SID.gps.Tt(s) / 3600, 2],
      g: ["O yükseklikte g", "m/s²", (s) => 3.986e14 / ((6371 + s.h) * 1000) ** 2, 2],
      n: ["Günde tur", "", (s) => 86400 / SID.gps.Tt(s), 1],
    },
    gr: ["r", "T"],
    step(s, dt) {
      s.p += ((dt * TAU * 5400) / this.Tt(s)) * 0.35
      s.d = (s.d || 0) + ((dt * TAU * 5400) / 86164) * 0.35
    },
    draw(s) {
      const cx = 310,
        cy = 255,
        q = 215 / 46.4,
        r0 = 6.371 * q * 1.6,
        R2 = (v) => 6.371 * q * 1.6 + (v / 40000) * (205 - 6.371 * q * 1.6)
      if (FO.p_dunya?.complete)
        dondur(cx, cy, 0, () => X.drawImage(FO.p_dunya, -r0 * 1.02, -r0 * 1.02, r0 * 2.04, r0 * 2.04))
      else dunya(cx, cy, r0)
      for (const [a, h] of [
        ["İSTASYON", 400],
        ["GPS", 20200],
        ["TÜRKSAT", 35786],
      ]) {
        C(cx, cy, R2(h), null, "#ffffff44", 1.5)
        if (h > 1000) T(a, cx + R2(h) * 0.71 + 4, cy + R2(h) * 0.71 + 8, { s: 12 })
      }
      const r = R2(s.h)
      C(cx, cy, r, null, K.sar, 2.5)
      const x = cx + cos(s.p) * r,
        y = cy - sin(s.p) * r
      dondur(x, y, -s.p, () => {
        R(-8, -7, 16, 14, "#e4e9f5", 2)
        R(-7, -30, 14, 20, "#2f6bff")
        R(-7, 10, 14, 20, "#2f6bff")
      })
      C(cx + cos(s.d || 0) * r0, cy - sin(s.d || 0) * r0, 5, K.kir)
      const H = this.Tt(s) / 3600
      kart(590, 50, 280, 220, [
        ["Hız", N(this.v0(s) / 1000) + " km/s", K.mav],
        ["Dolanma süresi", H < 3 ? N(H * 60, 0) + " dk" : N(H, 1) + " saat", K.kir],
        ["g", N(3.986e14 / ((6371 + s.h) * 1000) ** 2) + " m/s²", K.yes],
      ])
      if (abs(H - 23.93) < 0.12)
        E("Yere göre duruyor gibi: haberleşme yörüngesi", 450, BT + 30, "#0f8f5a", "#fff", 18)
      T("Kırmızı nokta: yerdeki bir şehir", 590, 300, { s: 14 })
    },
    gor: [
      yapT("Uzay istasyonunun dolanma süresini oku.", (s) => s.h == 400, {}, 0.1, "iss").with(
        1,
        (s) => s.h == 400 && SS.p > 0,
      ),
      olcT("Beş farklı yükseklikte kaydet.", "r", [1, 2, 3, 4, 5]).with(2, () => {
        for (const h of [400, 5000, 12000, 20200, 35800]) {
          ayar("h", h)
          kaydet()
        }
      }),
      yapT(
        "Meydan okuma: uydunu Türkiye’nin üstünde “sabit” tutacak yüksekliği bul (T = 23,93 sa, ±0,1).",
        (s) => abs(SID.gps.Tt(s) / 3600 - 23.93) <= 0.1,
        { h: 35800 },
      ),
    ],
    son: "Merkezcil kuvveti çekim kuvveti sağlar; yükseldikçe hız azalır, yol uzar, dolanma süresi artar. 35 786 km’de süre Dünya’nın dönme süresine eşittir. İstasyonda bile g yaklaşık 8,7 m/s²’dir: ağırlıksızlık çekimsizlik değildir.",
    fm: "v = √(GM/r),  T² = 4π²r³/GM",
    an: [
      [
        "TÜRKSAT neden yalnızca ekvatorun üstünde “sabit” durabilir?",
        [
          "Yörünge düzlemi Dünya’nın merkezinden geçmek ve dönme yönüyle çakışmak zorunda olduğu için",
          "Ekvator sıcak olduğu için",
          "Türkiye’de yer olmadığı için",
          "Kutuplarda çekim olmadığı için",
        ],
        "Başka yörüngede uydu kuzey-güney salınır.",
      ],
      [
        "Alçak uydu interneti neden gecikmeyi azaltır?",
        [
          "Sinyal çok daha kısa yol aldığı için",
          "Uydu daha hızlı olduğu için",
          "Işık orada daha hızlı olduğu için",
          "Daha az uydu olduğu için",
        ],
        "550 km’ye karşı 36 000 km.",
      ],
    ],
    gun: "Telefonun konumunu bulmak için en az dört uydunun sinyal süresini karşılaştırır.",
  })

  u = "Basit harmonik hareket"
  SIM("amortisor", {
    g,
    u,
    k: "12.2.1",
    ad: "Amortisör testi: tümsekten geç",
    bg: "sehir",
    bag: "Eski otobüs tümsekten geçince üç kez zıplıyor, yenisi bir kez yaylanıp duruyor. Aynı yay, farklı amortisör. Araç muayenesindeki “zıplatma” testini sen yap.",
    soru: "Sönüm salınımın hangi özelliklerini değiştirir?",
    tah: [
      "Amortisör tamamen bozulursa araç tümsekten sonra ne yapar?",
      ["Uzun süre zıplar", "Hiç zıplamaz", "Hemen durur", "Yan yatar"],
      "Yay enerjiyi saklar, onu ısıya çeviren amortisördür.",
    ],
    v: () => ({ m: 300, k: 20, c: 400, x: 0, v: 0, t: 0, go: 0, h: [[0, 0]] }),
    rs: 1,
    ui: [
      ["b", "go", "Tümsekten geç"],
      ["s", "c", "Amortisör sertliği", 0, 6000, 100, "N·s/m"],
      ["s", "k", "Yay sabiti", 10, 60, 5, "kN/m"],
      ["s", "m", "Tekerleğe düşen kütle", 200, 600, 50, "kg"],
    ],
    act: {
      go: (s) => {
        s.go = 1
        s.x = 8
        s.v = 0
        s.t = 0
        s.h = []
      },
    },
    z: (s) => s.c / (2 * sqrt(s.k * 1000 * s.m)),
    ol: {
      Tp: ["Sönümsüz periyot", "s", (s) => TAU * sqrt(s.m / s.k / 1000)],
      z: ["Sönüm oranı", "", (s) => SID.amortisor.z(s)],
      kal: ["1 s sonra kalan genlik", "%", (s) => 100 * exp(-s.c / (2 * s.m)), 0],
      c: ["Sertlik", "N·s/m", (s) => s.c, 0],
    },
    gr: ["c", "kal"],
    step(s, dt) {
      if (!s.go) return
      for (let i = 0; i < 20; i++) {
        const d = dt / 20
        s.v += ((-s.k * 1000 * s.x - s.c * s.v) / s.m) * d
        s.x += s.v * d
        s.t += d
      }
      if (s.t < 6) iz(s, s.t, s.x)
    },
    draw(s) {
      const x = 240,
        y = GY + 20,
        d = -s.x * 4
      R(BL, y + 30, BR - BL, BB - y - 30, "#434b63")
      for (let i = 0; i < 10; i++)
        R(((((i * 120 - (s.go ? s.t * 260 : 0)) % 1200) + 1200) % 1200) + BL - 60, y + 58, 50, 6, "#fff")
      if (s.go) {
        const tx = x - s.t * 260
        X.fillStyle = "#f0b414"
        X.beginPath()
        X.ellipse(tx, y + 31, 50, 12, 0, PI, TAU)
        X.fill()
      }
      C(x, y, 34, "#1b1e24")
      C(x, y, 18, "#c8ccd4")
      const ya = y - 150 + d
      yay(x, y - 20, x, ya + 30, 9, 24, "#c8281c")
      R(x - 8, y - 70, 16, 50, "#3a4256", 3)
      R(x - 5, ya + 20, 10, y - 60 - ya - 20, "#c8ccd4")
      Pg(
        [
          [x - 190, ya + 34],
          [x - 190, ya - 30],
          [x - 120, ya - 96],
          [x + 90, ya - 96],
          [x + 150, ya - 34],
          [x + 190, ya - 20],
          [x + 190, ya + 34],
          [x + 60, ya + 34],
          [x + 40, ya + 10],
          [x - 40, ya + 10],
          [x - 60, ya + 34],
        ],
        K.mav,
      )
      Pg(
        [
          [x - 108, ya - 34],
          [x - 84, ya - 80],
          [x + 80, ya - 80],
          [x + 122, ya - 34],
        ],
        "#cfeaff",
      )
      C(x - 10, ya - 52, 16, "#f2bf96")
      plot(480, 40, 390, 260, [ser(s, 1, K.kir)], {
        xl: "süre (s)",
        yl: "gövdenin yer değiştirmesi (cm)",
        x1: 6,
        y0: -9,
        y1: 9,
      })
      const z = this.z(s)
      E(
        z < 0.2
          ? "Yumuşak: uzun uzun zıplıyor"
          : z < 0.8
            ? "Konforlu ve güvenli"
            : "Sert: sarsıntı doğrudan geçer",
        675,
        330,
        z < 0.2 ? "#e8412a" : z < 0.8 ? "#0f8f5a" : "#f0861c",
        "#fff",
        18,
      )
    },
    gor: [
      yapT("Amortisörü sök (0) ve tümsekten geç.", (s) => s.c == 0 && s.t > 4, { c: 0 }, 4.5, "go"),
      olcT("Dört farklı sertlikte kalan genliği kaydet.", "c", [200, 600, 1200, 2400]),
      yapT(
        "Meydan okuma: sönüm oranını 0,3-0,5 aralığına getir ve dene.",
        (s) => {
          const z = SID.amortisor.z(s)
          return z >= 0.3 && z <= 0.5 && s.t > 2
        },
        { m: 300, k: 20, c: 2000 },
        2.5,
        "go",
      ),
    ],
    son: "Yay salınımı sürdürür, amortisör sürtünmeyle enerjiyi ısıya çevirir. Sönüm azsa genlik yavaş azalır; uygun değerde salınım bir iki kezde biter; çok fazlaysa salınım olmaz ama sarsıntı yolcuya geçer. Periyodu esas olarak kütle ve yay sabiti belirler.",
    fm: "A(t) = A₀·e^(−ct/2m)",
    an: [
      [
        "Araç yolcuyla dolunca salınım periyodu nasıl değişir?",
        ["Uzar", "Kısalır", "Değişmez", "Sıfırlanır"],
        "T ∝ √m.",
      ],
      [
        "Kendiliğinden kapanan kapıların çarpmadan ve sallanmadan kapanması neyi gösterir?",
        [
          "Sönümün kritik değere yakın ayarlandığını",
          "Sönümün sıfır olduğunu",
          "Yayın olmadığını",
          "Kapının ağır olduğunu",
        ],
        "En hızlı, salınımsız dönüş kritik sönümdedir.",
      ],
    ],
    gun: "Gökdelenlerdeki dev sönümleyiciler ve çamaşır makinesinin ayakları aynı işi yapar.",
  })

  u = "Dalga mekaniği"
  SIM("kulaklik", {
    g,
    u,
    k: "12.3.1",
    ad: "Sessizlik üreten kulaklık",
    bg: "koyu",
    bag: "Uçakta motor uğultusu var. Kulaklığındaki küçük mikrofon uğultuyu dinliyor, hoparlör ona bir ses daha ekliyor ve… sessizlik. Ses eksi ses nasıl sıfır ediyor?",
    soru: "İki dalganın birbirini söndürmesi için ne gerekir?",
    tah: [
      "Aynı frekans ve genlikte iki ses ne zaman birbirini söndürür?",
      ["Aralarında yarım dalga boyu faz farkı varken", "Aynı fazdayken", "Çeyrek dalga farkta", "Hiçbir zaman"],
      "Tepe çukurla çakışır.",
    ],
    v: () => ({ f: 200, A: 1, B: 0, q: 0, s: 0, t: 0 }),
    ui: [
      ["b", "du", "Duy / sustur"],
      ["s", "f", "Uğultunun frekansı", 100, 800, 20, "Hz"],
      ["s", "B", "Kulaklığın ürettiği genlik", 0, 1.5, 0.05, ""],
      ["s", "q", "Faz farkı", 0, 360, 5, "°"],
    ],
    act: {
      du: (s) => {
        s.s = !s.s
        if (!s.s) siren(0)
      },
    },
    R_: (s) => sqrt(max(0, s.A ** 2 + s.B ** 2 + 2 * s.A * s.B * cos(rad(s.q)))),
    dB: (s) => 75 + 20 * log10(max(0.001, SID.kulaklik.R_(s))),
    ol: {
      B: ["Eklenen genlik", "", (s) => s.B],
      q: ["Faz farkı", "°", (s) => s.q, 0],
      R: ["Toplam genlik", "", (s) => SID.kulaklik.R_(s)],
      d: ["Ses düzeyi", "dB", (s) => SID.kulaklik.dB(s), 0],
    },
    gr: ["q", "R"],
    step(s, dt) {
      s.t += dt
      if (s.s) siren(s.f, min(1, this.R_(s) * 0.6))
    },
    draw(s) {
      const k = (s.f / 200) * 0.045,
        w = s.t * 5,
        ciz = (y, A, q, c, ad) => {
          L(
            [
              [250, y],
              [860, y],
            ],
            "#ffffff33",
            1.5,
          )
          const p = []
          for (let x = 0; x <= 610; x += 3) p.push([250 + x, y - sin(x * k - w + q) * A * 38])
          L(p, c, 4.5)
          T(ad, 40, y, { s: 16, b: 1, c })
        }
      ciz(90, s.A, 0, "#ff7a5a", "Motor uğultusu")
      ciz(210, s.B, rad(s.q), "#6fd3ff", "Kulaklığın sesi")
      const p = []
      L(
        [
          [250, 350],
          [860, 350],
        ],
        "#ffffff33",
        1.5,
      )
      for (let x = 0; x <= 610; x += 3)
        p.push([250 + x, 350 - (sin(x * k - w) * s.A + sin(x * k - w + rad(s.q)) * s.B) * 38])
      L(p, "#ffd24a", 5.5)
      T("Kulağına gelen", 40, 350, { s: 16, b: 1, c: "#ffd24a" })
      T("+", 150, 150, { a: "center", s: 30, b: 1 })
      T("=", 150, 280, { a: "center", s: 30, b: 1 })
      const d = this.dB(s)
      C(120, 440, 30, "#f2bf96")
      X.strokeStyle = "#26305a"
      X.lineWidth = 9
      X.beginPath()
      X.arc(120, 436, 37, PI, TAU)
      X.stroke()
      R(76, 424, 17, 32, K.kir, 6)
      R(147, 424, 17, 32, K.kir, 6)
      R(250, 430, 610, 26, "#ffffff22", 8)
      R(250, 430, clamp((d - 15) / 75, 0, 1) * 610, 26, d < 50 ? K.yes : d < 72 ? K.tur : K.kir, 8)
      T(N(d, 0) + " dB", 555, 476, { a: "center", s: 19, b: 1 })
    },
    gor: [
      yapT("Aynı fazda ekle: ses yükseliyor mu?", (s) => s.q == 0 && s.B >= 0.9, { q: 0, B: 1 }),
      olcT("Eşit genlikte dört farklı faz farkını kaydet.", "q", [0, 90, 150, 180]).with(2, () => {
        ayar("B", 1)
        for (const q of [0, 90, 150, 180]) {
          ayar("q", q)
          kaydet()
        }
      }),
      yapT("Meydan okuma: ses düzeyini 45 dB’nin altına indir.", (s) => SID.kulaklik.dB(s) < 45, { B: 1, q: 180 }),
    ],
    son: "Üst üste binen dalgaların genlikleri toplanır. Eşit genlikli ve ters fazlı (180°) iki dalga birbirini söndürür. Genlik ya da faz biraz kayarsa sönme eksik kalır; bu yüzden sistem, düzenli ve pes uğultuda konuşmadan daha başarılıdır.",
    fm: "R² = A² + B² + 2AB·cosφ",
    an: [
      [
        "Kulaklık neden ani bir çocuk çığlığını iyi söndüremez?",
        [
          "Ani ve tiz sesin fazını yetiştirmek zor olduğu için",
          "Çığlık çok pes olduğu için",
          "Çığlık ışık olduğu için",
          "Mikrofonu olmadığı için",
        ],
        "Kısa dalga boyunda küçük gecikme büyük faz hatasıdır.",
      ],
      [
        "İki dalga sönünce enerji yok mu olur?",
        [
          "Hayır, enerji başka bölgelere ya da hoparlör devresine yönlenir",
          "Evet",
          "Isıya dönüşür ve kaybolur",
          "Işığa dönüşür",
        ],
        "Enerji korunur.",
      ],
    ],
    gun: "Bazı otomobiller motor uğultusunu, hoparlörlerden ters fazlı ses vererek azaltır.",
  })

  SIM("mikrodalga", {
    g,
    u,
    k: "12.3.2",
    ad: "Çikolatayla ışık hızını ölç",
    bg: "ev",
    bag: "Mikrodalganın döner tablasını çıkarıp bir kalıp çikolatayı kısa süre ısıtırsan yalnızca bazı noktalar erir. O noktaların arası, ışık hızını ele veriyor. Evrenin sınırını mutfakta ölç.",
    soru: "Eriyen noktalar arasındaki uzaklık neyi verir?",
    tah: [
      "Duran dalgada art arda iki tepe noktası arasındaki uzaklık dalga boyunun kaçta kaçıdır?",
      ["Yarısı", "Kendisi", "Çeyreği", "İki katı"],
      "Tepe noktaları λ/2 aralıklıdır.",
    ],
    v: () => ({ f: 2.45, c: 0, t: 0, go: 0, o: 6 }),
    rs: 1,
    rsk: ["f"],
    ui: [
      ["b", "go", "Isıt (döner tabla yok)"],
      ["s", "f", "Fırının frekansı (etiketten)", 2, 3, 0.05, "GHz"],
      ["s", "o", "Cetvelle ölçtüğün aralık", 4, 9, 0.1, "cm"],
    ],
    act: {
      go: (s) => {
        s.go = 1
        s.t = 0
      },
    },
    l: (s) => 30 / s.f,
    ol: {
      f: ["Frekans", "GHz", (s) => s.f],
      d: ["Ölçülen aralık", "cm", (s) => s.o, 1],
      l: ["Dalga boyu (2 × aralık)", "cm", (s) => 2 * s.o, 1],
      c: ["Hesaplanan hız", "×10⁸ m/s", (s) => (((2 * s.o) / 100) * s.f * 1e9) / 1e8],
    },
    gr: ["f", "d"],
    step(s, dt) {
      if (s.go && s.t < 5) s.t += dt
    },
    draw(s) {
      R(60, 40, 620, 370, "#2a2e36", 16)
      R(86, 66, 470, 318, "#4a505c", 8)
      R(86, 66, 470, 318, "#ffe9a822", 8)
      R(580, 70, 80, 310, "#1b1e24", 8)
      R(588, 82, 64, 32, "#04140f", 4)
      T(s.go && s.t < 5 ? N(20 - s.t * 4, 0) + " s" : "bitti", 620, 99, { a: "center", s: 16, b: 1, c: "#7affa0" })
      for (let i = 0; i < 9; i++) C(600 + (i % 3) * 20, 140 + floor(i / 3) * 24, 7, "#5b657d")
      const q = 24,
        x0 = 110,
        w = 420,
        l = this.l(s) * q,
        y = 290
      if (s.go && s.t < 5) {
        const p = []
        for (let x = 0; x <= w; x += 3) p.push([x0 + x, 170 + sin((x / l) * TAU + 1) * cos(zaman * 14) * 52])
        L(p, "#ffd24a", 4)
        const p2 = [],
          p3 = []
        for (let x = 0; x <= w; x += 3) {
          const A = abs(sin((x / l) * TAU + 1)) * 52
          p2.push([x0 + x, 170 - A])
          p3.push([x0 + x, 170 + A])
        }
        L(p2, "#ffd24a66", 2, [5, 5])
        L(p3, "#ffd24a66", 2, [5, 5])
      }
      R(x0 - 6, y + 34, w + 12, 10, "#e9ecef", 4)
      R(x0, y - 6, w, 42, "#5a2f16", 6)
      for (let i = 0; i < 12; i++)
        L(
          [
            [x0 + i * 35, y - 6],
            [x0 + i * 35, y + 36],
          ],
          "#432009",
          3,
        )
      const k = clamp(s.t / 4, 0, 1)
      let ilk = null
      for (let n = 0; n < 9; n++) {
        const x = (((n + 0.5) * PI - 1) / TAU) * l
        if (x > 8 && x < w - 8) {
          if (ilk == null) ilk = x
          X.fillStyle = alfa("#8a4a22", k)
          X.beginPath()
          X.ellipse(x0 + x, y + 2, 8 + k * 16, 5 + k * 13, 0, 0, TAU)
          X.fill()
          if (k > 0.6) C(x0 + x - 5, y - 3, 4, "#ffffff88")
        }
      }
      if (k > 0.6 && ilk != null) {
        cetvel(x0 + ilk, y + 62, 12 * q, 0, 12, 24, 0, "cm")
        L(
          [
            [x0 + ilk + s.o * q, y + 24],
            [x0 + ilk + s.o * q, y + 92],
          ],
          K.kir,
          3,
        )
      }
      kart(700, 60, 180, 150, [
        ["Aralık", N(s.o, 1) + " cm", K.kir],
        ["c = 2·d·f", N(((2 * s.o) / 100) * s.f * 10) + "×10⁸", K.mav],
      ])
    },
    drag(s, x, y, f) {
      if (f == "u" || s.t < 3) return
      const q = 24,
        l = this.l(s) * q
      let ilk = null
      for (let n = 0; n < 9; n++) {
        const a = (((n + 0.5) * PI - 1) / TAU) * l
        if (a > 8) {
          ilk = a
          break
        }
      }
      s.o = clamp(round(((x - 110 - ilk) / q) * 10) / 10, 4, 9)
    },
    gor: [
      yapT("Çikolatayı ısıt, erimiş noktaları gör.", (s) => s.go && s.t >= 4.5, {}, 5.2, "go"),
      [
        "Kırmızı çizgiyi ikinci erime noktasına getir (gerçek değere ±0,2 cm).",
        (s) => s.t >= 4 && abs(s.o - SID.mikrodalga.l(s) / 2) <= 0.2,
        (s) => {
          ayar("o", round(SID.mikrodalga.l(s) * 5) / 10)
        },
      ],
      [
        "Meydan okuma: ışık hızını %3 hatayla bul ve kaydet.",
        (s, Q) => Q.some((r) => abs(r.c - 3) < 0.09),
        (s) => {
          ayar("o", round(SID.mikrodalga.l(s) * 5) / 10)
          kaydet()
        },
      ],
    ],
    son: "Fırının içinde yansıyan dalgalar üst üste binip duran dalga oluşturur. Erime noktaları karın noktalarıdır ve λ/2 aralıklıdır. λ’yı fırının frekansıyla çarpınca yaklaşık 3·10⁸ m/s bulunur. Döner tabla, yemeğin her yanı ısınsın diye vardır. (Evde yalnızca bir yetişkinle, kısa süre ve içinde yiyecek varken dene.)",
    fm: "c = λ·f = 2·d·f",
    an: [
      [
        "Frekans 2,45 GHz iken aralık 6,1 cm ölçülüyor. c kaç m/s çıkar?",
        ["2,99·10⁸", "1,49·10⁸", "6,1·10⁸", "3,4·10⁸"],
        "0,122 × 2,45·10⁹.",
      ],
      [
        "Fırının kapağındaki ızgaranın delikleri 2 mm. Mikrodalga neden geçemez?",
        [
          "Dalga boyu (≈12 cm) deliklerden çok büyük olduğu için",
          "Cam kalın olduğu için",
          "Mikrodalga ışıktan yavaş olduğu için",
          "Izgara soğuk olduğu için",
        ],
        "Faraday kafesi gibi davranır.",
      ],
    ],
    gun: "Wi-Fi modemin de yaklaşık aynı frekansta (2,4 GHz) çalışır; odadaki ölü noktalar bu duran dalgalardandır.",
  })

  u = "Atom fiziği ve radyoaktivite"
  const EL_ = {
    H: ["Hidrojen", [656, 486, 434, 410]],
    He: ["Helyum", [668, 588, 502, 447, 471]],
    Na: ["Sodyum", [589, 589.6, 569, 616]],
    Ne: ["Neon", [640, 614, 585, 603, 621, 633, 650]],
    Hg: ["Cıva", [579, 546, 436, 405]],
    Ca: ["Kalsiyum", [423, 559, 616, 646, 527]],
  }
  SIM("yildiz", {
    g,
    u,
    k: "12.4.1",
    ad: "Yıldız dedektifi: bu ışık kimin?",
    bg: "uzay",
    bag: "Bir yıldızın ışığı prizmadan geçti, renkli şeritte ince çizgiler belirdi. Elinde altı elementin parmak izi var. Işık yılları ötesindeki maddeyi masandan tanı.",
    soru: "Uzaktaki bir yıldızın hangi elementlerden oluştuğunu nasıl biliriz?",
    tah: [
      "Helyum ilk kez nerede keşfedildi?",
      ["Güneş’in ışığında", "Bir madende", "Laboratuvarda", "Denizde"],
      "1868’de tutulma sırasında; adı Yunanca helios (Güneş) sözcüğünden gelir.",
    ],
    v: () => {
      const s = { a: "H", b: "He", n: 0, y: 0, m: "" }
      SID.yildiz.yn_(s)
      return s
    },
    ui: [
      ["c", "a", "1. element", Object.entries(EL_).map(([k, v]) => [k, v[0]])],
      ["c", "b", "2. element", [["-", "Yok"], ...Object.entries(EL_).map(([k, v]) => [k, v[0]])]],
      ["b", "de", "Tahminimi denetle"],
      ["b", "yn", "Yeni yıldız"],
    ],
    yn_(s) {
      const K2 = Object.keys(EL_),
        a = K2[floor(rnd() * 6)]
      let b
      do b = K2[floor(rnd() * 6)]
      while (b == a)
      s.h = [a, b]
      s.ok = 0
      s.m = ""
    },
    act: {
      de: (s) => {
        if (s.ok) return
        const c = [s.a, s.b].sort().join(),
          d = [...s.h].sort().join()
        if (c == d) {
          s.ok = 1
          s.n++
          s.m = "Doğru: " + s.h.map((k) => EL_[k][0]).join(" ve ")
          ses(1)
        } else {
          s.y++
          s.m = "Çizgiler tam örtüşmüyor."
          ses(0)
        }
      },
      yn: (s) => SID.yildiz.yn_(s),
    },
    ol: { n: ["Çözülen yıldız", "", (s) => s.n, 0], y: ["Yanlış", "", (s) => s.y, 0] },
    step(s) {
      if (!s.h) this.yn_(s)
    },
    draw(s) {
      if (!s.h) this.yn_(s)
      const serit = (y, h, L_, c) => {
        const x0 = 190,
          w = 670,
          f = (l) => x0 + ((l - 395) / 290) * w
        R(x0, y, w, h, "#05070f", 3)
        if (c) for (let i = 0; i < w; i += 2) R(x0 + i, y, 2.4, h, alfa(renk(395 + (i / w) * 290), 0.75))
        for (const l of L_) R(f(l) - 1.6, y, 3.2, h, c ? "#05070f" : renk(l))
        return f
      }
      C(100, 110, 64, rg(100, 110, 64, "#fff", "#ffd97a", "#ffb02e00"))
      T("Yıldızın ışığı", 100, 190, { a: "center", b: 1 })
      const f = serit(
        60,
        84,
        s.h.flatMap((k) => EL_[k][1]),
        1,
      )
      T("Koyu çizgiler: atmosferindeki atomların soğurduğu renkler", 525, 160, { a: "center", s: 14 })
      ;[
        [s.a, 220],
        [s.b, 320],
      ].forEach(([k, y], i) => {
        if (k == "-" || !EL_[k]) return
        T(EL_[k][0], 40, y + 30, { s: 19, b: 1, c: K.sar })
        serit(y, 60, EL_[k][1])
        for (const l of EL_[k][1])
          if (s.h.includes(k) && s.ok)
            L(
              [
                [f(l), 144],
                [f(l), y],
              ],
              "#ffffff55",
              1.5,
              [4, 4],
            )
      })
      for (const l of [400, 450, 500, 550, 600, 650]) T(l + "", f(l), 400, { a: "center", s: 13 })
      T("dalga boyu (nm)", 525, 422, { a: "center", s: 14 })
      if (s.m) E(s.m, 450, BT + 26, s.ok ? "#0f8f5a" : "#e8412a", "#fff", 18)
    },
    gor: [
      [
        "Bir yıldızın iki elementini de bul.",
        (s) => s.n >= 1,
        (s) => {
          ;[s.a, s.b] = s.h
          eylem("de")
        },
      ],
      [
        "Üç farklı yıldızı çöz.",
        (s) => s.n >= 3,
        (s) => {
          while (s.n < 3) {
            if (s.ok) eylem("yn")
            ;[s.a, s.b] = s.h
            eylem("de")
          }
        },
      ],
      [
        "Meydan okuma: en çok 3 yanlışla beş yıldız çöz.",
        (s) => s.n >= 5 && s.y <= 3,
        (s) => {
          while (s.n < 5) {
            if (s.ok) eylem("yn")
            ;[s.a, s.b] = s.h
            eylem("de")
          }
        },
      ],
    ],
    son: "Her elementin çizgi deseni kendine özgüdür. Yıldızın dış katmanındaki atomlar, kendi yaydıkları renkleri soğurur ve sürekli spektrumda koyu çizgiler bırakır. Çizgilerin yeri elementi, koyuluğu miktarını, kayması hızını verir.",
    fm: "hf = E_üst − E_alt",
    an: [
      [
        "Bir yıldızın hidrojen çizgisi 656 yerine 660 nm’de görülüyor. Bu ne anlatır?",
        ["Yıldız bizden uzaklaşıyor", "Yıldızda hidrojen yok", "Yıldız soğuk", "Prizma bozuk"],
        "Kırmızıya kayma (Doppler).",
      ],
      [
        "Sokak lambası, floresan ve LED’i CD ile incelersen farklı desenler görürsün. Neden?",
        [
          "Işığı farklı atom ve süreçler ürettiği için",
          "CD bozuk olduğu için",
          "Parlaklıkları farklı olduğu için",
          "Uzaklıkları farklı olduğu için",
        ],
        "Çizgili ya da sürekli spektrum kaynağı ele verir.",
      ],
    ],
    gun: "Kriminal laboratuvarlar boya, cam ve toprak örneklerini aynı yöntemle eşleştirir.",
  })

  SIM("doz", {
    g,
    u,
    k: "12.4.3",
    ad: "Radyasyondan korun: süre, uzaklık, zırh",
    bg: "koyu",
    bag: "Röntgen teknisyeni neden kapının arkasına geçiyor? Uçak yolculuğu mu, akciğer filmi mi daha çok ışınlar? Korkmak yerine hesapla.",
    soru: "Dozu azaltmanın üç yolu hangileridir ve hangisi en etkilidir?",
    tah: [
      "Noktasal kaynağa uzaklık 3 katına çıkarsa doz hızı ne olur?",
      ["9’da birine iner", "3’te birine iner", "Değişmez", "6’da birine iner"],
      "Ters kare yasası.",
    ],
    v: () => ({ A: 1000, d: 1, t: 10, x: 0, p: 0 }),
    ui: [
      ["s", "A", "Kaynağın 1 m’deki doz hızı", 100, 5000, 100, "µSv/sa"],
      ["s", "d", "Uzaklık", 0.5, 6, 0.5, "m"],
      ["s", "t", "Süre", 1, 60, 1, "dk"],
      ["s", "x", "Kurşun zırh", 0, 60, 2, "mm"],
    ],
    hz: (s) => (s.A / s.d ** 2) * pow(0.5, s.x / 12),
    D: (s) => (SID.doz.hz(s) * s.t) / 60,
    ol: {
      d: ["Uzaklık", "m", (s) => s.d, 1],
      h: ["Doz hızı", "µSv/sa", (s) => SID.doz.hz(s), 0],
      x: ["Zırh", "mm", (s) => s.x, 0],
      D: ["Alınan doz", "µSv", (s) => SID.doz.D(s), 1],
    },
    gr: ["d", "h"],
    step(s, dt) {
      s.p += dt
    },
    draw(s) {
      const h = this.hz(s),
        x0 = 110,
        px = x0 + 90 + s.d * 78,
        y = GY
      C(x0, y - 90, 30, K.sar)
      for (let i = 0; i < 3; i++) {
        const a = -PI / 2 + (i * TAU) / 3
        X.fillStyle = K.ink
        X.beginPath()
        X.arc(x0, y - 90, 27, a - 0.52, a + 0.52)
        X.lineTo(x0, y - 90)
        X.fill()
      }
      C(x0, y - 90, 6, K.sar)
      R(x0 - 6, y - 60, 12, 60, "#5b657d")
      const zx = x0 + 60
      if (s.x) R(zx, y - 190, 4 + s.x * 0.7, 190, "#5a5e68", 3)
      for (let i = 0; i < 34; i++) {
        const a = (YL[i][0] - 0.5) * 1.5,
          r = (s.p * 190 + YL[i][1] * 640) % 640,
          gc = YL[i][2] < pow(0.5, s.x / 12)
        const xx = x0 + cos(a) * r,
          yy = y - 90 + sin(a) * r
        if (xx > zx && !gc) continue
        if (yy < y)
          L(
            [
              [xx, yy],
              [xx + cos(a) * 13, yy + sin(a) * 13],
            ],
            alfa("#ffd24a", 1 - r / 680),
            3,
          )
      }
      insan(px, y + 4, 170, mix("#1f4fe0", "#e8412a", clamp(h / 2000, 0, 1)), { y: -1 })
      L(
        [
          [x0, y + 30],
          [px, y + 30],
        ],
        "#fff",
        2,
      )
      E(N(s.d, 1) + " m", (x0 + px) / 2, y + 30)
      const D = this.D(s)
      kart(620, 30, 250, 130, [["Alınan doz", N(D, 1) + " µSv", D > 1000 ? K.kir : K.yes]])
      T("Karşılaştır (yaklaşık, µSv)", 620, 186, { b: 1, s: 16 })
      const L_ = [
        ["Bir muz", 0.1],
        ["Okyanus uçuşu", 40],
        ["Akciğer filmi", 20],
        ["Senin dozun", D],
        ["Bir yıllık doğal", 2400],
        ["Karın tomografisi", 8000],
      ].sort((a, b) => a[1] - b[1])
      L_.forEach(([a, v], i) => {
        const yy = 206 + i * 32
        T(a, 620, yy + 10, { s: 14, w: 114 })
        R(
          740,
          yy,
          clamp((log10(max(v, 0.05)) + 1.3) / 5.4, 0.02, 1) * 130,
          18,
          a == "Senin dozun" ? K.kir : "#8fa0d8",
          3,
        )
      })
    },
    gor: [
      olcT("Beş farklı uzaklıkta doz hızını kaydet. Veri’de 1/x²’yi dene.", "d", [0.5, 1, 2, 3, 6]),
      olcT("Dört farklı zırh kalınlığında kaydet: kaç mm’de yarıya iniyor?", "x", [0, 12, 24, 36]),
      yapT(
        "Meydan okuma: 5000 µSv/sa kaynağın yanında 20 dakikalık işi 10 µSv’in altında bitir.",
        (s) => s.A == 5000 && s.t == 20 && SID.doz.D(s) < 10,
        { A: 5000, t: 20, d: 6, x: 36 },
      ),
    ],
    son: "Doz süreyle doğru orantılıdır, uzaklığın karesiyle ters orantılı azalır, zırhın her yarı değer kalınlığında yarılanır. Tıbbi görüntülemede yarar riskten büyükse çekim yapılır; gereksiz tekrar istenmez. (Yarı değer kalınlığı 12 mm kurşun, kobalt-60 gamaları içindir.)",
    fm: "D = (A/d²)·(½)^(x/x½)·t",
    an: [
      [
        "Teknisyenin her çekimde odadan çıkmasının ama hastanın kalmasının nedeni nedir?",
        [
          "Teknisyen her gün yüzlerce çekime maruz kalabileceği için",
          "Hasta ışından etkilenmediği için",
          "Teknisyenin işi bittiği için",
          "Kapı kapanmadığı için",
        ],
        "Dozlar birikir.",
      ],
      [
        "Zırhı 24 mm’den 36 mm’ye çıkarmak doz hızını nasıl değiştirir?",
        ["Yarıya indirir", "Üçte ikisine indirir", "Sıfırlar", "Değiştirmez"],
        "12 mm bir yarı değer kalınlığıdır.",
      ],
    ],
    gun: "Kabin ekiplerinin uçuş saatleri, kozmik ışınlar nedeniyle radyasyon açısından da izlenir.",
  })

  u = "Modern fizik"
  const LD = [
    ["Kızılötesi", 940],
    ["Kırmızı", 630],
    ["Sarı", 590],
    ["Yeşil", 525],
    ["Mavi", 465],
    ["Mor", 405],
  ]
  SIM("planck", {
    g,
    u,
    k: "12.5.3",
    ad: "Beş LED ile Planck sabiti",
    bg: "lab",
    bag: "Evrenin en küçük sayılarından biri olan h’yi, kırtasiyeden alınmış LED’lerle ölçebilirsin. Gerilimi yavaşça artır, LED’in ilk kez parladığı anı yakala.",
    soru: "LED’in yanmaya başladığı gerilim renge neden bağlıdır?",
    tah: [
      "Hangi LED en büyük gerilimde yanmaya başlar?",
      ["Mor", "Kırmızı", "Sarı", "Kızılötesi"],
      "Foton enerjisi en büyük olan.",
    ],
    v: () => ({ r: 1, V: 0 }),
    ui: [
      ["c", "r", "LED", LD.map((a, i) => [i, a[0]])],
      ["s", "V", "Gerilim", 0, 3.6, 0.01, "V"],
    ],
    Vs: (s) => 1240 / LD[s.r][1] - 0.12,
    ii: (s) => (s.V > SID.planck.Vs(s) ? min(20, (s.V - SID.planck.Vs(s)) * 55 + 0.05) : 0),
    ol: {
      f: ["Frekans", "×10¹⁴ Hz", (s) => 3e17 / LD[s.r][1] / 1e14],
      V: ["Gerilim", "V", (s) => s.V],
      i: ["Akım", "mA", (s) => SID.planck.ii(s)],
      E: ["Foton enerjisi", "eV", (s) => 1240 / LD[s.r][1]],
    },
    gr: ["f", "V"],
    draw(s) {
      const i = this.ii(s),
        p = clamp(i / 14, 0, 1),
        x = 230,
        y = 220
      R(60, GY - 90, 340, 86, "#1f4fc8", 12)
      R(80, GY - 76, 120, 44, "#1b2a18", 5)
      T(N(s.V) + " V", 190, GY - 53, { a: "right", s: 24, b: 1, c: "#b9f0a0" })
      R(230, GY - 76, 120, 44, "#1b2a18", 5)
      T(N(i, 1) + " mA", 340, GY - 53, { a: "right", s: 24, b: 1, c: "#b9f0a0" })
      LD.forEach(([a, l], k) => {
        const c = l > 750 ? "#5a3038" : renk(l),
          X0 = 70 + k * 62,
          on = k == s.r
        L(
          [
            [X0 + 14, GY - 90],
            [X0 + 14, GY - 130],
          ],
          "#8a94a3",
          3,
        )
        L(
          [
            [X0 + 26, GY - 90],
            [X0 + 26, GY - 130],
          ],
          "#8a94a3",
          3,
        )
        if (on && p > 0)
          C(
            X0 + 20,
            GY - 160,
            40 + p * 110,
            rg(X0 + 20, GY - 160, 40 + p * 110, alfa(c, 0.85 * p + 0.1), alfa(c, 0)),
          )
        X.fillStyle = on && p > 0 ? mix(c, "#ffffff", p * 0.5) : mix(c, "#444444", 0.35)
        X.beginPath()
        X.roundRect(X0 + 4, GY - 172, 32, 42, [16, 16, 3, 3])
        X.fill()
        if (on) E(a + " " + l + " nm", X0 + 20, GY - 206)
      })
      const Pq = [...Array(73)].map((_, k) => {
        const V = k * 0.05
        return [V, V > this.Vs(s) ? min(20, (V - this.Vs(s)) * 55) : 0]
      })
      plot(
        480,
        40,
        390,
        170,
        [
          { p: Pq, c: K.mav },
          { p: [[s.V, i]], c: K.kir, d: 6 },
        ],
        { xl: "gerilim (V)", yl: "akım (mA)", x1: 3.6, y1: 20 },
      )
      const Q = Rk.filter((r) => r.i > 0 && r.i < 1.5 && r.f).map((r) => [r.f, r.V])
      plot(
        480,
        224,
        390,
        190,
        [
          { p: Q, c: K.kir, d: 7 },
          ...(Q.length > 1
            ? [
                {
                  p: [
                    [2.8, 2.8 * 0.4136 - 0.12],
                    [7.8, 7.8 * 0.4136 - 0.12],
                  ],
                  c: "#8fa8ff",
                  w: 2,
                  k: [6, 5],
                },
              ]
            : []),
        ],
        { xl: "frekans (×10¹⁴ Hz)", yl: "eşik gerilimi (V)", x0: 2.8, x1: 7.8, y0: 0.8, y1: 3.4 },
      )
      if (i > 0 && i < 1.5) E("Eşikte: şimdi kaydet!", 230, 60, "#0f8f5a", "#fff", 19)
    },
    gor: [
      [
        "Kırmızı LED’i tam yanmaya başladığı gerilimde yakala ve kaydet (akım 0-1,5 mA).",
        (s, Q) => Q.some((r) => r.i > 0 && r.i < 1.5),
        (s) => {
          ayar("r", 1)
          ayar("V", 1240 / 630 - 0.12 + 0.015)
          kaydet()
        },
      ],
      [
        "En az dört farklı LED için eşik gerilimini kaydet.",
        (s, Q) => new Set(Q.filter((r) => r.i > 0 && r.i < 1.5).map((r) => N(r.f, 1))).size >= 4,
        (s) => {
          for (const r of [2, 3, 4, 5]) {
            ayar("r", r)
            ayar("V", SID.planck.Vs(SS) + 0.015)
            kaydet()
          }
        },
      ],
    ],
    son: "LED’in yaydığı fotonun enerjisini, eklemden geçen elektronun kaybettiği e·V enerjisi sağlar. Eşik gerilimi-frekans grafiğinin eğimi h/e’dir: 0,414 V/10¹⁴ Hz, yani h ≈ 6,6·10⁻³⁴ J·s. (Kesim noktasındaki küçük kayma, eklemin ayrıntılarından gelir.)",
    fm: "e·V ≈ h·f",
    an: [
      [
        "Eğim 0,41 V/10¹⁴ Hz ise h kaç J·s bulunur? (e = 1,6·10⁻¹⁹ C)",
        ["6,6·10⁻³⁴", "4,1·10⁻¹⁵", "1,6·10⁻³³", "6,6·10⁻²⁴"],
        "0,41·10⁻¹⁴ × 1,6·10⁻¹⁹.",
      ],
      [
        "Beyaz LED nasıl yapılır?",
        [
          "Mavi LED’in ışığı sarı fosforla karıştırılarak",
          "Beyaz fotonlar üretilerek",
          "Kırmızı LED kapatılarak",
          "Gerilim artırılarak",
        ],
        "“Beyaz foton” yoktur.",
      ],
    ],
    gun: "Kumandanın kızılötesi LED’ini gözün göremez ama telefonunun kamerası çoğu kez görür.",
  })

  SIM("elmik", {
    g,
    u,
    k: "12.5.4",
    ad: "Virüsü görmek için kaç volt?",
    bg: "koyu",
    bag: "En iyi ışık mikroskobu bile virüsü bulanık bir leke gösterir. Elektronu hızlandırdıkça dalgası kısalıyor, görüntü keskinleşiyor. Hangi mikroskopla neyi görebilirsin?",
    soru: "Bir mikroskobun görebileceği en küçük ayrıntıyı ne sınırlar?",
    tah: [
      "Ayrıntıyı görmek için kullanılan dalganın boyu nasıl olmalı?",
      ["Ayrıntıdan küçük", "Ayrıntıdan çok büyük", "Önemi yok", "Tam 1 metre"],
      "Dalga, kendinden küçük ayrıntıyı ayıramaz.",
    ],
    v: () => ({ c: "b", m: "i", l: 550, V: 10 }),
    ui: [
      [
        "c",
        "m",
        "Mikroskop",
        [
          ["i", "Işık"],
          ["e", "Elektron"],
        ],
      ],
      ["s", "l", "Işığın dalga boyu", 400, 700, 10, "nm"],
      ["s", "V", "Elektronu hızlandıran gerilim", 1, 300, 1, "kV"],
      [
        "c",
        "c",
        "Örnek",
        [
          ["b", "Bakteri (1000 nm)"],
          ["v", "Virüs (100 nm)"],
          ["a", "Atom dizisi (0,25 nm)"],
        ],
      ],
    ],
    by: { b: 1000, v: 100, a: 0.25 },
    lm: (s) => (s.m == "i" ? s.l : 1.226 / sqrt(s.V * 1000 * (1 + 0.978e-6 * s.V * 1000))),
    co: (s) => (s.m == "i" ? s.l / 2 / 1.4 : max(0.05, SID.elmik.lm(s) * 40)),
    ol: {
      l: ["Dalga boyu", "nm", (s) => SID.elmik.lm(s), 4],
      d: ["Ayırt edilen en küçük", "nm", (s) => SID.elmik.co(s), 3],
      b: ["Örneğin boyu", "nm", (s) => SID.elmik.by[s.c], 2],
      V: ["Gerilim", "kV", (s) => (s.m == "e" ? s.V : null), 0],
    },
    gr: ["V", "l"],
    draw(s) {
      const cx = 300,
        cy = 230,
        r = 190,
        b = this.by[s.c],
        k = this.co(s) / b
      C(cx, cy, r + 10, "#26305a")
      X.save()
      X.beginPath()
      X.arc(cx, cy, r, 0, TAU)
      X.clip()
      R(cx - r, cy - r, 2 * r, 2 * r, s.m == "i" ? "#e6efe0" : "#5b5f66")
      X.filter = `blur(${clamp(k * 70, 0, 60)}px)`
      const g_ = s.m == "i"
      if (s.c == "b")
        for (const [x, y, a] of [
          [-60, -30, 0.4],
          [70, 50, -0.6],
          [30, -90, 1.2],
        ])
          dondur(cx + x, cy + y, a, () => {
            R(-70, -26, 140, 52, g_ ? "#7a5ac8" : "#c8ccd0", 26)
            for (let i = 0; i < 6; i++)
              L(
                [
                  [-70, 0],
                  [-100 - i * 4, -20 + i * 8 + sin(zaman * 4 + i) * 4],
                ],
                g_ ? "#7a5ac8" : "#c8ccd0",
                2,
              )
          })
      else if (s.c == "v") {
        C(cx, cy, 92, g_ ? "#a04848" : "#aab0b6")
        for (let i = 0; i < 22; i++) {
          const a = (i * TAU) / 22
          L(
            [
              [cx + cos(a) * 92, cy + sin(a) * 92],
              [cx + cos(a) * 122, cy + sin(a) * 122],
            ],
            g_ ? "#a04848" : "#d8dce0",
            5,
          )
          C(cx + cos(a) * 126, cy + sin(a) * 126, 8, g_ ? "#a04848" : "#e8ecf0")
        }
        for (let i = 0; i < 30; i++)
          C(cx + cos(i * 2.4) * sqrt(i) * 15, cy + sin(i * 2.4) * sqrt(i) * 15, 6, g_ ? "#803030" : "#8a9096")
      } else
        for (let i = -7; i < 8; i++)
          for (let j = -7; j < 8; j++) C(cx + i * 34 + (j % 2 ? 17 : 0), cy + j * 30, 12, g_ ? "#889" : "#eef0f2")
      X.restore()
      X.filter = "none"
      E(
        k > 1 ? "Göremezsin: ayrıntı dalgadan küçük" : k > 0.25 ? "Bulanık" : "Keskin görüntü",
        cx,
        BT + 28,
        k > 1 ? "#e8412a" : k > 0.25 ? "#f0861c" : "#0f8f5a",
        "#fff",
        19,
      )
      kart(560, 40, 310, 150, [
        ["Dalga boyu", s.m == "i" ? s.l + " nm" : N(this.lm(s) * 1000, 1) + " pm", K.mav],
        ["Ayırt edilen", N(this.co(s)) + " nm", K.kir],
      ])
      R(560, 206, 310, 170, "#ffffff14", 10)
      T("Boyut merdiveni (logaritmik)", 576, 228, { b: 1, s: 15 })
      const f = (v) => 576 + ((log10(v) + 2) / 8) * 278
      L(
        [
          [576, 300],
          [854, 300],
        ],
        "#fff",
        2,
      )
      ;[
        ["atom", 0.1],
        ["DNA", 2],
        ["virüs", 100],
        ["bakteri", 1000],
        ["saç", 80000],
      ].forEach(([a, v], i) => {
        C(f(v), 300, 5, K.sar)
        T(a, f(v), i % 2 ? 322 : 280, { a: "center", s: 13 })
      })
      Pg(
        [
          [f(this.co(s)) - 9, 350],
          [f(this.co(s)) + 9, 350],
          [f(this.co(s)), 332],
        ],
        K.kir,
      )
      T("görebildiğin sınır", clamp(f(this.co(s)), 626, 800), 364, { a: "center", s: 13 })
    },
    gor: [
      yapT("Işık mikroskobuyla bakteriyi gör, sonra virüse geç.", (s) => s.m == "i" && s.c == "v", {
        m: "i",
        c: "v",
        l: 400,
      }),
      yapT("Elektron mikroskobuyla virüsü keskinleştir.", (s) => s.m == "e" && s.c == "v", {
        m: "e",
        c: "v",
        V: 50,
      }),
      olcT("Dört farklı gerilimde dalga boyunu kaydet.", "V", [10, 50, 100, 300]),
      yapT(
        "Meydan okuma: atom dizisini ayırt et (sınır 0,1 nm’nin altında).",
        (s) => s.m == "e" && s.c == "a" && SID.elmik.co(s) < 0.1,
        { m: "e", c: "a", V: 300 },
      ),
    ],
    son: "Ayırt etme gücünü dalga boyu sınırlar: ışık mikroskobu yaklaşık 200 nm’den küçüğünü ayıramaz. Hızlandırılmış elektronun dalga boyu pikometre düzeyindedir. Pratikte sınırı elektron merceklerinin kusurları koyar. (Örnekler çizimdir; bulanıklık hesaplanan sınıra göre verilir.)",
    fm: "λ = h / √(2·m·e·V)",
    an: [
      [
        "Gerilim 4 katına çıkarılırsa elektronun dalga boyu (düşük hızlarda) ne olur?",
        ["Yarıya iner", "Dörtte bire iner", "İki katına çıkar", "Değişmez"],
        "λ ∝ 1/√V.",
      ],
      [
        "Elektron mikroskobunda örnek neden vakumdadır?",
        [
          "Elektronlar hava moleküllerine çarpıp saçılmasın diye",
          "Örnek kurumasın diye",
          "Işık girmesin diye",
          "Ses çıkmasın diye",
        ],
        "Bu yüzden canlı hücreler doğrudan incelenemez.",
      ],
    ],
    gun: "Bilgisayar işlemcilerindeki birkaç nanometrelik hatalar elektron mikroskobuyla bulunur.",
  })

  u = "Modern fiziğin teknolojideki uygulamaları"
  SIM("mr", {
    g,
    u,
    k: "12.6.1",
    ad: "MR cihazını ayarla",
    bg: "salon",
    bag: "MR tünelindeki tak-tak sesi bobinlerden geliyor. Vücudundaki su moleküllerinin hidrojenleri minik mıknatıslar gibi dönüyor; doğru radyo frekansını bulursan sana yanıt veriyorlar.",
    soru: "MR neden her manyetik alanda farklı radyo frekansı kullanır?",
    tah: [
      "MR hangi ışımayı kullanır?",
      ["Radyo dalgası", "X ışını", "Gama", "Morötesi"],
      "İyonlaştırıcı değildir.",
    ],
    v: () => ({ B: 1.5, f: 40, t: 0, d: "s" }),
    ui: [
      ["s", "B", "Manyetik alan", 0.5, 7, 0.5, "T"],
      ["s", "f", "Radyo frekansı", 10, 310, 0.5, "MHz"],
      [
        "c",
        "d",
        "Doku",
        [
          ["s", "Beyin"],
          ["y", "Yağ"],
          ["k", "Kemik"],
        ],
      ],
    ],
    f0: (s) => 42.58 * s.B,
    sg: (s) => ({ s: 0.8, y: 1, k: 0.08 })[s.d] * exp(-(((s.f - SID.mr.f0(s)) / 1.6) ** 2)),
    ol: {
      B: ["Alan", "T", (s) => s.B, 1],
      f: ["Frekans", "MHz", (s) => s.f, 1],
      S: ["Alınan sinyal", "%", (s) => SID.mr.sg(s) * 100, 0],
    },
    gr: ["B", "f"],
    step(s, dt) {
      s.t += dt
    },
    draw(s) {
      R(BL, BT, BR - BL, BB - BT, "#ffffff44")
      C(260, 240, 190, "#eef1f5")
      C(260, 240, 186, null, "#c8ccd4", 4)
      C(260, 240, 112, "#3a4256")
      C(260, 240, 104, "#1b2030")
      R(70, 292, 380, 16, "#dfe4ea", 6)
      C(260, 250, 44, "#f2bf96")
      X.fillStyle = "#3a2418"
      X.beginPath()
      X.arc(260, 246, 45, PI, TAU)
      X.fill()
      const S_ = this.sg(s)
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8 + 0.4,
          x = 260 + cos(a) * 146,
          y = 240 + sin(a) * 146,
          e = 0.25 + S_ * 1.1,
          p = s.t * (3 + s.B)
        C(x, y, 11, rg(x, y, 11, "#fff", "#e8412a"))
        ok(x - sin(e) * cos(p) * 20, y + cos(e) * 20, x + sin(e) * cos(p) * 24, y - cos(e) * 24, K.mav, 4)
      }
      const pr = []
      for (let i = 0; i <= 360; i += 2) pr.push([500 + i, 90 + sin(i * 0.25 - s.t * 9) * 20])
      L(pr, K.sar, 4)
      T("gönderilen radyo dalgası " + N(s.f, 1) + " MHz", 500, 54, { s: 15, b: 1 })
      const q = []
      for (let i = 0; i <= 360; i += 2) q.push([500 + i, 170 + sin(i * 0.25 - s.t * 9) * S_ * 34 * exp(-i / 260)])
      L(q, K.yes, 4)
      T("dokudan gelen yanıt", 500, 130, { s: 15, b: 1 })
      R(500, 216, 370, 170, "#05070f", 10)
      const g_ = round(S_ * 255)
      const cx = 590,
        cy = 300
      C(cx, cy, 72, `rgb(${g_ * 0.35},${g_ * 0.35},${g_ * 0.35})`)
      if (S_ > 0.02) {
        X.save()
        X.beginPath()
        X.arc(cx, cy, 64, 0, TAU)
        X.clip()
        for (let i = 0; i < 30; i++) {
          X.strokeStyle = `rgba(${g_},${g_},${g_},.75)`
          X.lineWidth = 6
          X.beginPath()
          X.arc(cx + cos(i * 2.4) * sqrt(i) * 11, cy + sin(i * 2.4) * sqrt(i) * 11, 8 + (i % 4) * 3, i, i + 3.6)
          X.stroke()
        }
        X.fillStyle = "#000a"
        X.beginPath()
        X.ellipse(cx - 12, cy, 8, 22, 0.2, 0, TAU)
        X.ellipse(cx + 12, cy, 8, 22, -0.2, 0, TAU)
        X.fill()
        X.restore()
      }
      T("temsili kesit", cx, 378, { a: "center", s: 13, c: "#fff" })
      T("Sinyal", 700, 250, { c: "#fff", s: 16 })
      T("%" + N(S_ * 100, 0), 700, 284, { c: S_ > 0.5 ? "#6fffb0" : "#ff8a70", s: 34, b: 1 })
      E(
        S_ > 0.5 ? "Rezonans! Hidrojenler yanıt veriyor" : "Sessiz: frekansı ara",
        450,
        BT + 28,
        S_ > 0.5 ? "#0f8f5a" : "#e8412a",
        "#fff",
        18,
      )
    },
    gor: [
      yapT("1,5 T cihazda rezonansı bul (sinyal %50’yi aşsın).", (s) => s.B == 1.5 && SID.mr.sg(s) > 0.5, {
        B: 1.5,
        f: 64,
        d: "s",
      }),
      [
        "Üç farklı alanda rezonans frekansını kaydet (sinyal %50 üstü).",
        (s, Q) => new Set(Q.filter((r) => r.S > 50).map((r) => r.B)).size >= 3,
        (s) => {
          ayar("d", "s")
          for (const B of [1, 3, 5]) {
            ayar("B", B)
            ayar("f", round(42.58 * B * 2) / 2)
            kaydet()
          }
        },
      ],
      yapT("Rezonanstayken dokuyu kemik yap: sinyale ne oldu?", (s) => s.d == "k" && abs(s.f - SID.mr.f0(s)) < 1, {
        B: 3,
        f: 127.5,
        d: "k",
      }),
    ],
    son: "Hidrojen çekirdekleri manyetik alanda, alanla orantılı bir frekansta döner. Radyo dalgası tam bu frekanstaysa enerji alır, sonra geri verir. Su ve yağ bol hidrojenli olduğundan parlak, kemik karanlık görünür. İyonlaştırıcı ışıma yoktur.",
    fm: "f = 42,58 MHz/T · B",
    an: [
      [
        "f-B grafiğinin eğimi neyi verir?",
        [
          "Hidrojen çekirdeğine özgü sabiti (42,6 MHz/T)",
          "Dokunun yoğunluğunu",
          "Cihazın gücünü",
          "Hastanın kütlesini",
        ],
        "Başka çekirdekte eğim değişir.",
      ],
      [
        "Kırık kuşkusunda neden önce röntgen, bağ yırtığında MR istenir?",
        [
          "Kemik X ışınını çok soğurur, yumuşak doku ise MR’de ayrışır",
          "MR kemiği kırar",
          "Röntgen pahalıdır",
          "MR hızlıdır",
        ],
        "Her yöntem farklı olayı görür.",
      ],
    ],
    gun: "MR odasına anahtar, saat ve oksijen tüpüyle girilmez: mıknatıs hiç kapanmaz.",
  })

  SIM("gunespil", {
    g,
    u,
    k: "12.6.2, 12.5.3",
    ad: "Çatına güneş paneli kur",
    bg: "pilon",
    bag: "Apartman çatısına panel takılacak. Komşu “ne kadar çok güneş o kadar çok elektrik” diyor. Ama panel sıcakta verim yitiriyor, yanlış yükte gücün yarısı boşa gidiyor. En iyi ayarı bul.",
    soru: "Panelden en yüksek gücü hangi koşulda alırız?",
    tah: [
      "Panel çok ısınırsa verimi nasıl değişir?",
      ["Azalır", "Artar", "Değişmez", "İki katına çıkar"],
      "Isındıkça gerilimi düşer.",
    ],
    v: () => ({ G: 800, q: 30, T: 25, V: 20, h: 45 }),
    ui: [
      ["s", "G", "Güneş ışınımı", 100, 1000, 50, "W/m²"],
      ["s", "q", "Panelin eğimi", 0, 90, 5, "°"],
      ["s", "h", "Güneş’in yüksekliği", 10, 75, 5, "°"],
      ["s", "T", "Panel sıcaklığı", -10, 75, 5, "°C"],
      ["s", "V", "Çalışma gerilimi", 0, 48, 0.5, "V"],
    ],
    Ge: (s) => s.G * max(0, cos(rad(s.h + s.q - 90))),
    ii(s, V = s.V) {
      const I = (this.Ge(s) / 1000) * 11,
        Vo = 45 * (1 - 0.0029 * (s.T - 25)) + 1.6 * Math.log(max(0.02, this.Ge(s) / 1000))
      return max(0, I * (1 - exp((V - Vo) / 2.3)))
    },
    mpp(s) {
      let b = [0, 0]
      for (let V = 0; V <= 48; V += 0.25) {
        const p = V * this.ii(s, V)
        if (p > b[0]) b = [p, V]
      }
      return b
    },
    ol: {
      E: ["Panele dik ışınım", "W/m²", (s) => SID.gunespil.Ge(s), 0],
      V: ["Gerilim", "V", (s) => s.V, 1],
      I: ["Akım", "A", (s) => SID.gunespil.ii(s)],
      P: ["Güç", "W", (s) => s.V * SID.gunespil.ii(s), 0],
      y: [
        "Verim (2 m² panel)",
        "%",
        (s) => (SID.gunespil.Ge(s) ? ((s.V * SID.gunespil.ii(s)) / SID.gunespil.Ge(s) / 2) * 100 : 0),
        1,
      ],
    },
    gr: ["V", "P"],
    draw(s) {
      const x = 230,
        y = GY
      R(BL, y - 60, 430 - BL, BB - y + 60, "#b5684a")
      for (let j = 0; j < 7; j++)
        for (let i = 0; BL + i * 46 + (j % 2) * 20 + 40 < 430; i++)
          R(BL + i * 46 + (j % 2) * 20, y - 56 + j * 24, 40, 19, "#a05a3e", 2)
      const a = rad(s.q)
      L(
        [
          [x - 70 + 120 * cos(a), y - 60],
          [x - 70 + 120 * cos(a), y - 66 - 120 * sin(a)],
        ],
        "#8a94a3",
        6,
      )
      dondur(x - 70, y - 66, -a, () => {
        R(0, -8, 150, 12, "#c8ccd4", 2)
        R(2, -13, 146, 7, "#10245c", 1)
        for (let i = 0; i < 7; i++) R(2 + i * 21, -13, 2, 7, "#8fb6ff")
      })
      const h = rad(s.h),
        sx = x - 20 - cos(h) * -250,
        sy = y - 120 - sin(h) * 230
      const gx = clamp(x + cos(h) * -1 * -260, 60, 460),
        gy = y - 90 - sin(h) * 270
      if (FO.p_gunes?.complete) X.drawImage(FO.p_gunes, -0 + x - 60 - cos(h) * 230 - 34, gy - 34, 68, 68)
      for (let i = 0; i < 4; i++) {
        const ex = x - 70 + (20 + i * 36) * cos(a),
          ey = y - 80 - (20 + i * 36) * sin(a)
        ok(ex - cos(h) * 110, ey - sin(h) * 110, ex - cos(h) * 14, ey - sin(h) * 14, K.sar, 2 + s.G / 260)
      }
      const P = [],
        Q = []
      for (let V = 0; V <= 48; V += 0.5) {
        P.push([V, this.ii(s, V) * V])
        Q.push([V, this.ii(s, V) * 30])
      }
      const m = this.mpp(s)
      plot(
        480,
        30,
        390,
        280,
        [
          { p: Q, c: K.mav, n: "akım (ölçekli)" },
          { p: P, c: K.kir, n: "güç (W)" },
          { p: [[s.V, s.V * this.ii(s)]], c: K.ink, d: 7 },
        ],
        { xl: "gerilim (V)", x1: 48, y0: 0, y1: 440 },
      )
      const p = s.V * this.ii(s)
      kart(480, 324, 390, 70, [
        ["Şu anki güç", N(p, 0) + " W   (en çok " + N(m[0], 0) + " W)", p > m[0] * 0.97 ? K.yes : K.kir],
      ])
    },
    gor: [
      olcT("Beş farklı gerilimde gücü kaydet: tepe nerede?", "V", [10, 20, 30, 36, 42]),
      yapT("Eğimi, ışık panele dik gelecek biçimde ayarla.", (s) => abs(s.h + s.q - 90) <= 2.5, { h: 45, q: 45 }),
      yapT("Sıcaklığı 65 °C yap: tepe nereye kaydı?", (s) => s.T >= 65, { T: 65 }),
      yapT("Meydan okuma: panelden 350 W’tan fazla al.", (s) => s.V * SID.gunespil.ii(s) > 350, {
        G: 1000,
        h: 60,
        q: 30,
        T: 0,
        V: 38,
      }),
    ],
    son: "Akım ışınımla, gerilim ise esas olarak malzeme ve sıcaklıkla belirlenir. Güç, akım-gerilim eğrisinin dirsek noktasında en büyüktür; invertörler bu noktayı sürekli arar. Işık dik gelirse kazanç artar, panel ısındıkça gerilim düşer. (Tipik 400 W’lık panel için yaklaşık model.)",
    fm: "P = V·I,  en büyük: dV·I dirsek noktası",
    an: [
      [
        "Türkiye’de panel hangi yöne ve kabaca hangi eğimle konur?",
        ["Güneye, yaklaşık 30-35°", "Kuzeye, 90°", "Doğuya, 0°", "Fark etmez"],
        "Yıllık toplam ışınım böyle en büyük olur.",
      ],
      [
        "Kısa devrede (V = 0) panel gücü neden sıfırdır?",
        [
          "Akım var ama gerilim sıfır olduğu için",
          "Akım sıfır olduğu için",
          "Işık kesildiği için",
          "Panel bozulduğu için",
        ],
        "P = V·I.",
      ],
    ],
    gun: "Hesap makinesi, trafik levhası ve Uluslararası Uzay İstasyonu aynı hücreyi kullanır.",
  })

  SIM("maglev", {
    g,
    u,
    k: "12.6.3",
    ad: "Maglev: raya değmeden 600 km/sa",
    bg: "dag",
    bag: "Tekerlek yok, sürtünme yok. Süperiletken mıknatıslar treni raydan 10 cm yukarıda taşıyor. Ama soğutma arızalanırsa ne olur? Kumanda masası sende.",
    soru: "Süperiletken mıknatıs neden sıradan elektromıknatıstan üstündür?",
    tah: [
      "Yüksek hızda trenin enerjisinin çoğu neye harcanır?",
      ["Hava direncine", "Raya sürtünmeye", "Işıklara", "Yer çekimine"],
      "Direnç hızın karesiyle artar.",
    ],
    v: () => ({ T: 20, v: 300, m: 30, y: 0 }),
    ui: [
      ["s", "T", "Mıknatıs sıcaklığı", 4, 120, 1, "K"],
      ["s", "v", "Hız", 0, 650, 10, "km/sa"],
      ["s", "m", "Vagon kütlesi", 20, 60, 5, "ton"],
    ],
    sp: (s) => s.T < 92,
    kl(s) {
      return this.sp(s) && s.v >= 130 ? clamp((10 * (1 - exp(-(s.v - 100) / 140)) * 30) / s.m, 0, 12) : 0
    },
    F: (s) => 0.5 * 1.2 * 1.8 * (s.v / 3.6) ** 2 + (SID.maglev.kl(s) > 0 ? 0 : s.m * 1000 * 9.8 * 0.004),
    ol: {
      v: ["Hız", "km/sa", (s) => s.v, 0],
      h: ["Raydan yükseklik", "cm", (s) => SID.maglev.kl(s), 1],
      F: ["Direnç kuvveti", "kN", (s) => SID.maglev.F(s) / 1000],
      P: ["Gereken güç", "MW", (s) => (SID.maglev.F(s) * s.v) / 3.6 / 1e6],
    },
    gr: ["v", "F"],
    step(s, dt) {
      s.y += (this.kl(s) - s.y) * min(1, dt * 3)
      s.x = (s.x || 0) + s.v * dt * 3
    },
    draw(s) {
      const y = GY - 20
      for (let i = 0; i < 9; i++) {
        const x = ((((i * 170 - s.x) % 1530) + 1530) % 1530) + BL - 120
        R(x, y + 40, 26, BB - y - 40, "#8a94a3")
      }
      R(BL, y + 18, BR - BL, 28, "#c8ccd4")
      R(BL, y + 4, BR - BL, 14, "#9aa4b3")
      for (let i = 0; i < 30; i++) {
        const x = ((((i * 60 - s.x) % 1800) + 1800) % 1800) + BL - 60
        R(x, y + 6, 30, 10, i % 2 ? K.kir : K.mav, 2)
      }
      const d = -s.y * 2.4
      X.save()
      X.translate(0, d)
      Pg(
        [
          [BL - 10, y - 2],
          [BL - 10, y - 110],
          [560, y - 110],
          [680, y - 60],
          [770, y - 16],
          [780, y - 2],
        ],
        "#f6f7f9",
      )
      R(BL - 10, y - 34, 740, 10, K.mav)
      R(BL + 20, y - 92, 440, 34, "#26305a", 8)
      for (let i = 0; i < 7; i++) R(BL + 34 + i * 62, y - 86, 46, 22, "#8fc4e8", 4)
      Pg(
        [
          [580, y - 98],
          [640, y - 72],
          [600, y - 72],
          [560, y - 98],
        ],
        "#26305a",
      )
      for (let i = 0; i < 8; i++) R(BL + 30 + i * 84, y - 10, 46, 10, this.sp(s) ? "#6fd3ff" : "#8a94a3", 3)
      X.restore()
      if (this.sp(s) && s.y > 1)
        for (let i = 0; i < 8; i++) ok(BL + 53 + i * 84, y + 4, BL + 53 + i * 84, y - 4 + d * 0.6, K.sar, 4)
      kart(580, 30, 290, 150, [
        ["Raydan yükseklik", N(s.y, 1) + " cm", s.y > 5 ? K.yes : K.kir],
        ["Gereken güç", N((this.F(s) * s.v) / 3.6 / 1e6) + " MW", K.mav],
      ])
      E(
        !this.sp(s)
          ? "Süperiletkenlik bitti: tekerleklere indi"
          : s.v < 130
            ? "Düşük hız: tekerlek üstünde"
            : "Süperiletken mıknatıslarla havada",
        300,
        BT + 30,
        s.y > 3 ? "#0f8f5a" : "#e8412a",
        "#fff",
        18,
      )
    },
    gor: [
      yapT("Treni havalandır.", (s) => s.y > 5, { T: 20, v: 400 }, 2),
      olcT("Dört farklı hızda direnç kuvvetini kaydet. Veri’de x²’yi dene.", "v", [200, 300, 400, 600]),
      yapT("Soğutmayı boz: hangi sıcaklıkta düşüyor?", (s) => s.T >= 92 && s.y < 1, { T: 95 }, 3),
    ],
    son: "Süperiletken bobinde direnç sıfır olduğundan çok büyük akım kayıpsız döner ve güçlü alan üretir. Hareket eden tren, raydaki bobinlerde akım indükler; bu akımların alanı treni yukarı iter. Yüksek hızda asıl düşman hava direncidir. (92 K, yüksek sıcaklık süperiletkeni YBCO içindir; değerler yaklaşık modeldir.)",
    fm: "F_hava ∝ v²,  P = F·v ∝ v³",
    an: [
      [
        "Hız 300’den 600 km/sa’e çıkınca hava direncini yenmek için gereken güç kaç katına çıkar?",
        ["8", "2", "4", "16"],
        "P ∝ v³.",
      ],
      [
        "Vakum tüplü tren (hyperloop) düşüncesinin amacı nedir?",
        ["Hava direncini azaltmak", "Yer çekimini azaltmak", "Mıknatısı soğutmak", "Sesi yükseltmek"],
        "Havanın yoğunluğu düşürülür.",
      ],
    ],
    gun: "Japonya’da süperiletken maglev test treni 2015’te 603 km/sa hıza ulaştı.",
  })

  SIM("cd", {
    g,
    u,
    k: "12.6.5, 12.3.1",
    ad: "CD’nin gizli çizgileri",
    bg: "koyu",
    bag: "CD’nin arkasında gözle göremediğin binlerce iz var. Lazer işaretleyiciyi tutunca duvarda birkaç nokta beliriyor. O noktaların arası, izlerin arasını ele veriyor. DVD’yi dene, farkı gör.",
    soru: "Görünmeyecek kadar sık çizgilerin aralığı lazerle nasıl ölçülür?",
    tah: [
      "Çizgiler sıklaştıkça duvardaki noktalar nasıl değişir?",
      ["Birbirinden uzaklaşır", "Yaklaşır", "Değişmez", "Kaybolur"],
      "sinθ = λ/d; d küçülür, açı büyür.",
    ],
    v: () => ({ o: "cd", l: 650, L: 20 }),
    ui: [
      [
        "c",
        "o",
        "Örnek",
        [
          ["a", "Kırınım ağı (300/mm)"],
          ["cd", "CD"],
          ["dvd", "DVD"],
          ["tuy", "Kuş tüyü"],
        ],
      ],
      [
        "c",
        "l",
        "Lazer",
        [
          [650, "Kırmızı 650 nm"],
          [532, "Yeşil 532 nm"],
          [405, "Mor 405 nm"],
        ],
      ],
      ["s", "L", "Duvara uzaklık", 10, 60, 5, "cm"],
    ],
    d_: { a: 3.333, cd: 1.6, dvd: 0.74, tuy: 25 },
    th: (s, n = 1) => {
      const k = (n * s.l) / 1000 / SID.cd.d_[s.o]
      return k <= 1 ? asin(k) : null
    },
    ol: {
      l: ["Dalga boyu", "nm", (s) => +s.l, 0],
      q: ["1. nokta açısı", "°", (s) => (SID.cd.th(s) == null ? null : deg(SID.cd.th(s))), 1],
      x: ["Merkeze uzaklık", "cm", (s) => (SID.cd.th(s) == null ? null : s.L * tan(SID.cd.th(s))), 1],
      d: ["Hesaplanan iz aralığı", "µm", (s) => SID.cd.d_[s.o], 2],
    },
    gr: ["l", "q"],
    draw(s) {
      const c = renk(+s.l),
        x0 = 250,
        cy = 240,
        q = 7,
        xw = x0 + s.L * q
      R(xw, BT, 14, BB - BT, "#dfe4ea")
      R(40, cy - 20, 100, 40, "#26305a", 8)
      R(140, cy - 8, 10, 16, "#d8a83c")
      L(
        [
          [150, cy],
          [x0, cy],
        ],
        c,
        4,
      )
      if (s.o == "tuy")
        dondur(x0, cy, 0, () => {
          X.fillStyle = "#8fb6cf"
          X.beginPath()
          X.ellipse(0, 0, 14, 90, 0, 0, TAU)
          X.fill()
          L(
            [
              [0, -100],
              [0, 100],
            ],
            "#fff",
            2,
          )
        })
      else if (s.o == "a") R(x0 - 5, cy - 80, 10, 160, "#8a94a3", 2)
      else {
        X.fillStyle = gr(x0, cy - 110, x0, cy + 110, "#f77", "#fd7", "#7e8", "#6cf", "#b8f")
        X.beginPath()
        X.ellipse(x0, cy, 16, 110, 0, 0, TAU)
        X.fill()
        C(x0, cy, 8, "#141b4a")
      }
      for (let n = -4; n <= 4; n++) {
        const t = n ? this.th(s, abs(n)) : 0
        if (t == null) continue
        const y = cy + sign(n) * tan(t) * s.L * q,
          al = 1 / (1 + abs(n) * 0.7)
        const yy = clamp(y, BT - 200, BB + 200)
        const f = (yy - cy) / (y - cy || 1)
        L(
          [
            [x0, cy],
            [n ? x0 + (xw - x0) * f : xw, yy],
          ],
          alfa(c, al * 0.75),
          3,
        )
        if (abs(y - cy) < BB - cy) {
          C(xw, y, 9, c)
          C(xw, y, 26, rg(xw, y, 26, alfa(c, 0.7 * al), alfa(c, 0)))
          if (n) T("n=" + abs(n), xw + 24, y, { s: 14 })
        }
      }
      const t = this.th(s)
      kart(620 > xw + 70 ? 650 : xw + 50, 30, min(240, BR - xw - 60), 150, [
        ["1. nokta", t == null ? "yok" : N(s.L * tan(t), 1) + " cm", K.kir],
        ["açı", t == null ? "—" : N(deg(t), 1) + "°", K.mav],
      ])
    },
    gor: [
      olcT("Üç farklı lazerle CD’nin ilk noktasını kaydet.", "l", [405, 532, 650]),
      yapT("DVD’ye geç: noktalar nereye gitti?", (s) => s.o == "dvd", { o: "dvd" }),
      yapT(
        "Meydan okuma: ilk nokta merkeze 10 cm’den yakın olsun ama örnek CD, uzaklık en az 30 cm olsun.",
        (s) => {
          const t = SID.cd.th(s)
          return s.o == "cd" && s.L >= 30 && s.L * tan(t) < 10
        },
        { o: "cd", L: 30, l: 405 },
      ),
    ],
    son: "Düzenli ve sık çizgilerden yansıyan (ya da geçen) ışık, yalnızca yol farkının dalga boyunun tam katı olduğu yönlerde güçlenir. Açıdan çizgi aralığı bulunur: CD’de 1,6 µm, DVD’de 0,74 µm. Daha sık iz okumak için daha kısa dalga boylu lazer gerekir; Blu-ray bu yüzden mor-mavi lazer kullanır.",
    fm: "d·sinθ = n·λ",
    an: [
      [
        "Blu-ray diskin CD’den çok veri almasının fizikteki nedeni nedir?",
        [
          "Kısa dalga boylu lazerin daha küçük noktaya odaklanabilmesi",
          "Diskin daha büyük olması",
          "Daha hızlı dönmesi",
          "Plastiğinin farklı olması",
        ],
        "Kırınım, odak noktasının boyunu sınırlar.",
      ],
      [
        "CD beyaz ışıkta neden gökkuşağı gösterir?",
        [
          "Her rengin farklı açıda güçlenmesi nedeniyle",
          "Boyalı olduğu için",
          "Işığı soğurduğu için",
          "Mıknatıslı olduğu için",
        ],
        "θ, λ’ya bağlıdır.",
      ],
    ],
    gun: "Tavus kuşu tüyünün ve morpho kelebeğinin renkleri de boyadan değil, düzenli yapıdan gelir.",
  })

  // ---- Serbest mekanik tezgâh (Matter.js) ----
  const MT = () => Matter
  SIM("tezgah", {
    g: 0,
    u: "Serbest çalışma",
    k: "Serbest tasarım",
    ad: "Serbest mekanik tezgâhı",
    bg: "lab",
    bag: "Boş tezgâh senin. Bilye, blok, rampa, yay, sarkaç koy; yer çekimini, sürtünmeyi, esnekliği değiştir. Bir cisme dokun, hız-zaman grafiği çizilsin.",
    soru: "Kendi sorunu yaz: neyi değiştirirsen ne olur?",
    tah: [
      "Esneklik katsayısı 1’e yaklaşınca bilye ne yapar?",
      ["Neredeyse bırakıldığı yüksekliğe geri sıçrar", "Hiç sıçramaz", "Daha yavaş düşer", "Ağırlaşır"],
      "Enerji kaybı azalır.",
    ],
    v: () => ({ p: "t", gz: 9.8, mu: 0.2, e: 0.6, t: 0, h: [[0, 0, 0]] }),
    ui: [
      [
        "c",
        "p",
        "Eklemek için seç, sahneye dokun",
        [
          ["t", "Taşı"],
          ["b", "Bilye"],
          ["k", "Kutu"],
          ["a", "Ağır blok"],
          ["r", "Rampa"],
          ["y", "Yay"],
          ["s", "Sarkaç"],
          ["x", "Sil"],
        ],
      ],
      ["s", "gz", "Yer çekimi", 0, 25, 0.2, "m/s²"],
      ["s", "mu", "Sürtünme", 0, 1, 0.05, ""],
      ["s", "e", "Esneklik", 0, 1, 0.05, ""],
      ["b", "dz", "Domino"],
      ["b", "kl", "Kule"],
      ["b", "bs", "Temizle"],
    ],
    kur(s) {
      const M = MT()
      s.E = M.Engine.create()
      const W = M.World
      for (const [x, y, w, h] of [
        [450, GY + 35, 2400, 70],
        [-160, 0, 40, 1600],
        [1060, 0, 40, 1600],
      ])
        W.add(s.E.world, M.Bodies.rectangle(x, y, w, h, { isStatic: true, label: "yer", friction: 0.8 }))
      this.ek(s, "r", 190, GY - 60)
      this.ek(s, "b", 90, 120)
      this.ek(s, "k", 640, 300)
      this.ek(s, "s", 720, 90)
      s.sec = s.E.world.bodies.find((b) => b.label == "b")
    },
    ek(s, p, x, y) {
      const M = MT(),
        o = { friction: s.mu, restitution: s.e, frictionAir: 0.0005, label: p },
        A = (b) => {
          M.World.add(s.E.world, b)
          return b
        }
      if (p == "b") return A(M.Bodies.circle(x, y, 20, { ...o, density: 0.004 }))
      if (p == "k") return A(M.Bodies.rectangle(x, y, 44, 44, { ...o, density: 0.002 }))
      if (p == "a") return A(M.Bodies.rectangle(x, y, 60, 60, { ...o, density: 0.012 }))
      if (p == "r") {
        const b = M.Bodies.rectangle(x, y, 280, 14, { ...o, isStatic: true, angle: 0.42 })
        return A(b)
      }
      if (p == "y") {
        const b = M.Bodies.rectangle(x, y + 110, 50, 40, { ...o, density: 0.003 })
        A(b)
        return A(M.Constraint.create({ pointA: { x, y }, bodyB: b, stiffness: 0.012, length: 80, label: "y" }))
      }
      if (p == "s") {
        const b = M.Bodies.circle(x + 90, y + 130, 20, { ...o, density: 0.005 })
        A(b)
        return A(M.Constraint.create({ pointA: { x, y }, bodyB: b, stiffness: 1, length: 160, label: "s" }))
      }
    },
    act: {
      bs: (s) => {
        if (s.E) MT().World.clear(s.E.world, false)
        s.E = null
        SID.tezgah.kur(s)
        for (const b of [...s.E.world.bodies]) if (b.label != "yer") MT().World.remove(s.E.world, b)
        for (const c of [...s.E.world.constraints]) MT().World.remove(s.E.world, c)
        s.sec = null
      },
      dz: (s) => {
        if (!s.E) SID.tezgah.kur(s)
        for (let i = 0; i < 9; i++) {
          const M = MT()
          M.World.add(
            s.E.world,
            M.Bodies.rectangle(380 + i * 42, GY - 41, 12, 82, { label: "k", density: 0.002, friction: 0.4 }),
          )
        }
      },
      kl: (s) => {
        if (!s.E) SID.tezgah.kur(s)
        const M = MT()
        for (let j = 0; j < 5; j++)
          for (let i = 0; i < 5 - j; i++)
            M.World.add(
              s.E.world,
              M.Bodies.rectangle(560 + i * 48 + j * 24, GY - 23 - j * 46, 44, 44, {
                label: "k",
                density: 0.002,
                friction: 0.5,
              }),
            )
      },
    },
    ch(s, k) {
      if (!s.E) return
      if (k == "mu" || k == "e")
        for (const b of s.E.world.bodies)
          if (b.label != "yer") {
            b.friction = s.mu
            b.restitution = s.e
          }
    },
    ol: {
      v: ["Seçili cismin hızı", "m/s", (s) => (s.sec ? hypot(s.sec.velocity.x, s.sec.velocity.y) * 0.6 : null)],
      y: ["Yerden yükseklik", "m", (s) => (s.sec ? (GY - s.sec.position.y) / 100 : null)],
      n: ["Cisim sayısı", "", (s) => (s.E ? s.E.world.bodies.filter((b) => b.label != "yer").length : 0), 0],
    },
    gr: ["y", "v"],
    step(s, dt) {
      if (!MT()) return
      if (!s.E) this.kur(s)
      const M = MT()
      s.E.gravity.y = s.gz / 9.8
      s.E.gravity.scale = 0.00098
      // Hızlandırılmış gösterimde de kronometre ile aynı süreyi ilerlet.
      const steps = Math.ceil(dt * 60)
      for (let i = 0; i < steps; i++) M.Engine.update(s.E, (dt * 1000) / steps)
      s.t += dt
      if (s.sec && !s.E.world.bodies.includes(s.sec)) s.sec = null
      if (s.sec) {
        iz(s, s.t, hypot(s.sec.velocity.x, s.sec.velocity.y) * 0.6)
        while (s.h[0] && s.h[0][0] < s.t - 6) s.h.shift()
      }
    },
    draw(s) {
      if (!s.E) return
      for (const c of s.E.world.constraints) {
        const a = c.pointA,
          b = c.bodyB.position
        c.label == "y"
          ? yay(a.x, a.y, b.x, b.y - 18, 12, 12, "#c8281c")
          : L(
              [
                [a.x, a.y],
                [b.x, b.y],
              ],
              K.ink,
              3,
            )
        R(a.x - 26, a.y - 8, 52, 10, "#3a4256", 3)
      }
      for (const b of s.E.world.bodies) {
        if (b.label == "yer") continue
        const p = b.position
        if (b.circleRadius) {
          top_(p.x, p.y, b.circleRadius, b.label == "s" ? K.kir : "#8a94a8")
          dondur(p.x, p.y, b.angle, () =>
            L(
              [
                [0, 0],
                [b.circleRadius * 0.8, 0],
              ],
              "#fff8",
              2,
            ),
          )
        } else {
          const c = { r: "#5b657d", a: "#5a5e68", k: "#c98a4a", y: "#1f4fe0" }[b.label] || "#c98a4a"
          Pg(
            b.vertices.map((v) => [v.x, v.y]),
            c,
            mix(c, "#000022", 0.4),
            2,
          )
        }
        if (b == s.sec) {
          C(p.x, p.y, 34, null, K.sar, 3)
          const v = b.velocity
          ok(p.x, p.y, p.x + v.x * 7, p.y + v.y * 7, K.yes, 5)
        }
      }
      plot(610, BT + 110, 270, 150, [ser(s, 1, K.kir)], {
        xl: "süre (s)",
        yl: "hız (m/s)",
        x0: max(0, s.t - 6),
        x1: max(6, s.t),
        y0: 0,
      })
      if (s.p != "t")
        E(s.p == "x" ? "Silmek için cisme dokun" : "Koymak için boş yere dokun", 300, BT + 30, "#ffd24a")
    },
    drag(s, x, y, f) {
      if (!s.E) return
      const M = MT()
      if (f == "d") {
        const b = M.Query.point(
          s.E.world.bodies.filter((b) => b.label != "yer"),
          { x, y },
        )[0]
        if (s.p == "x") {
          if (b) {
            for (const c of [...s.E.world.constraints]) if (c.bodyB == b) M.World.remove(s.E.world, c)
            M.World.remove(s.E.world, b)
          }
          return
        }
        if (b) {
          s.sec = b
          s.h = []
          s.tt = b
          return
        }
        if (s.p != "t") {
          this.ek(s, s.p, x, y)
          ses(2)
        }
      } else if (s.tt) {
        if (f == "m") {
          const v = {
            x: clamp((x - s.tt.position.x) * 0.4, -22, 22),
            y: clamp((y - s.tt.position.y) * 0.4, -22, 22),
          }
          if (s.tt.isStatic) M.Body.setPosition(s.tt, { x, y })
          else M.Body.setVelocity(s.tt, v)
        } else s.tt = null
      }
    },
    gor: [
      yapT(
        "En az altı cisimlik bir düzenek kur.",
        (s) => s.E && s.E.world.bodies.filter((b) => b.label != "yer").length >= 6,
        {},
        0.5,
        "dz",
      ),
      yapT("Yer çekimini Ay’daki değere (1,6) indir.", (s) => abs(s.gz - 1.6) < 0.05, { gz: 1.6 }, 1),
      yapT("Yer çekimini sıfırla ve bir cismi it: hareketi nasıl?", (s) => s.gz == 0, { gz: 0 }, 1),
    ],
    son: "Burada kural yok, yalnızca fizik var. Bir değişken seç, ötekileri sabit tut, ölç ve arkadaşını ikna et.",
    fm: "Soru → değişken → ölçüm → kanıt",
    an: [
      [
        "Yer çekimi sıfırken itilen bilye ne yapar?",
        ["Çarpana kadar sabit hızla gider", "Hemen durur", "Yavaşlayarak durur", "Hızlanır"],
        "Eylemsizlik.",
      ],
      [
        "Yalnızca sürtünmenin etkisini görmek istiyorsan ne yapmalısın?",
        [
          "Diğer bütün ayarları sabit tutmalısın",
          "Hepsini birden değiştirmelisin",
          "Yer çekimini sıfırlamalısın",
          "Cismi değiştirmelisin",
        ],
        "Kontrollü deney.",
      ],
    ],
    gun: "Oyun motorları ve robot tasarım programları aynı hesap yöntemini kullanır.",
  })
}
