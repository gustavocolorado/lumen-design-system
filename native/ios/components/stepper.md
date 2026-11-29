# Stepper, iOS

**Version:** 0.1 · **Status:** draft · **Parity:** native · **Based on:** `Stepper.tsx`, `stepper.md`

## Composition

**Atomic level:** organism · **Built from:** navigation title and subtitle · **Used by:** review screen

| Use | Tokens on iOS | Difference from web, and why |
|---|---|---|
| Subtitle | `fg.lowEmphasis` | `selection.*` and the connector line are web only: there's no step indicator |

## Contract (same as web)

The user knows which step they're on and how many there are. Going back never skips ahead.

## iOS rendering

No Prism view. The web spec already collapses to "Paso 2 de 3" on mobile, so iOS shows that as the navigation subtitle (a `.principal` toolbar item on iOS 17). Going back is the navigation stack's job, so completed steps aren't tappable.

The step name is the navigation title. An error step is explained by the screen's content, not by the subtitle.
