# ValidationSummary, iOS

**Version:** 0.1 · **Status:** draft · **Parity:** shared · **Based on:** `ValidationSummary.tsx`

## Composition

**Atomic level:** organism · **Built from:** SF Symbol, text, row buttons · **Used by:** review screen

| Use | Tokens on iOS | Difference from web, and why |
|---|---|---|
| Header | `intelligence.fg`, `fg.success`, `subheading.md` → Headline | `shadow.card` isn't exported |
| Items | `fg.warning`, `fg.critical`, `fg.highEmphasis`, `label.md`, `body.sm` | Same as web: each row is tinted with `bg.warning` or `bg.critical`; the detail stays in `fg.highEmphasis` |

Type uses the brand families (`Prism.Typography`). The header opens with the "Clara" chip and sparkle, reserved for Clara's suggestions; web shows the sparkle alone, in `intelligence.fg`.

## Contract (same as web)

1. Title: "Clara leyó todo con confianza", "1 dato necesita tu revisión" or "N datos necesitan tu revisión".
2. Meta line: how many fields were read with high confidence, plus "Revisa el resto antes de pagar." when something is flagged.
3. One item per flagged field: symbol, label, detail. **Mismatches go first.**
4. Selecting an item takes the user to the field.
5. Clear state: success symbol and no list.

## iOS rendering

A custom first `Section` of the `Form`. Each item is a `Button` row: status symbol and color, label, detail in `fg.highEmphasis`, system chevron. The chevron replaces web's underlined "Revisar".

Web's hover shift has no equivalent; the pressed state is the system row highlight.

## Accessibility

- The title is a header and receives focus when the screen opens.
- Each row reads: label, state, detail. The hint says "Va al campo".
- After scrolling, focus moves to the field (`@AccessibilityFocusState`).

## Shared source

Web and the mockup take the title, meta line and order from `ValidationSummary.tsx`, and each item's detail from `src/flow/copy.tsx`. A Swift build needs the same strings, which aren't generated yet.
