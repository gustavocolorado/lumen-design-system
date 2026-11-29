/** Interaction rules shown in Foundations. Mirrors docs/interaction-rules.md; change both together. */
export type InteractionStatus = "enforced" | "convention" | "verify";

export type InteractionRule = { id: string; title: string; rule: string; status: InteractionStatus };

export const interactionGroups: Array<{ title: string; rules: InteractionRule[] }> = [
  {
    title: "Actions",
    rules: [
      { id: "R1", title: "One primary action per view", rule: "A view has one primary action. Others are secondary, tonal or ghost.", status: "convention" },
      { id: "R2", title: "Secondary left, primary right", rule: "In an action row, the secondary action is on the left and the primary is last, on the right.", status: "convention" },
      { id: "R3", title: "Same size in a row", rule: "Buttons in one action row share a size. Payment flow rows use lg (48 px).", status: "convention" },
      { id: "R4", title: "Rows align to the end", rule: "Action rows align to the right edge of their container.", status: "convention" },
      { id: "R5", title: "Verb labels, three words", rule: "Button labels are infinitive verbs of three words at most.", status: "convention" },
      { id: "R6", title: "Icon buttons are named", rule: "An icon-only button has a required label that names the action.", status: "enforced" },
      { id: "R7", title: "24 px targets", rule: "Every control has a target of at least 24 × 24 px. Icon-only buttons use 32 or 40 px.", status: "verify" },
    ],
  },
  {
    title: "Focus and keyboard",
    rules: [
      { id: "R8", title: "Focus follows the work", rule: "When a control disappears or a step changes, focus moves to the next meaningful element.", status: "verify" },
      { id: "R9", title: "Summaries move focus", rule: "Each validation problem moves focus to its field, with a visible focus ring.", status: "verify" },
      { id: "R10", title: "Keys match the control", rule: "Controls that move through values respond to arrows, Home and End.", status: "verify" },
      { id: "R10b", title: "Tables move by cell", rule: "A table body is one Tab stop. Up and Down move between records; the focus ring wraps the whole row.", status: "enforced" },
      { id: "R11", title: "Escape closes overlays", rule: "Every overlay closes with Escape.", status: "convention" },
    ],
  },
  {
    title: "Status and feedback",
    rules: [
      { id: "R12", title: "Status always has text", rule: "A status is a label or an icon with a label. Color only reinforces it.", status: "enforced" },
      { id: "R13", title: "Announce what matters", rule: "Only the updates the user must know are announced. Redundant numbers stay quiet.", status: "enforced" },
      { id: "R14", title: "Toasts confirm", rule: "A toast is short and past tense. It never holds the only path to something important.", status: "convention" },
      { id: "R15", title: "Errors name the next step", rule: "An error says what happened and what to do next.", status: "enforced" },
    ],
  },
  {
    title: "Motion and Intelligence",
    rules: [
            { id: "R16", title: "Reduced motion, and a site switch", rule: "Reduced motion is an instant change with no delay. It follows the system setting, or the site's own switch.", status: "enforced" },
      { id: "R17", title: "One meaning per light", rule: "A beam marks a value Clara read. A lit ring marks a suggestion waiting for confirmation.", status: "enforced" },
      { id: "R18", title: "Motion explains the AI", rule: "Reading motion shows the step Clara is on, in reading order.", status: "convention" },
    ],
  },
];

export const statusLabel: Record<InteractionStatus, string> = {
  enforced: "Enforced",
  convention: "Convention",
  verify: "To verify",
};
