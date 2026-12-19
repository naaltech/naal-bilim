import * as T from "three"
import { inkPass, paperUniforms } from "@/lib/atlas/ink"

const vertexShader = `
attribute float part;
attribute vec3 pigment;
varying vec3 n,p,pal;
varying vec2 coord;
flat varying float id;
void main(){
 n=normalMatrix*normal;
 id=part;
 p=position;
 coord=uv;
 pal=pigment;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`

const fragmentShader = `
uniform sampler2D paper;
uniform float strength,hover,focus,tint,place,time,solo,excite;
varying vec3 n,p,pal;
varying vec2 coord;
flat varying float id;
float hatch(float v){
 return smoothstep(.4,.96,cos(6.283*v))*(1.-smoothstep(.25,.74,fwidth(v)));
}
void main(){
 vec3 N=normalize(n);
 if(N.z<0.)N=-N;
 float lum=clamp(.5+.5*dot(N,normalize(vec3(-.45,.7,.9))),0.,1.);
 float shade=1.-lum;
 vec2 q=p.xy+vec2(.55,-.66)*p.z;
 float noise=texture2D(paper,q*.008).r-.5;
 vec3 wash=texture2D(paper,q*.00043).rgb-.5;
 float grain=texture2D(paper,gl_FragCoord.xy/256.).r-.5;
 float flow=.36*sin(.58*q.y+.17*q.x)+.19*cos(.15*q.y-.67*q.x)+noise*.08;
 float a=dot(q,vec2(.73,-.84))+flow;
 float b=dot(q,vec2(.93,.51))-.37*flow;
 if(id>=4.&&id<=8.)a=1.94*a;
 if(id==3.)a=atan(p.z,p.y+5.)*23.+flow*.12;
 if(id==9.||id==10.||id==11.)a=coord.y*41.+flow*.31;
 if(id==1.)a=length(vec2((p.x+97.)*1.48,p.y))*.97+flow;
 vec3 c=pal;
 if(id>0.)c=mix(c,.71*c+.29*(.5+.5*cos(id*2.33+vec3(0.,2.,4.))),tint);
 float shine=pow(max(0.,dot(N,normalize(vec3(-.26,.45,1.)))),14.);
 c=mix(c,vec3(1.,.983,.94),.17*lum*lum+.39*shine);
 if(id==17.){
   vec2 u=(q+flow*.58)*vec2(.31,.49);
   vec3 vein=texture2D(paper,(floor(u)+.5)/256.).rgb;
   float pores=length(fract(u)-.5+vein.xy*.2-.1);
   c-=vec3(.23,.32,.32)*vein.z*(1.-smoothstep(.06,.25+.18*vein.y,pores));
   c+=.084*hatch(pores*3.);
 }
 c*=1.-vec3(.41,.65,.74)*pow(shade,1.28);
 c+=grain*.077+wash*vec3(.08,.094,.114)+noise*.063;
 c-=hatch(a)*(.038+.145*shade)+hatch(b)*shade*.117;
 c+=hatch(a+.39)*.042;
 c*=1.-vec3(.37,.59,.64)*(1.-smoothstep(.015,.24,N.z));
 if(id==9. && place>=0.){
   float area=1.-smoothstep(.012,.053,abs(coord.x-place));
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
  return inkPass(renderer, uniforms, material)
}
