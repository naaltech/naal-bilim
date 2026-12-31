import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { Quaternion } from "three"
import * as chem from "../src/lib/organic/chemistry.js"
import { families, geometries, hybrids, isomers, lessons, substituents } from "../src/lib/organic/content.js"
import { library, molecules, reactions } from "../src/lib/organic/library.js"
import { bend, createScene, dipole, pose } from "../src/lib/organic/scene.js"
import { panel, results, search, sections } from "../src/lib/organic/panel.js"
import { cloudData } from "../src/lib/organic/cloud.js"
import { organicCards } from "../src/lib/organic/cards.ts"
import { experiments } from "../src/lib/bench/guided/experiments.js"

const rad = Math.PI / 180
const at = (m, i) => chem.vec(...m.xyz.slice(3 * i, 3 * i + 3))
const valence = { C: 4, H: 1, O: 2, N: 3, F: 1, Cl: 1, Br: 1, I: 1, S: 2 }
const plain = (s) => s.replace(/[₀-₉]/g, (d) => d.charCodeAt(0) - 8320)

test("224 molekülün formülü, kütlesi, değerlikleri ve bağ uzunlukları tutarlı", () => {
  assert.equal(molecules.length, 224)
  assert.equal(new Set(molecules.map((m) => m.slug)).size, 224)
  for (const m of molecules) {
    assert.ok(families[m.family] && m.text, m.name)
    assert.equal(m.xyz.length, 3 * m.atoms.length, m.name)
    assert.equal(plain(chem.formula(m.atoms)), m.formula, m.name)
    assert.ok(Math.abs(chem.mass(m.atoms) - m.mass) < 0.03, m.name)
    const hydrogen = m.bonds.filter(([a, b]) => m.atoms[a] === "H" || m.atoms[b] === "H")
    const near = chem.neighbors(m.atoms.length, m.kekule ? [...m.kekule, ...hydrogen] : m.bonds)
    m.atoms.forEach((atom, i) => {
      const sum = near[i].reduce((s, [, o]) => s + o, 0)
      assert.equal(sum, valence[atom] + (m.charge[i] || 0), `${m.name} ${atom}${i}`)
    })
    for (const [a, b] of m.bonds) {
      const d = at(m, a).distanceTo(at(m, b))
      const limit = chem.elements[m.atoms[a]][1] + chem.elements[m.atoms[b]][1] > 0.8 ? 2.2 : 1.62
      assert.ok(d > 0.9 && d < limit, `${m.name} ${m.atoms[a]}–${m.atoms[b]} ${d}`)
    }
    assert.ok(existsSync(new URL(`../public/organik/${m.slug}.webp`, import.meta.url)), m.slug)
  }
})

test("σ ve π bağları doğru sayılır", () => {
  const expected = {
    Metan: [4, 0],
    Eten: [5, 1],
    Etin: [3, 2],
    Benzen: [12, 3],
    Naftalin: [19, 5],
    Etanonitril: [5, 2],
  }
  for (const [name, [sigma, pi]] of Object.entries(expected))
    assert.deepEqual(chem.bondCount(library.get(name)), { sigma, pi }, name)
})

test("Doğal ayna eşleri ve cis bağlar yerinde", () => {
  // Merkezden bakıldığında yön: üç grubun karışık çarpımının işareti
  const turn = (name, center, order) => {
    const m = library.get(name),
      [a, b, c] = order.map((i) => at(m, i).sub(at(m, center)))
    return Math.sign(a.cross(b).dot(c))
  }
  const near = (m, i) => chem.neighbors(m.atoms.length, m.bonds)[i]
  // L-alanin: N, COOH, CH₃ sırası S; adrenalin: OH, CH₂N, halka sırası R
  const alanine = library.get("Alanin"),
    [center] = alanine.chiral
  const rank = near(alanine, center).map(([j]) => [
    j,
    near(alanine, j).filter(([k]) => alanine.atoms[k] === "O").length,
  ])
  const n = rank.find(([j]) => alanine.atoms[j] === "N")[0],
    acid = rank.find(([, o]) => o)[0],
    methyl = rank.find(([j, o]) => alanine.atoms[j] === "C" && !o)[0]
  assert.equal(turn("Alanin", center, [n, acid, methyl]), 1)
  assert.equal(turn("Adrenalin", 3, [4, 2, 5]), -1)
  const rubber = library.get("Doğal kauçuk"),
    list = chem.neighbors(rubber.atoms.length, rubber.bonds)
  for (const [a, b, order] of rubber.bonds.filter((x) => x[2] === 2)) {
    assert.equal(order, 2)
    // Zincirin iki yanı aynı taraftadır: metil taşıyan uçta zincir CH₂'si seçilir.
    const chain = (i, j) =>
      list[i]
        .map(([k]) => k)
        .find(
          (k) => k !== j && rubber.atoms[k] === "C" && list[k].filter(([q]) => rubber.atoms[q] === "H").length < 3,
        )
    const [p, q] = [chain(a, b), chain(b, a)]
    if (p === undefined || q === undefined) continue
    const axis = at(rubber, b).sub(at(rubber, a)).normalize()
    const side = (i, j) => at(rubber, i).sub(at(rubber, j)).projectOnPlane(axis)
    assert.ok(side(p, a).dot(side(q, b)) > 0, `${a}=${b}`)
  }
})

test("Tepkimelerde atomlar ve yük korunur, bağlar denklemdeki yapıları verir", () => {
  assert.equal(reactions.length, 18)
  const total = (charge) => Object.values(charge).reduce((a, b) => a + b, 0)
  const count = (side) => {
    const sum = {}
    for (const term of side.split("+").map((t) => t.trim())) {
      const [, n, body] = term.match(/^(\d*)\s*(.+)$/)
      for (const [, atom, k] of plain(body).matchAll(/([A-Z][a-z]?)(\d*)/g))
        sum[atom] = (sum[atom] || 0) + (n || 1) * (k || 1)
    }
    return sum
  }
  for (const r of reactions) {
    assert.equal(r.frames.length, 4, r.name)
    for (const f of r.frames) assert.equal(f.length, 3 * r.atoms.length, r.name)
    assert.equal(total(r.chargeBefore), total(r.chargeAfter), r.name)
    const [left, right] = r.equation.split("→")
    if (!/[()\[\]ₙ⁻⁺]|\p{Ll}{3}/u.test(r.equation)) assert.deepEqual(count(left), count(right), r.equation)
    for (const [frame, bonds] of [
      [r.frames[0], r.before],
      [r.frames[3], r.after],
    ])
      for (const [a, b] of bonds) {
        const d = Math.hypot(...[0, 1, 2].map((k) => frame[3 * a + k] - frame[3 * b + k]))
        assert.ok(d > 0.7 && d < 2.35, `${r.name} ${r.atoms[a]}${a}–${r.atoms[b]}${b} ${d}`)
      }
  }
})

test("Tepkime canlandırmasında atomlar iç içe geçmez, bağlı kalanlar kopmaz", () => {
  const id = ([a, b]) => Math.min(a, b) + "-" + Math.max(a, b)
  for (const r of reactions) {
    const before = new Set(r.before.map(id)),
      after = new Set(r.after.map(id))
    for (let k = 0; k <= 40; k++) {
      const f = chem.spline([r.frames[1], ...(r.path || []), r.frames[2]], k / 40)
      for (let a = 0; a < r.atoms.length; a++)
        for (let b = a + 1; b < r.atoms.length; b++) {
          const d = Math.hypot(...[0, 1, 2].map((j) => f[3 * a + j] - f[3 * b + j])),
            where = `${r.name} ${r.atoms[a]}${a} ${r.atoms[b]}${b} ${d.toFixed(2)}`
          assert.ok(d > 0.7, where)
          if (before.has(a + "-" + b) && after.has(a + "-" + b)) assert.ok(d < 2.2, where)
        }
    }
  }
})

test("Hidrojen etene aynı taraftan katılır; SN2'de OH⁻ bromun karşısından gelir", () => {
  const point = (f, i) => chem.vec(...f.slice(3 * i, 3 * i + 3))
  const { frames } = reactions.find((r) => r.id === "hidro")
  const f = frames[3],
    axis = point(f, 1).sub(point(f, 0)).normalize(),
    side = (h, c) => point(f, h).sub(point(f, c)).projectOnPlane(axis)
  assert.ok(side(6, 0).angleTo(side(7, 1)) / rad < 65)
  const sn2 = reactions.find((r) => r.id === "sn2")
  for (const g of sn2.frames) {
    const c = point(g, 0)
    assert.ok(point(g, 5).sub(c).angleTo(point(g, 4).sub(c)) / rad > 178)
  }
})

test("Kiral merkezlerin dört kolu da farklıdır", () => {
  for (const m of molecules) {
    let color = [...m.atoms]
    const near = m.atoms.map(() => [])
    for (const [a, b, order] of m.bonds) {
      near[a].push([b, order])
      near[b].push([a, order])
    }
    for (let k = 0; k < 12; k++) {
      const ids = new Map()
      color = color
        .map((c, i) => c + "|" + near[i].map(([j, order]) => color[j] + order).sort())
        .map((key) => ids.get(key) ?? (ids.set(key, "k" + ids.size), "k" + (ids.size - 1)))
    }
    const real = m.atoms.flatMap((a, i) =>
      a === "C" && near[i].length === 4 && new Set(near[i].map(([j]) => color[j])).size === 4 ? [i] : [],
    )
    assert.deepEqual(
      [...(m.chiral || [])].sort((a, b) => a - b),
      real,
      m.name,
    )
  }
})

test("Tartarik asit mezo değildir: iki merkezin eli aynıdır", () => {
  const m = molecules.find((x) => x.alias === "tartarik asit"),
    at = (i) => chem.vec(...m.xyz.slice(3 * i, 3 * i + 3))
  const hand = (c, order) => {
    const [a, b, d] = order.map((i) => at(i).sub(at(c)))
    return Math.sign(a.dot(b.cross(d)))
  }
  assert.equal(hand(3, [4, 1, 5]), hand(5, [6, 7, 3]))
})

test("Amit ve ester bağı serbest dönmez, karbon–karbon tekli bağı döner", () => {
  const rotors = (name) => {
    const { atoms, bonds, rotors } = chem.assemble([{ molecule: molecules.find((m) => m.name === name) }])
    return rotors.map((r) => [
      bonds[r.bond]
        .slice(0, 2)
        .map((i) => atoms[i])
        .sort()
        .join(""),
      r.stiff,
    ])
  }
  assert.ok(rotors("Glisilglisin").some(([kind, stiff]) => kind === "CN" && stiff))
  assert.ok(rotors("Metil etanoat").some(([kind, stiff]) => kind === "CO" && stiff))
  assert.ok(rotors("Bütan").every(([, stiff]) => !stiff))
})

test("VSEPR yönleri örneklerin bağ açılarını ve polarlığını verir", () => {
  for (const [key, g] of Object.entries(geometries)) {
    const [bonded, pairs] = key.split(",").map(Number)
    for (const e of g.examples) {
      const [ends, lone] = chem.domains(bonded, pairs, e.angle)
      assert.deepEqual([ends.length, lone.length], [bonded, pairs], key)
      for (const d of [...ends, ...lone]) assert.ok(Math.abs(d.length() - 1) < 1e-6)
      const angles = ends.flatMap((a, i) => ends.slice(i + 1).map((b) => a.angleTo(b) / rad))
      assert.ok(
        angles.some((x) => Math.abs(x - e.angle) < 0.6),
        `${e.formula}: ${angles.map((x) => x.toFixed(1))}`,
      )
      const polar = !!pairs && !["2,3", "4,2"].includes(key)
      assert.equal(!!dipole(e, [...ends.map((d) => [d, 0]), ...lone.map((d) => [d, 1])]), polar, e.formula)
    }
  }
})

test("Hibrit yönleri son aşamada yazılan bağ açısını verir", () => {
  for (const h of Object.values(hybrids)) {
    const d = bend(h, 1).filter((_, i) => h.ends[i] || h.atom === "C")
    assert.ok(Math.abs(d[0].angleTo(d[1]) / rad - parseFloat(h.angle.replace(",", "."))) < 0.1, h.name)
  }
})

test("İzomerlerin formülü aynı, yapıları farklı", () => {
  for (const set of isomers) {
    const list = set.molecules.map(({ name }) => library.get(name))
    assert.ok(list.every(Boolean), set.title)
    assert.equal(new Set(list.map((m) => m.formula)).size, 1, set.title)
    if (!set.molecules.some((m) => m.mirror))
      assert.equal(new Set(list.map(chem.signature)).size, list.length, set.title)
  }
})

test("Molekül kurma kitaplıktaki yapıları tanır ve değerlikleri korur", () => {
  const names = new Map(molecules.map((m) => [chem.signature(m), m.name]))
  const expected = {
    "CH₃": "Etan",
    OH: "Metanol",
    "NH₂": "Metilamin",
    CHO: "Etanal",
    COOH: "Etanoik asit",
    CN: "Etanonitril",
    Cl: "Klorometan",
    "COCH₃": "Propanon",
    "COOCH₃": "Metil etanoat",
    "OCH₃": "Metoksimetan",
  }
  for (const item of substituents) {
    for (const base of ["Metan", "Benzen", "Eten"]) {
      const m = library.get(base),
        g = chem.fragment(item, library)
      assert.ok(g.leaving >= 0 && g.molecule.atoms[g.leaving] === "H", item[0])
      const next = chem.describe(chem.substitute(m, m.atoms.indexOf("H"), g))
      assert.ok(next.xyz.every(Number.isFinite))
      const near = chem.neighbors(next.atoms.length, next.bonds)
      next.atoms.forEach((atom, i) => {
        const sum = near[i].reduce((s, [, o]) => s + (o === 4 ? 1.5 : o), 0)
        assert.equal(sum, valence[atom] + (next.charge[i] || 0), base + " " + item[0])
      })
      if (base === "Metan" && expected[item[0]]) assert.equal(names.get(chem.signature(next)), expected[item[0]])
    }
  }
})

test("Dönen bağ, bağ uzunluklarını değiştirmez; bulut sonlu değerler verir", () => {
  const m = chem.assemble([{ molecule: library.get("Bütan") }]),
    rotor = m.rotors.find((r) => !r.methyl)
  const moved = pose(m, { vibrate: false, style: "ball", bond: rotor.bond, torsion: 90 }, 0)
  for (const [a, b] of m.bonds)
    assert.ok(Math.abs(moved[a].distanceTo(moved[b]) - at(m, a).distanceTo(at(m, b))) < 1e-9)
  const cloud = cloudData(library.get("Etanol"), true)
  assert.ok(
    cloud.index.length > 1000 &&
      cloud.position.every(Number.isFinite) &&
      cloud.color.every((c) => c >= 0 && c <= 1),
  )
})

test("Bütün bölümler çizilir, kartları ve deney bağlantıları geçerli", () => {
  const known = new Map(experiments().map((e) => [e.id, { id: e.id, name: e.ad, text: e.am }]))
  for (const { ids } of lessons) for (const id of ids) assert.ok(known.has(id), id)
  const state = {
    family: "alkan",
    molecule: 0,
    detail: true,
    query: "",
    style: "ball",
    isomer: 0,
    hybrid: "CH4",
    stage: 4,
    stageNow: 4,
    geometry: "4,0",
    example: 0,
    polyhedron: true,
    dipole: true,
    reactions,
    reaction: 0,
    progress: 0.5,
    selected: [],
    bond: -1,
    torsion: 0,
    quiz: null,
    history: [],
    known: null,
    warning: "",
    angles: true,
    pi: true,
    lone: true,
    functional: true,
    still: true,
  }
  const model = chem.assemble([{ molecule: library.get("Etanol") }])
  for (const [id] of sections) {
    state.section = id
    if (id !== "deney") {
      const scene = createScene(state)
      assert.ok(scene.view instanceof Quaternion)
      const list = scene.build(
        id === "izomer"
          ? chem.assemble(isomers[0].molecules.map(({ name }) => ({ molecule: library.get(name) })))
          : model,
        0.02,
        0,
      )
      assert.ok(list.atoms.length && list.model.radius > 1, id)
      assert.ok(
        list.atoms.every((a) => Number.isFinite(a.p.x + a.p.y + a.p.z + a.r)),
        id,
      )
    }
    const html = panel(state, model, Object.fromEntries(known))
    assert.ok(html.length > 200 && !/undefined|NaN|null/.test(html), id)
  }
  state.detail = false
  assert.match(results({ ...state, query: "aspirin" }), /Asetilsalisilik asit/)
  assert.equal(molecules[search("c6h6")[0]].name, "Benzen")
  assert.equal(organicCards.length, 6)
  for (const card of organicCards) {
    assert.ok(sections.some(([id]) => card.href.endsWith("=" + id)))
    assert.equal(readFileSync(new URL("../public" + card.cover, import.meta.url)).toString("ascii", 8, 12), "WEBP")
  }
})
