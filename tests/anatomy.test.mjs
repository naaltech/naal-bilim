import test from "node:test"
import { BoxGeometry, Mesh, Vector3 } from "three"
import { targetBounds, targetFrame } from "../src/lib/anatomy/framing.js"
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { atlases, topics } from "../src/lib/topics.ts"
import { parts as eye } from "../src/lib/goz/data.js"
import { parts as brain } from "../src/lib/beyin/data.js"
import { parts as ear } from "../src/lib/kulak/data.js"
import {
  checkEntry,
  compact,
  fold,
  lettersOf,
  mask,
  nextHint,
  question,
  shuffle,
  slotValue,
} from "../src/lib/anatomy/questions.js"

test("Türkçe harfler, boşluk ve kesme işareti yanıta engel olmaz", () => {
  assert.equal(fold("  GÖĞÜS KEMİĞİ "), fold("gogus kemigi"))
  assert.equal(fold("DNA’sı"), fold("DNA'sı"))
  assert.equal(fold("H₂O"), fold("H2O"))
  assert.notEqual(fold("sağ kulakçık"), fold("sol kulakçık"))
})

test("Harf al bir harf açar, boşlukları ve rakamları saymaz", () => {
  assert.deepEqual(mask("Ön kol kemiği", 0), { count: 11, words: ["__", "___", "______"] })
  assert.deepEqual(mask("Ön kol kemiği", 3), { count: 11, words: ["Ön", "k__", "______"] })
  assert.deepEqual(mask("16S rRNA", 1), { count: 5, words: ["16S", "____"] })
  assert.deepEqual(mask("DNA’sı", Infinity), { count: 5, words: ["DNA’sı"] })
})

test("Girilen harfler otomatik sözcük aralarından etkilenmez", () => {
  assert.equal(compact("Ön kol kemiği"), "Önkolkemiği")
  assert.equal(compact("DNA’sı"), "DNAsı")
  assert.equal(compact("Şeker-fosfat omurgası"), "Şekerfosfatomurgası")
  assert.equal(compact("T3 ve T4"), "T3veT4")
})

test("Harf al yazılmış harfleri atlar ve ilk eksiği veya yanlışı bulur", () => {
  const name = "Ön kol kemiği"
  assert.equal(nextHint(name, ""), 0)
  assert.equal(nextHint(name, "ön"), 2)
  assert.equal(nextHint(name, "ONKOL"), 5)
  assert.equal(nextHint(name, "Önkxl"), 3)
  assert.equal(nextHint(name, compact(name)), -1)
  assert.equal(nextHint("DNA’sı", "DNA"), 3)
})

test("Kamera renkli parçanın dünya koordinatındaki merkezine yönelir ve parçayı kadraja sığdırır", () => {
  const object = new Mesh(new BoxGeometry(10, 5, 8))
  object.position.set(-22, 56, 12)
  object.updateMatrixWorld()
  const bounds = targetBounds([object], 1)
  const center = new Vector3()
  const size = targetFrame(bounds, center, new Vector3(0, 0, 1), 320, 460, 20)
  assert.deepEqual(center.toArray(), [-22, 56, 12])
  assert.ok(size > 0 && size * 10 < 320 && size * 5 < 460)
})

test("Yanıt şablonu fazladan harfle büyümez, sabit sayılar ve yükler boşluk tüketmez", () => {
  assert.equal(slotValue("Göz bebeği", "a".repeat(50)), "aaaaaaaaa")
  assert.equal(slotValue("Ön kol kemiği", "Ön kol kemiği"), "Önkolkemiği")
  assert.equal(slotValue("NAD⁺", "NAD+"), "NAD")
  assert.equal(slotValue("16S rRNA", "16S rRNA"), "SrRNA")
  assert.equal(lettersOf("Atmosferde CO₂"), "AtmosferdeCO")
  assert.equal(nextHint("16S rRNA", "S"), 1)
})

test("Sabit çizgilere sığmayan formülün tamamı denetlenir", () => {
  const q = question("bitki", { id: 12, name: "Karbondioksit", latin: "CO₂" })
  assert.deepEqual(checkEntry(q, "CO₂", "CO3"), { correct: false, value: "CO" })
  assert.ok(checkEntry(q, "CO₂", "CO2").correct)
  assert.ok(checkEntry(q, "CO₂", "CO").correct)
  assert.ok(!checkEntry(q, "Karbondioksit", "Karbondioksitler").correct)
})

test("Oksijen atomu ile moleküler oksijen ayrı değerlendirilir", () => {
  const atom = question("bilesenler", { id: 2, name: "Oksijen", latin: "O" })
  assert.ok(atom.accepted.includes("o"))
  assert.ok(!checkEntry(atom, "Oksijen", "O", false).correct)
  assert.ok(checkEntry(atom, "Oksijen", "O", true).correct)
  assert.ok(!atom.accepted.includes("o2"))
  const gas = question("solunum", { id: 12, name: "Oksijen" })
  assert.ok(gas.accepted.includes("o2"))
  assert.ok(!gas.accepted.includes("o"))
})

test("Aynı numaralı yapıların yanıtları farklı modeller arasında karışmaz", () => {
  const retina = question("goz", eye[3])
  assert.equal(retina.name, "Ağ tabaka")
  assert.equal(retina.book, "Retina")
  assert.ok(retina.accepted.includes(fold("Retina")))
  assert.ok(!retina.accepted.includes(fold("temporal lob")))
  const temporal = question("beyin", brain[3])
  assert.ok(temporal.accepted.includes(fold("temporal lob")))
  assert.ok(!temporal.accepted.includes(fold("Retina")))
  assert.ok(!question("goz", eye[8]).accepted.includes(fold("kirpiksi kas")))
})

test("Biyotik adları ve bilimsel karşılıklar kabul edilir, görev açıklamaları yanıt olmaz", () => {
  const q = question("bobrek", { id: 21, name: "İdrar kesesi", latin: "Vesica urinaria" })
  for (const answer of ["İdrar kesesi", "Mesane", "Vesica urinaria"])
    assert.ok(q.accepted.includes(fold(answer)))
  assert.equal(q.source, "8/9")
  for (const [slug, id, name, latin] of [
    ["omurgali", 4, "Yüzgeç", "Hareket"],
    ["bitki", 22, "Calvin döngüsü", "Stroma"],
    ["bitki", 23, "ATP ve NADPH", "Enerji ve indirgeme gücü"],
    ["bagisiklik", 47, "Hazır antikor", "Immunitas passiva"],
  ]) {
    assert.ok(!question(slug, { id, name, latin }).accepted.includes(fold(latin)))
  }
})

test("Biyotik 3. föy s. 15 çizimindeki kulak adları doğru yapılara karşılık gelir", () => {
  for (const [id, label] of [
    [10, "İşitme sinirleri"],
    [14, "Denge sinirleri"],
    [24, "Temel zar"],
    [25, "Çatı zar"],
  ]) {
    const q = question("kulak", ear[id])
    assert.equal(q.book, label)
    assert.ok(q.accepted.includes(fold(label)))
  }
  assert.ok(!question("kulak", ear[24]).accepted.includes(fold("Çatı zar")))
})

test("Kısa etiket listesinde olmayanlar dahil her biyoloji parçası turda bir kez yer alır", async () => {
  const fetch = globalThis.fetch
  try {
    globalThis.fetch = async (url) => new Response(await readFile(url))
    const specimens = new Set(topics.map(([slug]) => slug))
    for (const { slug, discipline } of atlases) {
      if (discipline !== "biyoloji" || !specimens.has(slug)) continue
      const { parts } = (await import("../src/lib/specimens/" + slug + ".js")).default
      const ids = parts.map(([id]) => id)
      const queue = shuffle(new Set(ids))
      assert.equal(queue.length, parts.length)
      assert.deepEqual(new Set(queue), new Set(ids))
      const names = new Set()
      for (const [id, name, latin] of parts) {
        const q = question(slug, { id, name, latin })
        names.add(q.name)
        assert.ok(q.forms.length > 0)
        assert.equal(q.forms[0].size, mask(q.name, 0).count)
        for (const form of q.forms) assert.equal(slotValue(form.text, form.text), lettersOf(form.text))
        assert.ok(mask(q.name, 0).count, slug + " / " + name)
        for (const answer of [q.name, name, q.book, q.latin].filter(Boolean))
          assert.ok(q.accepted.includes(fold(answer)), slug + " / " + answer)
      }
      assert.ok(names.size >= 5, slug)
      assert.deepEqual(new Set(shuffle(names)), names)
    }
  } finally {
    globalThis.fetch = fetch
  }
})
