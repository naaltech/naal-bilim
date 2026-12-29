export const ccBy = "https://creativecommons.org/licenses/by/4.0/"
export const gpl = "https://github.com/naaltech/naal-bilim/blob/main/LICENSE"
export const bodyParts = [
  "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International",
  "https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html",
] as const
export const lung = [
  "Kristen Browne ve Heidi Schlehlein · HuBMAP, 3D Reference Organ for Lung, Male v1.2 (2022)",
  "https://doi.org/10.48539/HBM787.FWXN.723",
] as const

const bodyPartsModels = new Set([
  "bobrek", "burun", "cevresel", "eklem", "endokrin", "iskelet", "kalp", "kan", "kemik", "kol", "lenf", "otonom", "sindirim",
])
const structures = new Map([["enzim", "1LYZ"], ["protein", "4HHB"], ["ribozom", "4V9D"]])

export function modelCitation(slug: string, name: string, url: URL) {
  const lines = [
    `${name} — Nevzat Ayaz Anadolu Lisesi Bilim Kulübü (NAAL Bilim), Sanal Laboratuvar`,
    url.href,
    `Özgün içerik · CC BY 4.0 · ${ccBy}`,
  ]
  if (bodyPartsModels.has(slug) || slug === "akciger") {
    // Akciğer modelinde kaburgalar ve omurlar BodyParts3D verisidir.
    if (slug === "akciger") lines.push(...lung)
    lines.push(...bodyParts, "Seçili yüzeyler sadeleştirildi, yeniden ölçeklendi ve renklendirildi (CC BY 4.0).")
  }
  if (slug === "goz" || slug === "beyin") {
    lines.push(`FreeSurfer fsaverage verilerinden uyarlanmıştır · ${new URL("/beyin/FreeSurfer.txt", url)}`)
  }
  if (slug === "koordinatlar" || slug === "mevsimler") {
    lines.push("Küre dokusu · Natural Earth I, 1:50m (kamu malı) · https://www.naturalearthdata.com/about/terms-of-use/")
  }
  const pdb = structures.get(slug)
  if (pdb) lines.push(`Yapı verisi · RCSB PDB ${pdb} · https://www.rcsb.org/structure/${pdb}`)
  return lines.join("\n")
}
