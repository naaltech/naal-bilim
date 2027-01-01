import test from "node:test"
import assert from "node:assert/strict"
import * as laws from "../src/lib/experiments/laws.js"
import { flight } from "../src/lib/experiments/model.js"
import { pen } from "../src/lib/experiments/pen.js"
import { guide } from "../src/lib/experiments/guide.ts"
import { experiments } from "../src/lib/experiments/list.js"
import { physics } from "../src/lib/topics.ts"

const close = (a, b, d = 1e-8) => assert.ok(Math.abs(a - b) < d, a + " ≠ " + b)
const files = {}
for (const name of ["physics", "electric", "current", "mechanics", "energy", "fluids", "light"])
  files[name] = await import("../src/lib/experiments/" + name + ".js")
const find = (slug) => files[experiments[slug][0]][experiments[slug][1]]

// Çizim komutlarını yutar, sayısal olmayan bir koordinat gelirse testi düşürür.
const ctx = new Proxy(
  {},
  {
    get: (_, name) => (...args) => {
      for (const a of args) if (typeof a === "number") assert.ok(Number.isFinite(a), String(name) + " " + args)
      return { addColorStop() {} }
    },
    set: () => true,
  },
)
const tools = pen(ctx)
// Girişim deseni tarayıcı tuvalinde hesaplandığı için burada çizilmez.
const drawable = (slug) => slug !== "dalgalar"
function open(slug, values = {}) {
  const sim = find(slug)
  const state = { choice: 0, playing: false, live: false, time: 0, calm: true, request() {} }
  for (const [id, , , , value] of guide[slug].ranges) state[id] = value
  sim.init?.(state)
  for (const [id, value] of Object.entries(values)) {
    state[id] = value
    if (id === "choice") sim.select?.(state, value)
    else sim.change?.(state, id)
  }
  return { sim, state }
}
function play(sim, state, seconds) {
  state.playing = true
  sim.start?.(state)
  for (let t = 0; t < seconds && state.playing; t += 0.02) sim.tick(state, 0.02)
}
function check(sim, state) {
  const { note, reading = "", formula = "", stats } = sim.draw(state, tools)
  assert.ok(note)
  assert.ok(stats.length >= 2)
  assert.doesNotMatch([note, reading, formula, ...stats.flat()].join(" "), /NaN|undefined|null|Infinity|∞ N/)
}

test("Her fizik konusunun sınıfı, üç görevi ve öğrenme çıktısı var", () => {
  for (const [slug, , , , grade] of physics) {
    const { tasks, outcomes, options, ranges } = guide[slug]
    assert.match(grade, /^(9|10|11|12)\. sınıf$/)
    assert.equal(tasks.length, 3, slug)
    assert.equal(find(slug).tasks.length, 3, slug)
    for (const outcome of outcomes) assert.equal(outcome.split(".")[1], grade.split(".")[0], slug)
    assert.ok(options.length >= 2)
    for (const [id, , min, max, value, , step = 1] of ranges) {
      assert.ok(min <= value && value <= max, slug + " " + id)
      close((value - min) / step, Math.round((value - min) / step), 1e-6)
    }
  }
  const grades = physics.map((row) => parseInt(row[4]))
  assert.deepEqual(grades, [...grades].sort((a, b) => a - b))
})

test("Simülasyonlar bütün ayar uçlarında ve hareket sırasında çizilir", () => {
  for (const [slug] of physics.filter(([slug]) => drawable(slug))) {
    const { ranges, options } = guide[slug]
    for (let choice = 0; choice < options.length; choice++)
      for (let mask = 0; mask < 2 ** ranges.length; mask++) {
        const { sim, state } = open(slug, { choice })
        ranges.forEach(([id, , min, max], i) => {
          state[id] = mask & (1 << i) ? max : min
          sim.change?.(state, id)
        })
        check(sim, state)
        if (!sim.tick || !guide[slug].action) continue
        play(sim, state, 1.5)
        check(sim, state)
      }
  }
})

test("Görevler başlangıçta tamamlanmış sayılmaz, hepsi yapılabilir", () => {
  const run = (seconds) => (sim, state) => play(sim, state, seconds)
  const solutions = {
    vektorler: [{ a: 3, b: 4, angle: 90 }, { a: 2, b: 2, angle: 180 }, { a: 5, b: 5, angle: 0 }],
    "kaldirma-kuvveti": [{ density: 1 }, { density: 0.9 }, { choice: 2, density: 0.95 }],
    bernoulli: [{ ratio: 50 }, { choice: 0 }, { speed: 2, ratio: 40 }],
    "hal-degisimi": [[{}, run(3)], [{}, run(10)], [{ mass: 100, power: 2000 }, run(10)]],
    "hareket-grafikleri": [[{ choice: 0, v0: 10 }, run(9)], [{ choice: 2 }, run(7)], [{ v0: 0, a: 2 }, run(9)]],
    "mekanik-enerji": [
      [{ height: 5 }, run(3)],
      [{}, (sim, state) => {
        play(sim, state, 3)
        state.mass = 7
        sim.change(state)
        play(sim, state, 3)
      }],
      [{ choice: 2 }, run(60)],
    ],
    "elektrik-devresi": [{ wires: [[0, 4], [1, 5]] }, { volts: 12, wires: [[0, 4], [1, 5]] }, { wires: [[0, 1]] }],
    direncler: [{ choice: 1, r1: 8, r2: 4 }, { choice: 2, r1: 10, r2: 10 }, { choice: 2, volts: 12, r1: 4, r2: 4 }],
    sarkac: [{ mass: 4 }, { choice: 1, length: 1 }, [{ choice: 1, mass: 3 }, run(1)]],
    "egik-atis": [
      [{ angle: 30 }, (sim, state) => {
        play(sim, state, 9)
        sim.select(state, 2)
        play(sim, state, 9)
      }],
      [{ angle: 0, height: 20 }, run(1)],
      [{ angle: 45, speed: 22 }, run(9)],
    ],
    "egik-duzlem": [{ angle: 17 }, { mu: 0, angle: 30 }, [{ mass: 5 }, run(1)]],
    "cembersel-hareket": [[{ choice: 1 }, run(1)], { mass: 4, speed: 5, radius: 1 }, { radius: 4 }],
    "elektrik-alani": [{ choice: 1 }, { left: 42, right: 56 }, { points: [[300, 100], [300, 300]] }],
    induksiyon: [
      [{}, (sim, state) => {
        const drag = {}
        sim.pointer(state, state.x, 138, drag, "down")
        for (let i = 0; i < 20; i++) {
          sim.pointer(state, 200 + i * 8, 138, drag, "move")
          sim.tick(state, 0.016)
        }
      }],
      [{ choice: 1 }, run(0.6)],
      [{ turns: 500, speed: 100 }, run(3)],
    ],
    kirilma: [{ choice: 3, angle: 60 }, { choice: 2, angle: 48 }, { n2: 1 }],
    "mercek-ve-aynalar": [{ distance: 28 }, { distance: 8 }, { choice: 1, distance: 20 }],
    "tork-ve-denge": [{ farLeft: 2, farRight: 1 }, { left: 40, right: 20, farLeft: 0.5 }, { left: 20, farLeft: 1, right: 40, farRight: 0.5 }],
    momentum: [
      [{ m1: 3, m2: 3 }, run(6)],
      [{ m1: 1, m2: 10, v2: 0 }, run(6)],
      [{ choice: 2, m1: 2, v1: 2, m2: 4, v2: -1 }, run(6)],
    ],
    dalgalar: [{ choice: 2 }, { wave: 20, gap: 120 }, { wave: 40, gap: 80 }],
    fotoelektrik: [[{ wave: 680, power: 100 }, run(1)], [{ choice: 2, wave: 250 }, run(1)], [{ choice: 1, wave: 535 }, run(1)]],
  }
  assert.deepEqual(new Set(Object.keys(solutions)), new Set(physics.map(([slug]) => slug)))
  for (const [slug, answers] of Object.entries(solutions)) {
    const { sim, state } = open(slug)
    sim.tasks.forEach((done, i) => assert.ok(!done(state), slug + " görev " + (i + 1) + " başta tamam"))
    answers.forEach((answer, i) => {
      const [values, act] = Array.isArray(answer) ? answer : [answer]
      const trial = open(slug, values)
      act?.(trial.sim, trial.state)
      assert.ok(sim.tasks[i](trial.state), slug + " görev " + (i + 1) + " yapılamadı")
    })
  }
})

test("Yüksekten atışta düşme süresi ve yatay atışta tepe", () => {
  const f = flight(10, 0, 20)
  close(f.duration, Math.sqrt(40 / 9.81))
  close(f.at(f.duration)[1], 0)
  close(f.peak, 20)
  close(flight(12, 50, 8).at(flight(12, 50, 8).duration)[1], 0)
})

test("Hareket sırasında ölçüm sütunları sabittir ve bitişte son değerler gösterilir", () => {
  for (const [slug, labels] of [
    ["egik-duzlem", ["Süre (s)", "Hız (m/s)", "Yol (m)"]],
    ["egik-atis", ["Süre (s)", "x (m)", "y (m)"]],
  ]) {
    const { sim, state } = open(slug)
    state.playing = true
    sim.start(state)
    let values
    do {
      const { measurements } = sim.draw(state, tools)
      assert.deepEqual(measurements.map(([name]) => name), labels)
      values = measurements.map(([, value]) => value)
      assert.ok(values.every(Number.isFinite))
      close(values[0], state.time)
      if (!state.playing) break
      sim.tick(state, 0.05)
    } while (state.time < 20)
    assert.ok(!state.playing)
    close(values[2], slug === "egik-duzlem" ? 4 : 0)
  }
  const { sim, state } = open("egik-duzlem", { angle: 0 })
  assert.match(sim.draw(state, tools).reading, /kaymıyor/)
})

test("Eğik düzlemde kayma açısının tanjantı sürtünme katsayısıdır", () => {
  const limit = (Math.atan(0.3) * 180) / Math.PI
  for (const mass of [1, 4, 10]) {
    assert.equal(laws.incline(limit - 0.01, 0.3, mass).a, 0)
    assert.ok(laws.incline(limit + 0.01, 0.3, mass).a > 0)
    close(laws.incline(30, 0, mass).a, 4.905)
  }
})

test("Çarpışmalarda momentum hep, kinetik enerji yalnız esnek çarpışmada korunur", () => {
  for (const [m1, v1, m2, v2] of [[4, 3, 2, -1], [1, 6, 10, 0], [5, 2, 5, -2]]) {
    const energy = ([a, b]) => m1 * a * a + m2 * b * b
    for (const e of [1, 0.5, 0]) {
      const after = laws.collide(m1, v1, m2, v2, e)
      close(m1 * after[0] + m2 * after[1], m1 * v1 + m2 * v2)
      close(after[1] - after[0], e * (v1 - v2))
      if (e === 1) close(energy(after), energy([v1, v2]))
      else assert.ok(energy(after) < energy([v1, v2]))
    }
  }
})

test("Pistte enerji korunur, en alttaki sürat kütleye bağlı değildir", () => {
  for (const mass of [1, 10]) {
    const { sim, state } = open("mekanik-enerji", { height: 5, mass })
    play(sim, state, 20)
    close(state.top, Math.sqrt(2 * 9.81 * 5), 0.01)
    close(state.v ** 2 / 2 + (9.81 * state.x ** 2) / 10, 9.81 * 5, 0.1)
  }
})

test("Yüzen cisimde kaldırma kuvveti ağırlığa, batanda sıvının ağırlığına eşittir", () => {
  close(laws.buoyancy(0.6, 1, 4).lift, laws.buoyancy(0.6, 1, 4).weight)
  close(laws.buoyancy(0.9, 1, 4).part, 0.9)
  close(laws.buoyancy(2, 1, 4).lift, 4 * 9.81)
  close(laws.buoyancy(2, 1, 4).normal, 4 * 9.81)
})

test("Bernoulli: daralan kesitte sürat artar, p + ½ρv² sabit kalır", () => {
  const { fast, drop } = laws.narrow(1, 0.5)
  close(fast, 2)
  close(drop, 1500)
  close(laws.narrow(1, 1).drop, 0)
})

test("Isınma eğrisi hâl değişiminde düz, aralarda süreklidir", () => {
  let sum = 0
  for (const { heat, from, to } of laws.phases) {
    close(laws.heated(sum + 1e-9).temperature, from, 1e-6)
    close(laws.heated(sum + heat).temperature, to, 1e-6)
    sum += heat
  }
  close(laws.fullHeat, 42 + 334 + 418 + 2260 + 40)
})

test("Periyot bağıntıları ve merkezcil kuvvet", () => {
  close(laws.springPeriod(4, 40), 2 * laws.springPeriod(1, 40))
  close(laws.pendulumPeriod(4), 2 * laws.pendulumPeriod(1))
  close(laws.circular(4, 5, 1).force, 100)
})

test("Seri ve paralel dirençlerde akım ve gerilim paylaşımı", () => {
  const a = laws.resistors(1, 12, 6, 4),
    b = laws.resistors(2, 12, 6, 4)
  close(a.u1 + a.u2, 12)
  close(a.current, 1.2)
  close(b.i1 + b.i2, b.current)
  close(b.total, 2.4)
})

test("İndüksiyon gerilimi akının türevidir ve mıknatıs ortadayken sıfırdır", () => {
  for (const x of [-0.06, -0.02, 0.01, 0.08])
    close(laws.fluxSlope(x), (laws.flux(x + 1e-6) - laws.flux(x - 1e-6)) / 2e-6, 1e-7)
  close(laws.induced(200, 0, 1), 0)
  close(laws.induced(200, -0.02, 1), -laws.induced(200, 0.02, 1))
})

test("Kırılma: Snell yasası, sınır açısı ve dik gelişte yansıma oranı", () => {
  const { out, critical, reflected } = laws.refraction(0, 1, 1.5)
  close(out, 0)
  assert.equal(critical, null)
  close(reflected, 0.04)
  close(laws.refraction(30, 1, 1.5).out, 19.4712206, 1e-6)
  close(laws.refraction(20, 1.5, 1).critical, 41.8103149, 1e-6)
  assert.equal(laws.refraction(42, 1.5, 1).out, null)
  assert.notEqual(laws.refraction(41, 1.5, 1).out, null)
})

test("Fotoelektrik olayda eşik dalga boyunun üstünde elektron kopmaz", () => {
  close(laws.photoelectric(500, 2.1).kinetic, 0.37968, 1e-9)
  assert.ok(!laws.photoelectric(700, 2.1).ejects)
  close(laws.photoelectric(laws.photoelectric(500, 4.3).threshold, 4.3).kinetic, 0)
})

test("Görevler istenen koşul sağlanmadan tamamlanmaz", () => {
  const done = (slug, i, values, seconds) => {
    const { sim, state } = open(slug, values)
    if (seconds) play(sim, state, seconds)
    return sim.tasks[i](state)
  }
  for (const a of [2.5, 3, 4]) assert.ok(!done("hareket-grafikleri", 2, { v0: 0, a }, 9), "a = " + a)
  assert.ok(!done("mercek-ve-aynalar", 2, { choice: 1 }))
  assert.ok(!done("mercek-ve-aynalar", 2, { choice: 1, distance: 50 }))
  assert.ok(!done("fotoelektrik", 1, { choice: 2, wave: 250 }))
  assert.ok(!done("fotoelektrik", 2, { choice: 1, wave: 535 }))
})

test("Açıklamalar o andaki hareketle çelişmez", () => {
  const draw = ({ sim, state }) => sim.draw(state, tools)
  // Yavaş salınımın hiçbir anında mıknatısın durduğu yazılmaz.
  const coil = open("induksiyon", { turns: 50, speed: 10 })
  assert.match(draw(coil).note, /dururken/)
  coil.state.playing = true
  coil.sim.start(coil.state)
  for (let i = 0; i < 700; i++) {
    coil.sim.tick(coil.state, 0.02)
    assert.doesNotMatch(draw(coil).note, /dururken/)
  }
  const freezing = open("hal-degisimi", { choice: 1 })
  while (freezing.state.time < 30 && !/donuyor/.test(draw(freezing).reading)) freezing.state.time += 0.05
  assert.match(draw(freezing).note, /hacmi artar/)
  const cut = open("cembersel-hareket", { choice: 1 })
  assert.deepEqual(draw(cut).stats.map(([value]) => value), ["—", "—", "0 N"])
  assert.match(draw(open("egik-duzlem", { angle: 0 })).note, /sıfırdır/)
  assert.match(draw(open("momentum", { v1: 1, v2: 3 })).note, /yaklaşmıyor/)
  assert.match(draw(open("momentum", { choice: 2, m1: 2, v1: 2, m2: 4, v2: -1 })).note, /durur/)
  assert.equal(open("hareket-grafikleri", { v0: 0, a: -2 }).state.choice, -1)
})

test("Salındırma, mıknatısı yerinden sıçratmaz", () => {
  const { sim, state } = open("induksiyon", { turns: 500, speed: 10 })
  const drag = {}
  sim.pointer(state, state.x, 138, drag, "down")
  sim.pointer(state, 0, 138, drag, "move")
  const from = state.x
  state.playing = true
  sim.start(state)
  sim.tick(state, 0.016)
  assert.ok(Math.abs(state.x - from) < 1)
})

test("Bütün hızlarda çarpışma ekranda olur ve bir süre izlenir", () => {
  for (let v1 = 0; v1 <= 6; v1 += 0.5)
    for (let v2 = -6; v2 < v1; v2 += 0.5) {
      const { sim, state } = open("momentum", { v1, v2 })
      const boxes = []
      play(sim, state, 200)
      assert.equal(state.playing, false)
      sim.draw(state, { ...tools, rect: (x, y, w, h) => y === 108 && h === 46 && boxes.push([x, x + w]) })
      for (const [a, b] of boxes) assert.ok(a > -15 && b < 735, [v1, v2, a, b].join(" "))
      assert.equal(boxes.length, 2)
    }
})
