import test from "node:test"
import assert from "node:assert/strict"
import { classes, elements, fullConfiguration, groupName, position, shells, state } from "../src/lib/elements.ts"
import { table } from "../src/lib/specimens/lab/table.js"

test("118 element sırayla ve eksiksiz", () => {
  assert.equal(elements.length, 118)
  assert.equal(new Set(elements.map((e) => e.s)).size, 118)
  assert.equal(new Set(elements.map((e) => e.ad)).size, 118)
  const ids = new Set(classes.map(([id]) => id))
  elements.forEach((e, i) => {
    assert.equal(e.z, i + 1)
    assert.ok(ids.has(e.sinif) && e.metin && e.kesif, e.s)
    if (e.erime && e.kaynama) assert.ok(e.erime < e.kaynama, e.s)
  })
})
test("Elektron dizilimleri atom numarasını verir ve alt kabuklar taşmaz", () => {
  const cap = { s: 2, p: 6, d: 10, f: 14 }
  for (const { z, s } of elements) {
    assert.equal(shells(z).reduce((a, b) => a + b), z, s)
    // Paladyum istisnadır: 5s boş, 4d tam doludur.
    assert.equal(shells(z).length, s === "Pd" ? 4 : position(z).period, s)
    for (const part of fullConfiguration(z).split(" ")) assert.ok(Number(part.slice(2)) <= cap[part[1]], s)
  }
})
test("Tablodaki yerler benzersizdir ve laboratuvar tablosuyla aynıdır", () => {
  assert.equal(new Set(elements.map(({ z }) => position(z).row + "/" + position(z).column)).size, 118)
  table.forEach(([symbol, name, group, period, radius], i) => {
    const e = elements[i]
    assert.deepEqual([e.s, e.ad, position(e.z).group, position(e.z).period, e.yaricap], [symbol, name, group, period, radius])
  })
  assert.deepEqual([57, 58, 71, 72, 89, 103, 104, 118].map((z) => position(z).group), [3, null, null, 4, 3, null, 4, 18])
  assert.deepEqual([1, 3, 8, 10, 11, 12, 18].map(groupName), ["1A", "3B", "8B", "8B", "1B", "2B", "8A"])
})
test("25 °C'taki hâller erime ve kaynama noktalarıyla uyumludur", () => {
  for (const { z, s, erime, kaynama } of elements.slice(0, 103)) {
    if (kaynama && kaynama < 298) assert.equal(state(z), "gaz", s)
    else if (erime && erime < 298) assert.equal(state(z), "sivi", s)
    else if (erime) assert.equal(state(z), "kati", s)
  }
})
