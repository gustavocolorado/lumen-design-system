# Prism components on iOS

How each component on the review screen translates to iOS. The web specs in `components/` stay as they are; these are the **iOS versions** of the same components.

## Versioning

A component is one thing with one meaning and one version per platform. Platforms don't need matching numbers.

| Field | Meaning |
|---|---|
| Version | `major.minor`. Major: anatomy or behavior contract changes. Minor: new state or variant |
| Status | `draft` (documented), `ready` (reviewed by design and iOS, can be built), `shipped` (in the app) |
| Based on | The web spec and code it was read from (first read at commit `6eb1f25`; summary rows, typography and the Lumen mark updated on 2026-11-29) |

**Contract** is what must match on every platform: states and their meaning, content order, copy, formats and accessibility. A contract change updates every platform's file in the same pull request. **Rendering** (controls, navigation, type, motion curve) belongs to each platform.

## Parity types

- **Shared:** same contract and anatomy; custom SwiftUI view using Prism tokens.
- **Adapted:** same contract, different anatomy, built around a native control.
- **Native:** Prism ships no component; it only says how to configure the system one.

## Review screen

| Component | Parity | iOS | Status | Effort |
|---|---|---|---|---|
| [ConfidenceMarker](confidence-marker.md) | Shared | 0.1 | draft | Low |
| [ValidationSummary](validation-summary.md) | Shared | 0.1 | draft | Medium |
| [AIField](ai-field.md) | Adapted | 0.1 | draft | High |
| [Field and inputs](field.md) | Adapted | 0.1 | draft | Medium |
| [Button](button.md) | Adapted | 0.1 | draft | Low |
| [Tag](tag.md) | Shared | 0.1 | draft | Low |
| [Alert](alert.md) | Adapted | 0.1 | draft | Medium |
| [FileViewer](file-viewer.md) | Native | 0.1 | draft | Low |
| [Stepper](stepper.md) | Native | 0.1 | draft | Low |
| [SectionCard](section-card.md) | Native | 0.1 | draft | Low |

Build order: tokens, then ConfidenceMarker, Button and Field; AIField on top of them; ValidationSummary last.

## Atomic map

```
tokens        primitive → semantic → semantic.platform.ios
atoms         ConfidenceMarker · Button · Tag · Input
molecules     Field (CurrencyInput, DatePicker) · AIField · Alert · SectionCard
organisms     ValidationSummary · FileViewer · Stepper
screen        Invoice review
```

AIField is the clearest chain: Field + Input + ConfidenceMarker + Button. Each file lists its level, parts and tokens under **Composition**. There are no component-level tokens: components read semantic tokens directly. Token differences: [../token-differences.md](../token-differences.md).

## Not analyzed

The other steps of the flow need FileUpload, ReadingProgress, Skeleton, RadioCardGroup, SummaryList and Toast on iOS. They have no iOS version yet.

## Spec drift to fix first

An iOS version can't be `ready` while the web spec and the web code disagree.

| Component | Spec says | Code does |
|---|---|---|
| Button | Radius `md`; secondary has a `primary.base` border | Pill radius; secondary border is `border.control`; adds `tonal` and Intelligence variants not in the spec |
| Tag | `glass` is the default variant | The default is `tint`, which the spec doesn't list |

ValidationSummary, AIField and ConfidenceMarker now have web specs in `components/`. The iOS files follow the code.
