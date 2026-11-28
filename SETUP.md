# Running the project

## Requirements

- Node 22.22+, 24.15+ or 26 (`.nvmrc` pins 26). With nvm: `nvm use`.
- npm (comes with Node).

## Start

```bash
npm ci
npm run dev
```

Open http://localhost:5173. Pages:

| Route | What it shows |
|---|---|
| `#/components` | Every Prism component, organized by atomic level, with its states |
| `#/tokens` | Every semantic color and type style, with a light/dark switch |

The kit's `data/` folder (invoices, OCR responses) is served as static files, so `/invoices/...` and `/ocr/...` work in the app.

## Checks

| Command | What it does |
|---|---|
| `npm run tokens` | Builds `src/styles/tokens.css` from `tokens/tokens.json` |
| `npm run contrast` | Checks every pair in `tokens/contrast-pairs.json` against WCAG 2.2 AA, writes `docs/contrast.md` |
| `npm test` | Renders the component catalog and runs axe-core on it |
| `npm run build` | All of the above (contrast and tests block the build), then the production bundle |

## If the dev server shows the app instead of a PDF

The dev server serves `data/` as static files. If a file under `/invoices/` returns the app's HTML, restart `npm run dev`.
