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
  K,
  L,
  N,
  PI,
  Pg,
  R,
  SID,
  SIM,
  T,
  TAU,
  X,
  YL,
  abs,
  alfa,
  ampul,
  araba,
  atan2,
  ayar,
  clamp,
  cos,
  cubuk,
  dondur,
  exp,
  eylem,
  floor,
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
  rad,
  rg,
  rnd,
  round,
  sar,
  ser,
  ses,
  sign,
  sin,
  sqrt,
  tutamak,
  yapT,
  yenile,
  zaman,
} from "./engine.js"

// 10. sınıf (Türkiye Yüzyılı Maarif Modeli)
{
  let g = 10,
    u = "Kuvvet ve hareket"
  const tren = (x, y, c) => {
    golge(x, y + 2, 90)
    R(x - 88, y - 58, 170, 48, c, 10)
    Pg(
      [
        [x + 70, y - 58],
        [x + 104, y - 26],
        [x + 104, y - 10],
        [x + 70, y - 10],
      ],
      c,
    )
    for (let i = 0; i < 5; i++) R(x - 76 + i * 30, y - 48, 22, 18, "#dff1ff", 4)
    R(x - 88, y - 24, 190, 5, "#fff")
    for (const d of [-60, -34, 34, 60]) C(x + d, y - 7, 8, "#26305a")
  }
  SIM("sabithiz", {
    g,
    u,
    k: "FİZ.10.1.1",
    ad: "Raylarda randevu",
    bg: "gok",
    bag: "Ankara garından önce banliyö treni, bir süre sonra da hızlı tren aynı yöne kalkıyor. Hareket memuru, hızlı trenin banliyöye nerede yetişeceğini bilmek zorunda; makası oraya hazırlayacak.",
    soru: "Konum-zaman grafiğindeki iki doğrunun kesiştiği nokta ne anlatır?",
    tah: [
      "Sabit hızlı hareketin konum-zaman grafiği nasıldır?",
      ["Eğimi hıza eşit bir doğru", "Yatay bir doğru", "Parabol", "Çember"],
      "Eşit sürede eşit yol alındığı için doğru oluşur.",
    ],
    v: () => ({ v1: 60, v2: 120, b: 30, t: 0, go: 0, h: [[0, 0, 0]] }),
    rs: 1,
    ui: [
      ["b", "go", "Trenleri kaldır"],
      ["s", "v1", "Banliyö hızı", 40, 100, 10, "km/sa"],
      ["s", "v2", "Hızlı tren hızı", 80, 250, 10, "km/sa"],
      ["s", "b", "Hızlı trenin gecikmesi", 0, 60, 10, "dk"],
    ],
    act: { go: (s) => (s.go = 1) },
    xs: (s) => [(s.v1 * s.t) / 60, max(0, (s.v2 * (s.t - s.b)) / 60)],
    ol: {
      t: ["Süre", "dk", (s) => s.t, 0],
      x1: ["Banliyö konumu", "km", (s) => SID.sabithiz.xs(s)[0], 1],
      x2: ["Hızlı tren konumu", "km", (s) => SID.sabithiz.xs(s)[1], 1],
      f: ["Aralarındaki uzaklık", "km", (s) => abs(SID.sabithiz.xs(s)[0] - SID.sabithiz.xs(s)[1]), 1],
    },
    gr: ["t", "x1"],
    step(s, dt) {
      if (!s.go || s.t >= 120) return
      s.t = min(120, s.t + dt * 10)
      const [a, b] = this.xs(s)
      iz(s, s.t, a, b)
      if (!s.y && b >= a && s.t > s.b) {
        s.y = [s.t, a]
      }
    },
    draw(s) {
      const [a, b] = this.xs(s),
        q = (x) => 90 + x * 3.6 * (200 / max(200, a, b))
      for (const y of [GY - 4, GY + 58]) {
        R(BL, y, BR - BL, 5, "#5b4a3a")
        for (let i = 0; i < 40; i++) R(BL + i * 40, y + 5, 18, 6, "#8a6a4a")
      }
      tren(q(a), GY - 4, K.tur)
      tren(q(b), GY + 58, K.kir)
      E("banliyö " + N(a, 0) + " km", q(a), GY - 78)
      E("hızlı tren " + N(b, 0) + " km", q(b) + 10, GY + 84)
      plot(40, 24, 440, 240, [ser(s, 1, K.tur, "banliyö"), ser(s, 2, K.kir, "hızlı tren")], {
        xl: "süre (dk)",
        yl: "konum (km)",
        x1: 120,
        y1: max(200, a, b),
      })
      if (s.y) {
        R(520, 50, 330, 96, "#fff", 12)
        T("Yetişme anı", 540, 78, { b: 1, s: 18 })
        T(N(s.y[0], 0) + ". dakika, " + N(s.y[1], 0) + " km", 540, 114, { s: 24, b: 1, c: K.kir })
      }
    },
    gor: [
      yapT("Trenleri kaldır ve yetişme anını grafikten oku.", (s) => !!s.y, {}, 9, "go"),
      olcT(
        "Banliyönün hareketini en az dört farklı anda kaydet, sonra Veri sekmesinde eğimi bul.",
        "t",
        [1, 2, 3, 4],
      ).with(2, () => {
        yenile()
        eylem("go")
        for (let i = 0; i < 4; i++) {
          kos(1)
          kaydet()
        }
      }),
      yapT(
        "Meydan okuma: makas 80. km’de (±3 km). Yetişme tam orada olsun.",
        (s) => s.y && abs(s.y[1] - 80) <= 3,
        { v1: 80, v2: 160, b: 30 },
        9,
        "go",
      ),
    ],
    son: "Sabit hızda konum zamanla doğrusal artar, grafiğin eğimi hızdır. Doğruların kesişme noktası iki cismin aynı anda aynı yerde olduğunu gösterir.",
    fm: "Δx = v · Δt",
    an: [
      [
        "Konum-zaman grafiğinde K ve L doğruları paralel ama başlangıç noktaları farklı. Bu araçlar için hangisi doğrudur?",
        [
          "Aralarındaki uzaklık hiç değişmez",
          "L, K’ye sonunda yetişir",
          "K’nin hızı daha büyüktür",
          "İkisi de duruyordur",
        ],
        "Eğimler eşit, yani hızlar eşittir.",
      ],
      [
        "Hız koridorunda 12 km’lik yolu 6 dakikada geçen araç, girişte ve çıkışta 90 km/sa ile ölçülüyor. Sınır 110 km/sa ise ne söylenir?",
        [
          "Ortalama hızı 120 km/sa’tir, sınırı aşmıştır",
          "Kural ihlali yoktur",
          "Ortalama hızı 90 km/sa’tir",
          "Bilgi yetersizdir",
        ],
        "12 km / 0,1 sa = 120 km/sa.",
      ],
    ],
    gun: "Hız koridorları ortalama hızı ölçtüğü için yalnızca kamera önünde yavaşlamak işe yaramaz.",
  })

  SIM("ivme", {
    g,
    u,
    k: "FİZ.10.1.2, 10.1.3",
    ad: "Gaz pedalının üç grafiği",
    bg: "yol",
    bag: "Elektrikli bir aracın test sürüşündesin. Gösterge panelinde üç grafik aynı anda çiziliyor: konum, hız ve ivme. Pedala dokunuşunun üçünde de farklı bir iz bıraktığını göreceksin.",
    soru: "Hız-zaman grafiğinin eğimi ve altındaki alan neyi verir?",
    tah: [
      "Durgun hâlden sabit ivmeyle kalkan araç 1 s’de 2 m yol alıyor. 3 s’de kaç m alır?",
      ["18", "6", "12", "9"],
      "Yol sürenin karesiyle artar: 2·3² = 18.",
    ],
    v: () => ({ v0: 0, a: 3, t: 0, go: 0, h: [[0, 0, 0, 3]] }),
    rs: 1,
    ui: [
      ["b", "go", "Sürüşü başlat"],
      ["s", "v0", "İlk hız", 0, 20, 2, "m/s"],
      ["s", "a", "İvme", -5, 5, 0.5, "m/s²"],
    ],
    act: {
      go: (s) => {
        s.go = 1
        s.h = [[0, 0, s.v0, s.a]]
      },
    },
    ts: (s) => (s.a < 0 ? min(s.t, -s.v0 / s.a) : s.t),
    ol: {
      t: ["Süre", "s", (s) => SID.ivme.ts(s)],
      a: ["İvme", "m/s²", (s) => s.a],
      v: ["Hız", "m/s", (s) => s.v0 + s.a * SID.ivme.ts(s)],
      x: [
        "Konum",
        "m",
        (s) => {
          const t = SID.ivme.ts(s)
          return s.v0 * t + 0.5 * s.a * t * t
        },
        1,
      ],
    },
    gr: ["t", "x"],
    step(s, dt) {
      if (!s.go || s.t >= 8) return
      s.t = min(8, s.t + dt)
      const t = this.ts(s),
        dur = t < s.t
      iz(s, s.t, s.v0 * t + 0.5 * s.a * t * t, s.v0 + s.a * t, dur ? 0 : s.a)
    },
    draw(s) {
      const t = this.ts(s),
        x = s.v0 * t + 0.5 * s.a * t * t,
        v = s.v0 + s.a * t,
        m = max(60, x * 1.15),
        q = (d) => 90 + (d / m) * 700
      for (let i = 0; i <= 6; i++) {
        L(
          [
            [q((m * i) / 6), GY],
            [q((m * i) / 6), GY + 12],
          ],
          "#fff",
          3,
        )
        T(N((m * i) / 6, 0) + (i == 6 ? " m" : ""), q((m * i) / 6), GY + 26, { a: "center", c: "#fff", s: 14 })
      }
      for (let i = 0; i < t; i++) {
        const X_ = s.v0 * i + 0.5 * s.a * i * i
        C(q(X_), GY + 40, 5, K.sar)
      }
      araba(q(x), GY + 4, K.kir)
      if (v > 0.1) ok(q(x) + 66, GY - 28, q(x) + 66 + v * 4, GY - 28, K.mav, 7, "v")
      if (s.a && s.go) ok(q(x), GY - 78, q(x) + s.a * 14, GY - 78, K.kir, 6, "a")
      const w = 276
      plot(20, 24, w, 210, [ser(s, 1, K.yes)], { xl: "t (s)", yl: "konum (m)", x1: 8 })
      plot(312, 24, w, 210, [ser(s, 2, K.mav)], { xl: "t (s)", yl: "hız (m/s)", x1: 8 })
      plot(604, 24, w, 210, [ser(s, 3, K.kir)], { xl: "t (s)", yl: "ivme (m/s²)", x1: 8, y0: -5, y1: 5 })
      E("Sarı noktalar 1 s arayla bırakıldı", 450, 266, "#ffd24a")
    },
    gor: [
      yapT(
        "Durgun hâlden hızlan ve üç grafiğin biçimini karşılaştır.",
        (s) => s.v0 == 0 && s.a > 0 && s.t > 5,
        { v0: 0, a: 3 },
        5.5,
        "go",
      ),
      yapT(
        "Yavaşlayan hareketi dene: araç dursun.",
        (s) => s.a < 0 && s.v0 > 0 && SID.ivme.ts(s) < s.t,
        { v0: 20, a: -4 },
        6,
        "go",
      ),
      olcT("Durgun kalkışta dört farklı anda ölçüm kaydet. Veri’de x ekseni için t² seç.", "t", [1, 2, 3, 4]).with(
        2,
        () => {
          ayar("v0", 0)
          ayar("a", 3)
          yenile()
          eylem("go")
          for (let i = 0; i < 4; i++) {
            kos(1.2)
            kaydet()
          }
        },
      ),
    ],
    son: "Sabit ivmede hız zamanla doğrusal, konum zamanın karesiyle değişir. Hız-zaman grafiğinin eğimi ivmeyi, altındaki alan yer değiştirmeyi verir.",
    fm: "v = v₀ + a·t,  Δx = v₀·t + ½·a·t²",
    an: [
      [
        "Hız-zaman grafiği zaman eksenini kesip aşağı geçiyor. Kesme noktasında ne olur?",
        [
          "Cisim bir an durup yön değiştirir",
          "Cisim başladığı yere döner",
          "İvme sıfır olur",
          "Cisim en hızlı hâldedir",
        ],
        "Hız sıfırdır, işareti değişince yön de değişir.",
      ],
      [
        "Bir araçta ivme negatif iken sürat artıyorsa ne söylenebilir?",
        ["Araç negatif yönde hızlanıyordur", "Araç yavaşlıyordur", "Araç duruyordur", "Bu olanaksızdır"],
        "Hız ile ivme aynı işaretliyse sürat artar.",
      ],
    ],
    gun: "Araç katalogundaki “0-100 km/sa: 7 s” bilgisi ortalama ivmenin (≈4 m/s²) başka bir ifadesidir.",
  })

  const YZ = { ku: ["Kuru asfalt", 7.5], is: ["Islak asfalt", 4.5], bu: ["Buzlu yol", 1.5] }
  SIM("fren", {
    g,
    u,
    k: "FİZ.10.1.3",
    ad: "Top yola kaçtı: durma mesafesi",
    bg: "yol",
    bag: "Okul bölgesinde yola bir top yuvarlanıyor. Sürücünün gözüyle ayağı arasında geçen süre ve yolun hâli, aracın nerede duracağını belirliyor. 45 m ileride bir yaya geçidi var.",
    soru: "Hız iki katına çıkınca durma mesafesi neden iki kattan fazla artar?",
    tah: [
      "Aynı yolda hızı 2 katına çıkan aracın yalnızca fren mesafesi kaç katına çıkar?",
      ["4", "2", "3", "√2"],
      "Fren mesafesi hızın karesiyle orantılıdır.",
    ],
    v: () => ({ v: 50, r: 1, y: "ku", t: 0, go: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "Topu gördü: fren!"],
      ["s", "v", "Aracın hızı", 30, 120, 10, "km/sa"],
      ["s", "r", "Tepki süresi", 0.5, 2.5, 0.25, "s"],
      ["c", "y", "Yol", Object.entries(YZ).map(([k, v]) => [k, v[0]])],
    ],
    act: {
      go: (s) => {
        s.t = 0
        s.go = 1
      },
    },
    hs(s) {
      const v = s.v / 3.6,
        a = YZ[s.y][1],
        d1 = v * s.r,
        d2 = (v * v) / 2 / a,
        tt = s.r + v / a,
        t = min(s.t, tt)
      return {
        d1,
        d2,
        d: d1 + d2,
        x: t < s.r ? v * t : d1 + v * (t - s.r) - 0.5 * a * (t - s.r) ** 2,
        dur: s.go && s.t >= tt,
        fr: t >= s.r,
      }
    },
    ol: {
      v: ["Hız", "km/sa", (s) => s.v, 0],
      r: ["Tepki süresi", "s", (s) => s.r],
      d1: ["Tepki mesafesi", "m", (s) => SID.fren.hs(s).d1, 1],
      d2: ["Fren mesafesi", "m", (s) => SID.fren.hs(s).d2, 1],
      d: ["Durma mesafesi", "m", (s) => SID.fren.hs(s).d, 1],
    },
    gr: ["v", "d2"],
    step(s, dt) {
      if (s.go) s.t += dt
    },
    draw(s) {
      const h = this.hs(s),
        m = max(60, h.d + 12),
        q = (d) => 110 + (d / m) * 700
      for (let i = 0; i < 7; i++) R(q(45) + i * 0 - 24, GY + 12 + i * 13, 48, 7, "#fff")
      E("45 m", q(45) + 4, GY - 44)
      C(q(45) + 4, GY - 12, 12, K.tur, "#fff", 3)
      R(q(0), GY + 68, q(min(h.x, h.d1)) - q(0), 12, K.sar, 4)
      if (h.fr) R(q(h.d1), GY + 68, q(h.x) - q(h.d1), 12, K.kir, 4)
      araba(q(h.x) - 60, GY + 4, h.fr && !h.dur ? "#c01c1c" : K.mav)
      if (h.fr && !h.dur)
        for (let i = 0; i < 4; i++) C(q(h.x) - 100 - i * 13, GY - 4 - rnd() * 10, 6 + i * 3, "#ffffff77")
      cubuk(
        40,
        30,
        300,
        230,
        [
          ["Tepki", h.d1, K.sar],
          ["Fren", h.d2, K.kir],
          ["Toplam", h.d, K.mav],
        ],
        max(60, h.d * 1.1),
        " m",
      )
      R(370, 30, 490, 92, "#fff", 12)
      if (h.dur) {
        const e = h.d <= 45
        T(e ? "Geçitten önce durdu." : "Geçidi aştı!", 392, 60, { s: 23, b: 1, c: e ? K.yes : K.kir })
        T(`${N(s.v, 0)} km/sa, ${YZ[s.y][0].toLowerCase()}: ${N(h.d, 1)} m’de durdu.`, 392, 96)
      } else {
        T(
          s.go ? (h.fr ? "Fren yapılıyor" : "Sürücü henüz frene basmadı") : "Hızı ve yolu seç, sonra “fren” de.",
          392,
          60,
          { s: 20, b: 1 },
        )
        T("Sarı: tepki mesafesi, kırmızı: fren mesafesi", 392, 96)
      }
    },
    gor: [
      yapT(
        "50 km/sa ile kuru yolda dene.",
        (s) => s.go && SID.fren.hs(s).dur && s.v == 50,
        { v: 50, y: "ku" },
        6,
        "go",
      ),
      olcT("Dört farklı hızda ölçüm kaydet. Veri’de v² seçince ne oluyor?", "v", [40, 60, 80, 100]),
      yapT(
        "Buzlu yolda 45 m’den önce durabilen en yüksek hızı bul.",
        (s) => s.go && SID.fren.hs(s).dur && s.y == "bu" && SID.fren.hs(s).d <= 45 && s.v >= 30,
        { y: "bu", v: 30, r: 1 },
        9,
        "go",
      ),
    ],
    son: "Tepki mesafesi hızla doğru orantılı, fren mesafesi hızın karesiyle orantılıdır. Islak ve buzlu yolda ivme küçüldüğü için fren mesafesi büyür. Telefona bakmak tepki süresini uzatır; araç o sürede hiç yavaşlamaz.",
    fm: "d = v·t_tepki + v² / (2a)",
    an: [
      [
        "Sürücü telefona bakınca tepki süresi 1 s’den 2,5 s’ye çıkıyor. 72 km/sa hızda durma mesafesi kaç metre uzar?",
        ["30", "20", "50", "15"],
        "72 km/sa = 20 m/s; 20·1,5 = 30 m.",
      ],
      [
        "Fren mesafesi-hız grafiği neden doğru değil, giderek dikleşen bir eğridir?",
        [
          "Mesafe hızın karesine bağlı olduğu için",
          "Tepki süresi hızla arttığı için",
          "Aracın kütlesi arttığı için",
          "İvme sıfır olduğu için",
        ],
        "v² = 2aΔx bağıntısından.",
      ],
    ],
    gun: "Okul önlerinde sınırın 30 km/sa olması, durma mesafesini üç arabalık boya kadar indirir.",
  })

  u = "Enerji"
  SIM("is", {
    g,
    u,
    k: "FİZ.10.2.1",
    ad: "Kızak çekme yarışı: iş",
    bg: "kar",
    bag: "Sarıkamış’ta iki arkadaş kızağı aynı yere kadar çekiyor. Biri ipi yere paralel, öteki omzuna alıp yukarı doğru çekiyor. İkisi de aynı kuvveti uyguluyor ama aynı işi yapmıyor.",
    soru: "Yapılan iş kuvvet-yer değiştirme grafiğinde nerede saklıdır?",
    tah: [
      "Ağır bir çantayı yatay yolda sabit hızla taşırken çantayı yukarı tutan kuvvetin yaptığı iş nedir?",
      ["Sıfır", "Ağırlık × yol", "Ağırlık × yükseklik", "Sonsuz"],
      "Kuvvet yer değiştirmeye diktir.",
    ],
    v: () => ({ F: 60, q: 0, b: "s", x: 0, W: 0, go: 0, h: [[0, 60]] }),
    rs: 1,
    ui: [
      ["b", "go", "Çek"],
      ["s", "F", "Kuvvet", 20, 100, 10, "N"],
      ["s", "q", "İpin yatayla açısı", 0, 90, 15, "°"],
      [
        "c",
        "b",
        "Kuvvetin değişimi",
        [
          ["s", "Sabit"],
          ["a", "Azalan"],
          ["r", "Artan"],
        ],
      ],
    ],
    act: {
      go: (s) => {
        s.go = 1
        s.h = [[0, SID.is.f(s, 0)]]
      },
    },
    f: (s, x) => (s.b == "s" ? s.F : s.b == "a" ? s.F * (1 - x / 20) : (s.F * x) / 20) * cos(rad(s.q)),
    ol: {
      F: ["Kuvvet", "N", (s) => s.F, 0],
      q: ["Açı", "°", (s) => s.q, 0],
      x: ["Yer değiştirme", "m", (s) => s.x, 1],
      W: ["Yapılan iş", "J", (s) => s.W, 0],
    },
    gr: ["x", "W"],
    step(s, dt) {
      if (!s.go || s.x >= 20 || s.q >= 90) return
      const d = min(20 - s.x, 4 * dt)
      s.W += this.f(s, s.x + d / 2) * d
      s.x += d
      iz(s, s.x, this.f(s, s.x))
    },
    draw(s) {
      const x = 130 + s.x * 24,
        a = rad(s.q)
      for (let i = 0; i <= 20; i += 5) {
        L(
          [
            [130 + i * 24, GY + 30],
            [130 + i * 24, GY + 42],
          ],
          K.ink,
          2,
        )
        T(i + (i == 20 ? " m" : ""), 130 + i * 24, GY + 56, { a: "center", s: 14 })
      }
      golge(x, GY + 22, 60)
      L(
        [
          [x - 58, GY + 18],
          [x + 44, GY + 18],
          [x + 60, GY + 4],
        ],
        "#7a4a2a",
        7,
      )
      R(x - 46, GY - 8, 88, 12, K.kir, 4)
      L(
        [
          [x - 34, GY + 4],
          [x - 34, GY + 16],
        ],
        "#7a4a2a",
        5,
      )
      L(
        [
          [x + 26, GY + 4],
          [x + 26, GY + 16],
        ],
        "#7a4a2a",
        5,
      )
      insan(x - 6, GY - 8, 74, K.mor)
      const L0 = 110,
        hx = x + 52 + cos(a) * L0,
        hy = GY - 2 - sin(a) * L0
      L(
        [
          [x + 52, GY - 2],
          [hx, hy],
        ],
        "#5b3a1a",
        4,
      )
      if (s.q < 80) insan(hx + 18, GY + 20, 118, K.mav, { w: s.go && s.x < 20 ? zaman * 8 : 0 })
      ok(x + 52, GY - 2, x + 52 + cos(a) * (30 + s.F), GY - 2 - sin(a) * (30 + s.F), K.kir, 8, "F")
      if (s.q && s.q < 90) ok(x + 52, GY - 2, x + 52 + cos(a) * (30 + s.F), GY - 2, K.yes, 5, "Fₓ")
      const p = plot(460, 40, 400, 220, [], {
        xl: "yer değiştirme (m)",
        yl: "yola paralel kuvvet (N)",
        x1: 20,
        x0: 0,
        y0: 0,
        y1: 100,
      })
      if (s.h?.length > 1) {
        Pg([[p.fx(0), p.fy(0)], ...s.h.map((q) => [p.fx(q[0]), p.fy(q[1])]), [p.fx(s.x), p.fy(0)]], "#e8412a55")
        L(
          s.h.map((q) => [p.fx(q[0]), p.fy(q[1])]),
          K.kir,
          3.5,
        )
      }
      E("Alan = iş = " + N(s.W, 0) + " J", 660, 288, "#e8412a", "#fff", 20)
    },
    gor: [
      yapT("Kızağı yatay iple 20 m çek.", (s) => s.x >= 20 && s.q == 0, { q: 0 }, 5.2, "go"),
      olcT("Aynı kuvvetle dört farklı açıda işi kaydet.", "q", [0, 30, 60, 75], 5.2, "go"),
      yapT(
        "Kuvveti “azalan” yap. Alan üçgene dönüşünce işi önce kafadan hesapla.",
        (s) => s.b == "a" && s.x >= 20,
        { q: 0, b: "a" },
        5.2,
        "go",
      ),
      yapT(
        "Meydan okuma: iş sıfır olsun ama kuvvet 100 N olsun.",
        (s) => s.F == 100 && s.q == 90 && s.go,
        { F: 100, q: 90 },
        1,
        "go",
      ),
    ],
    son: "İş, kuvvetin yer değiştirme doğrultusundaki bileşeniyle yer değiştirmenin çarpımıdır. Kuvvet değişse bile kuvvet-yer değiştirme grafiğinin altındaki alan işi verir.",
    fm: "W = F · Δx (paralelken),  genel: grafiğin alanı",
    an: [
      [
        "Kuvvet 0’dan 40 N’a düzgün artarak cismi 5 m götürüyor. İş kaç J?",
        ["100", "200", "40", "8"],
        "Üçgenin alanı: ½·5·40 = 100.",
      ],
      [
        "Duvara var gücüyle iten ama duvarı kıpırdatamayan kişi duvar üzerinde ne kadar iş yapar?",
        ["Sıfır", "Kuvveti kadar", "Terlediği kadar", "Kuvvet × süre"],
        "Yer değiştirme yoktur; harcadığı enerji kaslarında ısıya dönüşür.",
      ],
    ],
    gun: "Bisiklette vites, aynı işi daha küçük kuvvetle ama daha uzun yolda yapmanı sağlar.",
  })

  SIM("guc", {
    g,
    u,
    k: "FİZ.10.2.2",
    ad: "Şantiyede vinç ihalesi",
    bg: "yol",
    bag: "İki vinç firması aynı beton bloğu aynı kata çıkarıyor. İkisinin yaptığı iş aynı, ama biri iki kat hızlı. Müteahhit “güçlü” olanı istiyor. Peki güç ne demek?",
    soru: "Aynı işi yapan iki makine hangi bakımdan farklı olabilir?",
    tah: [
      "Aynı yükü aynı yüksekliğe yarı sürede çıkaran vincin gücü nasıldır?",
      ["İki kat büyük", "Yarısı kadar", "Aynı", "Dört kat büyük"],
      "Güç, işin süreye oranıdır.",
    ],
    v: () => ({ m: 500, h: 20, P: 10, t: 0, go: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "Kaldır"],
      ["s", "m", "Yükün kütlesi", 200, 1000, 100, "kg"],
      ["s", "h", "Yükseklik", 5, 30, 5, "m"],
      ["s", "P", "Motorun gücü", 5, 30, 5, "kW"],
    ],
    act: {
      go: (s) => {
        s.go = 1
        s.t = 0
      },
    },
    tt: (s) => (s.m * 9.8 * s.h) / (s.P * 1000),
    ol: {
      m: ["Kütle", "kg", (s) => s.m, 0],
      h: ["Yükseklik", "m", (s) => s.h, 0],
      W: ["Yapılan iş", "kJ", (s) => (s.m * 9.8 * s.h) / 1000, 1],
      t: ["Kaldırma süresi", "s", (s) => (s.go && s.t >= SID.guc.tt(s) ? SID.guc.tt(s) : null), 1],
      P: ["Güç", "kW", (s) => s.P, 0],
    },
    gr: ["P", "t"],
    step(s, dt) {
      if (s.go) s.t = min(this.tt(s), s.t + dt * 2)
    },
    draw(s) {
      const f = s.go ? s.t / this.tt(s) : 0,
        q = 11,
        x = 420,
        y = GY - f * s.h * q
      for (let i = 0; i < 6; i++) {
        R(560, GY - (i + 1) * 55, 220, 51, i % 2 ? "#e2b48a" : "#d8a274")
        for (let j = 0; j < 5; j++) R(574 + j * 42, GY - (i + 1) * 55 + 12, 26, 26, "#bfe3ff")
      }
      L(
        [
          [180, GY],
          [180, 40],
        ],
        "#f0b01e",
        20,
      )
      for (let i = 0; i < 9; i++)
        L(
          [
            [172, GY - i * 42],
            [188, GY - 42 - i * 42],
          ],
          "#a56f00",
          3,
        )
      L(
        [
          [80, 60],
          [500, 60],
        ],
        "#f0b01e",
        14,
      )
      L(
        [
          [180, 20],
          [80, 60],
        ],
        "#5b688f",
        4,
      )
      L(
        [
          [180, 20],
          [490, 60],
        ],
        "#5b688f",
        4,
      )
      R(70, 60, 60, 46, "#5b688f", 4)
      R(160, 64, 44, 44, "#e8412a", 5)
      L(
        [
          [x, 66],
          [x, y - 60],
        ],
        K.ink,
        3,
      )
      const w = 40 + s.m * 0.045
      L(
        [
          [x, y - 60],
          [x - w / 2, y - 30],
        ],
        K.ink,
        2,
      )
      L(
        [
          [x, y - 60],
          [x + w / 2, y - 30],
        ],
        K.ink,
        2,
      )
      kutu(x - w / 2, y - 30, w, 30, "#a5adbd")
      L(
        [
          [500, GY - s.h * q],
          [560, GY - s.h * q],
        ],
        K.kir,
        3,
        [7, 5],
      )
      E(s.h + " m", 528, GY - s.h * q - 16, "#e8412a", "#fff")
      E(N(f * s.h, 1) + " m", x - w / 2 - 40, y - 14)
      R(30, GY - 120, 120, 64, "#26305a", 9)
      T("süre", 90, GY - 102, { a: "center", c: "#fff", s: 14 })
      T(N(s.t, 1) + " s", 90, GY - 78, { a: "center", c: K.sar, s: 24, b: 1 })
    },
    gor: [
      yapT("Yükü çıkar ve süreyi oku.", (s) => s.go && s.t >= SID.guc.tt(s), {}, 8, "go"),
      olcT("Aynı yük için dört farklı güçte süreyi kaydet.", "P", [5, 10, 20, 30], 12, "go"),
      yapT(
        "Meydan okuma: 1000 kg yükü 30 m’ye 10 s’den kısa sürede çıkar.",
        (s) => s.go && s.m == 1000 && s.h == 30 && SID.guc.tt(s) < 10 && s.t >= SID.guc.tt(s),
        { m: 1000, h: 30, P: 30 },
        8,
        "go",
      ),
    ],
    son: "Yük ve yükseklik aynıysa yapılan iş aynıdır. Güç, birim zamanda yapılan iştir; güç büyüdükçe süre kısalır. (Model, kayıpsız motor ve sabit hız kabul eder.)",
    fm: "P = W / t,  W = m·g·h",
    an: [
      [
        "Süre-güç grafiği ters orantı eğrisi çiziyor. Doğru elde etmek için yatay eksene ne konmalı?",
        ["1/P", "P²", "√P", "W"],
        "t = W·(1/P): eğim yapılan işi verir.",
      ],
      [
        "Elektrik faturasındaki kWh hangi niceliğin birimidir?",
        ["Enerji", "Güç", "Kuvvet", "Akım"],
        "Güç × süre = enerji. 1 kWh = 3,6 MJ.",
      ],
    ],
    gun: "2 kW’lık su ısıtıcının 1 kW’lıktan daha çabuk kaynatması ama neredeyse aynı enerjiyi harcaması buna örnektir.",
  })

  SIM("ray", {
    g,
    u,
    k: "FİZ.10.2.3, 10.2.4",
    ad: "Hız treni mühendisi",
    bg: "gok",
    bag: "Lunapark yeni bir hız treni istiyor. Tepelerin yüksekliğini sen çiziyorsun. Vagonun motoru yok: ilk tepeden bırakılacak ve bütün yolu enerjisiyle gidecek.",
    soru: "İkinci tepe ilkinden yüksek olabilir mi?",
    tah: [
      "Sürtünmesiz rayda vagon en hızlı nerededir?",
      ["En alçak noktada", "En yüksek noktada", "Rayın ortasında", "Her yerde aynı hızda"],
      "Potansiyel enerji en küçükken kinetik enerji en büyüktür.",
    ],
    v: () => ({ y: [34, 8, 22, 5, 15, 3], x: 0, v: 0, go: 0, mu: 0, E0: 0, k: 0 }),
    rk: ["y"],
    rs: 1,
    ui: [
      ["b", "go", "Vagonu bırak"],
      ["s", "mu", "Sürtünme", 0, 1, 0.1, ""],
      ["s", "m", "Vagonun kütlesi", 200, 800, 100, "kg"],
    ],
    act: {
      go: (s) => {
        s.x = 0
        s.v = 0.6
        s.k = 0
        s.go = 1
        s.b = 0
      },
    },
    yy(s, x) {
      const p = s.y,
        i = clamp(floor(x), 0, 4),
        t = clamp(x - i, 0, 1),
        k = (1 - cos(PI * t)) / 2
      return lerp(p[i], p[i + 1], k)
    },
    ol: {
      h: ["Yükseklik", "m", (s) => SID.ray.yy(s, s.x), 1],
      v: ["Sürat", "m/s", (s) => abs(s.v), 1],
      Ep: ["Potansiyel enerji", "kJ", (s) => ((s.m || 400) * 9.8 * SID.ray.yy(s, s.x)) / 1000, 0],
      Ek: ["Kinetik enerji", "kJ", (s) => (0.5 * (s.m || 400) * s.v ** 2) / 1000, 0],
      Q: ["Isıya dönüşen", "kJ", (s) => ((s.m || 400) * s.k) / 1000, 0],
    },
    gr: ["h", "Ek"],
    step(s, dt) {
      if (!s.go) return
      const D = 30
      for (let n = 0; n < 6; n++) {
        const h = dt / 6,
          e = 1e-3,
          m = (this.yy(s, s.x + e) - this.yy(s, s.x - e)) / (2 * e * D),
          c = 1 / sqrt(1 + m * m)
        const f = s.mu * 0.55 * sign(s.v),
          a = -9.8 * m * c - f
        const d = s.v * h
        s.v += a * h
        s.k += abs(f * d)
        s.x += (d * c) / D
        if (s.v < -0.4) s.b = 2
        if (s.x < 0) {
          s.x = 0
          s.v = 0
          s.go = 0
          s.b = 2
        }
        if (s.x >= 5) {
          s.x = 5
          s.go = 0
          s.b = 1
        }
        if (abs(s.v) < 0.02 && abs(a) < 0.6) {
          s.go = 0
          s.b = 2
        }
      }
    },
    draw(s) {
      const q = (x, y) => [70 + x * 122, GY - 8 - y * 8.2],
        p = []
      for (let x = 0; x <= 5.001; x += 0.04) p.push(q(x, this.yy(s, x)))
      for (let x = 0; x <= 5; x += 0.25) {
        const a = q(x, this.yy(s, x))
        L([a, [a[0], GY]], "#ffffffbb", 5)
      }
      L([q(0, s.y[0]), q(5, s.y[0])], K.mav, 2, [8, 7])
      E("başlangıç yüksekliği", 590, q(0, s.y[0])[1] - 15)
      L(
        p.map((a) => [a[0], a[1] + 6]),
        "#8b1f12",
        5,
      )
      L(p, K.kir, 7)
      s.y.forEach((y, i) => {
        if (i) tutamak(...q(i, y))
        E(N(y, 0) + " m", q(i, y)[0], q(i, y)[1] + 32, "#fff", K.ink, 14)
      })
      const a = q(s.x, this.yy(s, s.x)),
        b = q(s.x + 0.02, this.yy(s, s.x + 0.02))
      dondur(a[0], a[1] - 4, s.x >= 5 ? 0 : atan2(b[1] - a[1], b[0] - a[0]), () => {
        R(-28, -24, 56, 20, K.sar, 7)
        for (const d of [-13, 11]) {
          C(d, -32, 7, "#f2bf96")
          R(d - 7, -26, 14, 9, K.mav, 3)
        }
        C(-17, -3, 6, K.ink)
        C(17, -3, 6, K.ink)
      })
      const m = s.m || 400,
        Ep = m * 9.8 * this.yy(s, s.x),
        Ek = 0.5 * m * s.v ** 2,
        Et = m * 9.8 * max(...s.y)
      cubuk(
        730,
        120,
        160,
        300,
        [
          ["Eₚ", Ep / 1000, K.mav],
          ["Eₖ", Ek / 1000, K.kir],
          ["Isı", (m * s.k) / 1000, K.tur],
        ],
        (Et / 1000) * 1.05,
      )
      E(
        s.b == 1
          ? "Vagon durağa ulaştı!"
          : s.b == 2
            ? "Enerji yetmedi: vagon tepeyi aşamadı"
            : "Halkaları sürükle, rayı kendin çiz",
        330,
        BT + 26,
        s.b == 1 ? "#0f8f5a" : s.b == 2 ? "#e8412a" : "#ffd24a",
        s.b ? "#fff" : K.ink,
        18,
      )
    },
    drag(s, x, y, f) {
      if (f == "d") {
        const i = round((x - 70) / 122)
        s.tt = i > 0 && i < 6 && abs(x - 70 - i * 122) < 45 ? i : null
      }
      if (s.tt && f != "u") {
        s.y[s.tt] = clamp(round((GY - 8 - y) / 8.2), 0, 38)
        s.x = 0
        s.v = 0
        s.k = 0
        s.go = 0
        s.b = 0
      }
    },
    gor: [
      yapT("Vagonu sürtünmesiz bırak, durağa ulaştır.", (s) => s.b == 1 && s.mu == 0, { mu: 0 }, 22, "go"),
      [
        "Herhangi bir tepeyi ilk tepeden yüksek yap ve bırak. Ne oldu?",
        (s) => s.b == 2 && max(...s.y.slice(1)) > s.y[0],
        (s) => {
          s.y = [34, 8, 38, 5, 15, 3]
          eylem("go")
          kos(14)
        },
      ],
      [
        "Meydan okuma: sürtünme 0,5 iken vagon en az 20 m’lik iki tepeyi aşıp durağa varsın.",
        (s) => s.b == 1 && s.mu >= 0.5 && s.y.slice(1).filter((y) => y >= 20).length >= 2,
        (s) => {
          ayar("mu", 0.5)
          s.y = [34, 10, 24, 8, 20, 3]
          eylem("go")
          kos(30)
        },
      ],
    ],
    son: "Sürtünme yoksa mekanik enerji korunur: vagon hiçbir zaman bırakıldığı yükseklikten yukarı çıkamaz. Sürtünme varsa mekanik enerjinin bir bölümü ısıya dönüşür; toplam enerji yine korunur. Kütle, sürtünmesiz durumda sürati değiştirmez.",
    fm: "m·g·h + ½·m·v² = sabit (sürtünmesiz)",
    an: [
      [
        "Sürtünmesiz rayda 45 m yükseklikten durgun bırakılan vagonun yerdeki sürati yaklaşık kaç m/s’dir? (g = 10)",
        ["30", "45", "90", "15"],
        "v = √(2gh) = √900.",
      ],
      [
        "Hız trenlerinde sonraki tepelerin giderek alçalmasının temel nedeni nedir?",
        [
          "Mekanik enerjinin bir bölümünün ısıya dönüşmesi",
          "Yolcuların korkmaması",
          "Vagonun kütlesinin azalması",
          "Yer çekiminin artması",
        ],
        "Sürtünme ve hava direnci mekanik enerjiyi azaltır.",
      ],
    ],
    gun: "Barajda yukarıdaki suyun türbini döndürmesi ve kaykay rampası aynı dönüşümdür.",
  })

  SIM("santral", {
    g,
    u,
    k: "FİZ.10.2.5",
    ad: "Enerji bakanı sensin",
    bg: "park",
    bag: "Bir milyonluk bir kentin elektrik planını yapıyorsun. Gün boyunca Güneş doğup batıyor, rüzgâr değişiyor, akşam herkes ışığını yakıyor. Kentin ışığı sönmeyecek, bütçe aşılmayacak, hava da kirlenmeyecek.",
    soru: "Yalnızca tek bir kaynağa dayanan bir şebeke neden kırılgandır?",
    tah: [
      "Aşağıdakilerden hangisi yenilenemez kaynaktır?",
      ["Uranyum", "Jeotermal", "Biyokütle", "Dalga"],
      "Nükleer yakıt düşük karbonludur ama yer altındaki miktarı sınırlıdır.",
    ],
    v: () => ({ g_: 4, r: 4, h: 3, d: 4, k: 2, n: 0, t: 12 }),
    ui: [
      ["s", "g_", "Güneş", 0, 12, 1, "×100 MW"],
      ["s", "r", "Rüzgâr", 0, 12, 1, "×100 MW"],
      ["s", "h", "Hidroelektrik", 0, 6, 1, "×100 MW"],
      ["s", "d", "Doğal gaz", 0, 12, 1, "×100 MW"],
      ["s", "k", "Kömür", 0, 12, 1, "×100 MW"],
      ["s", "n", "Nükleer", 0, 10, 1, "×100 MW"],
    ],
    hs(s) {
      const f = (t) => {
        const G_ = s.g_ * max(0, sin(((t - 6) / 12) * PI)) * 0.85,
          W_ = s.r * (0.42 + 0.22 * sin(t * 0.9 + 1) + 0.12 * sin(t * 2.3)),
          D = 7 + 2 * sin(((t - 9) / 12) * PI) + 2.6 * exp(-((t - 20) ** 2) / 7) - 1.6 * exp(-((t - 4) ** 2) / 9)
        let n = D,
          U = [G_, W_, s.n * 0.9, s.h * 0.8, s.d * 0.95, s.k * 0.9],
          o = U.map((q) => {
            const a = min(q, max(0, n))
            n -= a
            return a
          })
        return { o, D, ek: max(0, n) }
      }
      const a = [...Array(48)].map((_, i) => f(i / 2)),
        E_ = a.reduce((q, b) => q + b.D - b.ek, 0) / 2,
        c = [45, 11, 12, 24, 490, 820],
        co = a.reduce((q, b) => q + b.o.reduce((z, v, i) => z + v * c[i], 0), 0) / 2
      return {
        f,
        a,
        E: E_,
        co: E_ ? co / E_ : 0,
        ek: a.filter((q) => q.ek > 0.02).length / 2,
        yn: E_ ? (a.reduce((q, b) => q + b.o[0] + b.o[1] + b.o[3], 0) / 2 / E_) * 100 : 0,
        mal: s.g_ * 7 + s.r * 13 + s.h * 20 + s.d * 9 + s.k * 16 + s.n * 60,
      }
    },
    ol: {
      t: ["Saat", "", (s) => s.t, 0],
      ek: ["Kesinti", "saat/gün", (s) => SID.santral.hs(s).ek, 1],
      yn: ["Yenilenebilir pay", "%", (s) => SID.santral.hs(s).yn, 0],
      co: ["Karbon yoğunluğu", "g CO₂/kWh", (s) => SID.santral.hs(s).co, 0],
      mal: ["Kurulum maliyeti", "br", (s) => SID.santral.hs(s).mal, 0],
    },
    gr: ["yn", "co"],
    step(s, dt) {
      s.t = (s.t + dt * 1.2) % 24
    },
    draw(s) {
      const h = this.hs(s),
        z = h.f(s.t),
        gun = sin(((s.t - 6) / 12) * PI),
        Rk = ["#ffc21a", "#5fb8ff", "#8b3fc4", "#1f4fe0", "#f0861c", "#4a4f63"],
        ad = ["Güneş", "Rüzgâr", "Nükleer", "Hidro", "Gaz", "Kömür"]
      if (gun < 0.35) {
        X.fillStyle = alfa("#0b1240", clamp(0.72 - gun * 2, 0, 0.72))
        X.fillRect(BL, BT, BR - BL, BB - BT)
        if (z.ek < 0.02)
          for (let i = 0; i < 26; i++) {
            const w = 34 + YL[i][0] * 30,
              H = 50 + YL[i][1] * 120,
              x = BL + i * 50
            for (let a = 0; a < H - 16; a += 16)
              for (let b = 7; b < w - 9; b += 12) if ((i + a + b) % 3) R(x + b, GY - H + 8 + a, 6, 8, "#ffe27a")
          }
      }
      for (let i = 0; i < min(6, s.r); i++) {
        const x = 60 + i * 62,
          y = GY - 120 - (i % 2) * 24
        L(
          [
            [x, GY],
            [x, y],
          ],
          "#fff",
          5,
        )
        for (let j = 0; j < 3; j++) {
          const a = zaman * (z.o[1] > 0 ? 2.4 : 0) + (j * TAU) / 3 + i
          L(
            [
              [x, y],
              [x + cos(a) * 38, y + sin(a) * 38],
            ],
            "#fff",
            5,
          )
        }
        C(x, y, 5, "#dfe6f7")
      }
      for (let i = 0; i < min(8, s.g_); i++)
        Pg(
          [
            [440 + i * 40, GY],
            [452 + i * 40, GY - 26],
            [484 + i * 40, GY - 26],
            [472 + i * 40, GY],
          ],
          "#23409a",
          "#9fc0ff",
          2,
        )
      if (s.k + s.d > 0) {
        Pg(
          [
            [800, GY],
            [812, GY - 120],
            [840, GY - 120],
            [852, GY],
          ],
          "#8a7a72",
        )
        const p = z.o[5] * 2 + z.o[4]
        for (let i = 0; i < p; i++) {
          const f = (zaman * 0.16 + i / p) % 1
          C(826 + f * 70 + sin(i) * 10, GY - 130 - f * 130, 12 + f * 28, alfa("#3a3f50", 0.5 * (1 - f)))
        }
      }
      R(20, 14, 560, 206, "#fffffff2", 12)
      const X1 = 70,
        Y1 = 190,
        W = 490,
        H = 140,
        mx = 14
      let alt = h.a.map(() => 0)
      for (let k = 0; k < 6; k++) {
        const u2 = h.a.map((q, i) => alt[i] + q.o[k])
        if (u2.some((v, i) => v > alt[i] + 0.01))
          Pg(
            [
              ...u2.map((v, i) => [X1 + (i * W) / 47, Y1 - (v / mx) * H]),
              ...alt.map((v, i) => [X1 + (i * W) / 47, Y1 - (v / mx) * H]).reverse(),
            ],
            Rk[k],
          )
        alt = u2
      }
      L(
        h.a.map((q, i) => [X1 + (i * W) / 47, Y1 - (q.D / mx) * H]),
        K.kir,
        3.5,
      )
      L(
        [
          [X1 + (s.t * 2 * W) / 47, Y1],
          [X1 + (s.t * 2 * W) / 47, 46],
        ],
        K.ink,
        2,
      )
      T("Günlük üretim; kırmızı çizgi: talep", 34, 32, { b: 1, s: 15, c: K.ink })
      for (const q of [0, 6, 12, 18])
        T(q + ":00", X1 + (q * 2 * W) / 47, Y1 + 15, { s: 13, a: "center", c: K.ink })
      R(600, 14, 280, 206, "#fffffff2", 12)
      ad.forEach((q, i) => {
        R(616 + (i % 2) * 132, 30 + floor(i / 2) * 24, 14, 14, Rk[i], 3)
        T(q, 636 + (i % 2) * 132, 38 + floor(i / 2) * 24, { s: 14, c: K.ink })
      })
      T("Kesinti: " + N(h.ek, 1) + " saat/gün", 616, 120, { b: 1, s: 18, c: h.ek ? K.kir : K.yes })
      T("Karbon: " + N(h.co, 0) + " g/kWh", 616, 146, { c: K.ink })
      T("Yenilenebilir: %" + N(h.yn, 0), 616, 170, { c: K.ink })
      T("Maliyet: " + N(h.mal, 0) + " / 400", 616, 196, { c: h.mal > 400 ? K.kir : K.ink })
    },
    gor: [
      yapT(
        "Yalnızca güneş ve rüzgârla dene. Akşam ne oluyor?",
        (s) => s.d + s.k + s.n + s.h == 0 && s.g_ + s.r >= 10,
        { g_: 8, r: 6, h: 0, d: 0, k: 0, n: 0 },
      ),
      yapT("Kesintiyi sıfırla.", (s) => SID.santral.hs(s).ek == 0, { g_: 4, r: 4, h: 4, d: 12 }),
      yapT(
        "Meydan okuma: kesinti sıfır, karbon 250’nin altında, maliyet en çok 400.",
        (s) => {
          const h = SID.santral.hs(s)
          return h.ek == 0 && h.co < 250 && h.mal <= 400
        },
        { g_: 8, r: 9, h: 6, d: 10, k: 0, n: 0 },
      ),
    ],
    son: "Güneş ve rüzgâr düşük karbonludur ama üretimleri değişkendir; hidroelektrik, nükleer ve gaz bu boşluğu farklı bedellerle doldurur. İyi bir plan kaynak çeşitliliği, depolama ve tasarrufu birlikte düşünür. (Karbon değerleri yaşam döngüsü için yaklaşık ortalamalardır, maliyetler oyun için ölçeklenmiştir.)",
    fm: "Üretim ≥ talep (her saat)",
    an: [
      [
        "Bir kentte güneş gücü iki katına çıkarılıyor ama akşam kesintisi hiç azalmıyor. Neden?",
        [
          "Akşam Güneş’ten üretim olmadığı ve depolama bulunmadığı için",
          "Paneller gece ısındığı için",
          "Talep gündüz daha büyük olduğu için",
          "Paneller rüzgârı engellediği için",
        ],
        "Kurulu güç değil, o saatteki üretim önemlidir.",
      ],
      [
        "Nükleer enerji için hangisi doğru bir değerlendirmedir?",
        [
          "Karbon salımı düşüktür ama yenilenebilir değildir ve atığı yönetilmelidir",
          "Yenilenebilirdir",
          "Karbon salımı kömürden yüksektir",
          "Yalnızca gündüz üretir",
        ],
        "Yarar ve sorunlar birlikte tartılır.",
      ],
    ],
    gun: "Türkiye’de Karapınar’da büyük güneş, Ege kıyısında rüzgâr, Fırat üzerinde hidroelektrik santraller bu dengede birlikte çalışır.",
  })

  u = "Elektrik"
  SIM("suanaloji", {
    g,
    u,
    k: "FİZ.10.3.1, 10.3.2",
    ad: "Su tesisatı ve elektrik devresi",
    bg: "lab",
    bag: "Tesisatçı dede ile elektrikçi torun aynı evde çalışıyor. Dede “pompa, boru, vana” diyor; torun “pil, tel, anahtar”. İkisinin çizimlerini yan yana koyunca şaşırtıcı bir benzerlik çıkıyor.",
    soru: "Telin bir kesitinden 1 saniyede geçen yük miktarını neler belirler?",
    tah: [
      "Su tesisatındaki pompanın elektrik devresindeki karşılığı nedir?",
      ["Pil", "Ampul", "Anahtar", "Tel"],
      "Pompa basınç farkı, pil potansiyel farkı oluşturur.",
    ],
    v: () => ({ V: 6, R: 3, k: 1, t: 0, q: 0, f: 0 }),
    ui: [
      ["s", "V", "Pompa / pil gerilimi", 1.5, 12, 1.5, "V"],
      ["s", "R", "Dar boru / direnç", 1, 12, 1, "Ω"],
      ["b", "an", "Vanayı ve anahtarı aç / kapat"],
      ["b", "sf", "Sayacı sıfırla"],
    ],
    act: {
      an: (s) => (s.k = !s.k),
      sf: (s) => {
        s.t = 0
        s.q = 0
      },
    },
    ol: {
      V: ["Gerilim", "V", (s) => s.V],
      R: ["Direnç", "Ω", (s) => s.R, 0],
      t: ["Süre", "s", (s) => s.t, 1],
      q: ["Geçen yük", "C", (s) => s.q, 1],
      I: ["Akım q/t", "A", (s) => (s.k ? s.V / s.R : 0)],
    },
    gr: ["t", "q"],
    step(s, dt) {
      const i = s.k ? s.V / s.R : 0
      s.f += i * dt
      s.t += dt
      s.q += i * dt
    },
    draw(s) {
      const i = s.k ? s.V / s.R : 0
      const D = [
        [0, "#2f8fe8", 26, s.f * 46],
        [450, "#d0763a", 9, s.f * 46],
      ]
      D.forEach(([dx, c, w, f], j) => {
        const x = 70 + dx,
          y = 120,
          W = 300,
          H = 210,
          P = 2 * (W + H)
        L(
          [
            [x, y],
            [x + W, y],
            [x + W, y + H],
            [x, y + H],
            [x, y],
          ],
          j ? "#8a4a1a" : "#5b688f",
          w + 6,
        )
        L(
          [
            [x, y],
            [x + W, y],
            [x + W, y + H],
            [x, y + H],
            [x, y],
          ],
          c,
          w,
        )
        const pt = (d) => {
          d = ((d % P) + P) % P
          return d < W
            ? [x + d, y]
            : d < W + H
              ? [x + W, y + d - W]
              : d < 2 * W + H
                ? [x + W - (d - W - H), y + H]
                : [x, y + H - (d - 2 * W - H)]
        }
        for (let k = 0; k < 26; k++) {
          const p = pt((j ? -1 : 1) * ((k * P) / 26 + f))
          if (j) {
            C(...p, 8, K.ac, "#0b3f9a", 2)
            T("−", p[0], p[1] + 1, { a: "center", s: 14 / max(1, FS * 0.8), b: 1 })
          } else C(...p, 6, "#e2f5ff")
        }
        const kx = x + W / 2
        if (j) {
          R(kx - 44, y - 20, 88, 40, "#fff", 5)
          R(kx - 44, y - 20, 88, 40, "#ffe9a8", 5)
          for (let a = 0; a < 4; a++) R(kx - 32 + a * 18, y - 20, 7, 40, [K.kir, K.mor, "#7a4a2a", K.sar][a])
          E("direnç " + N(s.R, 0) + " Ω", kx, y - 38)
          pil(x - 22, y + H / 2 - 17, 60, 34, N(s.V, 1))
          E("pil", x + 8, y + H / 2 + 36)
          ampul(x + W, y + H / 2 + 20, (s.V * s.V) / s.R / 30)
          E("ampul", x + W, y + H / 2 + 58)
          R(kx - 40, y + H - 16, 80, 32, "#ffefc9")
          C(kx - 30, y + H, 6, K.ink)
          C(kx + 30, y + H, 6, K.ink)
          L([[kx - 30, y + H], s.k ? [kx + 30, y + H] : [kx + 20, y + H - 34]], K.ink, 6)
          E("anahtar", kx, y + H + 34)
        } else {
          const a = 26 * (1 - (s.R - 1) / 14)
          R(kx - 46, y - 18, 92, 18 - a / 2, "#5b688f")
          R(kx - 46, y + a / 2, 92, 18 - a / 2, "#5b688f")
          E("dar boru", kx, y - 38)
          C(x, y + H / 2, 34, "#e8412a", "#fff", 4)
          for (let q = 0; q < 4; q++)
            L(
              [
                [x, y + H / 2],
                [x + cos(zaman * i * 2 + (q * PI) / 2) * 25, y + H / 2 + sin(zaman * i * 2 + (q * PI) / 2) * 25],
              ],
              "#fff",
              6,
            )
          E("pompa", x + 8, y + H / 2 + 52)
          C(x + W, y + H / 2, 34, "#fff", K.mav, 5)
          for (let q = 0; q < 6; q++)
            L(
              [
                [x + W, y + H / 2],
                [
                  x + W + cos(zaman * i * 2 + (q * PI) / 3) * 30,
                  y + H / 2 + sin(zaman * i * 2 + (q * PI) / 3) * 30,
                ],
              ],
              K.mav,
              5,
            )
          E("çark", x + W, y + H / 2 + 52)
          R(kx - 6, y + H - 40, 12, 30, K.kir, 3)
          R(kx - 24, y + H - 48, 48, 10, K.kir, 4)
          if (!s.k) R(kx - 7, y + H - 16, 14, 32, K.kir)
          E("vana", kx, y + H + 38)
        }
      })
      E(
        "akım = " + N(i, 2) + " A   ·   kesitten geçen yük = " + N(s.q, 1) + " C",
        450,
        GY + 56,
        "#ffd24a",
        K.ink,
        19,
      )
    },
    gor: [
      yapT("Vanayı kapat. İki devrede de ne duruyor?", (s) => !s.k, {}, 0.5, "an"),
      [
        "Anahtarı yeniden kapat, sayacı sıfırla ve dört farklı sürede geçen yükü kaydet.",
        (s, Q) => s.k && new Set(Q.filter((r) => r.I > 0).map((r) => N(r.t, 1))).size >= 4,
        (s) => {
          s.k = 1
          eylem("sf")
          for (let i = 0; i < 4; i++) {
            kos(2)
            kaydet()
          }
        },
      ],
      yapT("Meydan okuma: akımı tam 4 A yap.", (s) => s.k && abs(s.V / s.R - 4) < 0.01, { V: 12, R: 3 }),
    ],
    son: "Elektrik akımı, telin kesitinden birim zamanda geçen yüktür. Pil elektronları üretmez, devredeki elektronları harekete geçiren potansiyel farkını sağlar. Elektronlar eksi kutuptan artıya, geleneksel akım yönü artıdan eksiye doğrudur.",
    fm: "I = q / t",
    an: [
      [
        "Yük-zaman grafiği doğrusu daha dik olan telde ne farklıdır?",
        ["Akım daha büyüktür", "Akım daha küçüktür", "Elektronların yükü büyüktür", "Telin boyu uzundur"],
        "Eğim q/t = I’dır.",
      ],
      [
        "Benzetimin zayıf yönü hangisidir?",
        [
          "Boru kesilirse su dışarı akar, tel kesilirse elektronlar dökülmez",
          "Pompa ile pil aynı işi yapmaz",
          "Vana ile anahtar benzemez",
          "Suda da yük vardır",
        ],
        "Her model bir noktaya kadar geçerlidir; tel kesilince akım durur.",
      ],
    ],
    gun: "Telefon bataryasındaki mAh değeri, bataryanın sağlayabileceği toplam yükü anlatır.",
  })

  SIM("ohm", {
    g,
    u,
    k: "FİZ.10.3.3",
    ad: "Ohm’un izinde",
    bg: "lab",
    bag: "1827’de Georg Ohm, telden geçen akımın gerilimle düzenli değiştiğini gösterdi; meslektaşları önce inanmadı. Aynı ölçümü yapıp kendi grafiğinle onları ikna et.",
    soru: "Bir iletkenin iki ucundaki gerilim ile üzerinden geçen akım arasındaki oran neyi gösterir?",
    tah: [
      "Direnç sabitken gerilim üç katına çıkarsa akım ne olur?",
      ["Üç katına çıkar", "Üçte bire iner", "Değişmez", "Dokuz katına çıkar"],
      "Sabit sıcaklıkta akım gerilimle doğru orantılıdır.",
    ],
    v: () => ({ V: 6, R: 20, f: 0 }),
    ui: [
      ["s", "V", "Gerilim", 0, 12, 1, "V"],
      ["s", "R", "Direnç", 5, 60, 5, "Ω"],
    ],
    ol: {
      V: ["Gerilim", "V", (s) => s.V],
      I: ["Akım", "mA", (s) => (s.V / s.R) * 1000, 0],
      R: ["V / I", "Ω", (s) => (s.V ? s.R : null), 1],
    },
    gz: "R",
    gr: ["I", "V"],
    step(s, dt) {
      s.f += (s.V / s.R) * dt
    },
    draw(s) {
      const x = 70,
        y = 110,
        W = 400,
        H = 230
      L(
        [
          [x, y],
          [x + W, y],
          [x + W, y + H],
          [x, y + H],
          [x, y],
        ],
        "#8a4a1a",
        9,
      )
      L(
        [
          [x + W / 2 - 80, y],
          [x + W / 2 - 80, y - 62],
          [x + W / 2 + 80, y - 62],
          [x + W / 2 + 80, y],
        ],
        "#1f4fe0",
        5,
      )
      const P = 2 * (W + H)
      for (let k = 0; k < 24; k++) {
        let d = ((((-k * P) / 24 - s.f * 260) % P) + P) % P
        const p =
          d < W
            ? [x + d, y]
            : d < W + H
              ? [x + W, y + d - W]
              : d < 2 * W + H
                ? [x + W - (d - W - H), y + H]
                : [x, y + H - (d - 2 * W - H)]
        C(...p, 6, K.ac, "#0b3f9a", 1.5)
      }
      R(x + W / 2 - 55, y - 20, 110, 40, "#ffe9a8", 8)
      for (let a = 0; a < 4; a++)
        R(x + W / 2 - 36 + a * 22, y - 20, 9, 40, G_(s, "R") ? "#999" : [K.kir, K.mor, "#7a4a2a", K.sar][a])
      if ((s.V * s.V) / s.R > 2)
        C(x + W / 2, y, 80, rg(x + W / 2, y, 80, alfa("#ff5a1a", min(0.55, (s.V * s.V) / s.R / 40)), "#ff5a1a00"))
      metre(x + W / 2, y - 62 + 2, N(s.V, 1), "V", "voltmetre")
      metre(x + W, y + H / 2, N((s.V / s.R) * 1000, 0), "mA", "ampermetre")
      pil(x + W / 2 - 60, y + H - 26, 120, 52, N(s.V, 0) + " V")
      E(G_(s, "R") ? "? Ω" : N(s.R, 0) + " Ω", x + W / 2, y + 36)
      plot(
        580,
        70,
        300,
        280,
        [
          {
            p: [
              [0, 0],
              [(s.V / s.R) * 1000, s.V],
            ],
            c: K.kir,
            u: 1,
          },
        ],
        { xl: "akım (mA)", yl: "gerilim (V)", x1: 1200, y1: 12 },
      )
    },
    gor: [
      olcT("Direnci sabit tut, beş farklı gerilimde ölçüm kaydet.", "V", [2, 4, 6, 8, 10]),
      [
        "Direnci değiştir ve iki ölçüm daha al. Hangi doğru daha dik?",
        (s, Q) => new Set(Q.map((r) => r.R)).size >= 2 && Q.length >= 6,
        (s) => {
          ayar("R", 50)
          for (const v of [5, 10]) {
            ayar("V", v)
            kaydet()
          }
        },
      ],
      yapT("Meydan okuma: 9 V ile tam 200 mA elde et.", (s) => s.V == 9 && s.R == 45, { V: 9, R: 45 }),
    ],
    son: "Sıcaklık sabitken iletkenin gerilimi ile akımı doğru orantılıdır. Oranı dirençtir ve gerilim-akım grafiğinin eğimine eşittir. Direnç, gerilime ya da akıma bağlı değildir.",
    fm: "V = I · R",
    an: [
      [
        "Bir ampulün gerilim-akım grafiği doğru değil, giderek dikleşen bir eğri. Neden?",
        [
          "Teli ısındıkça direnci arttığı için",
          "Ohm Yasası yanlış olduğu için",
          "Akım azaldığı için",
          "Pil bittiği için",
        ],
        "Ohm Yasası sabit sıcaklıkta geçerlidir.",
      ],
      [
        "“R = V/I olduğuna göre gerilim artarsa direnç artar.” yorumu için ne söylenir?",
        [
          "Yanlıştır; gerilim artınca akım da aynı oranda artar",
          "Doğrudur",
          "Yalnızca küçük gerilimlerde doğrudur",
          "Akım sıfırsa doğrudur",
        ],
        "Oran sabit kalır.",
      ],
    ],
    gun: "Işık ayar düğmeleri ve ses potansiyometreleri direnci değiştirerek akımı ayarlar.",
  })

  // ---- devre atölyesi: 7×5 düğümlü pano, düğüm gerilimi yöntemi ----
  const NX = 7,
    NY = 5,
    nd = (i, j) => j * NX + i,
    PA = {
      tel: "Tel",
      pil: "Pil 4,5 V",
      amp: "Ampul 10 Ω",
      dir: "Direnç 20 Ω",
      ana: "Anahtar",
      am: "Ampermetre",
      vm: "Voltmetre",
      sil: "Sil",
    }
  const cozD = (s) => {
    const E_ = Object.entries(s.e).map(([k, p]) => {
        const [a, b] = k.split("-").map(Number)
        return { k, a, b, p }
      }),
      r = { tel: 0.001, pil: 0.2, amp: 10, dir: 20, am: 0.001, vm: 1e6 },
      n = NX * NY,
      A = [...Array(n)].map(() => new Float64Array(n + 1)),
      kul = new Set()
    for (const e of E_) {
      if (e.p.t == "ana" && !e.p.k) continue
      const y = 1 / (e.p.t == "ana" ? 0.001 : r[e.p.t])
      kul.add(e.a).add(e.b)
      A[e.a][e.a] += y
      A[e.b][e.b] += y
      A[e.a][e.b] -= y
      A[e.b][e.a] -= y
      if (e.p.t == "pil") {
        const J = 4.5 * y * (e.p.y ? -1 : 1)
        A[e.b][n] += J
        A[e.a][n] -= J
      }
    }
    for (let i = 0; i < n; i++) A[i][i] += 1e-9
    for (let i = 0; i < n; i++) {
      let p = i
      for (let j = i + 1; j < n; j++) if (abs(A[j][i]) > abs(A[p][i])) p = j
      ;[A[i], A[p]] = [A[p], A[i]]
      for (let j = i + 1; j < n; j++) {
        const f = A[j][i] / A[i][i]
        if (f) for (let k = i; k <= n; k++) A[j][k] -= f * A[i][k]
      }
    }
    const v = new Float64Array(n)
    for (let i = n - 1; i >= 0; i--) {
      let q = A[i][n]
      for (let k = i + 1; k < n; k++) q -= A[i][k] * v[k]
      v[i] = q / A[i][i]
    }
    s.I = {}
    s.V = {}
    s.kd = 0
    for (const e of E_) {
      const t = e.p.t
      if (t == "ana" && !e.p.k) {
        s.I[e.k] = 0
        continue
      }
      const y = 1 / (t == "ana" ? 0.001 : r[t])
      let i = (v[e.a] - v[e.b]) * y
      if (t == "pil") i += 4.5 * y * (e.p.y ? -1 : 1)
      s.I[e.k] = abs(i) < 1e-5 ? 0 : i
      s.V[e.k] = v[e.a] - v[e.b]
      if (t == "pil" && abs(i) > 8) s.kd = 1
    }
  }
  const kur = (s, L_) => {
    s.e = {}
    for (const [i, j, yn, t, o] of L_) {
      const a = nd(i, j),
        b = yn == "x" ? nd(i + 1, j) : nd(i, j + 1)
      s.e[a + "-" + b] = { t, ...(o || {}) }
    }
    cozD(s)
  }
  const HZ = {
    seri: [
      [1, 1, "x", "tel"],
      [2, 1, "x", "amp"],
      [3, 1, "x", "amp"],
      [4, 1, "x", "tel"],
      [5, 1, "y", "tel"],
      [5, 2, "y", "am"],
      [1, 1, "y", "tel"],
      [1, 2, "y", "tel"],
      [1, 3, "x", "ana", { k: 1 }],
      [2, 3, "x", "pil"],
      [3, 3, "x", "tel"],
      [4, 3, "x", "tel"],
    ],
    par: [
      [1, 3, "x", "ana", { k: 1 }],
      [2, 3, "x", "pil"],
      [3, 3, "x", "tel"],
      [4, 3, "x", "tel"],
      [1, 2, "y", "tel"],
      [5, 2, "y", "am"],
      [1, 1, "y", "tel"],
      [5, 1, "y", "tel"],
      [1, 1, "x", "tel"],
      [2, 1, "x", "amp"],
      [3, 1, "x", "tel"],
      [4, 1, "x", "tel"],
      [1, 2, "x", "tel"],
      [2, 2, "x", "amp"],
      [3, 2, "x", "tel"],
      [4, 2, "x", "tel"],
    ],
  }
  const say = (s, t) => Object.values(s.e).filter((p) => p.t == t).length,
    top2 = (s) =>
      max(
        0,
        ...Object.entries(s.e)
          .filter(([k, p]) => p.t == "pil")
          .map(([k]) => abs(s.I[k])),
      ),
    yanan = (s) => Object.entries(s.e).filter(([k, p]) => p.t == "amp" && abs(s.I[k]) > 0.02).length
  SIM("devre", {
    g,
    u,
    k: "FİZ.10.3.4",
    ad: "Devre atölyesi",
    bg: "koyu",
    bag: "Evdeki lambalardan biri yanınca öteki sönmüyor, ama eski yılbaşı ışıklarında bir ampul bozulunca hepsi sönüyor. Panoda istediğin devreyi kur, farkı kendin bul. Burada kısa devre yaparsan yalnızca uyarı alırsın.",
    soru: "Aynı iki ampul hangi bağlamada daha parlak yanar, neden?",
    tah: [
      "Özdeş iki ampul seri yerine paralel bağlanırsa üreteçten çekilen akım nasıl değişir?",
      ["Dört katına çıkar", "Yarıya iner", "Değişmez", "Dörtte bire iner"],
      "Eş değer direnç 2R’den R/2’ye iner.",
    ],
    v: () => {
      const s = { e: {}, s: "tel", f: 0 }
      kur(s, HZ.seri)
      return s
    },
    ui: [
      ["c", "s", "Parça seç, panodaki iki nokta arasına dokun", Object.entries(PA)],
      ["b", "ser", "Hazır: seri"],
      ["b", "par", "Hazır: paralel"],
      ["b", "bos", "Panoyu boşalt"],
    ],
    act: { ser: (s) => kur(s, HZ.seri), par: (s) => kur(s, HZ.par), bos: (s) => kur(s, []) },
    ol: {
      a: ["Yanan ampul", "", (s) => yanan(s), 0],
      I: ["Pil akımı", "A", (s) => top2(s), 2],
      Re: ["Eş değer direnç", "Ω", (s) => (top2(s) ? (4.5 * say(s, "pil")) / top2(s) : null), 1],
      V: [
        "Voltmetre",
        "V",
        (s) => {
          const q = Object.entries(s.e).find(([k, p]) => p.t == "vm")
          return q ? abs(s.V[q[0]]) : null
        },
      ],
    },
    gr: ["Re", "I"],
    step(s, dt) {
      s.f += dt
    },
    p: (n) => [90 + (n % NX) * 120, 60 + floor(n / NX) * 100],
    draw(s) {
      R(50, 20, 800, 480, "#1c2768", 18)
      R(50, 20, 800, 480, "#ffffff0d", 18)
      for (let i = 0; i < NX * NY; i++) {
        const [x, y] = this.p(i)
        C(x, y, 8, "#0b1240", "#8fa2ff", 2)
      }
      for (const [k, p] of Object.entries(s.e)) {
        const [a, b] = k.split("-").map(Number),
          P = this.p(a),
          Q = this.p(b),
          x = (P[0] + Q[0]) / 2,
          y = (P[1] + Q[1]) / 2,
          yt = P[1] == Q[1],
          I = s.I[k] || 0,
          l = hypot(Q[0] - P[0], Q[1] - P[1])
        if (p.t != "ana") L([P, Q], "#e08a4a", 8)
        if (p.t == "ana") {
          const f = 0.3
          L([P, [lerp(P[0], Q[0], f), lerp(P[1], Q[1], f)]], "#e08a4a", 8)
          L([[lerp(P[0], Q[0], 1 - f), lerp(P[1], Q[1], 1 - f)], Q], "#e08a4a", 8)
        }
        if (abs(I) > 0.004 && !s.kd)
          for (let j = 0; j < 4; j++) {
            let t = (((j / 4 - s.f * I * 1.6) % 1) + 1) % 1
            C(lerp(P[0], Q[0], t), lerp(P[1], Q[1], t), 5, K.ac)
          }
        dondur(x, y, yt ? 0 : PI / 2, () => {
          if (p.t == "pil") {
            X.save()
            if (p.y) X.scale(-1, 1)
            R(-36, -18, 50, 36, "#0b1240", 5)
            R(14, -18, 22, 36, K.tur, 5)
            X.restore()
          }
          if (p.t == "dir") {
            R(-34, -14, 68, 28, "#ffe9a8", 6)
            for (let i = 0; i < 3; i++) R(-20 + i * 17, -14, 7, 28, [K.kir, K.ink, "#7a4a2a"][i])
          }
          if (p.t == "ana") {
            C(-24, 0, 6, "#fff")
            C(24, 0, 6, "#fff")
            L([[-24, 0], p.k ? [24, 0] : [17, -28]], "#ffd24a", 7)
          }
        })
        if (p.t == "pil") {
          const d = p.y ? -1 : 1
          T("+", yt ? x + 25 * d : x, yt ? y + 1 : y + 25 * d, { a: "center", b: 1, s: 18, c: "#fff" })
        }
        if (p.t == "amp") ampul(x, y + 18, (I * I * 10) / 1.5, 20)
        if (p.t == "am") metre(x, y, N(abs(I), 2), "A", "ampermetre")
        if (p.t == "vm") metre(x, y, N(abs(s.V[k] || 0), 2), "V", "voltmetre")
      }
      if (s.kd) E("Kısa devre! Akım çok büyük, telleri kontrol et.", 450, 42, "#e8412a", "#fff", 19)
      else if (!Object.keys(s.e).length)
        E("Alttan ya da yandan parça seç, iki nokta arasına dokun", 450, 42, "#ffd24a")
    },
    drag(s, x, y, f) {
      if (f != "d") return
      let en = null,
        d0 = 48
      for (let j = 0; j < NY; j++)
        for (let i = 0; i < NX; i++)
          for (const q of ["x", "y"]) {
            if ((q == "x" && i == NX - 1) || (q == "y" && j == NY - 1)) continue
            const a = nd(i, j),
              b = q == "x" ? a + 1 : a + NX,
              P = this.p(a),
              Q = this.p(b),
              d = hypot((P[0] + Q[0]) / 2 - x, (P[1] + Q[1]) / 2 - y)
            if (d < d0) {
              d0 = d
              en = a + "-" + b
            }
          }
      if (!en) return
      const v = s.e[en]
      if (s.s == "sil") delete s.e[en]
      else if ((v?.t == "ana" && s.s == "ana") || (v?.t == "ana" && s.s == "tel")) v.k = !v.k
      else if (v?.t == "pil" && s.s == "pil") v.y = !v.y
      else if (v?.t == s.s) delete s.e[en]
      else s.e[en] = { t: s.s, k: 1 }
      ses(2)
      cozD(s)
    },
    gor: [
      [
        "Seri devrede akımı kaydet, sonra paralel devrede kaydet.",
        (s, Q) => new Set(Q.map((r) => N(r.I, 2))).size >= 2,
        (s) => {
          for (const k of ["ser", "par"]) {
            eylem(k)
            kos(0.1)
            kaydet()
          }
        },
      ],
      [
        "Paralel bağlı en az iki ampul yanarken ampullerden birini sil: öteki yanmaya devam etsin.",
        (s) => s.gr2 && yanan(s) == 1 && say(s, "amp") == 1,
        (s) => {
          kur(s, HZ.par)
          kos(0.1)
          delete s.e[nd(2, 1) + "-" + nd(3, 1)]
          cozD(s)
        },
      ],
      [
        "Meydan okuma: birleşik devre kur. En az üç ampul yansın ve hepsinin parlaklığı aynı olmasın.",
        (s) => {
          const q = Object.entries(s.e)
            .filter(([k, p]) => p.t == "amp")
            .map(([k]) => abs(s.I[k]))
            .filter((i) => i > 0.02)
          return q.length >= 3 && max(...q) > min(...q) * 1.3 && !s.kd
        },
        (s) => {
          kur(s, HZ.par)
          s.e[nd(3, 3) + "-" + nd(4, 3)] = { t: "amp" }
          cozD(s)
        },
      ],
    ],
    iz_(s) {
      if (yanan(s) >= 2 && say(s, "amp") == 2 && top2(s) > 0.6) s.gr2 = 1
    },
    son: "Seri bağlamada akım her elemanda aynıdır, dirençler toplanır; biri kopunca devre açılır. Paralel bağlamada gerilim her kolda aynıdır, eş değer direnç küçülür ve kollar bağımsız çalışır. Evlerde bu yüzden paralel bağlama kullanılır.",
    fm: "Seri: R = R₁ + R₂,  paralel: 1/R = 1/R₁ + 1/R₂",
    an: [
      [
        "Paralel bağlı lambalara bir lamba daha eklenirse ana koldaki akım nasıl değişir?",
        ["Artar, çünkü eş değer direnç azalır", "Azalır, çünkü direnç eklenmiştir", "Değişmez", "Sıfır olur"],
        "Her yeni kol akıma yeni bir yol açar.",
      ],
      [
        "Aynı uzatma kablosuna çok sayıda ısıtıcı takmak neden tehlikelidir?",
        [
          "Toplam akım artar, kablo aşırı ısınır",
          "Gerilim iki katına çıkar",
          "Direnç artar, akım kesilir",
          "Kablo soğur",
        ],
        "Prizler paralel bağlıdır; akımlar toplanır.",
      ],
    ],
    gun: "Yeni yılbaşı ışıklarında her LED’in yanına köprü eklenir; biri bozulunca ötekiler yanmaya devam eder.",
  })

  SIM("uretec", {
    g,
    u,
    k: "FİZ.10.3.5",
    ad: "El feneri: pilleri nasıl dizmeli?",
    bg: "gecekir",
    bag: "Kampta elektrikler yok; elinde birkaç özdeş pil ve bir fener var. Parlak ışık mı istersin, sabaha kadar yanan ışık mı? Pilleri dizme biçimin buna karar verecek.",
    soru: "Özdeş pilleri seri ve paralel bağlamak devrede neyi değiştirir?",
    tah: [
      "Dört özdeş pil paralel bağlanırsa ampulün parlaklığı tek pile göre nasıldır? (iç direnç önemsiz)",
      ["Hemen hemen aynı", "Dört kat", "Yarısı", "Sıfır"],
      "Gerilim aynı kalır, yalnızca ömür uzar.",
    ],
    v: () => ({ n: 2, b: "s", R: 5 }),
    ui: [
      ["s", "n", "Pil sayısı", 1, 4, 1, ""],
      [
        "c",
        "b",
        "Bağlama",
        [
          ["s", "Seri"],
          ["p", "Paralel"],
        ],
      ],
      ["s", "R", "Ampulün direnci", 3, 15, 1, "Ω"],
    ],
    hs(s) {
      const V = s.b == "s" ? 1.5 * s.n : 1.5,
        I = V / s.R
      return { V, I, P: V * I, t: (2 * (s.b == "s" ? 1 : s.n)) / I }
    },
    ol: {
      n: ["Pil sayısı", "", (s) => s.n, 0],
      V: ["Ampul gerilimi", "V", (s) => SID.uretec.hs(s).V],
      I: ["Ampul akımı", "A", (s) => SID.uretec.hs(s).I],
      P: ["Güç (parlaklık)", "W", (s) => SID.uretec.hs(s).P],
      t: ["Pil ömrü", "sa", (s) => SID.uretec.hs(s).t, 1],
    },
    gr: ["n", "V"],
    draw(s) {
      const h = this.hs(s),
        p = h.P / 5
      X.fillStyle = gr(560, 0, 900, 0, alfa("#ffe27a", min(0.85, 0.12 + p)), "#ffe27a00")
      X.beginPath()
      X.moveTo(590, 250)
      X.lineTo(BR, 250 - 190)
      X.lineTo(BR, 250 + 190)
      X.fill()
      Pg(
        [
          [500, 205],
          [592, 160],
          [592, 340],
          [500, 295],
        ],
        "#c8d2ea",
      )
      R(60, 205, 444, 90, "#e8412a", 16)
      R(74, 216, 416, 68, "#1b2050", 10)
      ampul(560, 272, min(1, p * 1.4), 20)
      if (s.b == "s") for (let i = 0; i < s.n; i++) pil(86 + i * 100, 232, 88, 36, "1,5 V")
      else for (let i = 0; i < s.n; i++) pil(150, 220 + i * 16 - (s.n > 1 ? 2 : -14), 180, 13)
      if (s.b == "p") E(s.n + " pil yan yana", 400, 250)
      E("Gerilim " + N(h.V, 1) + " V", 170, 150)
      cubuk(60, 310, 230, 190, [["parlaklık (W)", h.P, K.sar]], 7)
      cubuk(310, 310, 230, 190, [["ömür (saat)", h.t, K.yes]], 60)
      insan(790, GY + 4, 140, K.mav)
    },
    gor: [
      olcT("Seri bağlamada pil sayısını 1’den 4’e çıkarıp kaydet.", "n", [1, 2, 3, 4]),
      yapT("Paralele geç, 4 pil kullan: parlaklık ve ömür nasıl değişti?", (s) => s.b == "p" && s.n == 4, {
        b: "p",
        n: 4,
      }),
      yapT("Meydan okuma: fener en az 40 saat yansın.", (s) => SID.uretec.hs(s).t >= 40, { b: "p", n: 4, R: 10 }),
    ],
    son: "Seri bağlı özdeş pillerin gerilimleri toplanır; ışık parlaklaşır, piller çabuk tükenir. Paralel bağlamada gerilim tek pilinki kadardır, akım piller arasında paylaşıldığı için ömür uzar. (Pil sığası 2 Ah, iç direnç önemsiz alınmıştır.)",
    fm: "Seri: V = n·ε,  paralel: V = ε",
    an: [
      [
        "Kumandadaki iki seri pilden biri ters takılırsa ne olur?",
        [
          "Gerilimler birbirini götürür, kumanda çalışmaz",
          "Kumanda iki kat hızlı çalışır",
          "Ömür uzar",
          "Hiçbir şey değişmez",
        ],
        "ε − ε = 0.",
      ],
      [
        "Elektrikli araç bataryasında binlerce hücre hem seri hem paralel bağlanır. Paralel grupların amacı nedir?",
        ["Sığayı ve verilebilecek akımı artırmak", "Gerilimi artırmak", "Direnci büyütmek", "Ağırlığı azaltmak"],
        "Seri gruplar gerilimi, paralel gruplar sığayı artırır.",
      ],
    ],
    gun: "9 V’luk küçük pilin içinde altı adet 1,5 V’luk hücre seri bağlıdır.",
  })

  SIM("guvenlik", {
    g,
    u,
    k: "FİZ.10.3.6, 10.3.7",
    ad: "Evdeki görünmez koruyucular",
    bg: "ev",
    bag: "Çamaşır makinesinin içinde bir kablo aşındı ve metal gövdeye değiyor. Ece çorap bile giymeden makineye dokunmak üzere. Topraklama hattı ve kaçak akım rölesi olsaydı ne olurdu?",
    soru: "Topraklama ve kaçak akım rölesi insanı nasıl korur?",
    tah: [
      "Topraklama hattı kaçak akım için ne işe yarar?",
      [
        "Düşük dirençli bir kaçış yolu sağlar",
        "Gerilimi artırır",
        "Akımı insandan geçirir",
        "Makineyi hızlandırır",
      ],
      "Akımın çok büyük bölümü küçük dirençli yoldan gider.",
    ],
    v: () => ({ kc: 1, tp: 0, ro: 0, el: "k", n: 2, at: 0, dk: 0 }),
    ui: [
      [
        "c",
        "tp",
        "Topraklama",
        [
          [0, "Yok"],
          [1, "Var"],
        ],
      ],
      [
        "c",
        "ro",
        "Kaçak akım rölesi (30 mA)",
        [
          [0, "Yok"],
          [1, "Var"],
        ],
      ],
      [
        "c",
        "el",
        "El ve zemin",
        [
          ["k", "Kuru"],
          ["i", "Islak"],
        ],
      ],
      ["s", "n", "Aynı prizde çalışan ısıtıcı", 0, 4, 1, ""],
    ],
    hs(s) {
      const Ri = s.el == "k" ? 5000 : 1000
      const It = s.tp ? 220 / 10 : 0,
        Ii = ((s.tp ? 22 : 220) / Ri) * 1000,
        Iy = s.n * 9,
        sg = Iy + It > 25,
        rl = +s.ro && It * 1000 + Ii > 30
      return { It, Ii: sg || rl ? 0 : Ii, Iy: sg || rl ? 0 : Iy, sg, rl, ham: Ii }
    },
    ol: {
      Ii: ["İnsandan geçen akım", "mA", (s) => SID.guvenlik.hs(s).Ii, 1],
      It: [
        "Toprağa giden akım",
        "A",
        (s) => {
          const h = SID.guvenlik.hs(s)
          return h.sg || h.rl ? 0 : h.It
        },
        1,
      ],
      Iy: ["Isıtıcıların akımı", "A", (s) => SID.guvenlik.hs(s).Iy, 0],
    },
    gr: ["Ii", "Iy"],
    draw(s) {
      const h = this.hs(s),
        kes = h.sg || h.rl
      R(40, 60, 150, 190, "#fff", 10)
      T("Sigorta kutusu", 115, 82, { a: "center", b: 1 })
      ;[
        ["Sigorta 25 A", h.sg],
        ["Kaçak akım|rölesi", h.rl],
      ].forEach(([a, b], i) => {
        const y = 106 + i * 74,
          v = !i || +s.ro
        R(56, y, 48, 58, v ? "#26305a" : "#dfe6f7", 6)
        if (v) {
          R(68, b ? y + 32 : y + 8, 24, 18, b ? K.kir : K.yes, 4)
        }
        a.split("|").forEach((q, j) => T(v ? q : j ? "" : "röle yok", 112, y + 20 + j * 18, { s: 13 }))
      })
      const x = 430,
        y = GY
      L(
        [
          [190, 140],
          [280, 140],
          [280, y - 70],
          [x - 74, y - 70],
        ],
        kes ? "#8a94b3" : K.kir,
        6,
      )
      R(x - 74, y - 170, 148, 170, "#eef2fb", 10)
      R(x - 74, y - 170, 148, 34, "#cfd8ee", 10)
      C(x, y - 72, 48, "#5b688f")
      C(x, y - 72, 38, "#bfe3ff")
      for (let i = 0; i < 3; i++) {
        const a = (kes ? 0 : zaman * 3) + i * 2
        C(x + cos(a) * 18, y - 72 + sin(a) * 18, 11, [K.kir, K.sar, K.mor][i])
      }
      Pg(
        [
          [x - 60, y - 120],
          [x - 48, y - 120],
          [x - 54, y - 104],
          [x - 44, y - 104],
          [x - 60, y - 82],
          [x - 55, y - 98],
          [x - 64, y - 98],
        ],
        kes ? "#8a94b3" : "#ffb02e",
      )
      T("kaçak", x - 34, y - 152, { s: 14 })
      if (+s.tp) {
        L(
          [
            [x + 40, y - 6],
            [x + 40, y + 52],
          ],
          "#0f8f5a",
          7,
        )
        for (let i = 0; i < 3; i++)
          L(
            [
              [x + 18 + i * 7, y + 54 + i * 9],
              [x + 62 - i * 7, y + 54 + i * 9],
            ],
            "#ffd24a",
            5,
          )
        E("topraklama", x + 100, y + 50)
        if (!kes) for (let i = 0; i < 5; i++) C(x + 40, y - 4 + ((zaman * 70 + i * 12) % 58), 5, K.ac)
      }
      insan(x + 122, y + 4, 170, mix("#1f4fe0", "#e8412a", clamp(h.Ii / 60, 0, 1)), { y: -1, kol: 1.15 })
      if (s.el == "i") {
        X.fillStyle = "#7fc4ff"
        X.beginPath()
        X.ellipse(x + 122, y + 8, 70, 10, 0, 0, TAU)
        X.fill()
      }
      if (h.Ii > 1)
        for (let i = 0; i < 5; i++)
          C(x + 122 + sin(i * 3 + zaman * 20) * 10, y - 120 + ((zaman * 160 + i * 28) % 120), 5, K.ac)
      const e =
        h.Ii < 1
          ? ["Hissedilmez", K.yes]
          : h.Ii < 10
            ? ["Karıncalanma, acı", K.tur]
            : h.Ii < 30
              ? ["Kas kasılması: el bırakamaz", K.kir]
              : ["Kalp için ölümcül tehlike", "#a01020"]
      R(620, 60, 250, 190, "#fff", 12)
      T("İnsandan geçen akım", 640, 88, { b: 1 })
      T(N(h.Ii, 1) + " mA", 640, 128, { s: 34, b: 1, c: e[1] })
      sar(e[0], 24).forEach((q, i) => T(q, 640, 170 + i * 22, { c: e[1], b: 1 }))
      T(h.sg ? "Sigorta attı." : h.rl ? "Röle milisaniyelerde kesti." : "Devre çalışıyor.", 640, 228)
      for (let i = 0; i < s.n; i++) {
        R(60 + i * 44, y - 56, 36, 50, "#8a94b3", 5)
        for (let j = 0; j < 3; j++) R(65 + i * 44, y - 48 + j * 14, 26, 6, kes ? "#5b688f" : "#ff5a1a", 3)
      }
    },
    gor: [
      yapT("Korumasız ve ıslak durumu gör. İnsandan geçen akımı oku.", (s) => !+s.tp && !+s.ro && s.el == "i", {
        tp: 0,
        ro: 0,
        el: "i",
      }),
      yapT("Yalnızca topraklamayı ekle: akım nasıl değişti?", (s) => +s.tp && !+s.ro, { tp: 1 }),
      yapT("Kaçak akım rölesini de ekle.", (s) => +s.tp && +s.ro, { ro: 1 }),
      yapT(
        "Meydan okuma: kaçak akım yolunu kapatmadan (topraklama yok, röle yok) yalnızca aşırı yükle sigortayı attır.",
        (s) => !+s.tp && !+s.ro && SID.guvenlik.hs(s).sg,
        { tp: 0, ro: 0, n: 3 },
      ),
    ],
    son: "Topraklama, kaçak akıma insandan çok daha küçük dirençli bir yol açar. Kaçak akım rölesi giden ve dönen akım arasındaki küçük farkı algılayıp devreyi keser. Sigorta ise insanı değil, kabloyu aşırı akımdan korur. Bozuk aletin fişini çek, ıslak elle dokunma, onarımı yetkili kişiye bırak. (Değerler modeldir.)",
    fm: "I = V / R  →  küçük direnç, büyük akım",
    an: [
      [
        "Evde 25 A’lik sigorta varken 100 mA’lik kaçak akım insandan geçiyor. Sigorta neden atmaz?",
        [
          "Akım sigortanın sınırından çok küçük olduğu için",
          "Sigorta bozuk olduğu için",
          "İnsan yalıtkan olduğu için",
          "Topraklama olduğu için",
        ],
        "100 mA ölümcül olabilir ama sigorta için önemsizdir; bunu röle algılar.",
      ],
      [
        "Kuşlar yalıtılmamış yüksek gerilim teline neden zarar görmeden konabilir?",
        [
          "İki ayağı arasındaki gerilim çok küçük olduğu için",
          "Tüyleri iletken olduğu için",
          "Telde akım olmadığı için",
          "Hafif oldukları için",
        ],
        "Akım için potansiyel farkı gerekir.",
      ],
    ],
    gun: "Banyo prizlerinin kapaklı, fişlerin üç uçlu (topraklı) olması bu kazaları önler. Acil durumda 112.",
  })

  u = "Dalgalar"
  SIM("periyot", {
    g,
    u,
    k: "FİZ.10.4.1",
    ad: "Ritmi yakala",
    bg: "gok",
    bag: "Salıncak, saat sarkacı, dönme dolap, kalbin… Hepsi kendini yineliyor. Elinde yalnızca bir kronometre var; bir turu ölçmek yerine neden on tur sayıldığını burada anlayacaksın.",
    soru: "Periyot ile frekans arasında nasıl bir ilişki vardır?",
    tah: [
      "Kalbi dakikada 75 kez atan kişinin kalp atış periyodu kaç s’dir?",
      ["0,8", "1,25", "75", "0,013"],
      "60 s / 75 = 0,8 s.",
    ],
    v: () => ({ k: "sa", t: 0, n: 0, on: 0 }),
    rs: 1,
    ui: [
      ["b", "kr", "Kronometreyi başlat / durdur"],
      [
        "c",
        "k",
        "Olay",
        [
          ["sa", "Salıncak"],
          ["dd", "Dönme dolap"],
          ["ka", "Kalp atışı"],
          ["ar", "Arı kanadı"],
        ],
      ],
    ],
    act: {
      kr: (s) => {
        if (!s.on) {
          s.t = 0
          s.n = 0
        }
        s.on = !s.on
      },
    },
    Tp: { sa: 2.6, dd: 8, ka: 0.8, ar: 0.005 },
    ol: {
      t: ["Süre", "s", (s) => s.t, 2],
      n: ["Tekrar sayısı", "", (s) => s.n, 0],
      Tp: ["Periyot t/n", "s", (s) => (s.n ? s.t / s.n : null), 3],
      f: ["Frekans n/t", "Hz", (s) => (s.t && s.n ? s.n / s.t : null), 2],
    },
    gr: ["n", "t"],
    step(s, dt) {
      s.z = (s.z || 0) + dt
      if (s.on) {
        s.t += dt
        s.n = floor(s.t / this.Tp[s.k] + 1e-9)
      }
    },
    draw(s) {
      const P = this.Tp[s.k],
        w = ((s.z || 0) * TAU) / P
      if (s.k == "sa") {
        L(
          [
            [180, GY],
            [300, 120],
            [420, GY],
          ],
          "#7a4a2a",
          12,
        )
        dondur(300, 120, -sin(w) * 0.6, () => {
          L(
            [
              [-20, 0],
              [-20, 220],
            ],
            "#5b688f",
            4,
          )
          L(
            [
              [20, 0],
              [20, 220],
            ],
            "#5b688f",
            4,
          )
          R(-30, 220, 60, 9, K.kir, 3)
          insan(0, 262, 96, K.mav)
        })
      } else if (s.k == "dd") {
        L(
          [
            [230, GY],
            [300, 250],
            [370, GY],
          ],
          "#5b688f",
          9,
        )
        C(300, 250, 150, null, K.kir, 8)
        for (let i = 0; i < 8; i++) {
          const a = w + (i * TAU) / 8,
            x = 300 + cos(a) * 150,
            y = 250 + sin(a) * 150
          L(
            [
              [300, 250],
              [x, y],
            ],
            "#e8412a66",
            3,
          )
          R(x - 18, y, 36, 28, i ? K.sar : K.mav, 8)
        }
        E("mavi kabini say", 300, 60)
      } else if (s.k == "ka") {
        const f = ((s.z || 0) % P) / P,
          k = 1 + 0.18 * exp(-((f - 0.1) ** 2) / 0.004) + 0.1 * exp(-((f - 0.3) ** 2) / 0.004)
        dondur(300, 270, 0, () => {
          X.scale(k, k)
          X.fillStyle = K.kir
          X.beginPath()
          X.moveTo(0, 95)
          X.bezierCurveTo(-150, -10, -85, -125, 0, -50)
          X.bezierCurveTo(85, -125, 150, -10, 0, 95)
          X.fill()
          X.fillStyle = "#ffffff55"
          X.beginPath()
          X.ellipse(-45, -42, 20, 12, -0.6, 0, TAU)
          X.fill()
        })
      } else {
        const y = 230 + sin(zaman * 2) * 16
        X.globalAlpha = 0.4
        for (const a of [-0.9, -0.5, -0.1]) {
          dondur(300, y - 20, a, () => {
            X.fillStyle = "#fff"
            X.beginPath()
            X.ellipse(0, -64, 24, 60, 0, 0, TAU)
            X.fill()
          })
        }
        X.globalAlpha = 1
        X.fillStyle = K.sar
        X.beginPath()
        X.ellipse(300, y, 72, 44, 0, 0, TAU)
        X.fill()
        for (const d of [-30, 0, 30]) R(294 + d, y - 36 + abs(d) * 0.3, 12, 72 - abs(d) * 0.6, K.ink, 5)
        C(378, y - 6, 25, K.ink)
        C(386, y - 12, 6, "#fff")
        E("kanat gözle sayılamaz: 200 kez/s", 300, GY - 60)
      }
      R(560, 70, 290, 220, "#fff", 14)
      C(705, 166, 76, "#f2f5ff", K.ink, 6)
      L(
        [
          [705, 166],
          [705 + sin((s.t / 60) * TAU * 6) * 56, 166 - cos((s.t / 60) * TAU * 6) * 56],
        ],
        K.kir,
        5,
      )
      T(N(s.t, 2) + " s", 705, 262, { a: "center", s: 24, b: 1 })
      E("tekrar: " + s.n, 705, 316, "#ffd24a", K.ink, 24)
    },
    gor: [
      yapT(
        "Salıncakta en az 5 salınım say, durdur ve kaydet.",
        (s, Q) => Q.some((r) => r.n >= 5),
        { k: "sa" },
        14,
        "kr",
      ).with(2, (s) => {
        ayar("k", "sa")
        eylem("kr")
        kos(14)
        eylem("kr")
        kaydet()
      }),
      [
        "Dönme dolap ve kalp için de birer ölçüm kaydet.",
        (s, Q) => new Set(Q.filter((r) => r.n).map((r) => round(r.Tp * 2))).size >= 3,
        (s) => {
          for (const k of ["dd", "ka"]) {
            ayar("k", k)
            eylem("kr")
            kos(17)
            eylem("kr")
            kaydet()
          }
        },
      ],
      yapT(
        "Arının kanadını ölç: 1 saniyede kaç titreşim?",
        (s) => s.k == "ar" && s.n >= 100,
        { k: "ar" },
        1,
        "kr",
      ),
    ],
    son: "Periyot bir tam tekrarın süresi, frekans birim zamandaki tekrar sayısıdır; biri ötekinin tersidir. Çok sayıda tekrar ölçüp bölmek, tepki süresinden gelen ölçüm hatasını küçültür.",
    fm: "f = 1 / T",
    an: [
      [
        "Kronometreye basma hatası 0,2 s olan biri tek salınım yerine 20 salınım ölçerse periyottaki hata ne olur?",
        ["0,01 s’ye iner", "4 s’ye çıkar", "0,2 s kalır", "Sıfır olur"],
        "0,2 / 20 = 0,01.",
      ],
      [
        "Dönme dolabın iki kat hızlı dönmesi neyi değiştirir?",
        [
          "Periyot yarıya iner, frekans iki katına çıkar",
          "İkisi de iki katına çıkar",
          "Periyot iki katına çıkar",
          "Yalnızca frekans yarıya iner",
        ],
        "f·T = 1.",
      ],
    ],
    gun: "Akıllı saatler nabzı, kan akışındaki periyodik değişimi ışıkla sayarak ölçer.",
  })

  SIM("dalga", {
    g,
    u,
    k: "FİZ.10.4.2, 10.4.3",
    ad: "Stadyum dalgası",
    bg: "koyu",
    bag: "Tribünde Meksika dalgası turluyor ama kimse yerini değiştirmiyor. Peki ilerleyen ne? Yaya ve ipe aynı soruyu soracak, işaretli noktayı gözünden kaçırmayacaksın.",
    soru: "Dalga ilerlerken madde de ilerler mi?",
    tah: [
      "Denizdeki martı, altından dalga geçerken ne yapar?",
      ["Yaklaşık olduğu yerde inip kalkar", "Dalgayla kıyıya gider", "Dalgaya karşı gider", "Batar"],
      "Dalga enerjiyi taşır, maddeyi değil.",
    ],
    v: () => ({ c: "e", A: 50, f: 0.8, t: 0 }),
    ui: [
      [
        "c",
        "c",
        "Dalga türü",
        [
          ["e", "Enine (ip)"],
          ["b", "Boyuna (yay)"],
        ],
      ],
      ["s", "A", "Genlik", 10, 80, 10, "cm"],
      ["s", "f", "Kaynağın frekansı", 0.4, 2, 0.2, "Hz"],
      ["b", "dn", "Dondur / sürdür"],
    ],
    act: { dn: (s) => (s.dn = !s.dn) },
    hiz: 2,
    ol: {
      f: ["Frekans", "Hz", (s) => s.f],
      Tp: ["Periyot", "s", (s) => 1 / s.f],
      l: ["Dalga boyu", "m", (s) => 2 / s.f],
      v: ["Yayılma sürati", "m/s", (s) => 2, 1],
      A: ["Genlik", "cm", (s) => s.A, 0],
    },
    gr: ["f", "l"],
    step(s, dt) {
      if (!s.dn) s.t += dt
    },
    draw(s) {
      const k = (TAU * s.f) / 2 / 130,
        y = 230,
        x0 = 70,
        f = (x) => sin((x - x0) * k - s.t * s.f * TAU),
        lx = (2 / s.f) * 130
      L(
        [
          [x0, y],
          [840, y],
        ],
        "#ffffff55",
        2,
        [6, 6],
      )
      if (s.c == "e") {
        const p = []
        for (let x = x0; x <= 840; x += 4) p.push([x, y - f(x) * s.A])
        L(p, K.sar, 7)
        for (let i = 1; i < 20; i++) {
          const x = x0 + i * 40
          C(x, y - f(x) * s.A, i == 9 ? 13 : 6, i == 9 ? K.kir : "#fff", i == 9 ? "#fff" : null, 3)
        }
        let c = x0 + (PI / 2 + ((s.t * s.f * TAU) % TAU)) / k
        while (c - lx > x0) c -= lx
        if (c + lx < 850) {
          L(
            [
              [c, y - s.A - 8],
              [c, y - s.A - 34],
            ],
            "#fff",
            2,
          )
          L(
            [
              [c + lx, y - s.A - 8],
              [c + lx, y - s.A - 34],
            ],
            "#fff",
            2,
          )
          ok(c + lx / 2, y - s.A - 26, c + lx, y - s.A - 26, K.ac, 4)
          ok(c + lx / 2, y - s.A - 26, c, y - s.A - 26, K.ac, 4)
          E("dalga boyu " + N(2 / s.f, 2) + " m", c + lx / 2, y - s.A - 48, K.ac)
        }
        ok(850, y, 850, y - s.A, K.pem, 5)
        E("genlik", 846, y + 22, K.pem)
      } else {
        const n = 150,
          a = s.A * 0.24
        for (let i = 0; i < n; i++) {
          const q = x0 + i * 5.1,
            x = q + f(q) * a
          L(
            [
              [x, y - 46],
              [x + 3, y + 46],
            ],
            i == 70 ? K.kir : mix("#ffd24a", "#ffffff", 0.2),
            i == 70 ? 7 : 2.4,
          )
        }
        E("sıkışma", x0 + ((PI + s.t * s.f * TAU) % TAU) / k + (lx < 200 ? 0 : 0), y - 74, K.ac)
        E("kırmızı halka gidip gelir, ilerlemez", 450, y + 84)
      }
      const q = x0 + (s.c == "e" ? 360 : 357),
        yy = GY - 20
      R(180, yy - 54, 540, 86, "#ffffff14", 10)
      T("İşaretli noktanın hareketi", 200, yy - 32, { s: 15 })
      const kk = s.c == "e" ? -1 : 1
      ok(560, yy, 560 + (s.c == "e" ? 0 : kk * f(q) * 70), yy + (s.c == "e" ? -f(q) * 32 : 0), K.kir, 7)
      C(560, yy, 4, "#fff")
      ok(640, yy, 705, yy, K.sar, 6)
      T("dalga", 672, yy - 20, { a: "center", s: 14 })
      T(s.c == "e" ? "Titreşim ⟂ yayılma" : "Titreşim ∥ yayılma", 200, yy + 6, { b: 1, s: 19 })
    },
    gor: [
      olcT("Enine dalgada dört farklı frekansta dalga boyunu kaydet.", "f", [0.4, 0.8, 1.2, 1.6]),
      yapT("Boyuna dalgaya geç, kırmızı halkayı izle.", (s) => s.c == "b" && s.t > 1, { c: "b" }, 1.5),
      yapT("Meydan okuma: dalga boyunu tam 2 m yap.", (s) => abs(2 / s.f - 2) < 0.01, { f: 1 }),
    ],
    son: "Dalgada enerji ilerler, ortamın tanecikleri denge konumu çevresinde titreşir. Frekansı kaynak, yayılma süratini ortam belirler. Titreşim yayılmaya dikse enine, paralelse boyuna dalgadır. Ses havada boyuna mekanik, ışık enine elektromanyetik dalgadır.",
    fm: "v = λ · f",
    an: [
      [
        "Aynı ipte frekans iki katına çıkarılıyor. Dalga boyu-1/f grafiği doğru çıkıyor. Eğim neyi verir?",
        ["Yayılma süratini", "Genliği", "Periyodu", "Enerjiyi"],
        "λ = v·(1/f).",
      ],
      [
        "Uzaydaki patlamanın sesi neden Dünya’dan duyulmaz ama ışığı görülür?",
        [
          "Ses mekanik dalgadır, ortam ister; ışık boşlukta yayılır",
          "Ses ışıktan hızlıdır",
          "Işık boyuna dalgadır",
          "Ses uzayda çok tizdir",
        ],
        "Dalgalar enerji türüne göre mekanik ve elektromanyetik olarak ayrılır.",
      ],
    ],
    gun: "Doktorun ultrason cihazı boyuna, radyo vericisi enine dalga kullanır.",
  })

  SIM("dalgahiz", {
    g,
    u,
    k: "FİZ.10.4.4",
    ad: "Bağlama teli yarışı",
    bg: "lab",
    bag: "Bağlama ustası burguyu çevirip teli gerdikçe ses inceliyor. İki tele aynı anda birer atma gönder ve hangisinin önce varacağını tahmin et.",
    soru: "Bir teldeki atmanın sürati nelere bağlıdır?",
    tah: [
      "Teli geren kuvvet 4 katına çıkarılırsa atmanın sürati ne olur?",
      ["2 katına çıkar", "4 katına çıkar", "Değişmez", "Yarıya iner"],
      "Sürat, gerilme kuvvetinin kareköküyle artar.",
    ],
    v: () => ({ F1: 20, m1: 5, F2: 80, m2: 5, A: 30, t: 0, go: 0 }),
    rs: 1,
    ui: [
      ["b", "go", "Atmaları gönder"],
      ["s", "F1", "1. telin gerilmesi", 10, 160, 10, "N"],
      ["s", "m1", "1. telin kalınlığı (kütle/boy)", 1, 20, 1, "g/m"],
      ["s", "F2", "2. telin gerilmesi", 10, 160, 10, "N"],
      ["s", "m2", "2. telin kalınlığı (kütle/boy)", 1, 20, 1, "g/m"],
      ["s", "A", "Atmanın genliği", 10, 50, 10, "mm"],
    ],
    act: {
      go: (s) => {
        s.t = 0
        s.go = 1
      },
    },
    vv: (F, m) => sqrt(F / (m / 1000)),
    ol: {
      F1: ["1. gerilme", "N", (s) => s.F1, 0],
      m1: ["1. kütle/boy", "g/m", (s) => s.m1, 0],
      v1: ["1. sürat", "m/s", (s) => SID.dalgahiz.vv(s.F1, s.m1), 1],
      v2: ["2. sürat", "m/s", (s) => SID.dalgahiz.vv(s.F2, s.m2), 1],
    },
    gr: ["F1", "v1"],
    step(s, dt) {
      if (s.go) s.t += dt * 0.02
    },
    draw(s) {
      ;[
        [s.F1, s.m1, 160, K.mav],
        [s.F2, s.m2, 330, K.kir],
      ].forEach(([F, m, y, c], i) => {
        const v = this.vv(F, m),
          d = min(6, v * s.t),
          x = 80 + (d / 6) * 640,
          p = []
        R(50, y - 26, 30, 60, "#7a4a2a", 6)
        C(730, y, 18, "#c8d2ea", "#5b688f", 4)
        L(
          [
            [730, y - 18],
            [748, y + 4],
            [748, y + 40],
          ],
          c,
          2 + m * 0.35,
        )
        R(726, y + 40, 44, 16 + F * 0.18, "#5b688f", 5)
        T(F + " N", 748, y + 50 + F * 0.09, { a: "center", c: "#fff", s: 13 })
        for (let q = 80; q <= 730; q += 5)
          p.push([q, y - (s.go && d < 6 ? s.A * 1.3 * exp(-(((q - x) / 20) ** 2)) : 0)])
        L(p, c, 2 + m * 0.35)
        E(i + 1 + ". tel   " + N(v, 0) + " m/s", 400, y - 76, "#fff", c, 18)
        if (s.go && d >= 6) E("vardı", 800, y, "#0f8f5a", "#fff")
      })
      E("Tel boyu 6 m, zaman 50 kat yavaş", 400, GY + 40, "#ffd24a")
    },
    gor: [
      yapT("Atmaları gönder: hangi tel kazandı?", (s) => s.go && s.t > 0.06, {}, 4, "go"),
      olcT(
        "1. telde yalnızca gerilmeyi değiştir, dört ölçüm kaydet. Veri’de √F’yi dene.",
        "F1",
        [10, 40, 90, 160],
      ),
      yapT(
        "Yalnızca genliği değiştirip yeniden gönder. Sürat değişti mi?",
        (s) => s.A >= 50 && s.go && s.t > 0.01,
        { A: 50 },
        1.5,
        "go",
      ),
      yapT(
        "Meydan okuma: farklı kalınlıktaki iki telde atmalar aynı anda varsın.",
        (s) => s.m1 != s.m2 && abs(SID.dalgahiz.vv(s.F1, s.m1) - SID.dalgahiz.vv(s.F2, s.m2)) < 1,
        { F1: 20, m1: 5, F2: 80, m2: 20 },
      ),
    ],
    son: "Yayılma sürati ortamın özelliğidir: tel gerildikçe artar, kalınlaştıkça azalır. Genlik ve frekans sürati değiştirmez. Su dalgalarında derinlik, seste ortamın cinsi ve sıcaklığı aynı rolü oynar.",
    fm: "v = √(F / μ),  μ = kütle / boy",
    an: [
      [
        "Sürat-gerilme grafiği eğri, sürat-√F grafiği doğru çıkıyor. Bu ne demektir?",
        [
          "Sürat gerilmenin kareköküyle doğru orantılıdır",
          "Sürat gerilmeden bağımsızdır",
          "Ölçümler hatalıdır",
          "Sürat gerilmenin karesiyle artar",
        ],
        "Doğrulaştırma, aradaki bağıntıyı bulmanın yoludur.",
      ],
      [
        "Sesin sürati katıda, sıvıda ve gazda genelde nasıl sıralanır?",
        ["Katı > sıvı > gaz", "Gaz > sıvı > katı", "Hepsinde aynı", "Sıvı > gaz > katı"],
        "Tanecikler arası etkileşim güçlendikçe titreşim daha hızlı aktarılır.",
      ],
    ],
    gun: "Bağlamada perdeye basmak telin boyunu, burgu gerilmeyi değiştirir; ikisi de sesin frekansını ayarlar.",
  })

  const LE = (s) => {
    const w = new Dalga()
    s.w = w
    SID.legen.eng(s)
  }
  SIM("legen", {
    g,
    u,
    k: "FİZ.10.4.5",
    ad: "Dalga leğeni",
    bg: "koyu",
    bag: "Limandaki mendirek dalgaları geri çeviriyor; kıyıya yaklaşan dalgalar ise yavaşlayıp yön değiştiriyor. Bu leğendeki dalgalar gerçek dalga denklemiyle hesaplanıyor: istediğin yere dokun, su kabarsın.",
    soru: "Derinlik azalınca dalganın sürati, dalga boyu ve frekansı nasıl değişir?",
    tah: [
      "Derin sudan sığ suya geçen su dalgasında hangisi değişmez?",
      ["Frekans", "Sürat", "Dalga boyu", "Hiçbiri değişmez"],
      "Frekansı kaynak belirler.",
    ],
    v: () => ({ ky: "d", en: "s", f: 1.6, s: 0.5, w: null }),
    ui: [
      [
        "c",
        "ky",
        "Kaynak",
        [
          ["d", "Doğrusal"],
          ["n", "Noktasal"],
        ],
      ],
      [
        "c",
        "en",
        "Leğende ne var?",
        [
          ["s", "Sığ bölge (eğik)"],
          ["d", "Düz engel (45°)"],
          ["c", "Çukur engel"],
          ["t", "Tümsek engel"],
          ["b", "Boş"],
        ],
      ],
      ["s", "f", "Kaynağın frekansı", 0.8, 3, 0.2, "Hz"],
      ["s", "s", "Sığ bölge derinliği", 0.2, 1, 0.1, ""],
    ],
    ch(s, k) {
      if (k == "en" || k == "s" || k == "ky") LE(s)
    },
    sig(s, x, y) {
      return s.en == "s" && x > 84 + (y - 52) * 0.55
    },
    eng(s) {
      const w = s.w,
        c = 0.22
      for (let y = 0, i = 0; y < w.h; y++)
        for (let x = 0; x < w.w; x++, i++) {
          w.c[i] = this.sig(s, x, y) ? c * s.s : c
          const dx = x - 125,
            dy = y - 52
          w.m[i] = +(
            (s.en == "d" && abs(x - 120 - (y - 52)) < 3 && abs(y - 52) < 34) ||
            (s.en == "c" && abs(hypot(x - 86, dy) - 56) < 2.2 && x > 116) ||
            (s.en == "t" && abs(hypot(x - 160, dy) - 46) < 2.2 && x < 146)
          )
        }
    },
    ol: {
      f: ["Frekans", "Hz", (s) => s.f],
      l1: ["Derinde dalga boyu", "cm", (s) => 12.3 / s.f, 1],
      l2: ["Sığda dalga boyu", "cm", (s) => (s.en == "s" ? (12.3 / s.f) * sqrt(s.s) : null), 1],
      v1: ["Derinde sürat", "cm/s", (s) => 12.3, 1],
      v2: ["Sığda sürat", "cm/s", (s) => (s.en == "s" ? 12.3 * sqrt(s.s) : null), 1],
    },
    gr: ["l1", "l2"],
    step(s, dt) {
      if (!s.w) LE(s)
      const w = s.w,
        o = s.f * 0.105,
        n = dt > 0.02 ? 4 : 3
      for (let i = 0; i < n; i++)
        w.step((a, t) => {
          const v = sin(t * o) * min(1, t / 60)
          if (s.ky == "d") for (let y = 1; y < 103; y++) a[y * w.w + 22] += v * o * 0.8
          else a[52 * w.w + 34] = v * 4
        })
    },
    draw(s) {
      if (!s.w) LE(s)
      s.w.ciz(50, 14, 800, 462, (x, y) => this.sig(s, x, y))
      X.strokeStyle = "#c8d2ea"
      X.lineWidth = 10
      X.beginPath()
      X.roundRect(48, 12, 804, 466, 10)
      X.stroke()
      if (s.en == "s") {
        E("derin", 190, 452)
        E("sığ", 760, 452, "#cfeaff")
        L(
          [
            [50 + 84.0 * 4.44 - 52 * 0.55 * 4.44, 16],
            [50 + 84 * 4.44 + 52 * 0.55 * 4.44, 476],
          ],
          "#ffffff99",
          2,
          [7, 6],
        )
      }
      E("λ = " + N(12.3 / s.f, 1) + " cm", 190, 40)
      if (s.en == "s") E("λ = " + N((12.3 / s.f) * sqrt(s.s), 1) + " cm", 720, 40, "#cfeaff")
    },
    drag(s, x, y, f) {
      if (f == "u" || !s.w) return
      const a = round((x - 50) / 4.44),
        b = round((y - 14) / 4.44),
        w = s.w
      for (let j = -3; j <= 3; j++)
        for (let i = -3; i <= 3; i++) {
          const p = a + i,
            q = b + j
          if (p > 1 && q > 1 && p < w.w - 2 && q < w.h - 2) w.a[q * w.w + p] = 1.6 * exp(-(i * i + j * j) / 5)
        }
    },
    gor: [
      olcT("Sığ bölge varken üç farklı frekansta iki dalga boyunu da kaydet.", "f", [1, 1.6, 2.4]),
      yapT(
        "Düz engel koy: gelen ve yansıyan dalgaların açısını izle.",
        (s) => s.en == "d" && s.w?.t > 200,
        { en: "d", ky: "d" },
        3,
      ),
      yapT(
        "Çukur engeli dene: doğrusal dalgalar nerede toplanıyor?",
        (s) => s.en == "c" && s.ky == "d" && s.w?.t > 300,
        { en: "c" },
        4,
      ),
      yapT(
        "Noktasal kaynağı çukur engelle birleştir: parabolik antenin tersini gör.",
        (s) => s.en == "c" && s.ky == "n" && s.w?.t > 200,
        { ky: "n" },
        3,
      ),
    ],
    son: "Su dalgaları engelden, gelme açısına eşit açıyla yansır. Çukur engel dalgaları odakta toplar, tümsek engel dağıtır. Sığ suda sürat ve dalga boyu küçülür, frekans değişmez; bu yüzden dalga eğik geldiğinde yön değiştirir (kırılır).",
    fm: "f sabit →  v₁/λ₁ = v₂/λ₂",
    an: [
      [
        "Sığ ve derin bölgedeki dalga boyları için λ_sığ-λ_derin grafiği orijinden geçen doğru çıkıyor. Eğim neyi gösterir?",
        ["Süratlerin oranını", "Frekansların oranını", "Genliklerin farkını", "Periyodu"],
        "f aynı olduğundan λ oranı v oranına eşittir.",
      ],
      [
        "Açıkta eğik gelen dalgalar kıyıya neredeyse paralel ulaşır. Neden?",
        [
          "Sığ sularda yavaşlayan bölüm geride kalır, dalga cephesi kıyıya döner",
          "Rüzgâr yön değiştirir",
          "Dalganın frekansı artar",
          "Kıyı dalgayı çeker",
        ],
        "Kırılma, dalga cephesini kıyıya paralelleştirir.",
      ],
    ],
    gun: "Çanak antenler radyo dalgalarını, bu leğendeki çukur engel gibi tek noktada toplar.",
  })

  const B3 = [
    ["Alçak", 90, 2.6],
    ["Orta", 170, 1.5],
    ["Yüksek", 270, 0.8],
  ]
  SIM("rezonans", {
    g,
    u,
    k: "FİZ.10.4.6",
    ad: "Sallanan şehir: rezonans",
    bg: "gok",
    bag: "1985’te Meksika’da deprem, kısa ve çok yüksek binaları ayakta bırakıp orta katlı binaları yıktı. Sarsma masasındaki üç binayla aynı bilmeceyi çözeceksin.",
    soru: "Neden aynı deprem bazı binaları diğerlerinden çok daha fazla sallar?",
    tah: [
      "Salıncağı büyük genlikle sallamak için itme sıklığı ne olmalı?",
      ["Salıncağın doğal frekansına eşit", "Olabildiğince hızlı", "Olabildiğince yavaş", "Fark etmez"],
      "Rezonans, frekanslar çakışınca olur.",
    ],
    v: () => ({
      f: 1.1,
      A: 6,
      s: 0,
      b: [
        [0, 0],
        [0, 0],
        [0, 0],
      ],
      p: 0,
      t: 0,
      mx: [0, 0, 0],
    }),
    ui: [
      ["s", "f", "Yerin titreşim frekansı", 0.4, 3.4, 0.1, "Hz"],
      ["s", "A", "Yerin genliği", 2, 10, 1, "cm"],
      [
        "c",
        "s",
        "Deprem yalıtımı",
        [
          [0, "Yok"],
          [1, "Var"],
        ],
      ],
    ],
    ch: (s) => {
      s.t = 0
      s.mx = [0, 0, 0]
    },
    gn: (s, i) => {
      const f0 = B3[i][2],
        r = s.f / f0,
        z = +s.s ? 0.35 : 0.06,
        g = 1 / sqrt((1 - r * r) ** 2 + (2 * z * r) ** 2)
      return s.A * g * (+s.s ? 0.45 : 1)
    },
    ol: {
      f: ["Yer frekansı", "Hz", (s) => s.f, 1],
      a: ["Alçak bina genliği", "cm", (s) => SID.rezonans.gn(s, 0), 1],
      b: ["Orta bina genliği", "cm", (s) => SID.rezonans.gn(s, 1), 1],
      c: ["Yüksek bina genliği", "cm", (s) => SID.rezonans.gn(s, 2), 1],
    },
    gr: ["f", "b"],
    step(s, dt) {
      s.t += dt
      s.p += TAU * s.f * dt
    },
    draw(s) {
      const y = GY - 16,
        ds = sin(s.p) * s.A * 1.2
      R(60 + ds, y, 500, 18, "#5b688f", 4)
      for (let i = 0; i < 9; i++) C(90 + i * 55, y + 24, 7, K.ink)
      B3.forEach(([ad, h, f0], i) => {
        const x = 140 + i * 165 + ds,
          a = this.gn(s, i),
          q = sin(s.p - (s.f > f0 ? PI * 0.8 : 0.2)) * min(a * 1.15, 95),
          w = i == 2 ? 74 : 92,
          n = round(h / 26)
        for (let k = 0; k < n; k++) {
          const t0 = (k / n) ** 1.6,
            t1 = ((k + 1) / n) ** 1.6,
            y0 = y - (k * h) / n - (+s.s ? 8 : 0),
            y1 = y0 - h / n
          Pg(
            [
              [x - w / 2 + q * t0, y0],
              [x + w / 2 + q * t0, y0],
              [x + w / 2 + q * t1, y1],
              [x - w / 2 + q * t1, y1],
            ],
            [K.tur, K.kir, K.mor][i],
            "#ffffff88",
            1.5,
          )
          for (let j = 0; j < 3; j++)
            R(x - w / 2 + 12 + (j * (w - 24)) / 2.6 + (q * (t0 + t1)) / 2, y1 + 6, 12, 11, "#ffefc9", 2)
        }
        if (+s.s) for (const d of [-0.3, 0.3]) R(x + w * d - 9, y - 8, 18, 8, K.ink, 3)
        E(
          ad + (a > 45 ? ": yıkım riski!" : ""),
          x,
          y - h - 34,
          a > 45 ? "#e8412a" : "#fff",
          a > 45 ? "#fff" : K.ink,
        )
      })
      const F = [...Array(61)].map((_, i) => 0.4 + i * 0.05),
        G = (i) => ({
          p: F.map((f) => [f, min(100, this.gn({ ...s, f }, i))]),
          c: [K.tur, K.kir, K.mor][i],
          n: B3[i][0],
        })
      const p = plot(600, 50, 285, 270, [G(0), G(1), G(2)], {
        xl: "frekans (Hz)",
        yl: "cm",
        x0: 0.4,
        x1: 3.4,
        y1: 100,
      })
      L(
        [
          [p.fx(s.f), p.py],
          [p.fx(s.f), p.py + p.ph],
        ],
        K.ink,
        2,
        [5, 4],
      )
    },
    gor: [
      yapT(
        "Yalnızca yüksek binayı rezonansa sok.",
        (s) => SID.rezonans.gn(s, 2) > 45 && SID.rezonans.gn(s, 0) < 20,
        { f: 0.8 },
      ),
      yapT("Şimdi orta binanın doğal frekansını bul.", (s) => s.f == 1.5, { f: 1.5 }),
      yapT("Rezonans sürerken deprem yalıtımını aç.", (s) => +s.s && abs(s.f - 1.5) < 0.11, { s: 1 }),
      olcT("Yalıtımlı durumda dört farklı frekansta genlikleri kaydet.", "f", [0.8, 1.2, 1.6, 2.4]),
    ],
    son: "Her yapının bir doğal frekansı vardır; yükseldikçe doğal frekans küçülür. Yerin titreşim frekansı buna eşit olunca genlik hızla büyür: rezonans. Sönümleyiciler ve deprem yalıtımı, enerjiyi soğurarak genliği düşürür.",
    fm: "f_uyarıcı = f_doğal → rezonans",
    an: [
      [
        "Askerler köprüden geçerken neden uygun adımı bozar?",
        [
          "Adım frekansı köprünün doğal frekansına denk gelebileceği için",
          "Köprünün ağırlığı azalsın diye",
          "Ses çıkmasın diye",
          "Daha hızlı geçmek için",
        ],
        "Düzenli itme rezonans oluşturabilir.",
      ],
      [
        "Frekans-genlik grafiğinde yalıtımlı binanın tepesi alçalıp yayvanlaşıyor. Bunun anlamı nedir?",
        [
          "Sönüm artmıştır, tek bir frekansa duyarlılık azalmıştır",
          "Bina ağırlaşmıştır",
          "Deprem küçülmüştür",
          "Bina yükselmiştir",
        ],
        "Sönüm rezonans tepesini bastırır.",
      ],
    ],
    gun: "Türkiye’de birçok şehir hastanesi deprem yalıtım birimleri üzerinde yükselir.",
  })

  const SIS = [
    ["Ankara", 240, 130],
    ["Konya", 300, 330],
    ["İzmir", 640, 390],
  ]
  SIM("deprem", {
    g,
    u,
    k: "FİZ.10.4.7",
    ad: "Depremin merkezini bul",
    bg: "koyu",
    bag: "Gece 04.17. Üç gözlemevinin sismografı peş peşe titriyor. Kurtarma ekipleri nereye gidecek? P ve S dalgaları arasındaki süre farkından merkezi bulmak sana düştü.",
    soru: "Tek bir istasyon merkezi bulmaya yeter mi? Neden üç istasyon gerekir?",
    tah: [
      "Hangi deprem dalgası istasyona önce ulaşır?",
      ["P dalgası", "S dalgası", "Yüzey dalgası", "Hepsi aynı anda"],
      "P (birincil) dalgaları boyunadır ve en hızlıdır.",
    ],
    v: () => ({
      t: 0,
      go: 0,
      x: 460,
      y: 240,
      o: [
        [150, 250],
        [430, 150],
        [520, 300],
        [380, 420],
        [700, 200],
      ][floor(rnd() * 5)],
      bt: 0,
    }),
    ui: [
      ["b", "go", "Depremi başlat"],
      ["b", "bak", "Tahminimi denetle"],
      ["b", "yeni", "Yeni deprem"],
    ],
    act: {
      go: (s) => {
        s.t = 0
        s.go = 1
        s.bt = 0
      },
      bak: (s) => {
        if (s.go) s.bt = 1
      },
      yeni: (s) => {
        const o = s.o
        do s.o = [140 + rnd() * 560, 90 + rnd() * 330]
        while (hypot(o[0] - s.o[0], o[1] - s.o[1]) < 120)
        s.t = 0
        s.go = 0
        s.bt = 0
        s.ik = 1
      },
    },
    ist: [
      ["Kuzey", 170, 90],
      ["Doğu", 720, 130],
      ["Güney", 420, 460],
    ],
    ol: {
      a: ["Kuzey: S−P farkı", "s", (s) => SID.deprem.dt(s, 0), 1],
      b: ["Doğu: S−P farkı", "s", (s) => SID.deprem.dt(s, 1), 1],
      c: ["Güney: S−P farkı", "s", (s) => SID.deprem.dt(s, 2), 1],
      h: ["Tahmin hatası", "km", (s) => (s.bt ? hypot(s.x - s.o[0], s.y - s.o[1]) * 0.5 : null), 0],
    },
    gr: ["a", "b"],
    km: (s, i) => {
      const p = SID.deprem.ist[i]
      return hypot(s.o[0] - p[1], s.o[1] - p[2]) * 0.5
    },
    dt(s, i) {
      const k = this.km(s, i)
      return s.go && s.t >= k / 3.5 ? k / 3.5 - k / 6 : null
    },
    step(s, dt) {
      if (s.go) s.t += dt * 10
    },
    draw(s) {
      R(110, 40, 650, 460, "#2b7a52", 16)
      for (let i = 0; i < 7; i++) {
        X.globalAlpha = 0.25
        X.fillStyle = "#b9d98a"
        X.beginPath()
        X.ellipse(180 + i * 90, 130 + ((i * 137) % 300), 60, 26, i, 0, TAU)
        X.fill()
      }
      X.globalAlpha = 1
      this.ist.forEach(([ad, x, y], i) => {
        const d = this.dt(s, i),
          k = this.km(s, i)
        if (d != null) {
          const r = d * 8.4 * 2
          C(x, y, r, null, [K.sar, K.ac, K.pem][i], 4)
        }
        Pg(
          [
            [x - 13, y + 10],
            [x, y - 14],
            [x + 13, y + 10],
          ],
          [K.sar, K.ac, K.pem][i],
          "#0b1240",
          2,
        )
        E(ad + (d != null ? " " + N(d * 8.4, 0) + " km" : ""), x, y + 30)
      })
      tutamak(s.x, s.y, 16)
      E("tahminim", s.x, s.y - 34, "#ffd24a")
      if (s.bt) {
        C(s.o[0], s.o[1], 10, K.kir, "#fff", 4)
        for (let i = 0; i < 3; i++)
          C(
            s.o[0],
            s.o[1],
            14 + ((zaman * 40 + i * 22) % 66),
            null,
            alfa("#e8412a", 0.8 - ((zaman * 40 + i * 22) % 66) / 84),
            4,
          )
        const h = hypot(s.x - s.o[0], s.y - s.o[1]) * 0.5
        E(
          h <= 12
            ? "Ekipler doğru yerde! Hata " + N(h, 0) + " km"
            : "Hata " + N(h, 0) + " km. Çemberlerin kesişimine bak.",
          436,
          22,
          h <= 12 ? "#0f8f5a" : "#e8412a",
          "#fff",
          18,
        )
      } else
        E(
          s.go ? "Çemberlerin kesiştiği yere halkayı sürükle" : "Depremi başlat, sismografları izle",
          436,
          22,
          "#ffd24a",
          K.ink,
          17,
        )
      for (let i = 0; i < 3; i++) {
        const y = 66 + i * 142,
          k = this.km(s, i),
          tp = k / 6,
          ts = k / 3.5
        R(776, y - 14, BR > 930 ? 150 : 118, 126, "#fff", 6)
        const p = [],
          n = 100,
          w = BR > 930 ? 140 : 108
        for (let j = 0; j <= n; j++) {
          const t = (j / n) * 70
          if (t > s.t || !s.go) break
          let a = 0.5 * sin(j * 9)
          if (t > tp) a += 9 * exp(-(t - tp) * 0.12) * sin(t * 7)
          if (t > ts) a += 30 * exp(-(t - ts) * 0.09) * sin(t * 4)
          p.push([781 + (j / n) * w, y + 54 + a])
        }
        L(p, [K.tur, K.mav, K.kir][i], 2)
        T(this.ist[i][0], 782, y + 2, { c: K.ink, s: 13, b: 1 })
        const px = (t) => 781 + (t / 70) * w
        if (s.go && s.t > tp) {
          L(
            [
              [px(tp), y + 18],
              [px(tp), y + 92],
            ],
            K.ink,
            1.5,
            [3, 3],
          )
          T("P", px(tp), y + 102, { a: "center", s: 12, c: K.ink, b: 1 })
        }
        if (s.go && s.t > ts) {
          L(
            [
              [px(ts), y + 18],
              [px(ts), y + 92],
            ],
            K.ink,
            1.5,
            [3, 3],
          )
          T("S", px(ts), y + 102, { a: "center", s: 12, c: K.ink, b: 1 })
        }
      }
    },
    drag(s, x, y, f) {
      if (f != "u") {
        s.x = clamp(x, 115, 755)
        s.y = clamp(y, 45, 495)
        s.bt = 0
      }
    },
    gor: [
      yapT(
        "Depremi başlat, üç istasyonda da S dalgası gelene kadar bekle.",
        (s) => [0, 1, 2].every((i) => SID.deprem.dt(s, i) != null),
        {},
        12,
        "go",
      ),
      [
        "Çemberlerin kesişimine halkayı koy ve denetle (hata en çok 12 km).",
        (s) => s.bt && hypot(s.x - s.o[0], s.y - s.o[1]) * 0.5 <= 12,
        (s) => {
          s.x = s.o[0] + 4
          s.y = s.o[1]
          eylem("bak")
        },
      ],
      [
        "Meydan okuma: yeni bir depremde hatayı 5 km’nin altına indir.",
        (s) => s.bt && s.ik && hypot(s.x - s.o[0], s.y - s.o[1]) * 0.5 <= 5,
        (s) => {
          eylem("yeni")
          s.ik = 1
          eylem("go")
          kos(12)
          s.x = s.o[0]
          s.y = s.o[1]
          eylem("bak")
        },
      ],
    ],
    son: "P dalgası boyuna ve hızlı, S dalgası enine ve yavaştır. İkisi arasındaki süre farkı istasyonun merkeze uzaklığını verir. Tek istasyon yalnızca bir çember çizer; üç çember tek noktada kesişir. Büyüklük açığa çıkan enerjiyi, şiddet ise o yerdeki etkiyi anlatır.",
    fm: "d ≈ 8,4 km/s · (t_S − t_P)",
    an: [
      [
        "Erken uyarı sistemleri neden birkaç saniye kazandırabilir?",
        [
          "Zararsız sayılabilecek P dalgası, yıkıcı S ve yüzey dalgalarından önce geldiği için",
          "Depremi önceden bildiği için",
          "S dalgası daha hızlı olduğu için",
          "Elektrik dalgaları depremi durdurduğu için",
        ],
        "P dalgası algılanınca uyarı ışık hızında iletilir.",
      ],
      [
        "Aynı depremin şiddeti iki ilçede farklı, büyüklüğü aynı açıklanıyor. Neden?",
        [
          "Şiddet uzaklık, zemin ve yapıya göre değişir; büyüklük kaynaktaki enerjidir",
          "Ölçüm hatası vardır",
          "Büyüklük nüfusa bağlıdır",
          "Şiddet yalnızca dalga boyudur",
        ],
        "Yumuşak zemin sarsıntıyı büyütür.",
      ],
    ],
    gun: "Kandilli Rasathanesi ve AFAD istasyon ağları merkez üssünü bu ilkeyle, çok sayıda istasyonla saniyeler içinde hesaplar.",
  })
}
