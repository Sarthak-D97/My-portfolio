/**
 * Single source of truth for every piece of content on the site.
 * Edit this file to update copy, roles, projects or links. Nothing here is invented:
 * every figure comes from the résumé, the GitHub profile/repo READMEs or the live products.
 */

export const site = {
  name: "Sarthak Chauhan",
  firstName: "Sarthak",
  lastName: "Chauhan",
  initials: "SC",
  role: "Lead Full Stack Engineer",
  org: "Physics Wallah · IOI LeapX",
  orgShort: "Physics Wallah, IOI LeapX",
  since: "Dec 2024",
  title: "Lead Full Stack Engineer · Founder, Lireons",
  tagline:
    "Lead Full Stack Engineer at Physics Wallah IOI LeapX and founder of Lireons, a white-label learning platform. TypeScript microservices, Next.js products and AWS infrastructure as code, designed for the failure case first.",
  url: "https://www.sarthakchauhan.in",
  location: "Bengaluru, India",
  locationShort: "Bengaluru, IN",
  timezone: "IST (UTC+5:30)",
  email: "gsarthak913@gmail.com",
  resume: "/Sarthak_Chauhan_Resume.pdf",
  /** Hero pill: the role ask only. Relocation details live in Contact. */
  availability: "Open to backend / full-stack lead roles",
  availabilityLong: "Open to backend / full-stack lead roles — Bengaluru, remote, or Europe (EU Blue Card eligible).",
  headshot: "/images/sarthak.jpg",
  github: "https://github.com/Sarthak-D97",
  linkedin: "https://www.linkedin.com/in/sarthakchauhan1/",
  x: "https://x.com/SarthakCha34602",
  topmate: "https://topmate.io/sarthak_chauhan22",
  lireons: "https://lireons.com",
} as const;

export const socials = [
  { label: "GitHub", href: site.github, handle: "Sarthak-D97", icon: "github" },
  { label: "LinkedIn", href: site.linkedin, handle: "sarthakchauhan1", icon: "linkedin" },
  { label: "X", href: site.x, handle: "@SarthakCha34602", icon: "x" },
  { label: "Topmate", href: site.topmate, handle: "sarthak_chauhan22", icon: "topmate" },
  { label: "Email", href: `mailto:${site.email}`, handle: site.email, icon: "mail" },
] as const;

export type SocialIcon = (typeof socials)[number]["icon"];

/** Section index. The running numbers in the nav, running heads and ghost numerals come from here. */
export const sections = [
  { index: "01", id: "top", label: "Intro", inNav: false },
  { index: "02", id: "about", label: "About", inNav: true },
  { index: "03", id: "experience", label: "Experience", inNav: true },
  { index: "04", id: "lireons", label: "Lireons", inNav: true },
  { index: "05", id: "projects", label: "Projects", inNav: true },
  { index: "06", id: "stack", label: "Stack", inNav: true },
  { index: "07", id: "credentials", label: "Credentials", inNav: true },
  { index: "08", id: "contact", label: "Contact", inNav: true },
] as const;

export const nav = sections.filter((s) => s.inNav).map((s) => ({ index: s.index, label: s.label, href: `#${s.id}` }));

export const hero = {
  meta: `Nº 01 — ${site.role} · ${site.orgShort} · ${site.locationShort}`,
  /** Rendered as three lines at ≥1024px; the word `accentWord` is italic in the accent colour. */
  lines: ["I build the platform.", "I lead the team", "that ships it."],
  accentWord: "ships",
  subheadline:
    "I'm Sarthak Chauhan, Lead Full Stack Engineer at Physics Wallah's IOI LeapX, where I run a 12-person unit (7 full-time) across 12 parallel client projects, and founder of Lireons, a white-label learning platform for coaching institutes, schools and educators. I came to engineering through cybersecurity, so I design for the failure case first.",
  primaryCta: { label: "View selected work", href: "#projects" },
  secondaryCta: { label: "Download résumé", href: site.resume },
  dossier: {
    focus: "Backend · platform · DevSecOps",
  },
} as const;

/** Proof strip. Each figure carries a provenance sentence naming where it comes from (résumé). */
export type ProofCell = { value: number; decimals: 0 | 1; prefix: string; suffix: string; label: string; provenance: string };

export const proof: ProofCell[] = [
  { value: 12, decimals: 0, prefix: "", suffix: "", label: "Person unit led", provenance: "7 full-time engineers · 12 client projects in parallel" },
  { value: 45, decimals: 0, prefix: "−", suffix: "%", label: "Manual release overhead", provenance: "GitHub Actions CI/CD I designed at LeapX" },
  { value: 99.9, decimals: 1, prefix: "", suffix: "%", label: "Lireons uptime", provenance: "Zero-downtime deploys on Kubernetes + AWS" },
  { value: 40, decimals: 0, prefix: "−", suffix: "%", label: "Environment setup time", provenance: "Infra bootstrapping I built for 12+ engineers at LeapX" },
];

export const about = {
  note: site.locationShort,
  marginalia: [
    { label: "Based", value: site.location },
    { label: "Role", value: site.role },
    { label: "Focus", value: "Backend, platform, DevSecOps" },
    { label: "Building", value: "Lireons", href: site.lireons },
    { label: "Availability", value: "Open · Bengaluru, remote or Europe" },
  ],
  title: ["Engineer first, founder second, security", "always."],
  lede:
    "I lead a twelve-person engineering unit at Physics Wallah's IOI LeapX, where we run twelve client projects in parallel and ship TypeScript microservices, Next.js frontends and the pipelines beneath them. On the side I'm building Lireons, a learning platform that gives coaching institutes, schools and educators an academy under their own name and domain.",
  paragraphs: [
    "Before I wrote production code I studied cybersecurity — a BCA (Hons), CompTIA Security+ and Network+, and a Top 2% rank on TryHackMe. It left me with a habit: I design for the failure case first, then for the feature.",
    "At LeapX that means CI/CD that removed 45% of manual release work, infrastructure bootstrapping (Bash, Jenkins, Ubuntu Server) that cut environment setup time by 40%, and 15+ hands-on labs so the team learns the systems they run.",
    "Off the clock: weight training most mornings, open-world and fighting games the rest of the time, and 1:1 mentoring sessions for engineers on résumés, mock interviews and interview prep.",
  ],
} as const;

export type Experience = {
  start: string;
  end: string;
  current: boolean;
  role: string;
  company: string;
  href?: string;
  summary: string;
  stack?: string;
  bullets: string[];
  /** Optional in-page link rendered under the bullets. */
  link?: { label: string; href: string };
};

export const experience: Experience[] = [
  {
    start: "Dec 2024",
    end: "Present",
    current: true,
    role: "Lead Full Stack Engineer",
    company: "Physics Wallah · IOI LeapX",
    href: "https://pwleapx.com/",
    summary: "Lead a 12-person unit (7 full-time) across 12 parallel client engagements; 10+ Next.js and NestJS applications shipped.",
    stack: "TypeScript · NestJS · FastAPI · Express · Next.js · PostgreSQL · Docker · AWS · GitHub Actions",
    bullets: [
      "Own technical delivery, code-review standards and release quality across 12 parallel client workstreams",
      "NestJS, FastAPI and Express microservices in TypeScript and Python; secure REST APIs and optimised database queries",
      "GitHub Actions CI/CD: −45% manual release overhead",
      "Infra bootstrapping: −40% environment setup time; 15+ hands-on labs on Linux, networking and Jenkins",
    ],
  },
  {
    start: "Dec 2025",
    end: "Present",
    current: true,
    role: "Founder",
    company: "Lireons · lireons.com",
    href: site.lireons,
    summary: "Architecture, backend and infrastructure for a white-label, multi-tenant learning platform.",
    stack: "Next.js · NestJS · TypeScript · PostgreSQL · Docker · Kubernetes · Terraform · AWS",
    bullets: [
      "White-label academies on custom domains; every record, cache key and job tagged by tenant",
      "Zero-downtime deploys, 99.9% uptime; Terraform cut infra setup time by 50%",
      "Coding labs in six languages judged in a sealed sandbox, server-marked tests, live classes and Razorpay checkout",
    ],
    link: { label: "Case study ↓ 04", href: "#lireons" },
  },
  {
    start: "Dec 2023",
    end: "Feb 2024",
    current: false,
    role: "Web Development Intern",
    company: "InternsElite EdTech",
    summary: "Built and shipped web features for an ed-tech product team, remote.",
    bullets: [
      "REST APIs and React front-end components in Node.js and TypeScript; −20% page-load latency for 500+ daily users",
      "Docker-based CI/CD and hosting on AWS EC2 and S3; OWASP Top 10 reviews with Trivy scanning",
    ],
  },
];

export const lireons = {
  name: "Lireons",
  runningHead: "04 / Case study — Founder",
  url: site.lireons,
  domain: "lireons.com",
  logo: "/images/lireons-logo.svg",
  screenshotCaptured: "Dec 2026",
  title: "Your academy, your brand.",
  subtitle:
    "A white-label learning platform for coaching institutes, schools, independent educators and companies. Each customer gets an academy under their own name: a site on their own domain, courses, live classes, coding labs, secure tests, certificates and payments, run from one admin.",
  spec: [
    { label: "Role", value: "Founder; architecture, backend, infrastructure" },
    { label: "Model", value: "Multi-tenant, white-label, custom domain per academy" },
    { label: "Surfaces", value: "Web · branded Android and iOS apps on request" },
    { label: "Stack", value: "Next.js, NestJS, TypeScript, PostgreSQL" },
    { label: "Infra", value: "Docker, Kubernetes, Terraform, AWS" },
    { label: "Delivery", value: "Zero-downtime deploys" },
    { label: "Reliability", value: "99.9% uptime" },
    { label: "Status", value: "In production" },
  ],
  metrics: [
    { value: "99.9%", label: "uptime" },
    { value: "Zero", label: "downtime deploys" },
  ],
  owned: "Owned end to end — product · architecture · backend · infra · CI/CD · security",
  chapters: [
    {
      n: "01",
      title: "The problem.",
      body: "Most academies run on a video link, a form, a group chat, a payment link and a spreadsheet. Each keeps its own copy of the learners, the teacher is the glue between them, and the brand on screen is somebody else's.",
    },
    {
      n: "02",
      title: "What I built.",
      body: "One platform. Every academy runs on its own domain with its own design, roles and learners, on a shared NestJS and PostgreSQL core. Every record, cache key and background job is tagged with its academy, and exam and code submissions get a second lock: row-level security in the database. Learner code runs in six languages in a sandbox with no network, judged against hidden tests. Answers are marked on the server, so the key never reaches the learner's device.",
    },
    {
      n: "03",
      title: "How it runs.",
      body: "Containerised with Docker, orchestrated on Kubernetes, provisioned with Terraform on AWS. Infrastructure as code cut environment setup time in half; rollouts are zero-downtime and the platform has held 99.9% uptime.",
    },
  ],
  /** Real captures of lireons.com in /public/projects/lireons, 1600×1000. The first one leads, full width. */
  screens: [
    { file: "home", title: "Landing page", body: "Type an academy name and see the address it opens at.", path: "/", alt: "Lireons home page: Your own online academy, with your name on it" },
    { file: "course", title: "Course player", body: "Video, articles, PDFs, quizzes, code and live classes in one course.", path: "/products/academy", alt: "A course on an academy's own domain with video, article, PDF, quiz, code and live lessons" },
    { file: "results", title: "Coding judge", body: "Six languages in a sealed sandbox, judged against hidden tests.", path: "/solutions/teach-code", alt: "Coding results: acceptance rate by verdict, a solving streak and an accepted Python submission" },
    { file: "secure-test", title: "Secure tests", body: "Marked on the server with an integrity log. Webcam proctoring is in early access.", path: "/products/assessments", alt: "A timed SQL question beside an integrity log of tab switches and copy attempts" },
    { file: "payments", title: "Payments", body: "Checkout by UPI, card, net banking or wallet into the academy's own Razorpay account.", path: "/solutions/sell", alt: "A day of course sales with a payment receipt and the mobile checkout" },
    { file: "templates", title: "Academy designs", body: "Every design is a whole academy, in light and dark, with its own layout and type.", path: "/design", alt: "A carousel of academy website designs" },
    { file: "week", title: "The teaching week", body: "Reminders, replays and marking run themselves around the classes.", path: "/", alt: "A weekly calendar with teaching blocks and chores handled by Lireons" },
  ],
  systemMap: [
    { title: "Tenant domains", note: "illustrative tenants · own subdomain or own domain", boxes: ["your-academy.lireons.com", "learn.your-academy.in", "…"] },
    { title: "Edge", boxes: ["TLS · tenant resolver"] },
    { title: "Services", boxes: ["Next.js web", "NestJS API", "Code judge · sealed sandbox", "Live classes · Cloudflare Stream", "Video · Bunny Stream", "Payments · Razorpay"] },
    { title: "Data & platform", boxes: ["PostgreSQL · tenant-tagged, row-level security", "Docker · Kubernetes · Terraform · AWS — zero-downtime rollouts"] },
  ],
  closing: "Founded and engineered by Sarthak Chauhan",
} as const;

export type Project = {
  index: string;
  name: string;
  description: string;
  stack: string;
  type: string;
  href: string;
  /** Text shown in the arrow column, defaults to "↗". */
  arrow?: string;
  external?: boolean;
  /** Real screenshot under /public used for the desktop hover preview (decorative). */
  preview?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    name: "Lireons",
    description: "White-label learning platform: academies on their own domains with courses, live classes, coding labs, secure tests and payments. Full case study in 04.",
    stack: "Next.js · NestJS · PostgreSQL · Kubernetes · Terraform · AWS",
    type: "Product",
    href: "#lireons",
    arrow: "↑ 04",
    external: false,
    preview: "/projects/lireons/home.jpg",
  },
  {
    index: "02",
    name: "NewsWallah",
    description:
      "News platform on Next.js: NextAuth OAuth and credentials sign-in, JWT sessions, role-based edge middleware, sub-100ms auth via server-component caching, structured data and sitemap for search.",
    stack: "Next.js · TypeScript · NextAuth · MongoDB · Edge middleware",
    type: "Full stack",
    href: "https://newswallah2.vercel.app",
    external: true,
    preview: "/projects/newswallah.jpg",
  },
  {
    index: "03",
    name: "go-student-registry",
    description: "Go/Gin REST API on PostgreSQL with Redis cache-aside, JWT auth, Swagger docs and graceful shutdown; Dockerised with Compose.",
    stack: "Go · Gin · PostgreSQL · Redis · JWT · Swagger",
    type: "Backend",
    href: "https://github.com/Sarthak-D97/go-student-registry",
    external: true,
  },
  {
    index: "04",
    name: "Hollydaff",
    description: "Fully static Next.js 16 storefront for a handmade flower studio, with a custom bouquet builder and a live illustrated SVG preview.",
    stack: "Next.js 16 · React 19 · Tailwind v4 · Motion",
    type: "Full stack",
    href: "https://hollydaff.vercel.app",
    external: true,
    preview: "/projects/hollydaff.jpg",
  },
  {
    index: "05",
    name: "Wanderlust DevSecOps on EKS",
    description:
      "Reference DevSecOps pipeline built on the open-source Wanderlust MERN app (DevMadhup): Jenkins, SonarQube quality gate, OWASP dependency check, Trivy, Argo CD sync to EKS, Prometheus and Grafana via Helm.",
    stack: "Jenkins · SonarQube · Trivy · Argo CD · Helm · AWS EKS",
    type: "DevSecOps",
    href: "https://github.com/Sarthak-D97/Wanderlust-Travel-Blog",
    external: true,
  },
];

export const projectFootnote = [
  { name: "Server-Performance-Stats", note: "Bash", href: "https://github.com/Sarthak-D97/Server-Performance-stats" },
  { name: "docker_postgresql_SOP", note: "Docker, PostgreSQL", href: "https://github.com/Sarthak-D97/docker_postgresql_SOP" },
  { name: "News-Wallah source", note: "GitHub", href: "https://github.com/Sarthak-D97/News-Wallah" },
] as const;

export type StackTier = { tier: string; depth: 1 | 2 | 3; definition: string; items: string[] };

export const stack: StackTier[] = [
  {
    tier: "Core",
    depth: 3,
    definition: "In production every week.",
    items: ["TypeScript", "NestJS", "Node.js", "Next.js", "React", "PostgreSQL", "Docker", "AWS", "GitHub Actions", "Linux / Bash"],
  },
  {
    tier: "Proficient",
    depth: 2,
    definition: "Shipped with, comfortable owning.",
    items: ["Python / FastAPI", "Go", "MongoDB", "Redis", "Prisma", "Terraform", "Kubernetes", "Jenkins", "React Native"],
  },
  {
    tier: "Working",
    depth: 1,
    definition: "Used in real systems, still deepening.",
    items: ["Apache Kafka", "Argo CD", "Grafana", "Prometheus", "SonarQube"],
  },
];

export const securityLine = "Security by training — OAuth 2.0 · JWT · RBAC · OWASP Top 10 · Trivy · DNS, firewalls, subnetting";

export const certifications = [
  { name: "CompTIA Security+", issuer: "CompTIA", date: "May 2025", badge: "/badges/comptia-security-plus.png" },
  { name: "CompTIA Network+", issuer: "CompTIA", date: "Nov 2024", badge: "/badges/comptia-network-plus.png" },
] as const;

export const tryhackme = {
  name: "Top 2% — TryHackMe",
  detail: "Global leaderboard · CTF rooms, Nov 2022 — Jul 2024",
  href: "https://tryhackme.com/r/p/snowstormdevilis",
  figure: "2%",
} as const;

export const education = [
  {
    degree: "BCA (Hons), Cybersecurity",
    institution: "Lovely Professional University",
    location: "Jalandhar, Punjab",
    years: "2022 — 2025",
    note: "Networking, Linux, object-oriented programming, and data structures and algorithms through project-based learning.",
  },
] as const;

export const contact = {
  note: `Bengaluru · ${site.timezone}`,
  title: ["Let's build something", "durable."],
  links: [
    { label: "GitHub", href: site.github },
    { label: "LinkedIn", href: site.linkedin },
    { label: "Lireons", href: site.lireons },
    { label: "Mentoring on Topmate", href: site.topmate },
  ],
} as const;
