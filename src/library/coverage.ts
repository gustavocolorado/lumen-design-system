/*
 * The standard for "uses". Every component answers five questions, either with an example or with the reason why
 * the question doesn't apply to it. A test fails when one is left unanswered, so a missing use can't go unnoticed.
 * Parts of another component need one example and say which component they belong to.
 */

export const kinds = {
  alone: "Alone",
  group: "In a group",
  inside: "Inside something else",
  moment: "At a moment",
  special: "Special case",
} as const;

export type Kind = keyof typeof kinds;

export type Coverage = {
  /** The component this one is a piece of. */
  partOf?: string;
  /** Why a kind of use has no example. */
  skipped?: Partial<Record<Kind, string>>;
};

/** Components whose uses the design lead has reviewed. The rest are shown as drafts. */
export const reviewed: string[] = ["Tag"];

const noSpecial = "No Lumen, destructive or dark-surface form.";
const noStates = "It has no empty or loading state yet.";

export const coverage: Record<string, Coverage> = {
  Tab: { partOf: "Tabs" },
  Segment: { partOf: "SegmentedControl" },
  SummaryRow: { partOf: "SummaryList" },
  NavItem: { partOf: "SideNav" },
  StepMarker: { partOf: "Stepper" },
  Toggle: { partOf: "Switch" },
  Radio: { partOf: "RadioField" },
  RadioCard: { partOf: "RadioCardGroup" },
  FileItem: { partOf: "FileUpload" },

  Button: {},
  Icon: { skipped: { special: "Lumen has its own mark, LumenMark." } },
  IconButton: { skipped: { special: "Destructive and Lumen actions need words, so they are a Button." } },
  Field: {},
  Input: {},
  Select: { skipped: { special: noSpecial } },
  MultiSelect: { skipped: { special: noSpecial } },
  CurrencyInput: { skipped: { alone: "It needs the label a Field gives it." } },
  FileUpload: { skipped: { special: noSpecial } },
  RadioCardGroup: { skipped: { group: "It already is the group.", special: noSpecial } },
  StatCard: { skipped: { inside: "It is a card: it sits on the page, not inside another one.", special: "Lumen's findings use AILightCard." } },
  BarChart: { skipped: { group: "One chart per card: side by side they compete.", moment: noStates, special: noSpecial } },
  Table: { skipped: { moment: "No empty or loading state yet. On a phone its rows stack.", special: noSpecial } },
  SummaryList: { skipped: { group: "One list describes one thing.", special: noSpecial } },
  ProgressMeter: { skipped: { special: noSpecial } },
  ProgressBar: { skipped: { group: "Several bars need names: use ProgressMeter.", special: noSpecial } },
  TaskList: { skipped: { group: "It already is a list.", moment: noStates, special: noSpecial } },
  SectionCard: { skipped: { inside: "It is the outer block of a page; nothing wraps it." } },
  Tag: {},
  Count: { skipped: { group: "A row of moving figures distracts.", moment: "It only moves when it first appears.", special: noSpecial } },
  Banner: { skipped: { group: "One announcement at a time.", inside: "It spans a page or section, never a card." } },
  Alert: { skipped: { group: "Several alerts compete: use ValidationSummary." } },
  Toast: { skipped: { inside: "It floats over the page, never inside it.", special: noSpecial } },
  Switch: {},
  Checkbox: { skipped: { alone: "On its own it has no name: use CheckboxField.", special: noSpecial } },
  CheckboxField: { skipped: { special: noSpecial } },
  RadioField: { skipped: { alone: "A single radio can't be unchosen: use CheckboxField.", special: noSpecial } },
  Tabs: { skipped: { group: "One tab bar per area." } },
  SegmentedControl: { skipped: { moment: "It has no loading or error state." } },
  SideNav: { skipped: { group: "One per product.", inside: "It is the frame of the product.", special: noSpecial } },
  TopBar: { skipped: { group: "One per screen.", inside: "It is the frame of the product.", special: noSpecial } },
  PageHeader: { skipped: { inside: "It opens a page; inside a block use SectionCard.", moment: "It does not change with the page's state.", special: noSpecial } },
  Stepper: { skipped: { group: "One flow at a time.", special: noSpecial } },
  Spinner: { skipped: { special: noSpecial } },
  Skeleton: { skipped: { group: "Its example at a moment already groups several.", special: noSpecial } },
  ReadingRing: { skipped: { group: "Lumen reads one thing at a time.", special: "It is itself Lumen's." } },
  ReadingProgress: { skipped: { group: "Lumen reads one thing at a time.", inside: "It is a card of its own.", special: "It is itself Lumen's." } },
  StoryTimeline: { skipped: { group: "One story per flow.", inside: "It runs across the flow's stage.", special: "It is itself Lumen's." } },
  AIField: {},
  ConfidenceMarker: { skipped: { special: "It is itself Lumen's." } },
  ValidationSummary: { skipped: { group: "One summary per form.", inside: "It heads the form; nothing wraps it.", special: "It is itself Lumen's." } },
  AILightCard: { skipped: { inside: "It is a card of its own.", moment: "It has no loading or error state.", special: "It is itself Lumen's." } },
  AILightChip: { skipped: { group: "One mark per surface.", moment: "It does not change." } },
  Halo: { skipped: { group: "The light points at one thing.", special: "It is itself Lumen's." } },
  Card: { skipped: { inside: "Cards don't nest.", moment: "A plain card has no states." } },
  FileViewer: { skipped: { group: "One document at a time.", inside: "It is a panel of its own.", special: noSpecial } },
  IconBadge: { skipped: { group: "One anchor per zone.", moment: "It does not change." } },
  LumenMark: { skipped: { moment: "It does not change.", special: "It is itself Lumen's." } },
  Accordion: { skipped: { group: "It already groups sections.", moment: "Open and closed are the component itself.", special: noSpecial } },
  Dialog: { skipped: { group: "One dialog at a time.", inside: "It sits over the page.", special: noSpecial } },
};
