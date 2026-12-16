# D0 – Prüfbericht

Stand: 05.09.2026. Aktueller Lauf nach Dokumentationskonsolidierung unter Windows
mit Node 22.23.1 und lokalem Chrome. Keine fachliche Freigabe.

## Erneute Prüfung vor GitHub-Bereitstellung

Am 05.09.2026 erneut ausgeführt: Typecheck, Lint und Produktionsbuild erfolgreich,
alle 10 Inhaltstests und alle 19 Browsertests bestanden (22,5 s). Der Browserlauf
verwendete den vorhandenen lokalen Devserver auf 127.0.0.1:3100 und Chrome.
Ein separater Agent prüfte Konfiguration, Lockfile und Assetbestand auf
Veröffentlichungshindernisse; keine gefunden. Dies war keine fachliche Prüfung.
Die folgenden Angaben zur Dokumentationskonsolidierung beschreiben den früheren
Lauf; insbesondere der dortige 63-Dateien-Vergleich wurde nicht erneut ausgeführt.

## Tatsächlich ausgeführt

| Prüfung | Ergebnis |
|---|---|
| Typecheck, Lint, Produktionsbuild | Erfolgreich |
| `npm test` | 10 Tests bestanden |
| `npm run test:browser` | 19 Tests bestanden, 22,7 s |
| Lokale Markdown-Dateiverweise | Keine fehlenden Zieldateien |
| SHA-256-Vergleich gegen Bestand vor Bereinigung | 63 Inhalts-, Quellen-, Vorlagen-, Asset- und Codedateien unverändert |
| Separates Dokumentationsreview | Anforderungen, Statusgrenzen und Verweise geprüft; Befunde eingearbeitet |

Start- und Testbefehle stehen im [Laborhandbuch](README.md). Die Browsertests
liefen gegen den vorhandenen lokalen Devserver auf 127.0.0.1:3100.

## Abgedecktes Verhalten

- Vollständige Originallektion und Quellen S05/S06; sichere Markdown-Verarbeitung,
  Originalhash und Herkunft der vier getrennten Schreibproben.
- Zehn Presets, Fokusmodus, Reader/Workbook, Bildpräsentation und Mythologie;
  deterministische Interaktion und Aufgaben, Antwort vor Lösung, Reset und Tastatur.
- Unabhängige A/B-Ansichten, erhaltene Antworten beim Stilwechsel, URL und Reload;
  persönliche Bewertungen, echte JSON-/Markdown-Downloads und gezielter Reset.
- Speicherfehler, 390-px-Ansichten, reduzierte Bewegung und simuliertes CSS-Zoom 2;
  Texttoken-Kontrast in den zehn Presets. Keine horizontale Überbreite im Testpfad.
- Alle 15 lokalen PNGs, Filter, Favoriten, römische Vergleichspaare, Bildausschnitte;
  Herkunft, PNG-Abmessungen und SHA-256 stimmen mit dem Manifest überein.
- Gemeinsame Anatomiepfade in drei Darstellungen, Nummern/Legenden, URL-Erhalt;
  Versionsbindung und echter Prüfpaket-Export mit zwei SVG-Fassungen und Hashes.
- Keine externen Requests oder JavaScript-Seitenfehler in den überwachten
  Lern- und Bildlaborpfaden.

Desktop- und Mobilaufnahmen wurden während der ursprünglichen Implementierung
visuell betrachtet. Der aktuelle Browserlauf reproduziert die vorgesehenen
Screenshots; eine neue manuelle Sichtprüfung war für die unveränderte UI nicht nötig.

## Dokumentationsbereinigung

[CONTEXT](../CONTEXT.md) definiert Begriffe, die [Spezifikation](../docs/specs/d0-design-lab.md)
enthält Ziel und Abnahme, drei ADRs halten grundlegende Abwägungen fest.
Die übertragenen Doppelablagen `PLAN.md` und `DECISIONS.md` sind entfernt.
README und Agenteneinstiege sind aktualisiert; historische Startaufträge und
Produktbacklog bleiben als solche gekennzeichnet erhalten. Keine Appänderung.

Auf Empfehlung des Reviewers wurden Pflichtvisuals, Schutz verdeckter Antworten,
Selbstbewertung und direkte ADR-Verweise ergänzt. Überholte
Aussagen zur noch offenen Stilwahl sind durch den aktuellen Ziel-/Ist-Stand ersetzt.

## Erhalt der Inhaltsbasis am 6. September 2026

Das Labor liest jetzt den bytegleichen Inhaltsstand aus
`content/baseline-0.1.0/`, während die Produktlektion separat überarbeitet wird.
Alle zehn Inhaltstests, Typecheck und Lint bestanden. Die Schreibproben behalten
ihre Texte und Quellenhashes; nur der explizite Herkunftspfad wurde angepasst.
Für diese reine Pfadumstellung wurde kein neuer Browserlauf ausgeführt.

## Grenzen und ausstehende Arbeit

- Die gewählte lebhafte Marmorbibliothek ist spezifiziert; ihre vollständige
  Zusammenführung und humorvoll-geschichtenerzählende Schreibprobe sind noch offen.
- Anatomische Konturen, Proportionen und Projektion sind nicht unabhängig fachlich
  abgenommen. Agentenreview und Softwaretests ersetzen das nicht.
  [Konkrete Prüfgrundlage](ANATOMY_REVIEW.md).
- Keine Lernwirksamkeitsmessung, vollständige WCAG-Prüfung oder manuelle
  Screenreaderprüfung. Kontrastprüfung umfasst Texttokens, nicht jede Pixelkombination.
- Kein Firefox, Safari oder echtes Mobilgerät; CSS-Zoom ist kein natives Zoommenü.
  `npm start` und ein Portkonflikt wurden nicht als eigene Bedienstrecken geprüft.
- M0 ist inzwischen getrennt vom Labor implementiert; sein Prüfstand steht im
  [M0-Abnahmebericht](../docs/reviews/m0-07-pilot-feedback.md). Die obigen
  D0-Browserergebnisse prüfen diese Produktstrecke nicht mit.

## Vergleich dreier Wegwerfprototypen · 16.12.2026

[Magazin, Lernatlas und Workshop](../prototypen/athena-prototyp.html) vergleichen
Bildstrecke, räumliche Navigation und Arbeitsfläche mit derselben Pilotlektion
0.2.0. Offen bleibt, welche Form beim Lesen und Bearbeiten am besten hilft.
Die Datei lässt sich lokal öffnen. Der Parameter `design` akzeptiert `mag`,
`atlas` und `work`. Die Leiste wechselt im gleichen Lernschritt.

Die Momentaufnahme enthält Text, Interaktion und Aufgaben aus `content/ch01`
sowie S05/S06 aus dem Quellenregister. Bilder sind komprimierte Kopien von
`scene-forum-night.png`, `scene-palaestra.png` aus dem Labor und den drei
L1-Illustrationen aus `apps/web/public/images/lessons`.

Playwright mit Chromium bei 1440 × 900, 390 × 844 und 320 × 844 prüfte alle
drei Wege von der Titelseite bis zum Fazit, die drei Antwortpfade beider
Auswahlen, den Vergleich mit der Musterlösung, Selbstprüfung und Wechsel mit
eingegebenem Text. Nach Korrektur der Antwortzuordnung bestanden alle neun
Durchläufe. Das getrennte Agentenreview prüfte Quellenbezug und Darstellung.
Die Nachprüfung bestätigte sichtbare Stationsnamen auf Mobilgeräten, den Link
zum Laufvergleich und den Erhalt der Antworten beim Klick aufs Logo.
Keine Geräteprüfung, Fachfreigabe oder Entscheidung für eine Produktgestaltung.

## Asteria · 16.12.2026

[Die Bucht von Asteria](../prototypen/asteria-prototyp.html) erprobt, ob eine
freie Stadtkarte Magazinlektüre und Anwendung verbinden kann. Fünf Orte teilen
die Pilotlektion 0.2.0 mit S05/S06. Die fiktive Rahmenhandlung bleibt im
Prototyp. Zwei Fälle wechseln bei simuliertem Wochenwechsel. Kein Server und
keine dauerhafte Speicherung.

Zwei getrennte Ersteller-Agenten nutzten das integrierte Bildwerkzeug.
Die HTML-Datei enthält WebP-Kopien dieser fiktiven Illustrationen.
SHA-256 der PNG-Ausgaben und Kurzfassung der Bildaufträge

- Karte · `290d33a38d0957fd6e3a01d33c5f8e5a1b93ecf736a9435bb3f4151bba3885c4`.
  Antike Küstenstadt aus der Vogelperspektive mit fünf durch Wege verbundenen
  Orten, Zypressen und türkisfarbenem Meer, keine Beschriftung.
- Myra · `7f3fb888ecea9d5a615f2621de9b3ec55381b724d47aa174b7b8d347fbb2376d`.
  Erwachsene Botin mit Wachstafeln und rotem Mantel, Gouache auf Creme.

Chromium bei 1440, 390 und 320 Pixeln. Geprüft wurden Ortswahl und Rückkehr,
Anwendung, Talenthilfen, Wochenwechsel, Logbuch und Quellen. Separates
Agentenreview von Erzählung, Bildern und Bedienung. Nachprüfung bestätigte
konsistente Szene auf der Tribüne, lesbare Ortsliste, vollständiges Gesicht,
passende Rückmeldung im Logbuch und freie Auswahl beim Laufvergleich.
Die korrigierte Übernahme einer abweichenden Antwort wurde kurz nachgespielt.
Keine Fachfreigabe oder Prüfung auf einem echten Telefon.

Die überarbeitete Spielansicht nutzt die Karte bildschirmfüllend. Kurzcheck
bei 1440 und 390 Pixeln mit Hafen, Kartenrückkehr, Vergleichstabelle auf der
Laufbahn und Escape zum aktiven Ort. Die separate Sichtprüfung der aktualisierten
Karte und Hafenansicht ergab keine verdeckten Bedienelemente.

### Innenansichten · 16.12.2026

Asteria bettet zusätzlich vorhandene Motive aus `Design/public/images` ein.
`scene-forum-night.png` hinterlegt das Sternbild, `scene-marble.png` das
Archiv und das Journal. Keine neue Bildgenerierung. Chromium-Kurzcheck
bei 1440 und 390 Pixeln mit Hafen, Quellenwechsel, Talentwahl, Laufvergleich,
Rückkehr zur Laufbahn, Logbuch, Wochenwechsel und Wegweiser.
Das getrennte Agentenreview empfahl einen größeren Wochenhinweis und den
Menünamen „Talente“ am Sternbild. Die Sichtprüfung bestätigte beide Korrekturen.

### Weltkarte und visuelle Proben · 16.12.2026

Die Karte übernimmt 93 Orts-IDs und Querverweise aus dem parallelen
Lehrplanstand. Chromium bei 1440 und 390 Pixeln mit Kartenreise, Erkundung
nach Neuladen, Direktreise und Messgrößenwahl. Die weiteren zwei Lektionen
öffneten im Desktop-Atlas. Die Modellprobe zeigt eine isolierte Drehung der
Schulterblattgeometrie 0.1.0 beim Armheben. Regler, Wiedergabe, Pause,
Standbild bei Bewegungsreduktion und Richtungsfrage wurden kurz geprüft.

Verwendet wurden die vorhandenen Illustrationen `l2-target-metric-v2.webp`
und `l3-progression-v2.webp`. Die neuen SVG-Entwürfe entstanden im Code.
Separates Agentenreview der Kartenzuordnung, Laufkarten, Bildvergleiche und
Schulterbewegung anhand der in der Probe genannten Quellen. Die Nachprüfung
bestätigte den korrigierten Distanzhinweis, den Kontrast des aktiven Schalters
und die sichtbaren Bezugspunkte in der mobilen Schulteransicht. Die Rotation
ist ein didaktischer Ausschnitt mit frei gewähltem Drehpunkt. Keine fachliche
Freigabe einer vollständigen Übungsbewegung.

### Asteria · Spielanzeigen und Talentbäume · 16.12.2026

Chromium bei 1440 und 390 Pixeln. Bewegung und Zeitlupe aktiviert, die
Schulterprobe mit Zeitlupe geöffnet und beide Punkte durch Abwahl des
Vorgängers zurückerhalten. Gegenprobe über die Leiste, Lichtwechsel und
Stummschaltung im simulierten Sprachchat ausprobiert. Das getrennte
Agentenreview bestätigte nach der Korrektur die übereinstimmenden Symbole
in Leiste und Baum sowie die freie Überschrift in der mobilen Ansicht.

### Asteria · Laufbahn und Questabschlüsse · 16.12.2026

Beim Wechsel von Vergleichen zu Beobachten sprang die Hilfe in Chromium
um 218 px bei 1440 px Breite und 450 px bei 390 px. Nach dem Umbau blieb
die Oberkante bei 342 bzw. 425 px, der Fokus auf dem betätigten Schalter.
Auch Achse und Aufdeckknopf behielten beim Umschalten ihre Position.

Desktop mit leerem Profil, Hauptquest an der Laufbahn von 0 auf 20 XP,
Nebenquest Schulterprobe auf 30 XP. Flagge und Stern wechselten zu Haken.
Nach Neuladen und erneutem Lösen beider Quests weiterhin 30 XP, keine erneute
Gewinnmeldung. Die Figur behielt ihren Namen. Separater mobiler Forumfall
mit korrekter Antwort und sichtbaren +10 XP.

Getrenntes Agentenreview der Hafenwege, Symbole, Spielfigur und Talenthilfe.
Die Nachsicht bestätigte sichtbare Auswahlfarben und freie Marker im mobilen
Ausschnitt. Randmarker erscheinen beim Verschieben in den freien Kartenbereich.

### Asteria · Palästra und Kolosseum · 16.12.2026

Chromium mit 1440 und 390 px, leerer Stapel und Testkarten, Auswahl,
Umdrehen und Blättern. Desktop mit 20 und 5 XP in der Mini-Prüfung,
100 und nach Neuladen 25 XP in der Sammelprüfung. Endstand 150 XP.
Ein zusätzlicher Aufruf des Abschlusses erhöhte ihn nicht.
Das getrennte Agentenreview bestätigte im zweiten Durchgang beide
Laufreaktionen im Feedback, Auswahl vor Kartenlösung und Modellendstellung
auf der Schulterkarte. Keine Lizenzprüfung oder Kapitelanerkennung.

### Asteria · Tagesquest und Beutel · 16.12.2026

Chromium mit 1440 und 390 px, lokale Testdaten. Die Tagesfrage blieb nach
Neuladen gleich, auch bei vier möglichen Fällen. Nach einer Ortsaufgabe
und der Tageslösung blieben 15 Gold und vier Stücke nach Neuladen erhalten.
Elf Plätze, Wechsel vom Buch zum Stab, gespeicherte Hand und Ablegen der
Krone geprüft. Die Inventarvorschau enthält zusätzlich simulierte Siege
beider Prüfungen. Getrenntes Agentenreview der eigenen SVG-Gegenstände,
der Markierungen und der Tagesansicht. Mobiles Demosymbol verkleinert.

### Asteria · Illustrationen und Lernenergie · 16.12.2026

Auf Nutzerauftrag mit dem eingebauten Bildwerkzeug erzeugt. Ein transparenter
Bogen lieferte Ausrüstung, Beutel und Sonnenmedaillon, ein zweiter die drei
Büsten. Separate Neugenerierung für geschlossene Reisestiefel. Die Offline-Datei
enthält die Motive als WebP, die Porträts nutzen wählbare Farbflächen.
Getrenntes Agentenreview aller Gegenstände und Porträtvarianten. Nachsicht
bestätigte die neuen Stiefel ohne sichtbare Füße und Abstand der Aktmarker
bei 320 px. Inventarvorschau mit simuliertem Besitz aller 14 Gegenstände.

Chromium bei 1440, 390 und 320 px. Profil und angelegtes Buch aus Testdaten
des bisherigen Speicherformats geladen. Frisur und Farben geändert, nach
Neuladen erhalten. Handwechsel und Ablegen geprüft. Falsche Antwort und
bereits gelöste Aufgabe ließen die Energie bei 100. Neuer Erfolg senkte sie
auf 90, auch nach Neuladen. Um fünf Minuten zurückgesetzter Zeitanker ergab
wieder 100. Keine Prüfung auf physischer Hardware.
