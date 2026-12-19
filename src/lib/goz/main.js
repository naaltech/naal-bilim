import { atlas } from "@/lib/atlas/main"
import { anatomy, adjust } from "./model.js"
import { engraving } from "./ink.js"
import { parts, chapters, order, modes, mobile } from "./data.js"
import section from "@/assets/goz/kesit.webp?url"
import light from "@/assets/goz/isik.webp?url"
import { transition } from "./transitions.js"
import view0 from "@/assets/goz/view0.webp?url"
import view1 from "@/assets/goz/view1.webp?url"
import view2 from "@/assets/goz/view2.webp?url"

import { visible, frame, destination, tissueId } from "./display"
import { setup, changed, tick, reset } from "./controls"
import "./eye.css"
import view3 from "@/assets/goz/view3.svg?url"
import view4 from "@/assets/goz/view4.svg?url"
import view5 from "@/assets/beyin/view0.webp?url"

atlas({
  anatomy,
  setup,
  changed,
  tick,
  reset,
  engraving,
  parts,
  chapters,
  order,
  modes,
  mobile,
  frame,
  visible,
  adjust,
  neutral: 50,
  hashes: ["kesit", "dis", "isik", "uyum", "retina", "yollar"],
  transition,
  pictures: [view0, view1, view2, view3, view4, view5],
  isLandmark: () => false,
  subtitle: (p) => p.latin,
  matches: (id, want) => id === want,
  regionAt: (pick) => pick.object.userData.id,
  sampleTarget: (mesh, id, target) => (!mesh.userData.decorative && mesh.userData.id === id ? target : null),
  intersection(hits, label) {
    const first = hits[0]
    if (first?.object.userData.id !== 11 || label === 11) return first
    const behind = hits.find((h) => h.object.userData.id !== 11)
    return behind && [12, 13, 15].includes(behind.object.userData.id) ? behind : first
  },
  destination,
  describe: (p) => ({
    group: p.group,
    inspect: [3, 12, 13, 23].includes(p.id)
      ? "Doku kesitine in"
      : p.id === 6
        ? "İrisle incele"
        : p.id === 44
          ? "Diskleri incele"
          : "Tek başına incele",
    key:
      p.id >= 41 && p.id <= 43
        ? '<a class="atlas-next" href="/laboratuvar/beyin#' +
          [8, 8, 4, 15][p.id - 40] +
          '">Beyin atlasında aç →</a>'
        : tissueId(p.id)
          ? '<button class="atlas-next" data-mode="4">Retinayı keşfet →</button>'
          : p.id === 14
            ? '<button class="atlas-next" data-mode="5">Beyne kadar izle →</button>'
            : [7, 8, 9, 20, 21, 22].includes(p.id)
              ? '<button class="atlas-next" data-mode="3">Göz uyumunu incele →</button>'
              : "",
    back: "Modelde göster",
  }),
  title: "İnsan gözü",
  instructions: `<p>Bir yapıyı veya etiketini seç. <b>Tek başına incele</b> ile yapıyı çevresinden ayır. Renk paletiyle tabakaları belirginleştir.</p>
  <p><b>Dış görünüm</b> sekmesinde güneş düğmesine bas. Işık şiddetini artırıp azalttığında göz bebeği nasıl değişiyor?</p>
  <p><b>Işığın yolu</b> görünümünde ağacı sürükle. Tepe ve kökten gelen ışınları izle. Işınlar kornea ve mercekte kırılıp ağ tabakada odaklanır. Görme siniri buradan beyne sinirsel iletiler taşır.</p>
  <p><b>Göz uyumu</b> bölümünde ağacı yaklaştırıp merceğin önceki sınırıyla yeni şeklini karşılaştır. <b>Retina</b> bölümünde renk ve ışığı değiştir. Çubuğa yakınlaşarak disklerine ulaş.</p>
  <p><b>Görme yolları</b> bölümünde görme ve ışık refleksi arasında geçiş yap. Mavi ve turuncu çizgiler iki yana giden lifleri ayırır. Sarı işaretler sinyali izler.</p>`,
  sources: `<p>Göz küresi, Biyotik 2026 Biyoloji Konu Anlatım Föyleri 3, s. 10–13, 22, 28–29, 31 ile Föy 4 s. 9–10 ve Föy 5 s. 12 temel alınarak üç boyutlu modellendi. Kitap çizimleri 10. ve 12. sayfalardan alınmıştır. İnce tabakalar ve bağlar görünürlük için kalınlaştırıldı. Renkler, damarların dallanması ve ışınların izlediği yollar şematiktir.</p>
  <p>Hücre sayıları, odak uzaklıkları, renkler ve uyum süreleri şematiktir. Işın yolları öğretim amaçlıdır. Renk ve kör nokta gösterimleri tanı testi değildir. Korteks, beyin atlasında kullanılan FreeSurfer fsaverage verisinden alınmıştır.</p>
  <p><a href="https://www.ncbi.nlm.nih.gov/books/NBK546692/" target="_blank">NCBI · Retina</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK539843/" target="_blank">NCBI · Göz çukuru ve kaslar</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK537180/" target="_blank">NCBI · Işık refleksi</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK553189/" target="_blank">NCBI · Görme yolu</a>
  <a href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/refractive-errors/types-refractive-errors" target="_blank">NEI · Kırma kusurları</a>
  <a href="https://doi.org/10.1109/TVCG.2009.113" target="_blank">Machado ve ark. · Renk görme modeli</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK551668/figure/article-74122.image.f1/" target="_blank">NCBI · Göz anatomisi</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK53329/" target="_blank">NCBI · Gözün damarları</a></p>`,
  plates: [
    ["Gözün yapısı ve kısımları · s. 10", section, 3],
    ["Retinada ters görüntü · s. 12", light, 12],
  ],
  book: "Biyotik · Föy 3",
  action: "Modelde incele",
})
