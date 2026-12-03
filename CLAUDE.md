# Lux evolution: instructions for Claude

Case study: evolve Lux, Lumen's design system, so it feels modern and less like old-school fintech without losing accessibility. The brief is in `docs/case-study.md`; the kit's map is in `docs/kit.md`. Read `brand/brand.md` and `brand/voice-and-tone.md` before touching UI or copy.

## What is fixed

- The logo (`brand/logo.svg`, `brand/logo-white.svg`): never redraw, recolor or stretch it.
- The brand palette in `brand/brand.md`. New colors are allowed only as tints or shades of those families, and must be justified.
- The kit as it arrived is tagged `baseline`. Docs, specs, screens and data in the kit are reference material: don't edit them, except `tokens/tokens.json`, which is the system's source of truth and evolves in place.

## Tokens

- `tokens/tokens.json` is the single source. Two layers: `primitive` (raw values) and `semantic` (meaning, with `light` and `dark`).
- Generated files (`src/styles/tokens.css`, native outputs) come from `npm run tokens`. Never edit them by hand.
- Product code uses **semantic tokens only**, as CSS variables. No hex values, raw px for color/spacing/radius, or primitive references in components or screens.
- If a screen needs a value that doesn't exist, add a semantic token or a component variant. A one-off style in a screen is a bug.
- Every new or changed color pair needs its contrast checked (4.5:1 text, 3:1 large text and non-text UI) before it lands.

## Components

- Whenever you create, change or review a component, use the `component-check-skill` (`.claude/skills/component-check-skill/`) and follow its steps in order. Run its `check-component.mjs` on the component before the PR.
- Specs live in `components/*.md`. Implementations live in `src/components/`, one folder per component.
- A component the flow needs that isn't in the kit gets designed as a Lux component (spec + implementation), not built inside a screen.
- Every interactive component works with the keyboard, shows a visible focus ring (`border.focus`), and exposes the right role and name.

## Accessibility (WCAG 2.2 AA)

- Keyboard first: logical tab order, no traps, Escape closes overlays.
- Never rely on color alone: status always has text or an icon with a label.
- Motion uses the `motion.*` tokens and respects `prefers-reduced-motion` (replace movement with an instant change or a fade).
- Live updates the user must know about (AI reading progress, errors) are announced through `aria-live`.
- Targets at least 24x24 px.

## Copy (Spanish, Mexico)

- Follow `brand/voice-and-tone.md`: "tú", no emojis, buttons are infinitive verbs of 3 words max, errors say what happened and what to do.
- Amounts `$18,336.40`; foreign amounts `$750.00 USD`; dates `05 nov 2026`.

## Git

- `main` only changes through pull requests. One PR per decision area, in this order: tooling, tokens, components, before/after, invoice flow, native, docs.
- Commit when a step is coherent and builds, not per file. Imperative subject under 72 characters, a body that says why.
- Run `npm run build` before every commit that touches code.

## Working log

When the AI gets something wrong and it's fixed by hand, note it in `docs/ai-log.md` (what was asked, what came out, what was changed).
