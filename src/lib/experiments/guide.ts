type Experiment = {
  heading: string
  options: string[]
  ranges: [string, string, number, number, number, string][]
  action?: string
  hint: string
  explanation: string
}
export const guide: Record<string, Experiment> = {
  "egik-atis": {
    heading: "Atış açısı",
    options: ["30°", "45°", "60°"],
    ranges: [
      ["angle", "Açı", 5, 85, 45, "°"],
      ["speed", "İlk hız", 5, 50, 30, " m/s"],
    ],
    action: "Fırlat",
    hint: "Yönü değiştirmek için oku sürükle.",
    explanation:
      "Hava direncini ihmal ediyoruz. Cisim atıldığı yüksekliğe geri döner. Yatay hız sabittir, düşey hız her saniye 9,81 m/s azalır. Aynı hızla 30° ve 60° açılarda atış yaparak menzilleri karşılaştır.",
  },
  dalgalar: {
    heading: "Dalga kaynağı",
    options: ["İki kaynak", "Çift yarık", "Tek yarık"],
    ranges: [
      ["wave", "Dalga boyu", 16, 60, 34, " mm"],
      ["gap", "Aralık", 40, 180, 108, " mm"],
    ],
    action: "Dalgaları başlat",
    hint: "Sağdaki eğri ortalama şiddeti gösterir.",
    explanation:
      "Eş fazlı iki noktasal kaynağın dalgaları üst üste biner. Yol farkı dalga boyunun tam katıysa dalgalar birbirini güçlendirir, tek sayıda yarım dalga boyuna eşitse söndürür. Dar yarıkları eş genlikli noktasal kaynaklar olarak modelliyoruz. Yayılmayla genlik kaybını ve yarık genişliğini ihmal ediyoruz.",
  },
  "mercek-ve-aynalar": {
    heading: "Optik eleman",
    options: ["İnce kenarlı mercek", "Kalın kenarlı mercek", "Çukur ayna", "Tümsek ayna"],
    ranges: [
      ["distance", "Cisim uzaklığı", 5, 60, 36, " cm"],
      ["focus", "Odak uzaklığı", 8, 24, 14, " cm"],
    ],
    hint: "Yeşil oku yatay sürükle.",
    explanation:
      "Asal eksene yakın ışınlar için 1/f = 1/dₒ + 1/dᵢ bağıntısını kullanıyoruz. Kesikli çizgiler ışınların uzantılarıdır. Işınlar kesişirse gerçek, yalnız uzantıları kesişirse sanal görüntü oluşur. Turuncu ok görüntüyü gösterir. F odak noktasıdır.",
  },
  "elektrik-devresi": {
    heading: "Bağlantılar",
    options: ["Son teli çıkar", "Telleri kaldır", "Örnek devre"],
    ranges: [
      ["volts", "Pil gerilimi", 1, 12, 6, " V"],
      ["resistance", "Direnç", 1, 50, 10, " Ω"],
    ],
    hint: "Bir teli çıkarmak için ucuna dokun.",
    explanation:
      "İki boş ucu sırayla seçerek bir tel ekle. Her uca bir tel bağlayabilirsin. Pilin iki kutbu arasında kapalı bir yol oluştuğunda akım geçer. Ampulün direnci sabit 10 Ω kabul edilir. Akım I = V/R, ampulün gücü P = I²R ile hesaplanır.",
  },
  "elektrik-alani": {
    heading: "Yükler",
    options: ["Zıt yükler", "İki pozitif", "İki negatif"],
    ranges: [
      ["left", "A konumu", 10, 90, 28, "%"],
      ["right", "B konumu", 10, 90, 72, "%"],
    ],
    hint: "Yükleri çizim üzerinde sürükle.",
    explanation:
      "Her noktada iki eşit büyüklükteki yükün alanlarını vektörel olarak topluyoruz. Oklar, o konumdaki pozitif bir deneme yüküne etki edecek kuvvetin yönünü gösterir. Üç boyutlu alanın yüklerden geçen düzlemdeki çizgilerini görüyorsun.",
  },
  "birim-cember": {
    heading: "Grafikler",
    options: ["İkisi", "Sinüs", "Kosinüs"],
    ranges: [["angle", "Açı", 0, 360, 135, "°"]],
    action: "Döndür",
    hint: "Çemberdeki noktayı sürükle.",
    explanation:
      "Birim çemberin yarıçapı 1’dir. Pozitif yatay eksenden saat yönünün tersine ölçülen açının kosinüsü noktanın yatay, sinüsü düşey koordinatıdır. Açı 360° olduğunda iki grafik de bir tam dönem çizer.",
  },
  "koni-kesitleri": {
    heading: "Kesit",
    options: ["Çember", "Elips", "Parabol", "Hiperbol"],
    ranges: [
      ["tilt", "Düzlemin eğimi", 0, 85, 26, "°"],
      ["view", "Bakış açısı", -70, 70, -26, "°"],
    ],
    hint: "Bakış açısını değiştirmek için sürükle.",
    explanation:
      "Çift koninin yan doğruları yatayla 45° açı yapar. Yatay bir düzlem çember verir. Düzlemi eğdikçe kesit elipse dönüşür. Düzlem yan doğrulardan birine paralelse parabol, iki koniyi de kesiyorsa hiperbol oluşur. Açık eğrilerin yalnızca görünen kısmı çizilir.",
  },
  mandelbrot: {
    heading: "Bölge",
    options: ["Bütün küme", "Denizatı vadisi", "Sarmal"],
    ranges: [],
    hint: "Yaklaşmak için dokun, gezinmek için sürükle.",
    explanation:
      "Her piksel karmaşık bir c sayısıdır. Sıfırdan başla ve her adımda z yerine z² + c yaz. Mutlak değeri 2’yi aşan noktalar kümenin dışındadır. Renkler bu sınıra ne kadar hızlı ulaşıldığını gösterir. Koyu bölgelerde seçilen adım sayısında kaçış gözlenmemiştir.",
  },
}
