---
issue: 2
order: 11
kind: makale
section: Fizik
title: Yumurta Neden Geri Birleşmez? Entropi ve Zamanın Oku
authors:
- Ömer Ziya ATMACI
pages: '20'
image: /dergi/sayi-2/kapak-entropi.webp
links:
- kind: vikipedi
  label: Entropi
  url: "https://tr.wikipedia.org/wiki/Entropi"
- kind: video
  label: Entropi ve zamanın oku (Royal Institution)
  url: "https://youtu.be/L46SwgDT9To"
references:
- text: "Bureau International des Poids et Mesures (BIPM) (2026). *SI defining constants.* BIPM. [bipm.org/en/measurement-units/si-defining-constants](https://www.bipm.org/en/measurement-units/si-defining-constants)"
  note: "Boltzmann sabiti k = 1,380 649×10<sup>−23</sup> J/K (tam değer, SI 2019)"
- text: "Clausius, R. (1865). Ueber verschiedene für die Anwendung bequeme Formen der Hauptgleichungen der mechanischen Wärmetheorie. *Annalen der Physik*, 201(7): 353–400. [doi:10.1002/andp.18652010702](https://doi.org/10.1002/andp.18652010702)"
  note: "Entropi kavramı ve 'evrenin entropisi maksimuma gider' (1865)"
- text: "Sharp, K. ve Matschinsky, F. (2015). Translation of Ludwig Boltzmann's Paper “On the Relationship between the Second Fundamental Theorem of the Mechanical Theory of Heat and Probability Calculations Regarding the Conditions for Thermal Equilibrium” (Wien. Ber. 1877, 76: 373–435) *Entropy*, 17(4): 1971–2009. [doi:10.3390/e17041971](https://doi.org/10.3390/e17041971)"
  note: Entropinin olasılıksal temeli (Boltzmann, 1877); mikro durum sayısının logaritması
- text: "Lebowitz, J. L. (2008). Time's arrow and Boltzmann's entropy. *Scholarpedia*, 3(4): 3448. [doi:10.4249/scholarpedia.3448](https://doi.org/10.4249/scholarpedia.3448)"
  note: Boltzmann entropisi, zamanın oku ve evrenin düşük entropili başlangıcı
- text: "Vikipedi, Özgür Ansiklopedi. *Entropi*. [tr.wikipedia.org/wiki/Entropi](https://tr.wikipedia.org/wiki/Entropi)"
- text: "*Entropy and the Arrow of Time*. The Royal Institution, YouTube. [youtu.be/L46SwgDT9To](https://youtu.be/L46SwgDT9To)"
---

Bir yumurtayı yere düşürürseniz kırılır. Kırık yumurtanın kendiliğinden toplanıp bütün hâlinde elinize zıpladığını ise hiç görmediniz. Oysa Newton’dan Maxwell’e temel fizik yasalarının neredeyse tamamı zamanda tersinirdir: Ters oynatılan bir film hiçbir yasaya aykırı değildir. Peki bu olayların yalnızca bir yönde gerçekleşmesini ne sağlıyor? Cevap, 19. yüzyılda bulunan ve fiziğin en derin fikirlerinden biri olan **entropidir**.

## Sayma işi

Entropiye çoğu zaman “düzensizlik” denir, ama daha doğru bir tanım olasılıkla ilgilidir. Bir kart destesini karıştırdığınızı düşünün. 52 kartın dizilişi yaklaşık 8×10<sup>67</sup> (8’in ardından 67 basamak) farklı biçimde olabilir; yalnızca biri “kusursuz sıralı” dizilişidir. Karıştırdığınızda sıralı bir deste bulmayı beklemezsiniz, çünkü düzensiz görünen dizilişlerin sayısı kıyaslanamayacak kadar fazladır.

Fizikçi Ludwig Boltzmann bu fikri gazlara uyguladı. Bir sistemin gözlemlediğimiz bir durumuna (örneğin “gaz kabın her yerine eşit dağılmış”) karşılık gelen parçacık dizilişlerinin sayısı **W** olsun. Entropi **S = k ln W** ile tanımlanır; burada k, Boltzmann sabitidir (1,380649×10<sup>−23</sup> J/K). Entropi büyükse o durumu oluşturabilecek çok sayıda yol vardır; yani durum “çok olası”dır. Bu formül Boltzmann’ın Viyana’daki mezar taşına da (S = k log W biçiminde) kazınmıştır.

## Gaz neden geri toplanmaz?

Bir kabın yalnızca sol yarısında duran gaz parçacıklarının, perde kaldırılınca kabın her yerine yayıldığını düşünün. Her parçacığın sağda ya da solda olma şansı eşittir. 4 parçacığın hepsinin yeniden sol yarıda toplanma olasılığı 1/16’dır, yani sık görülebilir. 100 parçacıkta bu olasılık yaklaşık 8×10<sup>−31</sup>’e iner. Bir litre havada ise yaklaşık 3×10<sup>22</sup> molekül vardır; olasılık o kadar küçüktür ki evrenin yaşı boyunca beklesek de bir kez bile gerçekleşmez. Geri dönüş yasak değil, yalnızca aşırı derecede olasılık dışıdır.

<figure>
  <img src="/dergi/sayi-2/entropi-1.svg" alt="Kabın bir yarısında toplanmış gaz, kendiliğinden her yere yayılır. N parçacığın hepsinin yeniden aynı yarıda toplanma olasılığı (1/2)<sup>N</sup>’dir ve N büyüdükçe fiilen sıfıra iner." width="606" height="410" loading="lazy" decoding="async" />
  <figcaption>Kabın bir yarısında toplanmış gaz, kendiliğinden her yere yayılır. N parçacığın hepsinin yeniden aynı yarıda toplanma olasılığı (1/2)<sup>N</sup>’dir ve N büyüdükçe fiilen sıfıra iner. (Şema: Naal Bilim)</figcaption>
</figure>

İkinci yasa tam olarak bunu söyler: Yalıtılmış bir sistemin entropisi kendiliğinden azalmaz. Isının sıcaktan soğuğa akması, mürekkebin suda yayılması ve yumurtanın kırılması hep bu yasanın sonucudur. Zamanın “oku” dediğimiz yön, entropinin arttığı yöndür.

## Peki başlangıç neydi?

Bu cevap yeni bir soru doğuruyor: Eğer entropi hep artıyorsa, geçmişte çok daha düşük olmalıydı. Bugün en yaygın yaklaşıma göre evren Büyük Patlama’da olağanüstü düşük entropili bir durumdan başladı ve o günden beri entropi artıyor. Bu başlangıç durumunun neden bu kadar özel olduğu hâlâ açık bir sorudur.

Dünyadaki canlıların entropiyi “azalttığı” yanılgısına da düşmemek gerekir: Dünya yalıtılmış bir sistem değildir. Güneş’ten düşük entropili, yoğun ışık gelir; Dünya bunu uzaya daha düşük sıcaklıkta ve daha dağınık ısı olarak geri verir. Yaşam bu akıştan beslenir ve evrenin toplam entropisi yine artar.
