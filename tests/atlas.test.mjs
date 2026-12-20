import test from "node:test"
import assert from "node:assert/strict"
import { readFile, access } from "node:fs/promises"
import { Scene, MeshBasicMaterial } from "three"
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
