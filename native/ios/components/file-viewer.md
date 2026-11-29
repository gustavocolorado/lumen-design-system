# FileViewer, iOS

**Version:** 0.1 · **Status:** draft · **Parity:** native · **Based on:** `FileViewer.tsx`, `file-viewer.md`

## Composition

**Atomic level:** organism · **Built from:** a list row, `QLPreviewController` · **Used by:** review screen

| Use | Tokens on iOS | Difference from web, and why |
|---|---|---|
| Row | `fg.highEmphasis`, `fg.lowEmphasis`, `fg.critical` | Quick Look draws the viewer with system colors |
| Reading scan | None | `gradient.intelligence` and `shadow.intelligence` aren't exported |

## Contract (same as web)

The user can compare any value with the document, and sees why a file failed.

## iOS rendering

A row ("Ver factura" and the file name) opens `QLPreviewController` in a sheet. Quick Look provides zoom, pages, share and VoiceOver. Prism draws no toolbar. Closing the sheet returns to the same field and scroll position.

| Case | iOS |
|---|---|
| PDF, JPG, PNG | Quick Look |
| XML | Don't assume Quick Look formats it. Show the text in a monospaced view |
| Loading | System progress in the row |
| Error | Inline message under the row |

The reading scan belongs to the reading step and has no iOS version yet.

## Trade-off

Web shows the document next to the form. On a phone the user has to switch between them. A medium detent that keeps the field visible is worth testing before `ready`.
