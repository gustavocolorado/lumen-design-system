# ProgressMeter

A [ProgressBar](../src/components/atoms/ProgressBar.tsx) with its text: how much of something is used, with the label and the numbers written out. Use it when the bar needs a name and values next to it. For a bar inside a card that already has its own text (such as StatCard), use the bare ProgressBar.

## Anatomy

- **Row:** the label on the left and the value text on the right, with a 16 px gap between them (`space.4`). They wrap neither side onto the bar.
- **Label:** `label.md`, `fg.highEmphasis`.
- **Value text:** `caption.md`, `fg.mediumEmphasis`, aligned right. Example: `$380,000.00 de $500,000.00`.
- **Bar:** the ProgressBar atom, 8 px (`space.2`) under the row.

## Props

| Prop | Use for |
|---|---|
| `label` | What is measured, e.g. "Línea de crédito utilizada". |
| `valueText` | The numbers in text, e.g. "48 de 48". |
| `value`, `max` | The fill; `max` defaults to 100. |

## Behavior

- The fill is clamped between 0 and 100 %. Its width animates with `motion.*` tokens and is instant under reduced motion.
- The text stays visible at every value; the bar never carries the information alone.

## Where it is used

- Catalog specimen. Candidate for credit line and reconciliation summaries.

## Accessibility

- The bar is a real `progressbar` named by `label`, with `valueText` as `aria-valuetext`, `aria-valuemin`, `aria-valuemax` and `aria-valuenow`.
- The visible row is hidden from assistive tech (`aria-hidden`) because the bar already announces the same text, so it is not read twice.
- Contrast: label on surface and caption on surface reuse the text pairs already checked; the fill is the ProgressBar's, non-text 3:1.
