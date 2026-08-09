export type SourceVisibility = "public" | "private" | "none";

export type Project = {
  id: string;
  name: string;
  subtitle: string;
  featured: boolean;
  year: string;
  problem: string;
  solution: string;
  contribution: string;
  technologies: string[];
  securityConcepts: string[];
  architecture?: string;
  results?: string[];
  githubUrl?: string;
  sourceVisibility: SourceVisibility;
  liveUrl?: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    id: "aios",
    name: "AIOS",
    subtitle: "Enterprise control plane for AI workforces",
    featured: true,
    year: "2026",
    problem:
      "Organizations deploying AI agents need a system of record for identity, authorization, audit, and emergency containment—without treating ambient API keys as an access model.",
    solution:
      "AIOS is a multi-tenant control plane that registers agents, enforces policy on the authorize hot path, appends decisions to a ledger, and provides investigation plus kill-switch workflows for operators.",
    contribution:
      "Designed and implemented the control API, enforcement gateway, Postgres migrations, Python/TypeScript SDKs, Redis-backed kill-switch cache, identity/admin surfaces, and an operator console covering agents, approvals, policies, and audit.",
    technologies: [
      "Go",
      "TypeScript",
      "Python",
      "Postgres",
      "Redis",
      "Chi",
      "OpenAPI",
      "Docker",
      "OIDC",
      "React",
    ],
    securityConcepts: [
      "Zero Trust / deny-by-default for high-risk tools",
      "Policy enforcement gateway",
      "Kill switch & credential revocation",
      "Append-only decision ledger",
      "Tenant isolation (RLS-oriented design)",
      "STRIDE threat modeling",
      "Admin audit logging",
      "SSO / short-lived JWTs",
    ],
    architecture:
      "Control API and a separate enforcement-gateway process handle registry/policy versus authorize latency. Postgres is the system of record; Redis provides write-through kill-switch caching with pub/sub invalidation. Console apps talk to the API for onboarding, approvals, and investigations.",
    results: [
      "Design Partner release at version 0.2.0 with documented security controls and CI.",
      "Implemented authorize path, ledger search, policy templates, tenant kill, and credential rotate/revoke flows.",
    ],
    githubUrl: "https://github.com/nphueklieng/aios",
    sourceVisibility: "private",
    highlights: [
      "Authorize → ledger → investigate → disable wedge",
      "Redis kill-switch cache with Postgres source of truth",
      "Documented threat model and secure-by-default posture",
    ],
  },
  {
    id: "aetherx",
    name: "AetherX",
    subtitle: "Capability clearing and receipts for AI agents",
    featured: true,
    year: "2026",
    problem:
      "Tool-using agents are handed long-lived credentials with little identity, scope, or human-readable audit—so teams cannot answer which agent acted or cut access in one place.",
    solution:
      "AetherX mediates real-world actions through clear(): agents authenticate as durable identities, request scoped capabilities, and humans grant, approve, or revoke. Every outcome becomes an immutable receipt on a Today timeline.",
    contribution:
      "Built the Next.js control plane, grant/approval/revoke APIs, demo connector with side effects, agent SDK, MCP server entrypoint, and an automated grant → approve → receipt → revoke proof loop.",
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "MCP",
      "REST APIs",
      "Node.js",
    ],
    securityConcepts: [
      "Least-privilege capability grants",
      "Human-in-the-loop approvals",
      "Immediate revoke",
      "Immutable action receipts",
      "Agent identity separate from model choice",
      "Credentials stay in a vault path (agents never hold raw secrets)",
    ],
    architecture:
      "HTTP APIs under /api/* implement workspace, agents, grants, approvals, and clear(). A demo connector performs mediated side effects; SDK and MCP clients call the same clear() contract. Local persistence backs the vertical slice and test loop.",
    results: [
      "Vertical slice proven locally with npm run test:loop (grant → approval → receipt → revoke).",
      "Demo connector writes mediated issue artifacts under a local data store.",
    ],
    githubUrl: "https://github.com/nphueklieng/AetherX",
    sourceVisibility: "private",
    highlights: [
      "clear() as the portable authorization verb",
      "Ask / allow / deny grant modes",
      "SDK + MCP integration path",
    ],
  },
  {
    id: "gurtyo",
    name: "GurtYo",
    subtitle: "Anonymous social chat with trust scoring and moderation",
    featured: true,
    year: "2025–2026",
    problem:
      "Anonymous social products need privacy-preserving identity while still resisting abuse, protecting media, and hardening a production deployment surface.",
    solution:
      "Full-stack anonymous chat with verified emails, pseudonym identities, trust-score-gated features, AI text moderation, AWS Rekognition video moderation, and a WebRTC recording pipeline using S3-compatible presigned uploads.",
    contribution:
      "Implemented the TypeScript client/server stack, Prisma/Postgres data model, Socket.io realtime paths, moderation pipelines, nginx rate limiting and TLS termination layout, Docker production compose, and CI with typecheck, build, and npm audit.",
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
      "MinIO / S3",
      "nginx",
      "Docker",
    ],
    securityConcepts: [
      "JWT / refresh token session design",
      "Trust-score gated privileges",
      "Content moderation (text + video)",
      "Presigned uploads (bypass app server for media)",
      "Short-lived signed playback URLs",
      "Rate limiting & TLS termination",
      "Secrets hygiene for production deploy",
    ],
    architecture:
      "Client records media locally, requests a presigned URL, uploads directly to object storage, then finalizes for server-side verification and Rekognition checks. Live sessions sample frames over Socket.io; nginx fronts the app with rate limits.",
    githubUrl: "https://github.com/nphueklieng/GurtYo",
    sourceVisibility: "private",
    highlights: [
      "End-to-end recording + moderation pipeline",
      "Production Docker/nginx security checklist",
      "CI with dependency audit gate",
    ],
  },
  {
    id: "fusion-ics",
    name: "Fusion ICS",
    subtitle: "Professional networking and mentorship platform",
    featured: true,
    year: "2024–Present",
    problem:
      "Early-career professionals need structured networking and mentorship tooling beyond ad-hoc social platforms.",
    solution:
      "A team-built web application for professional networking, mentorship support, and career guidance under UC Irvine's Fusion ICS collaboration.",
    contribution:
      "Full-stack development on a team of 15+ designers and developers; implemented 10+ application features across a React/Tailwind frontend and Node/Express/PostgreSQL backend for a prospective user base of 500+ young professionals.",
    technologies: [
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
    ],
    securityConcepts: [
      "Authenticated multi-user web application",
      "Relational data modeling for user/mentor workflows",
    ],
    results: [
      "Shipped 10+ features with a cross-functional undergraduate team.",
      "Designed for a prospective user base of 500+ young professionals.",
    ],
    sourceVisibility: "none",
    highlights: [
      "Team collaboration at product scale",
      "Mentorship and networking feature delivery",
      "React + Express + PostgreSQL stack",
    ],
  },
  {
    id: "search-engine",
    name: "Campus Search Engine",
    subtitle: "CS 121 information retrieval system",
    featured: true,
    year: "2025",
    problem:
      "Course assignment required indexing and ranking a corpus of campus web pages with a usable query interface and reporting pipeline.",
    solution:
      "Built an inverted-index search engine with document parsing, posting lists, ranking, and summarization support over UCI ICS web crawl data.",
    contribution:
      "Implemented indexer, searcher/ranker, document store handling, and application entrypoints in Python for CS 121 Assignment 3.",
    technologies: ["Python", "Information Retrieval", "Inverted Index"],
    securityConcepts: [
      "Safe handling of crawled HTML/JSON corpora",
      "Offline indexing pipeline (no live credential use)",
    ],
    architecture:
      "Pipeline stages: parse documents → build inverted index → rank queries → optional summarization. Test data includes hashed document JSON from campus domains.",
    githubUrl: "https://github.com/nphueklieng/nphueklieng-cs121_A3",
    sourceVisibility: "private",
    highlights: [
      "Custom inverted index and ranking",
      "End-to-end IR assignment delivery",
    ],
  },
  {
    id: "file-system",
    name: "Contiguous File System",
    subtitle: "CS 143B systems project",
    featured: true,
    year: "2026",
    problem:
      "Operating systems coursework required implementing file-system operations against a specified interface and input/output harness.",
    solution:
      "Python implementation of a contiguous-allocation file system supporting the course command protocol via a CLI entrypoint.",
    contribution:
      "Implemented file-system operations aligned to project specifications and verified behavior through scripted input/output runs.",
    technologies: ["Python", "Operating Systems", "File Systems"],
    securityConcepts: [
      "Isolation of file metadata vs data blocks",
      "Deterministic state transitions under a command protocol",
    ],
    githubUrl: "https://github.com/nphueklieng/cs143b-project1-file-system",
    sourceVisibility: "public",
    highlights: [
      "Systems-level storage abstractions",
      "Public repository with runnable CLI",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
