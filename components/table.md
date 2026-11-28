# Table

Records with shared columns.

## Structure

| Part | Value |
|---|---|
| Header | `caption.lg`, `fg.mediumEmphasis`, `bg.highlight` |
| Row | 52 tall, `body.md`, 1px `border.base` between rows |
| Hover | `bg.hover` |
| Selected row | `bg.selected` |

## Content

- Amounts align right with tabular figures: `$1,200.50`.
- Dates: `05 nov 2026`.
- Statuses use Tag.
- An empty field shows `--`.

## Behavior

- When the table is the main content of the page, it runs edge to edge and its headers stay pinned under the top bar.
- Selecting rows shows an Action Bar at the bottom with the count and the bulk actions.
- Clicking a row opens its detail in a Side Sheet.
- With no rows, show an Empty State inside the table, with the headers still visible.
- While loading, show skeleton rows, not a spinner.
