import * as T from "three"
import { inkPass, paperUniforms } from "@/lib/atlas/ink"

export function engraving(renderer) {
  const u = paperUniforms()
  u.detail = { value: 0 }
  u.signal = { value: -400 }
  u.activity = { value: 0 }
  u.response = { value: 0 }
  const material = new T.ShaderMaterial({
    uniforms: u,
    side: T.DoubleSide,
    vertexShader: `
      attribute vec3 ink;
      attribute float part;
      varying vec3 p,n,color;
      varying vec2 st;
      flat varying float id;
      void main(){
        id=part;
        color=ink;
        p=position;
        st=uv;
        n=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 p,n,color;
      varying vec2 st;
      flat varying float id;
      uniform sampler2D paper;
      uniform float detail,signal,activity,response,focus,hover,strength,tint,solo;
      float stroke(float f){
        return smoothstep(.26,.99,cos(6.28319*f))*(1.-smoothstep(.34,.76,fwidth(f)));
      }
      void main(){
        vec3 N=normalize(n);
        if(N.z<0.)N=-N;
        float light=clamp(.51+.49*dot(N,normalize(vec3(-.54,.72,.83))),0.,1.);
        float shade=1.-light;
        float spec=pow(max(dot(N,normalize(vec3(-.34,.46,1.))),0.),19.);
        float edge=1.-smoothstep(.045,.32,N.z);
        vec2 q=p.xy+p.z*vec2(.27,-.58);
        vec3 grain=texture2D(paper,gl_FragCoord.xy/256.).rgb-.5;
        vec3 wash=texture2D(paper,q*.00089).rgb-.5;
        float tooth=texture2D(paper,q*.018).r-.5;
        float warp=.17*sin(st.x*.95+st.y*.16)+.1*sin(st.y*.41)+.09*tooth;
        float f=st.y*.89+st.x*.24+warp;
        if(id==2.||id==3.||id==10.){
          float r=length(p.xy-vec2(-48.,15.));
          f=r*1.62+.12*q.x+.19*sin(.9*q.y)+.2*sin(q.x)+.12*tooth;
        }
        float hatch=stroke(f);
        float crosshatch=stroke(st.x*1.62-st.y*.43+warp);
        vec3 c=color;
        if(tint>.5)c=mix(color,.54+.45*cos(vec3(.9,3.,5.)+id*2.47),.61);
        c=mix(c,vec3(1.,.99,.95),.35*spec+.17*light*light);
        c*=1.-vec3(.38,.57,.62)*pow(shade,1.26);
        c+=grain.r*.092+wash*.107+tooth*.053;
        c-=hatch*(.043+.19*shade)+crosshatch*shade*.135;
        c+=stroke(f+.44)*.044;
        c*=1.-vec3(.37,.55,.59)*edge;
        float power=0.;
        if(id<=9. || id==14. || id==15.){
          float x=p.x;
          if(id==1. || id==2. || id==3.)x=-48.-length(p-vec3(-48.,15.,0.));
          if(id==8. || id==9.)x=65.+length(p-vec3(65.,-17.,0.));
          power=1.-smoothstep(2.,12.,abs(x-signal));
          if(id==6. || id==14. || id==15.)power*=.29;
          if(id==7.)power=min(1.,power*1.6);
        }
        if(id==19.)power=max(activity,0.);
        if(id==20.)power=max(-activity,0.);
        if(id==25.||id==26.)power=response;
        if(id==21.||id==24.)power=activity;
        c=mix(c,vec3(1.,.44+.43*light,.06),max(0.,power)*.9);
        if(id!=focus && solo<.5)c=mix(c,vec3(.66,.64,.60)+.32*dot(c,vec3(.29,.57,.14)),strength*.91);
        if(id==hover)c=mix(c,vec3(1.,.9,.46),.25);
        if(detail>.5 && solo<.5){
          float r=length(p-vec3(-48.,15.,0.));
          c=mix(c,vec3(1.),.49*smoothstep(19.,26.,r));
        }
        gl_FragColor=vec4(c,1.);
      }`,
  })
  return inkPass(renderer, u, material)
}
