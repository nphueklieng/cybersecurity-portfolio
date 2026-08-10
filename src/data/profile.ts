export const profile = {
  displayName: "Niva Phueklieng",
  legalName: "Duangchanok Phueklieng",
  shortName: "Niva",
  title: "CS student at UC Irvine",
  roleLine: "I work on auth, audit logs, and agent permissions",
  tagline:
    "Most of my recent projects are about stopping AI agents from getting a free pass with raw API keys. I also ship regular full-stack product work when that's what the team needs.",
  location: "Los Angeles",
  email: "nphueklieng@gmail.com",
  github: "https://github.com/nphueklieng",
  githubHandle: "nphueklieng",
  linkedin: "https://www.linkedin.com/in/niva-duangchanok-phueklieng",
  resumePath: "/resume.pdf",
  phone: null as string | null,
  education: {
    school: "University of California, Irvine",
    degree: "B.S. Computer Science",
    start: "2023",
    end: "2027",
    gpa: "3.97",
  },
  about: [
    "I'm a CS major at UCI. The security stuff clicked for me when I started building agent tooling and realized nobody had a clean answer for “who approved this action?”",
    "So I've been building that answer: agent identities, scoped grants, approval queues, ledgers, kill switches. Outside of that I still write a lot of React/Node/Postgres for campus product work. I like the unglamorous parts done right. Sessions. Rate limits. Not committing secrets.",
    "I've also done honors research, tutoring, and a mentorship app with a big undergrad team. If you're hiring for an internship where I can own a real slice of a system, email me.",
  ],
  siteUrl: "https://nphueklieng.github.io/cybersecurity-portfolio",
} as const;
