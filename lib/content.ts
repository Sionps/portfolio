export type Status = "live" | "source" | "private";
export type Project = {
  name: string;
  role: string;
  status: Status;
  desc: string;
  tags: string[];
  links: { label: string; href: string }[];
};
export type Stage = { n: string; name: string; desc: string };
export type Activity = { year?: string; role: string; title: string; desc: string };
export type Highlight = { value: string; label: string };

export const contact = {
  email: "siwakon.hongwiangjan@gmail.com",
  github: "https://github.com/Sionps",
};

export const highlights: Highlight[] = [
  { value: "Top 10", label: "Hug Mae Hackathon 2026 · THB 100k funding" },
  { value: "Top 8%", label: "LINE Hackathon 2025 · 200+ teams" },
  { value: "Tech Lead", label: "Farmruk · team of 5" },
  { value: "0 CRITICAL", label: "fixable CVEs allowed to ship · Trivy gate" },
];

export const projects: Project[] = [
  {
    name: "pocketlinks",
    role: "solo · backend + devops",
    status: "live",
    desc: "Personal link collection with user-defined tags. Bun + Elysia API with JWT auth, Prisma schema for tag-based organization, hardened Docker images and a CI gate on secrets and CVEs.",
    tags: ["Bun", "Elysia", "Next.js", "PostgreSQL", "Docker", "Trivy"],
    links: [
      { label: "live", href: "https://pocketlinks.vercel.app" },
      { label: "source", href: "https://github.com/Sionps/PocketLinks" },
    ],
  },
  {
    name: "farmruk",
    role: "tech lead · team of 5",
    status: "private",
    desc: "Turns drone imagery and soil-sensor data into per-field crop recommendations. Go/Fiber gateway for auth, fields and async GeoTIFF + NPK ingestion; Python services for the VARI index and K-means health zones.",
    tags: ["Go", "Fiber", "FastAPI", "PostgreSQL", "Docker"],
    links: [],
  },
  {
    name: "lowest-carbon",
    role: "LINE Hackathon 2025 finalist",
    status: "source",
    desc: "LINE Mini App for tracking personal carbon footprints. Elysia core API, FastAPI service using Gemini for CO₂ estimates and recommendations, Next.js frontend with LIFF.",
    tags: ["Elysia", "Prisma", "FastAPI", "Gemini", "LIFF"],
    links: [
      { label: "core api", href: "https://github.com/Sionps/lowest_carbon_core_backend" },
      { label: "frontend", href: "https://github.com/Sionps/lowest-carbon-frontend" },
    ],
  },
  {
    name: "sairahus",
    role: "frontend + devops",
    status: "private",
    desc: "University mentor-reveal platform. A self-hosted GitHub Actions runner rebuilds containers and runs Prisma migrations for the Fastify backend on every push to main.",
    tags: ["Next.js", "Fastify", "Prisma", "GitHub Actions"],
    links: [],
  },
  {
    name: "class-scheduling",
    role: "INT504 team project · team of 4",
    status: "private",
    desc: "Class scheduling with lecturer timetables and make-up class clash checks. Express + Prisma API in router → service → repo layers behind an nginx TLS proxy on a Linux VM.",
    tags: ["Express", "Prisma", "nginx", "TLS", "Docker"],
    links: [],
  },
  {
    name: "noir-sql-mystery",
    role: "side project",
    status: "live",
    desc: "Detective game where every clue is a SQL query you have to write.",
    tags: ["Next.js", "SQL", "TypeScript"],
    links: [
      { label: "play", href: "https://noir-sql-mystery.vercel.app" },
      { label: "source", href: "https://github.com/Sionps/noir-sql-mystery" },
    ],
  },
];

export const stages: Stage[] = [
  { n: "01", name: "push", desc: "Grouped Dependabot PRs, SHA-pinned actions, least-privilege token" },
  { n: "02", name: "gitleaks", desc: "Secret scan on every commit" },
  { n: "03", name: "build", desc: "Multi-stage, non-root images for API and web" },
  { n: "04", name: "trivy", desc: "Fails on fixable CRITICAL CVEs" },
  { n: "05", name: "migrate", desc: "One-shot Prisma migrate before the API starts" },
  { n: "06", name: "deploy", desc: "Vercel + Neon, a preview per PR" },
];

export const stackYaml: [key: string, values: string[]][] = [
  ["backend", ["TypeScript", "Bun", "Elysia", "Fastify", "Express", "Go/Fiber", "Python/FastAPI"]],
  ["data", ["PostgreSQL", "Prisma"]],
  ["frontend", ["Next.js", "React", "Tailwind", "LINE LIFF"]],
  ["infra", ["Docker", "Compose", "nginx", "TLS", "Linux VMs"]],
  ["ci_cd", ["GitHub Actions", "self-hosted runners", "Dependabot"]],
  ["security", ["gitleaks", "Trivy", "non-root images", "SHA-pinned actions"]],
  ["cloud", ["Vercel", "Neon", "Railway"]],
  ["ai", ["Google Gemini"]],
];

export const activities: Activity[] = [
  { year: "2026", role: "Tech Lead", title: 'Hug Mae Hackathon — "Zoda & Friend"', desc: "Top 10 finish, THB 100,000 in prototype funding." },
  { year: "2025", role: "Finalist", title: "LINE Hackathon", desc: "Top 8% of 200+ teams with a carbon-tracking prototype." },
  { year: "2025", role: "Finalist", title: "OIC InsurTech Award", desc: "Top 20 team for problem analysis and solution design." },
  { role: "Selected participant", title: "YES Talent Camp GenAI Hackathon", desc: "Advanced to the final interview round." },
  { role: "Teaching Assistant", title: "KMUTT", desc: "Mentored students in Data Representation workshops and labs." },
];
