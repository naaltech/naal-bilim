import * as T from "three"
export function paperUniforms() {
  const buf = new Uint8Array(256 * 256 * 4)
  crypto.getRandomValues(buf.subarray(0, 65536))
  for (let i = 1; i < 4; i++) crypto.getRandomValues(buf.subarray(i * 65536, (i + 1) * 65536))
  const paper = new T.DataTexture(buf, 256, 256)
  paper.minFilter = paper.magFilter = T.LinearFilter
  paper.wrapS = paper.wrapT = T.RepeatWrapping
  paper.needsUpdate = true
  const u = {
    paper: { value: paper },
    tint: { value: 0 },
    focus: { value: -1 },
    strength: { value: 0 },
    solo: { value: 0 },
    hover: { value: -1 },
  }
  return u
}
export function inkPass(renderer, u, material, isolated = null, ready = Promise.resolve(), masked = null) {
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
      // Saydam katmanlar ara tamponda alfa ile çarpılarak birikir.
      c.rgb/=c.a;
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
    scene.overrideMaterial = u.solo.value === 2 ? masked : u.solo.value ? isolated : null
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
    // Yedek çizime geçildiğinde tam ekran ara hedefin belleği bırakılır.
    dispose() {
      rt.setSize(1, 1)
      rt.dispose()
    },
    render(scene, camera, overlay, opacity, baseOpacity = 1, clear = true) {
      const { width: w, height: h } = renderer.domElement
      rt.setSize(w, h)
      pixel.set(1 / w, 1 / h)
      if (!baseOpacity && opacity === 1) {
        layer(overlay, camera, 1, true)
        return
      }
      layer(scene, camera, baseOpacity, clear)
      if (opacity > 0 && overlay.children.length) layer(overlay, camera, opacity, false)
    },
  }
}
