import { test } from "node:test"
import assert from "node:assert/strict"
import {
  accepts,
  bottles,
  capacity,
  duringPour,
  equation,
  keys,
  mix,
  reactions,
} from "../src/lib/bench/chemistry.ts"

const nearly = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + " ≠ " + b)
const charge = (s) => (s.includes("³") ? 3 : s.includes("²") ? 2 : 1) * (s.endsWith("⁺") ? 1 : -1)
function countAtoms(side) {
  const counts = {}
  for (const part of side.split(" + ")) {
    const formula = part
      .replace(/\((suda|g|k|s)\)/g, "")
      .replace(/[⁻⁺²³]/g, "")
      .replace(/[₂₃₄]/g, (d) => "₂₃₄".indexOf(d) + 2)
    const n = parseInt(formula) || 1
    const expanded = formula.replace(/\(([A-Za-z0-9]+)\)(\d+)/g, (_, s, k) => s.repeat(+k))
    for (const [, atom, k] of expanded.matchAll(/([A-Z][a-z]?)(\d*)/g))
      counts[atom] = (counts[atom] ?? 0) + n * (Number(k) || 1)
  }
  return counts
}
test("Tam ve net iyonik denklemlerde atom ve yük korunur", () => {
  for (const r of reactions) {
    for (const net of [true, false]) {
      const [left, right] = equation(r, net).split(" → ")
      assert.deepEqual(countAtoms(left), countAtoms(right), r.title)
    }
    assert.equal(
      r.consumes.reduce((n, v) => n + charge(v), 0),
      0,
    )
  }
})
test("Tüm çiftlerde, ekleme sıralarında ve hacimlerde yük ve madde miktarları tutarlı", () => {
  for (const a of keys)
    for (const b of keys) {
      assert.equal(accepts([a], b), accepts([b], a))
      if (!accepts([a], b)) continue
      for (let x = 25; x < capacity; x += 25)
        for (let y = 25; y <= capacity - x; y += 25) {
          const pours = [
            { id: a, ml: x },
            { id: b, ml: y },
          ]
          const m = mix(pours)
          assert.deepEqual(m.ions, mix(pours.reverse()).ions)
          nearly(m.total, x + y)
          assert.ok(m.strength >= 0 && m.strength <= 1)
          let q = 0
          for (const [ion, amount] of Object.entries(m.ions)) {
            assert.ok(amount >= 0)
            q += amount * charge(ion)
            nearly(amount + (m.reaction?.consumes.filter((v) => v === ion).length ?? 0) * m.product, m.before[ion])
          }
          nearly(q, 0)
          if (m.reaction) assert.ok(m.reaction.consumes.some((ion) => m.ions[ion] === 0))
        }
    }
})
test("Katsayılar ve eşdeğerlik noktasında tükenen iyonlar", () => {
  for (const r of reactions) {
    const [a, b, p] = r.ratio
    const m = mix([
      { id: r.a, ml: a * 50 },
      { id: r.b, ml: b * 50 },
    ])
    assert.equal(m.reaction, r)
    assert.equal(m.product, p * 5)
    assert.ok(r.consumes.every((ion) => m.ions[ion] === 0))
    for (const id of keys) assert.equal(accepts(m.ids, id), m.ids.includes(id))
  }
  assert.equal(
    mix([
      { id: "CuSO4", ml: 75 },
      { id: "NaOH", ml: 75 },
    ]).ions["Cu²⁺"],
    3.75,
  )
  assert.equal(
    mix([
      { id: "NaHCO3", ml: 25 },
      { id: "HCl", ml: 50 },
    ]).product,
    2.5,
  )
})
test("Asit, nötr ve bazik çözelti renkleri yalnız belirteçle değişir", () => {
  const set = new Set()
  for (const [acid, base, ph] of [
    [50, 0, 1],
    [75, 25, 1.30103],
    [50, 50, 7],
    [25, 75, 12.69897],
    [0, 50, 13],
  ]) {
    const p = [
      { id: "HCl", ml: acid },
      { id: "NaOH", ml: base },
    ].filter((v) => v.ml)
    nearly(Math.round(mix(p).ph * 1e5) / 1e5, ph)
    assert.equal(mix(p).color, bottles.HCl.color)
    set.add(mix(p, true).color)
  }
  assert.equal(set.size, 3)
  assert.equal(mix([]).ph, null)
  assert.equal(
    mix([
      { id: "NaCl", ml: 50 },
      { id: "KI", ml: 50 },
    ]).reaction,
    undefined,
  )
  assert.equal(accepts(["CuSO4"], "KI"), false)
})

test("Dökme sırasında iyonlar, çökelek ve belirteç behere ulaşan hacme uyar", () => {
  const copper = [
    { id: "CuSO4", ml: 50 },
    { id: "NaOH", ml: 100 },
  ]
  for (const fraction of [0, 0.5, 1]) {
    const m = duringPour(copper, false, fraction)
    nearly(m.total, 50 + fraction * 100)
    nearly(m.ions["Cu²⁺"], 5 * (1 - fraction))
    nearly(m.product, 5 * fraction)
    nearly(m.strength, (1 - fraction) / (1 + 2 * fraction))
  }
  const acid = [
    { id: "HCl", ml: 50 },
    { id: "NaOH", ml: 100 },
  ]
  for (const [fraction, ph] of [
    [0, 1],
    [0.5, 7],
    [1, 14 + Math.log10(5 / 150)],
  ])
    nearly(duringPour(acid, true, fraction).ph, ph)
})
