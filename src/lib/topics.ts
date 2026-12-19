// Ad, bağlantı ve bölüm sırası hem laboratuvar hem de tam sayfa modeller için ortak.
export const topics = [
  [
    "deri",
    "Deri ve dokunma",
    "Duyu ve sinir sistemi",
    "Deri katmanlarında dokunma, basınç ve sıcaklık uyarılarını izle.",
  ],
  [
    "burun",
    "Burun ve koku",
    "Duyu ve sinir sistemi",
    "Burun boşluğundan koku soğancığına kadar koku duyusunu incele.",
  ],
  [
    "dil",
    "Dil ve tat",
    "Duyu ve sinir sistemi",
    "Dilin yüzeyinden tat tomurcuklarına ve alıcı hücrelere yaklaş.",
  ],
  [
    "cevresel",
    "Çevresel sinir sistemi",
    "Duyu ve sinir sistemi",
    "Vücuda dağılan sinirleri ve duyu ile hareket yollarını izle.",
  ],
  [
    "otonom",
    "Otonom sinir sistemi",
    "Duyu ve sinir sistemi",
    "Sempatik ve parasempatik sinirlerin organlar üzerindeki etkilerini karşılaştır.",
  ],
  [
    "hayvanlar",
    "Hayvanlarda sinir sistemi",
    "Duyu ve sinir sistemi",
    "Farklı hayvanlardaki sinir ağlarını ve merkezlerini karşılaştır.",
  ],
  [
    "iskelet",
    "İnsan iskeleti",
    "Destek ve hareket",
    "İskeleti döndürerek gövde, baş ve uzuv kemiklerini incele.",
  ],
  [
    "kemik",
    "Uzun kemik",
    "Destek ve hareket",
    "Uzun bir kemiğin kesitinde ilik boşluğunu ve farklı dokuları bul.",
  ],
  [
    "kemik-dokusu",
    "Kemik dokusu",
    "Destek ve hareket",
    "Osteonların yapısına, kemik hücrelerine ve damar kanallarına yaklaş.",
  ],
  [
    "kikirdak",
    "Kıkırdak dokusu",
    "Destek ve hareket",
    "Hiyalin, elastik ve fibröz kıkırdağın doku özelliklerini karşılaştır.",
  ],
  [
    "eklem",
    "Diz eklemi",
    "Destek ve hareket",
    "Diz hareket ederken eklem yüzeylerinin ve bağların konumunu izle.",
  ],
  [
    "kas",
    "Kas dokusu",
    "Destek ve hareket",
    "İskelet kası, kalp kası ve düz kas hücrelerinin yapılarını karşılaştır.",
  ],
  [
    "kasilma",
    "Kas kasılması",
    "Destek ve hareket",
    "Kas lifinden sarkomere yaklaşarak aktin ve miyozinin hareketini izle.",
  ],
  [
    "kol",
    "Antagonist kaslar",
    "Destek ve hareket",
    "Dirsek bükülüp açılırken pazı ve arka kol kasının çalışma ilişkisini incele.",
  ],
  [
    "kalp",
    "Kalp ve dolaşım",
    "İç organlar",
    "Kalbin boşlukları, kapakçıkları ve damarlar boyunca kanın yolunu izle.",
  ],
  [
    "akciger",
    "Akciğer ve alveoller",
    "İç organlar",
    "Hava yollarını izleyip alveollerdeki gaz alışverişine yaklaş.",
  ],
  [
    "bobrek",
    "Böbrek ve nefron",
    "İç organlar",
    "Böbreğin iç yapısını ve nefron boyunca madde taşınmasını incele.",
  ],
  [
    "sindirim",
    "Sindirim sistemi",
    "İç organlar",
    "Sindirim kanalından ince bağırsağın emilim yüzeyine yaklaş.",
  ],
  [
    "endokrin",
    "Endokrin sistem",
    "İç organlar",
    "İç salgı bezlerini ve hormonların hedefleriyle ilişkisini incele.",
  ],
  [
    "hucre",
    "İnsan hücresi",
    "Hücre ve bitki biyolojisi",
    "Hücre zarından çekirdeğe yaklaş. Mitokondrinin iç zarını ve salgı yolunu izle.",
  ],
  [
    "dna",
    "DNA ve protein sentezi",
    "Hücre ve bitki biyolojisi",
    "Çift sarmalı döndür. RNA sentezini ve ribozomda amino asitlerin birleşmesini izle.",
  ],
  [
    "bolunme",
    "Mitoz ve mayoz",
    "Hücre ve bitki biyolojisi",
    "Homolog kromozomlarla kardeş kromatitlerin ayrılmasını karşılaştır.",
  ],
  [
    "bitki",
    "Bitki ve fotosentez",
    "Hücre ve bitki biyolojisi",
    "Kökten yaprağa, yaprağın içinden kloroplasta yaklaş ve fotosentezi incele.",
  ],
] as const

const originals = [
  ["beyin", "İnsan beyni"],
  ["goz", "İnsan gözü"],
  ["kulak", "İnsan kulağı"],
  ["noron", "Nöron ve sinaps"],
  ["omurilik", "Omurilik ve refleks yayı"],
] as const
export const atlases = [...originals, ...topics].map(([slug, name, category]) => ({
  slug,
  name,
  category: category ?? "Duyu ve sinir sistemi",
  href: "/laboratuvar/" + slug,
}))
