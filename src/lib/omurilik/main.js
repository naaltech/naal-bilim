import { atlas } from "@/lib/atlas/main"
import { anatomy, adjust } from "./model"
import { engraving } from "./ink"
import { parts, chapters, order } from "./data"
import { frame, visible, mobile, modes, destination } from "./display"
import { setup, changed, tick } from "./controls"
import plate12 from "@/assets/omurilik/plate12.jpg?url"
import plate15 from "@/assets/omurilik/plate15.jpg?url"
import a from "@/assets/omurilik/view0.webp?url"
import b from "@/assets/omurilik/view1.webp?url"
import c from "@/assets/omurilik/view2.webp?url"
import d from "@/assets/omurilik/view3.webp?url"
import e from "@/assets/omurilik/view4.webp?url"
import "./style.css"

atlas({
  anatomy,
  adjust,
  engraving,
  parts,
  chapters,
  order,
  modes,
  mobile,
  frame,
  visible,
  destination,
  setup,
  changed,
  tick,
  reset: changed,
  hashes: ["omurilik", "kesit", "zarlar", "diz", "el"],
  pictures: [a, b, c, d, e],
  isLandmark: () => false,
  subtitle: (p) => p.latin,
  matches: (id, want) => id === want,
  regionAt: (pick) => pick.object.userData.id,
  sampleTarget(m, id, target) {
    if (m.userData.id !== id) return null
    if (m.userData.view === "full" && id === 9) return target.set(-104, 0, -21)
    return target
  },
  describe: (p) => ({
    group: p.group,
    inspect: "Tek başına incele",
    back: "Modelde göster",
    key:
      p.id === 15 || p.id === 16
        ? '<a class="spinal-next" href="/laboratuvar/noron#impuls">İmpulsu nöronda izle →</a>'
        : p.id === 17 || p.id === 26
          ? '<a class="spinal-next" href="/laboratuvar/noron#sinaps">Sinapsı incele →</a>'
          : p.id >= 18
            ? '<button class="spinal-next" data-mode="' + (p.id <= 22 ? 3 : 4) + '">Refleksi izle →</button>'
            : p.id === 1
              ? '<a class="spinal-next" href="/laboratuvar/beyin#kesit">Beyinle karşılaştır →</a>'
              : "",
  }),
  title: "Omurilik ve refleks yayı",
  instructions: `<p>Bir yapıyı ya da etiketini seç. <b>Tek başına incele</b> ile çevresindeki dokuları gizle. Renk paletiyle yapıları birbirinden ayır.</p>
  <p><b>Enine kesitte</b> üst taraf sırta, alt taraf karna bakar. <b>Zarlar</b> görünümünde ayırma düğmesiyle katmanların arasını aç.</p>
  <p><b>Diz refleksi</b> ve <b>El çekme</b> görünümlerinde uyarıyı başlat. Sarı işareti takip et. Mavi lif duyuyu taşır, kırmızı lif kasa gider. Yeşil ara nöronun iki devredeki etkisini karşılaştır. Kaydırıcıyla geri sarabilir veya bir aşamayı doğrudan seçebilirsin.</p>`,
  sources: `<p>Biyotik 2026 Biyoloji Konu Anlatım Föyü 4, s. 12–15 temel alındı. Kitap çizimleri 12. ve 15. sayfalardandır. Omurilikten bir bölüm gösteriliyor. Zarlar önden açıldı. Sinirler, damarlar, kaslar ve hücreler farklı ölçeklerde çizildi.</p>
  <p>Refleks yolları öğretim amacıyla sadeleştirildi ve yavaşlatıldı. Bacağa ve kola giden farklı omurilik düzeyleri ortak bir kesitle temsil ediliyor. Elin çekilmesinde birçok ara nöron görev alabilir. Beyne giden paralel yollar çizime alınmadı.</p>
  <p><a href="https://www.ncbi.nlm.nih.gov/books/NBK6229/" target="_blank">NCBI · Omurilik ve sinir kökleri</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK559056/" target="_blank">NCBI · Omurilik anatomisi</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK562238/" target="_blank">NCBI · Gerilme refleksi</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK11091/" target="_blank">NCBI · Geri çekme refleksi</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK28217/" target="_blank">NCBI · Ependim hücreleri</a></p>`,
  book: "Biyotik · Föy 4",
  action: "Modelde incele",
  plates: [
    ["Omuriliğin enine kesiti · s. 12", plate12, 2],
    ["Diz kapağı refleksi · s. 15", plate15, 18],
  ],
})
