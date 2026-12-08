/*
 * The ways of use added to reach the standard in coverage.ts. "product" is only set for what a screen of the case
 * has today, and "proposed" for what no screen has.
 */
import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Download, Maximize2, Minimize2, MoreHorizontal, Search, X } from "lucide-react";
import { AILightChip, Button, ButtonLink, Card, Checkbox, ConfidenceMarker, CurrencyInput, Halo, Icon, IconBadge, IconButton, Input, LumenMark, ProgressBar, Select, Skeleton, Spinner, Tag, ThemeScope } from "../components/atoms";
import { Count } from "../components/atoms/Count";
import { Accordion, AIField, Alert, CheckboxField, Field, FileItem, MultiSelect, PageHeader, ProgressMeter, RadioCardGroup, RadioField, ReadingRing, SectionCard, SegmentedControl, StatCard, Stepper, StoryTimeline, SummaryList, Switch, Tabs, ToastMessage } from "../components/molecules";
import { AILightCard, Banner, BarChart, FileUpload, FileViewer, ReadingProgress, SideNav, Table, TaskList, TopBar, ValidationSummary, type Task } from "../components/organisms";
import type { Kind } from "./coverage";
import { months, thousands } from "./sample";
import { beats, insights, none, reading, steps } from "./sample-rest";
import type { Usage } from "./usages";

type Extra = Pick<Usage, "product" | "proposed">;
const use = (kind: Kind, title: string, note: string, node: ReactNode, extra: Extra = {}): Usage => ({ kind, title, note, node, ...extra });
const proposal: Extra = { proposed: true };

const row = (...children: ReactNode[]) => <div className="lib__row lib__row--center">{children}</div>;
const end = (...children: ReactNode[]) => <div className="lib__row lib__row--end">{children}</div>;
const stack = (...children: ReactNode[]) => <div className="lib__stack lib__stack--fill">{children}</div>;
const onSurface = (node: ReactNode) => <Card padding="md">{node}</Card>;

const statuses = [{ value: "pending", label: "Por pagar" }, { value: "overdue", label: "Vencidas" }, { value: "paid", label: "Pagadas" }];
const task: Task = { id: "1", title: "Pagar factura de Cerro Alto", detail: "Vence 05 nov 2026", status: "Por pagar", tone: "warning" };
const files = (...children: ReactNode[]) => <ul className="lib__files">{children}</ul>;
const field = (label: string, value: string) => <Field key={label} label={label}>{(control) => <Input {...control} defaultValue={value} />}</Field>;
const money = (label: string, value: number) => <Field key={label} label={label}>{(control) => <CurrencyInput {...control} value={value} onValueChange={none} />}</Field>;
const rows = [{ name: "Uber", amount: "$342.50" }, { name: "Aeroméxico", amount: "$6,480.00" }];
const dialogPicture = (title: string, body: string, actions?: ReactNode) => (
  <div className="dialog__panel lib__dialog-picture">
    <div className="dialog__header"><span className="dialog__title">{title}</span><IconButton icon={X} label="Cerrar" size="md" /></div>
    <div className="dialog__body">{body}{actions}</div>
  </div>
);

export const addedUsages: Record<string, Usage[]> = {
  Button: [use("moment", "While it works", "A spinner replaces the label and the button keeps its width, so nothing jumps.", row(<Button key="a" loading>Pagar $18,336.40</Button>), proposal)],
  IconButton: [
    use("alone", "One action in a corner", "Closing is understood by its icon alone.", end(<IconButton key="a" icon={X} label="Cerrar" size="md" />), { product: "Alerts and toasts" }),
    use("group", "A small toolbar", "Related secondary actions, together.", end(<IconButton key="a" icon={Download} label="Descargar" size="md" />, <IconButton key="b" icon={Maximize2} label="Ampliar" size="md" />, <IconButton key="c" icon={MoreHorizontal} label="Más opciones" size="md" />)),
    use("moment", "After pressing it", "The icon and the name change to the way back.", row(<IconButton key="a" icon={Maximize2} label="Ampliar gráfica" size="md" />, <span key="b">→</span>, <IconButton key="c" icon={Minimize2} label="Reducir gráfica" size="md" />), { product: "Home, Gasto por mes" }),
  ],
  Field: [
    use("alone", "One question", "A label, the control and a line of help.", <Field label="Folio" helper="Como aparece en la factura">{(control) => <Input {...control} defaultValue="A-1042" />}</Field>),
    use("group", "A short form", "Fields one under the other, in the order they are read.", stack(field("Proveedor", "Transportes Cerro Alto"), field("RFC", "TCA210407Q52"))),
    use("inside", "In a section of a form", "The card names the group of fields.", <SectionCard title="Datos de la factura">{field("Folio", "A-1042")}</SectionCard>, { product: "Pay invoice, review" }),
    use("special", "Filled by Lumen", "A light ring until the person confirms or edits it.", <Field label="Total" aiLight="suggested">{(control) => <Input {...control} status="aiLight" defaultValue="$18,336.40" />}</Field>),
  ],
  Input: [
    use("alone", "A search box", "With no visible label it needs an accessible name.", <Input aria-label="Buscar" placeholder="Buscar" prefix={<Icon icon={Search} size="sm" />} />, { product: "Top bar" }),
    use("group", "A value and its unit", "An input next to the list that qualifies it.", row(<Input key="a" aria-label="Plazo" defaultValue="30" />, <Select key="b" aria-label="Unidad" defaultValue="d"><option value="d">días</option></Select>), proposal),
    use("moment", "Read but not changed", "Read only keeps the value readable and out of reach.", <Field label="RFC de tu empresa">{(control) => <Input {...control} readOnly defaultValue="ADE190214KH2" />}</Field>),
    use("special", "Suggested by Lumen", "aiLight marks a value Lumen filled and nobody changed.", <Input aria-label="Folio sugerido" status="aiLight" defaultValue="A-1042" />),
  ],
  Select: [
    use("alone", "One field of a form", "Inside a Field when the choice needs a label.", <Field label="Moneda">{(control) => <Select {...control} defaultValue="MXN"><option>MXN</option><option>USD</option></Select>}</Field>),
    use("group", "Filters side by side", "Each one narrows the same list.", row(<Select key="a" aria-label="Periodo" defaultValue="n"><option value="n">Noviembre</option></Select>, <Select key="b" aria-label="Estatus" defaultValue="t"><option value="t">Todos</option></Select>), proposal),
    use("moment", "Not available yet", "Disabled while it has nothing to offer; say why nearby.", <Field label="Cuenta" helper="Agrega una cuenta primero">{(control) => <Select {...control} disabled><option>Sin cuentas</option></Select>}</Field>, proposal),
  ],
  MultiSelect: [
    use("group", "Filters side by side", "Each one narrows the same list.", stack(<MultiSelect key="a" label="Estatus" emptyText="Todos" options={statuses} value={["pending", "overdue"]} onChange={none} />, <MultiSelect key="b" label="Cuentas" emptyText="Todas las cuentas" options={statuses} value={[]} onChange={none} />), proposal),
    use("inside", "Over a list, in its card", "Next to what it filters.", <SectionCard title="Facturas"><MultiSelect label="Estatus" emptyText="Todos" options={statuses} value={[]} onChange={none} /></SectionCard>, proposal),
    use("moment", "While choosing", "The list stays open and each change applies at once.", <div className="lib__stack lib__stack--fill lib__room"><MultiSelect open label="Estatus" emptyText="Todos" options={statuses} value={["pending"]} onChange={none} /></div>, proposal),
  ],
  CurrencyInput: [
    use("group", "The amounts of an invoice", "Aligned in a column so they can be added by eye.", stack(money("Subtotal", 15807.24), money("IVA", 2529.16), money("Total", 18336.4)), { product: "Pay invoice, review" }),
    use("inside", "In a card of totals", "The card says what the amounts belong to.", <SectionCard title="Importes">{money("Total", 18336.4)}</SectionCard>),
    use("moment", "It doesn't add up", "The message says what is wrong and what to do.", <Field label="Total" status="error" message="No coincide con la suma. Revísalo.">{(control) => <CurrencyInput {...control} status="error" value={18000} onValueChange={none} />}</Field>),
    use("special", "A foreign amount", "The currency code goes after the amount.", <Field label="Cargo">{(control) => <CurrencyInput {...control} currency="USD" value={750} onValueChange={none} />}</Field>),
  ],
  FileUpload: [
    use("group", "With the files received", "The list goes inside the zone, one row per file.", <FileUpload accept={["pdf"]} maxBytes={1} hint="PDF. Máximo 10 MB." onSelect={none} onReject={none}><FileItem name="factura.pdf" size={245760} status="success" /></FileUpload>),
    use("inside", "In the first step of a flow", "A card with the title of the step.", <SectionCard title="Sube la factura"><FileUpload accept={["pdf"]} maxBytes={1} hint="PDF o XML." onSelect={none} onReject={none} /></SectionCard>, { product: "Pay invoice, upload" }),
    use("moment", "While another file is read", "Disabled so a second file doesn't interrupt.", <FileUpload accept={["pdf"]} maxBytes={1} hint="Espera a que termine la lectura." onSelect={none} onReject={none} disabled />, proposal),
  ],
  RadioCardGroup: [
    use("inside", "A step of a payment", "The card titles the step, the legend names the choice.", <SectionCard title="Paga desde"><RadioCardGroup legend="Origen de los fondos" value="a" onChange={none} options={[{ value: "a", title: "Cuenta Lumen •• 4417" }]} /></SectionCard>, { product: "Pay invoice" }),
    use("moment", "One option can't be used", "It stays visible and says why.", <RadioCardGroup legend="Origen de los fondos" value="a" onChange={none} options={[{ value: "a", title: "Cuenta Lumen" }, { value: "b", title: "Línea de crédito", description: "Saldo insuficiente para esta factura", disabled: true }]} />, { product: "Pay invoice" }),
  ],
  StatCard: [
    use("group", "A set of key figures", "Same structure, so they compare at a glance: in a row on a wide screen, stacked on a phone.", stack(<StatCard key="a" label="Saldo disponible" value="$485,320.18" insight={{ focus: "top-right" }} />, <StatCard key="b" label="Gasto de noviembre" value="$1,284,560.40" insight={{ focus: "bottom-right" }} />), { product: "Home" }),
  ],
  BarChart: [use("inside", "In a card with its totals", "The card gives the title and the key figures; the chart, the shape.", <SectionCard title="Gasto por mes" figures={[{ label: "Total 6 meses", value: "$8,296,560.40" }]}><BarChart title="Gasto por mes" size="sm" data={months} activeIndex={5} format={thousands} /></SectionCard>, { product: "Home" })],
  Table: [
    use("group", "Rows that can be selected", "A checkbox per row, each named by its record.", <Table caption="Facturas" captionHidden stacked rowKey={(r) => r.name} rows={rows} columns={[{ key: "s", header: "Elegir", stack: "status", render: (r) => <Checkbox aria-label={`Elegir ${r.name}`} onChange={none} /> }, { key: "n", header: "Comercio", stack: "title", render: (r) => r.name }, { key: "a", header: "Monto", align: "end", stack: "value", render: (r) => r.amount }]} />, proposal),
    use("inside", "Edge to edge in a card", "The card's body is flush, so rows reach its borders.", <SectionCard title="Últimas transacciones" body="flush"><Table caption="Últimas transacciones" captionHidden stacked rowKey={(r) => r.name} rows={rows} columns={[{ key: "n", header: "Comercio", stack: "title", render: (r) => r.name }, { key: "a", header: "Monto", align: "end", stack: "value", render: (r) => r.amount }]} /></SectionCard>, { product: "Home" }),
  ],
  SummaryList: [
    use("inside", "The body of a confirmation", "The card asks the question; the list gives the facts.", <SectionCard title="Confirma el pago"><SummaryList items={[{ label: "Total a pagar", value: "$18,336.40", emphasis: true }]} /></SectionCard>, { product: "Pay invoice, confirm" }),
    use("moment", "A receipt once it is done", "The same pairs, now with what happened.", <SummaryList items={[{ label: "Estatus", value: <Tag status="success">Programado</Tag> }, { label: "Total", value: "$18,336.40", emphasis: true }]} />, proposal),
  ],
  ProgressMeter: [
    use("group", "Several limits", "Each meter keeps its own name and numbers.", stack(<ProgressMeter key="a" label="Crédito" valueText="$380K de $500K" value={76} />, <ProgressMeter key="b" label="Tarjetas activas" valueText="18 de 25" value={72} />), proposal),
    use("inside", "In a card", "When the card has no figure of its own.", <SectionCard title="Tu línea"><ProgressMeter label="Crédito utilizado" valueText="$380,000.00 de $500,000.00" value={76} /></SectionCard>, proposal),
    use("moment", "At the limit", "The numbers say it; color never says it alone.", <ProgressMeter label="Crédito utilizado" valueText="$500,000.00 de $500,000.00" value={100} />, proposal),
  ],
  ProgressBar: [
    use("alone", "On its own", "It needs an accessible name, since no text is next to it.", <div className="lib__fill"><ProgressBar label="Avance de la carga" value={40} /></div>, proposal),
    use("moment", "Complete", "Full, with the words that say it ended.", stack(<span key="a">Carga completa</span>, <ProgressBar key="b" label="Avance de la carga" value={100} />), proposal),
  ],
  TaskList: [use("inside", "In a card with a way to see all", "The card titles the list and links to the rest.", <SectionCard title="Pendientes" action={<ButtonLink href="#library">Ver todos</ButtonLink>}><TaskList tasks={[task]} /></SectionCard>, { product: "Home" })],
  SectionCard: [
    use("group", "Blocks of a page", "Each block has its title; space separates them.", stack(<SectionCard key="a" title="Gasto por mes">Gráfica</SectionCard>, <SectionCard key="b" title="Pendientes">Lista</SectionCard>), { product: "Home" }),
    use("special", "With key figures on top", "The totals come before the detail.", <SectionCard title="Gasto por mes" figures={[{ label: "Total", value: "$1,284,560.40" }, { label: "Promedio", value: "$214,093.40" }]}>Gráfica</SectionCard>, { product: "Home" }),
  ],
  // The labels, tones and variant are the product's: glass-light for statuses in lists, glass over a stat card.
  Tag: [
    use("alone", "One status", "One or two words. The words carry the meaning.", row(<Tag key="a" status="success" variant="glass-light">Conciliado</Tag>), { product: "Home, latest transactions" }),
    use("group", "The statuses of a list", "Each status keeps its color everywhere.", row(<Tag key="a" status="success" variant="glass-light">Conciliado</Tag>, <Tag key="b" status="warning" variant="glass-light">Sin comprobante</Tag>, <Tag key="c" status="critical" variant="glass-light">Vencido</Tag>, <Tag key="d" status="neutral" variant="glass-light">Pendiente</Tag>), { product: "Home, transactions and Pendientes" }),
    use("group", "A set of categories", "neutral, when the labels say what something is about and not how it is.", row(<Tag key="a">Tokens</Tag>, <Tag key="b">Accessibility</Tag>, <Tag key="c">Motion</Tag>), { product: "Welcome page" }),
    use("inside", "In a list of tasks", "At the end of each task, so the statuses line up.", <TaskList tasks={[task, { id: "2", title: "3 gastos sin comprobante", detail: "Equipo de Ventas", status: "Vencido", tone: "critical" }]} />, { product: "Home, Pendientes" }),
    use("inside", "A change over a stat card", "The sign and the comparison say it: color only reinforces. glass over the card's light.", <StatCard label="Gasto de noviembre" value="$1,284,560.40" insight={{ focus: "bottom-right" }} aside={<Tag status="critical" variant="glass">+12% vs. octubre</Tag>} />, { product: "Home, stat cards" }),
    use("special", "On Lumen's work", "aiLight for what Lumen is doing.", row(<Tag key="a" status="aiLight" variant="glass-light">Leyendo</Tag>), { product: "Pay invoice, reading" }),
    use("special", "With an icon", "An icon repeats the status for whoever scans by shape.", row(<Tag key="a" status="success" variant="glass-light" icon={CheckCircle2}>Conciliado</Tag>, <Tag key="b" status="warning" variant="glass-light" icon={AlertTriangle}>Por revisar</Tag>), proposal),
  ],
  Banner: [
    use("moment", "Until the person closes it", "With a close button, for news that can be dismissed.", <Banner title="Ahora puedes pagar en USD" onDismiss={none} />, proposal),
    use("special", "Lumen's announcements", "aiLight when the news is about Lumen.", <Banner variant="aiLight" eyebrow="Lumen" title="Ya leo tus facturas XML" />, proposal),
  ],
  Alert: [
    use("alone", "A note for this screen", "Information that helps, with nothing to press.", <Alert status="info" title="Los pagos se envían en horario bancario" />, proposal),
    use("inside", "In the block it talks about", "Next to what has the problem.", <SectionCard title="Documento"><Alert status="critical" title="No pudimos mostrar el archivo">Descárgalo para verlo.</Alert></SectionCard>, proposal),
    use("alone", "With a link to more", "The default action: a link, when reading more is optional.", <Alert status="info" title="Tu pago sale el siguiente día hábil" action={<button type="button" className="link-button">Ver horarios</button>}>Lo programaste después del horario bancario.</Alert>, proposal),
    use("moment", "Until the person closes it", "With a close button, when nothing needs solving.", <Alert status="info" title="Los montos se muestran en pesos mexicanos" onDismiss={none} />, proposal),
    use("special", "Advice", "advice suggests something better; nothing is wrong.", <Alert status="advice" title="Programa el pago y conserva liquidez" />, proposal),
  ],
  Toast: [use("group", "More than one", "They stack and each one leaves on its own.", stack(<ToastMessage key="a" status="success" message="Pago programado." />, <ToastMessage key="b" message="Proveedor guardado." />), proposal)],
  Switch: [
    use("alone", "One setting", "The label names it and it applies at once.", row(<Switch key="a" label="Reducir movimiento" checked={false} onToggle={none} />)),
    use("inside", "In a card of settings", "The card names what the settings are about.", <SectionCard title="Preferencias"><Switch label="Avisos por correo" checked onToggle={none} /></SectionCard>, proposal),
    use("moment", "Not available", "Disabled, with the reason nearby.", stack(<Switch key="a" label="Avisos por SMS" checked={false} onToggle={none} disabled />, <span key="b">Agrega un teléfono primero</span>), proposal),
    use("special", "On the navigation", "tone nav takes the navigation colors.", <div className="lib__nav-surface"><Switch tone="nav" label="Tema" checked onToggle={none} /></div>, { product: "Side navigation, settings" }),
  ],
  Checkbox: [
    use("inside", "Selecting all in a header", "It sits where the column of boxes starts.", <Card padding="md"><div className="lib__row lib__row--start"><Checkbox aria-label="Elegir todas" indeterminate onChange={none} /><strong>3 facturas</strong></div></Card>, proposal),
    use("moment", "Only some are chosen", "Mixed says that part of the list is selected.", row(<Checkbox key="a" aria-label="Elegir todas" indeterminate onChange={none} />), proposal),
  ],
  CheckboxField: [
    use("alone", "Accepting something", "One box before continuing.", row(<CheckboxField key="a" label="Acepto los términos" checked={false} onChange={none} />), proposal),
    use("inside", "At the end of a form card", "Before the action that sends it.", <SectionCard title="Antes de enviar"><CheckboxField label="Guardar este proveedor" checked onChange={none} /></SectionCard>, proposal),
    use("moment", "Can't be chosen yet", "The description says why.", row(<CheckboxField key="a" label="Avisarme por SMS" description="Agrega un teléfono en tu perfil" checked={false} disabled onChange={none} />), proposal),
  ],
  RadioField: [
    use("inside", "A question in a card", "A fieldset with a legend names the choice.", <SectionCard title="¿Cuándo pagar?">{stack(<RadioField key="a" label="Hoy" name="library-more-when" checked onChange={none} />, <RadioField key="b" label="En la fecha de vencimiento" name="library-more-when" checked={false} onChange={none} />)}</SectionCard>, proposal),
    use("moment", "One option can't be chosen", "It stays visible and says why.", stack(<RadioField key="a" label="Transferencia" name="library-more-method" checked onChange={none} />, <RadioField key="b" label="Cheque" description="No disponible para este proveedor" name="library-more-method" checked={false} disabled onChange={none} />), proposal),
  ],
  Tabs: [
    use("inside", "Views of one block", "The tabs change what the card shows.", <SectionCard title="Movimientos"><Tabs label="Movimientos" value="a" onChange={none} items={[{ id: "a", label: "Pagos" }, { id: "b", label: "Gastos" }]} /></SectionCard>, proposal),
    use("moment", "Sections with a status", "A dot on every tab, or on none; the label still says it.", <Tabs label="Casos" status="dot" value="b" onChange={none} items={[{ id: "a", label: "Listas", tone: "success" }, { id: "b", label: "Por revisar", tone: "warning" }]} />, { product: "Scan flows" }),
    use("special", "Filling the width", "fill when the tabs head a whole page.", <div className="lib__fill"><Tabs label="Vista" width="fill" value="a" onChange={none} items={[{ id: "a", label: "Semantic" }, { id: "b", label: "Primitives" }]} /></div>, { product: "Tokens page" }),
  ],
  SegmentedControl: [
    use("inside", "In a card's header", "Changes how the card shows its data.", <SectionCard title="Gasto" action={<SegmentedControl size="sm" legend="Periodo" value="m" onChange={none} segments={[{ value: "m", label: "Mes" }, { value: "y", label: "Año" }]} />}>Gráfica</SectionCard>, proposal),
    use("group", "Next to other view settings", "Together, what changes how the page is seen.", row(<Switch key="a" label="Tema" checked onToggle={none} />, <SegmentedControl key="b" size="sm" legend="Comparación" value="a" onChange={none} segments={[{ value: "a", label: "Split" }, { value: "b", label: "Compare" }]} />), { product: "Before and after" }),
    use("special", "On a dark stage", "inverse over dark surfaces.", <ThemeScope theme="dark" className="lib__dark"><SegmentedControl tone="inverse" legend="Caso" value="a" onChange={none} segments={[{ value: "a", label: "Limpia" }, { value: "b", label: "Escaneo" }]} /></ThemeScope>, proposal),
  ],
  SideNav: [use("moment", "On a phone", "A bar with the logo and a menu button.", <div className="lib__fill"><SideNav breakpoint="mobile" company="Transportes del Norte" companyMeta="Plan Empresas" items={[]} /></div>, { product: "Product screens on a phone" })],
  TopBar: [use("moment", "Nothing new", "Without the dot on the bell.", <div className="lib__fill"><TopBar userInitials="LG" userName="Laura García" /></div>)],
  PageHeader: [use("group", "A page with two actions", "The primary goes last.", <div className="lib__fill"><PageHeader headingLevel={4} title="Pagos" actions={<><Button variant="secondary" size="sm">Exportar</Button><Button size="sm">Pagar a proveedor</Button></>} /></div>, proposal)],
  Stepper: [
    use("inside", "At the top of a flow card", "It stays while the step changes below.", <Card padding="md"><Stepper steps={steps} /></Card>, proposal),
    use("moment", "A step with a problem", "It is marked with an icon and said in words.", <div className="lib__fill"><Stepper steps={[{ id: "1", label: "Subir", state: "completed" }, { id: "2", label: "Revisar", state: "error" }, { id: "3", label: "Pagar", state: "upcoming" }]} /></div>),
  ],
  Spinner: [
    use("alone", "In an empty area", "With its own name for screen readers.", row(<Spinner key="a" size="lg" />), proposal),
    use("inside", "Inside a button", "The button handles it with its loading state.", row(<Button key="a" loading>Pagar</Button>)),
    use("moment", "A file going up", "Next to the file while it uploads.", files(<FileItem key="a" name="factura.pdf" size={245760} status="uploading" />)),
  ],
  Skeleton: [
    use("alone", "One line on its way", "As wide as the text it stands for.", <div className="lib__fill"><Skeleton width="60%" /></div>, proposal),
    use("inside", "The shape of a card", "The card is already there; its content arrives.", onSurface(stack(<Skeleton key="a" width="40%" />, <Skeleton key="b" shape="control" />))),
  ],
  ReadingRing: [
    use("inside", "In the card of the document", "Next to what is being read.", <SectionCard title="factura.pdf"><ReadingRing percent={30} status="Leyendo el emisor" label="Lectura" /></SectionCard>, proposal),
    use("moment", "Done", "The ring closes and the words say it.", <ReadingRing percent={100} status="Lectura completa" label="Lectura" done />, proposal),
  ],
  ReadingProgress: [
    use("alone", "While Lumen reads", "Title, expectation, steps and what it has found.", <ReadingProgress {...reading} />, { product: "Pay invoice, reading" }),
    use("moment", "The reading failed", "The failed step is marked and the title says it.", <ReadingProgress title="No pudimos terminar la lectura" hint="Revisa que el archivo no esté dañado." percent={40} steps={[{ id: "a", label: "Subiendo archivo", state: "done" }, { id: "b", label: "Leyendo el documento", state: "error" }]} />),
  ],
  StoryTimeline: [use("moment", "A beat that fails", "The story stops where it went wrong.", <ThemeScope theme="dark" className="lib__dark"><StoryTimeline label="Historia con error" beats={[beats[0], { ...beats[1], state: "error" }, beats[2]]} /></ThemeScope>)],
  AIField: [
    use("group", "The fields Lumen filled", "Each one says its own origin.", stack(<AIField key="a" label="Proveedor" provenance="read" value="Cerro Alto" onChange={none} />, <AIField key="b" label="Folio" provenance="confirmed" value="A-1042" onChange={none} />), { product: "Pay invoice, review" }),
    use("inside", "In a section of the invoice", "The card names the group of values.", <SectionCard title="Emisor"><AIField label="RFC" provenance="read" value="TCA210407Q52" onChange={none} /></SectionCard>, { product: "Pay invoice, review" }),
    use("special", "A value that doesn't add up", "mismatch blocks the way until it is fixed.", <AIField kind="money" label="Total" provenance="mismatch" value={18000} message="No coincide con la suma. Revísalo." onChange={none} />, { product: "Pay invoice, review" }),
  ],
  ConfidenceMarker: [
    use("alone", "The mark itself", "Icon and words, never color alone.", row(<ConfidenceMarker key="a" provenance="suggested" />)),
    use("group", "Down a list of values", "The person spots which one to check.", stack(...(["read", "review"] as const).map((p) => <div key={p} className="lib__row"><span>{p === "read" ? "Proveedor" : "RFC"}</span><ConfidenceMarker provenance={p} /></div>))),
    use("moment", "After the person acts", "It changes to edited or confirmed.", row(<ConfidenceMarker key="a" provenance="edited" />, <ConfidenceMarker key="b" provenance="confirmed" />)),
  ],
  ValidationSummary: [use("moment", "Nothing to review", "It says that all is fine, with the count.", <ValidationSummary items={[]} confidentCount={11} onSelect={none} />, { product: "Pay invoice, review" })],
  AILightCard: [use("group", "Several findings", "They take turns in the same card, with a pause control.", <AILightCard insights={[...insights, { title: "Dos facturas vencen esta semana", description: "Prográmalas hoy" }]} />, { product: "Home" })],
  AILightChip: [
    use("alone", "Signing a surface", "Says that Lumen made what follows.", row(<AILightChip key="a" />), { product: "Reading progress" }),
    use("special", "Only the mark", "markOnly when the name is already said.", row(<AILightChip key="a" markOnly />), { product: "Lumen banner" }),
  ],
  Halo: [
    use("alone", "A quiet ring", "Lumen touched this.", <Halo mode="rest"><Card padding="md">Datos leídos por Lumen</Card></Halo>),
    use("inside", "Around a button", "shape pill follows the button.", row(<Halo key="a" mode="orbit" shape="pill" glow><Button variant="aiLight">Aplicar sugerencias</Button></Halo>)),
  ],
  Card: [
    use("group", "Cards side by side", "Same padding and radius, so they read as a set.", <div className="lib__pair"><Card padding="md">Cuenta Lumen</Card><Card padding="md">Línea de crédito</Card></div>, proposal),
    use("special", "A key card", "insight adds the grid and light, for what matters most.", <Card variant="insight" insight={{ focus: "bottom-right" }}><div className="lib__stack"><span>Gasto de noviembre</span><span className="lib__figure">$1,284,560.40</span><span>Comparado con octubre</span></div></Card>, { product: "Home" }),
  ],
  FileViewer: [
    use("moment", "It can't be shown", "It says what happened and what to do.", <FileViewer kind="pdf" src="" fileName="factura.pdf" state="error" errorTitle="No pudimos mostrar el archivo" errorMessage="Descárgalo para verlo." />, proposal),
  ],
  IconBadge: [
    use("alone", "A visual anchor", "Over an empty or drop zone.", row(<span key="a" className="lib__surface"><IconBadge icon={Download} /></span>)),
    use("special", "On a highlighted zone", "surface selected keeps the circle visible.", <div className="lib__selected"><IconBadge icon={Download} surface="selected" /></div>),
  ],
  Icon: [],
  LumenMark: [
    use("alone", "The mark by itself", "Only where Lumen is already named nearby.", row(<Icon key="a" icon={LumenMark} size="lg" label="Lumen" />)),
    use("inside", "Next to a suggestion", "It opens the line that explains what Lumen proposes.", <AIField label="RFC" provenance="review" value="TCA210407" suggestion={{ text: "En tus proveedores es TCA210407Q52.", actionLabel: "Usar este", onAccept: none }} onChange={none} />, { product: "Pay invoice, review" }),
  ],
  Accordion: [use("inside", "At the end of a card", "The long detail waits under the summary.", <SectionCard title="Factura A-1042"><Accordion items={[{ id: "a", title: "Conceptos", content: "Flete, maniobras." }]} /></SectionCard>, proposal)],
  Dialog: [use("moment", "Before losing progress", "A question with the two ways out.", dialogPicture("¿Salir sin guardar?", "Perderás los datos revisados.", end(<Button key="a" variant="secondary" size="sm">Seguir aquí</Button>, <Button key="b" size="sm">Salir</Button>)), proposal)],
  Count: [use("alone", "A figure that arrives", "Digits roll once into place.", row(<span key="a" className="lib__figure"><Count value="$18,336.40" /></span>))],
};
