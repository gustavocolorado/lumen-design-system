# Card

A surface that groups related content: `bg.surface`, `radius.card` and `shadow.card`, no border. Don't nest cards.

## Variants

| Variant | Surface | Use for |
|---|---|---|
| default | `bg.surface`, `shadow.card` | Sections and grouped content |
| insight | `bg.surface` plus a grid (`effect.gridLine`), a halo (`effect.glowStrong` / `effect.glowSoft`) and sparkles (`effect.sparkle`) | The key cards at the top of a page: Clara's insight and the main numbers |

`insight` is designed for a dark theme scope (`ThemeScope theme="dark"`), where it reads as the page's 30% navy. It also works in light, with the lighter effect values.

## Insight options

| Option | Values | Notes |
|---|---|---|
| `focus` | top-right, bottom-right, bottom-left, top-left | Where the grid fades out from and where the halo sits |
| `glow` | soft (default), strong | One strong card per page at most |
| `sparkles` | positions in %, size sm/md, delay | Decorative. Use 1 to 3 per card, staggered so they don't twinkle together |
| `cornerAction` | label, icon, onClick | The card's single action, in a corner cut out of the card (real `clip-path`, so the page behind shows through) |

## Built on it

- **IntelligenceCard** (organism): sparkle chip "Clara Intelligence", one sentence per insight, dots to move between insights and the corner action.
- **StatCard** with `insight`: label on top, the number and its context at the bottom. Optional `aside` (e.g. a glass Tag), `footer` (e.g. a ProgressBar) and `actions`.
- **Tag** `variant="glass"`: translucent status tint (`glass.*`) that lets the insight surface through; text keeps the status color.
- **ProgressBar** (atom): a real progressbar; the numbers are always in text next to it.

## Guidelines

- Grid, halo and sparkles are `aria-hidden` and carry no information.
- Sparkles use a generic four-point sparkle, not the Clara logo's star: the logo isn't redrawn or repeated as decoration.
- Actions inside insight cards follow the emphasis pyramid: the page keeps its one high-emphasis action, so card actions are medium or low.
- The corner action needs an `aria-label` that says where it goes ("Revisar sugerencias de Clara").
- Insights never autoplay: they change only when the user picks a dot, and the text is announced politely.

## Accessibility

- Contrast on the dark insight surface (`navy.800`): text 17.7:1, secondary text 11.5:1, carousel dots and outlines 5.6:1, glass tags 5.3:1 (critical) to 5.9:1, sparkles 8.2:1 (springGreen).
- Contrast in light mode: sparkles 7.8:1 (claraBlue.600 on white).
- Targets: carousel dots are 24 × 24 px, the corner action is 60 × 60 px. Both show the `border.focus` ring.
- Motion: the halo drifts (`motion.effect.drift`, 14 s) and the sparkles twinkle (`motion.effect.sparkle`, 4.8 s). With `prefers-reduced-motion` both stop.
- Sparkles use `color-effect-sparkle` (light: `claraBlue.600` #00449D, dark: `brand.springGreen` #86EA63) for high visibility in both modes.
