# Vorlage für eine neue Lektion

**Nicht als freigegebenen Lerninhalt importieren.** Platzhalter ersetzen, Aussagen belegen und Renderer ergänzen, bevor eine Lektion in das Contentmanifest aufgenommen wird. Bei neuen Kapiteln zuerst recherchieren, nicht Quellen nachträglich an einen fertigen Text kleben.

## Frontmatter-Vorlage

```yaml
lesson_id: REPLACE
chapter_id: REPLACE
order: 1
title: REPLACE
content_version: 0.1.0
status: pilot_draft
editorial_approved_by: null
expert_reviewed_by: null
llm_eligible: false
objectives: []
prerequisites: []
source_ids: []
figure_ids: []
question_ids: []
```

## Freier Haupttext

Wähle die Dramaturgie nach der [redaktionellen Leitfrage](../docs/05_EDITORIAL_STYLE.md).
Überschriften dienen der Orientierung. Ein Beispiel, ein Bild oder eine
Aufgabe kann überall stehen oder entfallen. Fiktion kennzeichnen und
Quellenmarker direkt an die gestützten Aussagen setzen.

Aufgaben werden in der Aufgabenbank gepflegt und mit
`[[exercise:STABILE_ID]]` eingebunden. Für interaktive Elemente und Bilder
die jeweils unterstützten Komponenten und registrierten IDs prüfen.
Bereits veröffentlichte Komponenten gehören zum Vertrag ihrer Inhaltsversion.
Änderungen an Lernzielen, Aussagen oder Aufgaben versionieren und prüfen.
Quellenzugriff, Population, Zielgröße und Grenzen in Quellenregister und
Aussagenzuordnung dokumentieren.
