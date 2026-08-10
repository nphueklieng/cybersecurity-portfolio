export type ProjectKind = "product" | "coursework";

export type Project = {
  id: string;
  name: string;
  subtitle: string;
  /** Short label for hierarchy, e.g. "Control plane" — not a marketing badge pile. */
  label: string;
  kind: ProjectKind;
  featured: boolean;
  /** Homepage lead row (AIOS / AetherX). */
  flagship?: boolean;
  year: string;
  summary: string;
  /** One-line impact for homepage cards. */
  impact?: string;
  problem: string;
  solution: string;
  contribution: string;
  technologies: string[];
  /** Only include when genuinely central—omit for coursework filler. */
  securityNotes?: string[];
  architecture?: string;
  outcomes?: string[];
  /** Public repos only. Private work is described without a source link. */
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    id: "aios",
    name: "AIOS",
    subtitle: "Control plane for AI workforces",
    label: "Control plane",
    kind: "product",
    featured: true,
    flagship: true,
    year: "2026",
    impact: "Deny-by-default authorize path, append-only ledger, and tenant kill-switch.",
    summary:
      "A multi-tenant control plane for registering agents, enforcing policy on the authorize path, recording decisions, and shutting risky agents down quickly.",
    problem:
      "Once teams put agents in production, ambient API keys stop being an access model. You need identity, policy, audit, and a way to contain damage.",
    solution:
      "AIOS is the system of record: register agents, authorize tool use through a gateway, append decisions to a ledger, investigate incidents, and kill access when needed.",
    contribution:
      "I built the Go control API and enforcement gateway, Postgres migrations, Python and TypeScript SDKs, Redis kill-switch cache, identity/admin flows, and an operator console for agents, approvals, policies, and audit.",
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
      "Deny-by-default posture for high-risk tool classes",
      "Separate hot-path authorize gateway",
      "Credential rotate/revoke and tenant-scoped kill switch",
      "Append-only decision ledger + admin audit",
      "STRIDE threat model documented with the product",
    ],
    architecture:
      "Control API owns registry and policy; a separate enforcement-gateway process handles authorize latency. Postgres is source of truth; Redis caches kill state with pub/sub invalidation.",
    outcomes: [
      "Design-partner release at v0.2.0 with CI and a written security control set.",
    ],
  },
  {
    id: "aetherx",
    name: "AetherX",
    subtitle: "Capability clearing for agents",
    label: "Agent authorization",
    kind: "product",
    featured: true,
    flagship: true,
    year: "2026",
    impact: "Scoped clear() grants with approvals, revoke, and immutable receipts.",
    summary:
      "A clearinghouse where agents request scoped capabilities, humans approve or revoke, and every side effect becomes a receipt.",
    problem:
      "Tool-using agents often get long-lived tokens. When something goes wrong, it’s hard to say which agent acted or cut access in one place.",
    solution:
      "Agents authenticate as durable identities and call clear() for capabilities. Grants can ask, allow, or deny. Approvals gate risky actions. Revoke takes effect immediately. Outcomes land on a timeline as receipts.",
    contribution:
      "I built the Next.js control plane, grant/approval/revoke APIs, a demo connector with real side effects, a small agent SDK, an MCP entrypoint, and an automated loop that proves grant → approve → receipt → revoke.",
    technologies: ["TypeScript", "Next.js", "React", "MCP", "Node.js"],
    securityNotes: [
      "Least-privilege grants instead of ambient credentials",
      "Human approval for ask-mode clears",
      "Immediate revoke",
      "Immutable action receipts",
    ],
    architecture:
      "REST under /api/* for workspace, agents, grants, approvals, and clear(). SDK and MCP clients share the same contract; a local store backs the vertical slice.",
    outcomes: [
      "Local vertical slice exercised end-to-end by an automated proof script.",
    ],
  },
  {
    id: "gurtyo",
    name: "GurtYo",
    subtitle: "Anonymous chat with trust and moderation",
    label: "Secure full-stack",
    kind: "product",
    featured: true,
    year: "2025–2026",
    impact: "Trust-gated features, moderated media, and hardened production deploy.",
    summary:
      "Full-stack anonymous social chat: verified email, pseudonyms, trust scores, text/video moderation, and a WebRTC recording pipeline with object storage.",
    problem:
      "Anonymous products still need abuse controls, private media handling, and a deploy story that isn’t hand-waved.",
    solution:
      "Users get pseudonym identities behind verified email. Features can be gated on trust score. Text goes through AI moderation; video uses AWS Rekognition. Recordings upload via presigned URLs and play back with short-lived signed links.",
    contribution:
      "I implemented the TypeScript client and server, Prisma/Postgres model, Socket.io paths, moderation pipeline, nginx rate limiting and TLS layout, production Docker Compose, and CI with typecheck, build, and npm audit.",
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
      "JWT + refresh session design",
      "Presigned uploads; signed playback URLs",
      "Rate limiting and TLS termination at nginx",
      "Production secrets checklist (no secrets in git)",
    ],
    architecture:
      "Client records locally, requests a presigned URL, uploads to object storage, then finalizes for server verification and Rekognition. Live sessions sample frames over Socket.io.",
  },
  {
    id: "fusion-ics",
    name: "Fusion ICS",
    subtitle: "Mentorship and networking platform",
    label: "Product engineering",
    kind: "product",
    featured: true,
    year: "2024–Present",
    impact: "10+ features shipped with a 15-person campus product team.",
    summary:
      "Campus collaboration building a mentorship and professional networking app for early-career users.",
    problem:
      "Students and young professionals need structured mentorship tooling beyond ad-hoc social networks.",
    solution:
      "A web app for networking, mentorship, and career guidance under UC Irvine’s Fusion ICS program.",
    contribution:
      "Full-stack work on a team of ~15. I shipped features across a React/Tailwind frontend and Node/Express/PostgreSQL backend aimed at hundreds of prospective users.",
    technologies: ["JavaScript", "React", "Tailwind CSS", "Node.js", "Express", "PostgreSQL"],
    outcomes: [
      "10+ shipped features with a cross-functional undergraduate team.",
    ],
  },
  {
    id: "search-engine",
    name: "Campus search engine",
    subtitle: "CS 121 — information retrieval",
    label: "Coursework",
    kind: "coursework",
    featured: false,
    year: "2025",
    summary:
      "Inverted-index search over a campus web corpus, with parsing, ranking, and a query interface.",
    problem:
      "Index and rank a large set of campus pages with usable query performance for a course assignment.",
    solution:
      "A Python pipeline: parse documents, build an inverted index, rank queries, optional summarization.",
    contribution:
      "Implemented indexer, ranker/searcher, document store handling, and app entrypoints.",
    technologies: ["Python", "Information retrieval"],
  },
  {
    id: "file-system",
    name: "Contiguous file system",
    subtitle: "CS 143B — operating systems",
    label: "Coursework",
    kind: "coursework",
    featured: false,
    year: "2026",
    summary:
      "Python implementation of a contiguous-allocation file system against a specified command protocol.",
    problem:
      "Implement file-system operations that match a course harness and I/O protocol.",
    solution:
      "CLI-driven contiguous allocator with the required create/open/read/write semantics.",
    contribution:
      "Implemented the operations and verified them with scripted input/output runs.",
    technologies: ["Python", "Operating systems"],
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
