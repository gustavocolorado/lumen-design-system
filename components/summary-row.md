# SummaryRow

One label and value pair of a SummaryList: what the person is about to confirm.

**Level:** molecule · **Code:** `src/components/molecules/SummaryRow.tsx` · **Figma:** `SummaryRow`

## Anatomy

A label (`body.md`, `fg.mediumEmphasis`) and a value (`label.md`, `fg.highEmphasis`) at the two ends of a row, with a rule (`border.subtle`) under every row but the last.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | required | What the value is |
| `value` | `ReactNode` | required | Already formatted |
| `emphasis` | `boolean` | `false` | The value takes `amount.lg`. Use it once, for the total |

## Accessibility

- It renders a `dt` and a `dd`, so it has to sit inside a `dl`. Use SummaryList, which provides it.
