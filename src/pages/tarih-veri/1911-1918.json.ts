import type { APIRoute } from "astro"

type Region<T> = [name: string, x: number, y: number, area: number, path: T]

const files = import.meta.glob<string>("/public/tarih-veri/19[0-9][0-9].json", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const GET: APIRoute = () => {
  // Yıllar arasında değişmeyen sınırları bir kez gönder, adları ve çizim sırasını koru.
  const indices = new Map<string, number>()
  const years: Record<number, Region<number>[]> = {}
  for (const year of [1911, 1912, 1914, 1915, 1916, 1918]) {
    const rows: Region<string>[] = JSON.parse(files[`/public/tarih-veri/${year}.json`])
    years[year] = rows.map(([name, x, y, area, path]) => {
      if (!indices.has(path)) indices.set(path, indices.size)
      return [name, x, y, area, indices.get(path)!]
    })
  }
  return Response.json({ paths: Array.from(indices.keys()), years })
}
