# Invoice review, iOS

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
| 4 | Validation summary | Prism | A custom first `Section`: Intelligence chip, count, one button per flagged field | This is the product's behavior, the same on every platform |
| 5 | Form | Native | `Form` with inset grouped `Section`s | Insets, separators, keyboard avoidance and scrolling |
| 6 | AI field | Adapted | Custom row: label, `TextField` / `DatePicker` (`.compact`), state, reason, one suggestion (`.buttonStyle(.bordered)`) | Prism's anatomy around native inputs |
| 7 | Review and mismatch states | Prism | `Prism.Colors.fgWarning` / `fgCritical`, a leading edge, symbol and text | One state language; never color alone |
| 8 | Primary action | Adapted | `.safeAreaInset(edge: .bottom)`, `.borderedProminent`, `.controlSize(.large)`, capsule, tinted `primaryBase` with `fgOnPrimary` | Stays reachable while the form scrolls |

Also native: date wheel and calendar, decimal pad (`.keyboardType(.decimalPad)`), RFC input (`.textInputAutocapitalization(.characters)`, `.autocorrectionDisabled()`), alerts, haptics.

Also from Prism: Spanish (Mexico) copy, `$18,336.40` and `05 nov 2026` formats, the confidence threshold, and the totals check.

## Icons

SF Symbols replace Prism's web icons (the mockup uses the web ones as stand-ins).

| Meaning | SF Symbol |
|---|---|
| Review | `exclamationmark.triangle` |
| Mismatch | `exclamationmark.circle` |
| Clara Intelligence | `sparkle` (confirm against Clara's AI mark; ship it as a custom symbol if they differ) |
| Invoice file | `doc.text` |

## Behavior

- **Opening:** VoiceOver focus lands on the summary title ("Revisa 2 datos") with `@AccessibilityFocusState`.
- **Summary row:** `ScrollViewReader.scrollTo(field)`, then focus that field. It doesn't open the keyboard until the user edits.
- **Suggestion:** applies the value, announces it with `AccessibilityNotification.Announcement`, plays `.sensoryFeedback(.success)`, and keeps focus on the field.
- **Totals:** recalculated on every edit, same rule as web: subtotal + IVA = total.
- **Continue with flags left:** the button stays enabled. It scrolls to the summary, announces how many fields are left and plays `.sensoryFeedback(.warning)`.
- **Cancel with edits:** a `confirmationDialog` before discarding.

## Accessibility

- **Dynamic Type:** only system text styles (`Prism.Typography` maps to them). At accessibility sizes, money rows and the summary rows stack vertically; nothing truncates, including the folio fiscal.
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
| Typography | `Prism.Typography` | Each web style maps to the closest Dynamic Type style; SF replaces DM Sans and Inter so text scales as users expect |
| Motion | `Prism.Motion` | Durations in seconds, easing as `Animation.timingCurve` |
| Gradients, shadows, hover | Not exported | Each has its reason in [token-differences.md](token-differences.md) |

## Checked and not checked

- The Swift file type-checks against the iOS 27.2 SDK (Xcode 27.2), simulator and device, with an iOS 17 deployment target. It hasn't run in an app.
- The mockup passes axe in light and dark. That says nothing about the native app: VoiceOver, Dynamic Type and Reduce Motion need a build.

## Cut

Landscape and iPad layouts, the upload, reading and confirm steps, and an Android version.
