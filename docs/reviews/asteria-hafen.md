# Hafenviertel · 16. Dezember 2026

## Übernahme und Agentenreview

Die drei Lektionen verwenden die Darstellungen aus `prototypen/asteria-prototyp.html`
bei `409315e`. Die 28 WebP-Dateien in `apps/web/public/asteria/` stammen bytegleich
aus dieser Vorlage. Die README zeigt zwei lokale Chrome-Aufnahmen der Produkt-App
mit fiktiver Figur. Die Bildstudien aus `Design/drafts/` wurden nicht übernommen.

Ein separater Reviewer-Agent hat die drei Texte, vier Aufgaben, Lösungsschlüssel,
Rubriken und Quellenmarker mit den Originalen verglichen. Keine fachlichen
Textänderungen. Der zuvor verdeckte Absatz der ersten Lektion ist jetzt vor der
Antwort zugänglich. Nur die passende Antwort lässt sich in der Wochenquest als
Erfolg eintragen. Das Quellenregister verlinkt auf beiden Bildschirmgrößen die
Bibliothek. Die Nachprüfung einschließlich beider Screenshots ist abgeschlossen.
Das ist ein Agentenreview, keine unabhängige Fach- oder Rechteprüfung.

## Spielstand und Prüfung

Die Darstellung enthält die Fassungen 0.2.0 von `ch01-l01` und 0.3.0 von
`ch01-l02` und `ch01-l05`. Bei Änderungen an den kanonischen Dateien die
Darstellung in `game.js` und die Versionsbindung in `lessons.js` mitprüfen.
Ein späterer Abruf bezeichnet eine richtige Wiederholung einer bereits gelösten
Auswahlaufgabe an einem späteren lokalen Kalendertag. Freitext bleibt eine
Selbsteinschätzung. Spielenergie und XP haben keine fachliche Bedeutung.

Die API-Tests prüfen Speicherung, Neustart, konkurrierende Schreibversuche und
bestehende Aufgaben-IDs. Der [Browsertest](../../apps/web/tests/asteria.spec.ts)
prüft den schmalen Atlas sowie den Weg durch alle drei Lektionen, Logbuch,
Talente, Lernkarten, Tagesquest, Figur und zweimalige Mini-Prüfung mit Neuladen.
Den schreibenden Test ausschließlich gegen eine leere Testdatenbank mit
`ATHENA_EMPTY_GAME_TEST=1` und passender `ATHENA_WEB_URL` ausführen.
