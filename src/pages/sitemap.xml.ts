import type { APIRoute } from "astro"
import { ISSUES, entryHref, getIssueEntries } from "@/lib/dergi"
import { publishedAtlases } from "@/lib/topics"

const site = "https://bilim.naal.org.tr"

export const GET: APIRoute = async () => {
  const urls: { loc: string; changefreq: string; priority: string }[] = [
    { loc: site, changefreq: "weekly", priority: "1" },
    { loc: `${site}/laboratuvar`, changefreq: "monthly", priority: "0.8" },
    { loc: `${site}/tarih`, changefreq: "monthly", priority: "0.8" },
    ...publishedAtlases.map(({ href }) => ({ loc: site + href, changefreq: "monthly", priority: "0.7" })),
    { loc: `${site}/laboratuvar?alan=kimya`, changefreq: "monthly", priority: "0.8" },
    { loc: `${site}/laboratuvar?alan=fizik`, changefreq: "monthly", priority: "0.8" },
    { loc: `${site}/laboratuvar/fizik`, changefreq: "monthly", priority: "0.7" },
    { loc: `${site}/laboratuvar/organik`, changefreq: "monthly", priority: "0.7" },
    { loc: `${site}/periyodik-tablo`, changefreq: "monthly", priority: "0.8" },
    { loc: `${site}/dergi`, changefreq: "monthly", priority: "0.8" },
    { loc: `${site}/basvuru`, changefreq: "monthly", priority: "0.8" },
  ]
  for (const issue of ISSUES) {
    urls.push({ loc: `${site}/dergi/${issue.slug}`, changefreq: "yearly", priority: "0.7" })
    for (const entry of await getIssueEntries(issue)) {
      urls.push({ loc: `${site}${entryHref(issue, entry)}`, changefreq: "yearly", priority: "0.6" })
    }
  }
  const body = urls
    .map((url) => `  <url>\n    <loc>${url.loc}</loc>\n    <changefreq>${url.changefreq}</changefreq>\n    <priority>${url.priority}</priority>\n  </url>`)
    .join("\n")
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  })
}
