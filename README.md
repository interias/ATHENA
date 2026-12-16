# ATHENA

Persönliches Lernstudio für Sportwissenschaft, Krafttraining, Ausdauer und Ernährung.
Die lokale App enthält drei frei zugängliche Lektionen in Kapitel 1.

- [Gleiche Aufgabe, andere Reaktion](content/ch01/01_LOAD.md)
- [Anpassung braucht eine Zielgröße](content/ch01/02_ADAPTATION.md)
- [Progression ohne Tagesrekord](content/ch01/05_PROGRESSION.md)

Aufgaben, Lesestatus und persönliches Feedback bleiben getrennt. Für neue
Lektionen zählen [Lesefluss und fachliche Präzision](docs/05_EDITORIAL_STYLE.md).
Geschichten und andere Formen dürfen einander abwechseln. Die Lesezeit ist
eine Orientierung. Quellen und andere Abschnitte bleiben ohne Aufgabe zugänglich.

## Start

### M0-Produkt

Voraussetzung ist Docker Desktop mit Compose. Beim ersten Build werden die exakt
fixierten Images und Pakete geladen; danach benötigt der M0-Lernpfad keinen
Internetzugang und keinen API-Key.

```sh
docker compose up --build -d
```

Standardmäßig öffnest du [ATHENA auf Port 3000](http://127.0.0.1:3000).
Für einen festen anderen Port in diesem Checkout in der lokalen `.env` die Zeile
`ATHENA_WEB_PORT=43117` setzen und Compose erneut starten. Dann gilt
[Port 43117](http://127.0.0.1:43117). Eine vorhandene lokale Portüberschreibung
muss denselben Wert verwenden. Nur das Web ist auf 127.0.0.1 erreichbar.
Der eingestellte Port gilt auch für das Speichern. Status und Logs prüfen mit

```sh
docker compose ps
docker compose logs api web
```

Stoppen, ohne Lernstand zu löschen:

```sh
docker compose down
```

### Lokal aktualisieren

Nur bei beauftragter Aktualisierung im bisherigen Checkout bleiben. Zuerst
`docker compose config` auf Build-Kontext, Port und Datenvolume prüfen.
Für eine Webänderung genügt `docker compose up -d --build --no-deps web`.
Für Web und API zusammen `docker compose up -d --build` verwenden. Danach
`docker compose ps` und die Startseite prüfen. Ein vorheriges Stoppen entfällt.

Auf Stefans Rechner läuft das Projekt `athena` im Hauptcheckout. Die lokale
`compose.override.yaml` legt Port 43117 für Host und Schreibprüfung fest.
Der Web-Build nutzt dort den exportierten Stand `.scratch/athena-web-884fe37`
mit Portkorrektur. Bei einem späteren Wechsel auf einen Branch mit integrierter
Portkonfiguration zuerst `ATHENA_WEB_PORT=43117` in der lokalen `.env` setzen,
die bisherige Web-Überschreibung außerhalb der Compose-Dateisuche aufbewahren
und die aufgelöste Konfiguration prüfen. Sonst baut Compose den alten Stand.

### Lerndaten

Das benannte Volume `learning_data` bleibt dabei erhalten. Ein Backup der
SQLite-Datei wird bei gestoppter App erstellt:

```sh
docker compose stop web api
mkdir -p backups
docker compose cp api:/data/learning.db ./backups/learning.db
docker compose start api web
```

Der Rückweg in ein frisches Volume ist in diesem Stand noch nicht als vollständige
Wiederherstellung geprüft; insbesondere Containerbenutzer und Dateirechte müssen
dabei erhalten bleiben. Vollständige Export-, Backup- und Restorefunktionen folgen
frühestens mit einem beauftragten M1.
`docker compose down -v` löscht das benannte Volume und damit den lokalen Lernstand.

## Weiterarbeiten

| Thema | Einstieg |
|---|---|
| Produkt | [Web](apps/web/), [API](services/api/README.md), [Technik](docs/IMPLEMENTED_STACK.md) |
| Inhalte | [Begriffe](CONTEXT.md), [Redaktion](docs/05_EDITORIAL_STYLE.md), [Dateivorlage](templates/LESSON_TEMPLATE.md) |
| Nachweise | [Quellen](research/SOURCES.md), [Aussagen](research/CLAIM_MAP.md), [Reviewberichte](docs/reviews/) |
| Arbeitsweise | [Arbeitsregeln](AGENTS.md), [Entscheidungen](docs/adr/) |

## Entwürfe und frühere Planungen

Die Offline-Entwürfe per Doppelklick öffnen. [Asteria](prototypen/asteria-prototyp.html)
verbindet eine frei erkundbare Karte mit Magazinlektüre. Der
[Vergleich](prototypen/athena-prototyp.html) wechselt zwischen Magazin, Lernatlas
und Workshop. Asteria merkt sich die [erkundeten Regionen](docs/asteria-weltkarte.md)
im Browser. Antworten und Notizen bleiben bis zum Neuladen erhalten. Eine
Produktentscheidung steht aus.

Das [Design Lab](Design/README.md) dokumentiert die frühere D0-Erkundung.
Die [D0-Spezifikation](docs/specs/d0-design-lab.md) gilt nur dort.
Die ursprünglichen Startaufträge, die [alte Lesefassung](PILOT_LESEFASSUNG.md),
die nummerierten Planungsdokumente außer dem aktuellen Redaktionsleitfaden,
die [Ausbaupläne](docs/plans/) und der [M0-Ausführungsplan](.Codex/prd.md)
bleiben unter ihren bisherigen Pfaden als historische Referenzen erhalten.
Aktuelle Funktionen ergeben sich aus dem Produktcode und den veröffentlichten Inhalten.
