const earth = [
  "Natural Earth · Yeryüzü dokusu",
  "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-natural-earth-1/",
]
export const guide = {
  koordinatlar: {
    modes: ["Enlem", "Boylam"],
    about:
      "Başlangıç noktası yaklaşık İstanbul konumudur. Bir koordinatı değiştirirken diğeri sabit kalır. Kırmızı paralel ile mavi meridyenin kesiştiği noktayı izle. Küre üzerinde 15° aralıklarla çizilmiş kılavuzlar var. Yerel güneş saati farkı Greenwich’e göre hesaplanır. Ülkelerin kullandığı resmî saatler farklı olabilir.",
    sources: [earth],
  },
  mevsimler: {
    modes: ["21 Haziran", "Ekinoks", "21 Aralık"],
    about:
      "İlk görünümde kuzey yukarıdadır. Güneş ışınlarının Ekvator düzlemiyle yaptığı açı, Dünya’nın eksen eğikliği ve yörüngedeki konumuna göre değişir. Sarı oklar paralel ışınları, kırmızı çizgi seçtiğin paraleli gösterir. Tarihler temsilîdir. Gündüz süresi Güneş’in merkezi ufkun üzerindeyken geçen süredir. Kırılma, yer şekilleri ve Güneş diskinin genişliği hesaba katılmadı.",
    sources: [
      earth,
      [
        "NASA · Gün dönümleri ve ekinokslar",
        "https://science.nasa.gov/earth/earth-observatory/an-epic-view-of-the-seasons/",
      ],
      ["NOAA · Güneş açısı hesapları", "https://gml.noaa.gov/grad/solcalc/solareqns.PDF"],
    ],
  },
  "yamac-yagislari": {
    modes: ["Batıdan esen", "Doğudan esen"],
    about:
      "İki örnekte de rüzgâr dağa nemli hava getirir. Mavi oklar yükselen, turuncu oklar alçalan havayı izler. Yükselen hava yeterince soğuduğunda bulut oluşur. Burada yoğunlaşan suyun bir kısmı yağışla ayrılıyor. Her dağ geçişinde yağış ya da fön görülmez. Renkler örnek bitki örtüsünü gösterir.",
    sources: [
      ["NOAA · Oroğrafik yükselme", "https://forecast.weather.gov/glossary.php?word=OROGRAPHIC+LIFTING"],
    ],
  },
  faylar: {
    modes: ["Normal fay", "Ters fay", "Doğrultu atımlı"],
    about:
      "Oku izleyerek bir bloğun diğerine göre nasıl kaydığını gör. Eğik fay düzleminin üstünde kalan bloğa tavan, altında kalana taban denir. İki bloktaki aynı renkli tabakaları ve kırılmadan önceki dere izini karşılaştır. Kayma çubuğu örnekteki toplam hareketin yüzdesini verir.",
    sources: [["NPS · Fay türleri", "https://www.nps.gov/articles/faults-and-fractures.htm"]],
  },
  akarsular: {
    modes: ["Çentik vadi", "Menderes", "Delta"],
    about:
      "İlk bakış açısında akarsu arkadan öne akar. Mendereste kıvrımın iki kıyısını karşılaştır. Delta, taşınan malzemenin dalga ve akıntılarla uzaklaştırılandan daha hızlı biriktiği kıyılarda gelişebilir. Her akarsuyun ağzında delta oluşmaz.",
    sources: [
      ["NPS · Mendereste aşınma ve birikme", "https://www.nps.gov/articles/meandering-stream.htm"],
      ["USGS · Delta oluşumu", "https://pubs.usgs.gov/of/1995/0843-b/report.pdf"],
    ],
  },
  volkanlar: {
    modes: ["Kesit", "Dış görünüm"],
    about:
      "Bu örnek bir tabakalı volkandır. Kesitte kırmızı ve sarı renkler magmanın izleyebileceği yolları gösterir. Gerçekte bir magma haznesi kristallerle kısmen dolu olabilir. Magma depolama alanları ve kanalların şekli her volkanda farklıdır.",
    sources: [
      [
        "USGS · Volkan kesiti",
        "https://www.nps.gov/teachers/classrooms/upload/Soda-Bottle-Volcano-Lesson-Plan_USGS_508.pdf#page=12",
      ],
    ],
  },
  "gunes-golgesi": {
    modes: ["21 Haziran", "Ekinoks", "21 Aralık"],
    about:
      "Düz zemindeki çubuk 1 m yüksekliğindedir. Yerel güneş öğlesinde Güneş’in ufuktan yüksekliği enlem ile Güneş’in dik geldiği enlem arasındaki mutlak farkın 90 dereceden çıkarılmasıyla bulunur. Örnek aralık 25°–50° kuzeydir. Bu aralıkta Güneş öğle vakti güneyde, gölge kuzeydedir. Tarihler temsilîdir. Atmosferin ışığı kırması hesaba katılmadı.",
    sources: [["NOAA · Güneş açısı hesapları", "https://gml.noaa.gov/grad/solcalc/solareqns.PDF"]],
  },
  meltemler: {
    modes: ["Gündüz", "Gece"],
    about:
      "Açık havada, büyük ölçekli rüzgârların zayıf olduğu bir kıyıda kara denizden daha hızlı ısınır ve soğur. Alt ok yüzey rüzgârını, üst ok dönüş akımını gösterir. Mavi ve turuncu renkler hava kütlelerinin göreli serinliğini ve sıcaklığını anlatır.",
    sources: [
      ["NOAA · Deniz meltemi", "https://marine.weather.gov/glossary.php?word=Sea+breeze"],
      ["NOAA · Kara meltemi", "https://marine.weather.gov/glossary.php?word=Land+breeze"],
    ],
  },
  "basinc-ruzgar": {
    modes: ["Alçak basınç", "Yüksek basınç"],
    about:
      "Renkli kıvrımlar orta enlemlerde yüzeye yakın rüzgârları, düşey ok havanın merkezdeki genel hareketini gösterir. Dönüşü üstten bakarak incele. Coriolis etkisi hareketli havayı Kuzey Yarım Küre’de sağına, Güney Yarım Küre’de soluna saptırır. Yüzeyde sürtünme de etkilidir. İnce halkalar eş basınç eğrilerini temsil eder.",
    sources: [["NOAA · Basınç merkezlerinde hava hareketleri", "https://www.weather.gov/lmk/basic-fronts"]],
  },
  levhalar: {
    modes: ["Yaklaşma", "Uzaklaşma", "Yanal kayma"],
    about:
      "Levhalar yer kabuğu ile üst mantonun en üstteki sert bölümünü içerir. İlk iki kesitte mavi tonlar deniz tabanını, koyu şeritler levhaları, sıcak tonlar alttaki büyük ölçüde katı fakat uzun sürelerde akabilen mantoyu gösterir. Suyun üst yüzeyi kaldırılmıştır. Oklar hareket yönünü gösterir, hız ölçeği yoktur.",
    sources: [["USGS · Levhaların hareketi", "https://pubs.usgs.gov/gip/dynamic/understanding.html"]],
  },
  kivrimlar: {
    modes: ["Kıvrılma", "Aşınma sonrası"],
    about:
      "Başlangıçta yatay olan tabakaların sıkışmayla kıvrıldığı ve devrilmediği bir örnek. Tabakalar alttan üste doğru gençleşir. İki görünümde de aynı renkteki katmanı takip et. Aşınma tepeleri alçaltıp derindeki kayaçları yüzeye çıkarabilir.",
    sources: [["NPS · Tektonik kıvrılma", "https://www.nps.gov/articles/tectonic-folding.htm"]],
  },
  "deprem-dalgalari": {
    modes: ["6 km derinlik", "15 km derinlik"],
    about:
      "Düşey kesitte, aynı özelliklere sahip katı bir ortamda noktasal bir kaynaktan çıkan dalga cephelerini görüyorsun. Mavi P dalgası 6 km/sn, turuncu S dalgası 3,5 km/sn hızla yayılıyor. Örnek istasyonun dış merkeze uzaklığı 12 km. Gerçekte hızlar kayaçlara göre değişir. Yansımalar, kırılmalar ve yüzey dalgaları burada gösterilmiyor.",
    sources: [
      [
        "EarthScope · Deprem dalgalarının varış zamanları",
        "https://ngf.earthscope.org/hq/inclass/video/epicenter_determine_location_of_an_earthquake",
      ],
    ],
  },
  karst: {
    modes: ["Yüzey", "Mağara"],
    about:
      "Karbondioksit alan su kireç taşını çözebilir. Çatlaklar boyunca genişleyen boşluklar zaman içinde mağaralara dönüşebilir. Mağaraya damlayan su karbondioksit kaybettiğinde kalsiyum karbonat çökelebilir. İkinci görünümde mağaranın ön kısmı kaldırılmıştır.",
    sources: [
      ["NPS · Çözünme mağaraları", "https://www.nps.gov/subjects/caves/solution-caves.htm"],
      ["NPS · Mağara oluşumları", "https://www.nps.gov/jeca/formations-of-jewel-cave.htm"],
    ],
  },
  buzullar: {
    modes: ["Vadi buzulu", "Çekilme sonrası"],
    about:
      "Vadi buzulu, ağırlığı etkisiyle vadi boyunca aşağıya doğru hareket eder. Buzun ve taşıdığı kaya parçalarının aşındırması vadiyi genişletip derinleştirebilir. Buzulun erimeyle kısalması, buzun yokuş yukarı akması anlamına gelmez.",
    sources: [
      ["NPS · Buzulların araziyi şekillendirmesi", "https://www.nps.gov/glac/learn/nature/glacial-geology.htm"],
    ],
  },
  kiyilar: {
    modes: ["Kıyı oku", "Lagün", "Tombolo"],
    about:
      "Dalgalar ve kıyı akıntıları kum ve çakılı kıyı boyunca taşıyabilir. Birikimin yeri ve kıyının biçimine göre farklı şekiller ortaya çıkar. Burada üç ayrı kıyı örneği bulunuyor. Açık mavi sığ suyu, sarı tonlar kumsalı gösterir.",
    sources: [
      [
        "OGM Materyal · Dalga ve akıntıların oluşturduğu şekiller",
        "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/q4vipvpgifl.pdf#page=50",
      ],
    ],
  },
}
