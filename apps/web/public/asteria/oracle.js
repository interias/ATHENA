/* global gameStore, energy, main */
/* exported oracle */
const oracle = (() => {
  const chapters = [
    {
      seal: "Der Zeuge",
      id: "ch01-l08",
      record:
        "Daria lief am Montag. Am Dienstag stehen acht Wiederholungen in ihrem Protokoll, beim letzten Mal zehn. Last und Satzziel fehlen.",
      claim: "„Der Lauf hat sie schwächer gemacht. Ich sehe zwei verlorene Wiederholungen!“",
      rounds: [
        [
          "Welche Inschrift hält stand?",
          [
            "Diesmal sind zwei Wiederholungen weniger vermerkt.",
            "Darias Maximalkraft ist um ein Fünftel gesunken.",
            "Der Lauf hat ihre Erholung verhindert.",
          ],
          "Die Differenz ist dokumentiert. Maximalkraft, Erholung und Ursache wurden hier nicht gemessen.",
        ],
        [
          "Welche Frage prüft zuerst die Vergleichbarkeit?",
          [
            "Waren Last, Bewegungsumfang und Abbruchkriterium gleich?",
            "Wie oft läuft Daria im Jahr?",
            "Wie schnell war der letzte Kilometer am Montag?",
          ],
          "Auch eine präzise Laufzeit verrät nicht, ob die beiden Sätze dieselbe Aufgabe waren.",
        ],
      ],
    },
    {
      seal: "Der Strom",
      id: "ch04-l03",
      record:
        "Daria ergänzt den Bericht. Nach einem gleichmäßigen Lauf über sechs Kilometer spurtete sie zwölf Sekunden zum Tor.",
      claim: "„Im Spurt erlosch die aerobe Energieversorgung. Der Körper schaltete um.“",
      rounds: [
        [
          "Welche Skizze gehört in die Chronik?",
          [
            "Überlappende Beiträge zur ATP-Bereitstellung, deren Gewicht sich verschiebt.",
            "Ein einziger Schalter von aerob zu anaerob.",
            "Drei Speicher, die sich streng nacheinander leeren.",
          ],
          "Mehrere Prozesse tragen gleichzeitig bei. Ein höherer Energiebedarf kann ihre relativen Beiträge verändern.",
        ],
        [
          "Was belegen die zwölf Sekunden?",
          [
            "Die Dauer des Spurts, aber keine persönlichen Energieanteile.",
            "Ein exakt gleiches Verhältnis aller drei Beiträge.",
            "Dass nur gespeichertes ATP verbraucht wurde.",
          ],
          "Aus der Stoppuhr lassen sich für Daria keine einzelnen Stoffwechselanteile ablesen.",
        ],
      ],
    },
    {
      seal: "Die Last",
      id: "ch05-l01",
      record:
        "Sechs Wochen später. Bei gleicher Tiefe und acht Wiederholungen bewegt Daria an derselben Maschine 55 statt 50 kg. Eine Größenmessung fehlt.",
      claim: "„Zehn Prozent mehr Last. Zehn Prozent mehr Muskeln. Meine Rechnung ist makellos.“",
      rounds: [
        [
          "Wo liegt der Fehler?",
          [
            "Die Last ist um zehn Prozent gestiegen. Muskelgröße ist eine andere Messgröße.",
            "Der Lastanstieg beträgt fünf Prozent.",
            "Bei gleicher Wiederholungszahl ist die Last unverändert.",
          ],
          "Fünf Kilogramm bezogen auf fünfzig sind zehn Prozent. Das Verhältnis beschreibt die Last.",
        ],
        [
          "Welche Ergänzung prüft das behauptete Wachstum direkter?",
          [
            "Vergleichbare Aufnahmen des Zielmuskels vor und nach dem Zeitraum, etwa per Magnetresonanztomografie.",
            "Die Zahl der Trainingstage mit Muskelkater.",
            "Die Anzahl der Sätze am letzten Dienstag.",
          ],
          "Vergleichbare Bildmessungen am Zielmuskel liegen näher an der Frage nach seiner Größe. Auch sie haben Messgrenzen.",
        ],
      ],
    },
    {
      seal: "Der Wind",
      id: "ch06-l05",
      record:
        "Zwei Rennen über dieselben fünf Kilometer. Darias Uhr zeigt zuerst 30:00, später 28:30 Minuten. Im zweiten Rennen herrschte Rückenwind.",
      claim: "„Sie läuft jetzt ökonomischer. Wer schneller ankommt, verbraucht weniger Energie.“",
      rounds: [
        [
          "Was kannst du selbst nachrechnen?",
          [
            "Die mittlere Pace sank von 6:00 auf 5:42 min/km.",
            "Die mittlere Pace sank um 90 Sekunden je Kilometer.",
            "Der Energiebedarf sank um fünf Prozent.",
          ],
          "Die 90 Sekunden Zeitgewinn verteilen sich auf fünf Kilometer. Das ergibt 18 Sekunden je Kilometer.",
        ],
        [
          "Wie untersuchst du die Laufökonomie?",
          [
            "Energieaufwand bei gleicher submaximaler Geschwindigkeit unter vergleichbaren Bedingungen messen.",
            "Nur die beiden Zielzeiten vergleichen.",
            "Maximales Tempo bei beliebigem Wind vergleichen.",
          ],
          "Die Zielzeit erfasst die Wettkampfleistung. Für die Ökonomie braucht es den Aufwand bei vergleichbarer Laufaufgabe.",
        ],
      ],
    },
  ];
  const key = "athena.asteria.oracle.v1";
  const state = JSON.parse(gameStore.getItem(key) || '{"wins":0,"runs":0}');
  function save() {
    gameStore.setItem(key, JSON.stringify(state));
  }
  function start() {
    state.runs++;
    state.phase = "fight";
    state.step = 0;
    state.hearts = 3;
    state.choice = null;
    state.order = Array.from({ length: 8 }, () => Math.floor(Math.random() * 3));
    save();
    redraw();
  }
  function redraw() {
    main.innerHTML = scene();
    main.querySelector("h1").focus({ preventScroll: true });
    scrollTo(0, 0);
  }
  function choose(step, choice) {
    if (state.phase !== "fight" || state.choice != null || state.step !== step) return;
    state.choice = choice;
    if (choice !== 0) state.hearts--;
    save();
    redraw();
  }
  function next(step) {
    if (state.phase !== "fight" || state.step !== step || state.choice == null) return;
    if (!state.hearts) state.phase = "lost";
    else if (state.choice === 0 && ++state.step === 8) {
      state.phase = "won";
      state.wins++;
      energy.spend();
    }
    state.choice = null;
    save();
    redraw();
  }
  function screen() {
    if (!state.phase)
      return `<h1 tabindex="-1">Das Orakel der Gewissheit</h1>
    <p>Über dem Stadion schließt sich der Himmel. Eine Stimme aus Bronze verkündet Darias Schicksal. Myra drückt dir das Originalprotokoll in die Hand.</p>
    <p>Brich vier Siegel mit je zwei Urteilen. Ein Irrtum kostet einen von drei Mutpunkten. Du kannst dieselbe Frage erneut prüfen. Dein Spielstand bleibt beim Verlassen erhalten.</p>
    <button class="primary" onclick="oracle.start()">Dem Orakel entgegentreten →</button><p class="fine">Erster Sieg · 200 XP und 80 Gold · Wiederholung 50 XP</p>`;
    if (state.phase === "lost")
      return `<h1 tabindex="-1">Der Nebel kehrt zurück</h1><p>${Math.floor(state.step / 2)} von 4 Siegeln gebrochen. Myra hat den passenden Lernfall für dich.</p>
    <button onclick="travel('${chapters[Math.floor(state.step / 2)].id}')">Fall nachlesen</button><button onclick="oracle.start()">Neuer Versuch</button>`;
    if (state.phase === "won")
      return `<h1 tabindex="-1">Die Stimme verstummt</h1><p>Vier Siegel sind gebrochen. Myra liest die neue Überschrift vor.</p><blockquote>„Daria hebt mehr und läuft schneller. Wie sich Muskeln und Laufökonomie verändert haben, bleibt offen.“</blockquote>
    <strong>Akt I bestanden · ${state.wins === 1 ? "200 XP · 80 Gold" : "50 XP · Wiederholung"}</strong>
    <p class="fine">Siege: ${state.wins} · Spielprüfung ohne Lizenzabschluss</p><button class="primary" onclick="openView('map')">Zurück nach Asteria</button><button onclick="oracle.start()">Erneut antreten</button>`;
    const i = state.step,
      boss = chapters[Math.floor(i / 2)],
      [prompt, options, why] = boss.rounds[i % 2];
    return `<h1 tabindex="-1">${boss.seal}</h1><p>${boss.record}</p><blockquote>${boss.claim}</blockquote>
    <h2>${prompt}</h2>${
      state.choice == null
        ? [0, 1, 2]
            .map((n) => {
              const choice = (n + state.order[i]) % 3;
              return `<button onclick="oracle.choose(${i},${choice})">${options[choice]}</button>`;
            })
            .join("")
        : `<div role="status"><strong>${state.choice === 0 ? (i % 2 ? "Siegel gebrochen" : "Treffer") : "Ein Mutpunkt verloren"}</strong><p>${why}</p></div><button class="primary" onclick="oracle.next(${i})">${!state.hearts ? "Zum Ergebnis" : state.choice !== 0 ? "Noch einmal" : i === 7 ? "Urteil verkünden" : "Weiter"} →</button>`
    }
    <p class="fine"><button onclick="travel('${boss.id}')">Zum Lernfall und seinen Quellen ↗</button></p>`;
  }
  function scene() {
    const count = Math.floor(((state.step || 0) + (state.choice === 0 ? 1 : 0)) / 2);
    return `<div class="oracleStage" data-phase="${state.phase || "intro"}" data-hit="${state.choice == null ? "none" : state.choice === 0 ? "oracle" : "player"}"><aside><div class="oracleSky"></div>
      <div class="seals" aria-label="${count} von vier Siegeln gebrochen">${chapters.map((c, i) => `<span class="${i < count ? "broken" : ""}">${i < count ? "✓" : ["I", "II", "III", "IV"][i]}</span>`).join("")}</div></aside>
      <article><div class="kicker">Akt I · Bossprüfung · Fiktiver Fall</div>
      ${state.phase === "fight" ? `<div class="courage">Frage ${state.step + 1}/8 · Mut ${state.hearts}/3 <span aria-hidden="true">${"◆".repeat(state.hearts)}${"◇".repeat(3 - state.hearts)}</span></div>` : ""}
      ${screen()}</article></div>`;
  }
  return {
    scene,
    start,
    next,
    choose,
    won: () => state.wins > 0,
    xp: () => (state.wins ? 200 + 50 * (state.wins - 1) : 0),
    link: () =>
      `<button class="oracleLink" onclick="openView('oracle')"><b>♛</b><span><small>Akt I · Bossprüfung ${state.wins ? "· bestanden ✓" : state.phase === "fight" ? "· fortsetzen" : ""}</small>Das Orakel der Gewissheit</span></button>`,
  };
})();
