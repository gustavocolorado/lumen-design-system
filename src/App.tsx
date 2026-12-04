import { useEffect, useState } from "react";
import { ThemeProvider } from "./lib/theme";
import { Catalog } from "./catalog/Catalog";
import { ToastProvider } from "./components/molecules";
import { LumenSpark } from "./components/atoms";
import { BeforeAfter } from "./pages/BeforeAfter";
import { Home } from "./pages/Home";
import { Welcome } from "./pages/Welcome";
import { IOSReview } from "./pages/IOSReview";
import { IntelligenceLab } from "./pages/IntelligenceLab";
import { PayInvoice } from "./pages/PayInvoice";
import { FlowStage } from "./pages/FlowStage";
import { TokensPage } from "./tokens/TokensPage";

type Route = "welcome" | "components" | "tokens" | "home" | "before-after" | "intelligence" | "pay" | "stage" | "ios";

// Hash routes that start with "#/" are pages. Plain anchors belong to a page: catalog levels (#atoms) and the
// welcome case study sections (#w-…). With no route, the site opens on Welcome.
const catalogAnchors = ["#foundations", "#atoms", "#molecules", "#organisms", "#intelligence"];
const readRoute = (): Route => {
  const hash = window.location.hash;
  if (hash.startsWith("#/ios")) return "ios";
  if (hash.startsWith("#/tokens")) return "tokens";
  if (hash.startsWith("#/home")) return "home";
  if (hash.startsWith("#/before-after")) return "before-after";
  if (hash.startsWith("#/intelligence")) return "intelligence";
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

  // The Intelligence exploration is designed on the dark surface, so it pins dark.
  return (
    <ThemeProvider forced={route === "intelligence" ? "dark" : undefined}>
      <ToastProvider>
        <Pages route={route} />
      </ToastProvider>
    </ThemeProvider>
  );
}

const projectPages: Array<{ route: Route; href: string; label: string }> = [
  { route: "welcome", href: "#/welcome", label: "Welcome" },
  { route: "tokens", href: "#/tokens", label: "Tokens" },
  { route: "components", href: "#/components", label: "Components" },
  { route: "before-after", href: "#/before-after", label: "Before and after" },
  { route: "home", href: "#/home", label: "Home" },
  { route: "pay", href: "#/pagar", label: "Pay invoice" },
  { route: "stage", href: "#/flujo", label: "Scan flows" },
  { route: "ios", href: "#/ios", label: "Mobile iOS" },
];

/** The project bar: the page tabs and the theme toggle. Shown above every screen. */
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

function Pages({ route }: { route: Route }) {

  // The project bar sits on every screen, product screens included, so the tabs read the same everywhere.
  return (
    <>
      <DevBar route={route} />
      {route === "home" && <Home />}
      {route === "pay" && <PayInvoice />}
      {route !== "home" && route !== "pay" && (
        <main>
        {route === "welcome" && <Welcome />}
        {route === "components" && <Catalog />}
        {route === "before-after" && <BeforeAfter />}
        {route === "intelligence" && <IntelligenceLab />}
        {route === "stage" && <FlowStage />}
        {route === "ios" && <IOSReview />}
        {route === "tokens" && <TokensPage />}
        </main>
      )}
    </>
  );
}
