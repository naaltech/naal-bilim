import * as T from "three"
import { block, rockMaterial } from "./block"
import {
  deposits,
  anchorDepth,
  caveZ,
  ceiling,
  floor,
  limestone,
  trough,
  coast,
  spitZ,
  bridgeX,
} from "./processes"

function coasts(mode) {
  const group = new T.Group()
  const sample = (x, z) => coast(mode, x, z)
  const solid = block({ sample, steps: 220, bottom: -0.57 })
  group.add(solid)
  const pin = (name, x, z, text) => [name, [x, sample(x, z)[0], z], text]
  const sea = pin(
    "Açık deniz",
    1.69,
    1.94,
    "Dalgalar ve kıyı akıntıları kıyıdaki kum ve çakılları taşıyıp başka yerlerde biriktirebilir.",
  )
  return {
    group,
    solid,
    home: [-0.22, 0.94],
    pins: [
      [
        pin(
          "Kıyı oku",
          -0.7,
          spitZ(-0.7),
          "Kıyıya bir ucundan bağlı olan, diğer ucu suya doğru uzanan dar birikim şerididir.",
        ),
        pin(
          "Koy",
          -0.75,
          -0.31,
          "Denizin karaya doğru sokulduğu girintidir. Burada kıyı oku koyun ağzını kısmen kapatır.",
        ),
        pin("Açık geçit", 1.32, 0.57, "Koyun açık denizle bağlantısı henüz kesilmemiştir."),
      ],
      [
        pin(
          "Kıyı kordonu",
          0.28,
          spitZ(0.28),
          "Kıyı boyunca taşınan kum ve çakıllar koyun iki yakası arasına birikmiştir.",
        ),
        pin(
          "Lagün",
          -0.65,
          -0.32,
          "Kıyı kordonunun gerisinde kalan sığ su alanıdır. Denizle dar bir bağlantısı da olabilir.",
        ),
        sea,
      ],
      [
        pin(
          "Tombolo",
          bridgeX(-0.1),
          -0.1,
          "Dalgaların ve kıyı akıntılarının biriktirdiği malzeme adayı ana karaya bağlar. Buna saplı ada da denir.",
        ),
        pin("Eski ada", 0.35, 1.32, "Kara bağlantısı kurulmadan önce çevresi bütünüyle suyla kaplıydı."),
        pin("Ana kara", -1.27, -1.84, "Adayla bağlantıyı sağlayan alçak şeridin karadaki ucunu bul."),
      ],
    ][mode],
    caption: [
      ["Tek ucu karaya bağlı", "Kıyı okunun serbest ucundan karşı kıyıya kadar kalan açıklığa bak."],
      ["Kıyı set gölü", "Koy ile denizi birbirinden ayıran ince kum şeridini izle."],
      ["Bir ada karaya bağlanıyor", "İki yandaki denizi ayıran dar birikim şeridini bul."],
    ][mode],
    question: [
      ["Bu kıyı okunun kaç ucu karaya bağlıdır?", "Bir", "İki", 0, "Kıyı okunun serbest ucu suya uzanır."],
      [
        "Lagünü açık denizden hangi şekil ayırır?",
        "Kıyı kordonu",
        "Vadi",
        0,
        "Birikim şeridi bir koyun ağzını kapatabilir.",
      ],
      [
        "Bir adayı ana karaya bağlayan birikim şekli hangisidir?",
        "Lagün",
        "Tombolo",
        1,
        "Tombolo bir kara bağlantısıdır. Lagün ise bir su alanıdır.",
      ],
    ][mode],
  }
}

function glaciers(mode) {
  const group = new T.Group()
  const sample = (x, z) => {
    const { bed, ice, rubble } = trough(x, z)
    return [mode ? bed : Math.max(bed, ice), 10, rubble, mode ? -1 : ice - bed]
  }
  const solid = block({
    sample,
    steps: 230,
    bottom: -0.61,
    surface: `
   col=mix(vec3(.48,.61,.42),vec3(.44,.38,.34),smoothstep(.14,.68,rock+y*.14));
   if(f.y>.038) col=mix(vec3(.44,.31,.21),vec3(.83,.71,.58),grit.z);
   col=mix(col,vec3(.91,.96,.99),smoothstep(2.21,2.56,y+stain.y*.23));
   if(sectionData.y>0.){
     float seam=abs(sin(22.*z-6.*x*x+stain.y*.86));
     float fracture=(1.-smoothstep(.025,.23,seam))*smoothstep(.3,.65,stain.x);
     col=mix(vec3(.39,.73,.85),vec3(.94,.99,1.),.3+.56*stain.g);
     col-=fracture*vec3(.29,.17,.12);
   }
 `,
    strata: `
   if(sectionData.y>0. && y>sectionData.x-sectionData.y)col=vec3(.47,.78,.89)+.085*sin(y*32.+x);
 `,
  })
  group.add(solid)
  const pin = (name, x, z, text) => [name, [x, sample(x, z)[0], z], text]
  return {
    group,
    solid,
    home: [-0.22, 0.59],
    pins: mode
      ? [
          pin(
            "Vadi tabanı",
            0.16,
            1.92,
            "Derin ve geniş taban, buzulun aşındırdığı tekne vadinin ayırt edici özelliğidir.",
          ),
          pin(
            "Dik yamaç",
            -1.56,
            2.48,
            "Buz vadiyi hem derine hem yanlara doğru aşındırır. Vadi yanlarında dik yamaçlar kalabilir.",
          ),
          pin(
            "Yan moren",
            0.94 + 0.24 * Math.sin(0.52),
            0.4,
            "Buzul kenarında birikmiş farklı boylardaki kaya parçalarıdır. Buz eridikten sonra da yerlerinde kalabilirler.",
          ),
        ]
      : [
          pin(
            "Vadi buzulu",
            -0.2,
            -1.55,
            "Buz, yer çekimi etkisiyle yüksek kesimlerden vadi boyunca aşağıya hareket eder.",
          ),
          pin(
            "Buzul dili",
            0.24,
            1.51,
            "Buzulun vadinin aşağı kesimlerine sokulan uzantısıdır. Ucunun konumu buz akışına ve erimeye bağlıdır.",
          ),
          pin(
            "Yan moren",
            0.94 + 0.24 * Math.sin(0.52),
            0.4,
            "Buzulun kenarında taşınan veya biriken kaya parçalarıdır.",
          ),
        ],
    caption: mode
      ? ["Tekne vadi", "Ön kesitte geniş tabanı ve dik yamaçları izle. U biçimini çentik vadiyle karşılaştır."]
      : [
          "Buzun ilerleme yönü",
          "Buzul dilini yüksek kesimden vadi tabanına kadar izle. Sonra aynı vadiyi buz çekilince incele.",
        ],
    question: mode
      ? [
          "Buzulun açtığı tekne vadinin enine kesiti hangi harfe benzer?",
          "V",
          "U",
          1,
          "Buz vadiyi hem genişletir hem derinleştirir.",
        ]
      : [
          "Buzulun biriktirdiği malzemeye ne ad verilir?",
          "Moren",
          "Alüvyon",
          0,
          "Morenler kil boyutundan büyük kaya bloklarına kadar farklı malzemeler içerebilir.",
        ],
  }
}

function karst(mode) {
  const group = new T.Group()
  const top = block({
    sample: (x, z) => [limestone(x, z), 10, 0.61],
    front: mode ? 0 : 2.5,
    bottom: -2,
    base: mode ? ceiling : undefined,
    steps: 180,
    surface: `
     col=mix(vec3(.47,.53,.35),vec3(.86,.79,.62),.3+stain.y*.48+rock*.34);
     col-=.13*(1.-smoothstep(.01,.11,grit.a));
   `,
    strata: `
     col=mix(col,vec3(.82,.74,.57),.4);
     if(axis.y<-.01)col*=.52;
   `,
  })
  group.add(top)
  if (!mode)
    return {
      group,
      solid: top,
      home: [-0.26, 0.75],
      pins: [
        [
          "Dolin",
          [-0.86, limestone(-0.86, -0.52), -0.52],
          "Bu örnekte kireç taşının çözünmesiyle oluşan kapalı çukurdur. Yüzey suları buraya doğru toplanabilir.",
        ],
        [
          "Lapya",
          [2.0, limestone(2.0, 0.88), 0.88],
          "Suyun kireç taşını çözmesiyle açtığı küçük oluk ve yarıklardır. Görülebilmeleri için büyütüldüler.",
        ],
        [
          "Kireç taşı",
          [1.22, -0.41, 2.5],
          "Başlıca minerali kalsittir. Karbondioksit içeren suda zamanla çözünebilir.",
        ],
      ],
      caption: [
        "Çözünme şekilleri",
        "Yüzeydeki çanakla daha küçük olukları karşılaştır. Mağara görünümünde yerin altına bak.",
      ],
      question: [
        "Lapya oluşumunda hangi süreç etkilidir?",
        "Çözünme",
        "Buzul birikimi",
        0,
        "Hafif asitli su, kaya yüzeyinde küçük oluklar açabilir.",
      ],
    }
  const bottom = block({
    sample: () => [floor],
    bottom: -2,
    front: 0,
    steps: 124,
    surface: "col=vec3(.43,.32,.23)+.08*stain.r;",
    strata: "col=mix(col,vec3(.82,.74,.57),.4);",
  })
  group.add(bottom)
  const minerals = new T.Group()
  const mineral = rockMaterial({ surface: "col=vec3(.96,.8,.55)+.09*sin(y*23.+stain.r);" })
  mineral.defaultAttributeValues.field = [10, 0, 0]
  mineral.defaultAttributeValues.profile = [0, 0]
  // Merkeze doğru incelen, boyuna yivli damlataşlar.
  function deposit(x, z, down, length, radius) {
    const root = down ? ceiling(x, z) : floor
    const geometry = new T.CylinderGeometry(1, 1, 1, 40, 46)
    const p = geometry.attributes.position
    for (let i = 0; i < p.count; i++) {
      const t = down ? 0.5 - p.getY(i) : p.getY(i) + 0.5
      const a = Math.atan2(p.getZ(i), p.getX(i))
      const width =
        radius *
        (0.06 + Math.pow(1 - t, down ? 0.82 : 0.41)) *
        (1 + 0.09 * Math.cos(9 * a + 3 * t) + 0.05 * Math.sin(26 * t + 4 * a))
      p.setXYZ(i, width * p.getX(i), root + (down ? -1 : 1) * (length * t - anchorDepth), width * p.getZ(i))
    }
    geometry.computeVertexNormals()
    const mesh = new T.Mesh(geometry, mineral)
    mesh.position.set(x, 0, z)
    minerals.add(mesh)
  }
  for (let i = 0; i < 39; i++) {
    const x = 2.38 * Math.sin(i * 2.42),
      z = -0.83 - 0.33 * Math.cos(i * 1.77)
    const length = ceiling(x, z) - floor
    if (length > 0.55)
      deposit(
        x,
        z,
        i % 3 !== 0,
        length * (0.19 + 0.24 * Math.sin(i * 12) ** 2),
        0.064 + 0.05 * Math.cos(i) ** 2,
      )
  }
  const z = caveZ
  for (const { x, upper, lower, upperRadius, lowerRadius } of deposits) {
    deposit(x, z, true, upper, upperRadius)
    deposit(x, z, false, lower, lowerRadius)
  }
  const span = ceiling(1.5, z) - floor
  group.add(minerals)
  return {
    group,
    solid: top,
    home: [-0.19, 0.16],
    pins: [
      [
        "Sarkıt",
        [-1.34, ceiling(-1.34, z) - 0.54, z],
        "Tavandan damlayan suyun bıraktığı kalsiyum karbonatın birikmesiyle aşağıya doğru büyür.",
      ],
      [
        "Dikit",
        [0.19, floor + 0.61, z],
        "Yere düşen damlaların bıraktığı mineraller tabandan yukarıya doğru birikir.",
      ],
      [
        "Sütun",
        [1.5, floor + span * 0.54, z],
        "Karşılıklı gelişen bir sarkıt ve dikitin birleşmesiyle oluşabilir.",
      ],
    ],
    caption: [
      "Mağarada birikme",
      "Tavandan ve tabandan büyüyen damlataşları bul. Sağda ikisinin birleştiği sütunu incele.",
    ],
    question: [
      "Tabandan yukarı doğru gelişen damlataş hangisidir?",
      "Sarkıt",
      "Dikit",
      1,
      "Sarkıt tavandan sarkar. Dikit ise zeminden yükselir.",
    ],
  }
}
export const landforms = { kiyilar: coasts, buzullar: glaciers, karst }
