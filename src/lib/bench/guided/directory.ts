import { bottles, reactions } from "../chemistry"
import { experiments } from "./experiments.js"

// Deneyin müfredat teması ve laboratuvardaki konu filtresi ayrı tutulur.
const groups = [
  ["Atom ve periyodik sistem", "alev spek ptab alk halo met toa ruth katot milli izo renk"],
  ["Kimyasal etkileşimler", "bag polar benz cekic geo kri gra"],
  ["Maddenin hâlleri", "isin buh kay vis kil yuz gaz dif efu yogn kuru mxw molv"],
  [
    "Tepkimeler ve hesaplamalar",
    "guv deg fiz fes mg metas altin coklu notr kutle sinir dmr cudo agx pig zni kal cev hidr tani oksit foto",
  ],
  ["Çözeltiler", "ilet coz mol kol suz dam ayir kro kirec fis ser sicb kris sert akom ozm bah iyk"],
  ["Enerji ve hız", "ekz yan hess tiy sic yuzy kat saat iyos bri mavi buka bomb enz lum yks"],
  ["Kimyasal denge", "cay scn co krom no2 lah kuv tit tit2 mide kcc kab hab hdr tamp amf iltt mohr poli kmp van"],
  ["Elektrokimya", "zncu cuag akt gal ner hof eri elk kap kor mno iyod aukap cunit kral yakh lii"],
  ["Organik kimya", "org doy alky yak oks feh tol est sab kar maya kaz bip iyof dnp fen asp nay biyd biur"],
  ["Analiz ve cihazlar", "flo uvvis gc ftir nmr ms aas edta xrd rota sox kolon jel cv tga erime polari sem"],
  ["Sürdürülebilirlik", "nano okya bio mpl dss aunp arit asya"],
]
const topics = new Map(groups.flatMap(([topic, ids]) => ids.split(" ").map((id) => [id, topic] as const)))
export const experimentCards = experiments().map(({ id, ad, am, g, th, dk }) => {
  const category = topics.get(id)
  if (!category) throw new Error("Deney konusu eksik: " + id)
  return {
    slug: "deney-" + id,
    discipline: "kimya",
    category,
    name: ad,
    description: [am, th, dk, "deney"].join(" "),
    grade: g === 13 ? "İleri" : g + ". sınıf",
    href: "/laboratuvar/kimya?deney=" + id,
    cover: "/kimya/" + id + ".webp",
  }
})
const quick = [...reactions, { title: "Kontrol deneyi", a: "NaCl" as const, b: "KI" as const }]
export const solutionCards = quick.map(({ title, a, b }, i) => {
  const id = i === reactions.length ? -1 : i
  return {
    slug: "cozelti-" + (i + 1),
    discipline: "kimya",
    category: "Çözeltiler",
    name: title,
    description: [bottles[a].formula, bottles[b].formula, bottles[a].name, bottles[b].name, "deney"].join(" "),
    grade: "Çözelti masası",
    href: "/laboratuvar/kimya?cozelti=" + id,
    cover: "/kimya/cozelti-" + (i + 1) + ".webp",
  }
})
