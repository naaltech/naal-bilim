export const experiments = [
  {
    name: "Çift yarık",
    hint: "Dalga boyu arttıkça perdedeki aydınlık saçaklar nasıl değişiyor?",
    fields: [
      ["Dalga boyu", 400, 700, 540, "nm"],
      ["Yarıklar arası uzaklık", 100, 400, 200, "µm"],
    ],
  },
  {
    name: "Işığın kırılması",
    hint: "Lazeri sürükle. Işın havadan hangi ortama geçerken normale daha çok yaklaşıyor?",
    fields: [
      ["Gelme açısı", 0, 85, 48, "°"],
      ["İkinci ortam", 0, 2, 1, ["Hava", "Su", "Cam"]],
    ],
  },
  {
    name: "Kütle çekimi",
    hint: "Gezegeni çizime dokunarak yerleştir. Başlangıç hızını dairesel yörünge hızına göre değiştir.",
    fields: [
      ["Başlangıç uzaklığı", 60, 150, 116, "birim"],
      ["Başlangıç hızı", 80, 102, 92, "%"],
    ],
  },
  {
    name: "Basit sarkaç",
    hint: "İpi uzat. Küçük açılarda bir tam salınımın süresi nasıl değişiyor?",
    fields: [
      ["İp uzunluğu", 20, 200, 120, "cm"],
      ["Yer çekimi", 0, 2, 1, ["Ay", "Dünya", "Jüpiter"]],
    ],
  },
  {
    name: "Renklerin fiziği",
    hint: "Üç ışığı üst üste düşür. Ortada beyaz ışık elde edebilir misin?",
    fields: [
      ["Kırmızı", 0, 255, 255, ""],
      ["Yeşil", 0, 255, 210, ""],
      ["Mavi", 0, 255, 120, ""],
    ],
  },
  {
    name: "Doppler etkisi",
    hint: "Sesi aç. Kaynak gözlemcinin yanından geçerken duyduğun ses nasıl değişiyor?",
    fields: [
      ["Kaynak frekansı", 200, 700, 440, "Hz"],
      ["Hız", 5, 100, 50, "m/s"],
    ],
  },
  {
    name: "Doğal seçilim",
    hint: "Zemini değiştir. Daha iyi gizlenen güvelerin üreme avantajı nesiller boyunca nasıl birikiyor?",
    fields: [
      ["Zemin", 0, 2, 0, ["Açık", "Nötr", "Koyu"]],
      ["Seçilim şiddeti", 0, 50, 20, "%"],
    ],
  },
  {
    name: "İnsan beyni",
    href: "/laboratuvar/beyin",
  },
  {
    name: "İnsan gözü",
    href: "/laboratuvar/goz",
  },
  {
    name: "İnsan kulağı",
    href: "/laboratuvar/kulak",
  },
  {
    name: "Nöron ve sinaps",
    href: "/laboratuvar/noron",
  },
  {
    name: "Omurilik ve refleks yayı",
    href: "/laboratuvar/omurilik",
  },
] as const
