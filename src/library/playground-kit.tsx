/*
 * What every playground is made of: the shape of a configuration and the helpers that write its code.
 */
import type { ReactNode } from "react";
import { sheets } from "./sheets";

export type Values = Record<string, string | boolean>;
export type Control = { name: string; about: string } & ({ type: "options"; options: string[] } | { type: "boolean" } | { type: "text" });
export type SetValue = (name: string, value: string | boolean) => void;

export type Config = {
  /** What the controls start with. A prop left out starts with its default. */
  start?: Values;
  /** How a prop is offered when the sheet can't say: a control, or why there is none. */
  offers?: Record<string, Control | string>;
  /** The surface the example needs, when it isn't the page's. */
  theme?: (v: Values) => "dark" | "light" | undefined;
  /** The component takes the width it is given. */
  wide?: boolean;
  /** Something the preview does differently from a screen. */
  note?: (v: Values) => string | undefined;
  /** `set` lets the example move its own controls, so using it and setting it say the same. */
  render: (v: Values, set: SetValue) => ReactNode;
  code: (v: Values) => string;
};

export const text = (name: string, about: string): Control => ({ name, about, type: "text" });
export const flag = (name: string, about: string): Control => ({ name, about, type: "boolean" });
export const choice = (name: string, about: string, options: string[]): Control => ({ name, about, type: "options", options });

/** `name="value"`, or braces when the text would break the quotes. */
export const attr = (name: string, value: string) => (/["\\\n]/.test(value) ? `${name}={${JSON.stringify(value)}}` : `${name}="${value}"`);
export const child = (value: string) => (/[{}<>]/.test(value) ? `{${JSON.stringify(value)}}` : value);
const indent = (code: string) => code.replace(/^/gm, "  ");

/** One line when it fits; otherwise one attribute per line. */
export function element(name: string, attrs: (string | false | undefined)[], content?: string): string {
  const list = attrs.filter(Boolean) as string[];
  const open = [name, ...list].join(" ");
  const line = content === undefined ? `<${open} />` : `<${open}>${content}</${name}>`;
  const nested = content?.startsWith("<") || content?.includes("\n");
  if (line.length <= 72 && !nested) return line;
  const head = open.length <= 70 ? `<${open}` : [`<${name}`, ...list.map((a) => `  ${a}`)].join("\n") + "\n";
  if (content === undefined) return `${head.trimEnd()}\n/>`;
  return `${head.trimEnd()}${head.endsWith("\n") ? "\n" : ""}>\n${indent(content)}\n</${name}>`;
}

export const when = (condition: unknown, value: string) => (condition ? value : false);
export const none = () => {};
/** What stays after the example's own button closed or removed it. */
export const closed = (v: Values, closable: unknown) => (v.dismissed && closable ? <span>Cerrado. Usa Reset para verlo otra vez.</span> : null);
/** A typed figure, kept inside its limits so a half-typed one never breaks the example. */
export const num = (value: string | boolean, fallback = 0, min = 0, max = Number.MAX_SAFE_INTEGER) => {
  const n = Number(String(value).trim() || NaN);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

/** The attributes of plain props: what is empty or equal to its default is left out. */
export function plain(component: string, v: Values, ...names: string[]): (string | false)[] {
  const props = sheets.find((s) => s.name === component)!.props;
  return names.map((name) => {
    const value = v[name];
    const fallback = props.find((p) => p.name === name)?.default;
    if (typeof value === "boolean") return value ? name : fallback === "true" ? `${name}={false}` : false;
    return value !== "" && value !== undefined && value !== fallback ? attr(name, value) : false;
  });
}
