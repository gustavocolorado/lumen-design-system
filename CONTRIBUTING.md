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
3. **A specimen** in `src/catalog/Catalog.tsx`, in the catalog's format: a one-sentence note and a `SpecTable` for each group of options (Variants, Content, Sizes, States) with an example, a name and a description per row. Use `SpecGroup` for live examples too wide for a table cell, and wrap a control in `ForcedState` (`hover`, `pressed` or `focus`) to show a state that normally lasts a moment.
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

## If the CI fails

A red check means something the project promises is broken. Don't merge a red pull request, and if `main` is red, fixing it comes before new work.

1. **Open the failed check** in the pull request and read the log. It names the step that failed and why.
2. **Reproduce it locally** with `npm run build`. It runs the same steps as the CI, in the same order, so what fails there fails here.
3. **Fix the cause** by the step that failed:

| Step | Usual cause | What to do |
|---|---|---|
| Tokens | A token points to one that doesn't exist | Fix the reference in `tokens/tokens.json` and run `npm run tokens` |
| Contrast | A color pair is below 4.5:1 (text) or 3:1 (large text, UI), or it is missing from the list | Change the color, or add the pair to `tokens/contrast-pairs.json`; see `docs/contrast.md` |
| Types | A prop or an import doesn't match its type | Run `npm run typecheck` and fix what it points to |
| Tests | An axe-core violation (a name, a role, a label) or a changed behavior | Run `npm test` and fix the component, not the test |
| Bundle | The build can't resolve a file or an import | Check the path, especially after moving a file |

4. **Push the fix.** The CI and the Vercel preview run again by themselves.
5. **If it looks unrelated to your change**, or it passes locally and fails only in the CI (a slow runner, for example), use "Re-run jobs" on the check. If it fails again, say so in the pull request instead of merging it.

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
