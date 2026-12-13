// All site content lives here. Update this file when your CV changes.

export const profile = {
  name: "Md Morshedul Islam",
  role: "Software Engineer — Backend & Platform",
  location: "Dhaka, Bangladesh",
  email: "riaadmorshed@gmail.com",
  cv: "/Md_Morshedul_Islam_CV.pdf",
  photo: "/MorshedPic.jpg",
  summary:
    "I build high-throughput backend services, data pipelines, and cost-efficient cloud infrastructure. " +
    "4+ years taking products end to end: requirements and system design, implementation, " +
    "deployment with Terraform and Docker, and running them in production.",
  openTo: "Open to backend / platform engineering roles and contract work.",
  links: [
    { label: "GitHub", href: "https://github.com/RiaadMorshed" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/md-morshedul-islam-b299581b7/" },
    { label: "dev.to", href: "https://dev.to/riaadmorshed" },
    { label: "Codeforces", href: "https://codeforces.com/profile/Riaad_Morshed" },
  ],
};

export const devtoUsername = "riaadmorshed";

// The four numbers a visitor should remember.
export const highlights = [
  { value: "~1,300 req/s", label: "Go ad-serving engine in load tests, ~3% CPU at 200 req/s" },
  { value: "~200k rows/day", label: "Automated TV-rating ingestion into SQL Server" },
  { value: "~100 hrs/month", label: "Planner time saved by a nightly pipeline" },
  { value: "4+ years", label: "Shipping and operating production systems" },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Go", "C#", "Python", "TypeScript", "JavaScript", "SQL"] },
  { group: "Backend", items: [".NET 8 Web API", "FastAPI", "Node.js / Express", "REST API design"] },
  { group: "Data", items: ["PostgreSQL", "SQL Server", "Redis", "MongoDB"] },
  {
    group: "Cloud & DevOps",
    items: ["Azure", "AWS (EC2, S3, RDS, VPC)", "Terraform", "Docker", "CI/CD", "Linux"],
  },
  { group: "Infrastructure", items: ["Cloudflare CDN / R2 / DNS", "Caddy", "nginx", "MaxMind GeoIP"] },
  { group: "AI", items: ["LLM APIs (Gemini)", "RAG", "MCP"] },
  { group: "Frontend (when needed)", items: ["React", "Next.js"] },
];

export const experience = [
  {
    company: "Basirah Digital Solution",
    role: "Software Engineer Consultant (Part-time)",
    period: "Sep 2026 – Present",
    points: [
      "Led the first end-to-end release of Joriq, an ad-tech (SSP / ad-server) platform: wrote the BRD/SRS, designed the system, built it, and deployed it to Azure with Terraform.",
      "Built the Go ad-serving engine: geo, device, browser and keyword targeting, frequency capping, and impression/click tracking; plus Express.js APIs and a React admin.",
      "Optimized the hot path with in-memory aggregation, once-per-second Redis lookups and batched PostgreSQL writes (up to 5,000 rows) — ~1,300 req/s in load tests, ~3% CPU at ~200 req/s.",
      "Cut CDN costs by replacing Azure Front Door (~US$660 in its first month) with Cloudflare-proxied DNS/CDN and moving creatives from Blob Storage to R2.",
    ],
    stack: ["Go", "Redis", "PostgreSQL", "Express.js", "Terraform", "Azure", "Cloudflare"],
  },
  {
    company: "Asiatic Mindshare Ltd.",
    role: "Software Engineer",
    period: "Jul 2022 – Present",
    points: [
      "Develop and maintain mNext, a media-agency platform for TV planning, buying, monitoring and billing.",
      "Independently built the BSCL TVR data pipeline (Python + Puppeteer): automated portal navigation, Excel downloads and SQL Server ingestion of ~200,000 rows daily.",
      "Scheduled it nightly, saving ~100 planner-hours per month across ~20 media planners.",
      "Built REMS, an internal operations system with a configurable approval-role model — ~50% less paper, processes ~3x faster.",
    ],
    stack: ["C#", ".NET Web API", "SQL Server", "Python", "Puppeteer", "Node.js", "MongoDB", "React"],
  },
];

export type Project = {
  slug: string;
  title: string;
  context: string;
  summary: string;
  points: string[];
  stack: string[];
  links: { label: string; href: string }[];
  // Put image files in public/projects/<slug>/ and list them here,
  // e.g. ["/projects/joriq/dashboard.png"]. Empty = no gallery shown.
  screenshots: { src: string; caption?: string }[];
};

export const projects: Project[] = [
  {
    slug: "joriq",
    title: "Joriq — Ad Server / SSP",
    context: "Basirah Digital Solution · Lead engineer",
    summary:
      "Ad-serving platform built from the BRD up: a Go decision engine, tracking, and admin tooling for publishers, advertisers and campaigns.",
    points: [
      "Targeting (geo via MaxMind, device, browser, keyword) and frequency capping on every request.",
      "Hot path avoids per-request I/O: in-memory aggregation, Redis refreshed once per second, batched PostgreSQL writes.",
      "Infrastructure as code with Terraform on Azure; CDN moved to Cloudflare + R2 to cut cost.",
    ],
    stack: ["Go", "Redis", "PostgreSQL", "Express.js", "React", "Terraform", "Azure", "Cloudflare R2"],
    links: [],
    screenshots: [],
  },
  {
    slug: "tvr-pipeline",
    title: "BSCL TVR Data Pipeline",
    context: "Asiatic Mindshare · Built solo",
    summary:
      "Nightly pipeline that replaced manual downloads of TV-rating data for the mNext planning platform.",
    points: [
      "Headless browser automation (Puppeteer) logs in, navigates the portal and downloads Excel reports.",
      "Python parses and loads ~200,000 rows a day into SQL Server for program baskets.",
      "Saves ~100 planner-hours per month across ~20 media planners.",
    ],
    stack: ["Python", "Puppeteer", "SQL Server", "Scheduling"],
    links: [],
    screenshots: [],
  },
  {
    slug: "taqwa-service",
    title: "Taqwa Service — E-commerce & POS",
    context: "Client project · Paris, France · Live",
    summary:
      "Connected storefront, admin dashboard and point-of-sale app, in daily use by the business.",
    points: [
      "FastAPI + PostgreSQL backend shared by the storefront, admin and POS.",
      "All services in Docker on a self-managed Linux VPS behind Caddy (automatic HTTPS).",
      "I own deployments, database operations and backups.",
    ],
    stack: ["FastAPI", "Python", "PostgreSQL", "Next.js", "Docker", "Caddy", "Linux"],
    links: [{ label: "Live site", href: "https://taqwaservice.fr/en" }],
    screenshots: [],
  },
  {
    slug: "legal-clause-explainer",
    title: "AI Legal Clause Explainer",
    context: "Side project",
    summary: "Flask app that uses the Gemini API to explain complex legal clauses in plain English.",
    points: [],
    stack: ["Python", "Flask", "Gemini API"],
    links: [{ label: "Live demo", href: "https://legal-clause-explainer-by-ai.onrender.com/" }],
    screenshots: [],
  },
];

export const education = {
  degree: "B.Sc. in Computer Science & Engineering",
  school: "Rangamati Science and Technology University",
  period: "2016 – 2020",
  detail: "CGPA 3.56 / 4.00",
  achievements: [
    "Research paper published at WCONF 2023 (India).",
    "Champion, CSE Club Intra-University Programming Contest (2020); Runner-up, Independence Day Programming Contest (2019).",
    "Participant, 22nd ICPC Dhaka Regional (2018).",
  ],
};
