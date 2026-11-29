import { useId } from "react";
import { Check, CircleAlert, Sparkles } from "lucide-react";
import { cx } from "../../lib/cx";
import { Halo } from "../atoms/Halo";
import { Icon } from "../atoms/Icon";
import { Spinner } from "../atoms/Spinner";
import "./ReadingProgress.css";

export type ReadingStepState = "pending" | "active" | "done" | "error";
export type ReadingStep = { id: string; label: string; state: ReadingStepState };

type ReadingProgressProps = {
  title: string;
  steps: ReadingStep[];
  /** 0-100 */
  percent: number;
  /** "Suele tardar menos de 10 segundos." Sets expectations instead of a bare spinner. */
  hint?: string;
  /** Fields found so far, e.g. "2 de 11 datos encontrados". */
  found?: string;
  className?: string;
};

/**
 * Organism, new in Prism. What Clara Intelligence is doing while it reads a document,
 * step by step, from the steps the service reports (processing.json).
 * The active step is announced politely; the bar is a real progressbar. While it reads, the card
 * sits in a Halo whose light travels the edge, and a glint runs along the bar (Luz de IA).
 */
export function ReadingProgress({ title, steps, percent, hint, found, className }: ReadingProgressProps) {
  const titleId = useId();
  const active = steps.find((s) => s.state === "active");
  const failed = steps.some((s) => s.state === "error");
  return (
    // The card is lit while Clara reads: the light travels its edge (orbit). On failure the light goes out.
    <Halo mode={failed ? "rest" : "orbit"} ring={!failed} glow={!failed}>
      <section className={cx("reading-progress", failed && "reading-progress--failed", className)} aria-labelledby={titleId}>
        <div className="reading-progress__head">
          <span className="reading-progress__mark" aria-hidden="true">
            <Icon icon={Sparkles} size="md" />
          </span>
          <div>
            <h2 id={titleId} className="reading-progress__title">
              {title}
            </h2>
            {hint && <p className="reading-progress__hint">{hint}</p>}
          </div>
        </div>

        <div className="reading-progress__track">
          <div
            className="reading-progress__bar"
            role="progressbar"
            aria-labelledby={titleId}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(percent)}
          >
            <span className="reading-progress__fill" style={{ width: `${percent}%` }} />
          </div>
          {/* The number is visible text; the progressbar already announces it, so it stays out of the reading order. */}
          <p className="reading-progress__percent" aria-hidden="true">
            {Math.round(percent)}%
          </p>
        </div>

        <ol className="reading-progress__steps">
          {steps.map((step) => (
            <li key={step.id} className={cx("reading-progress__step", `reading-progress__step--${step.state}`)}>
              <span className="reading-progress__step-icon">
                {step.state === "done" && <Icon icon={Check} size="sm" label="Hecho" />}
                {step.state === "active" && <Spinner size="sm" label={null} />}
                {step.state === "error" && <Icon icon={CircleAlert} size="sm" label="Falló" />}
              </span>
              <span>{step.label}</span>
            </li>
          ))}
        </ol>

        {found && <p className="reading-progress__found">{found}</p>}
        <p className="visually-hidden" aria-live="polite">
          {active ? `${active.label}…` : failed ? "La lectura se detuvo." : ""}
        </p>
      </section>
    </Halo>
  );
}
