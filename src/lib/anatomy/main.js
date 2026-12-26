import { checkEntry, compact, fit, hintSlots, lettersOf, mask, otherName, question, shuffle } from "./questions.js"

import { targetBounds, targetFrame } from "./framing.js"

export function recognition({
  trigger,
  order,
  parts,
  stage,
  canvas,
  resize,
  enter,
  leave,
  prepare,
  zoom,
  rotate,
  stopSpin,
}) {
  const $ = (selector) => document.querySelector(selector)
  const panel = $("#recognition"),
    task = $("#quiz-task"),
    summary = $("#quiz-result")
  const input = $("#entry"),
    status = $("#quiz-message"),
    clock = $(".quiz-stats time")
  const hint = $("#hint")
  const keys = new Map([...panel.querySelectorAll("[data-key]")].map((b) => [b.dataset.key, b]))
  const desktop = matchMedia("(pointer: fine)")
  const slug = trigger.dataset.slug
  const originalLabel = canvas.getAttribute("aria-label")
  const originalButton = trigger.innerHTML
  let results, current, length, queue, timer, next, check, active, hints, missed
  let elapsed = 0,
    start = null
  stage.append($("#quiz-tools"))

  function viewport() {
    if (!desktop.matches && window.visualViewport?.scale === 1)
      document.body.style.setProperty("--quiz-height", visualViewport.height + "px")
  }
  function tick() {
    const seconds = Math.floor((elapsed + (start === null ? 0 : performance.now() - start)) / 1000)
    const pad = (n) => String(n).padStart(2, "0")
    clock.textContent = pad(Math.floor(seconds / 60)) + ":" + pad(seconds % 60)
  }
  function timing() {
    if (start !== null) elapsed += performance.now() - start
    start = active && !document.hidden ? performance.now() : null
    tick()
  }
  function open() {
    enter()
    document.body.classList.add("quizzing")
    panel.hidden = false
    trigger.textContent = "Modele dön"
    trigger.setAttribute("aria-pressed", "true")
    canvas.setAttribute("aria-label", "Renkli yapıyı tanı. Sürükleyerek modeli döndür.")
    window.visualViewport?.addEventListener("resize", viewport)
    document.addEventListener("visibilitychange", timing)
    document.addEventListener("keydown", keydown)
    viewport()
    timer = setInterval(tick, 250)
    begin()
  }
  function close(id) {
    active = false
    current = null
    clearTimeout(next)
    clearTimeout(check)
    clearInterval(timer)
    window.visualViewport?.removeEventListener("resize", viewport)
    document.removeEventListener("visibilitychange", timing)
    document.removeEventListener("keydown", keydown)
    document.body.classList.remove("quizzing")
    document.body.style.removeProperty("--quiz-height")
    panel.hidden = true
    stage.hidden = false
    trigger.innerHTML = originalButton
    trigger.setAttribute("aria-pressed", "false")
    canvas.setAttribute("aria-label", originalLabel)
    leave(id)
    trigger.focus({ preventScroll: true })
  }

  $("#quiz-spin").onclick = rotate
  $("#quiz-in").onclick = () => zoom(1.23)
  $("#quiz-out").onclick = () => zoom(1 / 1.23)
  $("#quiz-home").onclick = () => prepare(current.id)
  $("#end-round").onclick = () => {
    clearTimeout(next)
    clearTimeout(check)
    active = false
    timing()
    report()
  }

  function progress(index) {
    $("#end-round").disabled = !results.length
    $("#quiz-progress").classList.toggle("long", length > 30)
    $("#quiz-count").textContent = "Soru " + (index + 1) + " / " + length
    $("#quiz-progress").replaceChildren(
      ...Array.from({ length }, (_, i) => {
        const mark = document.createElement("li")
        const result = results[i]
        mark.className = result ? (result.correct ? "correct" : "passed") : i === index ? "current" : ""
        mark.setAttribute("aria-label", i + 1 + ". soru " + (result ? verdict(result) : ""))
        return mark
      }),
    )
  }
  function tell(text, style = "") {
    status.className = style
    status.textContent = text
  }
  function promptAnswer() {
    const selected = current.forms[form.selectedIndex]
    if (selected.title === "Model adı")
      tell(
        current.forms.length > 1
          ? "Adını yaz. Diğer adlar için harf sayısına dokun."
          : "Modeldeki Türkçe adını yaz.",
      )
    else
      tell(
        selected.title === "Biyotik"
          ? "Biyotik’teki adını yaz."
          : selected.title === "Bilimsel ad"
            ? "Bilimsel adını yaz."
            : "Eş adını yaz.",
      )
  }
  function verdict(q) {
    return !q.correct ? "Geçildi" : q.hints ? "İpucuyla doğru" : q.missed ? "Düzelttin" : "Doğru"
  }
  const letters = $("#letters")
  const submit = $("#quiz-task form button")
  const form = $("#answer-form")
  let template, attempt, afterHint, given, slots
  function selectForm() {
    clearTimeout(check)
    afterHint = false
    attempt = ""
    template = current.forms[form.selectedIndex].text
    input.value = ""
    slots = []
    given = current.given[form.selectedIndex]
    promptAnswer()
    reveal()
  }
  form.onchange = () => {
    selectForm()
    input.focus({ preventScroll: true })
  }
  function selection() {
    if (!active || !current) return
    const from = input.selectionStart,
      to = input.selectionEnd
    const cells = letters.querySelectorAll("[data-index]")
    cells.forEach((cell, i) => {
      cell.classList.toggle("selected", from <= i && i < to)
      cell.classList.toggle("caret", from === to && i === from)
      cell.classList.toggle("end", from === to && i + 1 === cells.length && from === cells.length)
    })
  }
  // Tek giriş alanı hem telefonun hem de ekran klavyesinin imlecini yönetir.
  input.addEventListener("selectionchange", selection)
  input.addEventListener("select", selection)
  input.addEventListener("keyup", selection)
  input.onclick = (event) => {
    if (!active || event.detail !== 1) return
    let offset = input.value.length
    for (const cell of letters.querySelectorAll("[data-index]")) {
      const rect = cell.getBoundingClientRect()
      if (event.clientY < rect.top || event.clientY > rect.bottom || event.clientX > rect.right) continue
      offset = Number(cell.dataset.index) + Number(event.clientX > rect.left + rect.width / 2)
      break
    }
    input.setSelectionRange(offset, offset)
    selection()
  }

  function reveal() {
    const name = template
    const answer = lettersOf(name)
    if (active) slots = fit(name, given, input.value).slots
    const value = active ? slots : answer
    const { words, count } = mask(name, 0)
    hint.disabled = !active || !hintSlots(name, slots).length
    submit.disabled = !active || !input.value
    const wordCount = words.filter((word) => /[_\p{L}\d]/u.test(word)).length
    $("#length").textContent = count + " harf · " + wordCount + " kelime"
    let index = 0,
      open = 0
    const groups = name.split(/\s+/).map((word) => {
      const group = document.createElement("span")
      for (const c of word) {
        const cell = document.createElement("i")
        if (!/\p{L}/u.test(c)) {
          cell.className = "fixed"
          cell.textContent = c
        } else {
          cell.textContent = value[index] ?? ""
          // İmleç yalnız öğrencinin doldurduğu yerlerde gezer.
          if (!given.has(index)) cell.dataset.index = open++
          if (!active || given.has(index)) cell.className = "open"
          else if (value[index]) cell.className = "filled"
          index++
        }
        group.append(cell)
      }
      return group
    })
    letters.replaceChildren(...groups)
    selection()
  }
  hint.onmousedown = (event) => event.preventDefault()
  hint.onclick = () => {
    if (!active || hint.disabled) return
    const [i] = shuffle(hintSlots(template, slots))
    if (i === undefined) return
    // Harfin yerinde yanlış bir harf varsa onu kaldır, sonrakiler kaymasın.
    input.value = slots.filter((_, slot) => slot !== i && !given.has(slot)).join("")
    given.add(i)
    hints++
    input.focus({ preventScroll: true })
    evaluate(false, true)
    tell(i + 1 + ". harf açıldı.")
  }

  function begin(list) {
    start = null
    elapsed = 0
    queue = list ? list.map((q) => q.id) : shuffle(new Set(order))
    results = []
    length = queue.length
    summary.hidden = true
    task.hidden = stage.hidden = $(".quiz-stats").hidden = false
    ask()
  }
  function choose() {
    while (queue.length) {
      const id = queue.shift()
      current = question(slug, parts[id])
      active = true
      current.given = current.forms.map(() => new Set())
      form.replaceChildren(
        ...current.forms.map(({ title, size }, i) => new Option(title + " · " + size + " harf", String(i))),
      )
      form.hidden = current.forms.length < 2
      form.disabled = false
      selectForm()
      resize()
      if (prepare(id)) return current
      console.warn("Yapı bu görünümde bulunamadı", slug, id)
      length--
    }
  }
  function ask() {
    current = null
    hints = 0
    missed = false
    input.readOnly = false
    $("#pass").disabled = false
    progress(results.length)
    current = choose()
    if (!current) return report()
    timing()
    if (desktop.matches) input.focus({ preventScroll: true })
  }
  function finish(correct) {
    if (!active) return
    clearTimeout(check)
    active = false
    timing()
    results.push({ ...current, correct, hints, missed })
    progress(results.length - 1)
    input.readOnly = true
    form.disabled = true
    input.value = current.name
    $("#pass").disabled = true
    const names = [...new Set([current.name, current.book, current.latin].filter(Boolean))]
    tell((correct ? "Doğru! " : "Yanıt · ") + names.join(" · "), correct ? "good" : "bad")
    reveal()
    if (correct && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const [i, letter] of $("#letters").querySelectorAll("i").entries()) {
        letter.animate(
          [{ transform: "translateY(0)" }, { transform: "translateY(-7px)" }, { transform: "translateY(0)" }],
          { duration: 280, delay: i * 22 },
        )
      }
    }
    next = setTimeout(results.length >= length ? report : ask, correct ? 1500 : 2600)
  }
  function report() {
    stopSpin()
    active = false
    current = null
    task.hidden = stage.hidden = $(".quiz-stats").hidden = true
    summary.hidden = false
    const review = results.filter((r) => !r.correct || r.hints || r.missed)
    const score = results.filter((r) => r.correct).length
    $("#score").textContent =
      score +
      " / " +
      results.length +
      " doğru · " +
      (results.length - review.length) +
      " ilk denemede · " +
      clock.textContent
    $("#review").hidden = !review.length
    $("#review").onclick = () => begin(review)
    $("#quiz-result ul").replaceChildren(
      ...results.map((q) => {
        const row = document.createElement("li")
        const link = document.createElement("button")
        link.onclick = () => close(q.id)
        link.textContent = q.name + " ↗"
        const label = document.createElement("span")
        label.textContent = verdict(q)
        if (!q.correct) label.className = "passed"
        link.append(label)
        const terms = document.createElement("p")
        const source =
          q.source && "Biyotik · Föy " + q.source.replace("/", ", s. ") + " · " + (q.book ?? q.name)
        terms.textContent = [q.latin, source].filter(Boolean).join(" · ")
        row.append(link, terms)
        return row
      }),
    )
    $("#quiz-result h2").focus()
  }
  $("#again").onclick = () => begin()
  $("#pass").onclick = () => finish(false)
  function evaluate(manual, fromHint = false) {
    clearTimeout(check)
    if (!active) return
    if (!manual) {
      attempt = compact(input.value)
      afterHint = fromHint
    }
    let { value, correct } = checkEntry(current, template, attempt, manual)
    let extra = attempt.length > value.length
    if (given.size) {
      const entry = fit(template, given, attempt)
      const full = entry.slots.every(Boolean) && entry.slots.join("") + entry.extra
      if (full) correct ||= checkEntry(current, template, full, manual).correct
      if (!entry.extra) correct ||= otherName(current, template, given, entry.typed, manual)
      value = entry.typed
      extra = !!entry.extra
    }
    if (value !== input.value) {
      // Zaten açık olan harf yeniden yazıldıysa giriş kısalır, imleç de o kadar geri gelir.
      const skipped = given.size && !extra ? compact(input.value).length - value.length : 0
      const pos = compact(input.value.slice(0, input.selectionStart)).length - Math.max(0, skipped)
      input.value = value
      input.setSelectionRange(pos, pos)
    }
    reveal()
    if (afterHint) {
      submit.disabled = true
      promptAnswer()
    } else if (correct) {
      if (manual) finish(true)
      else check = setTimeout(() => finish(true), 260)
    } else if ((manual && attempt) || extra) {
      missed = true
      tell(
        extra
          ? "Yanıtı ve harf sayısını kontrol et."
          : "Tekrar dene. İstersen bir harf açabilirsin.",
        "bad",
      )
      if (manual) input.select()
      selection()
    } else {
      promptAnswer()
    }
  }
  $("#quiz-task form").onsubmit = (event) => {
    event.preventDefault()
    evaluate(true)
  }
  input.onbeforeinput = (event) => {
    if (
      active &&
      event.inputType === "insertText" &&
      !event.isComposing &&
      input.selectionStart === input.selectionEnd &&
      input.value.length >= lettersOf(template).length - given.size
    ) {
      event.preventDefault()
      if (event.data && /[\p{N}+⁺⁻]/u.test(event.data)) {
        input.value += event.data
        evaluate(false)
      }
    }
  }
  input.oninput = (event) => {
    if (!event.isComposing) evaluate(false)
  }
  input.oncompositionend = () => evaluate(false)
  function type(key) {
    if (!active) return
    let from = input.selectionStart
    const to = input.selectionEnd
    if (key === "erase" && from === to) from = Math.max(0, from - 1)
    if (key !== "erase" && input.value.length >= lettersOf(template).length - given.size && from === to) return
    input.setRangeText(key === "erase" ? "" : key, from, to, "end")
    input.focus()
    evaluate(false)
  }
  for (const [key, button] of keys) {
    button.onmousedown = (e) => e.preventDefault()
    button.onclick = () => type(key)
  }
  function keydown(e) {
    if (e.target === form || !active || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return
    const key = e.key === "Backspace" ? "erase" : e.key.toLocaleLowerCase("tr")
    const button = keys.get(key)
    if (!button) return
    button.classList.add("pressed")
    setTimeout(() => button.classList.remove("pressed"), 115)
    if (e.target !== input) {
      e.preventDefault()
      type(key)
    }
  }
  return { open, close, targetBounds, targetFrame }
}
