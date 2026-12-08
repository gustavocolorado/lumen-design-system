/* Uses in context of navigation, progress, Lumen AI and the remaining parts. */
import { AlertTriangle, ArrowRight, CheckCircle2, CircleAlert, CreditCard, FileText, Home, Maximize2, Moon, MoreHorizontal, Receipt, Upload, Wallet, X } from "lucide-react";
import { AILightChip, Button, Card, ConfidenceMarker, Halo, Icon, IconBadge, IconButton, LumenMark, Segment, Select, Skeleton, Spinner, StepMarker, Tab, Tag, ThemeScope } from "../components/atoms";
import { Accordion, AIField, FileItem, NavItem, PageHeader, ReadingRing, Stepper, StoryTimeline, SummaryRow, Switch } from "../components/molecules";
import { AILightCard, FileViewer, ReadingProgress, SideNav, TopBar, ValidationSummary } from "../components/organisms";
import { beats, insights, none, reading, reviewItems, steps } from "./sample-rest";
import type { Usage } from "./usages";

const nav = [
  { label: "Inicio", icon: Home, href: "#library", active: true },
  { label: "Tarjetas", icon: CreditCard, href: "#library" },
  { label: "Gastos", icon: Receipt, href: "#library" },
];

export const moreUsages: Record<string, Usage[]> = {
  SideNav: [{ kind: "alone", title: "Moving between the sections of the product", product: "Home and Pay invoice", node: <div className="lib__nav"><SideNav breakpoint="desktop" company="Transportes del Norte" companyMeta="Plan Empresas" items={nav} /></div> }],
  TopBar: [{ kind: "alone", title: "Search, notifications and the person signed in", product: "Every product screen", node: <div className="lib__fill"><TopBar userInitials="LG" userName="Laura García" hasNotifications /></div> }],
  NavItem: [{ kind: "inside", title: "The current section in the side navigation", product: "Side navigation", node: <div className="lib__nav-surface"><NavItem label="Inicio" icon={Home} href="#library" active /><NavItem label="Gastos" icon={Receipt} href="#library" /></div> }],
  PageHeader: [{ kind: "alone", title: "The title of a page with its main action", product: "Home", node: <div className="lib__fill"><PageHeader headingLevel={4} title="Hola, Laura" description="Así van tus gastos" actions={<Button size="sm">Pagar a proveedor</Button>} /></div> }],
  Tab: [{ kind: "group", title: "One section of a tab bar, with its status", product: "Scan flows", node: <div className="lib__row lib__row--start"><Tab label="Clean" selected tone="success" /><Tab label="Review" tone="warning" /></div> }],
  Segment: [{ kind: "group", title: "One option inside a segmented control", product: "Before and after", node: <div className="lib__row lib__row--start"><Segment label="Split" state="selected" size="sm" /><Segment label="Compare" size="sm" /></div> }],
  Stepper: [{ kind: "alone", title: "Where the person is in a payment", product: "Pay invoice", node: <div className="lib__fill"><Stepper steps={steps} /></div> }],
  StepMarker: [{ kind: "inside", title: "The state of each step of a reading", product: "Pay invoice, reading", node: <div className="lib__stack"><div className="lib__row lib__row--start"><StepMarker state="done" /><span>Archivo recibido</span></div><div className="lib__row lib__row--start"><StepMarker state="active" /><span>Leyendo los datos</span></div></div> }],
  Spinner: [{ kind: "group", title: "Something small is working", product: "Button loading and files uploading", node: <div className="lib__row lib__row--start"><Spinner size="sm" label={null} /><span>Subiendo factura.pdf</span></div> }],
  Skeleton: [{ kind: "moment", title: "Fields that Lumen has not found yet", product: "Pay invoice, reading", node: <div className="lib__stack lib__stack--fill"><Skeleton width="32%" /><Skeleton shape="control" /></div> }],
  ReadingRing: [{ kind: "alone", proposed: true, title: "How far Lumen is, in one ring", node: <ReadingRing percent={56} status="Leyendo los conceptos" label="Lectura de la factura" /> }],
  ReadingProgress: [{ kind: "moment", title: "Reading an invoice step by step", product: "Pay invoice, reading", node: <ReadingProgress {...reading} /> }],
  StoryTimeline: [{ kind: "alone", title: "Who does what in the flow", product: "Scan flows", node: <ThemeScope theme="dark" className="lib__dark"><StoryTimeline label="Historia de la factura" beats={beats} /></ThemeScope> }],
  AIField: [
    { kind: "alone", title: "A value Lumen read", product: "Pay invoice, review", node: <AIField label="Proveedor" provenance="read" value="Transportes Cerro Alto" onChange={none} /> },
    { kind: "moment", title: "A value to check, with a suggestion", product: "Pay invoice, review", node: <AIField label="RFC del proveedor" provenance="review" value="TCA210407" message="Falta un carácter" suggestion={{ text: "En tus proveedores es TCA210407Q52.", actionLabel: "Usar este", onAccept: none }} onChange={none} /> },
  ],
  ConfidenceMarker: [{ kind: "inside", title: "Next to a value, to say how it got there", product: "Pay invoice, inside AIField", node: <div className="lib__row"><span>$18,336.40</span><ConfidenceMarker provenance="read" /></div> }],
  ValidationSummary: [{ kind: "alone", title: "What to check before paying", product: "Pay invoice, review", node: <ValidationSummary items={reviewItems} confidentCount={9} onSelect={none} /> }],
  AILightCard: [{ kind: "alone", title: "Something Lumen noticed", product: "Home", node: <AILightCard insights={insights} /> }],
  AILightChip: [{ kind: "inside", title: "Marking what Lumen did", product: "Reading progress and insight cards", node: <div className="lib__row"><span>Datos leídos de la factura</span><AILightChip /></div> }],
  Halo: [{ kind: "moment", title: "Lighting the surface Lumen is working on", product: "Reading progress", node: <Halo mode="sweep" glow><Card padding="md">Lumen terminó de leer tu factura</Card></Halo> }],
  Card: [{ kind: "alone", title: "Grouping related content", product: "Pay invoice", node: <Card padding="md"><div className="lib__stack"><strong>Pago programado</strong><span>Se envía el 05 nov 2026</span><Tag status="success">Listo</Tag></div></Card> }],
  SummaryRow: [{ kind: "inside", title: "The total at the end of a summary", product: "Pay invoice, confirm", node: <dl className="summary-list"><SummaryRow label="Vence" value="05 nov 2026" /><SummaryRow label="Total a pagar" value="$18,336.40" emphasis /></dl> }],
  FileItem: [{ kind: "group", proposed: true, title: "A file and what happened to it", node: <ul className="lib__files"><FileItem name="factura-cerro-alto.pdf" size={245760} status="success" onRemove={none} /><FileItem name="foto.jpg" status="invalid" message="Este archivo pesa más de 10 MB." onRemove={none} /></ul> }],
  FileViewer: [{ kind: "alone", title: "The document next to its data", product: "Pay invoice, review", node: <FileViewer kind="xml" src="" fileName="factura.xml" text={'<cfdi:Comprobante Total="18336.40" Moneda="MXN">\n  <cfdi:Emisor Rfc="TCA210407Q52" />\n</cfdi:Comprobante>'} /> }],
  IconBadge: [{ kind: "inside", title: "The anchor of a drop zone", product: "FileUpload", node: <div className="lib__surface lib__row lib__row--start"><IconBadge icon={Upload} /><span>Arrastra tu factura aquí</span></div> }],
  // The ways an icon is used, not the places: alone, with a label, in a button, on a background, with a status
  // and inside a control.
  Icon: [
    {
      kind: "alone", title: "Alone",
      note: "Only for actions everyone recognizes. The button gives it a name.",
      node: (
        <div className="lib__icons">
          <IconButton icon={X} label="Cerrar" size="md" />
          <IconButton icon={MoreHorizontal} label="Más opciones" size="md" />
          <IconButton icon={Maximize2} label="Ampliar" size="md" />
        </div>
      ),
    },
    {
      kind: "group", title: "With a label",
      note: "The text carries the meaning; the icon helps to find it.",
      node: (
        <div className="lib__row lib__row--center lib__row--tight">
          <Icon icon={FileText} />
          <span>Facturas</span>
        </div>
      ),
    },
    {
      kind: "inside", title: "In a button",
      note: "Before the label to say what it is; after it to say where it leads.",
      node: (
        <div className="lib__row lib__row--center">
          <Button variant="secondary" iconStart={Wallet}>Agregar fondos</Button>
          <Button variant="ghost" iconEnd={ArrowRight}>Continuar</Button>
        </div>
      ),
    },
    {
      kind: "inside", title: "On a background",
      note: "A circle to anchor an empty or drop zone. It can't be pressed: that is IconBadge.",
      node: (
        <div className="lib__surface lib__row lib__row--center">
          <IconBadge icon={Upload} />
          <span>Arrastra tu factura aquí</span>
        </div>
      ),
    },
    {
      kind: "moment", title: "With a status",
      note: "The color reinforces; the words say the status.",
      node: (
        <div className="lib__row lib__row--center">
          <Tag status="success" icon={CheckCircle2}>Pagada</Tag>
          <Tag status="warning" icon={AlertTriangle}>Por revisar</Tag>
          <Tag status="critical" icon={CircleAlert}>Rechazada</Tag>
        </div>
      ),
    },
    {
      kind: "inside", title: "Inside a control",
      note: "It shows what the control does or which state it is in.",
      node: (
        <div className="lib__row lib__row--center">
          <Select aria-label="Periodo" defaultValue="12">
            <option value="12">Últimos 12 meses</option>
          </Select>
          <Switch label="Tema" checked onToggle={none} icon={<Icon icon={Moon} size="sm" />} />
        </div>
      ),
    },
  ],
  LumenMark: [{ kind: "group", title: "Lumen in a small place", product: "AIField", node: <div className="lib__row lib__row--start"><Icon icon={LumenMark} /><span>Sugerencia de Lumen</span></div> }],
  Accordion: [{ kind: "alone", title: "Long information that waits closed", product: "This library, component details", node: <Accordion items={[{ id: "a", title: "Datos fiscales", content: "RFC TCA210407Q52." }, { id: "b", title: "Cuentas bancarias", content: "Cuenta •• 4417." }]} /> }],
  Dialog: [
    {
      kind: "alone", title: "Looking at something without leaving the page",
      product: "This library, component details",
      node: (
        <div className="dialog__panel lib__dialog-picture">
          <div className="dialog__header"><span className="dialog__title">Resumen del pago</span><IconButton icon={X} label="Cerrar" size="md" /></div>
          <div className="dialog__body">Pagas $18,336.40 a Transportes Cerro Alto.</div>
        </div>
      ),
    },
  ],
};
