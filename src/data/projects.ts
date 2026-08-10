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
  diagram?: string;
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
    impact: "Deny-by-default authorize path, append-only decision ledger, tenant kill switch.",
    summary:
      "Multi-tenant control plane for registering agents, enforcing what they can do, logging decisions, and shutting them off when something goes wrong.",
    problem:
      "Once agents leave the demo phase, shared API keys fall apart. You need identity, policy, history, and a way to stop a bad agent without rewriting the whole stack.",
    solution:
      "AIOS sits in the middle. Agents register, the gateway authorizes tool use, decisions go on a ledger, and operators can investigate or kill access from a console.",
    contribution:
      "Built the Go control API and enforcement gateway, Postgres schema and migrations, Redis caching for kill state, and the operator UI for agents, policies, and audit. Also shipped Python and TypeScript SDK stubs against the OpenAPI contract.",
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
    ],
    architecture:
      "Control API handles registry and policy. Enforcement gateway stays lean for authorize calls. Postgres is source of truth; Redis caches kill flags and invalidates over pub/sub.",
    outcomes: [
      "Runnable local stack with CI. Authorize path, ledger, and kill switch wired through the full flow.",
    ],
    diagram: "diagrams/aios.svg",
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
    impact: "Scoped clear() grants, human approval gate, immutable receipts.",
    summary:
      "Agents request capabilities through clear() instead of holding raw credentials. People approve or revoke. Every side effect shows up as a receipt.",
    problem:
      "Agents get long-lived tokens and then nobody can answer which model opened the PR or mailed the customer. Cutting access means rotating secrets by hand.",
    solution:
      "Agents keep an identity and call clear() instead of holding the raw credential. Grants are ask/allow/deny. Risky stuff waits for a person. Revoke is immediate. The timeline is the audit log.",
    contribution:
      "Built the Next.js app and REST APIs for workspace, agents, grants, and approvals; a demo connector that writes files; a small SDK plus MCP entry; and a proof script that walks grant, approve, receipt, and revoke locally.",
    technologies: ["TypeScript", "Next.js", "React", "MCP", "Node.js"],
    securityNotes: [
      "Grants are scoped; no long-lived PATs left sitting around",
      "Ask-mode clears wait on a human",
      "Revoke takes effect immediately",
      "Receipts are append-only",
    ],
    architecture:
      "REST under /api/* for workspace, agents, grants, approvals, and clear(). SDK and MCP hit the same contract. Local persistence is enough for the demo path.",
    outcomes: [
      "Proof script runs the full grant, approve, receipt, revoke loop against the demo connector.",
    ],
    diagram: "diagrams/aetherx.svg",
  },
  {
    id: "gurtyo",
    name: "GurtYo",
    subtitle: "Anonymous chat that still fights abuse",
    label: "TypeScript · WebRTC",
    kind: "product",
    featured: true,
    year: "2025-26",
    impact: "JWT refresh, presigned media, nginx rate limits.",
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
    year: "2024-now",
    impact: "10+ features on a campus mentorship app.",
    summary:
      "Networking and mentorship product under UCI's Fusion ICS program.",
    problem:
      "Early-career folks need something more structured than “join this Discord.”",
    solution:
      "A web app for mentorship matches, networking, and career guidance built by a mixed design/dev team.",
    contribution:
      "Full-stack features on React/Tailwind with a Node/Express/Postgres backend: matching, profiles, and related product work with designers and other developers.",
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
    solution: "Parse, index, and rank, with a thin query UI and optional summarization.",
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
