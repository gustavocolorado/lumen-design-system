import { useEffect, useState } from "react";
import { Catalog } from "./catalog/Catalog";
import { ToastProvider } from "./components/molecules";
import { BeforeAfter } from "./pages/BeforeAfter";
import { Home } from "./pages/Home";
import { IntelligenceLab } from "./pages/IntelligenceLab";
import { PayInvoice } from "./pages/PayInvoice";
import { FlowStage } from "./pages/FlowStage";
import { TokenPreview } from "./TokenPreview";

type Theme = "system" | "light" | "dark";
type Route = "components" | "tokens" | "home" | "before-after" | "intelligence" | "pay" | "stage";

// Hash routes that start with "#/" are pages; plain anchors (#atoms) stay on the current page.
const readRoute = (): Route => {
  const hash = window.location.hash;
  if (hash.startsWith("#/tokens")) return "tokens";
  if (hash.startsWith("#/home")) return "home";
  if (hash.startsWith("#/before-after")) return "before-after";
  if (hash.startsWith("#/intelligence")) return "intelligence";
  if (hash.startsWith("#/pagar")) return "pay";
  if (hash.startsWith("#/flujo")) return "stage";
  return "components";
};

export function App() {
  // "?theme=light" in the hash pins a theme, so the before/after iframe matches the light screenshot.
  const [theme, setTheme] = useState<Theme>(() => {
    const m = window.location.hash.match(/theme=(light|dark)/);
    return m ? (m[1] as Theme) : "system";
  });
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    const root = document.documentElement;
    // The Intelligence exploration is designed on the dark surface, so it pins dark.
    const effective = route === "intelligence" ? "dark" : theme;
    if (effective === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", effective);
  }, [theme, route]);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Product screens render full-bleed, without the project bar, so they match the screenshots.
  if (route === "home" || route === "pay") {
    return <ToastProvider>{route === "home" ? <Home /> : <PayInvoice />}</ToastProvider>;
  }

  return (
    <ToastProvider>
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
        {route === "tokens" && (
          <div className="app">
            <h1 className="app-title">Prism tokens</h1>
            <TokenPreview />
          </div>
        )}
      </main>
    </ToastProvider>
  );
}
