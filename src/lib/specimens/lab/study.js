import * as T from "three"
import { seeded, loop, tau, sin, cos, palette } from "./kit.js"
import { finish } from "./materials.js"

// Yakın planın parçaları da diğer görünümler gibi dizinden seçilip ayrılabilir.
export function study(name, entries, draw, caption, motion = "Zaman", eye = [0.32, 0.32, 1]) {
  const parts = entries.map(([title, term, description, example], i) => [
    51 + i,
    title,
    term,
    name,
    description,
    example,
  ])
  return {
    parts,
    view: {
      name,
      hash: "yakin-plan",
      labels: parts.map(([id]) => id),
      motion,
      eye,
      samples: [0.25, 0.5, 0.75, 1],
      draw,
      caption,
      hint: caption(0),
    },
  }
}

// Mürekkep beneklerini tek geometride topla. Her beneğin model uzayında bir hacmi var.
export function stipple(c, id, count, color, size, point, parent) {
  const random = seeded(3701 + id)
  const pos = [],
    ix = []
  loop(count, (u, i) => {
    const [x, y, z] = point(random, u, i)
    const r = size * (0.48 + random() * 0.65)
    const k = 6 * i
    pos.push(x + r, y, z, x, y + r, z, x - r, y, z, x, y - r, z, x, y, z + r, x, y, z - r)
    for (let j = 0; j < 4; j++) ix.push(k + j, k + ((j + 1) % 4), k + 4, k + j, k + 5, k + ((j + 1) % 4))
  })
  const geo = new T.BufferGeometry()
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3))
  geo.setIndex(ix)
  return c.mesh(id, geo, color, parent)
}

export function direction(rand) {
  const a = rand() * tau,
    h = rand() * 2 - 1,
    r = Math.sqrt(1 - h * h)
  return [r * cos(a), h, r * sin(a)]
}

// Olasılık bulutunu çevreleyen, seçildiğinde de görülebilen seyrek tarama.
export function cloud(c, id, p, axes, color, parent, count = 850) {
  const shell = c.ball(id, p, axes, color, null, parent)
  finish(shell, "orbital", 0.105)
  stipple(
    c,
    id,
    count,
    color,
    Math.min(...axes) * 0.024,
    (rand) => {
      const r = 0.14 + 0.86 * Math.sqrt(rand())
      return direction(rand).map((v, i) => p[i] + axes[i] * v * r)
    },
    parent,
  )
}

export function nucleus(c, plus, neutral, protons, neutrons, parent, radius = 2.4) {
  const n = protons + neutrons
  loop(n, (_, i) => {
    const proton = Math.floor(((i + 1) * protons) / n) > Math.floor((i * protons) / n)
    const z = ((i + 0.5) * 2) / n - 1,
      a = 2.39996 * i,
      d = Math.sqrt(1 - z * z)
    const p = [cos(a) * d, sin(a) * d, z].map((v) => v * radius * Math.sqrt(n) * 0.49)
    finish(
      c.ball(proton ? plus : neutral, p, radius, proton ? palette.rust : palette.blue, null, parent),
      "atomic",
    )
  })
}
