# Lumen orb: proposal

Status: proposal. Nothing is installed or built yet.

## What

An orb that replaces the spinner whenever Lumen (the AI) is working. It is a small, living sphere of light: it says "the AI is doing something" without a generic loading icon, and it reuses the brand's intelligence gradient so it reads as Lumen and nothing else.

Reference: the Orb effect from libraries.dev (`thinking-orbs`). It has nine states, a size scale of 64 (chat avatar) and 20 (inline text), and `speed`, `dark` and `paused` props. It has zero runtime dependencies and needs React 18 or newer. This project uses React 19.3.1, so the requirement is met.

## Why it fits Prism

- Prism already has light for the AI (`Halo`, `ReadingRing`, `ReadingProgress`). The orb is the compact form of the same idea: one light, one meaning.
- The spinner today says nothing about what is happening. The orb's states can say it: reading, checking, suggesting.
- It works at 20 px, so it can sit in the Field label, the summary header and the chat avatar without a new size system.

## Mapping of states (invoice flow)

| Lumen is… | Orb state | Size | Where |
|---|---|---|---|
| Reading the document | `searching` | 64 | Reading progress, the file viewer |
| Checking data (SAT, supplier) | `connecting` | 20 | Inline next to a field |
| Suggesting a value | `composing` | 20 | AIField suggestion |
| Done, waiting for the user | `breathing` | 20 | Summary header, "Lumen read everything" |
| Stopped or failed | none (static ring) | — | Errors use the text and icon, never the orb alone |

The other states (`working`, `solving`, `listening`, `weaving`, `shaping`) are not used in the first pass. Adding them later needs a documented use case.

## Tokens and color

- Color comes from the intelligence gradient already in `tokens/tokens.json` (`brand.intelligenceStart`, `brand.intelligenceEnd`, `brand.intelligenceFlat`) through semantic tokens, never hex.
- The library ships its own palette. Before it lands, its colors must be replaced by the `intelligence.*` semantic tokens, and the contrast pairs checked (4.5:1 text, 3:1 non-text UI).
- `dark` is driven by the app's theme (`data-theme`), not by `prefers-color-scheme`.

## Accessibility (WCAG 2.2 AA)

- The orb is decorative when the text next to it already says what is happening: `aria-hidden="true"`.
- When it stands alone, it needs a visible label or `aria-label`, and the status change is announced with `aria-live="polite"`.
- `prefers-reduced-motion`: pause the animation (`paused` prop) and keep a static orb. Meaning is never carried by the motion alone.
- Speed uses the `motion.*` tokens, not a loose number.

## Implementation plan (after naming is settled)

1. Verify the library's license and that it fits Prism's dependency policy. Not verified yet.
2. Install `thinking-orbs` and wrap it in `src/components/atoms/LumenOrb/`, with a spec in `components/lumen-orb.md`.
3. Map the wrapper's colors to `intelligence.*` tokens and check contrast.
4. Replace the spinner in the invoice flow, then check keyboard, reduced motion and the 20 px size in the catalog.
5. `npm run build` and tests before the commit.

## Open questions

- Confirm the library's license before installing it.
- Confirm the mapping of states with the design team.
- Decide whether the orb should replace `ReadingRing` for reading progress, or sit beside it.
