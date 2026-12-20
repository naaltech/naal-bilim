import { atlas } from "@/lib/atlas/main"
import { anatomy } from "./model"
import { engraving } from "./ink"
import { parts, chapters, order } from "./data"
import { modes, mobile, frame, destination, visible, adjust, spiralTargets, s } from "./display"
import { setup, tick, changed, reset } from "./controls"
import "./style.css"
import view0 from "@/assets/kulak/view0.webp?url"
import view1 from "@/assets/kulak/view1.webp?url"
import view2 from "@/assets/kulak/view2.webp?url"
import view3 from "@/assets/kulak/view3.webp?url"
import view4 from "@/assets/kulak/view4.webp?url"
import view5 from "@/assets/kulak/view5.webp?url"

atlas({
  anatomy,
  engraving,
  parts,
  chapters,
  order,
  modes,
  mobile,
  frame,
  destination,
  visible,
  adjust,
  setup,
  tick,
  changed,
  reset,
  hashes: ["kesit", "kemikcikler", "ses", "salyangoz", "korti", "denge"],
  pictures: [view0, view1, view2, view3, view4, view5],
  isLandmark: () => false,
  subtitle: (p) => p.latin,
  matches: (id, want) => id === want,
  regionAt: (pick) => pick.object.userData.id,
  sampleTarget(mesh, id, target) {
    if (mesh.userData.decorative || mesh.userData.id !== id) return null
    return mesh.userData.spiral ? target.set(...spiralTargets[id]) : target
  },
  describe(p) {
    let target = ""
    if (p.id === 10) target = '<a href="/laboratuvar/beyin#3">Şakak lobunu incele →</a>'
    else if (p.id === 14) target = '<a href="/laboratuvar/beyin#7">Beyinciği incele →</a>'
    else if (p.id === 28 || p.id === 35) target = '<a href="/laboratuvar/noron#impuls">İmpulsu izle →</a>'
    else if (p.id === 9) target = '<button data-ear="axis">Üç kanalı incele →</button>'
    else if (p.id === 30) target = '<button data-ear="cells">Tüylü hücreleri incele →</button>'
    else if ([38, 39].includes(p.id)) target = '<button data-ear="axis">Eksen kesitine dön →</button>'
    else if (spiralTargets[p.id])
      target =
        s.mode === 3
          ? '<button data-ear="section">Enine kesiti incele →</button>'
          : '<button data-ear="axis">Eksen kesitini incele →</button>'
    else if (p.id <= 8) target = '<button data-mode="2">Sesi izle →</button>'
    return {
      group: p.group,
      inspect: p.id === 1 ? "Kepçeyi incele" : "Tek başına incele",
      back: "Modelde göster",
      key: target ? '<div class="ear-link">' + target + "</div>" : "",
    }
  },
  title: "İnsan kulağı",
  instructions: `<p>Yapıyı veya etiketini seçerek yakınlaş. <b>Bölümleri ayır</b> düğmesiyle kesitte dış, orta ve iç kulağı birbirinden uzaklaştırabilirsin.</p>
  <p><b>Kemikçikler</b> bölümünde kulak zarı ve üzengi arasındaki hareketi izle. <b>Sesin yolu</b> bölümünde ses dalgasından sinirsel iletiye kadar her aşamada durabilirsin.</p>
  <p><b>Salyangoz</b> bölümünde eksen kesitine bak. Aynı üç kanalı her turda bul. <b>Tek turu büyüt</b> ile onları ayıran zarları incele. <b>Tam sarmal</b> görünümünde frekansı değiştir. Kırmızı bölge, baziler zarın en çok titreştiği yerin sarmaldaki konumunu gösterir. <b>Korti organı</b> bölümünde üç kanalın kesitinden tüylü hücrelere geç.</p>
  <p><b>Denge</b> bölümünde dönüşün başlangıcı ile bitişini karşılaştır. Başın eğimini değiştirerek otolitlerin altındaki tüylere bak.</p>`,
  sources: `<p>Biyotik 2026 Biyoloji Konu Anlatım Föyleri 3, s. 13–16 temel alındı. Kesitte şakak kemiğinin ve kulak yolunun ön kısmı kaldırıldı. İnce zarlar, kemikçikler ve duyu hücreleri büyütüldü.</p>
  <p>Renkler, hücre sayıları, frekansın gösterildiği konum ve hareketlerin genliği şematiktir. Titreşimler yavaşlatıldı. Kırmızı işaret iletim sırasını simgeler.</p>
  <p><a href="https://www.nidcd.nih.gov/health/how-do-we-hear" target="_blank">NIDCD · İşitme</a>
  <a href="https://www.cochlea.eu/en/cochlea/" target="_blank">Cochlea.eu · Eksen kesiti ve tek tur</a>
  <a href="https://histology.oit.duke.edu/MBS/SysSci/SS-Ear/SS-Ear.html" target="_blank">Duke Üniversitesi · İç kulak histolojisi</a>
  <a href="https://histology.siu.edu/ssb/ear.htm" target="_blank">Southern Illinois Üniversitesi · Salyangozun yapısı</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK532311/" target="_blank">NCBI · Salyangoz kanalları</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK538335/" target="_blank">NCBI · İç kulak ve salyangoz</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK10863/" target="_blank">NCBI · Yarım daire kanalları</a>
  <a href="https://www.ncbi.nlm.nih.gov/books/NBK537359/" target="_blank">NCBI · İşitme ve denge siniri</a></p>`,
})
