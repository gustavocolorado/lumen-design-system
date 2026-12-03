## What changed and why

<!-- One or two sentences. Say why, not only what. -->

## Area

<!-- One decision area per PR. Delete the ones that don't apply. -->
Tokens · Components · Screens · Docs · Tooling

## Checklist

- [ ] `npm run build` passes (tokens, contrast, types, tests, bundle)
- [ ] Only semantic tokens: no hex values, raw px for color/spacing/radius, or primitive references
- [ ] New or changed color pairs are in `tokens/contrast-pairs.json` and meet 4.5:1 (text) or 3:1 (large text, UI)
- [ ] Components have a spec in `components/`, a specimen in the catalog and an export in `index.ts`
- [ ] Works with the keyboard, has a visible focus ring, right role and name, targets of 24 × 24 px or more
- [ ] No meaning conveyed by color alone; motion respects `prefers-reduced-motion`
- [ ] Checked in light and dark mode
- [ ] Docs updated if behavior or rules changed
- [ ] If the AI got something wrong and you fixed it by hand, noted it in `docs/ai-log.md`

## Screenshots

<!-- Before and after for any visual change. Light and dark if both changed. -->

## Notes for the reviewer

<!-- Anything to look at first, or anything you left out on purpose. -->
