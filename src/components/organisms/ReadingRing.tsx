import { useId } from "react";
import { cx } from "../../lib/cx";
import { Halo } from "../atoms/Halo";
import "./ReadingRing.css";

type ReadingRingProps = {
  /** 0-100 */
  percent: number;
  /** What Clara is doing now, e.g. "Leyendo los conceptos". Announced politely when it changes. */
  status: string;
  /** Accessible name of the progressbar, e.g. "Lectura de la factura". */
  label: string;
  done?: boolean;
  /** Bump it when a reading finishes so the light sweeps once. */
  cue?: number;
  className?: string;
};

/**
 * Organism, new in Prism (exploration for the invoice flow). The compact form of ReadingProgress:
 * the gradient fills a ring as Clara reads; while it works the Halo light orbits, when it finishes
 * the light sweeps once and stops. The number and the status are text, so nothing depends on the ring.
 */
export function ReadingRing({ percent, status, label, done = false, cue, className }: ReadingRingProps) {
  const labelId = useId();
  const value = Math.round(percent);
  return (
    <div className={cx("reading-ring", done && "reading-ring--done", className)}>
      <Halo shape="pill" mode={done ? "sweep" : percent > 0 ? "orbit" : "rest"} cue={cue} glow={percent > 0}>
        <div
          className="reading-ring__dial"
          role="progressbar"
          aria-labelledby={labelId}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          style={{ "--reading-percent": value } as React.CSSProperties}
        >
          <span className="reading-ring__track" aria-hidden="true" />
          <span className="reading-ring__fill" aria-hidden="true" />
          <span className="reading-ring__value" aria-hidden="true">
            {value}
            <span className="reading-ring__unit">%</span>
          </span>
        </div>
      </Halo>
      <p id={labelId} className="reading-ring__label">
        {label}
      </p>
      <p className="reading-ring__status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
