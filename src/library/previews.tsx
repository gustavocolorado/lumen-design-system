/* The picture of each component in the library: the real component with sample content, not an image of it. */
import type { ReactNode } from "react";
import { MoreHorizontal } from "lucide-react";
import { Button, Checkbox, CurrencyInput, IconButton, Input, ProgressBar, Radio, Select, Tag, Toggle } from "../components/atoms";
import { Count } from "../components/atoms/Count";
import { Alert, CheckboxField, Field, ProgressMeter, RadioCard, RadioCardGroup, RadioField, SectionCard, SegmentedControl, StatCard, SummaryList, Switch, Tabs, ToastMessage, MultiSelect } from "../components/molecules";
import { Banner, BarChart, FileUpload, Table, TaskList } from "../components/organisms";
import { months, thousands } from "./sample";
import { morePreviews } from "./previews-rest";

export type Preview = {
  node: ReactNode;
  /** The width a full-width component is drawn at before it is scaled to the tile. Left out, it hugs its content. */
  width?: "medium" | "large";
};

const none = () => {};
const rows = [["Uber", "$342.50"], ["Aeroméxico", "$6,480.00"]];

export const previews: Record<string, Preview> = {
  ...morePreviews,
  Button: { node: <Button>Pagar factura</Button> },
  IconButton: { node: <IconButton icon={MoreHorizontal} label="Muestra" size="md" /> },
  Field: { node: <Field label="Proveedor">{(control) => <Input {...control} defaultValue="Transportes Cerro Alto" />}</Field>, width: "medium" },
  Input: { node: <Input aria-label="Muestra" defaultValue="TCA210407Q52" /> },
  Select: { node: <Select aria-label="Muestra" defaultValue="12"><option value="12">Últimos 12 meses</option></Select> },
  MultiSelect: { node: <MultiSelect label="Cuentas" emptyText="Todas las cuentas" options={[{ value: "a", label: "Cuenta Lumen" }]} value={["a"]} onChange={none} />, width: "medium" },
  CurrencyInput: { node: <CurrencyInput aria-label="Muestra" value={18336.4} onValueChange={none} /> },
  FileUpload: { node: <FileUpload accept={["pdf"]} maxBytes={1} hint="PDF o XML. Máximo 10 MB." onSelect={none} onReject={none} />, width: "medium" },
  RadioCard: { node: <RadioCard name="library-preview-card" value="a" title="Cuenta Lumen" description="Disponible hoy" checked onChange={none} />, width: "medium" },
  RadioCardGroup: {
    node: <RadioCardGroup legend="Paga desde" value="a" onChange={none} options={[{ value: "a", title: "Cuenta Lumen" }, { value: "b", title: "Línea de crédito" }]} />,
    width: "medium",
  },
  StatCard: { node: <StatCard label="Saldo disponible" value="$485,320.18" insight={{ focus: "top-right" }} />, width: "large" },
  BarChart: { node: <BarChart title="Muestra" size="sm" data={months} activeIndex={months.length - 1} format={thousands} />, width: "large" },
  Table: {
    node: (
      <Table
        caption="Muestra"
        captionHidden
        rowKey={(r) => r[0]}
        rows={rows}
        columns={[{ key: "m", header: "Comercio", render: (r) => r[0] }, { key: "a", header: "Monto", align: "end", render: (r) => r[1] }]}
      />
    ),
    width: "large",
  },
  SummaryList: { node: <SummaryList items={[{ label: "Subtotal", value: "$15,807.24" }, { label: "Total", value: "$18,336.40" }]} />, width: "medium" },
  ProgressMeter: { node: <ProgressMeter label="Crédito utilizado" valueText="$380K de $500K" value={76} />, width: "medium" },
  ProgressBar: { node: <ProgressBar label="Muestra" value={76} />, width: "medium" },
  TaskList: { node: <TaskList tasks={[{ id: "1", title: "Pagar a Cerro Alto", detail: "Vence 05 nov 2026", status: "Por pagar", tone: "warning" }]} />, width: "large" },
  SectionCard: { node: <SectionCard title="Gasto por mes" figures={[{ label: "Total", value: "$1,284,560.40" }]}>Gráfica</SectionCard>, width: "large" },
  Tag: { node: <Tag status="success">Pagada</Tag> },
  Count: { node: <span className="lib__figure"><Count value="$18,336.40" /></span> },
  Banner: { node: <Banner eyebrow="Novedad" title="Lumen ya lee tus facturas" />, width: "large" },
  Alert: { node: <Alert status="critical" title="No pudimos leer la factura" />, width: "medium" },
  Toast: { node: <ToastMessage status="success" message="Pago programado." />, width: "medium" },
  Switch: { node: <Switch label="Modo oscuro" checked onToggle={none} /> },
  Toggle: { node: <Toggle checked /> },
  Checkbox: { node: <Checkbox aria-label="Muestra" checked onChange={none} /> },
  CheckboxField: { node: <CheckboxField label="Guardar proveedor" checked onChange={none} /> },
  Radio: { node: <Radio aria-label="Muestra" name="library-preview-radio" checked onChange={none} /> },
  RadioField: { node: <RadioField label="Pago único" name="library-preview-radio-field" checked onChange={none} /> },
  Tabs: { node: <Tabs label="Muestra" value="a" onChange={none} items={[{ id: "a", label: "Pagos" }, { id: "b", label: "Gastos" }]} /> },
  SegmentedControl: { node: <SegmentedControl legend="Muestra" value="a" onChange={none} segments={[{ value: "a", label: "Mes" }, { value: "b", label: "Año" }]} /> },
};
