import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, BarChart3, CreditCard, FileText, Home, Maximize2, MoreHorizontal, Moon, Pause, Plus, Receipt, Settings, Sun, Upload, Users, Wallet } from "lucide-react";
import { AILightChip, Button, ButtonLink, Card, ConfidenceMarker, Count, CurrencyInput, Halo, Icon, IconButton, Input, IconBadge, LumenSpark, Checkbox, Radio, Segment, ProgressBar, Select, Skeleton, Spinner, StepMarker, Tab, Tag, Toggle, ThemeScope, type HaloMode } from "../components/atoms";
import { Accordion, AIField, Alert, CheckboxField, Dialog, Field, FileItem, NavItem, PageHeader, RadioCard, RadioCardGroup, RadioField, MultiSelect, SummaryRow, ReadingRing, SectionCard, SegmentedControl, Stepper, StoryTimeline, Switch, ProgressMeter, StatCard, SummaryList, Tabs, useToast, type Beat } from "../components/molecules";
import { Banner, BarChart, AILightCard, FileUpload, FileViewer, ReadingProgress, SideNav, Table, TaskList, ThemeSwitch, TopBar, ValidationSummary, type BarDatum, type Task } from "../components/organisms";
import { ApplySpecimen, BannerSpecimen, ReadingSpecimen, type Tone } from "../demos/AILightSpecimens";
import { formatMoney } from "../lib/format";
import tokens from "../../tokens/tokens.json";
import { interactionGroups, statusLabel } from "./interactionRules";
import { ForcedState } from "./ForcedState";
import { SpecGroup, SpecTable, type SpecRow } from "./SpecTable";
import { ComponentLibrary } from "../library/ComponentLibrary";
import "./Catalog.css";

/** Typography rows come from tokens/tokens.json, so the numbers here never drift from the source. */
type TypeToken = { family: string; size: number; lineHeight: number; weight: number; letterSpacing?: string; numeric?: string; mobile?: { size: number; lineHeight: number } };
const typography = tokens.semantic.typography as Record<string, TypeToken>;
const familyName = tokens.primitive.fontFamily as Record<string, string>;

const typeUse: Record<string, { sample: string; use: string }> = {
  "display.lg": { sample: "Gastos de noviembre", use: "The title of a presentation or catalog page. Once per page." },
  "heading.lg": { sample: "Gastos de noviembre", use: "Section titles on a page." },
  "heading.md": { sample: "Últimas transacciones", use: "Titles of cards and panels." },
  "heading.sm": { sample: "Pagar a proveedor", use: "Titles inside small cards and sheets." },
  "subheading.md": { sample: "Datos de la factura", use: "The title of a group inside a page, such as a specimen." },
  "subheading.sm": { sample: "Datos de la factura", use: "Small group titles in dense areas, such as the groups of a table." },
  "body.lg": { sample: "Revisa las 6 sugerencias que necesitan tu confirmación.", use: "Introductions and lead paragraphs." },
  "body.md": { sample: "Revisa las 6 sugerencias que necesitan tu confirmación.", use: "Default text of the product interface." },
  "body.sm": { sample: "Revisa las 6 sugerencias que necesitan tu confirmación.", use: "Helpers, descriptions and other secondary text." },
  "label.lg": { sample: "Pagar factura", use: "Labels of large controls. Same size as a large Button." },
  "label.md": { sample: "Pagar factura", use: "Labels of medium controls. Same size as a medium Button." },
  "label.sm": { sample: "Pagar factura", use: "Labels of small controls and tags. Same size as a small Button." },
  "caption.lg": { sample: "Actualizado hoy", use: "Emphasized captions in dense areas." },
  "caption.md": { sample: "Actualizado hoy", use: "The smallest text: notes and chart axes." },
  "amount.xl": { sample: "$18,336.40", use: "The headline figure of a screen. Digits are tabular, so columns of amounts line up." },
  "amount.lg": { sample: "$18,336.40", use: "Key figures in cards." },
  "amount.md": { sample: "$18,336.40", use: "Amounts in lists and summaries." },
  "amount.sm": { sample: "$18,336.40", use: "Amounts in tables." },
};

function typeRows(keys: string[]): SpecRow[] {
  return keys.map((key) => {
    const t = typography[key];
    const slug = key.replace(".", "-");
    const { sample, use } = typeUse[key];
    return {
      name: key,
      code: `${t.size}/${t.lineHeight} · ${t.weight}${t.letterSpacing ? ` · ${t.letterSpacing}` : ""}${t.mobile ? ` · mobile ${t.mobile.size}/${t.mobile.lineHeight}` : ""}`,
      preview: (
        <span className="type-sample" style={{ font: `var(--font-${slug})`, letterSpacing: `var(--tracking-${slug}, normal)`, fontVariantNumeric: `var(--numeric-${slug}, normal)` }}>
          {sample}
        </span>
      ),
      description: `${use} ${familyName[t.family]}.`,
    };
  });
}

const spaceSteps: Array<{ key: string; px: number; use: string }> = [
  { key: "0_5", px: 2, use: "Hairline gaps." },
  { key: "1", px: 4, use: "The base unit. Tight gaps, such as between an icon and its label." },
  { key: "2", px: 8, use: "Gaps inside a control or a list row." },
  { key: "3", px: 12, use: "Gaps between small related items." },
  { key: "4", px: 16, use: "The default gap between related blocks, and the page gutter on mobile." },
  { key: "5", px: 20, use: "Horizontal padding of medium controls." },
  { key: "6", px: 24, use: "Horizontal padding of large controls, and the gap between sections of a page." },
  { key: "8", px: 32, use: "The grid cell and the page gutter on desktop." },
  { key: "10", px: 40, use: "Space above a page title." },
  { key: "12", px: 48, use: "Space below the content of a page." },
  { key: "16", px: 64, use: "Large vertical rhythm." },
  { key: "20", px: 80, use: "Large vertical rhythm." },
  { key: "24", px: 96, use: "The largest step. Space between big blocks of a page." },
];

const radiusSteps: Array<{ key: string; px: string; role?: string; use: string }> = [
  { key: "none", px: "0 px", use: "Square corners. No component uses it today." },
  { key: "sm", px: "4 px", use: "Small parts: skeleton lines, chart bars and navigation items." },
  { key: "md", px: "8 px", use: "A middle step. No component uses it directly today." },
  { key: "lg", px: "12 px", role: "control", use: "Fields, alerts and file items: the boxes you type in or read." },
  { key: "xl", px: "16 px", use: "The corner action of the insight cards." },
  { key: "2xl", px: "24 px", role: "card, overlay", use: "Cards and panels, and floating layers. Same value for both roles." },
  { key: "full", px: "full", role: "pill", use: "Buttons, tags, tabs, switches and progress bars: anything fully round." },
];

function LayoutBoxes({ columns, labels }: { columns: string; labels: string[] }) {
  return (
    <div className="layout-demo" style={{ gridTemplateColumns: columns }} aria-hidden="true">
      {labels.map((l, i) => (
        <span key={i} className="layout-demo__box">
          {l}
        </span>
      ))}
    </div>
  );
}

/** The same demo on a light and a dark AI light surface, side by side (theme scopes). */
function Duo({ children }: { children: (tone: Tone) => ReactNode }) {
  return (
    <div className="duo">
      {(["light", "dark"] as const).map((tone) => (
        <figure key={tone} className="duo__figure">
          <ThemeScope theme={tone} className="duo__panel">
            {children(tone)}
          </ThemeScope>
          <figcaption className="duo__caption">{tone === "light" ? "Light surface" : "Dark surface"}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** One Halo with its content. Sweep replays on click, so it can be seen again. */
function HaloDemo({ mode = "rest", shape, glow }: { mode?: HaloMode; shape?: "card" | "control" | "pill"; glow?: boolean }) {
  const [cue, setCue] = useState(0);
  return (
    <div className="duo__halos">
      <Halo mode={mode} shape={shape} glow={glow} cue={mode === "sweep" ? cue : undefined}>
        {mode === "sweep" ? (
          <button type="button" className="duo__halo-box duo__halo-box--action" onClick={() => setCue((c) => c + 1)}>
            Contenido
            <span className="visually-hidden">, replay</span>
          </button>
        ) : (
          <span className="duo__halo-box">Contenido</span>
        )}
      </Halo>
    </div>
  );
}

/** Catalog only. Puts a state class on something the component sets only from inside (a drag over the drop zone). */
function ForcedClass({ selector, className, children }: { selector: string; className: string; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    ref.current?.querySelector(selector)?.classList.add(className);
  }, [selector, className]);
  return (
    <span ref={ref} className="forced-state">
      {children}
    </span>
  );
}

/** Catalog only. Opens the Configuración group of the side bar, which only opens on a click. */
function OpenSettings({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const opened = useRef(false);
  useEffect(() => {
    // Once only: in development React runs effects twice, and a second click would close it again.
    if (opened.current) return;
    opened.current = true;
    ref.current?.querySelector<HTMLButtonElement>(".side-nav__group")?.click();
  }, []);
  return (
    <span ref={ref} className="forced-state">
      {children}
    </span>
  );
}

/** Catalog only. Opens the compact side bar's menu, which only opens on a click. */
function OpenMenu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const opened = useRef(false);
  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    ref.current?.querySelector<HTMLButtonElement>(".side-nav__toggle")?.click();
  }, []);
  return (
    <span ref={ref} className="forced-state">
      {children}
    </span>
  );
}

/** A text style from tokens, as the inline style that applies it (the same way the typography rows do). */
function textStyle(key: string): CSSProperties {
  const slug = key.replace(".", "-");
  return { font: `var(--font-${slug})`, letterSpacing: `var(--tracking-${slug}, normal)`, fontVariantNumeric: `var(--numeric-${slug}, normal)` };
}

/** The Luz de IA standard on a plain MD3 field: a value Lumen read (one beam) or one it suggests (lit ring). */
function AILightField({ kind }: { kind: "read" | "suggested" }) {
  const [run, setRun] = useState(0);
  return (
    <div className="stack spec-table__narrow">
      <div key={run}>
        {kind === "read" ? (
          <Field label="Proveedor" aiLight="read" helper="aiLight=&quot;read&quot;: un haz al llegar.">
            {(p) => <Input {...p} status="aiLight" defaultValue="Papelería Lumbre, S.A. de C.V." />}
          </Field>
        ) : (
          <Field label="RFC del proveedor" aiLight="suggested" helper="aiLight=&quot;suggested&quot;: anillo hasta confirmar.">
            {(p) => <Input {...p} status="aiLight" defaultValue="TCA210407Q52" />}
          </Field>
        )}
      </div>
      <div className="row">
        <Button variant="ghost" size="sm" onClick={() => setRun((r) => r + 1)}>
          Replay the light
        </Button>
      </div>
    </div>
  );
}

/** An AIField that doubts and offers a suggestion. Accepting it lights the field, so it can sit in a light and a dark panel. */
function AIFieldSuggestion() {
  const [rfc, setRfc] = useState("TCA21040");
  const [provenance, setProvenance] = useState<"review" | "suggested" | "edited">("review");
  return (
    <div className="ai-demo__field">
      <AIField
        label="RFC del proveedor"
        provenance={provenance}
        value={rfc}
        onChange={(v) => {
          setRfc(v);
          setProvenance("edited");
        }}
        message={provenance === "review" ? "Leímos 8 de 12 caracteres." : undefined}
        suggestion={
          provenance === "review"
            ? {
                text: "Transportes Cerro Alto está en tus proveedores con el RFC TCA210407Q52.",
                actionLabel: "Usar este RFC",
                onAccept: () => {
                  setRfc("TCA210407Q52");
                  setProvenance("suggested");
                },
              }
            : undefined
        }
      />
    </div>
  );
}

/** Filled document at xs: same silhouette as FileText, with its text lines cut out of the page (evenodd). */
function FilledFileText() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="icon-scale__filled"
      style={{ width: "var(--size-icon-xs)", height: "var(--size-icon-xs)", flex: "none" }}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fillRule="evenodd"
        fill="currentColor"
        d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2zM8 8h2v2H8zM8 12h8v2H8zM8 16h8v2H8z"
      />
    </svg>
  );
}

function Specimen({ title, note, isNew, children }: { title: string; note?: string; isNew?: boolean; children: ReactNode }) {
  // An id can't hold spaces: aria-labelledby would read "Button · AI light" as three ids and name the section "Button".
  const id = `sp-${title.replace(/[^A-Za-z0-9]+/g, "-")}`;
  return (
    <section className="specimen" aria-labelledby={id}>
      {isNew && <p className="specimen__eyebrow">New</p>}
      <h3 id={id} className="specimen__title">
        {title}
      </h3>
      {note && <p className="specimen__note">{note}</p>}
      <div className="specimen__stage" lang="es-MX">{children}</div>
    </section>
  );
}

function Level({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section id={id} className="level" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="level__title">
        {title}
      </h2>
      <p className="level__intro">{intro}</p>
      {children}
    </section>
  );
}

const levelIds = ["library", "foundations", "atoms", "molecules", "organisms", "ai-light"] as const;
type LevelId = (typeof levelIds)[number];

/** The view named in the hash, or the library. Plain anchors only: the app's own #/ routes are ignored here. */
function levelFromHash(): LevelId {
  const h = window.location.hash.slice(1);
  return (levelIds as readonly string[]).includes(h) ? (h as LevelId) : "library";
}

const spendMonths: BarDatum[] = [
  { label: "dic", fullLabel: "diciembre 2025", value: 1243000 },
  { label: "ene", fullLabel: "enero 2026", value: 970000 },
  { label: "feb", fullLabel: "febrero 2026", value: 1434000 },
  { label: "mar", fullLabel: "marzo 2026", value: 1102000 },
  { label: "abr", fullLabel: "abril 2026", value: 1674000 },
  { label: "may", fullLabel: "mayo 2026", value: 1334000 },
  { label: "jun", fullLabel: "junio 2026", value: 1856000 },
  { label: "jul", fullLabel: "julio 2026", value: 1483000 },
  { label: "ago", fullLabel: "agosto 2026", value: 1168000 },
  { label: "sep", fullLabel: "septiembre 2026", value: 1773000 },
  { label: "oct", fullLabel: "octubre 2026", value: 1583000 },
  { label: "nov", fullLabel: "noviembre 2026", value: 1284560.4 },
];

const navItems = [
  { label: "Inicio", icon: Home, href: "#organisms", active: true },
  { label: "Tarjetas", icon: CreditCard, href: "#organisms" },
  { label: "Pagos", icon: Wallet, href: "#organisms" },
  { label: "Proveedores", icon: Users, href: "#organisms" },
  { label: "Reportes", icon: BarChart3, href: "#organisms" },
];
const settingsItem = { label: "Configuración", icon: Settings, href: "#organisms" };

type InvoiceRow = { provider: string; due: string; status: string; tone: "warning" | "info" | "success"; amount: string };
const invoiceRows: InvoiceRow[] = [
  { provider: "Transportes Cerro Alto", due: "05 nov 2026", status: "Por pagar", tone: "warning", amount: formatMoney(18336.4) },
  { provider: "Grupo Norte", due: "12 nov 2026", status: "En revisión", tone: "info", amount: formatMoney(7420) },
  { provider: "Papelería Reforma", due: "28 oct 2026", status: "Pagada", tone: "success", amount: formatMoney(750, "USD") },
];

function InvoiceTable({ rows }: { rows: InvoiceRow[] }) {
  return (
    <Table
      caption="Facturas por pagar"
      columns={[
        { key: "provider", header: "Proveedor", render: (r: InvoiceRow) => r.provider },
        { key: "due", header: "Vencimiento", render: (r) => r.due },
        { key: "status", header: "Estatus", render: (r) => <Tag status={r.tone}>{r.status}</Tag> },
        { key: "amount", header: "Monto", align: "end", render: (r) => r.amount },
      ]}
      rows={rows}
      rowKey={(r) => r.provider}
    />
  );
}

const tasks: Task[] = [
  { id: "t1", title: "Pagar factura de Cerro Alto", detail: `Vence 05 nov 2026 · ${formatMoney(18336.4)}`, status: "Por pagar", tone: "warning", href: "#organisms" },
  { id: "t2", title: "Revisar CFDI de Grupo Norte", detail: "Lumen leyó 11 de 12 datos", status: "En revisión", tone: "info", href: "#organisms" },
  { id: "t3", title: "Conciliar tarjeta terminación 4821", detail: `Cargo de ${formatMoney(750, "USD")}`, status: "Listo", tone: "success", href: "#organisms" },
];

function storyBeats(active: 1 | 2 | 3): Beat[] {
  const base: Array<Pick<Beat, "title" | "actor" | "actorLabel">> = [
    { title: "Subes tu factura", actor: "user", actorLabel: "Tú" },
    { title: "Lumen la lee", actor: "aiLight", actorLabel: "Lumen" },
    { title: "Confirmas y pagas", actor: "user", actorLabel: "Tú" },
  ];
  return base.map((b, i) => ({ ...b, state: i + 1 < active ? "done" : i + 1 === active ? "active" : "upcoming" }));
}

function DialogDemo({ size }: { size?: "lg" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>Abrir ventana</Button>
      <Dialog open={open} size={size} title="Resumen del pago" onClose={() => setOpen(false)}>
        <p>Pagas $18,336.40 a Transportes Cerro Alto el 05 nov 2026.</p>
      </Dialog>
    </>
  );
}

export function Catalog() {
  const toast = useToast();
  const [current, setCurrent] = useState<LevelId>(levelFromHash);
  useEffect(() => {
    const onHash = () => setCurrent(levelFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const [rfc, setRfc] = useState("TCA21040");
  const [rfcProvenance, setRfcProvenance] = useState<"review" | "suggested" | "edited">("review");
  const [total, setTotal] = useState<number | null>(2900);
  const [amount, setAmount] = useState<number | null>(18336.4);
  const [source, setSource] = useState("src_01");
  const [segA, setSegA] = useState("one");
  const [statuses, setStatuses] = useState(["pending", "overdue"]);
  const [tabA, setTabA] = useState("one");
  const [tabB, setTabB] = useState("one");
  const [tabC, setTabC] = useState("ok");

  return (
    <div className="catalog" lang="en" data-level={current}>
      <header className="catalog__header">
        <h1 className="catalog__title">Lux components</h1>
        <p className="catalog__lede">
          Search the library, or browse by atomic design level: atoms combine into molecules, molecules into organisms. Every piece reads semantic tokens only.{" "}
          <strong>New</strong> marks components the invoice flow asked for.
        </p>
        <ThemeSwitch className="page-theme" locale="en" />
        <div className="catalog__toc">
          <Tabs
            width="hug"
            label="Views"
            items={[
              { id: "library", label: "Library" },
              { id: "foundations", label: "Foundations" },
              { id: "atoms", label: "Atoms" },
              { id: "molecules", label: "Molecules" },
              { id: "organisms", label: "Organisms" },
              { id: "ai-light", label: "AI light" },
            ]}
            value={current}
            onChange={(id) => {
              window.location.hash = id;
            }}
          />
        </div>
      </header>

      {current === "library" && <ComponentLibrary />}

      <Level id="foundations" title="Foundations" intro="The raw decisions every atom reads: sizes come from tokens, never from pixel values.">
        <Specimen title="Typography" note="Two families and one scale. Headings and amounts use DM Sans; the product interface uses Inter; code uses JetBrains Mono. Every style is a token, so a size never appears as a loose number.">
          <SpecTable
            wide
            title="Families"
            nameHeader="Family"
            rows={[
              { name: "DM Sans", code: "fontFamily.heading", preview: <span className="type-sample" style={{ font: "var(--font-heading-lg)" }}>Aa Gg 0123456789</span>, description: "Headings, titles and the large amounts. Weight 600." },
              { name: "Inter", code: "fontFamily.body", preview: <span className="type-sample" style={{ font: "var(--font-body-lg)" }}>Aa Gg 0123456789</span>, description: "The product interface: body text, labels, tables and small amounts." },
              { name: "JetBrains Mono", code: "fontFamily.mono", preview: <span className="type-sample" style={{ font: "var(--font-body-lg)", fontFamily: "var(--font-family-mono), monospace" }}>Aa Gg 0123456789</span>, description: "Code and token names." },
            ]}
          />
          <SpecTable wide title="Headings" nameHeader="Style" rows={typeRows(["display.lg", "heading.lg", "heading.md", "heading.sm", "subheading.md", "subheading.sm"])} />
          <SpecTable wide title="Text" nameHeader="Style" rows={typeRows(["body.lg", "body.md", "body.sm", "label.lg", "label.md", "label.sm", "caption.lg", "caption.md"])} />
          <SpecTable wide title="Amounts" nameHeader="Style" rows={typeRows(["amount.xl", "amount.lg", "amount.md", "amount.sm"])} />
        </Specimen>
        <Specimen title="Spacing and grid" note="Everything sits on a 4 px base unit, and most gaps are multiples of 8. Spacing has no semantic layer: components use the scale directly, as CSS variables.">
          <SpecTable
            title="Scale"
            nameHeader="Step"
            rows={spaceSteps.map((st) => ({
              name: `space-${st.key.replace("_", ".")}`,
              code: `${st.px} px`,
              preview: <span className="space-bar" style={{ width: `var(--space-${st.key})` }} />,
              description: st.use,
            }))}
          />
          <SpecTable
            wide
            title="Grid"
            nameHeader="Grid"
            rows={[
              {
                name: "32 px cells",
                code: "space-8",
                preview: (
                  <div className="grid-demo" aria-hidden="true">
                    <span className="grid-demo__dot grid-demo__dot--a" />
                    <span className="grid-demo__dot grid-demo__dot--b" />
                    <span className="grid-demo__dot grid-demo__dot--c" />
                  </div>
                ),
                description: "The grid of the insight cards. Their three circles always sit on a crossing of the lines: the position is rounded to the nearest 32 px and kept inside the card.",
              },
            ]}
          />
        </Specimen>
        <Specimen title="Radius" note="One scale, and four roles on top of it. Components use the role (control, card, overlay, pill), so changing a role changes every component that uses it.">
          <SpecTable
            title="Scale"
            nameHeader="Step"
            rows={radiusSteps.map((r) => ({
              name: `radius-${r.key}`,
              code: r.role ? `${r.px} · ${r.role}` : r.px,
              preview: <span className="radius-box" style={{ borderRadius: `var(--radius-${r.key})` }} />,
              description: r.use,
            }))}
          />
          <SpecTable
            title="Roles"
            nameHeader="Role"
            rows={[
              { name: "control", code: "radius.lg · 12 px", preview: <span className="radius-box" style={{ borderRadius: "var(--radius-control)" }} />, description: "Fields, alerts and file items." },
              { name: "card", code: "radius.2xl · 24 px", preview: <span className="radius-box" style={{ borderRadius: "var(--radius-card)" }} />, description: "Cards, banners, the file upload and the viewer." },
              { name: "overlay", code: "radius.2xl · 24 px", preview: <span className="radius-box" style={{ borderRadius: "var(--radius-overlay)" }} />, description: "Layers that float above the page. Today only the presentation stage uses it, with the same value as card." },
              { name: "pill", code: "radius.full", preview: <span className="radius-box" style={{ borderRadius: "var(--radius-pill)" }} />, description: "Buttons, tags, tabs, switches and progress bars." },
            ]}
          />
        </Specimen>
        <Specimen title="Shadows" note="Elevation says how far a surface sits above the page. Light surfaces use these shadows. In dark mode shadows barely read, so cards swap them for a one-pixel edge; the elevation there comes from the surface color.">
          <SpecTable
            title="Elevation"
            nameHeader="Token"
            rows={[
              { name: "shadow.card", code: "resting", preview: <span className="shadow-stage"><span className="shadow-box" style={{ boxShadow: "var(--shadow-card)" }} /></span>, description: "Surfaces at rest: cards, banners, the top bar, the document viewer and the validation summary." },
              { name: "shadow.raised", code: "lifted", preview: <span className="shadow-stage"><span className="shadow-box" style={{ boxShadow: "var(--shadow-raised)" }} /></span>, description: "Surfaces lifted above the rest, such as the document viewer and the comparison on Before and after." },
              { name: "shadow.overlay", code: "floating", preview: <span className="shadow-stage"><span className="shadow-box" style={{ boxShadow: "var(--shadow-overlay)" }} /></span>, description: "Layers that float above the page, such as toasts." },
              { name: "shadow.left", code: "side panel", preview: <span className="shadow-stage"><span className="shadow-box" style={{ boxShadow: "var(--shadow-left)" }} /></span>, description: "Cast to the left, for a panel that slides in from the right edge. Defined, but no component uses it yet." },
              { name: "shadow.hero", code: "stage", preview: <span className="shadow-stage"><span className="shadow-box" style={{ boxShadow: "var(--shadow-hero)" }} /></span>, description: "A deep shadow with a light top edge, for the presentation stage of the flow." },
            ]}
          />
          <SpecTable
            title="AI light"
            nameHeader="Token"
            rows={[
              { name: "shadow.aiLight", code: "ring + glow", preview: <span className="shadow-stage"><span className="shadow-box" style={{ boxShadow: "var(--shadow-ai-light)" }} /></span>, description: "A thin blue ring and a green glow, for what Lumen is reading, such as the document viewer." },
              { name: "shadow.halo", code: "glow", preview: <span className="shadow-stage"><span className="shadow-box" style={{ boxShadow: "var(--shadow-halo)" }} /></span>, description: "A soft blue and green glow around what Lumen touched. Used by Halo and the story timeline." },
              { name: "shadow.dropElevation", code: "filter", preview: <span className="shadow-stage"><span className="shadow-box" style={{ filter: "var(--shadow-drop-elevation)" }} /></span>, description: "A filter (drop-shadow, not box-shadow), so the elevation follows the cut-out shape of the insight cards." },
              { name: "shadow.dropGlow", code: "filter", preview: <span className="shadow-stage"><span className="shadow-box" style={{ filter: "var(--shadow-drop-glow)" }} /></span>, description: "The same idea for the AI light: a filter glow that follows the shape of the insight cards." },
            ]}
          />
        </Specimen>
        <Specimen title="Layout" note="A page is a frame and a content area. Inside the content area, blocks follow a few column patterns, and every pattern becomes one column on a narrow screen.">
          <SpecTable
            wide
            title="Page frame"
            nameHeader="Part"
            rows={[
              {
                name: "App shell",
                preview: (
                  <div className="shell-diagram" aria-hidden="true">
                    <span className="shell-diagram__nav">Navigation · 232 px</span>
                    <span className="shell-diagram__top">Top bar · 56 px</span>
                    <span className="shell-diagram__content">Content · 32 px gutters</span>
                  </div>
                ),
                description: "The navy side navigation, a top bar and a scrolling content area. Under 720 px the navigation stacks above the content and the gutters become 16 px.",
              },
            ]}
          />
          <SpecTable
            wide
            title="Column patterns"
            nameHeader="Pattern"
            rows={[
              { name: "Three equal columns", code: "repeat(3, 1fr) · gap 16", preview: <LayoutBoxes columns="repeat(3, 1fr)" labels={["1fr", "1fr", "1fr"]} />, description: "Key figures in a row, as the stat cards on Home. Two columns under 1024 px and one under 640 px." },
              { name: "Main and side", code: "1.6fr 1fr · gap 16", preview: <LayoutBoxes columns="1.6fr 1fr" labels={["1.6fr", "1fr"]} />, description: "A main block with a side block, as the spend chart beside the pending tasks on Home." },
              { name: "Review and form", code: "1.1fr 1fr · gap 24", preview: <LayoutBoxes columns="1.1fr 1fr" labels={["Document 1.1fr", "Form 1fr"]} />, description: "The invoice beside what Lumen read from it, in the review step. One column under 1100 px." },
              { name: "Upload", code: "1.4fr 1fr · gap 16", preview: <LayoutBoxes columns="1.4fr 1fr" labels={["Drop zone 1.4fr", "Samples 1fr"]} />, description: "The drop zone beside the sample invoices. One column under 1100 px." },
              { name: "Single column", code: "max 720 px", preview: <LayoutBoxes columns="minmax(0, 720px)" labels={["Up to 720 px"]} />, description: "Confirmation steps and short flows. Narrower blocks, such as the paid message, use 560 px." },
            ]}
          />
          <SpecTable
            title="Breakpoints"
            nameHeader="Change"
            rows={[
              { name: "Flow columns stack", preview: <code className="spec-table__code spec-table__code--inline">≤ 1100 px</code>, description: "The upload and review layouts of the payment flow become one column." },
              { name: "Home figures", preview: <code className="spec-table__code spec-table__code--inline">≤ 1023 px</code>, description: "Three columns of figures become two." },
              { name: "Shell stacks", preview: <code className="spec-table__code spec-table__code--inline">≤ 720 px</code>, description: "The navigation stacks above the content, gutters go from 32 to 16 px, and catalog tables stack their rows." },
              { name: "One column", preview: <code className="spec-table__code spec-table__code--inline">≤ 639 px</code>, description: "Home figures and stat cards become a single column." },
            ]}
          />
        </Specimen>
        <Specimen title="Icon sizes" note="Four steps from size.icon. Line icons at sm, md and lg. xs is for small control glyphs and is always filled.">
          <div className="icon-scale">
            <figure className="icon-scale__cell">
              <div className="icon-scale__glyphs">
                <Icon icon={Pause} size="xs" className="icon-scale__filled" />
                <FilledFileText />
              </div>
              <figcaption className="icon-scale__token">xs · 12 px</figcaption>
              <span className="icon-scale__note">Relleno. Solo controles pequeños.</span>
            </figure>
            <figure className="icon-scale__cell">
              <div className="icon-scale__glyphs">
                <Icon icon={Pause} size="sm" />
                <Icon icon={FileText} size="sm" />
              </div>
              <figcaption className="icon-scale__token">sm · 16 px</figcaption>
              <span className="icon-scale__note">Línea. Texto y controles compactos.</span>
            </figure>
            <figure className="icon-scale__cell">
              <div className="icon-scale__glyphs">
                <Icon icon={Pause} size="md" />
                <Icon icon={FileText} size="md" />
              </div>
              <figcaption className="icon-scale__token">md · 20 px</figcaption>
              <span className="icon-scale__note">Línea. Acciones por defecto.</span>
            </figure>
            <figure className="icon-scale__cell">
              <div className="icon-scale__glyphs">
                <Icon icon={Pause} size="lg" />
                <Icon icon={FileText} size="lg" />
              </div>
              <figcaption className="icon-scale__token">lg · 24 px</figcaption>
              <span className="icon-scale__note">Línea. Encabezados y estados vacíos.</span>
            </figure>
          </div>
        </Specimen>
        <Specimen title="Interaction rules" note="How components behave and how screens arrange them. Source: docs/interaction-rules.md.">
          <div className="rules">
            {interactionGroups.map((group) => (
              <section key={group.title} className="rules__group" aria-labelledby={`rules-${group.title}`}>
                <h4 id={`rules-${group.title}`} className="rules__title">
                  {group.title}
                </h4>
                <dl className="rules__list">
                  {group.rules.map((r) => (
                    <div key={r.id} className="rules__item">
                      <dt className="rules__name">
                        <span className="rules__id">{r.id}</span> {r.title}
                      </dt>
                      <dd className="rules__text">
                        {r.rule} <Tag status={r.status === "enforced" ? "success" : r.status === "verify" ? "warning" : "neutral"}>{statusLabel[r.status]}</Tag>
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </Specimen>
      </Level>

      <Level id="atoms" title="Atoms" intro="The smallest pieces that still do a job.">
        <Specimen title="Toggle" isNew note="The switch on its own: a track and a thumb, with no label. A Switch (molecule) adds the label and the state text. Use Toggle alone only inside a component that already labels it.">
          <SpecTable
            title="Checked"
            nameHeader="Checked"
            rows={[
              { name: "Off", code: 'checked={false}', preview: <Toggle checked={false} />, description: "The track uses border.control and the thumb sits at the start." },
              { name: "On", code: 'checked', preview: <Toggle checked />, description: "The track uses the high-emphasis color and the thumb moves to the end." },
            ]}
          />
          <SpecTable
            title="States"
            nameHeader="States"
            rows={[
              { name: "Focus", preview: <Toggle checked focus />, description: "A 2 px ring in border.focus, 2 px outside the track." },
              { name: "Disabled", code: 'disabled', preview: <Toggle checked={false} disabled />, description: "Visible and inactive (opacity 0.5)." },
            ]}
          />
          <SpecTable
            title="Content"
            nameHeader="Content"
            rows={[
              { name: "Thumb icon", code: 'icon', preview: <Toggle checked icon={<Icon icon={Sun} size="sm" />} />, description: "An icon in the thumb, such as a sun or a moon. Decoration: the label says what it does." },
            ]}
          />
          <SpecTable
            title="Tone"
            nameHeader="Tone"
            rows={[
              { name: "Page", code: 'tone="page"', preview: <Toggle checked />, description: "Settings inside page content." },
              { name: "Nav", code: 'tone="nav"', preview: (
                  <ThemeScope theme="dark" className="spec-table__dark">
                    <Toggle checked tone="nav" />
                  </ThemeScope>
                ), description: "Settings inside the product sidebar. Follows the nav colors." },
            ]}
          />
        </Specimen>
        <Specimen title="Radio" isNew note="A round option on its own, with no label. With a label, use RadioField or RadioCard. SegmentedControl is built on native radios too.">
          <SpecTable
            title="Checked"
            nameHeader="Checked"
            rows={[
              { name: "Off", code: 'checked={false}', preview: <Radio aria-label="Ejemplo de opción" onChange={() => {}} checked={false} />, description: "A 1 px ring in border.control on the surface." },
              { name: "On", code: 'checked', preview: <Radio aria-label="Ejemplo de opción" onChange={() => {}} checked />, description: "A 6 px ring in selection.base around the empty center." },
            ]}
          />
          <SpecTable
            title="States"
            nameHeader="States"
            rows={[
              { name: "Hover", preview: <ForcedState state="hover"><Radio aria-label="Ejemplo de opción" onChange={() => {}} checked={false} /></ForcedState>, description: "The ring of an unchecked radio moves to border.hover." },
              { name: "Focus", preview: <ForcedState state="focus"><Radio aria-label="Ejemplo de opción" onChange={() => {}} checked /></ForcedState>, description: "A 2 px ring in border.focus, 2 px outside. Arrow keys move between the radios of a group." },
              { name: "Disabled", code: 'disabled', preview: <Radio aria-label="Ejemplo de opción" onChange={() => {}} checked={false} disabled />, description: "Visible and inactive (opacity 0.5). Say why in nearby text." },
            ]}
          />
        </Specimen>
        <Specimen title="Checkbox" isNew note="A square option on its own, with no label. With a label, use CheckboxField. Use it for choices that can be on together; use Radio when only one can be.">
          <SpecTable
            title="Checked"
            nameHeader="Checked"
            rows={[
              { name: "Off", code: 'checked={false}', preview: <Checkbox aria-label="Ejemplo de casilla" onChange={() => {}} checked={false} />, description: "A 1 px outline in border.control on the surface." },
              { name: "On", code: 'checked', preview: <Checkbox aria-label="Ejemplo de casilla" onChange={() => {}} checked />, description: "Filled with selection.base and a check." },
              { name: "Mixed", code: 'indeterminate', preview: <Checkbox aria-label="Ejemplo de casilla" onChange={() => {}} indeterminate />, description: "Filled with a minus: some of the options it controls are on, not all." },
            ]}
          />
          <SpecTable
            title="States"
            nameHeader="States"
            rows={[
              { name: "Hover", preview: <ForcedState state="hover"><Checkbox aria-label="Ejemplo de casilla" onChange={() => {}} checked={false} /></ForcedState>, description: "The outline of an unchecked box moves to border.hover." },
              { name: "Focus", preview: <ForcedState state="focus"><Checkbox aria-label="Ejemplo de casilla" onChange={() => {}} checked /></ForcedState>, description: "A 2 px ring in border.focus, 2 px outside. Space toggles it." },
              { name: "Disabled", code: 'disabled', preview: <Checkbox aria-label="Ejemplo de casilla" onChange={() => {}} checked={false} disabled />, description: "Visible and inactive (opacity 0.5). Say why in nearby text." },
            ]}
          />
        </Specimen>
        <Specimen title="Segment" isNew note="One option of a SegmentedControl: a label in a pill, with its tone, size and state. The group, with its legend and its sliding selection, is the SegmentedControl molecule.">
          <SpecTable
            title="State"
            nameHeader="State"
            rows={[
              { name: "Default", code: 'state="default"', preview: <Segment label="Todas" state="default" />, description: "An unselected option in medium emphasis." },
              { name: "Hover", code: 'state="hover"', preview: <Segment label="Todas" state="hover" />, description: "An unselected option takes the hover background." },
              { name: "Selected", code: 'state="selected"', preview: <Segment label="Todas" state="selected" />, description: "The selected option is filled with bg.inverse and its label takes fg.onInverse." },
            ]}
          />
          <SpecTable
            title="Size"
            nameHeader="Size"
            rows={[
              { name: "Small", code: 'size="sm"', preview: <Segment label="Todas" size="sm" state="selected" />, description: "32 px high, the same as Button sm." },
              { name: "Medium", code: 'size="md"', preview: <Segment label="Todas" size="md" state="selected" />, description: "40 px high. The default." },
              { name: "Large", code: 'size="lg"', preview: <Segment label="Todas" size="lg" state="selected" />, description: "48 px high, the same as Button lg." },
            ]}
          />
          <SpecTable
            title="Tone"
            nameHeader="Tone"
            rows={[
              { name: "Default", code: 'tone="default"', preview: <Segment label="Todas" tone="default" state="selected" />, description: "Sits on page surfaces." },
              { name: "Inverse", code: 'tone="inverse"', preview: (
                  <ThemeScope theme="dark" className="spec-table__dark">
                    <Segment label="Todas" tone="inverse" state="selected" />
                  </ThemeScope>
                ), description: "Sits on a dark stage. The selected option becomes the light surface." },
            ]}
          />
        </Specimen>
        <Specimen title="Tab" isNew note="One tab: a label, a 3 px line when it is selected and an optional status dot. The bar that groups them, with its arrow-key navigation, is the Tabs molecule.">
          <SpecTable
            title="State"
            nameHeader="State"
            rows={[
              { name: "Default", preview: <div role="tablist" aria-label="Ejemplo de pestaña"><Tab label="Pendientes" /></div>, description: "A label in medium emphasis." },
              { name: "Hover", preview: <div role="tablist" aria-label="Ejemplo de pestaña"><ForcedState state="hover"><Tab label="Pendientes" /></ForcedState></div>, description: "The label moves to high emphasis." },
              { name: "Selected", code: "selected", preview: <div role="tablist" aria-label="Ejemplo de pestaña"><Tab label="Pendientes" selected /></div>, description: "The label and a 3 px line take the link color." },
              { name: "Focus", preview: <div role="tablist" aria-label="Ejemplo de pestaña"><ForcedState state="focus"><Tab label="Pendientes" /></ForcedState></div>, description: "A 2 px ring in border.focus, drawn inside the tab." },
            ]}
          />
          <SpecTable
            title="Status"
            nameHeader="Status"
            rows={[
              { name: "Success", code: 'tone="success"', preview: <div role="tablist" aria-label="Ejemplo de pestaña"><Tab label="Pendientes" tone="success" /></div>, description: "A dot in a semantic color. Decoration: the label carries the meaning." },
              { name: "Warning", code: 'tone="warning"', preview: <div role="tablist" aria-label="Ejemplo de pestaña"><Tab label="Pendientes" tone="warning" /></div>, description: "A dot in the warning color." },
              { name: "Critical", code: 'tone="critical"', preview: <div role="tablist" aria-label="Ejemplo de pestaña"><Tab label="Pendientes" tone="critical" /></div>, description: "A dot in the critical color." },
              { name: "Neutral", code: 'tone="neutral"', preview: <div role="tablist" aria-label="Ejemplo de pestaña"><Tab label="Pendientes" tone="neutral" /></div>, description: "A dot in the neutral color." },
            ]}
          />
        </Specimen>
        <Specimen title="Button" note="Starts an action: submit a form, open a panel, run something that takes time. One high-emphasis action per view.">
          <SpecTable
            title="Variants"
            nameHeader="Variant"
            rows={[
              { name: "Primary", code: 'variant="primary"', preview: <Button>Pagar factura</Button>, description: "High emphasis. The single most important action on the screen. One per view." },
              { name: "Tonal", code: 'variant="tonal"', preview: <Button variant="tonal">Ver sugerencias</Button>, description: "Medium emphasis. Supporting actions that still need to be easy to find." },
              { name: "Secondary", code: 'variant="secondary"', preview: <Button variant="secondary">Nueva tarjeta</Button>, description: "Medium emphasis. Next to a primary, such as Cancel or Back." },
              { name: "Ghost", code: 'variant="ghost"', preview: <Button variant="ghost">Ver detalle</Button>, description: "Low emphasis. Tertiary actions in toolbars and table rows." },
              { name: "Destructive", code: 'variant="destructive"', preview: <Button variant="destructive">Bloquear tarjeta</Button>, description: "High emphasis, replaces primary. Irreversible actions; the label names the consequence." },
              { name: "AI light secondary", code: 'variant="aiLightSecondary"', preview: <Button variant="aiLightSecondary">Usar este RFC</Button>, description: "Medium emphasis in the AI light color. The action on a Lumen suggestion, such as accept or use this value." },
              { name: "AI light", code: 'variant="aiLight"', preview: <Button variant="aiLight">Confirmar lectura</Button>, description: "Confirms the AI's work. A dark pill meant to sit inside a Halo. See the AI light tab." },
              {
                name: "Inverse primary",
                code: 'variant="inversePrimary"',
                preview: (
                  <ThemeScope theme="dark" className="spec-table__dark">
                    <Button variant="inversePrimary">Revisar</Button>
                  </ThemeScope>
                ),
                description: "Primary on dark or colored surfaces. Not for light backgrounds.",
              },
              {
                name: "Inverse secondary",
                code: 'variant="inverseSecondary"',
                preview: (
                  <ThemeScope theme="dark" className="spec-table__dark">
                    <Button variant="inverseSecondary">Más tarde</Button>
                  </ThemeScope>
                ),
                description: "Secondary on dark or colored surfaces.",
              },
              {
                name: "Inverse ghost",
                code: 'variant="inverseGhost"',
                preview: (
                  <ThemeScope theme="dark" className="spec-table__dark">
                    <Button variant="inverseGhost">Saber más</Button>
                  </ThemeScope>
                ),
                description: "Ghost on dark or colored surfaces.",
              },
            ]}
          />
          <SpecTable
            title="Content"
            nameHeader="Content"
            rows={[
              { name: "Label only", preview: <Button>Continuar</Button>, description: "Label without an icon. The default." },
              { name: "With leading icon", code: "iconStart", preview: <Button iconStart={Plus}>Nueva tarjeta</Button>, description: "An icon before the label that reinforces its meaning, such as a plus with a “Nueva tarjeta” label." },
              { name: "With trailing icon", code: "iconEnd", preview: <Button iconEnd={ArrowRight}>Continuar</Button>, description: "An icon after the label when it says what happens next, such as an arrow for moving forward." },
              { name: "Icon only", preview: <IconButton icon={Plus} label="Agregar tarjeta" />, description: "No label. Use IconButton, which requires an accessible name." },
            ]}
          />
          <SpecTable
            title="Sizes"
            nameHeader="Size"
            rows={[
              { name: "Small", code: 'size="sm"', preview: <Button size="sm">Pequeño</Button>, description: "32 px high (size.control.sm), label.sm. Dense layouts and table rows." },
              { name: "Medium", code: 'size="md"', preview: <Button size="md">Mediano</Button>, description: "40 px high (size.control.md), label.md. The default." },
              { name: "Large", code: 'size="lg"', preview: <Button size="lg">Grande</Button>, description: "48 px high (size.control.lg), label.lg. Payment flow action rows." },
            ]}
          />
          <SpecTable
            title="States"
            nameHeader="State"
            rows={[
              { name: "Hover", preview: <ForcedState state="hover"><Button>Pagar factura</Button></ForcedState>, description: "The fill moves to the hover token (primary.hover for primary)." },
              { name: "Pressed", preview: <ForcedState state="pressed"><Button>Pagar factura</Button></ForcedState>, description: "The button shrinks slightly (scale 0.98) and the fill takes the active token. For primary that is the same green, so only the size changes." },
              { name: "Focus", preview: <ForcedState state="focus"><Button>Pagar factura</Button></ForcedState>, description: "A 2 px ring in border.focus on keyboard focus. Always visible." },
              { name: "Disabled", code: "disabled", preview: <Button disabled>Continuar</Button>, description: "Not available. Out of the interaction, and the reason belongs in nearby text." },
              { name: "Loading", code: "loading", preview: <Button loading>Pagar factura</Button>, description: "A spinner replaces the label and the button keeps its width. Announced as busy." },
            ]}
          />
        </Specimen>
        <Specimen title="IconButton" isNew note="A low-emphasis action shown only as an icon, for compact layouts such as chart actions and toggles. The label is required: it names the action for screen readers and appears as a tooltip.">
          <SpecTable
            title="Sizes"
            nameHeader="Size"
            rows={[
              { name: "Small", code: 'size="sm"', preview: <IconButton icon={Maximize2} label="Ampliar" />, description: "32 × 32 px. Secondary actions. The default." },
              { name: "Medium", code: 'size="md"', preview: <IconButton icon={Maximize2} size="md" label="Ampliar gráfica" />, description: "40 × 40 px. Medium-emphasis actions in toolbars." },
            ]}
          />
          <SpecTable
            title="States"
            nameHeader="State"
            rows={[
              { name: "Default", preview: <IconButton icon={MoreHorizontal} label="Más opciones" />, description: "At rest." },
              { name: "Pressed (toggle)", code: "aria-pressed", preview: <IconButton icon={MoreHorizontal} size="md" label="Más opciones de la gráfica" aria-pressed={true} />, description: "For buttons that switch something on and off, such as expand and collapse. Announced as pressed." },
              { name: "Hover", preview: <ForcedState state="hover"><IconButton icon={MoreHorizontal} label="Más opciones" /></ForcedState>, description: "The background moves to bg.highlight and the icon to high emphasis." },
              { name: "Focus", preview: <ForcedState state="focus"><IconButton icon={MoreHorizontal} label="Más opciones" /></ForcedState>, description: "A visible ring in border.focus on keyboard focus. The target is at least 24 × 24 px." },
            ]}
          />
        </Specimen>
        <Specimen title="Tag" note="Shows the status of a record in one or two words. The label always carries the meaning; color only reinforces it.">
          <SpecTable
            title="Variants"
            nameHeader="Variant"
            rows={[
              { name: "Tint", code: 'variant="tint"', preview: <Tag status="success">Pagado</Tag>, description: "A solid tinted pill. The default, for tables, lists and cards on the page surface." },
              {
                name: "Glass",
                code: 'variant="glass"',
                preview: (
                  <ThemeScope theme="dark" className="spec-table__dark">
                    <Tag status="success" variant="glass">Pagado</Tag>
                  </ThemeScope>
                ),
                description: "Translucent tint for dark backgrounds (navy.800 and darker), such as insight cards. Text keeps the status color, 5.3:1 or more.",
              },
              {
                name: "Glass light",
                code: 'variant="glass-light"',
                preview: (
                  <ThemeScope theme="light" className="spec-table__light">
                    <Tag status="success" variant="glass-light">Pagado</Tag>
                  </ThemeScope>
                ),
                description: "Translucent tint for light backgrounds (white, #F3F5F8). Text keeps the status color, 4.5:1 or more.",
              },
            ]}
          />
          <SpecTable
            title="Status"
            nameHeader="Status"
            rows={[
              { name: "Neutral", code: 'status="neutral"', preview: <Tag>Programado</Tag>, description: "Draft, scheduled, cancelled." },
              { name: "Info", code: 'status="info"', preview: <Tag status="info">En proceso</Tag>, description: "In progress." },
              { name: "Success", code: 'status="success"', preview: <Tag status="success">Pagado</Tag>, description: "Paid, approved." },
              { name: "Warning", code: 'status="warning"', preview: <Tag status="warning">Por aprobar</Tag>, description: "Needs approval, due soon." },
              { name: "Critical", code: 'status="critical"', preview: <Tag status="critical">Fallido</Tag>, description: "Failed, rejected, errors." },
              { name: "Advice", code: 'status="advice"', preview: <Tag status="advice">Sugerencia</Tag>, description: "Suggestions and recommendations." },
              { name: "AI light", code: 'status="aiLight"', preview: <Tag status="aiLight">Leída por Lumen</Tag>, description: "AI-generated insights and Lumen actions." },
            ]}
          />
          <SpecTable
            title="Content"
            nameHeader="Content"
            rows={[
              { name: "Label only", preview: <Tag status="success">Pagado</Tag>, description: "One to two words. The default." },
              { name: "With icon", code: "icon", preview: <Tag status="warning" icon={Receipt}>Por aprobar</Tag>, description: "A 16 px icon before the label. The label still says it all; the icon only reinforces it." },
            ]}
          />
        </Specimen>
        <Specimen title="ConfidenceMarker" isNew note="Says where a value came from, in an icon and words, so the meaning survives without color. It sits next to a field's label.">
          <SpecTable
            title="Provenance"
            nameHeader="Provenance"
            rows={[
              { name: "Read", code: 'provenance="read"', preview: <ConfidenceMarker provenance="read" />, description: "Lumen read it with high confidence." },
              { name: "Suggested", code: 'provenance="suggested"', preview: <ConfidenceMarker provenance="suggested" />, description: "Lumen filled it from another source, such as a saved supplier, not from the document." },
              { name: "Review", code: 'provenance="review"', preview: <ConfidenceMarker provenance="review" />, description: "Low confidence or incomplete. The user should check it." },
              { name: "Mismatch", code: 'provenance="mismatch"', preview: <ConfidenceMarker provenance="mismatch" />, description: "A check failed, such as totals that don't add up. The user must fix or confirm it." },
              { name: "Edited", code: 'provenance="edited"', preview: <ConfidenceMarker provenance="edited" />, description: "The user changed what Lumen read. Lumen steps back." },
              { name: "Confirmed", code: 'provenance="confirmed"', preview: <ConfidenceMarker provenance="confirmed" />, description: "The user checked a value Lumen flagged and kept it." },
            ]}
          />
        </Specimen>
        <Specimen title="StepMarker" isNew note="The 20 px mark of one step: a check when done, a spinner while active, an empty ring while pending and an alert when it failed. It is decorative, so the step's text always sits next to it and says the state.">
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              { name: "Done", code: 'state="done"', preview: <StepMarker state="done" />, description: "A check in ai.light.fg on an ai.light.bg circle." },
              { name: "Active", code: 'state="active"', preview: <StepMarker state="active" />, description: "The Spinner in ai.light.fg. It freezes under reduced motion." },
              { name: "Pending", code: 'state="pending"', preview: <StepMarker state="pending" />, description: "An empty ring in border.subtle." },
              { name: "Failed", code: 'state="failed"', preview: <StepMarker state="failed" />, description: "An alert icon in fg.critical." },
            ]}
          />
        </Specimen>
        <Specimen title="IconBadge" isNew note="The 48 px circle that holds one 24 px icon. The circle takes the opposite of the zone it sits on, so it never disappears into it. It is decorative: the text next to it says what it means.">
          <SpecTable
            wide
            title="Surface"
            nameHeader="Surface"
            rows={[
              { name: "On a surface", code: 'surface="surface"', preview: <div className="spec-table__zone spec-table__zone--surface"><IconBadge icon={Upload} /></div>, description: "The default. The circle is bg.selected, on a bg.surface zone." },
              { name: "On a selected surface", code: 'surface="selected"', preview: <div className="spec-table__zone spec-table__zone--selected"><IconBadge icon={Upload} surface="selected" /></div>, description: "The circle is bg.surface, on a bg.selected zone, like the drop zone while a file is dragged over it." },
            ]}
          />
        </Specimen>
        <Specimen title="Input and Select" note="The box a value lives in. They have no label of their own: wrap them in a Field.">
          <SpecTable
            title="Status"
            nameHeader="Status"
            rows={[
              { name: "Default", preview: <Input aria-label="Ejemplo vacío" placeholder="Ej. ABC123456XY1" />, description: "At rest, empty or filled by the user." },
              { name: "AI light", code: 'status="aiLight"', preview: <Input aria-label="Ejemplo leído por Lumen" status="aiLight" defaultValue="Papelería Lumbre" />, description: "A value Lumen filled that nobody has changed yet." },
              { name: "Error", code: 'status="error"', preview: <Input aria-label="Ejemplo con error" status="error" defaultValue="01218000123" />, description: "The value is wrong. The message belongs in the Field, in text." },
              { name: "Disabled", code: "disabled", preview: <Input aria-label="Ejemplo deshabilitado" disabled defaultValue="MXN" />, description: "Visible and inactive." },
              { name: "Read-only", code: "readOnly", preview: <Input aria-label="Ejemplo de solo lectura" readOnly defaultValue="GAC180215KX3" />, description: "Shown and selectable, but not editable." },
            ]}
          />
          <SpecTable
            title="Content"
            nameHeader="Content"
            rows={[
              { name: "Input", preview: <Input aria-label="Ejemplo de entrada" placeholder="Escribe aquí" />, description: "A single line of text." },
              { name: "With prefix and suffix", code: "prefix, suffix", preview: <Input aria-label="Ejemplo con monto" prefix="$" suffix="MXN" defaultValue="18,336.40" />, description: "A symbol before the value or a unit after it." },
              {
                name: "Select",
                preview: (
                  <Select aria-label="Cuenta de origen" defaultValue="a">
                    <option value="a">Cuenta Lumen •• 4417</option>
                    <option value="b">Línea de crédito Lumen</option>
                  </Select>
                ),
                description: "One choice from a short list.",
              },
            ]}
          />
          <SpecTable
            title="Sizes"
            nameHeader="Size"
            rows={[
              { name: "Small", code: 'controlSize="sm"', preview: <Input aria-label="Ejemplo pequeño" controlSize="sm" placeholder="Pequeño" />, description: "32 px high. Dense layouts and filters." },
              { name: "Medium", code: 'controlSize="md"', preview: <Input aria-label="Ejemplo mediano" controlSize="md" placeholder="Mediano" />, description: "40 px high. The default." },
              { name: "Large", code: 'controlSize="lg"', preview: <Input aria-label="Ejemplo grande" controlSize="lg" placeholder="Grande" />, description: "48 px high. Payment flow forms." },
            ]}
          />
          <SpecTable
            title="States"
            nameHeader="State"
            rows={[
              { name: "Hover", preview: <ForcedState state="hover"><Input aria-label="Ejemplo con el cursor encima" placeholder="Ej. ABC123456XY1" /></ForcedState>, description: "The border moves to border.hover." },
              { name: "Focus", preview: <ForcedState state="focus"><Input aria-label="Ejemplo con foco" placeholder="Ej. ABC123456XY1" /></ForcedState>, description: "The border takes the focus color and gains a 1 px ring." },
            ]}
          />
        </Specimen>
        <Specimen title="CurrencyInput" note="An input for money: a “$” prefix, the currency (MXN) as suffix and tabular figures. It formats amounts as $1,250.50 and blocks negatives. Use it inside a Field.">
          <SpecTable
            wide
            title="Sizes"
            nameHeader="Size"
            rows={[
              { name: "Small", code: 'controlSize="sm"', preview: <div className="spec-table__narrow"><CurrencyInput aria-label="Monto pequeño" controlSize="sm" value={18336.4} onValueChange={() => {}} /></div>, description: "32 px high. Dense layouts and filters." },
              { name: "Medium", code: 'controlSize="md"', preview: <div className="spec-table__narrow"><CurrencyInput aria-label="Monto mediano" controlSize="md" value={18336.4} onValueChange={() => {}} /></div>, description: "40 px high. The default." },
              { name: "Large", code: 'controlSize="lg"', preview: <div className="spec-table__narrow"><CurrencyInput aria-label="Monto grande" controlSize="lg" value={18336.4} onValueChange={() => {}} /></div>, description: "48 px high. Payment flow forms." },
            ]}
          />
        </Specimen>
        <Specimen title="Spinner" note="Shows that something is loading. It is announced to screen readers unless a parent already announces the busy state.">
          <SpecTable
            title="Sizes"
            nameHeader="Size"
            rows={[
              { name: "Small", code: 'size="sm"', preview: <Spinner size="sm" />, description: "Inside buttons and inline with text." },
              { name: "Medium", code: 'size="md"', preview: <Spinner />, description: "Inside a card or a section. The default." },
              { name: "Large", code: 'size="lg"', preview: <Spinner size="lg" />, description: "A whole page or panel that is loading." },
            ]}
          />
        </Specimen>
        <Specimen title="Skeleton" note="A placeholder that holds the space of content that is still loading. Match the shape of what it stands in for.">
          <SpecTable
            title="Shapes"
            nameHeader="Shape"
            rows={[
              { name: "Text", code: 'shape="text"', preview: <Skeleton width="8rem" />, description: "A line of text. Stack several with different widths for a paragraph. The default." },
              { name: "Control", code: 'shape="control"', preview: <Skeleton shape="control" width="8rem" />, description: "A button or an input." },
              { name: "Circle", code: 'shape="circle"', preview: <Skeleton shape="circle" />, description: "An avatar or an icon." },
            ]}
          />
        </Specimen>
        <Specimen title="Card" note="The surface that groups related content. The insight variant, with its grid, halo and circles, is shown under StatCard.">
          <SpecTable
            title="Padding"
            nameHeader="Padding"
            rows={[
              { name: "Large", code: 'padding="lg"', preview: <Card padding="lg">Contenido</Card>, description: "The default. Roomy cards with a title and a few lines." },
              { name: "Medium", code: 'padding="md"', preview: <Card padding="md">Contenido</Card>, description: "Tighter cards, such as items in a list." },
              { name: "None", code: 'padding="none"', preview: <Card padding="none">Contenido</Card>, description: "The content brings its own spacing, such as a Table that runs edge to edge." },
            ]}
          />
        </Specimen>
        <Specimen title="ProgressBar" isNew note="How much of something is used. It is a real progressbar, and the numbers are always shown in text next to it too, so the bar never carries the information alone.">
          <SpecTable
            title="Value"
            nameHeader="Value"
            rows={[
              { name: "Empty", code: "value={0}", preview: <div className="spec-table__narrow"><ProgressBar label="Línea de crédito utilizada" value={0} /></div>, description: "Nothing used yet. The track shows alone." },
              { name: "Partial", code: "value={50}", preview: <div className="spec-table__narrow"><ProgressBar label="Línea de crédito utilizada" value={50} /></div>, description: "Part of the total. Say the figure in text beside the bar, such as “$380,000.00 de $500,000.00”." },
              { name: "Full", code: "value={100}", preview: <div className="spec-table__narrow"><ProgressBar label="Línea de crédito utilizada" value={100} /></div>, description: "All used. Pair it with a status when it matters." },
            ]}
          />
        </Specimen>
        <Specimen title="Count" isNew note="A number that arrives by rolling, like an odometer: each digit column slides to its value, the last digit first. Screen readers get the plain value once. With reduced motion the number simply appears. The roll is documented in motion.count.*; see it in the StatCard insight cards.">
          <SpecTable
            title="Sizes"
            nameHeader="Size"
            rows={[
              { name: "Extra large", code: "amount.xl", preview: <span style={textStyle("amount.xl")}><Count value="$1,284,560.40" /></span>, description: "The headline figure of a screen. Digits are tabular, so columns of amounts line up." },
              { name: "Large", code: "amount.lg", preview: <span style={textStyle("amount.lg")}><Count value="$1,284,560.40" /></span>, description: "Key figures in cards." },
              { name: "Medium", code: "amount.md", preview: <span style={textStyle("amount.md")}><Count value="$1,284,560.40" /></span>, description: "Amounts in lists and summaries." },
              { name: "Small", code: "amount.sm", preview: <span style={textStyle("amount.sm")}><Count value="$1,284,560.40" /></span>, description: "Amounts in tables." },
            ]}
          />
        </Specimen>
        <Specimen title="AILightChip" note="The Lumen chip: the isotype in the AI light gradient and the word “Lumen”. The mark is decorative; the label is text. LumenSpark is the isotype alone, flat, for small places.">
          <SpecTable
            title="Chip"
            nameHeader="Variant"
            rows={[
              { name: "With label", code: "markOnly={false}", preview: <AILightChip />, description: "The mark and the word Lumen. The default." },
              { name: "Mark only", code: "markOnly", preview: <AILightChip markOnly />, description: "Drops the label where the surrounding text already names the AI, such as a banner." },
            ]}
          />
          <SpecTable
            title="LumenSpark"
            nameHeader="Variant"
            rows={[{ name: "Spark", code: "LumenSpark", preview: <LumenSpark />, description: "The isotype alone, flat, in the AI light green. 16 px. Decorative." }]}
          />
        </Specimen>
      </Level>

      <Level id="molecules" title="Molecules" intro="Atoms working as a unit with one responsibility.">
        <Specimen title="Switch" isNew note="A Toggle atom plus its label and state text: a labelled on/off setting. The label names the setting, the track shows the state, and the state is also read as text, so it never relies on color or position alone.">
          <SpecTable
            title="States"
            nameHeader="State"
            rows={[
              { name: "Off", code: "checked={false}", preview: <Switch label="Reducir movimiento" checked={false} onToggle={() => {}} stateText="Movimiento completo" />, description: "The track uses border.control and the thumb sits at the start." },
              { name: "On", code: "checked", preview: <Switch label="Reducir movimiento" checked onToggle={() => {}} stateText="Movimiento reducido" />, description: "The track uses the high-emphasis color and the thumb moves to the end." },
              { name: "With icon", code: "icon", preview: <Switch label="Tema" checked onToggle={() => {}} stateText="Modo oscuro" icon={<Icon icon={Moon} size="sm" />} />, description: "An icon in the thumb, such as a sun or a moon. The label stays visible: the icon is never the only label." },
              { name: "Disabled", code: "disabled", preview: <Switch label="Tema" checked={false} onToggle={() => {}} stateText="Modo claro" icon={<Icon icon={Sun} size="sm" />} disabled />, description: "Visible and inactive (opacity 0.5). Don't use it to hide a setting." },
              { name: "Hover", preview: <ForcedState state="hover"><Switch label="Reducir movimiento" checked={false} onToggle={() => {}} stateText="Movimiento completo" /></ForcedState>, description: "The row takes the hover background." },
              { name: "Focus", preview: <ForcedState state="focus"><Switch label="Reducir movimiento" checked={false} onToggle={() => {}} stateText="Movimiento completo" /></ForcedState>, description: "Space or Enter toggles it. A 2 px ring in border.focus shows on keyboard focus." },
            ]}
          />
          <SpecTable
            title="Tones"
            nameHeader="Tone"
            rows={[
              { name: "Page", code: 'tone="page"', preview: <Switch label="Tema" checked={false} onToggle={() => {}} stateText="Modo claro" icon={<Icon icon={Sun} size="sm" />} />, description: "Settings inside page content. Follows the page tokens. The default." },
              {
                name: "Nav",
                code: 'tone="nav"',
                preview: (
                  <ThemeScope theme="dark" className="spec-table__dark">
                    <Switch label="Tema" checked onToggle={() => {}} stateText="Modo oscuro" icon={<Icon icon={Moon} size="sm" />} tone="nav" />
                  </ThemeScope>
                ),
                description: "Settings inside the product sidebar. Follows the navigation tokens.",
              },
            ]}
          />
        </Specimen>
        <Specimen title="RadioField" isNew note="A Radio atom with its label: one option of a choice where only one can be picked. For an option with a figure, use RadioCard.">
          <SpecTable
            title="States"
            nameHeader="State"
            rows={[
              { name: "Off", code: "checked={false}", preview: <RadioField label="Pago único" name="cat-radio-off" checked={false} onChange={() => {}} />, description: "The label names the option. The whole line is clickable." },
              { name: "On", code: "checked", preview: <RadioField label="Pago único" name="cat-radio-on" checked onChange={() => {}} />, description: "The chosen option." },
              { name: "With description", code: "description", preview: <RadioField label="Pago programado" description="Se envía en la fecha que elijas" name="cat-radio-desc" checked={false} onChange={() => {}} />, description: "A second line in low emphasis, read as the option's description." },
              { name: "Hover", preview: <ForcedState state="hover"><RadioField label="Pago único" name="cat-radio-hover" checked={false} onChange={() => {}} /></ForcedState>, description: "The ring moves to border.hover." },
              { name: "Focus", preview: <ForcedState state="focus"><RadioField label="Pago único" name="cat-radio-focus" checked onChange={() => {}} /></ForcedState>, description: "A 2 px ring in border.focus around the radio." },
              { name: "Disabled", code: "disabled", preview: <RadioField label="Cheque" description="No disponible para este proveedor" name="cat-radio-disabled" checked={false} disabled onChange={() => {}} />, description: "Visible and inactive. The description says why." },
            ]}
          />
        </Specimen>
        <Specimen title="CheckboxField" isNew note="A Checkbox atom with its label: choices that can be on together, or one thing to accept. For a setting that takes effect at once, use Switch.">
          <SpecTable
            title="States"
            nameHeader="State"
            rows={[
              { name: "Off", code: "checked={false}", preview: <CheckboxField label="Guardar proveedor" checked={false} onChange={() => {}} />, description: "The label says what is included. The whole line is clickable." },
              { name: "On", code: "checked", preview: <CheckboxField label="Guardar proveedor" checked onChange={() => {}} />, description: "Filled with selection.base and a check." },
              { name: "Mixed", code: "indeterminate", preview: <CheckboxField label="Todas las facturas" indeterminate onChange={() => {}} />, description: "Some of the options it controls are on, not all." },
              { name: "With description", code: "description", preview: <CheckboxField label="Avisarme al pagar" description="Te enviamos el comprobante por correo" checked={false} onChange={() => {}} />, description: "A second line in low emphasis, read as the option's description." },
              { name: "Hover", preview: <ForcedState state="hover"><CheckboxField label="Guardar proveedor" checked={false} onChange={() => {}} /></ForcedState>, description: "The outline moves to border.hover." },
              { name: "Focus", preview: <ForcedState state="focus"><CheckboxField label="Guardar proveedor" checked onChange={() => {}} /></ForcedState>, description: "A 2 px ring in border.focus around the box." },
              { name: "Disabled", code: "disabled", preview: <CheckboxField label="Avisarme por SMS" description="Agrega un teléfono en tu perfil" checked={false} disabled onChange={() => {}} />, description: "Visible and inactive. The description says why." },
            ]}
          />
        </Specimen>
        <Specimen title="MultiSelect" isNew note="Several choices out of a short list, in the space of one field. The list stays open while choosing; Escape or pointing elsewhere closes it.">
          <SpecGroup title="Live" description="Open it, pick several and remove them. The hint says whether results must match any of the choices or all of them.">
            <MultiSelect
              label="Estatus"
              emptyText="Todos"
              hint="Muestra los que tengan cualquiera."
              options={[{ value: "pending", label: "Por pagar" }, { value: "overdue", label: "Vencidas" }, { value: "paid", label: "Pagadas" }]}
              value={statuses}
              onChange={setStatuses}
            />
          </SpecGroup>
          <SpecTable
            title="States"
            nameHeader="State"
            rows={[
              { name: "Nothing chosen", code: "value={[]}", preview: <MultiSelect label="Cuentas" emptyText="Todas" options={[{ value: "a", label: "Cuenta Lumen" }]} value={[]} onChange={() => {}} />, description: "The empty text says that nothing is being filtered." },
              { name: "One", preview: <MultiSelect label="Cuentas" emptyText="Todas" options={[{ value: "a", label: "Cuenta Lumen" }]} value={["a"]} onChange={() => {}} />, description: "The chosen option, by name." },
              { name: "Several", preview: <MultiSelect label="Cuentas" emptyText="Todas" options={[{ value: "a", label: "Cuenta Lumen" }, { value: "b", label: "Línea de crédito" }]} value={["a", "b"]} onChange={() => {}} />, description: "The first one and how many more. Screen readers hear every name." },
            ]}
          />
        </Specimen>
        <Specimen title="SegmentedControl" isNew note="A group of Segment atoms: a small set of mutually exclusive views. Every option is visible and the selected one is filled. Built on native radios, so arrow keys move between options.">
          <SpecGroup title="Sizes" description="Same heights as Button. Pick one size per group; don't mix sizes in one row.">
            <div className="stack">
              <SegmentedControl size="sm" legend="Opciones sm" label="Small · 32 px" value={segA} onChange={setSegA} segments={[{ value: "one", label: "Label" }, { value: "two", label: "Label" }, { value: "three", label: "Label" }]} />
              <SegmentedControl size="md" legend="Opciones md" label="Medium · 40 px (default)" value={segA} onChange={setSegA} segments={[{ value: "one", label: "Label" }, { value: "two", label: "Label" }, { value: "three", label: "Label" }]} />
              <SegmentedControl size="lg" legend="Opciones lg" label="Large · 48 px" value={segA} onChange={setSegA} segments={[{ value: "one", label: "Label" }, { value: "two", label: "Label" }, { value: "three", label: "Label" }]} />
            </div>
          </SpecGroup>
          <SpecGroup title="Tones" description="Default sits on page surfaces. Inverse sits on a dark stage, such as the flow's presentation stage.">
            <ThemeScope theme="dark" className="row row--inverse">
              <SegmentedControl tone="inverse" legend="Opciones inversas" label="Inverse" value={segA} onChange={setSegA} segments={[{ value: "one", label: "Label" }, { value: "two", label: "Label" }, { value: "three", label: "Label" }]} />
            </ThemeScope>
          </SpecGroup>
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              { name: "Hover", preview: <ForcedState state="hover" index={1}><SegmentedControl legend="Ejemplo con el cursor encima" value="one" onChange={() => {}} segments={[{ value: "one", label: "Label" }, { value: "two", label: "Label" }, { value: "three", label: "Label" }]} /></ForcedState>, description: "An unselected option takes the hover background." },
              { name: "Focus", preview: <ForcedState state="focus" index={1}><SegmentedControl legend="Ejemplo con foco" value="one" onChange={() => {}} segments={[{ value: "one", label: "Label" }, { value: "two", label: "Label" }, { value: "three", label: "Label" }]} /></ForcedState>, description: "A 2 px ring in border.focus around the option. Arrow keys move the selection." },
            ]}
          />
        </Specimen>
        <Specimen title="Tabs" note="Switches between sections of content in the same place. The selected tab is marked in text and style; a status dot is decoration, the label carries the meaning. Status is a bar-level choice (all tabs show a dot or none do), and then the bar hugs or fills.">
          <SpecTable
            wide
            title="Variants"
            nameHeader="Variant"
            rows={[
              { name: "Hug", code: 'width="hug"', preview: <Tabs width="hug" label="Ejemplo ajustado" items={[{ id: "one", label: "Label" }, { id: "two", label: "Label" }, { id: "three", label: "Label" }]} value={tabA} onChange={setTabA} />, description: "Each tab is as wide as its label. Use it when the sections have different names and lengths, such as the five levels of this catalog." },
              { name: "Fill", code: 'width="fill"', preview: <Tabs width="fill" label="Ejemplo ancho completo" items={[{ id: "one", label: "Label" }, { id: "two", label: "Label" }, { id: "three", label: "Label" }]} value={tabB} onChange={setTabB} />, description: "The tabs share the row width equally, with the label centred. Use it for two to four views of the same kind, such as the views of the tokens page." },
              { name: "With status", code: 'status="dot"', preview: <Tabs width="hug" status="dot" label="Estado de la factura" items={[{ id: "ok", label: "Correcto", tone: "success" }, { id: "doubt", label: "Dudoso", tone: "warning" }, { id: "bad", label: "Mala lectura", tone: "critical" }, { id: "none", label: "Sin lectura", tone: "neutral" }]} value={tabC} onChange={setTabC} />, description: "Every tab shows a status dot, colored by its tone: all tabs or none, never mixed. The dot is decoration. Used for the invoice cases on Scan flows." },
            ]}
          />
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              { name: "Hover", preview: <ForcedState state="hover" index={1}><Tabs width="hug" label="Ejemplo con el cursor encima" items={[{ id: "one", label: "Label" }, { id: "two", label: "Label" }, { id: "three", label: "Label" }]} value="one" onChange={() => {}} /></ForcedState>, description: "The label of an unselected tab moves to high emphasis." },
              { name: "Focus", preview: <ForcedState state="focus" index={1}><Tabs width="hug" label="Ejemplo con foco" items={[{ id: "one", label: "Label" }, { id: "two", label: "Label" }, { id: "three", label: "Label" }]} value="one" onChange={() => {}} /></ForcedState>, description: "A 2 px ring in border.focus, drawn inside the tab. Arrow keys move between tabs." },
              { name: "Selected", code: "value", preview: <Tabs width="hug" label="Ejemplo con la pestaña elegida" items={[{ id: "one", label: "Label" }, { id: "two", label: "Label" }, { id: "three", label: "Label" }]} value="one" onChange={() => {}} />, description: "The label and a 3 px line take the link color." },
            ]}
          />
        </Specimen>
        <Specimen title="ProgressMeter" isNew note="A ProgressBar with its text: the label on the left, the numbers on the right and the bar underneath. The numbers stay in text, so the bar never carries the information alone.">
          <SpecTable
            wide
            title="Examples"
            nameHeader="Example"
            rows={[
              { name: "In progress", code: "value, max", preview: <ProgressMeter label="Línea de crédito utilizada" valueText="$380,000.00 de $500,000.00" value={75} />, description: "The label names the bar and the value text is read as its value. The row is 8 px above the bar." },
              { name: "Complete", code: "value=max", preview: <ProgressMeter label="Facturas conciliadas" valueText="48 de 48" value={48} max={48} />, description: "A full bar still says it in text." },
            ]}
          />
        </Specimen>
        <Specimen title="Stepper" note="Shows where the user is in a multi-step flow. Completed steps can be revisited; on mobile it collapses to “Paso 2 de 3”.">
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              {
                name: "In progress",
                code: "completed, current, upcoming",
                preview: (
                  <Stepper
                    onStepClick={() => {}}
                    steps={[
                      { id: "upload", label: "Subir factura", state: "completed" },
                      { id: "review", label: "Revisar datos", state: "current" },
                      { id: "confirm", label: "Confirmar", state: "upcoming" },
                      { id: "done", label: "Listo", state: "upcoming" },
                    ]}
                  />
                ),
                description: "A completed step shows a check and can be revisited, the current one is filled, and upcoming ones show their number.",
              },
              {
                name: "With an error",
                code: 'state="error"',
                preview: (
                  <Stepper
                    onStepClick={() => {}}
                    steps={[
                      { id: "upload", label: "Subir factura", state: "completed" },
                      { id: "review", label: "Revisar datos", state: "error" },
                      { id: "confirm", label: "Confirmar", state: "upcoming" },
                      { id: "done", label: "Listo", state: "upcoming" },
                    ]}
                  />
                ),
                description: "The step that needs attention shows an alert icon, not only a color.",
              },
            ]}
          />
        </Specimen>
        <Specimen title="Field" note="An outlined field (Material 3) with Lux tokens: label, control, helper and message, wired together with aria-describedby. The label stays inside the box and floats up with focus or a value. CurrencyInput has its own entry.">
          <SpecTable
            wide
            title="Status"
            nameHeader="Status"
            rows={[
              { name: "Default", code: "helper", preview: <div className="spec-table__narrow"><Field label="RFC del proveedor" helper="12 caracteres para empresas.">{(p) => <Input {...p} placeholder="Ej. ABC123456XY1" />}</Field></div>, description: "Label, control and a helper that says what is expected." },
              { name: "Filled", preview: <div className="spec-table__narrow"><Field label="Proveedor" helper="Texto de ayuda">{(p) => <Input {...p} defaultValue="Transportes Cerro Alto" />}</Field></div>, description: "The label floats to the top inside edge and the value sits below it." },
              { name: "Error", code: 'status="error"', preview: <div className="spec-table__narrow"><Field label="CLABE" status="error" message="La CLABE debe tener 18 dígitos." required>{(p) => <Input {...p} status="error" defaultValue="01218000123" />}</Field></div>, description: "The message says what happened and what to do, in text and with an icon. Required fields are marked." },
              { name: "Warning", code: 'status="warning"', preview: <div className="spec-table__narrow"><Field label="Proveedor" status="warning" message="Revisa este dato" helper="Texto de ayuda">{(p) => <Input {...p} status="warning" defaultValue="Transportes Cerro Alto" />}</Field></div>, description: "Something to check. The outline and the label take the warning color, with an icon and a message." },
              { name: "Success", code: 'status="success"', preview: <div className="spec-table__narrow"><Field label="Proveedor" status="success" message="Proveedor verificado" helper="Texto de ayuda">{(p) => <Input {...p} defaultValue="Transportes Cerro Alto" />}</Field></div>, description: "The outline takes the success color and the message says what worked." },
              { name: "Disabled", code: "disabled", preview: <div className="spec-table__narrow"><Field label="Proveedor" helper="Texto de ayuda">{(p) => <Input {...p} disabled defaultValue="Transportes Cerro Alto" />}</Field></div>, description: "Visible and inactive. The outline moves to border.base and the label to fg.disabled." },
              { name: "Currency", code: "CurrencyInput", preview: <div className="spec-table__narrow"><Field label="Monto">{(p) => <CurrencyInput {...p} value={amount} onValueChange={setAmount} />}</Field></div>, description: "Formats amounts as $1,250.50 and blocks negatives." },
            ]}
          />
          <SpecTable
            wide
            title="AI light"
            nameHeader="AI light"
            rows={[
              { name: "Read", code: 'aiLight="read"', preview: <AILightField kind="read" />, description: "Lumen read the value. One beam of light runs along the outline as it arrives, then nothing. Low emphasis." },
              { name: "Suggested", code: 'aiLight="suggested"', preview: <AILightField kind="suggested" />, description: "Lumen proposes the value. A lit ring and glow stay until the user confirms or edits it. Medium emphasis." },
            ]}
          />
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              { name: "Hover", preview: <div className="spec-table__narrow"><ForcedState state="hover"><Field label="RFC del proveedor" helper="12 caracteres para empresas.">{(p) => <Input {...p} placeholder="Ej. ABC123456XY1" />}</Field></ForcedState></div>, description: "The outline moves to the hover color." },
              { name: "Focus", preview: <div className="spec-table__narrow"><ForcedState state="focus"><Field label="RFC del proveedor" helper="12 caracteres para empresas.">{(p) => <Input {...p} placeholder="Ej. ABC123456XY1" />}</Field></ForcedState></div>, description: "The outline takes the focus color and thickens to 2 px, and the label floats up." },
            ]}
          />
        </Specimen>
        <Specimen title="AIField" isNew note="A Field whose value Lumen read. It shows where the value came from and, when it doubts, why and what it suggests. Review and mismatch carry no light: the status color speaks.">
          <SpecTable
            wide
            title="Provenance"
            nameHeader="Provenance"
            rows={[
              { name: "Read", code: 'provenance="read"', preview: <div className="spec-table__narrow"><AIField label="Proveedor" provenance="read" value="Papelería Lumbre, S.A. de C.V." onChange={() => {}} /></div>, description: "Lumen read it with confidence. The marker says so and the field stays quiet." },
              { name: "Suggested", code: 'provenance="suggested"', preview: <div className="spec-table__narrow"><AIField label="Proveedor" provenance="suggested" value="Transportes Cerro Alto" onChange={() => {}} /></div>, description: "Lumen filled it from another source, such as a saved supplier. A lit ring stays until the user confirms or edits it." },
              {
                name: "Review, with a suggestion",
                code: 'provenance="review"',
                preview: (
                  <div className="spec-table__narrow">
                    <AIField
                      label="RFC del proveedor"
                      provenance={rfcProvenance}
                      value={rfc}
                      onChange={(v) => {
                        setRfc(v);
                        setRfcProvenance("edited");
                      }}
                      message={rfcProvenance === "review" ? "Leímos 8 de 12 caracteres." : undefined}
                      suggestion={
                        rfcProvenance === "review"
                          ? {
                              text: "Transportes Cerro Alto está en tus proveedores con el RFC TCA210407Q52.",
                              actionLabel: "Usar este RFC",
                              onAccept: () => {
                                setRfc("TCA210407Q52");
                                setRfcProvenance("suggested");
                              },
                            }
                          : undefined
                      }
                    />
                  </div>
                ),
                description: "Lumen doubts. It says why and offers one suggestion. Try editing the value or accepting the suggestion.",
              },
              {
                name: "Mismatch",
                code: 'provenance="mismatch"',
                preview: (
                  <div className="spec-table__narrow">
                    <AIField
                      kind="money"
                      label="Total"
                      provenance={total === 29000 ? "edited" : "mismatch"}
                      value={total}
                      onChange={setTotal}
                      message={total === 29000 ? undefined : "Subtotal más IVA da $29,000.00. Revisa el total en la factura."}
                    />
                  </div>
                ),
                description: "A check failed. The message says what does not add up. Fix the value and the state becomes Edited.",
              },
              { name: "Edited", code: 'provenance="edited"', preview: <div className="spec-table__narrow"><AIField label="Proveedor" provenance="edited" value="Transportes Cerro Alto" onChange={() => {}} /></div>, description: "The user changed what Lumen read. Lumen steps back and the field looks like any other." },
              { name: "Confirmed", code: 'provenance="confirmed"', preview: <div className="spec-table__narrow"><AIField label="Proveedor" provenance="confirmed" value="Transportes Cerro Alto" onChange={() => {}} /></div>, description: "The user checked a value Lumen flagged and kept it." },
            ]}
          />
        </Specimen>
        <Specimen title="Alert" note="A message about something on the page. Status is always in the title and an icon, never in color alone.">
          <SpecTable
            wide
            title="Status"
            nameHeader="Status"
            rows={[
              { name: "Neutral", code: 'status="neutral"', preview: <Alert status="neutral" title="Información general" />, description: "Plain information with no urgency." },
              { name: "Info", code: 'status="info"', preview: <Alert status="info" title="Algo que conviene saber" />, description: "Useful context that needs no action." },
              { name: "Success", code: 'status="success"', preview: <Alert status="success" title="La acción salió bien" />, description: "Something finished as expected." },
              { name: "Warning", code: 'status="warning"', preview: <Alert status="warning" title="Requiere tu atención" />, description: "Something needs a decision soon." },
              { name: "Critical", code: 'status="critical"', preview: <Alert status="critical" title="Algo falló" />, description: "An error. Say what happened and what to do." },
              { name: "Advice", code: 'status="advice"', preview: <Alert status="advice" title="Una sugerencia" />, description: "A recommendation the user can ignore." },
            ]}
          />
          <SpecTable
            wide
            title="Actions"
            nameHeader="Action"
            rows={[
              { name: "With action", code: "action", preview: <Alert status="warning" title="Tienes 1 pago por aprobar" action={<a href="#molecules">Revisar pago</a>}>El pago a Papelería Lumbre vence el 08 nov 2026.</Alert>, description: "A plain link-style action by default; pass a Button for more weight." },
              { name: "Dismissible", code: "onDismiss", preview: <Alert status="critical" title="No pudimos leer la factura" onDismiss={() => {}}>Sube una foto más nítida o el XML.</Alert>, description: "A close button. Pass live when the alert appears after an action, so it is announced." },
            ]}
          />
        </Specimen>
        <Specimen title="Toast" note="A short confirmation that appears and goes away on its own. It is announced politely and can carry one action, such as Deshacer.">
          <SpecTable
            title="Status"
            nameHeader="Status"
            rows={[
              { name: "Neutral", code: 'status="neutral"', preview: <Button variant="secondary" size="sm" onClick={() => toast({ message: "Cambios guardados." })}>Mostrar</Button>, description: "A plain confirmation." },
              { name: "Success", code: 'status="success"', preview: <Button variant="secondary" size="sm" onClick={() => toast({ message: "Pago programado.", status: "success" })}>Mostrar</Button>, description: "An action finished." },
              { name: "Warning", code: 'status="warning"', preview: <Button variant="secondary" size="sm" onClick={() => toast({ message: "Este pago vence hoy.", status: "warning" })}>Mostrar</Button>, description: "Something to watch." },
              { name: "Critical", code: 'status="critical"', preview: <Button variant="secondary" size="sm" onClick={() => toast({ message: "No pudimos enviar el pago. Inténtalo de nuevo.", status: "critical" })}>Mostrar</Button>, description: "Something failed. Say what to do." },
              { name: "With action", code: "action", preview: <Button variant="secondary" size="sm" onClick={() => toast({ message: "Pago programado.", status: "success", action: { label: "Deshacer", onClick: () => {} } })}>Mostrar</Button>, description: "One action, such as undoing what just happened." },
            ]}
          />
        </Specimen>
        <Specimen title="Accordion" isNew note="Sections that open and close one by one, for long information that most people skip. Several can be open at once.">
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              { name: "Closed and open", code: "items", preview: <div className="spec-table__narrow"><Accordion items={[{ id: "a", title: "Datos fiscales", content: "RFC TCA210405XX0. Régimen general." }, { id: "b", title: "Cuentas bancarias", content: "Cuenta Lumen •• 4417." }]} /></div>, description: "A plus opens a section and becomes a minus. A hairline separates sections." },
              { name: "Focus", preview: <div className="spec-table__narrow"><ForcedState state="focus" target=".accordion__summary"><Accordion items={[{ id: "a", title: "Datos fiscales", content: "RFC TCA210405XX0." }]} /></ForcedState></div>, description: "A 2 px ring around the title. Enter and Space open it." },
            ]}
          />
        </Specimen>
        <Specimen title="Dialog" isNew note="A window over the page for something that is looked at and closed. Escape, the close button and a click outside close it, and focus goes back to what opened it. For a record's detail or a form, Lux uses a side sheet.">
          <SpecTable
            title="Open"
            nameHeader="Part"
            rows={[
              { name: "Dialog", code: "open", preview: <DialogDemo />, description: "A title, a close button and a body that scrolls. It takes the whole screen on a phone." },
              { name: "Wide", code: 'size="lg"', preview: <DialogDemo size="lg" />, description: "Room for two columns. The same on a phone." },
            ]}
          />
        </Specimen>
        <Specimen title="RadioCard" isNew note="One option that needs more than a label, as a card. Use it inside a RadioCardGroup, which names the choice.">
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              { name: "Off", code: "checked={false}", preview: <RadioCard name="cat-card-off" value="a" title="Cuenta Lumen •• 4417" description="Disponible hoy" aside={formatMoney(485320.18)} checked={false} onChange={() => {}} />, description: "A radio, a title, a line of context and a figure." },
              { name: "On", code: "checked", preview: <RadioCard name="cat-card-on" value="a" title="Cuenta Lumen •• 4417" description="Disponible hoy" aside={formatMoney(485320.18)} checked onChange={() => {}} />, description: "A 2 px ring in selection.base and the selected background." },
              { name: "Disabled", code: "disabled", preview: <RadioCard name="cat-card-disabled" value="a" title="Cheque" description="No disponible para este proveedor" checked={false} disabled onChange={() => {}} />, description: "Visible and inactive. The description says why." },
            ]}
          />
        </Specimen>
        <Specimen title="RadioCardGroup" note="A choice between a few options that need a title, a description and a figure. Built on native radios, so arrow keys move between cards.">
          <SpecTable
            wide
            title="Content"
            nameHeader="Content"
            rows={[
              {
                name: "Title, description and figure",
                preview: (
                  <RadioCardGroup
                    legend="Paga desde"
                    value={source}
                    onChange={setSource}
                    options={[
                      { value: "src_01", title: "Cuenta Lumen •• 4417", description: "Disponible hoy", aside: formatMoney(485320.18) },
                      { value: "src_02", title: "Línea de crédito Lumen", description: "Se suma a tu estado de cuenta", aside: formatMoney(120000) },
                    ]}
                  />
                ),
                description: "Each option has a title, a line of context and a figure at the end. The selected card is marked with a ring and a filled radio.",
              },
            ]}
          />
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              {
                name: "Selected",
                code: "checked",
                preview: (
                  <RadioCardGroup legend="Ejemplo con una opción elegida" value="src_01" onChange={() => {}} options={[
                    { value: "src_01", title: "Cuenta Lumen •• 4417", description: "Disponible hoy", aside: formatMoney(485320.18) },
                    { value: "src_02", title: "Línea de crédito Lumen", description: "Se suma a tu estado de cuenta", aside: formatMoney(120000) },
                  ]} />
                ),
                description: "A 2 px ring in selection.base, a filled radio and the selected background.",
              },
              {
                name: "Hover",
                preview: (
                  <ForcedState state="hover" index={1}>
                    <RadioCardGroup legend="Ejemplo con el cursor encima" value="src_01" onChange={() => {}} options={[
                  { value: "src_01", title: "Cuenta Lumen •• 4417", description: "Disponible hoy", aside: formatMoney(485320.18) },
                  { value: "src_02", title: "Línea de crédito Lumen", description: "Se suma a tu estado de cuenta", aside: formatMoney(120000) },
                ]} />
                  </ForcedState>
                ),
                description: "The border of an unselected card moves to border.hover.",
              },
              {
                name: "Focus",
                preview: (
                  <ForcedState state="focus" index={1}>
                    <RadioCardGroup legend="Ejemplo con foco" value="src_01" onChange={() => {}} options={[
                  { value: "src_01", title: "Cuenta Lumen •• 4417", description: "Disponible hoy", aside: formatMoney(485320.18) },
                  { value: "src_02", title: "Línea de crédito Lumen", description: "Se suma a tu estado de cuenta", aside: formatMoney(120000) },
                ]} />
                  </ForcedState>
                ),
                description: "A 2 px ring in border.focus around the card. Arrow keys move between cards.",
              },
              {
                name: "Disabled",
                code: "disabled",
                preview: (
                  <RadioCardGroup legend="Ejemplo con una opción deshabilitada" value="src_01" onChange={() => {}} options={[
                    { value: "src_01", title: "Cuenta Lumen •• 4417", description: "Disponible hoy", aside: formatMoney(485320.18) },
                    { value: "src_02", title: "Cheque", description: "No disponible para este proveedor", disabled: true },
                  ]} />
                ),
                description: "Visible and inactive. Say why in nearby text.",
              },
            ]}
          />
        </Specimen>
        <Specimen title="FileItem" note="A file in a list, with its size and state. A problem is always said in text, with what to do.">
          <SpecTable
            wide
            title="Status"
            nameHeader="Status"
            rows={[
              { name: "Uploading", code: 'status="uploading"', preview: <ul className="plain"><FileItem name="factura-octubre.pdf" status="uploading" /></ul>, description: "A spinner while the file goes up." },
              { name: "Success", code: 'status="success"', preview: <ul className="plain"><FileItem name="factura-A4821.xml" size={24576} status="success" onRemove={() => {}} /></ul>, description: "The file is ready. It can be removed." },
              { name: "Warning", code: 'status="warning"', preview: <ul className="plain"><FileItem name="factura-vieja.pdf" size={52000} status="warning" message="Esta factura ya se pagó el 02 nov 2026." onRemove={() => {}} /></ul>, description: "The file works but something needs a look. The message says what." },
              { name: "Invalid", code: 'status="invalid"', preview: <ul className="plain"><FileItem name="escaneo-flete.pdf" status="invalid" message="Este archivo pesa más de 10 MB." onRemove={() => {}} /></ul>, description: "The file can't be used. The message says why and what to do." },
            ]}
          />
        </Specimen>
        <Specimen title="StatCard" note="A key number with its label and context, on the insight card. It can carry a Tag, a ProgressBar and actions. The numbers are always text; the decoration is hidden from assistive technology.">
          <SpecTable
            wide
            title="Look"
            nameHeader="Look"
            rows={[
              {
                name: "Insight",
                code: "insight",
                preview: (
                  <ThemeScope theme="dark" className="grid-3 insight-demo">
                    <StatCard
                      label="Saldo disponible"
                      value={formatMoney(485320.18)}
                      meta="Cuenta Lumen •• 4417"
                      insight={{ focus: "top-right" }}
                      actions={
                        <Button variant="secondary" size="sm" iconStart={Wallet}>
                          Agregar fondos
                        </Button>
                      }
                    />
                    <StatCard
                      label="Gasto de noviembre"
                      value={formatMoney(1284560.4)}
                      meta="Comparado con octubre"
                      aside={
                        <Tag status="critical" variant="glass">
                          +12% vs. octubre
                        </Tag>
                      }
                      insight={{ focus: "bottom-right" }}
                    />
                    <StatCard
                      label="Línea de crédito utilizada"
                      value={formatMoney(380000)}
                      valueSuffix={`de ${formatMoney(500000)}`}
                      footer={<ProgressBar label="Línea de crédito utilizada" value={380000} max={500000} valueText="$380,000.00 de $500,000.00" />}
                      insight={{ focus: "bottom-left" }}
                    />
                  </ThemeScope>
                ),
                description: "The grid, halo and three circles of the insight card, on a dark theme scope as in Home. Circles snap to the grid and are decoration only.",
              },
            ]}
          />
        </Specimen>
        <Specimen title="SummaryList" note="Label and value pairs, one per row, with a hairline between rows. The emphasized row uses the amount text style, for the total.">
          <SpecTable
            wide
            title="Rows"
            nameHeader="Row"
            rows={[
              { name: "Row", code: "emphasis={false}", preview: <div className="spec-table__narrow"><SummaryList items={[{ label: "Subtotal", value: formatMoney(15807.24) }]} /></div>, description: "A label in medium emphasis and a value in label.md, aligned to the end." },
              { name: "Emphasized", code: "emphasis", preview: <div className="spec-table__narrow"><SummaryList items={[{ label: "Total", value: formatMoney(18336.4), emphasis: true }]} /></div>, description: "The value takes the amount style. Use it once, for the total." },
            ]}
          />
          <SpecTable
            wide
            title="Composed"
            nameHeader="Example"
            rows={[
              {
                name: "Summary list",
                preview: <div className="spec-table__narrow"><SummaryList items={[{ label: "Proveedor", value: "Transportes Cerro Alto" }, { label: "Vence", value: "05 nov 2026" }, { label: "Subtotal", value: formatMoney(15807.24) }, { label: "Total", value: formatMoney(18336.4), emphasis: true }]} /></div>,
                description: "Four rows, the last one emphasized and without a divider.",
              },
            ]}
          />
        </Specimen>
        <Specimen title="SummaryRow" isNew note="One label and value pair of a SummaryList. It renders a term and its description, so it sits inside a description list.">
          <SpecTable
            wide
            title="Variants"
            nameHeader="Row"
            rows={[
              { name: "Row", code: "emphasis={false}", preview: <dl className="summary-list spec-table__narrow"><SummaryRow label="Vence" value="05 nov 2026" /></dl>, description: "Label in medium emphasis, value in label.md." },
              { name: "Emphasized", code: "emphasis", preview: <dl className="summary-list spec-table__narrow"><SummaryRow label="Total" value={formatMoney(18336.4)} emphasis /></dl>, description: "The value takes the amount style. Use it once, for the total." },
            ]}
          />
        </Specimen>
        <Specimen title="NavItem" isNew note="One destination of the side navigation. It uses the navigation colors, so it only goes on that surface.">
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              { name: "Default", preview: <div className="nav-item-demo"><NavItem label="Tarjetas" icon={CreditCard} href="#molecules" /></div>, description: "An icon and the name of the destination." },
              { name: "Current", code: "active", preview: <div className="nav-item-demo"><NavItem label="Inicio" icon={Home} href="#molecules" active /></div>, description: "Active background, colored icon and a bar at the start." },
              { name: "Hover", preview: <div className="nav-item-demo"><ForcedState state="hover"><NavItem label="Tarjetas" icon={CreditCard} href="#molecules" /></ForcedState></div>, description: "The navigation hover background." },
              { name: "Focus", preview: <div className="nav-item-demo"><ForcedState state="focus"><NavItem label="Tarjetas" icon={CreditCard} href="#molecules" /></ForcedState></div>, description: "A 2 px ring inside the item. It is a link in the tab order." },
              { name: "Collapsed", code: "collapsed", preview: <div className="nav-item-demo"><NavItem label="Tarjetas" icon={CreditCard} href="#molecules" collapsed /></div>, description: "The icon alone, for a collapsed navigation. The name stays for screen readers." },
            ]}
          />
        </Specimen>
        <Specimen title="PageHeader" note="The title of a page, with an optional description and actions at the end. The actions wrap under the text on narrow screens.">
          <SpecTable
            wide
            title="Content"
            nameHeader="Content"
            rows={[
              {
                name: "Title, description and actions",
                preview: (
                  <PageHeader
                    headingLevel={5}
                    title="Pagar factura"
                    description="Revisa los datos que leyó Lumen y confirma el pago."
                    actions={
                      <>
                        <Button variant="secondary">Guardar borrador</Button>
                        <Button>Pagar factura</Button>
                      </>
                    }
                  />
                ),
                description: "The title uses heading.lg. The description is body.lg in medium emphasis. One primary action at most, last on the right.",
              },
            ]}
          />
        </Specimen>
        <Specimen title="SectionCard" note="A titled Card: a header with an optional action, then a body. padded gives the body its own padding; flush lets tables and lists run edge to edge.">
          <SpecTable
            wide
            title="Body"
            nameHeader="Body"
            rows={[
              {
                name: "Padded",
                code: 'body="padded"',
                preview: (
                  <div className="spec-table__narrow">
                    <SectionCard title="Datos de la factura" action={<Button variant="ghost" size="sm">Editar</Button>}>
                      <SummaryList items={[{ label: "Proveedor", value: "Transportes Cerro Alto" }, { label: "Vence", value: "05 nov 2026" }, { label: "Subtotal", value: formatMoney(15807.24) }, { label: "Total", value: formatMoney(18336.4), emphasis: true }]} />
                    </SectionCard>
                  </div>
                ),
                description: "The body has its own padding (space.6 on the sides). The default.",
              },
              {
                name: "Flush",
                code: 'body="flush"',
                preview: (
                  <div className="spec-table__narrow">
                    <SectionCard title="Datos de la factura" body="flush" action={<Button variant="ghost" size="sm">Editar</Button>}>
                      <SummaryList items={[{ label: "Proveedor", value: "Transportes Cerro Alto" }, { label: "Vence", value: "05 nov 2026" }, { label: "Subtotal", value: formatMoney(15807.24) }, { label: "Total", value: formatMoney(18336.4), emphasis: true }]} />
                    </SectionCard>
                  </div>
                ),
                description: "The body has no side padding, so a Table or a list runs edge to edge.",
              },
              {
                name: "Link action",
                code: "action={<ButtonLink>}",
                preview: (
                  <div className="spec-table__narrow">
                    <SectionCard title="Pendientes" action={<ButtonLink href="#/components">Ver todos</ButtonLink>}>
                      <SummaryList items={[{ label: "Por aprobar", value: "4" }]} />
                    </SectionCard>
                  </div>
                ),
                description: "A ghost ButtonLink, medium. Its label lines up with the content edge.",
              },
              {
                name: "Figures",
                code: "figures={[…]}",
                preview: (
                  <div className="spec-table__narrow">
                    <SectionCard title="Gasto por mes" figures={[{ label: "Total 12 meses", value: formatMoney(16904560.4) }, { label: "Promedio mensual", value: formatMoney(1408713.37) }, { label: "Mes más alto · jun", value: formatMoney(1856000) }]}>
                      <SummaryList items={[{ label: "Noviembre 2026", value: formatMoney(1284560.4) }]} />
                    </SectionCard>
                  </div>
                ),
                description: "Key figures above the content. They sit in a row and wrap as the card narrows.",
              },
            ]}
          />
        </Specimen>
      </Level>

      <Level id="organisms" title="Organisms" intro="Sections of a screen, shown in context.">
        <Specimen title="Banner" note="A message that spans a section, with a title, a line of context and actions.">
          <SpecTable
            wide
            title="Variants"
            nameHeader="Variant"
            rows={[
              { name: "Info", preview: <Banner title="Nuevo: tarjetas para viajes" description="Límites por viaje y reportes en un clic." actions={<Button variant="secondary">Conocer más</Button>} />, description: "The default. Announces something new or useful, with one medium-emphasis action." },
              { name: "AI light", code: 'variant="aiLight"', noPreview: "See the AI light tab", description: "Lumen has something to say. The light sweeps the edge once when it arrives." },
            ]}
          />
        </Specimen>
        <Specimen title="BarChart" isNew note="Bars drawn in CSS, no chart library. It is responsive and explorable: Tab to the chart, then use the arrow keys to move between months, and each month is announced.">
          <SpecTable
            wide
            title="Variants"
            nameHeader="Variant"
            rows={[
              {
                name: "Explorable",
                code: "dashed tooltip explore",
                preview: (
                  <BarChart
                    title="Gasto por mes, últimos 12 meses (explorable)"
                    data={spendMonths}
                    activeIndex={spendMonths.length - 1}
                    format={(v) => `$${(v / 1e6).toFixed(1)}M`}
                    dashed
                    tooltip
                    explore
                    max={2000000}
                    ticks={["$0", "$500K", "$1M", "$1.5M", "$2M"]}
                    size="md"
                  />
                ),
                description: "Bars fade downward under solid cap lines (3:1 contrast), with dashed guides every 25% and a tooltip on the active month.",
              },
            ]}
          />
        </Specimen>
        <Specimen title="FileUpload" note="A drop zone and a button to choose a file. It checks type and size, and says what went wrong in text. The hidden file input takes the keyboard focus.">
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              { name: "Empty", preview: <FileUpload accept={["pdf", "xml", "jpg", "png"]} maxBytes={10 * 1024 * 1024} hint="PDF, XML o imagen. Máximo 10 MB." onSelect={() => {}} onReject={() => {}} />, description: "Drag a file in or choose one. The hint says which types and what size." },
              {
                name: "With a file",
                preview: (
                  <FileUpload accept={["pdf", "xml", "jpg", "png"]} maxBytes={10 * 1024 * 1024} hint="PDF, XML o imagen. Máximo 10 MB." onSelect={() => {}} onReject={() => {}}>
                    <FileItem name="factura-cerro-alto.pdf" size={248 * 1024} status="success" onRemove={() => {}} />
                    <FileItem name="factura-cerro-alto.pdf" status="invalid" message="El archivo pesa más de 10 MB" onRemove={() => {}} />
                  </FileUpload>
                ),
                description: "Accepted files are listed under the zone, each with its own state and a remove button.",
              },
              { name: "Hover", preview: <ForcedState state="hover" target=".file-upload__dropzone"><FileUpload accept={["pdf", "xml", "jpg", "png"]} maxBytes={10 * 1024 * 1024} hint="PDF, XML o imagen. Máximo 10 MB." onSelect={() => {}} onReject={() => {}} /></ForcedState>, description: "The dashed border moves to border.hover." },
              { name: "Focus", preview: <ForcedState state="focus"><FileUpload accept={["pdf", "xml", "jpg", "png"]} maxBytes={10 * 1024 * 1024} hint="PDF, XML o imagen. Máximo 10 MB." onSelect={() => {}} onReject={() => {}} /></ForcedState>, description: "A 2 px ring in border.focus around the drop zone. Enter or Space opens the file picker." },
              { name: "Drag over", code: "dragOver", preview: <ForcedClass selector=".file-upload__dropzone" className="file-upload__dropzone--over"><FileUpload accept={["pdf", "xml", "jpg", "png"]} maxBytes={10 * 1024 * 1024} hint="PDF, XML o imagen. Máximo 10 MB." onSelect={() => {}} onReject={() => {}} /></ForcedClass>, description: "The border turns solid in border.focus and the zone takes the selected background." },
              { name: "Disabled", code: "disabled", preview: <FileUpload disabled accept={["pdf", "xml", "jpg", "png"]} maxBytes={10 * 1024 * 1024} hint="PDF, XML o imagen. Máximo 10 MB." onSelect={() => {}} onReject={() => {}} />, description: "Visible and inactive." },
            ]}
          />
        </Specimen>
        <Specimen title="ReadingProgress" isNew note="What Lumen is doing while it reads a document: the step it is on, how much it found and how long it may take. Progress is announced with aria-live. A halo orbits the card while it reads.">
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              {
                name: "Reading",
                preview: (
                  <ReadingProgress
                    title="Lumen está leyendo tu factura"
                    hint="Esto toma unos segundos. Puedes seguir en otra pestaña."
                    percent={62}
                    found="Encontré 11 datos de 12 hasta ahora."
                    steps={[
                      { id: "uploading", label: "Subiendo archivo", state: "done" },
                      { id: "reading_document", label: "Leyendo el documento", state: "active" },
                      { id: "validating_data", label: "Validando datos", state: "pending" },
                      { id: "ready", label: "Listo", state: "pending" },
                    ]}
                  />
                ),
                description: "Reading a document, at the extraction step. Done steps show a check, the active one a spinner and pending ones stay quiet.",
              },
              {
                name: "Failed",
                preview: (
                  <ReadingProgress
                    title="No pudimos terminar la lectura"
                    hint="Revisa que el archivo no esté dañado e inténtalo de nuevo."
                    percent={40}
                    steps={[
                      { id: "uploading", label: "Subiendo archivo", state: "done" },
                      { id: "reading_document", label: "Leyendo el documento", state: "error" },
                      { id: "validating_data", label: "Validando datos", state: "pending" },
                      { id: "ready", label: "Listo", state: "pending" },
                    ]}
                  />
                ),
                description: "The halo and the gradient give way to the critical color. The failed step shows an alert icon and the title says it stopped.",
              },
            ]}
          />
        </Specimen>
        <Specimen title="ValidationSummary" isNew note="The review’s table of contents: what Lumen read well, what needs a look and what does not add up. Each row takes the user to its field.">
          <SpecTable
            wide
            title="Severity"
            nameHeader="Severity"
            rows={[
              {
                name: "Review and mismatch",
                code: 'severity="review" | "mismatch"',
                preview: (
                  <ValidationSummary
                    confidentCount={9}
                    onSelect={() => {}}
                    items={[
                      { key: "supplier_rfc", label: "RFC del proveedor", detail: "Leímos 8 de 12 caracteres.", severity: "review" },
                      { key: "total", label: "Total", detail: "Subtotal más IVA no da el total leído.", severity: "mismatch" },
                    ]}
                  />
                ),
                description: "Nine values read well, one to review and one mismatch. A mismatch comes first because it blocks the payment.",
              },
            ]}
          />
        </Specimen>
        <Specimen title="FileViewer" note="Shows the original document beside what was read from it. While Lumen reads, a scan passes over the page.">
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              {
                name: "Reading",
                code: "reading",
                preview: (
                  <FileViewer
                    src="/invoices/invoice-c-agencia-brujula.pdf"
                    kind="pdf"
                    fileName="invoice-c-agencia-brujula.pdf"
                    reading
                    header={
                      <>
                        <span>
                          Proveedor: <strong>Agencia Brújula Creativa</strong>
                        </span>
                        <Tag status="aiLight">Leyendo</Tag>
                      </>
                    }
                  />
                ),
                description: "The light scans the document while Lumen reads. The header says it in text too.",
              },
            ]}
          />
        </Specimen>
        <Specimen title="Table" note="Rows and columns for comparing records. It has a caption, real headers, and amounts aligned to the end with tabular figures. A table body is one Tab stop: Up and Down move between records, Home and End jump, and the focus ring wraps the whole row.">
          <SpecTable
            wide
            title="Content"
            nameHeader="Content"
            rows={[
              {
                name: "Text, status and amounts",
                preview: <Card padding="none"><InvoiceTable rows={invoiceRows} /></Card>,
                description: "Text columns on the left, a status Tag in the middle and amounts aligned to the end.",
              },
            ]}
          />
          <SpecTable
            wide
            title="Row states"
            nameHeader="State"
            rows={[
              { name: "Default", preview: <Card padding="none"><InvoiceTable rows={invoiceRows.slice(0, 1)} /></Card>, description: "At rest." },
              { name: "Hover", preview: <ForcedState state="hover" target="tbody tr"><Card padding="none"><InvoiceTable rows={invoiceRows.slice(0, 1)} /></Card></ForcedState>, description: "The row takes the hover background." },
              { name: "Focus", preview: <ForcedState state="focus" target="tbody tr"><Card padding="none"><InvoiceTable rows={invoiceRows.slice(0, 1)} /></Card></ForcedState>, description: "A 2 px ring in border.focus inside the row." },
            ]}
          />
        </Specimen>
        <Specimen title="TaskList" isNew note="A short list of what needs the user: a linked title, a detail with tabular figures and a status Tag (glass-light on the surface). The status always has text; color only reinforces it.">
          <SpecTable
            wide
            title="Content"
            nameHeader="Content"
            rows={[
              {
                name: "Title, detail and status",
                preview: <div className="spec-table__narrow"><TaskList tasks={tasks} /></div>,
                description: "Three tasks with a hairline between them. The first has no top padding.",
              },
            ]}
          />
        </Specimen>
        <Specimen title="SideNav and TopBar" isNew note="The product’s navigation: a side bar with the company and its sections, and a top bar with search, notifications and the user. The side bar takes the nav.* colors, which follow the theme; the logo file is used untouched and code swaps to the white file on dark. Each section is a NavItem: mark the one that matches the screen as active.">
          <SpecTable
            wide
            title="Shell"
            nameHeader="Part"
            rows={[
              {
                name: "Side bar",
                code: "closed",
                preview: <div className="nav-states"><SideNav company="Transportes del Norte" companyMeta="Plan Empresas" items={navItems} footerItem={settingsItem} /></div>,
                description: "The current section is marked in text and style (an accent bar and a colored icon), not by color alone. Settings sits at the bottom.",
              },
              {
                name: "Side bar, Settings open",
                code: "open",
                preview: <div className="nav-states"><OpenSettings><SideNav company="Transportes del Norte" companyMeta="Plan Empresas" items={navItems} footerItem={settingsItem} motionSwitch /></OpenSettings></div>,
                description: "Settings opens Account links and the Accessibility switches: Theme and Reduce motion.",
              },
              {
                name: "Compact bar",
                code: 'breakpoint="mobile"',
                preview: <div className="nav-compact"><SideNav breakpoint="mobile" company="Transportes del Norte" companyMeta="Plan Empresas" items={navItems} footerItem={settingsItem} /></div>,
                description: "At 720 px and below the navigation is a bar with the logo and a menu button.",
              },
              {
                name: "Compact, menu open",
                code: "open",
                preview: <div className="nav-compact nav-compact--open"><OpenMenu><SideNav breakpoint="mobile" company="Transportes del Norte" companyMeta="Plan Empresas" items={navItems} footerItem={settingsItem} /></OpenMenu></div>,
                description: "The menu opens over the content. It closes on Escape, on following a link and when focus leaves it.",
              },
              {
                name: "Top bar",
                code: "notifications",
                preview: <div className="shell-demo__main"><TopBar userInitials="LG" userName="Laura García" hasNotifications /></div>,
                description: "The top bar holds search, notifications and the user. A red dot means there are new notifications and is also said in the button name.",
              },
            ]}
          />
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              {
                name: "Hover",
                preview: (
                  <div className="nav-states">
                    <ForcedState state="hover" index={2}>
                      <SideNav company="Nova Retail" companyMeta="México · MXN" items={[
                      { label: "Inicio", icon: Home, href: "#molecules", active: true },
                      { label: "Tarjetas", icon: CreditCard, href: "#molecules" },
                      { label: "Gastos", icon: Receipt, href: "#molecules" },
                    ]} />
                    </ForcedState>
                  </div>
                ),
                description: "An item takes the navigation hover background.",
              },
              {
                name: "Focus",
                preview: (
                  <div className="nav-states">
                    <ForcedState state="focus" index={2}>
                      <SideNav company="Nova Retail" companyMeta="México · MXN" items={[
                      { label: "Inicio", icon: Home, href: "#molecules", active: true },
                      { label: "Tarjetas", icon: CreditCard, href: "#molecules" },
                      { label: "Gastos", icon: Receipt, href: "#molecules" },
                    ]} />
                    </ForcedState>
                  </div>
                ),
                description: "A 2 px ring inside the item, in the navigation foreground. Each item is a link in the tab order.",
              },
            ]}
          />
        </Specimen>
      </Level>

      <Level
        id="ai-light"
        title="AI light"
        intro="The sparkle says Lumen did it; the light says what it's doing. The light is a gradient from amber.300 (a saturated yellow) through spring green and sky blue to Lumen blue: sky blue bridges green and blue so they never turn muddy. Every piece works on light and dark surfaces: each is shown in both."
      >
        <Specimen title="gradient.aiLight" note="Full gradient for fills (progress, the story timeline); aiLightMark is its light half, behind the navy sparkle.">
          <SpecTable
            wide
            title="Gradients"
            nameHeader="Token"
            rows={[
              { name: "gradient.aiLight", code: "fill", preview: <div className="accent-swatch accent-swatch--fill" />, description: "The full gradient, for fills: progress bars and the story timeline." },
              { name: "gradient.aiLightMark", code: "mark", preview: <div className="accent-swatch accent-swatch--mark" />, description: "Its light half, behind the navy sparkle." },
            ]}
          />
        </Specimen>
        <Specimen title="Halo" isNew note="Lumen as light: the brand gradient drawn as a ring around what the AI made. Rest: Lumen touched this. Sweep: Lumen just finished (replays on click). Orbit: a loop, wherever it's used.">
          <SpecTable
            wide
            title="Modes"
            nameHeader="Mode"
            rows={[
              { name: "Rest", code: 'mode="rest"', preview: <Duo>{() => <HaloDemo mode="rest" />}</Duo>, description: "A quiet ring. Lumen touched this." },
              { name: "Sweep", code: 'mode="sweep"', preview: <Duo>{() => <HaloDemo mode="sweep" glow />}</Duo>, description: "One pass of light along the edge: Lumen just finished something. Replays when the cue changes; here, on click." },
              { name: "Orbit", code: 'mode="orbit"', preview: <Duo>{() => <HaloDemo mode="orbit" glow />}</Duo>, description: "The light travels the edge in an endless loop: Lumen is working, or it is the object's own AI light signature." },
            ]}
          />
          <SpecTable
            wide
            title="Shapes"
            nameHeader="Shape"
            rows={[
              { name: "Card", code: 'shape="card"', preview: <Duo>{() => <HaloDemo shape="card" />}</Duo>, description: "Follows radius.card. Cards and panels. The default." },
              { name: "Control", code: 'shape="control"', preview: <Duo>{() => <HaloDemo shape="control" />}</Duo>, description: "Follows radius.control. Fields and inputs." },
              { name: "Pill", code: 'shape="pill"', preview: <Duo>{() => <HaloDemo shape="pill" />}</Duo>, description: "Follows radius.pill. Buttons and round dials." },
            ]}
          />
          <SpecTable
            wide
            title="Glow"
            nameHeader="Glow"
            rows={[
              { name: "Off", preview: <Duo>{() => <HaloDemo />}</Duo>, description: "Only the ring." },
              { name: "On", code: "glow", preview: <Duo>{() => <HaloDemo glow />}</Duo>, description: "Soft colored light around the edge (shadow.halo)." },
            ]}
          />
        </Specimen>
        <Specimen title="Banner · AI light" note="The light sweeps the edge once when it arrives.">
          <SpecTable
            wide
            title="Modes"
            nameHeader="Mode"
            rows={[
              { name: "Light and dark", preview: (
                <Duo>{(tone) => <BannerSpecimen tone={tone} />}</Duo>
              ), description: "The light sweeps the edge once when it arrives. Use the Repetir button to play it again." },
            ]}
          />
        </Specimen>
        <Specimen title="AILightCard" isNew note="Lumen's insight card: sparkle chip, a title and a short paragraph per insight, dots and a pause button and a cut-out corner action.">
          <SpecTable
            wide
            title="Modes"
            nameHeader="Mode"
            rows={[
              { name: "Light and dark", preview: (
                <Duo>
            {() => (
              <AILightCard
                insights={[
                  { title: "Lumen clasificó 128 gastos esta semana", description: "Revisa las 6 sugerencias que necesitan tu confirmación." },
                  { title: "El cierre de octubre está en curso", description: "Llevas 12 de 14 tareas listas." },
                ]}
              />
            )}
          </Duo>
              ), description: "Sparkle chip, a title and a short paragraph per insight, dots and a pause button, and a cut-out corner action." },
            ]}
          />
        </Specimen>
        <Specimen title="ReadingRing" isNew note="Compact reading progress on the AI light surface: the percent in the center, a gradient arc around it, a label and a status line (aria-live). Its light orbits in a loop.">
          <SpecTable
            wide
            title="Modes"
            nameHeader="Mode"
            rows={[
              { name: "Light and dark", preview: (
                <Duo>{(tone) => <ReadingSpecimen tone={tone} />}</Duo>
              ), description: "Compact reading progress. Its light orbits in a loop." },
              { name: "Reading", code: "done={false}", preview: <Duo>{() => <ReadingRing percent={62} label="Leyendo factura" status="Validando datos" />}</Duo>, description: "The arc fills as Lumen reads. The status line says which step it is on." },
              { name: "Done", code: "done", preview: <Duo>{() => <ReadingRing percent={100} done label="Factura leída" status="Listo para revisar" />}</Duo>, description: "The ring is complete and the status says it is ready to review." },
            ]}
          />
        </Specimen>
        <Specimen title="StoryTimeline" isNew note="The beats of a story, one bar each. User beats fill with primary and AI light beats with the AI light gradient: done is full, active is in progress, upcoming is empty. Meant for the AI light surface, as in the presentation of the flow.">
          <SpecTable
            wide
            title="Beats"
            nameHeader="Active beat"
            rows={[
              { name: "First beat", code: "Active=1", preview: <ThemeScope theme="dark" className="spec-table__dark"><StoryTimeline label="Historia de la factura, primer paso" beats={storyBeats(1)} /></ThemeScope>, description: "The user uploads. The next beats are upcoming and a little dimmer." },
              { name: "Second beat", code: "Active=2", preview: <ThemeScope theme="dark" className="spec-table__dark"><StoryTimeline label="Historia de la factura, segundo paso" beats={storyBeats(2)} /></ThemeScope>, description: "Lumen reads. The bar fills with the AI light gradient." },
              { name: "Third beat", code: "Active=3", preview: <ThemeScope theme="dark" className="spec-table__dark"><StoryTimeline label="Historia de la factura, tercer paso" beats={storyBeats(3)} /></ThemeScope>, description: "The user confirms. The first two are done." },
            ]}
          />
        </Specimen>
        <Specimen title="Suggested value" note="Only the field states that carry the light. A value Lumen read gets one beam; one it suggests keeps a lit ring until the user confirms or edits it. Review and mismatch carry no light: the status color speaks.">
          <SpecTable
            wide
            title="States"
            nameHeader="State"
            rows={[
              { name: "Read", code: 'aiLight="read"', preview: <Duo>{() => <div className="ai-demo__field"><AILightField kind="read" /></div>}</Duo>, description: "Lumen read the value. One beam of light runs along the outline as it arrives, then nothing. Low emphasis. Use Replay to see it again." },
              { name: "Suggested", code: 'aiLight="suggested"', preview: <Duo>{() => <div className="ai-demo__field"><AILightField kind="suggested" /></div>}</Duo>, description: "Lumen proposes the value. A lit ring and glow stay until the user confirms or edits it. Medium emphasis." },
              { name: "Review, with a suggestion", code: 'provenance="review"', preview: <Duo>{() => <AIFieldSuggestion />}</Duo>, description: "Lumen doubts, so there is no light yet. Accepting its suggestion fills the value and lights the field as Suggested. Try it." },
            ]}
          />
        </Specimen>
        <Specimen title="Button · AI light" note="Confirms the AI's work. Its light orbits in a loop.">
          <SpecTable
            wide
            title="Variants"
            nameHeader="Variant"
            rows={[
              { name: "Apply", code: 'variant="aiLight"', preview: (
                <Duo>{() => <ApplySpecimen />}</Duo>
              ), description: "Confirms the AI's work. A dark pill whose light orbits in a loop, meant to sit inside a Halo." },
            ]}
          />
        </Specimen>
      </Level>
    </div>
  );
}
