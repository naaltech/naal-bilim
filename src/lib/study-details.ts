const definitions = {
  Mercek:
    "Gözün içindeki bu saydam yapı, biçimini değiştirerek yakındaki ve uzaktaki nesnelerden gelen ışığı retinaya odaklar.",
  Retina:
    "Gözün arkasındaki ışığa duyarlı tabakadır. Buradaki hücreler ışığı sinir sisteminin işleyebileceği sinyallere dönüştürür.",
  "Buz kristali":
    "Su donarken moleküller düzenli bir yapı oluşturur. Işık buzdan geçerken yön değiştirebilir.",
  "Şeker-fosfat omurgası":
    "DNA zincirinin dış kısmını oluşturur. Şeker ve fosfat grupları sırayla birbirine bağlanır.",
  "Baz çifti":
    "DNA’nın iki zincirini bir arada tutan basamaklardan biridir. Adenin timinle, guanin sitozinle eşleşir.",
  Güneş: "Güneş Sistemi’nin merkezindeki yıldızdır. Kütle çekimi gezegenleri yörüngelerinde tutar.",
  Merkür: "Güneş’e en yakın gezegendir. Bir turunu yaklaşık 88 Dünya gününde tamamlar.",
  Venüs:
    "Güneş’e en yakın ikinci gezegendir. Yoğun atmosferi ısıyı tutar ve yüzeyini Merkür’den bile sıcak yapar.",
  Dünya:
    "Güneş çevresinde bir turunu yaklaşık 365 gün 6 saatte tamamlar. Yanındaki küçük çember Ay’ın yörüngesini gösterir.",
  Mars: "Güneş’e en yakın dördüncü gezegendir. Yüzeyindeki demir oksitler ona kızıl rengini verir.",
  "Hücre çekirdeği":
    "Nöronun genetik bilgisinin büyük bölümünü barındırır. Hücrenin hangi proteinleri üreteceğinin düzenlenmesinde rol alır.",
  "Miyelin kılıf":
    "Aksonu bölümler hâlinde saran yalıtkan tabakadır. Sinir sinyalinin daha hızlı iletilmesini sağlar.",
  "Akson ucu":
    "Sinyalin bir sonraki hücreye aktarıldığı bölgedir. Kimyasal sinapslarda buradan haberci moleküller salınır.",
  "Atom çekirdeği": "Atomun pozitif yüklü merkezidir. Atomun kütlesinin neredeyse tamamı burada toplanır.",
  "Olasılık bulutu":
    "Elektronun nerede bulunabileceğini gösterir. Noktaların sıklaştığı bölgelerde elektronu bulma olasılığı daha yüksektir.",
  "Orbital lobu":
    "Elektronun bulunma olasılığının yoğunlaştığı bölgelerden biridir. İki renk, dalga fonksiyonunun zıt işaretlerini gösterir.",
}
export type Detail = { name: keyof typeof definitions; x: number; y: number }

export function createInspector(root: HTMLElement) {
  const marks = root.querySelector<HTMLElement>("[data-marks]")!
  const note = root.querySelector<HTMLElement>("#study-note")!
  const title = note.querySelector("strong")!
  const text = note.querySelector("span")!
  const plate = note.parentElement!
  let active: HTMLButtonElement | null = null
  let details: Detail[] = []

  function close() {
    note.hidden = true
    active?.removeAttribute("aria-describedby")
    active = null
  }
  function show(button: HTMLButtonElement, index: number) {
    const { x, y, name } = details[index]
    if (active !== button || title.textContent !== name) {
      close()
      active = button
      title.textContent = name
      text.textContent = definitions[name]
      note.hidden = false
      button.setAttribute("aria-describedby", note.id)
    }
    const cx = (x / 800) * plate.clientWidth
    const cy = (y / 624) * plate.clientHeight
    const left = Math.max(0, Math.min(plate.clientWidth - note.offsetWidth, cx - note.offsetWidth / 2))
    const below =
      plate.getBoundingClientRect().top + cy - note.offsetHeight < 92 &&
      plate.getBoundingClientRect().top + cy + note.offsetHeight + 24 < innerHeight
    note.style.left = left + "px"
    note.style.top = (below ? cy + 21 : cy - note.offsetHeight - 21) + "px"
    note.classList.toggle("below", below)
    note.style.setProperty("--tip", cx - left + "px")
  }
  function marker(index: number) {
    const button = document.createElement("button")
    button.type = "button"
    button.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") show(button, index)
    })
    button.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse") close()
    })
    button.addEventListener("focus", () => {
      if (button.matches(":focus-visible")) show(button, index)
    })
    button.addEventListener("blur", close)
    button.addEventListener("click", (e) => {
      if (active === button && e.detail && !matchMedia("(hover:hover)").matches) close()
      else show(button, index)
    })
    button.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close()
    })
    marks.appendChild(button)
    return button
  }
  document.addEventListener("pointerdown", (e) => {
    if (!marks.contains(e.target as Node)) close()
  })
  window.addEventListener("resize", close)
  return (items: Detail[]) => {
    details = items
    if (items.length !== marks.childElementCount) {
      close()
      marks.replaceChildren()
    }
    items.forEach(({ name, x, y }, i) => {
      const button = (marks.children[i] as HTMLButtonElement) || marker(i)
      button.style.left = x / 8 + "%"
      button.style.top = y / 6.24 + "%"
      button.setAttribute("aria-label", name)
      if (button === active) show(button, i)
    })
  }
}
