import test from "node:test"
import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { physicsCards } from "../src/lib/physics/cards.ts"
import { ARAC } from "../src/lib/physics/equipment.js"
import { SM, SID } from "../src/lib/physics/engine.js"
import "../src/lib/physics/grade9.js"
import "../src/lib/physics/grade10.js"
import "../src/lib/physics/grade11.js"
import "../src/lib/physics/grade12.js"
import "../src/lib/physics/workshops.js"

test("Fizik dizininde her etkinliğin tek kartı, kapak görseli ve doğru bağlantısı var", () => {
  assert.equal(SM.length, 137)
  assert.equal(physicsCards.length, SM.length)
  assert.equal(new Set(physicsCards.map((card) => card.href)).size, SM.length)
  for (const card of physicsCards) {
    const id = card.href.split("#")[1]
    const item = SID[id]
    assert.equal(item.ad, card.name)
    assert.equal(card.grade, item.g ? item.g + ". sınıf" : "")
    assert.ok(card.description.includes(item.soru))
    assert.ok(existsSync("public" + card.cover))
    assert.ok(item.gor.length && item.tah[1].length && item.an.length, id)
    assert.equal(typeof item.draw, "function")
  }
})

test("Laboratuvardaki araçların deney bağlantıları açılıyor", () => {
  assert.equal(new Set(ARAC.map((a) => a.id)).size, 82)
  for (const a of ARAC) for (const id of a.dn) assert.ok(SID[id], a.id + " → " + id)
})

test("Ölçümde komşu çizgi ile doğru okuma ayırt ediliyor", () => {
  for (const id of ["kumpas", "mikrometre", "mezur"]) {
    const o = SID[id],
      s = o.v()
    s.c = s.d + o.ui[0][5]
    o.act.den(s)
    assert.equal(s.n, 0)
    s.c = s.d
    o.act.den(s)
    assert.equal(s.n, 1)
  }
})

test("Buz ancak ip yüksüzken yüzüyor ve su çizgisi batan hacimle uyumlu", () => {
  const o = SID.kaldirma
  for (const V of [200, 600, 1000]) {
    const s = { c: "bz", sv: "gl", i: 20, V }
    for (let i = 0; i <= 100; i++) {
      s.i = i
      const h = o.hs(s)
      assert.ok(Math.abs(Math.max(0, h.top + h.a - h.yT) / h.a - h.bat) < 1e-9)
      assert.equal(o.gor.at(-1)[1](s), Math.abs(h.Fk - h.G) < 1e-9)
    }
    assert.ok(o.gor.at(-1)[1](s))
  }
})

test("Serbest mekanik tezgâhında hızlandırma fizik adımlarını atlamıyor", () => {
  const o = SID.tezgah
  const a = o.v(),
    b = o.v()
  o.step(a, 0.05)
  for (let i = 0; i < 3; i++) o.step(b, 1 / 60)
  assert.ok(Math.abs(a.E.timing.timestamp - 50) < 1e-9)
  assert.equal(a.E.timing.timestamp, b.E.timing.timestamp)
})
