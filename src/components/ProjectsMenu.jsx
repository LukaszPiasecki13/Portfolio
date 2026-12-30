import { useEffect, useRef } from "react";
import { caseStudies } from "../data/caseStudies.js";

// A native disclosure, so it also opens without JavaScript.
export default function ProjectsMenu({ onNavigate }) {
  const ref = useRef(null);

  useEffect(() => {
    const closeOutside = (event) => {
      if (!ref.current.contains(event.target)) ref.current.open = false;
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  const closeOnEscape = (event) => {
    if (event.key === "Escape" && ref.current.open) {
      event.stopPropagation();
      ref.current.open = false;
      ref.current.querySelector("summary").focus();
    }
  };

  const navigate = () => {
    ref.current.open = false;
    onNavigate();
  };

  return (
    <details ref={ref} className="projects-menu" onKeyDown={closeOnEscape}>
      <summary>Projects</summary>
      <ul>
        {caseStudies.map(({ slug, title }) => (
          <li key={slug}>
            <a href={`/projects/${slug}`} onClick={navigate}>
              {title}
            </a>
          </li>
        ))}
        <li>
          <a href="/#projects" onClick={navigate}>
            All projects
          </a>
        </li>
      </ul>
    </details>
  );
}
