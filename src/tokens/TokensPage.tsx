import { useState, type ReactNode } from "react";
import { Input, Select, Tag, type TagStatus } from "../components/atoms";
import { Tabs } from "../components/molecules";
import { Field } from "../components/molecules";
import { ThemeSwitch } from "../components/organisms";
import { Table, type Column } from "../components/organisms";
import { iosComponents, matchesComponent, type IosComponent } from "./components";
import {
  colorScales,
  fontFamilies,
  handWrittenColors,
  iosNotes,
  radiusScale,
  rows,
  spacingScale,
  type Category,
  type IosStatus,
  type TokenRow,
  type Value,
} from "./model";
import "./TokensPage.css";

type View = "semantic" | "primitive" | "ios" | "governance";

const views = [
  { value: "semantic", label: "Semantic" },
  { value: "primitive", label: "Primitives" },
  { value: "ios", label: "iOS differences" },
  { value: "governance", label: "Governance" },
];

const categories: Record<Category, string> = { color: "Color", typography: "Typography", size: "Size", radius: "Radius", shadow: "Shadow", motion: "Motion" };

const statuses: Record<IosStatus, { label: string; tone: TagStatus }> = {
  same: { label: "Same", tone: "neutral" },
  differs: { label: "Differs", tone: "warning" },
  "not-exported": { label: "Not exported", tone: "critical" },
  "ios-only": { label: "iOS only", tone: "info" },
};

/**
 * A value, shown on the surface of its own mode so translucent colors read as they will in product.
 * The inline style is the data being documented, not a style of this page.
 */
function Sample({ row, value, mode }: { row: TokenRow; value: Value; mode: "light" | "dark" }) {
  const painted = row.category === "color" || row.category === "shadow";
  return (
    <span className="tk__value">
      {painted && (
        <span className="tk__stage" data-theme={mode} aria-hidden="true">
          <span className="tk__chip" style={row.category === "color" ? { background: value.css } : { boxShadow: value.css }} />
        </span>
      )}
      <code className="tk__code">{value.css}</code>
    </span>
  );
}

const columns = (category: Category): Column<TokenRow>[] => [
  {
    key: "token",
    header: "Token",
    render: (r) => (
      <div className="tk__token">
        <code className="tk__name">{r.id.slice(r.id.indexOf(".") + 1)}</code>
        {category === "typography" && r.web && (
          <span className="tk__specimen" style={{ font: `var(${r.web})` }}>
            $18,336.40
          </span>
        )}
        {r.usage && <p className="tk__usage">{r.usage}</p>}
        {r.note && (
          <details className="tk__note">
            <summary>
              iOS note<span className="visually-hidden"> for {r.id}</span>
            </summary>
            <p>{r.note}</p>
          </details>
        )}
      </div>
    ),
  },
  {
    key: "origin",
    header: "Comes from",
    render: (r) => (
      <div className="tk__stack">
        <code className="tk__code">{r.light.origin}</code>
        {r.dark && r.dark.origin !== r.light.origin && <code className="tk__code">{r.dark.origin}</code>}
      </div>
    ),
  },
  { key: "light", header: category === "color" ? "Light" : "Value", render: (r) => <Sample row={r} value={r.light} mode="light" /> },
  ...(category === "color"
    ? [{ key: "dark", header: "Dark", render: (r: TokenRow) => <Sample row={r} value={r.dark ?? r.light} mode="dark" /> }]
    : []),
  {
    key: "names",
    header: "Web / Swift",
    render: (r) => (
      <div className="tk__stack">
        <code className="tk__code">{r.web ?? "No web token"}</code>
        <code className="tk__code">{r.swift ?? "Not in Swift"}</code>
      </div>
    ),
  },
  { key: "ios", header: "iOS", render: (r) => <Tag status={statuses[r.ios].tone}>{statuses[r.ios].label}</Tag> },
];

function matches(row: TokenRow, query: string) {
  const text = [row.id, row.web, row.swift, row.light.origin, row.light.css, row.dark?.origin, row.dark?.css].join(" ").toLowerCase();
  return text.includes(query.trim().toLowerCase());
}

/** Notes are Markdown table cells: only their `code` spans need rendering. */
const withCode = (text: string): ReactNode => text.split("`").map((part, i) => (i % 2 ? <code key={i} className="tk__name">{part}</code> : part));

const componentColumns: Column<IosComponent>[] = [
  {
    key: "component",
    header: "Component",
    render: (c) => (
      <div className="tk__token">
        <strong className="tk__component">{c.name}</strong>
        <span className="tk__meta">
          {c.level} · {c.parity} on iOS · {c.version} {c.status}
        </span>
        <span className="tk__meta">Built from: {c.builtFrom.replace(/`/g, "")}</span>
        <code className="tk__code">{c.file}</code>
      </div>
    ),
  },
  {
    key: "notes",
    header: "What differs on iOS",
    render: (c) => (
      <details className="tk__note tk__note--wide">
        <summary>
          {c.notes.length} iOS {c.notes.length === 1 ? "note" : "notes"}
          <span className="visually-hidden"> for {c.name}</span>
        </summary>
        <ul>
          {c.notes.map((n) => (
            <li key={n.use}>
              <strong>{n.use}:</strong> {withCode(n.note)}
            </li>
          ))}
        </ul>
      </details>
    ),
  },
  { key: "ios", header: "iOS", render: () => <Tag status="info">Has iOS notes</Tag> },
];

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

type CategoryFilter = Category | "all" | "components";

function SemanticView() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("color");
  const [ios, setIos] = useState<IosStatus | "all">("all");
  const found = rows.filter((r) => (category === "all" || r.category === category) && (ios === "all" || r.ios === ios) && matches(r, query));
  // Components show up in any search. The "On iOS" filter is a token status, so it hides them.
  const searching = query.trim() !== "";
  const components = ios === "all" && (searching || category === "all" || category === "components") ? iosComponents.filter((c) => matchesComponent(c, query)) : [];
  const summary = [components.length > 0 && plural(components.length, "component"), found.length > 0 && plural(found.length, "token")].filter(Boolean).join(" · ");

  return (
    <>
      <div className="tk__filters">
        <Field label="Search tokens and components">{(control) => <Input {...control} type="search" value={query} onChange={(e) => setQuery(e.target.value)} />}</Field>
        <Field label="Category">
          {(control) => (
            <Select {...control} value={category} onChange={(e) => setCategory(e.target.value as CategoryFilter)}>
              <option value="all">All categories</option>
              <option value="components">Components with iOS notes</option>
              {Object.entries(categories).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="On iOS">
          {(control) => (
            <Select {...control} value={ios} onChange={(e) => setIos(e.target.value as IosStatus | "all")}>
              <option value="all">All</option>
              {Object.entries(statuses).map(([key, s]) => (
                <option key={key} value={key}>
                  {s.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
      </div>
      <p className="tk__count" role="status">
        {summary || "Nothing matches. Clear the search or change a filter."}
      </p>
      {components.length > 0 && (
        <section className="tk__panel">
          <Table caption="Components with iOS notes" columns={componentColumns} rows={components} rowKey={(c) => c.name} className="tk__table" />
        </section>
      )}
      {(Object.keys(categories) as Category[]).map((key) => {
        const group = found.filter((r) => r.category === key);
        if (!group.length) return null;
        return (
          <section key={key} className="tk__panel">
            <Table caption={categories[key]} columns={columns(key)} rows={group} rowKey={(r) => r.id} className="tk__table" />
          </section>
        );
      })}
    </>
  );
}

function PrimitiveView() {
  return (
    <>
      <p className="tk__intro">Raw values. Product code never uses them directly: semantic tokens give them a meaning. Spacing is the exception, because it has no semantic layer yet.</p>
      <h2 className="tk__h2">Color</h2>
      {colorScales.map(([name, scale]) => (
        <section key={name} aria-label={name}>
          <h3 className="tk__h3">{name}</h3>
          <ul className="tk__scale">
            {(typeof scale === "string" ? [[name, scale] as const] : Object.entries(scale)).map(([step, hex]) => (
              <li key={step} className="tk__swatch">
                <span className="tk__block" style={{ background: hex }} aria-hidden="true" />
                <span className="tk__name">{step}</span>
                <code className="tk__code">{hex}</code>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="tk__columns">
        <section className="tk__panel">
          <Table caption="Spacing" columns={scaleColumns("px")} rows={spacingScale} rowKey={(r) => r[0]} />
          <p className="tk__more">
            <a href="#foundations">How spacing is used: Spacing and grid, in Foundations</a>
          </p>
        </section>
        <section className="tk__panel">
          <Table caption="Radius" columns={scaleColumns("px")} rows={radiusScale} rowKey={(r) => r[0]} />
          <p className="tk__more">
            <a href="#foundations">How radius is used: Radius, in Foundations</a>
          </p>
        </section>
        <section className="tk__panel">
          <Table caption="Font family" columns={scaleColumns("")} rows={fontFamilies} rowKey={(r) => r[0]} />
          <p className="tk__more">
            <a href="#foundations">How type is used: Typography, in Foundations</a>
          </p>
        </section>
      </div>
    </>
  );
}

const scaleColumns = (unit: string): Column<[string, string | number]>[] => [
  { key: "step", header: "Step", render: (r) => <code className="tk__name">{r[0]}</code> },
  { key: "value", header: "Value", render: (r) => `${r[1]}${unit}` },
];

const noteColumns: Column<[string, string]>[] = [
  { key: "token", header: "Token", render: (r) => <code className="tk__name">{r[0]}</code> },
  { key: "note", header: "Note", render: (r) => r[1] },
];

function IosView() {
  const added: [string, string][] = iosNotes.added.map((r) => [r.id, r.note ?? ""]);
  return (
    <>
      <p className="tk__intro">
        Read from <code>semantic.platform.ios</code> in tokens.json. Anything not listed means the same on web and iOS. Typography keeps the brand families and differs only in how it scales: with Dynamic Type, shown per style in the Semantic view.
      </p>
      {(
        [
          ["Added for iOS", added],
          ["Not exported", iosNotes.notExported],
          ["Exported, but used differently", iosNotes.differs],
        ] as [string, [string, string][]][]
      ).map(([title, list]) => (
        <section key={title} className="tk__panel">
          <Table caption={`${title} (${list.length} ${list.length === 1 ? "entry" : "entries"})`} columns={noteColumns} rows={list} rowKey={(r) => r[0]} />
        </section>
      ))}
    </>
  );
}

type Practice = { idea: string; today: string; next: string };

// A written summary of docs/token-documentation.md; unlike the token tables, it isn't generated.
const practices: Practice[] = [
  { idea: "Sync token JSON from Git", today: "tokens.json in Git is the only source", next: "Let a docs tool read it, never copy it" },
  { idea: "Keep aliases and show how they resolve", today: "References resolve; a broken one fails the build", next: `Point the ${handWrittenColors} hand-written color values to primitives` },
  { idea: "Compare modes side by side", today: "Light and dark columns on this page", next: "Add high-contrast values" },
  { idea: "Export by platform", today: "Own scripts write CSS and Swift, with a note for each iOS difference", next: "Move to the DTCG format before Android" },
  { idea: "Link components to their tokens", today: "Kept by hand in each iOS component file", next: "Generate it from the code, for web too" },
  { idea: "Find hard-coded colors", today: "A written rule, checked by hand", next: "A lint rule in CI" },
];

const practiceColumns: Column<Practice>[] = [
  { key: "idea", header: "Practice", render: (r) => r.idea },
  { key: "today", header: "Lux today", render: (r) => r.today },
  { key: "next", header: "Next step", render: (r) => r.next },
];

function GovernanceView() {
  return (
    <>
      <p className="tk__intro">
        Practices for keeping tokens in sync with the docs. Nothing is connected to an external docs tool: the kit is confidential, so syncing it would need Lumen's approval.
      </p>
      <section className="tk__panel">
        <Table caption="How token changes are kept honest" columns={practiceColumns} rows={practices} rowKey={(r) => r.idea} />
      </section>
      <p className="tk__intro">
        Changes go through pull requests with the contrast report in the diff. iOS component files carry a version and a status: draft, ready or shipped.
      </p>
    </>
  );
}

/** The #/tokens page: where each value comes from and how it reaches web and iOS. */
export function TokensPage() {
  const [view, setView] = useState<View>("semantic");

  return (
    <div className="tk" lang="en">
      <header className="tk__header">
        <h1 className="tk__title">Lux tokens</h1>
        <p className="tk__intro">
          One source, <code>tokens/tokens.json</code>. A primitive holds a raw value, a semantic token gives it a meaning, and the build writes it for each platform.
        </p>
        <ThemeSwitch className="page-theme" locale="en" />
        <ol className="tk__chain" aria-label="From primitive to platform, for example">
          <li>
            <span>Primitive</span>
            <code>lumenBlue.500</code>
          </li>
          <li>
            <span>Semantic</span>
            <code>fg.link</code>
          </li>
          <li>
            <span>Web</span>
            <code>--color-fg-link</code>
          </li>
          <li>
            <span>iOS</span>
            <code>Lux.Colors.fgLink</code>
          </li>
        </ol>
        <Tabs
          width="fill"
          label="Vista de tokens"
          items={views.map((v) => ({ id: v.value, label: v.label }))}
          value={view}
          onChange={(id) => setView(id as View)}
        />
      </header>
      {view === "semantic" && <SemanticView />}
      {view === "primitive" && <PrimitiveView />}
      {view === "ios" && <IosView />}
      {view === "governance" && <GovernanceView />}
    </div>
  );
}
