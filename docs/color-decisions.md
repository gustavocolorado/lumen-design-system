# Color decisions

Decisions about color in Prism that depart from `brand/brand.md` or add to the palette. Each one says what changed, why, and how it meets WCAG 2.2 AA. Contrast values come from [contrast.md](contrast.md).

## Retired: the purple Intelligence gradient

- **Was:** `#5353FA` → `#E122F6` (`brand.intelligenceStart` / `brand.intelligenceEnd`), the gradient `brand/brand.md` assigns to "anything the AI does for the user".
- **Now:** not used anywhere in Prism. The Intelligence light is the green, blue and yellow gradient below.
- **Why:** it reads as a competitor's signature, and it doesn't combine with the tones Clara already uses. The gradient was replaced by the team's decision, not by a bug.
- **Kept in the palette:** the brand palette lists the purple as Clara's, so `brand.intelligenceStart`, `brand.intelligenceEnd` and `brand.intelligenceFlat` stay in `tokens/tokens.json`. They're documented here as retired, so nobody reuses them by mistake.
- **Contrast of the retired colors:** the purple's start is 5.27:1 on white and the end 3.65:1. Those numbers aren't used to justify anything now.

## Kept: the green, blue and yellow Intelligence gradient

Stops: `brand.intelligenceGlowBeta` `#FFD54A` → `brand.springGreen` `#86EA63` → `brand.skyBlue` `#AAC2FE` → `claraBlue.500` `#0853B6` (light). In dark, the last stop is `claraBlue.400`.

### Its own yellow, separate from warning

**Status: Beta.** The name `intelligenceGlowBeta` carries the label in the token itself, so it shows wherever the token is listed. It's a new entry in the `brand` group, not a shade of an existing family, and it can change after the review.

The glow yellow is `brand.intelligenceGlowBeta`, its own token. It is **not** `amber.300`, the step the warning status uses in dark mode. Before this change both shared one value, so a change to the AI light could change warnings, and the reverse. Now they are independent. The value is the same, so nothing looks different.

**Rule:** `brand.intelligenceGlowBeta` is only for decoration and for the Intelligence elements that already use the gradient: the mark, the halo and its ring, the reading progress, the file scan and the story timeline. It must not be used for status, text or warnings.

### Why the team chose it

Green and blue come from Clara's palette, and they make the mood of the AI feel lively without the competitor look. The yellow ties the gradient together and gives it a distinct identity.

### Brand fit (`CLAUDE.md`)

`CLAUDE.md` allows new colors only as tints or shades of the brand families, and says each must be justified.

- `amber.300` is a new step in the **amber family**, which the kit already had (`amber.100`, `400`, `500`, `700`). It is not a new family. It is still outside the brand palette in `brand/brand.md`, so this record is its justification.

### Accessibility: why yellow is allowed here

WCAG 2.2 AA sets the rules by use, not by hue. The yellow passes because of how it is used:

1. **Text (1.4.3).** The yellow is never used as text on a light surface. Its text-level uses, the warning text in dark mode, pass on their own: `amber.300` on the dark navy is 13.21:1.
2. **Decoration (1.4.11).** WCAG exempts pure decoration from the 3:1 non-text contrast rule. The gradient in the Intelligence mark, the halo rings, the glow and the sparkle chip are decorative. They show the AI is involved, but they don't tell the user anything the text doesn't.
3. **Information (1.4.11 and 1.4.1).** Where the gradient carries information, the rule applies and the color must not be the only signal:
   - **Reading progress** (`ReadingProgress`): the fill is a real `progressbar` with `aria-valuenow`, and each step has text and an icon. The found count ("N de M datos encontrados") is text too. The bar itself doesn't show a percentage as text, so the progress reaches the user through the steps and the count, not through color.
   - **File scan** (`FileViewer`): the scan line is a motion cue. The status is also in text.

**Accepted, not measured:** the fill of the progress bar on its gray track. Its light end (`brand.intelligenceGlowBeta`) is 1.41:1 against white, below 3:1. The bar is an auxiliary visual; the reading state is carried by the steps and the found count in text. The team decided not to measure it for the delivery.

### Known tension to document

- In **dark mode**, the warning status uses `amber.300` for text and borders, the same value as the glow. They are now separate tokens (`brand.intelligenceGlowBeta` for the AI, `amber.300` for warnings), so changing one doesn't change the other. The status is also never shown by color alone (`CLAUDE.md`: every status has text or an icon with a label).

## Decorative sparkle in validation summary (light mode)

- **What:** the sparkle icon in `ValidationSummary` uses `color.accent.highlight` (`springGreen` `#86EA63`). In light mode it sits on white at about 1.5:1.
- **Decision:** kept, and documented as decorative. No token change.
- **Why it passes the intent of 1.4.11:** the icon is decoration. It never carries information: the summary's status and its text say the same thing without the icon. Nothing is announced or acted on through the icon's color or shape.
- **Not used for:** status, text, focus or any control. If it ever has to carry meaning, it needs a label or a darker token, and this decision is revisited.
- **Status:** accepted below the 3:1 non-text ratio, as decorative. The team decided to keep the brand green for this icon.

## Demo chrome: the comparison divider

- **Tokens:** `demo.divider` (`navy.700`, both modes) and `demo.onDivider` (white, both modes). They are for the Before and after divider and its knob only.
- **Why not a system token:** the divider is part of the demo, not Clara's UI. Keeping it out of the system stops the demo's look from changing product components.
- **Why the same in both modes:** the divider sits over a screenshot and a live page. A fixed dark gray with white arrows reads the same on either.
- **Accessibility:** the knob's arrows are white on `navy.700` (high contrast). The line is decorative divider, and the knob is operable with pointer and keys. In dark mode the line is about 1.2:1 against the surface. It is excluded from the contrast gate on purpose and is not a system component; it is recorded here as a known exception.
