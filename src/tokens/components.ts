/*
 * The iOS component files as search results for #/tokens. The notes are read from the Composition
 * table in native/ios/components/*.md, so the files stay the only place they're written.
 */

const files = import.meta.glob<string>(["../../native/ios/components/*.md", "!../../native/ios/components/README.md"], {
  query: "?raw",
  import: "default",
  eager: true,
});

export type IosNote = { use: string; tokens: string; note: string };

export type IosComponent = {
  name: string;
  file: string;
  level: string;
  parity: string;
  version: string;
  status: string;
  /** Rows of the Composition table where iOS differs from web. */
  notes: IosNote[];
  /** The parts it's made of, so searching "Button" also finds the components built with it. */
  builtFrom: string;
  /** Every token row, including the ones that are the same, so a token search finds its users. */
  uses: string;
};

function parse(path: string, text: string): IosComponent {
  const file = path.replace("../../", "");
  const read = (pattern: RegExp) => {
    const found = pattern.exec(text)?.[1];
    if (!found) throw new Error(`${file}: missing ${pattern.source}`);
    return found.trim();
  };
  const start = text.indexOf("## Composition");
  if (start < 0) throw new Error(`${file}: missing the Composition section`);
  const section = text.slice(start, text.indexOf("\n## ", start + 1));
  const table = section
    .split("\n")
    .filter((line) => line.startsWith("|"))
    .slice(2) // header and divider
    .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()))
    .map(([use, tokens, note]) => ({ use, tokens, note }));

  return {
    name: read(/^# (.+), iOS/m),
    file,
    level: read(/\*\*Atomic level:\*\* ([^·\n]+)/),
    parity: read(/\*\*Parity:\*\* (\w+)/),
    version: read(/\*\*Version:\*\* ([\d.]+)/),
    status: read(/\*\*Status:\*\* (\w+)/),
    notes: table.filter((row) => row.note !== "Same"),
    builtFrom: read(/\*\*Built from:\*\* ([^·\n]+)/),
    uses: table.map((row) => `${row.use} ${row.tokens} ${row.note}`).join(" "),
  };
}

export const iosComponents: IosComponent[] = Object.entries(files)
  .map(([path, text]) => parse(path, text))
  .sort((a, b) => a.name.localeCompare(b.name));

/** Matches the name, any note or token, or a token covered by a pattern such as `bg.*`. */
export function matchesComponent(component: IosComponent, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (`${component.name} ${component.level} ${component.parity} ${component.builtFrom} ${component.uses}`.toLowerCase().replace(/`/g, "").includes(q)) return true;
  const token = q.replace(/^color\./, "");
  const patterns = [...component.uses.matchAll(/`([a-zA-Z.-]+)\.\*`/g)].map((m) => `${m[1].toLowerCase()}.`);
  return patterns.some((prefix) => token.startsWith(prefix) && token.length > prefix.length);
}
