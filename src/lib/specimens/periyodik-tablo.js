import { stamp } from "./lab/materials.js"
import { place, arrow, palette } from "./lab/kit.js"
import { table, cellAt, configuration } from "./lab/table.js"
const { rust, blue, gold, steel, jade, plum, aqua, cream, lime } = palette

const size = [5.4, 6.4, 3]
const block = (g) => (g <= 2 ? "s" : g >= 13 ? "p" : "d")
function cells(c, idOf, colorOf) {
  return table.map((row, i) => {
    const [, , g, p] = row
    const id = idOf(row, i)
    const tile = place(c, cellAt(g, p))
    c.box(id, [0, 0, 0], size, colorOf(row, i), null, tile)
    stamp(c, id, row[0], [0, -0.65, 1.52], 3.25, tile, id > 0 && id < 4 ? "#fffdf3" : "#172638")
    stamp(c, id, String(i + 1), [-1.4, 1.91, 1.52], 1.48, tile, id > 0 && id < 4 ? "#fffdf3" : "#172638")
    return tile
  })
}
function blocks(c) {
  const ids = { s: 1, p: 2, d: 3 },
    colors = { s: rust, p: jade, d: blue }
  // He (sıra 1) s bloğundadır ama soy gazlarla aynı sütunda gösterilir.
  const list = cells(
    c,
    ([, , g], i) => (i === 1 ? ids.s : ids[block(g)]),
    ([, , g], i) => (i === 1 ? colors.s : colors[block(g)]),
  )
  // f bloku: lantanitler ve aktinitler tablonun altında iki sıra olarak gösterilir.
  for (let r = 0; r < 2; r++) {
    const names = (r ? "Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr" : "Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu").split(" ")
    names.forEach((el, i) => {
      const x = -33 + i * 6,
        y = -18 - 7 * r
      c.box(4, [x, y, 0], size, plum)
      stamp(c, 4, el, [x, y - 0.65, 1.52], 3.25, null, "#fffdf3")
      stamp(c, 4, String((r ? 90 : 58) + i), [x - 1.3, y + 1.91, 1.52], 1.48, null, "#fffdf3")
    })
  }
  const marker = c.ring(0, [0, 0, 0], 2.26, 0.17, gold)
  c.animate((t) => {
    const n = 1 + Math.round(35 * t)
    marker.position.copy(list[n - 1].position).z = 5.65
    list.forEach((m, i) => {
      m.position.z = i === n - 1 ? 4 : i < n ? 1.5 : 0
    })
  })
}
function classes(c) {
  const ids = { m: 5, a: 6, y: 7, s: 8 },
    colors = { m: steel, a: lime, y: gold, s: aqua }
  cells(
    c,
    (row) => ids[row[7]],
    (row) => colors[row[7]],
  )
}
const pick = (t) => Math.round(35 * t)
const roman = (g) => (g <= 2 ? g + "A" : g >= 13 ? g - 10 + "A" : g === 11 ? "1B" : g === 12 ? "2B" : g <= 7 ? g + "B" : "8B")
function locate(c) {
  const list = cells(
    c,
    () => 0,
    () => cream,
  )
  const chosen = c.box(9, [0, 0, 0], [5.86, 6.86, 3], gold)
  const down = arrow(c, 10, rust, 0.5),
    side = arrow(c, 11, blue, 0.5)
  c.animate((t) => {
    const i = pick(t)
    const [, , g, p] = table[i]
    const [x, y] = cellAt(g, p)
    list.forEach((m, k) => {
      m.position.z = k === i ? 3.25 : 0
    })
    chosen.position.set(x, y, 3)
    down.set([x, 28, 3], [x, y + 4, 3])
    side.set([-62, y, 3], [x - 3.4, y, 3])
  })
}

export default {
  sources: ["Kimya 9 · MEB ders kitabı · 1. tema, 1.2.3. Periyodik Tabloda Yer Bulma, s. 67–77"],
  parts: [
    [1, "s bloku", "1A, 2A ve He", "Bloklar", "Elektron dizilimi s orbitaliyle biten elementlerdir.", "Alkali ve toprak alkali metaller bu bloktadır."],
    [2, "p bloku", "3A–8A", "Bloklar", "Elektron dizilimi p orbitaliyle biter.", "Ametallerin çoğu, yarı metaller ve soy gazlar bu bloktadır."],
    [3, "d bloku", "Geçiş metalleri", "Bloklar", "Elektron dizilimi d orbitaliyle biter.", "Demir, bakır ve çinko geçiş metalleridir."],
    [4, "f bloku", "İç geçiş metalleri", "Bloklar", "Lantanitler ve aktinitler tablonun altında ayrı gösterilir.", "Uranyum bir aktinittir."],
    [5, "Metaller", "Parlak, iletken", "Sınıflar", "Isıyı ve elektriği iletir, tel ve levha hâline getirilebilir.", "Elementlerin yaklaşık dörtte üçü metaldir."],
    [6, "Ametaller", "İletken değil", "Sınıflar", "Genellikle ısı ve elektriği iletmez, katı olanlar kırılgandır.", "Hidrojen 1A grubundadır ama ametaldir."],
    [7, "Yarı metaller", "Ara özellikler", "Sınıflar", "Metal ve ametal arasında özellik gösterir.", "Silisyum yarı iletken olarak bilgisayar çiplerinde kullanılır."],
    [8, "Soy gazlar", "8A grubu", "Sınıflar", "Kararlı elektron dizilimleri nedeniyle zor tepkimeye girer.", "Neon reklam lambalarında kullanılır."],
    [9, "Seçilen element", "Yer bulma", "Yer bulma", "Son katmanın numarası periyodu, değerlik elektronları grubu verir.", "Cl: 3s² 3p⁵ → 3. periyot, 7A grubu."],
    [10, "Grup", "Düşey sütun", "Yer bulma", "Aynı gruptaki elementlerin kimyasal özellikleri benzerdir.", "Tabloda 18 grup vardır."],
    [11, "Periyot", "Yatay satır", "Yer bulma", "Aynı periyottaki elementlerin katman sayısı aynıdır.", "Tabloda 7 periyot vardır."],
  ],
  views: [
    {
      name: "Bloklar",
      hash: "bloklar",
      labels: [1, 2, 3, 4],
      hint: "İlk 36 elementi atom numarası sırasıyla incele.",
      motion: "Atom numarası",
      eye: [0, 0.1, 1],
      samples: [1],
      draw: blocks,
      caption: (t) => {
        const [s, name] = table[Math.round(35 * t)]
        return (
          "Seçilen element · " + name + " (" + s + ", Z = " + (1 + Math.round(35 * t)) + ") · " + configuration(1 + Math.round(35 * t))
        )
      },
    },
    {
      name: "Sınıflar",
      hash: "siniflar",
      labels: [5, 6, 7, 8],
      hint: "Metaller, ametaller, yarı metaller ve soy gazlar.",
      eye: [0, 0.1, 1],
      draw: classes,
      caption: () => "İlk 36 element: metaller tablonun solunda ve ortasında, ametaller sağ üstte.",
    },
    {
      name: "Yer bulma",
      hash: "yer",
      labels: [9, 10, 11],
      hint: "Bir element seç.",
      motion: "Element",
      eye: [0, 0.1, 1],
      samples: [16 / 35],
      draw: locate,
      caption: (t) => {
        const i = pick(t)
        const [s, name, g, p] = table[i]
        return (
          name +
          " (" +
          s +
          ", Z = " +
          (i + 1) +
          "): " +
          configuration(i + 1) +
          " → " +
          p +
          ". periyot, " +
          g +
          ". grup (" +
          roman(g) +
          ")"
        )
      },
    },
  ],
}
