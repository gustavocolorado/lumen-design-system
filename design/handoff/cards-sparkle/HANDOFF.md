# Handoff: main cards with Clara sparkles → Prism

This file and `insight-cards-reference.html` are the starting point for bringing the visual proposal into the Prism repo with Claude Code. Originally written in Spanish; translated to English.

## How to use it

1. Copy this folder into the kit repo as `design/handoff/cards-sparkle/`.
2. Create a branch: `git checkout -b feat/card-insight-sparkle`.
3. Open Claude Code at the repo root and paste the prompt below.
4. Review the token proposal **before** it writes code: the prompt asks it to stop there.

## Prompt for Claude Code

The prompt was given in Spanish. This is its translation.

```
Read README.md, KIT.md, brand/brand.md, tokens/tokens.json and components/ (especially Banner and the Clara Intelligence variant).
Then read design/handoff/cards-sparkle/HANDOFF.md and open insight-cards-reference.html as the visual reference.

Goal: bring the look of those cards into Prism through tokens and components, not one-off styles.

Step 1 (stop when you finish and wait for my validation):
- Map every color, radius, spacing and shadow in the reference to the closest existing semantic token in tokens.json.
- List what has NO equivalent as a "proposed new token", with light and dark values, a justification and the computed WCAG 2.2 AA contrast.
- Don't modify the logo or the brand palette. If the four-point star clashes with something in brand/brand.md, tell me.

Step 2 (only after I approve):
- Add the approved tokens to tokens/tokens.json following the primitive → semantic structure.
- Create or extend the Card component with the "insight" variant (grid, halo, sparkles, cut-out corner with an action) and document its spec in components/ like the others.
- Respect prefers-reduced-motion, visible focus, touch targets ≥ 24px and accessible roles.
- Write the PR note in design/handoff/cards-sparkle/PR_NOTE.md using the template in HANDOFF.md.
```

## What the reference contains

| Card | Elements |
|---|---|
| Clara Intelligence | Chip with a star, carousel of 4 insights, main text, cut-out corner with an arrow |
| Available balance | Amount, metadata, primary button "Pagar" and secondary "Movimientos" |
| Corporate cards | Status tag, amount used against the limit, progress bar |

The amounts are placeholders (`[SALDO]`, `[GASTO]`, `[LÍMITE]`, `[N]`): replace them with the sample data in `data/`.

## Raw values in the reference (to map to tokens)

| Use | Value | Candidate in Prism |
|---|---|---|
| Page background | `#070B1F` | `bg.canvas` (dark) |
| Card surface | `#0C1230` | `bg.surface` (dark) |
| Card border | `rgba(201,212,255,.08)` | `border.subtle` |
| Main text | `#FFFFFF` | `fg.highEmphasis` |
| Secondary text | `#A9B4D6` (~8.6:1 on the card, estimated by hand) | `fg.lowEmphasis` |
| Primary action | `#1F76FF` | `claraBlue.500` (verify) |
| AI accent | `#9B8CFF` / `#542FF5` | Clara Intelligence color in Banner |
| Focus | `#9B8CFF`, 2px, offset 3px | `border.focus` |
| Card radius | 24px | `radius.xl` or new |
| Chip / button radius | 12px / 16px | existing radii |

## Likely new tokens (need validation)

| Token | Dark value | Why |
|---|---|---|
| `effect.grid.line` | `rgba(155,140,255,.10)`, 32px cell | Texture of the insight variant; a multiple of the 4px grid |
| `effect.glow.strong` / `.soft` | `#3D4BFF` at 75% / 32% | Brand halo; a single token avoids loose gradients |
| `effect.sparkle.color` | `#D6DEFF` | Decorative sparkles (`aria-hidden`), they carry no information |
| `motion.sparkle` | 4.8s ease-in-out, infinite | Slow twinkle; off with `prefers-reduced-motion` |
| `motion.glow` | 14s ease-in-out, alternate | Halo drift; same reduced-motion rule |

Light values are still to be defined. Most likely the grid and the halo lower their opacity or disappear in light.

## PR note template

```
## What changes
- `insight` variant in Card: grid, halo, sparkles and an action in a cut-out corner.

## New tokens
| Token | Light | Dark | Justification | Contrast |

## Reused tokens
- ...

## Accessibility
- Contrast checked with: ...
- Keyboard: carousel and action reachable with Tab, visible focus.
- Motion: animations off with prefers-reduced-motion.

## What I cut / open items
- ...
```
