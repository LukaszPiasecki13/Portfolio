import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/instrument-sans";
import "./styles.css";
import App from "./App.jsx";
import { findPage } from "./pages.jsx";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App page={findPage(window.location.pathname)} />
  </StrictMode>
);

// Production pages are prerendered (scripts/prerender.js). The dev server starts from an empty root.
if (root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
