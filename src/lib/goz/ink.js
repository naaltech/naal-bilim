import * as T from "three"
import { inkPass, paperUniforms } from "@/lib/atlas/ink"

const vertexShader = `
attribute float part,pigment;
varying vec3 p,n;
flat varying float id,k;
void main(){
  id=part; k=pigment; p=position;
  n=normalMatrix*normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`

const fragmentShader = `
varying vec3 p,n;
flat varying float id,k;
uniform float film,adapt,solo;
uniform vec3 cones;
uniform float strength,hover,focus,tint,beamEnd;
uniform sampler2D paper;
float pen(float x){
  return smoothstep(.15,.94,cos(x*6.283))*(1.-smoothstep(.29,.72,fwidth(x)));
}
vec3 color(float i){
  if(i==50.)return vec3(233.,102.,72.)/255.;
  if(i==51.)return vec3(70.,180.,153.)/255.;
  if(i==52.)return vec3(87.,153.,225.)/255.;
  if(i==53.)return vec3(82.,165.,158.)/255.;
  if(i==54.)return vec3(167.,102.,72.)/255.;
  if(i==55.)return vec3(101.,56.,42.)/255.;
  if(i==56.)return vec3(147.,54.,83.)/255.;
  if(i==57.)return vec3(239.,223.,160.)/255.;
  if(i==58.)return vec3(239.,173.,73.)/255.;
  if(i==59.)return vec3(205.,115.,150.)/255.;
  if(i==60.)return vec3(232.,149.,90.)/255.;
  if(i==61.)return vec3(247.,190.,54.)/255.;
  if(i==62.)return vec3(211.,89.,67.)/255.;
  if(i==63.)return vec3(204.,91.,81.)/255.;
  if(i==64.)return vec3(180.,69.,64.)/255.;
  if(i==65.)return vec3(238.,215.,181.)/255.;
  if(i==66.)return vec3(239.,153.,133.)/255.;
  if(i==67.)return vec3(239.,172.,138.)/255.;
  if(i==68.)return vec3(96.,204.,241.)/255.;
  if(i==70.)return vec3(84.,158.,202.)/255.;
  if(i==71.)return vec3(201.,234.,255.)/255.;
  if(i==72.)return vec3(34.,110.,147.)/255.;
  if(i==73.)return vec3(102.,154.,215.)/255.;
  if(i==74.)return vec3(183.,237.,238.)/255.;
  if(i==75.)return vec3(130.,209.,223.)/255.;
  if(i==76.)return vec3(8.,118.,188.)/255.;
  if(i==80.)return vec3(27.,115.,73.)/255.;
  if(i==81.)return vec3(81.,160.,74.)/255.;
  if(i==82.)return vec3(118.,72.,39.)/255.;
  if(i==83.)return vec3(222.,85.,21.)/255.;
  if(i==84.)return vec3(16.,111.,191.)/255.;
  if(i==85.)return vec3(180.,76.,153.)/255.;
  if(i==90.)return vec3(255.,221.,50.)/255.;
  if(i==91.)return vec3(234.,194.,180.)/255.;
  if(i==92.)return vec3(227.,186.,133.)/255.;
  if(i==23.)return vec3(.93,.51,.47);
  if(i==22.)return mix(vec3(.97,.935,.875),vec3(.55,.79,.95),tint);
  if(i==1.) return mix(vec3(.965,.89,.76),vec3(.40,.73,.93),tint);
  if(i==2.) return mix(vec3(.76,.26,.235),vec3(.67,.27,.54),tint);
  if(i==3.) return mix(vec3(1.,.68,.45),vec3(.98,.81,.31),tint);
  if(i==4.) return vec3(.51,.78,.88);
  if(i==5.) return vec3(.12,.54,.58);
  if(i==7.) return mix(vec3(.53,.77,.93),vec3(.34,.56,.92),tint);
  if(i==8.) return mix(vec3(.91,.38,.30),vec3(.93,.31,.52),tint);
  if(i==9.) return vec3(1.,.88,.67);
  if(i==10.)return vec3(.78,.93,.97);
  if(i==11.)return vec3(.66,.88,.93);
  if(i==12.)return vec3(1.,.75,.13);
  if(i==13.)return vec3(.99,.71,.58);
  if(i==14.)return mix(vec3(1.,.79,.46),vec3(.48,.76,.56),tint);
  if(i==18.)return vec3(.80,.12,.12);
  if(i==19.)return vec3(.16,.36,.61);
  if(i==20.)return vec3(.95,.62,.28);
  return vec3(.09,.14,.18);
}
void main(){
  vec3 N=normalize(n);
  if(N.z<0.)N=-N;
  vec3 L=normalize(vec3(-.45,.65,.82));
  float light=clamp(.5+.5*dot(N,L),0.,1.);
  float shadow=1.-light;
  float edge=1.-smoothstep(.02,.26,N.z);
  float spec=pow(max(0.,dot(N,normalize(vec3(-.31,.48,1.)))),15.);
  vec2 uv=vec2(p.x+.33*p.z,p.y-.57*p.z);
  vec3 grain=texture2D(paper,gl_FragCoord.xy/256.).rgb-.5;
  vec3 blot=texture2D(paper,uv*.00059).rgb-.5;
  float rough=texture2D(paper,uv*.009).x-.5;
  float radius=length(p);
  float a=atan(p.z,p.y);
  float r=length(p.yz);
  float flow=sin(uv.x*.5+uv.y*.31)+.7*sin(uv.y*.48);
  float line=dot(p,vec3(.71,-.63,.57))+.24*flow;
  if(id<=3.&&abs(p.z)<.01&&k!=22.)line=radius*1.9+.07*flow;
  if(id==7.)line=length(vec2((p.x-43.)*1.8,r))*.94;
  if(id==14.)line=p.y-.43*p.x+.63*sin(p.x*.16);
  if(id==5.||id==8.)line=a*11.+.19*flow;
  float h=pen(line+.085*rough);
  float h2=pen(uv.y+.53*uv.x+.1*flow);
  vec3 c=color(k);
  if(k==22.||id==3.||id==10.)line=dot(p,vec3(.55,.79,.44))+.18*flow;
  if(id==12.){
    float pit=length(vec2(p.y,p.z+10.));
    c=mix(vec3(.8,.31,.11),c,smoothstep(.5,3.3,pit));
  }
  if(id==3.){
    float rim=smoothstep(46.,65.,length(p.xy));
    c=mix(c,vec3(1.,.88,.68),.56*(1.-rim));
    c-=vec3(.02,.13,.095)*rim;
  }
  if(k==16.){
    float t=a*31.+.19*sin(r*.59+4.*a);
    float radial=texture2D(paper,vec2(t*.013,r*.00072)).r;
    float spokes=sin(t*3.4+.34*flow)*.1+.08*sin(t*6.4)+.29*radial;
    c=mix(vec3(.035,.22,.27),vec3(.18,.78,.78),.26+spokes);
    c+=vec3(.55,.32,.01)*(1.-smoothstep(13.,22.,r+1.3*sin(t)));
    c*=1.-.62*smoothstep(31.,36.,r);
    c+=.16*pen(t*1.6);
  }
  if(k==17.)c=vec3(.028,.047,.08);
  float shine=.41*spec+.19*light*light;
  if(k==16.||k==17.)shine*=.19;
  c=mix(c,vec3(1.,.987,.96),shine);
  c*=1.-vec3(.31,.57,.65)*pow(shadow,1.3);
  c+=grain.r*.075+rough*.066+blot*vec3(.072,.086,.083);
  c-=h*(.028+.103*shadow)+h2*shadow*.077;
  c+=pen(line+.45)*.045;
  c*=1.-edge*vec3(.43,.59,.65);
  if(id==7.){
    vec2 uv=(p.xy-vec2(43.,0.))/vec2(15.4,29.);
    float u=length(uv);
    c+=.18*exp(-12.*dot(uv+vec2(.3,-.45),uv+vec2(.3,-.45)));
    c-=vec3(.13,.085,.065)*smoothstep(.7,1.,u);
    c+=.23*exp(-95.*pow(abs(u-.79),2.))*smoothstep(-.55,.92,uv.y);
  }
  if(id==7.||id==4.||id==10.){
    c+=vec3(.22,.21,.16)*pen(line+.34)*.28;
    c+=.32*pow(max(0.,1.-abs(N.z-.77)),19.);
  }
  if(k==16.||k==17.){
    float sparkle=length((p.yz-vec2(11.,7.))*vec2(.84,1.));
    c=mix(c,vec3(1.),.83*(1.-smoothstep(2.8,4.5,sparkle)));
  }
  float opacity=1.;
  if(k==91. && p.y> -5.) discard;
  if(k==91.||k==92.)c=mix(c,vec3(1.),.26);
  if(k==68.)opacity=.13+film*.42;
  if(k==75.)opacity=.66;
  if(k==83.||k==84.||k==85.||k==90.)c=color(k);
  if(id==0. && k>=83. && k<=85. && p.x<beamEnd)discard;
  if(id==25. && k>=50. && k<=52.)c*=.52+.74*cones[int(k-50.)];
  if(id==24.||id==44.)c=mix(c,vec3(.37,.17,.49),adapt*.73);
  if(id==2.&&k==2.)c-=.085*pen(line*.27+3.*flow);
  if(id==1.)c-=.05*pen(p.y*1.3+.18*flow);
  if(id==14.&&k==14.)c-=.14*pen(line*.75);
  if(id==focus&&id==9.)c=vec3(.78,.35,.04);
  if(id==39.)c=vec3(.22,.72,.98);

  if(id==11.){
    float glint=pow(max(0.,1.-abs(length(p.xy-vec2(-9.,-3.))-47.)*.33),3.);
    glint*=smoothstep(.08,.63,abs(p.y)/60.)*smoothstep(-30.,9.,p.x);
    opacity=.095+.36*glint+.12*smoothstep(49.,65.,length(p.xy));
    c=mix(c,vec3(1.),glint);
    if(focus==11.)opacity+=.4;
  }
  if(id!=focus && !(focus==6.&&id==5.) && !(solo>.5&&(focus==3.||focus==12.||focus==13.||focus==23.)))c=mix(c,vec3(.98,.95,.90)*.63+vec3(dot(c,vec3(.3,.5,.2)))*.37,strength*.9);
  if(id==hover)c=mix(c,vec3(1.,.93,.55),.22);
  gl_FragColor=vec4(c,opacity);
}`

export function engraving(renderer) {
  const u = paperUniforms()
  u.film = { value: 0 }
  u.adapt = { value: 0 }
  u.cones = { value: new T.Vector3(1, 1, 1) }
  u.beamEnd = { value: -100 }
  const material = new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: u, side: T.DoubleSide })
  return inkPass(renderer, u, material)
}
