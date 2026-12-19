import { IcosahedronGeometry } from "three"
import { loop, tau, sin, cos, PI } from "./biyoloji/forms.js"
import { jade, green, gold, rust, blue, aqua, plum, iris, place, cup, coil } from "./biyoloji/atlas.js"

function phage(c, cut = false) {
  if (!cut) {
    const geo = new IcosahedronGeometry(20, 0)
    const head = c.mesh(1, geo, iris)
    head.position.y = 25
    head.scale.y = 1.16
    const v = geo.attributes.position
    for (let i = 0; i < v.count; i += 3) {
      const points = loop(3, (_, j) => [v.getX(i + j), 25 + v.getY(i + j) * 1.16, v.getZ(i + j)])
      for (let j = 0; j < 3; j++) c.tube(1, [points[j], points[(j + 1) % 3]], 0.48, plum)
    }
  } else {
    cup(c, 1, 19, 22, 16, 1.8, iris, place(c, [0, 25, 0]))
    for (let i = -2; i <= 2; i++) coil(c, 2, [0, 25 + i * 5, i + 1], 13 - Math.abs(i) * 2, 4, 6, 0.68, rust)
  }
  c.tube(
    3,
    [
      [0, 8, 0],
      [0, 0, 0],
    ],
    [5, 3],
    gold,
  )
  c.tube(
    4,
    [
      [0, 1, 0],
      [0, -24, 0],
    ],
    3.2,
    blue,
  )
  loop(12, (_, i) => c.ring(4, [0, -2 * i, 0], 4, 1.15, i % 2 ? jade : aqua, [PI / 2, 0, 0]))
  c.tube(
    5,
    [
      [0, -23, 0],
      [0, -27, 0],
    ],
    [7, 9],
    plum,
  )
  loop(6, (t) => {
    const at = (r, y) => [r * cos(tau * t + 0.24), y, r * sin(tau * t + 0.24)]
    c.tube(6, [at(5, -25), at(22, -14)], 1.25, blue)
    c.ball(6, at(22, -14), 1.9, gold)
    c.tube(6, [at(22, -14), at(30, -43)], [1.2, 0.42], jade)
  })
}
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
}
export default {
  sources: ["Biyotik 2026 · 9. sınıf · BİKAF 1, s. 22"],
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
      "Halka biçimli katmanları karşılaştır.",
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
      labels: [1, 3, 4, 5, 6],
      hint: "Bakterileri konak olarak kullanan bir virüsün baş, kuyruk ve liflerini farklı açılardan incele.",
      eye: [0.23, 0.29, 1],
      draw: (c) => phage(c),
    },
    {
      name: "Baş kesiti",
      hash: "kesit",
      labels: [1, 2, 3, 4, 6],
      hint: "Kalıtsal maddeyi çevreleyen kapside yaklaş. Virüslerin sitoplazması ve ribozomu yoktur.",
      draw: (c) => phage(c, true),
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
