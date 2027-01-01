import test from "node:test"
import assert from "node:assert/strict"
import { registerHooks } from "node:module"
import { existsSync, readFileSync } from "node:fs"
import { readFile } from "node:fs/promises"
import { Box3, MeshBasicMaterial, Scene, Vector3 } from "three"

// Derleyicinin "@/", "?url" ve JSON kurallarını Node içinde karşıla.
const source = new URL("../src/", import.meta.url)
registerHooks({
  resolve(specifier, context, next) {
    if (!specifier.startsWith("@/")) return next(specifier, context)
    let url = new URL(specifier.slice(2), source).href
    if (!/\.\w+(\?url)?$/.test(url)) url += existsSync(new URL(url + ".js")) ? ".js" : ".ts"
    return { url, shortCircuit: true }
  },
  load(url, context, next) {
    const text = url.endsWith("?url")
      ? JSON.stringify(url.slice(0, -4))
      : url.endsWith(".json")
        ? readFileSync(new URL(url), "utf8")
        : null
    return text === null
      ? next(url, context)
      : { format: "module", source: "export default " + text, shortCircuit: true }
  },
})

const { anatomy } = await import("../src/lib/beyin/model.js")
const { shell, surface, center } = await import("../src/lib/beyin/cerebellum.js")
const { cutaway } = await import("../src/lib/beyin/cutaway.js")
const { folium } = await import("../src/lib/beyin/folium.js")
const { circuit, active, pose, reach, routes, stages } = await import("../src/lib/beyin/circuit.js")
const { caption, hand, stageOf, steps } = await import("../src/lib/beyin/controls.js")
const { destination, mobile, views } = await import("../src/lib/beyin/views.js")
const { chapters, modes, order, parts } = await import("../src/lib/beyin/data.js")
const { drawing } = await import("../src/lib/omurilik/shapes.js")

const scene = new Scene()
let brain, added
test.before(async () => {
  const fetch = globalThis.fetch
  globalThis.fetch = async (url) => new Response(await readFile(new URL(url)))
  try {
    brain = await anatomy(scene, new MeshBasicMaterial())
  } finally {
    globalThis.fetch = fetch
  }
  const pen = drawing(scene, new MeshBasicMaterial())
  cutaway(pen, (id) => {
    const g = brain.find((m) => m.userData.kind === "stem" && m.userData.id === id).geometry.clone()
    for (const name of Object.keys(g.attributes)) if (!["position", "normal"].includes(name)) g.deleteAttribute(name)
    return g
  })
  folium(pen)
  circuit(pen, brain)
  added = pen.finish()
})
const box = (view, id) => {
  const found = added.filter((m) => m.userData.view === view && m.userData.id === id && !m.userData.motion)
  assert.ok(found.length, `${view}. görünümde ${id} yok`)
  return found.reduce((b, m) => b.expandByObject(m), new Box3())
}
const middle = (view, id) => box(view, id).getCenter(new Vector3())

test("Beyincik iki eş yarım küreden oluşur ve ölçülen boyuttan sapmaz", () => {
  const [left, right] = [1, -1].map((side) => shell(side))
  for (const g of [left, right]) assert.ok(g.attributes.position.array.every(Number.isFinite))
  const a = new Box3().setFromBufferAttribute(left.attributes.position)
  const b = new Box3().setFromBufferAttribute(right.attributes.position)
  assert.ok(Math.abs(a.max.z + b.min.z) < 1e-3)
  // Yetişkin beyinciğinin genişliği 10 cm'yi biraz geçer.
  const width = (a.max.z - b.min.z) * 1.078
  assert.ok(width > 95 && width < 120, `genişlik ${width}`)
  // Yarıklar yüzeyi içeri çeker, yapraklar ölçülen sınırın dışına taşmaz.
  const p = left.attributes.position
  let outer = 0
  for (let i = 0; i < p.count; i += 7) {
    const r = Math.hypot(p.getX(i) - center[0], p.getY(i) - center[1], p.getZ(i))
    outer = Math.max(outer, r)
  }
  let limit = 0
  for (let i = 0; i < 96; i++)
    for (let j = 0; j <= 32; j++) {
      const [x, y, z] = surface((i / 48) * Math.PI, (j / 64) * Math.PI)
      limit = Math.max(limit, Math.hypot(x - center[0], y - center[1], z))
    }
  assert.ok(outer < limit + 2, `${outer} > ${limit}`)
})

test("Yeni yapıların çizimi sonlu, metni tam ve gösterildiği görünümde vardır", () => {
  for (const m of added)
    for (const name of ["position", "normal", "dye"])
      assert.ok(m.geometry.attributes[name].array.every(Number.isFinite), `${m.userData.id} ${name}`)
  for (const id of order.filter((id) => id >= 27)) {
    box(destination(id, 0), id)
    for (const key of ["name", "latin"]) assert.ok(parts[id][key], `${id} ${key}`)
  }
  assert.equal(new Set(order).size, order.length)
  assert.equal(new Set(order.map((id) => parts[id].name)).size, order.length)
  assert.equal(order.length, chapters.flatMap(({ ids }) => ids).length)
})

test("Etiketler yalnız o görünümde çizilen yapıları gösterir", () => {
  assert.equal(modes.length, 6)
  views.forEach((view, i) => {
    for (const id of [...view.left, ...view.right, ...view.compact.flat(), ...mobile[i].flat()]) box(3 + i, id)
  })
})

test("Derin çekirdekler dıştan içe dişli, ara ve tepe çekirdeği sırasındadır", () => {
  const [dentate, interposed, fastigial] = [33, 34, 35].map((id) => Math.abs(middle(3, id).z))
  assert.ok(dentate > interposed && interposed > fastigial)
})

test("Yapraktaki tabakalar dıştan içe moleküler, Purkinje, granüler ve ak madde sırasındadır", () => {
  const top = [40, 57, 42, 32].map((id) => box(4, id).max.y)
  for (let i = 1; i < top.length; i++) assert.ok(top[i - 1] > top[i], `${top}`)
})

test("Yollar doğru düzeyde karşıya geçer", () => {
  // Artı z sol, eksi z sağdır. Geçiş, işaretin ilk değiştiği yüksekliktir.
  const crossing = (name) => {
    const { points } = routes[name]
    const i = points.findIndex(([, , z], i) => i && Math.sign(z) !== Math.sign(points[i - 1][2]))
    return i < 0 ? null : (points[i][1] + points[i - 1][1]) / 2
  }
  assert.ok(routes.plan.points.every(([, , z]) => z > 0))
  const within = (y, high, low) => y < high && y > low
  assert.ok(within(crossing("cross"), -20, -42), "plan ponsta")
  assert.ok(within(crossing("command"), -52, -66), "emir omurilik soğanının altında")
  assert.ok(within(crossing("relay"), 2, -20), "düzeltme orta beyinde")
  assert.ok(within(crossing("teach"), -42, -65), "öğretici lifler omurilik soğanında")
  assert.equal(crossing("sense"), null)
  assert.ok(
    routes.sense.points.every(([, , z]) => z < 0),
    "geri bildirim aynı yanda",
  )
  // Omurilikte geri bildirim yolu dışta, hareket emri yolu onun iç yanındadır.
  const cord = (name) => routes[name].points.filter(([, y]) => y < -70).map(([, , z]) => z)
  assert.ok(cord("command").every((z) => z < 0))
  assert.ok(Math.max(...cord("sense")) < Math.min(...cord("command")))
  assert.ok(routes.cortex.points.every(([, , z]) => z > 0))
})

test("Her aşama kendi yolunu ve açıklamasını gösterir", () => {
  assert.equal(stageOf(0), -1)
  steps.forEach(([, from, to], i) => {
    assert.equal(stageOf(from || 0.01), i)
    assert.equal(stageOf((from + to) / 2), i)
    if (i) assert.equal(from, steps[i - 1][2])
  })
  assert.equal(stageOf(stages), steps.length - 1)
  for (const healthy of [true, false])
    assert.equal(new Set([0, 1, 2.5, 3.2, 4, 5.8, 7.5].map((t) => caption(t, healthy))).size, 7)
  const shown = (t, intact) => {
    pose(added, t, intact)
    return added.filter((m) => m.userData.motion && m.visible).map((m) => m.userData.motion)
  }
  assert.deepEqual(shown(0, true), [])
  assert.deepEqual(shown(stages, true), [])
  for (let t = 0.05; t < stages; t += 0.1) {
    assert.ok(shown(t, true).length, `t=${t}`)
    assert.ok(active(t, true).length && active(t, true).every((id) => parts[id]))
  }
  assert.deepEqual(shown(4, false), [], "etkilenen beyincikten düzeltme çıkmaz")
  assert.ok(shown(1, false).includes("pulse-command"), "hareket emri sürer, felç oluşmaz")
})

test("El sağlam durumda bardakta durur, etkilendiğinde Hareket aşamasında hedefi aşar", () => {
  const [, from, to] = steps.find(([name]) => name === "Hareket")
  const times = Array.from({ length: 801 }, (_, i) => i / 100)
  const healthy = times.map((t) => reach(t, true))
  for (let i = 1; i < healthy.length; i++) assert.ok(healthy[i] >= healthy[i - 1] - 1e-9)
  assert.ok(Math.max(...healthy) <= 1 + 1e-9)
  assert.ok(reach(from, true) < 0.75, "yavaşlama düzeltmeden sonra gelir")
  assert.equal(reach(to, true), 1)
  const over = times.filter((t) => reach(t, false) > 1.01)
  assert.ok(over.length && over[0] >= from && over[0] < to)
  assert.ok(Math.max(...times.map((t) => reach(t, false))) < 1.16)
  assert.ok(
    times.some((t) => t > over[0] && reach(t, false) < 0.95),
    "el geri döner",
  )
  for (const t of times)
    for (const intact of [true, false]) {
      // El çizimi yeri çevresinde 26 birim geriye, 7 birim öne uzanır. Alan 224 x 56.
      const [x, y] = hand(t, intact)
      assert.ok(x - 27 >= -1 && x + 8 <= 224 && y - 8 >= 0 && y + 7 <= 49, `t=${t} ${x} ${y}`)
    }
})

test("Karşılaştırma iki çekirdeğe de ulaşır, orta bölge ara çekirdeklere bağlanır", () => {
  const near = (point, id) =>
    box(5, id)
      .expandByScalar(3.5)
      .containsPoint(new Vector3(...point))
  assert.ok(near(routes.nuclear.points.at(-1), 33))
  assert.ok(near(routes.nuclear2.points.at(-1), 34))
  assert.ok(near(routes.join.points[0], 34))
})
