import * as T from "three"
import { paperUniforms } from "../atlas/ink"
import { paintedPass, finish } from "../atlas/finish"

export function engraving(renderer) {
  const u = {
    ...paperUniforms(),
    alpha: { value: 1 },
    pigment: { value: new T.Color() },
    part: { value: 0 },
    surface: { value: 0 },
    frame: { value: new T.Vector4() },
  }
  const shader = {
    uniforms: u,
    side: T.DoubleSide,
    vertexShader: `
      attribute vec3 rest;
      uniform vec4 frame;
      varying vec3 p,n,localN,along;
      void main(){
        p=rest*frame.xyz;
        along=frame.w==0.?p:frame.w==1.?p.yxz:p.zxy;
        localN=normalize(normal/max(frame.xyz,vec3(.0001)));
        n=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 p,n,localN,along;
      uniform vec3 pigment;
      uniform int surface;
      uniform float alpha,part,focus,hover,tint,strength,solo;
      uniform sampler2D paper;
      ${finish}
      void main(){
        #ifdef MASK
          // Renk yazma ama derinliği koru. Komşular hedefin arkada kalan yüzünü örtsün.
          if(part!=focus){gl_FragColor=vec4(0.);return;}
        #endif
        vec3 N=normalize(n);
        if(N.z<0.)N=-N;
        float light=clamp(.46+.54*dot(N,normalize(vec3(-.48,.68,.88))),0.,1.);
        vec3 c=pigment;
        if(tint>.5 && part>0.)c=mix(c,.56+.42*cos(vec3(.9,3.,5.)+part*2.47),.62);
        c=surfaceColor(c,surface,p,localN,along,N,light);
        c*=1.-vec3(.42,.58,.61)*(1.-smoothstep(.04,.31,N.z));
        if(part!=focus && solo<.5)c=mix(c,vec3(.65,.63,.61)+.34*dot(c,vec3(.29,.57,.14)),strength*.93);
        if(part==hover)c=mix(c,vec3(1.,.9,.46),.28);
        float opacity=alpha;
        if(alpha<1.){
          float rim=pow(1.-N.z,2.);
          float reflection=pow(max(0.,1.-abs(N.x+.63)*5.),3.);
          opacity=mix(alpha,1.,.78*rim+.44*reflection);
        }
        gl_FragColor=vec4(c,opacity);
      }`,
  }
  const material = new T.ShaderMaterial(shader)
  const masked = new T.ShaderMaterial({ ...shader, defines: { MASK: 1 } })
  return paintedPass(renderer, u, material, masked)
}
