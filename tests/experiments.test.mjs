import test from "node:test"
import assert from "node:assert/strict"
import {
  flight,
  optics,
  intensity,
  circuit,
  field,
  conic,
  sectionIndex,
  escape,
  rad,
} from "../src/lib/experiments/model.js"
import { foldedStrip, foldedBottle, strip, bottle } from "../src/lib/math/geometry.js"
import { spatialGuide } from "../src/lib/math/spatial-guide.ts"
import { guide } from "../src/lib/experiments/guide.ts"
import { atlases } from "../src/lib/topics.ts"
import { access } from "node:fs/promises"

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + " ≠ " + b)

test("Her deneyin kartı, sayfası ve ayarları var", async () => {
  const entries = atlases.filter(
    (m) => m.discipline === "fizik" || (m.discipline === "matematik" && m.number > 4),
  )
  assert.deepEqual(new Set(entries.map((m) => m.slug)), new Set([...Object.keys(guide), ...Object.keys(spatialGuide)]))
  for (const { slug } of entries) {
    const page = slug in spatialGuide ? "[...spatial]" : slug
    for (const path of ["assets/specimens/" + slug + ".webp", "pages/laboratuvar/" + page + ".astro"])
      await access(new URL("../src/" + path, import.meta.url))
    if (slug in spatialGuide) continue // Ayarların sınırları spatial.test.mjs içinde denetlenir.
    for (const [, , , max, value] of guide[slug].ranges) assert.ok(value <= max)
  }
})
test("Eş hızlı tümler atışlar aynı noktaya düşer, en uzun menzil 45 derecededir", () => {
  for (let angle = 5; angle <= 85; angle++) {
    const f = flight(30, angle)
    close(f.range, flight(30, 90 - angle).range)
    close(f.at(f.duration)[1], 0)
    close(f.at(f.duration / 2)[1], f.peak)
    assert.ok(f.range <= flight(30, 45).range)
  }
})
test("Çift yarıkta merkezi aydınlık ve yarım dalga farkında karanlık saçak oluşur", () => {
  for (const wave of [16, 34, 60]) {
    close(intensity(0, wave), 1)
    close(intensity(wave / 2, wave), 0)
    close(intensity(wave, wave), 1)
  }
})
test("Toplayıcı ve dağıtıcı optik elemanlarda görüntünün konumu ve yönü", () => {
  for (const i of [0, 2]) {
    close(optics(20, 10, i).m, -1)
    close(optics(5, 10, i).d, -10)
    assert.equal(optics(10, 10, i).d, Infinity)
    close(optics(20, 10, i + 1).m, 1 / 3)
  }
})
test("Açık devre, kısa devre ve seri ampul bağlantısı", () => {
  assert.equal(circuit([[1, 0]], 6, 10).short, true)
  assert.equal(circuit([[0, 4]], 6, 10).current, 0)
  const w = [
    [0, 2],
    [4, 3],
    [1, 5],
  ]
  close(circuit(w, 6, 10).current, 0.3)
  close(circuit(w, 6, 10).power, 0.9)
  assert.ok(circuit(w, 6, 20).power < 0.9)
  close(
    circuit(
      [
        [4, 0],
        [5, 1],
      ],
      6,
      20,
    ).power,
    3.6,
  )
})
test("Eş yükler ortada birbirinin alanını götürür", () => {
  const charges = [
    [-2, 0, 1],
    [2, 0, 1],
  ]
  assert.deepEqual(field(charges, 0, 0), [0, 0])
  charges[1][2] = -1
  close(field(charges, 0, 0)[0], 0.5)
})
test("Dört kesitin noktaları hem koni hem de düzlem denklemini sağlar", () => {
  const angles = [0, 26, 45, 72]
  assert.deepEqual(angles.map(sectionIndex), [0, 1, 2, 3])
  for (const angle of angles) {
    const zs = []
    for (let t = 0.1; t < 6.2; t += 0.25) {
      const [x, y, z] = conic(angle, t)
      close(z * z, x * x + y * y)
      close(z * Math.cos(angle * rad) - x * Math.sin(angle * rad), 0.38)
      zs.push(z)
    }
    assert.equal(
      zs.some((z) => z < 0),
      angle > 45,
    )
  }
})
test("Mandelbrot kümesinde sabit, periyodik ve kaçan noktalar", () => {
  for (const [x, y] of [
    [0, 0],
    [-1, 0],
    [0, 1],
    [-2, 0],
  ])
    assert.equal(escape(x, y, 150), -1)
  for (const [x, y] of [
    [1, 0],
    [2, 2],
    [0.5, 0.5],
  ])
    assert.ok(escape(x, y, 150) > 0)
})
test("Düz şerit açılır, son kare silindir veya Möbius yüzeyiyle örtüşür", () => {
  for (const twist of [true, false])
    for (const v of [0, 0.5, 1]) {
      for (const u of [0, 0.25, 0.6, 1]) {
        close(foldedStrip(u, v, twist, 0).z, 0)
        close(foldedStrip(u, v, twist, 0.999999999).distanceTo(strip(u, v, twist)), 0)
      }
      close(foldedStrip(1, v, twist, 1).distanceTo(foldedStrip(0, twist ? 1 - v : v, twist, 1)), 0)
    }
})
test("Klein karesi önce tüp, sonra tabanı ters yönde birleşen bir şişe olur", () => {
  for (const u of [0, 0.1, 0.5, 1]) {
    close(foldedBottle(u, 0, 0).z, 0)
    for (const t of [0.4, 0.45, 0.7, 0.85, 0.96, 1])
      close(foldedBottle(u, -0.25, t).distanceTo(foldedBottle(u, 0.75, t)), 0)
  }
  for (const v of [-0.25, 0, 0.2, 0.5, 0.75]) {
    close(foldedBottle(0, v, 1).distanceTo(foldedBottle(1, 0.5 - v, 1)), 0)
    close(foldedBottle(1, v, 1).distanceTo(bottle(0.75, v)), 0)
  }
})
