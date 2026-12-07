#!/usr/bin/env node
// Builds CSS custom properties from tokens/tokens.json.
//
//   node scripts/build-tokens.mjs [--in tokens/tokens.json] [--out src/styles/tokens.css] [--scope :root]
//
// --scope lets the same pipeline emit a second token set under another selector
// (e.g. the baseline tokens under [data-lux="baseline"] for the before/after).
//
// References like {lumenBlue.500} resolve against primitive.color first, then
// against the other primitive groups ({spacing.4}, {radius.md}).
// Semantic colors with { light, dark } emit light values on the scope and dark
// values under prefers-color-scheme and [data-theme="dark"].

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { loadTokens, kebab } from "./lib/tokens.mjs";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]]] : acc), []),
);
const IN = args.in ?? "tokens/tokens.json";
const OUT = args.out ?? "src/styles/tokens.css";
const SCOPE = args.scope ?? ":root";
// The width where components switch to their mobile layout.
const MOBILE_MAX = 720;

const { tokens, resolve } = loadTokens(IN);
const { primitive, semantic } = tokens;

const px = (n) => (typeof n === "number" ? `${n}px` : n);

const light = [];
const dark = [];
const fixed = [];
// Type styles that change on narrow screens: same variable name, smaller value.
const mobile = [];

// Semantic colors: { light, dark } pairs or single values (nav, gradient).
function walkColors(node, path) {
  for (const [key, value] of Object.entries(node)) {
    const name = `--color-${kebab([...path, key].join("-"))}`;
    if (value && typeof value === "object" && "light" in value && "dark" in value) {
      light.push([name, resolve(value.light)]);
      dark.push([name, resolve(value.dark)]);
    } else if (value && typeof value === "object") {
      walkColors(value, [...path, key]);
    } else {
      fixed.push([name, resolve(value)]);
    }
  }
}
walkColors(semantic.color, []);

// Shadows
// A shadow written as a drop (base color + configuration) is built here: the colour is a primitive,
// its alpha and geometry are the variant. Drops are filter values, so they carry no spread.
const hexToRgb = (hex) => {
  const h = hex.replace("#", "");
  const n = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16)).join(", ");
};
const dropValue = (d) => `drop-shadow(${d.x}px ${d.y}px ${d.blur}px rgba(${hexToRgb(resolve(d.color))}, ${d.alpha}))`;
for (const [k, v] of Object.entries(semantic.shadow ?? {})) {
  const value = Array.isArray(v) ? v.map(dropValue).join(" ") : typeof v === "object" ? dropValue(v) : resolve(v);
  fixed.push([`--shadow-${kebab(k)}`, value]);
}

// Typography: one shorthand per style plus the family primitives.
for (const [k, v] of Object.entries(primitive.fontFamily ?? {})) fixed.push([`--font-family-${kebab(k)}`, `"${v}"`]);
const fallback = { heading: "system-ui, sans-serif", body: "system-ui, sans-serif", mono: "ui-monospace, monospace" };
for (const [k, t] of Object.entries(semantic.typography ?? {})) {
  const family = `var(--font-family-${t.family}), ${fallback[t.family] ?? "sans-serif"}`;
  fixed.push([`--font-${kebab(k)}`, `${t.weight} ${px(t.size)}/${px(t.lineHeight)} ${family}`]);
  if (t.mobile) mobile.push([`--font-${kebab(k)}`, `${t.weight} ${px(t.mobile.size)}/${px(t.mobile.lineHeight)} ${family}`]);
  // The font shorthand cannot carry these, so they get their own variables.
  if (t.letterSpacing) fixed.push([`--tracking-${kebab(k)}`, t.letterSpacing]);
  if (t.numeric) fixed.push([`--numeric-${kebab(k)}`, t.numeric]);
}

// Sizes
for (const [group, sizes] of Object.entries(semantic.size ?? {}))
  // Keys starting with "$" are notes (e.g. $description), not tokens.
  for (const [k, v] of Object.entries(sizes)) if (!k.startsWith("$")) fixed.push([`--size-${kebab(group)}-${kebab(k)}`, px(v)]);

// Motion
for (const [group, values] of Object.entries(semantic.motion ?? {}))
  for (const [k, v] of Object.entries(values))
    fixed.push([`--motion-${kebab(group)}-${kebab(k)}`, typeof v === "number" ? `${v}ms` : v]);

// Spacing and radius have no semantic layer in Lux; they're exposed as scales.
for (const [k, v] of Object.entries(primitive.spacing ?? {})) fixed.push([`--space-${k.replace(".", "_")}`, px(v)]);
for (const [k, v] of Object.entries(primitive.radius ?? {})) fixed.push([`--radius-${kebab(k)}`, px(v)]);
// Semantic radius: what each kind of element uses. Components use these, not the scale.
for (const [k, v] of Object.entries(semantic.radius ?? {})) fixed.push([`--radius-${kebab(k)}`, px(Number(resolve(v)))]);

const block = (selector, entries) =>
  `${selector} {\n${entries.map(([n, v]) => `  ${n}: ${v};`).join("\n")}\n}\n`;

const darkSelector = SCOPE === ":root" ? ':root:not([data-theme="light"])' : `${SCOPE}:not([data-theme="light"])`;
const forcedDark = SCOPE === ":root" ? ':root[data-theme="dark"]' : `${SCOPE}[data-theme="dark"]`;
// Theme scopes: any element can set data-theme to flip the colors of its subtree, e.g. a dark
// Lumen panel inside a light page. Only color and shadow values change by mode.
const scopedDark = SCOPE === ":root" ? `${forcedDark},\n[data-theme="dark"]` : forcedDark;
const scopedLight = SCOPE === ":root" ? '[data-theme="light"]' : `${SCOPE} [data-theme="light"]`;

const css = [
  `/* Generated by scripts/build-tokens.mjs from ${IN}. Do not edit by hand. */\n`,
  block(SCOPE, [...fixed, ...light]),
  `@media (prefers-color-scheme: dark) {\n${block(darkSelector, dark).replace(/^/gm, "  ").trimEnd()}\n}\n`,
  block(scopedDark, dark),
  block(scopedLight, light),
  // A media query cannot read a custom property, so the width is written here.
  ...(mobile.length ? [`@media (max-width: ${MOBILE_MAX}px) {\n${block(SCOPE, mobile).replace(/^/gm, "  ").trimEnd()}\n}\n`] : []),
].join("\n");

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, css);
console.log(`tokens: ${fixed.length + light.length} variables (${dark.length} with dark values, ${mobile.length} with mobile values) -> ${OUT}`);
