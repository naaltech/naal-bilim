import * as T from "three"

// Aynı hacmin iki kanalında boya dağılımı, diğer ikisinde en yakın
// çekirdeğe ve hücre sınırına uzaklık bulunur. Karşılıklı yüzler birleşir.
export function grainVolume() {
  const size = 64,
    count = size ** 3
  const pixels = new Uint8Array(4 * count)
  const first = new Float32Array(count).fill(Infinity)
  const second = new Float32Array(count).fill(Infinity)
  let seed = 113
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
  for (let z = 0; z < size; z += 8)
    for (let y = 0; y < size; y += 8)
      for (let x = 0; x < size; x += 8) {
        const a = x + 1 + 6 * random(),
          b = y + 1 + 6 * random(),
          c = z + 1 + 6 * random()
        for (let k = Math.floor(c) - 12; k <= c + 12; k++)
          for (let j = Math.floor(b) - 12; j <= b + 12; j++) {
            const offset = ((k & 63) * size + (j & 63)) * size
            const d = (k - c) ** 2 + (j - b) ** 2
            for (let i = Math.floor(a) - 12; i <= a + 12; i++) {
              const index = offset + (i & 63)
              const distance = d + (i - a) ** 2
              if (distance < first[index]) {
                second[index] = first[index]
                first[index] = distance
              } else if (distance < second[index]) second[index] = distance
            }
          }
      }
  for (let i = 0; i < count; i++) {
    const d = Math.sqrt(first[i])
    pixels[i * 4] = random() * 256
    pixels[i * 4 + 1] = random() * 256
    pixels[i * 4 + 2] = Math.min(255, 32 * d)
    pixels[i * 4 + 3] = Math.min(255, 64 * (Math.sqrt(second[i]) - d))
  }
  const volume = new T.Data3DTexture(pixels, size, size, size)
  volume.wrapS = volume.wrapT = volume.wrapR = T.RepeatWrapping
  volume.minFilter = volume.magFilter = T.LinearFilter
  volume.needsUpdate = true
  return volume
}
