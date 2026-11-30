# Invoice review, Mobile iOS

The web review screen (`#/pagar`) designed for iOS. The annotated mockup is at `#/ios` (`npm run dev`); it shows case B (two fields Clara isn't sure about) and case C (a total read wrong with high confidence). It's a design, not a build.

**Platform choice:** iOS, SwiftUI, iOS 17+.

**Component versions:** see [components/](components/README.md). **Token analysis:** see [tokens.md](tokens.md). The mockup takes its review copy and order from the same code as web.

**The rule:** Prism owns meaning (color, state, copy, formats, how Clara Intelligence shows doubt). iOS owns behavior (navigation, forms, keyboards, previews, text scaling, haptics).

## What comes from where

| # | Part | Origin | SwiftUI | Why |
|---|---|---|---|---|
| 1 | Navigation bar | Native | `NavigationStack`, inline title, "Cancelar"; tab bar hidden with `.toolbar(.hidden, for: .tabBar)` | Back, swipe back and focus order come free |
| 2 | Stepper | Adapted | Subtitle in a `.principal` toolbar item: "Paso 2 de 3" | Three labeled steps don't fit a phone |
| 3 | File viewer | Adapted | A row that opens `QLPreviewController` in a sheet | No room for side by side; Quick Look handles PDF and images with zoom and share |
| 4 | Validation summary | Prism | A custom first `Section`: "Clara" chip, count, one button per flagged field, each row tinted by severity as on web | This is the product's behavior, the same on every platform |
| 5 | Form | Native | `Form` with inset grouped `Section`s | Insets, separators, keyboard avoidance and scrolling |
| 6 | AI field | Adapted | Custom row: label, `TextField` / `DatePicker` (`.compact`), state, reason, one suggestion (`.buttonStyle(.bordered)`) | Prism's anatomy around native inputs |
| 7 | Review and mismatch states | Prism | `Prism.Colors.fgWarning` / `fgCritical`, a leading edge, symbol and text | One state language; never color alone |
| 8 | Primary action | Adapted | `.safeAreaInset(edge: .bottom)`, `.borderedProminent`, `.controlSize(.large)`, capsule, tinted `primaryBase` with `fgOnPrimary` | Stays reachable while the form scrolls |

Also native: date wheel and calendar, decimal pad (`.keyboardType(.decimalPad)`), RFC input (`.textInputAutocapitalization(.characters)`, `.autocorrectionDisabled()`), alerts, haptics.

Also from Prism: Spanish (Mexico) copy, `$18,336.40` and `05 nov 2026` formats, the confidence threshold, and the totals check.

**Typography is brand.** DM Sans (titles) and Inter (text) carry into the native screen with web's sizes and weights, and scale with Dynamic Type. System chrome (status bar, keyboard, pickers, dialogs) stays in SF.

**The Clara chip.** On iOS the summary opens with the "Clara" chip and its sparkle. It's reserved for this kind of suggestion, so the person knows Clara is the one asking. Web's summary shows the sparkle alone, in `intelligence.fg`; the title, meta line and order are the same.

**Actions.** "Cancelar" lives in the navigation bar and "Continuar al pago" is the single primary action, pinned at the bottom. Web places the same pair in one row, secondary left and primary right.

## Icons

SF Symbols replace Prism's web icons (the mockup uses the web ones as stand-ins).

| Meaning | SF Symbol |
|---|---|
| Review | `exclamationmark.triangle` |
| Mismatch | `exclamationmark.circle` |
| Clara Intelligence | `sparkle` (confirm against Clara's AI mark; ship it as a custom symbol if they differ) |
| Invoice file | `doc.text` |

## How the app communicates the flow

The reference was a chat flow (WhatsApp), where each message says who did what. Ours is a native app, so the same story uses the app's own channels. It's drawn under the mockups at `#/ios` with `StoryTimeline`. **Only the review screen is designed in full; the rest is a proposal.**

| Moment | Who | Channel | The person reads |
|---|---|---|---|
| 1. Upload | You | In app, Pagos | "Sube la factura" |
| 2. Reading | Clara | In-app progress; the person can leave | "Clara está leyendo tu factura. Puedes salir. Te avisamos cuando esté lista." |
| 3. Ready | Clara | Push, and an item in the Task tab | "Tu factura está lista. 2 datos necesitan tu revisión." |
| 4. Review | You | Review screen | "2 datos necesitan tu revisión" |
| 5. Confirm | You | Confirm screen, then push when the payment arrives | "Pago programado… Te avisamos cuando llegue." |

- **Can't read the file:** same channels, saying what happened and what to do.
- **No notification permission:** the Task tab holds the same item. Ask for permission in step 2, when its value is clear, not at launch.
- **Lock screen:** no amount or supplier name; finance data stays behind unlock.
- **Opening from the push or the Task tab** lands on the review screen. "Paso 2 de 3" still holds, and "Cancelar" returns to where the person came from.
- **To confirm with the team:** whether upload from the phone is in scope (the brief places the full flow on desktop web), whether the backend can send these pushes, and the name of the Task tab in Spanish.

## Behavior

- **Opening:** VoiceOver focus lands on the summary title ("Revisa 2 datos") with `@AccessibilityFocusState`.
- **Summary row:** `ScrollViewReader.scrollTo(field)`, then focus that field. It doesn't open the keyboard until the user edits.
- **Suggestion:** applies the value, announces it with `AccessibilityNotification.Announcement`, plays `.sensoryFeedback(.success)`, and keeps focus on the field.
- **Totals:** recalculated on every edit, same rule as web: subtotal + IVA = total.
- **Continue with flags left:** the button stays enabled. It scrolls to the summary, announces how many fields are left and plays `.sensoryFeedback(.warning)`.
- **Cancel with edits:** a `confirmationDialog` before discarding.

## Accessibility

- **Dynamic Type:** every `Prism.Typography` style scales relative to a system text style. At accessibility sizes, money rows and the summary rows stack vertically; nothing truncates, including the folio fiscal.
- **VoiceOver:** each field is one element: label, value, state, reason. The suggestion is a separate button and also a custom action on the field.
- **Targets:** at least 44 x 44 pt (Apple's guidance, above WCAG's 24 px).
- **Color:** every state has a symbol and a word. Colors come from the same tokens checked in `docs/contrast.md`.
- **Reduce Motion:** with `accessibilityReduceMotion`, the reveal and the scroll to a field become instant or a fade.
- **Increase Contrast:** the tokens don't have a high-contrast variant yet.

## Tokens

`native/ios/PrismTokens.swift` is generated from `tokens/tokens.json` by `scripts/build-swift.mjs` (`npm run tokens`), next to the web CSS. Change a token once and both platforms move.

| Group | In Swift | Note |
|---|---|---|
| Color | `Prism.Colors` | Semantic only, light and dark in one value. Color primitives aren't exported |
| Spacing, radius, size | `Prism.Spacing`, `.Radius`, `.Size` | Points. The grouped form keeps system insets and radius |
| Typography | `Prism.Typography` | Brand families, sizes and weights (`Font.custom`), each scaling relative to a Dynamic Type style. The app bundles the font files (`UIAppFonts`) |
| Motion | `Prism.Motion` | Durations in seconds, easing as `Animation.timingCurve` |
| Gradients, shadows, hover | Not exported | Each has its reason in [token-differences.md](token-differences.md) |

## Checked and not checked

- **Swift:** type-checked on 2026-11-29 for the iOS simulator with an iOS 17 target. The device check was run on an earlier version, before the brand fonts. It hasn't run in an app, so font loading isn't verified.
- **axe on the mockup (2026-11-29, axe-core 4.14.1, in Chrome):** 0 violations in light and in dark, 24 rules passed in each, color contrast included (WCAG 2.0 to 2.2 A and AA, plus best practices).
- **Measured on the mockup:** the seven touch targets are 48 to 72 px tall (guidance: 44). No text is under 11 px.
- **What this doesn't cover:** the mockup is a picture. Its buttons aren't interactive, so keyboard, roles, focus order, VoiceOver, Dynamic Type at large sizes and Reduce Motion can only be verified on a build. axe doesn't measure non-text contrast; those color pairs are covered by [contrast.md](../../docs/contrast.md).

- **Found by hand and fixed:** the page is `es-MX`, so its English headings, captions and annotations are now marked `lang="en"` (WCAG 3.1.2). The phone stays `es-MX`.

## To improve before building

- Draw the screen at an accessibility text size, to confirm that rows stack and nothing truncates. Check that DM Sans and Inter stay legible there.
- Add high-contrast token values for Increase Contrast.
- In each summary row, VoiceOver must say the state ("Revisa este dato" or "No cuadra"): on screen, icon shape and tint carry it.

## Cut

Landscape and iPad layouts, full designs of the upload, reading and confirm steps (their messages are proposed above), and an Android version.
