import * as T from "three"
import { paintedPass, finish, partFinish } from "@/lib/atlas/finish"
import { paperUniforms } from "@/lib/atlas/ink"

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
      varying vec3 localN;
      flat varying float id;
      void main(){
        id=part;
        color=ink;
        p=position;
        localN=normal;
        n=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 p,n,color;
      varying vec3 localN;
      flat varying float id;
      uniform sampler2D paper;
      ${finish}
      ${partFinish("noron")}
      uniform float detail,signal,activity,response,focus,hover,strength,tint,solo;
      void main(){
        vec3 N=normalize(n);
        if(N.z<0.)N=-N;
        float light=clamp(.51+.49*dot(N,normalize(vec3(-.54,.72,.83))),0.,1.);
        float edge=1.-smoothstep(.045,.32,N.z);
        vec3 c=color;
        if(tint>.5)c=mix(color,.54+.45*cos(vec3(.9,3.,5.)+id*2.47),.61);
        c=surfaceColor(c,finishOf(id),p,localN,p,N,light);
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
  return paintedPass(renderer, u, material)
}
