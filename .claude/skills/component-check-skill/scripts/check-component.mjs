#!/usr/bin/env node
// The mechanical part of Component-Check-Skill. Run from the repo root:
//
//   node .claude/skills/component-check-skill/scripts/check-component.mjs SegmentedControl
//
// It checks that the files exist and that styles don't hardcode values. It doesn't check
// behavior, accessibility or how the component looks.

import { existsSync, readFileSync } from "node:fs";

const name = process.argv[2];
if (!name || !/^[A-Z][A-Za-z0-9]*$/.test(name)) {
  console.error("Usage: check-component.mjs <ComponentName>");
  process.exit(2);
}
if (!existsSync("src/components")) {
  console.error("Run this from the repo root.");
  process.exit(2);
}

let failures = 0;
const report = (ok, text) => {
  if (!ok) failures++;
  console.log(`${ok ? "pass" : "FAIL"}  ${text}`);
};
const read = (file) => readFileSync(file, "utf8");

const level = ["atoms", "molecules", "organisms"].find((l) => existsSync(`src/components/${l}/${name}.tsx`));
report(!!level, level ? `code in src/components/${level}/` : `no src/components/*/${name}.tsx`);
if (!level) process.exit(1);

report(new RegExp(`from "\\./${name}"`).test(read(`src/components/${level}/index.ts`)), `exported from ${level}/index.ts`);

const spec = `components/${name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Z])([A-Z][a-z])/g, "$1-$2").toLowerCase()}.md`;
report(existsSync(spec), `spec ${spec}`);

report(new RegExp(`<${name}[\\s/>]`).test(read("src/catalog/Catalog.tsx")), "rendered in the catalog (check that the specimen shows its variants and states)");

// Comments are blanked, keeping line numbers.
const code = (file) =>
  read(file)
    .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "))
    .replace(/(^|\s)\/\/.*$/gm, "$1");

const found = [];
for (const file of [`src/components/${level}/${name}.tsx`, `src/components/${level}/${name}.css`].filter(existsSync)) {
  code(file)
    .split("\n")
    .forEach((line, i) => {
      const color = /(?<!href=")#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b(?!-)|\b(?:rgba?|hsla?)\(/i.test(line);
      const px = file.endsWith(".css") && /^\s*(?:padding|margin|gap|row-gap|column-gap|border-radius)[a-z-]*\s*:[^;]*\d+px/.test(line);
      if (color || px) found.push(`${file}:${i + 1}  ${line.trim()}`);
    });
}
report(found.length === 0, "no hardcoded colors or raw px spacing and radius");
for (const f of found) console.log(`      ${f}`);

console.log(failures ? `\n${failures} check(s) failed.` : "\nFile checks passed. Continue with the manual checks in SKILL.md.");
process.exit(failures ? 1 : 0);
