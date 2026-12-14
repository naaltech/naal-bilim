// Derginin PDF'den gelen levhalarında aynı harf ve kırpma kimlikleri tekrar ediyor.
// Her çizimi kendi gölge ağacında tutarak kimlik çakışmalarını önlüyoruz.
const reduced = matchMedia("(prefers-reduced-motion: reduce)")
const duration = 2700

function measure(host: HTMLElement, svg: SVGSVGElement) {
  const bounds = host.getBoundingClientRect()
  const lines: { path: SVGPathElement; length: number; weight: number }[] = []
  const letters: SVGUseElement[] = []
  const fills: SVGPathElement[] = []
  // Bazı levhalar, basılı sayfanın görünmeyen kısımlarını da içeriyor.
  for (const node of svg.querySelectorAll<SVGPathElement | SVGUseElement>("g path, g use")) {
    const r = node.getBoundingClientRect()
    if (r.right < bounds.left || r.left > bounds.right || r.bottom < bounds.top || r.top > bounds.bottom) continue
    if (node instanceof SVGUseElement) {
      letters.push(node)
      continue
    }
    if (!node.hasAttribute("stroke")) {
      fills.push(node)
      continue
    }
    const length = node.getTotalLength()
    if (length > 0)
      lines.push({ path: node, length, weight: Math.max(1, Math.sqrt(Math.hypot(r.width, r.height))) })
  }
  return { lines, letters, fills }
}
function draw({ lines, letters, fills }: ReturnType<typeof measure>) {
  if (!lines.length) return []
  const animations: Animation[] = []
  const total = lines.reduce((sum, item) => sum + item.weight, 0)
  let cursor = 0
  for (const { path, length, weight } of lines) {
    const start = cursor / total
    const ms = Math.min(940, 130 + (5300 * weight) / total)
    path.style.strokeDasharray = String(length + 1)
    animations.push(
      path.animate([{ strokeDashoffset: length + 1 }, { strokeDashoffset: 0 }], {
        duration: ms,
        delay: start * (2080 - ms * 0.42),
        fill: "backwards",
      }),
    )
    cursor += weight
  }
  // Dolguları konturlardan sonra, yazıları son aşamada harf harf işle.
  for (const [nodes, start, end] of [
    [fills, 850, 2050],
    [letters, 1850, 2600],
  ] as const) {
    nodes.forEach((node, i) => {
      animations.push(
        node.animate([{ opacity: 0 }, { opacity: 1 }], {
          delay: start + ((end - start) * i) / nodes.length,
          duration: 100,
          fill: "backwards",
        }),
      )
    })
  }
  return animations
}

// Gece modunda yazı, tarama ve dolgu renkleri birbirinden ayrı kalmalı.
const palette: Record<string, string> = {
  "#111111": "#e5ecf9",
  "#333333": "#b3cbf0",
  "#4a2f1b": "#f1f7ff",
  "#2f2014": "#f0f6ff",
  "#6e4e30": "#c4b5ff",
  "#9a3f27": "#ffbf86",
  "#b5533c": "#ff9877",
  "#5b86b0": "#74d6ff",
  "#6c9a5e": "#73edc2",
  "#8a6aa0": "#dda4ff",
  "#c98a3e": "#ffce76",
  "#a9c1d4": "#184160",
  "#d9b34a": "#ffd453",
  "#c98a8a": "#fb9dc7",
  "#d9c7a3": "#b4a5e0",
  "#f2e6c6": "#24324b",
}
function prepare(img: HTMLImageElement) {
  const button = document.createElement("button")
  button.type = "button"
  button.className = "ink-figure"
  button.title = "Yeniden çiz"
  button.setAttribute("aria-label", img.alt + " · Yeniden çiz")
  img.replaceWith(button)
  button.append(img)
  button.disabled = reduced.matches
  let svg: SVGSVGElement | undefined
  let layer: HTMLSpanElement
  let cleanup = () => {}
  let played = false
  let geometry: ReturnType<typeof measure> | undefined
  function play() {
    if (!svg || reduced.matches) return
    cleanup()
    geometry ??= measure(layer, svg)
    const animations = draw(geometry)
    const timer = window.setTimeout(() => cleanup(), duration)
    cleanup = () => {
      clearTimeout(timer)
      animations.forEach((a) => a.cancel())
      svg
        ?.querySelectorAll<SVGPathElement>("path[style]")
        .forEach((path) => path.style.removeProperty("stroke-dasharray"))
      cleanup = () => {}
    }
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) {
        played = false
        cleanup()
      }
      if (!played && entry.intersectionRatio >= 0.18) {
        played = true
        play()
      }
    },
    { threshold: [0, 0.18] },
  )
  const prefetch = new IntersectionObserver(
    async ([entry]) => {
      if (!entry.isIntersecting) return
      prefetch.disconnect()
      try {
        const response = await fetch(img.src)
        if (!response.ok) throw Error()
        const parsed = new DOMParser().parseFromString(await response.text(), "image/svg+xml")
        const art = parsed.documentElement
        if (!(art instanceof SVGSVGElement)) throw Error()
        svg = art
        layer = document.createElement("span")
        layer.setAttribute("aria-hidden", "true")
        const shadow = layer.attachShadow({ mode: "open" })
        const style = document.createElement("style")
        style.textContent = Object.entries(palette)
          .map(
            ([day]) =>
              `[fill="${day}"]{fill:var(--ink-${day.slice(1)},${day})}[stroke="${day}"]{stroke:var(--ink-${day.slice(1)},${day})}`,
          )
          .join("")
        shadow.append(style, svg)
        svg.style.cssText = "width:100%;height:100%;display:block;overflow:hidden"
        button.append(layer)
        img.style.opacity = "0"
        button.onclick = play
        observer.observe(button)
      } catch {
        button.replaceWith(img)
      }
    },
    { rootMargin: "550px" },
  )
  prefetch.observe(button)
  reduced.addEventListener("change", () => {
    cleanup()
    button.disabled = reduced.matches
  })
  window.addEventListener("beforeprint", () => cleanup())
}
const nightStyles = document.createElement("style")
nightStyles.textContent =
  "@media screen{html:is(.night,.polar,.sea) .ink-figure{" +
  Object.entries(palette)
    .map(([day, night]) => "--ink-" + day.slice(1) + ":" + night)
    .join(";") +
  "}}"
document.head.append(nightStyles)
document
  .querySelectorAll<HTMLImageElement>('.dergi-prose figure img[src^="/dergi/sayi-2/"][src$=".svg"]')
  .forEach(prepare)
