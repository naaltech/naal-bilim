import test from "node:test"
import assert from "node:assert/strict"
import { Scene, MeshBasicMaterial, Vector3, LinearSRGBColorSpace, Triangle } from "three"
import { buildView } from "../src/lib/specimen/geometry.js"
import { shapes, sci, num, int } from "../src/lib/specimens/lab/kit.js"
import { lens } from "../src/lib/experiments/physics.js"
import { escape, circuit } from "../src/lib/experiments/model.js"

const frames = Array.from({ length: 101 }, (_, i) => i / 100)
const sphere = (m) => m.geometry.type === "SphereGeometry"
const color = (m) => m.userData.pigment.getHex(LinearSRGBColorSpace)
const molecules = (meshes) => new Set(meshes.filter(sphere).map((m) => m.parent)).size
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + " ≠ " + b)

async function experiment(slug, hash) {
  const { default: specimen } = await import("../src/lib/specimens/" + slug + ".js")
  const view = specimen.views.find((v) => v.hash === hash)
  const scene = new Scene()
  const model = buildView(view, 0, scene, new MeshBasicMaterial(), slug)
  const scale = new Vector3()
  function at(t) {
    model.advance(t)
    scene.updateMatrixWorld(true)
    return (id) =>
      model.objects.filter(
        (m) => m.userData.id === id && m.visible && m.getWorldScale(scale).length() > 0.005,
      )
  }
  return { at, caption: view.caption }
}

test("Bağımsız direnç teli pilin kapalı çevrimine katılmaz", () => {
  const wires = [
    [0, 4],
    [2, 3],
    [5, 1],
  ]
  const result = circuit(wires, 6, 10)
  near(result.current, 0.6)
  assert.deepEqual([...result.active], [wires[0], wires[2]])
  assert.equal(circuit(wires.slice(0, 2), 6, 10).active.size, 0)
})

test("Mandelbrot kümesinden uzakta kaçış rengi negatif olmaz", () => {
  for (const x of [-4.6, -16, 20]) assert.ok(escape(x, 0, 100) >= 0)
  for (const x of [-2, 0]) assert.equal(escape(x, 0, 100), -1)
})

test("Mercekte iki odak, aynada doğru tarafta bir odak çizilir", () => {
  const noop = () => {}
  for (const choice of [0, 1, 2, 3]) {
    const marks = []
    lens.draw(
      { choice, distance: 36, focus: 14 },
      {
        ctx: { save: noop, restore: noop, beginPath: noop, rect: noop, clip: noop },
        path: noop,
        dot: noop,
        arrow: noop,
        label: (label, x) => {
          if (label.startsWith("F")) marks.push(x)
        },
      },
    )
    assert.equal(marks.length, choice < 2 ? 2 : 1)
    if (choice >= 2) near(marks[0], 360 + (choice === 2 ? -1 : 1) * 14 * 5.4)
  }
})

test("Amonyağın üç H–N–H açısı da 107°", () => {
  const [n, ...h] = shapes.NH3[0].map(([, ...xyz]) => new Vector3(...xyz))
  h.forEach((v) => v.sub(n))
  h.forEach((v, i) => near((v.angleTo(h[(i + 1) % 3]) * 180) / Math.PI, 107))
})

test("NO₂ ve N₂O₄ açıları ile N–N/N–O oranı gerçeğe uyar", async () => {
  const angle = (n, a, b) => (a.clone().sub(n).angleTo(b.clone().sub(n)) * 180) / Math.PI
  const [n, o1, o2] = shapes.NO2[0].map(([, ...xyz]) => new Vector3(...xyz))
  assert.ok(Math.abs(angle(n, o1, o2) - 134) < 1)
  const [na, nb, oa, ob] = shapes.N2O4[0].map(([, ...xyz]) => new Vector3(...xyz))
  assert.ok(Math.abs(angle(na, oa, ob) - 135) < 1)
  assert.ok(Math.abs(na.distanceTo(nb) / na.distanceTo(oa) - 1.5) < 0.05)
  // Yakın plandaki büyük model de aynı açıyı kullanır.
  const { at } = await experiment("denge", "yakin-plan")
  const nitrogen = at(0)(51).filter(sphere)[0]
  const oxygens = at(0)(53).filter((m) => sphere(m) && m.parent === nitrogen.parent)
  const p = (m) => m.getWorldPosition(new Vector3())
  assert.ok(Math.abs(angle(p(nitrogen), p(oxygens[0]), p(oxygens[1])) - 134) < 1.5)
})

test("Kesirli pH korunur, zayıf asitte 75 birimden biri iyonlaşır", async () => {
  const { caption } = await experiment("asit-baz", "ph")
  assert.match(caption(0.25), /3,2 × 10⁻⁴/)
  assert.match(caption(4 / 14), /1,0 × 10⁻⁴/)
  const acid = await experiment("asit-baz", "kuvvet")
  assert.match(acid.caption(0.5), /%1,33/)
  const bulbs = (t) =>
    acid
      .at(t)(9)
      .filter((m) => sphere(m) && m.scale.x >= 5)
  assert.equal(bulbs(0).length, 2)
  assert.equal(bulbs(0.5).length, 4)
  const part = acid.at(0.5)
  assert.deepEqual(
    [6, 7, 10, 16].map((id) => part(id).length),
    [75, 74, 76, 1],
  )
})

test("Denge iletisi tepkime bölümüne uyar ve H₂ eklenince Kc değişmez", async () => {
  const { caption } = await experiment("denge", "dinamik")
  assert.match(caption(0.71), /< Kc/)
  assert.match(caption(1), /0,360 = Kc/)
  const ammonia = await experiment("le-chatelier", "derisim")
  const q = (t) => {
    const part = ammonia.at(t)
    const [h, n, a] = [2, 3, 4].map((id) => (part(id).find(sphere).position.y + 22) / 44)
    return a ** 2 / (n * h ** 3)
  }
  near(q(0), 1.0416666667)
  assert.ok(q(0.55) < q(0))
  near(q(1), q(0))
})

test("Saf gazlar aynı bileşime ulaşır, basınç artarken azot sayısı korunur", async () => {
  const flasks = await experiment("denge", "renk")
  function composition(id, t) {
    const atoms = flasks
      .at(t)(id)
      .filter((m) => sphere(m) && !m.parent.isScene)
    const groups = [...new Set(atoms.map((m) => m.parent))]
    return [3, 6].map((n) => groups.filter((g) => g.children.filter(sphere).length === n).length)
  }
  assert.deepEqual(composition(9, 0), [0, 5])
  assert.deepEqual(composition(10, 0), [10, 0])
  for (const id of [9, 10]) assert.deepEqual(composition(id, 1), [6, 2])
  const { at } = await experiment("le-chatelier", "basinc")
  for (const t of frames) {
    const part = at(t)
    const n = molecules(part(13)),
      d = molecules(part(14))
    assert.equal(n + 2 * d, 14)
    assert.ok(n > 0 && d > 0)
  }
  assert.ok(molecules(at(1)(13)) < 8)
})

test("Peroksit her adımda 2 H₂O₂ → 2 H₂O + O₂ oranıyla ayrışır", async () => {
  const { at } = await experiment("tepkime-hizi", "derisim")
  for (const t of frames) {
    const part = at(t)
    const [peroxide, water, oxygen] = [1, 2, 3].map((id) => molecules(part(id)))
    assert.equal(peroxide + water, 16)
    assert.equal(water, 2 * oxygen)
  }
})

test("NaCl eklenirken çözelti ve yeni çöken AgCl ayrı ayrı yüksüzdür", async () => {
  const { at } = await experiment("cozunurluk-dengesi", "ortak-iyon")
  for (const t of frames) {
    const part = at(t)
    const silver = part(2).length
    assert.equal(silver + part(4).length, part(3).length)
    const deposit = part(5)
    assert.equal(deposit.length, 2 * (8 - silver))
    assert.equal(deposit.filter((m) => color(m) === 0xf7f5ef).length, 8 - silver)
  }
  assert.equal(at(1)(2).length, 1)
})

test("ClO oluşurken ve ayrışırken toplam 42 oksijen ve bir klor atomu var", async () => {
  const { at } = await experiment("atmosfer", "ozon")
  for (const t of frames) {
    const part = at(t)
    assert.equal([1, 4, 14, 15].flatMap((id) => part(id)).filter(sphere).length, 42)
    assert.equal(part(3).length, 1)
  }
  assert.equal(at(0.1)(15).length, 1)
  assert.equal(at(1)(15).length, 0)
  assert.equal(molecules(at(1)(4)), 12)
})

test("Elektrolizde gaz suyun yerini alır, yakıt pilinde elektronlar filamandan geçer", async () => {
  const { at } = await experiment("yesil-hidrojen", "elektroliz")
  for (const t of [0.1, 0.5, 1]) {
    const part = at(t)
    const [h, o] = [3, 4].map((id) => {
      const tubes = part(id).filter((m) => m.geometry.type === "CylinderGeometry")
      const water = tubes.find((m) => m.userData.liquidEdges)
      const gas = tubes.find((m) => m.position.y > 0 && m.geometry.parameters.height === 1)
      near(water.position.y + water.scale.y, gas.position.y)
      near(gas.position.y + gas.scale.y, 18)
      return gas.scale.y
    })
    near(h, 2 * o)
  }
  const fuel = await experiment("yesil-hidrojen", "yakit-pili")
  for (const id of [12, 15, 16]) assert.equal(fuel.at(0)(id).length, 0)
  const glowing = (t) =>
    fuel
      .at(t)(10)
      .some((m) => sphere(m) && m.scale.x > 5)
  assert.equal(glowing(0), false)
  assert.equal(glowing(0.6), true)
  assert.ok(
    frames.some((t) =>
      fuel
        .at(t)(15)
        .some(({ position: p }) => Math.abs(p.x) < 2 && Math.abs(p.z) < 5),
    ),
  )
  assert.ok(
    frames.some((t) =>
      fuel
        .at(t)(12)
        .some((m) => m.position.y > 36),
    ),
  )
})

test("Avogadro modelinde tanecikler her yönde balonun içinde kalır", async () => {
  const { at } = await experiment("gaz-yasalari", "avogadro")
  for (const t of frames) {
    const part = at(t)
    const [balloon] = part(9)
    for (const m of part(2)) {
      const p = balloon.worldToLocal(m.getWorldPosition(new Vector3()))
      assert.ok(p.length() + 1 / balloon.scale.x <= 1)
    }
  }
  assert.equal(at(1)(2).length, 40)
})

test("Maxwell–Boltzmann enerji olasılığı grafiğin ötesini de kapsar", async () => {
  const { caption } = await experiment("carpisma", "dagilim")
  // E ≥ 0,62 alanını geniş aralıkta orta nokta yöntemiyle bağımsız hesapla.
  for (const t of [0, 0.5, 1]) {
    const kT = 0.16 + 0.14 * t
    let total = 0
    for (let e = 0.62005; e < 15; e += 0.0001)
      total += (2 * Math.sqrt(e / Math.PI) * Math.exp(-e / kT) * 0.0001) / kT ** 1.5
    assert.ok(caption(t).endsWith("%" + (100 * total).toFixed(1).replace(".", ",")))
  }
})

test("Buz oluşunca saf su sabit sıcaklıkta kalır, tuzlu suyun sıcaklığı düşer", async () => {
  const { caption } = await experiment("koligatif", "donma")
  assert.match(caption(18.72 / 40), /0,00 °C · tuzlu su −3,72 °C/)
  assert.match(caption(1), /0,00 °C · tuzlu su −6,20 °C/)
})

test("mRNA kalıp DNA ile eşleşir ve T yerine U taşır", async () => {
  const { at } = await experiment("dna", "yazim")
  const part = at(1)
  const template = part(0).filter((m) => sphere(m) && m.position.y < 0)
  const bases = part(11).filter((m) => m.scale.y === 2)
  const pairs = new Map([
    [0xd66759, 0xf39e6d],
    [0xe4b24c, 0xd66759],
    [0x588ece, 0x83a957],
    [0x83a957, 0x588ece],
  ])
  assert.equal(new Set(bases.map(color)).size, 4)
  for (const base of bases) {
    const partner = template.find((m) => m.position.x === base.position.x)
    assert.equal(color(base), pairs.get(color(partner)))
  }
})

function measure(mesh) {
  const { attributes, index } = mesh.geometry
  let area = 0,
    volume = 0
  const tri = new Triangle(),
    cross = new Vector3()
  for (let i = 0; i < index.count; i += 3) {
    tri.setFromAttributeAndIndices(attributes.position, ...index.array.subarray(i, i + 3))
    area += tri.getArea()
    volume += tri.a.dot(cross.crossVectors(tri.b, tri.c)) / 6
  }
  return { area: area * mesh.scale.x ** 2, volume: Math.abs(volume) * mesh.scale.x ** 3 }
}

test("Ozmozda zar alanı korunur, iki alyuvarın hacmi zıt yönde değişir", async () => {
  const { at } = await experiment("zar", "ozmoz")
  const [initial] = at(0)(15).map(measure)
  for (const t of [0.25, 0.5, 0.75, 1]) {
    const part = at(t)
    const [left, right] = part(15).map(measure)
    for (const cell of [left, right]) near(cell.area / initial.area, 1)
    assert.ok(left.volume > initial.volume && right.volume < initial.volume)
    const distances = part(17).map((m) => Math.hypot(Math.abs(m.position.x) - 28, m.position.y, m.position.z))
    assert.ok(Math.min(...distances) < 9 && Math.max(...distances) > 20)
  }
})

test("Mikroplastikler örnek canlıların içinde kalır, her basamakta sayıları artmaz", async () => {
  const { at } = await experiment("mikroplastik", "biyobirikim")
  const part = at(1)
  const particles = part(9)
  for (const id of [6, 7, 8]) {
    const host = part(id).filter(sphere)
    const contained = particles.filter((particle) =>
      host.some((m) => m.worldToLocal(particle.getWorldPosition(new Vector3())).length() < 1),
    )
    assert.equal(contained.length, [2, 6, 4][id - 6])
  }
})

test("pH ölçeğindeki örnekler değere uyar", async () => {
  const { caption } = await experiment("asit-baz", "ph")
  assert.match(caption(0), /akü asidi/)
  assert.match(caption(1 / 14), /mide asidi/)
  assert.match(caption(9 / 14), /örnek: yemek sodası \(pH ≈ 8,3\)/)
  assert.match(caption(0.5), /\(nötr\) · örnek: saf su ·/)
  for (const p of [6.6, 6.9, 7.1, 7.2]) assert.doesNotMatch(caption(p / 14), /saf su/)
  assert.match(caption(0), /≈ 1,0 M/)
})

test("Steroit çekirdeği açısal kaynaşmış dört halkada 17 karbon ve 20 bağdır", async () => {
  const { at } = await experiment("lipit", "steroit")
  const parts = at(1)(8)
  const key = (v) => [v.x, v.y, v.z].map((n) => (Math.round(n * 10) / 10 + 0).toFixed(1)).join()
  const atoms = new Set(parts.filter(sphere).map((m) => key(m.getWorldPosition(new Vector3()))))
  assert.equal(atoms.size, 17)
  const bonds = parts
    .filter((m) => m.geometry.type === "TubeGeometry")
    .map((m) => m.geometry.parameters.path.points.map((p) => p.clone().applyMatrix4(m.matrixWorld)))
  assert.equal(bonds.length, 20)
  const degree = new Map()
  for (const ends of bonds)
    for (const p of ends) {
      assert.ok(atoms.has(key(p)), "bağ ucu bir atomda değil")
      degree.set(key(p), (degree.get(key(p)) || 0) + 1)
    }
  // Kaynaşma karbonları (C5, C8, C9, C10, C13, C14) üç bağ yapar.
  assert.equal([...degree.values()].filter((d) => d === 3).length, 6)
  // Açısal kaynaşmada ortak kenarlar C9–C10 ve C8–C14 ile birbirine bağlanır:
  // kaynaşma karbonları arasındaki beş bağ dallanmayan tek bir zincir (C5…C13) oluşturur.
  // Düz dizilimde (antrasen gibi) bu bağlar üç ayrı parça kalırdı.
  const fused = bonds.filter(([a, b]) => degree.get(key(a)) === 3 && degree.get(key(b)) === 3)
  assert.equal(fused.length, 5)
  const chain = new Map()
  for (const ends of fused) for (const p of ends) chain.set(key(p), (chain.get(key(p)) || 0) + 1)
  assert.deepEqual([...chain.values()].sort(), [1, 1, 2, 2, 2, 2])
})

test("Çözünürlük eğrisinde 100 g KNO₃ notta yazan sıcaklıkta biter", async () => {
  const { default: specimen } = await import("../src/lib/specimens/cozunurluk.js")
  const note = specimen.parts.find(([id]) => id === 3)[5]
  const T = Number(note.match(/(\d+) °C/)[1])
  const { caption } = await experiment("cozunurluk", "egri")
  assert.match(caption((T - 1) / 100), /dipte/)
  assert.match(caption((T + 1) / 100), /tamamı çözündü/)
})

test("Altyazının yazdığı katı modelde görünür, sıfır olunca etiketiyle kaybolur", async () => {
  const cases = [
    ["egri", 4, (c) => /dipte/.test(c)],
    ["doymusluk", 7, (c) => /dipte/.test(c)],
    ["yakin-plan", 52, (c) => !/ 0,0 g kristallenmiş/.test(c)],
  ]
  for (const [hash, id, solid] of cases) {
    const { at, caption } = await experiment("cozunurluk", hash)
    for (let i = 0; i <= 1000; i++) {
      const t = i / 1000
      assert.equal(at(t)(id).length > 0, solid(caption(t)), hash + " t=" + t + ": " + caption(t))
    }
  }
})

test("Bilimsel gösterimde katsayı 10'a yuvarlanınca üs artar", () => {
  assert.equal(sci(9.97e-3, 1), "1,0 × 10⁻²")
  assert.equal(sci(3.162e-4, 1), "3,2 × 10⁻⁴")
})

// Dizinden açılan yapı o an gizliyse, sayfa yapının göründüğü ilk anı 1/40 adımla arar.
test("Her etiketli parça kaydırıcının bir anında görünür", async () => {
  const { readdirSync } = await import("node:fs")
  const dir = new URL("../src/lib/specimens/", import.meta.url)
  const scale = new Vector3()
  const hidden = []
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".js"))) {
    let specimen
    try {
      specimen = (await import(new URL(file, dir))).default
    } catch {
      continue // Atlas verisini ağdan okuyan modeller tarayıcı dışında kurulmaz.
    }
    for (const view of specimen?.views ?? []) {
      const scene = new Scene()
      const model = buildView(view, 0, scene, new MeshBasicMaterial(), file.replace(".js", ""))
      const seen = (id) =>
        model.objects.some((m) => m.userData.id === id && !m.userData.absent && m.getWorldScale(scale).length() > 0.005)
      for (const id of view.labels ?? []) {
        let found = false
        for (let i = 0; i <= 40 && !found; i++) {
          model.advance(i / 40)
          scene.updateMatrixWorld(true)
          found = seen(id)
        }
        if (!found) hidden.push(file + "#" + view.hash + " " + id)
      }
    }
  }
  assert.deepEqual(hidden, [])
})

// Ölçeği sıfıra çekilen bir parça absent işaretlenmezse etiketi boş bir noktayı gösterir. Bir yapının
// görünür bütün parçaları kendi en büyük boylarının %5'inden küçükse yapı "hayalet" sayılır; eşik
// geçişindeki bir iki kare hoş görülür.
test("Etiketli parça çökünce etiketiyle birlikte kaybolur", async () => {
  const { readdirSync } = await import("node:fs")
  const dir = new URL("../src/lib/specimens/", import.meta.url)
  const s = new Vector3()
  const size = (m) => {
    m.getWorldScale(s)
    return Math.cbrt(Math.abs(s.x * s.y * s.z))
  }
  const ghosts = []
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".js"))) {
    let specimen
    try {
      specimen = (await import(new URL(file, dir))).default
    } catch {
      continue
    }
    for (const view of specimen?.views ?? []) {
      const labels = new Set(view.labels ?? [])
      const scene = new Scene()
      const model = buildView(view, 0, scene, new MeshBasicMaterial(), file.replace(".js", ""))
      const meshes = model.objects.filter((m) => labels.has(m.userData.id))
      const record = frames.map((t) => {
        model.advance(t)
        scene.updateMatrixWorld(true)
        return meshes.map((m) => [m.visible && !m.userData.absent, size(m)])
      })
      const largest = meshes.map((_, i) => Math.max(...record.map((r) => r[i][1])))
      const count = new Map()
      for (const r of record) {
        const ok = new Map()
        meshes.forEach((m, i) => {
          if (r[i][0]) ok.set(m.userData.id, ok.get(m.userData.id) || r[i][1] >= 0.05 * largest[i])
        })
        for (const [id, fine] of ok) if (!fine) count.set(id, (count.get(id) ?? 0) + 1)
      }
      for (const [id, n] of count) if (n > 2) ghosts.push(file + "#" + view.hash + " " + id + " (" + n + " kare)")
    }
  }
  assert.deepEqual(ghosts, [])
})

test("Negatif sayılar tire yerine eksi işaretiyle yazılır", () => {
  assert.equal(num(-0.04), "0,0")
  assert.equal(num(-3.72, 2), "−3,72")
  assert.equal(int(-1234), "−1.234")
  assert.equal(num(12.5), "12,5")
})

test("Mermer altyazısı küpler küçüldükçe yüzey oranını hesaplar", async () => {
  const { caption } = await experiment("hiz-faktorleri", "yakin-plan")
  assert.match(caption(0), /tek küpünkünün 3,0 katı\. Kalan mermer: tek parça %100, küçük parçalar %100\./)
  assert.match(caption(1), /tek küpünkünün 0,5 katı\. Kalan mermer: tek parça %47, küçük parçalar %3\./)
})

test("Katalizör altyazısı iki taneciğin ürüne ulaştığı anlarla uyuşur", async () => {
  const { default: specimen } = await import("../src/lib/specimens/hiz-faktorleri.js")
  const { caption } = specimen.views.find((v) => v.hash === "katalizor")
  assert.match(caption(0.3), /ürüne önce ulaşacak/)
  assert.match(caption(0.6), /katalizörsüz yoldaki henüz ulaşmadı/)
  assert.match(caption(1), /İki yoldaki tanecik de ürüne ulaştı/)
})
