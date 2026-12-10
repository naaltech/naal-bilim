---
issue: 2
order: 1
kind: makale
section: Biyoloji
title: "Işıkla Beyin Kontrolü: Optogenetik"
authors:
- Cem YILMAZ
pages: 5–6
image: /dergi/sayi-2/kapak-optogenetik.webp
links:
- kind: vikipedi
  label: Optogenetik
  url: "https://tr.wikipedia.org/wiki/Optogenetik"
- kind: video
  label: Optogenetiğin gelişimi (iBiology)
  url: "https://youtu.be/MUGky_QaaV0"
references:
- text: "The Nobel Committee for Physiology or Medicine (2026). *The Nobel Prize in Physiology or Medicine 2026 – Popular information: A light-sensitive algal protein energised neuroscience.* NobelPrize.org. [nobelprize.org/prizes/medicine/2026/popular-information](https://www.nobelprize.org/prizes/medicine/2026/popular-information/)"
  note: Hegemann–Nagel keşfi, 0,5 ms/10 ms, 0,2 ms, 90 milyar nöron, 2012 engram, klinik denemeler
- text: "Nagel, G., Szellas, T., Huhn, W. ve ark. (2003). Channelrhodopsin-2, a directly light-gated cation-selective membrane channel. *Proceedings of the National Academy of Sciences*, 100(24): 13940–13945. [doi:10.1073/pnas.1936192100](https://doi.org/10.1073/pnas.1936192100)"
  note: "ChR2'nin ışıkla açılan kanal olduğu; kurbağa yumurtası, HEK ve BHK hücrelerinde (0,2 ms)"
- text: "Boyden, E. S., Zhang, F., Bamberg, E. ve ark. (2005). Millisecond-timescale, genetically targeted optical control of neural activity. *Nature Neuroscience*, 8(9): 1263–1268. [doi:10.1038/nn1525](https://doi.org/10.1038/nn1525)"
  note: ChR2 ile memeli nöronlarının milisaniye hızında ışıkla ateşlenmesi (2005)
- text: "Adamantidis, A. R., Zhang, F., Aravanis, A. M. ve ark. (2007). Neural substrates of awakening probed with optogenetic control of hypocretin neurons. *Nature*, 450(7168): 420–424. [doi:10.1038/nature06310](https://doi.org/10.1038/nature06310)"
  note: Uyuyan farelerin hipokretin nöronlarına ışık tutarak uyandırılması (2007)
- text: "Liu, X., Ramirez, S., Pang, P. T. ve ark. (2012). Optogenetic stimulation of a hippocampal engram activates fear memory recall. *Nature*, 484(7394): 381–385. [doi:10.1038/nature11028](https://doi.org/10.1038/nature11028)"
  note: Korku anısı (engram) hücrelerinin ışıkla yeniden harekete geçirilip donma yaratması
- text: "Vikipedi, Özgür Ansiklopedi. *Optogenetik*. [tr.wikipedia.org/wiki/Optogenetik](https://tr.wikipedia.org/wiki/Optogenetik)"
- text: "*Karl Deisseroth (Stanford / HHMI): Development of Optogenetics*. iBiology Science Stories, YouTube. [youtu.be/MUGky_QaaV0](https://youtu.be/MUGky_QaaV0)"
---

Bir fare kafesinde sakin sakin dolaşıyor. Ortada tehlikeli hiçbir şey yok; ama araştırmacı bir düğmeye basıyor ve farenin kafatasına yerleştirilmiş ince bir optik fiberden beyne mavi bir ışık süzülüyor. Fare bir anda olduğu yerde donup kalıyor, sanki bir yırtıcıyla karşılaşmış gibi. Araştırmacılar hayvana dokunmadı; yalnızca belirli bir grup sinir hücresine ışık tuttu. 2012’de yapılan bu deney, beyinde bir korku anısını “yeniden yakmayı” başardı. Bu yöntemin mucitleri Karl Deisseroth, Peter Hegemann ve Georg Nagel, 2026 Nobel Fizyoloji veya Tıp Ödülü’nü paylaştı.

## Bulanık bir fotoğraf

Yaklaşık 1,3 kilogram gelen beynimizde yaklaşık 90 milyar **sinir hücresi (nöron)** vardır ve her biri binlerce hücreyle bağlantı kurar. Yirminci yüzyılda bilim insanları hangi bölgenin hangi işi yönettiğini bulmayı başardı, ama yöntemler kabaydı: belirli bir hücre türünün bir davranışa ya da duyguya doğrudan neden olduğunu kanıtlamak neredeyse imkânsızdı. Beyin, ayrıntıları eksik bulanık bir fotoğraf gibiydi.

DNA’nın çift sarmalının keşfinden birkaç on yıl sonra Francis Crick (1962 Nobel) bir hayal kurdu: sinir hücrelerini tek tek açıp kapatabileceğimiz bir “anahtar”. Sinyaller çok hızlı ilerlediği için en uygun araç ışık olabilirdi; yeter ki hücreleri ışığa duyarlı yapmanın yolu bulunsun. Crick bile fikrin biraz akıl dışı göründüğünü kabul ediyordu.

## Yosunun gözü

Çözüm, beyinle hiç ilgisi olmayan bir yerden geldi: tek hücreli yeşil bir yosun olan *Chlamydomonas*’tan. Bu yosun ışığa doğru yüzer; ışığı, hücre yüzeyindeki turuncu küçük bir nokta olan “göz lekesi” ile algılar. Bu noktada **retinal** adlı ışık yakalayıcı bir molekül bulunur.

1990’ların başında Münih’teki Max Planck Biyokimya Enstitüsü’nde Peter Hegemann basit bir soru sordu: Yosun ışığa nasıl bu kadar hızlı tepki veriyor? Ölçümler şaşırtıcıydı: göz lekesine ışık düştükten yalnızca yarım milisaniye sonra elektrik sinyali oluşuyordu. İnsan gözünde ise ışık, birçok basamaklı kimyasal bir zincirle sinyale dönüşür ve bu en az 10 milisaniye sürer. Yosun bizden en az yirmi kat hızlıydı.

Hegemann’ın tek açıklaması vardı: Süreç yosunda çok daha basit olmalıydı. Hipotezine göre tek bir protein hem ışığı yakalıyor hem de hücre zarında bir kapı, yani **iyon kanalı** gibi açılıyordu. O sırada bilinen hiçbir iyon kanalı tek başına ışığa tepki vermediği için bu fikre kuşkuyla bakıldı.

## Kurbağa yumurtasında kanıt

Proteini yosundan ayırmak yıllarca başarısız oldu: göz lekesindeki proteinler yerlerinden çıkarılınca bozuluyordu. Dönüm noktası, Japon araştırmacıların *Chlamydomonas*’ın genomunu haritalayıp binlerce geni paylaşmasıyla geldi. Hegemann’ın grubu, ışık yakalayan bilinen proteinlere benzeyen iki gen buldu ve bunları Frankfurt’taki Max Planck Biyofizik Enstitüsü’nden Georg Nagel’e gönderdi.

Nagel proteinleri incelemek için kurbağa yumurta hücrelerini kullanıyordu. İki geni ayrı yumurta gruplarına enjekte etti; hücreler proteinleri üretip zarlarına yerleştirdi. Işık tutulunca kanallar açıldı ve pozitif yüklü iyonlar içeri aktı. Hegemann’ın on yıl önceki hipotezi doğruydu. Proteinlere **kanalrodopsin**-1 ve -2 adı verildi; ikincisi ışık darbesinden sonra 0,2 milisaniye içinde açılıyordu. Gen insan embriyonik böbrek hücrelerine ve hamster böbrek hücrelerine aktarıldığında bu hücreler de ışığa duyarlı hâle geldi. 2003’te yayımlanan çalışma, bu proteinin ışıkla elektrik sinyali üretmek için güçlü bir araç olabileceğini öne sürdü.

<figure>
  <img src="/dergi/sayi-2/optogenetik-1.svg" alt="Kanalrodopsin-2, ışık yokken kapalı bir kapı gibidir; mavi ışık düşünce açılır ve pozitif yüklü iyonlar hücreye girerek elektrik sinyali oluşturur." width="610" height="426" loading="lazy" decoding="async" />
  <figcaption>Kanalrodopsin-2, ışık yokken kapalı bir kapı gibidir; mavi ışık düşünce açılır ve pozitif yüklü iyonlar hücreye girerek elektrik sinyali oluşturur. (Şema: Naal Bilim)</figcaption>
</figure>

## Beyne taşımak

Bayrağı Stanford Üniversitesi’nden genç bir bilim insanı, Karl Deisseroth devraldı. Tıp eğitimi sırasında psikiyatri kliniğinde gördüğü hastaların acısı, onu beynin canlıyken nasıl çalıştığını anlamaya itmişti. Kanalrodopsin-2’yi duyunca Nagel’e yazıp geni istedi ve sıçan sinir hücrelerine aktardı. Mavi ışık tuttuğunda hücreler anında ateşlendi ve sinyali komşularına iletti. 2005’te yayımlanan bu sonuçla ilk büyük eşik aşıldı; yöntem 2006’da **optogenetik** adını aldı.

Bir yıl sonra Deisseroth’un ekibi canlı farelerin beyninde belirli hücreleri çalıştırdı: motor korteksteki hücrelere kanalrodopsin-2 geni yerleştirildi, kafatasındaki küçük bir delikten giren ince bir optik fiberle ışık tutuldu ve farenin bıyıkları kımıldadı. Aynı yıl uyuyan fareler ışıkla uyandırıldı. 2012’de Susumu Tonegawa ile yapılan çalışmada ise korku yaşayan farelerde anıyı taşıyan hücreler işaretlendi. Bu hücreler daha sonra ışıkla yeniden harekete geçirildiğinde fareler tehlikede olmadıkları hâlde korku belirtisi gösterdi. Bir anının hangi hücrelere dayandığı ilk kez bu kadar doğrudan gösterilmişti: bu hücre örüntüsüne **engram** denir.

## Işıkla neler öğrendik?

Optogenetik sayesinde ağrıyı, susuzluğu, yemek yemeyi, ödülü, dikkati ve sosyal davranışı yöneten sinir devreleri tek tek haritalanıyor. Hatta sirkadiyen ritmi düzenleyen ve bağışıklık sistemi harekete geçince ateş çıkmasına yol açan hücreler bulundu. Yavrularına bakan fare annelerde yuvaya toplama ile yalama davranışının ayrı devrelerce yönetildiği görüldü. Yöntem beyinle sınırlı da değil: Deisseroth kalbin daha sert çalışmasının kaygıyı artırabildiğini gösterdi; başka araştırmacılar bağırsakta şekeri tatlandırıcılardan ayırt eden hücreleri buldu.

## Tedaviye giden yol

Yöntem depresyon, kaygı, şizofreni, Alzheimer ve Parkinson gibi hastalıkların anlaşılmasına katkı sağlıyor. İlk klinik denemeler de başladı: retinadaki ışığa duyarlı hücreleri yok eden bir hastalık yüzünden görmeyen bir kişinin gözüne kanalrodopsine benzer bir protein yerleştirildi. Özel ışıklı gözlük sayesinde kişi masadaki nesneleri ayırt edip tutabildi. Kulak salyangozu (koklea) implantlarının da elektrik yerine ışıkla çalışarak daha hassas hâle gelmesi umuluyor.

Bir göl yosununun ışığa doğru yüzmesini merak eden bir araştırmacının sorusu, bugün dünyanın dört bir yanındaki laboratuvarlarda beynin sırlarını çözüyor. Bilimde en büyük keşifler çoğu kez en beklenmedik yerlerden gelir.
