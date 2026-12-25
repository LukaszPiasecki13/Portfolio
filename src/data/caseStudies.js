// One entry per page under /projects/. Every figure here can be checked in the linked repository,
// or comes from the CV when the code is private.

export const caseStudies = [
  {
    slug: "fund-tracker",
    title: "Fund Tracker",
    summary:
      "An investment tracker that derives positions, cash and performance from a ledger of operations.",
    metaDescription:
      "Case study: a FastAPI and React investment tracker built as a layered modular monolith, with architecture rules enforced by tests and 34 decision records.",
    facts: [
      { label: "Role", value: "Architect and developer" },
      { label: "Status", value: "In use for my own portfolio for over a year" },
      {
        label: "Stack",
        value: "Python, FastAPI, SQLAlchemy, PostgreSQL, React, TypeScript",
      },
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/LukaszPiasecki13/found-tracker" }],
    image: {
      name: "fund-tracker-charts",
      width: 1440,
      height: 950,
      alt: "Fund Tracker charts of portfolio value, profit and loss, and net deposits over two years",
      caption: "Portfolio charts on a demo dataset. The interface is in Polish.",
    },
    problem: [
      "A broker statement shows a balance, not performance. Deposits, several currencies and several brokers make it hard to say whether a portfolio beats an index.",
      "Fund Tracker records every buy, sale, dividend, fee and split, then calculates the rest. It imports statements from two Polish brokers, values holdings across currencies and compares returns with market indices.",
    ],
    flow: {
      title: "How a request moves through the backend",
      steps: [
        { name: "API", detail: "Validates input. Never touches repositories." },
        { name: "Services", detail: "Own the transaction and the commit." },
        { name: "Domain", detail: "Pure rules for the ledger and valuation. Standard library only." },
        { name: "Repositories", detail: "The only place that builds queries." },
        { name: "Infrastructure", detail: "PostgreSQL, market data, broker file parsers." },
      ],
    },
    decisions: [
      {
        title: "The ledger is the only source of truth",
        why: "Positions, cash and daily snapshots are all derived from operations. Editing an old operation marks the portfolio as outdated from that day and rebuilds it from there. A change that would break a rule is rejected.",
        cost: "Rebuild logic, and a state in which part of the history is still being recalculated.",
      },
      {
        title: "A request never waits for the market data provider",
        why: "Opening the app used to call Yahoo Finance once per asset. Requests now read only the database, while background jobs fetch prices and exchange rates in batches.",
        cost: "The first view after a new import can show a return as pending for a few seconds.",
      },
      {
        title: "Money is Decimal, charts are float",
        why: "Amounts, prices and quantities stay Decimal from the database to the API. Float is allowed only in chart vectors and in XIRR, after the money calculations are done.",
        cost: "Two numeric paths with an explicit border between them.",
      },
      {
        title: "Architecture rules are executable",
        why: "Tests parse the source code and fail when the API layer imports a repository, when a module uses the repository of another one, or when the market data library appears outside infrastructure.",
        cost: "Each new rule needs a detector, and a test that proves the detector works.",
      },
    ],
    quality: [
      "More than 1,300 backend test functions, run in CI on PostgreSQL 16.",
      "Ruff, mypy in strict mode and a check that database models match the migrations.",
      "Playwright end-to-end tests for the main user journeys.",
      "Secret scanning and dependency audits for both backend and frontend.",
      "34 architecture and business decision records in the repository.",
    ],
    closing: {
      title: "How AI agents fit in",
      text: "I write much of the recent code with AI agents. The decision records, architecture tests, strict typing and CI apply to every change, whoever wrote it. That is what makes the speed safe to use.",
    },
  },
  {
    slug: "ai-toolkit",
    title: "AI engineering toolkit",
    summary:
      "A Claude Code plugin that gives AI coding agents the same standards, workflow and limits in every project.",
    metaDescription:
      "Case study: a tested Claude Code plugin with 24 skills, 4 agents, safety hooks and an SDLC pipeline with human approval gates.",
    facts: [
      { label: "Role", value: "Author" },
      { label: "Status", value: "Used in my own projects, developed since May 2026" },
      { label: "Contents", value: "24 skills, 4 agents, 8 rule sets, 4 hooks" },
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/LukaszPiasecki13/ai-tools" }],
    problem: [
      "AI coding agents are fast but uneven. They forget conventions, can run a destructive command, and spend tokens on work that a script does better.",
      "The toolkit packages my engineering standards as a plugin. It covers Python and FastAPI, TypeScript with React and Angular, PowerShell and ESP32 firmware.",
    ],
    flow: {
      title: "The delivery pipeline",
      steps: [
        { name: "Context", detail: "Collects requirements and acceptance criteria." },
        { name: "Approval", detail: "I confirm the scope.", gate: true },
        { name: "Plan", detail: "Written, linted by a script and reviewed." },
        { name: "Approval", detail: "I accept the plan or send it back.", gate: true },
        { name: "Implementation", detail: "Tests first, then code, review and end-to-end checks." },
      ],
    },
    decisions: [
      {
        title: "Limits are enforced by hooks, not by prompts",
        why: "An instruction file is only context for the model. Scripts that run before each tool call block force pushes, hard resets, recursive deletes and reads of credential files.",
        cost: "Every pattern needs a test that it blocks and a test that it allows. A guard with false alarms gets switched off.",
      },
      {
        title: "Mechanical work belongs in scripts",
        why: "Reading Git state, detecting the stack, scanning for secrets and condensing test output run as standard-library Python. The model receives a short report.",
        cost: "More code to maintain, and a wrong pattern gives a confidently wrong report.",
      },
      {
        title: "One source for two assistants",
        why: "The GitHub Copilot version is generated from the Claude Code version. CI fails when the two differ.",
        cost: "Generated files live in the repository, and Copilot cannot be tuned separately.",
      },
    ],
    quality: [
      "About 300 test functions covering hooks, scripts and pipeline scenarios.",
      "CI validates the plugin manifest and checks that the generated files are current.",
      "Six decision records, including the options that were rejected.",
    ],
    closing: {
      title: "Licence",
      text: "The repository is public so that the work can be read. It is not released as open source.",
    },
  },
  {
    slug: "a-paulo-app",
    title: "A Paulo app",
    summary:
      "A pro bono platform for a volunteer organisation that supports elderly and lonely people.",
    metaDescription:
      "Case study: a pro bono volunteer management platform in FastAPI and React, with atomic audit entries and a list endpoint cut from 863 queries to 5.",
    facts: [
      { label: "Role", value: "Solution architect, lead product owner and business analyst" },
      { label: "Team", value: "Built in a small team" },
      {
        label: "Stack",
        value: "Python, FastAPI, SQLAlchemy, PostgreSQL, React, TypeScript",
      },
    ],
    links: [
      { label: "Code on GitHub", href: "https://github.com/Sikor1337/A-PAULO" },
      { label: "About the initiative", href: "/projectapaulo" },
    ],
    problem: [
      "Coordinators match volunteers with the people they visit, run recruitment and keep records about people who need help. That data is sensitive, and many volunteers join and leave.",
      "I worked with the organisation on requirements and priorities, kept the backlog, designed the architecture and resolved product and technical trade-offs up to the production release.",
    ],
    decisions: [
      {
        title: "A change and its audit entry are one transaction",
        why: "It must always be clear who changed a person's record. The database session refuses to commit a change that has no audit entry.",
        cost: "Every new write has to handle auditing, and parts that are not covered yet need an explicit opt-out.",
      },
      {
        title: "Access comes from groups, not from fixed roles",
        why: "Permissions are a fixed catalogue in code, and administrators combine them into groups. The organisation changes who can do what without a deployment.",
        cost: "Each new action needs its own permission, a migration and a test for denied access.",
      },
      {
        title: "Recruitment forms work without an account",
        why: "Candidates should not have to register first. Public endpoints require a recruitment token and are rate limited.",
        cost: "The limit is kept in process memory, so it is not shared between workers.",
      },
    ],
    results: {
      title: "Removing repeated queries",
      intro:
        "Two lists ran extra queries for every row. I replaced them with batch queries and added tests that fail when the number of queries grows with the data.",
      columns: ["List", "Before", "After", "Queries"],
      rows: [
        ["Beneficiaries, 1,000 rows", "20.3 s", "0.37 s", "863 to 5"],
        ["Volunteers, 200 rows", "24.7 s", "0.39 s", "1,039 to 9"],
      ],
      note: "Median of five local runs against a remote PostgreSQL database with 1,510 beneficiaries and 610 volunteers. These are not production measurements.",
    },
    quality: [
      "About 370 backend test functions, plus Vitest tests in the frontend.",
      "Query count tests for the list endpoints.",
      "14 architecture and business decision records in the repository.",
    ],
  },
  {
    slug: "debug-reporting",
    title: "Debug Reporting App",
    summary:
      "An internal ABB platform for analysing smart sensor data and reporting on possible defects.",
    metaDescription:
      "Case study: backend of an internal ABB R&D platform for smart sensor analysis, built with Django REST Framework, PostgreSQL, Redis, Pandas and NumPy.",
    facts: [
      { label: "Role", value: "Backend developer, ABB R&D" },
      { label: "Users", value: "QA department" },
      {
        label: "Stack",
        value: "Django REST, PostgreSQL, Redis, Pandas, NumPy, Docker, Azure DevOps",
      },
    ],
    links: [],
    problem: [
      "Quality engineers needed to see whether separate sensor cases pointed to the same defect. Measurements, device details and reports had to come together in one place.",
      "I was responsible for the backend modules. The frontend was built in Angular.",
    ],
    built: [
      "Detection and classification of known patterns in sensor data, with Pandas and NumPy.",
      "Drivers for ABB cloud APIs with token authentication, data transformation and error mapping.",
      "Reports for a chosen date range with measurements, charts and detected phenomena, exported to HTML or Excel.",
      "A versioned REST API split into modular Django apps, with JWT authentication and Swagger documentation.",
      "Central error handling, so the frontend always receives the same response structure.",
    ],
    quality: [
      "Unit and integration tests for backend endpoints.",
      "Docker images, Azure DevOps pipelines, and production deployment with Gunicorn behind Nginx.",
    ],
    closing: {
      title: "Confidentiality",
      text: "This is an internal ABB project, so the code and screenshots are not public.",
    },
  },
];
