# Token documentation and governance

In the app: `#/tokens` (`npm run dev`). Its Governance view is a hand-written summary of this file.

How the ideas in [zeroheight's token features](https://zeroheight.com/features/tokens/) apply to Lux. Reviewed from the public product page on 2026-11-28. **Nothing is connected to zeroheight**: this maps its ideas to what the repo does today.

| zeroheight offers | In Lux today | Next step in a real team |
|---|---|---|
| Sync token JSON from Git (also Figma variables and styles) | `tokens/tokens.json` in Git is the only source | Sync from Git, so the docs read the source and never become a second one. No Figma sync in this exercise |
| Keep aliases and show how they resolve | `{primitive}` references; the build fails on a broken one | Show the chain per token. 43 color values still skip primitives |
| Compare modes side by side | `#/tokens` shows light and dark columns for every color | High-contrast values |
| Export by platform (the page lists CSS, Swift, Flutter, DTCG JSON and more) | Own scripts: CSS and Swift. iOS differences are in `semantic.platform.ios`, each with a note | Move to the DTCG format before adding Android. The page doesn't describe a per-platform view, so the notes stay in our file |
| Link components to the tokens they use | Each iOS component file has a Composition table, kept by hand | Generate it from the code, for web too |
| Live token tables in the docs | `#/tokens` is built from `tokens.json`, with search, aliases, platform names and iOS notes. `token-differences.md` and `contrast.md` are generated | Show each color pair's contrast in the table |
| Warn on broken aliases, duplicate paths and wrong types | Broken references fail the build; an iOS note that points to no token does too | Validate types against a schema |
| Find hard-coded colors in repos | A written rule, checked by hand. Known debt: a black in `AILightCard.css` | A lint rule in CI |

## What the page doesn't cover

It doesn't mention version history or token status such as draft or approved. Lux would keep that in Git: pull requests for token changes, the contrast report in the diff, and `draft`, `ready`, `shipped` on each [component version](../native/ios/components/README.md).

## Before using any external tool

The kit is confidential. Syncing it to a third-party service needs Lumen's approval first.

## Icon size xs (12px): rule

- **Token:** `size.icon.xs` = 12px (`--size-icon-xs`). It is outside the default icon scale (`sm` 16, `md` 20, `lg` 24) and exists for one job: small inline controls where the glyph must stay small.
- **Where it is allowed:** only the small control glyphs, such as the pause toggle in `AILightCard`. Do not use it for content icons, status icons or buttons with labels.
- **Glyph style:** at 12px the glyph is filled (`fill: currentColor`, `stroke: none`), not a line icon. Line icons at 12px lose their detail.
- **Target size:** the control keeps a 24 × 24 px target, so the smaller glyph does not shrink the hit area.

## Drop shadows: base color plus configuration

Shadows that follow a cut-out shape are filter values (`drop-shadow`). They are written in `tokens/tokens.json` as a base color plus a configuration, not as a string:

- `color`: a primitive reference (for example `{navy.900}` or `{brand.springGreen}`).
- `alpha`: the opacity of that color.
- `x`, `y`, `blur`: the offset and blur in px. No spread: filters don't take one.

A value can be a list, to stack several drops (for example the orbit glow). `scripts/build-tokens.mjs` builds the CSS string from these parts, so changing the base color or the alpha happens in one place.

Current drops: `shadow.dropElevation` (insight card elevation, used by `StatCard` and `AILightCard`) and `shadow.dropGlow` (the AI light orbit glow). Both are reusable by any shape that is cut out.

## Type on mobile: rule

- **One name, two values.** A text style keeps its name on every screen. There are no `-mobile` styles.
- **Which styles change.** Only the large ones, at 720px or less:

  | Style | Desktop | Mobile |
  |---|---|---|
  | `display.lg` | 40/48 | 32/40 |
  | `heading.lg` | 32/40 | 24/32 |
  | `amount.xl` | 40/44 | 32/40 |
  | `amount.lg` | 32/40 | 24/32 |

  Body, label, caption and the smaller headings and amounts stay the same, so reading text never shrinks on a phone.
- **In `tokens.json`:** a style that changes carries `"mobile": { "size", "lineHeight" }`. Family, weight and tracking are shared.
- **On the web:** `npm run tokens` overrides the same `--font-*` variable inside `@media (max-width: 720px)`. Components keep using the variable; they don't write their own `clamp()` or media query for type.
- **In Figma:** the size and line height of those four text styles are bound to variables with `Desktop` and `Mobile` modes. Set the mode on the mobile frame, not on each layer.
- **iOS:** not affected. It scales with Dynamic Type.
- **Open:** `Home.css` still sizes two amounts with its own `clamp()` (table amounts and the figures above the chart). They belong to the Home mobile change.
