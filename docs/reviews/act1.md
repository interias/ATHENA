# Akt I · Den Fall verstehen

## Inhalt und Agentenreview

Die drei Hafenlektionen behalten ihre bisherigen Texte, IDs und Lesefassungen.
Die [neuen Fälle](../../apps/web/public/asteria/act1/) enthalten die Texte, Daten,
Fragen, eigenen Transferaufträge und Belege in vier JSON-Dateien. Der
[Lernatlas](../plans/lernatlas.md) beschreibt die Reihenfolge. Die Quellenarbeit
und den fachlichen Diff dokumentieren [Hafen und Aquädukt](../../research/act1-harbor.md)
sowie [Kraft und Laufen](../../research/act1-stadium.md).

Zwei Autoren-Agenten schrieben die 28 Fälle. Ein separater Reviewer-Agent prüfte
Aussagen, verlinkte Quellen, Rechenwege, Verständlichkeit und Darstellung. Die
Nachprüfung umfasste insbesondere die begrenzte Aussagekraft von Muskelkater,
motorische Endplatte, Vergleichsregel an der Beinpresse, Zonengrenzen und die
Einheit des Sauerstoffverbrauchs. Den verdeckten Arm zeigt das Rätsel zunächst
ohne Benennung der Gelenkaktion. Wiederholungsfragen erhielten die jeweils
fehlenden Vergleichsdaten. Die [Bilder](act1-art.md) und die Modellgrafiken
wurden separat begutachtet. Keine unabhängige menschliche Fachprüfung.

## Orakel der Gewissheit

Das Finale kombiniert neue fiktive Daten mit den Lernzielen von ch01-l08,
ch04-l03, ch05-l01 und ch06-l05. Der Reviewer prüfte die acht Urteile,
Antwortschlüssel und Rückmeldungen. Die dritte Runde verweist nach Korrektur
auf die in S35 verwendete Messmethode. Der zweite Treffer zählt sofort als
gebrochenes Siegel. Drei Irrtümer beenden einen Versuch. Die Lernorte bleiben
offen. Der erste Sieg bringt 200 XP und 80 Gold, weitere je 50 XP.

## Produkt und Checks

Die Bibliothek und die Karte lesen dasselbe [Ortsverzeichnis](../../apps/web/public/asteria/atlas.json).
Die ursprüngliche Curriculum-API beschreibt weiterhin die drei eigenständigen
Lesefassungen und ihre Entwürfe. Die neuen Fälle speichern Lesemarkierungen,
Versuche, freie Antworten und Selbstprüfung im revisionierten SQLite-Spielstand.
Der Stand der Prüfung bleibt beim Verlassen erhalten.

Chrome mit separater Testdatenbank durchlief alle 28 neuen Orte bei 390 Pixeln,
den Wechsel zur Bibliothek, Modellsteuerung, freie Eingabe und Wiederaufnahme.
Für das Orakel wurden Niederlage, Unterbrechung, Erst- und Wiederholungssieg
geprüft. Nach den 28 richtigen Auswahlaufgaben und zwei Siegen standen 530 XP und
360 Gold im Testspielstand. Die [Tests](../../apps/web/tests/act-one.spec.ts)
verwenden für Schreibzugriffe `ATHENA_EMPTY_GAME_TEST=1` und eine eigene
`ATHENA_WEB_URL`. Den schreibenden Hafen-Test separat mit frischer Datenbank
ausführen. Keine Prüfung auf physischen Mobilgeräten.
