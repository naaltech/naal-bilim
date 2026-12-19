import { atlas } from "@/lib/atlas/main"
import { anatomy, visible, frame, sampleTarget, destination } from "./model"
import { engraving } from "./ink"
import { modes, mobile, parts, chapters, order } from "./data"
import { setup, changed, tick, reset } from "./controls"
import view0 from "@/assets/noron/view0.webp?url"
import view1 from "@/assets/noron/view1.webp?url"
import view2 from "@/assets/noron/view2.webp?url"
import view3 from "@/assets/noron/view3.webp?url"
import view4 from "@/assets/noron/view4.webp?url"
import structure from "@/assets/noron/yapi.webp?url"
import impulse from "@/assets/noron/iletim.webp?url"
import synapse from "@/assets/noron/sinaps.webp?url"
import "./neuron.css"

const links = [
  ["Gövdeye dön", 0],
  ["Gövde kesitine in", 1],
  ["Miyelin katlarını incele", 2],
  ["İyon geçişini izle", 3],
  ["Sinapsı incele", 4],
]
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
  destination,
  sampleTarget,
  adjust() {},
  hashes: ["noron", "govde", "miyelin", "impuls", "sinaps"],
  pictures: [view0, view1, view2, view3, view4],
  isLandmark: () => false,
  subtitle: (p) => p.latin,
  matches: (id, want) => id === want,
  regionAt: (pick) => pick.object.userData.id,
  describe(p) {
    const id = p.id
    const next =
      id === 2 || id === 3
        ? 1
        : [5, 6, 7, 14, 15].includes(id)
          ? 2
          : [8, 9, 12].includes(id) || id >= 21
            ? 4
            : [1, 4].includes(id) || id >= 16
              ? 3
              : 0
    const [title, mode] = links[next]
    const key =
      id === 27
        ? '<a class="neural-more" href="/laboratuvar/omurilik#diz">Diz refleksini incele →</a>'
        : `<button class="neural-more" data-mode="${mode}">${title} →</button>`
    return { group: p.group, inspect: "Tek başına incele", back: "Modelde göster", key }
  },
  title: "Nöron ve sinaps",
  instructions: `<p>Bir yapıyı seç. <b>Tek başına incele</b> ile onu ayır. Gövde görünümünde çekirdeğin çevresindeki organelleri incele.</p>
  <p><b>Nöron</b> görünümünde uyarı ver. Sarı işaret önce dendritlerden gelen etkiyi, ardından akson boyunca ilerleyen impulsu gösterir. Akson çapını sabit tutup miyelinli ve miyelinsiz iletimin süresini karşılaştır. <b>Miyelin</b> kesitinde kılıfın katlarına ve iki hücre arasındaki boğuma bak.</p>
  <p><b>İmpuls</b> görünümünde uyarı şiddetini değiştir. Eğrinin yüksekliği ve impuls sayısı nasıl değişiyor? <b>Sinaps</b> görünümünde sarı habercilerin alıcı hücreye ulaşmasını izle. Zaman çubuğunu sürükleyerek her aşamayı durdurabilirsin.</p>`,
  sources: `<p>Biyotik 2026 Biyoloji Konu Anlatım Föyleri 3, s. 4–9 temel alındı. Kitap çizimleri s. 5, 6 ve 9’dan alındı. Genel görünümde çok kutuplu bir nöron, miyelin kesitinde çevresel sinir lifi, sinapsta iki nöron arasındaki kimyasal iletim örneği gösterilir.</p>
  <p>Renkler, büyüklük oranları, iyon ve impuls sayıları ile süreler şematiktir. Zar potansiyeli eğrisi bir örnektir. İyon kanallarının biçimi ve keseciklerin hareketi sadeleştirildi.</p>
  <p><a href="https://www.ncbi.nlm.nih.gov/books/NBK441977/" target="_blank">NCBI · Nöronun yapısı</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK544316/" target="_blank">NCBI · Schwann hücreleri</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK546639/" target="_blank">NCBI · Aksiyon potansiyeli</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK11009/" target="_blank">NCBI · Sinaptik iletim</a></p>`,
  plates: [
    ["Nöronun yapısı · s. 5", structure, 2],
    ["İmpuls iletimi · s. 6", impulse, 16],
    ["Kimyasal sinaps · s. 9", synapse, 22],
  ],
  book: "Biyotik · Föy 3",
  action: "Modelde incele",
})
