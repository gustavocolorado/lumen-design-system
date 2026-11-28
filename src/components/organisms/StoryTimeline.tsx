import { cx } from "../../lib/cx";
import "./StoryTimeline.css";

export type Beat = {
  title: string;
  /** Who acts: the user or Clara Intelligence. Sets the bar's color, and is said in words. */
  actor: "user" | "intelligence";
  actorLabel: string;
  state: "done" | "active" | "upcoming" | "error";
};

/**
 * Organism, new in Prism. The beats of a flow told left to right: what happened, who did it.
 * The user's beats fill in the action green, Clara's in the Intelligence gradient. The active
 * bar fills as it plays; state is also in words for screen readers (ordered list + aria-current).
 */
export function StoryTimeline({ beats, label, className }: { beats: Beat[]; label: string; className?: string }) {
  const stateWord = { done: "hecho", active: "en curso", upcoming: "pendiente", error: "se detuvo" } as const;
  return (
    <ol className={cx("story", className)} aria-label={label}>
      {beats.map((b) => (
        <li key={b.title} className={cx("story__beat", `story__beat--${b.actor}`, `story__beat--${b.state}`)} aria-current={b.state === "active" ? "step" : undefined}>
          <span className="story__bar" aria-hidden="true">
            <span className="story__fill" />
          </span>
          <span className="story__title">{b.title}</span>
          <span className="story__actor">
            {b.actorLabel}
            <span className="visually-hidden">, {stateWord[b.state]}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
