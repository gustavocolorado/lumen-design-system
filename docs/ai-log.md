# AI log

What the AI got wrong and what was finished by hand. One entry per correction.

| Date | Asked | What came out | What was changed by hand |
|---|---|---|---|
| 2026-11-27 | Field spacing | Used `var(--space-1_5, 6px)`: a token that doesn't exist, hidden by a raw px fallback, so the rule "no raw values" broke silently | Switched to `--space-2`. The fallback pattern is a smell to grep for |
| 2026-11-27 | AIField reveal glow | Animation with `fill-mode: both` kept `box-shadow: none` after it ended, which wiped the control's focus ring | `backwards` instead, so the control's own styles return after the glow. Caught by reading the CSS, not by tests |
| 2026-11-28 | AIField suggestion | Accepting a suggestion removed the button that had focus, dropping keyboard users to the top of the page | Focus moves to the field after accepting. Caught while testing with the keyboard in the catalog |
| 2026-11-28 | XML preview and scan | Wrote `font: 400 12px/18px ...` and a `2400ms` duration inline in component CSS | Replaced with `--font-body-sm` and a new `motion.intelligence.scan` token |
