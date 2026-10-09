// Single source of truth for portfolio content. Mirrors Lukasz_Piasecki_Software_Engineer_CV_2026.pdf.

export const profile = {
  name: "Łukasz Piasecki",
  firstName: "Łukasz",
  title: "Software Engineer",
  summary:
    "Software Engineer with 5+ years of experience designing, building and delivering backend and full-stack systems. I apply GenAI and AI agents to automate software delivery workflows.",
  location: "Poland, Netherlands",
  email: "lukasz.piasecki.dev@gmail.com",
  github: "https://github.com/LukaszPiasecki13",
  linkedin: "https://www.linkedin.com/in/lukasz-piasecki-894768208/",
  photoUrl: "/images/my_image.jpg",
  cvUrl: "/pdfs/Lukasz_Piasecki_Software_Engineer_CV_2026.pdf",
  yearsOfExperience: "5+",
  currentCompany: "Deloitte",
  headline: "I turn complex problems into software that lasts, and put AI agents to work shipping it.",
  availability: "Open to new opportunities",
};

export const stats = [
  { value: "5+", label: "years of experience" },
  { value: "~7x", label: "faster selected engineering processes at ABB" },
  { value: "2 products", label: "taken to production as architect and lead (commercial + pro bono)" },
];

export const experience = [
  {
    company: "Deloitte",
    role: "Software Engineer | Technical Ownership",
    period: "2025 – present",
    bullets: [
      "Designed the backend and testing architecture of the Green Data Point application, defining component boundaries, separation of responsibilities and applicable design patterns.",
      "Implemented features using Python, FastAPI, Angular, JavaScript and SQL, covering business logic, REST APIs, database solutions, automated testing, CI/CD and deployments.",
      "Served as the Technical Owner of the CO₂ module, leading technical and architectural decisions, development planning and code reviews, and streamlining the team's operating model and Scrum ceremonies.",
      "Collaborated with the Product Owner and business team, turning requirements, dependencies and risks into implementation plans.",
      "Temporarily took over Project Manager responsibilities, coordinating priorities, team activities and project communication, and representing the technical team in client discussions.",
      "Designed GenAI solutions and AI agents to automate requirements analysis, implementation, test generation and code reviews, using agent orchestration, MCP, RAG and integrations with SDLC tools.",
    ],
    tags: ["Python", "FastAPI", "Angular", "SQL", "CI/CD"],
  },
  {
    company: "ABB R&D",
    role: "IT Systems Engineer (2023 – 2025), Intern (2021 – 2023)",
    period: "2021 – 2025",
    bullets: [
      "Designed Python applications that automated engineering workflows, reducing manual errors and accelerating selected processes by approximately 7x.",
      "Led the backend development of internal applications using Python, Django REST Framework, PostgreSQL and Docker, covering API, business logic, testing and deployment.",
      "Designed modular software components, hardware integration layers and data-processing algorithms, and built a real-time sensor monitoring application showcased at the ABB International Technology Forum.",
      "Owned the technical development and validation of an R&D gateway solution, from initial research and prototyping through implementation and testing.",
      "Progressed from R&D Intern to IT Systems Engineer and was recognized as Employee of the Month during the internship.",
    ],
    tags: ["Python", "Django REST", "PostgreSQL", "Docker"],
  },
];

export const projects = [
  {
    id: "water-monitoring",
    icon: "droplets",
    title: "Water Monitoring System",
    role: "Product & technical lead",
    description:
      "Commercial water infrastructure monitoring platform. I led product and technical development: client collaboration, requirements, backlog and deployment.",
    highlights: [
      "Telemetry and alarm processing with idempotency, deduplication, time-based partitioning, aggregation and delayed-data handling.",
      "Multi-tenancy, RBAC, audit trails and secure session management.",
      "Architecture documented with ADRs, protected by architecture and integration tests and CI.",
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript"],
    note: "Commercial project – details limited.",
  },
  {
    id: "fund-tracker",
    icon: "trending-up",
    image: "/images/FundTracker.png",
    imageBg: "#F6F1E6",
    title: "Fund Tracker",
    role: "Architect & developer",
    description:
      "Full-stack investment portfolio platform that I have used for personal portfolio management for over a year.",
    highlights: [
      "Layered modular monolith using Ports and Adapters, Repository and Unit of Work patterns, enforced by automated architecture tests.",
      "CI, automated testing, strict static analysis, secure authentication and reliable database migrations.",
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript"],
    githubUrl: "https://github.com/LukaszPiasecki13/found-tracker",
  },
  {
    id: "a-paulo",
    icon: "heart-handshake",
    title: "Project a Paulo App",
    role: "Solution Architect, Lead Product Owner & Business Analyst",
    description:
      "Pro bono platform for a volunteer organization supporting elderly people. I led product and technical direction, working directly with the client on requirements, priorities and the backlog.",
    highlights: [
      "Modular full-stack solution with clear component boundaries, REST APIs, data model and authorization.",
      "Delivered to production, documenting architectural decisions and resolving technical and product trade-offs.",
    ],
    technologies: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "React", "TypeScript"],
    githubUrl: "https://github.com/Sikor1337/A-PAULO",
    internalUrl: "/projectapaulo",
    internalLabel: "About the initiative",
  },
  {
    id: "debug-reporting",
    icon: "terminal",
    image: "/images/abb.png",
    imageBg: "#FFFFFF",
    title: "Debug Reporting App - internal",
    role: "Backend developer at ABB R&D",
    description:
      "Internal application for debug reporting and data analysis. I was responsible for developing back-end modules based on Django REST.",
    highlights: [
      "JWT-based authentication, versioned API endpoints, Swagger documentation (drf-yasg) and integration with external REST APIs.",
      "Advanced data analysis using phenomenon modeling, precise error handling and asynchronous data retrieval.",
    ],
    technologies: ["Django REST", "Pandas", "NumPy", "PostgreSQL"],
    popup: "debug-reporting",
    note: "Internal project – no public demo or code.",
  },
];

// Core stack shown prominently; everything else is "also worked with".
export const primarySkills = [
  "Python",
  "JavaScript",
  "SQL",
  "FastAPI",
  "Django REST",
  "PostgreSQL",
  "SQLAlchemy",
  "React",
  "TypeScript",
  "Angular",
  "Docker",
  "CI/CD",
  "Pytest",
  "AI Agents & MCP",
];

export const skillGroups = [
  { title: "Languages", items: ["C++", "C#"] },
  { title: "Data stores", items: ["MySQL", "Redis"] },
  { title: "Cloud & DevOps", items: ["GCP", "Azure", "Terraform", "Git", "Linux", "Bash"] },
  { title: "Data", items: ["Pandas", "NumPy", "SciPy", "Jupyter"] },
  { title: "AI", items: ["RAG", "Prompt Engineering", "AI-Assisted SDLC"] },
  { title: "Testing", items: ["Playwright", "Selenium", "Appium"] },
  { title: "Management", items: ["Agile", "Scrum", "Technical Ownership", "Business Analysis"] },
];

export const education = [
  {
    school: "AGH Cracow",
    degree: "Master of Electronics and Telecommunication",
    period: "2023 – 2024",
  },
  { school: "AGH Cracow", degree: "Bachelor of Electronics", period: "2019 – 2023" },
];

export const certificates = [
  {
    title: "Introduction to Software Architecture",
    issuer: "Sages",
    date: "2025",
    link: null,
    image: null,
  },
  {
    title: "ISTQB® Certified Tester Foundation Level",
    issuer: "SJSI",
    date: "May 2024",
    link: "/pdfs/CTFL4-2024-22325-SJSI_EN_Lukasz_Piasecki.pdf",
    image: "/images/istqb.jpg",
  },
  {
    title: "AgilePM Agile Project Management",
    issuer: "APMG International",
    date: "Nov. 2023",
    link: "https://www.credly.com/badges/91c2c41b-dd4d-4623-83c0-e0b82b67c198/public_url",
    image: "/images/agile.png",
  },
  {
    title: "PRINCE2® Foundation",
    issuer: "PeopleCert",
    date: "Nov. 2023",
    link: "/pdfs/Prince_2_PM_Certyfikat.pdf",
    image: "/images/PRINCE2-Project-Management-PRINCE2-7-Foundation.png",
  },
  {
    title: "Big Data processing using Apache Spark",
    issuer: "Bottega IT Minds",
    date: "Sep. 2023",
    link: "/pdfs/Big_data_certyfikat_Lukasz_Piasecki.pdf",
    image: "/images/illu_apache_spark-28.png",
  },
];

export const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills", smallOnly: true },
  { label: "Certificates", id: "certificates" },
  { label: "Contact", id: "contact" },
];
