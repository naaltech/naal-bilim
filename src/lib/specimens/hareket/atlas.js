import * as T from "three"

export const references = [
  [
    "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International",
    "https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html",
  ],
  ["CC BY 4.0 · Lisans koşulları", "https://creativecommons.org/licenses/by/4.0/"],
  [
    "BodyParts3D 4.0 · Seçili yüzeyler sadeleştirildi, yeniden ölçeklendi ve renklendirildi.",
    "https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html",
  ],
]

// Her yüzeyin başlığında grup numarası, köşe ve üçgen sayısı var.
// Koordinatlar 1/32 mm adımlı. Birden çok görünüm aynı geometriyi kullanır.
export async function readAtlas(url) {
  const data = await fetch(url)
  if (!data.ok) throw new Error("Anatomi verisi yüklenemedi")
  const file = await data.arrayBuffer()
  const header = new Uint16Array(file)
  const groups = new Map()
  for (let i = 0; i < header.length;) {
    const id = header[i++],
      count = header[i++] * 3,
      indices = header[i++] * 3
    const pos = new Int16Array(file, i * 2, count)
    i += count
    const geometry = new T.BufferGeometry()
    geometry.setAttribute(
      "position",
      new T.BufferAttribute(
        Float32Array.from(pos, (x) => x / 32),
        3,
      ),
    )
    geometry.setIndex(new T.BufferAttribute(header.subarray(i, i + indices), 1))
    geometry.computeVertexNormals()
    geometry.computeBoundingBox()
    const center = geometry.boundingBox.getCenter(new T.Vector3())
    if (!groups.has(id)) groups.set(id, [])
    groups.get(id).push({ geometry, center })
    i += indices
  }
  return groups
}
