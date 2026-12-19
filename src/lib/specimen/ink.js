import * as T from "three"
import { inkPass, paperUniforms } from "../atlas/ink"

export function engraving(renderer) {
  const u = { ...paperUniforms(), pigment: { value: new T.Color() }, part: { value: 0 } }
  const material = new T.ShaderMaterial({
    uniforms: u,
    side: T.DoubleSide,
    vertexShader: `
      varying vec3 p,n;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        n=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 p,n;
      uniform vec3 pigment;
      uniform float part,focus,hover,tint,strength,solo;
      uniform sampler2D paper;
      float stroke(float x){
        return smoothstep(.24,.985,cos(x*6.283185))*(1.-smoothstep(.3,.78,fwidth(x)));
      }
      void main(){
        vec3 N=normalize(n);
        if(N.z<0.)N=-N;
        float light=clamp(.46+.54*dot(N,normalize(vec3(-.48,.68,.88))),0.,1.);
        float shade=1.-light;
        float sheen=pow(max(dot(N,normalize(vec3(-.27,.42,1.))),0.),27.);
        vec2 q=p.xy+p.z*vec2(.42,-.57);
        float tooth=texture2D(paper,q*.026).r-.5;
        float grain=texture2D(paper,gl_FragCoord.xy/256.).g-.5;
        float wash=texture2D(paper,q*.0011).b-.5;
        float arc=.24*sin(q.y*.51+q.x*.11)+.13*sin(q.x*.82)+.16*tooth;
        float f=q.x*.54+q.y*1.18+arc;
        float hatch=stroke(f);
        float crosshatch=stroke(q.x*1.41-q.y*.42+arc);
        vec3 c=pigment;
        if(tint>.5 && part>0.)c=mix(c,.56+.42*cos(vec3(.9,3.,5.)+part*2.47),.62);
        c=mix(c,vec3(1.,.99,.95),.29*sheen+.12*light*light);
        c*=1.-vec3(.39,.56,.62)*pow(shade,1.18);
        c+=grain*.096+wash*.1+tooth*.057;
        c-=hatch*(.045+.19*shade)+crosshatch*shade*.145;
        c+=stroke(f+.41)*.042;
        c*=1.-vec3(.42,.58,.61)*(1.-smoothstep(.04,.31,N.z));
        if(part!=focus && solo<.5)c=mix(c,vec3(.65,.63,.61)+.34*dot(c,vec3(.29,.57,.14)),strength*.93);
        if(part==hover)c=mix(c,vec3(1.,.9,.46),.28);
        gl_FragColor=vec4(c,1.);
      }`,
  })
  return inkPass(renderer, u, material)
}
