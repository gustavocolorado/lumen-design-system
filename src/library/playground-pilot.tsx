/* The first three playgrounds. Sample copy is in Spanish, like the product. */
import { ArrowRight, CircleCheck, Plus } from "lucide-react";
import { Button, Halo, Tag, type ButtonVariant, type TagStatus } from "../components/atoms";
import { Alert, type AlertStatus } from "../components/molecules";
import { attr, child, element, flag, none, text, when, type Config } from "./playground-kit";

export const pilotPlaygrounds: Record<string, Config> = {
  Button: {
    start: { children: "Pagar factura" },
    offers: { iconStart: flag("iconStart", "Shows a plus before the label"), iconEnd: flag("iconEnd", "Shows an arrow after the label") },
    theme: (v) => (String(v.variant).startsWith("inverse") ? "dark" : undefined),
    note: (v) => (v.variant === "aiLight" ? "aiLight sits inside a Halo, so the example and the code include it." : undefined),
    render: (v) => {
      const button = (
        <Button
          variant={v.variant as ButtonVariant}
          size={v.size as "sm" | "md" | "lg"}
          iconStart={v.iconStart ? Plus : undefined}
          iconEnd={v.iconEnd ? ArrowRight : undefined}
          loading={Boolean(v.loading)}
          disabled={Boolean(v.disabled)}
        >
          {String(v.children)}
        </Button>
      );
      return v.variant === "aiLight" ? <Halo shape="pill" mode="orbit" glow>{button}</Halo> : button;
    },
    code: (v) => {
      const button = element(
        "Button",
        [
          when(v.variant !== "primary", attr("variant", String(v.variant))),
          when(v.size !== "md", attr("size", String(v.size))),
          when(v.iconStart, "iconStart={Plus}"),
          when(v.iconEnd, "iconEnd={ArrowRight}"),
          when(v.loading, "loading"),
          when(v.disabled, "disabled"),
        ],
        child(String(v.children)),
      );
      return v.variant === "aiLight" ? element("Halo", ['shape="pill"', 'mode="orbit"', "glow"], button) : button;
    },
  },
  Tag: {
    start: { children: "Pagada", status: "success" },
    offers: { icon: flag("icon", "Shows an icon before the text") },
    theme: (v) => (v.variant === "glass" ? "dark" : v.variant === "glass-light" ? "light" : undefined),
    render: (v) => (
      <Tag status={v.status as TagStatus} variant={v.variant as "tint" | "glass" | "glass-light"} icon={v.icon ? CircleCheck : undefined}>
        {String(v.children)}
      </Tag>
    ),
    code: (v) =>
      element(
        "Tag",
        [when(v.status !== "neutral", attr("status", String(v.status))), when(v.variant !== "tint", attr("variant", String(v.variant))), when(v.icon, "icon={CircleCheck}")],
        child(String(v.children)),
      ),
  },
  Alert: {
    start: { title: "No pudimos leer la foto", children: "Toma otra con buena luz o sube el PDF de la factura.", status: "critical", action: "none" },
    offers: {
      children: text("children", "What to do next; empty leaves only the title"),
      action: { name: "action", about: "A link when reading more is optional, a button when it is the way out", type: "options", options: ["none", "link", "button"] },
      onDismiss: flag("onDismiss", "Shows the close button"),
    },
    note: (v) => (v.live ? "The preview isn't announced, so it doesn't speak on every change. The code includes it." : v.onDismiss ? "In the preview the close button does nothing." : undefined),
    render: (v) => (
      <Alert
        status={v.status as AlertStatus}
        title={String(v.title)}
        action={
          v.action === "link" ? (
            <button type="button" className="link-button">Ver horarios</button>
          ) : v.action === "button" ? (
            <Button>Subir otro archivo</Button>
          ) : undefined
        }
        onDismiss={v.onDismiss ? none : undefined}
      >
        {String(v.children) || undefined}
      </Alert>
    ),
    code: (v) =>
      element(
        "Alert",
        [
          when(v.status !== "neutral", attr("status", String(v.status))),
          attr("title", String(v.title)),
          when(v.action === "link", 'action={<button type="button" className="link-button">Ver horarios</button>}'),
          when(v.action === "button", "action={<Button>Subir otro archivo</Button>}"),
          when(v.onDismiss, "onDismiss={close}"),
          when(v.live, "live"),
        ],
        v.children ? child(String(v.children)) : undefined,
      ),
  },
};
