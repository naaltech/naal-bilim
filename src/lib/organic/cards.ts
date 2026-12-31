// Kimya dizinindeki Organik Kimya 3B bölümleri
const cards = [
  [
    "molekul",
    "Organik Moleküller",
    "224 molekülü üç boyutlu incele: alkan, alken, alkin, alkol, aldehit, keton, asit, ester, amin, polimer",
  ],
  ["izomer", "İzomerler", "Yapı, cis-trans ve optik izomerleri yan yana karşılaştır"],
  ["hibrit", "Hibritleşme", "sp, sp² ve sp³ hibrit orbitallerinin oluşumunu aşama aşama gör"],
  [
    "vsepr",
    "VSEPR: Molekül Geometrisi",
    "Bağ ve ortaklanmamış elektron çiftlerini değiştir, molekülün biçimini izle. Polar, apolar, bağ açısı",
  ],
  [
    "tepkime",
    "3B Organik Tepkimeler",
    "Yanma, katılma, yer değiştirme, esterleşme ve polimerleşmede bağların değişimini izle",
  ],
  ["kur", "Molekül Kur", "Hidrojenlerin yerine grup bağlayarak kendi molekülünü oluştur"],
] as const

export const organicCards = cards.map(([id, name, description]) => ({
  slug: "organik-" + id,
  discipline: "kimya",
  category: "Organik 3B",
  name,
  description: description + " organik kimya 3B model",
  grade: "12. sınıf",
  href: "/laboratuvar/organik?bolum=" + id,
  cover: "/organik/bolum-" + id + ".webp",
}))
