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
      { label: "Role", value: "Architect and full-stack developer" },
      { label: "Status", value: "In use for my own portfolio for over a year" },
      {
        label: "Stack",
        value: "Python, FastAPI, SQLAlchemy, PostgreSQL, React 19, TypeScript, TanStack Query, MUI",
      },
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/LukaszPiasecki13/found-tracker" }],
    image: {
      name: "fund-tracker-charts",
      width: 1440,
      height: 894,
      alt: "Fund Tracker screen with a chart of account value against net deposits over two years",
      caption: "Account value against net deposits on synthetic demo data. The interface is in Polish.",
    },
    problem: [
      "A broker statement shows a balance, not performance. Deposits, several currencies and several brokers make it hard to say whether a portfolio beats an index.",
      "Fund Tracker records every buy, sale, dividend, fee and split, then calculates the rest. It imports statements from two Polish brokers, values holdings across currencies and compares returns with market indices.",
    ],
    flow: {
      title: "How a request moves through the backend",
      steps: [
        { name: "API", detail: "Validates input. Never touches repositories." },
        {
          name: "Services",
          detail:
            "Own the transaction. They call the domain layer: pure ledger and valuation rules without a database.",
        },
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
        title: "Opening a portfolio does not wait for market data",
        why: "Opening the app used to call Yahoo Finance once per asset. Portfolio and position views now read stored data, while background jobs fetch prices and exchange rates in batches.",
        cost: "After a new import a return can show as pending for a few seconds, and the first chart of a new asset may still fetch missing history.",
      },
      {
        title: "The interface asks again only while a result is pending",
        why: "TanStack Query holds all server data. When a return is still being recalculated, the screen checks every 3 seconds, at most 10 times, and stops once the value is ready. Pages load on demand.",
        cost: "The API has to say explicitly that a value is pending, and every screen has to show that state.",
      },
      {
        title: "Money is Decimal, charts are float",
        why: "Amounts, prices and quantities stay Decimal from the database to the API. Float is allowed only in statistics, such as chart vectors, benchmark figures and XIRR.",
        cost: "Two numeric paths with an explicit boundary between them.",
      },
      {
        title: "Architecture rules are executable",
        why: "Tests parse the source code and fail when the API layer imports a repository, when a module uses the repository of another one, or when the market data library appears outside infrastructure.",
        cost: "Each new rule needs a detector, and a test that proves the detector works.",
      },
    ],
    quality: [
      "More than 1,300 backend test functions in CI, about 130 of them against PostgreSQL 16.",
      "CI gates with Ruff, mypy in strict mode and a check that database models match the migrations.",
      "About 290 frontend tests in Vitest and Testing Library, with TypeScript in strict mode.",
      "A Playwright end-to-end suite for the main user journeys, run outside CI.",
      "Secret scanning, plus dependency audits that report without blocking a merge.",
      "34 architecture and business decision records in the repository.",
    ],
    closing: {
      title: "How AI agents fit in",
      text: "I write much of the recent code with AI agents. The decision records, architecture tests, strict typing and CI apply to every change, whoever wrote it. That is what makes the speed safe to use.",
    },
  },
  {
    slug: "water-monitoring",
    title: "Water Monitoring System",
    summary:
      "A commercial platform that watches water infrastructure from the sensor to the screen, and tells people when something needs attention.",
    metaDescription:
      "Case study: a commercial telemetry platform with C++ gateway firmware, a FastAPI backend and a React dashboard, built for unreliable connections.",
    facts: [
      { label: "Role", value: "Product and technical lead" },
      {
        label: "My part",
        value: "Client requirements, architecture, backend, frontend and gateway firmware",
      },
      {
        label: "Stack",
        value: "Python, FastAPI, SQLAlchemy, PostgreSQL, React, TypeScript, ECharts, C++",
      },
    ],
    links: [{ label: "Ask me about it", href: "/#contact" }],
    problem: [
      "Pumps, tanks and pipes work in places nobody visits every day. A fault found late is expensive, and the mobile connection there is often the weakest part of the system.",
      "The platform reads industrial sensors through a gateway on site, sends the data to the cloud, checks it against alarm rules and shows it in a dashboard. The hard part is staying correct when messages arrive twice, late or in bulk.",
      "This is a commercial product. The client, the hardware, the prices and the security design are left out here on purpose.",
    ],
    flow: {
      title: "From the sensor to the screen",
      steps: [
        { name: "Gateway", detail: "C++ firmware reads sensors and sums up short time windows." },
        { name: "Ingestion", detail: "Validates each packet and skips what is already stored." },
        { name: "Storage", detail: "PostgreSQL, partitioned by time." },
        { name: "Rules", detail: "Decide when an alarm starts and when it ends." },
        { name: "Dashboard", detail: "Live state, charts, alarm history and settings." },
      ],
    },
    decisions: [
      {
        title: "Sending the same data twice is harmless",
        why: "A gateway that loses its connection sends its readings again. The measuring point and the start of the time window are the primary key, so one bulk insert stores what is new and skips the rest without looking anything up first.",
        cost: "Duplicate packets and duplicate readings need two different techniques in one request.",
      },
      {
        title: "Alarms follow the time of the measurement",
        why: "Readings are judged in the order they were taken, not the order they arrived. The result is the same whether the data came live or after an outage.",
        cost: "An alarm can appear after the event is already over, so the interface has to show that it was detected late.",
      },
      {
        title: "The alarm engine is a pure function",
        why: "It takes a rule, the readings, the current alarm and the time, and returns a decision. It never touches the database or the clock, so whole scenarios can be tested as simple tables. An architecture test keeps it that way.",
        cost: "Loading data and saving results needs a separate layer around it.",
      },
      {
        title: "Charts keep the spikes",
        why: "A month of readings is far too much for one chart. The database groups them into time buckets and returns the average, minimum and maximum of each, so a short pressure drop stays visible when you zoom out.",
        cost: "Bucket sizes come from a fixed list, and the chart has to recognise gaps in the data by itself.",
      },
      {
        title: "Firmware and backend share one contract",
        why: "Measurement types and error codes live in one file. The backend loads it, and the C++ header is generated from it, so a sensor with an unknown type does not compile. CI also compares the message format on both sides.",
        cost: "An extra generation step, and a change to the contract touches two languages at once.",
      },
    ],
    quality: [
      "More than 1,100 backend and 900 frontend test cases.",
      "Firmware logic is tested on a computer in CI, and the hardware parts on a real board.",
      "CI runs type checks, linting, migration checks, secret scanning and dependency audits.",
      "More than 40 architecture decision records.",
    ],
    closing: {
      title: "How it is built",
      text: "I work with AI agents on this project too. I own the requirements and the architecture, and the same tests and CI rules apply to every change.",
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
      { label: "Role", value: "Owner and maintainer" },
      { label: "Status", value: "Used in my own projects, developed since May 2026" },
      { label: "Contents", value: "24 skills, 4 agents, 8 rule sets, 4 hooks" },
      { label: "Licence", value: "Public to read, not open source" },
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
        { name: "Build", detail: "Tests first, then code, review and end-to-end checks." },
      ],
    },
    decisions: [
      {
        title: "Limits are enforced by hooks, not by prompts",
        why: "An instruction file is only context for the model. Scripts that run before each tool call block common destructive commands, such as force pushes, hard resets and recursive deletes of root or home, and reads of credential files.",
        cost: "The hooks are best effort, so unusual syntax can get past them. Every pattern also needs a test that it blocks and a test that it allows, because a guard with false alarms gets switched off.",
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
      "More than 300 test functions covering hooks, scripts and pipeline scenarios.",
      "A script measures the token cost of each component, and CI fails when the published figures are out of date.",
      "CI validates the plugin manifest and checks that the generated files are current.",
      "Six decision records, including the options that were rejected.",
    ],
    closing: {
      title: "How it was written",
      text: "Most of the code was written by AI agents. I set the rules, the limits and the tests, and CI checks every push.",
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
      {
        label: "My part",
        value:
          "Requirements, architecture, the database layer, about half of the frontend, query optimisation",
      },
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
    decisionsNote:
      "The app was built in a small team. A teammate implemented the audit, permission and recruitment modules described here, and I wrote the decision records.",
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
        "Two lists had an N+1 problem: they ran extra queries for every row. I replaced those with batch queries and added tests that fail when the number of queries grows with the data. The beneficiary screen then moved to a new paginated endpoint, which returns 50 rows in 0.25 s with 5 queries.",
      columns: ["List", "Before", "After", "Queries"],
      rows: [
        ["Beneficiaries, 1,000 rows", "20.3 s", "0.37 s", "863 to 5"],
        ["Volunteers, 200 rows", "24.7 s", "0.39 s", "1,039 to 9"],
      ],
      note: "Median of five local runs against a remote PostgreSQL database with 1,510 beneficiaries and 610 volunteers. Each query took about 20 ms, so most of the gain comes from fewer round trips. These are not production measurements.",
    },
    quality: [
      "About 370 backend test functions, plus Vitest tests in the frontend.",
      "Query count tests for the list endpoints.",
      "14 architecture and business decision records in the repository.",
    ],
  },
];
