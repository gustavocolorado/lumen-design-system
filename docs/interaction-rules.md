# Interaction rules

Rules for how Prism components behave and how screens arrange them. Each rule says what it is, why, and where it lives in the code. The rules are the system's: a screen follows them instead of inventing its own.

Status values: **enforced** (the component does it), **convention** (screens must follow it; no code check yet), **to verify** (applied, not checked in a browser or with assistive tech yet).

## Emphasis and actions

### R1. One primary action per view
- **Rule:** a view has one high-emphasis (primary) action. Other actions are medium (secondary, tonal) or low (ghost).
- **Why:** the eye needs one place to go. Two primaries compete, and the user can't tell which one moves the task forward.
- **Where:** `Button.tsx` (doc comment), `Home.tsx` (the "Pagar a proveedor" note), `StatCard.tsx` (footer actions stay medium and low).
- **Status:** convention.

### R2. Action order: secondary left, primary right
- **Rule:** in an action row, the secondary action (back, cancel, other task) is on the left and the primary action is last, on the right.
- **Why:** the primary is always where the eye ends after reading the row, and in left-to-right reading it's the final choice.
- **Where:** `PageHeader.tsx` (the doc comment: "primary last (right)"), `PayInvoice.tsx` (review, confirm, and scheduled-payment rows).
- **Status:** convention. `PageHeader` documents it but doesn't enforce it.

### R3. Actions in one row share a size
- **Rule:** the buttons of one action row use the same size. Action rows of the payment flow use `lg` (48 px).
- **Why:** mixed heights make the row look misaligned, even when each button is correct on its own.
- **Where:** `PayInvoice.tsx`, `.pay__actions` and `.pay__row`.
- **Status:** convention.

### R4. Actions are rows that align to the end
- **Rule:** an action row aligns to the right edge of its container (`justify-content: flex-end`).
- **Why:** the actions sit where the user finishes reading, in the same place on every screen.
- **Where:** `PayInvoice.css`, `.pay__actions` and `.pay__row`.
- **Status:** convention.

### R5. Button labels are infinitive verbs, three words at most
- **Rule:** "Pagar factura", "Ver sugerencias". No nouns alone, no sentences.
- **Why:** the label says what happens when the user presses it.
- **Where:** `Button.tsx` (doc comment).
- **Status:** convention. Not yet audited across every screen.

### R6. Icon-only buttons are named by what they do
- **Rule:** an icon with no visible text has a required label that says the action ("Ampliar gráfica"), not the icon's name.
- **Why:** screen reader users hear the label, and the icon alone doesn't say what happens.
- **Where:** `IconButton.tsx` (required `label`, doc comment).
- **Status:** enforced in `IconButton`.

### R7. Targets are at least 24 × 24 px
- **Rule:** every interactive control has a target of at least 24 × 24 px. Icon-only buttons use 32 or 40 px.
- **Why:** WCAG 2.2 AA (2.5.8). A smaller glyph is fine if its target stays large (see `size.icon.xs`).
- **Where:** `IconButton.tsx`, `IntelligenceCard.css` (the 12 px pause glyph inside a 24 px target).
- **Status:** enforced for the components listed; to verify for the rest.

## Focus and keyboard

### R8. Focus follows the work
- **Rule:** when an action removes the control the user was on, or changes the step, focus moves to the next meaningful element: the field that needs attention, or the heading of the new step.
- **Why:** a keyboard user who presses a button that disappears would otherwise drop to the top of the page.
- **Where:** `AIField.tsx` (focus moves to the field after the suggestion is accepted), `PayInvoice.tsx` (focus on the reading heading when Lumen starts, and on the step heading at each step change).
- **Status:** enforced in these screens; to verify with a full keyboard walkthrough.

### R9. Summaries move focus to the problem
- **Rule:** a validation summary lists the problems and each item moves focus to its field. Focus stays visible (2 px `border.focus`).
- **Why:** the user can fix every problem without searching for it.
- **Where:** `ValidationSummary.tsx`, `Field.tsx` (control `id`, so the screen can focus it).
- **Status:** enforced in the components; to verify end to end.

### R10. Keys that match the control
- **Rule:** a control that moves through values responds to arrow keys, and Home and End go to the ends. A slider with a visible knob is operable without a mouse.
- **Why:** the knob is the only way to move the divider; without keys it's a mouse-only control.
- **Where:** `BeforeAfter.tsx` (`onKnobKey`: arrows ±5, Shift ±10, Home 0, End 100).
- **Status:** enforced for the comparison knob. The iframe theme switch in slider mode is not reachable by keyboard yet (open item).

### R10b. Tables: one Tab stop, the record is the unit
- **Rule:** a table body has one Tab stop. Up and Down move between records (rows), Home and End go to the first and last record. The focused row shows the focus ring around the whole record, not one cell.
- **Why:** rows are not focusable by default, so a keyboard user could not reach any record in a list. Selecting a record as a whole matches how people read a list.
- **Where:** `Table.tsx` (roving focus on rows), `Table.css` (focus ring on the row). Used by the transactions list on Home and the tokens tables.
- **Status:** enforced in `Table`; verified on Home with arrow keys.

### R11. Escape closes overlays
- **Rule:** any overlay (dialog, menu, toast with an action) closes with Escape.
- **Why:** the keyboard user needs a way out that doesn't depend on finding a close button.
- **Where:** overlay components; none yet in this set beyond the toast.
- **Status:** convention. To verify when an overlay is used.

## Status, feedback and announcements

### R12. Status always has text
- **Rule:** a status is a label, an icon with a label, or both. Color only reinforces it.
- **Why:** color alone fails for color-blind users and in grayscale.
- **Where:** `Tag.tsx` (doc comment), `SegmentedControl.tsx` (status dot, always paired with the label).
- **Status:** enforced.

### R13. Announce only what the user must know
- **Rule:** an update is announced when the user needs it: an error after an action, the active step of a reading, a status change. Passive content stays quiet. Redundant numbers are hidden from screen readers when the progress bar already announces them.
- **Why:** constant announcements are noise; missing ones leave the user waiting.
- **Where:** `Alert.tsx` (announce on appear, off for alerts present on load), `ReadingProgress.tsx` (`aria-live="polite"` on the active step; the visible percentage is `aria-hidden`), `ReadingRing.tsx`, `Spinner.tsx` (pass `null` when a parent already announces).
- **Status:** enforced.

### R14. Toasts confirm, they don't carry the only path
- **Rule:** a toast is short and in the past tense ("Pago programado."). It never holds the only way to something important.
- **Why:** toasts disappear. A user who missed one needs another way to reach the result.
- **Where:** `Toast.tsx` (doc comment).
- **Status:** convention.

### R15. Errors say what happened and what to do
- **Rule:** an error names the problem and the next step: "No pudimos leer la foto" plus "Toma otra con buena luz…". Retry or a new file are the two ways out.
- **Why:** an error without a next step is a dead end.
- **Where:** `PayInvoice.tsx` (the unreadable and invalid states).
- **Status:** enforced in the flow; convention for future screens (`brand/voice-and-tone.md`).

## Motion and Intelligence

### R16. Motion respects reduced motion, and the site has its own switch
- **Rule:** motion uses `motion.*` tokens. Reduced motion means an instant change, with no delay. It applies when either the system asks for it (`prefers-reduced-motion`) or the site's switch "Reducir movimiento" is on. The switch sits inside the product side navigation's Configuración group. The switch starts from the system setting; a click makes an explicit choice, saved on the device.
- **Why:** motion can cause discomfort, and a delayed reveal can hide content. People should not have to change their whole computer to reduce motion on one site.
- **Where:** `base.css` (CSS: `data-motion="reduce"` and the system query, with `data-motion="full"` as an explicit override), `lib/motion.ts` (the choice, read by JavaScript such as `Count` and the insight rotation), `SideNav.tsx` (the switch inside the Configuración group on product screens: Home and Pagar factura).
- **Status:** enforced. Verified in the browser: the switch changes the setting and the transitions; `Count` shows its value at first paint under reduced motion.

### R17. Lumen's light has one meaning per state
- **Rule:** a beam (one pass of light) marks a value Lumen just read. A lit ring marks a value Lumen suggests and waits for the user to confirm. The ring stops at focus, and focus stays in the Intelligence color family.
- **Why:** the user must tell "read" from "suggested" without a label.
- **Where:** `Field.css` (the Luz de IA standard), `Halo.tsx` (`ring` off for one-time cues).
- **Status:** enforced in `Field`; to verify with the flow's review step.

### R18. Motion explains what the AI is doing
- **Rule:** the reading motion shows the step Lumen is on, not decoration. Bars and steps move in reading order.
- **Why:** the brief asks for motion that helps the user understand the AI.
- **Where:** `ReadingProgress.css` (glint along the filled part while reading), `BarChart.css` (bars rise in reading order).
- **Status:** convention; to verify on screen.

## Open items from this review

- Audit button labels on every screen against R5 (not done yet).
- The iframe theme switch in slider mode is not keyboard reachable (R10).
- R8 and R11 need a full keyboard walkthrough.
- Reduced-motion behavior (R16) needs a check in a browser with the preference on.
