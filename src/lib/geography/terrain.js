// Şematik kıyı arazisi. Metre cinsinden +x doğu, +z güney.
export const east = 2500,
  south = 1750,
  cell = 12.5
export const cols = (2 * east) / cell + 1,
  rows = (2 * south) / cell + 1
export const passZ = -850,
  mouth = 1250
export const exaggeration = 1.65
const { sin, cos, exp, abs, PI } = Math
const bell = (t) => exp(-t * t)
export const riverX = (z) => {
  const t = (z - passZ) / (mouth - passZ)
  return (1 - bell(t * 8)) * (185 * sin(6 * t) + 66 * sin(14 * t) + 24 * sin(27 * t))
}

function relief(x, z) {
  const t = (z - passZ) / (mouth - passZ)
  const d = x - riverX(z)
  // Talveg boyundan denize doğru alçalır. Yanal kabartma yatağın üzerinde sıfırdır.
  const bed = z === mouth ? 0 : 375 * cos((PI * t) / 2)
  const west = x + 1080 + 90 * sin(z / 320)
  const spur = x + 1050 - 180 * sin(z / 335)
  const crest = x - 1190 - 135 * sin(z / 270)
  const left = 710 * bell(west / 855) * bell((z + 820) / 710)
  const right = 475 * bell(crest / 790) * bell((z + 660) / 840)
  const ridge = 345 * bell(spur / 460) * bell((z - 40) / 740)
  const foothills = 143 * bell((x - 1670) / 850) * bell((z - 470) / 520)
  const rock =
    sin(x / 122 + sin(z / 114)) * sin(z / 135) +
    0.42 * sin(x / 56 + z / 92) * cos(z / 73) +
    0.13 * cos(x / 27 - z / 33)
  const hills = (left + right + ridge + foothills) * (1 + 0.048 * rock)
  const lowland = 55 * sin(x / 385 + z / 290) + 17 * cos(x / 155 - z / 104) - 60
  const folds =
    83 * bell((x + 1780 + 130 * sin(z / 200)) / 310) * bell((z + 970) / 430) +
    103 * bell((x - 1640 + 140 * cos(z / 225)) / 350) * bell((z + 560) / 670) +
    63 * bell((x - 910 - 120 * cos(z / 190)) / 250) * bell((z + 240) / 530)
  const foot = 1 - exp(-Math.max(0, abs(d) - cell * 2) / 405)
  return (
    bed +
    foot *
      (hills +
        folds +
        95 +
        lowland +
        75 * bell(d / 480) * bell((z - 380) / 1000) -
        245 * (x / east) ** 4 * bell((z + 460) / 1150))
  )
}

export function createTerrain() {
  const heights = new Float32Array(cols * rows)
  let peak = { h: -Infinity }
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = i * cell - east,
        z = j * cell - south
      const h = (heights[j * cols + i] = relief(x, z))
      if (h > peak.h) peak = { x, z, h }
    }
  }
  // Aynı köşegen, üçgenler ve köşe değerleri hem haritada hem profilde kullanılır.
  function height(x, z) {
    const u = (x + east) / cell,
      v = (z + south) / cell
    const i = Math.min(cols - 2, Math.floor(u)),
      j = Math.min(rows - 2, Math.floor(v))
    const a = u - i,
      b = v - j,
      k = j * cols + i
    if (a + b <= 1) return heights[k] * (1 - a - b) + heights[k + 1] * a + heights[k + cols] * b
    return heights[k + 1 + cols] * (a + b - 1) + heights[k + 1] * (1 - b) + heights[k + cols] * (1 - a)
  }
  function profile(z) {
    return Array.from({ length: cols }, (_, i) => Math.max(0, height(i * cell - east, z)))
  }
  // Bir doğu-batı doğrusu üzerindeki eğri kesişimleri.
  function crossings(z, interval) {
    // Kıyı noktasını bulurken deniz tarafının negatif değerini koru.
    const line = Array.from({ length: cols }, (_, i) => height(i * cell - east, z)),
      hits = []
    for (let i = 1; i < cols; i++) {
      const a = line[i - 1],
        b = line[i]
      for (
        let h = Math.max(0, Math.ceil(Math.min(a, b) / interval)) * interval;
        h < Math.max(a, b);
        h += interval
      ) {
        hits.push({ x: (i - 1 + (h - a) / (b - a)) * cell - east, z, h })
      }
    }
    return hits
  }
  return { heights, peak, height, profile, crossings }
}

export function features({ peak, height }) {
  return [
    [
      "Tepe",
      peak.x,
      peak.z,
      "Kapalı eğrilerin değerleri merkeze doğru artıyor. Doruk, en içteki eğriden de yüksekte.",
    ],
    [
      "Boyun",
      0,
      passZ,
      "İki tepe arasındaki geçit. Buradan doğuya ve batıya çıkılır, iki vadiye doğru inilir.",
    ],
    [
      "Vadi",
      riverX(150),
      150,
      "Eğrilerin V biçimindeki uçları akarsuyun geldiği yüksek kesimi gösterir. Su ters yönde, denize doğru akar.",
    ],
    [
      "Sırt",
      -912.5,
      525,
      "İki yana doğru alçalan bu çıkıntıda eğriler, vadidekinin tersine, daha alçak kesime doğru bükülür.",
    ],
    [
      "Dik yamaç",
      -1700,
      -125,
      "Haritada aynı yükselti farkı kısa bir yatay mesafede aşılır. Bu yüzden izohipsler sıklaşır.",
    ],
    [
      "Az eğimli yamaç",
      1775,
      250,
      "Haritada aynı yükselti farkı için daha uzun bir yatay mesafe gerekir. Eğriler burada seyrektir.",
    ],
    [
      "Kıyı",
      riverX(mouth),
      mouth,
      "Denizle karanın birleştiği çizgi 0 metreyi gösterir. Burada akarsu denize ulaşır.",
    ],
  ].map(([name, x, z, note]) => ({ name, x, z, note, h: height(x, z) }))
}
