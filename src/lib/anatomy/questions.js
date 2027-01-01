// Aynı yapı, farklı atlaslarda farklı parça numarası taşıyabilir.
function group(slug, source, rows) {
  return rows.map(([id, aliases = [], options = {}]) => ({
    source,
    slug,
    id,
    aliases,
    ...options,
  }))
}

const handFoot = (start, limb) =>
  ["Bilek", "Tarak", "Parmak"].map((word, i) => {
    const stem = word.toLocaleLowerCase("tr")
    return [start + i, [stem + " kemiği", limb + " " + stem + " kemiği"], { book: word + " kemikleri" }]
  })

const vocabulary = [
  ...group("iskelet", "5/7", [
    [13, ["skapula", "kürek kemikleri", "scapulae"]],
    [12, ["klavikula", "köprücük kemikleri", "claviculae"]],
    [14, ["üst kol kemiği", "pazu kemikleri", "humeri"]],
    [9, ["kaburga", "kaburga kemikleri"], { book: "Kaburga kemiği" }],
    [11],
    [15, ["döner kemik", "ön kol kemikleri", "radii"]],
    [16, ["dirsek kemikleri", "ulnae"]],
    [21, ["uyluk kemikleri", "femora"]],
    [22, ["diz kapağı kemiği", "diz kapakları", "patellae"]],
    [23, ["kaval kemikleri", "tibiae"]],
    [24, ["baldır kemikleri", "fibulae"]],
    [1],
    [20, ["kalça kemikleri"]],
  ]),
  ...group("iskelet", "5/7", handFoot(17, "el")),
  ...group("iskelet", "5/7", handFoot(25, "ayak")),
  ...group("kol", "5/14", [
    [6, ["pazu kası", "biseps", "biceps", "biceps brachii", "iki başlı kol kası"]],
    [7, ["triseps", "triceps", "triceps brachii", "üç başlı kol kası"]],
  ]),
  ...group("kalp", "8/2", [
    [6, ["sağ atriyum", "sağ atrium"]],
    [7, ["sol atriyum", "sol atrium"]],
    [8, ["sağ ventrikül"]],
    [9, ["sol ventrikül"]],
    [1, ["üst ana toplardamarı"]],
    [2, ["alt ana toplardamarı"]],
    [3, ["aort damarı", "ana atardamar"]],
  ]),
  ...group("akciger", "8/6", [
    [1, ["trakea", "soluk borusu trake"], { book: "Trake" }],
    [12, ["diyafram kası"], { source: "8/8" }],
  ]),
  ...group("akciger", "8/7", [
    [3, [], { book: "Sağ bronş" }],
    [4, [], { book: "Sol bronş" }],
    [13, ["alveoller", "hava keseciği", "hava kesecikleri"]],
    [6, ["bronşiyol"], { book: "Bronşiol" }],
  ]),
  ...group("bobrek", "8/9", [
    [20, ["böbrek", "ren"]],
    [6, ["üreterler", "idrar boruları"], { book: "Üreter" }],
    [21, ["idrar torbası", "sidik kesesi"], { book: "Mesane" }],
  ]),
  ...group("bobrek", "8/10", [
    [7, ["renal arter", "böbrek atardamarları"], { book: "Böbrek atardamar" }],
    [8, ["renal ven", "böbrek toplardamarları"], { book: "Böbrek toplardamar" }],
    [2, ["kabuk", "böbrek kabuğu", "kabuk korteks", "korteks bölgesi"], { book: "Korteks" }],
    [
      3,
      ["öz", "öz medulla", "medulla bölgesi", "öz bölgesi", "medula", "böbrek piramitleri"],
      { name: "Böbrek özü", book: "Medulla" },
    ],
    [5, ["renal pelvis", "pelvis", "havuzcuk bölgesi"]],
    [9],
    [12, ["glomerül", "glomerulus kılcalları"]],
  ]),
  ...group("endokrin", "4/8", [[1], [22], [25, ["korpus kallozum"]]]),
  ...group("endokrin", "7/12", [
    [2, ["hipofiz"]],
    [3, ["epifiz", "pineal bez"]],
    [5, ["tiroit", "tiroid"], { book: "Tiroid bezi" }],
    [6, ["paratiroid", "paratiroit", "paratiroit bezi", "paratiroid bezleri"], { book: "Paratiroid bezi" }],
  ]),
  ...group("endokrin", "7/12", [[8, ["adrenal bezler", "böbrek üstü bezleri"], { book: "Adrenal bez" }]]),
  ...group("endokrin", "7/14", [[11]]),
  ...group("burun", "3/17", [[6, ["koku bölgesi"]], [12]]),
  ...group("deri", "3/19", [
    [1, ["ölü hücre tabakası"], { book: "Ölü tabaka" }],
    [4, [], { book: "Dermis" }],
    [7, ["kıllar"]],
    [11, ["ter bezleri"]],
  ]),
  ...group("deri", "3/19", [
    [8, ["kıl kökleri"]],
    [10, ["yağ bezleri"]],
  ]),
  ...group("goz", "3/10–12", [
    [1, ["göz akı"], { book: "Sklera" }],
    [2, ["koroit"], { book: "Koroid" }],
    [3, [], { book: "Retina" }],
    [4, [], { book: "Saydam tabaka" }],
    [5],
    [6, ["pupilla", "pupil"]],
    [7, [], { book: "Mercek" }],
    [8, ["siliyer cisim"]],
    [9, [], { book: "Asıcı bağlar" }],
    [10],
    [11, ["camsı sıvı", "vitröz sıvı"]],
    [12, [], { book: "Sarı nokta" }],
    [13],
    [14, ["optik sinir"], { book: "Optik sinirler" }],
    [24, ["çubuk hücreleri"]],
    [25, ["koni hücreleri"]],
  ]),
  ...group("beyin", null, [
    [1, ["frontal lob"]],
    [2, ["parietal lob"]],
    [3, ["temporal lob"]],
    [4, ["oksipital lob"]],
  ]),
  ...group("beyin", "4/8–12", [
    [8],
    [13],
    [15],
    [18],
    [19],
    [21],
    [22, ["merkezi oluk", "santral sulkus"]],
    [7, ["serebellum"]],
    [12, ["korpus kallozum"]],
    [14, ["hipofiz"]],
    [16, ["varol köprüsü"]],
    [17, ["bulbus", "medulla oblongata"]],
    [20, ["korteks", "serebral korteks", "beyin korteksi"]],
  ]),
  ...group("beyin", "4/10–11", [
    [27, ["beyincik hemisferi", "serebellar hemisfer"]],
    [31, ["beyincik korteksi", "serebellar korteks"], { book: "Gri madde" }],
    [32, ["beyaz madde"], { book: "Ak madde" }],
  ]),
  ...group("beyin", null, [
    [28, ["solucan"]],
    [29, ["primer fissür"]],
    [30, ["horizontal fissür"]],
    [33, ["dentat çekirdek", "dentat nükleus"]],
    [34, ["interpozit çekirdekler"]],
    [35, ["fastigial çekirdek", "fastigial nükleus"]],
    [43, ["granüler hücre"]],
    [44, ["paralel lif"]],
    [45, ["yosunlu lif"]],
    [46, ["tırmanan lif"]],
    [48, ["yıldız hücre", "stellat hücre"]],
    [51, ["birincil motor korteks", "primer motor korteks", "ön merkez kıvrımı", "presentral girus"]],
    [52, ["kortikopontoserebellar yol"]],
    [53, ["spinoserebellar yol"]],
    [54, ["dentatotalamik yol"]],
    [55, ["kortikospinal yol", "piramidal yol"]],
    [56, ["olivoserebellar yol"]],
    [58, ["pontin çekirdekler"]],
    [59, ["inferior oliva"]],
  ]),
  ...group("kulak", "3/13–16", [
    [1],
    [2, ["kulak yolu"]],
    [3],
    [7],
    [8],
    [4, ["çekiç kemiği"]],
    [5, ["örs kemiği"]],
    [6, ["üzengi kemiği"]],
    [9, ["koklea"], { book: "Kohlea" }],
    [11, ["yarım daire kanalı"]],
    [12, [], { book: "Utrikulus" }],
    [13, [], { book: "Sakkulus" }],
    [15, ["östaki kanalı"]],
    [30, ["korti"]],
  ]),
  ...group("kulak", "3/15", [
    [10, [], { book: "İşitme sinirleri" }],
    [14, [], { book: "Denge sinirleri" }],
    [21, ["vestibular kanal"]],
    [22, ["koklear kanal"]],
    [23],
    [24, ["bazilar zar"], { book: "Temel zar" }],
    [25, ["tektoral zar", "çatı zarı"], { book: "Çatı zar" }],
  ]),
  ...group("noron", "3/4–9", [
    [1, ["dendritler"]],
    [2, ["soma", "gövde"]],
    [6, ["miyelin kılıfı", "miyelin"]],
    [7, ["ranvier boğumları"]],
    [9, ["akson ucu", "sinaptik düğme"]],
    [22, ["sinaptik kesecikler"]],
    [23, ["nörotransmitter madde"]],
  ]),
  ...group("omurilik", "4/12–15", [
    [1, ["beyaz madde"]],
    [2, [], { book: "Gri madde" }],
    [6, ["arka kök"]],
    [7, ["ön kök"]],
    [10],
    [11],
    [12],
    [14, ["BOS"]],
    [15],
    [16],
    [17],
  ]),
  ...group("omurilik", null, [
    [3, ["merkez kanal"]],
    [8, ["arka kök gangliyonu"]],
  ]),
  ...group("iskelet", null, [[4, ["boyun omuru"]]]),
  ...group("akciger", null, [
    [7, ["sağ alt lob", "sağ akciğer alt lobu"]],
    [8, ["sağ orta lob"]],
    [9, ["sağ üst lob"]],
    [10, ["sol alt lob"]],
    [11, ["sol üst lob"]],
  ]),
  ...group("kalp", "8/2", [[10, [], { book: "Miyokart" }]]),
  ...group("kalp", null, [
    [4, ["pulmoner arter", "pulmoner trunkus"]],
    [5, ["akciğer toplardamarı", "pulmoner venler"]],
    [14, ["triküspit", "triküspit kapak", "triküspit kapakçık"]],
    [15, ["biküspit", "mitral kapak", "mitral kapakçık", "biküspit kapakçık"]],
  ]),
  ...group("kemik", "5/4–6", [
    [5, ["kemik zarı"]],
    [6, ["sert kemik", "sıkı kemik doku"]],
    [8, ["süngerimsi kemik doku"]],
  ]),
]

// Bazı atlasların alt başlığı, adın karşılığı yerine görevi veya süreci anlatır.
const scientificNames = new Set([
  "beyin",
  "goz",
  "kulak",
  "noron",
  "omurilik",
  "deri",
  "burun",
  "dil",
  "cevresel",
  "otonom",
  "iskelet",
  "kemik",
  "kemik-dokusu",
  "kikirdak",
  "eklem",
  "kas",
  "kasilma",
  "kol",
  "kalp",
  "kan",
  "lenf",
  "bagisiklik",
  "akciger",
  "bobrek",
  "sindirim",
  "endokrin",
  "hucre",
  "bitki",
])

const descriptions = {
  bitki: [22, 23], // Calvin döngüsünün yeri, ATP ve NADPH’nin işlevi
  bagisiklik: [47], // Hazır antikorla kazanılan bağışıklık türü
}

const synonyms = new Map([
  ["Granüllü ER", ["granüllü endoplazmik retikulum", "RER"]],
  ["Düz ER", ["düz endoplazmik retikulum", "granülsüz endoplazmik retikulum", "granülsüz ER", "SER"]],
  ["Golgi aygıtı", ["golgi", "golgi cisimciği"]],
  ["Çekirdek", ["nükleus", "nucleus"]],
  ["Çekirdekçik", ["nükleolus"]],
  ["Hücre çeperi", ["hücre duvarı"]],
  ["Hücre zarı", ["plazma zarı"]],
  ["Tonoplast", ["koful zarı"]],
  ["Kontraktil koful", ["vurgan koful"]],
  ["Ksilem", ["odun boruları"]],
  ["Floem", ["soymuk boruları"]],
  ["Taşıyıcı RNA", ["tRNA"]],
  ["Haberci RNA", ["mRNA"]],

  ["Karbondioksit", ["CO₂"]],
  ["Su", ["H₂O"]],
])

export const fold = (s) =>
  s
    .trim()
    .normalize("NFKC")
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\p{M}\s()·.’'-]/gu, "")

export function question(slug, part) {
  const entry = vocabulary.find((v) => v.slug === slug && v.id === part.id)
  const name = entry?.name ?? part.name
  const book = entry?.book
  const latin = scientificNames.has(slug) && !descriptions[slug]?.includes(part.id) ? part.latin : undefined
  const aliases = [...(entry?.aliases ?? []), ...(synonyms.get(name) ?? [])]
  if (name === "Oksijen") aliases.push(slug === "bilesenler" ? "O" : "O₂")
  const names = [name, book, latin, part.name, ...aliases].filter(Boolean)
  const accepted = [...new Set(names.map(fold).filter(Boolean))]
  const forms = []
  for (const text of names) {
    if (forms.some((f) => fold(f.text) === fold(text))) continue
    const title =
      text === name ? "Model adı" : text === book ? "Biyotik" : text === latin ? "Bilimsel ad" : "Eş ad"
    const size = lettersOf(text).length
    if (!size || (title === "Eş ad" && forms.some((f) => f.size === size))) continue
    forms.push({ title, text, size })
  }
  return { id: part.id, name, latin, book, source: entry?.source, accepted, forms }
}

export function lettersOf(text) {
  return text.normalize("NFC").replace(/[^\p{L}]/gu, "")
}

// Kesilmiş ekran değerini yanıt olarak kullanma. Örneğin CO₃ ve CO₂
// iki harflik aynı alana yazılır ama yalnız CO₂ doğru formüldür.
export function checkEntry(current, template, raw, manual = true) {
  const answer = fold(raw)
  const full = fold(lettersOf(template))
  // “Hipofiz bezi” yazarken “hipofiz” aşamasında soruyu bitirme.
  const prefix = full.startsWith(answer) && answer !== full
  const correct = !!answer && (answer === full || ((manual || !prefix) && current.accepted.includes(answer)))
  return { correct, value: slotValue(template, raw) }
}

export function slotValue(template, raw) {
  const text = compact(raw)
  const count = lettersOf(template).length
  if (fold(text) === fold(template)) return lettersOf(text)
  return text.slice(0, count)
}

// Her sözcüğün uzunluğunu ayrı göster. Noktalama ve sayılar harf sayılmaz.
export function mask(name, hints) {
  let count = 0
  const words = name.split(/\s+/).map((word) =>
    Array.from(word, (c) => {
      if (!/\p{L}/u.test(c)) return c
      count++
      return count <= hints ? c : "_"
    }).join(""),
  )
  return { words, count }
}

export function shuffle(items) {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

// Sözcük aralarını ve noktalama işaretlerini şablon yerleştirir.
export function compact(value) {
  return value.normalize("NFC").replace(/[\s()·.’'-]/gu, "")
}

// Açılan harfler yerinde kilitlidir, giriş alanında yalnız öğrencinin yazdıkları durur.
// Öğrenci sözcüğü baştan sona yazarsa zaten açık olan harf ikinci kez yerleşmez.
export function fit(name, given, raw) {
  const answer = lettersOf(name)
  const digits = (s) => s.normalize("NFKC").replace(/\D/g, "")
  const text = compact(raw)
  // Şablondaki sabit rakamlar yeniden yazılabilir. Farklı bir rakam ise yanıtı yanlış yapar.
  const letters = Array.from(digits(name).startsWith(digits(text)) ? lettersOf(text) : text)
  // Açık harf yeniden yazıldı mı, yoksa sıradaki boşluk mu dolduruldu? Yanıtla en az
  // çelişen yerleşimi seç. Eşitlikte harfi boşluğa koy ki öğrenci yazdığını görsün.
  const seen = new Map()
  function place(i, j) {
    if (i === answer.length) return { cost: letters.length - j, slots: [], typed: "", extra: letters.slice(j).join("") }
    const key = i * 100 + j
    if (seen.has(key)) return seen.get(key)
    const letter = letters[j] ?? ""
    const same = fold(letter) === fold(answer[i])
    let best
    if (given.has(i)) {
      best = place(i + 1, j)
      const again = letter && same ? place(i + 1, j + 1) : best
      if (again.cost < best.cost) best = again
      best = { ...best, slots: [answer[i], ...best.slots] }
    } else {
      const rest = place(i + 1, j + (letter ? 1 : 0))
      best = {
        cost: rest.cost + (letter && !same ? 1 : 0),
        slots: [letter, ...rest.slots],
        typed: letter + rest.typed,
        extra: rest.extra,
      }
    }
    seen.set(key, best)
    return best
  }
  const { slots, typed, extra } = place(0, 0)
  return { slots, typed, extra }
}

// Öğrenci, açık harfler varken kabul edilen başka bir adı mı yazdı? Açık harfle çakışan
// harfler girişten düştüğü için her adı aynı biçimde tek tek yazıp sonucu karşılaştır.
export function otherName(current, name, given, typed, manual) {
  if (!typed) return false
  const full = fold(lettersOf(name))
  return current.accepted.some((alias) => {
    if (alias === full || (!manual && full.startsWith(alias))) return false
    let entry = ""
    for (const letter of alias) {
      const { typed: next, extra } = fit(name, given, entry + letter)
      if (extra) return false
      entry = next
    }
    return fold(entry) === fold(typed)
  })
}

// Boş veya yanlış kalan yerler. Son eksik harfi öğrenci bulsun diye tek yer kalınca ipucu biter.
export function hintSlots(name, slots) {
  const answer = lettersOf(name)
  const open = Array.from(answer, (_, i) => i).filter((i) => fold(answer[i]) !== fold(slots[i] ?? ""))
  return open.length > 1 ? open : []
}
