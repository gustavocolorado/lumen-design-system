import { useEffect, useState } from "react";
import { ThemeProvider, resolvedTheme, useTheme, type Theme } from "./lib/theme";
import { useReducedMotion } from "./lib/motion";
import { Catalog } from "./catalog/Catalog";
import { ToastProvider } from "./components/molecules";
import { Icon } from "./components/atoms";
import { Moon, Sun } from "lucide-react";
import { BeforeAfter } from "./pages/BeforeAfter";
import { Home } from "./pages/Home";
import { IOSReview } from "./pages/IOSReview";
import { IntelligenceLab } from "./pages/IntelligenceLab";
import { PayInvoice } from "./pages/PayInvoice";
import { FlowStage } from "./pages/FlowStage";
import { TokensPage } from "./tokens/TokensPage";

type Route = "components" | "tokens" | "home" | "before-after" | "intelligence" | "pay" | "stage" | "ios";

// Hash routes that start with "#/" are pages; plain anchors (#atoms) stay on the current page.
const readRoute = (): Route => {
  const hash = window.location.hash;
  if (hash.startsWith("#/ios")) return "ios";
  if (hash.startsWith("#/tokens")) return "tokens";
  if (hash.startsWith("#/home")) return "home";
  if (hash.startsWith("#/before-after")) return "before-after";
  if (hash.startsWith("#/intelligence")) return "intelligence";
  if (hash.startsWith("#/pagar")) return "pay";
  if (hash.startsWith("#/flujo")) return "stage";
  return "components";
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

/** The project bar: the page tabs and the theme toggle. Shown above every screen. */
function DevBar({ route, theme, setTheme }: { route: Route; theme: Theme; setTheme: (t: Theme) => void }) {
  const [reducedMotion, setReducedMotion] = useReducedMotion();
  return (
      <div className="dev-bar">
        <nav aria-label="Páginas del proyecto" className="dev-bar__nav">
          <a href="#/components" aria-current={route === "components" ? "page" : undefined}>
            Componentes
          </a>
          <a href="#/tokens" aria-current={route === "tokens" ? "page" : undefined}>
            Tokens
          </a>
          <a href="#/before-after" aria-current={route === "before-after" ? "page" : undefined}>
            Antes y después
          </a>
          <a href="#/ios" aria-current={route === "ios" ? "page" : undefined}>
            iOS nativo
          </a>
          <a href="#/home" aria-current={route === "home" ? "page" : undefined}>Home</a>
          <a href="#/pagar" aria-current={route === "pay" ? "page" : undefined}>Pagar factura</a>
          <a href="#/flujo" aria-current={route === "stage" ? "page" : undefined}>
            Flujo en escena
          </a>
        </nav>
        <button
          type="button"
          className="dev-bar__mode"
          onClick={() => setTheme(resolvedTheme(theme) === "dark" ? "light" : "dark")}
          aria-label={resolvedTheme(theme) === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          title={resolvedTheme(theme) === "dark" ? "Modo claro" : "Modo oscuro"}
        >
          <Icon icon={resolvedTheme(theme) === "dark" ? Sun : Moon} size="sm" />
        </button>
        {/* Motion switch: on = reduced motion. Starts from the system preference; a click makes an explicit choice. */}
        <button type="button" role="switch" aria-checked={reducedMotion} className="dev-bar__switch" onClick={() => setReducedMotion(!reducedMotion)}>
          <span className="dev-bar__switch-label">Reducir movimiento</span>
          <span className="dev-bar__switch-track" aria-hidden="true">
            <span className="dev-bar__switch-thumb" />
          </span>
        </button>
      </div>
  );
}

function Pages({ route }: { route: Route }) {
  const { theme, setTheme } = useTheme();

  // The project bar sits on every screen, product screens included, so the tabs read the same everywhere.
  return (
    <>
      <DevBar route={route} theme={theme} setTheme={setTheme} />
      {route === "home" && <Home />}
      {route === "pay" && <PayInvoice />}
      {route !== "home" && route !== "pay" && (
        <main>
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
