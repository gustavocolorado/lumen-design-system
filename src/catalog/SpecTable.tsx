import { useId, type ReactNode } from "react";

export type SpecRow = {
  /** Bold name of the variant, size or state: "primary", "sm", "Disabled". */
  name: string;
  /** The prop or value behind the name, shown in code: `variant="primary"`. */
  code?: string;
  /** A live example. Leave it out when the row can't be shown at rest (hover, pressed, focus). */
  preview?: ReactNode;
  /** What to say instead of an example, when there is none. Defaults to "On interaction". */
  noPreview?: string;
  /** What it is and when to use it. */
  description: ReactNode;
};

/**
 * Catalog only. One group of a component's options as a table: example, name, description.
 * The same shape for variants, sizes, states and content, so every component reads the same way.
 */
export function SpecTable({ title, nameHeader, rows, wide }: { title: string; nameHeader: string; rows: SpecRow[]; wide?: boolean }) {
  const id = useId();
  // In wide mode the example sits under the name and description, using the full width. The explicit roles keep
  // the table semantics when CSS changes how the rows are laid out.
  const r = wide
    ? { table: "table", rowgroup: "rowgroup", row: "row", colhead: "columnheader", rowhead: "rowheader", cell: "cell" }
    : ({} as Record<string, undefined>);
  return (
    <div className="spec-group">
      <h4 id={id} className="spec-group__title">
        {title}
      </h4>
      <div className="spec-table__scroll">
        <table className={wide ? "spec-table spec-table--wide" : "spec-table"} aria-labelledby={id} role={r.table}>
          <thead role={r.rowgroup}>
            <tr role={r.row}>
              <th scope="col" className="spec-table__preview-head" role={r.colhead}>
                Example
              </th>
              <th scope="col" className="spec-table__name-head" role={r.colhead}>{nameHeader}</th>
              <th scope="col" role={r.colhead}>Description</th>
            </tr>
          </thead>
          <tbody role={r.rowgroup}>
            {rows.map((row) => (
              <tr key={row.name} role={r.row}>
                <td className="spec-table__preview" lang="es-MX" role={r.cell}>
                  {row.preview ?? <span className="spec-table__none">{row.noPreview ?? "On interaction"}</span>}
                </td>
                <th scope="row" className="spec-table__name" role={r.rowhead}>
                  {row.name}
                  {row.code && <code className="spec-table__code">{row.code}</code>}
                </th>
                <td className="spec-table__description" role={r.cell}>{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Catalog only. A titled block for a live example that is too wide for a table cell (forms, banners, charts). */
export function SpecGroup({ title, description, children }: { title: string; description?: ReactNode; children: ReactNode }) {
  const id = useId();
  return (
    <section className="spec-group" aria-labelledby={id}>
      <h4 id={id} className="spec-group__title">
        {title}
      </h4>
      {description && <p className="spec-group__description">{description}</p>}
      <div className="spec-group__stage">{children}</div>
    </section>
  );
}
