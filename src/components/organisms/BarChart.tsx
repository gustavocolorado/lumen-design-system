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
  className?: string;
};

/**
 * Organism, new in Prism. Bars in CSS, no chart library: Home needs one simple chart.
 * The bars are decorative for screen readers; the same numbers are in a visually hidden table.
 * Every bar clears 3:1 against the surface (chart.bar), and the current period is also named in text,
 * so it doesn't depend on color.
 */
export function BarChart({ title, data, activeIndex, format, summary, className }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value));
  const active = activeIndex !== undefined ? data[activeIndex] : undefined;
  return (
    <figure className={cx("bar-chart", className)}>
      {summary && active && (
        <figcaption className="bar-chart__summary">
          <span className="bar-chart__summary-label">{active.fullLabel}</span>
          <span className="bar-chart__summary-value">{format(active.value)}</span>
        </figcaption>
      )}
      <div className="bar-chart__plot" aria-hidden="true">
        {data.map((d, i) => (
          <span
            key={d.label}
            className={cx("bar-chart__bar", i === activeIndex && "bar-chart__bar--active")}
            style={{ height: `${(d.value / max) * 100}%`, "--bar-index": i } as React.CSSProperties}
            title={`${d.fullLabel}: ${format(d.value)}`}
          />
        ))}
      </div>
      <div className="bar-chart__labels" aria-hidden="true">
        {data.map((d, i) => (
          <span key={d.label} className={cx("bar-chart__label", i === activeIndex && "bar-chart__label--active")}>
            {d.label}
          </span>
        ))}
      </div>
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
