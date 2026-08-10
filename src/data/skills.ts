export type SkillGroup = {
  name: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Security",
    items: [
      "AuthZ / policy gateways",
      "Agent credentials",
      "Audit logs",
      "Threat modeling",
      "Sessions / JWT",
      "TLS basics",
      "Rate limiting",
    ],
  },
  {
    name: "Languages",
    items: ["TypeScript", "Go", "Python", "JavaScript", "SQL", "C++"],
  },
  {
    name: "Tools",
    items: [
      "React",
      "Next.js",
      "Node",
      "Postgres",
      "Redis",
      "Docker",
      "Prisma",
      "GitHub Actions",
    ],
  },
];
