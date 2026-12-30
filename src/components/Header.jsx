import { useRef, useState } from "react";
import { navItems, profile } from "../data/profile.js";
import ProjectsMenu from "./ProjectsMenu.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  const closeOnEscape = (event) => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      buttonRef.current.focus();
    }
  };

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <div className="wrap">
        <a className="site-name" href="/">
          {profile.name}
        </a>
        <button
          ref={buttonRef}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" aria-label="Main" className={open ? "is-open" : undefined}>
          {navItems.map(({ label, href }) =>
            href === "/#projects" ? (
              <ProjectsMenu key={href} onNavigate={() => setOpen(false)} />
            ) : (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ),
          )}
          <a className="nav-cv" href={profile.cvUrl}>
            CV (PDF)
          </a>
        </nav>
      </div>
    </header>
  );
}
