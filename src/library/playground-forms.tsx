/* Fields and choices. Sample copy is in Spanish, like the product. */
import { useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { Checkbox, ConfidenceMarker, CurrencyInput, Icon, Input, Radio, Select, Toggle, type ControlStatus } from "../components/atoms";
import { CheckboxField, Field, MultiSelect, RadioCard, RadioCardGroup, RadioField, Switch, type FieldStatus } from "../components/molecules";
import { FileUpload } from "../components/organisms";
import { attr, choice, element, flag, num, plain, text, when, type Config, type SetValue, type Values } from "./playground-kit";

type Size = "sm" | "md" | "lg";

const statuses = [
  { value: "pending", label: "Por pagar" },
  { value: "overdue", label: "Vencidas" },
  { value: "paid", label: "Pagadas" },
];
const accounts = [
  { value: "Cuenta Lumen", title: "Cuenta Lumen", description: "Disponible hoy" },
  { value: "Línea de crédito", title: "Línea de crédito", description: "Se paga en 30 días" },
  { value: "Otra cuenta", title: "Otra cuenta", description: "Tarda un día hábil" },
];

/** The list keeps its own choices: they aren't something to type in a control. */
function Chosen({ label, emptyText, hint, clearLabel, count }: { label: string; emptyText: string; hint: string; clearLabel: string; count: number }) {
  const [value, setValue] = useState<string[]>([]);
  return <MultiSelect label={label} emptyText={emptyText} hint={hint || undefined} clearLabel={clearLabel || undefined} options={statuses.slice(0, count)} value={value} onChange={setValue} />;
}

/** A radio only lets go when another of its group is chosen, so the example brings a second one. */
const pair = (children: ReactNode) => <div className="play__pair">{children}</div>;
const second = "A second radio of the same group, so the choice can move as on a screen.";
/** What was typed in the example is kept with the values, so Reset clears it too. */
const amount = (typed: Values[string] | undefined) => (typed === undefined ? 18336.4 : typed === "" ? null : Number(typed));
const typedAmount = (set: SetValue) => (n: number | null) => set("typed", n === null ? "" : String(n));

const controlFor = {
  Input: (control: object) => <Input {...control} defaultValue="TCA210407Q52" />,
  Select: (control: object) => (
    <Select {...control} defaultValue="30">
      <option value="30">30 días</option>
      <option value="60">60 días</option>
    </Select>
  ),
  CurrencyInput: (control: object, v: Values, set: SetValue) => <CurrencyInput {...control} value={amount(v.typed)} onValueChange={typedAmount(set)} />,
};
const controlCode = {
  Input: "<Input {...control} />",
  Select: '<Select {...control}>\n  <option value="30">30 días</option>\n</Select>',
  CurrencyInput: "<CurrencyInput {...control} value={total} onValueChange={setTotal} />",
};

export const formPlaygrounds: Record<string, Config> = {
  Field: {
    start: { label: "RFC del proveedor", helper: "12 o 13 caracteres", children: "Input" },
    offers: {
      helper: text("helper", "Help under the field"),
      message: text("message", "What the status is about"),
      labelAddon: flag("labelAddon", "Shows how Lumen got the value"),
      children: choice("children", "The control inside", Object.keys(controlFor)),
    },
    wide: true,
    render: (v, set) => (
      <Field
        label={String(v.label)}
        helper={String(v.helper) || undefined}
        message={String(v.message) || undefined}
        status={v.status as FieldStatus}
        required={Boolean(v.required)}
        labelAddon={v.labelAddon ? <ConfidenceMarker provenance="read" /> : undefined}
      >
        {(control) => controlFor[v.children as keyof typeof controlFor](control, v, set)}
      </Field>
    ),
    code: (v) =>
      element(
        "Field",
        [attr("label", String(v.label)), ...plain("Field", v, "helper", "message", "status", "required"), when(v.labelAddon, 'labelAddon={<ConfidenceMarker provenance="read" />}')],
        `{(control) => (\n  ${controlCode[v.children as keyof typeof controlCode].replace(/\n/g, "\n  ")}\n)}`,
      ),
  },
  Input: {
    offers: { prefix: text("prefix", "Text before the value, such as $"), suffix: text("suffix", "Text after the value, such as MXN") },
    wide: true,
    render: (v) => (
      <Input
        aria-label="RFC del proveedor"
        defaultValue="TCA210407Q52"
        controlSize={v.controlSize as Size}
        status={v.status as ControlStatus}
        prefix={String(v.prefix) || undefined}
        suffix={String(v.suffix) || undefined}
        readOnly={Boolean(v.readOnly)}
      />
    ),
    code: (v) => element("Input", ['aria-label="RFC del proveedor"', ...plain("Input", v, "controlSize", "status", "prefix", "suffix", "readOnly")]),
  },
  Select: {
    start: { children: "3 opciones" },
    offers: { children: choice("children", "How many options", ["2 opciones", "3 opciones"]) },
    wide: true,
    render: (v) => (
      <Select aria-label="Estatus" controlSize={v.controlSize as Size} status={v.status as ControlStatus}>
        {statuses.slice(0, parseInt(String(v.children), 10)).map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </Select>
    ),
    code: (v) =>
      element(
        "Select",
        ['aria-label="Estatus"', ...plain("Select", v, "controlSize", "status")],
        statuses.slice(0, parseInt(String(v.children), 10)).map((s) => `<option value="${s.value}">${s.label}</option>`).join("\n"),
      ),
  },
  MultiSelect: {
    start: { label: "Estatus", emptyText: "Todos", options: "3 opciones" },
    offers: { options: choice("options", "How many options", ["2 opciones", "3 opciones"]), value: "choose in the example", onChange: "the example keeps the choices" },
    wide: true,
    render: (v) => <Chosen label={String(v.label)} emptyText={String(v.emptyText)} hint={String(v.hint)} clearLabel={String(v.clearLabel)} count={parseInt(String(v.options), 10)} />,
    code: (v) =>
      element("MultiSelect", [attr("label", String(v.label)), attr("emptyText", String(v.emptyText)), ...plain("MultiSelect", v, "hint", "clearLabel"), "options={statuses}", "value={chosen}", "onChange={setChosen}"]),
  },
  CurrencyInput: {
    start: { value: "18336.40" },
    offers: { onValueChange: "type in the example" },
    wide: true,
    render: (v, set) => (
      <CurrencyInput aria-label="Total" value={String(v.value) ? num(v.value) : null} onValueChange={(n) => set("value", n === null ? "" : String(n))} currency={String(v.currency) || "MXN"} controlSize={v.controlSize as Size} />
    ),
    code: (v) => element("CurrencyInput", ['aria-label="Total"', "value={total}", "onValueChange={setTotal}", ...plain("CurrencyInput", v, "currency", "controlSize")]),
  },
  FileUpload: {
    start: { accept: "PDF y XML", maxBytes: "10485760", hint: "PDF o XML. Máximo 10 MB." },
    offers: {
      accept: choice("accept", "The kinds of file", ["PDF y XML", "Solo imágenes"]),
      onSelect: "it receives the file",
      onReject: "it receives why not",
      children: "content under the zone",
    },
    wide: true,
    note: (v) => (v.received ? `${v.received} The example doesn't keep or send the file.` : "The example doesn't keep or send the file."),
    render: (v, set) => (
      <FileUpload accept={v.accept === "Solo imágenes" ? ["jpg", "png"] : ["pdf", "xml"]} maxBytes={num(v.maxBytes, 10485760)} hint={String(v.hint)} onSelect={(file) => set("received", `Received ${file.name}.`)} onReject={(file, reason) => set("received", `Rejected ${file.name}: wrong ${reason}.`)} disabled={Boolean(v.disabled)} />
    ),
    code: (v) =>
      element("FileUpload", [
        v.accept === "Solo imágenes" ? 'accept={["jpg", "png"]}' : 'accept={["pdf", "xml"]}',
        `maxBytes={${num(v.maxBytes, 10485760)}}`,
        attr("hint", String(v.hint)),
        "onSelect={read}",
        "onReject={explain}",
        when(v.disabled, "disabled"),
      ]),
  },
  RadioCard: {
    start: { title: "Cuenta Lumen", description: "Disponible hoy", checked: true },
    offers: { aside: text("aside", "A short value at the end") },
    wide: true,
    note: () => second,
    render: (v, set) =>
      pair(
        <>
          <RadioCard
            name="play-card"
            value="a"
            title={String(v.title)}
            description={String(v.description) || undefined}
            aside={String(v.aside) || undefined}
            checked={Boolean(v.checked)}
            disabled={Boolean(v.disabled)}
            onChange={() => set("checked", true)}
          />
          <RadioCard name="play-card" value="b" title="Línea de crédito" description="Se paga en 30 días" checked={!v.checked} onChange={() => set("checked", false)} />
        </>,
      ),
    code: (v) =>
      element("RadioCard", ['name="cuenta"', 'value="lumen"', attr("title", String(v.title)), ...plain("RadioCard", v, "description", "aside"), `checked={${v.checked}}`, when(v.disabled, "disabled"), "onChange={setAccount}"]),
  },
  RadioCardGroup: {
    start: { legend: "Paga desde", options: "2 opciones" },
    offers: {
      options: choice("options", "How many cards", ["2 opciones", "3 opciones"]),
      value: choice("value", "The chosen card", accounts.map((a) => a.value)),
      onChange: "choose in the example",
    },
    wide: true,
    render: (v, set) => (
      <RadioCardGroup legend={String(v.legend)} name="play-group" value={String(v.value)} onChange={(value) => set("value", value)} options={accounts.slice(0, parseInt(String(v.options), 10))} />
    ),
    code: (v) => element("RadioCardGroup", [attr("legend", String(v.legend)), "options={accounts}", "value={account}", "onChange={setAccount}"]),
  },
  Switch: {
    start: { label: "Modo oscuro", checked: true },
    offers: { onToggle: "move it in the example", icon: flag("icon", "A sun or a moon in the thumb") },
    note: (v) => (v.tone === "nav" ? "nav uses the colors of the side navigation, so it sits on that surface." : undefined),
    render: (v, set) => {
      const control = (
        <Switch
          label={String(v.label)}
          checked={Boolean(v.checked)}
          onToggle={() => set("checked", !v.checked)}
          tone={v.tone as "page" | "nav"}
          icon={v.icon ? <Icon icon={v.checked ? Moon : Sun} size="sm" /> : undefined}
          stateText={String(v.stateText) || undefined}
          disabled={Boolean(v.disabled)}
        />
      );
      return v.tone === "nav" ? <div className="lib__nav-surface">{control}</div> : control;
    },
    code: (v) =>
      element("Switch", [attr("label", String(v.label)), `checked={${v.checked}}`, "onToggle={toggle}", ...plain("Switch", v, "tone"), when(v.icon, 'icon={<Icon icon={Moon} size="sm" />}'), ...plain("Switch", v, "stateText", "disabled")]),
  },
  Toggle: {
    start: { checked: true },
    offers: { icon: flag("icon", "A sun or a moon in the thumb") },
    note: () => "Only the track. The example makes it operable; on a screen use a Switch, which does that and names it.",
    render: (v, set) => {
      const track = <Toggle checked={Boolean(v.checked)} tone={v.tone as "page" | "nav"} icon={v.icon ? <Icon icon={v.checked ? Moon : Sun} size="sm" /> : undefined} disabled={Boolean(v.disabled)} />;
      const press = (
        <button type="button" role="switch" aria-checked={Boolean(v.checked)} aria-label="Muestra" className="play__press" disabled={Boolean(v.disabled)} onClick={() => set("checked", !v.checked)}>
          {track}
        </button>
      );
      return v.tone === "nav" ? <div className="lib__nav-surface">{press}</div> : press;
    },
    code: (v) => element("Toggle", [`checked={${v.checked}}`, ...plain("Toggle", v, "tone"), when(v.icon, 'icon={<Icon icon={Moon} size="sm" />}'), ...plain("Toggle", v, "disabled")]),
  },
  Checkbox: {
    start: { checked: true },
    offers: { onChange: "check it in the example" },
    render: (v, set) => (
      <Checkbox aria-label="Seleccionar factura" checked={Boolean(v.checked)} indeterminate={Boolean(v.indeterminate)} disabled={Boolean(v.disabled)} onChange={(e) => { set("checked", e.target.checked); set("indeterminate", false); }} />
    ),
    code: (v) => element("Checkbox", ['aria-label="Seleccionar factura"', `checked={${v.checked}}`, ...plain("Checkbox", v, "indeterminate", "disabled"), "onChange={select}"]),
  },
  CheckboxField: {
    start: { label: "Guardar proveedor", checked: true },
    render: (v, set) => (
      <CheckboxField
        label={String(v.label)}
        description={String(v.description) || undefined}
        checked={Boolean(v.checked)}
        indeterminate={Boolean(v.indeterminate)}
        disabled={Boolean(v.disabled)}
        onChange={(e) => {
          set("checked", e.target.checked);
          set("indeterminate", false);
        }}
      />
    ),
    code: (v) => element("CheckboxField", [attr("label", String(v.label)), ...plain("CheckboxField", v, "description"), `checked={${v.checked}}`, ...plain("CheckboxField", v, "indeterminate", "disabled"), "onChange={save}"]),
  },
  Radio: {
    start: { checked: true, name: "pago" },
    offers: { onChange: "choose it in the example" },
    note: () => second,
    render: (v, set) =>
      pair(
        <>
          <Radio aria-label="Pago único" name={`play-${v.name}`} checked={Boolean(v.checked)} disabled={Boolean(v.disabled)} onChange={() => set("checked", true)} />
          <Radio aria-label="Pago en parcialidades" name={`play-${v.name}`} checked={!v.checked} onChange={() => set("checked", false)} />
        </>,
      ),
    code: (v) => element("Radio", ['aria-label="Pago único"', attr("name", String(v.name)), `checked={${v.checked}}`, ...plain("Radio", v, "disabled"), "onChange={choose}"]),
  },
  RadioField: {
    start: { label: "Pago único", checked: true, name: "pago" },
    note: () => second,
    render: (v, set) =>
      pair(
        <>
          <RadioField
            label={String(v.label)}
            description={String(v.description) || undefined}
            name={`play-field-${v.name}`}
            checked={Boolean(v.checked)}
            disabled={Boolean(v.disabled)}
            onChange={() => set("checked", true)}
          />
          <RadioField label="Pago en parcialidades" name={`play-field-${v.name}`} checked={!v.checked} onChange={() => set("checked", false)} />
        </>,
      ),
    code: (v) => element("RadioField", [attr("label", String(v.label)), ...plain("RadioField", v, "description"), attr("name", String(v.name)), `checked={${v.checked}}`, ...plain("RadioField", v, "disabled"), "onChange={choose}"]),
  },
};
