/*
 * Where each component exists. Nothing here is typed by hand for web or iOS: web comes from the component files and
 * iOS from the "Based on" line of the files in native/ios/components. Figma comes from figma.json, a dated list.
 */
import figma from "./figma.json";

// Only the file names matter. Eager, because every component is already in this bundle.
const code = import.meta.glob("../components/{atoms,molecules,organisms}/*.tsx", { eager: true });
const ios = import.meta.glob<string>(["../../native/ios/components/*.md", "!../../native/ios/components/README.md"], {
  query: "?raw",
  import: "default",
  eager: true,
});

export type Level = "atoms" | "molecules" | "organisms";

/** Component name to the folder it lives in. */
export const webComponents = new Map<string, Level>(
  Object.keys(code).map((path) => {
    const [, level, name] = /\/(atoms|molecules|organisms)\/(\w+)\.tsx$/.exec(path)!;
    return [name, level as Level];
  }),
);

const figmaComponents = new Set(figma.components);
export const figmaCheckedOn = figma.checkedOn;

const iosComponents = new Set(
  Object.values(ios).flatMap((text) => {
    const basedOn = /\*\*Based on:\*\*(.*)/.exec(text)?.[1] ?? "";
    return [...basedOn.matchAll(/`(\w+)\.tsx`/g)].map((m) => m[1]);
  }),
);

export const platforms = { web: "Web", figma: "Figma", ios: "iOS notes" } as const;
export type Platform = keyof typeof platforms;

export function platformsOf(name: string): Platform[] {
  const found: Platform[] = [];
  if (webComponents.has(name)) found.push("web");
  if (figmaComponents.has(name)) found.push("figma");
  if (iosComponents.has(name)) found.push("ios");
  return found;
}
