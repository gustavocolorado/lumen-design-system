import { Check, CircleAlert } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import "./Stepper.css";

export type StepState = "upcoming" | "current" | "completed" | "error";
export type Step = { id: string; label: string; state: StepState };

type StepperProps = {
  steps: Step[];
  /** Completed steps can be clicked to go back. Upcoming steps can't. */
  onStepClick?: (id: string) => void;
  label?: string;
};

/** Molecule. Where the user is in a 3-5 step flow. Collapses to "Paso 2 de 4" on small screens. */
export function Stepper({ steps, onStepClick, label = "Progreso" }: StepperProps) {
  const currentIndex = steps.findIndex((s) => s.state === "current" || s.state === "error");
  return (
    <nav className="stepper" aria-label={label}>
      <p className="stepper__compact">
        Paso {currentIndex + 1} de {steps.length}: <strong>{steps[currentIndex]?.label}</strong>
      </p>
      <ol className="stepper__list">
        {steps.map((step, i) => {
          const indicator =
            step.state === "completed" ? <Icon icon={Check} size="sm" /> : step.state === "error" ? <Icon icon={CircleAlert} size="sm" /> : i + 1;
          const content = (
            <>
              <span className="stepper__indicator">{indicator}</span>
              <span className="stepper__label">{step.label}</span>
              {step.state === "completed" && <span className="visually-hidden">(completado)</span>}
              {step.state === "error" && <span className="visually-hidden">(con error)</span>}
            </>
          );
          return (
            <li key={step.id} className={cx("stepper__step", `stepper__step--${step.state}`)} aria-current={step.state === "current" || step.state === "error" ? "step" : undefined}>
              {step.state === "completed" && onStepClick ? (
                <button type="button" className="stepper__button" onClick={() => onStepClick(step.id)}>
                  {content}
                </button>
              ) : (
                <span className="stepper__button">{content}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
