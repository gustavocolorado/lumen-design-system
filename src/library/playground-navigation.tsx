/* Ways of moving around. Sample copy is in Spanish, like the product. */
import { CreditCard, Home, Plus, Receipt, Settings, Wallet } from "lucide-react";
import { Button, Segment, StepMarker, Tab, type StepMarkerState } from "../components/atoms";
import { NavItem, PageHeader, SegmentedControl, Stepper, Tabs, type Step } from "../components/molecules";
import { SideNav, TopBar } from "../components/organisms";
import { iconChoice, iconOf } from "./playground-actions";
import { attr, choice, element, flag, plain, text, when, type Config, type Values } from "./playground-kit";

type Size = "sm" | "md" | "lg";
type Tone = "success" | "warning" | "critical" | "neutral";

const views = [
  { id: "Resumen", label: "Resumen", tone: "success" as const },
  { id: "Pagos", label: "Pagos", tone: "warning" as const },
  { id: "Proveedores", label: "Proveedores", tone: "critical" as const },
  { id: "Reportes", label: "Reportes", tone: "neutral" as const },
];
const periods = ["Mes", "Trimestre", "Año"].map((p) => ({ value: p, label: p }));
const destinations = [
  { label: "Inicio", icon: Home, href: "#library", active: true },
  { label: "Tarjetas", icon: CreditCard, href: "#library" },
  { label: "Gastos", icon: Receipt, href: "#library" },
  { label: "Pagos", icon: Wallet, href: "#library" },
];
const stepNames = ["Subir", "Revisar", "Pagar"];
const stepsAt = (v: Values): Step[] => {
  const at = stepNames.indexOf(String(v.steps));
  return stepNames.map((label, i) => ({ id: label, label, state: i < at ? "completed" : i === at ? "current" : "upcoming" }));
};
const count = (value: string | boolean) => parseInt(String(value), 10);
const tones = ["none", "success", "warning", "critical", "neutral"];

export const navigationPlaygrounds: Record<string, Config> = {
  Tabs: {
    start: { label: "Secciones", items: "3 pestañas", value: "Resumen" },
    offers: {
      items: choice("items", "How many views", ["2 pestañas", "3 pestañas", "4 pestañas"]),
      value: choice("value", "The open view", views.map((v) => v.id)),
      onChange: "choose in the example",
    },
    wide: true,
    render: (v, set) => (
      <Tabs
        label={String(v.label)}
        items={views.slice(0, count(v.items))}
        value={String(v.value)}
        onChange={(id) => set("value", id)}
        width={v.width as "hug" | "fill"}
        status={v.status as "none" | "dot"}
      />
    ),
    code: (v) => element("Tabs", [attr("label", String(v.label)), "items={views}", "value={view}", "onChange={setView}", ...plain("Tabs", v, "width", "status")]),
  },
  SegmentedControl: {
    start: { legend: "Periodo", segments: "3 opciones", value: "Mes" },
    offers: {
      segments: choice("segments", "How many options", ["2 opciones", "3 opciones"]),
      value: choice("value", "The chosen one", periods.map((p) => p.value)),
      onChange: "choose in the example",
      label: text("label", "A visible name next to it"),
    },
    theme: (v) => (v.tone === "inverse" ? "dark" : undefined),
    render: (v, set) => (
      <SegmentedControl
        legend={String(v.legend)}
        label={String(v.label) || undefined}
        segments={periods.slice(0, count(v.segments))}
        value={String(v.value)}
        onChange={(value) => set("value", value)}
        size={v.size as Size}
        tone={v.tone as "default" | "inverse"}
      />
    ),
    code: (v) => element("SegmentedControl", [attr("legend", String(v.legend)), "segments={periods}", "value={period}", "onChange={setPeriod}", ...plain("SegmentedControl", v, "label", "size", "tone")]),
  },
  Tab: {
    start: { label: "Pagos", selected: true, tone: "none" },
    offers: { tone: choice("tone", "A status dot before the label", tones) },
    note: () => "One tab on its own. On a screen use Tabs, which handles the keyboard.",
    render: (v, set) => (
      <div role="tablist" aria-label="Muestra">
        <Tab label={String(v.label)} selected={Boolean(v.selected)} tone={v.tone === "none" ? undefined : (v.tone as Tone)} onClick={() => set("selected", !v.selected)} />
      </div>
    ),
    code: (v) => element("Tab", [attr("label", String(v.label)), ...plain("Tab", v, "selected"), when(v.tone !== "none", attr("tone", String(v.tone)))]),
  },
  Segment: {
    start: { label: "Mes", state: "selected" },
    theme: (v) => (v.tone === "inverse" ? "dark" : undefined),
    note: () => "One option. The example makes it operable; on a screen use SegmentedControl, which does that for the group.",
    render: (v, set) => (
      <Segment label={String(v.label)} state={v.state as "default" | "hover" | "selected"} size={v.size as Size} tone={v.tone as "default" | "inverse"}>
        {/* The slot SegmentedControl uses: the input covers the option, with its hover and focus. */}
        <input type="checkbox" className="segment__input" aria-label={String(v.label) || "Opción"} checked={v.state === "selected"} onChange={(e) => set("state", e.target.checked ? "selected" : "default")} />
      </Segment>
    ),
    code: (v) => element("Segment", [attr("label", String(v.label)), ...plain("Segment", v, "state", "size", "tone")]),
  },
  SideNav: {
    start: { company: "Nova Retail", items: "3 destinos", footerItem: true, breakpoint: "desktop" },
    offers: {
      items: choice("items", "How many destinations", ["2 destinos", "3 destinos", "4 destinos"]),
      footerItem: flag("footerItem", "Shows Configuración at the foot"),
    },
    wide: true,
    render: (v) => (
      <div className={v.breakpoint === "mobile" ? "lib__fill" : "lib__nav"}>
        <SideNav
          breakpoint={v.breakpoint as "desktop" | "mobile"}
          company={String(v.company)}
          companyMeta="México · MXN"
          items={destinations.slice(0, count(v.items))}
          footerItem={v.footerItem ? { label: "Configuración", icon: Settings, href: "#library" } : undefined}
          motionSwitch={Boolean(v.motionSwitch)}
        />
      </div>
    ),
    code: (v) =>
      element("SideNav", [attr("company", String(v.company)), 'companyMeta="México · MXN"', "items={destinations}", when(v.footerItem, "footerItem={settings}"), ...plain("SideNav", v, "motionSwitch"), attr("breakpoint", String(v.breakpoint))]),
  },
  TopBar: {
    start: { userName: "Gustavo", userInitials: "GU", hasNotifications: true },
    wide: true,
    render: (v) => <TopBar userName={String(v.userName)} userInitials={String(v.userInitials)} hasNotifications={Boolean(v.hasNotifications)} />,
    code: (v) => element("TopBar", [attr("userName", String(v.userName)), attr("userInitials", String(v.userInitials)), ...plain("TopBar", v, "hasNotifications")]),
  },
  NavItem: {
    start: { label: "Tarjetas", icon: "CreditCard", href: "#library", active: true },
    offers: { icon: iconChoice },
    render: (v) => (
      <div className="lib__nav-surface">
        <NavItem label={String(v.label)} icon={iconOf(v)} href={String(v.href)} active={Boolean(v.active)} collapsed={Boolean(v.collapsed)} />
      </div>
    ),
    code: (v) => element("NavItem", [attr("label", String(v.label)), `icon={${v.icon}}`, attr("href", String(v.href)), ...plain("NavItem", v, "active", "collapsed")]),
  },
  PageHeader: {
    start: { title: "Pagos", description: "Facturas por pagar", actions: true, headingLevel: "3" },
    offers: {
      title: text("title", "The name of the page"),
      description: text("description", "A line of context"),
      actions: flag("actions", "The main action of the page"),
    },
    wide: true,
    render: (v) => (
      <PageHeader
        title={String(v.title)}
        description={String(v.description) || undefined}
        actions={v.actions ? <Button iconStart={Plus}>Nuevo pago</Button> : undefined}
        headingLevel={Number(v.headingLevel) as 1 | 2 | 3 | 4 | 5 | 6}
      />
    ),
    code: (v) =>
      element("PageHeader", [attr("title", String(v.title)), ...plain("PageHeader", v, "description"), when(v.actions, "actions={<Button iconStart={Plus}>Nuevo pago</Button>}"), v.headingLevel !== "1" && `headingLevel={${v.headingLevel}}`]),
  },
  Stepper: {
    start: { steps: "Revisar" },
    offers: { steps: choice("steps", "The current step", stepNames), onStepClick: flag("onStepClick", "Lets the person go back to a finished step") },
    wide: true,
    render: (v, set) => <Stepper steps={stepsAt(v)} label={String(v.label) || undefined} onStepClick={v.onStepClick ? (id) => set("steps", id) : undefined} />,
    code: (v) => element("Stepper", ["steps={steps}", when(v.onStepClick, "onStepClick={goTo}"), ...plain("Stepper", v, "label")]),
  },
  StepMarker: {
    start: { state: "done" },
    render: (v) => <StepMarker state={v.state as StepMarkerState} />,
    code: (v) => element("StepMarker", [attr("state", String(v.state))]),
  },
};
