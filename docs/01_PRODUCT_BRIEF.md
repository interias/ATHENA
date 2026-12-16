# 01 — Produktbrief

> Historischer Stand. Für die heutige Produktarbeit gelten der [Einstieg](../README.md) und die [Redaktionsziele](../docs/05_EDITORIAL_STYLE.md).

## Ausgangspunkt

Stefan trainiert nach eigener aktueller Angabe seit knapp zwei Jahren sehr regelmäßig im Gym, etwa drei- bis dreieinhalbmal pro Woche. Dazu kommen zwei bis vier Läufe pro Woche, meistens 10–12 Kilometer. Ernährungswissen ist teilweise vorhanden. Gesucht wird ein geordneter Zugang zur Sportwissenschaft mit möglicher Trainerlizenz als späterer Richtung.

Diese Angaben bestimmen die Beispiele, **nicht** eine medizinische Bewertung oder einen automatisch erzeugten Trainingsplan. Frühere Körperdaten, Gesundheitsinformationen und Trainingsprotokolle werden nicht importiert.

## Produktversprechen

„Ich kann eine Trainingsfrage nicht nur beantworten, sondern begründen, ihre Unsicherheit erkennen und das Wissen später erneut anwenden.“

Das Lernstudio verbindet ein illustriertes Lehrbuch, kurze Denkaufgaben, wiederkehrende Abruffragen und einen optionalen kontextbezogenen Tutor. Kein endloser KI-Chat und keine Sammlung zufälliger Fitnessartikel.

## Zielkompetenzen

Fachbegriffe korrekt erklären; Training anhand von Ziel, Belastung und Reaktion beschreiben; Messungen kritisch lesen; Kraft und Ausdauer gemeinsam betrachten; Ernährung im Trainingskontext einordnen; fremde Aussagen prüfen; einfache Anleitung und Feedback vorbereiten; Grenzen der eigenen Kompetenz erkennen.

## Produktentscheidungen

| Bereich | Entscheidung für den Start | Begründung als Designentscheidung |
|---|---|---|
| Nutzer | Eine lokale Person | Kein unnötiges Rollen- und Accountsystem |
| Schwerpunkt | Kraft + Laufen + Ernährung | Direkter Anwendungsbezug |
| Wissenstiefe | verständlicher Kern, optionale Vertiefung | Vorwissen respektieren, Lücken trotzdem schließen |
| Inhalt | redaktionelle Markdown-Dateien | Überprüfbar, Git-fähig, unabhängig vom Modell |
| Pilot | ein Kapitel, vier kurze Lektionen | Stil zuerst kalibrieren |
| Bilder | fachliche SVGs; optionale KI-Szenen | Präzision von Gestaltung trennen |
| Tutor | kapitelgebunden, optional | Fragen klären, ohne den Lernweg zu ersetzen |
| Fortschritt | getrennt gelesen / geübt / verzögert erinnert | Lesen nicht als Verständnis verkaufen |

## Gewünschter Alltag

Eine Sitzung kann so aussehen: zwei ältere Fragen beantworten, eine kurze Lektion bearbeiten, eine Grafik untersuchen und einen Fall lösen. Als veränderbarer Startwert sind drei Lernfenster pro Woche mit jeweils etwa 15–20 Minuten plus kurze Wiederholungen vorgesehen. Das ist eine Planungsannahme, keine wissenschaftlich optimale Dosis und kein Kalenderauftrag.

Der Lernpfad bleibt frei navigierbar. Ein optionaler Einstiegscheck schlägt bei sicher beherrschten Grundlagen einen schnelleren Weg vor. Er verleiht keine formale Qualifikation und sperrt keine Kapitel.

## Nicht-Ziele der ersten Version

Kein Hevy-/Wearable-Import, kein eigener Trainingsplan-Optimierer, keine Kalorienvorgaben, keine Gesundheitsdiagnostik, kein Community-Portal, kein Kursverkauf, keine Punkteökonomie, kein öffentliches Hosting, keine vollautomatische Lehrbuchproduktion.

Insbesondere sollen weder das bestehende MyoCAT-Projekt noch Hive oder Sandcastle zu Laufzeitabhängigkeiten werden. Codex ist das Entwicklungswerkzeug; der spätere Tutor ist eine separate Funktion.

## Erfolgskriterien

Du kannst neue Fallfragen nach einer Pause in eigenen Worten erklären. Du findest die zugrunde liegenden Quellen. Du kannst ohne Tutor lernen. Du kannst eine missverständliche Lektion gezielt verbessern, ohne die App umbauen zu müssen.

Messwerte sind Pilotbeobachtungen einer einzelnen Person. Sie beweisen nicht, dass diese Anwendung anderen Lernmethoden überlegen ist.
