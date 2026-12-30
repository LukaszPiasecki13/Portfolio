// Single source of truth for the home page. Case study pages live in caseStudies.js.
// Keep facts in line with the CV PDF (profile.cvUrl).

export const siteUrl = "https://lukasz-portfolio.vercel.app";

export const profile = {
  name: "Łukasz Piasecki",
  jobTitle: "Software Engineer",
  headline: "Software engineer for full-stack, backend and AI products",
  lead: "I build whole products: Python services, React and Angular interfaces, and AI agents that speed up the work around them. At Deloitte I designed the backend and testing architecture of the Green Data Point application and served as Technical Owner of its CO₂ module. At ABB R&D my Python automation made selected engineering processes about 7 times faster, and my real-time sensor monitoring application was showcased at the ABB International Technology Forum.",
  email: "lukasz.piasecki.dev@gmail.com",
  github: "https://github.com/LukaszPiasecki13",
  linkedin: "https://www.linkedin.com/in/lukasz-piasecki-894768208/",
  photoUrl: "/images/lukasz-piasecki.jpg",
  cvUrl: "/pdfs/Lukasz_Piasecki_Software_Engineer_CV_2026.pdf",
};

export const quickFacts = [
  { label: "Now", value: "Deloitte, Software Engineer" },
  { label: "Before", value: "ABB R&D, IT Systems Engineer" },
  { label: "Core stack", value: "Python, TypeScript, React, Angular, FastAPI, PostgreSQL, AI agents" },
  { label: "Based in", value: "Poland and the Netherlands" },
  { label: "Status", value: "Open to new opportunities" },
];

export const results = [
  {
    value: "5+ years",
    label:
      "Building backend and full-stack systems at ABB R&D and Deloitte, including two years as an R&D intern.",
  },
  {
    value: "About 7x faster",
    label:
      "Selected engineering processes at ABB R&D after I automated them in Python, with fewer manual errors.",
  },
  {
    value: "863 to 5 queries",
    label:
      "N+1 queries removed from a list in the A Paulo app. In a local benchmark it went from 20.3 s to 0.37 s.",
    href: "/projects/a-paulo-app#results",
    linkLabel: "How it was measured",
  },
];

// The three kinds of role the site is written for, each with proof elsewhere on the site.
export const focusAreas = [
  {
    title: "Full-stack engineering",
    text: "I take a feature from the database to the screen. At Deloitte I work in FastAPI and Angular. In my own products I use FastAPI with React and TypeScript.",
    proof: "Fund Tracker: a React 19 interface with charts, imports and about 290 frontend tests.",
    href: "/projects/fund-tracker",
    linkLabel: "See Fund Tracker",
  },
  {
    title: "Backend engineering",
    text: "I design APIs, data models and module boundaries that survive change, in FastAPI, Django REST and PostgreSQL.",
    proof: "A Paulo app: one list went from 863 database queries to 5.",
    href: "/projects/a-paulo-app",
    linkLabel: "See the A Paulo app",
  },
  {
    title: "AI engineering",
    text: "At Deloitte I designed GenAI solutions and agents for analysis, testing and code review, using orchestration, MCP and RAG.",
    proof: "AI engineering toolkit: 24 skills, 4 agents, safety hooks and human approval gates.",
    href: "/projects/ai-toolkit",
    linkLabel: "See the AI toolkit",
  },
];

export const projects = [
  {
    title: "Fund Tracker",
    role: "Architect and full-stack developer",
    summary:
      "An investment tracker that derives positions, cash and returns from a ledger of operations. I have used it for my own portfolio for over a year.",
    points: [
      "Layered modular monolith with Ports and Adapters, Repository and Unit of Work.",
      "React 19 and TypeScript interface with interactive charts, broker file imports and about 290 tests.",
      "Module boundaries are enforced by tests that read the code, so a forbidden import fails CI.",
      "Returns are measured as TWR and XIRR and compared with S&P 500, Nasdaq-100 and WIG20.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "React", "TypeScript"],
    caseStudy: "/projects/fund-tracker",
    code: "https://github.com/LukaszPiasecki13/found-tracker",
    image: {
      name: "fund-tracker-compare",
      width: 1440,
      height: 630,
      alt: "Fund Tracker chart comparing the return of three demo portfolios with S&P 500, Nasdaq-100 and WIG20 over two years",
      caption: "Three demo portfolios against S&P 500, Nasdaq-100 and WIG20. Synthetic data; the interface is in Polish.",
    },
  },
  {
    title: "Water Monitoring System",
    role: "Product and technical lead",
    summary:
      "A commercial platform that watches water infrastructure from the sensor to the screen. I lead it from client requirements to architecture, code and deployment.",
    points: [
      "One product across three layers: gateway firmware in C++, a FastAPI backend and a React dashboard.",
      "Telemetry that survives lost connections: retries never create duplicates, and late data still raises the right alarm.",
      "Multi-tenancy, role-based access and an audit trail that code cannot bypass by accident.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "C++"],
    caseStudy: "/projects/water-monitoring",
    note: "Commercial project, so the code is private.",
  },
  {
    title: "AI engineering toolkit",
    role: "Author",
    summary:
      "A Claude Code plugin with the agents, skills, coding standards and safety hooks I use across my projects.",
    points: [
      "An SDLC pipeline that stops for human approval after the context and after the plan.",
      "Hooks block common destructive commands and reads of credential files before they run.",
      "Scripts do the mechanical work and measure the token cost of each component, so context stays small.",
    ],
    stack: ["Python", "Claude Code", "AI agents", "GitHub Actions"],
    caseStudy: "/projects/ai-toolkit",
    code: "https://github.com/LukaszPiasecki13/ai-tools",
  },
  {
    title: "A Paulo app",
    role: "Solution architect, product owner and business analyst",
    summary:
      "A pro bono platform for a volunteer organisation that supports elderly people. I worked directly with the client and led it to production.",
    points: [
      "I owned requirements, priorities and the backlog, and designed the architecture.",
      "I wrote about half of the React and TypeScript frontend, and cut one list from 863 database queries to 5.",
      "Built in a small team, with audited data changes and access rights managed through groups.",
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
      "Versioned Django REST API with JWT authentication, split into modular apps.",
      "Detection of known fault patterns in sensor data with Pandas and NumPy.",
      "Clients for ABB cloud APIs, and reports with charts exported to HTML or Excel.",
    ],
    stack: ["Django REST", "PostgreSQL", "Redis", "Pandas", "Docker"],
    note: "Internal ABB project, so the code and screenshots are not public.",
  },
];

export const experience = [
  {
    company: "Deloitte",
    period: "2025 to present",
    roles: ["Software Engineer, technical ownership"],
    points: [
      "Built full-stack features in Python, FastAPI, Angular, JavaScript and SQL, from the database and REST APIs to the interface, automated tests, CI/CD and deployment.",
      "Designed GenAI solutions and AI agents that automate requirements analysis, implementation, test generation and code review, using agent orchestration, MCP, RAG and SDLC tool integrations.",
      "Designed the backend and testing architecture of the Green Data Point application: component boundaries, responsibilities and design patterns.",
      "Served as Technical Owner of the CO₂ module, leading architectural decisions, development planning and code reviews, and streamlining the team's Scrum ceremonies.",
      "Temporarily took over project management: priorities, team coordination and representing the technical team in client discussions.",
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
    usedIn:
      "FastAPI at Deloitte, in Fund Tracker and the A Paulo app. Django REST at ABB R&D.",
  },
  {
    area: "Frontend",
    items: "TypeScript, JavaScript, React, Angular, TanStack Query, MUI, Tailwind CSS, Vite",
    usedIn: "Angular at Deloitte. React and TypeScript in Fund Tracker and the A Paulo app.",
  },
  {
    area: "AI engineering",
    items: "Agent orchestration, MCP, RAG, prompt engineering, Claude Code, guardrails, AI-assisted SDLC",
    usedIn: "Agents, MCP and RAG at Deloitte. Agent workflows and hooks in my AI toolkit.",
  },
  {
    area: "Data",
    items: "PostgreSQL, SQL, Redis, Pandas, NumPy",
    usedIn: "PostgreSQL at ABB R&D and in my own products. Redis and Pandas at ABB R&D.",
  },
  {
    area: "Quality",
    items: "Pytest, Vitest, Playwright, strict typing, architecture tests, code review",
    usedIn: "Testing and code review at Deloitte. Everything listed here in Fund Tracker.",
  },
  {
    area: "Delivery",
    items: "Docker, CI/CD, GitHub Actions, Azure DevOps, Git, Linux",
    usedIn:
      "CI/CD at Deloitte. Docker and Azure DevOps at ABB R&D. GitHub Actions in my own projects.",
  },
  {
    area: "Ownership",
    items: "Requirements, backlog, architecture decision records, Scrum",
    usedIn: "Deloitte, Water Monitoring System and the A Paulo app.",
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
    date: "November 2023, valid until November 2026",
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
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];
