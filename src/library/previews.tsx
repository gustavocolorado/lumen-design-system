/* The picture of each component in the library: the real component with sample content, not an image of it. */
import type { ReactNode } from "react";
import { Checkbox, Radio, Tag, Toggle } from "../components/atoms";
import { Count } from "../components/atoms/Count";
import { Alert, CheckboxField, RadioField, SegmentedControl, Switch, Tabs, ToastMessage } from "../components/molecules";
import { Banner } from "../components/organisms";

export type Preview = {
  node: ReactNode;
  /** Full-width components are drawn smaller so they fit the tile. */
  wide?: boolean;
};

const none = () => {};

export const previews: Record<string, Preview> = {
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
