PR note for the insight cards. A record of that change; later decisions may differ (see `docs/`). Originally written in Spanish; translated to English.

## What changes
- `insight` variant in Card: grid, halo, sparkles and an action in a corner, really cut out (`clip-path`).
- `IntelligenceCard` (new organism): Clara Intelligence chip, insight carousel without autoplay and a corner action.
- `StatCard` accepts `insight`, `aside`, `footer`, `actions` and `valueSuffix`.
- `Tag variant="glass"`: the translucent red tag "+12% vs. octubre".
- `ProgressBar` (new atom).
- Home, option A: the layout of `home.png` stays. The AI notice becomes the insight card and the 3 figures take the insight variant, in a dark area (`ThemeScope`) in both modes.
- New spec in `components/card.md`.

## New tokens
| Token | Light | Dark | Justification | Contrast |
|---|---|---|---|---|
| `effect.gridLine` | claraBlue.500 at 6% | skyBlue at 10% | Texture of the insight variant, 32px cells (`space.8`) | decorative, `aria-hidden` |
| `effect.glowStrong` | claraBlue.200 at 45% | claraBlue.450 at 75% | Brand halo, no loose gradients | decorative |
| `effect.glowSoft` | claraBlue.200 at 18% | claraBlue.450 at 32% | Halo of the secondary cards | decorative |
| `effect.sparkle` | claraBlue.300 | claraBlue.100 | Sparkles with no information | 14.4:1 (dark), `aria-hidden` |
| `motion.effect.sparkle` | 4800 ms | same | Slow twinkle; off with reduced motion | — |
| `motion.effect.drift` | 14000 ms | same | Halo drift; same rule | — |
| `glass.critical` | red.500 at 8% | red.400 at 16% | The red tag on the insight card | `fg.critical` 5.32:1 |
| `glass.success` | green.500 at 10% | green.400 at 16% | Same, success | 5.84:1 |
| `glass.info` | cyan.500 at 12% | cyan.400 at 16% | Same, info | 5.85:1 |
| `glass.neutral` | neutral at 10% | navy.100 at 12% | Same, neutral | — |

In the same PR: dark mode moves from the neutral family to navy, to match the side bar (separate commit).

## Reused tokens
- `bg.base` (claraBlue.950) and `bg.surface` (navy.800) instead of `#070B1F` and `#0C1230`.
- `fg.highEmphasis`, `fg.mediumEmphasis` (`#A9B4D6` → navy.100, 11.5:1) and `fg.lowEmphasis` for the dots (5.6:1).
- `border.focus` (claraBlue.400, 6.1:1) instead of the lilac focus.
- `radius.card` (24), `radius.control` (12) and `radius.xl` (16, corner button).
- `intelligence.border` and `intelligence.fg` (spring green) for the chip, instead of lilac.
- `selection.base` for the progress bar (new pair against `bg.highlight`).

## Accessibility
- Contrast checked with `scripts/check-contrast.mjs`: 164/164, plus the table's calculations for the translucent values.
- Keyboard: carousel dots (24 × 24) and corner action (60 × 60) reachable with Tab, with visible focus, `aria-current` on the current insight and a polite `aria-live` on the text.
- Motion: halo and sparkles turn off with `prefers-reduced-motion`.
- axe passes on the catalog, which includes the new pieces.

## What I cut / open items
- **"Pagar" in blue (#1F76FF) with white text** gives 4.12:1 and fails AA, and it also duplicates the page's high-emphasis action. The card's actions stayed at medium and low emphasis ("Agregar fondos", "Ver movimientos").
- **The logo's four-point star** was swapped for a generic sparkle, so the logo isn't redrawn as decoration.
- **The lilac accent** was swapped for the current Clara Intelligence tokens.
- **The card's 8% border** was removed: with the real corner cut it doesn't follow the outline, and the card is set apart by tone.
- **Option B** (changing Home's layout as in the reference) was dropped because it breaks the brief's before and after.
