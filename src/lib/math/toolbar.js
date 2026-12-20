const $ = (selector) => document.querySelector(selector)
const full = $("#full")
full.hidden = !document.fullscreenEnabled
full.onclick = () =>
  document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
document.onfullscreenchange = () => {
  full.setAttribute("aria-label", document.fullscreenElement ? "Tam ekrandan çık" : "Tam ekran")
  full.querySelector("span").textContent = full.getAttribute("aria-label")
}
const dialog = $("dialog")
dialog.append($("#model-license").content)
$("#info").onclick = () => dialog.showModal()
$("#copy-citation").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("#citation").textContent)
    $("#copy-status").textContent = "Atıf kopyalandı."
  } catch {
    window.getSelection().selectAllChildren($("#citation"))
    $("#copy-status").textContent = "Seçili metni kopyalayabilirsin."
  }
}
