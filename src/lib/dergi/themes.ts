// Zemin, ışık, karşı renk ve ilk etkileşim için ipucu.
export const themes = {
  optogenetik: ["#ffffff", "#1964a9", "#644da8", "Dokunduğun noktadan sinir ağına mavi bir sinyal gönder."],
  "kuantum-biyolojisi": ["#f8fcf9", "#126957", "#ad6920", "Parmağını gezdirerek pusula iğnelerini yönlendir."],
  bakteriyofajlar: ["#fcfaff", "#6943a1", "#117a76", "Mikroskop ışığını gezdirerek fajları bul."],
  "duzenleyici-t-hucreleri": [
    "#fffafb",
    "#a43d60",
    "#34718c",
    "Dokunduğun yerde hücrelerin çevresine yayılan halkaları izle.",
  ],
  icecube: [
    "#f3faff",
    "#096c9e",
    "#16508d",
    "Buzun içinde bir parçacık izi oluştur ve algılayıcıların nasıl ışıldadığını izle.",
  ],
  "muonlar-ve-gorelilik": [
    "#f8fbff",
    "#24659a",
    "#98540b",
    "Gökyüzüne dokun ve müonların bıraktığı izleri takip et.",
  ],
  entropi: ["#ffffff", "#08768a", "#c85625", "Parmağını gezdirerek iki renkteki parçacıkları karıştır."],
  "2025-nobel-fizik": [
    "#fafaff",
    "#275ca9",
    "#8643a0",
    "Dokunarak bir dalga paketi gönder. Engelin ötesindeki zayıf dalgayı izle.",
  ],
  "2026-nobel-kimya": [
    "#ffffff",
    "#08736b",
    "#ab3973",
    "Parmağını gezdirerek molekülü ve ayna görüntüsünü birlikte döndür.",
  ],
  alphafold: ["#ffffff", "#087568", "#6b57ac", "Parmağınla gezindikçe kıvrılan protein zincirini takip et."],
  "haber-bosch": ["#fffdf6", "#476e2c", "#a47217", "Parmağını gezdirerek buğday başaklarını dalgalandır."],
  "lityum-iyon-pil": ["#f8fcfa", "#106c40", "#22779b", "Dokunarak katmanlar arasında hareket eden iyonları izle."],

  "3i-atlas": ["#000000", "#83e9ff", "#ffc697", "Parmağınla kuyruklu yıldıza bir yol çiz."],
  "karanlik-madde": [
    "#000000",
    "#a594ff",
    "#ffce96",
    "Galaksinin çevresinde gezinerek görünmeyen haleyi ortaya çıkar.",
  ],
  "kozmik-simya": [
    "#000000",
    "#ffb457",
    "#ff739f",
    "Bir yıldız patlaması başlat ve elementlerin uzaya saçılışını izle.",
  ],
} as const
export type Theme = keyof typeof themes
