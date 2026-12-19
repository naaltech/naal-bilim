import { axonPoint } from "./neuron"

export const chapters = [
  { title: "Nöronun yapısı", pages: "4–5", ids: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { title: "Hücre gövdesi", ids: [10, 11, 12, 13] },
  { title: "Miyelinli sinir lifi", pages: "5", ids: [14, 15] },
  { title: "Aksonda sinyal iletimi", pages: "6–7", ids: [16, 17, 18, 19, 20] },
  { title: "Kimyasal sinaps", pages: "8–9", ids: [21, 22, 23, 24, 25, 26, 27, 28] },
]
export const order = chapters.flatMap((c) => c.ids)
export const parts = {}
function part(id, name, latin, xyz, desc, example, related, alias = "") {
  parts[id] = {
    id,
    name,
    latin,
    xyz,
    desc,
    example,
    related,
    alias,
    group: chapters.find((c) => c.ids.includes(id)).title,
  }
}
part(
  1,
  "Dendrit",
  "Dendritum",
  [-69, 31, 5],
  "Gövdenin dallanan uzantısıdır. Başka nöronlardan gelen sinyalleri alır. Bu sinyallerin etkisi gövdeye doğru yayılır.",
  "İnce dallar üzerindeki küçük çıkıntılar çok sayıda sinaps için yüzey sağlar.",
  [2, 27, 25],
  "dendritik diken",
)
part(
  2,
  "Hücre gövdesi",
  "Soma",
  [-60, 19, 4],
  "Çekirdeği ve organellerin büyük bölümünü barındırır. Farklı dendritlerden gelen uyarıcı ve engelleyici etkiler burada da toplanır.",
  "Gövde kesitinde mor renkli çekirdeğin çevresindeki Nissl cisimciklerini bul.",
  [3, 11, 12, 4],
  "perikaryon",
)
part(
  3,
  "Çekirdek",
  "Nucleus",
  [-51, 18, 8],
  "Nöronun kalıtsal bilgisinin büyük kısmını içerir. Hangi proteinlerin üretileceğini belirleyen genlerin etkinliği burada düzenlenir.",
  "Çekirdeğin içindeki daha koyu bölüm çekirdekçiktir.",
  [10, 2, 11],
)
part(
  4,
  "Akson tepeciği",
  "Conus axonis",
  [-31, 15, 3],
  "Gövdenin aksona doğru daraldığı bölgedir. Hemen ardından gelen başlangıç segmentinde eşik aşılırsa aksiyon potansiyeli oluşur.",
  "Uyarı şiddeti eşik altında kaldığında akson boyunca impuls ilerlemez.",
  [2, 5, 19],
  "başlangıç segmenti eşik ya hep ya hiç",
)
part(
  5,
  "Akson",
  "Axon",
  axonPoint(0.054).toArray(),
  "Nöronda oluşan aksiyon potansiyelini uç dallara taşıyan uzun uzantıdır. Genellikle bir tanedir ve çok sayıda dal verebilir.",
  "Diğer koşullar aynıyken akson çapı büyüdükçe iletim hızı artar.",
  [4, 6, 8, 16],
  "sinir lifi",
)
part(
  6,
  "Miyelin kılıf",
  "Myelinum",
  axonPoint(0.41).toArray(),
  "Akson çevresinde üst üste sarılan, lipit bakımından zengin zar katmanlarıdır. Elektriksel yalıtım sağlar ve iletimi hızlandırır.",
  "Çevresel sinir sisteminde Schwann hücreleri, merkezî sinir sisteminde oligodendrositler miyelin oluşturur.",
  [7, 14, 15],
  "myelin",
)
part(
  7,
  "Ranvier boğumu",
  "Nodus neurofibrae",
  axonPoint(0.75).toArray(),
  "İki miyelin bölümü arasında akson zarının açıkta kaldığı kısa aralıktır. Burada çok sayıda voltaj kapılı sodyum kanalı bulunur.",
  "Miyelinli lifte yerel akım bir sonraki boğumu eşiğe getirir. Aksiyon potansiyelinin boğumlarda yeniden oluşmasına atlamalı iletim denir.",
  [6, 19, 5],
  "atlamalı iletim",
)
part(
  8,
  "Uç dallar",
  "Telodendria",
  [77, -18, 3],
  "Aksonun son bölümünde dallanarak uzanırlar. Her dal bir ya da daha fazla sinaptik uç oluşturabilir.",
  "Tek nöron bu dallar sayesinde birden çok hedef hücreye haber iletebilir.",
  [5, 9, 21],
  "akson ucu",
)
part(
  9,
  "Sinaptik uç",
  "Terminus axonis",
  [98, -25, 0],
  "Aksonun bir hedef hücreyle sinaps kuran genişlemiş son bölümüdür. Kimyasal sinapsta nörotransmitter dolu kesecikler içerir.",
  "İmpuls bu uca vardığında kalsiyum kanalları açılır. Hücreye giren kalsiyum, habercilerin salınmasını tetikler.",
  [21, 22, 24],
  "sinaptik yumru presinaptik nöron",
)
part(
  10,
  "Çekirdekçik",
  "Nucleolus",
  [-50, 15.6, 10],
  "Çekirdek içinde ribozomal RNA üretimi ve ribozom alt birimlerinin birleştirilmesinde görevli bölgedir.",
  "Protein sentezi etkin olan birçok nöronda çekirdekçik belirgindir.",
  [3, 11],
)
part(
  11,
  "Nissl cisimciği",
  "Substantia chromatophilica",
  [-47, 25, 4],
  "Granüllü endoplazmik retikulum ile ribozom kümelerinin oluşturduğu, boyanmış kesitlerde koyu görünen bölgedir.",
  "Gövde ve dendritlerde görülebilir. Akson tepeciğinde ve aksonda bulunmaz.",
  [2, 4, 10],
)
part(
  12,
  "Mitokondri",
  "Mitochondrium",
  [-39, 17, 5],
  "Oksijenli solunumla ATP üretir. İyon pompaları ve sinaptik keseciklerin yeniden kullanımı gibi süreçler enerji gerektirir.",
  "Akson ucunda da mitokondriler bulunur. İç zarın kıvrımları enerji üretimi için yüzeyi genişletir.",
  [2, 9, 22],
)
part(
  13,
  "Nörofibriller",
  "Neurofibrillae",
  [-46, 5, 4],
  "Nöronun gövdesi ve uzantıları boyunca görülen ince hücre iskeleti demetleridir. Hücrenin biçimini korumasına yardım eder.",
  "Akson boyunca yük taşıyan motor proteinler hücre iskeletinin mikrotübülleri üzerinde ilerler.",
  [2, 5],
)
part(
  14,
  "Schwann hücresi",
  "Neurolemmocytus",
  [-50, 14, 24],
  "Çevresel sinir sisteminde aksonları saran glia hücresidir. Miyelin oluşturan bir Schwann hücresi tek aksonun bir bölümünü sarar.",
  "Kesitin sağında zarın iç içe sarılmış katmanlarına, solunda çekirdeğin bulunduğu dış katmana bak.",
  [6, 7, 15],
  "nörolemma glia",
)
part(
  15,
  "Schwann çekirdeği",
  "Nucleus neurolemmocyti",
  [-39, 21, 23],
  "Kılıfı oluşturan Schwann hücresinin çekirdeği, miyelin katlarının dışındaki sitoplazmada yer alır.",
  "Aksonun çekirdeği burada bulunmaz. Nöronun çekirdeğini görmek için gövdeye dön.",
  [14, 6, 3],
)
part(
  16,
  "Akson zarı",
  "Axolemma",
  [0, 5, 16],
  "Çift katlı fosfolipit tabakası ve proteinlerden oluşur. Zarın iki tarafı arasındaki elektriksel potansiyel farkına zar potansiyeli denir.",
  "Dinlenmede hücre içi, dışına göre yaklaşık −70 mV düzeyindedir. Bu kutuplanmış duruma polarizasyon denir.",
  [17, 18, 19, 20],
  "polarizasyon impuls aksiyon potansiyeli",
)
part(
  17,
  "Sodyum iyonu",
  "Natrium · Na⁺",
  [-35, 29, 1],
  "Hücre dışında daha yoğundur. Sodyum kanalları açıldığında pozitif yüklü sodyum iyonları akson içine akar.",
  "Hızlı sodyum girişiyle zarın iç yüzü daha pozitif olur. Bu değişim depolarizasyondur.",
  [19, 16, 18],
  "depolarizasyon",
)
part(
  18,
  "Potasyum iyonu",
  "Kalium · K⁺",
  [32, -26, 0],
  "Hücre içinde daha yoğundur. Aksiyon potansiyelinin düşüşünde potasyumun hücre dışına çıkması iç yüzün yeniden negatifleşmesini sağlar.",
  "Bu dönüşe repolarizasyon denir. Potasyum kanalları geç kapanırsa zar kısa süre dinlenme değerinin altına inebilir.",
  [20, 17, 16],
  "repolarizasyon hiperpolarizasyon",
)
part(
  19,
  "Sodyum kanalı",
  "Canalis natrii",
  [-26, 5, 6],
  "Burada gösterilen kanal, zar potansiyelindeki değişime yanıt verir. Eşiğe ulaşıldığında çok sayıda kanal hızla açılır ve sodyum girişi artar.",
  "Kanal kısa sürede inaktif duruma geçer. Bu sırada aynı bölge hemen yeni bir impuls oluşturamaz.",
  [17, 7, 20],
  "Na voltaj kapılı refrakter",
)
part(
  20,
  "Potasyum kanalı",
  "Canalis kalii",
  [26, 4, 6],
  "Voltaj kapılı potasyum kanalı, sodyum kanalından daha geç açılır. Potasyum iyonlarının dışarı çıkmasına izin verir.",
  "Zar potansiyelini düşüren başlıca etken potasyum çıkışıdır. Sodyum-potasyum pompası iyonların derişim farkını uzun vadede korur.",
  [18, 19, 16],
  "K voltaj kapılı",
)
part(
  21,
  "Presinaptik zar",
  "Membrana presynaptica",
  [-23, 6, 1],
  "Sinyali gönderen hücrenin sinapsa bakan zarıdır. Kesecikler bu zarla kaynaşarak içeriklerini dışarı bırakır.",
  "Zarlar arasında sinaps boşluğu kalır. Kimyasal sinapsta iki hücrenin sitoplazması birleşmez.",
  [9, 22, 26],
  "sinaps boşluğu sinaptik aralık",
)
part(
  22,
  "Sinaptik kesecik",
  "Vesicula synaptica",
  [17, 20, 0],
  "Nörotransmitter depolayan küçük zar kesesidir. Kalsiyum girişi, salınmaya hazır keseciklerin presinaptik zarla kaynaşmasını tetikler.",
  "İçerik ekzositozla sinaps boşluğuna bırakılır. Kesecik zarı daha sonra geri kazanılabilir.",
  [23, 24, 21],
  "ekzositoz vezikül",
)
part(
  23,
  "Nörotransmitter",
  "Neurotransmissor",
  [0, 20, 0],
  "Sinaps boşluğunda difüzyonla ilerleyen kimyasal habercidir. Hedef hücrede kendisine uygun reseptörlere bağlanır.",
  "Haberciler geri alınabilir, enzimlerle parçalanabilir ya da difüzyonla uzaklaşabilir. Böylece sinyal sonlanır.",
  [22, 25, 26],
  "sinaps boşluğu kimyasal haberci",
)
part(
  24,
  "Kalsiyum kanalı",
  "Canalis calcii",
  [12, 5, 1],
  "Akson ucunda zar depolarize olduğunda açılan voltaj kapılı kanaldır. Kalsiyum iyonları hücre içine geçer.",
  "Kalsiyum girişi azaldığında daha az kesecik içerik salabilir.",
  [28, 9, 22],
)
part(
  25,
  "Reseptör",
  "Receptor",
  [17, -13, 2],
  "Hedef zarındaki bağlanma proteinidir. Nörotransmitterin etkisi, bu proteinin türüne ve etkilediği iyon kanallarına bağlıdır.",
  "Uyarıcı sinapslar eşik değerine ulaşmayı kolaylaştırır. Engelleyici sinapslar yeni impuls oluşma olasılığını azaltır.",
  [23, 26, 27],
  "uyarıcı engelleyici sinaps",
)
part(
  26,
  "Postsinaptik zar",
  "Membrana postsynaptica",
  [-30, -20, 0],
  "İletiyi alan hücrenin sinapsa bakan zarıdır. Reseptörlerin etkinleşmesiyle iyon geçirgenliği ve zar potansiyeli değişebilir.",
  "Alıcı hücredeki yerel değişim her zaman yeni bir aksiyon potansiyeli başlatmaz.",
  [25, 21, 27],
)
part(
  27,
  "Alıcı dendrit",
  "Dendritum",
  [-15, -37, -20],
  "Bu örnekte sinyali alan nöronun dendritidir. Başka sinapslarda hedef, hücre gövdesi veya bir kas hücresi de olabilir.",
  "Kimyasal sinapsta haberci gönderen uçtan alıcı hücreye gider. Elektriksel sinapsta ise iyonlar hücreler arasındaki kanallardan doğrudan geçer.",
  [1, 26, 25],
  "postsinaptik nöron",
)
part(
  28,
  "Kalsiyum iyonu",
  "Calcium · Ca²⁺",
  [-14, -5, 1],
  "Akson ucuna girerek keseciklerle zarın kaynaşmasında görev alan proteinleri etkinleştirir.",
  "Yeşil kalsiyum iyonları akson ucuna girerken sarı habercilerin hangi yönde ilerlediğini izle.",
  [24, 22, 23],
)

function mode(name, center, eye, left, right, labelWidth, labelHeight, rows) {
  return { name, center, eye, left, right, labelWidth, labelHeight, rows, hideSlider: true }
}
export const modes = [
  mode("Nöron", [0, 4, 0], [0, 0.06, 1], [1, 2, 3, 4], [6, 7, 8, 9], 109, 67, [
    [0.13, 0.38, 0.58, 0.78],
    [0.12, 0.34, 0.55, 0.77],
  ]),
  mode("Gövde", [-48, 15, 0], [0.06, 0.19, 1], [11, 3, 10, 2], [12, 4, 13], 29, 27, [
    [0.12, 0.35, 0.56, 0.81],
    [0.23, 0.51, 0.8],
  ]),
  mode("Miyelin", [0, 0, 0], [0.58, 0.31, 1], [15, 14, 7], [6, 5, 13], 85, 43, [
    [0.16, 0.41, 0.77],
    [0.18, 0.52, 0.77],
  ]),
  mode("İmpuls", [0, 0, 0], [0.12, 0.26, 1], [17, 19, 16], [20, 18], 73, 49, [
    [0.16, 0.4, 0.73],
    [0.36, 0.77],
  ]),
  mode("Sinaps", [0, 3, 0], [0.08, 0.14, 1], [9, 12, 21, 28, 27], [22, 23, 24, 25, 26], 50, 68, [
    [0.11, 0.29, 0.45, 0.59, 0.84],
    [0.16, 0.32, 0.48, 0.65, 0.81],
  ]),
]
modes[4].compact = [
  [9, 12, 21],
  [22, 25, 26],
]
modes[4].compactRows = [
  [0.17, 0.43, 0.7],
  [0.24, 0.55, 0.79],
]
export const mobile = [
  [
    [1, 3, 6],
    [2, 7, 9],
  ],
  [
    [11, 3, 12],
    [10, 2, 4],
  ],
  [
    [15, 14, 6],
    [7, 5, 13],
  ],
  [
    [17, 19],
    [16, 20, 18],
  ],
  [
    [12, 9, 22],
    [27, 25, 26],
  ],
]

const sheathLabels = { right: modes[0].right, rows: modes[0].rows, mobile: mobile[0] }
export let sheathed = true
export function setSheath(enabled) {
  sheathed = enabled
  modes[0].right = enabled ? sheathLabels.right : [5, 8, 9]
  modes[0].rows = enabled ? sheathLabels.rows : [sheathLabels.rows[0], [0.23, 0.51, 0.77]]
  mobile[0] = enabled
    ? sheathLabels.mobile
    : [
        [1, 3, 5],
        [2, 8, 9],
      ]
}
