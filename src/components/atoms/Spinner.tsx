import { cx } from "../../lib/cx";
import "./Spinner.css";

type SpinnerProps = {
  size?: "sm" | "md" | "lg";
  /** Announced to screen readers. Pass null when a parent already announces the busy state. */
  label?: string | null;
  className?: string;
};

/** Atom. Short waits inside a control. Use Skeleton when the shape of the content is known. */
export function Spinner({ size = "md", label = "Cargando", className }: SpinnerProps) {
  return (
    <span className={cx("spinner", `spinner--${size}`, className)} role={label ? "status" : undefined}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="9" fill="none" strokeWidth="2.5" className="spinner__track" />
        <circle cx="12" cy="12" r="9" fill="none" strokeWidth="2.5" className="spinner__arc" pathLength="100" />
      </svg>
      {label && <span className="visually-hidden">{label}</span>}
    </span>
  );
}
