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

import { guide } from "../src/lib/geography/guide.js"
import { geographyLinks } from "../src/lib/specimen/connections.js"
import {
  spherePoint,
  solarMinutes,
  sunLatitudes,
  daylight,
  faultSlope,
  slip,
  cone,
  lavaZ,
  volcanoField,
  river,
  valley as valleyAxis,
  bend,
  delta,
} from "../src/lib/geography/science.js"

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

test("Coğrafya modelleri sınıflara, kaynaklara ve ilişkili modele bağlanır", () => {
  const models = atlases.filter((m) => m.discipline === "cografya")
  assert.deepEqual(
    models.map((m) => m.grade),
    [...Array(7).fill("9. sınıf"), ...Array(9).fill("10. sınıf")],
  )
  for (const { slug } of models) {
    if (slug !== "izohips") assert.ok(guide[slug].sources.length && guide[slug].modes.length >= 2)
    for (const target of geographyLinks[slug]) assert.ok(atlases.some((m) => m.slug === target))
  }
})

test("Seçilen meridyen ve paralel kürede kesişir, güneş saati doğuya doğru ilerler", () => {
  for (const lat of [-89, 0, 41, 89])
    for (const lon of [-180, -90, 0, 29, 90, 180]) {
      const [x, y, z] = spherePoint(lat, lon)
      assert.ok(Math.abs(Math.hypot(x, y, z) - 1) < 1e-12)
      assert.ok(Math.abs((Math.asin(y) * 180) / Math.PI - lat) < 1e-9)
      assert.ok(Math.abs((Math.atan2(x, z) * 180) / Math.PI - lon) < 1e-9)
    }
  assert.equal(solarMinutes(29), 116)
  assert.equal(solarMinutes(-15), -60)
})

test("Gündüz süresi ışık alan paralel yayıyla uyumlu, zıt enlemlerde toplamı 24 saat", () => {
  for (const dec of sunLatitudes) {
    const sun = spherePoint(dec, -38)
    for (const lat of [-89, -70, -41, 0, 41, 70, 89]) {
      const hours = daylight(lat, dec)
      assert.ok(Math.abs(hours + daylight(-lat, dec) - 24) < 1e-9)
      if (!dec || !lat) assert.equal(hours, 12)
      let count = 0
      for (let i = 0; i < 3600; i++) {
        const dot = spherePoint(lat, i / 10).reduce((sum, x, j) => sum + x * sun[j], 0)
        if (dot > 0) count++
      }
      assert.ok(Math.abs(count / 150 - hours) < 0.01)
    }
  }
  assert.equal(daylight(70, sunLatitudes[0]), 24)
  assert.equal(daylight(70, sunLatitudes[2]), 0)
})

test("Kayma boyunca eğik bloklar fay düzleminden ayrılmaz, doğrultu atımı yataydır", () => {
  for (const mode of [0, 1, 2])
    for (const t of [0, 0.5, 1]) {
      const [dx, dy, dz] = slip(mode, t)
      for (const y of [-2, -1, 0])
        assert.ok(Math.abs(y * faultSlope(mode) + dx - (y + dy) * faultSlope(mode)) < 1e-10)
      assert.equal(Math.sign(dy) || 0, t ? [-1, 1, 0][mode] : 0)
      if (mode === 2) assert.ok(dx === 0 && dy === 0 && dz === 1.6 * t)
      else assert.equal(dz, 0)
    }
})

test("Akarsular yükselmeden akar, delta kolları denize ulaşır, krater çukurdur", () => {
  for (const [mode, axis] of [valleyAxis, bend, delta].entries()) {
    let last = Infinity
    for (let i = 0; i <= 500; i++) {
      const z = i / 100 - 2.5
      const [y, distance] = river(mode, axis(z), z)
      assert.ok(distance < 0 && y <= last)
      last = y
      if (mode === 2 && z > -0.96)
        for (const sign of [-1, 1]) assert.ok(river(mode, axis(z) + sign * 0.57 * (z + 0.96), z)[1] < 0)
    }
    assert.equal(last, 0)
  }
  const z = Math.PI / 4.24
  assert.ok(river(1, bend(z) + 0.34, z)[0] > river(1, bend(z) - 0.34, z)[0])
  for (let i = 0; i < 360; i += 5) {
    const a = (i * Math.PI) / 180
    const rim = cone(0.48 * Math.sin(a), 0.48 * Math.cos(a))
    // Lavın taştığı yarık dışında krater kenarı gölün üstünde kalır.
    if (Math.sin(a) <= 0 || Math.abs(0.48 * Math.cos(a) - lavaZ(0.48 * Math.sin(a))) > 0.22)
      assert.ok(rim > cone(0, 0))
    assert.ok(rim > cone(2 * Math.sin(a), 2 * Math.cos(a)))
  }
})

test("Lav gölü ile akıntı kesintisiz birleşir ve lav yamaçta alçalır", () => {
  let last = Infinity
  for (let i = 0; i <= 256; i++) {
    const x = i / 100
    const [y, , distance] = volcanoField(x, lavaZ(x))
    assert.ok(distance <= 0)
    assert.ok(i <= 16 ? y <= last : y < last)
    last = y
  }
})
