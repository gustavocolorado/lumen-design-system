# Case study: Evolve Prism

Thanks for moving forward in the process. The next step is a 1-hour call with our design team, where you’ll walk us through this challenge and a design system from your past work.

## The challenge

Prism is Clara’s design system. We want it to feel more modern and less like old-school fintech, without losing accessibility or usability. Show us how Prism’s visual language could evolve within the brand, and how that evolution reaches every screen through the system.

The kit includes a simplified version of Prism: tokens, components, screens of today’s product, brand assets and sample data. Keep the logo and brand palette. Everything else is open: tokens, typography, color usage, components, layout and motion.

## What to build

* **A before and after.** Apply your evolved system to one of the kit’s existing screens without changing its layout. This shows how far your changes reach through tokens and components alone.
* **An invoice payment flow, as a stress test for your system.** A finance manager in Mexico uploads a supplier invoice, waits while Clara Intelligence reads it, reviews what was found and confirms the payment. Build the full flow on desktop web. Cover Clara Intelligence reading the invoice, a field it isn’t sure about, a field it got wrong, and one error (for example, it can’t read the file). Keep the confirmation simple: the review is where we’ll focus. Show how motion helps the user understand what the AI is doing.
* **The same review screen, native.** Pick iOS or Android and design the review screen for it. Our mobile app uses native components, so annotate what comes from Prism, what stays native and what you adapted. Generate your tokens for that platform from `tokens/tokens.json` (Swift, Kotlin or the format you’d use). You don’t need to build this screen.
* **What the flow asked of the system.** List the tokens and components you added or changed, and why. We’d rather see a new component in Prism than a one-off style in a screen.

## How to deliver it

Create a private repo, commit this kit as it is and make your changes in pull requests against `main`, so we can see how you structure them. Share access with us before the call. The kit is confidential, so keep the repo and any preview private. Use AI as much as you want, and include the instructions and config files you gave your tools, like a CLAUDE.md, rules or skills.

## The call

Be ready to:

* Walk us through what you changed, what you kept and why, and tell us what the AI got wrong and what you finished by hand.
* Make a small change to your code live, with your usual tools.
* Walk us through a design system, component library or major contribution from your past work: how its tokens were structured, how components were reviewed and tested for accessibility, how changes were governed and how you knew people were using it. If it was a team effort, tell us which part was yours.

## Good to know

* Decisions over polish. Rough is fine where it doesn’t matter. Tell us what you cut.
* Everything you change must meet WCAG 2.2 AA. Show us how you checked: contrast for your new color tokens, the flow working with a keyboard, and motion that respects `prefers-reduced-motion`.
* The case and call are in English. Screens can be in Spanish, Portuguese or English.
* You keep your work. We use it only to evaluate your application. The kit is confidential.

---

## Start here

1. **[KIT.md](KIT.md):** what’s in the kit, how tokens and components are organized, and which platforms Prism covers today.
2. **[brand/](brand/brand.md):** the logo, palette and typography you have to keep, what we want to leave behind and how Clara writes.
3. **[screens/](screens/):** today’s product on web and in the native app. Use one of the web screens for your before and after.
4. **[tokens/tokens.json](tokens/tokens.json)** and **[components/](components/):** how Prism is built today.
5. **[data/README.md](data/README.md):** the invoices and simulated responses you’ll need for the flow.
