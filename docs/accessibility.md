# Accessibility

What was checked in Lux and the case, how, and what was not checked yet. Dated so the record shows when each check ran. Target: WCAG 2.2 AA.

Checked on 2026-11-29, in the local dev build (`npm run dev`), in Chrome, desktop viewport.

## Verified

- **Reflow, 2026-11-29:** eight pages at 320 px. Fixes made: the product top bar shrinks its search, the side navigation stacks above content on narrow screens, the flow case tabs wrap, the comparison frame takes the full width with its labels above it, the iOS phone mockups fill the screen, and page header actions wrap.

- **Compact navigation, 2026-12-06:** at 720 px and below the side navigation is now a bar with a menu button instead of stacking above the content (508 px of menu before the page at 375 px). Spec: [side-nav.md](../components/side-nav.md). Not tested with a screen reader or on a real device.

- **Contrast of new and changed color tokens:** 165 of 165 pairs pass the gate in `scripts/check-contrast.mjs` (text 4.5:1, large text and non-text UI 3:1). Report: [contrast.md](contrast.md). Exceptions are recorded in [color-decisions.md](color-decisions.md): the comparison divider in demo chrome.
- **Keyboard, comparison (Before and after):**
  - The theme switch is outside the iframe, so it is reachable with Tab in both modes.
  - The divider knob moves with the arrow keys (±5), Shift + arrows (±10), Home (0) and End (100).
  - The comparison mode (Split / Compare) is a `SegmentedControl` (native radios). It replaced two toggle buttons after this keyboard check, so it has not been rechecked by keyboard.
- **Keyboard, flow (Scan flows):** the case options were a radio group when checked (arrow keys move between them), followed by the live page in the iframe and the replay button. The cases are now `Tabs` (arrow keys, Home, End), not rechecked on this page.
- **Focus visibility, comparison and knob:** the knob and the comparison controls show a focus ring when focused (`border.focus`, 2 px). Only these were looked at.
- **Target size:** the icon-only pause control has a 24 × 24 px target with a 12 px glyph (`size.icon.xs`).
- **Status:** tags, alerts and progress steps carry text, not color alone (interaction rule R12).

## Not verified yet

- **Full keyboard walkthrough of the invoice flow:** the payment steps (upload, review, confirm) were not walked with the keyboard end to end. Escape was not tested: there is no overlay on these pages yet.
- **Reduced motion:** the global rule in `src/styles/base.css` removes animation and transition durations and delays. It was not checked in a browser with the system preference on. The browser tool here cannot emulate the preference.
- **Horizontal scroll under 1280 px in the comparison:** not measured between 1280 and 1024 px.
- **Screen reader announcements:** `aria-live` regions (reading progress, alerts) were written to the rules but not tested with a screen reader.
- **Dark mode focus and contrast in the flow stage:** the stage now follows the page theme; focus rings in dark mode were not measured.

## Motion

- Reduced motion is an instant change with no delay (CLAUDE.md allows an instant change or a fade). The five components with their own keyframes (Sequence, AIField, Toast, BarChart, StoryTimeline) rely on the shared rule, not a fade.
- The site switch sits inside the product side navigation's Configuración group (Home and Pay invoice). It overrides the system setting in both directions.

## Known limits

- The iframe of the live page is not in the tab order in slider mode (`tabIndex -1`). The page's own controls inside it are reachable in side-by-side mode only. The theme switch is handled outside the iframe.
