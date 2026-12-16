# Asteria erweitern

Die [Produktfassung](../apps/web/public/asteria/) nutzt denselben Atlas und die
Motive des Entwurfs. Ihr [Spielstand](betrieb.md#spielstand) liegt in SQLite.
Die folgenden Angaben zum Browserspeicher beziehen sich auf den Prototyp.

Die [Offline-Datei](../prototypen/asteria-prototyp.html) enthält im JSON-Element
`atlas-data` einen Stand des Lernatlas vom 16.12.2026. `source` ist der SHA-256
der verwendeten Datei `docs/plans/lernatlas.md` aus dem parallelen Lehrplanstand.
Der Prototyp liest beim Öffnen keine externen Dateien.

## Plan und Status

`acts` enthält die vier Aktnamen. `regions` ordnet die Kapitel den Akten zu.
`units` enthält 81 Einheiten und 12 Extras in Dokumentreihenfolge. Für den
Hauptweg die Extras überspringen, für einen Nebenweg das Ziel hinter `Extra`
als Abzweig und Rückkehr verwenden. `cross` bezeichnet einen gerichteten
Querverweis. IDs auch bei neuer Reihenfolge beibehalten. Nur `verfügbar`
öffnet eine Lektion. Aktuell sind das `ch01-l01`, `ch01-l02` und `ch01-l05`.
Die fünf Spielszenen der ersten Lektion teilen sich deren ID.

## Kartengeometrie

Die Grundfläche misst 2400 × 1500 Welteinheiten. Der Ursprung liegt links
oben, x steigt nach Osten, y nach Süden. Alle Stufen nutzen dieselben
Koordinaten. Der Leuchtturm steht bei (178, 613). Das Hafenbild liegt auf
(120, 416,67) mit Breite 400 und Höhe 266,66. Weiche Randmasken verbinden
es mit der Übersicht. Beschriftungen liegen in einer eigenen Ebene.

Jede Region reserviert vier offene Anschlüsse in `ports`. Beispiel für
die westliche Fährlinie des Hafenviertels

```json
{"id":"ch01-W","x":145,"y":550,"direction":"W","kind":"Fähre","target":null}
```

1. Einen freien Anschluss nach Lage, Gelände und Typ auswählen. `null`
   kennzeichnet eine Reserve. Die Reserven sind keine fertigen Verkehrswege.
2. Im neuen Segment einen passenden Gegenanschluss anlegen. Die Richtung
   zeigt jeweils aus der Region heraus. Den ersten Abschnitt in dieser
   Richtung fortsetzen und den gegenüberliegenden tangential erreichen.
   Die beiden Anschluss-IDs wechselseitig in `target` eintragen.
3. Den Verbindungsweg als eigene SVG-Ebene hinzufügen. Land, Wasser und
   Schatten überlappen lassen und die Detailränder weich ausblenden.
   Vorhandene Regionen und Landmarken bleiben an ihren Koordinaten.
4. Beim Erweitern über den bisherigen Rand die Kameragrenzen und die
   Weltübersicht anpassen. Bei der betroffenen Zoomstufe kurz prüfen,
   dass Beschriftung, Motiv und Trefffläche zusammenbleiben.

## Erkundung

Nur besuchte Regions-IDs landen unter `athena.asteria.explored.v1` im
lokalen Browserspeicher. Ein anderes Profil oder ein anderer Dateipfad
kann eine eigene Erkundung beginnen. Ohne Speicher bleibt der Nebelstatus
für die offene Sitzung erhalten. Der Lernstand der Produkt-App bleibt getrennt.

## Wege und Spielstand

Die Kurven in `harborStreets` folgen den Straßen im Hafen in Weltkoordinaten.
Beim Zoomen gilt für Bild und Wege dieselbe Transformation. Querverweise sind
über die Ortsauswahl erreichbar. Neue Wege erst mit der jeweiligen Illustration
zeichnen. Die Kapitelreihenfolge allein beschreibt keine Straße.

Flaggen kennzeichnen Hauptquests, Sterne Nebenquests. Ein grüner Haken zeigt,
dass alle XP-Aufgaben am Ort gelöst sind. Die Schulterprobe ist ein zusätzliches
Modell außerhalb der 93 Lehrplanorte. Pro richtiger Lösung einer neuen
Aufgaben-ID gibt es zehn XP. Dieselbe Aufgabe in der Wochenquest zählt nur einmal.
Freitext und Notizen werden nicht bewertet.

`athena.asteria.quest-xp.v1` speichert gelöste IDs und
`athena.asteria.character.v1` den gewählten Namen und das Aussehen lokal.
Ohne Browserspeicher gilt der Stand nur für die Sitzung. Talente, Notizen
und Antworten bleiben auch mit Speicher auf die Sitzung beschränkt.

## Üben und Belohnungen

Die Palästra bietet Lernkarten für gelöste Ortsaufgaben. Das Kolosseum
speichert unter `athena.asteria.arena.v1` die Anzahl erfolgreicher Versuche
je Prüfung. Nur ein neuer, vollständig richtig beendeter Versuch zählt.
Die Mini-Prüfung gibt 20 XP, die Sammelprüfung 100 XP. Jeder weitere Sieg
bringt ein Viertel. Erste Siege geben zusätzlich 15 bzw. 40 Gold.

Beim Öffnen der Tagesquest wählt der Prototyp zufällig einen gelösten Fall.
`athena.asteria.days.v1` enthält je lokalem Kalendertag Aufgaben-ID und
Erfolg. Auslassen hat keine Folgen. Pro gelöster Tagesquest gibt es 5 Gold,
für die ersten sechs Erfolge je einen Gegenstand. Jede einmalig gelöste
Ortsaufgabe gibt 10 Gold und ein Erinnerungsstück.

Gold und Besitz ergeben sich aus diesen Erfolgen. Buch und Wanderstab
gehören zur Startausstattung. Nur die Belegung der elf Plätze landet unter
`athena.asteria.gear.v1`. Das Spiel verändert keine Produktdaten.

## Lernenergie und Spielleiste

Auf der Karte öffnen die drei rechten Plätze der unteren Spielleiste
Beutel, Figur und Tagesquest. Ein Klick auf das Porträt zeigt ebenfalls
die Figur und erklärt die Energie. Der reine Spielwert startet bei 100.
Der erste Erfolg pro Ortsaufgabe, jede bestandene Prüfung und die gelöste
Tagesquest verbrauchen jeweils 10. Fehler, erneutes Aufrufen einer Lösung
und das Üben mit Karten kosten nichts. Bei null bleibt alles spielbar.

Alle fünf Minuten regenerieren 10 Punkte bis zum Höchstwert. Der Browser
speichert Wert und Zeitanker in `athena.asteria.energy.v1` und berücksichtigt
die seitdem verstrichene lokale Zeit auch nach dem Schließen. Bisherige
Spielstände behalten ihre Schlüssel und starten ohne rückwirkende Kosten.
