#!/usr/bin/env node
// Builds SwiftUI constants from tokens/tokens.json (semantic layer only).
//
//   node scripts/build-swift.mjs [--in tokens/tokens.json] [--out native/ios/PrismTokens.swift]
//
// semantic.platform.ios says what iOS adds, what it can't use and what behaves differently,
// each with a note. The notes also become native/ios/token-differences.md.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { loadTokens } from "./lib/tokens.mjs";

const argv = process.argv.slice(2);
const arg = (name, fallback) => (argv.includes(`--${name}`) ? argv[argv.indexOf(`--${name}`) + 1] : fallback);
const IN = arg("in", "tokens/tokens.json");
const OUT = arg("out", "native/ios/PrismTokens.swift");

const { tokens, resolve } = loadTokens(IN);
const { primitive, semantic } = tokens;
const ios = semantic.platform.ios;
const DOC = join(dirname(OUT), "token-differences.md");

const fail = (message) => {
  throw new Error(`semantic.platform.ios: ${message}`);
};
// A note can't outlive its token.
for (const path of Object.keys(ios.notExported).filter((p) => /^(color|shadow)\./.test(p))) {
  if (path.split(".").reduce((node, key) => node?.[key], semantic) === undefined) fail(`"${path}" is not a token`);
}
const noteFor = (path) => ios.notExported[path] ?? fail(`"${path}" can't be exported and has no note`);

const camel = (parts) =>
  parts
    .join("-")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((p, i) => (i === 0 ? p[0].toLowerCase() + p.slice(1) : p[0].toUpperCase() + p.slice(1)))
    .join("");

/** "#RRGGBB" or "rgba(r, g, b, a)" -> "0xRRGGBB, a". Anything else isn't a flat color. */
function swiftRGB(value) {
  let m = /^#([0-9a-f]{6})$/i.exec(value);
  if (m) return `0x${m[1].toUpperCase()}, 1`;
  m = /^rgba\(\s*(\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\s*\)$/.exec(value);
  if (m) {
    const hex = [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("");
    return `0x${hex.toUpperCase()}, ${Number(m[4])}`;
  }
  return null;
}

const colors = [];
const skipped = [];
function walk(node, path) {
  for (const [key, value] of Object.entries(node)) {
    const next = [...path, key];
    const id = `color.${next.join(".")}`;
    if (ios.notExported[id]) {
      skipped.push(id);
      continue;
    }
    const pair = value && typeof value === "object" && "light" in value && "dark" in value;
    if (value && typeof value === "object" && !pair) {
      walk(value, next);
      continue;
    }
    const light = swiftRGB(resolve(pair ? value.light : value));
    const dark = swiftRGB(resolve(pair ? value.dark : value));
    if (light && dark) colors.push(`        static let ${camel(next)} = Color(light: (${light}), dark: (${dark}))`);
    else fail(`"${id}" can't be exported and has no note`);
  }
}
walk(semantic.color, []);
for (const k of Object.keys(semantic.shadow)) {
  noteFor(`shadow.${k}`);
  skipped.push(`shadow.${k}`);
}

const added = ios.add;
const tint = added["color.tint"].value;
colors.push(`        /// iOS only.\n        static let tint = Color(light: (${swiftRGB(resolve(tint.light))}), dark: (${swiftRGB(resolve(tint.dark))}))`);

const numbers = (entries) => entries.map(([k, v]) => `        static let ${k}: CGFloat = ${v}`);

const spacing = numbers(Object.entries(primitive.spacing).map(([k, v]) => [`s${k.replace(".", "_")}`, v]));
const radius = numbers(Object.entries(semantic.radius).map(([k, v]) => [camel([k]), Number(resolve(v))]));
const size = numbers([
  // Keys starting with "$" are notes, not tokens.
  ...Object.entries(semantic.size).flatMap(([group, values]) => Object.entries(values).filter(([k]) => !k.startsWith("$")).map(([k, v]) => [camel([group, k]), v])),
  ["targetMin", added["size.target.min"].value],
]);

// Each style names its Dynamic Type style, so text scales with the user's setting.
const weights = { 400: "regular", 500: "medium", 600: "semibold", 700: "bold" };
const type = Object.entries(semantic.typography).map(([k, t]) => {
  const style = ios.textStyle[k] ?? fail(`typography "${k}" has no textStyle`);
  const digits = t.numeric === "tabular-nums" ? ".monospacedDigit()" : "";
  // Brand families carry into iOS; relativeTo keeps each style scaling with Dynamic Type.
  return `        static let ${camel([k])} = Font.custom("${tokens.primitive.fontFamily[t.family]}", size: ${t.size}, relativeTo: .${style}).weight(.${weights[t.weight]})${digits}`;
});

const seconds = (ms) => Number((ms / 1000).toFixed(3));
const motion = [];
for (const [group, values] of Object.entries(semantic.motion)) {
  for (const [k, v] of Object.entries(values)) {
    if (group === "easing") {
      const [x1, y1, x2, y2] = v.match(/-?[\d.]+/g).map(Number);
      motion.push(
        `        static func ${camel(["ease", k])}(_ duration: TimeInterval) -> Animation { .timingCurve(${x1}, ${y1}, ${x2}, ${y2}, duration: duration) }`,
      );
    } else {
      motion.push(`        static let ${camel([group, k])}: TimeInterval = ${seconds(v)}`);
    }
  }
}

motion.push(`        static let pressScale: Double = ${added["motion.press.scale"].value}`);

const section = (name, lines) => `    enum ${name} {\n${lines.join("\n")}\n    }`;

const swift = `// Generated by scripts/build-swift.mjs from ${IN}. Do not edit by hand.
// ${skipped.length} tokens aren't exported. Why, and what differs on iOS: token-differences.md.

import SwiftUI
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif

enum Prism {
${[
  section("Colors", colors),
  section("Spacing", spacing),
  section("Radius", radius),
  section("Size", size),
  section("Typography", type),
  section("Motion", motion),
].join("\n\n")}
}

private extension Color {
    /// One color per appearance; follows the system's light and dark mode.
    init(light: (UInt32, Double), dark: (UInt32, Double)) {
#if canImport(UIKit)
        self.init(uiColor: UIColor { traits in
            let (hex, alpha) = traits.userInterfaceStyle == .dark ? dark : light
            return UIColor(red: channel(hex, 16), green: channel(hex, 8), blue: channel(hex, 0), alpha: CGFloat(alpha))
        })
#else
        self.init(nsColor: NSColor(name: nil) { appearance in
            let (hex, alpha) = appearance.bestMatch(from: [.aqua, .darkAqua]) == .darkAqua ? dark : light
            return NSColor(srgbRed: channel(hex, 16), green: channel(hex, 8), blue: channel(hex, 0), alpha: CGFloat(alpha))
        })
#endif
    }
}

private func channel(_ hex: UInt32, _ shift: UInt32) -> CGFloat {
    CGFloat((hex >> shift) & 0xFF) / 255
}
`;

const table = (head, rows) => [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
const show = (v) => (typeof v === "object" ? `light \`${v.light}\`, dark \`${v.dark}\`` : `\`${v}\``);

const doc = `# iOS token differences

Generated by \`scripts/build-swift.mjs\` from \`semantic.platform.ios\` in \`${IN}\`. Do not edit by hand.

Everything not listed here means the same on web and iOS.

## Added for iOS

${table(["Token", "Value", "Why"], Object.entries(added).map(([k, a]) => [`\`${k}\``, show(a.value), a.note]))}

## Not exported

${table(["Token", "Why, and what iOS does"], Object.entries(ios.notExported).map(([k, n]) => [`\`${k}\``, n]))}

## Exported, but used differently

${table(["Token", "Difference"], Object.entries(ios.differs).map(([k, n]) => [`\`${k}\``, n]))}

## Type

iOS keeps the brand families, size and weight. Each style scales with the Dynamic Type style below (relativeTo). There are fewer system styles than Prism styles, so some share one. The app must bundle the font files (UIAppFonts).

${table(["Prism style", "Web size", "Weight", "Dynamic Type"], Object.entries(semantic.typography).map(([k, t]) => [`\`${k}\``, `${t.size}/${t.lineHeight}`, t.weight, `\`.${ios.textStyle[k]}\``]))}
`;

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, swift);
writeFileSync(DOC, doc);
console.log(`swift: ${colors.length} colors, ${skipped.length} not exported (with notes) -> ${OUT}`);
