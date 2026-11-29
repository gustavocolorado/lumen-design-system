import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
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
 * Keyboard: the table body is one Tab stop, and the unit is the record (row). Up and Down move between rows,
 * Home and End go to the first and last row. The focused row shows the focus ring, so a record is selected as a whole.
 * Selection and pinned columns from the full spec are cut: Home doesn't use them.
 */
export function Table<Row>({ caption, captionHidden, columns, rows, rowKey, className }: TableProps<Row>) {
  const [active, setActive] = useState(0);
  const rowEls = useRef(new Map<number, HTMLTableRowElement>());
  const lastRow = Math.max(rows.length - 1, 0);

  const go = (r: number) => {
    const next = Math.min(Math.max(r, 0), lastRow);
    setActive(next);
    rowEls.current.get(next)?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTableSectionElement>) => {
    const moves: Record<string, () => void> = {
      ArrowDown: () => go(active + 1),
      ArrowUp: () => go(active - 1),
      Home: () => go(0),
      End: () => go(lastRow),
    };
    const move = moves[e.key];
    if (!move) return;
    e.preventDefault();
    move();
  };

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
        <tbody onKeyDown={onKeyDown}>
          {rows.map((row, r) => (
            <tr
              key={rowKey(row)}
              ref={(el) => {
                if (el) rowEls.current.set(r, el);
                else rowEls.current.delete(r);
              }}
              tabIndex={active === r ? 0 : -1}
              onFocus={() => setActive(r)}
            >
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
