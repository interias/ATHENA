"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import atlas from "../public/asteria/atlas.json";

type Lesson = {
  id: string;
  order: number;
  title: string;
  content_version: string;
  availability: "available" | "planned";
};

type Chapter = {
  id: string;
  order: number;
  title: string;
  lessons: Lesson[];
};

type CurriculumResponse = {
  content_version: string;
  chapters: Chapter[];
};

type LessonProgress = {
  lesson_id: string;
  content_version: string;
  read: boolean;
  read_at: string | null;
  updated_at: string | null;
};

type ProgressResponse = {
  content_version: string;
  available_lessons: number;
  planned_lessons: number;
  read_lessons: number;
  lessons: LessonProgress[];
};

type LoadState =
  | { kind: "loading" }
  | { kind: "ready"; curriculum: CurriculumResponse; progress: ProgressResponse; marks: Record<string,{ read?: boolean }> }
  | { kind: "error"; message: string };

export function Curriculum() {
  const [state, setState] = useState<LoadState>({ kind: "loading" });

  const loadCurriculum = useCallback(async () => {
    setState({ kind: "loading" });

    try {
      const [curriculumResponse, progressResponse, gameResponse] = await Promise.all([
        fetch("/api/curriculum", { cache: "no-store" }),
        fetch("/api/progress", { cache: "no-store" }),
        fetch("/api/game", {cache: "no-store"}).catch(() => null),
      ]);
      if (!curriculumResponse.ok || !progressResponse.ok) {
        throw new Error("Die Kapitel konnten gerade nicht geladen werden.");
      }

      const curriculum = (await curriculumResponse.json()) as CurriculumResponse;
      const progress = (await progressResponse.json()) as ProgressResponse;
      const game = gameResponse?.ok ? await gameResponse.json() : null;
      const marks = JSON.parse(game?.state["athena.asteria.cases.v1"] ?? "{}");
      setState({ kind: "ready", curriculum, progress, marks });
    } catch {
      setState({
        kind: "error",
        message: "Die Bibliothek ist gerade nicht erreichbar. Prüfe, ob die lokale App vollständig läuft.",
      });
    }
  }, []);

  useEffect(() => {
    void loadCurriculum();
  }, [loadCurriculum]);

  if (state.kind === "loading") {
    return (
      <div className="state-card" aria-live="polite">
        <span className="loading-mark" aria-hidden="true" />
        <p>Kapitel werden geladen …</p>
      </div>
    );
  }

  if (state.kind === "error") {
    return (
      <div className="state-card error-card" role="alert">
        <p className="state-kicker">Verbindung unterbrochen</p>
        <h3>Die Kapitelübersicht ist nicht verfügbar.</h3>
        <p>{state.message}</p>
        <button type="button" onClick={() => void loadCurriculum()}>Erneut versuchen</button>
      </div>
    );
  }

  const chapters = atlas.regions.filter(region => region.act === 1);
  const published = state.curriculum.chapters.flatMap(chapter => chapter.lessons).filter(l => l.availability === "available");
  const read = (id: string) => state.marks[id]?.read || state.progress.lessons.some(l => l.lesson_id === id && l.read);
  const lessons = atlas.units.filter(unit => unit.status === "verfügbar");
  const core = lessons.filter(unit => !unit.path.startsWith("Extra"));
  return (
    <div className="chapters" aria-live="polite">
      <section className="progress-summary" aria-label="Lesestatus">
        <strong>{core.filter(unit => read(unit.id)).length} von {core.length} verfügbaren Lektionen gelesen</strong>
        <p>Akt I · Vier freiwillige Nebenquests und <a href="/#orakel">die Prüfung des Orakels</a>. Die Lesemarkierung bleibt vom Üben getrennt.</p>
      </section>
      {chapters.map((chapter, i) => (
        <article className="chapter" key={chapter.id}>
          <div className="chapter-heading">
            <span className="chapter-number">Station {i + 1}</span>
            <h3>{chapter.title}</h3>
            <span className="version">{chapter.name}</span>
          </div>
          <ol className="lesson-list">
            {lessons.filter(unit => unit.id.startsWith(chapter.id)).map((unit, index) => {
              const original = published.find(l => l.id === unit.id);
              const extra = unit.path.startsWith("Extra");
              return (
                <li className="lesson available" key={unit.id}>
                  <span className="lesson-order" aria-hidden="true">{extra ? "✦" : String(index + 1).padStart(2, "0")}</span>
                  <span className="lesson-copy">
                    {original ? <Link href={`/lessons/${unit.id}`}><strong>{unit.title}</strong></Link> :
                      <a href={`/#${unit.id}`}><strong>{unit.title}</strong></a>}
                    <small>{extra ? "Nebenquest" : unit.place} · {original ? "Lesefassung" : "In Asteria öffnen"}</small>
                  </span>
                  <span className="status" data-status={read(unit.id) ? "read" : "available"}>
                    {read(unit.id) ? "Gelesen" : "Verfügbar"}
                  </span>
                </li>
              );
            })}
          </ol>
        </article>
      ))}
    </div>
  );
}
