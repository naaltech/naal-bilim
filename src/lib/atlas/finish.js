import { inkPass } from "./ink"
import { grainVolume } from "./grain"
import { loadPencil, pencil } from "./pencil"
import { finishes, finishIndex, surfaces } from "./surfaces"

export function paintedPass(renderer, uniforms, material) {
  uniforms.volume = { value: grainVolume() }
  return inkPass(renderer, uniforms, material, null, loadPencil(uniforms))
}

// Tek geometride birden çok yapı taşıyan modellerde seçim köşe başına yapılır.
export function partFinish(slug) {
  const n = Math.max(...Object.keys(surfaces[slug].parts).map(Number)) + 1
  const ids = Array.from({ length: n }, (_, i) => finishIndex(slug, i))
  return `
    const int materials[${n}]=int[](${ids.join(",")});
    int finishOf(float part){
      return part>=0. && part<${n}. ? materials[int(part)] : ${finishIndex(slug, -1)};
    }`
}

export const finish = `
uniform highp sampler3D volume;
uniform sampler2D illustration;
${pencil}
${finishes.map((name, i) => "const int " + name.toUpperCase() + "=" + i + ";").join("\n")}

vec4 paint(vec3 point){
  return texture(volume,point/64.);
}

// Lif demetleri boyunca iki farklı kalınlıkta, kesintili kalem izleri.
float strands(vec3 q, float width){
  vec3 t=q*vec3(.22,width,width);
  return paint(t).r-.5 + .63*(paint(t*vec3(.52,.32,.32)).g-.5);
}

vec3 surfaceColor(vec3 color, int kind, vec3 point, vec3 axis, vec3 along, vec3 N, float light){
  float shine=max(0.,dot(N,normalize(vec3(-.29,.49,1.))));
  float edge=1.-N.z;
  float footprint=max(length(dFdx(point)),length(dFdy(point)));
  float fine=1.-smoothstep(.18,.62,footprint);
  vec2 wash=paint(point*.128).rg-.5;
  vec2 fleck=paint(point*.53).rg-.5;
  vec3 q=point+vec3(wash,fleck.x)*vec3(1.7,1.7,.42);
  vec2 dust=paint(q*2.9).rg-.5;
  // İkinci açı, geniş ve düz kesitlerde kalem izlerinin ayna simetrisini kırar.
  vec3 turned=vec3(.8*q.y+.6*q.x,.6*q.y-.8*q.x,q.z);
  float pen=.72*strokes(q,axis)+.54*strokes(turned*1.27+vec3(4.,2.,.9),axis);
  float gloss=.25, hardness=19., tooth=.78, detail=0.;
  vec3 pigment=vec3(.94,1.,1.14);
  vec3 accent=vec3(0.);
  vec3 fiber=along+vec3(0.,wash.x+.21*fleck.x,wash.y+.18*fleck.y);
  // Kimya atlası. Tarama nesnenin yerel koordinatlarını, ışık ise kamerayı izler.
  if(kind==ATOMIC || kind==ORBITAL){
    bool cloud=kind==ORBITAL;
    float speck=paint(q*(cloud?2.3:3.6)).b;
    float bloom=pow(max(0.,dot(N,normalize(vec3(.61,-.49,.42)))),4.);
    detail=.084*fleck.y+.073*dust.y*fine+.074*wash.x;
    detail-=(cloud?.23:.086)*(1.-smoothstep(.05,.29,speck))*fine;
    accent=vec3(.12,.16,.2)*bloom+vec3(.12,.13,.16)*pow(edge,2.);
    gloss=cloud?.26:.58; hardness=cloud?13.:32.; tooth=cloud?1.12:.86;
  }else if(kind==ALLOY){
    float mill=strands(fiber,4.2);
    float band=.5+.5*sin(11.*N.x+4.*N.y+wash.y*.4);
    detail=.14*mill*(.22+.78*fine)+.052*fleck.y+.13*(band-.5);
    accent=vec3(.18,.17,.13)*pow(band,7.)+vec3(.05,.086,.13)*edge;
    gloss=.63; hardness=57.; tooth=.55;
  }else if(kind==CRYSTAL){
    vec4 grain=paint(q*.91);
    float split=1.-smoothstep(.0,.11,grain.a);
    detail=.14*grain.r-.07+.066*fleck.x+.08*dust.y*fine;
    accent=vec3(.12,.13,.17)*(edge+split*.64);
    gloss=.58; hardness=49.; tooth=.74;
  }else if(kind==ENAMEL){
    detail=.072*fleck.y+.09*wash.x+.06*dust.y*fine;
    accent=vec3(.05,.07,.09)*edge;
    gloss=.42; hardness=37.; tooth=.78;
  }else if(kind==GLASS || kind==SOLUTION){
    float streak=pow(max(0.,1.-abs(N.x+.63)*5.),3.);
    vec2 ripple=paint(point*vec3(.28,2.4,.4)+.13*vec3(fleck,dust.x)).rg-.5;
    detail=kind==GLASS?.028*fleck.y:.13*ripple.x+.2*smoothstep(.23,.48,ripple.y)+.075*wash.y;
    accent=vec3(.28,.33,.35)*(streak+.53*pow(edge,2.));
    gloss=.77; hardness=51.; tooth=kind==GLASS?.17:.62;
  }else if(kind==BONE){
    // Peteksi sünger doku modelin kesitinde bulunur. Dış kabukta seyrek küçük gözenekler kalır.
    float pore=paint(q*3.6).b;
    detail=.082*strands(fiber,1.8)+.075*fleck.x;
    detail+=fine*(.052*(1.-smoothstep(.18,.34,pore))-.28*(1.-smoothstep(.09,.23,pore)));
    accent=vec3(.016,.002,-.031)+wash.y*vec3(.025,.06,.14);
    gloss=.14;
  }else if(kind==CARTILAGE){
    float nest=paint(q*1.9).b;
    detail=.09*fleck.y-.09*(1.-smoothstep(.09,.27,nest));
    accent=vec3(.02,.068,.094)*edge;
    gloss=.39; tooth=.53;
  }else if(kind==MUSCLE || kind==HEART || kind==TENDON || kind==NERVE || kind==WOOD || kind==PETAL){
    if(kind==HEART){
      fiber.y+=.34*along.x+1.58*sin(.17*along.x+.093*along.z);
      fiber.z+=.21*along.x+.78*sin(.32*along.y);
      pigment=vec3(1.,.72,.52);
      gloss=.34;
    }else if(kind==WOOD){
      fiber.yz+=.46*fleck;
      gloss=.08;
      pigment=vec3(1.,.92,.53);
    }else if(kind==PETAL){
      fiber.yz/=1.+.027*abs(along.x);
      accent=vec3(.052,.018,.012)*wash.x;
      tooth=.55;
    }else if(kind==TENDON){
      fiber.yz+=.13*sin(.74*along.x+.26*along.yz);
      gloss=.46;
    }else if(kind==NERVE){
      gloss=.35; tooth=.57;
    }
    float strength=kind==MUSCLE?.32:kind==NERVE?.14:kind==PETAL?.18:.23;
    detail=strength*strands(fiber,kind==WOOD?1.9:3.65)*(.35+.65*fine);
    detail+=.074*paint(fiber*vec3(.065,.73,.73)).g-.037;
  }else if(kind==VESSEL || kind==MEMBRANE){
    bool film=kind==MEMBRANE;
    gloss=film?.45:.39; hardness=film?34.:22.;
    tooth=film?.48:.56;
    detail=film?.046*fleck.x+.054*dust.x*fine:.1*strands(fiber,2.);
    accent=(film?vec3(.095,.127,.146):vec3(.07,.026,.018))*edge*edge;
  }else if(kind==ORGAN || kind==GLAND || kind==LUNG || kind==FAT || kind==SKIN || kind==LEAF){
    vec4 clusters=paint(q*(kind==LUNG?1.42:kind==FAT?1.4:kind==SKIN?3.8:2.1)+.26*vec3(fleck,dust.x));
    float seam=1.-smoothstep(.045,.26,clusters.a);
    float lobe=.53-clusters.b;
    float line=1.-smoothstep(.0,.035,abs(fleck.x+.074*dust.y));
    float capillary=line*smoothstep(-.18,.36,wash.y)*fine;
    if(kind==LEAF){
      detail=.14*fleck.y+.095*dust.x*fine;
      accent=vec3(.17,.18,.048)*(seam+.56*line)*(.58+wash.x);
      gloss=.16;
    }else if(kind==SKIN){
      detail=.095*fleck.x-fine*(.066*seam+.128*(1.-smoothstep(.1,.24,clusters.b)));
      accent=wash.x*vec3(.045,.12,.087);
      gloss=.17;
    }else if(kind==FAT){
      detail=lobe*.21-.12*seam;
      gloss=.38;
    }else{
      float scale=kind==ORGAN?.25:kind==LUNG?.68:1.;
      detail=scale*(lobe*.13-seam*(kind==LUNG?.104:.084))+.072*fleck.y;
      if(kind==LUNG)detail+=.09*(paint(q*4.3).a-.5)*fine;
      accent=-vec3(.047,.204,.157)*capillary+vec3(.035,.082,.097)*wash.y;
      gloss=kind==LUNG?.22:.36;
    }
  }else if(kind==CELL || kind==NUCLEUS || kind==FUNGUS){
    bool cap=kind==FUNGUS;
    float spot=paint(q*(cap?1.77:3.1)).b;
    float granule=1.-smoothstep(.1,.27,spot);
    if(cap){
      detail=.096*fleck.y+.19*granule-.048*(1.-smoothstep(.23,.32,spot));
      gloss=.16;
    }else if(kind==NUCLEUS){
      detail=.16*fleck.y-.18*granule*fine+.11*dust.y*fine;
    }else{
      detail=.075*fleck.x+(.084*dust.y-.105*granule)*fine;
      accent=vec3(.038,.078,.072)*edge;
      gloss=.35;
    }
  }else if(kind==WATER){
    vec2 ripple=paint(q*vec3(.22,1.6,1.3)).rg-.5;
    detail=.089*ripple.x+.165*smoothstep(.25,.49,ripple.y);
    gloss=.51; hardness=42.; tooth=.24;
    accent=vec3(.12,.14,.16)*edge*edge;
  }else if(kind==SOIL){
    detail=.205*fleck.x+.18*dust.x*fine+.13*wash.y;
    gloss=.045; tooth=1.09;
  }else if(kind==SHELL){
    detail=.112*fleck.y+.075*(paint(q*2.2).a-.5);
    gloss=.46; hardness=37.;
  }else if(kind==PROTEIN || kind==MOLECULE){
    bool atom=kind==MOLECULE;
    tooth=atom?.29:.55;
    gloss=atom?.53:.33;
    hardness=atom?26.:15.;
    detail=atom?0.:.073*fleck.y+.046*dust.x*fine;
    accent=vec3(.056,.047,.043)*edge;
  }else{
    tooth=.32; gloss=.16;
  }
  vec3 c=mix(color,vec3(1.,.99,.96),.15*light*light+gloss*pow(shine,hardness));
  c*=1.-vec3(.42,.61,.68)*pow(1.-light,1.22);
  c+=accent+detail*pigment;
  float grain=texture2D(paper,gl_FragCoord.xy/256.).r-.5;
  c+=tooth*(pen*vec3(.89,1.16,1.33)+.059*grain+.074*wash.x+.041*dust.y*fine);
  return c;
}
`
