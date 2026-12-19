import * as T from "three"
import { finishes } from "../../atlas/surfaces.js"

// Saydam yüzeyler aynı tarama programını ve kâğıt dokularını kullanır.
// İçerideki katı cisimler önce, çözelti ve cam en son çizilir.
const films = new WeakMap()
export function finish(mesh, name, alpha = 1) {
  mesh.userData.surface = finishes.indexOf(name)
  if (alpha === 1) return mesh
  const base = mesh.material
  if (!films.has(base)) {
    const film = base.isShaderMaterial
      ? new T.ShaderMaterial({
          vertexShader: base.vertexShader,
          fragmentShader: base.fragmentShader,
          uniforms: base.uniforms,
        })
      : base.clone()
    film.transparent = true
    film.side = T.DoubleSide
    film.depthWrite = false
    films.set(base, film)
  }
  mesh.material = films.get(base)
  mesh.renderOrder = name === "glass" ? 3 : 2
  mesh.userData.alpha = alpha
  return mesh
}

// Kabın kesitini eksen etrafında döndür. Noktalar [yarıçap, yükseklik].
export function lathe(c, id, profile, color, parent, kind = "glass", alpha = 0.1) {
  const geo = new T.LatheGeometry(
    profile.map(([r, y]) => new T.Vector2(r, y)),
    80,
  )
  return finish(c.mesh(id, geo, color, parent), kind, alpha)
}

// Küçük yazıları ayrı HTML etiketleri yerine doğrudan modele yerleştir.
const stamps = new Map()
export function stamp(c, id, text, position, height, parent, color = "#253348", rot = [0, 0, 0]) {
  if (typeof document === "undefined") return
  const key = color + text
  if (!stamps.has(key)) {
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    canvas.height = 128
    const font = 'bold 90px "Geist Variable", sans-serif'
    ctx.font = font
    canvas.width = Math.ceil(ctx.measureText(text).width) + 16
    ctx.font = font
    ctx.fillStyle = color
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(text, canvas.width / 2, 67)
    const map = new T.CanvasTexture(canvas)
    map.anisotropy = 4
    stamps.set(key, new T.MeshBasicMaterial({ map, alphaTest: 0.4 }))
  }
  const mat = stamps.get(key)
  const m = c.mesh(id, new T.PlaneGeometry((height * mat.map.image.width) / 128, height), 0xffffff, parent)
  m.material = mat
  m.onBeforeRender = () => {}
  m.userData.decorative = true
  m.position.set(...position)
  m.rotation.set(...rot)
}
