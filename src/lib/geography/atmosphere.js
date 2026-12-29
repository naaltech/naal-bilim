import * as T from "three"
import { block } from "./block"
import { arrow, stroke } from "./shapes"
import { noon, spiral, breezeNight } from "./processes"
import { rad } from "./science"
const cool = 0x1168ad,
  warm = 0xcb5026
const number = (x) => x.toLocaleString("tr", { maximumFractionDigits: 2 })
function shadow(mode) {
  const group = new T.Group()
  const solid = block({
    sample: () => [0, 10, 0.74],
    left: -3.4,
    right: 3.4,
    front: 1.72,
    back: -1.72,
    bottom: -0.43,
    steps: 30,
  })
  group.add(solid)
  const box = (size, pos, color) => {
    const obj = new T.Mesh(new T.BoxGeometry(...size), new T.MeshBasicMaterial({ color }))
    obj.position.set(...pos)
    group.add(obj)
    return obj
  }
  const foot = -0.74
  const shade = box([1, 0.014, 0.083], [foot, 0.007, 0], 0x2c3241)
  for (let i = 0; i < 10; i++) box([0.046, 0.1, 0.068], [foot, 0.05 + 0.1 * i, 0], i % 2 ? 0x423127 : 0xfbf2dc)
  for (let i = 0; i <= 35; i++) {
    const length = i % 10 === 0 ? 0.35 : i % 5 === 0 ? 0.23 : 0.12
    box([0.014, 0.018, length], [foot + i / 10, 0.009, 0.41 + length / 2], 0x342e25)
  }
  stroke(
    group,
    [
      [foot, 0.012, 0.41],
      [foot + 3.5, 0.012, 0.41],
    ],
    0x342e25,
    0.01,
  )
  arrow(
    group,
    [
      [1.92, 0.024, -1.12],
      [2.91, 0.024, -1.12],
    ],
    0x245846,
  )
  const rays = new T.Group()
  for (const dz of [-0.63, 0, 0.63]) {
    arrow(
      rays,
      [
        [-2.05, 0, dz],
        [-0.045, 0, dz],
      ],
      0xe89b13,
      0.024,
    )
  }
  rays.position.set(foot, 1, 0)
  group.add(rays)
  const beam = stroke(
    group,
    [
      [0, 0, 0],
      [1, 0, 0],
    ],
    0xd77712,
    0.012,
  )
  beam.position.set(foot, 1, 0)
  const model = {
    group,
    solid,
    home: [-0.24, 0.43],
    control: { label: "Enlem", min: 25, max: 50, initial: 41, format: (v) => v + "° K" },
    pins: [
      ["Güneş ışını", [], "Işınların yatay yüzeyle yaptığı açı büyüdükçe aynı çubuğun gölgesi kısalır."],
      [
        "1 m çubuk",
        [foot, 0.68, 0],
        "Çubuk zemine diktir. Her renk dilimi ve zemindeki her küçük aralık 10 cm’dir.",
      ],
      ["Gölge ucu", [], "Çubuğun tepesine değen ışının zemine ulaştığı noktadır. Yeşil ok kuzeyi gösterir."],
    ],
    update(lat) {
      const { length, altitude } = noon(mode, lat)
      const a = altitude * rad
      rays.rotation.z = beam.rotation.z = -a
      beam.scale.x = Math.hypot(1, length)
      shade.scale.x = length
      shade.position.x = foot + length / 2
      model.pins[0][1] = [foot - 1.53 * Math.cos(a), 1 + 1.53 * Math.sin(a), 0]
      model.pins[2][1] = [foot + length, 0.02, 0]
      model.caption = [
        "Öğle gölgesi " + number(length * 100) + " cm",
        "Güneş ufkun " + number(altitude) + "° üzerinde. Aynı enlemde diğer tarihleri de dene.",
      ]
    },
    question: [
      [
        "41° kuzeyde öğle gölgesi hangi gün daha kısadır?",
        "21 Haziran",
        "21 Aralık",
        0,
        "Haziran gün dönümünde öğle Güneşi daha yüksektedir.",
      ],
      [
        "Ekinoksta 45° kuzeyde 1 m’lik çubuğun öğle gölgesi kaç metredir?",
        "2 m",
        "1 m",
        1,
        "Güneş’in yükseklik açısı 45° olur. Dik üçgenin dik kenarları eşittir.",
      ],
      [
        "21 Aralık’ta öğle gölgesi hangi enlemde daha uzundur?",
        "25° K",
        "50° K",
        1,
        "Kuzeye gittikçe öğle Güneşi ufka yaklaşır.",
      ],
    ][mode],
  }
  return model
}

function breeze(mode) {
  const night = Boolean(mode)
  const group = new T.Group()
  const coastline = (x, z) => {
    const d = x - 0.23 * Math.sin(z * 1.62) - 0.085 * Math.cos(4 * z)
    return [
      Math.max(0, Math.min(0.32, 0.38 * d)) *
        (1 + 0.23 * Math.sin(3 * x + z) * Math.cos(2 * z) + 0.08 * Math.sin(11 * z + 3 * x)),
      d,
      1 - Math.min(1, Math.abs(d) * 1.7),
    ]
  }
  const solid = block({ sample: coastline, bottom: -0.64, front: 2, back: -2, night })
  group.add(solid)
  const { rising: r, sinking: s } = breezeNight(night)
  arrow(
    group,
    [
      [s, 0.95, 0],
      [s * 0.64, 0.77, 0],
      [0, 0.7, 0],
      [r * 0.64, 0.77, 0],
      [r, 0.94, 0],
    ],
    cool,
    0.055,
  )
  arrow(
    group,
    [
      [r * 1.04, 1, 0],
      [r * 1.12, 1.7, 0],
      [r, 2.47, 0],
    ],
    warm,
    0.052,
  )
  arrow(
    group,
    [
      [r * 0.92, 2.54, 0],
      [r * 0.52, 2.74, 0],
      [0, 2.82, 0],
      [s * 0.55, 2.74, 0],
      [s * 0.94, 2.53, 0],
    ],
    warm,
    0.05,
  )
  arrow(
    group,
    [
      [s, 2.42, 0],
      [s * 1.12, 1.72, 0],
      [s * 1.04, 1.06, 0],
    ],
    cool,
    0.052,
  )
  const disk = new T.ShaderMaterial({
    vertexShader: `varying vec3 n; void main(){n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 n;
    void main(){
     vec3 p=normalize(n);
     float light=dot(p,normalize(vec3(.89,.27,.18)));
     float grain=sin(13.*p.x+cos(p.y*9.))*cos(10.*p.y+sin(16.*p.z));
     vec3 moon=mix(vec3(.2,.26,.42),vec3(.94,.85,.56),smoothstep(-.02,.06,light))+.05*grain;
     vec3 sun=vec3(.99,.61+.21*abs(p.z),.08)+.027*grain;
     gl_FragColor=vec4(${night ? "moon" : "sun"},1.);
    }`,
  })
  const sun = new T.Mesh(new T.SphereGeometry(0.31, 40, 24), disk)
  sun.position.set(-2.68, 3, -0.82)
  group.add(sun)
  if (!night)
    for (let i = 0; i < 12; i++) {
      const pt = (d) => [-2.68 + d * Math.cos((i * Math.PI) / 6), 3 + d * Math.sin((i * Math.PI) / 6), -0.82]
      stroke(group, [pt(0.405), pt(0.54)], 0xf5b225, 0.022)
    }
  return {
    group,
    solid,
    home: [-0.18, 0.32],
    pins: [
      [
        night ? "Kara meltemi" : "Deniz meltemi",
        [0, 0.7, 0],
        "Rüzgâr geldiği yere göre adlandırılır. Mavi ok yüzeye yakın hava akımını gösterir.",
      ],
      [
        "Yükselen hava",
        [r * 1.12, 1.7, 0],
        (night ? "Gece deniz" : "Gündüz kara") + " görece sıcaktır. Üzerindeki hava ısınarak yükselir.",
      ],
      [
        "Dönüş akımı",
        [0, 2.82, 0],
        "Yukarıdaki hava, yüzeydeki meltemin ters yönünde hareket ederek dolaşımı tamamlar.",
      ],
    ],
    caption: night
      ? ["Karadan denize", "Gece kara daha hızlı soğur. Yüzeye yakın serin hava denize yönelir."]
      : ["Denizden karaya", "Gündüz kara daha hızlı ısınır. Yüzeye yakın serin hava karaya yönelir."],
    question: night
      ? [
          "Gece hangi yüzey daha çabuk soğur?",
          "Deniz",
          "Kara",
          1,
          "Karalar denizlere göre daha çabuk ısınıp soğur.",
        ]
      : [
          "Deniz meltemi yüzeyde nereye doğru eser?",
          "Karaya",
          "Denize",
          0,
          "Rüzgâr denizden gelir ve kıyıdan içeriye yönelir.",
        ],
  }
}

function pressure(mode, hemisphere) {
  const high = mode === 1
  const group = new T.Group()
  const solid = block({
    sample: (x, z) => [
      0.025 * Math.sin(x * 5 + z) * Math.cos(z * 3) + 0.015 * Math.sin(x * 13 + z * 14),
      10,
      0.36,
    ],
    back: -2.9,
    front: 2.9,
    bottom: -0.57,
    steps: 100,
  })
  group.add(solid)
  const color = high ? cool : warm
  const clockwise = high === (hemisphere === 1)
  const turn = clockwise ? "saat yönünde" : "saat yönünün tersine"
  for (const r of [0.74, 1.48, 2.22])
    stroke(
      group,
      Array.from({ length: 97 }, (_, i) => [
        r * Math.cos((i * Math.PI) / 48),
        0.058,
        r * Math.sin((i * Math.PI) / 48),
      ]),
      0x364939,
      0.014,
    )
  for (let i = 0; i < 6; i++) {
    const pts = Array.from({ length: 10 }, (_, k) => spiral(high, hemisphere, (i * Math.PI) / 3, k * 0.09))
    pts.push(spiral(high, hemisphere, (i * Math.PI) / 3, 1))
    arrow(group, pts, color, 0.047)
  }
  const vertical = [
    [0, 0.31, 0],
    [0, 2.43, 0],
  ]
  arrow(group, high ? vertical.reverse() : vertical, color, 0.073)
  const caption = high ? "dışarıya dağılır" : "merkeze yaklaşır"
  return {
    group,
    solid,
    home: [-0.22, 0.81],
    pins: [
      [
        high ? "Alçalıcı hava" : "Yükselici hava",
        [0, 1.72, 0],
        high
          ? "Alçalan hava sıkışıp ısınır. Bulut oluşumu genellikle zorlaşır."
          : "Yükselen hava genleşip soğur. Yeterli nem varsa bulut oluşabilir.",
      ],
      [
        "Yüzey rüzgârı",
        spiral(high, hemisphere, Math.PI, 0.48),
        "Yüzey rüzgârı basınç farkı, Coriolis etkisi ve sürtünmenin birlikte etkisiyle izobarları eğik keser.",
      ],
      [
        "İzobar",
        [2.22, 0.058, 0],
        "Aynı basınç değerine sahip noktaları birleştirir. Bu örnekte her halka ayrı bir basınç değerini temsil eder.",
      ],
    ],
    caption: [
      hemisphere === 1 ? "Kuzey Yarım Küre" : "Güney Yarım Küre",
      "Üstten bakıldığında rüzgâr " + turn + " dönerek " + caption + ".",
    ],
    question: [
      "Bu yarım kürede " + (high ? "yüksek" : "alçak") + " basınç çevresinde yüzey rüzgârı nasıl döner?",
      "Saat yönünde",
      "Saatin tersine",
      clockwise ? 0 : 1,
      "Rüzgâr " + turn + " dönerek " + caption + ".",
    ],
  }
}
export const atmosphere = { "gunes-golgesi": shadow, meltemler: breeze, "basinc-ruzgar": pressure }
