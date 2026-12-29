export {}
const dialog = document.querySelector<HTMLDialogElement>("#experiments")!
const guided = document.getElementById("guided")!
const search = dialog.querySelector<HTMLInputElement>("input")!
const grades = [...dialog.querySelectorAll<HTMLButtonElement>("[data-grade]")]
const experiments = [...dialog.querySelectorAll<HTMLButtonElement>("[data-level]")]
const error = document.getElementById("load-error")!
const storageKey = "naal-bilim:kimya:completed"
const completed = new Set<string>()
try {
  const ids = JSON.parse(localStorage.getItem(storageKey) ?? "[]")
  if (Array.isArray(ids))
    for (const button of experiments)
      if (ids.includes(button.dataset.experiment)) completed.add(button.dataset.experiment!)
} catch {
  /* Özel taramada ilerleme bu oturumda tutulur. */
}

const normalize = (s: string) =>
  s.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFKD").replace(/\p{M}/gu, "").replace(/\s+/g, " ").trim()
const index = experiments.map((button) => ({
  button,
  text: normalize(
    [
      button.dataset.equation,
      ...Array.from(button.querySelectorAll("small,b,span > span"), (node) => node.textContent),
    ].join(" "),
  ),
  level: button.dataset.level,
}))
let grade = "all"
function filter() {
  const words = normalize(search.value).split(" ")
  let count = 0
  for (const { button, text, level } of index) {
    button.hidden = (grade !== "all" && grade !== level) || !words.every((word) => text.includes(word))
    if (!button.hidden) count++
  }
  document.getElementById("no-match")!.hidden = count > 0
  document.getElementById("match-count")!.textContent = count + " deney"
  for (const btn of grades) btn.setAttribute("aria-pressed", String(grade === btn.dataset.grade))
  dialog.scrollTop = 0
}
function progress() {
  for (const btn of experiments) btn.querySelector("strong")!.hidden = !completed.has(btn.dataset.experiment!)
  document.getElementById("progress")!.textContent = completed.size + " / " + experiments.length + " tamamlandı"
}
guided.addEventListener("completed", (event) => {
  completed.add((event as CustomEvent<string>).detail)
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completed]))
  } catch {
    /* Bellekte kalır. */
  }
  progress()
})
search.oninput = filter
for (const btn of grades)
  btn.onclick = () => {
    grade = btn.dataset.grade!
    filter()
  }
progress()
filter()

const back = document.querySelector<HTMLAnchorElement>("#bench .back")!
for (const button of document.querySelectorAll<HTMLButtonElement>("#bench [data-open]")) {
  button.onclick = () => document.querySelector<HTMLDialogElement>("#" + button.dataset.open)!.showModal()
}
guided.addEventListener("lesson", (event) => {
  const url = new URL(location.href)
  url.hash = ""
  url.searchParams.delete("cozelti")
  url.searchParams.set("deney", (event as CustomEvent<string>).detail)
  history.replaceState(null, "", url)
})
let pending = 0
dialog.addEventListener("close", () => {
  if (guided.hidden) location.replace(back.href)
  pending++
  error.hidden = true
})
dialog.addEventListener("click", (event) => {
  const id = (event.target as Element).closest<HTMLElement>("[data-experiment]")?.dataset.experiment
  if (!id) return
  openLesson(id, true)
})
async function openLesson(id: string, fromDialog: boolean) {
  const request = ++pending
  error.hidden = true
  const wasHidden = guided.hidden
  try {
    const simulation = await import("./simulation.js")
    if (pending !== request || (fromDialog && !dialog.open)) return
    guided.hidden = false
    simulation.load(id)
    if (dialog.open) dialog.close()
    window.scrollTo(0, 0)
  } catch (err) {
    if (pending !== request) return
    guided.hidden = wasHidden
    console.error(err)
    if (!dialog.open) dialog.showModal()
    error.hidden = false
    error.scrollIntoView({ block: "nearest" })
  }
}
const params = new URLSearchParams(location.search)
const id = params.get("deney")
if (id && experiments.some((b) => b.dataset.experiment === id)) openLesson(id, false)
else location.replace(back.href)

const previous = document.referrer && new URL(document.referrer)
if (previous && previous.origin === location.origin && previous.pathname === "/laboratuvar") {
  back.href = previous.href
  back.onclick = (event) => {
    if (history.length <= 1 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    history.back()
  }
}
