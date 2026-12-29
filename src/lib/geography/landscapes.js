import * as T from "three"
import { block } from "./block"
import { arrow } from "./shapes"
import { cone, volcanoField, lavaZ, delta, bend, valley, river, faultSlope, slip, ridge } from "./science"

function volcano(mode) {
  const group = new T.Group()
  const solid = block({
    sample: volcanoField,
    front: mode ? 2.5 : 0,
    bottom: -1.8,
    section: !mode,
    volcano: true,
    steps: 216,
  })
  group.add(solid)
  const crater = [
    "Krater",
    mode ? [0, cone(0, -0.4), -0.4] : [0, cone(0, 0), 0],
    "Püskürme ağzını çevreleyen çanak biçimli çukurdur.",
  ]
  const x = 1.56,
    z = lavaZ(x)
  return {
    group,
    solid,
    home: mode ? [0.4, 0.83] : [-0.26, 0.23],
    pins: mode
      ? [
          crater,
          [
            "Lav akıntısı",
            [x, cone(x, z), z],
            "Yüzeye ulaşan magmaya lav denir. Lav soğuyup katılaştığında yeni bir kayaç tabakası oluşur.",
          ],
          [
            "Volkan konisi",
            [-1.34, cone(-1.34, 0.64), 0.64],
            "Art arda gerçekleşen püskürmelerle lav ve kırıntılı malzeme üst üste birikir.",
          ],
        ]
      : [
          crater,
          ["Ana baca", [0, 0.7, 0], "Magmanın yüzeye doğru ilerleyebildiği ana kanaldır."],
          [
            "Magma haznesi",
            [-0.38, -1.03, 0],
            "Yer kabuğunda magmanın biriktiği bölgedir. Buradan ayrılan magma çatlaklara da sokulabilir.",
          ],
          [
            "Yan kol",
            [0.82, 0.48 * 0.82 + 0.12 - 0.032 * Math.sin(8.2), 0],
            "Magmanın ana kanaldan ayrılıp çevredeki kaya çatlaklarına ilerleyebildiği yoldur.",
          ],
        ],
    caption: mode
      ? ["Kraterden yamaca", "Lav akıntısını izle. Koninin içindeki tabakaları görmek için kesiti aç."]
      : [
          "Hazneden kratere",
          "Magmanın izleyebileceği yolları takip et. Bir etikete dokunarak ayrıntısını incele.",
        ],
    question: mode
      ? ["Yüzeye çıkan magmaya ne ad verilir?", "Lav", "Kül", 0, "Lav, yüzeye çıkan erimiş kayaç malzemesidir."]
      : [
          "Magmanın yüzeye ilerlediği ana kanal hangisidir?",
          "Krater",
          "Baca",
          1,
          "Krater ağızdaki çukurdur. Baca ise bir kanaldır.",
        ],
  }
}

function rivers(mode) {
  const group = new T.Group(),
    sample = (x, z) => river(mode, x, z)
  const solid = block({ sample, steps: 236, bottom: mode ? -0.79 : -0.69 })
  group.add(solid)
  const pin = (name, x, z, text) => [name, [x, sample(x, z)[0], z], text]
  const peak = Math.PI / 4.24
  return {
    group,
    solid,
    home: [-0.31, mode === 0 ? 0.56 : 0.91],
    pins: [
      [
        pin(
          "Vadi tabanı",
          valley(1.42),
          1.42,
          "Akarsuyun yatağını derine doğru aşındırmasıyla dar bir taban oluşabilir.",
        ),
        pin("Yamaç", -1.67, -0.96, "Yamaçlardan kopan malzeme akarsuya ulaşır ve akışla taşınabilir."),
        pin("Akarsu yatağı", valley(-1.4), -1.4, "Suyun içinde aktığı oluktur. Bu örnekte öne doğru alçalır."),
      ],
      [
        pin(
          "Dış kıyı",
          bend(peak) + 0.24,
          peak,
          "Akıntı genellikle dış kıyıda daha hızlıdır. Aşınan kıyı geriler.",
        ),
        pin("İç kıyı", bend(peak) - 0.34, peak, "Akıntının yavaşladığı iç kıyıda kum ve çakıl birikebilir."),
        pin(
          "Menderes",
          bend(-peak),
          -peak,
          "Yana aşınma ve birikmenin birlikte etkili olduğu akarsu büklümüdür.",
        ),
      ],
      [
        pin(
          "Dağıtım kolu",
          0.57 * (0.52 + 0.96) + delta(0.52),
          0.52,
          "Ana akarsu çatallanır. Kollar suyu ve taşıdığı malzemeyi farklı ağızlara ulaştırır.",
        ),
        pin(
          "Delta ovası",
          -0.66,
          0.98,
          "Taşınan tortuların kıyıda birikmesiyle denize doğru gelişen düzlüktür.",
        ),
        pin(
          "Deniz",
          1.86,
          1.89,
          "Akarsu denize ulaşınca akış hızı azalabilir. Tortuların bir kısmı dibe çöker.",
        ),
      ],
    ][mode],
    caption: [
      ["Derine aşınma", "Akarsuyun önünden bak. Dar taban ve iki dik yamaç V biçiminde bir kesit oluşturur."],
      ["Aynı kıvrım, iki farklı kıyı", "İç kıyıdaki açık renkli birikimi dıştaki dik kıyıyla karşılaştır."],
      [
        "Kıyıda birikme",
        "Akarsuyun kollara ayrıldığı yeri bul. Bu örnekte taşınan tortular kıyı çizgisini denize doğru ilerletir.",
      ],
    ][mode],
    question: [
      [
        "Çentik vadide hangi süreç baskındır?",
        "Derine aşınma",
        "Birikme",
        0,
        "Akarsu yatağını derinleştirir ve vadi kesiti V biçimini alır.",
      ],
      [
        "Menderesin hangi kıyısında genellikle birikme olur?",
        "Dış kıyı",
        "İç kıyı",
        1,
        "İç kıyıda akış genellikle daha yavaştır.",
      ],
      [
        "Kıyıdaki tortuları güçlü dalgalar uzaklaştırırsa delta oluşumu nasıl etkilenir?",
        "Kolaylaşır",
        "Zorlaşır",
        1,
        "Delta gelişebilmesi için kıyıda yeterince tortu kalmalıdır.",
      ],
    ][mode],
  }
}

function faults(mode) {
  const group = new T.Group()
  const sample = (x, z) => [
    0.033 * Math.sin(5 * x + 3 * z) + 0.016 * Math.cos(9 * z - 3 * x),
    Math.abs(z - 0.32 * Math.sin(2 * x)) - 0.093,
  ]
  const make = (left, right) => block({ left, right, sample, bottom: -2.16, steps: 76, cut: faultSlope(mode) })
  const base = make(-3.2, 0),
    top = make(0, 3.2)
  group.add(base, top)
  const vector = new T.Vector3(...slip(mode, 1)).normalize()
  const center = new T.Vector3(1.85, 0.83, 0)
  const end = (d) => center.clone().addScaledVector(vector, d).toArray()
  const pointer = new T.Group()
  arrow(pointer, [end(-0.69), end(0.69)], 0xad3221, 0.058)
  group.add(pointer)
  const lateral = mode === 2
  const pins = [
    [
      lateral ? "Birinci blok" : "Taban bloğu",
      [-1.93, sample(-1.93, 0.8)[0], 0.8],
      lateral
        ? "Hareketi karşılaştırmak için bu bloğu referans al."
        : "Eğik fay düzleminin altında kalır. Modelde bu blok sabit tutulur.",
    ],
    [
      lateral ? "İkinci blok" : "Tavan bloğu",
      [],
      lateral
        ? "Bu blok diğerine göre yatay yönde kayar."
        : "Eğik düzlemin üstünde kalır. Ok bu bloğun göreli hareketini gösterir.",
    ],
    [
      "Fay izi",
      [0, sample(0, -1.46)[0], -1.46],
      "Fay düzleminin yüzeyle kesiştiği çizgidir. İki taraftaki eski dere yatağını izle.",
    ],
  ]
  const y = sample(0, -1.46)[0]
  pins[2][1][0] = y * faultSlope(mode)
  function update(fraction) {
    top.position.set(...slip(mode, fraction))
    pointer.position.copy(top.position)
    pins[1][1] = new T.Vector3(2.14, sample(2.14, 1.44)[0], 1.44).add(top.position).toArray()
    if (mode === 1) pins[2][1] = new T.Vector3(y * faultSlope(mode), y, -1.46).add(top.position).toArray()
  }
  return {
    group,
    solid: group,
    home: [-0.34, lateral ? 0.72 : 0.44],
    pins,
    update,
    caption: [
      ["Gerilme", "Kaymayı artır. Tavan bloğu, taban bloğuna göre eğik düzlem boyunca aşağı iner."],
      ["Sıkışma", "Kaymayı artır. Tavan bloğu yukarı çıkar ve taban bloğunun üzerine doğru ilerler."],
      ["Yatay kayma", "Kaymayı artır. Mavi dere izinin iki parçası birbirinden yatay yönde uzaklaşır."],
    ][mode],
    question: [
      [
        "Normal fayda tavan bloğu tabana göre hangi yönde kayar?",
        "Yukarı",
        "Aşağı",
        1,
        "Gerilme sonucunda tavan bloğu göreli olarak alçalır.",
      ],
      [
        "Ters fay hangi koşulda gelişir?",
        "Sıkışma",
        "Gerilme",
        0,
        "Tavan bloğunun taban üzerinde yükselmesi kabuğu kısaltır.",
      ],
      [
        "Bu örnekte deredeki ötelenme hangi yöndedir?",
        "Yatay",
        "Düşey",
        0,
        "İki bloğun yüzeyleri aynı seviyede kalır.",
      ],
    ][mode],
  }
}

function rain(mode) {
  const dir = mode ? -1 : 1
  const group = new T.Group()
  const solid = block({ sample: (x, z) => [ridge(x, z), 10, 0.48 + 0.46 * Math.tanh(dir * x * 3)] })
  group.add(solid)
  // İki sahnede de aynı dağ ve aynı nemli hava kütlesi.
  const cloud = new T.Group()
  for (let i = 0; i < 31; i++) {
    const r = 0.27 + 0.09 * Math.cos(i * 2.4)
    const shape = new T.IcosahedronGeometry(r, 3)
    const positions = shape.attributes.position
    for (let j = 0; j < positions.count; j++) {
      const v = new T.Vector3().fromBufferAttribute(positions, j)
      v.multiplyScalar(1 + 0.06 * Math.sin(v.x * 23 + v.y * 21) * Math.cos(v.z * 25))
      positions.setXYZ(j, ...v.toArray())
    }
    shape.computeVertexNormals()
    const puff = new T.Mesh(shape, new T.MeshLambertMaterial({ color: 0xd2e4f4 }))
    puff.scale.set(1.26, 0.87, 1.2)
    puff.position.set(
      dir * (-1.48 + 0.72 * Math.sin(i * 2.4)),
      2.59 + 0.32 * Math.cos(i * 1.3),
      0.75 * Math.sin(i * 4.5),
    )
    cloud.add(puff)
  }
  group.add(cloud, new T.HemisphereLight(0xffffff, 0x99adc8, 1.95))
  const sun = new T.DirectionalLight(0xffffff, 1.76)
  sun.position.set(-3, 6, 2)
  group.add(sun)
  const rainLines = []
  for (let i = 0; i < 165; i++) {
    const x = dir * (-2.12 + 1.16 * ((i * 0.618) % 1)),
      z = Math.cos(2.39 * i) * 0.66
    const top = 2.38,
      base = ridge(x, z) + 0.08
    if (base + 0.15 > top) continue
    const h = base + (top - base - 0.15) * ((i * 0.3937) % 1)
    rainLines.push(x, h, z, x - 0.024 * dir, h + 0.15, z)
  }
  group.add(
    new T.LineSegments(
      new T.BufferGeometry().setAttribute("position", new T.Float32BufferAttribute(rainLines, 3)),
      new T.LineBasicMaterial({ color: 0x1973a9 }),
    ),
  )
  const path = (pts) => pts.map(([x, y]) => [x * dir, y, 1.15])
  arrow(
    group,
    path([
      [-3.15, 0.78],
      [-2.48, 1.06],
      [-1.72, 1.76],
      [-0.98, 2.67],
      [-0.23, 3],
    ]),
    0x116dad,
    0.042,
  )
  arrow(
    group,
    path([
      [0.11, 3],
      [0.76, 2.78],
      [1.47, 1.94],
      [2.21, 1.11],
      [3.07, 0.7],
    ]),
    0xbd5028,
    0.042,
  )
  return {
    group,
    solid,
    home: [-0.15 * dir, 0.32],
    pins: [
      [
        "Yoğunlaşma",
        [-1.54 * dir, 2.82, 0.62],
        "Yükselen hava genleşerek soğur. Doygunluğa ulaştığında su buharı yoğunlaşıp bulut damlacıklarını oluşturabilir.",
      ],
      [
        "Rüzgâr önü",
        [-1.77 * dir, ridge(-1.77 * dir, 2.25), 2.25],
        "Dağın rüzgârı karşılayan yamacıdır. Nemli hava bu yamaç boyunca yükselir.",
      ],
      [
        "Yağış gölgesi",
        [1.88 * dir, ridge(1.88 * dir, 2.25), 2.25],
        "Hava alçalırken sıkışıp ısınır. Bağıl nem düşer. Sıcak ve kuru fön rüzgârı görülebilir.",
      ],
    ],
    caption: [
      mode ? "Doğudan batıya" : "Batıdan doğuya",
      "Mavi oku izle. Bu örnekte yağış " +
        (mode ? "doğu" : "batı") +
        " yamacında, yağış gölgesi " +
        (mode ? "batı" : "doğu") +
        " yamacında oluşur.",
    ],
    question: mode
      ? [
          "Doğudan gelen nemli hava önce hangi yamaçta yükselir?",
          "Batı",
          "Doğu",
          1,
          "Hava doğu yamacına çarpar ve yükselmeye zorlanır.",
        ]
      : [
          "Dağı aşıp alçalan havanın sıcaklığı nasıl değişir?",
          "Artar",
          "Azalır",
          0,
          "Basınç arttıkça alçalan hava sıkışıp ısınır.",
        ],
  }
}

export const landscapes = { volkanlar: volcano, akarsular: rivers, faylar: faults, "yamac-yagislari": rain }
