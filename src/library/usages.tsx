/*
 * Each component in context: what it is used for, not its variants. "product" marks a use that a screen of the case
 * has today; the rest are examples of where it would go. Amounts, names and copy follow the product's.
 */
import type { ReactNode } from "react";
import { FileText, Maximize2, MoreHorizontal, Plus, RotateCcw, Upload, Wallet } from "lucide-react";
import { Button, ButtonLink, Checkbox, CurrencyInput, Halo, IconButton, Input, ProgressBar, Radio, Select, Tag, Toggle } from "../components/atoms";
import { Count } from "../components/atoms/Count";
import { Alert, CheckboxField, Field, ProgressMeter, RadioCard, RadioCardGroup, RadioField, SectionCard, SegmentedControl, StatCard, SummaryList, Switch, Tabs, ToastMessage, MultiSelect } from "../components/molecules";
import { AILightCard, Banner, BarChart, FileUpload, Table, TaskList, type Task } from "../components/organisms";
import { kinds, type Kind } from "./coverage";
import { insights } from "./sample-rest";
import { addedUsages } from "./usages-more";
import { months, thousands } from "./sample";
import { moreUsages } from "./usages-rest";

export type Usage = {
  /** Which of the standard questions it answers: see coverage.ts. */
  kind: Kind;
  title: string;
  /** No screen of the case has it yet. */
  proposed?: boolean;
  /** Where it is today, e.g. "Home, latest transactions". Left out for an example that no screen has yet. */
  product?: string;
  /** When to use it this way. */
  note?: string;
  node: ReactNode;
};

const none = () => {};
const sources = [
  { value: "a", title: "Cuenta Lumen •• 4417", description: "Disponible $485,320.18" },
  { value: "b", title: "Línea de crédito Lumen", description: "Saldo insuficiente para esta factura", disabled: true },
];
const tasks: Task[] = [
  { id: "1", title: "Pagar factura de Cerro Alto", detail: "Vence 05 nov 2026 · $18,336.40", status: "Por pagar", tone: "warning" },
  { id: "2", title: "Revisar CFDI de Grupo Norte", detail: "Lumen leyó 11 de 12 datos", status: "En revisión", tone: "info" },
];

const written: Record<string, Usage[]> = {
  ...moreUsages,
  // How buttons are used: alone, in company, inside cards and with Lumen. Rows align as they do on the screens.
  Button: [
    {
      kind: "alone", title: "Alone",
      product: "Home, page header",
      note: "The one main action of a view. One primary per view.",
      node: (
        <div className="lib__row lib__row--center">
          <Button>Pagar a proveedor</Button>
        </div>
      ),
    },
    {
      kind: "group", title: "Main and secondary",
      product: "Home, page header",
      note: "At the top of a page: the secondary goes first, the primary last.",
      node: (
        <div className="lib__row lib__row--end">
          <Button variant="secondary" iconStart={Plus}>Nueva tarjeta</Button>
          <Button>Pagar a proveedor</Button>
        </div>
      ),
    },
    {
      kind: "group", title: "Back and forward",
      product: "Pay invoice, confirm",
      note: "At the end of a step, aligned to the right. The flow's steps use lg.",
      node: (
        <div className="lib__row lib__row--end">
          <Button variant="secondary" size="lg">Regresar</Button>
          <Button size="lg">Pagar $18,336.40</Button>
        </div>
      ),
    },
    {
      kind: "group", title: "A list of choices",
      product: "Pay invoice, sample invoices",
      note: "Ghost and stacked when they weigh the same and none is the main action.",
      node: (
        <SectionCard title="O usa una factura de ejemplo">
          <div className="lib__stack">
            <Button variant="ghost" iconStart={FileText}>Papelería Lumbre · todo se lee bien</Button>
            <Button variant="ghost" iconStart={FileText}>Agencia Brújula · un dato mal leído</Button>
            <Button variant="ghost" iconStart={Upload}>Foto borrosa · no se puede leer</Button>
          </div>
        </SectionCard>
      ),
    },
    {
      kind: "moment", title: "After something failed",
      product: "Pay invoice, a photo too blurry to read",
      note: "Try again, or take another way.",
      node: (
        <div className="lib__row lib__row--end">
          <Button variant="secondary" iconStart={RotateCcw}>Intentar de nuevo</Button>
          <Button>Subir otro archivo</Button>
        </div>
      ),
    },
    {
      kind: "inside", title: "Inside a card",
      product: "Home, Saldo disponible",
      note: "Small, secondary and ghost: the card never competes with the page's primary action.",
      node: (
        <StatCard
          label="Saldo disponible"
          value="$485,320.18"
          meta="Cuenta Lumen •• 4417"
          insight={{ focus: "top-right" }}
          actions={
            <>
              <Button variant="secondary" size="sm" iconStart={Wallet}>Agregar fondos</Button>
              <Button variant="ghost" size="sm">Ver movimientos</Button>
            </>
          }
        />
      ),
    },
    {
      kind: "inside", title: "In a card header",
      product: "Home, Pendientes",
      note: "A ghost link to see everything. It goes somewhere, so it is a ButtonLink.",
      node: (
        <SectionCard title="Pendientes" action={<ButtonLink href="#library">Ver todos</ButtonLink>}>
          <TaskList tasks={tasks.slice(0, 1)} />
        </SectionCard>
      ),
    },
    {
      kind: "inside", title: "In the corner of Lumen's card",
      product: "Home, Lumen's card",
      note: "The card brings its own action: you only give it the label.",
      node: <AILightCard insights={insights} />,
    },
    {
      kind: "special", title: "Accepting one of Lumen's suggestions",
      product: "Pay invoice, a field Lumen isn't sure about",
      note: "aiLightSecondary, small, next to the suggestion it accepts.",
      node: (
        <div className="lib__row lib__row--center">
          <Button variant="aiLightSecondary" size="sm">Usar este RFC</Button>
        </div>
      ),
    },
    {
      kind: "special", title: "Confirming everything Lumen did",
      proposed: true,
      note: "aiLight, with the orbit that marks Lumen's work. Once per view.",
      node: (
        <div className="lib__row lib__row--center">
          <Halo shape="pill" mode="orbit" glow>
            <Button variant="aiLight">Aplicar 6 sugerencias</Button>
          </Halo>
        </div>
      ),
    },
    {
      kind: "special", title: "Something that can't be undone",
      proposed: true,
      note: "destructive replaces the primary.",
      node: (
        <div className="lib__row lib__row--end">
          <Button variant="secondary">Cancelar</Button>
          <Button variant="destructive">Eliminar tarjeta</Button>
        </div>
      ),
    },
  ],
  IconButton: [
    {
      kind: "inside", title: "Secondary actions of a card",
      product: "Home, Gasto por mes",
      node: (
        <div className="lib__row">
          <span>Gasto por mes</span>
          <span>
            <IconButton icon={Maximize2} label="Ampliar gráfica" />
            <IconButton icon={MoreHorizontal} label="Más opciones" />
          </span>
        </div>
      ),
    },
  ],
  Field: [
    {
      kind: "moment", title: "A value that needs a second look",
      product: "Pay invoice, review (inside AIField)",
      node: (
        <Field label="RFC del proveedor" status="warning" message="Revisa este dato">
          {(control) => <Input {...control} status="warning" defaultValue="TCA210407" />}
        </Field>
      ),
    },
  ],
  Input: [
    {
      kind: "inside", title: "Typing a value, always inside a Field",
      product: "Pay invoice, review",
      node: <Field label="Folio" helper="Como aparece en la factura">{(control) => <Input {...control} defaultValue="A-1042" />}</Field>,
    },
  ],
  Select: [
    {
      kind: "inside", title: "Choosing the period of a chart",
      product: "Home, Gasto por mes",
      node: (
        <Select aria-label="Periodo de la gráfica" controlSize="sm" defaultValue="12">
          <option value="12">Últimos 12 meses</option>
          <option value="6">Últimos 6 meses</option>
        </Select>
      ),
    },
  ],
  CurrencyInput: [
    {
      kind: "inside", title: "The total of an invoice",
      product: "Pay invoice, review",
      node: <Field label="Total">{(control) => <CurrencyInput {...control} value={18336.4} onValueChange={none} />}</Field>,
    },
  ],
  FileUpload: [
    {
      kind: "alone", title: "Giving the invoice to Lumen",
      product: "Pay invoice, upload",
      node: <FileUpload accept={["pdf", "xml", "jpg", "png"]} maxBytes={10485760} hint="PDF, XML, JPG o PNG. Máximo 10 MB." onSelect={none} onReject={none} />,
    },
  ],
  RadioCard: [
    {
      kind: "alone", title: "One source of funds with its balance",
      product: "Pay invoice, Paga desde",
      node: <RadioCard name="library-use-card" {...sources[0]} checked onChange={none} />,
    },
  ],
  RadioCardGroup: [
    {
      kind: "alone", title: "Choosing where the money comes from",
      product: "Pay invoice, Paga desde",
      node: <RadioCardGroup legend="Origen de los fondos" value="a" onChange={none} options={sources} />,
    },
  ],
  StatCard: [
    {
      kind: "alone", title: "A total with its comparison",
      product: "Home, stat cards",
      node: <StatCard label="Gasto de noviembre" value="$1,284,560.40" meta="Comparado con octubre" aside={<Tag status="critical" variant="glass">+12%</Tag>} insight={{ focus: "bottom-right" }} />,
    },
    {
      kind: "moment", title: "How much of a limit is used",
      product: "Home, stat cards",
      node: <StatCard label="Línea de crédito utilizada" value="$380,000.00" meta="Disponible $120,000.00" footer={<ProgressBar label="Línea de crédito utilizada" value={76} />} insight={{ focus: "bottom-left" }} />,
    },
  ],
  BarChart: [
    {
      kind: "alone", title: "Spend by month, with the current one highlighted",
      product: "Home, Gasto por mes",
      node: <BarChart title="Gasto por mes" size="sm" summary dashed data={months} activeIndex={months.length - 1} format={thousands} />,
    },
  ],
  Table: [
    {
      kind: "alone", title: "The latest transactions",
      product: "Home, latest transactions",
      node: (
        <Table
          caption="Últimas transacciones"
          captionHidden
          stacked
          rowKey={(r) => r.merchant}
          rows={[{ merchant: "Uber", amount: "$342.50", status: "Aprobada" }, { merchant: "Office Depot", amount: "$1,129.00", status: "En revisión" }]}
          columns={[
            { key: "merchant", header: "Comercio", stack: "title", render: (r) => r.merchant },
            { key: "status", header: "Estatus", stack: "status", render: (r) => <Tag status={r.status === "Aprobada" ? "success" : "info"} variant="glass-light">{r.status}</Tag> },
            { key: "amount", header: "Monto", align: "end", stack: "value", render: (r) => r.amount },
          ]}
        />
      ),
    },
  ],
  SummaryList: [
    {
      kind: "alone", title: "Checking a payment before sending it",
      product: "Pay invoice, confirm",
      node: <SummaryList items={[{ label: "Proveedor", value: "Transportes Cerro Alto" }, { label: "Vence", value: "05 nov 2026" }, { label: "Total a pagar", value: "$18,336.40", emphasis: true }]} />,
    },
  ],
  ProgressMeter: [{ kind: "alone", proposed: true, title: "A limit with its numbers written out", node: <ProgressMeter label="Línea de crédito utilizada" valueText="$380,000.00 de $500,000.00" value={76} /> }],
  ProgressBar: [
    {
      kind: "inside", title: "Under a figure that already says what it measures",
      product: "Home, credit line card",
      node: (
        <div className="lib__stack lib__stack--fill">
          <span>$380,000.00 de $500,000.00</span>
          <ProgressBar label="Línea de crédito utilizada" value={76} />
        </div>
      ),
    },
  ],
  TaskList: [{ kind: "alone", title: "What is waiting for the person", product: "Home, Pendientes", node: <TaskList tasks={tasks} /> }],
  SectionCard: [
    {
      kind: "alone", title: "A list with a link to see all of it",
      product: "Home, Pendientes",
      node: (
        <SectionCard title="Pendientes" action={<ButtonLink href="#library">Ver todos</ButtonLink>}>
          <TaskList tasks={tasks.slice(0, 1)} />
        </SectionCard>
      ),
    },
    {
      kind: "moment", title: "A step of a flow with its own title",
      product: "Pay invoice, confirm",
      node: (
        <SectionCard title="Confirma el pago">
          <SummaryList items={[{ label: "Total a pagar", value: "$18,336.40", emphasis: true }]} />
        </SectionCard>
      ),
    },
  ],
  Tag: [
    {
      kind: "inside", title: "The status of a record in a list",
      product: "Home, latest transactions",
      node: (
        <div className="lib__row">
          <span>Aeroméxico</span>
          <Tag status="warning" variant="glass-light">Sin comprobante</Tag>
        </div>
      ),
    },
    {
      kind: "moment", title: "What is happening to a document",
      product: "Pay invoice, the file being read",
      node: (
        <div className="lib__row">
          <span>factura-cerro-alto.pdf</span>
          <Tag status="success" variant="glass-light">Lista</Tag>
        </div>
      ),
    },
  ],
  Count: [
    {
      kind: "inside", title: "The key figure of a card",
      product: "Home, stat cards",
      node: (
        <div className="lib__stack">
          <span className="lib__meta">Gasto de noviembre</span>
          <span className="lib__figure"><Count value="$1,284,560.40" /></span>
        </div>
      ),
    },
  ],
  Banner: [
    {
      kind: "alone", proposed: true, title: "Announcing something new at the top of a page",
      node: <Banner eyebrow="Novedad" title="Lumen ya lee tus facturas" description="Sube el PDF o el XML y revisa los datos." actions={<Button size="sm">Probar ahora</Button>} onDismiss={none} />,
    },
  ],
  Alert: [
    {
      kind: "moment", title: "Something failed: what happened and what to do",
      product: "Pay invoice, a file that isn't an invoice",
      note: "A button when the action is the only way out. Announced when it appears (live).",
      node: (
        <Alert status="critical" title="Este archivo no es una factura" action={<div className="lib__row lib__row--end"><Button>Subir otro archivo</Button></div>}>
          Parece una cotización. Pídele al proveedor la factura (CFDI) en PDF o XML y súbela aquí.
        </Alert>
      ),
    },
    {
      kind: "moment", title: "It failed, but trying again may work",
      product: "Pay invoice, a photo too blurry to read",
      note: "Retrying is secondary: another file is more likely to work. Announced when it appears (live).",
      node: (
        <Alert
          status="critical"
          title="No pudimos leer la foto"
          action={<div className="lib__row lib__row--end"><Button variant="secondary" iconStart={RotateCcw}>Intentar de nuevo</Button><Button>Subir otro archivo</Button></div>}
        >
          Está demasiado borrosa. Toma otra con buena luz y la hoja derecha, o sube el PDF de la factura.
        </Alert>
      ),
    },
    {
      kind: "moment", title: "A warning before going on",
      product: "Pay invoice, review",
      note: "Something is left to check before going on. Announced when it appears (live).",
      node: <Alert status="warning" title="Revisa 2 datos antes de continuar">Selecciónalos en la lista de arriba para ir directo a cada uno.</Alert>,
    },
  ],
  Toast: [
    {
      kind: "moment", title: "A file was rejected",
      product: "Pay invoice, upload",
      node: <ToastMessage status="critical" message="foto.heic no es PDF, XML, JPG ni PNG." />,
    },
    {
      kind: "alone", proposed: true, title: "An action worked and can be undone",
      node: <ToastMessage status="success" message="Pago programado." actionLabel="Deshacer" />,
    },
  ],
  Switch: [
    {
      kind: "group", title: "Accessibility settings that apply at once",
      product: "Side navigation, settings",
      node: (
        <div className="lib__stack">
          <Switch label="Tema" checked onToggle={none} />
          <Switch label="Reducir movimiento" checked={false} onToggle={none} />
        </div>
      ),
    },
  ],
  Toggle: [
    {
      kind: "inside", title: "The moving part inside a Switch",
      product: "Every Switch",
      node: (
        <div className="lib__row">
          <span>Switch = label + Toggle</span>
          <Toggle checked />
        </div>
      ),
    },
  ],
  Checkbox: [
    {
      kind: "group", proposed: true, title: "Selecting rows of a list",
      node: (
        <div className="lib__stack">
          {["Aeroméxico", "Uber", "Office Depot"].map((name, i) => (
            <div key={name} className="lib__row lib__row--start">
              <Checkbox aria-label={`Seleccionar ${name}`} checked={i < 2} onChange={none} />
              <span>{name}</span>
            </div>
          ))}
        </div>
      ),
    },
  ],
  CheckboxField: [
    {
      kind: "group", proposed: true, title: "Picking extras before confirming",
      node: (
        <div className="lib__stack">
          <CheckboxField label="Guardar proveedor" checked onChange={none} />
          <CheckboxField label="Avisarme al pagar" description="Te enviamos el comprobante por correo" checked={false} onChange={none} />
        </div>
      ),
    },
  ],
  Radio: [
    {
      kind: "inside", title: "Inside an option that has its own content",
      product: "RadioCard, in Pay invoice",
      node: (
        <div className="lib__row lib__row--start">
          <Radio aria-label="Cuenta Lumen" name="library-use-radio" checked onChange={none} />
          <span>Cuenta Lumen •• 4417</span>
        </div>
      ),
    },
  ],
  RadioField: [
    {
      kind: "group", proposed: true, title: "One answer out of a short list",
      node: (
        <div className="lib__stack">
          <RadioField label="Pagar hoy" name="library-use-field" checked onChange={none} />
          <RadioField label="Programar el pago" description="Se envía en la fecha que elijas" name="library-use-field" checked={false} onChange={none} />
        </div>
      ),
    },
  ],
  MultiSelect: [
    {
      kind: "alone", proposed: true, title: "One filter",
      note: "It says what is chosen without opening it.",
      node: (
        <div className="lib__stack lib__stack--fill">
          <MultiSelect label="Estatus" emptyText="Todos" options={[{ value: "pending", label: "Por pagar" }, { value: "overdue", label: "Vencidas" }]} value={["pending"]} onChange={none} />
        </div>
      ),
    },
  ],
  Tabs: [
    {
      kind: "alone", title: "Switching between cases on the same page",
      product: "Scan flows",
      node: (
        <Tabs
          label="Invoice case"
          status="dot"
          value="a"
          onChange={none}
          items={[{ id: "a", label: "Clean", tone: "success" }, { id: "b", label: "Review", tone: "warning" }, { id: "c", label: "Failed", tone: "critical" }]}
        />
      ),
    },
  ],
  SegmentedControl: [
    {
      kind: "alone", title: "Changing how the same content is seen",
      product: "Before and after",
      node: <SegmentedControl size="sm" legend="Comparison mode" value="a" onChange={none} segments={[{ value: "a", label: "Split" }, { value: "b", label: "Compare" }]} />,
    },
  ],
};

const order = Object.keys(kinds);

/** The uses of each component, in the order of the standard questions. */
export const usages: Record<string, Usage[]> = Object.fromEntries(
  Object.entries(written).map(([name, list]) => [name, [...list, ...(addedUsages[name] ?? [])].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind))]),
);

/** How many uses a component shows before the rest are asked for. */
export const shownAtFirst = 4;

/**
 * The uses split into the ones shown at first and the rest. The first of each kind goes in before a second of any, so
 * what is on screen answers as many questions as it can; both halves keep the order of the questions.
 */
export function splitUses(list: Usage[], max = shownAtFirst, productLeads = false): { first: Usage[]; rest: Usage[] } {
  const opener = new Set(list.filter((u, i) => list.findIndex((o) => o.kind === u.kind) === i));
  const picked = new Set([...opener, ...list.filter((u) => !opener.has(u))].slice(0, max));
  const first = list.filter((u) => picked.has(u));
  // Same picks; only what a screen has today moves to the front.
  if (productLeads) first.sort((a, b) => Number(!a.product) - Number(!b.product));
  return { first, rest: list.filter((u) => !picked.has(u)) };
}

/** Components whose first uses are mostly proposals, so the product's one leads. */
export const productLeads = ["Alert"];
