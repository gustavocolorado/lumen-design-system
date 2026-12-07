# BarChart

A simple, responsive bar chart for spending data: 12 months with fade bars, dashed guides, an optional tooltip, and keyboard navigation. No chart library—everything is CSS and React.

## Usage

The chart needs:
- **Data**: array of `{ label, fullLabel, value }` (e.g., 12 months)
- **Format**: function to display values (e.g., `(v) => "$" + v.toFixed(0)`)
- **Active index**: which bar to highlight (usually the current period)

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | — | Describes the chart; used by screen readers |
| `data` | `BarDatum[]` | — | `{ label, fullLabel, value }`. Label is short (e.g., "nov"), fullLabel is spoken (e.g., "noviembre 2026") |
| `activeIndex` | number | — | Index to highlight (usually data.length - 1) |
| `format` | (value) => string | — | Formats values in tooltips and live region (e.g., `(v) => "$" + Math.round(v / 1e3) + "K"`) |
| `summary` | boolean | false | Show active period and amount above bars |
| `dashed` | boolean | false | Dashed guides at 25% intervals instead of solid grid |
| `max` | number | max value | Top of the scale; pass a round number for nicer labels |
| `ticks` | string[] | — | Axis labels (5 values, e.g., `["$0", "$500K", "$1M", "$1.5M", "$2M"]`) |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Plot height: 144px / 168px / 216px |
| `tooltip` | boolean | false | Show tooltip on the highlighted bar |
| `explore` | boolean | false | Keyboard navigation: Tab to chart, arrow keys to move, announces in live region |
| `className` | string | — | Custom class |

## Look

Bars fade downward (40% → 4% opacity) under a solid cap line. The cap carries 3:1 contrast (not color alone). There is a single look: the earlier solid `plain` look was never used and was removed to match Figma.

## Guides

- **Solid** (default): light continuous grid at 25% intervals
- **Dashed**: dashed lines at 25% intervals; more airy

## Keyboard Navigation (with `explore`)

- **Tab**: focus the chart (`role="group"`)
- **Arrow Left/Right**: previous/next month
- **Home/End**: first/last month
- **Screen reader**: announces `"nov: $1,284,560.40"` in a live region

## Responsiveness

- Plot height shrinks on mobile (via `--bar-chart-h` CSS variable)
- Bars stay visible at all widths
- Tooltip opens inward near edges (never clipped)
- Below 400px of chart width a line above the plot (period and amount) replaces the tooltip, so it never covers the bars; it follows the same month the tooltip would
- Below 400px of chart width every bar stays, thinner, with a 4px gap, and every other month is named, counting from the last one
- The columns can shrink below their label (`minmax(0, 1fr)`), so the chart never overflows its card

## Accessibility

- **Screen readers**: visible data as a hidden `<table>`
- **Keyboard users**: arrow keys + live region for exploration
- **Color not alone**: the cap lines are solid for contrast; current bar is also labeled in text
- **Reduced motion**: chart draws without animations
- **Touch**: bars ≥40px wide at sm size; near 24×24 target

## Example

```tsx
import { BarChart, type BarDatum } from "./BarChart";

const months: BarDatum[] = [
  { label: "nov", fullLabel: "noviembre 2026", value: 1284560 },
  { label: "dec", fullLabel: "diciembre 2026", value: 1450000 },
  // …
];

export function SpendCard() {
  return (
    <BarChart
      title="Gasto por mes, últimos 12 meses"
      data={months}
      activeIndex={months.length - 1}
      format={(v) => "$" + (v / 1e6).toFixed(1) + "M"}
      dashed
      tooltip
      explore
      max={2000000}
      ticks={["$0", "$500K", "$1M", "$1.5M", "$2M"]}
      size="lg"
    />
  );
}
```

## Design Tokens

- **Bars**: `chart.bar`, `chart.barActive` (navy 900 light, springGreen dark)
- **Guides**: `chart.grid` (neutral 300 light, navy 700 dark)
- **Tooltip**: `bg.inverse` (white), `fg.on-inverse` (navy 900)
- **Motion**: bars grow on mount (token motion.effect); no animation under reduced motion

## Related

- **Card** — wraps charts and other content
- **StatCard** — displays key metrics alongside a chart
