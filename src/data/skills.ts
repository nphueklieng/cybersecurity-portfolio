export type SkillGroup = {
  name: string;
  description: string;
  items: string[];
};

/**
 * Skills are limited to technologies and domains evidenced by
 * repositories, README/security docs, or the 2025 resume.
 */
export const skillGroups: SkillGroup[] = [
  {
    name: "Security & Trust",
    description: "Controls and concepts from AIOS, AetherX, and GurtYo.",
    items: [
      "Threat modeling (STRIDE)",
      "Least-privilege authorization",
      "Policy enforcement gateways",
      "Identity & agent credentials",
      "Approvals / human-in-the-loop",
      "Audit ledgers & receipts",
      "Kill switch / revocation",
      "Session & JWT design",
      "Rate limiting & TLS basics",
      "Secrets hygiene",
      "Content moderation pipelines",
      "Tenant isolation concepts",
    ],
  },
  {
    name: "Languages",
    description: "Primary languages used across coursework and product repos.",
    items: ["TypeScript", "Go", "Python", "JavaScript", "SQL", "C++", "Bash", "HTML/CSS"],
  },
  {
    name: "Frameworks & Platforms",
    description: "Application and service stacks from shipped projects.",
    items: [
      "React",
      "Next.js",
      "Node.js / Express",
      "Prisma",
      "Tailwind CSS",
      "Socket.io",
      "WebRTC",
      "MCP",
      "OpenAPI",
    ],
  },
  {
    name: "Data & Infrastructure",
    description: "Persistence, caching, and deployment tooling in active use.",
    items: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Docker / Compose",
      "nginx",
      "MinIO / S3",
      "AWS Rekognition",
      "GitHub Actions",
      "Linux",
      "Windows",
    ],
  },
  {
    name: "Engineering Foundations",
    description: "Coursework and practice areas called out on the resume.",
    items: [
      "Data structures & algorithms",
      "Software engineering",
      "Information retrieval",
      "Operating systems / file systems",
      "Project management",
      "Technical writing & research",
    ],
  },
];
