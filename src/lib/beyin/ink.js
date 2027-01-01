import { paperUniforms, inkPass } from "@/lib/atlas/ink"
import * as T from "three"
import { pencil } from "@/lib/atlas/pencil"
import { detailPass } from "./paint"
const layers = `
// Beyincik kesiti: ak madde, granüler tabaka, ince Purkinje sırası ve moleküler tabaka.
vec3 layers(float d){
  vec3 c=mix(vec3(1.,.885,.70),vec3(.73,.30,.43),smoothstep(-.06,.09,d));
  c=mix(c,vec3(.93,.64,.69),smoothstep(.43,.56,d));
  return c*(1.-.36*smoothstep(.1,.0,abs(d-.49)));
}
`
// Köşe gölgelendiricisinin ortak gövdesi; asıl ve sade çizim farklı kuyruklarla biter.
const core = `
${layers}attribute float region,ao,medium;
attribute vec4 landmark;
uniform float focus,tint,hover,strength;
// Aktarılan değerler dörtlü vektörlere açıkça paketlenir; bazı sürücüler üçlü
// vektörlerle tek sayıları kendi paketlerken değerleri kaybedebiliyor.
varying vec4 vp,vn,vbase,vlocal;
const vec3 coral=vec3(1.,.537,.302);
vec3 pigment(float i){
  if(i==26.) return vec3(.98,.826,.68);
  if(i==7.) return vec3(.83,.455,.60);
  if(i==8.) return vec3(.665,.398,.712);
  if(i==9.) return vec3(.19,.64,.60);
  if(i==10.)return vec3(.905,.42,.35);
  if(i==11.)return vec3(.38,.63,.85);
  if(i==12.||i==19.)return vec3(1.,.84,.63);
  if(i==13.)return vec3(.29,.721,.695);
  if(i==14.)return vec3(.961,.419,.519);
  if(i==15.)return vec3(.95,.64,.315);
  if(i==16.)return vec3(.984,.467,.468);
  if(i==17.)return vec3(.976,.575,.401);
  if(i==18.)return vec3(.338,.668,.857);
  if(i==1.)return mix(coral,vec3(.97,.46,.30),tint);
  if(i==2.)return mix(vec3(1.,.607,.405),vec3(.95,.72,.285),tint);
  if(i==3.)return mix(vec3(.968,.519,.373),vec3(.21,.705,.684),tint);
  if(i==4.)return mix(vec3(.98,.538,.387),vec3(.37,.62,.867),tint);
  return mix(coral,vec3(.88,.457,.55),tint);
}
void main(){
  vec3 p,n,base,localN;
  float light,selected,r,marked;
  light=ao;localN=normal;
  p=position;
  n=normalMatrix*normal;
  r=region;
  base=medium>2.5 && medium<9.?layers(medium-4.):pigment(region);
  selected=float(region==focus || (focus==20. && region<=6.) || (focus==21. && region>=15. && region<=17.));
  float feature=focus>=22. ? focus : hover;
  marked=feature==22. ? landmark.x : feature==23. ? landmark.y :
    feature==24. ? landmark.z : feature==25. ? landmark.w : 0.;
  // Eksi değer beyinciğin kendi koordinatıdır: kesitte tabaka, dış yüzde yaprak sırası.
  if(medium>2.5)marked=-medium;
  if(focus>=22.)selected=max(0.,marked);
  if(focus==22. && region<7.){
    // Biyotik, s. 9: önde pembe, arkada yeşil, ortada mor yarık.
    base=region==1. ? vec3(.99,.62,.73) : vec3(.61,.82,.45);
    if(region!=1. && region!=2.)base=mix(base,vec3(.88,.78,.68),.75);
  }
`
const vert =
  core +
  `
  vp=vec4(p,r);vn=vec4(n,selected);vbase=vec4(base,light);vlocal=vec4(localN,marked);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const frag = `
varying vec4 vp,vn,vbase,vlocal;
uniform float strength,hover,focus;
uniform sampler2D paper;
${layers}${pencil}
float vein(vec2 p) {
  vec2 baseUV=p*.00096;
  vec2 flow=texture2D(paper,baseUV*.54).rg-.5;
  flow+=.38*(texture2D(paper,baseUV*1.74).rg-.5);
  flow+=.11*(texture2D(paper,baseUV*5.2).rg-.5);
  float a=texture2D(paper,baseUV+flow*.0019).r-.5;
  float b=texture2D(paper,baseUV*.46+flow*.0015).b-.5;
  float thin=.006+.42*fwidth(a);
  float line=(1.-smoothstep(.0,thin,abs(a)))*smoothstep(-.24,.45,b);
  return line*min(1.,.036/max(.002,thin));
}

float stroke(float x){
  float rate=fwidth(x);
  return smoothstep(.15,.91,cos(x*6.283))*(1.-smoothstep(.3,.69,rate));
}
void main(){
  vec3 p=vp.xyz,n=vn.xyz,base=vbase.rgb,localN=vlocal.xyz;
  float light=vbase.a,selected=vn.w,r=vp.w,marked=vlocal.w;
  #ifdef ISOLATE
    if(selected<.5)discard;
  #endif
  #ifdef MASK
    // Renk yazma ama derinliği koru. Komşu kıvrımlar arkadaki kesik yüzeyi örtsün.
    if(selected<.5){gl_FragColor=vec4(0.);return;}
  #endif
  vec3 N=normalize(n);if(!gl_FrontFacing) N=-N;
  vec3 L=normalize(vec3(-.39,.61,.79));
  float a=clamp(light,0.,1.);
  float d=dot(N,L);
  float flatness=abs(N.z);
  float l=clamp(.52*d+.48,0.,1.);
  float shadow=clamp(.58*(1.-l)+1.01*(1.-a),0.,1.);
  vec2 uv=vec2(p.x+.35*p.z,p.y-.61*p.z);
  vec3 noise=texture2D(paper,uv*.014).rgb;
  vec3 stain=texture2D(paper,uv*.00046).rgb-.5;
  vec3 grain=texture2D(paper,gl_FragCoord.xy/256.).rgb;
  float wave=sin(p.x*.38+.19*p.y)+sin(p.y*.26+p.z*.2);
  vec3 q=p+vec3(sin(p.z*.4+p.y*.2),sin(p.x*.32+p.z*.13),cos(p.y*.31))*.76;
  float pencil=strokes(q,localN)*.76+strokes(vec3(q.y*.8+q.x*.6,q.y*.6-q.x*.8,q.z+.9)*1.27,localN)*.63;
  float capillary=vein(uv);
  float fiber=(p.x*.65-p.y*.82+p.z*.58)+wave*.54 + .13*noise.g;
  bool folia=marked<-9., face=marked<-2. && !folia;
  if(folia)fiber=-marked*2.;
  if(face){base=layers(-marked-4.);fiber=-marked*2.7;}
  if(r>11.5 && r<12.5)fiber=atan(p.y+10.,p.x+11.)*29.+.23*wave+p.z*.32;
  if(r>=14.5 && r<18.5)fiber=r==16.?p.y+.14*p.z+.013*pow(abs(p.x-14.),2.):p.x+.26*p.y+wave*.11+p.z*.75;
  float ink=stroke(fiber*1.48+.16*noise.r);
  float ink2=stroke((p.x*.58+p.y+.55*p.z+wave*.32)*1.87);
  float sparkle=pow(max(0.,dot(N,normalize(vec3(-.26,.52,1.)))),11.)*.53;
  float wash=clamp(pow(a,1.55)*(pow(l,2.)*.24+sparkle)+.04,0.,1.);
  vec3 c=mix(base,vec3(1.,.99,.962),wash);
  c=mix(c,c*vec3(.60,.29,.23),pow(shadow,1.25));
  c+=vec3(.055,.032,.026)*(1.-flatness);
  c+=vec3(.056,.062,.075)*stain.y+vec3(.03,-.042,.058)*stain.z;
  c+=.047*(noise.r-.5)+.059*(grain.x-.5);
  float cortex=float(r<6.5);
  float stem=float(r>11.5 && !face);
  c+=pencil*vec3(.75,1.,1.18)*(.59+.59*a+.31*cortex);
  // Yaprakların sırtı ışık alır, aralarındaki ince oluklar koyu kalır.
  if(folia){
    float crest=.5-.5*cos(-marked*6.2832);
    c+=.17*(crest-.56)*vec3(1.,1.02,.96)*(.4+.6*l);
    c*=1.-vec3(.2,.34,.28)*pow(1.-crest,3.);
    c-=.022*stroke(fiber*1.5+.2*noise.g)*vec3(.6,1.,.8);
  }
  c-=capillary*vec3(.06,.165,.14)*(.12+cortex*.72);
  c-=ink*(.016+.056*shadow+.023*stem)*(.63+noise.b)+ink2*shadow*.055;
  c+=(.014+stem*.031)*stroke(fiber*1.48+.55)*a;
  c=mix(c,c*vec3(.41,.18,.17),.57*(1.-smoothstep(.03,.23,flatness)));
  float emphasis=focus==22. && cortex>.5 ? 1. : smoothstep(.15,.77,selected);
  c=mix(c,vec3(.95,.927,.884)*.62+vec3(dot(c,vec3(.3,.52,.18)))*.38,(1.-emphasis)*strength*.865);
  c+=emphasis*strength*vec3(.048,.014,.0);
  if(hover>0. && abs(hover-r)<.38)c=mix(c,vec3(1.,.95,.7),.14);
  if(marked>0.){
    vec3 accent=focus==24. || hover==24. ? vec3(.95,.25,.12) :
      focus==25. || hover==25. ? vec3(.05,.49,.55) : vec3(.46,.15,.57);
    c=mix(c,accent*(.56+.65*l)+.29*pencil,smoothstep(.32,.68,marked)*.90);
  }
  gl_FragColor=vec4(c,1.);
}`
// Sade çizim: renk ve ışık köşe gölgelendiricisinde hesaplanır, parça
// gölgelendiricisi yalnız rengi yazar. Doku, türev ve derinlik dokusu kullanmaz.
const plainVert =
  core +
  `
  vec3 N=normalize(n+vec3(1e-6));
  float l=clamp(.52*abs(dot(N,normalize(vec3(-.39,.61,.79))))+.48,0.,1.);
  vec3 c=mix(base*(.42+.58*l)*(.3+.7*clamp(light,0.,1.)),vec3(1.,.99,.962),.06);
  // Siluete doğru koyulaşma kenarları ve yarıkları okutur.
  c=mix(c,c*vec3(.41,.18,.17),.57*(1.-smoothstep(.03,.35,abs(N.z))));
  float emphasis=focus==22. && region<6.5 ? 1. : selected;
  c=mix(c,vec3(.95,.927,.884)*.62+vec3(dot(c,vec3(.3,.52,.18)))*.38,(1.-emphasis)*strength*.865);
  c+=emphasis*strength*vec3(.048,.014,.0);
  if(hover>0. && abs(hover-r)<.38)c=mix(c,vec3(1.,.95,.7),.14);
  if(marked>0.){
    vec3 accent=focus==24. || hover==24. ? vec3(.95,.25,.12) :
      focus==25. || hover==25. ? vec3(.05,.49,.55) : vec3(.46,.15,.57);
    c=mix(c,accent*(.56+.65*l),smoothstep(.32,.68,marked)*.9);
  }
  vp=vec4(c,selected);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const plainFrag = `
varying vec4 vp;
void main(){
  #ifdef ISOLATE
    if(vp.a<.5)discard;
  #endif
  #ifdef MASK
    if(vp.a<.5){gl_FragColor=vec4(0.);return;}
  #endif
  gl_FragColor=vec4(vp.rgb,1.);
}`

// Son çare: renkler sade çizimle aynı kurallarla işlemcide hesaplanır (pigment()
// ile aynı tablo). Işık modele bağlıdır, üzerine gelme vurgusu yoktur.
const swatches = {
  7: [0.83, 0.455, 0.6],
  8: [0.665, 0.398, 0.712],
  9: [0.19, 0.64, 0.6],
  10: [0.905, 0.42, 0.35],
  11: [0.38, 0.63, 0.85],
  12: [1, 0.84, 0.63],
  13: [0.29, 0.721, 0.695],
  14: [0.961, 0.419, 0.519],
  15: [0.95, 0.64, 0.315],
  16: [0.984, 0.467, 0.468],
  17: [0.976, 0.575, 0.401],
  18: [0.338, 0.668, 0.857],
  19: [1, 0.84, 0.63],
  26: [0.98, 0.826, 0.68],
}
const lobes = {
  1: [[1, 0.537, 0.302], [0.97, 0.46, 0.3]],
  2: [[1, 0.607, 0.405], [0.95, 0.72, 0.285]],
  3: [[0.968, 0.519, 0.373], [0.21, 0.705, 0.684]],
  4: [[0.98, 0.538, 0.387], [0.37, 0.62, 0.867]],
  0: [[1, 0.537, 0.302], [0.88, 0.457, 0.55]],
}
const mix3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const step = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
function paintVertices(geometry, { focus, tint, solo, strength }) {
  const { region, medium, normal, ao, landmark } = geometry.attributes
  if (!region) return
  const key = `${focus},${tint},${solo},${Math.round(strength * 10)}`
  if (geometry.userData.painted === key) return
  geometry.userData.painted = key
  let color = geometry.attributes.color
  if (!color) {
    color = new T.BufferAttribute(new Float32Array(region.count * 4), 4)
    geometry.setAttribute("color", color)
  }
  const out = color.array
  const L = new T.Vector3(-0.39, 0.61, 0.79).normalize()
  const lobe = focus === 22
  for (let i = 0; i < region.count; i++) {
    const r = region.getX(i)
    const id = medium?.getX(i) > 0.5 && r === 19 ? 7 : r
    let base = swatches[id] ?? mix3(...(lobes[id] ?? lobes[0]), tint)
    let selected = +(r === focus || (focus === 20 && r <= 6) || (focus === 21 && r >= 15 && r <= 17))
    const marked = landmark && focus >= 22 && focus <= 25 ? landmark.getComponent(i, focus - 22) : 0
    if (focus >= 22) selected = marked
    if (lobe && r < 7) {
      // Biyotik, s. 9: önde pembe, arkada yeşil, ortada mor yarık.
      base = r === 1 ? [0.99, 0.62, 0.73] : [0.61, 0.82, 0.45]
      if (r !== 1 && r !== 2) base = mix3(base, [0.88, 0.78, 0.68], 0.75)
    }
    const l = normal
      ? Math.min(1, 0.52 * Math.abs(normal.getX(i) * L.x + normal.getY(i) * L.y + normal.getZ(i) * L.z) + 0.48)
      : 1
    const k = (0.42 + 0.58 * l) * (0.3 + 0.7 * Math.min(1, Math.max(0, ao ? ao.getX(i) : 1)))
    let c = mix3([base[0] * k, base[1] * k, base[2] * k], [1, 0.99, 0.962], 0.06)
    const emphasis = lobe && r < 6.5 ? 1 : selected
    const grey = 0.38 * (c[0] * 0.3 + c[1] * 0.52 + c[2] * 0.18)
    c = mix3(c, [0.589 + grey, 0.575 + grey, 0.548 + grey], (1 - emphasis) * strength * 0.865)
    c = [c[0] + emphasis * strength * 0.048, c[1] + emphasis * strength * 0.014, c[2]]
    if (marked > 0) {
      const accent = focus === 24 ? [0.95, 0.25, 0.12] : focus === 25 ? [0.05, 0.49, 0.55] : [0.46, 0.15, 0.57]
      const s = 0.56 + 0.65 * l
      c = mix3(c, [accent[0] * s, accent[1] * s, accent[2] * s], step(0.32, 0.68, marked) * 0.9)
    }
    // Ara hedefe renk dönüşümsüz yazılır; değerler doğrudan ekran rengidir.
    out.set([c[0], c[1], c[2], solo && selected < 0.5 ? 0 : 1], i * 4)
  }
  color.needsUpdate = true
}

export function engraving(renderer) {
  const u = paperUniforms()
  const material = new T.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    uniforms: u,
    side: T.DoubleSide,
  })
  material.defaultAttributeValues.landmark = [0, 0, 0, 0]
  // Parça atma (discard) yalnız tek başına incelenen yapılarda gerekir. Asıl gölgelendirici
  // arkada kalan kıvrımları erkenden eleyebilsin.
  const isolated = new T.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    defines: { ISOLATE: 1 },
    uniforms: u,
    side: T.DoubleSide,
  })
  const masked = new T.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    defines: { MASK: 1 },
    uniforms: u,
    side: T.DoubleSide,
  })
  isolated.defaultAttributeValues.landmark = material.defaultAttributeValues.landmark
  masked.defaultAttributeValues.landmark = material.defaultAttributeValues.landmark
  const pass = inkPass(renderer, u, material, isolated, undefined, masked)
  // Beyincik görünümleri kendi köşe renkleriyle ve ortak doku kütüphanesiyle çizilir.
  const detail = detailPass(renderer, u)
  let close = false

  // iPhone'da model simsiyah görünebiliyordu. Çizime başlamadan önce sabit değerli
  // bir üçgen (alın lobu, ışığa dönük) küçük bir hedefe çizilir ve rengi okunur.
  // Beklenen mercan rengi çıkmazsa sade çizime, o da olmazsa en basit çizime geçilir.
  // ?cizim=sade ya da ?cizim=temel adresleriyle yedek yollar doğrudan denenebilir.
  const asked = new URLSearchParams(location.search).get("cizim")
  let level = asked === "temel" ? 2 : asked === "sade" ? 1 : 0,
    checked = level > 0,
    tries = 40,
    basic = null,
    basicMask = null
  function simplify() {
    for (const m of [material, isolated, masked]) {
      m.vertexShader = plainVert
      m.fragmentShader = plainFrag
      m.needsUpdate = true
    }
  }
  if (level) simplify()
  const probe = (() => {
    const g = new T.BufferGeometry()
    const three = (a) => new T.BufferAttribute(new Float32Array(a), a.length / 3)
    g.setAttribute("position", three([-1, -1, 0, 3, -1, 0, -1, 3, 0]))
    g.setAttribute("normal", three([0, 0, 1, 0, 0, 1, 0, 0, 1]))
    g.setAttribute("region", three([1, 1, 1]))
    g.setAttribute("ao", three([1, 1, 1]))
    g.setAttribute("medium", three([0, 0, 0]))
    // Kabuk ağlarındaki gibi bir baytlık işaret verisi ve indeks de kullanılır.
    g.setAttribute("landmark", new T.BufferAttribute(new Uint8Array(12), 4, true))
    g.setIndex([0, 1, 2])
    const scene = new T.Scene()
    scene.add(new T.Mesh(g, material))
    return { scene, camera: new T.OrthographicCamera(-1, 1, 1, -1, -1, 1), target: new T.WebGLRenderTarget(4, 4) }
  })()
  function healthy() {
    const keep = ["strength", "focus", "hover", "tint", "solo"].map((k) => [k, u[k].value])
    u.strength.value = 0
    u.focus.value = u.hover.value = -1
    u.tint.value = u.solo.value = 0
    renderer.setRenderTarget(probe.target)
    renderer.render(probe.scene, probe.camera)
    const data = new Uint8Array(64)
    renderer.readRenderTargetPixels(probe.target, 0, 0, 4, 4, data)
    renderer.setRenderTarget(null)
    for (const [k, v] of keep) u[k].value = v
    let r = 0,
      b = 0
    for (let i = 0; i < 64; i += 4) {
      r += data[i] / 16
      b += data[i + 2] / 16
    }
    return r > 140 && r - b > 40
  }
  function check() {
    checked = true
    while (level < 2 && !healthy()) up()
    probe.target.dispose()
    probe.scene.children[0].geometry.dispose()
  }
  function up() {
    level++
    tries = 40
    if (level === 1) {
      simplify()
      pass.dispose()
    }
  }
  // Çizilen görüntü de ilk karelerde bir kez denetlenir: model alanı çok karanlık ya da
  // renksizse (taban renk kaybolmuş) bir alt seviyeye geçilir. Seçim soluklaştırması
  // renkleri gri yaptığı için denetim yalnız seçim yokken yapılır.
  function dark() {
    const gl = renderer.getContext()
    const { width, height } = renderer.domElement
    const w = Math.max(1, width >> 1),
      h = Math.max(1, height >> 1)
    const data = new Uint8Array(w * h * 4)
    gl.readPixels(width >> 2, height >> 2, w, h, gl.RGBA, gl.UNSIGNED_BYTE, data)
    let sum = 0,
      chroma = 0,
      count = 0
    for (let i = 0; i < data.length; i += 4 * 7)
      if (data[i + 3] > 200) {
        const [r, g, b] = [data[i], data[i + 1], data[i + 2]]
        // Sayfa zemini (beyaza yakın) model sayılmaz.
        if (r > 245 && g > 245 && b > 240) continue
        sum += 0.3 * r + 0.52 * g + 0.18 * b
        chroma += Math.max(r, g, b) - Math.min(r, g, b)
        count++
      }
    if (count < 300) return null
    return sum / count < 30 || chroma / count < 18
  }

  // Yedek yolların birleştirmesi derinlik dokusu kullanmaz; saydamlık korunur.
  const target = new T.WebGLRenderTarget(1, 1)
  const blend = new T.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: { color: { value: target.texture }, opacity: { value: 1 } },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `varying vec2 v;uniform sampler2D color;uniform float opacity;
    void main(){vec4 c=texture2D(color,v);gl_FragColor=vec4(c.rgb,c.a*opacity);}`,
  })
  const screen = new T.Scene()
  screen.add(new T.Mesh(new T.PlaneGeometry(2, 2), blend))
  const flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  function layer(scene, camera, opacity, clear) {
    if (level === 2) {
      basic ??= new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, alphaTest: 0.5 })
      const state = { focus: u.focus.value, tint: u.tint.value, solo: u.solo.value, strength: u.strength.value }
      scene.traverse((o) => o.isMesh && paintVertices(o.geometry, state))
      // Karıştırma kapalıyken saydam köşeler rengi siler, derinliği yine yazar.
      basicMask ??= new T.MeshBasicMaterial({
        vertexColors: true,
        side: T.DoubleSide,
        transparent: true,
        blending: T.NoBlending,
      })
      scene.overrideMaterial = state.solo === 2 ? basicMask : basic
    } else scene.overrideMaterial = u.solo.value === 2 ? masked : u.solo.value ? isolated : null
    renderer.setRenderTarget(target)
    renderer.render(scene, camera)
    renderer.setRenderTarget(null)
    blend.uniforms.opacity.value = opacity
    renderer.autoClear = clear
    renderer.render(screen, flat)
    renderer.autoClear = true
  }
  return {
    ...pass,
    detail: detail.material,
    show(mode) {
      close = mode > 2
    },
    render(scene, camera, overlay, opacity, baseOpacity = 1, clear = true) {
      if (close) return detail.render(scene, camera, overlay, opacity, baseOpacity, clear)
      if (!checked) check()
      if (!level) pass.render(scene, camera, overlay, opacity, baseOpacity, clear)
      else {
        const { width, height } = renderer.domElement
        target.setSize(width, height)
        if (!baseOpacity && opacity === 1) layer(overlay, camera, 1, true)
        else {
          layer(scene, camera, baseOpacity, clear)
          if (opacity > 0 && overlay?.children.length) layer(overlay, camera, opacity, false)
        }
      }
      if (level < 2 && tries > 0 && !u.strength.value && baseOpacity === 1 && clear) {
        tries--
        const result = dark()
        if (result !== null) tries = 0
        if (result) {
          up()
          this.render(scene, camera, overlay, opacity, baseOpacity, clear)
        }
      }
    },
  }
}
