import { orbit } from "./model.js"

// Mandelbrot kümesini ekran kartında çizer. 32 bitlik sayılar 10⁵ kat
// yakınlıktan sonra komşu pikselleri ayıramaz. Bu yüzden pertürbasyon
// yöntemi kullanılır: görünümün merkezindeki noktanın yörüngesi (Zₙ)
// işlemcide 64 bitle bir kez hesaplanır, her piksel yalnızca bu yörüngeden
// farkını izler: δₙ₊₁ = 2Zₙδₙ + δₙ² + δc. Fark yörüngeyi geçince
// (|Zₙ + δₙ| < |δₙ|) yörüngenin başına dönülür; böylece referans noktanın
// erken kaçması ya da hassasiyet kaybı görüntüyü bozmaz.
const vertex = `#version 300 es
in vec2 corner;
out vec2 uv;
void main() {
  uv = corner * 0.5 + 0.5;
  gl_Position = vec4(corner, 0.0, 1.0);
}`

const fractal = `#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D orbit;
uniform int count;
uniform int limit;
uniform vec2 middle;
uniform float step;
uniform vec3 palette[8];
out vec4 color;
vec4 point(int n) {
  return texelFetch(orbit, ivec2(n & 1023, n >> 10), 0);
}
void main() {
  vec2 dc = (gl_FragCoord.xy - middle) * step;
  vec2 d = vec2(0.0);
  vec4 z0 = vec4(0.0);
  int m = 0;
  float a = -1.0;
  for (int i = 0; i < limit; i++) {
    d = vec2(2.0 * (z0.x * d.x - z0.y * d.y) + d.x * d.x - d.y * d.y,
             2.0 * (z0.x * d.y + z0.y * d.x) + 2.0 * d.x * d.y) + dc;
    m++;
    z0 = point(m);
    vec2 z = (z0.xy + d) + z0.zw;
    float r = dot(z, z);
    if (r > 65536.0) {
      a = max(0.0, float(i + 1) - log2(log2(r) * 0.5));
      break;
    }
    if (r < dot(d, d) || m >= count - 1) {
      d = z;
      m = 0;
      z0 = vec4(0.0);
    }
  }
  if (a < 0.0) {
    color = vec4(18.0, 39.0, 57.0, 255.0) / 255.0;
    return;
  }
  // model.js hue() ile aynı palet konumu.
  float h = a < 64.0 ? 1.48 * log2(1.0 + a) : 1.48 * (log2(65.0) + (a - 64.0) / (65.0 * 0.6931472));
  float t = mod(h, 8.0);
  int k = int(t);
  vec3 c = mix(palette[k], palette[(k + 1) & 7], t - float(k));
  color = vec4(c / 255.0, 1.0);
}`

const copy = `#version 300 es
precision mediump float;
uniform sampler2D image;
in vec2 uv;
out vec4 color;
void main() {
  color = texture(image, uv);
}`

function program(gl, source) {
  const p = gl.createProgram()
  for (const [type, text] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, source],
  ]) {
    const s = gl.createShader(type)
    gl.shaderSource(s, text)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "")
    gl.attachShader(p, s)
  }
  gl.bindAttribLocation(p, 0, "corner")
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "")
  return p
}

// Tuvalin üstüne ikinci bir tuval koyar. Çizim ana iş parçacığını bekletmez:
// etkileşim sırasında düşük çözünürlüklü bir kare, sonra her karede bir şerit
// netleşir. Şerit boyu kare süresine göre büyür ya da küçülür.
export function glPainter(host, colors, redraw, restore) {
  const layer = document.createElement("canvas")
  const gl = layer.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  })
  if (!gl) return null
  const high = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)
  if (!high || high.precision < 23) return null
  let main, blit
  try {
    main = program(gl, fractal)
    blit = program(gl, copy)
  } catch {
    return null
  }
  layer.setAttribute("aria-hidden", "true")
  Object.assign(layer.style, { position: "absolute", pointerEvents: "none", left: "0", top: "0" })
  // Katman, notlar değişip sayfa kaysa da tuvalle aynı yerde kalır.
  host.parentElement.style.position = "relative"
  host.style.position = "relative"
  host.before(layer)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  const texture = (filter) => {
    const t = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, t)
    for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, p, filter)
    for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE)
    return t
  }
  const points = texture(gl.NEAREST)
  const small = texture(gl.LINEAR)
  const target = gl.createFramebuffer()
  const where = (p, name) => gl.getUniformLocation(p, name)
  gl.useProgram(main)
  gl.uniform1i(where(main, "orbit"), 0)
  gl.uniform3fv(where(main, "palette"), colors.flat())
  gl.useProgram(blit)
  gl.uniform1i(where(blit, "image"), 1)
  let lost = false
  layer.addEventListener("webglcontextlost", (e) => {
    e.preventDefault()
    lost = true
    redraw()
  })
  // Bağlam geri gelince yeni bir katmanla ekran kartına dönülür.
  layer.addEventListener("webglcontextrestored", () => {
    layer.remove()
    restore()
  })

  let view = "",
    row = 0,
    column = 0,
    budget = 3e7,
    ceilingBudget = 2e9,
    last = 0,
    chained = false,
    smallSize = [0, 0],
    traced = "",
    count = 1
  // Her kare için yaklaşık hesap bütçesi (piksel × adım).
  // Yalnız art arda gelen karelerin arası ölçülür (şeritler ya da sürükleme);
  // bekleme ve kullanıcının durakladığı anlar bütçeyi etkilemez.
  function tune(now) {
    const gap = now - last
    last = now
    if (!chained || document.hidden || gap > 400) return
    // Bütçe yavaş yükselir ve son yavaşladığı değerin iki katını geçmez.
    if (gap < 24) budget = Math.min(budget * 1.2, ceilingBudget)
    else if (gap > 40) {
      ceilingBudget = Math.max(2e6, budget * 2)
      budget = Math.max(budget / 1.6, 1e6)
    }
  }
  function shade(width, height, s, look) {
    gl.useProgram(main)
    gl.uniform1i(where(main, "count"), count)
    gl.uniform1i(where(main, "limit"), look.limit)
    gl.uniform2f(where(main, "middle"), width / 2, height / 2)
    gl.uniform1f(where(main, "step"), 3.8 / width / s.zoom)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }

  return {
    get lost() {
      return lost
    },
    // Görünümü çizer; netleşecek şerit kaldıysa true döner.
    draw(s, look, frame, quick) {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      const width = Math.max(2, Math.min(1080, Math.round(frame.width * ratio)))
      const height = Math.max(2, Math.round((width * 448) / 720))
      Object.assign(layer.style, {
        left: frame.left + "px",
        top: frame.top + "px",
        width: frame.width + "px",
        height: frame.height + "px",
      })
      if (layer.width !== width || layer.height !== height) {
        layer.width = width
        layer.height = height
        view = ""
      }
      const key = [s.x, s.y, s.zoom, look.limit, width].join("/")
      const now = performance.now()
      tune(now)
      if (key !== view) {
        const trace = [s.x, s.y, look.limit].join("/")
        if (trace !== traced) {
          const reference = orbit(s.x, s.y, look.limit),
            data = reference.data
          count = reference.count
          gl.activeTexture(gl.TEXTURE0)
          gl.bindTexture(gl.TEXTURE_2D, points)
          const rows = Math.ceil(count / 1024)
          const padded = new Float32Array(1024 * rows * 4)
          padded.set(data.subarray(0, count * 4))
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 1024, rows, 0, gl.RGBA, gl.FLOAT, padded)
          traced = trace
        }
        // Önce kaba bir kare: bütçeye sığacak kadar küçük çözünürlük.
        const factor = Math.max(2, Math.ceil(Math.sqrt((width * height * look.limit) / budget)))
        const sw = Math.max(2, Math.ceil(width / factor)),
          sh = Math.max(2, Math.ceil(height / factor))
        gl.activeTexture(gl.TEXTURE1)
        gl.bindTexture(gl.TEXTURE_2D, small)
        if (smallSize[0] !== sw || smallSize[1] !== sh) {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, sw, sh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
          smallSize = [sw, sh]
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER, target)
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, small, 0)
        gl.viewport(0, 0, sw, sh)
        gl.disable(gl.SCISSOR_TEST)
        shade(sw, sh, s, look)
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
        gl.viewport(0, 0, width, height)
        gl.useProgram(blit)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
        view = key
        row = column = 0
        chained = !!s.panning
        return true
      }
      if (quick || row >= height) {
        chained = false
        return row < height
      }
      // Bütçe dört satıra yetmiyorsa şerit soldan sağa parçalara bölünür.
      const rows = Math.min(height - row, Math.max(4, Math.floor(budget / (width * look.limit))))
      const columns = Math.min(width - column, Math.max(16, Math.floor(budget / (rows * look.limit))))
      gl.viewport(0, 0, width, height)
      gl.enable(gl.SCISSOR_TEST)
      gl.scissor(column, height - row - rows, columns, rows)
      shade(width, height, s, look)
      gl.disable(gl.SCISSOR_TEST)
      column += columns
      if (column >= width) {
        column = 0
        row += rows
      }
      chained = row < height
      return chained
    },
    hide() {
      layer.hidden = true
    },
  }
}
