import activities from "./activities.json" with { type: "json" }

// Aynı konudaki simülasyonlar ve rehberli deneyler birlikte süzülsün.
const topics: Record<string, string> = {
  "Kuvvet ve hareket": "Mekanik",
  "Çembersel hareket": "Mekanik",
  "Basit harmonik hareket": "Dalgalar",
  "Dalga mekaniği": "Dalgalar",
  Elektrik: "Elektrik ve manyetizma",
  Enerji: "Isı ve enerji",
}

export const physicsCards = activities.map(({ id, ad, u, g, soru }) => ({
  slug: "fizik-" + id,
  name: ad,
  category: topics[u] ?? u,
  grade: g ? g + ". sınıf" : "",
  discipline: "fizik",
  kind: "deney",
  description: u + " " + soru,
  href: "/laboratuvar/fizik#" + id,
  cover: "/fizik/kart/" + id + ".webp",
}))
