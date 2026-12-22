import { loop, tau } from "./biyoloji/forms.js"
import { jade, green, gold, rust, aqua, iris, place, cup, coil } from "./biyoloji/atlas.js"
import { phage, phageSource } from "./biyoloji/faj.js"

function envelope(c) {
  cup(c, 7, 32, 32, 30, 2.6, aqua)
  cup(c, 10, 23, 23, 21, 2, iris)
  coil(c, 9, [0, 0, 0], 15, 12, 12, 1.4, rust)
  coil(c, 9, [0, 0, 1], 10, 6, 8, 1.1, gold)
  loop(28, (t) => {
    const g = place(c, [0, 0, 0], 1, tau * t)
    c.tube(
      8,
      [
        [0, 32, 0],
        [0, 41, 0],
      ],
      1.3,
      jade,
      g,
    )
    for (let j = -1; j <= 1; j++) c.ball(8, [2 * j, 42, 0], [1.5, 3, 2], green, [0, 0, -j * 0.42], g)
  })
  // Kapsit işareti kesik kenarda dursun; kutu ortası RNA'nın arkasındaki duvara düşüyor.
  c.pin(10, [18.8, -13.2, 1.9])
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 1, s. 22", phageSource],
  parts: [
    [
      1,
      "Baş",
      "Kapsit",
      "Bakteriyofaj",
      "Protein alt birimlerinin oluşturduğu kılıf kalıtsal maddeyi çevreler.",
      "Başın çok yüzlü biçimini döndürerek incele.",
    ],
    [
      2,
      "DNA",
      "Genom",
      "Bakteriyofaj",
      "Bu fajın kalıtsal maddesi DNA’dır.",
      "Kılıfın içindeki kıvrımlı ipliği bul.",
    ],
    [
      3,
      "Boyun",
      "Bağlantı",
      "Bakteriyofaj",
      "Baş ve kuyruk arasında yer alır.",
      "Geniş baştan dar kuyruğa geçişi izle.",
    ],
    [
      4,
      "Kuyruk kılıfı",
      "Protein kılıf",
      "Bakteriyofaj",
      "Bazı fajlarda merkezî tüpü çevreler.",
      "Sarmal biçimde dizilen protein alt birimlerini incele.",
    ],
    [
      5,
      "Taban plağı",
      "Bazal plaka",
      "Bakteriyofaj",
      "Kuyruk liflerinin bağlandığı bölümdür.",
      "Lifleri merkeze kadar izle.",
    ],
    [
      6,
      "Kuyruk lifleri",
      "Tutunma",
      "Bakteriyofaj",
      "Yüzeylerin tanınmasında rol alan protein uzantılarıdır.",
      "Altı lifin taban plağından çıkışına bak.",
    ],
    [
      11,
      "Kuyruk tüpü",
      "İç kanal",
      "Bakteriyofaj",
      "Faj DNA’sı bu tüpün içinden geçerek bakteriye girer.",
      "Kesitte yeşil kılıfın içindeki mavi tüpü bul.",
    ],
    [
      12,
      "Kısa lifler",
      "Tutunma",
      "Bakteriyofaj",
      "Taban plağının altındaki kısa lifler fajın hücreye sıkıca bağlanmasını sağlar.",
      "Kısa lifleri eklemli uzun kuyruk lifleriyle karşılaştır.",
    ],
    [
      7,
      "Zarf",
      "Lipit örtü",
      "Zarflı virüs",
      "Bazı virüslerde protein kılıfın dışında lipit içeren bir zar bulunur.",
      "Zarf ile kapsidi ayrı ayrı incele.",
    ],
    [
      8,
      "Yüzey proteini",
      "Glikoprotein",
      "Zarflı virüs",
      "Zarftan dışa doğru uzanır.",
      "Zarfın etrafındaki dallanmış yapıları bul.",
    ],
    [
      9,
      "RNA",
      "Genom",
      "Zarflı virüs",
      "Bu şematik örnekte kalıtsal madde RNA’dır.",
      "Virüslerde genom DNA veya RNA olabilir.",
    ],
    [
      10,
      "Protein kılıf",
      "Kapsit",
      "Zarflı virüs",
      "Genomu çevreleyen protein yapısıdır.",
      "İç ve dış katmanların konumunu karşılaştır.",
    ],
  ],
  views: [
    {
      name: "Bakteriyofaj",
      hash: "faj",
      labels: [1, 3, 4, 5, 6, 12],
      hint: "T4 bakteriyofajının çok yüzlü başını, kuyruk kılıfını ve taban plağından çıkan liflerini incele.",
      eye: [-0.11, 0.28, 1],
      draw: (c) => phage(c),
    },
    {
      name: "Baş kesiti",
      hash: "kesit",
      labels: [1, 2, 3, 4, 11, 12],
      hint: "Başın içinde paketlenmiş DNA’yı bul. Kuyruk kılıfının kesitinde ortadaki tüpü izle.",
      draw: (c) => phage(c, { cut: true }),
    },
    {
      name: "Zarflı virüs",
      hash: "zarf",
      labels: [7, 8, 9, 10],
      hint: "Dıştaki lipit zarfı, içerideki protein kılıfı ve RNA’yı ayırt et.",
      eye: [0.32, 0.2, 1],
      draw: envelope,
    },
  ],
}
