import { AlertTriangle, CircleAlert, CircleCheck, PencilLine, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "./Icon";
import "./ConfidenceMarker.css";

/**
 * Where a value came from and how much to trust it.
 * - read: Clara Intelligence read it with high confidence.
 * - suggested: Clara filled it from another source (e.g. a saved supplier), not from the document.
 * - review: low confidence or incomplete. The user should check it.
 * - mismatch: a check failed (e.g. totals don't add up). The user must fix or confirm it.
 * - edited: the user changed what Clara read. Clara steps back.
 * - confirmed: the user checked a value Clara flagged and kept it.
 */
export type Provenance = "read" | "suggested" | "review" | "mismatch" | "edited" | "confirmed";

const config: Record<Provenance, { icon: LucideIcon; label: string }> = {
  read: { icon: Sparkles, label: "Leído por Clara" },
  suggested: { icon: Sparkles, label: "Sugerido por Clara" },
  review: { icon: AlertTriangle, label: "Revisa este dato" },
  mismatch: { icon: CircleAlert, label: "No cuadra" },
  edited: { icon: PencilLine, label: "Editado por ti" },
  confirmed: { icon: CircleCheck, label: "Confirmado por ti" },
};

type ConfidenceMarkerProps = {
  provenance: Provenance;
  className?: string;
};

/**
 * Atom, new in Prism. Says that the AI did something, beyond a gradient: an icon and words,
 * so the meaning survives without color. Sits next to a field's label.
 */
export function ConfidenceMarker({ provenance, className }: ConfidenceMarkerProps) {
  const { icon, label } = config[provenance];
  return (
    <span className={cx("confidence-marker", `confidence-marker--${provenance}`, className)}>
      <Icon icon={icon} size="sm" />
      {label}
    </span>
  );
}
