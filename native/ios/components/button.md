# Button, iOS

**Version:** 0.1 · **Status:** draft · **Parity:** adapted · **Based on:** `Button.tsx`, `Button.css`

## Composition

**Atomic level:** atom · **Built from:** system `Button`, SF Symbol, `ProgressView` · **Used by:** AIField, Alert, review screen

| Use | Tokens on iOS | Difference from web, and why |
|---|---|---|
| Variant colors | `primary.base`, `fg.onPrimary`, `tonal.bg`, `tonal.fg`, `intelligence.border`, `intelligence.fg`, `border.control`, `fg.link`, `destructive.*` | `*.hover` isn't exported: touch has no hover |
| Accent | `color.tint` | iOS only: green fails as an app tint |
| Press | `motion.press.scale` | `primary.active` equals `primary.base` |
| Size | `size.control.*`, `size.target.min` | Touch area of 44 pt; web keeps 32 and 40 |
| Focus | System | `border.focus` is for web's focus ring |

## Contract (same as web)

One high-emphasis action per view. Infinitive verb, three words at most. Loading keeps the width and blocks double taps.

## Variants

| Prism | SwiftUI | Colors |
|---|---|---|
| primary | `.borderedProminent`, capsule, `.controlSize(.large)` | Fill `primary.base`, label `fg.onPrimary` |
| tonal | `.bordered` | `tonal.bg`, `tonal.fg` |
| intelligenceSecondary | `.bordered` | Stroke `intelligence.border`, label `intelligence.fg` |
| secondary | `.bordered` | Stroke `border.control`, label `fg.highEmphasis` |
| ghost | `.borderless` | `fg.link` |
| destructive | `role: .destructive` | `destructive.*` |
| inverse variants, intelligence | Not in 0.1 | Not used on this screen |

Build these as `ButtonStyle`s. Setting only `.tint` lets the system choose the label color.

**Never set `primary.base` as the app tint.** On white it's 1.50:1, so tinted text and icons would be unreadable. The app tint is `fg.link` (7.18:1 light, 8.84:1 dark). Green is a fill only.

## Sizes

Web has 32, 40 and 48. On iOS every button has a 44 x 44 pt touch area; `sm` can look smaller if its hit area doesn't. Labels scale with Dynamic Type, so heights are minimums.

## States

No hover. Pressed needs its own treatment: `primary.active` equals `primary.base`, and web shows the press with a 0.98 scale. Use the same scale, or opacity with Reduce Motion.
