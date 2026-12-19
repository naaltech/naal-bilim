import * as T from "three"
import { paintedPass, finish, partFinish } from "@/lib/atlas/finish"
import { paperUniforms } from "@/lib/atlas/ink"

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
${partFinish("omurilik")}
uniform float focus,hover,tint,strength,solo,stimulated,flex;
float pen(float x){
  return smoothstep(.25,.96,cos(x*6.2832))*(1.-smoothstep(.27,.76,fwidth(x)));
}
void main(){
  vec3 N=normalize(n);
  if(N.z<0.)N=-N;
  float light=.5+.5*dot(N,normalize(vec3(-.48,.7,.86)));
  float rim=1.-smoothstep(.025,.34,N.z);
  vec3 c=base;
  vec2 q=vec2(p.x+.34*p.z,p.y-.57*p.z);
  float fleck=texture2D(paper,q*.0083).y-.5;
  float bend=.14*sin(q.x*.41+q.y*.2)+.12*sin(q.y*.67)+.06*fleck;
  if(id>=1. && id<=5. && abs(p.z)<.5){
    float theta=atan(p.y,p.x);
    float irregular=.29*sin(4.*theta)+.17*cos(7.*theta)+.13*sin(q.x*.36+q.y*.15);
    if(id==1.)c-=.067*pen(theta*16.+irregular+.2*bend);
    float dotting=texture2D(paper,(q+vec2(bend))*.0075).x;
    c-=.115*smoothstep(.62,.94,dotting);
  }
  if(id==19.||id==24.)c+=flex*vec3(.1,-.11,-.08);
  if(id==1.)c=mix(c,vec3(.62,.86,.99),tint);
  if(id==2.||id==4.||id==5.)c=mix(c,vec3(.78,.46,.69),tint);
  if(id==4.)c=mix(c,vec3(.19,.54,.78),tint);
  if(id==5.)c=mix(c,vec3(.89,.25,.21),tint);
  if(id==6.||id==8.)c=mix(c,vec3(.23,.66,.91),tint);
  if(id==7.)c=mix(c,vec3(.94,.36,.32),tint);
  if(id==11.)c=mix(c,vec3(.7,.51,.84),tint);
  if(id==12.)c=mix(c,vec3(.42,.76,.62),tint);
  vec3 along=id==1.?p.zxy:(id==19.||id==20.?p.yxz:p);
  c=surfaceColor(c,finishOf(id),p,localN,along,N,light);
  c*=1.-rim*vec3(.47,.64,.68);
  if(id==stimulated)c=mix(c,vec3(1.,.76,.23),.26);
  if(id==0.&&base.b<.15&&base.g>.75)c=vec3(1.,.84,.08)-rim*vec3(.22,.58,.01);
  if(id!=focus && solo<.5 && !(focus==2.&&(id==4.||id==5.)))
    c=mix(c,vec3(.985,.96,.935)*.65+vec3(dot(c,vec3(.3,.5,.2)))*.35,strength*.92);
  if(id==hover)c=mix(c,vec3(1.,.89,.43),.24);
  gl_FragColor=vec4(c,1.);
}`
export function engraving(renderer) {
  const u = { ...paperUniforms(), stimulated: { value: -1 }, flex: { value: 0 } }
  const material = new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: u, side: T.DoubleSide })
  return paintedPass(renderer, u, material)
}
