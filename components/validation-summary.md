# ValidationSummary

The review's table of contents: what Lumen read well, what needs a look and what doesn't add up. Organism.

## Anatomy

- Sparkle icon in `intelligence.fg`, the same as on suggestion fields. With nothing flagged, a success check.
- Title and meta line.
- One button per flagged field: severity icon, field label, detail and "Revisar". The row is tinted with `bg.warning` or `bg.critical`.

## Contract (same on every platform)

- Title: "Lumen leyó todo con confianza", "1 dato necesita tu revisión" or "N datos necesitan tu revisión".
- Meta: how many fields were read with high confidence, plus "Revisa el resto antes de pagar." when something is flagged.
- Mismatches go first.
- Selecting an item takes the person to the field and moves focus there.

## Accessibility

A section named by its title. Each severity has its own icon shape and text, so color isn't the only signal. iOS version: [native/ios](../native/ios/components/validation-summary.md).
