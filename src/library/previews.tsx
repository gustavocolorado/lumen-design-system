/* The picture of each component in the library: the real component with sample content, not an image of it. */
import type { ReactNode } from "react";
import { Checkbox, ProgressBar, Radio, Tag, Toggle } from "../components/atoms";
import { Count } from "../components/atoms/Count";
import { Alert, CheckboxField, ProgressMeter, RadioField, SectionCard, SegmentedControl, StatCard, SummaryList, Switch, Tabs, ToastMessage } from "../components/molecules";
import { Banner, BarChart, Table, TaskList } from "../components/organisms";
import { months, thousands } from "./sample";

export type Preview = {
  node: ReactNode;
  /** Full-width components are drawn smaller so they fit the tile. */
  wide?: boolean;
  /** Tall ones are drawn smaller still. */
  tall?: boolean;
};

const none = () => {};
const rows = [["Uber", "$342.50"], ["Aeroméxico", "$6,480.00"]];

export const previews: Record<string, Preview> = {
  StatCard: { node: <StatCard label="Saldo disponible" value="$485,320.18" insight={{ focus: "top-right" }} />, wide: true, tall: true },
  BarChart: { node: <BarChart title="Muestra" size="sm" data={months} activeIndex={months.length - 1} format={thousands} />, wide: true, tall: true },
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
    wide: true,
  },
  SummaryList: { node: <SummaryList items={[{ label: "Subtotal", value: "$15,807.24" }, { label: "Total", value: "$18,336.40" }]} />, wide: true },
  ProgressMeter: { node: <ProgressMeter label="Crédito utilizado" valueText="$380K de $500K" value={76} />, wide: true },
  ProgressBar: { node: <ProgressBar label="Muestra" value={76} />, wide: true },
  TaskList: { node: <TaskList tasks={[{ id: "1", title: "Pagar a Cerro Alto", detail: "Vence 05 nov 2026", status: "Por pagar", tone: "warning" }]} />, wide: true, tall: true },
  SectionCard: { node: <SectionCard title="Gasto por mes" figures={[{ label: "Total", value: "$1,284,560.40" }]}>Gráfica</SectionCard>, wide: true, tall: true },
  Tag: { node: <Tag status="success">Pagada</Tag> },
  Count: { node: <span className="lib__figure"><Count value="$18,336.40" /></span> },
  Banner: { node: <Banner eyebrow="Novedad" title="Lumen ya lee tus facturas" />, wide: true },
  Alert: { node: <Alert status="critical" title="No pudimos leer la factura" />, wide: true },
  Toast: { node: <ToastMessage status="success" message="Pago programado." />, wide: true },
  Switch: { node: <Switch label="Modo oscuro" checked onToggle={none} /> },
  Toggle: { node: <Toggle checked /> },
  Checkbox: { node: <Checkbox aria-label="Muestra" checked onChange={none} /> },
  CheckboxField: { node: <CheckboxField label="Guardar proveedor" checked onChange={none} /> },
  Radio: { node: <Radio aria-label="Muestra" name="library-preview-radio" checked onChange={none} /> },
  RadioField: { node: <RadioField label="Pago único" name="library-preview-radio-field" checked onChange={none} /> },
  Tabs: { node: <Tabs label="Muestra" value="a" onChange={none} items={[{ id: "a", label: "Pagos" }, { id: "b", label: "Gastos" }]} /> },
  SegmentedControl: { node: <SegmentedControl legend="Muestra" value="a" onChange={none} segments={[{ value: "a", label: "Mes" }, { value: "b", label: "Año" }]} /> },
};
