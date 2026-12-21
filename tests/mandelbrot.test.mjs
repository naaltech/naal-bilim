import test from "node:test"
import assert from "node:assert/strict"
import { escape, orbit, survey, hue } from "../src/lib/experiments/model.js"
import { views, deepest } from "../src/lib/experiments/math.js"

// Ekran kartındaki çizimin (fractal-gl.js) 32 bitlik sayılarla birebir taklidi.
const f = Math.fround
function perturbed({ data, count }, dcx, dcy, limit) {
  let dx = 0,
    dy = 0,
    zx = 0,
    zy = 0,
    m = 0
  dcx = f(dcx)
  dcy = f(dcy)
  for (let i = 0; i < limit; i++) {
    const nx = f(f(2 * f(f(zx * dx) - f(zy * dy))) + f(f(dx * dx) - f(dy * dy)))
    const ny = f(f(2 * f(f(zx * dy) + f(zy * dx))) + f(f(2 * dx) * dy))
    dx = f(nx + dcx)
    dy = f(ny + dcy)
    m++
    zx = data[4 * m]
    zy = data[4 * m + 1]
    const x = f(f(zx + dx) + data[4 * m + 2]),
      y = f(f(zy + dy) + data[4 * m + 3])
    const r = f(f(x * x) + f(y * y))
    if (r > 65536) return Math.max(0, i + 1 - Math.log2(Math.log2(r) / 2))
    if (r < f(f(dx * dx) + f(dy * dy)) || m >= count - 1) {
      dx = x
      dy = y
      m = 0
      zx = zy = 0
    }
  }
  return -1
}

test("Pertürbasyonla 32 bitlik çizim 64 bitlik doğrudan hesapla örtüşür", () => {
  for (const [x, y, zoom] of [
    [-0.6, 0, 3],
    [views[2][0], views[2][1], 1e6],
    [views[2][0], views[2][1], 1e9],
    [views[1][0], views[1][1], 1e9],
  ]) {
    const { limit } = survey(x, y, zoom)
    const path = orbit(x, y, limit)
    const pixel = 3.8 / 1080 / zoom
    let stable = 0,
      same = 0
    for (let j = 0; j < 14; j++)
      for (let i = 0; i < 22; i++) {
        const dcx = ((i - 11) * 3.8) / 22 / zoom,
          dcy = ((j - 7) * 3.8) / 22 / zoom
        const exact = escape(x + dcx, y + dcy, limit)
        // Piksel boyunun %1'i kadar kaymada değişen kaotik noktalar sayılmaz.
        const nudged = escape(x + dcx + pixel / 100, y + dcy, limit)
        if (Math.abs(exact - nudged) > 0.05) continue
        stable++
        if (Math.abs(perturbed(path, dcx, dcy, limit) - exact) < 0.05) same++
      }
    assert.ok(stable > 150, `${zoom}: ${stable}`)
    assert.ok(same / stable > 0.98, `${zoom}×: ${same}/${stable}`)
  }
})

test("Derin yakınlıkta adım sınırı görünüme uyar, dış noktalar koyu boyanmaz", () => {
  // Sarmal'da 10⁹ katta en erken kaçan nokta bile ~1000 adım sürer.
  const view = survey(views[2][0], views[2][1], 1e9)
  assert.equal(view.inside, false)
  assert.ok(view.limit > 1500, String(view.limit))
  // Sınırı aşıp kümenin içi gibi koyu kalan dış noktaların oranı küçüktür.
  for (const [x, y, zoom] of [
    [views[2][0], views[2][1], 2.5e7],
    [views[2][0], views[2][1], 1e11],
    [views[1][0], views[1][1], 1e9],
  ]) {
    const { limit } = survey(x, y, zoom)
    let wrong = 0
    for (let j = 0; j < 28; j++)
      for (let i = 0; i < 45; i++)
        if (escape(x + ((i + 0.5 - 22.5) * 3.8) / 45 / zoom, y + ((14 - j - 0.5) * 3.8) / 45 / zoom, 30000) >= limit) wrong++
    assert.ok(wrong / (28 * 45) < 0.03, `${zoom}×: ${wrong}`)
  }
  // Bütün kümenin merkezi kümenin içindedir; yaklaşınca uyarı gösterilir.
  assert.equal(survey(-0.6, 0, 1e6).inside, true)
})

test("Renk ölçeği kesintisiz ve görünümden bağımsız", () => {
  for (const a of [0, 1, 10, 63.9, 64, 64.1, 500, 5000]) {
    assert.ok(Math.abs(hue(a + 1e-6) - hue(a)) < 1e-4, String(a))
    assert.ok(hue(a + 1) > hue(a))
  }
  // Derinde bir adımlık fark da ayırt edilir (palet 8 renkte döner).
  assert.ok(hue(2001) - hue(2000) > 0.02)
})

// 240 bitlik sabit noktalı kesin hesap.
const bits = 240n
function fixed(v) {
  const view = new DataView(new ArrayBuffer(8))
  view.setFloat64(0, v)
  const raw = view.getBigUint64(0)
  const exponent = Number((raw >> 52n) & 0x7ffn)
  const mantissa = (raw & ((1n << 52n) - 1n)) | (exponent ? 1n << 52n : 0n)
  const shift = BigInt((exponent || 1) - 1075) + bits
  const r = shift >= 0n ? mantissa << shift : mantissa >> -shift
  return raw >> 63n ? -r : r
}
function exact(cx, cy, limit) {
  let a = 0n,
    b = 0n
  for (let i = 0; i < limit; i++) {
    const nb = ((2n * a * b) >> bits) + cy
    a = ((a * a - b * b) >> bits) + cx
    b = nb
    const x = Number(a) / 2 ** 240,
      y = Number(b) / 2 ** 240,
      r = x * x + y * y
    if (r > 65536) return Math.max(0, i + 1 - Math.log2(Math.log2(r) / 2))
  }
  return -1
}

test("10¹² katta pertürbasyon, kesin hesaba 64 bitlik doğrudan hesap kadar yakındır", () => {
  const [x, y] = views[1]
  const { limit } = survey(x, y, deepest)
  const path = orbit(x, y, limit)
  let gpu = 0,
    plain = 0
  for (let j = 0; j < 8; j++)
    for (let i = 0; i < 12; i++) {
      const dcx = f(((i + 0.5 - 6) * 3.8) / 12 / deepest),
        dcy = f(((4 - j - 0.5) * 3.8) / 12 / deepest)
      const truth = exact(fixed(x) + fixed(dcx), fixed(y) + fixed(dcy), limit)
      if (Math.abs(perturbed(path, dcx, dcy, limit) - truth) > 1) gpu++
      if (Math.abs(escape(x + dcx, y + dcy, limit) - truth) > 1) plain++
    }
  assert.ok(gpu <= plain + 4, `pertürbasyon ${gpu}, doğrudan ${plain}`)
  assert.ok(gpu < 30, String(gpu))
})

test("Hazır noktalar en derin yakınlıkta da sınırı gösterir", () => {
  for (const [x, y] of views.slice(1))
    for (const zoom of [1e6, 1e9, deepest]) {
      const view = survey(x, y, zoom)
      assert.equal(view.inside, false, `${x}, ${y}, ${zoom}`)
      assert.equal(view.flat, false, `${x}, ${y}, ${zoom}`)
    }
})

test("Ekran kartındaki renk formülü model.js hue() ile aynı", async () => {
  const { readFile } = await import("node:fs/promises")
  const source = await readFile(new URL("../src/lib/experiments/fractal-gl.js", import.meta.url), "utf8")
  const line = source.match(/float h = (.*);/)[1]
  // GLSL satırı JavaScript olarak da geçerlidir.
  const glsl = new Function("a", "log2", "return " + line)
  for (const a of [0, 3.5, 63, 64, 200, 4000]) assert.ok(Math.abs(glsl(a, Math.log2) - hue(a)) < 1e-5, String(a))
})
