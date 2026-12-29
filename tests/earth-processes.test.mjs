import test from "node:test"
import assert from "node:assert/strict"
import {
  arrivals,
  arrivedCount,
  arrivalText,
  depths,
  speeds,
  station,
  noon,
  spiral,
  breezeNight,
  fold,
  trench,
  slab,
  seaFloor,
  coast,
  bridgeX,
  spitZ,
  limestone,
  ceiling,
  floor,
  caveZ,
  anchorDepth,
  deposits,
  trough,
} from "../src/lib/geography/processes.js"

test("Öğle ışını çubuğun tepesinden geçerek gölge ucunda zemine ulaşır", () => {
  for (const lat of [25, 37.5, 41, 45, 50]) {
    const dates = [0, 1, 2].map((mode) => noon(mode, lat))
    assert.ok(dates[0].length < dates[1].length && dates[1].length < dates[2].length)
    for (const { altitude, length } of dates) {
      assert.ok(altitude > 0 && altitude < 90)
      assert.ok(length >= 0 && length <= 3.5)
      assert.ok(Math.abs(1 - length * Math.tan((altitude * Math.PI) / 180)) < 1e-12)
    }
  }
  assert.ok(Math.abs(noon(1, 45).length - 1) < 1e-12)
})

test("Alçak basınçta hava merkeze, yüksek basınçta dışarı akar. Dönüş yarım küreye göre tersine döner", () => {
  for (const h of [-1, 1])
    for (const high of [true, false])
      for (const t of [0, 0.5, 0.99]) {
        const [x, , z] = spiral(high, h, 0, t)
        const [p, , q] = spiral(high, h, 0, t + 0.01)
        assert.equal(Math.hypot(p, q) > Math.hypot(x, z), high)
        assert.equal(Math.sign(x * q - z * p), h * (high ? 1 : -1))
      }
  assert.ok(breezeNight(false).sinking < 0 && breezeNight(false).rising > 0)
  assert.ok(breezeNight(true).sinking > 0 && breezeNight(true).rising < 0)
})

test("Deprem dalgaları kesitteki istasyona ulaştıklarında kaynakla aralarındaki uzaklık yarıçapa eşit", () => {
  for (const mode of [0, 1]) {
    const [p, s] = arrivals(mode)
    assert.ok(p < s && s < 6)
    for (const [i, t] of arrivals(mode).entries()) {
      assert.ok(Math.abs((speeds[i] * t) ** 2 - station ** 2 - depths[mode] ** 2) < 1e-9)
    }
  }
  const delay = (mode) => arrivals(mode)[1] - arrivals(mode)[0]
  assert.ok(delay(1) > delay(0))
})

test("Kıvrımlar aşınma yüzeyi altında korunur ve dalan levha hendeğin altında derinleşir", () => {
  for (const z of [-2.5, 0, 1.56]) {
    const center = -0.11 * Math.sin(z * 1.7)
    assert.ok(fold(center - 1.35, z) > 0.65)
    assert.ok(fold(center + 1.35, z) < -0.65)
    assert.ok(Math.abs(fold(center, z)) < 1e-9)
    assert.ok(seaFloor(0, trench, z) < seaFloor(0, trench - 0.44, z))
    assert.ok(seaFloor(1, 0.28, z) > seaFloor(1, 2.6, z))
    for (let i = 1; i <= 420; i++) {
      const x = trench + i / 100
      assert.ok(slab(x) < slab(x - 0.01))
    }
  }
})

test("Kıyı okunun ucu açık kalır, kordon lagünü kapatır, tombolo denizdeki adaya kesintisiz ulaşır", () => {
  for (let i = 0; i <= 265; i++) {
    const x = i / 50 - 2.65
    assert.ok(coast(1, x, spitZ(x))[1] > 0)
    if (x < 0.54) assert.ok(coast(0, x, spitZ(x))[1] > 0)
    if (x > 1 && x < 1.5) assert.ok(coast(0, x, spitZ(x))[1] < 0)
  }
  for (let i = 0; i <= 242; i++) {
    const z = -1.21 + i / 100
    assert.ok(coast(2, bridgeX(z), z)[1] > 0)
  }
  assert.ok(coast(2, -1, 0)[1] < 0 && coast(2, 1, 0)[1] < 0)
  // Dört komşu üzerinden sudan ayrılmadan dışarıya ulaşılabiliyor mu?
  function open(mode) {
    const visited = new Set(),
      stack = [[0, 0]]
    while (stack.length) {
      const [i, j] = stack.pop(),
        k = i + 500 * j
      if (visited.has(k) || coast(mode, i / 32, j / 32)[1] >= 0) continue
      if (Math.abs(i) >= 102 || Math.abs(j) >= 80) return true
      visited.add(k)
      stack.push([i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1])
    }
    return false
  }
  assert.equal(open(0), true)
  assert.equal(open(1), false)
})

test("Mağaranın tavanı taban ile yüzey arasındadır. Damlataş sütunu birleşir", () => {
  for (let i = -80; i <= 80; i++)
    for (let j = -60; j <= 0; j++) {
      const x = i / 25,
        z = j / 24
      assert.ok(ceiling(x, z) >= floor && ceiling(x, z) < limestone(x, z))
    }
  for (const [i, { x, upper, lower }] of deposits.entries()) {
    const gap = ceiling(x, caveZ) - floor
    assert.equal(upper + lower - 2 * anchorDepth >= gap, i === 2)
  }
  const lapya = limestone(2, 0.88)
  for (const x of [1.9, 2.1]) assert.ok(limestone(x, 0.88) > lapya)
})

test("Buzul dili vadinin içinde biter ve yanal malzeme U biçimli vadinin kenarında kalır", () => {
  for (let i = -25; i <= 25; i++) {
    const z = i / 10
    const x = 0.24 * Math.sin(z * 1.3)
    const center = trough(x, z)
    assert.ok(trough(x - 1.85, z).bed > center.bed + 1)
    assert.ok(trough(x + 1.85, z).bed > center.bed + 1)
    assert.ok(trough(x + 0.94, z).rubble > center.rubble)
    if (z < 1.6) assert.ok(center.ice > center.bed)
    if (z > 2) assert.ok(center.ice < center.bed)
  }
})

test("15 km derinlikte P varışı 3,2 sn’den sonradır ve etiket bu farkı gösterir", () => {
  const times = arrivals(1)
  assert.equal(arrivalText(times[0]), "3,202")
  assert.equal(arrivedCount(times, 3.2), 0)
  assert.equal(arrivedCount(times, 3.3), 1)
  assert.equal(arrivedCount(times, 5.5), 2)
  for (const mode of [0, 1])
    for (const arrival of arrivals(mode)) {
      const display = Number(arrivalText(arrival).replace(",", "."))
      for (let t = 0; t <= 60; t++) assert.equal(t / 10 >= arrival, t / 10 >= display)
    }
})
