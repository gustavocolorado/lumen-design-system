# ValidationSummary, iOS

**Version:** 0.1 · **Status:** draft · **Parity:** shared · **Based on:** `ValidationSummary.tsx`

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

## Parity gaps in the mockup

The mockup's title is "Revisa N datos", the meta line is missing, details are reworded, and items follow field order instead of putting mismatches first. Its note 4 says content and order match web; they don't yet.
