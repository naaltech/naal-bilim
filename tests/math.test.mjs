import test from "node:test"
import assert from "node:assert/strict"
import { bottle, bottlePath, hypercube, section, solids, strip, stripPosition } from "../src/lib/math/geometry.js"

test("Beş düzgün çokyüzlünün yüzleri ve ayrıtları", () => {
  const counts = [
    [4, 6, 4, 3],
    [8, 12, 6, 4],
    [6, 12, 8, 3],
    [20, 30, 12, 5],
    [12, 30, 20, 3],
  ]
  solids.forEach(({ vertices, edges, faces }, i) => {
    const [v, e, f, sides] = counts[i]
    assert.deepEqual([vertices.length, edges.length, faces.length], [v, e, f])
    assert.ok(faces.every((face) => face.ids.length === sides))
    const lengths = edges.map(([a, b]) => vertices[a].distanceTo(vertices[b]))
    assert.ok(Math.max(...lengths) - Math.min(...lengths) < 1e-6)
  })
})

test("Möbius şeridinin sınırı iki turda, silindirinki bir turda kapanır", () => {
  assert.ok(strip(1, 1, true).distanceTo(strip(0, 0, true)) < 1e-9)
  assert.ok(strip(2, 1, true).distanceTo(strip(0, 1, true)) < 1e-9)
  assert.ok(strip(1, 1, false).distanceTo(strip(0, 1, false)) < 1e-9)
  assert.ok(strip(0, 1, false).distanceTo(strip(0, 0, false)) > 0.5)
})

test("Düz şeritteki nokta birleşimlerde de üç boyutlu sınırı izler", () => {
  for (const twist of [true, false]) {
    for (const progress of [0, 25, 49.9, 50, 50.1, 75, 100]) {
      const { turns, u, v } = stripPosition(progress, twist)
      assert.equal(turns, progress / (twist ? 50 : 100))
      assert.ok(u >= 0 && u < 1)
      assert.ok(strip(u, v, twist).distanceTo(strip(turns, 1, twist)) < 1e-9)
    }
  }
})

test("Klein şişesinin iki yarısında da birleşme yönü tersine döner", () => {
  for (const v of [0, 0.1, 0.25, 0.4, 0.5]) {
    assert.ok(bottle(0, v).distanceTo(bottle(1, 0.5 - v)) < 1e-9)
    assert.ok(bottle(0, 0.5 + v).distanceTo(bottle(1, 1 - v)) < 1e-9)
  }
})

test("Klein şemasındaki iki yol, birleşimlerde kesintisiz tek bir tur çifti oluşturur", () => {
  for (const u of [0, 0.25, 0.5, 0.75, 1]) {
    assert.ok(bottle(u, -0.25).distanceTo(bottle(u, 0.75)) < 1e-9)
    assert.ok(bottlePath(u).distanceTo(bottle(u, 0)) < 1e-9)
    assert.ok(bottlePath(1 + u).distanceTo(bottle(u, 0.5)) < 1e-9)
  }
  assert.ok(bottlePath(1).distanceTo(bottlePath(0)) > 0.1)
  assert.ok(bottlePath(2).distanceTo(bottlePath(0)) < 1e-9)
})

test("Noktadan hiperküpe geçiş ve dört boyutlu dönmeler", () => {
  for (let d = 0; d <= 4; d++) {
    const { vertices, edges, squares } = hypercube(d, [18, 37, 52])
    assert.equal(vertices.length, 2 ** d)
    assert.equal(edges.length, d * 2 ** (d - 1))
    assert.equal(squares.length, [0, 0, 1, 6, 24][d])
    for (const [a, b] of edges) {
      const diff = vertices[a].map((x, i) => x - vertices[b][i])
      assert.ok(Math.abs(Math.hypot(...diff) - 2) < 1e-9)
    }
  }
})

test("W kesiti sınırda, merkezde ve döndürülmüş hiperküpte", () => {
  for (const w of [-1, 0, 1]) {
    const { vertices, edges } = section(hypercube(4, [0, 0, 0]), w)
    assert.equal(vertices.length, 8)
    assert.equal(edges.length, 12)
  }
  const rotated = hypercube(4, [30, 20, 40])
  assert.equal(section(rotated, 0).edges.length, 18)
  assert.equal(section(rotated, 2).vertices.length, 0)
})

test("Seyrek çizimde ağ tam bölünür, ızgara çizgileri yerinde kalır", async () => {
  const { density } = await import("../src/lib/math/draw.js")
  const lines = (count, grid) => {
    const at = []
    for (let i = 1; i <= count; i++) if (i % grid === 1 % grid) at.push((i - 1) / count)
    return at.join()
  }
  for (const ribbon of [true, false])
    for (const folding of [true, false]) {
      const full = density(ribbon, folding, false),
        light = density(ribbon, folding, true)
      for (const d of [full, light]) {
        for (const k of ["n", "m", "gridI", "gridJ"]) assert.ok(Number.isInteger(d[k]), `${k} = ${d[k]}`)
        if (!ribbon) assert.ok(Number.isInteger(d.m / 2), "Klein iki yarı")
      }
      assert.equal(lines(light.n, light.gridI), lines(full.n, full.gridI))
      assert.equal(lines(light.m, light.gridJ), lines(full.m, full.gridJ))
      assert.ok(light.n * light.m <= (full.n * full.m) / 2)
    }
})
