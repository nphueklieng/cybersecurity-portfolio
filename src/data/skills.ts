export type SkillGroup = {
  name: string;
  items: string[];
};

/** Keep this short—recruiters skim. Evidence from projects + resume only. */
export const skillGroups: SkillGroup[] = [
  {
    name: "Security",
    items: [
      "Authorization & policy gateways",
      "Identity / credentials",
      "Audit ledgers",
      "Threat modeling",
      "Session design",
      "TLS & rate limiting basics",
    ],
  },
  {
    name: "Languages",
    items: ["TypeScript", "Go", "Python", "JavaScript", "SQL", "C++"],
  },
  {
    name: "Stack",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Postgres",
      "Redis",
      "Docker",
      "Prisma",
      "GitHub Actions",
    ],
  },
];
