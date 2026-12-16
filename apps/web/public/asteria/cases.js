/* global gameStore, unitById, chapterOf, route, questXP, noteForm, escapeText, destination, units, main, available, oracle */
/* exported field, drawArm */
const field = (() => {
  const key = "athena.asteria.cases.v1";
  const progress = JSON.parse(gameStore.getItem(key) || "{}");
  const cases = gameStore.cases;
  const store = () => gameStore.setItem(key, JSON.stringify(progress));
  const record = (id) => (progress[id] ??= { checked: [], attempts: 0 });
  const chapterName = (id) => chapterOf(unitById.get(id)).name;
  function status(id) {
    const item = progress[id];
    return [item?.read && "gelesen", item?.attempts && "geübt", item?.review && "verglichen"]
      .filter(Boolean)
      .join(" · ");
  }
  function edit(name, value) {
    record(destination)[name] = value;
    store();
  }
  function experiment(id) {
    if (id === "ch05-l02")
      return `<div class="instrument">
    <button aria-pressed="true" onclick="field.relative(this,false)">Last in kg</button>
    <button aria-pressed="false" onclick="field.relative(this,true)">Anteil am Einermaximum</button>
    <output><span style="--extent:60%">Eleni · 60 kg</span><span style="--extent:72%">Iris · 72 kg</span></output></div>`;
    if (id === "ch06-x01")
      return `<div class="instrument">
    <label>Fiktiver Puls · Schläge pro Minute<input type="range" min="135" max="180" value="156" oninput="field.zones(this)"></label>
    <output>156 · in A und B</output></div>`;
    if (id === "ch04-l03" || id === "ch04-l04") {
      const cards = cases[id].visual.cards;
      return `<nav class="routeSteps" aria-label="Abschnitt wählen">${cards.map((card, i) => `<button onclick="field.tile(${i})">${card.label}</button>`).join("<span>→</span>")}</nav>`;
    }
    return "";
  }
  function relative(button, percent) {
    const box = button.parentElement;
    for (const option of box.querySelectorAll("button"))
      option.setAttribute("aria-pressed", String(option === button));
    const bars = box.querySelectorAll("output span");
    [
      ["Eleni", 60, 75],
      ["Iris", 72, 100],
    ].forEach(([name, kg, max], i) => {
      const value = percent ? (100 * kg) / max : kg;
      bars[i].style.setProperty("--extent", value + "%");
      bars[i].textContent = name + " · " + (percent ? kg + " / " + max + " = " + value + " %" : kg + " kg");
    });
  }
  function zones(slider) {
    const n = +slider.value;
    const matches = [n >= 150 && n < 170 ? "A" : "", n >= 145 && n < 160 ? "B" : ""].filter(Boolean);
    slider.closest(".instrument").querySelector("output").textContent =
      n + " · " + (matches.length ? "in " + matches.join(" und ") : "außerhalb beider Bereiche");
  }
  function figure(c) {
    const v = c.visual;
    const mosaic =
      c.id === "ch04-x01"
        ? `<p>Finde die Fehler im Entwurf. Wähle den ersten Tank und die Pfeile.</p><div class="mosaic">
   <button onclick="field.tile(0)" aria-label="Linker Tank">I</button><button onclick="field.tile(1)" aria-label="Pfeil zum mittleren Tank">→</button><b>II</b><button onclick="field.tile(2)" aria-label="Pfeil zum rechten Tank">→</button><b>III</b></div>`
        : "";
    const report =
      c.id === "ch04-l06"
        ? '<img class="report" src="/asteria/act1/report.webp" alt="Fiktive Bildreportage. Links Daria mit einer Kurzhantel, rechts Daria auf der Laufbahn.">'
        : "";
    const content = v.cards
      ? `${mosaic}` +
        `<div class="folds ${c.id}">${v.cards.map((card, i) => `<details><summary>${i + 1} · ${escapeText(card.label)}</summary><p>${escapeText(card.text)}</p></details>`).join("")}</div>`
      : `<div class="bars">${v.values.map((n, i) => `<button aria-pressed="false" onclick="field.measure(this,${i})"><span>${escapeText(v.labels[i])}</span><b style="--width:${(100 * n) / Math.max(...v.values)}%">${n.toLocaleString("de-DE")} ${escapeText(v.unit)}</b></button>`).join("")}</div><output aria-live="polite">Wähle einen Balken als Vergleichswert.</output>`;
    return `<figure class="evidence"><h2>${escapeText(v.title)}</h2>${["ch05-l06", "ch05-x01"].includes(c.id) ? armModel(c.id === "ch05-x01") : ""}${report}${experiment(c.id)}${content}<figcaption>${escapeText(v.note)}</figcaption></figure>`;
  }
  function tile(i) {
    const el = main.querySelectorAll(".folds details")[i];
    el.open = !el.open;
  }
  function measure(button, i) {
    const v = cases[destination].visual;
    const box = button.parentElement;
    for (const el of box.children) el.setAttribute("aria-pressed", String(el === button));
    box.nextElementSibling.textContent =
      "Abstand zu " +
      v.labels[i] +
      " · " +
      v.values
        .map(
          (n, j) =>
            v.labels[j] +
            ": " +
            (n - v.values[i]).toLocaleString("de-DE", {
              signDisplay: "exceptZero",
              maximumFractionDigits: 2,
            }) +
            " " +
            v.unit,
        )
        .join(" · ");
  }
  function question(c) {
    const state = record(c.id);
    return `<h2>${escapeText(c.prompt)}</h2>${c.options.map((o, i) => `<button class="verdictChoice" aria-pressed="${state.pick === i}" onclick="field.pick(${i})">${String.fromCharCode(i + 65)} · ${escapeText(o)}</button>`).join("")}
    <div role="status">${state.pick == null ? "" : `<strong>${state.pick === c.correct ? "Richtig" : "Prüfe die Spur noch einmal"}</strong> · ${escapeText(c.feedback[state.pick])}`}</div>`;
  }
  function pick(i) {
    const c = cases[destination],
      state = record(destination);
    if (state.pick === i) return;
    state.pick = i;
    state.attempts++;
    if (i === c.correct) questXP.win(destination);
    store();
    const area = main.querySelector(".decision");
    area.innerHTML = question(c);
    area.querySelector("[aria-pressed=true]").focus({ preventScroll: true });
    area.querySelector("[role=status]").scrollIntoView({ block: "nearest" });
  }
  function writing(c) {
    const state = record(c.id);
    return `<section class="writing"><h2>Dein Urteil</h2><label for="reason">${escapeText(c.task)}</label>
   <textarea maxlength="1800" rows="4" id="reason" oninput="field.edit('reason',this.value);this.nextElementSibling.textContent=field.count(this.value);field.unlock(this)">${escapeText(state.reason || "")}</textarea>
   <small>${count(state.reason || "")}</small>
   <button type="button" class="compareCase" ${state.reason?.trim() ? "" : "disabled"} onclick="field.review(this)">Mit Beispielantwort vergleichen</button><div class="model" ${state.review && state.reason?.trim() ? "" : "hidden"}><p>${escapeText(c.model)}</p>
   <strong>Selbstprüfung</strong>${c.criteria.map((line, i) => `<label><input type="checkbox" ${state.checked[i] ? "checked" : ""} onchange="field.check(${i},this.checked)"> ${escapeText(line)}</label>`).join("")}</div></section>`;
  }
  function unlock(input) {
    const section = input.closest(".writing");
    section.querySelector(".compareCase").disabled = !input.value.trim();
    section.querySelector(".model").hidden = true;
    edit("review", false);
    for (const box of section.querySelectorAll("input")) box.checked = false;
    edit("checked", []);
  }
  function review(button) {
    if (!record(destination).reason?.trim()) return;
    edit("review", true);
    button.nextElementSibling.hidden = false;
    button.nextElementSibling.scrollIntoView({ block: "nearest" });
  }
  function count(text) {
    if (destination !== "ch01-x01") return "Persönliche Antwort · ohne automatische Bewertung";
    const n = text.trim() ? text.trim().split(/\s+/).length : 0;
    return n + " von 12 Wörtern" + (n > 12 ? " · Die Zeile ist zu lang." : "");
  }
  function check(i, on) {
    record(destination).checked[i] = on;
    store();
  }
  function navigation(u) {
    const extra = units.find((e) => e.path === "Extra " + u.id);
    const side = u.path.startsWith("Extra");
    const next = side ? unitById.get(u.path.slice(6)) : route[route.indexOf(u) + 1];
    const button = (to, name) => `<button onclick="travel('${to.id}')">${name} · ${to.place} →</button>`;
    return `<nav class="caseLinks">${extra ? button(extra, "Nebenquest") : ""}${next && available(next) ? button(next, side ? "Zurück" : "Weiter") : oracle.link()}<button onclick="openView('places')">Lernatlas</button></nav>`;
  }
  function mark(button) {
    const state = record(destination);
    edit("read", !state.read);
    button.textContent = markLabel(state);
  }
  const markLabel = (s) => (s.read ? "Gelesen ✓ · zurücknehmen" : "Als gelesen markieren");
  function scene() {
    const c = cases[destination],
      u = unitById.get(c.id),
      r = chapterOf(u);
    const siblings = units.filter((x) => x.id.startsWith(r.id + "-l"));
    const type = u.path.startsWith("Extra")
      ? "Nebenquest"
      : (u.path === "Transfer" ? "Transfer" : "Lektion") +
        " " +
        (siblings.indexOf(u) + 1) +
        " / " +
        siblings.length;
    const paragraph = (p) => `<p>${escapeText(p)}</p>`;
    const refs = c.sources
      .map(
        (s) =>
          `<li><a href="${encodeURI(s.url)}" target="_blank" rel="noopener noreferrer">${escapeText(s.label)} ↗</a></li>`,
      )
      .join("");
    const story = c.paragraphs.map(paragraph);
    return `<div class="stage field"><aside><div class="location"><small>Akt I · ${r.name}</small><strong>${u.place}</strong><button onclick="openView('places')">Atlas öffnen</button></div></aside>
    <article class="scrollcase"><div class="kicker">${type} · ${u.id}</div><h1>${u.title}</h1>
    <div class="copy"><details class="references"><summary>Quellen und Stand</summary><p>Fassung 1 · Agentenreview · Keine unabhängige Fachfreigabe. Die Szene ist fiktiv.</p><ul>${refs}</ul></details>
    <p class="lead">${escapeText(c.lead)}</p>
    ${u.path === "Transfer" ? "" : story.shift()}${figure(c)}
    ${u.path === "Transfer" ? writing(c) : ""}${story.join("")}
    <section class="decision">${question(c)}</section>
    ${u.path === "Transfer" ? "" : writing(c)}
    <button data-mark-case onclick="field.mark(this)">${markLabel(record(c.id))}</button>
    ${noteForm("Meine Notiz · " + u.place)}${navigation(u)}</div></article></div>`;
  }
  function replay(id) {
    const c = cases[id],
      v = c.visual;
    const context = v.cards
      ? v.cards.map((b) => b.label + ": " + b.text).join(" · ")
      : v.labels.map((label, i) => label + ": " + v.values[i] + " " + v.unit).join(" · ");
    let brief = v.cards ? context : [v.title, context, v.note].join(" · ");
    if (["ch04-l01", "ch04-l02", "ch04-l04", "ch04-l06"].includes(id)) brief = "";
    if (id === "ch05-l01") brief = c.paragraphs[0] + " " + brief;
    if (id === "ch05-l05") brief = c.paragraphs[0];
    return {
      ...c,
      prompt: escapeText(c.lead + " " + brief + " " + c.prompt),
      options: c.options.map(escapeText),
      feedback: c.feedback.map(escapeText),
    };
  }
  function directory() {
    return ["ch01", "ch04", "ch05", "ch06"]
      .map((id, i) => {
        const rows = units.filter((u) => u.id.startsWith(id + "-"));
        const solved = rows.filter((u) => questXP.quest(u).completed).length;
        return `<details class="district" ${i === 0 ? "open" : ""}><summary>${chapterName(rows[0].id)} <small>${solved} mit Erfolg · ${rows.length} Orte</small></summary>
     ${rows.map((u, j) => `<button class="ready" onclick="travel('${u.id}')"><b>${questXP.quest(u).completed ? "✓" : u.path.startsWith("Extra") ? "✦" : j + 1}</b><span><small>${u.place} <span data-status="${u.id}">${window.progressLabel(u.id)}</span></small>${u.title}</span></button>`).join("")}</details>`;
      })
      .join("");
  }
  return {
    scene,
    relative,
    zones,
    tile,
    review,
    unlock,
    edit,
    pick,
    check,
    measure,
    count,
    mark,
    status,
    directory,
    replay,
  };
})();

function armModel(mystery) {
  return `<div class="arm" data-mystery="${mystery}"><svg viewBox="0 0 310 300" role="img" aria-label="Rechte Seite, Handweg als Kreisbogen"></svg>
 <output></output><label><span class="motionName">Handweg</span> <input type="range" min="30" max="90" value="30" oninput="drawArm()"></label>
 <button onclick="drawArm('play')">Abspielen</button><button onclick="drawArm('reset')">Ausgangslage</button>
 ${mystery ? '<label><input type="checkbox" onchange="drawArm()"> Modellarm zeigen</label>' : '<label>Lastpunkt <select onchange="drawArm()"><option value="30">A · 30 cm</option><option value="15">B · 15 cm</option></select></label>'}</div>`;
}

function drawArm(action) {
  const root = main.querySelector(".arm");
  if (!root) return;
  const slider = root.querySelector("input[type=range]"),
    button = root.querySelector("button");
  clearInterval(root.timer);
  const play = action === "play" && button.textContent !== "Pause";
  button.textContent = play ? "Pause" : "Abspielen";
  if (action === "reset" || (play && +slider.value === 90)) slider.value = 30;
  function draw() {
    if (!root.isConnected) {
      clearInterval(root.timer);
      return;
    }
    const angle = +slider.value,
      radians = (angle * Math.PI) / 180,
      sin = Math.sin(radians),
      cos = Math.cos(radians);
    const mystery = root.dataset.mystery === "true",
      hidden = mystery && !root.querySelector("[type=checkbox]").checked;
    const r = Number(root.querySelector("select")?.value || 30),
      x = 70 + r * 4 * sin,
      y = 112 + r * 4 * cos,
      hx = 70 + 140 * sin,
      hy = 112 + 140 * cos;
    root.querySelector("svg").innerHTML =
      `<path d="M140 233.24 A140 140 0 0 0 210 112" fill="none" stroke="#99652a" stroke-dasharray="4 4"/>
   ${
     hidden
       ? ""
       : `<path d="M70 18 V112 L${hx} ${hy}" fill="none" stroke="#205854" stroke-width="15" stroke-linecap="round"/>
   <circle cx="70" cy="112" r="7" fill="#ffda87"/><text x="8" y="98">Gelenk</text>`
   }
   <circle cx="${hx}" cy="${hy}" r="9" fill="#b06221"/><text x="${hx + 14}" y="${hy + 4}">Hand</text>
   ${
     mystery
       ? ""
       : `<path d="M70 118 V270 H${x} V${y}" fill="none" stroke="#926b30" stroke-dasharray="4 3"/>
    <path d="M${x} ${y}v47m-6 -8l6 8 6 -8" fill="none" stroke="#a83720" stroke-width="3"/><circle cx="${x}" cy="${y}" r="6" fill="#a83720"/>
    <text x="${x + 10}" y="${y + 40}">Gewichtskraft</text><text x="70" y="289">Hebelarm</text>`
   }`;
    root.querySelector(".motionName").textContent = hidden ? "Handweg" : "Beugung";
    const position = angle === 30 ? "Anfang" : angle === 90 ? "Ende" : "unterwegs";
    slider.setAttribute("aria-valuetext", hidden ? position : angle + " Grad");
    root.querySelector("output").textContent = hidden
      ? "Handweg · " + position
      : angle +
        "° · " +
        (angle === 30 ? "Ausgangslage" : angle === 90 ? "Endlage" : "Beugung") +
        (mystery
          ? ""
          : " · Hebelarm " + (r * sin).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + " cm");
  }
  draw();
  if (play)
    root.timer = setInterval(() => {
      slider.stepUp();
      draw();
      if (+slider.value >= 90) {
        clearInterval(root.timer);
        button.textContent = "Abspielen";
      }
    }, 50);
}
