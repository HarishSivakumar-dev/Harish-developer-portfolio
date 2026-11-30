// Centralized, factual portfolio dataset separated from Swarm animation logic.

export const PROFILE_META = {
  brand: 'HARISH.DEV',
  fullName: 'Harish Sivakumar',
  shortName: 'Harish S S',
  roleTitle: 'Backend and Distributed Systems Engineer',
  heroLines: ['ENGINEERING', 'SYSTEMS THAT', 'SCALE.'],
  heroSummary:
    'Java and Spring Boot backend engineering built across Nginx gateways, stateless security, Redis caching, Kafka event streams, and Docker containers.',
  heroProof: 'BIT Hacks 2025 Winner · ICAME 2026 Best Paper · Sub 150ms API Latency',
  email: 'harishss.2k07@gmail.com',
  phone: '+91 90924 18002',
  location: 'Salem, Tamil Nadu, India',
  githubUrl: 'https://github.com/HarishSivakumar-dev',
  linkedinUrl: 'https://linkedin.com/in/harishsivakumar07',
};

export const HERO_GRAPH = {
  nodes: [
    {
      id: 'gateway',
      label: 'Nginx API Gateway',
      tag: 'EDGE ROUTING',
      x: 50,
      y: 16,
      detail: 'TLS termination, JWT validation, and custom request rate limiting.',
    },
    {
      id: 'auth',
      label: 'Auth and RBAC',
      tag: 'SPRING SECURITY',
      x: 20,
      y: 48,
      detail: 'Stateless JWT issuance, refresh token rotation, and role permissions.',
    },
    {
      id: 'core',
      label: 'Spring Boot Core',
      tag: 'MICROSERVICES',
      x: 52,
      y: 48,
      detail: 'Domain transaction processing sustaining under 150ms median API latency.',
    },
    {
      id: 'kafka',
      label: 'Apache Kafka',
      tag: 'EVENT STREAM',
      x: 84,
      y: 48,
      detail: 'Asynchronous domain event bus decoupling WebSocket notification delivery.',
    },
    {
      id: 'redis',
      label: 'Redis Cache',
      tag: 'MEMORY STORE',
      x: 32,
      y: 82,
      detail: 'Fast state caching, session tracking, and request quota counters.',
    },
    {
      id: 'mysql',
      label: 'MySQL Cluster',
      tag: 'PERSISTENCE',
      x: 70,
      y: 82,
      detail: 'Normalized relational storage mapped via Spring Data JPA and Hibernate.',
    },
  ],
  edges: [
    ['gateway', 'auth'],
    ['gateway', 'core'],
    ['auth', 'redis'],
    ['core', 'redis'],
    ['core', 'mysql'],
    ['core', 'kafka'],
  ],
};

export const ABOUT_CONTENT = {
  heading: 'Architecture behind reliable interfaces',
  lead: 'Electronics and Communication Engineering undergraduate at Bannari Amman Institute of Technology, Erode (2024 to 2028, CGPA 7.73) and active freelance software developer.',
  paragraphs: [
    'My work bridges hardware foundations and distributed backend software, focusing on Java and Spring Boot services engineered to stay steady under concurrent load.',
    'From reverse proxy routing in Nginx and stateless authentication in Spring Security to Apache Kafka streams and Redis caching, every service boundary is built for measurable speed and predictable failure handling.',
  ],
  pillars: [
    {
      title: 'Predictable latency under pressure',
      detail: 'Sustains under 150ms median API latency across 10K supported users using Redis read caching and lean indexing.',
    },
    {
      title: 'Hardened service boundaries',
      detail: 'Enforces stateless JWT validation, refresh token rotation, CSRF shields, and gateway quota enforcement.',
    },
    {
      title: 'Decoupled event pipelines',
      detail: 'Offloads realtime WebSocket delivery onto Apache Kafka consumers so HTTP request threads never block.',
    },
  ],
  labels: [
    { key: 'ACADEMIC NODE', value: 'BIT Erode · B.E. ECE (2024 to 2028)' },
    { key: 'FOCUS DOMAINS', value: 'Backend Engineering · Distributed Systems · DevOps' },
    { key: 'PRIMARY STACK', value: 'Java · Spring Boot · Kafka · Redis · Docker' },
  ],
};

export const TAGLINE_COPY = {
  eyebrow: 'ENGINEERING THESIS',
  lines: [
    'Reliable backend architecture proves itself when traffic spikes',
    'and every boundary from edge gateway to database stays predictable by design.',
  ],
};

export const TECHNICAL_ARSENAL = [
  {
    id: 'backend',
    label: 'Backend',
    color: '#F3F2ED',
    x: 22,
    y: 26,
    items: [
      { name: 'Java', detail: 'Core Java, concurrency, multithreading, and service design' },
      { name: 'Spring Boot', detail: 'Microservices in TickIt and modular core in SkillSprint' },
      { name: 'Spring MVC', detail: 'REST APIs, payload validation, and clean controller layers' },
      { name: 'Spring Security', detail: 'JWT verification, refresh token rotation, RBAC, and CSRF shields' },
      { name: 'Spring Data JPA', detail: 'Hibernate ORM mapping, transaction safety, and query tuning' },
      { name: 'WebSockets', detail: 'Realtime event push alerts for concurrent clients' },
    ],
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    color: '#D2D1CB',
    x: 78,
    y: 26,
    items: [
      { name: 'Docker', detail: 'Container packaging, multi service bridges, and reproducible runs' },
      { name: 'Nginx', detail: 'Reverse proxy rules, gateway routing, and edge header hardening' },
      { name: 'AWS EC2', detail: 'Cloud instance provisioning, security groups, and Linux hosting' },
      { name: 'OpenSSH', detail: 'Remote server administration, key authentication, and tunneling' },
      { name: 'Linux', detail: 'Process runtime management and deployment scripting' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    color: '#B5B4AE',
    x: 25,
    y: 74,
    items: [
      { name: 'MySQL', detail: 'Normalized relational schemas, indexing, and Workbench analysis' },
      { name: 'Redis', detail: 'In memory state caching, token tracking, and rate limit counters' },
      { name: 'SQL', detail: 'Relational joins, aggregation views, and isolation integrity' },
    ],
  },
  {
    id: 'systems',
    label: 'Systems',
    color: '#95958F',
    x: 75,
    y: 74,
    items: [
      { name: 'Apache Kafka', detail: 'Asynchronous event streaming across decoupled backend workers' },
      { name: 'Microservices', detail: 'Explicit service boundaries and API Gateway orchestration' },
      { name: 'Rate Limiting', detail: 'Custom API edge throttling and quota protection' },
      { name: 'System Architecture', detail: 'Latency budgets, security isolation, and persistence design' },
    ],
  },
  {
    id: 'tooling',
    label: 'Tooling and Scripting',
    color: '#E0DFDA',
    x: 50,
    y: 50,
    items: [
      { name: 'Python', detail: 'Automation scripts and AI integration helpers' },
      { name: 'Spring AI', detail: 'LLM integrations and structured assistant endpoints' },
      { name: 'Git and GitHub', detail: 'Branching workflows, version control, and release hygiene' },
      { name: 'Postman', detail: 'Endpoint verification and automated request collections' },
      { name: 'HTML and CSS', detail: 'Responsive UI architecture and typographic systems' },
    ],
  },
];

export const PROJECTS_DATA = [
  {
    id: 'tick-it',
    index: '01',
    layout: 'flagship',
    name: 'TickIt',
    subtitle: 'Distributed Ticketing and Project Platform',
    status: 'Implemented',
    period: 'Mar 2026 to Present',
    description:
      'Jira inspired issue tracking platform engineered with Spring Boot microservices, Nginx and API Gateway routing, JWT and RBAC security, Redis state caching, Apache Kafka event streams, and WebSocket push notifications.',
    problem:
      'High concurrency issue tracking requires strict role based access checks and instant notification delivery without stalling API request threads.',
    solution:
      'Separated synchronous ticket writes from asynchronous WebSocket alerts via Apache Kafka while serving hot read queries out of Redis behind an Nginx API Gateway.',
    engineeringDecisions: [
      'Centralized JWT verification and custom rate limiting at the API Gateway layer.',
      'Offloaded live ticket alerts onto an independent Kafka consumer and WebSocket service.',
      'Cached frequent state reads in Redis, keeping API latency under 150ms across 10K supported users (+50% throughput).',
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'Apache Kafka',
      'Redis',
      'Nginx',
      'Docker',
      'WebSockets',
      'MySQL',
    ],
    metrics: ['Under 150ms Latency', '10K+ Users', '+50% Throughput'],
    githubUrl: 'https://github.com/HarishSivakumar-dev',
    liveUrl: null,
    diagram: {
      title: 'TickIt Microservices Topology',
      nodes: [
        { id: 'client', label: 'Client (HTTP / WS)', layer: 'Ingress', x: 50, y: 12, accent: '#F3F2ED', info: 'Web clients issuing REST mutations and listening on WebSocket channels.' },
        { id: 'nginx', label: 'Nginx and API Gateway', layer: 'Edge Proxy', x: 50, y: 32, accent: '#DCDAD3', info: 'Reverse proxy enforcing JWT validation, routing, and custom rate limiting.' },
        { id: 'auth', label: 'Auth Service (RBAC)', layer: 'Security', x: 20, y: 55, accent: '#C6C5BF', info: 'Spring Security service managing authentication, claims, and workspace roles.' },
        { id: 'ticket', label: 'Ticket Core Service', layer: 'Domain', x: 50, y: 55, accent: '#F3F2ED', info: 'Spring Boot core service handling projects, tickets, and status transitions.' },
        { id: 'ws', label: 'WebSocket Notify', layer: 'Realtime', x: 82, y: 55, accent: '#D0CFC9', info: 'Consumes Kafka events and broadcasts instant alerts to connected users.' },
        { id: 'redis', label: 'Redis Cache', layer: 'Memory Store', x: 24, y: 84, accent: '#B3B2AC', info: 'Caches hot read models and quota counters for under 150ms responses.' },
        { id: 'mysql', label: 'MySQL Cluster', layer: 'Persistence', x: 52, y: 84, accent: '#C8C7C1', info: 'Relational cluster storing normalized ticket, user, and role schemas.' },
        { id: 'kafka', label: 'Apache Kafka', layer: 'Event Bus', x: 80, y: 84, accent: '#E5E4DE', info: 'Asynchronous event stream decoupling domain mutations from WebSocket delivery.' },
      ],
      edges: [
        ['client', 'nginx'],
        ['nginx', 'auth'],
        ['nginx', 'ticket'],
        ['nginx', 'ws'],
        ['auth', 'redis'],
        ['auth', 'mysql'],
        ['ticket', 'redis'],
        ['ticket', 'mysql'],
        ['ticket', 'kafka'],
        ['kafka', 'ws'],
      ],
    },
  },
  {
    id: 'skillsprint',
    index: '02',
    layout: 'split',
    name: 'SkillSprint',
    subtitle: 'Learning and Certification Backend Engine',
    status: 'Implemented',
    period: 'Aug 2025 to Jan 2026',
    description:
      'Spring Boot monolithic backend powering certification workflows, quiz evaluation, and live leaderboard rankings, hardened with JWT refresh token rotation, CSRF shields, RBAC, and Redis caching.',
    problem:
      'Assessment systems demand tamper resistant token rotation, deterministic scoring transactions, and responsive leaderboard reads across thousands of learners.',
    solution:
      'Built a modular Spring Boot and Spring Data JPA core paired with Redis token and leaderboard caches to sustain over 100k daily transactions under 200ms response latency.',
    engineeringDecisions: [
      'Selected a modular monolithic structure to preserve strict ACID transactions and lean operations.',
      'Implemented refresh token rotation inside Redis with CSRF defense and role access rules.',
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Spring Security',
      'Redis',
      'MySQL',
      'JWT',
      'CSRF Protection',
    ],
    metrics: ['Under 200ms Response', '5K+ Concurrent Users', 'Above 90% Uptime'],
    githubUrl: 'https://github.com/HarishSivakumar-dev',
    liveUrl: null,
    diagram: {
      title: 'SkillSprint Monolith Topology',
      nodes: [
        { id: 'browser', label: 'Learner Client', layer: 'HTTP / CSRF', x: 50, y: 14, accent: '#F3F2ED', info: 'Web client submitting timed quizzes and reading certification progress.' },
        { id: 'boot', label: 'Spring Boot Core', layer: 'Security and JPA', x: 50, y: 48, accent: '#DCDAD3', info: 'Coordinates JWT rotation, RBAC, scoring logic, and Hibernate persistence.' },
        { id: 'redis', label: 'Redis Token Cache', layer: 'Memory Store', x: 28, y: 84, accent: '#B5B4AE', info: 'Tracks rotated refresh tokens and serves sorted leaderboard slices.' },
        { id: 'mysql', label: 'MySQL Database', layer: 'Persistence', x: 72, y: 84, accent: '#D0CFC9', info: 'Stores course tracks, completed attempts, and verified credentials.' },
      ],
      edges: [
        ['browser', 'boot'],
        ['boot', 'redis'],
        ['boot', 'mysql'],
      ],
    },
  },
  {
    id: 'drug-inventory',
    index: '03',
    layout: 'layered',
    name: 'Drug Inventory and Supply Chain',
    subtitle: 'ERP Stock Ledger and Pharmaceutical Traceability Spec',
    status: 'Research and System Design',
    period: "ICAME '26 Research Context",
    description:
      "Inventory tracking, batch lot monitoring, and RBAC scoped supply chain architecture grounded in ICAME '26 Best Paper research on Cloud Based ERP Systems in Manufacturing and Supply Chain Networks.",
    problem:
      'Pharmaceutical supply networks require auditable lot custody, expiry tracking, and clear privilege isolation across suppliers, warehouses, and dispensaries.',
    solution:
      'Specified an immutable stock ledger model separating supplier intake, warehouse dispatch, and inventory analytics services.',
    engineeringDecisions: [
      'Modeled stock changes as append only ledger records instead of destructive balance overwrites.',
      "Explicitly scopes verified ICAME '26 research architecture without claiming live hospital deployment.",
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security (RBAC)', 'MySQL', 'REST APIs', 'Cloud ERP'],
    metrics: ["ICAME '26 Best Paper", 'RBAC Ledger Model', 'Architecture Spec'],
    githubUrl: 'https://github.com/HarishSivakumar-dev',
    liveUrl: null,
    diagram: {
      title: 'Supply Chain Custody Flow',
      nodes: [
        { id: 'batch', label: 'Batch Issuance', layer: 'Lot and Expiry', x: 18, y: 50, accent: '#F3F2ED', info: 'Logs lot identifiers and expiry metadata during supplier intake.' },
        { id: 'warehouse', label: 'Warehouse Ledger', layer: 'Stock Rules', x: 48, y: 28, accent: '#DCDAD3', info: 'Maintains reorder thresholds and RBAC guarded stock transitions.' },
        { id: 'analytics', label: 'Inventory Analytics', layer: 'Read View', x: 48, y: 74, accent: '#B5B4AE', info: 'Aggregates movement history and refill status without write locks.' },
        { id: 'dispensary', label: 'Dispensary Custody', layer: 'Verified Output', x: 82, y: 50, accent: '#EAE9E4', info: 'Confirms final custody handoff along the audited supply chain.' },
      ],
      edges: [
        ['batch', 'warehouse'],
        ['warehouse', 'analytics'],
        ['warehouse', 'dispensary'],
      ],
    },
  },
  {
    id: 'rate-limiter',
    index: '04',
    layout: 'network',
    name: 'Distributed Rate Limiter',
    subtitle: 'Gateway Traffic Governance and Quota Engine',
    status: 'Planned and Ongoing',
    period: 'Ongoing Exploration',
    description:
      'Extending custom throttling implemented inside TickIt into a standalone distributed API shield exploring Token Bucket and Sliding Window coordination over shared Redis counters.',
    problem:
      'Horizontally scaled API gateways must enforce consistent request quotas without single node state drift or added tail latency.',
    solution:
      'Shipped custom edge throttling inside TickIt; multi tenant rule governance and atomic Redis Lua scripts remain active exploration.',
    engineeringDecisions: [
      'Separates verified TickIt gateway enforcement from upcoming standalone service milestones.',
      'Compares Token Bucket burst smoothing against Sliding Window boundary accuracy.',
    ],
    stack: ['Java', 'Spring Boot', 'Redis', 'API Gateway', 'Token Bucket', 'Sliding Window'],
    metrics: ['TickIt Filter Live', 'Standalone: Planned', 'Redis Quota Store'],
    githubUrl: 'https://github.com/HarishSivakumar-dev',
    liveUrl: null,
    diagram: {
      title: 'Gateway Rate Limiting Topology',
      nodes: [
        { id: 'traffic', label: 'API Ingress', layer: 'Burst Traffic', x: 18, y: 50, accent: '#F3F2ED', info: 'Inbound requests carrying client API key or JWT credentials.' },
        { id: 'gw1', label: 'Gateway Edge A', layer: 'Quota Filter', x: 50, y: 28, accent: '#DCDAD3', info: 'Evaluates remaining allowance before proxying to core microservices.' },
        { id: 'gw2', label: 'Gateway Edge B', layer: 'Quota Filter', x: 50, y: 72, accent: '#C4C3BD', info: 'Parallel stateless gateway instance reading shared cluster quota.' },
        { id: 'redis', label: 'Shared Redis Store', layer: 'Atomic Counters', x: 84, y: 50, accent: '#EAE9E4', info: 'Central low latency store synchronizing Token Bucket and Sliding Window state.' },
      ],
      edges: [
        ['traffic', 'gw1'],
        ['traffic', 'gw2'],
        ['gw1', 'redis'],
        ['gw2', 'redis'],
      ],
    },
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    commit: 'df89a1c',
    status: 'ACTIVE',
    period: 'July 2026 to Present',
    title: 'Freelance Software Developer',
    org: 'Independent Practice',
    summary:
      'Architecting Java and Spring Boot microservices, backend APIs, security layers, and relational database schemas for client applications.',
  },
  {
    commit: 'icame26',
    status: 'AWARD',
    period: '2026',
    title: "Best Paper Award at ICAME '26",
    org: 'Research Publication',
    summary:
      'Authored and received Best Paper recognition for Cloud Based ERP Systems in Manufacturing and Supply Chain Networks.',
  },
  {
    commit: 'hack25',
    status: '1ST PLACE',
    period: '2025',
    title: 'Winner (Backend Development) at BIT Hacks 2025',
    org: 'App Development Season 2',
    summary:
      'Earned first place for Spring Boot API architecture, Redis caching patterns, and Linux infrastructure deployment.',
  },
  {
    commit: 'fe25',
    status: 'RECOGNIZED',
    period: '2025',
    title: 'Special Mention Award at Frontend Tournament',
    org: 'Club Sponsored Competition',
    summary: 'Awarded special recognition for responsive layout structure and interactive frontend execution.',
  },
  {
    commit: 'tn25',
    status: 'QUALIFIED',
    period: '2025',
    title: 'Qualified Level 1 at TN SKILLS 2025',
    org: 'State Skill Tournament · Web Development',
    summary: 'Advanced beyond initial qualification rounds in the state Web Development track.',
  },
  {
    commit: 'edub7a',
    status: 'IN PROGRESS',
    period: '2024 to 2028',
    title: 'B.E. Electronics and Communication Engineering',
    org: 'Bannari Amman Institute of Technology, Erode',
    summary: 'Current CGPA 7.73, bridging digital hardware principles with distributed backend systems.',
  },
  {
    commit: 'educ4d',
    status: 'ARCHIVED',
    period: 'June 2024',
    title: 'Higher Secondary (Class XII)',
    org: 'Holy Cross Matriculation Higher Secondary School, Salem',
    summary: '91.3% aggregate score with 100/100 in Computer Science.',
  },
  {
    commit: 'edue8f',
    status: 'ARCHIVED',
    period: 'June 2022',
    title: 'Secondary School (Class X)',
    org: 'Holy Cross Matriculation Higher Secondary School, Salem',
    summary: '93.6% aggregate score with 99/100 in Science.',
  },
];

export const CERTIFICATIONS_LIST = [
  { title: 'Java Programming Concepts', issuer: 'Livewire (ID: CO240408Z1061930)' },
  { title: 'OCI Foundations Associate', issuer: 'Oracle Cloud Infrastructure' },
  { title: 'ERP Review Publication', issuer: "ICAME '26 Proceedings" },
];

export const FAQ_ITEMS = [
  {
    q: 'What roles and freelance engagements are you available for?',
    a: 'I am available for Backend Engineering internships, Platform and Distributed Systems internships, and targeted Java or Spring Boot freelance software engagements alongside my B.E. coursework at BIT Erode.',
  },
  {
    q: 'Why specialize in Java and Spring Boot alongside ECE coursework?',
    a: 'Electronics engineering builds strong foundations in protocols, concurrency, and resource constraints. Java and Spring Boot extend those exact principles into enterprise microservices, memory safety, and predictable transaction boundaries.',
  },
  {
    q: 'How did TickIt sustain under 150ms latency while SkillSprint stayed modular?',
    a: 'TickIt distributes realtime WebSocket fanout asynchronously over Apache Kafka with hot state in Redis behind Nginx. SkillSprint deliberately kept a modular monolith architecture so quiz scoring transactions remained atomic in MySQL.',
  },
  {
    q: 'How do you harden API security across microservices?',
    a: 'Requests pass edge rate limiting at Nginx before Spring Security enforces stateless JWT signature verification, refresh token rotation tracking in Redis, CSRF protection where applicable, and granular RBAC permissions.',
  },
  {
    q: 'Are your projects deployed with containers and cloud tooling?',
    a: 'Yes. Multi service environments run inside Docker containers wired through Nginx reverse proxies and deployed across Linux environments including AWS EC2 and OpenSSH operational workflows.',
  },
  {
    q: 'What is the fastest way to request a technical walk through or interview?',
    a: 'Send a direct message using the contact form below, email harishss.2k07@gmail.com, or ask Lana, the interactive portfolio assistant in the bottom right corner.',
  },
];
