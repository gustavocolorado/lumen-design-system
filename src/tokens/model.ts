import tokens from "../../tokens/tokens.json";

/*
 * The token file as rows for the #/tokens page. Everything comes from tokens/tokens.json, so editing
 * a token changes the page. The web and Swift names follow the two build scripts; tests/token-model
 * fails if a name here isn't in their output.
 */

type Tree = { [key: string]: unknown };

const semantic = tokens.semantic;
const primitive = tokens.primitive as unknown as Tree;
const ios = semantic.platform.ios;
const notExported: Record<string, string> = ios.notExported;
const differs: Record<string, string> = ios.differs;

export type Category = "color" | "typography" | "size" | "radius" | "shadow" | "motion";
export type IosStatus = "same" | "differs" | "not-exported" | "ios-only";

export type Value = {
  /** What the token points to, e.g. "lumenBlue.500", or "written by hand". */
  origin: string;
  /** The resolved value. */
  css: string;
};

export type TokenRow = {
  /** Path as written in notes, e.g. "color.fg.link". */
  id: string;
  category: Category;
  light: Value;
  /** Only when dark differs from light by definition. */
  dark?: Value;
  /** The usage rule the token source gives for its group (its "$description"). Shown as a rule, not an iOS note. */
  usage?: string;
  web?: string;
  swift?: string;
  ios: IosStatus;
  note?: string;
};

export const HAND = "written by hand";
const RAW = /#[0-9a-f]{3,8}\b|rgba?\(/i;

function lookup(ref: string): string {
  for (const root of [primitive.color as Tree, primitive]) {
    let node: unknown = root;
    for (const part of ref.split(".")) node = (node as Tree | undefined)?.[part];
    // Radius and spacing are referenced as {radius.lg}; "spacing.0.5" never is.
    if (node !== undefined && typeof node !== "object") return String(node);
  }
  throw new Error(`Unresolved token reference {${ref}}`);
}

function value(raw: unknown, unit = ""): Value {
  const text = String(raw);
  const refs = [...text.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]);
  const css = text.replace(/\{([^}]+)\}/g, (_, ref: string) => lookup(ref));
  const origin = refs.length ? refs.join(" · ") : HAND;
  return { origin, css: `${css}${unit}` };
}

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/\./g, "-").toLowerCase();

const camel = (parts: string[]) =>
  parts
    .join("-")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((p, i) => (i === 0 ? p[0].toLowerCase() + p.slice(1) : p[0].toUpperCase() + p.slice(1)))
    .join("");

/** The note for a token: its own entry, or a group entry such as "color.glass.*". */
function noteIn(map: Record<string, string>, id: string) {
  if (map[id]) return map[id];
  const group = Object.keys(map).find((key) => key.endsWith(".*") && id.startsWith(key.slice(0, -1)));
  return group ? map[group] : undefined;
}

function status(id: string): Pick<TokenRow, "ios" | "note"> {
  const excluded = noteIn(notExported, id);
  if (excluded) return { ios: "not-exported", note: excluded };
  const different = noteIn(differs, id);
  if (different) return { ios: "differs", note: different };
  return { ios: "same" };
}

function row(base: Omit<TokenRow, "ios" | "note">): TokenRow {
  const s = status(base.id);
  return { ...base, ...s, swift: s.ios === "not-exported" ? undefined : base.swift };
}

function colorRows(node: Tree, path: string[] = []): TokenRow[] {
  return Object.entries(node).flatMap(([key, v]) => {
    const next = [...path, key];
    const pair = typeof v === "object" && v !== null && "light" in v && "dark" in v;
    if (typeof v === "object" && v !== null && !pair) return colorRows(v as Tree, next);
    const modes = pair ? (v as { light: string; dark: string }) : undefined;
    return [
      row({
        id: `color.${next.join(".")}`,
        category: "color",
        light: value(modes ? modes.light : v),
        dark: modes ? value(modes.dark) : undefined,
        web: `--color-${kebab(next.join("-"))}`,
        swift: `Lux.Colors.${camel(next)}`,
      }),
    ];
  });
}

type DropSpec = { color: string; alpha: number; x: number; y: number; blur: number };

/** A drop (base color plus configuration) written as the CSS the generator emits, with its color resolved. */
function dropCss(d: DropSpec): string {
  const hex = lookup(d.color.replace(/[{}]/g, ""));
  const h = hex.replace("#", "");
  const n = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const rgb = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16)).join(", ");
  return `drop-shadow(${d.x}px ${d.y}px ${d.blur}px rgba(${rgb}, ${d.alpha}))`;
}

function shadowValue(raw: unknown): Value {
  if (typeof raw === "string") return value(raw);
  const list = (Array.isArray(raw) ? raw : [raw]) as DropSpec[];
  return { origin: list.map((d) => d.color).join(" · "), css: list.map(dropCss).join(" ") };
}

const shadows = Object.entries(semantic.shadow).map(([k, v]) => row({ id: `shadow.${k}`, category: "shadow", light: shadowValue(v), web: `--shadow-${kebab(k)}` }));

type TypeStyle = { family: string; size: number; lineHeight: number; weight: number; mobile?: { size: number; lineHeight: number } };
const textStyle: Record<string, string> = ios.textStyle;
const typography: TokenRow[] = Object.entries(semantic.typography as Record<string, TypeStyle>).map(([k, t]) => ({
  id: `typography.${k}`,
  category: "typography",
  light: { origin: `fontFamily.${t.family}`, css: `${t.size}/${t.lineHeight} · ${t.weight}${t.mobile ? ` · mobile ${t.mobile.size}/${t.mobile.lineHeight}` : ""}` },
  web: `--font-${kebab(k)}`,
  swift: `Lux.Typography.${camel([k])}`,
  ios: "differs",
  note: `Same family, size and weight as web. Scales with Dynamic Type relative to .${textStyle[k]}. The app bundles the font files.`,
}));

const sizes = Object.entries(semantic.size as Record<string, Record<string, number | string>>).flatMap(([group, values]) =>
  Object.entries(values).filter(([k]) => !k.startsWith("$")).map(([k, v]) =>
    row({
      id: `size.${group}.${k}`,
      category: "size",
      light: { origin: HAND, css: `${v}px` },
      web: `--size-${kebab(group)}-${kebab(k)}`,
      swift: `Lux.Size.${camel([group, k])}`,
      // A group's $description is its usage rule. It shows once, on the group's first token, so the table doesn't repeat it.
      usage: k === Object.keys(values).find((key) => !key.startsWith("$")) && typeof values["$description"] === "string" ? values["$description"] : undefined,
    }),
  ),
);

const radii = Object.entries(semantic.radius as Record<string, string>).map(([k, v]) =>
  row({ id: `radius.${k}`, category: "radius", light: value(v, "px"), web: `--radius-${kebab(k)}`, swift: `Lux.Radius.${camel([k])}` }),
);

const motion = Object.entries(semantic.motion as Record<string, Record<string, string | number>>).flatMap(([group, values]) =>
  Object.entries(values).map(([k, v]) =>
    row({
      id: `motion.${group}.${k}`,
      category: "motion",
      light: { origin: HAND, css: typeof v === "number" ? `${v}ms` : v },
      web: `--motion-${kebab(group)}-${kebab(k)}`,
      swift: `Lux.Motion.${group === "easing" ? camel(["ease", k]) : camel([group, k])}`,
    }),
  ),
);

const tint = ios.add["color.tint"];
const iosOnly: TokenRow[] = [
  { id: "color.tint", category: "color", light: value(tint.value.light), dark: value(tint.value.dark), swift: "Lux.Colors.tint", ios: "ios-only", note: tint.note },
  { id: "size.target.min", category: "size", light: { origin: HAND, css: `${ios.add["size.target.min"].value}pt` }, swift: "Lux.Size.targetMin", ios: "ios-only", note: ios.add["size.target.min"].note },
  { id: "motion.press.scale", category: "motion", light: { origin: HAND, css: String(ios.add["motion.press.scale"].value) }, swift: "Lux.Motion.pressScale", ios: "ios-only", note: ios.add["motion.press.scale"].note },
];

export const rows: TokenRow[] = [...colorRows(semantic.color as Tree), ...typography, ...sizes, ...radii, ...shadows, ...motion, ...iosOnly];

/** Color values (light and dark counted separately) that skip primitives. */
export const handWrittenColors = rows
  .filter((r) => r.category === "color" && r.ios !== "ios-only")
  .flatMap((r) => [r.light, r.dark])
  .filter((v): v is Value => !!v && v.origin === HAND && RAW.test(v.css)).length;

export const colorScales = Object.entries(tokens.primitive.color as Record<string, string | Record<string, string>>);
export const spacingScale = Object.entries(tokens.primitive.spacing).sort((a, b) => a[1] - b[1]);
export const radiusScale = Object.entries(tokens.primitive.radius);
export const fontFamilies = Object.entries(tokens.primitive.fontFamily);

export const iosNotes = {
  added: iosOnly,
  notExported: Object.entries(notExported),
  differs: Object.entries(differs),
};
