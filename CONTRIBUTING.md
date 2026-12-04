# Contributing to Lux

Thanks for helping. Lux is a design system, so the goal of every change is that a screen never needs a one-off style. Read this once, then use the checklist at the end.

## Set up

```bash
nvm use
npm install
npm run dev
```

More in [docs/setup.md](docs/setup.md).

## Ground rules

- **Semantic tokens only.** Components and screens use CSS variables from the semantic layer. No hex values, raw px for color, spacing or radius, or primitive references.
- **No one-off styles.** If a screen needs a value that doesn't exist, add a semantic token or a component variant.
- **Never edit generated files.** `src/styles/tokens.css` and `native/ios/LuxTokens.swift` come from `npm run tokens`.
- **The logo and brand palette are fixed.** Don't redraw or recolor the logo. New colors must be tints or shades of the palette families in [`brand/brand.md`](brand/brand.md), with a reason in [`docs/color-decisions.md`](docs/color-decisions.md).
- **Accessibility is WCAG 2.2 AA.** See [docs/accessibility.md](docs/accessibility.md).
- **Copy** for product screens is Spanish (Mexico), following [`brand/voice-and-tone.md`](brand/voice-and-tone.md). Docs and catalog notes are in English.

## Change a token

1. Edit `tokens/tokens.json`. Primitives hold raw values; semantic tokens give them a meaning and a light and dark value.
2. Run `npm run tokens` to regenerate the CSS and Swift files.
3. Add every new foreground and background pair to `tokens/contrast-pairs.json`. The build only checks listed pairs.
4. Run `npm run contrast`. Text needs 4.5:1; large text and non-text UI need 3:1.

## Add or change a component

Search `src/components/`, `components/*.md` and the catalog (`#/components`) first. If something already does the job, use it; if it almost does, add a variant to it instead of restyling it from a page.

A component is ready when it has:

1. **Code** in `src/components/atoms`, `molecules` or `organisms`, exported from that level's `index.ts`, with its own CSS.
2. **A spec** in `components/<name>.md`: anatomy, states, accessibility.
3. **A specimen** in `src/catalog/Catalog.tsx`, in the catalog's format: type labels (`labels={{ category, isNew }}`; the level comes from the tab), a one-sentence note, and a `SpecTable` for each group of options (Variants, Content, Sizes, States) with an example, a name and a description per row. Use `SpecGroup` for live examples too wide for a table cell.
4. **Keyboard support**, a visible focus ring (`border.focus`), the right role and name, and targets of at least 24 × 24 px.
5. **No color-only meaning**: status always has text or a labelled icon.
6. **Motion from `motion.*` tokens** that becomes instant or a fade under `prefers-reduced-motion`.
7. **`aria-live`** for updates the user needs to know about.

The full checklist lives in [`.claude/skills/component-check-skill/SKILL.md`](.claude/skills/component-check-skill/SKILL.md); see [Using Claude and the component-check skill](#using-claude-and-the-component-check-skill) to run it.

Then look at it on screen in light and dark, at 320 px wide, and with long labels.

## Open a pull request

- Branch from `main`. `main` only changes through pull requests.
- One decision area per PR, for example tokens, components or docs.
- Commit when a step is coherent and builds. Subject in the imperative and under 72 characters; the body says why.
- Run `npm run build` before every commit that touches code. It checks tokens, contrast, types and tests, then builds the bundle.
- Every PR runs CI (`npm run build`: tokens, strict contrast, types and tests) and gets a Vercel preview. Both must pass before merging.
- The PR template has a checklist; fill it in.

## Using Claude and the component-check skill

The repo ships a Claude Code skill, [`component-check-skill`](.claude/skills/component-check-skill/SKILL.md), and a [`CLAUDE.md`](CLAUDE.md) with the project rules. Claude Code loads both when you open the repo.

**If you use Claude Code, use the skill whenever you create, change or review a component.** It runs the same checklist as above in order (reuse, tokens, spec, catalog specimen, accessibility, on-screen review, build), so nothing is skipped.

- Start the task by asking for it: "Use the component-check-skill to add a Tooltip", or type `/component-check-skill`. It also activates by itself when you ask for a UI change that touches a shared component.
- Before opening the PR, ask Claude to run the skill's check on the component, or run it yourself:

```bash
node .claude/skills/component-check-skill/scripts/check-component.mjs <ComponentName>
```

If you use another tool, the checklist in [SKILL.md](.claude/skills/component-check-skill/SKILL.md) works as a plain human checklist.

When the AI gets something wrong and you fix it by hand, add an entry to [`docs/ai-log.md`](docs/ai-log.md).
