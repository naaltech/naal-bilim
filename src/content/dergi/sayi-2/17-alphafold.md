---
issue: 2
order: 17
kind: makale
section: Kimya
title: "AlphaFold: Proteinlerin Şeklini Tahmin Etmek"
authors:
- Ortak Araştırma
pages: 28–29
image: /dergi/sayi-2/kapak-alphafold.webp
links:
- kind: vikipedi
  label: AlphaFold
  url: "https://tr.wikipedia.org/wiki/AlphaFold"
- kind: video
  label: AlphaFold’un hikâyesi (DeepMind)
  url: "https://youtu.be/gg7WjuFs8F4"
references:
- text: "The Royal Swedish Academy of Sciences (2024). *They have revealed proteins’ secrets through computing and artificial intelligence (Nobel Prize in Chemistry 2024 – Popular information)* NobelPrize.org. [nobelprize.org/prizes/chemistry/2024/popular-information](https://www.nobelprize.org/prizes/chemistry/2024/popular-information/)"
  note: Levinthal, CASP, AlphaFold2, Rosetta, Top7; 200 milyon protein, 2 milyon kullanıcı
- text: "Jumper, J., Evans, R., Pritzel, A. ve ark. (2021). Highly accurate protein structure prediction with AlphaFold. *Nature*, 596: 583–589. [doi:10.1038/s41586-021-03819-2](https://doi.org/10.1038/s41586-021-03819-2)"
  note: "AlphaFold2'nin özgün makalesi; CASP14'te deneysel doğruluğa yakın sonuç"
- text: "Kuhlman, B., Dantas, G., Ireton, G. C. ve ark. (2003). Design of a Novel Globular Protein Fold with Atomic- Level Accuracy. *Science*, 302: 1364–1368. [doi:10.1126/science.1089427](https://doi.org/10.1126/science.1089427)"
  note: "Top7: 93 amino asitlik, doğada olmayan, tasarlanmış protein (Baker, 2003)"
- text: "Kryshtafovych, A., Schwede, T., Topf, M. ve ark. (2021). Critical assessment of methods of protein structure prediction (CASP)—Round XIV. *Proteins: Structure, Function, and Bioinformatics*, 89: 1607–1617. [doi:10.1002/prot.26237](https://doi.org/10.1002/prot.26237)"
  note: "CASP14 (2020) sonuçları: yapay zekâ tahminleri deneysel yapılara yaklaştı"
- text: "Anfinsen, C. B. (1973). Principles that Govern the Folding of Protein Chains. *Science*, 181: 223–230. [doi:10.1126/science.181.4096.223](https://doi.org/10.1126/science.181.4096.223)"
  note: "Anfinsen: proteinin şeklini amino asit dizilişi belirler (1972 Nobel'i)"
- text: "Vikipedi, Özgür Ansiklopedi. *AlphaFold*. [tr.wikipedia.org/wiki/AlphaFold](https://tr.wikipedia.org/wiki/AlphaFold)"
- text: "*AlphaFold: The making of a scientific breakthrough*. Google DeepMind, YouTube. [youtu.be/gg7WjuFs8F4](https://youtu.be/gg7WjuFs8F4)"
---

Bir ip düşünün: 100 boncuktan oluşuyor ve her boncuk 20 farklı renkten biri olabilir. İpi bir kutuya koyup salladığınızda kendiliğinden ve her seferinde tamamen aynı biçimde kıvrılıp kusursuz bir üç boyutlu şekle dönüştüğünü hayal edin. Hücrelerimizde her saniye milyarlarca kez gerçekleşen şey tam olarak budur: Amino asit zincirleri katlanarak **protein** olur. Bu şekil, proteinin ne iş yapacağını belirler. Bilim insanları bu şekli, yalnızca zincirin dizilişine bakarak tahmin etmeye 50 yıldan fazla çalıştı. 2020’de yapay zekâ bunu başardı ve 2024 Nobel Kimya Ödülü bu işe verildi.

## Yaşamın alet çantası

Proteinler çoğunlukla 20 amino asitten oluşan zincirlerdir. Hücredeki DNA, hangi amino asidin hangi sırayla dizileceğini belirleyen bir tarif gibi çalışır. Zincir oluşunca kendiliğinden bükülüp katlanır ve kendine özgü üç boyutlu bir yapı kazanır. Bu yapıya göre protein bir kas lifine, bir hormona, bir antikora ya da hücrede kimyasal tepkimeleri olağanüstü bir hassasiyetle yöneten bir **enzime** dönüşür. Hücre yüzeyindeki proteinler de hücreyle çevresi arasında iletişim kapıları işlevi görür.

Proteinlerin üç boyutlu fotoğrafını ilk kez 1950’lerin sonunda John Kendrew ve Max Perutz X-ışını kristalografisiyle çekti (1962 Nobel). Ama bu yöntem zahmetlidir: Önce proteini kristal hâline getirmek gerekir ve bazı proteinler hiç kristalleşmez. Onlarca yıl içinde yalnızca yaklaşık 200 bin proteinin yapısı çözüldü.

<figure>
  <img src="/dergi/sayi-2/alphafold-1.svg" alt="Bir amino asit zinciri, hücrede kendiliğinden katlanarak üç boyutlu bir proteine dönüşür. Şeklin hangi diziliş için nasıl olacağını tahmin etmek, kimyanın büyük sorularından biriydi." width="570" height="426" loading="lazy" decoding="async" />
  <figcaption>Bir amino asit zinciri, hücrede kendiliğinden katlanarak üç boyutlu bir proteine dönüşür. Şeklin hangi diziliş için nasıl olacağını tahmin etmek, kimyanın büyük sorularından biriydi. (Şema: Naal Bilim)</figcaption>
</figure>

## Levinthal paradoksu

Christian Anfinsen 1961’de ilginç bir şey gösterdi: Bir proteini kimyasallarla açtığında protein, serbest bırakılınca her seferinde aynı şekilde yeniden katlanıyordu (1972 Nobel). Demek ki şekil, yalnızca amino asit dizilişi tarafından belirleniyordu. Ancak Cyrus Levinthal 1969’da bir çelişkiye dikkat çekti: Yalnızca 100 amino asitlik bir zincir bile kuramsal olarak en az 10<sup>47</sup> farklı üç boyutlu biçim alabilir. Zincir rastgele denemelerle doğru şekli arasa, evrenin yaşından uzun bir süre gerekirdi. Hücrede ise bu iş birkaç milisaniyede biter. Yani katlanma rastgele değil, kurallara bağlıydı. Ama bu kurallar neydi?

## Proteinler olimpiyatı

Bu soru biyokimyanın büyük “tahmin problemi”ne dönüştü. 1994’te iki yılda bir düzenlenen **CASP** yarışması başladı: Katılımcılara yapısı yeni çözülmüş ama gizli tutulan proteinlerin dizilişi verilir, onlar da şekli tahmin eder. Yıllarca tahminler pek gelişmedi. 2018’de yarışmaya, satranç ustası, nörobilimci ve yapay zekâ öncüsü Demis Hassabis’in kurduğu DeepMind ekibi AlphaFold ile katıldı. Önceki yıllarda en iyi tahminler yaklaşık yüzde 40 doğruluğa ulaşırken AlphaFold yaklaşık yüzde 60’a çıktı. Kazandı ama bu yeterli değildi; yapı tahminlerinin yüzde 90’a yakın olması gerekirdi.

Takım tıkandı. O sırada ekibe yeni katılan John Jumper devreye girdi. Fizik ve proteinler konusundaki birikimini kullanan Jumper ve Hassabis, modeli baştan tasarladı. Yeni **AlphaFold2**, yapay zekâdaki büyük atılımlardan biri olan “transformer” ağlarını kullanıyordu; bunlar, devasa veriler içinde hangi örüntünün önemli olduğunu seçebiliyor. Bilinen tüm protein yapıları ve amino asit dizilişleriyle eğitilen model, 2020’deki CASP yarışmasında çoğu durumda X-ışını kristalografisine yakın doğruluğa ulaştı. Yarışmayı düzenleyenler, biyokimyanın 50 yıllık sorununun çözüldüğünü anladı. CASP’ın kurucularından John Moult, 4 Aralık 2020’de yarışmayı bitirirken “Şimdi ne olacak?” diye sordu.

## Sıfırdan protein tasarlamak

Ödülün öbür yarısı David Baker’ın. Baker, 1990’larda **Rosetta** adlı bir yazılım geliştirdi ve bu yazılımı tersten kullanma fikrine ulaştı: İstenen şekli girin, program size o şekle katlanacak bir amino asit dizilişi önersin. 2003’te Baker’ın ekibi, doğada bulunmayan, 93 amino asitlik **Top7** adlı proteini tasarladı ve bakterilere ürettirdi. X-ışını ile bakıldığında protein, tasarlanan şekle neredeyse tıpatıp uyuyordu. İlk kez doğada hiç var olmayan bir proteini tasarlayıp elde etmişti. Baker, Rosetta’nın kodunu herkese açtı ve dünya çapında bir araştırma topluluğu bu alanı büyüttü.

## Dakikalara inen yıllar

Hassabis ve Jumper, önce tüm insan proteinlerinin, ardından bilinen yaklaşık 200 milyon proteinin neredeyse tamamının yapısını tahmin etti. AlphaFold2’nin kodu da herkese açıldı: Ekim 2024’e kadar 190 ülkeden iki milyondan fazla kişi kullandı. Eskiden yıllar süren bir iş artık dakikalar içinde yapılabiliyor. Model kusursuz değil ama her tahmin için ne kadar güvenilir olduğunu da söylüyor.

Antibiyotik direncinin nasıl oluştuğunu anlamak, bazı mikropların plastiği neden parçalayabildiğini çözmek ya da yeni ilaçlar tasarlamak için artık proteinin şeklini öğrenmek yıllar değil, birkaç dakika alıyor.

<figure class="decor">
  <img src="/dergi/sayi-2/alphafold-2.svg" alt="proteinin sarmal katlanışı" width="545" height="163" loading="lazy" decoding="async" />
  <figcaption>elica alfa · proteinin sarmal katlanışı</figcaption>
</figure>
