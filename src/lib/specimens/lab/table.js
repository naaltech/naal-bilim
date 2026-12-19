// İlk 36 elementin periyodik tablo verileri.
// [simge, ad, grup, periyot, kovalent yarıçap (pm), 1. iyonlaşma enerjisi (kJ/mol), elektronegatiflik, sınıf]
// Sınıf: m metal, a ametal, y yarı metal, s soy gaz.
export const table = [
  ["H", "Hidrojen", 1, 1, 31, 1312, 2.2, "a"],
  ["He", "Helyum", 18, 1, 28, 2372, 0, "s"],
  ["Li", "Lityum", 1, 2, 128, 520, 0.98, "m"],
  ["Be", "Berilyum", 2, 2, 96, 900, 1.57, "m"],
  ["B", "Bor", 13, 2, 84, 801, 2.04, "y"],
  ["C", "Karbon", 14, 2, 76, 1086, 2.55, "a"],
  ["N", "Azot", 15, 2, 71, 1402, 3.04, "a"],
  ["O", "Oksijen", 16, 2, 66, 1314, 3.44, "a"],
  ["F", "Flor", 17, 2, 57, 1681, 3.98, "a"],
  ["Ne", "Neon", 18, 2, 58, 2081, 0, "s"],
  ["Na", "Sodyum", 1, 3, 166, 496, 0.93, "m"],
  ["Mg", "Magnezyum", 2, 3, 141, 738, 1.31, "m"],
  ["Al", "Alüminyum", 13, 3, 121, 578, 1.61, "m"],
  ["Si", "Silisyum", 14, 3, 111, 787, 1.9, "y"],
  ["P", "Fosfor", 15, 3, 107, 1012, 2.19, "a"],
  ["S", "Kükürt", 16, 3, 105, 1000, 2.58, "a"],
  ["Cl", "Klor", 17, 3, 102, 1251, 3.16, "a"],
  ["Ar", "Argon", 18, 3, 106, 1521, 0, "s"],
  ["K", "Potasyum", 1, 4, 203, 419, 0.82, "m"],
  ["Ca", "Kalsiyum", 2, 4, 176, 590, 1, "m"],
  ["Sc", "Skandiyum", 3, 4, 170, 633, 1.36, "m"],
  ["Ti", "Titanyum", 4, 4, 160, 659, 1.54, "m"],
  ["V", "Vanadyum", 5, 4, 153, 651, 1.63, "m"],
  ["Cr", "Krom", 6, 4, 139, 653, 1.66, "m"],
  ["Mn", "Mangan", 7, 4, 139, 717, 1.55, "m"],
  ["Fe", "Demir", 8, 4, 132, 763, 1.83, "m"],
  ["Co", "Kobalt", 9, 4, 126, 760, 1.88, "m"],
  ["Ni", "Nikel", 10, 4, 124, 737, 1.91, "m"],
  ["Cu", "Bakır", 11, 4, 132, 746, 1.9, "m"],
  ["Zn", "Çinko", 12, 4, 122, 906, 1.65, "m"],
  ["Ga", "Galyum", 13, 4, 122, 579, 1.81, "m"],
  ["Ge", "Germanyum", 14, 4, 120, 762, 2.01, "y"],
  ["As", "Arsenik", 15, 4, 119, 947, 2.18, "y"],
  ["Se", "Selenyum", 16, 4, 120, 941, 2.55, "a"],
  ["Br", "Brom", 17, 4, 120, 1140, 2.96, "a"],
  ["Kr", "Kripton", 18, 4, 116, 1351, 3, "s"],
]
// Sahnedeki konum: grup x ekseninde, periyot aşağı doğru.
export const cellAt = (group, period) => [-51 + 6 * (group - 1), 15 - 7 * (period - 1), 0]

const order = [
  ["1s", 2],
  ["2s", 2],
  ["2p", 6],
  ["3s", 2],
  ["3p", 6],
  ["4s", 2],
  ["3d", 10],
  ["4p", 6],
]
const sup = (n) => String(n).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d])
// Elektron dizilimi; Cr ve Cu'da yarı dolu ve tam dolu d orbitali daha kararlıdır.
export function configuration(z) {
  const fill = []
  let left = z
  for (const [name, cap] of order) {
    if (left <= 0) break
    const n = Math.min(cap, left)
    fill.push([name, n])
    left -= n
  }
  if (z === 24 || z === 29) {
    const s = fill.find(([n]) => n === "4s"),
      d = fill.find(([n]) => n === "3d")
    s[1] = 1
    d[1] += 1
  }
  return fill.map(([n, k]) => n + sup(k)).join(" ")
}
