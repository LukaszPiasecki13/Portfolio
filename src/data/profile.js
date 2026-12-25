// Single source of truth for the home page. Case study pages live in caseStudies.js.
// Keep facts in line with the CV PDF (profile.cvUrl).

export const siteUrl = "https://lukasz-portfolio.vercel.app";

export const profile = {
  name: "Łukasz Piasecki",
  jobTitle: "Software Engineer",
  headline: "Software engineer for Python backends, from architecture to production",
  lead: "At Deloitte I designed the backend and testing architecture of the Green Data Point application and served as Technical Owner of its CO₂ module. Before that I spent four years in ABB R&D. I also build the workflows and guardrails that make AI coding agents reliable enough for real projects.",
  email: "lukasz.piasecki.dev@gmail.com",
  github: "https://github.com/LukaszPiasecki13",
  linkedin: "https://www.linkedin.com/in/lukasz-piasecki-894768208/",
  photoUrl: "/images/lukasz-piasecki.jpg",
  cvUrl: "/pdfs/Lukasz_Piasecki_Software_Engineer_CV_2026.pdf",
};

export const quickFacts = [
  { label: "Now", value: "Deloitte, Software Engineer and Technical Owner" },
  { label: "Before", value: "ABB R&D, IT Systems Engineer" },
  { label: "Core stack", value: "Python, FastAPI, Django REST, PostgreSQL, React, Angular" },
  { label: "Based in", value: "Poland and the Netherlands" },
  { label: "Status", value: "Open to new opportunities" },
];

// Every number links to the place where it is explained.
export const results = [
  {
    value: "20.3 s to 0.37 s",
    label:
      "Response time of a list endpoint in the A Paulo app after I replaced 863 database queries with 5.",
    href: "/projects/a-paulo-app#results",
    linkLabel: "How it was measured",
  },
  {
    value: "About 7x faster",
    label: "Selected engineering processes at ABB R&D after I automated them in Python.",
    href: "/#experience",
    linkLabel: "Experience at ABB",
  },
  {
    value: "1,300+ tests",
    label: "Cover the Fund Tracker backend and run in CI on a real PostgreSQL database.",
    href: "/projects/fund-tracker#quality",
    linkLabel: "Quality gates",
  },
];

export const projects = [
  {
    title: "Fund Tracker",
    role: "Architect and developer",
    summary:
      "An investment tracker that derives positions, cash and returns from a ledger of operations. I have used it for my own portfolio for over a year.",
    points: [
      "Layered modular monolith with Ports and Adapters, Repository and Unit of Work.",
      "Module boundaries are enforced by tests that read the code, so a forbidden import fails CI.",
      "Returns are measured as TWR and XIRR and compared with S&P 500, Nasdaq-100 and WIG20.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "React", "TypeScript"],
    caseStudy: "/projects/fund-tracker",
    code: "https://github.com/LukaszPiasecki13/found-tracker",
    image: {
      name: "fund-tracker-compare",
      width: 1440,
      height: 536,
      alt: "Fund Tracker chart comparing the relative return of three demo portfolios over one year",
      caption: "Relative return of three demo portfolios. The interface is in Polish.",
    },
  },
  {
    title: "AI engineering toolkit",
    role: "Author",
    summary:
      "A Claude Code plugin with the agents, skills, coding standards and safety hooks I use across my projects.",
    points: [
      "An SDLC pipeline that stops for human approval after the context and after the plan.",
      "Hooks block destructive commands and reads of credential files, whatever the model decides.",
      "Mechanical work runs as tested Python scripts, so the model reads a short report instead of raw logs.",
    ],
    stack: ["Python", "Claude Code", "AI agents", "GitHub Actions"],
    caseStudy: "/projects/ai-toolkit",
    code: "https://github.com/LukaszPiasecki13/ai-tools",
  },
  {
    title: "Water Monitoring System",
    role: "Product and technical lead",
    summary:
      "A commercial platform for monitoring water infrastructure. I led it from client requirements and backlog to architecture and deployment.",
    points: [
      "Telemetry and alarm processing with idempotency, deduplication, time-based partitioning, aggregation and late data.",
      "Multi-tenancy, role-based access, audit trails and secure session management.",
      "Decisions recorded as ADRs and protected by architecture tests, integration tests and CI.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript"],
    note: "Commercial project, so the code is private.",
  },
  {
    title: "A Paulo app",
    role: "Solution architect, product owner and business analyst",
    summary:
      "A pro bono platform for a volunteer organisation that supports elderly people. I worked directly with the client and led it to production.",
    points: [
      "A data change and its audit entry are saved in one transaction.",
      "Administrators change access rights through groups, without a deployment.",
      "Batch queries cut one list endpoint from 863 database queries to 5.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript"],
    caseStudy: "/projects/a-paulo-app",
    code: "https://github.com/Sikor1337/A-PAULO",
  },
  {
    title: "Debug Reporting App",
    role: "Backend developer, ABB R&D",
    summary:
      "An internal platform that the QA department uses to analyse smart sensor data and find links between reported cases and possible defects.",
    points: [
      "Versioned Django REST API with JWT authentication and Swagger documentation.",
      "Phenomenon detection in sensor data with Pandas and NumPy.",
    ],
    stack: ["Django REST", "PostgreSQL", "Redis", "Pandas", "Docker"],
    caseStudy: "/projects/debug-reporting",
  },
];

export const experience = [
  {
    company: "Deloitte",
    period: "2025 to present",
    roles: ["Software Engineer, technical ownership"],
    points: [
      "Designed the backend and testing architecture of the Green Data Point application: component boundaries, responsibilities and design patterns.",
      "Served as Technical Owner of the CO₂ module, leading architectural decisions, development planning and code reviews, and streamlining the team's Scrum ceremonies.",
      "Built features in Python, FastAPI, Angular and SQL, from business logic and REST APIs to automated tests, CI/CD and deployment.",
      "Designed GenAI solutions and AI agents that automate requirements analysis, implementation, test generation and code review, using agent orchestration, MCP, RAG and SDLC tool integrations.",
      "Took over project management for a time: priorities, team coordination and representing the technical team in client discussions.",
    ],
  },
  {
    company: "ABB R&D",
    period: "2021 to 2025",
    roles: ["IT Systems Engineer, 2023 to 2025", "R&D Intern, 2021 to 2023"],
    points: [
      "Automated engineering workflows in Python, which cut manual errors and made selected processes about 7 times faster.",
      "Led backend development of internal applications in Django REST Framework, PostgreSQL and Docker, covering API, business logic, testing and deployment.",
      "Built a real-time sensor monitoring application that was showcased at the ABB International Technology Forum.",
      "Owned the development and validation of an R&D gateway solution, from research and prototype to implementation and testing.",
      "Named Employee of the Month during the internship, then hired as an engineer.",
    ],
  },
];

export const skills = [
  {
    area: "Backend",
    items: "Python, FastAPI, Django REST Framework, SQLAlchemy, REST API design",
    usedIn: "Deloitte, ABB R&D, Fund Tracker, A Paulo app",
  },
  {
    area: "Data",
    items: "PostgreSQL, SQL, Redis, Pandas, NumPy",
    usedIn: "ABB R&D, Fund Tracker, Water Monitoring System",
  },
  {
    area: "Frontend",
    items: "TypeScript, JavaScript, React, Angular",
    usedIn: "Deloitte, Fund Tracker, A Paulo app",
  },
  {
    area: "AI engineering",
    items: "Agent orchestration, MCP, RAG, prompt engineering, AI-assisted SDLC",
    usedIn: "Deloitte, AI engineering toolkit",
  },
  {
    area: "Quality",
    items: "Pytest, Playwright, strict typing, architecture tests, code review",
    usedIn: "Deloitte, Fund Tracker, A Paulo app",
  },
  {
    area: "Delivery",
    items: "Docker, CI/CD, GitHub Actions, Azure DevOps, Git, Linux",
    usedIn: "Deloitte, ABB R&D, Fund Tracker",
  },
  {
    area: "Ownership",
    items: "Requirements, backlog, architecture decision records, Scrum",
    usedIn: "Deloitte, Water Monitoring System, A Paulo app",
  },
];

export const alsoWorkedWith =
  "C++, C#, MySQL, SciPy, Jupyter, GCP, Azure, Terraform, Bash, Selenium, Appium";

export const education = [
  {
    title: "Electronics and Telecommunications, Master's degree",
    issuer: "AGH University of Krakow",
    date: "2023 to 2024",
  },
  {
    title: "Electronics, Bachelor's degree",
    issuer: "AGH University of Krakow",
    date: "2019 to 2023",
  },
];

export const certificates = [
  {
    title: "ISTQB Certified Tester, Foundation Level",
    issuer: "SJSI",
    date: "May 2024",
    link: "/pdfs/CTFL4-2024-22325-SJSI_EN_Lukasz_Piasecki.pdf",
  },
  {
    title: "AgilePM, Agile Project Management",
    issuer: "APMG International",
    date: "November 2023",
    link: "https://www.credly.com/badges/91c2c41b-dd4d-4623-83c0-e0b82b67c198/public_url",
  },
  {
    title: "PRINCE2 Foundation, 6th edition",
    issuer: "PeopleCert",
    date: "November 2023 to November 2026",
    link: "/pdfs/Prince_2_PM_Certyfikat.pdf",
  },
];

export const courses = [
  { title: "Introduction to Software Architecture", issuer: "Sages", date: "2025" },
  {
    title: "Big Data processing with Apache Spark",
    issuer: "Bottega IT Minds",
    date: "September 2023",
    link: "/pdfs/Big_data_certyfikat_Lukasz_Piasecki.pdf",
  },
];

export const navItems = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];
