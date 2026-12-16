# ATHENA lokal betreiben

Voraussetzung ist Docker Desktop mit Compose. Beim ersten Build werden die exakt
fixierten Images und Pakete geladen; danach benötigt der Lernpfad keinen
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

## Lokal aktualisieren

Nur bei beauftragter Aktualisierung im bisherigen Checkout bleiben. Zuerst
`docker compose config` auf Build-Kontext, Port und Datenvolume prüfen.
Für eine Webänderung genügt `docker compose up -d --build --no-deps web`.
Für Web und API zusammen `docker compose up -d --build` verwenden. Danach
`docker compose ps` und die Startseite prüfen. Ein vorheriges Stoppen entfällt.

Auf Stefans Rechner läuft das Projekt `athena` im Hauptcheckout. Die lokale
`compose.override.yaml` legt Port 43117 für Host und Schreibprüfung fest.
Der Web-Build verwendet die Wurzel des aktuellen Checkouts. Das Lernvolume heißt
`athena_learning_data`. Die frühere Kopie aus `.scratch/` wird nicht mehr verwendet.

## Spielstand

Das Spiel öffnet sich unter `/`, die Bibliothek unter `/lesen`. Die bisherigen
Lektionsadressen bleiben erhalten. Die API schreibt den Spielstand mit Migration
006 in dieselbe Datenbank wie Versuche, Selbstbewertungen, Lesestatus und Feedback.
Beim parallelen Spielen meldet ein zweiter Tab einen Konflikt, sobald er mit einer
veralteten Revision speichern will. Vor dem Neuladen ungespeicherte Notizen kopieren.
Die Offline-Datei im Ordner `prototypen` hat einen unabhängigen Browserstand.

## Lerndaten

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
