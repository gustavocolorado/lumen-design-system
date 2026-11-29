# Tag, iOS

**Version:** 0.1 · **Status:** draft · **Parity:** shared · **Based on:** `Tag.tsx`, `Tag.css`, `tag.md`

## Composition

**Atomic level:** atom · **Built from:** text, optional SF Symbol · **Used by:** FileViewer row, lists

| Use | Tokens on iOS | Difference from web, and why |
|---|---|---|
| Tint | `bg.*` with `fg.*`, `intelligence.bg` and `.fg` | Same |
| Translucent | `glass.*`, `glass-light.*` | Flat color, not Liquid Glass. These values are written by hand, not from primitives |
| Shape and text | `radius.pill`, `label.sm` | Height is a minimum; web fixes 24 px |

## Contract (same as web)

One or two words. Seven statuses. The text carries the meaning; color reinforces it.

## iOS rendering

A capsule with `Prism.Typography.labelSm` and 8 pt side padding. Web fixes the height at 24 px; iOS uses it as a minimum.

| Web variant | iOS | Note |
|---|---|---|
| tint (default) | Yes | `bg.*` with `fg.*` |
| glass-light | Yes, on light surfaces | Solid in light mode, translucent in dark |
| glass | Only on dark insight surfaces | Not related to Apple's Liquid Glass. Rename before iOS adopts it |

Text on the translucent variants measures 5.17:1 or more over `bg.surface` and `bg.base` in both modes. This was calculated once for this analysis; the build's contrast check skips translucent colors.

On the review screen, tags aren't used inside fields: ConfidenceMarker does that job.
