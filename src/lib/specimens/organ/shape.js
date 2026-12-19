import * as T from "three"

export const tau = Math.PI * 2
export const { sin, cos, PI } = Math
export const red = 0xcd4743,
  blue = 0x5288af,
  ivory = 0xffe9bc,
  amber = 0xecaa52,
  rose = 0xd7776a
export const path = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n, i))

export function grid(m, n, fn) {
  const vertices = [],
    faces = [],
    uv = []
  for (let i = 0; i <= m; i++)
    for (let j = 0; j <= n; j++) {
      const a = i * (n + 1) + j,
        b = a - n - 1
      vertices.push(...fn(i / m, j / n, i, j))
      if (i && j) faces.push(b - 1, b, a, b - 1, a, a - 1)
      uv.push(i / m, j / n)
    }
  const g = new T.BufferGeometry()
  g.setIndex(faces)
  g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3))
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2))
  g.computeVertexNormals()
  return g
}

// Kapalı dış çizginin iç içe kesitlerinden yuvarlatılmış bir hacim kur.
export function lobe(ctx, id, color, outline, center, depth, parent) {
  const [x, y, z] = center
  const curve = new T.CatmullRomCurve3(
    outline.map((p) => new T.Vector3(...p)),
    true,
  )
  const contour = curve.getPoints(outline.length * 8)
  const [back, front] = Array.isArray(depth) ? depth : [depth, depth]
  return ctx.mesh(
    id,
    grid(40, contour.length - 1, (u, _v, _i, j) => {
      const a = PI * u,
        r = sin(a),
        p = contour[j]
      return [x + (p.x - x) * r, y + (p.y - y) * r, z + cos(a) * (u < 0.5 ? front : back) + r * p.z]
    }),
    color,
    parent,
  )
}

// Koroner damarlar gibi yüzeyi izleyen yapılar için aynı koordinatları kullan.
export function loft(ctx, id, color, levels, parent) {
  const curves = [0, 2].map((j) => new T.SplineCurve(levels.map((l) => new T.Vector2(l[j], l[j + 1]))))
  function point(t, a, offset = 0) {
    const { x, y } = curves[0].getPoint(t),
      radius = curves[1].getPoint(t)
    return [x + (radius.x + offset) * sin(a), y, (radius.y + offset) * cos(a)]
  }
  ctx.mesh(
    id,
    grid(72, 80, (t, u) => point(t, u * tau)),
    color,
    parent,
  )
  return point
}

export function travel({ ball, animate }, points, color, radius, count = 1, shift = 0, speed = 1) {
  const track = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
  const markers = Array.from({ length: count }, () => ball(0, points[0], radius, color))
  animate((t) =>
    markers.forEach((marker, i) => {
      const u = (t * speed + shift + i / count) % 1
      track.getPointAt(u, marker.position)
      marker.scale.setScalar(radius * Math.max(0.001, Math.min(1, u * 30, (1 - u) * 30)))
    }),
  )
}
