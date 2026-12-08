/*
 * The playground: which components have one, what its controls start with and how the choices become a live example
 * and its code. Options, booleans and texts come from the sheet's props; content and events can't be typed in, so
 * each component says here how it offers them. Sample copy is in Spanish, like the product.
 */
import type { ReactNode } from "react";
import { ArrowRight, CircleCheck, Plus } from "lucide-react";
import { Button, Halo, Tag, type ButtonVariant, type TagStatus } from "../components/atoms";
import { Alert, type AlertStatus } from "../components/molecules";
import { sheets, type Prop } from "./sheets";

export type Values = Record<string, string | boolean>;
export type Control = { name: string; about: string } & ({ type: "options"; options: string[] } | { type: "boolean" } | { type: "text" });

type Config = {
  /** What the controls start with. A prop left out starts with its default. */
  start: Values;
  /** How content and event props are offered. */
  offers: Record<string, Control>;
  /** The surface the example needs, when it isn't the page's. */
  theme?: (v: Values) => "dark" | "light" | undefined;
  /** Something the preview does differently from a screen. */
  note?: (v: Values) => string | undefined;
  render: (v: Values) => ReactNode;
  code: (v: Values) => string;
};

const text = (name: string, about: string): Control => ({ name, about, type: "text" });
const flag = (name: string, about: string): Control => ({ name, about, type: "boolean" });

/** `name="value"`, or braces when the text would break the quotes. */
const attr = (name: string, value: string) => (/["\\\n]/.test(value) ? `${name}={${JSON.stringify(value)}}` : `${name}="${value}"`);
const child = (value: string) => (/[{}<>]/.test(value) ? `{${JSON.stringify(value)}}` : value);
const indent = (code: string) => code.replace(/^/gm, "  ");

/** One line when it fits; otherwise one attribute per line. */
function element(name: string, attrs: (string | false)[], content?: string): string {
  const list = attrs.filter(Boolean) as string[];
  const open = [name, ...list].join(" ");
  const line = content === undefined ? `<${open} />` : `<${open}>${content}</${name}>`;
  const nested = content?.startsWith("<");
  if (line.length <= 72 && !nested) return line;
  const head = open.length <= 70 ? `<${open}` : [`<${name}`, ...list.map((a) => `  ${a}`)].join("\n") + "\n";
  if (content === undefined) return `${head.trimEnd()}\n/>`;
  return `${head.trimEnd()}${head.endsWith("\n") ? "\n" : ""}>\n${indent(content)}\n</${name}>`;
}
const when = (condition: unknown, value: string) => (condition ? value : false);
const none = () => {};

/** A trial: these open on their playground, with the uses and the details one button away. */
export const playgroundFirst = ["Button"];

export const playgrounds: Record<string, Config> = {
  Button: {
    start: { children: "Pagar factura" },
    offers: { iconStart: flag("iconStart", "Shows a plus before the label"), iconEnd: flag("iconEnd", "Shows an arrow after the label") },
    theme: (v) => (String(v.variant).startsWith("inverse") ? "dark" : undefined),
    note: (v) => (v.variant === "aiLight" ? "aiLight sits inside a Halo, so the example and the code include it." : undefined),
    render: (v) => {
      const button = (
        <Button
          variant={v.variant as ButtonVariant}
          size={v.size as "sm" | "md" | "lg"}
          iconStart={v.iconStart ? Plus : undefined}
          iconEnd={v.iconEnd ? ArrowRight : undefined}
          loading={Boolean(v.loading)}
          disabled={Boolean(v.disabled)}
        >
          {String(v.children)}
        </Button>
      );
      return v.variant === "aiLight" ? <Halo shape="pill" mode="orbit" glow>{button}</Halo> : button;
    },
    code: (v) => {
      const button = element(
        "Button",
        [
          when(v.variant !== "primary", attr("variant", String(v.variant))),
          when(v.size !== "md", attr("size", String(v.size))),
          when(v.iconStart, "iconStart={Plus}"),
          when(v.iconEnd, "iconEnd={ArrowRight}"),
          when(v.loading, "loading"),
          when(v.disabled, "disabled"),
        ],
        child(String(v.children)),
      );
      return v.variant === "aiLight" ? element("Halo", ['shape="pill"', 'mode="orbit"', "glow"], button) : button;
    },
  },
  Tag: {
    start: { children: "Pagada", status: "success" },
    offers: { icon: flag("icon", "Shows an icon before the text") },
    theme: (v) => (v.variant === "glass" ? "dark" : v.variant === "glass-light" ? "light" : undefined),
    render: (v) => (
      <Tag status={v.status as TagStatus} variant={v.variant as "tint" | "glass" | "glass-light"} icon={v.icon ? CircleCheck : undefined}>
        {String(v.children)}
      </Tag>
    ),
    code: (v) =>
      element(
        "Tag",
        [when(v.status !== "neutral", attr("status", String(v.status))), when(v.variant !== "tint", attr("variant", String(v.variant))), when(v.icon, "icon={CircleCheck}")],
        child(String(v.children)),
      ),
  },
  Alert: {
    start: { title: "No pudimos leer la foto", children: "Toma otra con buena luz o sube el PDF de la factura.", status: "critical", action: "none" },
    offers: {
      children: text("children", "What to do next; empty leaves only the title"),
      action: { name: "action", about: "A link when reading more is optional, a button when it is the way out", type: "options", options: ["none", "link", "button"] },
      onDismiss: flag("onDismiss", "Shows the close button"),
    },
    note: (v) => (v.live ? "The preview isn't announced, so it doesn't speak on every change. The code includes it." : v.onDismiss ? "In the preview the close button does nothing." : undefined),
    render: (v) => (
      <Alert
        status={v.status as AlertStatus}
        title={String(v.title)}
        action={
          v.action === "link" ? (
            <button type="button" className="link-button">Ver horarios</button>
          ) : v.action === "button" ? (
            <Button>Subir otro archivo</Button>
          ) : undefined
        }
        onDismiss={v.onDismiss ? none : undefined}
      >
        {String(v.children) || undefined}
      </Alert>
    ),
    code: (v) =>
      element(
        "Alert",
        [
          when(v.status !== "neutral", attr("status", String(v.status))),
          attr("title", String(v.title)),
          when(v.action === "link", 'action={<button type="button" className="link-button">Ver horarios</button>}'),
          when(v.action === "button", "action={<Button>Subir otro archivo</Button>}"),
          when(v.onDismiss, "onDismiss={close}"),
          when(v.live, "live"),
        ],
        v.children ? child(String(v.children)) : undefined,
      ),
  },
};

/** The controls of a component, in the order of its sheet. */
export function controlsOf(name: string): Control[] {
  const props = sheets.find((s) => s.name === name)!.props;
  const { offers } = playgrounds[name];
  return props.map((p: Prop): Control => {
    if (offers[p.name]) return offers[p.name];
    if (p.kind === "options") return { name: p.name, about: p.about, type: "options", options: p.options! };
    if (p.kind === "boolean" || p.kind === "text") return { name: p.name, about: p.about, type: p.kind };
    throw new Error(`${name}.${p.name} is ${p.kind}: say in playground-config.tsx how it is offered`);
  });
}

export function startOf(name: string): Values {
  const props = sheets.find((s) => s.name === name)!.props;
  const { start } = playgrounds[name];
  return Object.fromEntries(
    controlsOf(name).map((c) => {
      const fallback = props.find((p) => p.name === c.name)?.default;
      const initial = c.type === "boolean" ? fallback === "true" : (fallback ?? (c.type === "options" ? c.options[0] : ""));
      return [c.name, start[c.name] ?? initial];
    }),
  );
}
