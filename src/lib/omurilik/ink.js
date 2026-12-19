import * as T from "three"
import { inkPass, paperUniforms } from "@/lib/atlas/ink"

const vertexShader = `
attribute vec3 dye;
attribute float part;
varying vec3 p,n,base;
flat varying float id;
void main(){
  p=position;
  n=normalMatrix*normal;
  base=dye;
  id=part;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const fragmentShader = `
varying vec3 p,n,base;
flat varying float id;
uniform sampler2D paper;
uniform float focus,hover,tint,strength,solo,stimulated,flex;
float pen(float x){
  return smoothstep(.25,.96,cos(x*6.2832))*(1.-smoothstep(.27,.76,fwidth(x)));
}
void main(){
  vec3 N=normalize(n);
  if(N.z<0.)N=-N;
  float light=.5+.5*dot(N,normalize(vec3(-.48,.7,.86)));
  float rim=1.-smoothstep(.025,.34,N.z);
  float shade=pow(1.-light,1.27);
  vec3 c=base;
  vec2 q=vec2(p.x+.34*p.z,p.y-.57*p.z);
  float wash=texture2D(paper,q*.00058).x-.5;
  float fleck=texture2D(paper,q*.0083).y-.5;
  float grain=texture2D(paper,gl_FragCoord.xy/256.).x-.5;
  float bend=.14*sin(q.x*.41+q.y*.2)+.12*sin(q.y*.67)+.06*fleck;
  float hatch=dot(p,vec3(.71,-.67,.46))+bend;
  float crosshatch=dot(q,vec2(.64,.9))+bend;
  if(id>=1. && id<=5.){
    if(abs(p.z)<.5){
      float theta=atan(p.y,p.x);
      float irregular=.29*sin(4.*theta)+.17*cos(7.*theta)+.13*sin(q.x*.36+q.y*.15);
      hatch=length(p.xy*vec2(.91,1.))*1.08+bend+irregular;
      if(id==4.||id==5.)hatch=.68*p.y-.52*abs(p.x)+sin(p.y*.28)+bend;
      if(id==1.)c-=.067*pen(theta*16.+irregular+.2*bend);
      float dotting=texture2D(paper,(q+vec2(bend))*.0075).x;
      c-=.115*smoothstep(.62,.94,dotting);
    }else hatch=p.x*.81+p.y*.67+.09*sin(p.z*.27);
  }
  if(id>=10.&&id<=12.) hatch=p.x+p.y*.77+.17*sin(q.y*.27+p.z*.21);
  if(id==19. || id==20. || id==24. || id==25.){
    hatch=(id<23.?p.y:p.x)+.4*sin(.15*p.x+.16*p.y)+.3*p.z;
    c-=.102*pen(hatch*1.3);
    if(id==19.||id==24.)c+=flex*vec3(.1,-.11,-.08);
  }
  if(id==1.)c=mix(c,vec3(.62,.86,.99),tint);
  if(id==2.||id==4.||id==5.)c=mix(c,vec3(.78,.46,.69),tint);
  if(id==4.)c=mix(c,vec3(.19,.54,.78),tint);
  if(id==5.)c=mix(c,vec3(.89,.25,.21),tint);
  if(id==6.||id==8.)c=mix(c,vec3(.23,.66,.91),tint);
  if(id==7.)c=mix(c,vec3(.94,.36,.32),tint);
  if(id==11.)c=mix(c,vec3(.7,.51,.84),tint);
  if(id==12.)c=mix(c,vec3(.42,.76,.62),tint);
  float shine=pow(max(0.,dot(N,normalize(vec3(-.4,.52,1.)))),19.);
  c=mix(c,vec3(1.,.99,.94),.13*light*light+.33*shine);
  c*=1.-vec3(.38,.56,.65)*shade;
  c+=grain*.093+fleck*.081+wash*.102;
  c-=pen(hatch)*(.054+shade*.14)+pen(crosshatch)*(.015+shade*.13);
  c+=pen(hatch+.45)*.041;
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
  return inkPass(renderer, u, material)
}
