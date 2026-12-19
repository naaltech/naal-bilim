const $ = (id) => document.getElementById(id)
export const slider = (id, label, value, min = 0, max = 100) =>
  `<label class="measure">${label}<input type="range" id="${id}" min="${min}" max="${max}" value="${value}"></label>`
const pine = (x, y, k) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><path stroke="#704220" stroke-width="3" d="M0 11V22"/><path fill="#16794b" d="M0-22L-9-6L-5-7L-13 5L-7 3L-16 15Q0 10 16 15L7 3L13 5L5-7L9-6Z"/></g>`
export function compare(api, s, update) {
  api.dialog(
    "Göz ve fotoğraf makinesi",
    `<div class="pair"><div><h3>İnsan gözü</h3><div id="eyepic"></div><p>Kirpiksi kaslar merceğin eğriliğini değiştirir. Görüntü ağ tabakaya düşer.</p></div><div><h3>Fotoğraf makinesi</h3><div id="cameraPic"></div><p>Objektifin mercek grubu yer değiştirir. Görüntü sensöre düşer.</p></div></div><div class="tools">${slider("distance", "Uzak → yakın", s.near)}${slider("bright", "Işık şiddeti", s.light)}</div><p id="stateText"></p>`,
    "wide",
  )
  function render() {
    s.near = +$("distance").value
    s.light = +$("bright").value
    const t = s.near / 100,
      k = 0.37 + 0.25 * t,
      X = 318 - 75 * t,
      h = 19 - s.light * 0.14
    for (const eye of [true, false]) {
      const l = eye ? 137 : 131 + 24 * t,
        r = eye ? 10 + 8 * t : 10,
        b = eye ? 33 - t * 4 : 35
      const organ = eye
        ? `<circle cx="96" cy="81" r="69" fill="#ffe9d6" stroke="#cc7651" stroke-width="6"/><path d="M154 43Q204 81 154 119" fill="#d4eef4" stroke="#508799" stroke-width="3"/><path d="M43 41Q18 82 43 121" stroke="#eba14e" stroke-width="5" fill="none"/>`
        : `<path d="M17 30H48L60 15H94L104 30H123V132H17Z" stroke="#394347" stroke-width="3" fill="#e4e9ea"/><path d="M103 41H${l + 30}V121H103Z" stroke="#67777b" stroke-width="4" fill="#ecf5f6"/><path d="M30 43V119" stroke="#588882" stroke-width="7"/>`
      $(eye ? "eyepic" : "cameraPic").innerHTML =
        `<svg viewBox="0 0 350 164" role="img" aria-label="${eye ? "Göz merceği ve retina" : "Objektif ve sensör"}">${organ}<ellipse cx="${l}" cy="81" rx="${r}" ry="${b}" fill="#91d1ec" stroke="#427e9b" stroke-width="2"/><path d="M${l + 19} 46V${81 - h} M${l + 19} 116V${81 + h}" stroke="#217569" stroke-width="5"/>${pine(X, 81, 1.45)}${pine(34, 81, -k * 1.45)}${[-1, 1].map((i) => `<path d="M${X} ${81 + i * 32}L${l + 19} ${81 + i * h * 0.65}L${l} 81L34 ${81 - i * 32 * k}" stroke="${i === 1 ? "#106fbf" : "#de5515"}" stroke-width="1.6" fill="none"/>`).join("")}</svg>`
    }
    $("stateText").textContent =
      (t > 0.5 ? "Yakına bakarken mercek kalınlaşır. " : "Uzağa bakarken mercek yassılaşır. ") +
      (s.light < 50
        ? "Loş ışıkta göz bebeği ve diyafram genişler."
        : "Parlak ışıkta göz bebeği ve diyafram daralır.") +
      " İki yüzeyde de görüntü terstir."
    update()
  }
  $("distance").oninput = $("bright").oninput = render
  render()
}
export function blind(api) {
  api.dialog(
    "Kör noktanı bul",
    `<p>Sol gözünü kapat. Sağ gözünle artıya bakarken ekrana yavaşça yaklaşıp uzaklaş. Bakışını artıdan ayırmadan noktanın kaybolduğu mesafeyi bul.</p><div id="blindtest"><b>+</b><i></i></div>${slider("gap", "İşaretlerin arası", 42, 10, 67)}<p>Noktanın görüntüsü görme sinirinin çıktığı bölgeye denk geldiğinde kaybolur. Burada fotoreseptör yoktur. Ekran boyutuna göre aralığı değiştir.</p><button class="action" data-part="13">Kör noktayı incele</button>`,
    "wide",
  )
  $("gap").oninput = () => {
    $("blindtest").style.setProperty("--gap", $("gap").value + "%")
  }
}
export function depth(api) {
  api.dialog(
    "İki gözle derinlik",
    `<div class="pair"><div><h3>Sol göz</h3><div id="leftEye"></div></div><div><h3>Sağ göz</h3><div id="rightEye"></div></div></div>${slider("parallax", "Ağacı yaklaştır", 50)}<p>Uzak dağa bakarken ağacın iki gözdeki konumunu karşılaştır. Ağaç yaklaştıkça iki görüntü arasındaki yatay fark artar. Beyin bu farkı derinliği kestirmek için kullanır.</p>`,
    "wide",
  )
  const draw = () => {
    for (const sign of [-1, 1]) {
      const t = +$("parallax").value / 100
      $(sign === 1 ? "leftEye" : "rightEye").innerHTML =
        `<svg viewBox="0 0 300 165"><path fill="#e3f1f6" d="M0 0H300V165H0Z"/><circle cx="212" cy="33" r="14" fill="#f5c552"/><path d="M0 122L65 47L104 85L150 25L252 110L300 77V165H0" fill="#9bb8bc"/><path d="M130 51L150 25L178 58L154 47L146 54Z" fill="white"/><path d="M0 110Q98 84 300 130V165H0Z" fill="#c6dba1"/><path stroke="#fff" stroke-dasharray="4 3" d="M150 0V165"/>${pine(150 + sign * (5 + t * 52), 112, 1 + t * 1.4)}</svg>`
    }
  }
  $("parallax").oninput = draw
  draw()
}
export function flower() {
  return `<svg id="flower" viewBox="0 0 138 88" role="img" aria-label="Çiçek ve göz bebeği"><defs>
 <filter id="protan"><feColorMatrix type="matrix" values=".152286 1.052583 -.204868 0 0 .114503 .786281 .099216 0 0 -.003882 -.048116 1.051998 0 0 0 0 0 1 0"/></filter>
 <filter id="tritan"><feColorMatrix type="matrix" values="1.255528 -.076749 -.178779 0 0 -.078411 .930809 .147602 0 0 .004733 .691367 .3039 0 0 0 0 0 1 0"/></filter>
 </defs><rect id="sky" width="138" height="88" rx="9" fill="#cfe9f8"/><g id="bloom"><path d="M35 84Q36 63 45 34M37 76Q17 78 11 57Q32 56 37 76M39 68Q53 44 69 55Q61 70 39 68" stroke="#307948" fill="#4c9049" stroke-width="3"/>${Array.from({ length: 9 }, (_, i) => `<ellipse cx="42" cy="16" rx="8" ry="14" transform="rotate(${i * 40} 42 32)" fill="#ed5b54" stroke="#963540"/>`).join("")}<circle cx="42" cy="32" r="11" fill="#ffce3f"/></g><circle cx="105" cy="44" r="25" fill="#ebf4f5"/><circle cx="105" cy="44" r="20" fill="#228780"/><circle id="aperture" cx="105" cy="44" r="9"/><circle cx="110" cy="37" r="4" fill="white" opacity=".86"/></svg>`
}
