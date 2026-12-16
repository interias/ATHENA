# ATHENA

ATHENA ist ein persönliches, deutschsprachiges Lernstudio für Sportwissenschaft,
Krafttraining, Ausdauer und Ernährung. Dieses Glossar vereinheitlicht die Begriffe
für Lerninhalte, Gestaltung und Prüfung.

## Sprache

**Design Lab (D0)**: Explorationsumgebung vor der Produktimplementierung, in der dieselben Lerninhalte in unterschiedlichen Gestaltungen ausprobiert werden.
_Vermeiden_: Produktplattform, M0 als Bezeichnung für das Labor.

**Pilotlektion**: „Gleiche Aufgabe, andere Reaktion“, die erste von 27 verfügbaren
Produktlektionen und die gemeinsame Textgrundlage der Designentwürfe.

**Asteria** bezeichnet die Spielwelt der Produkt-App. Die Bibliothek öffnet
alle 27 Lektionen und vier Nebenquests aus Akt I. Die ersten drei Lektionen
haben zusätzlich eine eigene Lesefassung mit gemeinsamen Versuchen und
Lesemarkierungen. Die weiteren Fälle speichern ihren Stand im Spielstand.
Figur, Talente, Notizen und Erkundung gehören zum lokalen SQLite-Spielstand.

**Prototyp**: eigenständiger, vorläufiger Entwurf. Die Offline-Datei speichert
erkundete Regionen lokal im Browser. Notizen und Antworten bleiben in der
offenen HTML-Datei. Der Produktlernstand ist davon unabhängig.

**Kanonischer Lerntext**: Maßgebliche Originalfassung einer Lektion mit ihren Quellenmarkern; kanonisch bedeutet nicht fachlich freigegeben.
_Vermeiden_: geprüfter Lehrtext als Synonym für kanonisch.

## Begriffe der früheren Designerkundung

**Schreibprobe**: Separater redaktioneller Entwurf derselben abgegrenzten Passage mit nachvollziehbarem Bezug zum kanonischen Lerntext.
_Vermeiden_: Ersatzlektion, automatische Umschreibung.

**Schreibstimme**: Sprachliche und erzählerische Gestaltung, unabhängig von der visuellen Gestaltung.
_Vermeiden_: Stil ohne Angabe, ob Sprache oder Gestaltung gemeint ist.

**Visueller Stil**: Zusammenhängende Gestaltung von Typografie, Oberflächen, Kapitelkopf, Merksätzen und Grafikrahmung.
_Vermeiden_: Farbpalette als Synonym für einen vollständigen Stil.

**Leseform**: Anordnung als durchgängiger Reader oder als Workbook mit hervorgehobenen Arbeits- und Reflexionsbereichen.

**Bildpräsentation**: Einbettung der Fachvisualisierungen in die Lektion: reduziert, integriert oder visuell geführt.

**Atmosphärenbild**: Dekorative Szene zur räumlichen und emotionalen Wirkung; keine fachliche Erklärung oder historische Rekonstruktion.
_Vermeiden_: Fachvisualisierung als Bezeichnung für eine dekorative Szene.

**Fachvisualisierung**: Beschriftete Darstellung mit einer konkreten fachlichen Erklärungsaufgabe und nachvollziehbarem Quellenbezug.

**Mythologieanteil**: Stärke dekorativer mythologischer Motive; unabhängig von römischer Architektur und Farbgestaltung.

**Anatomiegrundlage**: Gemeinsame, versionierte Geometrie mit Beschriftungszielen, aus der anatomische Stilvarianten entstehen; ihre Konsistenz ist keine Fachfreigabe.

**Stilarchiv**: Sammlung früherer generierter Schulterentwürfe zur Betrachtung gestalterischer Wirkung, ohne Lehrfreigabe.

**Designbewertung**: Persönliche Einschätzung einer konkreten Variante mit Favorit, Bewertungen und Notizen.
_Vermeiden_: Lernerfolgsnachweis, Wirksamkeitsmessung.

## Produkt und Prüfung

**Pilotfeedback**: Versionsgebundene persönliche Bewertung der fertigen
M0-Lektion anhand der fünf Kriterien aus der Pilot-Auswertung und zweier optionaler
Freitexte. _Vermeiden_: Wissensmessung, Fachfreigabe oder D0-Designbewertung.

**Pilotabnahme**: Stefans persönliche Entscheidung nach Nutzung des vollständigen
M0-Pfads. Bestandene Softwaretests bereiten sie vor, ersetzen sie aber nicht.

**Agentenreview**: Dokumentierte quellenbezogene Prüfung durch einen vom Ersteller getrennten Reviewer-Agenten mit Korrekturschleife; Qualitätsschranke für neue private Entwürfe.
_Vermeiden_: unabhängige menschliche Fachfreigabe, `expert_reviewed` als Ergebnis eines Agentenreviews.

**Redaktionelle Freigabe (`editorial_approved`)**: Annahme eines Inhalts nach redaktionellen Kriterien, ohne eine unabhängige Fachprüfung zu behaupten.

**Unabhängige Fachprüfung (`expert_reviewed`)**: Dokumentierte Prüfung der konkreten Fassung durch eine entsprechend qualifizierte, unabhängige Person.
_Vermeiden_: Quellenbezug, Sichtprüfung oder bestandener Softwaretest als Synonym.
