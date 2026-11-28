import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import "./Table.css";

export type Column<Row> = {
  key: string;
  header: string;
  /** Amounts align right in tables. */
  align?: "start" | "end";
  render: (row: Row) => ReactNode;
};

type TableProps<Row> = {
  caption: string;
  /** Hide the caption visually when a heading above already names the table. */
  captionHidden?: boolean;
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  className?: string;
};

/**
 * Organism. Records in rows. A real <table> with a caption and column headers.
 * Selection and pinned columns from the full spec are cut: Home doesn't use them.
 */
export function Table<Row>({ caption, captionHidden, columns, rows, rowKey, className }: TableProps<Row>) {
  return (
    <div className={cx("table-wrap", className)}>
      <table className="table">
        <caption className={captionHidden ? "visually-hidden" : "table__caption"}>{caption}</caption>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col" className={cx(c.align === "end" && "table__cell--end")}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((c) => (
                <td key={c.key} className={cx(c.align === "end" && "table__cell--end")}>
                  {c.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
