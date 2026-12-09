import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { BookOpen, ChevronDown, ChevronUp, SquarePlay } from "lucide-react";
import { Button, Card, IconButton, Input, Tag } from "../components/atoms";
import { Accordion, Dialog, Field, MultiSelect, SegmentedControl, type AccordionItem } from "../components/molecules";
import { cx } from "../lib/cx";
import { coverage, kinds, type Kind } from "./coverage";
import { previews, type Preview } from "./previews";
import { Playground } from "./Playground";
import { playgrounds } from "./playground-config";
import { productLeads, shownAtFirst, splitUses, usages } from "./usages";
import { figmaCheckedOn, platforms, platformsOf, webComponents, type Platform } from "./availability";
import { search, type Match } from "./search";
import { purposes, sheets, type Prop, type Purpose, type Sheet } from "./sheets";
import "./ComponentLibrary.css";

const checkedOn = new Date(`${figmaCheckedOn}T12:00:00`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

const usedPurposes = (Object.keys(purposes) as Purpose[]).filter((p) => sheets.some((s) => s.purposes.includes(p)));

const values = (p: Prop) => (p.options ? p.options.join(" · ") : { boolean: "true · false", text: "text", content: "content", event: "function" }[p.kind as Exclude<Prop["kind"], "options">]);

type Layout = "list" | "grid";

/** Everything about one component: first the context, then the long information, each part closed until asked for. */
function Entry({ sheet, layout, onLayout, onSee, aside }: { sheet: Sheet; layout: Layout; onLayout: (layout: Layout) => void; onSee: (name: string) => void; /** The folded information beside the uses, not under them. */ aside?: boolean }) {
  const level = webComponents.get(sheet.name);
  const uses = usages[sheet.name];
  const { first, rest } = splitUses(uses, shownAtFirst, productLeads.includes(sheet.name));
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
  const examples = (
    <>
      <div className="lib__context">
        <h3 className="lib__h3">In context</h3>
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
              <Shrink on={layout === "grid" && uses.length > 1}>{u.node}</Shrink>
            </div>
          </li>
        ))}
      </ul>
      {rest.length > 0 && (
        <Button className="lib__more" variant="ghost" size="sm" iconEnd={all ? ChevronUp : ChevronDown} aria-expanded={all} aria-controls={listId} onClick={() => setAll((v) => !v)}>
          {all ? "Show fewer" : `Show ${rest.length} more`}
        </Button>
      )}
    </>
  );
  const information = (
    <>
      <Accordion className="lib__folds" items={folds} />
      {level && (
        <p>
          <a href={`#${level}`}>See every state in {level}</a>
        </p>
      )}
    </>
  );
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

      {aside ? (
        <div className="lib__columns">
          <div className="lib__main">{examples}</div>
          <div className="lib__side">{information}</div>
        </div>
      ) : (
        <>
          {examples}
          {information}
        </>
      )}
    </div>
  );
}

/** The width an example has in the list view: what a component that fills its container is drawn at before scaling. */
const exampleWidth = 384;

/**
 * An example in a column too narrow for it: it keeps the layout it has with room and is scaled down whole, so nothing
 * wraps or gets cut that wouldn't on a screen. What already fits stays at its own size.
 */
function Shrink({ on, children }: { on: boolean; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = outer.current;
    const use = inner.current;
    if (!box || !use) return;
    let scale = 1;
    let width = 0;
    const reset = () => {
      scale = 1;
      delete box.dataset.scaled;
      box.style.height = "";
      use.style.width = "";
      use.style.transform = "";
    };
    const measure = () => {
      reset();
      width = box.clientWidth;
      const content = use.firstElementChild as HTMLElement | null;
      if (!on || !content || !width) return;
      let need: number;
      if (content.classList.contains("lib__row")) {
        // A row would wrap: it needs its pieces side by side.
        const pieces = [...content.children] as HTMLElement[];
        need = pieces.reduce((sum, el) => sum + el.offsetWidth, 0) + parseFloat(getComputedStyle(content).columnGap || "0") * (pieces.length - 1);
      } else {
        // Filling the column means it takes whatever it is given: draw it as in the list.
        need = content.offsetWidth >= use.clientWidth - 1 ? exampleWidth : content.offsetWidth;
      }
      if (need <= width) return;
      scale = width / need;
      box.dataset.scaled = "";
      use.style.width = `${need}px`;
      use.style.transform = `scale(${scale})`;
      // A transform doesn't change the layout, so the box takes the scaled height itself.
      box.style.height = `${use.offsetHeight * scale}px`;
    };
    measure();
    if (typeof ResizeObserver === "undefined") return reset;
    const columns = new ResizeObserver(() => box.clientWidth !== width && measure());
    const heights = new ResizeObserver(() => scale < 1 && (box.style.height = `${use.offsetHeight * scale}px`));
    columns.observe(box);
    heights.observe(use);
    document.fonts?.ready.then(measure);
    return () => {
      columns.disconnect();
      heights.disconnect();
      reset();
    };
  }, [on]);
  return (
    <div ref={outer} className="lib__fit">
      <div ref={inner} className="lib__use">{children}</div>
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
  const [chosenPurposes, setPurposes] = useState<Purpose[]>([]);
  const [chosenPlatforms, setPlatforms] = useState<Platform[]>([]);
  const [opened, setOpened] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  // Opening or moving to a component starts on its playground, or on its uses where there is none.
  const see = (name: string | null) => {
    setOpened(name);
    setPlaying(!!name && name in playgrounds);
  };
  const entry = sheets.find((s) => s.name === opened);
  // Where there is a playground it goes first.
  const leads = !!entry && entry.name in playgrounds;
  // Kept here, so the choice holds while moving between components.
  const [layout, setLayout] = useState<Layout>("list");

  // Any of the purposes, but every one of the places: "web and Figma" asks for what is in both.
  const allowed = sheets.filter(
    (s) => (!chosenPurposes.length || chosenPurposes.some((p) => s.purposes.includes(p))) && chosenPlatforms.every((p) => platformsOf(s.name).includes(p)),
  );
  const found = search(allowed, query);
  const onlyGuesses = found.length > 0 && found.every((m) => m.approximate);
  const asked = query.trim();
  const filtered = chosenPurposes.length > 0 || chosenPlatforms.length > 0;

  const clearAll = () => {
    setPurposes([]);
    setPlatforms([]);
    setQuery("");
    document.getElementById("library-search")?.focus();
  };

  const summary = !found.length
    ? `Nothing matches${asked ? ` “${asked}”` : ""}${filtered ? " with these filters" : ""}. Describe what you need to do, or use fewer filters.`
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
        <MultiSelect
          label="Purpose"
          emptyText="All purposes"
          hint="Shows what fits any of them."
          clearLabel="Clear selection"
          options={usedPurposes.map((p) => ({ value: p, label: purposes[p] }))}
          value={chosenPurposes}
          onChange={(v) => setPurposes(v as Purpose[])}
        />
        <MultiSelect
          label="Available in"
          emptyText="Anywhere"
          hint="Shows what is in all of them."
          clearLabel="Clear selection"
          options={Object.entries(platforms).map(([value, label]) => ({ value, label }))}
          value={chosenPlatforms}
          onChange={(v) => setPlatforms(v as Platform[])}
        />
      </div>
      <div className="lib__status">
        <p className="lib__count" role="status">
          {summary}
        </p>
        {(asked || filtered) && (
          <Button variant="secondary" size="sm" onClick={clearAll}>
            Clear all
          </Button>
        )}
      </div>
      <ul className="lib__results">
        {found.map((m) => (
          <Result key={m.sheet.name} match={m} onOpen={see} />
        ))}
      </ul>
      <p className="lib__meta">Web and iOS availability are read from the repository. Figma was last checked on {checkedOn}.</p>
      <Dialog
        open={!!entry}
        // The two columns need the room, and both views keep one width so switching doesn't jump.
        size={leads ? "lg" : "md"}
        title={entry?.name ?? ""}
        closeLabel="Close"
        onClose={() => see(null)}
        // Where there is no playground yet, the button is focusable and announced, but does nothing.
        actions={
          leads ? (
            <Button
              variant="secondary"
              // The close button's height, so the header's actions read as one row.
              size="md"
              iconStart={playing ? BookOpen : SquarePlay}
              onClick={(event) => {
                // The other view starts from its top.
                const body = event.currentTarget.closest("dialog")?.querySelector(".dialog__body");
                if (body) body.scrollTop = 0;
                setPlaying((v) => !v);
              }}
            >
              {playing ? "Uses and details" : "Playground"}
            </Button>
          ) : (
            <IconButton icon={SquarePlay} label="Playground, coming soon" size="md" className="lib__soon" aria-disabled="true" />
          )
        }
      >
        {/* Keyed, so moving to another component starts with everything closed. */}
        {/* The playground stays mounted, so what was set there is still set on the way back. */}
        {entry && leads && (
          <div key={entry.name} hidden={!playing}>
            <Playground name={entry.name} />
          </div>
        )}
        {entry && !playing && <Entry key={entry.name} sheet={entry} layout={layout} onLayout={setLayout} onSee={see} aside={leads} />}
      </Dialog>
    </section>
  );
}
