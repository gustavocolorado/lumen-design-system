import { useEffect, useState } from "react";
import { ThemeProvider, useTheme, type Theme } from "./lib/theme";
import { Catalog } from "./catalog/Catalog";
import { ToastProvider } from "./components/molecules";
import { BeforeAfter } from "./pages/BeforeAfter";
import { Home } from "./pages/Home";
import { IOSReview } from "./pages/IOSReview";
import { IntelligenceLab } from "./pages/IntelligenceLab";
import { PayInvoice } from "./pages/PayInvoice";
import { FlowStage } from "./pages/FlowStage";
import { TokenPreview } from "./TokenPreview";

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

function Pages({ route }: { route: Route }) {
  const { theme, setTheme } = useTheme();

  // Product screens render full-bleed, without the project bar, so they match the screenshots.
  if (route === "home") return <Home />;
  if (route === "pay") return <PayInvoice />;

  return (
    <>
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
          <a href="#/intelligence" aria-current={route === "intelligence" ? "page" : undefined}>
            Luz de IA
          </a>
          <a href="#/ios" aria-current={route === "ios" ? "page" : undefined}>
            iOS nativo
          </a>
          <a href="#/home">Home</a>
          <a href="#/pagar">Pagar factura</a>
          <a href="#/flujo" aria-current={route === "stage" ? "page" : undefined}>
            Flujo en escena
          </a>
        </nav>
        <label className="dev-bar__theme">
          Tema
          <select value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
            <option value="system">Sistema</option>
            <option value="light">Claro</option>
            <option value="dark">Oscuro</option>
          </select>
        </label>
      </div>
      <main>
        {route === "components" && <Catalog />}
        {route === "before-after" && <BeforeAfter />}
        {route === "intelligence" && <IntelligenceLab />}
        {route === "stage" && <FlowStage />}
        {route === "ios" && <IOSReview />}
        {route === "tokens" && (
          <div className="app">
            <h1 className="app-title">Prism tokens</h1>
            <TokenPreview />
          </div>
        )}
      </main>
    </>
  );
}
