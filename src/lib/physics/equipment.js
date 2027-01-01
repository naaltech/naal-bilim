// ==== arac.js ====
// Laboratuvar araç gereçleri. Ölçü birimi cm. Her satır:
// [kod, ad, bölüm, ne işe yarar, nasıl kullanılır, duyarlık/özellik, dikkat, [ilgili deneyler], çizim]
// h: b kutu(en,boy,derinlik,malzeme,x,y,z,rx,ry,rz) c silindir(r,yükseklik,m,x,y,z,rx,rz,üst r) s küre t halka(R,r,m,x,y,z,rx,ry,yay) k boru(noktalar,r,m) e yazı/ekran(en,boy,metin|çizim,x,y,z,rx,ry,renk) l dönel yüzey(profil,m,x,y,z)
const BOLUM = [
  ["me", "Mekanik ve ölçme"],
  ["ak", "Akışkanlar ve ısı"],
  ["el", "Elektrik ve manyetizma"],
  ["da", "Dalgalar ve optik"],
  ["mo", "Modern fizik ve güvenlik"],
]
const ARAC = []
const AL = (...a) =>
  ARAC.push({ id: a[0], ad: a[1], b: a[2], is: a[3], ku: a[4], oz: a[5], dk: a[6], dn: a[7], ciz: a[8] })
{
  const statif = (h, x = 0, y = 50, z = 0, B = 20) => {
    h.b(B, 2, 14, "siyah", x, 1, z)
    h.c(0.6, y, "metal", x, y / 2 + 2, z)
  }
  const kasa = (h, w, H, d, m, ek, yz) => {
    h.b(w, H, d, m, 0, H / 2 + 1.2, 0)
    for (const x of [-w / 2 + 2, w / 2 - 2])
      for (const z of [-d / 2 + 2, d / 2 - 2]) h.c(0.9, 1.2, "siyah", x, 0.6, z)
    if (ek) h.e(...ek)
    if (yz) h.e(w * 0.5, 1.8, yz, 0, H - 1, d / 2 + 0.06, 0, 0, "#e8ecf8")
  }
  const jak = (h, x, y, z, m = "kirmizi") => {
    h.c(0.75, 1.4, m, x, y, z + 0.6, Math.PI / 2)
    h.c(0.32, 1.5, "pirinc", x, y, z + 0.7, Math.PI / 2)
  }
  const dugme = (h, x, y, z, r = 1.2, m = "siyah") => {
    h.c(r, 1.6, m, x, y, z + 0.7, Math.PI / 2)
    h.b(0.25, r * 0.9, 0.2, "beyaz", x, y + r * 0.45, z + 1.55)
  }
  const agirlik = (h, x, y, z, k = 1) => {
    h.c(1.5 * k, 2.4 * k, "pirinc", x, y + 1.2 * k, z)
    h.c(0.4 * k, 0.8 * k, "pirinc", x, y + 2.8 * k, z)
    h.s(0.8 * k, "pirinc", x, y + 3.5 * k, z)
  }
  const gosterge =
    (bir, mx, v, n = 5) =>
    (X, w, H) => {
      X.fillStyle = "#fdfdf4"
      X.fillRect(0, 0, w, H)
      X.strokeStyle = "#111"
      X.fillStyle = "#111"
      X.lineWidth = w * 0.008
      const cx = w / 2,
        cy = H * 0.92,
        R = H * 0.7
      X.beginPath()
      X.arc(cx, cy, R, -2.5, -0.64)
      X.stroke()
      X.font = `600 ${H * 0.11}px sans-serif`
      X.textAlign = "center"
      for (let i = 0; i <= n * 5; i++) {
        const a = -2.5 + (1.86 * i) / (n * 5),
          u = i % 5 ? 0.06 : 0.12
        X.beginPath()
        X.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R)
        X.lineTo(cx + Math.cos(a) * R * (1 - u), cy + Math.sin(a) * R * (1 - u))
        X.stroke()
        if (i % 5 == 0)
          X.fillText((mx * i) / n / 5, cx + Math.cos(a) * R * 1.13, cy + Math.sin(a) * R * 1.13 + H * 0.03)
      }
      const a = -2.5 + 1.86 * v
      X.strokeStyle = "#d2331c"
      X.lineWidth = w * 0.014
      X.beginPath()
      X.moveTo(cx, cy)
      X.lineTo(cx + Math.cos(a) * R * 0.97, cy + Math.sin(a) * R * 0.97)
      X.stroke()
      X.font = `700 ${H * 0.2}px sans-serif`
      X.fillText(bir, cx, cy - H * 0.2)
    }
  const cetvelC =
    (n, k = 1) =>
    (X, w, H) => {
      X.fillStyle = "#f3e3b4"
      X.fillRect(0, 0, w, H)
      X.fillStyle = "#111"
      X.font = `600 ${H * 0.32}px sans-serif`
      X.textAlign = "center"
      for (let i = 0; i <= n * 10; i++) {
        const x = w * (0.01 + (0.98 * i) / n / 10)
        X.fillRect(x, 0, 1.6, H * (i % 10 ? (i % 5 ? 0.22 : 0.32) : 0.45))
        if (i % 10 == 0 && i % (10 * k) == 0) X.fillText(i / 10, x + (i ? 0 : 8), H * 0.85)
      }
    }
  const LCD =
    (t, c = "#1b2a18", z = "#b9cfa0") =>
    (X, w, H) => {
      X.fillStyle = z
      X.fillRect(0, 0, w, H)
      X.fillStyle = c
      X.font = `700 ${Math.min(H * 0.68, (w * 0.88) / (t.length * 0.61))}px monospace`
      X.textAlign = "right"
      X.textBaseline = "middle"
      X.fillText(t, w * 0.94, H * 0.54)
    }
  const LED = (t) => LCD(t, "#ff4a2a", "#1a0806")

  // ---- Mekanik ve ölçme ----
  AL(
    "terazi",
    "Hassas dijital terazi",
    "me",
    "Kütleyi elektronik algılayıcıyla ölçer.",
    "Düz zemine koy, su kabarcığını ortala, “dara” ile sıfırla, cismi kefenin ortasına bırak, değer sabitlenince oku.",
    "0,01 g duyarlık, 0-600 g",
    "Sınırın üstünde yükleme, sıcak kap koyma, hava akımından koru.",
    ["olcum", "kalori", "kaldirma"],
    (h) => {
      kasa(h, 22, 6, 28, "beyaz", [12, 3.2, LCD("124,36 g"), -2, 4.8, 14.1])
      h.c(8, 1, "metal", 0, 8, -3)
      h.c(2, 1.4, "siyah", 0, 7.2, -3)
      h.b(2.6, 1.4, 0.4, "mavi", 8, 4.8, 14.1)
      h.c(4, 4.5, "pirinc", 0, 10.7, -3)
    },
  )
  AL(
    "esitkol",
    "Eşit kollu terazi",
    "me",
    "Bilinmeyen kütleyi bilinen kütlelerle dengeleyerek ölçer.",
    "Boşken sıfırla, cismi sola, kütleleri büyükten küçüğe sağa koy, ibre ortadayken topla.",
    "0,1 g duyarlık",
    "Kütlelere elle değil maşayla dokun; yağ ve ter kütleyi değiştirir.",
    ["olcum", "tork"],
    (h) => {
      h.b(30, 3, 14, "ahsap", 0, 1.5, 0)
      h.c(1, 28, "pirinc", 0, 17, 0)
      h.b(30, 1.2, 1.2, "pirinc", 0, 30, 0)
      h.c(1.4, 2, "pirinc", 0, 30, 0, 1.57)
      h.b(0.4, 14, 0.3, "metal", 0, 23, 1.4)
      for (const x of [-14, 14]) {
        for (const z of [-3.4, 3.4])
          h.k(
            [
              [x, 29.6, 0],
              [x + Math.sign(z) * 3.5, 14, z],
            ],
            0.09,
            "metal",
          )
        h.k(
          [
            [x, 29.6, 0],
            [x, 14, -4],
          ],
          0.09,
          "metal",
        )
        h.l(
          [
            [0, 0],
            [4.5, 0.3],
            [5.6, 1.4],
          ],
          "pirinc",
          x,
          13,
          0,
        )
      }
      agirlik(h, 14, 13.4, 0, 0.8)
      h.s(2, "kirmizi", -14, 15.4, 0)
    },
  )
  AL(
    "kutle",
    "Kütle takımı",
    "me",
    "Bilinen kütlelerle kuvvet uygular ya da terazileri ayarlar.",
    "Kancalı olanları yay, ip ya da makaraya as; ağırlığı G = m·g ile hesapla.",
    "1 g - 500 g",
    "Yere düşürme: çentik kütleyi değiştirir.",
    ["yaysar", "newton", "hidrolik"],
    (h) => {
      h.b(34, 3, 12, "ahsap", 0, 1.5, 0)
      ;[1.7, 1.45, 1.2, 1, 0.8, 0.6].forEach((k, i) => agirlik(h, -13.5 + i * 5.5, 3, 0, k))
    },
  )
  AL(
    "cetvel",
    "Çelik cetvel ve şerit metre",
    "me",
    "Uzunluğu doğrudan ölçer.",
    "Sıfır çizgisini cismin kenarına getir, çizgiye dik bak.",
    "1 mm duyarlık",
    "Yandan bakarsan paralaks hatası yaparsın.",
    ["olcum", "kumpas"],
    (h) => {
      h.b(34, 0.3, 3.4, "metal", 0, 0.2, 4)
      h.e(34, 3.4, cetvelC(30, 5), 0, 0.4, 4, -Math.PI / 2)
      h.c(4, 3.6, "sari", -8, 4, -5, Math.PI / 2)
      h.b(8, 8, 3.4, "sari", -8, 4.2, -5)
      h.b(16, 0.15, 2, "sari", 4, 1.2, -5)
      h.e(16, 2, cetvelC(16, 2), 4, 1.35, -5, -Math.PI / 2)
    },
  )
  AL(
    "kumpasA",
    "Sürmeli kumpas",
    "me",
    "Dış çap, iç çap ve derinliği ölçer.",
    "Çeneleri cisme hafifçe değdir. Ana cetvelde sürgünün sıfırından önceki milimetreyi oku, çakışan verniyer çizgisini ekle.",
    "0,05 mm ya da 0,02 mm",
    "Çok sıkarsan yumuşak cisim ezilir.",
    ["kumpas"],
    (h) => {
      h.b(30, 0.5, 2, "metal", 2, 3, 0)
      h.e(30, 2, cetvelC(28, 2), 2, 3, 0.27)
      h.b(8, 0.8, 3.4, "metal", -2, 3, 0)
      h.e(
        7,
        1.2,
        (X, w, H) => {
          X.fillStyle = "#dfe3ea"
          X.fillRect(0, 0, w, H)
          X.fillStyle = "#111"
          for (let i = 0; i <= 10; i++) X.fillRect(w * (0.05 + 0.09 * i), 0, 2, H * 0.5)
        },
        -2,
        2.1,
        1.72,
      )
      h.b(1.4, 6, 0.6, "metal", -12.6, -0 + 3.5, 0)
      h.b(1.4, 0.5, 0.6, "metal", -12.6, 6, 0)
      h.b(1.4, 5, 0.7, "metal", -6.6, 2.6, 0)
      h.c(2, 1.6, "pirinc", -9.6, 1.2, 1.5)
      h.b(26, 0.5, 7, "ahsap", 0, 0.25, 0)
    },
  )
  AL(
    "mikrometreA",
    "Mikrometre",
    "me",
    "Tel, kâğıt, saç gibi çok ince cisimlerin kalınlığını ölçer.",
    "Cırcır “tık tık” edene kadar çevir. Kovandaki yarım milimetreleri oku, tamburdaki sayıyı ekle.",
    "0,01 mm",
    "Cırcırdan çevir, tamburdan sıkma.",
    ["mikrometre"],
    (h) => {
      h.t(4.4, 0.8, "metal", -5, 6, 0, 0, 0, Math.PI)
      h.b(1.6, 3, 1.6, "metal", -9.4, 5, 0)
      h.b(1.6, 3, 1.6, "metal", -0.6, 5, 0)
      h.c(0.5, 4, "metal", -7, 4.4, 0, 0, Math.PI / 2)
      h.c(0.5, 3, "metal", -2.4, 4.4, 0, 0, Math.PI / 2)
      h.c(1, 6, "metal", 2.6, 4.4, 0, 0, Math.PI / 2)
      h.c(1.4, 5, "metal", 6, 4.4, 0, 0, Math.PI / 2)
      h.c(0.8, 2, "siyah", 9.4, 4.4, 0, 0, Math.PI / 2)
      h.b(8, 3, 3, "ahsap", -5, 1.5, 0)
    },
  )
  AL(
    "kronometreA",
    "Kronometre",
    "me",
    "Süreyi ölçer.",
    "Çok sayıda tekrarı ölçüp böl; tepki süren (≈0,2 s) hatası küçülür.",
    "0,01 s gösterir; elle basınca gerçek hata ≈0,2 s",
    "Gösterge basamağı, ölçümün doğruluğu demek değildir.",
    ["periyot", "basitsar"],
    (h) => {
      h.c(4.6, 1.8, "krom", 0, 6, 0, Math.PI / 2)
      h.e(
        8.4,
        8.4,
        (X, w, H) => {
          X.fillStyle = "#fff"
          X.beginPath()
          X.arc(w / 2, H / 2, w / 2, 0, 7)
          X.fill()
          X.fillStyle = "#111"
          for (let i = 0; i < 60; i++) {
            X.save()
            X.translate(w / 2, H / 2)
            X.rotate((i * Math.PI) / 30)
            X.fillRect(-1.5, -w * 0.47, 3, i % 5 ? w * 0.04 : w * 0.08)
            X.restore()
          }
          X.font = `700 ${w * 0.1}px sans-serif`
          X.textAlign = "center"
          ;[60, 15, 30, 45].forEach((n, i) =>
            X.fillText(
              n,
              w / 2 + Math.sin(i * 1.5708) * w * 0.33,
              H / 2 - Math.cos(i * 1.5708) * w * 0.33 + w * 0.035,
            ),
          )
          X.strokeStyle = "#d2331c"
          X.lineWidth = 5
          X.beginPath()
          X.moveTo(w / 2, H / 2)
          X.lineTo(w * 0.68, H * 0.2)
          X.stroke()
        },
        0,
        6,
        0.95,
      )
      h.c(0.8, 1.6, "krom", 0, 11.2, 0)
      h.b(9, 1.5, 5, "ahsap", 0, 0.75, 0)
      h.b(3, 2, 1, "ahsap", 0, 1.6, -1)
    },
  )
  AL(
    "dinamo",
    "Dinamometre takımı",
    "me",
    "Kuvveti, içindeki yayın uzamasından ölçer.",
    "Boşken sıfırla, çekme doğrultusuna paralel tut, gözünü çizgi hizasına getir.",
    "2,5 N / 5 N / 10 N",
    "Sınırını aşarsan yay kalıcı uzar.",
    ["kaldirma", "surtunme", "newton"],
    (h) => {
      statif(h, 0, 44, -3, 34)
      h.c(0.5, 34, "metal", 0, 42, -3, 0, Math.PI / 2)
      ;[
        ["kirmizi", -10],
        ["mavi", 0],
        ["sari", 10],
      ].forEach(([m, x], i) => {
        h.c(1.6, 18, "cam", x, 30, -3)
        h.c(1, 10 - i * 2, m, x, 25 + i, -3)
        h.t(1, 0.2, "metal", x, 40.4, -3)
        h.t(1, 0.2, "metal", x, 19.8, -3)
        h.e(
          2.4,
          16,
          (X, w, H) => {
            X.fillStyle = "#fff8"
            X.fillRect(0, 0, w, H)
            X.fillStyle = "#111"
            for (let j = 0; j <= 20; j++) X.fillRect(0, H * (0.05 + 0.045 * j), j % 5 ? w * 0.4 : w * 0.8, 3)
          },
          x,
          30,
          -1.3,
        )
      })
      agirlik(h, 0, 13, -3, 1)
    },
  )
  AL(
    "havaray",
    "Hava rayı ve arabalar",
    "me",
    "Sürtünmesiz sayılabilecek hareket sağlar.",
    "Üfleyiciyi aç, rayı su terazisiyle yatayla, arabayı fotogatelerden geçir.",
    "1,5 m ray, 0,1 mm düzlük",
    "Hava kapalıyken arabayı sürtme, ray çizilir.",
    ["newton", "ivme", "sabithiz"],
    (h) => {
      h.b(44, 4, 5, "metal", 0, 8, 0, Math.PI / 4)
      for (const x of [-18, 18]) h.b(3, 6, 9, "siyah", x, 3, 0)
      h.b(7, 0.5, 8, "kirmizi", -6, 11.6, 0)
      h.b(7, 0.5, 8, "mavi", 10, 11.6, 0)
      h.b(0.3, 5, 6, "siyah", -6, 14.4, 0)
      h.b(0.3, 5, 6, "siyah", 10, 14.4, 0)
      h.k(
        [
          [-22, 7, 0],
          [-25, 4, 3],
          [-24, 1, 8],
        ],
        1,
        "siyah",
      )
    },
  )
  AL(
    "fotogate",
    "Işık kapısı (fotogate) ve sayaç",
    "me",
    "Cisim ışığı kesince süreyi milisaniye duyarlıkla ölçer.",
    "İki kapıyı ölçülü uzaklığa koy, geçiş sürelerinden hız ve ivmeyi hesapla.",
    "0,1 ms",
    "Cisim ışın demetini tam kesmeli.",
    ["dusme", "ivme", "sabithiz"],
    (h) => {
      for (const x of [-8, 8]) {
        h.b(1.6, 13, 3, "siyah", x - 3, 14, -3)
        h.b(1.6, 13, 3, "siyah", x + 3, 14, -3)
        h.b(7.6, 1.8, 3, "siyah", x, 21, -3)
        h.s(0.4, "isik", x - 2.2, 10, -3)
        h.c(0.5, 14, "metal", x + 3, 7, -3)
      }
      h.b(22, 1.4, 8, "siyah", 0, 0.7, -3)
      h.b(16, 5, 6, "beyaz", 0, 2.5, 8)
      h.e(11, 3, LED("0,4517 s"), 0, 3, 11.05)
    },
  )
  AL(
    "egikA",
    "Eğik düzlem ve sürtünme blokları",
    "me",
    "Ağırlığın bileşenlerini ve sürtünme katsayısını inceler.",
    "Eğimi yavaşça artır, blok kaymaya başladığı açıyı açıölçerden oku.",
    "Açıölçer 1°",
    "Yüzeyleri aynı temizlikte tut.",
    ["surtunme", "kayak", "yuvar"],
    (h) => {
      h.b(36, 1.4, 12, "ahsap", 0, 0.7, 0)
      h.b(36, 1.4, 12, "ahsap", 0, 9.6, 0, 0, 0, 0.5)
      h.b(6, 4, 6, "kirmizi", 4, 14.6, 0, 0, 0, 0.5)
      h.b(1, 17, 1, "metal", 15, 9, -5)
      h.e(
        9,
        9,
        (X, w, H) => {
          X.fillStyle = "#fff"
          X.beginPath()
          X.moveTo(0, H)
          X.arc(0, H, w, -Math.PI / 2, 0)
          X.fill()
          X.strokeStyle = "#111"
          for (let i = 0; i <= 18; i++) {
            const a = (-i * Math.PI) / 36
            X.beginPath()
            X.moveTo(Math.cos(a) * w * (i % 3 ? 0.9 : 0.8), H + Math.sin(a) * w * (i % 3 ? 0.9 : 0.8))
            X.lineTo(Math.cos(a) * w, H + Math.sin(a) * w)
            X.stroke()
          }
        },
        -13,
        5.6,
        6.2,
      )
    },
  )
  AL(
    "makara",
    "Makara ve palanga takımı",
    "me",
    "Kuvvetin yönünü değiştirir ya da kuvvetten kazandırır.",
    "Yükü taşıyan ip sayısını say: kuvvet yaklaşık o kadar bölünür, ip o kadar fazla çekilir.",
    "Sabit, hareketli, ikili",
    "İşten kazanç yoktur; ipi parmağına dolama.",
    ["guc", "newton"],
    (h) => {
      statif(h, 0, 46, -3, 30)
      h.b(26, 1.4, 1.4, "metal", 0, 46, -3)
      for (const [x, y] of [
        [-8, 40],
        [4, 40],
        [4, 22],
      ]) {
        h.c(3.2, 1.2, "sari", x, y, -3, Math.PI / 2)
        h.c(0.6, 1.6, "metal", x, y, -3, Math.PI / 2)
        h.b(0.6, 4, 2, "metal", x, y + 2, -3)
      }
      h.k(
        [
          [-11.2, 40, -3],
          [-11.2, 12, -3],
        ],
        0.12,
        "beyaz",
      )
      h.k(
        [
          [-4.8, 40, -3],
          [-4.8, 20, -3],
        ],
        0.12,
        "beyaz",
      )
      h.k(
        [
          [0.8, 40, -3],
          [0.8, 22, -3],
        ],
        0.12,
        "beyaz",
      )
      h.k(
        [
          [7.2, 46, -3],
          [7.2, 22, -3],
        ],
        0.12,
        "beyaz",
      )
      agirlik(h, -11.2, 8, -3)
      agirlik(h, -4.8, 16, -3)
      agirlik(h, 4, 12, -3, 1.6)
    },
  )
  AL(
    "yaytakim",
    "Helezon yay takımı",
    "me",
    "Hooke Yasası ve salınım deneylerinde kullanılır.",
    "Farklı kütleler asıp uzamayı ölç; kuvvet-uzama grafiğinin eğimi yay sabitidir.",
    "5-50 N/m",
    "Esneklik sınırını aşma.",
    ["yaysar", "bungee", "amortisor"],
    (h) => {
      statif(h, 0, 46, -3, 30)
      h.b(28, 1.2, 1.2, "metal", 0, 45, -3)
      ;[
        [-10, 10, 1.2],
        [0, 16, 1.6],
        [10, 7, 1],
      ].forEach(([x, u, r]) => {
        const p = []
        for (let i = 0; i <= 120; i++)
          p.push([x + Math.cos(i * 0.7) * r, 43 - (u * i) / 120, -3 + Math.sin(i * 0.7) * r])
        h.k(p, 0.18, "metal", 240)
        agirlik(h, x, 43 - u - 7, -3, 1.2)
      })
    },
  )
  AL(
    "sarkacA",
    "Basit sarkaç düzeneği",
    "me",
    "Periyot-ip uzunluğu ilişkisiyle g’yi ölçer.",
    "İpi kürenin merkezine kadar ölç, küçük açıyla bırak, 20 salınım say.",
    "g için ≈%1",
    "Açı 10°’yi geçmesin.",
    ["basitsar"],
    (h) => {
      statif(h, -8, 48, -3, 22)
      h.c(0.5, 18, "metal", 0, 48, -3, 0, Math.PI / 2)
      h.k(
        [
          [6, 48, -3],
          [11, 16, -3],
        ],
        0.1,
        "beyaz",
      )
      h.s(2.2, "pirinc", 11.3, 14, -3)
      h.k(
        [
          [2, 48, -3],
          [2, 26, -3],
        ],
        0.1,
        "beyaz",
      )
      h.s(1.6, "krom", 2, 24.5, -3)
    },
  )
  AL(
    "besik",
    "Newton beşiği",
    "me",
    "Momentum ve enerji aktarımını gösterir.",
    "Bir, iki, üç top çekip bırak; karşıdan kaç top çıkıyor?",
    "Çelik bilye",
    "İpler karışırsa tek tek düzelt.",
    ["etki", "ray"],
    (h) => {
      h.b(26, 1.6, 16, "siyah", 0, 0.8, 0)
      for (const x of [-11, 11]) for (const z of [-6, 6]) h.c(0.4, 22, "krom", x, 12, z)
      for (const z of [-6, 6]) h.c(0.4, 22.8, "krom", 0, 23, z, 0, Math.PI / 2)
      for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 3.6
        for (const z of [-6, 6])
          h.k(
            [
              [x, 23, z],
              [x, 8, 0],
            ],
            0.05,
            "beyaz",
          )
        h.s(1.8, "krom", x, 7, 0)
      }
    },
  )
  AL(
    "atisrampa",
    "Atış rampası",
    "me",
    "Cisimleri bilinen hız ve açıyla fırlatır.",
    "Açıyı ayarla, yayı kur, karbon kâğıdına düşen izden menzili ölç.",
    "Açı 1°, üç hız kademesi",
    "Namlunun önünde kimse durmasın, gözlük tak.",
    ["atis", "yardim"],
    (h) => {
      h.b(22, 1.6, 12, "siyah", 0, 0.8, 0)
      h.b(1.6, 14, 8, "sari", -4, 8, 0)
      h.c(2, 22, "mavi", 2, 14, 0, 0, -Math.PI / 4)
      h.s(1.5, "krom", 11, 23, 0)
      h.c(3, 1.6, "metal", -4, 12, 4.6, Math.PI / 2)
      h.e(
        8,
        8,
        (X, w, H) => {
          X.strokeStyle = "#111"
          X.lineWidth = 3
          X.beginPath()
          X.arc(w / 2, H / 2, w * 0.45, Math.PI, 2 * Math.PI)
          X.stroke()
          for (let i = 0; i <= 18; i++) {
            const a = Math.PI + (i * Math.PI) / 18
            X.beginPath()
            X.moveTo(w / 2 + Math.cos(a) * w * 0.4, H / 2 + Math.sin(a) * w * 0.4)
            X.lineTo(w / 2 + Math.cos(a) * w * 0.45, H / 2 + Math.sin(a) * w * 0.45)
            X.stroke()
          }
        },
        -4,
        11,
        4.1,
      )
    },
  )
  AL(
    "merkezcil",
    "Merkezcil kuvvet düzeneği",
    "me",
    "Dönen kütleye gereken kuvveti ölçer.",
    "Kolu sabit hızla döndür, yay göstergesini ve devri kaydet.",
    "Kuvvet 0,1 N",
    "Dönen kola yaklaşma, saçını topla.",
    ["cember", "camasir", "viraj"],
    (h) => {
      h.c(9, 2, "siyah", 0, 1, 0)
      h.c(1, 16, "krom", 0, 9, 0)
      h.b(34, 1, 2, "krom", 0, 17, 0)
      h.c(1.6, 4, "pirinc", -14, 14.4, 0)
      h.c(1.6, 4, "pirinc", 10, 14.4, 0)
      h.c(1.2, 8, "cam", 0, 21, 0)
      h.b(8, 4, 5, "beyaz", 12, 2, 9)
      h.e(6, 2.4, LED("96 rpm"), 12, 2.4, 11.6)
    },
  )
  AL(
    "jiro",
    "Jiroskop ve döner tabure",
    "me",
    "Açısal momentumun korunumunu hissettirir.",
    "Tabureye otur, dönen tekerleği elinde ters çevir; sen de dönmeye başlarsın.",
    "Bisiklet jantı, kulplu",
    "Parmaklarını tellerden uzak tut.",
    ["acisalm", "tork"],
    (h) => {
      h.c(12, 1.6, "siyah", 0, 0.8, 0)
      h.c(1.2, 14, "krom", 0, 8, 0)
      h.c(8, 3, "kirmizi", 0, 16.5, 0)
      h.t(9, 1, "siyah", 0, 30, 0)
      h.t(8.2, 0.4, "krom", 0, 30, 0)
      for (let i = 0; i < 12; i++) h.c(0.08, 16, "krom", 0, 30, 0, 0, (i * Math.PI) / 12)
      h.c(0.9, 12, "siyah", 0, 30, 0, Math.PI / 2)
    },
  )
  AL(
    "vaktup",
    "Vakum tüpü (tüy ve bilye)",
    "me",
    "Havasız ortamda cisimlerin aynı ivmeyle düştüğünü gösterir.",
    "Havayı pompala, musluğu kapat, tüpü hızla ters çevir.",
    "1 m cam boru",
    "Cam kırılabilir; gözlük tak.",
    ["dusme"],
    (h) => {
      h.b(18, 2, 12, "siyah", 0, 1, 0)
      h.c(3, 44, "cam", 0, 25, 0)
      h.c(3.4, 2, "pirinc", 0, 3.4, 0)
      h.c(3.4, 2, "pirinc", 0, 47, 0)
      h.c(0.8, 5, "pirinc", 4, 3.4, 0, 0, Math.PI / 2)
      h.s(1, "metal", 1, 5.6, 0)
      h.b(1, 4, 0.1, "beyaz", -1.2, 8, 0, 0.4, 0, 0.5)
    },
  )
  // ---- Akışkanlar ve ısı ----
  AL(
    "mezura",
    "Dereceli silindir ve beherler",
    "ak",
    "Sıvı hacmini, taşırma yoluyla da düzensiz katıların hacmini ölçer.",
    "Göz hizasında, sıvı yüzeyinin (menisküs) alt noktasından oku.",
    "1 mL",
    "Kırık ya da çatlak camı kullanma.",
    ["mezur", "kaldirma", "olcum"],
    (h) => {
      h.c(4, 1.4, "cam", -9, 0.7, 0)
      h.c(2.2, 28, "cam", -9, 15, 0)
      h.c(2, 14, "su", -9, 8.4, 0)
      h.e(
        2.6,
        24,
        (X, w, H) => {
          X.fillStyle = "#103a8a"
          X.font = `700 ${w * 0.36}px sans-serif`
          for (let i = 0; i <= 20; i++) {
            X.fillRect(0, H * (0.98 - 0.048 * i), i % 5 ? w * 0.35 : w * 0.6, 3)
            if (i % 5 == 0) X.fillText(i * 5, w * 0.5, H * (0.98 - 0.048 * i) - 4)
          }
        },
        -9,
        15,
        2.3,
      )
      h.c(6, 14, "cam", 4, 7.4, 0)
      h.c(5.7, 7, "su", 4, 4, 0)
      h.c(3.6, 9, "cam", 14, 4.8, 3)
      h.c(3.3, 4, "sari", 14, 2.4, 3)
    },
  )
  AL(
    "ustu",
    "U borusu manometre",
    "ak",
    "Basınç farkını sıvı düzeyleri farkından ölçer.",
    "İki kolu önce açık bırak, düzeyleri eşitle, sonra hortumu bağla. ΔP = h·d·g.",
    "1 mm su ≈ 10 Pa",
    "Renkli suyu taşırma.",
    ["sivibas", "bernoulli", "torricelli"],
    (h) => {
      statif(h, 0, 40, -3, 24)
      h.b(16, 30, 1, "beyaz", 0, 24, -2)
      h.t(3.4, 0.9, "cam", 0, 12, 0, 0, 0, -Math.PI)
      for (const x of [-3.4, 3.4]) h.c(0.9, 24, "cam", x, 24, 0)
      h.t(3.4, 0.6, "kirmizi", 0, 12, 0, 0, 0, -Math.PI)
      h.c(0.6, 6, "kirmizi", -3.4, 15, 0)
      h.c(0.6, 13, "kirmizi", 3.4, 18.5, 0)
      h.k(
        [
          [-3.4, 36, 0],
          [-8, 40, 2],
          [-12, 24, 5],
          [-11, 6, 7],
        ],
        0.6,
        "sari",
      )
      h.l(
        [
          [0, 0],
          [3, 2],
        ],
        "metal",
        -11,
        4,
        7,
      )
    },
  )
  AL(
    "hidrolikA",
    "Hidrolik pres modeli",
    "ak",
    "Pascal İlkesi: küçük kuvvetle büyük yük kaldırır.",
    "Küçük pistonu bas, iki manometrenin eşit olduğunu gör.",
    "Alan oranı 1:9",
    "Sistemde hava kabarcığı kalmasın.",
    ["hidrolik"],
    (h) => {
      h.b(34, 2, 14, "siyah", 0, 1, 0)
      h.c(2, 16, "cam", -10, 11, 0)
      h.c(1.8, 9, "yag", -10, 7.4, 0)
      h.c(1.9, 1.4, "metal", -10, 12.6, 0)
      h.c(0.5, 8, "metal", -10, 17, 0)
      h.c(3, 1, "kirmizi", -10, 21, 0)
      h.c(6, 14, "cam", 8, 10, 0)
      h.c(5.8, 7, "yag", 8, 6.4, 0)
      h.c(5.9, 1.6, "metal", 8, 10.8, 0)
      h.b(10, 5, 7, "sari", 8, 14.2, 0)
      h.c(1, 12, "metal", -1, 4, 0, 0, Math.PI / 2)
    },
  )
  AL(
    "bilesik",
    "Bileşik kaplar",
    "ak",
    "Sıvı basıncının kap biçimine bağlı olmadığını gösterir.",
    "Renkli su doldur, bütün kollarda düzeyi karşılaştır.",
    "4-5 farklı biçim",
    "Tabanı yatay olmalı.",
    ["sivibas"],
    (h) => {
      h.b(34, 2, 9, "siyah", 0, 1, 0)
      h.c(1.4, 30, "su", 0, 4.6, 0, 0, Math.PI / 2)
      h.c(1.6, 31, "cam", 0, 4.6, 0, 0, Math.PI / 2)
      ;[
        [-12, 1.2, 1.2, "d"],
        [-5, 2.6, 2.6, "d"],
        [3, 1.2, 3.6, "k"],
        [11, 1.2, 1.2, "z"],
      ].forEach(([x, r, R]) => {
        h.c(r, 20, "cam", x, 15, 0, 0, x == 11 ? 0.35 : 0, R)
        h.c(r * 0.9, 11, "su", x - (x == 11 ? 1.6 : 0), 10.5, 0, 0, x == 11 ? 0.35 : 0, ((r + R) / 2) * 0.88)
      })
    },
  )
  AL(
    "venturiA",
    "Venturi borusu",
    "ak",
    "Akışkan hızlandığında basıncın düştüğünü gösterir.",
    "Üfleyiciyi bağla, ince kesitteki manometre düzeyine bak.",
    "3 manometre çıkışı",
    "Bağlantılar hava kaçırmamalı.",
    ["bernoulli", "cati"],
    (h) => {
      h.b(34, 1.6, 10, "ahsap", 0, 0.8, 0)
      h.c(3.4, 11, "cam", -11, 9, 0, 0, Math.PI / 2)
      h.c(1.4, 6, "cam", 0, 9, 0, 0, Math.PI / 2)
      h.c(3.4, 11, "cam", 11, 9, 0, 0, Math.PI / 2)
      h.c(1.4, 3, "cam", -4.2, 9, 0, 0, Math.PI / 2, 3.4)
      h.c(3.4, 3, "cam", 4.2, 9, 0, 0, Math.PI / 2, 1.4)
      ;[
        [-11, 8],
        [0, 3],
        [11, 7],
      ].forEach(([x, u], i) => {
        h.c(0.7, 14, "cam", x, i == 1 ? 17 : 19, 0)
        h.c(0.5, u, "su", x, (i == 1 ? 10 : 12) + u / 2, 0)
      })
      for (const x of [-14, 14]) h.b(1, 6, 4, "siyah", x, 3.6, 0)
    },
  )
  AL(
    "barometre",
    "Barometre",
    "ak",
    "Açık hava basıncını ölçer.",
    "Cama hafifçe vur, ibreyi oku; ayar ibresiyle değişimi izle.",
    "1 hPa",
    "Cıvalı modeller okullarda kullanılmaz; bu, metal kutulu (aneroid) türdür.",
    ["torricelli", "vantuz"],
    (h) => {
      h.c(9, 3, "pirinc", 0, 12, 0, Math.PI / 2)
      h.e(
        16.4,
        16.4,
        (X, w, H) => {
          X.fillStyle = "#fffdf2"
          X.beginPath()
          X.arc(w / 2, H / 2, w / 2, 0, 7)
          X.fill()
          X.fillStyle = "#111"
          X.textAlign = "center"
          for (let i = 0; i <= 30; i++) {
            const a = 2.3 + i * 0.157
            X.save()
            X.translate(w / 2 + Math.cos(a) * w * 0.42, H / 2 + Math.sin(a) * w * 0.42)
            X.rotate(a)
            X.fillRect(-w * 0.03, -1.5, w * (i % 5 ? 0.03 : 0.06), 3)
            X.restore()
            if (i % 10 == 0) {
              X.font = `700 ${w * 0.07}px sans-serif`
              X.fillText(960 + i * 3, w / 2 + Math.cos(a) * w * 0.29, H / 2 + Math.sin(a) * w * 0.29 + 8)
            }
          }
          X.font = `600 ${w * 0.06}px sans-serif`
          X.fillText("hPa", w / 2, H * 0.72)
          X.strokeStyle = "#111"
          X.lineWidth = 6
          X.beginPath()
          X.moveTo(w / 2, H / 2)
          X.lineTo(w * 0.62, H * 0.16)
          X.stroke()
        },
        0,
        12,
        1.56,
      )
      h.b(10, 2, 7, "ahsap", 0, 1, 0)
      h.b(3, 3, 2, "ahsap", 0, 3, -1)
    },
  )
  AL(
    "magdeburg",
    "Magdeburg yarım küreleri",
    "ak",
    "Açık hava basıncının büyüklüğünü hissettirir.",
    "Kenarı gresle, içindeki havayı boşalt, ayırmaya çalış.",
    "10 cm çap: ≈800 N",
    "Musluğu açmadan zorlama.",
    ["vantuz"],
    (h) => {
      h.s(6, "metal", 0, 10, 0)
      h.t(6.2, 0.7, "siyah", 0, 10, 0, 0, Math.PI / 2)
      for (const x of [-1, 1]) {
        h.c(0.8, 5, "metal", x * 8, 10, 0, 0, Math.PI / 2)
        h.t(2.4, 0.5, "kirmizi", x * 12.4, 10, 0)
      }
      h.b(14, 3, 9, "ahsap", 0, 1.5, 0)
      h.c(3, 2, "ahsap", 0, 3.6, 0)
    },
  )
  AL(
    "fanus",
    "Vakum pompası ve fanus",
    "ak",
    "Havayı boşaltıp balon, zil, marşmelov deneyleri yapar.",
    "Fanusu contaya oturt, pompayı çalıştır, manometreyi izle.",
    "≈1 kPa",
    "Çatlak fanus kullanma, koruyucu siperle çalış.",
    ["vantuz", "torricelli", "emdalga"],
    (h) => {
      h.b(26, 3, 20, "siyah", -3, 1.5, 0)
      h.c(8, 0.8, "kaucuk", -5, 3.4, 0)
      h.c(7.4, 14, "cam", -5, 10.8, 0)
      h.s(7.4, "cam", -5, 17.8, 0, 0.8)
      h.s(3.6, "kirmizi", -5, 9, 0)
      h.c(1, 1.2, "siyah", -5, 5, 0)
      h.b(8, 8, 14, "mavi", 14, 4.6, 0)
      h.c(3, 8, "metal", 14, 10, 0, Math.PI / 2)
      h.c(2.4, 1.4, "pirinc", 5, 8, 6, Math.PI / 2)
      h.e(4.4, 4.4, gosterge("kPa", 100, 0.1), 5, 8, 6.8)
      h.k(
        [
          [3, 4, 0],
          [8, 6, -4],
          [12, 8, 0],
        ],
        0.7,
        "siyah",
      )
    },
  )
  AL(
    "kalorimetre",
    "Kalorimetre kabı",
    "ak",
    "Isı alışverişini çevreden yalıtarak ölçer.",
    "Suyu tart, ilk sıcaklığı yaz, sıcak metali at, karıştır, en yüksek sıcaklığı oku.",
    "Isı kaybı ≈%5",
    "Sıcak metali ip ya da maşayla tut.",
    ["kalori", "isildenge", "ozisi"],
    (h) => {
      h.c(7, 14, "metal", 0, 7, 0)
      h.c(7.4, 1.6, "siyah", 0, 14.6, 0)
      h.c(0.45, 20, "cam", 2.6, 19, 0)
      h.c(0.2, 8, "kirmizi", 2.6, 13, 0)
      h.c(0.25, 16, "metal", -2.6, 18, 0)
      h.t(1.4, 0.25, "metal", -2.6, 27, 0)
      h.c(4, 5, "pirinc", 14, 2.5, 4)
    },
  )
  AL(
    "termometreA",
    "Termometre ve sıcaklık probu",
    "ak",
    "Sıcaklığı ölçer.",
    "Ucunu kabın dibine değdirmeden sıvının ortasında tut, sabitlenmesini bekle.",
    "Dijital prob 0,1 °C",
    "Cam termometreyle karıştırma.",
    ["haldeg", "termos", "kalori"],
    (h) => {
      h.b(18, 2, 8, "ahsap", 0, 1, 0)
      h.c(0.55, 26, "cam", -5, 15, 0)
      h.c(0.25, 14, "kirmizi", -5, 9.5, 0)
      h.s(0.8, "kirmizi", -5, 2.6, 0)
      h.b(6, 11, 3, "sari", 4, 7.6, 0)
      h.e(4.6, 3.4, LCD("23,7°"), 4, 10, 1.56)
      dugme(h, 4, 5, 1.5, 0.8)
      h.k(
        [
          [4, 2.4, 0],
          [9, 1, 4],
          [14, 2, 5],
          [14, 12, 5],
        ],
        0.25,
        "siyah",
      )
      h.c(0.25, 12, "krom", 14, 16, 5)
    },
  )
  AL(
    "ispirto",
    "Isıtıcı tabla ve ispirto ocağı",
    "ak",
    "Denetimli ısıtma yapar.",
    "Kabı ortaya koy, gücü ayarla; deney bitince fişi çek.",
    "0-500 W",
    "Alevi üfleyerek söndürme, kapağını kapat. Saçını topla.",
    ["ozisi", "haldeg"],
    (h) => {
      kasa(h, 18, 6, 18, "beyaz")
      h.c(7, 0.8, "siyah", 0, 7.6, 0)
      h.t(5, 0.3, "isik", 0, 8.1, 0, Math.PI / 2)
      dugme(h, -4, 4, 9)
      dugme(h, 4, 4, 9, 1.2, "kirmizi")
      h.c(4, 10, "cam", 0, 13.4, 0)
      h.c(3.8, 6, "su", 0, 11.4, 0)
      h.l(
        [
          [0, 0],
          [3.6, 0],
          [3.8, 3],
          [1, 5],
        ],
        "mavi",
        16,
        0,
        4,
      )
      h.c(0.6, 2, "beyaz", 16, 6, 4)
      h.c(0.05, 4, "isik", 16, 9, 4, 0, 0, 0.9)
    },
  )
  AL(
    "gravzant",
    "Gravzant halkası",
    "ak",
    "Katıların ısınınca genleştiğini gösterir.",
    "Soğukken geçen bilyeyi ısıt; halkaya takılır, soğuyunca düşer.",
    "Pirinç bilye",
    "Isınan bilye kırmızı görünmese de yakar.",
    ["icenerji"],
    (h) => {
      statif(h, -6, 30, 0, 22)
      h.c(0.4, 14, "metal", 0, 24, 0, 0, Math.PI / 2)
      h.t(2.4, 0.4, "pirinc", 8, 24, 0, Math.PI / 2)
      h.s(2.3, "pirinc", 8, 28, 0)
      h.k(
        [
          [8, 30, 0],
          [8, 38, 0],
        ],
        0.12,
        "metal",
      )
      h.t(1, 0.2, "metal", 8, 39, 0)
    },
  )
  AL(
    "iletim",
    "Isı iletim çubukları",
    "ak",
    "Farklı metallerin ısıyı iletme hızını karşılaştırır.",
    "Uçlara mumla raptiye yapıştır, ortadan ısıt, düşme sırasını not et.",
    "Bakır, alüminyum, pirinç, çelik",
    "Merkez diski çok ısınır.",
    ["isiyol", "yalitim"],
    (h) => {
      statif(h, 0, 16, 0, 16)
      h.c(3, 1.2, "metal", 0, 18.4, 0)
      ;["bakir", "metal", "pirinc", "siyah"].forEach((m, i) => {
        const a = (i * Math.PI) / 2 + 0.4
        h.k(
          [
            [Math.cos(a) * 2, 18.4, Math.sin(a) * 2],
            [Math.cos(a) * 14, 18.4, Math.sin(a) * 14],
          ],
          0.6,
          m,
        )
        h.s(0.7, "kirmizi", Math.cos(a) * 14, 17.4, Math.sin(a) * 14)
      })
    },
  )
  AL(
    "termalkam",
    "Termal kamera",
    "ak",
    "Yüzeylerin yaydığı kızılötesi ışımayı renge çevirir.",
    "Yüzeye dik tut; parlak metalde yansımaya aldanma.",
    "0,1 °C fark",
    "Cam kızılötesini geçirmez: pencereden dışarıyı ölçemezsin.",
    ["yalitim", "karacisim", "emdalga"],
    (h) => {
      h.b(9, 7, 7, "siyah", 0, 18, 0)
      h.b(4, 14, 5, "siyah", 0, 8, -1, 0.2)
      h.c(2.2, 3, "krom", 0, 18, 4.4, Math.PI / 2)
      h.b(8.4, 6.4, 0.6, "sari", 0, 18, -3.6)
      h.e(
        7,
        5,
        (X, w, H) => {
          const g = X.createRadialGradient(w * 0.5, H * 0.55, 4, w * 0.5, H * 0.5, w * 0.6)
          ;["#fffbd0", "#ffb02e", "#ef4a35", "#a01f9c", "#2b1a8f"].forEach((c, i) => g.addColorStop(i / 4, c))
          X.fillStyle = g
          X.fillRect(0, 0, w, H)
        },
        0,
        18,
        -3.95,
        0,
        Math.PI,
      )
      h.b(9, 1.4, 8, "siyah", 0, 0.7, -1.6)
    },
  )
  AL(
    "radyometre",
    "Crookes radyometresi",
    "ak",
    "Işığın enerji taşıdığını dönen kanatlarla gösterir.",
    "Lambayı yaklaştır, dönme hızını uzaklıkla karşılaştır.",
    "Kısmi vakumlu cam küre",
    "İnce camdır, düşürme.",
    ["aydin", "isiyol"],
    (h) => {
      h.c(5, 1.4, "ahsap", 0, 0.7, 0)
      h.c(0.7, 6, "cam", 0, 4, 0)
      h.s(6, "cam", 0, 13, 0)
      h.c(0.12, 8, "krom", 0, 11, 0)
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2
        h.b(3, 3, 0.15, i % 2 ? "siyah" : "beyaz", Math.cos(a) * 2.6, 13.4, Math.sin(a) * 2.6, 0, -a)
      }
    },
  )
  // ---- Elektrik ve manyetizma ----
  AL(
    "guckay",
    "Ayarlı DC güç kaynağı",
    "el",
    "Devreye istenen gerilimi verir, akımı sınırlar.",
    "Önce gerilimi sıfırla, bağlantıyı kur, akım sınırını ayarla, sonra aç.",
    "0-30 V, 0-5 A",
    "Kısa devrede akım sınırı lambası yanar: hemen kapat.",
    ["ohm", "devre", "suanaloji"],
    (h) => {
      kasa(h, 24, 14, 20, "beyaz", [8, 3.6, LED("12,00 V"), -5.4, 11.4, 10.06])
      h.e(8, 3.6, LED("0,84 A"), 5.4, 11.4, 10.06)
      dugme(h, -7, 6.6, 10, 1.6)
      dugme(h, -2, 6.6, 10, 1.6)
      dugme(h, 4, 6.6, 10, 1.2, "mavi")
      jak(h, 6, 3.4, 10, "siyah")
      jak(h, 9.4, 3.4, 10)
      h.b(2, 3, 1, "kirmizi", -9.6, 3.4, 10)
    },
  )
  AL(
    "multimetre",
    "Dijital multimetre",
    "el",
    "Gerilim, akım ve direnci ölçer.",
    "Gerilimi paralel, akımı seri ölç. En büyük kademeden başla.",
    "±%0,5",
    "Direnç ölçerken devrede gerilim olmasın. Akım kademesinde paralel bağlama!",
    ["ohm", "multi", "devre"],
    (h) => {
      h.b(10, 18, 4, "sari", 0, 9.6, 0, -0.12)
      h.b(8.6, 16.6, 4.2, "siyah", 0, 9.6, 0.05, -0.12)
      h.e(7.6, 4, LCD("4,983"), 0, 15, 2.6, -0.12)
      h.c(2.6, 1.4, "krom", 0, 9, 2.5, Math.PI / 2 - 0.12)
      h.b(0.4, 2.2, 0.4, "beyaz", 0, 9.8, 3.4, -0.12)
      jak(h, -2.4, 3.4, 1.9, "siyah")
      jak(h, 2.4, 3.4, 1.9)
      h.k(
        [
          [-2.4, 3.4, 4],
          [-6, 1, 9],
          [-10, 1, 6],
          [-9, 1, -2],
        ],
        0.25,
        "siyah",
      )
      h.k(
        [
          [2.4, 3.4, 4],
          [7, 1, 9],
          [11, 1, 5],
          [10, 1, -3],
        ],
        0.25,
        "kirmizi",
      )
    },
  )
  AL(
    "ampermetreA",
    "Analog ampermetre ve voltmetre",
    "el",
    "Akım ve gerilimi ibreyle gösterir.",
    "Ampermetreyi seri, voltmetreyi paralel bağla. İbrenin aynadaki görüntüsünü ibreyle çakıştırıp oku.",
    "%2,5 sınıfı",
    "Ters kutup bağlarsan ibre geri vurur.",
    ["ohm", "multi"],
    (h) => {
      for (const [x, t, v, m] of [
        [-8.4, "A", 0.55, "siyah"],
        [8.4, "V", 0.72, "mavi"],
      ]) {
        h.b(15, 15, 7, m, x, 8, 0, -0.2)
        h.e(13, 8.6, gosterge(t, t == "A" ? 5 : 15, v), x, 10.2, 3.2, -0.2)
        jak(h, x - 3.6, 3.4, 4.3, "siyah")
        jak(h, x + 3.6, 3.4, 4.3)
      }
    },
  )
  AL(
    "osiloA",
    "Osiloskop",
    "el",
    "Gerilimin zamanla değişimini çizer.",
    "Volt/div ile dikey, time/div ile yatay ölçeği ayarla; tetiklemeyle görüntüyü durdur. Periyot = kare sayısı × time/div.",
    "100 MHz, iki kanal",
    "Şebekeyi doğrudan bağlama.",
    ["osilo", "jenerator", "kulaklik"],
    (h) => {
      kasa(h, 32, 17, 14, "beyaz")
      h.e(
        18,
        12.4,
        (X, w, H) => {
          X.fillStyle = "#04140f"
          X.fillRect(0, 0, w, H)
          X.strokeStyle = "#1c5a45"
          for (let i = 0; i <= 10; i++) {
            X.beginPath()
            X.moveTo((w * i) / 10, 0)
            X.lineTo((w * i) / 10, H)
            X.stroke()
          }
          for (let i = 0; i <= 8; i++) {
            X.beginPath()
            X.moveTo(0, (H * i) / 8)
            X.lineTo(w, (H * i) / 8)
            X.stroke()
          }
          for (const [c, f, a, o] of [
            ["#ffe04a", 2.5, 0.3, 0],
            ["#4ad6ff", 5, 0.14, 0.24],
          ]) {
            X.strokeStyle = c
            X.lineWidth = 4
            X.beginPath()
            for (let x = 0; x <= w; x += 3) X.lineTo(x, H * (0.42 + o) - Math.sin((x / w) * f * 6.283) * H * a)
            X.stroke()
          }
        },
        -5,
        10,
        7.06,
        0,
        0,
        "isikli",
      )
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 2; j++) dugme(h, 7.4 + i * 3.2, 14 - j * 4.6, 7, 1.1, j ? "siyah" : "mavi")
      for (let i = 0; i < 3; i++) jak(h, 7.4 + i * 3.2, 4, 7, "krom")
    },
  )
  AL(
    "sinyal",
    "Sinyal üreteci",
    "el",
    "Sinüs, kare ve üçgen dalga üretir.",
    "Frekansı ve genliği ayarla, hoparlöre ya da devreye bağla.",
    "0,1 Hz - 2 MHz",
    "Çıkışı kısa devre etme.",
    ["dalga", "rezonans", "osilo"],
    (h) => {
      kasa(h, 24, 9, 18, "krem", [9, 3.2, LED("440,0 Hz"), -5, 7, 9.06])
      dugme(h, 4, 6.6, 9, 1.8)
      dugme(h, 9, 6.6, 9, 1.1)
      for (let i = 0; i < 4; i++) h.b(1.8, 1.2, 0.8, i == 1 ? "yesil" : "siyah", -9 + i * 2.6, 3, 9.2)
      jak(h, 6, 3, 9, "krom")
      jak(h, 9.4, 3, 9, "krom")
    },
  )
  AL(
    "reostaA",
    "Sürgülü reosta ve direnç kutusu",
    "el",
    "Devrenin direncini değiştirir.",
    "Sürgüyü kaydırdıkça akımın geçtiği tel boyu değişir.",
    "0-50 Ω, 2 A",
    "Uzun süre çalışınca ısınır, dokunma.",
    ["reosta", "ohm"],
    (h) => {
      h.c(3, 26, "seramik", 0, 6, 0, 0, Math.PI / 2)
      for (let i = 0; i < 40; i++) h.t(3.1, 0.22, "bakir", -12 + i * 0.62, 6, 0, 0, Math.PI / 2)
      h.c(0.5, 30, "krom", 0, 11, 0, 0, Math.PI / 2)
      h.b(3, 3.4, 3, "siyah", 4, 11, 0)
      for (const x of [-14.4, 14.4]) h.b(1.4, 12, 8, "siyah", x, 6, 0)
      jak(h, -14.4, 2.4, 4)
      jak(h, 14.4, 11, 3.4)
    },
  )
  AL(
    "devrekart",
    "Devre kartı ve elemanlar",
    "el",
    "Lehimsiz devre kurmaya yarar.",
    "Ortadaki delikler sütun hâlinde, kenardakiler satır hâlinde bağlıdır.",
    "830 delik",
    "Elemanları gerilim kapalıyken değiştir.",
    ["devre", "uretec", "yariiletken"],
    (h) => {
      h.b(30, 1.4, 12, "beyaz", 0, 0.7, 0)
      h.e(
        30,
        12,
        (X, w, H) => {
          X.fillStyle = "#fafafa"
          X.fillRect(0, 0, w, H)
          X.fillStyle = "#444"
          for (let i = 0; i < 60; i++)
            for (let j = 0; j < 14; j++)
              if (j != 2 && j != 11 && j != 7) X.fillRect(8 + (i * w) / 61, 8 + (j * H) / 14.4, 3.4, 3.4)
          X.fillStyle = "#d33"
          X.fillRect(0, H * 0.03, w, 2)
          X.fillStyle = "#26c"
          X.fillRect(0, H * 0.19, w, 2)
        },
        0,
        1.45,
        0,
        -Math.PI / 2,
      )
      ;[
        ["kirmizi", -8],
        ["yesil", -3],
        ["sari", 2],
      ].forEach(([m, x]) => {
        h.c(0.7, 1.6, m, x, 3.4, -1)
        h.s(0.7, m, x, 4.2, -1)
        h.c(0.08, 2, "krom", x - 0.3, 2.2, -1)
        h.c(0.08, 2, "krom", x + 0.3, 2.2, -1)
      })
      for (let i = 0; i < 4; i++) {
        h.c(0.5, 2, "krem", -9 + i * 4, 2.2, 2.4, 0, Math.PI / 2)
        h.c(0.55, 0.3, ["kirmizi", "mavi", "sari", "yesil"][i], -9.4 + i * 4, 2.2, 2.4, 0, Math.PI / 2)
      }
      h.k(
        [
          [8, 1.4, -3],
          [10, 5, 0],
          [12, 1.4, 3],
        ],
        0.2,
        "kirmizi",
      )
      h.k(
        [
          [4, 1.4, 3],
          [7, 4, 1],
          [10, 1.4, -2],
        ],
        0.2,
        "mavi",
      )
      h.b(3, 1, 1, "siyah", 7, 2, 0)
    },
  )
  AL(
    "ampulduy",
    "Ampul, duy, anahtar ve pil yatağı",
    "el",
    "Temel devre elemanlarıdır.",
    "Seri ve paralel bağlayıp parlaklığı karşılaştır.",
    "1,5-6 V",
    "Ampulün geriliminden yükseğini verme.",
    ["devre", "uretec", "suanaloji"],
    (h) => {
      for (const x of [-11, -2]) {
        h.b(7, 1.4, 7, "ahsap", x, 0.7, 2)
        h.c(1.5, 2.4, "pirinc", x, 2.6, 2)
        h.s(2, "cam", x, 5.8, 2)
        h.s(0.5, "isik", x, 5.6, 2)
      }
      h.b(8, 1.4, 6, "ahsap", 9, 0.7, 4)
      h.b(6, 0.3, 1.2, "bakir", 9, 3, 4, 0, 0, 0.35)
      h.c(0.5, 1.4, "siyah", 11.6, 4.6, 4)
      h.b(16, 2, 5, "siyah", 3, 1, -6)
      for (const x of [-1, 7]) {
        h.c(1.6, 6.6, "kirmizi", x, 3, -6, 0, Math.PI / 2)
        h.c(0.5, 0.6, "pirinc", x + 3.6, 3, -6, 0, Math.PI / 2)
      }
    },
  )
  AL(
    "kondansator",
    "Kondansatör ve paralel levhalar",
    "el",
    "Yük depolar; düzgün elektrik alan oluşturur.",
    "Levha aralığını değiştir, elektroskoptaki sapmayı izle.",
    "Plaka Ø 20 cm",
    "Yüklü bırakma, uçlarını dirençle boşalt.",
    ["ealan", "filtre"],
    (h) => {
      h.b(26, 1.6, 8, "siyah", 0, 0.8, 0)
      for (const x of [-4, 4]) {
        h.c(9, 0.5, "metal", x, 17, 0, 0, Math.PI / 2)
        h.c(0.7, 14, "seramik", x + Math.sign(x) * 2, 9, 0)
        jak(h, x + Math.sign(x) * 6, 2, 2, x < 0 ? "siyah" : "kirmizi")
      }
    },
  )
  AL(
    "vandegraaff",
    "Van de Graaff üreteci",
    "el",
    "Yüksek gerilimli durgun elektrik üretir.",
    "Kemeri çalıştır, küreyi yaklaştır, kıvılcım boyundan gerilimi kestir.",
    "≈200 kV, mikroamper",
    "Kalp pili olan yaklaşmasın; elektronik aletleri uzaklaştır.",
    ["faraday", "coulomb", "ealan"],
    (h) => {
      h.b(18, 6, 14, "mavi", -2, 3, 0)
      h.c(3.4, 26, "cam", -2, 19, 0)
      h.b(3, 26, 0.3, "kaucuk", -2, 19, 0)
      h.s(8, "krom", -2, 37, 0)
      h.c(1, 20, "siyah", 15, 10, 0)
      h.s(3.4, "krom", 15, 23, 0)
      h.c(5, 1.2, "siyah", 15, 0.6, 0)
    },
  )
  AL(
    "elektroskop",
    "Elektroskop",
    "el",
    "Bir cismin yüklü olup olmadığını gösterir.",
    "Yüklü çubuğu yaklaştır: yapraklar açılır. Dokundur: açık kalır.",
    "Yaprak: ince alüminyum",
    "Nemli havada yük kaçar.",
    ["coulomb", "faraday"],
    (h) => {
      h.c(5, 1.2, "siyah", 0, 0.6, 0)
      h.s(6.4, "cam", 0, 9, 0)
      h.c(1.4, 3, "kaucuk", 0, 15.6, 0)
      h.c(0.3, 13, "pirinc", 0, 14, 0)
      h.c(3, 0.5, "pirinc", 0, 20.6, 0)
      h.b(1, 5, 0.05, "sari", -1.1, 6.6, 0, 0, 0, -0.45)
      h.b(1, 5, 0.05, "sari", 1.1, 6.6, 0, 0, 0, 0.45)
      h.c(0.8, 20, "kaucuk", 14, 0.9, 3, Math.PI / 2)
      h.b(9, 1, 6, "kirmizi", -13, 0.6, 3)
    },
  )
  AL(
    "miknatisA",
    "Mıknatıs takımı ve demir tozu",
    "el",
    "Manyetik alan çizgilerini görünür kılar.",
    "Mıknatısın üstüne kâğıt koy, tozu serp, hafifçe vur.",
    "Çubuk, U ve neodimyum",
    "Neodimyum mıknatıslar parmak sıkıştırır; telefondan uzak tut.",
    ["miknatis", "maglev"],
    (h) => {
      h.b(8, 2, 3, "mavi", -9, 1, 4)
      h.b(8, 2, 3, "kirmizi", -1, 1, 4)
      h.e(3, 1.8, "S", -9, 2.05, 4, -Math.PI / 2, 0, "#fff")
      h.e(3, 1.8, "N", -1, 2.05, 4, -Math.PI / 2, 0, "#fff")
      h.t(5, 1.6, "kirmizi", 9, 7, -3, 0, 0, Math.PI)
      h.b(3.2, 5, 3.2, "krom", 4, 4.6, -3)
      h.b(3.2, 5, 3.2, "krom", 14, 4.6, -3)
      h.b(12, 1, 9, "cam", -9, 0.8, -6)
      h.b(11, 0.3, 8, "siyah", -9, 0.8, -6)
      h.c(1.4, 0.8, "krom", 13, 0.4, 6)
      h.c(1.4, 0.8, "krom", 10, 0.4, 8)
    },
  )
  AL(
    "pusulaA",
    "Pusula takımı",
    "el",
    "Manyetik alanın yönünü gösterir.",
    "Telin ya da mıknatısın çevresine diz, iğnelerin N uçlarını izle.",
    "Ø 2 cm iğne",
    "Demir masadan uzakta kullan.",
    ["tel", "miknatis"],
    (h) => {
      for (let i = 0; i < 5; i++) {
        const a = i * 1.2566,
          x = i ? Math.cos(a) * 9 : 0,
          z = i ? Math.sin(a) * 8 : 0,
          r = i ? 2.4 : 4
        h.c(r, 1.2, "pirinc", x, 0.6, z)
        h.e(
          r * 1.8,
          r * 1.8,
          (X, w, H) => {
            X.fillStyle = "#fff"
            X.beginPath()
            X.arc(w / 2, H / 2, w / 2, 0, 7)
            X.fill()
            X.save()
            X.translate(w / 2, H / 2)
            X.rotate(i * 0.9)
            X.fillStyle = "#d2331c"
            X.beginPath()
            X.moveTo(0, -w * 0.4)
            X.lineTo(w * 0.07, 0)
            X.lineTo(-w * 0.07, 0)
            X.fill()
            X.fillStyle = "#1637a8"
            X.beginPath()
            X.moveTo(0, w * 0.4)
            X.lineTo(w * 0.07, 0)
            X.lineTo(-w * 0.07, 0)
            X.fill()
            X.restore()
          },
          x,
          1.26,
          z,
          -Math.PI / 2,
        )
      }
    },
  )
  AL(
    "bobinA",
    "Bobin takımı ve demir çekirdek",
    "el",
    "Elektromıknatıs, indüksiyon ve transformatör deneylerinin ana parçasıdır.",
    "Sarım sayısı üstünde yazar; çekirdeği takıp farkı ölç.",
    "300 / 600 / 1200 sarım",
    "Büyük akımda ısınır, kısa süre çalıştır.",
    ["bobin", "induksiyon", "aki"],
    (h) => {
      ;[
        [-10, "kirmizi", "300"],
        [0, "mavi", "600"],
        [10, "yesil", "1200"],
      ].forEach(([x, m, t]) => {
        h.b(8, 9, 1, m, x, 6, -4)
        h.b(8, 9, 1, m, x, 6, 4)
        h.c(3.4, 7, "bakir", x, 6, 0, Math.PI / 2)
        h.c(1.6, 9.4, "siyah", x, 6, 0, Math.PI / 2)
        h.e(4, 1.6, t, x, 9.4, 4.55, 0, 0, "#fff")
        jak(h, x - 2.6, 2.6, 4.4, "siyah")
        jak(h, x + 2.6, 2.6, 4.4)
      })
      h.b(3, 3, 18, "metal", 18, 1.5, 0)
    },
  )
  AL(
    "helmholtz",
    "Helmholtz bobinleri",
    "el",
    "Düzgün manyetik alan üretir.",
    "İki bobini yarıçapları kadar aralıkla koy, aynı yönde akım ver.",
    "≈5 mT",
    "Uzun süre yüksek akım verme.",
    ["mr", "telkuvvet"],
    (h) => {
      h.b(26, 1.6, 16, "siyah", 0, 0.8, 0)
      for (const x of [-5, 5]) {
        h.t(10, 1.5, "bakir", x, 13, 0, 0, Math.PI / 2)
        h.b(1.6, 4, 5, "siyah", x, 2.6, 0)
      }
      h.c(0.5, 10, "cam", 0, 6, 0)
      h.s(1.2, "kirmizi", 0, 13, 0)
      jak(h, -9, 1.6, 8, "siyah")
      jak(h, 9, 1.6, 8)
    },
  )
  AL(
    "trafoA",
    "Sökülebilir transformatör",
    "el",
    "Gerilimi yükseltir ya da düşürür.",
    "Yalnızca alternatif akımla çalıştır; gerilim oranını sarım oranıyla karşılaştır.",
    "300:1200 sarım",
    "Yükselticide çıkış tehlikeli olabilir; 6 V AC ile çalış.",
    ["trafo"],
    (h) => {
      h.b(26, 3, 5, "metal", 0, 2, 0)
      h.b(26, 3, 5, "metal", 0, 18, 0)
      for (const x of [-10.6, 10.6]) h.b(4, 14, 5, "metal", x, 10, 0)
      for (const [x, m, n] of [
        [-10.6, "kirmizi", 9],
        [10.6, "mavi", 16],
      ]) {
        for (const y of [5, 15]) h.b(9, 1, 9, m, x, y, 0)
        for (let i = 0; i < n; i++) h.t(3.9, 0.28, "bakir", x, 5.9 + (i * 8.4) / n, 0, Math.PI / 2)
      }
      for (let i = 0; i < 5; i++) h.b(26.1, 0.08, 5.1, "siyah", 0, 0.9 + i * 0.55, 0)
    },
  )
  AL(
    "motorA",
    "Elektrik motoru modeli",
    "el",
    "Manyetik alandaki akımın dönme etkisini gösterir.",
    "Gerilimi yavaşça artır, komütatörü ve fırçaları izle.",
    "3-6 V DC",
    "Dönen parçaya dokunma.",
    ["motor"],
    (h) => {
      h.b(28, 1.6, 14, "ahsap", 0, 0.8, 0)
      h.b(4, 12, 9, "kirmizi", -9, 7.6, 0)
      h.b(4, 12, 9, "mavi", 9, 7.6, 0)
      h.b(22, 1.4, 9, "metal", 0, 2.4, 0)
      h.k(
        [
          [-5, 8, 6],
          [-5, 12, -5],
          [5, 12, -5],
          [5, 8, 6],
          [1, 9, 8],
        ],
        0.5,
        "bakir",
      )
      h.c(0.4, 20, "krom", 0, 10, 0, Math.PI / 2)
      h.c(1.3, 2.4, "pirinc", 0, 10, 8, Math.PI / 2)
      h.b(0.4, 5, 1, "bakir", -1.6, 8, 8)
      h.b(0.4, 5, 1, "bakir", 1.6, 8, 8)
      jak(h, -6, 2, 7, "siyah")
      jak(h, 6, 2, 7)
    },
  )
  AL(
    "elgen",
    "El jeneratörü",
    "el",
    "Hareketi elektriğe çevirir.",
    "Kolu çevir: lamba bağlıyken çevirmenin zorlaştığını hisset.",
    "0-6 V",
    "Çok hızlı çevirirsen ampul yanar.",
    ["jenerator", "induksiyon"],
    (h) => {
      h.b(20, 2, 12, "ahsap", 0, 1, 0)
      h.c(5, 3, "cam", -3, 8, 0, Math.PI / 2)
      h.c(4.2, 1.4, "pirinc", -3, 8, 0, Math.PI / 2)
      h.c(1.4, 1.6, "metal", 2, 8, 0, Math.PI / 2)
      h.b(1, 8, 1, "metal", -3, 11, 3.4)
      h.c(0.8, 4, "siyah", -3, 15, 5.4, Math.PI / 2)
      h.b(7, 6, 7, "siyah", 6, 5, -1)
      h.s(1.6, "cam", 6, 10, -1)
      h.s(0.5, "isik", 6, 10, -1)
    },
  )
  AL(
    "galva",
    "Galvanometre",
    "el",
    "Çok küçük akımları ve yönünü gösterir.",
    "Sıfırı ortada olan ibre, akımın yönüne göre sağa ya da sola sapar.",
    "µA düzeyi",
    "Doğrudan pile bağlama.",
    ["induksiyon", "foto"],
    (h) => {
      h.b(18, 16, 8, "siyah", 0, 8.6, 0, -0.2)
      h.e(15, 10, gosterge("G", 10, 0.5, 4), 0, 10.6, 3.7, -0.2)
      jak(h, -4, 3.4, 4.8, "siyah")
      jak(h, 4, 3.4, 4.8)
    },
  )
  AL(
    "tesla",
    "Teslametre (Hall algılayıcı)",
    "el",
    "Manyetik alan şiddetini ölçer.",
    "Algılayıcıyı alana dik tut; önce mıknatıslardan uzakta sıfırla.",
    "0,01 mT",
    "Ucu kırılgandır.",
    ["tel", "bobin", "mr"],
    (h) => {
      h.b(9, 16, 4, "beyaz", 0, 8.6, 0, -0.12)
      h.e(7, 3.6, LCD("6,28 mT"), 0, 13, 2.5, -0.12)
      for (let i = 0; i < 3; i++) h.b(1.8, 1.2, 0.6, ["mavi", "kirmizi", "siyah"][i], -2.6 + i * 2.6, 8, 2, -0.12)
      h.k(
        [
          [0, 0.8, 0],
          [6, 0.6, 6],
          [12, 1, 6],
          [12, 4, 4],
        ],
        0.3,
        "siyah",
      )
      h.b(1.4, 9, 0.4, "siyah", 12, 8, 4)
    },
  )
  // ---- Dalgalar ve optik ----
  AL(
    "dalgalegen",
    "Dalga leğeni",
    "da",
    "Su dalgalarının yansıma, kırılma, kırınım ve girişimini gösterir.",
    "5 mm su koy, titreştiriciyi aç, stroboskopla deseni durdur.",
    "1-60 Hz",
    "Su ile elektrik yan yana: kabloları kuru tut.",
    ["legen", "sugirisim"],
    (h) => {
      for (const x of [-15, 15]) for (const z of [-10, 10]) h.c(0.7, 18, "metal", x, 9, z)
      h.b(34, 2, 24, "siyah", 0, 18, 0)
      h.b(31, 0.6, 21, "su", 0, 19.2, 0)
      h.c(0.5, 16, "metal", 0, 28, -10)
      h.b(6, 3, 3, "mavi", 0, 34, -6)
      h.b(16, 0.5, 0.6, "krom", 0, 20.4, -5)
      h.k(
        [
          [0, 33, -6],
          [0, 21, -5],
        ],
        0.3,
        "metal",
      )
      h.b(28, 0.4, 20, "beyaz", 0, 0.4, 0)
    },
  )
  AL(
    "sarmal",
    "Sarmal yay (slinky) ve ip",
    "da",
    "Enine ve boyuna dalgayı gösterir.",
    "Yerde ger, bir ucunu yana ya da ileri geri salla.",
    "2 m",
    "Gergin yayı bırakma, dolaşır ve çarpar.",
    ["dalga", "dalgahiz"],
    (h) => {
      const p = []
      for (let i = 0; i <= 700; i++) {
        const t = i / 700
        p.push([-15 + t * 30, 5 + Math.sin(i * 0.42) * 4, Math.cos(i * 0.42) * 4])
      }
      h.k(p, 0.16, "krom", 900)
    },
  )
  AL(
    "diyapazon",
    "Diyapazon ve rezonans kutusu",
    "da",
    "Tek frekanslı saf ses üretir.",
    "Lastik çekiçle vur, ikinci diyapazonun da titreştiğini duy.",
    "440 Hz (la)",
    "Sert yüzeye vurma, frekansı bozulur.",
    ["rezonans", "ses", "kulaklik"],
    (h) => {
      for (const [x, s] of [
        [-9, 1],
        [9, 1],
      ]) {
        h.b(13, 6, 8, "ahsap", x, 3, 0)
        h.b(11, 4.4, 0.2, "siyah", x, 3, 4.02)
        h.c(0.5, 5, "metal", x, 8.4, 0)
        h.t(1.4, 0.5, "metal", x, 12.2, 0, 0, 0, -Math.PI)
        for (const d of [-1.4, 1.4]) h.b(0.9, 14, 0.9, "metal", x + d, 19, 0)
      }
      h.c(0.4, 14, "ahsap", 0, 1, 9, 0, Math.PI / 2)
      h.s(1.4, "kaucuk", 7, 1.4, 9)
    },
  )
  AL(
    "hoparlorA",
    "Hoparlör ve ses seviyesi ölçer",
    "da",
    "Elektriği sese çevirir; ses şiddet düzeyini ölçer.",
    "Üretece bağla, uzaklığı iki katına çıkarınca desibeli izle.",
    "30-130 dB",
    "85 dB üstünde uzun süre kalma.",
    ["hoparlor", "ses", "kulaklik"],
    (h) => {
      h.b(16, 22, 12, "ahsap", -6, 11, 0)
      h.c(5.6, 1, "siyah", -6, 8.6, 6.2, Math.PI / 2)
      h.c(1, 2, "krom", -6, 8.6, 6.6, Math.PI / 2, 4.4)
      h.c(2.4, 1, "siyah", -6, 18, 6.2, Math.PI / 2)
      h.b(6, 14, 3, "sari", 12, 8, 2)
      h.e(4.6, 3, LCD("72,4"), 12, 11.4, 3.56)
      h.c(1, 4, "siyah", 12, 17, 2)
      h.s(1.6, "kaucuk", 12, 20, 2)
    },
  )
  AL(
    "optikray",
    "Optik ray ve tutucular",
    "da",
    "Mercek, ayna ve perdeyi aynı eksende hizalar.",
    "Işık kaynağı, mercek ve perdenin merkezlerini aynı yüksekliğe getir.",
    "1 mm ölçekli",
    "Mercekleri kenarından tut.",
    ["mercek", "kureayna", "teleskop"],
    (h) => {
      h.b(44, 2, 5, "metal", 0, 1.4, 0)
      h.e(44, 1.6, cetvelC(100, 10), 0, 1.4, 2.55)
      h.b(6, 6, 6, "siyah", -18, 12, 0)
      h.c(1.6, 2, "isik", -14.6, 12, 0, 0, Math.PI / 2)
      h.t(4, 0.5, "siyah", -3, 12, 0, 0, Math.PI / 2)
      h.s(3.9, "cam", -3, 12, 0, 1)
      h.b(0.6, 11, 11, "beyaz", 15, 12, 0)
      for (const x of [-18, -3, 15]) h.c(0.6, 8, "krom", x, 5.6, 0)
    },
  )
  AL(
    "mercekt",
    "Mercek takımı",
    "da",
    "Işığı toplar ya da dağıtır.",
    "Uzaktaki pencerenin görüntüsünü kâğıda düşür: aradaki uzaklık odak uzaklığıdır.",
    "f = +5, +10, +20, −10 cm",
    "Güneş’e bakma, güneşte bırakma: yangın çıkar.",
    ["mercek", "gozluk", "teleskop"],
    (h) => {
      h.b(36, 3, 10, "ahsap", 0, 1.5, 0)
      ;[
        [-13, 3.4, 0.35],
        [-5, 3.4, 0.55],
        [3.4, 3.4, 0.22],
        [11.6, 3.4, 0.3],
      ].forEach(([x, r, k], i) => {
        h.t(r, 0.4, "siyah", x, 7.4, 0)
        const g =
          i == 3
            ? [
                [0, 0.3],
                [r * 0.6, 0.5],
                [r, 1],
              ]
            : null
        h.s(r, "cam", x, 7.4, 0, 1, k)
      })
    },
  )
  AL(
    "aynat",
    "Ayna takımı",
    "da",
    "Düzlem, çukur ve tümsek aynada görüntüyü inceler.",
    "Çukur aynada görüntünün ters döndüğü uzaklığı bul.",
    "R = 20 cm",
    "Kenarları keskindir.",
    ["duzayna", "kureayna", "aciayna"],
    (h) => {
      h.b(8, 11, 0.6, "ayna", -13, 7.6, 0)
      h.b(9, 2, 4, "ahsap", -13, 1, 0)
      for (const [x, m] of [
        [0, 1],
        [13, -1],
      ]) {
        h.t(5, 0.5, "siyah", x, 8, 0)
        h.l(
          m > 0
            ? [
                [0, -1],
                [2.6, -0.7],
                [4.9, 0.4],
              ]
            : [
                [0, 1],
                [2.6, 0.7],
                [4.9, -0.4],
              ],
          "ayna",
          x,
          8,
          0,
          Math.PI / 2,
        )
        h.c(0.6, 3, "metal", x, 2, 0)
        h.c(3.6, 1, "siyah", x, 0.5, 0)
      }
    },
  )
  AL(
    "prizmaA",
    "Prizma ve ışık kutusu",
    "da",
    "Işığı kırar ve renklerine ayırır.",
    "İnce ışın demetini prizmanın yan yüzüne eğik düşür.",
    "Eşkenar ve 45°-90°",
    "Işık kutusu ısınır.",
    ["prizma", "kirilma", "gokkusagi"],
    (h) => {
      h.b(12, 7, 9, "siyah", -11, 3.5, 0)
      h.b(0.2, 3, 0.6, "isik", -4.9, 3.4, 0)
      h.p(
        [
          [0, 0],
          [8, 0],
          [4, 6.9],
        ],
        5,
        "cam",
        2,
        0,
        -2,
      )
      h.b(9, 0.15, 0.3, "beyaz", -0.6, 3.4, 0, 0, 0, 0.05)
      ;["kirmizi", "sari", "yesil", "mavi"].forEach((m, i) =>
        h.b(9, 0.12, 0.25, m, 12, 2.9 - i * 0.45, 0, 0, 0, -0.12 - i * 0.05),
      )
      h.p(
        [
          [0, 0],
          [6, 0],
          [0, 6],
        ],
        4,
        "cam",
        9,
        0,
        6,
      )
    },
  )
  AL(
    "fiberA",
    "Fiber optik demeti",
    "da",
    "Işığı tam yansımayla taşır.",
    "Bir ucuna ışık tut, kıvır; öbür ucun parladığını gör.",
    "Akrilik ve cam lif",
    "Lifi sivri büküp kırma.",
    ["fiber"],
    (h) => {
      h.c(4, 6, "siyah", 0, 3, 0)
      for (let i = 0; i < 26; i++) {
        const a = i * 2.4,
          r = 4 + (i % 5) * 2.4
        h.k(
          [
            [Math.cos(a) * 0.8, 6, Math.sin(a) * 0.8],
            [Math.cos(a) * r * 0.5, 16 + (i % 4) * 2, Math.sin(a) * r * 0.5],
            [Math.cos(a) * r * 1.3, 15 + (i % 3) * 3, Math.sin(a) * r * 1.3],
          ],
          0.1,
          "cam",
        )
        h.s(0.35, "isik", Math.cos(a) * r * 1.3, 15 + (i % 3) * 3, Math.sin(a) * r * 1.3)
      }
    },
  )
  AL(
    "lazerA",
    "Lazer kaynağı",
    "da",
    "Tek renkli, paralel ışık demeti verir.",
    "Demeti göz hizasının altında, duvara doğru tut.",
    "650 nm / 532 nm, <1 mW",
    "Göze asla tutma, ayna ve parlak yüzeylere dikkat et.",
    ["lazer", "young", "cd"],
    (h) => {
      statif(h, 0, 14, 0, 16)
      h.c(1.8, 18, "siyah", 0, 16, 0, 0, Math.PI / 2)
      h.c(1.1, 1, "pirinc", 9.4, 16, 0, 0, Math.PI / 2)
      h.b(8, 0.12, 0.12, "isik", 14, 16, 0)
      h.e(
        6,
        3,
        (X, w, H) => {
          X.fillStyle = "#ffd24a"
          X.fillRect(0, 0, w, H)
          X.fillStyle = "#111"
          X.font = `700 ${H * 0.3}px sans-serif`
          X.textAlign = "center"
          X.fillText("LAZER", w / 2, H * 0.42)
          X.font = `600 ${H * 0.22}px sans-serif`
          X.fillText("Işına bakma", w / 2, H * 0.76)
        },
        -3,
        16,
        1.85,
      )
    },
  )
  AL(
    "ag",
    "Kırınım ağı ve yarık seti",
    "da",
    "Girişim ve kırınım desenleri oluşturur.",
    "Lazerin önüne koy, perdedeki saçak aralığını ölç, dalga boyunu hesapla.",
    "100 / 300 / 600 çizgi/mm",
    "Yüzeyine parmakla dokunma.",
    ["young", "cd", "debroglie"],
    (h) => {
      h.b(22, 2, 8, "ahsap", 0, 1, 0)
      ;["100", "300", "600"].forEach((t, i) => {
        h.b(5.4, 6.4, 0.3, "siyah", -7 + i * 7, 5.2, 0)
        h.b(3, 3, 0.4, "gokkus", -7 + i * 7, 5.6, 0)
        h.e(4, 1, t + "/mm", -7 + i * 7, 2.8, 0.2, 0, 0, "#fff")
      })
    },
  )
  AL(
    "polar",
    "Polarizörler",
    "da",
    "Işığın enine dalga olduğunu gösterir.",
    "İkinci süzgeci 90° çevir: ışık söner.",
    "Dönme ölçeği 1°",
    "Çizilmemesi için kılıfında sakla.",
    ["emdalga"],
    (h) => {
      for (const [x, r] of [
        [-6, 0],
        [6, 1.2],
      ]) {
        h.t(5, 0.7, "siyah", x, 10, 0)
        h.c(4.8, 0.2, "koyucam", x, 10, 0, Math.PI / 2)
        h.b(0.3, 2, 0.4, "beyaz", x + Math.sin(r) * 5, 10 + Math.cos(r) * 5, 0.8, 0, 0, -r)
        h.c(0.6, 5, "metal", x, 2.6, 0)
        h.c(3.4, 1, "siyah", x, 0.5, 0)
      }
    },
  )
  AL(
    "spektro",
    "Spektroskop",
    "da",
    "Işığı dalga boylarına ayırıp çizgileri gösterir.",
    "Yarığı lambaya çevir, ölçekten dalga boyunu oku.",
    "1 nm",
    "Güneş’e doğrultma.",
    ["yildiz", "bohr"],
    (h) => {
      h.c(9, 2, "siyah", 0, 9, 0)
      h.c(1.4, 8, "krom", 0, 4, 0)
      h.c(8, 1.4, "siyah", 0, 0.7, 0)
      h.c(1.6, 15, "pirinc", -13, 12, 0, 0, Math.PI / 2)
      h.c(1.8, 14, "pirinc", 9, 12, -9, 0, Math.PI / 2)
      h.p(
        [
          [0, 0],
          [5, 0],
          [2.5, 4.3],
        ],
        4,
        "cam",
        -2.4,
        10,
        -2,
      )
    },
  )
  AL(
    "luks",
    "Lüksmetre",
    "da",
    "Yüzeye düşen aydınlanmayı ölçer.",
    "Algılayıcıyı yüzeye paralel koy, gölgeni düşürme.",
    "1 lx - 200 klx",
    "Kademeyi ışığa göre seç.",
    ["aydin"],
    (h) => {
      h.b(8, 15, 3.4, "sari", -4, 8, 0, -0.12)
      h.e(6, 3.4, LCD("486 lx"), -4, 12, 2.3, -0.12)
      dugme(h, -4, 6, 1.6)
      h.c(3.4, 1.6, "beyaz", 9, 1, 5)
      h.s(2.4, "beyaz", 9, 1.8, 5, 0.5)
      h.k(
        [
          [-4, 1, 0],
          [0, 0.6, 7],
          [6, 0.8, 6],
        ],
        0.25,
        "siyah",
      )
    },
  )
  AL(
    "strobo",
    "Stroboskop",
    "da",
    "Kısa ışık çakmalarıyla hızlı hareketi durmuş gibi gösterir.",
    "Çakma frekansını artır, cisim durağan görününce oku.",
    "1-300 Hz",
    "Işığa duyarlı epilepsisi olanlar için tehlikelidir.",
    ["periyot", "cember"],
    (h) => {
      h.b(8, 8, 10, "siyah", 0, 18, 0)
      h.c(5.6, 3, "krom", 0, 18, 6, Math.PI / 2, 3.4)
      h.c(5, 0.4, "isik", 0, 18, 7.4, Math.PI / 2)
      h.b(3, 13, 4, "siyah", 0, 8, -1)
      h.b(8, 1.4, 8, "siyah", 0, 0.7, -1)
      h.e(5, 2, LED("24,0"), 0, 22.05, 0, -Math.PI / 2)
    },
  )
  // ---- Modern fizik ve güvenlik ----
  AL(
    "spektrumtup",
    "Spektrum tüpleri",
    "mo",
    "Gazların kendine özgü ışığını yayar.",
    "Tüpü yuvaya tak, spektroskopla çizgileri karşılaştır.",
    "H, He, Ne, Hg",
    "5 kV! Tüpü kapalıyken değiştir, kısa süre yak.",
    ["bohr", "yildiz"],
    (h) => {
      h.b(12, 5, 12, "siyah", 0, 2.5, 0)
      h.b(2, 32, 3, "siyah", 0, 18, -4)
      h.b(5, 3, 5, "siyah", 0, 33, -1.6)
      h.c(0.5, 24, "isik", 0, 19, 0)
      h.c(1.1, 4, "cam", 0, 8, 0)
      h.c(1.1, 4, "cam", 0, 30, 0)
      ;[
        ["pembe", 9],
        ["sari", 13],
        ["mavi", 17],
      ].forEach(([m, x]) => {
        h.c(0.6, 18, m, x, 1, 6, Math.PI / 2)
      })
    },
  )
  AL(
    "fotoelA",
    "Fotoelektrik deney seti",
    "mo",
    "Planck sabitini ve bağlanma enerjisini ölçer.",
    "Filtreyle frekansı seç, akım sıfır olana dek durdurma gerilimini artır.",
    "Cıva lambası, 5 filtre",
    "Morötesi ışığa bakma, tüpü karanlıkta sakla.",
    ["foto", "planck"],
    (h) => {
      kasa(h, 16, 12, 16, "krem", [8, 2.6, LED("-0,84 V"), 0, 10, 8.06])
      dugme(h, -4, 5, 8)
      dugme(h, 4, 5, 8)
      h.b(10, 10, 10, "siyah", 18 - 4, 6, 0)
      h.c(2, 4, "krom", 7.4, 7, 0, 0, Math.PI / 2)
      h.c(3, 1, "siyah", -13, 1, 5)
      ;["kirmizi", "sari", "yesil", "mavi"].forEach((m, i) => h.c(1.6, 0.3, m, -15 + i * 3.6, 0.3, 11))
    },
  )
  AL(
    "geigerA",
    "Geiger sayacı",
    "mo",
    "İyonlaştırıcı ışımayı “tık” sesiyle sayar.",
    "Önce doğal fonu ölç, sonra kaynağın sayımından çıkar.",
    "≈20 vuru/dk doğal fon",
    "Kaynağı maşayla tut, uzaklık koy, süreyi kısa tut.",
    ["yari", "zirh", "doz"],
    (h) => {
      h.b(12, 8, 18, "sari", 0, 4.4, 0)
      h.e(8, 5, gosterge("vuru/s", 100, 0.3), 0, 8.45, 2, -Math.PI / 2)
      h.b(1.4, 3, 10, "siyah", 0, 10, -3)
      h.c(1.5, 14, "krom", 12, 2, 2, Math.PI / 2)
      h.k(
        [
          [5, 5, -6],
          [10, 3, -10],
          [12, 2, -5],
        ],
        0.35,
        "siyah",
      )
      dugme(h, 3, 3, 9, 0.9)
    },
  )
  AL(
    "elkirinim",
    "Elektron kırınım tüpü",
    "mo",
    "Elektronun dalga özelliğini halkalarla gösterir.",
    "Gerilimi artır: halkalar daralır, çünkü dalga boyu kısalır.",
    "2-5 kV",
    "Yüksek gerilim; yalnızca öğretmen çalıştırır.",
    ["debroglie", "elmik"],
    (h) => {
      h.b(22, 2, 12, "siyah", 0, 1, 0)
      h.s(8, "cam", 5, 14, 0)
      h.c(1.8, 14, "cam", -8, 14, 0, 0, Math.PI / 2)
      h.c(7, 0.2, "yesilisik", 9.4, 14, 0, 0, Math.PI / 2)
      h.t(3, 0.25, "isik", 9.7, 14, 0, 0, Math.PI / 2)
      h.t(5, 0.2, "isik", 9.7, 14, 0, 0, Math.PI / 2)
      h.b(2, 8, 4, "siyah", -10, 6, 0)
      h.b(2, 5, 4, "siyah", 5, 4, 0)
    },
  )
  AL(
    "ledplanck",
    "LED’li Planck sabiti seti",
    "mo",
    "Farklı renkli LED’lerin eşik geriliminden h’yi bulur.",
    "LED’i karanlıkta yavaşça yak, ilk ışığı gördüğün gerilimi yaz.",
    "5 LED, h için ≈%5",
    "LED’i dirençsiz bağlama.",
    ["planck", "yariiletken"],
    (h) => {
      kasa(h, 26, 7, 14, "mavi")
      ;["kirmizi", "sari", "yesil", "mavi", "mor"].forEach((m, i) => {
        h.c(1, 1.4, m, -9 + i * 4.5, 9, -2)
        h.s(1, m, -9 + i * 4.5, 9.7, -2)
      })
      h.e(9, 3, LCD("1,83 V"), -5, 8.25, 3, -Math.PI / 2)
      dugme(h, 7, 4.4, 7)
    },
  )
  AL(
    "gunesp",
    "Güneş paneli ve ışık kaynağı",
    "mo",
    "Işığı elektriğe çevirir.",
    "Yükü değiştirip akım-gerilim ölç, en büyük güç noktasını bul.",
    "5 V, 200 mA",
    "Halojen lamba çok ısınır.",
    ["gunespil", "yariiletken"],
    (h) => {
      h.b(22, 0.8, 15, "siyah", -3, 10, 0, 0.7)
      h.e(
        21,
        14,
        (X, w, H) => {
          X.fillStyle = "#10245c"
          X.fillRect(0, 0, w, H)
          X.strokeStyle = "#b8c8ee"
          X.lineWidth = 2
          for (let i = 0; i <= 6; i++) {
            X.beginPath()
            X.moveTo((w * i) / 6, 0)
            X.lineTo((w * i) / 6, H)
            X.stroke()
          }
          for (let i = 0; i <= 24; i++) {
            X.lineWidth = i % 6 ? 0.6 : 2
            X.beginPath()
            X.moveTo(0, (H * i) / 24)
            X.lineTo(w, (H * i) / 24)
            X.stroke()
          }
        },
        -3,
        10.45,
        0.3,
        -Math.PI / 2 + 0.7,
      )
      h.b(10, 8, 1, "metal", -3, 5, -4)
      h.b(14, 1.2, 10, "siyah", -3, 0.6, 0)
      h.c(0.5, 26, "krom", 14, 13, -4)
      h.c(4, 5, "krom", 12, 27, 0, 0.8, 0, 1.6)
      h.s(1.6, "isik", 11.8, 25.4, 1.6)
    },
  )
  AL(
    "superA",
    "Süperiletken gösteri kiti",
    "mo",
    "Mıknatısın havada kalmasını gösterir.",
    "Tableti sıvı azotla soğut, mıknatısı cımbızla bırak.",
    "YBCO, T_c = 92 K",
    "Sıvı azot (−196 °C) dondurur: gözlük, yalıtımlı eldiven, havalandırma şart.",
    ["superilet", "maglev"],
    (h) => {
      h.c(9, 5, "beyaz", 0, 2.5, 0)
      h.c(7.6, 0.4, "buhar", 0, 5.1, 0)
      h.c(3.6, 1.4, "siyah", 0, 5.6, 0)
      h.c(1.6, 1, "krom", 0, 9.4, 0)
      h.c(5, 16, "metal", 15, 8, -3)
      h.c(3, 2, "siyah", 15, 17, -3)
      h.k(
        [
          [6, 8, 6],
          [9, 6, 8],
          [12, 1, 9],
        ],
        0.25,
        "krom",
      )
    },
  )
  AL(
    "bulutoda",
    "Bulut odası",
    "mo",
    "Yüklü parçacıkların izini sis çizgileri olarak gösterir.",
    "Tabanı kuru buzla soğut, alkol buharı doldur, yandan aydınlat.",
    "Alfa, beta, müon izleri",
    "Kuru buzu eldivenle tut.",
    ["zirh", "rutherford"],
    (h) => {
      h.b(24, 3, 18, "siyah", 0, 1.5, 0)
      h.b(20, 9, 15, "cam", 0, 7.6, 0)
      h.b(19.6, 0.3, 14.6, "siyah", 0, 3.3, 0)
      for (let i = 0; i < 9; i++)
        h.b(4 + (i % 4) * 2.4, 0.12, 0.12, "beyaz", -6 + i * 1.5, 3.8, -5 + ((i * 37) % 10), 0, i * 0.8)
      h.b(3, 2, 14, "isik", -13, 6, 0)
    },
  )
  AL(
    "interfero",
    "Michelson interferometresi",
    "mo",
    "Işığın dalga boyunu ve çok küçük uzunlukları ölçer.",
    "Aynayı mikrometreyle ilerlet, geçen saçakları say: Δx = N·λ/2.",
    "≈0,1 µm",
    "Titreşime duyarlıdır, masaya dokunma.",
    ["young", "lazer", "gorelilik"],
    (h) => {
      h.b(32, 2, 24, "metal", 0, 1, 0)
      h.c(1.6, 9, "siyah", -13, 8, 2, 0, Math.PI / 2)
      h.b(5, 5, 0.6, "cam", 0, 8, 2, 0, Math.PI / 4)
      h.b(0.8, 6, 6, "ayna", 12, 8, 2)
      h.b(6, 6, 0.8, "ayna", 0, 8, -9)
      h.b(20, 0.12, 0.12, "isik", 2, 8, 2)
      h.b(0.12, 0.12, 18, "isik", 0, 8, 0)
      h.b(7, 7, 0.5, "beyaz", 0, 8, 10)
      h.t(1, 0.2, "kirmizi", 0, 8, 9.6)
      h.t(2.2, 0.2, "kirmizi", 0, 8, 9.6)
      for (const [x, z] of [
        [-13, 2],
        [0, 2],
        [12, 2],
        [0, -9],
        [0, 10],
      ])
        h.c(0.8, 5, "krom", x, 4, z)
    },
  )
  AL(
    "kursun",
    "Zırh ve soğurucu seti",
    "mo",
    "Kâğıt, alüminyum ve kurşunla ışıma türünü ayırt eder.",
    "Kaynakla sayaç arasına sırayla koy, sayımı kaydet.",
    "Al 0,5-5 mm, Pb 1-20 mm",
    "Kurşuna dokunduktan sonra elini yıka.",
    ["zirh", "doz"],
    (h) => {
      h.b(26, 3, 10, "ahsap", 0, 1.5, 0)
      ;["beyaz", "metal", "metal", "kursun", "kursun"].forEach((m, i) =>
        h.b(1 + i * 0.7, 10, 9, m, -10 + i * 5, 7, 0),
      )
    },
  )
  AL(
    "gozlukK",
    "Koruyucu gözlük, önlük ve eldiven",
    "mo",
    "Gözü ve cildi korur.",
    "Deney boyunca takılı kalır; başkası deney yaparken de.",
    "EN 166 gözlük",
    "Numaralı gözlük koruyucu yerine geçmez.",
    [],
    (h) => {
      h.t(3.4, 0.6, "mavi", -4, 5, 3)
      h.t(3.4, 0.6, "mavi", 4, 5, 3)
      h.c(3.2, 0.3, "cam", -4, 5, 3, Math.PI / 2)
      h.c(3.2, 0.3, "cam", 4, 5, 3, Math.PI / 2)
      h.b(2, 0.8, 0.8, "mavi", 0, 5.6, 3)
      for (const x of [-7.6, 7.6]) h.b(0.6, 0.8, 11, "mavi", x, 5.6, -2)
      h.b(9, 2, 12, "turuncu", 16, 1, 2)
      h.b(14, 4, 12, "beyaz", -17, 2, 2)
    },
  )
  AL(
    "yangin",
    "Yangın söndürücü ve acil kesme",
    "mo",
    "Yangını söndürür; acil düğme bütün masaların elektriğini keser.",
    "Pimi çek, hortumu alevin dibine tut, sık, süpür.",
    "CO₂: elektrikli cihazlar için",
    "CO₂ borusunu çıplak elle tutma, donar. Büyük yangında dışarı çık, 112’yi ara.",
    ["guvenlik"],
    (h) => {
      h.c(5, 28, "kirmizi", -6, 15, 0)
      h.s(5, "kirmizi", -6, 29, 0, 0.6)
      h.c(1.4, 4, "siyah", -6, 33, 0)
      h.b(8, 1.2, 2, "siyah", -4, 35.6, 0)
      h.k(
        [
          [-6, 33, 1],
          [0, 30, 5],
          [0, 14, 6],
        ],
        0.9,
        "siyah",
      )
      h.c(0.9, 8, "siyah", 0, 9, 6, 0, 0, 1)
      h.b(9, 9, 4, "sari", 11, 12, 0)
      h.c(3, 2.4, "kirmizi", 11, 12, 3, Math.PI / 2)
      h.b(3, 8, 3, "metal", 11, 4, 0)
    },
  )
  AL(
    "ilkyardim",
    "İlk yardım çantası ve göz duşu",
    "mo",
    "Küçük kazalarda ilk müdahaleyi sağlar.",
    "Göze bir şey sıçrarsa en az 15 dakika bol suyla yıka, öğretmene haber ver.",
    "Duvarda, ulaşılır yerde",
    "Yanığa buz ve diş macunu sürme; serin akan su tut.",
    [],
    (h) => {
      h.b(20, 14, 9, "kirmizi", -5, 7, 0)
      h.b(8, 2.4, 0.3, "beyaz", -5, 7, 4.6)
      h.b(2.4, 8, 0.3, "beyaz", -5, 7, 4.6)
      h.b(6, 1, 1.6, "siyah", -5, 15, 0)
      h.c(6, 2, "yesil", 13, 11, 0, 0, 0, 7)
      h.c(1, 10, "metal", 13, 5, 0)
      for (const x of [11, 15]) h.c(0.7, 3, "krom", x, 13, 0)
    },
  )
}

export { BOLUM, ARAC }
