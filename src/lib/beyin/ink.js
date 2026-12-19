import * as T from "three"
import illustration from "@/assets/beyin/orta-kesit.webp?url"
const vert = `
attribute float region,ao,medium;
attribute vec4 landmark;
uniform float focus,tint,hover;
varying vec3 p,n,base,localN;
varying float light,selected,r,plate,marked;
const vec3 coral=vec3(1.,.537,.302);
vec3 pigment(float i){
  if(i==26.) return vec3(.98,.826,.68);
  if(i==7.) return vec3(.74,.416,.656);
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
  plate=medium;light=ao;localN=normal;
  p=position;
  n=normalMatrix*normal;
  r=region;
  base=(medium>.5 && region==19.)?pigment(7.):pigment(region);
  selected=float(region==focus || (focus==20. && region<=6.) || (focus==21. && region>=15. && region<=17.));
  float feature=focus>=22. ? focus : hover;
  marked=feature==22. ? landmark.x : feature==23. ? landmark.y :
    feature==24. ? landmark.z : feature==25. ? landmark.w : 0.;
  if(focus>=22.)selected=marked;
  if(focus==22. && region<7.){
    // Biyotik, s. 9: önde pembe, arkada yeşil, ortada mor yarık.
    base=region==1. ? vec3(.99,.62,.73) : vec3(.61,.82,.45);
    if(region!=1. && region!=2.)base=mix(base,vec3(.88,.78,.68),.75);
  }
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const frag = `
varying vec3 p,n,base,localN;
varying float light,selected,r,plate,marked;
uniform float strength,hover,focus;
uniform sampler2D paper,illustration;
float samplePen(vec2 pt){
  // Kitaptaki renkli kalem çiziminin yalnız ince çizgilerini al.
  vec2 band=fract(pt)-.5;
  vec2 st=(.5-abs(band))*vec2(.219,.24);
  vec2 offset=.024*vec2(sin(pt.y*5.6+pt.x),cos(pt.x*4.7+pt.y));
  vec2 uv=vec2(.315,.786)+st+offset;
  vec2 dx=dFdx(pt)*vec2(.219,.24),dy=dFdy(pt)*vec2(.219,.24);
  float edge=textureGrad(illustration,uv,dx,dy).g;
  float blurred=textureLod(illustration,uv,1.98).g;
  return clamp((edge-blurred)*1.27,-.24,.3);
}
float strokes(vec3 q,vec3 axis){
  vec3 weight=pow(abs(axis),vec3(3.5));
  weight/=max(.001,weight.x+weight.y+weight.z);
  vec3 t=q*.034;
  return dot(weight,vec3(samplePen(t.zy),samplePen(t.xz+.25),samplePen(t.xy)));
}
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
  #ifdef ISOLATE
    if(selected<.5)discard;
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
  if(r>6.5 && r<7.5)fiber=p.y+.09*(p.x-45.)+.004*pow(abs(p.x-45.),2.)+.005*p.z*p.z+2.65*sin(p.x*.139+p.z*.066)+1.85*sin(.128*p.y+p.z*.096)+.75*cos(p.x*.21-p.y*.11);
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
  float rib=float(r>6.5 && r<7.5);
  float stem=float(r>11.5);
  c+=pencil*vec3(.75,1.,1.18)*(.59+.59*a+.31*cortex);
  float folia=stroke(fiber*.93+.07*noise.g);
  c-=rib*folia*vec3(.16,.22,.19);
  c+=rib*stroke(fiber*.93+.39)*.138*a;
  c-=capillary*vec3(.06,.165,.14)*(.12+cortex*.72);
  c-=ink*(.016+.056*shadow+.023*stem+.045*rib)*(.63+noise.b)+ink2*shadow*.055;
  c+=(.014+stem*.031)*stroke(fiber*1.48+.55)*a;
  c=mix(c,c*vec3(.41,.18,.17),.57*(1.-smoothstep(.03,.23,flatness)));
  if(plate>.5){
    vec2 book=vec2((670.+p.x*6.25)/1350.,1.-(410.-p.y*6.25)/900.);
    vec3 wash=texture2D(illustration,book,-.5).rgb;
    float facing=smoothstep(-.28,.42,localN.z);
    float lightness=max(0.,dot(N,L));
    vec3 layer=wash*(.84+.19*lightness)+.027*pow(lightness,7.);
    if(dot(wash,vec3(.3333))>.981)layer=mix(c,layer,.34);
    c=mix(c,layer,.93*facing);
  }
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
export function engraving(renderer) {
  const buf = new Uint8Array(256 * 256 * 4)
  crypto.getRandomValues(buf.subarray(0, 65536))
  for (let i = 1; i < 4; i++) crypto.getRandomValues(buf.subarray(i * 65536, (i + 1) * 65536))
  const paper = new T.DataTexture(buf, 256, 256)
  paper.minFilter = paper.magFilter = T.LinearFilter
  paper.wrapS = paper.wrapT = T.RepeatWrapping
  paper.needsUpdate = true
  const u = {
    illustration: { value: null },
    paper: { value: paper },
    tint: { value: 0 },
    focus: { value: -1 },
    strength: { value: 0 },
    solo: { value: 0 },
    hover: { value: -1 },
  }
  const ready = new T.TextureLoader().loadAsync(illustration).then((texture) => {
    u.illustration.value = texture
  })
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
  isolated.defaultAttributeValues.landmark = material.defaultAttributeValues.landmark
  const rt = new T.WebGLRenderTarget(1, 1, { depthTexture: new T.DepthTexture(1, 1) })
  const scene2 = new T.Scene(),
    cam2 = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const pixel = new T.Vector2()
  const lines = new T.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      color: { value: rt.texture },
      z: { value: rt.depthTexture },
      pixel: { value: pixel },
      opacity: { value: 1 },
    },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `varying vec2 v;
    uniform sampler2D z,color;
    uniform vec2 pixel;
    uniform float opacity;
    void main(){
      float d=texture2D(z,v).x;
      vec4 c=texture2D(color,v);
      if(c.a==0.) {
        gl_FragColor=vec4(0.);
        return;
      }
      vec2 a=vec2(pixel.x,0.),b=vec2(0.,pixel.y);
      float hi=max(max(texture2D(z,v+a).x,texture2D(z,v-a).x),max(texture2D(z,v+b).x,texture2D(z,v-b).x));
      float edge=smoothstep(.00145,.008,hi-d);
      if(d<.999){
        float occ=0.;
        vec2 ray=vec2(.76,.65);
        for(int i=0;i<18;i++){
          ray=mat2(-.737,.676,-.676,-.737)*ray;
          float f=(float(i)+1.)/18.;
          float radius=1.9+21.*f*f;
          float delta=(d-texture2D(z,v+pixel*ray*radius).x)*1000.;
          occ+=smoothstep(.18,.6+radius*.35,delta)*(1.-smoothstep(5.,27.,delta));
        }
        c.rgb*=1.-vec3(.286,.47,.57)*max(0.,occ/18.-.135);
      }
      c.rgb*=mix(vec3(1.),vec3(.48,.25,.24),edge*.84);
      gl_FragColor=vec4(c.rgb,c.a*opacity);
    }`,
  })
  scene2.add(new T.Mesh(new T.PlaneGeometry(2, 2), lines))
  // Yarım küreyi önce bütün olarak gölgelendirip sonra birleştir. Solarken arka yüzü görünmesin.
  function layer(scene, camera, opacity, clear) {
    renderer.setRenderTarget(rt)
    scene.overrideMaterial = u.solo.value ? isolated : null
    renderer.render(scene, camera)
    renderer.setRenderTarget(null)
    lines.uniforms.opacity.value = opacity
    renderer.autoClear = clear
    renderer.render(scene2, cam2)
    renderer.autoClear = true
  }
  return {
    ready,
    material,
    u,
    render(scene, camera, overlay, opacity, baseOpacity = 1) {
      const { width: w, height: h } = renderer.domElement
      rt.setSize(w, h)
      pixel.set(1 / w, 1 / h)
      if (!baseOpacity && opacity === 1) {
        layer(overlay, camera, 1, true)
        return
      }
      layer(scene, camera, baseOpacity, true)
      if (opacity > 0 && overlay.children.length) layer(overlay, camera, opacity, false)
    },
  }
}
