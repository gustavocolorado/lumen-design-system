# SectionCard, iOS

**Version:** 0.1 · **Status:** draft · **Parity:** native · **Based on:** `SectionCard.tsx`

## Composition

**Atomic level:** molecule · **Built from:** `Section`, header text · **Used by:** review screen

| Use | Tokens on iOS | Difference from web, and why |
|---|---|---|
| Surface | `bg.surface` on `bg.base` | `shadow.card` isn't exported: the grouped background separates cards |
| Title | `heading.sm` → Title 3, or the system section header | System style inside a `Form` |

## Contract (same as web)

A group of related content with a title. The title is a heading.

## iOS rendering

A `Section` with its header inside the `Form`. Prism draws no card. A header action, when there is one, is a `.borderless` button.
