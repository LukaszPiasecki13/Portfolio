import { caseStudies } from "./data/caseStudies.js";
import { profile, siteUrl } from "./data/profile.js";
import CaseStudy from "./pages/CaseStudy.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import ProjectAPaulo from "./pages/ProjectAPaulo.jsx";

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.jobTitle,
    description: profile.headline,
    url: `${siteUrl}/`,
    image: siteUrl + profile.photoUrl,
    worksFor: { "@type": "Organization", name: "Deloitte" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "AGH University of Krakow" },
    knowsAbout: ["Python", "FastAPI", "Django", "PostgreSQL", "Software architecture", "AI agents"],
    sameAs: [profile.github, profile.linkedin],
  },
};

// Every page is prerendered to its own HTML file and listed in the sitemap.
export const pages = [
  {
    path: "/",
    title: `${profile.name}, Software Engineer: Python backend and architecture`,
    description:
      "Software engineer with 5+ years of experience in Python backends, system architecture and AI agents. Now at Deloitte, before that in ABB R&D. Case studies and CV.",
    jsonLd: person,
    element: <Home />,
  },
  ...caseStudies.map((study) => ({
    path: `/projects/${study.slug}`,
    title: `${study.title}, case study by ${profile.name}`,
    description: study.metaDescription,
    element: <CaseStudy study={study} />,
  })),
  {
    path: "/projectapaulo",
    title: `Projekt a Paulo, volunteering with ${profile.name}`,
    description:
      "Projekt a Paulo is a volunteer initiative that supports elderly and lonely people with home visits, errands, renovations and company.",
    element: <ProjectAPaulo />,
  },
];

export const notFoundPage = {
  path: "/404",
  title: `Page not found, ${profile.name}`,
  description: "This page does not exist.",
  element: <NotFound />,
};

export const findPage = (pathname) => {
  const path = pathname.replace(/\/+$/, "") || "/";
  return pages.find((page) => page.path === path) ?? notFoundPage;
};
