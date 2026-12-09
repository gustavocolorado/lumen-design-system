/* Icons and icon actions. Sample copy is in Spanish, like the product. */
import { CreditCard, Home, Receipt, Upload, Wallet, X } from "lucide-react";
import { Icon, IconBadge, IconButton, LumenMark, type IconBadgeSurface, type IconSize } from "../components/atoms";
import { attr, choice, element, plain, text, type Config, type Values } from "./playground-kit";

export const sampleIcons = { Home, Receipt, CreditCard, Wallet, Upload };
export const iconChoice = choice("icon", "A few of the icons the product uses", Object.keys(sampleIcons));
export const iconOf = (v: Values) => sampleIcons[v.icon as keyof typeof sampleIcons];

export const actionPlaygrounds: Record<string, Config> = {
  IconButton: {
    start: { icon: "Home", label: "Ir al inicio" },
    offers: { icon: iconChoice },
    render: (v) => <IconButton icon={iconOf(v)} label={String(v.label)} size={v.size as "sm" | "md"} />,
    code: (v) => element("IconButton", [`icon={${v.icon}}`, attr("label", String(v.label)), ...plain("IconButton", v, "size")]),
  },
  Icon: {
    start: { icon: "Home" },
    offers: { icon: iconChoice, label: text("label", "Only when the icon says something the text doesn't") },
    render: (v) => <Icon icon={iconOf(v)} size={v.size as IconSize} label={String(v.label) || undefined} />,
    code: (v) => element("Icon", [`icon={${v.icon}}`, ...plain("Icon", v, "size", "label")]),
  },
  IconBadge: {
    start: { icon: "Upload" },
    offers: { icon: iconChoice },
    // On the page color its circle can't be seen: it sits on the surface it expects.
    render: (v) => (
      <span className="lib__surface">
        <IconBadge icon={iconOf(v)} surface={v.surface as IconBadgeSurface} />
      </span>
    ),
    code: (v) => element("IconBadge", [`icon={${v.icon}}`, ...plain("IconBadge", v, "surface")]),
  },
  LumenMark: {
    render: () => <Icon icon={LumenMark} size="lg" label="Lumen" />,
    code: () => element("Icon", ["icon={LumenMark}", 'size="lg"', 'label="Lumen"']),
  },
  Dialog: {
    start: { open: true, title: "Resumen del pago" },
    offers: { onClose: "it closes the window", actions: "buttons of the header" },
    wide: true,
    note: () => "A picture of the dialog: a second window over this one would hide the controls.",
    render: (v, set) =>
      v.open ? (
        <div className="dialog__panel lib__dialog-picture">
          <div className="dialog__header">
            <span className="dialog__title">{String(v.title)}</span>
            <IconButton icon={X} label="Cerrar" size="md" onClick={() => set("open", false)} />
          </div>
          <div className="dialog__body">$18,336.40 a Papelería Lumbre.</div>
        </div>
      ) : (
        <span>Cerrado</span>
      ),
    code: (v) => element("Dialog", [`open={${v.open}}`, attr("title", String(v.title)), "onClose={close}", ...plain("Dialog", v, "size")], "$18,336.40 a Papelería Lumbre."),
  },
};
