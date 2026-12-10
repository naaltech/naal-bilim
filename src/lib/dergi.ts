import { getCollection, type CollectionEntry } from "astro:content"

export type DergiEntry = CollectionEntry<"dergi">

export interface IssueCredit {
  role: string
  names: string[]
}

export interface Issue {
  number: number
  slug: string
  title: string
  month: string
  pageCount: number
  description: string
  cover: string
  pdf: string
  credits: IssueCredit[]
}

// Çevrimiçi okunabilen sayılar. İçerik: src/content/dergi/<slug>/, görseller: public/dergi/<slug>/
export const ISSUES: Issue[] = [
  {
    number: 2,
    slug: "sayi-2",
    title: "Işık Sayısı",
    month: "Kasım 2026",
    pageCount: 48,
    description:
      "Kulübümüzün dergisi Naal Bilim'in ikinci sayısı, 2026 Nobel ödüllerinden yola çıkarak ışığın üç hikâyesini anlatıyor. Biyoloji, fizik ve kimya bölümlerinde öğrencilerimizin yazdığı makaleler, bulmacalar ve kaynakçayla.",
    cover: "/dergi-kapak.webp",
    pdf: "/dergi/naal-bilim-sayi-02.pdf",
    credits: [
      { role: "Yayıncı", names: ["Nevzat Ayaz Anadolu Lisesi"] },
      { role: "Danışman Öğretmen", names: ["Ömer TARHAN"] },
      { role: "Editör", names: ["Ömer Ziya ATMACI", "Cem YILMAZ"] },
      { role: "Redaksiyon", names: ["Tuğra ÇİMEN"] },
      {
        role: "Yazarlar",
        names: [
          "Cem YILMAZ",
          "Kadir Can KAHRAMAN",
          "Ömer Ziya ATMACI",
          "Tuğra ÇİMEN",
          "Bilal ÖRNEK",
          "Fatih PİLTAN",
          "Ahmed Hilmi ÖZEN",
        ],
      },
    ],
  },
]

export const SECTIONS = ["Biyoloji", "Fizik", "Kimya"] as const

export const sectionColor: Record<string, string> = {
  Biyoloji: "bg-primary",
  Fizik: "bg-accent-cyan",
  Kimya: "bg-accent-yellow",
}

export const kindLabel: Record<DergiEntry["data"]["kind"], string> = {
  onsoz: "Önsöz",
  makale: "Makale",
  bulmaca: "Bulmaca",
  bilgi: "Bilgi",
  kaynakca: "Kaynakça",
}

export function getIssue(slug: string) {
  return ISSUES.find((issue) => issue.slug === slug)
}

export function getIssueByNumber(number: number) {
  return ISSUES.find((issue) => issue.number === number)
}

export async function getIssueEntries(issue: Issue) {
  const entries = await getCollection("dergi", (entry) => entry.data.issue === issue.number)
  return entries.sort((a, b) => a.data.order - b.data.order)
}

export function entrySlug(entry: DergiEntry) {
  return entry.id.split("/").pop() ?? entry.id
}

export function entryHref(issue: Issue, entry: DergiEntry | string) {
  return `/dergi/${issue.slug}/${typeof entry === "string" ? entry : entrySlug(entry)}`
}

/** "Işıkla Beyin Kontrolü: Optogenetik" → ana başlık + alt başlık */
export function splitTitle(title: string) {
  const match = title.match(/^(.+?[:?])\s+(.+)$/)
  if (!match) return { main: title, sub: undefined }
  return { main: match[1].replace(/:$/, ""), sub: match[2] }
}

/** Yazar adlarını kaynaktaki "Cem YILMAZ" yazımıyla bırakır, birleştirir. */
export function joinAuthors(authors: string[]) {
  if (authors.length <= 1) return authors[0] ?? ""
  return `${authors.slice(0, -1).join(", ")} ve ${authors.at(-1)}`
}

export function readingMinutes(body: string | undefined) {
  const words = (body ?? "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

/** Kaynakça ve bilgi kartlarındaki satır içi biçimleri (*italik*, **kalın**, [bağlantı](url), <sup>) HTML'e çevirir. */
export function inlineMarkdown(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/<(?!\/?sup>)/g, "&lt;")
    .replace(/\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/g, (_, label: string, url: string) => {
      const href = url.replace(/"/g, "%22")
      return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`
    })
    .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
}

export function youtubeId(url: string) {
  const match = url.match(/(?:youtu\.be\/|v=)([\w-]{11})/)
  return match ? match[1] : null
}
