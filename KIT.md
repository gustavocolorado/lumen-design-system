# What's in the kit

This is a simplified version of Prism, prepared for this exercise. It gives you a starting point and context so you can spend your time on decisions, not on reverse-engineering.

| Folder | Contents |
|---|---|
| `brand/` | Logo, palette, typography, what we want to leave behind, open questions, and voice and tone |
| `tokens/` | `tokens.json`: Prism's current token structure |
| `components/` | Specs for 18 core components |
| `screens/` | Screenshots of today's product on web and in the native app, and of the components |
| `data/` | Fictional invoices, simulated invoice-reading responses and account data |

## Suggested reading order

1. `brand/brand.md`, to understand what's fixed and what's open
2. `screens/`, to see where the product is today
3. `tokens/tokens.json` and `components/`, to see how it's built
4. `data/README.md`, before you start the flow

## Platforms

Prism is web-only today. It's built in React, and every web app at Clara uses it.

Clara's mobile app mostly uses native components: Apple's Human Interface Guidelines on iOS and Material on Android. It doesn't share tokens or components with Prism yet, so the native screen in the challenge is where you decide what should be shared and what should stay native.

## Tokens

Prism uses two layers:

- **Primitives** hold raw values: color scales, spacing, radius, fonts.
- **Semantic tokens** give them a meaning (`bg.surface`, `fg.lowEmphasis`, `border.focus`), with a light and a dark value.

A reference like `{claraBlue.500}` points to `primitive.color.claraBlue.500`. Product code only uses semantic tokens. Spacing is on a 4px grid, and controls come in 32, 40 and 48.

## Components

| Component | What it's for |
|---|---|
| Button | Actions, in 4 variants and 3 sizes |
| Field and Input | Form controls with label, helper text and validation |
| Select | Picking one option |
| Table | Records, with selection and pinned headers |
| Tag | Status |
| Alert | Messages about the current screen |
| Banner | Announcements, including the Clara Intelligence variant |
| Side Sheet | The default overlay for details, forms and confirmations |
| File Upload | Attaching files, with per-file status |
| Empty State | Lists and sections with nothing to show |
| Stepper | Flows with several steps |
| File Viewer | Previewing invoices and receipts next to a form |
| Currency Input | Money amounts |
| Date Picker | Single dates and ranges |
| Skeleton | Layout placeholders while content loads |
| Toast | Short confirmations that disappear on their own |
| Filters | Several filters behind one control, with chips |
| Radio Card | Choosing one option that needs a description or an amount |

The real Prism has more than 60 components. If you need one that isn't here, design it.

## Screens

| File | What it shows |
|---|---|
| `home.png` | The home dashboard |
| `cards.png` | Corporate cards, with a card's detail open in a side sheet |
| `components.png` | The components in this kit |
| `native/` | The native app today, on iOS and Android |

Use `home.png` or `cards.png` for your before and after.
