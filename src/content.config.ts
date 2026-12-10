import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const reference = z.object({
  text: z.string(),
  note: z.string().optional(),
})

const crosswordWord = z.object({
  n: z.number().int(),
  dir: z.enum(["across", "down"]),
  row: z.number().int(),
  col: z.number().int(),
  answer: z.string(),
  clue: z.string(),
})

// Dergi sayılarının çevrimiçi sürümü: her dosya bir sayfa (önsöz, makale, bulmaca, ...).
// Dosya adındaki sıra öneki (01-, 02-) adrese girmez: 01-optogenetik.md → /dergi/sayi-2/optogenetik
const dergi = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/dergi",
    generateId: ({ entry }) => entry.replace(/\.md$/, "").replace(/(^|\/)\d+-/, "$1"),
  }),
  schema: z.object({
    issue: z.number().int(),
    order: z.number().int(),
    kind: z.enum(["onsoz", "makale", "bulmaca", "bilgi", "kaynakca"]),
    section: z.enum(["Biyoloji", "Fizik", "Kimya"]).optional(),
    title: z.string(),
    subtitle: z.string().optional(),
    authors: z.array(z.string()).default([]),
    pages: z.string(),
    image: z.string().optional(),
    links: z
      .array(z.object({ kind: z.enum(["vikipedi", "video"]), label: z.string(), url: z.url() }))
      .default([]),
    references: z.array(reference).default([]),
    crossword: z
      .object({ rows: z.number().int(), cols: z.number().int(), words: z.array(crosswordWord) })
      .optional(),
    facts: z
      .array(
        z.object({
          text: z.string(),
          article: z.string().optional(),
          detail: z.string().optional(),
          sources: z.array(reference).default([]),
        }),
      )
      .optional(),
    credits: z
      .array(z.object({ page: z.string(), article: z.string().optional(), text: z.string() }))
      .optional(),
  }),
})

export const collections = { dergi }
