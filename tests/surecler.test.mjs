import test from "node:test"
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { Box3, DoubleSide, MeshBasicMaterial, Raycaster, Scene, Vector3 } from "three"
import { buildView } from "../src/lib/specimen/geometry.js"
import * as muscle from "../src/lib/specimens/hareket/uyari.js"
import * as tubule from "../src/lib/specimens/organ/nefron.js"

const steps = Array.from({ length: 201 }, (_, i) => i / 200)
let breath, balance
const files = {}
test.before(async () => {
  const fetch = globalThis.fetch
  globalThis.fetch = async (url) => new Response(await readFile(url))
  try {
    breath = await import("../src/lib/specimens/organ/soluk.js")
    balance = await import("../src/lib/specimens/organ/denge.js")
    for (const slug of ["kasilma", "bobrek", "akciger", "endokrin"])
      files[slug] = (await import("../src/lib/specimens/" + slug + ".js")).default
  } finally {
    globalThis.fetch = fetch
  }
})
function open(slug, hash) {
  const view = files[slug].views.find((v) => v.hash === hash)
  const scene = new Scene()
  const model = buildView(view, 0, scene, new MeshBasicMaterial({ side: DoubleSide }), slug)
  const at = (t) => {
    model.advance(t)
    scene.updateMatrixWorld(true)
    return (id) => model.objects.filter((m) => m.userData.id === id && !m.userData.absent)
  }
  return { at, caption: view.caption }
}
const position = (m) => m.getWorldPosition(new Vector3())
const box = (meshes) => meshes.reduce((b, m) => b.expandByObject(m, true), new Box3())

test("Kas sarsısında kalsiyum kuvvetten önce yükselir, gizli evrede kuvvet yoktur", () => {
  const peak = (fn) => {
    let best = 0
    for (let ms = 0; ms <= 200; ms++) if (fn(ms) > fn(best)) best = ms
    return best
  }
  assert.equal(muscle.pulse(muscle.latency), 0)
  assert.ok(muscle.ions(muscle.latency) > 0.5)
  assert.equal(peak(muscle.pulse), muscle.latency + muscle.peakAt)
  assert.ok(peak(muscle.ions) < peak(muscle.pulse))
  assert.ok(muscle.pulse(200) < 0.02)
})

test("Ayrı sarsılar eşittir, birikme ve tetanus daha büyük kuvvet üretir", () => {
  const top = (a, b) => Math.max(...Array.from({ length: b - a }, (_, i) => muscle.force(a + i, muscle.train)))
  const [first, second, summed, tetanus] = [top(40, 280), top(290, 550), top(560, 850), top(860, 1400)]
  assert.ok(Math.abs(first - second) / first < 0.01)
  assert.ok(summed > 1.1 * first && tetanus > 2 * summed)
  // Kaynaşmış tetanusta dalgalanma görülmez.
  const plateau = Array.from({ length: 100 }, (_, i) => muscle.force(1100 + i, muscle.train))
  assert.ok(Math.max(...plateau) / Math.min(...plateau) < 1.02)
})

test("Motor birimler eşik sırasıyla katılır, açıklama etkin lif sayısını verir", () => {
  assert.equal(muscle.recruited(0).length, 0)
  let last = 0
  for (const t of steps) {
    const n = muscle.recruited(t).reduce((s, u) => s + u.fibres, 0)
    assert.ok(n >= last)
    last = n
    if (n) assert.ok(muscle.unitCaption(t).includes(muscle.fibreCount + " liften " + n))
  }
  assert.equal(last, muscle.fibreCount)
  const view = open("kasilma", "motor")
  const spread = (t) => view.at(t)(4).filter((m) => m.parent.scale.y > 1).length / 2
  assert.equal(spread(0.3), 4)
  assert.equal(spread(1), muscle.fibreCount)
})

test("Kavşakta kalsiyumun sayısı korunur ve gevşemede depoya döner", () => {
  const { at } = open("kasilma", "kavsak")
  // Uç düğmeye giren iyonlar yalnız başta görünür; depo iyonları her an sabit sayıdadır.
  const places = (t) => at(t)(29).filter((m) => position(m).y < 0).map((m) => position(m))
  const start = places(0),
    out = places(0.75),
    end = places(1)
  for (const list of [start, out, end]) assert.equal(list.length, muscle.CA)
  start.forEach((p, i) => {
    assert.ok(p.distanceTo(end[i]) < 1e-6)
    assert.ok(p.distanceTo(out[i]) > 0.5)
  })
  // Her T tüpünün iki yanındaki sarnıçlar eşit sayıda iyon taşır.
  for (const tube of [21, 47]) {
    const near = start.filter((p) => Math.abs(p.x - tube) < 5)
    assert.equal(near.filter((p) => p.x < tube).length, near.filter((p) => p.x > tube).length)
  }
})

test("Nefronda kalan madde artmaz, çıkan kol suyu geçirmez, glikoz proksimal tüpte biter", () => {
  for (const name of Object.keys(tubule.remaining)) {
    let last = 100
    for (const t of steps) {
      const x = tubule.left(name, t)
      assert.ok(x <= last + 1e-9 && x >= 0)
      last = x
    }
  }
  const { water, glucose, sodium } = tubule.remaining
  assert.equal(water[2], water[3])
  assert.equal(sodium[1], sodium[2])
  assert.equal(glucose[1], 0)
  const { at } = open("bobrek", "madde")
  const counts = (t) => [27, 28, 29, 30].map((id) => at(t)(id).length)
  assert.deepEqual(counts(0), [40, 20, 10, 20])
  assert.deepEqual(counts(1), [1, 1, 0, 9])
})

test("ADH arttıkça idrar yoğunlaşır, atılan çözünen miktarı sabit kalır", () => {
  let last = Infinity
  for (const t of steps) {
    // 600 mOsm atılır: açıklamadaki hacim ile yoğunluk da bunu vermeli.
    const [, osm, litres] = tubule.adhCaption(t).match(/yaklaşık ([\d.]+) mOsm\/kg, günlük idrar ([\d,]+) L/)
    const amount = Number(osm.replace(".", "")) * Number(litres.replace(",", "."))
    assert.ok(Math.abs(amount - 600) < 70, `${t}: ${amount}`)
    assert.ok(tubule.volume(t) < last)
    last = tubule.volume(t)
  }
  assert.ok(Math.abs(tubule.osmolality(1) - 1200) < 1e-6)
  const { at } = open("bobrek", "adh")
  const free = (t) => at(t)(34).length
  assert.ok(free(0) > 0)
  assert.equal(free(1), 0)
})

test("Alveol basıncı hacim artarken dış basıncın altındadır, plevra basıncı hep daha düşüktür", () => {
  for (const t of steps) {
    const flow = breath.lungVolume(Math.min(1, t + 1e-4)) - breath.lungVolume(Math.max(0, t - 1e-4))
    const gap = breath.outside - breath.alveolar(t)
    if (Math.abs(gap) > 0.01) assert.equal(Math.sign(flow), Math.sign(gap))
    assert.ok(breath.pleural(t) < breath.alveolar(t))
  }
})

test("Soluk alırken kaburgalar yükselip açılır, göğüs kemiği öne gelir, diyafram iner", () => {
  const { at } = open("akciger", "solunum")
  const read = (t) => {
    const part = at(t)
    const lungs = box([7, 8, 9, 10, 11].flatMap(part).concat(Array.from({ length: 20 }, (_, i) => part(29 + i)).flat()))
    return { ribs: box(part(58)), breast: box(part(59)), dome: box(part(12)), lungs }
  }
  const rest = read(0),
    full = read(0.5)
  assert.ok(full.ribs.max.x > rest.ribs.max.x && full.ribs.min.x < rest.ribs.min.x)
  assert.ok(full.breast.max.z > rest.breast.max.z && full.breast.max.y > rest.breast.max.y)
  assert.ok(full.dome.max.y < rest.dome.max.y)
  assert.ok(full.lungs.min.y < rest.lungs.min.y)
})

test("Akciğer ve plevra soluk boyunca kaburgaların içinde, diyaframın üstünde kalır", () => {
  const { at } = open("akciger", "solunum")
  const scale = 0.235,
    ray = new Raycaster(),
    up = new Vector3(0, 1, 0)
  const points = (meshes, step) =>
    meshes.flatMap((m) => {
      const { position } = m.geometry.attributes
      return Array.from({ length: Math.ceil(position.count / step) }, (_, i) => m.localToWorld(new Vector3().fromBufferAttribute(position, i * step)))
    })
  for (const t of [0, 0.25, 0.5]) {
    const part = at(t)
    const outside = (p) => {
      const origin = new Vector3(0, p.y, 0.56),
        way = p.clone().sub(origin)
      ray.far = way.length()
      ray.set(origin, way.normalize())
      const hit = ray.intersectObjects(part(58), false).find((h) => Math.abs(h.point.x) > 30 * scale)
      return hit ? (ray.far - hit.distance) / scale : 0
    }
    const lungs = points([7, 8, 9, 10, 11, ...Array.from({ length: 20 }, (_, i) => 29 + i)].flatMap(part), 61)
    for (const p of lungs) {
      assert.ok(outside(p) < 1)
      ray.far = Infinity
      ray.set(p, up)
      assert.equal(ray.intersectObjects(part(12), false).length, 0)
    }
    // Diyafram omurların önünden geçer: önden arkaya bakan ışın önce diyaframla karşılaşır.
    const back = new Vector3(0, 0, -1)
    for (const p of points(part(12), 9)) {
      if (Math.abs(p.x) > 30 * scale) continue
      ray.far = Infinity
      ray.set(new Vector3(p.x, p.y, 40), back)
      const bone = ray.intersectObjects(part(64), false)[0]
      if (bone) assert.ok(p.z > bone.point.z, `${t}: ${p.toArray()}`)
    }
    for (const id of [12, 62]) for (const p of points(part(id), 9)) assert.ok(outside(p) < 1)
  }
})

test("Kan şekeri öğünden sonra yükselip iner, karaciğer ve hormonlar ters yönde yanıt verir", () => {
  const { course, state } = balance
  const peak = course.reduce((a, b) => (b.g > a.g ? b : a)),
    end = course.at(-1)
  assert.ok(peak.g > 115 && peak.g < 140 && end.g > 70 && end.g < 90)
  assert.ok(peak.i > 2 && peak.liver < 0)
  assert.ok(end.n > 1 && end.i < 1 && end.liver > 0)
  assert.ok(course.every(({ store }) => store > 0 && store < 110))
  const { at } = open("endokrin", "seker")
  for (const t of [0, 0.12, 0.5, 1]) assert.equal(at(t)(52).length, Math.round((30 * state(t).store) / 100))
})

test("Kan kalsiyumu arttıkça parathormon azalır, kalsitonin artar", () => {
  for (let i = 1; i < steps.length; i++) {
    assert.ok(balance.pth(steps[i]) < balance.pth(steps[i - 1]))
    assert.ok(balance.ct(steps[i]) > balance.ct(steps[i - 1]))
  }
  assert.ok(balance.pth(0) > 0.95 && balance.pth(1) < 0.05)
  // Açıklama, kemiğin aldığı ve verdiği kalsiyumun farkını izler.
  for (const t of steps) {
    const net = balance.boneOut(t) - balance.boneIn(t),
      text = balance.calciumCaption(t)
    assert.equal(net > 0.12, text.includes("kemiğe girenden fazla"))
    assert.equal(net < -0.12, text.includes("Kemiğe giren kalsiyum çıkandan fazla"))
    if (text.includes("normal")) assert.ok(!text.includes("idrarla atılım"))
  }
  const { at } = open("endokrin", "kalsiyum")
  assert.ok(at(0)(67).length > 0)
  assert.equal(at(1)(67).length, 0)
})
