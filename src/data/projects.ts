export type ProjectKind = "product" | "coursework";

export type Project = {
  id: string;
  name: string;
  subtitle: string;
  label: string;
  kind: ProjectKind;
  featured: boolean;
  flagship?: boolean;
  year: string;
  summary: string;
  impact?: string;
  problem: string;
  solution: string;
  contribution: string;
  technologies: string[];
  securityNotes?: string[];
  architecture?: string;
  outcomes?: string[];
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    id: "aios",
    name: "AIOS",
    subtitle: "Control plane for AI agents at work",
    label: "Go · Postgres · Redis",
    kind: "product",
    featured: true,
    flagship: true,
    year: "2026",
    impact: "Policy on the authorize path, a decision ledger, and a kill switch that actually cuts access.",
    summary:
      "A multi-tenant control plane so companies can register agents, decide what they're allowed to do, keep a record, and shut them off fast.",
    problem:
      "Once agents leave the demo phase, shared API keys fall apart. You need identity, policy, history, and a way to stop a bad agent without rewriting the whole stack.",
    solution:
      "AIOS sits in the middle. Agents register, the gateway authorizes tool use, decisions go on a ledger, and operators can investigate or kill access from a console.",
    contribution:
      "I wrote the Go control API and enforcement gateway, Postgres migrations, Python/TS SDKs, Redis caching for kill state, identity/admin flows, and the operator UI for agents, approvals, policies, and audit.",
    technologies: [
      "Go",
      "TypeScript",
      "Python",
      "Postgres",
      "Redis",
      "OpenAPI",
      "Docker",
      "OIDC",
      "React",
    ],
    securityNotes: [
      "High-risk tools fail closed when policy is missing",
      "Authorize path is a separate process from the control API",
      "Credential rotate/revoke plus tenant-scoped kill",
      "Append-only decision ledger and admin audit",
      "STRIDE notes live with the product docs",
    ],
    architecture:
      "Control API handles registry and policy. Enforcement gateway stays lean for authorize calls. Postgres is source of truth; Redis caches kill flags and invalidates over pub/sub.",
    outcomes: [
      "Shipped a design-partner build at v0.2.0 with CI and a written control set.",
    ],
  },
  {
    id: "aetherx",
    name: "AetherX",
    subtitle: "Ask before an agent acts",
    label: "Next.js · MCP",
    kind: "product",
    featured: true,
    flagship: true,
    year: "2026",
    impact: "Agents call clear() for capabilities. People approve. Receipts stick around.",
    summary:
      "A small clearinghouse where agents request scoped capabilities, a human can approve or revoke, and every side effect shows up as a receipt.",
    problem:
      "Agents get long-lived tokens and then nobody can answer which model opened the PR or mailed the customer. Cutting access means rotating secrets by hand.",
    solution:
      "Agents keep an identity and call clear() instead of holding the raw credential. Grants are ask/allow/deny. Risky stuff waits for a person. Revoke is immediate. The timeline is the audit log.",
    contribution:
      "I built the Next.js app and APIs, a demo connector that actually writes files, a tiny SDK, an MCP server entry, and a script that walks grant → approve → receipt → revoke so the loop isn't theoretical.",
    technologies: ["TypeScript", "Next.js", "React", "MCP", "Node.js"],
    securityNotes: [
      "Grants are scoped; no ambient “here's my PAT”",
      "Ask-mode clears wait on a human",
      "Revoke hits right away",
      "Receipts don't get edited after the fact",
    ],
    architecture:
      "REST under /api/* for workspace, agents, grants, approvals, and clear(). SDK and MCP hit the same contract. Local persistence is enough for the vertical slice.",
    outcomes: [
      "Proof script runs the full loop locally against the demo connector.",
    ],
  },
  {
    id: "gurtyo",
    name: "GurtYo",
    subtitle: "Anonymous chat that still fights abuse",
    label: "TypeScript · WebRTC",
    kind: "product",
    featured: true,
    year: "2025–26",
    impact: "Trust scores, text/video moderation, and a deploy path that isn't “hope for the best.”",
    summary:
      "Anonymous social chat with verified email, pseudonyms, trust scores, moderation, and recorded video that never has to bounce through the app server as a big upload.",
    problem:
      "Anonymous products get abused. Media is awkward to store safely. Production setups tend to skip TLS, rate limits, and secret handling until it's too late.",
    solution:
      "Email verification behind a pseudonym. Features can require a trust score. Text and video get moderated (OpenAI + Rekognition). Recordings go straight to object storage with short-lived play URLs.",
    contribution:
      "Client and server in TypeScript, Prisma/Postgres, Socket.io, the moderation path, nginx rate limits/TLS layout, Docker Compose for prod, and CI that typechecks, builds, and runs npm audit.",
    technologies: [
      "TypeScript",
      "React",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Socket.io",
      "WebRTC",
      "AWS Rekognition",
      "S3 / MinIO",
      "nginx",
      "Docker",
    ],
    securityNotes: [
      "JWT + rotating refresh tokens",
      "Presigned upload, signed playback",
      "Rate limits and TLS at nginx",
      "Secrets stay out of git",
    ],
    architecture:
      "Browser records, asks for a presigned URL, uploads to storage, then tells the server to finish and run Rekognition. Live chats sample frames over Socket.io.",
  },
  {
    id: "fusion-ics",
    name: "Fusion ICS",
    subtitle: "Mentorship app for campus",
    label: "React · Express",
    kind: "product",
    featured: true,
    year: "2024–now",
    impact: "Shipped features on a ~15 person undergrad team.",
    summary:
      "Networking and mentorship product under UCI's Fusion ICS program.",
    problem:
      "Early-career folks need something more structured than “join this Discord.”",
    solution:
      "A web app for mentorship matches, networking, and career guidance built by a mixed design/dev team.",
    contribution:
      "Full-stack features on React/Tailwind with a Node/Express/Postgres backend. Ten-plus features landed for a prospective user base in the hundreds.",
    technologies: ["JavaScript", "React", "Tailwind CSS", "Node.js", "Express", "PostgreSQL"],
    outcomes: [
      "10+ features shipped with designers and other developers on the team.",
    ],
  },
  {
    id: "search-engine",
    name: "Campus search engine",
    subtitle: "CS 121",
    label: "Python",
    kind: "coursework",
    featured: false,
    year: "2025",
    summary: "Inverted index and ranker over a campus web crawl.",
    problem: "Course assignment: index a big set of pages and make search usable.",
    solution: "Parse → index → rank, with a thin query UI and optional summarization.",
    contribution: "Indexer, searcher/ranker, document store bits, and the app entrypoints.",
    technologies: ["Python"],
  },
  {
    id: "file-system",
    name: "Contiguous file system",
    subtitle: "CS 143B",
    label: "Python",
    kind: "coursework",
    featured: false,
    year: "2026",
    summary: "File system ops against the course CLI harness.",
    problem: "Implement the specified contiguous allocator and command protocol.",
    solution: "Python CLI that create/open/read/writes the way the grader expects.",
    contribution: "Ops implementation plus scripted input/output checks.",
    technologies: ["Python"],
    githubUrl: "https://github.com/nphueklieng/cs143b-project1-file-system",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const flagshipProjects = projects.filter((p) => p.flagship);
export const supportingProjects = projects.filter((p) => p.featured && !p.flagship);
export const courseworkProjects = projects.filter((p) => p.kind === "coursework");

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
