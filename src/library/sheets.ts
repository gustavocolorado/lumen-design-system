/*
 * One sheet per component: what people call it, what it is for and what it can do. The search and the filters read
 * only this, and the playground will build its controls from `props`.
 *
 * Descriptions are in English, like the rest of the site. `aliases` and `intents` mix Spanish and English on
 * purpose: they are the words someone types before knowing the official name.
 */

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
    summary: "A short label that shows the status of a record.",
    aliases: ["chip", "badge", "etiqueta", "pastilla", "píldora", "pill", "label", "estatus", "estado", "distintivo"],
    intents: ["mostrar el estado de una factura", "marcar un pago como pagado o rechazado", "show the status of a row", "categorizar un registro"],
    useWhen: "A record needs its status or category in one or two words.",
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
];

/** Components that don't have a sheet yet. A new component has to be added here or get a sheet: a test checks it. */
export const pending = [
  "Accordion", "AIField", "AILightCard", "AILightChip", "BarChart", "Button", "Card", "ConfidenceMarker", "CurrencyInput", "Dialog", "FileItem",
  "FileUpload", "FileViewer", "Field", "Halo", "Icon", "IconBadge", "IconButton", "Input", "LumenMark", "NavItem",
  "PageHeader", "ProgressBar", "ProgressMeter", "RadioCard", "RadioCardGroup", "ReadingProgress", "ReadingRing",
  "SectionCard", "Segment", "Select", "Sequence", "SideNav", "Skeleton", "Spinner", "StatCard", "StepMarker", "Stepper",
  "StoryTimeline", "SummaryList", "SummaryRow", "Tab", "Table", "TaskList", "ThemeScope", "TopBar", "ValidationSummary",
];
