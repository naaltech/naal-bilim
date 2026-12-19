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
  [19, 16, 1],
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
  "Açık renkli dalların mor kıvrımlara doğru nasıl inceldiğini izle. Bu çizimde dallar, ak maddenin dağılımını şematik olarak gösteriyor.",
  [7, 16],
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

// Biyotik, Sinir Sistemi, s. 7–12. Ek atlas terimleri de aranabilsin.
export const chapters = [
  { title: "Ön beyin", section: "Uç beyin", pages: "9", ids: [20, 22, 12] },
  { title: "Ön beyin", section: "Ara beyin", pages: "9–10", ids: [8, 13] },
  { title: "Orta beyin", pages: "10", ids: [15] },
  { title: "Arka beyin", pages: "10–11", ids: [7, 16, 17, 19] },
  { title: "Merkezî sinir sistemi", pages: "11–12", ids: [21, 18] },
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
]
