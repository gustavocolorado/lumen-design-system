// Shared token loading and reference resolution for the build scripts.
import { readFileSync } from "node:fs";

export function loadTokens(path = "tokens/tokens.json") {
  const tokens = JSON.parse(readFileSync(path, "utf8"));
  const { primitive } = tokens;

  function lookup(ref) {
    const parts = ref.split(".");
    for (const root of [primitive.color, primitive]) {
      let node = root;
      for (const p of parts) node = node?.[p];
      if (node !== undefined && typeof node !== "object") return node;
    }
    throw new Error(`Unresolved token reference {${ref}} in ${path}`);
  }

  const resolve = (value) =>
    typeof value === "string" ? value.replace(/\{([^}]+)\}/g, (_, ref) => String(lookup(ref))) : value;

  // Value of a semantic color by dotted path ("fg.lowEmphasis") in a mode.
  function color(path, mode = "light") {
    let node = tokens.semantic.color;
    for (const p of path.split(".")) node = node?.[p];
    if (node === undefined) throw new Error(`Unknown semantic color ${path}`);
    if (typeof node === "object") node = node[mode];
    return resolve(node);
  }

  return { tokens, resolve, color };
}

export const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/\./g, "-").toLowerCase();
