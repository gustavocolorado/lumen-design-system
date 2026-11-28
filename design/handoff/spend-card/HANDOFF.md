# Spend Card: Home redesign — Handoff

**Status:** Ready for components/v4 PR  
**Branch:** components/v4  
**Date:** 2026-11-28

## Overview

Redesigned the "Gasto por mes" card in Home to be more data-rich and explorable, following the emphasis pyramid (60/30/10) and modern dashboard patterns. The card now shows:

- **Three key metrics** at the top: Total 12 meses, Promedio mensual, Mes más alto
- **A detailed 12-month bar chart** with:
  - Fade look (bars fade downward with a solid cap line)
  - Dashed guide lines at 25% intervals
  - Interactive tooltip (hover or arrow keys to explore)
  - Responsive axis labels (ticks)
  - Explorable with keyboard navigation (Tab, arrow keys announce each month)
- **Responsive layout:** 3-col figures on desktop, 2-col on tablet, 1-col on mobile
- **Responsive typography:** Figures scale fluidly 14px→18px; amounts scale intelligently
- **Chart actions:** Period selector, expand/collapse, and more options

## Tokens Added

### motion.effect.rotate
- **Value:** 6000 (ms)
- **Purpose:** IntelligenceCard rotation interval
- **Replaces:** Hardcoded ROTATE_MS in IntelligenceCard.tsx

## Components Updated

### BarChart (organism)
**New props:**
- `look?: "plain" | "fade"` — Fade look with downward gradient + solid cap
- `dashed?: boolean` — Dashed guide lines instead of solid background grid
- `max?: number` — Top of the scale (defaults to largest value)
- `ticks?: string[]` — Axis labels from 0 to max (5 values, e.g. ["$0", "$500K", …, "$2M"])
- `size?: "sm" | "md" | "lg"` — Plot height (144px / 168px / 216px)
- `tooltip?: boolean` — Tooltip on the highlighted bar
- `explore?: boolean` — Keyboard-explorable with arrow keys; announces each month

**Responsive behavior:**
- Fade bars: `color-mix(in srgb, var(--bar-color) 40%→4%, transparent)` gradient
- Cap line: solid color at bar top for 3:1 contrast
- Near edges: tooltip opens inward to stay inside the card

**Accessibility:**
- Explorable chart: role group, arrow keys, Home/End, polite live region
- Hidden table with full data (screen readers)
- Current period labeled and styled (.bar-chart__label--active)

### StatCard (molecule)
**Updates:**
- `valueSuffix` now appears on its own line (flex-direction: column gap)
- Responsive typography: `clamp(0.875rem, 1.8vw - 0.3rem, 1.15rem)` (14px→18px)
- Maintains Count animation on the main value

## Home Page Updates

### Layout
- **Old:** Grid 2-col (Saldo, Gasto, Línea de crédito)
- **New:** Grid 3-col on desktop, 2-col on tablet (≤1023px), 1-col on mobile (≤639px)

### "Gasto por mes" Card
- **Removed:** Propuesta A (MRR-style summary + 6-month chart)
- **Kept:** Propuesta B (3 figures + 12-month explorable chart)
- Chart shows: Total 12m, Avg monthly, Peak month (with label)
- Full 12-month view with axis ($0–$2M) and keyboard exploration

### Responsive Typography

| Component | Formula | Range |
|---|---|---|
| StatCard amounts | `clamp(0.875rem, 1.8vw - 0.3rem, 1.15rem)` | 14px → 18px |
| Spend card figures | `clamp(0.875rem, 1.6vw - 0.2rem, 1.15rem)` | 14px → 18px |

Figures decrease smoothly as viewport shrinks, never overflow before layout changes (mobile breakpoints).

## CSS Changes

### Moved to Components
- BarChart: fade look, dashed guides, tooltip, explore states → `src/components/organisms/BarChart.css`
- StatCard: responsive value layout, flex column gap → `src/components/molecules/StatCard.css`

### Home.css Cleanup
- Removed Propuesta A styles (spend-summary, spend-delta, period, spend-chart)
- Kept only: home__middle--expanded, home__chart-actions, home__figures, home__figure
- Added media queries: 1023px and 639px breakpoints

## Design System Impact

### New Patterns
- **Fade bar look:** Downward gradient + solid cap → reusable in other charts
- **Explorable chart:** Arrow key navigation + live region → pattern for data exploration
- **Responsive figures:** 3→2→1 layout + fluid typography → pattern for data cards

### No Breaking Changes
- All existing tokens unchanged
- StatCard props optional (valueSuffix still works inline if not passed)
- BarChart props default to "plain" look (backward compatible)

## Testing Checklist

- [ ] BarChart: fade look renders correctly in light/dark
- [ ] BarChart: dashed guides at 25% steps, tooltip opens inward near edges
- [ ] BarChart: keyboard navigation (Tab, Arrow keys, Home, End) announces months
- [ ] StatCard: valueSuffix on own line, doesn't overflow in mobile
- [ ] Home: figures stack 3→2→1 at breakpoints
- [ ] Home: amounts scale fluidly, never overflow
- [ ] Responsive: test at 320px, 768px, 1024px, 1440px
- [ ] Dark mode: tooltip, fade colors, text contrast ≥4.5:1
- [ ] Reduced motion: explore tooltip doesn't animate, carousel pauses

## Notes for Next Phase

- Promote spend-card patterns to other Home sections (once approved)
- Consider fade look for other charts in the app
- Keyboard exploration could extend to other interactive data viz
- Responsive typography pattern could apply to all amounts/figures
