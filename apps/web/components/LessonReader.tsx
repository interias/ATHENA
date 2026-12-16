"use client";

import Link from "next/link";
import atlas from "../public/asteria/atlas.json";
import Image from "next/image";
import { Fragment, useCallback, useEffect, useId, useRef, useState } from "react";
import { PilotFeedback } from "./PilotFeedback";
import { SiteHeader } from "./SiteHeader";
import {
  LESSON_ILLUSTRATIONS,
  type LessonIllustration as LessonIllustrationData,
  type PublishedLessonId,
} from "../lib/publishedLessons";

type Source = {
  id: string;
  authors_or_issuer: string;
  title: string;
  publication_year: number | null;
  url: string;
  doi: string | null;
  source_type: string;
  checked_on: string;
  access_scope: string;
  use_and_limits: string;
  ingestion_policy: "metadata_and_original_notes_only" | "external_reference_only";
  additional_url?: string | null;
  checked_abstract_url?: string | null;
};

type FigureData = {
  id: string;
  learning_purpose: string;
  alt_text: string;
  long_description: string | null;
  exact_labels: string[] | null;
  source_ids: string[];
  status: string;
  expert_review: string | null;
};

type InteractionData = {
  id: string;
  figure_id: string;
  question: string;
  options: { id: string; text: string; feedback: string }[];
  runs: { id: string; distance: string; duration: string; route: string; reaction: string }[];
  reveal_action_label: string;
  reset_action_label: string;
  reflection_question: string;
  reflection_text: string;
  source_ids: string[];
};

type LessonIllustrationProps = {
  src: string;
  caption: string;
  slot: string;
  alt?: string;
  concepts?: readonly { title: string; description: string }[];
};

type Exercise = {
  id: string;
  kind: "single_choice" | "free_text";
  prompt: string;
  options: { id: string; text: string }[] | null;
  objective_ids: string[];
  source_ids: string[];
  content_version: string;
  development_status: "available" | "in_development";
};

type RubricCriterion = {
  id: string;
  criterion: string;
  required: boolean;
};

type Confidence = "unsicher" | "mittel" | "sicher";

type AttemptResponse = {
  attempt_id: string;
  item_id: string;
  content_version: string;
  answer: { option_id: string } | { text: string };
  confidence: Confidence | null;
  mode: "practice";
  assisted: boolean;
  created_at: string;
  objective_result: "correct" | "incorrect" | "not_assessed";
  grading_source: "canonical_single_choice" | "self_assessment";
  feedback: string;
  model_answer?: string;
  rubric?: RubricCriterion[];
};

type SelfAssessmentRating = "again" | "hard" | "good";

type SelfAssessmentResponse = {
  attempt_id: string;
  item_id: string;
  content_version: string;
  checked_criterion_ids: string[];
  rating: SelfAssessmentRating;
  created_at: string;
  objective_result: "not_assessed";
  grading_source: "self_assessment";
};

type LessonBlock =
  | { kind: "heading"; level: number; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "ordered_list"; items: string[] }
  | { kind: "details"; label: "Vertiefung" | "Kurzabruf"; title: string; blocks: DetailBlock[] }
  | { kind: "figure" | "interaction" | "exercise"; id: string };

type DetailBlock =
  | { kind: "heading"; level: number; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "ordered_list"; items: string[] };

type LessonResponse = {
  id: string;
  order: number;
  title: string;
  content_version: string;
  status: "pilot_draft";
  expert_reviewed_by: string | null;
  blocks: LessonBlock[];
  sources: Source[];
  figures: FigureData[];
  interactions: InteractionData[];
  exercises: Exercise[];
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

type CurriculumLesson = {
  id: string;
  order: number;
  title: string;
  content_version: string;
  availability: "available" | "planned";
};

type CurriculumResponse = {
  content_version: string;
  chapters: {
    id: string;
    order: number;
    title: string;
    lessons: CurriculumLesson[];
  }[];
};

type HeadingEntry = {
  id: string;
  index: number;
  level: number;
  text: string;
};

type LoadState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; lesson: LessonResponse; progress: LessonProgress; curriculum: CurriculumResponse | null };

function ReadingProgress({ initialProgress }: { initialProgress: LessonProgress }) {
  const [progress, setProgress] = useState(initialProgress);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  const updateProgress = async () => {
    setSaving(true);
    setError(false);
    try {
      const response = await fetch(`/api/progress/${progress.lesson_id}`, {
        method: "PUT",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content_version: progress.content_version,
          read: !progress.read,
        }),
      });
      if (!response.ok) throw new Error();
      setProgress((await response.json()) as LessonProgress);
    } catch {
      setError(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="reading-progress" aria-labelledby="reading-progress-title">
      <span className="figure-number">Dein Lesestatus</span>
      <h2 id="reading-progress-title">{progress.read ? "Als gelesen markiert" : "Lektion gelesen?"}</h2>
      <p>Diese Markierung bestätigt nur, dass du die Lektion gelesen hast. Sie sagt nichts darüber aus, ob du sie geübt hast oder später erinnerst.</p>
      {error && <p className="progress-error" role="alert">Der Speicherstatus konnte nicht bestätigt werden. Angezeigt wird der zuletzt bestätigte Lesestatus.</p>}
      <button type="button" className={progress.read ? "secondary-action" : "primary-action"} disabled={saving} onClick={() => void updateProgress()}>
        {saving ? "Wird gespeichert …" : error ? "Erneut versuchen" : progress.read ? "Lesemarkierung zurücknehmen" : "Als gelesen markieren"}
      </button>
    </section>
  );
}

function OptionalPilotFeedback({
  lessonId,
  contentVersion,
}: {
  lessonId: string;
  contentVersion: string;
}) {
  return (
    <details className="optional-feedback">
      <summary>
        <span className="figure-number">Optional · nach der Lerneinheit</span>
        <strong>Pilotfeedback geben</strong>
        <span>Die Bewertung gehört nicht zur Zeitangabe der Lektion.</span>
      </summary>
      <PilotFeedback lessonId={lessonId} contentVersion={contentVersion} />
    </details>
  );
}

function LessonIllustration({ src, caption, slot, alt = "", concepts }: LessonIllustrationProps) {
  return (
    <figure className={`lesson-illustration${concepts ? " lesson-illustration-informative" : ""}`} data-illustration-slot={slot}>
      <Image
        src={src}
        alt={alt}
        width={1536}
        height={1024}
        sizes={concepts ? "(max-width: 700px) calc(100vw - 32px), 600px" : "(max-width: 700px) calc(100vw - 32px), 420px"}
        loading="lazy"
        unoptimized
      />
      <figcaption>
        {concepts && (
          <dl className="illustration-concepts">
            {concepts.map(({ title, description }) => (
              <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
            ))}
          </dl>
        )}
        {caption}
      </figcaption>
    </figure>
  );
}

function buildHeadingEntries(blocks: LessonBlock[]): HeadingEntry[] {
  const counts = new Map<string, number>();
  return blocks.flatMap((block, index) => {
    if (block.kind !== "heading" || block.level === 1) return [];
    const base = block.text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ß/g, "ss")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `abschnitt-${index}`;
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    return [{ id: count === 0 ? base : `${base}-${count + 1}`, index, level: block.level, text: block.text }];
  });
}

function LessonNavigation({ curriculum, lessonId }: { curriculum: CurriculumResponse | null; lessonId: string }) {
  if (!curriculum) return <p className="navigation-unavailable">Lektionsnavigation derzeit nicht verfügbar.</p>;
  return (
    <nav className="lesson-navigation" aria-label="Lektionen">
      {curriculum.chapters.map((chapter) => (
        <section key={chapter.id}>
          <p className="navigation-label">Kapitel {chapter.order}</p>
          <p className="navigation-chapter-title">{chapter.title}</p>
          <ol>
            {atlas.units.filter(unit => unit.id.startsWith(chapter.id)).map((item, index) => {
              const current = item.id === lessonId;
              const label = <><span>{item.path.startsWith("Extra") ? "✦" : String(index+1).padStart(2, "0")}</span><strong>{item.title}</strong></>;
              return (
                <li key={item.id} className={current ? "active" : undefined}>
                  {chapter.lessons.some(l => l.id === item.id && l.availability === "available")
                    ? <Link href={`/lessons/${item.id}`} aria-current={current ? "page" : undefined}>{label}</Link>
                    : <a href={`/#${item.id}`}>{label}</a>}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </nav>
  );
}

function LessonTableOfContents({ headings }: { headings: HeadingEntry[] }) {
  return (
    <nav className="lesson-toc" aria-label="Auf dieser Seite">
      <p className="navigation-label">Auf dieser Seite</p>
      <ol>
        {headings.map((heading) => (
          <li key={heading.id} className={heading.level === 3 ? "nested" : undefined}>
            <a href={`#${heading.id}`}>{heading.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function RouteDrawing() {
  return (
    <svg className="run-route" viewBox="0 0 240 62" aria-hidden="true" fill="none">
      <path d="M14 43C42 43 38 17 73 17S100 43 130 43s38-26 62-26h34" />
      <circle cx="14" cy="43" r="5" />
      <circle cx="226" cy="17" r="5" />
    </svg>
  );
}

function SourceButtons({
  ids,
  onOpen,
}: {
  ids: string[];
  onOpen: (ids: string[], opener: HTMLButtonElement) => void;
}) {
  return (
    <button
      type="button"
      className="source-link"
      onClick={(event) => onOpen(ids, event.currentTarget)}
      aria-label={`Quellen ${ids.join(" und ")} öffnen`}
    >
      [{ids.join(", ")}]
    </button>
  );
}

function InlineText({
  text,
  onOpenSources,
}: {
  text: string;
  onOpenSources: (ids: string[], opener: HTMLButtonElement) => void;
}) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[S\d{2,}(?:,\s*S\d{2,})*\])/g);
  return tokens.map((token, index) => {
    if (/^\*\*[^*]+\*\*$/.test(token)) return <strong key={index}>{token.slice(2, -2)}</strong>;
    if (/^\*[^*]+\*$/.test(token)) return <em key={index}>{token.slice(1, -1)}</em>;
    if (/^\[S\d{2,}/.test(token)) {
      return (
        <SourceButtons
          key={index}
          ids={token.slice(1, -1).split(",").map((id) => id.trim())}
          onOpen={onOpenSources}
        />
      );
    }
    return <Fragment key={index}>{token}</Fragment>;
  });
}

function OrderedList({
  items,
  onOpenSources,
}: {
  items: string[];
  onOpenSources: (ids: string[], opener: HTMLButtonElement) => void;
}) {
  return (
    <ol className="lesson-content-list">
      {items.map((item, index) => (
        <li key={index}><InlineText text={item} onOpenSources={onOpenSources} /></li>
      ))}
    </ol>
  );
}

function LessonDetails({
  block,
  onOpenSources,
}: {
  block: Extract<LessonBlock, { kind: "details" }>;
  onOpenSources: (ids: string[], opener: HTMLButtonElement) => void;
}) {
  return (
    <details className={`lesson-details ${block.label === "Kurzabruf" ? "lesson-recall" : "lesson-deepening"}`}>
      <summary>
        <span className="figure-number">
          {block.label === "Vertiefung" ? "Vertiefung · optional · zusätzliche Zeit" : "Kurzabruf · optional"}
        </span>
        <strong>{block.title}</strong>
      </summary>
      <div className="lesson-details-body">
        {block.blocks.map((detailBlock, index) => {
          if (detailBlock.kind === "heading") {
            return detailBlock.level === 3
              ? <h3 key={index}>{detailBlock.text}</h3>
              : <h4 key={index}>{detailBlock.text}</h4>;
          }
          if (detailBlock.kind === "ordered_list") {
            return <OrderedList key={index} items={detailBlock.items} onOpenSources={onOpenSources} />;
          }
          return <p key={index}><InlineText text={detailBlock.text} onOpenSources={onOpenSources} /></p>;
        })}
      </div>
    </details>
  );
}

function StaticLoadFigure({
  figure,
  onOpenSources,
}: {
  figure: FigureData;
  onOpenSources: (ids: string[], opener: HTMLButtonElement) => void;
}) {
  const labels = figure.exact_labels ?? [];
  return (
    <figure className="knowledge-figure" aria-labelledby={`${figure.id}-title`} aria-describedby={`${figure.id}-description`}>
      <figcaption>
        <span className="figure-number">Fachvisualisierung 01</span>
        <h2 id={`${figure.id}-title`}>{figure.learning_purpose}</h2>
      </figcaption>
      <p id={`${figure.id}-description`} className="sr-only">{figure.alt_text}</p>
      <div className="load-model">
        <section className="model-card task-card">
          <span className="model-symbol" aria-hidden="true">↗</span>
          <h3>{labels[0]}</h3>
          <p>{labels[3]}</p>
        </section>
        <div className="model-connector" aria-label="Reaktion auf die Aufgabe">
          <span aria-hidden="true">→</span>
          <small>Reaktion auf die Aufgabe</small>
        </div>
        <section className="model-card response-card">
          <span className="model-symbol" aria-hidden="true">♡</span>
          <h3>{labels[1]}</h3>
          <p>{labels[4]}</p>
        </section>
      </div>
      <div className="context-band">
        <span aria-hidden="true">◇</span>
        <div><strong>{labels[2]}</strong><p>Bedingungen bei der Interpretation mitdenken.</p></div>
      </div>
      {figure.long_description && <details className="figure-description"><summary>Ausführliche Grafikbeschreibung</summary><p>{figure.long_description}</p></details>}
      <p className="figure-meta">
        Eigene schematische Darstellung nach dem kanonischen Briefing. Quellen{" "}
        <SourceButtons ids={figure.source_ids} onOpen={onOpenSources} />
      </p>
    </figure>
  );
}

function TwoRunsInteraction({
  interaction,
  figure,
  onOpenSources,
}: {
  interaction: InteractionData;
  figure: FigureData;
  onOpenSources: (ids: string[], opener: HTMLButtonElement) => void;
}) {
  const groupName = useId();
  const firstInput = useRef<HTMLInputElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [reflectionOpen, setReflectionOpen] = useState(false);
  const option = interaction.options.find((item) => item.id === selection);
  const descriptionParts = figure.long_description?.split(/(?=Zustand nach dem Aufdecken:)/) ?? [];
  const visibleDescription = revealed ? descriptionParts.join(" ") : descriptionParts[0];

  function reveal() {
    setRevealed(true);
    requestAnimationFrame(() => feedbackRef.current?.focus());
  }

  function reset() {
    setSelection(null);
    setRevealed(false);
    setReflectionOpen(false);
    requestAnimationFrame(() => firstInput.current?.focus());
  }

  return (
    <figure className="knowledge-figure interactive-figure" aria-labelledby={`${interaction.id}-title`}>
      <figcaption>
        <span className="figure-number">Fachvisualisierung 02 · Fiktives Beispiel</span>
        <h2 id={`${interaction.id}-title`}>{interaction.question}</h2>
      </figcaption>
      <p className="sr-only">{figure.alt_text}</p>
      <div className="runs-grid">
        {interaction.runs.map((run, index) => (
          <section className="run-card" key={run.id}>
            <h3>{figure.exact_labels?.[index + 1] ?? run.id}</h3>
            <RouteDrawing />
            <dl>
              <div><dt>Distanz</dt><dd>{run.distance}</dd></div>
              <div><dt>Dauer</dt><dd>{run.duration}</dd></div>
              <div><dt>Strecke</dt><dd>{run.route}</dd></div>
            </dl>
            <p className={revealed ? "reaction revealed" : "reaction concealed"}>
              <span>{revealed ? "Reaktion" : "Status"}</span>
              {revealed ? run.reaction : "Reaktion noch nicht gezeigt"}
            </p>
          </section>
        ))}
      </div>
      <fieldset className="interaction-options" disabled={revealed}>
        <legend>{interaction.question}</legend>
        {interaction.options.map((item, index) => (
          <label key={item.id}>
            <input
              ref={index === 0 ? firstInput : undefined}
              type="radio"
              name={groupName}
              checked={selection === item.id}
              onChange={() => setSelection(item.id)}
            />
            <span>{item.text}</span>
          </label>
        ))}
      </fieldset>
      <div className="interaction-actions">
        <button type="button" className="primary-action" disabled={!selection || revealed} onClick={reveal}>
          {interaction.reveal_action_label}
        </button>
        <button type="button" className="secondary-action" onClick={reset}>{interaction.reset_action_label}</button>
      </div>
      {revealed && option && (
        <div className="interaction-feedback" role="status" tabIndex={-1} ref={feedbackRef}>
          <strong>Ursache offen</strong>
          <p>{option.feedback}</p>
        </div>
      )}
      {revealed && (
        <div className="reflection-box">
          <button
            type="button"
            aria-expanded={reflectionOpen}
            onClick={() => setReflectionOpen((open) => !open)}
          >
            {interaction.reflection_question}
          </button>
          {reflectionOpen && <p>{interaction.reflection_text}</p>}
        </div>
      )}
      {visibleDescription && <details className="figure-description"><summary>Ausführliche Grafikbeschreibung</summary><p>{visibleDescription}</p></details>}
      <p className="figure-meta">Quellen <SourceButtons ids={interaction.source_ids} onOpen={onOpenSources} /></p>
    </figure>
  );
}

function ExercisePreview({ exercise }: { exercise: Exercise }) {
  return (
    <aside className="exercise-preview" aria-labelledby={`${exercise.id}-title`}>
      <p className="figure-number">Aufgabe · in Entwicklung</p>
      <h2 id={`${exercise.id}-title`}>{exercise.prompt}</h2>
      {exercise.options && <ul>{exercise.options.map((option) => <li key={option.id}>{option.text}</li>)}</ul>}
      <p>Diese Aufgabe wird in einem späteren M0-Schritt beantwortbar. Sie zählt hier nicht als Versuch oder Fortschritt.</p>
    </aside>
  );
}

function SingleChoiceExercise({ exercise }: { exercise: Exercise }) {
  const groupName = useId();
  const firstInput = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const attemptId = useRef<string | null>(null);
  const [selection, setSelection] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<Confidence | "">("");
  const [result, setResult] = useState<AttemptResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function reviseAttempt(update: () => void) {
    if (error) {
      attemptId.current = null;
      setError(null);
    }
    update();
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selection || submitting || result) return;
    const stableAttemptId = attemptId.current ?? crypto.randomUUID();
    attemptId.current = stableAttemptId;
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attempt_id: stableAttemptId,
          item_id: exercise.id,
          content_version: exercise.content_version,
          answer: { option_id: selection },
          confidence: confidence || null,
          mode: "practice",
          assisted: false,
        }),
      });
      if (!response.ok) throw new Error();
      setResult((await response.json()) as AttemptResponse);
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch {
      setError("Der Speicherstatus konnte nicht bestätigt werden. Deine Auswahl bleibt erhalten: Sende sie unverändert erneut oder ändere sie für einen neuen Versuch.");
    } finally {
      setSubmitting(false);
    }
  }

  function startNewAttempt() {
    attemptId.current = null;
    setSelection(null);
    setConfidence("");
    setResult(null);
    setError(null);
    requestAnimationFrame(() => firstInput.current?.focus());
  }

  return (
    <section className="exercise-card" aria-labelledby={`${exercise.id}-title`}>
      <p className="figure-number">Denkaufgabe · Fiktives Beispiel</p>
      <h2 id={`${exercise.id}-title`}>{exercise.prompt}</h2>
      <form onSubmit={submit}>
        <fieldset className="exercise-options" disabled={submitting || Boolean(result)}>
          <legend>Wähle eine Antwort.</legend>
          {exercise.options?.map((option, index) => (
            <label key={option.id}>
              <input
                ref={index === 0 ? firstInput : undefined}
                type="radio"
                name={groupName}
                checked={selection === option.id}
                onChange={() => reviseAttempt(() => setSelection(option.id))}
              />
              <span>{option.text}</span>
            </label>
          ))}
        </fieldset>
        <label className="confidence-control">
          <span>Wie sicher bist du? <small>(optional)</small></span>
          <select
            value={confidence}
            disabled={submitting || Boolean(result)}
            onChange={(event) => {
              const value = event.target.value as Confidence | "";
              reviseAttempt(() => setConfidence(value));
            }}
          >
            <option value="">Keine Angabe</option>
            <option value="unsicher">Unsicher</option>
            <option value="mittel">Mittel</option>
            <option value="sicher">Sicher</option>
          </select>
        </label>
        <div className="exercise-actions">
          <button type="submit" className="primary-action" disabled={!selection || submitting || Boolean(result)}>
            {submitting ? "Wird gespeichert …" : "Antwort speichern"}
          </button>
          {result && <button type="button" className="secondary-action" onClick={startNewAttempt}>Erneut versuchen</button>}
        </div>
      </form>
      {error && <p className="attempt-error" role="alert">{error}</p>}
      {result && (
        <div className="attempt-feedback" role="status" tabIndex={-1} ref={resultRef}>
          <strong>{result.objective_result === "correct" ? "Richtig eingeordnet" : "Schau auf die beiden Ebenen"}</strong>
          <p>{result.feedback}</p>
          <small>Versuch dauerhaft gespeichert{result.confidence ? ` · Zuversicht: ${result.confidence}` : ""}</small>
        </div>
      )}
    </section>
  );
}

function FreeTextExercise({ exercise }: { exercise: Exercise }) {
  const answerRef = useRef<HTMLTextAreaElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const selfResultRef = useRef<HTMLDivElement>(null);
  const attemptId = useRef<string | null>(null);
  const [answer, setAnswer] = useState("");
  const [confidence, setConfidence] = useState<Confidence | "">("");
  const [result, setResult] = useState<AttemptResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [checkedCriteria, setCheckedCriteria] = useState<string[]>([]);
  const [rating, setRating] = useState<SelfAssessmentRating | "">("");
  const [selfResult, setSelfResult] = useState<SelfAssessmentResponse | null>(null);
  const [selfError, setSelfError] = useState<string | null>(null);
  const [selfSubmitting, setSelfSubmitting] = useState(false);
  const characterCount = Array.from(answer).length;

  useEffect(() => {
    if (selfResult) selfResultRef.current?.focus();
  }, [selfResult]);

  function reviseAttempt(update: () => void) {
    if (error) {
      attemptId.current = null;
      setError(null);
    }
    update();
  }

  function updateAnswer(value: string) {
    reviseAttempt(() => setAnswer(value));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!answer.trim() || characterCount > 4_000 || submitting || result) return;
    const stableAttemptId = attemptId.current ?? crypto.randomUUID();
    attemptId.current = stableAttemptId;
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attempt_id: stableAttemptId,
          item_id: exercise.id,
          content_version: exercise.content_version,
          answer: { text: answer },
          confidence: confidence || null,
          mode: "practice",
          assisted: false,
        }),
      });
      if (!response.ok) throw new Error();
      setResult((await response.json()) as AttemptResponse);
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch {
      setError("Der Speicherstatus konnte nicht bestätigt werden. Dein Text bleibt erhalten: Sende ihn unverändert erneut oder ändere ihn für einen neuen Versuch.");
    } finally {
      setSubmitting(false);
    }
  }

  async function submitSelfAssessment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!result || !rating || selfSubmitting || selfResult) return;
    setSelfSubmitting(true);
    setSelfError(null);
    try {
      const response = await fetch(`/api/attempts/${result.attempt_id}/self-assessment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content_version: result.content_version,
          checked_criterion_ids: checkedCriteria,
          rating,
        }),
      });
      if (!response.ok) throw new Error();
      setSelfResult((await response.json()) as SelfAssessmentResponse);
    } catch {
      setSelfError("Der Speicherstatus der Selbstbewertung ist unklar. Sende dieselbe Auswahl erneut oder beginne einen neuen Versuch.");
    } finally {
      setSelfSubmitting(false);
    }
  }

  function startNewAttempt() {
    attemptId.current = null;
    setAnswer("");
    setConfidence("");
    setResult(null);
    setError(null);
    setCheckedCriteria([]);
    setRating("");
    setSelfResult(null);
    setSelfError(null);
    requestAnimationFrame(() => answerRef.current?.focus());
  }

  const requiredIds = new Set(result?.rubric?.filter((item) => item.required).map((item) => item.id));
  const allRequiredChecked = requiredIds.size > 0 && [...requiredIds].every((id) => checkedCriteria.includes(id));

  return (
    <section className="exercise-card free-text-exercise" aria-labelledby={`${exercise.id}-title`}>
      <p className="figure-number">Denkaufgabe · Fiktives Beispiel</p>
      <h2 id={`${exercise.id}-title`}>{exercise.prompt}</h2>
      <form onSubmit={submit}>
        <label className="free-text-control">
          <span>Deine Antwort in eigenen Worten</span>
          <textarea
            ref={answerRef}
            rows={7}
            value={answer}
            disabled={submitting || Boolean(result)}
            aria-describedby={`${exercise.id}-character-count`}
            onChange={(event) => updateAnswer(event.target.value)}
          />
        </label>
        <p id={`${exercise.id}-character-count`} className={`character-count${characterCount > 4_000 ? " character-count-error" : ""}`} aria-live="polite">
          {characterCount.toLocaleString("de-DE")} von 4.000 Zeichen{characterCount > 4_000 ? " – bitte kürzen" : ""}
        </p>
        <label className="confidence-control">
          <span>Wie sicher bist du? <small>(optional)</small></span>
          <select
            value={confidence}
            disabled={submitting || Boolean(result)}
            onChange={(event) => reviseAttempt(() => setConfidence(event.target.value as Confidence | ""))}
          >
            <option value="">Keine Angabe</option>
            <option value="unsicher">Unsicher</option>
            <option value="mittel">Mittel</option>
            <option value="sicher">Sicher</option>
          </select>
        </label>
        <div className="exercise-actions">
          <button type="submit" className="primary-action" disabled={!answer.trim() || characterCount > 4_000 || submitting || Boolean(result)}>
            {submitting ? "Wird gespeichert …" : "Antwort speichern"}
          </button>
          {result && <button type="button" className="secondary-action" onClick={startNewAttempt}>Neuen Versuch beginnen</button>}
        </div>
      </form>
      {error && <p className="attempt-error" role="alert">{error}</p>}
      {result && (
        <div className="attempt-feedback free-text-feedback" tabIndex={-1} ref={resultRef}>
          <strong>Gespeichert – jetzt selbst vergleichen</strong>
          <p>{result.feedback}</p>
          <h3>Musterantwort</h3>
          <p>{result.model_answer}</p>
          <p className="assessment-boundary">Alternative korrekte Formulierungen sind ausdrücklich möglich. Die App bewertet deinen Text nicht automatisch.</p>
          <form onSubmit={submitSelfAssessment}>
            <fieldset disabled={selfSubmitting || Boolean(selfResult) || Boolean(selfError)}>
              <legend>Selbstbewertung anhand der Kriterien</legend>
              {result.rubric?.map((criterion) => (
                <label key={criterion.id} className="rubric-criterion">
                  <input
                    type="checkbox"
                    checked={checkedCriteria.includes(criterion.id)}
                    onChange={(event) => {
                      setCheckedCriteria((current) => event.target.checked
                        ? [...current, criterion.id]
                        : current.filter((id) => id !== criterion.id));
                      if (!event.target.checked && criterion.required && rating === "good") setRating("");
                    }}
                  />
                  <span>{criterion.criterion}{criterion.required ? " (Pflichtkriterium)" : ""}</span>
                </label>
              ))}
            </fieldset>
            <label className="confidence-control">
              <span>Wie schätzt du deine Antwort ein?</span>
              <select
                value={rating}
                disabled={selfSubmitting || Boolean(selfResult) || Boolean(selfError)}
                onChange={(event) => setRating(event.target.value as SelfAssessmentRating | "")}
              >
                <option value="">Bitte wählen</option>
                <option value="again">Noch einmal – noch nicht erinnert</option>
                <option value="hard">Schwierig – teilweise oder unsicher</option>
                <option value="good" disabled={!allRequiredChecked}>Gut – alle Pflichtkriterien erfüllt</option>
              </select>
            </label>
            <div className="exercise-actions">
              <button type="submit" className="primary-action" disabled={!rating || selfSubmitting || Boolean(selfResult)}>
                {selfSubmitting ? "Wird gespeichert …" : "Selbstbewertung speichern"}
              </button>
            </div>
          </form>
          <small>Freitext dauerhaft gespeichert{result.confidence ? ` · Zuversicht: ${result.confidence}` : ""} · noch nicht objektiv bewertet</small>
        </div>
      )}
      {selfError && <p className="attempt-error" role="alert">{selfError}</p>}
      {selfResult && (
        <div className="self-assessment-result" role="status" tabIndex={-1} ref={selfResultRef}>
          <strong>Selbstbewertung dauerhaft gespeichert</strong>
          <p>Deine Einstufung: {{ again: "Noch nicht erinnert", hard: "Teilweise oder unsicher", good: "Alle Pflichtkriterien erfüllt" }[selfResult.rating]}. Sie ist eine Selbsteinschätzung und keine objektive Wissensmessung.</p>
        </div>
      )}
    </section>
  );
}

function SourcePanel({
  sources,
  onClose,
}: {
  sources: Source[];
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLElement>(null);
  useEffect(() => {
    panelRef.current?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])'),
      ).filter((element) => !element.hasAttribute("disabled"));
      if (focusable.length === 0) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === panelRef.current)) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="source-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside ref={panelRef} tabIndex={-1} className="source-panel" role="dialog" aria-modal="true" aria-labelledby="source-panel-title">
        <div className="source-panel-header">
          <div><span className="figure-number">Quellennachweise</span><h2 id="source-panel-title">{sources.map((source) => source.id).join(" · ")}</h2></div>
          <button type="button" className="source-close" onClick={onClose}>Schließen</button>
        </div>
        {sources.map((source) => (
          <article className="source-entry" key={source.id}>
            <h3>[{source.id}] {source.title}</h3>
            <p>{source.authors_or_issuer}{source.publication_year ? ` · ${source.publication_year}` : ""}</p>
            <dl>
              <div><dt>Quellentyp</dt><dd>{source.source_type}</dd></div>
              <div><dt>Geprüfter Zugang</dt><dd>{source.access_scope}</dd></div>
              <div><dt>Nutzung und Grenzen</dt><dd>{source.use_and_limits}</dd></div>
              <div><dt>Importgrenze</dt><dd>{source.ingestion_policy === "external_reference_only" ? "Nur externer Nachweis" : "Metadaten und eigene Notizen; kein Volltextimport"}</dd></div>
              {source.doi && <div><dt>DOI</dt><dd>{source.doi}</dd></div>}
            </dl>
            <a href={source.url} target="_blank" rel="noopener noreferrer">Externen Quellennachweis öffnen</a>
          </article>
        ))}
      </aside>
    </div>
  );
}

export function LessonReader({ lessonId }: { lessonId: string }) {
  const [state, setState] = useState<LoadState>({ kind: "loading" });
  const [sourceIds, setSourceIds] = useState<string[]>([]);
  const sourceOpener = useRef<HTMLButtonElement | null>(null);

  const loadLesson = useCallback(async () => {
    setState({ kind: "loading" });
    try {
      const [lessonResponse, progressResponse, curriculumResponse] = await Promise.all([
        fetch(`/api/lessons/${lessonId}`, { cache: "no-store" }),
        fetch("/api/progress", { cache: "no-store" }),
        fetch("/api/curriculum", { cache: "no-store" }).catch(() => null),
      ]);
      if (!lessonResponse.ok || !progressResponse.ok) throw new Error();
      const lesson = (await lessonResponse.json()) as LessonResponse;
      const progressPayload = (await progressResponse.json()) as ProgressResponse;
      let curriculum: CurriculumResponse | null = null;
      if (curriculumResponse?.ok) {
        try {
          curriculum = await curriculumResponse.json() as CurriculumResponse;
        } catch {
          curriculum = null;
        }
      }
      const progress = progressPayload.lessons.find(
        (item) => item.lesson_id === lesson.id && item.content_version === lesson.content_version,
      );
      if (!progress) throw new Error();
      setState({ kind: "ready", lesson, progress, curriculum });
    } catch {
      setState({ kind: "error", message: "Die Lektion konnte gerade nicht geladen werden." });
    }
  }, [lessonId]);

  useEffect(() => { void loadLesson(); }, [loadLesson]);

  const openSources = useCallback((ids: string[], opener: HTMLButtonElement) => {
    sourceOpener.current = opener;
    setSourceIds(ids);
  }, []);
  const closeSources = useCallback(() => {
    setSourceIds([]);
    requestAnimationFrame(() => sourceOpener.current?.focus());
  }, []);

  if (state.kind === "loading") return <main className="lesson-shell"><SiteHeader current="lesson" /><div className="state-card" aria-live="polite"><span className="loading-mark" aria-hidden="true" /><p>Lektion wird geladen …</p></div></main>;
  if (state.kind === "error") return <main className="lesson-shell"><SiteHeader current="lesson" /><div className="state-card error-card" role="alert"><h1>Lektion nicht verfügbar</h1><p>{state.message}</p><button type="button" onClick={() => void loadLesson()}>Erneut versuchen</button></div></main>;

  const { lesson, progress, curriculum } = state;
  const chapter = curriculum?.chapters.find((item) => item.lessons.some((entry) => entry.id === lesson.id));
  const figures = new Map(lesson.figures.map((figure) => [figure.id, figure]));
  const interactions = new Map(lesson.interactions.map((interaction) => [interaction.id, interaction]));
  const exercises = new Map(lesson.exercises.map((exercise) => [exercise.id, exercise]));
  const visibleSources = sourceIds.map((id) => lesson.sources.find((source) => source.id === id)).filter((source): source is Source => Boolean(source));
  const firstParagraphIndex = lesson.blocks.findIndex((block) => block.kind === "paragraph");
  const headings = buildHeadingEntries(lesson.blocks);
  const headingIds = new Map(headings.map((heading) => [heading.index, heading.id]));
  const illustrations = LESSON_ILLUSTRATIONS[lesson.id as PublishedLessonId] ?? [];

  function illustrationsAt(
    block: LessonBlock,
    index: number,
    placement: "before" | "after",
  ): readonly LessonIllustrationData[] {
    return illustrations.filter((illustration) => {
      if (illustration.placement.kind === "after-first-paragraph") {
        return placement === "after" && index === firstParagraphIndex;
      }
      return placement === "before"
        && "id" in block
        && block.kind === illustration.placement.blockKind
        && block.id === illustration.placement.blockId;
    });
  }

  function renderBlock(block: LessonBlock, index: number) {
    if (block.kind === "heading") {
      if (block.level === 1) return null;
      const id = headingIds.get(index);
      return block.level === 2 ? <h2 id={id}>{block.text}</h2> : <h3 id={id}>{block.text}</h3>;
    }
    if (block.kind === "paragraph") return <p><InlineText text={block.text} onOpenSources={openSources} /></p>;
    if (block.kind === "ordered_list") return <OrderedList items={block.items} onOpenSources={openSources} />;
    if (block.kind === "details") return <LessonDetails block={block} onOpenSources={openSources} />;
    if (block.kind === "figure") {
      const figure = figures.get(block.id);
      return figure ? <StaticLoadFigure figure={figure} onOpenSources={openSources} /> : null;
    }
    if (block.kind === "interaction") {
      const interaction = interactions.get(block.id);
      const figure = interaction ? figures.get(interaction.figure_id) : undefined;
      return interaction && figure ? <TwoRunsInteraction interaction={interaction} figure={figure} onOpenSources={openSources} /> : null;
    }
    const exercise = exercises.get(block.id);
    if (!exercise) return null;
    return exercise.kind === "single_choice"
      ? <SingleChoiceExercise exercise={exercise} />
      : exercise.kind === "free_text"
        ? <FreeTextExercise exercise={exercise} />
        : <ExercisePreview exercise={exercise} />;
  }

  return (
    <main className="lesson-shell">
      <SiteHeader current="lesson" />
      <div className="lesson-layout">
        <aside className="lesson-sidebar lesson-sidebar-left">
          <div className="sidebar-sticky"><LessonNavigation curriculum={curriculum} lessonId={lesson.id} /></div>
        </aside>

        <article className="lesson-reader">
          <nav className="reader-breadcrumb" aria-label="Breadcrumb">
            <Link href="/lesen">Kapitelübersicht</Link><span aria-hidden="true">›</span><span aria-current="page">Lektion {String(lesson.order).padStart(2, "0")}</span>
          </nav>
          <header className="lesson-heading">
            {chapter && <p className="eyebrow">Kapitel {String(chapter.order).padStart(2, "0")} · {chapter.title}</p>}
            <h1>{lesson.title}</h1>
            <p className="lesson-status">Recherchegestützter Pilotentwurf · keine unabhängige Fachprüfung</p>
            <p className="lesson-version">Inhalt {lesson.content_version} · {lesson.status}</p>
          </header>
          <div className="lesson-banner">
            <Image src="/images/scene-pompeii.png" alt="" fill priority sizes="(max-width: 1199px) calc(100vw - 32px), 720px" unoptimized />
          </div>
          <p className="atmosphere-credit">Domus · Pompejanisches Rot · lokale freie Interpretation · generierter, ungeprüfter Atmosphärenentwurf</p>

          <div className="lesson-mobile-navigation">
            <details>
              <summary>Lektionen</summary>
              <LessonNavigation curriculum={curriculum} lessonId={lesson.id} />
            </details>
            <details>
              <summary>Auf dieser Seite</summary>
              <LessonTableOfContents headings={headings} />
            </details>
          </div>

          <section className="lesson-guide" aria-labelledby="lesson-guide-title">
            <div>
              <p className="figure-number">Zeitaufwand</p>
              <h2 id="lesson-guide-title">Etwa 5 Minuten mit Aufgaben</h2>
              <p>Orientierungswert, kein Timer.</p>
            </div>
            <p>Du kannst die Abschnitte frei wählen. Aufgaben und Lesemarkierung sind freiwillig.</p>
            {lesson.sources.length > 0 && (
              <button
                type="button"
                className="source-link"
                onClick={(event) => openSources(lesson.sources.map((source) => source.id), event.currentTarget)}
              >
                Alle Quellen der Lektion
              </button>
            )}
          </section>
          {lesson.blocks.map((block, index) => {
            return (
              <Fragment key={`${block.kind}-${index}`}>
                {illustrationsAt(block, index, "before").map((illustration) => (
                  <LessonIllustration
                    key={illustration.slot}
                    src={illustration.src}
                    caption={illustration.caption}
                    slot={illustration.slot}
                    alt={illustration.alt}
                    concepts={illustration.concepts}
                  />
                ))}
                {renderBlock(block, index)}
                {illustrationsAt(block, index, "after").map((illustration) => (
                  <LessonIllustration
                    key={illustration.slot}
                    src={illustration.src}
                    caption={illustration.caption}
                    slot={illustration.slot}
                    alt={illustration.alt}
                    concepts={illustration.concepts}
                  />
                ))}
              </Fragment>
            );
          })}
          <ReadingProgress initialProgress={progress} />
          <OptionalPilotFeedback lessonId={lesson.id} contentVersion={lesson.content_version} />
        </article>

        <aside className="lesson-sidebar lesson-sidebar-right">
          <div className="sidebar-sticky"><LessonTableOfContents headings={headings} /></div>
        </aside>
      </div>
      <footer className="lesson-footer">
        <Link href="/lesen">Zur Kapitelübersicht</Link>
        <p>Gelesen, geübt und später erinnert bleiben getrennte Aussagen.</p>
      </footer>
      {visibleSources.length > 0 && <SourcePanel sources={visibleSources} onClose={closeSources} />}
    </main>
  );
}
