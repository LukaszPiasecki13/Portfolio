import { useState } from "react";
import { navItems, profile } from "../data/profile.js";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap">
        <a className="site-name" href="/">
          {profile.name}
        </a>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" aria-label="Main" className={open ? "is-open" : undefined}>
          {navItems.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-cv" href={profile.cvUrl}>
            CV (PDF)
          </a>
        </nav>
      </div>
    </header>
  );
}
