import {
  BB,
  BL,
  BR,
  BT,
  C,
  E,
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
  abs,
  alfa,
  atan2,
  ayar,
  cetvel,
  clamp,
  cos,
  cubuk,
  deg,
  dondur,
  dunya,
  esle,
  exp,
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
  ok,
  olcT,
  plot,
  rad,
  rg,
  rnd,
  round,
  ser,
  sin,
  sqrt,
  tan,
  top_,
  tutamak,
  ust,
  yapT,
  zaman,
} from "./engine.js"

// 9. sınıf (Türkiye Yüzyılı Maarif Modeli)
// tah ve an sorularında doğru seçenek her zaman ilk yazılır; ekranda karıştırılır.
{
  let g = 9,
    u = "Fizik bilimi ve kariyer keşfi"
  esle(
    "dallar",
    {
      g,
      u,
      k: "FİZ.9.1.1, 9.1.2",
      ad: "Fizik şehri: alt dallar",
      bag: "Şehirde sekiz araştırma binası var ve hepsinin ışığı sönük. Belediyeye gelen her sorun, fiziğin bir alt dalının uzmanlığını istiyor. Doğru binaya yönlendirdiğin her vakada bir binanın ışığı yanacak.",
      soru: "Bir problemin hangi alt dalın konusu olduğuna neye bakarak karar veririz?",
      tah: [
        "Bir mühendis, köprünün rüzgârda neden sallandığını inceliyor. Hangi alt dala başvurur?",
        ["Mekanik", "Optik", "Atom fiziği", "Nükleer fizik"],
        "Kuvvet, hareket ve denge mekaniğin konusudur.",
      ],
      son: "Alt dallar olayın türüne göre ayrılır: kuvvet ve hareket mekaniğe, ısı termodinamiğe, ışık optiğe, yük ve mıknatıs elektromanyetizmaya, kristal yapı katıhâle girer. Gerçek sorunların çoğu birden fazla dalı birlikte ister.",
      fm: "Olay → temel kavram → alt dal",
      an: [
        [
          "Güneş paneli tasarlayan bir ekip ışığı, yarı iletken kristali ve ısınmayı birlikte inceliyor. Bu durum neyi gösterir?",
          [
            "Bir teknoloji çoğu kez birden fazla alt dalın bilgisini birleştirir",
            "Panel yalnızca optiğin konusudur",
            "Alt dallar arasında ilişki yoktur",
            "Isınma fiziğin konusu değildir",
          ],
          "Işık optikte, kristal katıhâl fiziğinde, ısınma termodinamikte incelenir.",
        ],
        [
          "Fiziğin biyolojiyle ortak çalıştığı alana en uygun örnek hangisidir?",
          [
            "Kasların ve kemiklerin kaldıraç gibi modellenmesi",
            "Asit-baz titrasyonu",
            "Harita ölçeği hesaplama",
            "Bitkilerin sınıflandırılması",
          ],
          "Biyofizik, canlı sistemleri fizik yasalarıyla inceler.",
        ],
      ],
      gun: "Bir akıllı telefonda dokunmatik ekran (elektromanyetizma), kamera (optik), işlemci (katıhâl) ve soğutma (termodinamik) bir aradadır.",
    },
    [
      "Mekanik",
      "Termodinamik",
      "Optik",
      "Elektro-|manyetizma",
      "Katıhâl|fiziği",
      "Atom|fiziği",
      "Nükleer|fizik",
      "Yüksek enerji|ve plazma",
    ],
    [
      [
        "Yeni yaya köprüsü kalabalıkta salınıyor. Kuvvetleri ve titreşimi kim inceler?",
        0,
        "Mekanik: kuvvet, hareket ve denge.",
      ],
      [
        "Gözlükçü, daha ince ama aynı güçte bir cam istiyor. Işığın kırılmasını kim hesaplar?",
        2,
        "Optik: ışığın davranışı.",
      ],
      [
        "Apartmanın ısı kaybı çok yüksek. Isı aktarımını kim çözümler?",
        1,
        "Termodinamik: ısı, sıcaklık, enerji aktarımı.",
      ],
      [
        "Elektrikli tramvay fren yaparken enerjiyi geri kazanmak istiyor. Bobin ve mıknatısları kim tasarlar?",
        3,
        "Elektromanyetizma: yük, akım, manyetik alan.",
      ],
      [
        "İşlemci üreticisi, silisyum kristalinin iletkenliğini ayarlamak istiyor.",
        4,
        "Katıhâl fiziği: kristal yapı ve yarı iletkenler.",
      ],
      [
        "Müzedeki tablonun boyasındaki elementler, elektronların yaydığı ışıkla belirlenecek.",
        5,
        "Atom fiziği: elektron düzeyleri ve ışıma.",
      ],
      [
        "Hastane, tümörü görüntülemek için kısa ömürlü bir radyoaktif izotop istiyor.",
        6,
        "Nükleer fizik: çekirdek ve radyoaktivite.",
      ],
      [
        "Hızlandırıcıda çarpıştırılan protonlardan çıkan yeni parçacıklar incelenecek.",
        7,
        "Yüksek enerji fiziği: temel parçacıklar.",
      ],
    ],
  )

  esle(
    "kasif",
    {
      g,
      u,
      k: "FİZ.9.1.3, 9.1.4",
      ad: "Kâşifler ve kurumlar",
      bag: "Bir bilim müzesinin gece bekçisisin. Salonların adları duruyor ama açıklama kartları karışmış. Kartı oku ve ait olduğu salona bırak. Bazı kartlar bilime yön verenleri, bazıları da bugün fizikçilerin çalıştığı kurumları anlatıyor.",
      soru: "Bir bilim insanının çalışma yöntemi, ulaştığı sonucu nasıl etkiler?",
      tah: [
        "İbnü’l-Heysem, görmenin nasıl gerçekleştiğini hangi yolla araştırdı?",
        [
          "Karanlık oda deneyleriyle",
          "Yalnızca eski kitapları okuyarak",
          "Bilgisayar benzetimiyle",
          "Rüya yorumlarıyla",
        ],
        "Işığın cisimden göze geldiğini deneyle göstermesi, onu bilimsel yöntemin öncülerinden yapar.",
      ],
      son: "Farklı çağlardaki bu insanların ortak yönü merak, sabırlı ölçüm ve iddiayı sınamaktır. Bugün aynı işi ulusal ve uluslararası araştırma merkezlerindeki ekipler sürdürüyor.",
      fm: "Merak → gözlem → deney → model",
      an: [
        [
          "Marie Curie tonlarca cevheri işleyip gramın küçük bir bölümü kadar radyum elde etti. Bu süreç en çok hangi bilimsel eğilimi gösterir?",
          ["Sabırlı ve sistemli çalışma", "Şansa güvenme", "Otoriteye uyma", "Sonucu önceden varsayma"],
          "Uzun ve tekrarlı ayırma işlemleri azim ve titizlik ister.",
        ],
        [
          "CERN’deki deneylerde onlarca ülkeden araştırmacı birlikte çalışır. Bunun bilime en önemli katkısı nedir?",
          [
            "Büyük altyapı ve bilginin paylaşılması, sonuçların birçok ekipçe sınanması",
            "Yarışın ortadan kalkması",
            "Deneylere gerek kalmaması",
            "Tek bir görüşün kabul edilmesi",
          ],
          "Paylaşım ve bağımsız denetim, sonuçların güvenilirliğini artırır.",
        ],
      ],
      gun: "Tıbbi görüntüleme, yenilenebilir enerji, savunma, uzay, yarı iletken ve veri bilimi fizik mezunlarının çalıştığı alanlardandır.",
    },
    ["İbnü’l-Heysem", "Cezerî", "Isaac Newton", "Marie Curie", "CERN", "TÜBİTAK", "TENMAK", "Türkiye Uzay|Ajansı"],
    [
      [
        "Görmenin, cisimden göze gelen ışıkla olduğunu karanlık oda deneyleriyle gösterdi.",
        0,
        "İbnü’l-Heysem: optik ve deneysel yöntem.",
      ],
      [
        "Su saatleri ve otomatlar tasarladı, mekanizmaları ayrıntılı çizimlerle anlattı.",
        1,
        "Cezerî: mekanik ve otomasyon.",
      ],
      [
        "Elmanın düşmesini ve Ay’ın yörüngesini aynı yasayla açıkladı.",
        2,
        "Newton: evrensel kütle çekim ve hareket yasaları.",
      ],
      ["Polonyum ve radyumu buldu, iki ayrı alanda Nobel Ödülü aldı.", 3, "Marie Curie: radyoaktivite."],
      ["Cenevre yakınında, yer altındaki dev halkada protonları çarpıştıran merkez.", 4, "CERN: parçacık fiziği."],
      [
        "Türkiye’de araştırma projelerini destekleyen, enstitüleri ve öğrenci yarışmaları olan kurum.",
        5,
        "TÜBİTAK: bilimsel ve teknolojik araştırma.",
      ],
      [
        "Nükleer, enerji ve maden alanlarında araştırma yapan ulusal kurum.",
        6,
        "TENMAK: enerji, nükleer ve maden araştırmaları.",
      ],
      ["Türkiye’nin Millî Uzay Programı’nı yürüten kurum.", 7, "TUA: uzay çalışmaları."],
    ],
  )

  u = "Kuvvet ve hareket"
  const MET = {
    al: ["Alüminyum", 2.7, "#b9c4d8"],
    fe: ["Demir", 7.87, "#7c86a0"],
    cu: ["Bakır", 8.96, "#d0763a"],
    au: ["Altın", 19.3, "#f0b92e"],
    ag: ["Gümüş", 10.5, "#d8deea"],
  }
  SIM("olcum", {
    g,
    u,
    k: "FİZ.9.2.1",
    ad: "Kuyumcunun terazisi",
    bg: "lab",
    bag: "Bir kuyumcuya parlak küpler getiriliyor. Kuyumcu, küpü kesmeden hangi metalden yapıldığını anlamak zorunda. Elinde yalnızca bir terazi ve bir cetvel var.",
    soru: "Kütle ve uzunluk gibi temel nicelikleri ölçerek maddeyi ele veren türetilmiş bir niceliğe nasıl ulaşırız?",
    tah: [
      "Aynı metalden küpün kenarını iki katına çıkarırsan kütlesi kaç katına çıkar?",
      ["8 katına", "2 katına", "4 katına", "6 katına"],
      "Hacim kenarın küpüyle artar: 2×2×2 = 8.",
    ],
    v: () => ({ mt: "cu", a: 3 }),
    ui: [
      ["c", "mt", "Metal", Object.entries(MET).map(([k, v]) => [k, v[0]])],
      ["s", "a", "Kenar uzunluğu", 1, 6, 0.5, "cm"],
    ],
    ol: {
      a: ["Kenar", "cm", (s) => s.a],
      V: ["Hacim", "cm³", (s) => s.a ** 3],
      m: ["Kütle", "g", (s) => MET[s.mt][1] * s.a ** 3],
      d: ["Kütle / hacim", "g/cm³", (s) => MET[s.mt][1]],
    },
    gz: "d",
    gr: ["V", "m"],
    draw(s) {
      const p = s.a * 28,
        x = 270,
        c = MET[s.mt][2],
        y = 358
      R(x - 120, GY - 34, 240, 34, "#3a4570", 8)
      R(x - 108, y, 216, 10, "#dfe6f7", 4)
      R(x - 10, y + 10, 20, 30, "#8a94b3")
      const D = p * 0.3
      golge(x, y + 2, p * 0.8)
      Pg(
        [
          [x - p / 2, y - p],
          [x - p / 2 + D, y - p - D * 0.6],
          [x + p / 2 + D, y - p - D * 0.6],
          [x + p / 2, y - p],
        ],
        mix(c, "#ffffff", 0.5),
      )
      Pg(
        [
          [x + p / 2, y - p],
          [x + p / 2 + D, y - p - D * 0.6],
          [x + p / 2 + D, y - D * 0.6],
          [x + p / 2, y],
        ],
        mix(c, "#000022", 0.35),
      )
      R(x - p / 2, y - p, p, p, gr(x - p / 2, y - p, x + p / 2, y, mix(c, "#ffffff", 0.35), c))
      R(x - 60, GY - 28, 120, 22, "#d8f2c9", 4)
      T(N(MET[s.mt][1] * s.a ** 3, 1) + " g", x, GY - 16, { a: "center", s: 18, b: 1 })
      cetvel(x - p / 2, y - p - 60 - D * 0.6, 168 * 1, 0, 6, 30, 0, "cm")
      L(
        [
          [x - p / 2, y - p - D * 0.6 - 34],
          [x - p / 2, y - p],
        ],
        K.kir,
        2,
        [5, 4],
      )
      L(
        [
          [x + p / 2, y - p - D * 0.6 - 34],
          [x + p / 2, y - p],
        ],
        K.kir,
        2,
        [5, 4],
      )
      R(540, 130, 310, 220, "#fff", 12)
      T("Temel nicelikler", 560, 158, { b: 1, c: K.mav, s: 18 })
      T("uzunluk: " + N(s.a, 1) + " cm", 560, 186)
      T("kütle: " + N(MET[s.mt][1] * s.a ** 3, 1) + " g", 560, 212)
      T("Türetilmiş nicelikler", 560, 254, { b: 1, c: K.kir, s: 18 })
      T("hacim: a·a·a = " + N(s.a ** 3, 1) + " cm³", 560, 282)
      T("öz kütle: kütle / hacim", 560, 308)
      T("Kenarı değiştir, oranı izle.", 560, 334, { s: 14, c: K.gri })
    },
    gor: [
      olcT("Aynı metal için üç farklı kenarda ölçüm kaydet.", "a", [2, 3, 4]),
      yapT("Veri sekmesinde “Kütle / hacim” sütununa bak: değişiyor mu? Şimdi altına geç.", (s) => s.mt == "au", {
        mt: "au",
      }),
      yapT(
        "Kütlesi 500 g’ı aşan ama kenarı 4 cm’yi geçmeyen bir küp bul.",
        (s) => MET[s.mt][1] * s.a ** 3 > 500 && s.a <= 4,
        { mt: "au", a: 3 },
      ),
    ],
    son: "Aynı maddede kütle ve hacim birlikte değişir ama oranları sabit kalır. Kütle-hacim grafiğinin eğimi öz kütledir. Kütle ve uzunluk temel, hacim ve öz kütle türetilmiş niceliktir.",
    fm: "d = m / V",
    an: [
      [
        "Kütle-hacim grafiğinde K maddesinin doğrusu L’ninkinden daha dik. Buna göre hangisi kesin doğrudur?",
        [
          "K’nin öz kütlesi L’ninkinden büyüktür",
          "K’nin kütlesi her zaman daha büyüktür",
          "L’nin hacmi daha küçüktür",
          "K altındır",
        ],
        "Eğim öz kütleyi verir. Kütle ise ne kadar madde alındığına bağlıdır.",
      ],
      [
        "Hangisi temel niceliklerden türetilmemiştir?",
        ["Elektrik akımı", "Kuvvet", "Hız", "Basınç"],
        "Akım SI’daki yedi temel nicelikten biridir (amper).",
      ],
    ],
    gun: "Öz kütle testi, sahte altını ayırmanın en eski yollarından biridir.",
  })

  SIM("vektor", {
    g,
    u,
    k: "FİZ.9.2.2, 9.2.3, 9.2.4",
    ad: "Boğazda rota: vektörler",
    bg: "su",
    bag: "Üsküdar’dan karşıya geçen bir motor kaptanı, burnunu iskeleye çeviriyor ama akıntı tekneyi yana sürüklüyor. Teknenin gerçek yolu, motorun ve akıntının vektörlerinin toplamıdır.",
    soru: "İki vektörün büyüklüğü sabitken toplamları neye göre değişir?",
    tah: [
      "Büyüklükleri 3 ve 4 birim olan iki vektörün toplamı kaç birim olabilir?",
      ["1 ile 7 arasında herhangi bir değer", "Yalnızca 7", "Yalnızca 5", "7’den büyük"],
      "Zıt yönlüyken 1, aynı yönlüyken 7, dikken 5 olur.",
    ],
    v: () => ({ A: [4, 0], B: [2, 3], k: 1, y: "u" }),
    ui: [
      [
        "c",
        "y",
        "Yöntem",
        [
          ["u", "Uç uca"],
          ["p", "Paralelkenar"],
          ["b", "Bileşenler"],
        ],
      ],
      ["s", "k", "A vektörünün çarpanı", -2, 2, 0.5, ""],
    ],
    ol: {
      A: ["|k·A|", "br", (s) => abs(s.k) * hypot(...s.A)],
      B: ["|B|", "br", (s) => hypot(...s.B)],
      a: ["Aralarındaki açı", "°", (s) => vaci(s), 0],
      Rx: ["Rₓ", "br", (s) => s.k * s.A[0] + s.B[0]],
      Ry: ["R_y", "br", (s) => s.k * s.A[1] + s.B[1]],
      R: ["|R| toplam", "br", (s) => hypot(s.k * s.A[0] + s.B[0], s.k * s.A[1] + s.B[1])],
    },
    gr: ["a", "R"],
    draw(s) {
      const q = 44,
        ox = 450,
        oy = 290
      X.globalAlpha = 0.25
      for (let i = -11; i <= 11; i++)
        L(
          [
            [ox + i * q, BT],
            [ox + i * q, BB],
          ],
          "#fff",
          1,
        )
      for (let i = -8; i <= 8; i++)
        L(
          [
            [BL, oy + i * q],
            [BR, oy + i * q],
          ],
          "#fff",
          1,
        )
      X.globalAlpha = 1
      const p = (v) => [ox + v[0] * q, oy - v[1] * q],
        A = s.A.map((v) => v * s.k),
        B = s.B,
        S = [A[0] + B[0], A[1] + B[1]],
        o = [ox, oy]
      if (s.y == "u") {
        ok(...p(A), ...p(S), "#6fffb0", 6)
        L([o, p(B)], "#6fffb0", 2, [5, 6])
      }
      if (s.y == "p") {
        L([p(A), p(S), p(B)], "#fff", 2, [7, 6])
        ok(...o, ...p(B), "#6fffb0", 6)
      }
      if (s.y == "b") {
        ok(...o, ...p(B), "#6fffb0", 6)
        ok(...o, ...p([S[0], 0]), "#ffb7cc", 4, "Rₓ " + N(S[0], 1))
        ok(...o, ...p([0, S[1]]), "#ffb7cc", 4, "R_y " + N(S[1], 1))
        L([p([S[0], 0]), p(S), p([0, S[1]])], "#ffb7cc", 2, [4, 5])
      }
      ok(...o, ...p(A), "#ffd24a", 6)
      ok(...o, ...p(S), "#ff5a3c", 9)
      const b = p(S)
      dondur(ox, oy, -atan2(S[1], S[0]), () => {
        Pg(
          [
            [-26, -13],
            [12, -13],
            [32, 0],
            [12, 13],
            [-26, 13],
          ],
          "#fff",
        )
        R(-16, -8, 18, 16, K.mav, 3)
      })
      E(s.k == 1 ? "A motor" : N(s.k, 1) + "·A", (ox + p(A)[0]) / 2, (oy + p(A)[1]) / 2 - 20, "#ffd24a")
      E(
        "B akıntı",
        p(s.y == "u" ? [A[0] + B[0] / 2, A[1] + B[1] / 2] : [B[0] / 2, B[1] / 2])[0] + 46,
        p(s.y == "u" ? [A[0] + B[0] / 2, A[1] + B[1] / 2] : [B[0] / 2, B[1] / 2])[1],
        "#6fffb0",
      )
      E("R = " + N(hypot(...S), 1), b[0], b[1] - 24, "#ff5a3c", "#fff")
      tutamak(...p(s.A))
      tutamak(...p(s.B))
      T("Halkaları sürükle: vektörlerin uçlarını istediğin yere taşı.", BL + 20, BB - 20, { s: 15 })
    },
    drag(s, x, y, f) {
      const q = 44,
        m = [(x - 450) / q, (290 - y) / q]
      if (f == "d") {
        const d = (v) => hypot(v[0] - m[0], v[1] - m[1])
        s.tt = d(s.A) < d(s.B) ? "A" : "B"
        if (min(d(s.A), d(s.B)) > 1.2) s.tt = null
      }
      if (s.tt && f != "u") s[s.tt] = [clamp(round(m[0] * 2) / 2, -8, 8), clamp(round(m[1] * 2) / 2, -5, 5)]
    },
    gor: [
      [
        "İki vektörü birbirine dik yap ve R’yi oku.",
        (s) => abs(vaci(s) - 90) < 1 && hypot(...s.A) > 1 && hypot(...s.B) > 1,
        (s) => {
          s.A = [4, 0]
          s.B = [0, 3]
        },
      ],
      [
        "Teknenin hiç ilerlemediği durumu kur: toplam sıfır olsun.",
        (s) => hypot(s.k * s.A[0] + s.B[0], s.k * s.A[1] + s.B[1]) < 0.1 && hypot(...s.A) > 1,
        (s) => {
          s.k = 1
          s.A = [4, 2]
          s.B = [-4, -2]
        },
      ],
      [
        "Meydan okuma: R tam 5 birim olsun ama vektörler dik olmasın.",
        (s) =>
          abs(hypot(s.k * s.A[0] + s.B[0], s.k * s.A[1] + s.B[1]) - 5) < 0.06 &&
          abs(vaci(s) - 90) > 8 &&
          hypot(...s.B) > 1,
        (s) => {
          s.k = 1
          s.A = [2, 0]
          s.B = [1, 4]
        },
      ],
    ],
    son: "Toplam vektör hem büyüklüklere hem yöne bağlıdır. Aradaki açı büyüdükçe toplam küçülür. Eşit büyüklükte ve zıt yönlü iki vektörün toplamı sıfırdır. Uç uca ve paralelkenar yöntemleri aynı sonucu verir.",
    fm: "R = A + B,  R² = Rₓ² + R_y²",
    an: [
      [
        "Büyüklüğü 6 N ve 8 N olan iki kuvvetin bileşkesi 10 N ölçülüyor. Açı büyütülürse bileşke nasıl değişir?",
        ["10 N’dan küçük olur", "10 N’dan büyük olur", "Değişmez", "Önce büyür, sonra küçülür"],
        "10 N, dik durumdur (6-8-10). Açı 90°yi geçince bileşke küçülür.",
      ],
      [
        "Hangisi vektörel büyüklüktür?",
        ["Yer değiştirme", "Kütle", "Süre", "Sıcaklık"],
        "Yer değiştirmenin hem büyüklüğü hem yönü vardır.",
      ],
    ],
    gun: "Yan rüzgârda inen uçağın burnunu rüzgâra doğru çevirmesi aynı vektör hesabına dayanır.",
  })

  SIM("temelkuv", {
    g,
    u,
    k: "FİZ.9.2.5",
    ad: "Kuarktan galaksiye: dört kuvvet",
    bg: "uzay",
    bag: "Elinde evreni büyütüp küçülten bir mercek var. Protonun içinden galaksilere kadar yolculuk ederken her ölçekte evreni ayakta tutan kuvvetin değiştiğini göreceksin.",
    soru: "En zayıf kuvvet olan kütle çekimi, neden galaksilerde söz sahibidir?",
    tah: [
      "Doğadaki en zayıf temel kuvvet hangisidir?",
      ["Kütle çekim kuvveti", "Zayıf nükleer kuvvet", "Elektromanyetik kuvvet", "Güçlü nükleer kuvvet"],
      "Adı “zayıf” olan bile kütle çekiminden çok daha şiddetlidir.",
    ],
    v: () => ({ e: 0 }),
    ui: [["s", "e", "Ölçek: 10’un kuvveti (metre)", -18, 21, 1, ""]],
    ol: { e: ["Ölçeğin üssü", "", (s) => s.e, 0] },
    draw(s) {
      const O = [
          [-18, "Kuark ölçeği"],
          [-15, "Proton ve nötron"],
          [-10, "Atom"],
          [-6, "Hücre içi yapılar"],
          [0, "İnsan"],
          [7, "Dünya"],
          [13, "Güneş Sistemi"],
          [21, "Samanyolu"],
        ],
        e = s.e
      const cx = 290,
        cy = 250
      X.save()
      X.beginPath()
      X.arc(cx, cy, 205, 0, TAU)
      X.clip()
      R(cx - 205, cy - 205, 410, 410, "#0a1036")
      for (const [q] of O) {
        const r = 150 * 10 ** ((q - e) * 0.45)
        if (r < 2 || r > 900) continue
        X.globalAlpha = clamp(1.3 - abs(q - e) / 4, 0, 1)
        if (q == -18) {
          for (let i = 0; i < 3; i++)
            top_(
              cx + cos(i * 2.1 + zaman) * r * 0.5,
              cy + sin(i * 2.1 + zaman) * r * 0.5,
              r * 0.24,
              [K.kir, K.yes, K.mav][i],
            )
        } else if (q == -15) {
          for (let i = 0; i < 7; i++) {
            const a = (i * TAU) / 6
            top_(
              i == 6 ? cx : cx + cos(a) * r * 0.55,
              i == 6 ? cy : cy + sin(a) * r * 0.55,
              r * 0.32,
              i % 2 ? K.kir : "#8fa0d8",
            )
          }
        } else if (q == -10) {
          for (let i = 0; i < 3; i++) {
            X.strokeStyle = "#8fb0ff"
            X.lineWidth = 2
            X.beginPath()
            X.ellipse(cx, cy, r, r * 0.35, (i * PI) / 3, 0, TAU)
            X.stroke()
            const a = zaman * 3 + i * 2,
              c = cos(a) * r,
              d = sin(a) * r * 0.35
            C(
              cx + c * cos((i * PI) / 3) - d * sin((i * PI) / 3),
              cy + c * sin((i * PI) / 3) + d * cos((i * PI) / 3),
              6,
              K.ac,
            )
          }
          top_(cx, cy, r * 0.08 + 3, K.kir)
        } else if (q == -6) {
          for (let i = 0; i < 14; i++) {
            const a = zaman * 0.6 + i * 0.5
            C(cx - r + (i * r) / 6.5, cy + sin(a) * r * 0.4, r * 0.05, K.pem)
            C(cx - r + (i * r) / 6.5, cy - sin(a) * r * 0.4, r * 0.05, K.ac)
            L(
              [
                [cx - r + (i * r) / 6.5, cy + sin(a) * r * 0.4],
                [cx - r + (i * r) / 6.5, cy - sin(a) * r * 0.4],
              ],
              "#ffffff66",
              2,
            )
          }
        } else if (q == 0) insan(cx, cy + r * 0.8, r * 1.7, K.kir)
        else if (q == 7) dunya(cx, cy, r * 0.9)
        else if (q == 13) {
          C(cx, cy, r * 0.5, rg(cx, cy, r * 0.5, "#ffe27a", "#ffb02e00"))
          for (let i = 1; i < 6; i++) {
            C(cx, cy, (r * i) / 5, null, "#ffffff44", 1)
            top_(
              cx + (cos(zaman / i + i) * r * i) / 5,
              cy + (sin(zaman / i + i) * r * i) / 5,
              3 + i,
              [K.kir, K.ac, K.tur, K.yes, K.sar][i - 1],
            )
          }
        } else {
          dondur(cx, cy, zaman * 0.1, () => {
            for (let i = 0; i < 260; i++) {
              const t = (i / 260) * TAU * 1.6,
                b = (i % 2) * PI,
                d = (r * t) / 10
              C(
                cos(t + b) * d + sin(i * 9) * r * 0.05,
                sin(t + b) * d * 0.55 + cos(i * 7) * r * 0.04,
                1.6,
                i % 5 ? "#cfdcff" : "#ffd97a",
              )
            }
            C(0, 0, r * 0.2, rg(0, 0, r * 0.2, "#fff2c0", "#ffd97a00"))
          })
        }
      }
      X.globalAlpha = 1
      X.restore()
      C(cx, cy, 205, null, "#fff", 7)
      const yk = O.reduce((a, b) => (abs(b[0] - e) < abs(a[0] - e) ? b : a))
      E("10" + ust(e) + " m · " + yk[1], cx, cy + 228)
      const F = [
        ["Güçlü nükleer", 38, e <= -14, K.kir, "menzil ~10⁻¹⁵ m"],
        ["Elektromanyetik", 36, 1, K.sar, "menzil sonsuz"],
        ["Zayıf nükleer", 32, e <= -17, K.yes, "menzil ~10⁻¹⁸ m"],
        ["Kütle çekim", 2, 1, K.ac, "menzil sonsuz"],
      ]
      const bs = e <= -14 ? 0 : e <= 5 ? 1 : 3
      T("Bağıl şiddet (logaritmik)", 540, 56, { b: 1, s: 18 })
      F.forEach(([a, b, on, c, m], i) => {
        const y = 86 + i * 96
        X.globalAlpha = on ? 1 : 0.28
        T(a + (on ? "" : " (bu ölçekte etkisiz)"), 540, y, { s: 17, b: 1 })
        R(540, y + 14, 320, 26, "#ffffff22", 5)
        R(540, y + 14, (320 * b) / 38, 26, c, 5)
        T(m, 540, y + 54, { s: 14 })
        X.globalAlpha = 1
        if (i == bs) E("baskın", 820, y - 2, "#fff", K.kir, 14)
      })
    },
    gor: [
      yapT("Atom çekirdeğinin içine in (10⁻¹⁵ m).", (s) => s.e == -15, { e: -15 }),
      yapT("Atom ölçeğine çık: hangi kuvvet baskın?", (s) => s.e == -10, { e: -10 }),
      yapT("Galaksi ölçeğine ulaş.", (s) => s.e == 21, { e: 21 }),
    ],
    son: "Güçlü ve zayıf nükleer kuvvetlerin menzili çekirdek boyutundadır. Elektromanyetik kuvvet uzun menzillidir ama büyük cisimlerde artı ve eksi yükler birbirini götürür. Kütle çekimi yalnızca çeker ve birikir; bu yüzden büyük ölçekte o kazanır.",
    fm: "Güçlü > elektromanyetik > zayıf > kütle çekim",
    an: [
      [
        "Çekirdekte protonlar birbirini iter, yine de çekirdek dağılmaz. En iyi açıklama hangisidir?",
        [
          "Çok kısa mesafede güçlü nükleer kuvvet elektriksel itmeden baskındır",
          "Kütle çekimi protonları bir arada tutar",
          "Protonların yükü çekirdekte kaybolur",
          "Elektronlar çekirdeği dışarıdan sıkıştırır",
        ],
        "Güçlü kuvvet elektromanyetik kuvvetten yaklaşık 100 kat şiddetlidir ama menzili çok kısadır.",
      ],
      [
        "Masaya koyduğun kitabın masanın içinden geçmemesi temelde hangi kuvvetten kaynaklanır?",
        ["Elektromanyetik", "Kütle çekim", "Güçlü nükleer", "Zayıf nükleer"],
        "Temas kuvvetleri, atomların elektronları arasındaki elektromanyetik etkileşimdir.",
      ],
    ],
    gun: "Sürtünme, esneklik ve yapışma gibi günlük kuvvetlerin neredeyse tamamı elektromanyetik kökenlidir.",
  })

  SIM("konum", {
    g,
    u,
    k: "FİZ.9.2.6",
    ad: "Yürüyen grafik",
    bg: "yol",
    bag: "Akıllı saatin sana iki farklı sayı gösteriyor: attığın toplam yol ve başlangıçtan ne kadar uzaklaştığın. Kurye Elif ileri geri yürürken bu iki sayının neden farklı olduğunu grafikten okuyacaksın.",
    soru: "Alınan yol ile yer değiştirme ne zaman eşit, ne zaman farklı olur?",
    tah: [
      "Elif 30 m doğuya, sonra 30 m batıya yürüdü. Yer değiştirmesi kaç metredir?",
      ["0", "60", "30", "15"],
      "Başladığı yere döndü: yol 60 m, yer değiştirme sıfır.",
    ],
    v: () => ({ x: 0, v: 2, t: 0, y: 0, h: [[0, 0, 0]] }),
    ui: [["s", "v", "Hız (sağa +, sola −)", -4, 4, 1, "m/s"]],
    ol: {
      t: ["Süre", "s", (s) => s.t],
      x: ["Yer değiştirme", "m", (s) => s.x],
      y: ["Alınan yol", "m", (s) => s.y],
      ov: ["Ortalama hız", "m/s", (s) => (s.t ? s.x / s.t : 0)],
      os: ["Ortalama sürat", "m/s", (s) => (s.t ? s.y / s.t : 0)],
    },
    gr: ["t", "x"],
    step(s, dt) {
      if (s.t >= 40) return
      const v = (s.x >= 25 && s.v > 0) || (s.x <= -25 && s.v < 0) ? 0 : s.v
      s.x = clamp(s.x + v * dt, -25, 25)
      s.y += abs(v) * dt
      s.t += dt
      s.w = (s.w || 0) + v * dt * 3
      iz(s, s.t, s.x, s.y)
    },
    draw(s) {
      const q = (x) => 450 + x * 16
      for (let i = -25; i <= 25; i += 5) {
        L(
          [
            [q(i), GY],
            [q(i), GY + 14],
          ],
          "#fff",
          3,
        )
        T(i + (i == 25 ? " m" : ""), q(i), GY + 28, { a: "center", c: "#fff", s: 14 })
      }
      L(
        [
          [q(0), GY - 4],
          [q(0), GY - 70],
        ],
        K.ink,
        3,
      )
      Pg(
        [
          [q(0), GY - 70],
          [q(0) + 32, GY - 60],
          [q(0), GY - 50],
        ],
        K.kir,
      )
      insan(q(s.x), GY + 4, 92, K.kir, { w: s.v ? (s.w || 0) + 0.01 : 0, y: s.v < 0 ? -1 : 1 })
      if (abs(s.x) > 0.5) ok(q(0), GY - 106, q(s.x), GY - 106, K.mav, 6)
      E("yer değiştirme " + N(s.x, 1) + " m", q(s.x / 2), GY - 130)
      plot(40, 24, 400, 200, [ser(s, 1, K.mav, "konum"), ser(s, 2, K.kir, "alınan yol")], {
        xl: "süre (s)",
        yl: "m",
        x1: max(10, s.t),
      })
      E("Hız sürgüsünü yürürken değiştir", 670, 60, "#ffd24a")
    },
    gor: [
      yapT("Elif’i 10 m doğuya götür.", (s) => s.x >= 10, { v: 4 }, 3),
      yapT(
        "Yön değiştir: başlangıca geri dönsün, ama alınan yol 20 m’yi geçsin.",
        (s) => abs(s.x) < 1 && s.y > 20,
        { v: -4 },
        1,
      ).with(2, (s) => {
        ayar("v", s.x > 0 ? -4 : 4)
        for (let i = 0; i < 2000 && !(abs(s.x) < 0.5 && s.y > 20); i++) SID.konum.step(s, 0.01)
      }),
      [
        "Meydan okuma: ortalama hız negatif, ortalama sürat 2 m/s’den büyük olsun.",
        (s) => s.t > 4 && s.x / s.t < -0.05 && s.y / s.t > 2,
        (s) => {
          s.v = -4
          kos(5)
        },
      ],
    ],
    son: "Yol, izlenen toplam uzunluktur ve hiç azalmaz. Yer değiştirme son konum ile ilk konum arasındaki farktır; yönlüdür, sıfır ya da negatif olabilir. İkisi yalnızca yön değiştirmeden yapılan hareketin yer değiştirme büyüklüğünde eşitlenir.",
    fm: "Δx = x_son − x_ilk,  hız = Δx / Δt",
    an: [
      [
        "Konum-zaman grafiği önce yükselen, sonra yatay, sonra alçalan bir çizgi. Yatay bölüm neyi anlatır?",
        ["Cisim duruyor", "Cisim sabit hızla gidiyor", "Cisim başa dönüyor", "Cisim yavaşlıyor"],
        "Zaman geçerken konum değişmiyorsa cisim durmaktadır.",
      ],
      [
        "400 m’lik pistte bir tam tur atan koşucu için hangisi doğrudur?",
        [
          "Ortalama hızı sıfır, ortalama sürati sıfırdan farklıdır",
          "İkisi de sıfırdır",
          "İkisi de eşittir",
          "Yer değiştirmesi 400 m’dir",
        ],
        "Başladığı noktaya döndüğü için yer değiştirme sıfırdır, yol 400 m’dir.",
      ],
    ],
    gun: "Navigasyonun “kuş uçuşu” uzaklığı yer değiştirmeyi, yol mesafesi alınan yolu gösterir.",
  })

  SIM("hareketturu", {
    g,
    u,
    k: "FİZ.9.2.7",
    ad: "Lunapark: hareket türleri",
    bg: "gecekir",
    bag: "Lunaparkta her aletin üstüne parlayan iki işaret yapıştırdın. İşaretlerin havada çizdiği izlere bakarak hareketi sınıflandıracaksın.",
    soru: "Bir cismin bütün noktaları aynı izi mi çizer? İz, hareket türünü nasıl ele verir?",
    tah: [
      "Dönme dolabın kolundaki iki işaretten merkeze uzak olanı için ne söylenir?",
      ["Aynı sürede daha uzun yol alır", "Aynı yolu alır", "Daha kısa yol alır", "Hiç hareket etmez"],
      "Açı aynı, yarıçap büyük olduğundan çizilen yay daha uzundur.",
    ],
    v: () => ({ m: "o", t: 0, i: [] }),
    rs: 1,
    ui: [
      [
        "c",
        "m",
        "Alet",
        [
          ["o", "Tren (öteleme)"],
          ["d", "Dönme dolap (dönme)"],
          ["s", "Gondol (titreşim)"],
          ["y", "Tekerlek (dönme + öteleme)"],
        ],
      ],
    ],
    ol: {
      t: ["Süre", "s", (s) => s.t],
      a: ["İşaret A’nın yolu", "br", (s) => s.a || 0],
      b: ["İşaret B’nin yolu", "br", (s) => s.b || 0],
    },
    pt(s) {
      const t = s.t,
        m = s.m
      if (m == "o") {
        const x = 170 + ((t * 90) % 560)
        return [[x - 40, 330], [x + 40, 290], x]
      }
      if (m == "d") {
        const a = t * 0.8
        return [[450 + cos(a) * 170, 270 + sin(a) * 170], [450 + cos(a) * 75, 270 + sin(a) * 75], a]
      }
      if (m == "s") {
        const a = sin(t * 1.6) * 0.9
        return [[450 + sin(a) * 260, 90 + cos(a) * 260], [450 + sin(a) * 130, 90 + cos(a) * 130], a]
      }
      const x = 130 + ((t * 85) % 640),
        a = (t * 85) / 70
      return [[x - sin(a) * 70, 360 + cos(a) * 70], [x, 360], a]
    },
    step(s, dt) {
      s.t += dt
      const p = this.pt(s),
        q = s.i[s.i.length - 1]
      if (q && hypot(p[0][0] - q[0][0], p[0][1] - q[0][1]) < 120) {
        s.a = (s.a || 0) + hypot(p[0][0] - q[0][0], p[0][1] - q[0][1]) / 50
        s.b = (s.b || 0) + hypot(p[1][0] - q[1][0], p[1][1] - q[1][1]) / 50
      }
      s.i.push([p[0], p[1]])
      if (s.i.length > 420) s.i.shift()
    },
    draw(s) {
      const [p, q, a] = this.pt(s),
        m = s.m
      if (m == "o") {
        R(BL, GY - 40, BR - BL, 6, "#8a94c8")
        for (const d of [-130, 0, 130]) {
          kutu(a + d - 58, 270, 116, 100, [K.kir, K.mav, K.tur][(d + 130) / 130])
          for (let i = 0; i < 3; i++) R(a + d - 44 + i * 32, 288, 24, 30, "#ffe9a8", 3)
          C(a + d - 34, 378, 13, "#dfe6ff")
          C(a + d + 34, 378, 13, "#dfe6ff")
        }
      }
      if (m == "d") {
        L(
          [
            [350, GY],
            [450, 270],
            [550, GY],
          ],
          "#8a94c8",
          10,
        )
        C(450, 270, 170, null, "#ff8fb0", 7)
        C(450, 270, 75, null, "#ff8fb055", 3)
        for (let i = 0; i < 10; i++) {
          const b = a + (i * TAU) / 10,
            x = 450 + cos(b) * 170,
            y = 270 + sin(b) * 170
          L(
            [
              [450, 270],
              [x, y],
            ],
            "#ff8fb088",
            3,
          )
          R(x - 15, y, 30, 24, [K.sar, K.ac, K.tur, "#6fffb0"][i % 4], 6)
        }
      }
      if (m == "s") {
        L(
          [
            [300, GY],
            [450, 90],
            [600, GY],
          ],
          "#8a94c8",
          10,
        )
        dondur(450, 90, -a, () => {
          L(
            [
              [-60, 240],
              [0, 0],
              [60, 240],
            ],
            "#ffd24a",
            6,
          )
          X.fillStyle = K.kir
          X.beginPath()
          X.moveTo(-120, 225)
          X.quadraticCurveTo(0, 330, 120, 225)
          X.fill()
          R(-100, 215, 200, 12, "#ffd24a", 5)
        })
      }
      if (m == "y") {
        dondur(p && q[0], 360, a, () => {
          C(0, 0, 70, "#26305a", "#c8d2ea", 8)
          for (let i = 0; i < 4; i++)
            L(
              [
                [0, 0],
                [cos((i * PI) / 2) * 64, sin((i * PI) / 2) * 64],
              ],
              "#c8d2ea",
              5,
            )
        })
      }
      const I = (j, c) => {
        let g = []
        for (const k of s.i) {
          if (g.length && hypot(k[j][0] - g[g.length - 1][0], k[j][1] - g[g.length - 1][1]) > 120) {
            L(g, c, 4)
            g = []
          }
          g.push(k[j])
        }
        L(g, c, 4)
      }
      I(0, "#6fffb0")
      I(1, "#ffd24a")
      C(...p, 10, "#6fffb0", "#fff", 3)
      C(...q, 10, "#ffd24a", "#fff", 3)
      E("A", p[0], p[1] - 24, "#6fffb0")
      E("B", q[0], q[1] - 24, "#ffd24a")
    },
    gor: [
      yapT("Treni izle: A ve B izlerinin biçimi aynı mı?", (s) => s.m == "o" && s.t > 4, { m: "o" }, 4.2),
      yapT("Dönme dolapta A ve B yollarını karşılaştır.", (s) => s.m == "d" && s.t > 4, { m: "d" }, 4.2),
      yapT("Gondolu izle: iz kendini tekrarlıyor mu?", (s) => s.m == "s" && s.t > 5, { m: "s" }, 5.2),
      yapT(
        "Tekerleğin çevresindeki noktanın çizdiği sıra dışı izi bul.",
        (s) => s.m == "y" && s.t > 4,
        { m: "y" },
        4.2,
      ),
    ],
    son: "Ötelemede cismin her noktası aynı biçimli ve eşit uzunlukta iz çizer. Dönmede noktalar merkez çevresinde yaylar çizer, uzaktaki daha çok yol alır. Titreşimde cisim iki uç arasında gidip gelir. Tekerlekte öteleme ve dönme birleşir.",
    fm: "İzler aynı → öteleme,  izler yay → dönme,  gidip gelme → titreşim",
    an: [
      [
        "Çalışan bir vantilatör kanadının hareketi hangisine benzer?",
        ["Dönme dolap", "Asansör", "Salıncak", "Kayan kızak"],
        "Kanat sabit bir eksen çevresinde döner.",
      ],
      [
        "Tornavida ile vidalanan bir vida hangi hareketleri yapar?",
        ["Dönme ve öteleme", "Yalnızca dönme", "Yalnızca öteleme", "Yalnızca titreşim"],
        "Vida hem döner hem ilerler.",
      ],
    ],
    gun: "Spor analizi yazılımları eklemlere konan işaretlerin izlerini tam bu yöntemle çözümler.",
  })

  u = "Akışkanlar"
  const AY = { kr: ["Kar raketi", 1800], by: ["Bot", 500], tp: ["Topuklu ayakkabı", 60] }
  SIM("katibas", {
    g,
    u,
    k: "FİZ.9.3.1",
    ad: "Kara batmadan yürü",
    bg: "kar",
    bag: "Erciyes’te iki kişi yan yana yürüyor. Ağır çantalı olan karın üstünde kalıyor, hafif olan dizine kadar batıyor. Sır ayakkabının altında.",
    soru: "Kara batma miktarı ağırlığa mı, tabana mı, yoksa ikisine birden mi bağlı?",
    tah: [
      "Ağırlık aynı kalırken taban alanı yarıya inerse basınç ne olur?",
      ["İki katına çıkar", "Yarıya iner", "Değişmez", "Dört katına çıkar"],
      "Basınç alanla ters orantılıdır.",
    ],
    v: () => ({ m: 70, a: "by", y: 0 }),
    ui: [
      ["s", "m", "Kişi + çanta kütlesi", 40, 140, 10, "kg"],
      ["c", "a", "Taban", Object.entries(AY).map(([k, v]) => [k, v[0]])],
    ],
    ol: {
      m: ["Kütle", "kg", (s) => s.m],
      F: ["Kuvvet", "N", (s) => s.m * 9.8, 0],
      A: ["Taban alanı", "cm²", (s) => AY[s.a][1]],
      P: ["Basınç", "kPa", (s) => ((s.m * 9.8) / AY[s.a][1]) * 10],
    },
    gr: ["A", "P"],
    step(s, dt) {
      const P = (s.m * 98) / AY[s.a][1]
      s.y += (min(56, P * 1.35) - s.y) * min(1, dt * 4)
    },
    draw(s) {
      const x = 300,
        y = GY + s.y,
        w = { kr: 64, by: 26, tp: 9 }[s.a]
      for (const d of [-34, 34]) {
        R(x + d - w - 3, GY, 2 * w + 6, s.y + 2, "#a9c3e4", 4)
      }
      insan(x, y, 200, K.kir)
      R(x - 46, y - 150, 26, 64, "#1b3b8f", 7)
      for (const d of [-34, 34]) {
        if (s.a == "kr") {
          X.fillStyle = "#7a4a2a"
          X.beginPath()
          X.ellipse(x + d, y, 60, 7, 0, 0, TAU)
          X.fill()
        } else if (s.a == "by") R(x + d - 24, y - 14, 48, 14, "#3a2418", 5)
        else
          Pg(
            [
              [x + d - 14, y - 14],
              [x + d + 24, y],
              [x + d + 8, y],
              [x + d - 6, y - 8],
              [x + d - 9, y],
              [x + d - 13, y],
            ],
            "#c01c5a",
          )
      }
      ok(x, y - 120, x, y - 120 + s.m * 0.75, K.mav, 8, "G")
      const P = (s.m * 98) / AY[s.a][1]
      cubuk(560, 60, 280, 270, [["Basınç (kPa)", P, mix("#1f8fe0", "#e8412a", P / 60)]], 240)
      E("Batma: " + N(s.y / 2, 0) + " cm", x, GY + 76)
    },
    gor: [
      yapT("Botla batma miktarını gör, sonra kar raketine geç.", (s) => s.a == "kr", { a: "kr" }, 2),
      olcT("Aynı kütleyle üç tabanı da kaydet.", "A", [0, 1, 2]).with(2, () => {
        for (const k in AY) {
          ayar("a", k)
          kaydet()
        }
      }),
      yapT(
        "Meydan okuma: 140 kg’lık yük, 40 kg’lık kişinin botlu basıncından az basınç yapsın.",
        (s) => s.m == 140 && s.a == "kr",
        { m: 140, a: "kr" },
        1,
      ),
    ],
    son: "Katılarda basınç, dik kuvvetin temas alanına oranıdır. Kuvvet büyüdükçe artar, alan büyüdükçe azalır.",
    fm: "P = F / A",
    an: [
      [
        "Bir fil (50 000 N, toplam taban 0,4 m²) ile topuklu giyen biri (600 N, 0,0006 m² topuk) karşılaştırılıyor. Hangisi zemine daha çok basınç yapar?",
        ["Topuklu giyen kişi", "Fil", "Eşittir", "Ağırlıklar farklı olduğu için karşılaştırılamaz"],
        "Fil 125 kPa, topuk 1000 kPa basınç yapar.",
      ],
      [
        "Bıçağı bilemek neden kesmeyi kolaylaştırır?",
        [
          "Temas alanını küçültüp aynı kuvvetle basıncı artırdığı için",
          "Bıçağın ağırlığını artırdığı için",
          "Sürtünmeyi yok ettiği için",
          "Uygulanan kuvveti artırdığı için",
        ],
        "Kuvvet aynı, alan küçük: basınç büyür.",
      ],
    ],
    gun: "Tank paleti, tren traversi ve bina temeli aynı ilkeyle basıncı azaltır; iğne ve çivi artırır.",
  })

  const SV = {
    tt: ["Tatlı su", 1000, "#2f8fe8"],
    dz: ["Deniz suyu", 1025, "#1c6fc0"],
    yg: ["Zeytinyağı", 920, "#c9a81e"],
    gl: ["Gliserin", 1260, "#7fb4c8"],
  }
  SIM("sivibas", {
    g,
    u,
    k: "FİZ.9.3.2, 9.3.3",
    ad: "Dalgıç ve baraj",
    bg: "su",
    bag: "Baraj duvarları neden aşağıya doğru kalınlaşır? Dalgıç Mert, kolundaki basınçölçerle bunun yanıtını arıyor. Onu derine sürükle ve göstergeyi izle.",
    soru: "Sıvı basıncı derinliğe, sıvının cinsine ve kabın biçimine nasıl bağlıdır?",
    tah: [
      "Dalgıç aynı derinlikte dar bir kuyuda mı, geniş bir gölde mi daha çok basınç hisseder?",
      ["İkisinde de aynı", "Geniş gölde", "Dar kuyuda", "Suyun toplam hacmine bağlı"],
      "Durgun sıvıda basınç yalnızca derinlik, öz kütle ve g’ye bağlıdır.",
    ],
    v: () => ({ h: 8, sv: "dz", x: 300 }),
    ui: [
      ["s", "h", "Derinlik", 0, 30, 1, "m"],
      ["c", "sv", "Sıvı", Object.entries(SV).map(([k, v]) => [k, v[0]])],
    ],
    ol: {
      h: ["Derinlik", "m", (s) => s.h],
      d: ["Öz kütle", "kg/m³", (s) => SV[s.sv][1], 0],
      P: ["Sıvı basıncı", "kPa", (s) => (SV[s.sv][1] * 9.8 * s.h) / 1000, 1],
    },
    gz: "d",
    gr: ["h", "P"],
    draw(s) {
      const c = G_(s, "d") ? "#4a6fae" : SV[s.sv][2],
        q = (h) => 70 + h * 14
      R(BL, BT, BR - BL, 70 - BT, gr(0, BT, 0, 70, "#8fd0ff", "#e2f5ff"))
      R(BL, 70, BR - BL, BB - 70, gr(0, 70, 0, BB, mix(c, "#ffffff", 0.3), c, mix(c, "#000022", 0.7)))
      L(
        [...Array(60)].map((_, i) => [BL + (i * (BR - BL)) / 59, 70 + sin(i * 0.8 + zaman * 2) * 3]),
        "#fff",
        3,
      )
      Pg(
        [
          [700, 40],
          [740, 40],
          [860, BB],
          [700, BB],
        ],
        "#c9ced9",
      )
      Pg(
        [
          [740, 40],
          [760, 40],
          [BR, BB],
          [860, BB],
        ],
        "#a5adbd",
      )
      R(BR - 1, BT, 2, 1, "#fff")
      T("Baraj", 716, 100, { c: K.ink, s: 15 })
      for (let h = 5; h <= 30; h += 5) {
        L(
          [
            [BL + 10, q(h)],
            [BL + 30, q(h)],
          ],
          "#fff",
          2,
        )
        T(h + " m", BL + 36, q(h), { c: "#fff", s: 14 })
        const l = h * 2.6
        ok(696 - l, q(h), 698, q(h), "#ffd24a", 4)
      }
      const y = q(s.h),
        x = 300
      dondur(x, y, 0.05 + sin(zaman) * 0.04, () => {
        L(
          [
            [-30, 0],
            [-66, 8],
            [-92, 2 + sin(zaman * 5) * 9],
          ],
          "#1a2247",
          11,
        )
        L(
          [
            [-30, 4],
            [-64, 18],
            [-90, 20 - sin(zaman * 5) * 9],
          ],
          "#1a2247",
          11,
        )
        R(-36, -13, 64, 24, "#e8412a", 11)
        R(-24, -27, 40, 15, "#ffd24a", 7)
        C(42, -3, 14, "#f2bf96")
        R(38, -12, 18, 13, "#bfe6ff", 4)
        L(
          [
            [10, 4],
            [44, 20],
          ],
          "#e8412a",
          8,
        )
      })
      for (let i = 0; i < 7; i++) {
        const f = (zaman * 0.35 + i / 7) % 1
        if (y - f * (y - 76) > 76) C(x + 58 + sin(f * 14 + i) * 8, y - 20 - f * (y - 96), 2 + f * 5, "#ffffff77")
      }
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8,
          r = 74,
          l = s.h * 1.5 + 4
        ok(
          x + cos(a) * (r + l),
          y + sin(a) * (r * 0.75 + l),
          x + cos(a) * r,
          y + sin(a) * r * 0.75,
          "#ffffffcc",
          3,
        )
      }
      metre(x + 190, clamp(y, 110, 470), N((SV[s.sv][1] * 9.8 * s.h) / 1000, 0), "kPa", "basınçölçer")
      tutamak(x - 118, y)
    },
    drag(s, x, y, f) {
      if (f != "u") s.h = clamp(round((y - 70) / 14), 0, 30)
    },
    gor: [
      olcT("Deniz suyunda dört farklı derinlikte ölçüm kaydet.", "h", [5, 10, 15, 20]),
      yapT("Aynı derinlikte sıvıyı değiştir: gliserine geç.", (s) => s.sv == "gl", { sv: "gl" }),
      yapT("Meydan okuma: basıncı 98 kPa yap ve sıvı tatlı su olsun.", (s) => s.sv == "tt" && s.h == 10, {
        sv: "tt",
        h: 10,
      }),
    ],
    son: "Durgun sıvıda basınç derinlik ve öz kütleyle doğru orantılı artar, her doğrultuda aynıdır, kabın biçimine bağlı değildir. Barajların tabanda kalın yapılmasının nedeni budur.",
    fm: "P = h · d · g",
    an: [
      [
        "Basınç-derinlik grafiğinde K sıvısının eğimi L’ninkinin iki katı. Bundan ne çıkarılır?",
        [
          "K’nin öz kütlesi L’ninkinin iki katıdır",
          "K’nin derinliği daha fazladır",
          "K’nin hacmi iki kattır",
          "Kabın tabanı geniştir",
        ],
        "Eğim d·g’dir; g aynı olduğuna göre fark öz kütledendir.",
      ],
      [
        "Üç farklı biçimli kaba aynı yüksekliğe kadar su konuyor. Taban basınçları için ne söylenir?",
        [
          "Üçü de eşittir",
          "Geniş ağızlı kapta en büyüktür",
          "Suyu en çok olanda en büyüktür",
          "Taban alanı en küçük olanda en büyüktür",
        ],
        "h, d ve g aynıdır. Taban kuvveti ise alana göre değişir.",
      ],
    ],
    gun: "Su depolarının yükseğe kurulması, hidrolik fren ve serum şişesinin asılması sıvı basıncını kullanır.",
  })

  SIM("torricelli", {
    g,
    u,
    k: "FİZ.9.3.4",
    ad: "Torricelli Erciyes’te",
    bg: "kar",
    bag: "Torricelli’nin cıva dolu borusunu sırtlayıp deniz kıyısından Erciyes’in zirvesine çıkıyorsun. Boruyu eğiyorsun, kalınını deniyorsun. Hangi değişiklik cıvayı alçaltıyor?",
    soru: "Cıva sütununun yüksekliğini gerçekte ne belirler?",
    tah: [
      "Borunun çapı iki katına çıkarılırsa cıva sütununun yüksekliği nasıl değişir?",
      ["Değişmez", "Yarıya iner", "İki katına çıkar", "Dörtte bire iner"],
      "Basınç alandan bağımsızdır, yükseklik aynı kalır.",
    ],
    v: () => ({ z: 0, e: 0, r: 14 }),
    ui: [
      ["s", "z", "Deniz seviyesinden yükseklik", 0, 3900, 100, "m"],
      ["s", "e", "Borunun eğimi", 0, 50, 5, "°"],
      ["s", "r", "Boru yarıçapı", 8, 24, 2, "mm"],
    ],
    ol: {
      z: ["Yükseklik", "m", (s) => s.z, 0],
      h: ["Cıva yüksekliği (dik)", "cm", (s) => 76 * exp(-s.z / 8300), 1],
      l: ["Borudaki uzunluk", "cm", (s) => (76 * exp(-s.z / 8300)) / cos(rad(s.e)), 1],
      P: ["Hava basıncı", "kPa", (s) => 101.3 * exp(-s.z / 8300), 1],
    },
    gr: ["z", "P"],
    draw(s) {
      const h = 76 * exp(-s.z / 8300),
        q = 3.4,
        x = 300,
        y = GY - 26,
        Lb = 330,
        a = rad(s.e)
      dondur(x, y + 8, a, () => {
        R(-s.r - 3, -Lb, 2 * s.r + 6, Lb + 6, "#ffffff77", s.r)
        const l = (h * q) / cos(a)
        R(-s.r, -l, 2 * s.r, l + 4, gr(-s.r, 0, s.r, 0, "#98a2ba", "#eef2fb", "#808aa6"))
        X.strokeStyle = "#5b688f"
        X.lineWidth = 2.5
        X.beginPath()
        X.roundRect(-s.r - 3, -Lb, 2 * s.r + 6, Lb + 6, s.r)
        X.stroke()
        T("boşluk", s.r + 10, -Lb + 20, { s: 14 })
      })
      R(x - 105, y, 210, 44, gr(x - 105, 0, x + 105, 0, "#98a2ba", "#e4e9f5", "#808aa6"), 6)
      X.strokeStyle = "#5b688f"
      X.lineWidth = 3
      X.strokeRect(x - 107, y - 14, 214, 60)
      for (const d of [-78, 78]) ok(x + d, y - 20 - h * 1.0, x + d, y - 3, K.kir, 5)
      E("hava basıncı", x + 170, y + 20)
      cetvel(x - 150, y - 80 * q, 80 * q, 80, 0, 20, 1)
      L(
        [
          [x - 150, y - h * q],
          [x + tan(a) * h * q + 20, y - h * q],
        ],
        K.kir,
        2.5,
        [7, 5],
      )
      E(N(h, 1) + " cm", x - 104, y - h * q - 18, "#e8412a", "#fff") // dağ
      R(600, 60, 250, 280, "#fff", 12)
      Pg(
        [
          [620, 310],
          [735, 110],
          [835, 310],
        ],
        "#7fa3d6",
      )
      Pg(
        [
          [709, 155],
          [735, 110],
          [757, 155],
          [738, 148],
        ],
        "#fff",
      )
      const t = s.z / 3917,
        yy = 310 - t * 200,
        xx = lerp(628, 732, t)
      C(xx, yy, 9, K.kir, "#fff", 3)
      E(N(s.z, 0) + " m", xx + 44, yy - 14, "#ffd24a")
      T("Erciyes 3917 m", 725, 84, { a: "center", s: 15, b: 1 })
      T("deniz seviyesi", 725, 326, { a: "center", s: 14 })
    },
    gor: [
      yapT("Boruyu 40° eğ. Dik yükseklik değişti mi?", (s) => s.e == 40, { e: 40 }),
      yapT("Boruyu kalınlaştır ve yüksekliği yine oku.", (s) => s.r >= 20, { r: 20 }),
      olcT("Dört farklı yükseklikte ölçüm kaydet.", "z", [0, 1000, 2000, 3900]),
    ],
    son: "Cıva sütununun yaptığı basınç açık hava basıncını dengeler. Deniz seviyesinde yaklaşık 76 cm’dir. Borunun eğimi ve kalınlığı dik yüksekliği değiştirmez; rakım arttıkça üstteki hava azaldığı için sütun alçalır.",
    fm: "P₀ = h · d · g ≈ 101,3 kPa (deniz seviyesi)",
    an: [
      [
        "Deney cıva yerine suyla yapılsaydı sütun yaklaşık 10,3 m olurdu. Nedeni nedir?",
        [
          "Suyun öz kütlesinin cıvanınkinden yaklaşık 13,6 kat küçük olması",
          "Suyun buharlaşması",
          "Suyun renksiz olması",
          "Borunun geniş olması",
        ],
        "Aynı basınç için h·d sabittir: d küçükse h büyür.",
      ],
      [
        "Deniz kıyısında kapatılan boş pet şişe dağa çıkarılınca nasıl görünür?",
        ["Şişer, çünkü dış basınç azalır", "Büzülür, çünkü dış basınç artar", "Değişmez", "Ağırlaşır"],
        "İçerideki hava basıncı dışarıdakinden büyük kalır.",
      ],
    ],
    gun: "Yüksek yaylada suyun daha düşük sıcaklıkta kaynaması ve uçakta kulakların tıkanması aynı nedenledir.",
  })

  const CS = {
    th: ["Tahta", 600, "#c98a4a"],
    bz: ["Buz", 917, "#cfeeff"],
    al: ["Alüminyum", 2700, "#b9c4d8"],
    fe: ["Demir", 7870, "#7c86a0"],
  }
  SIM("kaldirma", {
    g,
    u,
    k: "FİZ.9.3.5, 9.3.6",
    ad: "Dinamometreli dalış",
    bg: "lab",
    bag: "Limandaki vinç, denize düşen bloğu çıkarırken su içinde kolayca kaldırıyor, su yüzeyine gelince zorlanıyor. Laboratuvarda aynı olayı dinamometreyle ölçeceksin.",
    soru: "Kaldırma kuvveti hangi değişkenlere bağlı, hangilerine bağlı değil?",
    tah: [
      "Tamamen batmış demir blok daha derine indirilirse kaldırma kuvveti nasıl değişir?",
      ["Değişmez", "Artar", "Azalır", "Önce artar, sonra azalır"],
      "Batan hacim ve sıvı aynı kaldığı sürece kaldırma kuvveti aynıdır.",
    ],
    v: () => ({ i: 0, c: "al", V: 400, sv: "tt", y: 0 }),
    ui: [
      ["s", "i", "İpi indir", 0, 100, 2, "%"],
      ["c", "c", "Cisim", Object.entries(CS).map(([k, v]) => [k, v[0]])],
      ["s", "V", "Cismin hacmi", 200, 1000, 100, "cm³"],
      ["c", "sv", "Sıvı", Object.entries(SV).map(([k, v]) => [k, v[0]])],
    ],
    hs(s) {
      const a = 30 + Math.cbrt(s.V) * 7.4,
        d = SV[s.sv][1],
        c = CS[s.c][1]
      // Sıvı seviyesi yer değiştiren hacimle yükselir. İp cismi aşağı itemez.
      const rise = s.V * 0.018
      const suspended = min(120 + s.i * 2.6, GY - 14 - a)
      const bat = clamp((suspended + a - 230) / (a - rise), 0, min(1, c / d))
      const yT = 230 - bat * rise
      const top = bat === 1 ? suspended : min(suspended, yT - a + bat * a)
      return { a, yT, top, bat, Vb: bat * s.V, Fk: d * 9.8 * bat * s.V * 1e-6, G: c * 9.8 * s.V * 1e-6 }
    },
    ol: {
      V: ["Cismin hacmi", "cm³", (s) => s.V, 0],
      Vb: ["Batan hacim", "cm³", (s) => SID.kaldirma.hs(s).Vb, 0],
      d: ["Sıvı öz kütlesi", "kg/m³", (s) => SV[s.sv][1], 0],
      G: ["Ağırlık", "N", (s) => SID.kaldirma.hs(s).G],
      D: [
        "Dinamometre",
        "N",
        (s) => {
          const h = SID.kaldirma.hs(s)
          return max(0, h.G - h.Fk)
        },
      ],
      Fk: ["Kaldırma kuvveti", "N", (s) => SID.kaldirma.hs(s).Fk],
    },
    gz: "d",
    gr: ["Vb", "Fk"],
    draw(s) {
      const h = this.hs(s),
        x = 300,
        c = G_(s, "d") ? "#6fa0d8" : SV[s.sv][2],
        D = max(0, h.G - h.Fk)
      R(150, GY - 6, 300, 6, "#5b688f")
      R(155, h.yT, 290, GY - 6 - h.yT, alfa(c, 0.62))
      L(
        [
          [150, 150],
          [150, GY - 2],
          [450, GY - 2],
          [450, 150],
        ],
        "#5b688f",
        5,
      )
      R(x - 60, BT, 120, 20, "#3a4570")
      R(x - 15, 24, 30, 62, "#ffd24a", 6)
      for (let i = 0; i < 6; i++)
        L(
          [
            [x - 10, 34 + i * 9],
            [x + 4, 34 + i * 9],
          ],
          K.ink,
          1.5,
        )
      const n = 34 + clamp(D / 80, 0, 1) * 45
      R(x - 15, n, 30, 4, K.kir)
      L(
        [
          [x, 86],
          [x, h.top],
        ],
        K.ink,
        3,
      )
      kutu(x - h.a / 2, h.top, h.a, h.a, CS[s.c][2])
      E(N(D, 1) + " N", x + 62, 54, "#fff", K.kir, 18)
      const m = h.top + h.a / 2,
        f = (v) => 10 + min(100, v * 5)
      ok(x + h.a / 2 + 18, m, x + h.a / 2 + 18, m + f(h.G), K.mav, 6, "G")
      if (h.Fk > 0.05) ok(x + h.a / 2 + 18, m, x + h.a / 2 + 18, m - f(h.Fk), K.kir, 6, "Fₖ")
      if (h.bat >= 1) {
        const hu = h.top - h.yT,
          g2 = (v) => 8 + v * 0.18
        ok(x - h.a / 2 + 10, h.top - g2(hu), x - h.a / 2 + 10, h.top, "#fff", 3)
        ok(x - h.a / 2 + 10, h.top + h.a + g2(hu + h.a), x - h.a / 2 + 10, h.top + h.a, "#fff", 3)
      }
      cubuk(
        540,
        130,
        310,
        250,
        [
          ["Ağırlık", h.G, K.mav],
          ["Kaldırma", h.Fk, K.kir],
          ["Gösterge", D, K.tur],
        ],
        max(h.G, h.Fk, 5) * 1.05,
        " N",
      )
      if (D < 1e-9 && h.bat > 0) E("Yüzüyor: ip gevşek", x, GY + 34, "#ffd24a")
    },
    gor: [
      olcT("Cismi adım adım batırıp dört farklı batan hacimde ölçüm kaydet.", "Vb", [0, 1, 2, 3]).with(2, () => {
        ayar("V", 800)
        ayar("c", "al")
        for (const i of [14, 28, 36, 80]) {
          ayar("i", i)
          kaydet()
        }
      }),
      yapT(
        "Tamamen batır, sonra cismi demirle değiştir: kaldırma kuvveti değişti mi?",
        (s) => s.c == "fe" && SID.kaldirma.hs(s).bat >= 1,
        { c: "fe", i: 90 },
      ),
      yapT(
        "Yüzen bir cisim bul: dinamometre sıfırı göstersin.",
        (s) => {
          const h = SID.kaldirma.hs(s)
          return h.bat > 0 && h.G <= h.Fk + 1e-9
        },
        { c: "th", i: 100 },
      ),
      yapT(
        "Meydan okuma: buzu gliserinde yüzdür. Kaçta kaçı batıyor?",
        (s) => {
          const h = SID.kaldirma.hs(s)
          return s.c === "bz" && s.sv === "gl" && h.G <= h.Fk + 1e-9
        },
        { c: "bz", sv: "gl", i: 100 },
      ),
    ],
    son: "Kaldırma kuvveti batan hacim, sıvının öz kütlesi ve g ile orantılıdır. Cismin cinsine bağlı değildir. Kaynağı, alt yüzeydeki sıvı basıncının üst yüzeydekinden büyük olmasıdır (beyaz oklar). Yüzen cisimde kaldırma kuvveti ağırlığa eşittir.",
    fm: "Fₖ = V_batan · d_sıvı · g",
    an: [
      [
        "Eşit hacimli demir ve alüminyum küpler suda tamamen batık. Hangisi doğrudur?",
        [
          "Kaldırma kuvvetleri eşittir",
          "Demire etki eden daha büyüktür",
          "Alüminyuma etki eden daha büyüktür",
          "Ağır olan daha derine indikçe artar",
        ],
        "Batan hacim ve sıvı aynıdır.",
      ],
      [
        "Bir gemi nehirden (tatlı su) denize geçince ne olur?",
        [
          "Biraz yükselir, kaldırma kuvveti değişmez",
          "Biraz batar, kaldırma kuvveti artar",
          "Biraz yükselir, kaldırma kuvveti artar",
          "Hiçbir şey değişmez",
        ],
        "Yüzdüğü için Fₖ = G sabittir. Deniz suyu daha yoğun olduğundan daha az hacim batar.",
      ],
    ],
    gun: "Denizaltı su alıp boşaltarak ağırlığını, balık yüzme kesesiyle hacmini değiştirir.",
  })

  SIM("bernoulli", {
    g,
    u,
    k: "FİZ.9.3.7",
    ad: "Venturi: dar yerde ne olur?",
    bg: "lab",
    bag: "Fırtınada bir çatı aşağı bastırılıp kırılmak yerine yukarı uçtu. Şaşırtıcı ama nedeni, dar bir borudan akan suda gizli.",
    soru: "Akışkan hızlandığında basıncı artar mı, azalır mı?",
    tah: [
      "Suyun hızlandığı dar bölümde basınç nasıl olur?",
      ["Azalır", "Artar", "Değişmez", "Sıfır olur"],
      "Sezgiye ters gelir ama hızlanan akışkanın basıncı düşer.",
    ],
    v: () => ({ v: 1.5, o: 0.5, p: null }),
    ui: [
      ["s", "v", "Geniş bölümde hız", 0.5, 2, 0.1, "m/s"],
      ["s", "o", "Dar kesit / geniş kesit", 0.4, 1, 0.05, ""],
    ],
    ol: {
      v1: ["Geniş kesit hızı", "m/s", (s) => s.v],
      o: ["Kesit oranı", "", (s) => s.o],
      v2: ["Dar kesit hızı", "m/s", (s) => s.v / s.o],
      dP: ["Basınç farkı P₁−P₂", "kPa", (s) => 0.5 * (s.v ** 2 / s.o ** 2 - s.v ** 2), 2],
    },
    gr: ["v2", "dP"],
    hw(s, x) {
      const t = clamp((abs(x - 450) - 90) / 90, 0, 1),
        k = t * t * (3 - 2 * t)
      return 74 * lerp(s.o, 1, k)
    },
    step(s, dt) {
      s.p ??= [...Array(90)].map(() => [60 + rnd() * 780, rnd() * 2 - 1])
      for (const p of s.p) {
        p[0] += ((s.v * 74) / this.hw(s, p[0])) * 62 * dt
        if (p[0] > 845) {
          p[0] = 55
          p[1] = rnd() * 2 - 1
        }
      }
    },
    draw(s) {
      const cy = 318,
        X1 = 50,
        X2 = 850,
        p = []
      for (let x = X1; x <= X2; x += 10) p.push([x, cy - this.hw(s, x)])
      const q = p.map(([x, y]) => [x, 2 * cy - y]).reverse()
      const P1 = 13,
        dP = 0.5 * (s.v ** 2 / s.o ** 2 - s.v ** 2),
        f = (P) => max(4, P * 11.5)
      for (const [x, P] of [
        [150, P1],
        [450, P1 - dP],
        [750, P1],
      ]) {
        const y = cy - this.hw(s, x),
          H = f(P)
        R(x - 13, 58, 26, y - 54, "#ffffff88")
        R(x - 10, y - H, 20, H + 8, "#2f8fe8")
        L(
          [
            [x - 13, 56],
            [x - 13, y],
          ],
          "#5b688f",
          3,
        )
        L(
          [
            [x + 13, 56],
            [x + 13, y],
          ],
          "#5b688f",
          3,
        )
        E(x == 450 ? "P₂" : "P₁", x + 36, y - H, "#fff", x == 450 ? K.kir : K.mav)
      }
      Pg([...p, ...q], "#2f8fe8")
      L(p, "#26305a", 6)
      L(q, "#26305a", 6)
      for (const [x, y] of s.p || []) {
        const h = this.hw(s, x) - 7
        C(x, cy + y * h, 4.5, mix("#ffffff", "#ffd24a", (s.v / s.o - s.v) / 3))
      }
      const v = (x, u) => ok(x - u * 15, cy, x + u * 15, cy, "#fff", 7)
      v(150, s.v)
      v(450, s.v / s.o)
      v(750, s.v)
      E("v₁ = " + N(s.v, 1) + " m/s", 150, GY + 36)
      E("v₂ = " + N(s.v / s.o, 1) + " m/s", 450, GY + 36, "#e8412a", "#fff")
      E("v₁ = " + N(s.v, 1) + " m/s", 750, GY + 36)
    },
    gor: [
      yapT("Kesitleri eşitle (oran 1): sütunlar aynı mı?", (s) => s.o == 1, { o: 1 }),
      olcT("Dört farklı kesit oranında ölçüm kaydet.", "o", [0.4, 0.55, 0.7, 0.85]),
      yapT(
        "Meydan okuma: basınç farkını 8 kPa’ın üstüne çıkar.",
        (s) => 0.5 * (s.v ** 2 / s.o ** 2 - s.v ** 2) > 8,
        { v: 2, o: 0.4 },
      ),
    ],
    son: "Dar kesitten aynı sürede aynı miktarda su geçebilmesi için su hızlanır. Hızlandığı yerde basınç düşer. Çatının üstünde hızlı esen rüzgâr basıncı düşürür, içerideki daha yüksek basınç çatıyı yukarı iter.",
    fm: "A₁·v₁ = A₂·v₂,  v artar → P azalır",
    an: [
      [
        "İki kâğıt yaprağı paralel tutup aralarına üflersen ne olur?",
        ["Birbirine yaklaşırlar", "Uzaklaşırlar", "Hareketsiz kalırlar", "Yukarı uçarlar"],
        "Aradaki hava hızlanır, basıncı düşer; dıştaki hava yaprakları iter.",
      ],
      [
        "Hızlı tren peronundaki sarı çizginin fizikteki gerekçesi hangisidir?",
        [
          "Trenin yanında hızlı hava basıncı düşürür, insan trene doğru itilebilir",
          "Tren havayı durdurur",
          "Trenin ısısı insanı iter",
          "Raylar peronu titreştirir",
        ],
        "Arkandaki durgun havanın basıncı, trenin yanındakinden büyüktür.",
      ],
    ],
    gun: "Parfüm spreyi, boya tabancası ve bacanın rüzgârlı havada iyi çekmesi bu ilkeyle açıklanır.",
  })

  u = "Enerji"
  SIM("icenerji", {
    g,
    u,
    k: "FİZ.9.4.1",
    ad: "Buz dağı mı, çay mı?",
    bg: "koyu",
    bag: "Kaynar bir bardak çay mı, dev bir buz dağı mı daha çok iç enerjiye sahip? Tanecikleri gören bir gözlükle iki kabı karşılaştıracaksın.",
    soru: "Sıcaklık ile iç enerji aynı şey midir?",
    tah: [
      "Aynı sıcaklıktaki 1 L ve 5 L suyun hangisinin iç enerjisi büyüktür?",
      ["5 L suyun", "1 L suyun", "Eşittir", "Sıcaklığa bağlı değildir"],
      "Tanecik başına ortalama enerji aynı, tanecik sayısı fazladır.",
    ],
    v: () => ({ T1: 80, n1: 50, T2: 20, n2: 50, p: null }),
    ui: [
      ["s", "T1", "Sol kabın sıcaklığı", 0, 100, 5, "°C"],
      ["s", "n1", "Sol kaptaki tanecik", 10, 100, 10, ""],
      ["s", "T2", "Sağ kabın sıcaklığı", 0, 100, 5, "°C"],
      ["s", "n2", "Sağ kaptaki tanecik", 10, 100, 10, ""],
    ],
    ol: {
      T1: ["Sol sıcaklık", "°C", (s) => s.T1, 0],
      n1: ["Sol tanecik", "", (s) => s.n1, 0],
      U1: ["Sol iç enerji", "br", (s) => ((s.T1 + 273) * s.n1) / 1000, 1],
      T2: ["Sağ sıcaklık", "°C", (s) => s.T2, 0],
      n2: ["Sağ tanecik", "", (s) => s.n2, 0],
      U2: ["Sağ iç enerji", "br", (s) => ((s.T2 + 273) * s.n2) / 1000, 1],
    },
    gr: ["n1", "U1"],
    step(s, dt) {
      s.p ??= [0, 1].map(() => [...Array(100)].map(() => [rnd() * 290, rnd() * 300, rnd() * TAU]))
      s.p.forEach((K2, j) => {
        const v = 20 + (j ? s.T2 : s.T1) * 2.6
        for (const p of K2) {
          p[0] += cos(p[2]) * v * dt
          p[1] += sin(p[2]) * v * dt
          if (p[0] < 0 || p[0] > 290) {
            p[2] = PI - p[2]
            p[0] = clamp(p[0], 0, 290)
          }
          if (p[1] < 0 || p[1] > 300) {
            p[2] = -p[2]
            p[1] = clamp(p[1], 0, 300)
          }
        }
      })
    },
    draw(s) {
      ;[0, 1].forEach((j) => {
        const x = 60 + j * 330,
          Tm = j ? s.T2 : s.T1,
          n = j ? s.n2 : s.n1,
          c = isil(0.1 + Tm / 125)
        R(x - 10, 60, 330, 330, alfa(c, 0.22), 12)
        C(x + 155, 225, 0, "#fff")
        X.strokeStyle = "#dfe7ff"
        X.lineWidth = 5
        X.beginPath()
        X.moveTo(x - 10, 50)
        X.lineTo(x - 10, 390)
        X.lineTo(x + 320, 390)
        X.lineTo(x + 320, 50)
        X.stroke()
        ;(s.p?.[j] || []).slice(0, n).forEach((p) => top_(x + 10 + p[0], 72 + p[1], 8, c))
        E(Tm + " °C", x + 155, 418, "#fff", K.ink, 18)
      })
      cubuk(
        745,
        60,
        140,
        330,
        [
          ["Sol", ((s.T1 + 273) * s.n1) / 1000, isil(0.1 + s.T1 / 125)],
          ["Sağ", ((s.T2 + 273) * s.n2) / 1000, isil(0.1 + s.T2 / 125)],
        ],
        38,
      )
      E("iç enerji", 815, 418)
    },
    gor: [
      yapT(
        "Aynı sıcaklık, farklı tanecik sayısı kur. İç enerjileri karşılaştır.",
        (s) => s.T1 == s.T2 && s.n1 != s.n2,
        { T1: 50, T2: 50, n1: 20, n2: 90 },
      ),
      yapT(
        "Soğuk kabın iç enerjisi, sıcak kabınkinden büyük olsun.",
        (s) => s.T2 < s.T1 - 20 && (s.T2 + 273) * s.n2 > (s.T1 + 273) * s.n1,
        { T1: 90, n1: 20, T2: 10, n2: 90 },
      ),
      yapT(
        "Meydan okuma: sıcaklıkları en az 40 °C farklı olsun ama iç enerjileri arasında 1 birimden az fark olsun.",
        (s) => abs(s.T1 - s.T2) >= 40 && abs((s.T1 + 273) * s.n1 - (s.T2 + 273) * s.n2) < 1000,
        { T1: 95, n1: 80, T2: 15, n2: 100 },
      ),
    ],
    son: "Sıcaklık, taneciklerin ortalama kinetik enerjisinin göstergesidir. İç enerji bütün taneciklerin enerjilerinin toplamıdır ve madde miktarına da bağlıdır. Isı ise sıcaklık farkı nedeniyle aktarılan enerjidir. (Modelde iç enerji, tanecik sayısı × mutlak sıcaklık alınmıştır.)",
    fm: "Sıcaklık ~ ortalama kinetik enerji,  iç enerji = toplam",
    an: [
      [
        "“Bu çorbada çok ısı var.” cümlesinin bilimsel düzeltmesi hangisidir?",
        [
          "Bu çorbanın iç enerjisi yüksek",
          "Bu çorbanın ısısı 80 °C",
          "Çorba ısı saklıyor",
          "Çorbanın sıcaklığı kaloridir",
        ],
        "Isı, aktarılmakta olan enerjidir; bir cismin içinde bulunmaz.",
      ],
      [
        "Bir bardak kaynar su göle dökülüyor. Isı hangi yönde akar?",
        [
          "Bardaktaki sudan göle",
          "Gölden bardaktaki suya, çünkü gölün iç enerjisi büyük",
          "Akmaz",
          "İki yönde eşit",
        ],
        "Isının yönünü iç enerji değil, sıcaklık farkı belirler.",
      ],
    ],
    gun: "Kıvılcımın yakmaması buna örnektir: sıcaklığı binlerce derece ama tanecik sayısı çok azdır.",
  })

  const MD = {
    su: ["Su", 4186, "#2f8fe8"],
    yg: ["Zeytinyağı", 1970, "#c9a81e"],
    ku: ["Kum", 800, "#d8b878"],
    al: ["Alüminyum", 900, "#b9c4d8"],
    fe: ["Demir", 450, "#7c86a0"],
    cu: ["Bakır", 385, "#d0763a"],
  }
  SIM("ozisi", {
    g,
    u,
    k: "FİZ.9.4.2",
    ad: "Kumsal neden yakar?",
    bg: "lab",
    bag: "Temmuz öğlesinde Antalya’da kum ayağını yakıyor, deniz ise serin. İkisi de aynı Güneş’in altında. 500 W’lık bir ısıtıcıyla nedenini ölçeceksin.",
    soru: "Eşit ısı alan maddelerin sıcaklığı neden farklı artar?",
    tah: [
      "Eşit kütleli su ve demire eşit ısı veriliyor. Hangisinin sıcaklığı daha çok artar?",
      ["Demirin", "Suyun", "Eşit artar", "İkisi de değişmez"],
      "Demirin öz ısısı küçük olduğundan daha çabuk ısınır.",
    ],
    v: () => ({ k: "ku", m: 1, t: 0, on: 0, h: [[0, 20, 20]] }),
    rs: 1,
    ui: [
      ["b", "on", "Isıtıcıyı aç / kapat"],
      ["c", "k", "Madde", Object.entries(MD).map(([k, v]) => [k, v[0]])],
      ["s", "m", "Kütle", 0.5, 3, 0.5, "kg"],
    ],
    act: { on: (s) => (s.on = !s.on) },
    ol: {
      m: ["Kütle", "kg", (s) => s.m],
      t: ["Süre", "s", (s) => s.t, 0],
      Q: ["Verilen ısı", "kJ", (s) => 0.5 * s.t, 1],
      dT: ["Sıcaklık artışı", "°C", (s) => (500 * s.t) / (MD[s.k][1] * s.m), 1],
      c: ["Q / (m·ΔT)", "J/kg°C", (s) => (s.t > 1 ? MD[s.k][1] : null), 0],
    },
    gz: "c",
    gr: ["dT", "Q"],
    step(s, dt) {
      if (!s.on) return
      const d = (500 * s.t) / (MD[s.k][1] * s.m)
      if (d >= 78 || s.t >= 600) {
        s.on = 0
        return
      }
      s.t += dt * 10
      iz(s, s.t, 20 + (500 * s.t) / (MD[s.k][1] * s.m), 20 + (500 * s.t) / (4186 * s.m))
    },
    draw(s) {
      const Tm = 20 + (500 * s.t) / (MD[s.k][1] * s.m),
        x = 230,
        c = G_(s, "c") ? "#9a7fd0" : MD[s.k][2],
        h = 40 + s.m * 48
      R(x - 90, GY - 24, 180, 24, "#3a4570", 6)
      R(x - 74, GY - 30, 148, 7, s.on ? mix("#ff3b1a", "#ffb02e", 0.5 + 0.5 * sin(zaman * 9)) : "#8a94b3", 3)
      const y = GY - 30
      R(x - 70, y - h, 140, h, mix(c, "#ff4a20", (Tm - 20) / 160), 6)
      L(
        [
          [x - 76, y - 200],
          [x - 76, y],
          [x + 76, y],
          [x + 76, y - 200],
        ],
        "#5b688f",
        5,
      )
      if (s.on)
        for (let i = 0; i < 5; i++) {
          const f = (zaman * 0.8 + i / 5) % 1
          L(
            [
              [x - 50 + i * 25, y - h - 10 - f * 40],
              [x - 44 + i * 25, y - h - 24 - f * 40],
            ],
            alfa("#e8412a", 1 - f),
            4,
          )
        }
      R(x + 40, 90, 16, y - 140, "#fff", 8)
      const H = (Tm / 100) * (y - 180)
      R(x + 44, y - 60 - H, 8, H, K.kir, 4)
      C(x + 48, y - 54, 13, K.kir)
      E(N(Tm, 1) + " °C", x + 110, y - 64 - H, "#e8412a", "#fff", 18)
      plot(
        430,
        70,
        430,
        270,
        [ser(s, 1, K.kir, G_(s, "c") ? "bilinmeyen" : MD[s.k][0]), ser(s, 2, K.mav, "aynı kütlede su")],
        { xl: "süre (s)", yl: "sıcaklık (°C)", x1: max(120, s.t), y0: 0, y1: 100 },
      )
      E("Zaman 10 kat hızlı akar", 645, 366, "#ffd24a", K.ink, 14)
    },
    gor: [
      yapT("Isıtıcıyı aç ve kumu en az 20 °C ısıt.", (s) => (500 * s.t) / (MD[s.k][1] * s.m) > 20, {}, 6, "on"),
      olcT("Aynı maddede üç farklı kütleyi 100 s’den fazla ısıtıp kaydet.", "m", [1, 2, 3], 11, "on"),
      yapT(
        "Suya geç ve 200 s ısıt. Kumla karşılaştır.",
        (s) => s.k == "su" && s.t > 200,
        { k: "su", m: 1 },
        21,
        "on",
      ),
    ],
    son: "Sıcaklık artışı verilen ısıyla doğru, kütle ve öz ısıyla ters orantılıdır. Suyun öz ısısı kumun yaklaşık beş katıdır; bu yüzden deniz geç ısınır, geç soğur.",
    fm: "Q = m · c · ΔT,  C = m · c",
    an: [
      [
        "Q-ΔT grafiğinde eşit kütleli K ve L maddelerinden K’nin doğrusu daha dik. Hangisi doğrudur?",
        [
          "K’nin öz ısısı daha büyüktür",
          "K daha çabuk ısınır",
          "L’nin ısı sığası daha büyüktür",
          "K’nin ilk sıcaklığı büyüktür",
        ],
        "Eğim m·c’dir. K’yi 1 °C ısıtmak daha çok ısı ister.",
      ],
      [
        "Kıyı şehirlerinde gece-gündüz sıcaklık farkının az olması neyle açıklanır?",
        [
          "Suyun öz ısısının büyük olmasıyla",
          "Suyun öz ısısının küçük olmasıyla",
          "Denizin tuzlu olmasıyla",
          "Rakımın düşük olmasıyla",
        ],
        "Deniz gündüz çok ısı alır, gece yavaş verir.",
      ],
    ],
    gun: "Araba motorlarının ve kaloriferin suyla çalışması, suyun az ısınarak çok enerji taşımasındandır.",
  })

  SIM("haldeg", {
    g,
    u,
    k: "FİZ.9.4.3",
    ad: "Buzdan buhara",
    bg: "lab",
    bag: "Makarnan kaynarken ocağı sonuna kadar açıyorsun ama termometre 100 °C’den yukarı çıkmıyor. Peki o kadar enerji nereye gidiyor?",
    soru: "Hâl değişimi sırasında ısı verilirken sıcaklık neden sabit kalır?",
    tah: [
      "0 °C’deki buz erirken sıcaklığı nasıl değişir?",
      ["Eriyene kadar sabit kalır", "Sürekli artar", "Önce azalır", "Yarısı eriyince artar"],
      "Enerji, tanecikler arası bağları gevşetmeye harcanır.",
    ],
    v: () => ({ m: 200, p: 800, Q: 0, on: 0, h: [[0, -20]] }),
    rs: 1,
    ui: [
      ["b", "on", "Ocağı aç / kapat"],
      ["s", "m", "Buzun kütlesi", 100, 400, 100, "g"],
      ["s", "p", "Ocağın gücü", 400, 2000, 400, "W"],
    ],
    act: { on: (s) => (s.on = !s.on) },
    hl(s) {
      const m = s.m / 1000
      let q = s.Q
      const A = [m * 2090 * 20, m * 334000, m * 418600, m * 2260000]
      if (q < A[0]) return { T: -20 + q / (m * 2090), e: 0, b: 0, f: "buz ısınıyor" }
      q -= A[0]
      if (q < A[1]) return { T: 0, e: q / A[1], b: 0, f: "erime" }
      q -= A[1]
      if (q < A[2]) return { T: q / (m * 4186), e: 1, b: 0, f: "su ısınıyor" }
      q -= A[2]
      return { T: 100, e: 1, b: min(1, q / A[3]), f: "kaynama" }
    },
    ol: {
      m: ["Kütle", "g", (s) => s.m, 0],
      Q: ["Verilen ısı", "kJ", (s) => s.Q / 1000, 0],
      T: ["Sıcaklık", "°C", (s) => SID.haldeg.hl(s).T, 1],
      e: ["Eriyen", "%", (s) => SID.haldeg.hl(s).e * 100, 0],
      b: ["Buharlaşan", "%", (s) => SID.haldeg.hl(s).b * 100, 0],
    },
    gr: ["Q", "T"],
    step(s, dt) {
      if (!s.on) return
      const h = this.hl(s)
      if (h.b >= 1) {
        s.on = 0
        return
      }
      s.Q += s.p * dt * 40
      iz(s, s.Q / 1000, this.hl(s).T)
    },
    draw(s) {
      const h = this.hl(s),
        x = 220,
        y = GY - 46,
        w = s.m * 0.55 * (1 - h.b * 0.93)
      R(x - 100, GY - 20, 200, 20, "#3a4570", 6)
      if (s.on)
        for (let i = 0; i < 7; i++) {
          const a = 16 + s.p / 90 + sin(zaman * 17 + i * 2) * 5
          Pg(
            [
              [x - 66 + i * 20, GY - 22],
              [x - 56 + i * 20, GY - 22 - a],
              [x - 48 + i * 20, GY - 22],
            ],
            i % 2 ? "#1f8fe0" : "#ff7a1a",
          )
        }
      R(x - 80, y - w * h.e - h.e * 2, 160, w * h.e + 2, "#2f8fe8cc", 4)
      const n = 6
      for (let i = 0; i < n; i++) {
        const k = clamp((1 - h.e) * n - i, 0, 1) * 46 * sqrt(s.m / 250)
        if (k > 2)
          dondur(
            x - 44 + (i % 3) * 44,
            y - k / 2 - (i > 2 ? 46 * sqrt(s.m / 250) : 0) - w * h.e * 0.45,
            i * 0.3,
            () => {
              R(-k / 2, -k / 2, k, k, "#dff4ff", 5)
              R(-k / 2 + 4, -k / 2 + 4, k * 0.4, 5, "#fff", 2)
            },
          )
      }
      if (h.f == "kaynama" && s.on)
        for (let i = 0; i < 14; i++) {
          const f = (zaman * 1.4 + i * 0.37) % 1
          C(x - 66 + ((i * 47) % 132), y - f * w, 3 + f * 5, "#ffffffaa")
        }
      if (h.b > 0 && s.on)
        for (let i = 0; i < 9; i++) {
          const f = (zaman * 0.35 + i / 9) % 1
          C(
            x - 50 + ((i * 31) % 100) + sin(f * 8 + i) * 12,
            y - 190 - f * 130,
            12 + f * 22,
            alfa("#ffffff", 0.55 * (1 - f)),
          )
        }
      L(
        [
          [x - 86, y - 200],
          [x - 84, y],
          [x + 84, y],
          [x + 86, y - 200],
        ],
        "#5b688f",
        5,
      )
      E(h.f, x, y - 236, "#ffd24a", K.ink, 18)
      const m = s.m / 1000,
        t = (m * 2090 * 20 + m * 334000 + m * 418600 + m * 2260000) / 1000
      plot(410, 60, 460, 300, [ser(s, 1, K.kir, "ısınma eğrisi", { w: 4 })], {
        xl: "verilen ısı (kJ)",
        yl: "°C",
        x1: t,
        y0: -20,
        y1: 120,
      })
      E(N(h.T, 1) + " °C", 640, 388, "#e8412a", "#fff", 20)
    },
    gor: [
      yapT(
        "Ocağı aç, buzun yarısı eriyinceye kadar sıcaklığı izle.",
        (s) => SID.haldeg.hl(s).e >= 0.5,
        {},
        2.2,
        "on",
      ),
      yapT("Suyu kaynama noktasına ulaştır.", (s) => SID.haldeg.hl(s).T >= 99.9, {}, 5),
      yapT(
        "Gücü 2000 W yap ve tekrar kaynat: su 100 °C’yi aşabiliyor mu?",
        (s) => s.p == 2000 && SID.haldeg.hl(s).b > 0.1,
        { p: 2000 },
        3,
        "on",
      ),
    ],
    son: "Hâl değişimi sırasında sıcaklık sabittir; verilen ısı tanecikler arasındaki etkileşimi değiştirir. Gerekli ısı kütleye ve maddeye özgü hâl değişim ısısına bağlıdır. Ocağın gücü yalnızca süreyi kısaltır.",
    fm: "Q = m · L  (L_erime = 334 kJ/kg, L_buhar = 2260 kJ/kg)",
    an: [
      [
        "Isınma eğrisinde kaynama düzlüğü erime düzlüğünden yaklaşık 7 kat uzun. Bu neyi gösterir?",
        [
          "Buharlaşma ısısının erime ısısından çok daha büyük olduğunu",
          "Suyun kaynarken daha sıcak olduğunu",
          "Ocağın gücünün düştüğünü",
          "Kütlenin arttığını",
        ],
        "Aynı kütlede 2260/334 ≈ 6,8.",
      ],
      [
        "100 °C’lik buhar neden 100 °C’lik sudan daha ağır yanık yapar?",
        [
          "Deride yoğuşurken ayrıca büyük bir hâl değişim ısısı verdiği için",
          "Sıcaklığı daha yüksek olduğu için",
          "Daha ağır olduğu için",
          "Öz ısısı sudan büyük olduğu için",
        ],
        "Yoğuşma 2260 kJ/kg ek ısı açığa çıkarır.",
      ],
    ],
    gun: "Düdüklü tencere basıncı artırıp kaynama noktasını yükseltir; yemek bu yüzden çabuk pişer.",
  })

  SIM("isildenge", {
    g,
    u,
    k: "FİZ.9.4.4",
    ad: "Banyo suyunu ayarla",
    bg: "lab",
    bag: "Kardeşine 37 °C’lik banyo suyu hazırlaman gerekiyor. Elinde sıcak ve soğuk su var ama batarya bozuk. Kovaları doğru oranda karıştırmalısın.",
    soru: "Karışımın son sıcaklığı neden her zaman iki sıcaklığın arasında kalır?",
    tah: [
      "80 °C’de 1 kg su ile 20 °C’de 3 kg su karıştırılıyor. Son sıcaklık kaç °C olur?",
      ["35", "50", "65", "40"],
      "Verilen ısı alınan ısıya eşittir: 1·(80−T) = 3·(T−20) → T = 35.",
    ],
    v: () => ({ m1: 1, T1: 80, m2: 2, T2: 20, a: 0, t: 0, h: [] }),
    rs: 1,
    ui: [
      ["b", "kar", "Aradaki kapağı aç"],
      ["s", "m1", "Sıcak su kütlesi", 1, 5, 0.5, "kg"],
      ["s", "T1", "Sıcak su", 40, 90, 5, "°C"],
      ["s", "m2", "Soğuk su kütlesi", 1, 5, 0.5, "kg"],
      ["s", "T2", "Soğuk su", 5, 35, 5, "°C"],
    ],
    act: {
      kar: (s) => {
        s.a = 1
      },
    },
    td: (s) => (s.m1 * s.T1 + s.m2 * s.T2) / (s.m1 + s.m2),
    an_: (s) => {
      const d = SID.isildenge.td(s),
        k = exp(-s.t * 0.7)
      return [d + (s.T1 - d) * k, d + (s.T2 - d) * k]
    },
    ol: {
      m1: ["Sıcak kütle", "kg", (s) => s.m1],
      m2: ["Soğuk kütle", "kg", (s) => s.m2],
      a: ["Sıcak bölme", "°C", (s) => SID.isildenge.an_(s)[0], 1],
      b: ["Soğuk bölme", "°C", (s) => SID.isildenge.an_(s)[1], 1],
      Q: ["Aktarılan ısı", "kJ", (s) => s.m1 * 4.186 * (s.T1 - SID.isildenge.an_(s)[0]), 0],
    },
    gr: ["m2", "a"],
    step(s, dt) {
      if (s.a && s.t < 9) {
        s.t += dt
        iz(s, s.t, ...this.an_(s))
      }
    },
    draw(s) {
      const [a, b] = this.an_(s),
        x = 60,
        w = 360,
        H = (v) => v * 42,
        y = GY - 8
      const c = (T_) => isil(clamp(0.08 + T_ / 115, 0, 1)),
        ha = H(s.m1),
        hb = H(s.m2),
        hm = (ha + hb) / 2,
        k = min(1, s.t * 1.5),
        h1 = lerp(ha, hm, k),
        h2 = lerp(hb, hm, k)
      R(x, y - h1, w / 2, h1, c(a))
      R(x + w / 2, y - h2, w / 2, h2, c(b))
      if (s.a && k >= 1) R(x + w / 2 - 50, y - hm, 100, hm, gr(x + w / 2 - 50, 0, x + w / 2 + 50, 0, c(a), c(b)))
      L(
        [
          [x, 170],
          [x, y],
          [x + w, y],
          [x + w, 170],
        ],
        "#5b688f",
        6,
      )
      if (!s.a) R(x + w / 2 - 5, 165, 10, y - 165, "#26305a", 3)
      else if (a - b > 1) ok(x + w / 2 - 60, y - 30, x + w / 2 + 60, y - 30, "#fff", 7, "ısı")
      E(N(a, 1) + " °C", x + w / 4, 140, "#fff", K.kir, 20)
      E(N(b, 1) + " °C", x + (w * 3) / 4, 140, "#fff", K.mav, 20)
      plot(480, 70, 390, 280, [ser(s, 1, K.kir, "sıcak"), ser(s, 2, K.mav, "soğuk")], {
        xl: "süre (dk)",
        yl: "°C",
        x1: 9,
        y0: 0,
        y1: 100,
      })
      if (s.t > 7) E("Denge: " + N(this.td(s), 1) + " °C", 675, 382, "#0f8f5a", "#fff", 20)
    },
    gor: [
      yapT("Kapağı aç, sıcaklıklar eşitlenene kadar bekle.", (s) => s.t > 6.5, {}, 7, "kar"),
      olcT("Üç farklı soğuk su kütlesiyle denge sıcaklığını kaydet.", "m2", [1, 2, 4], 8.5, "kar"),
      yapT(
        "Meydan okuma: 37 °C’lik banyo suyu hazırla (±1 °C).",
        (s) => s.t > 6.5 && abs(SID.isildenge.td(s) - 37) <= 1,
        { m1: 2, T1: 80, m2: 5, T2: 20 },
        8.5,
        "kar",
      ),
    ],
    son: "Isı, sıcaktan soğuğa akar ve sıcaklıklar eşitlenince net akış durur. Isı kaybı yoksa verilen ısı alınan ısıya eşittir. Denge sıcaklığı kütlesi (ısı sığası) büyük olana daha yakındır.",
    fm: "m₁·c·(T₁ − T) = m₂·c·(T − T₂)",
    an: [
      [
        "20 °C’lik odada uzun süre duran metal ve tahta masaya dokunuluyor; metal daha soğuk geliyor. Neden?",
        [
          "Sıcaklıkları aynıdır ama metal elinden ısıyı daha hızlı alır",
          "Metalin sıcaklığı daha düşüktür",
          "Tahta ısı üretir",
          "Metal soğuk yayar",
        ],
        "Isıl dengedeler; fark ısı iletim hızındadır.",
      ],
      [
        "Ateş ölçerken cıvasız klasik termometre neden birkaç dakika bekletilir?",
        [
          "Termometre ile vücut ısıl dengeye gelsin diye",
          "Sıvı buharlaşsın diye",
          "Vücut soğusun diye",
          "Termometre ısınsın sonra soğusun diye",
        ],
        "Termometre kendi sıcaklığını gösterir; doğru okuma için denge gerekir.",
      ],
    ],
    gun: "Kombinin genleşme tankından çaya eklenen soğuk süte kadar her karışım aynı hesaba uyar.",
  })

  SIM("isiyol", {
    g,
    u,
    k: "FİZ.9.4.5",
    ad: "Kamp ateşi: üç yol",
    bg: "gecekir",
    bag: "Kaçkarlar’da kamp ateşinin başındasın. Yüzün ısınıyor, tenceredeki çorba dönüp duruyor, metal kaşığın sapı elini yakıyor. Üçü de ısı ama üçü de farklı yoldan geliyor.",
    soru: "Isının madde olmadan da ulaşabildiği yol hangisidir?",
    tah: [
      "Güneş’in ısısı Dünya’ya hangi yolla ulaşır?",
      ["Işıma", "İletim", "Taşınım", "Buharlaşma"],
      "Arada madde yoktur; ışıma boşlukta da yayılır.",
    ],
    v: () => ({ y: "isi", d: 2, k: "al", t: 0, T: null }),
    rs: 1,
    ui: [
      [
        "c",
        "y",
        "Aktarım yolu",
        [
          ["isi", "Işıma"],
          ["ilet", "İletim"],
          ["tas", "Taşınım"],
        ],
      ],
      ["s", "d", "Ateşe uzaklık (ışıma)", 1, 5, 0.5, "m"],
      [
        "c",
        "k",
        "Kaşık (iletim)",
        [
          ["al", "Alüminyum"],
          ["ce", "Çelik"],
          ["ta", "Tahta"],
        ],
      ],
    ],
    ol: {
      t: ["Süre", "s", (s) => s.t, 0],
      d: ["Uzaklık", "m", (s) => s.d],
      I: ["Yüze gelen ısı", "W/m²", (s) => (s.y == "isi" ? 3000 / s.d ** 2 : null), 0],
      S: ["Kaşık sapı", "°C", (s) => (s.y == "ilet" && s.T ? s.T[29] : null), 1],
    },
    gr: ["d", "I"],
    step(s, dt) {
      s.t += dt
      s.T ??= Array(30).fill(20)
      const D = { al: 110, ce: 17, ta: 0.4 }[s.k]
      for (let n = 0; n < 8; n++) {
        const T2 = s.T.slice()
        s.T[0] = 100
        for (let i = 1; i < 30; i++)
          s.T[i] =
            T2[i] +
            (D * (T2[i - 1] - 2 * T2[i] + (T2[i + 1] ?? T2[i])) - 0.02 * (T2[i] - 20)) * min(dt / 8, 0.0045)
      }
    },
    draw(s) {
      const x = 300,
        y = GY
      for (const a of [-0.35, 0.35]) dondur(x, y - 6, a, () => R(-75, -9, 150, 17, "#6b3f22", 8))
      for (let i = 0; i < 9; i++) {
        const h = 60 + 34 * sin(zaman * 9 + i * 1.7) + (4 - abs(i - 4)) * 17
        X.fillStyle = ["#ff4a1a", "#ff8a1a", "#ffd24a"][i % 3]
        X.beginPath()
        X.moveTo(x - 62 + i * 14, y - 12)
        X.quadraticCurveTo(x - 70 + i * 14, y - h * 0.6, x - 54 + i * 14 + sin(zaman * 7 + i) * 8, y - h)
        X.quadraticCurveTo(x - 34 + i * 14, y - h * 0.5, x - 40 + i * 14, y - 12)
        X.fill()
      }
      C(x, y - 60, 260, rg(x, y - 60, 260, "#ff8a1a55", "#ff8a1a00"))
      if (s.y == "isi") {
        const px = x + 70 + s.d * 95
        for (let i = 0; i < 5; i++) {
          const y0 = y - 60 - i * 22,
            p = []
          for (let q = x + 60; q < px - 26; q += 4) p.push([q, y0 + sin(q * 0.09 - zaman * 9) * 7])
          L(p, alfa("#ff5a3c", clamp(1.3 / s.d, 0.25, 1)), 4)
        }
        insan(px, y + 4, 150, mix("#1f4fe0", "#ff5a3c", 1 / s.d), { y: -1 })
        L(
          [
            [x, y + 26],
            [px, y + 26],
          ],
          "#fff",
          2,
        )
        E(N(s.d, 1) + " m", (x + px) / 2, y + 26)
        E(N(3000 / s.d ** 2, 0) + " W/m²", px, y - 176, "#ff5a3c", "#fff", 18)
      } else if (s.y == "ilet") {
        const T_ = s.T || Array(30).fill(20)
        X.save()
        for (let i = 0; i < 30; i++)
          R(x + 20 + i * 15, y - 120 - i * 2.4, 16, 15, isil(clamp((T_[i] - 10) / 100, 0, 1)))
        X.restore()
        C(x + 10, y - 112, 24, isil(0.9))
        for (const i of [6, 13, 20, 27]) {
          const e = T_[i] > 45
          C(x + 26 + i * 15, e ? y + 6 : y - 98 - i * 2.4, 8, "#ffd97a")
        }
        insan(x + 520, y + 4, 150, K.mav, { y: -1, kol: 0.9 })
        E(N(T_[29], 0) + " °C", x + 470, y - 214, "#fff", K.kir, 18)
        E("Mum damlaları 45 °C’de düşer", x + 260, y + 46, "#ffd24a")
      } else {
        const w = 240,
          yy = y - 150
        L(
          [
            [x - 150, y],
            [x - 70, y - 300],
          ],
          "#8a94c8",
          6,
        )
        L(
          [
            [x + 150, y],
            [x + 70, y - 300],
          ],
          "#8a94c8",
          6,
        )
        R(x - w / 2, yy - 150, w, 130, "#2f8fe8dd", 8)
        L(
          [
            [x - w / 2 - 4, yy - 170],
            [x - w / 2, yy - 18],
            [x + w / 2, yy - 18],
            [x + w / 2 + 4, yy - 170],
          ],
          "#c8d2ea",
          7,
        )
        for (let i = 0; i < 26; i++) {
          const a = zaman * 1.1 + (i * TAU) / 13,
            k = i % 2 ? 1 : -1,
            cx = x + k * 60,
            px = cx + k * cos(a) * 42,
            py = yy - 86 + sin(a) * 46
          C(px, py, 6, mix("#1c4fd0", "#ff5a3c", clamp((cos(a) < 0 ? 0.85 : 0.15) + 0.15 * sin(a), 0, 1)))
        }
        ok(x, yy - 36, x, yy - 132, "#ff5a3c", 6)
        ok(x + 106, yy - 132, x + 106, yy - 40, "#bfe3ff", 6)
        ok(x - 106, yy - 132, x - 106, yy - 40, "#bfe3ff", 6)
        E("ısınan su yükselir", x + 240, yy - 120)
        E("soğuk su alçalır", x + 240, yy - 60)
      }
    },
    gor: [
      olcT("Işımada üç farklı uzaklıkta ölçüm kaydet.", "d", [1, 2, 4]),
      yapT(
        "İletime geç, alüminyum kaşıkta mum damlalarının düşme sırasını izle.",
        (s) => s.y == "ilet" && s.T?.[13] > 45,
        { y: "ilet", k: "al" },
        22,
      ),
      yapT(
        "Tahta kaşığı 10 s dene: sap ısındı mı?",
        (s) => s.y == "ilet" && s.k == "ta" && s.t > 10,
        { y: "ilet", k: "ta" },
        10.5,
      ),
      yapT("Taşınımı seç ve akıntının yönünü izle.", (s) => s.y == "tas" && s.t > 3, { y: "tas" }, 3.2),
    ],
    son: "İletimde enerji komşu taneciklere titreşimle geçer, tanecikler yer değiştirmez. Taşınımda ısınan akışkanın kendisi hareket eder. Işımada enerji elektromanyetik dalgalarla, madde olmadan da taşınır ve uzaklaştıkça hızla azalır.",
    fm: "İletim: katı,  taşınım: sıvı-gaz,  ışıma: boşlukta da",
    an: [
      [
        "Termosun iki cam çeperi arasındaki hava boşaltılır ve cam aynalanır. Hangi yollar engellenir?",
        [
          "Boşluk iletim ve taşınımı, ayna ışımayı azaltır",
          "Boşluk ışımayı, ayna iletimi azaltır",
          "İkisi de yalnızca iletimi azaltır",
          "İkisi de yalnızca taşınımı azaltır",
        ],
        "Boşlukta tanecik yoktur; ayna ise ışımayı geri yansıtır.",
      ],
      [
        "Kalorifer peteği neden pencerenin altına ve alçağa konur?",
        [
          "Isınan hava yükselip odada dolaşım oluşturduğu için",
          "Işıma yalnızca aşağıya gittiği için",
          "Sıcak hava alçaldığı için",
          "Camdan ısı kazanmak için",
        ],
        "Taşınım akımı odayı dolaşır.",
      ],
    ],
    gun: "Klimanın yukarıya, peteğin aşağıya konması taşınımın sonucudur.",
  })

  const DV = {
    be: ["Beton", 1.7, "#a5adbd"],
    tu: ["Tuğla", 0.7, "#c4623a"],
    ah: ["Ahşap", 0.14, "#c98a4a"],
    ko: ["Taş yünü", 0.04, "#ffe08a"],
  }
  SIM("yalitim", {
    g,
    u,
    k: "FİZ.9.4.6",
    ad: "Erzurum’da sıcak ev",
    bg: "kar",
    bag: "Dışarısı −20 °C. Aynı sokaktaki iki evden birinin çatısında kar duruyor, diğerininki eriyip akmış. Termal kamerayla duvardan kaçan ısıyı göreceksin.",
    soru: "Faturayı düşürmek için hangi değişken en etkilidir?",
    tah: [
      "Duvar kalınlığı iki katına çıkarılırsa saniyede kaybedilen ısı ne olur?",
      ["Yarıya iner", "İki katına çıkar", "Değişmez", "Dörtte bire iner"],
      "İletim hızı kalınlıkla ters orantılıdır.",
    ],
    v: () => ({ k: "tu", d: 20, A: 60, Tdi: -20 }),
    ui: [
      ["c", "k", "Duvar malzemesi", Object.entries(DV).map(([k, v]) => [k, v[0]])],
      ["s", "d", "Duvar kalınlığı", 5, 40, 5, "cm"],
      ["s", "A", "Dış yüzey alanı", 20, 120, 10, "m²"],
      ["s", "Tdi", "Dış sıcaklık", -30, 20, 5, "°C"],
    ],
    ol: {
      k_: ["İletkenlik k", "W/m°C", (s) => DV[s.k][1]],
      d: ["Kalınlık", "cm", (s) => s.d, 0],
      A: ["Alan", "m²", (s) => s.A, 0],
      dT: ["Sıcaklık farkı", "°C", (s) => 22 - s.Tdi, 0],
      P: ["Isı kaybı", "W", (s) => (DV[s.k][1] * s.A * (22 - s.Tdi)) / (s.d / 100), 0],
    },
    gz: "k_",
    gr: ["d", "P"],
    draw(s) {
      const P = (DV[s.k][1] * s.A * (22 - s.Tdi)) / (s.d / 100),
        kc = clamp(log10(max(P, 30) / 100) / 2.3, 0, 1),
        w = 170 + s.A,
        x = 280,
        h = 190,
        y = GY,
        t = 8 + s.d * 0.8,
        g = G_(s, "k_") ? "#8b7fc0" : DV[s.k][2]
      Pg(
        [
          [x - w / 2 - 20, y - h],
          [x, y - h - 90],
          [x + w / 2 + 20, y - h],
        ],
        kc < 0.35 ? "#fff" : "#9a3a2a",
      )
      if (kc >= 0.35)
        for (let i = 0; i < 5; i++) {
          const f = (zaman * 0.5 + i / 5) % 1
          C(x - w / 2 + 20 + (i * w) / 5, y - h + 4 + f * h, 3, "#7fc4ff")
        }
      R(x - w / 2, y - h, w, h, g)
      R(x - w / 2 + t, y - h + t, w - 2 * t, h - t, "#ffdf9a")
      X.globalAlpha = 0.75
      R(x - w / 2 - 4, y - h, t * 0.6, h, isil(0.15 + kc * 0.8))
      R(x + w / 2 + 4 - t * 0.6, y - h, t * 0.6, h, isil(0.15 + kc * 0.8))
      X.globalAlpha = 1
      insan(x - 20, y, 96, K.mav)
      C(x + 40, y - 10, 20, rg(x + 40, y - 10, 30, "#ffb02e", "#ff4a1a"))
      E("22 °C", x, y - h + 34, "#fff", K.kir, 18)
      E(s.Tdi + " °C", x - w / 2 - 52, y - h - 20, "#fff", K.mav, 18)
      for (let i = 0; i < 4; i++) {
        const l = 14 + kc * 66,
          f = ((zaman * 0.8 + i * 0.25) % 1) * 10
        ok(
          x + w / 2 + 8 + f,
          y - 30 - i * 42,
          x + w / 2 + 8 + f + l,
          y - 30 - i * 42,
          isil(0.35 + kc * 0.6),
          4 + kc * 5,
        )
      }
      R(590, 70, 270, 290, "#fff", 12)
      T("Termal kamera", 610, 98, { b: 1, s: 18 })
      for (let i = 0; i < 60; i++) R(612 + i * 3.8, 116, 4, 20, isil(i / 60))
      L(
        [
          [612 + kc * 228, 110],
          [612 + kc * 228, 142],
        ],
        K.ink,
        4,
      )
      T("Kayıp güç", 610, 176, { s: 16 })
      T(N(P, 0) + " W", 610, 212, { s: 36, b: 1, c: P > 2500 ? K.kir : K.yes })
      T("Bir günde", 610, 260, { s: 16 })
      T(N((P * 24) / 1000, 0) + " kWh", 610, 288, { s: 26, b: 1 })
      T(kc < 0.35 ? "Çatıdaki kar duruyor." : "Çatıdaki kar eriyor.", 610, 332, { s: 16 })
    },
    gor: [
      olcT("Aynı malzemede dört farklı kalınlıkta ölçüm kaydet.", "d", [10, 20, 30, 40]),
      yapT("Taş yününe geç ve kaybı oku.", (s) => s.k == "ko", { k: "ko" }),
      yapT(
        "Meydan okuma: dışarısı −20 °C, alan 100 m² iken kaybı 1000 W’ın altına indir.",
        (s) => s.Tdi == -20 && s.A == 100 && (DV[s.k][1] * s.A * 42) / (s.d / 100) < 1000,
        { Tdi: -20, A: 100, k: "ko", d: 20 },
      ),
    ],
    son: "Isı iletim hızı; iletkenlik, yüzey alanı ve sıcaklık farkıyla doğru, kalınlıkla ters orantılıdır. Taş yünü gibi içinde durgun hava tutan malzemelerin iletkenliği çok küçüktür. (Model yalnızca duvardan iletimi hesaplar.)",
    fm: "Q / t = k · A · ΔT / d",
    an: [
      [
        "30 cm beton duvar mı, 5 cm taş yünü mü daha iyi yalıtır? (k: 1,7 ve 0,04)",
        ["5 cm taş yünü", "30 cm beton", "Eşittir", "Sıcaklık farkına bağlıdır"],
        "k/d: beton 1,7/0,30 ≈ 5,7; taş yünü 0,04/0,05 = 0,8. Küçük olan az iletir.",
      ],
      [
        "Aynı hacimli iki evden dağınık planlı olan daha çok ısı kaybediyor. Neden?",
        [
          "Dış yüzey alanı daha büyük olduğu için",
          "Tavanı alçak olduğu için",
          "İç sıcaklığı düşük olduğu için",
          "Duvarı ince olduğu için",
        ],
        "Kayıp yüzey alanıyla orantılıdır.",
      ],
    ],
    gun: "Mont kalınlığından çok, içinde tuttuğu durgun hava ısıtır; kuşların tüy kabartması da böyledir.",
  })
}
function vaci(s) {
  const A = s.A.map((v) => v * s.k),
    d = hypot(...A) * hypot(...s.B)
  return d ? deg(Math.acos(clamp((A[0] * s.B[0] + A[1] * s.B[1]) / d, -1, 1))) : 0
}
