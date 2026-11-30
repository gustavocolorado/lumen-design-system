# Tokens on iOS

What `tokens/tokens.json` needs so one source can serve web and iOS. Differences are now recorded in `semantic.platform.ios`, each with a note, and listed in [token-differences.md](token-differences.md). **No shared token value changed, and web output is the same.**

## Works today

- Semantic colors export with light and dark: 92 constants, including the iOS tint, type-checked against the iOS SDK.
- Names keep their meaning across platforms (`fg.warning` → `fgWarning`).
- Durations and easing curves convert without loss.
- The status colors the review screen uses pass AA. Lowest measured: `border.warning` on `bg.surface`, 3.29:1 (needs 3:1).

## Status of each gap

**Recorded** means iOS now has an answer in the token file. **Open** means it still needs work.

| # | Gap | Evidence | Status |
|---|---|---|---|
| 1 | Green can't be the app tint | `primary.base` on white: 1.50:1 | Recorded: `color.tint` added for iOS |
| 2 | No touch target token | Control sizes are 32 and 40; Apple recommends 44 pt | Recorded: `size.target.min` added for iOS |
| 3 | No pressed color | `primary.active` equals `primary.base` | Recorded: `motion.press.scale`. A pressed color is still open |
| 4 | Type styles collapsed | The generator guessed from size, so four large styles became Large Title | Done: brand families, sizes and weights with `Font.custom(relativeTo:)`. Bundling the font files in the app is open |
| 5 | Letter spacing is dropped | SF has its own tracking | Open: tracking was tuned for web and isn't exported |
| 6 | Gradients are CSS strings | 5 aren't exported | Noted one by one. Storing them as angle and stops is open |
| 7 | Shadows are CSS strings | 7 aren't exported | Noted one by one. Storing them as data is open |
| 8 | Easing is a CSS string | The generator parses it | Open: store four numbers |
| 9 | Hover tokens reached Swift | 9 tokens nothing could use | Done: not exported, each with a note |
| 10 | No high-contrast values | Increase Contrast has nothing to use | Open |
| 11 | `glass` and `glass-light` describe a look | Collide with Liquid Glass and break camelCase | Open: rename by meaning, for example `statusTint.onDark` |
| 12 | Translucent colors aren't contrast checked | The script skips them | Open: composite them over their surfaces |
| 13 | Spacing has no semantic layer | iOS and web read the primitive scale | Noted. Open |
| 14 | Semantic colors that skip primitives | Counting light and dark separately, 43 semantic color values are written by hand; 28 are `glass` and `glass-light` | Open: add alpha or tint primitives and reference them |

## Native surfaces

A SwiftUI `Form` paints system backgrounds. To use Prism's: `.scrollContentBackground(.hidden)`, a `bg.base` background and `.listRowBackground(Prism.Colors.bgSurface)`. Navigation bars and sheets keep system materials. Sheets use elevated system colors in dark mode that Prism doesn't define; check custom content inside them.

A forced theme (web's `ThemeScope`) maps to `.environment(\.colorScheme, .dark)`. Test that the generated colors follow it.

## Web debt that blocks parity

- `IntelligenceCard.css` draws the AI mark from an inline SVG with a hard-coded black. It needs a shared asset and a token for the star's color.
- `Tag.css` fixes the height at `24px` instead of using a token.

## Next

6 to 8 as one format change, then 14 and 11. Each new color pair goes into `tokens/contrast-pairs.json`.
