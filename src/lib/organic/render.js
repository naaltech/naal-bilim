// Atlastaki boya ve kalem dokusuyla, tek çizim çağrısında çok sayıda atom ve bağ çizer.
import * as T from "three"
import { paperUniforms } from "../atlas/ink"
import { paintedPass, finish } from "../atlas/finish"
import { cloudGeometry } from "./cloud.js"

const FOV = 28,
  UP = new T.Vector3(0, 1, 0),
  FRONT = new T.Vector3(0, 0, 1)
const raw = (hex, target = new T.Color()) =>
  target.setRGB(((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255)

const vertexShader = `
  uniform float grain;
  varying vec3 p,n,localN,along,tone;
  varying float fade;
  #ifdef FADE
    attribute float opacity;
  #endif
  void main(){
    mat4 place=mat4(1.);
    #ifdef USE_INSTANCING
      place=instanceMatrix;
    #endif
    vec3 size=vec3(length(place[0].xyz),length(place[1].xyz),length(place[2].xyz));
    vec3 seed=vec3(0.);
    #ifdef USE_INSTANCING
      seed=vec3(float(gl_InstanceID)*7.3,float(gl_InstanceID)*3.1,0.);
    #endif
    p=position*size*grain+seed;
    along=p.yxz;
    localN=normal;
    n=normalMatrix*mat3(place)*(normal/(size*size));
    tone=vec3(1.);
    #ifdef USE_INSTANCING_COLOR
      tone=instanceColor;
    #endif
    #ifdef USE_COLOR
      tone=color;
    #endif
    fade=1.;
    #ifdef FADE
      fade=opacity;
    #endif
    gl_Position=projectionMatrix*modelViewMatrix*place*vec4(position,1.);
  }`
const fragmentShader = `
  varying vec3 p,n,localN,along,tone;
  varying float fade;
  uniform vec3 pigment;
  uniform float alpha;
  uniform sampler2D paper;
  ${finish}
  void main(){
    vec3 N=normalize(n);
    if(N.z<0.)N=-N;
    float light=clamp(.46+.54*dot(N,normalize(vec3(-.48,.68,.88))),0.,1.);
    vec3 c=surfaceColor(tone*pigment,SURFACE,p,normalize(localN),along,N,light);
    float opacity=alpha*fade;
    #ifdef CLEAR
      float rim=pow(1.-N.z,2.);
      opacity=mix(opacity,min(1.,opacity*2.4),.85*rim);
      c=mix(c,tone*pigment,.35);
    #else
      c*=1.-vec3(.42,.58,.61)*(1.-smoothstep(.04,.31,N.z));
    #endif
    gl_FragColor=vec4(c,opacity);
  }`

// Orbital lobunun yüzeyi: s payı küreyi, p payı iki lobu büyütür.
function lobeGeometry() {
  const rows = 44,
    columns = 30,
    count = (rows + 1) * (columns + 1),
    index = []
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < columns; j++) {
      const a = i * (columns + 1) + j,
        b = a + columns + 1
      index.push(a, a + 1, b, b, a + 1, b + 1)
    }
  const g = new T.BufferGeometry()
  for (const name of ["position", "color", "normal"])
    g.setAttribute(name, new T.BufferAttribute(new Float32Array(3 * count), 3))
  g.setIndex(index)
  return g
}
function shapeLobe(g, { s, w, color, tail }) {
  const key = [s.toFixed(3), w.toFixed(3), color, tail].join()
  if (g.userData.key === key) return
  g.userData.key = key
  const p = g.attributes.position.array,
    c = g.attributes.color.array,
    main = raw(color),
    back = raw(tail),
    cross = s * w
  let k = 0
  for (let i = 0; i <= 44; i++) {
    const t = (Math.PI * i) / 44,
      cos = Math.cos(t),
      sin = Math.sin(t),
      f = s + w * cos * 1.25,
      r = Math.max(0.02, (f * f * (0.82 + 0.3 * w)) / (1 + 2.1 * cross)),
      slim = 1 - 0.75 * cross,
      ink = f >= 0 ? main : back
    for (let j = 0; j <= 30; j++, k += 3) {
      const a = (2 * Math.PI * j) / 30
      p[k] = slim * r * sin * Math.cos(a)
      p[k + 1] = r * cos
      p[k + 2] = slim * r * sin * Math.sin(a)
      c[k] = ink.r
      c[k + 1] = ink.g
      c[k + 2] = ink.b
    }
  }
  g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true
  g.computeVertexNormals()
}

const DOTS = 1500
const noise = Array.from({ length: DOTS * 4 }, (_, i) => {
  const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453
  return x - Math.floor(x)
})
// Noktalar açıya göre |ψ|² ile orantılı dağılır.
function shapeDots(g, { s, w, color, tail }) {
  const key = [s.toFixed(2), w.toFixed(2), color, tail].join()
  if (g.userData.key === key) return
  g.userData.key = key
  const p = g.attributes.position.array,
    c = g.attributes.color.array,
    a = w * Math.sqrt(3),
    total = (x) => s * s * x + s * a * x * x + (a * a * x ** 3) / 3,
    main = raw(color),
    back = raw(tail)
  for (let i = 0; i < DOTS; i++) {
    const goal = T.MathUtils.lerp(total(-1), total(1), noise[4 * i])
    let low = -1,
      high = 1
    for (let k = 0; k < 14; k++) {
      const middle = (low + high) / 2
      if (total(middle) < goal) low = middle
      else high = middle
    }
    const x = (low + high) / 2,
      side = Math.sqrt(1 - x * x),
      angle = 2 * Math.PI * noise[4 * i + 1],
      r =
        (0.28 -
          Math.log(Math.max(1e-4, noise[4 * i + 2] * noise[4 * i + 3])) * 0.26 +
          0.35 * noise[(4 * i + 7) % noise.length]) *
        (0.8 + 0.5 * Math.abs(x) * w),
      ink = s + a * x >= 0 ? main : back
    p.set([r * side * Math.cos(angle), r * x, r * side * Math.sin(angle)], 3 * i)
    c.set([ink.r * 0.82, ink.g * 0.82, ink.b * 0.82], 3 * i)
  }
  g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true
}

function dropGeometry() {
  const g = new T.SphereGeometry(1, 28, 20),
    p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const t = (p.getY(i) + 1) / 2,
      r = 0.45 * t ** 0.75
    p.setXYZ(i, p.getX(i) * r, t, p.getZ(i) * r)
  }
  g.computeVertexNormals()
  return g
}

export function createRenderer(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, powerPreference: "high-performance" })
  renderer.setClearColor(0, 0)
  const shared = {
    ...paperUniforms(),
    pigment: { value: new T.Color(1, 1, 1) },
    alpha: { value: 1 },
    grain: { value: 9 },
  }
  const pass = paintedPass(renderer, shared, null, null)
  const scene = new T.Scene(),
    empty = new T.Scene(),
    camera = new T.PerspectiveCamera(FOV, 1, 0.1, 400)
  const paint = (surface, options = {}, defines = {}) =>
    new T.ShaderMaterial({
      uniforms: { ...shared, pigment: { value: new T.Color(1, 1, 1) }, alpha: { value: 1 } },
      vertexShader,
      fragmentShader,
      defines: { SURFACE: surface, ...defines },
      ...options,
    })
  const glass = (options = {}) =>
    paint("ORBITAL", { transparent: true, depthWrite: false, ...options }, { CLEAR: 1 })
  const instanced = (geometry, material, count) => {
    const mesh = new T.InstancedMesh(geometry, material, count)
    mesh.frustumCulled = false
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.setColorAt(0, new T.Color())
    scene.add(mesh)
    return mesh
  }
  const atoms = instanced(new T.SphereGeometry(1, 36, 24), paint("ATOMIC"), 420),
    rods = instanced(new T.CylinderGeometry(1, 1, 1, 18, 1, true), paint("ENAMEL"), 1100)
  const haloShape = new T.SphereGeometry(1, 28, 20)
  const strength = new T.InstancedBufferAttribute(new Float32Array(200), 1).setUsage(T.DynamicDrawUsage)
  haloShape.setAttribute("opacity", strength)
  const halos = instanced(
    haloShape,
    paint("MOLECULE", { transparent: true, depthWrite: false }, { CLEAR: 1, FADE: 1 }),
    200,
  )
  halos.renderOrder = 3

  const flat = new T.BufferGeometry()
  const kinds = {
    pi: () => new T.Mesh(new T.SphereGeometry(1, 30, 20), glass()),
    torus: () => new T.Mesh(new T.TorusGeometry(1, 0.23, 18, 60), glass()),
    lone: () => new T.Mesh(dropGeometry(), glass()),
    ring: () => new T.Mesh(new T.TorusGeometry(1, 0.045, 12, 56), paint("ENAMEL")),
    orbital: () => new T.Mesh(lobeGeometry(), glass({ vertexColors: true })),
    cloud: () => new T.Mesh(flat, glass({ vertexColors: true, depthWrite: true })),
    mirror: () =>
      new T.Mesh(
        new T.PlaneGeometry(1, 1),
        new T.MeshBasicMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false }),
      ),
    dots: () => {
      const g = new T.BufferGeometry()
      for (const name of ["position", "color"])
        g.setAttribute(name, new T.BufferAttribute(new Float32Array(3 * DOTS), 3))
      return new T.Points(
        g,
        new T.PointsMaterial({
          size: 0.075,
          vertexColors: true,
          transparent: true,
          depthWrite: false,
          toneMapped: false,
        }),
      )
    },
  }
  const pool = {},
    used = {}
  function take(kind) {
    const list = (pool[kind] ||= []),
      i = (used[kind] = (used[kind] || 0) + 1) - 1
    if (!list[i]) {
      list[i] = kinds[kind]()
      list[i].frustumCulled = false
      list[i].renderOrder = kind === "cloud" ? 4 : kind === "ring" ? 0 : 2
      scene.add(list[i])
    }
    list[i].visible = true
    return list[i]
  }

  let cloud = null
  function clouds(model, coarse, rotation) {
    // Bir bağ döndürüldüğünde bulut molekülün yeni biçiminden hesaplanır.
    const key = [coarse, model.turned].join()
    if (cloud?.model !== model.members || cloud.key !== key) {
      cloud?.parts.forEach((g) => g.dispose())
      const parts = model.members.map((m) =>
        cloudGeometry(model.turned ? { ...m, xyz: model.local.flatMap((p) => p.toArray()) } : m, coarse),
      )
      cloud = { model: model.members, key, parts }
    }
    cloud.parts.forEach((g, i) => {
      const mesh = take("cloud"),
        mirrored = model.items[i].mirror
      mesh.geometry = g
      mesh.position.copy(model.offsets[i])
      mesh.scale.x = mirrored ? -1 : 1
      mesh.quaternion.copy(rotation)
      if (mirrored) mesh.quaternion.set(rotation.x, -rotation.y, -rotation.z, rotation.w)
      mesh.material.uniforms.alpha.value = 0.56
    })
  }

  const matrix = new T.Matrix4(),
    turn = new T.Quaternion(),
    middle = new T.Vector3(),
    span = new T.Vector3(),
    scale = new T.Vector3(),
    tint = new T.Color()
  let width = 1,
    height = 1

  return {
    canvas,
    camera,
    resize(w, h, ratio) {
      width = w
      height = h
      renderer.setPixelRatio(ratio)
      renderer.setSize(w, h, false)
    },
    // Modelin yarıçapını görüş alanına sığdırır. Yakın ve uzak sınırlar, kontur çiziminin duyarlılığını sabit tutar.
    frame(radius, group, extent) {
      const aspect = width / height,
        half = (FOV * Math.PI) / 360,
        angle = aspect < 1 ? Math.atan(Math.tan(half) * aspect) : half
      const wide = radius / (Math.tan(half) * aspect),
        d = group
          ? Math.max(wide, (group.rows * group.cell * (group.rows > 1 ? 1.12 : 0.98)) / Math.tan(half)) +
            group.cell * 0.3
          : (radius / Math.sin(angle)) * 0.94
      camera.aspect = aspect
      camera.position.set(0, radius * 0.1, d)
      camera.lookAt(0, group ? -radius * 0.05 : -radius * 0.03, 0)
      camera.near = Math.max(d * 0.08, d - extent - 1)
      camera.far = d + extent + 1
      camera.updateProjectionMatrix()
      camera.updateMatrixWorld()
    },
    // Metin katmanının kullandığı ekran konumu ve boyu
    project(point) {
      const v = middle.copy(point).project(camera)
      return [((v.x + 1) / 2) * width, ((1 - v.y) / 2) * height, v.z]
    },
    pixels: (point, r) => (r * height) / (2 * camera.position.distanceTo(point) * Math.tan((FOV * Math.PI) / 360)),
    draw(list, rotation, coarse) {
      for (const kind in pool) pool[kind].forEach((mesh) => (mesh.visible = false))
      for (const kind in used) used[kind] = 0
      list.atoms.slice(0, 420).forEach((a, i) => {
        atoms.setMatrixAt(i, matrix.compose(a.p, a.q, scale.setScalar(a.r)))
        atoms.setColorAt(i, raw(a.color, tint))
      })
      atoms.count = Math.min(420, list.atoms.length)
      let n = 0
      for (const { a, b, r, color } of list.rods) {
        const length = span.copy(b).sub(a).length()
        if (length < 1e-4 || n >= 1100) continue
        turn.setFromUnitVectors(UP, span.multiplyScalar(1 / length))
        middle.copy(a).add(b).multiplyScalar(0.5)
        rods.setMatrixAt(n, matrix.compose(middle, turn, scale.set(r, length, r)))
        rods.setColorAt(n++, raw(color, tint))
      }
      rods.count = n
      halos.count = Math.min(200, list.halos.length)
      turn.identity()
      list.halos.slice(0, 200).forEach((h, i) => {
        halos.setMatrixAt(i, matrix.compose(h.p, turn, scale.setScalar(h.r)))
        halos.setColorAt(i, raw(h.color, tint))
        strength.setX(i, h.alpha)
      })
      strength.needsUpdate = true
      for (const mesh of [atoms, rods, halos])
        mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true
      if (list.cloud) clouds(list.model, coarse, rotation)
      for (const s of list.shapes) {
        const mesh = take(s.kind)
        mesh.position.copy(s.p)
        mesh.scale.set(...s.size)
        if (s.kind === "mirror") {
          mesh.rotation.y = Math.PI / 2.35
          mesh.material.color.setRGB(0.66, 0.8, 0.88)
          mesh.material.opacity = s.alpha
          continue
        }
        mesh.quaternion.setFromUnitVectors(s.kind === "ring" || s.kind === "torus" ? FRONT : UP, s.d)
        if (s.kind === "orbital") shapeLobe(mesh.geometry, s)
        if (s.kind === "dots") {
          shapeDots(mesh.geometry, s)
          mesh.material.opacity = Math.min(1, s.alpha * 1.6)
          continue
        }
        if (s.kind !== "orbital") raw(s.color, mesh.material.uniforms.pigment.value)
        mesh.material.uniforms.alpha.value = s.alpha ?? 1
      }
      pass.render(scene, camera, empty, 0)
    },
  }
}
