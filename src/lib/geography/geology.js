import * as T from "three"
import { block } from "./block"
import { arrow } from "./shapes"
import {
  depths,
  speeds,
  station,
  arrivals,
  arrivedCount,
  arrivalText,
  seaFloor,
  slab,
  fold,
  trench,
} from "./processes"

const red = 0xbf4024,
  blue = 0x1664af
function plates(mode) {
  const group = new T.Group()
  const z = 1.48
  const divergent = mode === 1,
    lateral = mode === 2
  const sample = (x, z) => {
    if (lateral)
      return [0.1 + 0.075 * Math.sin(4 * z + x) * Math.cos(x * 4) + 0.04 * Math.cos(10 * x + 5 * z), 10, 0.35]
    return [seaFloor(mode, x, z), 10, 0, slab(x)]
  }
  const strata = lateral
    ? `
   if(abs(x)<.014)col=vec3(.22,.12,.1);
 `
    : `
   float below=sectionData.x-y;
   vec3 mantle=mix(vec3(.73,.23,.12),vec3(.99,.67,.3),.5+.27*sin(6.*y+sin(x*4.))+.2*stain.g);
   vec3 plate=mix(vec3(.18,.2,.27),vec3(.47,.49,.54),.5+.25*sin(34.*y+5.*x)+.2*stain.x);
   vec3 crust=vec3(.67,.47,.32)+.061*cos(51.*y+3.*x);
   ${
     divergent
       ? `
     float depth=(.14+.64*smoothstep(.0,2.6,abs(x)));
     col=below<depth?plate:mantle;
     if(below<.11)col=crust;
     if(abs(x)<.065+.14*smoothstep(.4,1.9,below))col=vec3(1.,.37+.45*grit.x,.06);
   `
       : `
     float under=sectionData.y-y;
     col=mantle;
     if(under<0. && x> -1.05 && below<1.06)col=below<.43?crust:plate;
     if(under>=0. && under<.56)col=under<.094?vec3(.75,.58,.41):plate;
     if(x< -1.05 && under<0.)col=vec3(.72,.57,.4);
     if(x> .42 && y> -1.71 && abs(x-1.17-.034*cos(9.*y))<.047+.17*exp(-pow(abs(3.*(y+1.28)),2.)))col=vec3(.99,.32+.42*stain.x,.065);
   `
   }
 `
  const surface = lateral
    ? `
   if(abs(x)<.032)col=vec3(.24,.12,.08);
   if(abs(z-.34*sin(x*2.)-sign(x)*.54)<.071)col=vec3(.95,.8,.47);
 `
    : `
   float sea=${divergent ? "1." : "1.-smoothstep(-.47,-.23,x)"};
   vec3 floorColor=mix(vec3(.095,.29,.49),vec3(.23,.76,.78),smoothstep(-.8,.3,y));
   col=mix(col,floorColor,sea);
   ${divergent ? "if(abs(x)<.063) col=vec3(1.,.41,.09);" : "col=mix(col,vec3(.65,.43,.31),smoothstep(.48,1.18,y));"}
 `
  const solid = block({ sample, front: z, bottom: lateral ? -1 : -2.46, steps: 206, strata, surface })
  group.add(solid)
  if (lateral) {
    arrow(
      group,
      [
        [-1.42, 0.56, 1.16],
        [-1.42, 0.56, -1.9],
      ],
      red,
      0.069,
    )
    arrow(
      group,
      [
        [1.42, 0.56, -1.9],
        [1.42, 0.56, 1.16],
      ],
      red,
      0.069,
    )
  } else if (divergent) {
    for (const sign of [-1, 1])
      arrow(
        group,
        [
          [sign * 0.25, 1.01, 0],
          [sign * 2.31, 1.01, 0],
        ],
        red,
        0.066,
      )
  } else {
    arrow(
      group,
      [
        [-2.89, 0.61, 0],
        [-1.22, 0.61, 0],
      ],
      red,
      0.06,
    )
    arrow(
      group,
      [
        [3, 1.08, 0],
        [1.92, 1.08, 0],
      ],
      red,
      0.06,
    )
  }
  const on = (name, x, where, note) => [name, [x, sample(x, where)[0], where], note]
  return {
    group,
    solid,
    home: lateral ? [-0.35, 0.75] : [-0.24, 0.31],
    pins: [
      [
        on(
          "Okyanus hendeği",
          trench,
          1.46,
          "Okyanusal levha bükülerek diğer levhanın altına dalar. Sınır boyunca derin bir hendek uzanır.",
        ),
        [
          "Dalan levha",
          [0.22, slab(0.22) - 0.22, z],
          "Soğuk ve yoğun okyanusal levha mantoya doğru iner. Açığa çıkan su, üstteki manto kesiminde kısmi erimeyi kolaylaştırır.",
        ],
        on(
          "Volkan kuşağı",
          1.17,
          1.46,
          "Dalan levhanın üzerinde oluşan magmanın yüzeye çıkmasıyla volkanlar gelişebilir.",
        ),
      ],
      [
        on("Okyanus sırtı", 0.31, 1.46, "Uzaklaşma sınırı boyunca uzanan deniz altı dağ zinciridir."),
        [
          "Yükselen magma",
          [0, -1.16, z],
          "Yükselen mantonun basıncı azalır. Kısmi erimeyle oluşan magma soğuduğunda yeni okyanusal kabuk meydana gelir.",
        ],
        [
          "Okyanusal levha",
          [2.3, -0.78, z],
          "Okyanus tabanı sırt ekseninden uzaklaşırken soğur. Levhanın kalınlığı artar.",
        ],
      ],
      [
        on("Birinci levha", -2.03, 0.61, "İki levha sınır boyunca birbirine göre yanal hareket eder."),
        on(
          "Dönüşüm fayı",
          0,
          -0.47,
          "Transform fay da denir. Burada levha alanı üretilmez veya tüketilmez. Sıkışıp kilitlenen kesimlerde gerilim birikebilir.",
        ),
        on(
          "İkinci levha",
          1.9,
          0.31,
          "Açık renkli şerit önceden bitişik olan bir yüzey izidir. Yatay ötelenmeye dikkat et.",
        ),
      ],
    ][mode],
    caption: [
      ["Yaklaşan levhalar", "Soldaki okyanusal levhanın kıta kenarında nasıl büküldüğünü kesitten izle."],
      [
        "Uzaklaşan levhalar",
        "Deniz suyu kaldırıldı. Sırtın ortasında oluşan yeni okyanus tabanı iki yana taşınır.",
      ],
      [
        "Yanal hareket",
        "Oklar göreli hareketi gösterir. Açık renkli yüzey izinin sınırda ne kadar ötelendiğine bak.",
      ],
    ][mode],
    question: [
      [
        "Bu örnekte hangisi diğer levhanın altına dalar?",
        "Okyanusal levha",
        "Kıtasal levha",
        0,
        "Soğuk okyanusal levhanın yoğunluğu daha yüksektir.",
      ],
      [
        "Sırt ekseninden uzaklaştıkça okyanus tabanının yaşı nasıl değişir?",
        "Azalır",
        "Artar",
        1,
        "Yeni kabuk sırt ekseninde oluşur.",
      ],
      [
        "Transform sınırda levhaların göreli hareketi nasıldır?",
        "Yanal",
        "Birbirinden uzak",
        0,
        "Levhalar sınır boyunca birbirinin yanından kayar.",
      ],
    ][mode],
  }
}
function folds(mode) {
  const group = new T.Group(),
    front = 1.56
  const sample = (x, z) => {
    const offset = fold(x, z)
    const weather = 0.045 * Math.sin(6 * z + 4 * x) + 0.016 * Math.cos(16 * x - 11 * z)
    return [(mode ? -0.23 + 0.1 * offset : 0.64 + offset) + weather, 10, 0, offset]
  }
  const bedding = `
   float layer=y-sectionData.y+grain*.46;
   vec3 bed=mix(vec3(.55,.22,.14),vec3(.99,.8,.49),smoothstep(-.26,.26,sin(13.*layer)));
   bed=mix(bed,vec3(.22,.36,.38),smoothstep(.4,.6,cos(7.*layer)));
   bed*=.95+.044*sin(74.*layer);
   col=bed;
 `
  const solid = block({ sample, front, bottom: -1.92, strata: bedding, surface: mode ? bedding : "" })
  group.add(solid)
  if (!mode)
    for (const sign of [-1, 1])
      arrow(
        group,
        [
          [3.11 * sign, 1.62, 0],
          [1.83 * sign, 1.62, 0],
        ],
        red,
        0.056,
      )
  const left = -1.35 - 0.11 * Math.sin(front * 1.7),
    right = left + 2.7
  return {
    group,
    solid,
    home: [-0.22, mode ? 0.42 : 0.21],
    pins: [
      [
        "Antiklinal",
        [left, mode ? -0.51 : 0.88, front],
        "Bu örnekte yukarı doğru kemer yapan kıvrımdır. Çekirdek kısmında daha yaşlı tabakalar bulunur.",
      ],
      [
        "Senklinal",
        [right, -1.06, front],
        "Aşağı doğru çanak biçimi alan kıvrımdır. Çekirdeğinde daha genç tabakalar yer alır.",
      ],
      mode
        ? [
            "Aşınma yüzeyi",
            [0.16, sample(0.16, -0.94)[0], -0.94],
            "Farklı tabakalar aşınmayla aynı yüzeyde açığa çıkar. Yeryüzündeki her tepe bir antiklinal değildir.",
          ]
        : [
            "Kıvrım kanadı",
            [0, 0.34, front],
            "Kıvrımın eğimli bölümüdür. Renkli bir tabakayı bir kemerden komşu çanağa kadar izle.",
          ],
    ],
    caption: mode
      ? [
          "Aynı kıvrımlar, farklı yüzey",
          "Kesitteki tabaka sınırlarının düzleşen yüzeyde nerede ortaya çıktığını bul.",
        ]
      : [
          "Yatay sıkışma",
          "Okların yönüne bak. Tabakalar kırılmadan büküldüğünde kemerler ve çanaklar oluşabilir.",
        ],
    question: mode
      ? [
          "Yüzey düzleştiğinde alttaki kıvrımlar da yok olur mu?",
          "Evet",
          "Hayır",
          1,
          "Aşınma alttaki kıvrımlı tabakaları açığa çıkarabilir.",
        ]
      : [
          "Yukarı doğru kemer yapan kıvrım hangisidir?",
          "Antiklinal",
          "Senklinal",
          0,
          "Bu devrilmemiş kıvrımın merkezinde yaşlı tabakalar bulunur.",
        ],
  }
}

// Bir model birimi 10 km. Ön kesitteki kaynak ve istasyon aynı düşey düzlemde.
function quake(mode) {
  const group = new T.Group(),
    depth = depths[mode] / 10,
    focus = -0.68,
    x = focus + station / 10
  const time = { value: 0 }
  const solid = block({
    sample: () => [0],
    front: 0,
    bottom: -2.26,
    steps: 20,
    extras: { seconds: time },
    overlay: `
    if(axis.y>.99 || (axis.z>.99 && abs(z)<.01)){
      vec3 delta=p-vec3(${focus},${-depth},0.);
      float distanceKm=10.*length(delta);
      if(axis.z>.99){
        if(abs(delta.x+.63*delta.y)<.024)col=vec3(.27,.09,.06);
        if(delta.y>0.&&abs(delta.x)<.012&&sin(54.*y)>0.)col=vec3(1.);
      }
      vec2 sep=abs(vec2(distanceKm)-seconds*vec2(${speeds[0].toFixed(1)},${speeds[1]}));
      if(seconds>0.){
        col=mix(col,vec3(.04,.28,.85),1.-smoothstep(.12,.23,sep.x));
        col=mix(col,vec3(1.,.44,.04),1.-smoothstep(.12,.23,sep.y));
      }
    }`,
  })
  group.add(solid)
  function marker(pos, color, radius) {
    const obj = new T.Mesh(new T.SphereGeometry(radius, 36, 20), new T.MeshBasicMaterial({ color }))
    obj.position.set(...pos)
    group.add(obj)
    return obj
  }
  marker([focus, -depth, 0], 0xa12016, 0.093)
  marker([focus, 0, 0], 0xffeaac, 0.078)
  const sensor = marker([x, 0, 0], 0x242322, 0.086)
  const times = arrivals(mode)
  const [p, s] = times.map(arrivalText)
  const model = {
    group,
    solid,
    home: [-0.24, 0.31],
    control: {
      label: "Süre",
      min: 0,
      max: 60,
      initial: 17,
      format: (v) => (v / 10).toFixed(1).replace(".", ",") + " sn",
    },
    pins: [
      [
        "İç merkez",
        [focus, -depth, 0],
        "Deprem sırasında kırılmanın başladığı odak noktasıdır. Koyu çizgi fay düzleminin kesitidir.",
      ],
      [
        "Dış merkez",
        [focus, 0, 0],
        "İç merkezin tam üzerinde, yeryüzündeki noktadır. Kesikli beyaz çizgi odak derinliğini gösterir.",
      ],
      [
        "İstasyon",
        [x, 0, 0],
        "Dış merkezden 12 km uzakta. Mavi P dalgası boyuna, turuncu S dalgası enine titreşim taşır.",
      ],
    ],
    update(t) {
      time.value = t / 10
      const count = arrivedCount(times, time.value)
      sensor.material.color.set([0x242322, blue, 0xed7310][count])
      model.caption = [
        ["Dalgalar istasyona henüz ulaşmadı.", "P dalgası ulaştı.", "İki dalga da ulaştı."][count],
        "İstasyona yaklaşık varış süreleri mavi P için " + p + " sn, turuncu S için " + s + " sn.",
      ]
    },
    question: mode
      ? [
          "Aynı istasyonda odak derinliği artarsa bu örnekte P ve S arasındaki süre farkı nasıl değişir?",
          "Artar",
          "Azalır",
          0,
          "Yol uzadıkça hız farkı sebebiyle varış zamanları arasındaki fark da büyür.",
        ]
      : [
          "Hangi dalga istasyona önce varır?",
          "S dalgası",
          "P dalgası",
          1,
          "P dalgası aynı ortamda S dalgasından daha hızlıdır.",
        ],
  }
  return model
}
export const earthProcesses = { levhalar: plates, kivrimlar: folds, "deprem-dalgalari": quake }
