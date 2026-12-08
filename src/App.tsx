import { useEffect, useState, type FocusEvent, type KeyboardEvent, type MouseEvent } from "react";
import { Blocks, BookOpen, Columns2, House, Palette, PanelLeftClose, PanelLeftOpen, ScanLine, Smartphone, Wallet, type LucideIcon } from "lucide-react";
import { ThemeProvider } from "./lib/theme";
import { Catalog } from "./catalog/Catalog";
import { NavItem, ToastProvider } from "./components/molecules";
import { IconButton, LumenSpark } from "./components/atoms";
import { useMediaQuery } from "./lib/media";
import { cx } from "./lib/cx";
import { BeforeAfter } from "./pages/BeforeAfter";
import { Home } from "./pages/Home";
import { Welcome } from "./pages/Welcome";
import { IOSReview } from "./pages/IOSReview";
import { AILightLab } from "./pages/AILightLab";
import { PayInvoice } from "./pages/PayInvoice";
import { FlowStage } from "./pages/FlowStage";
import { TokensPage } from "./tokens/TokensPage";

type Route = "welcome" | "components" | "tokens" | "home" | "before-after" | "ai-light" | "pay" | "stage" | "ios";

// Hash routes that start with "#/" are pages. Plain anchors belong to a page: catalog levels (#atoms) and the
// welcome case study sections (#w-…). With no route, the site opens on Welcome.
const catalogAnchors = ["#library", "#foundations", "#atoms", "#molecules", "#organisms", "#ai-light"];
const readRoute = (): Route => {
  const hash = window.location.hash;
  if (hash.startsWith("#/ios")) return "ios";
  if (hash.startsWith("#/tokens")) return "tokens";
  if (hash.startsWith("#/home")) return "home";
  if (hash.startsWith("#/before-after")) return "before-after";
  if (hash.startsWith("#/ai-light")) return "ai-light";
  if (hash.startsWith("#/pagar")) return "pay";
  if (hash.startsWith("#/flujo")) return "stage";
  if (hash.startsWith("#/components") || catalogAnchors.includes(hash)) return "components";
  return "welcome";
};

export function App() {
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // The AI light exploration is designed on the dark surface, so it pins dark.
  return (
    <ThemeProvider forced={route === "ai-light" ? "dark" : undefined}>
      <ToastProvider>
        <Pages route={route} />
      </ToastProvider>
    </ThemeProvider>
  );
}

const projectPages: Array<{ route: Route; href: string; label: string; icon: LucideIcon }> = [
  { route: "welcome", href: "#/welcome", label: "Welcome", icon: BookOpen },
  { route: "tokens", href: "#/tokens", label: "Tokens", icon: Palette },
  { route: "components", href: "#/components", label: "Components", icon: Blocks },
  { route: "before-after", href: "#/before-after", label: "Before and after", icon: Columns2 },
  { route: "home", href: "#/home", label: "Home", icon: House },
  { route: "pay", href: "#/pagar", label: "Pay invoice", icon: Wallet },
  { route: "stage", href: "#/flujo", label: "Scan flows", icon: ScanLine },
  { route: "ios", href: "#/ios", label: "Mobile iOS", icon: Smartphone },
];

/** Phones: the page tabs in a bar above the screen. */
function DevBar({ route }: { route: Route }) {
  return (
    <div className="dev-bar" lang="en">
      <nav aria-label="Project pages" className="dev-bar__nav">
        {projectPages.map((page) => (
          <a key={page.href} href={page.href} aria-current={route === page.route ? "page" : undefined}>
            {/* The selected page carries Lumen's sparkle. Decorative: aria-current already says which page it is. */}
            {route === page.route && <LumenSpark />}
            {page.label}
          </a>
        ))}
      </nav>
    </div>
  );
}

const SIDEBAR_KEY = "lux-site-nav";
/** From this page on, the menu is the screens that put the system to the test. */
const validationsStart = projectPages.findIndex((page) => page.route === "before-after");

/** Open unless the person collapsed it. */
function startsOpen() {
  try {
    return window.localStorage.getItem(SIDEBAR_KEY) !== "collapsed";
  } catch {
    return true;
  }
}

/**
 * Wider screens: the same pages in a side bar that collapses to a rail of icons. With room (1100px and up) it
 * stays as the person left it. With less, it starts collapsed and opens over the screen, so nothing gets squeezed.
 */
function Sidebar({ route }: { route: Route }) {
  const roomy = useMediaQuery("(min-width: 1100px)");
  const [pinned, setPinned] = useState(startsOpen);
  const [over, setOver] = useState(false);
  const open = roomy ? pinned : over;
  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    // Safari doesn't focus what is clicked, and Escape and closing on leave both depend on focus.
    event.currentTarget.focus();
    if (!roomy) return setOver(!over);
    try {
      window.localStorage.setItem(SIDEBAR_KEY, pinned ? "collapsed" : "open");
    } catch {
      // Storage blocked: the choice still applies for this visit.
    }
    setPinned(!pinned);
  };
  // Over the screen, it closes like any overlay: Escape, choosing a page, or moving elsewhere.
  useEffect(() => setOver(false), [route, roomy]);
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape" || roomy || !over) return;
    setOver(false);
    event.currentTarget.querySelector("button")?.focus();
  };
  const onBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOver(false);
  };
  const link = (page: (typeof projectPages)[number]) => (
    <NavItem key={page.href} href={page.href} label={page.label} icon={page.icon} active={route === page.route} collapsed={!open} />
  );
  return (
    <aside className={cx("site-nav", !open && "site-nav--collapsed")} lang="en" tabIndex={-1} onKeyDown={onKeyDown} onBlur={onBlur}>
      <div className="site-nav__head">
        {open && <span className="site-nav__title">Lux</span>}
        <IconButton icon={open ? PanelLeftClose : PanelLeftOpen} label={open ? "Collapse menu" : "Expand menu"} size="md" onClick={toggle} />
      </div>
      <nav aria-label="Project pages" className="site-nav__pages">
        {projectPages.slice(0, validationsStart).map(link)}
        <div role="group" aria-labelledby="site-nav-validations" className="site-nav__section">
          {/* Collapsed, the line alone separates; the name stays for screen readers. */}
          <p id="site-nav-validations" className={open ? "site-nav__section-title" : "visually-hidden"}>
            DS Validations
          </p>
          {projectPages.slice(validationsStart).map(link)}
        </div>
      </nav>
    </aside>
  );
}

function Pages({ route }: { route: Route }) {
  const narrow = useMediaQuery("(max-width: 720px)");
  // Screens framed inside another page (Before and after, Scan flows) show the product alone.
  const embedded = window.frameElement !== null;

  // The project menu sits on every screen, product screens included, so it reads the same everywhere.
  return (
    <div className={cx("site", embedded && "site--embedded")}>
      {!embedded && (narrow ? <DevBar route={route} /> : <Sidebar route={route} />)}
      <div className="site__content">
        {route === "home" && <Home />}
        {route === "pay" && <PayInvoice />}
        {route !== "home" && route !== "pay" && (
          <main>
            {route === "welcome" && <Welcome />}
            {route === "components" && <Catalog />}
            {route === "before-after" && <BeforeAfter />}
            {route === "ai-light" && <AILightLab />}
            {route === "stage" && <FlowStage />}
            {route === "ios" && <IOSReview />}
            {route === "tokens" && <TokensPage />}
          </main>
        )}
      </div>
    </div>
  );
}
