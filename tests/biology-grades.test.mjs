import test from "node:test"
import assert from "node:assert/strict"
import { atlases } from "../src/lib/topics.ts"
import { readFileSync } from "node:fs"

const models = atlases.filter((model) => model.discipline === "biyoloji")

test("Bütün biyoloji modelleri bir kez ve sınıf sırasıyla listelenir", () => {
  const source = readFileSync(new URL("../src/lib/topics.ts", import.meta.url), "utf8")
  const rows = (name) => {
    const block = source.split("const " + name + " = [")[1].split("] as const")[0]
    return [...block.matchAll(/\[\s*"([a-z-]+)",/g)].map((match) => match[1])
  }
  assert.deepEqual(
    models.map((model) => model.slug).sort(),
    [...rows("originals"), ...rows("biology")].sort(),
  )
  const grades = models.map((model) => parseInt(model.grade))
  assert.deepEqual(grades, grades.toSorted((a, b) => a - b))
  assert.deepEqual([...new Set(grades)], [9, 10, 11, 12])
  assert.deepEqual(models.map((model) => model.number), models.map((_, i) => i + 1))
})

test("Örnek modeller konunun işlendiği sınıfta yer alır", () => {
  const grade = (slug) => models.find((model) => model.slug === slug).grade
  for (const [slug, expected] of Object.entries({
    protein: "9. sınıf", zar: "9. sınıf", omurgali: "9. sınıf",
    solunum: "10. sınıf", sindirim: "10. sınıf", donguler: "10. sınıf",
    goz: "11. sınıf", kasilma: "11. sınıf", bobrek: "11. sınıf",
    bolunme: "12. sınıf", dna: "12. sınıf",
  }))
    assert.equal(grade(slug), expected, slug)
})
