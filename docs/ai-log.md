# AI log

What the AI got wrong and what was finished by hand. One entry per correction.

| Date | Asked | What came out | What was changed by hand |
|---|---|---|---|
| 2026-11-27 | Field spacing | Used `var(--space-1_5, 6px)`: a token that doesn't exist, hidden by a raw px fallback, so the rule "no raw values" broke silently | Switched to `--space-2`. The fallback pattern is a smell to grep for |
| 2026-11-27 | AIField reveal glow | Animation with `fill-mode: both` kept `box-shadow: none` after it ended, which wiped the control's focus ring | `backwards` instead, so the control's own styles return after the glow. Caught by reading the CSS, not by tests |
| 2026-11-28 | AIField suggestion | Accepting a suggestion removed the button that had focus, dropping keyboard users to the top of the page | Focus moves to the field after accepting. Caught while testing with the keyboard in the catalog |
| 2026-11-28 | XML preview and scan | Wrote `font: 400 12px/18px ...` and a `2400ms` duration inline in component CSS | Replaced with `--font-body-sm` and a new `motion.intelligence.scan` token |
| 2026-11-28 | Token edits for the visual pass | Rewrote `tokens.json` with `JSON.stringify`, which reflowed every line: a 500-line diff for a 30-line change, unreviewable in a PR | Reverted and edited only the lines that change. Rule: edit the source of truth as text, never re-serialize it |
| 2026-11-28 | Rolling numbers (Count) | Fixed-width digit columns assumed tabular figures; DM Sans digits are proportional, so `$1 ,284` showed gaps | Each column is sized by its final digit (an invisible copy) and the strip rolls centered inside it. Caught in the screenshot, not by tests |
| 2026-11-28 | "Apply suggestions" button in the Intelligence exploration | Styled a `<button>` with a page class (`.lab__charge`): a one-off component inside a screen | Became the `intelligence` variant of Button, with its contrast pairs |
