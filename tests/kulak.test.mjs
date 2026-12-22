import test from "node:test"
import assert from "node:assert/strict"
import { Box3, DoubleSide, Scene, MeshBasicMaterial, Raycaster, Vector3 } from "three"
import { builder } from "../src/lib/kulak/geometry.js"
import { labyrinth, loops, ossicles } from "../src/lib/kulak/inner.js"
import { profile } from "../src/lib/kulak/channels.js"
import { destination, layout, mobile, modes, s, sampleTarget, visible } from "../src/lib/kulak/display.js"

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

test("Kesit yüzlerinde içte kemik raf, dışta iki zar ve çevrede kemik halka bulunur", () => {
  for (const name of ["axis", "ducts"]) {
    s.cochlea = name
    layout()
    const displayed = spiral.filter((m) => visible(m, 3))
    for (const t of name === "axis" ? [0, 0.2, 0.4, 0.6, 0.8] : [0]) {
      const junction = -0.12 - 0.23 * t
      const floor = Math.sin(-0.13)
      const roof = Math.sin(0.86)
      for (const [x, y, id] of [
        [-0.8, floor, 38],
        [(junction + Math.cos(-0.13)) / 2, floor, 24],
        [(junction + Math.cos(0.86)) / 2, (floor + roof) / 2, 31],
        [0, 1.048, 9],
      ]) {
        const [px, py] = profile(t, x, y)
        const ray = new Raycaster(new Vector3(px, py, 2), new Vector3(0, 0, -1))
        const hit = ray
          .intersectObjects(displayed, false)
          .find((h) => h.object.userData.id !== 10 && h.object.userData.id !== 30)
        assert.equal(hit?.object.userData.id, id, name + " / " + t + " / " + id)
        assert.ok(hit.point.z >= -0.01)
      }
    }
  }
})

test("Spiral gangliyonun beş kesiti kemik eksenin içinde kalır", () => {
  s.cochlea = "axis"
  layout()
  const bone = spiral.filter((m) => m.userData.id === 38 && visible(m, 3))
  const ganglia = spiral.filter((m) => m.userData.id === 39 && visible(m, 3))
  for (const t of [0, 0.2, 0.4, 0.6, 0.8]) {
    const [x, y] = profile(t, -1.4, Math.sin(-0.13))
    const ray = new Raycaster(new Vector3(x, y, 2), new Vector3(0, 0, -1))
    assert.ok(ray.intersectObjects(ganglia, false).length)
    assert.ok(ray.intersectObjects(bone, false)[0]?.point.z >= -0.01)
  }
  s.cochlea = "ducts"
  layout()
  assert.ok(!spiral.some((m) => m.userData.id === 10 && visible(m, 3)))
})

test("Başlangıç açısında her etiket kendi yüzeyine ve doğru tarafa düşer", () => {
  for (const name of ["axis", "ducts"]) {
    s.cochlea = name
    layout()
    const { left, right, eye, center } = modes[3]
    const dir = new Vector3(...eye).normalize()
    const horizontal = new Vector3(eye[2], 0, -eye[0])
    const displayed = spiral.filter((m) => visible(m, 3) && !m.userData.decorative)
    for (const id of [...left, ...right]) {
      const mesh = displayed.find((m) => m.userData.id === id)
      const point = sampleTarget(mesh, id, new Vector3())
      const ray = new Raycaster(point.clone().addScaledVector(dir, 100), dir.clone().negate())
      const hit = ray.intersectObjects(displayed, false)[0]
      assert.equal(hit?.object.userData.id, id, name + " / " + id)
      assert.equal(hit.point.sub(new Vector3(...center)).dot(horizontal) < 0, left.includes(id))
    }
  }
})

test("Helikotremada iki dış kanalın yuvarlak ucu birleşir, zarlar uca uzanmaz", () => {
  s.cochlea = "ducts"
  layout()
  const tip = new Vector3(...profile(1, 0, 0))
  const displayed = spiral.filter((m) => visible(m, 3))
  const point = new Vector3()
  const nearTip = new Set()
  for (const mesh of displayed) {
    const positions = mesh.geometry.attributes.position
    for (let i = 0; i < positions.count; i++) {
      point.fromBufferAttribute(positions, i)
      if (point.distanceTo(tip) < 0.01) nearTip.add(mesh.userData.id)
    }
  }
  assert.deepEqual(nearTip, new Set([21, 23]))
  // Uçtan biraz içeride belirgin bir en kalmalı. Sivri bir koni bu ışınları kaçırır.
  for (const [offset, id] of [
    [1, 21],
    [-1, 23],
  ]) {
    const ray = new Raycaster(tip.clone().add(new Vector3(0, offset, 1)), new Vector3(0, 0, -1))
    const hit = ray.intersectObjects(displayed, false)[0]
    assert.equal(hit?.object.userData.id, id)
    assert.ok(hit.point.z > -0.5)
  }
})

test("Üç yarım daire kanalı birbirine dik üç düzlemde uzanır", () => {
  // Kapalı çokgenin alan vektörü, noktalar bir düzlemden biraz sapsa da ortalama normali verir.
  const normals = loops.map((points) => {
    const normal = new Vector3()
    const knots = points.map((p) => new Vector3(...p))
    knots.forEach((p, i) => normal.add(p.clone().cross(knots[(i + 1) % knots.length])))
    return normal.normalize()
  })
  for (const [i, knots] of loops.entries()) {
    const origin = new Vector3(...knots[0])
    for (const p of knots) assert.ok(Math.abs(new Vector3(...p).sub(origin).dot(normals[i])) < 1.5)
    for (let j = 0; j < i; j++) {
      const degrees = (Math.acos(Math.abs(normals[i].dot(normals[j]))) * 180) / Math.PI
      assert.ok(degrees > 85, `${j + 1}. ve ${i + 1}. kanal arasında ${degrees.toFixed(1)}°`)
    }
  }
  // Ön ve arka kanal ortak bacakta birleşir, oradan dışa açılır: biri öne, öbürü arkaya.
  const [leg] = loops[0].slice(-1)
  const lean = (points) => points.reduce((s, p) => [s[0] + p[0] - leg[0], s[1] + p[2] - leg[2]], [0, 0])
  const [front, back] = [lean(loops[0]), lean(loops[1])]
  assert.ok(front[0] < 0 && front[1] > 0)
  assert.ok(back[0] < 0 && back[1] < 0)
  assert.deepEqual(loops[0].slice(-2), loops[1].slice(-2))
})
