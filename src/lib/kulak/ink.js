import * as T from "three"
import { paintedPass, finish, partFinish } from "@/lib/atlas/finish"
import { paperUniforms } from "@/lib/atlas/ink"

const vertexShader = `
attribute float part;
attribute vec3 pigment;
varying vec3 n,p,pal;
varying vec2 coord;
varying vec3 localN;
flat varying float id;
void main(){
 localN=normal;
 n=normalMatrix*normal;
 id=part;
 p=position;
 coord=uv;
 pal=pigment;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`

const fragmentShader = `
uniform sampler2D paper;
${finish}
${partFinish("kulak")}
uniform float strength,hover,focus,tint,place,time,solo,excite;
varying vec3 n,p,pal;
varying vec2 coord;
varying vec3 localN;
flat varying float id;
float hatch(float v){
 return smoothstep(.4,.96,cos(6.283*v))*(1.-smoothstep(.25,.74,fwidth(v)));
}
void main(){
 vec3 N=normalize(n);
 if(N.z<0.)N=-N;
 float lum=clamp(.5+.5*dot(N,normalize(vec3(-.45,.7,.9))),0.,1.);
 vec3 c=pal;
 if(id>0.)c=mix(c,.71*c+.29*(.5+.5*cos(id*2.33+vec3(0.,2.,4.))),tint);
 c=surfaceColor(c,finishOf(id),p,localN,p,N,lum);
 if(id==3.)c-=.058*hatch(atan(p.z,p.y+5.)*23.);
 if(id==9.||id==11.)c-=.048*hatch(coord.y*41.+.12*sin(p.x*.45));
 c*=1.-vec3(.37,.59,.64)*(1.-smoothstep(.015,.24,N.z));
 if((id==9. || id==24. || id==22.) && place>=0.){
   float area=1.-smoothstep(.012,.053,abs(coord.x-place));
   if(id==22.)area*=smoothstep(.64,.94,coord.y);
   c=mix(c,vec3(.99,.22,.06),area*.87);
   c+=area*.22*hatch(coord.x*80.-time);
 }
 if((id==10.||id==28.)&&excite>.0)c+=vec3(.33,.19,.03)*excite*pow(max(0.,cos(.44*p.x-time*4.)),4.);
 if(id==0.)c=pal;
 if(id!=focus && !(solo>.5 && (focus==30.||focus==1.)))c=mix(c,vec3(.98,.956,.92)*.66+vec3(dot(c,vec3(.3,.5,.2)))*.34,strength*.9);
 if(id==hover)c=mix(c,vec3(1.,.94,.55),.28);
 gl_FragColor=vec4(c,1.);
}`
export function engraving(renderer) {
  const uniforms = paperUniforms()
  for (const key of ["place", "time", "excite"]) uniforms[key] = { value: -1 }
  const material = new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms, side: T.DoubleSide })
  return paintedPass(renderer, uniforms, material)
}
