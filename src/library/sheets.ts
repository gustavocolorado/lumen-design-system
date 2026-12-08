/*
 * One sheet per component: what people call it, what it is for and what it can do. The search and the filters read
 * only this, and the playground will build its controls from `props`.
 *
 * Descriptions are in English, like the rest of the site. `aliases` and `intents` mix Spanish and English on
 * purpose: they are the words someone types before knowing the official name.
 */

import { moreSheets } from "./sheets-rest";

export const purposes = {
  action: "Run an action",
  input: "Capture data",
  choice: "Choose options",
  navigation: "Move between views",
  feedback: "Notify or show status",
  display: "Show information",
  progress: "Progress and loading",
  lumen: "Lumen AI",
} as const;

export type Purpose = keyof typeof purposes;

/**
 * Ways of writing the same word: abbreviations, the other language and plurals. Typing any of them searches for all,
 * so "btn" brings what "botón" and "button" bring. Written without accents.
 */
export const synonyms = [["btn", "boton", "botones", "button", "buttons"]];

/**
 * A topic is the kind of work someone is doing. Its words are written once, and a search made only of them brings its
 * components, most useful first.
 */
export const topics = [
  {
    label: "Data and dashboards",
    words: ["data", "dato", "datos", "número", "números", "cifras", "métricas", "kpi", "indicadores", "reporte", "reportes", "estadísticas", "dashboard", "tablero", "analytics", "metrics", "numbers"],
    components: ["StatCard", "Count", "BarChart", "Table", "SummaryList", "ProgressMeter", "ProgressBar", "TaskList", "SectionCard"],
  },
  {
    // After data, so "datos" alone means dashboards and "capturar datos" means forms.
    label: "Forms",
    words: ["formulario", "formularios", "form", "forms", "capturar", "captura", "campo", "campos", "input", "inputs", "entrada", "llenar", "datos"],
    components: ["Field", "Input", "Select", "CurrencyInput", "CheckboxField", "RadioField", "RadioCardGroup", "RadioCard", "Switch", "FileUpload", "Button"],
  },
];

export type Prop = {
  name: string;
  kind: "options" | "boolean" | "text" | "content" | "event";
  options?: string[];
  default?: string;
  /** The name of the same property in Figma. Left out when Figma has none. */
  figma?: string;
  about: string;
};

export type Sheet = {
  name: string;
  purposes: Purpose[];
  summary: string;
  aliases: string[];
  /** What someone is trying to do, in their words. */
  intents: string[];
  useWhen: string;
  avoid: { when: string; use: string }[];
  confusedWith: { name: string; difference: string }[];
  props: Prop[];
  /** Where web and Figma don't match today. */
  figmaNote?: string;
};

const statusProp = (options: string[]): Prop => ({ name: "status", kind: "options", options, default: "neutral", figma: "Status", about: "What the message means; it sets color and icon" });

export const sheets: Sheet[] = [
  {
    name: "Tag",
    purposes: ["feedback", "display"],
    summary: "A short label for a status, a category or a change.",
    aliases: ["chip", "badge", "etiqueta", "pastilla", "píldora", "pill", "label", "estatus", "estado", "distintivo"],
    intents: ["mostrar cuánto subió o bajó una cifra", "mostrar el estado de una factura", "marcar un pago como pagado o rechazado", "show the status of a row", "categorizar un registro"],
    useWhen: "A record needs its status or category in one or two words, or a figure needs its change against another period.",
    avoid: [{ when: "It has to be pressed", use: "Button" }, { when: "The message explains what happened", use: "Alert" }],
    confusedWith: [{ name: "Count", difference: "Count is an animated number, not a status." }, { name: "ConfidenceMarker", difference: "It says how Lumen got a value, not the status of a record." }],
    props: [
      { name: "children", kind: "text", figma: "Label", about: "One or two words" },
      { name: "status", kind: "options", options: ["neutral", "info", "success", "warning", "critical", "advice", "aiLight"], default: "neutral", figma: "Status", about: "Meaning of the status" },
      { name: "variant", kind: "options", options: ["tint", "glass", "glass-light"], default: "tint", figma: "Variant", about: "tint for most places; glass over dark or light imagery" },
      { name: "icon", kind: "content", figma: "Icon", about: "An optional icon before the text" },
    ],
    figmaNote: "The kit's spec says glass is the default; web and Figma use tint.",
  },
  {
    name: "Count",
    purposes: ["display"],
    summary: "A figure whose digits roll into place when it appears.",
    aliases: ["contador", "cifra", "número animado", "counter", "odometer", "monto animado", "número que sube"],
    intents: ["animar un total", "mostrar una cifra clave", "animate an amount"],
    useWhen: "A key figure deserves to arrive with motion, such as the total spent.",
    avoid: [{ when: "You want a notification bubble", use: "Tag" }, { when: "The amount sits in a table or a list", use: "plain text with an amount style" }],
    confusedWith: [{ name: "Tag", difference: "Tag is a status label; Count only animates a figure." }],
    props: [{ name: "value", kind: "text", figma: "Value", about: "The figure, already formatted" }],
    figmaNote: "Figma has a Size property (xl, lg, md, sm). In web the size comes from the text style around it.",
  },
  {
    name: "Banner",
    purposes: ["feedback"],
    summary: "An announcement across the top of a page or section.",
    aliases: ["anuncio", "cintillo", "aviso grande", "promo", "announcement", "hero", "novedad", "franja"],
    intents: ["anunciar una novedad", "invitar a probar una función", "announce a new feature", "presentar a Lumen"],
    useWhen: "You announce something new or invite the person to try it. It is not about what they just did.",
    avoid: [{ when: "It explains a problem on this screen", use: "Alert" }, { when: "It confirms an action and goes away", use: "Toast" }],
    confusedWith: [{ name: "Alert", difference: "Alert talks about the current screen; Banner announces." }, { name: "Toast", difference: "Toast disappears on its own." }],
    props: [
      { name: "title", kind: "text", figma: "Title", about: "The announcement" },
      { name: "eyebrow", kind: "text", figma: "Eyebrow", about: "A small label above the title" },
      { name: "description", kind: "content", figma: "Description", about: "A line of detail" },
      { name: "variant", kind: "options", options: ["info", "aiLight"], default: "info", figma: "Variant", about: "aiLight for Lumen's announcements" },
      { name: "actions", kind: "content", figma: "Actions", about: "Buttons" },
      { name: "onDismiss", kind: "event", figma: "Dismiss", about: "Shows the close button" },
    ],
  },
  {
    name: "Alert",
    purposes: ["feedback"],
    summary: "A message about the current screen or what the person just did.",
    aliases: ["alerta", "aviso", "mensaje de error", "notificación en página", "callout", "inline message", "advertencia", "warning box", "nota"],
    intents: ["avisar que algo falló", "explicar un error y qué hacer", "advertir antes de continuar", "tell the user something went wrong"],
    useWhen: "The person needs to read it where the problem is, and it stays until it is solved or closed.",
    avoid: [{ when: "It announces something new", use: "Banner" }, { when: "It is a confirmation that can disappear", use: "Toast" }, { when: "A form has several errors", use: "ValidationSummary" }],
    confusedWith: [{ name: "Toast", difference: "Toast floats and leaves; Alert stays in the page." }, { name: "Banner", difference: "Banner announces; it doesn't report problems." }],
    props: [
      { name: "title", kind: "text", figma: "Title", about: "What happened" },
      { name: "children", kind: "content", figma: "Description", about: "What to do next" },
      statusProp(["neutral", "info", "success", "warning", "critical", "advice"]),
      { name: "action", kind: "content", figma: "Action", about: "A link or a button" },
      { name: "onDismiss", kind: "event", figma: "Dismiss", about: "Shows the close button" },
      { name: "live", kind: "boolean", default: "false", about: "Announces it to screen readers when it appears" },
    ],
  },
  {
    name: "Toast",
    purposes: ["feedback"],
    summary: "A short confirmation that floats and disappears on its own.",
    aliases: ["snackbar", "notificación flotante", "mensaje temporal", "popup de confirmación", "tostada", "aviso que desaparece", "notification"],
    intents: ["confirmar que se guardó", "avisar que el pago se programó", "confirm an action", "ofrecer deshacer"],
    useWhen: "Something the person did worked, and they don't need to answer.",
    avoid: [{ when: "It is the only way to learn something important", use: "Alert" }, { when: "It announces something new", use: "Banner" }],
    confusedWith: [{ name: "Alert", difference: "Alert stays next to what it talks about." }],
    props: [
      { name: "message", kind: "text", figma: "Message", about: "Short, in the past tense" },
      statusProp(["neutral", "success", "warning", "critical"]),
      { name: "action", kind: "content", figma: "Action", about: "One action, such as undo; it stays longer" },
    ],
  },
  {
    name: "Switch",
    purposes: ["choice"],
    summary: "A labelled on/off setting that takes effect at once.",
    aliases: ["interruptor", "toggle con etiqueta", "encendido y apagado", "on off", "activar", "apagador", "switch button"],
    intents: ["encender o apagar una opción", "activar el modo oscuro", "turn a setting on or off"],
    useWhen: "A setting changes as soon as the person moves it, with no save button.",
    avoid: [{ when: "The choice is sent with a form or accepts terms", use: "CheckboxField" }, { when: "You choose between two views", use: "SegmentedControl" }],
    confusedWith: [{ name: "Toggle", difference: "Toggle is only the track and thumb, with no label." }, { name: "CheckboxField", difference: "A checkbox is saved later; a switch applies now." }],
    props: [
      { name: "label", kind: "text", figma: "Label", about: "Names the setting" },
      { name: "checked", kind: "boolean", figma: "Checked", about: "On or off" },
      { name: "onToggle", kind: "event", about: "Called when it is pressed" },
      { name: "tone", kind: "options", options: ["page", "nav"], default: "page", figma: "Tone", about: "Colors of the surface it sits on" },
      { name: "icon", kind: "content", about: "An icon in the thumb" },
      { name: "stateText", kind: "text", about: "How screen readers name the state" },
      { name: "disabled", kind: "boolean", default: "false", figma: "State", about: "Visible and inactive" },
    ],
  },
  {
    name: "Toggle",
    purposes: ["choice"],
    summary: "The track and thumb of a switch, on their own.",
    aliases: ["switch sin etiqueta", "interruptor solo", "palanca", "thumb", "track"],
    intents: ["armar un control con interruptor", "build a control with a switch inside"],
    useWhen: "You build a component that already has the label and owns the role.",
    avoid: [{ when: "A screen needs an on/off setting", use: "Switch" }],
    confusedWith: [{ name: "Switch", difference: "Switch adds the label, the role and the keyboard. Screens use Switch." }],
    props: [
      { name: "checked", kind: "boolean", figma: "Checked", about: "Position of the thumb" },
      { name: "tone", kind: "options", options: ["page", "nav"], default: "page", figma: "Tone", about: "Colors of the surface it sits on" },
      { name: "icon", kind: "content", figma: "Thumb icon", about: "An icon in the thumb" },
      { name: "disabled", kind: "boolean", default: "false", figma: "State", about: "Visible and inactive" },
    ],
  },
  {
    name: "Checkbox",
    purposes: ["choice"],
    summary: "A square option on its own, with no label.",
    aliases: ["casilla", "check", "palomita", "cuadrito", "tick box", "casilla de verificación"],
    intents: ["seleccionar filas de una tabla", "select rows in a table", "marcar varios elementos"],
    useWhen: "The name of the option is already visible next to it, such as a row in a table.",
    avoid: [{ when: "It needs its own label", use: "CheckboxField" }, { when: "Only one option can be picked", use: "Radio" }],
    confusedWith: [{ name: "CheckboxField", difference: "It adds the label and description." }, { name: "Radio", difference: "Radio picks one; checkboxes pick several." }],
    props: [
      { name: "checked", kind: "boolean", figma: "Checked", about: "Selected or not" },
      { name: "indeterminate", kind: "boolean", default: "false", figma: "Checked", about: "Some of what it controls is selected" },
      { name: "disabled", kind: "boolean", default: "false", figma: "State", about: "Visible and inactive" },
      { name: "onChange", kind: "event", about: "Called when it changes" },
    ],
  },
  {
    name: "CheckboxField",
    purposes: ["choice", "input"],
    summary: "A checkbox with its label, for choices that can be on together.",
    aliases: ["checkbox con etiqueta", "casilla con texto", "aceptar términos", "opción múltiple", "check with label"],
    intents: ["aceptar los términos y condiciones", "elegir varias opciones de un formulario", "accept terms", "marcar varias opciones"],
    useWhen: "A form lets the person pick several options, or accept something before continuing.",
    avoid: [{ when: "The setting applies at once", use: "Switch" }, { when: "Only one option can be picked", use: "RadioField" }],
    confusedWith: [{ name: "Checkbox", difference: "Checkbox is the box alone." }, { name: "Switch", difference: "A switch applies at once." }],
    props: [
      { name: "label", kind: "text", figma: "Label", about: "What is accepted or included" },
      { name: "description", kind: "text", figma: "Description", about: "A second line" },
      { name: "checked", kind: "boolean", figma: "Checked", about: "Selected or not" },
      { name: "indeterminate", kind: "boolean", default: "false", figma: "Checked", about: "Some of what it controls is selected" },
      { name: "disabled", kind: "boolean", default: "false", figma: "State", about: "Visible and inactive" },
    ],
  },
  {
    name: "Radio",
    purposes: ["choice"],
    summary: "A round option on its own, with no label.",
    aliases: ["radio button", "botón de opción", "circulito", "opción redonda", "selector único"],
    intents: ["armar una opción propia de selección única", "build a custom single choice"],
    useWhen: "You build an option that already shows its own name.",
    avoid: [{ when: "It needs its own label", use: "RadioField" }, { when: "Several options can be picked", use: "Checkbox" }],
    confusedWith: [{ name: "RadioField", difference: "It adds the label and description." }, { name: "RadioCard", difference: "A whole card with a figure." }],
    props: [
      { name: "checked", kind: "boolean", figma: "Checked", about: "Chosen or not" },
      { name: "name", kind: "text", about: "Radios with the same name form one choice" },
      { name: "disabled", kind: "boolean", default: "false", figma: "State", about: "Visible and inactive" },
      { name: "onChange", kind: "event", about: "Called when it is chosen" },
    ],
  },
  {
    name: "RadioField",
    purposes: ["choice", "input"],
    summary: "A radio with its label, to pick only one option.",
    aliases: ["radio con etiqueta", "opción única", "radio button con texto", "selección única"],
    intents: ["elegir solo una opción", "escoger la forma de pago", "pick one option"],
    useWhen: "Only one option of a short list can be picked and each one needs just a name.",
    avoid: [{ when: "Each option has an amount or a card", use: "RadioCard" }, { when: "There are five or more options", use: "Select" }, { when: "Several can be picked", use: "CheckboxField" }],
    confusedWith: [{ name: "RadioCard", difference: "A card with a description and a figure." }, { name: "SegmentedControl", difference: "It changes the view at once; it isn't a form answer." }],
    props: [
      { name: "label", kind: "text", figma: "Label", about: "Names the option" },
      { name: "description", kind: "text", figma: "Description", about: "A second line" },
      { name: "checked", kind: "boolean", figma: "Checked", about: "Chosen or not" },
      { name: "name", kind: "text", about: "Radios with the same name form one choice" },
      { name: "disabled", kind: "boolean", default: "false", figma: "State", about: "Visible and inactive" },
    ],
  },
  {
    name: "Tabs",
    purposes: ["navigation"],
    summary: "A bar that switches between sections of content.",
    aliases: ["pestañas", "tabuladores", "solapas", "secciones", "tab bar", "menú horizontal"],
    intents: ["cambiar entre secciones", "separar el contenido en pestañas", "switch between sections"],
    useWhen: "The same place holds several sections and only one is read at a time.",
    avoid: [{ when: "You choose a value or a way to see the same data", use: "SegmentedControl" }, { when: "The steps have an order", use: "Stepper" }],
    confusedWith: [{ name: "SegmentedControl", difference: "It chooses a value; Tabs swap sections of content." }, { name: "Tab", difference: "Tab is one item of the bar." }],
    props: [
      { name: "label", kind: "text", about: "Names the group for screen readers" },
      { name: "items", kind: "content", about: "The tabs: id, label and an optional tone" },
      { name: "value", kind: "text", about: "The selected tab" },
      { name: "onChange", kind: "event", about: "Called with the chosen tab" },
      { name: "width", kind: "options", options: ["hug", "fill"], default: "hug", figma: "Width", about: "As wide as each label, or sharing the row" },
      { name: "status", kind: "options", options: ["none", "dot"], default: "none", figma: "Status", about: "A status dot on every tab, or on none" },
    ],
  },
  {
    name: "SegmentedControl",
    purposes: ["choice", "navigation"],
    summary: "A few options side by side, to pick one value or view.",
    aliases: ["control segmentado", "botones agrupados", "button group", "selector de vista", "filtro de pastillas", "pill toggle", "segmentos"],
    intents: ["cambiar la vista", "elegir entre dos o tres opciones", "filtrar una lista", "switch between views"],
    useWhen: "Two to four short options, all visible, and the choice applies at once.",
    avoid: [{ when: "Each option is a section with its own content", use: "Tabs" }, { when: "It is just on or off", use: "Switch" }],
    confusedWith: [{ name: "Tabs", difference: "Tabs swap sections; this picks a value." }, { name: "Switch", difference: "Switch is on or off." }],
    props: [
      { name: "legend", kind: "text", about: "Names the group for screen readers" },
      { name: "segments", kind: "content", about: "The options: value, label and an optional tone" },
      { name: "value", kind: "text", figma: "Selected", about: "The chosen option" },
      { name: "onChange", kind: "event", about: "Called with the chosen option" },
      { name: "label", kind: "text", about: "An optional visible label above" },
      { name: "size", kind: "options", options: ["sm", "md", "lg"], default: "md", figma: "Size", about: "32, 40 or 48 px high" },
      { name: "tone", kind: "options", options: ["default", "inverse"], default: "default", figma: "Tone", about: "inverse on a dark surface" },
    ],
    figmaNote: "The default size is sm in Figma and md in web, and Figma has no visible label.",
  },
  {
    name: "StatCard",
    purposes: ["display"],
    summary: "A card with one key figure and its context.",
    aliases: ["tarjeta de métrica", "tarjeta de cifra", "kpi card", "widget", "tarjeta de saldo", "indicador", "metric card", "stat"],
    intents: ["mostrar el saldo disponible", "destacar un total del mes", "show a key metric"],
    useWhen: "One figure matters enough to have its own card, with a line of context.",
    avoid: [{ when: "You compare many periods", use: "BarChart" }, { when: "There are many records", use: "Table" }],
    confusedWith: [{ name: "Count", difference: "Count is only the animated figure; StatCard is the whole card." }, { name: "SectionCard", difference: "A SectionCard holds a titled block of content, not one figure." }],
    props: [
      { name: "label", kind: "text", about: "What the figure is" },
      { name: "value", kind: "text", about: "The figure, already formatted" },
      { name: "valueSuffix", kind: "text", about: "Smaller text next to the figure" },
      { name: "meta", kind: "content", about: "A line of context" },
      { name: "aside", kind: "content", figma: "Content", about: "Top right, such as a Tag" },
      { name: "footer", kind: "content", figma: "Content", about: "Under the figure, such as a ProgressBar" },
      { name: "actions", kind: "content", figma: "Content", about: "Buttons at the bottom" },
      { name: "insight", kind: "content", about: "Where the card's light gathers" },
    ],
  },
  {
    name: "BarChart",
    purposes: ["display"],
    summary: "Bars that compare an amount across periods.",
    aliases: ["gráfica", "gráfico", "gráfica de barras", "chart", "barras", "histograma", "graph", "tendencia"],
    intents: ["comparar el gasto por mes", "ver la tendencia de gastos", "compare spend by month"],
    useWhen: "The person compares one measure across periods or categories.",
    avoid: [{ when: "Only one figure matters", use: "StatCard" }, { when: "They need exact values of many fields", use: "Table" }],
    confusedWith: [{ name: "ProgressBar", difference: "ProgressBar shows how much of one limit is used." }],
    props: [
      { name: "title", kind: "text", about: "Describes the chart for screen readers" },
      { name: "data", kind: "content", about: "Label and value of each bar" },
      { name: "format", kind: "event", about: "Writes a value, such as an amount" },
      { name: "activeIndex", kind: "text", about: "The highlighted bar" },
      { name: "size", kind: "options", options: ["sm", "md", "lg"], default: "md", figma: "Size", about: "Height of the plot" },
      { name: "summary", kind: "boolean", default: "false", figma: "Summary", about: "The period and amount above the bars" },
      { name: "tooltip", kind: "boolean", default: "false", figma: "Tooltip", about: "A label on the highlighted bar" },
      { name: "explore", kind: "boolean", default: "false", about: "Move between bars with the mouse and arrows" },
    ],
    figmaNote: "The default size is sm in Figma and md in web.",
  },
  {
    name: "Table",
    purposes: ["display"],
    summary: "Records in rows, with the same fields in each.",
    aliases: ["tabla", "lista de datos", "data table", "grid", "rejilla", "listado", "transacciones", "datagrid"],
    intents: ["listar las últimas transacciones", "comparar registros", "list records with columns"],
    useWhen: "Several records share fields and the person scans or compares them.",
    avoid: [{ when: "Each item is something to do", use: "TaskList" }, { when: "It is one record's label and value pairs", use: "SummaryList" }],
    confusedWith: [{ name: "TaskList", difference: "TaskList is pending work that leads somewhere." }, { name: "SummaryList", difference: "SummaryList describes one thing, not many." }],
    props: [
      { name: "caption", kind: "text", figma: "Caption", about: "Names the table" },
      { name: "captionHidden", kind: "boolean", default: "false", figma: "Caption", about: "Hides it when a heading already names it" },
      { name: "columns", kind: "content", figma: "Columns", about: "Header, alignment and how to draw each value" },
      { name: "rows", kind: "content", about: "The records" },
      { name: "rowKey", kind: "event", about: "A unique key per row" },
      { name: "stacked", kind: "boolean", default: "false", figma: "Breakpoint", about: "Rows become blocks on a phone" },
    ],
  },
  {
    name: "SummaryList",
    purposes: ["display"],
    summary: "Label and value pairs that describe one thing.",
    aliases: ["resumen", "lista de resumen", "detalle", "desglose", "summary", "ficha de datos", "description list", "recibo"],
    intents: ["revisar los datos antes de pagar", "mostrar el desglose de un total", "review before confirming"],
    useWhen: "The person checks the details of one thing, often before confirming.",
    avoid: [{ when: "There are many records", use: "Table" }, { when: "One figure stands alone", use: "StatCard" }],
    confusedWith: [{ name: "SummaryRow", difference: "SummaryRow is one pair of this list." }, { name: "Table", difference: "Table compares many records." }],
    props: [{ name: "items", kind: "content", about: "Label, value and whether it is the emphasized row" }],
  },
  {
    name: "ProgressMeter",
    purposes: ["progress", "display"],
    summary: "A progress bar with its name and numbers written out.",
    aliases: ["medidor", "barra de límite", "consumo", "meter", "barra con etiqueta", "uso de crédito"],
    intents: ["mostrar cuánto se ha usado de un límite", "show how much of a limit is used"],
    useWhen: "How much of a limit is used needs its name and numbers next to the bar.",
    avoid: [{ when: "The card around it already says the name and numbers", use: "ProgressBar" }, { when: "You compare periods", use: "BarChart" }],
    confusedWith: [{ name: "ProgressBar", difference: "ProgressBar is the bar alone." }],
    props: [
      { name: "label", kind: "text", figma: "Label", about: "Names the meter" },
      { name: "valueText", kind: "text", figma: "Value text", about: "The numbers in words" },
      { name: "value", kind: "text", about: "How much is used" },
      { name: "max", kind: "text", default: "100", about: "The limit" },
    ],
  },
  {
    name: "ProgressBar",
    purposes: ["progress"],
    summary: "A bar that shows how much of a total is done or used.",
    aliases: ["barra de progreso", "barra de avance", "porcentaje", "progress", "loader bar"],
    intents: ["mostrar el avance", "mostrar el porcentaje usado", "show progress"],
    useWhen: "The text around it already says what is measured.",
    avoid: [{ when: "It needs its own name and numbers", use: "ProgressMeter" }, { when: "The wait has no known length", use: "Spinner" }],
    confusedWith: [{ name: "ProgressMeter", difference: "It adds the label and the numbers." }],
    props: [
      { name: "label", kind: "text", about: "Names the bar for screen readers" },
      { name: "value", kind: "text", figma: "Value", about: "How much is done" },
      { name: "max", kind: "text", default: "100", about: "The total" },
      { name: "valueText", kind: "text", about: "Read instead of the percentage" },
    ],
  },
  {
    name: "TaskList",
    purposes: ["display"],
    summary: "Pending things to do, each with its status.",
    aliases: ["pendientes", "lista de tareas", "to do", "por hacer", "bandeja", "actividades"],
    intents: ["ver lo que falta por hacer", "revisar pagos pendientes", "see what needs attention"],
    useWhen: "The person needs to see what waits for them and go to it.",
    avoid: [{ when: "Records have many fields to compare", use: "Table" }],
    confusedWith: [{ name: "Table", difference: "Table is for reading records, not for pending work." }],
    props: [{ name: "tasks", kind: "content", about: "Title, detail, status, tone and link of each one" }],
  },
  {
    name: "SectionCard",
    purposes: ["display"],
    summary: "A titled block of a page, with an action and key figures.",
    aliases: ["tarjeta de sección", "panel", "contenedor", "módulo", "bloque", "widget de dashboard", "card con título"],
    intents: ["agrupar una gráfica con su título", "armar un módulo del tablero", "group content under a title"],
    useWhen: "A page is made of blocks and each one needs a title and maybe an action.",
    avoid: [{ when: "It holds one key figure", use: "StatCard" }],
    confusedWith: [{ name: "Card", difference: "Card is the surface alone, with no title or structure." }, { name: "StatCard", difference: "StatCard is for one figure." }],
    props: [
      { name: "title", kind: "text", about: "Names the section" },
      { name: "action", kind: "content", figma: "Link action", about: "A link, a select or icon buttons" },
      { name: "figures", kind: "content", figma: "Figures", about: "Key figures above the content" },
      { name: "body", kind: "options", options: ["padded", "flush"], default: "padded", figma: "Body", about: "flush for tables and lists" },
      { name: "children", kind: "content", figma: "Content", about: "The content" },
    ],
  },
  {
    name: "Button",
    purposes: ["action"],
    summary: "Starts an action, with a verb that says which.",
    aliases: ["botón", "btn", "cta", "llamado a la acción", "button", "acción", "botón primario", "link button"],
    intents: ["guardar o enviar un formulario", "pagar una factura", "confirmar una acción", "submit a form"],
    useWhen: "The person does something: save, pay, send, delete. One primary action per view.",
    avoid: [{ when: "It only shows an icon", use: "IconButton" }, { when: "It shows a status and can't be pressed", use: "Tag" }, { when: "It turns a setting on or off", use: "Switch" }],
    confusedWith: [{ name: "IconButton", difference: "Only an icon, for secondary actions." }, { name: "SegmentedControl", difference: "It chooses a value; a button does something." }],
    props: [
      { name: "children", kind: "text", figma: "Label", about: "An infinitive verb, three words at most" },
      { name: "variant", kind: "options", options: ["primary", "tonal", "secondary", "ghost", "destructive", "inversePrimary", "inverseSecondary", "inverseGhost", "aiLight", "aiLightSecondary"], default: "primary", figma: "Variant", about: "How much emphasis it has" },
      { name: "size", kind: "options", options: ["sm", "md", "lg"], default: "md", figma: "Size", about: "32, 40 or 48 px high" },
      { name: "iconStart", kind: "content", figma: "Icon start", about: "An icon before the label" },
      { name: "iconEnd", kind: "content", figma: "Icon end", about: "An icon after the label" },
      { name: "loading", kind: "boolean", default: "false", figma: "State", about: "A spinner while it works" },
      { name: "disabled", kind: "boolean", default: "false", figma: "State", about: "Visible and inactive" },
    ],
    figmaNote: "The default size is sm in Figma and md in web. Figma splits it in Button and “Button inverse and AI”; web also has ButtonLink, for going somewhere.",
  },
  {
    name: "IconButton",
    purposes: ["action"],
    summary: "A low-emphasis action shown only as an icon.",
    aliases: ["botón de icono", "icon button", "botón redondo", "tres puntos", "botón cerrar", "kebab", "expandir"],
    intents: ["cerrar una ventana", "abrir más opciones", "ampliar una gráfica", "show more options"],
    useWhen: "A secondary action is recognizable by its icon and space is tight.",
    avoid: [{ when: "It is the main action, or the icon isn't obvious", use: "Button" }],
    confusedWith: [{ name: "Button", difference: "A button has a visible label." }, { name: "IconBadge", difference: "IconBadge only decorates; it can't be pressed." }],
    props: [
      { name: "icon", kind: "content", figma: "Icon", about: "The icon" },
      { name: "label", kind: "text", about: "Required: what it does, for screen readers and the tooltip" },
      { name: "size", kind: "options", options: ["sm", "md"], default: "sm", figma: "Size", about: "32 or 40 px" },
    ],
  },
  {
    name: "Field",
    purposes: ["input"],
    summary: "A control with its label, help and error message.",
    aliases: ["campo", "campo de formulario", "form field", "text field", "caja con etiqueta", "input con label"],
    intents: ["pedir un dato en un formulario", "mostrar el error de un campo", "label an input"],
    useWhen: "Any control of a form needs its label, help or message.",
    avoid: [{ when: "Lumen filled the value", use: "AIField" }],
    confusedWith: [{ name: "Input", difference: "Input is the box alone; Field adds label and messages." }, { name: "AIField", difference: "AIField also says how Lumen got the value." }],
    props: [
      { name: "label", kind: "text", figma: "Label", about: "Names the control" },
      { name: "helper", kind: "content", figma: "Helper", about: "Help under the control" },
      { name: "message", kind: "content", figma: "Message", about: "What happened and what to do" },
      { name: "status", kind: "options", options: ["default", "error", "warning", "success"], default: "default", figma: "State", about: "Colors and icon of the message" },
      { name: "required", kind: "boolean", default: "false", about: "Marks it as required" },
      { name: "labelAddon", kind: "content", figma: "Marker", about: "A marker next to the help" },
      { name: "children", kind: "content", about: "The control, such as an Input or a Select" },
    ],
    figmaNote: "Figma has a Date picker property; web has no date picker yet.",
  },
  {
    name: "Input",
    purposes: ["input"],
    summary: "The box where a value is typed.",
    aliases: ["caja de texto", "campo de texto", "textbox", "text input", "entrada de texto", "buscador"],
    intents: ["escribir un dato", "escribir un RFC", "type a value"],
    useWhen: "The person types a short value. Wrap it in a Field to give it a label.",
    avoid: [{ when: "It is an amount of money", use: "CurrencyInput" }, { when: "The options are fixed", use: "Select" }],
    confusedWith: [{ name: "Field", difference: "Field adds the label and messages." }],
    props: [
      { name: "controlSize", kind: "options", options: ["sm", "md", "lg"], default: "md", figma: "Size", about: "32, 40 or 48 px high" },
      { name: "status", kind: "options", options: ["default", "error", "warning", "success", "aiLight"], default: "default", figma: "State", about: "Color of the border" },
      { name: "prefix", kind: "content", figma: "Prefix", about: "Before the value, such as $" },
      { name: "suffix", kind: "content", figma: "Suffix", about: "After the value, such as MXN" },
      { name: "readOnly", kind: "boolean", default: "false", figma: "State", about: "Read but not changed" },
    ],
    figmaNote: "The default size is sm in Figma and md in web.",
  },
  {
    name: "MultiSelect",
    purposes: ["input", "choice"],
    summary: "Several choices out of a short list, in the space of one field.",
    aliases: ["selección múltiple", "multiselector", "lista desplegable múltiple", "multiselect", "filtro múltiple", "dropdown con checkboxes", "elegir varios"],
    intents: ["filtrar por varias opciones", "elegir varios de una lista", "pick several from a list"],
    useWhen: "Several options can be on together, as in a filter, and they shouldn't take the screen.",
    avoid: [{ when: "Only one can be chosen", use: "Select" }, { when: "Everyone should see the few options", use: "CheckboxField" }],
    confusedWith: [{ name: "Select", difference: "Select takes one value; MultiSelect takes several." }, { name: "CheckboxField", difference: "One checkbox on the page, always visible." }],
    props: [
      { name: "label", kind: "text", about: "What is being chosen" },
      { name: "options", kind: "content", about: "Value and label of each choice" },
      { name: "value", kind: "content", about: "The chosen values" },
      { name: "onChange", kind: "event", about: "Called with the new values" },
      { name: "emptyText", kind: "text", about: "Shown with nothing chosen" },
      { name: "hint", kind: "text", about: "Whether any or all must match" },
      { name: "clearLabel", kind: "text", default: "Quitar selección", about: "Removes every choice" },
    ],
    figmaNote: "Not built in Figma yet.",
  },
  {
    name: "Select",
    purposes: ["input", "choice"],
    summary: "Picks one option from a list that opens.",
    aliases: ["lista desplegable", "dropdown", "combo", "selector", "menú desplegable", "picklist", "combobox"],
    intents: ["elegir un periodo", "escoger de una lista larga", "pick from a list"],
    useWhen: "There are five or more options, or little space.",
    avoid: [{ when: "There are two to four options", use: "SegmentedControl" }, { when: "Each option needs an explanation", use: "RadioCardGroup" }],
    confusedWith: [{ name: "SegmentedControl", difference: "All its options stay visible." }],
    props: [
      { name: "children", kind: "content", figma: "Value", about: "The options" },
      { name: "controlSize", kind: "options", options: ["sm", "md", "lg"], default: "md", figma: "Size", about: "32, 40 or 48 px high" },
      { name: "status", kind: "options", options: ["default", "error", "warning", "success", "aiLight"], default: "default", figma: "State", about: "Color of the border" },
    ],
    figmaNote: "The default size is sm in Figma and md in web.",
  },
  {
    name: "CurrencyInput",
    purposes: ["input"],
    summary: "A field for amounts of money, with format and currency.",
    aliases: ["monto", "campo de monto", "campo de dinero", "importe", "moneda", "money input", "amount", "cantidad"],
    intents: ["capturar el total de una factura", "escribir un monto", "enter an amount"],
    useWhen: "The value is money.",
    avoid: [{ when: "It is a number that isn't money", use: "Input" }],
    confusedWith: [{ name: "Input", difference: "Input does not format amounts." }],
    props: [
      { name: "value", kind: "text", about: "The number, or empty" },
      { name: "onValueChange", kind: "event", about: "Called with the number" },
      { name: "currency", kind: "text", default: "MXN", about: "Code shown after the amount" },
      { name: "controlSize", kind: "options", options: ["sm", "md", "lg"], default: "md", figma: "Size", about: "32, 40 or 48 px high" },
    ],
    figmaNote: "The default size is sm in Figma and md in web.",
  },
  {
    name: "FileUpload",
    purposes: ["input", "action"],
    summary: "A zone to drop or choose files, with its rules.",
    aliases: ["subir archivo", "cargar archivo", "dropzone", "adjuntar", "upload", "arrastrar y soltar", "drag and drop"],
    intents: ["subir una factura", "adjuntar un comprobante", "upload a document"],
    useWhen: "The person gives a file, by dragging it or choosing it.",
    avoid: [{ when: "You show a file already uploaded", use: "FileViewer" }],
    confusedWith: [{ name: "FileItem", difference: "FileItem is one file of the list." }, { name: "FileViewer", difference: "FileViewer shows the document." }],
    props: [
      { name: "accept", kind: "content", about: "Accepted extensions" },
      { name: "maxBytes", kind: "text", about: "Largest file" },
      { name: "hint", kind: "text", about: "Formats and size, in words" },
      { name: "onSelect", kind: "event", about: "A file was accepted" },
      { name: "onReject", kind: "event", about: "A file was rejected, with the reason" },
      { name: "children", kind: "content", figma: "Files", about: "The list of files" },
      { name: "disabled", kind: "boolean", default: "false", figma: "State", about: "Visible and inactive" },
    ],
  },
  {
    name: "RadioCard",
    purposes: ["choice"],
    summary: "One option as a card, with a description and a figure.",
    aliases: ["tarjeta seleccionable", "opción en tarjeta", "radio card", "selectable card", "tarjeta con radio"],
    intents: ["mostrar una cuenta como opción", "show an option with its balance"],
    useWhen: "An option needs more than a name. Use it inside a RadioCardGroup.",
    avoid: [{ when: "A name is enough", use: "RadioField" }],
    confusedWith: [{ name: "RadioCardGroup", difference: "The group is the whole choice." }, { name: "StatCard", difference: "StatCard shows a figure; it isn't chosen." }],
    props: [
      { name: "title", kind: "text", figma: "Title", about: "Names the option" },
      { name: "description", kind: "text", figma: "Description", about: "A line of context" },
      { name: "aside", kind: "content", figma: "Aside", about: "A figure on the right" },
      { name: "checked", kind: "boolean", figma: "State", about: "Chosen or not" },
      { name: "disabled", kind: "boolean", default: "false", figma: "State", about: "Say why in the description" },
    ],
  },
  {
    name: "RadioCardGroup",
    purposes: ["choice", "input"],
    summary: "A choice between a few options that need explaining.",
    aliases: ["grupo de tarjetas", "método de pago", "opciones en tarjetas", "card selector", "planes"],
    intents: ["elegir desde qué cuenta pagar", "escoger un plan", "choose a payment source"],
    useWhen: "Only one of a few options, each with a description or an amount.",
    avoid: [{ when: "There are five or more, or only names", use: "Select" }],
    confusedWith: [{ name: "RadioCard", difference: "One option of the group." }, { name: "RadioField", difference: "An option with only a name." }],
    props: [
      { name: "legend", kind: "text", about: "Names the choice" },
      { name: "options", kind: "content", about: "The cards" },
      { name: "value", kind: "text", about: "The chosen one" },
      { name: "onChange", kind: "event", about: "Called with the chosen one" },
    ],
  },
  ...moreSheets,
];

/** Wrappers with nothing to look at: left out of the library on purpose. A test checks every other component has a sheet. */
export const internal = ["Sequence", "ThemeScope"];
