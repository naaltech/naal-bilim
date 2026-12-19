import * as T from "three"
import illustration from "@/assets/beyin/orta-kesit.webp?url"

export function loadPencil(u) {
  return new T.TextureLoader().loadAsync(illustration).then((texture) => {
    u.illustration.value = texture
  })
}

export const pencil = `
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
`
