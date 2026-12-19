import * as T from "three"
import { anatomy } from "./model.js"
import { engraving } from "./ink.js"
import { parts, order, modes, isLandmark, chapters, subtitle } from "./data.js"
import { transition } from "./transitions.js"
import view0 from "@/assets/beyin/view0.webp?url"
import view1 from "@/assets/beyin/view1.webp?url"
import view2 from "@/assets/beyin/view2.webp?url"
import median from "@/assets/beyin/orta-kesit.webp?url"
import calfBrain from "@/assets/beyin/dana-beyni.webp?url"
import calfCerebellum from "@/assets/beyin/dana-beyincigi.webp?url"
import { atlas } from "@/lib/atlas/main"
import { matches, regionAt, sampleTarget } from "./labels.js"

const vec = (a) => new T.Vector3(...a)
function visible(m, mode, focus, solo, split) {
  const { side, kind, id } = m.userData
  if (kind === "median") return mode === 1 && (!solo || focus === id)
  if (mode === 1 && solo && focus === id && kind !== "median") return false
  if (solo && !isLandmark(focus)) {
    if (focus === 21) return id >= 15 && id <= 17
    if (focus === 20 || focus < 5) return kind === "cortex"
    if (focus === 7) return kind === "cerebellum"
    return id === focus
  }
  if (kind === "cut") return mode === 1 && side !== 1
  if (kind === "cortex" || kind === "cerebellum") return mode !== 2 && (mode === 0 || side !== 1)
  if (mode === 1) return false
  if (kind === "inner") return split || mode === 2
  return true
}
function adjust(meshes, amount) {
  for (const m of meshes)
    if (m.userData.kind === "cortex") {
      m.position.z = m.userData.side * amount
      m.rotation.y = -m.userData.side * amount * 0.0027
    }
}

function frame({ mode, view, focus, solo, meshes, center, dir, width, height, w, h, labels, small, split, y }) {
  let size
  if (focus) {
    const target = vec(parts[focus].xyz)
    if (mode === 1 && focus === 19) target.set(40, -29, 0)
    if (focus === 20) target.set(0, 11, 0)
    if (focus === 21) target.set(17, -29, 0)
    if (focus === 22 && !solo) {
      // Kitapçıktaki gibi üstten bakış, alın kutbu yukarıda.
      dir.set(1, 12, 0).normalize()
      center.set(0, 12, 0)
      size = Math.min((width * 0.9) / 145, (height * 0.92) / 196)
    } else if (isLandmark(focus)) {
      dir.set(0, 0.12, 1).normalize()
      if (solo && focus !== 22) {
        center.copy(target)
        size = Math.min(width / 120, height / 110)
      } else {
        center.set(0, -2, 0)
        size = Math.min(width / 205, height / 182)
      }
    } else if (solo) {
      const box = new T.Box3()
      for (const m of meshes)
        if (visible(m, mode, focus, solo, split)) {
          if (focus > 4) {
            box.expandByObject(m)
            continue
          }
          const { position, region } = m.geometry.attributes
          for (let j = 0; j < position.count; j += 4)
            if (region.getX(j) === focus) box.expandByPoint(new T.Vector3().fromBufferAttribute(position, j))
        }
      if (focus < 5) {
        box.min.x *= 1.078
        box.max.x *= 1.078
      }
      box.getCenter(center)
      const bounds = box.getSize(new T.Vector3())
      size = Math.min(
        (height * 0.77) / Math.max(14, bounds.y, bounds.z * 0.67),
        (width * 0.77) / Math.max(18, bounds.x, bounds.z * 0.6),
        28,
      )
      if (focus !== 19) dir.set(-0.29, 0.16, 1).normalize()
    } else {
      const span =
        focus === 19
          ? 78
          : [13, 14, 15, 16, 17, 18, 10, 8].includes(focus)
            ? 107
            : focus === 21
              ? 134
              : view.height
      size = Math.min((width * 0.87) / (span * 1.17), (height * 0.86) / span)
      center.lerp(target, span === view.height ? 0.21 : 0.79)
      if (focus === 7) dir.set(0.34, -0.25, 1).normalize()
      if (focus === 11) dir.set(-0.52, 0.1, 1).normalize()
    }
  } else {
    const spread = mode === 2 ? 129 : 193
    size = small
      ? Math.min((w - 34) / spread, (h - (h > 510 ? 235 : 164)) / view.height)
      : Math.min((w - (w < 760 ? 270 : 330)) / (spread + 38), (h * 0.896) / view.height)
    if (!labels) size = Math.min((w - 46) / spread, (h - (small ? 140 : 12)) / view.height)
  }
  if (split) {
    dir.set(-1, 0.35, 0.085).normalize()
    center.set(0, -3, 0)
    size = Math.min((w - (small ? 24 : 130)) / 362, (h - (small ? 118 : 78)) / 195)
    y = small ? 0 : -22
  }
  return { size, y }
}
function destination(id, mode) {
  let dest = mode
  if (isLandmark(id) || id <= 4 || id === 20 || id === 7 || id === 18 || id === 21) dest = 0
  else if ([9, 10, 11].includes(id)) dest = 2
  else if ([19, 15, 13].includes(id) || (!mode && [8, 12, 14, 16].includes(id))) dest = 1
  return dest
}
function describe(p) {
  const id = p.id
  const inspect = id === 22 ? "Yandan incele" : isLandmark(id) ? "Yakından incele" : "Tek başına incele"
  const group = ["Uç beyin", "Ara beyin"].includes(p.group)
    ? "Ön beyin · " + p.group
    : id === 15
      ? "Beyin sapı"
      : id === 16 || id === 17
        ? "Arka beyin · Beyin sapı"
        : p.group
  return {
    inspect,
    group,
    back: id === 22 ? "Üstten incele" : "Modelde göster",
    key:
      id === 22
        ? '<div class="key"><span>Alın lobu</span><span>Rolando yarığı</span><span>Tepe lobu</span></div>'
        : "",
  }
}
atlas({
  anatomy,
  engraving,
  parts,
  order,
  modes,
  isLandmark,
  chapters,
  subtitle,
  transition,
  matches,
  regionAt,
  sampleTarget,
  frame,
  visible,
  adjust,
  destination,
  describe,
  scaleX: 1.078,
  bentPin: 13,
  hashes: ["dis", "kesit", "derin"],
  pictures: [view0, view1, view2],
  mobile: [
    [
      [1, 22, 2, 4],
      [3, 23, 16, 7],
    ],
    [
      [12, 13, 8, 15],
      [14, 16, 17, 19],
    ],
    [
      [12, 11, 8],
      [14, 10, 9],
    ],
  ],
  title: "İnsan beyni",
  instructions: `<p>Bir bölgeyi veya adını seç. <b>Tek başına incele</b> ile yapıyı çevresinden ayır. Renk paleti dört lobu farklı renklerle gösterir. Rolando yarığında üstten ve yandan görünüm arasında geçiş yapabilirsin. Dış görünümde çift ok düğmesiyle yarım küreleri ayırıp aralığı değiştirebilirsin.</p>
`,
  sources: `<p>Korteks ve bazı iç yapılar, FreeSurfer fsaverage verilerinden uyarlanmıştır. Küçük kıvrımlar ve doku ayrıntıları, çizim üslubunu yansıtmak için modellendi. Lob sınırları yaklaşık, renkler temsilîdir. Orta kesitteki iç yapılar, kitaptaki çizimin hatlarına göre modellenmiştir. Komşu dokular birlikte gösterildiği için derin yapıların biçimi ve oranları görünümler arasında farklılık gösterebilir. Beyin sapı, nasırlı cisim, hipotalamus, hipofiz ve hayat ağacı şematiktir. Eğitim amaçlıdır.</p>
<p>Çizimler Biyoloji 11 soru bankasından, kavram sırası Biyotik Sinir Sistemi fasikülünden (s. 7–12) uyarlanmıştır. Oluk ve kıvrımlar Destrieux atlasına dayanır. Olukların yüzeydeki renkli izleri şematiktir.</p>
<p><a href="/beyin/FreeSurfer.txt" target="_blank">FreeSurfer lisansı</a> <a target="_blank" href="https://www.templateflow.org/templates/fsaverage/">fsaverage</a> <a href="https://fipat.library.dal.ca/wp-content/uploads/2021/08/FIPAT-TA2-Part-5.pdf" target="_blank">FIPAT</a> <a href="https://www.hopkinsmedicine.org/health/conditions-and-diseases/anatomy-of-the-brain" target="_blank">Johns Hopkins</a> <a href="https://www.kenhub.com/en/library/anatomy/cerebellum-and-brainstem" target="_blank">Kenhub</a></p>`,
  plates: [
    ["İnsan beyni · Orta kesit", median, 12],
    ["Dana beyni · Yandan görünüm", calfBrain, 7],
    ["Dana beyinciği · Hayat ağacı", calfCerebellum, 19],
  ],
  book: "Biyoloji 11",
  action: "İnsanda incele",
})
