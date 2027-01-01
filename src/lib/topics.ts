// Ad, bağlantı ve bölüm sırası hem laboratuvar hem de tam sayfa modeller için ortak.
// Kimya, fizik ve coğrafya kayıtlarının beşinci alanı konunun işlendiği sınıftır. Biyolojide sınıflar biologyGrades listesindedir.
const biology = [
  [
    "deri",
    "Deri ve dokunma",
    "Duyu ve sinir sistemi",
    "Deri katmanlarında dokunma, basınç ve sıcaklık uyarılarını izle.",
  ],
  [
    "burun",
    "Burun ve koku",
    "Duyu ve sinir sistemi",
    "Burun boşluğundan koku soğancığına kadar koku duyusunu incele.",
  ],
  [
    "dil",
    "Dil ve tat",
    "Duyu ve sinir sistemi",
    "Dilin yüzeyinden tat tomurcuklarına ve alıcı hücrelere yaklaş.",
  ],
  [
    "cevresel",
    "Çevresel sinir sistemi",
    "Duyu ve sinir sistemi",
    "Vücuda dağılan sinirleri ve duyu ile hareket yollarını izle.",
  ],
  [
    "otonom",
    "Otonom sinir sistemi",
    "Duyu ve sinir sistemi",
    "Sempatik ve parasempatik sinirlerin organlar üzerindeki etkilerini karşılaştır.",
  ],
  [
    "hayvanlar",
    "Hayvanlarda sinir sistemi",
    "Duyu ve sinir sistemi",
    "Farklı hayvanlardaki sinir ağlarını ve merkezlerini karşılaştır.",
  ],
  [
    "iskelet",
    "İnsan iskeleti",
    "Destek ve hareket",
    "İskeleti döndürerek gövde, baş ve uzuv kemiklerini incele.",
  ],
  [
    "kemik",
    "Uzun kemik",
    "Destek ve hareket",
    "Uzun bir kemiğin kesitinde ilik boşluğunu ve farklı dokuları bul.",
  ],
  [
    "kemik-dokusu",
    "Kemik dokusu",
    "Destek ve hareket",
    "Osteonların yapısına, kemik hücrelerine ve damar kanallarına yaklaş.",
  ],
  [
    "kikirdak",
    "Kıkırdak dokusu",
    "Destek ve hareket",
    "Hiyalin, elastik ve fibröz kıkırdağın doku özelliklerini karşılaştır.",
  ],
  [
    "eklem",
    "Diz eklemi",
    "Destek ve hareket",
    "Diz hareket ederken eklem yüzeylerinin ve bağların konumunu izle.",
  ],
  [
    "kas",
    "Kas dokusu",
    "Destek ve hareket",
    "İskelet kası, kalp kası ve düz kas hücrelerinin yapılarını karşılaştır.",
  ],
  [
    "kasilma",
    "Kas kasılması",
    "Destek ve hareket",
    "Motor nörondan sarkomere kadar uyarıyı takip et, kas sarsısını ve aktin ile miyozinin hareketini izle.",
  ],
  [
    "kol",
    "Antagonist kaslar",
    "Destek ve hareket",
    "Dirsek bükülüp açılırken pazu ve arka kol kasının çalışma ilişkisini incele.",
  ],
  [
    "kalp",
    "Kalp ve dolaşım",
    "İç organlar",
    "Kalbin boşlukları, kapakçıkları ve damarlar boyunca kanın yolunu izle.",
  ],
  [
    "kan",
    "Kan ve damarlar",
    "İç organlar",
    "Kalpten çıkan damarları dokuya kadar izle. Damar duvarını, kılcal alışverişi, kanın bileşenlerini ve pıhtılaşmayı incele.",
  ],
  [
    "lenf",
    "Lenf sistemi",
    "İç organlar",
    "Doku sıvısının lenf kılcallarından toplardamarlara dönüşünü, lenf düğümünü ve yağların taşınmasını izle.",
  ],
  [
    "bagisiklik",
    "Bağışıklık",
    "İç organlar",
    "Deri yarasından lenf düğümüne, doğal savunmadan antikor ve hafıza hücrelerine geç. Alerjik yanıtı aynı dokuda izle.",
  ],
  [
    "akciger",
    "Akciğer ve alveoller",
    "İç organlar",
    "Göğüs kafesinin soluk alırken nasıl genişlediğini izle, hava yollarından alveollerdeki gaz alışverişine yaklaş.",
  ],
  [
    "bobrek",
    "Böbrek ve nefron",
    "İç organlar",
    "Böbreğin iç yapısını incele, nefronda suyun ve çözünen maddelerin yolunu izle.",
  ],
  [
    "sindirim",
    "Sindirim sistemi",
    "İç organlar",
    "Sindirim kanalından ince bağırsağın emilim yüzeyine yaklaş.",
  ],
  [
    "endokrin",
    "Endokrin sistem",
    "İç organlar",
    "İç salgı bezlerini incele, hormonların kan şekerini ve kalsiyumu nasıl dengelediğini izle.",
  ],
  [
    "hucre",
    "İnsan hücresi",
    "Hücre ve bitki biyolojisi",
    "Hücre zarından çekirdeğe yaklaş. Mitokondrinin iç zarını ve salgı yolunu izle.",
  ],
  [
    "dna",
    "DNA ve protein sentezi",
    "Hücre ve bitki biyolojisi",
    "Çift sarmalı döndür. RNA sentezini ve ribozomda amino asitlerin birleşmesini izle.",
  ],
  [
    "bolunme",
    "Mitoz ve mayoz",
    "Hücre ve bitki biyolojisi",
    "Homolog kromozomlarla kardeş kromatitlerin ayrılmasını karşılaştır.",
  ],
  [
    "bitki",
    "Bitki ve fotosentez",
    "Hücre ve bitki biyolojisi",
    "Kökten yaprağa, yaprağın içinden kloroplasta yaklaş ve fotosentezi incele.",
  ],
  [
    "bitki-hucresi",
    "Bitki hücresi",
    "Hücre ve bitki biyolojisi",
    "Çeperden kofula yaklaş. Plastitleri ve plazmolizi incele.",
  ],
  [
    "zar",
    "Zardan madde geçişleri",
    "Hücre ve bitki biyolojisi",
    "Basit difüzyon, aktif taşıma ve kesecikle taşımayı karşılaştır.",
  ],
  [
    "prokaryot",
    "Bakteriler ve arkeler",
    "Canlı çeşitliliği",
    "Bakterinin iç yapısını incele ve arke zarıyla karşılaştır.",
  ],
  [
    "virus",
    "Virüsler",
    "Canlı çeşitliliği",
    "Bakteriyofajın ve zarflı bir virüsün dış örtüsünü ve kalıtsal maddesini incele.",
  ],
  [
    "protistler",
    "Protistler",
    "Canlı çeşitliliği",
    "Öglena, paramesyum ve amibin hareket ve beslenme yapılarını karşılaştır.",
  ],
  ["mantar", "Mantarlar", "Canlı çeşitliliği", "Şapkalı mantardan hif ağına, küften maya hücresine yaklaş."],
  [
    "cicek",
    "Bitkilerde çeşitlilik",
    "Canlı çeşitliliği",
    "Çiçek, kozalak, eğrelti ve kara yosununda üremeye katılan yapıları incele.",
  ],
  [
    "omurgasiz",
    "Omurgasızlar",
    "Canlı çeşitliliği",
    "Farklı hayvan gruplarının vücut planlarını ve hareket yapılarını karşılaştır.",
  ],
  [
    "omurgali",
    "Omurgalılar",
    "Canlı çeşitliliği",
    "Omurgalıların solunum ve beslenme yapılarını karşılaştır.",
  ],
  [
    "bilesenler",
    "Temel bileşenler",
    "Moleküller ve enerji",
    "Su, karbohidrat, yağ ve proteinlerin yapı taşlarına yaklaş.",
  ],
  [
    "enzim",
    "Enzimler",
    "Moleküller ve enerji",
    "Aktif merkezde substratın bağlanışını ve ürünlerin ayrılışını izle.",
  ],
  [
    "atp",
    "ATP ve enerji",
    "Moleküller ve enerji",
    "ATP molekülünü döndür. Hidroliz ile yeniden sentezi karşılaştır.",
  ],
  [
    "sentez",
    "Fotosentez ve kemosentez",
    "Moleküller ve enerji",
    "Tilakoit zarından karbonun bağlanmasına ve kemosenteze geç.",
  ],
  [
    "solunum",
    "Hücresel solunum",
    "Moleküller ve enerji",
    "Glikolizden mitokondriye ilerle. Fermantasyon yollarını karşılaştır.",
  ],
  ["ekosistem", "Ekosistem", "Ekoloji", "Besin ağını, canlıların ilişkilerini ve süksesyonu gözlemle."],
  [
    "donguler",
    "Madde döngüleri",
    "Ekoloji",
    "Suyun, karbonun ve azotun canlılarla çevre arasındaki hareketini izle.",
  ],
  [
    "cevre",
    "Habitat ve çevre",
    "Ekoloji",
    "Habitat parçalanmasının, erozyonun ve su kirliliğinin etkilerini incele.",
  ],
  [
    "ribozom",
    "Ribozom",
    "Hücre ve bitki biyolojisi",
    "Ribozomun iki alt birimini ayır, taşıyıcı RNA ile haberci RNA’nın buluştuğu bölgeyi incele.",
  ],
  [
    "retikulum",
    "Endoplazmik retikulum",
    "Hücre ve bitki biyolojisi",
    "Çekirdek zarfından granüllü keseciklere ve düz kanalcıklara yaklaş.",
  ],
  [
    "golgi",
    "Golgi aygıtı",
    "Hücre ve bitki biyolojisi",
    "Proteinlerin Golgi içindeki değişimini ve farklı hedeflere taşınmasını izle.",
  ],
  [
    "lizozom",
    "Lizozom ve geri dönüşüm",
    "Hücre ve bitki biyolojisi",
    "Hücre içi sindirimi, otofajiyi ve parçalanma ürünlerinin geri kazanılmasını incele.",
  ],
  [
    "virus-dongusu",
    "Virüslerin çoğalması",
    "Canlı çeşitliliği",
    "Bir bakteriyofajın yaşam döngüsünü ve konak hücre ile ilişkisini izle.",
  ],
  [
    "su",
    "Suyun özellikleri",
    "Moleküller ve enerji",
    "Kılcallık, yüzey gerilimi, buz ve ısı alışverişini incele.",
  ],
  [
    "tepkimeler",
    "Dehidrasyon ve hidroliz",
    "Moleküller ve enerji",
    "Küçük moleküller birleşirken veya ayrılırken bağlara ve suya ne olduğunu izle.",
  ],
  [
    "protein",
    "Protein yapısı",
    "Moleküller ve enerji",
    "Amino asit dizisinden hemoglobinin dört zincirli yapısına geç.",
  ],
  [
    "lipit",
    "Yağlar ve fosfolipitler",
    "Moleküller ve enerji",
    "Trigliserit oluşumunu, doymuş ve doymamış zincirleri, fosfolipitleri ve steroitleri karşılaştır.",
  ],
  [
    "enzim-hizi",
    "Enzim etkinliği",
    "Moleküller ve enerji",
    "Sıcaklık, pH, derişim ve yüzey alanı değişirken tepkime hızını incele.",
  ],
  [
    "ayirac",
    "Besin ayıraçları",
    "Moleküller ve enerji",
    "Farklı besin moleküllerinin renk tepkilerini kontrol örnekleriyle karşılaştır.",
  ],
  [
    "fotosentez-hizi",
    "Fotosentez hızı",
    "Hücre ve bitki biyolojisi",
    "Işık, su, sıcaklık ve karbondioksit değiştikçe fotosentezin nasıl sınırlandığını izle.",
  ],
] as const

const chemistry = [
  ["atom-modelleri", "Atom modelleri", "Atom ve periyodik sistem", "Dalton'dan Bohr'a atom modellerini ve Rutherford'un altın levha deneyini incele.", "9. sınıf"],
  ["orbitaller", "Orbitaller ve elektron dizilimi", "Atom ve periyodik sistem", "s, p ve d orbitallerinin biçimini gör. Elektronları orbitallere sırasıyla yerleştir.", "9. sınıf"],
  ["periyodik-tablo", "Periyodik tablo", "Atom ve periyodik sistem", "Blokları, element sınıflarını ve elektron diziliminden periyot ile grup bulmayı incele.", "9. sınıf"],
  ["periyodik-ozellikler", "Periyodik özellikler", "Atom ve periyodik sistem", "Atom yarıçapı, iyonlaşma enerjisi ve elektronegatifliğin tablodaki değişimini sütunlarla karşılaştır.", "9. sınıf"],
  ["metalik-bag", "Metalik bağ", "Kimyasal etkileşimler", "Elektron denizini, metallerin elektrik iletkenliğini ve dövülebilirliğini incele.", "9. sınıf"],
  ["iyonik-bag", "İyonik bağ", "Kimyasal etkileşimler", "Sodyumdan klora elektron aktarımını, NaCl kristal örgüsünü ve iyonik katıların kırılganlığını gör.", "9. sınıf"],
  ["kovalent-bag", "Kovalent bağ ve molekül geometrisi", "Kimyasal etkileşimler", "H₂ bağının oluşumunu, polar ve apolar bağları, molekül biçimlerini ve dipolleri incele.", "9. sınıf"],
  ["etkilesimler", "Moleküller arası etkileşimler", "Kimyasal etkileşimler", "Dipol–dipol, hidrojen bağı, London kuvvetleri ve iyon–dipol etkileşimlerini karşılaştır.", "9. sınıf"],
  ["katilar", "Katılar", "Maddenin hâlleri", "Kristal ve amorf katıların erimesini, iyonik, moleküler, kovalent ağ ve metalik kristalleri incele.", "9. sınıf"],
  ["sivilar", "Sıvılar", "Maddenin hâlleri", "Buhar basıncı, kaynama, viskozite ve kılcallığı deneylerle gözlemle.", "9. sınıf"],
  ["nanoparcacik", "Nanoparçacıklar", "Sürdürülebilirlik", "Parçacık küçüldükçe yüzey alanının nasıl arttığını ve altın nanoparçacıkların renklerini gör.", "9. sınıf"],
  ["tepkime-turleri", "Kimyasal tepkime türleri", "Tepkimeler ve hesaplamalar", "Çökelme, yükseltgenme–indirgenme, asit–baz ve yanma tepkimelerini tanecik düzeyinde izle.", "10. sınıf"],
  ["mol", "Mol kavramı", "Tepkimeler ve hesaplamalar", "Bir mol maddenin kütlesini, tanecik sayısını ve gazların molar hacmini karşılaştır.", "10. sınıf"],
  ["denklestirme", "Denkleştirme ve hesaplamalar", "Tepkimeler ve hesaplamalar", "Atomların tepkimede korunduğunu gör, kütlenin korunumunu ve sınırlayıcı bileşeni incele.", "10. sınıf"],
  ["kinetik-teori", "Kinetik teori ve difüzyon", "Maddenin hâlleri", "Gaz taneciklerinin sıcaklıkla hızlanmasını ve Graham yasasını NH₃–HCl deneyiyle gör.", "10. sınıf"],
  ["gaz-yasalari", "Gaz yasaları", "Maddenin hâlleri", "Boyle, Charles, Gay-Lussac ve Avogadro yasalarını piston, ısıtıcı ve grafiklerle incele.", "10. sınıf"],
  ["cozunme", "Çözünme süreci", "Çözeltiler", "Tuzun iyonik, şekerin moleküler çözünmesini ve benzer benzeri çözer ilkesini izle.", "10. sınıf"],
  ["cozunurluk", "Çözünürlük", "Çözeltiler", "Çözünürlük eğrilerini, doymuşluğu ve gazların çözünürlüğüne basıncın etkisini incele.", "10. sınıf"],
  ["derisim", "Derişim", "Çözeltiler", "Molarite hesapla, çözeltiyi seyrelt ve milyonda bir kısmın (ppm) ne kadar küçük olduğunu gör.", "10. sınıf"],
  ["koligatif", "Koligatif özellikler", "Çözeltiler", "Tuzlu suyun kaynama noktasının yükseldiğini, donma noktasının düştüğünü grafiklerle karşılaştır.", "10. sınıf"],
  ["atmosfer", "Atmosferdeki tepkimeler", "Sürdürülebilirlik", "Ozon tabakasının incelmesini, sera etkisini ve asit yağmurunu tepkimeleriyle incele.", "10. sınıf"],
  ["entalpi", "Tepkime entalpisi", "Enerji ve hız", "Ekzotermik ve endotermik tepkimelerin enerji diyagramlarını ve Hess yasasını incele.", "11. sınıf"],
  ["bag-enerjisi", "Bağ enerjisi", "Enerji ve hız", "Bağların kırılıp oluşmasından tepkime entalpisini hesapla, bağ sağlamlıklarını karşılaştır.", "11. sınıf"],
  ["carpisma", "Çarpışma teorisi", "Enerji ve hız", "Etkin çarpışma için gereken yönelimi, enerji dağılımını ve aktifleşmiş kompleksi gör.", "11. sınıf"],
  ["tepkime-hizi", "Tepkime hızı", "Enerji ve hız", "Derişim, gaz hacmi ve renk değişimiyle tepkime hızını ölç.", "11. sınıf"],
  ["hiz-faktorleri", "Hıza etki eden faktörler", "Enerji ve hız", "Sıcaklık, derişim, katalizör ve yüzey alanının tepkime hızına etkisini karşılaştır.", "11. sınıf"],
  ["denge", "Kimyasal denge", "Kimyasal denge", "N₂O₄ ⇌ 2 NO₂ dengesinin kurulmasını, hızların eşitlenmesini ve denge sabitini izle.", "11. sınıf"],
  ["le-chatelier", "Le Chatelier ilkesi", "Kimyasal denge", "Derişim, sıcaklık ve basınç değişince dengenin hangi yöne kaydığını gör.", "11. sınıf"],
  ["asit-baz", "Asitler ve bazlar", "Kimyasal denge", "Suyun otoiyonlaşmasını, kuvvetli ve zayıf asitleri ve pH ölçeğini incele.", "11. sınıf"],
  ["titrasyon", "Titrasyon", "Kimyasal denge", "Kuvvetli ve zayıf asitleri bazla titre et, pH eğrisini ve belirtecin renk değişimini izle.", "11. sınıf"],
  ["cozunurluk-dengesi", "Çözünürlük dengesi", "Kimyasal denge", "Az çözünen AgCl'nin doygun çözeltisini, Ksp'yi ve ortak iyon etkisini incele.", "11. sınıf"],
  ["yesil-hidrojen", "Yeşil hidrojen", "Sürdürülebilirlik", "Güneş enerjisiyle suyu elektroliz et, hidrojeni yakıt pilinde elektriğe dönüştür.", "11. sınıf"],
  ["mikroplastik", "Mikroplastik ve nanoteknoloji", "Sürdürülebilirlik", "Plastiğin mikro ve nano boyuta parçalanmasını, biyobirikimi ve lotus etkisini gör.", "11. sınıf"],
] as const

export const mathematics = [
  ["platonik-cisimler", "Platonik Cisimler", "Geometri", "Beş düzgün çokyüzlünün köşe, ayrıt ve yüz sayılarını Euler bağıntısıyla karşılaştır."],
  ["mobius-seridi", "Möbius Şeridi", "Topoloji", "Yarım tur bükülmüş bir şeridin tek kenarını izle ve silindirle karşılaştır."],
  ["klein-sisesi", "Klein Şişesi", "Topoloji", "Klein şişesinin üç boyutlu modelindeki kesişimi ve iki Möbius şeridini incele."],
  ["tesseract", "Tesseract", "Geometri", "Noktadan dördüncü boyuta geç. Dört boyutlu hiperküpü döndür ve W kesitlerini incele."],
  ["birim-cember", "Birim Çember", "Trigonometri", "Noktayı döndürerek sinüs ve kosinüs grafiklerini çiz."],
  ["koni-kesitleri", "Koni Kesitleri", "Geometri", "Düzlemi eğerek çember, elips, parabol ve hiperbol elde et."],
  ["mandelbrot", "Mandelbrot Kümesi", "Fraktallar", "Fraktalın kıyılarına yaklaş ve farklı ölçeklerde benzer desenler bul."],
  ["menger-sungeri", "Menger Süngeri", "Fraktallar", "Bir küpü adım adım oyarak fraktal oluştur. Katmanları kaldır ve kalan hacmi ölç."],
  ["torus-dugumleri", "Torus Düğümleri", "Topoloji", "Bir ipin simit yüzeyinde nasıl düğümlendiğini izle. Yonca düğümünü Hopf halkalarıyla karşılaştır."],
  ["donel-cisimler", "Dönel Cisimler", "Geometri", "Düzlemsel bölgeleri döndürerek silindir, koni ve küre oluştur. Taranan hacmi ölç."],
  ["ikinci-derece-yuzeyler", "İkinci Derece Yüzeyler", "Geometri", "Paraboloit ve hiperboloit yüzeylerini yatay bir düzlemle kes. Eyer yüzeyinde hiperbolün nasıl yön değiştirdiğini keşfet."],
  ["sierpinski-dortyuzlusu", "Sierpiński Dörtyüzlüsü", "Fraktallar", "Köşelerde kalan dört kopyayı ayır. Küçülen ayrıtlarla birlikte hacmin nasıl değiştiğini gör."],
  ["helis", "Helis", "Eğriler", "Silindire sarılan bir eğrinin adımını değiştir. Sarım sayısı ile uzunluk arasındaki ilişkiyi incele."],
  ["lissajous-egrileri", "Lissajous Eğrileri", "Eğriler", "Üç dik doğrultudaki sinüzoidal hareketlerin tek bir uzay eğrisi oluşturmasını izle."],
  ["bezier-egrisi", "Bézier Eğrisi", "Eğriler", "Kontrol noktalarını art arda birleştirerek eğri üzerinde bir nokta oluştur."],
  ["dik-prizmalar", "Dik Prizmalar", "Geometri", "Taban çokgenini ve yüksekliği değiştirerek yüzey alanı ile hacmi karşılaştır."],
  ["kesik-piramit", "Kesik Piramit", "Geometri", "Bir piramidi tabana paralel kes. Üst tabanın alanını ve geriye kalan hacmi ölç."],
  ["cavalieri-ilkesi", "Cavalieri İlkesi", "Geometri", "Aynı yükseklikteki kesitleri karşılaştır. Eğik bir cismin hacminin neden değişmediğini incele."],
  ["kuresel-ucgen", "Küresel Üçgen", "Geometri", "Büyük çember yaylarından oluşan bir üçgenin açı toplamını ve alanını ölç."],
  ["kup-acinimlari", "Küp Açınımları", "Geometri", "Altı kareyi ortak ayrıtları boyunca katla. Farklı düzlemsel ağlardan aynı küpü oluştur."],
  ["uzayda-vektorler", "Uzayda Vektörler", "Cebir", "İki birim vektör arasındaki açıyı değiştir. Toplam, fark ve vektörel çarpımı karşılaştır."],
  ["determinant", "Determinant ve Hacim", "Cebir", "Bir paralelyüzlünün yönü değişirken determinantın işaretini ve hacmi izle."],
  ["iki-zar", "İki Zarın Toplamı", "Olasılık", "İki zarın 36 sıralı sonucunu incele. Bir toplamın olasılığını sütunları sayarak bul."],
  ["riemann-toplami", "Riemann Toplamı", "Analiz", "Eğrinin altını dikdörtgenlerle doldur. Sol, orta ve sağ uç seçimlerinin hatalarını karşılaştır."],
  ["minimal-yuzeyler", "Minimal Yüzeyler", "Geometri", "Katenoit parçasını helikoide dönüştür. Yüzeydeki uzunlukların nasıl korunduğunu incele."],
  ["kure-paketleme", "Küre Paketleme", "Geometri", "Bir küreye dokunan en yakın komşuları üç farklı kristal diziliminde say."],
  ["altin-aci", "Kürede Altın Açı", "Diziler", "Küreye eşit yükseklik aralıklarında noktalar yerleştir. Altın açıyla rasyonel dönüşleri karşılaştır."],
] as const

// Fizik konuları MEB öğretim programındaki sınıf ve ünite sırasını izler.
export const physics = [
  ["vektorler", "Vektörlerin Toplanması", "Mekanik", "İki kuvveti uç uca ekleme ve paralelkenar yöntemiyle topla. Açıyı değiştirip bileşkeyi izle.", "9. sınıf"],
  ["kaldirma-kuvveti", "Kaldırma Kuvveti", "Akışkanlar", "Cismin özkütlesini ve sıvıyı değiştir. Yüzen, askıda kalan ve batan cisimlerde kuvvetleri karşılaştır.", "9. sınıf"],
  ["bernoulli", "Bernoulli İlkesi", "Akışkanlar", "Daralan boruda suyun nasıl hızlandığını ve basıncının nasıl düştüğünü izle.", "9. sınıf"],
  ["hal-degisimi", "Isınma ve Hâl Değişimi", "Isı ve enerji", "Buzu ısıtıp buhara dönüştür. Sıcaklık grafiğini ve taneciklerin düzenini birlikte izle.", "9. sınıf"],
  ["hareket-grafikleri", "Hareket Grafikleri", "Mekanik", "Aracın hızını ve ivmesini değiştir. Konum, hız ve ivme grafiklerini aynı anda oku.", "10. sınıf"],
  ["mekanik-enerji", "Mekanik Enerji", "Isı ve enerji", "Topu pistten bırak. Potansiyel, kinetik ve ısı enerjisinin birbirine dönüşümünü izle.", "10. sınıf"],
  ["elektrik-devresi", "Elektrik Devresi", "Elektrik ve manyetizma", "Pil, direnç ve ampulü kablolarla bağla. Akım ve parlaklığı karşılaştır.", "10. sınıf"],
  ["direncler", "Dirençlerin Bağlanması", "Elektrik ve manyetizma", "İki direnci seri ve paralel bağla. Ana kol akımını, gerilimleri ve eşdeğer direnci karşılaştır.", "10. sınıf"],
  ["sarkac", "Yay Sarkacı ve Basit Sarkaç", "Dalgalar", "Kütleyi, yayı ve ipin uzunluğunu değiştir. Periyodu neyin etkilediğini grafikten bul.", "10. sınıf"],
  ["egik-atis", "Eğik Atış", "Mekanik", "Hızı, açıyı ve yüksekliği değiştir. Atışların yörüngesini, menzilini ve uçuş süresini karşılaştır.", "11. sınıf"],
  ["egik-duzlem", "Eğik Düzlem ve Sürtünme", "Mekanik", "Eğimi ve sürtünmeyi değiştir. Cisme etki eden kuvvetleri ve kaymaya başladığı açıyı incele.", "11. sınıf"],
  ["cembersel-hareket", "Çembersel Hareket", "Mekanik", "Dönen cismin hızını ve merkezcil kuvvetini izle. İpi kesip cismin nereye gittiğini gör.", "11. sınıf"],
  ["elektrik-alani", "Elektrik Alan Çizgileri", "Elektrik ve manyetizma", "Yükleri sürükleyerek elektrik alan çizgilerinin yönünü incele.", "11. sınıf"],
  ["induksiyon", "Elektromanyetik İndüksiyon", "Elektrik ve manyetizma", "Mıknatısı bobinin içinden geçir. Hareketin, sarım sayısının ve kutupların gerilime etkisini ölç.", "11. sınıf"],
  ["kirilma", "Işığın Kırılması", "Optik", "Işığı su, cam ve hava arasında geçir. Kırılma açısını, sınır açısını ve tam yansımayı bul.", "11. sınıf"],
  ["mercek-ve-aynalar", "Mercek ve Aynalar", "Optik", "Cismi sürükle, merceklerde ve aynalarda görüntünün nerede oluştuğunu gör.", "11. sınıf"],
  ["tork-ve-denge", "Tork ve Denge", "Mekanik", "Kütleleri kalas üzerinde kaydır. Torkları eşitleyip kalası dengeye getir.", "12. sınıf"],
  ["momentum", "Momentum ve Çarpışmalar", "Mekanik", "İki aracı çarpıştır. Momentumun ve kinetik enerjinin çarpışma türüne göre değişimini karşılaştır.", "12. sınıf"],
  ["dalgalar", "Dalgalar ve Çift Yarık", "Dalgalar", "İki kaynağın girişimini ve çift yarık deneyinde oluşan saçakları incele.", "12. sınıf"],
  ["fotoelektrik", "Fotoelektrik Olay", "Modern fizik", "Işığın rengini, şiddetini ve metali değiştir. Elektronların ne zaman koptuğunu gör.", "12. sınıf"],
] as const

export const topics = [...biology, ...chemistry]

export const disciplines = [
  { slug: "biyoloji", name: "Biyoloji" },
  { slug: "kimya", name: "Kimya" },
  { slug: "fizik", name: "Fizik" },
  { slug: "matematik", name: "Matematik" },
  { slug: "cografya", name: "Coğrafya" },
] as const
export type Discipline = (typeof disciplines)[number]["slug"]

const originals = [
  ["beyin", "İnsan beyni", "Duyu ve sinir sistemi", "İnsan beynini döndür, yakınlaştır ve yarım küreleri ayır."],
  ["goz", "İnsan gözü", "Duyu ve sinir sistemi", "Gözün tabakalarını, göz bebeğinin ışığa tepkisini ve ışığın retinaya yolculuğunu incele."],
  ["kulak", "İnsan kulağı", "Duyu ve sinir sistemi", "Kulak zarından salyangoza sesin yolunu izle. Kemikçikleri ve dengeyi incele."],
  ["noron", "Nöron ve sinaps", "Duyu ve sinir sistemi", "İmpulsun aksonda ilerleyişini ve sinapsta iletinin diğer hücreye geçişini izle."],
  ["omurilik", "Omurilik ve refleks yayı", "Duyu ve sinir sistemi", "Omuriliği enine kesitte incele. Reflekslerde impulsun izlediği yolları karşılaştır."],
] as const

type Row = readonly [string, string, string, string, string?]

// Biyoloji modelleri konunun işlendiği sınıfa göre, sınıf içinde de ders sırasıyla dizilir.
const biologyGrades = [
  [
    "9. sınıf",
    "virus virus-dongusu bilesenler su tepkimeler lipit protein enzim enzim-hizi ayirac hucre ribozom retikulum golgi lizozom bitki-hucresi zar prokaryot protistler cicek mantar omurgasiz omurgali",
  ],
  ["10. sınıf", "atp bitki sentez fotosentez-hizi sindirim solunum ekosistem donguler cevre"],
  [
    "11. sınıf",
    "noron goz kulak burun dil deri hayvanlar beyin omurilik cevresel otonom kemik-dokusu kemik iskelet kikirdak eklem kas kol kasilma bagisiklik endokrin kalp kan lenf akciger bobrek",
  ],
  ["12. sınıf", "bolunme dna"],
] as const
const biologyModels = [...originals, ...biology]
const gradedBiology = biologyGrades.flatMap(([grade, slugs]) =>
  slugs.split(" ").map((slug): Row => {
    const model = biologyModels.find(([id]) => id === slug)
    if (!model) throw new Error("Biyoloji modeli bulunamadı: " + slug)
    return [...model, grade]
  }),
)
const tag = (discipline: Discipline, rows: readonly Row[]) =>
  rows.map(([slug, name, category, description, grade]) => ({
    slug,
    name,
    category,
    description,
    grade: grade ?? "",
    discipline,
    href: "/laboratuvar/" + slug,
  }))
const entries = [
  ...tag("kimya", chemistry),
  ...tag("fizik", physics),
  ...tag("matematik", mathematics),
  ...tag("cografya", [
    ["izohips", "İzohips ve Yer Şekilleri", "Harita bilgisi", "Eş yükselti eğrilerinden tepe, boyun, sırt ve vadiyi tanı. Profil çıkar, dilsiz haritada kendini dene.", "9. sınıf"],
    ["koordinatlar", "Enlem ve Boylam", "Harita bilgisi", "Kürede paralel ve meridyenleri izle. İstanbul’dan yola çıkarak konumu ve yerel güneş saati farkını bul.", "9. sınıf"],
    ["mevsimler", "Mevsimler ve Gündüz Süresi", "İklim", "Eksen eğikliğinin etkisini incele. Ekinoks ve gün dönümlerinde enleme göre gündüz süresini karşılaştır.", "9. sınıf"],
    ["yamac-yagislari", "Yamaç Yağışları", "İklim", "Dağ sırasını aşan nemli havayı izle. Rüzgârı tersine çevir, yağış gölgesini ve fön etkisini incele.", "9. sınıf"],
    ["gunes-golgesi", "Güneş ve Gölge", "İklim", "Öğle vakti Güneş’in ufuktan yüksekliğini ve bir metrelik çubuğun gölge boyunu enleme göre ölç.", "9. sınıf"],
    ["meltemler", "Kara ve Deniz Meltemleri", "İklim", "Gündüz ve gece karayla deniz arasındaki hava dolaşımının nasıl değiştiğini izle.", "9. sınıf"],
    ["basinc-ruzgar", "Basınç ve Rüzgâr", "İklim", "Alçak ve yüksek basınç merkezlerindeki hava hareketlerini iki yarım kürede karşılaştır.", "9. sınıf"],
    ["faylar", "Fay Türleri", "Tektonizma", "Normal, ters ve doğrultu atımlı faylarda kayaç tabakalarının ve dere yatağının yer değiştirmesini karşılaştır.", "10. sınıf"],
    ["akarsular", "Akarsu Şekilleri", "Dış kuvvetler", "Çentik vadi, menderes ve delta ovasında akarsuyun aşındırdığı ve malzeme biriktirdiği yerleri keşfet.", "10. sınıf"],
    ["volkanlar", "Volkanın İç Yapısı", "Tektonizma", "Bir tabakalı volkanı kesitte incele. Magma haznesinden bacaya, kratere ve lav akıntısına uzanan yolu izle.", "10. sınıf"],
    ["levhalar", "Levha Sınırları", "Tektonizma", "Yaklaşan, uzaklaşan ve yanal hareket eden levhaları incele. Dalma batma bölgesini ve okyanus sırtını bul.", "10. sınıf"],
    ["kivrimlar", "Kıvrımlı Yapılar", "Tektonizma", "Kayaç tabakalarındaki antiklinal ve senklinali tanı. Aşınmadan sonra yüzeyle kesiti karşılaştır.", "10. sınıf"],
    ["deprem-dalgalari", "Deprem Dalgaları", "Tektonizma", "İç merkez ve dış merkezi ayırt et. P ve S dalgalarının ölçüm istasyonuna varışını zaman çubuğuyla izle.", "10. sınıf"],
    ["karst", "Karstik Şekiller", "Dış kuvvetler", "Kireç taşında çözünmeyle oluşan dolin ve lapyaları, mağaradaki sarkıt ve dikitlerle karşılaştır.", "10. sınıf"],
    ["buzullar", "Buzullar ve Vadiler", "Dış kuvvetler", "Buzul dilini ve morenleri incele. Buzul çekildiğinde ortaya çıkan tekne vadinin U biçimini keşfet.", "10. sınıf"],
    ["kiyilar", "Kıyı Şekilleri", "Dış kuvvetler", "Kıyı boyunca taşınan kum ve çakılın kıyı oku, lagün ve tombolo oluşumundaki rolünü incele.", "10. sınıf"],
  ]),
  ...tag("biyoloji", gradedBiology),
]
// Numaralar her alanda I'den başlar.
export const atlases = entries.map((entry) => ({
  ...entry,
  number: entries.filter((e) => e.discipline === entry.discipline).indexOf(entry) + 1,
}))

// Eski kimya modellerinin kayıtları, daha önce paylaşılmış adresleri yönlendirmek için korunur.
export const publishedAtlases = atlases.filter(model => model.discipline !== "kimya")
