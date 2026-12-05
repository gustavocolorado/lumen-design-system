import { Check, CircleAlert } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import { Spinner } from "../atoms/Spinner";
import "./StepMarker.css";

export type StepMarkerState = "done" | "active" | "pending" | "failed";

type StepMarkerProps = {
  state: StepMarkerState;
  className?: string;
};

/**
 * Molecule. The 20 px round mark of one step: a check when done, a Spinner while active,
 * an empty ring while pending and an alert when it failed. It is decorative: the step's
 * text always sits next to it and carries the state for assistive tech.
 */
export function StepMarker({ state, className }: StepMarkerProps) {
  return (
    <span className={cx("step-marker", `step-marker--${state}`, className)} aria-hidden="true">
      {state === "done" && <Icon icon={Check} size="sm" />}
      {state === "active" && <Spinner size="sm" label={null} />}
      {state === "failed" && <Icon icon={CircleAlert} size="sm" />}
    </span>
  );
}
