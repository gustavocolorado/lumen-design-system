# Tokens on iOS

What `tokens/tokens.json` needs so one source can serve web and iOS. This is an analysis: **no token has changed.**

## Works today

- Semantic colors export with light and dark: 100 constants, type-checked against the iOS SDK.
- Names keep their meaning across platforms (`fg.warning` → `fgWarning`).
- Durations and easing curves convert without loss.
- The status colors the review screen uses pass AA. Lowest measured: `border.warning` on `bg.surface`, 3.29:1 (needs 3:1).

## Must fix before building

| # | Gap | Evidence | Proposal |
|---|---|---|---|
| 1 | Green can't be the app tint | `primary.base` on white: 1.50:1 | Add `semantic.color.tint` pointing to the `fg.link` values. Document `primary.*` as fill only |
| 2 | No touch target token | Control sizes are 32 and 40; Apple recommends 44 pt | Add `size.target.min` with a value per platform: web 24, iOS 44 |
| 3 | No pressed color | `primary.active` equals `primary.base`; iOS has no hover | Add pressed tokens, or a shared press scale in `motion` |
| 4 | Type styles collapse | `display.lg`, `heading.lg`, `amount.xl` and `amount.lg` all become Large Title. `body.sm`, `label.sm` and `caption.lg` become Caption | Let each style name its Dynamic Type style in the token file instead of guessing from size. Custom sizes need `UIFontMetrics` scaling |
| 5 | Letter spacing is dropped | The generator ignores `letterSpacing` | Accept it for SF, which has its own tracking, and record the decision |

## Should fix

| # | Gap | Proposal |
|---|---|---|
| 6 | Gradients are CSS strings, so 5 aren't exported, including the AI mark's | Store them as data (angle and color stops) and let each generator write its own syntax |
| 7 | Shadows are CSS strings | Same: x, y, blur, color. Or rely on system elevation on iOS and say so |
| 8 | Easing is a CSS string that the generator parses | Store four numbers |
| 9 | 9 hover tokens reach Swift, where nothing can use them | Mark tokens with their platforms and filter in the generator |
| 10 | No high-contrast values | Add them for Increase Contrast, starting with borders and low-emphasis text |
| 11 | `glass` and `glass-light` describe a look, collide with Liquid Glass and break camelCase | Rename by meaning, for example `statusTint.onDark` and `statusTint.onLight` |
| 12 | Translucent colors aren't contrast checked | Composite them over their surfaces in `check-contrast.mjs` |
| 13 | Spacing has no semantic layer, so iOS gets the primitive scale | Keep the scale; say that grouped lists use system insets |

## Native surfaces

A SwiftUI `Form` paints system backgrounds. To use Prism's: `.scrollContentBackground(.hidden)`, a `bg.base` background and `.listRowBackground(Prism.Colors.bgSurface)`. Navigation bars and sheets keep system materials. Sheets use elevated system colors in dark mode that Prism doesn't define; check custom content inside them.

A forced theme (web's `ThemeScope`) maps to `.environment(\.colorScheme, .dark)`. Test that the generated colors follow it.

## Web debt that blocks parity

- `IntelligenceCard.css` draws the AI mark from an inline SVG with a hard-coded black. It needs a shared asset and a token for the star's color.
- `Tag.css` fixes the height at `24px` instead of using a token.

## Suggested order

1, 2 and 4 first, because they change what iOS developers write. Then 6 to 8 as one format change. Each new color pair goes into `tokens/contrast-pairs.json`.
