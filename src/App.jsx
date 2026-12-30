import { Analytics } from "@vercel/analytics/react";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";

export default function App({ page }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {page.element}
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
