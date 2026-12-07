import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { cx } from "../../lib/cx";
import "./BarChart.css";

export type BarDatum = { label: string; fullLabel: string; value: number };

type BarChartProps = {
  /** Describes what the chart shows, e.g. "Gasto por mes, últimos 12 meses". */
  title: string;
  data: BarDatum[];
  /** Index of the bar to highlight (the current period). */
  activeIndex?: number;
  format: (value: number) => string;
  /** Show the active period and its amount above the bars. */
  summary?: boolean;
  /** Dashed guides at 25% steps instead of solid lines. */
  dashed?: boolean;
  /** Top of the scale. Defaults to the largest value; pass a round number to label the axis. */
  max?: number;
  /** Axis labels from 0 to max at 25% steps (5 values), e.g. ["$0", "$500K", …, "$2M"]. */
  ticks?: string[];
  /** Plot height. */
  size?: "sm" | "md" | "lg";
  /** A tooltip on the highlighted bar. With `explore` it follows the mouse and the arrow keys. */
  tooltip?: boolean;
  explore?: boolean;
  className?: string;
};

/**
 * Organism, new in Lux. Bars in CSS, no chart library: Home needs one simple chart.
 * The bars are decorative for screen readers; the same numbers are in a visually hidden table.
 * Every bar clears 3:1 against the surface (its cap line, in chart.bar), and the current
 * period is also named in text, so it doesn't depend on color. With `explore`, the plot takes focus and
 * the arrow keys move the tooltip, so sighted keyboard users can read every month too.
 */
export function BarChart({
  title,
  data,
  activeIndex,
  format,
  summary,
  dashed = false,
  max: maxProp,
  ticks,
  size = "md",
  tooltip = false,
  explore = false,
  className,
}: BarChartProps) {
  const max = maxProp ?? Math.max(...data.map((d) => d.value));
  const active = activeIndex !== undefined ? data[activeIndex] : undefined;
  const [pointed, setPointed] = useState<number | null>(null);
  const shown = pointed ?? activeIndex;
  const shownDatum = shown !== undefined ? data[shown] : undefined;

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const at = shown ?? 0;
    if (e.key === "ArrowRight") setPointed(Math.min(data.length - 1, at + 1));
    else if (e.key === "ArrowLeft") setPointed(Math.max(0, at - 1));
    else if (e.key === "Home") setPointed(0);
    else if (e.key === "End") setPointed(data.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <figure
      className={cx("bar-chart", `bar-chart--${size}`, dashed && "bar-chart--dashed", className)}
    >
      {summary && active && (
        <figcaption className="bar-chart__summary">
          <span className="bar-chart__summary-label">{active.fullLabel}</span>
          <span className="bar-chart__summary-value">{format(active.value)}</span>
        </figcaption>
      )}
      {/* On a narrow chart this line replaces the tooltip, which would cover the neighboring bars.
          Screen readers already get the same values from the live region and the table. */}
      {tooltip && !summary && shownDatum && (
        <div className="bar-chart__summary bar-chart__readout" aria-hidden="true">
          <span className="bar-chart__summary-label">{shownDatum.fullLabel}</span>
          <span className="bar-chart__summary-value">{format(shownDatum.value)}</span>
        </div>
      )}
      <div className="bar-chart__frame">
        {ticks && (
          <div className="bar-chart__ticks" aria-hidden="true">
            {[...ticks].reverse().map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        )}
        <div className="bar-chart__area">
          <div
            className="bar-chart__plot"
            aria-hidden={explore ? undefined : true}
            role={explore ? "group" : undefined}
            aria-label={explore ? `${title}. Usa las flechas para recorrer los meses.` : undefined}
            tabIndex={explore ? 0 : undefined}
            onKeyDown={explore ? onKey : undefined}
            onMouseLeave={() => setPointed(null)}
            onBlur={() => setPointed(null)}
          >
            {dashed && (
              <span className="bar-chart__guides" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            )}
            {data.map((d, i) => {
              const h = `${(d.value / max) * 100}%`;
              return (
                <span key={d.label} className="bar-chart__col" onMouseEnter={explore ? () => setPointed(i) : undefined} aria-hidden="true">
                  <span
                    className={cx("bar-chart__bar", i === activeIndex && "bar-chart__bar--active", explore && i === shown && "bar-chart__bar--shown")}
                    style={{ height: h, "--bar-index": i } as CSSProperties}
                    title={tooltip ? undefined : `${d.fullLabel}: ${format(d.value)}`}
                  />
                  {tooltip && i === shown && (
                    <span className="bar-chart__tooltip" style={{ bottom: h }}>
                      <span className="bar-chart__tooltip-dot" />
                      {d.label} · {format(d.value)}
                    </span>
                  )}
                </span>
              );
            })}
          </div>
          <div className="bar-chart__labels" aria-hidden="true">
            {data.map((d, i) => (
              <span key={d.label} className={cx("bar-chart__label", i === activeIndex && "bar-chart__label--active")}>
                {d.label}
              </span>
            ))}
          </div>
        </div>
      </div>
      {explore && pointed !== null && (
        <p className="visually-hidden" aria-live="polite">
          {data[pointed].fullLabel}: {format(data[pointed].value)}
        </p>
      )}
      <table className="visually-hidden">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Periodo</th>
            <th scope="col">Monto</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}>
              <th scope="row">{d.fullLabel}</th>
              <td>{format(d.value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
