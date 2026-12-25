import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export { notFoundPage, pages } from "./pages.jsx";
export { siteUrl } from "./data/profile.js";

export const render = (page) =>
  renderToString(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  );
