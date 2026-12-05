# ReadingRing

The compact form of [ReadingProgress](../src/components/organisms/ReadingProgress.tsx): a ring that fills as Lumen reads a document, with the percent in the center, a label and a status line. Use it on the AI light surface where there is no room for the full card, such as a side panel or a mobile step. It is an exploration for the invoice flow.

## Anatomy

- **Dial:** 192 px (`size.control.lg` × 4), `radius.pill`, on `aiLight.raised`, inside a [Halo](../src/components/atoms/Halo.tsx) (`shape="pill"`, `mode="orbit"`, `glow`).
- **Ring:** 8 px wide (`space.2`), inset 12 px (`space.3`). The track is `aiLight.track`; the fill is `gradient.haloRing`, revealed clockwise.
- **Value:** the percent in `amount.xl` (tabular figures) with a `%` unit in `label.md`, both in `aiLight.onSurface`.
- **Label:** `label.md`, 12 px under the dial (`space.3`). **Status:** `body.sm` in `aiLight.onSurfaceLow`, one line.

## Props

| Prop | Use for |
|---|---|
| `percent` | 0 to 100, rounded for display. |
| `label` | The accessible name of the progressbar, e.g. "Lectura de la factura". |
| `status` | What Lumen is doing now, e.g. "Leyendo los conceptos". Announced politely when it changes. |
| `done` | The reading finished: the light sweeps once and stops, and the status says it is ready. |

## States

| State | Look |
|---|---|
| Reading | The ring fills toward `percent`; the Halo light orbits in a loop. |
| Done | The ring is complete; the light sweeps once and stops. |

## Behavior

- The fill angle eases toward each new value (`motion.duration.deliberate`, `motion.easing.standard`).
- Under reduced motion the angle changes at once and the light does not travel (the base rule in `src/styles/base.css`).

## Where it is used

- AI light page and the AI light catalog tab. Not used in the product screens yet.

## Accessibility

- The dial is a `progressbar` named by the label (`aria-labelledby`), with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`. The number inside is `aria-hidden` so it is not read twice.
- The status line is `aria-live="polite"`, so the step Lumen is on is announced as it changes.
- The percent and the status are text: nothing depends on the ring's color or the light.
- Contrast: the value and the label use `aiLight.onSurface`, checked on `aiLight.surface` and `aiLight.raised`; the unit and the status use `aiLight.onSurfaceLow`, checked on both too. The ring is non-text and the percent next to it carries the value.
