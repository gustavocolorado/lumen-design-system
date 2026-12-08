/* Previews of navigation, progress, Lumen AI and the remaining parts. */
import { CreditCard, Home, Receipt, Upload, X } from "lucide-react";
import { AILightChip, Card, ConfidenceMarker, Halo, Icon, IconBadge, IconButton, LumenMark, Segment, Skeleton, Spinner, StepMarker, Tab, Tag, ThemeScope } from "../components/atoms";
import { Accordion, AIField, FileItem, NavItem, PageHeader, ReadingRing, Stepper, StoryTimeline, SummaryRow } from "../components/molecules";
import { AILightCard, FileViewer, ReadingProgress, SideNav, TopBar, ValidationSummary } from "../components/organisms";
import type { Preview } from "./previews";
import { beats, insights, none, reading, reviewItems, steps } from "./sample-rest";

const nav = [{ label: "Inicio", icon: Home, href: "#library", active: true }];

export const morePreviews: Record<string, Preview> = {
  SideNav: { node: <div className="lib__nav"><SideNav breakpoint="desktop" company="Transportes del Norte" companyMeta="Plan Empresas" items={nav} /></div> },
  TopBar: { node: <TopBar userInitials="LG" userName="Laura García" hasNotifications />, width: "large" },
  NavItem: { node: <div className="lib__nav-surface"><NavItem label="Tarjetas" icon={CreditCard} href="#library" active /></div> },
  PageHeader: { node: <PageHeader headingLevel={3} title="Pagos" description="Facturas por pagar" />, width: "large" },
  Tab: { node: <Tab label="Pagos" selected /> },
  Segment: { node: <Segment label="Mes" state="selected" /> },
  Stepper: { node: <Stepper steps={steps} />, width: "large" },
  StepMarker: { node: <StepMarker state="done" /> },
  Spinner: { node: <Spinner size="lg" label={null} /> },
  Skeleton: { node: <div className="lib__stack lib__stack--fill"><Skeleton width="60%" /><Skeleton shape="control" /></div>, width: "medium" },
  ReadingRing: { node: <ReadingRing percent={56} status="Leyendo los conceptos" label="Muestra" />, width: "medium" },
  ReadingProgress: { node: <ReadingProgress {...reading} />, width: "large" },
  StoryTimeline: { node: <ThemeScope theme="dark" className="lib__dark"><StoryTimeline label="Muestra" beats={beats} /></ThemeScope>, width: "large" },
  AIField: { node: <AIField label="RFC del proveedor" provenance="read" value="TCA210407Q52" onChange={none} />, width: "medium" },
  ConfidenceMarker: { node: <ConfidenceMarker provenance="suggested" /> },
  ValidationSummary: { node: <ValidationSummary items={reviewItems} confidentCount={9} onSelect={none} />, width: "large" },
  AILightCard: { node: <AILightCard insights={insights} />, width: "large" },
  AILightChip: { node: <AILightChip /> },
  Halo: {
    node: (
      <Halo mode="rest" glow>
        <Card className="lib__card-sample">
          <div className="lib__stack">
            <strong>Lumen leyó tu factura</strong>
            <span>11 de 12 datos encontrados</span>
          </div>
        </Card>
      </Halo>
    ),
  },
  // Several things grouped, with room around them: with one line it was as round as a pill.
  Card: {
    node: (
      <Card className="lib__card-sample">
        <div className="lib__stack">
          <strong>Pago programado</strong>
          <span>Se envía el 05 nov 2026</span>
          <Tag status="success">Listo</Tag>
        </div>
      </Card>
    ),
  },
  SummaryRow: { node: <dl className="summary-list"><SummaryRow label="Total" value="$18,336.40" /></dl>, width: "medium" },
  FileItem: { node: <ul className="lib__files"><FileItem name="factura.pdf" size={245760} status="success" /></ul>, width: "medium" },
  FileViewer: { node: <FileViewer kind="xml" src="" fileName="factura.xml" text={'<cfdi:Comprobante Total="18336.40">'} />, width: "large" },
  IconBadge: { node: <span className="lib__surface"><IconBadge icon={Upload} /></span> },
  Icon: { node: <span className="lib__icons"><Icon icon={Home} size="lg" /><Icon icon={Receipt} size="lg" /><Icon icon={CreditCard} size="lg" /></span> },
  LumenMark: { node: <span className="lib__icons"><Icon icon={LumenMark} size="lg" /></span> },
  Accordion: { node: <Accordion items={[{ id: "a", title: "Datos fiscales", content: "" }, { id: "b", title: "Cuentas", content: "" }]} />, width: "medium" },
  // A dialog opens over the page, so its picture is drawn with its own styles instead of opening one.
  Dialog: {
    node: (
      <div className="dialog__panel lib__dialog-picture">
        <div className="dialog__header"><span className="dialog__title">Resumen del pago</span><IconButton icon={X} label="Cerrar" size="md" /></div>
        <div className="dialog__body">$18,336.40</div>
      </div>
    ),
    width: "medium",
  },
};
