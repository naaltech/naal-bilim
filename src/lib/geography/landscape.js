import * as T from "three"
import { finish } from "@/lib/atlas/finish"
import { paperUniforms } from "@/lib/atlas/ink"
import { grainVolume } from "@/lib/atlas/grain"
import { cell, cols, east, exaggeration, passZ, riverX, rows, south } from "./terrain"

// Yüzey, yan kesitler ve düz harita aynı yükselti örneklerini paylaşır.
export function landscape({ heights }) {
  const uniforms = {
    ...paperUniforms(),
    volume: { value: grainVolume() },
    interval: { value: 100 },
    ratio: { value: 1 },
    plan: { value: false },
    section: { value: -10000 },
  }
  const positions = [],
    streams = [],
    triangles = []
  const edge = []
  for (let j = 0; j < rows; j++) {
    const z = j * cell - south
    for (let i = 0; i < cols; i++) {
      const x = i * cell - east,
        k = j * cols + i
      positions.push(x, heights[k], z)
      streams.push(x - riverX(z))
      if (i + 1 < cols && j + 1 < rows) triangles.push(k, k + cols, k + 1, k + 1, k + cols, k + cols + 1)
    }
  }
  for (let i = 0; i < cols; i++) edge.push(i)
  for (let j = 1; j < rows; j++) edge.push((j + 1) * cols - 1)
  for (let i = cols - 2; i >= 0; i--) edge.push((rows - 1) * cols + i)
  for (let j = rows - 2; j >= 0; j--) edge.push(j * cols)
  const walls = [],
    sides = []
  for (const k of edge) {
    const [x, h, z] = positions.slice(3 * k, 3 * k + 3)
    const n = walls.length / 3
    walls.push(x, Math.max(0, h), z, x, -225, z)
    if (n) sides.push(n - 2, n, n - 1, n, n + 1, n - 1)
  }
  function mesh(vertices, indices, wall) {
    const geometry = new T.BufferGeometry()
    geometry.setAttribute("position", new T.Float32BufferAttribute(vertices, 3))
    if (!wall) geometry.setAttribute("stream", new T.Float32BufferAttribute(streams, 1))
    geometry.setIndex(indices)
    geometry.computeVertexNormals()
    const material = new T.ShaderMaterial({
      uniforms,
      defines: wall ? { WALL: 1 } : {},
      vertexShader: `
        uniform bool plan;
        varying vec3 pos, axis;
        #ifndef WALL
          attribute float stream;
          varying float channel;
        #endif
        void main(){
          pos=position;
          axis=normal;
          vec3 p=pos;
          #ifndef WALL
            channel=stream;
            p.y=max(p.y,0.);
          #endif
          p.y=plan?0.:p.y*${exaggeration};
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }`,
      fragmentShader: `
        uniform sampler2D paper;
        uniform float interval, ratio, section;
        uniform bool plan;
        varying vec3 pos, axis;
        #ifndef WALL
          varying float channel;
        #endif
        ${finish}
        float ink(float d,float w){
          return 1.-smoothstep(w-.48,w+.48,abs(d)/max(.00001,fwidth(d))/ratio);
        }
        void main(){
          float h=pos.y;
          vec3 n=normalize(axis);
          vec3 q=pos*.039;
          vec4 stain=paint(q*.33);
          vec4 grit=paint(q*2.4);
          float light=clamp(dot(n,normalize(vec3(-.6,.76,-.34))),0.,1.);
          vec3 col;
          #ifdef WALL
            float depth=h+27.*sin(pos.x*.004+pos.z*.003)+13.*stain.x+6.*grit.y;
            float beds=sin(depth*.054+sin(depth*.023));
            col=mix(vec3(.52,.31,.21),vec3(.89,.69,.46),.54+.25*beds+.18*cos(depth*.12));
            col*=.93+.07*sin(depth*.49);
            col=surfaceColor(col,SOIL,q,n,vec3(1.,0.,0.),n,.56+.24*light);
          #else
            vec3 green=mix(vec3(.28,.60,.40),vec3(.77,.84,.47),smoothstep(0.,460.,h));
            col=mix(green,vec3(.97,.77,.43),smoothstep(400.,690.,h));
            col=mix(col,vec3(.73,.41,.24),smoothstep(680.,1020.,h));
            col=mix(col,vec3(.98,.91,.78),smoothstep(945.,1260.,h));
            float rock=smoothstep(.24,.71,1.-n.y+stain.r*.19+h*.00015);
            float cracks=1.-smoothstep(.012,.12,paint(q*.75).a);
            col-=rock*(.13*cracks+.08*grit.y);
            col+=.057*(stain.g-.5);
            col=surfaceColor(col,SOIL,q,n,vec3(1.,0.,0.),n,light*.87+.08);
            if(plan) col=mix(vec3(.99,.97,.90),col,.26);
            float coast=ink(h,.85);
            float offset=h-interval*floor(h/interval+.5);
            float spacing=max(.001,fwidth(h)*ratio);
            float line=1.-smoothstep(.18,.98,abs(offset)/spacing);
            float major=step(.5,cos(3.14159265*floor(h/interval+.5)));
            float contrast=mix(.64,.95,major)*smoothstep(.75,3.,interval/spacing);
            if(h>=interval*.5) col=mix(col,vec3(.28,.14,.075),line*contrast);
            float water=clamp(-h/137.,0.,1.);
            vec3 sea=mix(vec3(.47,.85,.84),vec3(.13,.49,.71),sqrt(water));
            if(h<0.) col=surfaceColor(sea,WATER,q.xzy,vec3(0.,0.,1.),vec3(1.,0.,0.),vec3(0.,1.,0.),.75);
            col=mix(col,vec3(.09,.34,.42),coast*.92);
            float flow=smoothstep(${passZ + 60}.,${passZ + 270}.,pos.z);
            float river=ink(channel,1.8)*flow;
            if(h>=0.) {
              col=mix(col,vec3(.97,.97,.85),ink(channel,2.6)*flow*.85);
              col=mix(col,vec3(.02,.39,.68),river);
              col=mix(col,vec3(.34,.83,.97),ink(channel,.63)*flow);
            }
            col=mix(col,vec3(.74,.09,.09),ink(pos.z-section,1.35));
          #endif
          gl_FragColor=vec4(col,1.);
        }`,
    })
    const obj = new T.Mesh(geometry, material)
    obj.frustumCulled = false
    return obj
  }
  return { land: mesh(positions, triangles, false), wall: mesh(walls, sides, true), uniforms }
}
