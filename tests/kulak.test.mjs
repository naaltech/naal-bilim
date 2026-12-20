import test from "node:test"
import assert from "node:assert/strict"
import { Scene, MeshBasicMaterial } from "three"
import { builder } from "../src/lib/kulak/geometry.js"
import { labyrinth } from "../src/lib/kulak/inner.js"
import { destination, layout, mobile, modes, s, visible } from "../src/lib/kulak/display.js"

const meshes = []
labyrinth(builder(new Scene(), new MeshBasicMaterial(), meshes))
const ducts = [21, 22, 23]
const spiral = meshes.filter((mesh) => mesh.userData.spiral)

test("Üç kanal ve iki zar sarmal boyunca uzanır ve ayrı seçilebilir", () => {
  assert.deepEqual(spiral.map((m) => m.userData.id).sort(), [21, 22, 23, 24, 31])
  for (const mesh of spiral) {
    const { id } = mesh.userData
    const g = mesh.geometry
    assert.ok(!mesh.userData.decorative)
    assert.ok(g.attributes.position.array.every(Number.isFinite))
    g.computeBoundingBox()
    assert.ok(g.boundingBox.min.x < 42 && g.boundingBox.max.x > 78)
    assert.ok(g.boundingBox.min.y < -28 && g.boundingBox.max.y > 4)
    assert.equal(destination(id, 3), 3)
    assert.equal(destination(id, 4), 4)
    assert.deepEqual(
      meshes.filter((m) => visible(m, 3, id, true)),
      [mesh],
    )
    for (const mode of [0, 1, 2, 4, 5]) assert.equal(visible(mesh, mode), false)
  }
})

test("Salyangozda kanal etiketleri mobilde de görünür, dış yüzey kanalları örtmez", () => {
  const surface = meshes.find((m) => m.userData.id === 9)
  for (const shell of [true, false]) {
    s.shell = shell
    layout()
    const { left, right } = modes[3]
    assert.equal(visible(surface, 3), shell)
    assert.equal(visible(surface, 0), true)
    for (const mesh of spiral) assert.equal(visible(mesh, 3), !shell)
    for (const id of ducts) {
      assert.equal(destination(id, 0), 3)
      assert.equal([...left, ...right].includes(id), !shell)
      assert.equal(mobile[3].flat().includes(id), !shell)
    }
  }
})
