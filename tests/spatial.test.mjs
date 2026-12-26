import test from "node:test"
import { Group, Vector3 } from "three"
import { drawings } from "../src/lib/math/spatial-draw.js"
import assert from "node:assert/strict"
import { access } from "node:fs/promises"
import { spatialModels, sponge, solid, knot, quadric } from "../src/lib/math/spatial.js"
import { spatialGuide } from "../src/lib/math/spatial-guide.ts"
import { mathLinks } from "../src/lib/specimen/connections.js"
import { mathematics } from "../src/lib/topics.ts"
import * as models from "../src/lib/math/constructions.js"

const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, a + " ≠ " + b)
const samples = [0, 0.5, 1]
test("3B matematik kataloğunda her seçeneğin sınır ve orta değerleri çalışır", async () => {
  const slugs = new Set(mathematics.map((m) => m[0]))
  assert.deepEqual(Object.keys(spatialModels).sort(), Object.keys(spatialGuide).sort())
  for (const [slug, model] of Object.entries(spatialModels)) {
    assert.ok(slugs.has(slug))
    assert.ok(mathLinks[slug].every((s) => s !== slug && slugs.has(s)))
    await access(new URL("../src/assets/specimens/marks/" + slug + ".svg", import.meta.url))
    const guide = spatialGuide[slug]
    assert.ok(guide.options[guide.start] && guide.references.length)
    guide.options.forEach((_, i) => {
      const [min, max, start] = model.range(i)
      assert.ok(start >= min && start <= max)
      for (const x of [...samples.map((t) => Math.round(min + (max - min) * t)), start]) {
        const { stats, note, value } = model.calculate(i, x)
        assert.ok(note && value && stats.length, slug)
        assert.doesNotMatch(JSON.stringify(stats), /NaN|∞|null|undefined/, slug)
      }
    })
  }
})

test("Menger süngerinin her basamağında orta üçlülerin kesişimi boş kalır", () => {
  for (let i = 0; i <= 3; i++) {
    const n = 3 ** i,
      { cells } = sponge(i, n)
    assert.equal(cells.length, 20 ** i)
    assert.equal(new Set(cells.map((p) => p.join())).size, cells.length)
    for (const p of cells) {
      for (let k = 1; k < n; k *= 3) assert.ok(p.filter((x) => Math.floor(x / k) % 3 === 1).length < 2)
    }
    for (const t of samples) {
      const layers = Math.max(1, Math.round(n * t))
      assert.deepEqual(
        sponge(i, layers).cells,
        cells.filter((p) => p[2] < layers),
      )
    }
  }
})
test("Torus yolları yüzeyde kapanır ve Hopf halkaları ayrıdır", () => {
  for (let i = 0; i < 4; i++) {
    const { count, path } = knot(i, 0)
    assert.equal(count, i === 3 ? 2 : 1)
    for (let k = 0; k < count; k++) {
      near(path(0, k).distanceTo(path(1, k)), 0)
      for (let j = 0; j < 100; j++) {
        const { x, y, z } = path(j / 100, k)
        near(Math.hypot(Math.hypot(x, y) - 1, z), 0.48)
        if (k) for (let l = 0; l < 100; l++) assert.ok(path(j / 100, 1).distanceTo(path(l / 100)) > 0.224)
      }
    }
  }
})
test("Dönel hacimler profilin küçük kesik konilerine ayrılmasıyla doğrulanır", () => {
  for (let i = 0; i < 3; i++)
    for (const t of samples) {
      const { profile, swept } = solid(i, t * 360)
      let v = 0
      profile.slice(1).forEach(([r, h], j) => {
        const [s, y] = profile[j]
        v += (Math.PI * (h - y) * (r * r + r * s + s * s)) / 3
      })
      near(swept, t * v, 0.001)
    }
})
test("Yatay kesitlerin tüm noktaları yüzeyin ve düzlemin denklemini sağlar", () => {
  for (let i = 0; i < 3; i++)
    for (const h of i === 1 ? [0, 80, 160] : [-80, 0, 80]) {
      const { surface, curves } = quadric(i, h)
      const equation = ({ x, y, z }) =>
        [x * x - z * z - y, x * x + z * z - y, x * x + z * z - y * y - 0.36][i]
      for (const t of [0, 0.27, 0.5, 0.9, 1]) {
        near(equation(surface(t, t * 0.8)), 0)
        for (const curve of curves) {
          near(curve(t).y, h / 100)
          near(equation(curve(t)), 0)
        }
      }
    }
})
test("Dörtyüzlüler her adımda yarı hacim bırakır", () => {
  for (let i = 0; i <= 4; i++) {
    const { pieces, size } = models.tetrahedron(i, 0)
    near(pieces.length * size ** 3, 2 ** -i)
    assert.equal(new Set(pieces.map((p) => p.center.toArray().join())).size, 4 ** i)
  }
})
test("Helis adımı, Lissajous periyodu ve Bézier uçları", () => {
  for (let i = 0; i < 3; i++)
    for (const t of samples) {
      const pitch = 0.2 + 0.6 * t
      const { path } = models.helix(i, pitch * 100)
      near(path(0).distanceTo(path(1 / [2, 3, 5][i])), pitch)
      const wave = models.lissajous(i, t * 360)
      near(wave.path(0).distanceTo(wave.path(1)), 0)
      const curve = models.bezier(i, t * 100)
      near(curve.path(0).distanceTo(curve.rows[0][0]), 0)
      near(curve.path(1).distanceTo(curve.rows[0].at(-1)), 0)
      near(curve.path(t).distanceTo(curve.rows.at(-1)[0]), 0)
    }
})
test("Prizma, kesik piramit ve Cavalieri hacimleri", () => {
  near(+models.prism(1, 200).stats[2][0], 4)
  for (const h of [0.1, 1, 2]) {
    const { scale, stats } = models.frustum(1, h * 100)
    near(Number(stats[2][0].replace(",", ".")), (h * 2 * (1 + scale + scale ** 2)) / 3, 0.0001)
  }
  for (let i = 0; i < 3; i++)
    for (const x of samples) {
      const { stats } = models.cavalieri(i, x * 120)
      assert.equal(stats[1][0], stats[2][0])
      assert.equal(stats[1][0], models.cavalieri(i, 0).stats[1][0])
    }
})
test("Küresel üçgenin kutup açısı ve ekvator yayı eşleşir", () => {
  for (const i of [0, 1])
    for (const degrees of [10, 90, 170]) {
      const { surface } = models.spherical(i, degrees)
      near(surface(0.5, 1).y, i ? -1 : 1)
      near(surface(0, 0).angleTo(surface(1, 0)), (degrees * Math.PI) / 180)
      near(surface(0.37, 0.61).length(), 1)
    }
})
test("Her açınım beş menteşe etrafında katlanıp sekiz köşeli küp olur", () => {
  for (let i = 0; i < 3; i++)
    for (const angle of [0, 45, 90]) {
      const { faces, hinges } = models.net(i, angle)
      assert.equal(hinges.length, 5)
      for (const [a, b] of hinges) {
        near(a.distanceTo(b), 1)
        assert.equal(
          faces.filter((f) => [a, b].every((p) => f.corners.some((q) => q.distanceTo(p) < 1e-8))).length,
          2,
        )
      }
      if (angle === 90) {
        const corners = faces.flatMap((f) => f.corners)
        for (const p of corners) assert.equal(corners.filter((q) => p.distanceTo(q) < 1e-8).length, 3)
      }
    }
})
test("Vektörel çarpımın yönü ve determinantın işareti", () => {
  for (const angle of [0, 45, 90, 180]) {
    const { a, b, result } = models.vectors(2, angle)
    near(result.dot(a), 0)
    near(result.dot(b), 0)
    near(result.y, Math.sin((angle * Math.PI) / 180))
  }
  for (let i = 0; i < 3; i++)
    for (const h of [-100, 0, 100]) {
      const { stats } = models.determinant(i, h)
      near(+stats[0][0], h / 100)
      near(+stats[1][0], Math.abs(h / 100))
    }
})
test("Zarların dağılımı 36 eş olasılıklı durum içerir", () => {
  for (let n = 2; n <= 12; n++) {
    const { hits } = models.dice(0, n)
    assert.equal(hits, 6 - Math.abs(7 - n))
    assert.equal(models.dice(1, n).hits + models.dice(2, n).hits, 36 + hits)
  }
})
test("Riemann yaklaşım hatası azalır ve minimal yüzey dönüşümünde yay uzunluğu korunur", () => {
  for (let i = 0; i < 3; i++) {
    const error = (n) => Math.abs(models.riemann(i, n).sum - 1 / 3)
    assert.ok(error(64) < error(32) && error(32) < error(2))
  }
  for (const i of [0, 1])
    for (const a of [0, 45, 90]) {
      const { surface } = models.minimal(i, a)
      let length = 0
      for (let j = 0; j < 500; j++) length += surface(j / 500, 0.5).distanceTo(surface((j + 1) / 500, 0.5))
      near(length, (i + 1) * Math.PI, 0.0001)
    }
})
test("Komşu küreler örtüşmez ve altın açı noktaları kürenin üstündedir", () => {
  for (let i = 0; i < 3; i++) {
    const { centers } = models.packing(i, 200)
    assert.equal(centers.length, [6, 8, 12][i])
    centers.forEach((p, k) => {
      near(p.length(), 2)
      for (const q of centers.slice(k + 1)) assert.ok(p.distanceTo(q) > 2 - 1e-8)
    })
    const { points } = models.golden(i, 185)
    points.forEach((p) => near(p.length(), 1))
    const longitudes = points.map((p) => Math.round(1e7 * Math.atan2(p.z, p.x)))
    assert.equal(new Set(longitudes).size, [185, 3, 5][i])
  }
})

test("Çok küçük pozitif alan ve hata sıfırdan ayırt edilir", () => {
  const parse = (value) => Number(value.replace(",", "."))
  near(parse(models.riemann(1, 64).stats[1][0]), 1 / (12 * 64 ** 2), 5e-9)
  near(parse(models.frustum(0, 199).stats[1][0]), ((3 * Math.sqrt(3)) / 4) * 0.005 ** 2, 5e-9)
  assert.equal(models.frustum(0, 200).stats[1][0], "0")
  assert.equal(models.minimal(1, 0).stats[1][0], "0")
})

test("Her modelin geometrisi varsayılan ölçekte dönerken kadraj içinde kalır", () => {
  const p = new Vector3()
  for (const [slug, model] of Object.entries(spatialModels)) {
    const [build, extent] = drawings[slug]
    spatialGuide[slug].options.forEach((_, i) => {
      const [min, max, initial] = model.range(i)
      for (const amount of new Set([min, max, initial, Math.round((min + max) / 2)])) {
        const group = new Group()
        build(group, model.calculate(i, amount), true, i)
        group.updateMatrixWorld()
        let radius = 0
        group.traverse((o) => {
          if (o.isInstancedMesh) {
            o.computeBoundingSphere()
            // Örneklerin merkezi sıfırdan farklı olabildiği için tek tek denetle.
            o.geometry.computeBoundingSphere()
            for (let k = 0; k < o.count; k++) {
              p.fromArray(o.instanceMatrix.array, k * 16 + 12)
              radius = Math.max(radius, p.length() + o.geometry.boundingSphere.radius)
            }
          } else if (o.geometry) {
            const vertices = o.geometry.attributes.position
            for (let k = 0; k < vertices.count; k++) {
              p.fromBufferAttribute(vertices, k).applyMatrix4(o.matrixWorld)
              radius = Math.max(radius, p.length())
            }
          }
        })
        assert.ok(radius > 0 && radius <= extent, [slug, i, amount, radius, extent].join(" "))
      }
    })
  }
})
test("Kesik piramidin üst çokgeni yanal yüzün köşelerine oturur", () => {
  for (let i = 0; i < 3; i++) {
    const group = new Group()
    drawings["kesik-piramit"][0](group, models.frustum(i, 105), true, i)
    group.updateMatrixWorld()
    const cap = group.children.find((o) => o.geometry.type === "CircleGeometry")
    const rim = group.children.filter((o) => o.isLine)[1].geometry.attributes.position
    for (let j = 0; j < rim.count; j++) {
      const a = new Vector3().fromBufferAttribute(rim, j)
      const b = new Vector3()
        .fromBufferAttribute(cap.geometry.attributes.position, j + 1)
        .applyMatrix4(cap.matrixWorld)
      near(a.distanceTo(b), 0, 0.0002)
    }
  }
})

test("Çakışan toplam ve fark okları paralel taşınır, tepe kesiti açıklanır", () => {
  for (const [i, angle] of [
    [0, 0],
    [1, 180],
  ]) {
    const { offset, result } = models.vectors(i, angle)
    assert.ok(offset.length() > 0.1)
    near(result.dot(offset), 0)
    near(result.length(), 2)
  }
  assert.match(models.frustum(1, 200).note, /tam piramit/)
})
