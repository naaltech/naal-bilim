// Tüm stoklar 0,10 mol/L. Hacim mL, madde miktarı mmol.
export const concentration = 0.1
export const capacity = 250
export const clear = "#d2e7ed"
export const bottles = {
  CuSO4: { formula: "CuSO₄", name: "Bakır(II) sülfat", cap: "#2275bc", color: "#209aec", ions: ["Cu²⁺", "SO₄²⁻"] },
  FeCl3: {
    formula: "FeCl₃",
    name: "Demir(III) klorür",
    cap: "#b85b23",
    color: "#e99720",
    ions: ["Fe³⁺", "Cl⁻", "Cl⁻", "Cl⁻"],
  },
  AgNO3: { formula: "AgNO₃", name: "Gümüş nitrat", cap: "#454554", color: clear, ions: ["Ag⁺", "NO₃⁻"] },
  NaOH: { formula: "NaOH", name: "Sodyum hidroksit", cap: "#7745b1", color: clear, ions: ["Na⁺", "OH⁻"] },
  HCl: { formula: "HCl", name: "Hidroklorik asit", cap: "#ce3c37", color: clear, ions: ["H⁺", "Cl⁻"] },
  NaHCO3: { formula: "NaHCO₃", name: "Sodyum bikarbonat", cap: "#248978", color: clear, ions: ["Na⁺", "HCO₃⁻"] },
  NaCl: { formula: "NaCl", name: "Sodyum klorür", cap: "#557084", color: clear, ions: ["Na⁺", "Cl⁻"] },
  KI: { formula: "KI", name: "Potasyum iyodür", cap: "#c0871a", color: clear, ions: ["K⁺", "I⁻"] },
  MgCl2: {
    formula: "MgCl₂",
    name: "Magnezyum klorür",
    cap: "#16849a",
    color: clear,
    ions: ["Mg²⁺", "Cl⁻", "Cl⁻"],
  },
}
export type Key = keyof typeof bottles
export const keys = Object.keys(bottles) as Key[]
export type Pour = { id: Key; ml: number }
export type Recipe = {
  title: string
  a: Key
  b: Key
  // Katsayılar a, b ve ana ürün için, iyon listesi bir tepkime adımı için.
  ratio: [number, number, number]
  consumes: string[]
  product: string
  salt: string
  solid?: string
  detail: string
}
const silver = {
  product: "AgCl",
  solid: "#ffffff",
  consumes: ["Ag⁺", "Cl⁻"],
  detail: "Gümüş ve klorür iyonları birleşir. Beyaz gümüş klorür katısı ayrılır.",
}
export const reactions: Recipe[] = [
  {
    title: "Mavi çökelek",
    a: "CuSO4",
    b: "NaOH",
    ratio: [1, 2, 1],
    product: "Cu(OH)₂",
    salt: "Na₂SO₄",
    solid: "#4ea8eb",
    consumes: ["Cu²⁺", "OH⁻", "OH⁻"],
    detail: "Bir bakır(II) iyonu iki hidroksit iyonuyla birleşir. Açık mavi bakır(II) hidroksit çöker.",
  },
  {
    title: "Gaz çıkışı",
    a: "NaHCO3",
    b: "HCl",
    ratio: [1, 1, 1],
    product: "CO₂",
    salt: "NaCl",
    consumes: ["HCO₃⁻", "H⁺"],
    detail: "Asit, bikarbonat iyonuyla tepkimeye girer. Su oluşur ve karbondioksit kabarcıklar hâlinde çıkar.",
  },
  {
    title: "Nötralleşme",
    a: "HCl",
    b: "NaOH",
    ratio: [1, 1, 1],
    product: "H₂O",
    salt: "NaCl",
    consumes: ["H⁺", "OH⁻"],
    detail: "H⁺ ve OH⁻ iyonlarından su oluşur. Na⁺ ve Cl⁻ iyonları çözeltide kalır.",
  },
  {
    title: "Sarı çökelek",
    a: "AgNO3",
    b: "KI",
    ratio: [1, 1, 1],
    product: "AgI",
    salt: "KNO₃",
    solid: "#ffda49",
    consumes: ["Ag⁺", "I⁻"],
    detail: "Gümüş ve iyodür iyonları sarı gümüş iyodür katısını oluşturur.",
  },
  {
    title: "Pas rengi çökelek",
    a: "FeCl3",
    b: "NaOH",
    ratio: [1, 3, 1],
    product: "Fe(OH)₃",
    salt: "3NaCl",
    solid: "#b25424",
    consumes: ["Fe³⁺", "OH⁻", "OH⁻", "OH⁻"],
    detail: "Bir demir(III) iyonu üç hidroksit iyonuyla birleşir. Kızıl kahverengi demir(III) hidroksit çöker.",
  },
  { title: "Beyaz çökelek", a: "AgNO3", b: "NaCl", ratio: [1, 1, 1], ...silver, salt: "NaNO₃" },
  {
    title: "Magnezyum hidroksit",
    a: "MgCl2",
    b: "NaOH",
    ratio: [1, 2, 1],
    product: "Mg(OH)₂",
    salt: "2NaCl",
    solid: "#f6fcff",
    consumes: ["Mg²⁺", "OH⁻", "OH⁻"],
    detail: "Magnezyum iyonları hidroksit iyonlarıyla beyaz magnezyum hidroksit çökeleği oluşturur.",
  },
  { title: "Asitte klorür", a: "AgNO3", b: "HCl", ratio: [1, 1, 1], ...silver, salt: "HNO₃" },
  { title: "İki klorür iyonu", a: "MgCl2", b: "AgNO3", ratio: [1, 2, 2], ...silver, salt: "Mg(NO₃)₂" },
  { title: "Üç klorür iyonu", a: "FeCl3", b: "AgNO3", ratio: [1, 3, 3], ...silver, salt: "Fe(NO₃)₃" },
]
// Yalnızca net iyonik değişim beklenmeyen, açıkça seçilmiş karşılaştırmalar.
const controls: [Key, Key][] = [
  ["NaCl", "KI"],
  ["NaCl", "NaOH"],
  ["NaCl", "NaHCO3"],
  ["NaCl", "HCl"],
  ["NaCl", "MgCl2"],
  ["NaCl", "CuSO4"],
  ["NaCl", "FeCl3"],
  ["KI", "NaOH"],
  ["KI", "MgCl2"],
  ["KI", "NaHCO3"],
  ["MgCl2", "HCl"],
  ["MgCl2", "CuSO4"],
]
export function accepts(ids: Key[], id: Key) {
  if (!ids.length || ids.includes(id)) return true
  if (ids.length > 1) return false
  return (
    reactions.some((r) => [r.a, r.b].includes(id) && [r.a, r.b].includes(ids[0])) ||
    controls.some((pair) => pair.includes(id) && pair.includes(ids[0]))
  )
}
const coefficient = (n: number) => (n === 1 ? "" : String(n))
export function equation(r: Recipe, net: boolean) {
  const [a, b, n] = r.ratio
  const phase = r.solid ? "(k)" : r.product === "CO₂" ? "(g)" : "(s)"
  const product = r.product + phase + (r.product === "CO₂" ? " + H₂O(s)" : "")
  if (net) {
    const ions = [...new Set(r.consumes)].map(
      (i) => coefficient(r.consumes.filter((v) => v === i).length) + i + "(suda)",
    )
    return ions.join(" + ") + " → " + product
  }
  return (
    coefficient(a) +
    bottles[r.a].formula +
    "(suda) + " +
    coefficient(b) +
    bottles[r.b].formula +
    "(suda) → " +
    coefficient(n) +
    product +
    " + " +
    r.salt +
    "(suda)"
  )
}
export function mix(pours: Pour[], indicator = false) {
  const ids = [...new Set(pours.map((p) => p.id))]
  const total = pours.reduce((sum, p) => sum + p.ml, 0)
  const ml = (id: Key) => pours.reduce((sum, p) => sum + (p.id === id ? p.ml : 0), 0)
  const before: Record<string, number> = {}
  for (const id of ids)
    for (const ion of bottles[id].ions) before[ion] = (before[ion] ?? 0) + ml(id) * concentration
  const reaction = reactions.find((r) => ids.includes(r.a) && ids.includes(r.b))
  const ions = { ...before }
  let product = 0
  if (reaction) {
    const { a, b, ratio, consumes } = reaction
    product = Math.min(ml(a) / ratio[0], ml(b) / ratio[1]) * ratio[2] * concentration
    for (const ion of consumes) ions[ion] -= product
    for (const ion in ions) if (Math.abs(ions[ion]) < 1e-10) ions[ion] = 0
  }
  const acidBase = ids.length > 0 && ids.every((id) => id === "HCl" || id === "NaOH")
  const excess = acidBase ? ((ml("HCl") - ml("NaOH")) * concentration) / total : 0
  const ph = !acidBase ? null : excess === 0 ? 7 : excess > 0 ? -Math.log10(excess) : 14 + Math.log10(-excess)
  const color =
    ph !== null && indicator
      ? ph < 6
        ? "#ffdb20"
        : ph > 7.6
          ? "#226dc9"
          : "#33ad66"
      : ions["Cu²⁺"]
        ? bottles.CuSO4.color
        : ions["Fe³⁺"]
          ? bottles.FeCl3.color
          : clear
  const strength =
    color === clear ? 0 : (ions["Cu²⁺"] || ions["Fe³⁺"] || total * concentration) / (total * concentration)
  return { total, ids, ml, before, ions, reaction, product, ph, color, strength, indicator: indicator && acidBase }
}
// Dökülürken yalnızca behere ulaşan kısmı hesaba kat.
export function duringPour(pours: Pour[], indicator: boolean, fraction: number) {
  const last = pours.at(-1)
  if (!last || fraction >= 1) return mix(pours, indicator)
  const portion = pours.slice(0, -1)
  if (fraction > 0) portion.push({ id: last.id, ml: last.ml * fraction })
  return mix(portion, indicator)
}
export type Mixture = ReturnType<typeof mix>
