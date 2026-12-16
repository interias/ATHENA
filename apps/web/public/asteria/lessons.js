/* global progressLabel, gameStore, view, step, main, destination, picks, answer, moreLesson, activeHelp, travel, openView, shown */

// Keep the version of the displayed material even when newer lessons are published.
const harborLessons = {
  "ch01-l01": { version: "0.2.0", items: ["q-ch01-01", "q-ch01-02"], next: "ch01-l02" },
  "ch01-l02": { version: "0.3.0", items: ["q-ch01-04"], next: "ch01-l05" },
  "ch01-l05": { version: "0.3.0", items: ["q-ch01-05"] },
};
const practicedItems = new Set(gameStore.practiced);
const readLessons = new Map();
const assessmentKey = "athena.asteria.assessments.v1";
const assessments = JSON.parse(gameStore.getItem(assessmentKey) || "{}");
const pendingAttempts = new Map();

window.lessonStatus = function (id) {
  const lesson = harborLessons[id];
  if (!lesson) return "";
  const practiced = lesson.items.some((item) => practicedItems.has(item)) || (id === "ch01-l01" && shown[2]);
  return [readLessons.get(id) && "gelesen", practiced && "geübt"].filter(Boolean).join(" · ");
};

async function lessonRequest(path, method = "GET", data) {
  const response = await fetch(path, {
    method,
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Lernstand nicht bestätigt");
  return response.json();
}

function updateReadingMark() {
  const mark = main.querySelector("[data-mark]");
  if (!mark) return;
  const id = mark.dataset.mark;
  mark.textContent = !readLessons.has(id)
    ? "Lesestatus laden"
    : readLessons.get(id)
      ? "Gelesen ✓ · zurücknehmen"
      : "Als gelesen markieren";
}

async function loadReadingMarks() {
  try {
    const progress = await lessonRequest("/api/progress");
    for (const lesson of progress.lessons) {
      if (lesson.content_version === harborLessons[lesson.lesson_id]?.version) {
        readLessons.set(lesson.lesson_id, lesson.read);
      }
    }
    updateReadingMark();
    for (const label of document.querySelectorAll("[data-status]")) {
      label.textContent = progressLabel(label.dataset.status);
    }
  } catch {
    const mark = main.querySelector("[data-mark]");
    if (mark) mark.textContent = "Lesestatus erneut laden";
  }
}

function mountAssessment(area, item) {
  const result = assessments[item];
  const feedback = area.querySelector(".response");
  if (!result || !feedback) return;
  const boxes = [...feedback.querySelectorAll('input[type="checkbox"]')];
  const choices = { again: "Noch einmal", hard: "Schwierig", good: "Gut" };
  const section = document.createElement("div");
  section.setAttribute("role", "status");
  feedback.append(section);
  const complete = () => {
    boxes.forEach((box) => {
      box.disabled = true;
    });
    section.textContent = "Selbsteinschätzung gespeichert · " + choices[result.rating];
  };
  if (result.rating) return complete();
  section.textContent = "Selbsteinschätzung · Für „Gut“ alle Pflichtkriterien markieren.";
  const buttons = document.createElement("div");
  section.append(buttons);
  for (const [rating, label] of Object.entries(choices)) {
    const button = document.createElement("button");
    button.textContent = label;
    buttons.append(button);
    if (rating === "good") {
      const check = () => {
        button.disabled = result.rubric.some((entry, i) => entry.required && !boxes[i]?.checked);
      };
      boxes.forEach((box) => box.addEventListener("change", check));
      check();
    }
    button.onclick = async () => {
      const selected = result.rubric.filter((_, i) => boxes[i]?.checked).map((entry) => entry.id);
      buttons.querySelectorAll("button").forEach((control) => {
        control.disabled = true;
      });
      boxes.forEach((box) => {
        box.disabled = true;
      });
      try {
        await lessonRequest("/api/attempts/" + result.id + "/self-assessment", "POST", {
          content_version: result.version,
          checked_criterion_ids: selected,
          rating,
        });
        result.rating = rating;
        gameStore.setItem(assessmentKey, JSON.stringify(assessments));
        complete();
      } catch {
        button.disabled = false;
        button.textContent = "Speichern erneut versuchen";
      }
    };
  }
}

function mountAttempt(id, item) {
  const area = main.querySelector("[data-voyage]") || main.querySelector(".copy");
  const extended = id !== "ch01-l01";
  const button = area.querySelector(extended ? ".primary" : "#show");
  const field = area.querySelector('textarea[aria-label="Deine Antwort"]');
  if (field) field.maxLength = 4000;
  if (area.querySelector(".response")) {
    if (field) mountAssessment(area, item);
    if (!extended) return;
  }
  const reveal = button.onclick;
  const notice = document.createElement("small");
  notice.setAttribute("role", "status");
  button.after(notice);
  button.onclick = async () => {
    if (button.disabled) return;
    const value = extended ? moreLesson.states[id].value : field ? answer : picks[step];
    const response = field ? { text: value } : { option_id: ["a", "b", "c"][value] };
    const previous = pendingAttempts.get(item);
    const payload =
      previous && JSON.stringify(previous.answer) === JSON.stringify(response)
        ? previous
        : {
            attempt_id: crypto.randomUUID(),
            item_id: item,
            content_version: harborLessons[id].version,
            answer: response,
            mode: "practice",
            assisted: !extended && activeHelp >= 0,
          };
    pendingAttempts.set(item, payload);
    button.disabled = true;
    notice.textContent = " Wird gespeichert …";
    const inputs = area.querySelectorAll('input[type="radio"],textarea[aria-label="Deine Antwort"]');
    inputs.forEach((input) => {
      input.disabled = true;
    });
    let result;
    try {
      result = await lessonRequest("/api/attempts", "POST", payload);
    } catch {
      notice.textContent = " Speichern nicht bestätigt. Bitte erneut versuchen.";
      button.disabled = false;
      return;
    } finally {
      inputs.forEach((input) => {
        input.disabled = false;
      });
    }
    practicedItems.add(item);
    pendingAttempts.delete(item);
    if (!button.isConnected) return;
    notice.textContent = "";
    if (field) {
      assessments[item] = { id: result.attempt_id, version: result.content_version, rubric: result.rubric };
      gameStore.setItem(assessmentKey, JSON.stringify(assessments));
    }
    reveal.call(button);
    if (field && extended) mountAssessment(area, item);
    gameStore.capture();
  };
}

window.mountLessonActions = function () {
  if (view !== "read" && view !== "lesson") return;
  const id = view === "read" ? "ch01-l01" : destination;
  const lesson = harborLessons[id];
  if (!lesson) return;
  const copy = main.querySelector(".copy");
  const source = document.createElement("a");
  source.href = "/lessons/" + id;
  source.target = "_blank";
  source.rel = "noopener";
  source.textContent = "Originaltext und Quellen ↗";
  source.style.cssText = "color:inherit;display:inline-block;margin-bottom:1em;font-size:16px";
  copy.prepend(source);
  const actions = document.createElement("div");
  actions.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-top:1em";
  const mark = document.createElement("button");
  mark.dataset.mark = id;
  mark.onclick = async () => {
    if (!readLessons.has(id)) return loadReadingMarks();
    mark.disabled = true;
    try {
      const result = await lessonRequest("/api/progress/" + id, "PUT", {
        content_version: lesson.version,
        read: !readLessons.get(id),
      });
      readLessons.set(id, result.read);
      updateReadingMark();
    } catch {
      mark.textContent = "Lesestatus erneut speichern";
    } finally {
      mark.disabled = false;
    }
  };
  const next = document.createElement("button");
  next.textContent = lesson.next ? "Nächste Lektion →" : "Zur Palästra →";
  next.onclick = () => (lesson.next ? travel(lesson.next) : openView("practice"));
  actions.append(mark);
  if (id === "ch01-l05") {
    const onward = document.createElement("button");
    onward.textContent = "Weiter zur Palästra · Tagesleistung →";
    onward.onclick = () => travel("ch01-l03");
    actions.append(onward);
  }
  actions.append(next);
  copy.append(actions);
  updateReadingMark();
  if (view === "lesson" || step === 4 || step === 5) {
    mountAttempt(id, lesson.items[view === "read" && step === 5 ? 1 : 0]);
  }
};

window.addEventListener("focus", loadReadingMarks);
loadReadingMarks();
