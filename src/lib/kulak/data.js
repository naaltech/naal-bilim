export const chapters = [
  { title: "Dış kulak", pages: "13–14", ids: [1, 2, 18, 19, 20] },
  { title: "Orta kulak ve komşu yapılar", pages: "14–15", ids: [3, 36, 4, 5, 6, 7, 8, 15, 17] },
  { title: "İç kulak · İşitme", pages: "14–16", ids: [37, 9, 38, 39, 10, 21, 22, 23, 31] },
  { title: "Korti organı", pages: "15", ids: [30, 24, 25, 26, 27, 29, 28] },
  { title: "İç kulak · Denge", pages: "16", ids: [11, 12, 13, 14, 16, 32, 33, 34, 35] },
]
export const order = chapters.flatMap((c) => c.ids)
export const parts = {}
function part(id, name, latin, xyz, desc, example, related, alias = "") {
  parts[id] = {
    id,
    name,
    latin,
    xyz,
    desc,
    example,
    related,
    alias,
    group: chapters.find((c) => c.ids.includes(id)).title,
  }
}
part(
  1,
  "Kulak kepçesi",
  "Auricula",
  [-111, 32, 12],
  "Kıkırdak kıvrımları ses dalgalarını toplar ve dış kulak yoluna yönlendirir. Sesin geliş yönü bu kıvrımlardaki yansımaları değiştirir.",
  "Elini kepçenin arkasına koyduğunda önden gelen sesleri daha belirgin duyabilirsin.",
  [18, 19, 2],
  "pinna",
)
part(
  2,
  "Dış kulak yolu",
  "Meatus acusticus externus",
  [-42, -1, -9],
  "Ses dalgalarını kulak zarına taşıyan kanaldır. Girişindeki kıllar ve bezlerin ürettiği kulak kiri yabancı maddelerin ilerlemesini sınırlar.",
  "Kesiti döndürüp kanalın kıvrımına ve girişindeki kıllara bak.",
  [1, 3],
  "kulak kiri serumen",
)
part(
  3,
  "Kulak zarı",
  "Membrana tympanica",
  [-7, -11, 5],
  "Dış kulak yolunu orta kulaktan ayıran ince zardır. Havadaki basınç değişimleri zarı ve ona tutunan çekicin sapını titreştirir.",
  "Zarın geniş yüzeyinde başlayan hareket, üzenginin çok daha küçük tabanına aktarılır.",
  [2, 4, 7],
  "timpan",
)
part(
  4,
  "Çekiç",
  "Malleus",
  [0, 18, 2],
  "Sapı kulak zarına tutunan ilk kemikçiktir. Başı örsle eklem yapar.",
  "Kemikçikler görünümünde titreşimi başlatıp sapın hareketini izle.",
  [3, 5],
)
part(
  5,
  "Örs",
  "Incus",
  [9, 17, 3],
  "Çekiç ve üzengi arasında bağlantı kurar. Uzun kolu üzenginin başına kadar iner.",
  "Çekiç ve örs bir kaldıraç gibi birlikte hareket eder. Bu düzen iç kulağa aktarılan basıncı artırır.",
  [4, 6],
)
part(
  6,
  "Üzengi",
  "Stapes",
  [20, 6, 5],
  "Örsten gelen titreşimi oval pencereye aktarır. İki ince bacağı, başı ile geniş tabanını birleştirir.",
  "İnsan vücudunun en küçük kemiğidir. Tabanı içeri doğru itildiğinde yuvarlak pencere dışarı doğru esner.",
  [5, 7, 8],
)
part(
  7,
  "Oval pencere",
  "Fenestra vestibuli",
  [25, 7, 6],
  "Üzenginin tabanının oturduğu açıklıktır. Tabanın hareketi iç kulak sıvılarında basınç dalgaları oluşturur.",
  "Kulak zarına göre daha küçük bir yüzeye kuvvet uygulanması, basıncı artırır.",
  [6, 21, 8],
)
part(
  8,
  "Yuvarlak pencere",
  "Fenestra cochleae",
  [28, -8, 6],
  "Timpanik kanalın orta kulağa bakan ucunu esnek bir zar kapatır. Bu zarın hareketi, sıkışması çok zor olan iç kulak sıvısının yer değiştirmesine olanak verir.",
  "Üzengi ve yuvarlak pencerenin hareket yönlerini karşılaştır.",
  [7, 23],
)
part(
  9,
  "Salyangoz",
  "Cochlea",
  [68, -28, 9],
  "Sıvı dolu üç kanal, modiolus denen kemik eksenin çevresinde birlikte yaklaşık iki buçuk tur döner. Sesin frekansına göre baziler zarın farklı bölgeleri en güçlü biçimde titreşir.",
  "İnce sesler tabana, kalın sesler tepeye yakın bölgeleri daha çok uyarır.",
  [38, 21, 22, 23, 30],
  "kohlea koklea",
)
part(
  10,
  "İşitme siniri",
  "Nervus cochlearis",
  [102, 8, 0],
  "Korti organındaki tüylü hücrelerden gelen bilgiyi beyin sapına taşır. İletiler buradan talamusa ve uç beynin işitme korteksine ulaşır.",
  "Sinir boyunca taşınanlar elektriksel impulslardır. Ses olarak algıladığın şey beynin bu iletileri yorumlamasıyla oluşur.",
  [39, 9, 28, 14],
  "kohlear sinir",
)
part(
  11,
  "Yarım daire kanalları",
  "Canales semicirculares",
  [26, 53, 1],
  "Birbirine yaklaşık dik üç düzlemde uzanır. Her kanalın içinde endolenf dolu bir kanal bulunur. Başın dönme hızındaki değişimler bu sıvının göreli hareketiyle algılanır.",
  "Bir yönde dönmeye başladıktan sonra aniden durduğunda sıvı kısa süre daha hareket eder.",
  [16, 32, 14],
  "yarım daire kanalları dinamik denge",
)
part(
  12,
  "Tulumcuk",
  "Utriculus",
  [42, 12, 5],
  "Yatay doğrultudaki ivmeye ve başın yer çekimine göre eğimine duyarlı reseptörleri içerir.",
  "Otobüs öne doğru hızlanırken otolit zarı, alttaki hücrelere göre geride kalır.",
  [13, 33, 14],
  "utrikulus utrikül",
)
part(
  13,
  "Kesecik",
  "Sacculus",
  [34, 0, 8],
  "Daha çok dikey ivmeyi algılar. Duyu yüzeyi tulumcuğunkine yaklaşık dik konumdadır.",
  "Asansörün yukarı doğru hızlanmaya başladığını algılamana yardım eder.",
  [12, 33, 14],
  "sakkulus sakkül",
)
part(
  14,
  "Denge siniri",
  "Nervus vestibularis",
  [91, 18, -3],
  "Yarım daire kanalları, tulumcuk ve kesecikten gelen bilgiyi beyin sapı ile beyinciğe iletir.",
  "Başını çevirirken gözlerinin bir noktada kalabilmesi için bu bilgilerden yararlanılır.",
  [11, 12, 13, 35],
  "vestibüler sinir",
)
part(
  15,
  "Östaki borusu",
  "Tuba auditiva",
  [48, -52, -7],
  "Orta kulak boşluğunu yutağın üst bölümüne bağlar. Açıldığında kulak zarının iki tarafındaki hava basıncının dengelenmesini sağlar.",
  "Uçak alçalırken yutkunmak borunun kısa süre açılmasını sağlar.",
  [3, 4],
  "östaki tüpü",
)
part(
  16,
  "Ampul",
  "Ampulla membranacea",
  [17, 23, 10],
  "Her yarım daire kanalının bir ucundaki genişlemedir. Duyu hücreleri burada, kupulanın altında sıralanır.",
  "Dönme görünümünde başın hareket yönünü değiştirerek kupulanın nasıl eğildiğini izle.",
  [11, 32, 34],
  "ampulla ampula",
)
part(
  17,
  "Şakak kemiği",
  "Os temporale",
  [-63, 39, -1],
  "Kafatasının yan duvarını oluşturan kemiklerden biridir. Dış kulak yolunun bir bölümünü, orta kulak boşluğunu ve iç kulağın kemik labirentini çevreler.",
  "Burada kesit yüzeyi geriye alınarak iç kulak ve kemikçikler görünür hâle getirildi.",
  [2, 9],
  "temporal kemik",
)
part(
  18,
  "Kepçe kenarı",
  "Helix",
  [-101, 63, 23],
  "Kepçeyi dıştan çevreleyen kıvrılmış kıkırdak kenardır.",
  "Yukarıdan başlayıp kulak memesine doğru uzanan kıvrımı izle.",
  [1, 19],
  "heliks",
)
part(
  19,
  "İç kıvrım",
  "Antihelix",
  [-105, 4, 19],
  "Kepçe kenarının iç kısmındaki kabartıdır. Üst bölümde iki kola ayrılır.",
  "Bu kıvrımların biçimi her insanda biraz farklıdır.",
  [1, 18],
  "antiheliks",
)
part(
  20,
  "Kulak çıkıntısı",
  "Tragus",
  [-72, -8, 15],
  "Dış kulak yolunun önündeki küçük kıkırdak çıkıntıdır.",
  "Karşısında yer alan diğer küçük kabartıya antitragus denir.",
  [1, 2],
)
part(
  21,
  "Vestibüler kanal",
  "Scala vestibuli",
  [-24, 26, 1],
  "Salyangoz kesitinde üstte kalan, perilenf dolu kanaldır. Oval pencereden iç kulağa aktarılan basınç değişimleri bu kanala ulaşır.",
  "Salyangozun tepesinde helikotrema adı verilen açıklıkla timpanik kanala bağlanır.",
  [7, 31, 22, 23],
  "perilenf helikotrema",
)
part(
  22,
  "Kohlear kanal",
  "Ductus cochlearis",
  [35, 12, 0],
  "Kesitte üçgen biçimindedir. Dar ucu kemik eksene bakar, geniş kenarı salyangozun dış duvarına dayanır. İçinde potasyum iyonları bakımından zengin endolenf bulunur.",
  "Eğik tavanı Reissner zarı oluşturur. Tabanındaki baziler zar, Korti organını taşır.",
  [38, 31, 30, 24, 21, 23],
  "skala media scala media endolenf koklear kanal",
)
part(
  23,
  "Timpanik kanal",
  "Scala tympani",
  [-13, -28, 1],
  "Salyangozun alt kanalını perilenf doldurur. Baziler zar bu kanalı kohlear kanaldan ayırır.",
  "Tabana doğru izlediğinde yuvarlak pencereye ulaşırsın.",
  [8, 24, 22, 21],
  "perilenf",
)
part(
  24,
  "Baziler zar",
  "Membrana basilaris",
  [40, -24, 6],
  "Korti organını taşıyan temel zardır. Salyangozun tabanında dar ve sert, tepesine yaklaştıkça geniş ve esnektir.",
  "Farklı frekanslar bu yüzden zarın farklı bölgelerinde en büyük titreşimi oluşturur.",
  [9, 30, 25],
  "temel zar",
)
part(
  25,
  "Tektoryal zar",
  "Membrana tectoria",
  [17, 23, 6],
  "Tüylü hücrelerin üstündeki jel kıvamlı çatı zarıdır. Dış tüylü hücrelerin en uzun stereosilyaları bu zara tutunur.",
  "Baziler zar hareket ettiğinde iki zarın birbirine göre kayması tüy demetlerini eğer.",
  [24, 29, 27],
  "çatı zar tektoral zar",
)
part(
  26,
  "İç tüylü hücre",
  "Cellula pilosa interna",
  [-28, 6, 4],
  "Korti organında tek sıra hâlinde uzanır. Tüy demetinin eğilmesi hücrenin elektriksel durumunu, böylece sinir ucuna saldığı haberci madde miktarını değiştirir.",
  "İşitme sinirine aktarılan bilginin büyük bölümü bu hücrelerden gelir.",
  [27, 29, 28],
  "reseptör mekanoreseptör",
)
part(
  27,
  "Dış tüylü hücre",
  "Cellula pilosa externa",
  [22, 3, 4],
  "Genellikle üç sıra hâlindedir. Boyunu değiştirerek baziler zarın yerel hareketini güçlendirir.",
  "Bu özellik zayıf sesleri duymamıza ve birbirine yakın frekansları ayırt etmemize katkı sağlar.",
  [26, 25, 29],
  "reseptör mekanoreseptör",
)
part(
  28,
  "Sinir lifleri",
  "Fibrae nervosae",
  [-60, -22, 6],
  "Tüylü hücrelerin tabanına uzanan duyu siniri uçları hücrelerden kimyasal sinyal alır.",
  "Duyu nöronlarında oluşan impulslar işitme siniriyle beyne doğru ilerler.",
  [26, 10],
)
part(
  29,
  "Duyu tüyleri",
  "Stereocilia",
  [22, 16, 3],
  "Tüylü hücrelerin üst yüzeyindeki bu uzantılar boy sırasına dizilmiş demetler oluşturur. Hareketli titrek tüy değildir, içlerindeki aktin iplikleri onları sert tutar. Eğildiklerinde hücre zarındaki iyon kanallarının açılıp kapanmasını sağlarlar.",
  "Demetin eğilme yönü hücrenin uyarılmasını artırabilir veya azaltabilir.",
  [25, 26, 27],
  "stereosilya stereosilyum",
)
part(
  30,
  "Korti organı",
  "Organum spirale",
  [-10, 0, 1],
  "Baziler zar üzerinde sıralanmış tüylü hücreleri ve destek hücrelerini içerir. Mekanik titreşimlerin sinir sistemine aktarılmasını sağlar.",
  "İki sütun hücresi arasındaki üçgen açıklığa Korti tüneli denir.",
  [24, 25, 26, 27],
  "corti destek hücresi",
)
part(
  31,
  "Reissner zarı",
  "Membrana vestibularis",
  [18, 23, 1],
  "Vestibüler kanal ile kohlear kanal arasındaki eğik zardır. Perilenf ve endolenfin birbirine karışmasını engeller.",
  "Bu iki sıvıdaki iyon derişimlerinin farklı olması tüylü hücrelerin çalışması için önemlidir.",
  [21, 22],
  "vestibüler zar",
)
part(
  32,
  "Kupula",
  "Cupula ampullaris",
  [3, 29, 2],
  "Ampuldeki duyu hücrelerinin uzantılarını saran jelatinimsi yapıdır. Başın dönüş hızı değiştiğinde endolenfin göreli hareketi kupulayı eğer.",
  "Baş hareketini durdurduğunda sinyalin neden kısa süre tersine döndüğünü incele.",
  [11, 16, 34],
)
part(
  33,
  "Otolitler",
  "Otoconia",
  [3, 22, 2],
  "Tulumcuk ve kesecikteki jel tabakanın üzerinde bulunan kalsiyum karbonat kristalleridir. Yer çekimi veya doğrusal ivme bu ağırlıklı tabakayı kaydırır.",
  "Başını yana eğdiğinde tabaka, altındaki reseptörlerin tüy demetlerini büker.",
  [12, 13, 34],
  "kulak taşları otolit zarı",
)
part(
  34,
  "Denge reseptörleri",
  "Cellulae pilosae vestibulares",
  [0, -3, 3],
  "Tüy demetleri eğildiğinde duyu sinirine aktardıkları sinyali değiştiren hücrelerdir.",
  "Yarım daire kanallarında kupula, tulumcuk ve kesecikte otolit zarı bu uzantılara kuvvet uygular.",
  [32, 33, 35],
  "tüylü hücre mekanoreseptör",
)
part(
  35,
  "Denge siniri lifleri",
  "Fibrae vestibulares",
  [-20, -23, 4],
  "Denge reseptörlerinin tabanından gelen bilgiyi taşırlar. Dinlenme sırasında da sinyal üretirler.",
  "Tüylerin bükülme yönüne göre impuls sıklığı artar veya azalır.",
  [34, 14],
)

part(
  36,
  "Orta kulak boşluğu",
  "Cavitas tympani",
  [5, -6, -12],
  "Kulak zarının iç tarafında yer alan hava dolu boşluktur. Kemikçikler burada bulunur.",
  "Östaki borusu bu boşluğu yutağın üst bölümüne bağlar.",
  [3, 15, 4],
)
part(
  37,
  "Vestibül",
  "Vestibulum labyrinthi",
  [29, 5, 5],
  "Salyangoz ile yarım daire kanalları arasında yer alan kemik boşluktur. Tulumcuk ve kesecik burada bulunur.",
  "Üzenginin tabanı vestibülün oval penceresine oturur.",
  [7, 12, 13],
  "dalız",
)

part(
  38,
  "Kemik eksen",
  "Modiolus",
  [-4, 21.6, 0],
  "Salyangozun merkezindeki koni biçimli kemik yapıdır. İçinden işitme sinirinin lifleri geçer. Üç kanal da bu eksenin çevresinde kıvrılır.",
  "Eksenden uzanan kemik spiral lamina, vestibüler kanalla timpanik kanalı iç tarafta birbirinden ayırır. Baziler zar bu kemik rafın kenarından dış duvara uzanır.",
  [9, 39, 21, 22, 23],
  "merkez salyangoz ekseni",
)
part(
  39,
  "Spiral gangliyon",
  "Ganglion spirale",
  [-13.3, 6.4, 0.46],
  "İşitme bilgisini taşıyan duyu nöronlarının gövdeleri kemik eksenin içinde, Rosenthal kanalında sıralanır.",
  "Bu nöronların bir ucu Korti organındaki tüylü hücrelerden sinyal alır. Beyin sapına uzanan lifleri işitme sinirini oluşturur.",
  [38, 28, 10, 30],
  "spiral ganglion",
)
