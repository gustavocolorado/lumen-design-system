![Lux, Lumen's Design System: 107 primitive and 287 semantic tokens, 159 of 159 contrast pairs passing WCAG 2.2 AA, one source for web and iOS, 44 components](docs/images/cover.png)

# Lux

Lux is Lumen's design system: tokens, React components and documentation for a modern, accessible finance product, built to WCAG 2.2 AA.

[Live site](https://lumen-design-system-beta.vercel.app) · [Components](https://lumen-design-system-beta.vercel.app/#/components) · [Tokens](https://lumen-design-system-beta.vercel.app/#/tokens)

## Who it is for

| If you are… | Start with |
|---|---|
| **A designer** | The [component catalog](https://lumen-design-system-beta.vercel.app/#/components) for every component and its states, the [tokens page](https://lumen-design-system-beta.vercel.app/#/tokens) for colors and type in light and dark, and [`brand/`](brand/brand.md) for the logo, palette and voice. |
| **A developer** | [Get started](#get-started) below, then [`components/`](components/) for specs and [`src/components/`](src/components/) for the code. |
| **Reviewing the work** | The [case study](docs/case-study.md) (the brief) and the live site's Welcome page. |

## Get started

You need Node 22.22+, 24.15+ or 26. The repo pins 26 in `.nvmrc`.

```bash
nvm use
npm install
npm run dev
```

Open http://localhost:5173. The dev server builds the tokens first.

| Command | What it does |
|---|---|
| `npm run dev` | Builds tokens, then starts the Vite dev server |
| `npm run tokens` | Generates `src/styles/tokens.css` and `native/ios/LuxTokens.swift` from `tokens/tokens.json` |
| `npm run contrast` | Checks every color pair in `tokens/contrast-pairs.json` against WCAG 2.2 AA and writes `docs/contrast.md` |
| `npm test` | Runs the Vitest suite, including axe-core accessibility checks |
| `npm run build` | Tokens, strict contrast check, type check, tests, then the production bundle. Run it before every commit |

More detail, including pages and routes, is in [docs/setup.md](docs/setup.md).

## How it is organized

| Folder | What is in it |
|---|---|
| [`tokens/`](tokens/) | `tokens.json`, the single source of truth (primitive and semantic layers, light and dark) |
| [`src/components/`](src/components/) | React components by atomic level: `atoms`, `molecules`, `organisms` |
| [`components/`](components/) | One spec per component: anatomy, states, accessibility |
| [`src/pages/`](src/pages/), [`src/catalog/`](src/catalog/), [`src/tokens/`](src/tokens/) | The documentation site: catalog, tokens page, before and after, invoice flow |
| [`brand/`](brand/) | Logo files, palette, typography, voice and tone |
| [`native/ios/`](native/ios/) | Generated Swift tokens and the iOS review screen specs |
| [`docs/`](docs/) | Accessibility, contrast, color decisions, interaction rules and the case study |
| [`data/`](data/) | Fictional invoices and simulated AI reading responses for the invoice flow |
| [`scripts/`](scripts/) | Token generators and the contrast checker |
| [`screens/`](screens/) | Screenshots of the product before and after |
| [`design/handoff/`](design/handoff/) | Design handoff notes for the insight cards |

## Principles

- **Semantic tokens only.** Product code never uses hex values or primitives. One source, many platforms.
- **Accessible by default.** Keyboard support, visible focus, no color-only meaning, reduced motion respected.
- **Spanish (Mexico) copy** for product screens, following [`brand/voice-and-tone.md`](brand/voice-and-tone.md).

## More

- [Documentation index](docs/README.md): every doc in one place
- [CONTRIBUTING.md](CONTRIBUTING.md): how to change a token or a component
- [Case study: Evolve Lux](docs/case-study.md): the challenge this project answers
- [docs/kit.md](docs/kit.md): what the original kit contained
