/* Messages, figures, lists and containers. Sample copy is in Spanish, like the product. */
import { Wallet } from "lucide-react";
import { Button, ButtonLink, Card, Count, ProgressBar, Skeleton, Spinner, Tag, type InsightFocus } from "../components/atoms";
import { Accordion, FileItem, ProgressMeter, SectionCard, StatCard, SummaryList, SummaryRow, ToastMessage, type FileStatus } from "../components/molecules";
import { Banner, BarChart, FileViewer, Table, TaskList, type Task } from "../components/organisms";
import { months, thousands } from "./sample";
import { attr, child, choice, closed, element, flag, num, plain, text, when, type Config } from "./playground-kit";

type Size = "sm" | "md" | "lg";

const tasks: Task[] = [
  { id: "1", title: "Aprobar pago a Papelería Lumbre", detail: "$6,214.50 · vence 08 nov", status: "Por aprobar", tone: "warning" },
  { id: "2", title: "3 gastos sin comprobante", detail: "Equipo de Ventas", status: "Vencido", tone: "critical" },
  { id: "3", title: "Cierre de octubre", detail: "12 de 14 tareas listas", status: "En curso", tone: "info" },
];
const rows = [
  { name: "Amazon Web Services", amount: "$18,420.00" },
  { name: "Aeroméxico", amount: "$7,836.00" },
  { name: "Rappi", amount: "$312.50" },
  { name: "Figma", amount: "$2,145.90" },
];
const summary = [
  { label: "Subtotal", value: "$15,807.24" },
  { label: "IVA", value: "$2,529.16" },
  { label: "Total", value: "$18,336.40", emphasis: true },
];
const folds = [
  { id: "a", title: "Datos fiscales", content: "RFC TCA210407Q52." },
  { id: "b", title: "Cuentas", content: "Cuenta Lumen •• 4417." },
  { id: "c", title: "Contactos", content: "pagos@proveedor.mx" },
];
const corners: InsightFocus[] = ["top-right", "bottom-right", "bottom-left", "top-left"];
const count = (value: string | boolean) => parseInt(String(value), 10);

export const displayPlaygrounds: Record<string, Config> = {
  Count: {
    start: { value: "$18,336.40" },
    render: (v) => (
      <span className="lib__figure">
        <Count value={String(v.value)} />
      </span>
    ),
    code: (v) => element("Count", [attr("value", String(v.value))]),
  },
  Banner: {
    start: { eyebrow: "Novedad", title: "Lumen ya lee tus facturas", description: "Sube un PDF y revisa los datos.", actions: true },
    offers: {
      description: text("description", "A line of detail"),
      actions: flag("actions", "Shows a button"),
      onDismiss: flag("onDismiss", "Shows the close button"),
    },
    wide: true,
    render: (v, set) => closed(v, v.onDismiss) ?? (
      <Banner
        variant={v.variant as "info" | "aiLight"}
        eyebrow={String(v.eyebrow) || undefined}
        title={String(v.title)}
        description={String(v.description) || undefined}
        actions={v.actions ? <Button size="sm">Probar ahora</Button> : undefined}
        onDismiss={v.onDismiss ? () => set("dismissed", true) : undefined}
      />
    ),
    code: (v) =>
      element("Banner", [...plain("Banner", v, "variant", "eyebrow"), attr("title", String(v.title)), ...plain("Banner", v, "description"), when(v.actions, 'actions={<Button size="sm">Probar ahora</Button>}'), when(v.onDismiss, "onDismiss={close}")]),
  },
  Toast: {
    start: { message: "Pago programado.", status: "success" },
    offers: { action: flag("action", "Adds one action, such as undo") },
    wide: true,
    note: () => "The visual message on its own. On a screen you call useToast, which shows and removes it.",
    render: (v, set) => closed(v, v.action) ?? <ToastMessage message={String(v.message)} status={v.status as "neutral" | "success" | "warning" | "critical"} actionLabel={v.action ? "Deshacer" : undefined} onAction={() => set("dismissed", true)} />,
    code: (v) =>
      `const toast = useToast();\n\ntoast({\n  message: ${JSON.stringify(v.message)},${v.status !== "neutral" ? `\n  status: "${v.status}",` : ""}${v.action ? '\n  action: { label: "Deshacer", onClick: undo },' : ""}\n});`,
  },
  StatCard: {
    start: { label: "Saldo disponible", value: "$485,320.18", meta: "Cuenta Lumen •• 4417", insight: "top-right" },
    offers: {
      meta: text("meta", "A line under the figure"),
      aside: flag("aside", "A tag next to the label"),
      footer: flag("footer", "A progress bar at the foot"),
      actions: flag("actions", "A button under the figure"),
      insight: choice("insight", "The corner where the light sits", corners),
    },
    wide: true,
    render: (v) => (
      <StatCard
        label={String(v.label)}
        value={String(v.value)}
        valueSuffix={String(v.valueSuffix) || undefined}
        meta={String(v.meta) || undefined}
        aside={v.aside ? <Tag status="critical" variant="glass">+12%</Tag> : undefined}
        footer={v.footer ? <ProgressBar label="Línea utilizada" value={76} /> : undefined}
        actions={v.actions ? <Button variant="secondary" size="sm" iconStart={Wallet}>Agregar fondos</Button> : undefined}
        insight={{ focus: v.insight as InsightFocus }}
      />
    ),
    code: (v) =>
      element("StatCard", [
        attr("label", String(v.label)),
        attr("value", String(v.value)),
        ...plain("StatCard", v, "valueSuffix", "meta"),
        when(v.aside, 'aside={<Tag status="critical" variant="glass">+12%</Tag>}'),
        when(v.footer, 'footer={<ProgressBar label="Línea utilizada" value={76} />}'),
        when(v.actions, 'actions={<Button variant="secondary" size="sm">Agregar fondos</Button>}'),
        `insight={{ focus: "${v.insight}" }}`,
      ]),
  },
  BarChart: {
    start: { title: "Gasto por mes", data: "6 meses", activeIndex: "5" },
    offers: { data: choice("data", "How many months", ["3 meses", "6 meses"]), format: "writes each amount" },
    wide: true,
    render: (v) => {
      const data = months.slice(-count(v.data));
      return (
        <BarChart
          title={String(v.title)}
          data={data}
          format={thousands}
          activeIndex={num(v.activeIndex, data.length - 1, 0, data.length - 1)}
          size={v.size as Size}
          summary={Boolean(v.summary)}
          tooltip={Boolean(v.tooltip)}
          explore={Boolean(v.explore)}
        />
      );
    },
    code: (v) => element("BarChart", [attr("title", String(v.title)), "data={months}", "format={formatMoney}", `activeIndex={${num(v.activeIndex)}}`, ...plain("BarChart", v, "size", "summary", "tooltip", "explore")]),
  },
  Table: {
    start: { caption: "Últimas transacciones", rows: "3 filas", columns: "2 columnas" },
    offers: {
      columns: choice("columns", "With or without the amount", ["1 columna", "2 columnas"]),
      rows: choice("rows", "How many records", ["2 filas", "3 filas", "4 filas"]),
      rowKey: "tells the rows apart",
    },
    wide: true,
    note: (v) => (v.stacked ? "Rows stack only in a window of 720 px or less." : undefined),
    render: (v) => (
      <Table
        caption={String(v.caption)}
        captionHidden={Boolean(v.captionHidden)}
        stacked={Boolean(v.stacked)}
        rowKey={(r) => r.name}
        rows={rows.slice(0, count(v.rows))}
        columns={[
          { key: "name", header: "Comercio", stack: "title" as const, render: (r: (typeof rows)[number]) => r.name },
          { key: "amount", header: "Monto", align: "end" as const, stack: "value" as const, render: (r: (typeof rows)[number]) => r.amount },
        ].slice(0, count(v.columns))}
      />
    ),
    code: (v) => element("Table", [attr("caption", String(v.caption)), ...plain("Table", v, "captionHidden"), "columns={columns}", "rows={transactions}", "rowKey={(row) => row.id}", ...plain("Table", v, "stacked")]),
  },
  SummaryList: {
    start: { items: "3 filas" },
    offers: { items: choice("items", "How many rows; the third is the total", ["2 filas", "3 filas"]) },
    wide: true,
    render: (v) => <SummaryList items={summary.slice(0, count(v.items))} />,
    code: () => element("SummaryList", ["items={amounts}"]),
  },
  SummaryRow: {
    start: { label: "Total", value: "$18,336.40" },
    offers: { value: text("value", "The figure or text") },
    wide: true,
    render: (v) => (
      <dl className="summary-list">
        <SummaryRow label={String(v.label)} value={String(v.value)} emphasis={Boolean(v.emphasis)} />
      </dl>
    ),
    code: (v) => element("SummaryRow", [attr("label", String(v.label)), attr("value", String(v.value)), ...plain("SummaryRow", v, "emphasis")]),
  },
  ProgressMeter: {
    start: { label: "Línea de crédito", valueText: "$380,000 de $500,000", value: "76" },
    wide: true,
    render: (v) => <ProgressMeter label={String(v.label)} valueText={String(v.valueText)} value={num(v.value)} max={num(v.max, 100, 1)} />,
    code: (v) => element("ProgressMeter", [attr("label", String(v.label)), attr("valueText", String(v.valueText)), `value={${num(v.value)}}`, num(v.max, 100, 1) !== 100 && `max={${num(v.max, 100, 1)}}`]),
  },
  ProgressBar: {
    start: { label: "Línea de crédito utilizada", value: "76" },
    wide: true,
    render: (v) => <ProgressBar label={String(v.label)} value={num(v.value)} max={num(v.max, 100, 1)} valueText={String(v.valueText) || undefined} />,
    code: (v) => element("ProgressBar", [attr("label", String(v.label)), `value={${num(v.value)}}`, num(v.max, 100, 1) !== 100 && `max={${num(v.max, 100, 1)}}`, ...plain("ProgressBar", v, "valueText")]),
  },
  TaskList: {
    start: { tasks: "3 pendientes" },
    offers: { tasks: choice("tasks", "How many", ["1 pendientes", "2 pendientes", "3 pendientes"]) },
    wide: true,
    render: (v) => <TaskList tasks={tasks.slice(0, count(v.tasks))} />,
    code: () => element("TaskList", ["tasks={tasks}"]),
  },
  SectionCard: {
    start: { title: "Pendientes", action: true, children: "Tienes 3 pagos por aprobar." },
    offers: {
      action: flag("action", "A link in the header"),
      figures: flag("figures", "Key figures under the title"),
      children: text("children", "What the card holds"),
    },
    wide: true,
    render: (v) => (
      <SectionCard
        title={String(v.title)}
        action={v.action ? <ButtonLink href="#library">Ver todos</ButtonLink> : undefined}
        figures={v.figures ? [{ label: "Total", value: "$18,336.40" }, { label: "Promedio", value: "$6,112.13" }] : undefined}
        body={v.body as "padded" | "flush"}
      >
        {String(v.children)}
      </SectionCard>
    ),
    code: (v) =>
      element("SectionCard", [attr("title", String(v.title)), when(v.action, 'action={<ButtonLink href="#/pagos">Ver todos</ButtonLink>}'), when(v.figures, "figures={figures}"), ...plain("SectionCard", v, "body")], child(String(v.children))),
  },
  Card: {
    wide: true,
    render: (v) => (
      <Card as={v.as as "div" | "section" | "article" | "aside"} padding={v.padding as "none" | "md" | "lg"} variant={v.variant as "default" | "insight"}>
        <div className="lib__stack">
          <strong>Pago programado</strong>
          <span>Se envía el 05 nov 2026</span>
        </div>
      </Card>
    ),
    code: (v) => element("Card", plain("Card", v, "as", "padding", "variant"), "Pago programado"),
  },
  FileItem: {
    start: { name: "factura-lumbre.pdf", status: "success", size: "248000" },
    offers: { status: choice("status", "How the upload went", ["uploading", "success", "warning", "invalid"]), onRemove: flag("onRemove", "Shows the remove button") },
    wide: true,
    render: (v, set) => closed(v, v.onRemove) ?? (
      <ul className="lib__files">
        <FileItem name={String(v.name)} status={v.status as FileStatus} size={String(v.size) ? num(v.size) : undefined} message={String(v.message) || undefined} onRemove={v.onRemove ? () => set("dismissed", true) : undefined} />
      </ul>
    ),
    code: (v) => element("FileItem", [attr("name", String(v.name)), attr("status", String(v.status)), Boolean(v.size) && `size={${num(v.size)}}`, ...plain("FileItem", v, "message"), when(v.onRemove, "onRemove={remove}")]),
  },
  FileViewer: {
    start: { kind: "xml" },
    offers: {
      src: "the address of the file",
      kind: choice("kind", "What the file is", ["xml", "image", "pdf"]),
      header: flag("header", "A line above the file"),
    },
    wide: true,
    render: (v) => (
      <FileViewer
        kind={v.kind as "pdf" | "image" | "xml"}
        src={v.kind === "pdf" ? "/invoices/invoice-a-papeleria-lumbre.pdf" : v.kind === "image" ? "/invoices/blurry-photo.jpg" : ""}
        fileName={v.kind === "image" ? "blurry-photo.jpg" : `factura.${v.kind}`}
        text={'<cfdi:Comprobante Total="18336.40">'}
        state={v.state as "loading" | "ready" | "error"}
        reading={Boolean(v.reading)}
        header={v.header ? <Tag>Factura</Tag> : undefined}
      />
    ),
    code: (v) => element("FileViewer", ["src={url}", attr("kind", String(v.kind)), "fileName={name}", ...plain("FileViewer", v, "state", "reading"), when(v.header, "header={<Tag>Factura</Tag>}")]),
  },
  Accordion: {
    start: { items: "2 secciones" },
    offers: { items: choice("items", "How many sections", ["2 secciones", "3 secciones"]) },
    wide: true,
    render: (v) => <Accordion items={folds.slice(0, count(v.items))} />,
    code: () => element("Accordion", ["items={sections}"]),
  },
  Spinner: {
    render: (v) => <Spinner size={v.size as Size} label={String(v.label) || null} />,
    code: (v) => element("Spinner", [...plain("Spinner", v, "size"), v.label === "" ? "label={null}" : plain("Spinner", v, "label")[0]]),
  },
  Skeleton: {
    wide: true,
    render: (v) => <Skeleton shape={v.shape as "text" | "control" | "circle"} width={String(v.width) || undefined} height={String(v.height) || undefined} />,
    code: (v) => element("Skeleton", plain("Skeleton", v, "shape", "width", "height")),
  },
};
