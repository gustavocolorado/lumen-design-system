/*
 * Each component in context: what it is used for, not its variants. "product" marks a use that a screen of the case
 * has today; the rest are examples of where it would go. Amounts, names and copy follow the product's.
 */
import type { ReactNode } from "react";
import { Button, Checkbox, Radio, Tag, Toggle } from "../components/atoms";
import { Count } from "../components/atoms/Count";
import { Alert, CheckboxField, RadioField, SegmentedControl, Switch, Tabs, ToastMessage } from "../components/molecules";
import { Banner } from "../components/organisms";

export type Usage = {
  title: string;
  /** Where it is today, e.g. "Home, latest transactions". Left out for an example that no screen has yet. */
  product?: string;
  node: ReactNode;
};

const none = () => {};

export const usages: Record<string, Usage[]> = {
  Tag: [
    {
      title: "The status of a record in a list",
      product: "Home, latest transactions",
      node: (
        <div className="lib__row">
          <span>Aeroméxico</span>
          <Tag status="warning" variant="glass-light">Sin comprobante</Tag>
        </div>
      ),
    },
    {
      title: "What is happening to a document",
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
      title: "The key figure of a card",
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
      title: "Announcing something new at the top of a page",
      node: <Banner eyebrow="Novedad" title="Lumen ya lee tus facturas" description="Sube el PDF o el XML y revisa los datos." actions={<Button size="sm">Probar ahora</Button>} onDismiss={none} />,
    },
  ],
  Alert: [
    {
      title: "Something failed: what happened and what to do",
      product: "Pay invoice, a file that can't be read",
      node: (
        <Alert status="critical" title="Este archivo no es una factura" action={<Button size="sm">Subir otro archivo</Button>}>
          Parece una cotización. Pídele al proveedor la factura (CFDI) y súbela aquí.
        </Alert>
      ),
    },
    {
      title: "A warning before going on",
      product: "Pay invoice, review",
      node: <Alert status="warning" title="Revisa 2 datos antes de continuar">Selecciónalos en la lista de arriba para ir directo a cada uno.</Alert>,
    },
  ],
  Toast: [
    {
      title: "A file was rejected",
      product: "Pay invoice, upload",
      node: <ToastMessage status="critical" message="foto.heic no es PDF, XML, JPG ni PNG." />,
    },
    {
      title: "An action worked and can be undone",
      node: <ToastMessage status="success" message="Pago programado." actionLabel="Deshacer" />,
    },
  ],
  Switch: [
    {
      title: "Accessibility settings that apply at once",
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
      title: "The moving part inside a Switch",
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
      title: "Selecting rows of a list",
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
      title: "Picking extras before confirming",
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
      title: "Inside an option that has its own content",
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
      title: "One answer out of a short list",
      node: (
        <div className="lib__stack">
          <RadioField label="Pagar hoy" name="library-use-field" checked onChange={none} />
          <RadioField label="Programar el pago" description="Se envía en la fecha que elijas" name="library-use-field" checked={false} onChange={none} />
        </div>
      ),
    },
  ],
  Tabs: [
    {
      title: "Switching between cases on the same page",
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
      title: "Changing how the same content is seen",
      product: "Before and after",
      node: <SegmentedControl size="sm" legend="Comparison mode" value="a" onChange={none} segments={[{ value: "a", label: "Split" }, { value: "b", label: "Compare" }]} />,
    },
  ],
};
