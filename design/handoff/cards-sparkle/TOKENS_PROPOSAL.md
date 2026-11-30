# Sparkle cards → Prism · Step 1: token mapping

Status when written: **waiting for validation**. Neither `tokens.json` nor any component had been touched for this proposal. Originally written in Spanish; translated to English.
Contrast computed with the WCAG 2.2 formula on Prism's dark values at that time (already navy, commit `b189fbf`).

## 1. Reference values → existing tokens

| Use | Reference | Prism token (dark) | Value | Contrast |
|---|---|---|---|---|
| Page background | `#070B1F` | `bg.base` | `claraBlue.950` #000D24 | — |
| Card surface | `#0C1230` | `bg.surface` | `navy.800` #0D182D | — |
| Card border | `rgba(201,212,255,.08)` | `border.subtle` | `navy.700` #19253E | decorative |
| Main text | `#FFFFFF` | `fg.highEmphasis` | white | 17.71:1 |
| Secondary text | `#A9B4D6` | `fg.mediumEmphasis` | `navy.100` #CFD0D3 | 11.48:1 |
| Inactive carousel dots | `#7C86AD` | `fg.lowEmphasis` | `navy.300` #8A919E | 5.59:1 (≥3:1 UI) |
| Primary action "Pagar" | `#1F76FF` + white text | `primary.base` + `fg.onPrimary` | spring green + navy | 12.4:1 (the reference gives **4.12:1 and fails AA**) |
| Secondary action "Movimientos" | white border 18% | `Button variant="secondary"` | `border.control` navy.300 | 5.59:1 |
| AI accent (chip, star) | `#9B8CFF` / `#542FF5` | `intelligence.border` / `intelligence.fg` | spring green #86EA63 | 11.78:1 |
| Focus | `#9B8CFF`, 2px, offset 3px | `border.focus` | `claraBlue.400` #5C98F4, 2px | 6.12:1 |
| Card radius | 24px | `radius.card` | 24 | — |
| Chip radius | 12px | `radius.control` | 12 | — |
| Corner button radius | 16px | `radius.xl` (scale) | 16 | — |
| Progress bar | `#1F76FF → #9B8CFF` | `gradient.intelligence`, or `chart.bar` if it isn't AI | — | decorative; the amount is in text |
| Green tag "[N] activas" | 14% tint + `#7FE3AE` | see the new tag below | — | 5.84:1 |

## 2. Proposed new tokens

| Token | Light | Dark | Why | Contrast |
|---|---|---|---|---|
| `effect.grid.line` | `claraBlue.500` at 6% | `brand.skyBlue` at 10% | Texture of the insight variant, 32px cell (`space.8`, a multiple of 4). In brand blue, not lilac | decorative (1.22:1), `aria-hidden` |
| `effect.glow.strong` / `.soft` | `claraBlue.200` at 45% / 18% | `claraBlue.450` at 75% / 32% | Brand halo; one token instead of loose gradients. The reference uses `#3D4BFF`, close to Clara's blue | decorative |
| `effect.sparkle` | `claraBlue.300` | `claraBlue.100` #DBE9FE | Decorative sparkles, no information | 14.42:1, `aria-hidden` |
| `motion.effect.sparkle` | 4800 ms ease-in-out, infinite | same | Slow twinkle; off with `prefers-reduced-motion` | — |
| `motion.effect.drift` | 14000 ms ease-in-out, alternate | same | Halo drift; same rule | — |
| `tag.glass.{critical,success,info,neutral}` (background) | — (light uses the current Tag) | the status's 400 color at 16% on the card | **The red tag you asked for:** a translucent tag that blends into the dark card, like the green one in the reference | critical `red.400` 5.32:1 · success `green.400` 5.84:1 · info `cyan.400` 5.85:1 |

## 3. Clashes with the brand and with earlier decisions

1. **The four-point star.** The reference's path is the star in Clara's logo. `brand.md` says the logo isn't redrawn. Using it as a decorative sparkle, repeated and scaling, reads as redrawing or breaking up the logo. **Proposal:** use a generic sparkle (lucide's `Sparkle`, a single star) and keep the AI spark only in the "Clara Intelligence" chip.
2. **"Pagar" in blue.** It clashes with the emphasis pyramid (the only high-emphasis action is green) and it also fails AA (4.12:1). **Proposal:** `primary`.
3. **Lilac AI accent.** We had already moved Clara Intelligence to the yellow → blue light and spring green. **Proposal:** chip and star with the current `intelligence.*` tokens.
4. **Cut-out corner.** The reference fakes it by painting a square in the page color over the card. That breaks on any other background, for example in light mode. **Proposal:** cut it for real with a `mask` on the card, so what's behind shows through.
5. **Home layout.** The brief asks for the before and after of `home.png` **without changing the layout**. The reference proposes a different row (a wide AI card and two cards). See the options below.
6. **Light mode.** The reference only exists in dark.

## 4. How it would fit in Home (decision pending at the time)

- **Option A (recommended, follows the brief):** the layout doesn't change. The AI notice becomes the **insight** card (full width, with a carousel: "clasificó 128 gastos", "6 sugerencias por confirmar", "gasto +12% vs. octubre", "Papelería Lumbre vence 08 nov"). The 3 StatCards take the insight variant:
  - **Saldo disponible:** `$485,320.18`, "Cuenta Clara •• 4417", with "Pagar" and "Movimientos".
  - **Gasto de noviembre:** `$1,284,560.40` and the **red glass tag "+12% vs. octubre"** at the top right.
  - **Línea de crédito:** `$380,000.00` used of `$500,000.00`, with a progress bar (76%) and `$120,000.00` available.
- **Option B (same as the reference):** a wide AI insight card + balance + credit line in one row. It changes Home's layout and breaks the brief's before and after.
- **Light mode:** the insight cards stay in a dark area (`ThemeScope`), like the AI notice does today. That makes them the page's "30% navy". Alternative: they follow the theme and in light the grid and halo are lowered, with the light values in the table.
