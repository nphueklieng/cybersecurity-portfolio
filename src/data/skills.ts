export type SkillGroup = {
  name: string;
  items: string[];
};

/** Skills you can point at in a 2-minute walkthrough of AIOS / AetherX / GurtYo / Fusion. */
export const skillGroups: SkillGroup[] = [
  {
    name: "Security",
    items: [
      "AuthZ / policy gateways",
      "Scoped credentials & grants",
      "Audit / decision ledgers",
      "Sessions / JWT refresh",
      "Rate limiting & TLS",
    ],
  },
  {
    name: "Languages",
    items: ["TypeScript", "Go", "Python", "JavaScript", "SQL"],
  },
  {
    name: "Tools",
    items: ["React", "Next.js", "Node", "Postgres", "Redis", "Docker", "GitHub Actions"],
  },
];
