# Case study: Evolve Lux

The brief behind this project. For how to run and navigate the repo, see the [README](../README.md).

## The challenge

Lux is Lumen’s design system. We want it to feel more modern and less like old-school fintech, without losing accessibility or usability. Show how Lux’s visual language could evolve within the brand, and how that evolution reaches every screen through the system.

The kit includes a simplified version of Lux: tokens, components, screens of today’s product, brand assets and sample data. Keep the logo and brand palette. Everything else is open: tokens, typography, color usage, components, layout and motion.

## What to build

* **A before and after.** Apply the evolved system to one of the kit’s existing screens without changing its layout. This shows how far the changes reach through tokens and components alone.
* **An invoice payment flow, as a stress test for your system.** A finance manager in Mexico uploads a supplier invoice, waits while Lumen reads it, reviews what was found and confirms the payment. Build the full flow on desktop web. Cover Lumen reading the invoice, a field it isn’t sure about, a field it got wrong, and one error (for example, it can’t read the file). Keep the confirmation simple: the review is where we’ll focus. Show how motion helps the user understand what the AI is doing.
* **The same review screen, native.** Pick iOS or Android and design the review screen for it. Our mobile app uses native components, so annotate what comes from Lux, what stays native and what you adapted. Generate your tokens for that platform from `tokens/tokens.json` (Swift, Kotlin or the format you’d use). You don’t need to build this screen.
* **What the flow asked of the system.** List the tokens and components you added or changed, and why. We’d rather see a new component in Lux than a one-off style in a screen.

## Good to know

* Decisions over polish. Rough is fine where it doesn’t matter.
* Everything you change must meet WCAG 2.2 AA: contrast for new color tokens, the flow working with a keyboard, and motion that respects `prefers-reduced-motion`.
* Screens can be in Spanish, Portuguese or English.

---

## Start here

1. **[KIT.md](../KIT.md):** what’s in the kit, how tokens and components are organized, and which platforms Lux covers today.
2. **[brand/](../brand/brand.md):** the logo, palette and typography to keep, what to leave behind and how Lumen writes.
3. **[screens/](../screens/):** today’s product on web and in the native app. Use one of the web screens for the before and after.
4. **[tokens/tokens.json](../tokens/tokens.json)** and **[components/](../components/):** how Lux is built today.
5. **[data/README.md](../data/README.md):** the invoices and simulated responses the flow needs.
