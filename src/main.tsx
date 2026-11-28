import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/base.css";
import "./App.css";

// Pin the theme before the first paint so an embedded page (the before/after iframe) doesn't flash dark.
const pinned = window.location.hash.match(/theme=(light|dark)/);
if (pinned) document.documentElement.setAttribute("data-theme", pinned[1]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
