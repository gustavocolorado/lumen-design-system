import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, BarChart3, CreditCard, FileText, Home, Maximize2, Minimize2, MoreHorizontal, Moon, Pause, Plus, Receipt, Settings, Sun, Users, Wallet } from "lucide-react";
import { Button, Card, ConfidenceMarker, Halo, Icon, IconButton, Input, Switch, ProgressBar, Select, Skeleton, Spinner, Tag, ThemeScope, type HaloMode } from "../components/atoms";
import { AIField, Alert, CurrencyInput, Field, FileItem, RadioCardGroup, SegmentedControl, StatCard, Tabs, useToast } from "../components/molecules";
import { Banner, BarChart, IntelligenceCard, FileUpload, FileViewer, ReadingProgress, SideNav, Stepper, Table, ThemeSwitch, TopBar, ValidationSummary, type BarDatum } from "../components/organisms";
import { ApplySpecimen, BannerSpecimen, FieldSpecimen, ReadingSpecimen, type Tone } from "../demos/IntelligenceSpecimens";
import { formatMoney } from "../lib/format";
import { interactionGroups, statusLabel } from "./interactionRules";
import "./Catalog.css";

/** The same demo on a light and a dark Intelligence surface, side by side (theme scopes). */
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

/** The segmented controls, live: each keeps its own selection. */

function HaloModes() {
  const [cue, setCue] = useState(0);
  const modes: Array<[HaloMode, string]> = [
    ["rest", "Rest"],
    ["sweep", "Sweep"],
    ["orbit", "Orbit"],
  ];
  return (
    <div className="duo__halos">
      {modes.map(([mode, label]) => (
        <Halo key={mode} mode={mode} cue={mode === "sweep" ? cue : undefined} glow={mode !== "rest"}>
          {mode === "sweep" ? (
            <button type="button" className="duo__halo-box duo__halo-box--action" onClick={() => setCue((c) => c + 1)}>
              {label}
              <span className="visually-hidden">, replay</span>
            </button>
          ) : (
            <span className="duo__halo-box">{label}</span>
          )}
        </Halo>
      ))}
    </div>
  );
}

/** The Luz de IA standard on plain MD3 fields: a value Clara read (one beam) and one it suggests (lit ring). */
function IntelligenceFields() {
  const [run, setRun] = useState(0);
  return (
    <div className="stack">
      <div className="grid-3" key={run}>
        <Field label="Proveedor" intelligence="read" helper="intelligence=&quot;read&quot;: un haz al llegar.">
          {(p) => <Input {...p} status="intelligence" defaultValue="Papelería Lumbre, S.A. de C.V." />}
        </Field>
        <Field label="RFC del proveedor" intelligence="suggested" helper="intelligence=&quot;suggested&quot;: anillo hasta confirmar.">
          {(p) => <Input {...p} status="intelligence" defaultValue="TCA210407Q52" />}
        </Field>
      </div>
      <div className="row">
        <Button variant="ghost" size="sm" onClick={() => setRun((r) => r + 1)}>
          Replay the light
        </Button>
      </div>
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

function Specimen({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="specimen" aria-labelledby={`sp-${title}`}>
      <h3 id={`sp-${title}`} className="specimen__title">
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

const levelIds = ["foundations", "atoms", "molecules", "organisms", "intelligence"] as const;
type LevelId = (typeof levelIds)[number];

/** The level named in the hash, or Foundations. Plain anchors only: the app's own #/ routes are ignored here. */
function levelFromHash(): LevelId {
  const h = window.location.hash.slice(1);
  return (levelIds as readonly string[]).includes(h) ? (h as LevelId) : "foundations";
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
  const [tabA, setTabA] = useState("one");
  const [tabB, setTabB] = useState("one");
  const [tabC, setTabC] = useState("ok");

  return (
    <div className="catalog" lang="en" data-level={current}>
      <header className="catalog__header">
        <h1 className="catalog__title">Prism components</h1>
        <p className="catalog__lede">
          Organized with atomic design: atoms combine into molecules, molecules into organisms. Every piece reads semantic tokens only.{" "}
          <strong>New</strong> marks components the invoice flow asked for.
        </p>
        <ThemeSwitch className="page-theme" locale="en" />
        <div className="catalog__toc">
          <Tabs
            width="hug"
            label="Levels"
            items={[
              { id: "foundations", label: "Foundations" },
              { id: "atoms", label: "Atoms" },
              { id: "molecules", label: "Molecules" },
              { id: "organisms", label: "Organisms" },
              { id: "intelligence", label: "Clara Intelligence" },
            ]}
            value={current}
            onChange={(id) => {
              window.location.hash = id;
            }}
          />
        </div>
      </header>

      <Level id="foundations" title="Foundations" intro="The raw decisions every atom reads: sizes come from tokens, never from pixel values.">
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
        <Specimen title="Switch · New" note="A labelled on/off setting. Layout: the row fills its container, the label wraps before the track, and the track sits at the end of the row (40 × 24 px). Source: components/switch.md.">
          <div className="stack">
            <div className="switch-demo">
              <Switch label="Tema" checked={false} onToggle={() => {}} stateText="Modo claro" icon={<Icon icon={Sun} size="sm" />} />
              <Switch label="Tema" checked onToggle={() => {}} stateText="Modo oscuro" icon={<Icon icon={Moon} size="sm" />} />
            </div>
            <div className="switch-demo">
              <Switch label="Reducir movimiento" checked={false} onToggle={() => {}} stateText="Movimiento completo" />
              <Switch label="Reducir movimiento" checked onToggle={() => {}} stateText="Movimiento reducido" />
            </div>
          </div>
        </Specimen>
        <Specimen title="SegmentedControl · New" note="A small set of mutually exclusive views. Every option is visible; the selected one is filled, and the fill slides between options. Built on native radios, so arrow keys move between options. Sizes: sm 32 px, md 40 px (default), lg 48 px. Source: components/segmented-control.md.">
          <div className="stack">
            <SegmentedControl size="sm" legend="Opciones sm" value={segA} onChange={setSegA} segments={[{ value: "one", label: "Label" }, { value: "two", label: "Label" }, { value: "three", label: "Label" }]} />
            <SegmentedControl size="md" legend="Opciones md" value={segA} onChange={setSegA} segments={[{ value: "one", label: "Label" }, { value: "two", label: "Label" }, { value: "three", label: "Label" }]} />
            <SegmentedControl size="lg" legend="Opciones lg" value={segA} onChange={setSegA} segments={[{ value: "one", label: "Label" }, { value: "two", label: "Label" }, { value: "three", label: "Label" }]} />
          </div>
        </Specimen>
        <Specimen title="Button" note="Emphasis pyramid: one high (primary) per view, a few medium (tonal, secondary), the rest low (ghost).">
          <div className="row">
            <Button>Pagar factura</Button>
            <Button variant="tonal">Ver sugerencias</Button>
            <Button variant="intelligenceSecondary">Usar este RFC</Button>
            <Button variant="secondary">Nueva tarjeta</Button>
            <Button variant="ghost">Ver detalle</Button>
            <Button variant="destructive">Bloquear tarjeta</Button>
            <Button disabled>Continuar</Button>
            <Button loading>Pagar factura</Button>
          </div>
          <div className="row">
            <Button size="sm">Pequeño</Button>
            <Button size="md" iconStart={Plus}>
              Nueva tarjeta
            </Button>
            <Button size="lg" iconEnd={ArrowRight}>
              Continuar
            </Button>
          </div>
          <ThemeScope theme="dark" className="row row--inverse">
            <Button variant="inversePrimary">Revisar</Button>
            <Button variant="inverseSecondary">Más tarde</Button>
            <Button variant="inverseGhost">Saber más</Button>
          </ThemeScope>
        </Specimen>
        <Specimen title="IconButton · New" note="Icon-only button for compact layouts (chart actions, toggles). Label required for screen readers. Sizes: sm (32px) or md (40px).">
          <div className="row">
            <IconButton icon={Maximize2} label="Ampliar" />
            <IconButton icon={Minimize2} label="Reducir" />
            <IconButton icon={MoreHorizontal} label="Más opciones" />
          </div>
          <div className="row">
            <IconButton icon={Maximize2} size="md" label="Ampliar gráfica" />
            <IconButton icon={Minimize2} size="md" label="Reducir gráfica" />
            <IconButton icon={MoreHorizontal} size="md" label="Más opciones de la gráfica" aria-pressed={true} />
          </div>
        </Specimen>
        <Specimen title="Tag · glass" note="Dark variant: translucent for insight cards (navy.800+). Text keeps status color (5.3:1+ contrast).">
          <ThemeScope theme="dark" style={{ background: "var(--color-bg-insight)", padding: "var(--space-3)", borderRadius: "var(--radius-md)" }}>
            <div className="row">
              <Tag variant="glass">Programado</Tag>
              <Tag status="info" variant="glass">En proceso</Tag>
              <Tag status="success" variant="glass">Pagado</Tag>
              <Tag status="warning" variant="glass">Por aprobar</Tag>
              <Tag status="critical" variant="glass">Fallido</Tag>
              <Tag status="advice" variant="glass">Sugerencia</Tag>
              <Tag status="intelligence" variant="glass">Leída por Clara</Tag>
            </div>
          </ThemeScope>
        </Specimen>
        <Specimen title="Tag · glass-light" note="Light variant: saturated solid colors for tables and lists. Text keeps status color (5.3:1+ contrast).">
          <ThemeScope theme="light">
          <div className="row" style={{ background: "var(--color-bg-surface)", padding: "var(--space-3)", borderRadius: "var(--radius-md)" }}>
            <Tag variant="glass-light">Programado</Tag>
            <Tag status="info" variant="glass-light">En proceso</Tag>
            <Tag status="success" variant="glass-light">Pagado</Tag>
            <Tag status="warning" variant="glass-light">Por aprobar</Tag>
            <Tag status="critical" variant="glass-light">Fallido</Tag>
            <Tag status="advice" variant="glass-light">Sugerencia</Tag>
            <Tag status="intelligence" variant="glass-light">Leída por Clara</Tag>
          </div>
          </ThemeScope>
        </Specimen>
        <Specimen title="ConfidenceMarker · New" note="Where a value came from, in words and an icon.">
          <div className="row">
            <ConfidenceMarker provenance="read" />
            <ConfidenceMarker provenance="suggested" />
            <ConfidenceMarker provenance="review" />
            <ConfidenceMarker provenance="mismatch" />
            <ConfidenceMarker provenance="edited" />
          </div>
        </Specimen>
        <Specimen title="Input and Select" note="No label of their own: they live inside a Field.">
          <div className="grid-3">
            <Input aria-label="Ejemplo vacío" placeholder="Ej. ABC123456XY1" />
            <Input aria-label="Ejemplo leído por Clara" status="intelligence" defaultValue="Papelería Lumbre" />
            <Input aria-label="Ejemplo con error" status="error" defaultValue="01218000123" />
            <Input aria-label="Ejemplo deshabilitado" disabled defaultValue="MXN" />
            <Input aria-label="Ejemplo de solo lectura" readOnly defaultValue="GAC180215KX3" />
            <Select aria-label="Cuenta de origen" defaultValue="a">
              <option value="a">Cuenta Clara •• 4417</option>
              <option value="b">Línea de crédito Clara</option>
            </Select>
          </div>
        </Specimen>
        <Specimen title="Spinner, Skeleton and Card">
          <div className="row">
            <Spinner size="sm" />
            <Spinner />
            <Spinner size="lg" />
          </div>
          <Card className="skeleton-demo">
            <Skeleton width="30%" />
            <Skeleton width="60%" />
            <Skeleton shape="control" />
          </Card>
        </Specimen>
      </Level>

      <Level id="molecules" title="Molecules" intro="Atoms working as a unit with one responsibility.">
        <Specimen title="Tabs · hug" note="Hug: each tab is as wide as its label. Use it when the sections have different names and lengths, such as the five levels of this catalog. Source: components/tabs.md.">
          <div className="stack">
            <Tabs width="hug" label="Ejemplo ajustado" items={[{ id: "one", label: "Label" }, { id: "two", label: "Label" }, { id: "three", label: "Label" }]} value={tabA} onChange={setTabA} />
          </div>
        </Specimen>
        <Specimen title="Tabs · with status" note="Hug tabs with a status dot in a semantic color. The dot is decoration: the label carries the meaning. Used for the invoice cases on Scan flows.">
          <div className="stack">
            <Tabs width="hug" label="Estado de la factura" items={[{ id: "ok", label: "Correcto", tone: "success" }, { id: "doubt", label: "Dudoso", tone: "warning" }, { id: "bad", label: "Mala lectura", tone: "critical" }, { id: "none", label: "Sin lectura", tone: "neutral" }]} value={tabC} onChange={setTabC} />
          </div>
        </Specimen>
        <Specimen title="Tabs · fill" note="Fill: the tabs share the row width equally, with the label centred. Use it for two to four views of the same kind, such as the views of the tokens page. Source: components/tabs.md.">
          <div className="stack">
            <Tabs width="fill" label="Ejemplo ancho completo" items={[{ id: "one", label: "Label" }, { id: "two", label: "Label" }, { id: "three", label: "Label" }]} value={tabB} onChange={setTabB} />
          </div>
        </Specimen>
        <Specimen title="Field" note="Outlined (MD3) with Prism tokens. Label, control, helper and message, wired with aria-describedby. The intelligence prop adds the Luz de IA standard to any field.">
          <div className="grid-3">
            <Field label="RFC del proveedor" helper="12 caracteres para empresas.">
              {(p) => <Input {...p} placeholder="Ej. ABC123456XY1" />}
            </Field>
            <Field label="CLABE" status="error" message="La CLABE debe tener 18 dígitos." required>
              {(p) => <Input {...p} status="error" defaultValue="01218000123" />}
            </Field>
            <Field label="Monto">
              {(p) => <CurrencyInput {...p} value={amount} onValueChange={setAmount} />}
            </Field>
          </div>
          <IntelligenceFields />
        </Specimen>
        <Specimen title="AIField · New" note="A Field Clara Intelligence filled. Try editing, or accept the suggestion.">
          <div className="grid-3">
            <AIField label="Proveedor" provenance="read" value="Papelería Lumbre, S.A. de C.V." onChange={() => {}} />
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
            <AIField
              kind="money"
              label="Total"
              provenance={total === 29000 ? "edited" : "mismatch"}
              value={total}
              onChange={setTotal}
              message={total === 29000 ? undefined : "Subtotal más IVA da $29,000.00. Revisa el total en la factura."}
            />
          </div>
        </Specimen>
        <Specimen title="Alert">
          <div className="stack">
            <Alert status="warning" title="Tienes 1 pago por aprobar" action={<a href="#molecules">Revisar pago</a>}>
              El pago a Papelería Lumbre vence el 08 nov 2026.
            </Alert>
            <Alert status="critical" title="No pudimos leer la factura" onDismiss={() => {}}>
              Sube una foto más nítida o el XML.
            </Alert>
          </div>
        </Specimen>
        <Specimen title="Toast">
          <div className="row">
            <Button
              variant="secondary"
              onClick={() => toast({ message: "Pago programado.", status: "success", action: { label: "Deshacer", onClick: () => {} } })}
            >
              Mostrar toast
            </Button>
          </div>
        </Specimen>
        <Specimen title="RadioCardGroup">
          <RadioCardGroup
            legend="Paga desde"
            value={source}
            onChange={setSource}
            options={[
              { value: "src_01", title: "Cuenta Clara •• 4417", description: "Disponible hoy", aside: formatMoney(485320.18) },
              { value: "src_02", title: "Línea de crédito Clara", description: "Se suma a tu estado de cuenta", aside: formatMoney(120000) },
            ]}
          />
        </Specimen>
        <Specimen title="FileItem">
          <ul className="stack plain">
            <FileItem name="factura-octubre.pdf" status="uploading" />
            <FileItem name="factura-A4821.xml" size={24576} status="success" onRemove={() => {}} />
            <FileItem name="escaneo-flete.pdf" status="invalid" message="Este archivo pesa más de 10 MB." onRemove={() => {}} />
          </ul>
        </Specimen>
        <Specimen title="StatCard · insight, Tag · glass, ProgressBar" note="The insight look (grid, halo, sparkles) on a dark theme scope, as in Home. Decor is aria-hidden; the numbers are always text.">
          <ThemeScope theme="dark" className="grid-3 insight-demo">
            <StatCard
              label="Saldo disponible"
              value={formatMoney(485320.18)}
              meta="Cuenta Clara •• 4417"
              insight={{ focus: "top-right", sparkles: [{ x: 85, y: 20 }] }}
              actions={
                <Button variant="secondary" size="sm">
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
        </Specimen>
      </Level>

      <Level id="organisms" title="Organisms" intro="Sections of a screen, shown in context.">
        <Specimen title="Banner" note="Info variant. The intelligence variant is under Clara Intelligence.">
          <div className="stack">
            <Banner title="Nuevo: tarjetas para viajes" description="Límites por viaje y reportes en un clic." actions={<Button variant="secondary">Conocer más</Button>} />
          </div>
        </Specimen>
        <Specimen title="BarChart · New" note="12-month spend card with responsive, explorable chart. Fade look with solid cap lines (3:1 contrast). Dashed guides at 25% intervals. Keyboard navigation: Tab to chart, arrow keys to explore months (announces in live region).">
          {(() => {
            const months: BarDatum[] = [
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
            return (
              <div className="stack">
                <div>
                  <h4 style={{ marginTop: 0, marginBottom: "var(--space-3)" }}>Fade look + dashed guides + tooltip, explorable (Tab + arrow keys)</h4>
                  <BarChart
                    title="Gasto por mes, últimos 12 meses (explorable)"
                    data={months}
                    activeIndex={months.length - 1}
                    format={(v) => `$${(v / 1e6).toFixed(1)}M`}
                    look="fade"
                    dashed
                    tooltip
                    explore
                    max={2000000}
                    ticks={["$0", "$500K", "$1M", "$1.5M", "$2M"]}
                    size="md"
                  />
                </div>
              </div>
            );
          })()}
        </Specimen>
        <Specimen title="Stepper">
          <Stepper
            onStepClick={() => {}}
            steps={[
              { id: "upload", label: "Subir factura", state: "completed" },
              { id: "review", label: "Revisar datos", state: "current" },
              { id: "confirm", label: "Confirmar", state: "upcoming" },
              { id: "done", label: "Listo", state: "upcoming" },
            ]}
          />
        </Specimen>
        <Specimen title="FileUpload">
          <FileUpload accept={["pdf", "xml", "jpg", "png"]} maxBytes={10 * 1024 * 1024} hint="PDF, XML, JPG o PNG. Máximo 10 MB." onSelect={() => {}} onReject={() => {}}>
            <FileItem name="factura-A4821.xml" size={24576} status="success" onRemove={() => {}} />
          </FileUpload>
        </Specimen>
        <Specimen title="ReadingProgress · New">
          <ReadingProgress
            title="Leyendo tu factura…"
            hint="Suele tardar menos de 10 segundos."
            percent={62}
            found="2 de 11 datos encontrados"
            steps={[
              { id: "uploading", label: "Subiendo archivo", state: "done" },
              { id: "reading_document", label: "Leyendo documento", state: "done" },
              { id: "extracting_fields", label: "Extrayendo datos", state: "active" },
              { id: "validating_with_sat", label: "Validando con el SAT", state: "pending" },
            ]}
          />
        </Specimen>
        <Specimen title="ValidationSummary · New">
          <ValidationSummary
            confidentCount={9}
            onSelect={() => {}}
            items={[
              { key: "supplier_rfc", label: "RFC del proveedor", detail: "Leímos 8 de 12 caracteres.", severity: "review" },
              { key: "total", label: "Total", detail: "Subtotal más IVA no da el total leído.", severity: "mismatch" },
            ]}
          />
        </Specimen>
        <Specimen title="FileViewer" note="With the reading scan on.">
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
                <Tag status="intelligence">Leyendo</Tag>
              </>
            }
          />
        </Specimen>
        <Specimen title="Table">
          <Card padding="none">
            <Table
              caption="Últimas transacciones"
              columns={[
                { key: "c", header: "Comercio", render: (r: { c: string; s: string; m: number }) => r.c },
                { key: "s", header: "Estatus", render: (r) => <Tag status={r.s === "Conciliado" ? "success" : "warning"}>{r.s}</Tag> },
                { key: "m", header: "Monto", align: "end", render: (r) => formatMoney(r.m) },
              ]}
              rows={[
                { c: "Amazon Web Services", s: "Conciliado", m: 18420 },
                { c: "Aeroméxico", s: "Sin comprobante", m: 7836 },
              ]}
              rowKey={(r) => r.c}
            />
          </Card>
        </Specimen>
        <Specimen title="SideNav and TopBar · New">
          <div className="shell-demo">
            <SideNav
              company="Grupo Andino Comercial"
              companyMeta="México · MXN"
              items={[
                { label: "Inicio", icon: Home, href: "#organisms", active: true },
                { label: "Tarjetas", icon: CreditCard, href: "#organisms" },
                { label: "Gastos", icon: Receipt, href: "#organisms" },
                { label: "Pagos", icon: Wallet, href: "#organisms" },
                { label: "Proveedores", icon: Users, href: "#organisms" },
                { label: "Reportes", icon: BarChart3, href: "#organisms" },
              ]}
              footerItem={{ label: "Configuración", icon: Settings, href: "#organisms" }}
            />
            <div className="shell-demo__main">
              <TopBar userInitials="MO" userName="Mariana Ortega" hasNotifications />
            </div>
          </div>
        </Specimen>
      </Level>

      <Level
        id="intelligence"
        title="Clara Intelligence"
        intro="The sparkle says Clara did it; the light says what it's doing. The light is a gradient from amber.300 (a saturated yellow) through accent.highlight (spring green) and sky blue to accent.surface (Clara blue): sky blue bridges green and blue so they never turn muddy. Every piece works on light and dark surfaces: each is shown in both."
      >
        <Specimen title="gradient.intelligence" note="Full gradient for fills (progress, the story timeline); intelligenceMark is its light half, behind the navy sparkle.">
          <div className="accent-swatches">
            <div className="accent-swatch accent-swatch--fill" />
            <div className="accent-swatch accent-swatch--mark" />
          </div>
        </Specimen>
        <Specimen title="Halo · New" note="Rest: Clara touched this. Sweep: Clara just finished (replays on click). Orbit: a loop, wherever it's used.">
          <Duo>{() => <HaloModes />}</Duo>
        </Specimen>
        <Specimen title="Banner · intelligence" note="The light sweeps the edge once when it arrives.">
          <Duo>{(tone) => <BannerSpecimen tone={tone} />}</Duo>
        </Specimen>
        <Specimen title="IntelligenceCard · New" note="Clara's insight card: sparkle chip, a title and a short paragraph per insight, dots and a pause button and a cut-out corner action.">
          <Duo>
            {() => (
              <IntelligenceCard
                insights={[
                  { title: "Clara clasificó 128 gastos esta semana", description: "Revisa las 6 sugerencias que necesitan tu confirmación." },
                  { title: "El cierre de octubre está en curso", description: "Llevas 12 de 14 tareas listas." },
                ]}
              />
            )}
          </Duo>
        </Specimen>
        <Specimen title="ReadingRing · New" note="Compact reading progress. Its light orbits in a loop.">
          <Duo>{(tone) => <ReadingSpecimen tone={tone} />}</Duo>
        </Specimen>
        <Specimen title="Suggested value" note="A value Clara proposed keeps its ring until you confirm it.">
          <Duo>{(tone) => <FieldSpecimen tone={tone} />}</Duo>
        </Specimen>
        <Specimen title="Button · intelligence" note="Confirms the AI's work. Its light orbits in a loop.">
          <Duo>{() => <ApplySpecimen />}</Duo>
        </Specimen>
      </Level>
    </div>
  );
}
