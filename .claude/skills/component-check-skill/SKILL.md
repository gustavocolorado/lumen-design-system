---
name: component-check-skill
description: Component-Check-Skill. The checks every Lux component goes through before it lands (reuse, semantic tokens, spec, catalog specimen, accessibility, on-screen review, build). Use it whenever someone creates, changes or reviews a component in src/components, asks for a UI change that touches buttons, tabs, switches, cards, tables, fields or any other shared element, or asks whether a component is ready, even if they don't mention checks or accessibility.
---

# Component-Check-Skill

A component is ready when someone else on the team can use it without reading its code: it looks right in every mode, works without a mouse, is documented, and nothing about it is a one-off. Follow the steps in order. The first two can change what you build.

Read `CLAUDE.md` for the project rules and `docs/interaction-rules.md` for how components behave. This skill doesn't repeat them.

## 1. Look before you build

- Search `src/components/`, `components/*.md` and the catalog (`#/components`) for something that already does the job. If it exists, use it, and suggest it to the person who asked.
- If it almost does the job, add a variant or a prop to the shared component. Don't restyle it from a page's CSS: the override only fixes that screen, and the next one gets the old behavior (we once faked tabs that way and ended up with two selection styles at once).
- If the change gets convoluted or alters other screens, stop and ask. Say which screens and flows use it.

## 2. Pick the right pattern

| The person is | Use |
|---|---|
| Switching between sections of content | `Tabs` |
| Choosing one value or view out of a few | `SegmentedControl` |
| Turning one setting on or off | `Switch` |
| Starting an action | `Button` or `IconButton` |

Two controls can look alike and still mean different things to a screen reader and a keyboard user. Choose by meaning, then style.

## 3. Use tokens

- Semantic tokens only, as CSS variables. If a value is missing, add a semantic token in `tokens/tokens.json` and run `npm run tokens`. Never edit generated files.
- A new color must be a tint or shade of a brand family, with its reason in `docs/color-decisions.md`.
- Add **every** new foreground and background pair to `tokens/contrast-pairs.json` (`level`: `text` 4.5:1, `large` 3:1, `ui` 3:1). The build only checks listed pairs, so an unlisted pair passes silently.

## 4. Deliver the whole component

1. Code in `src/components/(atoms|molecules|organisms)/`, exported from that level's `index.ts`.
2. A spec in `components/<name>.md`, starting from [assets/spec-template.md](assets/spec-template.md). The specs that came with the kit (`git ls-tree --name-only baseline components/`) are reference material: ask before editing one.
3. A specimen in `src/catalog/Catalog.tsx` showing its variants, sizes and states, in the catalog's format: a one-sentence note and a `SpecTable` per group of options (example, name, description). Use `SpecGroup` for wide live examples, and `ForcedState` to show hover, pressed and focus at rest. Component examples are in Spanish (es-MX); catalog titles and notes are in English.
4. Its uses in the component library (`src/library/`): a sheet and, for each question of `coverage.ts` (alone, in a group, inside something else, at a moment, special case), an example built with real components or the reason it doesn't apply. A part of another component names it. Look for how it is already used before inventing an example, and mark as proposed what no screen has. The build fails when a question is unanswered. Update them whenever the component changes. Track their review in `docs/library-review.md`, never on screen: a new or changed use goes back to `Pending`.

## 5. Accessibility (WCAG 2.2 AA)

- Works with the keyboard alone: logical order, no traps, Escape closes overlays, arrow keys where the pattern expects them.
- Focus is visible with `border.focus`.
- Has the right role, accessible name and state. Prefer native elements.
- Targets are at least 24 × 24 px.
- Status never depends on color alone: add text, or an icon with a label.
- Motion uses `motion.*` tokens. Under reduced motion it becomes instant or a fade, and content starts in its final state. Check both the system setting and the site's "Reducir movimiento" switch (`useReducedMotion` in `src/lib/motion.ts`).
- Updates the person needs to know about use `aria-live`.
- Copy follows `brand/voice-and-tone.md`.

## 6. Look at it on screen

Run `npm run dev` and check the specimen and every screen that uses the component:

- Light and dark.
- 320 px wide: no horizontal scroll, nothing cut off.
- Long labels, and a narrow container such as the sidebar.
- Hover, focus, active, disabled, selected.
- **Alignment and styles, element by element**, wherever the component is shown inside something else (a preview, a dialog, a catalog row, a card). Fitting without overflow is not enough: compare direction, alignment, spacing, type and color with the component on its own, with [scripts/compare-in-browser.js](scripts/compare-in-browser.js), and look at it. A container never styles by tag name (`li`, `a`, `p`, `ul`): a plain `li` rule once restacked the steps of ReadingProgress inside the library.
- That what should be visible **is** visible. An element in the DOM can still be invisible: a theme icon once shipped navy on navy after a check that only looked at the DOM. Compare computed colors or look at the pixels.

## 7. Run the checks

```bash
node .claude/skills/component-check-skill/scripts/check-component.mjs <ComponentName>
```

```bash
npm run build
```

| Checked automatically | Only a person (or you, by hand) can check |
|---|---|
| Script: spec, export and specimen exist; no hex, `rgb()` or raw px spacing and radius | Whether it should be a new component at all |
| Build: contrast of the pairs listed in `contrast-pairs.json` | That every new pair was added to the list |
| Build: axe on the pages that `tests/a11y.test.tsx` renders, the catalog included (without color contrast; jsdom has no layout) | Keyboard, focus order and screen reader |
| Build: types and tests | Layout, dark mode, reduced motion and visibility |

The script goes by file name and only reads that component's `.tsx` and `.css`. When a file exports other names (`Control` has `Input` and `Select`; `Toast` is used through `useToast`) or is only shown inside another component, the catalog check fails even though it's visible: confirm by hand. Older internal pieces also lack a spec; report that as a gap, and don't write one unless it's part of the task.

The repo has no CI yet, so these checks only run when someone runs them. If the component has behavior (keys, state), add a test in `tests/`.

## 8. Report

End with the checklist in [assets/checklist.md](assets/checklist.md), ready to paste into the pull request. Mark each item as passed, failed or **not verified**, and say how you checked it. An honest "not verified: screen reader" is more useful than an implied pass. If the AI got something wrong and it was fixed by hand, add it to `docs/ai-log.md`.
