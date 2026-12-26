import {
  Box3,
  CircleGeometry,
  CylinderGeometry,
  ConeGeometry,
  MeshBasicMaterial,
  TetrahedronGeometry,
  BoxGeometry,
  BufferGeometry,
  Color,
  Curve,
  DoubleSide,
  FrontSide,
  Group,
  InstancedMesh,
  LatheGeometry,
  Line,
  LineBasicMaterial,
  Matrix4,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three"
import { ParametricGeometry } from "three/addons/geometries/ParametricGeometry.js"
import { torus } from "./spatial.js"

const teal = 0x5bc5ba,
  blue = 0x6fa9db,
  amber = 0xf4b363,
  red = 0xc83b20
const tau = 2 * Math.PI

// Parametre ağı yüzeye bağlı kalır. Çizgi kalınlığı ekrandaki türevden gelir.
function ink(color, u = 0, v = 0) {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: {
      alpha: { value: 1 },
      pigment: { value: new Color(color) },
      grid: { value: new Vector2(u, v) },
    },
    vertexShader: `
      varying vec3 n, p, tint;
      varying vec2 st;
      void main() {
        vec4 point = vec4(position, 1.);
        tint = vec3(1.);
        #ifdef USE_INSTANCING
          point = instanceMatrix * point;
          tint = instanceColor;
        #endif
        p = point.xyz;
        st = uv;
        n = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * point;
      }`,
    fragmentShader: `
      uniform float alpha;
      uniform vec3 pigment;
      uniform vec2 grid;
      varying vec3 n, p, tint;
      varying vec2 st;
      void main() {
        vec3 N = normalize(n);
        if (!gl_FrontFacing) N = -N;
        vec3 base = tint * pigment;
        #ifdef USE_INSTANCING
          float depth = max(max(abs(p.x), abs(p.y)), abs(p.z));
          base *= .26 + .74 * smoothstep(.75, 1., depth);
        #endif
        float light = .68 + .56 * dot(N, normalize(vec3(-.48, .82, .42)));
        float rim = pow(1. - abs(N.z), 3.);
        vec2 coord = st * grid;
        vec2 width = max(fwidth(coord), vec2(.0001));
        vec2 dist = abs(fract(coord - .5) - .5) / width;
        vec2 line = (1. - smoothstep(vec2(.05), vec2(.84), dist)) *
                    (1. - smoothstep(vec2(.12), vec2(.55), width)) * step(vec2(.5), grid);
        float grain = fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233))) * 43758.5453);
        float fiber = sin(140. * (p.x + .4 * p.z - .53 * p.y) + sin(p.y * 22.));
        vec3 paint = base * (light + .09 * (grain - .5) + .025 * fiber);
        paint = mix(paint, vec3(.012, .048, .075), max(.85 * rim, .64 * max(line.x, line.y)));
        gl_FragColor = vec4(paint, alpha);
        #include <colorspace_fragment>
      }`,
  })
}

function mesh(group, geometry, color, ...grid) {
  const object = new Mesh(geometry, ink(color, ...grid))
  group.add(object)
  return object
}

function line(group, points, color, opacity = 1) {
  const geometry = new BufferGeometry().setFromPoints(points)
  group.add(new Line(geometry, new LineBasicMaterial({ color, opacity, transparent: opacity < 1 })))
}

function sample(fn, n = 128) {
  return Array.from({ length: n + 1 }, (_, j) => fn(j / n))
}

function drawSponge(group, { cells, size, layers }, detail) {
  const side = 2 / size
  const cubes = new InstancedMesh(new BoxGeometry(side, side, side), ink(0xffffff, 1, 1), cells.length)
  cubes.material.side = FrontSide
  const matrix = new Matrix4()
  const front = new Color(amber),
    rest = new Color(teal)
  cells.forEach(([x, y, z], j) => {
    cubes.setMatrixAt(j, matrix.makeTranslation(...[x, y, z].map((k) => (k + 0.5) * side - 1)))
    cubes.setColorAt(j, detail && z === layers - 1 ? front : rest)
  })
  group.add(cubes)
}

class Path extends Curve {
  constructor(fn) {
    super()
    this.fn = fn
    this.arcLengthDivisions = 1024
  }
  getPoint(t) {
    return this.fn(t)
  }
}

function drawKnot(group, { path, count, marker }, detail) {
  for (let k = 0; k < count; k++) {
    const curve = new Path((t) => path(t, k))
    mesh(group, new TubeGeometry(curve, 576, 0.112, 32, true), k ? amber : teal, 72, 14)
  }
  if (detail) {
    for (let i = 0; i < 32; i++) {
      line(
        group,
        sample((t) => torus((i * tau) / 32, tau * t)),
        0x376787,
        0.34,
      )
      if (i < 12)
        line(
          group,
          sample((t) => torus(tau * t, (i * tau) / 12)),
          0x376787,
          0.34,
        )
    }
  }
  const dot = mesh(group, new SphereGeometry(0.154, 40, 24), red)
  dot.position.copy(marker)
  return dot
}

function drawSolid(group, { angle, profile }, detail) {
  const points = profile.map(([r, y]) => new Vector2(r, y))
  if (angle > 0) {
    // LatheGeometry başlangıçta +z yönündedir.
    const segments = points.length > 4 ? [points] : points.slice(1).map((p, j) => [points[j], p])
    for (const row of segments) {
      const shell = new LatheGeometry(row, 160, Math.PI / 2 - angle, angle)
      mesh(group, shell, teal, detail ? Math.max(1, Math.round((32 * angle) / tau)) : 0, detail ? 16 : 0)
    }
  }
  if (angle < tau) {
    const face = new Shape(points)
    if (angle > 0) mesh(group, new ShapeGeometry(face), amber, 0, 12)
    const end = mesh(group, new ShapeGeometry(face), 0xf18e55, 0, 12)
    end.rotation.y = -angle
  }
  line(group, [new Vector3(0, -1.23, 0), new Vector3(0, 1.23, 0)], 0x234055)
}

function drawQuadric(group, { surface, curves, h, radius }, detail, i) {
  const sheet = new ParametricGeometry((u, v, out) => out.copy(surface(u, v)), 144, 96)
  mesh(group, sheet, [blue, teal, 0xba92d7][i], i ? 32 : 20, 20)
  if (detail) {
    const plane = new Mesh(
      new PlaneGeometry(2.8, 2.8),
      new ShaderMaterial({
        side: DoubleSide,
        transparent: true,
        depthWrite: false,
        vertexShader: "void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: "void main(){gl_FragColor=vec4(.97,.68,.22,.19);}",
      }),
    )
    plane.rotation.x = -Math.PI / 2
    plane.position.y = h
    group.add(plane)
    line(
      group,
      [
        [1, 1],
        [-1, 1],
        [-1, -1],
        [1, -1],
        [1, 1],
      ].map(([x, z]) => new Vector3(1.4 * x, h, 1.4 * z)),
      0xb45a28,
      0.75,
    )
  }
  if (radius === 0) mesh(group, new SphereGeometry(0.045, 28, 18), red).position.y = h
  else
    for (const curve of curves) {
      mesh(group, new TubeGeometry(new Path(curve), 256, 0.018, 12, i !== 0), red)
    }
  if (i === 1) group.position.y = -0.8
}

const origin = new Vector3()
const axis = new Vector3(0, 1, 0)
const navy = 0x224b66
function dot(group, p, color, r = 0.05) {
  mesh(group, new SphereGeometry(r, 28, 16), color).position.copy(p)
}
function segment(group, a, b, r, color, head = false) {
  const length = a.distanceTo(b)
  if (length < 1e-8) return
  const arrow = head ? Math.min(0.16, length * 0.45) : 0
  const dir = b.clone().sub(a).normalize()
  const shaft = mesh(group, new CylinderGeometry(r, r, length - arrow, 24), color)
  shaft.position.copy(a).addScaledVector(dir, (length - arrow) / 2)
  shaft.quaternion.setFromUnitVectors(axis, dir)
  if (head) {
    const tip = mesh(group, new ConeGeometry(2.6 * r, arrow, 28), color)
    tip.position.copy(b).addScaledVector(dir, -arrow / 2)
    tip.quaternion.copy(shaft.quaternion)
  }
}
function pathTube(group, path, r, color, closed = false) {
  mesh(group, new TubeGeometry(new Path(path), 384, r, 20, closed), color, 48, 10)
}
function face(group, points, color, opacity = 1) {
  const geometry = new BufferGeometry().setFromPoints(points)
  geometry.setIndex([0, 1, 2, 0, 2, 3])
  geometry.computeVertexNormals()
  const material =
    opacity === 1
      ? ink(color)
      : new MeshBasicMaterial({ color, side: DoubleSide, transparent: true, opacity, depthWrite: false })
  group.add(new Mesh(geometry, material))
  line(group, [...points, points[0]], navy)
}
function instances(group, geo, centers, color) {
  const shapes = new InstancedMesh(geo, ink(0xffffff), centers.length)
  const matrix = new Matrix4()
  centers.forEach((p, j) => {
    shapes.setMatrixAt(j, matrix.makeTranslation(p.x, p.y, p.z))
    shapes.setColorAt(j, new Color(color(j)))
  })
  group.add(shapes)
}
function drawTetra(group, { pieces, size }, detail) {
  const colors = [amber, blue, teal, 0xe88278]
  instances(
    group,
    new TetrahedronGeometry(size),
    pieces.map((p) => p.center),
    (j) => (detail ? colors[pieces[j].corner] : blue),
  )
}
function drawHelix(group, { height, path }, detail) {
  const cage = new Group()
  group.add(cage)
  cage.scale.setScalar(Math.min(1, 2.2 / height))
  pathTube(cage, path, 0.065, teal)
  for (const t of [0, 1]) dot(cage, path(t), red, 0.082)
  if (detail) {
    for (let j = 0; j < 16; j++) {
      const p = new Vector3(Math.cos((tau * j) / 16), -height / 2, Math.sin((tau * j) / 16))
      line(cage, [p, p.clone().setY(height / 2)], navy, 0.3)
    }
    for (let j = 0; j <= 6; j++)
      line(
        cage,
        sample((t) => new Vector3(Math.cos(tau * t), height * (j / 6 - 0.5), Math.sin(tau * t))),
        navy,
        0.35,
      )
  }
}
function drawLissajous(group, { path }, detail) {
  pathTube(group, path, 0.045, blue, true)
  dot(group, path(0), red, 0.075)
  if (detail) {
    line(
      group,
      sample((t) => path(t).setZ(-1.12), 512),
      0xd85919,
    )
    line(
      group,
      [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
        [-1, -1],
      ].map(([x, y]) => new Vector3(x, y, -1.12)),
      navy,
      0.4,
    )
  }
}
function drawBezier(group, { rows, path }, detail) {
  pathTube(group, path, 0.039, teal)
  rows.forEach((row, j) => {
    if (j && !detail && row.length > 1) return
    const color = row.length === 1 ? red : [navy, amber, blue, 0xb255a3][j]
    row.forEach((p, k) => {
      dot(group, p, color, row.length === 1 ? 0.083 : 0.055)
      if (k) segment(group, row[k - 1], p, 0.011, color)
    })
  })
}
function ring(sides, r, y, shift = 0) {
  return sample((t) => new Vector3(r * Math.sin(tau * t) + shift, y, r * Math.cos(tau * t)), sides)
}
function drawPrism(group, { sides, height, scale = 1 }, detail) {
  const pyramid = scale < 1
  const base = pyramid ? -1 : -height / 2
  const lower = ring(sides, 1, base),
    upper = ring(sides, scale, base + height)
  const geometry = new CylinderGeometry(scale, 1, height, sides).toNonIndexed()
  const body = mesh(group, geometry, teal, sides, 12)
  body.geometry.computeVertexNormals()
  body.position.y = base + height / 2
  line(group, lower, navy)
  line(group, upper, navy)
  for (let j = 0; j < sides; j++) {
    line(group, [lower[j], upper[j]], navy)
    if (detail && pyramid) line(group, [upper[j], axis], navy, 0.7)
    if (detail && !pyramid) segment(group, new Vector3(0, height / 2, 0), upper[j], 0.012, red)
  }
  if (pyramid && scale > 0) {
    const cap = mesh(group, new CircleGeometry(scale, sides, -Math.PI / 2), amber)
    cap.position.y = base + height + 0.0001
    cap.rotation.x = -Math.PI / 2
  }
}
function drawCavalieri(group, { sides, shift }, detail) {
  for (const sign of [-1, 1]) {
    const dx = sign === 1 ? shift : 0,
      x = 1.04 * sign - shift / 2
    const geometry = new CylinderGeometry(0.7, 0.7, 2, sides, 1, false)
    geometry.applyMatrix4(new Matrix4().makeShear(0, 0, dx / 2, 0, 0, 0))
    const body = mesh(group, geometry, sign === 1 ? teal : blue, sides > 6 ? 24 : sides, 12)
    body.position.x = x + dx / 2
    body.material.transparent = detail
    body.material.uniforms.alpha.value = detail ? 0.42 : 1
    body.material.depthWrite = !detail
    for (const t of [0, 0.5, 1]) {
      if (t === 0.5 && !detail) continue
      const points = ring(sides, 0.7, 2 * t - 1, x + dx * t)
      line(group, points, t === 0.5 ? red : navy)
      if (t === 0.5) {
        const disk = mesh(group, new CircleGeometry(0.7, sides, Math.PI / 2), amber)
        disk.rotation.x = -Math.PI / 2
        disk.position.x = x + dx * t
      }
    }
  }
}
function drawTriangle(group, { surface }, detail, i) {
  mesh(group, new SphereGeometry(0.998, 128, 80), blue, detail ? 24 : 0, detail ? 12 : 0)
  const patch = new ParametricGeometry((u, v, out) => out.copy(surface(u, v)), 96, 64)
  mesh(group, patch, amber, 10, 10)
  for (const fn of [(t) => surface(0, t), (t) => surface(1, t), (t) => surface(t, 0)])
    pathTube(group, fn, 0.012, navy)
  for (const p of [surface(0, 0), surface(1, 0), surface(0.5, 1)]) dot(group, p, red, 0.035)
  if (i) group.rotation.x = -0.66
}
function drawNet(group, { faces, hinges }, detail) {
  const colors = [amber, teal, blue, 0xe88f81, 0xa992db, 0x94c687]
  faces.forEach(({ corners }, j) => face(group, corners, colors[j]))
  if (detail) {
    for (const [a, b] of hinges) segment(group, a, b, 0.018, navy)
  }
  const bounds = new Box3().setFromObject(group)
  const size = bounds.getSize(new Vector3())
  const scale = 3.85 / Math.max(size.x, size.y, size.z)
  group.scale.setScalar(Math.min(scale, 2.75))
  group.position.copy(bounds.getCenter(new Vector3())).multiplyScalar(-group.scale.x)
}
function drawVectors(group, { a, b, result, offset }, detail, i) {
  const sum = a.clone().add(b)
  if (detail && Math.abs(b.z) > 1e-8) face(group, [origin, a, sum, b], teal, 0.23)
  segment(group, origin, a, 0.032, blue, true)
  segment(group, origin, b, 0.032, teal, true)
  const start = i === 1 ? b : origin
  const end = start.clone().add(result)
  const tail = start.clone().add(offset)
  const tip = end.clone().add(offset)
  if (offset.y) {
    line(group, [start, tail], navy)
    line(group, [end, tip], navy)
  }
  segment(group, tail, tip, 0.03, 0xe86522, true)
  dot(group, origin, navy)
  const box = new Box3().setFromObject(group)
  group.position.copy(box.getCenter(new Vector3())).negate()
}
function drawDeterminant(group, { a, b, c }, detail) {
  const base = [origin, a, a.clone().add(b), b],
    top = base.map((p) => p.clone().add(c))
  face(group, base, blue, 0.68)
  if (c.y !== 0) {
    face(group, top, amber, 0.7)
    for (let j = 0; j < 4; j++) {
      const k = (j + 1) % 4
      face(group, [base[j], base[k], top[k], top[j]], teal, 0.35)
    }
  } else line(group, [...top, top[0]], red)
  if (detail) {
    const foot = c.clone().setY(0)
    segment(group, foot, c, 0.016, red)
    dot(group, foot, red, 0.03)
  }
  segment(group, origin, c, 0.021, 0xcd6028, true)
  group.position.copy(top[2]).multiplyScalar(-0.5)
}
function drawDice(group, { outcomes }, detail) {
  for (const { a, b, hit } of outcomes) {
    const h = (a + b) / 2
    const cube = mesh(group, new BoxGeometry(0.9, h, 0.9), detail && hit ? amber : blue, 1, 1)
    cube.position.set(a - 3.5, h / 2 - 2, 3.5 - b)
    for (let k = 1; k < a + b; k++) {
      const y = k / 2 - 2
      line(
        group,
        [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1],
          [0, 0],
        ].map(([x, z]) => new Vector3(a - 3.95 + 0.9 * x, y, 3.05 - b + 0.9 * z)),
        navy,
        0.5,
      )
    }
  }
}
function drawRiemann(group, { bars }, detail) {
  const n = bars.length
  bars.forEach((h, j) => {
    if (!h) return
    const bar = mesh(group, new BoxGeometry(1 / n, h, 1), j % 2 ? blue : teal, 1, 1)
    bar.position.set((j + 0.5) / n - 0.5, h / 2 - 0.5, 0)
  })
  line(group, [new Vector3(-0.5, -0.5, 0.5), new Vector3(0.5, -0.5, 0.5)], navy)
  if (detail)
    for (const z of [-0.5, 0.5]) pathTube(group, (t) => new Vector3(t - 0.5, t * t - 0.5, z), 0.008, red)
}
function drawMinimal(group, { surface }, detail) {
  mesh(
    group,
    new ParametricGeometry((s, t, out) => out.copy(surface(s, t)), 160, 80),
    teal,
    detail ? 32 : 0,
    detail ? 18 : 0,
  )
  pathTube(group, (t) => surface(t, 0.5), 0.027, 0xe9681d)
  for (const t of [0, 1]) dot(group, surface(t, 0.5), red, 0.055)
  // En uzak köşeyi kullanarak bükülme boyunca yüzeyin tamamını kadrajda tut.
  group.scale.setScalar(1.42 / surface(1, 1).length())
}
function drawPacking(group, { centers }, detail) {
  mesh(group, new SphereGeometry(1, 64, 40), amber, 20, 10)
  for (const p of centers) {
    const ball = mesh(group, new SphereGeometry(1, 48, 28), blue, 16, 8)
    ball.position.copy(p)
    if (detail) {
      ball.material.transparent = true
      ball.material.uniforms.alpha.value = 0.35
      ball.material.depthWrite = false
      segment(group, origin, p, 0.025, navy)
      dot(group, p, navy, 0.07)
    }
  }
}
function drawGolden(group, { points }, detail) {
  if (detail) mesh(group, new SphereGeometry(0.995, 96, 64), 0xf8e6bd, 16, 10)
  instances(group, new SphereGeometry(0.64 / Math.sqrt(points.length), 24, 16), points, (j) =>
    new Color(teal).lerp(new Color(navy), j / points.length),
  )
}

export const drawings = {
  "sierpinski-dortyuzlusu": [drawTetra, 1.21],
  helis: [drawHelix, 1.55],
  "lissajous-egrileri": [drawLissajous, 1.85],
  "bezier-egrisi": [drawBezier, 1.95],
  "dik-prizmalar": [drawPrism, 1.62],
  "kesik-piramit": [drawPrism, 1.56],
  "cavalieri-ilkesi": [drawCavalieri, 2.65],
  "kuresel-ucgen": [drawTriangle, 1.16],
  "kup-acinimlari": [drawNet, 2.8],
  "uzayda-vektorler": [drawVectors, 1.31],
  determinant: [drawDeterminant, 1.35],
  "iki-zar": [drawDice, 5.98],
  "riemann-toplami": [drawRiemann, 0.92],
  "minimal-yuzeyler": [drawMinimal, 1.55],
  "kure-paketleme": [drawPacking, 4.27],
  "altin-aci": [drawGolden, 1.22],
  "menger-sungeri": [drawSponge, 1.78],
  "torus-dugumleri": [drawKnot, 1.74],
  "donel-cisimler": [drawSolid, 1.56],
  "ikinci-derece-yuzeyler": [drawQuadric, 2.22],
}

function dispose(group) {
  group.traverse((object) => {
    if (object.isInstancedMesh) object.dispose()
    object.geometry?.dispose()
    object.material?.dispose()
  })
  group.clear()
  group.position.set(0, 0, 0)
  group.rotation.set(0, 0, 0)
  group.scale.setScalar(1)
}

export function spatialRenderer(canvas, slug) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  const scene = new Scene(),
    camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 20)
  camera.position.z = 6
  const pivot = new Group(),
    group = new Group()
  scene.add(pivot)
  pivot.add(group)
  const [build, extent] = drawings[slug]
  let previous, dot
  return (state) => {
    const { choice, detail, data, rotation, zoom } = state
    if (
      !previous ||
      previous.choice !== choice ||
      previous.detail !== detail ||
      (!dot && previous.data !== data)
    ) {
      dispose(group)
      dot = build(group, data, detail, choice)
      previous = { choice, detail, data }
    }
    if (dot) dot.position.copy(data.marker)
    const { width, height } = canvas
    if (!width || !height) return
    const scale = extent / (zoom * Math.min(width, height))
    camera.right = width * scale
    camera.left = -camera.right
    camera.top = height * scale
    camera.bottom = -camera.top
    camera.updateProjectionMatrix()
    pivot.quaternion.copy(rotation)
    renderer.setViewport(0, 0, width, height)
    renderer.render(scene, camera)
  }
}
