import test from "node:test"
import assert from "node:assert/strict"
import { readFile, access } from "node:fs/promises"
import { Scene, MeshBasicMaterial, Vector3, Raycaster, DoubleSide } from "three"
import { modelCitation } from "../src/lib/atlas/license.ts"
import { topics, atlases } from "../src/lib/topics.ts"
import { sheet } from "../src/lib/specimens/biyoloji/forms.js"
import { surfaces, finishes, finishIndex } from "../src/lib/atlas/surfaces.js"
import { grainVolume } from "../src/lib/atlas/grain.js"
import { buildView } from "../src/lib/specimen/geometry.js"
import { measure } from "../src/lib/specimen/framing.js"
import { connections, links } from "../src/lib/specimen/connections.js"

// Tarayıcıdaki URL tabanlı anatomik veri yüklemesini ağ kullanmadan sına.
const files = new Map()
test.before(async () => {
  const fetch = globalThis.fetch
  try {
    globalThis.fetch = async (url) => {
      assert.equal(url.protocol, "file:")
      return new Response(await readFile(url))
    }
    for (const [slug] of topics)
      files.set(slug, (await import("../src/lib/specimens/" + slug + ".js")).default)
  } finally {
    globalThis.fetch = fetch
  }
})

test("Model atıfları kalıcı bağlantıyı ve kullanılan dış verilerin kaynaklarını içerir", () => {
  for (const { slug, name, href } of atlases) {
    const url = new URL(href, "https://bilim.naal.org.tr")
    const text = modelCitation(slug, name, url)
    for (const part of [name, "NAAL Bilim", url.href, "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"])
      assert.ok(text.includes(part), slug + " / " + part)

    const sources = files.get(slug)?.sources ?? []
    for (const key of ["BodyParts3D", "HuBMAP", "RCSB PDB"]) {
      const source = sources.find((s) => Array.isArray(s) && s[0].includes(key))
      assert.equal(text.includes(key), !!source, slug + " / " + key)
      if (source) assert.ok(text.includes(source[1]), slug + " / " + source[1])
    }
    assert.equal(text.includes("/beyin/FreeSurfer.txt"), ["goz", "beyin"].includes(slug), slug)
  }
})

test("Her konuya özgü bir yükleme çizimi var", async () => {
  const marks = new Set()
  for (const [slug] of topics) {
    const path = new URL(`../src/assets/specimens/marks/${slug}.svg`, import.meta.url)
    const svg = (await readFile(path, "utf8")).trim()
    assert.match(svg, /^<svg\b/, slug)
    assert.ok(!marks.has(svg), slug)
    marks.add(svg)
  }
})

test("Her modelin tek bir yolu ve galeri resmi var", async () => {
  assert.equal(new Set(atlases.map((m) => m.href)).size, atlases.length)
  for (const { slug } of atlases)
    await access(new URL("../src/assets/specimens/" + slug + ".webp", import.meta.url))
  assert.deepEqual(new Set(Object.keys(links)), new Set(files.keys()))
  for (const [slug, related] of Object.entries(links)) {
    assert.ok(related.length && !related.includes(slug), slug)
    assert.equal(new Set(related).size, related.length, slug)
    for (const target of related)
      assert.ok(
        atlases.some((m) => m.slug === target),
        slug + " → " + target,
      )
  }
  for (const [slug, targets] of Object.entries(connections)) {
    for (const [id, link] of Object.entries(targets)) {
      assert.ok(
        files.get(slug).parts.some((row) => row[0] === +id),
        slug + "#" + id,
      )
      const [other, hash] = link.split("#")
      assert.ok(
        atlases.some((m) => m.slug === other),
        link,
      )
      const target = files.get(other)
      if (target && hash)
        assert.ok(
          target.views.some((v) => v.hash === hash) || target.parts.some((row) => row[0] === +hash),
          link,
        )
    }
  }
})

test("Biyoloji ve kimyada özgün beyin ve göz çizimleri dışındaki bütün yapılara doku atanmış", () => {
  const slugs = atlases
    .filter((m) => m.discipline === "biyoloji" || m.discipline === "kimya")
    .map((m) => m.slug)
    .filter((slug) => !["beyin", "goz"].includes(slug))
  assert.deepEqual(new Set(Object.keys(surfaces)), new Set(slugs))
  for (const [slug, { parts, base }] of Object.entries(surfaces)) {
    assert.ok(finishes.includes(base), slug)
    assert.equal(finishIndex(slug, 0), 0)
    const model = files.get(slug)
    for (const [id, name] of Object.entries(parts)) {
      assert.ok(finishes.includes(name), slug + " / " + name)
      if (model && +id)
        assert.ok(
          model.parts.some(([key]) => key === +id),
          slug + " / " + id,
        )
    }
  }
})

test("Yaprak ve su gibi düz yüzeylerde bütün üçgenler aynı yöne bakar", () => {
  const geometry = sheet(8, 6, (x, y) => [x, y, 0])
  const { normal } = geometry.attributes
  for (let i = 0; i < normal.count; i++) assert.equal(normal.getZ(i), normal.getZ(0))
  assert.equal(Math.abs(normal.getZ(0)), 1)
})

test("Doku hacmi her açılışta aynı gözenek ve lifleri verir", () => {
  const { data, width, height, depth } = grainVolume().image
  assert.equal(data.length, width * height * depth * 4)
  assert.deepEqual(data, grainVolume().image.data)
})

for (const [slug, name] of topics) {
  test(name, () => {
    const { parts, views, sources } = files.get(slug)
    const ids = new Set(parts.map((p) => p[0]))
    const seen = new Set()
    assert.ok(sources.length)
    assert.equal(ids.size, parts.length)
    assert.equal(new Set(views.map((v) => v.hash)).size, views.length)
    for (const [i, view] of views.entries()) {
      const scene = new Scene()
      const model = buildView(view, i, scene, new MeshBasicMaterial(), slug)
      const { objects, advance } = model
      const label = slug + "#" + view.hash
      assert.equal(new Set(view.labels).size, view.labels.length, label)
      assert.ok(objects.length, label)
      for (const m of objects) {
        const id = m.userData.id
        const { rest, position } = m.geometry.attributes
        assert.equal(rest.count, position.count, label)
        assert.ok(finishes[m.userData.surface], label)
        assert.ok(m.userData.frame.toArray().every(Number.isFinite), label)
        if (rest !== position) assert.ok(rest.array.every(Number.isFinite), label)
        if (!id) continue
        assert.ok(ids.has(id), label + " / " + id)
        seen.add(id)
        assert.ok(m.geometry.attributes.position.array.every(Number.isFinite), label)
      }
      for (const id of view.labels)
        assert.ok(
          objects.some((m) => m.userData.id === id),
          label + " / " + id,
        )
      scene.updateMatrixWorld(true)
      const spec = { eye: [0, 0, 1], ...view }
      measure(spec, model, [])
      assert.ok(spec.center.every(Number.isFinite) && spec.labelWidth > 0 && spec.labelHeight > 0, label)
      const initial = objects.map((m) => ({
        transform: m.matrixWorld.clone(),
        version: m.geometry.attributes.rest.version,
        points: view.motion ? m.geometry.attributes.position.array.slice() : null,
      }))
      let moved = false
      for (const progress of [0, 0.23, 0.5, 0.78, 1]) {
        if (view.caption) {
          const caption = view.caption(progress)
          assert.ok(caption.length > 0 && !/undefined|NaN|Infinity/.test(caption), label)
        }
        advance(progress)
        scene.updateMatrixWorld(true)
        for (const [k, m] of objects.entries()) {
          assert.ok(m.matrixWorld.elements.every(Number.isFinite), label)
          assert.equal(m.geometry.attributes.rest.version, initial[k].version, label)
          if (view.motion && !moved) {
            const { transform, points } = initial[k]
            moved =
              !m.matrixWorld.equals(transform) ||
              m.geometry.attributes.position.array.some((p, k) => p !== points[k])
          }
        }
      }
      if (view.motion) assert.ok(moved, label + " hareketsiz")
    }
    assert.deepEqual(seen, ids)
  })
}

test("Kimya modellerinde çubuğu geri almak aynı konumları, renkleri ve sıvı seviyelerini verir", () => {
  for (const { slug, discipline } of atlases) {
    if (discipline !== "kimya") continue
    const { views } = files.get(slug)
    const scene = new Scene()
    const { objects, advance } = buildView(views[0], 0, scene, new MeshBasicMaterial(), slug)
    const snapshot = (time) => {
      advance(time)
      scene.updateMatrixWorld(true)
      return objects.map((m) => [
        ...m.matrixWorld.elements,
        ...m.userData.pigment.toArray(),
        m.geometry.attributes.position.getX(0),
      ])
    }
    assert.ok(objects.some((m) => m.userData.surface !== 0), slug)
    for (const { material, userData } of objects) {
      if (userData.alpha === undefined) continue
      assert.ok(userData.alpha > 0 && userData.alpha < 1, slug)
      assert.ok(material.transparent && !material.depthWrite, slug)
    }
    const middle = snapshot(0.43)
    snapshot(1)
    snapshot(0)
    assert.deepEqual(snapshot(0.43), middle, slug)
  }
})

test("Titrasyonda ilk damladan itibaren pH artar ve eşdeğerlik 25 mL’de gerçekleşir", () => {
  for (const view of files.get("titrasyon").views) {
    let last = 0
    for (let i = 0; i <= 1000; i++) {
      const caption = view.caption(i / 1000)
      const ph = Number(caption.match(/pH = (\d+,\d+)/)[1].replace(",", "."))
      assert.ok(ph >= last && ph <= 14, caption)
      assert.equal(caption.includes("eşdeğerlik noktası"), i === 500)
      if (i === 500) assert.equal(ph, view.hash === "kuvvetli" ? 7 : 8.72)
      last = ph
    }
  }
})

test("Faj DNA’sı baştan hücreye geçer ve geri sarınca ilk konumuna döner", () => {
  const slug = "virus-dongusu"
  const [entry, lytic, latent] = files.get(slug).views
  const build = (view) => {
    const scene = new Scene()
    const { advance, objects } = buildView(view, 0, scene, new MeshBasicMaterial(), slug)
    return (t, id) => {
      advance(t)
      scene.updateMatrixWorld(true)
      return objects.filter((m) => m.userData.id === id && m.visible)
    }
  }
  const at = build(entry)
  const height = (t) => {
    const dna = at(t, 4)
    assert.equal(dna.length, 1)
    return dna[0].geometry.boundingBox.clone().applyMatrix4(dna[0].matrixWorld)
  }
  const initial = height(0)
  assert.ok(initial.min.y > 15)
  assert.ok(height(1).max.y < 15)
  assert.ok(height(0).equals(initial))
  const burst = build(lytic)
  assert.equal(burst(0, 4).length, 1)
  assert.ok(burst(0.21, 4).length > 1)
  assert.equal(burst(0.6, 4).length, 0)
  assert.equal(burst(0, 4).length, 1)
  assert.equal(burst(0, 5).length, 0)
  assert.ok(burst(1, 5).length > 0)
  assert.equal(burst(1, 2).length, 0)
  assert.ok(burst(0, 2).length > 0)
  const division = build(latent)
  assert.equal(division(0, 6).length, 1)
  const copies = division(1, 6)
  assert.equal(copies.length, 2)
  assert.ok(copies[0].matrixWorld.elements[12] < copies[1].matrixWorld.elements[12])
  assert.equal(division(0, 7).length, 0)
})

test("Burun kesiti koku yolunu, ağız ve geniz sekmesi dili ve dişleri gösterir", () => {
  const { views } = files.get("burun")
  const ids = (hash) => {
    const view = views.find((v) => v.hash === hash)
    const model = buildView(view, 0, new Scene(), new MeshBasicMaterial(), "burun")
    return new Set(model.objects.map((m) => m.userData.id))
  }
  const profile = ids("kesit")
  const throat = ids("geniz")
  for (const id of [1, 2, 3, 6, 11, 12, 13, 14]) assert.ok(profile.has(id))
  for (const id of [25, 26]) assert.ok(throat.has(id) && !profile.has(id))
})

test("Lizozomda sindirim ürünleri ve koful geri sarıldığında doğru zamanda görünür", () => {
  for (const view of files.get("lizozom").views.slice(1)) {
    const { objects, advance } = buildView(view, 0, new Scene(), new MeshBasicMaterial(), "lizozom")
    const cargo = view.hash === "otofaji" ? [7, 8] : [5]
    for (const t of [0, 0.65, 1, 0]) {
      advance(t)
      const visible = new Set(objects.filter((m) => m.visible).map((m) => m.userData.id))
      assert.equal(visible.has(6), t > 0)
      for (const id of cargo) assert.equal(visible.has(id), t < 1)
    }
  }
})

function section(slug, hash) {
  const view = files.get(slug).views.find((v) => v.hash === hash)
  const scene = new Scene()
  const model = buildView(view, 0, scene, new MeshBasicMaterial({ side: DoubleSide }), slug)
  const at = (time) => {
    model.advance(time)
    scene.updateMatrixWorld(true)
    return (id) => model.objects.filter((m) => m.userData.id === id && !m.userData.absent)
  }
  return { at, view }
}

test("Santrifüj tüpünde plazma yaklaşık %55, akyuvar ve pulcuk katmanı %1'in altındadır", () => {
  const part = section("kan", "bilesenler").at(0)
  const layers = [43, 52, 42].map((id) => part(id).find((m) => m.position.x < -30).geometry.boundingBox)
  const [red, white, plasma] = layers
  assert.equal(red.max.y, white.min.y)
  assert.equal(white.max.y, plasma.min.y)
  const fraction = (box) => (box.max.y - box.min.y) / (plasma.max.y - red.min.y)
  assert.ok(Math.abs(fraction(plasma) - 0.55) < 0.001)
  assert.ok(fraction(white) > 0 && fraction(white) < 0.01)
})

test("Klasik Starling modelinde net basınç ve yön, halkanın konumuyla uyumludur", () => {
  const { at, view } = section("kan", "alisveris")
  for (const [t, result] of [[0, "10,0 mmHg dokuya"], [0.5, "1,5 mmHg dokuya"], [10 / 17, "≈ 0 mmHg"], [1, "7,0 mmHg damara"]]) {
    const gauge = at(t)(0).find((m) => m.geometry.type === "TorusGeometry")
    assert.ok(Math.abs(gauge.position.x - (108 * t - 54)) < 1e-5)
    assert.ok(view.caption(t).includes(result))
  }
})

test("Villusun süt kılcalı tepede kapalı, tabanda açık kalır", () => {
  const part = section("lenf", "villus").at(0)
  const walls = part(52).filter((m) => m.geometry.type !== "SphereGeometry")
  const top = Math.max(...walls.map((m) => m.geometry.boundingBox.max.y))
  const base = Math.min(...walls.map((m) => m.geometry.boundingBox.min.y))
  for (const m of walls) {
    const p = m.geometry.attributes.position
    for (let i = 0; i < p.count; i++) {
      const radius = Math.hypot(p.getX(i), p.getZ(i) + 1.5)
      if (p.getY(i) === top) assert.ok(radius < 0.01)
      if (p.getY(i) === base) assert.ok(radius > 2)
    }
  }
})

test("Lenf kapakçıklarının serbest kenarları akışta ayrılır ve dinlenmede yeniden birleşir", () => {
  const { at } = section("lenf", "damar")
  for (const t of [0, 0.125, 0.25, 0.5, 0.625, 1, 0]) {
    const part = at(t)
    const valves = part(27)
    assert.equal(valves.length, 8)
    for (const m of valves) {
      const p = m.geometry.attributes.position
      const opening = Math.abs(p.getY(p.count - 1))
      if (t % 0.5 === 0.125) assert.ok(opening > 3)
      else {
        assert.ok(opening < 0.01)
        const x = p.getX(p.count - 1)
        for (const m of part(0)) assert.ok(Math.abs(m.position.x - x) > m.scale.x + 0.3)
      }
    }
  }
})

test("Fagozom bakteriyi çevreler ve lizozomlarla kaynaşınca yerini fagolizozoma bırakır", () => {
  const { at } = section("bagisiklik", "fagositoz")
  const part = at(0.5)
  const [sac] = part(22)
  const [germ] = part(9)
  const p = germ.geometry.attributes.position
  for (let i = 0; i < p.count; i++) {
    const local = new Vector3().fromBufferAttribute(p, i).applyMatrix4(germ.matrixWorld)
    assert.ok(sac.worldToLocal(local).length() < 1)
  }
  for (const t of [0.42, 0.5, 0.57, 0.6]) {
    const cells = at(t)
    for (const lysosome of cells(23))
      assert.ok(lysosome.position.distanceTo(sac.position) >= sac.scale.x + lysosome.scale.x)
  }
  for (const t of [0, 0.5, 1, 0]) {
    const cells = at(t)
    assert.equal(cells(22).length, Number(t === 0.5))
    assert.equal(cells(24).length, Number(t === 1))
    assert.equal(cells(23).length > 0, t < 1)
  }
})

test("Kompleman tamamlanmadan su geçmez, halka oluşunca zarın iki katı da açıktır", () => {
  const { at } = section("bagisiklik", "proteinler")
  const through = new Raycaster(new Vector3(32.2, 12, 0.1), new Vector3(0, -1, 0))
  for (const t of [0, 0.5, 0.9, 1, 0]) {
    const part = at(t)
    assert.equal(through.intersectObjects(part(33)).length, t < 0.8 ? 2 : 0)
    assert.equal(part(0).some((m) => m.position.x > 20), t > 0.8)
  }
})

test("Pıhtı, yangı ve bağışıklık evrelerinde gizli yapı dizinden açılabilir", () => {
  for (const [slug, hash, ids] of [
    ["kan", "pihti", [49, 50]],
    ["bagisiklik", "yangi", [16, 17, 18]],
    ["bagisiklik", "lenfositler", [41, 42, 43]],
    ["bagisiklik", "hafiza", [42]],
    ["bagisiklik", "alerji", [50, 51]],
  ]) {
    const { at, view } = section(slug, hash)
    for (const id of ids) {
      assert.equal(at(0)(id).length, 0)
      assert.ok(at(view.inspectAt[id])(id).length > 0, hash + "/" + id)
      assert.equal(at(0)(id).length, 0)
    }
  }
})

test("Kılcal damar kesitinde alyuvarlar endoteli delmez", () => {
  const part = section("kan", "duvar").at(0)
  const cells = part(43).filter((m) => m.position.y < -30)
  assert.equal(cells.length, 2)
  const vertex = new Vector3()
  for (const m of cells) {
    const p = m.geometry.attributes.position
    for (let i = 0; i < p.count; i++) {
      vertex.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld)
      assert.ok(Math.hypot(vertex.y + 40, vertex.z) < 3.4)
    }
  }
})

test("Akciğer atardamarının dalları böbrek düzeyine inmez", () => {
  const part = section("kan", "agac").at(0)
  const top = Math.max(...part(7).map((m) => m.geometry.boundingBox.max.y))
  assert.ok(part(8).every((m) => m.geometry.boundingBox.min.y > top))
})
