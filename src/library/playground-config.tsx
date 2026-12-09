/*
 * The playground: every component has one (it opens on it, with the uses and details one button away). Options,
 * booleans and texts come from the sheet's props; content, events and data can't be typed in, so each component says
 * here how it offers them, or why it doesn't.
 */
import { sheets, type Prop } from "./sheets";
import { actionPlaygrounds } from "./playground-actions";
import { displayPlaygrounds } from "./playground-display";
import { formPlaygrounds } from "./playground-forms";
import { lumenPlaygrounds } from "./playground-lumen";
import { navigationPlaygrounds } from "./playground-navigation";
import { pilotPlaygrounds } from "./playground-pilot";
import type { Config, Control, Values } from "./playground-kit";

export type { Config, Control, SetValue, Values } from "./playground-kit";

export const playgrounds: Record<string, Config> = {
  ...pilotPlaygrounds,
  ...actionPlaygrounds,
  ...formPlaygrounds,
  ...displayPlaygrounds,
  ...navigationPlaygrounds,
  ...lumenPlaygrounds,
};

const propsOf = (name: string) => sheets.find((s) => s.name === name)!.props;

/** The controls of a component, in the order of its sheet. */
export function controlsOf(name: string): Control[] {
  const { offers = {} } = playgrounds[name];
  return propsOf(name).flatMap((p: Prop): Control[] => {
    const offered = offers[p.name];
    if (typeof offered === "string") return [];
    if (offered) return [offered];
    if (p.kind === "options") return [{ name: p.name, about: p.about, type: "options", options: p.options! }];
    if (p.kind === "boolean" || p.kind === "text") return [{ name: p.name, about: p.about, type: p.kind }];
    throw new Error(`${name}.${p.name} is ${p.kind}: say in its playground how it is offered`);
  });
}

/** The props without a control, and why. */
export function fixedOf(name: string): [string, string][] {
  return Object.entries(playgrounds[name].offers ?? {}).filter((entry): entry is [string, string] => typeof entry[1] === "string");
}

export function startOf(name: string): Values {
  const props = propsOf(name);
  const { start = {} } = playgrounds[name];
  return Object.fromEntries(
    controlsOf(name).map((c) => {
      const fallback = props.find((p) => p.name === c.name)?.default;
      const initial = c.type === "boolean" ? fallback === "true" : (fallback ?? (c.type === "options" ? c.options[0] : ""));
      return [c.name, start[c.name] ?? initial];
    }),
  );
}
