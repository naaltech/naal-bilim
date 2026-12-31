import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { atlases, publishedAtlases } from "../src/lib/topics.ts"
import { experiments } from "../src/lib/bench/guided/experiments.js"
import { experimentCards } from "../src/lib/bench/guided/directory.ts"
import { BL } from "../src/lib/bench/guided/notes.js"

const lessons = experiments()

test("Kimya dizininde eski modeller yer almaz, diğer alanların modelleri korunur", () => {
  assert.deepEqual(
    publishedAtlases.map((model) => model.href),
    atlases.filter((model) => model.discipline !== "kimya").map((model) => model.href),
  )
})

test("Sınıflar, deney kodları, görseller ve sonuç soruları eşleşir", () => {
  assert.deepEqual(
    [9, 10, 11, 12, 13].map((g) => lessons.filter((e) => e.g === g).length),
    [33, 41, 38, 59, 17],
  )
  assert.equal(new Set(lessons.map((e) => e.id)).size, 188)
  for (const e of lessons) {
    assert.ok(BL[e.id]?.[0] && e.ad && e.am && e.so && e.steps.length > 0, e.id)
    assert.ok(e.q.s && e.q.ac && e.q.o[e.q.d], e.id)
    for (const [label, check, apply] of e.steps) {
      assert.ok(label, e.id)
      if (e.st) {
        assert.equal(typeof check, "function", e.id)
        assert.equal(typeof apply, "function", e.id)
      } else {
        assert.ok(
          e.ku.split(",").some((pair) => pair.startsWith(check[0] + ":")),
          e.id,
        )
      }
    }
  }
})

test("Kimya dizininde yalnızca adım adım deneylerin kartları yer alır", () => {
  assert.deepEqual(
    experimentCards.map((card) => card.href),
    lessons.map(({ id }) => "/laboratuvar/kimya?deney=" + id),
  )
})

test("Deney kartlarının tümü 616 × 396 piksel", () => {
  for (const { id } of lessons) {
    const thumb = readFileSync(new URL("../public/kimya/" + id + ".webp", import.meta.url))
    assert.equal(thumb.toString("ascii", 8, 12), "WEBP", id)
    const extended = thumb.toString("ascii", 12, 16) === "VP8X"
    const width = extended ? thumb.readUIntLE(24, 3) + 1 : thumb.readUInt16LE(26) & 0x3fff
    const height = extended ? thumb.readUIntLE(27, 3) + 1 : thumb.readUInt16LE(28) & 0x3fff
    assert.deepEqual([width, height], [616, 396], id)
  }
})

test("Birikimli komutların her biri metinde istenen miktarı ekler", () => {
  for (const e of lessons.filter((e) => !e.st)) {
    const added = new Map()
    for (const [label, command] of e.steps) {
      const match = command.match(/^(\w\+\w+):([\d.]+)$/)
      if (!match) continue
      const [, key, total] = match
      const amount = Number(total) - (added.get(key) ?? 0)
      const stated = label.match(/(\d+(?:,\d+)?)\s*(?:mL|g\b|damla)/)
      assert.ok(amount > 0, e.id + " " + label)
      if (stated) assert.equal(amount, Number(stated[1].replace(",", ".")), e.id + " " + label)
      added.set(key, Number(total))
    }
  }
})
