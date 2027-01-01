import { views } from "./views.js"

// Koordinatlar modelin sol yan görünümüne göredir. Etiketler görünen yüzeye oturur.
export const parts = {}
function part(id, name, latin, group, xyz, desc, example, related, alias = "") {
  parts[id] = { id, name, latin, group, xyz, desc, example, related, alias }
}
part(
  20,
  "Beyin kabuğu",
  "Cortex cerebri",
  "Uç beyin",
  [-15, 65, 29],
  "Yarım kürelerin dışını örten ince gri madde tabakasıdır. Yüzeyindeki kıvrımlar, kafatasının sınırlı hacmine daha geniş bir korteks alanının sığmasını sağlar.",
  "Çıkıntılara gyrus, aralarındaki oluklara sulcus denir. Üstten bakınca iki yarım küre arasındaki uzun yarığı da görebilirsin.",
  [22, 1, 2, 3, 4],
  "korteks serebral",
)
part(
  1,
  "Alın lobu",
  "Lobus frontalis",
  "Uç beyin",
  [-52, 28, 46],
  "Karar verme, planlama ve istemli hareketlerin başlatılmasında görev alır. Arka kenarındaki motor korteks, vücudun karşı tarafındaki kasları büyük ölçüde denetler.",
  "Bir kalemi almaya karar verdiğinde ve parmaklarını ona doğru uzattığında bu lobun farklı alanları birlikte çalışır.",
  [22, 24, 2, 7],
  "frontal ön",
)
part(
  2,
  "Tepe lobu",
  "Lobus parietalis",
  "Uç beyin",
  [29, 51, 42],
  "Dokunma ve vücudun konumu hakkındaki bilgileri işler. Duyulardan gelen ipuçlarını bir araya getirerek nesnelerin uzaydaki yerini belirlemeye yardım eder.",
  "Gözlerin kapalıyken cebindeki anahtarı dokunarak tanımanda tepe lobunun payı vardır.",
  [22, 25, 1, 8],
  "parietal çeper yan",
)
part(
  3,
  "Şakak lobu",
  "Lobus temporalis",
  "Uç beyin",
  [-20, -15, 61],
  "İşitsel bilgilerin işlendiği alanları içerir. İç tarafındaki hipokampus ve amigdala, anıların oluşmasına ve duygusal öğrenmeye katkı sağlar.",
  "Bir arkadaşının sesini kalabalıkta ayırt ederken işitme alanların daha önce öğrendiğin ses örüntülerini kullanır.",
  [23, 9, 10, 8],
  "temporal",
)
part(
  4,
  "Ense lobu",
  "Lobus occipitalis",
  "Uç beyin",
  [65, 13, 25],
  "Beynin arka ucundadır. Retinadan gelen görsel bilgiler, talamustaki bir aktarma merkezinden sonra bu lobdaki birincil görme korteksine ulaşır.",
  "Bu satırı okurken harflerin kenarları ve çizgilerin yönü burada işlenir. Sözcükleri anlamak için başka bölgeler de devreye girer.",
  [8, 2, 3],
  "oksipital art kafa",
)
part(
  7,
  "Beyincik",
  "Cerebellum",
  "Arka beyin",
  [45, -39, 38],
  "Kaslardan, gözlerden ve iç kulaktan gelen bilgileri kullanarak hareketin zamanlamasını ve kuvvetini ayarlar. Denge ve motor öğrenmede rol oynar.",
  "Bardağa uzanırken elini tam yerinde yavaşlatman gerekir. Beyincik, planladığın hareketle gerçekleşen hareket arasındaki farkın düzeltilmesine yardım eder.",
  [27, 19, 33, 16, 1],
  "serebellum",
)
part(
  8,
  "Talamus",
  "Thalamus",
  "Ara beyin",
  [1, 6, 15],
  "Koku dışındaki duyulardan gelen bilgileri düzenleyerek beyin kabuğundaki ilgili alanlara iletir. Dikkatin belirli uyaranlara yönelmesinde de görev alır.",
  "Bir topu izlerken gözden gelen sinyaller, ense lobuna ulaşmadan önce talamusun görmeyle ilgili çekirdeğinden geçer.",
  [4, 13, 2],
)
part(
  9,
  "Hipokampus",
  "Hippocampus",
  "Uç beyin",
  [14, -18, 31],
  "Şakak lobunun derininde, her iki yarım kürede bulunan kıvrımlı bir yapıdır. Yeni olayları belleğe kaydetmek ve mekânsal ilişkileri öğrenmek için önemlidir.",
  "Yeni bir binada sınıfına giden yolu öğrenirken geçtiğin yerlerin birbiriyle ilişkisini kurmana yardım eder.",
  [3, 10, 12],
  "hipokamp hipokampüs",
)
part(
  10,
  "Amigdala",
  "Corpus amygdaloideum",
  "Uç beyin",
  [-10, -22, 26],
  "Hipokampusun önünde yer alan bir grup sinir hücresi çekirdeğidir. Uyaranların duygusal önemini değerlendiren ağlara katılır.",
  "Bir köpek havlamasıyla yaşadığın korkuyu daha sonra aynı sesle ilişkilendirmende amigdala rol oynar.",
  [9, 13, 3],
  "amygdala badem",
)
part(
  11,
  "Kuyruklu çekirdek",
  "Nucleus caudatus",
  "Uç beyin",
  [-22, 11, 14],
  "Bazal çekirdeklerin bir üyesidir. Korteksten aldığı bilgilerle hareket seçimine ve davranışların sonuçlarından öğrenmeye katkı sağlar.",
  "Bir oyunda hangi hamlenin daha çok puan getirdiğini denemelerle öğrenirken bu devrelerden yararlanırsın.",
  [1, 8, 9],
  "kaudat",
)
part(
  12,
  "Nasırlı cisim",
  "Corpus callosum",
  "Uç beyin",
  [-21, 24, 8],
  "İki yarım küre arasında uzanan geniş bir ak madde demetidir. Miyelinli aksonlar bir taraftaki korteks alanlarıyla diğer taraftakiler arasında bilgi taşır.",
  "Bir elinle kâğıdı sabit tutup diğeriyle makası kullanırken yarım küreler arasındaki iletişim bu hareketleri eş güdümlü hâle getirir.",
  [20, 1, 2],
  "korpus kallozum",
)
part(
  13,
  "Hipotalamus",
  "Hypothalamus",
  "Ara beyin",
  [-11, -9, 6],
  "Vücut sıcaklığını, su dengesini, açlık ve tokluk hissini, uyku ve uyanıklığı düzenler. Hipofizle kurduğu bağlantılar sinir sistemi ile hormonal sistem arasında iletişim sağlar.",
  "Terlediğinde su kaybedersin. Hipotalamustaki hücreler kandaki yoğunluk değişimini algılayarak susama ve su tutma yanıtlarını başlatır.",
  [14, 8, 10],
)
part(
  14,
  "Hipofiz bezi",
  "Hypophysis",
  "Endokrin sistem",
  [-19, -24, 6],
  "İnce bir sapla hipotalamusa bağlanır. Ön lobu çeşitli hormonlar üretir. Arka lobu ise hipotalamusta üretilen oksitosin ve antidiüretik hormonu kana verir.",
  "Su kaybettiğinde arka lobdan salgılanan antidiüretik hormon, böbreklerde daha fazla suyun geri emilmesine yardım eder.",
  [13, 8],
  "pituitary",
)
part(
  21,
  "Beyin sapı",
  "Truncus encephali",
  "Merkezî sinir sistemi",
  [16, -47, 12],
  "Orta beyin, pons ve omurilik soğanından oluşur. Beyin ile omurilik arasında sinir yolları taşır. Solunum ve dolaşım gibi yaşamsal işlevleri düzenleyen merkezler içerir.",
  "Kesit görünümünde yukarıdan aşağıya üç bölümü izle. En altta omurilik soğanının omuriliğe bağlandığını görebilirsin.",
  [15, 16, 17, 18],
)
part(
  15,
  "Orta beyin",
  "Mesencephalon",
  "Orta beyin",
  [12, -11, 11],
  "Beyin sapının üst bölümüdür. Görsel ve işitsel reflekslerde, kas tonusunun ve vücut duruşunun düzenlenmesinde görev alır.",
  "Aydınlık bir ortama çıktığında göz bebeklerinin küçülmesini sağlayan refleksin bir bölümü burada gerçekleşir.",
  [8, 16, 4],
  "mezensefalon beyin sapı",
)
part(
  16,
  "Pons",
  "Pons",
  "Arka beyin",
  [12, -35, 16],
  "Beyinciğin önünde, orta beyin ile omurilik soğanı arasında yer alır. Beyin kabuğundan gelen bilgiyi beyinciğin karşı taraftaki yarım küresine iletir. Omurilik soğanıyla birlikte solunum ritminin düzenlenmesine katkı sağlar.",
  "Beyin sapını yukarıdan aşağıya izle. Orta beyinden sonra gördüğün pembe kabarıklık ponstur. Hemen altında omurilik soğanı başlar.",
  [15, 17, 7, 21],
  "varol köprüsü pons varolii beyin sapı",
)
part(
  17,
  "Omurilik soğanı",
  "Medulla oblongata",
  "Arka beyin",
  [22, -52, 8],
  "Beyin sapının omurilikle birleşen alt ucudur. Solunum, kalp atım hızı, kan basıncı ve yutma gibi işlevleri düzenleyen merkezler içerir.",
  "İstemli hareket emirlerini taşıyan liflerin büyük bir kısmı burada karşı tarafa geçer. Sol yarım kürenin sağ elini kontrol etmesinin nedenlerinden biri budur.",
  [16, 18, 1],
  "bulbus beyin sapı",
)
part(
  18,
  "Omurilik",
  "Medulla spinalis",
  "Merkezî sinir sistemi",
  [25, -76, 5],
  "Omurilik soğanının devamında, omurga kanalı içinde uzanır. Beyin ile vücut arasında iletim sağlar ve birçok refleksin merkezidir. Modelde yalnızca başlangıcı görünür.",
  "Sıcak bir yüzeyden elini hızla çekerken omurilikteki refleks devreleri, ağrıyı bilinçli olarak algılamandan önce yanıtı başlatabilir.",
  [17, 1, 2],
)
part(
  19,
  "Hayat ağacı",
  "Arbor vitae cerebelli",
  "Beyincik",
  [36, -31, 0.4],
  "Beyinciğin içindeki ak maddenin kesitte görülen dallı desenidir. Miyelinli sinir lifleri, beyincik kabuğunu derindeki çekirdeklere ve diğer bölgelere bağlar.",
  "Açık renkli dalların pembe kabuğa doğru nasıl inceldiğini izle. Bu çizimde dallar, ak maddenin dağılımını şematik olarak gösteriyor.",
  [7, 31, 32],
  "yaşam ağacı ak madde",
)
// Ponsun Türkçe ve Latince adı aynı. İkinci satırda eş adını göster.
parts[16].subtitle = "Varol köprüsü"
part(
  22,
  "Rolando yarığı",
  "Sulcus centralis",
  "Uç beyin",
  [-7, 46, 55],
  "Her yarım kürede alın lobu ile tepe lobu arasındaki oluktur. Hemen önündeki kıvrımda birincil motor alan, arkasındaki kıvrımda ise birincil vücut duyu alanı bulunur.",
  "İşaret parmağını masaya bastır. Parmağını hareket ettirirken oluğun önündeki, basıncı hissederken arkasındaki alan devreye girer.",
  [24, 25, 1, 2],
  "merkezî oluk merkezi sulkus santral sulkus central sulcus rolandik",
)
part(
  23,
  "Silvius yarığı",
  "Sulcus lateralis",
  "Uç beyin",
  [5, 11, 62],
  "Şakak lobunu üstündeki alın ve tepe loblarından ayıran derin oluktur. Yan oluk adıyla da bilinir.",
  "Şakak lobunun üst kenarını izlediğinde bu oluğun arkaya doğru nasıl yükseldiğini görebilirsin.",
  [3, 1, 2, 22],
  "sylvius silviyus sylvian fissure lateral sulkus yan oluk",
)
part(
  24,
  "Ön merkez kıvrımı",
  "Gyrus precentralis",
  "Uç beyin",
  [-14, 43, 55],
  "Alın lobunda, Rolando yarığının hemen önündeki kıvrımdır. İstemli hareketlerin yönetiminde görev alan birincil motor korteks burada yer alır.",
  "Sağ elini açıp kapatırken sol yarım küredeki motor alan bu harekete katılır.",
  [22, 25, 1],
  "motor alan motor korteks hareket merkezi presentral girus",
)
part(
  25,
  "Arka merkez kıvrımı",
  "Gyrus postcentralis",
  "Uç beyin",
  [6, 45, 55],
  "Tepe lobunda, Rolando yarığının hemen arkasındaki kıvrımdır. Dokunma, basınç ve vücut konumu gibi bilgileri işleyen birincil vücut duyu alanını içerir.",
  "Gözlerin kapalıyken hangi parmağına dokunulduğunu ayırt etmene bu alan yardım eder.",
  [22, 24, 2],
  "duyu alanı duyu merkezi somatosensoriyel korteks postsentral girus",
)

// Beyincik: dış yapı ve kesit.
const cerebellum = "Arka beyin · Beyincik"
part(
  27,
  "Beyincik yarım küresi",
  "Hemispherium cerebelli",
  cerebellum,
  [62, -38, 42],
  "Beyinciğin iki yanındaki geniş bölümdür. Her yarım küre, vücudun kendi tarafındaki kol ve bacağın hareketlerini ayarlamaya katılır. Uç beyinde ise bu ilişki çaprazdır.",
  "Sağ elinle yazı yazarken beyinciğin sağ yarım küresi, uç beynin sol yarım küresiyle birlikte çalışır.",
  [28, 31, 33, 54],
  "beyincik lobu hemisfer",
)
part(
  28,
  "Vermis",
  "Vermis cerebelli",
  cerebellum,
  [62, -22, 3],
  "İki yarım kürenin arasında uzanan dar orta bölümdür. Gövde ve boyun kaslarının eş güdümüne, duruş ile yürüyüşün dengelenmesine katkı sağlar.",
  "Otobüste ayakta dururken gövdeni dik tutmaya çalıştığında bu bölge devreye girer.",
  [27, 35, 19],
  "solucan orta bölüm",
)
part(
  29,
  "Birincil yarık",
  "Fissura prima",
  cerebellum,
  [50, -6, 20],
  "Beyinciğin ön lobunu arka lobundan ayıran derin yarıktır.",
  "Beyinciği üstten izlediğinde yaprakların arasında öne doğru açılan en belirgin çizgilerden biridir.",
  [30, 27, 28],
  "primer fissür",
)
part(
  30,
  "Yatay yarık",
  "Fissura horizontalis",
  cerebellum,
  [84, -26, 28],
  "Yarım kürelerin arka kenarı boyunca uzanır. Üst ve alt yüzlerin arasındaki sınırı belirginleştirir.",
  "Arkadan bakınca yarım küreyi yatay olarak bölen derin çizgiyi yana doğru izle.",
  [29, 27],
  "horizontal fissür",
)
part(
  31,
  "Beyincik kabuğu",
  "Cortex cerebelli",
  cerebellum,
  [72, -30, -30],
  "Beyinciğin dışını örten ince gri madde tabakasıdır. Yaprak adı verilen sık kıvrımlar sayesinde küçük bir hacme geniş bir yüzey sığar.",
  "Kesitte koyu şerit granüler tabakayı, dıştaki açık şerit moleküler tabakayı gösterir. Kabuk hücreleri görünümünde tek bir yaprağı büyütebilirsin.",
  [40, 57, 42, 32],
  "gri madde folia folya korteks",
)
part(
  32,
  "Beyincik ak maddesi",
  "Corpus medullare cerebelli",
  cerebellum,
  [52, -30, -22],
  "Kabuğa gelen ve kabuktan çıkan sinir liflerinden oluşur. Çoğu miyelinli olduğu için açık renkli görünür. Derin çekirdekler bu bölgenin içindedir.",
  "Kesitte açık renkli alanın yapraklara girerken nasıl daraldığını izle. Bu dallanma orta kesitte hayat ağacını oluşturur.",
  [19, 31, 33],
  "beyaz madde medulla",
)
part(
  33,
  "Dişli çekirdek",
  "Nucleus dentatus",
  cerebellum,
  [45, -29, -18],
  "Beyinciğin en büyük derin çekirdeğidir. Kıvrımlı bir keseye benzer. Yarım küreden gelen bilgiyi talamus üzerinden uç beyne iletir. Hareketin planlanmasına ve zamanlamasına katılır.",
  "Turuncu şeridin öne ve ortaya bakan açıklığını bul. Üst beyincik sapının liflerinin büyük bölümü buradan çıkar.",
  [34, 35, 36, 54],
  "dentat nükleus derin çekirdek",
)
part(
  34,
  "Ara çekirdekler",
  "Nuclei interpositi",
  cerebellum,
  [39, -29, -11],
  "Tıkaç biçimli ve yuvarlak çekirdeklerden oluşur. Kol ve bacak hareketleri sürerken yapılan düzeltmelerde görev alır.",
  "Yeşil çekirdekleri dişli çekirdek ile tepe çekirdeğinin arasında görebilirsin.",
  [33, 35],
  "emboliform globoz interpozit tıkaçsı küremsi",
)
part(
  35,
  "Tepe çekirdeği",
  "Nucleus fastigii",
  cerebellum,
  [41, -29, -3.5],
  "Orta hatta en yakın derin çekirdektir. Vermisten bilgi alır. Denge, duruş ve göz hareketleriyle ilgili beyin sapı merkezlerine bağlanır.",
  "Mavi çekirdek, dördüncü karıncığın çatısının hemen arkasında yer alır.",
  [28, 34, 38],
  "fastigial nükleus",
)
part(
  36,
  "Üst beyincik sapı",
  "Pedunculus cerebellaris superior",
  cerebellum,
  [27, -19, -8],
  "Beyinciği orta beyne bağlar. Derin çekirdeklerden çıkan liflerin büyük bölümü bu yolla beyincikten ayrılır ve orta beyinde karşı tarafa geçer.",
  "Mavi demeti dişli çekirdekten orta beyne doğru izle.",
  [33, 15, 54],
  "süperior serebellar pedinkül",
)
part(
  37,
  "Orta beyincik sapı",
  "Pedunculus cerebellaris medius",
  cerebellum,
  [18, -28, -22],
  "Üç beyincik sapının en kalınıdır. Ponstaki çekirdeklerden çıkan ve karşı tarafa geçen lifleri beyincik kabuğuna taşır.",
  "Ponsun yan tarafından beyinciğe giren geniş lif demetini bul.",
  [16, 58, 52],
  "medius serebellar pedinkül",
)
part(
  38,
  "Alt beyincik sapı",
  "Pedunculus cerebellaris inferior",
  cerebellum,
  [27, -46, -12],
  "Beyinciği omurilik soğanına bağlar. Kas ve eklemlerden gelen bilginin önemli bir bölümünü, iç kulak ve alt zeytin çekirdeğinden gelen lifleri taşır.",
  "Modele önden ve alttan bakınca iki yeşil demetin omurilik soğanının yanından beyinciğe girdiğini görürsün.",
  [17, 53, 59],
  "inferior serebellar pedinkül",
)

// Beyincik kabuğu: tek bir yaprağın büyütülmüş kesiti.
const cortex = "Beyincik kabuğu"
part(
  40,
  "Moleküler tabaka",
  "Stratum moleculare",
  cortex,
  [-46, 12, 0],
  "Kabuğun en dış tabakasıdır. Hücre gövdesi azdır. Purkinje hücrelerinin dendritleri ile paralel lifler arasındaki çok sayıda sinaps burada bulunur.",
  "Ön yüzdeki küçük mavi noktalar, bakış yönünde uzanan paralel liflerin kesitidir.",
  [44, 41, 47, 48],
  "molekuler",
)
part(
  57,
  "Purkinje tabakası",
  "Stratum purkinjense",
  cortex,
  [-27, -4, 0],
  "Purkinje hücrelerinin gövdelerinin yan yana dizildiği tek sıralı tabakadır. Moleküler ve granüler tabakaların arasında kalır.",
  "Turuncu gövdelerin yaprak boyunca tek sıra oluşturduğunu gör.",
  [41, 40, 42],
  "gangliyon tabakası",
)
part(
  41,
  "Purkinje hücresi",
  "Neuron purkinjense",
  cortex,
  [24, 24, -4],
  "Beyincik kabuğunun tek çıkış nöronudur. Dendritleri yassı bir yelpaze gibi dallanır. Aksonu derin çekirdeklere ulaşır ve onları baskılar.",
  "Modeli yandan çevir. Önden geniş görünen dalların yandan ne kadar ince olduğunu göreceksin.",
  [44, 46, 50, 33],
  "purkinye",
)
part(
  42,
  "Granüler tabaka",
  "Stratum granulosum",
  cortex,
  [-17, -35, 0],
  "Kabuğun iç tabakasıdır. Çok sayıda küçük granül hücresi içerir. Yosunsu lifler bu tabakada sinaps yapar.",
  "Mor hücrelerin sıklığını moleküler tabakayla karşılaştır. Gerçekte hücreler burada gösterilenden çok daha sıktır.",
  [43, 45, 49],
  "taneli tabaka granüloz",
)
part(
  43,
  "Granül hücresi",
  "Neuron granulare",
  cortex,
  [17, 6, 2],
  "Beyindeki en küçük ve en kalabalık nöronlardandır. Yosunsu liflerden aldığı bilgiyi dışa doğru uzanan aksonuyla moleküler tabakaya taşır. Akson burada T biçiminde ikiye ayrılır.",
  "Büyük çizilmiş mor hücrelerden birini seç ve ince aksonunu kabuğun dışına doğru izle.",
  [44, 45, 42],
  "taneli hücre granüler hücre",
)
part(
  44,
  "Paralel lifler",
  "Neurofibrae parallelae",
  cortex,
  [28, 35, -12],
  "Granül hücresi aksonlarının T biçiminde ayrıldıktan sonra yaprak boyunca uzanan kollarıdır. Çok sayıda Purkinje hücresinin dendritlerinden geçer ve onları uyarır.",
  "Mavi liflerin, Purkinje yelpazelerinin içinden onlara dik geçtiğini gör.",
  [43, 41, 40],
  "parallel fiber",
)
part(
  45,
  "Yosunsu lif",
  "Neurofibra muscosa",
  cortex,
  [15, -12, 2],
  "Pons çekirdeklerinden, omurilikten ve denge merkezlerinden beyinciğe bilgi getirir. Granül hücrelerini uyarır.",
  "Yeşil lifin yumruk biçimli uçlarını bul. Granül hücrelerinin dendritleri bu uçlarda sinaps yapar.",
  [43, 42, 52, 53],
  "yosunlu lif mossy",
)
part(
  46,
  "Tırmanıcı lif",
  "Neurofibra ascendens",
  cortex,
  [-15, 44, 2],
  "Omurilik soğanındaki alt zeytin çekirdeğinden gelir. Erişkinde bir Purkinje hücresine genellikle tek bir tırmanıcı lif bağlanır ve hücreyi güçlü biçimde uyarır.",
  "Kırmızı lifin Purkinje hücresinin dallarına sarılarak yükselişini izle.",
  [59, 41, 56],
  "tırmanan lif climbing",
)
part(
  47,
  "Sepet hücresi",
  "Neuron corbiferum",
  cortex,
  [-33, 10, 2],
  "Moleküler tabakanın iç kısmındadır. Akson dalları Purkinje gövdelerini sepet gibi sarar ve onları baskılar.",
  "Turkuaz dalların iki yandaki turuncu gövdeleri nasıl sardığına bak.",
  [41, 48, 40],
  "basket",
)
part(
  48,
  "Yıldızsı hücre",
  "Neuron stellatum",
  cortex,
  [1, 46, 2],
  "Moleküler tabakanın dış kısmındaki küçük ara nörondur. Purkinje hücresinin dendritlerini baskılar.",
  "Sarı hücrenin her yöne uzanan kısa dallarını sepet hücresiyle karşılaştır.",
  [47, 40, 41],
  "yıldız hücre stellat",
)
part(
  49,
  "Golgi hücresi",
  "Cellula Golgi",
  cortex,
  [-18, 14, 2],
  "Gövdesi granüler tabakadadır. Dendritleri moleküler tabakaya uzanır. Granül hücrelerine gelen uyarıyı baskılayarak bilgi akışını ayarlar.",
  "Golgi aygıtıyla karıştırma. Golgi aygıtı bir organel, Golgi hücresi ise bir nörondur.",
  [43, 42, 45],
  "golgi nöronu",
)
part(
  50,
  "Purkinje aksonu",
  "Axon neuri purkinjensis",
  cortex,
  [4, -26, 1],
  "Beyincik kabuğundan çıkan tek yoldur. Derin çekirdeklerdeki nöronları baskılar. Bu baskının artıp azalması çekirdeklerin gönderdiği iletiyi biçimlendirir.",
  "Aksonu Purkinje gövdesinden ak maddeye kadar izle. Hareket ayarı görünümünde çekirdeğe ulaştığı yeri görebilirsin.",
  [41, 33, 32],
  "purkinje akson",
)

// Hareket ayarı: sağ elin bardağa uzanması.
const control = "Hareket ayarı"
part(
  51,
  "Motor korteks",
  "Cortex motorius primus",
  control,
  [-14, 43, 50],
  "Alın lobundaki ön merkez kıvrımında yer alır. İstemli hareket emirlerinin önemli bir bölümü buradan çıkar.",
  "Sağ elin hareket emri sol motor korteksten gönderilir.",
  [24, 55, 52, 54],
  "birincil motor alan hareket merkezi",
)
part(
  52,
  "Plan yolu",
  "Tractus corticopontinus",
  control,
  [11, -30, 2],
  "Hareket planının bir kopyasını pons çekirdeklerine götürür. Ponstan çıkan lifler (fibrae pontocerebellares) karşı tarafa geçer ve orta beyincik sapından beyinciğe girer.",
  "Kahverengi yolun ponsta orta hattı geçtiğini izle. Sol korteksin planı sağ beyinciğe ulaşır.",
  [51, 58, 37],
  "kortikopontoserebellar yol",
)
part(
  53,
  "Geri bildirim yolu",
  "Tractus spinocerebellaris",
  control,
  [23, -75, -4.8],
  "Kas ve eklemlerden gelen konum bilgisini beyinciğe taşır. Aynı tarafta yükselir ve alt beyincik sapından girer. Koldan gelen bilgi önce omurilik soğanındaki bir ara duraktan geçer, model bu durağı göstermez.",
  "Mavi yolu aşağıdan yukarı izle. Elin o andaki yeri beyinciğe bu bilgiyle ulaşır.",
  [38, 31, 18],
  "spinoserebellar yol duyu",
)
part(
  54,
  "Düzeltme yolu",
  "Tractus dentatothalamicus",
  control,
  [9, -12, 0],
  "Dişli çekirdekten çıkar, orta beyinde karşı tarafa geçer ve talamusa ulaşır. Ara çekirdeklerin lifleri de bu yola katılır. Talamustan kalkan lifler bilgiyi motor kortekse iletir.",
  "Yeşil yol orta beyinde çaprazlaşır. Hareket emri de omurilik soğanında çaprazlaştığı için sağ beyincik sağ eli etkiler.",
  [33, 34, 36, 51],
  "dentatotalamik yol",
)
part(
  55,
  "Hareket emri yolu",
  "Tractus corticospinalis",
  control,
  [-9, 26, 33],
  "Motor korteksten omuriliğe uzanır. Liflerin büyük bölümü omurilik soğanının alt kısmında karşı tarafa geçer.",
  "Kırmızı yolu soldan başlat. Omurilik soğanında sağa geçtiği yeri bul.",
  [51, 17, 18],
  "kortikospinal yol piramidal yol",
)
part(
  56,
  "Öğrenme sinyali yolu",
  "Tractus olivocerebellaris",
  control,
  [17, -50, 0],
  "Alt zeytin çekirdeğinden karşı taraftaki beyincik kabuğuna uzanır. Lifleri kabukta tırmanıcı lif olarak sonlanır. Beklenen sonuçla gerçekleşen sonuç arasındaki farkın öğrenilmesine katkı sağladığı düşünülür.",
  "Basketbolda aynı atışı tekrarladıkça kuvvetini daha iyi ayarlaman, bu tür öğrenmeye örnektir.",
  [59, 46, 41],
  "olivoserebellar yol hata bildirimi",
)
part(
  58,
  "Pons çekirdekleri",
  "Nuclei pontis",
  control,
  [12, -28, 10],
  "Beyin kabuğundan gelen bilgiyi alır. Buradaki nöronların aksonları karşı tarafa geçerek beyinciğe yosunsu lif olarak ulaşır.",
  "Kahverengi yolun pons çekirdeklerinde durduğunu, sonra yeni liflerle karşıya devam ettiğini izle.",
  [16, 52, 37, 45],
  "pontin çekirdekler",
)
part(
  59,
  "Alt zeytin çekirdeği",
  "Nucleus olivaris inferior",
  control,
  [18, -50, 8],
  "Omurilik soğanının içinde, kıvrımlı bir çekirdektir. Beyinciğe giden tırmanıcı liflerin kaynağıdır.",
  "Kıvrımlı biçimini beyincikteki dişli çekirdekle karşılaştır.",
  [56, 46, 17],
  "inferior oliva zeytinsi",
)

// Biyotik, Sinir Sistemi, s. 7–12. Ek atlas terimleri de aranabilsin.
export const chapters = [
  { title: "Ön beyin", section: "Uç beyin", pages: "9", ids: [20, 22, 12] },
  { title: "Ön beyin", section: "Ara beyin", pages: "9–10", ids: [8, 13] },
  { title: "Orta beyin", pages: "10", ids: [15] },
  { title: "Arka beyin", pages: "10–11", ids: [7, 16, 17, 19] },
  { title: "Merkezî sinir sistemi", pages: "11–12", ids: [21, 18] },
  { title: "Beyincik", section: "Yarım küre, kabuk ve ak madde", pages: "10–11", ids: [27, 31, 32] },
  { title: "Beyincik", section: "Yarıklar, çekirdekler ve saplar", ids: [28, 29, 30, 33, 34, 35, 36, 37, 38] },
  { title: "Beyincik kabuğu", section: "Tabakalar ve hücreler", ids: [40, 57, 42, 41, 43, 47, 48, 49, 50, 44, 45, 46] },
  { title: "Hareket ayarı", section: "Yollar ve duraklar", ids: [51, 52, 58, 55, 53, 54, 59, 56] },
  { title: "Diğer yapılar", ids: [1, 2, 3, 4, 23, 24, 25, 9, 10, 11, 14] },
]
export const order = chapters.flatMap(({ ids }) => ids)
export const subtitle = (p) => p.subtitle || p.latin
export const isLandmark = (id) => id >= 22 && id <= 25
export const modes = [
  {
    name: "Dış görünüm",
    left: [22, 1, 3, 16],
    right: [2, 23, 4, 7],
    eye: [-0.095, -0.105, 1],
    height: 170,
    center: [0, -2, 0],
  },
  {
    name: "Orta kesit",
    hideSlider: true,
    left: [12, 13, 14, 16],
    right: [8, 15, 19, 17],
    eye: [0, 0, 1],
    height: 170,
    center: [0, -2, 0],
  },
  {
    name: "Derin yapılar",
    hideSlider: true,
    hideColor: true,
    labelWidth: 69,
    labelHeight: 60,
    left: [12, 11, 14, 10],
    right: [8, 9, 16, 17],
    eye: [-0.35, 0.16, 1],
    height: 120,
    center: [-6, -25, 0],
  },
  ...views,
]
