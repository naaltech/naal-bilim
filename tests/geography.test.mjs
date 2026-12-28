import test from "node:test"
import assert from "node:assert/strict"
import { atlases } from "../src/lib/topics.ts"
import {
  cell,
  cols,
  createTerrain,
  east,
  features,
  mouth,
  passZ,
  riverX,
  south,
} from "../src/lib/geography/terrain.js"

const terrain = createTerrain()
const { height, heights } = terrain
const [peak, pass, valley, ridge, steep, gentle, coast] = features(terrain)

test("Coğrafya dizini ve şematik arazinin doruk, boyun, vadi ve sırt konumları", () => {
  const model = atlases.find((m) => m.slug === "izohips")
  assert.equal(model.discipline, "cografya")
  assert.equal(model.grade, "9. sınıf")
  assert.equal(
    heights.reduce((a, b) => Math.max(a, b)),
    peak.h,
  )
  for (const sign of [-1, 1]) {
    for (const p of [pass, valley]) assert.ok(height(p.x + sign * 100, p.z) > p.h)
    assert.ok(height(pass.x, pass.z + sign * 100) < pass.h)
    for (const dx of [cell, 100]) assert.ok(height(ridge.x + sign * dx, ridge.z) < ridge.h)
  }
  const slope = ({ x, z }) =>
    Math.hypot(height(x + 50, z) - height(x - 50, z), height(x, z + 50) - height(x, z - 50)) / 100
  assert.ok(slope(steep) > 3 * slope(gentle))
})

test("Akarsu yatağı boyundan kıyıya kesintisiz alçalır ve 0 metrede denize ulaşır", () => {
  let last = pass.h
  for (let z = passZ + 1; z <= mouth; z++) {
    const h = height(riverX(z), z)
    assert.ok(h < last && h >= 0, "z = " + z)
    last = h
  }
  assert.equal(last, 0)
  assert.equal(coast.h, 0)
  assert.ok(height(coast.x, coast.z + cell) < 0)
})

test("Profilin ve izohipslerin yükseltileri, aralığa bakılmaksızın 3B yüzeyle aynıdır", () => {
  for (const t of [0, 0.5, 1, (south + passZ) / (2 * south)]) {
    const z = south * (2 * t - 1)
    const profile = terrain.profile(z)
    assert.equal(profile.length, cols)
    profile.forEach((h, i) => assert.equal(h, Math.max(0, height(-east + i * cell, z))))
    for (const interval of [50, 100, 200]) {
      const hits = terrain.crossings(z, interval)
      if (t !== 1) assert.ok(hits.length > 0)
      for (const p of hits) {
        assert.equal(p.h % interval, 0)
        assert.ok(Math.abs(height(p.x, z) - p.h) < 1e-6)
      }
    }
  }
})

test("Kıyı kesişimleri deniz tabanına değil 0 m çizgisine oturur", () => {
  let count = 0
  for (let z = 0; z <= south; z += cell) {
    for (const { x, h } of terrain.crossings(z, 100)) {
      if (h === 0) {
        assert.ok(Math.abs(height(x, z)) < 1e-6)
        count++
      }
    }
  }
  assert.ok(count > 0)
})
