// Beyincik görünümlerinin boyası. Diğer laboratuvar modellerinin doku kütüphanesini kullanır.
import * as T from "three"
import { paintedPass, finish, partFinish } from "@/lib/atlas/finish"

const vertexShader = `
attribute vec3 dye;
attribute float part;
varying vec3 p,n,base;
varying vec3 localN;
flat varying float id;
void main(){
  p=position;
  localN=normal;
  n=normalMatrix*normal;
  base=dye;
  id=part;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const fragmentShader = `
varying vec3 p,n,base;
varying vec3 localN;
flat varying float id;
uniform sampler2D paper;
${finish}
${partFinish("beyin")}
uniform float focus,hover,strength,solo;
uniform vec2 stimulated;
void main(){
  vec3 N=normalize(n);
  if(N.z<0.)N=-N;
  float light=.5+.5*dot(N,normalize(vec3(-.48,.7,.86)));
  float rim=1.-smoothstep(.025,.34,N.z);
  vec3 c=surfaceColor(base,finishOf(id),p,localN,p,N,light);
  c*=1.-rim*vec3(.42,.58,.6);
  if(id==stimulated.x || id==stimulated.y)c=mix(c,vec3(1.,.78,.25),.3);
  if(id==0.)c=vec3(1.,.84,.08)-rim*vec3(.22,.58,.01);
  bool chosen=id==focus || (focus==31. && id==40.) || (focus==7. && id>=27. && id<=32.) || (focus==7. && id==19.);
  if(!chosen && solo<.5)
    c=mix(c,vec3(.985,.96,.935)*.65+vec3(dot(c,vec3(.3,.5,.2)))*.35,strength*.9);
  if(id==hover)c=mix(c,vec3(1.,.89,.43),.24);
  gl_FragColor=vec4(c,1.);
}`
export function detailPass(renderer, shared) {
  const u = Object.assign(shared, { stimulated: { value: new T.Vector2(-1, -1) } })
  const material = new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: u, side: T.DoubleSide })
  return paintedPass(renderer, u, material)
}
