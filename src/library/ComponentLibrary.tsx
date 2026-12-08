import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp, SquarePlay } from "lucide-react";
import { Button, Card, IconButton, Input, Select, Tag } from "../components/atoms";
import { Accordion, Dialog, Field, SegmentedControl, type AccordionItem } from "../components/molecules";
import { cx } from "../lib/cx";
import { coverage, kinds, reviewed, type Kind } from "./coverage";
import { previews, type Preview } from "./previews";
import { splitUses, usages } from "./usages";
import { figmaCheckedOn, platforms, platformsOf, webComponents, type Platform } from "./availability";
import { search, type Match } from "./search";
import { purposes, sheets, type Prop, type Purpose, type Sheet } from "./sheets";
import "./ComponentLibrary.css";

const examples = ["chip", "avisar que algo falló", "encender o apagar", "dashboard"];

const checkedOn = new Date(`${figmaCheckedOn}T12:00:00`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

const usedPurposes = (Object.keys(purposes) as Purpose[]).filter((p) => sheets.some((s) => s.purposes.includes(p)));

const values = (p: Prop) => (p.options ? p.options.join(" · ") : { boolean: "true · false", text: "text", content: "content", event: "function" }[p.kind as Exclude<Prop["kind"], "options">]);

type Layout = "list" | "grid";

/** Everything about one component: first the context, then the long information, each part closed until asked for. */
function Entry({ sheet, layout, onLayout, onSee }: { sheet: Sheet; layout: Layout; onLayout: (layout: Layout) => void; onSee: (name: string) => void }) {
  const level = webComponents.get(sheet.name);
  const uses = usages[sheet.name];
  const { first, rest } = splitUses(uses);
  const [all, setAll] = useState(false);
  // The rest comes after what is already on screen, so asking for more never moves what was being read.
  const shown = all ? [...first, ...rest] : first;
  const listId = useId();
  const { partOf, skipped = {} } = coverage[sheet.name];
  const notShown = Object.entries(skipped) as [Kind, string][];
  const folds: AccordionItem[] = [
    {
      id: "when",
      title: "When to use it",
      content: (
        <>
          <p>{sheet.useWhen}</p>
          <p className="lib__meta">Use something else when:</p>
          <ul>
            {sheet.avoid.map((a) => (
              <li key={a.when}>
                {a.when}: <strong>{a.use}</strong>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: "confused",
      title: "Often confused with",
      content: (
        <ul>
          {sheet.confusedWith.map((c) => (
            <li key={c.name}>
              {sheets.some((s) => s.name === c.name) ? (
                <button type="button" className="lib__link" onClick={() => onSee(c.name)}>
                  {c.name}
                </button>
              ) : (
                <strong>{c.name}</strong>
              )}
              . {c.difference}
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "props",
      title: "Properties",
      content: (
        <dl className="lib__props">
          {sheet.props.map((p) => (
            <div key={p.name}>
              <dt>
                <code>{p.name}</code>
                {p.figma && <span className="lib__meta">Figma: {p.figma}</span>}
              </dt>
              <dd>
                {p.about}
                <span className="lib__meta">
                  {values(p)}
                  {p.default && ` · default ${p.default}`}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
    { id: "aliases", title: "Also called", content: <p>{sheet.aliases.join(", ")}</p> },
    ...(notShown.length
      ? [
          {
            id: "skipped",
            title: "Ways not shown, and why",
            content: (
              <ul>
                {notShown.map(([kind, why]) => (
                  <li key={kind}>
                    <strong>{kinds[kind]}:</strong> {why}
                  </li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
    ...(sheet.figmaNote ? [{ id: "figma", title: "Web and Figma differ", content: <p>{sheet.figmaNote}</p> }] : []),
  ];
  return (
    <div className="lib__sheet">
      <p className="lib__summary">{sheet.summary}</p>
      <ul className="lib__tags" aria-label="Purpose">
        {sheet.purposes.map((p) => (
          <li key={p}>
            <Tag>{purposes[p]}</Tag>
          </li>
        ))}
      </ul>
      <p className="lib__meta">
        Available in: {platformsOf(sheet.name).map((p) => platforms[p]).join(", ")}
        {level && ` · Level: ${level.slice(0, -1)}`}
      </p>

      <div className="lib__context">
        <h3 className="lib__h3">In context</h3>
        {!reviewed.includes(sheet.name) && <Tag status="warning">Draft</Tag>}
        {/* With one use there is nothing to arrange. */}
        {uses.length > 1 && (
          <SegmentedControl
            className="lib__layout"
            size="sm"
            legend="Show the uses as"
            value={layout}
            onChange={(v) => onLayout(v as Layout)}
            segments={[
              { value: "list", label: "List" },
              { value: "grid", label: "Grid" },
            ]}
          />
        )}
      </div>
      {partOf && (
        <p className="lib__meta">
          A part of{" "}
          <button type="button" className="lib__link" onClick={() => onSee(partOf)}>
            {partOf}
          </button>
          : see there how it is used.
        </p>
      )}
      <ul id={listId} className={cx("lib__usages", layout === "grid" && uses.length > 1 && "lib__usages--grid")}>
        {shown.map((u) => (
          <li key={u.title}>
            <p className="lib__meta">{kinds[u.kind]}</p>
            <p className="lib__usage-title">{u.title}</p>
            {u.note && <p className="lib__meta">{u.note}</p>}
            {u.product && <p className="lib__meta">In the product: {u.product}</p>}
            {u.proposed && <p className="lib__meta">Proposal: no screen has it yet</p>}
            {/* A picture of the use: not announced and not operable. The two lines above describe it. */}
            <div className="lib__stage lib__stage--usage" aria-hidden="true" inert>
              <div className="lib__use">{u.node}</div>
            </div>
          </li>
        ))}
      </ul>
      {rest.length > 0 && (
        <Button className="lib__more" variant="ghost" size="sm" iconEnd={all ? ChevronUp : ChevronDown} aria-expanded={all} aria-controls={listId} onClick={() => setAll((v) => !v)}>
          {all ? "Show fewer" : `Show ${rest.length} more`}
        </Button>
      )}

      <Accordion className="lib__folds" items={folds} />
      {level && (
        <p>
          <a href={`#${level}`}>See every state in {level}</a>
        </p>
      )}
    </div>
  );
}

/** Draws a component at its own size and scales it whole to fit the tile: nothing is restyled, removed or cut. */
function Fit({ width, children }: { width: Preview["width"]; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const box = ref.current;
    const stage = box?.parentElement;
    if (!box || !stage) return;
    const measure = () => {
      // offsetWidth and offsetHeight ignore the scale already applied.
      if (!box.offsetWidth || !box.offsetHeight) return;
      const { paddingLeft, paddingTop } = getComputedStyle(stage);
      const free = { w: stage.clientWidth - 2 * parseFloat(paddingLeft), h: stage.clientHeight - 2 * parseFloat(paddingTop) };
      setScale(Math.min(1, free.w / box.offsetWidth, free.h / box.offsetHeight));
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={cx("lib__preview", width && `lib__preview--${width}`)} style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
      {children}
    </div>
  );
}

function Result({ match, onOpen }: { match: Match; onOpen: (name: string) => void }) {
  const { sheet } = match;
  const preview = previews[sheet.name];
  return (
    <li>
      <Card as="article" className="lib__card" aria-label={sheet.name}>
        {/* A picture of the component: not announced and not operable. The name below says what it is. */}
        <div className="lib__stage" aria-hidden="true" inert>
          <Fit width={preview.width}>{preview.node}</Fit>
        </div>
        <h2 className="lib__name">
          <button type="button" className="lib__open" aria-haspopup="dialog" onClick={() => onOpen(sheet.name)}>
            {sheet.name}
          </button>
        </h2>
        {match.reason && <p className="lib__reason">{match.reason}</p>}
      </Card>
    </li>
  );
}

/** The library view of #/components: find a component by any of its names, or by what you need to do. */
export function ComponentLibrary() {
  const [query, setQuery] = useState("");
  const [purpose, setPurpose] = useState<Purpose | "all">("all");
  const [platform, setPlatform] = useState<Platform | "all">("all");
  const [opened, setOpened] = useState<string | null>(null);
  const entry = sheets.find((s) => s.name === opened);
  // Kept here, so the choice holds while moving between components.
  const [layout, setLayout] = useState<Layout>("list");

  const allowed = sheets.filter((s) => (purpose === "all" || s.purposes.includes(purpose)) && (platform === "all" || platformsOf(s.name).includes(platform)));
  const found = search(allowed, query);
  const onlyGuesses = found.length > 0 && found.every((m) => m.approximate);
  const asked = query.trim();
  const filtered = purpose !== "all" || platform !== "all";

  const searchFor = (text: string) => {
    setPurpose("all");
    setPlatform("all");
    setQuery(text);
    document.getElementById("library-search")?.focus();
  };

  const summary = !found.length
    ? `Nothing matches${asked ? ` “${asked}”` : ""}${filtered ? " with these filters" : ""}. Try what you need to do, such as “avisar que algo falló”.`
    : onlyGuesses
      ? `No exact match for “${asked}”. Did you mean ${found.length === 1 ? "this one" : "one of these"}?`
      : `${found.length} of ${sheets.length} components`;

  return (
    <section className="lib" aria-label="Component library">
      <p className="lib__intro">
        Search by any name you know, in Spanish or English, or by what you need to do. There are {sheets.length} components; the level tabs also show every state of each one.
      </p>
      <div className="lib__filters">
        <Field id="library-search" label="Search components">
          {(control) => <Input {...control} type="search" value={query} onChange={(e) => setQuery(e.target.value)} />}
        </Field>
        <Field label="Purpose">
          {(control) => (
            <Select {...control} value={purpose} onChange={(e) => setPurpose(e.target.value as Purpose | "all")}>
              <option value="all">All purposes</option>
              {usedPurposes.map((p) => (
                <option key={p} value={p}>
                  {purposes[p]}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="Available in">
          {(control) => (
            <Select {...control} value={platform} onChange={(e) => setPlatform(e.target.value as Platform | "all")}>
              <option value="all">Anywhere</option>
              {Object.entries(platforms).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </Select>
          )}
        </Field>
      </div>
      <div className="lib__examples">
        <span className="lib__meta">Try:</span>
        {examples.map((e) => (
          <Button key={e} variant="ghost" size="sm" onClick={() => searchFor(e)}>
            {e}
          </Button>
        ))}
        {(asked || filtered) && (
          <Button variant="secondary" size="sm" onClick={() => searchFor("")}>
            Clear all
          </Button>
        )}
      </div>
      <p className="lib__count" role="status">
        {summary}
      </p>
      <ul className="lib__results">
        {found.map((m) => (
          <Result key={m.sheet.name} match={m} onOpen={setOpened} />
        ))}
      </ul>
      <p className="lib__meta">Web and iOS availability are read from the repository. Figma was last checked on {checkedOn}.</p>
      <Dialog
        open={!!entry}
        title={entry?.name ?? ""}
        closeLabel="Close"
        onClose={() => setOpened(null)}
        // Placeholder until the playground exists: focusable and announced, but it does nothing yet.
        actions={<IconButton icon={SquarePlay} label="Playground, coming soon" size="md" className="lib__soon" aria-disabled="true" />}
      >
        {/* Keyed, so moving to another component starts with everything closed. */}
        {entry && <Entry key={entry.name} sheet={entry} layout={layout} onLayout={setLayout} onSee={setOpened} />}
      </Dialog>
    </section>
  );
}
