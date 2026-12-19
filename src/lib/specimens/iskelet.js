import { references, readAtlas } from "./hareket/atlas.js"
import { cycle } from "./hareket/sekil.js"
const skeleton = await readAtlas(new URL("./hareket/kemikler.bin", import.meta.url))

const axis = "Eksen iskeleti",
  upper = "Omuz kemeri ve üst üye",
  lower = "Kalça kemeri ve alt üye"
const tones = [
  0xf2d3a1, 0xf1cb94, 0xe1af86, 0xd3a077, 0xf4cb9a, 0xdda578, 0xf3c993, 0x8cb7bb, 0xe6b784, 0xefc991, 0x87b6bf,
  0xe2a475, 0xeec48d, 0xe2ab79, 0xf2cb94, 0xe7af7f, 0xf1cf9f, 0xe49f75, 0xecc694, 0xf5d6a6, 0xe5b587, 0xecc394,
  0xe5a46d, 0xf2cc9b, 0xdba270, 0xe5a675, 0xecbd85, 0xf1cf9d,
]
const whole = Array.from(skeleton.keys())
function region(ids, scale, side = 0, move = false) {
  return (ctx) => {
    const parent = ctx.group()
    parent.scale.setScalar(scale)
    for (const id of ids) {
      for (const { geometry, center } of skeleton.get(id)) {
        if (side && Math.sign(center.x) !== side) continue
        const m = ctx.mesh(id, geometry, tones[id], parent)
        if (move && id > 11) {
          const sign = Math.sign(center.x)
          ctx.animate((t) => (m.position.x = sign * cycle(t) * (id > 19 ? 85 : 145)))
        }
      }
    }
  }
}
export default {
  sources: ["Biyotik 2026 · Föy 5, s. 4, 6–7", ...references],
  parts: [
    [
      1,
      "Kafatası",
      "Cranium",
      axis,
      "Beyni çevreleyen kemikler koruyucu bir boşluk oluşturur. Çoğu birbirine oynamaz eklemlerle bağlanır.",
      "Alın ve tepe kemikleri yassı kemik örnekleridir.",
    ],
    [
      2,
      "Alt çene kemiği",
      "Mandibula",
      axis,
      "Çiğneme ve konuşmada hareket eden yüz kemiğidir.",
      "Yan görünümde şakak kemiğiyle eklem yaptığı çıkıntıyı bul.",
    ],
    [
      3,
      "Yüz kemikleri",
      "Ossa faciei",
      axis,
      "Göz çukuru, burun boşluğu ve üst çenenin şekillenmesine katılır.",
      "Elmacık kemiği düzensiz şekilli kemiklere örnektir.",
    ],
    [
      4,
      "Boyun omurları",
      "Vertebrae cervicales",
      axis,
      "Boyunda başı taşıyan yedi omurdur. İlk ikisi atlas ve eksen omurudur.",
      "Başın sağa sola dönmesinde ilk iki omurun eklemi rol oynar.",
    ],
    [
      5,
      "Sırt omurları",
      "Vertebrae thoracicae",
      axis,
      "Kaburgaların bağlandığı on iki omurdur.",
      "Göğüs kafesini arkaya çevirip kaburgaların omurgaya ulaştığı yerleri izle.",
    ],
    [
      6,
      "Bel omurları",
      "Vertebrae lumbales",
      axis,
      "Beş iri omur gövdenin ağırlığını taşır. Omurlar düzensiz şekilli kemiklerdir.",
      "Boyun ve bel omurlarının gövdelerini karşılaştır.",
    ],
    [
      7,
      "Omurlar arası diskler",
      "Disci intervertebrales",
      axis,
      "Komşu omur gövdeleri arasındaki esnek yapılardır. Basıncı dağıtır, sınırlı harekete izin verir.",
      "Mavi disklerin alt sırt bölgesinde kalınlaşmasını incele.",
    ],
    [
      8,
      "Sağrı kemiği",
      "Os sacrum",
      axis,
      "Beş omurun kaynaşmasıyla oluşur. Omurganın yükünü kalça kemerine aktarır.",
      "Leğenin arkasındaki üçgen biçimli kemiği bul.",
    ],
    [
      9,
      "Kaburgalar",
      "Costae",
      axis,
      "On iki çift yassı kemik kalp ve akciğerleri kısmen çevreler.",
      "Son iki çiftin ön uçları göğüs kemiğine bağlanmaz.",
    ],
    [
      10,
      "Kaburga kıkırdakları",
      "Cartilagines costales",
      axis,
      "Göğüs kafesinin ön bölümüne esneklik kazandıran hiyalin kıkırdaklardır.",
      "Göğüs kemiğinin iki yanındaki mavi uzantıları izle.",
    ],
    [
      11,
      "Göğüs kemiği",
      "Sternum",
      axis,
      "Göğüs kafesinin önündeki yassı kemiktir.",
      "Köprücük kemiklerinin iç uçları üst bölümüyle eklem yapar.",
    ],
    [
      12,
      "Köprücük kemiği",
      "Clavicula",
      upper,
      "Göğüs kemiği ile kürek kemiği arasında uzanan uzun kemiktir.",
      "Omuzun önünde hafif bir S biçimi çizer.",
    ],
    [
      13,
      "Kürek kemiği",
      "Scapula",
      upper,
      "Sırtın üst bölümünde bulunan üçgen biçimli yassı kemiktir.",
      "Pazu kemiğinin yuvarlak başının oturduğu sığ yuvayı gör.",
    ],
    [
      14,
      "Pazu kemiği",
      "Humerus",
      upper,
      "Omuzla dirsek arasındaki uzun kemiktir.",
      "Üst uç kürek kemiğiyle, alt uç iki ön kol kemiğiyle eklem yapar.",
    ],
    [
      15,
      "Ön kol kemiği",
      "Radius",
      upper,
      "Ön kolda başparmak tarafındaki uzun kemiktir.",
      "Bileğe doğru genişleyen ucunu takip et.",
    ],
    [
      16,
      "Dirsek kemiği",
      "Ulna",
      upper,
      "Ön kolda küçük parmak tarafında uzanır.",
      "Üst ucunun arkasındaki çıkıntı dirseğin sivri kısmını oluşturur.",
    ],
    [
      17,
      "El bilek kemikleri",
      "Ossa carpi",
      upper,
      "Her el bileğinde iki sıra hâlinde sekiz kısa kemik bulunur.",
      "Bu küçük kemiklerin boyu ve eni birbirine yakındır.",
    ],
    [
      18,
      "El tarak kemikleri",
      "Ossa metacarpi",
      upper,
      "El ayasını oluşturan beş uzun kemiktir.",
      "Her bir tarak kemiğinden bir parmağa geç.",
    ],
    [
      19,
      "El parmak kemikleri",
      "Phalanges manus",
      upper,
      "Küçük boyutlarına karşın biçimlerine göre uzun kemik sayılırlar.",
      "Başparmakta iki, diğer parmakların her birinde üç kemik bulunur.",
    ],
    [
      20,
      "Kalça kemiği",
      "Os coxae",
      lower,
      "Kalça, oturga ve çatı bölümlerinin kaynaşmasıyla oluşur. Sağ ve sol kalça kemikleri kalça kemerini oluşturur.",
      "Uyluk kemiğinin yuvarlak başını alan yuvaya bak.",
    ],
    [
      21,
      "Uyluk kemiği",
      "Femur",
      lower,
      "Kalça ile diz arasında uzanan uzun kemiktir. Vücudun en uzun kemiğidir.",
      "Üstte baş ve boynu, altta diz eklemine katılan iki çıkıntıyı bul.",
    ],
    [
      22,
      "Diz kapağı",
      "Patella",
      lower,
      "Dizin önünde kas tendonunun içinde bulunan küçük kemiktir.",
      "Dizi açan kasların kemiğe uyguladığı kuvvetin etkisini artırır.",
    ],
    [
      23,
      "Kaval kemiği",
      "Tibia",
      lower,
      "Diz ve ayak bileği arasındaki yükün büyük bölümünü taşıyan uzun kemiktir.",
      "İki alt bacak kemiğinden daha kalın olanıdır.",
    ],
    [
      24,
      "Baldır kemiği",
      "Fibula",
      lower,
      "Kaval kemiğinin dış yanında uzanan ince kemiktir.",
      "Dış ayak bileği çıkıntısını alt ucu oluşturur.",
    ],
    [
      25,
      "Ayak bilek kemikleri",
      "Ossa tarsi",
      lower,
      "Topuk kemiğini de içeren yedi kısa kemiktir.",
      "Topuk kemiğinin üstünde yükü bacaktan ayağa aktaran aşık kemiği bulunur.",
    ],
    [
      26,
      "Ayak tarak kemikleri",
      "Ossa metatarsi",
      lower,
      "Ayak bilek kemikleri ile parmaklar arasındaki beş uzun kemiktir.",
      "Ayağı yandan inceleyerek tarak kemiklerinin oluşturduğu kavsi gör.",
    ],
    [
      27,
      "Ayak parmak kemikleri",
      "Phalanges pedis",
      lower,
      "Her ayakta toplam on dört parmak kemiği vardır.",
      "Başparmakta iki, diğerlerinde üçer kemik bulunur.",
    ],
  ],
  views: [
    {
      name: "İskelet",
      hash: "butun",
      labels: [1, 9, 14, 20, 21, 23, 17, 25],
      eye: [0.1, 0.03, 1],
      hint: "Üyeleri ve kemerleri eksen iskeletinden ayır. Modelde bazı küçük kemikler ve dişler gösterilmez.",
      motion: "İki iskelet bölümünü ayır",
      draw: region(whole, 0.083, 0, true),
    },
    {
      name: "Eksen",
      hash: "eksen",
      labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11],
      eye: [0.7, 0.14, 1],
      hint: "Omurgayı, kafatasını ve göğüs kafesini izle. Omurlar arasında mavi diskleri bul.",
      draw: region(
        whole.filter((i) => i <= 11),
        0.155,
      ),
    },
    {
      name: "Üst üye",
      hash: "kol",
      labels: [12, 13, 14, 15, 16, 17, 18, 19],
      eye: [0.5, 0.03, 1],
      hint: "Kürek kemiğinden parmaklara kadar uzanan eklem zincirini izle.",
      draw: region(
        whole.filter((i) => i >= 12 && i <= 19),
        0.185,
        1,
      ),
    },
    {
      name: "Alt üye",
      hash: "bacak",
      labels: [20, 21, 22, 23, 24, 25, 26, 27],
      eye: [0.46, 0.07, 1],
      hint: "Kalça kemiğinden topuğa in. Kaval ve baldır kemiklerinin kalınlıklarını karşılaştır.",
      draw: region(
        whole.filter((i) => i >= 20),
        0.14,
        1,
      ),
    },
    {
      name: "El",
      hash: "el",
      labels: [15, 16, 17, 18, 19],
      eye: [0.44, 0.02, 1],
      hint: "Bileğin kısa kemiklerini, el ayası ve parmakların uzun kemikleriyle karşılaştır.",
      draw: region([15, 16, 17, 18, 19], 0.32, 1),
    },
    {
      name: "Ayak",
      hash: "ayak",
      labels: [25, 26, 27],
      eye: [1, 1.36, 0.48],
      hint: "Bilekten parmaklara ilerleyerek kısa ve uzun kemik örneklerini incele.",
      draw: region([25, 26, 27], 0.56, 1),
    },
  ],
}
