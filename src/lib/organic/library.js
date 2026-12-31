import source from "./molecules.json" with { type: "json" }
import steps from "./reactions.json" with { type: "json" }

const slugs = { ı: "i", ş: "s", ğ: "g", ç: "c", ö: "o", ü: "u", α: "alfa", β: "beta" }
export const slugOf = (name) =>
  name
    .toLocaleLowerCase("tr")
    .replace(/[ışğçöüαβ]/g, (c) => slugs[c])
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

// Fonksiyonel grubu işaretlenmemiş moleküllerde C ve H dışındaki atomlar, karbonil ve C=C karbonları vurgulanır.
function groupAtoms({ atoms, bonds }) {
  const found = new Set(atoms.flatMap((a, i) => (a === "C" || a === "H" ? [] : [i])))
  for (const [a, b, order] of bonds) if (order > 1 && (order < 4 || !found.size)) found.add(a).add(b)
  return [...found]
}

// Koordinatlar dosyada pikometre olarak durur.
export const molecules = source.map((m) => ({
  rings: [],
  functional: [],
  chiral: [],
  charge: {},
  ...m,
  slug: slugOf(m.name),
  atoms: m.atoms.split(" "),
  xyz: m.xyz.map((x) => x / 100),
}))
for (const m of molecules) if (!m.functional.length) m.functional = groupAtoms(m)
export const library = new Map(molecules.map((m) => [m.name, m]))
export const reactions = steps.map((r) => ({
  chargeBefore: {},
  chargeAfter: {},
  ...r,
  atoms: r.atoms.split(" "),
  frames: r.frames.map((f) => f.map((x) => x / 100)),
  path: r.path?.map((f) => f.map((x) => x / 100)),
}))
