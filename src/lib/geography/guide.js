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
}
