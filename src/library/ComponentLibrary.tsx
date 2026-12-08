import { useRef, useState, type RefObject } from "react";
import { Button, Card, Input, Select, Tag } from "../components/atoms";
import { Field } from "../components/molecules";
import { cx } from "../lib/cx";
import { previews } from "./previews";
import { figmaCheckedOn, platforms, platformsOf, webComponents, type Platform } from "./availability";
import { named, search, type Match } from "./search";
import { pending, purposes, sheets, type Prop, type Purpose, type Sheet } from "./sheets";
import "./ComponentLibrary.css";

const examples = ["chip", "avisar que algo falló", "encender o apagar", "pestañas"];

const checkedOn = new Date(`${figmaCheckedOn}T12:00:00`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

const usedPurposes = (Object.keys(purposes) as Purpose[]).filter((p) => sheets.some((s) => s.purposes.includes(p)));

const values = (p: Prop) => (p.options ? p.options.join(" · ") : { boolean: "true · false", text: "text", content: "content", event: "function" }[p.kind as Exclude<Prop["kind"], "options">]);

function Details({ sheet, onSee, ref }: { sheet: Sheet; onSee: (name: string) => void; ref: RefObject<HTMLDetailsElement | null> }) {
  const level = webComponents.get(sheet.name);
  return (
    <details ref={ref} className="lib__details">
      <summary>
        Details<span className="visually-hidden">: {sheet.name}</span>
      </summary>
      <div className="lib__sheet">
        <p className="lib__summary">{sheet.summary}</p>
        <ul className="lib__tags" aria-label="Purpose">
          {sheet.purposes.map((p) => (
            <li key={p}>
              <Tag>{purposes[p]}</Tag>
            </li>
          ))}
        </ul>
        <p className="lib__meta">Available in: {platformsOf(sheet.name).map((p) => platforms[p]).join(", ")}</p>
        <div>
          <h3 className="lib__h3">Use it when</h3>
          <p>{sheet.useWhen}</p>
        </div>
        <div>
          <h3 className="lib__h3">Use something else when</h3>
          <ul>
            {sheet.avoid.map((a) => (
              <li key={a.when}>
                {a.when}: <strong>{a.use}</strong>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="lib__h3">Often confused with</h3>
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
        </div>
        <div>
          <h3 className="lib__h3">Properties</h3>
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
        </div>
        <div>
          <h3 className="lib__h3">Also called</h3>
          <p>{sheet.aliases.join(", ")}</p>
        </div>
        {sheet.figmaNote && (
          <div>
            <h3 className="lib__h3">Web and Figma differ</h3>
            <p>{sheet.figmaNote}</p>
          </div>
        )}
        {level && (
          <p>
            Level: {level.slice(0, -1)}. <a href={`#${level}`}>See every state in {level}</a>
          </p>
        )}
      </div>
    </details>
  );
}

function Result({ match, onSee }: { match: Match; onSee: (name: string) => void }) {
  const { sheet } = match;
  const preview = previews[sheet.name];
  const details = useRef<HTMLDetailsElement>(null);
  // A shortcut for the pointer, so the preview closes what it opened. The keyboard uses Details.
  const toggle = () => {
    if (details.current) details.current.open = !details.current.open;
  };
  return (
    <li>
      <Card as="article" className="lib__card" aria-label={sheet.name}>
        {/* A picture of the component: not announced and not operable. The name below says what it is. */}
        <div className="lib__toggle" onClick={toggle}>
          <div className="lib__stage" aria-hidden="true" inert>
            <div className={cx("lib__preview", preview.wide && "lib__preview--wide")}>{preview.node}</div>
          </div>
        </div>
        <h2 className="lib__name">{sheet.name}</h2>
        {match.reason && <p className="lib__reason">{match.reason}</p>}
        <Details ref={details} sheet={sheet} onSee={onSee} />
      </Card>
    </li>
  );
}

/** The library view of #/components: find a component by any of its names, or by what you need to do. */
export function ComponentLibrary() {
  const [query, setQuery] = useState("");
  const [purpose, setPurpose] = useState<Purpose | "all">("all");
  const [platform, setPlatform] = useState<Platform | "all">("all");

  const allowed = sheets.filter((s) => (purpose === "all" || s.purposes.includes(purpose)) && (platform === "all" || platformsOf(s.name).includes(platform)));
  const found = search(allowed, query);
  const onlyGuesses = found.length > 0 && found.every((m) => m.approximate);
  const asked = query.trim();
  const filtered = purpose !== "all" || platform !== "all";
  const undocumented = named(pending, asked);

  const see = (name: string) => {
    setPurpose("all");
    setPlatform("all");
    setQuery(name);
    document.getElementById("library-search")?.focus();
  };
  const clear = () => see("");

  const summary = !found.length
    ? `Nothing matches${asked ? ` “${asked}”` : ""}${filtered ? " with these filters" : ""}. Try what you need to do, such as “avisar que algo falló”.`
    : onlyGuesses
      ? `No exact match for “${asked}”. Did you mean ${found.length === 1 ? "this one" : "one of these"}?`
      : `${found.length} of ${sheets.length} components`;

  return (
    <section className="lib" aria-label="Component library">
      <p className="lib__intro">
        Search by any name you know, in Spanish or English, or by what you need to do. This is a first set of {sheets.length} components; the level tabs show all of them.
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
          <Button key={e} variant="ghost" size="sm" onClick={() => see(e)}>
            {e}
          </Button>
        ))}
        {(asked || filtered) && (
          <Button variant="secondary" size="sm" onClick={clear}>
            Clear all
          </Button>
        )}
      </div>
      <p className="lib__count" role="status">
        {summary}
      </p>
      {undocumented.length > 0 && (
        <p className="lib__pending">
          Not documented yet:{" "}
          {undocumented.map((name, i) => (
            <span key={name}>
              {i > 0 && ", "}
              <a href={`#${webComponents.get(name)}`}>
                {name} (see it in {webComponents.get(name)})
              </a>
            </span>
          ))}
        </p>
      )}
      <ul className="lib__results">
        {found.map((m) => (
          <Result key={m.sheet.name} match={m} onSee={see} />
        ))}
      </ul>
      <p className="lib__meta">Web and iOS availability are read from the repository. Figma was last checked on {checkedOn}.</p>
    </section>
  );
}
