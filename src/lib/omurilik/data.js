export const chapters = [
  { title: "Omurilik", section: "Enine kesit", pages: "12", ids: [1, 2, 3, 4, 5] },
  { title: "Omurilik kökleri", pages: "12–13", ids: [6, 7, 8, 9] },
  { title: "Zarlar ve damarlar", pages: "12", ids: [10, 11, 12, 13, 14] },
  { title: "Refleks yayı", pages: "14–15", ids: [15, 17, 16, 26] },
  { title: "Diz kapağı refleksi", pages: "14–15", ids: [18, 19, 20, 21, 22] },
  { title: "Elin sıcak cisimden çekilmesi", pages: "15", ids: [23, 24, 25] },
]
export const order = chapters.flatMap((c) => c.ids)
export const parts = {}
function entry(id, name, latin, xyz, related, desc, example, alias = "") {
  const group = chapters.find((c) => c.ids.includes(id)).title
  parts[id] = { id, name, latin, xyz, related, desc, example, alias, group }
}
entry(
  1,
  "Ak madde",
  "Substantia alba",
  [-32, 10, 0],
  [2, 6, 7],
  "Omuriliğin dışındaki açık renkli tabakadır. Burada çoğu miyelinle sarılı aksonlar demetler hâlinde uzanır.",
  "Yükselen yollar duyusal bilgiyi beyne taşır. İnen yollar hareketlerin düzenlenmesine katkıda bulunur.",
  "beyaz cevher",
)
entry(
  2,
  "Boz madde",
  "Substantia grisea",
  [-10, 0, 0],
  [4, 5, 1],
  "Sinir hücrelerinin gövdeleri, dendritleri ve çok sayıda sinaps burada bulunur. Enine kesitte iki yarıyı birleştiren köprüyle birlikte bir kelebeği andırır.",
  "Elini sıcaktan çekmeni sağlayan duyu, ara ve motor nöronlar burada bağlantı kurar.",
  "gri madde gri cevher",
)
entry(
  3,
  "Merkezî kanal",
  "Canalis centralis",
  [0, 0, 0.2],
  [2, 14],
  "Omuriliğin ortası boyunca uzanan ince kanaldır. İç yüzünü ependim hücreleri döşer.",
  "Kesitin ortasında, boz maddenin iki yarısını birbirine bağlayan köprüde ara.",
  "merkez kanal merkezi kanal santral kanal",
)
entry(
  4,
  "Arka boynuz",
  "Cornu posterius",
  [-18, 17, 0.1],
  [6, 2, 17],
  "Boz maddenin sırta doğru uzanan ince bölümüdür. Arka kökten gelen birçok duyu lifi buradaki nöronlara bilgi aktarır.",
  "Elin sıcak bir yüzeye değdiğinde, zararlı sıcaklıkla ilgili sinyaller omuriliğe bu taraftan girer.",
  "dorsal",
)
entry(
  5,
  "Ön boynuz",
  "Cornu anterius",
  [-18, -14, 0.1],
  [7, 2, 16],
  "Boz maddenin karın tarafındaki geniş bölümüdür. İskelet kaslarına giden motor nöronların gövdelerini içerir.",
  "Diz refleksinde kuadriseps kasına komut gönderen motor nöronun gövdesini burada bulabilirsin.",
  "ventral",
)
entry(
  6,
  "Dorsal kök",
  "Radix posterior",
  [41, 30, -3],
  [4, 8, 15],
  "Arka kök, duyu nöronlarının uzantılarını omuriliğe taşır. Bu lifler deriden, kaslardan ve başka dokulardan bilgi getirir.",
  "Kök üzerindeki şişkinlik, duyu nöronlarının gövdelerinin toplandığı gangliyondur.",
  "arka kök duyu kökü radix dorsalis",
)
entry(
  7,
  "Ventral kök",
  "Radix anterior",
  [53, -28, -3],
  [5, 9, 16],
  "Ön kök, omurilikten çıkan motor lifleri içerir. İskelet kasını uyaran lifler ön boynuzdaki motor nöronlardan gelir.",
  "Elin çekilmesi ve dizin açılmasında kasa giden impuls bu kökten geçer.",
  "ön kök motor kök radix ventralis",
)
entry(
  8,
  "Dorsal kök gangliyonu",
  "Ganglion spinale",
  [65, 23, 1],
  [6, 9, 15],
  "Arka kökün üzerindeki şişkinliktir. İçinde duyu nöronlarının hücre gövdeleri bulunur.",
  "Duyu nöronunun tek uzantısı iki kola ayrılır. Bir kol çevreye, diğeri omuriliğe uzanır. İmpuls burada başka bir nörona geçmez.",
  "omurilik düğümü arka kök ganglion gangliyon",
)
entry(
  9,
  "Omurilik siniri",
  "Nervus spinalis",
  [101, 0, 0],
  [6, 7, 8],
  "Dorsal ve ventral kökler birleşince duyu ve motor liflerin birlikte ilerlediği kısa bir karma sinir oluşur.",
  "İnsanda 31 çift omurilik siniri vardır. Her birinin dallarında hem omuriliğe gelen hem de omurilikten çıkan lifler bulunabilir.",
  "spinal karma sinir",
)
entry(
  10,
  "İnce zar",
  "Pia mater",
  [12, -34, -21],
  [11, 13, 14],
  "Omurilik yüzeyine sıkıca tutunan en içteki zardır. Yüzeyin kıvrımlarını izler ve küçük damarlar taşır.",
  "Zarları ayırdığında omuriliğe en yakın kalan tabakayı izle.",
)
entry(
  11,
  "Örümceksi zar",
  "Arachnoidea mater",
  [33, -36, -39],
  [10, 12, 14],
  "Sert zarın iç yüzüne komşu ince örtüdür. İnce zara uzanan bağ dokusu iplikçikleri örümcek ağını andırır.",
  "Beyin omurilik sıvısı bu zarla ince zar arasındaki boşlukta dolaşır.",
  "araknoid",
)
entry(
  12,
  "Sert zar",
  "Dura mater",
  [-48, -24, -68],
  [11, 10],
  "Omuriliği ve diğer zarları çevreleyen, yoğun bağ dokusundan oluşmuş sağlam dış örtüdür.",
  "Önden açılmış modelde en dıştaki kılıfı seçip tek başına döndürebilirsin.",
  "dura",
)
entry(
  13,
  "Ön spinal arter",
  "A. spinalis anterior",
  [0, -35, -34],
  [10, 1],
  "Omuriliğin ön yüzündeki derin yarık boyunca uzanır. Dalları omuriliğin ön bölümüne kan sağlar.",
  "Enine kesitte derin yarığı bul. Bu taraf karna, karşıdaki sığ oluk sırta bakar.",
  "arteria spinalis anterior omurilik atardamarı",
)
entry(
  14,
  "Beyin omurilik sıvısı",
  "Liquor cerebrospinalis",
  [-25, -34, -50],
  [10, 11, 3],
  "Beyni ve omuriliği çevreleyen berrak sıvıdır. Sinir dokusunun mekanik etkilere karşı korunmasına yardım eder.",
  "Modelde maviyle gösterilen sıvı, ince zar ile örümceksi zar arasındaki boşluğu doldurur.",
  "BOS subaraknoid aralık",
)
entry(
  15,
  "Duyu nöronu",
  "Neuron sensorium",
  [66, 27, 5],
  [8, 18, 23],
  "Reseptörde oluşan bilgiyi omuriliğe iletir. Mavi lifin yanındaki yuvarlak bölüm, dorsal kök gangliyonundaki hücre gövdesidir.",
  "Diz refleksinde duyu nöronunun bir dalı kuadrisepsi uyaran motor nöronla doğrudan sinaps kurar.",
  "aferent afferent duyusal nöron",
)
entry(
  16,
  "Motor nöron",
  "Neuron motorium",
  [17, -13, 5],
  [5, 7, 19],
  "Ön boynuzdaki gövdesinden uzanan akson, ventral kökten çıkar. Kas lifleriyle kurduğu bağlantılarda asetilkolin salgılar.",
  "Kırmızı yolu izle. Hangi kasın kasılacağı, bu yolun ulaştığı kas liflerine bağlıdır.",
  "eferent efferent",
)
entry(
  17,
  "Ara nöron",
  "Interneuron",
  [11, 4, 5],
  [15, 16, 26],
  "Merkezî sinir sisteminde nöronlar arasında bağlantı kurar. Hedef hücrenin uyarılma olasılığını artırabilir ya da azaltabilir.",
  "Diz refleksinde arka uyluk kasına giden yolu baskılar. Elini çektiğinde ise bükücü kasın motor nöronunu uyarır.",
  "internöron",
)
entry(
  18,
  "Kas iğciği",
  "Fusus neuromuscularis",
  [145, 20, 16],
  [19, 15, 21],
  "İskelet kasının içindeki gerilme reseptörüdür. Kasın boyundaki değişime duyarlıdır.",
  "Diz kapağının hemen altındaki bağa vurulunca kuadriseps kısa süreliğine gerilir. İğcikteki duyu uçlarında impuls sıklığı artar.",
  "gerilme reseptörü",
)
entry(
  19,
  "Kuadriseps",
  "M. quadriceps femoris",
  [163, 20, 6],
  [18, 20, 21],
  "Uyluğun ön tarafında bulunan dört başlı kas grubudur. Kasıldığında diz eklemini açar.",
  "Diz kapağı refleksinin ana yolunda tek sinaps vardır. Duyu nöronu bu kası uyaran motor nöronla doğrudan bağlantı kurar.",
  "dört başlı kas quadriceps",
)
entry(
  20,
  "Hamstring kasları",
  "Musculi ischiocrurales",
  [157, -11, 8],
  [26, 19],
  "Uyluğun arkasındaki kas grubudur. Dizi bükerken kuadrisepsin tersi yönde etki gösterir.",
  "Diz refleksinde bu kaslara giden motor nöronların etkinliği azalır. Böylece alt bacak öne doğru daha kolay hareket eder.",
  "hamstering arka uyluk",
)
entry(
  21,
  "Patellar bağ",
  "Ligamentum patellae",
  [189, -5, 4],
  [22, 19, 18],
  "Diz kapağını kaval kemiğine bağlar ve kuadrisepsin çekme kuvvetini iletir. Patellar tendon olarak da bilinir.",
  "Refleks çekicinin değdiği yapı bu bağdır. Gerilmeyi algılayan kas iğciği ise kuadrisepsin içindedir.",
  "patellar tendon diz kapağı altı tendon",
)
entry(
  22,
  "Diz kapağı",
  "Patella",
  [188, 6, 5],
  [19, 21],
  "Diz ekleminin önünde, kuadrisepsin tendonunda bulunan küçük kemiktir. Kasın diz üzerindeki mekanik etkisini artırır.",
  "Refleks çekici diz kapağının hemen altındaki bağa dokunur.",
)
entry(
  23,
  "Ağrı reseptörü",
  "Nociceptor",
  [225, -23, 9],
  [15, 17, 24],
  "Zararlı düzeydeki sıcaklık gibi uyarılara yanıt veren serbest sinir ucudur.",
  "Parmak ısıya maruz kalınca sinyal omuriliğe ulaşır. Refleks yanıt oluşurken bilgi bir yandan da beyne iletilir.",
  "nosiseptör deri duyu ucu",
)
entry(
  24,
  "Biseps",
  "M. biceps brachii",
  [145, 22, 12],
  [16, 25, 23],
  "Üst kolun ön tarafındaki iki başlı kastır. Dirseğin bükülmesine yardımcı olur.",
  "Elin sıcak yüzeyden çekilmesini sağlayan kaslardan biridir. Modelde dirseği büken kasları temsil eder.",
  "iki başlı kol kası biceps",
)
entry(
  25,
  "Triseps",
  "M. triceps brachii",
  [128, 40, 7],
  [24, 17],
  "Üst kolun arkasındaki üç başlı kastır. Kasıldığında dirsek açılır.",
  "El çekilirken dirseği büken kaslar etkinleşir. Omurilikteki baskılayıcı devreler de trisepsin gevşemesine katkıda bulunur.",
  "üç başlı kol kası triceps",
)
entry(
  26,
  "Karşı kasın motor nöronu",
  "Neuron motorium",
  [9, -10, 5],
  [20, 17, 19],
  "Hamstring kaslarına giden motor nöron, duyu lifinden gelen bilgiyi baskılayıcı ara nöron üzerinden alır.",
  "Yeşil lifin yatay çizgiyle bitmesi baskılayıcı sinapsı gösterir. Bu yol sayesinde arka uyluk kaslarının kasılması azalır.",
  "antagonist inhibisyon",
)
