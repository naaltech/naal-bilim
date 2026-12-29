export {}
const dialog = document.querySelector<HTMLDialogElement>("#experiments")!
const guided = document.getElementById("guided")!
const solutions = document.getElementById("solutions")!
const search = dialog.querySelector<HTMLInputElement>("input")!
const grades = [...dialog.querySelectorAll<HTMLButtonElement>("[data-grade]")]
const experiments = [...dialog.querySelectorAll<HTMLButtonElement>("[data-level]")]
const recipes = [...dialog.querySelectorAll<HTMLButtonElement>("[data-recipe]")]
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
const index = [...experiments, ...recipes].map((button) => ({
  button,
  text: normalize(
    [
      button.dataset.equation,
      ...Array.from(
        button.querySelectorAll(button.dataset.level ? "small,b,span > span" : "b,span"),
        (node) => node.textContent,
      ),
    ].join(" "),
  ),
  level: button.dataset.level ?? "quick",
}))
let grade = "all"
function filter() {
  const words = normalize(search.value).split(" ")
  let count = 0,
    quick = 0
  for (const { button, text, level } of index) {
    button.hidden = (grade !== "all" && grade !== level) || !words.every((word) => text.includes(word))
    if (!button.hidden) level === "quick" ? quick++ : count++
  }
  document.getElementById("quick-list")!.hidden = !quick
  document.getElementById("no-match")!.hidden = !!(count + quick)
  document.getElementById("match-count")!.textContent = [
    count && count + " deney",
    quick && quick + " çözelti deneyi",
  ]
    .filter(Boolean)
    .join(" · ")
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

let simulation: typeof import("./simulation.js") | undefined
let pending = 0
function link(key?: "deney" | "cozelti", id?: string) {
  const url = new URL(location.href)
  url.hash = ""
  url.searchParams.delete("deney")
  url.searchParams.delete("cozelti")
  if (key && id) url.searchParams.set(key, id)
  history.replaceState(null, "", url)
}
function returnToSolutions() {
  pending++
  simulation?.pause()
  solutions.hidden = false
  guided.hidden = true
  window.scrollTo(0, 0)
}
document.getElementById("return")!.onclick = () => {
  returnToSolutions()
  link()
}
guided.addEventListener("lesson", (e) => link("deney", (e as CustomEvent<string>).detail))
for (const button of recipes)
  button.addEventListener(
    "click",
    () => {
      returnToSolutions()
      link("cozelti", button.dataset.recipe)
    },
    true,
  )
dialog.addEventListener("close", () => {
  pending++
  error.hidden = true
})
dialog.addEventListener("click", async (event) => {
  const id = (event.target as Element).closest<HTMLElement>("[data-experiment]")?.dataset.experiment
  if (!id) return
  openLesson(id, true)
})
async function openLesson(id: string, fromDialog: boolean) {
  const request = ++pending
  error.hidden = true
  try {
    simulation = await import("./simulation.js")
    if (pending !== request || (fromDialog && !dialog.open)) return
    guided.hidden = false
    solutions.hidden = true
    simulation.load(id)
    if (dialog.open) dialog.close()
    window.scrollTo(0, 0)
  } catch (err) {
    if (pending !== request) return
    console.error(err)
    returnToSolutions()
    if (!dialog.open) dialog.showModal()
    error.hidden = false
    error.scrollIntoView({ block: "nearest" })
  }
}
const params = new URLSearchParams(location.search)
const id = params.get("deney")
const recipe = recipes.find((b) => b.dataset.recipe === params.get("cozelti"))
if (id && (id === "free" || experiments.some((b) => b.dataset.experiment === id))) openLesson(id, false)
else if (recipe) recipe.click()
else if (location.hash === "#deneyler") dialog.showModal()

const previous = document.referrer && new URL(document.referrer)
if (previous && previous.origin === location.origin && previous.pathname === "/laboratuvar") {
  const back = document.querySelector<HTMLAnchorElement>("#bench .back")!
  back.href = previous.href
  back.onclick = (event) => {
    if (history.length <= 1 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    history.back()
  }
}
