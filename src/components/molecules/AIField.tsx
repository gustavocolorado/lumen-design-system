import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { cx } from "../../lib/cx";
import { Button } from "../atoms/Button";
import { Halo } from "../atoms/Halo";
import { ConfidenceMarker, type Provenance } from "../atoms/ConfidenceMarker";
import { Input, type ControlStatus } from "../atoms/Control";
import { CurrencyInput } from "./CurrencyInput";
import { Field, type FieldStatus } from "./Field";
import "./AIField.css";

type Suggestion = {
  /** What Clara proposes, in words: "Transportes Cerro Alto tiene el RFC TCA210407Q52 en tus proveedores." */
  text: ReactNode;
  actionLabel: string;
  onAccept: () => void;
};

type Common = {
  label: string;
  /** Control id, so a ValidationSummary can move focus here. */
  id?: string;
  provenance: Provenance;
  /** Why the field needs attention, and what to do. */
  message?: ReactNode;
  helper?: ReactNode;
  suggestion?: Suggestion;
  required?: boolean;
  /** Plays the reveal when the field first appears while Clara reads. Index staggers fields. */
  revealIndex?: number;
  inputMode?: "text" | "numeric";
  className?: string;
};

type TextField = Common & { kind?: "text" | "date"; value: string; onChange: (value: string) => void };
type MoneyField = Common & { kind: "money"; value: number | null; onChange: (value: number | null) => void };

const controlStatus: Record<Provenance, ControlStatus> = {
  read: "intelligence",
  suggested: "intelligence",
  review: "warning",
  mismatch: "error",
  edited: "default",
  confirmed: "default",
};
const fieldStatus: Record<Provenance, FieldStatus> = {
  read: "default",
  suggested: "default",
  review: "warning",
  mismatch: "error",
  edited: "default",
  confirmed: "default",
};

/**
 * Molecule, new in Prism. A Field whose value Clara Intelligence read.
 * It shows where the value came from (ConfidenceMarker), tints values nobody has checked yet,
 * escalates to warning or error when confidence is low or a check fails, and can offer a fix.
 * Editing the value hands it to the user: provenance becomes "edited" (the screen decides that).
 *
 * Luz de IA, by emphasis: a value Clara reads (low) gets one beam of light along its outline as it
 * arrives, then nothing; a value Clara suggests (medium) keeps a lit ring until the user confirms or
 * edits it, and the light sweeps again when a suggestion is accepted. Review and mismatch carry no
 * light: the status color speaks. The light skips the notch where the floated label sits.
 */
export function AIField(props: TextField | MoneyField) {
  const { label, id, provenance, message, helper, suggestion, required, revealIndex, inputMode, className } = props;
  const status = controlStatus[provenance];
  // The suggestion button disappears once accepted; focus moves to the field so keyboard users aren't dropped.
  const controlId = useRef<string>("");

  const lit = provenance === "suggested" ? "suggested" : provenance === "read" && revealIndex !== undefined ? "revealed" : null;
  const [notch, setNotch] = useState<{ left: number; width: number }>();
  useLayoutEffect(() => {
    if (!lit) return;
    const legend = document.getElementById(controlId.current)?.closest(".field__box")?.querySelector<HTMLElement>(".field__legend");
    if (!legend) return;
    const measure = () => setNotch({ left: legend.offsetLeft, width: legend.offsetWidth });
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(legend);
    return () => ro.disconnect();
  }, [lit]);
  const revealDelay = `calc(${revealIndex ?? 0} * var(--motion-intelligence-stagger) + var(--motion-intelligence-reveal))`;

  return (
    <Field
      label={label}
      id={id}
      labelAddon={<ConfidenceMarker provenance={provenance} />}
      helper={helper}
      message={message}
      status={fieldStatus[provenance]}
      required={required}
      className={cx("ai-field", revealIndex !== undefined && "ai-field--reveal", lit === "suggested" && "ai-field--lit", className)}
      style={revealIndex !== undefined ? ({ "--reveal-index": revealIndex } as CSSProperties) : undefined}
      footer={
        suggestion && (
          <div className="ai-field__suggestion">
            <Sparkles aria-hidden="true" width={16} height={16} className="ai-field__suggestion-icon" />
            <p className="ai-field__suggestion-text">{suggestion.text}</p>
            <Button
              size="sm"
              variant="tonal"
              onClick={() => {
                suggestion.onAccept();
                requestAnimationFrame(() => document.getElementById(controlId.current)?.focus());
              }}
            >
              {suggestion.actionLabel}
            </Button>
          </div>
        )
      }
    >
      {(control) => {
        controlId.current = control.id;
        const box = (
          <div className="ai-field__control">
            {props.kind === "money" ? (
              <CurrencyInput {...control} status={status} value={props.value} onValueChange={props.onChange} />
            ) : (
              <Input
                {...control}
                status={status}
                type={props.kind === "date" ? "date" : "text"}
                inputMode={inputMode}
                value={props.value}
                onChange={(e) => props.onChange(e.target.value)}
              />
            )}
          </div>
        );
        // Always wrapped, so the input never remounts when the light turns on or off (focus stays put).
        return (
          <Halo
            shape="control"
            mode={lit ? "sweep" : "rest"}
            cue={lit === "suggested" ? String(props.value) : undefined}
            ring={lit === "suggested"}
            glow={lit === "suggested"}
            delay={lit === "revealed" ? revealDelay : undefined}
            notch={lit ? notch : undefined}
          >
            {box}
          </Halo>
        );
      }}
    </Field>
  );
}
