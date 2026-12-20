import test from "node:test"
import assert from "node:assert/strict"
import { Box3, DoubleSide, Scene, MeshBasicMaterial, Raycaster, Vector3 } from "three"
import { builder } from "../src/lib/kulak/geometry.js"
import { labyrinth, ossicles } from "../src/lib/kulak/inner.js"
import { profile } from "../src/lib/kulak/channels.js"
import { destination, layout, mobile, modes, s, visible } from "../src/lib/kulak/display.js"

const meshes = []
const add = builder(new Scene(), new MeshBasicMaterial({ side: DoubleSide }), meshes)
ossicles(add)
labyrinth(add)
const ducts = [21, 22, 23]
const spiral = meshes.filter((mesh) => mesh.userData.spiral)

test("Üç kanal ve iki zar sarmal boyunca uzanır ve ayrı seçilebilir", () => {
  s.cochlea = "ducts"
  layout()
  for (const id of [...ducts, 24, 31]) {
    const selected = meshes.filter((m) => visible(m, 3, id, true))
    const box = new Box3()
    for (const mesh of selected) {
      assert.equal(mesh.userData.id, id)
      assert.ok(!mesh.userData.decorative)
      assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite))
      box.expandByObject(mesh)
    }
    assert.ok(box.min.x < -17 && box.max.x > 22)
    assert.ok(box.min.y < 0 && box.max.y > 28)
    assert.ok(box.min.z < -20 && box.max.z > 15)
    assert.equal(destination(id, 3), 3)
    assert.equal(destination(id, 4), 4)
  }
  for (const mesh of spiral) for (const mode of [0, 1, 2, 4, 5]) assert.equal(visible(mesh, mode), false)
})

test("Beş kesitin her birinde kohlear kanal iki kanal arasında dış duvara uzanır", () => {
  s.cochlea = "axis"
  layout()
  const displayed = meshes.filter((m) => visible(m, 3) && !m.userData.decorative)
  function pick(x, y) {
    const ray = new Raycaster(new Vector3(x, y, 50), new Vector3(0, 0, -1))
    return ray.intersectObjects(displayed, false)[0]?.object.userData.id
  }
  for (const t of [0, 0.2, 0.4, 0.6, 0.8]) {
    for (const [x, y, id] of [
      [0, 0.6, 21],
      [0.62, 0.23, 22],
      [0, -0.5, 23],
      [-0.63, 0.23, 21],
    ]) {
      const [px, py] = profile(t, x, y)
      assert.equal(pick(px, py), id, "Kesit " + t + " / " + id)
    }
  }
  assert.equal(pick(-4, 10), 38)
})

test("Eksen kesitinde ve tam sarmalda kanal etiketleri mobilde de görünür", () => {
  const surface = meshes.find((m) => m.userData.id === 9 && !m.userData.spiral)
  for (const name of ["axis", "ducts", "shell"]) {
    s.cochlea = name
    layout()
    const { left, right } = modes[3]
    assert.equal(visible(surface, 3), name === "shell")
    assert.equal(visible(surface, 0), true)
    for (const id of ducts) {
      assert.equal(destination(id, 0), 3)
      assert.equal([...left, ...right].includes(id), name !== "shell")
      assert.equal(mobile[3].flat().includes(id), name !== "shell")
    }
    for (const id of [...left, ...right, ...mobile[3].flat()])
      assert.ok(meshes.some((m) => m.userData.id === id && visible(m, 3)))
  }
})
