import * as T from "three"
import { paperUniforms } from "@/lib/atlas/ink"
import { grainVolume } from "@/lib/atlas/grain"
import { finish } from "@/lib/atlas/finish"

let paper
// Her örnek [yükseklik, su sınırına uzaklık, kum / kuraklık / lav sınırı] verir.
// Aynı kenar düğümlerini kullanan altı yüz, eğik faylarda da kapalı kalır.
export function block({
  sample,
  left = -3.2,
  right = 3.2,
  back = -2.5,
  front = 2.5,
  bottom = -0.95,
  cut = 0,
  volcano = false,
  section = false,
  steps = 184,
  night = false,
  base,
  surface = "",
  strata = "",
  overlay = "",
  extras = {},
}) {
  const pos = [],
    data = [],
    profile = [],
    index = []
  function face(n, m, point, reverse) {
    const start = pos.length / 3
    for (let j = 0; j <= m; j++)
      for (let i = 0; i <= n; i++) {
        const [x, y, z, water, sand, wall, height, datum] = point(i / n, j / m)
        pos.push(x, y, z)
        data.push(water, sand, wall)
        profile.push(height, datum)
        if (i < n && j < m) {
          const a = start + i + j * (n + 1),
            b = a + n + 1
          if (reverse) index.push(a, a + 1, b, b, a + 1, b + 1)
          else index.push(a, b, a + 1, b, b + 1, a + 1)
        }
      }
  }
  const point = (u, v, t, side) => {
    const x = left + (right - left) * u,
      z = back + (front - back) * v
    const [height, water = 10, sand = 0, datum = 0] = sample(x, z)
    const low = base ? base(x, z) : bottom
    const y = low + (height - low) * t
    const dx = cut * y * (left === 0 ? 1 - u : u)
    return [x + dx, y, z, water, sand, side, height, datum]
  }
  face(steps, steps, (u, v) => point(u, v, 1, 0), false)
  for (const edge of [0, 1]) {
    face(steps, 1, (u, t) => point(u, edge, t, 1), edge === 1)
    face(steps, 1, (v, t) => point(edge, v, t, 1), edge === 0)
  }
  face(base ? steps : 1, base ? steps : 1, (u, v) => point(u, v, 0, 1), true)
  const geometry = new T.BufferGeometry()
  geometry.setAttribute("position", new T.Float32BufferAttribute(pos, 3))
  geometry.setAttribute("field", new T.Float32BufferAttribute(data, 3))
  geometry.setAttribute("profile", new T.Float32BufferAttribute(profile, 2))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return new T.Mesh(geometry, rockMaterial({ extras, volcano, section, night, strata, surface, overlay }))
}

export function rockMaterial({
  extras = {},
  volcano = false,
  section = false,
  night = false,
  strata = "",
  surface = "",
  overlay = "",
}) {
  paper ??= { ...paperUniforms(), volume: { value: grainVolume() } }
  const material = new T.ShaderMaterial({
    uniforms: { ...paper, ...extras },
    defines: { ...(volcano ? { CONE: 1 } : {}), ...(section ? { SECTION: 1 } : {}) },
    vertexShader: `
      attribute vec3 field;
      attribute vec2 profile;
      varying vec3 p,n,f;
      varying vec2 sectionData;
      void main(){
        p=position; n=normal; f=field;sectionData=profile;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 p,n,f;
      varying vec2 sectionData;
      uniform sampler2D paper;
      ${Object.keys(extras)
        .map((key) => "uniform float " + key + ";")
        .join("\n")}
      ${finish}
      void main(){
        vec3 axis=normalize(n);
        vec3 q=p*29.;
        vec4 stain=paint(q*.25), grit=paint(q*1.68);
        float light=.23+.76*max(0.,dot(axis,normalize(vec3(-.55,.82,.45))));
        float rock=smoothstep(.14,.6,1.-axis.y+.16*stain.x);
        float grain=.05*stain.r+.018*grit.b;
        float x=p.x, y=p.y, z=p.z;
        vec3 col;
        if(f.z>.5){
          float d=y+.054*sin(3.*x+2.*z)+.027*cos(6.*z-4.*x)+grain;
          #ifdef CONE
            d-=max(0.,y+.16)*.22*cos(x*1.63);
          #endif
          float bedding=sin(11.*d+.4*sin(7.*d));
          col=mix(vec3(.61,.29,.19),vec3(.96,.78,.49),.48+.37*bedding+.13*cos(d*52.));
          col=mix(col,vec3(.36,.24,.23),smoothstep(.77,.87,cos(6.*d))*.84);
          col*=.96+.04*sin(142.*d);
          ${strata}
          #ifdef SECTION
            if(abs(z)<.001 && axis.z>.99) {
              float chamber=length(vec2((x+.11)/1.07,(y+.98)/.47))-.95+.08*stain.y+.07*grit.z;
              float pipe=abs(x-.048*sin(y*5.)+.04*cos(y*8.))-.1-.036*stain.x;
              float branch=abs(y-.48*x-.12+.032*sin(x*10.))-.048;
              float magma=min(chamber,max(pipe,-.99-y));
              magma=min(magma,max(abs(x)-.185,2.075-y));
              if(x>0.&&x<1.13) magma=min(magma,branch);
              col=mix(col,vec3(.49,.12,.085),1.-smoothstep(.0,.083,magma));
              col=mix(col,mix(vec3(.96,.21,.045),vec3(1.,.91,.28),clamp(-magma*3.+.3*stain.y,0.,1.)),1.-smoothstep(-.008,.008,magma));
            }
          #endif
        }else{
          col=mix(vec3(.26,.52,.31),vec3(.77,.83,.43),.3+.4*stain.g+.15*cos(x*5.+z*3.));
          #ifndef CONE
            col=mix(col,vec3(.94,.76,.47),clamp(f.y,0.,1.));
          #endif
          col=mix(col,vec3(.52,.42,.35),rock*.88);
          #ifdef CONE
            float slope=smoothstep(.21,.84,y+grain*3.);
            col=mix(col,mix(vec3(.32,.26,.28),vec3(.61,.45,.34),stain.x),slope);
            vec3 lava=vec3(.99,.27+.43*stain.y+.18*smoothstep(1.8,2.19,y),.02);
            col=mix(col,lava,1.-smoothstep(-.015,.014+grain*.35,f.y));
          #endif
          ${surface}
        }
        col-=rock*.09*(1.-smoothstep(.01,.13,grit.a));
        col=surfaceColor(col,SOIL,q,axis,vec3(1.,0.,0.),normalize(mat3(viewMatrix)*axis),light);
        if(f.z<.5 && f.x<0.){
          vec3 water=mix(vec3(.32,.85,.86),vec3(.05,.4,.69),smoothstep(.0,.36,-f.x));
          water+=.08*sin(.8*q.z+.3*q.x+stain.g*7.);
          col=surfaceColor(water,WATER,q.xzy,vec3(0.,0.,1.),vec3(1.,0.,0.),vec3(0.,0.,1.),.77);
        }
        ${night ? "col=col*vec3(.52,.61,.78)+vec3(.02,.03,.1);" : ""}
        ${overlay}
        gl_FragColor=vec4(col,1.);
      }`,
  })
  return material
}
